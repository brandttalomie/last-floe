var J0=0,Ud=1,Q0=2;var Tl=1,K0=2,Xi=3,fs=0,Fn=1,Ee=2,gs=0,_r=1,Nd=2,Fd=3,zd=4,j0=5,Ws=100,tg=101,eg=102,ng=103,ig=104,sg=200,rg=201,og=202,ag=203,Jc=204,Qc=205,lg=206,cg=207,hg=208,ug=209,fg=210,dg=211,pg=212,mg=213,gg=214,Eh=0,Ah=1,Ch=2,vr=3,Rh=4,Ih=5,Ph=6,Lh=7,Bd=0,xg=1,yg=2,xs=0,_g=1,vg=2,Mg=3,Dh=4,bg=5,Sg=6,wg=7;var Od=300,Tr=301,Er=302,Vo=303,Uh=304,El=306,Xs=1e3,Hs=1001,Kc=1002,Wn=1003,Tg=1004;var Al=1005;var Dn=1006,Nh=1007;var qi=1008;var Ri=1009,kd=1010,Vd=1011,Go=1012,Fh=1013,Zs=1014,Ii=1015,Ho=1016,zh=1017,Bh=1018,Wo=1020,Gd=35902,Hd=35899,Wd=1021,Xd=1022,di=1023,Eo=1026,Xo=1027,Oh=1028,kh=1029,qd=1030,Vh=1031;var Gh=1033,Cl=33776,Rl=33777,Il=33778,Pl=33779,Hh=35840,Wh=35841,Xh=35842,qh=35843,Yh=36196,Zh=37492,$h=37496,Jh=37808,Qh=37809,Kh=37810,jh=37811,tu=37812,eu=37813,nu=37814,iu=37815,su=37816,ru=37817,ou=37818,au=37819,lu=37820,cu=37821,hu=36492,uu=36494,fu=36495,du=36283,pu=36284,mu=36285,gu=36286;var $a=2300,jc=2301,$c=2302,Md=2400,bd=2401,Sd=2402;var Eg=3200,Ag=3201;var Yd=0,Cg=1,ys="",Ge="srgb",Mr="srgb-linear",Ja="linear",Se="srgb";var yr=7680;var wd=519,Rg=512,Ig=513,Pg=514,Zd=515,Lg=516,Dg=517,Ug=518,Ng=519,th=35044,$d=35048;var Jd="300 es",bi=2e3,Qa=2001;var ds=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){let i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){let i=this._listeners;if(i===void 0)return;let s=i[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let i=e[t.type];if(i!==void 0){t.target=this;let s=i.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},vn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],y0=1234567,Xa=Math.PI/180,Ao=180/Math.PI;function ki(){let n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(vn[n&255]+vn[n>>8&255]+vn[n>>16&255]+vn[n>>24&255]+"-"+vn[t&255]+vn[t>>8&255]+"-"+vn[t>>16&15|64]+vn[t>>24&255]+"-"+vn[e&63|128]+vn[e>>8&255]+"-"+vn[e>>16&255]+vn[e>>24&255]+vn[i&255]+vn[i>>8&255]+vn[i>>16&255]+vn[i>>24&255]).toLowerCase()}function ne(n,t,e){return Math.max(t,Math.min(e,n))}function Qd(n,t){return(n%t+t)%t}function w_(n,t,e,i,s){return i+(n-t)*(s-i)/(e-t)}function T_(n,t,e){return n!==t?(e-n)/(t-n):0}function qa(n,t,e){return(1-e)*n+e*t}function E_(n,t,e,i){return qa(n,t,1-Math.exp(-e*i))}function A_(n,t=1){return t-Math.abs(Qd(n,t*2)-t)}function C_(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*(3-2*n))}function R_(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*n*(n*(n*6-15)+10))}function I_(n,t){return n+Math.floor(Math.random()*(t-n+1))}function P_(n,t){return n+Math.random()*(t-n)}function L_(n){return n*(.5-Math.random())}function D_(n){n!==void 0&&(y0=n);let t=y0+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function U_(n){return n*Xa}function N_(n){return n*Ao}function F_(n){return(n&n-1)===0&&n!==0}function z_(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function B_(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function O_(n,t,e,i,s){let r=Math.cos,o=Math.sin,a=r(e/2),c=o(e/2),l=r((t+i)/2),h=o((t+i)/2),u=r((t-i)/2),f=o((t-i)/2),d=r((i-t)/2),x=o((i-t)/2);switch(s){case"XYX":n.set(a*h,c*u,c*f,a*l);break;case"YZY":n.set(c*f,a*h,c*u,a*l);break;case"ZXZ":n.set(c*u,c*f,a*h,a*l);break;case"XZX":n.set(a*h,c*x,c*d,a*l);break;case"YXY":n.set(c*d,a*h,c*x,a*l);break;case"ZYZ":n.set(c*x,c*d,a*h,a*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Mi(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function be(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}var qo={DEG2RAD:Xa,RAD2DEG:Ao,generateUUID:ki,clamp:ne,euclideanModulo:Qd,mapLinear:w_,inverseLerp:T_,lerp:qa,damp:E_,pingpong:A_,smoothstep:C_,smootherstep:R_,randInt:I_,randFloat:P_,randFloatSpread:L_,seededRandom:D_,degToRad:U_,radToDeg:N_,isPowerOfTwo:F_,ceilPowerOfTwo:z_,floorPowerOfTwo:B_,setQuaternionFromProperEuler:O_,normalize:be,denormalize:Mi},et=class n{constructor(t=0,e=0){n.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=ne(this.x,t.x,e.x),this.y=ne(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=ne(this.x,t,e),this.y=ne(this.y,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ne(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(ne(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*i-o*s+t.x,this.y=r*s+o*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},wi=class{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,r,o,a){let c=i[s+0],l=i[s+1],h=i[s+2],u=i[s+3],f=r[o+0],d=r[o+1],x=r[o+2],y=r[o+3];if(a===0){t[e+0]=c,t[e+1]=l,t[e+2]=h,t[e+3]=u;return}if(a===1){t[e+0]=f,t[e+1]=d,t[e+2]=x,t[e+3]=y;return}if(u!==y||c!==f||l!==d||h!==x){let m=1-a,p=c*f+l*d+h*x+u*y,v=p>=0?1:-1,M=1-p*p;if(M>Number.EPSILON){let T=Math.sqrt(M),E=Math.atan2(T,p*v);m=Math.sin(m*E)/T,a=Math.sin(a*E)/T}let _=a*v;if(c=c*m+f*_,l=l*m+d*_,h=h*m+x*_,u=u*m+y*_,m===1-a){let T=1/Math.sqrt(c*c+l*l+h*h+u*u);c*=T,l*=T,h*=T,u*=T}}t[e]=c,t[e+1]=l,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,i,s,r,o){let a=i[s],c=i[s+1],l=i[s+2],h=i[s+3],u=r[o],f=r[o+1],d=r[o+2],x=r[o+3];return t[e]=a*x+h*u+c*d-l*f,t[e+1]=c*x+h*f+l*u-a*d,t[e+2]=l*x+h*d+a*f-c*u,t[e+3]=h*x-a*u-c*f-l*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,c=Math.sin,l=a(i/2),h=a(s/2),u=a(r/2),f=c(i/2),d=c(s/2),x=c(r/2);switch(o){case"XYZ":this._x=f*h*u+l*d*x,this._y=l*d*u-f*h*x,this._z=l*h*x+f*d*u,this._w=l*h*u-f*d*x;break;case"YXZ":this._x=f*h*u+l*d*x,this._y=l*d*u-f*h*x,this._z=l*h*x-f*d*u,this._w=l*h*u+f*d*x;break;case"ZXY":this._x=f*h*u-l*d*x,this._y=l*d*u+f*h*x,this._z=l*h*x+f*d*u,this._w=l*h*u-f*d*x;break;case"ZYX":this._x=f*h*u-l*d*x,this._y=l*d*u+f*h*x,this._z=l*h*x-f*d*u,this._w=l*h*u+f*d*x;break;case"YZX":this._x=f*h*u+l*d*x,this._y=l*d*u+f*h*x,this._z=l*h*x-f*d*u,this._w=l*h*u-f*d*x;break;case"XZY":this._x=f*h*u-l*d*x,this._y=l*d*u-f*h*x,this._z=l*h*x+f*d*u,this._w=l*h*u+f*d*x;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],s=e[4],r=e[8],o=e[1],a=e[5],c=e[9],l=e[2],h=e[6],u=e[10],f=i+a+u;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(h-c)*d,this._y=(r-l)*d,this._z=(o-s)*d}else if(i>a&&i>u){let d=2*Math.sqrt(1+i-a-u);this._w=(h-c)/d,this._x=.25*d,this._y=(s+o)/d,this._z=(r+l)/d}else if(a>u){let d=2*Math.sqrt(1+a-i-u);this._w=(r-l)/d,this._x=(s+o)/d,this._y=.25*d,this._z=(c+h)/d}else{let d=2*Math.sqrt(1+u-i-a);this._w=(o-s)/d,this._x=(r+l)/d,this._y=(c+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ne(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,s=t._y,r=t._z,o=t._w,a=e._x,c=e._y,l=e._z,h=e._w;return this._x=i*h+o*a+s*l-r*c,this._y=s*h+o*c+r*a-i*l,this._z=r*h+o*l+i*c-s*a,this._w=o*h-i*a-s*c-r*l,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let i=this._x,s=this._y,r=this._z,o=this._w,a=o*t._w+i*t._x+s*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=i,this._y=s,this._z=r,this;let c=1-a*a;if(c<=Number.EPSILON){let d=1-e;return this._w=d*o+e*this._w,this._x=d*i+e*this._x,this._y=d*s+e*this._y,this._z=d*r+e*this._z,this.normalize(),this}let l=Math.sqrt(c),h=Math.atan2(l,a),u=Math.sin((1-e)*h)/l,f=Math.sin(e*h)/l;return this._w=o*u+this._w*f,this._x=i*u+this._x*f,this._y=s*u+this._y*f,this._z=r*u+this._z*f,this._onChangeCallback(),this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},D=class n{constructor(t=0,e=0,i=0){n.prototype.isVector3=!0,this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(_0.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(_0.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*s,this.y=r[1]*e+r[4]*i+r[7]*s,this.z=r[2]*e+r[5]*i+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*i+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*i+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,i=this.y,s=this.z,r=t.x,o=t.y,a=t.z,c=t.w,l=2*(o*s-a*i),h=2*(a*e-r*s),u=2*(r*i-o*e);return this.x=e+c*l+o*u-a*h,this.y=i+c*h+a*l-r*u,this.z=s+c*u+r*h-o*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*s,this.y=r[1]*e+r[5]*i+r[9]*s,this.z=r[2]*e+r[6]*i+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=ne(this.x,t.x,e.x),this.y=ne(this.y,t.y,e.y),this.z=ne(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=ne(this.x,t,e),this.y=ne(this.y,t,e),this.z=ne(this.z,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ne(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,s=t.y,r=t.z,o=e.x,a=e.y,c=e.z;return this.x=s*c-r*a,this.y=r*o-i*c,this.z=i*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return $f.copy(this).projectOnVector(t),this.sub($f)}reflect(t){return this.sub($f.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(ne(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},$f=new D,_0=new wi,Kt=class n{constructor(t,e,i,s,r,o,a,c,l){n.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,c,l)}set(t,e,i,s,r,o,a,c,l){let h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=c,h[6]=i,h[7]=o,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[3],c=i[6],l=i[1],h=i[4],u=i[7],f=i[2],d=i[5],x=i[8],y=s[0],m=s[3],p=s[6],v=s[1],M=s[4],_=s[7],T=s[2],E=s[5],I=s[8];return r[0]=o*y+a*v+c*T,r[3]=o*m+a*M+c*E,r[6]=o*p+a*_+c*I,r[1]=l*y+h*v+u*T,r[4]=l*m+h*M+u*E,r[7]=l*p+h*_+u*I,r[2]=f*y+d*v+x*T,r[5]=f*m+d*M+x*E,r[8]=f*p+d*_+x*I,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8];return e*o*h-e*a*l-i*r*h+i*a*c+s*r*l-s*o*c}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],u=h*o-a*l,f=a*c-h*r,d=l*r-o*c,x=e*u+i*f+s*d;if(x===0)return this.set(0,0,0,0,0,0,0,0,0);let y=1/x;return t[0]=u*y,t[1]=(s*l-h*i)*y,t[2]=(a*i-s*o)*y,t[3]=f*y,t[4]=(h*e-s*c)*y,t[5]=(s*r-a*e)*y,t[6]=d*y,t[7]=(i*c-l*e)*y,t[8]=(o*e-i*r)*y,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,r,o,a){let c=Math.cos(r),l=Math.sin(r);return this.set(i*c,i*l,-i*(c*o+l*a)+o+t,-s*l,s*c,-s*(-l*o+c*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(Jf.makeScale(t,e)),this}rotate(t){return this.premultiply(Jf.makeRotation(-t)),this}translate(t,e){return this.premultiply(Jf.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Jf=new Kt;function Kd(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}function Ka(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Fg(){let n=Ka("canvas");return n.style.display="block",n}var v0={};function Co(n){n in v0||(v0[n]=!0,console.warn(n))}function zg(n,t,e){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}var M0=new Kt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),b0=new Kt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function k_(){let n={enabled:!0,workingColorSpace:Mr,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===Se&&(s.r=us(s.r),s.g=us(s.g),s.b=us(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Se&&(s.r=To(s.r),s.g=To(s.g),s.b=To(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===ys?Ja:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return Co("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),n.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return Co("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),n.colorSpaceToWorking(s,r)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[Mr]:{primaries:t,whitePoint:i,transfer:Ja,toXYZ:M0,fromXYZ:b0,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Ge},outputColorSpaceConfig:{drawingBufferColorSpace:Ge}},[Ge]:{primaries:t,whitePoint:i,transfer:Se,toXYZ:M0,fromXYZ:b0,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Ge}}}),n}var fe=k_();function us(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function To(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var ao,eh=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{ao===void 0&&(ao=Ka("canvas")),ao.width=t.width,ao.height=t.height;let s=ao.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),i=ao}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Ka("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let s=i.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=us(r[o]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(us(e[i]/255)*255):e[i]=us(e[i]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},V_=0,Ro=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:V_++}),this.uuid=ki(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):e instanceof VideoFrame?t.set(e.displayHeight,e.displayWidth,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Qf(s[o].image)):r.push(Qf(s[o]))}else r=Qf(s);i.url=r}return e||(t.images[this.uuid]=i),i}};function Qf(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?eh.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var G_=0,Kf=new D,an=class n extends ds{constructor(t=n.DEFAULT_IMAGE,e=n.DEFAULT_MAPPING,i=Hs,s=Hs,r=Dn,o=qi,a=di,c=Ri,l=n.DEFAULT_ANISOTROPY,h=ys){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:G_++}),this.uuid=ki(),this.name="",this.source=new Ro(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new et(0,0),this.repeat=new et(1,1),this.center=new et(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Kt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Kf).x}get height(){return this.source.getSize(Kf).y}get depth(){return this.source.getSize(Kf).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let i=t[e];if(i===void 0){console.warn(`THREE.Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${e}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Od)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Xs:t.x=t.x-Math.floor(t.x);break;case Hs:t.x=t.x<0?0:1;break;case Kc:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Xs:t.y=t.y-Math.floor(t.y);break;case Hs:t.y=t.y<0?0:1;break;case Kc:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};an.DEFAULT_IMAGE=null;an.DEFAULT_MAPPING=Od;an.DEFAULT_ANISOTROPY=1;var He=class n{constructor(t=0,e=0,i=0,s=1){n.prototype.isVector4=!0,this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*i+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*i+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*i+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*i+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,s,r,c=t.elements,l=c[0],h=c[4],u=c[8],f=c[1],d=c[5],x=c[9],y=c[2],m=c[6],p=c[10];if(Math.abs(h-f)<.01&&Math.abs(u-y)<.01&&Math.abs(x-m)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+y)<.1&&Math.abs(x+m)<.1&&Math.abs(l+d+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let M=(l+1)/2,_=(d+1)/2,T=(p+1)/2,E=(h+f)/4,I=(u+y)/4,R=(x+m)/4;return M>_&&M>T?M<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(M),s=E/i,r=I/i):_>T?_<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(_),i=E/s,r=R/s):T<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(T),i=I/r,s=R/r),this.set(i,s,r,e),this}let v=Math.sqrt((m-x)*(m-x)+(u-y)*(u-y)+(f-h)*(f-h));return Math.abs(v)<.001&&(v=1),this.x=(m-x)/v,this.y=(u-y)/v,this.z=(f-h)/v,this.w=Math.acos((l+d+p-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=ne(this.x,t.x,e.x),this.y=ne(this.y,t.y,e.y),this.z=ne(this.z,t.z,e.z),this.w=ne(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=ne(this.x,t,e),this.y=ne(this.y,t,e),this.z=ne(this.z,t,e),this.w=ne(this.w,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ne(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},nh=class extends ds{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Dn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new He(0,0,t,e),this.scissorTest=!1,this.viewport=new He(0,0,t,e);let s={width:t,height:e,depth:i.depth},r=new an(s);this.textures=[];let o=i.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview}_setTextureOptions(t={}){let e={minFilter:Dn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=i,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new Ro(s)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Vi=class extends nh{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},ja=class extends an{constructor(t=null,e=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=Wn,this.minFilter=Wn,this.wrapR=Hs,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var ih=class extends an{constructor(t=null,e=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=Wn,this.minFilter=Wn,this.wrapR=Hs,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var fi=class{constructor(t=new D(1/0,1/0,1/0),e=new D(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(yi.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(yi.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=yi.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,yi):yi.fromBufferAttribute(r,o),yi.applyMatrix4(t.matrixWorld),this.expandByPoint(yi);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),bc.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),bc.copy(i.boundingBox)),bc.applyMatrix4(t.matrixWorld),this.union(bc)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,yi),yi.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Na),Sc.subVectors(this.max,Na),lo.subVectors(t.a,Na),co.subVectors(t.b,Na),ho.subVectors(t.c,Na),zs.subVectors(co,lo),Bs.subVectors(ho,co),pr.subVectors(lo,ho);let e=[0,-zs.z,zs.y,0,-Bs.z,Bs.y,0,-pr.z,pr.y,zs.z,0,-zs.x,Bs.z,0,-Bs.x,pr.z,0,-pr.x,-zs.y,zs.x,0,-Bs.y,Bs.x,0,-pr.y,pr.x,0];return!jf(e,lo,co,ho,Sc)||(e=[1,0,0,0,1,0,0,0,1],!jf(e,lo,co,ho,Sc))?!1:(wc.crossVectors(zs,Bs),e=[wc.x,wc.y,wc.z],jf(e,lo,co,ho,Sc))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,yi).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(yi).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(rs[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),rs[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),rs[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),rs[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),rs[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),rs[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),rs[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),rs[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(rs),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},rs=[new D,new D,new D,new D,new D,new D,new D,new D],yi=new D,bc=new fi,lo=new D,co=new D,ho=new D,zs=new D,Bs=new D,pr=new D,Na=new D,Sc=new D,wc=new D,mr=new D;function jf(n,t,e,i,s){for(let r=0,o=n.length-3;r<=o;r+=3){mr.fromArray(n,r);let a=s.x*Math.abs(mr.x)+s.y*Math.abs(mr.y)+s.z*Math.abs(mr.z),c=t.dot(mr),l=e.dot(mr),h=i.dot(mr);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>a)return!1}return!0}var H_=new fi,Fa=new D,td=new D,Ti=class{constructor(t=new D,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):H_.setFromPoints(t).getCenter(i);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Fa.subVectors(t,this.center);let e=Fa.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector(Fa,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(td.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Fa.copy(t.center).add(td)),this.expandByPoint(Fa.copy(t.center).sub(td))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},os=new D,ed=new D,Tc=new D,Os=new D,nd=new D,Ec=new D,id=new D,Io=class{constructor(t=new D,e=new D(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,os)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=os.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(os.copy(this.origin).addScaledVector(this.direction,e),os.distanceToSquared(t))}distanceSqToSegment(t,e,i,s){ed.copy(t).add(e).multiplyScalar(.5),Tc.copy(e).sub(t).normalize(),Os.copy(this.origin).sub(ed);let r=t.distanceTo(e)*.5,o=-this.direction.dot(Tc),a=Os.dot(this.direction),c=-Os.dot(Tc),l=Os.lengthSq(),h=Math.abs(1-o*o),u,f,d,x;if(h>0)if(u=o*c-a,f=o*a-c,x=r*h,u>=0)if(f>=-x)if(f<=x){let y=1/h;u*=y,f*=y,d=u*(u+o*f+2*a)+f*(o*u+f+2*c)+l}else f=r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*c)+l;else f=-r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*c)+l;else f<=-x?(u=Math.max(0,-(-o*r+a)),f=u>0?-r:Math.min(Math.max(-r,-c),r),d=-u*u+f*(f+2*c)+l):f<=x?(u=0,f=Math.min(Math.max(-r,-c),r),d=f*(f+2*c)+l):(u=Math.max(0,-(o*r+a)),f=u>0?r:Math.min(Math.max(-r,-c),r),d=-u*u+f*(f+2*c)+l);else f=o>0?-r:r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*c)+l;return i&&i.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(ed).addScaledVector(Tc,f),d}intersectSphere(t,e){os.subVectors(t.center,this.origin);let i=os.dot(this.direction),s=os.dot(os)-i*i,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=i-o,c=i+o;return c<0?null:a<0?this.at(c,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,s,r,o,a,c,l=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return l>=0?(i=(t.min.x-f.x)*l,s=(t.max.x-f.x)*l):(i=(t.max.x-f.x)*l,s=(t.min.x-f.x)*l),h>=0?(r=(t.min.y-f.y)*h,o=(t.max.y-f.y)*h):(r=(t.max.y-f.y)*h,o=(t.min.y-f.y)*h),i>o||r>s||((r>i||isNaN(i))&&(i=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(t.min.z-f.z)*u,c=(t.max.z-f.z)*u):(a=(t.max.z-f.z)*u,c=(t.min.z-f.z)*u),i>c||a>s)||((a>i||i!==i)&&(i=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(i>=0?i:s,e)}intersectsBox(t){return this.intersectBox(t,os)!==null}intersectTriangle(t,e,i,s,r){nd.subVectors(e,t),Ec.subVectors(i,t),id.crossVectors(nd,Ec);let o=this.direction.dot(id),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Os.subVectors(this.origin,t);let c=a*this.direction.dot(Ec.crossVectors(Os,Ec));if(c<0)return null;let l=a*this.direction.dot(nd.cross(Os));if(l<0||c+l>o)return null;let h=-a*Os.dot(id);return h<0?null:this.at(h/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},_e=class n{constructor(t,e,i,s,r,o,a,c,l,h,u,f,d,x,y,m){n.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,c,l,h,u,f,d,x,y,m)}set(t,e,i,s,r,o,a,c,l,h,u,f,d,x,y,m){let p=this.elements;return p[0]=t,p[4]=e,p[8]=i,p[12]=s,p[1]=r,p[5]=o,p[9]=a,p[13]=c,p[2]=l,p[6]=h,p[10]=u,p[14]=f,p[3]=d,p[7]=x,p[11]=y,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,i=t.elements,s=1/uo.setFromMatrixColumn(t,0).length(),r=1/uo.setFromMatrixColumn(t,1).length(),o=1/uo.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*o,e[9]=i[9]*o,e[10]=i[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,s=t.y,r=t.z,o=Math.cos(i),a=Math.sin(i),c=Math.cos(s),l=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let f=o*h,d=o*u,x=a*h,y=a*u;e[0]=c*h,e[4]=-c*u,e[8]=l,e[1]=d+x*l,e[5]=f-y*l,e[9]=-a*c,e[2]=y-f*l,e[6]=x+d*l,e[10]=o*c}else if(t.order==="YXZ"){let f=c*h,d=c*u,x=l*h,y=l*u;e[0]=f+y*a,e[4]=x*a-d,e[8]=o*l,e[1]=o*u,e[5]=o*h,e[9]=-a,e[2]=d*a-x,e[6]=y+f*a,e[10]=o*c}else if(t.order==="ZXY"){let f=c*h,d=c*u,x=l*h,y=l*u;e[0]=f-y*a,e[4]=-o*u,e[8]=x+d*a,e[1]=d+x*a,e[5]=o*h,e[9]=y-f*a,e[2]=-o*l,e[6]=a,e[10]=o*c}else if(t.order==="ZYX"){let f=o*h,d=o*u,x=a*h,y=a*u;e[0]=c*h,e[4]=x*l-d,e[8]=f*l+y,e[1]=c*u,e[5]=y*l+f,e[9]=d*l-x,e[2]=-l,e[6]=a*c,e[10]=o*c}else if(t.order==="YZX"){let f=o*c,d=o*l,x=a*c,y=a*l;e[0]=c*h,e[4]=y-f*u,e[8]=x*u+d,e[1]=u,e[5]=o*h,e[9]=-a*h,e[2]=-l*h,e[6]=d*u+x,e[10]=f-y*u}else if(t.order==="XZY"){let f=o*c,d=o*l,x=a*c,y=a*l;e[0]=c*h,e[4]=-u,e[8]=l*h,e[1]=f*u+y,e[5]=o*h,e[9]=d*u-x,e[2]=x*u-d,e[6]=a*h,e[10]=y*u+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(W_,t,X_)}lookAt(t,e,i){let s=this.elements;return ei.subVectors(t,e),ei.lengthSq()===0&&(ei.z=1),ei.normalize(),ks.crossVectors(i,ei),ks.lengthSq()===0&&(Math.abs(i.z)===1?ei.x+=1e-4:ei.z+=1e-4,ei.normalize(),ks.crossVectors(i,ei)),ks.normalize(),Ac.crossVectors(ei,ks),s[0]=ks.x,s[4]=Ac.x,s[8]=ei.x,s[1]=ks.y,s[5]=Ac.y,s[9]=ei.y,s[2]=ks.z,s[6]=Ac.z,s[10]=ei.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[4],c=i[8],l=i[12],h=i[1],u=i[5],f=i[9],d=i[13],x=i[2],y=i[6],m=i[10],p=i[14],v=i[3],M=i[7],_=i[11],T=i[15],E=s[0],I=s[4],R=s[8],w=s[12],b=s[1],P=s[5],N=s[9],V=s[13],G=s[2],q=s[6],W=s[10],nt=s[14],O=s[3],ut=s[7],xt=s[11],_t=s[15];return r[0]=o*E+a*b+c*G+l*O,r[4]=o*I+a*P+c*q+l*ut,r[8]=o*R+a*N+c*W+l*xt,r[12]=o*w+a*V+c*nt+l*_t,r[1]=h*E+u*b+f*G+d*O,r[5]=h*I+u*P+f*q+d*ut,r[9]=h*R+u*N+f*W+d*xt,r[13]=h*w+u*V+f*nt+d*_t,r[2]=x*E+y*b+m*G+p*O,r[6]=x*I+y*P+m*q+p*ut,r[10]=x*R+y*N+m*W+p*xt,r[14]=x*w+y*V+m*nt+p*_t,r[3]=v*E+M*b+_*G+T*O,r[7]=v*I+M*P+_*q+T*ut,r[11]=v*R+M*N+_*W+T*xt,r[15]=v*w+M*V+_*nt+T*_t,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[12],o=t[1],a=t[5],c=t[9],l=t[13],h=t[2],u=t[6],f=t[10],d=t[14],x=t[3],y=t[7],m=t[11],p=t[15];return x*(+r*c*u-s*l*u-r*a*f+i*l*f+s*a*d-i*c*d)+y*(+e*c*d-e*l*f+r*o*f-s*o*d+s*l*h-r*c*h)+m*(+e*l*u-e*a*d-r*o*u+i*o*d+r*a*h-i*l*h)+p*(-s*a*h-e*c*u+e*a*f+s*o*u-i*o*f+i*c*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],u=t[9],f=t[10],d=t[11],x=t[12],y=t[13],m=t[14],p=t[15],v=u*m*l-y*f*l+y*c*d-a*m*d-u*c*p+a*f*p,M=x*f*l-h*m*l-x*c*d+o*m*d+h*c*p-o*f*p,_=h*y*l-x*u*l+x*a*d-o*y*d-h*a*p+o*u*p,T=x*u*c-h*y*c-x*a*f+o*y*f+h*a*m-o*u*m,E=e*v+i*M+s*_+r*T;if(E===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let I=1/E;return t[0]=v*I,t[1]=(y*f*r-u*m*r-y*s*d+i*m*d+u*s*p-i*f*p)*I,t[2]=(a*m*r-y*c*r+y*s*l-i*m*l-a*s*p+i*c*p)*I,t[3]=(u*c*r-a*f*r-u*s*l+i*f*l+a*s*d-i*c*d)*I,t[4]=M*I,t[5]=(h*m*r-x*f*r+x*s*d-e*m*d-h*s*p+e*f*p)*I,t[6]=(x*c*r-o*m*r-x*s*l+e*m*l+o*s*p-e*c*p)*I,t[7]=(o*f*r-h*c*r+h*s*l-e*f*l-o*s*d+e*c*d)*I,t[8]=_*I,t[9]=(x*u*r-h*y*r-x*i*d+e*y*d+h*i*p-e*u*p)*I,t[10]=(o*y*r-x*a*r+x*i*l-e*y*l-o*i*p+e*a*p)*I,t[11]=(h*a*r-o*u*r-h*i*l+e*u*l+o*i*d-e*a*d)*I,t[12]=T*I,t[13]=(h*y*s-x*u*s+x*i*f-e*y*f-h*i*m+e*u*m)*I,t[14]=(x*a*s-o*y*s-x*i*c+e*y*c+o*i*m-e*a*m)*I,t[15]=(o*u*s-h*a*s+h*i*c-e*u*c-o*i*f+e*a*f)*I,this}scale(t){let e=this.elements,i=t.x,s=t.y,r=t.z;return e[0]*=i,e[4]*=s,e[8]*=r,e[1]*=i,e[5]*=s,e[9]*=r,e[2]*=i,e[6]*=s,e[10]*=r,e[3]*=i,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),s=Math.sin(e),r=1-i,o=t.x,a=t.y,c=t.z,l=r*o,h=r*a;return this.set(l*o+i,l*a-s*c,l*c+s*a,0,l*a+s*c,h*a+i,h*c-s*o,0,l*c-s*a,h*c+s*o,r*c*c+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,r,o){return this.set(1,i,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){let s=this.elements,r=e._x,o=e._y,a=e._z,c=e._w,l=r+r,h=o+o,u=a+a,f=r*l,d=r*h,x=r*u,y=o*h,m=o*u,p=a*u,v=c*l,M=c*h,_=c*u,T=i.x,E=i.y,I=i.z;return s[0]=(1-(y+p))*T,s[1]=(d+_)*T,s[2]=(x-M)*T,s[3]=0,s[4]=(d-_)*E,s[5]=(1-(f+p))*E,s[6]=(m+v)*E,s[7]=0,s[8]=(x+M)*I,s[9]=(m-v)*I,s[10]=(1-(f+y))*I,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){let s=this.elements,r=uo.set(s[0],s[1],s[2]).length(),o=uo.set(s[4],s[5],s[6]).length(),a=uo.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],_i.copy(this);let l=1/r,h=1/o,u=1/a;return _i.elements[0]*=l,_i.elements[1]*=l,_i.elements[2]*=l,_i.elements[4]*=h,_i.elements[5]*=h,_i.elements[6]*=h,_i.elements[8]*=u,_i.elements[9]*=u,_i.elements[10]*=u,e.setFromRotationMatrix(_i),i.x=r,i.y=o,i.z=a,this}makePerspective(t,e,i,s,r,o,a=bi,c=!1){let l=this.elements,h=2*r/(e-t),u=2*r/(i-s),f=(e+t)/(e-t),d=(i+s)/(i-s),x,y;if(c)x=r/(o-r),y=o*r/(o-r);else if(a===bi)x=-(o+r)/(o-r),y=-2*o*r/(o-r);else if(a===Qa)x=-o/(o-r),y=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=f,l[12]=0,l[1]=0,l[5]=u,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=x,l[14]=y,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,i,s,r,o,a=bi,c=!1){let l=this.elements,h=2/(e-t),u=2/(i-s),f=-(e+t)/(e-t),d=-(i+s)/(i-s),x,y;if(c)x=1/(o-r),y=o/(o-r);else if(a===bi)x=-2/(o-r),y=-(o+r)/(o-r);else if(a===Qa)x=-1/(o-r),y=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=0,l[12]=f,l[1]=0,l[5]=u,l[9]=0,l[13]=d,l[2]=0,l[6]=0,l[10]=x,l[14]=y,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}},uo=new D,_i=new _e,W_=new D(0,0,0),X_=new D(1,1,1),ks=new D,Ac=new D,ei=new D,S0=new _e,w0=new wi,ii=class n{constructor(t=0,e=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],c=s[1],l=s[5],h=s[9],u=s[2],f=s[6],d=s[10];switch(e){case"XYZ":this._y=Math.asin(ne(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,l),this._z=0);break;case"YXZ":this._x=Math.asin(-ne(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(ne(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-ne(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(ne(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-ne(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return S0.makeRotationFromQuaternion(t),this.setFromRotationMatrix(S0,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return w0.setFromEuler(this),this.setFromQuaternion(w0,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};ii.DEFAULT_ORDER="XYZ";var Po=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},q_=0,T0=new D,fo=new wi,as=new _e,Cc=new D,za=new D,Y_=new D,Z_=new wi,E0=new D(1,0,0),A0=new D(0,1,0),C0=new D(0,0,1),R0={type:"added"},$_={type:"removed"},po={type:"childadded",child:null},sd={type:"childremoved",child:null},Je=class n extends ds{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:q_++}),this.uuid=ki(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let t=new D,e=new ii,i=new wi,s=new D(1,1,1);function r(){i.setFromEuler(e,!1)}function o(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new _e},normalMatrix:{value:new Kt}}),this.matrix=new _e,this.matrixWorld=new _e,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Po,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return fo.setFromAxisAngle(t,e),this.quaternion.multiply(fo),this}rotateOnWorldAxis(t,e){return fo.setFromAxisAngle(t,e),this.quaternion.premultiply(fo),this}rotateX(t){return this.rotateOnAxis(E0,t)}rotateY(t){return this.rotateOnAxis(A0,t)}rotateZ(t){return this.rotateOnAxis(C0,t)}translateOnAxis(t,e){return T0.copy(t).applyQuaternion(this.quaternion),this.position.add(T0.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(E0,t)}translateY(t){return this.translateOnAxis(A0,t)}translateZ(t){return this.translateOnAxis(C0,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(as.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?Cc.copy(t):Cc.set(t,e,i);let s=this.parent;this.updateWorldMatrix(!0,!1),za.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?as.lookAt(za,Cc,this.up):as.lookAt(Cc,za,this.up),this.quaternion.setFromRotationMatrix(as),s&&(as.extractRotation(s.matrixWorld),fo.setFromRotationMatrix(as),this.quaternion.premultiply(fo.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(R0),po.child=t,this.dispatchEvent(po),po.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent($_),sd.child=t,this.dispatchEvent(sd),sd.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),as.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),as.multiply(t.parent.matrixWorld)),t.applyMatrix4(as),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(R0),po.child=t,this.dispatchEvent(po),po.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){let o=this.children[i].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(za,t,Y_),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(za,Z_,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e){let i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let u=c[l];r(t.shapes,u)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(t.materials,this.material[c]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];s.animations.push(r(t.animations,c))}}if(e){let a=o(t.geometries),c=o(t.materials),l=o(t.textures),h=o(t.images),u=o(t.shapes),f=o(t.skeletons),d=o(t.animations),x=o(t.nodes);a.length>0&&(i.geometries=a),c.length>0&&(i.materials=c),l.length>0&&(i.textures=l),h.length>0&&(i.images=h),u.length>0&&(i.shapes=u),f.length>0&&(i.skeletons=f),d.length>0&&(i.animations=d),x.length>0&&(i.nodes=x)}return i.object=s,i;function o(a){let c=[];for(let l in a){let h=a[l];delete h.metadata,c.push(h)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let s=t.children[i];this.add(s.clone())}return this}};Je.DEFAULT_UP=new D(0,1,0);Je.DEFAULT_MATRIX_AUTO_UPDATE=!0;Je.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var vi=new D,ls=new D,rd=new D,cs=new D,mo=new D,go=new D,I0=new D,od=new D,ad=new D,ld=new D,cd=new He,hd=new He,ud=new He,hs=class n{constructor(t=new D,e=new D,i=new D){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,s){s.subVectors(i,e),vi.subVectors(t,e),s.cross(vi);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,i,s,r){vi.subVectors(s,e),ls.subVectors(i,e),rd.subVectors(t,e);let o=vi.dot(vi),a=vi.dot(ls),c=vi.dot(rd),l=ls.dot(ls),h=ls.dot(rd),u=o*l-a*a;if(u===0)return r.set(0,0,0),null;let f=1/u,d=(l*c-a*h)*f,x=(o*h-a*c)*f;return r.set(1-d-x,x,d)}static containsPoint(t,e,i,s){return this.getBarycoord(t,e,i,s,cs)===null?!1:cs.x>=0&&cs.y>=0&&cs.x+cs.y<=1}static getInterpolation(t,e,i,s,r,o,a,c){return this.getBarycoord(t,e,i,s,cs)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,cs.x),c.addScaledVector(o,cs.y),c.addScaledVector(a,cs.z),c)}static getInterpolatedAttribute(t,e,i,s,r,o){return cd.setScalar(0),hd.setScalar(0),ud.setScalar(0),cd.fromBufferAttribute(t,e),hd.fromBufferAttribute(t,i),ud.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(cd,r.x),o.addScaledVector(hd,r.y),o.addScaledVector(ud,r.z),o}static isFrontFacing(t,e,i,s){return vi.subVectors(i,e),ls.subVectors(t,e),vi.cross(ls).dot(s)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,s){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,i,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return vi.subVectors(this.c,this.b),ls.subVectors(this.a,this.b),vi.cross(ls).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return n.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return n.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,s,r){return n.getInterpolation(t,this.a,this.b,this.c,e,i,s,r)}containsPoint(t){return n.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return n.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,s=this.b,r=this.c,o,a;mo.subVectors(s,i),go.subVectors(r,i),od.subVectors(t,i);let c=mo.dot(od),l=go.dot(od);if(c<=0&&l<=0)return e.copy(i);ad.subVectors(t,s);let h=mo.dot(ad),u=go.dot(ad);if(h>=0&&u<=h)return e.copy(s);let f=c*u-h*l;if(f<=0&&c>=0&&h<=0)return o=c/(c-h),e.copy(i).addScaledVector(mo,o);ld.subVectors(t,r);let d=mo.dot(ld),x=go.dot(ld);if(x>=0&&d<=x)return e.copy(r);let y=d*l-c*x;if(y<=0&&l>=0&&x<=0)return a=l/(l-x),e.copy(i).addScaledVector(go,a);let m=h*x-d*u;if(m<=0&&u-h>=0&&d-x>=0)return I0.subVectors(r,s),a=(u-h)/(u-h+(d-x)),e.copy(s).addScaledVector(I0,a);let p=1/(m+y+f);return o=y*p,a=f*p,e.copy(i).addScaledVector(mo,o).addScaledVector(go,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Bg={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Vs={h:0,s:0,l:0},Rc={h:0,s:0,l:0};function fd(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}var gt=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Ge){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,fe.colorSpaceToWorking(this,e),this}setRGB(t,e,i,s=fe.workingColorSpace){return this.r=t,this.g=e,this.b=i,fe.colorSpaceToWorking(this,s),this}setHSL(t,e,i,s=fe.workingColorSpace){if(t=Qd(t,1),e=ne(e,0,1),i=ne(i,0,1),e===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+e):i+e-i*e,o=2*i-r;this.r=fd(o,r,t+1/3),this.g=fd(o,r,t),this.b=fd(o,r,t-1/3)}return fe.colorSpaceToWorking(this,s),this}setStyle(t,e=Ge){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Ge){let i=Bg[t.toLowerCase()];return i!==void 0?this.setHex(i,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=us(t.r),this.g=us(t.g),this.b=us(t.b),this}copyLinearToSRGB(t){return this.r=To(t.r),this.g=To(t.g),this.b=To(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Ge){return fe.workingToColorSpace(Mn.copy(this),t),Math.round(ne(Mn.r*255,0,255))*65536+Math.round(ne(Mn.g*255,0,255))*256+Math.round(ne(Mn.b*255,0,255))}getHexString(t=Ge){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=fe.workingColorSpace){fe.workingToColorSpace(Mn.copy(this),e);let i=Mn.r,s=Mn.g,r=Mn.b,o=Math.max(i,s,r),a=Math.min(i,s,r),c,l,h=(a+o)/2;if(a===o)c=0,l=0;else{let u=o-a;switch(l=h<=.5?u/(o+a):u/(2-o-a),o){case i:c=(s-r)/u+(s<r?6:0);break;case s:c=(r-i)/u+2;break;case r:c=(i-s)/u+4;break}c/=6}return t.h=c,t.s=l,t.l=h,t}getRGB(t,e=fe.workingColorSpace){return fe.workingToColorSpace(Mn.copy(this),e),t.r=Mn.r,t.g=Mn.g,t.b=Mn.b,t}getStyle(t=Ge){fe.workingToColorSpace(Mn.copy(this),t);let e=Mn.r,i=Mn.g,s=Mn.b;return t!==Ge?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,e,i){return this.getHSL(Vs),this.setHSL(Vs.h+t,Vs.s+e,Vs.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(Vs),t.getHSL(Rc);let i=qa(Vs.h,Rc.h,e),s=qa(Vs.s,Rc.s,e),r=qa(Vs.l,Rc.l,e);return this.setHSL(i,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*s,this.g=r[1]*e+r[4]*i+r[7]*s,this.b=r[2]*e+r[5]*i+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Mn=new gt;gt.NAMES=Bg;var J_=0,Gi=class extends ds{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:J_++}),this.uuid=ki(),this.name="",this.type="Material",this.blending=_r,this.side=fs,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Jc,this.blendDst=Qc,this.blendEquation=Ws,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new gt(0,0,0),this.blendAlpha=0,this.depthFunc=vr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=wd,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=yr,this.stencilZFail=yr,this.stencilZPass=yr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==_r&&(i.blending=this.blending),this.side!==fs&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==Jc&&(i.blendSrc=this.blendSrc),this.blendDst!==Qc&&(i.blendDst=this.blendDst),this.blendEquation!==Ws&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==vr&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==wd&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==yr&&(i.stencilFail=this.stencilFail),this.stencilZFail!==yr&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==yr&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let o=[];for(let a in r){let c=r[a];delete c.metadata,o.push(c)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let s=e.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},de=class extends Gi{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new gt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ii,this.combine=Bd,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var sn=new D,Ic=new et,Q_=0,Pe=class{constructor(t,e,i=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Q_++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=th,this.updateRanges=[],this.gpuType=Ii,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)Ic.fromBufferAttribute(this,e),Ic.applyMatrix3(t),this.setXY(e,Ic.x,Ic.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)sn.fromBufferAttribute(this,e),sn.applyMatrix3(t),this.setXYZ(e,sn.x,sn.y,sn.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)sn.fromBufferAttribute(this,e),sn.applyMatrix4(t),this.setXYZ(e,sn.x,sn.y,sn.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)sn.fromBufferAttribute(this,e),sn.applyNormalMatrix(t),this.setXYZ(e,sn.x,sn.y,sn.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)sn.fromBufferAttribute(this,e),sn.transformDirection(t),this.setXYZ(e,sn.x,sn.y,sn.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=Mi(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=be(i,this.array)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Mi(e,this.array)),e}setX(t,e){return this.normalized&&(e=be(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Mi(e,this.array)),e}setY(t,e){return this.normalized&&(e=be(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Mi(e,this.array)),e}setZ(t,e){return this.normalized&&(e=be(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Mi(e,this.array)),e}setW(t,e){return this.normalized&&(e=be(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=be(e,this.array),i=be(i,this.array)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=be(e,this.array),i=be(i,this.array),s=be(s,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t*=this.itemSize,this.normalized&&(e=be(e,this.array),i=be(i,this.array),s=be(s,this.array),r=be(r,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==th&&(t.usage=this.usage),t}};var tl=class extends Pe{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var el=class extends Pe{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var Vt=class extends Pe{constructor(t,e,i){super(new Float32Array(t),e,i)}},K_=0,hi=new _e,dd=new Je,xo=new D,ni=new fi,Ba=new fi,pn=new D,ve=class n extends ds{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:K_++}),this.uuid=ki(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Kd(t)?el:tl)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new Kt().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return hi.makeRotationFromQuaternion(t),this.applyMatrix4(hi),this}rotateX(t){return hi.makeRotationX(t),this.applyMatrix4(hi),this}rotateY(t){return hi.makeRotationY(t),this.applyMatrix4(hi),this}rotateZ(t){return hi.makeRotationZ(t),this.applyMatrix4(hi),this}translate(t,e,i){return hi.makeTranslation(t,e,i),this.applyMatrix4(hi),this}scale(t,e,i){return hi.makeScale(t,e,i),this.applyMatrix4(hi),this}lookAt(t){return dd.lookAt(t),dd.updateMatrix(),this.applyMatrix4(dd.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(xo).negate(),this.translate(xo.x,xo.y,xo.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let i=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Vt(i,3))}else{let i=Math.min(t.length,e.count);for(let s=0;s<i;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new fi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new D(-1/0,-1/0,-1/0),new D(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;i<s;i++){let r=e[i];ni.setFromBufferAttribute(r),this.morphTargetsRelative?(pn.addVectors(this.boundingBox.min,ni.min),this.boundingBox.expandByPoint(pn),pn.addVectors(this.boundingBox.max,ni.max),this.boundingBox.expandByPoint(pn)):(this.boundingBox.expandByPoint(ni.min),this.boundingBox.expandByPoint(ni.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ti);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new D,1/0);return}if(t){let i=this.boundingSphere.center;if(ni.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];Ba.setFromBufferAttribute(a),this.morphTargetsRelative?(pn.addVectors(ni.min,Ba.min),ni.expandByPoint(pn),pn.addVectors(ni.max,Ba.max),ni.expandByPoint(pn)):(ni.expandByPoint(Ba.min),ni.expandByPoint(Ba.max))}ni.getCenter(i);let s=0;for(let r=0,o=t.count;r<o;r++)pn.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared(pn));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],c=this.morphTargetsRelative;for(let l=0,h=a.count;l<h;l++)pn.fromBufferAttribute(a,l),c&&(xo.fromBufferAttribute(t,l),pn.add(xo)),s=Math.max(s,i.distanceToSquared(pn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Pe(new Float32Array(4*i.count),4));let o=this.getAttribute("tangent"),a=[],c=[];for(let R=0;R<i.count;R++)a[R]=new D,c[R]=new D;let l=new D,h=new D,u=new D,f=new et,d=new et,x=new et,y=new D,m=new D;function p(R,w,b){l.fromBufferAttribute(i,R),h.fromBufferAttribute(i,w),u.fromBufferAttribute(i,b),f.fromBufferAttribute(r,R),d.fromBufferAttribute(r,w),x.fromBufferAttribute(r,b),h.sub(l),u.sub(l),d.sub(f),x.sub(f);let P=1/(d.x*x.y-x.x*d.y);isFinite(P)&&(y.copy(h).multiplyScalar(x.y).addScaledVector(u,-d.y).multiplyScalar(P),m.copy(u).multiplyScalar(d.x).addScaledVector(h,-x.x).multiplyScalar(P),a[R].add(y),a[w].add(y),a[b].add(y),c[R].add(m),c[w].add(m),c[b].add(m))}let v=this.groups;v.length===0&&(v=[{start:0,count:t.count}]);for(let R=0,w=v.length;R<w;++R){let b=v[R],P=b.start,N=b.count;for(let V=P,G=P+N;V<G;V+=3)p(t.getX(V+0),t.getX(V+1),t.getX(V+2))}let M=new D,_=new D,T=new D,E=new D;function I(R){T.fromBufferAttribute(s,R),E.copy(T);let w=a[R];M.copy(w),M.sub(T.multiplyScalar(T.dot(w))).normalize(),_.crossVectors(E,w);let P=_.dot(c[R])<0?-1:1;o.setXYZW(R,M.x,M.y,M.z,P)}for(let R=0,w=v.length;R<w;++R){let b=v[R],P=b.start,N=b.count;for(let V=P,G=P+N;V<G;V+=3)I(t.getX(V+0)),I(t.getX(V+1)),I(t.getX(V+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new Pe(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let f=0,d=i.count;f<d;f++)i.setXYZ(f,0,0,0);let s=new D,r=new D,o=new D,a=new D,c=new D,l=new D,h=new D,u=new D;if(t)for(let f=0,d=t.count;f<d;f+=3){let x=t.getX(f+0),y=t.getX(f+1),m=t.getX(f+2);s.fromBufferAttribute(e,x),r.fromBufferAttribute(e,y),o.fromBufferAttribute(e,m),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),a.fromBufferAttribute(i,x),c.fromBufferAttribute(i,y),l.fromBufferAttribute(i,m),a.add(h),c.add(h),l.add(h),i.setXYZ(x,a.x,a.y,a.z),i.setXYZ(y,c.x,c.y,c.z),i.setXYZ(m,l.x,l.y,l.z)}else for(let f=0,d=e.count;f<d;f+=3)s.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),o.fromBufferAttribute(e,f+2),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),i.setXYZ(f+0,h.x,h.y,h.z),i.setXYZ(f+1,h.x,h.y,h.z),i.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)pn.fromBufferAttribute(t,e),pn.normalize(),t.setXYZ(e,pn.x,pn.y,pn.z)}toNonIndexed(){function t(a,c){let l=a.array,h=a.itemSize,u=a.normalized,f=new l.constructor(c.length*h),d=0,x=0;for(let y=0,m=c.length;y<m;y++){a.isInterleavedBufferAttribute?d=c[y]*a.data.stride+a.offset:d=c[y]*h;for(let p=0;p<h;p++)f[x++]=l[d++]}return new Pe(f,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new n,i=this.index.array,s=this.attributes;for(let a in s){let c=s[a],l=t(c,i);e.setAttribute(a,l)}let r=this.morphAttributes;for(let a in r){let c=[],l=r[a];for(let h=0,u=l.length;h<u;h++){let f=l[h],d=t(f,i);c.push(d)}e.morphAttributes[a]=c}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let c in i){let l=i[c];t.data.attributes[c]=l.toJSON(t.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let u=0,f=l.length;u<f;u++){let d=l[u];h.push(d.toJSON(t.data))}h.length>0&&(s[c]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone());let s=t.attributes;for(let l in s){let h=s[l];this.setAttribute(l,h.clone(e))}let r=t.morphAttributes;for(let l in r){let h=[],u=r[l];for(let f=0,d=u.length;f<d;f++)h.push(u[f].clone(e));this.morphAttributes[l]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let l=0,h=o.length;l<h;l++){let u=o[l];this.addGroup(u.start,u.count,u.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},P0=new _e,gr=new Io,Pc=new Ti,L0=new D,Lc=new D,Dc=new D,Uc=new D,pd=new D,Nc=new D,D0=new D,Fc=new D,Tt=class extends Je{constructor(t=new ve,e=new de){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,o=i.morphTargetsRelative;e.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(r&&a){Nc.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let h=a[c],u=r[c];h!==0&&(pd.fromBufferAttribute(u,t),o?Nc.addScaledVector(pd,h):Nc.addScaledVector(pd.sub(e),h))}e.add(Nc)}return e}raycast(t,e){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Pc.copy(i.boundingSphere),Pc.applyMatrix4(r),gr.copy(t.ray).recast(t.near),!(Pc.containsPoint(gr.origin)===!1&&(gr.intersectSphere(Pc,L0)===null||gr.origin.distanceToSquared(L0)>(t.far-t.near)**2))&&(P0.copy(r).invert(),gr.copy(t.ray).applyMatrix4(P0),!(i.boundingBox!==null&&gr.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,gr)))}_computeIntersections(t,e,i){let s,r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,f=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let x=0,y=f.length;x<y;x++){let m=f[x],p=o[m.materialIndex],v=Math.max(m.start,d.start),M=Math.min(a.count,Math.min(m.start+m.count,d.start+d.count));for(let _=v,T=M;_<T;_+=3){let E=a.getX(_),I=a.getX(_+1),R=a.getX(_+2);s=zc(this,p,t,i,l,h,u,E,I,R),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let x=Math.max(0,d.start),y=Math.min(a.count,d.start+d.count);for(let m=x,p=y;m<p;m+=3){let v=a.getX(m),M=a.getX(m+1),_=a.getX(m+2);s=zc(this,o,t,i,l,h,u,v,M,_),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let x=0,y=f.length;x<y;x++){let m=f[x],p=o[m.materialIndex],v=Math.max(m.start,d.start),M=Math.min(c.count,Math.min(m.start+m.count,d.start+d.count));for(let _=v,T=M;_<T;_+=3){let E=_,I=_+1,R=_+2;s=zc(this,p,t,i,l,h,u,E,I,R),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let x=Math.max(0,d.start),y=Math.min(c.count,d.start+d.count);for(let m=x,p=y;m<p;m+=3){let v=m,M=m+1,_=m+2;s=zc(this,o,t,i,l,h,u,v,M,_),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}};function j_(n,t,e,i,s,r,o,a){let c;if(t.side===Fn?c=i.intersectTriangle(o,r,s,!0,a):c=i.intersectTriangle(s,r,o,t.side===fs,a),c===null)return null;Fc.copy(a),Fc.applyMatrix4(n.matrixWorld);let l=e.ray.origin.distanceTo(Fc);return l<e.near||l>e.far?null:{distance:l,point:Fc.clone(),object:n}}function zc(n,t,e,i,s,r,o,a,c,l){n.getVertexPosition(a,Lc),n.getVertexPosition(c,Dc),n.getVertexPosition(l,Uc);let h=j_(n,t,e,i,Lc,Dc,Uc,D0);if(h){let u=new D;hs.getBarycoord(D0,Lc,Dc,Uc,u),s&&(h.uv=hs.getInterpolatedAttribute(s,a,c,l,u,new et)),r&&(h.uv1=hs.getInterpolatedAttribute(r,a,c,l,u,new et)),o&&(h.normal=hs.getInterpolatedAttribute(o,a,c,l,u,new D),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let f={a,b:c,c:l,normal:new D,materialIndex:0};hs.getNormal(Lc,Dc,Uc,f.normal),h.face=f,h.barycoord=u}return h}var mn=class n extends ve{constructor(t=1,e=1,i=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let c=[],l=[],h=[],u=[],f=0,d=0;x("z","y","x",-1,-1,i,e,t,o,r,0),x("z","y","x",1,-1,i,e,-t,o,r,1),x("x","z","y",1,1,t,i,e,s,o,2),x("x","z","y",1,-1,t,i,-e,s,o,3),x("x","y","z",1,-1,t,e,i,s,r,4),x("x","y","z",-1,-1,t,e,-i,s,r,5),this.setIndex(c),this.setAttribute("position",new Vt(l,3)),this.setAttribute("normal",new Vt(h,3)),this.setAttribute("uv",new Vt(u,2));function x(y,m,p,v,M,_,T,E,I,R,w){let b=_/I,P=T/R,N=_/2,V=T/2,G=E/2,q=I+1,W=R+1,nt=0,O=0,ut=new D;for(let xt=0;xt<W;xt++){let _t=xt*P-V;for(let Nt=0;Nt<q;Nt++){let jt=Nt*b-N;ut[y]=jt*v,ut[m]=_t*M,ut[p]=G,l.push(ut.x,ut.y,ut.z),ut[y]=0,ut[m]=0,ut[p]=E>0?1:-1,h.push(ut.x,ut.y,ut.z),u.push(Nt/I),u.push(1-xt/R),nt+=1}}for(let xt=0;xt<R;xt++)for(let _t=0;_t<I;_t++){let Nt=f+_t+q*xt,jt=f+_t+q*(xt+1),Me=f+(_t+1)+q*(xt+1),ue=f+(_t+1)+q*xt;c.push(Nt,jt,ue),c.push(jt,Me,ue),O+=6}a.addGroup(d,O,w),d+=O,f+=nt}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function Ar(n){let t={};for(let e in n){t[e]={};for(let i in n[e]){let s=n[e][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=s.clone():Array.isArray(s)?t[e][i]=s.slice():t[e][i]=s}}return t}function Sn(n){let t={};for(let e=0;e<n.length;e++){let i=Ar(n[e]);for(let s in i)t[s]=i[s]}return t}function tv(n){let t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function jd(n){let t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:fe.workingColorSpace}var Og={clone:Ar,merge:Sn},ev=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,nv=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Xn=class extends Gi{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=ev,this.fragmentShader=nv,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Ar(t.uniforms),this.uniformsGroups=tv(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}},nl=class extends Je{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new _e,this.projectionMatrix=new _e,this.projectionMatrixInverse=new _e,this.coordinateSystem=bi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Gs=new D,U0=new et,N0=new et,bn=class extends nl{constructor(t=50,e=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Ao*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Xa*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Ao*2*Math.atan(Math.tan(Xa*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){Gs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Gs.x,Gs.y).multiplyScalar(-t/Gs.z),Gs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Gs.x,Gs.y).multiplyScalar(-t/Gs.z)}getViewSize(t,e){return this.getViewBounds(t,U0,N0),e.subVectors(N0,U0)}setViewOffset(t,e,i,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Xa*.5*this.fov)/this.zoom,i=2*e,s=this.aspect*i,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*s/c,e-=o.offsetY*i/l,s*=o.width/c,i*=o.height/l}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},yo=-90,_o=1,sh=class extends Je{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new bn(yo,_o,t,e);s.layers=this.layers,this.add(s);let r=new bn(yo,_o,t,e);r.layers=this.layers,this.add(r);let o=new bn(yo,_o,t,e);o.layers=this.layers,this.add(o);let a=new bn(yo,_o,t,e);a.layers=this.layers,this.add(a);let c=new bn(yo,_o,t,e);c.layers=this.layers,this.add(c);let l=new bn(yo,_o,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,s,r,o,a,c]=e;for(let l of e)this.remove(l);if(t===bi)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===Qa)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,c,l,h]=this.children,u=t.getRenderTarget(),f=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),x=t.xr.enabled;t.xr.enabled=!1;let y=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,t.setRenderTarget(i,0,s),t.render(e,r),t.setRenderTarget(i,1,s),t.render(e,o),t.setRenderTarget(i,2,s),t.render(e,a),t.setRenderTarget(i,3,s),t.render(e,c),t.setRenderTarget(i,4,s),t.render(e,l),i.texture.generateMipmaps=y,t.setRenderTarget(i,5,s),t.render(e,h),t.setRenderTarget(u,f,d),t.xr.enabled=x,i.texture.needsPMREMUpdate=!0}},il=class extends an{constructor(t=[],e=Tr,i,s,r,o,a,c,l,h){super(t,e,i,s,r,o,a,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},rh=class extends Vi{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new il(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new mn(5,5,5),r=new Xn({name:"CubemapFromEquirect",uniforms:Ar(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Fn,blending:gs});r.uniforms.tEquirect.value=e;let o=new Tt(s,r),a=e.minFilter;return e.minFilter===qi&&(e.minFilter=Dn),new sh(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,i=!0,s=!0){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,i,s);t.setRenderTarget(r)}},ie=class extends Je{constructor(){super(),this.isGroup=!0,this.type="Group"}},iv={type:"move"},Lo=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ie,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ie,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new D,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new D),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ie,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new D,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new D),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let s=null,r=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){o=!0;for(let y of t.hand.values()){let m=e.getJointPose(y,i),p=this._getHandJoint(l,y);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}let h=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],f=h.position.distanceTo(u.position),d=.02,x=.005;l.inputState.pinching&&f>d+x?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&f<=d-x&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(iv)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new ie;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}};var sl=class n{constructor(t,e=1,i=1e3){this.isFog=!0,this.name="",this.color=new gt(t),this.near=e,this.far=i}clone(){return new n(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},rl=class extends Je{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ii,this.environmentIntensity=1,this.environmentRotation=new ii,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}},ol=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=th,this.updateRanges=[],this.version=0,this.uuid=ki()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,i){t*=this.stride,i*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[i+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=ki()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),i=new this.constructor(e,this.stride);return i.setUsage(this.usage),i}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=ki()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},Ln=new D,Do=class n{constructor(t,e,i,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=i,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,i=this.data.count;e<i;e++)Ln.fromBufferAttribute(this,e),Ln.applyMatrix4(t),this.setXYZ(e,Ln.x,Ln.y,Ln.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)Ln.fromBufferAttribute(this,e),Ln.applyNormalMatrix(t),this.setXYZ(e,Ln.x,Ln.y,Ln.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)Ln.fromBufferAttribute(this,e),Ln.transformDirection(t),this.setXYZ(e,Ln.x,Ln.y,Ln.z);return this}getComponent(t,e){let i=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(i=Mi(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=be(i,this.array)),this.data.array[t*this.data.stride+this.offset+e]=i,this}setX(t,e){return this.normalized&&(e=be(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=be(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=be(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=be(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=Mi(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=Mi(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=Mi(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=Mi(e,this.array)),e}setXY(t,e,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=be(e,this.array),i=be(i,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this}setXYZ(t,e,i,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=be(e,this.array),i=be(i,this.array),s=be(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=be(e,this.array),i=be(i,this.array),s=be(s,this.array),r=be(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new Pe(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new n(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},Ei=class extends Gi{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new gt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},vo,Oa=new D,Mo=new D,bo=new D,So=new et,ka=new et,kg=new _e,Bc=new D,Va=new D,Oc=new D,F0=new et,md=new et,z0=new et,Ai=class extends Je{constructor(t=new Ei){if(super(),this.isSprite=!0,this.type="Sprite",vo===void 0){vo=new ve;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new ol(e,5);vo.setIndex([0,1,2,0,2,3]),vo.setAttribute("position",new Do(i,3,0,!1)),vo.setAttribute("uv",new Do(i,2,3,!1))}this.geometry=vo,this.material=t,this.center=new et(.5,.5),this.count=1}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Mo.setFromMatrixScale(this.matrixWorld),kg.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),bo.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Mo.multiplyScalar(-bo.z);let i=this.material.rotation,s,r;i!==0&&(r=Math.cos(i),s=Math.sin(i));let o=this.center;kc(Bc.set(-.5,-.5,0),bo,o,Mo,s,r),kc(Va.set(.5,-.5,0),bo,o,Mo,s,r),kc(Oc.set(.5,.5,0),bo,o,Mo,s,r),F0.set(0,0),md.set(1,0),z0.set(1,1);let a=t.ray.intersectTriangle(Bc,Va,Oc,!1,Oa);if(a===null&&(kc(Va.set(-.5,.5,0),bo,o,Mo,s,r),md.set(0,1),a=t.ray.intersectTriangle(Bc,Oc,Va,!1,Oa),a===null))return;let c=t.ray.origin.distanceTo(Oa);c<t.near||c>t.far||e.push({distance:c,point:Oa.clone(),uv:hs.getInterpolation(Oa,Bc,Va,Oc,F0,md,z0,new et),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}};function kc(n,t,e,i,s,r){So.subVectors(n,e).addScalar(.5).multiply(i),s!==void 0?(ka.x=r*So.x-s*So.y,ka.y=s*So.x+r*So.y):ka.copy(So),n.copy(t),n.x+=ka.x,n.y+=ka.y,n.applyMatrix4(kg)}var Uo=class extends an{constructor(t=null,e=1,i=1,s,r,o,a,c,l=Wn,h=Wn,u,f){super(null,o,a,c,l,h,s,r,u,f),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var No=class extends Pe{constructor(t,e,i,s=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},wo=new _e,B0=new _e,Vc=[],O0=new fi,sv=new _e,Ga=new Tt,Ha=new Ti,Hi=class extends Tt{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new No(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,sv)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new fi),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,wo),O0.copy(t.boundingBox).applyMatrix4(wo),this.boundingBox.union(O0)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Ti),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,wo),Ha.copy(t.boundingSphere).applyMatrix4(wo),this.boundingSphere.union(Ha)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let i=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,o=t*r+1;for(let a=0;a<i.length;a++)i[a]=s[o+a]}raycast(t,e){let i=this.matrixWorld,s=this.count;if(Ga.geometry=this.geometry,Ga.material=this.material,Ga.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ha.copy(this.boundingSphere),Ha.applyMatrix4(i),t.ray.intersectsSphere(Ha)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,wo),B0.multiplyMatrices(i,wo),Ga.matrixWorld=B0,Ga.raycast(t,Vc);for(let o=0,a=Vc.length;o<a;o++){let c=Vc[o];c.instanceId=r,c.object=this,e.push(c)}Vc.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new No(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){let i=e.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new Uo(new Float32Array(s*this.count),s,this.count,Oh,Ii));let r=this.morphTexture.source.data.data,o=0;for(let l=0;l<i.length;l++)o+=i[l];let a=this.geometry.morphTargetsRelative?1:1-o,c=s*t;r[c]=a,r.set(i,c+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},gd=new D,rv=new D,ov=new Kt,ui=class{constructor(t=new D(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let s=gd.subVectors(i,e).cross(rv.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let i=t.delta(gd),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(i,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||ov.getNormalMatrix(t),s=this.coplanarPoint(gd).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},xr=new Ti,av=new et(.5,.5),Gc=new D,Fo=class{constructor(t=new ui,e=new ui,i=new ui,s=new ui,r=new ui,o=new ui){this.planes=[t,e,i,s,r,o]}set(t,e,i,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(i),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=bi,i=!1){let s=this.planes,r=t.elements,o=r[0],a=r[1],c=r[2],l=r[3],h=r[4],u=r[5],f=r[6],d=r[7],x=r[8],y=r[9],m=r[10],p=r[11],v=r[12],M=r[13],_=r[14],T=r[15];if(s[0].setComponents(l-o,d-h,p-x,T-v).normalize(),s[1].setComponents(l+o,d+h,p+x,T+v).normalize(),s[2].setComponents(l+a,d+u,p+y,T+M).normalize(),s[3].setComponents(l-a,d-u,p-y,T-M).normalize(),i)s[4].setComponents(c,f,m,_).normalize(),s[5].setComponents(l-c,d-f,p-m,T-_).normalize();else if(s[4].setComponents(l-c,d-f,p-m,T-_).normalize(),e===bi)s[5].setComponents(l+c,d+f,p+m,T+_).normalize();else if(e===Qa)s[5].setComponents(c,f,m,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),xr.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),xr.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(xr)}intersectsSprite(t){xr.center.set(0,0,0);let e=av.distanceTo(t.center);return xr.radius=.7071067811865476+e,xr.applyMatrix4(t.matrixWorld),this.intersectsSphere(xr)}intersectsSphere(t){let e=this.planes,i=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let s=e[i];if(Gc.x=s.normal.x>0?t.max.x:t.min.x,Gc.y=s.normal.y>0?t.max.y:t.min.y,Gc.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Gc)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var oh=class extends Gi{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new gt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},k0=new _e,Td=new Io,Hc=new Ti,Wc=new D,zo=class extends Je{constructor(t=new ve,e=new oh){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){let i=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Hc.copy(i.boundingSphere),Hc.applyMatrix4(s),Hc.radius+=r,t.ray.intersectsSphere(Hc)===!1)return;k0.copy(s).invert(),Td.copy(t.ray).applyMatrix4(k0);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=i.index,u=i.attributes.position;if(l!==null){let f=Math.max(0,o.start),d=Math.min(l.count,o.start+o.count);for(let x=f,y=d;x<y;x++){let m=l.getX(x);Wc.fromBufferAttribute(u,m),V0(Wc,m,c,s,t,e,this)}}else{let f=Math.max(0,o.start),d=Math.min(u.count,o.start+o.count);for(let x=f,y=d;x<y;x++)Wc.fromBufferAttribute(u,x),V0(Wc,x,c,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function V0(n,t,e,i,s,r,o){let a=Td.distanceSqToPoint(n);if(a<e){let c=new D;Td.closestPointToPoint(n,c),c.applyMatrix4(i);let l=s.ray.origin.distanceTo(c);if(l<s.near||l>s.far)return;r.push({distance:l,distanceToRay:Math.sqrt(a),point:c,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var Un=class extends an{constructor(t,e,i,s,r,o,a,c,l){super(t,e,i,s,r,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},al=class extends an{constructor(t,e,i=Zs,s,r,o,a=Wn,c=Wn,l,h=Eo,u=1){if(h!==Eo&&h!==Xo)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:t,height:e,depth:u};super(f,s,r,o,a,c,h,i,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Ro(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},ll=class extends an{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},cl=class n extends ve{constructor(t=1,e=1,i=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:t,height:e,capSegments:i,radialSegments:s,heightSegments:r},e=Math.max(0,e),i=Math.max(1,Math.floor(i)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));let o=[],a=[],c=[],l=[],h=e/2,u=Math.PI/2*t,f=e,d=2*u+f,x=i*2+r,y=s+1,m=new D,p=new D;for(let v=0;v<=x;v++){let M=0,_=0,T=0,E=0;if(v<=i){let w=v/i,b=w*Math.PI/2;_=-h-t*Math.cos(b),T=t*Math.sin(b),E=-t*Math.cos(b),M=w*u}else if(v<=i+r){let w=(v-i)/r;_=-h+w*e,T=t,E=0,M=u+w*f}else{let w=(v-i-r)/i,b=w*Math.PI/2;_=h+t*Math.sin(b),T=t*Math.cos(b),E=t*Math.sin(b),M=u+f+w*u}let I=Math.max(0,Math.min(1,M/d)),R=0;v===0?R=.5/s:v===x&&(R=-.5/s);for(let w=0;w<=s;w++){let b=w/s,P=b*Math.PI*2,N=Math.sin(P),V=Math.cos(P);p.x=-T*V,p.y=_,p.z=T*N,a.push(p.x,p.y,p.z),m.set(-T*V,E,T*N),m.normalize(),c.push(m.x,m.y,m.z),l.push(b+R,I)}if(v>0){let w=(v-1)*y;for(let b=0;b<s;b++){let P=w+b,N=w+b+1,V=v*y+b,G=v*y+b+1;o.push(P,N,V),o.push(N,G,V)}}}this.setIndex(o),this.setAttribute("position",new Vt(a,3)),this.setAttribute("normal",new Vt(c,3)),this.setAttribute("uv",new Vt(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}},ps=class n extends ve{constructor(t=1,e=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:i,thetaLength:s},e=Math.max(3,e);let r=[],o=[],a=[],c=[],l=new D,h=new et;o.push(0,0,0),a.push(0,0,1),c.push(.5,.5);for(let u=0,f=3;u<=e;u++,f+=3){let d=i+u/e*s;l.x=t*Math.cos(d),l.y=t*Math.sin(d),o.push(l.x,l.y,l.z),a.push(0,0,1),h.x=(o[f]/t+1)/2,h.y=(o[f+1]/t+1)/2,c.push(h.x,h.y)}for(let u=1;u<=e;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new Vt(o,3)),this.setAttribute("normal",new Vt(a,3)),this.setAttribute("uv",new Vt(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.segments,t.thetaStart,t.thetaLength)}},se=class n extends ve{constructor(t=1,e=1,i=1,s=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};let l=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],f=[],d=[],x=0,y=[],m=i/2,p=0;v(),o===!1&&(t>0&&M(!0),e>0&&M(!1)),this.setIndex(h),this.setAttribute("position",new Vt(u,3)),this.setAttribute("normal",new Vt(f,3)),this.setAttribute("uv",new Vt(d,2));function v(){let _=new D,T=new D,E=0,I=(e-t)/i;for(let R=0;R<=r;R++){let w=[],b=R/r,P=b*(e-t)+t;for(let N=0;N<=s;N++){let V=N/s,G=V*c+a,q=Math.sin(G),W=Math.cos(G);T.x=P*q,T.y=-b*i+m,T.z=P*W,u.push(T.x,T.y,T.z),_.set(q,I,W).normalize(),f.push(_.x,_.y,_.z),d.push(V,1-b),w.push(x++)}y.push(w)}for(let R=0;R<s;R++)for(let w=0;w<r;w++){let b=y[w][R],P=y[w+1][R],N=y[w+1][R+1],V=y[w][R+1];(t>0||w!==0)&&(h.push(b,P,V),E+=3),(e>0||w!==r-1)&&(h.push(P,N,V),E+=3)}l.addGroup(p,E,0),p+=E}function M(_){let T=x,E=new et,I=new D,R=0,w=_===!0?t:e,b=_===!0?1:-1;for(let N=1;N<=s;N++)u.push(0,m*b,0),f.push(0,b,0),d.push(.5,.5),x++;let P=x;for(let N=0;N<=s;N++){let G=N/s*c+a,q=Math.cos(G),W=Math.sin(G);I.x=w*W,I.y=m*b,I.z=w*q,u.push(I.x,I.y,I.z),f.push(0,b,0),E.x=q*.5+.5,E.y=W*.5*b+.5,d.push(E.x,E.y),x++}for(let N=0;N<s;N++){let V=T+N,G=P+N;_===!0?h.push(G,G+1,V):h.push(G+1,G,V),R+=3}l.addGroup(p,R,_===!0?1:2),p+=R}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},xn=class n extends se{constructor(t=1,e=1,i=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,t,e,i,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(t){return new n(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},hl=class n extends ve{constructor(t=[],e=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:i,detail:s};let r=[],o=[];a(s),l(i),h(),this.setAttribute("position",new Vt(r,3)),this.setAttribute("normal",new Vt(r.slice(),3)),this.setAttribute("uv",new Vt(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(v){let M=new D,_=new D,T=new D;for(let E=0;E<e.length;E+=3)d(e[E+0],M),d(e[E+1],_),d(e[E+2],T),c(M,_,T,v)}function c(v,M,_,T){let E=T+1,I=[];for(let R=0;R<=E;R++){I[R]=[];let w=v.clone().lerp(_,R/E),b=M.clone().lerp(_,R/E),P=E-R;for(let N=0;N<=P;N++)N===0&&R===E?I[R][N]=w:I[R][N]=w.clone().lerp(b,N/P)}for(let R=0;R<E;R++)for(let w=0;w<2*(E-R)-1;w++){let b=Math.floor(w/2);w%2===0?(f(I[R][b+1]),f(I[R+1][b]),f(I[R][b])):(f(I[R][b+1]),f(I[R+1][b+1]),f(I[R+1][b]))}}function l(v){let M=new D;for(let _=0;_<r.length;_+=3)M.x=r[_+0],M.y=r[_+1],M.z=r[_+2],M.normalize().multiplyScalar(v),r[_+0]=M.x,r[_+1]=M.y,r[_+2]=M.z}function h(){let v=new D;for(let M=0;M<r.length;M+=3){v.x=r[M+0],v.y=r[M+1],v.z=r[M+2];let _=m(v)/2/Math.PI+.5,T=p(v)/Math.PI+.5;o.push(_,1-T)}x(),u()}function u(){for(let v=0;v<o.length;v+=6){let M=o[v+0],_=o[v+2],T=o[v+4],E=Math.max(M,_,T),I=Math.min(M,_,T);E>.9&&I<.1&&(M<.2&&(o[v+0]+=1),_<.2&&(o[v+2]+=1),T<.2&&(o[v+4]+=1))}}function f(v){r.push(v.x,v.y,v.z)}function d(v,M){let _=v*3;M.x=t[_+0],M.y=t[_+1],M.z=t[_+2]}function x(){let v=new D,M=new D,_=new D,T=new D,E=new et,I=new et,R=new et;for(let w=0,b=0;w<r.length;w+=9,b+=6){v.set(r[w+0],r[w+1],r[w+2]),M.set(r[w+3],r[w+4],r[w+5]),_.set(r[w+6],r[w+7],r[w+8]),E.set(o[b+0],o[b+1]),I.set(o[b+2],o[b+3]),R.set(o[b+4],o[b+5]),T.copy(v).add(M).add(_).divideScalar(3);let P=m(T);y(E,b+0,v,P),y(I,b+2,M,P),y(R,b+4,_,P)}}function y(v,M,_,T){T<0&&v.x===1&&(o[M]=v.x-1),_.x===0&&_.z===0&&(o[M]=T/2/Math.PI+.5)}function m(v){return Math.atan2(v.z,-v.x)}function p(v){return Math.atan2(-v.y,Math.sqrt(v.x*v.x+v.z*v.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.vertices,t.indices,t.radius,t.details)}};var si=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(t,e){let i=this.getUtoTmapping(t);return this.getPoint(i,e)}getPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return e}getSpacedPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPointAt(i/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],i,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)i=this.getPoint(o/t),r+=i.distanceTo(s),e.push(r),s=i;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let i=this.getLengths(),s=0,r=i.length,o;e?o=e:o=t*i[r-1];let a=0,c=r-1,l;for(;a<=c;)if(s=Math.floor(a+(c-a)/2),l=i[s]-o,l<0)a=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,i[s]===o)return s/(r-1);let h=i[s],f=i[s+1]-h,d=(o-h)/f;return(s+d)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),c=e||(o.isVector2?new et:new D);return c.copy(a).sub(o).normalize(),c}getTangentAt(t,e){let i=this.getUtoTmapping(t);return this.getTangent(i,e)}computeFrenetFrames(t,e=!1){let i=new D,s=[],r=[],o=[],a=new D,c=new _e;for(let d=0;d<=t;d++){let x=d/t;s[d]=this.getTangentAt(x,new D)}r[0]=new D,o[0]=new D;let l=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),f=Math.abs(s[0].z);h<=l&&(l=h,i.set(1,0,0)),u<=l&&(l=u,i.set(0,1,0)),f<=l&&i.set(0,0,1),a.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let d=1;d<=t;d++){if(r[d]=r[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(s[d-1],s[d]),a.length()>Number.EPSILON){a.normalize();let x=Math.acos(ne(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(c.makeRotationAxis(a,x))}o[d].crossVectors(s[d],r[d])}if(e===!0){let d=Math.acos(ne(r[0].dot(r[t]),-1,1));d/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(d=-d);for(let x=1;x<=t;x++)r[x].applyMatrix4(c.makeRotationAxis(s[x],d*x)),o[x].crossVectors(s[x],r[x])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},Bo=class extends si{constructor(t=0,e=0,i=1,s=1,r=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(t,e=new et){let i=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+t*r,c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),f=c-this.aX,d=l-this.aY;c=f*h-d*u+this.aX,l=f*u+d*h+this.aY}return i.set(c,l)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},ah=class extends Bo{constructor(t,e,i,s,r,o){super(t,e,i,i,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function tp(){let n=0,t=0,e=0,i=0;function s(r,o,a,c){n=r,t=a,e=-3*r+3*o-2*a-c,i=2*r-2*o+a+c}return{initCatmullRom:function(r,o,a,c,l){s(o,a,l*(a-r),l*(c-o))},initNonuniformCatmullRom:function(r,o,a,c,l,h,u){let f=(o-r)/l-(a-r)/(l+h)+(a-o)/h,d=(a-o)/h-(c-o)/(h+u)+(c-a)/u;f*=h,d*=h,s(o,a,f,d)},calc:function(r){let o=r*r,a=o*r;return n+t*r+e*o+i*a}}}var Xc=new D,xd=new tp,yd=new tp,_d=new tp,lh=class extends si{constructor(t=[],e=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=i,this.tension=s}getPoint(t,e=new D){let i=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:c===0&&a===r-1&&(a=r-2,c=1);let l,h;this.closed||a>0?l=s[(a-1)%r]:(Xc.subVectors(s[0],s[1]).add(s[0]),l=Xc);let u=s[a%r],f=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(Xc.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Xc),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,x=Math.pow(l.distanceToSquared(u),d),y=Math.pow(u.distanceToSquared(f),d),m=Math.pow(f.distanceToSquared(h),d);y<1e-4&&(y=1),x<1e-4&&(x=y),m<1e-4&&(m=y),xd.initNonuniformCatmullRom(l.x,u.x,f.x,h.x,x,y,m),yd.initNonuniformCatmullRom(l.y,u.y,f.y,h.y,x,y,m),_d.initNonuniformCatmullRom(l.z,u.z,f.z,h.z,x,y,m)}else this.curveType==="catmullrom"&&(xd.initCatmullRom(l.x,u.x,f.x,h.x,this.tension),yd.initCatmullRom(l.y,u.y,f.y,h.y,this.tension),_d.initCatmullRom(l.z,u.z,f.z,h.z,this.tension));return i.set(xd.calc(c),yd.calc(c),_d.calc(c)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(new D().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function G0(n,t,e,i,s){let r=(i-t)*.5,o=(s-e)*.5,a=n*n,c=n*a;return(2*e-2*i+r+o)*c+(-3*e+3*i-2*r-o)*a+r*n+e}function lv(n,t){let e=1-n;return e*e*t}function cv(n,t){return 2*(1-n)*n*t}function hv(n,t){return n*n*t}function Ya(n,t,e,i){return lv(n,t)+cv(n,e)+hv(n,i)}function uv(n,t){let e=1-n;return e*e*e*t}function fv(n,t){let e=1-n;return 3*e*e*n*t}function dv(n,t){return 3*(1-n)*n*n*t}function pv(n,t){return n*n*n*t}function Za(n,t,e,i,s){return uv(n,t)+fv(n,e)+dv(n,i)+pv(n,s)}var ul=class extends si{constructor(t=new et,e=new et,i=new et,s=new et){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new et){let i=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(Za(t,s.x,r.x,o.x,a.x),Za(t,s.y,r.y,o.y,a.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},ch=class extends si{constructor(t=new D,e=new D,i=new D,s=new D){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new D){let i=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(Za(t,s.x,r.x,o.x,a.x),Za(t,s.y,r.y,o.y,a.y),Za(t,s.z,r.z,o.z,a.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},fl=class extends si{constructor(t=new et,e=new et){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new et){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new et){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},hh=class extends si{constructor(t=new D,e=new D){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new D){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new D){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},dl=class extends si{constructor(t=new et,e=new et,i=new et){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new et){let i=e,s=this.v0,r=this.v1,o=this.v2;return i.set(Ya(t,s.x,r.x,o.x),Ya(t,s.y,r.y,o.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},uh=class extends si{constructor(t=new D,e=new D,i=new D){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new D){let i=e,s=this.v0,r=this.v1,o=this.v2;return i.set(Ya(t,s.x,r.x,o.x),Ya(t,s.y,r.y,o.y),Ya(t,s.z,r.z,o.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},pl=class extends si{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new et){let i=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,c=s[o===0?o:o-1],l=s[o],h=s[o>s.length-2?s.length-1:o+1],u=s[o>s.length-3?s.length-1:o+2];return i.set(G0(a,c.x,l.x,h.x,u.x),G0(a,c.y,l.y,h.y,u.y)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(new et().fromArray(s))}return this}},Ed=Object.freeze({__proto__:null,ArcCurve:ah,CatmullRomCurve3:lh,CubicBezierCurve:ul,CubicBezierCurve3:ch,EllipseCurve:Bo,LineCurve:fl,LineCurve3:hh,QuadraticBezierCurve:dl,QuadraticBezierCurve3:uh,SplineCurve:pl}),fh=class extends si{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let i=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Ed[i](e,t))}return this}getPoint(t,e){let i=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=i){let o=s[r]-i,a=this.curves[r],c=a.getLength(),l=c===0?0:1-o/c;return a.getPointAt(l,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let i=0,s=this.curves.length;i<s;i++)e+=this.curves[i].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],i;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,c=o.getPoints(a);for(let l=0;l<c.length;l++){let h=c[l];i&&i.equals(h)||(e.push(h),i=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,i=this.curves.length;e<i;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let s=t.curves[e];this.curves.push(new Ed[s.type]().fromJSON(s))}return this}},Oo=class extends fh{constructor(t){super(),this.type="Path",this.currentPoint=new et,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,i=t.length;e<i;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let i=new fl(this.currentPoint.clone(),new et(t,e));return this.curves.push(i),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,i,s){let r=new dl(this.currentPoint.clone(),new et(t,e),new et(i,s));return this.curves.push(r),this.currentPoint.set(i,s),this}bezierCurveTo(t,e,i,s,r,o){let a=new ul(this.currentPoint.clone(),new et(t,e),new et(i,s),new et(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),i=new pl(e);return this.curves.push(i),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,i,s,r,o){let a=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(t+a,e+c,i,s,r,o),this}absarc(t,e,i,s,r,o){return this.absellipse(t,e,i,i,s,r,o),this}ellipse(t,e,i,s,r,o,a,c){let l=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+l,e+h,i,s,r,o,a,c),this}absellipse(t,e,i,s,r,o,a,c){let l=new Bo(t,e,i,s,r,o,a,c);if(this.curves.length>0){let u=l.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(l);let h=l.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},Hn=class extends Oo{constructor(t){super(t),this.uuid=ki(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let i=0,s=this.holes.length;i<s;i++)e[i]=this.holes[i].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,i=this.holes.length;e<i;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let s=t.holes[e];this.holes.push(new Oo().fromJSON(s))}return this}};function mv(n,t,e=2){let i=t&&t.length,s=i?t[0]*e:n.length,r=Vg(n,0,s,e,!0),o=[];if(!r||r.next===r.prev)return o;let a,c,l;if(i&&(r=vv(n,t,r,e)),n.length>80*e){a=1/0,c=1/0;let h=-1/0,u=-1/0;for(let f=e;f<s;f+=e){let d=n[f],x=n[f+1];d<a&&(a=d),x<c&&(c=x),d>h&&(h=d),x>u&&(u=x)}l=Math.max(h-a,u-c),l=l!==0?32767/l:0}return ml(r,o,e,a,c,l,0),o}function Vg(n,t,e,i,s){let r;if(s===Pv(n,t,e,i)>0)for(let o=t;o<e;o+=i)r=H0(o/i|0,n[o],n[o+1],r);else for(let o=e-i;o>=t;o-=i)r=H0(o/i|0,n[o],n[o+1],r);return r&&ko(r,r.next)&&(xl(r),r=r.next),r}function br(n,t){if(!n)return n;t||(t=n);let e=n,i;do if(i=!1,!e.steiner&&(ko(e,e.next)||$e(e.prev,e,e.next)===0)){if(xl(e),e=t=e.prev,e===e.next)break;i=!0}else e=e.next;while(i||e!==t);return t}function ml(n,t,e,i,s,r,o){if(!n)return;!o&&r&&Tv(n,i,s,r);let a=n;for(;n.prev!==n.next;){let c=n.prev,l=n.next;if(r?xv(n,i,s,r):gv(n)){t.push(c.i,n.i,l.i),xl(n),n=l.next,a=l.next;continue}if(n=l,n===a){o?o===1?(n=yv(br(n),t),ml(n,t,e,i,s,r,2)):o===2&&_v(n,t,e,i,s,r):ml(br(n),t,e,i,s,r,1);break}}}function gv(n){let t=n.prev,e=n,i=n.next;if($e(t,e,i)>=0)return!1;let s=t.x,r=e.x,o=i.x,a=t.y,c=e.y,l=i.y,h=Math.min(s,r,o),u=Math.min(a,c,l),f=Math.max(s,r,o),d=Math.max(a,c,l),x=i.next;for(;x!==t;){if(x.x>=h&&x.x<=f&&x.y>=u&&x.y<=d&&Wa(s,a,r,c,o,l,x.x,x.y)&&$e(x.prev,x,x.next)>=0)return!1;x=x.next}return!0}function xv(n,t,e,i){let s=n.prev,r=n,o=n.next;if($e(s,r,o)>=0)return!1;let a=s.x,c=r.x,l=o.x,h=s.y,u=r.y,f=o.y,d=Math.min(a,c,l),x=Math.min(h,u,f),y=Math.max(a,c,l),m=Math.max(h,u,f),p=Ad(d,x,t,e,i),v=Ad(y,m,t,e,i),M=n.prevZ,_=n.nextZ;for(;M&&M.z>=p&&_&&_.z<=v;){if(M.x>=d&&M.x<=y&&M.y>=x&&M.y<=m&&M!==s&&M!==o&&Wa(a,h,c,u,l,f,M.x,M.y)&&$e(M.prev,M,M.next)>=0||(M=M.prevZ,_.x>=d&&_.x<=y&&_.y>=x&&_.y<=m&&_!==s&&_!==o&&Wa(a,h,c,u,l,f,_.x,_.y)&&$e(_.prev,_,_.next)>=0))return!1;_=_.nextZ}for(;M&&M.z>=p;){if(M.x>=d&&M.x<=y&&M.y>=x&&M.y<=m&&M!==s&&M!==o&&Wa(a,h,c,u,l,f,M.x,M.y)&&$e(M.prev,M,M.next)>=0)return!1;M=M.prevZ}for(;_&&_.z<=v;){if(_.x>=d&&_.x<=y&&_.y>=x&&_.y<=m&&_!==s&&_!==o&&Wa(a,h,c,u,l,f,_.x,_.y)&&$e(_.prev,_,_.next)>=0)return!1;_=_.nextZ}return!0}function yv(n,t){let e=n;do{let i=e.prev,s=e.next.next;!ko(i,s)&&Hg(i,e,e.next,s)&&gl(i,s)&&gl(s,i)&&(t.push(i.i,e.i,s.i),xl(e),xl(e.next),e=n=s),e=e.next}while(e!==n);return br(e)}function _v(n,t,e,i,s,r){let o=n;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&Cv(o,a)){let c=Wg(o,a);o=br(o,o.next),c=br(c,c.next),ml(o,t,e,i,s,r,0),ml(c,t,e,i,s,r,0);return}a=a.next}o=o.next}while(o!==n)}function vv(n,t,e,i){let s=[];for(let r=0,o=t.length;r<o;r++){let a=t[r]*i,c=r<o-1?t[r+1]*i:n.length,l=Vg(n,a,c,i,!1);l===l.next&&(l.steiner=!0),s.push(Av(l))}s.sort(Mv);for(let r=0;r<s.length;r++)e=bv(s[r],e);return e}function Mv(n,t){let e=n.x-t.x;if(e===0&&(e=n.y-t.y,e===0)){let i=(n.next.y-n.y)/(n.next.x-n.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=i-s}return e}function bv(n,t){let e=Sv(n,t);if(!e)return t;let i=Wg(e,n);return br(i,i.next),br(e,e.next)}function Sv(n,t){let e=t,i=n.x,s=n.y,r=-1/0,o;if(ko(n,e))return e;do{if(ko(n,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let u=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(u<=i&&u>r&&(r=u,o=e.x<e.next.x?e:e.next,u===i))return o}e=e.next}while(e!==t);if(!o)return null;let a=o,c=o.x,l=o.y,h=1/0;e=o;do{if(i>=e.x&&e.x>=c&&i!==e.x&&Gg(s<l?i:r,s,c,l,s<l?r:i,s,e.x,e.y)){let u=Math.abs(s-e.y)/(i-e.x);gl(e,n)&&(u<h||u===h&&(e.x>o.x||e.x===o.x&&wv(o,e)))&&(o=e,h=u)}e=e.next}while(e!==a);return o}function wv(n,t){return $e(n.prev,n,t.prev)<0&&$e(t.next,n,n.next)<0}function Tv(n,t,e,i){let s=n;do s.z===0&&(s.z=Ad(s.x,s.y,t,e,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==n);s.prevZ.nextZ=null,s.prevZ=null,Ev(s)}function Ev(n){let t,e=1;do{let i=n,s;n=null;let r=null;for(t=0;i;){t++;let o=i,a=0;for(let l=0;l<e&&(a++,o=o.nextZ,!!o);l++);let c=e;for(;a>0||c>0&&o;)a!==0&&(c===0||!o||i.z<=o.z)?(s=i,i=i.nextZ,a--):(s=o,o=o.nextZ,c--),r?r.nextZ=s:n=s,s.prevZ=r,r=s;i=o}r.nextZ=null,e*=2}while(t>1);return n}function Ad(n,t,e,i,s){return n=(n-e)*s|0,t=(t-i)*s|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,n|t<<1}function Av(n){let t=n,e=n;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==n);return e}function Gg(n,t,e,i,s,r,o,a){return(s-o)*(t-a)>=(n-o)*(r-a)&&(n-o)*(i-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(s-o)*(i-a)}function Wa(n,t,e,i,s,r,o,a){return!(n===o&&t===a)&&Gg(n,t,e,i,s,r,o,a)}function Cv(n,t){return n.next.i!==t.i&&n.prev.i!==t.i&&!Rv(n,t)&&(gl(n,t)&&gl(t,n)&&Iv(n,t)&&($e(n.prev,n,t.prev)||$e(n,t.prev,t))||ko(n,t)&&$e(n.prev,n,n.next)>0&&$e(t.prev,t,t.next)>0)}function $e(n,t,e){return(t.y-n.y)*(e.x-t.x)-(t.x-n.x)*(e.y-t.y)}function ko(n,t){return n.x===t.x&&n.y===t.y}function Hg(n,t,e,i){let s=Yc($e(n,t,e)),r=Yc($e(n,t,i)),o=Yc($e(e,i,n)),a=Yc($e(e,i,t));return!!(s!==r&&o!==a||s===0&&qc(n,e,t)||r===0&&qc(n,i,t)||o===0&&qc(e,n,i)||a===0&&qc(e,t,i))}function qc(n,t,e){return t.x<=Math.max(n.x,e.x)&&t.x>=Math.min(n.x,e.x)&&t.y<=Math.max(n.y,e.y)&&t.y>=Math.min(n.y,e.y)}function Yc(n){return n>0?1:n<0?-1:0}function Rv(n,t){let e=n;do{if(e.i!==n.i&&e.next.i!==n.i&&e.i!==t.i&&e.next.i!==t.i&&Hg(e,e.next,n,t))return!0;e=e.next}while(e!==n);return!1}function gl(n,t){return $e(n.prev,n,n.next)<0?$e(n,t,n.next)>=0&&$e(n,n.prev,t)>=0:$e(n,t,n.prev)<0||$e(n,n.next,t)<0}function Iv(n,t){let e=n,i=!1,s=(n.x+t.x)/2,r=(n.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(i=!i),e=e.next;while(e!==n);return i}function Wg(n,t){let e=Cd(n.i,n.x,n.y),i=Cd(t.i,t.x,t.y),s=n.next,r=t.prev;return n.next=t,t.prev=n,e.next=s,s.prev=e,i.next=e,e.prev=i,r.next=i,i.prev=r,i}function H0(n,t,e,i){let s=Cd(n,t,e);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function xl(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function Cd(n,t,e){return{i:n,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Pv(n,t,e,i){let s=0;for(let r=t,o=e-i;r<e;r+=i)s+=(n[o]-n[r])*(n[r+1]+n[o+1]),o=r;return s}var Rd=class{static triangulate(t,e,i=2){return mv(t,e,i)}},Si=class n{static area(t){let e=t.length,i=0;for(let s=e-1,r=0;r<e;s=r++)i+=t[s].x*t[r].y-t[r].x*t[s].y;return i*.5}static isClockWise(t){return n.area(t)<0}static triangulateShape(t,e){let i=[],s=[],r=[];W0(t),X0(i,t);let o=t.length;e.forEach(W0);for(let c=0;c<e.length;c++)s.push(o),o+=e[c].length,X0(i,e[c]);let a=Rd.triangulate(i,s);for(let c=0;c<a.length;c+=3)r.push(a.slice(c,c+3));return r}};function W0(n){let t=n.length;t>2&&n[t-1].equals(n[0])&&n.pop()}function X0(n,t){for(let e=0;e<t.length;e++)n.push(t[e].x),n.push(t[e].y)}var yl=class n extends ve{constructor(t=new Hn([new et(.5,.5),new et(-.5,.5),new et(-.5,-.5),new et(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let i=this,s=[],r=[];for(let a=0,c=t.length;a<c;a++){let l=t[a];o(l)}this.setAttribute("position",new Vt(s,3)),this.setAttribute("uv",new Vt(r,2)),this.computeVertexNormals();function o(a){let c=[],l=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,u=e.depth!==void 0?e.depth:1,f=e.bevelEnabled!==void 0?e.bevelEnabled:!0,d=e.bevelThickness!==void 0?e.bevelThickness:.2,x=e.bevelSize!==void 0?e.bevelSize:d-.1,y=e.bevelOffset!==void 0?e.bevelOffset:0,m=e.bevelSegments!==void 0?e.bevelSegments:3,p=e.extrudePath,v=e.UVGenerator!==void 0?e.UVGenerator:Lv,M,_=!1,T,E,I,R;p&&(M=p.getSpacedPoints(h),_=!0,f=!1,T=p.computeFrenetFrames(h,!1),E=new D,I=new D,R=new D),f||(m=0,d=0,x=0,y=0);let w=a.extractPoints(l),b=w.shape,P=w.holes;if(!Si.isClockWise(b)){b=b.reverse();for(let st=0,j=P.length;st<j;st++){let K=P[st];Si.isClockWise(K)&&(P[st]=K.reverse())}}function V(st){let K=10000000000000001e-36,J=st[0];for(let dt=1;dt<=st.length;dt++){let ot=dt%st.length,pt=st[ot],Jt=pt.x-J.x,$t=pt.y-J.y,C=Jt*Jt+$t*$t,S=Math.max(Math.abs(pt.x),Math.abs(pt.y),Math.abs(J.x),Math.abs(J.y)),k=K*S*S;if(C<=k){st.splice(ot,1),dt--;continue}J=pt}}V(b),P.forEach(V);let G=P.length,q=b;for(let st=0;st<G;st++){let j=P[st];b=b.concat(j)}function W(st,j,K){return j||console.error("THREE.ExtrudeGeometry: vec does not exist"),st.clone().addScaledVector(j,K)}let nt=b.length;function O(st,j,K){let J,dt,ot,pt=st.x-j.x,Jt=st.y-j.y,$t=K.x-st.x,C=K.y-st.y,S=pt*pt+Jt*Jt,k=pt*C-Jt*$t;if(Math.abs(k)>Number.EPSILON){let Y=Math.sqrt(S),it=Math.sqrt($t*$t+C*C),Z=j.x-Jt/Y,Lt=j.y+pt/Y,ft=K.x-C/it,Rt=K.y+$t/it,It=((ft-Z)*C-(Rt-Lt)*$t)/(pt*C-Jt*$t);J=Z+pt*It-st.x,dt=Lt+Jt*It-st.y;let at=J*J+dt*dt;if(at<=2)return new et(J,dt);ot=Math.sqrt(at/2)}else{let Y=!1;pt>Number.EPSILON?$t>Number.EPSILON&&(Y=!0):pt<-Number.EPSILON?$t<-Number.EPSILON&&(Y=!0):Math.sign(Jt)===Math.sign(C)&&(Y=!0),Y?(J=-Jt,dt=pt,ot=Math.sqrt(S)):(J=pt,dt=Jt,ot=Math.sqrt(S/2))}return new et(J/ot,dt/ot)}let ut=[];for(let st=0,j=q.length,K=j-1,J=st+1;st<j;st++,K++,J++)K===j&&(K=0),J===j&&(J=0),ut[st]=O(q[st],q[K],q[J]);let xt=[],_t,Nt=ut.concat();for(let st=0,j=G;st<j;st++){let K=P[st];_t=[];for(let J=0,dt=K.length,ot=dt-1,pt=J+1;J<dt;J++,ot++,pt++)ot===dt&&(ot=0),pt===dt&&(pt=0),_t[J]=O(K[J],K[ot],K[pt]);xt.push(_t),Nt=Nt.concat(_t)}let jt;if(m===0)jt=Si.triangulateShape(q,P);else{let st=[],j=[];for(let K=0;K<m;K++){let J=K/m,dt=d*Math.cos(J*Math.PI/2),ot=x*Math.sin(J*Math.PI/2)+y;for(let pt=0,Jt=q.length;pt<Jt;pt++){let $t=W(q[pt],ut[pt],ot);zt($t.x,$t.y,-dt),J===0&&st.push($t)}for(let pt=0,Jt=G;pt<Jt;pt++){let $t=P[pt];_t=xt[pt];let C=[];for(let S=0,k=$t.length;S<k;S++){let Y=W($t[S],_t[S],ot);zt(Y.x,Y.y,-dt),J===0&&C.push(Y)}J===0&&j.push(C)}}jt=Si.triangulateShape(st,j)}let Me=jt.length,ue=x+y;for(let st=0;st<nt;st++){let j=f?W(b[st],Nt[st],ue):b[st];_?(I.copy(T.normals[0]).multiplyScalar(j.x),E.copy(T.binormals[0]).multiplyScalar(j.y),R.copy(M[0]).add(I).add(E),zt(R.x,R.y,R.z)):zt(j.x,j.y,0)}for(let st=1;st<=h;st++)for(let j=0;j<nt;j++){let K=f?W(b[j],Nt[j],ue):b[j];_?(I.copy(T.normals[st]).multiplyScalar(K.x),E.copy(T.binormals[st]).multiplyScalar(K.y),R.copy(M[st]).add(I).add(E),zt(R.x,R.y,R.z)):zt(K.x,K.y,u/h*st)}for(let st=m-1;st>=0;st--){let j=st/m,K=d*Math.cos(j*Math.PI/2),J=x*Math.sin(j*Math.PI/2)+y;for(let dt=0,ot=q.length;dt<ot;dt++){let pt=W(q[dt],ut[dt],J);zt(pt.x,pt.y,u+K)}for(let dt=0,ot=P.length;dt<ot;dt++){let pt=P[dt];_t=xt[dt];for(let Jt=0,$t=pt.length;Jt<$t;Jt++){let C=W(pt[Jt],_t[Jt],J);_?zt(C.x,C.y+M[h-1].y,M[h-1].x+K):zt(C.x,C.y,u+K)}}}$(),rt();function $(){let st=s.length/3;if(f){let j=0,K=nt*j;for(let J=0;J<Me;J++){let dt=jt[J];Ct(dt[2]+K,dt[1]+K,dt[0]+K)}j=h+m*2,K=nt*j;for(let J=0;J<Me;J++){let dt=jt[J];Ct(dt[0]+K,dt[1]+K,dt[2]+K)}}else{for(let j=0;j<Me;j++){let K=jt[j];Ct(K[2],K[1],K[0])}for(let j=0;j<Me;j++){let K=jt[j];Ct(K[0]+nt*h,K[1]+nt*h,K[2]+nt*h)}}i.addGroup(st,s.length/3-st,0)}function rt(){let st=s.length/3,j=0;wt(q,j),j+=q.length;for(let K=0,J=P.length;K<J;K++){let dt=P[K];wt(dt,j),j+=dt.length}i.addGroup(st,s.length/3-st,1)}function wt(st,j){let K=st.length;for(;--K>=0;){let J=K,dt=K-1;dt<0&&(dt=st.length-1);for(let ot=0,pt=h+m*2;ot<pt;ot++){let Jt=nt*ot,$t=nt*(ot+1),C=j+J+Jt,S=j+dt+Jt,k=j+dt+$t,Y=j+J+$t;re(C,S,k,Y)}}}function zt(st,j,K){c.push(st),c.push(j),c.push(K)}function Ct(st,j,K){Fe(st),Fe(j),Fe(K);let J=s.length/3,dt=v.generateTopUV(i,s,J-3,J-2,J-1);L(dt[0]),L(dt[1]),L(dt[2])}function re(st,j,K,J){Fe(st),Fe(j),Fe(J),Fe(j),Fe(K),Fe(J);let dt=s.length/3,ot=v.generateSideWallUV(i,s,dt-6,dt-3,dt-2,dt-1);L(ot[0]),L(ot[1]),L(ot[3]),L(ot[1]),L(ot[2]),L(ot[3])}function Fe(st){s.push(c[st*3+0]),s.push(c[st*3+1]),s.push(c[st*3+2])}function L(st){r.push(st.x),r.push(st.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,i=this.parameters.options;return Dv(e,i,t)}static fromJSON(t,e){let i=[];for(let r=0,o=t.shapes.length;r<o;r++){let a=e[t.shapes[r]];i.push(a)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new Ed[s.type]().fromJSON(s)),new n(i,t.options)}},Lv={generateTopUV:function(n,t,e,i,s){let r=t[e*3],o=t[e*3+1],a=t[i*3],c=t[i*3+1],l=t[s*3],h=t[s*3+1];return[new et(r,o),new et(a,c),new et(l,h)]},generateSideWallUV:function(n,t,e,i,s,r){let o=t[e*3],a=t[e*3+1],c=t[e*3+2],l=t[i*3],h=t[i*3+1],u=t[i*3+2],f=t[s*3],d=t[s*3+1],x=t[s*3+2],y=t[r*3],m=t[r*3+1],p=t[r*3+2];return Math.abs(a-h)<Math.abs(o-l)?[new et(o,1-c),new et(l,1-u),new et(f,1-x),new et(y,1-p)]:[new et(a,1-c),new et(h,1-u),new et(d,1-x),new et(m,1-p)]}};function Dv(n,t,e){if(e.shapes=[],Array.isArray(n))for(let i=0,s=n.length;i<s;i++){let r=n[i];e.shapes.push(r.uuid)}else e.shapes.push(n.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var Ci=class n extends hl{constructor(t=1,e=0){let i=(1+Math.sqrt(5))/2,s=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new n(t.radius,t.detail)}},_l=class n extends ve{constructor(t=[new et(0,-.5),new et(.5,0),new et(0,.5)],e=12,i=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:i,phiLength:s},e=Math.floor(e),s=ne(s,0,Math.PI*2);let r=[],o=[],a=[],c=[],l=[],h=1/e,u=new D,f=new et,d=new D,x=new D,y=new D,m=0,p=0;for(let v=0;v<=t.length-1;v++)switch(v){case 0:m=t[v+1].x-t[v].x,p=t[v+1].y-t[v].y,d.x=p*1,d.y=-m,d.z=p*0,y.copy(d),d.normalize(),c.push(d.x,d.y,d.z);break;case t.length-1:c.push(y.x,y.y,y.z);break;default:m=t[v+1].x-t[v].x,p=t[v+1].y-t[v].y,d.x=p*1,d.y=-m,d.z=p*0,x.copy(d),d.x+=y.x,d.y+=y.y,d.z+=y.z,d.normalize(),c.push(d.x,d.y,d.z),y.copy(x)}for(let v=0;v<=e;v++){let M=i+v*h*s,_=Math.sin(M),T=Math.cos(M);for(let E=0;E<=t.length-1;E++){u.x=t[E].x*_,u.y=t[E].y,u.z=t[E].x*T,o.push(u.x,u.y,u.z),f.x=v/e,f.y=E/(t.length-1),a.push(f.x,f.y);let I=c[3*E+0]*_,R=c[3*E+1],w=c[3*E+0]*T;l.push(I,R,w)}}for(let v=0;v<e;v++)for(let M=0;M<t.length-1;M++){let _=M+v*t.length,T=_,E=_+t.length,I=_+t.length+1,R=_+1;r.push(T,E,R),r.push(I,R,E)}this.setIndex(r),this.setAttribute("position",new Vt(o,3)),this.setAttribute("uv",new Vt(a,2)),this.setAttribute("normal",new Vt(l,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.points,t.segments,t.phiStart,t.phiLength)}},vl=class n extends hl{constructor(t=1,e=0){let i=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(i,s,t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new n(t.radius,t.detail)}},Nn=class n extends ve{constructor(t=1,e=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(i),c=Math.floor(s),l=a+1,h=c+1,u=t/a,f=e/c,d=[],x=[],y=[],m=[];for(let p=0;p<h;p++){let v=p*f-o;for(let M=0;M<l;M++){let _=M*u-r;x.push(_,-v,0),y.push(0,0,1),m.push(M/a),m.push(1-p/c)}}for(let p=0;p<c;p++)for(let v=0;v<a;v++){let M=v+l*p,_=v+l*(p+1),T=v+1+l*(p+1),E=v+1+l*p;d.push(M,_,E),d.push(_,T,E)}this.setIndex(d),this.setAttribute("position",new Vt(x,3)),this.setAttribute("normal",new Vt(y,3)),this.setAttribute("uv",new Vt(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.widthSegments,t.heightSegments)}},Wi=class n extends ve{constructor(t=.5,e=1,i=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:i,phiSegments:s,thetaStart:r,thetaLength:o},i=Math.max(3,i),s=Math.max(1,s);let a=[],c=[],l=[],h=[],u=t,f=(e-t)/s,d=new D,x=new et;for(let y=0;y<=s;y++){for(let m=0;m<=i;m++){let p=r+m/i*o;d.x=u*Math.cos(p),d.y=u*Math.sin(p),c.push(d.x,d.y,d.z),l.push(0,0,1),x.x=(d.x/e+1)/2,x.y=(d.y/e+1)/2,h.push(x.x,x.y)}u+=f}for(let y=0;y<s;y++){let m=y*(i+1);for(let p=0;p<i;p++){let v=p+m,M=v,_=v+i+1,T=v+i+2,E=v+1;a.push(M,_,E),a.push(_,T,E)}}this.setIndex(a),this.setAttribute("position",new Vt(c,3)),this.setAttribute("normal",new Vt(l,3)),this.setAttribute("uv",new Vt(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}},ms=class n extends ve{constructor(t=new Hn([new et(0,.5),new et(-.5,-.5),new et(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};let i=[],s=[],r=[],o=[],a=0,c=0;if(Array.isArray(t)===!1)l(t);else for(let h=0;h<t.length;h++)l(t[h]),this.addGroup(a,c,h),a+=c,c=0;this.setIndex(i),this.setAttribute("position",new Vt(s,3)),this.setAttribute("normal",new Vt(r,3)),this.setAttribute("uv",new Vt(o,2));function l(h){let u=s.length/3,f=h.extractPoints(e),d=f.shape,x=f.holes;Si.isClockWise(d)===!1&&(d=d.reverse());for(let m=0,p=x.length;m<p;m++){let v=x[m];Si.isClockWise(v)===!0&&(x[m]=v.reverse())}let y=Si.triangulateShape(d,x);for(let m=0,p=x.length;m<p;m++){let v=x[m];d=d.concat(v)}for(let m=0,p=d.length;m<p;m++){let v=d[m];s.push(v.x,v.y,0),r.push(0,0,1),o.push(v.x,v.y)}for(let m=0,p=y.length;m<p;m++){let v=y[m],M=v[0]+u,_=v[1]+u,T=v[2]+u;i.push(M,_,T),c+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes;return Uv(e,t)}static fromJSON(t,e){let i=[];for(let s=0,r=t.shapes.length;s<r;s++){let o=e[t.shapes[s]];i.push(o)}return new n(i,t.curveSegments)}};function Uv(n,t){if(t.shapes=[],Array.isArray(n))for(let e=0,i=n.length;e<i;e++){let s=n[e];t.shapes.push(s.uuid)}else t.shapes.push(n.uuid);return t}var ae=class n extends ve{constructor(t=1,e=32,i=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));let c=Math.min(o+a,Math.PI),l=0,h=[],u=new D,f=new D,d=[],x=[],y=[],m=[];for(let p=0;p<=i;p++){let v=[],M=p/i,_=0;p===0&&o===0?_=.5/e:p===i&&c===Math.PI&&(_=-.5/e);for(let T=0;T<=e;T++){let E=T/e;u.x=-t*Math.cos(s+E*r)*Math.sin(o+M*a),u.y=t*Math.cos(o+M*a),u.z=t*Math.sin(s+E*r)*Math.sin(o+M*a),x.push(u.x,u.y,u.z),f.copy(u).normalize(),y.push(f.x,f.y,f.z),m.push(E+_,1-M),v.push(l++)}h.push(v)}for(let p=0;p<i;p++)for(let v=0;v<e;v++){let M=h[p][v+1],_=h[p][v],T=h[p+1][v],E=h[p+1][v+1];(p!==0||o>0)&&d.push(M,_,E),(p!==i-1||c<Math.PI)&&d.push(_,T,E)}this.setIndex(d),this.setAttribute("position",new Vt(x,3)),this.setAttribute("normal",new Vt(y,3)),this.setAttribute("uv",new Vt(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var Te=class n extends ve{constructor(t=1,e=.4,i=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:i,tubularSegments:s,arc:r},i=Math.floor(i),s=Math.floor(s);let o=[],a=[],c=[],l=[],h=new D,u=new D,f=new D;for(let d=0;d<=i;d++)for(let x=0;x<=s;x++){let y=x/s*r,m=d/i*Math.PI*2;u.x=(t+e*Math.cos(m))*Math.cos(y),u.y=(t+e*Math.cos(m))*Math.sin(y),u.z=e*Math.sin(m),a.push(u.x,u.y,u.z),h.x=t*Math.cos(y),h.y=t*Math.sin(y),f.subVectors(u,h).normalize(),c.push(f.x,f.y,f.z),l.push(x/s),l.push(d/i)}for(let d=1;d<=i;d++)for(let x=1;x<=s;x++){let y=(s+1)*d+x-1,m=(s+1)*(d-1)+x-1,p=(s+1)*(d-1)+x,v=(s+1)*d+x;o.push(y,m,v),o.push(m,p,v)}this.setIndex(o),this.setAttribute("position",new Vt(a,3)),this.setAttribute("normal",new Vt(c,3)),this.setAttribute("uv",new Vt(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}};var qt=class extends Gi{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new gt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new gt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Yd,this.normalScale=new et(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ii,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var dh=class extends Gi{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Eg,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},ph=class extends Gi{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Zc(n,t){return!n||n.constructor===t?n:typeof t.BYTES_PER_ELEMENT=="number"?new t(n):Array.prototype.slice.call(n)}function Nv(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}var Sr=class{constructor(t,e,i,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,s=e[i],r=e[i-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=i+2;;){if(s===void 0){if(t<r)break i;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(r=s,s=e[++i],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(i=2,r=a);for(let c=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===c)break;if(s=r,r=e[--i-1],t>=r)break t}o=i,i=0;break e}break n}for(;i<o;){let a=i+o>>>1;t<e[a]?o=a:i=a+1}if(s=e[i],r=e[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=i[r+o];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},mh=class extends Sr{constructor(t,e,i,s){super(t,e,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Md,endingEnd:Md}}intervalChanged_(t,e,i){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],c=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case bd:r=t,a=2*e-i;break;case Sd:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=i}if(c===void 0)switch(this.getSettings_().endingEnd){case bd:o=t,c=2*i-e;break;case Sd:o=1,c=i+s[1]-s[0];break;default:o=t-1,c=e}let l=(i-e)*.5,h=this.valueSize;this._weightPrev=l/(e-a),this._weightNext=l/(c-i),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,h=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,d=this._weightNext,x=(i-e)/(s-e),y=x*x,m=y*x,p=-f*m+2*f*y-f*x,v=(1+f)*m+(-1.5-2*f)*y+(-.5+f)*x+1,M=(-1-d)*m+(1.5+d)*y+.5*x,_=d*m-d*y;for(let T=0;T!==a;++T)r[T]=p*o[h+T]+v*o[l+T]+M*o[c+T]+_*o[u+T];return r}},gh=class extends Sr{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,h=(i-e)/(s-e),u=1-h;for(let f=0;f!==a;++f)r[f]=o[l+f]*u+o[c+f]*h;return r}},xh=class extends Sr{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t){return this.copySampleValue_(t-1)}},ri=class{constructor(t,e,i,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Zc(e,this.TimeBufferType),this.values=Zc(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:Zc(t.times,Array),values:Zc(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(i.interpolation=s)}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new xh(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new gh(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new mh(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case $a:e=this.InterpolantFactoryMethodDiscrete;break;case jc:e=this.InterpolantFactoryMethodLinear;break;case $c:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return $a;case this.InterpolantFactoryMethodLinear:return jc;case this.InterpolantFactoryMethodSmooth:return $c}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]*=t}return this}trim(t,e){let i=this.times,s=i.length,r=0,o=s-1;for(;r!==s&&i[r]<t;)++r;for(;o!==-1&&i[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=i.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,s=this.values,r=i.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let c=i[a];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,c),t=!1;break}if(o!==null&&o>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,c,o),t=!1;break}o=c}if(s!==void 0&&Nv(s))for(let a=0,c=s.length;a!==c;++a){let l=s[a];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,l),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===$c,r=t.length-1,o=1;for(let a=1;a<r;++a){let c=!1,l=t[a],h=t[a+1];if(l!==h&&(a!==1||l!==t[0]))if(s)c=!0;else{let u=a*i,f=u-i,d=u+i;for(let x=0;x!==i;++x){let y=e[u+x];if(y!==e[f+x]||y!==e[d+x]){c=!0;break}}}if(c){if(a!==o){t[o]=t[a];let u=a*i,f=o*i;for(let d=0;d!==i;++d)e[f+d]=e[u+d]}++o}}if(r>0){t[o]=t[r];for(let a=r*i,c=o*i,l=0;l!==i;++l)e[c+l]=e[a+l];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,s=new i(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};ri.prototype.ValueTypeName="";ri.prototype.TimeBufferType=Float32Array;ri.prototype.ValueBufferType=Float32Array;ri.prototype.DefaultInterpolation=jc;var qs=class extends ri{constructor(t,e,i){super(t,e,i)}};qs.prototype.ValueTypeName="bool";qs.prototype.ValueBufferType=Array;qs.prototype.DefaultInterpolation=$a;qs.prototype.InterpolantFactoryMethodLinear=void 0;qs.prototype.InterpolantFactoryMethodSmooth=void 0;var yh=class extends ri{constructor(t,e,i,s){super(t,e,i,s)}};yh.prototype.ValueTypeName="color";var _h=class extends ri{constructor(t,e,i,s){super(t,e,i,s)}};_h.prototype.ValueTypeName="number";var vh=class extends Sr{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(i-e)/(s-e),l=t*a;for(let h=l+a;l!==h;l+=4)wi.slerpFlat(r,0,o,l-a,o,l,c);return r}},Ml=class extends ri{constructor(t,e,i,s){super(t,e,i,s)}InterpolantFactoryMethodLinear(t){return new vh(this.times,this.values,this.getValueSize(),t)}};Ml.prototype.ValueTypeName="quaternion";Ml.prototype.InterpolantFactoryMethodSmooth=void 0;var Ys=class extends ri{constructor(t,e,i){super(t,e,i)}};Ys.prototype.ValueTypeName="string";Ys.prototype.ValueBufferType=Array;Ys.prototype.DefaultInterpolation=$a;Ys.prototype.InterpolantFactoryMethodLinear=void 0;Ys.prototype.InterpolantFactoryMethodSmooth=void 0;var Mh=class extends ri{constructor(t,e,i,s){super(t,e,i,s)}};Mh.prototype.ValueTypeName="vector";var bh=class{constructor(t,e,i){let s=this,r=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this.abortController=new AbortController,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,u){return l.push(h,u),this},this.removeHandler=function(h){let u=l.indexOf(h);return u!==-1&&l.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=l.length;u<f;u+=2){let d=l[u],x=l[u+1];if(d.global&&(d.lastIndex=0),d.test(h))return x}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},Xg=new bh,Sh=class{constructor(t){this.manager=t!==void 0?t:Xg,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let i=this;return new Promise(function(s,r){i.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}abort(){return this}};Sh.DEFAULT_MATERIAL_NAME="__DEFAULT";var wh=class extends Je{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new gt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}};var vd=new _e,q0=new D,Y0=new D,Id=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new et(512,512),this.mapType=Ri,this.map=null,this.mapPass=null,this.matrix=new _e,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Fo,this._frameExtents=new et(1,1),this._viewportCount=1,this._viewports=[new He(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,i=this.matrix;q0.setFromMatrixPosition(t.matrixWorld),e.position.copy(q0),Y0.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Y0),e.updateMatrixWorld(),vd.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(vd,e.coordinateSystem,e.reversedDepth),e.reversedDepth?i.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(vd)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var bl=class extends nl{constructor(t=-1,e=1,i=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-t,o=i+t,a=s+e,c=s-e;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=h*this.view.offsetY,c=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Pd=class extends Id{constructor(){super(new bl(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Sl=class extends wh{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Je.DEFAULT_UP),this.updateMatrix(),this.target=new Je,this.shadow=new Pd}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var Th=class extends bn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}};var ep="\\[\\]\\.:\\/",Fv=new RegExp("["+ep+"]","g"),np="[^"+ep+"]",zv="[^"+ep.replace("\\.","")+"]",Bv=/((?:WC+[\/:])*)/.source.replace("WC",np),Ov=/(WCOD+)?/.source.replace("WCOD",zv),kv=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",np),Vv=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",np),Gv=new RegExp("^"+Bv+Ov+kv+Vv+"$"),Hv=["material","materials","bones","map"],Ld=class{constructor(t,e,i){let s=i||Ve.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},Ve=class n{constructor(t,e,i){this.path=e,this.parsedPath=i||n.parseTrackName(e),this.node=n.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new n.Composite(t,e,i):new n(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Fv,"")}static parseTrackName(t){let e=Gv.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);Hv.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let c=i(a.children);if(c)return c}return null},s=i(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)t[e++]=i[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=n.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let l=e.objectIndex;switch(i){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===l){l=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(l!==void 0){if(t[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[l]}}let o=t[s];if(o===void 0){let l=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ve.Composite=Ld;Ve.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ve.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ve.prototype.GetterByBindingType=[Ve.prototype._getValue_direct,Ve.prototype._getValue_array,Ve.prototype._getValue_arrayElement,Ve.prototype._getValue_toArray];Ve.prototype.SetterByBindingTypeAndVersioning=[[Ve.prototype._setValue_direct,Ve.prototype._setValue_direct_setNeedsUpdate,Ve.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ve.prototype._setValue_array,Ve.prototype._setValue_array_setNeedsUpdate,Ve.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ve.prototype._setValue_arrayElement,Ve.prototype._setValue_arrayElement_setNeedsUpdate,Ve.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ve.prototype._setValue_fromArray,Ve.prototype._setValue_fromArray_setNeedsUpdate,Ve.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var FE=new Float32Array(1);var Z0=new _e,wr=class{constructor(t,e,i=0,s=1/0){this.ray=new Io(t,e),this.near=i,this.far=s,this.camera=null,this.layers=new Po,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return Z0.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Z0),this}intersectObject(t,e=!0,i=[]){return Dd(t,this,i,e),i.sort($0),i}intersectObjects(t,e=!0,i=[]){for(let s=0,r=t.length;s<r;s++)Dd(t[s],this,i,e);return i.sort($0),i}};function $0(n,t){return n.distance-t.distance}function Dd(n,t,e,i){let s=!0;if(n.layers.test(t.layers)&&n.raycast(t,e)===!1&&(s=!1),s===!0&&i===!0){let r=n.children;for(let o=0,a=r.length;o<a;o++)Dd(r[o],t,e,!0)}}var wl=class{constructor(){this.type="ShapePath",this.color=new gt,this.subPaths=[],this.currentPath=null}moveTo(t,e){return this.currentPath=new Oo,this.subPaths.push(this.currentPath),this.currentPath.moveTo(t,e),this}lineTo(t,e){return this.currentPath.lineTo(t,e),this}quadraticCurveTo(t,e,i,s){return this.currentPath.quadraticCurveTo(t,e,i,s),this}bezierCurveTo(t,e,i,s,r,o){return this.currentPath.bezierCurveTo(t,e,i,s,r,o),this}splineThru(t){return this.currentPath.splineThru(t),this}toShapes(t){function e(p){let v=[];for(let M=0,_=p.length;M<_;M++){let T=p[M],E=new Hn;E.curves=T.curves,v.push(E)}return v}function i(p,v){let M=v.length,_=!1;for(let T=M-1,E=0;E<M;T=E++){let I=v[T],R=v[E],w=R.x-I.x,b=R.y-I.y;if(Math.abs(b)>Number.EPSILON){if(b<0&&(I=v[E],w=-w,R=v[T],b=-b),p.y<I.y||p.y>R.y)continue;if(p.y===I.y){if(p.x===I.x)return!0}else{let P=b*(p.x-I.x)-w*(p.y-I.y);if(P===0)return!0;if(P<0)continue;_=!_}}else{if(p.y!==I.y)continue;if(R.x<=p.x&&p.x<=I.x||I.x<=p.x&&p.x<=R.x)return!0}}return _}let s=Si.isClockWise,r=this.subPaths;if(r.length===0)return[];let o,a,c,l=[];if(r.length===1)return a=r[0],c=new Hn,c.curves=a.curves,l.push(c),l;let h=!s(r[0].getPoints());h=t?!h:h;let u=[],f=[],d=[],x=0,y;f[x]=void 0,d[x]=[];for(let p=0,v=r.length;p<v;p++)a=r[p],y=a.getPoints(),o=s(y),o=t?!o:o,o?(!h&&f[x]&&x++,f[x]={s:new Hn,p:y},f[x].s.curves=a.curves,h&&x++,d[x]=[]):d[x].push({h:a,p:y[0]});if(!f[0])return e(r);if(f.length>1){let p=!1,v=0;for(let M=0,_=f.length;M<_;M++)u[M]=[];for(let M=0,_=f.length;M<_;M++){let T=d[M];for(let E=0;E<T.length;E++){let I=T[E],R=!0;for(let w=0;w<f.length;w++)i(I.p,f[w].p)&&(M!==w&&v++,R?(R=!1,u[w].push(I)):p=!0);R&&u[M].push(I)}}v>0&&p===!1&&(d=u)}let m;for(let p=0,v=f.length;p<v;p++){c=f[p].s,l.push(c),m=d[p];for(let M=0,_=m.length;M<_;M++)c.holes.push(m[M].h)}return l}};function ip(n,t,e,i){let s=Wv(i);switch(e){case Wd:return n*t;case Oh:return n*t/s.components*s.byteLength;case kh:return n*t/s.components*s.byteLength;case qd:return n*t*2/s.components*s.byteLength;case Vh:return n*t*2/s.components*s.byteLength;case Xd:return n*t*3/s.components*s.byteLength;case di:return n*t*4/s.components*s.byteLength;case Gh:return n*t*4/s.components*s.byteLength;case Cl:case Rl:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Il:case Pl:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Wh:case qh:return Math.max(n,16)*Math.max(t,8)/4;case Hh:case Xh:return Math.max(n,8)*Math.max(t,8)/2;case Yh:case Zh:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case $h:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Jh:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Qh:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case Kh:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case jh:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case tu:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case eu:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case nu:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case iu:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case su:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case ru:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case ou:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case au:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case lu:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case cu:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case hu:case uu:case fu:return Math.ceil(n/4)*Math.ceil(t/4)*16;case du:case pu:return Math.ceil(n/4)*Math.ceil(t/4)*8;case mu:case gu:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Wv(n){switch(n){case Ri:case kd:return{byteLength:1,components:1};case Go:case Vd:case Ho:return{byteLength:2,components:1};case zh:case Bh:return{byteLength:2,components:4};case Zs:case Fh:case Ii:return{byteLength:4,components:1};case Gd:case Hd:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");function mx(){let n=null,t=!1,e=null,i=null;function s(r,o){e(r,o),i=n.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(i=n.requestAnimationFrame(s),t=!0)},stop:function(){n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){n=r}}}function $v(n){let t=new WeakMap;function e(a,c){let l=a.array,h=a.usage,u=l.byteLength,f=n.createBuffer();n.bindBuffer(c,f),n.bufferData(c,l,h),a.onUploadCallback();let d;if(l instanceof Float32Array)d=n.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)d=n.HALF_FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?d=n.HALF_FLOAT:d=n.UNSIGNED_SHORT;else if(l instanceof Int16Array)d=n.SHORT;else if(l instanceof Uint32Array)d=n.UNSIGNED_INT;else if(l instanceof Int32Array)d=n.INT;else if(l instanceof Int8Array)d=n.BYTE;else if(l instanceof Uint8Array)d=n.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)d=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:f,type:d,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:u}}function i(a,c,l){let h=c.array,u=c.updateRanges;if(n.bindBuffer(l,a),u.length===0)n.bufferSubData(l,0,h);else{u.sort((d,x)=>d.start-x.start);let f=0;for(let d=1;d<u.length;d++){let x=u[f],y=u[d];y.start<=x.start+x.count+1?x.count=Math.max(x.count,y.start+y.count-x.start):(++f,u[f]=y)}u.length=f+1;for(let d=0,x=u.length;d<x;d++){let y=u[d];n.bufferSubData(l,y.start*h.BYTES_PER_ELEMENT,h,y.start,y.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let c=t.get(a);c&&(n.deleteBuffer(c.buffer),t.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let l=t.get(a);if(l===void 0)t.set(a,e(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(l.buffer,a,c),l.version=a.version}}return{get:s,remove:r,update:o}}var Jv=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Qv=`#ifdef USE_ALPHAHASH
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
#endif`,Kv=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,jv=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,tM=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,eM=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,nM=`#ifdef USE_AOMAP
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
#endif`,iM=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,sM=`#ifdef USE_BATCHING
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
#endif`,rM=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,oM=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,aM=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,lM=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,cM=`#ifdef USE_IRIDESCENCE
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
#endif`,hM=`#ifdef USE_BUMPMAP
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
#endif`,uM=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,fM=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,dM=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,pM=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,mM=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,gM=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,xM=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,yM=`#if defined( USE_COLOR_ALPHA )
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
#endif`,_M=`#define PI 3.141592653589793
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
} // validated`,vM=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,MM=`vec3 transformedNormal = objectNormal;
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
#endif`,bM=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,SM=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,wM=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,TM=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,EM="gl_FragColor = linearToOutputTexel( gl_FragColor );",AM=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,CM=`#ifdef USE_ENVMAP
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
#endif`,RM=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,IM=`#ifdef USE_ENVMAP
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
#endif`,PM=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,LM=`#ifdef USE_ENVMAP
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
#endif`,DM=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,UM=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,NM=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,FM=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,zM=`#ifdef USE_GRADIENTMAP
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
}`,BM=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,OM=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,kM=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,VM=`uniform bool receiveShadow;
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
#endif`,GM=`#ifdef USE_ENVMAP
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
#endif`,HM=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,WM=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,XM=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,qM=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,YM=`PhysicalMaterial material;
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
#endif`,ZM=`struct PhysicalMaterial {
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
}`,$M=`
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
#endif`,JM=`#if defined( RE_IndirectDiffuse )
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
#endif`,QM=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,KM=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,jM=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,tb=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,eb=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,nb=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,ib=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,sb=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,rb=`#if defined( USE_POINTS_UV )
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
#endif`,ob=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,ab=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,lb=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,cb=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,hb=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,ub=`#ifdef USE_MORPHTARGETS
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
#endif`,fb=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,db=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,pb=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,mb=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,gb=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,xb=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,yb=`#ifdef USE_NORMALMAP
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
#endif`,_b=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,vb=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Mb=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,bb=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Sb=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,wb=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Tb=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Eb=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Ab=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Cb=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Rb=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Ib=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Pb=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Lb=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Db=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Ub=`float getShadowMask() {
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
}`,Nb=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Fb=`#ifdef USE_SKINNING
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
#endif`,zb=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Bb=`#ifdef USE_SKINNING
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
#endif`,Ob=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,kb=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Vb=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Gb=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Hb=`#ifdef USE_TRANSMISSION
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
#endif`,Wb=`#ifdef USE_TRANSMISSION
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
#endif`,Xb=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,qb=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Yb=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Zb=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,$b=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Jb=`uniform sampler2D t2D;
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
}`,Qb=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Kb=`#ifdef ENVMAP_TYPE_CUBE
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
}`,jb=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,tS=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,eS=`#include <common>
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
}`,nS=`#if DEPTH_PACKING == 3200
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
}`,iS=`#define DISTANCE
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
}`,sS=`#define DISTANCE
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
}`,rS=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,oS=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,aS=`uniform float scale;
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
}`,lS=`uniform vec3 diffuse;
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
}`,cS=`#include <common>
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
}`,hS=`uniform vec3 diffuse;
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
}`,uS=`#define LAMBERT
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
}`,fS=`#define LAMBERT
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
}`,dS=`#define MATCAP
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
}`,pS=`#define MATCAP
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
}`,mS=`#define NORMAL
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
}`,gS=`#define NORMAL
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
}`,xS=`#define PHONG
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
}`,yS=`#define PHONG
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
}`,_S=`#define STANDARD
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
}`,vS=`#define STANDARD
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
}`,MS=`#define TOON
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
}`,bS=`#define TOON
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
}`,SS=`uniform float size;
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
}`,wS=`uniform vec3 diffuse;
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
}`,TS=`#include <common>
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
}`,ES=`uniform vec3 color;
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
}`,AS=`uniform float rotation;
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
}`,CS=`uniform vec3 diffuse;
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
}`,ee={alphahash_fragment:Jv,alphahash_pars_fragment:Qv,alphamap_fragment:Kv,alphamap_pars_fragment:jv,alphatest_fragment:tM,alphatest_pars_fragment:eM,aomap_fragment:nM,aomap_pars_fragment:iM,batching_pars_vertex:sM,batching_vertex:rM,begin_vertex:oM,beginnormal_vertex:aM,bsdfs:lM,iridescence_fragment:cM,bumpmap_pars_fragment:hM,clipping_planes_fragment:uM,clipping_planes_pars_fragment:fM,clipping_planes_pars_vertex:dM,clipping_planes_vertex:pM,color_fragment:mM,color_pars_fragment:gM,color_pars_vertex:xM,color_vertex:yM,common:_M,cube_uv_reflection_fragment:vM,defaultnormal_vertex:MM,displacementmap_pars_vertex:bM,displacementmap_vertex:SM,emissivemap_fragment:wM,emissivemap_pars_fragment:TM,colorspace_fragment:EM,colorspace_pars_fragment:AM,envmap_fragment:CM,envmap_common_pars_fragment:RM,envmap_pars_fragment:IM,envmap_pars_vertex:PM,envmap_physical_pars_fragment:GM,envmap_vertex:LM,fog_vertex:DM,fog_pars_vertex:UM,fog_fragment:NM,fog_pars_fragment:FM,gradientmap_pars_fragment:zM,lightmap_pars_fragment:BM,lights_lambert_fragment:OM,lights_lambert_pars_fragment:kM,lights_pars_begin:VM,lights_toon_fragment:HM,lights_toon_pars_fragment:WM,lights_phong_fragment:XM,lights_phong_pars_fragment:qM,lights_physical_fragment:YM,lights_physical_pars_fragment:ZM,lights_fragment_begin:$M,lights_fragment_maps:JM,lights_fragment_end:QM,logdepthbuf_fragment:KM,logdepthbuf_pars_fragment:jM,logdepthbuf_pars_vertex:tb,logdepthbuf_vertex:eb,map_fragment:nb,map_pars_fragment:ib,map_particle_fragment:sb,map_particle_pars_fragment:rb,metalnessmap_fragment:ob,metalnessmap_pars_fragment:ab,morphinstance_vertex:lb,morphcolor_vertex:cb,morphnormal_vertex:hb,morphtarget_pars_vertex:ub,morphtarget_vertex:fb,normal_fragment_begin:db,normal_fragment_maps:pb,normal_pars_fragment:mb,normal_pars_vertex:gb,normal_vertex:xb,normalmap_pars_fragment:yb,clearcoat_normal_fragment_begin:_b,clearcoat_normal_fragment_maps:vb,clearcoat_pars_fragment:Mb,iridescence_pars_fragment:bb,opaque_fragment:Sb,packing:wb,premultiplied_alpha_fragment:Tb,project_vertex:Eb,dithering_fragment:Ab,dithering_pars_fragment:Cb,roughnessmap_fragment:Rb,roughnessmap_pars_fragment:Ib,shadowmap_pars_fragment:Pb,shadowmap_pars_vertex:Lb,shadowmap_vertex:Db,shadowmask_pars_fragment:Ub,skinbase_vertex:Nb,skinning_pars_vertex:Fb,skinning_vertex:zb,skinnormal_vertex:Bb,specularmap_fragment:Ob,specularmap_pars_fragment:kb,tonemapping_fragment:Vb,tonemapping_pars_fragment:Gb,transmission_fragment:Hb,transmission_pars_fragment:Wb,uv_pars_fragment:Xb,uv_pars_vertex:qb,uv_vertex:Yb,worldpos_vertex:Zb,background_vert:$b,background_frag:Jb,backgroundCube_vert:Qb,backgroundCube_frag:Kb,cube_vert:jb,cube_frag:tS,depth_vert:eS,depth_frag:nS,distanceRGBA_vert:iS,distanceRGBA_frag:sS,equirect_vert:rS,equirect_frag:oS,linedashed_vert:aS,linedashed_frag:lS,meshbasic_vert:cS,meshbasic_frag:hS,meshlambert_vert:uS,meshlambert_frag:fS,meshmatcap_vert:dS,meshmatcap_frag:pS,meshnormal_vert:mS,meshnormal_frag:gS,meshphong_vert:xS,meshphong_frag:yS,meshphysical_vert:_S,meshphysical_frag:vS,meshtoon_vert:MS,meshtoon_frag:bS,points_vert:SS,points_frag:wS,shadow_vert:TS,shadow_frag:ES,sprite_vert:AS,sprite_frag:CS},yt={common:{diffuse:{value:new gt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Kt},alphaMap:{value:null},alphaMapTransform:{value:new Kt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Kt}},envmap:{envMap:{value:null},envMapRotation:{value:new Kt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Kt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Kt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Kt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Kt},normalScale:{value:new et(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Kt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Kt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Kt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Kt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new gt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new gt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Kt},alphaTest:{value:0},uvTransform:{value:new Kt}},sprite:{diffuse:{value:new gt(16777215)},opacity:{value:1},center:{value:new et(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Kt},alphaMap:{value:null},alphaMapTransform:{value:new Kt},alphaTest:{value:0}}},Yi={basic:{uniforms:Sn([yt.common,yt.specularmap,yt.envmap,yt.aomap,yt.lightmap,yt.fog]),vertexShader:ee.meshbasic_vert,fragmentShader:ee.meshbasic_frag},lambert:{uniforms:Sn([yt.common,yt.specularmap,yt.envmap,yt.aomap,yt.lightmap,yt.emissivemap,yt.bumpmap,yt.normalmap,yt.displacementmap,yt.fog,yt.lights,{emissive:{value:new gt(0)}}]),vertexShader:ee.meshlambert_vert,fragmentShader:ee.meshlambert_frag},phong:{uniforms:Sn([yt.common,yt.specularmap,yt.envmap,yt.aomap,yt.lightmap,yt.emissivemap,yt.bumpmap,yt.normalmap,yt.displacementmap,yt.fog,yt.lights,{emissive:{value:new gt(0)},specular:{value:new gt(1118481)},shininess:{value:30}}]),vertexShader:ee.meshphong_vert,fragmentShader:ee.meshphong_frag},standard:{uniforms:Sn([yt.common,yt.envmap,yt.aomap,yt.lightmap,yt.emissivemap,yt.bumpmap,yt.normalmap,yt.displacementmap,yt.roughnessmap,yt.metalnessmap,yt.fog,yt.lights,{emissive:{value:new gt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ee.meshphysical_vert,fragmentShader:ee.meshphysical_frag},toon:{uniforms:Sn([yt.common,yt.aomap,yt.lightmap,yt.emissivemap,yt.bumpmap,yt.normalmap,yt.displacementmap,yt.gradientmap,yt.fog,yt.lights,{emissive:{value:new gt(0)}}]),vertexShader:ee.meshtoon_vert,fragmentShader:ee.meshtoon_frag},matcap:{uniforms:Sn([yt.common,yt.bumpmap,yt.normalmap,yt.displacementmap,yt.fog,{matcap:{value:null}}]),vertexShader:ee.meshmatcap_vert,fragmentShader:ee.meshmatcap_frag},points:{uniforms:Sn([yt.points,yt.fog]),vertexShader:ee.points_vert,fragmentShader:ee.points_frag},dashed:{uniforms:Sn([yt.common,yt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ee.linedashed_vert,fragmentShader:ee.linedashed_frag},depth:{uniforms:Sn([yt.common,yt.displacementmap]),vertexShader:ee.depth_vert,fragmentShader:ee.depth_frag},normal:{uniforms:Sn([yt.common,yt.bumpmap,yt.normalmap,yt.displacementmap,{opacity:{value:1}}]),vertexShader:ee.meshnormal_vert,fragmentShader:ee.meshnormal_frag},sprite:{uniforms:Sn([yt.sprite,yt.fog]),vertexShader:ee.sprite_vert,fragmentShader:ee.sprite_frag},background:{uniforms:{uvTransform:{value:new Kt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ee.background_vert,fragmentShader:ee.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Kt}},vertexShader:ee.backgroundCube_vert,fragmentShader:ee.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ee.cube_vert,fragmentShader:ee.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ee.equirect_vert,fragmentShader:ee.equirect_frag},distanceRGBA:{uniforms:Sn([yt.common,yt.displacementmap,{referencePosition:{value:new D},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ee.distanceRGBA_vert,fragmentShader:ee.distanceRGBA_frag},shadow:{uniforms:Sn([yt.lights,yt.fog,{color:{value:new gt(0)},opacity:{value:1}}]),vertexShader:ee.shadow_vert,fragmentShader:ee.shadow_frag}};Yi.physical={uniforms:Sn([Yi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Kt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Kt},clearcoatNormalScale:{value:new et(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Kt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Kt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Kt},sheen:{value:0},sheenColor:{value:new gt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Kt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Kt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Kt},transmissionSamplerSize:{value:new et},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Kt},attenuationDistance:{value:0},attenuationColor:{value:new gt(0)},specularColor:{value:new gt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Kt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Kt},anisotropyVector:{value:new et},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Kt}}]),vertexShader:ee.meshphysical_vert,fragmentShader:ee.meshphysical_frag};var xu={r:0,b:0,g:0},Cr=new ii,RS=new _e;function IS(n,t,e,i,s,r,o){let a=new gt(0),c=r===!0?0:1,l,h,u=null,f=0,d=null;function x(M){let _=M.isScene===!0?M.background:null;return _&&_.isTexture&&(_=(M.backgroundBlurriness>0?e:t).get(_)),_}function y(M){let _=!1,T=x(M);T===null?p(a,c):T&&T.isColor&&(p(T,1),_=!0);let E=n.xr.getEnvironmentBlendMode();E==="additive"?i.buffers.color.setClear(0,0,0,1,o):E==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,o),(n.autoClear||_)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function m(M,_){let T=x(_);T&&(T.isCubeTexture||T.mapping===El)?(h===void 0&&(h=new Tt(new mn(1,1,1),new Xn({name:"BackgroundCubeMaterial",uniforms:Ar(Yi.backgroundCube.uniforms),vertexShader:Yi.backgroundCube.vertexShader,fragmentShader:Yi.backgroundCube.fragmentShader,side:Fn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(E,I,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),Cr.copy(_.backgroundRotation),Cr.x*=-1,Cr.y*=-1,Cr.z*=-1,T.isCubeTexture&&T.isRenderTargetTexture===!1&&(Cr.y*=-1,Cr.z*=-1),h.material.uniforms.envMap.value=T,h.material.uniforms.flipEnvMap.value=T.isCubeTexture&&T.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=_.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(RS.makeRotationFromEuler(Cr)),h.material.toneMapped=fe.getTransfer(T.colorSpace)!==Se,(u!==T||f!==T.version||d!==n.toneMapping)&&(h.material.needsUpdate=!0,u=T,f=T.version,d=n.toneMapping),h.layers.enableAll(),M.unshift(h,h.geometry,h.material,0,0,null)):T&&T.isTexture&&(l===void 0&&(l=new Tt(new Nn(2,2),new Xn({name:"BackgroundMaterial",uniforms:Ar(Yi.background.uniforms),vertexShader:Yi.background.vertexShader,fragmentShader:Yi.background.fragmentShader,side:fs,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=T,l.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,l.material.toneMapped=fe.getTransfer(T.colorSpace)!==Se,T.matrixAutoUpdate===!0&&T.updateMatrix(),l.material.uniforms.uvTransform.value.copy(T.matrix),(u!==T||f!==T.version||d!==n.toneMapping)&&(l.material.needsUpdate=!0,u=T,f=T.version,d=n.toneMapping),l.layers.enableAll(),M.unshift(l,l.geometry,l.material,0,0,null))}function p(M,_){M.getRGB(xu,jd(n)),i.buffers.color.setClear(xu.r,xu.g,xu.b,_,o)}function v(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(M,_=1){a.set(M),c=_,p(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(M){c=M,p(a,c)},render:y,addToRenderList:m,dispose:v}}function PS(n,t){let e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=f(null),r=s,o=!1;function a(b,P,N,V,G){let q=!1,W=u(V,N,P);r!==W&&(r=W,l(r.object)),q=d(b,V,N,G),q&&x(b,V,N,G),G!==null&&t.update(G,n.ELEMENT_ARRAY_BUFFER),(q||o)&&(o=!1,_(b,P,N,V),G!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(G).buffer))}function c(){return n.createVertexArray()}function l(b){return n.bindVertexArray(b)}function h(b){return n.deleteVertexArray(b)}function u(b,P,N){let V=N.wireframe===!0,G=i[b.id];G===void 0&&(G={},i[b.id]=G);let q=G[P.id];q===void 0&&(q={},G[P.id]=q);let W=q[V];return W===void 0&&(W=f(c()),q[V]=W),W}function f(b){let P=[],N=[],V=[];for(let G=0;G<e;G++)P[G]=0,N[G]=0,V[G]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:P,enabledAttributes:N,attributeDivisors:V,object:b,attributes:{},index:null}}function d(b,P,N,V){let G=r.attributes,q=P.attributes,W=0,nt=N.getAttributes();for(let O in nt)if(nt[O].location>=0){let xt=G[O],_t=q[O];if(_t===void 0&&(O==="instanceMatrix"&&b.instanceMatrix&&(_t=b.instanceMatrix),O==="instanceColor"&&b.instanceColor&&(_t=b.instanceColor)),xt===void 0||xt.attribute!==_t||_t&&xt.data!==_t.data)return!0;W++}return r.attributesNum!==W||r.index!==V}function x(b,P,N,V){let G={},q=P.attributes,W=0,nt=N.getAttributes();for(let O in nt)if(nt[O].location>=0){let xt=q[O];xt===void 0&&(O==="instanceMatrix"&&b.instanceMatrix&&(xt=b.instanceMatrix),O==="instanceColor"&&b.instanceColor&&(xt=b.instanceColor));let _t={};_t.attribute=xt,xt&&xt.data&&(_t.data=xt.data),G[O]=_t,W++}r.attributes=G,r.attributesNum=W,r.index=V}function y(){let b=r.newAttributes;for(let P=0,N=b.length;P<N;P++)b[P]=0}function m(b){p(b,0)}function p(b,P){let N=r.newAttributes,V=r.enabledAttributes,G=r.attributeDivisors;N[b]=1,V[b]===0&&(n.enableVertexAttribArray(b),V[b]=1),G[b]!==P&&(n.vertexAttribDivisor(b,P),G[b]=P)}function v(){let b=r.newAttributes,P=r.enabledAttributes;for(let N=0,V=P.length;N<V;N++)P[N]!==b[N]&&(n.disableVertexAttribArray(N),P[N]=0)}function M(b,P,N,V,G,q,W){W===!0?n.vertexAttribIPointer(b,P,N,G,q):n.vertexAttribPointer(b,P,N,V,G,q)}function _(b,P,N,V){y();let G=V.attributes,q=N.getAttributes(),W=P.defaultAttributeValues;for(let nt in q){let O=q[nt];if(O.location>=0){let ut=G[nt];if(ut===void 0&&(nt==="instanceMatrix"&&b.instanceMatrix&&(ut=b.instanceMatrix),nt==="instanceColor"&&b.instanceColor&&(ut=b.instanceColor)),ut!==void 0){let xt=ut.normalized,_t=ut.itemSize,Nt=t.get(ut);if(Nt===void 0)continue;let jt=Nt.buffer,Me=Nt.type,ue=Nt.bytesPerElement,$=Me===n.INT||Me===n.UNSIGNED_INT||ut.gpuType===Fh;if(ut.isInterleavedBufferAttribute){let rt=ut.data,wt=rt.stride,zt=ut.offset;if(rt.isInstancedInterleavedBuffer){for(let Ct=0;Ct<O.locationSize;Ct++)p(O.location+Ct,rt.meshPerAttribute);b.isInstancedMesh!==!0&&V._maxInstanceCount===void 0&&(V._maxInstanceCount=rt.meshPerAttribute*rt.count)}else for(let Ct=0;Ct<O.locationSize;Ct++)m(O.location+Ct);n.bindBuffer(n.ARRAY_BUFFER,jt);for(let Ct=0;Ct<O.locationSize;Ct++)M(O.location+Ct,_t/O.locationSize,Me,xt,wt*ue,(zt+_t/O.locationSize*Ct)*ue,$)}else{if(ut.isInstancedBufferAttribute){for(let rt=0;rt<O.locationSize;rt++)p(O.location+rt,ut.meshPerAttribute);b.isInstancedMesh!==!0&&V._maxInstanceCount===void 0&&(V._maxInstanceCount=ut.meshPerAttribute*ut.count)}else for(let rt=0;rt<O.locationSize;rt++)m(O.location+rt);n.bindBuffer(n.ARRAY_BUFFER,jt);for(let rt=0;rt<O.locationSize;rt++)M(O.location+rt,_t/O.locationSize,Me,xt,_t*ue,_t/O.locationSize*rt*ue,$)}}else if(W!==void 0){let xt=W[nt];if(xt!==void 0)switch(xt.length){case 2:n.vertexAttrib2fv(O.location,xt);break;case 3:n.vertexAttrib3fv(O.location,xt);break;case 4:n.vertexAttrib4fv(O.location,xt);break;default:n.vertexAttrib1fv(O.location,xt)}}}}v()}function T(){R();for(let b in i){let P=i[b];for(let N in P){let V=P[N];for(let G in V)h(V[G].object),delete V[G];delete P[N]}delete i[b]}}function E(b){if(i[b.id]===void 0)return;let P=i[b.id];for(let N in P){let V=P[N];for(let G in V)h(V[G].object),delete V[G];delete P[N]}delete i[b.id]}function I(b){for(let P in i){let N=i[P];if(N[b.id]===void 0)continue;let V=N[b.id];for(let G in V)h(V[G].object),delete V[G];delete N[b.id]}}function R(){w(),o=!0,r!==s&&(r=s,l(r.object))}function w(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:R,resetDefaultState:w,dispose:T,releaseStatesOfGeometry:E,releaseStatesOfProgram:I,initAttributes:y,enableAttribute:m,disableUnusedAttributes:v}}function LS(n,t,e){let i;function s(l){i=l}function r(l,h){n.drawArrays(i,l,h),e.update(h,i,1)}function o(l,h,u){u!==0&&(n.drawArraysInstanced(i,l,h,u),e.update(h,i,u))}function a(l,h,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,h,0,u);let d=0;for(let x=0;x<u;x++)d+=h[x];e.update(d,i,1)}function c(l,h,u,f){if(u===0)return;let d=t.get("WEBGL_multi_draw");if(d===null)for(let x=0;x<l.length;x++)o(l[x],h[x],f[x]);else{d.multiDrawArraysInstancedWEBGL(i,l,0,h,0,f,0,u);let x=0;for(let y=0;y<u;y++)x+=h[y]*f[y];e.update(x,i,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function DS(n,t,e,i){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let I=t.get("EXT_texture_filter_anisotropic");s=n.getParameter(I.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(I){return!(I!==di&&i.convert(I)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(I){let R=I===Ho&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(I!==Ri&&i.convert(I)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&I!==Ii&&!R)}function c(I){if(I==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";I="mediump"}return I==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp",h=c(l);h!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);let u=e.logarithmicDepthBuffer===!0,f=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),d=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),x=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),y=n.getParameter(n.MAX_TEXTURE_SIZE),m=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),p=n.getParameter(n.MAX_VERTEX_ATTRIBS),v=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),M=n.getParameter(n.MAX_VARYING_VECTORS),_=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),T=x>0,E=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:u,reversedDepthBuffer:f,maxTextures:d,maxVertexTextures:x,maxTextureSize:y,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:v,maxVaryings:M,maxFragmentUniforms:_,vertexTextures:T,maxSamples:E}}function US(n){let t=this,e=null,i=0,s=!1,r=!1,o=new ui,a=new Kt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){let d=u.length!==0||f||i!==0||s;return s=f,i=u.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){e=h(u,f,0)},this.setState=function(u,f,d){let x=u.clippingPlanes,y=u.clipIntersection,m=u.clipShadows,p=n.get(u);if(!s||x===null||x.length===0||r&&!m)r?h(null):l();else{let v=r?0:i,M=v*4,_=p.clippingState||null;c.value=_,_=h(x,f,M,d);for(let T=0;T!==M;++T)_[T]=e[T];p.clippingState=_,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=v}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function h(u,f,d,x){let y=u!==null?u.length:0,m=null;if(y!==0){if(m=c.value,x!==!0||m===null){let p=d+y*4,v=f.matrixWorldInverse;a.getNormalMatrix(v),(m===null||m.length<p)&&(m=new Float32Array(p));for(let M=0,_=d;M!==y;++M,_+=4)o.copy(u[M]).applyMatrix4(v,a),o.normal.toArray(m,_),m[_+3]=o.constant}c.value=m,c.needsUpdate=!0}return t.numPlanes=y,t.numIntersection=0,m}}function NS(n){let t=new WeakMap;function e(o,a){return a===Vo?o.mapping=Tr:a===Uh&&(o.mapping=Er),o}function i(o){if(o&&o.isTexture){let a=o.mapping;if(a===Vo||a===Uh)if(t.has(o)){let c=t.get(o).texture;return e(c,o.mapping)}else{let c=o.image;if(c&&c.height>0){let l=new rh(c.height);return l.fromEquirectangularTexture(n,o),t.set(o,l),o.addEventListener("dispose",s),e(l.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let c=t.get(a);c!==void 0&&(t.delete(a),c.dispose())}function r(){t=new WeakMap}return{get:i,dispose:r}}var Zo=4,qg=[.125,.215,.35,.446,.526,.582],Pr=20,sp=new bl,Yg=new gt,rp=null,op=0,ap=0,lp=!1,Ir=(1+Math.sqrt(5))/2,Yo=1/Ir,Zg=[new D(-Ir,Yo,0),new D(Ir,Yo,0),new D(-Yo,0,Ir),new D(Yo,0,Ir),new D(0,Ir,-Yo),new D(0,Ir,Yo),new D(-1,1,-1),new D(1,1,-1),new D(-1,1,1),new D(1,1,1)],FS=new D,Jo=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,i=.1,s=100,r={}){let{size:o=256,position:a=FS}=r;rp=this._renderer.getRenderTarget(),op=this._renderer.getActiveCubeFace(),ap=this._renderer.getActiveMipmapLevel(),lp=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(t,i,s,c,a),e>0&&this._blur(c,0,0,e),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Qg(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Jg(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(rp,op,ap),this._renderer.xr.enabled=lp,t.scissorTest=!1,yu(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Tr||t.mapping===Er?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),rp=this._renderer.getRenderTarget(),op=this._renderer.getActiveCubeFace(),ap=this._renderer.getActiveMipmapLevel(),lp=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=e||this._allocateTargets();return this._textureToCubeUV(t,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,i={magFilter:Dn,minFilter:Dn,generateMipmaps:!1,type:Ho,format:di,colorSpace:Mr,depthBuffer:!1},s=$g(t,e,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=$g(t,e,i);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=zS(r)),this._blurMaterial=BS(r,t,e)}return s}_compileMaterial(t){let e=new Tt(this._lodPlanes[0],t);this._renderer.compile(e,sp)}_sceneToCubeUV(t,e,i,s,r){let c=new bn(90,1,e,i),l=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],u=this._renderer,f=u.autoClear,d=u.toneMapping;u.getClearColor(Yg),u.toneMapping=xs,u.autoClear=!1,u.state.buffers.depth.getReversed()&&(u.setRenderTarget(s),u.clearDepth(),u.setRenderTarget(null));let y=new de({name:"PMREM.Background",side:Fn,depthWrite:!1,depthTest:!1}),m=new Tt(new mn,y),p=!1,v=t.background;v?v.isColor&&(y.color.copy(v),t.background=null,p=!0):(y.color.copy(Yg),p=!0);for(let M=0;M<6;M++){let _=M%3;_===0?(c.up.set(0,l[M],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x+h[M],r.y,r.z)):_===1?(c.up.set(0,0,l[M]),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y+h[M],r.z)):(c.up.set(0,l[M],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y,r.z+h[M]));let T=this._cubeSize;yu(s,_*T,M>2?T:0,T,T),u.setRenderTarget(s),p&&u.render(m,c),u.render(t,c)}m.geometry.dispose(),m.material.dispose(),u.toneMapping=d,u.autoClear=f,t.background=v}_textureToCubeUV(t,e){let i=this._renderer,s=t.mapping===Tr||t.mapping===Er;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Qg()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Jg());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new Tt(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;let c=this._cubeSize;yu(e,0,0,3*c,2*c),i.setRenderTarget(e),i.render(o,sp)}_applyPMREM(t){let e=this._renderer,i=e.autoClear;e.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=Zg[(s-r-1)%Zg.length];this._blur(t,r-1,r,o,a)}e.autoClear=i}_blur(t,e,i,s,r){let o=this._pingPongRenderTarget;this._halfBlur(t,o,e,i,s,"latitudinal",r),this._halfBlur(o,t,i,i,s,"longitudinal",r)}_halfBlur(t,e,i,s,r,o,a){let c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new Tt(this._lodPlanes[s],l),f=l.uniforms,d=this._sizeLods[i]-1,x=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*Pr-1),y=r/x,m=isFinite(r)?1+Math.floor(h*y):Pr;m>Pr&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Pr}`);let p=[],v=0;for(let I=0;I<Pr;++I){let R=I/y,w=Math.exp(-R*R/2);p.push(w),I===0?v+=w:I<m&&(v+=2*w)}for(let I=0;I<p.length;I++)p[I]=p[I]/v;f.envMap.value=t.texture,f.samples.value=m,f.weights.value=p,f.latitudinal.value=o==="latitudinal",a&&(f.poleAxis.value=a);let{_lodMax:M}=this;f.dTheta.value=x,f.mipInt.value=M-i;let _=this._sizeLods[s],T=3*_*(s>M-Zo?s-M+Zo:0),E=4*(this._cubeSize-_);yu(e,T,E,3*_,2*_),c.setRenderTarget(e),c.render(u,sp)}};function zS(n){let t=[],e=[],i=[],s=n,r=n-Zo+1+qg.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);e.push(a);let c=1/a;o>n-Zo?c=qg[o-n+Zo-1]:o===0&&(c=0),i.push(c);let l=1/(a-2),h=-l,u=1+l,f=[h,h,u,h,u,u,h,h,u,u,h,u],d=6,x=6,y=3,m=2,p=1,v=new Float32Array(y*x*d),M=new Float32Array(m*x*d),_=new Float32Array(p*x*d);for(let E=0;E<d;E++){let I=E%3*2/3-1,R=E>2?0:-1,w=[I,R,0,I+2/3,R,0,I+2/3,R+1,0,I,R,0,I+2/3,R+1,0,I,R+1,0];v.set(w,y*x*E),M.set(f,m*x*E);let b=[E,E,E,E,E,E];_.set(b,p*x*E)}let T=new ve;T.setAttribute("position",new Pe(v,y)),T.setAttribute("uv",new Pe(M,m)),T.setAttribute("faceIndex",new Pe(_,p)),t.push(T),s>Zo&&s--}return{lodPlanes:t,sizeLods:e,sigmas:i}}function $g(n,t,e){let i=new Vi(n,t,e);return i.texture.mapping=El,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function yu(n,t,e,i,s){n.viewport.set(t,e,i,s),n.scissor.set(t,e,i,s)}function BS(n,t,e){let i=new Float32Array(Pr),s=new D(0,1,0);return new Xn({name:"SphericalGaussianBlur",defines:{n:Pr,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:yp(),fragmentShader:`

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
		`,blending:gs,depthTest:!1,depthWrite:!1})}function Jg(){return new Xn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:yp(),fragmentShader:`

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
		`,blending:gs,depthTest:!1,depthWrite:!1})}function Qg(){return new Xn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:yp(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:gs,depthTest:!1,depthWrite:!1})}function yp(){return`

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
	`}function OS(n){let t=new WeakMap,e=null;function i(a){if(a&&a.isTexture){let c=a.mapping,l=c===Vo||c===Uh,h=c===Tr||c===Er;if(l||h){let u=t.get(a),f=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==f)return e===null&&(e=new Jo(n)),u=l?e.fromEquirectangular(a,u):e.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),u.texture;if(u!==void 0)return u.texture;{let d=a.image;return l&&d&&d.height>0||h&&d&&s(d)?(e===null&&(e=new Jo(n)),u=l?e.fromEquirectangular(a):e.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),a.addEventListener("dispose",r),u.texture):null}}}return a}function s(a){let c=0,l=6;for(let h=0;h<l;h++)a[h]!==void 0&&c++;return c===l}function r(a){let c=a.target;c.removeEventListener("dispose",r);let l=t.get(c);l!==void 0&&(t.delete(c),l.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:i,dispose:o}}function kS(n){let t={};function e(i){if(t[i]!==void 0)return t[i];let s;switch(i){case"WEBGL_depth_texture":s=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=n.getExtension(i)}return t[i]=s,s}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let s=e(i);return s===null&&Co("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function VS(n,t,e,i){let s={},r=new WeakMap;function o(u){let f=u.target;f.index!==null&&t.remove(f.index);for(let x in f.attributes)t.remove(f.attributes[x]);f.removeEventListener("dispose",o),delete s[f.id];let d=r.get(f);d&&(t.remove(d),r.delete(f)),i.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,e.memory.geometries--}function a(u,f){return s[f.id]===!0||(f.addEventListener("dispose",o),s[f.id]=!0,e.memory.geometries++),f}function c(u){let f=u.attributes;for(let d in f)t.update(f[d],n.ARRAY_BUFFER)}function l(u){let f=[],d=u.index,x=u.attributes.position,y=0;if(d!==null){let v=d.array;y=d.version;for(let M=0,_=v.length;M<_;M+=3){let T=v[M+0],E=v[M+1],I=v[M+2];f.push(T,E,E,I,I,T)}}else if(x!==void 0){let v=x.array;y=x.version;for(let M=0,_=v.length/3-1;M<_;M+=3){let T=M+0,E=M+1,I=M+2;f.push(T,E,E,I,I,T)}}else return;let m=new(Kd(f)?el:tl)(f,1);m.version=y;let p=r.get(u);p&&t.remove(p),r.set(u,m)}function h(u){let f=r.get(u);if(f){let d=u.index;d!==null&&f.version<d.version&&l(u)}else l(u);return r.get(u)}return{get:a,update:c,getWireframeAttribute:h}}function GS(n,t,e){let i;function s(f){i=f}let r,o;function a(f){r=f.type,o=f.bytesPerElement}function c(f,d){n.drawElements(i,d,r,f*o),e.update(d,i,1)}function l(f,d,x){x!==0&&(n.drawElementsInstanced(i,d,r,f*o,x),e.update(d,i,x))}function h(f,d,x){if(x===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,d,0,r,f,0,x);let m=0;for(let p=0;p<x;p++)m+=d[p];e.update(m,i,1)}function u(f,d,x,y){if(x===0)return;let m=t.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<f.length;p++)l(f[p]/o,d[p],y[p]);else{m.multiDrawElementsInstancedWEBGL(i,d,0,r,f,0,y,0,x);let p=0;for(let v=0;v<x;v++)p+=d[v]*y[v];e.update(p,i,1)}}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function HS(n){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,a){switch(e.calls++,o){case n.TRIANGLES:e.triangles+=a*(r/3);break;case n.LINES:e.lines+=a*(r/2);break;case n.LINE_STRIP:e.lines+=a*(r-1);break;case n.LINE_LOOP:e.lines+=a*r;break;case n.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:i}}function WS(n,t,e){let i=new WeakMap,s=new He;function r(o,a,c){let l=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,f=i.get(a);if(f===void 0||f.count!==u){let w=function(){I.dispose(),i.delete(a),a.removeEventListener("dispose",w)};f!==void 0&&f.texture.dispose();let d=a.morphAttributes.position!==void 0,x=a.morphAttributes.normal!==void 0,y=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],v=a.morphAttributes.color||[],M=0;d===!0&&(M=1),x===!0&&(M=2),y===!0&&(M=3);let _=a.attributes.position.count*M,T=1;_>t.maxTextureSize&&(T=Math.ceil(_/t.maxTextureSize),_=t.maxTextureSize);let E=new Float32Array(_*T*4*u),I=new ja(E,_,T,u);I.type=Ii,I.needsUpdate=!0;let R=M*4;for(let b=0;b<u;b++){let P=m[b],N=p[b],V=v[b],G=_*T*4*b;for(let q=0;q<P.count;q++){let W=q*R;d===!0&&(s.fromBufferAttribute(P,q),E[G+W+0]=s.x,E[G+W+1]=s.y,E[G+W+2]=s.z,E[G+W+3]=0),x===!0&&(s.fromBufferAttribute(N,q),E[G+W+4]=s.x,E[G+W+5]=s.y,E[G+W+6]=s.z,E[G+W+7]=0),y===!0&&(s.fromBufferAttribute(V,q),E[G+W+8]=s.x,E[G+W+9]=s.y,E[G+W+10]=s.z,E[G+W+11]=V.itemSize===4?s.w:1)}}f={count:u,texture:I,size:new et(_,T)},i.set(a,f),a.addEventListener("dispose",w)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(n,"morphTexture",o.morphTexture,e);else{let d=0;for(let y=0;y<l.length;y++)d+=l[y];let x=a.morphTargetsRelative?1:1-d;c.getUniforms().setValue(n,"morphTargetBaseInfluence",x),c.getUniforms().setValue(n,"morphTargetInfluences",l)}c.getUniforms().setValue(n,"morphTargetsTexture",f.texture,e),c.getUniforms().setValue(n,"morphTargetsTextureSize",f.size)}return{update:r}}function XS(n,t,e,i){let s=new WeakMap;function r(c){let l=i.render.frame,h=c.geometry,u=t.get(c,h);if(s.get(u)!==l&&(t.update(u),s.set(u,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),s.get(c)!==l&&(e.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,n.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){let f=c.skeleton;s.get(f)!==l&&(f.update(),s.set(f,l))}return u}function o(){s=new WeakMap}function a(c){let l=c.target;l.removeEventListener("dispose",a),e.remove(l.instanceMatrix),l.instanceColor!==null&&e.remove(l.instanceColor)}return{update:r,dispose:o}}var gx=new an,Kg=new al(1,1),xx=new ja,yx=new ih,_x=new il,jg=[],tx=[],ex=new Float32Array(16),nx=new Float32Array(9),ix=new Float32Array(4);function Qo(n,t,e){let i=n[0];if(i<=0||i>0)return n;let s=t*e,r=jg[s];if(r===void 0&&(r=new Float32Array(s),jg[s]=r),t!==0){i.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,n[o].toArray(r,a)}return r}function ln(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function cn(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function Mu(n,t){let e=tx[t];e===void 0&&(e=new Int32Array(t),tx[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function qS(n,t){let e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function YS(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ln(e,t))return;n.uniform2fv(this.addr,t),cn(e,t)}}function ZS(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(ln(e,t))return;n.uniform3fv(this.addr,t),cn(e,t)}}function $S(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ln(e,t))return;n.uniform4fv(this.addr,t),cn(e,t)}}function JS(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(ln(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),cn(e,t)}else{if(ln(e,i))return;ix.set(i),n.uniformMatrix2fv(this.addr,!1,ix),cn(e,i)}}function QS(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(ln(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),cn(e,t)}else{if(ln(e,i))return;nx.set(i),n.uniformMatrix3fv(this.addr,!1,nx),cn(e,i)}}function KS(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(ln(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),cn(e,t)}else{if(ln(e,i))return;ex.set(i),n.uniformMatrix4fv(this.addr,!1,ex),cn(e,i)}}function jS(n,t){let e=this.cache;e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function tw(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ln(e,t))return;n.uniform2iv(this.addr,t),cn(e,t)}}function ew(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(ln(e,t))return;n.uniform3iv(this.addr,t),cn(e,t)}}function nw(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ln(e,t))return;n.uniform4iv(this.addr,t),cn(e,t)}}function iw(n,t){let e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function sw(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ln(e,t))return;n.uniform2uiv(this.addr,t),cn(e,t)}}function rw(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(ln(e,t))return;n.uniform3uiv(this.addr,t),cn(e,t)}}function ow(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ln(e,t))return;n.uniform4uiv(this.addr,t),cn(e,t)}}function aw(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?(Kg.compareFunction=Zd,r=Kg):r=gx,e.setTexture2D(t||r,s)}function lw(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture3D(t||yx,s)}function cw(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTextureCube(t||_x,s)}function hw(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture2DArray(t||xx,s)}function uw(n){switch(n){case 5126:return qS;case 35664:return YS;case 35665:return ZS;case 35666:return $S;case 35674:return JS;case 35675:return QS;case 35676:return KS;case 5124:case 35670:return jS;case 35667:case 35671:return tw;case 35668:case 35672:return ew;case 35669:case 35673:return nw;case 5125:return iw;case 36294:return sw;case 36295:return rw;case 36296:return ow;case 35678:case 36198:case 36298:case 36306:case 35682:return aw;case 35679:case 36299:case 36307:return lw;case 35680:case 36300:case 36308:case 36293:return cw;case 36289:case 36303:case 36311:case 36292:return hw}}function fw(n,t){n.uniform1fv(this.addr,t)}function dw(n,t){let e=Qo(t,this.size,2);n.uniform2fv(this.addr,e)}function pw(n,t){let e=Qo(t,this.size,3);n.uniform3fv(this.addr,e)}function mw(n,t){let e=Qo(t,this.size,4);n.uniform4fv(this.addr,e)}function gw(n,t){let e=Qo(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function xw(n,t){let e=Qo(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function yw(n,t){let e=Qo(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function _w(n,t){n.uniform1iv(this.addr,t)}function vw(n,t){n.uniform2iv(this.addr,t)}function Mw(n,t){n.uniform3iv(this.addr,t)}function bw(n,t){n.uniform4iv(this.addr,t)}function Sw(n,t){n.uniform1uiv(this.addr,t)}function ww(n,t){n.uniform2uiv(this.addr,t)}function Tw(n,t){n.uniform3uiv(this.addr,t)}function Ew(n,t){n.uniform4uiv(this.addr,t)}function Aw(n,t,e){let i=this.cache,s=t.length,r=Mu(e,s);ln(i,r)||(n.uniform1iv(this.addr,r),cn(i,r));for(let o=0;o!==s;++o)e.setTexture2D(t[o]||gx,r[o])}function Cw(n,t,e){let i=this.cache,s=t.length,r=Mu(e,s);ln(i,r)||(n.uniform1iv(this.addr,r),cn(i,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||yx,r[o])}function Rw(n,t,e){let i=this.cache,s=t.length,r=Mu(e,s);ln(i,r)||(n.uniform1iv(this.addr,r),cn(i,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||_x,r[o])}function Iw(n,t,e){let i=this.cache,s=t.length,r=Mu(e,s);ln(i,r)||(n.uniform1iv(this.addr,r),cn(i,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||xx,r[o])}function Pw(n){switch(n){case 5126:return fw;case 35664:return dw;case 35665:return pw;case 35666:return mw;case 35674:return gw;case 35675:return xw;case 35676:return yw;case 5124:case 35670:return _w;case 35667:case 35671:return vw;case 35668:case 35672:return Mw;case 35669:case 35673:return bw;case 5125:return Sw;case 36294:return ww;case 36295:return Tw;case 36296:return Ew;case 35678:case 36198:case 36298:case 36306:case 35682:return Aw;case 35679:case 36299:case 36307:return Cw;case 35680:case 36300:case 36308:case 36293:return Rw;case 36289:case 36303:case 36311:case 36292:return Iw}}var hp=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=uw(e.type)}},up=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Pw(e.type)}},fp=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],i)}}},cp=/(\w+)(\])?(\[|\.)?/g;function sx(n,t){n.seq.push(t),n.map[t.id]=t}function Lw(n,t,e){let i=n.name,s=i.length;for(cp.lastIndex=0;;){let r=cp.exec(i),o=cp.lastIndex,a=r[1],c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===s){sx(e,l===void 0?new hp(a,n,t):new up(a,n,t));break}else{let u=e.map[a];u===void 0&&(u=new fp(a),sx(e,u)),e=u}}}var $o=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){let r=t.getActiveUniform(e,s),o=t.getUniformLocation(e,r.name);Lw(r,o,this)}}setValue(t,e,i,s){let r=this.map[e];r!==void 0&&r.setValue(t,i,s)}setOptional(t,e,i){let s=e[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,e,i,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],c=i[a.id];c.needsUpdate!==!1&&a.setValue(t,c.value,s)}}static seqWithValue(t,e){let i=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&i.push(o)}return i}};function rx(n,t,e){let i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}var Dw=37297,Uw=0;function Nw(n,t){let e=n.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;i.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return i.join(`
`)}var ox=new Kt;function Fw(n){fe._getMatrix(ox,fe.workingColorSpace,n);let t=`mat3( ${ox.elements.map(e=>e.toFixed(4))} )`;switch(fe.getTransfer(n)){case Ja:return[t,"LinearTransferOETF"];case Se:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function ax(n,t,e){let i=n.getShaderParameter(t,n.COMPILE_STATUS),r=(n.getShaderInfoLog(t)||"").trim();if(i&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+Nw(n.getShaderSource(t),a)}else return r}function zw(n,t){let e=Fw(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function Bw(n,t){let e;switch(t){case _g:e="Linear";break;case vg:e="Reinhard";break;case Mg:e="Cineon";break;case Dh:e="ACESFilmic";break;case Sg:e="AgX";break;case wg:e="Neutral";break;case bg:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var _u=new D;function Ow(){fe.getLuminanceCoefficients(_u);let n=_u.x.toFixed(4),t=_u.y.toFixed(4),e=_u.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function kw(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ll).join(`
`)}function Vw(n){let t=[];for(let e in n){let i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function Gw(n,t){let e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(t,s),o=r.name,a=1;r.type===n.FLOAT_MAT2&&(a=2),r.type===n.FLOAT_MAT3&&(a=3),r.type===n.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:n.getAttribLocation(t,o),locationSize:a}}return e}function Ll(n){return n!==""}function lx(n,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function cx(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Hw=/^[ \t]*#include +<([\w\d./]+)>/gm;function dp(n){return n.replace(Hw,Xw)}var Ww=new Map;function Xw(n,t){let e=ee[t];if(e===void 0){let i=Ww.get(t);if(i!==void 0)e=ee[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,i);else throw new Error("Can not resolve #include <"+t+">")}return dp(e)}var qw=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function hx(n){return n.replace(qw,Yw)}function Yw(n,t,e,i){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function ux(n){let t=`precision ${n.precision} float;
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
#define LOW_PRECISION`),t}function Zw(n){let t="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===Tl?t="SHADOWMAP_TYPE_PCF":n.shadowMapType===K0?t="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===Xi&&(t="SHADOWMAP_TYPE_VSM"),t}function $w(n){let t="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case Tr:case Er:t="ENVMAP_TYPE_CUBE";break;case El:t="ENVMAP_TYPE_CUBE_UV";break}return t}function Jw(n){let t="ENVMAP_MODE_REFLECTION";return n.envMap&&n.envMapMode===Er&&(t="ENVMAP_MODE_REFRACTION"),t}function Qw(n){let t="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case Bd:t="ENVMAP_BLENDING_MULTIPLY";break;case xg:t="ENVMAP_BLENDING_MIX";break;case yg:t="ENVMAP_BLENDING_ADD";break}return t}function Kw(n){let t=n.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,i=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:i,maxMip:e}}function jw(n,t,e,i){let s=n.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,c=Zw(e),l=$w(e),h=Jw(e),u=Qw(e),f=Kw(e),d=kw(e),x=Vw(r),y=s.createProgram(),m,p,v=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x].filter(Ll).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x].filter(Ll).join(`
`),p.length>0&&(p+=`
`)):(m=[ux(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ll).join(`
`),p=[ux(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==xs?"#define TONE_MAPPING":"",e.toneMapping!==xs?ee.tonemapping_pars_fragment:"",e.toneMapping!==xs?Bw("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",ee.colorspace_pars_fragment,zw("linearToOutputTexel",e.outputColorSpace),Ow(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Ll).join(`
`)),o=dp(o),o=lx(o,e),o=cx(o,e),a=dp(a),a=lx(a,e),a=cx(a,e),o=hx(o),a=hx(a),e.isRawShaderMaterial!==!0&&(v=`#version 300 es
`,m=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",e.glslVersion===Jd?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Jd?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let M=v+m+o,_=v+p+a,T=rx(s,s.VERTEX_SHADER,M),E=rx(s,s.FRAGMENT_SHADER,_);s.attachShader(y,T),s.attachShader(y,E),e.index0AttributeName!==void 0?s.bindAttribLocation(y,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(y,0,"position"),s.linkProgram(y);function I(P){if(n.debug.checkShaderErrors){let N=s.getProgramInfoLog(y)||"",V=s.getShaderInfoLog(T)||"",G=s.getShaderInfoLog(E)||"",q=N.trim(),W=V.trim(),nt=G.trim(),O=!0,ut=!0;if(s.getProgramParameter(y,s.LINK_STATUS)===!1)if(O=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,y,T,E);else{let xt=ax(s,T,"vertex"),_t=ax(s,E,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(y,s.VALIDATE_STATUS)+`

Material Name: `+P.name+`
Material Type: `+P.type+`

Program Info Log: `+q+`
`+xt+`
`+_t)}else q!==""?console.warn("THREE.WebGLProgram: Program Info Log:",q):(W===""||nt==="")&&(ut=!1);ut&&(P.diagnostics={runnable:O,programLog:q,vertexShader:{log:W,prefix:m},fragmentShader:{log:nt,prefix:p}})}s.deleteShader(T),s.deleteShader(E),R=new $o(s,y),w=Gw(s,y)}let R;this.getUniforms=function(){return R===void 0&&I(this),R};let w;this.getAttributes=function(){return w===void 0&&I(this),w};let b=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return b===!1&&(b=s.getProgramParameter(y,Dw)),b},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(y),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Uw++,this.cacheKey=t,this.usedTimes=1,this.program=y,this.vertexShader=T,this.fragmentShader=E,this}var t2=0,pp=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,i=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(i),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new mp(t),e.set(t,i)),i}},mp=class{constructor(t){this.id=t2++,this.code=t,this.usedTimes=0}};function e2(n,t,e,i,s,r,o){let a=new Po,c=new pp,l=new Set,h=[],u=s.logarithmicDepthBuffer,f=s.vertexTextures,d=s.precision,x={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function y(w){return l.add(w),w===0?"uv":`uv${w}`}function m(w,b,P,N,V){let G=N.fog,q=V.geometry,W=w.isMeshStandardMaterial?N.environment:null,nt=(w.isMeshStandardMaterial?e:t).get(w.envMap||W),O=nt&&nt.mapping===El?nt.image.height:null,ut=x[w.type];w.precision!==null&&(d=s.getMaxPrecision(w.precision),d!==w.precision&&console.warn("THREE.WebGLProgram.getParameters:",w.precision,"not supported, using",d,"instead."));let xt=q.morphAttributes.position||q.morphAttributes.normal||q.morphAttributes.color,_t=xt!==void 0?xt.length:0,Nt=0;q.morphAttributes.position!==void 0&&(Nt=1),q.morphAttributes.normal!==void 0&&(Nt=2),q.morphAttributes.color!==void 0&&(Nt=3);let jt,Me,ue,$;if(ut){let ye=Yi[ut];jt=ye.vertexShader,Me=ye.fragmentShader}else jt=w.vertexShader,Me=w.fragmentShader,c.update(w),ue=c.getVertexShaderID(w),$=c.getFragmentShaderID(w);let rt=n.getRenderTarget(),wt=n.state.buffers.depth.getReversed(),zt=V.isInstancedMesh===!0,Ct=V.isBatchedMesh===!0,re=!!w.map,Fe=!!w.matcap,L=!!nt,st=!!w.aoMap,j=!!w.lightMap,K=!!w.bumpMap,J=!!w.normalMap,dt=!!w.displacementMap,ot=!!w.emissiveMap,pt=!!w.metalnessMap,Jt=!!w.roughnessMap,$t=w.anisotropy>0,C=w.clearcoat>0,S=w.dispersion>0,k=w.iridescence>0,Y=w.sheen>0,it=w.transmission>0,Z=$t&&!!w.anisotropyMap,Lt=C&&!!w.clearcoatMap,ft=C&&!!w.clearcoatNormalMap,Rt=C&&!!w.clearcoatRoughnessMap,It=k&&!!w.iridescenceMap,at=k&&!!w.iridescenceThicknessMap,bt=Y&&!!w.sheenColorMap,Wt=Y&&!!w.sheenRoughnessMap,Ut=!!w.specularMap,vt=!!w.specularColorMap,te=!!w.specularIntensityMap,U=it&&!!w.transmissionMap,ht=it&&!!w.thicknessMap,mt=!!w.gradientMap,Et=!!w.alphaMap,lt=w.alphaTest>0,tt=!!w.alphaHash,Pt=!!w.extensions,Qt=xs;w.toneMapped&&(rt===null||rt.isXRRenderTarget===!0)&&(Qt=n.toneMapping);let ze={shaderID:ut,shaderType:w.type,shaderName:w.name,vertexShader:jt,fragmentShader:Me,defines:w.defines,customVertexShaderID:ue,customFragmentShaderID:$,isRawShaderMaterial:w.isRawShaderMaterial===!0,glslVersion:w.glslVersion,precision:d,batching:Ct,batchingColor:Ct&&V._colorsTexture!==null,instancing:zt,instancingColor:zt&&V.instanceColor!==null,instancingMorph:zt&&V.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:rt===null?n.outputColorSpace:rt.isXRRenderTarget===!0?rt.texture.colorSpace:Mr,alphaToCoverage:!!w.alphaToCoverage,map:re,matcap:Fe,envMap:L,envMapMode:L&&nt.mapping,envMapCubeUVHeight:O,aoMap:st,lightMap:j,bumpMap:K,normalMap:J,displacementMap:f&&dt,emissiveMap:ot,normalMapObjectSpace:J&&w.normalMapType===Cg,normalMapTangentSpace:J&&w.normalMapType===Yd,metalnessMap:pt,roughnessMap:Jt,anisotropy:$t,anisotropyMap:Z,clearcoat:C,clearcoatMap:Lt,clearcoatNormalMap:ft,clearcoatRoughnessMap:Rt,dispersion:S,iridescence:k,iridescenceMap:It,iridescenceThicknessMap:at,sheen:Y,sheenColorMap:bt,sheenRoughnessMap:Wt,specularMap:Ut,specularColorMap:vt,specularIntensityMap:te,transmission:it,transmissionMap:U,thicknessMap:ht,gradientMap:mt,opaque:w.transparent===!1&&w.blending===_r&&w.alphaToCoverage===!1,alphaMap:Et,alphaTest:lt,alphaHash:tt,combine:w.combine,mapUv:re&&y(w.map.channel),aoMapUv:st&&y(w.aoMap.channel),lightMapUv:j&&y(w.lightMap.channel),bumpMapUv:K&&y(w.bumpMap.channel),normalMapUv:J&&y(w.normalMap.channel),displacementMapUv:dt&&y(w.displacementMap.channel),emissiveMapUv:ot&&y(w.emissiveMap.channel),metalnessMapUv:pt&&y(w.metalnessMap.channel),roughnessMapUv:Jt&&y(w.roughnessMap.channel),anisotropyMapUv:Z&&y(w.anisotropyMap.channel),clearcoatMapUv:Lt&&y(w.clearcoatMap.channel),clearcoatNormalMapUv:ft&&y(w.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Rt&&y(w.clearcoatRoughnessMap.channel),iridescenceMapUv:It&&y(w.iridescenceMap.channel),iridescenceThicknessMapUv:at&&y(w.iridescenceThicknessMap.channel),sheenColorMapUv:bt&&y(w.sheenColorMap.channel),sheenRoughnessMapUv:Wt&&y(w.sheenRoughnessMap.channel),specularMapUv:Ut&&y(w.specularMap.channel),specularColorMapUv:vt&&y(w.specularColorMap.channel),specularIntensityMapUv:te&&y(w.specularIntensityMap.channel),transmissionMapUv:U&&y(w.transmissionMap.channel),thicknessMapUv:ht&&y(w.thicknessMap.channel),alphaMapUv:Et&&y(w.alphaMap.channel),vertexTangents:!!q.attributes.tangent&&(J||$t),vertexColors:w.vertexColors,vertexAlphas:w.vertexColors===!0&&!!q.attributes.color&&q.attributes.color.itemSize===4,pointsUvs:V.isPoints===!0&&!!q.attributes.uv&&(re||Et),fog:!!G,useFog:w.fog===!0,fogExp2:!!G&&G.isFogExp2,flatShading:w.flatShading===!0&&w.wireframe===!1,sizeAttenuation:w.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:wt,skinning:V.isSkinnedMesh===!0,morphTargets:q.morphAttributes.position!==void 0,morphNormals:q.morphAttributes.normal!==void 0,morphColors:q.morphAttributes.color!==void 0,morphTargetsCount:_t,morphTextureStride:Nt,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbes:b.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:w.dithering,shadowMapEnabled:n.shadowMap.enabled&&P.length>0,shadowMapType:n.shadowMap.type,toneMapping:Qt,decodeVideoTexture:re&&w.map.isVideoTexture===!0&&fe.getTransfer(w.map.colorSpace)===Se,decodeVideoTextureEmissive:ot&&w.emissiveMap.isVideoTexture===!0&&fe.getTransfer(w.emissiveMap.colorSpace)===Se,premultipliedAlpha:w.premultipliedAlpha,doubleSided:w.side===Ee,flipSided:w.side===Fn,useDepthPacking:w.depthPacking>=0,depthPacking:w.depthPacking||0,index0AttributeName:w.index0AttributeName,extensionClipCullDistance:Pt&&w.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Pt&&w.extensions.multiDraw===!0||Ct)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:w.customProgramCacheKey()};return ze.vertexUv1s=l.has(1),ze.vertexUv2s=l.has(2),ze.vertexUv3s=l.has(3),l.clear(),ze}function p(w){let b=[];if(w.shaderID?b.push(w.shaderID):(b.push(w.customVertexShaderID),b.push(w.customFragmentShaderID)),w.defines!==void 0)for(let P in w.defines)b.push(P),b.push(w.defines[P]);return w.isRawShaderMaterial===!1&&(v(b,w),M(b,w),b.push(n.outputColorSpace)),b.push(w.customProgramCacheKey),b.join()}function v(w,b){w.push(b.precision),w.push(b.outputColorSpace),w.push(b.envMapMode),w.push(b.envMapCubeUVHeight),w.push(b.mapUv),w.push(b.alphaMapUv),w.push(b.lightMapUv),w.push(b.aoMapUv),w.push(b.bumpMapUv),w.push(b.normalMapUv),w.push(b.displacementMapUv),w.push(b.emissiveMapUv),w.push(b.metalnessMapUv),w.push(b.roughnessMapUv),w.push(b.anisotropyMapUv),w.push(b.clearcoatMapUv),w.push(b.clearcoatNormalMapUv),w.push(b.clearcoatRoughnessMapUv),w.push(b.iridescenceMapUv),w.push(b.iridescenceThicknessMapUv),w.push(b.sheenColorMapUv),w.push(b.sheenRoughnessMapUv),w.push(b.specularMapUv),w.push(b.specularColorMapUv),w.push(b.specularIntensityMapUv),w.push(b.transmissionMapUv),w.push(b.thicknessMapUv),w.push(b.combine),w.push(b.fogExp2),w.push(b.sizeAttenuation),w.push(b.morphTargetsCount),w.push(b.morphAttributeCount),w.push(b.numDirLights),w.push(b.numPointLights),w.push(b.numSpotLights),w.push(b.numSpotLightMaps),w.push(b.numHemiLights),w.push(b.numRectAreaLights),w.push(b.numDirLightShadows),w.push(b.numPointLightShadows),w.push(b.numSpotLightShadows),w.push(b.numSpotLightShadowsWithMaps),w.push(b.numLightProbes),w.push(b.shadowMapType),w.push(b.toneMapping),w.push(b.numClippingPlanes),w.push(b.numClipIntersection),w.push(b.depthPacking)}function M(w,b){a.disableAll(),b.supportsVertexTextures&&a.enable(0),b.instancing&&a.enable(1),b.instancingColor&&a.enable(2),b.instancingMorph&&a.enable(3),b.matcap&&a.enable(4),b.envMap&&a.enable(5),b.normalMapObjectSpace&&a.enable(6),b.normalMapTangentSpace&&a.enable(7),b.clearcoat&&a.enable(8),b.iridescence&&a.enable(9),b.alphaTest&&a.enable(10),b.vertexColors&&a.enable(11),b.vertexAlphas&&a.enable(12),b.vertexUv1s&&a.enable(13),b.vertexUv2s&&a.enable(14),b.vertexUv3s&&a.enable(15),b.vertexTangents&&a.enable(16),b.anisotropy&&a.enable(17),b.alphaHash&&a.enable(18),b.batching&&a.enable(19),b.dispersion&&a.enable(20),b.batchingColor&&a.enable(21),b.gradientMap&&a.enable(22),w.push(a.mask),a.disableAll(),b.fog&&a.enable(0),b.useFog&&a.enable(1),b.flatShading&&a.enable(2),b.logarithmicDepthBuffer&&a.enable(3),b.reversedDepthBuffer&&a.enable(4),b.skinning&&a.enable(5),b.morphTargets&&a.enable(6),b.morphNormals&&a.enable(7),b.morphColors&&a.enable(8),b.premultipliedAlpha&&a.enable(9),b.shadowMapEnabled&&a.enable(10),b.doubleSided&&a.enable(11),b.flipSided&&a.enable(12),b.useDepthPacking&&a.enable(13),b.dithering&&a.enable(14),b.transmission&&a.enable(15),b.sheen&&a.enable(16),b.opaque&&a.enable(17),b.pointsUvs&&a.enable(18),b.decodeVideoTexture&&a.enable(19),b.decodeVideoTextureEmissive&&a.enable(20),b.alphaToCoverage&&a.enable(21),w.push(a.mask)}function _(w){let b=x[w.type],P;if(b){let N=Yi[b];P=Og.clone(N.uniforms)}else P=w.uniforms;return P}function T(w,b){let P;for(let N=0,V=h.length;N<V;N++){let G=h[N];if(G.cacheKey===b){P=G,++P.usedTimes;break}}return P===void 0&&(P=new jw(n,b,w,r),h.push(P)),P}function E(w){if(--w.usedTimes===0){let b=h.indexOf(w);h[b]=h[h.length-1],h.pop(),w.destroy()}}function I(w){c.remove(w)}function R(){c.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:_,acquireProgram:T,releaseProgram:E,releaseShaderCache:I,programs:h,dispose:R}}function n2(){let n=new WeakMap;function t(o){return n.has(o)}function e(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function s(o,a,c){n.get(o)[a]=c}function r(){n=new WeakMap}return{has:t,get:e,remove:i,update:s,dispose:r}}function i2(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.z!==t.z?n.z-t.z:n.id-t.id}function fx(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function dx(){let n=[],t=0,e=[],i=[],s=[];function r(){t=0,e.length=0,i.length=0,s.length=0}function o(u,f,d,x,y,m){let p=n[t];return p===void 0?(p={id:u.id,object:u,geometry:f,material:d,groupOrder:x,renderOrder:u.renderOrder,z:y,group:m},n[t]=p):(p.id=u.id,p.object=u,p.geometry=f,p.material=d,p.groupOrder=x,p.renderOrder=u.renderOrder,p.z=y,p.group=m),t++,p}function a(u,f,d,x,y,m){let p=o(u,f,d,x,y,m);d.transmission>0?i.push(p):d.transparent===!0?s.push(p):e.push(p)}function c(u,f,d,x,y,m){let p=o(u,f,d,x,y,m);d.transmission>0?i.unshift(p):d.transparent===!0?s.unshift(p):e.unshift(p)}function l(u,f){e.length>1&&e.sort(u||i2),i.length>1&&i.sort(f||fx),s.length>1&&s.sort(f||fx)}function h(){for(let u=t,f=n.length;u<f;u++){let d=n[u];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:e,transmissive:i,transparent:s,init:r,push:a,unshift:c,finish:h,sort:l}}function s2(){let n=new WeakMap;function t(i,s){let r=n.get(i),o;return r===void 0?(o=new dx,n.set(i,[o])):s>=r.length?(o=new dx,r.push(o)):o=r[s],o}function e(){n=new WeakMap}return{get:t,dispose:e}}function r2(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new D,color:new gt};break;case"SpotLight":e={position:new D,direction:new D,color:new gt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new D,color:new gt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new D,skyColor:new gt,groundColor:new gt};break;case"RectAreaLight":e={color:new gt,position:new D,halfWidth:new D,halfHeight:new D};break}return n[t.id]=e,e}}}function o2(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new et};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new et};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new et,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}var a2=0;function l2(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function c2(n){let t=new r2,e=o2(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)i.probe.push(new D);let s=new D,r=new _e,o=new _e;function a(l){let h=0,u=0,f=0;for(let w=0;w<9;w++)i.probe[w].set(0,0,0);let d=0,x=0,y=0,m=0,p=0,v=0,M=0,_=0,T=0,E=0,I=0;l.sort(l2);for(let w=0,b=l.length;w<b;w++){let P=l[w],N=P.color,V=P.intensity,G=P.distance,q=P.shadow&&P.shadow.map?P.shadow.map.texture:null;if(P.isAmbientLight)h+=N.r*V,u+=N.g*V,f+=N.b*V;else if(P.isLightProbe){for(let W=0;W<9;W++)i.probe[W].addScaledVector(P.sh.coefficients[W],V);I++}else if(P.isDirectionalLight){let W=t.get(P);if(W.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let nt=P.shadow,O=e.get(P);O.shadowIntensity=nt.intensity,O.shadowBias=nt.bias,O.shadowNormalBias=nt.normalBias,O.shadowRadius=nt.radius,O.shadowMapSize=nt.mapSize,i.directionalShadow[d]=O,i.directionalShadowMap[d]=q,i.directionalShadowMatrix[d]=P.shadow.matrix,v++}i.directional[d]=W,d++}else if(P.isSpotLight){let W=t.get(P);W.position.setFromMatrixPosition(P.matrixWorld),W.color.copy(N).multiplyScalar(V),W.distance=G,W.coneCos=Math.cos(P.angle),W.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),W.decay=P.decay,i.spot[y]=W;let nt=P.shadow;if(P.map&&(i.spotLightMap[T]=P.map,T++,nt.updateMatrices(P),P.castShadow&&E++),i.spotLightMatrix[y]=nt.matrix,P.castShadow){let O=e.get(P);O.shadowIntensity=nt.intensity,O.shadowBias=nt.bias,O.shadowNormalBias=nt.normalBias,O.shadowRadius=nt.radius,O.shadowMapSize=nt.mapSize,i.spotShadow[y]=O,i.spotShadowMap[y]=q,_++}y++}else if(P.isRectAreaLight){let W=t.get(P);W.color.copy(N).multiplyScalar(V),W.halfWidth.set(P.width*.5,0,0),W.halfHeight.set(0,P.height*.5,0),i.rectArea[m]=W,m++}else if(P.isPointLight){let W=t.get(P);if(W.color.copy(P.color).multiplyScalar(P.intensity),W.distance=P.distance,W.decay=P.decay,P.castShadow){let nt=P.shadow,O=e.get(P);O.shadowIntensity=nt.intensity,O.shadowBias=nt.bias,O.shadowNormalBias=nt.normalBias,O.shadowRadius=nt.radius,O.shadowMapSize=nt.mapSize,O.shadowCameraNear=nt.camera.near,O.shadowCameraFar=nt.camera.far,i.pointShadow[x]=O,i.pointShadowMap[x]=q,i.pointShadowMatrix[x]=P.shadow.matrix,M++}i.point[x]=W,x++}else if(P.isHemisphereLight){let W=t.get(P);W.skyColor.copy(P.color).multiplyScalar(V),W.groundColor.copy(P.groundColor).multiplyScalar(V),i.hemi[p]=W,p++}}m>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=yt.LTC_FLOAT_1,i.rectAreaLTC2=yt.LTC_FLOAT_2):(i.rectAreaLTC1=yt.LTC_HALF_1,i.rectAreaLTC2=yt.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=u,i.ambient[2]=f;let R=i.hash;(R.directionalLength!==d||R.pointLength!==x||R.spotLength!==y||R.rectAreaLength!==m||R.hemiLength!==p||R.numDirectionalShadows!==v||R.numPointShadows!==M||R.numSpotShadows!==_||R.numSpotMaps!==T||R.numLightProbes!==I)&&(i.directional.length=d,i.spot.length=y,i.rectArea.length=m,i.point.length=x,i.hemi.length=p,i.directionalShadow.length=v,i.directionalShadowMap.length=v,i.pointShadow.length=M,i.pointShadowMap.length=M,i.spotShadow.length=_,i.spotShadowMap.length=_,i.directionalShadowMatrix.length=v,i.pointShadowMatrix.length=M,i.spotLightMatrix.length=_+T-E,i.spotLightMap.length=T,i.numSpotLightShadowsWithMaps=E,i.numLightProbes=I,R.directionalLength=d,R.pointLength=x,R.spotLength=y,R.rectAreaLength=m,R.hemiLength=p,R.numDirectionalShadows=v,R.numPointShadows=M,R.numSpotShadows=_,R.numSpotMaps=T,R.numLightProbes=I,i.version=a2++)}function c(l,h){let u=0,f=0,d=0,x=0,y=0,m=h.matrixWorldInverse;for(let p=0,v=l.length;p<v;p++){let M=l[p];if(M.isDirectionalLight){let _=i.directional[u];_.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(m),u++}else if(M.isSpotLight){let _=i.spot[d];_.position.setFromMatrixPosition(M.matrixWorld),_.position.applyMatrix4(m),_.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(m),d++}else if(M.isRectAreaLight){let _=i.rectArea[x];_.position.setFromMatrixPosition(M.matrixWorld),_.position.applyMatrix4(m),o.identity(),r.copy(M.matrixWorld),r.premultiply(m),o.extractRotation(r),_.halfWidth.set(M.width*.5,0,0),_.halfHeight.set(0,M.height*.5,0),_.halfWidth.applyMatrix4(o),_.halfHeight.applyMatrix4(o),x++}else if(M.isPointLight){let _=i.point[f];_.position.setFromMatrixPosition(M.matrixWorld),_.position.applyMatrix4(m),f++}else if(M.isHemisphereLight){let _=i.hemi[y];_.direction.setFromMatrixPosition(M.matrixWorld),_.direction.transformDirection(m),y++}}}return{setup:a,setupView:c,state:i}}function px(n){let t=new c2(n),e=[],i=[];function s(h){l.camera=h,e.length=0,i.length=0}function r(h){e.push(h)}function o(h){i.push(h)}function a(){t.setup(e)}function c(h){t.setupView(e,h)}let l={lightsArray:e,shadowsArray:i,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:a,setupLightsView:c,pushLight:r,pushShadow:o}}function h2(n){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new px(n),t.set(s,[a])):r>=o.length?(a=new px(n),o.push(a)):a=o[r],a}function i(){t=new WeakMap}return{get:e,dispose:i}}var u2=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,f2=`uniform sampler2D shadow_pass;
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
}`;function d2(n,t,e){let i=new Fo,s=new et,r=new et,o=new He,a=new dh({depthPacking:Ag}),c=new ph,l={},h=e.maxTextureSize,u={[fs]:Fn,[Fn]:fs,[Ee]:Ee},f=new Xn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new et},radius:{value:4}},vertexShader:u2,fragmentShader:f2}),d=f.clone();d.defines.HORIZONTAL_PASS=1;let x=new ve;x.setAttribute("position",new Pe(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let y=new Tt(x,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Tl;let p=this.type;this.render=function(E,I,R){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||E.length===0)return;let w=n.getRenderTarget(),b=n.getActiveCubeFace(),P=n.getActiveMipmapLevel(),N=n.state;N.setBlending(gs),N.buffers.depth.getReversed()===!0?N.buffers.color.setClear(0,0,0,0):N.buffers.color.setClear(1,1,1,1),N.buffers.depth.setTest(!0),N.setScissorTest(!1);let V=p!==Xi&&this.type===Xi,G=p===Xi&&this.type!==Xi;for(let q=0,W=E.length;q<W;q++){let nt=E[q],O=nt.shadow;if(O===void 0){console.warn("THREE.WebGLShadowMap:",nt,"has no shadow.");continue}if(O.autoUpdate===!1&&O.needsUpdate===!1)continue;s.copy(O.mapSize);let ut=O.getFrameExtents();if(s.multiply(ut),r.copy(O.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/ut.x),s.x=r.x*ut.x,O.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/ut.y),s.y=r.y*ut.y,O.mapSize.y=r.y)),O.map===null||V===!0||G===!0){let _t=this.type!==Xi?{minFilter:Wn,magFilter:Wn}:{};O.map!==null&&O.map.dispose(),O.map=new Vi(s.x,s.y,_t),O.map.texture.name=nt.name+".shadowMap",O.camera.updateProjectionMatrix()}n.setRenderTarget(O.map),n.clear();let xt=O.getViewportCount();for(let _t=0;_t<xt;_t++){let Nt=O.getViewport(_t);o.set(r.x*Nt.x,r.y*Nt.y,r.x*Nt.z,r.y*Nt.w),N.viewport(o),O.updateMatrices(nt,_t),i=O.getFrustum(),_(I,R,O.camera,nt,this.type)}O.isPointLightShadow!==!0&&this.type===Xi&&v(O,R),O.needsUpdate=!1}p=this.type,m.needsUpdate=!1,n.setRenderTarget(w,b,P)};function v(E,I){let R=t.update(y);f.defines.VSM_SAMPLES!==E.blurSamples&&(f.defines.VSM_SAMPLES=E.blurSamples,d.defines.VSM_SAMPLES=E.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),E.mapPass===null&&(E.mapPass=new Vi(s.x,s.y)),f.uniforms.shadow_pass.value=E.map.texture,f.uniforms.resolution.value=E.mapSize,f.uniforms.radius.value=E.radius,n.setRenderTarget(E.mapPass),n.clear(),n.renderBufferDirect(I,null,R,f,y,null),d.uniforms.shadow_pass.value=E.mapPass.texture,d.uniforms.resolution.value=E.mapSize,d.uniforms.radius.value=E.radius,n.setRenderTarget(E.map),n.clear(),n.renderBufferDirect(I,null,R,d,y,null)}function M(E,I,R,w){let b=null,P=R.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(P!==void 0)b=P;else if(b=R.isPointLight===!0?c:a,n.localClippingEnabled&&I.clipShadows===!0&&Array.isArray(I.clippingPlanes)&&I.clippingPlanes.length!==0||I.displacementMap&&I.displacementScale!==0||I.alphaMap&&I.alphaTest>0||I.map&&I.alphaTest>0||I.alphaToCoverage===!0){let N=b.uuid,V=I.uuid,G=l[N];G===void 0&&(G={},l[N]=G);let q=G[V];q===void 0&&(q=b.clone(),G[V]=q,I.addEventListener("dispose",T)),b=q}if(b.visible=I.visible,b.wireframe=I.wireframe,w===Xi?b.side=I.shadowSide!==null?I.shadowSide:I.side:b.side=I.shadowSide!==null?I.shadowSide:u[I.side],b.alphaMap=I.alphaMap,b.alphaTest=I.alphaToCoverage===!0?.5:I.alphaTest,b.map=I.map,b.clipShadows=I.clipShadows,b.clippingPlanes=I.clippingPlanes,b.clipIntersection=I.clipIntersection,b.displacementMap=I.displacementMap,b.displacementScale=I.displacementScale,b.displacementBias=I.displacementBias,b.wireframeLinewidth=I.wireframeLinewidth,b.linewidth=I.linewidth,R.isPointLight===!0&&b.isMeshDistanceMaterial===!0){let N=n.properties.get(b);N.light=R}return b}function _(E,I,R,w,b){if(E.visible===!1)return;if(E.layers.test(I.layers)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&b===Xi)&&(!E.frustumCulled||i.intersectsObject(E))){E.modelViewMatrix.multiplyMatrices(R.matrixWorldInverse,E.matrixWorld);let V=t.update(E),G=E.material;if(Array.isArray(G)){let q=V.groups;for(let W=0,nt=q.length;W<nt;W++){let O=q[W],ut=G[O.materialIndex];if(ut&&ut.visible){let xt=M(E,ut,w,b);E.onBeforeShadow(n,E,I,R,V,xt,O),n.renderBufferDirect(R,null,V,xt,E,O),E.onAfterShadow(n,E,I,R,V,xt,O)}}}else if(G.visible){let q=M(E,G,w,b);E.onBeforeShadow(n,E,I,R,V,q,null),n.renderBufferDirect(R,null,V,q,E,null),E.onAfterShadow(n,E,I,R,V,q,null)}}let N=E.children;for(let V=0,G=N.length;V<G;V++)_(N[V],I,R,w,b)}function T(E){E.target.removeEventListener("dispose",T);for(let R in l){let w=l[R],b=E.target.uuid;b in w&&(w[b].dispose(),delete w[b])}}}var p2={[Eh]:Ah,[Ch]:Ph,[Rh]:Lh,[vr]:Ih,[Ah]:Eh,[Ph]:Ch,[Lh]:Rh,[Ih]:vr};function m2(n,t){function e(){let U=!1,ht=new He,mt=null,Et=new He(0,0,0,0);return{setMask:function(lt){mt!==lt&&!U&&(n.colorMask(lt,lt,lt,lt),mt=lt)},setLocked:function(lt){U=lt},setClear:function(lt,tt,Pt,Qt,ze){ze===!0&&(lt*=Qt,tt*=Qt,Pt*=Qt),ht.set(lt,tt,Pt,Qt),Et.equals(ht)===!1&&(n.clearColor(lt,tt,Pt,Qt),Et.copy(ht))},reset:function(){U=!1,mt=null,Et.set(-1,0,0,0)}}}function i(){let U=!1,ht=!1,mt=null,Et=null,lt=null;return{setReversed:function(tt){if(ht!==tt){let Pt=t.get("EXT_clip_control");tt?Pt.clipControlEXT(Pt.LOWER_LEFT_EXT,Pt.ZERO_TO_ONE_EXT):Pt.clipControlEXT(Pt.LOWER_LEFT_EXT,Pt.NEGATIVE_ONE_TO_ONE_EXT),ht=tt;let Qt=lt;lt=null,this.setClear(Qt)}},getReversed:function(){return ht},setTest:function(tt){tt?rt(n.DEPTH_TEST):wt(n.DEPTH_TEST)},setMask:function(tt){mt!==tt&&!U&&(n.depthMask(tt),mt=tt)},setFunc:function(tt){if(ht&&(tt=p2[tt]),Et!==tt){switch(tt){case Eh:n.depthFunc(n.NEVER);break;case Ah:n.depthFunc(n.ALWAYS);break;case Ch:n.depthFunc(n.LESS);break;case vr:n.depthFunc(n.LEQUAL);break;case Rh:n.depthFunc(n.EQUAL);break;case Ih:n.depthFunc(n.GEQUAL);break;case Ph:n.depthFunc(n.GREATER);break;case Lh:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}Et=tt}},setLocked:function(tt){U=tt},setClear:function(tt){lt!==tt&&(ht&&(tt=1-tt),n.clearDepth(tt),lt=tt)},reset:function(){U=!1,mt=null,Et=null,lt=null,ht=!1}}}function s(){let U=!1,ht=null,mt=null,Et=null,lt=null,tt=null,Pt=null,Qt=null,ze=null;return{setTest:function(ye){U||(ye?rt(n.STENCIL_TEST):wt(n.STENCIL_TEST))},setMask:function(ye){ht!==ye&&!U&&(n.stencilMask(ye),ht=ye)},setFunc:function(ye,ss,Oi){(mt!==ye||Et!==ss||lt!==Oi)&&(n.stencilFunc(ye,ss,Oi),mt=ye,Et=ss,lt=Oi)},setOp:function(ye,ss,Oi){(tt!==ye||Pt!==ss||Qt!==Oi)&&(n.stencilOp(ye,ss,Oi),tt=ye,Pt=ss,Qt=Oi)},setLocked:function(ye){U=ye},setClear:function(ye){ze!==ye&&(n.clearStencil(ye),ze=ye)},reset:function(){U=!1,ht=null,mt=null,Et=null,lt=null,tt=null,Pt=null,Qt=null,ze=null}}}let r=new e,o=new i,a=new s,c=new WeakMap,l=new WeakMap,h={},u={},f=new WeakMap,d=[],x=null,y=!1,m=null,p=null,v=null,M=null,_=null,T=null,E=null,I=new gt(0,0,0),R=0,w=!1,b=null,P=null,N=null,V=null,G=null,q=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),W=!1,nt=0,O=n.getParameter(n.VERSION);O.indexOf("WebGL")!==-1?(nt=parseFloat(/^WebGL (\d)/.exec(O)[1]),W=nt>=1):O.indexOf("OpenGL ES")!==-1&&(nt=parseFloat(/^OpenGL ES (\d)/.exec(O)[1]),W=nt>=2);let ut=null,xt={},_t=n.getParameter(n.SCISSOR_BOX),Nt=n.getParameter(n.VIEWPORT),jt=new He().fromArray(_t),Me=new He().fromArray(Nt);function ue(U,ht,mt,Et){let lt=new Uint8Array(4),tt=n.createTexture();n.bindTexture(U,tt),n.texParameteri(U,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(U,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Pt=0;Pt<mt;Pt++)U===n.TEXTURE_3D||U===n.TEXTURE_2D_ARRAY?n.texImage3D(ht,0,n.RGBA,1,1,Et,0,n.RGBA,n.UNSIGNED_BYTE,lt):n.texImage2D(ht+Pt,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,lt);return tt}let $={};$[n.TEXTURE_2D]=ue(n.TEXTURE_2D,n.TEXTURE_2D,1),$[n.TEXTURE_CUBE_MAP]=ue(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),$[n.TEXTURE_2D_ARRAY]=ue(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),$[n.TEXTURE_3D]=ue(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),rt(n.DEPTH_TEST),o.setFunc(vr),K(!1),J(Ud),rt(n.CULL_FACE),st(gs);function rt(U){h[U]!==!0&&(n.enable(U),h[U]=!0)}function wt(U){h[U]!==!1&&(n.disable(U),h[U]=!1)}function zt(U,ht){return u[U]!==ht?(n.bindFramebuffer(U,ht),u[U]=ht,U===n.DRAW_FRAMEBUFFER&&(u[n.FRAMEBUFFER]=ht),U===n.FRAMEBUFFER&&(u[n.DRAW_FRAMEBUFFER]=ht),!0):!1}function Ct(U,ht){let mt=d,Et=!1;if(U){mt=f.get(ht),mt===void 0&&(mt=[],f.set(ht,mt));let lt=U.textures;if(mt.length!==lt.length||mt[0]!==n.COLOR_ATTACHMENT0){for(let tt=0,Pt=lt.length;tt<Pt;tt++)mt[tt]=n.COLOR_ATTACHMENT0+tt;mt.length=lt.length,Et=!0}}else mt[0]!==n.BACK&&(mt[0]=n.BACK,Et=!0);Et&&n.drawBuffers(mt)}function re(U){return x!==U?(n.useProgram(U),x=U,!0):!1}let Fe={[Ws]:n.FUNC_ADD,[tg]:n.FUNC_SUBTRACT,[eg]:n.FUNC_REVERSE_SUBTRACT};Fe[ng]=n.MIN,Fe[ig]=n.MAX;let L={[sg]:n.ZERO,[rg]:n.ONE,[og]:n.SRC_COLOR,[Jc]:n.SRC_ALPHA,[fg]:n.SRC_ALPHA_SATURATE,[hg]:n.DST_COLOR,[lg]:n.DST_ALPHA,[ag]:n.ONE_MINUS_SRC_COLOR,[Qc]:n.ONE_MINUS_SRC_ALPHA,[ug]:n.ONE_MINUS_DST_COLOR,[cg]:n.ONE_MINUS_DST_ALPHA,[dg]:n.CONSTANT_COLOR,[pg]:n.ONE_MINUS_CONSTANT_COLOR,[mg]:n.CONSTANT_ALPHA,[gg]:n.ONE_MINUS_CONSTANT_ALPHA};function st(U,ht,mt,Et,lt,tt,Pt,Qt,ze,ye){if(U===gs){y===!0&&(wt(n.BLEND),y=!1);return}if(y===!1&&(rt(n.BLEND),y=!0),U!==j0){if(U!==m||ye!==w){if((p!==Ws||_!==Ws)&&(n.blendEquation(n.FUNC_ADD),p=Ws,_=Ws),ye)switch(U){case _r:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Nd:n.blendFunc(n.ONE,n.ONE);break;case Fd:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case zd:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",U);break}else switch(U){case _r:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Nd:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case Fd:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case zd:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",U);break}v=null,M=null,T=null,E=null,I.set(0,0,0),R=0,m=U,w=ye}return}lt=lt||ht,tt=tt||mt,Pt=Pt||Et,(ht!==p||lt!==_)&&(n.blendEquationSeparate(Fe[ht],Fe[lt]),p=ht,_=lt),(mt!==v||Et!==M||tt!==T||Pt!==E)&&(n.blendFuncSeparate(L[mt],L[Et],L[tt],L[Pt]),v=mt,M=Et,T=tt,E=Pt),(Qt.equals(I)===!1||ze!==R)&&(n.blendColor(Qt.r,Qt.g,Qt.b,ze),I.copy(Qt),R=ze),m=U,w=!1}function j(U,ht){U.side===Ee?wt(n.CULL_FACE):rt(n.CULL_FACE);let mt=U.side===Fn;ht&&(mt=!mt),K(mt),U.blending===_r&&U.transparent===!1?st(gs):st(U.blending,U.blendEquation,U.blendSrc,U.blendDst,U.blendEquationAlpha,U.blendSrcAlpha,U.blendDstAlpha,U.blendColor,U.blendAlpha,U.premultipliedAlpha),o.setFunc(U.depthFunc),o.setTest(U.depthTest),o.setMask(U.depthWrite),r.setMask(U.colorWrite);let Et=U.stencilWrite;a.setTest(Et),Et&&(a.setMask(U.stencilWriteMask),a.setFunc(U.stencilFunc,U.stencilRef,U.stencilFuncMask),a.setOp(U.stencilFail,U.stencilZFail,U.stencilZPass)),ot(U.polygonOffset,U.polygonOffsetFactor,U.polygonOffsetUnits),U.alphaToCoverage===!0?rt(n.SAMPLE_ALPHA_TO_COVERAGE):wt(n.SAMPLE_ALPHA_TO_COVERAGE)}function K(U){b!==U&&(U?n.frontFace(n.CW):n.frontFace(n.CCW),b=U)}function J(U){U!==J0?(rt(n.CULL_FACE),U!==P&&(U===Ud?n.cullFace(n.BACK):U===Q0?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):wt(n.CULL_FACE),P=U}function dt(U){U!==N&&(W&&n.lineWidth(U),N=U)}function ot(U,ht,mt){U?(rt(n.POLYGON_OFFSET_FILL),(V!==ht||G!==mt)&&(n.polygonOffset(ht,mt),V=ht,G=mt)):wt(n.POLYGON_OFFSET_FILL)}function pt(U){U?rt(n.SCISSOR_TEST):wt(n.SCISSOR_TEST)}function Jt(U){U===void 0&&(U=n.TEXTURE0+q-1),ut!==U&&(n.activeTexture(U),ut=U)}function $t(U,ht,mt){mt===void 0&&(ut===null?mt=n.TEXTURE0+q-1:mt=ut);let Et=xt[mt];Et===void 0&&(Et={type:void 0,texture:void 0},xt[mt]=Et),(Et.type!==U||Et.texture!==ht)&&(ut!==mt&&(n.activeTexture(mt),ut=mt),n.bindTexture(U,ht||$[U]),Et.type=U,Et.texture=ht)}function C(){let U=xt[ut];U!==void 0&&U.type!==void 0&&(n.bindTexture(U.type,null),U.type=void 0,U.texture=void 0)}function S(){try{n.compressedTexImage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function k(){try{n.compressedTexImage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Y(){try{n.texSubImage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function it(){try{n.texSubImage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Z(){try{n.compressedTexSubImage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Lt(){try{n.compressedTexSubImage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function ft(){try{n.texStorage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Rt(){try{n.texStorage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function It(){try{n.texImage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function at(){try{n.texImage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function bt(U){jt.equals(U)===!1&&(n.scissor(U.x,U.y,U.z,U.w),jt.copy(U))}function Wt(U){Me.equals(U)===!1&&(n.viewport(U.x,U.y,U.z,U.w),Me.copy(U))}function Ut(U,ht){let mt=l.get(ht);mt===void 0&&(mt=new WeakMap,l.set(ht,mt));let Et=mt.get(U);Et===void 0&&(Et=n.getUniformBlockIndex(ht,U.name),mt.set(U,Et))}function vt(U,ht){let Et=l.get(ht).get(U);c.get(ht)!==Et&&(n.uniformBlockBinding(ht,Et,U.__bindingPointIndex),c.set(ht,Et))}function te(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),h={},ut=null,xt={},u={},f=new WeakMap,d=[],x=null,y=!1,m=null,p=null,v=null,M=null,_=null,T=null,E=null,I=new gt(0,0,0),R=0,w=!1,b=null,P=null,N=null,V=null,G=null,jt.set(0,0,n.canvas.width,n.canvas.height),Me.set(0,0,n.canvas.width,n.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:rt,disable:wt,bindFramebuffer:zt,drawBuffers:Ct,useProgram:re,setBlending:st,setMaterial:j,setFlipSided:K,setCullFace:J,setLineWidth:dt,setPolygonOffset:ot,setScissorTest:pt,activeTexture:Jt,bindTexture:$t,unbindTexture:C,compressedTexImage2D:S,compressedTexImage3D:k,texImage2D:It,texImage3D:at,updateUBOMapping:Ut,uniformBlockBinding:vt,texStorage2D:ft,texStorage3D:Rt,texSubImage2D:Y,texSubImage3D:it,compressedTexSubImage2D:Z,compressedTexSubImage3D:Lt,scissor:bt,viewport:Wt,reset:te}}function g2(n,t,e,i,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new et,h=new WeakMap,u,f=new WeakMap,d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function x(C,S){return d?new OffscreenCanvas(C,S):Ka("canvas")}function y(C,S,k){let Y=1,it=$t(C);if((it.width>k||it.height>k)&&(Y=k/Math.max(it.width,it.height)),Y<1)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap||typeof VideoFrame<"u"&&C instanceof VideoFrame){let Z=Math.floor(Y*it.width),Lt=Math.floor(Y*it.height);u===void 0&&(u=x(Z,Lt));let ft=S?x(Z,Lt):u;return ft.width=Z,ft.height=Lt,ft.getContext("2d").drawImage(C,0,0,Z,Lt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+it.width+"x"+it.height+") to ("+Z+"x"+Lt+")."),ft}else return"data"in C&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+it.width+"x"+it.height+")."),C;return C}function m(C){return C.generateMipmaps}function p(C){n.generateMipmap(C)}function v(C){return C.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:C.isWebGL3DRenderTarget?n.TEXTURE_3D:C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function M(C,S,k,Y,it=!1){if(C!==null){if(n[C]!==void 0)return n[C];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let Z=S;if(S===n.RED&&(k===n.FLOAT&&(Z=n.R32F),k===n.HALF_FLOAT&&(Z=n.R16F),k===n.UNSIGNED_BYTE&&(Z=n.R8)),S===n.RED_INTEGER&&(k===n.UNSIGNED_BYTE&&(Z=n.R8UI),k===n.UNSIGNED_SHORT&&(Z=n.R16UI),k===n.UNSIGNED_INT&&(Z=n.R32UI),k===n.BYTE&&(Z=n.R8I),k===n.SHORT&&(Z=n.R16I),k===n.INT&&(Z=n.R32I)),S===n.RG&&(k===n.FLOAT&&(Z=n.RG32F),k===n.HALF_FLOAT&&(Z=n.RG16F),k===n.UNSIGNED_BYTE&&(Z=n.RG8)),S===n.RG_INTEGER&&(k===n.UNSIGNED_BYTE&&(Z=n.RG8UI),k===n.UNSIGNED_SHORT&&(Z=n.RG16UI),k===n.UNSIGNED_INT&&(Z=n.RG32UI),k===n.BYTE&&(Z=n.RG8I),k===n.SHORT&&(Z=n.RG16I),k===n.INT&&(Z=n.RG32I)),S===n.RGB_INTEGER&&(k===n.UNSIGNED_BYTE&&(Z=n.RGB8UI),k===n.UNSIGNED_SHORT&&(Z=n.RGB16UI),k===n.UNSIGNED_INT&&(Z=n.RGB32UI),k===n.BYTE&&(Z=n.RGB8I),k===n.SHORT&&(Z=n.RGB16I),k===n.INT&&(Z=n.RGB32I)),S===n.RGBA_INTEGER&&(k===n.UNSIGNED_BYTE&&(Z=n.RGBA8UI),k===n.UNSIGNED_SHORT&&(Z=n.RGBA16UI),k===n.UNSIGNED_INT&&(Z=n.RGBA32UI),k===n.BYTE&&(Z=n.RGBA8I),k===n.SHORT&&(Z=n.RGBA16I),k===n.INT&&(Z=n.RGBA32I)),S===n.RGB&&(k===n.UNSIGNED_INT_5_9_9_9_REV&&(Z=n.RGB9_E5),k===n.UNSIGNED_INT_10F_11F_11F_REV&&(Z=n.R11F_G11F_B10F)),S===n.RGBA){let Lt=it?Ja:fe.getTransfer(Y);k===n.FLOAT&&(Z=n.RGBA32F),k===n.HALF_FLOAT&&(Z=n.RGBA16F),k===n.UNSIGNED_BYTE&&(Z=Lt===Se?n.SRGB8_ALPHA8:n.RGBA8),k===n.UNSIGNED_SHORT_4_4_4_4&&(Z=n.RGBA4),k===n.UNSIGNED_SHORT_5_5_5_1&&(Z=n.RGB5_A1)}return(Z===n.R16F||Z===n.R32F||Z===n.RG16F||Z===n.RG32F||Z===n.RGBA16F||Z===n.RGBA32F)&&t.get("EXT_color_buffer_float"),Z}function _(C,S){let k;return C?S===null||S===Zs||S===Wo?k=n.DEPTH24_STENCIL8:S===Ii?k=n.DEPTH32F_STENCIL8:S===Go&&(k=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):S===null||S===Zs||S===Wo?k=n.DEPTH_COMPONENT24:S===Ii?k=n.DEPTH_COMPONENT32F:S===Go&&(k=n.DEPTH_COMPONENT16),k}function T(C,S){return m(C)===!0||C.isFramebufferTexture&&C.minFilter!==Wn&&C.minFilter!==Dn?Math.log2(Math.max(S.width,S.height))+1:C.mipmaps!==void 0&&C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?S.mipmaps.length:1}function E(C){let S=C.target;S.removeEventListener("dispose",E),R(S),S.isVideoTexture&&h.delete(S)}function I(C){let S=C.target;S.removeEventListener("dispose",I),b(S)}function R(C){let S=i.get(C);if(S.__webglInit===void 0)return;let k=C.source,Y=f.get(k);if(Y){let it=Y[S.__cacheKey];it.usedTimes--,it.usedTimes===0&&w(C),Object.keys(Y).length===0&&f.delete(k)}i.remove(C)}function w(C){let S=i.get(C);n.deleteTexture(S.__webglTexture);let k=C.source,Y=f.get(k);delete Y[S.__cacheKey],o.memory.textures--}function b(C){let S=i.get(C);if(C.depthTexture&&(C.depthTexture.dispose(),i.remove(C.depthTexture)),C.isWebGLCubeRenderTarget)for(let Y=0;Y<6;Y++){if(Array.isArray(S.__webglFramebuffer[Y]))for(let it=0;it<S.__webglFramebuffer[Y].length;it++)n.deleteFramebuffer(S.__webglFramebuffer[Y][it]);else n.deleteFramebuffer(S.__webglFramebuffer[Y]);S.__webglDepthbuffer&&n.deleteRenderbuffer(S.__webglDepthbuffer[Y])}else{if(Array.isArray(S.__webglFramebuffer))for(let Y=0;Y<S.__webglFramebuffer.length;Y++)n.deleteFramebuffer(S.__webglFramebuffer[Y]);else n.deleteFramebuffer(S.__webglFramebuffer);if(S.__webglDepthbuffer&&n.deleteRenderbuffer(S.__webglDepthbuffer),S.__webglMultisampledFramebuffer&&n.deleteFramebuffer(S.__webglMultisampledFramebuffer),S.__webglColorRenderbuffer)for(let Y=0;Y<S.__webglColorRenderbuffer.length;Y++)S.__webglColorRenderbuffer[Y]&&n.deleteRenderbuffer(S.__webglColorRenderbuffer[Y]);S.__webglDepthRenderbuffer&&n.deleteRenderbuffer(S.__webglDepthRenderbuffer)}let k=C.textures;for(let Y=0,it=k.length;Y<it;Y++){let Z=i.get(k[Y]);Z.__webglTexture&&(n.deleteTexture(Z.__webglTexture),o.memory.textures--),i.remove(k[Y])}i.remove(C)}let P=0;function N(){P=0}function V(){let C=P;return C>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+C+" texture units while this GPU supports only "+s.maxTextures),P+=1,C}function G(C){let S=[];return S.push(C.wrapS),S.push(C.wrapT),S.push(C.wrapR||0),S.push(C.magFilter),S.push(C.minFilter),S.push(C.anisotropy),S.push(C.internalFormat),S.push(C.format),S.push(C.type),S.push(C.generateMipmaps),S.push(C.premultiplyAlpha),S.push(C.flipY),S.push(C.unpackAlignment),S.push(C.colorSpace),S.join()}function q(C,S){let k=i.get(C);if(C.isVideoTexture&&pt(C),C.isRenderTargetTexture===!1&&C.isExternalTexture!==!0&&C.version>0&&k.__version!==C.version){let Y=C.image;if(Y===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(Y.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{$(k,C,S);return}}else C.isExternalTexture&&(k.__webglTexture=C.sourceTexture?C.sourceTexture:null);e.bindTexture(n.TEXTURE_2D,k.__webglTexture,n.TEXTURE0+S)}function W(C,S){let k=i.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&k.__version!==C.version){$(k,C,S);return}e.bindTexture(n.TEXTURE_2D_ARRAY,k.__webglTexture,n.TEXTURE0+S)}function nt(C,S){let k=i.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&k.__version!==C.version){$(k,C,S);return}e.bindTexture(n.TEXTURE_3D,k.__webglTexture,n.TEXTURE0+S)}function O(C,S){let k=i.get(C);if(C.version>0&&k.__version!==C.version){rt(k,C,S);return}e.bindTexture(n.TEXTURE_CUBE_MAP,k.__webglTexture,n.TEXTURE0+S)}let ut={[Xs]:n.REPEAT,[Hs]:n.CLAMP_TO_EDGE,[Kc]:n.MIRRORED_REPEAT},xt={[Wn]:n.NEAREST,[Tg]:n.NEAREST_MIPMAP_NEAREST,[Al]:n.NEAREST_MIPMAP_LINEAR,[Dn]:n.LINEAR,[Nh]:n.LINEAR_MIPMAP_NEAREST,[qi]:n.LINEAR_MIPMAP_LINEAR},_t={[Rg]:n.NEVER,[Ng]:n.ALWAYS,[Ig]:n.LESS,[Zd]:n.LEQUAL,[Pg]:n.EQUAL,[Ug]:n.GEQUAL,[Lg]:n.GREATER,[Dg]:n.NOTEQUAL};function Nt(C,S){if(S.type===Ii&&t.has("OES_texture_float_linear")===!1&&(S.magFilter===Dn||S.magFilter===Nh||S.magFilter===Al||S.magFilter===qi||S.minFilter===Dn||S.minFilter===Nh||S.minFilter===Al||S.minFilter===qi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(C,n.TEXTURE_WRAP_S,ut[S.wrapS]),n.texParameteri(C,n.TEXTURE_WRAP_T,ut[S.wrapT]),(C===n.TEXTURE_3D||C===n.TEXTURE_2D_ARRAY)&&n.texParameteri(C,n.TEXTURE_WRAP_R,ut[S.wrapR]),n.texParameteri(C,n.TEXTURE_MAG_FILTER,xt[S.magFilter]),n.texParameteri(C,n.TEXTURE_MIN_FILTER,xt[S.minFilter]),S.compareFunction&&(n.texParameteri(C,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(C,n.TEXTURE_COMPARE_FUNC,_t[S.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(S.magFilter===Wn||S.minFilter!==Al&&S.minFilter!==qi||S.type===Ii&&t.has("OES_texture_float_linear")===!1)return;if(S.anisotropy>1||i.get(S).__currentAnisotropy){let k=t.get("EXT_texture_filter_anisotropic");n.texParameterf(C,k.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(S.anisotropy,s.getMaxAnisotropy())),i.get(S).__currentAnisotropy=S.anisotropy}}}function jt(C,S){let k=!1;C.__webglInit===void 0&&(C.__webglInit=!0,S.addEventListener("dispose",E));let Y=S.source,it=f.get(Y);it===void 0&&(it={},f.set(Y,it));let Z=G(S);if(Z!==C.__cacheKey){it[Z]===void 0&&(it[Z]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,k=!0),it[Z].usedTimes++;let Lt=it[C.__cacheKey];Lt!==void 0&&(it[C.__cacheKey].usedTimes--,Lt.usedTimes===0&&w(S)),C.__cacheKey=Z,C.__webglTexture=it[Z].texture}return k}function Me(C,S,k){return Math.floor(Math.floor(C/k)/S)}function ue(C,S,k,Y){let Z=C.updateRanges;if(Z.length===0)e.texSubImage2D(n.TEXTURE_2D,0,0,0,S.width,S.height,k,Y,S.data);else{Z.sort((at,bt)=>at.start-bt.start);let Lt=0;for(let at=1;at<Z.length;at++){let bt=Z[Lt],Wt=Z[at],Ut=bt.start+bt.count,vt=Me(Wt.start,S.width,4),te=Me(bt.start,S.width,4);Wt.start<=Ut+1&&vt===te&&Me(Wt.start+Wt.count-1,S.width,4)===vt?bt.count=Math.max(bt.count,Wt.start+Wt.count-bt.start):(++Lt,Z[Lt]=Wt)}Z.length=Lt+1;let ft=n.getParameter(n.UNPACK_ROW_LENGTH),Rt=n.getParameter(n.UNPACK_SKIP_PIXELS),It=n.getParameter(n.UNPACK_SKIP_ROWS);n.pixelStorei(n.UNPACK_ROW_LENGTH,S.width);for(let at=0,bt=Z.length;at<bt;at++){let Wt=Z[at],Ut=Math.floor(Wt.start/4),vt=Math.ceil(Wt.count/4),te=Ut%S.width,U=Math.floor(Ut/S.width),ht=vt,mt=1;n.pixelStorei(n.UNPACK_SKIP_PIXELS,te),n.pixelStorei(n.UNPACK_SKIP_ROWS,U),e.texSubImage2D(n.TEXTURE_2D,0,te,U,ht,mt,k,Y,S.data)}C.clearUpdateRanges(),n.pixelStorei(n.UNPACK_ROW_LENGTH,ft),n.pixelStorei(n.UNPACK_SKIP_PIXELS,Rt),n.pixelStorei(n.UNPACK_SKIP_ROWS,It)}}function $(C,S,k){let Y=n.TEXTURE_2D;(S.isDataArrayTexture||S.isCompressedArrayTexture)&&(Y=n.TEXTURE_2D_ARRAY),S.isData3DTexture&&(Y=n.TEXTURE_3D);let it=jt(C,S),Z=S.source;e.bindTexture(Y,C.__webglTexture,n.TEXTURE0+k);let Lt=i.get(Z);if(Z.version!==Lt.__version||it===!0){e.activeTexture(n.TEXTURE0+k);let ft=fe.getPrimaries(fe.workingColorSpace),Rt=S.colorSpace===ys?null:fe.getPrimaries(S.colorSpace),It=S.colorSpace===ys||ft===Rt?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,S.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,S.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,It);let at=y(S.image,!1,s.maxTextureSize);at=Jt(S,at);let bt=r.convert(S.format,S.colorSpace),Wt=r.convert(S.type),Ut=M(S.internalFormat,bt,Wt,S.colorSpace,S.isVideoTexture);Nt(Y,S);let vt,te=S.mipmaps,U=S.isVideoTexture!==!0,ht=Lt.__version===void 0||it===!0,mt=Z.dataReady,Et=T(S,at);if(S.isDepthTexture)Ut=_(S.format===Xo,S.type),ht&&(U?e.texStorage2D(n.TEXTURE_2D,1,Ut,at.width,at.height):e.texImage2D(n.TEXTURE_2D,0,Ut,at.width,at.height,0,bt,Wt,null));else if(S.isDataTexture)if(te.length>0){U&&ht&&e.texStorage2D(n.TEXTURE_2D,Et,Ut,te[0].width,te[0].height);for(let lt=0,tt=te.length;lt<tt;lt++)vt=te[lt],U?mt&&e.texSubImage2D(n.TEXTURE_2D,lt,0,0,vt.width,vt.height,bt,Wt,vt.data):e.texImage2D(n.TEXTURE_2D,lt,Ut,vt.width,vt.height,0,bt,Wt,vt.data);S.generateMipmaps=!1}else U?(ht&&e.texStorage2D(n.TEXTURE_2D,Et,Ut,at.width,at.height),mt&&ue(S,at,bt,Wt)):e.texImage2D(n.TEXTURE_2D,0,Ut,at.width,at.height,0,bt,Wt,at.data);else if(S.isCompressedTexture)if(S.isCompressedArrayTexture){U&&ht&&e.texStorage3D(n.TEXTURE_2D_ARRAY,Et,Ut,te[0].width,te[0].height,at.depth);for(let lt=0,tt=te.length;lt<tt;lt++)if(vt=te[lt],S.format!==di)if(bt!==null)if(U){if(mt)if(S.layerUpdates.size>0){let Pt=ip(vt.width,vt.height,S.format,S.type);for(let Qt of S.layerUpdates){let ze=vt.data.subarray(Qt*Pt/vt.data.BYTES_PER_ELEMENT,(Qt+1)*Pt/vt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,lt,0,0,Qt,vt.width,vt.height,1,bt,ze)}S.clearLayerUpdates()}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,lt,0,0,0,vt.width,vt.height,at.depth,bt,vt.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,lt,Ut,vt.width,vt.height,at.depth,0,vt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else U?mt&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,lt,0,0,0,vt.width,vt.height,at.depth,bt,Wt,vt.data):e.texImage3D(n.TEXTURE_2D_ARRAY,lt,Ut,vt.width,vt.height,at.depth,0,bt,Wt,vt.data)}else{U&&ht&&e.texStorage2D(n.TEXTURE_2D,Et,Ut,te[0].width,te[0].height);for(let lt=0,tt=te.length;lt<tt;lt++)vt=te[lt],S.format!==di?bt!==null?U?mt&&e.compressedTexSubImage2D(n.TEXTURE_2D,lt,0,0,vt.width,vt.height,bt,vt.data):e.compressedTexImage2D(n.TEXTURE_2D,lt,Ut,vt.width,vt.height,0,vt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):U?mt&&e.texSubImage2D(n.TEXTURE_2D,lt,0,0,vt.width,vt.height,bt,Wt,vt.data):e.texImage2D(n.TEXTURE_2D,lt,Ut,vt.width,vt.height,0,bt,Wt,vt.data)}else if(S.isDataArrayTexture)if(U){if(ht&&e.texStorage3D(n.TEXTURE_2D_ARRAY,Et,Ut,at.width,at.height,at.depth),mt)if(S.layerUpdates.size>0){let lt=ip(at.width,at.height,S.format,S.type);for(let tt of S.layerUpdates){let Pt=at.data.subarray(tt*lt/at.data.BYTES_PER_ELEMENT,(tt+1)*lt/at.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,tt,at.width,at.height,1,bt,Wt,Pt)}S.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,at.width,at.height,at.depth,bt,Wt,at.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,Ut,at.width,at.height,at.depth,0,bt,Wt,at.data);else if(S.isData3DTexture)U?(ht&&e.texStorage3D(n.TEXTURE_3D,Et,Ut,at.width,at.height,at.depth),mt&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,at.width,at.height,at.depth,bt,Wt,at.data)):e.texImage3D(n.TEXTURE_3D,0,Ut,at.width,at.height,at.depth,0,bt,Wt,at.data);else if(S.isFramebufferTexture){if(ht)if(U)e.texStorage2D(n.TEXTURE_2D,Et,Ut,at.width,at.height);else{let lt=at.width,tt=at.height;for(let Pt=0;Pt<Et;Pt++)e.texImage2D(n.TEXTURE_2D,Pt,Ut,lt,tt,0,bt,Wt,null),lt>>=1,tt>>=1}}else if(te.length>0){if(U&&ht){let lt=$t(te[0]);e.texStorage2D(n.TEXTURE_2D,Et,Ut,lt.width,lt.height)}for(let lt=0,tt=te.length;lt<tt;lt++)vt=te[lt],U?mt&&e.texSubImage2D(n.TEXTURE_2D,lt,0,0,bt,Wt,vt):e.texImage2D(n.TEXTURE_2D,lt,Ut,bt,Wt,vt);S.generateMipmaps=!1}else if(U){if(ht){let lt=$t(at);e.texStorage2D(n.TEXTURE_2D,Et,Ut,lt.width,lt.height)}mt&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,bt,Wt,at)}else e.texImage2D(n.TEXTURE_2D,0,Ut,bt,Wt,at);m(S)&&p(Y),Lt.__version=Z.version,S.onUpdate&&S.onUpdate(S)}C.__version=S.version}function rt(C,S,k){if(S.image.length!==6)return;let Y=jt(C,S),it=S.source;e.bindTexture(n.TEXTURE_CUBE_MAP,C.__webglTexture,n.TEXTURE0+k);let Z=i.get(it);if(it.version!==Z.__version||Y===!0){e.activeTexture(n.TEXTURE0+k);let Lt=fe.getPrimaries(fe.workingColorSpace),ft=S.colorSpace===ys?null:fe.getPrimaries(S.colorSpace),Rt=S.colorSpace===ys||Lt===ft?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,S.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,S.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Rt);let It=S.isCompressedTexture||S.image[0].isCompressedTexture,at=S.image[0]&&S.image[0].isDataTexture,bt=[];for(let tt=0;tt<6;tt++)!It&&!at?bt[tt]=y(S.image[tt],!0,s.maxCubemapSize):bt[tt]=at?S.image[tt].image:S.image[tt],bt[tt]=Jt(S,bt[tt]);let Wt=bt[0],Ut=r.convert(S.format,S.colorSpace),vt=r.convert(S.type),te=M(S.internalFormat,Ut,vt,S.colorSpace),U=S.isVideoTexture!==!0,ht=Z.__version===void 0||Y===!0,mt=it.dataReady,Et=T(S,Wt);Nt(n.TEXTURE_CUBE_MAP,S);let lt;if(It){U&&ht&&e.texStorage2D(n.TEXTURE_CUBE_MAP,Et,te,Wt.width,Wt.height);for(let tt=0;tt<6;tt++){lt=bt[tt].mipmaps;for(let Pt=0;Pt<lt.length;Pt++){let Qt=lt[Pt];S.format!==di?Ut!==null?U?mt&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+tt,Pt,0,0,Qt.width,Qt.height,Ut,Qt.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+tt,Pt,te,Qt.width,Qt.height,0,Qt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):U?mt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+tt,Pt,0,0,Qt.width,Qt.height,Ut,vt,Qt.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+tt,Pt,te,Qt.width,Qt.height,0,Ut,vt,Qt.data)}}}else{if(lt=S.mipmaps,U&&ht){lt.length>0&&Et++;let tt=$t(bt[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,Et,te,tt.width,tt.height)}for(let tt=0;tt<6;tt++)if(at){U?mt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+tt,0,0,0,bt[tt].width,bt[tt].height,Ut,vt,bt[tt].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+tt,0,te,bt[tt].width,bt[tt].height,0,Ut,vt,bt[tt].data);for(let Pt=0;Pt<lt.length;Pt++){let ze=lt[Pt].image[tt].image;U?mt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+tt,Pt+1,0,0,ze.width,ze.height,Ut,vt,ze.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+tt,Pt+1,te,ze.width,ze.height,0,Ut,vt,ze.data)}}else{U?mt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+tt,0,0,0,Ut,vt,bt[tt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+tt,0,te,Ut,vt,bt[tt]);for(let Pt=0;Pt<lt.length;Pt++){let Qt=lt[Pt];U?mt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+tt,Pt+1,0,0,Ut,vt,Qt.image[tt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+tt,Pt+1,te,Ut,vt,Qt.image[tt])}}}m(S)&&p(n.TEXTURE_CUBE_MAP),Z.__version=it.version,S.onUpdate&&S.onUpdate(S)}C.__version=S.version}function wt(C,S,k,Y,it,Z){let Lt=r.convert(k.format,k.colorSpace),ft=r.convert(k.type),Rt=M(k.internalFormat,Lt,ft,k.colorSpace),It=i.get(S),at=i.get(k);if(at.__renderTarget=S,!It.__hasExternalTextures){let bt=Math.max(1,S.width>>Z),Wt=Math.max(1,S.height>>Z);it===n.TEXTURE_3D||it===n.TEXTURE_2D_ARRAY?e.texImage3D(it,Z,Rt,bt,Wt,S.depth,0,Lt,ft,null):e.texImage2D(it,Z,Rt,bt,Wt,0,Lt,ft,null)}e.bindFramebuffer(n.FRAMEBUFFER,C),ot(S)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,Y,it,at.__webglTexture,0,dt(S)):(it===n.TEXTURE_2D||it>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&it<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,Y,it,at.__webglTexture,Z),e.bindFramebuffer(n.FRAMEBUFFER,null)}function zt(C,S,k){if(n.bindRenderbuffer(n.RENDERBUFFER,C),S.depthBuffer){let Y=S.depthTexture,it=Y&&Y.isDepthTexture?Y.type:null,Z=_(S.stencilBuffer,it),Lt=S.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ft=dt(S);ot(S)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,ft,Z,S.width,S.height):k?n.renderbufferStorageMultisample(n.RENDERBUFFER,ft,Z,S.width,S.height):n.renderbufferStorage(n.RENDERBUFFER,Z,S.width,S.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Lt,n.RENDERBUFFER,C)}else{let Y=S.textures;for(let it=0;it<Y.length;it++){let Z=Y[it],Lt=r.convert(Z.format,Z.colorSpace),ft=r.convert(Z.type),Rt=M(Z.internalFormat,Lt,ft,Z.colorSpace),It=dt(S);k&&ot(S)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,It,Rt,S.width,S.height):ot(S)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,It,Rt,S.width,S.height):n.renderbufferStorage(n.RENDERBUFFER,Rt,S.width,S.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Ct(C,S){if(S&&S.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(n.FRAMEBUFFER,C),!(S.depthTexture&&S.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let Y=i.get(S.depthTexture);Y.__renderTarget=S,(!Y.__webglTexture||S.depthTexture.image.width!==S.width||S.depthTexture.image.height!==S.height)&&(S.depthTexture.image.width=S.width,S.depthTexture.image.height=S.height,S.depthTexture.needsUpdate=!0),q(S.depthTexture,0);let it=Y.__webglTexture,Z=dt(S);if(S.depthTexture.format===Eo)ot(S)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,it,0,Z):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,it,0);else if(S.depthTexture.format===Xo)ot(S)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,it,0,Z):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,it,0);else throw new Error("Unknown depthTexture format")}function re(C){let S=i.get(C),k=C.isWebGLCubeRenderTarget===!0;if(S.__boundDepthTexture!==C.depthTexture){let Y=C.depthTexture;if(S.__depthDisposeCallback&&S.__depthDisposeCallback(),Y){let it=()=>{delete S.__boundDepthTexture,delete S.__depthDisposeCallback,Y.removeEventListener("dispose",it)};Y.addEventListener("dispose",it),S.__depthDisposeCallback=it}S.__boundDepthTexture=Y}if(C.depthTexture&&!S.__autoAllocateDepthBuffer){if(k)throw new Error("target.depthTexture not supported in Cube render targets");let Y=C.texture.mipmaps;Y&&Y.length>0?Ct(S.__webglFramebuffer[0],C):Ct(S.__webglFramebuffer,C)}else if(k){S.__webglDepthbuffer=[];for(let Y=0;Y<6;Y++)if(e.bindFramebuffer(n.FRAMEBUFFER,S.__webglFramebuffer[Y]),S.__webglDepthbuffer[Y]===void 0)S.__webglDepthbuffer[Y]=n.createRenderbuffer(),zt(S.__webglDepthbuffer[Y],C,!1);else{let it=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Z=S.__webglDepthbuffer[Y];n.bindRenderbuffer(n.RENDERBUFFER,Z),n.framebufferRenderbuffer(n.FRAMEBUFFER,it,n.RENDERBUFFER,Z)}}else{let Y=C.texture.mipmaps;if(Y&&Y.length>0?e.bindFramebuffer(n.FRAMEBUFFER,S.__webglFramebuffer[0]):e.bindFramebuffer(n.FRAMEBUFFER,S.__webglFramebuffer),S.__webglDepthbuffer===void 0)S.__webglDepthbuffer=n.createRenderbuffer(),zt(S.__webglDepthbuffer,C,!1);else{let it=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Z=S.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,Z),n.framebufferRenderbuffer(n.FRAMEBUFFER,it,n.RENDERBUFFER,Z)}}e.bindFramebuffer(n.FRAMEBUFFER,null)}function Fe(C,S,k){let Y=i.get(C);S!==void 0&&wt(Y.__webglFramebuffer,C,C.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),k!==void 0&&re(C)}function L(C){let S=C.texture,k=i.get(C),Y=i.get(S);C.addEventListener("dispose",I);let it=C.textures,Z=C.isWebGLCubeRenderTarget===!0,Lt=it.length>1;if(Lt||(Y.__webglTexture===void 0&&(Y.__webglTexture=n.createTexture()),Y.__version=S.version,o.memory.textures++),Z){k.__webglFramebuffer=[];for(let ft=0;ft<6;ft++)if(S.mipmaps&&S.mipmaps.length>0){k.__webglFramebuffer[ft]=[];for(let Rt=0;Rt<S.mipmaps.length;Rt++)k.__webglFramebuffer[ft][Rt]=n.createFramebuffer()}else k.__webglFramebuffer[ft]=n.createFramebuffer()}else{if(S.mipmaps&&S.mipmaps.length>0){k.__webglFramebuffer=[];for(let ft=0;ft<S.mipmaps.length;ft++)k.__webglFramebuffer[ft]=n.createFramebuffer()}else k.__webglFramebuffer=n.createFramebuffer();if(Lt)for(let ft=0,Rt=it.length;ft<Rt;ft++){let It=i.get(it[ft]);It.__webglTexture===void 0&&(It.__webglTexture=n.createTexture(),o.memory.textures++)}if(C.samples>0&&ot(C)===!1){k.__webglMultisampledFramebuffer=n.createFramebuffer(),k.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,k.__webglMultisampledFramebuffer);for(let ft=0;ft<it.length;ft++){let Rt=it[ft];k.__webglColorRenderbuffer[ft]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,k.__webglColorRenderbuffer[ft]);let It=r.convert(Rt.format,Rt.colorSpace),at=r.convert(Rt.type),bt=M(Rt.internalFormat,It,at,Rt.colorSpace,C.isXRRenderTarget===!0),Wt=dt(C);n.renderbufferStorageMultisample(n.RENDERBUFFER,Wt,bt,C.width,C.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ft,n.RENDERBUFFER,k.__webglColorRenderbuffer[ft])}n.bindRenderbuffer(n.RENDERBUFFER,null),C.depthBuffer&&(k.__webglDepthRenderbuffer=n.createRenderbuffer(),zt(k.__webglDepthRenderbuffer,C,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(Z){e.bindTexture(n.TEXTURE_CUBE_MAP,Y.__webglTexture),Nt(n.TEXTURE_CUBE_MAP,S);for(let ft=0;ft<6;ft++)if(S.mipmaps&&S.mipmaps.length>0)for(let Rt=0;Rt<S.mipmaps.length;Rt++)wt(k.__webglFramebuffer[ft][Rt],C,S,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ft,Rt);else wt(k.__webglFramebuffer[ft],C,S,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ft,0);m(S)&&p(n.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Lt){for(let ft=0,Rt=it.length;ft<Rt;ft++){let It=it[ft],at=i.get(It),bt=n.TEXTURE_2D;(C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(bt=C.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(bt,at.__webglTexture),Nt(bt,It),wt(k.__webglFramebuffer,C,It,n.COLOR_ATTACHMENT0+ft,bt,0),m(It)&&p(bt)}e.unbindTexture()}else{let ft=n.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(ft=C.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(ft,Y.__webglTexture),Nt(ft,S),S.mipmaps&&S.mipmaps.length>0)for(let Rt=0;Rt<S.mipmaps.length;Rt++)wt(k.__webglFramebuffer[Rt],C,S,n.COLOR_ATTACHMENT0,ft,Rt);else wt(k.__webglFramebuffer,C,S,n.COLOR_ATTACHMENT0,ft,0);m(S)&&p(ft),e.unbindTexture()}C.depthBuffer&&re(C)}function st(C){let S=C.textures;for(let k=0,Y=S.length;k<Y;k++){let it=S[k];if(m(it)){let Z=v(C),Lt=i.get(it).__webglTexture;e.bindTexture(Z,Lt),p(Z),e.unbindTexture()}}}let j=[],K=[];function J(C){if(C.samples>0){if(ot(C)===!1){let S=C.textures,k=C.width,Y=C.height,it=n.COLOR_BUFFER_BIT,Z=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Lt=i.get(C),ft=S.length>1;if(ft)for(let It=0;It<S.length;It++)e.bindFramebuffer(n.FRAMEBUFFER,Lt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+It,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,Lt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+It,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,Lt.__webglMultisampledFramebuffer);let Rt=C.texture.mipmaps;Rt&&Rt.length>0?e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Lt.__webglFramebuffer[0]):e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Lt.__webglFramebuffer);for(let It=0;It<S.length;It++){if(C.resolveDepthBuffer&&(C.depthBuffer&&(it|=n.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&(it|=n.STENCIL_BUFFER_BIT)),ft){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Lt.__webglColorRenderbuffer[It]);let at=i.get(S[It]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,at,0)}n.blitFramebuffer(0,0,k,Y,0,0,k,Y,it,n.NEAREST),c===!0&&(j.length=0,K.length=0,j.push(n.COLOR_ATTACHMENT0+It),C.depthBuffer&&C.resolveDepthBuffer===!1&&(j.push(Z),K.push(Z),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,K)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,j))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),ft)for(let It=0;It<S.length;It++){e.bindFramebuffer(n.FRAMEBUFFER,Lt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+It,n.RENDERBUFFER,Lt.__webglColorRenderbuffer[It]);let at=i.get(S[It]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,Lt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+It,n.TEXTURE_2D,at,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Lt.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.resolveDepthBuffer===!1&&c){let S=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[S])}}}function dt(C){return Math.min(s.maxSamples,C.samples)}function ot(C){let S=i.get(C);return C.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&S.__useRenderToTexture!==!1}function pt(C){let S=o.render.frame;h.get(C)!==S&&(h.set(C,S),C.update())}function Jt(C,S){let k=C.colorSpace,Y=C.format,it=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||k!==Mr&&k!==ys&&(fe.getTransfer(k)===Se?(Y!==di||it!==Ri)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",k)),S}function $t(C){return typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement?(l.width=C.naturalWidth||C.width,l.height=C.naturalHeight||C.height):typeof VideoFrame<"u"&&C instanceof VideoFrame?(l.width=C.displayWidth,l.height=C.displayHeight):(l.width=C.width,l.height=C.height),l}this.allocateTextureUnit=V,this.resetTextureUnits=N,this.setTexture2D=q,this.setTexture2DArray=W,this.setTexture3D=nt,this.setTextureCube=O,this.rebindTextures=Fe,this.setupRenderTarget=L,this.updateRenderTargetMipmap=st,this.updateMultisampleRenderTarget=J,this.setupDepthRenderbuffer=re,this.setupFrameBufferTexture=wt,this.useMultisampledRTT=ot}function x2(n,t){function e(i,s=ys){let r,o=fe.getTransfer(s);if(i===Ri)return n.UNSIGNED_BYTE;if(i===zh)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Bh)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Gd)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Hd)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===kd)return n.BYTE;if(i===Vd)return n.SHORT;if(i===Go)return n.UNSIGNED_SHORT;if(i===Fh)return n.INT;if(i===Zs)return n.UNSIGNED_INT;if(i===Ii)return n.FLOAT;if(i===Ho)return n.HALF_FLOAT;if(i===Wd)return n.ALPHA;if(i===Xd)return n.RGB;if(i===di)return n.RGBA;if(i===Eo)return n.DEPTH_COMPONENT;if(i===Xo)return n.DEPTH_STENCIL;if(i===Oh)return n.RED;if(i===kh)return n.RED_INTEGER;if(i===qd)return n.RG;if(i===Vh)return n.RG_INTEGER;if(i===Gh)return n.RGBA_INTEGER;if(i===Cl||i===Rl||i===Il||i===Pl)if(o===Se)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===Cl)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Rl)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Il)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Pl)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===Cl)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Rl)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Il)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Pl)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Hh||i===Wh||i===Xh||i===qh)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===Hh)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Wh)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Xh)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===qh)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Yh||i===Zh||i===$h)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===Yh||i===Zh)return o===Se?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===$h)return o===Se?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===Jh||i===Qh||i===Kh||i===jh||i===tu||i===eu||i===nu||i===iu||i===su||i===ru||i===ou||i===au||i===lu||i===cu)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===Jh)return o===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Qh)return o===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Kh)return o===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===jh)return o===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===tu)return o===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===eu)return o===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===nu)return o===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===iu)return o===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===su)return o===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===ru)return o===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===ou)return o===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===au)return o===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===lu)return o===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===cu)return o===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===hu||i===uu||i===fu)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===hu)return o===Se?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===uu)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===fu)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===du||i===pu||i===mu||i===gu)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===du)return r.COMPRESSED_RED_RGTC1_EXT;if(i===pu)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===mu)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===gu)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Wo?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}var y2=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,_2=`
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

}`,gp=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let i=new ll(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new Xn({vertexShader:y2,fragmentShader:_2,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Tt(new Nn(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},xp=class extends ds{constructor(t,e){super();let i=this,s=null,r=1,o=null,a="local-floor",c=1,l=null,h=null,u=null,f=null,d=null,x=null,y=typeof XRWebGLBinding<"u",m=new gp,p={},v=e.getContextAttributes(),M=null,_=null,T=[],E=[],I=new et,R=null,w=new bn;w.viewport=new He;let b=new bn;b.viewport=new He;let P=[w,b],N=new Th,V=null,G=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function($){let rt=T[$];return rt===void 0&&(rt=new Lo,T[$]=rt),rt.getTargetRaySpace()},this.getControllerGrip=function($){let rt=T[$];return rt===void 0&&(rt=new Lo,T[$]=rt),rt.getGripSpace()},this.getHand=function($){let rt=T[$];return rt===void 0&&(rt=new Lo,T[$]=rt),rt.getHandSpace()};function q($){let rt=E.indexOf($.inputSource);if(rt===-1)return;let wt=T[rt];wt!==void 0&&(wt.update($.inputSource,$.frame,l||o),wt.dispatchEvent({type:$.type,data:$.inputSource}))}function W(){s.removeEventListener("select",q),s.removeEventListener("selectstart",q),s.removeEventListener("selectend",q),s.removeEventListener("squeeze",q),s.removeEventListener("squeezestart",q),s.removeEventListener("squeezeend",q),s.removeEventListener("end",W),s.removeEventListener("inputsourceschange",nt);for(let $=0;$<T.length;$++){let rt=E[$];rt!==null&&(E[$]=null,T[$].disconnect(rt))}V=null,G=null,m.reset();for(let $ in p)delete p[$];t.setRenderTarget(M),d=null,f=null,u=null,s=null,_=null,ue.stop(),i.isPresenting=!1,t.setPixelRatio(R),t.setSize(I.width,I.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function($){r=$,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function($){a=$,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function($){l=$},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return u===null&&y&&(u=new XRWebGLBinding(s,e)),u},this.getFrame=function(){return x},this.getSession=function(){return s},this.setSession=async function($){if(s=$,s!==null){if(M=t.getRenderTarget(),s.addEventListener("select",q),s.addEventListener("selectstart",q),s.addEventListener("selectend",q),s.addEventListener("squeeze",q),s.addEventListener("squeezestart",q),s.addEventListener("squeezeend",q),s.addEventListener("end",W),s.addEventListener("inputsourceschange",nt),v.xrCompatible!==!0&&await e.makeXRCompatible(),R=t.getPixelRatio(),t.getSize(I),y&&"createProjectionLayer"in XRWebGLBinding.prototype){let wt=null,zt=null,Ct=null;v.depth&&(Ct=v.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,wt=v.stencil?Xo:Eo,zt=v.stencil?Wo:Zs);let re={colorFormat:e.RGBA8,depthFormat:Ct,scaleFactor:r};u=this.getBinding(),f=u.createProjectionLayer(re),s.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),_=new Vi(f.textureWidth,f.textureHeight,{format:di,type:Ri,depthTexture:new al(f.textureWidth,f.textureHeight,zt,void 0,void 0,void 0,void 0,void 0,void 0,wt),stencilBuffer:v.stencil,colorSpace:t.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}else{let wt={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,e,wt),s.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),_=new Vi(d.framebufferWidth,d.framebufferHeight,{format:di,type:Ri,colorSpace:t.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await s.requestReferenceSpace(a),ue.setContext(s),ue.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function nt($){for(let rt=0;rt<$.removed.length;rt++){let wt=$.removed[rt],zt=E.indexOf(wt);zt>=0&&(E[zt]=null,T[zt].disconnect(wt))}for(let rt=0;rt<$.added.length;rt++){let wt=$.added[rt],zt=E.indexOf(wt);if(zt===-1){for(let re=0;re<T.length;re++)if(re>=E.length){E.push(wt),zt=re;break}else if(E[re]===null){E[re]=wt,zt=re;break}if(zt===-1)break}let Ct=T[zt];Ct&&Ct.connect(wt)}}let O=new D,ut=new D;function xt($,rt,wt){O.setFromMatrixPosition(rt.matrixWorld),ut.setFromMatrixPosition(wt.matrixWorld);let zt=O.distanceTo(ut),Ct=rt.projectionMatrix.elements,re=wt.projectionMatrix.elements,Fe=Ct[14]/(Ct[10]-1),L=Ct[14]/(Ct[10]+1),st=(Ct[9]+1)/Ct[5],j=(Ct[9]-1)/Ct[5],K=(Ct[8]-1)/Ct[0],J=(re[8]+1)/re[0],dt=Fe*K,ot=Fe*J,pt=zt/(-K+J),Jt=pt*-K;if(rt.matrixWorld.decompose($.position,$.quaternion,$.scale),$.translateX(Jt),$.translateZ(pt),$.matrixWorld.compose($.position,$.quaternion,$.scale),$.matrixWorldInverse.copy($.matrixWorld).invert(),Ct[10]===-1)$.projectionMatrix.copy(rt.projectionMatrix),$.projectionMatrixInverse.copy(rt.projectionMatrixInverse);else{let $t=Fe+pt,C=L+pt,S=dt-Jt,k=ot+(zt-Jt),Y=st*L/C*$t,it=j*L/C*$t;$.projectionMatrix.makePerspective(S,k,Y,it,$t,C),$.projectionMatrixInverse.copy($.projectionMatrix).invert()}}function _t($,rt){rt===null?$.matrixWorld.copy($.matrix):$.matrixWorld.multiplyMatrices(rt.matrixWorld,$.matrix),$.matrixWorldInverse.copy($.matrixWorld).invert()}this.updateCamera=function($){if(s===null)return;let rt=$.near,wt=$.far;m.texture!==null&&(m.depthNear>0&&(rt=m.depthNear),m.depthFar>0&&(wt=m.depthFar)),N.near=b.near=w.near=rt,N.far=b.far=w.far=wt,(V!==N.near||G!==N.far)&&(s.updateRenderState({depthNear:N.near,depthFar:N.far}),V=N.near,G=N.far),N.layers.mask=$.layers.mask|6,w.layers.mask=N.layers.mask&3,b.layers.mask=N.layers.mask&5;let zt=$.parent,Ct=N.cameras;_t(N,zt);for(let re=0;re<Ct.length;re++)_t(Ct[re],zt);Ct.length===2?xt(N,w,b):N.projectionMatrix.copy(w.projectionMatrix),Nt($,N,zt)};function Nt($,rt,wt){wt===null?$.matrix.copy(rt.matrixWorld):($.matrix.copy(wt.matrixWorld),$.matrix.invert(),$.matrix.multiply(rt.matrixWorld)),$.matrix.decompose($.position,$.quaternion,$.scale),$.updateMatrixWorld(!0),$.projectionMatrix.copy(rt.projectionMatrix),$.projectionMatrixInverse.copy(rt.projectionMatrixInverse),$.isPerspectiveCamera&&($.fov=Ao*2*Math.atan(1/$.projectionMatrix.elements[5]),$.zoom=1)}this.getCamera=function(){return N},this.getFoveation=function(){if(!(f===null&&d===null))return c},this.setFoveation=function($){c=$,f!==null&&(f.fixedFoveation=$),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=$)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(N)},this.getCameraTexture=function($){return p[$]};let jt=null;function Me($,rt){if(h=rt.getViewerPose(l||o),x=rt,h!==null){let wt=h.views;d!==null&&(t.setRenderTargetFramebuffer(_,d.framebuffer),t.setRenderTarget(_));let zt=!1;wt.length!==N.cameras.length&&(N.cameras.length=0,zt=!0);for(let L=0;L<wt.length;L++){let st=wt[L],j=null;if(d!==null)j=d.getViewport(st);else{let J=u.getViewSubImage(f,st);j=J.viewport,L===0&&(t.setRenderTargetTextures(_,J.colorTexture,J.depthStencilTexture),t.setRenderTarget(_))}let K=P[L];K===void 0&&(K=new bn,K.layers.enable(L),K.viewport=new He,P[L]=K),K.matrix.fromArray(st.transform.matrix),K.matrix.decompose(K.position,K.quaternion,K.scale),K.projectionMatrix.fromArray(st.projectionMatrix),K.projectionMatrixInverse.copy(K.projectionMatrix).invert(),K.viewport.set(j.x,j.y,j.width,j.height),L===0&&(N.matrix.copy(K.matrix),N.matrix.decompose(N.position,N.quaternion,N.scale)),zt===!0&&N.cameras.push(K)}let Ct=s.enabledFeatures;if(Ct&&Ct.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&y){u=i.getBinding();let L=u.getDepthInformation(wt[0]);L&&L.isValid&&L.texture&&m.init(L,s.renderState)}if(Ct&&Ct.includes("camera-access")&&y){t.state.unbindTexture(),u=i.getBinding();for(let L=0;L<wt.length;L++){let st=wt[L].camera;if(st){let j=p[st];j||(j=new ll,p[st]=j);let K=u.getCameraImage(st);j.sourceTexture=K}}}}for(let wt=0;wt<T.length;wt++){let zt=E[wt],Ct=T[wt];zt!==null&&Ct!==void 0&&Ct.update(zt,rt,l||o)}jt&&jt($,rt),rt.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:rt}),x=null}let ue=new mx;ue.setAnimationLoop(Me),this.setAnimationLoop=function($){jt=$},this.dispose=function(){}}},Rr=new ii,v2=new _e;function M2(n,t){function e(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function i(m,p){p.color.getRGB(m.fogColor.value,jd(n)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function s(m,p,v,M,_){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(m,p):p.isMeshToonMaterial?(r(m,p),u(m,p)):p.isMeshPhongMaterial?(r(m,p),h(m,p)):p.isMeshStandardMaterial?(r(m,p),f(m,p),p.isMeshPhysicalMaterial&&d(m,p,_)):p.isMeshMatcapMaterial?(r(m,p),x(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),y(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(o(m,p),p.isLineDashedMaterial&&a(m,p)):p.isPointsMaterial?c(m,p,v,M):p.isSpriteMaterial?l(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,e(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===Fn&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,e(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===Fn&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,e(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,e(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let v=t.get(p),M=v.envMap,_=v.envMapRotation;M&&(m.envMap.value=M,Rr.copy(_),Rr.x*=-1,Rr.y*=-1,Rr.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&(Rr.y*=-1,Rr.z*=-1),m.envMapRotation.value.setFromMatrix4(v2.makeRotationFromEuler(Rr)),m.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,m.aoMapTransform))}function o(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform))}function a(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function c(m,p,v,M){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*v,m.scale.value=M*.5,p.map&&(m.map.value=p.map,e(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function l(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function u(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function f(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function d(m,p,v){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Fn&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=v.texture,m.transmissionSamplerSize.value.set(v.width,v.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,m.specularIntensityMapTransform))}function x(m,p){p.matcap&&(m.matcap.value=p.matcap)}function y(m,p){let v=t.get(p).light;m.referencePosition.value.setFromMatrixPosition(v.matrixWorld),m.nearDistance.value=v.shadow.camera.near,m.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function b2(n,t,e,i){let s={},r={},o=[],a=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function c(v,M){let _=M.program;i.uniformBlockBinding(v,_)}function l(v,M){let _=s[v.id];_===void 0&&(x(v),_=h(v),s[v.id]=_,v.addEventListener("dispose",m));let T=M.program;i.updateUBOMapping(v,T);let E=t.render.frame;r[v.id]!==E&&(f(v),r[v.id]=E)}function h(v){let M=u();v.__bindingPointIndex=M;let _=n.createBuffer(),T=v.__size,E=v.usage;return n.bindBuffer(n.UNIFORM_BUFFER,_),n.bufferData(n.UNIFORM_BUFFER,T,E),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,M,_),_}function u(){for(let v=0;v<a;v++)if(o.indexOf(v)===-1)return o.push(v),v;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(v){let M=s[v.id],_=v.uniforms,T=v.__cache;n.bindBuffer(n.UNIFORM_BUFFER,M);for(let E=0,I=_.length;E<I;E++){let R=Array.isArray(_[E])?_[E]:[_[E]];for(let w=0,b=R.length;w<b;w++){let P=R[w];if(d(P,E,w,T)===!0){let N=P.__offset,V=Array.isArray(P.value)?P.value:[P.value],G=0;for(let q=0;q<V.length;q++){let W=V[q],nt=y(W);typeof W=="number"||typeof W=="boolean"?(P.__data[0]=W,n.bufferSubData(n.UNIFORM_BUFFER,N+G,P.__data)):W.isMatrix3?(P.__data[0]=W.elements[0],P.__data[1]=W.elements[1],P.__data[2]=W.elements[2],P.__data[3]=0,P.__data[4]=W.elements[3],P.__data[5]=W.elements[4],P.__data[6]=W.elements[5],P.__data[7]=0,P.__data[8]=W.elements[6],P.__data[9]=W.elements[7],P.__data[10]=W.elements[8],P.__data[11]=0):(W.toArray(P.__data,G),G+=nt.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,N,P.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function d(v,M,_,T){let E=v.value,I=M+"_"+_;if(T[I]===void 0)return typeof E=="number"||typeof E=="boolean"?T[I]=E:T[I]=E.clone(),!0;{let R=T[I];if(typeof E=="number"||typeof E=="boolean"){if(R!==E)return T[I]=E,!0}else if(R.equals(E)===!1)return R.copy(E),!0}return!1}function x(v){let M=v.uniforms,_=0,T=16;for(let I=0,R=M.length;I<R;I++){let w=Array.isArray(M[I])?M[I]:[M[I]];for(let b=0,P=w.length;b<P;b++){let N=w[b],V=Array.isArray(N.value)?N.value:[N.value];for(let G=0,q=V.length;G<q;G++){let W=V[G],nt=y(W),O=_%T,ut=O%nt.boundary,xt=O+ut;_+=ut,xt!==0&&T-xt<nt.storage&&(_+=T-xt),N.__data=new Float32Array(nt.storage/Float32Array.BYTES_PER_ELEMENT),N.__offset=_,_+=nt.storage}}}let E=_%T;return E>0&&(_+=T-E),v.__size=_,v.__cache={},this}function y(v){let M={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(M.boundary=4,M.storage=4):v.isVector2?(M.boundary=8,M.storage=8):v.isVector3||v.isColor?(M.boundary=16,M.storage=12):v.isVector4?(M.boundary=16,M.storage=16):v.isMatrix3?(M.boundary=48,M.storage=48):v.isMatrix4?(M.boundary=64,M.storage=64):v.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",v),M}function m(v){let M=v.target;M.removeEventListener("dispose",m);let _=o.indexOf(M.__bindingPointIndex);o.splice(_,1),n.deleteBuffer(s[M.id]),delete s[M.id],delete r[M.id]}function p(){for(let v in s)n.deleteBuffer(s[v]);o=[],s={},r={}}return{bind:c,update:l,dispose:p}}var vu=class{constructor(t={}){let{canvas:e=Fg(),context:i=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:f=!1}=t;this.isWebGLRenderer=!0;let d;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=i.getContextAttributes().alpha}else d=o;let x=new Uint32Array(4),y=new Int32Array(4),m=null,p=null,v=[],M=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=xs,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let _=this,T=!1;this._outputColorSpace=Ge;let E=0,I=0,R=null,w=-1,b=null,P=new He,N=new He,V=null,G=new gt(0),q=0,W=e.width,nt=e.height,O=1,ut=null,xt=null,_t=new He(0,0,W,nt),Nt=new He(0,0,W,nt),jt=!1,Me=new Fo,ue=!1,$=!1,rt=new _e,wt=new D,zt=new He,Ct={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},re=!1;function Fe(){return R===null?O:1}let L=i;function st(A,z){return e.getContext(A,z)}try{let A={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"180"}`),e.addEventListener("webglcontextlost",mt,!1),e.addEventListener("webglcontextrestored",Et,!1),e.addEventListener("webglcontextcreationerror",lt,!1),L===null){let z="webgl2";if(L=st(z,A),L===null)throw st(z)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(A){throw console.error("THREE.WebGLRenderer: "+A.message),A}let j,K,J,dt,ot,pt,Jt,$t,C,S,k,Y,it,Z,Lt,ft,Rt,It,at,bt,Wt,Ut,vt,te;function U(){j=new kS(L),j.init(),Ut=new x2(L,j),K=new DS(L,j,t,Ut),J=new m2(L,j),K.reversedDepthBuffer&&f&&J.buffers.depth.setReversed(!0),dt=new HS(L),ot=new n2,pt=new g2(L,j,J,ot,K,Ut,dt),Jt=new NS(_),$t=new OS(_),C=new $v(L),vt=new PS(L,C),S=new VS(L,C,dt,vt),k=new XS(L,S,C,dt),at=new WS(L,K,pt),ft=new US(ot),Y=new e2(_,Jt,$t,j,K,vt,ft),it=new M2(_,ot),Z=new s2,Lt=new h2(j),It=new IS(_,Jt,$t,J,k,d,c),Rt=new d2(_,k,K),te=new b2(L,dt,K,J),bt=new LS(L,j,dt),Wt=new GS(L,j,dt),dt.programs=Y.programs,_.capabilities=K,_.extensions=j,_.properties=ot,_.renderLists=Z,_.shadowMap=Rt,_.state=J,_.info=dt}U();let ht=new xp(_,L);this.xr=ht,this.getContext=function(){return L},this.getContextAttributes=function(){return L.getContextAttributes()},this.forceContextLoss=function(){let A=j.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){let A=j.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return O},this.setPixelRatio=function(A){A!==void 0&&(O=A,this.setSize(W,nt,!1))},this.getSize=function(A){return A.set(W,nt)},this.setSize=function(A,z,H=!0){if(ht.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}W=A,nt=z,e.width=Math.floor(A*O),e.height=Math.floor(z*O),H===!0&&(e.style.width=A+"px",e.style.height=z+"px"),this.setViewport(0,0,A,z)},this.getDrawingBufferSize=function(A){return A.set(W*O,nt*O).floor()},this.setDrawingBufferSize=function(A,z,H){W=A,nt=z,O=H,e.width=Math.floor(A*H),e.height=Math.floor(z*H),this.setViewport(0,0,A,z)},this.getCurrentViewport=function(A){return A.copy(P)},this.getViewport=function(A){return A.copy(_t)},this.setViewport=function(A,z,H,X){A.isVector4?_t.set(A.x,A.y,A.z,A.w):_t.set(A,z,H,X),J.viewport(P.copy(_t).multiplyScalar(O).round())},this.getScissor=function(A){return A.copy(Nt)},this.setScissor=function(A,z,H,X){A.isVector4?Nt.set(A.x,A.y,A.z,A.w):Nt.set(A,z,H,X),J.scissor(N.copy(Nt).multiplyScalar(O).round())},this.getScissorTest=function(){return jt},this.setScissorTest=function(A){J.setScissorTest(jt=A)},this.setOpaqueSort=function(A){ut=A},this.setTransparentSort=function(A){xt=A},this.getClearColor=function(A){return A.copy(It.getClearColor())},this.setClearColor=function(){It.setClearColor(...arguments)},this.getClearAlpha=function(){return It.getClearAlpha()},this.setClearAlpha=function(){It.setClearAlpha(...arguments)},this.clear=function(A=!0,z=!0,H=!0){let X=0;if(A){let B=!1;if(R!==null){let ct=R.texture.format;B=ct===Gh||ct===Vh||ct===kh}if(B){let ct=R.texture.type,Mt=ct===Ri||ct===Zs||ct===Go||ct===Wo||ct===zh||ct===Bh,At=It.getClearColor(),St=It.getClearAlpha(),Ht=At.r,Xt=At.g,Bt=At.b;Mt?(x[0]=Ht,x[1]=Xt,x[2]=Bt,x[3]=St,L.clearBufferuiv(L.COLOR,0,x)):(y[0]=Ht,y[1]=Xt,y[2]=Bt,y[3]=St,L.clearBufferiv(L.COLOR,0,y))}else X|=L.COLOR_BUFFER_BIT}z&&(X|=L.DEPTH_BUFFER_BIT),H&&(X|=L.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),L.clear(X)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",mt,!1),e.removeEventListener("webglcontextrestored",Et,!1),e.removeEventListener("webglcontextcreationerror",lt,!1),It.dispose(),Z.dispose(),Lt.dispose(),ot.dispose(),Jt.dispose(),$t.dispose(),k.dispose(),vt.dispose(),te.dispose(),Y.dispose(),ht.dispose(),ht.removeEventListener("sessionstart",Oi),ht.removeEventListener("sessionend",f0),fr.stop()};function mt(A){A.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),T=!0}function Et(){console.log("THREE.WebGLRenderer: Context Restored."),T=!1;let A=dt.autoReset,z=Rt.enabled,H=Rt.autoUpdate,X=Rt.needsUpdate,B=Rt.type;U(),dt.autoReset=A,Rt.enabled=z,Rt.autoUpdate=H,Rt.needsUpdate=X,Rt.type=B}function lt(A){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function tt(A){let z=A.target;z.removeEventListener("dispose",tt),Pt(z)}function Pt(A){Qt(A),ot.remove(A)}function Qt(A){let z=ot.get(A).programs;z!==void 0&&(z.forEach(function(H){Y.releaseProgram(H)}),A.isShaderMaterial&&Y.releaseShaderCache(A))}this.renderBufferDirect=function(A,z,H,X,B,ct){z===null&&(z=Ct);let Mt=B.isMesh&&B.matrixWorld.determinant()<0,At=y_(A,z,H,X,B);J.setMaterial(X,Mt);let St=H.index,Ht=1;if(X.wireframe===!0){if(St=S.getWireframeAttribute(H),St===void 0)return;Ht=2}let Xt=H.drawRange,Bt=H.attributes.position,oe=Xt.start*Ht,we=(Xt.start+Xt.count)*Ht;ct!==null&&(oe=Math.max(oe,ct.start*Ht),we=Math.min(we,(ct.start+ct.count)*Ht)),St!==null?(oe=Math.max(oe,0),we=Math.min(we,St.count)):Bt!=null&&(oe=Math.max(oe,0),we=Math.min(we,Bt.count));let Qe=we-oe;if(Qe<0||Qe===1/0)return;vt.setup(B,X,At,H,St);let ke,Ie=bt;if(St!==null&&(ke=C.get(St),Ie=Wt,Ie.setIndex(ke)),B.isMesh)X.wireframe===!0?(J.setLineWidth(X.wireframeLinewidth*Fe()),Ie.setMode(L.LINES)):Ie.setMode(L.TRIANGLES);else if(B.isLine){let kt=X.linewidth;kt===void 0&&(kt=1),J.setLineWidth(kt*Fe()),B.isLineSegments?Ie.setMode(L.LINES):B.isLineLoop?Ie.setMode(L.LINE_LOOP):Ie.setMode(L.LINE_STRIP)}else B.isPoints?Ie.setMode(L.POINTS):B.isSprite&&Ie.setMode(L.TRIANGLES);if(B.isBatchedMesh)if(B._multiDrawInstances!==null)Co("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),Ie.renderMultiDrawInstances(B._multiDrawStarts,B._multiDrawCounts,B._multiDrawCount,B._multiDrawInstances);else if(j.get("WEBGL_multi_draw"))Ie.renderMultiDraw(B._multiDrawStarts,B._multiDrawCounts,B._multiDrawCount);else{let kt=B._multiDrawStarts,Ye=B._multiDrawCounts,pe=B._multiDrawCount,jn=St?C.get(St).bytesPerElement:1,oo=ot.get(X).currentProgram.getUniforms();for(let ti=0;ti<pe;ti++)oo.setValue(L,"_gl_DrawID",ti),Ie.render(kt[ti]/jn,Ye[ti])}else if(B.isInstancedMesh)Ie.renderInstances(oe,Qe,B.count);else if(H.isInstancedBufferGeometry){let kt=H._maxInstanceCount!==void 0?H._maxInstanceCount:1/0,Ye=Math.min(H.instanceCount,kt);Ie.renderInstances(oe,Qe,Ye)}else Ie.render(oe,Qe)};function ze(A,z,H){A.transparent===!0&&A.side===Ee&&A.forceSinglePass===!1?(A.side=Fn,A.needsUpdate=!0,Mc(A,z,H),A.side=fs,A.needsUpdate=!0,Mc(A,z,H),A.side=Ee):Mc(A,z,H)}this.compile=function(A,z,H=null){H===null&&(H=A),p=Lt.get(H),p.init(z),M.push(p),H.traverseVisible(function(B){B.isLight&&B.layers.test(z.layers)&&(p.pushLight(B),B.castShadow&&p.pushShadow(B))}),A!==H&&A.traverseVisible(function(B){B.isLight&&B.layers.test(z.layers)&&(p.pushLight(B),B.castShadow&&p.pushShadow(B))}),p.setupLights();let X=new Set;return A.traverse(function(B){if(!(B.isMesh||B.isPoints||B.isLine||B.isSprite))return;let ct=B.material;if(ct)if(Array.isArray(ct))for(let Mt=0;Mt<ct.length;Mt++){let At=ct[Mt];ze(At,H,B),X.add(At)}else ze(ct,H,B),X.add(ct)}),p=M.pop(),X},this.compileAsync=function(A,z,H=null){let X=this.compile(A,z,H);return new Promise(B=>{function ct(){if(X.forEach(function(Mt){ot.get(Mt).currentProgram.isReady()&&X.delete(Mt)}),X.size===0){B(A);return}setTimeout(ct,10)}j.get("KHR_parallel_shader_compile")!==null?ct():setTimeout(ct,10)})};let ye=null;function ss(A){ye&&ye(A)}function Oi(){fr.stop()}function f0(){fr.start()}let fr=new mx;fr.setAnimationLoop(ss),typeof self<"u"&&fr.setContext(self),this.setAnimationLoop=function(A){ye=A,ht.setAnimationLoop(A),A===null?fr.stop():fr.start()},ht.addEventListener("sessionstart",Oi),ht.addEventListener("sessionend",f0),this.render=function(A,z){if(z!==void 0&&z.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(T===!0)return;if(A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),z.parent===null&&z.matrixWorldAutoUpdate===!0&&z.updateMatrixWorld(),ht.enabled===!0&&ht.isPresenting===!0&&(ht.cameraAutoUpdate===!0&&ht.updateCamera(z),z=ht.getCamera()),A.isScene===!0&&A.onBeforeRender(_,A,z,R),p=Lt.get(A,M.length),p.init(z),M.push(p),rt.multiplyMatrices(z.projectionMatrix,z.matrixWorldInverse),Me.setFromProjectionMatrix(rt,bi,z.reversedDepth),$=this.localClippingEnabled,ue=ft.init(this.clippingPlanes,$),m=Z.get(A,v.length),m.init(),v.push(m),ht.enabled===!0&&ht.isPresenting===!0){let ct=_.xr.getDepthSensingMesh();ct!==null&&Yf(ct,z,-1/0,_.sortObjects)}Yf(A,z,0,_.sortObjects),m.finish(),_.sortObjects===!0&&m.sort(ut,xt),re=ht.enabled===!1||ht.isPresenting===!1||ht.hasDepthSensing()===!1,re&&It.addToRenderList(m,A),this.info.render.frame++,ue===!0&&ft.beginShadows();let H=p.state.shadowsArray;Rt.render(H,A,z),ue===!0&&ft.endShadows(),this.info.autoReset===!0&&this.info.reset();let X=m.opaque,B=m.transmissive;if(p.setupLights(),z.isArrayCamera){let ct=z.cameras;if(B.length>0)for(let Mt=0,At=ct.length;Mt<At;Mt++){let St=ct[Mt];p0(X,B,A,St)}re&&It.render(A);for(let Mt=0,At=ct.length;Mt<At;Mt++){let St=ct[Mt];d0(m,A,St,St.viewport)}}else B.length>0&&p0(X,B,A,z),re&&It.render(A),d0(m,A,z);R!==null&&I===0&&(pt.updateMultisampleRenderTarget(R),pt.updateRenderTargetMipmap(R)),A.isScene===!0&&A.onAfterRender(_,A,z),vt.resetDefaultState(),w=-1,b=null,M.pop(),M.length>0?(p=M[M.length-1],ue===!0&&ft.setGlobalState(_.clippingPlanes,p.state.camera)):p=null,v.pop(),v.length>0?m=v[v.length-1]:m=null};function Yf(A,z,H,X){if(A.visible===!1)return;if(A.layers.test(z.layers)){if(A.isGroup)H=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update(z);else if(A.isLight)p.pushLight(A),A.castShadow&&p.pushShadow(A);else if(A.isSprite){if(!A.frustumCulled||Me.intersectsSprite(A)){X&&zt.setFromMatrixPosition(A.matrixWorld).applyMatrix4(rt);let Mt=k.update(A),At=A.material;At.visible&&m.push(A,Mt,At,H,zt.z,null)}}else if((A.isMesh||A.isLine||A.isPoints)&&(!A.frustumCulled||Me.intersectsObject(A))){let Mt=k.update(A),At=A.material;if(X&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),zt.copy(A.boundingSphere.center)):(Mt.boundingSphere===null&&Mt.computeBoundingSphere(),zt.copy(Mt.boundingSphere.center)),zt.applyMatrix4(A.matrixWorld).applyMatrix4(rt)),Array.isArray(At)){let St=Mt.groups;for(let Ht=0,Xt=St.length;Ht<Xt;Ht++){let Bt=St[Ht],oe=At[Bt.materialIndex];oe&&oe.visible&&m.push(A,Mt,oe,H,zt.z,Bt)}}else At.visible&&m.push(A,Mt,At,H,zt.z,null)}}let ct=A.children;for(let Mt=0,At=ct.length;Mt<At;Mt++)Yf(ct[Mt],z,H,X)}function d0(A,z,H,X){let B=A.opaque,ct=A.transmissive,Mt=A.transparent;p.setupLightsView(H),ue===!0&&ft.setGlobalState(_.clippingPlanes,H),X&&J.viewport(P.copy(X)),B.length>0&&vc(B,z,H),ct.length>0&&vc(ct,z,H),Mt.length>0&&vc(Mt,z,H),J.buffers.depth.setTest(!0),J.buffers.depth.setMask(!0),J.buffers.color.setMask(!0),J.setPolygonOffset(!1)}function p0(A,z,H,X){if((H.isScene===!0?H.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[X.id]===void 0&&(p.state.transmissionRenderTarget[X.id]=new Vi(1,1,{generateMipmaps:!0,type:j.has("EXT_color_buffer_half_float")||j.has("EXT_color_buffer_float")?Ho:Ri,minFilter:qi,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:fe.workingColorSpace}));let ct=p.state.transmissionRenderTarget[X.id],Mt=X.viewport||P;ct.setSize(Mt.z*_.transmissionResolutionScale,Mt.w*_.transmissionResolutionScale);let At=_.getRenderTarget(),St=_.getActiveCubeFace(),Ht=_.getActiveMipmapLevel();_.setRenderTarget(ct),_.getClearColor(G),q=_.getClearAlpha(),q<1&&_.setClearColor(16777215,.5),_.clear(),re&&It.render(H);let Xt=_.toneMapping;_.toneMapping=xs;let Bt=X.viewport;if(X.viewport!==void 0&&(X.viewport=void 0),p.setupLightsView(X),ue===!0&&ft.setGlobalState(_.clippingPlanes,X),vc(A,H,X),pt.updateMultisampleRenderTarget(ct),pt.updateRenderTargetMipmap(ct),j.has("WEBGL_multisampled_render_to_texture")===!1){let oe=!1;for(let we=0,Qe=z.length;we<Qe;we++){let ke=z[we],Ie=ke.object,kt=ke.geometry,Ye=ke.material,pe=ke.group;if(Ye.side===Ee&&Ie.layers.test(X.layers)){let jn=Ye.side;Ye.side=Fn,Ye.needsUpdate=!0,m0(Ie,H,X,kt,Ye,pe),Ye.side=jn,Ye.needsUpdate=!0,oe=!0}}oe===!0&&(pt.updateMultisampleRenderTarget(ct),pt.updateRenderTargetMipmap(ct))}_.setRenderTarget(At,St,Ht),_.setClearColor(G,q),Bt!==void 0&&(X.viewport=Bt),_.toneMapping=Xt}function vc(A,z,H){let X=z.isScene===!0?z.overrideMaterial:null;for(let B=0,ct=A.length;B<ct;B++){let Mt=A[B],At=Mt.object,St=Mt.geometry,Ht=Mt.group,Xt=Mt.material;Xt.allowOverride===!0&&X!==null&&(Xt=X),At.layers.test(H.layers)&&m0(At,z,H,St,Xt,Ht)}}function m0(A,z,H,X,B,ct){A.onBeforeRender(_,z,H,X,B,ct),A.modelViewMatrix.multiplyMatrices(H.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),B.onBeforeRender(_,z,H,X,A,ct),B.transparent===!0&&B.side===Ee&&B.forceSinglePass===!1?(B.side=Fn,B.needsUpdate=!0,_.renderBufferDirect(H,z,X,B,A,ct),B.side=fs,B.needsUpdate=!0,_.renderBufferDirect(H,z,X,B,A,ct),B.side=Ee):_.renderBufferDirect(H,z,X,B,A,ct),A.onAfterRender(_,z,H,X,B,ct)}function Mc(A,z,H){z.isScene!==!0&&(z=Ct);let X=ot.get(A),B=p.state.lights,ct=p.state.shadowsArray,Mt=B.state.version,At=Y.getParameters(A,B.state,ct,z,H),St=Y.getProgramCacheKey(At),Ht=X.programs;X.environment=A.isMeshStandardMaterial?z.environment:null,X.fog=z.fog,X.envMap=(A.isMeshStandardMaterial?$t:Jt).get(A.envMap||X.environment),X.envMapRotation=X.environment!==null&&A.envMap===null?z.environmentRotation:A.envMapRotation,Ht===void 0&&(A.addEventListener("dispose",tt),Ht=new Map,X.programs=Ht);let Xt=Ht.get(St);if(Xt!==void 0){if(X.currentProgram===Xt&&X.lightsStateVersion===Mt)return x0(A,At),Xt}else At.uniforms=Y.getUniforms(A),A.onBeforeCompile(At,_),Xt=Y.acquireProgram(At,St),Ht.set(St,Xt),X.uniforms=At.uniforms;let Bt=X.uniforms;return(!A.isShaderMaterial&&!A.isRawShaderMaterial||A.clipping===!0)&&(Bt.clippingPlanes=ft.uniform),x0(A,At),X.needsLights=v_(A),X.lightsStateVersion=Mt,X.needsLights&&(Bt.ambientLightColor.value=B.state.ambient,Bt.lightProbe.value=B.state.probe,Bt.directionalLights.value=B.state.directional,Bt.directionalLightShadows.value=B.state.directionalShadow,Bt.spotLights.value=B.state.spot,Bt.spotLightShadows.value=B.state.spotShadow,Bt.rectAreaLights.value=B.state.rectArea,Bt.ltc_1.value=B.state.rectAreaLTC1,Bt.ltc_2.value=B.state.rectAreaLTC2,Bt.pointLights.value=B.state.point,Bt.pointLightShadows.value=B.state.pointShadow,Bt.hemisphereLights.value=B.state.hemi,Bt.directionalShadowMap.value=B.state.directionalShadowMap,Bt.directionalShadowMatrix.value=B.state.directionalShadowMatrix,Bt.spotShadowMap.value=B.state.spotShadowMap,Bt.spotLightMatrix.value=B.state.spotLightMatrix,Bt.spotLightMap.value=B.state.spotLightMap,Bt.pointShadowMap.value=B.state.pointShadowMap,Bt.pointShadowMatrix.value=B.state.pointShadowMatrix),X.currentProgram=Xt,X.uniformsList=null,Xt}function g0(A){if(A.uniformsList===null){let z=A.currentProgram.getUniforms();A.uniformsList=$o.seqWithValue(z.seq,A.uniforms)}return A.uniformsList}function x0(A,z){let H=ot.get(A);H.outputColorSpace=z.outputColorSpace,H.batching=z.batching,H.batchingColor=z.batchingColor,H.instancing=z.instancing,H.instancingColor=z.instancingColor,H.instancingMorph=z.instancingMorph,H.skinning=z.skinning,H.morphTargets=z.morphTargets,H.morphNormals=z.morphNormals,H.morphColors=z.morphColors,H.morphTargetsCount=z.morphTargetsCount,H.numClippingPlanes=z.numClippingPlanes,H.numIntersection=z.numClipIntersection,H.vertexAlphas=z.vertexAlphas,H.vertexTangents=z.vertexTangents,H.toneMapping=z.toneMapping}function y_(A,z,H,X,B){z.isScene!==!0&&(z=Ct),pt.resetTextureUnits();let ct=z.fog,Mt=X.isMeshStandardMaterial?z.environment:null,At=R===null?_.outputColorSpace:R.isXRRenderTarget===!0?R.texture.colorSpace:Mr,St=(X.isMeshStandardMaterial?$t:Jt).get(X.envMap||Mt),Ht=X.vertexColors===!0&&!!H.attributes.color&&H.attributes.color.itemSize===4,Xt=!!H.attributes.tangent&&(!!X.normalMap||X.anisotropy>0),Bt=!!H.morphAttributes.position,oe=!!H.morphAttributes.normal,we=!!H.morphAttributes.color,Qe=xs;X.toneMapped&&(R===null||R.isXRRenderTarget===!0)&&(Qe=_.toneMapping);let ke=H.morphAttributes.position||H.morphAttributes.normal||H.morphAttributes.color,Ie=ke!==void 0?ke.length:0,kt=ot.get(X),Ye=p.state.lights;if(ue===!0&&($===!0||A!==b)){let Pn=A===b&&X.id===w;ft.setState(X,A,Pn)}let pe=!1;X.version===kt.__version?(kt.needsLights&&kt.lightsStateVersion!==Ye.state.version||kt.outputColorSpace!==At||B.isBatchedMesh&&kt.batching===!1||!B.isBatchedMesh&&kt.batching===!0||B.isBatchedMesh&&kt.batchingColor===!0&&B.colorTexture===null||B.isBatchedMesh&&kt.batchingColor===!1&&B.colorTexture!==null||B.isInstancedMesh&&kt.instancing===!1||!B.isInstancedMesh&&kt.instancing===!0||B.isSkinnedMesh&&kt.skinning===!1||!B.isSkinnedMesh&&kt.skinning===!0||B.isInstancedMesh&&kt.instancingColor===!0&&B.instanceColor===null||B.isInstancedMesh&&kt.instancingColor===!1&&B.instanceColor!==null||B.isInstancedMesh&&kt.instancingMorph===!0&&B.morphTexture===null||B.isInstancedMesh&&kt.instancingMorph===!1&&B.morphTexture!==null||kt.envMap!==St||X.fog===!0&&kt.fog!==ct||kt.numClippingPlanes!==void 0&&(kt.numClippingPlanes!==ft.numPlanes||kt.numIntersection!==ft.numIntersection)||kt.vertexAlphas!==Ht||kt.vertexTangents!==Xt||kt.morphTargets!==Bt||kt.morphNormals!==oe||kt.morphColors!==we||kt.toneMapping!==Qe||kt.morphTargetsCount!==Ie)&&(pe=!0):(pe=!0,kt.__version=X.version);let jn=kt.currentProgram;pe===!0&&(jn=Mc(X,z,B));let oo=!1,ti=!1,Ua=!1,Ze=jn.getUniforms(),li=kt.uniforms;if(J.useProgram(jn.program)&&(oo=!0,ti=!0,Ua=!0),X.id!==w&&(w=X.id,ti=!0),oo||b!==A){J.buffers.depth.getReversed()&&A.reversedDepth!==!0&&(A._reversedDepth=!0,A.updateProjectionMatrix()),Ze.setValue(L,"projectionMatrix",A.projectionMatrix),Ze.setValue(L,"viewMatrix",A.matrixWorldInverse);let Gn=Ze.map.cameraPosition;Gn!==void 0&&Gn.setValue(L,wt.setFromMatrixPosition(A.matrixWorld)),K.logarithmicDepthBuffer&&Ze.setValue(L,"logDepthBufFC",2/(Math.log(A.far+1)/Math.LN2)),(X.isMeshPhongMaterial||X.isMeshToonMaterial||X.isMeshLambertMaterial||X.isMeshBasicMaterial||X.isMeshStandardMaterial||X.isShaderMaterial)&&Ze.setValue(L,"isOrthographic",A.isOrthographicCamera===!0),b!==A&&(b=A,ti=!0,Ua=!0)}if(B.isSkinnedMesh){Ze.setOptional(L,B,"bindMatrix"),Ze.setOptional(L,B,"bindMatrixInverse");let Pn=B.skeleton;Pn&&(Pn.boneTexture===null&&Pn.computeBoneTexture(),Ze.setValue(L,"boneTexture",Pn.boneTexture,pt))}B.isBatchedMesh&&(Ze.setOptional(L,B,"batchingTexture"),Ze.setValue(L,"batchingTexture",B._matricesTexture,pt),Ze.setOptional(L,B,"batchingIdTexture"),Ze.setValue(L,"batchingIdTexture",B._indirectTexture,pt),Ze.setOptional(L,B,"batchingColorTexture"),B._colorsTexture!==null&&Ze.setValue(L,"batchingColorTexture",B._colorsTexture,pt));let ci=H.morphAttributes;if((ci.position!==void 0||ci.normal!==void 0||ci.color!==void 0)&&at.update(B,H,jn),(ti||kt.receiveShadow!==B.receiveShadow)&&(kt.receiveShadow=B.receiveShadow,Ze.setValue(L,"receiveShadow",B.receiveShadow)),X.isMeshGouraudMaterial&&X.envMap!==null&&(li.envMap.value=St,li.flipEnvMap.value=St.isCubeTexture&&St.isRenderTargetTexture===!1?-1:1),X.isMeshStandardMaterial&&X.envMap===null&&z.environment!==null&&(li.envMapIntensity.value=z.environmentIntensity),ti&&(Ze.setValue(L,"toneMappingExposure",_.toneMappingExposure),kt.needsLights&&__(li,Ua),ct&&X.fog===!0&&it.refreshFogUniforms(li,ct),it.refreshMaterialUniforms(li,X,O,nt,p.state.transmissionRenderTarget[A.id]),$o.upload(L,g0(kt),li,pt)),X.isShaderMaterial&&X.uniformsNeedUpdate===!0&&($o.upload(L,g0(kt),li,pt),X.uniformsNeedUpdate=!1),X.isSpriteMaterial&&Ze.setValue(L,"center",B.center),Ze.setValue(L,"modelViewMatrix",B.modelViewMatrix),Ze.setValue(L,"normalMatrix",B.normalMatrix),Ze.setValue(L,"modelMatrix",B.matrixWorld),X.isShaderMaterial||X.isRawShaderMaterial){let Pn=X.uniformsGroups;for(let Gn=0,Zf=Pn.length;Gn<Zf;Gn++){let dr=Pn[Gn];te.update(dr,jn),te.bind(dr,jn)}}return jn}function __(A,z){A.ambientLightColor.needsUpdate=z,A.lightProbe.needsUpdate=z,A.directionalLights.needsUpdate=z,A.directionalLightShadows.needsUpdate=z,A.pointLights.needsUpdate=z,A.pointLightShadows.needsUpdate=z,A.spotLights.needsUpdate=z,A.spotLightShadows.needsUpdate=z,A.rectAreaLights.needsUpdate=z,A.hemisphereLights.needsUpdate=z}function v_(A){return A.isMeshLambertMaterial||A.isMeshToonMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isShadowMaterial||A.isShaderMaterial&&A.lights===!0}this.getActiveCubeFace=function(){return E},this.getActiveMipmapLevel=function(){return I},this.getRenderTarget=function(){return R},this.setRenderTargetTextures=function(A,z,H){let X=ot.get(A);X.__autoAllocateDepthBuffer=A.resolveDepthBuffer===!1,X.__autoAllocateDepthBuffer===!1&&(X.__useRenderToTexture=!1),ot.get(A.texture).__webglTexture=z,ot.get(A.depthTexture).__webglTexture=X.__autoAllocateDepthBuffer?void 0:H,X.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(A,z){let H=ot.get(A);H.__webglFramebuffer=z,H.__useDefaultFramebuffer=z===void 0};let M_=L.createFramebuffer();this.setRenderTarget=function(A,z=0,H=0){R=A,E=z,I=H;let X=!0,B=null,ct=!1,Mt=!1;if(A){let St=ot.get(A);if(St.__useDefaultFramebuffer!==void 0)J.bindFramebuffer(L.FRAMEBUFFER,null),X=!1;else if(St.__webglFramebuffer===void 0)pt.setupRenderTarget(A);else if(St.__hasExternalTextures)pt.rebindTextures(A,ot.get(A.texture).__webglTexture,ot.get(A.depthTexture).__webglTexture);else if(A.depthBuffer){let Bt=A.depthTexture;if(St.__boundDepthTexture!==Bt){if(Bt!==null&&ot.has(Bt)&&(A.width!==Bt.image.width||A.height!==Bt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");pt.setupDepthRenderbuffer(A)}}let Ht=A.texture;(Ht.isData3DTexture||Ht.isDataArrayTexture||Ht.isCompressedArrayTexture)&&(Mt=!0);let Xt=ot.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(Array.isArray(Xt[z])?B=Xt[z][H]:B=Xt[z],ct=!0):A.samples>0&&pt.useMultisampledRTT(A)===!1?B=ot.get(A).__webglMultisampledFramebuffer:Array.isArray(Xt)?B=Xt[H]:B=Xt,P.copy(A.viewport),N.copy(A.scissor),V=A.scissorTest}else P.copy(_t).multiplyScalar(O).floor(),N.copy(Nt).multiplyScalar(O).floor(),V=jt;if(H!==0&&(B=M_),J.bindFramebuffer(L.FRAMEBUFFER,B)&&X&&J.drawBuffers(A,B),J.viewport(P),J.scissor(N),J.setScissorTest(V),ct){let St=ot.get(A.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_CUBE_MAP_POSITIVE_X+z,St.__webglTexture,H)}else if(Mt){let St=z;for(let Ht=0;Ht<A.textures.length;Ht++){let Xt=ot.get(A.textures[Ht]);L.framebufferTextureLayer(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0+Ht,Xt.__webglTexture,H,St)}}else if(A!==null&&H!==0){let St=ot.get(A.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,St.__webglTexture,H)}w=-1},this.readRenderTargetPixels=function(A,z,H,X,B,ct,Mt,At=0){if(!(A&&A.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let St=ot.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Mt!==void 0&&(St=St[Mt]),St){J.bindFramebuffer(L.FRAMEBUFFER,St);try{let Ht=A.textures[At],Xt=Ht.format,Bt=Ht.type;if(!K.textureFormatReadable(Xt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!K.textureTypeReadable(Bt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}z>=0&&z<=A.width-X&&H>=0&&H<=A.height-B&&(A.textures.length>1&&L.readBuffer(L.COLOR_ATTACHMENT0+At),L.readPixels(z,H,X,B,Ut.convert(Xt),Ut.convert(Bt),ct))}finally{let Ht=R!==null?ot.get(R).__webglFramebuffer:null;J.bindFramebuffer(L.FRAMEBUFFER,Ht)}}},this.readRenderTargetPixelsAsync=async function(A,z,H,X,B,ct,Mt,At=0){if(!(A&&A.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let St=ot.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Mt!==void 0&&(St=St[Mt]),St)if(z>=0&&z<=A.width-X&&H>=0&&H<=A.height-B){J.bindFramebuffer(L.FRAMEBUFFER,St);let Ht=A.textures[At],Xt=Ht.format,Bt=Ht.type;if(!K.textureFormatReadable(Xt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!K.textureTypeReadable(Bt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let oe=L.createBuffer();L.bindBuffer(L.PIXEL_PACK_BUFFER,oe),L.bufferData(L.PIXEL_PACK_BUFFER,ct.byteLength,L.STREAM_READ),A.textures.length>1&&L.readBuffer(L.COLOR_ATTACHMENT0+At),L.readPixels(z,H,X,B,Ut.convert(Xt),Ut.convert(Bt),0);let we=R!==null?ot.get(R).__webglFramebuffer:null;J.bindFramebuffer(L.FRAMEBUFFER,we);let Qe=L.fenceSync(L.SYNC_GPU_COMMANDS_COMPLETE,0);return L.flush(),await zg(L,Qe,4),L.bindBuffer(L.PIXEL_PACK_BUFFER,oe),L.getBufferSubData(L.PIXEL_PACK_BUFFER,0,ct),L.deleteBuffer(oe),L.deleteSync(Qe),ct}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(A,z=null,H=0){let X=Math.pow(2,-H),B=Math.floor(A.image.width*X),ct=Math.floor(A.image.height*X),Mt=z!==null?z.x:0,At=z!==null?z.y:0;pt.setTexture2D(A,0),L.copyTexSubImage2D(L.TEXTURE_2D,H,0,0,Mt,At,B,ct),J.unbindTexture()};let b_=L.createFramebuffer(),S_=L.createFramebuffer();this.copyTextureToTexture=function(A,z,H=null,X=null,B=0,ct=null){ct===null&&(B!==0?(Co("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),ct=B,B=0):ct=0);let Mt,At,St,Ht,Xt,Bt,oe,we,Qe,ke=A.isCompressedTexture?A.mipmaps[ct]:A.image;if(H!==null)Mt=H.max.x-H.min.x,At=H.max.y-H.min.y,St=H.isBox3?H.max.z-H.min.z:1,Ht=H.min.x,Xt=H.min.y,Bt=H.isBox3?H.min.z:0;else{let ci=Math.pow(2,-B);Mt=Math.floor(ke.width*ci),At=Math.floor(ke.height*ci),A.isDataArrayTexture?St=ke.depth:A.isData3DTexture?St=Math.floor(ke.depth*ci):St=1,Ht=0,Xt=0,Bt=0}X!==null?(oe=X.x,we=X.y,Qe=X.z):(oe=0,we=0,Qe=0);let Ie=Ut.convert(z.format),kt=Ut.convert(z.type),Ye;z.isData3DTexture?(pt.setTexture3D(z,0),Ye=L.TEXTURE_3D):z.isDataArrayTexture||z.isCompressedArrayTexture?(pt.setTexture2DArray(z,0),Ye=L.TEXTURE_2D_ARRAY):(pt.setTexture2D(z,0),Ye=L.TEXTURE_2D),L.pixelStorei(L.UNPACK_FLIP_Y_WEBGL,z.flipY),L.pixelStorei(L.UNPACK_PREMULTIPLY_ALPHA_WEBGL,z.premultiplyAlpha),L.pixelStorei(L.UNPACK_ALIGNMENT,z.unpackAlignment);let pe=L.getParameter(L.UNPACK_ROW_LENGTH),jn=L.getParameter(L.UNPACK_IMAGE_HEIGHT),oo=L.getParameter(L.UNPACK_SKIP_PIXELS),ti=L.getParameter(L.UNPACK_SKIP_ROWS),Ua=L.getParameter(L.UNPACK_SKIP_IMAGES);L.pixelStorei(L.UNPACK_ROW_LENGTH,ke.width),L.pixelStorei(L.UNPACK_IMAGE_HEIGHT,ke.height),L.pixelStorei(L.UNPACK_SKIP_PIXELS,Ht),L.pixelStorei(L.UNPACK_SKIP_ROWS,Xt),L.pixelStorei(L.UNPACK_SKIP_IMAGES,Bt);let Ze=A.isDataArrayTexture||A.isData3DTexture,li=z.isDataArrayTexture||z.isData3DTexture;if(A.isDepthTexture){let ci=ot.get(A),Pn=ot.get(z),Gn=ot.get(ci.__renderTarget),Zf=ot.get(Pn.__renderTarget);J.bindFramebuffer(L.READ_FRAMEBUFFER,Gn.__webglFramebuffer),J.bindFramebuffer(L.DRAW_FRAMEBUFFER,Zf.__webglFramebuffer);for(let dr=0;dr<St;dr++)Ze&&(L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,ot.get(A).__webglTexture,B,Bt+dr),L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,ot.get(z).__webglTexture,ct,Qe+dr)),L.blitFramebuffer(Ht,Xt,Mt,At,oe,we,Mt,At,L.DEPTH_BUFFER_BIT,L.NEAREST);J.bindFramebuffer(L.READ_FRAMEBUFFER,null),J.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else if(B!==0||A.isRenderTargetTexture||ot.has(A)){let ci=ot.get(A),Pn=ot.get(z);J.bindFramebuffer(L.READ_FRAMEBUFFER,b_),J.bindFramebuffer(L.DRAW_FRAMEBUFFER,S_);for(let Gn=0;Gn<St;Gn++)Ze?L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,ci.__webglTexture,B,Bt+Gn):L.framebufferTexture2D(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,ci.__webglTexture,B),li?L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,Pn.__webglTexture,ct,Qe+Gn):L.framebufferTexture2D(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,Pn.__webglTexture,ct),B!==0?L.blitFramebuffer(Ht,Xt,Mt,At,oe,we,Mt,At,L.COLOR_BUFFER_BIT,L.NEAREST):li?L.copyTexSubImage3D(Ye,ct,oe,we,Qe+Gn,Ht,Xt,Mt,At):L.copyTexSubImage2D(Ye,ct,oe,we,Ht,Xt,Mt,At);J.bindFramebuffer(L.READ_FRAMEBUFFER,null),J.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else li?A.isDataTexture||A.isData3DTexture?L.texSubImage3D(Ye,ct,oe,we,Qe,Mt,At,St,Ie,kt,ke.data):z.isCompressedArrayTexture?L.compressedTexSubImage3D(Ye,ct,oe,we,Qe,Mt,At,St,Ie,ke.data):L.texSubImage3D(Ye,ct,oe,we,Qe,Mt,At,St,Ie,kt,ke):A.isDataTexture?L.texSubImage2D(L.TEXTURE_2D,ct,oe,we,Mt,At,Ie,kt,ke.data):A.isCompressedTexture?L.compressedTexSubImage2D(L.TEXTURE_2D,ct,oe,we,ke.width,ke.height,Ie,ke.data):L.texSubImage2D(L.TEXTURE_2D,ct,oe,we,Mt,At,Ie,kt,ke);L.pixelStorei(L.UNPACK_ROW_LENGTH,pe),L.pixelStorei(L.UNPACK_IMAGE_HEIGHT,jn),L.pixelStorei(L.UNPACK_SKIP_PIXELS,oo),L.pixelStorei(L.UNPACK_SKIP_ROWS,ti),L.pixelStorei(L.UNPACK_SKIP_IMAGES,Ua),ct===0&&z.generateMipmaps&&L.generateMipmap(Ye),J.unbindTexture()},this.initRenderTarget=function(A){ot.get(A).__webglFramebuffer===void 0&&pt.setupRenderTarget(A)},this.initTexture=function(A){A.isCubeTexture?pt.setTextureCube(A,0):A.isData3DTexture?pt.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?pt.setTexture2DArray(A,0):pt.setTexture2D(A,0),J.unbindTexture()},this.resetState=function(){E=0,I=0,R=null,J.reset(),vt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return bi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=fe._getDrawingBufferColorSpace(t),e.unpackColorSpace=fe._getUnpackColorSpace()}};var wn=["#e8413c","#2f7df0","#f2b61f","#1fb574","#b25be8","#f27a2c"],nn=[{id:"glass",name:"Glass Bay",blurb:"Open ice, nowhere to hide",shape:"circle",hole:0,rocks:[],sky:"day"},{id:"boulder",name:"Boulder Shelf",blurb:"Square floe, rocks to bank off",shape:"square",hole:0,rocks:[[0,0,.75],[.36,.36,.5],[-.36,.36,.5],[.36,-.36,.5],[-.36,-.36,.5]],sky:"dusk"},{id:"drain",name:"The Drain",blurb:"Open water in the middle",shape:"circle",hole:1.7,rocks:[],sky:"night"},{id:"clover",name:"Clover",blurb:"Three lobes, tight necks",shape:"trefoil",hole:0,rocks:[[0,0,.6]],sky:"day"}],Tn=[{id:"ghost",name:"Ghost",blurb:"Glide straight through other penguins",color:"#9fe8ff",icon:'<path d="M5 21V11a7 7 0 0 1 14 0v10l-2.4-2-2.3 2-2.3-2-2.3 2-2.3-2z"/><circle cx="9.6" cy="11" r="1.4" fill="#06283a"/><circle cx="14.4" cy="11" r="1.4" fill="#06283a"/>'},{id:"speed",name:"Speed boost",blurb:"Launch 50% harder",color:"#ffd23f",icon:'<path d="M13.5 2 5 13.5h5.5L9 22l9.5-12.5H13z"/>'},{id:"stone",name:"Stone",blurb:"Heavy, and nearly impossible to move until your next turn",color:"#c4ccd4",icon:'<path d="M7 5.5 14.5 4l5 5.5L21 17l-4 3.5H6L3 15l1-6z"/><path d="m7 5.5 3.5 5.5L4 9m6.500 2 9-1.500M10.500 11 9 20.500" fill="none" stroke="#06283a" stroke-width="1.300"/>'},{id:"bumper",name:"Rubber bumper",blurb:"Leaves a bouncy bumper where you launched from",color:"#ff6a8a",icon:'<circle cx="12" cy="12" r="9.500"/><circle cx="12" cy="12" r="5.500" fill="#fff"/><circle cx="12" cy="12" r="2.500"/>'},{id:"swap",name:"Swap",blurb:"Trade places with the rival nearest your arrow\u2019s tip",color:"#b78bff",icon:'<path d="M4 8.500 9 4v3h9v3.200H9V13zM20 15.500 15 11v3H6v3.200h9V20z"/>'},{id:"ring",name:"Life ring",blurb:"Saves this penguin from one fall",color:"#ff9a3d",icon:'<path fill-rule="evenodd" d="M12 2.500a9.500 9.500 0 1 0 0 19 9.500 9.500 0 0 0 0-19zm0 5.500a4 4 0 1 1 0 8 4 4 0 0 1 0-8z"/><path d="M9.500 3v5.500M14.500 3v5.500M9.500 15.500V21M14.500 15.500V21M3 9.500h5.500M3 14.500h5.500M15.500 9.500H21M15.500 14.500H21" stroke="#fff" stroke-width="1.600"/>'},{id:"blast",name:"Shockwave",blurb:"Goes off on your first hit, or where you stop, and blasts rivals away",color:"#ff7a45",icon:'<path d="M12 1.500l2.300 5.400 5.300-2.600-2 5.500 5.400 2.200-5.400 2.200 2 5.500-5.300-2.600L12 22.500l-2.300-5.400-5.300 2.600 2-5.500L1 12l5.400-2.200-2-5.500 5.300 2.600z"/><circle cx="12" cy="12" r="3.200" fill="#fff"/>'},{id:"giant",name:"Giant fish",blurb:"Eat up! Twice the penguin for one launch",color:"#4fdc8b",icon:'<path d="M2.500 12c3-5 9.500-6.500 14-2l4.500-3.500v11L16.500 14c-4.500 4.500-11 3-14-2z"/><circle cx="7.500" cy="11" r="1.200" fill="#06283a"/>'}],[Dl,_p,Zi,vx,$i,Ul,bu,Lr]=[0,1,2,3,4,5,6,7],vp=["Clear","Wind","Blizzard","Surprise"],Su=[{n:"Team Frost",c:"#6fd3ff"},{n:"Team Ember",c:"#ff8a4c"}],wu=[["Happy",0],["Sad",0],["Funny",0],["Backflip",3],["Worm",6],["Moonwalk",10]],Tu=["A polar bear","An orca","A giant skua"],Mx=["Penguin Slide","Crazy Eights"],Eu=[["none","No hat",0],["beanie","Beanie",0],["santa","Santa hat",0],["bow","Bow",0],["party","Party hat",1],["prop","Propeller cap",2],["phones","Headphones",3],["chef","Chef hat",4],["top","Top hat",5],["cowboy","Cowboy hat",7],["viking","Viking",8],["pirate","Pirate",10],["crown","Crown",12],["wizard","Wizard",14],["shark","Shark bite",18],["halo","Halo",22]],Au=[["solid","Plain",0],["stripe","Stripes",1],["dots","Dots",3],["check","Checks",6],["zig","Zigzag",9],["candy","Candy cane",13],["race","Racing stripe",17]],Cu=[["none","Nothing",0],["shades","Sunglasses",2],["pack","Backpack",4],["cape","Cape",7],["shell","Turtle shell",11],["jet","Jetpack",16],["wings","Wings",25]],Mp={map:0,size:100,slip:50,bnc:50,melt:14,time:20,win:2,bots:0,turns:0,pow:1,pw:[1,1,1,1,1,1,1,1],give:0,wx:0,seal:1,team:0,gore:0,game:0},bp={map:[0,nn.length-1],size:[80,130],slip:[0,100],bnc:[0,100],melt:[0,25],time:[5,40],win:[1,7],bots:[0,5],turns:[0,1],pow:[0,1],give:[0,1],wx:[0,3],seal:[0,1],team:[0,1],gore:[0,1],game:[0,1]},Yt={maxPlayers:6,penguins:{1:3,2:4,3:3,4:2,5:2,6:2},radius:{1:6.6,2:6.6,3:6.9,4:7.1,5:7.6,6:8},minRadius:2.6,launch:10,penguinR:.52,penguinM:1,ballR:.36,ballM:.5,speedBoost:1.5,stoneM:14,stoneSpeed:.75,bumperR:.5,bumperLasts:3,itemR:.5,maxItems:4,giantR:.92,giantM:3.4,blastR:2.7,blastKick:7.5,wind:1.9,sealR:1.9,sealKick:7},Ko=n=>8.6-n.slip*.056,bx=n=>.4+(n.bnc??50)*.006;var _s=1/120;function Nl(n,t,e){if(n==="square"){let i=Math.max(Math.abs(t),Math.abs(e));return Math.min(.88/i,1.12)}return n==="trefoil"?.98+.13*(4*e*e*e-3*e):1}function zn(n,t,e,i){let s=Math.sqrt(e*e+i*i);return s<1e-6?!n.hole:s<t*Nl(n.shape,e/s,i/s)&&s>n.hole}var wp=(n,t,e)=>n.rocks.map(([i,s,r])=>({x:i*t,z:s*t,r})).filter(i=>zn(n,e,i.x*1.04,i.z*1.04)||i.x===0&&i.z===0);function jo(n){let t=nn[n.set.map],e=Ko(n.set),i=n.P.map((r,o)=>({i:o,o:r[0],x:r[1],z:r[2],on:!!r[3],r:Yt.penguinR,m:Yt.penguinM,grip:1,vx:n.A[o]?n.A[o][0]:0,vz:n.A[o]?n.A[o][1]:0,hit:-1}));for(let[r,o,a,c,l]of n.S||[])i.push({i:-1,ball:!0,fresh:!0,o:r,x:o,z:a,on:!0,r:Yt.ballR,m:Yt.ballM,grip:.7,vx:c,vz:l,hit:-1});for(let r of n.F||[])i[r]&&(i[r].m=Yt.stoneM,i[r].stone=!0);for(let r of n.L||[])i[r]&&(i[r].ring=!0);for(let[r,o,a]of n.U||[]){let c=i[r];if(c){if(o===Ul&&(c.ring=!0),o===Lr&&(c.giant=!0,c.r=Yt.giantR,c.m=Yt.giantM),o===$i&&i[a]){let l=c.x,h=c.z;c.x=i[a].x,c.z=i[a].z,i[a].x=l,i[a].z=h}o===Dl&&(c.ghost=!0),o===bu&&(c.boom=!0),o===Zi&&(c.m=Yt.stoneM,c.stone=!0)}}let s=wp(t,n.R0,n.R);return{map:t,a:e,e:bx(n.set),B:i,rocks:s,R:n.R,safe:Math.min(n.R,n.next||n.R),t:0,done:!1,events:[],K:(n.K||[]).map(r=>({x:r[0],z:r[1],r:Yt.bumperR})),I:(n.I||[]).map(r=>[...r]),H:[...n.H||[]],w:n.w,Z:n.Z&&n.Z[2]===0?n.Z:null,M:n.M&&i[n.M[1]]?.on?n.M:null}}function S2(n,t){let e={...n.map,hole:n.map.hole&&n.map.hole+.5},i=null,s=1e9;for(let r of[.25,0,-9]){for(let o=0;o<n.safe;o+=.3)for(let a=0;a<24;a++){let c=Math.cos(a*.2618)*o,l=Math.sin(a*.2618)*o,h=(c-t.x)*(c-t.x)+(l-t.z)*(l-t.z);h>=s||!zn(e,n.safe*.88,c,l)||n.rocks.some(u=>(u.x-c)**2+(u.z-l)**2<(u.r+t.r+.1)**2)||n.K.some(u=>(u.x-c)**2+(u.z-l)**2<(u.r+t.r+.1)**2)||n.B.some(u=>u!==t&&u.on&&(u.x-c)**2+(u.z-l)**2<Math.max(0,u.r+t.r+r)**2)||(s=h,i=[c,l])}if(i)return i}return[t.lx,t.lz]}function Sp(n,t){t.boom=!1,n.events.push({k:"blast",x:t.x,z:t.z,o:t.o});for(let e of n.B){if(!e.on||e.ball||e.o===t.o)continue;let i=e.x-t.x,s=e.z-t.z,r=Math.sqrt(i*i+s*s),o=Yt.blastR+(e.r-Yt.penguinR);if(r>o)continue;r<.01?(i=1,s=0):(i/=r,s/=r);let a=Yt.blastKick*(1.1-r/o*.65)/e.m;e.vx+=i*a,e.vz+=s*a,e.hit=t.o,n.kick=!0}}function ta(n){let{B:t,map:e,a:i}=n,s=!1;if(n.kick=!1,n.t===0&&n.Z){n.events.push({k:"seal",x:n.Z[0],z:n.Z[1]});for(let r of t){let o=r.x-n.Z[0],a=r.z-n.Z[1],c=Math.sqrt(o*o+a*a);if(!r.on||r.ball||c>Yt.sealR)continue;c<.01?(o=1,a=0):(o/=c,a/=c);let l=Yt.sealKick*(1.15-c/Yt.sealR*.6)/r.m;r.vx+=o*l,r.vz+=a*l}}n.t+=_s;for(let r of t){if(!r.on)continue;let o=Math.sqrt(r.vx*r.vx+r.vz*r.vz);if(o>0){let a=r.grip,c=Math.max(0,o-i*a*_s)/o;r.vx*=c,r.vz*=c,n.w&&c>0&&!r.stone&&(r.vx+=n.w[0]*_s,r.vz+=n.w[1]*_s),r.x+=r.vx*_s,r.z+=r.vz*_s,c>0&&(s=!0)}r.boom&&!(r.vx||r.vz)&&Sp(n,r),r.ghost&&!(r.vx||r.vz)&&(r.ghost=!1)}for(let r=0;r<t.length;r++){let o=t[r];if(o.on){for(let a=r+1;a<t.length;a++){let c=t[a];if(!c.on||o.ghost||c.ghost)continue;let l=c.x-o.x,h=c.z-o.z,u=o.r+c.r,f=l*l+h*h;if(f>=u*u)continue;let d=Math.sqrt(f),x=u-d;d<1e-5&&(l=1,h=0,d=1),x>.002&&(s=!0),l/=d,h/=d;let y=1/o.m+1/c.m,m=Math.min(x,.045)/y;o.x-=l*m/o.m,o.z-=h*m/o.m,c.x+=l*m/c.m,c.z+=h*m/c.m;let p=(c.vx-o.vx)*l+(c.vz-o.vz)*h;if(p<0){let v=-(1+n.e)*p/y;o.vx-=v*l/o.m,o.vz-=v*h/o.m,c.vx+=v*l/c.m,c.vz+=v*h/c.m,o.o!==c.o&&(o.hit=c.o,c.hit=o.o),o.o!==c.o&&(o.boom&&Sp(n,o),c.boom&&Sp(n,c)),s=!0,n.events.push({k:"hit",a:o.i,b:c.i,x:(o.x+c.x)/2,z:(o.z+c.z)/2,f:-p})}}for(let a of n.rocks){let c=o.x-a.x,l=o.z-a.z,h=o.r+a.r,u=c*c+l*l;if(u>=h*h)continue;let f=Math.sqrt(u)||1;c/=f,l/=f,o.x=a.x+c*h,o.z=a.z+l*h;let d=o.vx*c+o.vz*l;d<0&&(o.vx-=(1+n.e*.75)*d*c,o.vz-=(1+n.e*.75)*d*l,n.events.push({k:"rock",a:o.i,x:a.x+c*a.r,z:a.z+l*a.r,f:-d}))}}}for(let r of t)if(r.on){for(let o of n.K){let a=r.x-o.x,c=r.z-o.z,l=r.r+o.r,h=a*a+c*c;if(h>=l*l)continue;let u=Math.sqrt(h)||1;a/=u,c/=u,r.x=o.x+a*l,r.z=o.z+c*l;let f=r.vx*a+r.vz*c;if(f<-.05){let d=Math.max(-f*1.25,4.5);r.vx+=(d-f)*a,r.vz+=(d-f)*c,s=!0,n.events.push({k:"boing",a:r.i,x:o.x,z:o.z,f:d})}}if(!r.ball&&(r.vx||r.vz))for(let o=0;o<n.I.length;o++){let a=r.x-n.I[o][1],c=r.z-n.I[o][2],l=r.r+Yt.itemR;if(!(a*a+c*c>=l*l)){n.H[r.i]=n.I[o][0],n.events.push({k:"pick",i:r.i,o:r.o,p:n.I[o][0],x:n.I[o][1],z:n.I[o][2]}),n.I.splice(o,1);break}}}for(let r of t){if(!r.on)continue;let o=zn(e,n.R,r.x,r.z);if(r.fresh){o?r.fresh=!1:n.t>1.5&&(r.on=!1);continue}if(o)r.lx=r.x,r.lz=r.z;else if(r.ring&&r.lx!==void 0){let a=r.x,c=r.z;r.ring=!1,[r.x,r.z]=S2(n,r),r.vx=r.vz=0,r.m=1e4,r.lx=r.x,r.lz=r.z,n.events.push({k:"save",b:r,x:a,z:c})}else r.on=!1,n.events.push({k:"fall",b:r,by:r.hit})}if(n.M){let[r,o,a]=n.M,c=t[o];if(!n.stalk&&n.t>=a-.9&&(n.stalk=!0,n.events.push({k:"stalk",i:o,beast:r})),n.t>=a){n.M=null;let l=!c.on||!t.some(h=>h!==c&&!h.ball&&h.on&&h.o===c.o)?"miss":c.stone?"stone":c.ghost?"ghost":"eaten";l==="eaten"&&(c.on=!1,c.vx=c.vz=0),n.events.push({k:"maul",b:c,beast:r,res:l})}}(!s&&!n.kick&&!n.M||n.t>7)&&(n.done=!0)}function Fl(n){let t=jo(n);for(;!t.done;)ta(t);return t}function Tp(n,t,e=16,i=!1){let s=n.P[t],r=nn[n.set.map],o=[0,0],a=-1e9,c=h=>n.set.team?h%2:h,l=n.P.filter(h=>h[3]&&c(h[0])!==c(s[0]));for(let h=0;h<e;h++){let u,f;if(h%3<2&&l.length){let M=l[Math.random()*l.length|0];u=M[1]-s[1],f=M[2]-s[2]}else u=-s[1],f=-s[2];let d=Math.sqrt(u*u+f*f)||1,x=.22,y=Yt.launch*(h?.3+.7*Math.random():0),m=n.P.map(M=>i?0:[-M[1]*.3*Math.random(),-M[2]*.3*Math.random()]);m[t]=[(u/d+(Math.random()-.5)*x)*y,(f/d+(Math.random()-.5)*x)*y];let p=Fl({...n,A:m,S:[],U:[],M:null}),v=Math.random()*.4;p.B.forEach((M,_)=>{if(!n.P[_][3])return;let T=M.on&&zn(r,n.next,M.x,M.z);_===t?v+=T?1.2-Math.sqrt(M.x*M.x+M.z*M.z)/n.R:-5:c(M.o)===c(s[0])?v+=T?0:-3:v+=T?0:3}),v>a&&(a=v,o=m[t])}return o}var Ex=window.__relays||["wss://mqtt.eclipseprojects.io:443/mqtt","wss://public:public@public.cloud.shiftr.io:443","wss://broker.emqx.io:8084/mqtt","wss://broker.hivemq.com:8884/mqtt","wss://test.mosquitto.org:8081/mqtt"],w2=18e4,Ax=6e5,T2=1800,Bl=n=>`last-floe/v9/${n}/`,na=[],hn={},ia=new Map,Sx,zl=0,Ep=0,Cx=0,Ap=!1,Rx=new Set,wx=()=>Rx.forEach(n=>n()),ea=()=>na.filter(n=>n.connected),Cp=()=>Sx||=new Promise((n,t)=>{let e=document.createElement("script");e.src="js/mqtt.min.js?v=23",e.onload=n,e.onerror=()=>{Sx=null,t()},document.head.append(e)});async function Ix(){if(!na.length){try{await Cp()}catch{setTimeout(Ix,2e3);return}na.length||(na=Ex.map(n=>{let t=window.__relays||n.includes("shiftr"),e=new URL(n),i=e.username?{username:e.username,password:e.password}:{};e.username=e.password="";let s=window.mqtt.connect(e.href,{...i,protocolVersion:t?4:5,clean:!0,keepalive:20,reconnectPeriod:1500,connectTimeout:8e3,queueQoSZero:!1,clientId:"lf"+Math.random().toString(36).slice(2,14)});return s.on("connect",()=>{hn.code&&Px(s)}),s.on("error",()=>{}),s.on("message",(r,o)=>{let a=hn.code,c=r.split("/")[3];if(!a||!r.startsWith(Bl(a))||c===hn.pid)return;if(!o.length){ia.delete(c)&&wx();return}if(o.length>9e3)return;let l;try{l=JSON.parse(o.toString())}catch{return}if(!l||typeof l.p!="object"||!l.p||l.p.pid!==c||!Number.isFinite(l.t))return;let h=ia.get(c);h&&l.t<=h.t||(ia.set(c,{p:l.p,t:l.t,at:h?Date.now():Math.min(Date.now(),Math.max(l.t,Date.now()-Ax))}),wx())}),s}))}}function Px(n){n.subscribe(Bl(hn.code)+"+",{qos:0},t=>{!t&&!zl&&(zl=Date.now())}),Ru([n])}function Ru(n=ea()){if(!hn.code||!hn.pid)return;Ep=Math.max(Ep+1,Date.now()),Cx=Date.now();let t=JSON.stringify({t:Ep,p:hn});for(let e of n)e.publish(Bl(hn.code)+hn.pid,t,{qos:0,retain:!0,...e.options.protocolVersion===5?{properties:{messageExpiryInterval:T2}}:{}})}function E2(){Ap||(Ap=!0,setTimeout(()=>{Ap=!1,Ru()},4))}setInterval(()=>{hn.code&&Date.now()-Cx>2500&&Ru()},1e3);var Tx=0;document.addEventListener("visibilitychange",()=>{if(document.hidden){Tx=Date.now();return}Date.now()-Tx>6e3?na.forEach(n=>{try{n.connected?n.stream.destroy():n.reconnect()}catch{}}):Ru()});Ix();var Be={ready:Promise.resolve(!0),live:()=>!0,up:()=>ea().length>0,connected:()=>ea().length>0&&zl>0&&Date.now()-zl>2500,relays:()=>ea().length,status:()=>Ex.map((n,t)=>[new URL(n).hostname,!!na[t]?.connected]),onChange:n=>Rx.add(n),publish(n){let t=hn.code;if(t&&"code"in n&&n.code!==t)for(let e of ea())e.publish(Bl(t)+hn.pid,"",{qos:0,retain:!0}),e.unsubscribe(Bl(t)+"+");Object.assign(hn,n);for(let e in hn)hn[e]===null&&delete hn[e];hn.code!==t?(ia.clear(),zl=0,hn.code&&ea().forEach(Px)):hn.code&&E2()},age:n=>{let t=ia.get(n);return t?Date.now()-t.at:1e9},peers:()=>{let n=Date.now();return[...ia.values()].filter(t=>n-t.at<(t.p.g?.ph==="lobby"?Ax:w2)).map(t=>t.p)}};var kl=[],Iu=[],Rp={},Ol=n=>"tex/"+n+".webp?v=23";function Ip(n){let t=new Image,e=0;return t.decoding="async",new Promise((i,s)=>{t.onload=()=>t.decode().then(()=>i(t),()=>i(t)),t.onerror=()=>e++<3?setTimeout(()=>{t.src=Ol(n)+"&r="+e},500*e):s(Error("picture "+n)),t.src=Ol(n)})}function vs(n,t){if(Rp[n])return Rp[n];let e=Rp[n]=new an;return e.wrapS=e.wrapT=Xs,e.anisotropy=8,t&&(e.colorSpace=Ge),Iu.push(e),kl.push(Ip(n).then(i=>{e.image=i,e.needsUpdate=!0})),e}function pi(n,t=!1){let e=n[0].index!==null,i=new Set(Object.keys(n[0].attributes)),s=new Set(Object.keys(n[0].morphAttributes)),r={},o={},a=n[0].morphTargetsRelative,c=new ve,l=0;for(let h=0;h<n.length;++h){let u=n[h],f=0;if(e!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let d in u.attributes){if(!i.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+d+'" attribute exists among all geometries, or in none of them.'),null;r[d]===void 0&&(r[d]=[]),r[d].push(u.attributes[d]),f++}if(f!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let d in u.morphAttributes){if(!s.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;o[d]===void 0&&(o[d]=[]),o[d].push(u.morphAttributes[d])}if(t){let d;if(e)d=u.index.count;else if(u.attributes.position!==void 0)d=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,d,h),l+=d}}if(e){let h=0,u=[];for(let f=0;f<n.length;++f){let d=n[f].index;for(let x=0;x<d.count;++x)u.push(d.getX(x)+h);h+=n[f].attributes.position.count}c.setIndex(u)}for(let h in r){let u=Lx(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;c.setAttribute(h,u)}for(let h in o){let u=o[h][0].length;if(u===0)break;c.morphAttributes=c.morphAttributes||{},c.morphAttributes[h]=[];for(let f=0;f<u;++f){let d=[];for(let y=0;y<o[h].length;++y)d.push(o[h][y][f]);let x=Lx(d);if(!x)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;c.morphAttributes[h].push(x)}}return c}function Lx(n){let t,e,i,s=-1,r=0;for(let l=0;l<n.length;++l){let h=n[l];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=h.normalized),i!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*e}let o=new t(r),a=new Pe(o,e,i),c=0;for(let l=0;l<n.length;++l){let h=n[l];if(h.isInterleavedBufferAttribute){let u=c/e;for(let f=0,d=h.count;f<d;f++)for(let x=0;x<e;x++){let y=h.getComponent(f,x);a.setComponent(f+u,x,y)}}else o.set(h.array,c);c+=h.count*e}return s!==void 0&&(a.gpuType=s),a}function Dx(n,t=1e-4){t=Math.max(t,Number.EPSILON);let e={},i=n.getIndex(),s=n.getAttribute("position"),r=i?i.count:s.count,o=0,a=Object.keys(n.attributes),c={},l={},h=[],u=["getX","getY","getZ","getW"],f=["setX","setY","setZ","setW"];for(let v=0,M=a.length;v<M;v++){let _=a[v],T=n.attributes[_];c[_]=new T.constructor(new T.array.constructor(T.count*T.itemSize),T.itemSize,T.normalized);let E=n.morphAttributes[_];E&&(l[_]||(l[_]=[]),E.forEach((I,R)=>{let w=new I.array.constructor(I.count*I.itemSize);l[_][R]=new I.constructor(w,I.itemSize,I.normalized)}))}let d=t*.5,x=Math.log10(1/t),y=Math.pow(10,x),m=d*y;for(let v=0;v<r;v++){let M=i?i.getX(v):v,_="";for(let T=0,E=a.length;T<E;T++){let I=a[T],R=n.getAttribute(I),w=R.itemSize;for(let b=0;b<w;b++)_+=`${~~(R[u[b]](M)*y+m)},`}if(_ in e)h.push(e[_]);else{for(let T=0,E=a.length;T<E;T++){let I=a[T],R=n.getAttribute(I),w=n.morphAttributes[I],b=R.itemSize,P=c[I],N=l[I];for(let V=0;V<b;V++){let G=u[V],q=f[V];if(P[q](o,R[G](M)),w)for(let W=0,nt=w.length;W<nt;W++)N[W][q](o,w[W][G](M))}}e[_]=o,h.push(o),o++}}let p=n.clone();for(let v in n.attributes){let M=c[v];if(p.setAttribute(v,new M.constructor(M.array.slice(0,o*M.itemSize),M.itemSize,M.normalized)),v in l)for(let _=0;_<l[v].length;_++){let T=l[v][_];p.morphAttributes[v][_]=new T.constructor(T.array.slice(0,o*T.itemSize),T.itemSize,T.normalized)}}return p.setIndex(h),p}var Vl=new D;function mi(n,t,e,i,s,r){let o=2*Math.PI*s/4,a=Math.max(r-2*s,0),c=Math.PI/4;Vl.copy(t),Vl[i]=0,Vl.normalize();let l=.5*o/(o+a),h=1-Vl.angleTo(n)/c;return Math.sign(Vl[e])===1?h*l:a/(o+a)+l+l*(1-h)}var Ms=class n extends mn{constructor(t=1,e=1,i=1,s=2,r=.1){let o=s*2+1;if(r=Math.min(t/2,e/2,i/2,r),super(1,1,1,o,o,o),this.type="RoundedBoxGeometry",this.parameters={width:t,height:e,depth:i,segments:s,radius:r},o===1)return;let a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;let c=new D,l=new D,h=new D(t,e,i).divideScalar(2).subScalar(r),u=this.attributes.position.array,f=this.attributes.normal.array,d=this.attributes.uv.array,x=u.length/6,y=new D,m=.5/o;for(let p=0,v=0;p<u.length;p+=3,v+=2)switch(c.fromArray(u,p),l.copy(c),l.x-=Math.sign(l.x)*m,l.y-=Math.sign(l.y)*m,l.z-=Math.sign(l.z)*m,l.normalize(),u[p+0]=h.x*Math.sign(c.x)+l.x*r,u[p+1]=h.y*Math.sign(c.y)+l.y*r,u[p+2]=h.z*Math.sign(c.z)+l.z*r,f[p+0]=l.x,f[p+1]=l.y,f[p+2]=l.z,Math.floor(p/x)){case 0:y.set(1,0,0),d[v+0]=mi(y,l,"z","y",r,i),d[v+1]=1-mi(y,l,"y","z",r,e);break;case 1:y.set(-1,0,0),d[v+0]=1-mi(y,l,"z","y",r,i),d[v+1]=1-mi(y,l,"y","z",r,e);break;case 2:y.set(0,1,0),d[v+0]=1-mi(y,l,"x","z",r,t),d[v+1]=mi(y,l,"z","x",r,i);break;case 3:y.set(0,-1,0),d[v+0]=1-mi(y,l,"x","z",r,t),d[v+1]=1-mi(y,l,"z","x",r,i);break;case 4:y.set(0,0,1),d[v+0]=1-mi(y,l,"x","y",r,t),d[v+1]=1-mi(y,l,"y","x",r,e);break;case 5:y.set(0,0,-1),d[v+0]=mi(y,l,"x","y",r,t),d[v+1]=1-mi(y,l,"y","x",r,e);break}}static fromJSON(t){return new n(t.width,t.height,t.depth,t.segments,t.radius)}};var Dr={near:!0,mirror:!0},Lp=new Set,Pu=new Map,Nx=null,Fx=n=>{Nx=n};function Ji(n,t,e={}){let i=new Je;return i.geo=n,i.mat=t,i.o=e,i}var bs=n=>(Lp.add(n),n),sa=n=>Lp.delete(n),Pp=new Map,zx=.76;function Bx(n){zx=n;for(let t of Pp.values())t.color.copy(t.src.color).multiplyScalar(n)}function Ox(n){let t=Pp.get(n);return t||(t=new de({map:n.map,vertexColors:n.vertexColors,side:n.side,transparent:n.transparent,opacity:n.opacity}),t.src=n,t.color.copy(n.color).multiplyScalar(zx),Pp.set(n,t)),t}var kx=n=>n.map(Ox);function Ux(n,t,e,i){let s=n.id+"."+t.id+(i?"m":""),r=Pu.get(s);return r||(r=new Hi(n,i?Ox(t):t,32),r.count=0,r.frustumCulled=!1,r.instanceMatrix.setUsage($d),r.castShadow=!i&&!!e.cast,r.take=!i&&!!e.receive,r.renderOrder=e.order||0,i&&(r.scale.y=-1),Nx.add(r),Pu.set(s,r),r)}function Vx(n,t){if(n.visible){if(n.geo){let e=n.geo.hi?Dr.near?n.geo.hi:n.geo.lo:n.geo,i=Ux(e,n.mat,n.o,!1);if(i.count<32&&i.setMatrixAt(i.count++,n.matrixWorld),t&&n.o.mirror){let s=Ux(e,n.mat,n.o,!0);s.count<32&&s.setMatrixAt(s.count++,n.matrixWorld)}}for(let e of n.children)Vx(e,t)}}function Dp(){for(let n of Pu.values())n.count=0;for(let n of Lp)n.visible&&(n.updateMatrixWorld(!0),Vx(n,Dr.mirror&&n.mirror!==!1&&n.position.y>-.05));for(let n of Pu.values())n.visible=n.count>0,n.receiveShadow=n.take&&Dr.near,n.count&&(n.instanceMatrix.needsUpdate=!0)}var A2={day:{sun:[.55,.52,.45],c:"#fff1dc",i:3.6,env:1,lit:.95,amb:"#dce8ea",water:"#06303f",shelf:"#2fb3bd"},dusk:{sun:[.8,.3,-.35],c:"#ffb27a",i:3.8,env:1,lit:.64,amb:"#ddd9e4",water:"#0b2434",shelf:"#3a9fb0"},night:{sun:[-.4,.75,.6],c:"#a9c8ff",i:1.5,env:1.5,lit:.34,amb:"#93c0f4",water:"#0b3348",shelf:"#27b3a8"}},zu=20,$x=document.getElementById("view"),zr=matchMedia("(pointer:coarse)").matches,C2=new vu({canvas:$x,antialias:!0,powerPreference:"high-performance"}),qn=C2;qn.toneMapping=Dh;qn.toneMappingExposure=.95;qn.shadowMap.enabled=!0;qn.shadowMap.type=Tl;qn.shadowMap.autoUpdate=!1;var Ae=new rl,Ot=new ie;Ae.add(Ot);Fx(Ot);var We=new bn(50,1,.3,900);Ae.fog=new sl("#dfeaf1",1e5,2e5);var On=new Sl;On.castShadow=!0;On.shadow.mapSize.set(zr?1024:2048,zr?1024:2048);On.shadow.bias=-4e-4;On.shadow.normalBias=.03;On.shadow.radius=3;Object.assign(On.shadow.camera,{left:-11,right:11,top:11,bottom:-11,near:5,far:70});Ae.add(On,On.target);var Jx=vs("ice_c",1),R2=vs("ice_d"),Ks=vs("ice_n"),I2=vs("water_n"),Qx=new qt({map:Jx,roughnessMap:R2,normalMap:Ks,normalScale:new et(.7,.7),roughness:1,transparent:!0}),Bu=document.createElement("canvas");Bu.width=Bu.height=512;var Pi=Bu.getContext("2d");Pi.fillStyle="#000";Pi.fillRect(0,0,512,512);Pi.lineCap="round";var Zu=new Un(Bu);Zu.generateMipmaps=!1;Zu.minFilter=Dn;var P2=0,Ou=!1;function Kx(n,t,e,i,s=.5,r=.1){let o=a=>(a/zu+.5)*512;Pi.strokeStyle=`rgba(255,255,255,${r})`;for(let[a,c]of[[0,s],[s*.28,.05],[-s*.22,.04]]){let l=Math.hypot(e-n,i-t)||1,h=-(i-t)/l*a,u=(e-n)/l*a;Pi.lineWidth=c/zu*512,Pi.beginPath(),Pi.moveTo(o(n+h),o(t+u)),Pi.lineTo(o(e+h),o(i+u)),Pi.stroke()}Ou=!0}function L2(){Pi.fillStyle="#000",Pi.fillRect(0,0,512,512),Ou=!0}Qx.onBeforeCompile=n=>{n.uniforms.uTrk={value:Zu},n.uniforms.uAmb=Ke.amb,n.fragmentShader=n.fragmentShader.replace("#include <common>",`#include <common>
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
      #include <opaque_fragment>`)};var jx=new de({map:Jx}),D2=new gt("#4c8ea0"),U2=new qt({vertexColors:!0,normalMap:Ks,normalScale:new et(1.6,1.6),roughness:.32,emissive:"#0a4a5c",emissiveIntensity:.5,side:Ee}),kp=new qt({color:"#a9dbe8",normalMap:Ks,normalScale:new et(1.4,1.4),roughness:.16,emissive:"#0d5468",emissiveIntensity:.35,flatShading:!1}),Ke={amb:{value:new gt},t:{value:0},shelf:{value:new gt},R:{value:7},hole:{value:0},sq:{value:0},on:{value:0},rip:{value:Array.from({length:4},()=>new He(0,0,-99,0))}},Vp=new qt({roughness:.07,metalness:0,normalMap:I2,transparent:!0,normalScale:new et(.55,.55)});Vp.onBeforeCompile=n=>{n.fragmentShader=n.fragmentShader.replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
 roughnessFactor = mix(roughnessFactor + clamp(foam, 0., 1.) * .6, .3, smoothstep(14., 110., r));`),Object.assign(n.uniforms,{uT:Ke.t,uShelf:Ke.shelf,uR:Ke.R,uHole:Ke.hole,uSq:Ke.sq,uRip:Ke.rip,uRipOn:Ke.on,uAmb:Ke.amb}),n.vertexShader=n.vertexShader.replace("#include <common>",`#include <common>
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
      reflectedLight.indirectDiffuse = diffuseColor.rgb * uAmb; reflectedLight.directDiffuse = diffuseColor.rgb * directionalLights[0].color * nl * .3183; reflectedLight.indirectSpecular = sky * fr; reflectedLight.directSpecular = directionalLights[0].color * min(nl * fr * a2 / (3.1416 * dn * dn) * .5, 6.);`).replace("#include <lights_fragment_begin>","").replace("#include <lights_fragment_maps>","").replace("#include <lights_fragment_end>","")};var $u=new Tt(new Wi(0,200,96,24).rotateX(-Math.PI/2),Vp);$u.position.y=-.42;$u.receiveShadow=!1;$u.renderOrder=-1;Ae.add($u);var N2=n=>{let t=Math.sin(n*78.233)*43758.5453;return t-Math.floor(t)},F2=n=>.012*Math.sin(n*9+1)+.01*Math.sin(n*23+4)+.007*Math.sin(n*51);function Gx(n,t,e,i,s,r,o){let a=Math.max(3,Math.ceil((s-i)*30)),c=Math.max(1,Math.ceil((e-t)/.6)),l=[],h=[],u=[],f=(R,w,b)=>(R===r?R:R*Nl(n,Math.cos(w),Math.sin(w)))*(1+(b?F2(w):0));for(let R=0;R<=c;R++)for(let w=0;w<=a;w++){let b=i+(s-i)*w/a,P=f(t+(e-t)*R/c,b,R===c||R===0&&t>0),N=Math.cos(b)*P,V=Math.sin(b)*P;if(l.push(N,R===c||R===0&&t>0?-.03:0,V),h.push(N/zu+.5,-V/zu+.5),R<c&&w<a){let G=R*(a+1)+w,q=G+a+1;u.push(G,G+1,q,q,G+1,q+1)}}let d=new ve;d.setAttribute("position",new Vt(l,3)),d.setAttribute("uv",new Vt(h,2)),d.setIndex(u),d.computeVertexNormals();let x=[],y=[],m=[],p=[],v=R=>{let w=[0,-.09,-.3,-.55,-1.1],b=x.length/3,P=R.length;w.forEach((N,V)=>R.forEach(([G,q,W,nt,O],ut)=>{let xt=V?(N2(ut*7.3+V*3.1+O)-.45)*.13+(V>2?.22*(V-2):0):0;x.push(G+W*xt,N-.03,q+nt*xt),y.push(ut*.05,N*.4);let _t=[.95,.72,.42,.3,.2][V];if(m.push(_t*.62,_t*.93,_t),V&&ut<P-1){let Nt=b+(V-1)*P+ut,jt=Nt+P;p.push(Nt,Nt+1,jt,jt,Nt+1,jt+1)}}))},M=(R,w)=>Array.from({length:a*2+1},(b,P)=>{let N=i+(s-i)*P/a/2,V=f(R,N,!0);return[Math.cos(N)*V,Math.sin(N)*V,w*Math.cos(N),w*Math.sin(N),P===a*2&&o?-P*7.3:0]});if(v(M(e,1)),t>0&&v(M(t,-1)),!o)for(let R of[i,s])v(Array.from({length:6},(b,P)=>{let N=f(t+(e-t)*P/5,R,P===0||P===5);return[Math.cos(R)*N,Math.sin(R)*N,0,0,0]}));let _=new ve;_.setAttribute("position",new Vt(x,3)),_.setAttribute("uv",new Vt(y,2)),_.setAttribute("color",new Vt(m,3)),_.setIndex(p),_.computeVertexNormals();let T=new ie,E=new Tt(d,Qx),I=new Tt(_,U2);if(E.receiveShadow=!0,T.add(E,I),o){let R=new Tt(d,jx);R.position.y=-2.2,R.scale.set(1,1,1),T.add(R)}return T}var t1=n=>{n.parent?.remove(n),n.traverse(t=>t.geometry?.dispose())},Lu,Up=[],Js,Bn=nn[0],la=7,zp=[],aa;function z2(n){let t=new Ci(1,5),e=t.attributes.position,i=new D;for(let r=0;r<e.count;r++){i.fromBufferAttribute(e,r);let o=Math.sin(i.x*4+n.x*5)*Math.sin(i.y*5+1)*Math.sin(i.z*4+n.z*3),a=Math.round((i.x*.7+i.y+i.z*.5)*3)/3,c=1+o*.16+(a-(i.x*.7+i.y+i.z*.5))*.22;e.setXYZ(r,i.x*c*n.r,Math.max(-.1,i.y*c*n.r*1.25+.1),i.z*c*n.r)}t.computeVertexNormals();let s=new Tt(t,kp);return s.position.set(n.x,0,n.z),s.castShadow=s.receiveShadow=!0,s}function ca(n,t,e,i){let s=la,r=Bn;if(Bn=nn[n],la=e,Lu&&t1(Lu),Lu=Gx(Bn.shape,Bn.hole,e,0,Math.PI*2,Bn.hole,!0),Ot.add(Lu),i||L2(),Up.forEach(o=>{Ot.remove(o),o.geometry.dispose()}),Up=wp(Bn,t,e).map(z2),Up.forEach(o=>Ot.add(o)),i&&r===Bn&&s>e+.01){let o=Math.random(),a=o+Math.PI*2;for(;o<a-.05;){let c=Math.min(a,o+.32+Math.random()*.4);a-c<.2&&(c=a);let l=Gx(Bn.shape,e,s,o,c,Bn.hole,!1),h=(o+c)/2;Ae.add(l),zp.push({g:l,t:-Math.random()*.25,dx:Math.cos(h),dz:Math.sin(h),s:.5+Math.random()*.7,rx:Math.random()-.5,rz:Math.random()-.5,px:Math.cos(h)*e,pz:Math.sin(h)*e}),o=c}}Ke.R.value=e,Ke.hole.value=Bn.hole,Ke.sq.value={circle:0,square:1,trefoil:2}[Bn.shape],O2(Bn.sky)}var ku=new de({color:"#ff5a36",transparent:!0,opacity:.75,depthWrite:!1,toneMapped:!1});function ha(n){if(Js&&(Ot.remove(Js),Js.geometry.dispose(),Js=null),!n)return;let t=[],e=[],i=150;for(let r=0;r<i;r++){let o=t.length/3;for(let a of[0,.55])for(let c of[-.03,.03]){let l=(r+a)/i*2*Math.PI,h=n*Nl(Bn.shape,Math.cos(l),Math.sin(l))+c*.8;t.push(Math.cos(l)*h,.012,Math.sin(l)*h)}e.push(o,o+2,o+1,o+1,o+2,o+3)}let s=new ve;s.setAttribute("position",new Vt(t,3)),s.setIndex(e),Js=new Tt(s,ku),ku.side=Ee,Js.renderOrder=3,Ot.add(Js)}var B2=new Jo(qn),Hl={},Ju=Promise.resolve();function O2(n){if(n===aa)return;aa=n;let t=A2[n];On.color.set(t.c),On.intensity=t.i,On.position.set(...t.sun).normalize().multiplyScalar(36),Vp.color.set(t.water),Ke.shelf.value.set(t.shelf),Ke.amb.value.set(t.amb).multiplyScalar(t.lit),jx.color.copy(D2).multiplyScalar(t.lit),Bx(t.lit*.8),Ae.environmentIntensity=t.env;let e=i=>{aa===n&&(Uu||(Ae.background=i.t),Ae.environment=i.e)};return Hl[n]?e(Hl[n]):(Ae.background||(Ae.background=new gt("#8fb4d0")),Ju=Ip(n).then(i=>{let s=new an(i);s.needsUpdate=!0,s.mapping=Vo,s.colorSpace=Ge,Hl[n]={t:s,e:B2.fromEquirectangular(s).texture},e(Hl[n])}))}var Li=(()=>{let n=7;return()=>(n=n*16807%2147483647)/2147483647})();{let n=new Ci(1,1),t=n.attributes.position;for(let o=0;o<t.count;o++){let a=t.getX(o),c=t.getY(o),l=t.getZ(o),h=1+.22*Math.sin(a*5+1)*Math.sin(l*4)+.12*Math.sin(c*9+a*6);t.setXYZ(o,a*h,Math.min(c*.5,.34)*h,l*h)}n.computeVertexNormals();let e=new qt({color:"#dff0f6",normalMap:Ks,normalScale:new et(1.2,1.2),roughness:.4,emissive:"#1b6a7c",emissiveIntensity:.22});e.onBeforeCompile=o=>{o.uniforms.uT=Ke.t,o.vertexShader=o.vertexShader.replace("#include <common>",`#include <common>
uniform float uT;`).replace("#include <begin_vertex>",`#include <begin_vertex>
#ifdef USE_INSTANCING
 transformed.y += sin(uT * .8 + instanceMatrix[3].x * 2.) * .18; transformed.x += sin(uT * .5 + instanceMatrix[3].z) * position.y * .12;
#endif`)};let i=zr?80:130,s=new Hi(n,e,i),r=new Je;for(let o=0;o<i;o++){let a=Li()*6.283,c=13.5+Math.pow(Li(),1.5)*50,l=.12+Math.pow(Li(),3)*1.1;r.position.set(Math.cos(a)*c,-.44,Math.sin(a)*c),r.scale.set(l,l*(.6+Li()*.6),l*(.6+Li()*.7)),r.rotation.y=Li()*6,r.updateMatrix(),s.setMatrixAt(o,r.matrix)}s.frustumCulled=!1,Ae.add(s)}{let n=new qt({vertexColors:!0,normalMap:Ks,normalScale:new et(1.5,1.5),roughness:.5}),t=new gt("#1f8ea0"),e=new gt("#9fd3e6"),i=new gt("#f3f8fb"),s=new gt;for(let r=0;r<6;r++){let o=new Ci(1,zr?13:20);o.deleteAttribute("uv"),o.deleteAttribute("normal"),o=Dx(o,1e-4);let a=o.attributes.position,c=[],l=r*3.7,h=new D,u=new Pe(new Float32Array(a.count*2),2);o.setAttribute("uv",u);for(let m=0;m<a.count;m++){h.fromBufferAttribute(a,m);let p=0,v=1,M=1.7;for(let R=0;R<5;R++)p+=v*(1-Math.abs(Math.sin(h.x*M+l+R)*Math.cos(h.z*M*1.1+l*2-R)+.5*Math.sin(h.y*M*1.4+R+l))),v*=.5,M*=2.03;let _=.62+.34*p,T=.75+.75*Math.max(0,Math.sin(h.x*1.9+l)*.6+.5),E=h.y>0?h.y*_*T:h.y*.03;a.setXYZ(m,h.x*_,E,h.z*_);let I=Math.round(E*9+Math.sin(h.x*3)*.7)%2?.06:0;s.copy(t).lerp(e,qo.smoothstep(E,-.02,.05)).lerp(i,qo.smoothstep(E,.05,.3)-I),c.push(s.r,s.g,s.b),u.setXY(m,h.x*_*1.2+h.z,E*1.2)}o.setAttribute("color",new Vt(c,3)),o.computeVertexNormals();let f=r/6*6.283+Li()*.7,d=62+Li()*55,x=5+Li()*7,y=new Tt(o,n);y.position.set(Math.cos(f)*d,-.7,Math.sin(f)*d),y.scale.set(x,x*(.7+Li()*.5),x),y.rotation.y=Li()*6,Ae.add(y)}}var k2=(()=>{let n=document.createElement("canvas");n.width=n.height=64;let t=n.getContext("2d"),e=t.createRadialGradient(32,32,2,32,32,31);return e.addColorStop(0,"rgba(2,16,26,.75)"),e.addColorStop(.45,"rgba(2,16,26,.36)"),e.addColorStop(1,"rgba(2,16,26,0)"),t.fillStyle=e,t.fillRect(0,0,64,64),new Un(n)})(),Qu=new de({map:k2,transparent:!0,depthWrite:!1,toneMapped:!1}),Gp=new Nn(1.25,1.25).rotateX(-Math.PI/2);function Ku(){let n=bs(Ji(Gp,Qu,{order:1}));return n.position.y=.008,n}var Hp=sa,Ts=[],ra=[],Le=null,Es=0,e1=(()=>{let n=document.createElement("canvas");n.width=n.height=128;let t=n.getContext("2d");t.font="900 104px Archivo, Arial Black, sans-serif",t.textAlign="center",t.textBaseline="middle",t.lineWidth=16,t.lineJoin="round",t.strokeStyle="rgba(20,40,90,.85)",t.strokeText("?",64,70),t.fillStyle="#fff",t.fillText("?",64,70);let e=new Un(n);return e.colorSpace=Ge,e})(),Vu=document.createElement("canvas");Vu.width=Vu.height=256;var ju=new Un(Vu);ju.colorSpace=Ge;ju.anisotropy=4;function n1(){let n=Vu.getContext("2d"),t=5,e=()=>(t=t*16807%2147483647)/2147483647;for(let s=0;s<4;s++){n.fillStyle=["#b98a58","#c4976a","#ae7f50","#bd9060"][s],n.fillRect(0,s*64,256,64);for(let r=0;r<26;r++){n.strokeStyle=`rgba(70,42,20,${.06+e()*.16})`,n.lineWidth=.8+e()*1.6;let o=s*64+e()*64;n.beginPath(),n.moveTo(0,o),n.bezierCurveTo(80,o+e()*8-4,170,o+e()*8-4,256,o),n.stroke()}n.fillStyle="rgba(40,22,10,.6)",n.fillRect(0,s*64-2,256,4)}let i=34;n.fillStyle="#d8321e",n.fillRect(0,0,256,i),n.fillRect(0,256-i,256,i),n.fillRect(0,0,i,256),n.fillRect(256-i,0,i,256),n.strokeStyle="rgba(80,10,4,.55)",n.lineWidth=3,n.strokeRect(i,i,256-2*i,256-2*i),n.strokeRect(1.5,1.5,253,253);for(let s=0;s<70;s++){n.fillStyle=`rgba(196,150,104,${.25+e()*.5})`;let r=e()*4|0,o=e()*256,a=e()*i,c=2+e()*9;n.fillRect(r<2?o:r===2?a:256-a,r===0?a:r===1?256-a:o,r<2?c:1.6,r<2?1.6:c)}for(let s of[17,239])for(let r of[17,239])n.fillStyle="#5a1a10",n.beginPath(),n.arc(s,r,6.5,0,7),n.fill(),n.fillStyle="#d9d2c4",n.beginPath(),n.arc(s-1,r-1,4.6,0,7),n.fill();n.font="400 176px Bagel, Archivo, sans-serif",n.textAlign="center",n.textBaseline="alphabetic",n.lineJoin="round",n.lineWidth=22,n.strokeStyle="#0b2b3c",n.strokeText("?",128,190),n.fillStyle="#fffdf6",n.fillText("?",128,190),ju.needsUpdate=!0}var V2=new Ei({map:e1,transparent:!0,depthWrite:!1,toneMapped:!1});n1();document.fonts?.load?.("400 176px Bagel","?").then(n1,()=>{});var i1=new qt({map:ju,roughness:.72}),Gu=new qt({color:"#f4f9fc",roughness:.85,normalMap:Ks,normalScale:new et(.5,.5)}),Qi=(n,t,e,i,s,r,o)=>{let a=new ae(n,14,10),c=a.attributes.position;for(let l=0;l<c.count;l++){let h=1+.1*Math.sin(c.getX(l)/n*5+s*9)*Math.sin(c.getZ(l)/n*4+o*7);c.setXYZ(l,c.getX(l)*t*h,c.getY(l)*e*h,c.getZ(l)*i*h)}return a.computeVertexNormals(),a.translate(s,r,o),a},G2=new Ms(.78,.78,.78,3,.045),Ss=.39,H2=pi([Qi(.12,1.5,.24,.7,-.27,Ss,-.31),Qi(.1,1.7,.2,.55,.02,Ss,-.34),Qi(.13,1.1,.3,.9,.3,Ss,-.29),Qi(.09,.6,.26,1.5,.345,Ss,-.04),Qi(.08,.6,.22,1.3,-.35,Ss,-.06),Qi(.075,1.4,.24,.7,-.26,Ss,.335),Qi(.055,.5,1.5,.4,.385,Ss-.06,-.2),Qi(.05,.5,1.4,.4,-.18,Ss-.05,-.385),Qi(.045,.9,1.5,.4,-.29,Ss-.05,.385)]),W2=pi(Array.from({length:11},(n,t)=>{let e=t/11*6.283,i=.5+.05*Math.sin(t*2.4);return Qi(.2+.05*Math.sin(t*4.1),1.15,.42,1.15,Math.cos(e)*i,-.02,Math.sin(e)*i)}));function Xl(n){let t=(n||[]).map(e=>e[1]+","+e[2]);Ts=Ts.filter(e=>t.includes(e.key)||(Ot.remove(e),!1));for(let[,e,i]of n||[]){if(Ts.some(u=>u.key===e+","+i))continue;let s=new ie,r=new ie,o=new ie,a=new Tt(G2,i1),c=new Tt(H2,Gu),l=new Tt(W2,Gu),h=new Tt(Gp,Qu);for(let u of[a,c])u.castShadow=u.receiveShadow=!0,r.add(u);l.receiveShadow=!0,h.renderOrder=1,h.position.y=.009,h.scale.setScalar(1.5),o.add(l,h),s.add(r,o),s.box=r,s.base=o,s.position.set(e,0,i),s.key=e+","+i,s.born=Ke.t.value+Ts.length*.12,s.tilt=Math.sin(e*7+i*3)*.35,Ot.add(s),Ts.push(s)}}var Hu=["#ff5fa2","#ffb03a","#fff06a","#5fe08c","#49c2ff","#a98bff"].map(n=>new gt(n)),Bp=[];function s1(n,t){let e=Ts.findIndex(s=>s.key===n+","+t);if(e<0)return;let i=Ts[e];Ts.splice(e,1),i.t=0,i.base.visible=!1,i.box.position.y=.39,Bp.push(i),o1(n,.4,t,14,2.6,r1)}var r1=["#d8321e","#c4976a","#f4f9fc","#ffc51f","#b98a58","#f4f9fc"].map(n=>new gt(n));function o1(n,t,e,i,s,r=Hu){for(;i--;)un(n,t,e,Xe()*s*1.6,1.2+Math.random()*s,Xe()*s*1.6,.13,.75,r[i%6])}function a1(n,t,e,i){if(n===1)for(let s of[-1,1])un(t+s*.2,e+1.15,i,s*(1+Math.random()),1.4+Math.random(),Xe()*.8,.1,.7,Hu[4],9);else if(n===0)un(t+Xe()*.8,e+1.5,i+Xe()*.8,Xe()*2,2+Math.random()*1.5,Xe()*2,.1,.9,Hu[Math.random()*6|0],5);else{let s=Math.random()*6.283;un(t+Math.cos(s)*.6,e+.08,i+Math.sin(s)*.6,Math.cos(s)*3,1+Math.random(),Math.sin(s)*3,.14,.5)}}function ql(n=0,t=0,e=70){for(;e--;)un(n+Xe()*7,3+Math.random()*2.5,t+Xe()*7,Xe()*2,1+Math.random()*2.5,Xe()*2,.16,2.2,Hu[e%6],2.2)}var X2=(()=>{let n=document.createElement("canvas");n.width=n.height=256;let t=n.getContext("2d");t.translate(128,128),t.lineCap="round";for(let i=0;i<3;i++){t.rotate(2.0944);for(let s=0;s<40;s++){let r=s/40,o=r*3.6,a=18+r*98,c=(s+1.2)/40*3.6,l=18+(s+1.2)/40*98;t.strokeStyle=`rgba(255,255,255,${Math.sin(r*Math.PI)**.7})`,t.lineWidth=5+15*Math.sin(r*Math.PI),t.beginPath(),t.moveTo(Math.cos(o)*a,Math.sin(o)*a),t.lineTo(Math.cos(c)*l,Math.sin(c)*l),t.stroke()}}return new Un(n)})(),l1=new de({map:X2,color:"#b78bff",transparent:!0,depthWrite:!1,toneMapped:!1}),q2=new Nn(2.7,2.7).rotateX(-Math.PI/2),Op=[];function c1(n,t,e){let i=new Tt(q2,l1);i.position.set(n,.022,t),i.renderOrder=3,i.t=0,i.life=e,i.scale.setScalar(.01),Ot.add(i),Op.push(i)}function h1(n,t,e,i){un(n+Xe()*.5,t,e+Xe()*.5,Xe()*1.2,Xe(),Xe()*1.2,.15,.55,i,1.5)}var Y2=new Wi(.8,1,72).rotateX(-Math.PI/2),Du=[];function tf(n,t,e=Yt.blastR,i="#ffffff"){for(let s=0;s<2;s++){let r=new Tt(Y2,new de({color:s?"#ffb060":i,transparent:!0,depthWrite:!1,toneMapped:!1,side:Ee}));r.position.set(n,.04+s*.01,t),r.renderOrder=5,r.t=-s*.07,r.R=e*(1-s*.2),r.scale.setScalar(.01),Ot.add(r),Du.push(r)}for(let s=0;s<64;s++){let r=s/64*6.283,o=4+Math.random()*4;un(n+Math.cos(r)*.4,.12,t+Math.sin(r)*.4,Math.cos(r)*o,1+Math.random()*2.6,Math.sin(r)*o,.17,.7)}}var Hx=(()=>{let n=new se(.95,.74,.42,11,2),t=n.attributes.position;for(let e=0;e<t.count;e++){let i=t.getX(e),s=t.getZ(e),r=Math.atan2(s,i),o=1+.09*Math.sin(r*3+1)+.06*Math.sin(r*7);t.setX(e,i*o),t.setZ(e,s*o),t.getY(e)>.1&&t.setY(e,.21+.02*Math.sin(r*4))}return n.computeVertexNormals(),n})();function u1(){let n=new ie,t=new Tt(Hx,kp),e=new Tt(Hx,Gu);return e.scale.set(.93,.3,.93),e.position.y=.16,t.castShadow=!0,e.receiveShadow=!0,n.add(t,e),Ae.add(n),n}var Wp=n=>Ae.remove(n);function f1(){let n=new ie,t=new qt({color:"#8d99a6",roughness:.35,normalMap:Ks,normalScale:new et(.25,.25)}),e=new qt({color:"#0b0a0c",roughness:.12}),i=new qt({color:"#e9edf0",roughness:.5}),s=new de({color:"#fff"}),r=(u,f,d,x,y,m=1,p=1,v=1,M=a)=>{let _=new Tt(u,f);return _.position.set(d,x,y),_.scale.set(m,p,v),_.castShadow=!0,M.add(_),_},o=new ae(1,28,22),a=new ie;r(o,t,0,-.35,0,.55,.95,.52),r(o,t,0,.62,.06,.43,.38,.42),r(o,i,-.13,.52,.4,.17,.13,.14),r(o,i,.13,.52,.4,.17,.13,.14),r(o,e,0,.62,.49,.075,.055,.05);for(let u of[-1,1]){r(o,e,u*.2,.72,.36,.085,.1,.06),r(o,s,u*.2-.025,.76,.41,.026,.03,.02);for(let d=0;d<3;d++){let x=r(new se(.006,.003,.34,5),i,u*.32,.5+d*.035,.43);x.rotation.z=Math.PI/2+u*(.18-d*.16)}let f=r(o,t,u*.55,.02,.12,.1,.3,.18);f.rotation.z=u*.9}let c=new Tt(new ps(.78,30).rotateX(-Math.PI/2),new qt({color:"#04202e",roughness:.06})),l=new Tt(new Te(.8,.09,8,26).rotateX(Math.PI/2),new qt({color:"#e9f6fb",roughness:.5,normalMap:Ks}));c.position.y=.012,l.scale.y=.7;let h=new Tt(new Wi(Yt.sealR-.07,Yt.sealR,60).rotateX(-Math.PI/2),new de({color:"#ffd23f",transparent:!0,opacity:.8,depthWrite:!1,toneMapped:!1}));return h.position.y=.013,h.renderOrder=2,n.add(a,c,l,h),n.body=a,n.warn=h,n.visible=!1,Ot.add(n),n}function Xp(n){n&&!Le&&(Le=f1()),Le&&(Es>0&&!n||(Le.visible=!!n,n&&(Le.position.set(n[0],0,n[1]),Le.soon=n[2]===0,Le.warn.visible=!0,Es=0)))}function d1(){if(!Le)return;Le.visible=!0,Es=2.6,Le.warn.visible=!1;let{x:n,z:t}=Le.position;for(let e=0;e<60;e++){let i=Math.random()*6.28;un(n+Math.cos(i)*.5,.1,t+Math.sin(i)*.5,Math.cos(i)*2.6,2+Math.random()*5,Math.sin(i)*2.6,.16,.9)}}function p1(){Es=0,Le&&(Le.visible=!1)}var m1=0,g1={value:new D(0,0,0)},Np=new gt,Gl=0,Uu=!1;function Yl(n,t){m1=n,g1.value.set(t?t[0]*3.2:n===2?5:0,t?t[1]*3.2:n===2?2:0,n===2?1:t?.35:0),nf.geometry.setDrawRange(0,n===2?$p:n===1?420:240)}function As(n,t){let e=Math.hypot(n,t)||1;return la*Nl(Bn.shape,n/e,t/e)}var Z2=[new _l([[0,.42],[.2,.43],[.34,.4],[.43,.34],[.47,.25],[.46,.16],[.5,.08],[.5,0]].reverse().map(([n,t])=>new et(n,t)),40),new Te(.445,.045,10,40).rotateX(Math.PI/2).translate(0,.24,0),new se(.17,.19,.05,28).translate(0,.435,0)],x1=[new qt({color:"#d8203c",roughness:.42}),new qt({color:"#f3f3ef",roughness:.5}),new qt({color:"#f3f3ef",roughness:.5})];function ef(n){let t=i=>i[0]+","+i[1],e=new Set((n||[]).map(t));ra=ra.filter(i=>e.has(i.key)||(Ot.remove(i),!1));for(let i of n||[]){let s=ra.find(o=>o.key===t(i));if(s)continue;s=new ie,Z2.forEach((o,a)=>{let c=new Tt(o,x1[a]);c.castShadow=c.receiveShadow=!0,s.add(c)});let r=new Tt(Gp,Qu);r.scale.setScalar(1.15),r.position.y=.009,r.renderOrder=1,s.add(r),s.position.set(i[0],0,i[1]),s.key=t(i),s.pop=1,Ot.add(s),ra.push(s)}}function y1(n,t){let e=ra.find(i=>Math.hypot(i.position.x-n,i.position.z-t)<.1);e&&(e.pop=1)}function $2(n,t){for(let e=Du.length;e--;){let i=Du[e];i.t+=t;let s=i.t/.5;if(s>=1){Ot.remove(i),i.material.dispose(),Du.splice(e,1);continue}s<=0||(i.scale.setScalar(i.R*(1-Math.pow(1-s,3))),i.material.opacity=.95*(1-s*s))}if(Op=Op.filter(e=>(e.t+=t,e.t>e.life?(Ot.remove(e),!1):(e.rotation.y+=t*9,e.scale.setScalar(Math.max(.01,Math.min(1,e.t*6)*Math.min(1,(e.life-e.t)*5))),!0))),Bp=Bp.filter(e=>{e.t+=t;let i=e.t/.5;if(i>=1)return Ot.remove(e),o1(e.position.x,1.7,e.position.z,34,3.4,r1),!1;let s=i<.55?1+.5*Math.sin(i/.55*1.571):1.5*(1-Math.pow((i-.55)/.45,2));return e.scale.setScalar(Math.max(.01,s)),e.box.position.y=(.39+1.4*Math.sin(Math.min(1,i*1.3)*1.571))/Math.max(.6,s),e.box.rotation.y+=t*(10+26*i),e.box.rotation.x+=t*7,!0}),Ts.forEach((e,i)=>{let s=n-e.born;e.visible=s>0;let r=Math.min(1,s/.42),o=6*(1-r*r),a=Math.max(0,s-.42),c=(n*.55+i*.37+e.tilt)%1,l=a>1&&c<.16?Math.sin(c/.16*Math.PI):0,h=a<.5?-.24*Math.exp(-a*9)*Math.cos(a*26)*(r<1?0:1):c>.16&&c<.3?-.07*Math.sin((c-.16)/.14*Math.PI):0;if(r===1&&!e.hit){e.hit=!0;for(let u=0;u<14;u++){let f=Math.random()*6.283;un(e.position.x+Math.cos(f)*.45,.08,e.position.z+Math.sin(f)*.45,Math.cos(f)*2.4,.8+Math.random()*1.4,Math.sin(f)*2.4,.15,.5)}}e.box.position.y=.39*(1+h)+o+l*.17,e.box.scale.set(1-h*.5,1+h,1-h*.5),e.box.rotation.set(0,Math.PI/2-Q.az+e.tilt+l*.12*Math.sin(n*40),l*.1*Math.sin(n*34)),e.base.scale.setScalar(r<1?.01:Math.min(1,.35+a*5))}),Le?.visible){if(Es>0){Es-=t;let e=Math.min(1,(2.6-Es)*5)*Math.min(1,Math.max(0,Es)*2.2);Le.body.position.y=-1.5+1.75*e,Le.body.rotation.y=Math.sin(n*5)*.5,Es<=0&&(Le.visible=!1)}else Le.body.position.y=Le.soon?-.78+.07*Math.sin(n*9):-1.12+.05*Math.sin(n*3),Le.warn.material.opacity=Le.soon?.55+.4*Math.sin(n*11):.3;Le.body.rotation.y||=0}if(Gl+=((m1===2?1:0)-Gl)*Math.min(1,t*1.2),Gl>.02){let e=We.position.length(),i=aa==="night";Np.set(i?"#31506b":aa==="dusk"?"#cdbcc8":"#dfeaf1"),Uu=!0,Ae.fog.color.copy(Np),Ae.fog.near=e-la*.15+(1-Gl)*60,Ae.fog.far=e+la*.72+(1-Gl)*160,Ae.background=Np}else Uu&&(Uu=!1,Ae.fog.near=1e5,Ae.fog.far=2e5,Ae.background=Hl[aa]?.t||Ae.background);ra.forEach(e=>{e.pop=Math.max(0,e.pop-t*2.2);let i=1+.28*Math.sin(e.pop*14)*e.pop;e.scale.set(i,2-i,i)})}var ua=620,oa=new Float32Array(ua*3).fill(-99),Wu=new Float32Array(ua*2),qp=[],Wx=0;for(let n=0;n<ua;n++)qp.push([0,0,0,0,1]);var Fr=new ve;Fr.setAttribute("position",new Pe(oa,3));Fr.setAttribute("k",new Pe(Wu,2));var _1=new Float32Array(ua*3).fill(1);Fr.setAttribute("c",new Pe(_1,3));var Yp={value:600},Zp=new zo(Fr,new Xn({transparent:!0,depthWrite:!1,uniforms:{s:Yp},vertexShader:"attribute vec2 k;attribute vec3 c;varying vec3 vc;varying float a;uniform float s;void main(){a=k.y;vc=c;vec4 m=modelViewMatrix*vec4(position,1.);gl_PointSize=k.x*s/-m.z;gl_Position=projectionMatrix*m;}",fragmentShader:"varying float a;varying vec3 vc;void main(){float d=length(gl_PointCoord-.5);gl_FragColor=vec4(vc,a*smoothstep(.5,.08,d));}"}));Zp.frustumCulled=!1;Zp.renderOrder=5;Ae.add(Zp);var J2=new gt(.93,.97,1);function un(n,t,e,i,s,r,o,a,c=J2,l=7){let h=Wx=(Wx+1)%ua;oa.set([n,t,e],h*3),qp[h]=[i,s,r,a,a,l],c.toArray(_1,h*3),Wu[h*2]=o,Wu[h*2+1]=.8}var Xe=()=>Math.random()-.5;function yn(n,t,e,i,s=1,r=1){for(;s--;)un(n+Xe()*.4,.05,t+Xe()*.4,e*.25+Xe()*2*r,.4+Math.random()*1.7*r,i*.25+Xe()*2*r,.05+Math.random()*.13,.35+Math.random()*.4)}var Xx=0,v1=-99;function Q2(n,t){v1=Ke.t.value,Ke.rip.value[Xx=(Xx+1)%4].set(n,t,Ke.t.value,0)}function Di(n,t){Q2(n,t);for(let e=0;e<46;e++){let i=Math.random()*6.28,s=.2+Math.random()*.35;un(n+Math.cos(i)*s,-.35,t+Math.sin(i)*s,Math.cos(i)*1.5,2+Math.random()*4.2,Math.sin(i)*1.5,.08+Math.random()*.2,.6+Math.random()*.6)}}var $p=1100,M1=new Float32Array($p*3);for(let n=0;n<$p;n++)M1.set([Xe()*34,Math.random()*14,Xe()*34],n*3);var Jp=new ve;Jp.setAttribute("position",new Pe(M1,3));var nf=new zo(Jp,new Xn({transparent:!0,depthWrite:!1,uniforms:{t:Ke.t,s:Yp,w:g1},vertexShader:"uniform float t,s;uniform vec3 w;varying float a;void main(){vec3 p=position;p.y=mod(p.y-t*(.6+fract(p.x*7.)*.5+w.z*2.),14.);p.x+=sin(t*.6+p.z)*.7+t*(.5+w.x);p.z+=t*w.y;p.x=mod(p.x+17.,34.)-17.;p.z=mod(p.z+17.,34.)-17.;vec4 m=modelViewMatrix*vec4(p,1.);a=smoothstep(2.,5.,-m.z)*smoothstep(0.,1.,p.y);gl_PointSize=(.03+.04*fract(position.z*5.))*(1.+w.z)*s/-m.z+.6;gl_Position=projectionMatrix*m;}",fragmentShader:"varying float a;void main(){gl_FragColor=vec4(1.,1.,1.,a*.75*smoothstep(.5,.1,length(gl_PointCoord-.5)));}"}));nf.frustumCulled=!1;Jp.setDrawRange(0,240);nf.renderOrder=6;Ae.add(nf);var qx=new D,Yx=new D,Q={track:null,intro:1,dip:0,dv:0,mode:"home",az:Math.PI/2,shake:0,focus:null},le={p:.16,d:13,az:1.2,fov:50,ty:1,tx:0,tz:0},Qs=0,ws=0,Xu=1,ji={fps:60,scale:1},K2=devicePixelRatio||1,Qp=[{pr:2,sh:2048,mir:1,ev:1},{pr:1.75,sh:1024,mir:1,ev:1},{pr:1.5,sh:1024,mir:1,ev:1},{pr:1.25,sh:1024,mir:1,ev:2},{pr:1,sh:512,mir:0,ev:2}],Wl=Qp.length-1,Ki=1,Kp="auto",Ur=.016,Nr=0,qu=0,Nu=0,b1=0,Fu=!1,j2=0;function Yu(n){Ki=Math.max(0,Math.min(Wl,n));let t=Qp[Ki];Xu=Math.min(K2,t.pr),Dr.mirror=!!t.mir,On.shadow.mapSize.x!==t.sh&&(On.shadow.mapSize.set(t.sh,t.sh),On.shadow.map?.dispose(),On.shadow.map=null),ji.level=Ki}function jp(n,t){Kp=n,Fu=!1,b1=Nu=Nr=0,Ur=.016,qu=1,Yu(n==="sharp"?0:n==="smooth"?Wl-1:t!==void 0?Math.max(zr?1:0,t-1):zr?1:0)}async function tT(){if(Kp!=="auto")return;let n=qn.getContext(),t=new Uint8Array(4),e=()=>{let i=performance.now();return sf(i/1e3,0),n.readPixels(0,0,1,1,n.RGBA,n.UNSIGNED_BYTE,t),performance.now()-i};for(;;){e();let i=[e(),e(),e(),e()].sort((r,o)=>r-o),s=i[1];if(ji.ms=s,s<10.5||Ki===Wl)break;Yu(s>60?Wl:Ki+(s>19?2:1)),await new Promise(r=>setTimeout(r,8))}ji.onLevel?.(Ki),Ur=.016,Nr=0,qu=0}function eT(n){if(!(Kp!=="auto"||n>.24||Fu||!n)&&(Ur+=(n-Ur)*.08,!((qu+=n)<.8)&&(Nr=Ur>.0188?Nr+n:Math.max(0,Nr-n*2),!(Nr<.6)))){if(Nr=0,qu=-.4,Nu&&Ur>Nu*.93&&++b1>1){Yu(zr?1:0),Fu=!0;return}Nu=Ur,Ki<Wl?(Yu(Ki+1),ji.onLevel?.(Ki)):Fu=!0}}function S1(){let n=innerWidth,t=innerHeight;n===Qs&&t===ws&&qn.getPixelRatio()===Xu||(Qs=n,ws=t,qn.setPixelRatio(Xu),qn.setSize(n,t,!1),We.aspect=n/t)}function sf(n,t){S1(),Ke.t.value=n;let e=Qs/ws,i=Q.mode==="lobby",s=Q.mode==="home"||i,r=e>1&&innerHeight<560,o=s&&!r?Math.max(0,780-innerHeight)/116:0,a=Q.mode==="replay"||Q.mode==="dress",c=Q.mode==="replay"?{p:.34,fov:e<1?58:40}:Q.mode==="dress"?{p:.16,fov:e<1?50:36}:Q.mode==="cards"?{p:e<1?.92:.8,fov:e<1?46:38}:s?{p:.315,fov:e<1?56:42}:Q.mode==="aim"?{p:.92,fov:e<1?50:38}:{p:e<1?.5:.42,fov:e<1?58:42};Q.intro=Math.min(1,Q.intro+t/2);let l=1-Math.exp(-t*(Q.mode==="replay"?7:2.6*Math.min(1,.3+Q.intro*1.6)));le.p+=(c.p-le.p)*l,le.fov+=(c.fov-le.fov)*l;let h=Math.tan(le.fov*Math.PI/360),u=Math.max(la,4.2)*(Bn.shape==="square"?1.08:1.06)+.5,f=Q.mode==="cards"?Math.max(4.05/(h*e),4.6/h)*1.02:Q.mode==="replay"?e<1?8.5:7:Q.mode==="dress"?4.6:s?i?Math.max(5.7/(2*h*e)+4.1,e<1?12:14):Math.max(7/(2*h*e),e<1?11:13.5)+Math.min(2,o)*2:Math.max(u/(h*e),u*Math.sin(le.p)*1.42/h)+u*.1;le.d+=(f-le.d)*l;let d=s?Math.PI/2+Math.sin(n*.23)*(i?.05:.11):Q.az;{let x=((d-le.az+Math.PI)%(2*Math.PI)+2*Math.PI)%(2*Math.PI)-Math.PI;le.az+=x*l}le.ty+=((Q.mode==="dress"?e<1?-.15:.6:a?.4:s?i?e<1?-1.15-Math.max(0,780-innerHeight)*.0062:-.2:(e<1?-.75:0)-Math.min(2,o)*.5:0)-le.ty)*l,le.tx+=((a&&Q.focus?Q.focus[0]:0)-le.tx)*l,le.tz+=((a&&Q.focus?Q.focus[1]:0)-le.tz)*l,Q.shake*=Math.exp(-t*7),We.fov=le.fov,s&&r?We.setViewOffset(Qs,ws,Qs*.2,0,Qs,ws):Q.mode==="cards"?We.setViewOffset(Qs,ws,0,ws*(e<1?.075:.1),Qs,ws):We.view?.enabled&&We.clearViewOffset(),We.position.set(le.tx+Math.cos(le.az)*Math.cos(le.p)*le.d+Xe()*Q.shake,Math.sin(le.p)*le.d+Xe()*Q.shake,le.tz+Math.sin(le.az)*Math.cos(le.p)*le.d);{let x=Q.track;x?(We.position.lerp(qx.set(...x.p),x.w),Yx.set(le.tx,le.ty,le.tz).lerp(qx.set(...x.l),x.w),We.lookAt(Yx),We.fov=le.fov+9*x.w):We.lookAt(le.tx,le.ty,le.tz)}We.updateProjectionMatrix(),Yp.value=ws*Xu/(2*h);for(let x=0;x<ua;x++){let y=qp[x];if(y[3]<=0)continue;y[3]-=t,y[1]-=(y[5]||7)*t;let m=x*3;oa[m]+=y[0]*t,oa[m+1]+=y[1]*t,oa[m+2]+=y[2]*t,Wu[x*2+1]=Math.max(0,y[3]/y[4])*.85,y[3]<=0&&(oa[m+1]=-99)}Fr.attributes.position.needsUpdate=Fr.attributes.k.needsUpdate=Fr.attributes.c.needsUpdate=!0,zp=zp.filter(x=>{x.t+=t;let y=Math.max(0,x.t);if(y>3.4)return t1(x.g),!1;let m=y*x.s;return x.g.position.set(x.dx*m*.9,-.02*y-Math.max(0,y-.5)**2*.22,x.dz*m*.9),x.g.rotation.set(x.rx*.12*y,0,x.rz*.12*y),!0});for(let x=0;x<2;x++)Q.dv+=(-Q.dip*70-Q.dv*7)*t/2,Q.dip+=Q.dv*t/2;Ot.position.y=Math.sin(n*.7)*.022+Math.max(-.16,Q.dip),Ot.rotation.set(Math.sin(n*.53)*.0045,0,Math.sin(n*.61+1)*.0045),Ou&&++P2%3===0&&(Zu.needsUpdate=!0,Ou=!1),$2(n,t),Js&&(ku.opacity=.42+.16*Math.sin(n*3)),Ke.on.value=n-v1<4?1:0,Dr.near=s||a,Dp(),qn.shadowMap.needsUpdate=++j2%Qp[Ki].ev===0,qn.render(Ae,We),eT(t)}var Zx=new wr,nT=new ui(new D(0,1,0),0),Fp=new D;function rf(n,t){return Zx.setFromCamera({x:n/innerWidth*2-1,y:1-t/innerHeight*2},We),Zx.ray.intersectPlane(nT,Fp)?[Fp.x,Fp.z]:null}$x.addEventListener("webglcontextlost",n=>{n.preventDefault(),setTimeout(()=>location.reload(),400)});function w1(){Q.intro=0}async function T1(n=[],t=()=>{}){let e=()=>new Promise(a=>setTimeout(a,12));await Ju;let i=0;for(let a of Iu)qn.initTexture(a),t(++i/Iu.length*.5),await e();let s=new ie,r=new mn(.01,.01,.01);s.position.y=-30;for(let a of[i1,Gu,l1,new de({transparent:!0,depthWrite:!1,toneMapped:!1,side:Ee}),Qu,ku,kp,...x1,...n]){let c=new Tt(r,a),l=new Hi(r,a,1);c.castShadow=l.castShadow=!a.transparent,s.add(c,l)}s.add(new Ai(V2),new Ai(new Ei({map:e1,transparent:!0,depthWrite:!1,depthTest:!1,toneMapped:!1,fog:!1})),new Tt(r,new de({side:Ee,transparent:!0,depthWrite:!1,toneMapped:!1})),new Tt(r,new de({transparent:!0,depthWrite:!1,toneMapped:!1}))),Ae.add(s),iT(),Le.visible=!0;let o=Q.mode;S1();for(let a of["aim",o])Q.mode=a,Dr.near=a!=="aim",Dp();t(.55);try{await Promise.race([qn.compileAsync(Ae,We),new Promise(a=>setTimeout(a,5e3))])}catch{}t(.8),await e(),s.position.y=0;for(let a of s.children)a.frustumCulled=!1;for(let a of["aim",o])Q.mode=a,sf(performance.now()/1e3,0),t(a==="aim"?.9:1),await e();Ae.remove(s),Le.visible=!1,Q.mode=o,Q.shake=0,await tT()}function iT(){Le||(Le=f1()),Le.visible=!1}var tr=.9,nm=new qt({vertexColors:!0,roughness:.62}),lf=new qt({vertexColors:!0,roughness:.16}),fn=()=>Math.random()-.5,rn=(n,t,e)=>{let i=Math.min(1,Math.max(0,(e-n)/(t-n)));return i*i*(3-2*i)},De=n=>new gt(n),im=De("#d0121b"),sT=De("#8f0710"),js=De("#f7f1df"),rT=[De("#1a1e26"),De("#ffffff"),De("#c9d2da")],GC=De("#eef2f5"),_n=(n,t)=>{let e=n.attributes.position,i=new Float32Array(e.count*3),s=new gt;for(let r=0;r<e.count;r++)typeof t=="function"?t(s,e.getX(r),e.getY(r),e.getZ(r)):s.copy(t),s.toArray(i,r*3);return n.setAttribute("color",new Pe(i,3)),n},ce=(n,t,e,i,s,r=s,o=s,a=0,c=0)=>_n(new ae(1,22,16).scale(s,r,o).rotateX(a).rotateZ(c).translate(t,e,i),n),Rs=(n,t,e,i,s,r,o=0,a=0,c=7)=>_n(new xn(s,r,c).rotateX(o).rotateZ(a).translate(t,e,i),n),Ui=(n,t=nm)=>{let e=new Tt(pi(n),t);return e.castShadow=!0,e},ts=(n,t,e,i,s)=>(n.position.set(t,e,i),s.add(n),n);function oT(){let n=new ie,t=new ie,e=De("#f3ecd9"),i=De("#dccfae"),s=De("#15161a"),r=De("#ffffff"),o=De("#c2434d");n.add(t),ts(Ui([ce(e,0,1.02,-.12,.56,.55,.9),ce(e,0,1.12,.5,.5,.52,.5),ce(e,0,1.03,-.75,.55,.54,.5),ce(e,0,1.2,.82,.34,.36,.42,-.4),ce(e,0,1.12,-1.22,.1,.09,.1)]),0,0,0,t);let a=ts(new ie,0,1.36,1.12,t);ts(Ui([ce(e,0,.06,.05,.32,.3,.34),ce(e,0,.02,.36,.19,.13,.27),ce(s,0,.1,.61,.075,.055,.05),...[-1,1].flatMap(h=>[ce(e,h*.24,.32,-.05,.1,.1,.06),ce(i,h*.24,.32,-.005,.06,.06,.03),ce(r,h*.135,.17,.295,.062,.066,.045),ce(s,h*.125,.165,.335,.03,.034,.02),_n(new mn(.15,.035,.05).rotateZ(h*.5).translate(h*.13,.25,.32),s),Rs(r,h*.1,-.1,.52,.028,.11,Math.PI)]),...[-.05,0,.05].map(h=>Rs(r,h,-.095,.56,.02,.06,Math.PI))]),0,0,0,a);let c=ts(Ui([ce(e,0,-.03,.24,.15,.06,.25),ce(o,0,.015,.24,.115,.035,.2),...[-1,1].flatMap(h=>[Rs(r,h*.085,.06,.42,.024,.09),Rs(r,h*.1,.05,.3,.018,.055)])]),0,-.13,.1,a),l=[[-.3,.62],[.3,.62],[-.31,-.72],[.31,-.72]].map(([h,u])=>ts(Ui([ce(e,0,-.3,0,.2,.46,.23),ce(e,0,-.76,.08,.2,.13,.27),...[-1,0,1].map(f=>Rs(s,f*.09,-.8,.35,.028,.12,Math.PI/2))]),h,.87,u,t));return n.b=t,n.head=a,n.jaw=c,n.legs=l,n}function aT(){let n=new ie,t=De("#0e1218"),e=De("#f4f7f8"),i=De("#b93a48"),s=h=>.92*Math.pow(Math.sin(Math.min(1,.06+h*.94)*Math.PI*.5),.62),r=(h,u,f)=>{let d=new se(1,1,1,40,22,!0,f?Math.PI/2:-Math.PI/2,Math.PI),x=d.attributes.position;for(let y=0;y<x.count;y++){let m=.5-x.getY(y),p=s(m)*(f?.82:1);x.setXYZ(y,x.getX(y)*p*.86,h+(u-h)*m,x.getZ(y)*p)}return d.computeVertexNormals(),d},o=(h,u,f,d)=>{let x=Math.hypot((f+1.02)/.3,(Math.atan2(d,Math.abs(u))-.35)/.3)<1;h.copy(x?e:t)},a=new ae(1,40,30),c=a.attributes.position;for(let h=0;h<c.count;h++){let u=c.getY(h);c.setXYZ(h,c.getX(h)*.8,u*(u>0?.55:2.6)-1.6,c.getZ(h)*.92)}a.computeVertexNormals(),ts(Ui([_n(a,(h,u,f,d)=>h.copy(d<-.3+.22*Math.sin(f*2.4)?e:t)),Rs(t,0,-2.3,1.15,.42,1.25,.75,0,5),...[-1,1].map(h=>ce(t,h*.98,-2.1,0,.5,.24,.1,0,h*-.7))],lf),0,0,0,n);let l=h=>{let u=new ie,f=h?-1:1,d=[];for(let v=0;v<13;v++){let M=v/12*Math.PI,_=h?.68:.72;d.push(Rs(e,Math.cos(M)*_,1-.12*Math.abs(Math.cos(M)),f*Math.sin(M)*_*1.05,.07,.24,0,0))}let x=r(1.05,0,!1);h&&x.rotateY(Math.PI);let y=Ui([x.clone(),...d].map((v,M)=>M?v:_n(v,h?e:(_,T,E,I)=>_.copy(Math.hypot((E-.3)/.2,(Math.abs(T)-.62)/.16)<1?e:t))),lf);y.material=tm,u.add(y);let m=x.clone().scale(.93,1,.93),p=new Tt(_n(m,i),tm);return u.add(p),ts(u,0,-1.2,0,n)};n.up=l(!1),n.lo=l(!0);for(let h of[-1,1])ts(Ui([ce(De("#ffffff"),0,0,0,.1,.1,.06),ce(t,0,0,.05,.05,.055,.03)],lf),h*.7,.25,.42,n.up).rotation.y=h*.9;return n}var tm=new qt({vertexColors:!0,roughness:.25,side:Ee});function lT(){let n=new ie,t=De("#5b3f2a"),e=De("#2b1d14"),i=De("#a97b4d"),s=De("#f0a51f"),r=De("#ffffff");return ts(Ui([ce(t,0,0,0,.42,.4,.78),ce(i,0,-.1,.2,.36,.33,.55),ce(t,0,.2,.78,.27,.27,.29),_n(new xn(.11,.38,10).rotateX(Math.PI/2).translate(0,.17,1.18),s),Rs(s,0,.08,1.33,.055,.17,Math.PI),...[-2,-1,0,1,2].map(o=>ce(e,o*.14,.02,-.98,.1,.03,.42,0,0)),...[-1,1].flatMap(o=>[ce(r,o*.16,.27,.97,.07,.075,.05),ce(e,o*.15,.27,1.012,.034,.04,.022),_n(new mn(.17,.04,.06).rotateZ(o*.5).translate(o*.15,.365,.99),e),_n(new se(.045,.045,.34,8).translate(o*.2,-.48,.1),s),...[-1,0,1].map(a=>Rs(e,o*.2+a*.09,-.72,.17+(a?0:.07),.04,.2,Math.PI-.5))])]),0,0,0,n),n.w=[-1,1].map(o=>ts(Ui([ce(t,o*.75,0,.08,.8,.07,.34),...[0,1,2,3,4,5].map(a=>{let c=new ae(1,12,8).scale(.5-a*.03,.028,.115).rotateY(o*(.18+a*.22));return _n(c.translate(o*(1.62-a*.2),-.01,-.02-a*.13),a%2?e:t)})]),o*.28,.12,.1,n)),n}var cT=()=>pi([_n(new se(.035,.035,.3,8),js),...[-1,1].flatMap(n=>[-1,1].map(t=>ce(js,t*.035,n*.16,0,.05)))]);function hT(){let n=[],t=(e,i,s,r,o,a)=>_n(new Te(r,.028,7,22,Math.PI*1.65).rotateX(Math.PI/2).rotateY(-.55+Math.PI/2*0).scale(1,1.3,o).translate(e,i,s),js);n.push(_n(new se(.04,.045,.72,8).translate(0,.58,-.1),js));for(let e=0;e<5;e++)n.push(t(0,.42+e*.11,0,.3-Math.abs(e-1.5)*.04,.8));for(let e of[-1,1])n.push(_n(new se(.03,.03,.42,7).rotateZ(e*.5).translate(e*.38,.68,0),js),ce(js,e*.47,.47,0,.05),_n(new se(.032,.032,.26,7).translate(e*.14,.16,0),js),ce(De("#f08a3c"),e*.15,.035,.07,.12,.035,.16),ce(De("#ffffff"),e*.115,1.21,.19,.085),ce(De("#101014"),e*.105,1.2,.262,.035));return n.push(ce(js,0,1.17,0,.235,.215,.23),_n(new xn(.075,.22,10).rotateX(Math.PI/2).translate(0,1.09,.3),De("#2a2a30"))),Ui(n)}var uT=()=>Ui([-1,1].flatMap(n=>[ce(De("#f0a088"),n*.17,.04,.06,.14,.04,.19),_n(new se(.06,.07,.12,10).translate(n*.17,.1,0),De("#f0a088")),ce(im,n*.17,.165,0,.062,.02,.062)])),sm=(n,t)=>{let e=document.createElement("canvas");e.width=e.height=n;let i=e.getContext("2d");i.translate(n/2,n/2),t(i,n/2);let s=new Un(e);return s.colorSpace=Ge,s.anisotropy=4,s},fT=null,rm=()=>fT||=[0,1].map(n=>new de({transparent:!0,depthWrite:!1,map:sm(256,t=>{let e=11+n*37,i=()=>(e=e*16807%2147483647)/2147483647,s=(r,o)=>{t.fillStyle=r,t.beginPath();for(let a=0;a<=90;a++){let c=a/90*6.2832,l=58+12*Math.sin(c*3+n)+20*Math.max(0,Math.sin(c*(9+n*2)))**3+11*Math.sin(c*5+2)+o;t.lineTo(Math.cos(c)*l,Math.sin(c)*l)}t.fill(),e=91+n;for(let a=0;a<22;a++){let c=i()*6.28,l=82+i()*36,h=2+i()*7;t.beginPath(),t.ellipse(Math.cos(c)*l,Math.sin(c)*l,h*1.6+o,h+o,c,0,7),t.fill()}};s("#6f040b",4),s("#c9101a",0),t.fillStyle="rgba(255,255,255,.3)",t.beginPath(),t.ellipse(-20,-26,19,7,-.6,0,7),t.fill()})})),P1=new Nn(1,1).rotateX(-Math.PI/2),fa=[],Zl=[],hf=[],E1,A1,er=[];function em(n,t,e){if(Math.hypot(n,t)+e*.3>As(n,t))return;let i=new Tt(P1,rm()[Math.random()*2|0]);i.position.set(n,.006+fa.length%8*6e-4,t),i.rotation.y=Math.random()*6.28,i.t=0,i.s=e,i.scale.setScalar(.01),i.renderOrder=1,Ot.add(i),fa.push(i),fa.length>14&&Ot.remove(fa.shift())}var dT={},pT=n=>dT[n]||=new Ei({transparent:!0,depthTest:!1,depthWrite:!1,toneMapped:!1,fog:!1,map:sm(512,t=>{let e=(s,r,o)=>{t.fillStyle=o,t.beginPath();for(let a=0;a<28;a++){let c=a/28*6.2832-.1,l=a%2?r:s*(.88+.12*Math.sin(a*5.3));t.lineTo(Math.cos(c)*l,Math.sin(c)*l*.74)}t.closePath(),t.fill()};e(252,176,"#14060a"),e(238,164,"#e0141f"),e(204,142,"#ffd62e"),t.rotate(-.1);let i=128;t.font=`400 ${i}px Bagel, Impact, sans-serif`,i=Math.min(128,128*300/t.measureText(n).width),t.font=`400 ${i}px Bagel, Impact, sans-serif`,t.textAlign="center",t.textBaseline="middle",t.lineJoin="round",t.lineWidth=24,t.strokeStyle="#14060a",t.strokeText(n,0,6),t.fillStyle="#fff",t.fillText(n,0,6)})});function Is(n,t,e,i,s=2.9){Zl.splice(0).forEach(o=>Ot.remove(o));let r=new Ai(pT(n));r.position.set(t,e,i),r.renderOrder=10,r.t=0,r.size=s,r.scale.setScalar(.01),Ot.add(r),Zl.push(r)}function Or(n,t,e,i=40,s=1){for(;i--;){let r=Math.random()*6.28,o=(1+Math.random()*3.4)*s;un(n,t,e,Math.cos(r)*o,1.5+Math.random()*4.5*s,Math.sin(r)*o,.09+Math.random()*.2,.75+Math.random()*.4,i%3?im:sT,10)}}var cf=(n,t,e,i=14)=>{for(;i--;)un(n+fn()*.7,t+fn()*.5,e+fn()*.7,fn()*5,1+Math.random()*3,fn()*5,.15,1.5,rT[i%3],2.3)};function of(n,t,e,i,s=1){for(A1||=cT();i--;){let r=new Tt(A1,nm),o=Math.random()*6.28;r.castShadow=!0,r.position.set(n,t,e),r.v=[Math.cos(o)*(1+Math.random()*2)*s,3+Math.random()*3*s,Math.sin(o)*(1+Math.random()*2)*s],r.r=[fn()*20,fn()*20],r.t=0,Ot.add(r),hf.push(r)}}function mT(){E1||=new Ci(.62,2);let n=new ie;for(let t=0;t<9;t++){let e=new Tt(E1,L1);e.castShadow=!0,e.s=t*1.9,n.add(e)}return Ot.add(n),n}var L1=new qt({color:"#f1ece4",roughness:1,flatShading:!1}),gT,xT=()=>gT||=[new ps(1.25,36).rotateX(-Math.PI/2),new qt({color:"#04202e",roughness:.06}),new Te(1.27,.13,7,30).rotateX(Math.PI/2),new qt({color:"#e9f6fb",roughness:.5})],C1,R1=()=>{C1||=new de({transparent:!0,depthWrite:!1,opacity:.55,map:sm(64,t=>{let e=t.createRadialGradient(0,0,3,0,0,31);e.addColorStop(0,"rgba(3,10,18,1)"),e.addColorStop(1,"rgba(3,10,18,0)"),t.fillStyle=e,t.fillRect(-32,-32,64,64)})});let n=new Tt(P1,C1);return n.renderOrder=2,n.position.y=.02,Ot.add(n),n},D1=[],yT=[oT,aT,lT],ff=()=>{yT.forEach((n,t)=>D1[t]||=n()),rm()},U1=()=>[nm,lf,tm,L1,...rm()];function om(n,t,e){ff(),er.forEach(uf),er=[];let i=D1[n],s=Math.atan2(t.z,t.x)||0,r=As(t.x||1,t.z)+1.1;i.visible=!0,i.rotation.set(0,0,0),i.scale.setScalar(1),Ot.add(i);let o=Math.cos(s)*r,a=Math.sin(s)*r;er.push({kind:n,k:t,o:i,snd:e,t:0,x:t.x,z:t.z,x0:o,z0:a,hit:null,extra:[]}),n===0&&Di(o,a),e.beast(n)}function am(n){let t=er[0];if(!t)return;t.hit=t.t,t.res=n;let{x:e,z:i,kind:s,k:r,snd:o}=t;if(Q.shake=Math.max(Q.shake,.32),Q.dv-=.8,n!=="eaten"){Is({stone:"CLANG!",ghost:"HUH?"}[n]||"MISSED!",e,2.6,i,2.5),(n==="stone"?o.clang:o.whiff)();return}Is(["CHOMP!","GULP!","YOINK!"][s],e,s===1?3.9:2.7,i),o.chomp(),Or(e,.7,i,s===2?26:60),cf(e,.9,i,18),s!==1&&em(e,i,s===2?1.9:2.9);for(let a=0;a<4;a++){let c=Math.random()*6.28,l=1+Math.random()*1.1;em(e+Math.cos(c)*l,i+Math.sin(c)*l,.5+Math.random()*.8)}s===0&&(t.c=mT(),t.extra.push(t.c)),s!==2&&r.show(!1);try{navigator.vibrate?.([60,40,90])}catch{}}function uf(n){Ot.remove(n.o),n.extra.forEach(t=>Ot.remove(t)),n.sh&&Ot.remove(n.sh),n.carry&&(n.k.show(!1),n.k.y=0)}function N1(){er.forEach(uf),er=[];for(let n of[fa,Zl,hf])n.forEach(t=>Ot.remove(t)),n.length=0}var I1=(n,t,e,i,s=12)=>{let r=((Math.atan2(t-n.position.x,e-n.position.z)-n.rotation.y+Math.PI)%6.2832+6.2832)%6.2832-Math.PI;n.rotation.y+=r*Math.min(1,i*s)},Br=(n,t,e)=>Math.random()<t*e,Cs=(n,t,e)=>!n[t]&&e&&(n[t]=!0),af=(n,t,e)=>{let i=t*19;n.legs.forEach((s,r)=>s.rotation.x=e*Math.sin(i+(r<2?0:2.3)+r%2*.5)*.95),n.b.position.y=e*.2*Math.abs(Math.sin(i*.5)),n.b.rotation.x=e*.13*Math.sin(i+.6)},_T=[(n,t,e,i,s)=>{let{o:r}=n,o=n.res==="eaten";if(e<0){let l=Math.min(1,t/tr),h=l*l*.35+l*.65,u=Math.sin(Math.min(1,Math.max(0,(l-.62)/.38))*Math.PI);r.position.set(n.x0+(n.x-n.x0)*h*.93,-1.3*(1-rn(0,.2,l))+1.15*u,n.z0+(n.z-n.z0)*h*.93),l<.05&&(r.rotation.y=Math.atan2(n.x-n.x0,n.z-n.z0)),I1(r,n.x,n.z,s),af(r,i,1),r.jaw.rotation.x=.75*rn(.35,.8,l),r.head.rotation.x=-.35*rn(.5,.9,l),r.b.rotation.z=0;return}let a=o?3:.75;if(e<a){if(o&&e<1.25){let l=Math.sin(e*47)*.22;r.position.x=n.x-Math.sin(r.rotation.y)*.55+l,r.position.z=n.z-Math.cos(r.rotation.y)*.55+Math.cos(e*41)*.2,r.position.y=.1*Math.abs(Math.sin(e*24)),af(r,i,.5),r.head.rotation.set(.35+.3*Math.sin(e*38),Math.sin(e*33)*.7,Math.sin(e*29)*.4),r.jaw.rotation.x=.4+.4*Math.sin(e*52),Br(n,s,34)&&Or(n.x+fn(),.8,n.z+fn(),5,.9),Br(n,s,16)&&cf(n.x,1,n.z,3),Br(n,s,6)&&of(n.x,1,n.z,1),Cs(n,"w2",e>.55)&&(Is("CRUNCH!",n.x+.5,3.3,n.z+.3,2.5),n.snd.chomp())}else{af(r,i,0);let l=rn(1.3,1.55,e)*(1-rn(2.75,3,e))*(o?1:0),h=Math.atan2(r.position.x-n.x,r.position.z-n.z);if(r.position.y=0,o){let u=rn(1.25,1.5,e)*.75+.55;r.position.x=n.x+Math.sin(h)*u,r.position.z=n.z+Math.cos(h)*u}r.b.rotation.x=-.5*l,r.b.position.y=.06*l,r.b.position.z=-.35*l,r.head.rotation.set(.3*l-.5*(rn(1.95,2.1,e)-rn(2.4,2.6,e)),0,o?0:Math.sin(e*30)*.35*(1-e/.75)),r.jaw.rotation.x=o?.85*(rn(1.95,2.1,e)-rn(2.4,2.55,e))+.12*Math.abs(Math.sin(e*9))*l:.25,o&&Cs(n,"sk",e>1.25)&&(n.s=hT(),n.s.position.set(n.x,0,n.z),n.s.rotation.y=Math.PI/2-Q.az,Ot.add(n.s),n.extra.push(n.s)),o&&Cs(n,"bp",e>2)&&(Is("BURP!",r.position.x,3.1,r.position.z,2.3),n.snd.burp())}if(n.s){let l=n.s,h=rn(2,2.45,e);l.rotation.z=Math.sin(e*34)*.1*h,Cs(n,"fall",e>2.45)&&(of(n.x,.8,n.z,9,.6),l.visible=!1,n.snd.rattle())}return}let c=Math.min(1,(e-a)/.95);if(n.lx??=r.position.x,n.lz??=r.position.z,r.b.position.z=0,r.position.x=n.lx+(n.x0-n.lx)*c,r.position.z=n.lz+(n.z0-n.lz)*c,r.position.y=c>.85?-(c-.85)*9:0,I1(r,n.x0*1.5,n.z0*1.5,s,14),af(r,i,1),r.head.rotation.set(0,0,0),r.jaw.rotation.x=.1,c===1)return Di(n.x0,n.z0),!0},(n,t,e,i,s)=>{let{o:r}=n;if(!n.hs){let[f,d,x,y]=xT();n.hs=new ie;let m=new Tt(f,d),p=new Tt(x,y);m.position.y=.013,p.scale.y=.8,n.hs.add(m,p),n.hs.visible=!1,Ot.add(n.hs),n.extra.push(n.hs),n.sh=R1(),r.position.y=-9}if(e<0){r.position.set(n.x,-9,n.z),n.sh.position.x=n.x,n.sh.position.z=n.z,n.sh.scale.set(.5+3.3*t/tr,1,.5+3.3*t/tr),n.sh.rotation.y=t*2,t>.4&&(Q.shake=Math.max(Q.shake,.05+.1*(t-.4))),Br(n,s,22)&&un(n.x+fn()*2,.05,n.z+fn()*2,fn(),1.5,fn(),.1,.5);return}if(Cs(n,"up",!0)){n.sh.visible=!1,n.hs.visible=!0,n.hs.position.set(n.x,0,n.z),Di(n.x,n.z);for(let f=0;f<90;f++){let d=Math.random()*6.28,x=1.5+Math.random()*3;un(n.x+Math.cos(d)*1.1,.1,n.z+Math.sin(d)*1.1,Math.cos(d)*x,3+Math.random()*6,Math.sin(d)*x,.2,1.1)}r.rotation.y=Math.PI/2-Q.az+.5}let o=rn(-.12,.16,e),a=rn(1,1.5,e),c=1-rn(.1,.24,e),l=e>.3&&e<1?Math.abs(Math.sin(e*17))*.28:0;r.position.set(n.x,-4+6.5*o-6.8*a+.12*Math.sin(e*8),n.z),r.rotation.y+=s*1.1,r.rotation.z=.12*Math.sin(e*20)*(1-a);let h=.75*c+l;r.up.rotation.x=h,r.lo.rotation.x=-h;let u=rn(2.5,2.9,e);return n.hs.scale.setScalar(Math.max(.01,1-u)),n.res==="eaten"&&(e>.3&&e<1&&Br(n,s,30)&&Or(n.x,2.3,n.z,6,.9),Cs(n,"cr",e>.55)&&(Is("CRUNCH!",n.x,4,n.z,2.4),n.snd.chomp()),Cs(n,"bp",e>1.85)&&(Is("BURP!",n.x,2.3,n.z,2.3),n.snd.burp(),of(n.x,.1,n.z,11,.9),Or(n.x,.2,n.z,20,.8),cf(n.x,.5,n.z,10))),a===1&&(r.visible=!1),e>2.9},(n,t,e,i,s)=>{let{o:r,k:o}=n,a=Math.sin(i*(e<0?7:17));n.sh||=R1(),r.w[0].rotation.z=-(e<0?-.45+.1*a:a*.75),r.w[1].rotation.z=-r.w[0].rotation.z;let c=n.az??=Math.atan2(n.x0,n.z0)+1.2;if(e<0){let h=Math.min(1,t/tr),u=1-h;r.position.set(n.x+Math.sin(c)*8*u,2.05+8*u*u+1.5*u,n.z+Math.cos(c)*8*u),r.rotation.set(.75*u,c+Math.PI,0),n.sh.position.x=r.position.x,n.sh.position.z=r.position.z,n.sh.scale.set(4.4-1.6*h,1,2.2),n.sh.rotation.y=c;return}let l=e;if(r.rotation.x=-.5*rn(0,.3,l)+.2*rn(.9,1.3,l),r.position.x=n.x-Math.sin(c)*(l*.8+l*l*1.5),r.position.z=n.z-Math.cos(c)*(l*.8+l*l*1.5),r.position.y=2.05+2.1*rn(0,1.1,l)+l*.35+a*.12,n.sh.position.x=r.position.x,n.sh.position.z=r.position.z,n.sh.scale.set(3-Math.min(1.5,l),1,1.6),n.res==="eaten"){if(Cs(n,"carry",!0)){o.show(!0);let h=uT();h.position.set(n.x,0,n.z),h.rotation.y=o.yaw,Ot.add(h),n.extra.push(h),n.ft=h}e<1.35?(o.x=r.position.x,o.y=r.position.y-1.95,o.z=r.position.z,o.yaw+=s*3*a,o.scared=1,o.pose(i,s),Br(n,s,45)&&(un(o.x+fn()*.2,o.y+.1,o.z+fn()*.2,fn()*.5,0,fn()*.5,.17,.9,im,11),Br(n,1,.22)&&em(o.x+fn()*.4,o.z+fn()*.4,.3+Math.random()*.4))):Cs(n,"rip",!0)&&(o.show(!1),Is("RIP!",o.x,o.y+1.4,o.z,2.6),Or(o.x,o.y+.5,o.z,60,.8),cf(o.x,o.y+.6,o.z,26),of(o.x,o.y+.5,o.z,7,.8),n.snd.chomp(),Q.shake=Math.max(Q.shake,.15)),n.ft.rotation.z=Math.sin(e*40)*.05*(e<1?1:0)}return e>3}];function F1(n,t){er=er.filter(e=>{if(e.t+=t,e.hit===null&&(e.k.dead||(e.x=e.k.x,e.z=e.k.z),e.t>tr+1.2))return uf(e),!1;if(_T[e.kind](e,e.t,e.hit===null?-1:e.t-e.hit,n,t))return e.carry=!1,uf(e),!1;if(e.c){let i=e.t-e.hit,s=rn(0,.1,i)*(1-rn(1.05,1.3,i));e.c.visible=s>.01,e.c.children.forEach((r,o)=>{let a=r.s+i*(o%2?9:-8);r.position.set(e.x+Math.cos(a)*.8*s,.55+.35*Math.sin(r.s*3+i*13),e.z+Math.sin(a*1.1)*.8*s),r.scale.setScalar(Math.max(.01,s*(.75+.3*Math.sin(i*21+r.s))))})}return!0}),fa.forEach(e=>{e.t>1||(e.t+=t*6,e.scale.setScalar(e.s*Math.min(1,e.t)*(1+.15*Math.sin(Math.min(1,e.t)*Math.PI))))}),Zl=Zl.filter(e=>{if(e.t+=t,e.t>1.05)return Ot.remove(e),!1;let i=Math.min(1,e.t*9);return e.scale.setScalar(Math.max(.01,e.size*(i+.45*Math.sin(i*Math.PI))*Math.min(1,(1.05-e.t)*7))),e.position.y+=t*.35,!0}),hf=hf.filter(e=>{if(e.t+=t,e.t>2.6)return Ot.remove(e),!1;if(e.v){let[i,,s]=e.v;e.v[1]-=13*t,e.position.x+=i*t,e.position.y+=e.v[1]*t,e.position.z+=s*t,e.rotation.x+=e.r[0]*t,e.rotation.z+=e.r[1]*t,e.position.y<.06&&Math.hypot(e.position.x,e.position.z)<As(e.position.x,e.position.z)&&(e.position.y=.06,e.v[1]<-2.5?e.v=[i*.5,-e.v[1]*.35,s*.5]:(e.v=null,e.rotation.x=Math.PI/2))}return e.scale.setScalar(Math.min(1,(2.6-e.t)*4)),!0})}var ai=[{id:"heart",n:"hearts",c:"#df2f36"},{id:"diamond",n:"diamonds",c:"#1d6fd6"},{id:"club",n:"clubs",c:"#12894f"},{id:"spade",n:"spades",c:"#1a2530"}],oi=n=>n/13|0,je=n=>n%13,$l=["A","2","3","4","5","6","7","8","9","10","J","Q","K"],nr=0,ir=1,Yn=7,kr=11,vT=n=>{n=n+1831565813|0;let t=Math.imul(n^n>>>15,1|n);return t=t+Math.imul(t^t>>>7,61|t)^t,[n,((t^t>>>14)>>>0)/4294967296]};function B1(n,t){n=[...n];for(let e=n.length-1;e>0;e--){let i;[t,i]=vT(t);let s=i*(e+1)|0;[n[e],n[s]]=[n[s],n[e]]}return[n,t]}var df=n=>n<3?7:5;function O1(n,t,e){let[i,s]=B1(Array.from({length:52},(c,l)=>l),e|0),r=Array.from({length:n},()=>i.splice(0,df(n))),o=i.findIndex(c=>![nr,ir,Yn,kr].includes(je(c))),a=i.splice(o,1)[0];return{d:i,p:[a],h:r,s:oi(a),t:t%n,dir:1,pd:0,dr:0,sd:s,ev:{k:"deal"}}}var lm=n=>n.p[n.p.length-1],pa=(n,t)=>n.pd?je(t)===ir:je(t)===Yn||oi(t)===n.s||je(t)===je(lm(n)),pf=(n,t=n.t)=>n.h[t].filter(e=>pa(n,e));function k1(n,t,e){let{d:i,p:s,sd:r}=n;i=[...i];let o=[];for(;o.length<e;){if(!i.length){if(s.length<2)break;[i,r]=B1(s.slice(0,-1),r),s=s.slice(-1)}o.push(i.pop())}return{...n,d:i,p:s,sd:r,h:n.h.map((a,c)=>c===t?[...a,...o]:a),got:o}}var da=(n,t=1)=>{let e=n.h.length;return((n.t+n.dir*t)%e+e)%e};function mf(n,t){let e=n.t,i=n.h.length;if(n.w!==void 0||!t)return null;if(t.c!==void 0){if(!n.h[e].includes(t.c)||!pa(n,t.c))return null;let s=je(t.c),r=s===Yn&&[0,1,2,3].includes(t.s)?t.s:oi(t.c),o={...n,h:n.h.map((c,l)=>l===e?c.filter(h=>h!==t.c):c),p:[...n.p,t.c],s:r,dr:0,ev:{k:"play",o:e,c:t.c,s:r}};if(!o.h[e].length)return{...o,w:e,pd:0};s===ir&&(o.pd=n.pd+2);let a=1;return s===nr&&(o.dir=-n.dir,i===2&&(a=2)),s===kr&&(o.ev.skip=da(o),a=2),o.t=da(o,a),o}if(t.d&&(!n.dr||n.pd)){let s=n.pd||1,{got:r,...o}=k1(n,e,s),a=!n.pd&&r.some(c=>pa(n,c));return o.ev={k:"draw",o:e,n:r.length,pen:n.pd?1:0},o.pd=0,o.dr=a?1:0,a||(o.t=da(n)),o}return t.k&&n.dr?{...n,dr:0,t:da(n),ev:{k:"keep",o:e}}:t.z?{...n,dr:0,pd:0,t:da(n),ev:{k:"nap",o:e}}:null}var z1=(n,t)=>{let e=[0,0,0,0];return n.forEach(i=>{i!==t&&je(i)!==Yn&&e[oi(i)]++}),e.indexOf(Math.max(...e))};function cm(n){let t=n.h[n.t],e=pf(n);if(!e.length)return n.dr?{k:1}:{d:1};let i=z1(t),s=n.h[da(n)].length<3,r=a=>je(a)===Yn?t.length<3?4:-5:(oi(a)===i?2:0)+([ir,kr,nr].includes(je(a))?s?6:.5:1),o=[...e].sort((a,c)=>r(c)-r(a)||a-c)[0];return{c:o,s:z1(t,o)}}function V1(n){let t=n.h.length,e={...n,h:[...n.h,[]]},{got:i,...s}=k1(e,t,df(t+1));return i.length?{...s,ev:{k:"sit",o:t}}:null}var rr=2.95,gi=.66,Z1=["M0 44C-14 28-48 8-48-18C-48-36-35-46-23-46C-12-46-4-40 0-30C4-40 12-46 23-46C35-46 48-36 48-18C48 8 14 28 0 44Z","M0-52C10-32 24-14 39 0C24 14 10 32 0 52C-10 32-24 14-39 0C-24-14-10-32 0-52Z","M0-50C15-50 25-39 25-27C25-20 22-15 18-11C32-15 48-5 48 11C48 26 36 34 25 34C16 34 9 30 5 23C6 36 10 43 17 49H-17C-10 43-6 36-5 23C-9 30-16 34-25 34C-36 34-48 26-48 11C-48-5-32-15-18-11C-22-15-25-20-25-27C-25-39-15-50 0-50Z","M0-50C12-31 47-14 47 11C47 26 36 34 25 34C16 34 9 30 5 23C6 36 10 43 17 49H-17C-10 43-6 36-5 23C-9 30-16 34-25 34C-36 34-47 26-47 11C-47-14-12-31 0-50Z"],dm=(n,t=ai[n].c)=>`<svg viewBox="-54 -56 108 110" fill="${t}"><path d="${Z1[n]}"/></svg>`,Jl={};for(let[n,t]of[[10,2],[12,0]]){let e=new Image;e.src=`tex/dance${t}.webp?v=23`,Jl[n]=e}var $1=Promise.all(Object.values(Jl).map(n=>n.decode().catch(()=>{}))),ma=(n,t,e,i,s,r)=>{n.beginPath(),n.roundRect?n.roundRect(t,e,i,s,r):n.rect(t,e,i,s)},um=(n,t,e,i,s,r=ai[t].c)=>{n.save(),n.translate(e,i),n.scale(s,s),n.fillStyle=r,n.fill(new Path2D(Z1[t])),n.restore()};function pm(n,t){let e=document.createElement("canvas"),i=Math.round(t*1.4);e.width=t,e.height=i;let s=e.getContext("2d"),r=t/200,o=oi(n),a=je(n),c=ai[o].c;s.scale(r,r),ma(s,0,0,200,280,22),s.fillStyle="#fffdf7",s.fill(),s.lineWidth=3,s.strokeStyle="#c9d6dc",ma(s,1.5,1.5,197,277,21),s.stroke(),s.textAlign="center",s.textBaseline="middle";let l=(u,f,d,x,y=c,m="Bagel")=>{s.fillStyle=y,s.font=`400 ${x}px ${m}, Archivo, sans-serif`,s.fillText(u,f,d)},h=u=>{s.fillStyle=c,ma(s,38,226,124,36,18),s.fill(),s.fillStyle="#fff",s.font="750 24px Archivo, sans-serif",s.fillText(u,100,245)};if(l($l[a],a===9?42:36,42,a===9?56:62),um(s,o,36,94,.4),s.save(),s.translate(100,146),s.lineCap="round",s.lineJoin="round",a===Yn){for(let u=0;u<4;u++){let f=[Math.PI,1.5*Math.PI,.5*Math.PI,0][u];s.fillStyle=ai[u].c,s.beginPath(),s.moveTo(8,0),s.arc(8,0,66,f,f+Math.PI/2),s.fill()}s.fillStyle="#fffdf7",s.beginPath(),s.arc(8,0,37,0,7),s.fill(),s.restore(),l("8",108,148,66,"#1a2530"),h("Any suit")}else if(a===ir){s.fillStyle=c;for(let[u,f,d]of[[-22,4,-.2],[26,-2,.16]])s.save(),s.translate(u+8,f),s.rotate(d),ma(s,-36,-52,72,102,10),s.fillStyle=d<0?"#dfe8ec":"#fffdf7",s.fill(),s.lineWidth=7,s.strokeStyle=c,s.stroke(),s.restore();s.restore(),l("+2",136,145,50),h("Draw two")}else if(a===kr)s.lineWidth=17,s.strokeStyle=c,s.beginPath(),s.arc(8,0,50,0,7),s.stroke(),s.beginPath(),s.moveTo(-26,34),s.lineTo(42,-34),s.stroke(),s.restore(),h("Skip");else if(a===nr){s.lineWidth=16,s.strokeStyle=s.fillStyle=c;for(let u of[0,Math.PI])s.save(),s.translate(8,0),s.rotate(u),s.beginPath(),s.arc(0,0,44,-.35,Math.PI*.72),s.stroke(),s.beginPath(),s.moveTo(20,-26),s.lineTo(67,-20),s.lineTo(39,-56),s.fill(),s.restore();s.restore(),h("Reverse")}else Jl[a]&&Jl[a].naturalWidth?(s.restore(),s.drawImage(Jl[a],34,98,160,160),a===12&&(s.save(),s.translate(110,105),s.rotate(-.03),s.fillStyle="#f5bd1f",s.strokeStyle="#a87606",s.lineWidth=3,s.beginPath(),s.moveTo(-27,14),s.lineTo(-31,-20),s.lineTo(-13,-4),s.lineTo(0,-27),s.lineTo(13,-4),s.lineTo(31,-20),s.lineTo(27,14),s.closePath(),s.fill(),s.stroke(),s.restore())):(s.restore(),um(s,o,112,172,1.32));return e}function MT(n){let t=document.createElement("canvas"),e=Math.round(n*1.4);t.width=n,t.height=e;let i=t.getContext("2d"),s=n/200;i.scale(s,s),ma(i,0,0,200,280,22),i.fillStyle="#fffdf7",i.fill(),ma(i,11,11,178,258,14),i.fillStyle="#d8321e",i.fill(),i.save(),i.clip(),i.strokeStyle="rgba(255,255,255,.2)",i.lineWidth=9;for(let r=-300;r<300;r+=34){i.beginPath();for(let o=0;o<=10;o++)i.lineTo(o*20,r+o*20+(o%2?13:-13));i.stroke()}i.restore(),i.fillStyle="#fffdf7",i.beginPath(),i.ellipse(100,140,56,66,0,0,7),i.fill(),i.fillStyle="#16202a",i.beginPath(),i.ellipse(100,146,34,46,0,0,7),i.fill(),i.fillStyle="#fffdf7",i.beginPath(),i.ellipse(100,158,23,31,0,0,7),i.fill(),i.fillStyle="#fffdf7";for(let r of[-1,1])i.beginPath(),i.arc(100+r*11,118,7,0,7),i.fill();i.fillStyle="#16202a";for(let r of[-1,1])i.beginPath(),i.arc(100+r*10,119,3.4,0,7),i.fill();return i.fillStyle="#f39a2b",i.beginPath(),i.moveTo(92,126),i.lineTo(108,126),i.lineTo(100,137),i.fill(),t}var mm=n=>{let t=new Un(n);return t.colorSpace=Ge,t.anisotropy=4,t},bT=n=>new qt({map:n,roughness:.55,alphaTest:.5,side:Ee}),Zt=null,ST={},gm=n=>ST[n]||=new de({map:mm(pm(n,224)),alphaTest:.5,side:Ee,toneMapped:!1,color:"#f2f5f6"});function yf(){if(Zt)return Zt;let n=new ie,t=new se(1.78,1.5,gi,26,3),e=t.attributes.position;for(let v=0;v<e.count;v++){let M=e.getX(v),_=e.getY(v),T=e.getZ(v),E=Math.atan2(T,M),I=_>.3?1:1+.045*Math.sin(E*7+_*9)+.03*Math.sin(E*13);e.setX(v,M*I),e.setZ(v,T*I)}t.computeVertexNormals();let i=new qt({color:"#9fd6e6",roughness:.2,emissive:"#0d5468",emissiveIntensity:.3,flatShading:!0}),s=new qt({color:"#8cc3d6",roughness:.7}),r=new de({color:"#fff",toneMapped:!1}),o=new de({color:"#ffffff",transparent:!0,opacity:.75,depthWrite:!1,side:Ee,toneMapped:!1}),a=new Tt(t,i),c=new Tt(new se(1.7,1.74,.05,60),s),l=new Tt(new Te(1.7,.055,10,72).rotateX(Math.PI/2),r);a.position.y=gi/2,c.position.y=gi,l.position.y=gi+.02,a.castShadow=c.receiveShadow=!0;let h=new ie;for(let v=0;v<6;v++){let M=v/6*Math.PI*2,_=new Hn;_.moveTo(-.1,-.085),_.lineTo(.09,0),_.lineTo(-.1,.085),_.lineTo(-.045,0);let T=new Tt(new ms(_).rotateX(-Math.PI/2),o);T.position.set(Math.cos(M)*1.52,0,Math.sin(M)*1.52),T.rotation.y=-M-Math.PI/2,h.add(T)}h.position.y=gi+.034;let u=bT(mm(MT(192))),f=new qt({color:"#e9eef0",roughness:.8}),d=new Nn(1.12,1.568).rotateX(-Math.PI/2),x=new Tt(new mn(1.06,1,1.5),f),y=new Tt(d,u);x.castShadow=!0;let m=new Hi(new Nn(.4,.56),u,220);m.count=0,m.frustumCulled=!1,m.castShadow=!0,n.add(a,c,l,h,x,y,m);let p=new Tt(new ps(.34,40).rotateX(-Math.PI/2),new de({transparent:!0,toneMapped:!1}));return p.visible=!1,n.add(p),n.visible=!1,Ot.add(n),Zt={g:n,rim:l,glow:r,way:h,stack:x,lid:y,flat:d,fans:m,backM:u,token:p,tokens:[],pile:[],paper:f,ice:i,felt:s,arrowM:o}}var G1=n=>Zt.tokens[n]||=(()=>{let t=document.createElement("canvas");t.width=t.height=160;let e=t.getContext("2d");return e.fillStyle="#fff",e.beginPath(),e.arc(80,80,78,0,7),e.fill(),e.fillStyle=ai[n].c,e.beginPath(),e.arc(80,80,70,0,7),e.fill(),um(e,n,80,82,.82,"#fff"),mm(t)})(),J1=()=>{let n=yf();return[n.ice,n.felt,n.backM,gm(8),n.paper,n.glow,n.arrowM,n.token.material]},Zn=null,fm=-1,xm=[],sr=[];var gf=1;var wT=n=>[Math.sin(Q.az)*n,-Math.cos(Q.az)*n],xf=n=>(n*37%17-8)*.025,H1=n=>n==="deck"?[...ga(-.62),gi+.05+Zt.stack.scale.y]:n==="pile"?[...ga(.62),gi+.09]:null,ga=n=>wT(n);function ym(n){yf(),Zt.g.visible=n,n||(Zn=null,sr.forEach(t=>Zt.g.remove(t.m)),sr=[],Zt.pile.forEach(t=>Zt.g.remove(t)),Zt.pile=[])}function Q1(n,t,e){yf(),Zn=n,fm=t,xm=e,K1()}var TT=n=>sr.some(t=>t.c===n&&t.to==="pile");function K1(){let n=Zn.p.slice(-5).filter(i=>!TT(i));Zt.pile.forEach(i=>Zt.g.remove(i));let[t,e]=ga(.62);Zt.pile=n.map((i,s)=>{let r=new Tt(Zt.flat,gm(i));return r.receiveShadow=!0,r.position.set(t+xf(i*3)*.35,gi+.036+s*.008,e+xf(i*5)*.35),r.rotation.y=Math.PI/2-Q.az+xf(i),Zt.g.add(r),r})}var W1=n=>{let t=xm[n];if(!t)return[0,0,1];let e=Math.hypot(t.x,t.z)||1,i=e-.55;return[t.x/e*i,t.z/e*i,.82]};function _f(n,t,e,i=0,s){yf();let r=new ie,o=new Tt(Zt.flat,Zt.backM),a=new Tt(Zt.flat,e>=0?gm(e):Zt.backM);o.rotation.x=Math.PI,o.position.y=-.004,o.castShadow=!0,r.add(a,o),r.visible=!1,Zt.g.add(r),sr.push({m:r,from:n,to:t,c:e,t:-i,done:s})}var ET=new _e,X1=new wi,q1=new ii,Y1=new D,AT=new D(1,1,1);function j1(n,t,e){if(!Zt?.g.visible||!Zn)return;let[i,s]=ga(-.62),r=Math.max(.012,Zn.d.length*.0062),o=Math.PI/2-Q.az;Zt.stack.scale.y+=(r-Zt.stack.scale.y)*Math.min(1,t*8),Zt.stack.position.set(i,gi+.028+Zt.stack.scale.y/2,s),Zt.stack.rotation.y=Zt.lid.rotation.y=o,Zt.lid.position.set(i,gi+.032+Zt.stack.scale.y+(e&&n%1<.5?.015:0),s),Zt.stack.visible=Zt.lid.visible=Zn.d.length>0,gf+=(Zn.dir-gf)*Math.min(1,t*5),Zt.way.rotation.y-=t*.55*gf,Zt.way.scale.set(1,1,1),Zt.way.children.forEach(l=>l.scale.x=gf<0?-1:1),Zt.glow.color.lerp(CT.set(Zn.s===3?"#3a4c5c":ai[Zn.s].c),Math.min(1,t*7));let a=je(Zn.p[Zn.p.length-1])===Yn&&!sr.some(l=>l.to==="pile");if(Zt.token.visible=a,a){Zt.token.material.map!==G1(Zn.s)&&(Zt.token.material.map=G1(Zn.s),Zt.token.material.needsUpdate=!0);let[l,h]=ga(.62),u=1.05+.06*Math.sin(n*4);Zt.token.position.set(l,gi+.12,h),Zt.token.rotation.y=o,Zt.token.scale.setScalar(u)}let c=0;Zn.h.forEach((l,h)=>{let u=xm[h];if(h===fm||!u||u.dead||u.hidden)return;let f=sr.filter(T=>T.to===h).length,d=Math.min(24,Math.max(0,l.length-f)),x=Math.hypot(u.x,u.z)||1,y=u.x/x,m=u.z/x,p=Math.cos(Q.az),v=Math.sin(Q.az),M=Math.atan2(p*.8-y*.5,v*.8-m*.5),_=Math.min(.17,1.25/Math.max(1,d));for(let T=0;T<d&&c<220;T++){let E=(T-(d-1)/2)*_,I=Math.sin(E)*.62,R=x-.52-T*.004;Y1.set(y*R+Math.cos(M)*I,.3+.62*Math.cos(E)+u.y+.012*Math.sin(n*2+h),m*R-Math.sin(M)*I),q1.set(-.3,M,-E,"YXZ"),X1.setFromEuler(q1),Zt.fans.setMatrixAt(c++,ET.compose(Y1,X1,AT))}}),Zt.fans.count=c,Zt.fans.instanceMatrix.needsUpdate=!0,sr=sr.filter(l=>{if(l.t+=t,l.t<0)return!0;let h=typeof l.from=="number"?W1(l.from):H1(l.from),u=typeof l.to=="number"?W1(l.to):H1(l.to),f=Math.min(1,l.t/.42),d=f*f*(3-2*f);l.m.visible=!0,l.go||(l.go=!0,l.start?.()),l.m.position.set(h[0]+(u[0]-h[0])*d,h[2]+(u[2]-h[2])*d+Math.sin(f*Math.PI)*.95,h[1]+(u[1]-h[1])*d);let x=l.to==="pile"?.5+.5*d:1-.5*d;if(l.m.scale.setScalar(x),l.m.rotation.set(0,o+(l.to==="pile"?xf(l.c)+(1-d)*5:d*4),l.c>=0&&l.from!=="deck"&&l.from!==fm?Math.PI*(1-d):(l.c>=0,0)),f<1)return!0;if(Zt.g.remove(l.m),l.over=!0,l.to==="pile")for(let y=0;y<10;y++){let m=Math.random()*6.28;un(u[0]+Math.cos(m)*.5,gi+.1,u[1]+Math.sin(m)*.5,Math.cos(m)*1.6,.5,Math.sin(m)*1.6,.08,.35)}return hm.push(l),!1}),hm.length&&(K1(),hm.splice(0).forEach(l=>l.done?.()))}var hm=[],CT=new gt;var ty=(n,t)=>{let[e,i]=ga(-.62);return Math.hypot(e-n,i-t)<1};var Gr=n=>((n+Math.PI)%(2*Math.PI)+2*Math.PI)%(2*Math.PI)-Math.PI,RT=(n,t,e)=>n+(t-n)*e,sy=n=>Math.min(1,Math.max(0,n)),$n=(n,t,e)=>(e=sy((e-n)/(t-n)),e*e*(3-2*e));function ya(n,t){let e=0;for(;e<n.length-2&&t>n[e+1][0];)e++;let i=v=>n[Math.min(n.length-1,Math.max(0,v))],[s,r]=i(e),[o,a]=i(e+1),[c,l]=i(e-1),[h,u]=i(e+2),f=o-s,d=sy((t-s)/f),x=e?(a-l)/(o-c)*f:a-r,y=e<n.length-2?(u-r)/(h-s)*f:a-r,m=d*d,p=m*d;return r*(2*p-3*m+1)+x*(p-2*m+d)+a*(3*m-2*p)+y*(p-m)}var Sm=[[0,.015],[.02,.17],[.07,.285],[.16,.356],[.28,.392],[.42,.388],[.54,.354],[.64,.3],[.71,.232],[.765,.19],[.81,.182],[.86,.194],[.905,.19],[.945,.158],[.975,.105],[1,.004]],wm=[[0,-.05],[.12,0],[.3,.05],[.45,.065],[.6,.035],[.72,-.004],[.8,0],[.88,.03],[1,.03]],_a=1.42,Vr=.735;function vf(n,t,e,i){let s=[],r=[],o=[];for(let l=0;l<=e;l++)for(let h=0;h<=i;h++){let u=RT(n,t,l/e),f=h/i*2*Math.PI-Math.PI,d=Math.cos(f),x=Math.sin(f),y=Math.max(.002,ya(Sm,u)),m=1+.1*$n(.03,.22,u)*(1-$n(.45,.68,u))*Math.max(0,d),p=1-.07*$n(.1,.4,u)*(1-$n(.6,.75,u))*Math.max(0,-d),v=u>.8?1.07:1,M=1+.025*$n(.35,.55,u)*(1-$n(.6,.7,u))*Math.pow(Math.max(0,d),8);s.push(x*y*(u>.78?.92:1.02),u*_a,ya(wm,u)+d*y*m*p*v*M*.97),r.push(h/i,u)}for(let l=0;l<e;l++)for(let h=0;h<i;h++){let u=l*(i+1)+h,f=u+i+1;o.push(u,u+1,f,f,u+1,f+1)}let a=new ve;a.setAttribute("position",new Vt(s,3)),a.setAttribute("uv",new Vt(r,2)),a.setIndex(o),a.computeVertexNormals();let c=a.attributes.normal;for(let l=0;l<=e;l++){let h=l*(i+1),u=h+i,f=c.getX(h)+c.getX(u),d=c.getY(h)+c.getY(u),x=c.getZ(h)+c.getZ(u),y=Math.hypot(f,d,x)||1;c.setXYZ(h,f/y,d/y,x/y),c.setXYZ(u,f/y,d/y,x/y)}return a}function Jn(n,t){let e=n.attributes.position,i=new Float32Array(e.count*3),s=new gt;for(let r=0;r<e.count;r++)t(s,e.getX(r),e.getY(r),e.getZ(r)),s.toArray(i,r*3);return n.setAttribute("color",new Pe(i,3)),n}var Tm=new gt("#141920"),IT=new gt("#2b353f"),PT=new gt("#e9ebe8");function ey(n,t=18,e=24){let i=new ae(1,t,e),s=i.attributes.position,r=i.attributes.uv,o=[];for(let c=0;c<s.count;c++){let l=s.getX(c),h=s.getY(c),u=s.getZ(c),f=(1-h)/2,d=.118*(1-.28*f)*Math.pow(Math.max(0,1-Math.pow(Math.abs(2*f-1),5)),.5)/Math.max(.05,Math.sqrt(1-h*h));o.push(n*l),s.setXYZ(c,l*.03*(1+.5*u)*(1-.45*f)+n*.05*Math.sin(f*2.7),-f*.7+.06,u*d-.13*f*f+.02*Math.sin(f*5)),r.setXY(c,r.getX(c)*.3,r.getY(c)*.5)}i.computeVertexNormals();let a=0;return Jn(i,(c,l,h,u)=>{let f=o[a++];c.copy(f>-.12?Tm:PT),f<=-.12?c.lerp(Tm,$n(.52,.66,-h)*.8+$n(.055,.1,Math.abs(u+.13*h*h))*.6):c.lerp(IT,$n(.02,.1,u))})}function LT(){let n=new gt("#120d0c"),t=[],e=(i,s,r,o,a,c)=>{let l=new gt(a),h=new ae(1,20,16),u=h.attributes.position;for(let f=0;f<u.count;f++){let d=Math.max(0,u.getZ(f)),x=1-.62*d*d;u.setXYZ(f,u.getX(f)*i*x,u.getY(f)*i*c*x-r*d*d*d,u.getZ(f)*s)}return h.translate(0,o,.185),h.computeVertexNormals(),Jn(h,(f,d,x,y)=>f.copy(l).lerp(n,$n(.25,.8,(y-.185)/s)))};return t.push(e(.038,.165,.028,1.186,"#6e3324",.9)),t.push(e(.031,.135,.004,1.16,"#87452f",.62)),t}var DT=1.232,_m=.74;function vm(n,t=1){let e=[];for(let i of[-1,1]){let s=c=>{c.rotateY(i*_m),c.translate(i*Math.sin(_m)*.186,0,.03+Math.cos(_m)*.186),e.push(c)};if(n==="happy"){let c=new Te(.038,.0085,8,20,Math.PI);c.scale(1,.8,1),c.translate(0,-.012,.006),s(Jn(c,l=>l.set("#eef2f4")));continue}let r=new Te(.0375,.0105,10*t|0,30*t|0);r.scale(.96,1.04,.8),r.translate(0,0,.001),s(Jn(r,c=>c.set("#f3f5f4")));let o=new ae(.0345,24*t|0,18*t|0);o.scale(1,1.04,.62),s(Jn(o,(c,l,h)=>{let u=Math.hypot(l,h);c.set("#4b2a18").lerp(new gt("#050405"),1-$n(.0165,.0195,u)).lerp(new gt("#0a0708"),$n(.026,.031,u))}));let a=new ae(.0068,10,8);a.scale(1,1,.5),a.translate(-.0095,.0125,.0185),s(Jn(a,c=>c.set("#ffffff")))}return pi(e)}function UT(){let n=pi(LT());return n.translate(0,-Vr*_a,0),n}function NT(n,t){if(!n||n==="none")return null;let e=[],i=(y,m,p=0,v=0,M=.03)=>{y.translate(p,v,M),e.push(Jn(y,typeof m=="function"?m:_=>_.set(m)))},s=new gt(wn[t]),r=new gt("#f4f1ea"),o=(y,m)=>s.clone().lerp(new gt(y),m),a=o("#05070c",.45),c=o("#07080c",.82),l=o("#ffffff",.35),h="#c9952e",u=(y,m,p)=>{let v=new ae(y,32,18,0,Math.PI*2,0,Math.PI/2);return v.scale(1,m,1),v.translate(0,p,0),v},f=(y,m)=>new Te(y,m,12,40).rotateX(Math.PI/2),d=y=>{let m=new ae(y,22,16),p=m.attributes.position;for(let v=0;v<p.count;v++){let M=p.getX(v)/y,_=p.getY(v)/y,T=p.getZ(v)/y,E=1+.13*Math.sin(M*11+1)*Math.sin(_*12)*Math.sin(T*10+2)+.07*Math.sin(M*23+T*19);p.setXYZ(v,M*y*E,_*y*E,T*y*E)}return m.computeVertexNormals(),m};if(n==="beanie"&&(i(u(.196,.98,.235),(y,m,p)=>y.copy(Math.sin(p*62)>.55?r:s)),i(f(.19,.031).scale(1,1.45,1),a,0,.24),i(d(.052),r,0,.458)),n==="santa"){let y=new xn(.185,.36,30,14),m=y.attributes.position;for(let p=0;p<m.count;p++){let v=(m.getY(p)+.18)/.36,M=1+.05*Math.sin(v*16)*(1-v);m.setX(p,m.getX(p)*M+.2*v*v),m.setZ(p,m.getZ(p)*M),m.setY(p,m.getY(p)-.1*v*v*v)}y.computeVertexNormals(),i(y,s,0,.43),i(f(.186,.042),r,0,.255),i(d(.052),r,.205,.515)}if(n==="bow"){for(let y of[-1,1]){let m=new ae(.085,20,14),p=m.attributes.position;for(let v=0;v<p.count;v++){let M=Math.abs(p.getX(v))/.085,_=y*p.getX(v)<0?1-.55*M:1;p.setY(v,p.getY(v)*.8*_),p.setZ(v,p.getZ(v)*.42*_)}m.computeVertexNormals(),m.rotateZ(y*.32),i(m,(v,M,_)=>v.copy(s).lerp(a,.5*Math.max(0,Math.sin(_*160))**6),y*.083,.378,.07)}i(new ae(.031,14,12),a,0,.372,.092)}if(n==="party"&&(i(new xn(.115,.33,30,24),(y,m,p)=>y.copy(Math.sin(p*52)>.1?s:r),0,.485),i(d(.04),r,0,.652)),n==="prop"&&(i(u(.194,.8,.245),(y,m,p,v)=>y.copy(Math.floor((Math.atan2(v-.03,m)/Math.PI+1)*3+.001)%2?s:r)),i(new se(.19,.2,.018,28,1).scale(1,1,.8),a,0,.25,.14),i(new se(.009,.009,.07,8),"#8a8f96",0,.43)),n==="phones"){i(new Te(.205,.018,10,34,Math.PI),"#202329",0,.19);for(let y of[-1,1]){let m=new se(.07,.064,.05,26);m.rotateZ(Math.PI/2*-y),i(m,s,y*.205,.19);let p=new Te(.052,.017,10,26).rotateY(Math.PI/2);i(p,"#17191e",y*.185,.19)}}if(n==="top"&&(i(new se(.225,.225,.016,40),c,0,.3),i(new Te(.225,.009,8,44).rotateX(Math.PI/2),c,0,.3),i(new se(.152,.134,.25,40),c,0,.43),i(new se(.1405,.1375,.055,40),s,0,.34)),n==="viking"){i(u(.198,.85,.24),o("#8f979f",.35)),i(f(.195,.021),h,0,.245);let y=new Te(.2,.013,8,30,Math.PI).scale(1,.86,1).rotateY(Math.PI/2);i(y,h,0,.24);for(let m of[-1,1]){let p=new xn(.045,.22,16,10),v=p.attributes.position;for(let M=0;M<v.count;M++){let _=(v.getY(M)+.11)/.22;v.setX(M,v.getX(M)+m*-.09*_*_)}p.computeVertexNormals(),p.rotateZ(-m*.85),i(p,"#e6d8b8",m*.24,.345)}}if(n==="crown"){i(new se(.155,.145,.07,36,1),h,0,.345),i(u(.142,.55,.355),s);for(let y=0;y<6;y++){let m=y/6*6.283;i(new xn(.042,.11,10),h,Math.cos(m)*.137,.42,.03+Math.sin(m)*.137),i(new ae(.019,12,10),l,Math.cos(m)*.137,.482,.03+Math.sin(m)*.137)}}if(n==="chef"){i(new se(.185,.19,.15,36),(y,m,p)=>y.copy(p<.285?s:r),0,.3);for(let y=0;y<7;y++){let m=y/7*6.283;i(new ae(.105,18,14),r,Math.cos(m)*.125,.44+.015*Math.sin(y*2),.03+Math.sin(m)*.125)}i(new ae(.15,20,16),r,0,.48)}if(n==="cowboy"){let y=new se(.33,.33,.016,44,1),m=y.attributes.position;for(let _=0;_<m.count;_++){let T=m.getX(_)/.33;m.setY(_,m.getY(_)+.13*T*T*T*T+.03*Math.abs(T)),m.setX(_,m.getX(_)*.92)}y.computeVertexNormals();let p=o("#6b4323",.62);i(y,p,0,.27);let v=new se(.13,.175,.2,36,6),M=v.attributes.position;for(let _=0;_<M.count;_++){let T=(M.getY(_)+.1)/.2;M.setY(_,M.getY(_)-.05*T*Math.exp(-((M.getX(_)/.05)**2))),M.setX(_,M.getX(_)*(1-.12*T))}v.computeVertexNormals(),i(v,p,0,.37),i(new se(.168,.176,.04,36,1,!0),s,0,.3),i(new ae(.022,12,8),h,0,.305,.205)}if(n==="pirate"){let y=new se(.3,.3,.018,48,1),m=y.attributes.position;for(let p=0;p<m.count;p++){let v=Math.atan2(m.getZ(p),m.getX(p)),M=Math.hypot(m.getX(p),m.getZ(p))/.3;m.setY(p,m.getY(p)+M*M*(.075+.085*Math.cos(3*v-Math.PI/2+Math.PI)))}y.computeVertexNormals(),i(y,(p,v,M,_)=>p.copy(Math.hypot(v,_-.03)>.275?s:c),0,.27),i(u(.18,.85,.27),c),i(new ae(.045,16,12).scale(1,.95,.4),r,0,.345,.2);for(let p of[-1,1])i(new ae(.0115,8,8),"#0a0a0c",p*.017,.35,.219),i(new se(.009,.009,.13,6).rotateZ(p*.95),r,0,.305,.205)}if(n==="wizard"){let y=new xn(.17,.5,34,18),m=y.attributes.position;for(let v=0;v<m.count;v++){let M=(m.getY(v)+.25)/.5;m.setX(v,m.getX(v)*(1+.05*Math.sin(M*24))-.13*M*M*M),m.setZ(v,m.getZ(v)*(1+.05*Math.sin(M*24))-.05*M*M)}y.computeVertexNormals();let p=o("#0b0a26",.5);i(y,p,0,.5),i(new se(.3,.31,.016,44),p,0,.262),i(new se(.163,.172,.045,34,1,!0),h,0,.292);for(let v=0;v<9;v++){let M=v*2.4,_=.36+v*.032,T=.172*(1-(_-.25)/.5)+.006;i(new vl(.017),"#ffe27a",Math.cos(M)*T-.13*((_-.25)/.5)**3,_,.03+Math.sin(M)*T)}}if(n==="shark"){let y=o("#5d7384",.55),m=new ae(.235,36,24,0,Math.PI*2,0,Math.PI*.56),p=m.attributes.position;for(let M=0;M<p.count;M++){let _=p.getZ(M)/.235;p.setZ(M,p.getZ(M)*(_>0?1.28:1.1)),p.setY(M,p.getY(M)*(.98-.2*Math.max(0,_)))}m.computeVertexNormals(),i(m,y,0,.235);let v=new xn(.085,.2,4).scale(.25,1,1);v.rotateX(-.45),i(v,y,0,.52,-.05);for(let M of[-1,1])i(new ae(.03,14,10),r,M*.165,.345,.15),i(new ae(.016,10,8),"#0a0a0c",M*.181,.35,.17);for(let M=0;M<15;M++){let _=-.35+M/14*3.84;i(new xn(.021,.062,6).rotateX(Math.PI),"#ffffff",Math.cos(_)*.218,.178,.03+Math.sin(_)*(Math.sin(_)>0?.285:.24))}}n==="halo"&&(i(new Te(.17,.024,14,48).rotateX(Math.PI/2).rotateZ(.1),"#ffd96b",0,.56),i(new Te(.17,.012,8,48).rotateX(Math.PI/2).rotateZ(.1),l,0,.572));let x=ry(e);return n!=="phones"&&(x.translate(0,-.24,0),x.rotateX(-.13),x.translate(0,.24+({beanie:.052,santa:.052,prop:.05,viking:.045,crown:-.012,bow:-.01,chef:.02,cowboy:.035,pirate:.035,wizard:.035,shark:.01}[n]||0),-.008)),x}var ry=n=>pi(n.some(t=>!t.index)?n.map(t=>t.index?t.toNonIndexed():t):n);function FT(n,t){if(!n||n==="none")return null;let e=[],i=(l,h,u=0,f=0,d=0)=>{l.translate(u,f,d),e.push(Jn(l,typeof h=="function"?h:x=>x.set(h)))},s=new gt(wn[t]),r=new gt("#f6f4ee"),o=(l,h)=>s.clone().lerp(new gt(l),h),a=o("#05070c",.5),c=(l,h,u,...f)=>new se(l,h,u,26,...f);if(n==="shades"){for(let h of[-1,1]){let u=new Te(.06,.0125,10,30),f=new ae(.06,22,14).scale(1,1,.3);for(let x of[u,f])x.scale(1.12,.95,1),x.rotateY(h*.68),x.translate(h*.127,.19,.188);i(u,s),i(f,"#07080b");let d=new mn(.012,.016,.2);d.rotateY(h*.12),i(d,s,h*.2,.2,.06)}let l=new Te(.062,.011,8,16,Math.PI);i(l,s,0,.185,.232)}if(n==="pack"){let l=new Ms(.4,.46,.22,4,.08);i(l,s,0,.62,-.43),i(new Ms(.3,.2,.1,3,.04),a,0,.52,-.56),i(new Ms(.42,.13,.24,3,.06),o("#fff",.25),0,.82,-.43),i(new ae(.022,10,8),"#d9b24a",0,.56,-.615);for(let h of[-1,1]){let u=new Te(.24,.024,8,26,Math.PI*1.1);u.rotateY(Math.PI/2),u.rotateX(-.1),i(u,a,h*.2,.73,-.14)}}if(n==="cape"){let u=new Nn(1,1,26,16),f=u.attributes.position;for(let d=0;d<f.count;d++){let x=f.getX(d)*2,y=.5-f.getY(d),m=.97-y*.88,p=x*(1.12+.25*y),v=.235+.3*Math.pow(y,.55)+.035*Math.sin(x*13)*y;f.setXYZ(d,Math.sin(p)*v,m,-Math.cos(p)*v*1.02-.01)}u.computeVertexNormals(),i(u,(d,x,y)=>d.copy(s).lerp(r,y<.14?.8:0)),i(new Te(.235,.03,8,34).rotateX(Math.PI/2),o("#fff",.3),0,.965)}if(n==="shell"){let l=new ae(.42,84,60),h=l.attributes.position;for(let u=0;u<h.count;u++){let f=h.getZ(u);h.setXYZ(u,h.getX(u)*.93,h.getY(u)*1.02,f>0?f*.1:f*.72)}l.computeVertexNormals(),i(l,(u,f,d,x)=>{let y=Math.atan2(d-.56,f),m=Math.hypot(f,d-.56),p=m<.17?Math.abs(m-.16)<.012:Math.abs(Math.sin(y*3))<.07||Math.abs(m-.33)<.014;u.copy(p?a:s).lerp(r,p?0:.12*(m<.16?1:0))},0,.56,-.24),i(new Te(.4,.04,12,46).scale(.95,1.03,1),"#e9dcae",0,.56,-.225)}if(n==="jet"){for(let l of[-1,1])i(c(.1,.1,.4),s,l*.125,.62,-.44),i(new ae(.1,22,12,0,6.2832,0,1.5708).scale(1,1.25,1),r,l*.125,.82,-.44),i(c(.06,.1,.09),"#4b5058",l*.125,.375,-.44),i(c(.103,.103,.035),r,l*.125,.52,-.44);i(new Ms(.14,.26,.12,3,.03),"#3a3f47",0,.62,-.42),i(new ae(.03,12,10),"#ffd23f",0,.68,-.485)}if(n==="wings")for(let l of[-1,1])for(let h=0;h<2;h++)for(let u=0;u<7;u++){let f=(h?.34:.56)*(1-u*.075),d=new ae(1,12,10).scale(.055,f/2,.016);d.translate(0,-f/2,0),d.rotateZ(l*(2.15-u*.235)),i(d,(x,y,m)=>x.copy(r).lerp(s,h?.55:.12),l*(.09+u*.012),.86-u*.012,-.37-h*.022)}return ry(e)}var zT=n=>{let t=new ae(1,14,8);return t.scale(.17,.008,.03),Jn(t,e=>e.set(wn[n]).lerp(new gt("#fff"),.25))};function BT(n){let t=new Te(.4,.125,14,44);t.rotateX(Math.PI/2);let e=new gt(n),i=new gt("#fffaf0");return Jn(t,(s,r,o,a)=>s.copy(Math.sin(Math.atan2(a,r)*5)>0?e:i))}function OT(){let n=new Hn;for(let t=0;t<10;t++){let e=t%2?.035:.08,i=t/10*6.283+Math.PI/2;n[t?"lineTo":"moveTo"](Math.cos(i)*e,Math.sin(i)*e)}return new ms(n)}function kT(){let n=[];for(let e of[-1,1]){let i=new ae(1,14,10);{let s=i.attributes.position;for(let r=0;r<s.count;r++)s.setXYZ(r,s.getX(r)*.085,Math.max(-.01,s.getY(r)*.05),s.getZ(r)*.11)}i.translate(e*.15,.014,.14),i.computeVertexNormals(),n.push(Jn(i,s=>s.set("#a87a6c")));for(let[s,r]of[[-.36,.17],[0,.205],[.36,.17]]){let o=new cl(.024,r,4,8);o.rotateX(Math.PI/2),o.scale(1,.75,1),o.translate(0,.017,r/2+.04),o.rotateY(s+e*.1),o.translate(e*.15,0,.14),n.push(Jn(o,(c,l,h,u)=>c.set("#c0907f").lerp(new gt("#5a3f39"),$n(.03,0,h)*.6)));let a=new xn(.013,.06,6);a.rotateX(Math.PI/2+.3),a.translate(0,.014,r+.085),a.rotateY(s+e*.1),a.translate(e*.15,0,.14),n.push(Jn(a,c=>c.set("#1b1615")))}}let t=new xn(.1,.34,12);return t.scale(1,1,.32),t.rotateX(-2.2),t.translate(0,.1,-.37),n.push(Jn(t,e=>e.copy(Tm))),pi(n.map(e=>(e.index,e)))}function oy(n){let e=new Uint8Array(65536);for(let s=0;s<128;s++)for(let r=0;r<128;r++){let o=r%16/16,a=(s+Math.abs(o-.5)*18)%10/10,c=120+130*Math.pow(Math.sin(a*Math.PI),.7)*(.45+.55*Math.abs(Math.sin(o*Math.PI*2)))+Math.sin(r*12.9+s*78.2)*43758.5%1*14,l=(s*128+r)*4,h=r/128,u=s/128,f=n==="stripe"?Math.floor(h*4)%2:n==="dots"?Math.hypot(h*4%1-.5,u*2%1-.5)<.27:n==="check"?(Math.floor(h*4)+Math.floor(u*2))%2:n==="zig"?(u*3+Math.abs(h*4%1-.5)*1.4)%1<.42:n==="candy"?(h*3+u*2)%1<.45:n==="race"?Math.abs(u*2%1-.5)<.2:0;e[l]=e[l+1]=e[l+2]=Math.min(255,c),e[l+3]=f?0:255}let i=new Uo(e,128,128);return i.wrapS=i.wrapT=Xs,i.repeat.set(7,1),i.generateMipmaps=!0,i.minFilter=qi,i.magFilter=Dn,i.anisotropy=4,i.needsUpdate=!0,i}function ny(n=1){let t=new Te(.205,.06,12*n|0,36*n|0);{let r=t.attributes.position;for(let o=0;o<r.count;o++){let a=r.getX(o),c=r.getY(o),l=Math.atan2(c,a),h=1+.05*Math.sin(l*5+r.getZ(o)*30);r.setXYZ(o,a*h,c*h,r.getZ(o)*1.45+.012*Math.sin(l*3))}}t.rotateX(Math.PI/2),t.translate(0,1.045,0);let e=[t],i=(r,o,a,c)=>{let l=new mn(.125,r,.032,4,8,1),h=l.attributes.position;for(let u=0;u<h.count;u++){let f=.5-h.getY(u)/r,d=(1.02-f*r)/_a,x=ya(Sm,d);h.setZ(u,h.getZ(u)+ya(wm,d)+x*.97*(1+.1*(1-$n(.45,.68,d)))*Math.cos(Math.min(1,o/x))+.034+.008*Math.sin(f*9+o*20)),h.setX(u,h.getX(u)*(1+.12*f))}if(l.rotateZ(a),l.translate(o,1.02-r/2,c),e.push(l),n===1)for(let u=0;u<6;u++){let f=new se(.007,.009,.07,5),d=(1-r)/_a;f.translate((u-2.5)*.023,-r/2-.03,ya(wm,d)+ya(Sm,d)*1.04+.04),f.rotateZ(a),f.translate(o,1.02-r/2,c),e.push(f)}};i(.36,.1,.14,0),i(.25,.03,-.1,.012);let s=pi(e);return s.computeVertexNormals(),s}var xa;function Mm(n,t){return n.onBeforeCompile=e=>{e.fragmentShader=e.fragmentShader.replace("#include <opaque_fragment>",`float rv = 1. - saturate(dot(normal, normalize(vViewPosition))); outgoingLight += (diffuseColor.rgb * .6 + vec3(.05, .07, .09)) * pow(rv, 3.) * ${t};
#include <opaque_fragment>`)},n}function va(){if(xa)return xa;let n=vs("skin_c",1),t=vs("skin_n"),e=s=>(s.translate(0,-Vr*_a,0),s),i=vs("ice_n");xa={body:{hi:vf(0,Vr+.035,44,44),lo:vf(0,Vr+.035,20,22)},head:{hi:e(vf(Vr-.035,1,28,38)),lo:e(vf(Vr-.035,1,15,22))},hg:UT(),feet:kT(),fl:[-1,1].map(s=>({hi:ey(s),lo:ey(s,8,10)})),scarf:{hi:ny(),lo:ny(.55)},eye:{hi:vm(),lo:vm("",.5)},happy:vm("happy"),prop:{},star:OT(),rings:wn.map(BT),hats:{},gear:{},pats:{},sheet:new qt({vertexColors:!0,roughness:.75,side:Ee}),mstar:new de({color:"#ffd83d",side:Ee,toneMapped:!1}),ring:new qt({vertexColors:!0,roughness:.28}),cloth:new qt({vertexColors:!0,roughness:.55}),wool:Mm(new qt({vertexColors:!0,roughness:1,bumpMap:oy("solid"),bumpScale:2.6}),".7"),ball:new Ci(.36,4),skin:Mm(new qt({map:n,normalMap:t,normalScale:new et(.55,.55),roughness:.6}),"1.1"),wing:Mm(new qt({vertexColors:!0,normalMap:t,normalScale:new et(.45,.45),roughness:.55,side:Ee}),".8"),gloss:new qt({vertexColors:!0,roughness:.16}),foot:new qt({vertexColors:!0,roughness:.5}),ghost:new qt({color:"#bff2ff",emissive:"#5fd4ff",emissiveIntensity:.45,transparent:!0,opacity:.34,roughness:.2,depthWrite:!1}),stone:new qt({color:"#8d949b",normalMap:i,normalScale:new et(2.2,2.2),roughness:.92}),mw:new qt({color:"#f4f8fc",roughness:.92,normalMap:i,normalScale:new et(1.2,1.2)})};{let s=xa.ball.attributes.position;for(let r=0;r<s.count;r++){let o=s.getX(r),a=s.getY(r),c=s.getZ(r),l=1+.035*Math.sin(o*21+1)*Math.sin(a*19)*Math.sin(c*23+2);s.setXYZ(r,o*l,a*l,c*l)}xa.ball.computeVertexNormals()}return xa}function ay(n,t){let e=va(),i=n+t;if(e.pats[i])return e.pats[i];let s=e.pats["t"+t]||=oy(t),r=new qt({color:wn[n],map:s,bumpMap:s,bumpScale:2.2,roughness:.95});return r.onBeforeCompile=o=>{o.fragmentShader=o.fragmentShader.replace("#include <map_fragment>","vec4 kn = texture2D(map, vMapUv); diffuseColor.rgb = mix(vec3(.93, .92, .86), diffuseColor.rgb, kn.a) * kn.rgb;")},e.pats[i]=r}var VT=.05,GT=1.2;function HT(n,t){let e=va(),i=new ie,s=new ie,r=new ie,o=new ie;i.add(s),s.add(r,o),r.scale.set(1.02,.9,1.02),o.position.y=.925,o.scale.setScalar(GT);let a=[],c=(v,M,_=r,T={})=>{let E=Ji(v,M,{receive:!0,...T});return E.base=M,_.add(E),a.push(E),E},l={cast:!0,mirror:!0};c(e.body,e.skin,r,l),c(e.feet,e.foot).scale.set(1.12,1.3,1.12),c(e.scarf,ay(n,t.p||"solid"),r,{mirror:!0}).scale.set(1.12,1,1.12),c(e.head,e.skin,o,l),c(e.hg,e.gloss,o,{mirror:!0});let h=c(e.eye,e.gloss,o,{mirror:!0}),u=c(e.happy,e.gloss,o);h.position.y=u.position.y=DT-Vr*_a,u.visible=!1;let f=[c(e.fl[0],e.wing,r,{cast:!0}),c(e.fl[1],e.wing,r,{cast:!0})];f[0].position.set(-.335,.9,0),f[1].position.set(.335,.9,0),f.forEach(v=>v.scale.set(1.1,.92,1.1));let d=t.h&&t.h!=="none"?e.hats[t.h+n]||=NT(t.h,n):null,x=null;d&&c(d,["beanie","santa"].includes(t.h)?e.wool:e.cloth,o,l);let y=t.x&&t.x!=="none"?e.gear[t.x+n]||=FT(t.x,n):null;y&&c(y,t.x==="shades"?e.gloss:t.x==="cape"||t.x==="wings"?e.sheet:e.cloth,t.x==="shades"?o:r,l),t.h==="prop"&&(x=c(e.prop[n]||=zT(n),e.cloth,o),x.position.set(0,.515,0));let m=c(e.rings[n],e.ring,s);m.position.y=.34,m.visible=!1;let p=new ie;for(let v=0;v<4;v++)p.add(Ji(e.star,e.mstar));return p.position.y=.62,o.add(p),p.visible=!1,{g:i,tilt:s,head:o,fl:f,all:a,eye:h,happy:u,ring:m,prop:x,stars:p}}var tn=(n,t,e)=>{let i=Math.min(1,Math.max(0,(e-n)/(t-n)));return i*i*(3-2*i)},Ps=(n,t,e)=>e>n&&e<t?Math.sin((e-n)/(t-n)*Math.PI):0,bm=3.5;function iy(n,t){let e={flip:0,z:0,x:0,y:0,yaw:0,roll:0,pitch:0,sq:0,fl:.3,fr:.3,fx:0,hx:0,hy:0,hz:0,lie:0,eye:1,smile:!1};if(n===0){let i=t*2.2*Math.PI,s=Math.abs(Math.sin(i)),r=Ps(1.5,2.3,t),o=Math.sin(i);e.y=s*.34+r*.55,e.sq=s<.3?-(.3-s)*.75:.07,e.roll=.26*o*(1-r),e.x=.12*o,e.yaw=6.28318*tn(1.5,2.3,t),e.fl=1.75+.75*o,e.fr=1.75-.75*o,r&&(e.fl=e.fr=2.5),e.hz=-.35*o,e.hx=-.12,e.smile=!0}else if(n===1){let i=Math.sin(t*14),s=tn(1.55,1.8,t)*(1-tn(2.95,3.25,t));e.pitch=.1*(1-s),e.hx=.1+.1*Math.sin(t*2.6)-.45*s+.05*i,e.hy=.3*Math.sin(t*3.2),e.sq=-.12+.05*i,e.roll=.06*Math.sin(t*2.4)+s*.1*Math.sin(t*21),e.fl=.06+s*(1.5+.8*Math.sin(t*21)),e.fr=.06+s*(1.5-.8*Math.sin(t*21)),e.lie=s,e.eye=.42}else if(n===3){let i=tn(.35,1.05,t),s=tn(1.5,2.25,t),r=Ps(.35,1.05,t),o=Ps(1.5,2.25,t),a=Ps(.1,.38,t)+Ps(1.2,1.52,t),c=Ps(1.03,1.3,t)+Ps(2.23,2.55,t);e.y=1.25*r+1.7*o,e.flip=-6.28318*(i+s),e.yaw=6.28318*s,e.sq=-.32*a-.3*c+.1*(r+o),e.fl=e.fr=.3+2*Math.max(r,o)+2.1*tn(2.4,2.65,t),e.smile=t>2.4,e.eye=1.25,e.hx=-.15*tn(2.4,2.6,t)}else if(n===4){let i=tn(.05,.3,t)*(1-tn(3.05,3.35,t)),s=t*8.6;e.lie=i,e.flip=.42*Math.sin(s)*i,e.y=.16*Math.abs(Math.sin(s))*i,e.z=(.55*Math.sin(t*1.9)-.1)*i,e.sq=.16*Math.sin(s+1.2)*i,e.fl=e.fr=1.5+.5*Math.sin(s+2),e.hx=-.35*Math.sin(s-.8)*i-.15,e.eye=1.15,e.smile=t%1.2>.75,e.yaw=.9*Math.sin(t*1.1)*i}else if(n===5){let i=tn(.1,.35,t)*(1-tn(2.35,2.5,t)),s=tn(2.35,2.85,t),r=Math.sin(t*11);e.yaw=1.5708*i+12.56637*s,e.z=(.85-1.7*tn(.3,2.35,t))*i,e.pitch=(-.13+.05*r)*i,e.roll=.05*r*i,e.hx=(.16*Math.sin(t*5.5)+.06)*i,e.sq=-.05*Math.abs(r)*i,e.fl=.25+.35*i*(r>0?1:0),e.fr=.25+.35*i*(r>0?0:1)+2.45*tn(2.8,2.95,t),e.hz=-.28*tn(2.8,2.95,t),e.smile=t>2.85,e.y=.28*Ps(2.35,2.85,t),e.feet=.5*r*i}else{let i=1-tn(1.4,1.6,t),s=tn(1.42,1.62,t)*(1-tn(2.6,2.78,t)),r=tn(2.72,2.9,t),o=Math.sin(t*19);e.yaw=Math.PI*tn(0,.25,t)+Math.PI*3*tn(1.45,2.8,t),e.roll=.36*o*i,e.x=-.13*o*i,e.y=.08*Math.abs(o)*i+.6*Ps(2.66,3.02,t),e.pitch=.28*i,e.lie=s,e.fl=1.1*i+1.5*s+2.45*r,e.fr=e.fl,e.hy=1.15*i*(t%.9<.45?1:-1)*tn(.2,.35,t),e.hz=.2*o*i,e.smile=r>.5||t>.3&&t<1.4&&t%.9>.3,e.eye=s>.5?1.3:1,e.hx=-.2*r}return e}var or=class{constructor(t,e={}){this.p=HT(t,e),this.wear={ci:t,...e},bs(this.p.g),Object.assign(this,{x:0,y:0,z:0,yaw:0,lie:0,seed:Math.random()*99,spin:0,hy:0,look:null,cheer:0,fx:"",big:1,bigTo:1,sq:0,sv:0,dizzy:0,scared:0,mood:0,moodT:0,face:0,dk:0,ringOn:!1,floating:!1})}effect(t){if(this.fx===t)return;this.fx=t;let e=t&&va()[t];this.p.all.forEach((i,s)=>{i.mat=e&&!(t==="stone"&&s===2)?e:i.base}),this.p.g.mirror=t!=="ghost"}bonk(t){this.sv-=Math.min(9,t*1.5),t>4&&(this.dizzy=Math.min(2.2,t*.22))}emote(t,e){this.mood=t,this.moodT=bm,e!==void 0&&(this.face=e)}pose(t,e,i=0,s=0){let r=Math.hypot(i,s),o=r>1.2&&!this.floating?1:0;o&&!this.was&&(this.leap=.3),this.was=o,this.leap=Math.max(0,(this.leap||0)-e),this.lie+=(o-this.lie)*Math.min(1,e*(o?15:4.5)),r>.4&&(this.yaw+=Gr(Math.atan2(i,s)-this.yaw)*Math.min(1,e*12));let a=this.fx==="stone",c=a?0:1,l=t*c+this.seed,h=this.spin>0||this.scared>.5;this.moodT=Math.max(0,this.moodT-e);let u=(this.moodT>0||this.cheer)&&!a&&!o&&!this.spin?1:0,f=this.moodT>0?iy(this.mood,bm-this.moodT):iy(0,t%2.7273);this.dk+=((this.moodT>.25||this.cheer&&u?u:0)-this.dk)*Math.min(1,e*11);let d=this.dk<.004?0:this.dk,x=1-d,y=this.floating?0:f.lie*d,m=Math.min(1,this.lie+y),p=1-m;for(let O=0;O<2;O++)this.sv+=(-this.sq*190-this.sv*11)*e/2,this.sq+=this.sv*e/2;this.sq=Math.max(-.42,Math.min(.42,this.sq)),this.big+=(this.bigTo-this.big)*Math.min(1,e*7),this.dizzy=Math.max(0,this.dizzy-e);let v=Math.sin(l*2.1),M=Math.sin(l*2.1)*.014,_=(Math.sin(l*1.05)*.055+(h?Math.sin(t*24)*.08:0)+(this.dizzy?Math.sin(t*7)*.16:0))*p*x,T=Math.pow(Math.max(0,Math.sin(l*.41)),60)*Math.abs(Math.sin(l*9))*.12*c*p*x,E=this.look?qo.clamp(Gr(Math.atan2(this.look[0]-this.x,this.look[1]-this.z)-this.yaw),-1.2,1.2):Math.sin(l*.37)*Math.sin(l*.23+2)*.9;this.hy+=(E*p-this.hy)*Math.min(1,e*5)*c,this.doze=(this.doze||0)+((this.nap?1:0)-(this.doze||0))*Math.min(1,e*3);let I=Math.sin(l*.53+1)*.06*p*x-m*.9+f.hx*d+this.doze*(.42+.07*Math.sin(t*1.6)),R=Math.sin(l*.31+2)*.16*p*x,w=this.doze>.5||!c||l*.37%1<.045||(l*.23+.4)%1<.03?.08:1+(f.eye-1)*d,b=h||this.scared?1.22:1,P=d>.5&&f.smile&&!h,N=this.big,V=this.sq+f.sq*d,G=1+V*.8-M,q=1-V*.55+M,W=this.yaw+(Gr(this.face-this.yaw)+f.yaw)*d,nt=f.x*d;{let O=this.p;if(O.g.position.set(this.x+Math.cos(W)*nt,this.y+T+f.y*d+Math.sin(Math.PI*this.leap/.3)*.16,this.z-Math.sin(W)*nt),O.g.rotation.y=W,O.g.scale.setScalar(N),O.tilt.rotation.set(m*1.42+this.spin+f.pitch*d,0,_+f.roll*d+this.lie*Math.min(1,r/5)*Math.sin(t*9+this.seed)*.07),O.tilt.position.set(0,m*(.37+VT+Math.max(0,q-1)*.5),-m*.55),O.tilt.scale.set(q,G,q),O.head.rotation.set(I,this.hy*x+f.hy*d,R-_*.9+f.hz*d),O.eye.visible=!P,O.happy.visible=P,O.eye.scale.set(b,w*b,1),O.all[1].rotation.x=m*1.25,O.all[2].scale.z=1.12-m*.45,f.flip){let _t=f.flip*d,Nt=O.tilt.rotation.x;O.tilt.rotation.x+=_t,O.tilt.position.y+=.62*(Math.cos(Nt)-Math.cos(Nt+_t)),O.tilt.position.z+=.62*(Math.sin(Nt)-Math.sin(Nt+_t))}f.z&&(O.g.position.x+=Math.sin(this.face)*f.z*d*(this.mood===5?0:1)+(this.mood===5?Math.cos(this.face)*f.z*d:0),O.g.position.z+=Math.cos(this.face)*f.z*d*(this.mood===5?0:1)-(this.mood===5?Math.sin(this.face)*f.z*d:0)),O.all[1].rotation.y=(f.feet||0)*d;let ut=(.3+.1*Math.max(0,v)*p+this.lie*(.55+.12*Math.sin(t*9+this.seed))+(h?1.2+.8*Math.sin(t*34):0)+(this.floating?.5:0))*x,xt=this.floating&&Math.sin(l*.5)>.3?(1.4+.4*Math.sin(t*11))*x:0;O.fl[0].rotation.z=-ut-f.fl*d,O.fl[1].rotation.z=ut+xt+f.fr*d,O.fl[0].rotation.x=O.fl[1].rotation.x=this.lie*.35,O.ring.visible=this.ringOn||this.floating,O.prop&&(O.prop.rotation.y=t*(6+r*5)),O.stars.visible=this.dizzy>0,this.dizzy&&O.stars.children.forEach((_t,Nt)=>{let jt=t*5+Nt*1.571;_t.position.set(Math.cos(jt)*.24,.03*Math.sin(t*8+Nt),Math.sin(jt)*.24),_t.rotation.y=t*4+Nt})}}bits(){if(this.dk<.5||this.hidden)return-1;let t=bm-this.moodT,e=this.mood;return this.moodT?e<2?e:e===2?t>1.6&&t<2.6?2:-1:e===3?t>2.25?0:-1:e===4?t>.3&&t<3?2:-1:t>2.8?0:-1:this.cheer?0:-1}show(t){this.hidden=!t,this.p.g.visible=t}dispose(){sa(this.p.g)}},Em=()=>{let n=new Tt(va().ball,va().mw);return n.castShadow=!0,n},Mf=()=>{let n=va();return[n.skin,n.wing,n.gloss,n.foot,n.cloth,n.wool,n.sheet,n.ring,n.ghost,n.stone,n.mstar,n.mw,ay(0,"solid")]};var wf={P:[.629,"M 0.239 0.231 L 0.239 0.106 Q 0.239 0.054 0.211 0.027 Q 0.184 0.0 0.139 0.0 L 0.138 0.0 Q 0.089 0.0 0.06 0.027 Q 0.032 0.054 0.032 0.106 L 0.032 0.247 Q 0.032 0.353 0.064 0.408 Q 0.096 0.463 0.145 0.487 L 0.14 0.506 L 0.123 0.506 Q 0.077 0.506 0.051 0.535 Q 0.024 0.565 0.023 0.616 Q 0.022 0.666 0.05 0.697 Q 0.077 0.728 0.123 0.728 L 0.386 0.728 Q 0.487 0.728 0.55 0.667 Q 0.614 0.607 0.614 0.477 Q 0.614 0.383 0.581 0.329 Q 0.548 0.275 0.494 0.253 Q 0.44 0.231 0.377 0.231 M 0.226 0.424 Q 0.226 0.402 0.234 0.395 Q 0.243 0.388 0.265 0.388 L 0.358 0.388 Q 0.4 0.388 0.419 0.407 Q 0.438 0.427 0.438 0.463 Q 0.438 0.499 0.419 0.518 Q 0.4 0.537 0.358 0.537 L 0.265 0.537 Q 0.243 0.537 0.234 0.531 Q 0.226 0.525 0.226 0.502"],E:[.614,"M 0.276 0.002 Q 0.227 0.002 0.182 0.011 Q 0.138 0.02 0.104 0.045 Q 0.071 0.071 0.051 0.119 Q 0.032 0.168 0.032 0.247 Q 0.032 0.318 0.051 0.369 Q 0.07 0.42 0.097 0.45 Q 0.123 0.48 0.145 0.487 L 0.14 0.506 L 0.123 0.506 Q 0.077 0.506 0.051 0.535 Q 0.024 0.565 0.023 0.616 Q 0.022 0.666 0.05 0.696 Q 0.077 0.726 0.123 0.726 L 0.482 0.726 Q 0.589 0.726 0.589 0.626 Q 0.589 0.581 0.563 0.554 Q 0.537 0.527 0.482 0.527 L 0.275 0.527 Q 0.238 0.527 0.238 0.484 L 0.238 0.409 Q 0.288 0.42 0.343 0.435 Q 0.397 0.45 0.446 0.45 Q 0.493 0.45 0.516 0.429 Q 0.54 0.409 0.54 0.374 Q 0.54 0.338 0.516 0.318 Q 0.493 0.297 0.446 0.296 Q 0.397 0.295 0.342 0.31 Q 0.287 0.325 0.237 0.336 L 0.237 0.205 Q 0.237 0.186 0.247 0.178 Q 0.258 0.171 0.281 0.184 Q 0.331 0.213 0.379 0.231 Q 0.427 0.248 0.473 0.248 Q 0.538 0.248 0.572 0.214 Q 0.605 0.18 0.605 0.125 Q 0.605 0.066 0.57 0.034 Q 0.534 0.002 0.455 0.002"],N:[.686,"M 0.134 0.0 Q 0.084 0.0 0.058 0.031 Q 0.032 0.062 0.032 0.114 L 0.032 0.583 Q 0.032 0.635 0.051 0.667 Q 0.071 0.7 0.102 0.715 Q 0.134 0.73 0.171 0.73 Q 0.226 0.73 0.264 0.701 Q 0.302 0.672 0.323 0.599 L 0.431 0.23 L 0.447 0.23 L 0.447 0.614 Q 0.447 0.667 0.474 0.698 Q 0.501 0.728 0.551 0.728 Q 0.603 0.728 0.628 0.698 Q 0.654 0.667 0.654 0.614 L 0.654 0.162 Q 0.654 0.078 0.617 0.038 Q 0.58 -0.002 0.513 -0.002 Q 0.445 -0.002 0.407 0.034 Q 0.369 0.07 0.349 0.14 L 0.278 0.383 Q 0.276 0.393 0.271 0.402 Q 0.265 0.41 0.256 0.41 Q 0.245 0.41 0.241 0.402 Q 0.237 0.393 0.237 0.383 L 0.237 0.114 Q 0.237 0.062 0.211 0.031 Q 0.185 0.0 0.134 0.0"],I:[.275,"M 0.136 -0.002 Q 0.09 -0.002 0.061 0.026 Q 0.032 0.054 0.032 0.097 L 0.032 0.626 Q 0.032 0.67 0.06 0.7 Q 0.089 0.73 0.136 0.73 Q 0.186 0.73 0.214 0.701 Q 0.243 0.671 0.243 0.628 L 0.243 0.097 Q 0.243 0.054 0.212 0.026 Q 0.182 -0.002 0.136 -0.002"],S:[.644,"M 0.34 -0.003 Q 0.284 -0.003 0.228 0.009 Q 0.171 0.02 0.123 0.043 Q 0.076 0.065 0.047 0.098 Q 0.018 0.13 0.018 0.173 Q 0.018 0.228 0.053 0.261 Q 0.088 0.294 0.135 0.292 Q 0.172 0.291 0.209 0.277 Q 0.246 0.262 0.284 0.248 Q 0.323 0.234 0.362 0.234 Q 0.401 0.234 0.416 0.244 Q 0.431 0.254 0.431 0.271 Q 0.431 0.291 0.41 0.304 Q 0.389 0.317 0.357 0.324 L 0.308 0.336 Q 0.232 0.354 0.172 0.377 Q 0.112 0.399 0.077 0.436 Q 0.043 0.474 0.043 0.537 Q 0.043 0.606 0.081 0.649 Q 0.119 0.693 0.184 0.713 Q 0.249 0.733 0.329 0.733 Q 0.411 0.733 0.473 0.716 Q 0.535 0.699 0.57 0.667 Q 0.604 0.635 0.604 0.589 Q 0.604 0.54 0.578 0.512 Q 0.551 0.485 0.507 0.485 Q 0.478 0.485 0.447 0.495 Q 0.415 0.505 0.381 0.514 Q 0.346 0.524 0.307 0.524 Q 0.272 0.524 0.254 0.513 Q 0.236 0.503 0.236 0.486 Q 0.236 0.465 0.26 0.455 Q 0.284 0.445 0.339 0.431 L 0.395 0.418 Q 0.464 0.401 0.516 0.377 Q 0.568 0.353 0.597 0.314 Q 0.626 0.275 0.626 0.212 Q 0.626 0.136 0.59 0.088 Q 0.554 0.041 0.49 0.019 Q 0.426 -0.003 0.34 -0.003"],L:[.595,"M 0.032 0.631 Q 0.032 0.677 0.06 0.703 Q 0.089 0.728 0.134 0.728 Q 0.181 0.728 0.209 0.703 Q 0.237 0.677 0.237 0.631 L 0.237 0.205 Q 0.237 0.186 0.247 0.178 Q 0.257 0.171 0.28 0.184 Q 0.33 0.213 0.369 0.231 Q 0.408 0.248 0.455 0.248 Q 0.52 0.248 0.553 0.214 Q 0.586 0.18 0.586 0.125 Q 0.586 0.066 0.55 0.034 Q 0.515 0.002 0.437 0.002 L 0.231 0.002 Q 0.165 0.002 0.121 0.018 Q 0.077 0.033 0.054 0.074 Q 0.032 0.115 0.032 0.193"],A:[.709,"M 0.113 0.0 Q 0.046 0.01 0.026 0.061 Q 0.006 0.113 0.034 0.192 L 0.166 0.567 Q 0.184 0.619 0.207 0.656 Q 0.231 0.693 0.267 0.713 Q 0.302 0.733 0.355 0.733 Q 0.435 0.733 0.475 0.689 Q 0.516 0.645 0.543 0.567 L 0.674 0.192 Q 0.702 0.113 0.684 0.061 Q 0.667 0.01 0.599 0.0 Q 0.544 -0.007 0.503 0.013 Q 0.463 0.033 0.455 0.078 Q 0.449 0.108 0.454 0.128 Q 0.458 0.148 0.462 0.16 Q 0.465 0.17 0.463 0.179 Q 0.46 0.189 0.447 0.189 L 0.261 0.189 Q 0.248 0.189 0.245 0.179 Q 0.243 0.17 0.247 0.16 Q 0.251 0.148 0.255 0.128 Q 0.259 0.108 0.254 0.078 Q 0.246 0.033 0.207 0.013 Q 0.168 -0.007 0.113 0.0 M 0.428 0.329 L 0.376 0.492 Q 0.374 0.502 0.369 0.507 Q 0.365 0.513 0.355 0.513 Q 0.345 0.513 0.341 0.507 Q 0.336 0.502 0.333 0.492 L 0.282 0.329"],D:[.661,"M 0.293 0.728 Q 0.412 0.728 0.487 0.683 Q 0.563 0.639 0.6 0.557 Q 0.636 0.476 0.636 0.364 Q 0.636 0.176 0.555 0.088 Q 0.474 0.0 0.307 0.0 L 0.263 0.0 Q 0.214 0.0 0.172 0.01 Q 0.13 0.02 0.098 0.046 Q 0.066 0.073 0.048 0.121 Q 0.03 0.169 0.03 0.245 Q 0.03 0.316 0.05 0.368 Q 0.069 0.42 0.096 0.451 Q 0.123 0.482 0.145 0.489 L 0.14 0.508 L 0.123 0.508 Q 0.077 0.508 0.051 0.537 Q 0.024 0.567 0.023 0.617 Q 0.022 0.667 0.05 0.698 Q 0.077 0.728 0.123 0.728 M 0.221 0.258 Q 0.221 0.237 0.231 0.229 Q 0.24 0.221 0.259 0.221 L 0.313 0.221 Q 0.364 0.221 0.392 0.243 Q 0.42 0.265 0.431 0.299 Q 0.443 0.334 0.443 0.373 Q 0.443 0.412 0.431 0.448 Q 0.42 0.484 0.392 0.507 Q 0.364 0.53 0.313 0.53 L 0.259 0.53 Q 0.24 0.53 0.231 0.521 Q 0.221 0.513 0.221 0.491"]};var Ls=-.5,WT=[["ISLAND",1.66,0],["PEN",2.62,1.3]],Rm=new qt({color:"#e5341f",roughness:.42});Rm.onBeforeCompile=n=>{n.vertexShader=n.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vO, vU;`).replace("#include <begin_vertex>",`#include <begin_vertex>
 vO = position; vU = normal;`),n.fragmentShader=n.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vO, vU;`).replace("#include <map_fragment>",`float wob = sin(vO.x * 31.) * .07 + sin(vO.x * 13. + vO.z * 9.) * .08, snowy = smoothstep(.42, .56, normalize(vU).y + wob);
      diffuseColor.rgb = mix(diffuseColor.rgb * (.86 + .22 * smoothstep(0., .6, vO.y)), vec3(.93, .97, 1.), snowy);`).replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
 roughnessFactor = mix(roughnessFactor, .9, snowy);`)};function XT(n){let t=wf[n][1].split(" "),e=new wl,i=0,s=()=>+t[i++];for(;i<t.length;){let o=t[i++];o==="M"?e.moveTo(s(),s()):o==="L"?e.lineTo(s(),s()):o==="Q"?e.quadraticCurveTo(s(),s(),s(),s()):e.bezierCurveTo(s(),s(),s(),s(),s(),s())}let r=new yl(e.toShapes(!1),{depth:.2,bevelEnabled:!0,bevelThickness:.035,bevelSize:.022,bevelSegments:3,curveSegments:5});return r.translate(-wf[n][0]/2,.022,-.1),r}var En=null,Wr=!1,Ql=0,bf=0,qT=!1,ly=!0,Im=Rm;function YT(){let n={};En=[],WT.forEach(([t,e,i],s)=>{let o=-([...t].reduce((a,c)=>a+wf[c][0],0)*e)/2;[...t].forEach((a,c)=>{let l=wf[a][0]*e,h=bs(new Je),u=Ji(n[a]||=XT(a),Rm,{cast:!0,receive:!0,mirror:!0});u.scale.set(e,e,e*(s?.8:1.1)),h.add(u),h.visible=!1,En.push({root:h,row:s,i:c,x:o+l/2,w:l,h:e*.75,y0:i,y:9,vy:0,down:!1,at:0,q:0,qv:0,r:(c%2?1:-1)*.012,rv:0,kick:[]}),o+=l})})}function Tf(n,t){if(n||(Ni=null,Q.track=null,En?.forEach(e=>e.grow=void 0)),!En){if(!n)return;YT()}n===Wr&&!t||(Wr=n,En.forEach(e=>{if(t&&!n){e.root.visible=e.wait=!1,e.y=9,e.down=!1;return}e.at=n?(ly?1.05:.1)+(e.row?.55:0)+e.i*.085:e.i*.025,e.vy=0,n&&(e.y=11,e.down=!1,e.wait=!0,e.root.visible=!1)}),n&&(ly=!1,bf=4.5),Ql=0)}var Xr=1.35,Hr=2.15,Ni=null;function hy(){Ni={t:0,wet:!0},En?.forEach(n=>{n.at=1e9,n.wait=!0,n.root.visible=!1,n.y=n.y0,n.down=!1,n.grow=0}),uy(0)}function uy(n){let t=25-17*(n/Xr),e=Math.min(1,Math.max(0,(n-Xr+.1)/(Hr-Xr+.55))),i=1-e*e*(3-2*e);Q.track=i>.001?{p:[.55-n*.3,1.5+n*.3,Math.max(t,6.5)+5.4],l:[-.45,.55+n*.45,Math.max(t,6.5)-6],w:i}:null}function ZT(n,t,e,i){let s=Ni.t+=e;if(uy(s),n.blob.visible=s>Hr,n.fast=!0,s<Hr&&(n.lie=1),s<Xr){let r=25-17*s/Xr,o=s*6.4+.5,a=-.95+1.25*Math.abs(Math.sin(o)),c=a<-.42;return c!==Ni.wet&&(Di(n.x,r),Ni.wet=c),n.x=-.5+.35*Math.sin(s*4),n.z=r,n.y=a,n.yaw=Math.PI,n.pose(t,e,0,-13),n.p.tilt.rotation.x+=-.55*Math.cos(o)*Math.sign(Math.sin(o)),c||yn(n.x,r+.5,0,5,1,.8),!0}if(s<Hr){Ni.up||(Ni.up=!0,Di(n.x,8),es.onLeap?.());let r=(s-Xr)/(Hr-Xr);return n.x=-.5,n.z=8-6.4*r,n.y=-.3+.5*r+11.5*r*(1-r),n.yaw=Math.PI,n.pose(t,e,0,-13),n.p.tilt.rotation.x-=6.28318*r,!0}if(Ni.hit||(Ni.hit=!0,n.y=0,n.sv=-11,n.dizzy=1,tf(n.x,1.6,4.6),Q.shake=.3,Q.dv-=1.6,es.onSlam?.(),Ql=0,En?.forEach(r=>{r.at=.06+Math.abs(r.x)*.055+(r.row?.3:0)}),i.forEach((r,o)=>{o&&o!==2&&!r.hidden&&(r.sv-=7,r.hop=.45)})),s<Hr+.55){let r=(s-Hr)/.55;return n.z=1.6-1.1*(1-(1-r)*(1-r)),n.y=0,n.pose(t,e,0,-6*(1-r)-.1),n.blob.position.x=n.x,n.blob.position.z=n.z,!0}return Ni=null,Q.track=null,!1}function fy(n,t,e){En?.forEach(i=>{i.down&&i.kick.push([Math.abs(i.x-n)*.07+i.row*.05,t*e*Math.exp(-Math.abs(i.x-n)*.22)])})}var $T=[[-1.02,4.4],[1.15,4.9],[1.32,Ls,3.12],[-4.6,.4],[4.7,3.2],[5.6,Ls]],JT={1:[[0,4]],2:[[-1,4],[1,4]],3:[[-1.75,4],[0,4.3],[1.75,4]],4:[[-1.75,4.1],[0,4.4],[1.75,4.1],[-.95,2]],5:[[-1.75,4.1],[0,4.4],[1.75,4.1],[-.95,2],[.95,2]],6:[[-1.75,4.1],[0,4.4],[1.75,4.1],[-1.9,1.9],[0,1.6],[1.9,1.9]]},Kl=(n,t,e)=>e?JT[Math.max(1,Math.min(6,t))][n]||[n%2?9:-9,3]:$T[n],dy=(n,t)=>n>2&&t>3;function QT(n,t,e,i,s,r){let o=t-n.x,a=e-n.z,c=Math.hypot(o,a),l=0,h=0;if(c>.03){let f=Math.min(c>1.6||n.fast&&c>.5?7.5:1.1,c*4+.15);n.fast=f>2,l=o/c*f,h=a/c*f;let d=Math.min(1,f*s/c);n.x+=o*d,n.z+=a*d,f>3&&Math.random()<s*30&&yn(n.x,n.z,-l,-h)}else n.fast=!1;let u=Math.hypot(n.x-t,n.z-e)<.4?i:0;return n.y+=(u-n.y)*Math.min(1,s*9),[l,h,c]}var KT=(n,t,e)=>{let i=((t-n.yaw+Math.PI)%6.28318+6.28318)%6.28318-Math.PI;n.yaw+=i*Math.min(1,e*6)};function es(n,t,e,i,s,r){if(qT=s,Ql+=t,En)for(let o of En){if(o.wait&&Wr&&Ql>o.at&&(o.wait=!1,o.root.visible=!0,o.grow===0)){o.grow=.001,o.down=!0;for(let l=0;l<3;l++)yn(o.x+(l-1)*o.w*.3,Ls+.35,0,3,3,1);es.onLetter?.()}if(!o.root.visible)continue;Ql>o.at&&(Wr?(!o.down||o.y>o.y0)&&(o.vy-=34*t,o.y+=o.vy*t,o.y<=o.y0&&(o.y=o.y0,o.down||(o.down=!0,o.qv=-5.5,r||(Q.dv-=o.row?.5:.22,Q.shake=Math.max(Q.shake,o.row?.07:.03)),o.rv+=(Math.random()-.5)*1.2,o.row||yn(o.x,Ls+.3,0,3,7,.8),En.forEach(l=>{l.row<o.row&&Math.abs(l.x-o.x)<1.2&&(l.qv-=2)})),o.vy=o.vy<-6?-o.vy*.16:0)):(o.vy+=60*t,o.y+=o.vy*t,o.rv+=(o.i%2?9:-9)*t,o.y>11&&(o.root.visible=!1,o.down=!1))),o.kick=o.kick.filter(l=>(l[0]-=t,l[0]>0?!0:(o.rv+=l[1],o.qv-=Math.abs(l[1])*.7,!r&&o.row&&yn(o.x,Ls+.4,0,1,2,.6),!1)));for(let l=0;l<2;l++)o.qv+=(-o.q*260-o.qv*10)*t/2,o.q+=o.qv*t/2,o.rv+=(-(o.r-(o.i%2?.012:-.012))*150-o.rv*5)*t/2,o.r+=o.rv*t/2;o.q=Math.max(-.3,Math.min(.3,o.q)),Wr&&(o.r=Math.max(-.24,Math.min(.24,o.r)));let a=o.row&&En[o.i*2+1]?En[o.i*2+1].q*-.35:0;o.root.position.set(o.x-Math.sin(o.r)*o.h*.5,o.y-a*.3,Ls),o.root.rotation.z=o.r;let c=1;if(o.grow){o.grow+=t;let l=o.grow/.62;l>=1?o.grow=void 0:c=1-Math.pow(2,-9*l)*Math.cos(l*11)}o.root.scale.set((1-o.q*.5)*Math.min(1,.55+c*.45),Math.max(.01,(1+o.q)*c),1)}bf-=t,e.forEach((o,a)=>{if(o.hidden||Ni&&a===0&&!s&&ZT(o,n,t,e))return;let c=Kl(a,i,s),[l,h,u=0]=c;if(!s&&a===5){if(bf<0&&!o.act&&En?.every(y=>y.down)&&!r&&(o.act=1),o.act===1&&(l=3.3,h=Ls,o.x<3.62)){o.act=2,o.wait=1.5,o.bonk(9),fy(3.1,-1,2.1),es.onBonk?.();let y=e[2];y&&!y.hidden&&(y.emote(2,0),y.sv-=6)}o.act===2&&(l=o.x,h=o.z,(o.wait-=t)<0&&(o.act=0,bf=7+Math.random()*5))}if(a===2&&!s&&!(Wr&&En?.every(y=>y.down))){u=0,o.p.g.visible=!1,o.blob.visible=!1,o.drop=1,o.x=l,o.z=h,o.y=5.5;return}o.drop&&(o.drop=0,o.p.g.visible=!0,o.sv=-4);let[f,d,x]=o.act===1?(o.x-=7*t,[-7,0,9]):QT(o,l,h,u,t,n);x<.3&&o.act!==2&&KT(o,Math.atan2(We.position.x-o.x,We.position.z-o.z)*.8+(s?0:[.25,-.3,-.15,.5,-.4,-1.2][a]),t),o.blob.visible=o.y<.3,o.blob.position.x=o.x,o.blob.position.z=o.z,o.pose(n,t,f,d)})}var Am=new wr,Sf=new D,cy=new Ti,Cm=new fi;function py(n,t,e){Am.setFromCamera({x:n/innerWidth*2-1,y:1-t/innerHeight*2},We);let i=null,s=1e9,r=Ot.position.y;return e.forEach((o,a)=>{if(o.hidden)return;cy.set(Sf.set(o.x,o.y+.75+r,o.z),.72);let c=Am.ray.intersectSphere(cy,new D);c&&c.distanceTo(We.position)<s&&(s=c.distanceTo(We.position),i={k:o,i:a})}),Wr&&En.forEach(o=>{if(!o.down)return;Cm.min.set(o.x-o.w/2,o.y0,Ls-.3),Cm.max.set(o.x+o.w/2,o.y0+o.h,Ls+.3);let a=Am.ray.intersectBox(Cm,new D);a&&a.distanceTo(We.position)<s&&(s=a.distanceTo(We.position),i={l:o,x:a.x})}),i?.k&&(i.k.bonk(3),i.m=Math.random()*6|0,i.k.emote(i.m,0)),i?.l&&(i.l.vy=4.2,i.l.y+=.01,fy(i.l.x,i.x<i.l.x?-1:1,1.3)),i}function my(n,t){return Sf.set(n.x,n.y+Ot.position.y+(t?2.02:-.12),n.z+(t?0:.35)).project(We),[(Sf.x*.5+.5)*innerWidth,(-Sf.y*.5+.5)*innerHeight]}var F=n=>document.getElementById(n),Ce=()=>performance.now()/1e3,Ne=(n,t,e)=>{try{return e===void 0?n.getItem(t):n.setItem(t,e)}catch{return null}},Vf=n=>Array.from({length:n},()=>"ABCDEFGHJKLMNPQRSTUVWXYZ"[Math.random()*24|0]).join(""),Re=Ne(sessionStorage,"lf-pid");Re||Ne(sessionStorage,"lf-pid",Re=Vf(10));var Sy=Date.now();F("nick").value=Ne(localStorage,"lf-nick")||"";var Zm=()=>F("nick").value.trim().slice(0,12)||"Player",g=null,Kn=null,ge=!1,Ca=0,Ue={},Oe=!1,me=null,qr=0,ic=0,ac={},ns=0,tc=0,Bi={},Bm={},sc=null,dn=null,gy=null,zi={h:"beanie",p:"solid",x:"none"};try{Object.assign(zi,JSON.parse(Ne(localStorage,"lf-fit")||"{}"))}catch{}var $m=()=>+(Ne(localStorage,"lf-wins")||0),Jm=n=>Eu.some(t=>t[0]===n)?n:"none",Qm=n=>Au.some(t=>t[0]===n)?n:"solid",Km=n=>Cu.some(t=>t[0]===n)?n:"none",mc=n=>({h:n.h,p:n.p,x:n.x}),In=n=>g.set.team&&!g.set.game?n%2:n,en=()=>g.set.turns!==0,lc=n=>n>=0&&(!en()||g.act===n),cr=()=>g&&g.host===Re,he=()=>g?g.pl.findIndex(n=>n.id===Re):-1,xe=n=>Math.round(n*1e3)/1e3,gn=()=>`${g.id}.${g.rd}.${g.T}`,hr=(n,t=g.P)=>t.filter(e=>e[0]===n&&e[3]).length,Vn=()=>Be.peers().filter(n=>n.code===Kn),Pm={},wy=-9,Lm=0;function is(n){if(n===Re)return 0;let t=Vn().find(i=>i.pid===n);if(!t)return 1e9;t.off?Pm[n]??=Date.now():delete Pm[n];let e=Be.age(n);return Math.max(t.off?Date.now()-Pm[n]:0,e>12e3?e:0)}var Ra=n=>is(n)===0,Ns=n=>!ge&&!!n&&!n.b&&is(n.id)>2e3,jT=n=>is(n)>9e4,jm=n=>n.map(t=>({...t,b:t.b===1?1:!ge&&jT(t.id)?2:0}));document.addEventListener("visibilitychange",()=>{if(document.hidden){Lm=Date.now(),Be.publish({off:1});return}Be.publish({off:null}),Lm&&Date.now()-Lm>1500&&(wy=Ce(),Rf=9,Jr=Ce())});var Ty=(n,t)=>{let e=String(t.nick).slice(0,12);return e==="Player"?-1:n.findIndex(i=>i.b!==1&&i.n===e&&i.id!==t.pid&&is(i.id)>2e3)},Ef="";function tE(){if(!g||ge){Ef="";return}let n=g.pl.filter(Ns),t=n.map(i=>i.id).join();if(t===Ef)return;let e=Ef.split(",").filter(Boolean);if(Ef=t,g.ph==="lobby")return o_();n.forEach(i=>e.includes(i.id)||kn(i.n+" stepped away")),e.forEach(i=>{let s=g.pl.find(r=>r.id===i);s&&!s.b&&!Ns(s)&&kn(s.n+" is back")}),Xm()}function Cn(n){let t=g;g={...g,...n,v:g.v+1},n.P&&g.H?.length&&(g.H=g.P.map((e,i)=>e[3]?g.H[i]??-1:-1)),ge||Be.publish({g}),no(t)}var eE=()=>!ge&&g&&Ne(sessionStorage,"lf-g",JSON.stringify({g,code:Kn}));function Ia(){Be.publish({pid:Re,nick:Zm(),code:ge?null:Kn,born:Sy,fit:zi,...g&&cr()&&!ge?{g}:{}})}function Ey(n){ro(),ge=n,Kn=n?"BOTS":Vf(4),Ue={},Ay(n?3:0)}function Ay(n){let t={};try{t=JSON.parse(Ne(localStorage,"lf-set5")||"null")||{...JSON.parse(Ne(localStorage,"lf-set4")||"{}"),turns:0,seal:1}}catch{}let e=Cy({...Mp,...t,bots:n});ns=0,Bm={},g={v:0,id:Vf(5),host:Re,ph:"lobby",set:e,pl:[],rd:0,T:0,R:7,R0:7,P:[],A:[],S:[],tw:{}},Ia(),Cn({pl:Hf()})}function Cy(n){let t={...Mp};for(let e in bp){let[i,s]=bp[e],r=Math.round(+n?.[e]);Number.isFinite(r)&&(t[e]=Math.min(s,Math.max(i,r)))}return t.pw=Tn.map((e,i)=>Array.isArray(n?.pw)?n.pw[i]?1:0:1),t}function Gf(n,t){g&&(cr()?Ry(n,t):Be.publish({rq:{n:Date.now(),v:g.v,k:n,d:t}}))}function Ry(n,t){if(n==="set"&&g.ph==="lobby"){let e=Cy({...g.set,...t});e.bots=Math.min(e.bots,Yt.maxPlayers-g.pl.filter(i=>!i.b).length),Cn({set:e})}n==="start"&&(g.ph==="lobby"||g.ph==="over")&&nE(),n==="room"&&g.ph==="over"&&Iy()}function Iy(){Cn({ph:"lobby",P:[],A:[],S:[],U:[],I:[],K:[],F:[],H:[],J:[],L:[],Z:null,C:null,M:null,w:null,wt:0,rp:0,pl:Hf()})}function gc(n){if(ro(),n=n.trim().toUpperCase(),n.length!==4)return Uf("Codes are four letters.");ge=!1,Kn=n,g=null,Ue={},ns=Ce(),Ia(),Uf("Opening room "+n+"\u2026"),e0(),so()}var Df=()=>{let n=/^#([A-Za-z]{4})$/.exec(location.hash);return n?n[1].toUpperCase():null},Py=n=>{if(!0)try{history.replaceState(null,"",n?"#"+n:location.pathname)}catch{}};function Ly(n){Kn=null,g=null,ge=!1,me=null,ns=0,r0(),n!==!0&&Py(null),Ne(sessionStorage,"lf-g",""),Be.publish({code:null,g:null,aim:null}),zf("home"),so()}var Uf=n=>{F("netmsg").textContent=n};function Hf(){let n=[{id:Re,n:Zm(),t:Sy,h:zi.h,p:zi.p,x:zi.x},...ge?[]:Vn().filter(s=>Ra(s.pid)||is(s.pid)<18e4&&g.pl.some(r=>r.id===s.pid&&!r.b)).map(s=>({id:s.pid,n:String(s.nick).slice(0,12),t:+s.born||0,h:Jm(s.fit?.h),p:Qm(s.fit?.p),x:Km(s.fit?.x)}))];for(let s of n.filter(r=>is(r.id)>2e3))s.n!=="Player"&&n.some(r=>r!==s&&r.n===s.n&&Ra(r.id))&&n.splice(n.indexOf(s),1);let t=g.pl.filter(s=>!s.b).map(s=>n.find(r=>r.id===s.id)).filter(Boolean),e=[...t,...n.filter(s=>!t.includes(s)).sort((s,r)=>s.t-r.t)].slice(0,Yt.maxPlayers),i=["Pebble","Biscuit","Admiral","Squid","Waffles"].slice(0,Math.min(g.set.bots,Yt.maxPlayers-e.length));return[...e.map(s=>({id:s.id,n:s.n,h:s.h,p:s.p,x:s.x,s:0,k:0,w:g.tw?.[s.id]||0})),...i.map((s,r)=>({id:"bot"+r,n:s,h:["santa","prop","top","wizard","viking"][r],x:["none","shades","none","none","cape"][r],p:["stripe","dots","solid","check","stripe"][r],b:1,s:0,k:0,w:g.tw?.["bot"+r]||0}))]}function Wf(n){return n&&typeof n=="object"&&Number.isFinite(n.v)&&Array.isArray(n.pl)&&n.pl.length<=6&&Array.isArray(n.P)&&n.P.length<=24&&n.set&&nn[n.set.map]&&Array.isArray(n.set.pw)&&["I","K","H","F","U","J","L"].every(t=>n[t]===void 0||Array.isArray(n[t])&&n[t].length<=30)&&["lobby","aim","slide","card","round","over"].includes(n.ph)&&(n.C?Array.isArray(n.C.h)&&n.C.h.length===n.pl.length&&Array.isArray(n.C.d)&&Array.isArray(n.C.p)&&n.C.p.length>0&&!!n.C.h[n.C.t]:n.ph!=="card")}var $r=!1,Qr=()=>Object.keys(Bi).map(Number).sort((n,t)=>n-t);function t0(){if(xi||!g||ge||cr())return;if(g.ph==="card"){let r=g.pl[g.C.t],o=r.b||r.id===Re?null:Vn().find(l=>l.pid===r.id),a=h_(o),c=a&&mf(g.C,a);c&&c.w===void 0&&u_(c);return}if(g.ph!=="aim")return;if(!en()){if(!Oe&&he()>=0)return;let r=g.pl.some(l=>l.b)?Vn().find(l=>l.pid===g.host)?.bp:{},{acts:o,all:a}=Oy();if(!a||!r||g.pl.some(l=>l.b)&&r.k!==gn())return;let c=g;g={...g,...Vy(o,r),v:g.v+1},$r=!0,no(c);return}if(g.pl[g.act].b)return;let n=g.act,t=n===he(),e=t?{k:gn(),a:Ue,l:Oe,u:Qr()}:Vn().find(r=>r.pid===g.pl[n].id)?.aim;if(!e?.l||e.k!==gn())return;let i=Gy(n,e.a,Array.isArray(e.u)?e.u:[]);if(!i)return;let s=g;g={...g,...i,v:g.v+1},$r=!0,no(s)}function e0(){if(!Kn||ge){so();return}if(xi)return;let n=null;for(let t of Vn())Wf(t.g)&&(g||t.g.ph==="lobby"||Be.age(t.pid)<12e3)&&(!n||t.g.v>n.v||t.g.v===n.v&&t.g.host<n.host)&&(n=t.g);if($r&&n?.v===g.v&&n.host===g.host){$r=!1;let t=i=>JSON.stringify([i.ph,i.A,i.S,i.U,i.C]);if(t(n)===t(g)){g=n,g.C&&p_();return}let e=g;g=n,no(e);return}if(n&&(!g||n.v>g.v||n.v===g.v&&n.host<g.host)){let t=g;$r=!1,g=n,ns=0,Be.publish({g:null}),no(t)}}function nE(){g={...g,pl:Hf()},!(g.pl.length<2)&&Cn({id:Vf(5),rd:0,pl:g.pl.map(n=>({...n,s:0,k:0})),...g.set.game?c_(1,g.pl.length):Ny(1)})}var Dy=()=>{let n=Math.random()*6.283;return[xe(Math.cos(n)*Yt.wind),xe(Math.sin(n)*Yt.wind)]},n0=()=>g.set.pow?Tn.map((n,t)=>t).filter(n=>g.set.pw[n]):[],wa=n=>n[Math.random()*n.length|0];function Uy(n,t,e,i){let s=n0(),r=nn[g.set.map];if(!s.length||n.length>=Yt.maxItems)return n;for(let o=0;o<40;o++){let a=Math.random()*6.283,c=Math.sqrt(Math.random())*i*.8,l=xe(Math.cos(a)*c),h=xe(Math.sin(a)*c);if(zn({...r,hole:r.hole&&r.hole+.6},i*.86,l,h)&&!(t.some(u=>u[3]&&Math.hypot(u[1]-l,u[2]-h)<1.3)||e.some(u=>Math.hypot(u[0]-l,u[1]-h)<1.3)||n.some(u=>Math.hypot(u[1]-l,u[2]-h)<2)||r.rocks.some(u=>Math.hypot(u[0]*g.R0-l,u[1]*g.R0-h)<u[2]+.8)))return[...n,[wa(s),l,h]]}return n}function Ny(n){let t=g.pl.length,e=xe(Yt.radius[t]*g.set.size/100),i=Yt.penguins[t],s=[],r=nn[g.set.map];for(let h=0;h<t;h++){let u=Da(h,t),f=e*(t>4?.7:.62);for(let d=0;d<i;d++){let x=(d-(i-1)/2)*Math.min(1.6,e*.24),y=Math.cos(u)*f-Math.sin(u)*x,m=Math.sin(u)*f+Math.cos(u)*x;for(let p=0;p<30&&!zn(r,e*.93,y,m);p++)y*=.96,m*=.96;s.push([h,xe(y),xe(m),1])}}g={...g,R0:e};let o=n0(),a=s.map(()=>-1),c=g.set.wx===3?wa([0,1,2]):g.set.wx;if(o.length&&g.set.give)for(let h=0;h<t;h++)a[wa(s.map((u,f)=>f).filter(u=>s[u][0]===h))]=wa(o);let l=[];for(let h=0;h<(t>2?3:2);h++)l=Uy(l,s,[],e*.9);return{M:null,I:l,H:a,K:[],F:[],U:[],J:[],L:[],Z:Math.random()<.4?s0(e):null,rp:0,wt:c,w:c===1?Dy():null,ph:"aim",rd:n,T:1,act:(n-1)%t,first:(n-1)%t,R0:e,R:e,next:Kr(e),P:s,A:[],S:[],W:-1}}var Da=(n,t)=>Math.PI/2+n/t*2*Math.PI,Kr=n=>xe(Math.max(Yt.minRadius+nn[g.set.map].hole,n*(1-g.set.melt/100))),cc=n=>{let t=+n?.[0]||0,e=+n?.[1]||0,i=Math.sqrt(t*t+e*e);return Number.isFinite(i)?(i>Yt.launch&&(t*=Yt.launch/i,e*=Yt.launch/i),[xe(t),xe(e)]):[0,0]},Rf=0;function iE(){let n="";if(!ge&&Kn&&!0){if(!Be.up())n="Reconnecting\u2026";else if(g&&g.ph!=="lobby"&&Be.connected()){let i=Ce()-Ca,s=g.ph==="card"?g.pl[g.C.t]:g.ph==="aim"&&(en()?g.pl[g.act]:g.pl.find(Ns));s&&Ns(s)&&i<10&&(n=`Giving ${s.n} ${Math.max(1,Math.ceil(8-i))}s to come back\u2026`)}}Rf=n?Rf+1:0;let t=F("sig"),e=Rf>15;t.hidden===e&&(t.hidden=!e),e&&t.textContent!==n&&(t.textContent=n)}function Xf(){if(xi||(iE(),tE(),!ge&&g&&document.hidden&&g.pl.some(t=>!t.b&&t.id!==Re&&Ra(t.id))))return;if(!g){ns&&Be.connected()&&Ce()-ns>4?Ay(0):ns&&Ce()-ns>9&&Uf("This phone can\u2019t reach the game service. Check your connection or try cell data.");return}let n=Ce()-Ca;if(!cr()){let t=Vn(),e=t.map(c=>c.pid).filter(Ra),i=t.find(c=>c.pid===g.host),s=!!i?.off&&is(g.host)>1500,r=!i||!Wf(i.g)||s||Be.age(g.host)>14e3,o=(g.ph==="aim"||g.ph==="card")&&n>g.set.time+9||g.ph==="slide"&&n>15||g.ph==="round"&&n>15;if(!r&&!o){tc=0;return}if(tc||=Ce(),Ce()-tc<(s?.4:g.ph==="lobby"?2:4)||!Be.connected())return;(g.pl.find(c=>!c.b&&c.id!==g.host&&(c.id===Re||e.includes(c.id)))||{id:[Re,...e.filter(c=>c!==g.host)].sort()[0]}).id===Re&&(tc=0,Cn({host:Re}));return}if(!(!ge&&!Be.connected())){if(!ge)for(let t of Vn()){let e=t.rq;if(e&&e.n!==Bm[t.pid]&&Be.age(t.pid)<12e3&&(Bm[t.pid]=e.n,e.v>=g.v-3)){Ry(e.k,e.d);return}}if(!ge&&Ce()-wy<2.5){Ca=Ce();return}if(g.ph==="over"&&n>20)return Iy();if(g.ph==="card")return AE(n);if(g.ph==="round"&&g.set.game){if(n>(g.M?7:4.8)){let t=f_(g.pl);Cn({pl:t,...c_(g.rd+1,t.length)})}return}if(g.ph==="lobby"){let t=Hf();JSON.stringify(t)!==JSON.stringify(g.pl)&&Cn({pl:t})}else if(g.ph==="aim"){if(en())return aE(n);let t=g.P.findIndex((s,r)=>s[3]&&g.pl[s[0]].b&&!ac[r]);t>=0?ac[t]=cc(Tp(g,t)):jl?.k!==gn()&&(jl=oE(),!ge&&g.pl.some(s=>s.b)&&Be.publish({bp:jl}));let{acts:e,all:i}=Oy(!0);if(jl?.k!==gn()||!i&&n<g.set.time+(ge?0:.9))return;Cn(Vy(e,jl))}else if(g.ph==="slide"){if(ic||(ic=Fl(g).t+(g.M?2.6:1)+fE()),n<ic)return;let t=Fl(g),e=jm(g.pl);t.events.forEach(u=>{u.k==="fall"&&!u.b.ball&&u.by>=0&&In(u.by)!==In(u.b.o)&&e[u.by].k++});let i=g.P.map((u,f)=>[u[0],xe(t.B[f].x),xe(t.B[f].z),t.B[f].on?1:0]),s=()=>[...new Set(i.filter(u=>u[3]).map(u=>In(u[0])))],r=g.R,o=s(),a=g.K.map(u=>[...u]),c=en()?[...g.F]:[],l=[];for(let[u,f]of g.U||[])f===vx&&a.push([g.P[u][1],g.P[u][2],Yt.bumperLasts]),f===Zi&&en()&&!c.includes(u)&&c.push(u);let h={H:i.map((u,f)=>u[3]?t.H[f]??-1:-1),I:t.I,K:a,F:c.filter(u=>i[u][3]),U:[],J:l,L:t.B.filter(u=>!u.ball&&u.ring&&u.on).map(u=>u.i),Z:g.Z&&g.Z[2]===0?null:g.Z,M:rE(i),rp:t.events.some(u=>u.k==="fall"&&!u.b.ball)?1:0};if(en())return o.length>1?Hy(i,e,h):km(i,r,e,o,h);if(o.length>1&&(r=Kr(g.R),[i,h.L]=zy(i,r,h.L),o=s(),o.length<2&&(h.rp=0)),o.length>1){let u=By(h,i,r);return Cn(Om({ph:"aim",T:g.T+1,P:i,R:r,pl:e,A:[],S:[],next:Kr(r),...h,...u,rp:0}))}km(i,r,e,o,h)}else g.ph==="round"&&n>(g.rp?8.6:3.8)&&(g={...g,pl:Om({P:[],H:[],pl:g.pl}).pl},Cn({pl:g.pl,...Ny(g.rd+1)}))}}function Fy(n,t,e){let i=n[t];if(e!==$i)return sE(n,t,e),[t,e];let s=i0(t,i);return n[t]=0,[t,e,s]}function i0(n,t){let e=g.P[n][1]+t[0]/Yt.launch*6,i=g.P[n][2]+t[1]/Yt.launch*6,s=-1,r=1e9;return g.P.forEach((o,a)=>{if(!o[3]||In(o[0])===In(g.P[n][0]))return;let c=Math.hypot(o[1]-e,o[2]-i);c<r&&(r=c,s=a)}),s}function zy(n,t,e=[]){let i=nn[g.set.map];return e=[...e],n=n.map((s,r)=>{if(!s[3]||zn(i,t,s[1],s[2]))return s;if(!e.includes(r))return[s[0],s[1],s[2],0];e=e.filter(c=>c!==r);let[,o,a]=s;for(let c=0;c<40&&!zn(i,t*.93,o,a);c++)o*=.96,a*=.96;return[s[0],xe(o),xe(a),1]}),[n,e]}function sE(n,t,e){let i=e===_p?Yt.speedBoost:e===Zi?Yt.stoneSpeed:1;n[t]=[xe(n[t][0]*i),xe(n[t][1]*i)]}function s0(n,t=en()?1:0){if(!g.set.seal)return null;let e=nn[g.set.map];for(let i=0;i<40;i++){let s=Math.random()*6.283,r=Math.sqrt(Math.random())*n*.66,o=xe(Math.cos(s)*r),a=xe(Math.sin(s)*r);if(zn({...e,hole:e.hole&&e.hole+.9},n*.85,o,a)&&!e.rocks.some(c=>Math.hypot(c[0]*g.R0-o,c[1]*g.R0-a)<c[2]+1))return[o,a,t]}return null}function rE(n){if(!g.set.gore||Math.random()>(en()?.3:.6))return null;let t={};n.forEach(i=>{i[3]&&(t[i[0]]=(t[i[0]]||0)+1)});let e=n.map((i,s)=>s).filter(i=>n[i][3]&&t[n[i][0]]>1);return e.length?[Math.random()*Tu.length|0,wa(e),xe(1.25+Math.random()*.5)]:null}function Om(n){let t=n.pl||g.pl,e=n.P,i=[...n.H],s=[];if(!ge)for(let r of Vn()){if(!Ra(r.pid)||t.some(u=>u.id===r.pid))continue;let o={id:r.pid,n:String(r.nick).slice(0,12),h:Jm(r.fit?.h),p:Qm(r.fit?.p),x:Km(r.fit?.x),w:g.tw?.[r.pid]||0},a=Ty(t,r);if(a>=0){t=t.map((u,f)=>f===a?{...u,...o,w:u.w,b:0}:u);continue}if(t.length>=Yt.maxPlayers){let u=t.findIndex(f=>f.b===1);u>=0&&(t=t.map((f,d)=>d===u?{...o,s:f.s,k:f.k}:f));continue}let c=t.length,l=e.filter(u=>u[3]),h=l.length?Math.max(1,Math.round(l.length/new Set(l.map(u=>u[0])).size)):0;t=[...t,{...o,s:0,k:0}],e=[...e];for(let u=0;u<h&&e.length<24;u++){let f=null,d=-1,x=nn[g.set.map],y=n.next||g.R;for(let m=0;m<60;m++){let p=Math.random()*6.283,v=y*(.6+Math.random()*.22),M=xe(Math.cos(p)*v),_=xe(Math.sin(p)*v);if(!zn({...x,hole:x.hole&&x.hole+.7},y*.9,M,_)||x.rocks.some(E=>Math.hypot(E[0]*g.R0-M,E[1]*g.R0-_)<E[2]+.7)||(n.I||[]).some(E=>Math.hypot(E[1]-M,E[2]-_)<1.1)||(n.K||[]).some(E=>Math.hypot(E[0]-M,E[1]-_)<1.2))continue;let T=Math.min(9,...e.filter(E=>E[3]).map(E=>Math.hypot(E[1]-M,E[2]-_)));T>d&&(d=T,f=[M,_])}if(!f)break;s.push(e.length),e.push([c,...f,1]),i.push(-1)}}return{...n,pl:t,P:e,H:i,J:s}}function By(n,t,e){let i=nn[g.set.map],s=n.K.map(c=>[c[0],c[1],c[2]-1]).filter(c=>c[2]>0&&zn(i,e*.95,c[0],c[1])),o=n.I.filter(c=>zn(i,e*.95,c[1],c[2]));for(let c=0;c<2;c++)o=Uy(o,t,s,Kr(e));let a=n.Z&&zn(i,e*.9,n.Z[0],n.Z[1])?n.Z:null;return!a&&Math.random()<(en()?.6:.75)&&(a=s0(e)),{K:s,I:o,Z:a,w:g.wt===1?Dy():null}}var jl=null;function oE(){let n=g.P.map((e,i)=>i).filter(e=>g.P[e][3]&&g.pl[g.P[e][0]].b&&g.H[e]>=0&&Math.random()<.55),t={};return g.pl.forEach((e,i)=>{if(!e.b||g.P.map((h,u)=>u).filter(h=>g.P[h][0]===i&&g.P[h][3]).length)return;let r=g.P.filter(h=>h[3]),o=r[Math.random()*r.length|0];if(!o)return;let[a,c]=Fs(i),l=Math.hypot(o[1]-a,o[2]-c)||1;t[i]=[xe((o[1]-a)/l*9),xe((o[2]-c)/l*9)]}),{k:gn(),a:{...ac},u:n,s:t}}function Oy(n){let t=Vn(),e={},i=!0;return g.pl.forEach((s,r)=>{if(s.b)return;if(s.id===Re){e[r]={a:Ue,u:Qr()},Oe||(i=!1);return}let o=t.find(a=>a.pid===s.id);if(!o){n||(i=!1);return}o.aim?.k===gn()&&(e[r]={a:o.aim.a||{},u:o.aim.u}),!(n&&is(s.id)>8e3)&&(o.aim?.k!==gn()||!o.aim.l)&&(i=!1)}),{acts:e,all:i}}var ky=[Zi,Ul,Lr,bu];function Vy(n,t){let e=[],i=[...g.H],s=[],r=g.P.map((o,a)=>o[3]?cc(g.pl[o[0]].b?t.a?.[a]:n[o[0]]?.a?.[a]):0);return g.pl.forEach((o,a)=>{if(!hr(a)){let l=o.b?t.s?.[a]:n[a]?.a?.s;if(!l||(l=cc(l),!l[0]&&!l[1]))return;let[h,u]=Fs(a);e.push([a,xe(h),xe(u),l[0],l[1]]);return}let c=o.b?t.u:n[a]?.u;g.P.forEach((l,h)=>{l[0]!==a||!l[3]||!(i[h]>=0)||!Array.isArray(c)||!c.includes(h)||!r[h][0]&&!r[h][1]&&!ky.includes(i[h])||(s.push(Fy(r,h,i[h])),i[h]=-1)})}),{ph:"slide",S:e,A:r,H:i,U:s}}function aE(n){let t=g.act,e=g.pl[t],i=!hr(t),s=null,r=!1,o=[];if(e.b){if(n<1.1)return;if(r=!0,i){let c=g.P.filter(d=>d[3]),[l,h]=Fs(t),u=c[Math.random()*c.length|0],f=Math.hypot(u[1]-l,u[2]-h)||1;s={s:[(u[1]-l)/f*9,(u[2]-h)/f*9]}}else{let c=g.P.map((h,u)=>u).filter(h=>g.P[h][0]===t&&g.P[h][3]),l=c[Math.random()*c.length|0];s={[l]:Tp(g,l,22,!0)},o=Math.random()<.7?c:[]}}else if(e.id===Re)s=Ue,r=Oe,o=Qr();else{let c=Vn().find(l=>l.pid===e.id);c?.aim?.k===gn()&&(s=c.aim.a,r=!!c.aim.l,o=Array.isArray(c.aim.u)?c.aim.u:[]),!r&&is(e.id)>2e3&&n>8&&(r=!0)}if(!r&&n<g.set.time+(ge?0:2.5))return;let a=Gy(t,s,o);if(a)return Cn(a);Hy(g.P,g.pl,{H:g.H,I:g.I,K:g.K,F:g.F,J:[],L:g.L,Z:g.Z,U:[]})}function Gy(n,t,e){let i=!hr(n),s=g.pl[n],r=i?-1:g.P.findIndex((f,d)=>f[0]===n&&f[3]&&t?.[d]),o=cc(i?t?.s:t?.[r]);if(!o[0]&&!o[1])return null;let[a,c]=Fs(n),l=g.P.map((f,d)=>d===r?o:0),h=[...g.H],u=[];if(!i&&h[r]>=0&&e.includes(r)){let f=[...l],d=Fy(f,r,h[r]);(!s.b||Fl({...g,A:f,S:[],U:[d]}).B[r].on)&&(l[r]=f[r],u.push(d),h[r]=-1)}return{ph:"slide",S:i?[[n,xe(a),xe(c),o[0],o[1]]]:[],A:l,H:h,U:u}}function Hy(n,t,e){let i=t.length,s=(g.act+1)%i,r=s===g.first,o=g.R,a={},c=e.F.filter(u=>g.P[u][0]!==s);if(r){o=Kr(g.R),[n,e.L]=zy(n,o,e.L);let u=[...new Set(n.filter(f=>f[3]).map(f=>In(f[0])))];if(u.length<2)return km(n,o,t,u,{...e,rp:0});a=By(e,n,o)}let l="Z"in a?a.Z:e.Z||(Math.random()<.25?s0(o,2):null),h=l&&l[2]>0?[l[0],l[1],l[2]-1]:l;Cn(Om({ph:"aim",T:g.T+1,act:s,P:n,R:o,pl:t,A:[],S:[],next:Kr(o),...e,F:c,...a,Z:h,rp:0}))}function km(n,t,e,i,s){let r=n.find(c=>c[3])?.[0]??-1;e=e.map((c,l)=>({...c,s:c.s+(r>=0&&In(l)===In(r)?1:0)}));let o=r>=0&&e[r].s>=g.set.win,a={...g.tw};o&&e.forEach((c,l)=>{In(l)===In(r)&&(c.w=a[c.id]=(a[c.id]||0)+1)}),Cn({ph:o?"over":"round",P:n,R:t,pl:e,W:r,tw:a,A:[],S:[],...s,F:[],U:[]})}var Fs=n=>{let t=Da(n,g.pl.length),e=g.R+1.15;return[Math.cos(t)*e,Math.sin(t)*e]},Dt=[],Yr=[],jr=[],hc=[],to=[],xc="",uc=[];function r0(){$y(),N1(),ym(!1),Zr=null,F("hand").replaceChildren(),F("suits").hidden=!0,me=null,Dt.forEach(n=>n.dispose()),Yr.forEach(n=>Ot.remove(n)),jr.forEach(sa),hc.forEach(Hp),hc=[],Xl([]),ef([]),p1(),dn=null,Pa.forEach(n=>n.s.parent?.remove(n.s)),Pa=[],to=[],Dt=[],Yr=[],jr=[],xc="",Ds.forEach(n=>{n.visible=!1,n.spot&&(n.spot.visible=!1)}),Pf.forEach(n=>n.visible=!1),rc=0,Wm="",ar=[],lr=0,Fi&&(Fi.visible=!1),ha(0)}var Wy=new Wi(.56,.66,40).rotateX(-Math.PI/2),Xy=wn.map(n=>new de({color:n,transparent:!0,opacity:.95,depthWrite:!1,toneMapped:!1})),qy=Su.map(n=>new de({color:n.c,transparent:!0,opacity:.95,depthWrite:!1,toneMapped:!1}));function Yy(){r0(),xc=g.id+g.rd;let n=g.pl.length;g.P.forEach(e=>{let i=new or(e[0],mc(g.pl[e[0]]));i.x=e[1],i.z=e[2],hc.push(Ku()),i.yaw=Math.atan2(-e[1],-e[2]),i.dead=!e[3],i.dead&&(i.floating=!0,i.y=-.86),Dt.push(i);let s=bs(Ji(Wy,g.set.team?qy[e[0]%2]:Xy[e[0]],{order:2}));s.position.y=.02,s.visible=!1,jr.push(s)});let t=he();Q.az=Da(Math.max(0,t),n)}function Zy(n){let t=new or(n[0],mc(g.pl[n[0]]));t.x=n[1],t.z=n[2],hc.push(Ku()),t.yaw=Math.atan2(-n[1],-n[2]),Dt.push(t);let e=bs(Ji(Wy,g.set.team?qy[n[0]%2]:Xy[n[0]],{order:2}));return e.position.y=.02,e.visible=!1,jr.push(e),t}var eo=[],Ma=2.1,xy=.6;function lE(n){n.forEach((e,i)=>{let s=g.P[e],r=Dt[e];if(!s||!r)return;let o=Math.atan2(s[2],s[1]),a=As(s[1],s[2]),c=u1(),l=Math.cos(o-Q.az)>0?Q.az:Q.az+Math.PI;r.riding=!0,eo.push({k:r,m:c,a:o,turn:Gr(l+(i-(n.length-1)/2)*.3-o),e:a,t:-i*.35,x:s[1],z:s[2],yaw:r.yaw})});let t=g.P[n[0]]?.[0];g.pl[t]&&(kn(t===he()?"You floated in. Good luck!":g.pl[t].n+" floated in!"),Ft.arrive())}function cE(n,t){eo=eo.filter(e=>{e.t+=t;let{k:i,m:s}=e,r=Math.max(0,e.t),o=Math.min(1,r/Ma),a=1-(1-o)*(1-o),c=e.e+1.25+7*(1-a),l=e.a+e.turn*(1-a),h=Math.max(0,r-Ma-xy),u=Math.cos(l)*(c+h*1.3),f=Math.sin(l)*(c+h*1.3),d=-.36+.05*Math.sin(n*2.2+e.a)-(r>Ma?.13*Math.exp(-(r-Ma)*3)*Math.cos((r-Ma)*9):0)-h*.35;if(s.position.set(u,d,f),s.rotation.set(.05*Math.sin(n*1.7),e.a*3+r*.25,.05*Math.cos(n*1.9)),o<1&&Math.random()<t*14&&yn(u+Math.cos(e.a)*.8,f+Math.sin(e.a)*.8,Math.cos(e.a)*4,Math.sin(e.a)*4),i.riding){let x=(r-Ma)/xy;i.yaw=e.yaw,x<0?(i.x=u,i.z=f,i.y=d+.24,!e.hi&&o>.1&&(e.hi=!0,i.emote(0,e.yaw))):x<1?(e.off||(e.off=!0,i.moodT=0,i.sv=5),i.x=u+(e.x-u)*x,i.z=f+(e.z-f)*x,i.y=(d+.24)*(1-x)+4.4*x*(1-x)):(i.riding=!1,i.x=e.x,i.z=e.z,i.y=0,i.sv=-7,yn(i.x,i.z,0,0,16,1.3),Ft.thud(5))}return h>1.6?(Wp(s),!1):!0})}var $y=()=>{eo.forEach(n=>{n.k.riding=!1,Wp(n.m)}),eo=[]};function hE(n,t){let e=Math.hypot(n.x,n.z)||1,i=nn[g.set.map].hole,s=i&&e<i+.4,r=s?Math.max(.1,i-.75):As(n.x,n.z)+.8,o=r-e;if(s?o>=0:o<=0)return;let a=Math.sign(o)*Math.min(Math.abs(o),t*(n.y<.1?9:2.6));n.x+=n.x/e*a,n.z+=n.z/e*a}function o0(n,t,e){let i=Dt[n];!i||i.dead||(i.dead=!0,i.bigTo=1,i.ringOn=!1,to.push({k:i,vx:t,vz:e,vy:2.9,t:0,wet:!1}))}var xi=0,uE=()=>!document.hidden&&!Of&&Q.intro>=1;function no(n){let t=n&&(g.ph==="lobby"!=(n.ph==="lobby")||g.ph!=="lobby"&&xc!==g.id+g.rd);if(xi)return;if(!t||!uE())return yy(n);xi=1,Ca=Ce(),ic=0;let e=F("wipe");e.hidden=!1,e.className="",e.offsetWidth,e.className="in",Ft.wipe(),setTimeout(()=>{xi=0,g&&(yy(n),pc(Ce(),.016)),requestAnimationFrame(()=>{e.className="out"}),setTimeout(()=>{xi||(e.hidden=!0)},420),g&&(Jr=Ce(),e0(),t0())},300)}function yy(n){Ca=Ce(),ic=0,tc=0,eE();let t=g.set;if(g.ph==="lobby"){n?.ph!=="lobby"&&(r0(),F("ban").hidden=!0),F("fit").hidden&&(Q.mode="lobby"),Tf(!1),(n?.set?.map!==t.map||n?.ph!=="lobby")&&ca(t.map,6.6,6.6),qm(!0),zf("lobby"),o_();return}if(n?.id===g.id&&g.pl.forEach((e,i)=>{let s=n.pl[i];s&&!!s.b!=!!e.b&&kn(e.b?`${e.n} left, so a bot took over`:`${e.n} is back`)}),qm(!1),Tf(!1,!0),zf("hud"),F("ban").hidden=!0,t.game)return Ym(n);if(xc!==g.id+g.rd&&(me=null,ca(t.map,g.R0,g.R),Yy()),t.gore&&ff(),g.ph==="aim"){for(me=null,(n?.host===g.host||!n)&&(ac={}),Ue={},Oe=!1,Bi={},Q.mode="aim",Yr.forEach(e=>Ot.remove(e)),Yr=[],dn=null,Xl(g.I),ef(g.K),Xp(g.Z),Yl(g.wt,g.w),vy(),Dt.forEach((e,i)=>{e.effect((g.F||[]).includes(i)?"stone":""),e.bigTo=1,e.ringOn=(g.L||[]).includes(i),e.scared=0}),n&&n.R!==g.R&&n.id===g.id&&n.rd===g.rd&&(ca(t.map,g.R0,g.R,!0),Ft.crack(),Q.shake=.25),$y();Dt.length<g.P.length;)Zy(g.P[Dt.length]);if(g.P.forEach((e,i)=>{if(e[3]){let s=Dt[i];s.dead&&(to=to.filter(r=>r.k!==s),Object.assign(s,{dead:!1,floating:!1,spin:0}),s.show(!0)),s.x=e[1],s.z=e[2],s.y=0,s.fling=null}else o0(i,0,0)}),g.J?.length&&lE(g.J),ha(g.next<g.R?g.next:g.T===1?Kr(g.R):0),ac={},en()&&g.act===he()){Ft.turn();try{navigator.vibrate?.(40)}catch{}}ge||Be.publish({aim:{k:gn(),a:{},l:!1}}),g.T===1&&g.rd===1&&(ec=999,u0=Ce()),g.T===1&&dc("Round "+g.rd,"First to "+t.win,1.5)}if(g.ph==="slide"){eo.forEach(e=>{e.k.riding&&(e.k.riding=!1,e.k.y=0)}),sc=g,me=jo(g),qr=0,Q.mode="slide",ha(0),Xl(g.I),ef(g.K),Yl(g.wt,g.w),vy(),Dt.forEach((e,i)=>{e.effect((g.F||[]).includes(i)?"stone":""),e.bigTo=1}),Sa.clear(),uc=g.P.map(e=>[e[1],e[2]]);for(let[e,i,s]of g.U||[]){i===Lr&&(Dt[e].bigTo=1.75),i===Ul&&(Dt[e].ringOn=!0),Dt[e]?.effect(i===Dl?"ghost":i===Zi?"stone":"");let r=g.pl[g.P[e][0]];kn(i===$i&&g.P[s]?`${r.n} swapped with ${g.pl[g.P[s][0]].n}`:`${r.n} used ${Tn[i].name}`),Ft.power()}ar=me.B.filter(e=>!e.ball&&e.on&&Math.hypot(e.x-g.P[e.i][1],e.z-g.P[e.i][2])>.01).map((e,i)=>({k:Dt[e.i],c:new gt(wn[e.o]),x0:g.P[e.i][1],z0:g.P[e.i][2],x1:e.x,z1:e.z,up:i%2?1.5:2.3})),lr=ar.length?fc:0,ar.forEach(e=>c1(e.x0,e.z0,fc+.25)),lr&&Ft.swap(),Yr.forEach(e=>Ot.remove(e)),Yr=me.B.filter(e=>e.ball).map(e=>{let i=Em();return i.position.set(e.x,.36,e.z),i.b=e,Ot.add(i),i}),Ft.go()}if(g.ph==="round"||g.ph==="over"){if(me=null,Xl([]),Xp(null),g.rp&&sc?.id===g.id&&sc.rd===g.rd&&pE()){Xm(),io(),F("turn").textContent="Instant replay",F("turn").style.color="#fff";return}Jy()}Xm(),io(),jy()}var fc=1.15,ar=[],lr=0,fE=()=>(g.U||[]).some(n=>n[1]===$i&&n[2]>=0)?fc:0;function dE(n,t){lr-=t;let e=fc-lr,i=Math.min(1,Math.max(0,(e-.22)/(fc-.3))),s=i*i*(3-2*i),r=Math.sin(i*Math.PI);Dt.forEach(o=>{if(o.dead)return;let a=ar.find(f=>f.k===o);if(!a){o.pose(n,t);return}let c=a.x1-a.x0,l=a.z1-a.z0,h=Math.hypot(c,l)||1,u=r*Math.min(1.1,.35+h*.12);if(o.x=a.x0+c*s-l/h*u,o.z=a.z0+l*s+c/h*u,o.y=r*a.up,a.yaw??=o.yaw,o.yaw=a.yaw+(e<.22?e*e*40:1.94+s*12.566),e<.22&&(o.sv-=t*40),o.pose(n,t),i>0&&i<1)for(let f=0;f<2;f++)Math.random()<t*55&&h1(o.x,o.y+.6,o.z,a.c)}),lr<=0&&(ar.forEach(o=>{o.k.x=o.x1,o.k.z=o.z1,o.k.y=0,o.k.bonk(6),o.k.dizzy=.9,yn(o.x1,o.z1,0,0,22,1.7)}),Ft.thud(7),Q.shake=Math.max(Q.shake,.1),ar=[],uc=me.B.map(o=>[o.x,o.z]))}function pE(){let n=jo(sc),t=null,e=0;for(;!n.done;)for(ta(n);e<n.events.length;e++){let i=n.events[e];i.k==="fall"&&!i.b.ball&&(t={t:n.t,x:i.b.x,z:i.b.z})}if(!t)return!1;for(ar=[],lr=0,dn={end:t.t+.55,hit:t.t},me=jo(sc);me.t<t.t-1&&!me.done;)ta(me);return me.events.length=0,qr=0,to=[],Dt.forEach((i,s)=>{let r=me.B[s];r.on&&(Object.assign(i,{dead:!1,floating:!1,y:0,spin:0,x:r.x,z:r.z,cheer:0}),i.show(!0))}),uc=me.B.map(i=>[i.x,i.z]),Q.mode="replay",Q.focus=[t.x*.92,t.z*.92],Q.az=Math.atan2(t.z,t.x)+.75,ha(0),Ft.rewind(),!0}function mE(){dn=null,me=null,Q.mode="slide",Q.az=Da(Math.max(0,he()),g.pl.length),F("turn").textContent="",Jy()}function Jy(){{let n=g.set;Dt.forEach((s,r)=>{s.effect(""),s.bigTo=1,s.scared=0,s.cheer=g.P[r][3]&&g.W>=0&&In(g.P[r][0])===In(g.W)?1:0}),g.P.forEach((s,r)=>s[3]||o0(r,0,0)),ha(0);let t=g.pl[g.W],e=t&&(n.team?Su[g.W%2].n:t.n),i=[...g.pl].sort((s,r)=>r.k-s.k)[0];if(g.ph==="over"){ql(0,0,160);let s=Qy();dc(e+" wins!",i.k?`Most knockouts: ${i.n}, ${i.k}`:"",0,!0),F("banU").textContent=s,F("banU").hidden=!s,Ft.win()}else t&&ql(0,0,50),dc(t?e+" takes it":"Everybody\u2019s wet",t?`${t.s} of ${n.win}`:"No point this round",3.6)}}var Vm=()=>[...Eu,...Au.map(n=>[n[0],n[1]+" scarf",n[2]]),...Cu,...wu.map(n=>[n[0],n[0]+" dance",n[1]])].sort((n,t)=>n[2]-t[2]);function Qy(){let n=he();if(n<0||In(n)!==In(g.W))return"";let t=$m()+1;Ne(localStorage,"lf-wins",t);let e=Vm().filter(s=>s[2]===t),i=Vm().find(s=>s[2]>t);return Ky(),e.length&&setTimeout(Ft.win,900),e.length?"Unlocked: "+e.map(s=>s[1]).join(", ")+"!":i?`${i[1]} unlocks in ${i[2]-t} more ${i[2]-t===1?"win":"wins"}`:""}var _y;function dc(n,t,e,i){F("banH").textContent=n,F("banP").textContent=t,F("banB").hidden=!i,F("banU").hidden=!0,F("ban").hidden=!1,clearTimeout(_y),e&&(_y=setTimeout(()=>F("ban").hidden=!0,e*1e3))}function kn(n){let t=document.createElement("div");for(t.textContent=n,F("feed").append(t),setTimeout(()=>t.remove(),3600);F("feed").children.length>3;)F("feed").firstChild.remove()}var Ta={};try{Ta=JSON.parse(Ne(localStorage,"lf-riv")||"{}")}catch{}function gE(n,t){if(ge||n.b||t.b)return;let e=n.n+">"+t.n;Ta[e]=(Ta[e]||0)+1,Ne(localStorage,"lf-riv",JSON.stringify(Ta))}function xE(){let n=g.pl.filter(e=>!e.b).map(e=>e.n),t=[];return n.forEach((e,i)=>n.slice(i+1).forEach(s=>{let r=Ta[e+">"+s]||0,o=Ta[s+">"+e]||0;r+o&&t.push([r+o,r===o?`${e} and ${s} are tied on dunks, ${r} each`:r>o?`${e} leads ${s} on dunks, ${r} to ${o}`:`${s} leads ${e} on dunks, ${o} to ${r}`])})),t.sort((e,i)=>i[0]-e[0]).slice(0,3).map(e=>e[1])}var Pa=[],Dm={},Um={},yE={color:"#fff",icon:'<path d="M3 10.500h8v2.300l-4.600 5.200H11V20.500H3v-2.300L7.600 13H3zM12.500 3.500H21v2.400l-4.900 5.600H21V14h-8.500v-2.400L17.400 6H12.500z"/>'};function Gm(n,t){let e=n==="z"?yE:Tn[n],i=n+(t?"on":"");if(Dm[i])return Dm[i];let s=document.createElement("canvas");s.width=s.height=128;let r=s.getContext("2d"),o=new Un(s),a=new Image;return o.colorSpace=Ge,r.fillStyle=t?"#125c78":"#0b2b3c",r.beginPath(),r.arc(64,64,58,0,7),r.fill(),r.lineWidth=t?13:7,r.strokeStyle=t?"#ffc51f":"#fff",r.stroke(),a.onload=()=>{r.drawImage(a,28,28,72,72),o.needsUpdate=!0},a.src="data:image/svg+xml,"+encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="96" height="96" viewBox="0 0 24 24" fill="${e.color}">${e.icon}</svg>`),Dm[i]=new Ei({map:o,transparent:!0,depthWrite:!1,depthTest:!1,toneMapped:!1,fog:!1})}function _E(n,t,e){let i=Dt[n];if(!i)return;let s=new Ai(Gm(t));s.renderOrder=9,s.visible=!1,Ot.add(s),Pa.push({s,k:i,t:-e})}function Nf(n,t){if(n<0||!wu[t])return;let e=g?.ph==="lobby",i=e?[qe[n]]:Dt.filter((o,a)=>g?.P[a]?.[0]===n),s=i.filter(o=>o&&!o.dead),r=e?0:Math.atan2(Math.cos(Q.az),Math.sin(Q.az));i[0]&&((s.length?s:i).forEach(o=>o.emote(t,r)),Ft.dance(t))}function vE(){if(!(!g||ge))for(let n of Vn()){let t=n.em;if(!t||Um[n.pid]===t.n)continue;let e=!(n.pid in Um);Um[n.pid]=t.n,!(e&&Math.abs(Date.now()-t.n)>5e3)&&Nf(g.pl.findIndex(i=>i.id===n.pid),t.i|0)}}function Ky(){let n=$m();F("tray").replaceChildren(...wu.map(([t,e],i)=>{let s=document.createElement("button"),r=document.createElement("img"),o=document.createElement("span"),a=e>n;return r.src=`tex/dance${i}.webp?v=23`,r.alt="",o.textContent=a?e+" wins":t,s.append(r,o),s.className=a?"lock":"",s.setAttribute("aria-label",a?`${t}, unlocks at ${e} wins`:t),s.onclick=()=>{if(a){Ft.tick();return}F("tray").hidden=!0,Nf(he(),i),gy={n:Date.now(),i},ge||Be.publish({em:gy})},s}))}Ky();for(let n of["emo","emoL"]){let t=document.createElement("img");t.src="tex/dance0.webp?v=23",t.alt="",F(n).append(t),F(n).onclick=()=>{ro(),F("tray").hidden=!F("tray").hidden}}addEventListener("pointerdown",n=>{!F("tray").hidden&&!n.target.closest("#tray,#emo,#emoL")&&(F("tray").hidden=!0)});function vy(){let n=F("wind");if(n.hidden=!g.wt,!!g.wt)if(g.w){let t=Q.az,e=[-Math.cos(t),-Math.sin(t)],i=[-e[1],e[0]],s=Math.atan2(g.w[0]*i[0]+g.w[1]*i[1],g.w[0]*e[0]+g.w[1]*e[1]);n.innerHTML='<svg viewBox="0 0 24 24" fill="#fff"><path d="M12 2l6 8h-4v12h-4V10H6z"/></svg><span>Wind</span>',n.firstChild.style.transform=`rotate(${s}rad)`}else n.textContent="Blizzard"}var rc=0,If=(n,t)=>{let e=document.createElement("div");if(e.innerHTML=`<svg viewBox="0 0 24 24" fill="${Tn[n].color}">${Tn[n].icon}</svg>`,t){let i=document.createElement("b");i.textContent=Tn[n].name,e.append(i)}return e};function jy(){if(rc)return;let n=he(),t=g&&g.ph!=="lobby"&&g.ph!=="over"&&n>=0;F("slot").replaceChildren(...t?g.P.map((e,i)=>e[0]===n&&e[3]&&g.H?.[i]>=0?If(g.H[i]):null).filter(Boolean):[])}function ME(n){let t=n0(),e=0,i=If(n);i.className="spin",F("slot").append(i),rc++;let s=setInterval(()=>{if(++e<10){i.firstChild.replaceWith(If(t.length?t[e%t.length]:n).firstChild),Ft.tick();return}clearInterval(s);let r=If(n,1);r.className="won",i.replaceWith(r),Ft.pick();try{navigator.vibrate?.(25)}catch{}setTimeout(()=>{rc=Math.max(0,rc-1),jy()},1900)},80)}function bE(n){if(n.k==="hit"?(Dt[n.a]?.bonk(n.f),Dt[n.b]?.bonk(n.f),n.f>3&&Math.random()<.7&&Ft.squeak(n.f)):n.a>=0&&Dt[n.a]?.bonk(n.f),n.k==="stalk"&&!dn&&om(n.beast,Dt[n.i],Ft),n.k==="maul"){let t=Dt[n.b.i],e=g.pl[n.b.o].n,i=Tu[n.beast];if(n.res==="eaten"&&(t.dead=!0,t.ringOn=!1,t.bigTo=1),dn){n.res==="eaten"&&(t.show(!1),Or(t.x,.7,t.z,40));return}am(n.res),kn(n.res==="eaten"?`${i} ate ${e}\u2019s penguin`:n.res==="stone"?`${i} broke a tooth on ${e}`:n.res==="ghost"?`${i} bit right through ${e}`:`${i} missed`)}if(n.k==="seal"&&(d1(),Ft.seal(),Q.shake=.3),n.k==="save"){yn(n.x,n.z,0,0,24,1.6),Di(n.x,n.z);let t=Dt[n.b.i];t&&(t.ringOn=!1,t.fling={x:n.x,z:n.z,t:0}),Ft.boing(),dn||kn("Saved by the life ring!")}if(n.k==="hit"&&n.f>.5&&(yn(n.x,n.z,0,0,Math.min(14,n.f*2|0),Math.min(1.8,n.f/4)),Ft.thud(n.f),Q.shake=Math.max(Q.shake,Math.min(.16,n.f*.016))),n.k==="blast"){tf(n.x,n.z),Ft.blast(),Q.shake=Math.max(Q.shake,.26),Q.dv-=.7;try{navigator.vibrate?.(40)}catch{}}if(n.k==="boing"&&(y1(n.x,n.z),yn(n.x,n.z,0,0,6),Ft.boing(),Q.shake=Math.max(Q.shake,.06)),n.k==="pick"&&(s1(n.x,n.z),Ft.box(),dn||(n.o===he()&&ME(n.p),_E(n.i,n.p,n.o===he()?.8:.45),n.o!==he()&&kn(`${g.pl[n.o].n} got ${Tn[n.p].name}`))),n.k==="rock"&&(yn(n.x,n.z,0,0,8),Ft.thud(n.f*.8)),n.k==="fall"&&!n.b.ball){if(o0(n.b.i,n.b.vx,n.b.vz),Ft.fall(),dn)return;let t=g.pl[n.b.o],e=g.pl[n.by],i=e&&In(n.by)!==In(n.b.o);i&&(gE(e,t),e.b&&Math.random()<.5&&setTimeout(()=>g&&Nf(n.by,wa([0,2])),500)),t.b&&Math.random()<.35&&setTimeout(()=>g&&Nf(n.b.o,1),900),kn(i?`${e.n} dunked ${t.n}`:`${t.n} slipped off`)}}var Ds=[],t_=(()=>{let n=new Hn;return n.moveTo(-.1,.62),n.lineTo(-.15,1),n.lineTo(-.36,1),n.lineTo(0,1.5),n.lineTo(.36,1),n.lineTo(.15,1),n.lineTo(.1,.62),new ms(n).rotateX(Math.PI/2)})(),Fi;function SE(n){for(;Ds.length<=n;){let t=new Tt(t_.clone(),new de({color:"#fff",side:Ee,transparent:!0,opacity:.93,depthWrite:!1,toneMapped:!1}));t.renderOrder=4,t.position.y=.03,Ot.add(t),Ds.push(t)}return Ds[n]}var wE=new Wi(Yt.penguinR-.07,Yt.penguinR+.03,40).rotateX(-Math.PI/2),Sa=new Map;function a0(n,t,e){let i=[gn(),n,e,t].join();if(Sa.has(i))return Sa.get(i);Sa.size>40&&Sa.clear();let s=e===_p?Yt.speedBoost:e===Zi?Yt.stoneSpeed:1,r=jo({...g,P:g.P.map((c,l)=>[c[0],c[1],c[2],l===n?1:0]),A:g.P.map((c,l)=>l===n?[t[0]*s,t[1]*s]:0),S:[],K:[],I:[],L:[],Z:null,U:e===Lr||e===Zi?[[n,e]]:[]});for(r.rocks=[];!r.done;)ta(r);let o=r.B[n],a={x:o.x,z:o.z,off:!o.on};return Sa.set(i,a),a}function Nm(n,t,e,i,s,r=-1,o=-1){let a=SE(n),c=Math.hypot(i[0],i[1]);if(a.visible=c>.6,a.spot||=(()=>{let x=new Tt(wE,new de({transparent:!0,opacity:.95,depthWrite:!1,toneMapped:!1}));return x.renderOrder=4,x.position.y=.034,Ot.add(x),x})(),a.spot.visible=a.visible&&r>=0,!a.visible)return;let l=o===$i?g.P[i0(r,i)]:null,h=l?{x:l[1],z:l[2],swap:!0}:r>=0?a0(r,i,o):{x:t+i[0]*c/(1.4*Ko(g.set)),z:e+i[1]*c/(1.4*Ko(g.set))},u=Math.max(.75,Math.hypot(h.x-t,h.z-e)),f=a.geometry.attributes.position,d=t_.attributes.position;for(let x=0;x<f.count;x++){let y=d.getZ(x);f.setZ(x,u<1.5?y*u/1.5:y>=.99?y-1.5+u:y)}f.needsUpdate=!0,a.geometry.boundingSphere=null,a.frustumCulled=!1,a.position.set(t,.035,e),a.rotation.y=Math.atan2(h.x-t,h.z-e),a.material.color.set(s),a.spot.position.x=h.x,a.spot.position.z=h.z,a.spot.material.color.set(h.swap?"#c9a5ff":h.off&&Ce()%.5<.25?"#ffffff":s),a.spot.scale.setScalar(h.swap?1.5+.15*Math.sin(Ce()*7):h.off?1.25:1),h.swap&&(a.material.color.set("#c9a5ff"),Hm.push(h)),a.off=h.off}var Ff=n=>Bi[n]?g.H?.[n]??-1:-1,Pf=[],Hm=[],e_=0,An=null,La=F("view");La.addEventListener("click",n=>{if(!qe.length)return;ro();let t=py(n.clientX,n.clientY,qe);t?.k?Ft.dance(t.m):t&&Ft.thud(4)});La.addEventListener("pointerdown",n=>{if(ro(),g?.ph==="card"&&!xi){let r=rf(n.clientX,n.clientY);r&&ty(r[0],r[1])&&_c({d:1});return}if(xi||g?.ph!=="aim"||Oe||!lc(he()))return;let t=rf(n.clientX,n.clientY);if(!t)return;let e=he(),i=null,s=2.2;hr(e)?g.P.forEach((r,o)=>{if(r[0]!==e||!r[3])return;let a=Math.hypot(r[1]-t[0],r[2]-t[1]);a<s&&(s=a,i=o)}):Math.hypot(Fs(e)[0]-t[0],Fs(e)[1]-t[1])<3&&(i="s"),i!==null&&(An={i,id:n.pointerId,x:n.clientX,y:n.clientY,moved:!1},La.setPointerCapture(n.pointerId),n.preventDefault())});La.addEventListener("pointermove",n=>{if(!An||n.pointerId!==An.id||g?.ph!=="aim")return;if(!An.moved){if(Math.hypot(n.clientX-An.x,n.clientY-An.y)<9)return;An.moved=!0,en()&&(Ue={})}let t=rf(n.clientX,n.clientY);if(!t)return;let e=An.i==="s",[i,s]=e?Fs(he()):[g.P[An.i][1],g.P[An.i][2]],r=t[0]-i,o=t[1]-s,a=Math.hypot(r,o),c=Math.min(Yt.launch,Math.sqrt(2*Ko(g.set)*(e?.7:1)*a*1.25));Ue[An.i]=a<.6?[0,0]:[xe(r/a*c),xe(o/a*c)],io(),Ce()-e_>.4&&yc()});var n_=n=>{if(An&&n.pointerId===An.id){let t=An;An=null,!t.moved&&t.i!=="s"&&n.type==="pointerup"&&g.H?.[t.i]>=0?l0(t.i):(yc(),io())}};La.addEventListener("pointerup",n_);La.addEventListener("pointercancel",n_);function TE(){Dt.forEach((n,t)=>{let e=Ff(t);n.effect(e===Dl?"ghost":e===Zi||(g.F||[]).includes(t)?"stone":""),n.bigTo=e===Lr?1.75:1})}function l0(n,t=!Bi[n]){g?.ph!=="aim"||Oe||!(g.H?.[n]>=0)||g.P[n][0]!==he()||!g.P[n][3]||(t?(Bi[n]=1,Ft.power(),Dt[n]?.bonk(3)):(delete Bi[n],Ft.tick()),TE(),yc(),io())}function yc(){e_=Ce(),!ge&&g?.ph==="aim"&&Be.publish({aim:{k:gn(),a:Ue,l:Oe,u:Qr()}})}var Wm="";function EE(){let n=F("pows"),t=he(),e=g?.ph==="aim"&&t>=0&&lc(t)&&!Oe,i=e?g.P.map((r,o)=>o).filter(r=>g.P[r][0]===t&&g.P[r][3]&&g.H?.[r]>=0).sort((r,o)=>(g.P[r][1]-g.P[o][1])*Math.sin(Q.az)-(g.P[r][2]-g.P[o][2])*Math.cos(Q.az)):[],s=i.map(r=>r+"."+g.H[r]+"."+!!Bi[r]).join();n.hidden=!i.length,s!==Wm&&(Wm=s,n.className=i.length>1?"many":"",n.replaceChildren(...i.map(r=>{let o=g.H[r],a=document.createElement("button"),c=document.createElement("span"),l=document.createElement("small");return a.innerHTML=`<svg viewBox="0 0 24 24" fill="${Tn[o].color}">${Tn[o].icon}</svg>`,c.textContent=Tn[o].name,l.textContent=Bi[r]?"On. Tap to cancel":i.length>1?"Tap to use":Tn[o].blurb,c.append(l),a.append(c),a.setAttribute("aria-pressed",!!Bi[r]),a.onclick=()=>l0(r),a})))}F("bLock").onclick=()=>{xi||g?.ph!=="aim"||en()&&Oe||(Oe=!Oe,An=null,yc(),Ft.tick(),io(),Oe&&(cr()?Xf():t0()))};function io(){if(!g)return;EE();let n=he(),t=g.ph==="aim",e=F("bLock"),i=en(),s=lc(n),r=Object.values(Ue).some(h=>h[0]||h[1]);e.hidden=!t||!s||i&&Oe,e.classList.toggle("quiet",i&&!r),e.textContent=i?r?"Launch":"Skip my turn":Oe?"Change my aim":"Lock in",F("turn").textContent=t&&i?s?"Your turn":g.pl[g.act].n+"\u2019s turn":"",F("turn").style.color=t&&i?`color-mix(in srgb, ${wn[g.act]} 45%, white)`:"",e.style.background=Oe?"rgba(6,28,40,.8)":"",e.style.color=Oe?"#fff":"";let o=h=>!!(Ue[h]&&(Ue[h][0]||Ue[h][1])),a=Qr().find(h=>!ky.includes(g.H?.[h])&&!o(h))??-1,c=Qr().find(h=>g.H?.[h]===$i&&o(h))??-1,l=t?s&&!Oe&&a>=0?`${Tn[g.H[a]].name} is on. Now aim that penguin.`:s&&!Oe&&c>=0?`You\u2019ll trade places with ${g.pl[g.P[i0(c,Ue[c])]?.[0]]?.n||"nobody"}.`:s&&!Oe&&r&&Object.keys(Ue).some(h=>h!=="s"&&(Ue[h][0]||Ue[h][1])&&Ff(+h)!==$i&&a0(+h,Ue[h],Ff(+h)).off)?"Flashing ring: that one slides off the edge!":n<0?"You\u2019ll float in at the start of the next turn.":i&&!s?"":i&&Oe?"Away you go\u2026":i&&hr(n)&&!r?"Drag from a penguin to where it should land":Oe?"Locked in. Waiting for the others.":hr(n)?r?g.rd===1&&g.T<=g.pl.length?"The dashed ring breaks next.":"":"Drag from a penguin to where it should land":"You\u2019re out. Drag your snowball to throw it!":"";F("hint").textContent!==l&&(F("hint").textContent=l)}function Xm(){if(g.C&&g.ph!=="lobby")return m_();let n=F("chips");n.className="x n"+g.pl.length,n.replaceChildren(...g.pl.map((t,e)=>{let i=document.createElement("div"),s=document.createElement("b"),r=document.createElement("span");return i.className=(t.id===Re?"me ":"")+(g.ph==="aim"&&en()&&g.act===e?"up ":"")+(g.P.length&&!hr(e)?"out":""),i.style.setProperty("--c",wn[e]),s.textContent=t.s,r.textContent=t.id===Re?"You":Ns(t)?"away":t.n,Ns(t)&&(i.className+=" zz"),i.append(s,r),i.setAttribute("aria-label",`${t.n}, ${t.s} ${t.s===1?"round":"rounds"} won`),i}))}function zf(n){n!=="lobby"&&h0(!1),n==="hud"&&!F("fit").hidden&&c0(!1),F("hud").hidden!==(n!=="hud")&&(F("tray").hidden=!0),n!=="hud"&&(Yl(0),F("wind").hidden=!0);for(let t of["home","lobby","hud"])F(t).hidden=t!==n;n!=="hud"&&(F("ban").hidden=!0),n==="home"&&(Q.mode="home",qm(!0),qf(),Tf(!0))}var i_=[["size","Floe size",80,130,5,"%"],["slip","Slipperiness",0,100,5,""],["bnc","Bounce",0,100,5,""],["melt","Melt speed",0,25,1,"%"],["time","Aim time",5,40,5,"s"],["win","Rounds to win",1,7,1,""]];F("maps").append(...nn.map((n,t)=>{let e=document.createElement("button");e.style.backgroundImage=`linear-gradient(transparent,rgba(3,25,38,.75)),url(tex/${n.sky}_t.jpg?v=23)`,e.append(n.name);let i=document.createElement("span");return i.textContent=n.blurb,e.append(i),e.onclick=()=>Qn({map:t}),e}));F("sl").append(...i_.map(([n,t,e,i,s,r])=>{let o=document.createElement("label");o.className=["time","win"].includes(n)?"sl":"sl so",o.append(t),n==="time"&&o.firstChild.replaceWith(Object.assign(document.createElement("span"),{className:"so",textContent:"Aim time"}),Object.assign(document.createElement("span"),{className:"co",textContent:"Turn time"}));let a=Object.assign(document.createElement("input"),{type:"range",min:e,max:i,step:s,id:"s-"+n}),c=document.createElement("output");return a.oninput=()=>{c.textContent=a.value+r},a.onchange=()=>Qn({[n]:+a.value}),o.append(a,c),o}));F("games").append(...Mx.map((n,t)=>{let e=document.createElement("button");return e.className="seg",e.innerHTML=t?`<i>${[0,1,3].map(i=>`<em>${dm(i)}</em>`).join("")}</i>`:'<i><img src="tex/dance4.webp?v=23" alt=""></i>',e.append(n),e.onclick=()=>{Qn({game:t}),Ft.pick()},e}));function Qn(n){g?.ph==="lobby"&&(Ne(localStorage,"lf-set5",JSON.stringify({...g.set,...n})),Gf("set",n))}var ba=(n,t,e)=>{let i=F(n);i.setAttribute("aria-checked",!!t),i.onclick=e};F("pws").append(...Tn.map((n,t)=>{let e=document.createElement("button");e.className="tg",e.id="pw"+t,e.setAttribute("role","switch"),e.innerHTML=`<svg viewBox="0 0 24 24" fill="${n.color}">${n.icon}</svg>`;let i=document.createElement("span"),s=document.createElement("small");return i.textContent=n.name,s.textContent=n.blurb,i.append(s),e.append(i,document.createElement("u")),e}));F("wxs").append(...vp.map((n,t)=>{let e=document.createElement("button");return e.className="seg",e.textContent=n,e.onclick=()=>Qn({wx:t}),e}));function s_(){let n=$m(),t=(i,s,r)=>F(i).replaceChildren(...s.map(([o,a,c])=>{let l=document.createElement("button"),h=c>n;if(l.className="seg",l.disabled=h,l.textContent=a,l.setAttribute("aria-pressed",zi[r]===o),h){let u=document.createElement("small");u.textContent=`${c} win${c>1?"s":""}`,l.append(u)}return l.onclick=()=>{zi={...zi,[r]:o},Ne(localStorage,"lf-fit",JSON.stringify(zi)),Ia(),g?.ph==="lobby"&&he()>=0&&(g.pl[he()]={...g.pl[he()],...mc(zi)}),qf(),s_();let u=qe[Bf()];u?.bonk(4),u?.emote(r==="x"&&o!=="none"&&o!=="shades"?2:0,0),Ft.box()},l}));t("hats",Eu,"h"),t("scarves",Au,"p"),t("gears",Cu,"x");let e=Vm().find(i=>i[2]>n);F("fitN").textContent=`${n} ${n===1?"win":"wins"} on this phone. `+(e?`Next: ${e[1]} at ${e[2]}.`:"You have unlocked everything!")}var Bf=()=>g?.ph==="lobby"?Math.max(0,he()):0;function c0(n){if(F("fit").hidden=!n,F("lobby").style.visibility=F("home").style.visibility=n?"hidden":"",!n){qe.forEach(e=>e.p.g.visible=!e.hidden),Q.mode==="dress"&&(Q.mode=g?.ph==="lobby"?"lobby":"home");return}s_(),qf();let t=qe[Bf()];Q.focus=Kl(Bf(),g?.pl?.length||1,g?.ph==="lobby").slice(0,2),Q.az=Math.PI/2-.3,Q.mode="dress"}F("bFit").onclick=F("bFitH").onclick=()=>{ro(),c0(!0)};F("bFitX").onclick=()=>c0(!1);function h0(n){F("set").hidden=!n,n&&(F("set").scrollTop=0)}F("bSet").onclick=()=>h0(!0);F("bSetX").onclick=F("bSetY").onclick=()=>h0(!1);var Of=matchMedia("(prefers-reduced-motion:reduce)").matches;function r_(n){[...F("lp").children].forEach((t,e)=>{let i=qe[e];if(!i)return;let s=dy(e,n),[r,o]=my(i,s);t.style.transform=`translate(${r.toFixed(1)}px,${o.toFixed(1)}px) translate(-50%,${s?-100:0}%)`})}es.onLeap=()=>{Ft.splash()};es.onSlam=()=>{Ft.blast()};es.onLetter=()=>{Ft.thud(3)};es.onBonk=()=>{Ft.thud(8),Q.shake=Math.max(Q.shake,.1)};function o_(){F("sign").hidden=F("codeRow").hidden=ge,F("lcode").textContent=Kn,F("bLink").hidden=!!0,F("ltip").hidden=!0,ge||(Py(Kn),Ne(localStorage,"lf-room",Kn)),F("t1").setAttribute("aria-pressed",en()),F("t0").setAttribute("aria-pressed",!en());let n=g.set.pw.filter(Boolean).length;F("sum").textContent=[nn[g.set.map].name,g.set.team?"teams":"",en()?"take turns":"all at once",g.set.wx?vp[g.set.wx].toLowerCase():"",g.set.seal?"seal":"",`first to ${g.set.win}`,g.set.pow&&n?`${n} superpower${n>1?"s":""}`:"no superpowers"].filter(Boolean).join(", "),ba("tPow",g.set.pow,()=>Qn({pow:g.set.pow?0:1})),F("riv").replaceChildren(...xE().map(t=>{let e=document.createElement("div");return e.textContent=t,e})),F("riv").hidden=!F("riv").children.length,ba("tGore",g.set.gore,()=>Qn({gore:g.set.gore?0:1})),ba("tSeal",g.set.seal,()=>Qn({seal:g.set.seal?0:1})),ba("tTeam",g.set.team,()=>Qn({team:g.set.team?0:1})),[...F("wxs").children].forEach((t,e)=>t.setAttribute("aria-pressed",e===g.set.wx)),ba("tGive",g.set.give,()=>Qn({give:g.set.give?0:1})),F("pws").hidden=F("tGive").hidden=!g.set.pow,Tn.forEach((t,e)=>ba("pw"+e,g.set.pw[e],()=>Qn({pw:g.set.pw.map((i,s)=>s===e?i?0:1:i)}))),document.body.dataset.game=g.set.game,[...F("games").children].forEach((t,e)=>t.setAttribute("aria-pressed",e===g.set.game)),g.set.game&&(F("sum").textContent=[`first to ${g.set.win} ${g.set.win>1?"wins":"win"}`,`${g.set.time} seconds a turn`,g.set.gore?"ultra violence":""].filter(Boolean).join(", ")),qf(),F("lp").replaceChildren(...g.pl.map((t,e)=>{let i=document.createElement("div"),s=document.createElement("span");i.style.setProperty("--c",wn[e]),t.id===Re&&(i.className="me"),s.textContent=t.n,i.append(s),g.set.team&&(i.style.setProperty("--t",Su[e%2].c),i.classList.add("tm"));let r=t.id===Re?"you":t.b?"bot":Ns(t)?"away":"",o=t.w?t.w+(t.w>1?" wins":" win"):"";if(r||o){let a=document.createElement("small");a.textContent=[r,o].filter(Boolean).join(", "),i.append(a)}return i})),F("bAdd").hidden=g.pl.length>5,F("bLink").classList.toggle("calm",g.pl.filter(t=>!t.b).length>1),r_(g.pl.length),F("bn").textContent=g.set.bots,[...F("maps").children].forEach((t,e)=>t.setAttribute("aria-pressed",e===g.set.map));for(let[t,,,,,e]of i_){let i=F("s-"+t);document.activeElement!==i&&(i.value=g.set[t]),i.nextSibling.textContent=i.value+e}F("bStart").disabled=g.pl.length<2,F("bStart").textContent=g.pl.length<2?"Waiting for players":"Start"}function so(){if(F("home").hidden)return;let n=Df();F("bInvite").hidden=!n,F("rowCode").hidden=!!n;let t=Ne(localStorage,"lf-room"),e=!n&&/^[A-Z]{4}$/.test(t||"");F("bBack").hidden=!e,F("bBack").textContent="Back to room "+t,F("bCreate").textContent=n||e?"New room":"Start a room",F("bCreate").classList.toggle("gold",!n&&!e),!n&&!F("rowCode").dataset.open&&(F("rowCode").hidden=!0),F("bCode").hidden=!!n||!!F("rowCode").dataset.open,n&&(F("bInvite").textContent=ns?"Joining\u2026":"Join room "+n);for(let s of["bInvite","bBack","bCreate","bJoin"])F(s).disabled=!!ns;let i=Be.peers().filter(s=>s.code&&Wf(s.g)&&s.g.host===s.pid);F("open").replaceChildren(...i.slice(0,4).map(s=>{let r=document.createElement("button"),o=document.createElement("span");return r.append(`Join ${String(s.nick).slice(0,12)}\u2019s game`),o.textContent=s.g.pl.length+" in",r.append(o),r.onclick=()=>gc(String(s.code)),r}))}F("bBack").onclick=()=>gc(Ne(localStorage,"lf-room"));F("bInvite").onclick=()=>{gc(Df()),so()};addEventListener("hashchange",()=>{g||so()});F("bLink").onclick=async()=>{let n=location.origin+location.pathname+"#"+Kn,t=F("bLink");try{if(navigator.share)return await navigator.share({title:"Pen Island",text:"Come play Pen Island",url:n});await navigator.clipboard.writeText(n),t.textContent="Link copied"}catch(e){if(e?.name==="AbortError")return;t.textContent="Copy it from the address bar"}setTimeout(()=>t.textContent="Send link",2500)};F("t1").onclick=()=>Qn({turns:1});F("t0").onclick=()=>Qn({turns:0});F("nick").onchange=()=>{Ne(localStorage,"lf-nick",Zm()),Ia()};F("bCreate").onclick=()=>{Ey(!1)};F("bSolo").onclick=()=>Ey(!0);F("bJoin").onclick=()=>gc(F("code").value);F("code").onkeydown=n=>{n.key==="Enter"&&gc(F("code").value)};F("bCode").onclick=()=>{F("rowCode").dataset.open=1,F("rowCode").hidden=!1,F("bCode").hidden=!0,F("code").focus()};F("bAdd").onclick=()=>F("bp").click();F("bLeave").onclick=Ly;F("bQuit").onclick=()=>{ur(!1),Ly()};F("bStart").onclick=()=>Gf("start");F("bAgain").onclick=()=>Gf("start");F("bRoom").onclick=()=>Gf("room");F("bm").onclick=()=>Qn({bots:Math.max(0,g.set.bots-1)});F("bp").onclick=()=>Qn({bots:Math.min(5,g.pl.filter(n=>!n.b).length+g.set.bots<6?g.set.bots+1:g.set.bots)});var qe=[];function qf(){let n=g?.ph==="lobby";qe.forEach((t,e)=>{let i=n?g.pl[e]:e?{h:["","santa","party","bow","prop","crown"][e],p:["","stripe","dots","solid","check","stripe"][e]}:zi,s=i?[i.h,i.p,i.x].join():"x";if(t.look0!==s&&i){let o=new or(t.ci,mc(i));Object.assign(o,{x:t.x,y:t.y,z:t.z,fast:t.fast,act:t.act,wait:t.wait,drop:t.drop,yaw:t.yaw,blob:t.blob,ci:t.ci,seed:t.seed,look0:s}),t.dispose(),qe[e]=o}let r=qe[e];if(i&&r.hidden){let o=Kl(e,n?g.pl.length:6,n);r.x=o[0]+(o[0]<0?-6:6),r.z=o[1],r.y=0,r.act=0}r.show(!!i),r.blob.visible=!!i})}function qm(n){n&&!qe.length&&(qe=[0,1,2,3,4,5].map(t=>{let e=new or(t),i=g?.ph==="lobby",[s,r]=Kl(t,i?g.pl.length:6,i);return e.ci=t,e.blob=Ku(),e.x=i||t<2?s+(s<0?-5-t:5+t):s,e.z=r,e.blob.position.set(e.x,.008,r),e.yaw=0,e})),n||(qe.forEach(t=>{t.dispose(),Hp(t.blob)}),qe=[])}var Rn,Ea=Ne(localStorage,"lf-mute")==="1",oc,a_=[["auto","Auto"],["sharp","Sharp"],["smooth","Smooth"]],kf=Ne(localStorage,"lf-gfx")||"auto",Aa=Ne(localStorage,"lf-fps")==="1",ec=999;function ur(n){F("menu").hidden=!n,F("bQuit").hidden=F("hud").hidden,F("tSnd").setAttribute("aria-checked",!Ea),F("tFps").setAttribute("aria-checked",Aa),F("fps").hidden=!Aa,[...F("gfx").children].forEach((t,e)=>t.setAttribute("aria-pressed",a_[e][0]===kf)),F("gfxN").textContent={auto:"Looks as good as this phone can run smoothly.",sharp:"Best picture. Older phones may stutter.",smooth:"Fastest. Fewer reflections and softer edges."}[kf]}F("gfx").append(...a_.map(([n,t])=>{let e=document.createElement("button");return e.className="x seg",e.textContent=t,e.onclick=()=>{kf=n,Ne(localStorage,"lf-gfx",n),jp(n),ur(!0)},e}));F("tSnd").onclick=()=>{Ea=!Ea,Ne(localStorage,"lf-mute",Ea?"1":"0"),ur(!0)};F("tFps").onclick=()=>{Aa=!Aa,Ne(localStorage,"lf-fps",Aa?"1":"0"),ur(!0)};for(let n of["bMenu","bMenuH","bMenuL"])F(n).innerHTML='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.400" stroke-linecap="round"><path d="M5 7h14M5 12h14M5 17h14"/></svg>',F(n).onclick=()=>{ro(),ur(!0)};F("bMenuX").onclick=()=>ur(!1);F("menu").onclick=n=>{n.target===F("menu")&&ur(!1)};ji.onLevel=n=>Ne(localStorage,"lf-lvl",n);function ro(){try{if(Rn||=new(window.AudioContext||window.webkitAudioContext),Rn.resume(),!oc){oc=Rn.createBuffer(1,Rn.sampleRate,Rn.sampleRate);let n=oc.getChannelData(0);for(let t=0;t<n.length;t++)n[t]=Math.random()*2-1}}catch{}}function on(n,t,e,i,s="bandpass",r){if(Ea||!Rn||!oc)return;let o=Rn.createBufferSource(),a=Rn.createBiquadFilter(),c=Rn.createGain(),l=Rn.currentTime;o.buffer=oc,a.type=s,a.frequency.setValueAtTime(n,l),r&&a.frequency.exponentialRampToValueAtTime(r,l+e),a.Q.value=t,c.gain.setValueAtTime(i,l),c.gain.exponentialRampToValueAtTime(5e-4,l+e),o.connect(a).connect(c).connect(Rn.destination),o.start(l,Math.random()*.4,e)}function Gt(n,t,e,i,s=0,r="sine"){if(Ea||!Rn)return;let o=Rn.createOscillator(),a=Rn.createGain(),c=Rn.currentTime+s;o.type=r,o.frequency.setValueAtTime(n,c),o.frequency.exponentialRampToValueAtTime(t,c+e),a.gain.setValueAtTime(i,c),a.gain.exponentialRampToValueAtTime(5e-4,c+e),o.connect(a).connect(Rn.destination),o.start(c),o.stop(c+e)}var Ft={dance:n=>{if(n===0)[523,659,784,659,880,784,988,1047,784,1047,1319,1568].forEach((t,e)=>{Gt(t,t,.2,.11,e*.227,"triangle"),e%2===0&&Gt(t/4,t/4.4,.16,.2,e*.227)});else if(n===1){[[392,370],[370,349],[349,330],[330,196]].forEach(([t,e],i)=>Gt(t,e,i===3?.7:.32,.1,i*.36,"sawtooth"));for(let t=0;t<7;t++)Gt(620+t%2*90,420,.15,.08,1.7+t*.17,"triangle")}else if(n===3)Gt(240,980,.5,.13,.35),on(700,.6,.5,.12,"bandpass",2400),Gt(170,60,.14,.3,1.05),Gt(240,1300,.6,.13,1.5),Gt(170,55,.16,.35,2.25),[784,988,1175,1568].forEach(t=>Gt(t,t,.5,.08,2.45,"triangle"));else if(n===4)for(let t=0;t<13;t++)Gt([165,196,220,247][t%4],[165,196,220,247][t%4]*1.5,.16,.13,.2+t*.22,"square"),t%2&&Gt(880,660,.06,.06,.3+t*.22,"triangle");else if(n===5)[[0,185],[.3,185],[.45,208],[.75,247],[1.05,208],[1.2,185],[1.5,185],[1.65,208],[1.95,247]].forEach(([t,e])=>Gt(e,e,.2,.16,.15+t,"sawtooth")),Gt(500,1700,.45,.1,2.35),[659,831,988].forEach(t=>Gt(t,t,.6,.08,2.85,"triangle"));else{for(let t=0;t<12;t++)Gt(t%2?330:220,t%2?495:262,.09,.09,.1+t*.11,"square");Gt(300,1900,1,.1,1.5),[784,988,1175].forEach(t=>Gt(t,t,.5,.09,2.75,"triangle"))}},squeak:n=>Gt(620+Math.random()*500,1300+n*60,.1,.12,0,"triangle"),fall:()=>Gt(1500,300,.55,.13,0,"triangle"),beast:n=>{n===0?(Gt(150,62,.8,.4,0,"sawtooth"),Gt(97,48,.85,.35,.03,"square"),on(480,.7,.8,.55,"lowpass",160)):n===1?(Gt(48,74,.9,.5),on(120,.6,.9,.6,"lowpass",320),Gt(900,2100,.35,.07,.5,"triangle")):(Gt(1900,900,.5,.16,0,"sawtooth"),Gt(2300,1050,.4,.12,.42,"sawtooth"))},chomp:()=>{on(1500,.8,.1,.8,"bandpass",300),on(420,.6,.35,.6,"lowpass",90),Gt(190,45,.2,.5,0,"square");for(let n=0;n<5;n++)Gt(500-n*60,120,.05,.16,.05+n*.055,"square")},burp:()=>{Gt(96,58,.62,.42,0,"sawtooth"),Gt(71,50,.62,.3,.02,"square")},rattle:()=>{for(let n=0;n<9;n++)Gt(1500+Math.random()*900,700,.05,.1,n*.05,"triangle")},clang:()=>{[523,1187,1741,2637].forEach(n=>Gt(n,n*.99,.8,.12,0,"triangle")),on(3e3,1,.08,.5)},whiff:()=>{on(900,.8,.3,.4,"bandpass",2600),Gt(420,160,.4,.14,.1,"triangle")},seal:()=>{Gt(330,210,.22,.3,.05,"sawtooth"),Gt(360,220,.25,.3,.32,"sawtooth"),on(900,.5,.8,.5,"lowpass",250)},box:()=>{on(4200,2,.18,.25),[1047,1319,1568,2093].forEach((n,t)=>Gt(n,n,.1,.08,t*.04))},card:()=>{on(2600,.7,.09,.5,"bandpass",900),Gt(210,120,.06,.22)},deal:()=>on(3400,1.1,.07,.22,"bandpass",1700),rewind:()=>Gt(200,1400,.35,.1,0,"sawtooth"),power:()=>{Gt(300,1200,.28,.13,0,"sawtooth")},swap:()=>{Gt(260,1250,.5,.12,.05,"triangle"),Gt(1250,300,.5,.12,.5,"triangle"),on(500,1.2,1,.22,"bandpass",2600)},blast:()=>{Gt(150,34,.55,.55),on(420,.5,.5,.55,"lowpass",70),on(3200,.8,.22,.2)},arrive:()=>{[659,784,988].forEach((n,t)=>Gt(n,n,.22,.1,t*.1,"triangle")),on(700,.5,.9,.14,"lowpass",240)},wipe:()=>on(900,.6,.42,.13,"bandpass",3600),pick:()=>[880,1175,1568].forEach((n,t)=>Gt(n,n,.14,.1,t*.06)),boing:()=>Gt(180,520,.22,.3,0,"triangle"),thud:n=>{let t=Math.min(.5,n*.05);Gt(170,60,.14,t),on(900,1,.07,t*.7)},splash:()=>{on(1400,.6,.7,.4,"lowpass",300),Gt(300,90,.2,.12)},crack:()=>{for(let n=0;n<5;n++)setTimeout(()=>on(2200+Math.random()*2500,3,.09,.35),n*45+Math.random()*60);Gt(90,40,.5,.3)},go:()=>on(700,.7,.5,.22,"bandpass",2600),turn:()=>{Gt(660,660,.12,.12),Gt(990,990,.2,.12,.11)},tick:()=>Gt(880,700,.06,.12),win:()=>[523,659,784,1047].forEach((n,t)=>Gt(n,n,.35,.13,t*.12,"triangle"))},l_=n=>Array.from({length:n},(t,e)=>{let i=Da(e,n);return[e,xe(Math.cos(i)*rr),xe(Math.sin(i)*rr),1]}),c_=(n,t)=>({ph:"card",rd:n,T:1,C:O1(t,n-1,Math.random()*1e9|0),P:l_(t),M:null,A:[],S:[],U:[],I:[],K:[],F:[],H:[],J:[],L:[],Z:null,w:null,wt:0,rp:0,W:-1,R0:rr+1.5,R:rr+1.5,next:rr+1.5}),Af=[],Zr=null,My="",h_=n=>n?.cm&&n.cm.i===g.id+g.rd&&Array.isArray(n.cm.l)?n.cm.l.find(t=>t?.[0]===g.T)?.[1]:null;function u_(n){let t=g;g={...g,C:n,T:g.T+1,M:null,v:g.v+1},$r=!0,no(t)}function _c(n){if(xi||g?.ph!=="card"||g.C.t!==he()||!cr()&&Af.some(e=>e[2]===gn()))return;let t=mf(g.C,n);if(!t){Ft.tick();return}if(F("suits").hidden=!0,cr())return d_(t);Af=[...Af.filter(e=>e[3]===g.id+g.rd).slice(-5),[g.T,n,gn(),g.id+g.rd]],Be.publish({cm:{i:g.id+g.rd,l:Af.map(e=>[e[0],e[1]])}}),t.w===void 0?u_(t):document.querySelector(`#hand [data-c="${n.c}"]`)?.classList.add("go")}function f_(n){if(n=jm(n),!ge)for(let t of Vn()){if(!Ra(t.pid)||n.some(s=>s.id===t.pid))continue;let e={id:t.pid,n:String(t.nick).slice(0,12),h:Jm(t.fit?.h),p:Qm(t.fit?.p),x:Km(t.fit?.x),w:g.tw?.[t.pid]||0,b:0},i=Ty(n,t);if(i>=0)n=n.map((s,r)=>r===i?{...s,...e,w:s.w}:s);else if(n.length<Yt.maxPlayers)n=[...n,{...e,s:0,k:0}];else{let s=n.findIndex(r=>r.b===1);s>=0&&(n=n.map((r,o)=>o===s?{...e,s:r.s,k:r.k}:r))}}return n}function d_(n){let t=jm(g.pl),e={C:n,T:g.T+1,M:null};if(n.w===void 0){let a=g.set.gore&&Math.random()<.07?[Math.random()*3|0,Math.random()*t.length|0]:null;return Cn({...e,ph:"card",pl:t,M:a})}let i=n.w,s=Math.max(...n.h.map(a=>a.length));t[i].s++;let r=t[i].s>=g.set.win,o={...g.tw};r&&(t[i].w=o[t[i].id]=(o[t[i].id]||0)+1),Cn({...e,ph:r?"over":"round",pl:t,tw:o,W:i,M:g.set.gore?[Math.random()*3|0,n.h.findIndex(a=>a.length===s)]:null})}function AE(n){let t=g.C,e=g.pl[t.t],i=r=>{let o=r&&mf(t,r);return o&&d_(o),!!o},s=f_(g.pl);if(s.length>g.pl.length||s.some((r,o)=>r.id!==g.pl[o].id)){let r=t;for(let o=g.pl.length;o<s.length;o++)r=r&&V1(r);if(r)return Cn({pl:s,C:r,P:l_(s.length)})}if(e.b){n>(g.T===1?2.6:1.25+g.T*7%5*.17)&&i(cm(t));return}if(e.id!==Re){if(i(h_(Vn().find(r=>r.pid===e.id))))return;if(n>8&&is(e.id)>2e3)return void i({z:1})}n>(t.dr?Math.min(10,g.set.time):g.set.time)+(e.id===Re?0:1.2)&&i(t.dr?{k:1}:{d:1})}function Ym(n){let t=g.C,e=he(),i=xc!==g.id+g.rd;for(i&&(me=null,ca(0,rr+1.5,rr+1.5),Yy(),ym(!0),Yl(0),F("wind").hidden=!0,g.set.gore&&ff()),g.ph!=="over"&&g.ph!=="round"&&(Q.mode="cards"),Q.az=Da(Math.max(0,e),g.pl.length);Dt.length<g.P.length;){let s=Zy(g.P[Dt.length]);s.y=5,kn(g.pl[Dt.length-1].n+" sat down"),Ft.arrive()}if(n?.id===g.id&&g.pl.forEach((s,r)=>{if(n.pl[r]&&n.pl[r].id!==s.id){let o=Dt[r],a=new or(r,mc(s));Object.assign(a,{x:o.x,z:o.z,yaw:o.yaw,y:5}),o.dispose(),Dt[r]=a,kn(s.n+" sat down")}}),g.T===1&&i&&n)for(let s=0;s<df(g.pl.length);s++)g.pl.forEach((r,o)=>{let a=.5+(s*g.pl.length+o)*.055;_f("deck",o,-1,a),o%2===0&&setTimeout(Ft.deal,a*1e3)});else n&&n.id===g.id&&n.rd===g.rd&&n.T!==g.T&&CE(t.ev,n);Q1(t,e,Dt),g_(i&&!!n),m_(),IE(),p_(),(g.ph==="round"||g.ph==="over")&&setTimeout(()=>{g?.C===t&&(g.ph==="round"||g.ph==="over")&&RE()},n?750:0)}function CE(n,t){let e=g.pl[n.o]?.n,i=n.o===he(),s=Dt[n.o],r=i?"You":e,o=(a,c,l=2.3)=>{let h=Dt[a];h&&Is(c,h.x*.86,2.5,h.z*.86,l)};if(n.k==="play"){let a=je(n.c),c=g.C;s.sv=3,_f(n.o,"pile",n.c,0,()=>{g?.C&&g.C.p.includes(n.c)&&(Ft.card(),Q.shake=Math.max(Q.shake,.04),a===ir&&c.w===void 0&&(o(c.t,`+${c.pd}!`,2.1),Ft.whiff()),a===kr&&n.skip!==void 0&&(o(n.skip,"SKIP!"),Ft.boing()),a===nr&&c.w===void 0&&(o(n.o,c.h.length>2?"REVERSE!":"AGAIN!"),Ft.boing()),c.h[n.o].length===1&&setTimeout(()=>{g?.C&&(o(n.o,"LAST CARD!",2.7),Ft.pick())},a===nr?900:60))}),a===Yn&&kn(`${r} called ${ai[n.s].n}`)}if(n.k==="draw"){for(let a=0;a<n.n;a++)_f("deck",n.o,-1,a*.12),setTimeout(Ft.deal,a*120);n.pen&&(kn(`${r} picked up ${n.n}`),s.emote(1,Math.atan2(Math.cos(Q.az),Math.sin(Q.az))))}n.k==="nap"&&kn(`${e} is away, so their turn was skipped`)}function RE(){let n=g.pl[g.W],t=g.W===he();if(!n)return;Dt.forEach((s,r)=>s.cheer=r===g.W?1:0);let e=g.C.h.map((s,r)=>[s.length,r]).sort((s,r)=>r[0]-s[0])[0],i=`${e[1]===he()?"You were":g.pl[e[1]].n+" was"} stuck with ${e[0]} card${e[0]>1?"s":""}`;if(g.ph==="over"){ql(0,0,160);let s=Qy();dc(t?"You win!":n.n+" wins!",i,0,!0),F("banU").textContent=s,F("banU").hidden=!s,Ft.win()}else ql(0,0,50),dc(t?"You win the round!":n.n+" wins the round",`${i}. ${n.s} of ${g.set.win} won`,3.6),Ft.pick()}function p_(){let n=g.M&&gn();!n||My===n||(My=n,!Zr&&Dt[g.M[1]]&&!Dt[g.M[1]].dead&&(Zr={b:g.M[0],o:g.M[1],t:g.ph==="card"?-.6:-1.6}))}function m_(){let n=g.C,t=F("chips");t.className="x n"+g.pl.length,t.replaceChildren(...g.pl.map((e,i)=>{let s=document.createElement("div"),r=document.createElement("b"),o=document.createElement("span"),a=Ns(e),c=n.h[i]?.length??0;if(s.className=(e.id===Re?"me ":"")+(g.ph==="card"&&n.t===i?"up ":"")+(a?"zz ":"")+(c===1?"one":""),s.style.setProperty("--c",wn[i]),r.textContent=c,o.textContent=e.id===Re?"You":a?"away":e.n,s.append(r,o),e.s){let l=document.createElement("em");l.textContent=e.s,l.title="rounds won",s.append(l)}return s.setAttribute("aria-label",`${e.n}, ${c} cards, ${e.s} rounds won`),s}))}function IE(){let n=g.C,t=he(),e=g.ph==="card",i=e&&n.t===t,s=i?pf(n):[],r=F("bDraw");F("bLock").hidden=F("pows").hidden=!0,r.hidden=!i,r.classList.toggle("calm",s.length>0),r.textContent=n.pd?`Pick up ${n.pd}`:n.dr?"Keep it":"Draw a card",F("turn").textContent=e?i?"Your turn":g.pl[n.t].n+"\u2019s turn":"",F("turn").style.color=e?`color-mix(in srgb, ${wn[n.t]} 45%, white)`:"";let o=lm(n),a=je(o)===Yn?ai[n.s].n:`${ai[n.s].n} or ${$l[je(o)]}`;if(F("hint").textContent=e?t<0?"You\u2019ll be dealt in in a moment.":i?n.pd?s.length?`Pass it on with a 2, or pick up ${n.pd}`:"No 2 to pass it on":n.dr?"That one fits. Play it or keep it.":s.length?`Match ${a}, or play an 8`:`Nothing matches ${a}`:"":"",i&&Ym.k!==gn()&&(Ym.k=gn(),!n.dr)){Ft.turn();try{navigator.vibrate?.(30)}catch{}}}F("bDraw").onclick=()=>{g?.ph==="card"&&_c(g.C.dr&&!g.C.pd?{k:1}:{d:1})};function g_(n){let t=g.C,e=he(),i=F("hand"),s=e>=0?[...t.h[e]].sort((x,y)=>(je(y)===Yn)-(je(x)===Yn)||oi(x)-oi(y)||je(x)-je(y)):[],r=g.ph==="card"&&t.t===e,o=Math.min(innerWidth,560)-48,a=s.length>14?58:72,c=new Map([...i.children].map(x=>[+x.dataset.c,x])),l=(o-a)/Math.max(1,s.length-1),h=l<25?2:1,u=Math.ceil(s.length/h),f=Math.min(a*.82,(o-a)/Math.max(1,u-1));i.style.height=a*1.4+(h-1)*a*.74+18+"px";let d=0;s.forEach((x,y)=>{let m=h-1-(y/u|0),p=y<u?u:s.length-u,v=y%u,M=v-(p-1)/2,_=c.get(x);c.delete(x);let T=!_;_||(_=document.createElement("button"),_.dataset.c=x,_.className="cd new",_.append(pm(x,216)),_.setAttribute("aria-label",`${$l[je(x)]} of ${ai[oi(x)].n}`),_.onclick=()=>PE(x),_.style.transitionDelay=n?.75+y*g.pl.length*.055+"s":.28+d++*.12+"s",i.append(_),_.offsetWidth,setTimeout(()=>{_.style.transitionDelay=""},n?2600:900+d*120));let E=r&&pa(t,x);_.style.width=a+"px",_.style.zIndex=y+1;let I=E?-14:0,R=Math.abs(M)**2*(p>1?14/(p/2)**2:0);_.style.setProperty("--at",`translate(${(o/2+M*f-a/2).toFixed(1)}px,${(18+R*.5+I-m*a*.74+(h-1)*a*.74).toFixed(1)}px) rotate(${(M*Math.min(3,26/p)).toFixed(2)}deg)`),T&&requestAnimationFrame(()=>requestAnimationFrame(()=>_.classList.remove("new"))),_.classList.toggle("ok",E),_.classList.toggle("no",r&&!E)}),c.forEach(x=>x.remove()),i.hidden=!s.length}addEventListener("resize",()=>{g?.C&&g.ph!=="lobby"&&g_()});function PE(n){if(g?.ph==="card"){if(g.C.t!==he()||!pa(g.C,n)){Ft.tick();return}if(je(n)!==Yn||g.C.h[g.C.t].length===1)return _c({c:n,s:oi(n)});F("suits").dataset.c=n,F("suits").hidden=!1,Ft.tick()}}F("suits").firstElementChild.append(...ai.map((n,t)=>{let e=document.createElement("button");return e.innerHTML=dm(t),e.append(n.n[0].toUpperCase()+n.n.slice(1)),e.onclick=()=>_c({c:+F("suits").dataset.c,s:t}),e}));F("suits").onclick=n=>{n.target===F("suits")&&(F("suits").hidden=!0)};function LE(n,t){let e=g.C;if((e.t!==he()||g.ph!=="card")&&(F("suits").hidden=!0),Dt.forEach((i,s)=>{let r=g.P[s];if(!r)return;if(!i.dead){let c=Math.min(1,t*4);i.x+=(r[1]-i.x)*c,i.z+=(r[2]-i.z)*c,i.y>0&&!i.carry&&(i.fv=(i.fv||0)+14*t,i.y-=i.fv*t,i.y<=0&&(i.y=0,i.fv=0,i.bonk(6),yn(i.x,i.z,0,0,14,1.3),Ft.thud(5))),i.yaw+=Gr(Math.atan2(-i.x,-i.z)-i.yaw)*c;let l=Dt[e.t];i.look=l&&l!==i&&g.ph==="card"?[l.x,l.z]:null}let o=jr[s],a=g.ph==="card"&&e.t===s&&!i.dead;if(o.visible=a,a){o.position.x=i.x,o.position.z=i.z;let c=1.12+.09*Math.sin(n*5);o.scale.set(c,1,c)}}),j1(n,t,g.ph==="card"&&e.t===he()&&!pf(e).length),Zr){let i=Zr,s=Dt[i.o];i.t+=t,s?i.t>=0&&!i.a?(i.a=1,om(i.b,s,Ft)):i.t>=tr&&!i.d?(i.d=1,s.dead=!0,s.cheer=0,am("eaten"),kn(`${Tu[i.b]} ate ${i.o===he()?"your":g.pl[i.o].n+"\u2019s"} penguin`)):i.t>tr+3.9&&(Zr=null,(g.ph!=="over"||i.o!==g.W)&&(Object.assign(s,{dead:!1,y:6,fv:0,x:g.P[i.o][1],z:g.P[i.o][2]}),s.show(!0))):Zr=null}}var u0=Ce();document.addEventListener("visibilitychange",()=>{u0=Ce()});var Jr=Ce(),Cf=-1,Fm=Ce(),zm=0;function x_(){requestAnimationFrame(x_);let n=Ce(),t=Math.min(Q.intro<1?.034:.25,n-Jr);Jr=n,pc(n,t)}function DE(n,t,e,i){let s=n.fling;if(!s)return;s.t+=i/.6;let r=Math.min(1,s.t);n.x=s.x+(t-s.x)*r,n.z=s.z+(e-s.z)*r,n.y=4*1.7*r*(1-r),n.lie=Math.min(n.lie,1-r),r===1&&(n.fling=null,n.y=0,n.bonk(6),yn(t,e,0,0,18,1.5),Ft.thud(5))}function pc(n,t){if(xi)return;let e=Math.min(t,.1);if(me&&lr>0)dE(n,e);else if(me){for(qr+=t*(dn?me.t>dn.hit-.35?.22:.5:1);qr>=_s&&!me.done&&!(dn&&me.t>=dn.end);)ta(me),qr-=_s;me.events.splice(0).forEach(bE),me.B.forEach(l=>{if(l.ball)return;let h=Dt[l.i];if(h.dead)return;h.x=l.x+l.vx*qr,h.z=l.z+l.vz*qr,DE(h,l.x,l.z,e);let u=Math.hypot(l.vx,l.vz);h.fx==="ghost"&&!l.ghost&&h.effect(""),h.scared=u>.8&&Math.hypot(l.x,l.z)>As(l.x,l.z)*.84?1:0,h.pose(n,e*(dn?.4:1),l.vx,l.vz);let f=uc[l.i];(f&&Math.hypot(l.x-f[0],l.z-f[1]))>.12&&(h.fx!=="ghost"&&Kx(f[0],f[1],l.x,l.z,.5,h.fx==="stone"?.22:.11),uc[l.i]=[l.x,l.z]),Math.hypot(l.vx,l.vz)>2.5&&Math.random()<t*40&&yn(l.x,l.z,-l.vx,-l.vz)}),Yr.forEach(l=>{l.position.set(l.b.x,l.b.on?.36:l.position.y-t*4,l.b.z),l.rotation.x+=l.b.vz*t*2.7,l.rotation.z-=l.b.vx*t*2.7,l.position.y<-1&&(l.visible=!1)}),dn&&(me.t>=dn.end||me.done)&&(dn.hold=(dn.hold||0)+t)>1.4&&mE()}else Dt.forEach((l,h)=>{if(!l.dead){if(l.riding){l.pose(n,e);return}if(g?.ph==="aim"&&(l.scared=g.next<g.R&&!zn(nn[g.set.map],g.next,l.x,l.z)?.3:0),g?.ph==="aim"&&Ue[h]&&Math.hypot(...Ue[h])>.6){let u=((Math.atan2(...Ue[h])-l.yaw+Math.PI)%6.28318+6.28318)%6.28318-Math.PI;l.yaw+=u*Math.min(1,t*9)}l.pose(n,e)}});eo.length&&cE(n,e),F1(n,e);let i=dn?t*.35:t;to=to.filter(l=>{l.t+=i;let h=l.k;return l.vy-=11*i,h.x+=l.vx*i,h.z+=l.vz*i,h.y+=l.vy*i,hE(h,i),h.spin+=i*2.2,h.y<-.5&&!l.wet&&(l.wet=!0,l.vx*=.3,l.vz*=.3,l.vy*=.35,Di(h.x,h.z),Ft.splash()),h.y<-1.7?(h.floating=!0,h.spin=0,h.lie=0,h.y=-1.5,h.sv=6,Di(h.x,h.z),!1):(h.pose(n,e),!0)}),Dt.forEach((l,h)=>{if(!l.floating)return;let u=Math.atan2(l.z,l.x),f=Math.hypot(l.x,l.z)<1.8&&nn[g.set.map].hole,d=f?.6:As(l.x,l.z)+1.15+h%3*.28,x=Math.min(1,t*1.4),y=u+Math.sin(n*.3+h*2)*.02;l.x+=(Math.cos(y)*d-l.x)*x,l.z+=(Math.sin(y)*d-l.z)*x,l.y+=(-.87+.07*Math.sin(n*1.7+h)-l.y)*Math.min(1,t*4),l.yaw+=Gr(Math.atan2(-l.x,-l.z)+Math.sin(n*.4+h)*.5-l.yaw)*Math.min(1,t*2),l.pose(n,e)}),Pa=Pa.filter(l=>{if(l.t+=t,l.t<0)return!0;if(l.s.visible=!0,l.t>1.7)return Ot.remove(l.s),!1;let h=Math.min(1,l.t*7)*(1+1.2*Math.max(0,.25-l.t))*Math.min(1,(1.7-l.t)*5)*(Q.mode==="aim"?1.25:.95);return l.s.scale.setScalar(Math.max(.01,h)),l.s.position.set(l.k.x,Math.max(0,l.k.y)+1.9+Math.min(1,l.t*3)*.3,l.k.z),!0});for(let l of qe.length?qe:Dt){let h=l.bits();h>=0&&Math.random()<t*[9,12,45][h]&&a1(h,l.x,l.y,l.z)}if(qe.length){let l=g?.ph==="lobby",h=l?g.pl.length:6;es(n,e,qe,h,l,Of),l&&r_(h),Q.mode==="dress"&&qe.forEach((u,f)=>{f!==Bf()&&(u.p.g.visible=u.blob.visible=!1)})}let s=me&&me.B.reduce((l,h)=>h.on&&Math.hypot(h.vx,h.vz)>(l?Math.hypot(l.vx,l.vz):1)?h:l,null),r=g?.ph==="aim"&&en()&&g.P.findIndex((l,h)=>l[0]===g.act&&l[3]);Dt.forEach((l,h)=>{l.look=s&&s.i!==h?[s.x,s.z]:r>=0&&r!==!1&&g.P[h]?.[0]!==g.act&&Dt[r]?[Dt[r].x,Dt[r].z]:null;let u=hc[h];u.visible=!l.dead&&!l.riding&&l.fx!=="ghost",u.position.x=l.x,u.position.z=l.z});let o=he(),a=g?.ph==="aim",c=0;if(Hm=[],jr.forEach((l,h)=>{if(l.visible=!!g&&(a||!!me)&&!Dt[h].dead&&!Dt[h].riding,l.visible){l.position.x=Dt[h].x,l.position.z=Dt[h].z;let u=a&&g.P[h][0]===(en()?g.act:o)&&!Oe,f=(u?Bi[h]?1.2+.1*Math.sin(n*7):1.06+.07*Math.sin(n*4):1)*Dt[h].big;l.scale.set(f,1,f)}}),a&&o>=0){let l=Oe?"#ffffff":wn[o];if(g.P.forEach((h,u)=>{h[0]===o&&h[3]&&Ue[u]&&Nm(c++,h[1],h[2],Ue[u],l,u,Ff(u))}),!hr(o)&&lc(o)&&!(en()&&Oe)){Fi||=(Ot.add(Fi=Em()),Fi),Fi.visible=!0;let[h,u]=Fs(o);Fi.position.set(h,.3+.05*Math.sin(n*2),u),Ue.s&&Nm(c++,h,u,Ue.s,l)}else Fi&&(Fi.visible=!1)}else Fi&&(Fi.visible=!1);if(a&&en()&&g.act!==o){let l=Vn().find(h=>h.pid===g.pl[g.act].id)?.aim;if(l?.k===gn())for(let h in l.a||{}){let u=cc(l.a[h]),f=h==="s"?Fs(g.act):g.P[h]?.[3]&&g.P[h][0]===g.act?[g.P[h][1],g.P[h][2]]:null;f&&Nm(c++,f[0],f[1],u,wn[g.act],h==="s"?-1:+h)}}for(;c<Ds.length;c++)Ds[c].visible=!1,Ds[c].spot&&(Ds[c].spot.visible=!1);{let l=0,h=(u,f,d,x,y,m)=>{let p=Pf[l]||=(()=>{let v=new Ai(Gm(u));return v.renderOrder=9,Ot.add(v),v})();l++,p.material=Gm(u,f),p.visible=!0,p.scale.setScalar(m),p.position.set(d,x,y)};a&&g.H&&Dt.forEach((u,f)=>{let d=g.H[f];if(!(d>=0)||u.dead||u.riding||u.moodT)return;let x=g.P[f][0]===o,y=x&&!!Bi[f];h(d,y,u.x,1.75*u.big+.42+(y?.06*Math.sin(n*5):0),u.z,y?1.2+.09*Math.sin(n*5):x?.95:.7)}),(qe.length?qe:Dt).forEach((u,f)=>{let d=qe.length?f:g?.P[f]?.[0],x=!!g&&Ns(g.pl[d])&&!(qe.length&&g.ph!=="lobby");u.nap=x&&!u.dead,u.nap&&!u.hidden&&h("z",!1,u.x+.3,u.y+2+.1*Math.sin(n*1.6+f),u.z,.62+.06*Math.sin(n*1.6))});for(let u of Hm)h($i,!0,u.x,2.75,u.z,1.1);for(;l<Pf.length;l++)Pf[l].visible=!1}if(g?.C&&g.ph!=="lobby"&&LE(n,e),a||g?.ph==="card"){let l=Math.max(0,Math.ceil(g.set.time-(n-Ca)));if(l!==Cf){Cf=l;let h=F("clock");h.hidden=!1,h.textContent=l,h.className=l<=5?"low":"",h.style.setProperty("--p",l/g.set.time),l<=3&&l&&(g.C?g.C.t===o:!Oe&&lc(o))&&Ft.tick()}}else Cf!==-1&&(Cf=-1,F("clock").hidden=!0);F("set").hidden&&sf(n,t),zm++,n-Fm>1&&(ji.fps=zm/(n-Fm),Fm=n,zm=0,g&&g.ph!=="lobby"&&!document.hidden&&n-u0>4&&(ec=Math.min(ec,ji.fps)),Aa&&(F("fps").textContent=Math.round(ji.fps)+" fps"+(ec<999?", lowest "+Math.round(ec):"")))}Be.onChange(()=>{e0(),t0(),g&&cr()&&["aim","lobby","card"].includes(g.ph)&&Xf(),so(),vE()});var nc=window.__load;async function UE(n){Mf();let t=0;if(kl.forEach(e=>e.then(()=>nc.p(.3+.35*++t/kl.length),()=>{})),nc.p(.3),await Promise.all([...kl,$1]),jp(kf,+(Ne(localStorage,"lf-lvl")||NaN)||void 0),ca(0,6.6,6.6),zf("home"),ur(!1),!n?.g)try{let e=JSON.parse(Ne(sessionStorage,"lf-g")||"null");e?.code&&e.code===Df()&&(n={...e,pid:Re})}catch{}n?.g&&Wf(n.g)&&n.code?(Re=n.pid,ge=!!n.solo,Kn=n.code,g=n.g,Ia(),no(null)):Ia(),await Ju,pc(Ce(),0),await Promise.race([Cp(),new Promise(e=>setTimeout(e,1200))]).catch(()=>{}),await T1([...Mf(),...U1(),...J1(),Im,...kx([...Mf(),Im])],e=>nc.p(.65+.35*e)),!g&&!Of&&(w1(),hy()),Jr=Ce(),pc(Jr,0),await nc.done(),Jr=Ce(),requestAnimationFrame(x_),setInterval(Xf,100),setTimeout(()=>document.body.classList.add("on"),g||Of?0:2300),Be.ready.then(e=>{Uf(e?Df()?"Type your name, then join.":"2 to 6 players, each on their own phone.":"Practice works here. To link phones, open this page signed in to Claude."),so()}),setTimeout(NE,14e3)}async function NE(){try{"serviceWorker"in navigator&&(await navigator.serviceWorker.register("sw.js"),await navigator.serviceWorker.ready,navigator.serviceWorker.controller||await new Promise(t=>{navigator.serviceWorker.addEventListener("controllerchange",t,{once:!0}),setTimeout(t,3e3)}))}catch{}let n=new Set([Ol("dusk"),Ol("night"),...performance.getEntriesByType("resource").map(t=>t.name).filter(t=>t.startsWith(location.origin)&&/\?v=\d+$/.test(t))]);for(let t of n){for(;g&&g.ph!=="lobby";)await new Promise(e=>setTimeout(e,4e3));try{await fetch(t)}catch{}}}var Lf=window.claude?.hot;Lf?.snapshot?.(()=>({g,code:Kn,solo:ge,pid:Re}));var by=n=>UE(n).catch(t=>{console.error(t),nc.fail()});Lf?.ready?Lf.ready(by):by(Lf?.data);window.__lf={move:_c,think:cm,get pid(){return Re},get g(){return g},draw:pc,stats:ji,view:Q,set aims(n){Ue=n,yc(),io()},get sim(){return me},get demos(){return qe},get pens(){return Dt},get guess(){return $r},give:n=>l0(n,!0),tick:Xf,get aims(){return Ue},landing:a0,get use(){return Qr()},get arrows(){return Ds.filter(n=>n.visible).map(n=>[n.spot.position.x,n.spot.position.z])},get rings(){return jr.map(n=>[n.visible,n.position.x,n.position.z])},get bub(){return Pa.length}};
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2025 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/

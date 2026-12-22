var pg=0,kd=1,mg=2;var Rl=1,gg=2,Xi=3,fs=0,Nn=1,be=2,xs=0,_r=1,Vd=2,Gd=3,Hd=4,xg=5,Ws=100,yg=101,_g=102,vg=103,Mg=104,bg=200,Sg=201,wg=202,Tg=203,nh=204,ih=205,Eg=206,Ag=207,Cg=208,Rg=209,Ig=210,Pg=211,Lg=212,Dg=213,Ug=214,Lh=0,Dh=1,Uh=2,vr=3,Nh=4,Fh=5,zh=6,Bh=7,Wd=0,Ng=1,Fg=2,ys=0,zg=1,Bg=2,Og=3,Oh=4,kg=5,Vg=6,Gg=7,Ed="attached",Hg="detached",Xd=300,Ar=301,Cr=302,ko=303,kh=304,Il=306,Xs=1e3,Hs=1001,sh=1002,Gn=1003,Wg=1004;var Pl=1005;var Pn=1006,Vh=1007;var qi=1008;var Pi=1009,qd=1010,Yd=1011,Vo=1012,Gh=1013,Zs=1014,mi=1015,Go=1016,Hh=1017,Wh=1018,Ho=1020,Zd=35902,$d=35899,Jd=1021,Qd=1022,li=1023,Eo=1026,Wo=1027,Xh=1028,qh=1029,Kd=1030,Yh=1031;var Zh=1033,Ll=33776,Dl=33777,Ul=33778,Nl=33779,$h=35840,Jh=35841,Qh=35842,Kh=35843,jh=36196,tu=37492,eu=37496,nu=37808,iu=37809,su=37810,ru=37811,ou=37812,au=37813,lu=37814,cu=37815,hu=37816,uu=37817,fu=37818,du=37819,pu=37820,mu=37821,gu=36492,xu=36494,yu=36495,_u=36283,vu=36284,Mu=36285,bu=36286;var Ja=2300,rh=2301,eh=2302,Ad=2400,Cd=2401,Rd=2402;var Xg=3200,qg=3201;var jd=0,Yg=1,_s="",Ge="srgb",Mr="srgb-linear",Qa="linear",Te="srgb";var yr=7680;var Id=519,Zg=512,$g=513,Jg=514,tp=515,Qg=516,Kg=517,jg=518,tx=519,oh=35044,ep=35048;var np="300 es",Ti=2e3,Ka=2001;var ds=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){let i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){let i=this._listeners;if(i===void 0)return;let s=i[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let i=e[t.type];if(i!==void 0){t.target=this;let s=i.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},xn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],I0=1234567,qa=Math.PI/180,Ao=180/Math.PI;function Ai(){let n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(xn[n&255]+xn[n>>8&255]+xn[n>>16&255]+xn[n>>24&255]+"-"+xn[t&255]+xn[t>>8&255]+"-"+xn[t>>16&15|64]+xn[t>>24&255]+"-"+xn[e&63|128]+xn[e>>8&255]+"-"+xn[e>>16&255]+xn[e>>24&255]+xn[i&255]+xn[i>>8&255]+xn[i>>16&255]+xn[i>>24&255]).toLowerCase()}function ne(n,t,e){return Math.max(t,Math.min(e,n))}function ip(n,t){return(n%t+t)%t}function W_(n,t,e,i,s){return i+(n-t)*(s-i)/(e-t)}function X_(n,t,e){return n!==t?(e-n)/(t-n):0}function Ya(n,t,e){return(1-e)*n+e*t}function q_(n,t,e,i){return Ya(n,t,1-Math.exp(-e*i))}function Y_(n,t=1){return t-Math.abs(ip(n,t*2)-t)}function Z_(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*(3-2*n))}function $_(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*n*(n*(n*6-15)+10))}function J_(n,t){return n+Math.floor(Math.random()*(t-n+1))}function Q_(n,t){return n+Math.random()*(t-n)}function K_(n){return n*(.5-Math.random())}function j_(n){n!==void 0&&(I0=n);let t=I0+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function tv(n){return n*qa}function ev(n){return n*Ao}function nv(n){return(n&n-1)===0&&n!==0}function iv(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function sv(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function rv(n,t,e,i,s){let r=Math.cos,o=Math.sin,a=r(e/2),c=o(e/2),l=r((t+i)/2),h=o((t+i)/2),u=r((t-i)/2),f=o((t-i)/2),d=r((i-t)/2),g=o((i-t)/2);switch(s){case"XYX":n.set(a*h,c*u,c*f,a*l);break;case"YZY":n.set(c*f,a*h,c*u,a*l);break;case"ZXZ":n.set(c*u,c*f,a*h,a*l);break;case"XZX":n.set(a*h,c*g,c*d,a*l);break;case"YXY":n.set(c*d,a*h,c*g,a*l);break;case"ZYZ":n.set(c*g,c*d,a*h,a*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function wi(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function we(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}var Xo={DEG2RAD:qa,RAD2DEG:Ao,generateUUID:Ai,clamp:ne,euclideanModulo:ip,mapLinear:W_,inverseLerp:X_,lerp:Ya,damp:q_,pingpong:Y_,smoothstep:Z_,smootherstep:$_,randInt:J_,randFloat:Q_,randFloatSpread:K_,seededRandom:j_,degToRad:tv,radToDeg:ev,isPowerOfTwo:nv,ceilPowerOfTwo:iv,floorPowerOfTwo:sv,setQuaternionFromProperEuler:rv,normalize:we,denormalize:wi},K=class n{constructor(t=0,e=0){n.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=ne(this.x,t.x,e.x),this.y=ne(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=ne(this.x,t,e),this.y=ne(this.y,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ne(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(ne(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*i-o*s+t.x,this.y=r*s+o*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Ci=class{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,r,o,a){let c=i[s+0],l=i[s+1],h=i[s+2],u=i[s+3],f=r[o+0],d=r[o+1],g=r[o+2],y=r[o+3];if(a===0){t[e+0]=c,t[e+1]=l,t[e+2]=h,t[e+3]=u;return}if(a===1){t[e+0]=f,t[e+1]=d,t[e+2]=g,t[e+3]=y;return}if(u!==y||c!==f||l!==d||h!==g){let m=1-a,p=c*f+l*d+h*g+u*y,_=p>=0?1:-1,M=1-p*p;if(M>Number.EPSILON){let E=Math.sqrt(M),T=Math.atan2(E,p*_);m=Math.sin(m*T)/E,a=Math.sin(a*T)/E}let v=a*_;if(c=c*m+f*v,l=l*m+d*v,h=h*m+g*v,u=u*m+y*v,m===1-a){let E=1/Math.sqrt(c*c+l*l+h*h+u*u);c*=E,l*=E,h*=E,u*=E}}t[e]=c,t[e+1]=l,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,i,s,r,o){let a=i[s],c=i[s+1],l=i[s+2],h=i[s+3],u=r[o],f=r[o+1],d=r[o+2],g=r[o+3];return t[e]=a*g+h*u+c*d-l*f,t[e+1]=c*g+h*f+l*u-a*d,t[e+2]=l*g+h*d+a*f-c*u,t[e+3]=h*g-a*u-c*f-l*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,c=Math.sin,l=a(i/2),h=a(s/2),u=a(r/2),f=c(i/2),d=c(s/2),g=c(r/2);switch(o){case"XYZ":this._x=f*h*u+l*d*g,this._y=l*d*u-f*h*g,this._z=l*h*g+f*d*u,this._w=l*h*u-f*d*g;break;case"YXZ":this._x=f*h*u+l*d*g,this._y=l*d*u-f*h*g,this._z=l*h*g-f*d*u,this._w=l*h*u+f*d*g;break;case"ZXY":this._x=f*h*u-l*d*g,this._y=l*d*u+f*h*g,this._z=l*h*g+f*d*u,this._w=l*h*u-f*d*g;break;case"ZYX":this._x=f*h*u-l*d*g,this._y=l*d*u+f*h*g,this._z=l*h*g-f*d*u,this._w=l*h*u+f*d*g;break;case"YZX":this._x=f*h*u+l*d*g,this._y=l*d*u+f*h*g,this._z=l*h*g-f*d*u,this._w=l*h*u-f*d*g;break;case"XZY":this._x=f*h*u-l*d*g,this._y=l*d*u-f*h*g,this._z=l*h*g+f*d*u,this._w=l*h*u+f*d*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],s=e[4],r=e[8],o=e[1],a=e[5],c=e[9],l=e[2],h=e[6],u=e[10],f=i+a+u;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(h-c)*d,this._y=(r-l)*d,this._z=(o-s)*d}else if(i>a&&i>u){let d=2*Math.sqrt(1+i-a-u);this._w=(h-c)/d,this._x=.25*d,this._y=(s+o)/d,this._z=(r+l)/d}else if(a>u){let d=2*Math.sqrt(1+a-i-u);this._w=(r-l)/d,this._x=(s+o)/d,this._y=.25*d,this._z=(c+h)/d}else{let d=2*Math.sqrt(1+u-i-a);this._w=(o-s)/d,this._x=(r+l)/d,this._y=(c+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ne(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,s=t._y,r=t._z,o=t._w,a=e._x,c=e._y,l=e._z,h=e._w;return this._x=i*h+o*a+s*l-r*c,this._y=s*h+o*c+r*a-i*l,this._z=r*h+o*l+i*c-s*a,this._w=o*h-i*a-s*c-r*l,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let i=this._x,s=this._y,r=this._z,o=this._w,a=o*t._w+i*t._x+s*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=i,this._y=s,this._z=r,this;let c=1-a*a;if(c<=Number.EPSILON){let d=1-e;return this._w=d*o+e*this._w,this._x=d*i+e*this._x,this._y=d*s+e*this._y,this._z=d*r+e*this._z,this.normalize(),this}let l=Math.sqrt(c),h=Math.atan2(l,a),u=Math.sin((1-e)*h)/l,f=Math.sin(e*h)/l;return this._w=o*u+this._w*f,this._x=i*u+this._x*f,this._y=s*u+this._y*f,this._z=r*u+this._z*f,this._onChangeCallback(),this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},D=class n{constructor(t=0,e=0,i=0){n.prototype.isVector3=!0,this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(P0.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(P0.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*s,this.y=r[1]*e+r[4]*i+r[7]*s,this.z=r[2]*e+r[5]*i+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*i+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*i+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,i=this.y,s=this.z,r=t.x,o=t.y,a=t.z,c=t.w,l=2*(o*s-a*i),h=2*(a*e-r*s),u=2*(r*i-o*e);return this.x=e+c*l+o*u-a*h,this.y=i+c*h+a*l-r*u,this.z=s+c*u+r*h-o*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*s,this.y=r[1]*e+r[5]*i+r[9]*s,this.z=r[2]*e+r[6]*i+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=ne(this.x,t.x,e.x),this.y=ne(this.y,t.y,e.y),this.z=ne(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=ne(this.x,t,e),this.y=ne(this.y,t,e),this.z=ne(this.z,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ne(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,s=t.y,r=t.z,o=e.x,a=e.y,c=e.z;return this.x=s*c-r*a,this.y=r*o-i*c,this.z=i*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return Kf.copy(this).projectOnVector(t),this.sub(Kf)}reflect(t){return this.sub(Kf.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(ne(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Kf=new D,P0=new Ci,jt=class n{constructor(t,e,i,s,r,o,a,c,l){n.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,c,l)}set(t,e,i,s,r,o,a,c,l){let h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=c,h[6]=i,h[7]=o,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[3],c=i[6],l=i[1],h=i[4],u=i[7],f=i[2],d=i[5],g=i[8],y=s[0],m=s[3],p=s[6],_=s[1],M=s[4],v=s[7],E=s[2],T=s[5],I=s[8];return r[0]=o*y+a*_+c*E,r[3]=o*m+a*M+c*T,r[6]=o*p+a*v+c*I,r[1]=l*y+h*_+u*E,r[4]=l*m+h*M+u*T,r[7]=l*p+h*v+u*I,r[2]=f*y+d*_+g*E,r[5]=f*m+d*M+g*T,r[8]=f*p+d*v+g*I,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8];return e*o*h-e*a*l-i*r*h+i*a*c+s*r*l-s*o*c}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],u=h*o-a*l,f=a*c-h*r,d=l*r-o*c,g=e*u+i*f+s*d;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let y=1/g;return t[0]=u*y,t[1]=(s*l-h*i)*y,t[2]=(a*i-s*o)*y,t[3]=f*y,t[4]=(h*e-s*c)*y,t[5]=(s*r-a*e)*y,t[6]=d*y,t[7]=(i*c-l*e)*y,t[8]=(o*e-i*r)*y,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,r,o,a){let c=Math.cos(r),l=Math.sin(r);return this.set(i*c,i*l,-i*(c*o+l*a)+o+t,-s*l,s*c,-s*(-l*o+c*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(jf.makeScale(t,e)),this}rotate(t){return this.premultiply(jf.makeRotation(-t)),this}translate(t,e){return this.premultiply(jf.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}},jf=new jt;function sp(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}function ja(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function ex(){let n=ja("canvas");return n.style.display="block",n}var L0={};function Co(n){n in L0||(L0[n]=!0,console.warn(n))}function nx(n,t,e){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}var D0=new jt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),U0=new jt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function ov(){let n={enabled:!0,workingColorSpace:Mr,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===Te&&(s.r=us(s.r),s.g=us(s.g),s.b=us(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Te&&(s.r=To(s.r),s.g=To(s.g),s.b=To(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===_s?Qa:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return Co("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),n.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return Co("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),n.colorSpaceToWorking(s,r)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[Mr]:{primaries:t,whitePoint:i,transfer:Qa,toXYZ:D0,fromXYZ:U0,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Ge},outputColorSpaceConfig:{drawingBufferColorSpace:Ge}},[Ge]:{primaries:t,whitePoint:i,transfer:Te,toXYZ:D0,fromXYZ:U0,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Ge}}}),n}var ue=ov();function us(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function To(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var ao,ah=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{ao===void 0&&(ao=ja("canvas")),ao.width=t.width,ao.height=t.height;let s=ao.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),i=ao}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=ja("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let s=i.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=us(r[o]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(us(e[i]/255)*255):e[i]=us(e[i]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},av=0,Ro=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:av++}),this.uuid=Ai(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):e instanceof VideoFrame?t.set(e.displayHeight,e.displayWidth,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(td(s[o].image)):r.push(td(s[o]))}else r=td(s);i.url=r}return e||(t.images[this.uuid]=i),i}};function td(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?ah.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var lv=0,ed=new D,an=class n extends ds{constructor(t=n.DEFAULT_IMAGE,e=n.DEFAULT_MAPPING,i=Hs,s=Hs,r=Pn,o=qi,a=li,c=Pi,l=n.DEFAULT_ANISOTROPY,h=_s){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:lv++}),this.uuid=Ai(),this.name="",this.source=new Ro(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new K(0,0),this.repeat=new K(1,1),this.center=new K(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new jt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(ed).x}get height(){return this.source.getSize(ed).y}get depth(){return this.source.getSize(ed).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let i=t[e];if(i===void 0){console.warn(`THREE.Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${e}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Xd)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Xs:t.x=t.x-Math.floor(t.x);break;case Hs:t.x=t.x<0?0:1;break;case sh:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Xs:t.y=t.y-Math.floor(t.y);break;case Hs:t.y=t.y<0?0:1;break;case sh:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};an.DEFAULT_IMAGE=null;an.DEFAULT_MAPPING=Xd;an.DEFAULT_ANISOTROPY=1;var Ae=class n{constructor(t=0,e=0,i=0,s=1){n.prototype.isVector4=!0,this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*i+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*i+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*i+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*i+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,s,r,c=t.elements,l=c[0],h=c[4],u=c[8],f=c[1],d=c[5],g=c[9],y=c[2],m=c[6],p=c[10];if(Math.abs(h-f)<.01&&Math.abs(u-y)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+y)<.1&&Math.abs(g+m)<.1&&Math.abs(l+d+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let M=(l+1)/2,v=(d+1)/2,E=(p+1)/2,T=(h+f)/4,I=(u+y)/4,C=(g+m)/4;return M>v&&M>E?M<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(M),s=T/i,r=I/i):v>E?v<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(v),i=T/s,r=C/s):E<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(E),i=I/r,s=C/r),this.set(i,s,r,e),this}let _=Math.sqrt((m-g)*(m-g)+(u-y)*(u-y)+(f-h)*(f-h));return Math.abs(_)<.001&&(_=1),this.x=(m-g)/_,this.y=(u-y)/_,this.z=(f-h)/_,this.w=Math.acos((l+d+p-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=ne(this.x,t.x,e.x),this.y=ne(this.y,t.y,e.y),this.z=ne(this.z,t.z,e.z),this.w=ne(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=ne(this.x,t,e),this.y=ne(this.y,t,e),this.z=ne(this.z,t,e),this.w=ne(this.w,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ne(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},lh=class extends ds{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Pn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new Ae(0,0,t,e),this.scissorTest=!1,this.viewport=new Ae(0,0,t,e);let s={width:t,height:e,depth:i.depth},r=new an(s);this.textures=[];let o=i.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview}_setTextureOptions(t={}){let e={minFilter:Pn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=i,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new Ro(s)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Vi=class extends lh{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},tl=class extends an{constructor(t=null,e=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=Gn,this.minFilter=Gn,this.wrapR=Hs,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var ch=class extends an{constructor(t=null,e=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=Gn,this.minFilter=Gn,this.wrapR=Hs,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var ii=class{constructor(t=new D(1/0,1/0,1/0),e=new D(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(Mi.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(Mi.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=Mi.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,Mi):Mi.fromBufferAttribute(r,o),Mi.applyMatrix4(t.matrixWorld),this.expandByPoint(Mi);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Ac.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Ac.copy(i.boundingBox)),Ac.applyMatrix4(t.matrixWorld),this.union(Ac)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Mi),Mi.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Fa),Cc.subVectors(this.max,Fa),lo.subVectors(t.a,Fa),co.subVectors(t.b,Fa),ho.subVectors(t.c,Fa),zs.subVectors(co,lo),Bs.subVectors(ho,co),pr.subVectors(lo,ho);let e=[0,-zs.z,zs.y,0,-Bs.z,Bs.y,0,-pr.z,pr.y,zs.z,0,-zs.x,Bs.z,0,-Bs.x,pr.z,0,-pr.x,-zs.y,zs.x,0,-Bs.y,Bs.x,0,-pr.y,pr.x,0];return!nd(e,lo,co,ho,Cc)||(e=[1,0,0,0,1,0,0,0,1],!nd(e,lo,co,ho,Cc))?!1:(Rc.crossVectors(zs,Bs),e=[Rc.x,Rc.y,Rc.z],nd(e,lo,co,ho,Cc))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Mi).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Mi).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(rs[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),rs[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),rs[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),rs[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),rs[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),rs[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),rs[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),rs[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(rs),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},rs=[new D,new D,new D,new D,new D,new D,new D,new D],Mi=new D,Ac=new ii,lo=new D,co=new D,ho=new D,zs=new D,Bs=new D,pr=new D,Fa=new D,Cc=new D,Rc=new D,mr=new D;function nd(n,t,e,i,s){for(let r=0,o=n.length-3;r<=o;r+=3){mr.fromArray(n,r);let a=s.x*Math.abs(mr.x)+s.y*Math.abs(mr.y)+s.z*Math.abs(mr.z),c=t.dot(mr),l=e.dot(mr),h=i.dot(mr);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>a)return!1}return!0}var cv=new ii,za=new D,id=new D,si=class{constructor(t=new D,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):cv.setFromPoints(t).getCenter(i);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;za.subVectors(t,this.center);let e=za.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector(za,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(id.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(za.copy(t.center).add(id)),this.expandByPoint(za.copy(t.center).sub(id))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},os=new D,sd=new D,Ic=new D,Os=new D,rd=new D,Pc=new D,od=new D,br=class{constructor(t=new D,e=new D(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,os)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=os.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(os.copy(this.origin).addScaledVector(this.direction,e),os.distanceToSquared(t))}distanceSqToSegment(t,e,i,s){sd.copy(t).add(e).multiplyScalar(.5),Ic.copy(e).sub(t).normalize(),Os.copy(this.origin).sub(sd);let r=t.distanceTo(e)*.5,o=-this.direction.dot(Ic),a=Os.dot(this.direction),c=-Os.dot(Ic),l=Os.lengthSq(),h=Math.abs(1-o*o),u,f,d,g;if(h>0)if(u=o*c-a,f=o*a-c,g=r*h,u>=0)if(f>=-g)if(f<=g){let y=1/h;u*=y,f*=y,d=u*(u+o*f+2*a)+f*(o*u+f+2*c)+l}else f=r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*c)+l;else f=-r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*c)+l;else f<=-g?(u=Math.max(0,-(-o*r+a)),f=u>0?-r:Math.min(Math.max(-r,-c),r),d=-u*u+f*(f+2*c)+l):f<=g?(u=0,f=Math.min(Math.max(-r,-c),r),d=f*(f+2*c)+l):(u=Math.max(0,-(o*r+a)),f=u>0?r:Math.min(Math.max(-r,-c),r),d=-u*u+f*(f+2*c)+l);else f=o>0?-r:r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*c)+l;return i&&i.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(sd).addScaledVector(Ic,f),d}intersectSphere(t,e){os.subVectors(t.center,this.origin);let i=os.dot(this.direction),s=os.dot(os)-i*i,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=i-o,c=i+o;return c<0?null:a<0?this.at(c,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,s,r,o,a,c,l=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return l>=0?(i=(t.min.x-f.x)*l,s=(t.max.x-f.x)*l):(i=(t.max.x-f.x)*l,s=(t.min.x-f.x)*l),h>=0?(r=(t.min.y-f.y)*h,o=(t.max.y-f.y)*h):(r=(t.max.y-f.y)*h,o=(t.min.y-f.y)*h),i>o||r>s||((r>i||isNaN(i))&&(i=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(t.min.z-f.z)*u,c=(t.max.z-f.z)*u):(a=(t.max.z-f.z)*u,c=(t.min.z-f.z)*u),i>c||a>s)||((a>i||i!==i)&&(i=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(i>=0?i:s,e)}intersectsBox(t){return this.intersectBox(t,os)!==null}intersectTriangle(t,e,i,s,r){rd.subVectors(e,t),Pc.subVectors(i,t),od.crossVectors(rd,Pc);let o=this.direction.dot(od),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Os.subVectors(this.origin,t);let c=a*this.direction.dot(Pc.crossVectors(Os,Pc));if(c<0)return null;let l=a*this.direction.dot(rd.cross(Os));if(l<0||c+l>o)return null;let h=-a*Os.dot(od);return h<0?null:this.at(h/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},se=class n{constructor(t,e,i,s,r,o,a,c,l,h,u,f,d,g,y,m){n.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,c,l,h,u,f,d,g,y,m)}set(t,e,i,s,r,o,a,c,l,h,u,f,d,g,y,m){let p=this.elements;return p[0]=t,p[4]=e,p[8]=i,p[12]=s,p[1]=r,p[5]=o,p[9]=a,p[13]=c,p[2]=l,p[6]=h,p[10]=u,p[14]=f,p[3]=d,p[7]=g,p[11]=y,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,i=t.elements,s=1/uo.setFromMatrixColumn(t,0).length(),r=1/uo.setFromMatrixColumn(t,1).length(),o=1/uo.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*o,e[9]=i[9]*o,e[10]=i[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,s=t.y,r=t.z,o=Math.cos(i),a=Math.sin(i),c=Math.cos(s),l=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let f=o*h,d=o*u,g=a*h,y=a*u;e[0]=c*h,e[4]=-c*u,e[8]=l,e[1]=d+g*l,e[5]=f-y*l,e[9]=-a*c,e[2]=y-f*l,e[6]=g+d*l,e[10]=o*c}else if(t.order==="YXZ"){let f=c*h,d=c*u,g=l*h,y=l*u;e[0]=f+y*a,e[4]=g*a-d,e[8]=o*l,e[1]=o*u,e[5]=o*h,e[9]=-a,e[2]=d*a-g,e[6]=y+f*a,e[10]=o*c}else if(t.order==="ZXY"){let f=c*h,d=c*u,g=l*h,y=l*u;e[0]=f-y*a,e[4]=-o*u,e[8]=g+d*a,e[1]=d+g*a,e[5]=o*h,e[9]=y-f*a,e[2]=-o*l,e[6]=a,e[10]=o*c}else if(t.order==="ZYX"){let f=o*h,d=o*u,g=a*h,y=a*u;e[0]=c*h,e[4]=g*l-d,e[8]=f*l+y,e[1]=c*u,e[5]=y*l+f,e[9]=d*l-g,e[2]=-l,e[6]=a*c,e[10]=o*c}else if(t.order==="YZX"){let f=o*c,d=o*l,g=a*c,y=a*l;e[0]=c*h,e[4]=y-f*u,e[8]=g*u+d,e[1]=u,e[5]=o*h,e[9]=-a*h,e[2]=-l*h,e[6]=d*u+g,e[10]=f-y*u}else if(t.order==="XZY"){let f=o*c,d=o*l,g=a*c,y=a*l;e[0]=c*h,e[4]=-u,e[8]=l*h,e[1]=f*u+y,e[5]=o*h,e[9]=d*u-g,e[2]=g*u-d,e[6]=a*h,e[10]=y*u+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(hv,t,uv)}lookAt(t,e,i){let s=this.elements;return ei.subVectors(t,e),ei.lengthSq()===0&&(ei.z=1),ei.normalize(),ks.crossVectors(i,ei),ks.lengthSq()===0&&(Math.abs(i.z)===1?ei.x+=1e-4:ei.z+=1e-4,ei.normalize(),ks.crossVectors(i,ei)),ks.normalize(),Lc.crossVectors(ei,ks),s[0]=ks.x,s[4]=Lc.x,s[8]=ei.x,s[1]=ks.y,s[5]=Lc.y,s[9]=ei.y,s[2]=ks.z,s[6]=Lc.z,s[10]=ei.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[4],c=i[8],l=i[12],h=i[1],u=i[5],f=i[9],d=i[13],g=i[2],y=i[6],m=i[10],p=i[14],_=i[3],M=i[7],v=i[11],E=i[15],T=s[0],I=s[4],C=s[8],S=s[12],b=s[1],P=s[5],N=s[9],V=s[13],G=s[2],q=s[6],W=s[10],nt=s[14],O=s[3],ut=s[7],xt=s[11],_t=s[15];return r[0]=o*T+a*b+c*G+l*O,r[4]=o*I+a*P+c*q+l*ut,r[8]=o*C+a*N+c*W+l*xt,r[12]=o*S+a*V+c*nt+l*_t,r[1]=h*T+u*b+f*G+d*O,r[5]=h*I+u*P+f*q+d*ut,r[9]=h*C+u*N+f*W+d*xt,r[13]=h*S+u*V+f*nt+d*_t,r[2]=g*T+y*b+m*G+p*O,r[6]=g*I+y*P+m*q+p*ut,r[10]=g*C+y*N+m*W+p*xt,r[14]=g*S+y*V+m*nt+p*_t,r[3]=_*T+M*b+v*G+E*O,r[7]=_*I+M*P+v*q+E*ut,r[11]=_*C+M*N+v*W+E*xt,r[15]=_*S+M*V+v*nt+E*_t,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[12],o=t[1],a=t[5],c=t[9],l=t[13],h=t[2],u=t[6],f=t[10],d=t[14],g=t[3],y=t[7],m=t[11],p=t[15];return g*(+r*c*u-s*l*u-r*a*f+i*l*f+s*a*d-i*c*d)+y*(+e*c*d-e*l*f+r*o*f-s*o*d+s*l*h-r*c*h)+m*(+e*l*u-e*a*d-r*o*u+i*o*d+r*a*h-i*l*h)+p*(-s*a*h-e*c*u+e*a*f+s*o*u-i*o*f+i*c*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],u=t[9],f=t[10],d=t[11],g=t[12],y=t[13],m=t[14],p=t[15],_=u*m*l-y*f*l+y*c*d-a*m*d-u*c*p+a*f*p,M=g*f*l-h*m*l-g*c*d+o*m*d+h*c*p-o*f*p,v=h*y*l-g*u*l+g*a*d-o*y*d-h*a*p+o*u*p,E=g*u*c-h*y*c-g*a*f+o*y*f+h*a*m-o*u*m,T=e*_+i*M+s*v+r*E;if(T===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let I=1/T;return t[0]=_*I,t[1]=(y*f*r-u*m*r-y*s*d+i*m*d+u*s*p-i*f*p)*I,t[2]=(a*m*r-y*c*r+y*s*l-i*m*l-a*s*p+i*c*p)*I,t[3]=(u*c*r-a*f*r-u*s*l+i*f*l+a*s*d-i*c*d)*I,t[4]=M*I,t[5]=(h*m*r-g*f*r+g*s*d-e*m*d-h*s*p+e*f*p)*I,t[6]=(g*c*r-o*m*r-g*s*l+e*m*l+o*s*p-e*c*p)*I,t[7]=(o*f*r-h*c*r+h*s*l-e*f*l-o*s*d+e*c*d)*I,t[8]=v*I,t[9]=(g*u*r-h*y*r-g*i*d+e*y*d+h*i*p-e*u*p)*I,t[10]=(o*y*r-g*a*r+g*i*l-e*y*l-o*i*p+e*a*p)*I,t[11]=(h*a*r-o*u*r-h*i*l+e*u*l+o*i*d-e*a*d)*I,t[12]=E*I,t[13]=(h*y*s-g*u*s+g*i*f-e*y*f-h*i*m+e*u*m)*I,t[14]=(g*a*s-o*y*s-g*i*c+e*y*c+o*i*m-e*a*m)*I,t[15]=(o*u*s-h*a*s+h*i*c-e*u*c-o*i*f+e*a*f)*I,this}scale(t){let e=this.elements,i=t.x,s=t.y,r=t.z;return e[0]*=i,e[4]*=s,e[8]*=r,e[1]*=i,e[5]*=s,e[9]*=r,e[2]*=i,e[6]*=s,e[10]*=r,e[3]*=i,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),s=Math.sin(e),r=1-i,o=t.x,a=t.y,c=t.z,l=r*o,h=r*a;return this.set(l*o+i,l*a-s*c,l*c+s*a,0,l*a+s*c,h*a+i,h*c-s*o,0,l*c-s*a,h*c+s*o,r*c*c+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,r,o){return this.set(1,i,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){let s=this.elements,r=e._x,o=e._y,a=e._z,c=e._w,l=r+r,h=o+o,u=a+a,f=r*l,d=r*h,g=r*u,y=o*h,m=o*u,p=a*u,_=c*l,M=c*h,v=c*u,E=i.x,T=i.y,I=i.z;return s[0]=(1-(y+p))*E,s[1]=(d+v)*E,s[2]=(g-M)*E,s[3]=0,s[4]=(d-v)*T,s[5]=(1-(f+p))*T,s[6]=(m+_)*T,s[7]=0,s[8]=(g+M)*I,s[9]=(m-_)*I,s[10]=(1-(f+y))*I,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){let s=this.elements,r=uo.set(s[0],s[1],s[2]).length(),o=uo.set(s[4],s[5],s[6]).length(),a=uo.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],bi.copy(this);let l=1/r,h=1/o,u=1/a;return bi.elements[0]*=l,bi.elements[1]*=l,bi.elements[2]*=l,bi.elements[4]*=h,bi.elements[5]*=h,bi.elements[6]*=h,bi.elements[8]*=u,bi.elements[9]*=u,bi.elements[10]*=u,e.setFromRotationMatrix(bi),i.x=r,i.y=o,i.z=a,this}makePerspective(t,e,i,s,r,o,a=Ti,c=!1){let l=this.elements,h=2*r/(e-t),u=2*r/(i-s),f=(e+t)/(e-t),d=(i+s)/(i-s),g,y;if(c)g=r/(o-r),y=o*r/(o-r);else if(a===Ti)g=-(o+r)/(o-r),y=-2*o*r/(o-r);else if(a===Ka)g=-o/(o-r),y=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=f,l[12]=0,l[1]=0,l[5]=u,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=g,l[14]=y,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,i,s,r,o,a=Ti,c=!1){let l=this.elements,h=2/(e-t),u=2/(i-s),f=-(e+t)/(e-t),d=-(i+s)/(i-s),g,y;if(c)g=1/(o-r),y=o/(o-r);else if(a===Ti)g=-2/(o-r),y=-(o+r)/(o-r);else if(a===Ka)g=-1/(o-r),y=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=0,l[12]=f,l[1]=0,l[5]=u,l[9]=0,l[13]=d,l[2]=0,l[6]=0,l[10]=g,l[14]=y,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}},uo=new D,bi=new se,hv=new D(0,0,0),uv=new D(1,1,1),ks=new D,Lc=new D,ei=new D,N0=new se,F0=new Ci,ri=class n{constructor(t=0,e=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],c=s[1],l=s[5],h=s[9],u=s[2],f=s[6],d=s[10];switch(e){case"XYZ":this._y=Math.asin(ne(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,l),this._z=0);break;case"YXZ":this._x=Math.asin(-ne(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(ne(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-ne(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(ne(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-ne(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return N0.makeRotationFromQuaternion(t),this.setFromRotationMatrix(N0,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return F0.setFromEuler(this),this.setFromQuaternion(F0,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};ri.DEFAULT_ORDER="XYZ";var Io=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},fv=0,z0=new D,fo=new Ci,as=new se,Dc=new D,Ba=new D,dv=new D,pv=new Ci,B0=new D(1,0,0),O0=new D(0,1,0),k0=new D(0,0,1),V0={type:"added"},mv={type:"removed"},po={type:"childadded",child:null},ad={type:"childremoved",child:null},We=class n extends ds{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:fv++}),this.uuid=Ai(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let t=new D,e=new ri,i=new Ci,s=new D(1,1,1);function r(){i.setFromEuler(e,!1)}function o(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new se},normalMatrix:{value:new jt}}),this.matrix=new se,this.matrixWorld=new se,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Io,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return fo.setFromAxisAngle(t,e),this.quaternion.multiply(fo),this}rotateOnWorldAxis(t,e){return fo.setFromAxisAngle(t,e),this.quaternion.premultiply(fo),this}rotateX(t){return this.rotateOnAxis(B0,t)}rotateY(t){return this.rotateOnAxis(O0,t)}rotateZ(t){return this.rotateOnAxis(k0,t)}translateOnAxis(t,e){return z0.copy(t).applyQuaternion(this.quaternion),this.position.add(z0.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(B0,t)}translateY(t){return this.translateOnAxis(O0,t)}translateZ(t){return this.translateOnAxis(k0,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(as.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?Dc.copy(t):Dc.set(t,e,i);let s=this.parent;this.updateWorldMatrix(!0,!1),Ba.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?as.lookAt(Ba,Dc,this.up):as.lookAt(Dc,Ba,this.up),this.quaternion.setFromRotationMatrix(as),s&&(as.extractRotation(s.matrixWorld),fo.setFromRotationMatrix(as),this.quaternion.premultiply(fo.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(V0),po.child=t,this.dispatchEvent(po),po.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(mv),ad.child=t,this.dispatchEvent(ad),ad.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),as.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),as.multiply(t.parent.matrixWorld)),t.applyMatrix4(as),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(V0),po.child=t,this.dispatchEvent(po),po.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){let o=this.children[i].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ba,t,dv),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ba,pv,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e){let i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let u=c[l];r(t.shapes,u)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(t.materials,this.material[c]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];s.animations.push(r(t.animations,c))}}if(e){let a=o(t.geometries),c=o(t.materials),l=o(t.textures),h=o(t.images),u=o(t.shapes),f=o(t.skeletons),d=o(t.animations),g=o(t.nodes);a.length>0&&(i.geometries=a),c.length>0&&(i.materials=c),l.length>0&&(i.textures=l),h.length>0&&(i.images=h),u.length>0&&(i.shapes=u),f.length>0&&(i.skeletons=f),d.length>0&&(i.animations=d),g.length>0&&(i.nodes=g)}return i.object=s,i;function o(a){let c=[];for(let l in a){let h=a[l];delete h.metadata,c.push(h)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let s=t.children[i];this.add(s.clone())}return this}};We.DEFAULT_UP=new D(0,1,0);We.DEFAULT_MATRIX_AUTO_UPDATE=!0;We.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Si=new D,ls=new D,ld=new D,cs=new D,mo=new D,go=new D,G0=new D,cd=new D,hd=new D,ud=new D,fd=new Ae,dd=new Ae,pd=new Ae,hs=class n{constructor(t=new D,e=new D,i=new D){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,s){s.subVectors(i,e),Si.subVectors(t,e),s.cross(Si);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,i,s,r){Si.subVectors(s,e),ls.subVectors(i,e),ld.subVectors(t,e);let o=Si.dot(Si),a=Si.dot(ls),c=Si.dot(ld),l=ls.dot(ls),h=ls.dot(ld),u=o*l-a*a;if(u===0)return r.set(0,0,0),null;let f=1/u,d=(l*c-a*h)*f,g=(o*h-a*c)*f;return r.set(1-d-g,g,d)}static containsPoint(t,e,i,s){return this.getBarycoord(t,e,i,s,cs)===null?!1:cs.x>=0&&cs.y>=0&&cs.x+cs.y<=1}static getInterpolation(t,e,i,s,r,o,a,c){return this.getBarycoord(t,e,i,s,cs)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,cs.x),c.addScaledVector(o,cs.y),c.addScaledVector(a,cs.z),c)}static getInterpolatedAttribute(t,e,i,s,r,o){return fd.setScalar(0),dd.setScalar(0),pd.setScalar(0),fd.fromBufferAttribute(t,e),dd.fromBufferAttribute(t,i),pd.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(fd,r.x),o.addScaledVector(dd,r.y),o.addScaledVector(pd,r.z),o}static isFrontFacing(t,e,i,s){return Si.subVectors(i,e),ls.subVectors(t,e),Si.cross(ls).dot(s)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,s){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,i,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Si.subVectors(this.c,this.b),ls.subVectors(this.a,this.b),Si.cross(ls).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return n.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return n.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,s,r){return n.getInterpolation(t,this.a,this.b,this.c,e,i,s,r)}containsPoint(t){return n.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return n.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,s=this.b,r=this.c,o,a;mo.subVectors(s,i),go.subVectors(r,i),cd.subVectors(t,i);let c=mo.dot(cd),l=go.dot(cd);if(c<=0&&l<=0)return e.copy(i);hd.subVectors(t,s);let h=mo.dot(hd),u=go.dot(hd);if(h>=0&&u<=h)return e.copy(s);let f=c*u-h*l;if(f<=0&&c>=0&&h<=0)return o=c/(c-h),e.copy(i).addScaledVector(mo,o);ud.subVectors(t,r);let d=mo.dot(ud),g=go.dot(ud);if(g>=0&&d<=g)return e.copy(r);let y=d*l-c*g;if(y<=0&&l>=0&&g<=0)return a=l/(l-g),e.copy(i).addScaledVector(go,a);let m=h*g-d*u;if(m<=0&&u-h>=0&&d-g>=0)return G0.subVectors(r,s),a=(u-h)/(u-h+(d-g)),e.copy(s).addScaledVector(G0,a);let p=1/(m+y+f);return o=y*p,a=f*p,e.copy(i).addScaledVector(mo,o).addScaledVector(go,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},ix={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Vs={h:0,s:0,l:0},Uc={h:0,s:0,l:0};function md(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}var mt=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Ge){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ue.colorSpaceToWorking(this,e),this}setRGB(t,e,i,s=ue.workingColorSpace){return this.r=t,this.g=e,this.b=i,ue.colorSpaceToWorking(this,s),this}setHSL(t,e,i,s=ue.workingColorSpace){if(t=ip(t,1),e=ne(e,0,1),i=ne(i,0,1),e===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+e):i+e-i*e,o=2*i-r;this.r=md(o,r,t+1/3),this.g=md(o,r,t),this.b=md(o,r,t-1/3)}return ue.colorSpaceToWorking(this,s),this}setStyle(t,e=Ge){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Ge){let i=ix[t.toLowerCase()];return i!==void 0?this.setHex(i,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=us(t.r),this.g=us(t.g),this.b=us(t.b),this}copyLinearToSRGB(t){return this.r=To(t.r),this.g=To(t.g),this.b=To(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Ge){return ue.workingToColorSpace(yn.copy(this),t),Math.round(ne(yn.r*255,0,255))*65536+Math.round(ne(yn.g*255,0,255))*256+Math.round(ne(yn.b*255,0,255))}getHexString(t=Ge){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ue.workingColorSpace){ue.workingToColorSpace(yn.copy(this),e);let i=yn.r,s=yn.g,r=yn.b,o=Math.max(i,s,r),a=Math.min(i,s,r),c,l,h=(a+o)/2;if(a===o)c=0,l=0;else{let u=o-a;switch(l=h<=.5?u/(o+a):u/(2-o-a),o){case i:c=(s-r)/u+(s<r?6:0);break;case s:c=(r-i)/u+2;break;case r:c=(i-s)/u+4;break}c/=6}return t.h=c,t.s=l,t.l=h,t}getRGB(t,e=ue.workingColorSpace){return ue.workingToColorSpace(yn.copy(this),e),t.r=yn.r,t.g=yn.g,t.b=yn.b,t}getStyle(t=Ge){ue.workingToColorSpace(yn.copy(this),t);let e=yn.r,i=yn.g,s=yn.b;return t!==Ge?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,e,i){return this.getHSL(Vs),this.setHSL(Vs.h+t,Vs.s+e,Vs.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(Vs),t.getHSL(Uc);let i=Ya(Vs.h,Uc.h,e),s=Ya(Vs.s,Uc.s,e),r=Ya(Vs.l,Uc.l,e);return this.setHSL(i,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*s,this.g=r[1]*e+r[4]*i+r[7]*s,this.b=r[2]*e+r[5]*i+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},yn=new mt;mt.NAMES=ix;var gv=0,Gi=class extends ds{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:gv++}),this.uuid=Ai(),this.name="",this.type="Material",this.blending=_r,this.side=fs,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=nh,this.blendDst=ih,this.blendEquation=Ws,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new mt(0,0,0),this.blendAlpha=0,this.depthFunc=vr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Id,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=yr,this.stencilZFail=yr,this.stencilZPass=yr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==_r&&(i.blending=this.blending),this.side!==fs&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==nh&&(i.blendSrc=this.blendSrc),this.blendDst!==ih&&(i.blendDst=this.blendDst),this.blendEquation!==Ws&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==vr&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Id&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==yr&&(i.stencilFail=this.stencilFail),this.stencilZFail!==yr&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==yr&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let o=[];for(let a in r){let c=r[a];delete c.metadata,o.push(c)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let s=e.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},fe=class extends Gi{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new mt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ri,this.combine=Wd,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var sn=new D,Nc=new K,xv=0,_e=class{constructor(t,e,i=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:xv++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=oh,this.updateRanges=[],this.gpuType=mi,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)Nc.fromBufferAttribute(this,e),Nc.applyMatrix3(t),this.setXY(e,Nc.x,Nc.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)sn.fromBufferAttribute(this,e),sn.applyMatrix3(t),this.setXYZ(e,sn.x,sn.y,sn.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)sn.fromBufferAttribute(this,e),sn.applyMatrix4(t),this.setXYZ(e,sn.x,sn.y,sn.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)sn.fromBufferAttribute(this,e),sn.applyNormalMatrix(t),this.setXYZ(e,sn.x,sn.y,sn.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)sn.fromBufferAttribute(this,e),sn.transformDirection(t),this.setXYZ(e,sn.x,sn.y,sn.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=wi(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=we(i,this.array)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=wi(e,this.array)),e}setX(t,e){return this.normalized&&(e=we(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=wi(e,this.array)),e}setY(t,e){return this.normalized&&(e=we(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=wi(e,this.array)),e}setZ(t,e){return this.normalized&&(e=we(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=wi(e,this.array)),e}setW(t,e){return this.normalized&&(e=we(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=we(e,this.array),i=we(i,this.array)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=we(e,this.array),i=we(i,this.array),s=we(s,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t*=this.itemSize,this.normalized&&(e=we(e,this.array),i=we(i,this.array),s=we(s,this.array),r=we(r,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==oh&&(t.usage=this.usage),t}};var el=class extends _e{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var nl=class extends _e{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var Gt=class extends _e{constructor(t,e,i){super(new Float32Array(t),e,i)}},yv=0,di=new se,gd=new We,xo=new D,ni=new ii,Oa=new ii,dn=new D,me=class n extends ds{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:yv++}),this.uuid=Ai(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(sp(t)?nl:el)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new jt().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return di.makeRotationFromQuaternion(t),this.applyMatrix4(di),this}rotateX(t){return di.makeRotationX(t),this.applyMatrix4(di),this}rotateY(t){return di.makeRotationY(t),this.applyMatrix4(di),this}rotateZ(t){return di.makeRotationZ(t),this.applyMatrix4(di),this}translate(t,e,i){return di.makeTranslation(t,e,i),this.applyMatrix4(di),this}scale(t,e,i){return di.makeScale(t,e,i),this.applyMatrix4(di),this}lookAt(t){return gd.lookAt(t),gd.updateMatrix(),this.applyMatrix4(gd.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(xo).negate(),this.translate(xo.x,xo.y,xo.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let i=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Gt(i,3))}else{let i=Math.min(t.length,e.count);for(let s=0;s<i;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ii);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new D(-1/0,-1/0,-1/0),new D(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;i<s;i++){let r=e[i];ni.setFromBufferAttribute(r),this.morphTargetsRelative?(dn.addVectors(this.boundingBox.min,ni.min),this.boundingBox.expandByPoint(dn),dn.addVectors(this.boundingBox.max,ni.max),this.boundingBox.expandByPoint(dn)):(this.boundingBox.expandByPoint(ni.min),this.boundingBox.expandByPoint(ni.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new si);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new D,1/0);return}if(t){let i=this.boundingSphere.center;if(ni.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];Oa.setFromBufferAttribute(a),this.morphTargetsRelative?(dn.addVectors(ni.min,Oa.min),ni.expandByPoint(dn),dn.addVectors(ni.max,Oa.max),ni.expandByPoint(dn)):(ni.expandByPoint(Oa.min),ni.expandByPoint(Oa.max))}ni.getCenter(i);let s=0;for(let r=0,o=t.count;r<o;r++)dn.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared(dn));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],c=this.morphTargetsRelative;for(let l=0,h=a.count;l<h;l++)dn.fromBufferAttribute(a,l),c&&(xo.fromBufferAttribute(t,l),dn.add(xo)),s=Math.max(s,i.distanceToSquared(dn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new _e(new Float32Array(4*i.count),4));let o=this.getAttribute("tangent"),a=[],c=[];for(let C=0;C<i.count;C++)a[C]=new D,c[C]=new D;let l=new D,h=new D,u=new D,f=new K,d=new K,g=new K,y=new D,m=new D;function p(C,S,b){l.fromBufferAttribute(i,C),h.fromBufferAttribute(i,S),u.fromBufferAttribute(i,b),f.fromBufferAttribute(r,C),d.fromBufferAttribute(r,S),g.fromBufferAttribute(r,b),h.sub(l),u.sub(l),d.sub(f),g.sub(f);let P=1/(d.x*g.y-g.x*d.y);isFinite(P)&&(y.copy(h).multiplyScalar(g.y).addScaledVector(u,-d.y).multiplyScalar(P),m.copy(u).multiplyScalar(d.x).addScaledVector(h,-g.x).multiplyScalar(P),a[C].add(y),a[S].add(y),a[b].add(y),c[C].add(m),c[S].add(m),c[b].add(m))}let _=this.groups;_.length===0&&(_=[{start:0,count:t.count}]);for(let C=0,S=_.length;C<S;++C){let b=_[C],P=b.start,N=b.count;for(let V=P,G=P+N;V<G;V+=3)p(t.getX(V+0),t.getX(V+1),t.getX(V+2))}let M=new D,v=new D,E=new D,T=new D;function I(C){E.fromBufferAttribute(s,C),T.copy(E);let S=a[C];M.copy(S),M.sub(E.multiplyScalar(E.dot(S))).normalize(),v.crossVectors(T,S);let P=v.dot(c[C])<0?-1:1;o.setXYZW(C,M.x,M.y,M.z,P)}for(let C=0,S=_.length;C<S;++C){let b=_[C],P=b.start,N=b.count;for(let V=P,G=P+N;V<G;V+=3)I(t.getX(V+0)),I(t.getX(V+1)),I(t.getX(V+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new _e(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let f=0,d=i.count;f<d;f++)i.setXYZ(f,0,0,0);let s=new D,r=new D,o=new D,a=new D,c=new D,l=new D,h=new D,u=new D;if(t)for(let f=0,d=t.count;f<d;f+=3){let g=t.getX(f+0),y=t.getX(f+1),m=t.getX(f+2);s.fromBufferAttribute(e,g),r.fromBufferAttribute(e,y),o.fromBufferAttribute(e,m),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),a.fromBufferAttribute(i,g),c.fromBufferAttribute(i,y),l.fromBufferAttribute(i,m),a.add(h),c.add(h),l.add(h),i.setXYZ(g,a.x,a.y,a.z),i.setXYZ(y,c.x,c.y,c.z),i.setXYZ(m,l.x,l.y,l.z)}else for(let f=0,d=e.count;f<d;f+=3)s.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),o.fromBufferAttribute(e,f+2),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),i.setXYZ(f+0,h.x,h.y,h.z),i.setXYZ(f+1,h.x,h.y,h.z),i.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)dn.fromBufferAttribute(t,e),dn.normalize(),t.setXYZ(e,dn.x,dn.y,dn.z)}toNonIndexed(){function t(a,c){let l=a.array,h=a.itemSize,u=a.normalized,f=new l.constructor(c.length*h),d=0,g=0;for(let y=0,m=c.length;y<m;y++){a.isInterleavedBufferAttribute?d=c[y]*a.data.stride+a.offset:d=c[y]*h;for(let p=0;p<h;p++)f[g++]=l[d++]}return new _e(f,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new n,i=this.index.array,s=this.attributes;for(let a in s){let c=s[a],l=t(c,i);e.setAttribute(a,l)}let r=this.morphAttributes;for(let a in r){let c=[],l=r[a];for(let h=0,u=l.length;h<u;h++){let f=l[h],d=t(f,i);c.push(d)}e.morphAttributes[a]=c}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let c in i){let l=i[c];t.data.attributes[c]=l.toJSON(t.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let u=0,f=l.length;u<f;u++){let d=l[u];h.push(d.toJSON(t.data))}h.length>0&&(s[c]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone());let s=t.attributes;for(let l in s){let h=s[l];this.setAttribute(l,h.clone(e))}let r=t.morphAttributes;for(let l in r){let h=[],u=r[l];for(let f=0,d=u.length;f<d;f++)h.push(u[f].clone(e));this.morphAttributes[l]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let l=0,h=o.length;l<h;l++){let u=o[l];this.addGroup(u.start,u.count,u.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},H0=new se,gr=new br,Fc=new si,W0=new D,zc=new D,Bc=new D,Oc=new D,xd=new D,kc=new D,X0=new D,Vc=new D,Et=class extends We{constructor(t=new me,e=new fe){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,o=i.morphTargetsRelative;e.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(r&&a){kc.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let h=a[c],u=r[c];h!==0&&(xd.fromBufferAttribute(u,t),o?kc.addScaledVector(xd,h):kc.addScaledVector(xd.sub(e),h))}e.add(kc)}return e}raycast(t,e){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Fc.copy(i.boundingSphere),Fc.applyMatrix4(r),gr.copy(t.ray).recast(t.near),!(Fc.containsPoint(gr.origin)===!1&&(gr.intersectSphere(Fc,W0)===null||gr.origin.distanceToSquared(W0)>(t.far-t.near)**2))&&(H0.copy(r).invert(),gr.copy(t.ray).applyMatrix4(H0),!(i.boundingBox!==null&&gr.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,gr)))}_computeIntersections(t,e,i){let s,r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,f=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,y=f.length;g<y;g++){let m=f[g],p=o[m.materialIndex],_=Math.max(m.start,d.start),M=Math.min(a.count,Math.min(m.start+m.count,d.start+d.count));for(let v=_,E=M;v<E;v+=3){let T=a.getX(v),I=a.getX(v+1),C=a.getX(v+2);s=Gc(this,p,t,i,l,h,u,T,I,C),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let g=Math.max(0,d.start),y=Math.min(a.count,d.start+d.count);for(let m=g,p=y;m<p;m+=3){let _=a.getX(m),M=a.getX(m+1),v=a.getX(m+2);s=Gc(this,o,t,i,l,h,u,_,M,v),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let g=0,y=f.length;g<y;g++){let m=f[g],p=o[m.materialIndex],_=Math.max(m.start,d.start),M=Math.min(c.count,Math.min(m.start+m.count,d.start+d.count));for(let v=_,E=M;v<E;v+=3){let T=v,I=v+1,C=v+2;s=Gc(this,p,t,i,l,h,u,T,I,C),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let g=Math.max(0,d.start),y=Math.min(c.count,d.start+d.count);for(let m=g,p=y;m<p;m+=3){let _=m,M=m+1,v=m+2;s=Gc(this,o,t,i,l,h,u,_,M,v),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}};function _v(n,t,e,i,s,r,o,a){let c;if(t.side===Nn?c=i.intersectTriangle(o,r,s,!0,a):c=i.intersectTriangle(s,r,o,t.side===fs,a),c===null)return null;Vc.copy(a),Vc.applyMatrix4(n.matrixWorld);let l=e.ray.origin.distanceTo(Vc);return l<e.near||l>e.far?null:{distance:l,point:Vc.clone(),object:n}}function Gc(n,t,e,i,s,r,o,a,c,l){n.getVertexPosition(a,zc),n.getVertexPosition(c,Bc),n.getVertexPosition(l,Oc);let h=_v(n,t,e,i,zc,Bc,Oc,X0);if(h){let u=new D;hs.getBarycoord(X0,zc,Bc,Oc,u),s&&(h.uv=hs.getInterpolatedAttribute(s,a,c,l,u,new K)),r&&(h.uv1=hs.getInterpolatedAttribute(r,a,c,l,u,new K)),o&&(h.normal=hs.getInterpolatedAttribute(o,a,c,l,u,new D),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let f={a,b:c,c:l,normal:new D,materialIndex:0};hs.getNormal(zc,Bc,Oc,f.normal),h.face=f,h.barycoord=u}return h}var Ln=class n extends me{constructor(t=1,e=1,i=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let c=[],l=[],h=[],u=[],f=0,d=0;g("z","y","x",-1,-1,i,e,t,o,r,0),g("z","y","x",1,-1,i,e,-t,o,r,1),g("x","z","y",1,1,t,i,e,s,o,2),g("x","z","y",1,-1,t,i,-e,s,o,3),g("x","y","z",1,-1,t,e,i,s,r,4),g("x","y","z",-1,-1,t,e,-i,s,r,5),this.setIndex(c),this.setAttribute("position",new Gt(l,3)),this.setAttribute("normal",new Gt(h,3)),this.setAttribute("uv",new Gt(u,2));function g(y,m,p,_,M,v,E,T,I,C,S){let b=v/I,P=E/C,N=v/2,V=E/2,G=T/2,q=I+1,W=C+1,nt=0,O=0,ut=new D;for(let xt=0;xt<W;xt++){let _t=xt*P-V;for(let Nt=0;Nt<q;Nt++){let te=Nt*b-N;ut[y]=te*_,ut[m]=_t*M,ut[p]=G,l.push(ut.x,ut.y,ut.z),ut[y]=0,ut[m]=0,ut[p]=T>0?1:-1,h.push(ut.x,ut.y,ut.z),u.push(Nt/I),u.push(1-xt/C),nt+=1}}for(let xt=0;xt<C;xt++)for(let _t=0;_t<I;_t++){let Nt=f+_t+q*xt,te=f+_t+q*(xt+1),Se=f+(_t+1)+q*(xt+1),he=f+(_t+1)+q*xt;c.push(Nt,te,he),c.push(te,Se,he),O+=6}a.addGroup(d,O,S),d+=O,f+=nt}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function Rr(n){let t={};for(let e in n){t[e]={};for(let i in n[e]){let s=n[e][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=s.clone():Array.isArray(s)?t[e][i]=s.slice():t[e][i]=s}}return t}function vn(n){let t={};for(let e=0;e<n.length;e++){let i=Rr(n[e]);for(let s in i)t[s]=i[s]}return t}function vv(n){let t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function rp(n){let t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ue.workingColorSpace}var sx={clone:Rr,merge:vn},Mv=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,bv=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Hn=class extends Gi{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Mv,this.fragmentShader=bv,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Rr(t.uniforms),this.uniformsGroups=vv(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}},il=class extends We{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new se,this.projectionMatrix=new se,this.projectionMatrixInverse=new se,this.coordinateSystem=Ti,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Gs=new D,q0=new K,Y0=new K,_n=class extends il{constructor(t=50,e=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Ao*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(qa*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Ao*2*Math.atan(Math.tan(qa*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){Gs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Gs.x,Gs.y).multiplyScalar(-t/Gs.z),Gs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Gs.x,Gs.y).multiplyScalar(-t/Gs.z)}getViewSize(t,e){return this.getViewBounds(t,q0,Y0),e.subVectors(Y0,q0)}setViewOffset(t,e,i,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(qa*.5*this.fov)/this.zoom,i=2*e,s=this.aspect*i,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*s/c,e-=o.offsetY*i/l,s*=o.width/c,i*=o.height/l}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},yo=-90,_o=1,hh=class extends We{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new _n(yo,_o,t,e);s.layers=this.layers,this.add(s);let r=new _n(yo,_o,t,e);r.layers=this.layers,this.add(r);let o=new _n(yo,_o,t,e);o.layers=this.layers,this.add(o);let a=new _n(yo,_o,t,e);a.layers=this.layers,this.add(a);let c=new _n(yo,_o,t,e);c.layers=this.layers,this.add(c);let l=new _n(yo,_o,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,s,r,o,a,c]=e;for(let l of e)this.remove(l);if(t===Ti)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===Ka)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,c,l,h]=this.children,u=t.getRenderTarget(),f=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;let y=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,t.setRenderTarget(i,0,s),t.render(e,r),t.setRenderTarget(i,1,s),t.render(e,o),t.setRenderTarget(i,2,s),t.render(e,a),t.setRenderTarget(i,3,s),t.render(e,c),t.setRenderTarget(i,4,s),t.render(e,l),i.texture.generateMipmaps=y,t.setRenderTarget(i,5,s),t.render(e,h),t.setRenderTarget(u,f,d),t.xr.enabled=g,i.texture.needsPMREMUpdate=!0}},sl=class extends an{constructor(t=[],e=Ar,i,s,r,o,a,c,l,h){super(t,e,i,s,r,o,a,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},uh=class extends Vi{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new sl(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Ln(5,5,5),r=new Hn({name:"CubemapFromEquirect",uniforms:Rr(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Nn,blending:xs});r.uniforms.tEquirect.value=e;let o=new Et(s,r),a=e.minFilter;return e.minFilter===qi&&(e.minFilter=Pn),new hh(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,i=!0,s=!0){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,i,s);t.setRenderTarget(r)}},pe=class extends We{constructor(){super(),this.isGroup=!0,this.type="Group"}},Sv={type:"move"},Po=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new pe,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new pe,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new D,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new D),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new pe,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new D,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new D),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let s=null,r=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){o=!0;for(let y of t.hand.values()){let m=e.getJointPose(y,i),p=this._getHandJoint(l,y);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}let h=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],f=h.position.distanceTo(u.position),d=.02,g=.005;l.inputState.pinching&&f>d+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&f<=d-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Sv)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new pe;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}};var rl=class n{constructor(t,e=1,i=1e3){this.isFog=!0,this.name="",this.color=new mt(t),this.near=e,this.far=i}clone(){return new n(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},ol=class extends We{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ri,this.environmentIntensity=1,this.environmentRotation=new ri,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}},al=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=oh,this.updateRanges=[],this.version=0,this.uuid=Ai()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,i){t*=this.stride,i*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[i+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Ai()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),i=new this.constructor(e,this.stride);return i.setUsage(this.usage),i}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Ai()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},In=new D,Lo=class n{constructor(t,e,i,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=i,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,i=this.data.count;e<i;e++)In.fromBufferAttribute(this,e),In.applyMatrix4(t),this.setXYZ(e,In.x,In.y,In.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)In.fromBufferAttribute(this,e),In.applyNormalMatrix(t),this.setXYZ(e,In.x,In.y,In.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)In.fromBufferAttribute(this,e),In.transformDirection(t),this.setXYZ(e,In.x,In.y,In.z);return this}getComponent(t,e){let i=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(i=wi(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=we(i,this.array)),this.data.array[t*this.data.stride+this.offset+e]=i,this}setX(t,e){return this.normalized&&(e=we(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=we(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=we(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=we(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=wi(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=wi(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=wi(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=wi(e,this.array)),e}setXY(t,e,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=we(e,this.array),i=we(i,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this}setXYZ(t,e,i,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=we(e,this.array),i=we(i,this.array),s=we(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=we(e,this.array),i=we(i,this.array),s=we(s,this.array),r=we(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new _e(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new n(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},Ri=class extends Gi{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new mt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},vo,ka=new D,Mo=new D,bo=new D,So=new K,Va=new K,rx=new se,Hc=new D,Ga=new D,Wc=new D,Z0=new K,yd=new K,$0=new K,Ii=class extends We{constructor(t=new Ri){if(super(),this.isSprite=!0,this.type="Sprite",vo===void 0){vo=new me;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new al(e,5);vo.setIndex([0,1,2,0,2,3]),vo.setAttribute("position",new Lo(i,3,0,!1)),vo.setAttribute("uv",new Lo(i,2,3,!1))}this.geometry=vo,this.material=t,this.center=new K(.5,.5),this.count=1}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Mo.setFromMatrixScale(this.matrixWorld),rx.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),bo.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Mo.multiplyScalar(-bo.z);let i=this.material.rotation,s,r;i!==0&&(r=Math.cos(i),s=Math.sin(i));let o=this.center;Xc(Hc.set(-.5,-.5,0),bo,o,Mo,s,r),Xc(Ga.set(.5,-.5,0),bo,o,Mo,s,r),Xc(Wc.set(.5,.5,0),bo,o,Mo,s,r),Z0.set(0,0),yd.set(1,0),$0.set(1,1);let a=t.ray.intersectTriangle(Hc,Ga,Wc,!1,ka);if(a===null&&(Xc(Ga.set(-.5,.5,0),bo,o,Mo,s,r),yd.set(0,1),a=t.ray.intersectTriangle(Hc,Wc,Ga,!1,ka),a===null))return;let c=t.ray.origin.distanceTo(ka);c<t.near||c>t.far||e.push({distance:c,point:ka.clone(),uv:hs.getInterpolation(ka,Hc,Ga,Wc,Z0,yd,$0,new K),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}};function Xc(n,t,e,i,s,r){So.subVectors(n,e).addScalar(.5).multiply(i),s!==void 0?(Va.x=r*So.x-s*So.y,Va.y=s*So.x+r*So.y):Va.copy(So),n.copy(t),n.x+=Va.x,n.y+=Va.y,n.applyMatrix4(rx)}var J0=new D,Q0=new Ae,K0=new Ae,wv=new D,j0=new se,qc=new D,_d=new si,tg=new se,vd=new br,ll=class extends Et{constructor(t,e){super(t,e),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Ed,this.bindMatrix=new se,this.bindMatrixInverse=new se,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let t=this.geometry;this.boundingBox===null&&(this.boundingBox=new ii),this.boundingBox.makeEmpty();let e=t.getAttribute("position");for(let i=0;i<e.count;i++)this.getVertexPosition(i,qc),this.boundingBox.expandByPoint(qc)}computeBoundingSphere(){let t=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new si),this.boundingSphere.makeEmpty();let e=t.getAttribute("position");for(let i=0;i<e.count;i++)this.getVertexPosition(i,qc),this.boundingSphere.expandByPoint(qc)}copy(t,e){return super.copy(t,e),this.bindMode=t.bindMode,this.bindMatrix.copy(t.bindMatrix),this.bindMatrixInverse.copy(t.bindMatrixInverse),this.skeleton=t.skeleton,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}raycast(t,e){let i=this.material,s=this.matrixWorld;i!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),_d.copy(this.boundingSphere),_d.applyMatrix4(s),t.ray.intersectsSphere(_d)!==!1&&(tg.copy(s).invert(),vd.copy(t.ray).applyMatrix4(tg),!(this.boundingBox!==null&&vd.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(t,e,vd)))}getVertexPosition(t,e){return super.getVertexPosition(t,e),this.applyBoneTransform(t,e),e}bind(t,e){this.skeleton=t,e===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),e=this.matrixWorld),this.bindMatrix.copy(e),this.bindMatrixInverse.copy(e).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let t=new Ae,e=this.geometry.attributes.skinWeight;for(let i=0,s=e.count;i<s;i++){t.fromBufferAttribute(e,i);let r=1/t.manhattanLength();r!==1/0?t.multiplyScalar(r):t.set(1,0,0,0),e.setXYZW(i,t.x,t.y,t.z,t.w)}}updateMatrixWorld(t){super.updateMatrixWorld(t),this.bindMode===Ed?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Hg?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(t,e){let i=this.skeleton,s=this.geometry;Q0.fromBufferAttribute(s.attributes.skinIndex,t),K0.fromBufferAttribute(s.attributes.skinWeight,t),J0.copy(e).applyMatrix4(this.bindMatrix),e.set(0,0,0);for(let r=0;r<4;r++){let o=K0.getComponent(r);if(o!==0){let a=Q0.getComponent(r);j0.multiplyMatrices(i.bones[a].matrixWorld,i.boneInverses[a]),e.addScaledVector(wv.copy(J0).applyMatrix4(j0),o)}}return e.applyMatrix4(this.bindMatrixInverse)}},Do=class extends We{constructor(){super(),this.isBone=!0,this.type="Bone"}},Sr=class extends an{constructor(t=null,e=1,i=1,s,r,o,a,c,l=Gn,h=Gn,u,f){super(null,o,a,c,l,h,s,r,u,f),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},eg=new se,Tv=new se,cl=class n{constructor(t=[],e=[]){this.uuid=Ai(),this.bones=t.slice(0),this.boneInverses=e,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let t=this.bones,e=this.boneInverses;if(this.boneMatrices=new Float32Array(t.length*16),e.length===0)this.calculateInverses();else if(t.length!==e.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let i=0,s=this.bones.length;i<s;i++)this.boneInverses.push(new se)}}calculateInverses(){this.boneInverses.length=0;for(let t=0,e=this.bones.length;t<e;t++){let i=new se;this.bones[t]&&i.copy(this.bones[t].matrixWorld).invert(),this.boneInverses.push(i)}}pose(){for(let t=0,e=this.bones.length;t<e;t++){let i=this.bones[t];i&&i.matrixWorld.copy(this.boneInverses[t]).invert()}for(let t=0,e=this.bones.length;t<e;t++){let i=this.bones[t];i&&(i.parent&&i.parent.isBone?(i.matrix.copy(i.parent.matrixWorld).invert(),i.matrix.multiply(i.matrixWorld)):i.matrix.copy(i.matrixWorld),i.matrix.decompose(i.position,i.quaternion,i.scale))}}update(){let t=this.bones,e=this.boneInverses,i=this.boneMatrices,s=this.boneTexture;for(let r=0,o=t.length;r<o;r++){let a=t[r]?t[r].matrixWorld:Tv;eg.multiplyMatrices(a,e[r]),eg.toArray(i,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new n(this.bones,this.boneInverses)}computeBoneTexture(){let t=Math.sqrt(this.bones.length*4);t=Math.ceil(t/4)*4,t=Math.max(t,4);let e=new Float32Array(t*t*4);e.set(this.boneMatrices);let i=new Sr(e,t,t,li,mi);return i.needsUpdate=!0,this.boneMatrices=e,this.boneTexture=i,this}getBoneByName(t){for(let e=0,i=this.bones.length;e<i;e++){let s=this.bones[e];if(s.name===t)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(t,e){this.uuid=t.uuid;for(let i=0,s=t.bones.length;i<s;i++){let r=t.bones[i],o=e[r];o===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",r),o=new Do),this.bones.push(o),this.boneInverses.push(new se().fromArray(t.boneInverses[i]))}return this.init(),this}toJSON(){let t={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};t.uuid=this.uuid;let e=this.bones,i=this.boneInverses;for(let s=0,r=e.length;s<r;s++){let o=e[s];t.bones.push(o.uuid);let a=i[s];t.boneInverses.push(a.toArray())}return t}},Uo=class extends _e{constructor(t,e,i,s=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},wo=new se,ng=new se,Yc=[],ig=new ii,Ev=new se,Ha=new Et,Wa=new si,Hi=class extends Et{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Uo(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,Ev)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new ii),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,wo),ig.copy(t.boundingBox).applyMatrix4(wo),this.boundingBox.union(ig)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new si),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,wo),Wa.copy(t.boundingSphere).applyMatrix4(wo),this.boundingSphere.union(Wa)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let i=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,o=t*r+1;for(let a=0;a<i.length;a++)i[a]=s[o+a]}raycast(t,e){let i=this.matrixWorld,s=this.count;if(Ha.geometry=this.geometry,Ha.material=this.material,Ha.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Wa.copy(this.boundingSphere),Wa.applyMatrix4(i),t.ray.intersectsSphere(Wa)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,wo),ng.multiplyMatrices(i,wo),Ha.matrixWorld=ng,Ha.raycast(t,Yc);for(let o=0,a=Yc.length;o<a;o++){let c=Yc[o];c.instanceId=r,c.object=this,e.push(c)}Yc.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new Uo(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){let i=e.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new Sr(new Float32Array(s*this.count),s,this.count,Xh,mi));let r=this.morphTexture.source.data.data,o=0;for(let l=0;l<i.length;l++)o+=i[l];let a=this.geometry.morphTargetsRelative?1:1-o,c=s*t;r[c]=a,r.set(i,c+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Md=new D,Av=new D,Cv=new jt,pi=class{constructor(t=new D(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let s=Md.subVectors(i,e).cross(Av.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let i=t.delta(Md),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(i,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||Cv.getNormalMatrix(t),s=this.coplanarPoint(Md).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},xr=new si,Rv=new K(.5,.5),Zc=new D,No=class{constructor(t=new pi,e=new pi,i=new pi,s=new pi,r=new pi,o=new pi){this.planes=[t,e,i,s,r,o]}set(t,e,i,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(i),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=Ti,i=!1){let s=this.planes,r=t.elements,o=r[0],a=r[1],c=r[2],l=r[3],h=r[4],u=r[5],f=r[6],d=r[7],g=r[8],y=r[9],m=r[10],p=r[11],_=r[12],M=r[13],v=r[14],E=r[15];if(s[0].setComponents(l-o,d-h,p-g,E-_).normalize(),s[1].setComponents(l+o,d+h,p+g,E+_).normalize(),s[2].setComponents(l+a,d+u,p+y,E+M).normalize(),s[3].setComponents(l-a,d-u,p-y,E-M).normalize(),i)s[4].setComponents(c,f,m,v).normalize(),s[5].setComponents(l-c,d-f,p-m,E-v).normalize();else if(s[4].setComponents(l-c,d-f,p-m,E-v).normalize(),e===Ti)s[5].setComponents(l+c,d+f,p+m,E+v).normalize();else if(e===Ka)s[5].setComponents(c,f,m,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),xr.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),xr.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(xr)}intersectsSprite(t){xr.center.set(0,0,0);let e=Rv.distanceTo(t.center);return xr.radius=.7071067811865476+e,xr.applyMatrix4(t.matrixWorld),this.intersectsSphere(xr)}intersectsSphere(t){let e=this.planes,i=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let s=e[i];if(Zc.x=s.normal.x>0?t.max.x:t.min.x,Zc.y=s.normal.y>0?t.max.y:t.min.y,Zc.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Zc)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var fh=class extends Gi{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new mt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},sg=new se,Pd=new br,$c=new si,Jc=new D,Fo=class extends We{constructor(t=new me,e=new fh){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){let i=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),$c.copy(i.boundingSphere),$c.applyMatrix4(s),$c.radius+=r,t.ray.intersectsSphere($c)===!1)return;sg.copy(s).invert(),Pd.copy(t.ray).applyMatrix4(sg);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=i.index,u=i.attributes.position;if(l!==null){let f=Math.max(0,o.start),d=Math.min(l.count,o.start+o.count);for(let g=f,y=d;g<y;g++){let m=l.getX(g);Jc.fromBufferAttribute(u,m),rg(Jc,m,c,s,t,e,this)}}else{let f=Math.max(0,o.start),d=Math.min(u.count,o.start+o.count);for(let g=f,y=d;g<y;g++)Jc.fromBufferAttribute(u,g),rg(Jc,g,c,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function rg(n,t,e,i,s,r,o){let a=Pd.distanceSqToPoint(n);if(a<e){let c=new D;Pd.closestPointToPoint(n,c),c.applyMatrix4(i);let l=s.ray.origin.distanceTo(c);if(l<s.near||l>s.far)return;r.push({distance:l,distanceToRay:Math.sqrt(a),point:c,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var Dn=class extends an{constructor(t,e,i,s,r,o,a,c,l){super(t,e,i,s,r,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},hl=class extends an{constructor(t,e,i=Zs,s,r,o,a=Gn,c=Gn,l,h=Eo,u=1){if(h!==Eo&&h!==Wo)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:t,height:e,depth:u};super(f,s,r,o,a,c,h,i,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Ro(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},ul=class extends an{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},fl=class n extends me{constructor(t=1,e=1,i=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:t,height:e,capSegments:i,radialSegments:s,heightSegments:r},e=Math.max(0,e),i=Math.max(1,Math.floor(i)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));let o=[],a=[],c=[],l=[],h=e/2,u=Math.PI/2*t,f=e,d=2*u+f,g=i*2+r,y=s+1,m=new D,p=new D;for(let _=0;_<=g;_++){let M=0,v=0,E=0,T=0;if(_<=i){let S=_/i,b=S*Math.PI/2;v=-h-t*Math.cos(b),E=t*Math.sin(b),T=-t*Math.cos(b),M=S*u}else if(_<=i+r){let S=(_-i)/r;v=-h+S*e,E=t,T=0,M=u+S*f}else{let S=(_-i-r)/i,b=S*Math.PI/2;v=h+t*Math.sin(b),E=t*Math.cos(b),T=t*Math.sin(b),M=u+f+S*u}let I=Math.max(0,Math.min(1,M/d)),C=0;_===0?C=.5/s:_===g&&(C=-.5/s);for(let S=0;S<=s;S++){let b=S/s,P=b*Math.PI*2,N=Math.sin(P),V=Math.cos(P);p.x=-E*V,p.y=v,p.z=E*N,a.push(p.x,p.y,p.z),m.set(-E*V,T,E*N),m.normalize(),c.push(m.x,m.y,m.z),l.push(b+C,I)}if(_>0){let S=(_-1)*y;for(let b=0;b<s;b++){let P=S+b,N=S+b+1,V=_*y+b,G=_*y+b+1;o.push(P,N,V),o.push(N,G,V)}}}this.setIndex(o),this.setAttribute("position",new Gt(a,3)),this.setAttribute("normal",new Gt(c,3)),this.setAttribute("uv",new Gt(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}},ps=class n extends me{constructor(t=1,e=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:i,thetaLength:s},e=Math.max(3,e);let r=[],o=[],a=[],c=[],l=new D,h=new K;o.push(0,0,0),a.push(0,0,1),c.push(.5,.5);for(let u=0,f=3;u<=e;u++,f+=3){let d=i+u/e*s;l.x=t*Math.cos(d),l.y=t*Math.sin(d),o.push(l.x,l.y,l.z),a.push(0,0,1),h.x=(o[f]/t+1)/2,h.y=(o[f+1]/t+1)/2,c.push(h.x,h.y)}for(let u=1;u<=e;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new Gt(o,3)),this.setAttribute("normal",new Gt(a,3)),this.setAttribute("uv",new Gt(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.segments,t.thetaStart,t.thetaLength)}},ge=class n extends me{constructor(t=1,e=1,i=1,s=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};let l=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],f=[],d=[],g=0,y=[],m=i/2,p=0;_(),o===!1&&(t>0&&M(!0),e>0&&M(!1)),this.setIndex(h),this.setAttribute("position",new Gt(u,3)),this.setAttribute("normal",new Gt(f,3)),this.setAttribute("uv",new Gt(d,2));function _(){let v=new D,E=new D,T=0,I=(e-t)/i;for(let C=0;C<=r;C++){let S=[],b=C/r,P=b*(e-t)+t;for(let N=0;N<=s;N++){let V=N/s,G=V*c+a,q=Math.sin(G),W=Math.cos(G);E.x=P*q,E.y=-b*i+m,E.z=P*W,u.push(E.x,E.y,E.z),v.set(q,I,W).normalize(),f.push(v.x,v.y,v.z),d.push(V,1-b),S.push(g++)}y.push(S)}for(let C=0;C<s;C++)for(let S=0;S<r;S++){let b=y[S][C],P=y[S+1][C],N=y[S+1][C+1],V=y[S][C+1];(t>0||S!==0)&&(h.push(b,P,V),T+=3),(e>0||S!==r-1)&&(h.push(P,N,V),T+=3)}l.addGroup(p,T,0),p+=T}function M(v){let E=g,T=new K,I=new D,C=0,S=v===!0?t:e,b=v===!0?1:-1;for(let N=1;N<=s;N++)u.push(0,m*b,0),f.push(0,b,0),d.push(.5,.5),g++;let P=g;for(let N=0;N<=s;N++){let G=N/s*c+a,q=Math.cos(G),W=Math.sin(G);I.x=S*W,I.y=m*b,I.z=S*q,u.push(I.x,I.y,I.z),f.push(0,b,0),T.x=q*.5+.5,T.y=W*.5*b+.5,d.push(T.x,T.y),g++}for(let N=0;N<s;N++){let V=E+N,G=P+N;v===!0?h.push(G,G+1,V):h.push(G+1,G,V),C+=3}l.addGroup(p,C,v===!0?1:2),p+=C}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Wn=class n extends ge{constructor(t=1,e=1,i=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,t,e,i,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(t){return new n(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},dl=class n extends me{constructor(t=[],e=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:i,detail:s};let r=[],o=[];a(s),l(i),h(),this.setAttribute("position",new Gt(r,3)),this.setAttribute("normal",new Gt(r.slice(),3)),this.setAttribute("uv",new Gt(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(_){let M=new D,v=new D,E=new D;for(let T=0;T<e.length;T+=3)d(e[T+0],M),d(e[T+1],v),d(e[T+2],E),c(M,v,E,_)}function c(_,M,v,E){let T=E+1,I=[];for(let C=0;C<=T;C++){I[C]=[];let S=_.clone().lerp(v,C/T),b=M.clone().lerp(v,C/T),P=T-C;for(let N=0;N<=P;N++)N===0&&C===T?I[C][N]=S:I[C][N]=S.clone().lerp(b,N/P)}for(let C=0;C<T;C++)for(let S=0;S<2*(T-C)-1;S++){let b=Math.floor(S/2);S%2===0?(f(I[C][b+1]),f(I[C+1][b]),f(I[C][b])):(f(I[C][b+1]),f(I[C+1][b+1]),f(I[C+1][b]))}}function l(_){let M=new D;for(let v=0;v<r.length;v+=3)M.x=r[v+0],M.y=r[v+1],M.z=r[v+2],M.normalize().multiplyScalar(_),r[v+0]=M.x,r[v+1]=M.y,r[v+2]=M.z}function h(){let _=new D;for(let M=0;M<r.length;M+=3){_.x=r[M+0],_.y=r[M+1],_.z=r[M+2];let v=m(_)/2/Math.PI+.5,E=p(_)/Math.PI+.5;o.push(v,1-E)}g(),u()}function u(){for(let _=0;_<o.length;_+=6){let M=o[_+0],v=o[_+2],E=o[_+4],T=Math.max(M,v,E),I=Math.min(M,v,E);T>.9&&I<.1&&(M<.2&&(o[_+0]+=1),v<.2&&(o[_+2]+=1),E<.2&&(o[_+4]+=1))}}function f(_){r.push(_.x,_.y,_.z)}function d(_,M){let v=_*3;M.x=t[v+0],M.y=t[v+1],M.z=t[v+2]}function g(){let _=new D,M=new D,v=new D,E=new D,T=new K,I=new K,C=new K;for(let S=0,b=0;S<r.length;S+=9,b+=6){_.set(r[S+0],r[S+1],r[S+2]),M.set(r[S+3],r[S+4],r[S+5]),v.set(r[S+6],r[S+7],r[S+8]),T.set(o[b+0],o[b+1]),I.set(o[b+2],o[b+3]),C.set(o[b+4],o[b+5]),E.copy(_).add(M).add(v).divideScalar(3);let P=m(E);y(T,b+0,_,P),y(I,b+2,M,P),y(C,b+4,v,P)}}function y(_,M,v,E){E<0&&_.x===1&&(o[M]=_.x-1),v.x===0&&v.z===0&&(o[M]=E/2/Math.PI+.5)}function m(_){return Math.atan2(_.z,-_.x)}function p(_){return Math.atan2(-_.y,Math.sqrt(_.x*_.x+_.z*_.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.vertices,t.indices,t.radius,t.details)}};var oi=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(t,e){let i=this.getUtoTmapping(t);return this.getPoint(i,e)}getPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return e}getSpacedPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPointAt(i/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],i,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)i=this.getPoint(o/t),r+=i.distanceTo(s),e.push(r),s=i;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let i=this.getLengths(),s=0,r=i.length,o;e?o=e:o=t*i[r-1];let a=0,c=r-1,l;for(;a<=c;)if(s=Math.floor(a+(c-a)/2),l=i[s]-o,l<0)a=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,i[s]===o)return s/(r-1);let h=i[s],f=i[s+1]-h,d=(o-h)/f;return(s+d)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),c=e||(o.isVector2?new K:new D);return c.copy(a).sub(o).normalize(),c}getTangentAt(t,e){let i=this.getUtoTmapping(t);return this.getTangent(i,e)}computeFrenetFrames(t,e=!1){let i=new D,s=[],r=[],o=[],a=new D,c=new se;for(let d=0;d<=t;d++){let g=d/t;s[d]=this.getTangentAt(g,new D)}r[0]=new D,o[0]=new D;let l=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),f=Math.abs(s[0].z);h<=l&&(l=h,i.set(1,0,0)),u<=l&&(l=u,i.set(0,1,0)),f<=l&&i.set(0,0,1),a.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let d=1;d<=t;d++){if(r[d]=r[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(s[d-1],s[d]),a.length()>Number.EPSILON){a.normalize();let g=Math.acos(ne(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(c.makeRotationAxis(a,g))}o[d].crossVectors(s[d],r[d])}if(e===!0){let d=Math.acos(ne(r[0].dot(r[t]),-1,1));d/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(d=-d);for(let g=1;g<=t;g++)r[g].applyMatrix4(c.makeRotationAxis(s[g],d*g)),o[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},zo=class extends oi{constructor(t=0,e=0,i=1,s=1,r=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(t,e=new K){let i=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+t*r,c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),f=c-this.aX,d=l-this.aY;c=f*h-d*u+this.aX,l=f*u+d*h+this.aY}return i.set(c,l)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},dh=class extends zo{constructor(t,e,i,s,r,o){super(t,e,i,i,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function op(){let n=0,t=0,e=0,i=0;function s(r,o,a,c){n=r,t=a,e=-3*r+3*o-2*a-c,i=2*r-2*o+a+c}return{initCatmullRom:function(r,o,a,c,l){s(o,a,l*(a-r),l*(c-o))},initNonuniformCatmullRom:function(r,o,a,c,l,h,u){let f=(o-r)/l-(a-r)/(l+h)+(a-o)/h,d=(a-o)/h-(c-o)/(h+u)+(c-a)/u;f*=h,d*=h,s(o,a,f,d)},calc:function(r){let o=r*r,a=o*r;return n+t*r+e*o+i*a}}}var Qc=new D,bd=new op,Sd=new op,wd=new op,ph=class extends oi{constructor(t=[],e=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=i,this.tension=s}getPoint(t,e=new D){let i=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:c===0&&a===r-1&&(a=r-2,c=1);let l,h;this.closed||a>0?l=s[(a-1)%r]:(Qc.subVectors(s[0],s[1]).add(s[0]),l=Qc);let u=s[a%r],f=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(Qc.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Qc),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,g=Math.pow(l.distanceToSquared(u),d),y=Math.pow(u.distanceToSquared(f),d),m=Math.pow(f.distanceToSquared(h),d);y<1e-4&&(y=1),g<1e-4&&(g=y),m<1e-4&&(m=y),bd.initNonuniformCatmullRom(l.x,u.x,f.x,h.x,g,y,m),Sd.initNonuniformCatmullRom(l.y,u.y,f.y,h.y,g,y,m),wd.initNonuniformCatmullRom(l.z,u.z,f.z,h.z,g,y,m)}else this.curveType==="catmullrom"&&(bd.initCatmullRom(l.x,u.x,f.x,h.x,this.tension),Sd.initCatmullRom(l.y,u.y,f.y,h.y,this.tension),wd.initCatmullRom(l.z,u.z,f.z,h.z,this.tension));return i.set(bd.calc(c),Sd.calc(c),wd.calc(c)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(new D().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function og(n,t,e,i,s){let r=(i-t)*.5,o=(s-e)*.5,a=n*n,c=n*a;return(2*e-2*i+r+o)*c+(-3*e+3*i-2*r-o)*a+r*n+e}function Iv(n,t){let e=1-n;return e*e*t}function Pv(n,t){return 2*(1-n)*n*t}function Lv(n,t){return n*n*t}function Za(n,t,e,i){return Iv(n,t)+Pv(n,e)+Lv(n,i)}function Dv(n,t){let e=1-n;return e*e*e*t}function Uv(n,t){let e=1-n;return 3*e*e*n*t}function Nv(n,t){return 3*(1-n)*n*n*t}function Fv(n,t){return n*n*n*t}function $a(n,t,e,i,s){return Dv(n,t)+Uv(n,e)+Nv(n,i)+Fv(n,s)}var pl=class extends oi{constructor(t=new K,e=new K,i=new K,s=new K){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new K){let i=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set($a(t,s.x,r.x,o.x,a.x),$a(t,s.y,r.y,o.y,a.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},mh=class extends oi{constructor(t=new D,e=new D,i=new D,s=new D){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new D){let i=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set($a(t,s.x,r.x,o.x,a.x),$a(t,s.y,r.y,o.y,a.y),$a(t,s.z,r.z,o.z,a.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},ml=class extends oi{constructor(t=new K,e=new K){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new K){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new K){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},gh=class extends oi{constructor(t=new D,e=new D){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new D){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new D){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},gl=class extends oi{constructor(t=new K,e=new K,i=new K){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new K){let i=e,s=this.v0,r=this.v1,o=this.v2;return i.set(Za(t,s.x,r.x,o.x),Za(t,s.y,r.y,o.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},xh=class extends oi{constructor(t=new D,e=new D,i=new D){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new D){let i=e,s=this.v0,r=this.v1,o=this.v2;return i.set(Za(t,s.x,r.x,o.x),Za(t,s.y,r.y,o.y),Za(t,s.z,r.z,o.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},xl=class extends oi{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new K){let i=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,c=s[o===0?o:o-1],l=s[o],h=s[o>s.length-2?s.length-1:o+1],u=s[o>s.length-3?s.length-1:o+2];return i.set(og(a,c.x,l.x,h.x,u.x),og(a,c.y,l.y,h.y,u.y)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(new K().fromArray(s))}return this}},Ld=Object.freeze({__proto__:null,ArcCurve:dh,CatmullRomCurve3:ph,CubicBezierCurve:pl,CubicBezierCurve3:mh,EllipseCurve:zo,LineCurve:ml,LineCurve3:gh,QuadraticBezierCurve:gl,QuadraticBezierCurve3:xh,SplineCurve:xl}),yh=class extends oi{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let i=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Ld[i](e,t))}return this}getPoint(t,e){let i=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=i){let o=s[r]-i,a=this.curves[r],c=a.getLength(),l=c===0?0:1-o/c;return a.getPointAt(l,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let i=0,s=this.curves.length;i<s;i++)e+=this.curves[i].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],i;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,c=o.getPoints(a);for(let l=0;l<c.length;l++){let h=c[l];i&&i.equals(h)||(e.push(h),i=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,i=this.curves.length;e<i;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let s=t.curves[e];this.curves.push(new Ld[s.type]().fromJSON(s))}return this}},Bo=class extends yh{constructor(t){super(),this.type="Path",this.currentPoint=new K,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,i=t.length;e<i;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let i=new ml(this.currentPoint.clone(),new K(t,e));return this.curves.push(i),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,i,s){let r=new gl(this.currentPoint.clone(),new K(t,e),new K(i,s));return this.curves.push(r),this.currentPoint.set(i,s),this}bezierCurveTo(t,e,i,s,r,o){let a=new pl(this.currentPoint.clone(),new K(t,e),new K(i,s),new K(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),i=new xl(e);return this.curves.push(i),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,i,s,r,o){let a=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(t+a,e+c,i,s,r,o),this}absarc(t,e,i,s,r,o){return this.absellipse(t,e,i,i,s,r,o),this}ellipse(t,e,i,s,r,o,a,c){let l=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+l,e+h,i,s,r,o,a,c),this}absellipse(t,e,i,s,r,o,a,c){let l=new zo(t,e,i,s,r,o,a,c);if(this.curves.length>0){let u=l.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(l);let h=l.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},Vn=class extends Bo{constructor(t){super(t),this.uuid=Ai(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let i=0,s=this.holes.length;i<s;i++)e[i]=this.holes[i].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,i=this.holes.length;e<i;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let s=t.holes[e];this.holes.push(new Bo().fromJSON(s))}return this}};function zv(n,t,e=2){let i=t&&t.length,s=i?t[0]*e:n.length,r=ox(n,0,s,e,!0),o=[];if(!r||r.next===r.prev)return o;let a,c,l;if(i&&(r=Gv(n,t,r,e)),n.length>80*e){a=1/0,c=1/0;let h=-1/0,u=-1/0;for(let f=e;f<s;f+=e){let d=n[f],g=n[f+1];d<a&&(a=d),g<c&&(c=g),d>h&&(h=d),g>u&&(u=g)}l=Math.max(h-a,u-c),l=l!==0?32767/l:0}return yl(r,o,e,a,c,l,0),o}function ox(n,t,e,i,s){let r;if(s===jv(n,t,e,i)>0)for(let o=t;o<e;o+=i)r=ag(o/i|0,n[o],n[o+1],r);else for(let o=e-i;o>=t;o-=i)r=ag(o/i|0,n[o],n[o+1],r);return r&&Oo(r,r.next)&&(vl(r),r=r.next),r}function wr(n,t){if(!n)return n;t||(t=n);let e=n,i;do if(i=!1,!e.steiner&&(Oo(e,e.next)||$e(e.prev,e,e.next)===0)){if(vl(e),e=t=e.prev,e===e.next)break;i=!0}else e=e.next;while(i||e!==t);return t}function yl(n,t,e,i,s,r,o){if(!n)return;!o&&r&&Yv(n,i,s,r);let a=n;for(;n.prev!==n.next;){let c=n.prev,l=n.next;if(r?Ov(n,i,s,r):Bv(n)){t.push(c.i,n.i,l.i),vl(n),n=l.next,a=l.next;continue}if(n=l,n===a){o?o===1?(n=kv(wr(n),t),yl(n,t,e,i,s,r,2)):o===2&&Vv(n,t,e,i,s,r):yl(wr(n),t,e,i,s,r,1);break}}}function Bv(n){let t=n.prev,e=n,i=n.next;if($e(t,e,i)>=0)return!1;let s=t.x,r=e.x,o=i.x,a=t.y,c=e.y,l=i.y,h=Math.min(s,r,o),u=Math.min(a,c,l),f=Math.max(s,r,o),d=Math.max(a,c,l),g=i.next;for(;g!==t;){if(g.x>=h&&g.x<=f&&g.y>=u&&g.y<=d&&Xa(s,a,r,c,o,l,g.x,g.y)&&$e(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function Ov(n,t,e,i){let s=n.prev,r=n,o=n.next;if($e(s,r,o)>=0)return!1;let a=s.x,c=r.x,l=o.x,h=s.y,u=r.y,f=o.y,d=Math.min(a,c,l),g=Math.min(h,u,f),y=Math.max(a,c,l),m=Math.max(h,u,f),p=Dd(d,g,t,e,i),_=Dd(y,m,t,e,i),M=n.prevZ,v=n.nextZ;for(;M&&M.z>=p&&v&&v.z<=_;){if(M.x>=d&&M.x<=y&&M.y>=g&&M.y<=m&&M!==s&&M!==o&&Xa(a,h,c,u,l,f,M.x,M.y)&&$e(M.prev,M,M.next)>=0||(M=M.prevZ,v.x>=d&&v.x<=y&&v.y>=g&&v.y<=m&&v!==s&&v!==o&&Xa(a,h,c,u,l,f,v.x,v.y)&&$e(v.prev,v,v.next)>=0))return!1;v=v.nextZ}for(;M&&M.z>=p;){if(M.x>=d&&M.x<=y&&M.y>=g&&M.y<=m&&M!==s&&M!==o&&Xa(a,h,c,u,l,f,M.x,M.y)&&$e(M.prev,M,M.next)>=0)return!1;M=M.prevZ}for(;v&&v.z<=_;){if(v.x>=d&&v.x<=y&&v.y>=g&&v.y<=m&&v!==s&&v!==o&&Xa(a,h,c,u,l,f,v.x,v.y)&&$e(v.prev,v,v.next)>=0)return!1;v=v.nextZ}return!0}function kv(n,t){let e=n;do{let i=e.prev,s=e.next.next;!Oo(i,s)&&lx(i,e,e.next,s)&&_l(i,s)&&_l(s,i)&&(t.push(i.i,e.i,s.i),vl(e),vl(e.next),e=n=s),e=e.next}while(e!==n);return wr(e)}function Vv(n,t,e,i,s,r){let o=n;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&Jv(o,a)){let c=cx(o,a);o=wr(o,o.next),c=wr(c,c.next),yl(o,t,e,i,s,r,0),yl(c,t,e,i,s,r,0);return}a=a.next}o=o.next}while(o!==n)}function Gv(n,t,e,i){let s=[];for(let r=0,o=t.length;r<o;r++){let a=t[r]*i,c=r<o-1?t[r+1]*i:n.length,l=ox(n,a,c,i,!1);l===l.next&&(l.steiner=!0),s.push($v(l))}s.sort(Hv);for(let r=0;r<s.length;r++)e=Wv(s[r],e);return e}function Hv(n,t){let e=n.x-t.x;if(e===0&&(e=n.y-t.y,e===0)){let i=(n.next.y-n.y)/(n.next.x-n.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=i-s}return e}function Wv(n,t){let e=Xv(n,t);if(!e)return t;let i=cx(e,n);return wr(i,i.next),wr(e,e.next)}function Xv(n,t){let e=t,i=n.x,s=n.y,r=-1/0,o;if(Oo(n,e))return e;do{if(Oo(n,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let u=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(u<=i&&u>r&&(r=u,o=e.x<e.next.x?e:e.next,u===i))return o}e=e.next}while(e!==t);if(!o)return null;let a=o,c=o.x,l=o.y,h=1/0;e=o;do{if(i>=e.x&&e.x>=c&&i!==e.x&&ax(s<l?i:r,s,c,l,s<l?r:i,s,e.x,e.y)){let u=Math.abs(s-e.y)/(i-e.x);_l(e,n)&&(u<h||u===h&&(e.x>o.x||e.x===o.x&&qv(o,e)))&&(o=e,h=u)}e=e.next}while(e!==a);return o}function qv(n,t){return $e(n.prev,n,t.prev)<0&&$e(t.next,n,n.next)<0}function Yv(n,t,e,i){let s=n;do s.z===0&&(s.z=Dd(s.x,s.y,t,e,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==n);s.prevZ.nextZ=null,s.prevZ=null,Zv(s)}function Zv(n){let t,e=1;do{let i=n,s;n=null;let r=null;for(t=0;i;){t++;let o=i,a=0;for(let l=0;l<e&&(a++,o=o.nextZ,!!o);l++);let c=e;for(;a>0||c>0&&o;)a!==0&&(c===0||!o||i.z<=o.z)?(s=i,i=i.nextZ,a--):(s=o,o=o.nextZ,c--),r?r.nextZ=s:n=s,s.prevZ=r,r=s;i=o}r.nextZ=null,e*=2}while(t>1);return n}function Dd(n,t,e,i,s){return n=(n-e)*s|0,t=(t-i)*s|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,n|t<<1}function $v(n){let t=n,e=n;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==n);return e}function ax(n,t,e,i,s,r,o,a){return(s-o)*(t-a)>=(n-o)*(r-a)&&(n-o)*(i-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(s-o)*(i-a)}function Xa(n,t,e,i,s,r,o,a){return!(n===o&&t===a)&&ax(n,t,e,i,s,r,o,a)}function Jv(n,t){return n.next.i!==t.i&&n.prev.i!==t.i&&!Qv(n,t)&&(_l(n,t)&&_l(t,n)&&Kv(n,t)&&($e(n.prev,n,t.prev)||$e(n,t.prev,t))||Oo(n,t)&&$e(n.prev,n,n.next)>0&&$e(t.prev,t,t.next)>0)}function $e(n,t,e){return(t.y-n.y)*(e.x-t.x)-(t.x-n.x)*(e.y-t.y)}function Oo(n,t){return n.x===t.x&&n.y===t.y}function lx(n,t,e,i){let s=jc($e(n,t,e)),r=jc($e(n,t,i)),o=jc($e(e,i,n)),a=jc($e(e,i,t));return!!(s!==r&&o!==a||s===0&&Kc(n,e,t)||r===0&&Kc(n,i,t)||o===0&&Kc(e,n,i)||a===0&&Kc(e,t,i))}function Kc(n,t,e){return t.x<=Math.max(n.x,e.x)&&t.x>=Math.min(n.x,e.x)&&t.y<=Math.max(n.y,e.y)&&t.y>=Math.min(n.y,e.y)}function jc(n){return n>0?1:n<0?-1:0}function Qv(n,t){let e=n;do{if(e.i!==n.i&&e.next.i!==n.i&&e.i!==t.i&&e.next.i!==t.i&&lx(e,e.next,n,t))return!0;e=e.next}while(e!==n);return!1}function _l(n,t){return $e(n.prev,n,n.next)<0?$e(n,t,n.next)>=0&&$e(n,n.prev,t)>=0:$e(n,t,n.prev)<0||$e(n,n.next,t)<0}function Kv(n,t){let e=n,i=!1,s=(n.x+t.x)/2,r=(n.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(i=!i),e=e.next;while(e!==n);return i}function cx(n,t){let e=Ud(n.i,n.x,n.y),i=Ud(t.i,t.x,t.y),s=n.next,r=t.prev;return n.next=t,t.prev=n,e.next=s,s.prev=e,i.next=e,e.prev=i,r.next=i,i.prev=r,i}function ag(n,t,e,i){let s=Ud(n,t,e);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function vl(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function Ud(n,t,e){return{i:n,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function jv(n,t,e,i){let s=0;for(let r=t,o=e-i;r<e;r+=i)s+=(n[o]-n[r])*(n[r+1]+n[o+1]),o=r;return s}var Nd=class{static triangulate(t,e,i=2){return zv(t,e,i)}},Ei=class n{static area(t){let e=t.length,i=0;for(let s=e-1,r=0;r<e;s=r++)i+=t[s].x*t[r].y-t[r].x*t[s].y;return i*.5}static isClockWise(t){return n.area(t)<0}static triangulateShape(t,e){let i=[],s=[],r=[];lg(t),cg(i,t);let o=t.length;e.forEach(lg);for(let c=0;c<e.length;c++)s.push(o),o+=e[c].length,cg(i,e[c]);let a=Nd.triangulate(i,s);for(let c=0;c<a.length;c+=3)r.push(a.slice(c,c+3));return r}};function lg(n){let t=n.length;t>2&&n[t-1].equals(n[0])&&n.pop()}function cg(n,t){for(let e=0;e<t.length;e++)n.push(t[e].x),n.push(t[e].y)}var Ml=class n extends me{constructor(t=new Vn([new K(.5,.5),new K(-.5,.5),new K(-.5,-.5),new K(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let i=this,s=[],r=[];for(let a=0,c=t.length;a<c;a++){let l=t[a];o(l)}this.setAttribute("position",new Gt(s,3)),this.setAttribute("uv",new Gt(r,2)),this.computeVertexNormals();function o(a){let c=[],l=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,u=e.depth!==void 0?e.depth:1,f=e.bevelEnabled!==void 0?e.bevelEnabled:!0,d=e.bevelThickness!==void 0?e.bevelThickness:.2,g=e.bevelSize!==void 0?e.bevelSize:d-.1,y=e.bevelOffset!==void 0?e.bevelOffset:0,m=e.bevelSegments!==void 0?e.bevelSegments:3,p=e.extrudePath,_=e.UVGenerator!==void 0?e.UVGenerator:tM,M,v=!1,E,T,I,C;p&&(M=p.getSpacedPoints(h),v=!0,f=!1,E=p.computeFrenetFrames(h,!1),T=new D,I=new D,C=new D),f||(m=0,d=0,g=0,y=0);let S=a.extractPoints(l),b=S.shape,P=S.holes;if(!Ei.isClockWise(b)){b=b.reverse();for(let st=0,tt=P.length;st<tt;st++){let Q=P[st];Ei.isClockWise(Q)&&(P[st]=Q.reverse())}}function V(st){let Q=10000000000000001e-36,J=st[0];for(let dt=1;dt<=st.length;dt++){let ot=dt%st.length,pt=st[ot],Qt=pt.x-J.x,Jt=pt.y-J.y,R=Qt*Qt+Jt*Jt,w=Math.max(Math.abs(pt.x),Math.abs(pt.y),Math.abs(J.x),Math.abs(J.y)),k=Q*w*w;if(R<=k){st.splice(ot,1),dt--;continue}J=pt}}V(b),P.forEach(V);let G=P.length,q=b;for(let st=0;st<G;st++){let tt=P[st];b=b.concat(tt)}function W(st,tt,Q){return tt||console.error("THREE.ExtrudeGeometry: vec does not exist"),st.clone().addScaledVector(tt,Q)}let nt=b.length;function O(st,tt,Q){let J,dt,ot,pt=st.x-tt.x,Qt=st.y-tt.y,Jt=Q.x-st.x,R=Q.y-st.y,w=pt*pt+Qt*Qt,k=pt*R-Qt*Jt;if(Math.abs(k)>Number.EPSILON){let Y=Math.sqrt(w),it=Math.sqrt(Jt*Jt+R*R),Z=tt.x-Qt/Y,Dt=tt.y+pt/Y,ft=Q.x-R/it,It=Q.y+Jt/it,Pt=((ft-Z)*R-(It-Dt)*Jt)/(pt*R-Qt*Jt);J=Z+pt*Pt-st.x,dt=Dt+Qt*Pt-st.y;let at=J*J+dt*dt;if(at<=2)return new K(J,dt);ot=Math.sqrt(at/2)}else{let Y=!1;pt>Number.EPSILON?Jt>Number.EPSILON&&(Y=!0):pt<-Number.EPSILON?Jt<-Number.EPSILON&&(Y=!0):Math.sign(Qt)===Math.sign(R)&&(Y=!0),Y?(J=-Qt,dt=pt,ot=Math.sqrt(w)):(J=pt,dt=Qt,ot=Math.sqrt(w/2))}return new K(J/ot,dt/ot)}let ut=[];for(let st=0,tt=q.length,Q=tt-1,J=st+1;st<tt;st++,Q++,J++)Q===tt&&(Q=0),J===tt&&(J=0),ut[st]=O(q[st],q[Q],q[J]);let xt=[],_t,Nt=ut.concat();for(let st=0,tt=G;st<tt;st++){let Q=P[st];_t=[];for(let J=0,dt=Q.length,ot=dt-1,pt=J+1;J<dt;J++,ot++,pt++)ot===dt&&(ot=0),pt===dt&&(pt=0),_t[J]=O(Q[J],Q[ot],Q[pt]);xt.push(_t),Nt=Nt.concat(_t)}let te;if(m===0)te=Ei.triangulateShape(q,P);else{let st=[],tt=[];for(let Q=0;Q<m;Q++){let J=Q/m,dt=d*Math.cos(J*Math.PI/2),ot=g*Math.sin(J*Math.PI/2)+y;for(let pt=0,Qt=q.length;pt<Qt;pt++){let Jt=W(q[pt],ut[pt],ot);zt(Jt.x,Jt.y,-dt),J===0&&st.push(Jt)}for(let pt=0,Qt=G;pt<Qt;pt++){let Jt=P[pt];_t=xt[pt];let R=[];for(let w=0,k=Jt.length;w<k;w++){let Y=W(Jt[w],_t[w],ot);zt(Y.x,Y.y,-dt),J===0&&R.push(Y)}J===0&&tt.push(R)}}te=Ei.triangulateShape(st,tt)}let Se=te.length,he=g+y;for(let st=0;st<nt;st++){let tt=f?W(b[st],Nt[st],he):b[st];v?(I.copy(E.normals[0]).multiplyScalar(tt.x),T.copy(E.binormals[0]).multiplyScalar(tt.y),C.copy(M[0]).add(I).add(T),zt(C.x,C.y,C.z)):zt(tt.x,tt.y,0)}for(let st=1;st<=h;st++)for(let tt=0;tt<nt;tt++){let Q=f?W(b[tt],Nt[tt],he):b[tt];v?(I.copy(E.normals[st]).multiplyScalar(Q.x),T.copy(E.binormals[st]).multiplyScalar(Q.y),C.copy(M[st]).add(I).add(T),zt(C.x,C.y,C.z)):zt(Q.x,Q.y,u/h*st)}for(let st=m-1;st>=0;st--){let tt=st/m,Q=d*Math.cos(tt*Math.PI/2),J=g*Math.sin(tt*Math.PI/2)+y;for(let dt=0,ot=q.length;dt<ot;dt++){let pt=W(q[dt],ut[dt],J);zt(pt.x,pt.y,u+Q)}for(let dt=0,ot=P.length;dt<ot;dt++){let pt=P[dt];_t=xt[dt];for(let Qt=0,Jt=pt.length;Qt<Jt;Qt++){let R=W(pt[Qt],_t[Qt],J);v?zt(R.x,R.y+M[h-1].y,M[h-1].x+Q):zt(R.x,R.y,u+Q)}}}$(),rt();function $(){let st=s.length/3;if(f){let tt=0,Q=nt*tt;for(let J=0;J<Se;J++){let dt=te[J];Rt(dt[2]+Q,dt[1]+Q,dt[0]+Q)}tt=h+m*2,Q=nt*tt;for(let J=0;J<Se;J++){let dt=te[J];Rt(dt[0]+Q,dt[1]+Q,dt[2]+Q)}}else{for(let tt=0;tt<Se;tt++){let Q=te[tt];Rt(Q[2],Q[1],Q[0])}for(let tt=0;tt<Se;tt++){let Q=te[tt];Rt(Q[0]+nt*h,Q[1]+nt*h,Q[2]+nt*h)}}i.addGroup(st,s.length/3-st,0)}function rt(){let st=s.length/3,tt=0;wt(q,tt),tt+=q.length;for(let Q=0,J=P.length;Q<J;Q++){let dt=P[Q];wt(dt,tt),tt+=dt.length}i.addGroup(st,s.length/3-st,1)}function wt(st,tt){let Q=st.length;for(;--Q>=0;){let J=Q,dt=Q-1;dt<0&&(dt=st.length-1);for(let ot=0,pt=h+m*2;ot<pt;ot++){let Qt=nt*ot,Jt=nt*(ot+1),R=tt+J+Qt,w=tt+dt+Qt,k=tt+dt+Jt,Y=tt+J+Jt;oe(R,w,k,Y)}}}function zt(st,tt,Q){c.push(st),c.push(tt),c.push(Q)}function Rt(st,tt,Q){Fe(st),Fe(tt),Fe(Q);let J=s.length/3,dt=_.generateTopUV(i,s,J-3,J-2,J-1);L(dt[0]),L(dt[1]),L(dt[2])}function oe(st,tt,Q,J){Fe(st),Fe(tt),Fe(J),Fe(tt),Fe(Q),Fe(J);let dt=s.length/3,ot=_.generateSideWallUV(i,s,dt-6,dt-3,dt-2,dt-1);L(ot[0]),L(ot[1]),L(ot[3]),L(ot[1]),L(ot[2]),L(ot[3])}function Fe(st){s.push(c[st*3+0]),s.push(c[st*3+1]),s.push(c[st*3+2])}function L(st){r.push(st.x),r.push(st.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,i=this.parameters.options;return eM(e,i,t)}static fromJSON(t,e){let i=[];for(let r=0,o=t.shapes.length;r<o;r++){let a=e[t.shapes[r]];i.push(a)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new Ld[s.type]().fromJSON(s)),new n(i,t.options)}},tM={generateTopUV:function(n,t,e,i,s){let r=t[e*3],o=t[e*3+1],a=t[i*3],c=t[i*3+1],l=t[s*3],h=t[s*3+1];return[new K(r,o),new K(a,c),new K(l,h)]},generateSideWallUV:function(n,t,e,i,s,r){let o=t[e*3],a=t[e*3+1],c=t[e*3+2],l=t[i*3],h=t[i*3+1],u=t[i*3+2],f=t[s*3],d=t[s*3+1],g=t[s*3+2],y=t[r*3],m=t[r*3+1],p=t[r*3+2];return Math.abs(a-h)<Math.abs(o-l)?[new K(o,1-c),new K(l,1-u),new K(f,1-g),new K(y,1-p)]:[new K(a,1-c),new K(h,1-u),new K(d,1-g),new K(m,1-p)]}};function eM(n,t,e){if(e.shapes=[],Array.isArray(n))for(let i=0,s=n.length;i<s;i++){let r=n[i];e.shapes.push(r.uuid)}else e.shapes.push(n.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var ms=class n extends dl{constructor(t=1,e=0){let i=(1+Math.sqrt(5))/2,s=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new n(t.radius,t.detail)}},bl=class n extends me{constructor(t=[new K(0,-.5),new K(.5,0),new K(0,.5)],e=12,i=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:i,phiLength:s},e=Math.floor(e),s=ne(s,0,Math.PI*2);let r=[],o=[],a=[],c=[],l=[],h=1/e,u=new D,f=new K,d=new D,g=new D,y=new D,m=0,p=0;for(let _=0;_<=t.length-1;_++)switch(_){case 0:m=t[_+1].x-t[_].x,p=t[_+1].y-t[_].y,d.x=p*1,d.y=-m,d.z=p*0,y.copy(d),d.normalize(),c.push(d.x,d.y,d.z);break;case t.length-1:c.push(y.x,y.y,y.z);break;default:m=t[_+1].x-t[_].x,p=t[_+1].y-t[_].y,d.x=p*1,d.y=-m,d.z=p*0,g.copy(d),d.x+=y.x,d.y+=y.y,d.z+=y.z,d.normalize(),c.push(d.x,d.y,d.z),y.copy(g)}for(let _=0;_<=e;_++){let M=i+_*h*s,v=Math.sin(M),E=Math.cos(M);for(let T=0;T<=t.length-1;T++){u.x=t[T].x*v,u.y=t[T].y,u.z=t[T].x*E,o.push(u.x,u.y,u.z),f.x=_/e,f.y=T/(t.length-1),a.push(f.x,f.y);let I=c[3*T+0]*v,C=c[3*T+1],S=c[3*T+0]*E;l.push(I,C,S)}}for(let _=0;_<e;_++)for(let M=0;M<t.length-1;M++){let v=M+_*t.length,E=v,T=v+t.length,I=v+t.length+1,C=v+1;r.push(E,T,C),r.push(I,C,T)}this.setIndex(r),this.setAttribute("position",new Gt(o,3)),this.setAttribute("uv",new Gt(a,2)),this.setAttribute("normal",new Gt(l,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.points,t.segments,t.phiStart,t.phiLength)}},Sl=class n extends dl{constructor(t=1,e=0){let i=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(i,s,t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new n(t.radius,t.detail)}},Un=class n extends me{constructor(t=1,e=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(i),c=Math.floor(s),l=a+1,h=c+1,u=t/a,f=e/c,d=[],g=[],y=[],m=[];for(let p=0;p<h;p++){let _=p*f-o;for(let M=0;M<l;M++){let v=M*u-r;g.push(v,-_,0),y.push(0,0,1),m.push(M/a),m.push(1-p/c)}}for(let p=0;p<c;p++)for(let _=0;_<a;_++){let M=_+l*p,v=_+l*(p+1),E=_+1+l*(p+1),T=_+1+l*p;d.push(M,v,T),d.push(v,E,T)}this.setIndex(d),this.setAttribute("position",new Gt(g,3)),this.setAttribute("normal",new Gt(y,3)),this.setAttribute("uv",new Gt(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.widthSegments,t.heightSegments)}},Wi=class n extends me{constructor(t=.5,e=1,i=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:i,phiSegments:s,thetaStart:r,thetaLength:o},i=Math.max(3,i),s=Math.max(1,s);let a=[],c=[],l=[],h=[],u=t,f=(e-t)/s,d=new D,g=new K;for(let y=0;y<=s;y++){for(let m=0;m<=i;m++){let p=r+m/i*o;d.x=u*Math.cos(p),d.y=u*Math.sin(p),c.push(d.x,d.y,d.z),l.push(0,0,1),g.x=(d.x/e+1)/2,g.y=(d.y/e+1)/2,h.push(g.x,g.y)}u+=f}for(let y=0;y<s;y++){let m=y*(i+1);for(let p=0;p<i;p++){let _=p+m,M=_,v=_+i+1,E=_+i+2,T=_+1;a.push(M,v,T),a.push(v,E,T)}}this.setIndex(a),this.setAttribute("position",new Gt(c,3)),this.setAttribute("normal",new Gt(l,3)),this.setAttribute("uv",new Gt(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}},gs=class n extends me{constructor(t=new Vn([new K(0,.5),new K(-.5,-.5),new K(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};let i=[],s=[],r=[],o=[],a=0,c=0;if(Array.isArray(t)===!1)l(t);else for(let h=0;h<t.length;h++)l(t[h]),this.addGroup(a,c,h),a+=c,c=0;this.setIndex(i),this.setAttribute("position",new Gt(s,3)),this.setAttribute("normal",new Gt(r,3)),this.setAttribute("uv",new Gt(o,2));function l(h){let u=s.length/3,f=h.extractPoints(e),d=f.shape,g=f.holes;Ei.isClockWise(d)===!1&&(d=d.reverse());for(let m=0,p=g.length;m<p;m++){let _=g[m];Ei.isClockWise(_)===!0&&(g[m]=_.reverse())}let y=Ei.triangulateShape(d,g);for(let m=0,p=g.length;m<p;m++){let _=g[m];d=d.concat(_)}for(let m=0,p=d.length;m<p;m++){let _=d[m];s.push(_.x,_.y,0),r.push(0,0,1),o.push(_.x,_.y)}for(let m=0,p=y.length;m<p;m++){let _=y[m],M=_[0]+u,v=_[1]+u,E=_[2]+u;i.push(M,v,E),c+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes;return nM(e,t)}static fromJSON(t,e){let i=[];for(let s=0,r=t.shapes.length;s<r;s++){let o=e[t.shapes[s]];i.push(o)}return new n(i,t.curveSegments)}};function nM(n,t){if(t.shapes=[],Array.isArray(n))for(let e=0,i=n.length;e<i;e++){let s=n[e];t.shapes.push(s.uuid)}else t.shapes.push(n.uuid);return t}var le=class n extends me{constructor(t=1,e=32,i=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));let c=Math.min(o+a,Math.PI),l=0,h=[],u=new D,f=new D,d=[],g=[],y=[],m=[];for(let p=0;p<=i;p++){let _=[],M=p/i,v=0;p===0&&o===0?v=.5/e:p===i&&c===Math.PI&&(v=-.5/e);for(let E=0;E<=e;E++){let T=E/e;u.x=-t*Math.cos(s+T*r)*Math.sin(o+M*a),u.y=t*Math.cos(o+M*a),u.z=t*Math.sin(s+T*r)*Math.sin(o+M*a),g.push(u.x,u.y,u.z),f.copy(u).normalize(),y.push(f.x,f.y,f.z),m.push(T+v,1-M),_.push(l++)}h.push(_)}for(let p=0;p<i;p++)for(let _=0;_<e;_++){let M=h[p][_+1],v=h[p][_],E=h[p+1][_],T=h[p+1][_+1];(p!==0||o>0)&&d.push(M,v,T),(p!==i-1||c<Math.PI)&&d.push(v,E,T)}this.setIndex(d),this.setAttribute("position",new Gt(g,3)),this.setAttribute("normal",new Gt(y,3)),this.setAttribute("uv",new Gt(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var Le=class n extends me{constructor(t=1,e=.4,i=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:i,tubularSegments:s,arc:r},i=Math.floor(i),s=Math.floor(s);let o=[],a=[],c=[],l=[],h=new D,u=new D,f=new D;for(let d=0;d<=i;d++)for(let g=0;g<=s;g++){let y=g/s*r,m=d/i*Math.PI*2;u.x=(t+e*Math.cos(m))*Math.cos(y),u.y=(t+e*Math.cos(m))*Math.sin(y),u.z=e*Math.sin(m),a.push(u.x,u.y,u.z),h.x=t*Math.cos(y),h.y=t*Math.sin(y),f.subVectors(u,h).normalize(),c.push(f.x,f.y,f.z),l.push(g/s),l.push(d/i)}for(let d=1;d<=i;d++)for(let g=1;g<=s;g++){let y=(s+1)*d+g-1,m=(s+1)*(d-1)+g-1,p=(s+1)*(d-1)+g,_=(s+1)*d+g;o.push(y,m,_),o.push(m,p,_)}this.setIndex(o),this.setAttribute("position",new Gt(a,3)),this.setAttribute("normal",new Gt(c,3)),this.setAttribute("uv",new Gt(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}};var Yt=class extends Gi{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new mt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new mt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=jd,this.normalScale=new K(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ri,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},wl=class extends Yt{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new K(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return ne(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new mt(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new mt(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new mt(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessRange=[...t.iridescenceThicknessRange],this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}};var _h=class extends Gi{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Xg,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},vh=class extends Gi{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function th(n,t){return!n||n.constructor===t?n:typeof t.BYTES_PER_ELEMENT=="number"?new t(n):Array.prototype.slice.call(n)}function iM(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}var Tr=class{constructor(t,e,i,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,s=e[i],r=e[i-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=i+2;;){if(s===void 0){if(t<r)break i;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(r=s,s=e[++i],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(i=2,r=a);for(let c=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===c)break;if(s=r,r=e[--i-1],t>=r)break t}o=i,i=0;break e}break n}for(;i<o;){let a=i+o>>>1;t<e[a]?o=a:i=a+1}if(s=e[i],r=e[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=i[r+o];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Mh=class extends Tr{constructor(t,e,i,s){super(t,e,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Ad,endingEnd:Ad}}intervalChanged_(t,e,i){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],c=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Cd:r=t,a=2*e-i;break;case Rd:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=i}if(c===void 0)switch(this.getSettings_().endingEnd){case Cd:o=t,c=2*i-e;break;case Rd:o=1,c=i+s[1]-s[0];break;default:o=t-1,c=e}let l=(i-e)*.5,h=this.valueSize;this._weightPrev=l/(e-a),this._weightNext=l/(c-i),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,h=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,d=this._weightNext,g=(i-e)/(s-e),y=g*g,m=y*g,p=-f*m+2*f*y-f*g,_=(1+f)*m+(-1.5-2*f)*y+(-.5+f)*g+1,M=(-1-d)*m+(1.5+d)*y+.5*g,v=d*m-d*y;for(let E=0;E!==a;++E)r[E]=p*o[h+E]+_*o[l+E]+M*o[c+E]+v*o[u+E];return r}},bh=class extends Tr{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,h=(i-e)/(s-e),u=1-h;for(let f=0;f!==a;++f)r[f]=o[l+f]*u+o[c+f]*h;return r}},Sh=class extends Tr{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t){return this.copySampleValue_(t-1)}},ai=class{constructor(t,e,i,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=th(e,this.TimeBufferType),this.values=th(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:th(t.times,Array),values:th(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(i.interpolation=s)}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new Sh(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new bh(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Mh(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case Ja:e=this.InterpolantFactoryMethodDiscrete;break;case rh:e=this.InterpolantFactoryMethodLinear;break;case eh:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ja;case this.InterpolantFactoryMethodLinear:return rh;case this.InterpolantFactoryMethodSmooth:return eh}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]*=t}return this}trim(t,e){let i=this.times,s=i.length,r=0,o=s-1;for(;r!==s&&i[r]<t;)++r;for(;o!==-1&&i[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=i.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,s=this.values,r=i.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let c=i[a];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,c),t=!1;break}if(o!==null&&o>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,c,o),t=!1;break}o=c}if(s!==void 0&&iM(s))for(let a=0,c=s.length;a!==c;++a){let l=s[a];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,l),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===eh,r=t.length-1,o=1;for(let a=1;a<r;++a){let c=!1,l=t[a],h=t[a+1];if(l!==h&&(a!==1||l!==t[0]))if(s)c=!0;else{let u=a*i,f=u-i,d=u+i;for(let g=0;g!==i;++g){let y=e[u+g];if(y!==e[f+g]||y!==e[d+g]){c=!0;break}}}if(c){if(a!==o){t[o]=t[a];let u=a*i,f=o*i;for(let d=0;d!==i;++d)e[f+d]=e[u+d]}++o}}if(r>0){t[o]=t[r];for(let a=r*i,c=o*i,l=0;l!==i;++l)e[c+l]=e[a+l];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,s=new i(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};ai.prototype.ValueTypeName="";ai.prototype.TimeBufferType=Float32Array;ai.prototype.ValueBufferType=Float32Array;ai.prototype.DefaultInterpolation=rh;var qs=class extends ai{constructor(t,e,i){super(t,e,i)}};qs.prototype.ValueTypeName="bool";qs.prototype.ValueBufferType=Array;qs.prototype.DefaultInterpolation=Ja;qs.prototype.InterpolantFactoryMethodLinear=void 0;qs.prototype.InterpolantFactoryMethodSmooth=void 0;var wh=class extends ai{constructor(t,e,i,s){super(t,e,i,s)}};wh.prototype.ValueTypeName="color";var Th=class extends ai{constructor(t,e,i,s){super(t,e,i,s)}};Th.prototype.ValueTypeName="number";var Eh=class extends Tr{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(i-e)/(s-e),l=t*a;for(let h=l+a;l!==h;l+=4)Ci.slerpFlat(r,0,o,l-a,o,l,c);return r}},Tl=class extends ai{constructor(t,e,i,s){super(t,e,i,s)}InterpolantFactoryMethodLinear(t){return new Eh(this.times,this.values,this.getValueSize(),t)}};Tl.prototype.ValueTypeName="quaternion";Tl.prototype.InterpolantFactoryMethodSmooth=void 0;var Ys=class extends ai{constructor(t,e,i){super(t,e,i)}};Ys.prototype.ValueTypeName="string";Ys.prototype.ValueBufferType=Array;Ys.prototype.DefaultInterpolation=Ja;Ys.prototype.InterpolantFactoryMethodLinear=void 0;Ys.prototype.InterpolantFactoryMethodSmooth=void 0;var Ah=class extends ai{constructor(t,e,i,s){super(t,e,i,s)}};Ah.prototype.ValueTypeName="vector";var Ch=class{constructor(t,e,i){let s=this,r=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this.abortController=new AbortController,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,u){return l.push(h,u),this},this.removeHandler=function(h){let u=l.indexOf(h);return u!==-1&&l.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=l.length;u<f;u+=2){let d=l[u],g=l[u+1];if(d.global&&(d.lastIndex=0),d.test(h))return g}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},hx=new Ch,Rh=class{constructor(t){this.manager=t!==void 0?t:hx,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let i=this;return new Promise(function(s,r){i.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}abort(){return this}};Rh.DEFAULT_MATERIAL_NAME="__DEFAULT";var Ih=class extends We{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new mt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}};var Td=new se,hg=new D,ug=new D,Fd=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new K(512,512),this.mapType=Pi,this.map=null,this.mapPass=null,this.matrix=new se,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new No,this._frameExtents=new K(1,1),this._viewportCount=1,this._viewports=[new Ae(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,i=this.matrix;hg.setFromMatrixPosition(t.matrixWorld),e.position.copy(hg),ug.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(ug),e.updateMatrixWorld(),Td.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Td,e.coordinateSystem,e.reversedDepth),e.reversedDepth?i.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(Td)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var El=class extends il{constructor(t=-1,e=1,i=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-t,o=i+t,a=s+e,c=s-e;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=h*this.view.offsetY,c=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},zd=class extends Fd{constructor(){super(new El(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Al=class extends Ih{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(We.DEFAULT_UP),this.updateMatrix(),this.target=new We,this.shadow=new zd}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var Ph=class extends _n{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}};var ap="\\[\\]\\.:\\/",sM=new RegExp("["+ap+"]","g"),lp="[^"+ap+"]",rM="[^"+ap.replace("\\.","")+"]",oM=/((?:WC+[\/:])*)/.source.replace("WC",lp),aM=/(WCOD+)?/.source.replace("WCOD",rM),lM=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",lp),cM=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",lp),hM=new RegExp("^"+oM+aM+lM+cM+"$"),uM=["material","materials","bones","map"],Bd=class{constructor(t,e,i){let s=i||Ve.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},Ve=class n{constructor(t,e,i){this.path=e,this.parsedPath=i||n.parseTrackName(e),this.node=n.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new n.Composite(t,e,i):new n(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(sM,"")}static parseTrackName(t){let e=hM.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);uM.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let c=i(a.children);if(c)return c}return null},s=i(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)t[e++]=i[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=n.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let l=e.objectIndex;switch(i){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===l){l=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(l!==void 0){if(t[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[l]}}let o=t[s];if(o===void 0){let l=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ve.Composite=Bd;Ve.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ve.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ve.prototype.GetterByBindingType=[Ve.prototype._getValue_direct,Ve.prototype._getValue_array,Ve.prototype._getValue_arrayElement,Ve.prototype._getValue_toArray];Ve.prototype.SetterByBindingTypeAndVersioning=[[Ve.prototype._setValue_direct,Ve.prototype._setValue_direct_setNeedsUpdate,Ve.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ve.prototype._setValue_array,Ve.prototype._setValue_array_setNeedsUpdate,Ve.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ve.prototype._setValue_arrayElement,Ve.prototype._setValue_arrayElement_setNeedsUpdate,Ve.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ve.prototype._setValue_fromArray,Ve.prototype._setValue_fromArray_setNeedsUpdate,Ve.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var cA=new Float32Array(1);var fg=new se,Er=class{constructor(t,e,i=0,s=1/0){this.ray=new br(t,e),this.near=i,this.far=s,this.camera=null,this.layers=new Io,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return fg.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(fg),this}intersectObject(t,e=!0,i=[]){return Od(t,this,i,e),i.sort(dg),i}intersectObjects(t,e=!0,i=[]){for(let s=0,r=t.length;s<r;s++)Od(t[s],this,i,e);return i.sort(dg),i}};function dg(n,t){return n.distance-t.distance}function Od(n,t,e,i){let s=!0;if(n.layers.test(t.layers)&&n.raycast(t,e)===!1&&(s=!1),s===!0&&i===!0){let r=n.children;for(let o=0,a=r.length;o<a;o++)Od(r[o],t,e,!0)}}var Cl=class{constructor(){this.type="ShapePath",this.color=new mt,this.subPaths=[],this.currentPath=null}moveTo(t,e){return this.currentPath=new Bo,this.subPaths.push(this.currentPath),this.currentPath.moveTo(t,e),this}lineTo(t,e){return this.currentPath.lineTo(t,e),this}quadraticCurveTo(t,e,i,s){return this.currentPath.quadraticCurveTo(t,e,i,s),this}bezierCurveTo(t,e,i,s,r,o){return this.currentPath.bezierCurveTo(t,e,i,s,r,o),this}splineThru(t){return this.currentPath.splineThru(t),this}toShapes(t){function e(p){let _=[];for(let M=0,v=p.length;M<v;M++){let E=p[M],T=new Vn;T.curves=E.curves,_.push(T)}return _}function i(p,_){let M=_.length,v=!1;for(let E=M-1,T=0;T<M;E=T++){let I=_[E],C=_[T],S=C.x-I.x,b=C.y-I.y;if(Math.abs(b)>Number.EPSILON){if(b<0&&(I=_[T],S=-S,C=_[E],b=-b),p.y<I.y||p.y>C.y)continue;if(p.y===I.y){if(p.x===I.x)return!0}else{let P=b*(p.x-I.x)-S*(p.y-I.y);if(P===0)return!0;if(P<0)continue;v=!v}}else{if(p.y!==I.y)continue;if(C.x<=p.x&&p.x<=I.x||I.x<=p.x&&p.x<=C.x)return!0}}return v}let s=Ei.isClockWise,r=this.subPaths;if(r.length===0)return[];let o,a,c,l=[];if(r.length===1)return a=r[0],c=new Vn,c.curves=a.curves,l.push(c),l;let h=!s(r[0].getPoints());h=t?!h:h;let u=[],f=[],d=[],g=0,y;f[g]=void 0,d[g]=[];for(let p=0,_=r.length;p<_;p++)a=r[p],y=a.getPoints(),o=s(y),o=t?!o:o,o?(!h&&f[g]&&g++,f[g]={s:new Vn,p:y},f[g].s.curves=a.curves,h&&g++,d[g]=[]):d[g].push({h:a,p:y[0]});if(!f[0])return e(r);if(f.length>1){let p=!1,_=0;for(let M=0,v=f.length;M<v;M++)u[M]=[];for(let M=0,v=f.length;M<v;M++){let E=d[M];for(let T=0;T<E.length;T++){let I=E[T],C=!0;for(let S=0;S<f.length;S++)i(I.p,f[S].p)&&(M!==S&&_++,C?(C=!1,u[S].push(I)):p=!0);C&&u[M].push(I)}}_>0&&p===!1&&(d=u)}let m;for(let p=0,_=f.length;p<_;p++){c=f[p].s,l.push(c),m=d[p];for(let M=0,v=m.length;M<v;M++)c.holes.push(m[M].h)}return l}};function cp(n,t,e,i){let s=fM(i);switch(e){case Jd:return n*t;case Xh:return n*t/s.components*s.byteLength;case qh:return n*t/s.components*s.byteLength;case Kd:return n*t*2/s.components*s.byteLength;case Yh:return n*t*2/s.components*s.byteLength;case Qd:return n*t*3/s.components*s.byteLength;case li:return n*t*4/s.components*s.byteLength;case Zh:return n*t*4/s.components*s.byteLength;case Ll:case Dl:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Ul:case Nl:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Jh:case Kh:return Math.max(n,16)*Math.max(t,8)/4;case $h:case Qh:return Math.max(n,8)*Math.max(t,8)/2;case jh:case tu:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case eu:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case nu:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case iu:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case su:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case ru:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case ou:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case au:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case lu:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case cu:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case hu:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case uu:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case fu:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case du:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case pu:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case mu:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case gu:case xu:case yu:return Math.ceil(n/4)*Math.ceil(t/4)*16;case _u:case vu:return Math.ceil(n/4)*Math.ceil(t/4)*8;case Mu:case bu:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function fM(n){switch(n){case Pi:case qd:return{byteLength:1,components:1};case Vo:case Yd:case Go:return{byteLength:2,components:1};case Hh:case Wh:return{byteLength:2,components:4};case Zs:case Gh:case mi:return{byteLength:4,components:1};case Zd:case $d:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");function Ux(){let n=null,t=!1,e=null,i=null;function s(r,o){e(r,o),i=n.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(i=n.requestAnimationFrame(s),t=!0)},stop:function(){n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){n=r}}}function xM(n){let t=new WeakMap;function e(a,c){let l=a.array,h=a.usage,u=l.byteLength,f=n.createBuffer();n.bindBuffer(c,f),n.bufferData(c,l,h),a.onUploadCallback();let d;if(l instanceof Float32Array)d=n.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)d=n.HALF_FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?d=n.HALF_FLOAT:d=n.UNSIGNED_SHORT;else if(l instanceof Int16Array)d=n.SHORT;else if(l instanceof Uint32Array)d=n.UNSIGNED_INT;else if(l instanceof Int32Array)d=n.INT;else if(l instanceof Int8Array)d=n.BYTE;else if(l instanceof Uint8Array)d=n.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)d=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:f,type:d,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:u}}function i(a,c,l){let h=c.array,u=c.updateRanges;if(n.bindBuffer(l,a),u.length===0)n.bufferSubData(l,0,h);else{u.sort((d,g)=>d.start-g.start);let f=0;for(let d=1;d<u.length;d++){let g=u[f],y=u[d];y.start<=g.start+g.count+1?g.count=Math.max(g.count,y.start+y.count-g.start):(++f,u[f]=y)}u.length=f+1;for(let d=0,g=u.length;d<g;d++){let y=u[d];n.bufferSubData(l,y.start*h.BYTES_PER_ELEMENT,h,y.start,y.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let c=t.get(a);c&&(n.deleteBuffer(c.buffer),t.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let l=t.get(a);if(l===void 0)t.set(a,e(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(l.buffer,a,c),l.version=a.version}}return{get:s,remove:r,update:o}}var yM=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,_M=`#ifdef USE_ALPHAHASH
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
#endif`,vM=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,MM=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,bM=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,SM=`#ifdef USE_ALPHATEST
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
#endif`,TM=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,EM=`#ifdef USE_BATCHING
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
#endif`,AM=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,CM=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,RM=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,IM=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,PM=`#ifdef USE_IRIDESCENCE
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
#endif`,LM=`#ifdef USE_BUMPMAP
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
#endif`,DM=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,UM=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,NM=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,FM=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,zM=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,BM=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,OM=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,kM=`#if defined( USE_COLOR_ALPHA )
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
#endif`,VM=`#define PI 3.141592653589793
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
#endif`,HM=`vec3 transformedNormal = objectNormal;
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
#endif`,WM=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,XM=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,qM=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,YM=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,ZM="gl_FragColor = linearToOutputTexel( gl_FragColor );",$M=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,JM=`#ifdef USE_ENVMAP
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
#endif`,QM=`#ifdef USE_ENVMAP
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
#endif`,tb=`#ifdef USE_ENVMAP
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
#endif`,eb=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,nb=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,ib=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,sb=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,rb=`#ifdef USE_GRADIENTMAP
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
}`,ob=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,ab=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,lb=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,cb=`uniform bool receiveShadow;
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
#endif`,hb=`#ifdef USE_ENVMAP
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
#endif`,ub=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,fb=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,db=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,pb=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,mb=`PhysicalMaterial material;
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
#endif`,gb=`struct PhysicalMaterial {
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
}`,xb=`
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
#endif`,yb=`#if defined( RE_IndirectDiffuse )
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
#endif`,_b=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,vb=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Mb=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,bb=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Sb=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,wb=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Tb=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Eb=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Ab=`#if defined( USE_POINTS_UV )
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
#endif`,Cb=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Rb=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Ib=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Pb=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Lb=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Db=`#ifdef USE_MORPHTARGETS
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
#endif`,Ub=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Nb=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Fb=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,zb=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Bb=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Ob=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,kb=`#ifdef USE_NORMALMAP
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
#endif`,Vb=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Gb=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Hb=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Wb=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Xb=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,qb=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Yb=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Zb=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,$b=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Jb=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Qb=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Kb=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,jb=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,tS=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,eS=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,nS=`float getShadowMask() {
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
}`,iS=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,sS=`#ifdef USE_SKINNING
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
#endif`,rS=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,oS=`#ifdef USE_SKINNING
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
#endif`,aS=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,lS=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,cS=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,hS=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,uS=`#ifdef USE_TRANSMISSION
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
#endif`,fS=`#ifdef USE_TRANSMISSION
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
#endif`,dS=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,pS=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,mS=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,gS=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,xS=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,yS=`uniform sampler2D t2D;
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
}`,_S=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,vS=`#ifdef ENVMAP_TYPE_CUBE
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
}`,MS=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,bS=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,SS=`#include <common>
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
}`,wS=`#if DEPTH_PACKING == 3200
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
}`,TS=`#define DISTANCE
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
}`,ES=`#define DISTANCE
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
}`,AS=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,CS=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,RS=`uniform float scale;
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
}`,IS=`uniform vec3 diffuse;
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
}`,PS=`#include <common>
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
}`,LS=`uniform vec3 diffuse;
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
}`,DS=`#define LAMBERT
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
}`,US=`#define LAMBERT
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
}`,NS=`#define MATCAP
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
}`,FS=`#define MATCAP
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
}`,zS=`#define NORMAL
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
}`,BS=`#define NORMAL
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
}`,OS=`#define PHONG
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
}`,kS=`#define PHONG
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
}`,VS=`#define STANDARD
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
}`,GS=`#define STANDARD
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
}`,HS=`#define TOON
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
}`,WS=`#define TOON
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
}`,XS=`uniform float size;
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
}`,qS=`uniform vec3 diffuse;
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
}`,YS=`#include <common>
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
}`,ZS=`uniform vec3 color;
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
}`,$S=`uniform float rotation;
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
}`,JS=`uniform vec3 diffuse;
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
}`,ie={alphahash_fragment:yM,alphahash_pars_fragment:_M,alphamap_fragment:vM,alphamap_pars_fragment:MM,alphatest_fragment:bM,alphatest_pars_fragment:SM,aomap_fragment:wM,aomap_pars_fragment:TM,batching_pars_vertex:EM,batching_vertex:AM,begin_vertex:CM,beginnormal_vertex:RM,bsdfs:IM,iridescence_fragment:PM,bumpmap_pars_fragment:LM,clipping_planes_fragment:DM,clipping_planes_pars_fragment:UM,clipping_planes_pars_vertex:NM,clipping_planes_vertex:FM,color_fragment:zM,color_pars_fragment:BM,color_pars_vertex:OM,color_vertex:kM,common:VM,cube_uv_reflection_fragment:GM,defaultnormal_vertex:HM,displacementmap_pars_vertex:WM,displacementmap_vertex:XM,emissivemap_fragment:qM,emissivemap_pars_fragment:YM,colorspace_fragment:ZM,colorspace_pars_fragment:$M,envmap_fragment:JM,envmap_common_pars_fragment:QM,envmap_pars_fragment:KM,envmap_pars_vertex:jM,envmap_physical_pars_fragment:hb,envmap_vertex:tb,fog_vertex:eb,fog_pars_vertex:nb,fog_fragment:ib,fog_pars_fragment:sb,gradientmap_pars_fragment:rb,lightmap_pars_fragment:ob,lights_lambert_fragment:ab,lights_lambert_pars_fragment:lb,lights_pars_begin:cb,lights_toon_fragment:ub,lights_toon_pars_fragment:fb,lights_phong_fragment:db,lights_phong_pars_fragment:pb,lights_physical_fragment:mb,lights_physical_pars_fragment:gb,lights_fragment_begin:xb,lights_fragment_maps:yb,lights_fragment_end:_b,logdepthbuf_fragment:vb,logdepthbuf_pars_fragment:Mb,logdepthbuf_pars_vertex:bb,logdepthbuf_vertex:Sb,map_fragment:wb,map_pars_fragment:Tb,map_particle_fragment:Eb,map_particle_pars_fragment:Ab,metalnessmap_fragment:Cb,metalnessmap_pars_fragment:Rb,morphinstance_vertex:Ib,morphcolor_vertex:Pb,morphnormal_vertex:Lb,morphtarget_pars_vertex:Db,morphtarget_vertex:Ub,normal_fragment_begin:Nb,normal_fragment_maps:Fb,normal_pars_fragment:zb,normal_pars_vertex:Bb,normal_vertex:Ob,normalmap_pars_fragment:kb,clearcoat_normal_fragment_begin:Vb,clearcoat_normal_fragment_maps:Gb,clearcoat_pars_fragment:Hb,iridescence_pars_fragment:Wb,opaque_fragment:Xb,packing:qb,premultiplied_alpha_fragment:Yb,project_vertex:Zb,dithering_fragment:$b,dithering_pars_fragment:Jb,roughnessmap_fragment:Qb,roughnessmap_pars_fragment:Kb,shadowmap_pars_fragment:jb,shadowmap_pars_vertex:tS,shadowmap_vertex:eS,shadowmask_pars_fragment:nS,skinbase_vertex:iS,skinning_pars_vertex:sS,skinning_vertex:rS,skinnormal_vertex:oS,specularmap_fragment:aS,specularmap_pars_fragment:lS,tonemapping_fragment:cS,tonemapping_pars_fragment:hS,transmission_fragment:uS,transmission_pars_fragment:fS,uv_pars_fragment:dS,uv_pars_vertex:pS,uv_vertex:mS,worldpos_vertex:gS,background_vert:xS,background_frag:yS,backgroundCube_vert:_S,backgroundCube_frag:vS,cube_vert:MS,cube_frag:bS,depth_vert:SS,depth_frag:wS,distanceRGBA_vert:TS,distanceRGBA_frag:ES,equirect_vert:AS,equirect_frag:CS,linedashed_vert:RS,linedashed_frag:IS,meshbasic_vert:PS,meshbasic_frag:LS,meshlambert_vert:DS,meshlambert_frag:US,meshmatcap_vert:NS,meshmatcap_frag:FS,meshnormal_vert:zS,meshnormal_frag:BS,meshphong_vert:OS,meshphong_frag:kS,meshphysical_vert:VS,meshphysical_frag:GS,meshtoon_vert:HS,meshtoon_frag:WS,points_vert:XS,points_frag:qS,shadow_vert:YS,shadow_frag:ZS,sprite_vert:$S,sprite_frag:JS},yt={common:{diffuse:{value:new mt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new jt},alphaMap:{value:null},alphaMapTransform:{value:new jt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new jt}},envmap:{envMap:{value:null},envMapRotation:{value:new jt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new jt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new jt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new jt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new jt},normalScale:{value:new K(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new jt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new jt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new jt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new jt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new mt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new mt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new jt},alphaTest:{value:0},uvTransform:{value:new jt}},sprite:{diffuse:{value:new mt(16777215)},opacity:{value:1},center:{value:new K(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new jt},alphaMap:{value:null},alphaMapTransform:{value:new jt},alphaTest:{value:0}}},Yi={basic:{uniforms:vn([yt.common,yt.specularmap,yt.envmap,yt.aomap,yt.lightmap,yt.fog]),vertexShader:ie.meshbasic_vert,fragmentShader:ie.meshbasic_frag},lambert:{uniforms:vn([yt.common,yt.specularmap,yt.envmap,yt.aomap,yt.lightmap,yt.emissivemap,yt.bumpmap,yt.normalmap,yt.displacementmap,yt.fog,yt.lights,{emissive:{value:new mt(0)}}]),vertexShader:ie.meshlambert_vert,fragmentShader:ie.meshlambert_frag},phong:{uniforms:vn([yt.common,yt.specularmap,yt.envmap,yt.aomap,yt.lightmap,yt.emissivemap,yt.bumpmap,yt.normalmap,yt.displacementmap,yt.fog,yt.lights,{emissive:{value:new mt(0)},specular:{value:new mt(1118481)},shininess:{value:30}}]),vertexShader:ie.meshphong_vert,fragmentShader:ie.meshphong_frag},standard:{uniforms:vn([yt.common,yt.envmap,yt.aomap,yt.lightmap,yt.emissivemap,yt.bumpmap,yt.normalmap,yt.displacementmap,yt.roughnessmap,yt.metalnessmap,yt.fog,yt.lights,{emissive:{value:new mt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ie.meshphysical_vert,fragmentShader:ie.meshphysical_frag},toon:{uniforms:vn([yt.common,yt.aomap,yt.lightmap,yt.emissivemap,yt.bumpmap,yt.normalmap,yt.displacementmap,yt.gradientmap,yt.fog,yt.lights,{emissive:{value:new mt(0)}}]),vertexShader:ie.meshtoon_vert,fragmentShader:ie.meshtoon_frag},matcap:{uniforms:vn([yt.common,yt.bumpmap,yt.normalmap,yt.displacementmap,yt.fog,{matcap:{value:null}}]),vertexShader:ie.meshmatcap_vert,fragmentShader:ie.meshmatcap_frag},points:{uniforms:vn([yt.points,yt.fog]),vertexShader:ie.points_vert,fragmentShader:ie.points_frag},dashed:{uniforms:vn([yt.common,yt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ie.linedashed_vert,fragmentShader:ie.linedashed_frag},depth:{uniforms:vn([yt.common,yt.displacementmap]),vertexShader:ie.depth_vert,fragmentShader:ie.depth_frag},normal:{uniforms:vn([yt.common,yt.bumpmap,yt.normalmap,yt.displacementmap,{opacity:{value:1}}]),vertexShader:ie.meshnormal_vert,fragmentShader:ie.meshnormal_frag},sprite:{uniforms:vn([yt.sprite,yt.fog]),vertexShader:ie.sprite_vert,fragmentShader:ie.sprite_frag},background:{uniforms:{uvTransform:{value:new jt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ie.background_vert,fragmentShader:ie.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new jt}},vertexShader:ie.backgroundCube_vert,fragmentShader:ie.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ie.cube_vert,fragmentShader:ie.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ie.equirect_vert,fragmentShader:ie.equirect_frag},distanceRGBA:{uniforms:vn([yt.common,yt.displacementmap,{referencePosition:{value:new D},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ie.distanceRGBA_vert,fragmentShader:ie.distanceRGBA_frag},shadow:{uniforms:vn([yt.lights,yt.fog,{color:{value:new mt(0)},opacity:{value:1}}]),vertexShader:ie.shadow_vert,fragmentShader:ie.shadow_frag}};Yi.physical={uniforms:vn([Yi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new jt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new jt},clearcoatNormalScale:{value:new K(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new jt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new jt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new jt},sheen:{value:0},sheenColor:{value:new mt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new jt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new jt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new jt},transmissionSamplerSize:{value:new K},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new jt},attenuationDistance:{value:0},attenuationColor:{value:new mt(0)},specularColor:{value:new mt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new jt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new jt},anisotropyVector:{value:new K},anisotropyMap:{value:null},anisotropyMapTransform:{value:new jt}}]),vertexShader:ie.meshphysical_vert,fragmentShader:ie.meshphysical_frag};var Su={r:0,b:0,g:0},Ir=new ri,QS=new se;function KS(n,t,e,i,s,r,o){let a=new mt(0),c=r===!0?0:1,l,h,u=null,f=0,d=null;function g(M){let v=M.isScene===!0?M.background:null;return v&&v.isTexture&&(v=(M.backgroundBlurriness>0?e:t).get(v)),v}function y(M){let v=!1,E=g(M);E===null?p(a,c):E&&E.isColor&&(p(E,1),v=!0);let T=n.xr.getEnvironmentBlendMode();T==="additive"?i.buffers.color.setClear(0,0,0,1,o):T==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,o),(n.autoClear||v)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function m(M,v){let E=g(v);E&&(E.isCubeTexture||E.mapping===Il)?(h===void 0&&(h=new Et(new Ln(1,1,1),new Hn({name:"BackgroundCubeMaterial",uniforms:Rr(Yi.backgroundCube.uniforms),vertexShader:Yi.backgroundCube.vertexShader,fragmentShader:Yi.backgroundCube.fragmentShader,side:Nn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(T,I,C){this.matrixWorld.copyPosition(C.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),Ir.copy(v.backgroundRotation),Ir.x*=-1,Ir.y*=-1,Ir.z*=-1,E.isCubeTexture&&E.isRenderTargetTexture===!1&&(Ir.y*=-1,Ir.z*=-1),h.material.uniforms.envMap.value=E,h.material.uniforms.flipEnvMap.value=E.isCubeTexture&&E.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(QS.makeRotationFromEuler(Ir)),h.material.toneMapped=ue.getTransfer(E.colorSpace)!==Te,(u!==E||f!==E.version||d!==n.toneMapping)&&(h.material.needsUpdate=!0,u=E,f=E.version,d=n.toneMapping),h.layers.enableAll(),M.unshift(h,h.geometry,h.material,0,0,null)):E&&E.isTexture&&(l===void 0&&(l=new Et(new Un(2,2),new Hn({name:"BackgroundMaterial",uniforms:Rr(Yi.background.uniforms),vertexShader:Yi.background.vertexShader,fragmentShader:Yi.background.fragmentShader,side:fs,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=E,l.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,l.material.toneMapped=ue.getTransfer(E.colorSpace)!==Te,E.matrixAutoUpdate===!0&&E.updateMatrix(),l.material.uniforms.uvTransform.value.copy(E.matrix),(u!==E||f!==E.version||d!==n.toneMapping)&&(l.material.needsUpdate=!0,u=E,f=E.version,d=n.toneMapping),l.layers.enableAll(),M.unshift(l,l.geometry,l.material,0,0,null))}function p(M,v){M.getRGB(Su,rp(n)),i.buffers.color.setClear(Su.r,Su.g,Su.b,v,o)}function _(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(M,v=1){a.set(M),c=v,p(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(M){c=M,p(a,c)},render:y,addToRenderList:m,dispose:_}}function jS(n,t){let e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=f(null),r=s,o=!1;function a(b,P,N,V,G){let q=!1,W=u(V,N,P);r!==W&&(r=W,l(r.object)),q=d(b,V,N,G),q&&g(b,V,N,G),G!==null&&t.update(G,n.ELEMENT_ARRAY_BUFFER),(q||o)&&(o=!1,v(b,P,N,V),G!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(G).buffer))}function c(){return n.createVertexArray()}function l(b){return n.bindVertexArray(b)}function h(b){return n.deleteVertexArray(b)}function u(b,P,N){let V=N.wireframe===!0,G=i[b.id];G===void 0&&(G={},i[b.id]=G);let q=G[P.id];q===void 0&&(q={},G[P.id]=q);let W=q[V];return W===void 0&&(W=f(c()),q[V]=W),W}function f(b){let P=[],N=[],V=[];for(let G=0;G<e;G++)P[G]=0,N[G]=0,V[G]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:P,enabledAttributes:N,attributeDivisors:V,object:b,attributes:{},index:null}}function d(b,P,N,V){let G=r.attributes,q=P.attributes,W=0,nt=N.getAttributes();for(let O in nt)if(nt[O].location>=0){let xt=G[O],_t=q[O];if(_t===void 0&&(O==="instanceMatrix"&&b.instanceMatrix&&(_t=b.instanceMatrix),O==="instanceColor"&&b.instanceColor&&(_t=b.instanceColor)),xt===void 0||xt.attribute!==_t||_t&&xt.data!==_t.data)return!0;W++}return r.attributesNum!==W||r.index!==V}function g(b,P,N,V){let G={},q=P.attributes,W=0,nt=N.getAttributes();for(let O in nt)if(nt[O].location>=0){let xt=q[O];xt===void 0&&(O==="instanceMatrix"&&b.instanceMatrix&&(xt=b.instanceMatrix),O==="instanceColor"&&b.instanceColor&&(xt=b.instanceColor));let _t={};_t.attribute=xt,xt&&xt.data&&(_t.data=xt.data),G[O]=_t,W++}r.attributes=G,r.attributesNum=W,r.index=V}function y(){let b=r.newAttributes;for(let P=0,N=b.length;P<N;P++)b[P]=0}function m(b){p(b,0)}function p(b,P){let N=r.newAttributes,V=r.enabledAttributes,G=r.attributeDivisors;N[b]=1,V[b]===0&&(n.enableVertexAttribArray(b),V[b]=1),G[b]!==P&&(n.vertexAttribDivisor(b,P),G[b]=P)}function _(){let b=r.newAttributes,P=r.enabledAttributes;for(let N=0,V=P.length;N<V;N++)P[N]!==b[N]&&(n.disableVertexAttribArray(N),P[N]=0)}function M(b,P,N,V,G,q,W){W===!0?n.vertexAttribIPointer(b,P,N,G,q):n.vertexAttribPointer(b,P,N,V,G,q)}function v(b,P,N,V){y();let G=V.attributes,q=N.getAttributes(),W=P.defaultAttributeValues;for(let nt in q){let O=q[nt];if(O.location>=0){let ut=G[nt];if(ut===void 0&&(nt==="instanceMatrix"&&b.instanceMatrix&&(ut=b.instanceMatrix),nt==="instanceColor"&&b.instanceColor&&(ut=b.instanceColor)),ut!==void 0){let xt=ut.normalized,_t=ut.itemSize,Nt=t.get(ut);if(Nt===void 0)continue;let te=Nt.buffer,Se=Nt.type,he=Nt.bytesPerElement,$=Se===n.INT||Se===n.UNSIGNED_INT||ut.gpuType===Gh;if(ut.isInterleavedBufferAttribute){let rt=ut.data,wt=rt.stride,zt=ut.offset;if(rt.isInstancedInterleavedBuffer){for(let Rt=0;Rt<O.locationSize;Rt++)p(O.location+Rt,rt.meshPerAttribute);b.isInstancedMesh!==!0&&V._maxInstanceCount===void 0&&(V._maxInstanceCount=rt.meshPerAttribute*rt.count)}else for(let Rt=0;Rt<O.locationSize;Rt++)m(O.location+Rt);n.bindBuffer(n.ARRAY_BUFFER,te);for(let Rt=0;Rt<O.locationSize;Rt++)M(O.location+Rt,_t/O.locationSize,Se,xt,wt*he,(zt+_t/O.locationSize*Rt)*he,$)}else{if(ut.isInstancedBufferAttribute){for(let rt=0;rt<O.locationSize;rt++)p(O.location+rt,ut.meshPerAttribute);b.isInstancedMesh!==!0&&V._maxInstanceCount===void 0&&(V._maxInstanceCount=ut.meshPerAttribute*ut.count)}else for(let rt=0;rt<O.locationSize;rt++)m(O.location+rt);n.bindBuffer(n.ARRAY_BUFFER,te);for(let rt=0;rt<O.locationSize;rt++)M(O.location+rt,_t/O.locationSize,Se,xt,_t*he,_t/O.locationSize*rt*he,$)}}else if(W!==void 0){let xt=W[nt];if(xt!==void 0)switch(xt.length){case 2:n.vertexAttrib2fv(O.location,xt);break;case 3:n.vertexAttrib3fv(O.location,xt);break;case 4:n.vertexAttrib4fv(O.location,xt);break;default:n.vertexAttrib1fv(O.location,xt)}}}}_()}function E(){C();for(let b in i){let P=i[b];for(let N in P){let V=P[N];for(let G in V)h(V[G].object),delete V[G];delete P[N]}delete i[b]}}function T(b){if(i[b.id]===void 0)return;let P=i[b.id];for(let N in P){let V=P[N];for(let G in V)h(V[G].object),delete V[G];delete P[N]}delete i[b.id]}function I(b){for(let P in i){let N=i[P];if(N[b.id]===void 0)continue;let V=N[b.id];for(let G in V)h(V[G].object),delete V[G];delete N[b.id]}}function C(){S(),o=!0,r!==s&&(r=s,l(r.object))}function S(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:C,resetDefaultState:S,dispose:E,releaseStatesOfGeometry:T,releaseStatesOfProgram:I,initAttributes:y,enableAttribute:m,disableUnusedAttributes:_}}function tw(n,t,e){let i;function s(l){i=l}function r(l,h){n.drawArrays(i,l,h),e.update(h,i,1)}function o(l,h,u){u!==0&&(n.drawArraysInstanced(i,l,h,u),e.update(h,i,u))}function a(l,h,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,h,0,u);let d=0;for(let g=0;g<u;g++)d+=h[g];e.update(d,i,1)}function c(l,h,u,f){if(u===0)return;let d=t.get("WEBGL_multi_draw");if(d===null)for(let g=0;g<l.length;g++)o(l[g],h[g],f[g]);else{d.multiDrawArraysInstancedWEBGL(i,l,0,h,0,f,0,u);let g=0;for(let y=0;y<u;y++)g+=h[y]*f[y];e.update(g,i,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function ew(n,t,e,i){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let I=t.get("EXT_texture_filter_anisotropic");s=n.getParameter(I.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(I){return!(I!==li&&i.convert(I)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(I){let C=I===Go&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(I!==Pi&&i.convert(I)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&I!==mi&&!C)}function c(I){if(I==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";I="mediump"}return I==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp",h=c(l);h!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);let u=e.logarithmicDepthBuffer===!0,f=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),d=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),y=n.getParameter(n.MAX_TEXTURE_SIZE),m=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),p=n.getParameter(n.MAX_VERTEX_ATTRIBS),_=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),M=n.getParameter(n.MAX_VARYING_VECTORS),v=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),E=g>0,T=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:u,reversedDepthBuffer:f,maxTextures:d,maxVertexTextures:g,maxTextureSize:y,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:_,maxVaryings:M,maxFragmentUniforms:v,vertexTextures:E,maxSamples:T}}function nw(n){let t=this,e=null,i=0,s=!1,r=!1,o=new pi,a=new jt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){let d=u.length!==0||f||i!==0||s;return s=f,i=u.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){e=h(u,f,0)},this.setState=function(u,f,d){let g=u.clippingPlanes,y=u.clipIntersection,m=u.clipShadows,p=n.get(u);if(!s||g===null||g.length===0||r&&!m)r?h(null):l();else{let _=r?0:i,M=_*4,v=p.clippingState||null;c.value=v,v=h(g,f,M,d);for(let E=0;E!==M;++E)v[E]=e[E];p.clippingState=v,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=_}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function h(u,f,d,g){let y=u!==null?u.length:0,m=null;if(y!==0){if(m=c.value,g!==!0||m===null){let p=d+y*4,_=f.matrixWorldInverse;a.getNormalMatrix(_),(m===null||m.length<p)&&(m=new Float32Array(p));for(let M=0,v=d;M!==y;++M,v+=4)o.copy(u[M]).applyMatrix4(_,a),o.normal.toArray(m,v),m[v+3]=o.constant}c.value=m,c.needsUpdate=!0}return t.numPlanes=y,t.numIntersection=0,m}}function iw(n){let t=new WeakMap;function e(o,a){return a===ko?o.mapping=Ar:a===kh&&(o.mapping=Cr),o}function i(o){if(o&&o.isTexture){let a=o.mapping;if(a===ko||a===kh)if(t.has(o)){let c=t.get(o).texture;return e(c,o.mapping)}else{let c=o.image;if(c&&c.height>0){let l=new uh(c.height);return l.fromEquirectangularTexture(n,o),t.set(o,l),o.addEventListener("dispose",s),e(l.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let c=t.get(a);c!==void 0&&(t.delete(a),c.dispose())}function r(){t=new WeakMap}return{get:i,dispose:r}}var Yo=4,ux=[.125,.215,.35,.446,.526,.582],Dr=20,hp=new El,fx=new mt,up=null,fp=0,dp=0,pp=!1,Lr=(1+Math.sqrt(5))/2,qo=1/Lr,dx=[new D(-Lr,qo,0),new D(Lr,qo,0),new D(-qo,0,Lr),new D(qo,0,Lr),new D(0,Lr,-qo),new D(0,Lr,qo),new D(-1,1,-1),new D(1,1,-1),new D(-1,1,1),new D(1,1,1)],sw=new D,$o=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,i=.1,s=100,r={}){let{size:o=256,position:a=sw}=r;up=this._renderer.getRenderTarget(),fp=this._renderer.getActiveCubeFace(),dp=this._renderer.getActiveMipmapLevel(),pp=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(t,i,s,c,a),e>0&&this._blur(c,0,0,e),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=gx(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=mx(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(up,fp,dp),this._renderer.xr.enabled=pp,t.scissorTest=!1,wu(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Ar||t.mapping===Cr?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),up=this._renderer.getRenderTarget(),fp=this._renderer.getActiveCubeFace(),dp=this._renderer.getActiveMipmapLevel(),pp=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=e||this._allocateTargets();return this._textureToCubeUV(t,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,i={magFilter:Pn,minFilter:Pn,generateMipmaps:!1,type:Go,format:li,colorSpace:Mr,depthBuffer:!1},s=px(t,e,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=px(t,e,i);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=rw(r)),this._blurMaterial=ow(r,t,e)}return s}_compileMaterial(t){let e=new Et(this._lodPlanes[0],t);this._renderer.compile(e,hp)}_sceneToCubeUV(t,e,i,s,r){let c=new _n(90,1,e,i),l=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],u=this._renderer,f=u.autoClear,d=u.toneMapping;u.getClearColor(fx),u.toneMapping=ys,u.autoClear=!1,u.state.buffers.depth.getReversed()&&(u.setRenderTarget(s),u.clearDepth(),u.setRenderTarget(null));let y=new fe({name:"PMREM.Background",side:Nn,depthWrite:!1,depthTest:!1}),m=new Et(new Ln,y),p=!1,_=t.background;_?_.isColor&&(y.color.copy(_),t.background=null,p=!0):(y.color.copy(fx),p=!0);for(let M=0;M<6;M++){let v=M%3;v===0?(c.up.set(0,l[M],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x+h[M],r.y,r.z)):v===1?(c.up.set(0,0,l[M]),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y+h[M],r.z)):(c.up.set(0,l[M],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y,r.z+h[M]));let E=this._cubeSize;wu(s,v*E,M>2?E:0,E,E),u.setRenderTarget(s),p&&u.render(m,c),u.render(t,c)}m.geometry.dispose(),m.material.dispose(),u.toneMapping=d,u.autoClear=f,t.background=_}_textureToCubeUV(t,e){let i=this._renderer,s=t.mapping===Ar||t.mapping===Cr;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=gx()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=mx());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new Et(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;let c=this._cubeSize;wu(e,0,0,3*c,2*c),i.setRenderTarget(e),i.render(o,hp)}_applyPMREM(t){let e=this._renderer,i=e.autoClear;e.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=dx[(s-r-1)%dx.length];this._blur(t,r-1,r,o,a)}e.autoClear=i}_blur(t,e,i,s,r){let o=this._pingPongRenderTarget;this._halfBlur(t,o,e,i,s,"latitudinal",r),this._halfBlur(o,t,i,i,s,"longitudinal",r)}_halfBlur(t,e,i,s,r,o,a){let c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new Et(this._lodPlanes[s],l),f=l.uniforms,d=this._sizeLods[i]-1,g=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*Dr-1),y=r/g,m=isFinite(r)?1+Math.floor(h*y):Dr;m>Dr&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Dr}`);let p=[],_=0;for(let I=0;I<Dr;++I){let C=I/y,S=Math.exp(-C*C/2);p.push(S),I===0?_+=S:I<m&&(_+=2*S)}for(let I=0;I<p.length;I++)p[I]=p[I]/_;f.envMap.value=t.texture,f.samples.value=m,f.weights.value=p,f.latitudinal.value=o==="latitudinal",a&&(f.poleAxis.value=a);let{_lodMax:M}=this;f.dTheta.value=g,f.mipInt.value=M-i;let v=this._sizeLods[s],E=3*v*(s>M-Yo?s-M+Yo:0),T=4*(this._cubeSize-v);wu(e,E,T,3*v,2*v),c.setRenderTarget(e),c.render(u,hp)}};function rw(n){let t=[],e=[],i=[],s=n,r=n-Yo+1+ux.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);e.push(a);let c=1/a;o>n-Yo?c=ux[o-n+Yo-1]:o===0&&(c=0),i.push(c);let l=1/(a-2),h=-l,u=1+l,f=[h,h,u,h,u,u,h,h,u,u,h,u],d=6,g=6,y=3,m=2,p=1,_=new Float32Array(y*g*d),M=new Float32Array(m*g*d),v=new Float32Array(p*g*d);for(let T=0;T<d;T++){let I=T%3*2/3-1,C=T>2?0:-1,S=[I,C,0,I+2/3,C,0,I+2/3,C+1,0,I,C,0,I+2/3,C+1,0,I,C+1,0];_.set(S,y*g*T),M.set(f,m*g*T);let b=[T,T,T,T,T,T];v.set(b,p*g*T)}let E=new me;E.setAttribute("position",new _e(_,y)),E.setAttribute("uv",new _e(M,m)),E.setAttribute("faceIndex",new _e(v,p)),t.push(E),s>Yo&&s--}return{lodPlanes:t,sizeLods:e,sigmas:i}}function px(n,t,e){let i=new Vi(n,t,e);return i.texture.mapping=Il,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function wu(n,t,e,i,s){n.viewport.set(t,e,i,s),n.scissor.set(t,e,i,s)}function ow(n,t,e){let i=new Float32Array(Dr),s=new D(0,1,0);return new Hn({name:"SphericalGaussianBlur",defines:{n:Dr,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:wp(),fragmentShader:`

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
		`,blending:xs,depthTest:!1,depthWrite:!1})}function mx(){return new Hn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:wp(),fragmentShader:`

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
		`,blending:xs,depthTest:!1,depthWrite:!1})}function gx(){return new Hn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:wp(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:xs,depthTest:!1,depthWrite:!1})}function wp(){return`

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
	`}function aw(n){let t=new WeakMap,e=null;function i(a){if(a&&a.isTexture){let c=a.mapping,l=c===ko||c===kh,h=c===Ar||c===Cr;if(l||h){let u=t.get(a),f=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==f)return e===null&&(e=new $o(n)),u=l?e.fromEquirectangular(a,u):e.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),u.texture;if(u!==void 0)return u.texture;{let d=a.image;return l&&d&&d.height>0||h&&d&&s(d)?(e===null&&(e=new $o(n)),u=l?e.fromEquirectangular(a):e.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),a.addEventListener("dispose",r),u.texture):null}}}return a}function s(a){let c=0,l=6;for(let h=0;h<l;h++)a[h]!==void 0&&c++;return c===l}function r(a){let c=a.target;c.removeEventListener("dispose",r);let l=t.get(c);l!==void 0&&(t.delete(c),l.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:i,dispose:o}}function lw(n){let t={};function e(i){if(t[i]!==void 0)return t[i];let s;switch(i){case"WEBGL_depth_texture":s=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=n.getExtension(i)}return t[i]=s,s}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let s=e(i);return s===null&&Co("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function cw(n,t,e,i){let s={},r=new WeakMap;function o(u){let f=u.target;f.index!==null&&t.remove(f.index);for(let g in f.attributes)t.remove(f.attributes[g]);f.removeEventListener("dispose",o),delete s[f.id];let d=r.get(f);d&&(t.remove(d),r.delete(f)),i.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,e.memory.geometries--}function a(u,f){return s[f.id]===!0||(f.addEventListener("dispose",o),s[f.id]=!0,e.memory.geometries++),f}function c(u){let f=u.attributes;for(let d in f)t.update(f[d],n.ARRAY_BUFFER)}function l(u){let f=[],d=u.index,g=u.attributes.position,y=0;if(d!==null){let _=d.array;y=d.version;for(let M=0,v=_.length;M<v;M+=3){let E=_[M+0],T=_[M+1],I=_[M+2];f.push(E,T,T,I,I,E)}}else if(g!==void 0){let _=g.array;y=g.version;for(let M=0,v=_.length/3-1;M<v;M+=3){let E=M+0,T=M+1,I=M+2;f.push(E,T,T,I,I,E)}}else return;let m=new(sp(f)?nl:el)(f,1);m.version=y;let p=r.get(u);p&&t.remove(p),r.set(u,m)}function h(u){let f=r.get(u);if(f){let d=u.index;d!==null&&f.version<d.version&&l(u)}else l(u);return r.get(u)}return{get:a,update:c,getWireframeAttribute:h}}function hw(n,t,e){let i;function s(f){i=f}let r,o;function a(f){r=f.type,o=f.bytesPerElement}function c(f,d){n.drawElements(i,d,r,f*o),e.update(d,i,1)}function l(f,d,g){g!==0&&(n.drawElementsInstanced(i,d,r,f*o,g),e.update(d,i,g))}function h(f,d,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,d,0,r,f,0,g);let m=0;for(let p=0;p<g;p++)m+=d[p];e.update(m,i,1)}function u(f,d,g,y){if(g===0)return;let m=t.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<f.length;p++)l(f[p]/o,d[p],y[p]);else{m.multiDrawElementsInstancedWEBGL(i,d,0,r,f,0,y,0,g);let p=0;for(let _=0;_<g;_++)p+=d[_]*y[_];e.update(p,i,1)}}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function uw(n){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,a){switch(e.calls++,o){case n.TRIANGLES:e.triangles+=a*(r/3);break;case n.LINES:e.lines+=a*(r/2);break;case n.LINE_STRIP:e.lines+=a*(r-1);break;case n.LINE_LOOP:e.lines+=a*r;break;case n.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:i}}function fw(n,t,e){let i=new WeakMap,s=new Ae;function r(o,a,c){let l=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,f=i.get(a);if(f===void 0||f.count!==u){let S=function(){I.dispose(),i.delete(a),a.removeEventListener("dispose",S)};f!==void 0&&f.texture.dispose();let d=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,y=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],_=a.morphAttributes.color||[],M=0;d===!0&&(M=1),g===!0&&(M=2),y===!0&&(M=3);let v=a.attributes.position.count*M,E=1;v>t.maxTextureSize&&(E=Math.ceil(v/t.maxTextureSize),v=t.maxTextureSize);let T=new Float32Array(v*E*4*u),I=new tl(T,v,E,u);I.type=mi,I.needsUpdate=!0;let C=M*4;for(let b=0;b<u;b++){let P=m[b],N=p[b],V=_[b],G=v*E*4*b;for(let q=0;q<P.count;q++){let W=q*C;d===!0&&(s.fromBufferAttribute(P,q),T[G+W+0]=s.x,T[G+W+1]=s.y,T[G+W+2]=s.z,T[G+W+3]=0),g===!0&&(s.fromBufferAttribute(N,q),T[G+W+4]=s.x,T[G+W+5]=s.y,T[G+W+6]=s.z,T[G+W+7]=0),y===!0&&(s.fromBufferAttribute(V,q),T[G+W+8]=s.x,T[G+W+9]=s.y,T[G+W+10]=s.z,T[G+W+11]=V.itemSize===4?s.w:1)}}f={count:u,texture:I,size:new K(v,E)},i.set(a,f),a.addEventListener("dispose",S)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(n,"morphTexture",o.morphTexture,e);else{let d=0;for(let y=0;y<l.length;y++)d+=l[y];let g=a.morphTargetsRelative?1:1-d;c.getUniforms().setValue(n,"morphTargetBaseInfluence",g),c.getUniforms().setValue(n,"morphTargetInfluences",l)}c.getUniforms().setValue(n,"morphTargetsTexture",f.texture,e),c.getUniforms().setValue(n,"morphTargetsTextureSize",f.size)}return{update:r}}function dw(n,t,e,i){let s=new WeakMap;function r(c){let l=i.render.frame,h=c.geometry,u=t.get(c,h);if(s.get(u)!==l&&(t.update(u),s.set(u,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),s.get(c)!==l&&(e.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,n.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){let f=c.skeleton;s.get(f)!==l&&(f.update(),s.set(f,l))}return u}function o(){s=new WeakMap}function a(c){let l=c.target;l.removeEventListener("dispose",a),e.remove(l.instanceMatrix),l.instanceColor!==null&&e.remove(l.instanceColor)}return{update:r,dispose:o}}var Nx=new an,xx=new hl(1,1),Fx=new tl,zx=new ch,Bx=new sl,yx=[],_x=[],vx=new Float32Array(16),Mx=new Float32Array(9),bx=new Float32Array(4);function Jo(n,t,e){let i=n[0];if(i<=0||i>0)return n;let s=t*e,r=yx[s];if(r===void 0&&(r=new Float32Array(s),yx[s]=r),t!==0){i.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,n[o].toArray(r,a)}return r}function ln(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function cn(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function Au(n,t){let e=_x[t];e===void 0&&(e=new Int32Array(t),_x[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function pw(n,t){let e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function mw(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ln(e,t))return;n.uniform2fv(this.addr,t),cn(e,t)}}function gw(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(ln(e,t))return;n.uniform3fv(this.addr,t),cn(e,t)}}function xw(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ln(e,t))return;n.uniform4fv(this.addr,t),cn(e,t)}}function yw(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(ln(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),cn(e,t)}else{if(ln(e,i))return;bx.set(i),n.uniformMatrix2fv(this.addr,!1,bx),cn(e,i)}}function _w(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(ln(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),cn(e,t)}else{if(ln(e,i))return;Mx.set(i),n.uniformMatrix3fv(this.addr,!1,Mx),cn(e,i)}}function vw(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(ln(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),cn(e,t)}else{if(ln(e,i))return;vx.set(i),n.uniformMatrix4fv(this.addr,!1,vx),cn(e,i)}}function Mw(n,t){let e=this.cache;e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function bw(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ln(e,t))return;n.uniform2iv(this.addr,t),cn(e,t)}}function Sw(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(ln(e,t))return;n.uniform3iv(this.addr,t),cn(e,t)}}function ww(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ln(e,t))return;n.uniform4iv(this.addr,t),cn(e,t)}}function Tw(n,t){let e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function Ew(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ln(e,t))return;n.uniform2uiv(this.addr,t),cn(e,t)}}function Aw(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(ln(e,t))return;n.uniform3uiv(this.addr,t),cn(e,t)}}function Cw(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ln(e,t))return;n.uniform4uiv(this.addr,t),cn(e,t)}}function Rw(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?(xx.compareFunction=tp,r=xx):r=Nx,e.setTexture2D(t||r,s)}function Iw(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture3D(t||zx,s)}function Pw(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTextureCube(t||Bx,s)}function Lw(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture2DArray(t||Fx,s)}function Dw(n){switch(n){case 5126:return pw;case 35664:return mw;case 35665:return gw;case 35666:return xw;case 35674:return yw;case 35675:return _w;case 35676:return vw;case 5124:case 35670:return Mw;case 35667:case 35671:return bw;case 35668:case 35672:return Sw;case 35669:case 35673:return ww;case 5125:return Tw;case 36294:return Ew;case 36295:return Aw;case 36296:return Cw;case 35678:case 36198:case 36298:case 36306:case 35682:return Rw;case 35679:case 36299:case 36307:return Iw;case 35680:case 36300:case 36308:case 36293:return Pw;case 36289:case 36303:case 36311:case 36292:return Lw}}function Uw(n,t){n.uniform1fv(this.addr,t)}function Nw(n,t){let e=Jo(t,this.size,2);n.uniform2fv(this.addr,e)}function Fw(n,t){let e=Jo(t,this.size,3);n.uniform3fv(this.addr,e)}function zw(n,t){let e=Jo(t,this.size,4);n.uniform4fv(this.addr,e)}function Bw(n,t){let e=Jo(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function Ow(n,t){let e=Jo(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function kw(n,t){let e=Jo(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function Vw(n,t){n.uniform1iv(this.addr,t)}function Gw(n,t){n.uniform2iv(this.addr,t)}function Hw(n,t){n.uniform3iv(this.addr,t)}function Ww(n,t){n.uniform4iv(this.addr,t)}function Xw(n,t){n.uniform1uiv(this.addr,t)}function qw(n,t){n.uniform2uiv(this.addr,t)}function Yw(n,t){n.uniform3uiv(this.addr,t)}function Zw(n,t){n.uniform4uiv(this.addr,t)}function $w(n,t,e){let i=this.cache,s=t.length,r=Au(e,s);ln(i,r)||(n.uniform1iv(this.addr,r),cn(i,r));for(let o=0;o!==s;++o)e.setTexture2D(t[o]||Nx,r[o])}function Jw(n,t,e){let i=this.cache,s=t.length,r=Au(e,s);ln(i,r)||(n.uniform1iv(this.addr,r),cn(i,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||zx,r[o])}function Qw(n,t,e){let i=this.cache,s=t.length,r=Au(e,s);ln(i,r)||(n.uniform1iv(this.addr,r),cn(i,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||Bx,r[o])}function Kw(n,t,e){let i=this.cache,s=t.length,r=Au(e,s);ln(i,r)||(n.uniform1iv(this.addr,r),cn(i,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||Fx,r[o])}function jw(n){switch(n){case 5126:return Uw;case 35664:return Nw;case 35665:return Fw;case 35666:return zw;case 35674:return Bw;case 35675:return Ow;case 35676:return kw;case 5124:case 35670:return Vw;case 35667:case 35671:return Gw;case 35668:case 35672:return Hw;case 35669:case 35673:return Ww;case 5125:return Xw;case 36294:return qw;case 36295:return Yw;case 36296:return Zw;case 35678:case 36198:case 36298:case 36306:case 35682:return $w;case 35679:case 36299:case 36307:return Jw;case 35680:case 36300:case 36308:case 36293:return Qw;case 36289:case 36303:case 36311:case 36292:return Kw}}var gp=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=Dw(e.type)}},xp=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=jw(e.type)}},yp=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],i)}}},mp=/(\w+)(\])?(\[|\.)?/g;function Sx(n,t){n.seq.push(t),n.map[t.id]=t}function t2(n,t,e){let i=n.name,s=i.length;for(mp.lastIndex=0;;){let r=mp.exec(i),o=mp.lastIndex,a=r[1],c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===s){Sx(e,l===void 0?new gp(a,n,t):new xp(a,n,t));break}else{let u=e.map[a];u===void 0&&(u=new yp(a),Sx(e,u)),e=u}}}var Zo=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){let r=t.getActiveUniform(e,s),o=t.getUniformLocation(e,r.name);t2(r,o,this)}}setValue(t,e,i,s){let r=this.map[e];r!==void 0&&r.setValue(t,i,s)}setOptional(t,e,i){let s=e[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,e,i,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],c=i[a.id];c.needsUpdate!==!1&&a.setValue(t,c.value,s)}}static seqWithValue(t,e){let i=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&i.push(o)}return i}};function wx(n,t,e){let i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}var e2=37297,n2=0;function i2(n,t){let e=n.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;i.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return i.join(`
`)}var Tx=new jt;function s2(n){ue._getMatrix(Tx,ue.workingColorSpace,n);let t=`mat3( ${Tx.elements.map(e=>e.toFixed(4))} )`;switch(ue.getTransfer(n)){case Qa:return[t,"LinearTransferOETF"];case Te:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function Ex(n,t,e){let i=n.getShaderParameter(t,n.COMPILE_STATUS),r=(n.getShaderInfoLog(t)||"").trim();if(i&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+i2(n.getShaderSource(t),a)}else return r}function r2(n,t){let e=s2(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function o2(n,t){let e;switch(t){case zg:e="Linear";break;case Bg:e="Reinhard";break;case Og:e="Cineon";break;case Oh:e="ACESFilmic";break;case Vg:e="AgX";break;case Gg:e="Neutral";break;case kg:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Tu=new D;function a2(){ue.getLuminanceCoefficients(Tu);let n=Tu.x.toFixed(4),t=Tu.y.toFixed(4),e=Tu.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function l2(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Fl).join(`
`)}function c2(n){let t=[];for(let e in n){let i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function h2(n,t){let e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(t,s),o=r.name,a=1;r.type===n.FLOAT_MAT2&&(a=2),r.type===n.FLOAT_MAT3&&(a=3),r.type===n.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:n.getAttribLocation(t,o),locationSize:a}}return e}function Fl(n){return n!==""}function Ax(n,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Cx(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var u2=/^[ \t]*#include +<([\w\d./]+)>/gm;function _p(n){return n.replace(u2,d2)}var f2=new Map;function d2(n,t){let e=ie[t];if(e===void 0){let i=f2.get(t);if(i!==void 0)e=ie[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,i);else throw new Error("Can not resolve #include <"+t+">")}return _p(e)}var p2=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Rx(n){return n.replace(p2,m2)}function m2(n,t,e,i){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Ix(n){let t=`precision ${n.precision} float;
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
#define LOW_PRECISION`),t}function g2(n){let t="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===Rl?t="SHADOWMAP_TYPE_PCF":n.shadowMapType===gg?t="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===Xi&&(t="SHADOWMAP_TYPE_VSM"),t}function x2(n){let t="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case Ar:case Cr:t="ENVMAP_TYPE_CUBE";break;case Il:t="ENVMAP_TYPE_CUBE_UV";break}return t}function y2(n){let t="ENVMAP_MODE_REFLECTION";return n.envMap&&n.envMapMode===Cr&&(t="ENVMAP_MODE_REFRACTION"),t}function _2(n){let t="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case Wd:t="ENVMAP_BLENDING_MULTIPLY";break;case Ng:t="ENVMAP_BLENDING_MIX";break;case Fg:t="ENVMAP_BLENDING_ADD";break}return t}function v2(n){let t=n.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,i=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:i,maxMip:e}}function M2(n,t,e,i){let s=n.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,c=g2(e),l=x2(e),h=y2(e),u=_2(e),f=v2(e),d=l2(e),g=c2(r),y=s.createProgram(),m,p,_=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Fl).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Fl).join(`
`),p.length>0&&(p+=`
`)):(m=[Ix(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Fl).join(`
`),p=[Ix(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==ys?"#define TONE_MAPPING":"",e.toneMapping!==ys?ie.tonemapping_pars_fragment:"",e.toneMapping!==ys?o2("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",ie.colorspace_pars_fragment,r2("linearToOutputTexel",e.outputColorSpace),a2(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Fl).join(`
`)),o=_p(o),o=Ax(o,e),o=Cx(o,e),a=_p(a),a=Ax(a,e),a=Cx(a,e),o=Rx(o),a=Rx(a),e.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,m=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",e.glslVersion===np?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===np?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let M=_+m+o,v=_+p+a,E=wx(s,s.VERTEX_SHADER,M),T=wx(s,s.FRAGMENT_SHADER,v);s.attachShader(y,E),s.attachShader(y,T),e.index0AttributeName!==void 0?s.bindAttribLocation(y,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(y,0,"position"),s.linkProgram(y);function I(P){if(n.debug.checkShaderErrors){let N=s.getProgramInfoLog(y)||"",V=s.getShaderInfoLog(E)||"",G=s.getShaderInfoLog(T)||"",q=N.trim(),W=V.trim(),nt=G.trim(),O=!0,ut=!0;if(s.getProgramParameter(y,s.LINK_STATUS)===!1)if(O=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,y,E,T);else{let xt=Ex(s,E,"vertex"),_t=Ex(s,T,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(y,s.VALIDATE_STATUS)+`

Material Name: `+P.name+`
Material Type: `+P.type+`

Program Info Log: `+q+`
`+xt+`
`+_t)}else q!==""?console.warn("THREE.WebGLProgram: Program Info Log:",q):(W===""||nt==="")&&(ut=!1);ut&&(P.diagnostics={runnable:O,programLog:q,vertexShader:{log:W,prefix:m},fragmentShader:{log:nt,prefix:p}})}s.deleteShader(E),s.deleteShader(T),C=new Zo(s,y),S=h2(s,y)}let C;this.getUniforms=function(){return C===void 0&&I(this),C};let S;this.getAttributes=function(){return S===void 0&&I(this),S};let b=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return b===!1&&(b=s.getProgramParameter(y,e2)),b},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(y),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=n2++,this.cacheKey=t,this.usedTimes=1,this.program=y,this.vertexShader=E,this.fragmentShader=T,this}var b2=0,vp=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,i=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(i),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new Mp(t),e.set(t,i)),i}},Mp=class{constructor(t){this.id=b2++,this.code=t,this.usedTimes=0}};function S2(n,t,e,i,s,r,o){let a=new Io,c=new vp,l=new Set,h=[],u=s.logarithmicDepthBuffer,f=s.vertexTextures,d=s.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function y(S){return l.add(S),S===0?"uv":`uv${S}`}function m(S,b,P,N,V){let G=N.fog,q=V.geometry,W=S.isMeshStandardMaterial?N.environment:null,nt=(S.isMeshStandardMaterial?e:t).get(S.envMap||W),O=nt&&nt.mapping===Il?nt.image.height:null,ut=g[S.type];S.precision!==null&&(d=s.getMaxPrecision(S.precision),d!==S.precision&&console.warn("THREE.WebGLProgram.getParameters:",S.precision,"not supported, using",d,"instead."));let xt=q.morphAttributes.position||q.morphAttributes.normal||q.morphAttributes.color,_t=xt!==void 0?xt.length:0,Nt=0;q.morphAttributes.position!==void 0&&(Nt=1),q.morphAttributes.normal!==void 0&&(Nt=2),q.morphAttributes.color!==void 0&&(Nt=3);let te,Se,he,$;if(ut){let Me=Yi[ut];te=Me.vertexShader,Se=Me.fragmentShader}else te=S.vertexShader,Se=S.fragmentShader,c.update(S),he=c.getVertexShaderID(S),$=c.getFragmentShaderID(S);let rt=n.getRenderTarget(),wt=n.state.buffers.depth.getReversed(),zt=V.isInstancedMesh===!0,Rt=V.isBatchedMesh===!0,oe=!!S.map,Fe=!!S.matcap,L=!!nt,st=!!S.aoMap,tt=!!S.lightMap,Q=!!S.bumpMap,J=!!S.normalMap,dt=!!S.displacementMap,ot=!!S.emissiveMap,pt=!!S.metalnessMap,Qt=!!S.roughnessMap,Jt=S.anisotropy>0,R=S.clearcoat>0,w=S.dispersion>0,k=S.iridescence>0,Y=S.sheen>0,it=S.transmission>0,Z=Jt&&!!S.anisotropyMap,Dt=R&&!!S.clearcoatMap,ft=R&&!!S.clearcoatNormalMap,It=R&&!!S.clearcoatRoughnessMap,Pt=k&&!!S.iridescenceMap,at=k&&!!S.iridescenceThicknessMap,bt=Y&&!!S.sheenColorMap,Xt=Y&&!!S.sheenRoughnessMap,Ut=!!S.specularMap,vt=!!S.specularColorMap,ee=!!S.specularIntensityMap,U=it&&!!S.transmissionMap,ht=it&&!!S.thicknessMap,gt=!!S.gradientMap,Tt=!!S.alphaMap,lt=S.alphaTest>0,et=!!S.alphaHash,Lt=!!S.extensions,Kt=ys;S.toneMapped&&(rt===null||rt.isXRRenderTarget===!0)&&(Kt=n.toneMapping);let ze={shaderID:ut,shaderType:S.type,shaderName:S.name,vertexShader:te,fragmentShader:Se,defines:S.defines,customVertexShaderID:he,customFragmentShaderID:$,isRawShaderMaterial:S.isRawShaderMaterial===!0,glslVersion:S.glslVersion,precision:d,batching:Rt,batchingColor:Rt&&V._colorsTexture!==null,instancing:zt,instancingColor:zt&&V.instanceColor!==null,instancingMorph:zt&&V.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:rt===null?n.outputColorSpace:rt.isXRRenderTarget===!0?rt.texture.colorSpace:Mr,alphaToCoverage:!!S.alphaToCoverage,map:oe,matcap:Fe,envMap:L,envMapMode:L&&nt.mapping,envMapCubeUVHeight:O,aoMap:st,lightMap:tt,bumpMap:Q,normalMap:J,displacementMap:f&&dt,emissiveMap:ot,normalMapObjectSpace:J&&S.normalMapType===Yg,normalMapTangentSpace:J&&S.normalMapType===jd,metalnessMap:pt,roughnessMap:Qt,anisotropy:Jt,anisotropyMap:Z,clearcoat:R,clearcoatMap:Dt,clearcoatNormalMap:ft,clearcoatRoughnessMap:It,dispersion:w,iridescence:k,iridescenceMap:Pt,iridescenceThicknessMap:at,sheen:Y,sheenColorMap:bt,sheenRoughnessMap:Xt,specularMap:Ut,specularColorMap:vt,specularIntensityMap:ee,transmission:it,transmissionMap:U,thicknessMap:ht,gradientMap:gt,opaque:S.transparent===!1&&S.blending===_r&&S.alphaToCoverage===!1,alphaMap:Tt,alphaTest:lt,alphaHash:et,combine:S.combine,mapUv:oe&&y(S.map.channel),aoMapUv:st&&y(S.aoMap.channel),lightMapUv:tt&&y(S.lightMap.channel),bumpMapUv:Q&&y(S.bumpMap.channel),normalMapUv:J&&y(S.normalMap.channel),displacementMapUv:dt&&y(S.displacementMap.channel),emissiveMapUv:ot&&y(S.emissiveMap.channel),metalnessMapUv:pt&&y(S.metalnessMap.channel),roughnessMapUv:Qt&&y(S.roughnessMap.channel),anisotropyMapUv:Z&&y(S.anisotropyMap.channel),clearcoatMapUv:Dt&&y(S.clearcoatMap.channel),clearcoatNormalMapUv:ft&&y(S.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:It&&y(S.clearcoatRoughnessMap.channel),iridescenceMapUv:Pt&&y(S.iridescenceMap.channel),iridescenceThicknessMapUv:at&&y(S.iridescenceThicknessMap.channel),sheenColorMapUv:bt&&y(S.sheenColorMap.channel),sheenRoughnessMapUv:Xt&&y(S.sheenRoughnessMap.channel),specularMapUv:Ut&&y(S.specularMap.channel),specularColorMapUv:vt&&y(S.specularColorMap.channel),specularIntensityMapUv:ee&&y(S.specularIntensityMap.channel),transmissionMapUv:U&&y(S.transmissionMap.channel),thicknessMapUv:ht&&y(S.thicknessMap.channel),alphaMapUv:Tt&&y(S.alphaMap.channel),vertexTangents:!!q.attributes.tangent&&(J||Jt),vertexColors:S.vertexColors,vertexAlphas:S.vertexColors===!0&&!!q.attributes.color&&q.attributes.color.itemSize===4,pointsUvs:V.isPoints===!0&&!!q.attributes.uv&&(oe||Tt),fog:!!G,useFog:S.fog===!0,fogExp2:!!G&&G.isFogExp2,flatShading:S.flatShading===!0&&S.wireframe===!1,sizeAttenuation:S.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:wt,skinning:V.isSkinnedMesh===!0,morphTargets:q.morphAttributes.position!==void 0,morphNormals:q.morphAttributes.normal!==void 0,morphColors:q.morphAttributes.color!==void 0,morphTargetsCount:_t,morphTextureStride:Nt,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbes:b.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:S.dithering,shadowMapEnabled:n.shadowMap.enabled&&P.length>0,shadowMapType:n.shadowMap.type,toneMapping:Kt,decodeVideoTexture:oe&&S.map.isVideoTexture===!0&&ue.getTransfer(S.map.colorSpace)===Te,decodeVideoTextureEmissive:ot&&S.emissiveMap.isVideoTexture===!0&&ue.getTransfer(S.emissiveMap.colorSpace)===Te,premultipliedAlpha:S.premultipliedAlpha,doubleSided:S.side===be,flipSided:S.side===Nn,useDepthPacking:S.depthPacking>=0,depthPacking:S.depthPacking||0,index0AttributeName:S.index0AttributeName,extensionClipCullDistance:Lt&&S.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Lt&&S.extensions.multiDraw===!0||Rt)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:S.customProgramCacheKey()};return ze.vertexUv1s=l.has(1),ze.vertexUv2s=l.has(2),ze.vertexUv3s=l.has(3),l.clear(),ze}function p(S){let b=[];if(S.shaderID?b.push(S.shaderID):(b.push(S.customVertexShaderID),b.push(S.customFragmentShaderID)),S.defines!==void 0)for(let P in S.defines)b.push(P),b.push(S.defines[P]);return S.isRawShaderMaterial===!1&&(_(b,S),M(b,S),b.push(n.outputColorSpace)),b.push(S.customProgramCacheKey),b.join()}function _(S,b){S.push(b.precision),S.push(b.outputColorSpace),S.push(b.envMapMode),S.push(b.envMapCubeUVHeight),S.push(b.mapUv),S.push(b.alphaMapUv),S.push(b.lightMapUv),S.push(b.aoMapUv),S.push(b.bumpMapUv),S.push(b.normalMapUv),S.push(b.displacementMapUv),S.push(b.emissiveMapUv),S.push(b.metalnessMapUv),S.push(b.roughnessMapUv),S.push(b.anisotropyMapUv),S.push(b.clearcoatMapUv),S.push(b.clearcoatNormalMapUv),S.push(b.clearcoatRoughnessMapUv),S.push(b.iridescenceMapUv),S.push(b.iridescenceThicknessMapUv),S.push(b.sheenColorMapUv),S.push(b.sheenRoughnessMapUv),S.push(b.specularMapUv),S.push(b.specularColorMapUv),S.push(b.specularIntensityMapUv),S.push(b.transmissionMapUv),S.push(b.thicknessMapUv),S.push(b.combine),S.push(b.fogExp2),S.push(b.sizeAttenuation),S.push(b.morphTargetsCount),S.push(b.morphAttributeCount),S.push(b.numDirLights),S.push(b.numPointLights),S.push(b.numSpotLights),S.push(b.numSpotLightMaps),S.push(b.numHemiLights),S.push(b.numRectAreaLights),S.push(b.numDirLightShadows),S.push(b.numPointLightShadows),S.push(b.numSpotLightShadows),S.push(b.numSpotLightShadowsWithMaps),S.push(b.numLightProbes),S.push(b.shadowMapType),S.push(b.toneMapping),S.push(b.numClippingPlanes),S.push(b.numClipIntersection),S.push(b.depthPacking)}function M(S,b){a.disableAll(),b.supportsVertexTextures&&a.enable(0),b.instancing&&a.enable(1),b.instancingColor&&a.enable(2),b.instancingMorph&&a.enable(3),b.matcap&&a.enable(4),b.envMap&&a.enable(5),b.normalMapObjectSpace&&a.enable(6),b.normalMapTangentSpace&&a.enable(7),b.clearcoat&&a.enable(8),b.iridescence&&a.enable(9),b.alphaTest&&a.enable(10),b.vertexColors&&a.enable(11),b.vertexAlphas&&a.enable(12),b.vertexUv1s&&a.enable(13),b.vertexUv2s&&a.enable(14),b.vertexUv3s&&a.enable(15),b.vertexTangents&&a.enable(16),b.anisotropy&&a.enable(17),b.alphaHash&&a.enable(18),b.batching&&a.enable(19),b.dispersion&&a.enable(20),b.batchingColor&&a.enable(21),b.gradientMap&&a.enable(22),S.push(a.mask),a.disableAll(),b.fog&&a.enable(0),b.useFog&&a.enable(1),b.flatShading&&a.enable(2),b.logarithmicDepthBuffer&&a.enable(3),b.reversedDepthBuffer&&a.enable(4),b.skinning&&a.enable(5),b.morphTargets&&a.enable(6),b.morphNormals&&a.enable(7),b.morphColors&&a.enable(8),b.premultipliedAlpha&&a.enable(9),b.shadowMapEnabled&&a.enable(10),b.doubleSided&&a.enable(11),b.flipSided&&a.enable(12),b.useDepthPacking&&a.enable(13),b.dithering&&a.enable(14),b.transmission&&a.enable(15),b.sheen&&a.enable(16),b.opaque&&a.enable(17),b.pointsUvs&&a.enable(18),b.decodeVideoTexture&&a.enable(19),b.decodeVideoTextureEmissive&&a.enable(20),b.alphaToCoverage&&a.enable(21),S.push(a.mask)}function v(S){let b=g[S.type],P;if(b){let N=Yi[b];P=sx.clone(N.uniforms)}else P=S.uniforms;return P}function E(S,b){let P;for(let N=0,V=h.length;N<V;N++){let G=h[N];if(G.cacheKey===b){P=G,++P.usedTimes;break}}return P===void 0&&(P=new M2(n,b,S,r),h.push(P)),P}function T(S){if(--S.usedTimes===0){let b=h.indexOf(S);h[b]=h[h.length-1],h.pop(),S.destroy()}}function I(S){c.remove(S)}function C(){c.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:v,acquireProgram:E,releaseProgram:T,releaseShaderCache:I,programs:h,dispose:C}}function w2(){let n=new WeakMap;function t(o){return n.has(o)}function e(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function s(o,a,c){n.get(o)[a]=c}function r(){n=new WeakMap}return{has:t,get:e,remove:i,update:s,dispose:r}}function T2(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.z!==t.z?n.z-t.z:n.id-t.id}function Px(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function Lx(){let n=[],t=0,e=[],i=[],s=[];function r(){t=0,e.length=0,i.length=0,s.length=0}function o(u,f,d,g,y,m){let p=n[t];return p===void 0?(p={id:u.id,object:u,geometry:f,material:d,groupOrder:g,renderOrder:u.renderOrder,z:y,group:m},n[t]=p):(p.id=u.id,p.object=u,p.geometry=f,p.material=d,p.groupOrder=g,p.renderOrder=u.renderOrder,p.z=y,p.group=m),t++,p}function a(u,f,d,g,y,m){let p=o(u,f,d,g,y,m);d.transmission>0?i.push(p):d.transparent===!0?s.push(p):e.push(p)}function c(u,f,d,g,y,m){let p=o(u,f,d,g,y,m);d.transmission>0?i.unshift(p):d.transparent===!0?s.unshift(p):e.unshift(p)}function l(u,f){e.length>1&&e.sort(u||T2),i.length>1&&i.sort(f||Px),s.length>1&&s.sort(f||Px)}function h(){for(let u=t,f=n.length;u<f;u++){let d=n[u];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:e,transmissive:i,transparent:s,init:r,push:a,unshift:c,finish:h,sort:l}}function E2(){let n=new WeakMap;function t(i,s){let r=n.get(i),o;return r===void 0?(o=new Lx,n.set(i,[o])):s>=r.length?(o=new Lx,r.push(o)):o=r[s],o}function e(){n=new WeakMap}return{get:t,dispose:e}}function A2(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new D,color:new mt};break;case"SpotLight":e={position:new D,direction:new D,color:new mt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new D,color:new mt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new D,skyColor:new mt,groundColor:new mt};break;case"RectAreaLight":e={color:new mt,position:new D,halfWidth:new D,halfHeight:new D};break}return n[t.id]=e,e}}}function C2(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new K};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new K};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new K,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}var R2=0;function I2(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function P2(n){let t=new A2,e=C2(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)i.probe.push(new D);let s=new D,r=new se,o=new se;function a(l){let h=0,u=0,f=0;for(let S=0;S<9;S++)i.probe[S].set(0,0,0);let d=0,g=0,y=0,m=0,p=0,_=0,M=0,v=0,E=0,T=0,I=0;l.sort(I2);for(let S=0,b=l.length;S<b;S++){let P=l[S],N=P.color,V=P.intensity,G=P.distance,q=P.shadow&&P.shadow.map?P.shadow.map.texture:null;if(P.isAmbientLight)h+=N.r*V,u+=N.g*V,f+=N.b*V;else if(P.isLightProbe){for(let W=0;W<9;W++)i.probe[W].addScaledVector(P.sh.coefficients[W],V);I++}else if(P.isDirectionalLight){let W=t.get(P);if(W.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let nt=P.shadow,O=e.get(P);O.shadowIntensity=nt.intensity,O.shadowBias=nt.bias,O.shadowNormalBias=nt.normalBias,O.shadowRadius=nt.radius,O.shadowMapSize=nt.mapSize,i.directionalShadow[d]=O,i.directionalShadowMap[d]=q,i.directionalShadowMatrix[d]=P.shadow.matrix,_++}i.directional[d]=W,d++}else if(P.isSpotLight){let W=t.get(P);W.position.setFromMatrixPosition(P.matrixWorld),W.color.copy(N).multiplyScalar(V),W.distance=G,W.coneCos=Math.cos(P.angle),W.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),W.decay=P.decay,i.spot[y]=W;let nt=P.shadow;if(P.map&&(i.spotLightMap[E]=P.map,E++,nt.updateMatrices(P),P.castShadow&&T++),i.spotLightMatrix[y]=nt.matrix,P.castShadow){let O=e.get(P);O.shadowIntensity=nt.intensity,O.shadowBias=nt.bias,O.shadowNormalBias=nt.normalBias,O.shadowRadius=nt.radius,O.shadowMapSize=nt.mapSize,i.spotShadow[y]=O,i.spotShadowMap[y]=q,v++}y++}else if(P.isRectAreaLight){let W=t.get(P);W.color.copy(N).multiplyScalar(V),W.halfWidth.set(P.width*.5,0,0),W.halfHeight.set(0,P.height*.5,0),i.rectArea[m]=W,m++}else if(P.isPointLight){let W=t.get(P);if(W.color.copy(P.color).multiplyScalar(P.intensity),W.distance=P.distance,W.decay=P.decay,P.castShadow){let nt=P.shadow,O=e.get(P);O.shadowIntensity=nt.intensity,O.shadowBias=nt.bias,O.shadowNormalBias=nt.normalBias,O.shadowRadius=nt.radius,O.shadowMapSize=nt.mapSize,O.shadowCameraNear=nt.camera.near,O.shadowCameraFar=nt.camera.far,i.pointShadow[g]=O,i.pointShadowMap[g]=q,i.pointShadowMatrix[g]=P.shadow.matrix,M++}i.point[g]=W,g++}else if(P.isHemisphereLight){let W=t.get(P);W.skyColor.copy(P.color).multiplyScalar(V),W.groundColor.copy(P.groundColor).multiplyScalar(V),i.hemi[p]=W,p++}}m>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=yt.LTC_FLOAT_1,i.rectAreaLTC2=yt.LTC_FLOAT_2):(i.rectAreaLTC1=yt.LTC_HALF_1,i.rectAreaLTC2=yt.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=u,i.ambient[2]=f;let C=i.hash;(C.directionalLength!==d||C.pointLength!==g||C.spotLength!==y||C.rectAreaLength!==m||C.hemiLength!==p||C.numDirectionalShadows!==_||C.numPointShadows!==M||C.numSpotShadows!==v||C.numSpotMaps!==E||C.numLightProbes!==I)&&(i.directional.length=d,i.spot.length=y,i.rectArea.length=m,i.point.length=g,i.hemi.length=p,i.directionalShadow.length=_,i.directionalShadowMap.length=_,i.pointShadow.length=M,i.pointShadowMap.length=M,i.spotShadow.length=v,i.spotShadowMap.length=v,i.directionalShadowMatrix.length=_,i.pointShadowMatrix.length=M,i.spotLightMatrix.length=v+E-T,i.spotLightMap.length=E,i.numSpotLightShadowsWithMaps=T,i.numLightProbes=I,C.directionalLength=d,C.pointLength=g,C.spotLength=y,C.rectAreaLength=m,C.hemiLength=p,C.numDirectionalShadows=_,C.numPointShadows=M,C.numSpotShadows=v,C.numSpotMaps=E,C.numLightProbes=I,i.version=R2++)}function c(l,h){let u=0,f=0,d=0,g=0,y=0,m=h.matrixWorldInverse;for(let p=0,_=l.length;p<_;p++){let M=l[p];if(M.isDirectionalLight){let v=i.directional[u];v.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(m),u++}else if(M.isSpotLight){let v=i.spot[d];v.position.setFromMatrixPosition(M.matrixWorld),v.position.applyMatrix4(m),v.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(m),d++}else if(M.isRectAreaLight){let v=i.rectArea[g];v.position.setFromMatrixPosition(M.matrixWorld),v.position.applyMatrix4(m),o.identity(),r.copy(M.matrixWorld),r.premultiply(m),o.extractRotation(r),v.halfWidth.set(M.width*.5,0,0),v.halfHeight.set(0,M.height*.5,0),v.halfWidth.applyMatrix4(o),v.halfHeight.applyMatrix4(o),g++}else if(M.isPointLight){let v=i.point[f];v.position.setFromMatrixPosition(M.matrixWorld),v.position.applyMatrix4(m),f++}else if(M.isHemisphereLight){let v=i.hemi[y];v.direction.setFromMatrixPosition(M.matrixWorld),v.direction.transformDirection(m),y++}}}return{setup:a,setupView:c,state:i}}function Dx(n){let t=new P2(n),e=[],i=[];function s(h){l.camera=h,e.length=0,i.length=0}function r(h){e.push(h)}function o(h){i.push(h)}function a(){t.setup(e)}function c(h){t.setupView(e,h)}let l={lightsArray:e,shadowsArray:i,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:a,setupLightsView:c,pushLight:r,pushShadow:o}}function L2(n){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new Dx(n),t.set(s,[a])):r>=o.length?(a=new Dx(n),o.push(a)):a=o[r],a}function i(){t=new WeakMap}return{get:e,dispose:i}}var D2=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,U2=`uniform sampler2D shadow_pass;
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
}`;function N2(n,t,e){let i=new No,s=new K,r=new K,o=new Ae,a=new _h({depthPacking:qg}),c=new vh,l={},h=e.maxTextureSize,u={[fs]:Nn,[Nn]:fs,[be]:be},f=new Hn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new K},radius:{value:4}},vertexShader:D2,fragmentShader:U2}),d=f.clone();d.defines.HORIZONTAL_PASS=1;let g=new me;g.setAttribute("position",new _e(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let y=new Et(g,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Rl;let p=this.type;this.render=function(T,I,C){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||T.length===0)return;let S=n.getRenderTarget(),b=n.getActiveCubeFace(),P=n.getActiveMipmapLevel(),N=n.state;N.setBlending(xs),N.buffers.depth.getReversed()===!0?N.buffers.color.setClear(0,0,0,0):N.buffers.color.setClear(1,1,1,1),N.buffers.depth.setTest(!0),N.setScissorTest(!1);let V=p!==Xi&&this.type===Xi,G=p===Xi&&this.type!==Xi;for(let q=0,W=T.length;q<W;q++){let nt=T[q],O=nt.shadow;if(O===void 0){console.warn("THREE.WebGLShadowMap:",nt,"has no shadow.");continue}if(O.autoUpdate===!1&&O.needsUpdate===!1)continue;s.copy(O.mapSize);let ut=O.getFrameExtents();if(s.multiply(ut),r.copy(O.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/ut.x),s.x=r.x*ut.x,O.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/ut.y),s.y=r.y*ut.y,O.mapSize.y=r.y)),O.map===null||V===!0||G===!0){let _t=this.type!==Xi?{minFilter:Gn,magFilter:Gn}:{};O.map!==null&&O.map.dispose(),O.map=new Vi(s.x,s.y,_t),O.map.texture.name=nt.name+".shadowMap",O.camera.updateProjectionMatrix()}n.setRenderTarget(O.map),n.clear();let xt=O.getViewportCount();for(let _t=0;_t<xt;_t++){let Nt=O.getViewport(_t);o.set(r.x*Nt.x,r.y*Nt.y,r.x*Nt.z,r.y*Nt.w),N.viewport(o),O.updateMatrices(nt,_t),i=O.getFrustum(),v(I,C,O.camera,nt,this.type)}O.isPointLightShadow!==!0&&this.type===Xi&&_(O,C),O.needsUpdate=!1}p=this.type,m.needsUpdate=!1,n.setRenderTarget(S,b,P)};function _(T,I){let C=t.update(y);f.defines.VSM_SAMPLES!==T.blurSamples&&(f.defines.VSM_SAMPLES=T.blurSamples,d.defines.VSM_SAMPLES=T.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),T.mapPass===null&&(T.mapPass=new Vi(s.x,s.y)),f.uniforms.shadow_pass.value=T.map.texture,f.uniforms.resolution.value=T.mapSize,f.uniforms.radius.value=T.radius,n.setRenderTarget(T.mapPass),n.clear(),n.renderBufferDirect(I,null,C,f,y,null),d.uniforms.shadow_pass.value=T.mapPass.texture,d.uniforms.resolution.value=T.mapSize,d.uniforms.radius.value=T.radius,n.setRenderTarget(T.map),n.clear(),n.renderBufferDirect(I,null,C,d,y,null)}function M(T,I,C,S){let b=null,P=C.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(P!==void 0)b=P;else if(b=C.isPointLight===!0?c:a,n.localClippingEnabled&&I.clipShadows===!0&&Array.isArray(I.clippingPlanes)&&I.clippingPlanes.length!==0||I.displacementMap&&I.displacementScale!==0||I.alphaMap&&I.alphaTest>0||I.map&&I.alphaTest>0||I.alphaToCoverage===!0){let N=b.uuid,V=I.uuid,G=l[N];G===void 0&&(G={},l[N]=G);let q=G[V];q===void 0&&(q=b.clone(),G[V]=q,I.addEventListener("dispose",E)),b=q}if(b.visible=I.visible,b.wireframe=I.wireframe,S===Xi?b.side=I.shadowSide!==null?I.shadowSide:I.side:b.side=I.shadowSide!==null?I.shadowSide:u[I.side],b.alphaMap=I.alphaMap,b.alphaTest=I.alphaToCoverage===!0?.5:I.alphaTest,b.map=I.map,b.clipShadows=I.clipShadows,b.clippingPlanes=I.clippingPlanes,b.clipIntersection=I.clipIntersection,b.displacementMap=I.displacementMap,b.displacementScale=I.displacementScale,b.displacementBias=I.displacementBias,b.wireframeLinewidth=I.wireframeLinewidth,b.linewidth=I.linewidth,C.isPointLight===!0&&b.isMeshDistanceMaterial===!0){let N=n.properties.get(b);N.light=C}return b}function v(T,I,C,S,b){if(T.visible===!1)return;if(T.layers.test(I.layers)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&b===Xi)&&(!T.frustumCulled||i.intersectsObject(T))){T.modelViewMatrix.multiplyMatrices(C.matrixWorldInverse,T.matrixWorld);let V=t.update(T),G=T.material;if(Array.isArray(G)){let q=V.groups;for(let W=0,nt=q.length;W<nt;W++){let O=q[W],ut=G[O.materialIndex];if(ut&&ut.visible){let xt=M(T,ut,S,b);T.onBeforeShadow(n,T,I,C,V,xt,O),n.renderBufferDirect(C,null,V,xt,T,O),T.onAfterShadow(n,T,I,C,V,xt,O)}}}else if(G.visible){let q=M(T,G,S,b);T.onBeforeShadow(n,T,I,C,V,q,null),n.renderBufferDirect(C,null,V,q,T,null),T.onAfterShadow(n,T,I,C,V,q,null)}}let N=T.children;for(let V=0,G=N.length;V<G;V++)v(N[V],I,C,S,b)}function E(T){T.target.removeEventListener("dispose",E);for(let C in l){let S=l[C],b=T.target.uuid;b in S&&(S[b].dispose(),delete S[b])}}}var F2={[Lh]:Dh,[Uh]:zh,[Nh]:Bh,[vr]:Fh,[Dh]:Lh,[zh]:Uh,[Bh]:Nh,[Fh]:vr};function z2(n,t){function e(){let U=!1,ht=new Ae,gt=null,Tt=new Ae(0,0,0,0);return{setMask:function(lt){gt!==lt&&!U&&(n.colorMask(lt,lt,lt,lt),gt=lt)},setLocked:function(lt){U=lt},setClear:function(lt,et,Lt,Kt,ze){ze===!0&&(lt*=Kt,et*=Kt,Lt*=Kt),ht.set(lt,et,Lt,Kt),Tt.equals(ht)===!1&&(n.clearColor(lt,et,Lt,Kt),Tt.copy(ht))},reset:function(){U=!1,gt=null,Tt.set(-1,0,0,0)}}}function i(){let U=!1,ht=!1,gt=null,Tt=null,lt=null;return{setReversed:function(et){if(ht!==et){let Lt=t.get("EXT_clip_control");et?Lt.clipControlEXT(Lt.LOWER_LEFT_EXT,Lt.ZERO_TO_ONE_EXT):Lt.clipControlEXT(Lt.LOWER_LEFT_EXT,Lt.NEGATIVE_ONE_TO_ONE_EXT),ht=et;let Kt=lt;lt=null,this.setClear(Kt)}},getReversed:function(){return ht},setTest:function(et){et?rt(n.DEPTH_TEST):wt(n.DEPTH_TEST)},setMask:function(et){gt!==et&&!U&&(n.depthMask(et),gt=et)},setFunc:function(et){if(ht&&(et=F2[et]),Tt!==et){switch(et){case Lh:n.depthFunc(n.NEVER);break;case Dh:n.depthFunc(n.ALWAYS);break;case Uh:n.depthFunc(n.LESS);break;case vr:n.depthFunc(n.LEQUAL);break;case Nh:n.depthFunc(n.EQUAL);break;case Fh:n.depthFunc(n.GEQUAL);break;case zh:n.depthFunc(n.GREATER);break;case Bh:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}Tt=et}},setLocked:function(et){U=et},setClear:function(et){lt!==et&&(ht&&(et=1-et),n.clearDepth(et),lt=et)},reset:function(){U=!1,gt=null,Tt=null,lt=null,ht=!1}}}function s(){let U=!1,ht=null,gt=null,Tt=null,lt=null,et=null,Lt=null,Kt=null,ze=null;return{setTest:function(Me){U||(Me?rt(n.STENCIL_TEST):wt(n.STENCIL_TEST))},setMask:function(Me){ht!==Me&&!U&&(n.stencilMask(Me),ht=Me)},setFunc:function(Me,ss,ki){(gt!==Me||Tt!==ss||lt!==ki)&&(n.stencilFunc(Me,ss,ki),gt=Me,Tt=ss,lt=ki)},setOp:function(Me,ss,ki){(et!==Me||Lt!==ss||Kt!==ki)&&(n.stencilOp(Me,ss,ki),et=Me,Lt=ss,Kt=ki)},setLocked:function(Me){U=Me},setClear:function(Me){ze!==Me&&(n.clearStencil(Me),ze=Me)},reset:function(){U=!1,ht=null,gt=null,Tt=null,lt=null,et=null,Lt=null,Kt=null,ze=null}}}let r=new e,o=new i,a=new s,c=new WeakMap,l=new WeakMap,h={},u={},f=new WeakMap,d=[],g=null,y=!1,m=null,p=null,_=null,M=null,v=null,E=null,T=null,I=new mt(0,0,0),C=0,S=!1,b=null,P=null,N=null,V=null,G=null,q=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),W=!1,nt=0,O=n.getParameter(n.VERSION);O.indexOf("WebGL")!==-1?(nt=parseFloat(/^WebGL (\d)/.exec(O)[1]),W=nt>=1):O.indexOf("OpenGL ES")!==-1&&(nt=parseFloat(/^OpenGL ES (\d)/.exec(O)[1]),W=nt>=2);let ut=null,xt={},_t=n.getParameter(n.SCISSOR_BOX),Nt=n.getParameter(n.VIEWPORT),te=new Ae().fromArray(_t),Se=new Ae().fromArray(Nt);function he(U,ht,gt,Tt){let lt=new Uint8Array(4),et=n.createTexture();n.bindTexture(U,et),n.texParameteri(U,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(U,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Lt=0;Lt<gt;Lt++)U===n.TEXTURE_3D||U===n.TEXTURE_2D_ARRAY?n.texImage3D(ht,0,n.RGBA,1,1,Tt,0,n.RGBA,n.UNSIGNED_BYTE,lt):n.texImage2D(ht+Lt,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,lt);return et}let $={};$[n.TEXTURE_2D]=he(n.TEXTURE_2D,n.TEXTURE_2D,1),$[n.TEXTURE_CUBE_MAP]=he(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),$[n.TEXTURE_2D_ARRAY]=he(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),$[n.TEXTURE_3D]=he(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),rt(n.DEPTH_TEST),o.setFunc(vr),Q(!1),J(kd),rt(n.CULL_FACE),st(xs);function rt(U){h[U]!==!0&&(n.enable(U),h[U]=!0)}function wt(U){h[U]!==!1&&(n.disable(U),h[U]=!1)}function zt(U,ht){return u[U]!==ht?(n.bindFramebuffer(U,ht),u[U]=ht,U===n.DRAW_FRAMEBUFFER&&(u[n.FRAMEBUFFER]=ht),U===n.FRAMEBUFFER&&(u[n.DRAW_FRAMEBUFFER]=ht),!0):!1}function Rt(U,ht){let gt=d,Tt=!1;if(U){gt=f.get(ht),gt===void 0&&(gt=[],f.set(ht,gt));let lt=U.textures;if(gt.length!==lt.length||gt[0]!==n.COLOR_ATTACHMENT0){for(let et=0,Lt=lt.length;et<Lt;et++)gt[et]=n.COLOR_ATTACHMENT0+et;gt.length=lt.length,Tt=!0}}else gt[0]!==n.BACK&&(gt[0]=n.BACK,Tt=!0);Tt&&n.drawBuffers(gt)}function oe(U){return g!==U?(n.useProgram(U),g=U,!0):!1}let Fe={[Ws]:n.FUNC_ADD,[yg]:n.FUNC_SUBTRACT,[_g]:n.FUNC_REVERSE_SUBTRACT};Fe[vg]=n.MIN,Fe[Mg]=n.MAX;let L={[bg]:n.ZERO,[Sg]:n.ONE,[wg]:n.SRC_COLOR,[nh]:n.SRC_ALPHA,[Ig]:n.SRC_ALPHA_SATURATE,[Cg]:n.DST_COLOR,[Eg]:n.DST_ALPHA,[Tg]:n.ONE_MINUS_SRC_COLOR,[ih]:n.ONE_MINUS_SRC_ALPHA,[Rg]:n.ONE_MINUS_DST_COLOR,[Ag]:n.ONE_MINUS_DST_ALPHA,[Pg]:n.CONSTANT_COLOR,[Lg]:n.ONE_MINUS_CONSTANT_COLOR,[Dg]:n.CONSTANT_ALPHA,[Ug]:n.ONE_MINUS_CONSTANT_ALPHA};function st(U,ht,gt,Tt,lt,et,Lt,Kt,ze,Me){if(U===xs){y===!0&&(wt(n.BLEND),y=!1);return}if(y===!1&&(rt(n.BLEND),y=!0),U!==xg){if(U!==m||Me!==S){if((p!==Ws||v!==Ws)&&(n.blendEquation(n.FUNC_ADD),p=Ws,v=Ws),Me)switch(U){case _r:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Vd:n.blendFunc(n.ONE,n.ONE);break;case Gd:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Hd:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",U);break}else switch(U){case _r:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Vd:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case Gd:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Hd:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",U);break}_=null,M=null,E=null,T=null,I.set(0,0,0),C=0,m=U,S=Me}return}lt=lt||ht,et=et||gt,Lt=Lt||Tt,(ht!==p||lt!==v)&&(n.blendEquationSeparate(Fe[ht],Fe[lt]),p=ht,v=lt),(gt!==_||Tt!==M||et!==E||Lt!==T)&&(n.blendFuncSeparate(L[gt],L[Tt],L[et],L[Lt]),_=gt,M=Tt,E=et,T=Lt),(Kt.equals(I)===!1||ze!==C)&&(n.blendColor(Kt.r,Kt.g,Kt.b,ze),I.copy(Kt),C=ze),m=U,S=!1}function tt(U,ht){U.side===be?wt(n.CULL_FACE):rt(n.CULL_FACE);let gt=U.side===Nn;ht&&(gt=!gt),Q(gt),U.blending===_r&&U.transparent===!1?st(xs):st(U.blending,U.blendEquation,U.blendSrc,U.blendDst,U.blendEquationAlpha,U.blendSrcAlpha,U.blendDstAlpha,U.blendColor,U.blendAlpha,U.premultipliedAlpha),o.setFunc(U.depthFunc),o.setTest(U.depthTest),o.setMask(U.depthWrite),r.setMask(U.colorWrite);let Tt=U.stencilWrite;a.setTest(Tt),Tt&&(a.setMask(U.stencilWriteMask),a.setFunc(U.stencilFunc,U.stencilRef,U.stencilFuncMask),a.setOp(U.stencilFail,U.stencilZFail,U.stencilZPass)),ot(U.polygonOffset,U.polygonOffsetFactor,U.polygonOffsetUnits),U.alphaToCoverage===!0?rt(n.SAMPLE_ALPHA_TO_COVERAGE):wt(n.SAMPLE_ALPHA_TO_COVERAGE)}function Q(U){b!==U&&(U?n.frontFace(n.CW):n.frontFace(n.CCW),b=U)}function J(U){U!==pg?(rt(n.CULL_FACE),U!==P&&(U===kd?n.cullFace(n.BACK):U===mg?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):wt(n.CULL_FACE),P=U}function dt(U){U!==N&&(W&&n.lineWidth(U),N=U)}function ot(U,ht,gt){U?(rt(n.POLYGON_OFFSET_FILL),(V!==ht||G!==gt)&&(n.polygonOffset(ht,gt),V=ht,G=gt)):wt(n.POLYGON_OFFSET_FILL)}function pt(U){U?rt(n.SCISSOR_TEST):wt(n.SCISSOR_TEST)}function Qt(U){U===void 0&&(U=n.TEXTURE0+q-1),ut!==U&&(n.activeTexture(U),ut=U)}function Jt(U,ht,gt){gt===void 0&&(ut===null?gt=n.TEXTURE0+q-1:gt=ut);let Tt=xt[gt];Tt===void 0&&(Tt={type:void 0,texture:void 0},xt[gt]=Tt),(Tt.type!==U||Tt.texture!==ht)&&(ut!==gt&&(n.activeTexture(gt),ut=gt),n.bindTexture(U,ht||$[U]),Tt.type=U,Tt.texture=ht)}function R(){let U=xt[ut];U!==void 0&&U.type!==void 0&&(n.bindTexture(U.type,null),U.type=void 0,U.texture=void 0)}function w(){try{n.compressedTexImage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function k(){try{n.compressedTexImage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Y(){try{n.texSubImage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function it(){try{n.texSubImage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Z(){try{n.compressedTexSubImage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Dt(){try{n.compressedTexSubImage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function ft(){try{n.texStorage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function It(){try{n.texStorage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Pt(){try{n.texImage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function at(){try{n.texImage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function bt(U){te.equals(U)===!1&&(n.scissor(U.x,U.y,U.z,U.w),te.copy(U))}function Xt(U){Se.equals(U)===!1&&(n.viewport(U.x,U.y,U.z,U.w),Se.copy(U))}function Ut(U,ht){let gt=l.get(ht);gt===void 0&&(gt=new WeakMap,l.set(ht,gt));let Tt=gt.get(U);Tt===void 0&&(Tt=n.getUniformBlockIndex(ht,U.name),gt.set(U,Tt))}function vt(U,ht){let Tt=l.get(ht).get(U);c.get(ht)!==Tt&&(n.uniformBlockBinding(ht,Tt,U.__bindingPointIndex),c.set(ht,Tt))}function ee(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),h={},ut=null,xt={},u={},f=new WeakMap,d=[],g=null,y=!1,m=null,p=null,_=null,M=null,v=null,E=null,T=null,I=new mt(0,0,0),C=0,S=!1,b=null,P=null,N=null,V=null,G=null,te.set(0,0,n.canvas.width,n.canvas.height),Se.set(0,0,n.canvas.width,n.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:rt,disable:wt,bindFramebuffer:zt,drawBuffers:Rt,useProgram:oe,setBlending:st,setMaterial:tt,setFlipSided:Q,setCullFace:J,setLineWidth:dt,setPolygonOffset:ot,setScissorTest:pt,activeTexture:Qt,bindTexture:Jt,unbindTexture:R,compressedTexImage2D:w,compressedTexImage3D:k,texImage2D:Pt,texImage3D:at,updateUBOMapping:Ut,uniformBlockBinding:vt,texStorage2D:ft,texStorage3D:It,texSubImage2D:Y,texSubImage3D:it,compressedTexSubImage2D:Z,compressedTexSubImage3D:Dt,scissor:bt,viewport:Xt,reset:ee}}function B2(n,t,e,i,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new K,h=new WeakMap,u,f=new WeakMap,d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(R,w){return d?new OffscreenCanvas(R,w):ja("canvas")}function y(R,w,k){let Y=1,it=Jt(R);if((it.width>k||it.height>k)&&(Y=k/Math.max(it.width,it.height)),Y<1)if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap||typeof VideoFrame<"u"&&R instanceof VideoFrame){let Z=Math.floor(Y*it.width),Dt=Math.floor(Y*it.height);u===void 0&&(u=g(Z,Dt));let ft=w?g(Z,Dt):u;return ft.width=Z,ft.height=Dt,ft.getContext("2d").drawImage(R,0,0,Z,Dt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+it.width+"x"+it.height+") to ("+Z+"x"+Dt+")."),ft}else return"data"in R&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+it.width+"x"+it.height+")."),R;return R}function m(R){return R.generateMipmaps}function p(R){n.generateMipmap(R)}function _(R){return R.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:R.isWebGL3DRenderTarget?n.TEXTURE_3D:R.isWebGLArrayRenderTarget||R.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function M(R,w,k,Y,it=!1){if(R!==null){if(n[R]!==void 0)return n[R];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let Z=w;if(w===n.RED&&(k===n.FLOAT&&(Z=n.R32F),k===n.HALF_FLOAT&&(Z=n.R16F),k===n.UNSIGNED_BYTE&&(Z=n.R8)),w===n.RED_INTEGER&&(k===n.UNSIGNED_BYTE&&(Z=n.R8UI),k===n.UNSIGNED_SHORT&&(Z=n.R16UI),k===n.UNSIGNED_INT&&(Z=n.R32UI),k===n.BYTE&&(Z=n.R8I),k===n.SHORT&&(Z=n.R16I),k===n.INT&&(Z=n.R32I)),w===n.RG&&(k===n.FLOAT&&(Z=n.RG32F),k===n.HALF_FLOAT&&(Z=n.RG16F),k===n.UNSIGNED_BYTE&&(Z=n.RG8)),w===n.RG_INTEGER&&(k===n.UNSIGNED_BYTE&&(Z=n.RG8UI),k===n.UNSIGNED_SHORT&&(Z=n.RG16UI),k===n.UNSIGNED_INT&&(Z=n.RG32UI),k===n.BYTE&&(Z=n.RG8I),k===n.SHORT&&(Z=n.RG16I),k===n.INT&&(Z=n.RG32I)),w===n.RGB_INTEGER&&(k===n.UNSIGNED_BYTE&&(Z=n.RGB8UI),k===n.UNSIGNED_SHORT&&(Z=n.RGB16UI),k===n.UNSIGNED_INT&&(Z=n.RGB32UI),k===n.BYTE&&(Z=n.RGB8I),k===n.SHORT&&(Z=n.RGB16I),k===n.INT&&(Z=n.RGB32I)),w===n.RGBA_INTEGER&&(k===n.UNSIGNED_BYTE&&(Z=n.RGBA8UI),k===n.UNSIGNED_SHORT&&(Z=n.RGBA16UI),k===n.UNSIGNED_INT&&(Z=n.RGBA32UI),k===n.BYTE&&(Z=n.RGBA8I),k===n.SHORT&&(Z=n.RGBA16I),k===n.INT&&(Z=n.RGBA32I)),w===n.RGB&&(k===n.UNSIGNED_INT_5_9_9_9_REV&&(Z=n.RGB9_E5),k===n.UNSIGNED_INT_10F_11F_11F_REV&&(Z=n.R11F_G11F_B10F)),w===n.RGBA){let Dt=it?Qa:ue.getTransfer(Y);k===n.FLOAT&&(Z=n.RGBA32F),k===n.HALF_FLOAT&&(Z=n.RGBA16F),k===n.UNSIGNED_BYTE&&(Z=Dt===Te?n.SRGB8_ALPHA8:n.RGBA8),k===n.UNSIGNED_SHORT_4_4_4_4&&(Z=n.RGBA4),k===n.UNSIGNED_SHORT_5_5_5_1&&(Z=n.RGB5_A1)}return(Z===n.R16F||Z===n.R32F||Z===n.RG16F||Z===n.RG32F||Z===n.RGBA16F||Z===n.RGBA32F)&&t.get("EXT_color_buffer_float"),Z}function v(R,w){let k;return R?w===null||w===Zs||w===Ho?k=n.DEPTH24_STENCIL8:w===mi?k=n.DEPTH32F_STENCIL8:w===Vo&&(k=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):w===null||w===Zs||w===Ho?k=n.DEPTH_COMPONENT24:w===mi?k=n.DEPTH_COMPONENT32F:w===Vo&&(k=n.DEPTH_COMPONENT16),k}function E(R,w){return m(R)===!0||R.isFramebufferTexture&&R.minFilter!==Gn&&R.minFilter!==Pn?Math.log2(Math.max(w.width,w.height))+1:R.mipmaps!==void 0&&R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?w.mipmaps.length:1}function T(R){let w=R.target;w.removeEventListener("dispose",T),C(w),w.isVideoTexture&&h.delete(w)}function I(R){let w=R.target;w.removeEventListener("dispose",I),b(w)}function C(R){let w=i.get(R);if(w.__webglInit===void 0)return;let k=R.source,Y=f.get(k);if(Y){let it=Y[w.__cacheKey];it.usedTimes--,it.usedTimes===0&&S(R),Object.keys(Y).length===0&&f.delete(k)}i.remove(R)}function S(R){let w=i.get(R);n.deleteTexture(w.__webglTexture);let k=R.source,Y=f.get(k);delete Y[w.__cacheKey],o.memory.textures--}function b(R){let w=i.get(R);if(R.depthTexture&&(R.depthTexture.dispose(),i.remove(R.depthTexture)),R.isWebGLCubeRenderTarget)for(let Y=0;Y<6;Y++){if(Array.isArray(w.__webglFramebuffer[Y]))for(let it=0;it<w.__webglFramebuffer[Y].length;it++)n.deleteFramebuffer(w.__webglFramebuffer[Y][it]);else n.deleteFramebuffer(w.__webglFramebuffer[Y]);w.__webglDepthbuffer&&n.deleteRenderbuffer(w.__webglDepthbuffer[Y])}else{if(Array.isArray(w.__webglFramebuffer))for(let Y=0;Y<w.__webglFramebuffer.length;Y++)n.deleteFramebuffer(w.__webglFramebuffer[Y]);else n.deleteFramebuffer(w.__webglFramebuffer);if(w.__webglDepthbuffer&&n.deleteRenderbuffer(w.__webglDepthbuffer),w.__webglMultisampledFramebuffer&&n.deleteFramebuffer(w.__webglMultisampledFramebuffer),w.__webglColorRenderbuffer)for(let Y=0;Y<w.__webglColorRenderbuffer.length;Y++)w.__webglColorRenderbuffer[Y]&&n.deleteRenderbuffer(w.__webglColorRenderbuffer[Y]);w.__webglDepthRenderbuffer&&n.deleteRenderbuffer(w.__webglDepthRenderbuffer)}let k=R.textures;for(let Y=0,it=k.length;Y<it;Y++){let Z=i.get(k[Y]);Z.__webglTexture&&(n.deleteTexture(Z.__webglTexture),o.memory.textures--),i.remove(k[Y])}i.remove(R)}let P=0;function N(){P=0}function V(){let R=P;return R>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+R+" texture units while this GPU supports only "+s.maxTextures),P+=1,R}function G(R){let w=[];return w.push(R.wrapS),w.push(R.wrapT),w.push(R.wrapR||0),w.push(R.magFilter),w.push(R.minFilter),w.push(R.anisotropy),w.push(R.internalFormat),w.push(R.format),w.push(R.type),w.push(R.generateMipmaps),w.push(R.premultiplyAlpha),w.push(R.flipY),w.push(R.unpackAlignment),w.push(R.colorSpace),w.join()}function q(R,w){let k=i.get(R);if(R.isVideoTexture&&pt(R),R.isRenderTargetTexture===!1&&R.isExternalTexture!==!0&&R.version>0&&k.__version!==R.version){let Y=R.image;if(Y===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(Y.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{$(k,R,w);return}}else R.isExternalTexture&&(k.__webglTexture=R.sourceTexture?R.sourceTexture:null);e.bindTexture(n.TEXTURE_2D,k.__webglTexture,n.TEXTURE0+w)}function W(R,w){let k=i.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&k.__version!==R.version){$(k,R,w);return}e.bindTexture(n.TEXTURE_2D_ARRAY,k.__webglTexture,n.TEXTURE0+w)}function nt(R,w){let k=i.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&k.__version!==R.version){$(k,R,w);return}e.bindTexture(n.TEXTURE_3D,k.__webglTexture,n.TEXTURE0+w)}function O(R,w){let k=i.get(R);if(R.version>0&&k.__version!==R.version){rt(k,R,w);return}e.bindTexture(n.TEXTURE_CUBE_MAP,k.__webglTexture,n.TEXTURE0+w)}let ut={[Xs]:n.REPEAT,[Hs]:n.CLAMP_TO_EDGE,[sh]:n.MIRRORED_REPEAT},xt={[Gn]:n.NEAREST,[Wg]:n.NEAREST_MIPMAP_NEAREST,[Pl]:n.NEAREST_MIPMAP_LINEAR,[Pn]:n.LINEAR,[Vh]:n.LINEAR_MIPMAP_NEAREST,[qi]:n.LINEAR_MIPMAP_LINEAR},_t={[Zg]:n.NEVER,[tx]:n.ALWAYS,[$g]:n.LESS,[tp]:n.LEQUAL,[Jg]:n.EQUAL,[jg]:n.GEQUAL,[Qg]:n.GREATER,[Kg]:n.NOTEQUAL};function Nt(R,w){if(w.type===mi&&t.has("OES_texture_float_linear")===!1&&(w.magFilter===Pn||w.magFilter===Vh||w.magFilter===Pl||w.magFilter===qi||w.minFilter===Pn||w.minFilter===Vh||w.minFilter===Pl||w.minFilter===qi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(R,n.TEXTURE_WRAP_S,ut[w.wrapS]),n.texParameteri(R,n.TEXTURE_WRAP_T,ut[w.wrapT]),(R===n.TEXTURE_3D||R===n.TEXTURE_2D_ARRAY)&&n.texParameteri(R,n.TEXTURE_WRAP_R,ut[w.wrapR]),n.texParameteri(R,n.TEXTURE_MAG_FILTER,xt[w.magFilter]),n.texParameteri(R,n.TEXTURE_MIN_FILTER,xt[w.minFilter]),w.compareFunction&&(n.texParameteri(R,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(R,n.TEXTURE_COMPARE_FUNC,_t[w.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(w.magFilter===Gn||w.minFilter!==Pl&&w.minFilter!==qi||w.type===mi&&t.has("OES_texture_float_linear")===!1)return;if(w.anisotropy>1||i.get(w).__currentAnisotropy){let k=t.get("EXT_texture_filter_anisotropic");n.texParameterf(R,k.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(w.anisotropy,s.getMaxAnisotropy())),i.get(w).__currentAnisotropy=w.anisotropy}}}function te(R,w){let k=!1;R.__webglInit===void 0&&(R.__webglInit=!0,w.addEventListener("dispose",T));let Y=w.source,it=f.get(Y);it===void 0&&(it={},f.set(Y,it));let Z=G(w);if(Z!==R.__cacheKey){it[Z]===void 0&&(it[Z]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,k=!0),it[Z].usedTimes++;let Dt=it[R.__cacheKey];Dt!==void 0&&(it[R.__cacheKey].usedTimes--,Dt.usedTimes===0&&S(w)),R.__cacheKey=Z,R.__webglTexture=it[Z].texture}return k}function Se(R,w,k){return Math.floor(Math.floor(R/k)/w)}function he(R,w,k,Y){let Z=R.updateRanges;if(Z.length===0)e.texSubImage2D(n.TEXTURE_2D,0,0,0,w.width,w.height,k,Y,w.data);else{Z.sort((at,bt)=>at.start-bt.start);let Dt=0;for(let at=1;at<Z.length;at++){let bt=Z[Dt],Xt=Z[at],Ut=bt.start+bt.count,vt=Se(Xt.start,w.width,4),ee=Se(bt.start,w.width,4);Xt.start<=Ut+1&&vt===ee&&Se(Xt.start+Xt.count-1,w.width,4)===vt?bt.count=Math.max(bt.count,Xt.start+Xt.count-bt.start):(++Dt,Z[Dt]=Xt)}Z.length=Dt+1;let ft=n.getParameter(n.UNPACK_ROW_LENGTH),It=n.getParameter(n.UNPACK_SKIP_PIXELS),Pt=n.getParameter(n.UNPACK_SKIP_ROWS);n.pixelStorei(n.UNPACK_ROW_LENGTH,w.width);for(let at=0,bt=Z.length;at<bt;at++){let Xt=Z[at],Ut=Math.floor(Xt.start/4),vt=Math.ceil(Xt.count/4),ee=Ut%w.width,U=Math.floor(Ut/w.width),ht=vt,gt=1;n.pixelStorei(n.UNPACK_SKIP_PIXELS,ee),n.pixelStorei(n.UNPACK_SKIP_ROWS,U),e.texSubImage2D(n.TEXTURE_2D,0,ee,U,ht,gt,k,Y,w.data)}R.clearUpdateRanges(),n.pixelStorei(n.UNPACK_ROW_LENGTH,ft),n.pixelStorei(n.UNPACK_SKIP_PIXELS,It),n.pixelStorei(n.UNPACK_SKIP_ROWS,Pt)}}function $(R,w,k){let Y=n.TEXTURE_2D;(w.isDataArrayTexture||w.isCompressedArrayTexture)&&(Y=n.TEXTURE_2D_ARRAY),w.isData3DTexture&&(Y=n.TEXTURE_3D);let it=te(R,w),Z=w.source;e.bindTexture(Y,R.__webglTexture,n.TEXTURE0+k);let Dt=i.get(Z);if(Z.version!==Dt.__version||it===!0){e.activeTexture(n.TEXTURE0+k);let ft=ue.getPrimaries(ue.workingColorSpace),It=w.colorSpace===_s?null:ue.getPrimaries(w.colorSpace),Pt=w.colorSpace===_s||ft===It?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,w.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,w.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Pt);let at=y(w.image,!1,s.maxTextureSize);at=Qt(w,at);let bt=r.convert(w.format,w.colorSpace),Xt=r.convert(w.type),Ut=M(w.internalFormat,bt,Xt,w.colorSpace,w.isVideoTexture);Nt(Y,w);let vt,ee=w.mipmaps,U=w.isVideoTexture!==!0,ht=Dt.__version===void 0||it===!0,gt=Z.dataReady,Tt=E(w,at);if(w.isDepthTexture)Ut=v(w.format===Wo,w.type),ht&&(U?e.texStorage2D(n.TEXTURE_2D,1,Ut,at.width,at.height):e.texImage2D(n.TEXTURE_2D,0,Ut,at.width,at.height,0,bt,Xt,null));else if(w.isDataTexture)if(ee.length>0){U&&ht&&e.texStorage2D(n.TEXTURE_2D,Tt,Ut,ee[0].width,ee[0].height);for(let lt=0,et=ee.length;lt<et;lt++)vt=ee[lt],U?gt&&e.texSubImage2D(n.TEXTURE_2D,lt,0,0,vt.width,vt.height,bt,Xt,vt.data):e.texImage2D(n.TEXTURE_2D,lt,Ut,vt.width,vt.height,0,bt,Xt,vt.data);w.generateMipmaps=!1}else U?(ht&&e.texStorage2D(n.TEXTURE_2D,Tt,Ut,at.width,at.height),gt&&he(w,at,bt,Xt)):e.texImage2D(n.TEXTURE_2D,0,Ut,at.width,at.height,0,bt,Xt,at.data);else if(w.isCompressedTexture)if(w.isCompressedArrayTexture){U&&ht&&e.texStorage3D(n.TEXTURE_2D_ARRAY,Tt,Ut,ee[0].width,ee[0].height,at.depth);for(let lt=0,et=ee.length;lt<et;lt++)if(vt=ee[lt],w.format!==li)if(bt!==null)if(U){if(gt)if(w.layerUpdates.size>0){let Lt=cp(vt.width,vt.height,w.format,w.type);for(let Kt of w.layerUpdates){let ze=vt.data.subarray(Kt*Lt/vt.data.BYTES_PER_ELEMENT,(Kt+1)*Lt/vt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,lt,0,0,Kt,vt.width,vt.height,1,bt,ze)}w.clearLayerUpdates()}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,lt,0,0,0,vt.width,vt.height,at.depth,bt,vt.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,lt,Ut,vt.width,vt.height,at.depth,0,vt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else U?gt&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,lt,0,0,0,vt.width,vt.height,at.depth,bt,Xt,vt.data):e.texImage3D(n.TEXTURE_2D_ARRAY,lt,Ut,vt.width,vt.height,at.depth,0,bt,Xt,vt.data)}else{U&&ht&&e.texStorage2D(n.TEXTURE_2D,Tt,Ut,ee[0].width,ee[0].height);for(let lt=0,et=ee.length;lt<et;lt++)vt=ee[lt],w.format!==li?bt!==null?U?gt&&e.compressedTexSubImage2D(n.TEXTURE_2D,lt,0,0,vt.width,vt.height,bt,vt.data):e.compressedTexImage2D(n.TEXTURE_2D,lt,Ut,vt.width,vt.height,0,vt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):U?gt&&e.texSubImage2D(n.TEXTURE_2D,lt,0,0,vt.width,vt.height,bt,Xt,vt.data):e.texImage2D(n.TEXTURE_2D,lt,Ut,vt.width,vt.height,0,bt,Xt,vt.data)}else if(w.isDataArrayTexture)if(U){if(ht&&e.texStorage3D(n.TEXTURE_2D_ARRAY,Tt,Ut,at.width,at.height,at.depth),gt)if(w.layerUpdates.size>0){let lt=cp(at.width,at.height,w.format,w.type);for(let et of w.layerUpdates){let Lt=at.data.subarray(et*lt/at.data.BYTES_PER_ELEMENT,(et+1)*lt/at.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,et,at.width,at.height,1,bt,Xt,Lt)}w.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,at.width,at.height,at.depth,bt,Xt,at.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,Ut,at.width,at.height,at.depth,0,bt,Xt,at.data);else if(w.isData3DTexture)U?(ht&&e.texStorage3D(n.TEXTURE_3D,Tt,Ut,at.width,at.height,at.depth),gt&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,at.width,at.height,at.depth,bt,Xt,at.data)):e.texImage3D(n.TEXTURE_3D,0,Ut,at.width,at.height,at.depth,0,bt,Xt,at.data);else if(w.isFramebufferTexture){if(ht)if(U)e.texStorage2D(n.TEXTURE_2D,Tt,Ut,at.width,at.height);else{let lt=at.width,et=at.height;for(let Lt=0;Lt<Tt;Lt++)e.texImage2D(n.TEXTURE_2D,Lt,Ut,lt,et,0,bt,Xt,null),lt>>=1,et>>=1}}else if(ee.length>0){if(U&&ht){let lt=Jt(ee[0]);e.texStorage2D(n.TEXTURE_2D,Tt,Ut,lt.width,lt.height)}for(let lt=0,et=ee.length;lt<et;lt++)vt=ee[lt],U?gt&&e.texSubImage2D(n.TEXTURE_2D,lt,0,0,bt,Xt,vt):e.texImage2D(n.TEXTURE_2D,lt,Ut,bt,Xt,vt);w.generateMipmaps=!1}else if(U){if(ht){let lt=Jt(at);e.texStorage2D(n.TEXTURE_2D,Tt,Ut,lt.width,lt.height)}gt&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,bt,Xt,at)}else e.texImage2D(n.TEXTURE_2D,0,Ut,bt,Xt,at);m(w)&&p(Y),Dt.__version=Z.version,w.onUpdate&&w.onUpdate(w)}R.__version=w.version}function rt(R,w,k){if(w.image.length!==6)return;let Y=te(R,w),it=w.source;e.bindTexture(n.TEXTURE_CUBE_MAP,R.__webglTexture,n.TEXTURE0+k);let Z=i.get(it);if(it.version!==Z.__version||Y===!0){e.activeTexture(n.TEXTURE0+k);let Dt=ue.getPrimaries(ue.workingColorSpace),ft=w.colorSpace===_s?null:ue.getPrimaries(w.colorSpace),It=w.colorSpace===_s||Dt===ft?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,w.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,w.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,It);let Pt=w.isCompressedTexture||w.image[0].isCompressedTexture,at=w.image[0]&&w.image[0].isDataTexture,bt=[];for(let et=0;et<6;et++)!Pt&&!at?bt[et]=y(w.image[et],!0,s.maxCubemapSize):bt[et]=at?w.image[et].image:w.image[et],bt[et]=Qt(w,bt[et]);let Xt=bt[0],Ut=r.convert(w.format,w.colorSpace),vt=r.convert(w.type),ee=M(w.internalFormat,Ut,vt,w.colorSpace),U=w.isVideoTexture!==!0,ht=Z.__version===void 0||Y===!0,gt=it.dataReady,Tt=E(w,Xt);Nt(n.TEXTURE_CUBE_MAP,w);let lt;if(Pt){U&&ht&&e.texStorage2D(n.TEXTURE_CUBE_MAP,Tt,ee,Xt.width,Xt.height);for(let et=0;et<6;et++){lt=bt[et].mipmaps;for(let Lt=0;Lt<lt.length;Lt++){let Kt=lt[Lt];w.format!==li?Ut!==null?U?gt&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+et,Lt,0,0,Kt.width,Kt.height,Ut,Kt.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+et,Lt,ee,Kt.width,Kt.height,0,Kt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):U?gt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+et,Lt,0,0,Kt.width,Kt.height,Ut,vt,Kt.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+et,Lt,ee,Kt.width,Kt.height,0,Ut,vt,Kt.data)}}}else{if(lt=w.mipmaps,U&&ht){lt.length>0&&Tt++;let et=Jt(bt[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,Tt,ee,et.width,et.height)}for(let et=0;et<6;et++)if(at){U?gt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+et,0,0,0,bt[et].width,bt[et].height,Ut,vt,bt[et].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+et,0,ee,bt[et].width,bt[et].height,0,Ut,vt,bt[et].data);for(let Lt=0;Lt<lt.length;Lt++){let ze=lt[Lt].image[et].image;U?gt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+et,Lt+1,0,0,ze.width,ze.height,Ut,vt,ze.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+et,Lt+1,ee,ze.width,ze.height,0,Ut,vt,ze.data)}}else{U?gt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+et,0,0,0,Ut,vt,bt[et]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+et,0,ee,Ut,vt,bt[et]);for(let Lt=0;Lt<lt.length;Lt++){let Kt=lt[Lt];U?gt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+et,Lt+1,0,0,Ut,vt,Kt.image[et]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+et,Lt+1,ee,Ut,vt,Kt.image[et])}}}m(w)&&p(n.TEXTURE_CUBE_MAP),Z.__version=it.version,w.onUpdate&&w.onUpdate(w)}R.__version=w.version}function wt(R,w,k,Y,it,Z){let Dt=r.convert(k.format,k.colorSpace),ft=r.convert(k.type),It=M(k.internalFormat,Dt,ft,k.colorSpace),Pt=i.get(w),at=i.get(k);if(at.__renderTarget=w,!Pt.__hasExternalTextures){let bt=Math.max(1,w.width>>Z),Xt=Math.max(1,w.height>>Z);it===n.TEXTURE_3D||it===n.TEXTURE_2D_ARRAY?e.texImage3D(it,Z,It,bt,Xt,w.depth,0,Dt,ft,null):e.texImage2D(it,Z,It,bt,Xt,0,Dt,ft,null)}e.bindFramebuffer(n.FRAMEBUFFER,R),ot(w)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,Y,it,at.__webglTexture,0,dt(w)):(it===n.TEXTURE_2D||it>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&it<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,Y,it,at.__webglTexture,Z),e.bindFramebuffer(n.FRAMEBUFFER,null)}function zt(R,w,k){if(n.bindRenderbuffer(n.RENDERBUFFER,R),w.depthBuffer){let Y=w.depthTexture,it=Y&&Y.isDepthTexture?Y.type:null,Z=v(w.stencilBuffer,it),Dt=w.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ft=dt(w);ot(w)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,ft,Z,w.width,w.height):k?n.renderbufferStorageMultisample(n.RENDERBUFFER,ft,Z,w.width,w.height):n.renderbufferStorage(n.RENDERBUFFER,Z,w.width,w.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Dt,n.RENDERBUFFER,R)}else{let Y=w.textures;for(let it=0;it<Y.length;it++){let Z=Y[it],Dt=r.convert(Z.format,Z.colorSpace),ft=r.convert(Z.type),It=M(Z.internalFormat,Dt,ft,Z.colorSpace),Pt=dt(w);k&&ot(w)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,Pt,It,w.width,w.height):ot(w)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Pt,It,w.width,w.height):n.renderbufferStorage(n.RENDERBUFFER,It,w.width,w.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Rt(R,w){if(w&&w.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(n.FRAMEBUFFER,R),!(w.depthTexture&&w.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let Y=i.get(w.depthTexture);Y.__renderTarget=w,(!Y.__webglTexture||w.depthTexture.image.width!==w.width||w.depthTexture.image.height!==w.height)&&(w.depthTexture.image.width=w.width,w.depthTexture.image.height=w.height,w.depthTexture.needsUpdate=!0),q(w.depthTexture,0);let it=Y.__webglTexture,Z=dt(w);if(w.depthTexture.format===Eo)ot(w)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,it,0,Z):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,it,0);else if(w.depthTexture.format===Wo)ot(w)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,it,0,Z):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,it,0);else throw new Error("Unknown depthTexture format")}function oe(R){let w=i.get(R),k=R.isWebGLCubeRenderTarget===!0;if(w.__boundDepthTexture!==R.depthTexture){let Y=R.depthTexture;if(w.__depthDisposeCallback&&w.__depthDisposeCallback(),Y){let it=()=>{delete w.__boundDepthTexture,delete w.__depthDisposeCallback,Y.removeEventListener("dispose",it)};Y.addEventListener("dispose",it),w.__depthDisposeCallback=it}w.__boundDepthTexture=Y}if(R.depthTexture&&!w.__autoAllocateDepthBuffer){if(k)throw new Error("target.depthTexture not supported in Cube render targets");let Y=R.texture.mipmaps;Y&&Y.length>0?Rt(w.__webglFramebuffer[0],R):Rt(w.__webglFramebuffer,R)}else if(k){w.__webglDepthbuffer=[];for(let Y=0;Y<6;Y++)if(e.bindFramebuffer(n.FRAMEBUFFER,w.__webglFramebuffer[Y]),w.__webglDepthbuffer[Y]===void 0)w.__webglDepthbuffer[Y]=n.createRenderbuffer(),zt(w.__webglDepthbuffer[Y],R,!1);else{let it=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Z=w.__webglDepthbuffer[Y];n.bindRenderbuffer(n.RENDERBUFFER,Z),n.framebufferRenderbuffer(n.FRAMEBUFFER,it,n.RENDERBUFFER,Z)}}else{let Y=R.texture.mipmaps;if(Y&&Y.length>0?e.bindFramebuffer(n.FRAMEBUFFER,w.__webglFramebuffer[0]):e.bindFramebuffer(n.FRAMEBUFFER,w.__webglFramebuffer),w.__webglDepthbuffer===void 0)w.__webglDepthbuffer=n.createRenderbuffer(),zt(w.__webglDepthbuffer,R,!1);else{let it=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Z=w.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,Z),n.framebufferRenderbuffer(n.FRAMEBUFFER,it,n.RENDERBUFFER,Z)}}e.bindFramebuffer(n.FRAMEBUFFER,null)}function Fe(R,w,k){let Y=i.get(R);w!==void 0&&wt(Y.__webglFramebuffer,R,R.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),k!==void 0&&oe(R)}function L(R){let w=R.texture,k=i.get(R),Y=i.get(w);R.addEventListener("dispose",I);let it=R.textures,Z=R.isWebGLCubeRenderTarget===!0,Dt=it.length>1;if(Dt||(Y.__webglTexture===void 0&&(Y.__webglTexture=n.createTexture()),Y.__version=w.version,o.memory.textures++),Z){k.__webglFramebuffer=[];for(let ft=0;ft<6;ft++)if(w.mipmaps&&w.mipmaps.length>0){k.__webglFramebuffer[ft]=[];for(let It=0;It<w.mipmaps.length;It++)k.__webglFramebuffer[ft][It]=n.createFramebuffer()}else k.__webglFramebuffer[ft]=n.createFramebuffer()}else{if(w.mipmaps&&w.mipmaps.length>0){k.__webglFramebuffer=[];for(let ft=0;ft<w.mipmaps.length;ft++)k.__webglFramebuffer[ft]=n.createFramebuffer()}else k.__webglFramebuffer=n.createFramebuffer();if(Dt)for(let ft=0,It=it.length;ft<It;ft++){let Pt=i.get(it[ft]);Pt.__webglTexture===void 0&&(Pt.__webglTexture=n.createTexture(),o.memory.textures++)}if(R.samples>0&&ot(R)===!1){k.__webglMultisampledFramebuffer=n.createFramebuffer(),k.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,k.__webglMultisampledFramebuffer);for(let ft=0;ft<it.length;ft++){let It=it[ft];k.__webglColorRenderbuffer[ft]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,k.__webglColorRenderbuffer[ft]);let Pt=r.convert(It.format,It.colorSpace),at=r.convert(It.type),bt=M(It.internalFormat,Pt,at,It.colorSpace,R.isXRRenderTarget===!0),Xt=dt(R);n.renderbufferStorageMultisample(n.RENDERBUFFER,Xt,bt,R.width,R.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ft,n.RENDERBUFFER,k.__webglColorRenderbuffer[ft])}n.bindRenderbuffer(n.RENDERBUFFER,null),R.depthBuffer&&(k.__webglDepthRenderbuffer=n.createRenderbuffer(),zt(k.__webglDepthRenderbuffer,R,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(Z){e.bindTexture(n.TEXTURE_CUBE_MAP,Y.__webglTexture),Nt(n.TEXTURE_CUBE_MAP,w);for(let ft=0;ft<6;ft++)if(w.mipmaps&&w.mipmaps.length>0)for(let It=0;It<w.mipmaps.length;It++)wt(k.__webglFramebuffer[ft][It],R,w,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ft,It);else wt(k.__webglFramebuffer[ft],R,w,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ft,0);m(w)&&p(n.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Dt){for(let ft=0,It=it.length;ft<It;ft++){let Pt=it[ft],at=i.get(Pt),bt=n.TEXTURE_2D;(R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(bt=R.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(bt,at.__webglTexture),Nt(bt,Pt),wt(k.__webglFramebuffer,R,Pt,n.COLOR_ATTACHMENT0+ft,bt,0),m(Pt)&&p(bt)}e.unbindTexture()}else{let ft=n.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(ft=R.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(ft,Y.__webglTexture),Nt(ft,w),w.mipmaps&&w.mipmaps.length>0)for(let It=0;It<w.mipmaps.length;It++)wt(k.__webglFramebuffer[It],R,w,n.COLOR_ATTACHMENT0,ft,It);else wt(k.__webglFramebuffer,R,w,n.COLOR_ATTACHMENT0,ft,0);m(w)&&p(ft),e.unbindTexture()}R.depthBuffer&&oe(R)}function st(R){let w=R.textures;for(let k=0,Y=w.length;k<Y;k++){let it=w[k];if(m(it)){let Z=_(R),Dt=i.get(it).__webglTexture;e.bindTexture(Z,Dt),p(Z),e.unbindTexture()}}}let tt=[],Q=[];function J(R){if(R.samples>0){if(ot(R)===!1){let w=R.textures,k=R.width,Y=R.height,it=n.COLOR_BUFFER_BIT,Z=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Dt=i.get(R),ft=w.length>1;if(ft)for(let Pt=0;Pt<w.length;Pt++)e.bindFramebuffer(n.FRAMEBUFFER,Dt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Pt,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,Dt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Pt,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,Dt.__webglMultisampledFramebuffer);let It=R.texture.mipmaps;It&&It.length>0?e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Dt.__webglFramebuffer[0]):e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Dt.__webglFramebuffer);for(let Pt=0;Pt<w.length;Pt++){if(R.resolveDepthBuffer&&(R.depthBuffer&&(it|=n.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&(it|=n.STENCIL_BUFFER_BIT)),ft){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Dt.__webglColorRenderbuffer[Pt]);let at=i.get(w[Pt]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,at,0)}n.blitFramebuffer(0,0,k,Y,0,0,k,Y,it,n.NEAREST),c===!0&&(tt.length=0,Q.length=0,tt.push(n.COLOR_ATTACHMENT0+Pt),R.depthBuffer&&R.resolveDepthBuffer===!1&&(tt.push(Z),Q.push(Z),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,Q)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,tt))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),ft)for(let Pt=0;Pt<w.length;Pt++){e.bindFramebuffer(n.FRAMEBUFFER,Dt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Pt,n.RENDERBUFFER,Dt.__webglColorRenderbuffer[Pt]);let at=i.get(w[Pt]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,Dt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Pt,n.TEXTURE_2D,at,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Dt.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.resolveDepthBuffer===!1&&c){let w=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[w])}}}function dt(R){return Math.min(s.maxSamples,R.samples)}function ot(R){let w=i.get(R);return R.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&w.__useRenderToTexture!==!1}function pt(R){let w=o.render.frame;h.get(R)!==w&&(h.set(R,w),R.update())}function Qt(R,w){let k=R.colorSpace,Y=R.format,it=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||k!==Mr&&k!==_s&&(ue.getTransfer(k)===Te?(Y!==li||it!==Pi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",k)),w}function Jt(R){return typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement?(l.width=R.naturalWidth||R.width,l.height=R.naturalHeight||R.height):typeof VideoFrame<"u"&&R instanceof VideoFrame?(l.width=R.displayWidth,l.height=R.displayHeight):(l.width=R.width,l.height=R.height),l}this.allocateTextureUnit=V,this.resetTextureUnits=N,this.setTexture2D=q,this.setTexture2DArray=W,this.setTexture3D=nt,this.setTextureCube=O,this.rebindTextures=Fe,this.setupRenderTarget=L,this.updateRenderTargetMipmap=st,this.updateMultisampleRenderTarget=J,this.setupDepthRenderbuffer=oe,this.setupFrameBufferTexture=wt,this.useMultisampledRTT=ot}function O2(n,t){function e(i,s=_s){let r,o=ue.getTransfer(s);if(i===Pi)return n.UNSIGNED_BYTE;if(i===Hh)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Wh)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Zd)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===$d)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===qd)return n.BYTE;if(i===Yd)return n.SHORT;if(i===Vo)return n.UNSIGNED_SHORT;if(i===Gh)return n.INT;if(i===Zs)return n.UNSIGNED_INT;if(i===mi)return n.FLOAT;if(i===Go)return n.HALF_FLOAT;if(i===Jd)return n.ALPHA;if(i===Qd)return n.RGB;if(i===li)return n.RGBA;if(i===Eo)return n.DEPTH_COMPONENT;if(i===Wo)return n.DEPTH_STENCIL;if(i===Xh)return n.RED;if(i===qh)return n.RED_INTEGER;if(i===Kd)return n.RG;if(i===Yh)return n.RG_INTEGER;if(i===Zh)return n.RGBA_INTEGER;if(i===Ll||i===Dl||i===Ul||i===Nl)if(o===Te)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===Ll)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Dl)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Ul)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Nl)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===Ll)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Dl)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Ul)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Nl)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===$h||i===Jh||i===Qh||i===Kh)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===$h)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Jh)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Qh)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Kh)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===jh||i===tu||i===eu)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===jh||i===tu)return o===Te?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===eu)return o===Te?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===nu||i===iu||i===su||i===ru||i===ou||i===au||i===lu||i===cu||i===hu||i===uu||i===fu||i===du||i===pu||i===mu)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===nu)return o===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===iu)return o===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===su)return o===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===ru)return o===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===ou)return o===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===au)return o===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===lu)return o===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===cu)return o===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===hu)return o===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===uu)return o===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===fu)return o===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===du)return o===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===pu)return o===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===mu)return o===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===gu||i===xu||i===yu)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===gu)return o===Te?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===xu)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===yu)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===_u||i===vu||i===Mu||i===bu)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===_u)return r.COMPRESSED_RED_RGTC1_EXT;if(i===vu)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Mu)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===bu)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Ho?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}var k2=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,V2=`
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

}`,bp=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let i=new ul(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new Hn({vertexShader:k2,fragmentShader:V2,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Et(new Un(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Sp=class extends ds{constructor(t,e){super();let i=this,s=null,r=1,o=null,a="local-floor",c=1,l=null,h=null,u=null,f=null,d=null,g=null,y=typeof XRWebGLBinding<"u",m=new bp,p={},_=e.getContextAttributes(),M=null,v=null,E=[],T=[],I=new K,C=null,S=new _n;S.viewport=new Ae;let b=new _n;b.viewport=new Ae;let P=[S,b],N=new Ph,V=null,G=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function($){let rt=E[$];return rt===void 0&&(rt=new Po,E[$]=rt),rt.getTargetRaySpace()},this.getControllerGrip=function($){let rt=E[$];return rt===void 0&&(rt=new Po,E[$]=rt),rt.getGripSpace()},this.getHand=function($){let rt=E[$];return rt===void 0&&(rt=new Po,E[$]=rt),rt.getHandSpace()};function q($){let rt=T.indexOf($.inputSource);if(rt===-1)return;let wt=E[rt];wt!==void 0&&(wt.update($.inputSource,$.frame,l||o),wt.dispatchEvent({type:$.type,data:$.inputSource}))}function W(){s.removeEventListener("select",q),s.removeEventListener("selectstart",q),s.removeEventListener("selectend",q),s.removeEventListener("squeeze",q),s.removeEventListener("squeezestart",q),s.removeEventListener("squeezeend",q),s.removeEventListener("end",W),s.removeEventListener("inputsourceschange",nt);for(let $=0;$<E.length;$++){let rt=T[$];rt!==null&&(T[$]=null,E[$].disconnect(rt))}V=null,G=null,m.reset();for(let $ in p)delete p[$];t.setRenderTarget(M),d=null,f=null,u=null,s=null,v=null,he.stop(),i.isPresenting=!1,t.setPixelRatio(C),t.setSize(I.width,I.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function($){r=$,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function($){a=$,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function($){l=$},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return u===null&&y&&(u=new XRWebGLBinding(s,e)),u},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function($){if(s=$,s!==null){if(M=t.getRenderTarget(),s.addEventListener("select",q),s.addEventListener("selectstart",q),s.addEventListener("selectend",q),s.addEventListener("squeeze",q),s.addEventListener("squeezestart",q),s.addEventListener("squeezeend",q),s.addEventListener("end",W),s.addEventListener("inputsourceschange",nt),_.xrCompatible!==!0&&await e.makeXRCompatible(),C=t.getPixelRatio(),t.getSize(I),y&&"createProjectionLayer"in XRWebGLBinding.prototype){let wt=null,zt=null,Rt=null;_.depth&&(Rt=_.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,wt=_.stencil?Wo:Eo,zt=_.stencil?Ho:Zs);let oe={colorFormat:e.RGBA8,depthFormat:Rt,scaleFactor:r};u=this.getBinding(),f=u.createProjectionLayer(oe),s.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),v=new Vi(f.textureWidth,f.textureHeight,{format:li,type:Pi,depthTexture:new hl(f.textureWidth,f.textureHeight,zt,void 0,void 0,void 0,void 0,void 0,void 0,wt),stencilBuffer:_.stencil,colorSpace:t.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}else{let wt={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,e,wt),s.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),v=new Vi(d.framebufferWidth,d.framebufferHeight,{format:li,type:Pi,colorSpace:t.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await s.requestReferenceSpace(a),he.setContext(s),he.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function nt($){for(let rt=0;rt<$.removed.length;rt++){let wt=$.removed[rt],zt=T.indexOf(wt);zt>=0&&(T[zt]=null,E[zt].disconnect(wt))}for(let rt=0;rt<$.added.length;rt++){let wt=$.added[rt],zt=T.indexOf(wt);if(zt===-1){for(let oe=0;oe<E.length;oe++)if(oe>=T.length){T.push(wt),zt=oe;break}else if(T[oe]===null){T[oe]=wt,zt=oe;break}if(zt===-1)break}let Rt=E[zt];Rt&&Rt.connect(wt)}}let O=new D,ut=new D;function xt($,rt,wt){O.setFromMatrixPosition(rt.matrixWorld),ut.setFromMatrixPosition(wt.matrixWorld);let zt=O.distanceTo(ut),Rt=rt.projectionMatrix.elements,oe=wt.projectionMatrix.elements,Fe=Rt[14]/(Rt[10]-1),L=Rt[14]/(Rt[10]+1),st=(Rt[9]+1)/Rt[5],tt=(Rt[9]-1)/Rt[5],Q=(Rt[8]-1)/Rt[0],J=(oe[8]+1)/oe[0],dt=Fe*Q,ot=Fe*J,pt=zt/(-Q+J),Qt=pt*-Q;if(rt.matrixWorld.decompose($.position,$.quaternion,$.scale),$.translateX(Qt),$.translateZ(pt),$.matrixWorld.compose($.position,$.quaternion,$.scale),$.matrixWorldInverse.copy($.matrixWorld).invert(),Rt[10]===-1)$.projectionMatrix.copy(rt.projectionMatrix),$.projectionMatrixInverse.copy(rt.projectionMatrixInverse);else{let Jt=Fe+pt,R=L+pt,w=dt-Qt,k=ot+(zt-Qt),Y=st*L/R*Jt,it=tt*L/R*Jt;$.projectionMatrix.makePerspective(w,k,Y,it,Jt,R),$.projectionMatrixInverse.copy($.projectionMatrix).invert()}}function _t($,rt){rt===null?$.matrixWorld.copy($.matrix):$.matrixWorld.multiplyMatrices(rt.matrixWorld,$.matrix),$.matrixWorldInverse.copy($.matrixWorld).invert()}this.updateCamera=function($){if(s===null)return;let rt=$.near,wt=$.far;m.texture!==null&&(m.depthNear>0&&(rt=m.depthNear),m.depthFar>0&&(wt=m.depthFar)),N.near=b.near=S.near=rt,N.far=b.far=S.far=wt,(V!==N.near||G!==N.far)&&(s.updateRenderState({depthNear:N.near,depthFar:N.far}),V=N.near,G=N.far),N.layers.mask=$.layers.mask|6,S.layers.mask=N.layers.mask&3,b.layers.mask=N.layers.mask&5;let zt=$.parent,Rt=N.cameras;_t(N,zt);for(let oe=0;oe<Rt.length;oe++)_t(Rt[oe],zt);Rt.length===2?xt(N,S,b):N.projectionMatrix.copy(S.projectionMatrix),Nt($,N,zt)};function Nt($,rt,wt){wt===null?$.matrix.copy(rt.matrixWorld):($.matrix.copy(wt.matrixWorld),$.matrix.invert(),$.matrix.multiply(rt.matrixWorld)),$.matrix.decompose($.position,$.quaternion,$.scale),$.updateMatrixWorld(!0),$.projectionMatrix.copy(rt.projectionMatrix),$.projectionMatrixInverse.copy(rt.projectionMatrixInverse),$.isPerspectiveCamera&&($.fov=Ao*2*Math.atan(1/$.projectionMatrix.elements[5]),$.zoom=1)}this.getCamera=function(){return N},this.getFoveation=function(){if(!(f===null&&d===null))return c},this.setFoveation=function($){c=$,f!==null&&(f.fixedFoveation=$),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=$)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(N)},this.getCameraTexture=function($){return p[$]};let te=null;function Se($,rt){if(h=rt.getViewerPose(l||o),g=rt,h!==null){let wt=h.views;d!==null&&(t.setRenderTargetFramebuffer(v,d.framebuffer),t.setRenderTarget(v));let zt=!1;wt.length!==N.cameras.length&&(N.cameras.length=0,zt=!0);for(let L=0;L<wt.length;L++){let st=wt[L],tt=null;if(d!==null)tt=d.getViewport(st);else{let J=u.getViewSubImage(f,st);tt=J.viewport,L===0&&(t.setRenderTargetTextures(v,J.colorTexture,J.depthStencilTexture),t.setRenderTarget(v))}let Q=P[L];Q===void 0&&(Q=new _n,Q.layers.enable(L),Q.viewport=new Ae,P[L]=Q),Q.matrix.fromArray(st.transform.matrix),Q.matrix.decompose(Q.position,Q.quaternion,Q.scale),Q.projectionMatrix.fromArray(st.projectionMatrix),Q.projectionMatrixInverse.copy(Q.projectionMatrix).invert(),Q.viewport.set(tt.x,tt.y,tt.width,tt.height),L===0&&(N.matrix.copy(Q.matrix),N.matrix.decompose(N.position,N.quaternion,N.scale)),zt===!0&&N.cameras.push(Q)}let Rt=s.enabledFeatures;if(Rt&&Rt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&y){u=i.getBinding();let L=u.getDepthInformation(wt[0]);L&&L.isValid&&L.texture&&m.init(L,s.renderState)}if(Rt&&Rt.includes("camera-access")&&y){t.state.unbindTexture(),u=i.getBinding();for(let L=0;L<wt.length;L++){let st=wt[L].camera;if(st){let tt=p[st];tt||(tt=new ul,p[st]=tt);let Q=u.getCameraImage(st);tt.sourceTexture=Q}}}}for(let wt=0;wt<E.length;wt++){let zt=T[wt],Rt=E[wt];zt!==null&&Rt!==void 0&&Rt.update(zt,rt,l||o)}te&&te($,rt),rt.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:rt}),g=null}let he=new Ux;he.setAnimationLoop(Se),this.setAnimationLoop=function($){te=$},this.dispose=function(){}}},Pr=new ri,G2=new se;function H2(n,t){function e(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function i(m,p){p.color.getRGB(m.fogColor.value,rp(n)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function s(m,p,_,M,v){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(m,p):p.isMeshToonMaterial?(r(m,p),u(m,p)):p.isMeshPhongMaterial?(r(m,p),h(m,p)):p.isMeshStandardMaterial?(r(m,p),f(m,p),p.isMeshPhysicalMaterial&&d(m,p,v)):p.isMeshMatcapMaterial?(r(m,p),g(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),y(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(o(m,p),p.isLineDashedMaterial&&a(m,p)):p.isPointsMaterial?c(m,p,_,M):p.isSpriteMaterial?l(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,e(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===Nn&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,e(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===Nn&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,e(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,e(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let _=t.get(p),M=_.envMap,v=_.envMapRotation;M&&(m.envMap.value=M,Pr.copy(v),Pr.x*=-1,Pr.y*=-1,Pr.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&(Pr.y*=-1,Pr.z*=-1),m.envMapRotation.value.setFromMatrix4(G2.makeRotationFromEuler(Pr)),m.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,m.aoMapTransform))}function o(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform))}function a(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function c(m,p,_,M){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*_,m.scale.value=M*.5,p.map&&(m.map.value=p.map,e(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function l(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function u(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function f(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function d(m,p,_){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Nn&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=_.texture,m.transmissionSamplerSize.value.set(_.width,_.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function y(m,p){let _=t.get(p).light;m.referencePosition.value.setFromMatrixPosition(_.matrixWorld),m.nearDistance.value=_.shadow.camera.near,m.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function W2(n,t,e,i){let s={},r={},o=[],a=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function c(_,M){let v=M.program;i.uniformBlockBinding(_,v)}function l(_,M){let v=s[_.id];v===void 0&&(g(_),v=h(_),s[_.id]=v,_.addEventListener("dispose",m));let E=M.program;i.updateUBOMapping(_,E);let T=t.render.frame;r[_.id]!==T&&(f(_),r[_.id]=T)}function h(_){let M=u();_.__bindingPointIndex=M;let v=n.createBuffer(),E=_.__size,T=_.usage;return n.bindBuffer(n.UNIFORM_BUFFER,v),n.bufferData(n.UNIFORM_BUFFER,E,T),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,M,v),v}function u(){for(let _=0;_<a;_++)if(o.indexOf(_)===-1)return o.push(_),_;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(_){let M=s[_.id],v=_.uniforms,E=_.__cache;n.bindBuffer(n.UNIFORM_BUFFER,M);for(let T=0,I=v.length;T<I;T++){let C=Array.isArray(v[T])?v[T]:[v[T]];for(let S=0,b=C.length;S<b;S++){let P=C[S];if(d(P,T,S,E)===!0){let N=P.__offset,V=Array.isArray(P.value)?P.value:[P.value],G=0;for(let q=0;q<V.length;q++){let W=V[q],nt=y(W);typeof W=="number"||typeof W=="boolean"?(P.__data[0]=W,n.bufferSubData(n.UNIFORM_BUFFER,N+G,P.__data)):W.isMatrix3?(P.__data[0]=W.elements[0],P.__data[1]=W.elements[1],P.__data[2]=W.elements[2],P.__data[3]=0,P.__data[4]=W.elements[3],P.__data[5]=W.elements[4],P.__data[6]=W.elements[5],P.__data[7]=0,P.__data[8]=W.elements[6],P.__data[9]=W.elements[7],P.__data[10]=W.elements[8],P.__data[11]=0):(W.toArray(P.__data,G),G+=nt.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,N,P.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function d(_,M,v,E){let T=_.value,I=M+"_"+v;if(E[I]===void 0)return typeof T=="number"||typeof T=="boolean"?E[I]=T:E[I]=T.clone(),!0;{let C=E[I];if(typeof T=="number"||typeof T=="boolean"){if(C!==T)return E[I]=T,!0}else if(C.equals(T)===!1)return C.copy(T),!0}return!1}function g(_){let M=_.uniforms,v=0,E=16;for(let I=0,C=M.length;I<C;I++){let S=Array.isArray(M[I])?M[I]:[M[I]];for(let b=0,P=S.length;b<P;b++){let N=S[b],V=Array.isArray(N.value)?N.value:[N.value];for(let G=0,q=V.length;G<q;G++){let W=V[G],nt=y(W),O=v%E,ut=O%nt.boundary,xt=O+ut;v+=ut,xt!==0&&E-xt<nt.storage&&(v+=E-xt),N.__data=new Float32Array(nt.storage/Float32Array.BYTES_PER_ELEMENT),N.__offset=v,v+=nt.storage}}}let T=v%E;return T>0&&(v+=E-T),_.__size=v,_.__cache={},this}function y(_){let M={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(M.boundary=4,M.storage=4):_.isVector2?(M.boundary=8,M.storage=8):_.isVector3||_.isColor?(M.boundary=16,M.storage=12):_.isVector4?(M.boundary=16,M.storage=16):_.isMatrix3?(M.boundary=48,M.storage=48):_.isMatrix4?(M.boundary=64,M.storage=64):_.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",_),M}function m(_){let M=_.target;M.removeEventListener("dispose",m);let v=o.indexOf(M.__bindingPointIndex);o.splice(v,1),n.deleteBuffer(s[M.id]),delete s[M.id],delete r[M.id]}function p(){for(let _ in s)n.deleteBuffer(s[_]);o=[],s={},r={}}return{bind:c,update:l,dispose:p}}var Eu=class{constructor(t={}){let{canvas:e=ex(),context:i=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:f=!1}=t;this.isWebGLRenderer=!0;let d;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=i.getContextAttributes().alpha}else d=o;let g=new Uint32Array(4),y=new Int32Array(4),m=null,p=null,_=[],M=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ys,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let v=this,E=!1;this._outputColorSpace=Ge;let T=0,I=0,C=null,S=-1,b=null,P=new Ae,N=new Ae,V=null,G=new mt(0),q=0,W=e.width,nt=e.height,O=1,ut=null,xt=null,_t=new Ae(0,0,W,nt),Nt=new Ae(0,0,W,nt),te=!1,Se=new No,he=!1,$=!1,rt=new se,wt=new D,zt=new Ae,Rt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},oe=!1;function Fe(){return C===null?O:1}let L=i;function st(A,z){return e.getContext(A,z)}try{let A={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"180"}`),e.addEventListener("webglcontextlost",gt,!1),e.addEventListener("webglcontextrestored",Tt,!1),e.addEventListener("webglcontextcreationerror",lt,!1),L===null){let z="webgl2";if(L=st(z,A),L===null)throw st(z)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(A){throw console.error("THREE.WebGLRenderer: "+A.message),A}let tt,Q,J,dt,ot,pt,Qt,Jt,R,w,k,Y,it,Z,Dt,ft,It,Pt,at,bt,Xt,Ut,vt,ee;function U(){tt=new lw(L),tt.init(),Ut=new O2(L,tt),Q=new ew(L,tt,t,Ut),J=new z2(L,tt),Q.reversedDepthBuffer&&f&&J.buffers.depth.setReversed(!0),dt=new uw(L),ot=new w2,pt=new B2(L,tt,J,ot,Q,Ut,dt),Qt=new iw(v),Jt=new aw(v),R=new xM(L),vt=new jS(L,R),w=new cw(L,R,dt,vt),k=new dw(L,w,R,dt),at=new fw(L,Q,pt),ft=new nw(ot),Y=new S2(v,Qt,Jt,tt,Q,vt,ft),it=new H2(v,ot),Z=new E2,Dt=new L2(tt),Pt=new KS(v,Qt,Jt,J,k,d,c),It=new N2(v,k,Q),ee=new W2(L,dt,Q,J),bt=new tw(L,tt,dt),Xt=new hw(L,tt,dt),dt.programs=Y.programs,v.capabilities=Q,v.extensions=tt,v.properties=ot,v.renderLists=Z,v.shadowMap=It,v.state=J,v.info=dt}U();let ht=new Sp(v,L);this.xr=ht,this.getContext=function(){return L},this.getContextAttributes=function(){return L.getContextAttributes()},this.forceContextLoss=function(){let A=tt.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){let A=tt.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return O},this.setPixelRatio=function(A){A!==void 0&&(O=A,this.setSize(W,nt,!1))},this.getSize=function(A){return A.set(W,nt)},this.setSize=function(A,z,H=!0){if(ht.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}W=A,nt=z,e.width=Math.floor(A*O),e.height=Math.floor(z*O),H===!0&&(e.style.width=A+"px",e.style.height=z+"px"),this.setViewport(0,0,A,z)},this.getDrawingBufferSize=function(A){return A.set(W*O,nt*O).floor()},this.setDrawingBufferSize=function(A,z,H){W=A,nt=z,O=H,e.width=Math.floor(A*H),e.height=Math.floor(z*H),this.setViewport(0,0,A,z)},this.getCurrentViewport=function(A){return A.copy(P)},this.getViewport=function(A){return A.copy(_t)},this.setViewport=function(A,z,H,X){A.isVector4?_t.set(A.x,A.y,A.z,A.w):_t.set(A,z,H,X),J.viewport(P.copy(_t).multiplyScalar(O).round())},this.getScissor=function(A){return A.copy(Nt)},this.setScissor=function(A,z,H,X){A.isVector4?Nt.set(A.x,A.y,A.z,A.w):Nt.set(A,z,H,X),J.scissor(N.copy(Nt).multiplyScalar(O).round())},this.getScissorTest=function(){return te},this.setScissorTest=function(A){J.setScissorTest(te=A)},this.setOpaqueSort=function(A){ut=A},this.setTransparentSort=function(A){xt=A},this.getClearColor=function(A){return A.copy(Pt.getClearColor())},this.setClearColor=function(){Pt.setClearColor(...arguments)},this.getClearAlpha=function(){return Pt.getClearAlpha()},this.setClearAlpha=function(){Pt.setClearAlpha(...arguments)},this.clear=function(A=!0,z=!0,H=!0){let X=0;if(A){let B=!1;if(C!==null){let ct=C.texture.format;B=ct===Zh||ct===Yh||ct===qh}if(B){let ct=C.texture.type,Mt=ct===Pi||ct===Zs||ct===Vo||ct===Ho||ct===Hh||ct===Wh,Ct=Pt.getClearColor(),St=Pt.getClearAlpha(),Wt=Ct.r,qt=Ct.g,Ot=Ct.b;Mt?(g[0]=Wt,g[1]=qt,g[2]=Ot,g[3]=St,L.clearBufferuiv(L.COLOR,0,g)):(y[0]=Wt,y[1]=qt,y[2]=Ot,y[3]=St,L.clearBufferiv(L.COLOR,0,y))}else X|=L.COLOR_BUFFER_BIT}z&&(X|=L.DEPTH_BUFFER_BIT),H&&(X|=L.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),L.clear(X)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",gt,!1),e.removeEventListener("webglcontextrestored",Tt,!1),e.removeEventListener("webglcontextcreationerror",lt,!1),Pt.dispose(),Z.dispose(),Dt.dispose(),ot.dispose(),Qt.dispose(),Jt.dispose(),k.dispose(),vt.dispose(),ee.dispose(),Y.dispose(),ht.dispose(),ht.removeEventListener("sessionstart",ki),ht.removeEventListener("sessionend",w0),fr.stop()};function gt(A){A.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),E=!0}function Tt(){console.log("THREE.WebGLRenderer: Context Restored."),E=!1;let A=dt.autoReset,z=It.enabled,H=It.autoUpdate,X=It.needsUpdate,B=It.type;U(),dt.autoReset=A,It.enabled=z,It.autoUpdate=H,It.needsUpdate=X,It.type=B}function lt(A){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function et(A){let z=A.target;z.removeEventListener("dispose",et),Lt(z)}function Lt(A){Kt(A),ot.remove(A)}function Kt(A){let z=ot.get(A).programs;z!==void 0&&(z.forEach(function(H){Y.releaseProgram(H)}),A.isShaderMaterial&&Y.releaseShaderCache(A))}this.renderBufferDirect=function(A,z,H,X,B,ct){z===null&&(z=Rt);let Mt=B.isMesh&&B.matrixWorld.determinant()<0,Ct=B_(A,z,H,X,B);J.setMaterial(X,Mt);let St=H.index,Wt=1;if(X.wireframe===!0){if(St=w.getWireframeAttribute(H),St===void 0)return;Wt=2}let qt=H.drawRange,Ot=H.attributes.position,ae=qt.start*Wt,Ee=(qt.start+qt.count)*Wt;ct!==null&&(ae=Math.max(ae,ct.start*Wt),Ee=Math.min(Ee,(ct.start+ct.count)*Wt)),St!==null?(ae=Math.max(ae,0),Ee=Math.min(Ee,St.count)):Ot!=null&&(ae=Math.max(ae,0),Ee=Math.min(Ee,Ot.count));let Je=Ee-ae;if(Je<0||Je===1/0)return;vt.setup(B,X,Ct,H,St);let ke,Pe=bt;if(St!==null&&(ke=R.get(St),Pe=Xt,Pe.setIndex(ke)),B.isMesh)X.wireframe===!0?(J.setLineWidth(X.wireframeLinewidth*Fe()),Pe.setMode(L.LINES)):Pe.setMode(L.TRIANGLES);else if(B.isLine){let Vt=X.linewidth;Vt===void 0&&(Vt=1),J.setLineWidth(Vt*Fe()),B.isLineSegments?Pe.setMode(L.LINES):B.isLineLoop?Pe.setMode(L.LINE_LOOP):Pe.setMode(L.LINE_STRIP)}else B.isPoints?Pe.setMode(L.POINTS):B.isSprite&&Pe.setMode(L.TRIANGLES);if(B.isBatchedMesh)if(B._multiDrawInstances!==null)Co("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),Pe.renderMultiDrawInstances(B._multiDrawStarts,B._multiDrawCounts,B._multiDrawCount,B._multiDrawInstances);else if(tt.get("WEBGL_multi_draw"))Pe.renderMultiDraw(B._multiDrawStarts,B._multiDrawCounts,B._multiDrawCount);else{let Vt=B._multiDrawStarts,Ye=B._multiDrawCounts,de=B._multiDrawCount,jn=St?R.get(St).bytesPerElement:1,oo=ot.get(X).currentProgram.getUniforms();for(let ti=0;ti<de;ti++)oo.setValue(L,"_gl_DrawID",ti),Pe.render(Vt[ti]/jn,Ye[ti])}else if(B.isInstancedMesh)Pe.renderInstances(ae,Je,B.count);else if(H.isInstancedBufferGeometry){let Vt=H._maxInstanceCount!==void 0?H._maxInstanceCount:1/0,Ye=Math.min(H.instanceCount,Vt);Pe.renderInstances(ae,Je,Ye)}else Pe.render(ae,Je)};function ze(A,z,H){A.transparent===!0&&A.side===be&&A.forceSinglePass===!1?(A.side=Nn,A.needsUpdate=!0,Ec(A,z,H),A.side=fs,A.needsUpdate=!0,Ec(A,z,H),A.side=be):Ec(A,z,H)}this.compile=function(A,z,H=null){H===null&&(H=A),p=Dt.get(H),p.init(z),M.push(p),H.traverseVisible(function(B){B.isLight&&B.layers.test(z.layers)&&(p.pushLight(B),B.castShadow&&p.pushShadow(B))}),A!==H&&A.traverseVisible(function(B){B.isLight&&B.layers.test(z.layers)&&(p.pushLight(B),B.castShadow&&p.pushShadow(B))}),p.setupLights();let X=new Set;return A.traverse(function(B){if(!(B.isMesh||B.isPoints||B.isLine||B.isSprite))return;let ct=B.material;if(ct)if(Array.isArray(ct))for(let Mt=0;Mt<ct.length;Mt++){let Ct=ct[Mt];ze(Ct,H,B),X.add(Ct)}else ze(ct,H,B),X.add(ct)}),p=M.pop(),X},this.compileAsync=function(A,z,H=null){let X=this.compile(A,z,H);return new Promise(B=>{function ct(){if(X.forEach(function(Mt){ot.get(Mt).currentProgram.isReady()&&X.delete(Mt)}),X.size===0){B(A);return}setTimeout(ct,10)}tt.get("KHR_parallel_shader_compile")!==null?ct():setTimeout(ct,10)})};let Me=null;function ss(A){Me&&Me(A)}function ki(){fr.stop()}function w0(){fr.start()}let fr=new Ux;fr.setAnimationLoop(ss),typeof self<"u"&&fr.setContext(self),this.setAnimationLoop=function(A){Me=A,ht.setAnimationLoop(A),A===null?fr.stop():fr.start()},ht.addEventListener("sessionstart",ki),ht.addEventListener("sessionend",w0),this.render=function(A,z){if(z!==void 0&&z.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(E===!0)return;if(A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),z.parent===null&&z.matrixWorldAutoUpdate===!0&&z.updateMatrixWorld(),ht.enabled===!0&&ht.isPresenting===!0&&(ht.cameraAutoUpdate===!0&&ht.updateCamera(z),z=ht.getCamera()),A.isScene===!0&&A.onBeforeRender(v,A,z,C),p=Dt.get(A,M.length),p.init(z),M.push(p),rt.multiplyMatrices(z.projectionMatrix,z.matrixWorldInverse),Se.setFromProjectionMatrix(rt,Ti,z.reversedDepth),$=this.localClippingEnabled,he=ft.init(this.clippingPlanes,$),m=Z.get(A,_.length),m.init(),_.push(m),ht.enabled===!0&&ht.isPresenting===!0){let ct=v.xr.getDepthSensingMesh();ct!==null&&Jf(ct,z,-1/0,v.sortObjects)}Jf(A,z,0,v.sortObjects),m.finish(),v.sortObjects===!0&&m.sort(ut,xt),oe=ht.enabled===!1||ht.isPresenting===!1||ht.hasDepthSensing()===!1,oe&&Pt.addToRenderList(m,A),this.info.render.frame++,he===!0&&ft.beginShadows();let H=p.state.shadowsArray;It.render(H,A,z),he===!0&&ft.endShadows(),this.info.autoReset===!0&&this.info.reset();let X=m.opaque,B=m.transmissive;if(p.setupLights(),z.isArrayCamera){let ct=z.cameras;if(B.length>0)for(let Mt=0,Ct=ct.length;Mt<Ct;Mt++){let St=ct[Mt];E0(X,B,A,St)}oe&&Pt.render(A);for(let Mt=0,Ct=ct.length;Mt<Ct;Mt++){let St=ct[Mt];T0(m,A,St,St.viewport)}}else B.length>0&&E0(X,B,A,z),oe&&Pt.render(A),T0(m,A,z);C!==null&&I===0&&(pt.updateMultisampleRenderTarget(C),pt.updateRenderTargetMipmap(C)),A.isScene===!0&&A.onAfterRender(v,A,z),vt.resetDefaultState(),S=-1,b=null,M.pop(),M.length>0?(p=M[M.length-1],he===!0&&ft.setGlobalState(v.clippingPlanes,p.state.camera)):p=null,_.pop(),_.length>0?m=_[_.length-1]:m=null};function Jf(A,z,H,X){if(A.visible===!1)return;if(A.layers.test(z.layers)){if(A.isGroup)H=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update(z);else if(A.isLight)p.pushLight(A),A.castShadow&&p.pushShadow(A);else if(A.isSprite){if(!A.frustumCulled||Se.intersectsSprite(A)){X&&zt.setFromMatrixPosition(A.matrixWorld).applyMatrix4(rt);let Mt=k.update(A),Ct=A.material;Ct.visible&&m.push(A,Mt,Ct,H,zt.z,null)}}else if((A.isMesh||A.isLine||A.isPoints)&&(!A.frustumCulled||Se.intersectsObject(A))){let Mt=k.update(A),Ct=A.material;if(X&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),zt.copy(A.boundingSphere.center)):(Mt.boundingSphere===null&&Mt.computeBoundingSphere(),zt.copy(Mt.boundingSphere.center)),zt.applyMatrix4(A.matrixWorld).applyMatrix4(rt)),Array.isArray(Ct)){let St=Mt.groups;for(let Wt=0,qt=St.length;Wt<qt;Wt++){let Ot=St[Wt],ae=Ct[Ot.materialIndex];ae&&ae.visible&&m.push(A,Mt,ae,H,zt.z,Ot)}}else Ct.visible&&m.push(A,Mt,Ct,H,zt.z,null)}}let ct=A.children;for(let Mt=0,Ct=ct.length;Mt<Ct;Mt++)Jf(ct[Mt],z,H,X)}function T0(A,z,H,X){let B=A.opaque,ct=A.transmissive,Mt=A.transparent;p.setupLightsView(H),he===!0&&ft.setGlobalState(v.clippingPlanes,H),X&&J.viewport(P.copy(X)),B.length>0&&Tc(B,z,H),ct.length>0&&Tc(ct,z,H),Mt.length>0&&Tc(Mt,z,H),J.buffers.depth.setTest(!0),J.buffers.depth.setMask(!0),J.buffers.color.setMask(!0),J.setPolygonOffset(!1)}function E0(A,z,H,X){if((H.isScene===!0?H.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[X.id]===void 0&&(p.state.transmissionRenderTarget[X.id]=new Vi(1,1,{generateMipmaps:!0,type:tt.has("EXT_color_buffer_half_float")||tt.has("EXT_color_buffer_float")?Go:Pi,minFilter:qi,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ue.workingColorSpace}));let ct=p.state.transmissionRenderTarget[X.id],Mt=X.viewport||P;ct.setSize(Mt.z*v.transmissionResolutionScale,Mt.w*v.transmissionResolutionScale);let Ct=v.getRenderTarget(),St=v.getActiveCubeFace(),Wt=v.getActiveMipmapLevel();v.setRenderTarget(ct),v.getClearColor(G),q=v.getClearAlpha(),q<1&&v.setClearColor(16777215,.5),v.clear(),oe&&Pt.render(H);let qt=v.toneMapping;v.toneMapping=ys;let Ot=X.viewport;if(X.viewport!==void 0&&(X.viewport=void 0),p.setupLightsView(X),he===!0&&ft.setGlobalState(v.clippingPlanes,X),Tc(A,H,X),pt.updateMultisampleRenderTarget(ct),pt.updateRenderTargetMipmap(ct),tt.has("WEBGL_multisampled_render_to_texture")===!1){let ae=!1;for(let Ee=0,Je=z.length;Ee<Je;Ee++){let ke=z[Ee],Pe=ke.object,Vt=ke.geometry,Ye=ke.material,de=ke.group;if(Ye.side===be&&Pe.layers.test(X.layers)){let jn=Ye.side;Ye.side=Nn,Ye.needsUpdate=!0,A0(Pe,H,X,Vt,Ye,de),Ye.side=jn,Ye.needsUpdate=!0,ae=!0}}ae===!0&&(pt.updateMultisampleRenderTarget(ct),pt.updateRenderTargetMipmap(ct))}v.setRenderTarget(Ct,St,Wt),v.setClearColor(G,q),Ot!==void 0&&(X.viewport=Ot),v.toneMapping=qt}function Tc(A,z,H){let X=z.isScene===!0?z.overrideMaterial:null;for(let B=0,ct=A.length;B<ct;B++){let Mt=A[B],Ct=Mt.object,St=Mt.geometry,Wt=Mt.group,qt=Mt.material;qt.allowOverride===!0&&X!==null&&(qt=X),Ct.layers.test(H.layers)&&A0(Ct,z,H,St,qt,Wt)}}function A0(A,z,H,X,B,ct){A.onBeforeRender(v,z,H,X,B,ct),A.modelViewMatrix.multiplyMatrices(H.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),B.onBeforeRender(v,z,H,X,A,ct),B.transparent===!0&&B.side===be&&B.forceSinglePass===!1?(B.side=Nn,B.needsUpdate=!0,v.renderBufferDirect(H,z,X,B,A,ct),B.side=fs,B.needsUpdate=!0,v.renderBufferDirect(H,z,X,B,A,ct),B.side=be):v.renderBufferDirect(H,z,X,B,A,ct),A.onAfterRender(v,z,H,X,B,ct)}function Ec(A,z,H){z.isScene!==!0&&(z=Rt);let X=ot.get(A),B=p.state.lights,ct=p.state.shadowsArray,Mt=B.state.version,Ct=Y.getParameters(A,B.state,ct,z,H),St=Y.getProgramCacheKey(Ct),Wt=X.programs;X.environment=A.isMeshStandardMaterial?z.environment:null,X.fog=z.fog,X.envMap=(A.isMeshStandardMaterial?Jt:Qt).get(A.envMap||X.environment),X.envMapRotation=X.environment!==null&&A.envMap===null?z.environmentRotation:A.envMapRotation,Wt===void 0&&(A.addEventListener("dispose",et),Wt=new Map,X.programs=Wt);let qt=Wt.get(St);if(qt!==void 0){if(X.currentProgram===qt&&X.lightsStateVersion===Mt)return R0(A,Ct),qt}else Ct.uniforms=Y.getUniforms(A),A.onBeforeCompile(Ct,v),qt=Y.acquireProgram(Ct,St),Wt.set(St,qt),X.uniforms=Ct.uniforms;let Ot=X.uniforms;return(!A.isShaderMaterial&&!A.isRawShaderMaterial||A.clipping===!0)&&(Ot.clippingPlanes=ft.uniform),R0(A,Ct),X.needsLights=k_(A),X.lightsStateVersion=Mt,X.needsLights&&(Ot.ambientLightColor.value=B.state.ambient,Ot.lightProbe.value=B.state.probe,Ot.directionalLights.value=B.state.directional,Ot.directionalLightShadows.value=B.state.directionalShadow,Ot.spotLights.value=B.state.spot,Ot.spotLightShadows.value=B.state.spotShadow,Ot.rectAreaLights.value=B.state.rectArea,Ot.ltc_1.value=B.state.rectAreaLTC1,Ot.ltc_2.value=B.state.rectAreaLTC2,Ot.pointLights.value=B.state.point,Ot.pointLightShadows.value=B.state.pointShadow,Ot.hemisphereLights.value=B.state.hemi,Ot.directionalShadowMap.value=B.state.directionalShadowMap,Ot.directionalShadowMatrix.value=B.state.directionalShadowMatrix,Ot.spotShadowMap.value=B.state.spotShadowMap,Ot.spotLightMatrix.value=B.state.spotLightMatrix,Ot.spotLightMap.value=B.state.spotLightMap,Ot.pointShadowMap.value=B.state.pointShadowMap,Ot.pointShadowMatrix.value=B.state.pointShadowMatrix),X.currentProgram=qt,X.uniformsList=null,qt}function C0(A){if(A.uniformsList===null){let z=A.currentProgram.getUniforms();A.uniformsList=Zo.seqWithValue(z.seq,A.uniforms)}return A.uniformsList}function R0(A,z){let H=ot.get(A);H.outputColorSpace=z.outputColorSpace,H.batching=z.batching,H.batchingColor=z.batchingColor,H.instancing=z.instancing,H.instancingColor=z.instancingColor,H.instancingMorph=z.instancingMorph,H.skinning=z.skinning,H.morphTargets=z.morphTargets,H.morphNormals=z.morphNormals,H.morphColors=z.morphColors,H.morphTargetsCount=z.morphTargetsCount,H.numClippingPlanes=z.numClippingPlanes,H.numIntersection=z.numClipIntersection,H.vertexAlphas=z.vertexAlphas,H.vertexTangents=z.vertexTangents,H.toneMapping=z.toneMapping}function B_(A,z,H,X,B){z.isScene!==!0&&(z=Rt),pt.resetTextureUnits();let ct=z.fog,Mt=X.isMeshStandardMaterial?z.environment:null,Ct=C===null?v.outputColorSpace:C.isXRRenderTarget===!0?C.texture.colorSpace:Mr,St=(X.isMeshStandardMaterial?Jt:Qt).get(X.envMap||Mt),Wt=X.vertexColors===!0&&!!H.attributes.color&&H.attributes.color.itemSize===4,qt=!!H.attributes.tangent&&(!!X.normalMap||X.anisotropy>0),Ot=!!H.morphAttributes.position,ae=!!H.morphAttributes.normal,Ee=!!H.morphAttributes.color,Je=ys;X.toneMapped&&(C===null||C.isXRRenderTarget===!0)&&(Je=v.toneMapping);let ke=H.morphAttributes.position||H.morphAttributes.normal||H.morphAttributes.color,Pe=ke!==void 0?ke.length:0,Vt=ot.get(X),Ye=p.state.lights;if(he===!0&&($===!0||A!==b)){let Rn=A===b&&X.id===S;ft.setState(X,A,Rn)}let de=!1;X.version===Vt.__version?(Vt.needsLights&&Vt.lightsStateVersion!==Ye.state.version||Vt.outputColorSpace!==Ct||B.isBatchedMesh&&Vt.batching===!1||!B.isBatchedMesh&&Vt.batching===!0||B.isBatchedMesh&&Vt.batchingColor===!0&&B.colorTexture===null||B.isBatchedMesh&&Vt.batchingColor===!1&&B.colorTexture!==null||B.isInstancedMesh&&Vt.instancing===!1||!B.isInstancedMesh&&Vt.instancing===!0||B.isSkinnedMesh&&Vt.skinning===!1||!B.isSkinnedMesh&&Vt.skinning===!0||B.isInstancedMesh&&Vt.instancingColor===!0&&B.instanceColor===null||B.isInstancedMesh&&Vt.instancingColor===!1&&B.instanceColor!==null||B.isInstancedMesh&&Vt.instancingMorph===!0&&B.morphTexture===null||B.isInstancedMesh&&Vt.instancingMorph===!1&&B.morphTexture!==null||Vt.envMap!==St||X.fog===!0&&Vt.fog!==ct||Vt.numClippingPlanes!==void 0&&(Vt.numClippingPlanes!==ft.numPlanes||Vt.numIntersection!==ft.numIntersection)||Vt.vertexAlphas!==Wt||Vt.vertexTangents!==qt||Vt.morphTargets!==Ot||Vt.morphNormals!==ae||Vt.morphColors!==Ee||Vt.toneMapping!==Je||Vt.morphTargetsCount!==Pe)&&(de=!0):(de=!0,Vt.__version=X.version);let jn=Vt.currentProgram;de===!0&&(jn=Ec(X,z,B));let oo=!1,ti=!1,Na=!1,Ze=jn.getUniforms(),ui=Vt.uniforms;if(J.useProgram(jn.program)&&(oo=!0,ti=!0,Na=!0),X.id!==S&&(S=X.id,ti=!0),oo||b!==A){J.buffers.depth.getReversed()&&A.reversedDepth!==!0&&(A._reversedDepth=!0,A.updateProjectionMatrix()),Ze.setValue(L,"projectionMatrix",A.projectionMatrix),Ze.setValue(L,"viewMatrix",A.matrixWorldInverse);let kn=Ze.map.cameraPosition;kn!==void 0&&kn.setValue(L,wt.setFromMatrixPosition(A.matrixWorld)),Q.logarithmicDepthBuffer&&Ze.setValue(L,"logDepthBufFC",2/(Math.log(A.far+1)/Math.LN2)),(X.isMeshPhongMaterial||X.isMeshToonMaterial||X.isMeshLambertMaterial||X.isMeshBasicMaterial||X.isMeshStandardMaterial||X.isShaderMaterial)&&Ze.setValue(L,"isOrthographic",A.isOrthographicCamera===!0),b!==A&&(b=A,ti=!0,Na=!0)}if(B.isSkinnedMesh){Ze.setOptional(L,B,"bindMatrix"),Ze.setOptional(L,B,"bindMatrixInverse");let Rn=B.skeleton;Rn&&(Rn.boneTexture===null&&Rn.computeBoneTexture(),Ze.setValue(L,"boneTexture",Rn.boneTexture,pt))}B.isBatchedMesh&&(Ze.setOptional(L,B,"batchingTexture"),Ze.setValue(L,"batchingTexture",B._matricesTexture,pt),Ze.setOptional(L,B,"batchingIdTexture"),Ze.setValue(L,"batchingIdTexture",B._indirectTexture,pt),Ze.setOptional(L,B,"batchingColorTexture"),B._colorsTexture!==null&&Ze.setValue(L,"batchingColorTexture",B._colorsTexture,pt));let fi=H.morphAttributes;if((fi.position!==void 0||fi.normal!==void 0||fi.color!==void 0)&&at.update(B,H,jn),(ti||Vt.receiveShadow!==B.receiveShadow)&&(Vt.receiveShadow=B.receiveShadow,Ze.setValue(L,"receiveShadow",B.receiveShadow)),X.isMeshGouraudMaterial&&X.envMap!==null&&(ui.envMap.value=St,ui.flipEnvMap.value=St.isCubeTexture&&St.isRenderTargetTexture===!1?-1:1),X.isMeshStandardMaterial&&X.envMap===null&&z.environment!==null&&(ui.envMapIntensity.value=z.environmentIntensity),ti&&(Ze.setValue(L,"toneMappingExposure",v.toneMappingExposure),Vt.needsLights&&O_(ui,Na),ct&&X.fog===!0&&it.refreshFogUniforms(ui,ct),it.refreshMaterialUniforms(ui,X,O,nt,p.state.transmissionRenderTarget[A.id]),Zo.upload(L,C0(Vt),ui,pt)),X.isShaderMaterial&&X.uniformsNeedUpdate===!0&&(Zo.upload(L,C0(Vt),ui,pt),X.uniformsNeedUpdate=!1),X.isSpriteMaterial&&Ze.setValue(L,"center",B.center),Ze.setValue(L,"modelViewMatrix",B.modelViewMatrix),Ze.setValue(L,"normalMatrix",B.normalMatrix),Ze.setValue(L,"modelMatrix",B.matrixWorld),X.isShaderMaterial||X.isRawShaderMaterial){let Rn=X.uniformsGroups;for(let kn=0,Qf=Rn.length;kn<Qf;kn++){let dr=Rn[kn];ee.update(dr,jn),ee.bind(dr,jn)}}return jn}function O_(A,z){A.ambientLightColor.needsUpdate=z,A.lightProbe.needsUpdate=z,A.directionalLights.needsUpdate=z,A.directionalLightShadows.needsUpdate=z,A.pointLights.needsUpdate=z,A.pointLightShadows.needsUpdate=z,A.spotLights.needsUpdate=z,A.spotLightShadows.needsUpdate=z,A.rectAreaLights.needsUpdate=z,A.hemisphereLights.needsUpdate=z}function k_(A){return A.isMeshLambertMaterial||A.isMeshToonMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isShadowMaterial||A.isShaderMaterial&&A.lights===!0}this.getActiveCubeFace=function(){return T},this.getActiveMipmapLevel=function(){return I},this.getRenderTarget=function(){return C},this.setRenderTargetTextures=function(A,z,H){let X=ot.get(A);X.__autoAllocateDepthBuffer=A.resolveDepthBuffer===!1,X.__autoAllocateDepthBuffer===!1&&(X.__useRenderToTexture=!1),ot.get(A.texture).__webglTexture=z,ot.get(A.depthTexture).__webglTexture=X.__autoAllocateDepthBuffer?void 0:H,X.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(A,z){let H=ot.get(A);H.__webglFramebuffer=z,H.__useDefaultFramebuffer=z===void 0};let V_=L.createFramebuffer();this.setRenderTarget=function(A,z=0,H=0){C=A,T=z,I=H;let X=!0,B=null,ct=!1,Mt=!1;if(A){let St=ot.get(A);if(St.__useDefaultFramebuffer!==void 0)J.bindFramebuffer(L.FRAMEBUFFER,null),X=!1;else if(St.__webglFramebuffer===void 0)pt.setupRenderTarget(A);else if(St.__hasExternalTextures)pt.rebindTextures(A,ot.get(A.texture).__webglTexture,ot.get(A.depthTexture).__webglTexture);else if(A.depthBuffer){let Ot=A.depthTexture;if(St.__boundDepthTexture!==Ot){if(Ot!==null&&ot.has(Ot)&&(A.width!==Ot.image.width||A.height!==Ot.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");pt.setupDepthRenderbuffer(A)}}let Wt=A.texture;(Wt.isData3DTexture||Wt.isDataArrayTexture||Wt.isCompressedArrayTexture)&&(Mt=!0);let qt=ot.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(Array.isArray(qt[z])?B=qt[z][H]:B=qt[z],ct=!0):A.samples>0&&pt.useMultisampledRTT(A)===!1?B=ot.get(A).__webglMultisampledFramebuffer:Array.isArray(qt)?B=qt[H]:B=qt,P.copy(A.viewport),N.copy(A.scissor),V=A.scissorTest}else P.copy(_t).multiplyScalar(O).floor(),N.copy(Nt).multiplyScalar(O).floor(),V=te;if(H!==0&&(B=V_),J.bindFramebuffer(L.FRAMEBUFFER,B)&&X&&J.drawBuffers(A,B),J.viewport(P),J.scissor(N),J.setScissorTest(V),ct){let St=ot.get(A.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_CUBE_MAP_POSITIVE_X+z,St.__webglTexture,H)}else if(Mt){let St=z;for(let Wt=0;Wt<A.textures.length;Wt++){let qt=ot.get(A.textures[Wt]);L.framebufferTextureLayer(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0+Wt,qt.__webglTexture,H,St)}}else if(A!==null&&H!==0){let St=ot.get(A.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,St.__webglTexture,H)}S=-1},this.readRenderTargetPixels=function(A,z,H,X,B,ct,Mt,Ct=0){if(!(A&&A.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let St=ot.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Mt!==void 0&&(St=St[Mt]),St){J.bindFramebuffer(L.FRAMEBUFFER,St);try{let Wt=A.textures[Ct],qt=Wt.format,Ot=Wt.type;if(!Q.textureFormatReadable(qt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Q.textureTypeReadable(Ot)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}z>=0&&z<=A.width-X&&H>=0&&H<=A.height-B&&(A.textures.length>1&&L.readBuffer(L.COLOR_ATTACHMENT0+Ct),L.readPixels(z,H,X,B,Ut.convert(qt),Ut.convert(Ot),ct))}finally{let Wt=C!==null?ot.get(C).__webglFramebuffer:null;J.bindFramebuffer(L.FRAMEBUFFER,Wt)}}},this.readRenderTargetPixelsAsync=async function(A,z,H,X,B,ct,Mt,Ct=0){if(!(A&&A.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let St=ot.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Mt!==void 0&&(St=St[Mt]),St)if(z>=0&&z<=A.width-X&&H>=0&&H<=A.height-B){J.bindFramebuffer(L.FRAMEBUFFER,St);let Wt=A.textures[Ct],qt=Wt.format,Ot=Wt.type;if(!Q.textureFormatReadable(qt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Q.textureTypeReadable(Ot))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let ae=L.createBuffer();L.bindBuffer(L.PIXEL_PACK_BUFFER,ae),L.bufferData(L.PIXEL_PACK_BUFFER,ct.byteLength,L.STREAM_READ),A.textures.length>1&&L.readBuffer(L.COLOR_ATTACHMENT0+Ct),L.readPixels(z,H,X,B,Ut.convert(qt),Ut.convert(Ot),0);let Ee=C!==null?ot.get(C).__webglFramebuffer:null;J.bindFramebuffer(L.FRAMEBUFFER,Ee);let Je=L.fenceSync(L.SYNC_GPU_COMMANDS_COMPLETE,0);return L.flush(),await nx(L,Je,4),L.bindBuffer(L.PIXEL_PACK_BUFFER,ae),L.getBufferSubData(L.PIXEL_PACK_BUFFER,0,ct),L.deleteBuffer(ae),L.deleteSync(Je),ct}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(A,z=null,H=0){let X=Math.pow(2,-H),B=Math.floor(A.image.width*X),ct=Math.floor(A.image.height*X),Mt=z!==null?z.x:0,Ct=z!==null?z.y:0;pt.setTexture2D(A,0),L.copyTexSubImage2D(L.TEXTURE_2D,H,0,0,Mt,Ct,B,ct),J.unbindTexture()};let G_=L.createFramebuffer(),H_=L.createFramebuffer();this.copyTextureToTexture=function(A,z,H=null,X=null,B=0,ct=null){ct===null&&(B!==0?(Co("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),ct=B,B=0):ct=0);let Mt,Ct,St,Wt,qt,Ot,ae,Ee,Je,ke=A.isCompressedTexture?A.mipmaps[ct]:A.image;if(H!==null)Mt=H.max.x-H.min.x,Ct=H.max.y-H.min.y,St=H.isBox3?H.max.z-H.min.z:1,Wt=H.min.x,qt=H.min.y,Ot=H.isBox3?H.min.z:0;else{let fi=Math.pow(2,-B);Mt=Math.floor(ke.width*fi),Ct=Math.floor(ke.height*fi),A.isDataArrayTexture?St=ke.depth:A.isData3DTexture?St=Math.floor(ke.depth*fi):St=1,Wt=0,qt=0,Ot=0}X!==null?(ae=X.x,Ee=X.y,Je=X.z):(ae=0,Ee=0,Je=0);let Pe=Ut.convert(z.format),Vt=Ut.convert(z.type),Ye;z.isData3DTexture?(pt.setTexture3D(z,0),Ye=L.TEXTURE_3D):z.isDataArrayTexture||z.isCompressedArrayTexture?(pt.setTexture2DArray(z,0),Ye=L.TEXTURE_2D_ARRAY):(pt.setTexture2D(z,0),Ye=L.TEXTURE_2D),L.pixelStorei(L.UNPACK_FLIP_Y_WEBGL,z.flipY),L.pixelStorei(L.UNPACK_PREMULTIPLY_ALPHA_WEBGL,z.premultiplyAlpha),L.pixelStorei(L.UNPACK_ALIGNMENT,z.unpackAlignment);let de=L.getParameter(L.UNPACK_ROW_LENGTH),jn=L.getParameter(L.UNPACK_IMAGE_HEIGHT),oo=L.getParameter(L.UNPACK_SKIP_PIXELS),ti=L.getParameter(L.UNPACK_SKIP_ROWS),Na=L.getParameter(L.UNPACK_SKIP_IMAGES);L.pixelStorei(L.UNPACK_ROW_LENGTH,ke.width),L.pixelStorei(L.UNPACK_IMAGE_HEIGHT,ke.height),L.pixelStorei(L.UNPACK_SKIP_PIXELS,Wt),L.pixelStorei(L.UNPACK_SKIP_ROWS,qt),L.pixelStorei(L.UNPACK_SKIP_IMAGES,Ot);let Ze=A.isDataArrayTexture||A.isData3DTexture,ui=z.isDataArrayTexture||z.isData3DTexture;if(A.isDepthTexture){let fi=ot.get(A),Rn=ot.get(z),kn=ot.get(fi.__renderTarget),Qf=ot.get(Rn.__renderTarget);J.bindFramebuffer(L.READ_FRAMEBUFFER,kn.__webglFramebuffer),J.bindFramebuffer(L.DRAW_FRAMEBUFFER,Qf.__webglFramebuffer);for(let dr=0;dr<St;dr++)Ze&&(L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,ot.get(A).__webglTexture,B,Ot+dr),L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,ot.get(z).__webglTexture,ct,Je+dr)),L.blitFramebuffer(Wt,qt,Mt,Ct,ae,Ee,Mt,Ct,L.DEPTH_BUFFER_BIT,L.NEAREST);J.bindFramebuffer(L.READ_FRAMEBUFFER,null),J.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else if(B!==0||A.isRenderTargetTexture||ot.has(A)){let fi=ot.get(A),Rn=ot.get(z);J.bindFramebuffer(L.READ_FRAMEBUFFER,G_),J.bindFramebuffer(L.DRAW_FRAMEBUFFER,H_);for(let kn=0;kn<St;kn++)Ze?L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,fi.__webglTexture,B,Ot+kn):L.framebufferTexture2D(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,fi.__webglTexture,B),ui?L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,Rn.__webglTexture,ct,Je+kn):L.framebufferTexture2D(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,Rn.__webglTexture,ct),B!==0?L.blitFramebuffer(Wt,qt,Mt,Ct,ae,Ee,Mt,Ct,L.COLOR_BUFFER_BIT,L.NEAREST):ui?L.copyTexSubImage3D(Ye,ct,ae,Ee,Je+kn,Wt,qt,Mt,Ct):L.copyTexSubImage2D(Ye,ct,ae,Ee,Wt,qt,Mt,Ct);J.bindFramebuffer(L.READ_FRAMEBUFFER,null),J.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else ui?A.isDataTexture||A.isData3DTexture?L.texSubImage3D(Ye,ct,ae,Ee,Je,Mt,Ct,St,Pe,Vt,ke.data):z.isCompressedArrayTexture?L.compressedTexSubImage3D(Ye,ct,ae,Ee,Je,Mt,Ct,St,Pe,ke.data):L.texSubImage3D(Ye,ct,ae,Ee,Je,Mt,Ct,St,Pe,Vt,ke):A.isDataTexture?L.texSubImage2D(L.TEXTURE_2D,ct,ae,Ee,Mt,Ct,Pe,Vt,ke.data):A.isCompressedTexture?L.compressedTexSubImage2D(L.TEXTURE_2D,ct,ae,Ee,ke.width,ke.height,Pe,ke.data):L.texSubImage2D(L.TEXTURE_2D,ct,ae,Ee,Mt,Ct,Pe,Vt,ke);L.pixelStorei(L.UNPACK_ROW_LENGTH,de),L.pixelStorei(L.UNPACK_IMAGE_HEIGHT,jn),L.pixelStorei(L.UNPACK_SKIP_PIXELS,oo),L.pixelStorei(L.UNPACK_SKIP_ROWS,ti),L.pixelStorei(L.UNPACK_SKIP_IMAGES,Na),ct===0&&z.generateMipmaps&&L.generateMipmap(Ye),J.unbindTexture()},this.initRenderTarget=function(A){ot.get(A).__webglFramebuffer===void 0&&pt.setupRenderTarget(A)},this.initTexture=function(A){A.isCubeTexture?pt.setTextureCube(A,0):A.isData3DTexture?pt.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?pt.setTexture2DArray(A,0):pt.setTexture2D(A,0),J.unbindTexture()},this.resetState=function(){T=0,I=0,C=null,J.reset(),vt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ti}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=ue._getDrawingBufferColorSpace(t),e.unpackColorSpace=ue._getUnpackColorSpace()}};var Mn=["#e8413c","#2f7df0","#f2b61f","#1fb574","#b25be8","#f27a2c"],nn=[{id:"glass",name:"Glass Bay",blurb:"Open ice, nowhere to hide",shape:"circle",hole:0,rocks:[],sky:"day"},{id:"boulder",name:"Boulder Shelf",blurb:"Square floe, rocks to bank off",shape:"square",hole:0,rocks:[[0,0,.75],[.36,.36,.5],[-.36,.36,.5],[.36,-.36,.5],[-.36,-.36,.5]],sky:"dusk"},{id:"drain",name:"The Drain",blurb:"Open water in the middle",shape:"circle",hole:1.7,rocks:[],sky:"night"},{id:"clover",name:"Clover",blurb:"Three lobes, tight necks",shape:"trefoil",hole:0,rocks:[[0,0,.6]],sky:"day"}],bn=[{id:"ghost",name:"Ghost",blurb:"Glide straight through other penguins",color:"#9fe8ff",icon:'<path d="M5 21V11a7 7 0 0 1 14 0v10l-2.4-2-2.3 2-2.3-2-2.3 2-2.3-2z"/><circle cx="9.6" cy="11" r="1.4" fill="#06283a"/><circle cx="14.4" cy="11" r="1.4" fill="#06283a"/>'},{id:"speed",name:"Speed boost",blurb:"Launch 50% harder",color:"#ffd23f",icon:'<path d="M13.5 2 5 13.5h5.5L9 22l9.5-12.5H13z"/>'},{id:"stone",name:"Stone",blurb:"Heavy, and nearly impossible to move until your next turn",color:"#c4ccd4",icon:'<path d="M7 5.5 14.5 4l5 5.5L21 17l-4 3.5H6L3 15l1-6z"/><path d="m7 5.5 3.5 5.5L4 9m6.500 2 9-1.500M10.500 11 9 20.500" fill="none" stroke="#06283a" stroke-width="1.300"/>'},{id:"bumper",name:"Rubber bumper",blurb:"Leaves a bouncy bumper where you launched from",color:"#ff6a8a",icon:'<circle cx="12" cy="12" r="9.500"/><circle cx="12" cy="12" r="5.500" fill="#fff"/><circle cx="12" cy="12" r="2.500"/>'},{id:"swap",name:"Swap",blurb:"Trade places with the rival nearest your arrow\u2019s tip",color:"#b78bff",icon:'<path d="M4 8.500 9 4v3h9v3.200H9V13zM20 15.500 15 11v3H6v3.200h9V20z"/>'},{id:"ring",name:"Life ring",blurb:"Goes on by itself and saves this penguin from one fall",color:"#ff9a3d",icon:'<path fill-rule="evenodd" d="M12 2.500a9.500 9.500 0 1 0 0 19 9.500 9.500 0 0 0 0-19zm0 5.500a4 4 0 1 1 0 8 4 4 0 0 1 0-8z"/><path d="M9.500 3v5.500M14.500 3v5.500M9.500 15.500V21M14.500 15.500V21M3 9.500h5.500M3 14.500h5.500M15.500 9.500H21M15.500 14.500H21" stroke="#fff" stroke-width="1.600"/>'},{id:"blast",name:"Shockwave",blurb:"Goes off on your first hit, or where you stop, and blasts rivals away",color:"#ff7a45",icon:'<path d="M12 1.500l2.300 5.400 5.300-2.600-2 5.500 5.400 2.200-5.400 2.200 2 5.500-5.300-2.600L12 22.500l-2.300-5.400-5.300 2.600 2-5.500L1 12l5.400-2.200-2-5.500 5.300 2.600z"/><circle cx="12" cy="12" r="3.200" fill="#fff"/>'},{id:"giant",name:"Giant fish",blurb:"Eat up! Twice the penguin for one launch",color:"#4fdc8b",icon:'<path d="M2.500 12c3-5 9.500-6.500 14-2l4.500-3.500v11L16.500 14c-4.500 4.500-11 3-14-2z"/><circle cx="7.500" cy="11" r="1.200" fill="#06283a"/>'}],[zl,Tp,Zi,Ox,$i,vs,Cu,Ur]=[0,1,2,3,4,5,6,7],Ep=["Clear","Wind","Blizzard","Surprise"],Ru=[{n:"Team Frost",c:"#6fd3ff"},{n:"Team Ember",c:"#ff8a4c"}],Iu=[["Happy",0],["Sad",0],["Funny",0],["Backflip",3],["Worm",6],["Moonwalk",10]],Bl=["A polar bear","An orca","A giant skua"],kx=["Penguin Slide","Crazy Eights"],Vx=["Off","Rare","Some","Lots"],Gx=[0,.14,.28,.55],Hx=[0,2,4,6],Wx=["Everyone","Only you","Mixed"],Pu=[["none","No hat",0],["beanie","Beanie",0],["santa","Santa hat",0],["bow","Bow",0],["party","Party hat",1],["prop","Propeller cap",2],["phones","Headphones",3],["chef","Chef hat",4],["top","Top hat",5],["cowboy","Cowboy hat",7],["viking","Viking",8],["pirate","Pirate",10],["crown","Crown",12],["wizard","Wizard",14],["shark","Shark bite",18],["halo","Halo",22]],Lu=[["solid","Plain",0],["stripe","Stripes",1],["dots","Dots",3],["check","Checks",6],["zig","Zigzag",9],["candy","Candy cane",13],["race","Racing stripe",17]],Du=[["none","Nothing",0],["shades","Sunglasses",2],["pack","Backpack",4],["cape","Cape",7],["shell","Turtle shell",11],["jet","Jetpack",16],["wings","Wings",25]],Ap={map:0,size:100,slip:50,bnc:50,melt:14,time:20,win:2,bots:0,turns:0,pow:1,pw:[1,1,1,1,1,1,1,1],give:0,wx:0,seal:1,team:0,gore:0,spy:0,len:1,game:0},Cp={map:[0,nn.length-1],size:[80,130],slip:[0,100],bnc:[0,100],melt:[0,25],time:[5,40],win:[1,7],bots:[0,5],turns:[0,1],pow:[0,1],give:[0,1],wx:[0,3],seal:[0,1],team:[0,1],gore:[0,3],spy:[0,2],len:[0,2],game:[0,1]},Zt={maxPlayers:6,penguins:{1:3,2:4,3:3,4:2,5:2,6:2},radius:{1:6.6,2:6.6,3:6.9,4:7.1,5:7.6,6:8},minRadius:2.6,launch:10,penguinR:.52,penguinM:1,ballR:.36,ballM:.5,speedBoost:1.5,stoneM:14,stoneSpeed:.75,bumperR:.5,bumperLasts:3,itemR:.5,maxItems:4,giantR:.92,giantM:3.4,blastR:2.7,blastKick:7.5,wind:1.9,sealR:1.9,sealKick:7},Qo=n=>8.6-n.slip*.056,Xx=n=>.4+(n.bnc??50)*.006;var Ms=1/120;function Ol(n,t,e){if(n==="square"){let i=Math.max(Math.abs(t),Math.abs(e));return Math.min(.88/i,1.12)}return n==="trefoil"?.98+.13*(4*e*e*e-3*e):1}function Fn(n,t,e,i){let s=Math.sqrt(e*e+i*i);return s<1e-6?!n.hole:s<t*Ol(n.shape,e/s,i/s)&&s>n.hole}var Ip=(n,t,e)=>n.rocks.map(([i,s,r])=>({x:i*t,z:s*t,r})).filter(i=>Fn(n,e,i.x*1.04,i.z*1.04)||i.x===0&&i.z===0);function Ko(n){let t=nn[n.set.map],e=Qo(n.set),i=n.P.map((r,o)=>({i:o,o:r[0],x:r[1],z:r[2],on:!!r[3],r:Zt.penguinR,m:Zt.penguinM,grip:1,vx:n.A[o]?n.A[o][0]:0,vz:n.A[o]?n.A[o][1]:0,hit:-1}));for(let[r,o,a,c,l]of n.S||[])i.push({i:-1,ball:!0,fresh:!0,o:r,x:o,z:a,on:!0,r:Zt.ballR,m:Zt.ballM,grip:.7,vx:c,vz:l,hit:-1});for(let r of n.F||[])i[r]&&(i[r].m=Zt.stoneM,i[r].stone=!0);for(let r of n.L||[])i[r]&&(i[r].ring=!0);for(let[r,o,a]of n.U||[]){let c=i[r];if(c){if(o===vs&&(c.ring=!0),o===Ur&&(c.giant=!0,c.r=Zt.giantR,c.m=Zt.giantM),o===$i&&i[a]){let l=c.x,h=c.z;c.x=i[a].x,c.z=i[a].z,i[a].x=l,i[a].z=h}o===zl&&(c.ghost=!0),o===Cu&&(c.boom=!0),o===Zi&&(c.m=Zt.stoneM,c.stone=!0)}}let s=Ip(t,n.R0,n.R);return{map:t,a:e,e:Xx(n.set),B:i,rocks:s,R:n.R,safe:Math.min(n.R,n.next||n.R),t:0,done:!1,events:[],K:(n.K||[]).map(r=>({x:r[0],z:r[1],r:Zt.bumperR})),I:(n.I||[]).map(r=>[...r]),H:[...n.H||[]],w:n.w,Z:n.Z&&n.Z[2]===0?n.Z:null,M:n.M&&i[n.M[1]]?.on?n.M:null}}function X2(n,t){let e={...n.map,hole:n.map.hole&&n.map.hole+.5},i=null,s=1e9;for(let r of[.25,0,-9]){for(let o=0;o<n.safe;o+=.3)for(let a=0;a<24;a++){let c=Math.cos(a*.2618)*o,l=Math.sin(a*.2618)*o,h=(c-t.x)*(c-t.x)+(l-t.z)*(l-t.z);h>=s||!Fn(e,n.safe*.88,c,l)||n.rocks.some(u=>(u.x-c)**2+(u.z-l)**2<(u.r+t.r+.1)**2)||n.K.some(u=>(u.x-c)**2+(u.z-l)**2<(u.r+t.r+.1)**2)||n.B.some(u=>u!==t&&u.on&&(u.x-c)**2+(u.z-l)**2<Math.max(0,u.r+t.r+r)**2)||(s=h,i=[c,l])}if(i)return i}return[t.lx,t.lz]}function Rp(n,t){t.boom=!1,n.events.push({k:"blast",x:t.x,z:t.z,o:t.o});for(let e of n.B){if(!e.on||e.ball||e.o===t.o)continue;let i=e.x-t.x,s=e.z-t.z,r=Math.sqrt(i*i+s*s),o=Zt.blastR+(e.r-Zt.penguinR);if(r>o)continue;r<.01?(i=1,s=0):(i/=r,s/=r);let a=Zt.blastKick*(1.1-r/o*.65)/e.m;e.vx+=i*a,e.vz+=s*a,e.hit=t.o,n.kick=!0}}function jo(n){let{B:t,map:e,a:i}=n,s=!1;if(n.kick=!1,n.t===0&&n.Z){n.events.push({k:"seal",x:n.Z[0],z:n.Z[1]});for(let r of t){let o=r.x-n.Z[0],a=r.z-n.Z[1],c=Math.sqrt(o*o+a*a);if(!r.on||r.ball||c>Zt.sealR)continue;c<.01?(o=1,a=0):(o/=c,a/=c);let l=Zt.sealKick*(1.15-c/Zt.sealR*.6)/r.m;r.vx+=o*l,r.vz+=a*l}}n.t+=Ms;for(let r of t){if(!r.on)continue;let o=Math.sqrt(r.vx*r.vx+r.vz*r.vz);if(o>0){let a=r.grip,c=Math.max(0,o-i*a*Ms)/o;r.vx*=c,r.vz*=c,n.w&&c>0&&!r.stone&&(r.vx+=n.w[0]*Ms,r.vz+=n.w[1]*Ms),r.x+=r.vx*Ms,r.z+=r.vz*Ms,c>0&&(s=!0)}r.boom&&!(r.vx||r.vz)&&Rp(n,r),r.ghost&&!(r.vx||r.vz)&&(r.ghost=!1)}for(let r=0;r<t.length;r++){let o=t[r];if(o.on){for(let a=r+1;a<t.length;a++){let c=t[a];if(!c.on||o.ghost||c.ghost)continue;let l=c.x-o.x,h=c.z-o.z,u=o.r+c.r,f=l*l+h*h;if(f>=u*u)continue;let d=Math.sqrt(f),g=u-d;d<1e-5&&(l=1,h=0,d=1),g>.002&&(s=!0),l/=d,h/=d;let y=1/o.m+1/c.m,m=Math.min(g,.045)/y;o.x-=l*m/o.m,o.z-=h*m/o.m,c.x+=l*m/c.m,c.z+=h*m/c.m;let p=(c.vx-o.vx)*l+(c.vz-o.vz)*h;if(p<0){let _=-(1+n.e)*p/y;o.vx-=_*l/o.m,o.vz-=_*h/o.m,c.vx+=_*l/c.m,c.vz+=_*h/c.m,o.o!==c.o&&(o.hit=c.o,c.hit=o.o),o.o!==c.o&&(o.boom&&Rp(n,o),c.boom&&Rp(n,c)),s=!0,n.events.push({k:"hit",a:o.i,b:c.i,x:(o.x+c.x)/2,z:(o.z+c.z)/2,f:-p})}}for(let a of n.rocks){let c=o.x-a.x,l=o.z-a.z,h=o.r+a.r,u=c*c+l*l;if(u>=h*h)continue;let f=Math.sqrt(u)||1;c/=f,l/=f,o.x=a.x+c*h,o.z=a.z+l*h;let d=o.vx*c+o.vz*l;d<0&&(o.vx-=(1+n.e*.75)*d*c,o.vz-=(1+n.e*.75)*d*l,n.events.push({k:"rock",a:o.i,x:a.x+c*a.r,z:a.z+l*a.r,f:-d}))}}}for(let r of t)if(r.on){for(let o of n.K){let a=r.x-o.x,c=r.z-o.z,l=r.r+o.r,h=a*a+c*c;if(h>=l*l)continue;let u=Math.sqrt(h)||1;a/=u,c/=u,r.x=o.x+a*l,r.z=o.z+c*l;let f=r.vx*a+r.vz*c;if(f<-.05){let d=Math.max(-f*1.25,4.5);r.vx+=(d-f)*a,r.vz+=(d-f)*c,s=!0,n.events.push({k:"boing",a:r.i,x:o.x,z:o.z,f:d})}}if(!r.ball&&(r.vx||r.vz))for(let o=0;o<n.I.length;o++){let a=r.x-n.I[o][1],c=r.z-n.I[o][2],l=r.r+Zt.itemR;if(!(a*a+c*c>=l*l)){n.I[o][0]===vs?r.ring=!0:n.H[r.i]=n.I[o][0],n.events.push({k:"pick",i:r.i,o:r.o,p:n.I[o][0],x:n.I[o][1],z:n.I[o][2]}),n.I.splice(o,1);break}}}for(let r of t){if(!r.on)continue;let o=Fn(e,n.R,r.x,r.z);if(r.fresh){o?r.fresh=!1:n.t>1.5&&(r.on=!1);continue}if(o)r.lx=r.x,r.lz=r.z;else if(r.ring&&r.lx!==void 0){let a=r.x,c=r.z;r.ring=!1,[r.x,r.z]=X2(n,r),r.vx=r.vz=0,r.m=1e4,r.lx=r.x,r.lz=r.z,n.events.push({k:"save",b:r,x:a,z:c})}else r.on=!1,n.events.push({k:"fall",b:r,by:r.hit})}if(n.M){let[r,o,a]=n.M,c=t[o];if(!n.stalk&&n.t>=a-1.15&&(n.stalk=!0,n.events.push({k:"stalk",i:o,beast:r})),n.t>=a){n.M=null;let l=!c.on||!t.some(h=>h!==c&&!h.ball&&h.on&&h.o===c.o)?"miss":c.stone?"stone":c.ghost?"ghost":"eaten";l==="eaten"&&(c.on=!1,c.vx=c.vz=0),n.events.push({k:"maul",b:c,beast:r,res:l})}}(!s&&!n.kick&&!n.M||n.t>7)&&(n.done=!0)}function kl(n){let t=Ko(n);for(;!t.done;)jo(t);return t}function Pp(n,t,e=16,i=!1){let s=n.P[t],r=nn[n.set.map],o=[0,0],a=-1e9,c=h=>n.set.team?h%2:h,l=n.P.filter(h=>h[3]&&c(h[0])!==c(s[0]));for(let h=0;h<e;h++){let u,f;if(h%3<2&&l.length){let M=l[Math.random()*l.length|0];u=M[1]-s[1],f=M[2]-s[2]}else u=-s[1],f=-s[2];let d=Math.sqrt(u*u+f*f)||1,g=.22,y=Zt.launch*(h?.3+.7*Math.random():0),m=n.P.map(M=>i?0:[-M[1]*.3*Math.random(),-M[2]*.3*Math.random()]);m[t]=[(u/d+(Math.random()-.5)*g)*y,(f/d+(Math.random()-.5)*g)*y];let p=kl({...n,A:m,S:[],U:[],M:null}),_=Math.random()*.4;p.B.forEach((M,v)=>{if(!n.P[v][3])return;let E=M.on&&Fn(r,n.next,M.x,M.z);v===t?_+=E?1.2-Math.sqrt(M.x*M.x+M.z*M.z)/n.R:-5:c(M.o)===c(s[0])?_+=E?0:-3:_+=E?0:3}),_>a&&(a=_,o=m[t])}return o}var $x=window.__relays||["wss://mqtt.eclipseprojects.io:443/mqtt","wss://public:public@public.cloud.shiftr.io:443","wss://broker.emqx.io:8084/mqtt","wss://broker.hivemq.com:8884/mqtt","wss://test.mosquitto.org:8081/mqtt"],q2=18e4,Jx=6e5,Y2=1800,Gl=n=>`last-floe/v10/${n}/`,ea=[],hn={},na=new Map,qx,Vl=0,Lp=0,Qx=0,Dp=!1,Kx=new Set,Yx=()=>Kx.forEach(n=>n()),ta=()=>ea.filter(n=>n.connected),Up=()=>qx||=new Promise((n,t)=>{let e=document.createElement("script");e.src="js/mqtt.min.js?v=24",e.onload=n,e.onerror=()=>{qx=null,t()},document.head.append(e)});async function jx(){if(!ea.length){try{await Up()}catch{setTimeout(jx,2e3);return}ea.length||(ea=$x.map(n=>{let t=window.__relays||n.includes("shiftr"),e=new URL(n),i=e.username?{username:e.username,password:e.password}:{};e.username=e.password="";let s=window.mqtt.connect(e.href,{...i,protocolVersion:t?4:5,clean:!0,keepalive:20,reconnectPeriod:1500,connectTimeout:8e3,queueQoSZero:!1,clientId:"lf"+Math.random().toString(36).slice(2,14)});return s.on("connect",()=>{hn.code&&t1(s)}),s.on("error",()=>{}),s.on("message",(r,o)=>{let a=hn.code,c=r.split("/")[3];if(!a||!r.startsWith(Gl(a))||c===hn.pid)return;if(!o.length){na.delete(c)&&Yx();return}if(o.length>9e3)return;let l;try{l=JSON.parse(o.toString())}catch{return}if(!l||typeof l.p!="object"||!l.p||l.p.pid!==c||!Number.isFinite(l.t))return;let h=na.get(c);h&&l.t<=h.t||(na.set(c,{p:l.p,t:l.t,at:h?Date.now():Math.min(Date.now(),Math.max(l.t,Date.now()-Jx))}),Yx())}),s}))}}function t1(n){n.subscribe(Gl(hn.code)+"+",{qos:0},t=>{!t&&!Vl&&(Vl=Date.now())}),Uu([n])}function Uu(n=ta()){if(!hn.code||!hn.pid)return;Lp=Math.max(Lp+1,Date.now()),Qx=Date.now();let t=JSON.stringify({t:Lp,p:hn});for(let e of n)e.publish(Gl(hn.code)+hn.pid,t,{qos:0,retain:!0,...e.options.protocolVersion===5?{properties:{messageExpiryInterval:Y2}}:{}})}function Z2(){Dp||(Dp=!0,setTimeout(()=>{Dp=!1,Uu()},4))}setInterval(()=>{hn.code&&Date.now()-Qx>2500&&Uu()},1e3);var Zx=0;document.addEventListener("visibilitychange",()=>{if(document.hidden){Zx=Date.now();return}Date.now()-Zx>6e3?ea.forEach(n=>{try{n.connected?n.stream.destroy():n.reconnect()}catch{}}):Uu()});jx();var Be={ready:Promise.resolve(!0),live:()=>!0,up:()=>ta().length>0,connected:()=>ta().length>0&&Vl>0&&Date.now()-Vl>2500,relays:()=>ta().length,status:()=>$x.map((n,t)=>[new URL(n).hostname,!!ea[t]?.connected]),onChange:n=>Kx.add(n),publish(n){let t=hn.code;if(t&&"code"in n&&n.code!==t)for(let e of ta())e.publish(Gl(t)+hn.pid,"",{qos:0,retain:!0}),e.unsubscribe(Gl(t)+"+");Object.assign(hn,n);for(let e in hn)hn[e]===null&&delete hn[e];hn.code!==t?(na.clear(),Vl=0,hn.code&&ta().forEach(t1)):hn.code&&Z2()},age:n=>{let t=na.get(n);return t?Date.now()-t.at:1e9},peers:()=>{let n=Date.now();return[...na.values()].filter(t=>n-t.at<(t.p.g?.ph==="lobby"?Jx:q2)).map(t=>t.p)}};var Wl=[],Nu=[],Np={},Hl=n=>"tex/"+n+".webp?v=24";function Fp(n){let t=new Image,e=0;return t.decoding="async",new Promise((i,s)=>{t.onload=()=>t.decode().then(()=>i(t),()=>i(t)),t.onerror=()=>e++<3?setTimeout(()=>{t.src=Hl(n)+"&r="+e},500*e):s(Error("picture "+n)),t.src=Hl(n)})}function Li(n,t){if(Np[n])return Np[n];let e=Np[n]=new an;return e.wrapS=e.wrapT=Xs,e.anisotropy=8,t&&(e.colorSpace=Ge),Nu.push(e),Wl.push(Fp(n).then(i=>{e.image=i,e.needsUpdate=!0})),e}function gi(n,t=!1){let e=n[0].index!==null,i=new Set(Object.keys(n[0].attributes)),s=new Set(Object.keys(n[0].morphAttributes)),r={},o={},a=n[0].morphTargetsRelative,c=new me,l=0;for(let h=0;h<n.length;++h){let u=n[h],f=0;if(e!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let d in u.attributes){if(!i.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+d+'" attribute exists among all geometries, or in none of them.'),null;r[d]===void 0&&(r[d]=[]),r[d].push(u.attributes[d]),f++}if(f!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let d in u.morphAttributes){if(!s.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;o[d]===void 0&&(o[d]=[]),o[d].push(u.morphAttributes[d])}if(t){let d;if(e)d=u.index.count;else if(u.attributes.position!==void 0)d=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,d,h),l+=d}}if(e){let h=0,u=[];for(let f=0;f<n.length;++f){let d=n[f].index;for(let g=0;g<d.count;++g)u.push(d.getX(g)+h);h+=n[f].attributes.position.count}c.setIndex(u)}for(let h in r){let u=e1(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;c.setAttribute(h,u)}for(let h in o){let u=o[h][0].length;if(u===0)break;c.morphAttributes=c.morphAttributes||{},c.morphAttributes[h]=[];for(let f=0;f<u;++f){let d=[];for(let y=0;y<o[h].length;++y)d.push(o[h][y][f]);let g=e1(d);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;c.morphAttributes[h].push(g)}}return c}function e1(n){let t,e,i,s=-1,r=0;for(let l=0;l<n.length;++l){let h=n[l];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=h.normalized),i!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*e}let o=new t(r),a=new _e(o,e,i),c=0;for(let l=0;l<n.length;++l){let h=n[l];if(h.isInterleavedBufferAttribute){let u=c/e;for(let f=0,d=h.count;f<d;f++)for(let g=0;g<e;g++){let y=h.getComponent(f,g);a.setComponent(f+u,g,y)}}else o.set(h.array,c);c+=h.count*e}return s!==void 0&&(a.gpuType=s),a}function n1(n,t=1e-4){t=Math.max(t,Number.EPSILON);let e={},i=n.getIndex(),s=n.getAttribute("position"),r=i?i.count:s.count,o=0,a=Object.keys(n.attributes),c={},l={},h=[],u=["getX","getY","getZ","getW"],f=["setX","setY","setZ","setW"];for(let _=0,M=a.length;_<M;_++){let v=a[_],E=n.attributes[v];c[v]=new E.constructor(new E.array.constructor(E.count*E.itemSize),E.itemSize,E.normalized);let T=n.morphAttributes[v];T&&(l[v]||(l[v]=[]),T.forEach((I,C)=>{let S=new I.array.constructor(I.count*I.itemSize);l[v][C]=new I.constructor(S,I.itemSize,I.normalized)}))}let d=t*.5,g=Math.log10(1/t),y=Math.pow(10,g),m=d*y;for(let _=0;_<r;_++){let M=i?i.getX(_):_,v="";for(let E=0,T=a.length;E<T;E++){let I=a[E],C=n.getAttribute(I),S=C.itemSize;for(let b=0;b<S;b++)v+=`${~~(C[u[b]](M)*y+m)},`}if(v in e)h.push(e[v]);else{for(let E=0,T=a.length;E<T;E++){let I=a[E],C=n.getAttribute(I),S=n.morphAttributes[I],b=C.itemSize,P=c[I],N=l[I];for(let V=0;V<b;V++){let G=u[V],q=f[V];if(P[q](o,C[G](M)),S)for(let W=0,nt=S.length;W<nt;W++)N[W][q](o,S[W][G](M))}}e[v]=o,h.push(o),o++}}let p=n.clone();for(let _ in n.attributes){let M=c[_];if(p.setAttribute(_,new M.constructor(M.array.slice(0,o*M.itemSize),M.itemSize,M.normalized)),_ in l)for(let v=0;v<l[_].length;v++){let E=l[_][v];p.morphAttributes[_][v]=new E.constructor(E.array.slice(0,o*E.itemSize),E.itemSize,E.normalized)}}return p.setIndex(h),p}var Xl=new D;function xi(n,t,e,i,s,r){let o=2*Math.PI*s/4,a=Math.max(r-2*s,0),c=Math.PI/4;Xl.copy(t),Xl[i]=0,Xl.normalize();let l=.5*o/(o+a),h=1-Xl.angleTo(n)/c;return Math.sign(Xl[e])===1?h*l:a/(o+a)+l+l*(1-h)}var bs=class n extends Ln{constructor(t=1,e=1,i=1,s=2,r=.1){let o=s*2+1;if(r=Math.min(t/2,e/2,i/2,r),super(1,1,1,o,o,o),this.type="RoundedBoxGeometry",this.parameters={width:t,height:e,depth:i,segments:s,radius:r},o===1)return;let a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;let c=new D,l=new D,h=new D(t,e,i).divideScalar(2).subScalar(r),u=this.attributes.position.array,f=this.attributes.normal.array,d=this.attributes.uv.array,g=u.length/6,y=new D,m=.5/o;for(let p=0,_=0;p<u.length;p+=3,_+=2)switch(c.fromArray(u,p),l.copy(c),l.x-=Math.sign(l.x)*m,l.y-=Math.sign(l.y)*m,l.z-=Math.sign(l.z)*m,l.normalize(),u[p+0]=h.x*Math.sign(c.x)+l.x*r,u[p+1]=h.y*Math.sign(c.y)+l.y*r,u[p+2]=h.z*Math.sign(c.z)+l.z*r,f[p+0]=l.x,f[p+1]=l.y,f[p+2]=l.z,Math.floor(p/g)){case 0:y.set(1,0,0),d[_+0]=xi(y,l,"z","y",r,i),d[_+1]=1-xi(y,l,"y","z",r,e);break;case 1:y.set(-1,0,0),d[_+0]=1-xi(y,l,"z","y",r,i),d[_+1]=1-xi(y,l,"y","z",r,e);break;case 2:y.set(0,1,0),d[_+0]=1-xi(y,l,"x","z",r,t),d[_+1]=xi(y,l,"z","x",r,i);break;case 3:y.set(0,-1,0),d[_+0]=1-xi(y,l,"x","z",r,t),d[_+1]=1-xi(y,l,"z","x",r,i);break;case 4:y.set(0,0,1),d[_+0]=1-xi(y,l,"x","y",r,t),d[_+1]=1-xi(y,l,"y","x",r,e);break;case 5:y.set(0,0,-1),d[_+0]=xi(y,l,"x","y",r,t),d[_+1]=1-xi(y,l,"y","x",r,e);break}}static fromJSON(t){return new n(t.width,t.height,t.depth,t.segments,t.radius)}};var Nr={near:!0,mirror:!0},Bp=new Set,Fu=new Map,s1=null,r1=n=>{s1=n};function Ji(n,t,e={}){let i=new We;return i.geo=n,i.mat=t,i.o=e,i}var Ss=n=>(Bp.add(n),n),ia=n=>Bp.delete(n),zp=new Map,o1=.76;function a1(n){o1=n;for(let t of zp.values())t.color.copy(t.src.color).multiplyScalar(n)}function l1(n){let t=zp.get(n);return t||(t=new fe({map:n.map,vertexColors:n.vertexColors,side:n.side,transparent:n.transparent,opacity:n.opacity}),t.src=n,t.color.copy(n.color).multiplyScalar(o1),zp.set(n,t)),t}var c1=n=>n.map(l1);function i1(n,t,e,i){let s=n.id+"."+t.id+(i?"m":""),r=Fu.get(s);return r||(r=new Hi(n,i?l1(t):t,32),r.count=0,r.frustumCulled=!1,r.instanceMatrix.setUsage(ep),r.castShadow=!i&&!!e.cast,r.take=!i&&!!e.receive,r.renderOrder=e.order||0,i&&(r.scale.y=-1),s1.add(r),Fu.set(s,r),r)}function h1(n,t){if(n.visible){if(n.geo){let e=n.geo.hi?Nr.near?n.geo.hi:n.geo.lo:n.geo,i=i1(e,n.mat,n.o,!1);if(i.count<32&&i.setMatrixAt(i.count++,n.matrixWorld),t&&n.o.mirror){let s=i1(e,n.mat,n.o,!0);s.count<32&&s.setMatrixAt(s.count++,n.matrixWorld)}}for(let e of n.children)h1(e,t)}}function Op(){for(let n of Fu.values())n.count=0;for(let n of Bp)n.visible&&(n.updateMatrixWorld(!0),h1(n,Nr.mirror&&n.mirror!==!1&&n.position.y>-.05));for(let n of Fu.values())n.visible=n.count>0,n.receiveShadow=n.take&&Nr.near,n.count&&(n.instanceMatrix.needsUpdate=!0)}var $2={day:{sun:[.55,.52,.45],c:"#fff1dc",i:3.6,env:1,lit:.95,amb:"#dce8ea",water:"#06303f",shelf:"#2fb3bd"},dusk:{sun:[.8,.3,-.35],c:"#ffb27a",i:3.8,env:1,lit:.64,amb:"#ddd9e4",water:"#0b2434",shelf:"#3a9fb0"},night:{sun:[-.4,.75,.6],c:"#a9c8ff",i:1.5,env:1.5,lit:.34,amb:"#93c0f4",water:"#0b3348",shelf:"#27b3a8"}},Gu=20,y1=document.getElementById("view"),Or=matchMedia("(pointer:coarse)").matches,J2=new Eu({canvas:y1,antialias:!0,powerPreference:"high-performance"}),Xn=J2;Xn.toneMapping=Oh;Xn.toneMappingExposure=.95;Xn.shadowMap.enabled=!0;Xn.shadowMap.type=Rl;Xn.shadowMap.autoUpdate=!1;var Ce=new ol,Bt=new pe;Ce.add(Bt);r1(Bt);var He=new _n(50,1,.3,900);Ce.fog=new rl("#dfeaf1",1e5,2e5);var Bn=new Al;Bn.castShadow=!0;Bn.shadow.mapSize.set(Or?1024:2048,Or?1024:2048);Bn.shadow.bias=-4e-4;Bn.shadow.normalBias=.03;Bn.shadow.radius=3;Object.assign(Bn.shadow.camera,{left:-11,right:11,top:11,bottom:-11,near:5,far:70});Ce.add(Bn,Bn.target);var _1=Li("ice_c",1),Q2=Li("ice_d"),Ks=Li("ice_n"),K2=Li("water_n"),v1=new Yt({map:_1,roughnessMap:Q2,normalMap:Ks,normalScale:new K(.7,.7),roughness:1,transparent:!0}),Hu=document.createElement("canvas");Hu.width=Hu.height=512;var Di=Hu.getContext("2d");Di.fillStyle="#000";Di.fillRect(0,0,512,512);Di.lineCap="round";var ju=new Dn(Hu);ju.generateMipmaps=!1;ju.minFilter=Pn;var j2=0,Wu=!1;function M1(n,t,e,i,s=.5,r=.1){let o=a=>(a/Gu+.5)*512;Di.strokeStyle=`rgba(255,255,255,${r})`;for(let[a,c]of[[0,s],[s*.28,.05],[-s*.22,.04]]){let l=Math.hypot(e-n,i-t)||1,h=-(i-t)/l*a,u=(e-n)/l*a;Di.lineWidth=c/Gu*512,Di.beginPath(),Di.moveTo(o(n+h),o(t+u)),Di.lineTo(o(e+h),o(i+u)),Di.stroke()}Wu=!0}function tT(){Di.fillStyle="#000",Di.fillRect(0,0,512,512),Wu=!0}v1.onBeforeCompile=n=>{n.uniforms.uTrk={value:ju},n.uniforms.uAmb=Qe.amb,n.fragmentShader=n.fragmentShader.replace("#include <common>",`#include <common>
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
      #include <opaque_fragment>`)};var b1=new fe({map:_1}),eT=new mt("#4c8ea0"),nT=new Yt({vertexColors:!0,normalMap:Ks,normalScale:new K(1.6,1.6),roughness:.32,emissive:"#0a4a5c",emissiveIntensity:.5,side:be}),qp=new Yt({color:"#a9dbe8",normalMap:Ks,normalScale:new K(1.4,1.4),roughness:.16,emissive:"#0d5468",emissiveIntensity:.35,flatShading:!1}),Qe={amb:{value:new mt},t:{value:0},shelf:{value:new mt},R:{value:7},hole:{value:0},sq:{value:0},on:{value:0},rip:{value:Array.from({length:4},()=>new Ae(0,0,-99,0))}},Yp=new Yt({roughness:.07,metalness:0,normalMap:K2,transparent:!0,normalScale:new K(.55,.55)});Yp.onBeforeCompile=n=>{n.fragmentShader=n.fragmentShader.replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
 roughnessFactor = mix(roughnessFactor + clamp(foam, 0., 1.) * .6, .3, smoothstep(14., 110., r));`),Object.assign(n.uniforms,{uT:Qe.t,uShelf:Qe.shelf,uR:Qe.R,uHole:Qe.hole,uSq:Qe.sq,uRip:Qe.rip,uRipOn:Qe.on,uAmb:Qe.amb}),n.vertexShader=n.vertexShader.replace("#include <common>",`#include <common>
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
      reflectedLight.indirectDiffuse = diffuseColor.rgb * uAmb; reflectedLight.directDiffuse = diffuseColor.rgb * directionalLights[0].color * nl * .3183; reflectedLight.indirectSpecular = sky * fr; reflectedLight.directSpecular = directionalLights[0].color * min(nl * fr * a2 / (3.1416 * dn * dn) * .5, 6.);`).replace("#include <lights_fragment_begin>","").replace("#include <lights_fragment_maps>","").replace("#include <lights_fragment_end>","")};var tf=new Et(new Wi(0,200,96,24).rotateX(-Math.PI/2),Yp);tf.position.y=-.42;tf.receiveShadow=!1;tf.renderOrder=-1;Ce.add(tf);var iT=n=>{let t=Math.sin(n*78.233)*43758.5453;return t-Math.floor(t)},sT=n=>.012*Math.sin(n*9+1)+.01*Math.sin(n*23+4)+.007*Math.sin(n*51);function u1(n,t,e,i,s,r,o){let a=Math.max(3,Math.ceil((s-i)*30)),c=Math.max(1,Math.ceil((e-t)/.6)),l=[],h=[],u=[],f=(C,S,b)=>(C===r?C:C*Ol(n,Math.cos(S),Math.sin(S)))*(1+(b?sT(S):0));for(let C=0;C<=c;C++)for(let S=0;S<=a;S++){let b=i+(s-i)*S/a,P=f(t+(e-t)*C/c,b,C===c||C===0&&t>0),N=Math.cos(b)*P,V=Math.sin(b)*P;if(l.push(N,C===c||C===0&&t>0?-.03:0,V),h.push(N/Gu+.5,-V/Gu+.5),C<c&&S<a){let G=C*(a+1)+S,q=G+a+1;u.push(G,G+1,q,q,G+1,q+1)}}let d=new me;d.setAttribute("position",new Gt(l,3)),d.setAttribute("uv",new Gt(h,2)),d.setIndex(u),d.computeVertexNormals();let g=[],y=[],m=[],p=[],_=C=>{let S=[0,-.09,-.3,-.55,-1.1],b=g.length/3,P=C.length;S.forEach((N,V)=>C.forEach(([G,q,W,nt,O],ut)=>{let xt=V?(iT(ut*7.3+V*3.1+O)-.45)*.13+(V>2?.22*(V-2):0):0;g.push(G+W*xt,N-.03,q+nt*xt),y.push(ut*.05,N*.4);let _t=[.95,.72,.42,.3,.2][V];if(m.push(_t*.62,_t*.93,_t),V&&ut<P-1){let Nt=b+(V-1)*P+ut,te=Nt+P;p.push(Nt,Nt+1,te,te,Nt+1,te+1)}}))},M=(C,S)=>Array.from({length:a*2+1},(b,P)=>{let N=i+(s-i)*P/a/2,V=f(C,N,!0);return[Math.cos(N)*V,Math.sin(N)*V,S*Math.cos(N),S*Math.sin(N),P===a*2&&o?-P*7.3:0]});if(_(M(e,1)),t>0&&_(M(t,-1)),!o)for(let C of[i,s])_(Array.from({length:6},(b,P)=>{let N=f(t+(e-t)*P/5,C,P===0||P===5);return[Math.cos(C)*N,Math.sin(C)*N,0,0,0]}));let v=new me;v.setAttribute("position",new Gt(g,3)),v.setAttribute("uv",new Gt(y,2)),v.setAttribute("color",new Gt(m,3)),v.setIndex(p),v.computeVertexNormals();let E=new pe,T=new Et(d,v1),I=new Et(v,nT);if(T.receiveShadow=!0,E.add(T,I),o){let C=new Et(d,b1);C.position.y=-2.2,C.scale.set(1,1,1),E.add(C)}return E}var S1=n=>{n.parent?.remove(n),n.traverse(t=>t.geometry?.dispose())},zu,kp=[],Js,zn=nn[0],aa=7,Hp=[],oa;function rT(n){let t=new ms(1,5),e=t.attributes.position,i=new D;for(let r=0;r<e.count;r++){i.fromBufferAttribute(e,r);let o=Math.sin(i.x*4+n.x*5)*Math.sin(i.y*5+1)*Math.sin(i.z*4+n.z*3),a=Math.round((i.x*.7+i.y+i.z*.5)*3)/3,c=1+o*.16+(a-(i.x*.7+i.y+i.z*.5))*.22;e.setXYZ(r,i.x*c*n.r,Math.max(-.1,i.y*c*n.r*1.25+.1),i.z*c*n.r)}t.computeVertexNormals();let s=new Et(t,qp);return s.position.set(n.x,0,n.z),s.castShadow=s.receiveShadow=!0,s}function la(n,t,e,i){let s=aa,r=zn;if(zn=nn[n],aa=e,zu&&S1(zu),zu=u1(zn.shape,zn.hole,e,0,Math.PI*2,zn.hole,!0),Bt.add(zu),i||tT(),kp.forEach(o=>{Bt.remove(o),o.geometry.dispose()}),kp=Ip(zn,t,e).map(rT),kp.forEach(o=>Bt.add(o)),i&&r===zn&&s>e+.01){let o=Math.random(),a=o+Math.PI*2;for(;o<a-.05;){let c=Math.min(a,o+.32+Math.random()*.4);a-c<.2&&(c=a);let l=u1(zn.shape,e,s,o,c,zn.hole,!1),h=(o+c)/2;Ce.add(l),Hp.push({g:l,t:-Math.random()*.25,dx:Math.cos(h),dz:Math.sin(h),s:.5+Math.random()*.7,rx:Math.random()-.5,rz:Math.random()-.5,px:Math.cos(h)*e,pz:Math.sin(h)*e}),o=c}}Qe.R.value=e,Qe.hole.value=zn.hole,Qe.sq.value={circle:0,square:1,trefoil:2}[zn.shape],aT(zn.sky)}var Xu=new fe({color:"#ff5a36",transparent:!0,opacity:.75,depthWrite:!1,toneMapped:!1});function ca(n){if(Js&&(Bt.remove(Js),Js.geometry.dispose(),Js=null),!n)return;let t=[],e=[],i=150;for(let r=0;r<i;r++){let o=t.length/3;for(let a of[0,.55])for(let c of[-.03,.03]){let l=(r+a)/i*2*Math.PI,h=n*Ol(zn.shape,Math.cos(l),Math.sin(l))+c*.8;t.push(Math.cos(l)*h,.012,Math.sin(l)*h)}e.push(o,o+2,o+1,o+1,o+2,o+3)}let s=new me;s.setAttribute("position",new Gt(t,3)),s.setIndex(e),Js=new Et(s,Xu),Xu.side=be,Js.renderOrder=3,Bt.add(Js)}var oT=new $o(Xn),Yl={},ef=Promise.resolve();function aT(n){if(n===oa)return;oa=n;let t=$2[n];Bn.color.set(t.c),Bn.intensity=t.i,Bn.position.set(...t.sun).normalize().multiplyScalar(36),Yp.color.set(t.water),Qe.shelf.value.set(t.shelf),Qe.amb.value.set(t.amb).multiplyScalar(t.lit),b1.color.copy(eT).multiplyScalar(t.lit),a1(t.lit*.8),Ce.environmentIntensity=t.env;let e=i=>{oa===n&&(Ou||(Ce.background=i.t),Ce.environment=i.e)};return Yl[n]?e(Yl[n]):(Ce.background||(Ce.background=new mt("#8fb4d0")),ef=Fp(n).then(i=>{let s=new an(i);s.needsUpdate=!0,s.mapping=ko,s.colorSpace=Ge,Yl[n]={t:s,e:oT.fromEquirectangular(s).texture},e(Yl[n])}))}var Ui=(()=>{let n=7;return()=>(n=n*16807%2147483647)/2147483647})();{let n=new ms(1,1),t=n.attributes.position;for(let o=0;o<t.count;o++){let a=t.getX(o),c=t.getY(o),l=t.getZ(o),h=1+.22*Math.sin(a*5+1)*Math.sin(l*4)+.12*Math.sin(c*9+a*6);t.setXYZ(o,a*h,Math.min(c*.5,.34)*h,l*h)}n.computeVertexNormals();let e=new Yt({color:"#dff0f6",normalMap:Ks,normalScale:new K(1.2,1.2),roughness:.4,emissive:"#1b6a7c",emissiveIntensity:.22});e.onBeforeCompile=o=>{o.uniforms.uT=Qe.t,o.vertexShader=o.vertexShader.replace("#include <common>",`#include <common>
uniform float uT;`).replace("#include <begin_vertex>",`#include <begin_vertex>
#ifdef USE_INSTANCING
 transformed.y += sin(uT * .8 + instanceMatrix[3].x * 2.) * .18; transformed.x += sin(uT * .5 + instanceMatrix[3].z) * position.y * .12;
#endif`)};let i=Or?80:130,s=new Hi(n,e,i),r=new We;for(let o=0;o<i;o++){let a=Ui()*6.283,c=13.5+Math.pow(Ui(),1.5)*50,l=.12+Math.pow(Ui(),3)*1.1;r.position.set(Math.cos(a)*c,-.44,Math.sin(a)*c),r.scale.set(l,l*(.6+Ui()*.6),l*(.6+Ui()*.7)),r.rotation.y=Ui()*6,r.updateMatrix(),s.setMatrixAt(o,r.matrix)}s.frustumCulled=!1,Ce.add(s)}{let n=new Yt({vertexColors:!0,normalMap:Ks,normalScale:new K(1.5,1.5),roughness:.5}),t=new mt("#1f8ea0"),e=new mt("#9fd3e6"),i=new mt("#f3f8fb"),s=new mt;for(let r=0;r<6;r++){let o=new ms(1,Or?13:20);o.deleteAttribute("uv"),o.deleteAttribute("normal"),o=n1(o,1e-4);let a=o.attributes.position,c=[],l=r*3.7,h=new D,u=new _e(new Float32Array(a.count*2),2);o.setAttribute("uv",u);for(let m=0;m<a.count;m++){h.fromBufferAttribute(a,m);let p=0,_=1,M=1.7;for(let C=0;C<5;C++)p+=_*(1-Math.abs(Math.sin(h.x*M+l+C)*Math.cos(h.z*M*1.1+l*2-C)+.5*Math.sin(h.y*M*1.4+C+l))),_*=.5,M*=2.03;let v=.62+.34*p,E=.75+.75*Math.max(0,Math.sin(h.x*1.9+l)*.6+.5),T=h.y>0?h.y*v*E:h.y*.03;a.setXYZ(m,h.x*v,T,h.z*v);let I=Math.round(T*9+Math.sin(h.x*3)*.7)%2?.06:0;s.copy(t).lerp(e,Xo.smoothstep(T,-.02,.05)).lerp(i,Xo.smoothstep(T,.05,.3)-I),c.push(s.r,s.g,s.b),u.setXY(m,h.x*v*1.2+h.z,T*1.2)}o.setAttribute("color",new Gt(c,3)),o.computeVertexNormals();let f=r/6*6.283+Ui()*.7,d=62+Ui()*55,g=5+Ui()*7,y=new Et(o,n);y.position.set(Math.cos(f)*d,-.7,Math.sin(f)*d),y.scale.set(g,g*(.7+Ui()*.5),g),y.rotation.y=Ui()*6,Ce.add(y)}}var lT=(()=>{let n=document.createElement("canvas");n.width=n.height=64;let t=n.getContext("2d"),e=t.createRadialGradient(32,32,2,32,32,31);return e.addColorStop(0,"rgba(2,16,26,.75)"),e.addColorStop(.45,"rgba(2,16,26,.36)"),e.addColorStop(1,"rgba(2,16,26,0)"),t.fillStyle=e,t.fillRect(0,0,64,64),new Dn(n)})(),nf=new fe({map:lT,transparent:!0,depthWrite:!1,toneMapped:!1}),Zp=new Un(1.25,1.25).rotateX(-Math.PI/2);function sf(){let n=Ss(Ji(Zp,nf,{order:1}));return n.position.y=.008,n}var $p=ia,Es=[],sa=[],De=null,As=0,w1=(()=>{let n=document.createElement("canvas");n.width=n.height=128;let t=n.getContext("2d");t.font="900 104px Archivo, Arial Black, sans-serif",t.textAlign="center",t.textBaseline="middle",t.lineWidth=16,t.lineJoin="round",t.strokeStyle="rgba(20,40,90,.85)",t.strokeText("?",64,70),t.fillStyle="#fff",t.fillText("?",64,70);let e=new Dn(n);return e.colorSpace=Ge,e})(),qu=document.createElement("canvas");qu.width=qu.height=256;var rf=new Dn(qu);rf.colorSpace=Ge;rf.anisotropy=4;function T1(){let n=qu.getContext("2d"),t=5,e=()=>(t=t*16807%2147483647)/2147483647;for(let s=0;s<4;s++){n.fillStyle=["#b98a58","#c4976a","#ae7f50","#bd9060"][s],n.fillRect(0,s*64,256,64);for(let r=0;r<26;r++){n.strokeStyle=`rgba(70,42,20,${.06+e()*.16})`,n.lineWidth=.8+e()*1.6;let o=s*64+e()*64;n.beginPath(),n.moveTo(0,o),n.bezierCurveTo(80,o+e()*8-4,170,o+e()*8-4,256,o),n.stroke()}n.fillStyle="rgba(40,22,10,.6)",n.fillRect(0,s*64-2,256,4)}let i=34;n.fillStyle="#d8321e",n.fillRect(0,0,256,i),n.fillRect(0,256-i,256,i),n.fillRect(0,0,i,256),n.fillRect(256-i,0,i,256),n.strokeStyle="rgba(80,10,4,.55)",n.lineWidth=3,n.strokeRect(i,i,256-2*i,256-2*i),n.strokeRect(1.5,1.5,253,253);for(let s=0;s<70;s++){n.fillStyle=`rgba(196,150,104,${.25+e()*.5})`;let r=e()*4|0,o=e()*256,a=e()*i,c=2+e()*9;n.fillRect(r<2?o:r===2?a:256-a,r===0?a:r===1?256-a:o,r<2?c:1.6,r<2?1.6:c)}for(let s of[17,239])for(let r of[17,239])n.fillStyle="#5a1a10",n.beginPath(),n.arc(s,r,6.5,0,7),n.fill(),n.fillStyle="#d9d2c4",n.beginPath(),n.arc(s-1,r-1,4.6,0,7),n.fill();n.font="400 176px Bagel, Archivo, sans-serif",n.textAlign="center",n.textBaseline="alphabetic",n.lineJoin="round",n.lineWidth=22,n.strokeStyle="#0b2b3c",n.strokeText("?",128,190),n.fillStyle="#fffdf6",n.fillText("?",128,190),rf.needsUpdate=!0}var cT=new Ri({map:w1,transparent:!0,depthWrite:!1,toneMapped:!1});T1();document.fonts?.load?.("400 176px Bagel","?").then(T1,()=>{});var E1=new Yt({map:rf,roughness:.72}),Yu=new Yt({color:"#f4f9fc",roughness:.85,normalMap:Ks,normalScale:new K(.5,.5)}),Qi=(n,t,e,i,s,r,o)=>{let a=new le(n,14,10),c=a.attributes.position;for(let l=0;l<c.count;l++){let h=1+.1*Math.sin(c.getX(l)/n*5+s*9)*Math.sin(c.getZ(l)/n*4+o*7);c.setXYZ(l,c.getX(l)*t*h,c.getY(l)*e*h,c.getZ(l)*i*h)}return a.computeVertexNormals(),a.translate(s,r,o),a},hT=new bs(.78,.78,.78,3,.045),ws=.39,uT=gi([Qi(.12,1.5,.24,.7,-.27,ws,-.31),Qi(.1,1.7,.2,.55,.02,ws,-.34),Qi(.13,1.1,.3,.9,.3,ws,-.29),Qi(.09,.6,.26,1.5,.345,ws,-.04),Qi(.08,.6,.22,1.3,-.35,ws,-.06),Qi(.075,1.4,.24,.7,-.26,ws,.335),Qi(.055,.5,1.5,.4,.385,ws-.06,-.2),Qi(.05,.5,1.4,.4,-.18,ws-.05,-.385),Qi(.045,.9,1.5,.4,-.29,ws-.05,.385)]),fT=gi(Array.from({length:11},(n,t)=>{let e=t/11*6.283,i=.5+.05*Math.sin(t*2.4);return Qi(.2+.05*Math.sin(t*4.1),1.15,.42,1.15,Math.cos(e)*i,-.02,Math.sin(e)*i)}));function $l(n){let t=(n||[]).map(e=>e[1]+","+e[2]);Es=Es.filter(e=>t.includes(e.key)||(Bt.remove(e),!1));for(let[,e,i]of n||[]){if(Es.some(u=>u.key===e+","+i))continue;let s=new pe,r=new pe,o=new pe,a=new Et(hT,E1),c=new Et(uT,Yu),l=new Et(fT,Yu),h=new Et(Zp,nf);for(let u of[a,c])u.castShadow=u.receiveShadow=!0,r.add(u);l.receiveShadow=!0,h.renderOrder=1,h.position.y=.009,h.scale.setScalar(1.5),o.add(l,h),s.add(r,o),s.box=r,s.base=o,s.position.set(e,0,i),s.key=e+","+i,s.born=Qe.t.value+Es.length*.12,s.tilt=Math.sin(e*7+i*3)*.35,Bt.add(s),Es.push(s)}}var Zu=["#ff5fa2","#ffb03a","#fff06a","#5fe08c","#49c2ff","#a98bff"].map(n=>new mt(n)),Wp=[];function A1(n,t){let e=Es.findIndex(s=>s.key===n+","+t);if(e<0)return;let i=Es[e];Es.splice(e,1),i.t=0,i.base.visible=!1,i.box.position.y=.39,Wp.push(i),R1(n,.4,t,14,2.6,C1)}var C1=["#d8321e","#c4976a","#f4f9fc","#ffc51f","#b98a58","#f4f9fc"].map(n=>new mt(n));function R1(n,t,e,i,s,r=Zu){for(;i--;)rn(n,t,e,Xe()*s*1.6,1.2+Math.random()*s,Xe()*s*1.6,.13,.75,r[i%6])}function I1(n,t,e,i){if(n===1)for(let s of[-1,1])rn(t+s*.2,e+1.15,i,s*(1+Math.random()),1.4+Math.random(),Xe()*.8,.1,.7,Zu[4],9);else if(n===0)rn(t+Xe()*.8,e+1.5,i+Xe()*.8,Xe()*2,2+Math.random()*1.5,Xe()*2,.1,.9,Zu[Math.random()*6|0],5);else{let s=Math.random()*6.283;rn(t+Math.cos(s)*.6,e+.08,i+Math.sin(s)*.6,Math.cos(s)*3,1+Math.random(),Math.sin(s)*3,.14,.5)}}function Jl(n=0,t=0,e=70){for(;e--;)rn(n+Xe()*7,3+Math.random()*2.5,t+Xe()*7,Xe()*2,1+Math.random()*2.5,Xe()*2,.16,2.2,Zu[e%6],2.2)}var dT=(()=>{let n=document.createElement("canvas");n.width=n.height=256;let t=n.getContext("2d");t.translate(128,128),t.lineCap="round";for(let i=0;i<3;i++){t.rotate(2.0944);for(let s=0;s<40;s++){let r=s/40,o=r*3.6,a=18+r*98,c=(s+1.2)/40*3.6,l=18+(s+1.2)/40*98;t.strokeStyle=`rgba(255,255,255,${Math.sin(r*Math.PI)**.7})`,t.lineWidth=5+15*Math.sin(r*Math.PI),t.beginPath(),t.moveTo(Math.cos(o)*a,Math.sin(o)*a),t.lineTo(Math.cos(c)*l,Math.sin(c)*l),t.stroke()}}return new Dn(n)})(),P1=new fe({map:dT,color:"#b78bff",transparent:!0,depthWrite:!1,toneMapped:!1}),pT=new Un(2.7,2.7).rotateX(-Math.PI/2),Xp=[];function L1(n,t,e){let i=new Et(pT,P1);i.position.set(n,.022,t),i.renderOrder=3,i.t=0,i.life=e,i.scale.setScalar(.01),Bt.add(i),Xp.push(i)}function D1(n,t,e,i){rn(n+Xe()*.5,t,e+Xe()*.5,Xe()*1.2,Xe(),Xe()*1.2,.15,.55,i,1.5)}var mT=new Wi(.8,1,72).rotateX(-Math.PI/2),Bu=[];function of(n,t,e=Zt.blastR,i="#ffffff"){for(let s=0;s<2;s++){let r=new Et(mT,new fe({color:s?"#ffb060":i,transparent:!0,depthWrite:!1,toneMapped:!1,side:be}));r.position.set(n,.04+s*.01,t),r.renderOrder=5,r.t=-s*.07,r.R=e*(1-s*.2),r.scale.setScalar(.01),Bt.add(r),Bu.push(r)}for(let s=0;s<64;s++){let r=s/64*6.283,o=4+Math.random()*4;rn(n+Math.cos(r)*.4,.12,t+Math.sin(r)*.4,Math.cos(r)*o,1+Math.random()*2.6,Math.sin(r)*o,.17,.7)}}var f1=(()=>{let n=new ge(.95,.74,.42,11,2),t=n.attributes.position;for(let e=0;e<t.count;e++){let i=t.getX(e),s=t.getZ(e),r=Math.atan2(s,i),o=1+.09*Math.sin(r*3+1)+.06*Math.sin(r*7);t.setX(e,i*o),t.setZ(e,s*o),t.getY(e)>.1&&t.setY(e,.21+.02*Math.sin(r*4))}return n.computeVertexNormals(),n})();function U1(){let n=new pe,t=new Et(f1,qp),e=new Et(f1,Yu);return e.scale.set(.93,.3,.93),e.position.y=.16,t.castShadow=!0,e.receiveShadow=!0,n.add(t,e),Ce.add(n),n}var Jp=n=>Ce.remove(n);function N1(){let n=new pe,t=new Yt({color:"#8d99a6",roughness:.35,normalMap:Ks,normalScale:new K(.25,.25)}),e=new Yt({color:"#0b0a0c",roughness:.12}),i=new Yt({color:"#e9edf0",roughness:.5}),s=new fe({color:"#fff"}),r=(u,f,d,g,y,m=1,p=1,_=1,M=a)=>{let v=new Et(u,f);return v.position.set(d,g,y),v.scale.set(m,p,_),v.castShadow=!0,M.add(v),v},o=new le(1,28,22),a=new pe;r(o,t,0,-.35,0,.55,.95,.52),r(o,t,0,.62,.06,.43,.38,.42),r(o,i,-.13,.52,.4,.17,.13,.14),r(o,i,.13,.52,.4,.17,.13,.14),r(o,e,0,.62,.49,.075,.055,.05);for(let u of[-1,1]){r(o,e,u*.2,.72,.36,.085,.1,.06),r(o,s,u*.2-.025,.76,.41,.026,.03,.02);for(let d=0;d<3;d++){let g=r(new ge(.006,.003,.34,5),i,u*.32,.5+d*.035,.43);g.rotation.z=Math.PI/2+u*(.18-d*.16)}let f=r(o,t,u*.55,.02,.12,.1,.3,.18);f.rotation.z=u*.9}let c=new Et(new ps(.78,30).rotateX(-Math.PI/2),new Yt({color:"#04202e",roughness:.06})),l=new Et(new Le(.8,.09,8,26).rotateX(Math.PI/2),new Yt({color:"#e9f6fb",roughness:.5,normalMap:Ks}));c.position.y=.012,l.scale.y=.7;let h=new Et(new Wi(Zt.sealR-.07,Zt.sealR,60).rotateX(-Math.PI/2),new fe({color:"#ffd23f",transparent:!0,opacity:.8,depthWrite:!1,toneMapped:!1}));return h.position.y=.013,h.renderOrder=2,n.add(a,c,l,h),n.body=a,n.warn=h,n.visible=!1,Bt.add(n),n}function Qp(n){n&&!De&&(De=N1()),De&&(As>0&&!n||(De.visible=!!n,n&&(De.position.set(n[0],0,n[1]),De.soon=n[2]===0,De.warn.visible=!0,As=0)))}function F1(){if(!De)return;De.visible=!0,As=2.6,De.warn.visible=!1;let{x:n,z:t}=De.position;for(let e=0;e<60;e++){let i=Math.random()*6.28;rn(n+Math.cos(i)*.5,.1,t+Math.sin(i)*.5,Math.cos(i)*2.6,2+Math.random()*5,Math.sin(i)*2.6,.16,.9)}}function z1(){As=0,De&&(De.visible=!1)}var B1=0,O1={value:new D(0,0,0)},Vp=new mt,ql=0,Ou=!1;function Ql(n,t){B1=n,O1.value.set(t?t[0]*3.2:n===2?5:0,t?t[1]*3.2:n===2?2:0,n===2?1:t?.35:0),lf.geometry.setDrawRange(0,n===2?em:n===1?420:240)}function ts(n,t){let e=Math.hypot(n,t)||1;return aa*Ol(zn.shape,n/e,t/e)}var gT=[new bl([[0,.42],[.2,.43],[.34,.4],[.43,.34],[.47,.25],[.46,.16],[.5,.08],[.5,0]].reverse().map(([n,t])=>new K(n,t)),40),new Le(.445,.045,10,40).rotateX(Math.PI/2).translate(0,.24,0),new ge(.17,.19,.05,28).translate(0,.435,0)],k1=[new Yt({color:"#d8203c",roughness:.42}),new Yt({color:"#f3f3ef",roughness:.5}),new Yt({color:"#f3f3ef",roughness:.5})];function af(n){let t=i=>i[0]+","+i[1],e=new Set((n||[]).map(t));sa=sa.filter(i=>e.has(i.key)||(Bt.remove(i),!1));for(let i of n||[]){let s=sa.find(o=>o.key===t(i));if(s)continue;s=new pe,gT.forEach((o,a)=>{let c=new Et(o,k1[a]);c.castShadow=c.receiveShadow=!0,s.add(c)});let r=new Et(Zp,nf);r.scale.setScalar(1.15),r.position.y=.009,r.renderOrder=1,s.add(r),s.position.set(i[0],0,i[1]),s.key=t(i),s.pop=1,Bt.add(s),sa.push(s)}}function V1(n,t){let e=sa.find(i=>Math.hypot(i.position.x-n,i.position.z-t)<.1);e&&(e.pop=1)}function xT(n,t){for(let e=Bu.length;e--;){let i=Bu[e];i.t+=t;let s=i.t/.5;if(s>=1){Bt.remove(i),i.material.dispose(),Bu.splice(e,1);continue}s<=0||(i.scale.setScalar(i.R*(1-Math.pow(1-s,3))),i.material.opacity=.95*(1-s*s))}if(Xp=Xp.filter(e=>(e.t+=t,e.t>e.life?(Bt.remove(e),!1):(e.rotation.y+=t*9,e.scale.setScalar(Math.max(.01,Math.min(1,e.t*6)*Math.min(1,(e.life-e.t)*5))),!0))),Wp=Wp.filter(e=>{e.t+=t;let i=e.t/.5;if(i>=1)return Bt.remove(e),R1(e.position.x,1.7,e.position.z,34,3.4,C1),!1;let s=i<.55?1+.5*Math.sin(i/.55*1.571):1.5*(1-Math.pow((i-.55)/.45,2));return e.scale.setScalar(Math.max(.01,s)),e.box.position.y=(.39+1.4*Math.sin(Math.min(1,i*1.3)*1.571))/Math.max(.6,s),e.box.rotation.y+=t*(10+26*i),e.box.rotation.x+=t*7,!0}),Es.forEach((e,i)=>{let s=n-e.born;e.visible=s>0;let r=Math.min(1,s/.42),o=6*(1-r*r),a=Math.max(0,s-.42),c=(n*.55+i*.37+e.tilt)%1,l=a>1&&c<.16?Math.sin(c/.16*Math.PI):0,h=a<.5?-.24*Math.exp(-a*9)*Math.cos(a*26)*(r<1?0:1):c>.16&&c<.3?-.07*Math.sin((c-.16)/.14*Math.PI):0;if(r===1&&!e.hit){e.hit=!0;for(let u=0;u<14;u++){let f=Math.random()*6.283;rn(e.position.x+Math.cos(f)*.45,.08,e.position.z+Math.sin(f)*.45,Math.cos(f)*2.4,.8+Math.random()*1.4,Math.sin(f)*2.4,.15,.5)}}e.box.position.y=.39*(1+h)+o+l*.17,e.box.scale.set(1-h*.5,1+h,1-h*.5),e.box.rotation.set(0,Math.PI/2-j.az+e.tilt+l*.12*Math.sin(n*40),l*.1*Math.sin(n*34)),e.base.scale.setScalar(r<1?.01:Math.min(1,.35+a*5))}),De?.visible){if(As>0){As-=t;let e=Math.min(1,(2.6-As)*5)*Math.min(1,Math.max(0,As)*2.2);De.body.position.y=-1.5+1.75*e,De.body.rotation.y=Math.sin(n*5)*.5,As<=0&&(De.visible=!1)}else De.body.position.y=De.soon?-.78+.07*Math.sin(n*9):-1.12+.05*Math.sin(n*3),De.warn.material.opacity=De.soon?.55+.4*Math.sin(n*11):.3;De.body.rotation.y||=0}if(ql+=((B1===2?1:0)-ql)*Math.min(1,t*1.2),ql>.02){let e=He.position.length(),i=oa==="night";Vp.set(i?"#31506b":oa==="dusk"?"#cdbcc8":"#dfeaf1"),Ou=!0,Ce.fog.color.copy(Vp),Ce.fog.near=e-aa*.15+(1-ql)*60,Ce.fog.far=e+aa*.72+(1-ql)*160,Ce.background=Vp}else Ou&&(Ou=!1,Ce.fog.near=1e5,Ce.fog.far=2e5,Ce.background=Yl[oa]?.t||Ce.background);sa.forEach(e=>{e.pop=Math.max(0,e.pop-t*2.2);let i=1+.28*Math.sin(e.pop*14)*e.pop;e.scale.set(i,2-i,i)})}var ha=620,ra=new Float32Array(ha*3).fill(-99),$u=new Float32Array(ha*2),Kp=[],d1=0;for(let n=0;n<ha;n++)Kp.push([0,0,0,0,1]);var Br=new me;Br.setAttribute("position",new _e(ra,3));Br.setAttribute("k",new _e($u,2));var G1=new Float32Array(ha*3).fill(1);Br.setAttribute("c",new _e(G1,3));var jp={value:600},tm=new Fo(Br,new Hn({transparent:!0,depthWrite:!1,uniforms:{s:jp},vertexShader:"attribute vec2 k;attribute vec3 c;varying vec3 vc;varying float a;uniform float s;void main(){a=k.y;vc=c;vec4 m=modelViewMatrix*vec4(position,1.);gl_PointSize=k.x*s/-m.z;gl_Position=projectionMatrix*m;}",fragmentShader:"varying float a;varying vec3 vc;void main(){float d=length(gl_PointCoord-.5);gl_FragColor=vec4(vc,a*smoothstep(.5,.08,d));}"}));tm.frustumCulled=!1;tm.renderOrder=5;Ce.add(tm);var yT=new mt(.93,.97,1);function rn(n,t,e,i,s,r,o,a,c=yT,l=7){let h=d1=(d1+1)%ha;ra.set([n,t,e],h*3),Kp[h]=[i,s,r,a,a,l],c.toArray(G1,h*3),$u[h*2]=o,$u[h*2+1]=.8}var Xe=()=>Math.random()-.5;function pn(n,t,e,i,s=1,r=1){for(;s--;)rn(n+Xe()*.4,.05,t+Xe()*.4,e*.25+Xe()*2*r,.4+Math.random()*1.7*r,i*.25+Xe()*2*r,.05+Math.random()*.13,.35+Math.random()*.4)}var p1=0,H1=-99;function _T(n,t){H1=Qe.t.value,Qe.rip.value[p1=(p1+1)%4].set(n,t,Qe.t.value,0)}function yi(n,t){_T(n,t);for(let e=0;e<46;e++){let i=Math.random()*6.28,s=.2+Math.random()*.35;rn(n+Math.cos(i)*s,-.35,t+Math.sin(i)*s,Math.cos(i)*1.5,2+Math.random()*4.2,Math.sin(i)*1.5,.08+Math.random()*.2,.6+Math.random()*.6)}}var em=1100,W1=new Float32Array(em*3);for(let n=0;n<em;n++)W1.set([Xe()*34,Math.random()*14,Xe()*34],n*3);var nm=new me;nm.setAttribute("position",new _e(W1,3));var lf=new Fo(nm,new Hn({transparent:!0,depthWrite:!1,uniforms:{t:Qe.t,s:jp,w:O1},vertexShader:"uniform float t,s;uniform vec3 w;varying float a;void main(){vec3 p=position;p.y=mod(p.y-t*(.6+fract(p.x*7.)*.5+w.z*2.),14.);p.x+=sin(t*.6+p.z)*.7+t*(.5+w.x);p.z+=t*w.y;p.x=mod(p.x+17.,34.)-17.;p.z=mod(p.z+17.,34.)-17.;vec4 m=modelViewMatrix*vec4(p,1.);a=smoothstep(2.,5.,-m.z)*smoothstep(0.,1.,p.y);gl_PointSize=(.03+.04*fract(position.z*5.))*(1.+w.z)*s/-m.z+.6;gl_Position=projectionMatrix*m;}",fragmentShader:"varying float a;void main(){gl_FragColor=vec4(1.,1.,1.,a*.75*smoothstep(.5,.1,length(gl_PointCoord-.5)));}"}));lf.frustumCulled=!1;nm.setDrawRange(0,240);lf.renderOrder=6;Ce.add(lf);var m1=new D,g1=new D,j={track:null,intro:1,dip:0,dv:0,mode:"home",az:Math.PI/2,shake:0,focus:null},ce={p:.16,d:13,az:1.2,fov:50,ty:1,tx:0,tz:0},Qs=0,Ts=0,Ju=1,ji={fps:60,scale:1},vT=devicePixelRatio||1,im=[{pr:2,sh:2048,mir:1,ev:1},{pr:1.75,sh:1024,mir:1,ev:1},{pr:1.5,sh:1024,mir:1,ev:1},{pr:1.25,sh:1024,mir:1,ev:2},{pr:1,sh:512,mir:0,ev:2}],Zl=im.length-1,Ki=1,sm="auto",Fr=.016,zr=0,Qu=0,ku=0,X1=0,Vu=!1,MT=0;function Ku(n){Ki=Math.max(0,Math.min(Zl,n));let t=im[Ki];Ju=Math.min(vT,t.pr),Nr.mirror=!!t.mir,Bn.shadow.mapSize.x!==t.sh&&(Bn.shadow.mapSize.set(t.sh,t.sh),Bn.shadow.map?.dispose(),Bn.shadow.map=null),ji.level=Ki}function rm(n,t){sm=n,Vu=!1,X1=ku=zr=0,Fr=.016,Qu=1,Ku(n==="sharp"?0:n==="smooth"?Zl-1:t!==void 0?Math.max(Or?1:0,t-1):Or?1:0)}async function bT(){if(sm!=="auto")return;let n=Xn.getContext(),t=new Uint8Array(4),e=()=>{let i=performance.now();return cf(i/1e3,0),n.readPixels(0,0,1,1,n.RGBA,n.UNSIGNED_BYTE,t),performance.now()-i};for(;;){e();let i=[e(),e(),e(),e()].sort((r,o)=>r-o),s=i[1];if(ji.ms=s,s<10.5||Ki===Zl)break;Ku(s>60?Zl:Ki+(s>19?2:1)),await new Promise(r=>setTimeout(r,8))}ji.onLevel?.(Ki),Fr=.016,zr=0,Qu=0}function ST(n){if(!(sm!=="auto"||n>.24||Vu||!n)&&(Fr+=(n-Fr)*.08,!((Qu+=n)<.8)&&(zr=Fr>.0188?zr+n:Math.max(0,zr-n*2),!(zr<.6)))){if(zr=0,Qu=-.4,ku&&Fr>ku*.93&&++X1>1){Ku(Or?1:0),Vu=!0;return}ku=Fr,Ki<Zl?(Ku(Ki+1),ji.onLevel?.(Ki)):Vu=!0}}function q1(){let n=innerWidth,t=innerHeight;n===Qs&&t===Ts&&Xn.getPixelRatio()===Ju||(Qs=n,Ts=t,Xn.setPixelRatio(Ju),Xn.setSize(n,t,!1),He.aspect=n/t)}function cf(n,t){q1(),Qe.t.value=n;let e=Qs/Ts,i=j.mode==="lobby",s=j.mode==="home"||i,r=e>1&&innerHeight<560,o=s&&!r?Math.max(0,780-innerHeight)/116:0,a=j.mode==="replay"||j.mode==="dress",c=j.mode==="replay"?{p:.34,fov:e<1?58:40}:j.mode==="dress"?{p:.16,fov:e<1?50:36}:j.mode==="cards"?{p:e<1?.92:.8,fov:e<1?46:38}:s?{p:.315,fov:e<1?56:42}:j.mode==="aim"?{p:.92,fov:e<1?50:38}:{p:e<1?.5:.42,fov:e<1?58:42};j.intro=Math.min(1,j.intro+t/2);let l=1-Math.exp(-t*(j.mode==="replay"?7:2.6*Math.min(1,.3+j.intro*1.6)));ce.p+=(c.p-ce.p)*l,ce.fov+=(c.fov-ce.fov)*l;let h=Math.tan(ce.fov*Math.PI/360),u=Math.max(aa,4.2)*(zn.shape==="square"?1.08:1.06)+.5,f=j.mode==="cards"?Math.max(4.05/(h*e),4.6/h)*1.02:j.mode==="replay"?e<1?8.5:7:j.mode==="dress"?4.6:s?i?Math.max(5.7/(2*h*e)+4.1,e<1?12:14):Math.max(7/(2*h*e),e<1?11:13.5)+Math.min(2,o)*2:Math.max(u/(h*e),u*Math.sin(ce.p)*1.42/h)+u*.1;ce.d+=(f-ce.d)*l;let d=s?Math.PI/2+Math.sin(n*.23)*(i?.05:.11):j.az;{let g=((d-ce.az+Math.PI)%(2*Math.PI)+2*Math.PI)%(2*Math.PI)-Math.PI;ce.az+=g*l}ce.ty+=((j.mode==="dress"?e<1?-.15:.6:a?.4:s?i?e<1?-1.15-Math.max(0,780-innerHeight)*.0062:-.2:(e<1?-.75:0)-Math.min(2,o)*.5:0)-ce.ty)*l,ce.tx+=((a&&j.focus?j.focus[0]:0)-ce.tx)*l,ce.tz+=((a&&j.focus?j.focus[1]:0)-ce.tz)*l,j.shake*=Math.exp(-t*7),He.fov=ce.fov,s&&r?He.setViewOffset(Qs,Ts,Qs*.2,0,Qs,Ts):j.mode==="cards"?He.setViewOffset(Qs,Ts,0,Ts*(e<1?.075:.1),Qs,Ts):He.view?.enabled&&He.clearViewOffset(),He.position.set(ce.tx+Math.cos(ce.az)*Math.cos(ce.p)*ce.d+Xe()*j.shake,Math.sin(ce.p)*ce.d+Xe()*j.shake,ce.tz+Math.sin(ce.az)*Math.cos(ce.p)*ce.d);{let g=j.track;g?(He.position.lerp(m1.set(...g.p),g.w),g1.set(ce.tx,ce.ty,ce.tz).lerp(m1.set(...g.l),g.w),He.lookAt(g1),He.fov=ce.fov+9*g.w):He.lookAt(ce.tx,ce.ty,ce.tz)}He.updateProjectionMatrix(),jp.value=Ts*Ju/(2*h);for(let g=0;g<ha;g++){let y=Kp[g];if(y[3]<=0)continue;y[3]-=t,y[1]-=(y[5]||7)*t;let m=g*3;ra[m]+=y[0]*t,ra[m+1]+=y[1]*t,ra[m+2]+=y[2]*t,$u[g*2+1]=Math.max(0,y[3]/y[4])*.85,y[3]<=0&&(ra[m+1]=-99)}Br.attributes.position.needsUpdate=Br.attributes.k.needsUpdate=Br.attributes.c.needsUpdate=!0,Hp=Hp.filter(g=>{g.t+=t;let y=Math.max(0,g.t);if(y>3.4)return S1(g.g),!1;let m=y*g.s;return g.g.position.set(g.dx*m*.9,-.02*y-Math.max(0,y-.5)**2*.22,g.dz*m*.9),g.g.rotation.set(g.rx*.12*y,0,g.rz*.12*y),!0});for(let g=0;g<2;g++)j.dv+=(-j.dip*70-j.dv*7)*t/2,j.dip+=j.dv*t/2;Bt.position.y=Math.sin(n*.7)*.022+Math.max(-.16,j.dip),Bt.rotation.set(Math.sin(n*.53)*.0045,0,Math.sin(n*.61+1)*.0045),Wu&&++j2%3===0&&(ju.needsUpdate=!0,Wu=!1),xT(n,t),Js&&(Xu.opacity=.42+.16*Math.sin(n*3)),Qe.on.value=n-H1<4?1:0,Nr.near=s||a,Op(),Xn.shadowMap.needsUpdate=++MT%im[Ki].ev===0,Xn.render(Ce,He),ST(t)}var x1=new Er,wT=new pi(new D(0,1,0),0),Gp=new D;function hf(n,t){return x1.setFromCamera({x:n/innerWidth*2-1,y:1-t/innerHeight*2},He),x1.ray.intersectPlane(wT,Gp)?[Gp.x,Gp.z]:null}y1.addEventListener("webglcontextlost",n=>{n.preventDefault(),setTimeout(()=>location.reload(),400)});function Y1(){j.intro=0}async function Z1(n=[],t=()=>{}){let e=()=>new Promise(a=>setTimeout(a,12));await ef;let i=0;for(let a of Nu)Xn.initTexture(a),t(++i/Nu.length*.5),await e();let s=new pe,r=new Ln(.01,.01,.01);s.position.y=-30;for(let a of[E1,Yu,P1,new fe({transparent:!0,depthWrite:!1,toneMapped:!1,side:be}),nf,Xu,qp,...k1,...n]){let c=new Et(r,a),l=new Hi(r,a,1);c.castShadow=l.castShadow=!a.transparent,s.add(c,l)}s.add(new Ii(cT),new Ii(new Ri({map:w1,transparent:!0,depthWrite:!1,depthTest:!1,toneMapped:!1,fog:!1})),new Et(r,new fe({side:be,transparent:!0,depthWrite:!1,toneMapped:!1})),new Et(r,new fe({transparent:!0,depthWrite:!1,toneMapped:!1}))),Ce.add(s),TT(),De.visible=!0;let o=j.mode;q1();for(let a of["aim",o])j.mode=a,Nr.near=a!=="aim",Op();t(.55);try{await Promise.race([Xn.compileAsync(Ce,He),new Promise(a=>setTimeout(a,5e3))])}catch{}t(.8),await e(),s.position.y=0;for(let a of s.children)a.frustumCulled=!1;for(let a of["aim",o])j.mode=a,cf(performance.now()/1e3,0),t(a==="aim"?.9:1),await e();Ce.remove(s),De.visible=!1,j.mode=o,j.shake=0,await bT()}function TT(){De||(De=N1()),De.visible=!1}var kr=1.15,um=new Yt({vertexColors:!0,roughness:.62}),cm=Li("fur_n");cm.repeat.set(1,1);var om=(n,t,e)=>(n.onBeforeCompile=i=>{i.fragmentShader=i.fragmentShader.replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
 float rm = 1. - saturate(dot(normalize(vViewPosition), normal)); totalEmissiveRadiance += vec3(${e}) * rm * rm * rm * ${t};`)},n.customProgramCacheKey=()=>"rim"+t+e,n),ET=[om(new Yt({vertexColors:!0,roughness:.82,normalMap:cm,normalScale:new K(.6,.6),side:be}),".30",".85,.93,1."),om(new wl({vertexColors:!0,roughness:.24,clearcoat:.6,clearcoatRoughness:.12,side:be}),".22",".6,.85,1."),om(new Yt({vertexColors:!0,roughness:.72,normalMap:cm,normalScale:new K(.45,.45),side:be}),".16",".9,.85,.8")],AT=["bear","orca","skua"],CT=[2.3,1,3.4],ty=null,RT=()=>ty||=Promise.all(AT.map(async(n,t)=>{let e=await(await fetch(`tex/${n}.bin?v=24`)).arrayBuffer(),i=new DataView(e).getUint32(0,!0),s=JSON.parse(new TextDecoder().decode(new Uint8Array(e,4,i))),r=4+i,o=s.v,a=(T,I)=>{let C=new T(e,r,I);return r+=C.byteLength+(4-C.byteLength%4)%4,C},c=a(Int16Array,o*3),l=a(Int16Array,o*2),h=a(Int8Array,o*3),u=a(Uint8Array,o*3),f=a(Uint8Array,o*3),d=a(Uint8Array,o*3),g=a(s.big?Uint32Array:Uint16Array,s.t*3),y=new me,m=(T,I,C)=>{let S=new Float32Array(T.length);for(let b=0;b<T.length;b++)S[b]=C(T[b]);return new _e(S,I)},p=(T,I)=>{let C=new I(o*4);for(let S=0;S<o;S++)for(let b=0;b<3;b++)C[S*4+b]=T[S*3+b];return C};y.setAttribute("position",m(c,3,T=>T/32767*s.s)),y.setAttribute("uv",m(l,2,T=>T/32767*s.us*CT[t])),y.setAttribute("normal",m(h,3,T=>T/127)),y.setAttribute("color",m(u,3,T=>(T/255)**2)),y.setAttribute("skinIndex",new _e(p(f,Uint8Array),4)),y.setAttribute("skinWeight",new _e(p(d,Uint8Array),4,!0)),y.setIndex(new _e(g,1));let _=s.bones.map(T=>{let I=new Do;return I.name=T.n,I});s.bones.forEach((T,I)=>{let C=T.p<0?[0,0,0]:s.bones[T.p].at;_[I].position.set(T.at[0]-C[0],T.at[1]-C[1],T.at[2]-C[2]),T.p>=0&&_[T.p].add(_[I])});let M=new ll(y,ET[t]),v=new pe,E=new pe;M.add(_[0]),M.updateMatrixWorld(!0),M.bind(new cl(_)),M.castShadow=!0,M.frustumCulled=!1,E.add(M),v.add(E),v.b=E,v.k=Object.fromEntries(_.map(T=>[T.name,T]));for(let T of _)T.rest=T.position.clone();return v})),un=()=>Math.random()-.5;var Rs=n=>new mt(n),fm=Rs("#d0121b"),IT=Rs("#8f0710"),$1=Rs("#f7f1df"),PT=[Rs("#1a1e26"),Rs("#ffffff"),Rs("#c9d2da")],hR=Rs("#eef2f5"),dm=(n,t)=>{let e=n.attributes.position,i=new Float32Array(e.count*3),s=new mt;for(let r=0;r<e.count;r++)typeof t=="function"?t(s,e.getX(r),e.getY(r),e.getZ(r)):s.copy(t),s.toArray(i,r*3);return n.setAttribute("color",new _e(i,3)),n},hm=(n,t,e,i,s,r=s,o=s,a=0,c=0)=>dm(new le(1,22,16).scale(s,r,o).rotateX(a).rotateZ(c).translate(t,e,i),n);var LT=(n,t=um)=>{let e=new Et(gi(n),t);return e.castShadow=!0,e};var DT=()=>gi([dm(new ge(.035,.035,.3,8),$1),...[-1,1].flatMap(n=>[-1,1].map(t=>hm($1,t*.035,n*.16,0,.05)))]),UT=()=>LT([-1,1].flatMap(n=>[hm(Rs("#f0a088"),n*.17,.04,.06,.14,.04,.19),dm(new ge(.06,.07,.12,10).translate(n*.17,.1,0),Rs("#f0a088")),hm(fm,n*.17,.165,0,.062,.02,.062)])),pm=(n,t)=>{let e=document.createElement("canvas");e.width=e.height=n;let i=e.getContext("2d");i.translate(n/2,n/2),t(i,n/2);let s=new Dn(e);return s.colorSpace=Ge,s.anisotropy=4,s},NT=null,mm=()=>NT||=[0,1].map(n=>new fe({transparent:!0,depthWrite:!1,map:pm(256,t=>{let e=11+n*37,i=()=>(e=e*16807%2147483647)/2147483647,s=(r,o)=>{t.fillStyle=r,t.beginPath();for(let a=0;a<=90;a++){let c=a/90*6.2832,l=58+12*Math.sin(c*3+n)+20*Math.max(0,Math.sin(c*(9+n*2)))**3+11*Math.sin(c*5+2)+o;t.lineTo(Math.cos(c)*l,Math.sin(c)*l)}t.fill(),e=91+n;for(let a=0;a<22;a++){let c=i()*6.28,l=82+i()*36,h=2+i()*7;t.beginPath(),t.ellipse(Math.cos(c)*l,Math.sin(c)*l,h*1.6+o,h+o,c,0,7),t.fill()}};s("#6f040b",4),s("#c9101a",0),t.fillStyle="rgba(255,255,255,.3)",t.beginPath(),t.ellipse(-20,-26,19,7,-.6,0,7),t.fill()})})),ey=new Un(1,1).rotateX(-Math.PI/2),da=[],Kl=[],df=[],J1;function ff(n,t,e){if(Math.hypot(n,t)+e*.3>ts(n,t))return;let i=new Et(ey,mm()[Math.random()*2|0]);i.position.set(n,.006+da.length%8*6e-4,t),i.rotation.y=Math.random()*6.28,i.t=0,i.s=e,i.scale.setScalar(.01),i.renderOrder=1,Bt.add(i),da.push(i),da.length>14&&Bt.remove(da.shift())}var FT={},zT=n=>FT[n]||=new Ri({transparent:!0,depthTest:!1,depthWrite:!1,toneMapped:!1,fog:!1,map:pm(512,t=>{let e=(s,r,o)=>{t.fillStyle=o,t.beginPath();for(let a=0;a<28;a++){let c=a/28*6.2832-.1,l=a%2?r:s*(.88+.12*Math.sin(a*5.3));t.lineTo(Math.cos(c)*l,Math.sin(c)*l*.74)}t.closePath(),t.fill()};e(252,176,"#14060a"),e(238,164,"#e0141f"),e(204,142,"#ffd62e"),t.rotate(-.1);let i=128;t.font=`400 ${i}px Bagel, Impact, sans-serif`,i=Math.min(128,128*300/t.measureText(n).width),t.font=`400 ${i}px Bagel, Impact, sans-serif`,t.textAlign="center",t.textBaseline="middle",t.lineJoin="round",t.lineWidth=24,t.strokeStyle="#14060a",t.strokeText(n,0,6),t.fillStyle="#fff",t.fillText(n,0,6)})});function Cs(n,t,e,i,s=2.9){Kl.splice(0).forEach(o=>Bt.remove(o));let r=new Ii(zT(n));r.position.set(t*.82,e,i*.9),r.renderOrder=10,r.t=0,r.size=s,r.scale.setScalar(.01),Bt.add(r),Kl.push(r)}function js(n,t,e,i=40,s=1){for(;i--;){let r=Math.random()*6.28,o=(1+Math.random()*3.4)*s;rn(n,t,e,Math.cos(r)*o,1.5+Math.random()*4.5*s,Math.sin(r)*o,.09+Math.random()*.2,.75+Math.random()*.4,i%3?fm:IT,10)}}var fa=(n,t,e,i=14)=>{for(;i--;)rn(n+un()*.7,t+un()*.5,e+un()*.7,un()*5,1+Math.random()*3,un()*5,.15,1.5,PT[i%3],2.3)};function am(n,t,e,i,s=1){for(J1||=DT();i--;){let r=new Et(J1,um),o=Math.random()*6.28;r.castShadow=!0,r.position.set(n,t,e),r.v=[Math.cos(o)*(1+Math.random()*2)*s,3+Math.random()*3*s,Math.sin(o)*(1+Math.random()*2)*s],r.r=[un()*20,un()*20],r.t=0,Bt.add(r),df.push(r)}}var BT,OT=()=>BT||=[new ps(1.25,36).rotateX(-Math.PI/2),new Yt({color:"#04202e",roughness:.06}),new Le(1.27,.13,7,30).rotateX(Math.PI/2),new Yt({color:"#e9f6fb",roughness:.5})],Q1,K1=()=>{Q1||=new fe({transparent:!0,depthWrite:!1,opacity:.55,map:pm(64,t=>{let e=t.createRadialGradient(0,0,3,0,0,31);e.addColorStop(0,"rgba(3,10,18,1)"),e.addColorStop(1,"rgba(3,10,18,0)"),t.fillStyle=e,t.fillRect(-32,-32,64,64)})});let n=new Et(ey,Q1);return n.renderOrder=2,n.position.y=.02,Bt.add(n),n},pf=null,tr=[],jl=()=>{mm(),RT().then(n=>{pf||(pf=n,n.forEach(t=>{t.position.y=-60,Bt.add(t)}),setTimeout(()=>n.forEach(t=>{t.position.y===-60&&Bt.remove(t)}),500))},()=>{ty=null})},ny=()=>[um,...mm()];var kT=new D,uR=new D,qn=n=>n*n*(3-2*n),Ke=(n,t=0,e=1)=>Math.min(e,Math.max(t,n)),kt=(n,t,e,i,s)=>{n.rotation[t]+=(e-n.rotation[t])*(1-Math.exp(-i*s))},iy=n=>((n+Math.PI)%6.28318+6.28318)%6.28318-Math.PI,j1=(n,t,e,i,s)=>{n.rotation.y+=iy(Math.atan2(t-n.position.x,e-n.position.z)-n.rotation.y)*(1-Math.exp(-i*s))},VT=n=>{for(let t in n.k)n.k[t].rotation.set(0,0,0);n.b.position.set(0,0,0),n.b.rotation.set(0,0,0),n.rotation.set(0,0,0,"YXZ"),n.scale.setScalar(1)};function gm(n,t,e){if(!pf){jl();return}tr.forEach(mf),tr=[];let i=pf[n],s=Math.atan2(t.z,t.x+.001),r=ts(t.x||1,t.z)+1.2;VT(i),i.visible=!0,Bt.add(i);let o=Math.cos(s)*r,a=Math.sin(s)*r;tr.push({kind:n,k:t,o:i,snd:e,t:0,x:t.x,z:t.z,x0:o,z0:a,hit:null,extra:[],ph:0}),n===0&&yi(o,a),e.beast(n)}function xm(n){let t=tr[0];if(!t)return;t.hit=t.t,t.res=n;let{x:e,z:i,kind:s,k:r,snd:o}=t;if(j.shake=Math.max(j.shake,s===1?.34:.2),j.dv-=.8,n==="eaten"&&(r.p.g.mirror=!1),n!=="eaten"){Cs({stone:"CLANG!",ghost:"HUH?"}[n]||"MISSED!",e,2.9,i,2.3),(n==="stone"?o.clang:o.whiff)();return}Cs(["CHOMP!","GULP!","YOINK!"][s],e,s===1?4.1:3.1,i,2.5),o.chomp(),js(e,.8,i,s===2?16:34,.8),fa(e,1,i,12),s!==1&&ff(e,i,s===2?1.3:2.1);try{navigator.vibrate?.([60,40,90])}catch{}}var GT=n=>{n.big=n.bigTo=1,n.spin=0,n.y=0,n.scared=0,n.p.g.mirror=!0};function mf(n){Bt.remove(n.o),n.extra.forEach(t=>Bt.remove(t)),n.sh&&Bt.remove(n.sh),n.res==="eaten"&&(n.k.show(!1),GT(n.k))}function sy(){tr.forEach(mf),tr=[];for(let n of[da,Kl,df])n.forEach(t=>Bt.remove(t)),n.length=0}var ua=(n,t,e)=>Math.random()<t*e,Ni=(n,t,e)=>!n[t]&&e&&(n[t]=!0),uf=(n,t,e,i)=>Bt.worldToLocal(n.localToWorld(kT.set(t,e,i)));function lm(n,t,e,i){let{fuL:s,fuR:r,flL:o,flR:a,fpL:c,fpR:l,huL:h,huR:u,hlL:f,hlR:d,hpL:g,hpR:y,hips:m,neck:p,head:_}=n.k,M=Math.sin,v=26,E=(I,C,S,b)=>{kt(I,"x",e*(-.12+.78*M(b)),v,i),kt(C,"x",e*.95*Math.max(0,M(b+1.9))**1.4,v,i),kt(S,"x",e*.5*M(b+2.3),v,i)},T=(I,C,S,b)=>{kt(I,"x",e*(.02+.8*M(b)),v,i),kt(C,"x",e*.8*Math.max(0,M(b+2)),v,i),kt(S,"x",e*-.55*Math.max(0,M(b+1.7)),v,i)};E(s,o,c,t),E(r,a,l,t-.65),T(h,f,g,t+2.75),T(u,d,y,t+2.35),kt(m,"x",e*.2*M(t+2.5),v,i),kt(p,"x",e*(-.05+.16*M(t+2.2)),v,i),kt(_,"x",e*-.13*M(t+2.2),v,i),n.b.position.y=e*(.09+.13*M(t-1.1)),n.b.rotation.x=e*.1*M(t+.35)}var HT=[(n,t,e,i,s)=>{let{o:r,k:o}=n,a=r.k,c=n.res==="eaten",l=r.position.x,h=r.position.z;if(e<0){let d=Ke(t/kr),g=n.x-n.x0,y=n.z-n.z0,m=Math.hypot(g,y)||1,p=Math.max(.1,m-1.72),_=d*d*(1.7-.7*d),M=Ke((d-.74)/.26),v=Ke(d/.3);n.in||(n.in=1,r.rotation.y=Math.atan2(g,y)),r.position.set(n.x0+g/m*p*_,-1.7*(1-qn(v))+.42*Math.sin(M*Math.PI),n.z0+y/m*p*_),j1(r,n.x,n.z,10,s),n.ph+=Math.hypot(r.position.x-l,r.position.z-h)*2.7+s*4;let E=Math.sin(v*Math.PI);if(lm(r,n.ph,1-M*.9,s),r.b.rotation.x-=.55*E+.22*Math.sin(M*Math.PI),M>0){for(let T of["fuL","fuR"])kt(a[T],"x",-1.05,22,s);for(let T of["huL","huR"])kt(a[T],"x",.7,22,s)}kt(a.jaw,"x",.12+.62*qn(M),24,s),kt(a.head,"x",-.25*M,20,s),ua(n,s,26)&&v===1&&rn(r.position.x+un(),.06,r.position.z+un(),un()*2,1+Math.random(),un()*2,.13,.5);return}let u=c?2.55:.95;if(e<u){if(lm(r,n.ph,0,s),r.position.y+=(0-r.position.y)*(1-Math.exp(-s*16)),c){let d=qn(Ke(e/.12))*(1-qn(Ke((e-.85)/.15))),g=qn(Ke((e-.92)/.2))*(1-qn(Ke((e-1.34)/.22))),y=Math.sin(e*19)*d,m=e>1.4&&e<2?Math.max(0,Math.sin(e*21))*.26:0,p=qn(Ke((e-2.02)/.12))*(1-qn(Ke((e-2.3)/.15)));if(kt(a.neck,"y",y*.42,40,s),kt(a.head,"y",y*.5,40,s),kt(a.head,"z",y*.25,40,s),kt(a.hips,"y",-y*.14,30,s),kt(a.neck,"x",.3*(1-g)*Ke(1.5-e)-.62*g-.12*p,16,s),kt(a.head,"x",.12-.75*g-.3*p,16,s),kt(a.jaw,"x",e<.92?.34:.3*(1-Ke((e-1.3)/.06))+.35*g*(e<1.3)+m+.55*p,30,s),e<1.36){r.updateMatrixWorld(!0);let _=qn(Ke((e-1.1)/.24)),M=uf(a.head,0,-.06+.16*g,.47-.3*_);o.big=o.bigTo=1-.72*_,o.x=M.x,o.y=M.y-.62*o.big,o.z=M.z,o.yaw=r.rotation.y+1.57+a.neck.rotation.y+a.head.rotation.y,o.spin=1.35*(1-g)+.4*y,o.scared=1,o.pose(i,s),ua(n,s,26*d)&&(js(M.x,M.y,M.z,3,.8),Math.random()<.3&&ff(M.x+un()*2.4,M.z+un()*2.4,.25+Math.random()*.45)),ua(n,s,12*d)&&fa(M.x,M.y,M.z,2)}if(Ni(n,"gone",e>=1.36)){let _=uf(a.head,0,-.05,.4);o.show(!1),Cs("CRUNCH!",_.x,3.4,_.z,2.4),n.snd.chomp(),js(_.x,_.y,_.z,22,.7),fa(_.x,_.y,_.z,10),am(_.x,_.y,_.z,6,.7)}if(Ni(n,"bp",e>2.05)){let _=uf(a.head,0,0,.5);Cs("BURP!",_.x,3.2,_.z,2.1),n.snd.burp()}}else{let d=Math.sin(e*24)*(1-e/u);kt(a.head,"y",d*.5,30,s),kt(a.neck,"x",-.25,10,s),kt(a.jaw,"x",.15,12,s)}n.v=0;return}n.v=Math.min(8.5,n.v+s*13);for(let d of["neck","head","hips"])kt(a[d],"y",0,10,s),kt(a[d],"z",0,10,s);kt(a.jaw,"x",.06,10,s),j1(r,n.x0*1.6,n.z0*1.6,5.5,s);let f=Math.max(0,Math.cos(iy(Math.atan2(n.x0*1.6-r.position.x,n.z0*1.6-r.position.z)-r.rotation.y)));return r.position.x+=Math.sin(r.rotation.y)*n.v*(.25+.75*f)*s,r.position.z+=Math.cos(r.rotation.y)*n.v*(.25+.75*f)*s,n.ph+=n.v*s*2.7,lm(r,n.ph,Math.min(1,n.v/4),s),Math.hypot(r.position.x,r.position.z)>ts(r.position.x,r.position.z)+.5&&(n.vy=(n.vy??2.2)-14*s,r.position.y+=n.vy*s,r.b.rotation.x+=.5,Ni(n,"wet",r.position.y<-.9)&&yi(r.position.x,r.position.z),r.position.y<-2.6)?!0:e>6},(n,t,e,i,s)=>{let{o:r,k:o}=n,a=r.k;if(!n.hs){let[f,d,g,y]=OT();n.hs=new pe;let m=new Et(f,d),p=new Et(g,y);m.position.y=.013,p.scale.y=.8,n.hs.add(m,p),n.hs.visible=!1,Bt.add(n.hs),n.extra.push(n.hs),n.sh=K1()}if(e<0){let f=Ke(t/kr),d=t*4.2,g=2.1*(1-qn(f));if(n.sh.position.x=n.x+Math.cos(d)*g,n.sh.position.z=n.z+Math.sin(d)*g,n.sh.scale.set(1+1.6*f,1,2.4+.9*f),n.sh.rotation.y=-d,r.position.set(n.x,-14,n.z),f>.55&&(j.shake=Math.max(j.shake,.12*(f-.55)),ua(n,s,30))){let y=Math.random()*6.28;rn(n.x+Math.cos(y)*1.1,.05,n.z+Math.sin(y)*1.1,Math.cos(y),1.6,Math.sin(y),.11,.5)}return}Ni(n,"up",!0)&&(n.sh.visible=!1,r.rotation.y=Math.PI/2-j.az+.6,r.b.rotation.x=-Math.PI/2,a.jaw.rotation.x=.75,a.head.rotation.x=-.32);let c=1.2-20*(e-.5)**2,l=-40*(e-.5),h=Ke((e-.2)/.09),u=e>.42&&e<.8?Math.max(0,Math.sin(e*26))*.2:0;if(r.position.set(n.x,c,n.z),r.rotation.y+=s*1.5,r.b.rotation.z=.16*Math.sin(e*3),kt(a.jaw,"x",.78*(1-qn(h))+u,34,s),kt(a.head,"x",-.34*(1-qn(h))-u*.4,34,s),kt(a.tail,"x",Ke(l*.025,-.4,.4),9,s),kt(a.fluke,"x",Ke(l*.04,-.6,.6)+.25*Math.sin(e*13),9,s),kt(a.pecL,"z",.5-l*.02,8,s),kt(a.pecR,"z",-.5+l*.02,8,s),Ni(n,"burst",e>.06)){n.hs.visible=!0,n.hs.position.set(n.x,0,n.z),yi(n.x,n.z);for(let f=0;f<80;f++){let d=Math.random()*6.28,g=1.2+Math.random()*3;rn(n.x+Math.cos(d)*1.15,.1,n.z+Math.sin(d)*1.15,Math.cos(d)*g,3+Math.random()*6,Math.sin(d)*g,.2,1.1)}}if(n.res==="eaten"){if(e<.27){r.updateMatrixWorld(!0);let f=uf(a.head,0,-.1,.75);o.y=Math.max(0,f.y-.25),o.big=o.bigTo=1-.25*Ke(e/.27),o.spin=e*3,o.scared=1,o.pose(i,s)}if(Ni(n,"gone",e>=.27)){o.show(!1);let f=c+2.2;js(n.x,f,n.z,30,.8),fa(n.x,f,n.z,14)}if(e>.3&&e<.8&&ua(n,s,22)&&js(n.x,c+2.1,n.z,3,.7),Ni(n,"cr",e>.55)){Cs("CRUNCH!",n.x,4.2,n.z,2.3),n.snd.chomp();for(let f=0;f<4;f++){let d=Math.random()*6.28;ff(n.x+Math.cos(d)*1.9,n.z+Math.sin(d)*1.9,.4+Math.random()*.6)}}Ni(n,"bp",e>1.9)&&(Cs("BURP!",n.x,2.3,n.z,2.1),n.snd.burp(),am(n.x,.1,n.z,8,.9),fa(n.x,.5,n.z,6))}return Ni(n,"back",e>1)&&yi(n.x,n.z),c<-7&&(r.visible=!1),n.hs.scale.setScalar(Math.max(.01,1-qn(Ke((e-2.4)/.5)))),e>2.95},(n,t,e,i,s)=>{let{o:r,k:o}=n,a=r.k;n.sh||=K1(),r.scale.setScalar(1.12),n.az===void 0&&(n.az=Math.atan2(n.x0,n.z0)+1.1,n.wp=0);let c=-Math.sin(n.az),l=-Math.cos(n.az),h=(y,m,p)=>{kt(a.wiL,"z",y,p,s),kt(a.wiR,"z",-y,p,s),kt(a.woL,"z",m,p,s),kt(a.woR,"z",-m,p,s)},u=(y,m)=>{kt(a.wiL,"y",y,m,s),kt(a.wiR,"y",-y,m,s),kt(a.woL,"y",y*1.4,m,s),kt(a.woR,"y",-y*1.4,m,s)},f=2.12;if(e<0){let y=Ke(t/kr),m=1-y,p=2*y*m,_=m*m;r.position.set(n.x-c*(10*_+2.6*p),f*y*y+9.5*_+2.7*p,n.z-l*(10*_+2.6*p)),r.rotation.y=Math.atan2(c,l);let M=qn(Ke((y-.72)/.28));kt(r.b,"x",.62*(1-y)-.55*M,14,s),kt(r.b,"z",.35*Math.sin(y*3)*m,10,s),h(-.12*(1-M)+.75*M,.1+.25*M,13),u(.55*(1-M),10);for(let v of["legL","legR"])kt(a[v],"x",M?-.75*M:.9,16,s);kt(a.head,"x",-.35*m+.3*M,10,s),kt(a.jaw,"x",.35*M,14,s),kt(a.tail,"x",-.45*M,12,s),n.sh.position.x=r.position.x,n.sh.position.z=r.position.z,n.sh.scale.set(4.2-1.2*y,1,2),n.sh.rotation.y=n.az;return}n.wp+=s*(e<1.6?19:15);let d=4.5*e+1.5*e*e,g=Math.sin(n.wp);r.position.set(n.x+c*d,f+1.5*e+1.6*e*e-.13*g*Ke(e*4),n.z+l*d),e<.1&&(r.position.y-=.1*Math.sin(e*31)),h(.18+.72*g,.5*Math.sin(n.wp-1.05),34),u(.1-.18*Math.cos(n.wp),20),kt(r.b,"x",-.38+.06*g,7,s),kt(r.b,"z",0,6,s),kt(a.tail,"x",.12+.1*g,10,s),kt(a.head,"x",.25,8,s),kt(a.jaw,"x",e<.3||e>1.05&&e<1.4?.4:.05,14,s);for(let y of["legL","legR"])kt(a[y],"x",n.res==="eaten"&&e<1.25?.1:1,12,s);if(n.sh.position.x=r.position.x,n.sh.position.z=r.position.z,n.sh.scale.set(Math.max(.01,3-e),1,Math.max(.01,1.7-e*.5)),n.res==="eaten"){if(Ni(n,"ftt",!0)){let y=UT();y.position.set(n.x,0,n.z),y.rotation.y=o.yaw,Bt.add(y),n.extra.push(y),n.y0=o.yaw}e<1.2?(o.x=r.position.x,o.y=r.position.y-2.1,o.z=r.position.z,o.yaw=n.y0+.5*Math.sin(e*9),o.spin=-.28*Ke(e*3)+.2*Math.sin(e*11),o.scared=1,o.pose(i,s),ua(n,s,30)&&(rn(o.x+un()*.2,o.y+.1,o.z+un()*.2,un()*.5,0,un()*.5,.13,.8,fm,11),Math.random()<.16&&ff(o.x+un()*.4,o.z+un()*.4,.22+Math.random()*.35))):Ni(n,"gone",!0)&&(o.show(!1),Cs("RIP!",o.x,o.y+1.6,o.z,2.4),js(o.x,o.y+.6,o.z,34,.7),fa(o.x,o.y+.7,o.z,20),am(o.x,o.y+.6,o.z,5,.7),n.snd.chomp())}return e>2.6}];function ry(n,t){tr=tr.filter(e=>(e.t+=t,e.hit===null&&(e.k.dead||(e.x=e.k.x,e.z=e.k.z),e.t>kr+1.4)||HT[e.kind](e,e.t,e.hit===null?-1:e.t-e.hit,n,t)?(mf(e),!1):!0)),da.forEach(e=>{e.t>1||(e.t+=t*6,e.scale.setScalar(e.s*Math.min(1,e.t)*(1+.15*Math.sin(Math.min(1,e.t)*Math.PI))))}),Kl=Kl.filter(e=>{if(e.t+=t,e.t>1.05)return Bt.remove(e),!1;let i=Math.min(1,e.t*9);return e.scale.setScalar(Math.max(.01,e.size*(i+.45*Math.sin(i*Math.PI))*Math.min(1,(1.05-e.t)*7))),e.position.y+=t*.35,!0}),df=df.filter(e=>{if(e.t+=t,e.t>2.6)return Bt.remove(e),!1;if(e.v){let[i,,s]=e.v;e.v[1]-=13*t,e.position.x+=i*t,e.position.y+=e.v[1]*t,e.position.z+=s*t,e.rotation.x+=e.r[0]*t,e.rotation.z+=e.r[1]*t,e.position.y<.06&&Math.hypot(e.position.x,e.position.z)<ts(e.position.x,e.position.z)&&(e.position.y=.06,e.v[1]<-2.5?e.v=[i*.5,-e.v[1]*.35,s*.5]:(e.v=null,e.rotation.x=Math.PI/2))}return e.scale.setScalar(Math.min(1,(2.6-e.t)*4)),!0})}var hi=[{id:"heart",n:"hearts",c:"#df2f36"},{id:"diamond",n:"diamonds",c:"#1d6fd6"},{id:"club",n:"clubs",c:"#12894f"},{id:"spade",n:"spades",c:"#1a2530"}],mn=n=>n>=52,ma=n=>(n-52)%3,ci=n=>mn(n)?-1:n/13|0,je=n=>mn(n)?-1:n%13,tc=["A","2","3","4","5","6","7","8","9","10","J","Q","K"],er=0,nr=1,Yn=7,Vr=11,WT=n=>{n=n+1831565813|0;let t=Math.imul(n^n>>>15,1|n);return t=t+Math.imul(t^t>>>7,61|t)^t,[n,((t^t>>>14)>>>0)/4294967296]};function ay(n,t){n=[...n];for(let e=n.length-1;e>0;e--){let i;[t,i]=WT(t);let s=i*(e+1)|0;[n[e],n[s]]=[n[s],n[e]]}return[n,t]}var gf=n=>n<3?7:5;function ly(n,t,e,i=0){let[s,r]=ay(Array.from({length:52+i},(l,h)=>h),e|0),o=Array.from({length:n},()=>s.splice(0,gf(n))),a=s.findIndex(l=>![er,nr,Yn,Vr,-1].includes(je(l))),c=s.splice(a,1)[0];return{d:s,p:[c],h:o,s:ci(c),x:o.map(()=>0),t:t%n,dir:1,pd:0,dr:0,sd:r,ev:{k:"deal"}}}var _m=n=>n.p[n.p.length-1],pa=(n,t)=>n.pd?je(t)===nr:mn(t)||je(t)===Yn||ci(t)===n.s||je(t)===je(_m(n)),xf=(n,t=n.t)=>n.h[t].filter(e=>pa(n,e));function ym(n,t,e){let{d:i,p:s,sd:r}=n;i=[...i];let o=[];for(;o.length<e;){if(!i.length){if(s.length<2)break;[i,r]=ay(s.slice(0,-1),r),s=s.slice(-1)}o.push(i.pop())}return{...n,d:i,p:s,sd:r,h:n.h.map((a,c)=>c===t?[...a,...o]:a),got:o}}var Is=(n,t=1)=>{let e=n.h.length,i=n.t;for(;t>0;)i=(i+n.dir+e)%e,n.x[i]||t--;return i},XT=n=>n.x.filter(t=>!t).length;function yf(n,t){let e=n.t,i=XT(n);if(n.w!==void 0||!t)return null;if(t.c!==void 0){if(!n.h[e].includes(t.c)||!pa(n,t.c))return null;let s=je(t.c),r=mn(t.c)?n.s:s===Yn&&[0,1,2,3].includes(t.s)?t.s:ci(t.c),o={...n,h:n.h.map((c,l)=>l===e?c.filter(h=>h!==t.c):c),p:[...n.p,t.c],s:r,dr:0,ev:{k:"play",o:e,c:t.c,s:r}};if(!o.h[e].length)return{...o,w:e,pd:0};if(mn(t.c)){let c=Is(o);if(i>2){let u={...o,d:[...o.h[c],...o.d],h:o.h.map((f,d)=>d===c?[]:f),x:o.x.map((f,d)=>d===c?1:f)};return u.ev.kill=c,u.t=Is(u),u}let{got:l,...h}=ym(o,c,4);return h.ev={...o.ev,maul:c,n:l.length},h.t=Is(h,2),h}s===nr&&(o.pd=n.pd+2);let a=1;return s===er&&(o.dir=-n.dir,i===2&&(a=2)),s===Vr&&(o.ev.skip=Is(o),a=2),o.t=Is(o,a),o}if(t.d&&(!n.dr||n.pd)){let s=n.pd||1,{got:r,...o}=ym(n,e,s),a=!n.pd&&r.some(c=>pa(n,c));return o.ev={k:"draw",o:e,n:r.length,pen:n.pd?1:0},o.pd=0,o.dr=a?1:0,a||(o.t=Is(n)),o}return t.k&&n.dr?{...n,dr:0,t:Is(n),ev:{k:"keep",o:e}}:t.z?{...n,dr:0,pd:0,t:Is(n),ev:{k:"nap",o:e}}:null}var oy=(n,t)=>{let e=[0,0,0,0];return n.forEach(i=>{i!==t&&je(i)!==Yn&&!mn(i)&&e[ci(i)]++}),e.indexOf(Math.max(...e))};function vm(n){let t=n.h[n.t],e=xf(n);if(!e.length)return n.dr?{k:1}:{d:1};let i=oy(t),s=n.h[Is(n)].length<3,r=a=>mn(a)?s?9:t.length<4?5:.8:je(a)===Yn?t.length<3?4:-5:(ci(a)===i?2:0)+([nr,Vr,er].includes(je(a))?s?6:.5:1),o=[...e].sort((a,c)=>r(c)-r(a)||a-c)[0];return{c:o,s:oy(t,o)}}function cy(n){let t=n.h.length,e={...n,h:[...n.h,[]],x:[...n.x,0]},{got:i,...s}=ym(e,t,gf(t+1));return i.length?{...s,ev:{k:"sit",o:t}}:null}var rr=2.95,_i=.66,gy=["M0 44C-14 28-48 8-48-18C-48-36-35-46-23-46C-12-46-4-40 0-30C4-40 12-46 23-46C35-46 48-36 48-18C48 8 14 28 0 44Z","M0-52C10-32 24-14 39 0C24 14 10 32 0 52C-10 32-24 14-39 0C-24-14-10-32 0-52Z","M0-50C15-50 25-39 25-27C25-20 22-15 18-11C32-15 48-5 48 11C48 26 36 34 25 34C16 34 9 30 5 23C6 36 10 43 17 49H-17C-10 43-6 36-5 23C-9 30-16 34-25 34C-36 34-48 26-48 11C-48-5-32-15-18-11C-22-15-25-20-25-27C-25-39-15-50 0-50Z","M0-50C12-31 47-14 47 11C47 26 36 34 25 34C16 34 9 30 5 23C6 36 10 43 17 49H-17C-10 43-6 36-5 23C-9 30-16 34-25 34C-36 34-47 26-47 11C-47-14-12-31 0-50Z"],wm=(n,t=hi[n].c)=>`<svg viewBox="-54 -56 108 110" fill="${t}"><path d="${gy[n]}"/></svg>`,ga={};for(let[n,t]of[[10,"dance2"],[12,"dance0"],["b0","beast0"],["b1","beast1"],["b2","beast2"]]){let e=new Image;e.src=`tex/${t}.webp?v=24`,ga[n]=e}var xy=Promise.all(Object.values(ga).map(n=>n.decode().catch(()=>{}))),ir=(n,t,e,i,s,r)=>{n.beginPath(),n.roundRect?n.roundRect(t,e,i,s,r):n.rect(t,e,i,s)},bm=(n,t,e,i,s,r=hi[t].c)=>{n.save(),n.translate(e,i),n.scale(s,s),n.fillStyle=r,n.fill(new Path2D(gy[t])),n.restore()};function Tm(n,t){let e=document.createElement("canvas"),i=Math.round(t*1.4);e.width=t,e.height=i;let s=e.getContext("2d"),r=t/200,o=ci(n),a=je(n),c=hi[o]?.c;if(s.scale(r,r),mn(n)){let u=ma(n),f=s.createRadialGradient(100,130,10,100,130,190);f.addColorStop(0,"#ff6a3d"),f.addColorStop(.55,"#cf1b20"),f.addColorStop(1,"#6d0710"),ir(s,0,0,200,280,22),s.fillStyle=f,s.fill(),s.save(),s.clip(),s.fillStyle="rgba(255,205,60,.28)";for(let y=0;y<14;y++){let m=y/14*6.2832;s.beginPath(),s.moveTo(100,130),s.lineTo(100+Math.cos(m)*300,130+Math.sin(m)*300),s.lineTo(100+Math.cos(m+.2)*300,130+Math.sin(m+.2)*300),s.fill()}let d=ga["b"+u];d?.naturalWidth&&s.drawImage(d,2,32,196,196),s.restore(),s.lineWidth=6,s.strokeStyle="#fffdf7",ir(s,6,6,188,268,17),s.stroke(),s.textAlign="center",s.textBaseline="middle",s.lineJoin="round",s.font="400 34px Bagel, Archivo, sans-serif",s.lineWidth=10,s.strokeStyle="#3d0308",s.strokeText("ATTACK!",100,244),s.fillStyle="#fff",s.fillText("ATTACK!",100,244),s.font="400 24px Bagel, Archivo, sans-serif",s.textAlign="left",s.lineWidth=7;let g=["Bear","Orca","Skua"][u];return s.strokeText(g,18,28),s.fillText(g,18,28),e}ir(s,0,0,200,280,22),s.fillStyle="#fffdf7",s.fill(),s.lineWidth=3,s.strokeStyle="#c9d6dc",ir(s,1.5,1.5,197,277,21),s.stroke(),s.textAlign="center",s.textBaseline="middle";let l=(u,f,d,g,y=c,m="Bagel")=>{s.fillStyle=y,s.font=`400 ${g}px ${m}, Archivo, sans-serif`,s.fillText(u,f,d)},h=u=>{s.fillStyle=c,ir(s,38,226,124,36,18),s.fill(),s.fillStyle="#fff",s.font="750 24px Archivo, sans-serif",s.fillText(u,100,245)};if(l(tc[a],a===9?42:36,42,a===9?56:62),bm(s,o,36,94,.4),s.save(),s.translate(100,146),s.lineCap="round",s.lineJoin="round",a===Yn){for(let u=0;u<4;u++){let f=[Math.PI,1.5*Math.PI,.5*Math.PI,0][u];s.fillStyle=hi[u].c,s.beginPath(),s.moveTo(8,0),s.arc(8,0,66,f,f+Math.PI/2),s.fill()}s.fillStyle="#fffdf7",s.beginPath(),s.arc(8,0,37,0,7),s.fill(),s.restore(),l("8",108,148,66,"#1a2530"),h("Any suit")}else if(a===nr){s.fillStyle=c;for(let[u,f,d]of[[-22,4,-.2],[26,-2,.16]])s.save(),s.translate(u+8,f),s.rotate(d),ir(s,-36,-52,72,102,10),s.fillStyle=d<0?"#dfe8ec":"#fffdf7",s.fill(),s.lineWidth=7,s.strokeStyle=c,s.stroke(),s.restore();s.restore(),l("+2",136,145,50),h("Draw two")}else if(a===Vr)s.lineWidth=17,s.strokeStyle=c,s.beginPath(),s.arc(8,0,50,0,7),s.stroke(),s.beginPath(),s.moveTo(-26,34),s.lineTo(42,-34),s.stroke(),s.restore(),h("Skip");else if(a===er){s.lineWidth=16,s.strokeStyle=s.fillStyle=c;for(let u of[0,Math.PI])s.save(),s.translate(8,0),s.rotate(u),s.beginPath(),s.arc(0,0,44,-.35,Math.PI*.72),s.stroke(),s.beginPath(),s.moveTo(20,-26),s.lineTo(67,-20),s.lineTo(39,-56),s.fill(),s.restore();s.restore(),h("Reverse")}else ga[a]&&ga[a].naturalWidth?(s.restore(),s.drawImage(ga[a],34,98,160,160),a===12&&(s.save(),s.translate(110,105),s.rotate(-.03),s.fillStyle="#f5bd1f",s.strokeStyle="#a87606",s.lineWidth=3,s.beginPath(),s.moveTo(-27,14),s.lineTo(-31,-20),s.lineTo(-13,-4),s.lineTo(0,-27),s.lineTo(13,-4),s.lineTo(31,-20),s.lineTo(27,14),s.closePath(),s.fill(),s.stroke(),s.restore())):(s.restore(),bm(s,o,112,172,1.32));return e}function qT(n){let t=document.createElement("canvas"),e=Math.round(n*1.4);t.width=n,t.height=e;let i=t.getContext("2d"),s=n/200;i.scale(s,s),ir(i,0,0,200,280,22),i.fillStyle="#fffdf7",i.fill(),ir(i,11,11,178,258,14),i.fillStyle="#d8321e",i.fill(),i.save(),i.clip(),i.strokeStyle="rgba(255,255,255,.2)",i.lineWidth=9;for(let r=-300;r<300;r+=34){i.beginPath();for(let o=0;o<=10;o++)i.lineTo(o*20,r+o*20+(o%2?13:-13));i.stroke()}i.restore(),i.fillStyle="#fffdf7",i.beginPath(),i.ellipse(100,140,56,66,0,0,7),i.fill(),i.fillStyle="#16202a",i.beginPath(),i.ellipse(100,146,34,46,0,0,7),i.fill(),i.fillStyle="#fffdf7",i.beginPath(),i.ellipse(100,158,23,31,0,0,7),i.fill(),i.fillStyle="#fffdf7";for(let r of[-1,1])i.beginPath(),i.arc(100+r*11,118,7,0,7),i.fill();i.fillStyle="#16202a";for(let r of[-1,1])i.beginPath(),i.arc(100+r*10,119,3.4,0,7),i.fill();return i.fillStyle="#f39a2b",i.beginPath(),i.moveTo(92,126),i.lineTo(108,126),i.lineTo(100,137),i.fill(),t}var Em=n=>{let t=new Dn(n);return t.colorSpace=Ge,t.anisotropy=4,t},YT=n=>new Yt({map:n,roughness:.55,alphaTest:.5,side:be}),$t=null,ZT={},Am=n=>ZT[n]||=new fe({map:Em(Tm(n,224)),alphaTest:.5,side:be,toneMapped:!1,color:"#f2f5f6"});function Mf(){if($t)return $t;let n=new pe,t=new ge(1.78,1.5,_i,26,3),e=t.attributes.position;for(let _=0;_<e.count;_++){let M=e.getX(_),v=e.getY(_),E=e.getZ(_),T=Math.atan2(E,M),I=v>.3?1:1+.045*Math.sin(T*7+v*9)+.03*Math.sin(T*13);e.setX(_,M*I),e.setZ(_,E*I)}t.computeVertexNormals();let i=new Yt({color:"#9fd6e6",roughness:.2,emissive:"#0d5468",emissiveIntensity:.3,flatShading:!0}),s=new Yt({color:"#8cc3d6",roughness:.7}),r=new fe({color:"#fff",toneMapped:!1}),o=new fe({color:"#ffffff",transparent:!0,opacity:.75,depthWrite:!1,side:be,toneMapped:!1}),a=new Et(t,i),c=new Et(new ge(1.7,1.74,.05,60),s),l=new Et(new Le(1.7,.055,10,72).rotateX(Math.PI/2),r);a.position.y=_i/2,c.position.y=_i,l.position.y=_i+.02,a.castShadow=c.receiveShadow=!0;let h=new pe;for(let _=0;_<6;_++){let M=_/6*Math.PI*2,v=new Vn;v.moveTo(-.1,-.085),v.lineTo(.09,0),v.lineTo(-.1,.085),v.lineTo(-.045,0);let E=new Et(new gs(v).rotateX(-Math.PI/2),o);E.position.set(Math.cos(M)*1.52,0,Math.sin(M)*1.52),E.rotation.y=-M-Math.PI/2,h.add(E)}h.position.y=_i+.034;let u=YT(Em(qT(192))),f=new Yt({color:"#e9eef0",roughness:.8}),d=new Un(1.12,1.568).rotateX(-Math.PI/2),g=new Et(new Ln(1.06,1,1.5),f),y=new Et(d,u);g.castShadow=!0;let m=new Hi(new Un(.4,.56),u,220);m.count=0,m.frustumCulled=!1,m.castShadow=!0,n.add(a,c,l,h,g,y,m);let p=new Et(new ps(.34,40).rotateX(-Math.PI/2),new fe({transparent:!0,toneMapped:!1}));return p.visible=!1,n.add(p),n.visible=!1,Bt.add(n),$t={g:n,rim:l,glow:r,way:h,stack:g,lid:y,flat:d,fans:m,backM:u,token:p,tokens:[],pile:[],paper:f,ice:i,felt:s,arrowM:o}}var hy=n=>$t.tokens[n]||=(()=>{let t=document.createElement("canvas");t.width=t.height=160;let e=t.getContext("2d");return e.fillStyle="#fff",e.beginPath(),e.arc(80,80,78,0,7),e.fill(),e.fillStyle=hi[n].c,e.beginPath(),e.arc(80,80,70,0,7),e.fill(),bm(e,n,80,82,.82,"#fff"),Em(t)})(),yy=()=>{let n=Mf();return[n.ice,n.felt,n.backM,Am(8),n.paper,n.glow,n.arrowM,n.token.material]},Zn=null,Sm=-1,Cm=[],sr=[];var _f=1;var $T=n=>[Math.sin(j.az)*n,-Math.cos(j.az)*n],vf=n=>(n*37%17-8)*.025,uy=n=>n==="deck"?[...xa(-.62),_i+.05+$t.stack.scale.y]:n==="pile"?[...xa(.62),_i+.09]:null,xa=n=>$T(n);function Rm(n){Mf(),$t.g.visible=n,n||(Zn=null,sr.forEach(t=>$t.g.remove(t.m)),sr=[],$t.pile.forEach(t=>$t.g.remove(t)),$t.pile=[])}function _y(n,t,e){Mf(),Zn=n,Sm=t,Cm=e,vy()}var JT=n=>sr.some(t=>t.c===n&&t.to==="pile");function vy(){let n=Zn.p.slice(-5).filter(i=>!JT(i));$t.pile.forEach(i=>$t.g.remove(i));let[t,e]=xa(.62);$t.pile=n.map((i,s)=>{let r=new Et($t.flat,Am(i));return r.receiveShadow=!0,r.position.set(t+vf(i*3)*.35,_i+.036+s*.008,e+vf(i*5)*.35),r.rotation.y=Math.PI/2-j.az+vf(i),$t.g.add(r),r})}var fy=n=>{let t=Cm[n];if(!t)return[0,0,1];let e=Math.hypot(t.x,t.z)||1,i=e-.55;return[t.x/e*i,t.z/e*i,.82]};function bf(n,t,e,i=0,s){Mf();let r=new pe,o=new Et($t.flat,$t.backM),a=new Et($t.flat,e>=0?Am(e):$t.backM);o.rotation.x=Math.PI,o.position.y=-.004,o.castShadow=!0,r.add(a,o),r.visible=!1,$t.g.add(r),sr.push({m:r,from:n,to:t,c:e,t:-i,done:s})}var QT=new se,dy=new Ci,py=new ri,my=new D,KT=new D(1,1,1);function My(n,t,e){if(!$t?.g.visible||!Zn)return;let[i,s]=xa(-.62),r=Math.max(.012,Zn.d.length*.0062),o=Math.PI/2-j.az;$t.stack.scale.y+=(r-$t.stack.scale.y)*Math.min(1,t*8),$t.stack.position.set(i,_i+.028+$t.stack.scale.y/2,s),$t.stack.rotation.y=$t.lid.rotation.y=o,$t.lid.position.set(i,_i+.032+$t.stack.scale.y+(e&&n%1<.5?.015:0),s),$t.stack.visible=$t.lid.visible=Zn.d.length>0,_f+=(Zn.dir-_f)*Math.min(1,t*5),$t.way.rotation.y-=t*.55*_f,$t.way.scale.set(1,1,1),$t.way.children.forEach(l=>l.scale.x=_f<0?-1:1),$t.glow.color.lerp(jT.set(Zn.s===3?"#3a4c5c":hi[Zn.s].c),Math.min(1,t*7));let a=je(Zn.p[Zn.p.length-1])===Yn&&!sr.some(l=>l.to==="pile");if($t.token.visible=a,a){$t.token.material.map!==hy(Zn.s)&&($t.token.material.map=hy(Zn.s),$t.token.material.needsUpdate=!0);let[l,h]=xa(.62),u=1.05+.06*Math.sin(n*4);$t.token.position.set(l,_i+.12,h),$t.token.rotation.y=o,$t.token.scale.setScalar(u)}let c=0;Zn.h.forEach((l,h)=>{let u=Cm[h];if(h===Sm||!u||u.dead||u.hidden)return;let f=sr.filter(E=>E.to===h).length,d=Math.min(24,Math.max(0,l.length-f)),g=Math.hypot(u.x,u.z)||1,y=u.x/g,m=u.z/g,p=Math.cos(j.az),_=Math.sin(j.az),M=Math.atan2(p*.8-y*.5,_*.8-m*.5),v=Math.min(.17,1.25/Math.max(1,d));for(let E=0;E<d&&c<220;E++){let T=(E-(d-1)/2)*v,I=Math.sin(T)*.62,C=g-.52-E*.004;my.set(y*C+Math.cos(M)*I,.3+.62*Math.cos(T)+u.y+.012*Math.sin(n*2+h),m*C-Math.sin(M)*I),py.set(-.3,M,-T,"YXZ"),dy.setFromEuler(py),$t.fans.setMatrixAt(c++,QT.compose(my,dy,KT))}}),$t.fans.count=c,$t.fans.instanceMatrix.needsUpdate=!0,sr=sr.filter(l=>{if(l.t+=t,l.t<0)return!0;let h=typeof l.from=="number"?fy(l.from):uy(l.from),u=typeof l.to=="number"?fy(l.to):uy(l.to),f=Math.min(1,l.t/.42),d=f*f*(3-2*f);l.m.visible=!0,l.go||(l.go=!0,l.start?.()),l.m.position.set(h[0]+(u[0]-h[0])*d,h[2]+(u[2]-h[2])*d+Math.sin(f*Math.PI)*.95,h[1]+(u[1]-h[1])*d);let g=l.to==="pile"?.5+.5*d:1-.5*d;if(l.m.scale.setScalar(g),l.m.rotation.set(0,o+(l.to==="pile"?vf(l.c)+(1-d)*5:d*4),l.c>=0&&l.from!=="deck"&&l.from!==Sm?Math.PI*(1-d):(l.c>=0,0)),f<1)return!0;if($t.g.remove(l.m),l.over=!0,l.to==="pile")for(let y=0;y<10;y++){let m=Math.random()*6.28;rn(u[0]+Math.cos(m)*.5,_i+.1,u[1]+Math.sin(m)*.5,Math.cos(m)*1.6,.5,Math.sin(m)*1.6,.08,.35)}return Mm.push(l),!1}),Mm.length&&(vy(),Mm.splice(0).forEach(l=>l.done?.()))}var Mm=[],jT=new mt;var by=(n,t)=>{let[e,i]=xa(-.62);return Math.hypot(e-n,i-t)<1};var Hr=n=>((n+Math.PI)%(2*Math.PI)+2*Math.PI)%(2*Math.PI)-Math.PI,tE=(n,t,e)=>n+(t-n)*e,Ey=n=>Math.min(1,Math.max(0,n)),$n=(n,t,e)=>(e=Ey((e-n)/(t-n)),e*e*(3-2*e));function _a(n,t){let e=0;for(;e<n.length-2&&t>n[e+1][0];)e++;let i=_=>n[Math.min(n.length-1,Math.max(0,_))],[s,r]=i(e),[o,a]=i(e+1),[c,l]=i(e-1),[h,u]=i(e+2),f=o-s,d=Ey((t-s)/f),g=e?(a-l)/(o-c)*f:a-r,y=e<n.length-2?(u-r)/(h-s)*f:a-r,m=d*d,p=m*d;return r*(2*p-3*m+1)+g*(p-2*m+d)+a*(3*m-2*p)+y*(p-m)}var Um=[[0,.015],[.02,.17],[.07,.285],[.16,.356],[.28,.392],[.42,.388],[.54,.354],[.64,.3],[.71,.232],[.765,.19],[.81,.182],[.86,.194],[.905,.19],[.945,.158],[.975,.105],[1,.004]],Nm=[[0,-.05],[.12,0],[.3,.05],[.45,.065],[.6,.035],[.72,-.004],[.8,0],[.88,.03],[1,.03]],va=1.42,Gr=.735;function Sf(n,t,e,i){let s=[],r=[],o=[];for(let l=0;l<=e;l++)for(let h=0;h<=i;h++){let u=tE(n,t,l/e),f=h/i*2*Math.PI-Math.PI,d=Math.cos(f),g=Math.sin(f),y=Math.max(.002,_a(Um,u)),m=1+.1*$n(.03,.22,u)*(1-$n(.45,.68,u))*Math.max(0,d),p=1-.07*$n(.1,.4,u)*(1-$n(.6,.75,u))*Math.max(0,-d),_=u>.8?1.07:1,M=1+.025*$n(.35,.55,u)*(1-$n(.6,.7,u))*Math.pow(Math.max(0,d),8);s.push(g*y*(u>.78?.92:1.02),u*va,_a(Nm,u)+d*y*m*p*_*M*.97),r.push(h/i,u)}for(let l=0;l<e;l++)for(let h=0;h<i;h++){let u=l*(i+1)+h,f=u+i+1;o.push(u,u+1,f,f,u+1,f+1)}let a=new me;a.setAttribute("position",new Gt(s,3)),a.setAttribute("uv",new Gt(r,2)),a.setIndex(o),a.computeVertexNormals();let c=a.attributes.normal;for(let l=0;l<=e;l++){let h=l*(i+1),u=h+i,f=c.getX(h)+c.getX(u),d=c.getY(h)+c.getY(u),g=c.getZ(h)+c.getZ(u),y=Math.hypot(f,d,g)||1;c.setXYZ(h,f/y,d/y,g/y),c.setXYZ(u,f/y,d/y,g/y)}return a}function Jn(n,t){let e=n.attributes.position,i=new Float32Array(e.count*3),s=new mt;for(let r=0;r<e.count;r++)t(s,e.getX(r),e.getY(r),e.getZ(r)),s.toArray(i,r*3);return n.setAttribute("color",new _e(i,3)),n}var Fm=new mt("#141920"),eE=new mt("#2b353f"),nE=new mt("#e9ebe8");function Sy(n,t=18,e=24){let i=new le(1,t,e),s=i.attributes.position,r=i.attributes.uv,o=[];for(let c=0;c<s.count;c++){let l=s.getX(c),h=s.getY(c),u=s.getZ(c),f=(1-h)/2,d=.118*(1-.28*f)*Math.pow(Math.max(0,1-Math.pow(Math.abs(2*f-1),5)),.5)/Math.max(.05,Math.sqrt(1-h*h));o.push(n*l),s.setXYZ(c,l*.03*(1+.5*u)*(1-.45*f)+n*.05*Math.sin(f*2.7),-f*.7+.06,u*d-.13*f*f+.02*Math.sin(f*5)),r.setXY(c,r.getX(c)*.3,r.getY(c)*.5)}i.computeVertexNormals();let a=0;return Jn(i,(c,l,h,u)=>{let f=o[a++];c.copy(f>-.12?Fm:nE),f<=-.12?c.lerp(Fm,$n(.52,.66,-h)*.8+$n(.055,.1,Math.abs(u+.13*h*h))*.6):c.lerp(eE,$n(.02,.1,u))})}function iE(){let n=new mt("#120d0c"),t=[],e=(i,s,r,o,a,c)=>{let l=new mt(a),h=new le(1,20,16),u=h.attributes.position;for(let f=0;f<u.count;f++){let d=Math.max(0,u.getZ(f)),g=1-.62*d*d;u.setXYZ(f,u.getX(f)*i*g,u.getY(f)*i*c*g-r*d*d*d,u.getZ(f)*s)}return h.translate(0,o,.185),h.computeVertexNormals(),Jn(h,(f,d,g,y)=>f.copy(l).lerp(n,$n(.25,.8,(y-.185)/s)))};return t.push(e(.038,.165,.028,1.186,"#6e3324",.9)),t.push(e(.031,.135,.004,1.16,"#87452f",.62)),t}var sE=1.232,Im=.74;function Pm(n,t=1){let e=[];for(let i of[-1,1]){let s=c=>{c.rotateY(i*Im),c.translate(i*Math.sin(Im)*.186,0,.03+Math.cos(Im)*.186),e.push(c)};if(n==="happy"){let c=new Le(.038,.0085,8,20,Math.PI);c.scale(1,.8,1),c.translate(0,-.012,.006),s(Jn(c,l=>l.set("#eef2f4")));continue}let r=new Le(.0375,.0105,10*t|0,30*t|0);r.scale(.96,1.04,.8),r.translate(0,0,.001),s(Jn(r,c=>c.set("#f3f5f4")));let o=new le(.0345,24*t|0,18*t|0);o.scale(1,1.04,.62),s(Jn(o,(c,l,h)=>{let u=Math.hypot(l,h);c.set("#4b2a18").lerp(new mt("#050405"),1-$n(.0165,.0195,u)).lerp(new mt("#0a0708"),$n(.026,.031,u))}));let a=new le(.0068,10,8);a.scale(1,1,.5),a.translate(-.0095,.0125,.0185),s(Jn(a,c=>c.set("#ffffff")))}return gi(e)}function rE(){let n=gi(iE());return n.translate(0,-Gr*va,0),n}function oE(n,t){if(!n||n==="none")return null;let e=[],i=(y,m,p=0,_=0,M=.03)=>{y.translate(p,_,M),e.push(Jn(y,typeof m=="function"?m:v=>v.set(m)))},s=new mt(Mn[t]),r=new mt("#f4f1ea"),o=(y,m)=>s.clone().lerp(new mt(y),m),a=o("#05070c",.45),c=o("#07080c",.82),l=o("#ffffff",.35),h="#c9952e",u=(y,m,p)=>{let _=new le(y,32,18,0,Math.PI*2,0,Math.PI/2);return _.scale(1,m,1),_.translate(0,p,0),_},f=(y,m)=>new Le(y,m,12,40).rotateX(Math.PI/2),d=y=>{let m=new le(y,22,16),p=m.attributes.position;for(let _=0;_<p.count;_++){let M=p.getX(_)/y,v=p.getY(_)/y,E=p.getZ(_)/y,T=1+.13*Math.sin(M*11+1)*Math.sin(v*12)*Math.sin(E*10+2)+.07*Math.sin(M*23+E*19);p.setXYZ(_,M*y*T,v*y*T,E*y*T)}return m.computeVertexNormals(),m};if(n==="beanie"&&(i(u(.196,.98,.235),(y,m,p)=>y.copy(Math.sin(p*62)>.55?r:s)),i(f(.19,.031).scale(1,1.45,1),a,0,.24),i(d(.052),r,0,.458)),n==="santa"){let y=new Wn(.185,.36,30,14),m=y.attributes.position;for(let p=0;p<m.count;p++){let _=(m.getY(p)+.18)/.36,M=1+.05*Math.sin(_*16)*(1-_);m.setX(p,m.getX(p)*M+.2*_*_),m.setZ(p,m.getZ(p)*M),m.setY(p,m.getY(p)-.1*_*_*_)}y.computeVertexNormals(),i(y,s,0,.43),i(f(.186,.042),r,0,.255),i(d(.052),r,.205,.515)}if(n==="bow"){for(let y of[-1,1]){let m=new le(.085,20,14),p=m.attributes.position;for(let _=0;_<p.count;_++){let M=Math.abs(p.getX(_))/.085,v=y*p.getX(_)<0?1-.55*M:1;p.setY(_,p.getY(_)*.8*v),p.setZ(_,p.getZ(_)*.42*v)}m.computeVertexNormals(),m.rotateZ(y*.32),i(m,(_,M,v)=>_.copy(s).lerp(a,.5*Math.max(0,Math.sin(v*160))**6),y*.083,.378,.07)}i(new le(.031,14,12),a,0,.372,.092)}if(n==="party"&&(i(new Wn(.115,.33,30,24),(y,m,p)=>y.copy(Math.sin(p*52)>.1?s:r),0,.485),i(d(.04),r,0,.652)),n==="prop"&&(i(u(.194,.8,.245),(y,m,p,_)=>y.copy(Math.floor((Math.atan2(_-.03,m)/Math.PI+1)*3+.001)%2?s:r)),i(new ge(.19,.2,.018,28,1).scale(1,1,.8),a,0,.25,.14),i(new ge(.009,.009,.07,8),"#8a8f96",0,.43)),n==="phones"){i(new Le(.205,.018,10,34,Math.PI),"#202329",0,.19);for(let y of[-1,1]){let m=new ge(.07,.064,.05,26);m.rotateZ(Math.PI/2*-y),i(m,s,y*.205,.19);let p=new Le(.052,.017,10,26).rotateY(Math.PI/2);i(p,"#17191e",y*.185,.19)}}if(n==="top"&&(i(new ge(.225,.225,.016,40),c,0,.3),i(new Le(.225,.009,8,44).rotateX(Math.PI/2),c,0,.3),i(new ge(.152,.134,.25,40),c,0,.43),i(new ge(.1405,.1375,.055,40),s,0,.34)),n==="viking"){i(u(.198,.85,.24),o("#8f979f",.35)),i(f(.195,.021),h,0,.245);let y=new Le(.2,.013,8,30,Math.PI).scale(1,.86,1).rotateY(Math.PI/2);i(y,h,0,.24);for(let m of[-1,1]){let p=new Wn(.045,.22,16,10),_=p.attributes.position;for(let M=0;M<_.count;M++){let v=(_.getY(M)+.11)/.22;_.setX(M,_.getX(M)+m*-.09*v*v)}p.computeVertexNormals(),p.rotateZ(-m*.85),i(p,"#e6d8b8",m*.24,.345)}}if(n==="crown"){i(new ge(.155,.145,.07,36,1),h,0,.345),i(u(.142,.55,.355),s);for(let y=0;y<6;y++){let m=y/6*6.283;i(new Wn(.042,.11,10),h,Math.cos(m)*.137,.42,.03+Math.sin(m)*.137),i(new le(.019,12,10),l,Math.cos(m)*.137,.482,.03+Math.sin(m)*.137)}}if(n==="chef"){i(new ge(.185,.19,.15,36),(y,m,p)=>y.copy(p<.285?s:r),0,.3);for(let y=0;y<7;y++){let m=y/7*6.283;i(new le(.105,18,14),r,Math.cos(m)*.125,.44+.015*Math.sin(y*2),.03+Math.sin(m)*.125)}i(new le(.15,20,16),r,0,.48)}if(n==="cowboy"){let y=new ge(.33,.33,.016,44,1),m=y.attributes.position;for(let v=0;v<m.count;v++){let E=m.getX(v)/.33;m.setY(v,m.getY(v)+.13*E*E*E*E+.03*Math.abs(E)),m.setX(v,m.getX(v)*.92)}y.computeVertexNormals();let p=o("#6b4323",.62);i(y,p,0,.27);let _=new ge(.13,.175,.2,36,6),M=_.attributes.position;for(let v=0;v<M.count;v++){let E=(M.getY(v)+.1)/.2;M.setY(v,M.getY(v)-.05*E*Math.exp(-((M.getX(v)/.05)**2))),M.setX(v,M.getX(v)*(1-.12*E))}_.computeVertexNormals(),i(_,p,0,.37),i(new ge(.168,.176,.04,36,1,!0),s,0,.3),i(new le(.022,12,8),h,0,.305,.205)}if(n==="pirate"){let y=new ge(.3,.3,.018,48,1),m=y.attributes.position;for(let p=0;p<m.count;p++){let _=Math.atan2(m.getZ(p),m.getX(p)),M=Math.hypot(m.getX(p),m.getZ(p))/.3;m.setY(p,m.getY(p)+M*M*(.075+.085*Math.cos(3*_-Math.PI/2+Math.PI)))}y.computeVertexNormals(),i(y,(p,_,M,v)=>p.copy(Math.hypot(_,v-.03)>.275?s:c),0,.27),i(u(.18,.85,.27),c),i(new le(.045,16,12).scale(1,.95,.4),r,0,.345,.2);for(let p of[-1,1])i(new le(.0115,8,8),"#0a0a0c",p*.017,.35,.219),i(new ge(.009,.009,.13,6).rotateZ(p*.95),r,0,.305,.205)}if(n==="wizard"){let y=new Wn(.17,.5,34,18),m=y.attributes.position;for(let _=0;_<m.count;_++){let M=(m.getY(_)+.25)/.5;m.setX(_,m.getX(_)*(1+.05*Math.sin(M*24))-.13*M*M*M),m.setZ(_,m.getZ(_)*(1+.05*Math.sin(M*24))-.05*M*M)}y.computeVertexNormals();let p=o("#0b0a26",.5);i(y,p,0,.5),i(new ge(.3,.31,.016,44),p,0,.262),i(new ge(.163,.172,.045,34,1,!0),h,0,.292);for(let _=0;_<9;_++){let M=_*2.4,v=.36+_*.032,E=.172*(1-(v-.25)/.5)+.006;i(new Sl(.017),"#ffe27a",Math.cos(M)*E-.13*((v-.25)/.5)**3,v,.03+Math.sin(M)*E)}}if(n==="shark"){let y=o("#5d7384",.55),m=new le(.235,36,24,0,Math.PI*2,0,Math.PI*.56),p=m.attributes.position;for(let M=0;M<p.count;M++){let v=p.getZ(M)/.235;p.setZ(M,p.getZ(M)*(v>0?1.28:1.1)),p.setY(M,p.getY(M)*(.98-.2*Math.max(0,v)))}m.computeVertexNormals(),i(m,y,0,.235);let _=new Wn(.085,.2,4).scale(.25,1,1);_.rotateX(-.45),i(_,y,0,.52,-.05);for(let M of[-1,1])i(new le(.03,14,10),r,M*.165,.345,.15),i(new le(.016,10,8),"#0a0a0c",M*.181,.35,.17);for(let M=0;M<15;M++){let v=-.35+M/14*3.84;i(new Wn(.021,.062,6).rotateX(Math.PI),"#ffffff",Math.cos(v)*.218,.178,.03+Math.sin(v)*(Math.sin(v)>0?.285:.24))}}n==="halo"&&(i(new Le(.17,.024,14,48).rotateX(Math.PI/2).rotateZ(.1),"#ffd96b",0,.56),i(new Le(.17,.012,8,48).rotateX(Math.PI/2).rotateZ(.1),l,0,.572));let g=Ay(e);return n!=="phones"&&(g.translate(0,-.24,0),g.rotateX(-.13),g.translate(0,.24+({beanie:.052,santa:.052,prop:.05,viking:.045,crown:-.012,bow:-.01,chef:.02,cowboy:.035,pirate:.035,wizard:.035,shark:.01}[n]||0),-.008)),g}var Ay=n=>gi(n.some(t=>!t.index)?n.map(t=>t.index?t.toNonIndexed():t):n);function aE(n,t){if(!n||n==="none")return null;let e=[],i=(l,h,u=0,f=0,d=0)=>{l.translate(u,f,d),e.push(Jn(l,typeof h=="function"?h:g=>g.set(h)))},s=new mt(Mn[t]),r=new mt("#f6f4ee"),o=(l,h)=>s.clone().lerp(new mt(l),h),a=o("#05070c",.5),c=(l,h,u,...f)=>new ge(l,h,u,26,...f);if(n==="shades"){for(let h of[-1,1]){let u=new Le(.06,.0125,10,30),f=new le(.06,22,14).scale(1,1,.3);for(let g of[u,f])g.scale(1.12,.95,1),g.rotateY(h*.68),g.translate(h*.127,.19,.188);i(u,s),i(f,"#07080b");let d=new Ln(.012,.016,.2);d.rotateY(h*.12),i(d,s,h*.2,.2,.06)}let l=new Le(.062,.011,8,16,Math.PI);i(l,s,0,.185,.232)}if(n==="pack"){let l=new bs(.4,.46,.22,4,.08);i(l,s,0,.62,-.43),i(new bs(.3,.2,.1,3,.04),a,0,.52,-.56),i(new bs(.42,.13,.24,3,.06),o("#fff",.25),0,.82,-.43),i(new le(.022,10,8),"#d9b24a",0,.56,-.615);for(let h of[-1,1]){let u=new Le(.24,.024,8,26,Math.PI*1.1);u.rotateY(Math.PI/2),u.rotateX(-.1),i(u,a,h*.2,.73,-.14)}}if(n==="cape"){let u=new Un(1,1,26,16),f=u.attributes.position;for(let d=0;d<f.count;d++){let g=f.getX(d)*2,y=.5-f.getY(d),m=.97-y*.88,p=g*(1.12+.25*y),_=.235+.3*Math.pow(y,.55)+.035*Math.sin(g*13)*y;f.setXYZ(d,Math.sin(p)*_,m,-Math.cos(p)*_*1.02-.01)}u.computeVertexNormals(),i(u,(d,g,y)=>d.copy(s).lerp(r,y<.14?.8:0)),i(new Le(.235,.03,8,34).rotateX(Math.PI/2),o("#fff",.3),0,.965)}if(n==="shell"){let l=new le(.42,84,60),h=l.attributes.position;for(let u=0;u<h.count;u++){let f=h.getZ(u);h.setXYZ(u,h.getX(u)*.93,h.getY(u)*1.02,f>0?f*.1:f*.72)}l.computeVertexNormals(),i(l,(u,f,d,g)=>{let y=Math.atan2(d-.56,f),m=Math.hypot(f,d-.56),p=m<.17?Math.abs(m-.16)<.012:Math.abs(Math.sin(y*3))<.07||Math.abs(m-.33)<.014;u.copy(p?a:s).lerp(r,p?0:.12*(m<.16?1:0))},0,.56,-.24),i(new Le(.4,.04,12,46).scale(.95,1.03,1),"#e9dcae",0,.56,-.225)}if(n==="jet"){for(let l of[-1,1])i(c(.1,.1,.4),s,l*.125,.62,-.44),i(new le(.1,22,12,0,6.2832,0,1.5708).scale(1,1.25,1),r,l*.125,.82,-.44),i(c(.06,.1,.09),"#4b5058",l*.125,.375,-.44),i(c(.103,.103,.035),r,l*.125,.52,-.44);i(new bs(.14,.26,.12,3,.03),"#3a3f47",0,.62,-.42),i(new le(.03,12,10),"#ffd23f",0,.68,-.485)}if(n==="wings")for(let l of[-1,1])for(let h=0;h<2;h++)for(let u=0;u<7;u++){let f=(h?.34:.56)*(1-u*.075),d=new le(1,12,10).scale(.055,f/2,.016);d.translate(0,-f/2,0),d.rotateZ(l*(2.15-u*.235)),i(d,(g,y,m)=>g.copy(r).lerp(s,h?.55:.12),l*(.09+u*.012),.86-u*.012,-.37-h*.022)}return Ay(e)}var lE=n=>{let t=new le(1,14,8);return t.scale(.17,.008,.03),Jn(t,e=>e.set(Mn[n]).lerp(new mt("#fff"),.25))};function cE(n){let t=new Le(.4,.125,14,44);t.rotateX(Math.PI/2);let e=new mt(n),i=new mt("#fffaf0");return Jn(t,(s,r,o,a)=>s.copy(Math.sin(Math.atan2(a,r)*5)>0?e:i))}function hE(){let n=new Vn;for(let t=0;t<10;t++){let e=t%2?.035:.08,i=t/10*6.283+Math.PI/2;n[t?"lineTo":"moveTo"](Math.cos(i)*e,Math.sin(i)*e)}return new gs(n)}function uE(){let n=[];for(let e of[-1,1]){let i=new le(1,14,10);{let s=i.attributes.position;for(let r=0;r<s.count;r++)s.setXYZ(r,s.getX(r)*.085,Math.max(-.01,s.getY(r)*.05),s.getZ(r)*.11)}i.translate(e*.15,.014,.14),i.computeVertexNormals(),n.push(Jn(i,s=>s.set("#a87a6c")));for(let[s,r]of[[-.36,.17],[0,.205],[.36,.17]]){let o=new fl(.024,r,4,8);o.rotateX(Math.PI/2),o.scale(1,.75,1),o.translate(0,.017,r/2+.04),o.rotateY(s+e*.1),o.translate(e*.15,0,.14),n.push(Jn(o,(c,l,h,u)=>c.set("#c0907f").lerp(new mt("#5a3f39"),$n(.03,0,h)*.6)));let a=new Wn(.013,.06,6);a.rotateX(Math.PI/2+.3),a.translate(0,.014,r+.085),a.rotateY(s+e*.1),a.translate(e*.15,0,.14),n.push(Jn(a,c=>c.set("#1b1615")))}}let t=new Wn(.1,.34,12);return t.scale(1,1,.32),t.rotateX(-2.2),t.translate(0,.1,-.37),n.push(Jn(t,e=>e.copy(Fm))),gi(n.map(e=>(e.index,e)))}function Cy(n){let e=new Uint8Array(65536);for(let s=0;s<128;s++)for(let r=0;r<128;r++){let o=r%16/16,a=(s+Math.abs(o-.5)*18)%10/10,c=120+130*Math.pow(Math.sin(a*Math.PI),.7)*(.45+.55*Math.abs(Math.sin(o*Math.PI*2)))+Math.sin(r*12.9+s*78.2)*43758.5%1*14,l=(s*128+r)*4,h=r/128,u=s/128,f=n==="stripe"?Math.floor(h*4)%2:n==="dots"?Math.hypot(h*4%1-.5,u*2%1-.5)<.27:n==="check"?(Math.floor(h*4)+Math.floor(u*2))%2:n==="zig"?(u*3+Math.abs(h*4%1-.5)*1.4)%1<.42:n==="candy"?(h*3+u*2)%1<.45:n==="race"?Math.abs(u*2%1-.5)<.2:0;e[l]=e[l+1]=e[l+2]=Math.min(255,c),e[l+3]=f?0:255}let i=new Sr(e,128,128);return i.wrapS=i.wrapT=Xs,i.repeat.set(7,1),i.generateMipmaps=!0,i.minFilter=qi,i.magFilter=Pn,i.anisotropy=4,i.needsUpdate=!0,i}function wy(n=1){let t=new Le(.205,.06,12*n|0,36*n|0);{let r=t.attributes.position;for(let o=0;o<r.count;o++){let a=r.getX(o),c=r.getY(o),l=Math.atan2(c,a),h=1+.05*Math.sin(l*5+r.getZ(o)*30);r.setXYZ(o,a*h,c*h,r.getZ(o)*1.45+.012*Math.sin(l*3))}}t.rotateX(Math.PI/2),t.translate(0,1.045,0);let e=[t],i=(r,o,a,c)=>{let l=new Ln(.125,r,.032,4,8,1),h=l.attributes.position;for(let u=0;u<h.count;u++){let f=.5-h.getY(u)/r,d=(1.02-f*r)/va,g=_a(Um,d);h.setZ(u,h.getZ(u)+_a(Nm,d)+g*.97*(1+.1*(1-$n(.45,.68,d)))*Math.cos(Math.min(1,o/g))+.034+.008*Math.sin(f*9+o*20)),h.setX(u,h.getX(u)*(1+.12*f))}if(l.rotateZ(a),l.translate(o,1.02-r/2,c),e.push(l),n===1)for(let u=0;u<6;u++){let f=new ge(.007,.009,.07,5),d=(1-r)/va;f.translate((u-2.5)*.023,-r/2-.03,_a(Nm,d)+_a(Um,d)*1.04+.04),f.rotateZ(a),f.translate(o,1.02-r/2,c),e.push(f)}};i(.36,.1,.14,0),i(.25,.03,-.1,.012);let s=gi(e);return s.computeVertexNormals(),s}var ya;function Lm(n,t){return n.onBeforeCompile=e=>{e.fragmentShader=e.fragmentShader.replace("#include <opaque_fragment>",`float rv = 1. - saturate(dot(normal, normalize(vViewPosition))); outgoingLight += (diffuseColor.rgb * .6 + vec3(.05, .07, .09)) * pow(rv, 3.) * ${t};
#include <opaque_fragment>`)},n}function Ma(){if(ya)return ya;let n=Li("skin_c",1),t=Li("skin_n"),e=s=>(s.translate(0,-Gr*va,0),s),i=Li("ice_n");ya={body:{hi:Sf(0,Gr+.035,44,44),lo:Sf(0,Gr+.035,20,22)},head:{hi:e(Sf(Gr-.035,1,28,38)),lo:e(Sf(Gr-.035,1,15,22))},hg:rE(),feet:uE(),fl:[-1,1].map(s=>({hi:Sy(s),lo:Sy(s,8,10)})),scarf:{hi:wy(),lo:wy(.55)},eye:{hi:Pm(),lo:Pm("",.5)},happy:Pm("happy"),prop:{},star:hE(),rings:Mn.map(cE),hats:{},gear:{},pats:{},sheet:new Yt({vertexColors:!0,roughness:.75,side:be}),mstar:new fe({color:"#ffd83d",side:be,toneMapped:!1}),ring:new Yt({vertexColors:!0,roughness:.28}),cloth:new Yt({vertexColors:!0,roughness:.55}),wool:Lm(new Yt({vertexColors:!0,roughness:1,bumpMap:Cy("solid"),bumpScale:2.6}),".7"),ball:new ms(.36,4),skin:Lm(new Yt({map:n,normalMap:t,normalScale:new K(.55,.55),roughness:.6}),"1.1"),wing:Lm(new Yt({vertexColors:!0,normalMap:t,normalScale:new K(.45,.45),roughness:.55,side:be}),".8"),gloss:new Yt({vertexColors:!0,roughness:.16}),foot:new Yt({vertexColors:!0,roughness:.5}),ghost:new Yt({color:"#bff2ff",emissive:"#5fd4ff",emissiveIntensity:.45,transparent:!0,opacity:.34,roughness:.2,depthWrite:!1}),stone:new Yt({color:"#8d949b",normalMap:i,normalScale:new K(2.2,2.2),roughness:.92}),mw:new Yt({color:"#f4f8fc",roughness:.92,normalMap:i,normalScale:new K(1.2,1.2)})};{let s=ya.ball.attributes.position;for(let r=0;r<s.count;r++){let o=s.getX(r),a=s.getY(r),c=s.getZ(r),l=1+.035*Math.sin(o*21+1)*Math.sin(a*19)*Math.sin(c*23+2);s.setXYZ(r,o*l,a*l,c*l)}ya.ball.computeVertexNormals()}return ya}function Ry(n,t){let e=Ma(),i=n+t;if(e.pats[i])return e.pats[i];let s=e.pats["t"+t]||=Cy(t),r=new Yt({color:Mn[n],map:s,bumpMap:s,bumpScale:2.2,roughness:.95});return r.onBeforeCompile=o=>{o.fragmentShader=o.fragmentShader.replace("#include <map_fragment>","vec4 kn = texture2D(map, vMapUv); diffuseColor.rgb = mix(vec3(.93, .92, .86), diffuseColor.rgb, kn.a) * kn.rgb;")},e.pats[i]=r}var fE=.05,dE=1.2;function pE(n,t){let e=Ma(),i=new pe,s=new pe,r=new pe,o=new pe;i.add(s),s.add(r,o),r.scale.set(1.02,.9,1.02),o.position.y=.925,o.scale.setScalar(dE);let a=[],c=(_,M,v=r,E={})=>{let T=Ji(_,M,{receive:!0,...E});return T.base=M,v.add(T),a.push(T),T},l={cast:!0,mirror:!0};c(e.body,e.skin,r,l),c(e.feet,e.foot).scale.set(1.12,1.3,1.12),c(e.scarf,Ry(n,t.p||"solid"),r,{mirror:!0}).scale.set(1.12,1,1.12),c(e.head,e.skin,o,l),c(e.hg,e.gloss,o,{mirror:!0});let h=c(e.eye,e.gloss,o,{mirror:!0}),u=c(e.happy,e.gloss,o);h.position.y=u.position.y=sE-Gr*va,u.visible=!1;let f=[c(e.fl[0],e.wing,r,{cast:!0}),c(e.fl[1],e.wing,r,{cast:!0})];f[0].position.set(-.335,.9,0),f[1].position.set(.335,.9,0),f.forEach(_=>_.scale.set(1.1,.92,1.1));let d=t.h&&t.h!=="none"?e.hats[t.h+n]||=oE(t.h,n):null,g=null;d&&c(d,["beanie","santa"].includes(t.h)?e.wool:e.cloth,o,l);let y=t.x&&t.x!=="none"?e.gear[t.x+n]||=aE(t.x,n):null;y&&c(y,t.x==="shades"?e.gloss:t.x==="cape"||t.x==="wings"?e.sheet:e.cloth,t.x==="shades"?o:r,l),t.h==="prop"&&(g=c(e.prop[n]||=lE(n),e.cloth,o),g.position.set(0,.515,0));let m=c(e.rings[n],e.ring,s);m.position.y=.34,m.visible=!1;let p=new pe;for(let _=0;_<4;_++)p.add(Ji(e.star,e.mstar));return p.position.y=.62,o.add(p),p.visible=!1,{g:i,tilt:s,head:o,fl:f,all:a,eye:h,happy:u,ring:m,prop:g,stars:p}}var tn=(n,t,e)=>{let i=Math.min(1,Math.max(0,(e-n)/(t-n)));return i*i*(3-2*i)},Ps=(n,t,e)=>e>n&&e<t?Math.sin((e-n)/(t-n)*Math.PI):0,Dm=3.5;function Ty(n,t){let e={flip:0,z:0,x:0,y:0,yaw:0,roll:0,pitch:0,sq:0,fl:.3,fr:.3,fx:0,hx:0,hy:0,hz:0,lie:0,eye:1,smile:!1};if(n===0){let i=t*2.2*Math.PI,s=Math.abs(Math.sin(i)),r=Ps(1.5,2.3,t),o=Math.sin(i);e.y=s*.34+r*.55,e.sq=s<.3?-(.3-s)*.75:.07,e.roll=.26*o*(1-r),e.x=.12*o,e.yaw=6.28318*tn(1.5,2.3,t),e.fl=1.75+.75*o,e.fr=1.75-.75*o,r&&(e.fl=e.fr=2.5),e.hz=-.35*o,e.hx=-.12,e.smile=!0}else if(n===1){let i=Math.sin(t*14),s=tn(1.55,1.8,t)*(1-tn(2.95,3.25,t));e.pitch=.1*(1-s),e.hx=.1+.1*Math.sin(t*2.6)-.45*s+.05*i,e.hy=.3*Math.sin(t*3.2),e.sq=-.12+.05*i,e.roll=.06*Math.sin(t*2.4)+s*.1*Math.sin(t*21),e.fl=.06+s*(1.5+.8*Math.sin(t*21)),e.fr=.06+s*(1.5-.8*Math.sin(t*21)),e.lie=s,e.eye=.42}else if(n===3){let i=tn(.35,1.05,t),s=tn(1.5,2.25,t),r=Ps(.35,1.05,t),o=Ps(1.5,2.25,t),a=Ps(.1,.38,t)+Ps(1.2,1.52,t),c=Ps(1.03,1.3,t)+Ps(2.23,2.55,t);e.y=1.25*r+1.7*o,e.flip=-6.28318*(i+s),e.yaw=6.28318*s,e.sq=-.32*a-.3*c+.1*(r+o),e.fl=e.fr=.3+2*Math.max(r,o)+2.1*tn(2.4,2.65,t),e.smile=t>2.4,e.eye=1.25,e.hx=-.15*tn(2.4,2.6,t)}else if(n===4){let i=tn(.05,.3,t)*(1-tn(3.05,3.35,t)),s=t*8.6;e.lie=i,e.flip=.42*Math.sin(s)*i,e.y=.16*Math.abs(Math.sin(s))*i,e.z=(.55*Math.sin(t*1.9)-.1)*i,e.sq=.16*Math.sin(s+1.2)*i,e.fl=e.fr=1.5+.5*Math.sin(s+2),e.hx=-.35*Math.sin(s-.8)*i-.15,e.eye=1.15,e.smile=t%1.2>.75,e.yaw=.9*Math.sin(t*1.1)*i}else if(n===5){let i=tn(.1,.35,t)*(1-tn(2.35,2.5,t)),s=tn(2.35,2.85,t),r=Math.sin(t*11);e.yaw=1.5708*i+12.56637*s,e.z=(.85-1.7*tn(.3,2.35,t))*i,e.pitch=(-.13+.05*r)*i,e.roll=.05*r*i,e.hx=(.16*Math.sin(t*5.5)+.06)*i,e.sq=-.05*Math.abs(r)*i,e.fl=.25+.35*i*(r>0?1:0),e.fr=.25+.35*i*(r>0?0:1)+2.45*tn(2.8,2.95,t),e.hz=-.28*tn(2.8,2.95,t),e.smile=t>2.85,e.y=.28*Ps(2.35,2.85,t),e.feet=.5*r*i}else{let i=1-tn(1.4,1.6,t),s=tn(1.42,1.62,t)*(1-tn(2.6,2.78,t)),r=tn(2.72,2.9,t),o=Math.sin(t*19);e.yaw=Math.PI*tn(0,.25,t)+Math.PI*3*tn(1.45,2.8,t),e.roll=.36*o*i,e.x=-.13*o*i,e.y=.08*Math.abs(o)*i+.6*Ps(2.66,3.02,t),e.pitch=.28*i,e.lie=s,e.fl=1.1*i+1.5*s+2.45*r,e.fr=e.fl,e.hy=1.15*i*(t%.9<.45?1:-1)*tn(.2,.35,t),e.hz=.2*o*i,e.smile=r>.5||t>.3&&t<1.4&&t%.9>.3,e.eye=s>.5?1.3:1,e.hx=-.2*r}return e}var or=class{constructor(t,e={}){this.p=pE(t,e),this.wear={ci:t,...e},Ss(this.p.g),Object.assign(this,{x:0,y:0,z:0,yaw:0,lie:0,seed:Math.random()*99,spin:0,hy:0,look:null,cheer:0,fx:"",big:1,bigTo:1,sq:0,sv:0,dizzy:0,scared:0,mood:0,moodT:0,face:0,dk:0,ringOn:!1,floating:!1})}effect(t){if(this.fx===t)return;this.fx=t;let e=t&&Ma()[t];this.p.all.forEach((i,s)=>{i.mat=e&&!(t==="stone"&&s===2)?e:i.base}),this.p.g.mirror=t!=="ghost"}bonk(t){this.sv-=Math.min(9,t*1.5),t>4&&(this.dizzy=Math.min(2.2,t*.22))}emote(t,e){this.mood=t,this.moodT=Dm,e!==void 0&&(this.face=e)}pose(t,e,i=0,s=0){let r=Math.hypot(i,s),o=r>1.2&&!this.floating?1:0;o&&!this.was&&(this.leap=.3),this.was=o,this.leap=Math.max(0,(this.leap||0)-e),this.lie+=(o-this.lie)*Math.min(1,e*(o?15:4.5)),r>.4&&(this.yaw+=Hr(Math.atan2(i,s)-this.yaw)*Math.min(1,e*12));let a=this.fx==="stone",c=a?0:1,l=t*c+this.seed,h=this.spin>0||this.scared>.5;this.moodT=Math.max(0,this.moodT-e);let u=(this.moodT>0||this.cheer)&&!a&&!o&&!this.spin?1:0,f=this.moodT>0?Ty(this.mood,Dm-this.moodT):Ty(0,t%2.7273);this.dk+=((this.moodT>.25||this.cheer&&u?u:0)-this.dk)*Math.min(1,e*11);let d=this.dk<.004?0:this.dk,g=1-d,y=this.floating?0:f.lie*d,m=Math.min(1,this.lie+y),p=1-m;for(let O=0;O<2;O++)this.sv+=(-this.sq*190-this.sv*11)*e/2,this.sq+=this.sv*e/2;this.sq=Math.max(-.42,Math.min(.42,this.sq)),this.big+=(this.bigTo-this.big)*Math.min(1,e*7),this.dizzy=Math.max(0,this.dizzy-e);let _=Math.sin(l*2.1),M=Math.sin(l*2.1)*.014,v=(Math.sin(l*1.05)*.055+(h?Math.sin(t*24)*.08:0)+(this.dizzy?Math.sin(t*7)*.16:0))*p*g,E=Math.pow(Math.max(0,Math.sin(l*.41)),60)*Math.abs(Math.sin(l*9))*.12*c*p*g,T=this.look?Xo.clamp(Hr(Math.atan2(this.look[0]-this.x,this.look[1]-this.z)-this.yaw),-1.2,1.2):Math.sin(l*.37)*Math.sin(l*.23+2)*.9;this.hy+=(T*p-this.hy)*Math.min(1,e*5)*c,this.doze=(this.doze||0)+((this.nap?1:0)-(this.doze||0))*Math.min(1,e*3);let I=Math.sin(l*.53+1)*.06*p*g-m*.9+f.hx*d+this.doze*(.42+.07*Math.sin(t*1.6)),C=Math.sin(l*.31+2)*.16*p*g,S=this.doze>.5||!c||l*.37%1<.045||(l*.23+.4)%1<.03?.08:1+(f.eye-1)*d,b=h||this.scared?1.22:1,P=d>.5&&f.smile&&!h,N=this.big,V=this.sq+f.sq*d,G=1+V*.8-M,q=1-V*.55+M,W=this.yaw+(Hr(this.face-this.yaw)+f.yaw)*d,nt=f.x*d;{let O=this.p;if(O.g.position.set(this.x+Math.cos(W)*nt,this.y+E+f.y*d+Math.sin(Math.PI*this.leap/.3)*.16,this.z-Math.sin(W)*nt),O.g.rotation.y=W,O.g.scale.setScalar(N),O.tilt.rotation.set(m*1.42+this.spin+f.pitch*d,0,v+f.roll*d+this.lie*Math.min(1,r/5)*Math.sin(t*9+this.seed)*.07),O.tilt.position.set(0,m*(.37+fE+Math.max(0,q-1)*.5),-m*.55),O.tilt.scale.set(q,G,q),O.head.rotation.set(I,this.hy*g+f.hy*d,C-v*.9+f.hz*d),O.eye.visible=!P,O.happy.visible=P,O.eye.scale.set(b,S*b,1),O.all[1].rotation.x=m*1.25,O.all[2].scale.z=1.12-m*.45,f.flip){let _t=f.flip*d,Nt=O.tilt.rotation.x;O.tilt.rotation.x+=_t,O.tilt.position.y+=.62*(Math.cos(Nt)-Math.cos(Nt+_t)),O.tilt.position.z+=.62*(Math.sin(Nt)-Math.sin(Nt+_t))}f.z&&(O.g.position.x+=Math.sin(this.face)*f.z*d*(this.mood===5?0:1)+(this.mood===5?Math.cos(this.face)*f.z*d:0),O.g.position.z+=Math.cos(this.face)*f.z*d*(this.mood===5?0:1)-(this.mood===5?Math.sin(this.face)*f.z*d:0)),O.all[1].rotation.y=(f.feet||0)*d;let ut=(.3+.1*Math.max(0,_)*p+this.lie*(.55+.12*Math.sin(t*9+this.seed))+(h?1.2+.8*Math.sin(t*34):0)+(this.floating?.5:0))*g,xt=this.floating&&Math.sin(l*.5)>.3?(1.4+.4*Math.sin(t*11))*g:0;O.fl[0].rotation.z=-ut-f.fl*d,O.fl[1].rotation.z=ut+xt+f.fr*d,O.fl[0].rotation.x=O.fl[1].rotation.x=this.lie*.35,O.ring.visible=this.ringOn||this.floating,O.prop&&(O.prop.rotation.y=t*(6+r*5)),O.stars.visible=this.dizzy>0,this.dizzy&&O.stars.children.forEach((_t,Nt)=>{let te=t*5+Nt*1.571;_t.position.set(Math.cos(te)*.24,.03*Math.sin(t*8+Nt),Math.sin(te)*.24),_t.rotation.y=t*4+Nt})}}bits(){if(this.dk<.5||this.hidden)return-1;let t=Dm-this.moodT,e=this.mood;return this.moodT?e<2?e:e===2?t>1.6&&t<2.6?2:-1:e===3?t>2.25?0:-1:e===4?t>.3&&t<3?2:-1:t>2.8?0:-1:this.cheer?0:-1}show(t){this.hidden=!t,this.p.g.visible=t}dispose(){ia(this.p.g)}},zm=()=>{let n=new Et(Ma().ball,Ma().mw);return n.castShadow=!0,n},wf=()=>{let n=Ma();return[n.skin,n.wing,n.gloss,n.foot,n.cloth,n.wool,n.sheet,n.ring,n.ghost,n.stone,n.mstar,n.mw,Ry(0,"solid")]};var Af={P:[.629,"M 0.239 0.231 L 0.239 0.106 Q 0.239 0.054 0.211 0.027 Q 0.184 0.0 0.139 0.0 L 0.138 0.0 Q 0.089 0.0 0.06 0.027 Q 0.032 0.054 0.032 0.106 L 0.032 0.247 Q 0.032 0.353 0.064 0.408 Q 0.096 0.463 0.145 0.487 L 0.14 0.506 L 0.123 0.506 Q 0.077 0.506 0.051 0.535 Q 0.024 0.565 0.023 0.616 Q 0.022 0.666 0.05 0.697 Q 0.077 0.728 0.123 0.728 L 0.386 0.728 Q 0.487 0.728 0.55 0.667 Q 0.614 0.607 0.614 0.477 Q 0.614 0.383 0.581 0.329 Q 0.548 0.275 0.494 0.253 Q 0.44 0.231 0.377 0.231 M 0.226 0.424 Q 0.226 0.402 0.234 0.395 Q 0.243 0.388 0.265 0.388 L 0.358 0.388 Q 0.4 0.388 0.419 0.407 Q 0.438 0.427 0.438 0.463 Q 0.438 0.499 0.419 0.518 Q 0.4 0.537 0.358 0.537 L 0.265 0.537 Q 0.243 0.537 0.234 0.531 Q 0.226 0.525 0.226 0.502"],E:[.614,"M 0.276 0.002 Q 0.227 0.002 0.182 0.011 Q 0.138 0.02 0.104 0.045 Q 0.071 0.071 0.051 0.119 Q 0.032 0.168 0.032 0.247 Q 0.032 0.318 0.051 0.369 Q 0.07 0.42 0.097 0.45 Q 0.123 0.48 0.145 0.487 L 0.14 0.506 L 0.123 0.506 Q 0.077 0.506 0.051 0.535 Q 0.024 0.565 0.023 0.616 Q 0.022 0.666 0.05 0.696 Q 0.077 0.726 0.123 0.726 L 0.482 0.726 Q 0.589 0.726 0.589 0.626 Q 0.589 0.581 0.563 0.554 Q 0.537 0.527 0.482 0.527 L 0.275 0.527 Q 0.238 0.527 0.238 0.484 L 0.238 0.409 Q 0.288 0.42 0.343 0.435 Q 0.397 0.45 0.446 0.45 Q 0.493 0.45 0.516 0.429 Q 0.54 0.409 0.54 0.374 Q 0.54 0.338 0.516 0.318 Q 0.493 0.297 0.446 0.296 Q 0.397 0.295 0.342 0.31 Q 0.287 0.325 0.237 0.336 L 0.237 0.205 Q 0.237 0.186 0.247 0.178 Q 0.258 0.171 0.281 0.184 Q 0.331 0.213 0.379 0.231 Q 0.427 0.248 0.473 0.248 Q 0.538 0.248 0.572 0.214 Q 0.605 0.18 0.605 0.125 Q 0.605 0.066 0.57 0.034 Q 0.534 0.002 0.455 0.002"],N:[.686,"M 0.134 0.0 Q 0.084 0.0 0.058 0.031 Q 0.032 0.062 0.032 0.114 L 0.032 0.583 Q 0.032 0.635 0.051 0.667 Q 0.071 0.7 0.102 0.715 Q 0.134 0.73 0.171 0.73 Q 0.226 0.73 0.264 0.701 Q 0.302 0.672 0.323 0.599 L 0.431 0.23 L 0.447 0.23 L 0.447 0.614 Q 0.447 0.667 0.474 0.698 Q 0.501 0.728 0.551 0.728 Q 0.603 0.728 0.628 0.698 Q 0.654 0.667 0.654 0.614 L 0.654 0.162 Q 0.654 0.078 0.617 0.038 Q 0.58 -0.002 0.513 -0.002 Q 0.445 -0.002 0.407 0.034 Q 0.369 0.07 0.349 0.14 L 0.278 0.383 Q 0.276 0.393 0.271 0.402 Q 0.265 0.41 0.256 0.41 Q 0.245 0.41 0.241 0.402 Q 0.237 0.393 0.237 0.383 L 0.237 0.114 Q 0.237 0.062 0.211 0.031 Q 0.185 0.0 0.134 0.0"],I:[.275,"M 0.136 -0.002 Q 0.09 -0.002 0.061 0.026 Q 0.032 0.054 0.032 0.097 L 0.032 0.626 Q 0.032 0.67 0.06 0.7 Q 0.089 0.73 0.136 0.73 Q 0.186 0.73 0.214 0.701 Q 0.243 0.671 0.243 0.628 L 0.243 0.097 Q 0.243 0.054 0.212 0.026 Q 0.182 -0.002 0.136 -0.002"],S:[.644,"M 0.34 -0.003 Q 0.284 -0.003 0.228 0.009 Q 0.171 0.02 0.123 0.043 Q 0.076 0.065 0.047 0.098 Q 0.018 0.13 0.018 0.173 Q 0.018 0.228 0.053 0.261 Q 0.088 0.294 0.135 0.292 Q 0.172 0.291 0.209 0.277 Q 0.246 0.262 0.284 0.248 Q 0.323 0.234 0.362 0.234 Q 0.401 0.234 0.416 0.244 Q 0.431 0.254 0.431 0.271 Q 0.431 0.291 0.41 0.304 Q 0.389 0.317 0.357 0.324 L 0.308 0.336 Q 0.232 0.354 0.172 0.377 Q 0.112 0.399 0.077 0.436 Q 0.043 0.474 0.043 0.537 Q 0.043 0.606 0.081 0.649 Q 0.119 0.693 0.184 0.713 Q 0.249 0.733 0.329 0.733 Q 0.411 0.733 0.473 0.716 Q 0.535 0.699 0.57 0.667 Q 0.604 0.635 0.604 0.589 Q 0.604 0.54 0.578 0.512 Q 0.551 0.485 0.507 0.485 Q 0.478 0.485 0.447 0.495 Q 0.415 0.505 0.381 0.514 Q 0.346 0.524 0.307 0.524 Q 0.272 0.524 0.254 0.513 Q 0.236 0.503 0.236 0.486 Q 0.236 0.465 0.26 0.455 Q 0.284 0.445 0.339 0.431 L 0.395 0.418 Q 0.464 0.401 0.516 0.377 Q 0.568 0.353 0.597 0.314 Q 0.626 0.275 0.626 0.212 Q 0.626 0.136 0.59 0.088 Q 0.554 0.041 0.49 0.019 Q 0.426 -0.003 0.34 -0.003"],L:[.595,"M 0.032 0.631 Q 0.032 0.677 0.06 0.703 Q 0.089 0.728 0.134 0.728 Q 0.181 0.728 0.209 0.703 Q 0.237 0.677 0.237 0.631 L 0.237 0.205 Q 0.237 0.186 0.247 0.178 Q 0.257 0.171 0.28 0.184 Q 0.33 0.213 0.369 0.231 Q 0.408 0.248 0.455 0.248 Q 0.52 0.248 0.553 0.214 Q 0.586 0.18 0.586 0.125 Q 0.586 0.066 0.55 0.034 Q 0.515 0.002 0.437 0.002 L 0.231 0.002 Q 0.165 0.002 0.121 0.018 Q 0.077 0.033 0.054 0.074 Q 0.032 0.115 0.032 0.193"],A:[.709,"M 0.113 0.0 Q 0.046 0.01 0.026 0.061 Q 0.006 0.113 0.034 0.192 L 0.166 0.567 Q 0.184 0.619 0.207 0.656 Q 0.231 0.693 0.267 0.713 Q 0.302 0.733 0.355 0.733 Q 0.435 0.733 0.475 0.689 Q 0.516 0.645 0.543 0.567 L 0.674 0.192 Q 0.702 0.113 0.684 0.061 Q 0.667 0.01 0.599 0.0 Q 0.544 -0.007 0.503 0.013 Q 0.463 0.033 0.455 0.078 Q 0.449 0.108 0.454 0.128 Q 0.458 0.148 0.462 0.16 Q 0.465 0.17 0.463 0.179 Q 0.46 0.189 0.447 0.189 L 0.261 0.189 Q 0.248 0.189 0.245 0.179 Q 0.243 0.17 0.247 0.16 Q 0.251 0.148 0.255 0.128 Q 0.259 0.108 0.254 0.078 Q 0.246 0.033 0.207 0.013 Q 0.168 -0.007 0.113 0.0 M 0.428 0.329 L 0.376 0.492 Q 0.374 0.502 0.369 0.507 Q 0.365 0.513 0.355 0.513 Q 0.345 0.513 0.341 0.507 Q 0.336 0.502 0.333 0.492 L 0.282 0.329"],D:[.661,"M 0.293 0.728 Q 0.412 0.728 0.487 0.683 Q 0.563 0.639 0.6 0.557 Q 0.636 0.476 0.636 0.364 Q 0.636 0.176 0.555 0.088 Q 0.474 0.0 0.307 0.0 L 0.263 0.0 Q 0.214 0.0 0.172 0.01 Q 0.13 0.02 0.098 0.046 Q 0.066 0.073 0.048 0.121 Q 0.03 0.169 0.03 0.245 Q 0.03 0.316 0.05 0.368 Q 0.069 0.42 0.096 0.451 Q 0.123 0.482 0.145 0.489 L 0.14 0.508 L 0.123 0.508 Q 0.077 0.508 0.051 0.537 Q 0.024 0.567 0.023 0.617 Q 0.022 0.667 0.05 0.698 Q 0.077 0.728 0.123 0.728 M 0.221 0.258 Q 0.221 0.237 0.231 0.229 Q 0.24 0.221 0.259 0.221 L 0.313 0.221 Q 0.364 0.221 0.392 0.243 Q 0.42 0.265 0.431 0.299 Q 0.443 0.334 0.443 0.373 Q 0.443 0.412 0.431 0.448 Q 0.42 0.484 0.392 0.507 Q 0.364 0.53 0.313 0.53 L 0.259 0.53 Q 0.24 0.53 0.231 0.521 Q 0.221 0.513 0.221 0.491"]};var Ls=-.5,mE=[["ISLAND",1.66,0],["PEN",2.62,1.3]],km=new Yt({color:"#e5341f",roughness:.42});km.onBeforeCompile=n=>{n.vertexShader=n.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vO, vU;`).replace("#include <begin_vertex>",`#include <begin_vertex>
 vO = position; vU = normal;`),n.fragmentShader=n.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vO, vU;`).replace("#include <map_fragment>",`float wob = sin(vO.x * 31.) * .07 + sin(vO.x * 13. + vO.z * 9.) * .08, snowy = smoothstep(.42, .56, normalize(vU).y + wob);
      diffuseColor.rgb = mix(diffuseColor.rgb * (.86 + .22 * smoothstep(0., .6, vO.y)), vec3(.93, .97, 1.), snowy);`).replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
 roughnessFactor = mix(roughnessFactor, .9, snowy);`)};function gE(n){let t=Af[n][1].split(" "),e=new Cl,i=0,s=()=>+t[i++];for(;i<t.length;){let o=t[i++];o==="M"?e.moveTo(s(),s()):o==="L"?e.lineTo(s(),s()):o==="Q"?e.quadraticCurveTo(s(),s(),s(),s()):e.bezierCurveTo(s(),s(),s(),s(),s(),s())}let r=new Ml(e.toShapes(!1),{depth:.2,bevelEnabled:!0,bevelThickness:.035,bevelSize:.022,bevelSegments:3,curveSegments:5});return r.translate(-Af[n][0]/2,.022,-.1),r}var Sn=null,Xr=!1,ec=0,Tf=0,xE=!1,Iy=!0,Vm=km;function yE(){let n={};Sn=[],mE.forEach(([t,e,i],s)=>{let o=-([...t].reduce((a,c)=>a+Af[c][0],0)*e)/2;[...t].forEach((a,c)=>{let l=Af[a][0]*e,h=Ss(new We),u=Ji(n[a]||=gE(a),km,{cast:!0,receive:!0,mirror:!0});u.scale.set(e,e,e*(s?.8:1.1)),h.add(u),h.visible=!1,Sn.push({root:h,row:s,i:c,x:o+l/2,w:l,h:e*.75,y0:i,y:9,vy:0,down:!1,at:0,q:0,qv:0,r:(c%2?1:-1)*.012,rv:0,kick:[]}),o+=l})})}function Cf(n,t){if(n||(Fi=null,j.track=null,Sn?.forEach(e=>e.grow=void 0)),!Sn){if(!n)return;yE()}n===Xr&&!t||(Xr=n,Sn.forEach(e=>{if(t&&!n){e.root.visible=e.wait=!1,e.y=9,e.down=!1;return}e.at=n?(Iy?1.05:.1)+(e.row?.55:0)+e.i*.085:e.i*.025,e.vy=0,n&&(e.y=11,e.down=!1,e.wait=!0,e.root.visible=!1)}),n&&(Iy=!1,Tf=4.5),ec=0)}var qr=1.35,Wr=2.15,Fi=null;function Ly(){Fi={t:0,wet:!0},Sn?.forEach(n=>{n.at=1e9,n.wait=!0,n.root.visible=!1,n.y=n.y0,n.down=!1,n.grow=0}),Dy(0)}function Dy(n){let t=25-17*(n/qr),e=Math.min(1,Math.max(0,(n-qr+.1)/(Wr-qr+.55))),i=1-e*e*(3-2*e);j.track=i>.001?{p:[.55-n*.3,1.5+n*.3,Math.max(t,6.5)+5.4],l:[-.45,.55+n*.45,Math.max(t,6.5)-6],w:i}:null}function _E(n,t,e,i){let s=Fi.t+=e;if(Dy(s),n.blob.visible=s>Wr,n.fast=!0,s<Wr&&(n.lie=1),s<qr){let r=25-17*s/qr,o=s*6.4+.5,a=-.95+1.25*Math.abs(Math.sin(o)),c=a<-.42;return c!==Fi.wet&&(yi(n.x,r),Fi.wet=c),n.x=-.5+.35*Math.sin(s*4),n.z=r,n.y=a,n.yaw=Math.PI,n.pose(t,e,0,-13),n.p.tilt.rotation.x+=-.55*Math.cos(o)*Math.sign(Math.sin(o)),c||pn(n.x,r+.5,0,5,1,.8),!0}if(s<Wr){Fi.up||(Fi.up=!0,yi(n.x,8),es.onLeap?.());let r=(s-qr)/(Wr-qr);return n.x=-.5,n.z=8-6.4*r,n.y=-.3+.5*r+11.5*r*(1-r),n.yaw=Math.PI,n.pose(t,e,0,-13),n.p.tilt.rotation.x-=6.28318*r,!0}if(Fi.hit||(Fi.hit=!0,n.y=0,n.sv=-11,n.dizzy=1,of(n.x,1.6,4.6),j.shake=.3,j.dv-=1.6,es.onSlam?.(),ec=0,Sn?.forEach(r=>{r.at=.06+Math.abs(r.x)*.055+(r.row?.3:0)}),i.forEach((r,o)=>{o&&o!==2&&!r.hidden&&(r.sv-=7,r.hop=.45)})),s<Wr+.55){let r=(s-Wr)/.55;return n.z=1.6-1.1*(1-(1-r)*(1-r)),n.y=0,n.pose(t,e,0,-6*(1-r)-.1),n.blob.position.x=n.x,n.blob.position.z=n.z,!0}return Fi=null,j.track=null,!1}function Uy(n,t,e){Sn?.forEach(i=>{i.down&&i.kick.push([Math.abs(i.x-n)*.07+i.row*.05,t*e*Math.exp(-Math.abs(i.x-n)*.22)])})}var vE=[[-1.02,4.4],[1.15,4.9],[1.32,Ls,3.12],[-4.6,.4],[4.7,3.2],[5.6,Ls]],ME={1:[[0,4]],2:[[-1,4],[1,4]],3:[[-1.75,4],[0,4.3],[1.75,4]],4:[[-1.75,4.1],[0,4.4],[1.75,4.1],[-.95,2]],5:[[-1.75,4.1],[0,4.4],[1.75,4.1],[-.95,2],[.95,2]],6:[[-1.75,4.1],[0,4.4],[1.75,4.1],[-1.9,1.9],[0,1.6],[1.9,1.9]]},nc=(n,t,e)=>e?ME[Math.max(1,Math.min(6,t))][n]||[n%2?9:-9,3]:vE[n],Ny=(n,t)=>n>2&&t>3;function bE(n,t,e,i,s,r){let o=t-n.x,a=e-n.z,c=Math.hypot(o,a),l=0,h=0;if(c>.03){let f=Math.min(c>1.6||n.fast&&c>.5?7.5:1.1,c*4+.15);n.fast=f>2,l=o/c*f,h=a/c*f;let d=Math.min(1,f*s/c);n.x+=o*d,n.z+=a*d,f>3&&Math.random()<s*30&&pn(n.x,n.z,-l,-h)}else n.fast=!1;let u=Math.hypot(n.x-t,n.z-e)<.4?i:0;return n.y+=(u-n.y)*Math.min(1,s*9),[l,h,c]}var SE=(n,t,e)=>{let i=((t-n.yaw+Math.PI)%6.28318+6.28318)%6.28318-Math.PI;n.yaw+=i*Math.min(1,e*6)};function es(n,t,e,i,s,r){if(xE=s,ec+=t,Sn)for(let o of Sn){if(o.wait&&Xr&&ec>o.at&&(o.wait=!1,o.root.visible=!0,o.grow===0)){o.grow=.001,o.down=!0;for(let l=0;l<3;l++)pn(o.x+(l-1)*o.w*.3,Ls+.35,0,3,3,1);es.onLetter?.()}if(!o.root.visible)continue;ec>o.at&&(Xr?(!o.down||o.y>o.y0)&&(o.vy-=34*t,o.y+=o.vy*t,o.y<=o.y0&&(o.y=o.y0,o.down||(o.down=!0,o.qv=-5.5,r||(j.dv-=o.row?.5:.22,j.shake=Math.max(j.shake,o.row?.07:.03)),o.rv+=(Math.random()-.5)*1.2,o.row||pn(o.x,Ls+.3,0,3,7,.8),Sn.forEach(l=>{l.row<o.row&&Math.abs(l.x-o.x)<1.2&&(l.qv-=2)})),o.vy=o.vy<-6?-o.vy*.16:0)):(o.vy+=60*t,o.y+=o.vy*t,o.rv+=(o.i%2?9:-9)*t,o.y>11&&(o.root.visible=!1,o.down=!1))),o.kick=o.kick.filter(l=>(l[0]-=t,l[0]>0?!0:(o.rv+=l[1],o.qv-=Math.abs(l[1])*.7,!r&&o.row&&pn(o.x,Ls+.4,0,1,2,.6),!1)));for(let l=0;l<2;l++)o.qv+=(-o.q*260-o.qv*10)*t/2,o.q+=o.qv*t/2,o.rv+=(-(o.r-(o.i%2?.012:-.012))*150-o.rv*5)*t/2,o.r+=o.rv*t/2;o.q=Math.max(-.3,Math.min(.3,o.q)),Xr&&(o.r=Math.max(-.24,Math.min(.24,o.r)));let a=o.row&&Sn[o.i*2+1]?Sn[o.i*2+1].q*-.35:0;o.root.position.set(o.x-Math.sin(o.r)*o.h*.5,o.y-a*.3,Ls),o.root.rotation.z=o.r;let c=1;if(o.grow){o.grow+=t;let l=o.grow/.62;l>=1?o.grow=void 0:c=1-Math.pow(2,-9*l)*Math.cos(l*11)}o.root.scale.set((1-o.q*.5)*Math.min(1,.55+c*.45),Math.max(.01,(1+o.q)*c),1)}Tf-=t,e.forEach((o,a)=>{if(o.hidden||Fi&&a===0&&!s&&_E(o,n,t,e))return;let c=nc(a,i,s),[l,h,u=0]=c;if(!s&&a===5){if(Tf<0&&!o.act&&Sn?.every(y=>y.down)&&!r&&(o.act=1),o.act===1&&(l=3.3,h=Ls,o.x<3.62)){o.act=2,o.wait=1.5,o.bonk(9),Uy(3.1,-1,2.1),es.onBonk?.();let y=e[2];y&&!y.hidden&&(y.emote(2,0),y.sv-=6)}o.act===2&&(l=o.x,h=o.z,(o.wait-=t)<0&&(o.act=0,Tf=7+Math.random()*5))}if(a===2&&!s&&!(Xr&&Sn?.every(y=>y.down))){u=0,o.p.g.visible=!1,o.blob.visible=!1,o.drop=1,o.x=l,o.z=h,o.y=5.5;return}o.drop&&(o.drop=0,o.p.g.visible=!0,o.sv=-4);let[f,d,g]=o.act===1?(o.x-=7*t,[-7,0,9]):bE(o,l,h,u,t,n);g<.3&&o.act!==2&&SE(o,Math.atan2(He.position.x-o.x,He.position.z-o.z)*.8+(s?0:[.25,-.3,-.15,.5,-.4,-1.2][a]),t),o.blob.visible=o.y<.3,o.blob.position.x=o.x,o.blob.position.z=o.z,o.pose(n,t,f,d)})}var Bm=new Er,Ef=new D,Py=new si,Om=new ii;function Fy(n,t,e){Bm.setFromCamera({x:n/innerWidth*2-1,y:1-t/innerHeight*2},He);let i=null,s=1e9,r=Bt.position.y;return e.forEach((o,a)=>{if(o.hidden)return;Py.set(Ef.set(o.x,o.y+.75+r,o.z),.72);let c=Bm.ray.intersectSphere(Py,new D);c&&c.distanceTo(He.position)<s&&(s=c.distanceTo(He.position),i={k:o,i:a})}),Xr&&Sn.forEach(o=>{if(!o.down)return;Om.min.set(o.x-o.w/2,o.y0,Ls-.3),Om.max.set(o.x+o.w/2,o.y0+o.h,Ls+.3);let a=Bm.ray.intersectBox(Om,new D);a&&a.distanceTo(He.position)<s&&(s=a.distanceTo(He.position),i={l:o,x:a.x})}),i?.k&&(i.k.bonk(3),i.m=Math.random()*6|0,i.k.emote(i.m,0)),i?.l&&(i.l.vy=4.2,i.l.y+=.01,Uy(i.l.x,i.x<i.l.x?-1:1,1.3)),i}function zy(n,t){return Ef.set(n.x,n.y+Bt.position.y+(t?2.02:-.12),n.z+(t?0:.35)).project(He),[(Ef.x*.5+.5)*innerWidth,(-Ef.y*.5+.5)*innerHeight]}var F=n=>document.getElementById(n),Re=()=>performance.now()/1e3,Ne=(n,t,e)=>{try{return e===void 0?n.getItem(t):n.setItem(t,e)}catch{return null}},Wf=n=>Array.from({length:n},()=>"ABCDEFGHJKLMNPQRSTUVWXYZ"[Math.random()*24|0]).join(""),Ie=Ne(sessionStorage,"lf-pid");Ie||Ne(sessionStorage,"lf-pid",Ie=Wf(10));var Wy=Date.now();F("nick").value=Ne(localStorage,"lf-nick")||"";var r0=()=>F("nick").value.trim().slice(0,12)||"Player",x=null,Kn=null,ye=!1,Ra=0,Ue={},Oe=!1,xe=null,Yr=0,lc=0,fc={},ns=0,rc=0,Oi={},$m={},cc=null,fn=null,By=null,Bi={h:"beanie",p:"solid",x:"none"};try{Object.assign(Bi,JSON.parse(Ne(localStorage,"lf-fit")||"{}"))}catch{}var o0=()=>+(Ne(localStorage,"lf-wins")||0),a0=n=>Pu.some(t=>t[0]===n)?n:"none",l0=n=>Lu.some(t=>t[0]===n)?n:"solid",c0=n=>Du.some(t=>t[0]===n)?n:"none",vc=n=>({h:n.h,p:n.p,x:n.x}),An=n=>x.set.team&&!x.set.game?n%2:n,en=()=>x.set.turns!==0,dc=n=>n>=0&&(!en()||x.act===n),cr=()=>x&&x.host===Ie,re=()=>x?x.pl.findIndex(n=>n.id===Ie):-1,ve=n=>Math.round(n*1e3)/1e3,gn=()=>`${x.id}.${x.rd}.${x.T}`,hr=(n,t=x.P)=>t.filter(e=>e[0]===n&&e[3]).length,On=()=>Be.peers().filter(n=>n.code===Kn),Gm={},Xy=-9,Hm=0;function is(n){if(n===Ie)return 0;let t=On().find(i=>i.pid===n);if(!t)return 1e9;t.off?Gm[n]??=Date.now():delete Gm[n];let e=Be.age(n);return Math.max(t.off?Date.now()-Gm[n]:0,e>12e3?e:0)}var Ia=n=>is(n)===0,Ns=n=>!ye&&!!n&&!n.b&&is(n.id)>2e3,wE=n=>is(n)>9e4,h0=n=>n.map(t=>({...t,b:t.b===1?1:!ye&&wE(t.id)?2:0}));document.addEventListener("visibilitychange",()=>{if(document.hidden){Hm=Date.now(),Be.publish({off:1});return}Be.publish({off:null}),Hm&&Date.now()-Hm>1500&&(Xy=Re(),Lf=9,Jr=Re())});var qy=(n,t)=>{let e=String(t.nick).slice(0,12);return e==="Player"?-1:n.findIndex(i=>i.b!==1&&i.n===e&&i.id!==t.pid&&is(i.id)>2e3)},Rf="";function TE(){if(!x||ye){Rf="";return}let n=x.pl.filter(Ns),t=n.map(i=>i.id).join();if(t===Rf)return;let e=Rf.split(",").filter(Boolean);if(Rf=t,x.ph==="lobby")return A_();n.forEach(i=>e.includes(i.id)||Cn(i.n+" stepped away")),e.forEach(i=>{let s=x.pl.find(r=>r.id===i);s&&!s.b&&!Ns(s)&&Cn(s.n+" is back")}),n0()}function Tn(n){let t=x;x={...x,...n,v:x.v+1},n.P&&x.H?.length&&(x.H=x.P.map((e,i)=>e[3]?x.H[i]??-1:-1)),ye||Be.publish({g:x}),no(t)}var EE=()=>!ye&&x&&Ne(sessionStorage,"lf-g",JSON.stringify({g:x,code:Kn}));function Pa(){Be.publish({pid:Ie,nick:r0(),code:ye?null:Kn,born:Wy,fit:Bi,...x&&cr()&&!ye?{g:x}:{}})}function Yy(n){ro(),ye=n,Kn=n?"BOTS":Wf(4),Ue={},Zy(n?3:0)}function Zy(n){let t={};try{t=JSON.parse(Ne(localStorage,"lf-set5")||"null")||{...JSON.parse(Ne(localStorage,"lf-set4")||"{}"),turns:0,seal:1}}catch{}let e=$y({...Ap,...t,bots:n});ns=0,$m={},x={v:0,id:Wf(5),host:Ie,ph:"lobby",set:e,pl:[],rd:0,T:0,R:7,R0:7,P:[],A:[],S:[],tw:{}},Pa(),Tn({pl:qf()})}function $y(n){let t={...Ap};for(let e in Cp){let[i,s]=Cp[e],r=Math.round(+n?.[e]);Number.isFinite(r)&&(t[e]=Math.min(s,Math.max(i,r)))}return t.pw=bn.map((e,i)=>Array.isArray(n?.pw)?n.pw[i]?1:0:1),t}function Xf(n,t){x&&(cr()?Jy(n,t):Be.publish({rq:{n:Date.now(),v:x.v,k:n,d:t}}))}function Jy(n,t){if(n==="set"&&x.ph==="lobby"){let e=$y({...x.set,...t});e.bots=Math.min(e.bots,Zt.maxPlayers-x.pl.filter(i=>!i.b).length),Tn({set:e})}n==="start"&&(x.ph==="lobby"||x.ph==="over")&&AE(),n==="room"&&x.ph==="over"&&Qy()}function Qy(){Tn({ph:"lobby",P:[],A:[],S:[],U:[],I:[],K:[],F:[],H:[],J:[],L:[],Z:null,C:null,M:null,w:null,wt:0,rp:0,pl:qf()})}function Mc(n){if(ro(),n=n.trim().toUpperCase(),n.length!==4)return zf("Codes are four letters.");ye=!1,Kn=n,x=null,Ue={},ns=Re(),Pa(),zf("Opening room "+n+"\u2026"),f0(),so()}var Ff=()=>{let n=/^#([A-Za-z]{4})$/.exec(location.hash);return n?n[1].toUpperCase():null},Ky=n=>{if(!0)try{history.replaceState(null,"",n?"#"+n:location.pathname)}catch{}};function jy(n){Kn=null,x=null,ye=!1,xe=null,ns=0,g0(),n!==!0&&Ky(null),Ne(sessionStorage,"lf-g",""),Be.publish({code:null,g:null,aim:null}),kf("home"),so()}var zf=n=>{F("netmsg").textContent=n};function qf(){let n=[{id:Ie,n:r0(),t:Wy,h:Bi.h,p:Bi.p,x:Bi.x},...ye?[]:On().filter(s=>Ia(s.pid)||is(s.pid)<18e4&&x.pl.some(r=>r.id===s.pid&&!r.b)).map(s=>({id:s.pid,n:String(s.nick).slice(0,12),t:+s.born||0,h:a0(s.fit?.h),p:l0(s.fit?.p),x:c0(s.fit?.x)}))];for(let s of n.filter(r=>is(r.id)>2e3))s.n!=="Player"&&n.some(r=>r!==s&&r.n===s.n&&Ia(r.id))&&n.splice(n.indexOf(s),1);let t=x.pl.filter(s=>!s.b).map(s=>n.find(r=>r.id===s.id)).filter(Boolean),e=[...t,...n.filter(s=>!t.includes(s)).sort((s,r)=>s.t-r.t)].slice(0,Zt.maxPlayers),i=["Pebble","Biscuit","Admiral","Squid","Waffles"].slice(0,Math.min(x.set.bots,Zt.maxPlayers-e.length));return[...e.map(s=>({id:s.id,n:s.n,h:s.h,p:s.p,x:s.x,s:0,k:0,w:x.tw?.[s.id]||0})),...i.map((s,r)=>({id:"bot"+r,n:s,h:["santa","prop","top","wizard","viking"][r],x:["none","shades","none","none","cape"][r],p:["stripe","dots","solid","check","stripe"][r],b:1,s:0,k:0,w:x.tw?.["bot"+r]||0}))]}function Yf(n){return n&&typeof n=="object"&&Number.isFinite(n.v)&&Array.isArray(n.pl)&&n.pl.length<=6&&Array.isArray(n.P)&&n.P.length<=24&&n.set&&nn[n.set.map]&&Array.isArray(n.set.pw)&&["I","K","H","F","U","J","L"].every(t=>n[t]===void 0||Array.isArray(n[t])&&n[t].length<=30)&&["lobby","aim","slide","card","round","over"].includes(n.ph)&&(n.C?Array.isArray(n.C.h)&&n.C.h.length===n.pl.length&&Array.isArray(n.C.d)&&Array.isArray(n.C.p)&&n.C.p.length>0&&!!n.C.h[n.C.t]:n.ph!=="card")}var $r=!1,Qr=()=>Object.keys(Oi).map(Number).sort((n,t)=>n-t);function u0(){if(vi||!x||ye||cr())return;if(x.ph==="card"){let r=x.pl[x.C.t],o=r.b||r.id===Ie?null:On().find(l=>l.pid===r.id),a=P_(o),c=a&&yf(x.C,a);c&&c.w===void 0&&L_(c);return}if(x.ph!=="aim")return;if(!en()){if(!Oe&&re()>=0)return;let r=x.pl.some(l=>l.b)?On().find(l=>l.pid===x.host)?.bp:{},{acts:o,all:a}=o_();if(!a||!r||x.pl.some(l=>l.b)&&r.k!==gn())return;let c=x;x={...x,...l_(o,r),v:x.v+1},$r=!0,no(c);return}if(x.pl[x.act].b)return;let n=x.act,t=n===re(),e=t?{k:gn(),a:Ue,l:Oe,u:Qr()}:On().find(r=>r.pid===x.pl[n].id)?.aim;if(!e?.l||e.k!==gn())return;let i=c_(n,e.a,Array.isArray(e.u)?e.u:[]);if(!i)return;let s=x;x={...x,...i,v:x.v+1},$r=!0,no(s)}function f0(){if(!Kn||ye){so();return}if(vi)return;let n=null;for(let t of On())Yf(t.g)&&(x||t.g.ph==="lobby"||Be.age(t.pid)<12e3)&&(!n||t.g.v>n.v||t.g.v===n.v&&t.g.host<n.host)&&(n=t.g);if($r&&n?.v===x.v&&n.host===x.host){$r=!1;let t=i=>JSON.stringify([i.ph,i.A,i.S,i.U,i.C]);if(t(n)===t(x)){x=n;return}let e=x;x=n,no(e);return}if(n&&(!x||n.v>x.v||n.v===x.v&&n.host<x.host)){let t=x;$r=!1,x=n,ns=0,Be.publish({g:null}),no(t)}}function AE(){x={...x,pl:qf()},!(x.pl.length<2)&&Tn({id:Wf(5),rd:0,pl:x.pl.map(n=>({...n,s:0,k:0})),...x.set.game?I_(1,x.pl.length):n_(1)})}var t_=()=>{let n=Math.random()*6.283;return[ve(Math.cos(n)*Zt.wind),ve(Math.sin(n)*Zt.wind)]},d0=()=>x.set.pow?bn.map((n,t)=>t).filter(n=>x.set.pw[n]):[],Ta=n=>n[Math.random()*n.length|0];function e_(n,t,e,i){let s=d0(),r=nn[x.set.map];if(!s.length||n.length>=Zt.maxItems)return n;for(let o=0;o<40;o++){let a=Math.random()*6.283,c=Math.sqrt(Math.random())*i*.8,l=ve(Math.cos(a)*c),h=ve(Math.sin(a)*c);if(Fn({...r,hole:r.hole&&r.hole+.6},i*.86,l,h)&&!(t.some(u=>u[3]&&Math.hypot(u[1]-l,u[2]-h)<1.3)||e.some(u=>Math.hypot(u[0]-l,u[1]-h)<1.3)||n.some(u=>Math.hypot(u[1]-l,u[2]-h)<2)||r.rocks.some(u=>Math.hypot(u[0]*x.R0-l,u[1]*x.R0-h)<u[2]+.8)))return[...n,[Ta(s),l,h]]}return n}function n_(n){let t=x.pl.length,e=ve(Zt.radius[t]*x.set.size/100),i=Zt.penguins[t],s=[],r=nn[x.set.map];for(let u=0;u<t;u++){let f=Ua(u,t),d=e*(t>4?.7:.62);for(let g=0;g<i;g++){let y=(g-(i-1)/2)*Math.min(1.6,e*.24),m=Math.cos(f)*d-Math.sin(f)*y,p=Math.sin(f)*d+Math.cos(f)*y;for(let _=0;_<30&&!Fn(r,e*.93,m,p);_++)m*=.96,p*=.96;s.push([u,ve(m),ve(p),1])}}x={...x,R0:e};let o=[],a=d0(),c=s.map(()=>-1),l=x.set.wx===3?Ta([0,1,2]):x.set.wx;if(a.length&&x.set.give)for(let u=0;u<t;u++){let f=Ta(s.map((g,y)=>y).filter(g=>s[g][0]===u)),d=Ta(a);d===vs?o.push(f):c[f]=d}let h=[];for(let u=0;u<(t>2?3:2);u++)h=e_(h,s,[],e*.9);return{M:null,I:h,H:c,K:[],F:[],U:[],J:[],L:o,Z:Math.random()<.4?m0(e):null,rp:0,wt:l,w:l===1?t_():null,ph:"aim",rd:n,T:1,act:(n-1)%t,first:(n-1)%t,R0:e,R:e,next:Kr(e),P:s,A:[],S:[],W:-1}}var Ua=(n,t)=>Math.PI/2+n/t*2*Math.PI,Kr=n=>ve(Math.max(Zt.minRadius+nn[x.set.map].hole,n*(1-x.set.melt/100))),pc=n=>{let t=+n?.[0]||0,e=+n?.[1]||0,i=Math.sqrt(t*t+e*e);return Number.isFinite(i)?(i>Zt.launch&&(t*=Zt.launch/i,e*=Zt.launch/i),[ve(t),ve(e)]):[0,0]},Lf=0;function CE(){let n="";if(!ye&&Kn&&!0){if(!Be.up())n="Reconnecting\u2026";else if(x&&x.ph!=="lobby"&&Be.connected()){let i=Re()-Ra,s=x.ph==="card"?x.pl[x.C.t]:x.ph==="aim"&&(en()?x.pl[x.act]:x.pl.find(Ns));s&&Ns(s)&&i<10&&(n=`Giving ${s.n} ${Math.max(1,Math.ceil(8-i))}s to come back\u2026`)}}Lf=n?Lf+1:0;let t=F("sig"),e=Lf>15;t.hidden===e&&(t.hidden=!e),e&&t.textContent!==n&&(t.textContent=n)}function Zf(){if(vi||(CE(),TE(),!ye&&x&&document.hidden&&x.pl.some(t=>!t.b&&t.id!==Ie&&Ia(t.id))))return;if(!x){ns&&Be.connected()&&Re()-ns>4?Zy(0):ns&&Re()-ns>9&&zf("This phone can\u2019t reach the game service. Check your connection or try cell data.");return}let n=Re()-Ra;if(!cr()){let t=On(),e=t.map(c=>c.pid).filter(Ia),i=t.find(c=>c.pid===x.host),s=!!i?.off&&is(x.host)>1500,r=!i||!Yf(i.g)||s||Be.age(x.host)>14e3,o=(x.ph==="aim"||x.ph==="card")&&n>x.set.time+9||x.ph==="slide"&&n>15||x.ph==="round"&&n>15;if(!r&&!o){rc=0;return}if(rc||=Re(),Re()-rc<(s?.4:x.ph==="lobby"?2:4)||!Be.connected())return;(x.pl.find(c=>!c.b&&c.id!==x.host&&(c.id===Ie||e.includes(c.id)))||{id:[Ie,...e.filter(c=>c!==x.host)].sort()[0]}).id===Ie&&(rc=0,Tn({host:Ie}));return}if(!(!ye&&!Be.connected())){if(!ye)for(let t of On()){let e=t.rq;if(e&&e.n!==$m[t.pid]&&Be.age(t.pid)<12e3&&($m[t.pid]=e.n,e.v>=x.v-3)){Jy(e.k,e.d);return}}if(!ye&&Re()-Xy<2.5){Ra=Re();return}if(x.ph==="over"&&n>20)return Qy();if(x.ph==="card")return jE(n);if(x.ph==="round"&&x.set.game){if(n>4.8){let t=D_(x.pl);Tn({pl:t,...I_(x.rd+1,t.length)})}return}if(x.ph==="lobby"){let t=qf();JSON.stringify(t)!==JSON.stringify(x.pl)&&Tn({pl:t})}else if(x.ph==="aim"){if(en())return LE(n);let t=x.P.findIndex((s,r)=>s[3]&&x.pl[s[0]].b&&!fc[r]);t>=0?fc[t]=pc(Pp(x,t)):ic?.k!==gn()&&(ic=PE(),!ye&&x.pl.some(s=>s.b)&&Be.publish({bp:ic}));let{acts:e,all:i}=o_(!0);if(ic?.k!==gn()||!i&&n<x.set.time+(ye?0:.9))return;Tn(l_(e,ic))}else if(x.ph==="slide"){if(lc||(lc=kl(x).t+(x.M?2.4:1)+zE()),n<lc)return;let t=kl(x),e=h0(x.pl);t.events.forEach(u=>{u.k==="fall"&&!u.b.ball&&u.by>=0&&An(u.by)!==An(u.b.o)&&e[u.by].k++});let i=x.P.map((u,f)=>[u[0],ve(t.B[f].x),ve(t.B[f].z),t.B[f].on?1:0]),s=()=>[...new Set(i.filter(u=>u[3]).map(u=>An(u[0])))],r=x.R,o=s(),a=x.K.map(u=>[...u]),c=en()?[...x.F]:[],l=[];for(let[u,f]of x.U||[])f===Ox&&a.push([x.P[u][1],x.P[u][2],Zt.bumperLasts]),f===Zi&&en()&&!c.includes(u)&&c.push(u);let h={H:i.map((u,f)=>u[3]?t.H[f]??-1:-1),I:t.I,K:a,F:c.filter(u=>i[u][3]),U:[],J:l,L:t.B.filter(u=>!u.ball&&u.ring&&u.on).map(u=>u.i),Z:x.Z&&x.Z[2]===0?null:x.Z,M:IE(i),rp:t.events.some(u=>u.k==="fall"&&!u.b.ball)?1:0};if(en())return o.length>1?h_(i,e,h):Qm(i,r,e,o,h);if(o.length>1&&(r=Kr(x.R),[i,h.L]=s_(i,r,h.L),o=s(),o.length<2&&(h.rp=0)),o.length>1){let u=r_(h,i,r);return Tn(Jm({ph:"aim",T:x.T+1,P:i,R:r,pl:e,A:[],S:[],next:Kr(r),...h,...u,rp:0}))}Qm(i,r,e,o,h)}else x.ph==="round"&&n>(x.rp?8.6:3.8)&&(x={...x,pl:Jm({P:[],H:[],pl:x.pl}).pl},Tn({pl:x.pl,...n_(x.rd+1)}))}}function i_(n,t,e){let i=n[t];if(e!==$i)return RE(n,t,e),[t,e];let s=p0(t,i);return n[t]=0,[t,e,s]}function p0(n,t){let e=x.P[n][1]+t[0]/Zt.launch*6,i=x.P[n][2]+t[1]/Zt.launch*6,s=-1,r=1e9;return x.P.forEach((o,a)=>{if(!o[3]||An(o[0])===An(x.P[n][0]))return;let c=Math.hypot(o[1]-e,o[2]-i);c<r&&(r=c,s=a)}),s}function s_(n,t,e=[]){let i=nn[x.set.map];return e=[...e],n=n.map((s,r)=>{if(!s[3]||Fn(i,t,s[1],s[2]))return s;if(!e.includes(r))return[s[0],s[1],s[2],0];e=e.filter(c=>c!==r);let[,o,a]=s;for(let c=0;c<40&&!Fn(i,t*.93,o,a);c++)o*=.96,a*=.96;return[s[0],ve(o),ve(a),1]}),[n,e]}function RE(n,t,e){let i=e===Tp?Zt.speedBoost:e===Zi?Zt.stoneSpeed:1;n[t]=[ve(n[t][0]*i),ve(n[t][1]*i)]}function m0(n,t=en()?1:0){if(!x.set.seal)return null;let e=nn[x.set.map];for(let i=0;i<40;i++){let s=Math.random()*6.283,r=Math.sqrt(Math.random())*n*.66,o=ve(Math.cos(s)*r),a=ve(Math.sin(s)*r);if(Fn({...e,hole:e.hole&&e.hole+.9},n*.85,o,a)&&!e.rocks.some(c=>Math.hypot(c[0]*x.R0-o,c[1]*x.R0-a)<c[2]+1))return[o,a,t]}return null}function IE(n){if(Math.random()>=Gx[x.set.gore]*(en()?.5:1))return null;let t={};n.forEach(i=>{i[3]&&(t[i[0]]=(t[i[0]]||0)+1)});let e=n.map((i,s)=>s).filter(i=>n[i][3]&&t[n[i][0]]>1);return e.length?[Math.random()*Bl.length|0,Ta(e),ve(1.35+Math.random()*.5)]:null}function Jm(n){let t=n.pl||x.pl,e=n.P,i=[...n.H],s=[];if(!ye)for(let r of On()){if(!Ia(r.pid)||t.some(u=>u.id===r.pid))continue;let o={id:r.pid,n:String(r.nick).slice(0,12),h:a0(r.fit?.h),p:l0(r.fit?.p),x:c0(r.fit?.x),w:x.tw?.[r.pid]||0},a=qy(t,r);if(a>=0){t=t.map((u,f)=>f===a?{...u,...o,w:u.w,b:0}:u);continue}if(t.length>=Zt.maxPlayers){let u=t.findIndex(f=>f.b===1);u>=0&&(t=t.map((f,d)=>d===u?{...o,s:f.s,k:f.k}:f));continue}let c=t.length,l=e.filter(u=>u[3]),h=l.length?Math.max(1,Math.round(l.length/new Set(l.map(u=>u[0])).size)):0;t=[...t,{...o,s:0,k:0}],e=[...e];for(let u=0;u<h&&e.length<24;u++){let f=null,d=-1,g=nn[x.set.map],y=n.next||x.R;for(let m=0;m<60;m++){let p=Math.random()*6.283,_=y*(.6+Math.random()*.22),M=ve(Math.cos(p)*_),v=ve(Math.sin(p)*_);if(!Fn({...g,hole:g.hole&&g.hole+.7},y*.9,M,v)||g.rocks.some(T=>Math.hypot(T[0]*x.R0-M,T[1]*x.R0-v)<T[2]+.7)||(n.I||[]).some(T=>Math.hypot(T[1]-M,T[2]-v)<1.1)||(n.K||[]).some(T=>Math.hypot(T[0]-M,T[1]-v)<1.2))continue;let E=Math.min(9,...e.filter(T=>T[3]).map(T=>Math.hypot(T[1]-M,T[2]-v)));E>d&&(d=E,f=[M,v])}if(!f)break;s.push(e.length),e.push([c,...f,1]),i.push(-1)}}return{...n,pl:t,P:e,H:i,J:s}}function r_(n,t,e){let i=nn[x.set.map],s=n.K.map(c=>[c[0],c[1],c[2]-1]).filter(c=>c[2]>0&&Fn(i,e*.95,c[0],c[1])),o=n.I.filter(c=>Fn(i,e*.95,c[1],c[2]));for(let c=0;c<2;c++)o=e_(o,t,s,Kr(e));let a=n.Z&&Fn(i,e*.9,n.Z[0],n.Z[1])?n.Z:null;return!a&&Math.random()<(en()?.6:.75)&&(a=m0(e)),{K:s,I:o,Z:a,w:x.wt===1?t_():null}}var ic=null;function PE(){let n=x.P.map((e,i)=>i).filter(e=>x.P[e][3]&&x.pl[x.P[e][0]].b&&x.H[e]>=0&&Math.random()<.55),t={};return x.pl.forEach((e,i)=>{if(!e.b||x.P.map((h,u)=>u).filter(h=>x.P[h][0]===i&&x.P[h][3]).length)return;let r=x.P.filter(h=>h[3]),o=r[Math.random()*r.length|0];if(!o)return;let[a,c]=Fs(i),l=Math.hypot(o[1]-a,o[2]-c)||1;t[i]=[ve((o[1]-a)/l*9),ve((o[2]-c)/l*9)]}),{k:gn(),a:{...fc},u:n,s:t}}function o_(n){let t=On(),e={},i=!0;return x.pl.forEach((s,r)=>{if(s.b)return;if(s.id===Ie){e[r]={a:Ue,u:Qr()},Oe||(i=!1);return}let o=t.find(a=>a.pid===s.id);if(!o){n||(i=!1);return}o.aim?.k===gn()&&(e[r]={a:o.aim.a||{},u:o.aim.u}),!(n&&is(s.id)>8e3)&&(o.aim?.k!==gn()||!o.aim.l)&&(i=!1)}),{acts:e,all:i}}var a_=[Zi,vs,Ur,Cu];function l_(n,t){let e=[],i=[...x.H],s=[],r=x.P.map((o,a)=>o[3]?pc(x.pl[o[0]].b?t.a?.[a]:n[o[0]]?.a?.[a]):0);return x.pl.forEach((o,a)=>{if(!hr(a)){let l=o.b?t.s?.[a]:n[a]?.a?.s;if(!l||(l=pc(l),!l[0]&&!l[1]))return;let[h,u]=Fs(a);e.push([a,ve(h),ve(u),l[0],l[1]]);return}let c=o.b?t.u:n[a]?.u;x.P.forEach((l,h)=>{l[0]!==a||!l[3]||!(i[h]>=0)||!Array.isArray(c)||!c.includes(h)||!r[h][0]&&!r[h][1]&&!a_.includes(i[h])||(s.push(i_(r,h,i[h])),i[h]=-1)})}),{ph:"slide",S:e,A:r,H:i,U:s}}function LE(n){let t=x.act,e=x.pl[t],i=!hr(t),s=null,r=!1,o=[];if(e.b){if(n<1.1)return;if(r=!0,i){let c=x.P.filter(d=>d[3]),[l,h]=Fs(t),u=c[Math.random()*c.length|0],f=Math.hypot(u[1]-l,u[2]-h)||1;s={s:[(u[1]-l)/f*9,(u[2]-h)/f*9]}}else{let c=x.P.map((h,u)=>u).filter(h=>x.P[h][0]===t&&x.P[h][3]),l=c[Math.random()*c.length|0];s={[l]:Pp(x,l,22,!0)},o=Math.random()<.7?c:[]}}else if(e.id===Ie)s=Ue,r=Oe,o=Qr();else{let c=On().find(l=>l.pid===e.id);c?.aim?.k===gn()&&(s=c.aim.a,r=!!c.aim.l,o=Array.isArray(c.aim.u)?c.aim.u:[]),!r&&is(e.id)>2e3&&n>8&&(r=!0)}if(!r&&n<x.set.time+(ye?0:2.5))return;let a=c_(t,s,o);if(a)return Tn(a);h_(x.P,x.pl,{H:x.H,I:x.I,K:x.K,F:x.F,J:[],L:x.L,Z:x.Z,U:[]})}function c_(n,t,e){let i=!hr(n),s=x.pl[n],r=i?-1:x.P.findIndex((f,d)=>f[0]===n&&f[3]&&t?.[d]),o=pc(i?t?.s:t?.[r]);if(!o[0]&&!o[1])return null;let[a,c]=Fs(n),l=x.P.map((f,d)=>d===r?o:0),h=[...x.H],u=[];if(!i&&h[r]>=0&&e.includes(r)){let f=[...l],d=i_(f,r,h[r]);(!s.b||kl({...x,A:f,S:[],U:[d]}).B[r].on)&&(l[r]=f[r],u.push(d),h[r]=-1)}return{ph:"slide",S:i?[[n,ve(a),ve(c),o[0],o[1]]]:[],A:l,H:h,U:u}}function h_(n,t,e){let i=t.length,s=(x.act+1)%i,r=s===x.first,o=x.R,a={},c=e.F.filter(u=>x.P[u][0]!==s);if(r){o=Kr(x.R),[n,e.L]=s_(n,o,e.L);let u=[...new Set(n.filter(f=>f[3]).map(f=>An(f[0])))];if(u.length<2)return Qm(n,o,t,u,{...e,rp:0});a=r_(e,n,o)}let l="Z"in a?a.Z:e.Z||(Math.random()<.25?m0(o,2):null),h=l&&l[2]>0?[l[0],l[1],l[2]-1]:l;Tn(Jm({ph:"aim",T:x.T+1,act:s,P:n,R:o,pl:t,A:[],S:[],next:Kr(o),...e,F:c,...a,Z:h,rp:0}))}function Qm(n,t,e,i,s){let r=n.find(c=>c[3])?.[0]??-1;e=e.map((c,l)=>({...c,s:c.s+(r>=0&&An(l)===An(r)?1:0)}));let o=r>=0&&e[r].s>=x.set.win,a={...x.tw};o&&e.forEach((c,l)=>{An(l)===An(r)&&(c.w=a[c.id]=(a[c.id]||0)+1)}),Tn({ph:o?"over":"round",P:n,R:t,pl:e,W:r,tw:a,A:[],S:[],...s,F:[],U:[]})}var Fs=n=>{let t=Ua(n,x.pl.length),e=x.R+1.15;return[Math.cos(t)*e,Math.sin(t)*e]},At=[],Zr=[],jr=[],mc=[],to=[],bc="",gc=[];function g0(){g_(),sy(),Rm(!1),wa=null,F("hand").replaceChildren(),F("suits").hidden=!0,xe=null,At.forEach(n=>n.dispose()),Zr.forEach(n=>Bt.remove(n)),jr.forEach(ia),mc.forEach($p),mc=[],$l([]),af([]),z1(),fn=null,La.forEach(n=>n.s.parent?.remove(n.s)),La=[],to=[],At=[],Zr=[],jr=[],bc="",Ds.forEach(n=>{n.visible=!1,n.spot&&(n.spot.visible=!1)}),Uf.forEach(n=>n.visible=!1),hc=0,e0="",ar=[],lr=0,zi&&(zi.visible=!1),ca(0)}var u_=new Wi(.56,.66,40).rotateX(-Math.PI/2),f_=Mn.map(n=>new fe({color:n,transparent:!0,opacity:.95,depthWrite:!1,toneMapped:!1})),d_=Ru.map(n=>new fe({color:n.c,transparent:!0,opacity:.95,depthWrite:!1,toneMapped:!1}));function p_(){g0(),bc=x.id+x.rd;let n=x.pl.length;x.P.forEach(e=>{let i=new or(e[0],vc(x.pl[e[0]]));i.x=e[1],i.z=e[2],mc.push(sf()),i.yaw=Math.atan2(-e[1],-e[2]),i.dead=!e[3],i.dead&&(i.floating=!0,i.y=-.86),At.push(i);let s=Ss(Ji(u_,x.set.team?d_[e[0]%2]:f_[e[0]],{order:2}));s.position.y=.02,s.visible=!1,jr.push(s)});let t=re();j.az=Ua(Math.max(0,t),n)}function m_(n){let t=new or(n[0],vc(x.pl[n[0]]));t.x=n[1],t.z=n[2],mc.push(sf()),t.yaw=Math.atan2(-n[1],-n[2]),At.push(t);let e=Ss(Ji(u_,x.set.team?d_[n[0]%2]:f_[n[0]],{order:2}));return e.position.y=.02,e.visible=!1,jr.push(e),t}var eo=[],ba=2.1,Oy=.6;function DE(n){n.forEach((e,i)=>{let s=x.P[e],r=At[e];if(!s||!r)return;let o=Math.atan2(s[2],s[1]),a=ts(s[1],s[2]),c=U1(),l=Math.cos(o-j.az)>0?j.az:j.az+Math.PI;r.riding=!0,eo.push({k:r,m:c,a:o,turn:Hr(l+(i-(n.length-1)/2)*.3-o),e:a,t:-i*.35,x:s[1],z:s[2],yaw:r.yaw})});let t=x.P[n[0]]?.[0];x.pl[t]&&(Cn(t===re()?"You floated in. Good luck!":x.pl[t].n+" floated in!"),Ft.arrive())}function UE(n,t){eo=eo.filter(e=>{e.t+=t;let{k:i,m:s}=e,r=Math.max(0,e.t),o=Math.min(1,r/ba),a=1-(1-o)*(1-o),c=e.e+1.25+7*(1-a),l=e.a+e.turn*(1-a),h=Math.max(0,r-ba-Oy),u=Math.cos(l)*(c+h*1.3),f=Math.sin(l)*(c+h*1.3),d=-.36+.05*Math.sin(n*2.2+e.a)-(r>ba?.13*Math.exp(-(r-ba)*3)*Math.cos((r-ba)*9):0)-h*.35;if(s.position.set(u,d,f),s.rotation.set(.05*Math.sin(n*1.7),e.a*3+r*.25,.05*Math.cos(n*1.9)),o<1&&Math.random()<t*14&&pn(u+Math.cos(e.a)*.8,f+Math.sin(e.a)*.8,Math.cos(e.a)*4,Math.sin(e.a)*4),i.riding){let g=(r-ba)/Oy;i.yaw=e.yaw,g<0?(i.x=u,i.z=f,i.y=d+.24,!e.hi&&o>.1&&(e.hi=!0,i.emote(0,e.yaw))):g<1?(e.off||(e.off=!0,i.moodT=0,i.sv=5),i.x=u+(e.x-u)*g,i.z=f+(e.z-f)*g,i.y=(d+.24)*(1-g)+4.4*g*(1-g)):(i.riding=!1,i.x=e.x,i.z=e.z,i.y=0,i.sv=-7,pn(i.x,i.z,0,0,16,1.3),Ft.thud(5))}return h>1.6?(Jp(s),!1):!0})}var g_=()=>{eo.forEach(n=>{n.k.riding=!1,Jp(n.m)}),eo=[]};function NE(n,t){let e=Math.hypot(n.x,n.z)||1,i=nn[x.set.map].hole,s=i&&e<i+.4,r=s?Math.max(.1,i-.75):ts(n.x,n.z)+.8,o=r-e;if(s?o>=0:o<=0)return;let a=Math.sign(o)*Math.min(Math.abs(o),t*(n.y<.1?9:2.6));n.x+=n.x/e*a,n.z+=n.z/e*a}function x0(n,t,e){let i=At[n];!i||i.dead||(i.dead=!0,i.bigTo=1,i.ringOn=!1,to.push({k:i,vx:t,vz:e,vy:2.9,t:0,wet:!1}))}var vi=0,FE=()=>!document.hidden&&!Gf&&j.intro>=1;function no(n){let t=n&&(x.ph==="lobby"!=(n.ph==="lobby")||x.ph!=="lobby"&&bc!==x.id+x.rd);if(vi)return;if(!t||!FE())return ky(n);vi=1,Ra=Re(),lc=0;let e=F("wipe");e.hidden=!1,e.className="",e.offsetWidth,e.className="in",Ft.wipe(),setTimeout(()=>{vi=0,x&&(ky(n),_c(Re(),.016)),requestAnimationFrame(()=>{e.className="out"}),setTimeout(()=>{vi||(e.hidden=!0)},420),x&&(Jr=Re(),f0(),u0())},300)}function ky(n){Ra=Re(),lc=0,rc=0,EE();let t=x.set;if(x.ph==="lobby"){n?.ph!=="lobby"&&(g0(),F("ban").hidden=!0),F("fit").hidden&&(j.mode="lobby"),Cf(!1),(n?.set?.map!==t.map||n?.ph!=="lobby")&&la(t.map,6.6,6.6),i0(!0),kf("lobby"),A_();return}if(n?.id===x.id&&x.pl.forEach((e,i)=>{let s=n.pl[i];s&&!!s.b!=!!e.b&&Cn(e.b?`${e.n} left, so a bot took over`:`${e.n} is back`)}),i0(!1),Cf(!1,!0),kf("hud"),F("ban").hidden=!0,t.game)return s0(n);if(bc!==x.id+x.rd&&(xe=null,la(t.map,x.R0,x.R),p_()),t.gore&&jl(),x.ph==="aim"){for(xe=null,(n?.host===x.host||!n)&&(fc={}),Ue={},Oe=!1,Oi={},j.mode="aim",Zr.forEach(e=>Bt.remove(e)),Zr=[],fn=null,$l(x.I),af(x.K),Qp(x.Z),Ql(x.wt,x.w),Gy(),At.forEach((e,i)=>{e.effect((x.F||[]).includes(i)?"stone":""),e.bigTo=1,e.ringOn=(x.L||[]).includes(i)&&!y0(i,vs),e.scared=0}),n&&n.R!==x.R&&n.id===x.id&&n.rd===x.rd&&(la(t.map,x.R0,x.R,!0),Ft.crack(),j.shake=.25),g_();At.length<x.P.length;)m_(x.P[At.length]);if(x.P.forEach((e,i)=>{if(e[3]){let s=At[i];s.dead&&(to=to.filter(r=>r.k!==s),Object.assign(s,{dead:!1,floating:!1,spin:0}),s.show(!0)),s.x=e[1],s.z=e[2],s.y=0,s.fling=null}else x0(i,0,0)}),x.J?.length&&DE(x.J),ca(x.next<x.R?x.next:x.T===1?Kr(x.R):0),fc={},en()&&x.act===re()){Ft.turn();try{navigator.vibrate?.(40)}catch{}}ye||Be.publish({aim:{k:gn(),a:{},l:!1}}),x.T===1&&x.rd===1&&(oc=999,S0=Re()),x.T===1&&yc("Round "+x.rd,"First to "+t.win,1.5)}if(x.ph==="slide"){eo.forEach(e=>{e.k.riding&&(e.k.riding=!1,e.k.y=0)}),cc=x,xe=Ko(x),Yr=0,j.mode="slide",ca(0),$l(x.I),af(x.K),Ql(x.wt,x.w),Gy(),At.forEach((e,i)=>{e.effect((x.F||[]).includes(i)?"stone":""),e.bigTo=1}),Sa.clear(),gc=x.P.map(e=>[e[1],e[2]]);for(let[e,i,s]of x.U||[]){i===Ur&&(At[e].bigTo=1.75),i===vs&&(At[e].ringOn=!0),At[e]?.effect(i===zl?"ghost":i===Zi?"stone":"");let r=x.pl[x.P[e][0]];Cn(i===$i&&x.P[s]?`${r.n} swapped with ${x.pl[x.P[s][0]].n}`:`${r.n} used ${bn[i].name}`),Ft.power()}ar=xe.B.filter(e=>!e.ball&&e.on&&Math.hypot(e.x-x.P[e.i][1],e.z-x.P[e.i][2])>.01).map((e,i)=>({k:At[e.i],c:new mt(Mn[e.o]),x0:x.P[e.i][1],z0:x.P[e.i][2],x1:e.x,z1:e.z,up:i%2?1.5:2.3})),lr=ar.length?xc:0,ar.forEach(e=>L1(e.x0,e.z0,xc+.25)),lr&&Ft.swap(),Zr.forEach(e=>Bt.remove(e)),Zr=xe.B.filter(e=>e.ball).map(e=>{let i=zm();return i.position.set(e.x,.36,e.z),i.b=e,Bt.add(i),i}),Ft.go()}if(x.ph==="round"||x.ph==="over"){if(xe=null,$l([]),Qp(null),x.rp&&cc?.id===x.id&&cc.rd===x.rd&&OE()){n0(),io(),F("turn").textContent="Instant replay",F("turn").style.color="#fff";return}x_()}n0(),io(),v_()}var xc=1.15,ar=[],lr=0,zE=()=>(x.U||[]).some(n=>n[1]===$i&&n[2]>=0)?xc:0;function BE(n,t){lr-=t;let e=xc-lr,i=Math.min(1,Math.max(0,(e-.22)/(xc-.3))),s=i*i*(3-2*i),r=Math.sin(i*Math.PI);At.forEach(o=>{if(o.dead)return;let a=ar.find(f=>f.k===o);if(!a){o.pose(n,t);return}let c=a.x1-a.x0,l=a.z1-a.z0,h=Math.hypot(c,l)||1,u=r*Math.min(1.1,.35+h*.12);if(o.x=a.x0+c*s-l/h*u,o.z=a.z0+l*s+c/h*u,o.y=r*a.up,a.yaw??=o.yaw,o.yaw=a.yaw+(e<.22?e*e*40:1.94+s*12.566),e<.22&&(o.sv-=t*40),o.pose(n,t),i>0&&i<1)for(let f=0;f<2;f++)Math.random()<t*55&&D1(o.x,o.y+.6,o.z,a.c)}),lr<=0&&(ar.forEach(o=>{o.k.x=o.x1,o.k.z=o.z1,o.k.y=0,o.k.bonk(6),o.k.dizzy=.9,pn(o.x1,o.z1,0,0,22,1.7)}),Ft.thud(7),j.shake=Math.max(j.shake,.1),ar=[],gc=xe.B.map(o=>[o.x,o.z]))}function OE(){let n=Ko(cc),t=null,e=0;for(;!n.done;)for(jo(n);e<n.events.length;e++){let i=n.events[e];i.k==="fall"&&!i.b.ball&&(t={t:n.t,x:i.b.x,z:i.b.z})}if(!t)return!1;for(ar=[],lr=0,fn={end:t.t+.55,hit:t.t},xe=Ko(cc);xe.t<t.t-1&&!xe.done;)jo(xe);return xe.events.length=0,Yr=0,to=[],At.forEach((i,s)=>{let r=xe.B[s];r.on&&(Object.assign(i,{dead:!1,floating:!1,y:0,spin:0,x:r.x,z:r.z,cheer:0}),i.show(!0))}),gc=xe.B.map(i=>[i.x,i.z]),j.mode="replay",j.focus=[t.x*.92,t.z*.92],j.az=Math.atan2(t.z,t.x)+.75,ca(0),Ft.rewind(),!0}function kE(){fn=null,xe=null,j.mode="slide",j.az=Ua(Math.max(0,re()),x.pl.length),F("turn").textContent="",x_()}function x_(){{let n=x.set;At.forEach((s,r)=>{s.effect(""),s.bigTo=1,s.scared=0,s.cheer=x.P[r][3]&&x.W>=0&&An(x.P[r][0])===An(x.W)?1:0}),x.P.forEach((s,r)=>s[3]||x0(r,0,0)),ca(0);let t=x.pl[x.W],e=t&&(n.team?Ru[x.W%2].n:t.n),i=[...x.pl].sort((s,r)=>r.k-s.k)[0];if(x.ph==="over"){Jl(0,0,160);let s=y_();yc(e+" wins!",i.k?`Most knockouts: ${i.n}, ${i.k}`:"",0,!0),F("banU").textContent=s,F("banU").hidden=!s,Ft.win()}else t&&Jl(0,0,50),yc(t?e+" takes it":"Everybody\u2019s wet",t?`${t.s} of ${n.win}`:"No point this round",3.6)}}var Km=()=>[...Pu,...Lu.map(n=>[n[0],n[1]+" scarf",n[2]]),...Du,...Iu.map(n=>[n[0],n[0]+" dance",n[1]])].sort((n,t)=>n[2]-t[2]);function y_(){let n=re();if(n<0||An(n)!==An(x.W))return"";let t=o0()+1;Ne(localStorage,"lf-wins",t);let e=Km().filter(s=>s[2]===t),i=Km().find(s=>s[2]>t);return __(),e.length&&setTimeout(Ft.win,900),e.length?"Unlocked: "+e.map(s=>s[1]).join(", ")+"!":i?`${i[1]} unlocks in ${i[2]-t} more ${i[2]-t===1?"win":"wins"}`:""}var Vy;function yc(n,t,e,i){F("banH").textContent=n,F("banP").textContent=t,F("banB").hidden=!i,F("banU").hidden=!0,F("ban").hidden=!1,clearTimeout(Vy),e&&(Vy=setTimeout(()=>F("ban").hidden=!0,e*1e3))}function Cn(n){let t=document.createElement("div");for(t.textContent=n,F("feed").append(t),setTimeout(()=>t.remove(),3600);F("feed").children.length>3;)F("feed").firstChild.remove()}var Ea={};try{Ea=JSON.parse(Ne(localStorage,"lf-riv")||"{}")}catch{}function VE(n,t){if(ye||n.b||t.b)return;let e=n.n+">"+t.n;Ea[e]=(Ea[e]||0)+1,Ne(localStorage,"lf-riv",JSON.stringify(Ea))}function GE(){let n=x.pl.filter(e=>!e.b).map(e=>e.n),t=[];return n.forEach((e,i)=>n.slice(i+1).forEach(s=>{let r=Ea[e+">"+s]||0,o=Ea[s+">"+e]||0;r+o&&t.push([r+o,r===o?`${e} and ${s} are tied on dunks, ${r} each`:r>o?`${e} leads ${s} on dunks, ${r} to ${o}`:`${s} leads ${e} on dunks, ${o} to ${r}`])})),t.sort((e,i)=>i[0]-e[0]).slice(0,3).map(e=>e[1])}var La=[],Wm={},Xm={},HE={color:"#ffd23f",icon:'<path d="M12 3.200c-3.700 0-6.200 2.200-6.300 5.500h3.500c.1-1.500 1.100-2.500 2.700-2.500 1.500 0 2.500.8 2.500 2 0 1.100-.6 1.700-2 2.600-1.700 1-2.300 2-2.200 3.900v.5h3.400v-.4c0-1.200.5-1.700 1.900-2.600 1.600-1 2.600-2.200 2.600-4.200 0-2.900-2.500-4.800-6.100-4.800z"/><circle cx="11.900" cy="18.900" r="2.200"/>'},WE={color:"#fff",icon:'<path d="M3 10.500h8v2.300l-4.600 5.200H11V20.500H3v-2.300L7.600 13H3zM12.500 3.500H21v2.400l-4.900 5.600H21V14h-8.500v-2.400L17.400 6H12.500z"/>'};function jm(n,t){let e=n==="z"?WE:n==="?"?HE:bn[n],i=n+(t?"on":"");if(Wm[i])return Wm[i];let s=document.createElement("canvas");s.width=s.height=128;let r=s.getContext("2d"),o=new Dn(s),a=new Image;return o.colorSpace=Ge,r.fillStyle=t?"#125c78":"#0b2b3c",r.beginPath(),r.arc(64,64,58,0,7),r.fill(),r.lineWidth=t?13:7,r.strokeStyle=t?"#ffc51f":"#fff",r.stroke(),a.onload=()=>{r.drawImage(a,28,28,72,72),o.needsUpdate=!0},a.src="data:image/svg+xml,"+encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="96" height="96" viewBox="0 0 24 24" fill="${e.color}">${e.icon}</svg>`),Wm[i]=new Ri({map:o,transparent:!0,depthWrite:!1,depthTest:!1,toneMapped:!1,fog:!1})}function y0(n,t){if(!x.set.spy||x.P[n]?.[0]===re())return!1;if(x.set.spy===1)return!0;let e=7;for(let i of x.id+x.rd+"."+n+"."+t)e=e*31+i.charCodeAt(0)|0;return(e>>>3)%2===0}function XE(n,t,e){let i=At[n];if(!i)return;let s=new Ii(jm(t));s.renderOrder=9,s.visible=!1,Bt.add(s),La.push({s,k:i,t:-e})}function Bf(n,t){if(n<0||!Iu[t])return;let e=x?.ph==="lobby",i=e?[qe[n]]:At.filter((o,a)=>x?.P[a]?.[0]===n),s=i.filter(o=>o&&!o.dead),r=e?0:Math.atan2(Math.cos(j.az),Math.sin(j.az));i[0]&&((s.length?s:i).forEach(o=>o.emote(t,r)),Ft.dance(t))}function qE(){if(!(!x||ye))for(let n of On()){let t=n.em;if(!t||Xm[n.pid]===t.n)continue;let e=!(n.pid in Xm);Xm[n.pid]=t.n,!(e&&Math.abs(Date.now()-t.n)>5e3)&&Bf(x.pl.findIndex(i=>i.id===n.pid),t.i|0)}}function __(){let n=o0();F("tray").replaceChildren(...Iu.map(([t,e],i)=>{let s=document.createElement("button"),r=document.createElement("img"),o=document.createElement("span"),a=e>n;return r.src=`tex/dance${i}.webp?v=24`,r.alt="",o.textContent=a?e+" wins":t,s.append(r,o),s.className=a?"lock":"",s.setAttribute("aria-label",a?`${t}, unlocks at ${e} wins`:t),s.onclick=()=>{if(a){Ft.tick();return}F("tray").hidden=!0,Bf(re(),i),By={n:Date.now(),i},ye||Be.publish({em:By})},s}))}__();for(let n of["emo","emoL"]){let t=document.createElement("img");t.src="tex/dance0.webp?v=24",t.alt="",F(n).append(t),F(n).onclick=()=>{ro(),F("tray").hidden=!F("tray").hidden}}addEventListener("pointerdown",n=>{!F("tray").hidden&&!n.target.closest("#tray,#emo,#emoL")&&(F("tray").hidden=!0)});function Gy(){let n=F("wind");if(n.hidden=!x.wt,!!x.wt)if(x.w){let t=j.az,e=[-Math.cos(t),-Math.sin(t)],i=[-e[1],e[0]],s=Math.atan2(x.w[0]*i[0]+x.w[1]*i[1],x.w[0]*e[0]+x.w[1]*e[1]);n.innerHTML='<svg viewBox="0 0 24 24" fill="#fff"><path d="M12 2l6 8h-4v12h-4V10H6z"/></svg><span>Wind</span>',n.firstChild.style.transform=`rotate(${s}rad)`}else n.textContent="Blizzard"}var hc=0,Df=(n,t)=>{let e=document.createElement("div");if(e.innerHTML=`<svg viewBox="0 0 24 24" fill="${bn[n].color}">${bn[n].icon}</svg>`,t){let i=document.createElement("b");i.textContent=bn[n].name,e.append(i)}return e};function v_(){if(hc)return;let n=re(),t=x&&x.ph!=="lobby"&&x.ph!=="over"&&n>=0;F("slot").replaceChildren(...t?x.P.map((e,i)=>e[0]===n&&e[3]&&x.H?.[i]>=0?Df(x.H[i]):null).filter(Boolean):[])}function YE(n){let t=d0(),e=0,i=Df(n);i.className="spin",F("slot").append(i),hc++;let s=setInterval(()=>{if(++e<10){i.firstChild.replaceWith(Df(t.length?t[e%t.length]:n).firstChild),Ft.tick();return}clearInterval(s);let r=Df(n,1);r.className="won",i.replaceWith(r),Ft.pick();try{navigator.vibrate?.(25)}catch{}setTimeout(()=>{hc=Math.max(0,hc-1),v_()},1900)},80)}function ZE(n){if(n.k==="hit"?(At[n.a]?.bonk(n.f),At[n.b]?.bonk(n.f),n.f>3&&Math.random()<.7&&Ft.squeak(n.f)):n.a>=0&&At[n.a]?.bonk(n.f),n.k==="stalk"&&!fn&&gm(n.beast,At[n.i],Ft),n.k==="maul"){let t=At[n.b.i],e=x.pl[n.b.o].n,i=Bl[n.beast];if(n.res==="eaten"&&(t.dead=!0,t.ringOn=!1,t.bigTo=1),fn){n.res==="eaten"&&(t.show(!1),js(t.x,.7,t.z,40));return}xm(n.res),Cn(n.res==="eaten"?`${i} ate ${e}\u2019s penguin`:n.res==="stone"?`${i} broke a tooth on ${e}`:n.res==="ghost"?`${i} bit right through ${e}`:`${i} missed`)}if(n.k==="seal"&&(F1(),Ft.seal(),j.shake=.3),n.k==="save"){pn(n.x,n.z,0,0,24,1.6),yi(n.x,n.z);let t=At[n.b.i];t&&(t.ringOn=!1,t.fling={x:n.x,z:n.z,t:0}),Ft.boing(),fn||Cn("Saved by the life ring!")}if(n.k==="hit"&&n.f>.5&&(pn(n.x,n.z,0,0,Math.min(14,n.f*2|0),Math.min(1.8,n.f/4)),Ft.thud(n.f),j.shake=Math.max(j.shake,Math.min(.16,n.f*.016))),n.k==="blast"){of(n.x,n.z),Ft.blast(),j.shake=Math.max(j.shake,.26),j.dv-=.7;try{navigator.vibrate?.(40)}catch{}}if(n.k==="boing"&&(V1(n.x,n.z),pn(n.x,n.z,0,0,6),Ft.boing(),j.shake=Math.max(j.shake,.06)),n.k==="pick"){A1(n.x,n.z),Ft.box();let t=y0(n.i,n.p);n.p===vs&&!t&&At[n.i]&&(At[n.i].ringOn=!0),fn||(n.o===re()&&YE(n.p),XE(n.i,t?"?":n.p,n.o===re()?.8:.45),n.o!==re()&&Cn(t?`${x.pl[n.o].n} got something\u2026`:`${x.pl[n.o].n} got ${bn[n.p].name}`))}if(n.k==="rock"&&(pn(n.x,n.z,0,0,8),Ft.thud(n.f*.8)),n.k==="fall"&&!n.b.ball){if(x0(n.b.i,n.b.vx,n.b.vz),Ft.fall(),fn)return;let t=x.pl[n.b.o],e=x.pl[n.by],i=e&&An(n.by)!==An(n.b.o);i&&(VE(e,t),e.b&&Math.random()<.5&&setTimeout(()=>x&&Bf(n.by,Ta([0,2])),500)),t.b&&Math.random()<.35&&setTimeout(()=>x&&Bf(n.b.o,1),900),Cn(i?`${e.n} dunked ${t.n}`:`${t.n} slipped off`)}}var Ds=[],M_=(()=>{let n=new Vn;return n.moveTo(-.1,.62),n.lineTo(-.15,1),n.lineTo(-.36,1),n.lineTo(0,1.5),n.lineTo(.36,1),n.lineTo(.15,1),n.lineTo(.1,.62),new gs(n).rotateX(Math.PI/2)})(),zi;function $E(n){for(;Ds.length<=n;){let t=new Et(M_.clone(),new fe({color:"#fff",side:be,transparent:!0,opacity:.93,depthWrite:!1,toneMapped:!1}));t.renderOrder=4,t.position.y=.03,Bt.add(t),Ds.push(t)}return Ds[n]}var JE=new Wi(Zt.penguinR-.07,Zt.penguinR+.03,40).rotateX(-Math.PI/2),Sa=new Map;function _0(n,t,e){let i=[gn(),n,e,t].join();if(Sa.has(i))return Sa.get(i);Sa.size>40&&Sa.clear();let s=e===Tp?Zt.speedBoost:e===Zi?Zt.stoneSpeed:1,r=Ko({...x,P:x.P.map((c,l)=>[c[0],c[1],c[2],l===n?1:0]),A:x.P.map((c,l)=>l===n?[t[0]*s,t[1]*s]:0),S:[],K:[],I:[],L:[],Z:null,U:e===Ur||e===Zi?[[n,e]]:[]});for(r.rocks=[];!r.done;)jo(r);let o=r.B[n],a={x:o.x,z:o.z,off:!o.on};return Sa.set(i,a),a}function qm(n,t,e,i,s,r=-1,o=-1){let a=$E(n),c=Math.hypot(i[0],i[1]);if(a.visible=c>.6,a.spot||=(()=>{let g=new Et(JE,new fe({transparent:!0,opacity:.95,depthWrite:!1,toneMapped:!1}));return g.renderOrder=4,g.position.y=.034,Bt.add(g),g})(),a.spot.visible=a.visible&&r>=0,!a.visible)return;let l=o===$i?x.P[p0(r,i)]:null,h=l?{x:l[1],z:l[2],swap:!0}:r>=0?_0(r,i,o):{x:t+i[0]*c/(1.4*Qo(x.set)),z:e+i[1]*c/(1.4*Qo(x.set))},u=Math.max(.75,Math.hypot(h.x-t,h.z-e)),f=a.geometry.attributes.position,d=M_.attributes.position;for(let g=0;g<f.count;g++){let y=d.getZ(g);f.setZ(g,u<1.5?y*u/1.5:y>=.99?y-1.5+u:y)}f.needsUpdate=!0,a.geometry.boundingSphere=null,a.frustumCulled=!1,a.position.set(t,.035,e),a.rotation.y=Math.atan2(h.x-t,h.z-e),a.material.color.set(s),a.spot.position.x=h.x,a.spot.position.z=h.z,a.spot.material.color.set(h.swap?"#c9a5ff":h.off&&Re()%.5<.25?"#ffffff":s),a.spot.scale.setScalar(h.swap?1.5+.15*Math.sin(Re()*7):h.off?1.25:1),h.swap&&(a.material.color.set("#c9a5ff"),t0.push(h)),a.off=h.off}var Of=n=>Oi[n]?x.H?.[n]??-1:-1,Uf=[],t0=[],b_=0,wn=null,Da=F("view");Da.addEventListener("click",n=>{if(!qe.length)return;ro();let t=Fy(n.clientX,n.clientY,qe);t?.k?Ft.dance(t.m):t&&Ft.thud(4)});Da.addEventListener("pointerdown",n=>{if(ro(),x?.ph==="card"&&!vi){let r=hf(n.clientX,n.clientY);r&&by(r[0],r[1])&&wc({d:1});return}if(vi||x?.ph!=="aim"||Oe||!dc(re()))return;let t=hf(n.clientX,n.clientY);if(!t)return;let e=re(),i=null,s=2.2;hr(e)?x.P.forEach((r,o)=>{if(r[0]!==e||!r[3])return;let a=Math.hypot(r[1]-t[0],r[2]-t[1]);a<s&&(s=a,i=o)}):Math.hypot(Fs(e)[0]-t[0],Fs(e)[1]-t[1])<3&&(i="s"),i!==null&&(wn={i,id:n.pointerId,x:n.clientX,y:n.clientY,moved:!1},Da.setPointerCapture(n.pointerId),n.preventDefault())});Da.addEventListener("pointermove",n=>{if(!wn||n.pointerId!==wn.id||x?.ph!=="aim")return;if(!wn.moved){if(Math.hypot(n.clientX-wn.x,n.clientY-wn.y)<9)return;wn.moved=!0,en()&&(Ue={})}let t=hf(n.clientX,n.clientY);if(!t)return;let e=wn.i==="s",[i,s]=e?Fs(re()):[x.P[wn.i][1],x.P[wn.i][2]],r=t[0]-i,o=t[1]-s,a=Math.hypot(r,o),c=Math.min(Zt.launch,Math.sqrt(2*Qo(x.set)*(e?.7:1)*a*1.25));Ue[wn.i]=a<.6?[0,0]:[ve(r/a*c),ve(o/a*c)],io(),Re()-b_>.4&&Sc()});var S_=n=>{if(wn&&n.pointerId===wn.id){let t=wn;wn=null,!t.moved&&t.i!=="s"&&n.type==="pointerup"&&x.H?.[t.i]>=0?v0(t.i):(Sc(),io())}};Da.addEventListener("pointerup",S_);Da.addEventListener("pointercancel",S_);function QE(){At.forEach((n,t)=>{let e=Of(t);n.effect(e===zl?"ghost":e===Zi||(x.F||[]).includes(t)?"stone":""),n.bigTo=e===Ur?1.75:1})}function v0(n,t=!Oi[n]){x?.ph!=="aim"||Oe||!(x.H?.[n]>=0)||x.P[n][0]!==re()||!x.P[n][3]||(t?(Oi[n]=1,Ft.power(),At[n]?.bonk(3)):(delete Oi[n],Ft.tick()),QE(),Sc(),io())}function Sc(){b_=Re(),!ye&&x?.ph==="aim"&&Be.publish({aim:{k:gn(),a:Ue,l:Oe,u:Qr()}})}var e0="";function KE(){let n=F("pows"),t=re(),e=x?.ph==="aim"&&t>=0&&dc(t)&&!Oe,i=e?x.P.map((r,o)=>o).filter(r=>x.P[r][0]===t&&x.P[r][3]&&x.H?.[r]>=0).sort((r,o)=>(x.P[r][1]-x.P[o][1])*Math.sin(j.az)-(x.P[r][2]-x.P[o][2])*Math.cos(j.az)):[],s=i.map(r=>r+"."+x.H[r]+"."+!!Oi[r]).join();n.hidden=!i.length,s!==e0&&(e0=s,n.className=i.length>1?"many":"",n.replaceChildren(...i.map(r=>{let o=x.H[r],a=document.createElement("button"),c=document.createElement("span"),l=document.createElement("small");return a.innerHTML=`<svg viewBox="0 0 24 24" fill="${bn[o].color}">${bn[o].icon}</svg>`,c.textContent=bn[o].name,l.textContent=Oi[r]?"On. Tap to cancel":i.length>1?"Tap to use":bn[o].blurb,c.append(l),a.append(c),a.setAttribute("aria-pressed",!!Oi[r]),a.onclick=()=>v0(r),a})))}F("bLock").onclick=()=>{vi||x?.ph!=="aim"||en()&&Oe||(Oe=!Oe,wn=null,Sc(),Ft.tick(),io(),Oe&&(cr()?Zf():u0()))};function io(){if(!x)return;KE();let n=re(),t=x.ph==="aim",e=F("bLock"),i=en(),s=dc(n),r=Object.values(Ue).some(h=>h[0]||h[1]);e.hidden=!t||!s||i&&Oe,e.classList.toggle("quiet",i&&!r),e.textContent=i?r?"Launch":"Skip my turn":Oe?"Change my aim":"Lock in",F("turn").textContent=t&&i?s?"Your turn":x.pl[x.act].n+"\u2019s turn":"",F("turn").style.color=t&&i?`color-mix(in srgb, ${Mn[x.act]} 45%, white)`:"",e.style.background=Oe?"rgba(6,28,40,.8)":"",e.style.color=Oe?"#fff":"";let o=h=>!!(Ue[h]&&(Ue[h][0]||Ue[h][1])),a=Qr().find(h=>!a_.includes(x.H?.[h])&&!o(h))??-1,c=Qr().find(h=>x.H?.[h]===$i&&o(h))??-1,l=t?s&&!Oe&&a>=0?`${bn[x.H[a]].name} is on. Now aim that penguin.`:s&&!Oe&&c>=0?`You\u2019ll trade places with ${x.pl[x.P[p0(c,Ue[c])]?.[0]]?.n||"nobody"}.`:s&&!Oe&&r&&Object.keys(Ue).some(h=>h!=="s"&&(Ue[h][0]||Ue[h][1])&&Of(+h)!==$i&&_0(+h,Ue[h],Of(+h)).off)?"Flashing ring: that one slides off the edge!":n<0?"You\u2019ll float in at the start of the next turn.":i&&!s?"":i&&Oe?"Away you go\u2026":i&&hr(n)&&!r?"Drag from a penguin to where it should land":Oe?"Locked in. Waiting for the others.":hr(n)?r?x.rd===1&&x.T<=x.pl.length?"The dashed ring breaks next.":"":"Drag from a penguin to where it should land":"You\u2019re out. Drag your snowball to throw it!":"";F("hint").textContent!==l&&(F("hint").textContent=l)}function n0(){if(x.C&&x.ph!=="lobby")return N_();let n=F("chips");n.className="x n"+x.pl.length,n.replaceChildren(...x.pl.map((t,e)=>{let i=document.createElement("div"),s=document.createElement("b"),r=document.createElement("span");return i.className=(t.id===Ie?"me ":"")+(x.ph==="aim"&&en()&&x.act===e?"up ":"")+(x.P.length&&!hr(e)?"out":""),i.style.setProperty("--c",Mn[e]),s.textContent=t.s,r.textContent=t.id===Ie?"You":Ns(t)?"away":t.n,Ns(t)&&(i.className+=" zz"),i.append(s,r),i.setAttribute("aria-label",`${t.n}, ${t.s} ${t.s===1?"round":"rounds"} won`),i}))}function kf(n){n!=="lobby"&&b0(!1),n==="hud"&&!F("fit").hidden&&M0(!1),F("hud").hidden!==(n!=="hud")&&(F("tray").hidden=!0),n!=="hud"&&(Ql(0),F("wind").hidden=!0);for(let t of["home","lobby","hud"])F(t).hidden=t!==n;n!=="hud"&&(F("ban").hidden=!0),n==="home"&&(j.mode="home",i0(!0),$f(),Cf(!0))}var w_=[["size","Floe size",80,130,5,"%"],["slip","Slipperiness",0,100,5,""],["bnc","Bounce",0,100,5,""],["melt","Melt speed",0,25,1,"%"],["time","Aim time",5,40,5,"s"],["win","Rounds to win",1,7,1,""]];F("maps").append(...nn.map((n,t)=>{let e=document.createElement("button");e.style.backgroundImage=`linear-gradient(transparent,rgba(3,25,38,.75)),url(tex/${n.sky}_t.jpg?v=24)`,e.append(n.name);let i=document.createElement("span");return i.textContent=n.blurb,e.append(i),e.onclick=()=>Qn({map:t}),e}));F("sl").append(...w_.map(([n,t,e,i,s,r])=>{let o=document.createElement("label");o.className=["time","win"].includes(n)?"sl":"sl so",o.append(t),n==="time"&&o.firstChild.replaceWith(Object.assign(document.createElement("span"),{className:"so",textContent:"Aim time"}),Object.assign(document.createElement("span"),{className:"co",textContent:"Turn time"}));let a=Object.assign(document.createElement("input"),{type:"range",min:e,max:i,step:s,id:"s-"+n}),c=document.createElement("output");return a.oninput=()=>{c.textContent=a.value+r},a.onchange=()=>Qn({[n]:+a.value}),o.append(a,c),o}));F("games").append(...kx.map((n,t)=>{let e=document.createElement("button");return e.className="seg",e.innerHTML=t?`<i>${[0,1,3].map(i=>`<em>${wm(i)}</em>`).join("")}</i>`:'<i><img src="tex/dance4.webp?v=24" alt=""></i>',e.append(n),e.onclick=()=>{Qn({game:t}),Ft.pick()},e}));function Qn(n){x?.ph==="lobby"&&(Ne(localStorage,"lf-set5",JSON.stringify({...x.set,...n})),Xf("set",n))}var sc=(n,t,e)=>{let i=F(n);i.setAttribute("aria-checked",!!t),i.onclick=e};F("pws").append(...bn.map((n,t)=>{let e=document.createElement("button");e.className="tg",e.id="pw"+t,e.setAttribute("role","switch"),e.innerHTML=`<svg viewBox="0 0 24 24" fill="${n.color}">${n.icon}</svg>`;let i=document.createElement("span"),s=document.createElement("small");return i.textContent=n.name,s.textContent=n.blurb,i.append(s),e.append(i,document.createElement("u")),e}));for(let[n,t,e]of[["gores",Vx,"gore"],["spies",Wx,"spy"],["lens",["Short","Medium","Long"],"len"]])F(n).append(...t.map((i,s)=>{let r=document.createElement("button");return r.className="seg",r.textContent=i,r.onclick=()=>Qn({[e]:s}),r}));F("wxs").append(...Ep.map((n,t)=>{let e=document.createElement("button");return e.className="seg",e.textContent=n,e.onclick=()=>Qn({wx:t}),e}));function T_(){let n=o0(),t=(i,s,r)=>F(i).replaceChildren(...s.map(([o,a,c])=>{let l=document.createElement("button"),h=c>n;if(l.className="seg",l.disabled=h,l.textContent=a,l.setAttribute("aria-pressed",Bi[r]===o),h){let u=document.createElement("small");u.textContent=`${c} win${c>1?"s":""}`,l.append(u)}return l.onclick=()=>{Bi={...Bi,[r]:o},Ne(localStorage,"lf-fit",JSON.stringify(Bi)),Pa(),x?.ph==="lobby"&&re()>=0&&(x.pl[re()]={...x.pl[re()],...vc(Bi)}),$f(),T_();let u=qe[Vf()];u?.bonk(4),u?.emote(r==="x"&&o!=="none"&&o!=="shades"?2:0,0),Ft.box()},l}));t("hats",Pu,"h"),t("scarves",Lu,"p"),t("gears",Du,"x");let e=Km().find(i=>i[2]>n);F("fitN").textContent=`${n} ${n===1?"win":"wins"} on this phone. `+(e?`Next: ${e[1]} at ${e[2]}.`:"You have unlocked everything!")}var Vf=()=>x?.ph==="lobby"?Math.max(0,re()):0;function M0(n){if(F("fit").hidden=!n,F("lobby").style.visibility=F("home").style.visibility=n?"hidden":"",!n){qe.forEach(e=>e.p.g.visible=!e.hidden),j.mode==="dress"&&(j.mode=x?.ph==="lobby"?"lobby":"home");return}T_(),$f();let t=qe[Vf()];j.focus=nc(Vf(),x?.pl?.length||1,x?.ph==="lobby").slice(0,2),j.az=Math.PI/2-.3,j.mode="dress"}F("bFit").onclick=F("bFitH").onclick=()=>{ro(),M0(!0)};F("bFitX").onclick=()=>M0(!1);function b0(n){F("set").hidden=!n,n&&(F("set").scrollTop=0)}F("bSet").onclick=()=>b0(!0);F("bSetX").onclick=F("bSetY").onclick=()=>b0(!1);var Gf=matchMedia("(prefers-reduced-motion:reduce)").matches;function E_(n){[...F("lp").children].forEach((t,e)=>{let i=qe[e];if(!i)return;let s=Ny(e,n),[r,o]=zy(i,s);t.style.transform=`translate(${r.toFixed(1)}px,${o.toFixed(1)}px) translate(-50%,${s?-100:0}%)`})}es.onLeap=()=>{Ft.splash()};es.onSlam=()=>{Ft.blast()};es.onLetter=()=>{Ft.thud(3)};es.onBonk=()=>{Ft.thud(8),j.shake=Math.max(j.shake,.1)};function A_(){F("sign").hidden=F("codeRow").hidden=ye,F("lcode").textContent=Kn,F("bLink").hidden=!!0,F("ltip").hidden=!0,ye||(Ky(Kn),Ne(localStorage,"lf-room",Kn)),F("t1").setAttribute("aria-pressed",en()),F("t0").setAttribute("aria-pressed",!en());let n=x.set.pw.filter(Boolean).length;F("sum").textContent=[nn[x.set.map].name,x.set.team?"teams":"",en()?"take turns":"all at once",x.set.wx?Ep[x.set.wx].toLowerCase():"",x.set.seal?"seal":"",`first to ${x.set.win}`,x.set.pow&&n?`${n} superpower${n>1?"s":""}`:"no superpowers"].filter(Boolean).join(", "),sc("tPow",x.set.pow,()=>Qn({pow:x.set.pow?0:1})),F("riv").replaceChildren(...GE().map(t=>{let e=document.createElement("div");return e.textContent=t,e})),F("riv").hidden=!F("riv").children.length;for(let[t,e]of[["gores","gore"],["spies","spy"],["lens","len"]])[...F(t).children].forEach((i,s)=>i.setAttribute("aria-pressed",s===x.set[e]));sc("tSeal",x.set.seal,()=>Qn({seal:x.set.seal?0:1})),sc("tTeam",x.set.team,()=>Qn({team:x.set.team?0:1})),[...F("wxs").children].forEach((t,e)=>t.setAttribute("aria-pressed",e===x.set.wx)),sc("tGive",x.set.give,()=>Qn({give:x.set.give?0:1})),F("pws").hidden=F("tGive").hidden=!x.set.pow,bn.forEach((t,e)=>sc("pw"+e,x.set.pw[e],()=>Qn({pw:x.set.pw.map((i,s)=>s===e?i?0:1:i)}))),x.set.gore&&x.set.game<2&&jl(),document.body.dataset.game=x.set.game,[...F("games").children].forEach((t,e)=>t.setAttribute("aria-pressed",e===x.set.game)),x.set.game&&(F("sum").textContent=[`first to ${x.set.win} ${x.set.win>1?"wins":"win"}`,`${x.set.time} seconds a turn`,x.set.gore?"ultra violence":""].filter(Boolean).join(", ")),$f(),F("lp").replaceChildren(...x.pl.map((t,e)=>{let i=document.createElement("div"),s=document.createElement("span");i.style.setProperty("--c",Mn[e]),t.id===Ie&&(i.className="me"),s.textContent=t.n,i.append(s),x.set.team&&(i.style.setProperty("--t",Ru[e%2].c),i.classList.add("tm"));let r=t.id===Ie?"you":t.b?"bot":Ns(t)?"away":"",o=t.w?t.w+(t.w>1?" wins":" win"):"";if(r||o){let a=document.createElement("small");a.textContent=[r,o].filter(Boolean).join(", "),i.append(a)}return i})),F("bAdd").hidden=x.pl.length>5,F("bLink").classList.toggle("calm",x.pl.filter(t=>!t.b).length>1),E_(x.pl.length),F("bn").textContent=x.set.bots,[...F("maps").children].forEach((t,e)=>t.setAttribute("aria-pressed",e===x.set.map));for(let[t,,,,,e]of w_){let i=F("s-"+t);document.activeElement!==i&&(i.value=x.set[t]),i.nextSibling.textContent=i.value+e}F("bStart").disabled=x.pl.length<2,F("bStart").textContent=x.pl.length<2?"Waiting for players":"Start"}function so(){if(F("home").hidden)return;let n=Ff();F("bInvite").hidden=!n,F("rowCode").hidden=!!n;let t=Ne(localStorage,"lf-room"),e=!n&&/^[A-Z]{4}$/.test(t||"");F("bBack").hidden=!e,F("bBack").textContent="Back to room "+t,F("bCreate").textContent=n||e?"New room":"Start a room",F("bCreate").classList.toggle("gold",!n&&!e),!n&&!F("rowCode").dataset.open&&(F("rowCode").hidden=!0),F("bCode").hidden=!!n||!!F("rowCode").dataset.open,n&&(F("bInvite").textContent=ns?"Joining\u2026":"Join room "+n);for(let s of["bInvite","bBack","bCreate","bJoin"])F(s).disabled=!!ns;let i=Be.peers().filter(s=>s.code&&Yf(s.g)&&s.g.host===s.pid);F("open").replaceChildren(...i.slice(0,4).map(s=>{let r=document.createElement("button"),o=document.createElement("span");return r.append(`Join ${String(s.nick).slice(0,12)}\u2019s game`),o.textContent=s.g.pl.length+" in",r.append(o),r.onclick=()=>Mc(String(s.code)),r}))}F("bBack").onclick=()=>Mc(Ne(localStorage,"lf-room"));F("bInvite").onclick=()=>{Mc(Ff()),so()};addEventListener("hashchange",()=>{x||so()});F("bLink").onclick=async()=>{let n=location.origin+location.pathname+"#"+Kn,t=F("bLink");try{if(navigator.share)return await navigator.share({title:"Pen Island",text:"Come play Pen Island",url:n});await navigator.clipboard.writeText(n),t.textContent="Link copied"}catch(e){if(e?.name==="AbortError")return;t.textContent="Copy it from the address bar"}setTimeout(()=>t.textContent="Send link",2500)};F("t1").onclick=()=>Qn({turns:1});F("t0").onclick=()=>Qn({turns:0});F("nick").onchange=()=>{Ne(localStorage,"lf-nick",r0()),Pa()};F("bCreate").onclick=()=>{Yy(!1)};F("bSolo").onclick=()=>Yy(!0);F("bJoin").onclick=()=>Mc(F("code").value);F("code").onkeydown=n=>{n.key==="Enter"&&Mc(F("code").value)};F("bCode").onclick=()=>{F("rowCode").dataset.open=1,F("rowCode").hidden=!1,F("bCode").hidden=!0,F("code").focus()};F("bAdd").onclick=()=>F("bp").click();F("bLeave").onclick=jy;F("bQuit").onclick=()=>{ur(!1),jy()};F("bStart").onclick=()=>Xf("start");F("bAgain").onclick=()=>Xf("start");F("bRoom").onclick=()=>Xf("room");F("bm").onclick=()=>Qn({bots:Math.max(0,x.set.bots-1)});F("bp").onclick=()=>Qn({bots:Math.min(5,x.pl.filter(n=>!n.b).length+x.set.bots<6?x.set.bots+1:x.set.bots)});var qe=[];function $f(){let n=x?.ph==="lobby";qe.forEach((t,e)=>{let i=n?x.pl[e]:e?{h:["","santa","party","bow","prop","crown"][e],p:["","stripe","dots","solid","check","stripe"][e]}:Bi,s=i?[i.h,i.p,i.x].join():"x";if(t.look0!==s&&i){let o=new or(t.ci,vc(i));Object.assign(o,{x:t.x,y:t.y,z:t.z,fast:t.fast,act:t.act,wait:t.wait,drop:t.drop,yaw:t.yaw,blob:t.blob,ci:t.ci,seed:t.seed,look0:s}),t.dispose(),qe[e]=o}let r=qe[e];if(i&&r.hidden){let o=nc(e,n?x.pl.length:6,n);r.x=o[0]+(o[0]<0?-6:6),r.z=o[1],r.y=0,r.act=0}r.show(!!i),r.blob.visible=!!i})}function i0(n){n&&!qe.length&&(qe=[0,1,2,3,4,5].map(t=>{let e=new or(t),i=x?.ph==="lobby",[s,r]=nc(t,i?x.pl.length:6,i);return e.ci=t,e.blob=sf(),e.x=i||t<2?s+(s<0?-5-t:5+t):s,e.z=r,e.blob.position.set(e.x,.008,r),e.yaw=0,e})),n||(qe.forEach(t=>{t.dispose(),$p(t.blob)}),qe=[])}var En,Aa=Ne(localStorage,"lf-mute")==="1",uc,C_=[["auto","Auto"],["sharp","Sharp"],["smooth","Smooth"]],Hf=Ne(localStorage,"lf-gfx")||"auto",Ca=Ne(localStorage,"lf-fps")==="1",oc=999;function ur(n){F("menu").hidden=!n,F("bQuit").hidden=F("hud").hidden,F("tSnd").setAttribute("aria-checked",!Aa),F("tFps").setAttribute("aria-checked",Ca),F("fps").hidden=!Ca,[...F("gfx").children].forEach((t,e)=>t.setAttribute("aria-pressed",C_[e][0]===Hf)),F("gfxN").textContent={auto:"Looks as good as this phone can run smoothly.",sharp:"Best picture. Older phones may stutter.",smooth:"Fastest. Fewer reflections and softer edges."}[Hf]}F("gfx").append(...C_.map(([n,t])=>{let e=document.createElement("button");return e.className="x seg",e.textContent=t,e.onclick=()=>{Hf=n,Ne(localStorage,"lf-gfx",n),rm(n),ur(!0)},e}));F("tSnd").onclick=()=>{Aa=!Aa,Ne(localStorage,"lf-mute",Aa?"1":"0"),ur(!0)};F("tFps").onclick=()=>{Ca=!Ca,Ne(localStorage,"lf-fps",Ca?"1":"0"),ur(!0)};for(let n of["bMenu","bMenuH","bMenuL"])F(n).innerHTML='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.400" stroke-linecap="round"><path d="M5 7h14M5 12h14M5 17h14"/></svg>',F(n).onclick=()=>{ro(),ur(!0)};F("bMenuX").onclick=()=>ur(!1);F("menu").onclick=n=>{n.target===F("menu")&&ur(!1)};ji.onLevel=n=>Ne(localStorage,"lf-lvl",n);function ro(){try{if(En||=new(window.AudioContext||window.webkitAudioContext),En.resume(),!uc){uc=En.createBuffer(1,En.sampleRate,En.sampleRate);let n=uc.getChannelData(0);for(let t=0;t<n.length;t++)n[t]=Math.random()*2-1}}catch{}}function on(n,t,e,i,s="bandpass",r){if(Aa||!En||!uc)return;let o=En.createBufferSource(),a=En.createBiquadFilter(),c=En.createGain(),l=En.currentTime;o.buffer=uc,a.type=s,a.frequency.setValueAtTime(n,l),r&&a.frequency.exponentialRampToValueAtTime(r,l+e),a.Q.value=t,c.gain.setValueAtTime(i,l),c.gain.exponentialRampToValueAtTime(5e-4,l+e),o.connect(a).connect(c).connect(En.destination),o.start(l,Math.random()*.4,e)}function Ht(n,t,e,i,s=0,r="sine"){if(Aa||!En)return;let o=En.createOscillator(),a=En.createGain(),c=En.currentTime+s;o.type=r,o.frequency.setValueAtTime(n,c),o.frequency.exponentialRampToValueAtTime(t,c+e),a.gain.setValueAtTime(i,c),a.gain.exponentialRampToValueAtTime(5e-4,c+e),o.connect(a).connect(En.destination),o.start(c),o.stop(c+e)}var Ft={dance:n=>{if(n===0)[523,659,784,659,880,784,988,1047,784,1047,1319,1568].forEach((t,e)=>{Ht(t,t,.2,.11,e*.227,"triangle"),e%2===0&&Ht(t/4,t/4.4,.16,.2,e*.227)});else if(n===1){[[392,370],[370,349],[349,330],[330,196]].forEach(([t,e],i)=>Ht(t,e,i===3?.7:.32,.1,i*.36,"sawtooth"));for(let t=0;t<7;t++)Ht(620+t%2*90,420,.15,.08,1.7+t*.17,"triangle")}else if(n===3)Ht(240,980,.5,.13,.35),on(700,.6,.5,.12,"bandpass",2400),Ht(170,60,.14,.3,1.05),Ht(240,1300,.6,.13,1.5),Ht(170,55,.16,.35,2.25),[784,988,1175,1568].forEach(t=>Ht(t,t,.5,.08,2.45,"triangle"));else if(n===4)for(let t=0;t<13;t++)Ht([165,196,220,247][t%4],[165,196,220,247][t%4]*1.5,.16,.13,.2+t*.22,"square"),t%2&&Ht(880,660,.06,.06,.3+t*.22,"triangle");else if(n===5)[[0,185],[.3,185],[.45,208],[.75,247],[1.05,208],[1.2,185],[1.5,185],[1.65,208],[1.95,247]].forEach(([t,e])=>Ht(e,e,.2,.16,.15+t,"sawtooth")),Ht(500,1700,.45,.1,2.35),[659,831,988].forEach(t=>Ht(t,t,.6,.08,2.85,"triangle"));else{for(let t=0;t<12;t++)Ht(t%2?330:220,t%2?495:262,.09,.09,.1+t*.11,"square");Ht(300,1900,1,.1,1.5),[784,988,1175].forEach(t=>Ht(t,t,.5,.09,2.75,"triangle"))}},squeak:n=>Ht(620+Math.random()*500,1300+n*60,.1,.12,0,"triangle"),fall:()=>Ht(1500,300,.55,.13,0,"triangle"),beast:n=>{n===0?(Ht(150,62,.8,.4,0,"sawtooth"),Ht(97,48,.85,.35,.03,"square"),on(480,.7,.8,.55,"lowpass",160)):n===1?(Ht(48,74,.9,.5),on(120,.6,.9,.6,"lowpass",320),Ht(900,2100,.35,.07,.5,"triangle")):(Ht(1900,900,.5,.16,0,"sawtooth"),Ht(2300,1050,.4,.12,.42,"sawtooth"))},chomp:()=>{on(1500,.8,.1,.8,"bandpass",300),on(420,.6,.35,.6,"lowpass",90),Ht(190,45,.2,.5,0,"square");for(let n=0;n<5;n++)Ht(500-n*60,120,.05,.16,.05+n*.055,"square")},burp:()=>{Ht(96,58,.62,.42,0,"sawtooth"),Ht(71,50,.62,.3,.02,"square")},rattle:()=>{for(let n=0;n<9;n++)Ht(1500+Math.random()*900,700,.05,.1,n*.05,"triangle")},clang:()=>{[523,1187,1741,2637].forEach(n=>Ht(n,n*.99,.8,.12,0,"triangle")),on(3e3,1,.08,.5)},whiff:()=>{on(900,.8,.3,.4,"bandpass",2600),Ht(420,160,.4,.14,.1,"triangle")},seal:()=>{Ht(330,210,.22,.3,.05,"sawtooth"),Ht(360,220,.25,.3,.32,"sawtooth"),on(900,.5,.8,.5,"lowpass",250)},box:()=>{on(4200,2,.18,.25),[1047,1319,1568,2093].forEach((n,t)=>Ht(n,n,.1,.08,t*.04))},card:()=>{on(2600,.7,.09,.5,"bandpass",900),Ht(210,120,.06,.22)},deal:()=>on(3400,1.1,.07,.22,"bandpass",1700),rewind:()=>Ht(200,1400,.35,.1,0,"sawtooth"),power:()=>{Ht(300,1200,.28,.13,0,"sawtooth")},swap:()=>{Ht(260,1250,.5,.12,.05,"triangle"),Ht(1250,300,.5,.12,.5,"triangle"),on(500,1.2,1,.22,"bandpass",2600)},blast:()=>{Ht(150,34,.55,.55),on(420,.5,.5,.55,"lowpass",70),on(3200,.8,.22,.2)},arrive:()=>{[659,784,988].forEach((n,t)=>Ht(n,n,.22,.1,t*.1,"triangle")),on(700,.5,.9,.14,"lowpass",240)},wipe:()=>on(900,.6,.42,.13,"bandpass",3600),pick:()=>[880,1175,1568].forEach((n,t)=>Ht(n,n,.14,.1,t*.06)),boing:()=>Ht(180,520,.22,.3,0,"triangle"),thud:n=>{let t=Math.min(.5,n*.05);Ht(170,60,.14,t),on(900,1,.07,t*.7)},splash:()=>{on(1400,.6,.7,.4,"lowpass",300),Ht(300,90,.2,.12)},crack:()=>{for(let n=0;n<5;n++)setTimeout(()=>on(2200+Math.random()*2500,3,.09,.35),n*45+Math.random()*60);Ht(90,40,.5,.3)},go:()=>on(700,.7,.5,.22,"bandpass",2600),turn:()=>{Ht(660,660,.12,.12),Ht(990,990,.2,.12,.11)},tick:()=>Ht(880,700,.06,.12),win:()=>[523,659,784,1047].forEach((n,t)=>Ht(n,n,.35,.13,t*.12,"triangle"))},R_=n=>Array.from({length:n},(t,e)=>{let i=Ua(e,n);return[e,ve(Math.cos(i)*rr),ve(Math.sin(i)*rr),1]}),I_=(n,t)=>({ph:"card",rd:n,T:1,C:ly(t,n-1,Math.random()*1e9|0,Hx[x.set.gore]),P:R_(t),M:null,A:[],S:[],U:[],I:[],K:[],F:[],H:[],J:[],L:[],Z:null,w:null,wt:0,rp:0,W:-1,R0:rr+1.5,R:rr+1.5,next:rr+1.5}),If=[],wa=null,P_=n=>n?.cm&&n.cm.i===x.id+x.rd&&Array.isArray(n.cm.l)?n.cm.l.find(t=>t?.[0]===x.T)?.[1]:null;function L_(n){let t=x;x={...x,C:n,T:x.T+1,M:null,v:x.v+1},$r=!0,no(t)}function wc(n){if(vi||x?.ph!=="card"||x.C.t!==re()||!cr()&&If.some(e=>e[2]===gn()))return;let t=yf(x.C,n);if(!t){Ft.tick();return}if(F("suits").hidden=!0,cr())return U_(t);If=[...If.filter(e=>e[3]===x.id+x.rd).slice(-5),[x.T,n,gn(),x.id+x.rd]],Be.publish({cm:{i:x.id+x.rd,l:If.map(e=>[e[0],e[1]])}}),t.w===void 0?L_(t):document.querySelector(`#hand [data-c="${n.c}"]`)?.classList.add("go")}function D_(n){if(n=h0(n),!ye)for(let t of On()){if(!Ia(t.pid)||n.some(s=>s.id===t.pid))continue;let e={id:t.pid,n:String(t.nick).slice(0,12),h:a0(t.fit?.h),p:l0(t.fit?.p),x:c0(t.fit?.x),w:x.tw?.[t.pid]||0,b:0},i=qy(n,t);if(i>=0)n=n.map((s,r)=>r===i?{...s,...e,w:s.w}:s);else if(n.length<Zt.maxPlayers)n=[...n,{...e,s:0,k:0}];else{let s=n.findIndex(r=>r.b===1);s>=0&&(n=n.map((r,o)=>o===s?{...e,s:r.s,k:r.k}:r))}}return n}function U_(n){let t=h0(x.pl),e={C:n,T:x.T+1,M:null};if(n.w===void 0)return Tn({...e,ph:"card",pl:t});let i=n.w;t[i].s++;let s=t[i].s>=x.set.win,r={...x.tw};s&&(t[i].w=r[t[i].id]=(r[t[i].id]||0)+1),Tn({...e,ph:s?"over":"round",pl:t,tw:r,W:i})}function jE(n){let t=x.C,e=x.pl[t.t],i=r=>{let o=r&&yf(t,r);return o&&U_(o),!!o},s=D_(x.pl);if(s.length>x.pl.length||s.some((r,o)=>r.id!==x.pl[o].id)){let r=t;for(let o=x.pl.length;o<s.length;o++)r=r&&cy(r);if(r)return Tn({pl:s,C:r,P:R_(s.length)})}if(!(n<4.6&&(t.ev.kill??t.ev.maul)!==void 0&&e.b)){if(e.b){n>(x.T===1?2.6:1.25+x.T*7%5*.17)&&i(vm(t));return}if(e.id!==Ie){if(i(P_(On().find(r=>r.pid===e.id))))return;if(n>8&&is(e.id)>2e3)return void i({z:1})}n>(t.dr?Math.min(10,x.set.time):x.set.time)+(e.id===Ie?0:1.2)&&i(t.dr?{k:1}:{d:1})}}function s0(n){let t=x.C,e=re(),i=bc!==x.id+x.rd;for(i&&(xe=null,la(0,rr+1.5,rr+1.5),p_(),Rm(!0),Ql(0),F("wind").hidden=!0,x.set.gore&&jl(),t.x.forEach((s,r)=>{s&&(At[r].dead=!0,At[r].show(!1))})),x.ph!=="over"&&x.ph!=="round"&&(j.mode="cards"),j.az=Ua(Math.max(0,e),x.pl.length);At.length<x.P.length;){let s=m_(x.P[At.length]);s.y=5,Cn(x.pl[At.length-1].n+" sat down"),Ft.arrive()}if(n?.id===x.id&&x.pl.forEach((s,r)=>{if(n.pl[r]&&n.pl[r].id!==s.id){let o=At[r],a=new or(r,vc(s));Object.assign(a,{x:o.x,z:o.z,yaw:o.yaw,y:5}),o.dispose(),At[r]=a,Cn(s.n+" sat down")}}),x.T===1&&i&&n)for(let s=0;s<gf(x.pl.length);s++)x.pl.forEach((r,o)=>{let a=.5+(s*x.pl.length+o)*.055;bf("deck",o,-1,a),o%2===0&&setTimeout(Ft.deal,a*1e3)});else n&&n.id===x.id&&n.rd===x.rd&&n.T!==x.T&&tA(t.ev,n);_y(t,e,At),F_(i&&!!n),N_(),iA(),(x.ph==="round"||x.ph==="over")&&setTimeout(()=>{x?.C===t&&(x.ph==="round"||x.ph==="over")&&eA()},n?750:0)}function tA(n,t){let e=x.pl[n.o]?.n,i=n.o===re(),s=At[n.o],r=i?"You":e,o=(a,c,l=2.3)=>{let h=At[a];h&&Cs(c,h.x*.86,2.5,h.z*.86,l)};if(n.k==="play"){let a=je(n.c),c=x.C;s.sv=3,bf(n.o,"pile",n.c,0,()=>{if(x?.C&&(x.C.p.includes(n.c)||mn(n.c))){if(Ft.card(),mn(n.c)){let l=n.kill??n.maul;l!==void 0&&nA(ma(n.c),l,n.kill!==void 0);return}j.shake=Math.max(j.shake,.04),a===nr&&c.w===void 0&&(o(c.t,`+${c.pd}!`,2.1),Ft.whiff()),a===Vr&&n.skip!==void 0&&(o(n.skip,"SKIP!"),Ft.boing()),a===er&&c.w===void 0&&(o(n.o,c.h.length>2?"REVERSE!":"AGAIN!"),Ft.boing()),c.h[n.o].length===1&&setTimeout(()=>{x?.C&&(o(n.o,"LAST CARD!",2.7),Ft.pick())},a===er?900:60)}}),mn(n.c)&&Cn(`${r} sent ${Bl[ma(n.c)].replace(/^A/,"a")} after ${(n.kill??n.maul)===re()?"you":x.pl[n.kill??n.maul]?.n??"nobody"}!`),a===Yn&&Cn(`${r} called ${hi[n.s].n}`)}if(n.k==="draw"){for(let a=0;a<n.n;a++)bf("deck",n.o,-1,a*.12),setTimeout(Ft.deal,a*120);n.pen&&(Cn(`${r} picked up ${n.n}`),s.emote(1,Math.atan2(Math.cos(j.az),Math.sin(j.az))))}n.k==="nap"&&Cn(`${e} is away, so their turn was skipped`)}function eA(){let n=x.pl[x.W],t=x.W===re();if(!n)return;At.forEach((s,r)=>s.cheer=r===x.W?1:0);let e=x.C.h.map((s,r)=>[x.C.x[r]?0:s.length,r]).sort((s,r)=>r[0]-s[0])[0],i=e[0]?`${e[1]===re()?"You were":x.pl[e[1]].n+" was"} stuck with ${e[0]} card${e[0]>1?"s":""}`:"Everyone else was eaten";if(x.ph==="over"){Jl(0,0,160);let s=y_();yc(t?"You win!":n.n+" wins!",i,0,!0),F("banU").textContent=s,F("banU").hidden=!s,Ft.win()}else Jl(0,0,50),yc(t?"You win the round!":n.n+" wins the round",`${i}. ${n.s} of ${x.set.win} won`,3.6),Ft.pick()}function nA(n,t,e){At[t]&&!At[t].dead&&(wa={b:n,o:t,out:e,t:0})}function N_(){let n=x.C,t=F("chips");t.className="x n"+x.pl.length,t.replaceChildren(...x.pl.map((e,i)=>{let s=document.createElement("div"),r=document.createElement("b"),o=document.createElement("span"),a=Ns(e),c=n.h[i]?.length??0,l=n.x[i];if(s.className=(l?"out ":"")+(e.id===Ie?"me ":"")+(x.ph==="card"&&n.t===i?"up ":"")+(a?"zz ":"")+(c===1?"one":""),s.style.setProperty("--c",Mn[i]),r.textContent=l?"\u2715":c,o.textContent=l?"eaten":e.id===Ie?"You":a?"away":e.n,s.append(r,o),e.s){let h=document.createElement("em");h.textContent=e.s,h.title="rounds won",s.append(h)}return s.setAttribute("aria-label",`${e.n}, ${c} cards, ${e.s} rounds won`),s}))}function iA(){let n=x.C,t=re(),e=x.ph==="card",i=e&&n.t===t,s=i?xf(n):[],r=F("bDraw");F("bLock").hidden=F("pows").hidden=!0,r.hidden=!i,r.classList.toggle("calm",s.length>0),r.textContent=n.pd?`Pick up ${n.pd}`:n.dr?"Keep it":"Draw a card",F("turn").textContent=e?i?"Your turn":x.pl[n.t].n+"\u2019s turn":"",F("turn").style.color=e?`color-mix(in srgb, ${Mn[n.t]} 45%, white)`:"";let o=_m(n),a=je(o)===Yn||mn(o)?hi[n.s].n:`${hi[n.s].n} or ${tc[je(o)]}`;if(F("hint").textContent=e&&n.x[t]?"You were eaten! You\u2019re back next round.":e?t<0?"You\u2019ll be dealt in in a moment.":i?n.pd?s.length?`Pass it on with a 2, or pick up ${n.pd}`:"No 2 to pass it on":n.dr?"That one fits. Play it or keep it.":s.length?`Match ${a}, or play an 8`:`Nothing matches ${a}`:"":"",i&&s0.k!==gn()&&(s0.k=gn(),!n.dr)){Ft.turn();try{navigator.vibrate?.(30)}catch{}}}F("bDraw").onclick=()=>{x?.ph==="card"&&wc(x.C.dr&&!x.C.pd?{k:1}:{d:1})};function F_(n){let t=x.C,e=re(),i=F("hand"),s=e>=0?[...t.h[e]].sort((g,y)=>mn(y)-mn(g)||(je(y)===Yn)-(je(g)===Yn)||ci(g)-ci(y)||je(g)-je(y)):[],r=x.ph==="card"&&t.t===e,o=Math.min(innerWidth,560)-48,a=s.length>14?58:72,c=new Map([...i.children].map(g=>[+g.dataset.c,g])),l=(o-a)/Math.max(1,s.length-1),h=l<25?2:1,u=Math.ceil(s.length/h),f=Math.min(a*.82,(o-a)/Math.max(1,u-1));i.style.height=a*1.4+(h-1)*a*.74+18+"px";let d=0;s.forEach((g,y)=>{let m=h-1-(y/u|0),p=y<u?u:s.length-u,_=y%u,M=_-(p-1)/2,v=c.get(g);c.delete(g);let E=!v;v||(v=document.createElement("button"),v.dataset.c=g,v.className="cd new",v.append(Tm(g,216)),v.setAttribute("aria-label",mn(g)?"Attack: "+Bl[ma(g)]:`${tc[je(g)]} of ${hi[ci(g)].n}`),v.onclick=()=>sA(g),v.style.transitionDelay=n?.75+y*x.pl.length*.055+"s":.28+d++*.12+"s",i.append(v),v.offsetWidth,setTimeout(()=>{v.style.transitionDelay=""},n?2600:900+d*120));let T=r&&pa(t,g);v.style.width=a+"px",v.style.zIndex=y+1;let I=T?-14:0,C=Math.abs(M)**2*(p>1?14/(p/2)**2:0);v.style.setProperty("--at",`translate(${(o/2+M*f-a/2).toFixed(1)}px,${(18+C*.5+I-m*a*.74+(h-1)*a*.74).toFixed(1)}px) rotate(${(M*Math.min(3,26/p)).toFixed(2)}deg)`),E&&requestAnimationFrame(()=>requestAnimationFrame(()=>v.classList.remove("new"))),v.classList.toggle("ok",T),v.classList.toggle("no",r&&!T)}),c.forEach(g=>g.remove()),i.hidden=!s.length}addEventListener("resize",()=>{x?.C&&x.ph!=="lobby"&&F_()});function sA(n){if(x?.ph==="card"){if(x.C.t!==re()||!pa(x.C,n)){Ft.tick();return}if(je(n)!==Yn||x.C.h[x.C.t].length===1)return wc({c:n,s:ci(n)});F("suits").dataset.c=n,F("suits").hidden=!1,Ft.tick()}}F("suits").firstElementChild.append(...hi.map((n,t)=>{let e=document.createElement("button");return e.innerHTML=wm(t),e.append(n.n[0].toUpperCase()+n.n.slice(1)),e.onclick=()=>wc({c:+F("suits").dataset.c,s:t}),e}));F("suits").onclick=n=>{n.target===F("suits")&&(F("suits").hidden=!0)};function rA(n,t){let e=x.C;if((e.t!==re()||x.ph!=="card")&&(F("suits").hidden=!0),At.forEach((i,s)=>{let r=x.P[s];if(!r)return;if(!i.dead){let c=Math.min(1,t*4);i.x+=(r[1]-i.x)*c,i.z+=(r[2]-i.z)*c,i.y>0&&!i.carry&&(i.fv=(i.fv||0)+14*t,i.y-=i.fv*t,i.y<=0&&(i.y=0,i.fv=0,i.bonk(6),pn(i.x,i.z,0,0,14,1.3),Ft.thud(5))),i.yaw+=Hr(Math.atan2(-i.x,-i.z)-i.yaw)*c;let l=At[e.t];i.look=l&&l!==i&&x.ph==="card"?[l.x,l.z]:null}let o=jr[s],a=x.ph==="card"&&e.t===s&&!i.dead;if(o.visible=a,a){o.position.x=i.x,o.position.z=i.z;let c=1.12+.09*Math.sin(n*5);o.scale.set(c,1,c)}}),My(n,t,x.ph==="card"&&e.t===re()&&!xf(e).length),wa){let i=wa,s=At[i.o];i.t+=t,s?i.t>=0&&!i.a?(i.a=1,gm(i.b,s,Ft)):i.t>=kr&&!i.d?(i.d=1,s.dead=!0,s.cheer=0,xm("eaten"),Cn(i.out?`${i.o===re()?"You\u2019re":x.pl[i.o].n+" is"} out for this round`:`${i.o===re()?"You pick":x.pl[i.o].n+" picks"} up 4 and miss${i.o===re()?"":"es"} a turn`)):i.t>kr+3.9&&(wa=null,i.out||(Object.assign(s,{dead:!1,y:6,fv:0,big:1,bigTo:1,spin:0,x:x.P[i.o][1],z:x.P[i.o][2]}),s.show(!0))):wa=null}}var S0=Re();document.addEventListener("visibilitychange",()=>{S0=Re()});var Jr=Re(),Pf=-1,Ym=Re(),Zm=0;function z_(){requestAnimationFrame(z_);let n=Re(),t=Math.min(j.intro<1?.034:.25,n-Jr);Jr=n,_c(n,t)}function oA(n,t,e,i){let s=n.fling;if(!s)return;s.t+=i/.6;let r=Math.min(1,s.t);n.x=s.x+(t-s.x)*r,n.z=s.z+(e-s.z)*r,n.y=4*1.7*r*(1-r),n.lie=Math.min(n.lie,1-r),r===1&&(n.fling=null,n.y=0,n.bonk(6),pn(t,e,0,0,18,1.5),Ft.thud(5))}function _c(n,t){if(vi)return;let e=Math.min(t,.1);if(xe&&lr>0)BE(n,e);else if(xe){for(Yr+=t*(fn?xe.t>fn.hit-.35?.22:.5:1);Yr>=Ms&&!xe.done&&!(fn&&xe.t>=fn.end);)jo(xe),Yr-=Ms;xe.events.splice(0).forEach(ZE),xe.B.forEach(l=>{if(l.ball)return;let h=At[l.i];if(h.dead)return;h.x=l.x+l.vx*Yr,h.z=l.z+l.vz*Yr,oA(h,l.x,l.z,e);let u=Math.hypot(l.vx,l.vz);h.fx==="ghost"&&!l.ghost&&h.effect(""),h.scared=u>.8&&Math.hypot(l.x,l.z)>ts(l.x,l.z)*.84?1:0,h.pose(n,e*(fn?.4:1),l.vx,l.vz);let f=gc[l.i];(f&&Math.hypot(l.x-f[0],l.z-f[1]))>.12&&(h.fx!=="ghost"&&M1(f[0],f[1],l.x,l.z,.5,h.fx==="stone"?.22:.11),gc[l.i]=[l.x,l.z]),Math.hypot(l.vx,l.vz)>2.5&&Math.random()<t*40&&pn(l.x,l.z,-l.vx,-l.vz)}),Zr.forEach(l=>{l.position.set(l.b.x,l.b.on?.36:l.position.y-t*4,l.b.z),l.rotation.x+=l.b.vz*t*2.7,l.rotation.z-=l.b.vx*t*2.7,l.position.y<-1&&(l.visible=!1)}),fn&&(xe.t>=fn.end||xe.done)&&(fn.hold=(fn.hold||0)+t)>1.4&&kE()}else At.forEach((l,h)=>{if(!l.dead){if(l.riding){l.pose(n,e);return}if(x?.ph==="aim"&&(l.scared=x.next<x.R&&!Fn(nn[x.set.map],x.next,l.x,l.z)?.3:0),x?.ph==="aim"&&Ue[h]&&Math.hypot(...Ue[h])>.6){let u=((Math.atan2(...Ue[h])-l.yaw+Math.PI)%6.28318+6.28318)%6.28318-Math.PI;l.yaw+=u*Math.min(1,t*9)}l.pose(n,e)}});eo.length&&UE(n,e),ry(n,e);let i=fn?t*.35:t;to=to.filter(l=>{l.t+=i;let h=l.k;return l.vy-=11*i,h.x+=l.vx*i,h.z+=l.vz*i,h.y+=l.vy*i,NE(h,i),h.spin+=i*2.2,h.y<-.5&&!l.wet&&(l.wet=!0,l.vx*=.3,l.vz*=.3,l.vy*=.35,yi(h.x,h.z),Ft.splash()),h.y<-1.7?(h.floating=!0,h.spin=0,h.lie=0,h.y=-1.5,h.sv=6,yi(h.x,h.z),!1):(h.pose(n,e),!0)}),At.forEach((l,h)=>{if(!l.floating)return;let u=Math.atan2(l.z,l.x),f=Math.hypot(l.x,l.z)<1.8&&nn[x.set.map].hole,d=f?.6:ts(l.x,l.z)+1.15+h%3*.28,g=Math.min(1,t*1.4),y=u+Math.sin(n*.3+h*2)*.02;l.x+=(Math.cos(y)*d-l.x)*g,l.z+=(Math.sin(y)*d-l.z)*g,l.y+=(-.87+.07*Math.sin(n*1.7+h)-l.y)*Math.min(1,t*4),l.yaw+=Hr(Math.atan2(-l.x,-l.z)+Math.sin(n*.4+h)*.5-l.yaw)*Math.min(1,t*2),l.pose(n,e)}),La=La.filter(l=>{if(l.t+=t,l.t<0)return!0;if(l.s.visible=!0,l.t>1.7)return Bt.remove(l.s),!1;let h=Math.min(1,l.t*7)*(1+1.2*Math.max(0,.25-l.t))*Math.min(1,(1.7-l.t)*5)*(j.mode==="aim"?1.25:.95);return l.s.scale.setScalar(Math.max(.01,h)),l.s.position.set(l.k.x,Math.max(0,l.k.y)+1.9+Math.min(1,l.t*3)*.3,l.k.z),!0});for(let l of qe.length?qe:At){let h=l.bits();h>=0&&Math.random()<t*[9,12,45][h]&&I1(h,l.x,l.y,l.z)}if(qe.length){let l=x?.ph==="lobby",h=l?x.pl.length:6;es(n,e,qe,h,l,Gf),l&&E_(h),j.mode==="dress"&&qe.forEach((u,f)=>{f!==Vf()&&(u.p.g.visible=u.blob.visible=!1)})}let s=xe&&xe.B.reduce((l,h)=>h.on&&Math.hypot(h.vx,h.vz)>(l?Math.hypot(l.vx,l.vz):1)?h:l,null),r=x?.ph==="aim"&&en()&&x.P.findIndex((l,h)=>l[0]===x.act&&l[3]);At.forEach((l,h)=>{l.look=s&&s.i!==h?[s.x,s.z]:r>=0&&r!==!1&&x.P[h]?.[0]!==x.act&&At[r]?[At[r].x,At[r].z]:null;let u=mc[h];u.visible=!l.dead&&!l.riding&&l.fx!=="ghost",u.position.x=l.x,u.position.z=l.z});let o=re(),a=x?.ph==="aim",c=0;if(t0=[],jr.forEach((l,h)=>{if(l.visible=!!x&&(a||!!xe)&&!At[h].dead&&!At[h].riding,l.visible){l.position.x=At[h].x,l.position.z=At[h].z;let u=a&&x.P[h][0]===(en()?x.act:o)&&!Oe,f=(u?Oi[h]?1.2+.1*Math.sin(n*7):1.06+.07*Math.sin(n*4):1)*At[h].big;l.scale.set(f,1,f)}}),a&&o>=0){let l=Oe?"#ffffff":Mn[o];if(x.P.forEach((h,u)=>{h[0]===o&&h[3]&&Ue[u]&&qm(c++,h[1],h[2],Ue[u],l,u,Of(u))}),!hr(o)&&dc(o)&&!(en()&&Oe)){zi||=(Bt.add(zi=zm()),zi),zi.visible=!0;let[h,u]=Fs(o);zi.position.set(h,.3+.05*Math.sin(n*2),u),Ue.s&&qm(c++,h,u,Ue.s,l)}else zi&&(zi.visible=!1)}else zi&&(zi.visible=!1);if(a&&en()&&x.act!==o){let l=On().find(h=>h.pid===x.pl[x.act].id)?.aim;if(l?.k===gn())for(let h in l.a||{}){let u=pc(l.a[h]),f=h==="s"?Fs(x.act):x.P[h]?.[3]&&x.P[h][0]===x.act?[x.P[h][1],x.P[h][2]]:null;f&&qm(c++,f[0],f[1],u,Mn[x.act],h==="s"?-1:+h)}}for(;c<Ds.length;c++)Ds[c].visible=!1,Ds[c].spot&&(Ds[c].spot.visible=!1);{let l=0,h=(u,f,d,g,y,m)=>{let p=Uf[l]||=(()=>{let _=new Ii(jm(u));return _.renderOrder=9,Bt.add(_),_})();l++,p.material=jm(u,f),p.visible=!0,p.scale.setScalar(m),p.position.set(d,g,y)};a&&x.H&&At.forEach((u,f)=>{let d=x.H[f];if(!(d>=0)||u.dead||u.riding||u.moodT)return;let g=x.P[f][0]===o,y=g&&!!Oi[f];h(y0(f,d)?"?":d,y,u.x,1.75*u.big+.42+(y?.06*Math.sin(n*5):0),u.z,y?1.2+.09*Math.sin(n*5):g?.95:.7)}),(qe.length?qe:At).forEach((u,f)=>{let d=qe.length?f:x?.P[f]?.[0],g=!!x&&Ns(x.pl[d])&&!(qe.length&&x.ph!=="lobby");u.nap=g&&!u.dead,u.nap&&!u.hidden&&h("z",!1,u.x+.3,u.y+2+.1*Math.sin(n*1.6+f),u.z,.62+.06*Math.sin(n*1.6))});for(let u of t0)h($i,!0,u.x,2.75,u.z,1.1);for(;l<Uf.length;l++)Uf[l].visible=!1}if(x?.C&&x.ph!=="lobby"&&rA(n,e),a||x?.ph==="card"){let l=Math.max(0,Math.ceil(x.set.time-(n-Ra)));if(l!==Pf){Pf=l;let h=F("clock");h.hidden=!1,h.textContent=l,h.className=l<=5?"low":"",h.style.setProperty("--p",l/x.set.time),l<=3&&l&&(x.C?x.C.t===o:!Oe&&dc(o))&&Ft.tick()}}else Pf!==-1&&(Pf=-1,F("clock").hidden=!0);F("set").hidden&&cf(n,t),Zm++,n-Ym>1&&(ji.fps=Zm/(n-Ym),Ym=n,Zm=0,x&&x.ph!=="lobby"&&!document.hidden&&n-S0>4&&(oc=Math.min(oc,ji.fps)),Ca&&(F("fps").textContent=Math.round(ji.fps)+" fps"+(oc<999?", lowest "+Math.round(oc):"")))}Be.onChange(()=>{f0(),u0(),x&&cr()&&["aim","lobby","card"].includes(x.ph)&&Zf(),so(),qE()});var ac=window.__load;async function aA(n){wf();let t=0;if(Wl.forEach(e=>e.then(()=>ac.p(.3+.35*++t/Wl.length),()=>{})),ac.p(.3),await Promise.all([...Wl,xy]),rm(Hf,+(Ne(localStorage,"lf-lvl")||NaN)||void 0),la(0,6.6,6.6),kf("home"),ur(!1),!n?.g)try{let e=JSON.parse(Ne(sessionStorage,"lf-g")||"null");e?.code&&e.code===Ff()&&(n={...e,pid:Ie})}catch{}n?.g&&Yf(n.g)&&n.code?(Ie=n.pid,ye=!!n.solo,Kn=n.code,x=n.g,Pa(),no(null)):Pa(),await ef,_c(Re(),0),await Promise.race([Up(),new Promise(e=>setTimeout(e,1200))]).catch(()=>{}),await Z1([...wf(),...ny(),...yy(),Vm,...c1([...wf(),Vm])],e=>ac.p(.65+.35*e)),!x&&!Gf&&(Y1(),Ly()),Jr=Re(),_c(Jr,0),await ac.done(),Jr=Re(),requestAnimationFrame(z_),setInterval(Zf,100),setTimeout(()=>document.body.classList.add("on"),x||Gf?0:2300),Be.ready.then(e=>{zf(e?Ff()?"Type your name, then join.":"2 to 6 players, each on their own phone.":"Practice works here. To link phones, open this page signed in to Claude."),so()}),setTimeout(lA,14e3)}async function lA(){try{"serviceWorker"in navigator&&(await navigator.serviceWorker.register("sw.js"),await navigator.serviceWorker.ready,navigator.serviceWorker.controller||await new Promise(t=>{navigator.serviceWorker.addEventListener("controllerchange",t,{once:!0}),setTimeout(t,3e3)}))}catch{}let n=new Set([Hl("dusk"),Hl("night"),...performance.getEntriesByType("resource").map(t=>t.name).filter(t=>t.startsWith(location.origin)&&/\?v=\d+$/.test(t))]);for(let t of n){for(;x&&x.ph!=="lobby";)await new Promise(e=>setTimeout(e,4e3));try{await fetch(t)}catch{}}}var Nf=window.claude?.hot;Nf?.snapshot?.(()=>({g:x,code:Kn,solo:ye,pid:Ie}));var Hy=n=>aA(n).catch(t=>{console.error(t),ac.fail()});Nf?.ready?Nf.ready(Hy):Hy(Nf?.data);window.__lf={move:wc,think:vm,get pid(){return Ie},get g(){return x},draw:_c,stats:ji,view:j,set aims(n){Ue=n,Sc(),io()},get sim(){return xe},get demos(){return qe},get pens(){return At},get guess(){return $r},give:n=>v0(n,!0),tick:Zf,get aims(){return Ue},landing:_0,get use(){return Qr()},get arrows(){return Ds.filter(n=>n.visible).map(n=>[n.spot.position.x,n.spot.position.z])},get rings(){return jr.map(n=>[n.visible,n.position.x,n.position.z])},get bub(){return La.length}};
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2025 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/

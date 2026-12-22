var n0=0,Kf=1,i0=2;var Al=1,s0=2,ns=3,_s=0,$n=1,zt=2,Ss=0,Ar=1,Cl=2,Qf=3,jf=4,r0=5,Qs=100,o0=101,a0=102,l0=103,c0=104,h0=200,u0=201,f0=202,d0=203,Xc=204,qc=205,p0=206,m0=207,g0=208,x0=209,y0=210,_0=211,v0=212,M0=213,b0=214,Mh=0,bh=1,wh=2,Cr=3,Sh=4,Th=5,Eh=6,Ah=7,ed=0,w0=1,S0=2,Ts=0,T0=1,E0=2,A0=3,Ch=4,C0=5,R0=6,P0=7;var td=300,Lr=301,Dr=302,Vo=303,Rh=304,Rl=306,Ki=1e3,Ks=1001,Yc=1002,ni=1003,I0=1004;var Pl=1005;var Zn=1006,Ph=1007;var is=1008;var Gi=1009,nd=1010,id=1011,Ho=1012,Ih=1013,nr=1014,Vi=1015,Wo=1016,zh=1017,Lh=1018,Xo=1020,sd=35902,rd=35899,od=1021,ad=1022,Ei=1023,Eo=1026,qo=1027,Dh=1028,Uh=1029,ld=1030,Nh=1031;var Fh=1033,Il=33776,zl=33777,Ll=33778,Dl=33779,kh=35840,Bh=35841,Oh=35842,Gh=35843,Vh=36196,Hh=37492,Wh=37496,Xh=37808,qh=37809,Yh=37810,Zh=37811,$h=37812,Jh=37813,Kh=37814,Qh=37815,jh=37816,eu=37817,tu=37818,nu=37819,iu=37820,su=37821,ru=36492,ou=36494,au=36495,lu=36283,cu=36284,hu=36285,uu=36286;var $a=2300,Zc=2301,Wc=2302,kf=2400,Bf=2401,Of=2402;var z0=3200,L0=3201;var cd=0,D0=1,Es="",Zt="srgb",Rr="srgb-linear",Ja="linear",Ft="srgb";var Er=7680;var Gf=519,U0=512,N0=513,F0=514,hd=515,k0=516,B0=517,O0=518,G0=519,$c=35044,ud=35048;var fd="300 es",ki=2e3,Ka=2001;var vs=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){let i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){let i=this._listeners;if(i===void 0)return;let s=i[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let i=t[e.type];if(i!==void 0){e.target=this;let s=i.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}},Gn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Sm=1234567,Xa=Math.PI/180,Ao=180/Math.PI;function Ji(){let n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Gn[n&255]+Gn[n>>8&255]+Gn[n>>16&255]+Gn[n>>24&255]+"-"+Gn[e&255]+Gn[e>>8&255]+"-"+Gn[e>>16&15|64]+Gn[e>>24&255]+"-"+Gn[t&63|128]+Gn[t>>8&255]+"-"+Gn[t>>16&255]+Gn[t>>24&255]+Gn[i&255]+Gn[i>>8&255]+Gn[i>>16&255]+Gn[i>>24&255]).toLowerCase()}function dt(n,e,t){return Math.max(e,Math.min(t,n))}function dd(n,e){return(n%e+e)%e}function Sy(n,e,t,i,s){return i+(n-e)*(s-i)/(t-e)}function Ty(n,e,t){return n!==e?(t-n)/(e-n):0}function qa(n,e,t){return(1-t)*n+t*e}function Ey(n,e,t,i){return qa(n,e,1-Math.exp(-t*i))}function Ay(n,e=1){return e-Math.abs(dd(n,e*2)-e)}function Cy(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*(3-2*n))}function Ry(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*n*(n*(n*6-15)+10))}function Py(n,e){return n+Math.floor(Math.random()*(e-n+1))}function Iy(n,e){return n+Math.random()*(e-n)}function zy(n){return n*(.5-Math.random())}function Ly(n){n!==void 0&&(Sm=n);let e=Sm+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Dy(n){return n*Xa}function Uy(n){return n*Ao}function Ny(n){return(n&n-1)===0&&n!==0}function Fy(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function ky(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function By(n,e,t,i,s){let r=Math.cos,o=Math.sin,a=r(t/2),l=o(t/2),c=r((e+i)/2),h=o((e+i)/2),u=r((e-i)/2),f=o((e-i)/2),d=r((i-e)/2),g=o((i-e)/2);switch(s){case"XYX":n.set(a*h,l*u,l*f,a*c);break;case"YZY":n.set(l*f,a*h,l*u,a*c);break;case"ZXZ":n.set(l*u,l*f,a*h,a*c);break;case"XZX":n.set(a*h,l*g,l*d,a*c);break;case"YXY":n.set(l*d,a*h,l*g,a*c);break;case"ZYZ":n.set(l*g,l*d,a*h,a*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Fi(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function Nt(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}var Yo={DEG2RAD:Xa,RAD2DEG:Ao,generateUUID:Ji,clamp:dt,euclideanModulo:dd,mapLinear:Sy,inverseLerp:Ty,lerp:qa,damp:Ey,pingpong:Ay,smoothstep:Cy,smootherstep:Ry,randInt:Py,randFloat:Iy,randFloatSpread:zy,seededRandom:Ly,degToRad:Dy,radToDeg:Uy,isPowerOfTwo:Ny,ceilPowerOfTwo:Fy,floorPowerOfTwo:ky,setQuaternionFromProperEuler:By,normalize:Nt,denormalize:Fi},J=class n{constructor(e=0,t=0){n.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6],this.y=s[1]*t+s[4]*i+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=dt(this.x,e.x,t.x),this.y=dt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=dt(this.x,e,t),this.y=dt(this.y,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(dt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(dt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*i-o*s+e.x,this.y=r*s+o*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Ms=class{constructor(e=0,t=0,i=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=s}static slerpFlat(e,t,i,s,r,o,a){let l=i[s+0],c=i[s+1],h=i[s+2],u=i[s+3],f=r[o+0],d=r[o+1],g=r[o+2],x=r[o+3];if(a===0){e[t+0]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u;return}if(a===1){e[t+0]=f,e[t+1]=d,e[t+2]=g,e[t+3]=x;return}if(u!==x||l!==f||c!==d||h!==g){let m=1-a,p=l*f+c*d+h*g+u*x,y=p>=0?1:-1,v=1-p*p;if(v>Number.EPSILON){let T=Math.sqrt(v),E=Math.atan2(T,p*y);m=Math.sin(m*E)/T,a=Math.sin(a*E)/T}let _=a*y;if(l=l*m+f*_,c=c*m+d*_,h=h*m+g*_,u=u*m+x*_,m===1-a){let T=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=T,c*=T,h*=T,u*=T}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,i,s,r,o){let a=i[s],l=i[s+1],c=i[s+2],h=i[s+3],u=r[o],f=r[o+1],d=r[o+2],g=r[o+3];return e[t]=a*g+h*u+l*d-c*f,e[t+1]=l*g+h*f+c*u-a*d,e[t+2]=c*g+h*d+a*f-l*u,e[t+3]=h*g-a*u-l*f-c*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,s){return this._x=e,this._y=t,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(i/2),h=a(s/2),u=a(r/2),f=l(i/2),d=l(s/2),g=l(r/2);switch(o){case"XYZ":this._x=f*h*u+c*d*g,this._y=c*d*u-f*h*g,this._z=c*h*g+f*d*u,this._w=c*h*u-f*d*g;break;case"YXZ":this._x=f*h*u+c*d*g,this._y=c*d*u-f*h*g,this._z=c*h*g-f*d*u,this._w=c*h*u+f*d*g;break;case"ZXY":this._x=f*h*u-c*d*g,this._y=c*d*u+f*h*g,this._z=c*h*g+f*d*u,this._w=c*h*u-f*d*g;break;case"ZYX":this._x=f*h*u-c*d*g,this._y=c*d*u+f*h*g,this._z=c*h*g-f*d*u,this._w=c*h*u+f*d*g;break;case"YZX":this._x=f*h*u+c*d*g,this._y=c*d*u+f*h*g,this._z=c*h*g-f*d*u,this._w=c*h*u-f*d*g;break;case"XZY":this._x=f*h*u-c*d*g,this._y=c*d*u-f*h*g,this._z=c*h*g+f*d*u,this._w=c*h*u+f*d*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,s=Math.sin(i);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],s=t[4],r=t[8],o=t[1],a=t[5],l=t[9],c=t[2],h=t[6],u=t[10],f=i+a+u;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(h-l)*d,this._y=(r-c)*d,this._z=(o-s)*d}else if(i>a&&i>u){let d=2*Math.sqrt(1+i-a-u);this._w=(h-l)/d,this._x=.25*d,this._y=(s+o)/d,this._z=(r+c)/d}else if(a>u){let d=2*Math.sqrt(1+a-i-u);this._w=(r-c)/d,this._x=(s+o)/d,this._y=.25*d,this._z=(l+h)/d}else{let d=2*Math.sqrt(1+u-i-a);this._w=(o-s)/d,this._x=(r+c)/d,this._y=(l+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(dt(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let s=Math.min(1,t/i);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,s=e._y,r=e._z,o=e._w,a=t._x,l=t._y,c=t._z,h=t._w;return this._x=i*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-i*c,this._z=r*h+o*c+i*l-s*a,this._w=o*h-i*a-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let i=this._x,s=this._y,r=this._z,o=this._w,a=o*e._w+i*e._x+s*e._y+r*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=i,this._y=s,this._z=r,this;let l=1-a*a;if(l<=Number.EPSILON){let d=1-t;return this._w=d*o+t*this._w,this._x=d*i+t*this._x,this._y=d*s+t*this._y,this._z=d*r+t*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,a),u=Math.sin((1-t)*h)/c,f=Math.sin(t*h)/c;return this._w=o*u+this._w*f,this._x=i*u+this._x*f,this._y=s*u+this._y*f,this._z=r*u+this._z*f,this._onChangeCallback(),this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},z=class n{constructor(e=0,t=0,i=0){n.prototype.isVector3=!0,this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Tm.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Tm.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6]*s,this.y=r[1]*t+r[4]*i+r[7]*s,this.z=r[2]*t+r[5]*i+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*i+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*i+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*i+r[10]*s+r[14])*o,this}applyQuaternion(e){let t=this.x,i=this.y,s=this.z,r=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*s-a*i),h=2*(a*t-r*s),u=2*(r*i-o*t);return this.x=t+l*c+o*u-a*h,this.y=i+l*h+a*c-r*u,this.z=s+l*u+r*h-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*s,this.y=r[1]*t+r[5]*i+r[9]*s,this.z=r[2]*t+r[6]*i+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=dt(this.x,e.x,t.x),this.y=dt(this.y,e.y,t.y),this.z=dt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=dt(this.x,e,t),this.y=dt(this.y,e,t),this.z=dt(this.z,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(dt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,s=e.y,r=e.z,o=t.x,a=t.y,l=t.z;return this.x=s*l-r*a,this.y=r*o-i*l,this.z=i*a-s*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return ff.copy(this).projectOnVector(e),this.sub(ff)}reflect(e){return this.sub(ff.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(dt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,s=this.z-e.z;return t*t+i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let s=Math.sin(t)*e;return this.x=s*Math.sin(i),this.y=Math.cos(t)*e,this.z=s*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},ff=new z,Tm=new Ms,at=class n{constructor(e,t,i,s,r,o,a,l,c){n.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,o,a,l,c)}set(e,t,i,s,r,o,a,l,c){let h=this.elements;return h[0]=e,h[1]=s,h[2]=a,h[3]=t,h[4]=r,h[5]=l,h[6]=i,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,o=i[0],a=i[3],l=i[6],c=i[1],h=i[4],u=i[7],f=i[2],d=i[5],g=i[8],x=s[0],m=s[3],p=s[6],y=s[1],v=s[4],_=s[7],T=s[2],E=s[5],P=s[8];return r[0]=o*x+a*y+l*T,r[3]=o*m+a*v+l*E,r[6]=o*p+a*_+l*P,r[1]=c*x+h*y+u*T,r[4]=c*m+h*v+u*E,r[7]=c*p+h*_+u*P,r[2]=f*x+d*y+g*T,r[5]=f*m+d*v+g*E,r[8]=f*p+d*_+g*P,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8];return t*o*h-t*a*c-i*r*h+i*a*l+s*r*c-s*o*l}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],u=h*o-a*c,f=a*l-h*r,d=c*r-o*l,g=t*u+i*f+s*d;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/g;return e[0]=u*x,e[1]=(s*c-h*i)*x,e[2]=(a*i-s*o)*x,e[3]=f*x,e[4]=(h*t-s*l)*x,e[5]=(s*r-a*t)*x,e[6]=d*x,e[7]=(i*l-c*t)*x,e[8]=(o*t-i*r)*x,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*o+c*a)+o+e,-s*c,s*l,-s*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(df.makeScale(e,t)),this}rotate(e){return this.premultiply(df.makeRotation(-e)),this}translate(e,t){return this.premultiply(df.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<9;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}},df=new at;function pd(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function Qa(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function V0(){let n=Qa("canvas");return n.style.display="block",n}var Em={};function Co(n){n in Em||(Em[n]=!0,console.warn(n))}function H0(n,e,t){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:i()}}setTimeout(r,t)})}var Am=new at().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Cm=new at().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Oy(){let n={enabled:!0,workingColorSpace:Rr,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===Ft&&(s.r=ys(s.r),s.g=ys(s.g),s.b=ys(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Ft&&(s.r=To(s.r),s.g=To(s.g),s.b=To(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Es?Ja:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return Co("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),n.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return Co("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),n.colorSpaceToWorking(s,r)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[Rr]:{primaries:e,whitePoint:i,transfer:Ja,toXYZ:Am,fromXYZ:Cm,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Zt},outputColorSpaceConfig:{drawingBufferColorSpace:Zt}},[Zt]:{primaries:e,whitePoint:i,transfer:Ft,toXYZ:Am,fromXYZ:Cm,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Zt}}}),n}var At=Oy();function ys(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function To(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var ao,Jc=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{ao===void 0&&(ao=Qa("canvas")),ao.width=e.width,ao.height=e.height;let s=ao.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),i=ao}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Qa("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let s=i.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=ys(r[o]/255)*255;return i.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(ys(t[i]/255)*255):t[i]=ys(t[i]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Gy=0,Ro=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Gy++}),this.uuid=Ji(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(pf(s[o].image)):r.push(pf(s[o]))}else r=pf(s);i.url=r}return t||(e.images[this.uuid]=i),i}};function pf(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Jc.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Vy=0,mf=new z,En=class n extends vs{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=Ks,s=Ks,r=Zn,o=is,a=Ei,l=Gi,c=n.DEFAULT_ANISOTROPY,h=Es){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Vy++}),this.uuid=Ji(),this.name="",this.source=new Ro(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new J(0,0),this.repeat=new J(1,1),this.center=new J(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new at,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(mf).x}get height(){return this.source.getSize(mf).y}get depth(){return this.source.getSize(mf).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let i=e[t];if(i===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==td)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Ki:e.x=e.x-Math.floor(e.x);break;case Ks:e.x=e.x<0?0:1;break;case Yc:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Ki:e.y=e.y-Math.floor(e.y);break;case Ks:e.y=e.y<0?0:1;break;case Yc:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};En.DEFAULT_IMAGE=null;En.DEFAULT_MAPPING=td;En.DEFAULT_ANISOTROPY=1;var jt=class n{constructor(e=0,t=0,i=0,s=1){n.prototype.isVector4=!0,this.x=e,this.y=t,this.z=i,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,s){return this.x=e,this.y=t,this.z=i,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*i+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*i+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*i+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*i+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,s,r,l=e.elements,c=l[0],h=l[4],u=l[8],f=l[1],d=l[5],g=l[9],x=l[2],m=l[6],p=l[10];if(Math.abs(h-f)<.01&&Math.abs(u-x)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+x)<.1&&Math.abs(g+m)<.1&&Math.abs(c+d+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let v=(c+1)/2,_=(d+1)/2,T=(p+1)/2,E=(h+f)/4,P=(u+x)/4,A=(g+m)/4;return v>_&&v>T?v<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(v),s=E/i,r=P/i):_>T?_<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(_),i=E/s,r=A/s):T<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(T),i=P/r,s=A/r),this.set(i,s,r,t),this}let y=Math.sqrt((m-g)*(m-g)+(u-x)*(u-x)+(f-h)*(f-h));return Math.abs(y)<.001&&(y=1),this.x=(m-g)/y,this.y=(u-x)/y,this.z=(f-h)/y,this.w=Math.acos((c+d+p-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=dt(this.x,e.x,t.x),this.y=dt(this.y,e.y,t.y),this.z=dt(this.z,e.z,t.z),this.w=dt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=dt(this.x,e,t),this.y=dt(this.y,e,t),this.z=dt(this.z,e,t),this.w=dt(this.w,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(dt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Kc=class extends vs{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Zn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new jt(0,0,e,t),this.scissorTest=!1,this.viewport=new jt(0,0,e,t);let s={width:e,height:t,depth:i.depth},r=new En(s);this.textures=[];let o=i.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview}_setTextureOptions(e={}){let t={minFilter:Zn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=i,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new Ro(s)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Qi=class extends Kc{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},ja=class extends En{constructor(e=null,t=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=ni,this.minFilter=ni,this.wrapR=Ks,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Qc=class extends En{constructor(e=null,t=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=ni,this.minFilter=ni,this.wrapR=Ks,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var ji=class{constructor(e=new z(1/0,1/0,1/0),t=new z(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(Di.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(Di.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=Di.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let r=i.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,Di):Di.fromBufferAttribute(r,o),Di.applyMatrix4(e.matrixWorld),this.expandByPoint(Di);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),xc.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),xc.copy(i.boundingBox)),xc.applyMatrix4(e.matrixWorld),this.union(xc)}let s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Di),Di.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Ua),yc.subVectors(this.max,Ua),lo.subVectors(e.a,Ua),co.subVectors(e.b,Ua),ho.subVectors(e.c,Ua),Xs.subVectors(co,lo),qs.subVectors(ho,co),br.subVectors(lo,ho);let t=[0,-Xs.z,Xs.y,0,-qs.z,qs.y,0,-br.z,br.y,Xs.z,0,-Xs.x,qs.z,0,-qs.x,br.z,0,-br.x,-Xs.y,Xs.x,0,-qs.y,qs.x,0,-br.y,br.x,0];return!gf(t,lo,co,ho,yc)||(t=[1,0,0,0,1,0,0,0,1],!gf(t,lo,co,ho,yc))?!1:(_c.crossVectors(Xs,qs),t=[_c.x,_c.y,_c.z],gf(t,lo,co,ho,yc))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Di).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Di).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(fs[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),fs[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),fs[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),fs[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),fs[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),fs[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),fs[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),fs[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(fs),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},fs=[new z,new z,new z,new z,new z,new z,new z,new z],Di=new z,xc=new ji,lo=new z,co=new z,ho=new z,Xs=new z,qs=new z,br=new z,Ua=new z,yc=new z,_c=new z,wr=new z;function gf(n,e,t,i,s){for(let r=0,o=n.length-3;r<=o;r+=3){wr.fromArray(n,r);let a=s.x*Math.abs(wr.x)+s.y*Math.abs(wr.y)+s.z*Math.abs(wr.z),l=e.dot(wr),c=t.dot(wr),h=i.dot(wr);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var Hy=new ji,Na=new z,xf=new z,bs=class{constructor(e=new z,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):Hy.setFromPoints(e).getCenter(i);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,i.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Na.subVectors(e,this.center);let t=Na.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),s=(i-this.radius)*.5;this.center.addScaledVector(Na,s/i),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(xf.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Na.copy(e.center).add(xf)),this.expandByPoint(Na.copy(e.center).sub(xf))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},ds=new z,yf=new z,vc=new z,Ys=new z,_f=new z,Mc=new z,vf=new z,Po=class{constructor(e=new z,t=new z(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,ds)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=ds.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(ds.copy(this.origin).addScaledVector(this.direction,t),ds.distanceToSquared(e))}distanceSqToSegment(e,t,i,s){yf.copy(e).add(t).multiplyScalar(.5),vc.copy(t).sub(e).normalize(),Ys.copy(this.origin).sub(yf);let r=e.distanceTo(t)*.5,o=-this.direction.dot(vc),a=Ys.dot(this.direction),l=-Ys.dot(vc),c=Ys.lengthSq(),h=Math.abs(1-o*o),u,f,d,g;if(h>0)if(u=o*l-a,f=o*a-l,g=r*h,u>=0)if(f>=-g)if(f<=g){let x=1/h;u*=x,f*=x,d=u*(u+o*f+2*a)+f*(o*u+f+2*l)+c}else f=r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*l)+c;else f=-r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*l)+c;else f<=-g?(u=Math.max(0,-(-o*r+a)),f=u>0?-r:Math.min(Math.max(-r,-l),r),d=-u*u+f*(f+2*l)+c):f<=g?(u=0,f=Math.min(Math.max(-r,-l),r),d=f*(f+2*l)+c):(u=Math.max(0,-(o*r+a)),f=u>0?r:Math.min(Math.max(-r,-l),r),d=-u*u+f*(f+2*l)+c);else f=o>0?-r:r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(yf).addScaledVector(vc,f),d}intersectSphere(e,t){ds.subVectors(e.center,this.origin);let i=ds.dot(this.direction),s=ds.dot(ds)-i*i,r=e.radius*e.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=i-o,l=i+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,s,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return c>=0?(i=(e.min.x-f.x)*c,s=(e.max.x-f.x)*c):(i=(e.max.x-f.x)*c,s=(e.min.x-f.x)*c),h>=0?(r=(e.min.y-f.y)*h,o=(e.max.y-f.y)*h):(r=(e.max.y-f.y)*h,o=(e.min.y-f.y)*h),i>o||r>s||((r>i||isNaN(i))&&(i=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(e.min.z-f.z)*u,l=(e.max.z-f.z)*u):(a=(e.max.z-f.z)*u,l=(e.min.z-f.z)*u),i>l||a>s)||((a>i||i!==i)&&(i=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,t)}intersectsBox(e){return this.intersectBox(e,ds)!==null}intersectTriangle(e,t,i,s,r){_f.subVectors(t,e),Mc.subVectors(i,e),vf.crossVectors(_f,Mc);let o=this.direction.dot(vf),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Ys.subVectors(this.origin,e);let l=a*this.direction.dot(Mc.crossVectors(Ys,Mc));if(l<0)return null;let c=a*this.direction.dot(_f.cross(Ys));if(c<0||l+c>o)return null;let h=-a*Ys.dot(vf);return h<0?null:this.at(h/o,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Dt=class n{constructor(e,t,i,s,r,o,a,l,c,h,u,f,d,g,x,m){n.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,o,a,l,c,h,u,f,d,g,x,m)}set(e,t,i,s,r,o,a,l,c,h,u,f,d,g,x,m){let p=this.elements;return p[0]=e,p[4]=t,p[8]=i,p[12]=s,p[1]=r,p[5]=o,p[9]=a,p[13]=l,p[2]=c,p[6]=h,p[10]=u,p[14]=f,p[3]=d,p[7]=g,p[11]=x,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,i=e.elements,s=1/uo.setFromMatrixColumn(e,0).length(),r=1/uo.setFromMatrixColumn(e,1).length(),o=1/uo.setFromMatrixColumn(e,2).length();return t[0]=i[0]*s,t[1]=i[1]*s,t[2]=i[2]*s,t[3]=0,t[4]=i[4]*r,t[5]=i[5]*r,t[6]=i[6]*r,t[7]=0,t[8]=i[8]*o,t[9]=i[9]*o,t[10]=i[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,s=e.y,r=e.z,o=Math.cos(i),a=Math.sin(i),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){let f=o*h,d=o*u,g=a*h,x=a*u;t[0]=l*h,t[4]=-l*u,t[8]=c,t[1]=d+g*c,t[5]=f-x*c,t[9]=-a*l,t[2]=x-f*c,t[6]=g+d*c,t[10]=o*l}else if(e.order==="YXZ"){let f=l*h,d=l*u,g=c*h,x=c*u;t[0]=f+x*a,t[4]=g*a-d,t[8]=o*c,t[1]=o*u,t[5]=o*h,t[9]=-a,t[2]=d*a-g,t[6]=x+f*a,t[10]=o*l}else if(e.order==="ZXY"){let f=l*h,d=l*u,g=c*h,x=c*u;t[0]=f-x*a,t[4]=-o*u,t[8]=g+d*a,t[1]=d+g*a,t[5]=o*h,t[9]=x-f*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){let f=o*h,d=o*u,g=a*h,x=a*u;t[0]=l*h,t[4]=g*c-d,t[8]=f*c+x,t[1]=l*u,t[5]=x*c+f,t[9]=d*c-g,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){let f=o*l,d=o*c,g=a*l,x=a*c;t[0]=l*h,t[4]=x-f*u,t[8]=g*u+d,t[1]=u,t[5]=o*h,t[9]=-a*h,t[2]=-c*h,t[6]=d*u+g,t[10]=f-x*u}else if(e.order==="XZY"){let f=o*l,d=o*c,g=a*l,x=a*c;t[0]=l*h,t[4]=-u,t[8]=c*h,t[1]=f*u+x,t[5]=o*h,t[9]=d*u-g,t[2]=g*u-d,t[6]=a*h,t[10]=x*u+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Wy,e,Xy)}lookAt(e,t,i){let s=this.elements;return mi.subVectors(e,t),mi.lengthSq()===0&&(mi.z=1),mi.normalize(),Zs.crossVectors(i,mi),Zs.lengthSq()===0&&(Math.abs(i.z)===1?mi.x+=1e-4:mi.z+=1e-4,mi.normalize(),Zs.crossVectors(i,mi)),Zs.normalize(),bc.crossVectors(mi,Zs),s[0]=Zs.x,s[4]=bc.x,s[8]=mi.x,s[1]=Zs.y,s[5]=bc.y,s[9]=mi.y,s[2]=Zs.z,s[6]=bc.z,s[10]=mi.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,o=i[0],a=i[4],l=i[8],c=i[12],h=i[1],u=i[5],f=i[9],d=i[13],g=i[2],x=i[6],m=i[10],p=i[14],y=i[3],v=i[7],_=i[11],T=i[15],E=s[0],P=s[4],A=s[8],M=s[12],b=s[1],R=s[5],L=s[9],F=s[13],V=s[2],O=s[6],H=s[10],K=s[14],U=s[3],q=s[7],re=s[11],ce=s[15];return r[0]=o*E+a*b+l*V+c*U,r[4]=o*P+a*R+l*O+c*q,r[8]=o*A+a*L+l*H+c*re,r[12]=o*M+a*F+l*K+c*ce,r[1]=h*E+u*b+f*V+d*U,r[5]=h*P+u*R+f*O+d*q,r[9]=h*A+u*L+f*H+d*re,r[13]=h*M+u*F+f*K+d*ce,r[2]=g*E+x*b+m*V+p*U,r[6]=g*P+x*R+m*O+p*q,r[10]=g*A+x*L+m*H+p*re,r[14]=g*M+x*F+m*K+p*ce,r[3]=y*E+v*b+_*V+T*U,r[7]=y*P+v*R+_*O+T*q,r[11]=y*A+v*L+_*H+T*re,r[15]=y*M+v*F+_*K+T*ce,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[12],o=e[1],a=e[5],l=e[9],c=e[13],h=e[2],u=e[6],f=e[10],d=e[14],g=e[3],x=e[7],m=e[11],p=e[15];return g*(+r*l*u-s*c*u-r*a*f+i*c*f+s*a*d-i*l*d)+x*(+t*l*d-t*c*f+r*o*f-s*o*d+s*c*h-r*l*h)+m*(+t*c*u-t*a*d-r*o*u+i*o*d+r*a*h-i*c*h)+p*(-s*a*h-t*l*u+t*a*f+s*o*u-i*o*f+i*l*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],u=e[9],f=e[10],d=e[11],g=e[12],x=e[13],m=e[14],p=e[15],y=u*m*c-x*f*c+x*l*d-a*m*d-u*l*p+a*f*p,v=g*f*c-h*m*c-g*l*d+o*m*d+h*l*p-o*f*p,_=h*x*c-g*u*c+g*a*d-o*x*d-h*a*p+o*u*p,T=g*u*l-h*x*l-g*a*f+o*x*f+h*a*m-o*u*m,E=t*y+i*v+s*_+r*T;if(E===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let P=1/E;return e[0]=y*P,e[1]=(x*f*r-u*m*r-x*s*d+i*m*d+u*s*p-i*f*p)*P,e[2]=(a*m*r-x*l*r+x*s*c-i*m*c-a*s*p+i*l*p)*P,e[3]=(u*l*r-a*f*r-u*s*c+i*f*c+a*s*d-i*l*d)*P,e[4]=v*P,e[5]=(h*m*r-g*f*r+g*s*d-t*m*d-h*s*p+t*f*p)*P,e[6]=(g*l*r-o*m*r-g*s*c+t*m*c+o*s*p-t*l*p)*P,e[7]=(o*f*r-h*l*r+h*s*c-t*f*c-o*s*d+t*l*d)*P,e[8]=_*P,e[9]=(g*u*r-h*x*r-g*i*d+t*x*d+h*i*p-t*u*p)*P,e[10]=(o*x*r-g*a*r+g*i*c-t*x*c-o*i*p+t*a*p)*P,e[11]=(h*a*r-o*u*r-h*i*c+t*u*c+o*i*d-t*a*d)*P,e[12]=T*P,e[13]=(h*x*s-g*u*s+g*i*f-t*x*f-h*i*m+t*u*m)*P,e[14]=(g*a*s-o*x*s-g*i*l+t*x*l+o*i*m-t*a*m)*P,e[15]=(o*u*s-h*a*s+h*i*l-t*u*l-o*i*f+t*a*f)*P,this}scale(e){let t=this.elements,i=e.x,s=e.y,r=e.z;return t[0]*=i,t[4]*=s,t[8]*=r,t[1]*=i,t[5]*=s,t[9]*=r,t[2]*=i,t[6]*=s,t[10]*=r,t[3]*=i,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,s))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),s=Math.sin(t),r=1-i,o=e.x,a=e.y,l=e.z,c=r*o,h=r*a;return this.set(c*o+i,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+i,h*l-s*o,0,c*l-s*a,h*l+s*o,r*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,s,r,o){return this.set(1,i,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,i){let s=this.elements,r=t._x,o=t._y,a=t._z,l=t._w,c=r+r,h=o+o,u=a+a,f=r*c,d=r*h,g=r*u,x=o*h,m=o*u,p=a*u,y=l*c,v=l*h,_=l*u,T=i.x,E=i.y,P=i.z;return s[0]=(1-(x+p))*T,s[1]=(d+_)*T,s[2]=(g-v)*T,s[3]=0,s[4]=(d-_)*E,s[5]=(1-(f+p))*E,s[6]=(m+y)*E,s[7]=0,s[8]=(g+v)*P,s[9]=(m-y)*P,s[10]=(1-(f+x))*P,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,i){let s=this.elements,r=uo.set(s[0],s[1],s[2]).length(),o=uo.set(s[4],s[5],s[6]).length(),a=uo.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],Ui.copy(this);let c=1/r,h=1/o,u=1/a;return Ui.elements[0]*=c,Ui.elements[1]*=c,Ui.elements[2]*=c,Ui.elements[4]*=h,Ui.elements[5]*=h,Ui.elements[6]*=h,Ui.elements[8]*=u,Ui.elements[9]*=u,Ui.elements[10]*=u,t.setFromRotationMatrix(Ui),i.x=r,i.y=o,i.z=a,this}makePerspective(e,t,i,s,r,o,a=ki,l=!1){let c=this.elements,h=2*r/(t-e),u=2*r/(i-s),f=(t+e)/(t-e),d=(i+s)/(i-s),g,x;if(l)g=r/(o-r),x=o*r/(o-r);else if(a===ki)g=-(o+r)/(o-r),x=-2*o*r/(o-r);else if(a===Ka)g=-o/(o-r),x=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=u,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,i,s,r,o,a=ki,l=!1){let c=this.elements,h=2/(t-e),u=2/(i-s),f=-(t+e)/(t-e),d=-(i+s)/(i-s),g,x;if(l)g=1/(o-r),x=o/(o-r);else if(a===ki)g=-2/(o-r),x=-(o+r)/(o-r);else if(a===Ka)g=-1/(o-r),x=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=u,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=g,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<16;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}},uo=new z,Ui=new Dt,Wy=new z(0,0,0),Xy=new z(1,1,1),Zs=new z,bc=new z,mi=new z,Rm=new Dt,Pm=new Ms,Bi=class n{constructor(e=0,t=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,s=this._order){return this._x=e,this._y=t,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let s=e.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],h=s[9],u=s[2],f=s[6],d=s[10];switch(t){case"XYZ":this._y=Math.asin(dt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-dt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(dt(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-dt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(dt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-dt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return Rm.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Rm,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Pm.setFromEuler(this),this.setFromQuaternion(Pm,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Bi.DEFAULT_ORDER="XYZ";var Io=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},qy=0,Im=new z,fo=new Ms,ps=new Dt,wc=new z,Fa=new z,Yy=new z,Zy=new Ms,zm=new z(1,0,0),Lm=new z(0,1,0),Dm=new z(0,0,1),Um={type:"added"},$y={type:"removed"},po={type:"childadded",child:null},Mf={type:"childremoved",child:null},cn=class n extends vs{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:qy++}),this.uuid=Ji(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new z,t=new Bi,i=new Ms,s=new z(1,1,1);function r(){i.setFromEuler(t,!1)}function o(){t.setFromQuaternion(i,void 0,!1)}t._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Dt},normalMatrix:{value:new at}}),this.matrix=new Dt,this.matrixWorld=new Dt,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Io,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return fo.setFromAxisAngle(e,t),this.quaternion.multiply(fo),this}rotateOnWorldAxis(e,t){return fo.setFromAxisAngle(e,t),this.quaternion.premultiply(fo),this}rotateX(e){return this.rotateOnAxis(zm,e)}rotateY(e){return this.rotateOnAxis(Lm,e)}rotateZ(e){return this.rotateOnAxis(Dm,e)}translateOnAxis(e,t){return Im.copy(e).applyQuaternion(this.quaternion),this.position.add(Im.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(zm,e)}translateY(e){return this.translateOnAxis(Lm,e)}translateZ(e){return this.translateOnAxis(Dm,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(ps.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?wc.copy(e):wc.set(e,t,i);let s=this.parent;this.updateWorldMatrix(!0,!1),Fa.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ps.lookAt(Fa,wc,this.up):ps.lookAt(wc,Fa,this.up),this.quaternion.setFromRotationMatrix(ps),s&&(ps.extractRotation(s.matrixWorld),fo.setFromRotationMatrix(ps),this.quaternion.premultiply(fo.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Um),po.child=e,this.dispatchEvent(po),po.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent($y),Mf.child=e,this.dispatchEvent(Mf),Mf.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),ps.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),ps.multiply(e.parent.matrixWorld)),e.applyMatrix4(ps),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Um),po.child=e,this.dispatchEvent(po),po.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,s=this.children.length;i<s;i++){let o=this.children[i].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Fa,e,Yy),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Fa,Zy,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t){let i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(e.shapes,u)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(e.materials,this.material[l]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(e.animations,l))}}if(t){let a=o(e.geometries),l=o(e.materials),c=o(e.textures),h=o(e.images),u=o(e.shapes),f=o(e.skeletons),d=o(e.animations),g=o(e.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),u.length>0&&(i.shapes=u),f.length>0&&(i.skeletons=f),d.length>0&&(i.animations=d),g.length>0&&(i.nodes=g)}return i.object=s,i;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let s=e.children[i];this.add(s.clone())}return this}};cn.DEFAULT_UP=new z(0,1,0);cn.DEFAULT_MATRIX_AUTO_UPDATE=!0;cn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Ni=new z,ms=new z,bf=new z,gs=new z,mo=new z,go=new z,Nm=new z,wf=new z,Sf=new z,Tf=new z,Ef=new jt,Af=new jt,Cf=new jt,xs=class n{constructor(e=new z,t=new z,i=new z){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,s){s.subVectors(i,t),Ni.subVectors(e,t),s.cross(Ni);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,i,s,r){Ni.subVectors(s,t),ms.subVectors(i,t),bf.subVectors(e,t);let o=Ni.dot(Ni),a=Ni.dot(ms),l=Ni.dot(bf),c=ms.dot(ms),h=ms.dot(bf),u=o*c-a*a;if(u===0)return r.set(0,0,0),null;let f=1/u,d=(c*l-a*h)*f,g=(o*h-a*l)*f;return r.set(1-d-g,g,d)}static containsPoint(e,t,i,s){return this.getBarycoord(e,t,i,s,gs)===null?!1:gs.x>=0&&gs.y>=0&&gs.x+gs.y<=1}static getInterpolation(e,t,i,s,r,o,a,l){return this.getBarycoord(e,t,i,s,gs)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,gs.x),l.addScaledVector(o,gs.y),l.addScaledVector(a,gs.z),l)}static getInterpolatedAttribute(e,t,i,s,r,o){return Ef.setScalar(0),Af.setScalar(0),Cf.setScalar(0),Ef.fromBufferAttribute(e,t),Af.fromBufferAttribute(e,i),Cf.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(Ef,r.x),o.addScaledVector(Af,r.y),o.addScaledVector(Cf,r.z),o}static isFrontFacing(e,t,i,s){return Ni.subVectors(i,t),ms.subVectors(e,t),Ni.cross(ms).dot(s)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,s){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,i,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Ni.subVectors(this.c,this.b),ms.subVectors(this.a,this.b),Ni.cross(ms).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,s,r){return n.getInterpolation(e,this.a,this.b,this.c,t,i,s,r)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,s=this.b,r=this.c,o,a;mo.subVectors(s,i),go.subVectors(r,i),wf.subVectors(e,i);let l=mo.dot(wf),c=go.dot(wf);if(l<=0&&c<=0)return t.copy(i);Sf.subVectors(e,s);let h=mo.dot(Sf),u=go.dot(Sf);if(h>=0&&u<=h)return t.copy(s);let f=l*u-h*c;if(f<=0&&l>=0&&h<=0)return o=l/(l-h),t.copy(i).addScaledVector(mo,o);Tf.subVectors(e,r);let d=mo.dot(Tf),g=go.dot(Tf);if(g>=0&&d<=g)return t.copy(r);let x=d*c-l*g;if(x<=0&&c>=0&&g<=0)return a=c/(c-g),t.copy(i).addScaledVector(go,a);let m=h*g-d*u;if(m<=0&&u-h>=0&&d-g>=0)return Nm.subVectors(r,s),a=(u-h)/(u-h+(d-g)),t.copy(s).addScaledVector(Nm,a);let p=1/(m+x+f);return o=x*p,a=f*p,t.copy(i).addScaledVector(mo,o).addScaledVector(go,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},W0={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},$s={h:0,s:0,l:0},Sc={h:0,s:0,l:0};function Rf(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}var me=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Zt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,At.colorSpaceToWorking(this,t),this}setRGB(e,t,i,s=At.workingColorSpace){return this.r=e,this.g=t,this.b=i,At.colorSpaceToWorking(this,s),this}setHSL(e,t,i,s=At.workingColorSpace){if(e=dd(e,1),t=dt(t,0,1),i=dt(i,0,1),t===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+t):i+t-i*t,o=2*i-r;this.r=Rf(o,r,e+1/3),this.g=Rf(o,r,e),this.b=Rf(o,r,e-1/3)}return At.colorSpaceToWorking(this,s),this}setStyle(e,t=Zt){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Zt){let i=W0[e.toLowerCase()];return i!==void 0?this.setHex(i,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=ys(e.r),this.g=ys(e.g),this.b=ys(e.b),this}copyLinearToSRGB(e){return this.r=To(e.r),this.g=To(e.g),this.b=To(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Zt){return At.workingToColorSpace(Vn.copy(this),e),Math.round(dt(Vn.r*255,0,255))*65536+Math.round(dt(Vn.g*255,0,255))*256+Math.round(dt(Vn.b*255,0,255))}getHexString(e=Zt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=At.workingColorSpace){At.workingToColorSpace(Vn.copy(this),t);let i=Vn.r,s=Vn.g,r=Vn.b,o=Math.max(i,s,r),a=Math.min(i,s,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let u=o-a;switch(c=h<=.5?u/(o+a):u/(2-o-a),o){case i:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-i)/u+2;break;case r:l=(i-s)/u+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=At.workingColorSpace){return At.workingToColorSpace(Vn.copy(this),t),e.r=Vn.r,e.g=Vn.g,e.b=Vn.b,e}getStyle(e=Zt){At.workingToColorSpace(Vn.copy(this),e);let t=Vn.r,i=Vn.g,s=Vn.b;return e!==Zt?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(e,t,i){return this.getHSL($s),this.setHSL($s.h+e,$s.s+t,$s.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL($s),e.getHSL(Sc);let i=qa($s.h,Sc.h,t),s=qa($s.s,Sc.s,t),r=qa($s.l,Sc.l,t);return this.setHSL(i,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*i+r[6]*s,this.g=r[1]*t+r[4]*i+r[7]*s,this.b=r[2]*t+r[5]*i+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Vn=new me;me.NAMES=W0;var Jy=0,es=class extends vs{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Jy++}),this.uuid=Ji(),this.name="",this.type="Material",this.blending=Ar,this.side=_s,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Xc,this.blendDst=qc,this.blendEquation=Qs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new me(0,0,0),this.blendAlpha=0,this.depthFunc=Cr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Gf,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Er,this.stencilZFail=Er,this.stencilZPass=Er,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==Ar&&(i.blending=this.blending),this.side!==_s&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==Xc&&(i.blendSrc=this.blendSrc),this.blendDst!==qc&&(i.blendDst=this.blendDst),this.blendEquation!==Qs&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==Cr&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Gf&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Er&&(i.stencilFail=this.stencilFail),this.stencilZFail!==Er&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==Er&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(t){let r=s(e.textures),o=s(e.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let s=t.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=t[r].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},It=class extends es{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new me(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Bi,this.combine=ed,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var bn=new z,Tc=new J,Ky=0,Ut=class{constructor(e,t,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Ky++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=$c,this.updateRanges=[],this.gpuType=Vi,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[i+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)Tc.fromBufferAttribute(this,t),Tc.applyMatrix3(e),this.setXY(t,Tc.x,Tc.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)bn.fromBufferAttribute(this,t),bn.applyMatrix3(e),this.setXYZ(t,bn.x,bn.y,bn.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)bn.fromBufferAttribute(this,t),bn.applyMatrix4(e),this.setXYZ(t,bn.x,bn.y,bn.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)bn.fromBufferAttribute(this,t),bn.applyNormalMatrix(e),this.setXYZ(t,bn.x,bn.y,bn.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)bn.fromBufferAttribute(this,t),bn.transformDirection(e),this.setXYZ(t,bn.x,bn.y,bn.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=Fi(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=Nt(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Fi(t,this.array)),t}setX(e,t){return this.normalized&&(t=Nt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Fi(t,this.array)),t}setY(e,t){return this.normalized&&(t=Nt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Fi(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Nt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Fi(t,this.array)),t}setW(e,t){return this.normalized&&(t=Nt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=Nt(t,this.array),i=Nt(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,s){return e*=this.itemSize,this.normalized&&(t=Nt(t,this.array),i=Nt(i,this.array),s=Nt(s,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e*=this.itemSize,this.normalized&&(t=Nt(t,this.array),i=Nt(i,this.array),s=Nt(s,this.array),r=Nt(r,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==$c&&(e.usage=this.usage),e}};var el=class extends Ut{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var tl=class extends Ut{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var Xe=class extends Ut{constructor(e,t,i){super(new Float32Array(e),t,i)}},Qy=0,Ti=new Dt,Pf=new cn,xo=new z,gi=new ji,ka=new ji,Ln=new z,_t=class n extends vs{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Qy++}),this.uuid=Ji(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(pd(e)?tl:el)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new at().getNormalMatrix(e);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Ti.makeRotationFromQuaternion(e),this.applyMatrix4(Ti),this}rotateX(e){return Ti.makeRotationX(e),this.applyMatrix4(Ti),this}rotateY(e){return Ti.makeRotationY(e),this.applyMatrix4(Ti),this}rotateZ(e){return Ti.makeRotationZ(e),this.applyMatrix4(Ti),this}translate(e,t,i){return Ti.makeTranslation(e,t,i),this.applyMatrix4(Ti),this}scale(e,t,i){return Ti.makeScale(e,t,i),this.applyMatrix4(Ti),this}lookAt(e){return Pf.lookAt(e),Pf.updateMatrix(),this.applyMatrix4(Pf.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(xo).negate(),this.translate(xo.x,xo.y,xo.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let s=0,r=e.length;s<r;s++){let o=e[s];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Xe(i,3))}else{let i=Math.min(e.length,t.count);for(let s=0;s<i;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ji);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new z(-1/0,-1/0,-1/0),new z(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,s=t.length;i<s;i++){let r=t[i];gi.setFromBufferAttribute(r),this.morphTargetsRelative?(Ln.addVectors(this.boundingBox.min,gi.min),this.boundingBox.expandByPoint(Ln),Ln.addVectors(this.boundingBox.max,gi.max),this.boundingBox.expandByPoint(Ln)):(this.boundingBox.expandByPoint(gi.min),this.boundingBox.expandByPoint(gi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new bs);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new z,1/0);return}if(e){let i=this.boundingSphere.center;if(gi.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];ka.setFromBufferAttribute(a),this.morphTargetsRelative?(Ln.addVectors(gi.min,ka.min),gi.expandByPoint(Ln),Ln.addVectors(gi.max,ka.max),gi.expandByPoint(Ln)):(gi.expandByPoint(ka.min),gi.expandByPoint(ka.max))}gi.getCenter(i);let s=0;for(let r=0,o=e.count;r<o;r++)Ln.fromBufferAttribute(e,r),s=Math.max(s,i.distanceToSquared(Ln));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)Ln.fromBufferAttribute(a,c),l&&(xo.fromBufferAttribute(e,c),Ln.add(xo)),s=Math.max(s,i.distanceToSquared(Ln))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Ut(new Float32Array(4*i.count),4));let o=this.getAttribute("tangent"),a=[],l=[];for(let A=0;A<i.count;A++)a[A]=new z,l[A]=new z;let c=new z,h=new z,u=new z,f=new J,d=new J,g=new J,x=new z,m=new z;function p(A,M,b){c.fromBufferAttribute(i,A),h.fromBufferAttribute(i,M),u.fromBufferAttribute(i,b),f.fromBufferAttribute(r,A),d.fromBufferAttribute(r,M),g.fromBufferAttribute(r,b),h.sub(c),u.sub(c),d.sub(f),g.sub(f);let R=1/(d.x*g.y-g.x*d.y);isFinite(R)&&(x.copy(h).multiplyScalar(g.y).addScaledVector(u,-d.y).multiplyScalar(R),m.copy(u).multiplyScalar(d.x).addScaledVector(h,-g.x).multiplyScalar(R),a[A].add(x),a[M].add(x),a[b].add(x),l[A].add(m),l[M].add(m),l[b].add(m))}let y=this.groups;y.length===0&&(y=[{start:0,count:e.count}]);for(let A=0,M=y.length;A<M;++A){let b=y[A],R=b.start,L=b.count;for(let F=R,V=R+L;F<V;F+=3)p(e.getX(F+0),e.getX(F+1),e.getX(F+2))}let v=new z,_=new z,T=new z,E=new z;function P(A){T.fromBufferAttribute(s,A),E.copy(T);let M=a[A];v.copy(M),v.sub(T.multiplyScalar(T.dot(M))).normalize(),_.crossVectors(E,M);let R=_.dot(l[A])<0?-1:1;o.setXYZW(A,v.x,v.y,v.z,R)}for(let A=0,M=y.length;A<M;++A){let b=y[A],R=b.start,L=b.count;for(let F=R,V=R+L;F<V;F+=3)P(e.getX(F+0)),P(e.getX(F+1)),P(e.getX(F+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new Ut(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let f=0,d=i.count;f<d;f++)i.setXYZ(f,0,0,0);let s=new z,r=new z,o=new z,a=new z,l=new z,c=new z,h=new z,u=new z;if(e)for(let f=0,d=e.count;f<d;f+=3){let g=e.getX(f+0),x=e.getX(f+1),m=e.getX(f+2);s.fromBufferAttribute(t,g),r.fromBufferAttribute(t,x),o.fromBufferAttribute(t,m),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),a.fromBufferAttribute(i,g),l.fromBufferAttribute(i,x),c.fromBufferAttribute(i,m),a.add(h),l.add(h),c.add(h),i.setXYZ(g,a.x,a.y,a.z),i.setXYZ(x,l.x,l.y,l.z),i.setXYZ(m,c.x,c.y,c.z)}else for(let f=0,d=t.count;f<d;f+=3)s.fromBufferAttribute(t,f+0),r.fromBufferAttribute(t,f+1),o.fromBufferAttribute(t,f+2),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),i.setXYZ(f+0,h.x,h.y,h.z),i.setXYZ(f+1,h.x,h.y,h.z),i.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)Ln.fromBufferAttribute(e,t),Ln.normalize(),e.setXYZ(t,Ln.x,Ln.y,Ln.z)}toNonIndexed(){function e(a,l){let c=a.array,h=a.itemSize,u=a.normalized,f=new c.constructor(l.length*h),d=0,g=0;for(let x=0,m=l.length;x<m;x++){a.isInterleavedBufferAttribute?d=l[x]*a.data.stride+a.offset:d=l[x]*h;for(let p=0;p<h;p++)f[g++]=c[d++]}return new Ut(f,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=e(l,i);t.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,u=c.length;h<u;h++){let f=c[h],d=e(f,i);l.push(d)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let l in i){let c=i[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,f=c.length;u<f;u++){let d=c[u];h.push(d.toJSON(e.data))}h.length>0&&(s[l]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone());let s=e.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(t))}let r=e.morphAttributes;for(let c in r){let h=[],u=r[c];for(let f=0,d=u.length;f<d;f++)h.push(u[f].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let c=0,h=o.length;c<h;c++){let u=o[c];this.addGroup(u.start,u.count,u.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Fm=new Dt,Sr=new Po,Ec=new bs,km=new z,Ac=new z,Cc=new z,Rc=new z,If=new z,Pc=new z,Bm=new z,Ic=new z,Ne=class extends cn{constructor(e=new _t,t=new It){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,o=i.morphTargetsRelative;t.fromBufferAttribute(s,e);let a=this.morphTargetInfluences;if(r&&a){Pc.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=a[l],u=r[l];h!==0&&(If.fromBufferAttribute(u,e),o?Pc.addScaledVector(If,h):Pc.addScaledVector(If.sub(t),h))}t.add(Pc)}return t}raycast(e,t){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Ec.copy(i.boundingSphere),Ec.applyMatrix4(r),Sr.copy(e.ray).recast(e.near),!(Ec.containsPoint(Sr.origin)===!1&&(Sr.intersectSphere(Ec,km)===null||Sr.origin.distanceToSquared(km)>(e.far-e.near)**2))&&(Fm.copy(r).invert(),Sr.copy(e.ray).applyMatrix4(Fm),!(i.boundingBox!==null&&Sr.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,Sr)))}_computeIntersections(e,t,i){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,f=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,x=f.length;g<x;g++){let m=f[g],p=o[m.materialIndex],y=Math.max(m.start,d.start),v=Math.min(a.count,Math.min(m.start+m.count,d.start+d.count));for(let _=y,T=v;_<T;_+=3){let E=a.getX(_),P=a.getX(_+1),A=a.getX(_+2);s=zc(this,p,e,i,c,h,u,E,P,A),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let g=Math.max(0,d.start),x=Math.min(a.count,d.start+d.count);for(let m=g,p=x;m<p;m+=3){let y=a.getX(m),v=a.getX(m+1),_=a.getX(m+2);s=zc(this,o,e,i,c,h,u,y,v,_),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let g=0,x=f.length;g<x;g++){let m=f[g],p=o[m.materialIndex],y=Math.max(m.start,d.start),v=Math.min(l.count,Math.min(m.start+m.count,d.start+d.count));for(let _=y,T=v;_<T;_+=3){let E=_,P=_+1,A=_+2;s=zc(this,p,e,i,c,h,u,E,P,A),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let g=Math.max(0,d.start),x=Math.min(l.count,d.start+d.count);for(let m=g,p=x;m<p;m+=3){let y=m,v=m+1,_=m+2;s=zc(this,o,e,i,c,h,u,y,v,_),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}};function jy(n,e,t,i,s,r,o,a){let l;if(e.side===$n?l=i.intersectTriangle(o,r,s,!0,a):l=i.intersectTriangle(s,r,o,e.side===_s,a),l===null)return null;Ic.copy(a),Ic.applyMatrix4(n.matrixWorld);let c=t.ray.origin.distanceTo(Ic);return c<t.near||c>t.far?null:{distance:c,point:Ic.clone(),object:n}}function zc(n,e,t,i,s,r,o,a,l,c){n.getVertexPosition(a,Ac),n.getVertexPosition(l,Cc),n.getVertexPosition(c,Rc);let h=jy(n,e,t,i,Ac,Cc,Rc,Bm);if(h){let u=new z;xs.getBarycoord(Bm,Ac,Cc,Rc,u),s&&(h.uv=xs.getInterpolatedAttribute(s,a,l,c,u,new J)),r&&(h.uv1=xs.getInterpolatedAttribute(r,a,l,c,u,new J)),o&&(h.normal=xs.getInterpolatedAttribute(o,a,l,c,u,new z),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let f={a,b:l,c,normal:new z,materialIndex:0};xs.getNormal(Ac,Cc,Rc,f.normal),h.face=f,h.barycoord=u}return h}var Nn=class n extends _t{constructor(e=1,t=1,i=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],u=[],f=0,d=0;g("z","y","x",-1,-1,i,t,e,o,r,0),g("z","y","x",1,-1,i,t,-e,o,r,1),g("x","z","y",1,1,e,i,t,s,o,2),g("x","z","y",1,-1,e,i,-t,s,o,3),g("x","y","z",1,-1,e,t,i,s,r,4),g("x","y","z",-1,-1,e,t,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new Xe(c,3)),this.setAttribute("normal",new Xe(h,3)),this.setAttribute("uv",new Xe(u,2));function g(x,m,p,y,v,_,T,E,P,A,M){let b=_/P,R=T/A,L=_/2,F=T/2,V=E/2,O=P+1,H=A+1,K=0,U=0,q=new z;for(let re=0;re<H;re++){let ce=re*R-F;for(let Pe=0;Pe<O;Pe++){let et=Pe*b-L;q[x]=et*y,q[m]=ce*v,q[p]=V,c.push(q.x,q.y,q.z),q[x]=0,q[m]=0,q[p]=E>0?1:-1,h.push(q.x,q.y,q.z),u.push(Pe/P),u.push(1-re/A),K+=1}}for(let re=0;re<A;re++)for(let ce=0;ce<P;ce++){let Pe=f+ce+O*re,et=f+ce+O*(re+1),wt=f+(ce+1)+O*(re+1),ct=f+(ce+1)+O*re;l.push(Pe,et,ct),l.push(et,wt,ct),U+=6}a.addGroup(d,U,M),d+=U,f+=K}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function Ur(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let s=n[t][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=s.clone():Array.isArray(s)?e[t][i]=s.slice():e[t][i]=s}}return e}function Wn(n){let e={};for(let t=0;t<n.length;t++){let i=Ur(n[t]);for(let s in i)e[s]=i[s]}return e}function e_(n){let e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function md(n){let e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:At.workingColorSpace}var X0={clone:Ur,merge:Wn},t_=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,n_=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,ii=class extends es{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=t_,this.fragmentShader=n_,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Ur(e.uniforms),this.uniformsGroups=e_(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}},nl=class extends cn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Dt,this.projectionMatrix=new Dt,this.projectionMatrixInverse=new Dt,this.coordinateSystem=ki,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Js=new z,Om=new J,Gm=new J,Un=class extends nl{constructor(e=50,t=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Ao*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Xa*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Ao*2*Math.atan(Math.tan(Xa*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){Js.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Js.x,Js.y).multiplyScalar(-e/Js.z),Js.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Js.x,Js.y).multiplyScalar(-e/Js.z)}getViewSize(e,t){return this.getViewBounds(e,Om,Gm),t.subVectors(Gm,Om)}setViewOffset(e,t,i,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Xa*.5*this.fov)/this.zoom,i=2*t,s=this.aspect*i,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,t-=o.offsetY*i/c,s*=o.width/l,i*=o.height/c}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},yo=-90,_o=1,jc=class extends cn{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Un(yo,_o,e,t);s.layers=this.layers,this.add(s);let r=new Un(yo,_o,e,t);r.layers=this.layers,this.add(r);let o=new Un(yo,_o,e,t);o.layers=this.layers,this.add(o);let a=new Un(yo,_o,e,t);a.layers=this.layers,this.add(a);let l=new Un(yo,_o,e,t);l.layers=this.layers,this.add(l);let c=new Un(yo,_o,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,s,r,o,a,l]=t;for(let c of t)this.remove(c);if(e===ki)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Ka)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,u=e.getRenderTarget(),f=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let x=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,e.setRenderTarget(i,0,s),e.render(t,r),e.setRenderTarget(i,1,s),e.render(t,o),e.setRenderTarget(i,2,s),e.render(t,a),e.setRenderTarget(i,3,s),e.render(t,l),e.setRenderTarget(i,4,s),e.render(t,c),i.texture.generateMipmaps=x,e.setRenderTarget(i,5,s),e.render(t,h),e.setRenderTarget(u,f,d),e.xr.enabled=g,i.texture.needsPMREMUpdate=!0}},il=class extends En{constructor(e=[],t=Lr,i,s,r,o,a,l,c,h){super(e,t,i,s,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},eh=class extends Qi{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},s=[i,i,i,i,i,i];this.texture=new il(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Nn(5,5,5),r=new ii({name:"CubemapFromEquirect",uniforms:Ur(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:$n,blending:Ss});r.uniforms.tEquirect.value=t;let o=new Ne(s,r),a=t.minFilter;return t.minFilter===is&&(t.minFilter=Zn),new jc(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,i=!0,s=!0){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,i,s);e.setRenderTarget(r)}},St=class extends cn{constructor(){super(),this.isGroup=!0,this.type="Group"}},i_={type:"move"},zo=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new St,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new St,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new z,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new z),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new St,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new z,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new z),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(let x of e.hand.values()){let m=t.getJointPose(x,i),p=this._getHandJoint(c,x);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],f=h.position.distanceTo(u.position),d=.02,g=.005;c.inputState.pinching&&f>d+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&f<=d-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(s=t.getPose(e.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(i_)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new St;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}};var sl=class n{constructor(e,t=1,i=1e3){this.isFog=!0,this.name="",this.color=new me(e),this.near=t,this.far=i}clone(){return new n(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},rl=class extends cn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Bi,this.environmentIntensity=1,this.environmentRotation=new Bi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},ol=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=$c,this.updateRanges=[],this.version=0,this.uuid=Ji()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,i){e*=this.stride,i*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[i+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Ji()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),i=new this.constructor(t,this.stride);return i.setUsage(this.usage),i}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Ji()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},Yn=new z,Lo=class n{constructor(e,t,i,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=i,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,i=this.data.count;t<i;t++)Yn.fromBufferAttribute(this,t),Yn.applyMatrix4(e),this.setXYZ(t,Yn.x,Yn.y,Yn.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Yn.fromBufferAttribute(this,t),Yn.applyNormalMatrix(e),this.setXYZ(t,Yn.x,Yn.y,Yn.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Yn.fromBufferAttribute(this,t),Yn.transformDirection(e),this.setXYZ(t,Yn.x,Yn.y,Yn.z);return this}getComponent(e,t){let i=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(i=Fi(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=Nt(i,this.array)),this.data.array[e*this.data.stride+this.offset+t]=i,this}setX(e,t){return this.normalized&&(t=Nt(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=Nt(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=Nt(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=Nt(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=Fi(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=Fi(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=Fi(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=Fi(t,this.array)),t}setXY(e,t,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=Nt(t,this.array),i=Nt(i,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this}setXYZ(e,t,i,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=Nt(t,this.array),i=Nt(i,this.array),s=Nt(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=Nt(t,this.array),i=Nt(i,this.array),s=Nt(s,this.array),r=Nt(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new Ut(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new n(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},js=class extends es{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new me(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},vo,Ba=new z,Mo=new z,bo=new z,wo=new J,Oa=new J,q0=new Dt,Lc=new z,Ga=new z,Dc=new z,Vm=new J,zf=new J,Hm=new J,Do=class extends cn{constructor(e=new js){if(super(),this.isSprite=!0,this.type="Sprite",vo===void 0){vo=new _t;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new ol(t,5);vo.setIndex([0,1,2,0,2,3]),vo.setAttribute("position",new Lo(i,3,0,!1)),vo.setAttribute("uv",new Lo(i,2,3,!1))}this.geometry=vo,this.material=e,this.center=new J(.5,.5),this.count=1}raycast(e,t){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Mo.setFromMatrixScale(this.matrixWorld),q0.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),bo.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Mo.multiplyScalar(-bo.z);let i=this.material.rotation,s,r;i!==0&&(r=Math.cos(i),s=Math.sin(i));let o=this.center;Uc(Lc.set(-.5,-.5,0),bo,o,Mo,s,r),Uc(Ga.set(.5,-.5,0),bo,o,Mo,s,r),Uc(Dc.set(.5,.5,0),bo,o,Mo,s,r),Vm.set(0,0),zf.set(1,0),Hm.set(1,1);let a=e.ray.intersectTriangle(Lc,Ga,Dc,!1,Ba);if(a===null&&(Uc(Ga.set(-.5,.5,0),bo,o,Mo,s,r),zf.set(0,1),a=e.ray.intersectTriangle(Lc,Dc,Ga,!1,Ba),a===null))return;let l=e.ray.origin.distanceTo(Ba);l<e.near||l>e.far||t.push({distance:l,point:Ba.clone(),uv:xs.getInterpolation(Ba,Lc,Ga,Dc,Vm,zf,Hm,new J),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}};function Uc(n,e,t,i,s,r){wo.subVectors(n,t).addScalar(.5).multiply(i),s!==void 0?(Oa.x=r*wo.x-s*wo.y,Oa.y=s*wo.x+r*wo.y):Oa.copy(wo),n.copy(e),n.x+=Oa.x,n.y+=Oa.y,n.applyMatrix4(q0)}var Uo=class extends En{constructor(e=null,t=1,i=1,s,r,o,a,l,c=ni,h=ni,u,f){super(null,o,a,l,c,h,s,r,u,f),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var No=class extends Ut{constructor(e,t,i,s=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},So=new Dt,Wm=new Dt,Nc=[],Xm=new ji,s_=new Dt,Va=new Ne,Ha=new bs,ts=class extends Ne{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new No(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,s_)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new ji),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,So),Xm.copy(e.boundingBox).applyMatrix4(So),this.boundingBox.union(Xm)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new bs),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,So),Ha.copy(e.boundingSphere).applyMatrix4(So),this.boundingSphere.union(Ha)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let i=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,o=e*r+1;for(let a=0;a<i.length;a++)i[a]=s[o+a]}raycast(e,t){let i=this.matrixWorld,s=this.count;if(Va.geometry=this.geometry,Va.material=this.material,Va.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ha.copy(this.boundingSphere),Ha.applyMatrix4(i),e.ray.intersectsSphere(Ha)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,So),Wm.multiplyMatrices(i,So),Va.matrixWorld=Wm,Va.raycast(e,Nc);for(let o=0,a=Nc.length;o<a;o++){let l=Nc[o];l.instanceId=r,l.object=this,t.push(l)}Nc.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new No(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let i=t.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new Uo(new Float32Array(s*this.count),s,this.count,Dh,Vi));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<i.length;c++)o+=i[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=s*e;r[l]=a,r.set(i,l+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Lf=new z,r_=new z,o_=new at,ti=class{constructor(e=new z(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,s){return this.normal.set(e,t,i),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let s=Lf.subVectors(i,t).cross(r_.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let i=e.delta(Lf),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(i,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||o_.getNormalMatrix(e),s=this.coplanarPoint(Lf).applyMatrix4(e),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},Tr=new bs,a_=new J(.5,.5),Fc=new z,Fo=class{constructor(e=new ti,t=new ti,i=new ti,s=new ti,r=new ti,o=new ti){this.planes=[e,t,i,s,r,o]}set(e,t,i,s,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(i),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=ki,i=!1){let s=this.planes,r=e.elements,o=r[0],a=r[1],l=r[2],c=r[3],h=r[4],u=r[5],f=r[6],d=r[7],g=r[8],x=r[9],m=r[10],p=r[11],y=r[12],v=r[13],_=r[14],T=r[15];if(s[0].setComponents(c-o,d-h,p-g,T-y).normalize(),s[1].setComponents(c+o,d+h,p+g,T+y).normalize(),s[2].setComponents(c+a,d+u,p+x,T+v).normalize(),s[3].setComponents(c-a,d-u,p-x,T-v).normalize(),i)s[4].setComponents(l,f,m,_).normalize(),s[5].setComponents(c-l,d-f,p-m,T-_).normalize();else if(s[4].setComponents(c-l,d-f,p-m,T-_).normalize(),t===ki)s[5].setComponents(c+l,d+f,p+m,T+_).normalize();else if(t===Ka)s[5].setComponents(l,f,m,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Tr.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Tr.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Tr)}intersectsSprite(e){Tr.center.set(0,0,0);let t=a_.distanceTo(e.center);return Tr.radius=.7071067811865476+t,Tr.applyMatrix4(e.matrixWorld),this.intersectsSphere(Tr)}intersectsSphere(e){let t=this.planes,i=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let s=t[i];if(Fc.x=s.normal.x>0?e.max.x:e.min.x,Fc.y=s.normal.y>0?e.max.y:e.min.y,Fc.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Fc)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var th=class extends es{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new me(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},qm=new Dt,Vf=new Po,kc=new bs,Bc=new z,ko=class extends cn{constructor(e=new _t,t=new th){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let i=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),kc.copy(i.boundingSphere),kc.applyMatrix4(s),kc.radius+=r,e.ray.intersectsSphere(kc)===!1)return;qm.copy(s).invert(),Vf.copy(e.ray).applyMatrix4(qm);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=i.index,u=i.attributes.position;if(c!==null){let f=Math.max(0,o.start),d=Math.min(c.count,o.start+o.count);for(let g=f,x=d;g<x;g++){let m=c.getX(g);Bc.fromBufferAttribute(u,m),Ym(Bc,m,l,s,e,t,this)}}else{let f=Math.max(0,o.start),d=Math.min(u.count,o.start+o.count);for(let g=f,x=d;g<x;g++)Bc.fromBufferAttribute(u,g),Ym(Bc,g,l,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Ym(n,e,t,i,s,r,o){let a=Vf.distanceSqToPoint(n);if(a<t){let l=new z;Vf.closestPointToPoint(n,l),l.applyMatrix4(i);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}var Fn=class extends En{constructor(e,t,i,s,r,o,a,l,c){super(e,t,i,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},al=class extends En{constructor(e,t,i=nr,s,r,o,a=ni,l=ni,c,h=Eo,u=1){if(h!==Eo&&h!==qo)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:e,height:t,depth:u};super(f,s,r,o,a,l,h,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Ro(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},ll=class extends En{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},cl=class n extends _t{constructor(e=1,t=1,i=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:t,capSegments:i,radialSegments:s,heightSegments:r},t=Math.max(0,t),i=Math.max(1,Math.floor(i)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));let o=[],a=[],l=[],c=[],h=t/2,u=Math.PI/2*e,f=t,d=2*u+f,g=i*2+r,x=s+1,m=new z,p=new z;for(let y=0;y<=g;y++){let v=0,_=0,T=0,E=0;if(y<=i){let M=y/i,b=M*Math.PI/2;_=-h-e*Math.cos(b),T=e*Math.sin(b),E=-e*Math.cos(b),v=M*u}else if(y<=i+r){let M=(y-i)/r;_=-h+M*t,T=e,E=0,v=u+M*f}else{let M=(y-i-r)/i,b=M*Math.PI/2;_=h+e*Math.sin(b),T=e*Math.cos(b),E=e*Math.sin(b),v=u+f+M*u}let P=Math.max(0,Math.min(1,v/d)),A=0;y===0?A=.5/s:y===g&&(A=-.5/s);for(let M=0;M<=s;M++){let b=M/s,R=b*Math.PI*2,L=Math.sin(R),F=Math.cos(R);p.x=-T*F,p.y=_,p.z=T*L,a.push(p.x,p.y,p.z),m.set(-T*F,E,T*L),m.normalize(),l.push(m.x,m.y,m.z),c.push(b+A,P)}if(y>0){let M=(y-1)*x;for(let b=0;b<s;b++){let R=M+b,L=M+b+1,F=y*x+b,V=y*x+b+1;o.push(R,L,F),o.push(L,V,F)}}}this.setIndex(o),this.setAttribute("position",new Xe(a,3)),this.setAttribute("normal",new Xe(l,3)),this.setAttribute("uv",new Xe(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}},Bo=class n extends _t{constructor(e=1,t=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:i,thetaLength:s},t=Math.max(3,t);let r=[],o=[],a=[],l=[],c=new z,h=new J;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let u=0,f=3;u<=t;u++,f+=3){let d=i+u/t*s;c.x=e*Math.cos(d),c.y=e*Math.sin(d),o.push(c.x,c.y,c.z),a.push(0,0,1),h.x=(o[f]/e+1)/2,h.y=(o[f+1]/e+1)/2,l.push(h.x,h.y)}for(let u=1;u<=t;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new Xe(o,3)),this.setAttribute("normal",new Xe(a,3)),this.setAttribute("uv",new Xe(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.segments,e.thetaStart,e.thetaLength)}},ut=class n extends _t{constructor(e=1,t=1,i=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],f=[],d=[],g=0,x=[],m=i/2,p=0;y(),o===!1&&(e>0&&v(!0),t>0&&v(!1)),this.setIndex(h),this.setAttribute("position",new Xe(u,3)),this.setAttribute("normal",new Xe(f,3)),this.setAttribute("uv",new Xe(d,2));function y(){let _=new z,T=new z,E=0,P=(t-e)/i;for(let A=0;A<=r;A++){let M=[],b=A/r,R=b*(t-e)+e;for(let L=0;L<=s;L++){let F=L/s,V=F*l+a,O=Math.sin(V),H=Math.cos(V);T.x=R*O,T.y=-b*i+m,T.z=R*H,u.push(T.x,T.y,T.z),_.set(O,P,H).normalize(),f.push(_.x,_.y,_.z),d.push(F,1-b),M.push(g++)}x.push(M)}for(let A=0;A<s;A++)for(let M=0;M<r;M++){let b=x[M][A],R=x[M+1][A],L=x[M+1][A+1],F=x[M][A+1];(e>0||M!==0)&&(h.push(b,R,F),E+=3),(t>0||M!==r-1)&&(h.push(R,L,F),E+=3)}c.addGroup(p,E,0),p+=E}function v(_){let T=g,E=new J,P=new z,A=0,M=_===!0?e:t,b=_===!0?1:-1;for(let L=1;L<=s;L++)u.push(0,m*b,0),f.push(0,b,0),d.push(.5,.5),g++;let R=g;for(let L=0;L<=s;L++){let V=L/s*l+a,O=Math.cos(V),H=Math.sin(V);P.x=M*H,P.y=m*b,P.z=M*O,u.push(P.x,P.y,P.z),f.push(0,b,0),E.x=O*.5+.5,E.y=H*.5*b+.5,d.push(E.x,E.y),g++}for(let L=0;L<s;L++){let F=T+L,V=R+L;_===!0?h.push(V,V+1,F):h.push(V+1,V,F),A+=3}c.addGroup(p,A,_===!0?1:2),p+=A}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},An=class n extends ut{constructor(e=1,t=1,i=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,e,t,i,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(e){return new n(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},hl=class n extends _t{constructor(e=[],t=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:i,detail:s};let r=[],o=[];a(s),c(i),h(),this.setAttribute("position",new Xe(r,3)),this.setAttribute("normal",new Xe(r.slice(),3)),this.setAttribute("uv",new Xe(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(y){let v=new z,_=new z,T=new z;for(let E=0;E<t.length;E+=3)d(t[E+0],v),d(t[E+1],_),d(t[E+2],T),l(v,_,T,y)}function l(y,v,_,T){let E=T+1,P=[];for(let A=0;A<=E;A++){P[A]=[];let M=y.clone().lerp(_,A/E),b=v.clone().lerp(_,A/E),R=E-A;for(let L=0;L<=R;L++)L===0&&A===E?P[A][L]=M:P[A][L]=M.clone().lerp(b,L/R)}for(let A=0;A<E;A++)for(let M=0;M<2*(E-A)-1;M++){let b=Math.floor(M/2);M%2===0?(f(P[A][b+1]),f(P[A+1][b]),f(P[A][b])):(f(P[A][b+1]),f(P[A+1][b+1]),f(P[A+1][b]))}}function c(y){let v=new z;for(let _=0;_<r.length;_+=3)v.x=r[_+0],v.y=r[_+1],v.z=r[_+2],v.normalize().multiplyScalar(y),r[_+0]=v.x,r[_+1]=v.y,r[_+2]=v.z}function h(){let y=new z;for(let v=0;v<r.length;v+=3){y.x=r[v+0],y.y=r[v+1],y.z=r[v+2];let _=m(y)/2/Math.PI+.5,T=p(y)/Math.PI+.5;o.push(_,1-T)}g(),u()}function u(){for(let y=0;y<o.length;y+=6){let v=o[y+0],_=o[y+2],T=o[y+4],E=Math.max(v,_,T),P=Math.min(v,_,T);E>.9&&P<.1&&(v<.2&&(o[y+0]+=1),_<.2&&(o[y+2]+=1),T<.2&&(o[y+4]+=1))}}function f(y){r.push(y.x,y.y,y.z)}function d(y,v){let _=y*3;v.x=e[_+0],v.y=e[_+1],v.z=e[_+2]}function g(){let y=new z,v=new z,_=new z,T=new z,E=new J,P=new J,A=new J;for(let M=0,b=0;M<r.length;M+=9,b+=6){y.set(r[M+0],r[M+1],r[M+2]),v.set(r[M+3],r[M+4],r[M+5]),_.set(r[M+6],r[M+7],r[M+8]),E.set(o[b+0],o[b+1]),P.set(o[b+2],o[b+3]),A.set(o[b+4],o[b+5]),T.copy(y).add(v).add(_).divideScalar(3);let R=m(T);x(E,b+0,y,R),x(P,b+2,v,R),x(A,b+4,_,R)}}function x(y,v,_,T){T<0&&y.x===1&&(o[v]=y.x-1),_.x===0&&_.z===0&&(o[v]=T/2/Math.PI+.5)}function m(y){return Math.atan2(y.z,-y.x)}function p(y){return Math.atan2(-y.y,Math.sqrt(y.x*y.x+y.z*y.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.vertices,e.indices,e.radius,e.details)}};var xi=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(e,t){let i=this.getUtoTmapping(e);return this.getPoint(i,t)}getPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return t}getSpacedPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPointAt(i/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],i,s=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)i=this.getPoint(o/e),r+=i.distanceTo(s),t.push(r),s=i;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let i=this.getLengths(),s=0,r=i.length,o;t?o=t:o=e*i[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=i[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,i[s]===o)return s/(r-1);let h=i[s],f=i[s+1]-h,d=(o-h)/f;return(s+d)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),l=t||(o.isVector2?new J:new z);return l.copy(a).sub(o).normalize(),l}getTangentAt(e,t){let i=this.getUtoTmapping(e);return this.getTangent(i,t)}computeFrenetFrames(e,t=!1){let i=new z,s=[],r=[],o=[],a=new z,l=new Dt;for(let d=0;d<=e;d++){let g=d/e;s[d]=this.getTangentAt(g,new z)}r[0]=new z,o[0]=new z;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),f=Math.abs(s[0].z);h<=c&&(c=h,i.set(1,0,0)),u<=c&&(c=u,i.set(0,1,0)),f<=c&&i.set(0,0,1),a.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let d=1;d<=e;d++){if(r[d]=r[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(s[d-1],s[d]),a.length()>Number.EPSILON){a.normalize();let g=Math.acos(dt(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(l.makeRotationAxis(a,g))}o[d].crossVectors(s[d],r[d])}if(t===!0){let d=Math.acos(dt(r[0].dot(r[e]),-1,1));d/=e,s[0].dot(a.crossVectors(r[0],r[e]))>0&&(d=-d);for(let g=1;g<=e;g++)r[g].applyMatrix4(l.makeRotationAxis(s[g],d*g)),o[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},Oo=class extends xi{constructor(e=0,t=0,i=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(e,t=new J){let i=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+e*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),f=l-this.aX,d=c-this.aY;l=f*h-d*u+this.aX,c=f*u+d*h+this.aY}return i.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},nh=class extends Oo{constructor(e,t,i,s,r,o){super(e,t,i,i,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function gd(){let n=0,e=0,t=0,i=0;function s(r,o,a,l){n=r,e=a,t=-3*r+3*o-2*a-l,i=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,h,u){let f=(o-r)/c-(a-r)/(c+h)+(a-o)/h,d=(a-o)/h-(l-o)/(h+u)+(l-a)/u;f*=h,d*=h,s(o,a,f,d)},calc:function(r){let o=r*r,a=o*r;return n+e*r+t*o+i*a}}}var Oc=new z,Df=new gd,Uf=new gd,Nf=new gd,ih=class extends xi{constructor(e=[],t=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=i,this.tension=s}getPoint(e,t=new z){let i=t,s=this.points,r=s.length,o=(r-(this.closed?0:1))*e,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,h;this.closed||a>0?c=s[(a-1)%r]:(Oc.subVectors(s[0],s[1]).add(s[0]),c=Oc);let u=s[a%r],f=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(Oc.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Oc),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,g=Math.pow(c.distanceToSquared(u),d),x=Math.pow(u.distanceToSquared(f),d),m=Math.pow(f.distanceToSquared(h),d);x<1e-4&&(x=1),g<1e-4&&(g=x),m<1e-4&&(m=x),Df.initNonuniformCatmullRom(c.x,u.x,f.x,h.x,g,x,m),Uf.initNonuniformCatmullRom(c.y,u.y,f.y,h.y,g,x,m),Nf.initNonuniformCatmullRom(c.z,u.z,f.z,h.z,g,x,m)}else this.curveType==="catmullrom"&&(Df.initCatmullRom(c.x,u.x,f.x,h.x,this.tension),Uf.initCatmullRom(c.y,u.y,f.y,h.y,this.tension),Nf.initCatmullRom(c.z,u.z,f.z,h.z,this.tension));return i.set(Df.calc(l),Uf.calc(l),Nf.calc(l)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(new z().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Zm(n,e,t,i,s){let r=(i-e)*.5,o=(s-t)*.5,a=n*n,l=n*a;return(2*t-2*i+r+o)*l+(-3*t+3*i-2*r-o)*a+r*n+t}function l_(n,e){let t=1-n;return t*t*e}function c_(n,e){return 2*(1-n)*n*e}function h_(n,e){return n*n*e}function Ya(n,e,t,i){return l_(n,e)+c_(n,t)+h_(n,i)}function u_(n,e){let t=1-n;return t*t*t*e}function f_(n,e){let t=1-n;return 3*t*t*n*e}function d_(n,e){return 3*(1-n)*n*n*e}function p_(n,e){return n*n*n*e}function Za(n,e,t,i,s){return u_(n,e)+f_(n,t)+d_(n,i)+p_(n,s)}var ul=class extends xi{constructor(e=new J,t=new J,i=new J,s=new J){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=i,this.v3=s}getPoint(e,t=new J){let i=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(Za(e,s.x,r.x,o.x,a.x),Za(e,s.y,r.y,o.y,a.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},sh=class extends xi{constructor(e=new z,t=new z,i=new z,s=new z){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=i,this.v3=s}getPoint(e,t=new z){let i=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(Za(e,s.x,r.x,o.x,a.x),Za(e,s.y,r.y,o.y,a.y),Za(e,s.z,r.z,o.z,a.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},fl=class extends xi{constructor(e=new J,t=new J){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new J){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new J){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},rh=class extends xi{constructor(e=new z,t=new z){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new z){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new z){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},dl=class extends xi{constructor(e=new J,t=new J,i=new J){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new J){let i=t,s=this.v0,r=this.v1,o=this.v2;return i.set(Ya(e,s.x,r.x,o.x),Ya(e,s.y,r.y,o.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},oh=class extends xi{constructor(e=new z,t=new z,i=new z){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new z){let i=t,s=this.v0,r=this.v1,o=this.v2;return i.set(Ya(e,s.x,r.x,o.x),Ya(e,s.y,r.y,o.y),Ya(e,s.z,r.z,o.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},pl=class extends xi{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new J){let i=t,s=this.points,r=(s.length-1)*e,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],h=s[o>s.length-2?s.length-1:o+1],u=s[o>s.length-3?s.length-1:o+2];return i.set(Zm(a,l.x,c.x,h.x,u.x),Zm(a,l.y,c.y,h.y,u.y)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(new J().fromArray(s))}return this}},Hf=Object.freeze({__proto__:null,ArcCurve:nh,CatmullRomCurve3:ih,CubicBezierCurve:ul,CubicBezierCurve3:sh,EllipseCurve:Oo,LineCurve:fl,LineCurve3:rh,QuadraticBezierCurve:dl,QuadraticBezierCurve3:oh,SplineCurve:pl}),ah=class extends xi{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let i=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Hf[i](t,e))}return this}getPoint(e,t){let i=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=i){let o=s[r]-i,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let i=0,s=this.curves.length;i<s;i++)t+=this.curves[i].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],i;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,l=o.getPoints(a);for(let c=0;c<l.length;c++){let h=l[c];i&&i.equals(h)||(t.push(h),i=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,i=this.curves.length;t<i;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let s=e.curves[t];this.curves.push(new Hf[s.type]().fromJSON(s))}return this}},ml=class extends ah{constructor(e){super(),this.type="Path",this.currentPoint=new J,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,i=e.length;t<i;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let i=new fl(this.currentPoint.clone(),new J(e,t));return this.curves.push(i),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,i,s){let r=new dl(this.currentPoint.clone(),new J(e,t),new J(i,s));return this.curves.push(r),this.currentPoint.set(i,s),this}bezierCurveTo(e,t,i,s,r,o){let a=new ul(this.currentPoint.clone(),new J(e,t),new J(i,s),new J(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),i=new pl(t);return this.curves.push(i),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,i,s,r,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+a,t+l,i,s,r,o),this}absarc(e,t,i,s,r,o){return this.absellipse(e,t,i,i,s,r,o),this}ellipse(e,t,i,s,r,o,a,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+c,t+h,i,s,r,o,a,l),this}absellipse(e,t,i,s,r,o,a,l){let c=new Oo(e,t,i,s,r,o,a,l);if(this.curves.length>0){let u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},ws=class extends ml{constructor(e){super(e),this.uuid=Ji(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let i=0,s=this.holes.length;i<s;i++)t[i]=this.holes[i].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,i=this.holes.length;t<i;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let s=e.holes[t];this.holes.push(new ml().fromJSON(s))}return this}};function m_(n,e,t=2){let i=e&&e.length,s=i?e[0]*t:n.length,r=Y0(n,0,s,t,!0),o=[];if(!r||r.next===r.prev)return o;let a,l,c;if(i&&(r=v_(n,e,r,t)),n.length>80*t){a=1/0,l=1/0;let h=-1/0,u=-1/0;for(let f=t;f<s;f+=t){let d=n[f],g=n[f+1];d<a&&(a=d),g<l&&(l=g),d>h&&(h=d),g>u&&(u=g)}c=Math.max(h-a,u-l),c=c!==0?32767/c:0}return gl(r,o,t,a,l,c,0),o}function Y0(n,e,t,i,s){let r;if(s===I_(n,e,t,i)>0)for(let o=e;o<t;o+=i)r=$m(o/i|0,n[o],n[o+1],r);else for(let o=t-i;o>=e;o-=i)r=$m(o/i|0,n[o],n[o+1],r);return r&&Go(r,r.next)&&(yl(r),r=r.next),r}function Pr(n,e){if(!n)return n;e||(e=n);let t=n,i;do if(i=!1,!t.steiner&&(Go(t,t.next)||ln(t.prev,t,t.next)===0)){if(yl(t),t=e=t.prev,t===t.next)break;i=!0}else t=t.next;while(i||t!==e);return e}function gl(n,e,t,i,s,r,o){if(!n)return;!o&&r&&T_(n,i,s,r);let a=n;for(;n.prev!==n.next;){let l=n.prev,c=n.next;if(r?x_(n,i,s,r):g_(n)){e.push(l.i,n.i,c.i),yl(n),n=c.next,a=c.next;continue}if(n=c,n===a){o?o===1?(n=y_(Pr(n),e),gl(n,e,t,i,s,r,2)):o===2&&__(n,e,t,i,s,r):gl(Pr(n),e,t,i,s,r,1);break}}}function g_(n){let e=n.prev,t=n,i=n.next;if(ln(e,t,i)>=0)return!1;let s=e.x,r=t.x,o=i.x,a=e.y,l=t.y,c=i.y,h=Math.min(s,r,o),u=Math.min(a,l,c),f=Math.max(s,r,o),d=Math.max(a,l,c),g=i.next;for(;g!==e;){if(g.x>=h&&g.x<=f&&g.y>=u&&g.y<=d&&Wa(s,a,r,l,o,c,g.x,g.y)&&ln(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function x_(n,e,t,i){let s=n.prev,r=n,o=n.next;if(ln(s,r,o)>=0)return!1;let a=s.x,l=r.x,c=o.x,h=s.y,u=r.y,f=o.y,d=Math.min(a,l,c),g=Math.min(h,u,f),x=Math.max(a,l,c),m=Math.max(h,u,f),p=Wf(d,g,e,t,i),y=Wf(x,m,e,t,i),v=n.prevZ,_=n.nextZ;for(;v&&v.z>=p&&_&&_.z<=y;){if(v.x>=d&&v.x<=x&&v.y>=g&&v.y<=m&&v!==s&&v!==o&&Wa(a,h,l,u,c,f,v.x,v.y)&&ln(v.prev,v,v.next)>=0||(v=v.prevZ,_.x>=d&&_.x<=x&&_.y>=g&&_.y<=m&&_!==s&&_!==o&&Wa(a,h,l,u,c,f,_.x,_.y)&&ln(_.prev,_,_.next)>=0))return!1;_=_.nextZ}for(;v&&v.z>=p;){if(v.x>=d&&v.x<=x&&v.y>=g&&v.y<=m&&v!==s&&v!==o&&Wa(a,h,l,u,c,f,v.x,v.y)&&ln(v.prev,v,v.next)>=0)return!1;v=v.prevZ}for(;_&&_.z<=y;){if(_.x>=d&&_.x<=x&&_.y>=g&&_.y<=m&&_!==s&&_!==o&&Wa(a,h,l,u,c,f,_.x,_.y)&&ln(_.prev,_,_.next)>=0)return!1;_=_.nextZ}return!0}function y_(n,e){let t=n;do{let i=t.prev,s=t.next.next;!Go(i,s)&&$0(i,t,t.next,s)&&xl(i,s)&&xl(s,i)&&(e.push(i.i,t.i,s.i),yl(t),yl(t.next),t=n=s),t=t.next}while(t!==n);return Pr(t)}function __(n,e,t,i,s,r){let o=n;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&C_(o,a)){let l=J0(o,a);o=Pr(o,o.next),l=Pr(l,l.next),gl(o,e,t,i,s,r,0),gl(l,e,t,i,s,r,0);return}a=a.next}o=o.next}while(o!==n)}function v_(n,e,t,i){let s=[];for(let r=0,o=e.length;r<o;r++){let a=e[r]*i,l=r<o-1?e[r+1]*i:n.length,c=Y0(n,a,l,i,!1);c===c.next&&(c.steiner=!0),s.push(A_(c))}s.sort(M_);for(let r=0;r<s.length;r++)t=b_(s[r],t);return t}function M_(n,e){let t=n.x-e.x;if(t===0&&(t=n.y-e.y,t===0)){let i=(n.next.y-n.y)/(n.next.x-n.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=i-s}return t}function b_(n,e){let t=w_(n,e);if(!t)return e;let i=J0(t,n);return Pr(i,i.next),Pr(t,t.next)}function w_(n,e){let t=e,i=n.x,s=n.y,r=-1/0,o;if(Go(n,t))return t;do{if(Go(n,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){let u=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(u<=i&&u>r&&(r=u,o=t.x<t.next.x?t:t.next,u===i))return o}t=t.next}while(t!==e);if(!o)return null;let a=o,l=o.x,c=o.y,h=1/0;t=o;do{if(i>=t.x&&t.x>=l&&i!==t.x&&Z0(s<c?i:r,s,l,c,s<c?r:i,s,t.x,t.y)){let u=Math.abs(s-t.y)/(i-t.x);xl(t,n)&&(u<h||u===h&&(t.x>o.x||t.x===o.x&&S_(o,t)))&&(o=t,h=u)}t=t.next}while(t!==a);return o}function S_(n,e){return ln(n.prev,n,e.prev)<0&&ln(e.next,n,n.next)<0}function T_(n,e,t,i){let s=n;do s.z===0&&(s.z=Wf(s.x,s.y,e,t,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==n);s.prevZ.nextZ=null,s.prevZ=null,E_(s)}function E_(n){let e,t=1;do{let i=n,s;n=null;let r=null;for(e=0;i;){e++;let o=i,a=0;for(let c=0;c<t&&(a++,o=o.nextZ,!!o);c++);let l=t;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||i.z<=o.z)?(s=i,i=i.nextZ,a--):(s=o,o=o.nextZ,l--),r?r.nextZ=s:n=s,s.prevZ=r,r=s;i=o}r.nextZ=null,t*=2}while(e>1);return n}function Wf(n,e,t,i,s){return n=(n-t)*s|0,e=(e-i)*s|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,n|e<<1}function A_(n){let e=n,t=n;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==n);return t}function Z0(n,e,t,i,s,r,o,a){return(s-o)*(e-a)>=(n-o)*(r-a)&&(n-o)*(i-a)>=(t-o)*(e-a)&&(t-o)*(r-a)>=(s-o)*(i-a)}function Wa(n,e,t,i,s,r,o,a){return!(n===o&&e===a)&&Z0(n,e,t,i,s,r,o,a)}function C_(n,e){return n.next.i!==e.i&&n.prev.i!==e.i&&!R_(n,e)&&(xl(n,e)&&xl(e,n)&&P_(n,e)&&(ln(n.prev,n,e.prev)||ln(n,e.prev,e))||Go(n,e)&&ln(n.prev,n,n.next)>0&&ln(e.prev,e,e.next)>0)}function ln(n,e,t){return(e.y-n.y)*(t.x-e.x)-(e.x-n.x)*(t.y-e.y)}function Go(n,e){return n.x===e.x&&n.y===e.y}function $0(n,e,t,i){let s=Vc(ln(n,e,t)),r=Vc(ln(n,e,i)),o=Vc(ln(t,i,n)),a=Vc(ln(t,i,e));return!!(s!==r&&o!==a||s===0&&Gc(n,t,e)||r===0&&Gc(n,i,e)||o===0&&Gc(t,n,i)||a===0&&Gc(t,e,i))}function Gc(n,e,t){return e.x<=Math.max(n.x,t.x)&&e.x>=Math.min(n.x,t.x)&&e.y<=Math.max(n.y,t.y)&&e.y>=Math.min(n.y,t.y)}function Vc(n){return n>0?1:n<0?-1:0}function R_(n,e){let t=n;do{if(t.i!==n.i&&t.next.i!==n.i&&t.i!==e.i&&t.next.i!==e.i&&$0(t,t.next,n,e))return!0;t=t.next}while(t!==n);return!1}function xl(n,e){return ln(n.prev,n,n.next)<0?ln(n,e,n.next)>=0&&ln(n,n.prev,e)>=0:ln(n,e,n.prev)<0||ln(n,n.next,e)<0}function P_(n,e){let t=n,i=!1,s=(n.x+e.x)/2,r=(n.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(i=!i),t=t.next;while(t!==n);return i}function J0(n,e){let t=Xf(n.i,n.x,n.y),i=Xf(e.i,e.x,e.y),s=n.next,r=e.prev;return n.next=e,e.prev=n,t.next=s,s.prev=t,i.next=t,t.prev=i,r.next=i,i.prev=r,i}function $m(n,e,t,i){let s=Xf(n,e,t);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function yl(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function Xf(n,e,t){return{i:n,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function I_(n,e,t,i){let s=0;for(let r=e,o=t-i;r<t;r+=i)s+=(n[o]-n[r])*(n[r+1]+n[o+1]),o=r;return s}var qf=class{static triangulate(e,t,i=2){return m_(e,t,i)}},$i=class n{static area(e){let t=e.length,i=0;for(let s=t-1,r=0;r<t;s=r++)i+=e[s].x*e[r].y-e[r].x*e[s].y;return i*.5}static isClockWise(e){return n.area(e)<0}static triangulateShape(e,t){let i=[],s=[],r=[];Jm(e),Km(i,e);let o=e.length;t.forEach(Jm);for(let l=0;l<t.length;l++)s.push(o),o+=t[l].length,Km(i,t[l]);let a=qf.triangulate(i,s);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}};function Jm(n){let e=n.length;e>2&&n[e-1].equals(n[0])&&n.pop()}function Km(n,e){for(let t=0;t<e.length;t++)n.push(e[t].x),n.push(e[t].y)}var _l=class n extends _t{constructor(e=new ws([new J(.5,.5),new J(-.5,.5),new J(-.5,-.5),new J(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let i=this,s=[],r=[];for(let a=0,l=e.length;a<l;a++){let c=e[a];o(c)}this.setAttribute("position",new Xe(s,3)),this.setAttribute("uv",new Xe(r,2)),this.computeVertexNormals();function o(a){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,u=t.depth!==void 0?t.depth:1,f=t.bevelEnabled!==void 0?t.bevelEnabled:!0,d=t.bevelThickness!==void 0?t.bevelThickness:.2,g=t.bevelSize!==void 0?t.bevelSize:d-.1,x=t.bevelOffset!==void 0?t.bevelOffset:0,m=t.bevelSegments!==void 0?t.bevelSegments:3,p=t.extrudePath,y=t.UVGenerator!==void 0?t.UVGenerator:z_,v,_=!1,T,E,P,A;p&&(v=p.getSpacedPoints(h),_=!0,f=!1,T=p.computeFrenetFrames(h,!1),E=new z,P=new z,A=new z),f||(m=0,d=0,g=0,x=0);let M=a.extractPoints(c),b=M.shape,R=M.holes;if(!$i.isClockWise(b)){b=b.reverse();for(let se=0,ee=R.length;se<ee;se++){let j=R[se];$i.isClockWise(j)&&(R[se]=j.reverse())}}function F(se){let j=10000000000000001e-36,Q=se[0];for(let ye=1;ye<=se.length;ye++){let le=ye%se.length,_e=se[le],rt=_e.x-Q.x,it=_e.y-Q.y,C=rt*rt+it*it,w=Math.max(Math.abs(_e.x),Math.abs(_e.y),Math.abs(Q.x),Math.abs(Q.y)),B=j*w*w;if(C<=B){se.splice(le,1),ye--;continue}Q=_e}}F(b),R.forEach(F);let V=R.length,O=b;for(let se=0;se<V;se++){let ee=R[se];b=b.concat(ee)}function H(se,ee,j){return ee||console.error("THREE.ExtrudeGeometry: vec does not exist"),se.clone().addScaledVector(ee,j)}let K=b.length;function U(se,ee,j){let Q,ye,le,_e=se.x-ee.x,rt=se.y-ee.y,it=j.x-se.x,C=j.y-se.y,w=_e*_e+rt*rt,B=_e*C-rt*it;if(Math.abs(B)>Number.EPSILON){let Y=Math.sqrt(w),ie=Math.sqrt(it*it+C*C),Z=ee.x-rt/Y,Ge=ee.y+_e/Y,ge=j.x-C/ie,ke=j.y+it/ie,Be=((ge-Z)*C-(ke-Ge)*it)/(_e*C-rt*it);Q=Z+_e*Be-se.x,ye=Ge+rt*Be-se.y;let he=Q*Q+ye*ye;if(he<=2)return new J(Q,ye);le=Math.sqrt(he/2)}else{let Y=!1;_e>Number.EPSILON?it>Number.EPSILON&&(Y=!0):_e<-Number.EPSILON?it<-Number.EPSILON&&(Y=!0):Math.sign(rt)===Math.sign(C)&&(Y=!0),Y?(Q=-rt,ye=_e,le=Math.sqrt(w)):(Q=_e,ye=rt,le=Math.sqrt(w/2))}return new J(Q/le,ye/le)}let q=[];for(let se=0,ee=O.length,j=ee-1,Q=se+1;se<ee;se++,j++,Q++)j===ee&&(j=0),Q===ee&&(Q=0),q[se]=U(O[se],O[j],O[Q]);let re=[],ce,Pe=q.concat();for(let se=0,ee=V;se<ee;se++){let j=R[se];ce=[];for(let Q=0,ye=j.length,le=ye-1,_e=Q+1;Q<ye;Q++,le++,_e++)le===ye&&(le=0),_e===ye&&(_e=0),ce[Q]=U(j[Q],j[le],j[_e]);re.push(ce),Pe=Pe.concat(ce)}let et;if(m===0)et=$i.triangulateShape(O,R);else{let se=[],ee=[];for(let j=0;j<m;j++){let Q=j/m,ye=d*Math.cos(Q*Math.PI/2),le=g*Math.sin(Q*Math.PI/2)+x;for(let _e=0,rt=O.length;_e<rt;_e++){let it=H(O[_e],q[_e],le);We(it.x,it.y,-ye),Q===0&&se.push(it)}for(let _e=0,rt=V;_e<rt;_e++){let it=R[_e];ce=re[_e];let C=[];for(let w=0,B=it.length;w<B;w++){let Y=H(it[w],ce[w],le);We(Y.x,Y.y,-ye),Q===0&&C.push(Y)}Q===0&&ee.push(C)}}et=$i.triangulateShape(se,ee)}let wt=et.length,ct=g+x;for(let se=0;se<K;se++){let ee=f?H(b[se],Pe[se],ct):b[se];_?(P.copy(T.normals[0]).multiplyScalar(ee.x),E.copy(T.binormals[0]).multiplyScalar(ee.y),A.copy(v[0]).add(P).add(E),We(A.x,A.y,A.z)):We(ee.x,ee.y,0)}for(let se=1;se<=h;se++)for(let ee=0;ee<K;ee++){let j=f?H(b[ee],Pe[ee],ct):b[ee];_?(P.copy(T.normals[se]).multiplyScalar(j.x),E.copy(T.binormals[se]).multiplyScalar(j.y),A.copy(v[se]).add(P).add(E),We(A.x,A.y,A.z)):We(j.x,j.y,u/h*se)}for(let se=m-1;se>=0;se--){let ee=se/m,j=d*Math.cos(ee*Math.PI/2),Q=g*Math.sin(ee*Math.PI/2)+x;for(let ye=0,le=O.length;ye<le;ye++){let _e=H(O[ye],q[ye],Q);We(_e.x,_e.y,u+j)}for(let ye=0,le=R.length;ye<le;ye++){let _e=R[ye];ce=re[ye];for(let rt=0,it=_e.length;rt<it;rt++){let C=H(_e[rt],ce[rt],Q);_?We(C.x,C.y+v[h-1].y,v[h-1].x+j):We(C.x,C.y,u+j)}}}$(),ne();function $(){let se=s.length/3;if(f){let ee=0,j=K*ee;for(let Q=0;Q<wt;Q++){let ye=et[Q];Fe(ye[2]+j,ye[1]+j,ye[0]+j)}ee=h+m*2,j=K*ee;for(let Q=0;Q<wt;Q++){let ye=et[Q];Fe(ye[0]+j,ye[1]+j,ye[2]+j)}}else{for(let ee=0;ee<wt;ee++){let j=et[ee];Fe(j[2],j[1],j[0])}for(let ee=0;ee<wt;ee++){let j=et[ee];Fe(j[0]+K*h,j[1]+K*h,j[2]+K*h)}}i.addGroup(se,s.length/3-se,0)}function ne(){let se=s.length/3,ee=0;Re(O,ee),ee+=O.length;for(let j=0,Q=R.length;j<Q;j++){let ye=R[j];Re(ye,ee),ee+=ye.length}i.addGroup(se,s.length/3-se,1)}function Re(se,ee){let j=se.length;for(;--j>=0;){let Q=j,ye=j-1;ye<0&&(ye=se.length-1);for(let le=0,_e=h+m*2;le<_e;le++){let rt=K*le,it=K*(le+1),C=ee+Q+rt,w=ee+ye+rt,B=ee+ye+it,Y=ee+Q+it;xt(C,w,B,Y)}}}function We(se,ee,j){l.push(se),l.push(ee),l.push(j)}function Fe(se,ee,j){qt(se),qt(ee),qt(j);let Q=s.length/3,ye=y.generateTopUV(i,s,Q-3,Q-2,Q-1);I(ye[0]),I(ye[1]),I(ye[2])}function xt(se,ee,j,Q){qt(se),qt(ee),qt(Q),qt(ee),qt(j),qt(Q);let ye=s.length/3,le=y.generateSideWallUV(i,s,ye-6,ye-3,ye-2,ye-1);I(le[0]),I(le[1]),I(le[3]),I(le[1]),I(le[2]),I(le[3])}function qt(se){s.push(l[se*3+0]),s.push(l[se*3+1]),s.push(l[se*3+2])}function I(se){r.push(se.x),r.push(se.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,i=this.parameters.options;return L_(t,i,e)}static fromJSON(e,t){let i=[];for(let r=0,o=e.shapes.length;r<o;r++){let a=t[e.shapes[r]];i.push(a)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new Hf[s.type]().fromJSON(s)),new n(i,e.options)}},z_={generateTopUV:function(n,e,t,i,s){let r=e[t*3],o=e[t*3+1],a=e[i*3],l=e[i*3+1],c=e[s*3],h=e[s*3+1];return[new J(r,o),new J(a,l),new J(c,h)]},generateSideWallUV:function(n,e,t,i,s,r){let o=e[t*3],a=e[t*3+1],l=e[t*3+2],c=e[i*3],h=e[i*3+1],u=e[i*3+2],f=e[s*3],d=e[s*3+1],g=e[s*3+2],x=e[r*3],m=e[r*3+1],p=e[r*3+2];return Math.abs(a-h)<Math.abs(o-c)?[new J(o,1-l),new J(c,1-u),new J(f,1-g),new J(x,1-p)]:[new J(a,1-l),new J(h,1-u),new J(d,1-g),new J(m,1-p)]}};function L_(n,e,t){if(t.shapes=[],Array.isArray(n))for(let i=0,s=n.length;i<s;i++){let r=n[i];t.shapes.push(r.uuid)}else t.shapes.push(n.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var Oi=class n extends hl{constructor(e=1,t=0){let i=(1+Math.sqrt(5))/2,s=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}},vl=class n extends _t{constructor(e=[new J(0,-.5),new J(.5,0),new J(0,.5)],t=12,i=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:i,phiLength:s},t=Math.floor(t),s=dt(s,0,Math.PI*2);let r=[],o=[],a=[],l=[],c=[],h=1/t,u=new z,f=new J,d=new z,g=new z,x=new z,m=0,p=0;for(let y=0;y<=e.length-1;y++)switch(y){case 0:m=e[y+1].x-e[y].x,p=e[y+1].y-e[y].y,d.x=p*1,d.y=-m,d.z=p*0,x.copy(d),d.normalize(),l.push(d.x,d.y,d.z);break;case e.length-1:l.push(x.x,x.y,x.z);break;default:m=e[y+1].x-e[y].x,p=e[y+1].y-e[y].y,d.x=p*1,d.y=-m,d.z=p*0,g.copy(d),d.x+=x.x,d.y+=x.y,d.z+=x.z,d.normalize(),l.push(d.x,d.y,d.z),x.copy(g)}for(let y=0;y<=t;y++){let v=i+y*h*s,_=Math.sin(v),T=Math.cos(v);for(let E=0;E<=e.length-1;E++){u.x=e[E].x*_,u.y=e[E].y,u.z=e[E].x*T,o.push(u.x,u.y,u.z),f.x=y/t,f.y=E/(e.length-1),a.push(f.x,f.y);let P=l[3*E+0]*_,A=l[3*E+1],M=l[3*E+0]*T;c.push(P,A,M)}}for(let y=0;y<t;y++)for(let v=0;v<e.length-1;v++){let _=v+y*e.length,T=_,E=_+e.length,P=_+e.length+1,A=_+1;r.push(T,E,A),r.push(P,A,E)}this.setIndex(r),this.setAttribute("position",new Xe(o,3)),this.setAttribute("uv",new Xe(a,2)),this.setAttribute("normal",new Xe(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.points,e.segments,e.phiStart,e.phiLength)}},Ml=class n extends hl{constructor(e=1,t=0){let i=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(i,s,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}},hn=class n extends _t{constructor(e=1,t=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:s};let r=e/2,o=t/2,a=Math.floor(i),l=Math.floor(s),c=a+1,h=l+1,u=e/a,f=t/l,d=[],g=[],x=[],m=[];for(let p=0;p<h;p++){let y=p*f-o;for(let v=0;v<c;v++){let _=v*u-r;g.push(_,-y,0),x.push(0,0,1),m.push(v/a),m.push(1-p/l)}}for(let p=0;p<l;p++)for(let y=0;y<a;y++){let v=y+c*p,_=y+c*(p+1),T=y+1+c*(p+1),E=y+1+c*p;d.push(v,_,E),d.push(_,T,E)}this.setIndex(d),this.setAttribute("position",new Xe(g,3)),this.setAttribute("normal",new Xe(x,3)),this.setAttribute("uv",new Xe(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}},Hn=class n extends _t{constructor(e=.5,t=1,i=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:i,phiSegments:s,thetaStart:r,thetaLength:o},i=Math.max(3,i),s=Math.max(1,s);let a=[],l=[],c=[],h=[],u=e,f=(t-e)/s,d=new z,g=new J;for(let x=0;x<=s;x++){for(let m=0;m<=i;m++){let p=r+m/i*o;d.x=u*Math.cos(p),d.y=u*Math.sin(p),l.push(d.x,d.y,d.z),c.push(0,0,1),g.x=(d.x/t+1)/2,g.y=(d.y/t+1)/2,h.push(g.x,g.y)}u+=f}for(let x=0;x<s;x++){let m=x*(i+1);for(let p=0;p<i;p++){let y=p+m,v=y,_=y+i+1,T=y+i+2,E=y+1;a.push(v,_,E),a.push(_,T,E)}}this.setIndex(a),this.setAttribute("position",new Xe(l,3)),this.setAttribute("normal",new Xe(c,3)),this.setAttribute("uv",new Xe(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}},bl=class n extends _t{constructor(e=new ws([new J(0,.5),new J(-.5,-.5),new J(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let i=[],s=[],r=[],o=[],a=0,l=0;if(Array.isArray(e)===!1)c(e);else for(let h=0;h<e.length;h++)c(e[h]),this.addGroup(a,l,h),a+=l,l=0;this.setIndex(i),this.setAttribute("position",new Xe(s,3)),this.setAttribute("normal",new Xe(r,3)),this.setAttribute("uv",new Xe(o,2));function c(h){let u=s.length/3,f=h.extractPoints(t),d=f.shape,g=f.holes;$i.isClockWise(d)===!1&&(d=d.reverse());for(let m=0,p=g.length;m<p;m++){let y=g[m];$i.isClockWise(y)===!0&&(g[m]=y.reverse())}let x=$i.triangulateShape(d,g);for(let m=0,p=g.length;m<p;m++){let y=g[m];d=d.concat(y)}for(let m=0,p=d.length;m<p;m++){let y=d[m];s.push(y.x,y.y,0),r.push(0,0,1),o.push(y.x,y.y)}for(let m=0,p=x.length;m<p;m++){let y=x[m],v=y[0]+u,_=y[1]+u,T=y[2]+u;i.push(v,_,T),l+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes;return D_(t,e)}static fromJSON(e,t){let i=[];for(let s=0,r=e.shapes.length;s<r;s++){let o=t[e.shapes[s]];i.push(o)}return new n(i,e.curveSegments)}};function D_(n,e){if(e.shapes=[],Array.isArray(n))for(let t=0,i=n.length;t<i;t++){let s=n[t];e.shapes.push(s.uuid)}else e.shapes.push(n.uuid);return e}var lt=class n extends _t{constructor(e=1,t=32,i=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));let l=Math.min(o+a,Math.PI),c=0,h=[],u=new z,f=new z,d=[],g=[],x=[],m=[];for(let p=0;p<=i;p++){let y=[],v=p/i,_=0;p===0&&o===0?_=.5/t:p===i&&l===Math.PI&&(_=-.5/t);for(let T=0;T<=t;T++){let E=T/t;u.x=-e*Math.cos(s+E*r)*Math.sin(o+v*a),u.y=e*Math.cos(o+v*a),u.z=e*Math.sin(s+E*r)*Math.sin(o+v*a),g.push(u.x,u.y,u.z),f.copy(u).normalize(),x.push(f.x,f.y,f.z),m.push(E+_,1-v),y.push(c++)}h.push(y)}for(let p=0;p<i;p++)for(let y=0;y<t;y++){let v=h[p][y+1],_=h[p][y],T=h[p+1][y],E=h[p+1][y+1];(p!==0||o>0)&&d.push(v,_,E),(p!==i-1||l<Math.PI)&&d.push(_,T,E)}this.setIndex(d),this.setAttribute("position",new Xe(g,3)),this.setAttribute("normal",new Xe(x,3)),this.setAttribute("uv",new Xe(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var $t=class n extends _t{constructor(e=1,t=.4,i=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:s,arc:r},i=Math.floor(i),s=Math.floor(s);let o=[],a=[],l=[],c=[],h=new z,u=new z,f=new z;for(let d=0;d<=i;d++)for(let g=0;g<=s;g++){let x=g/s*r,m=d/i*Math.PI*2;u.x=(e+t*Math.cos(m))*Math.cos(x),u.y=(e+t*Math.cos(m))*Math.sin(x),u.z=t*Math.sin(m),a.push(u.x,u.y,u.z),h.x=e*Math.cos(x),h.y=e*Math.sin(x),f.subVectors(u,h).normalize(),l.push(f.x,f.y,f.z),c.push(g/s),c.push(d/i)}for(let d=1;d<=i;d++)for(let g=1;g<=s;g++){let x=(s+1)*d+g-1,m=(s+1)*(d-1)+g-1,p=(s+1)*(d-1)+g,y=(s+1)*d+g;o.push(x,m,y),o.push(m,p,y)}this.setIndex(o),this.setAttribute("position",new Xe(a,3)),this.setAttribute("normal",new Xe(l,3)),this.setAttribute("uv",new Xe(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}};var $e=class extends es{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new me(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new me(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=cd,this.normalScale=new J(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Bi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},wl=class extends $e{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new J(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return dt(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new me(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new me(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new me(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var lh=class extends es{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=z0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},ch=class extends es{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Hc(n,e){return!n||n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function U_(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}var Ir=class{constructor(e,t,i,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,s=t[i],r=t[i-1];n:{e:{let o;t:{i:if(!(e<s)){for(let a=i+2;;){if(s===void 0){if(e<r)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(r=s,s=t[++i],e<s)break e}o=t.length;break t}if(!(e>=r)){let a=t[1];e<a&&(i=2,r=a);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=r,r=t[--i-1],e>=r)break e}o=i,i=0;break t}break n}for(;i<o;){let a=i+o>>>1;e<t[a]?o=a:i=a+1}if(s=t[i],r=t[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=i[r+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},hh=class extends Ir{constructor(e,t,i,s){super(e,t,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:kf,endingEnd:kf}}intervalChanged_(e,t,i){let s=this.parameterPositions,r=e-2,o=e+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Bf:r=e,a=2*t-i;break;case Of:r=s.length-2,a=t+s[r]-s[r+1];break;default:r=e,a=i}if(l===void 0)switch(this.getSettings_().endingEnd){case Bf:o=e,l=2*i-t;break;case Of:o=1,l=i+s[1]-s[0];break;default:o=e-1,l=t}let c=(i-t)*.5,h=this.valueSize;this._weightPrev=c/(t-a),this._weightNext=c/(l-i),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,d=this._weightNext,g=(i-t)/(s-t),x=g*g,m=x*g,p=-f*m+2*f*x-f*g,y=(1+f)*m+(-1.5-2*f)*x+(-.5+f)*g+1,v=(-1-d)*m+(1.5+d)*x+.5*g,_=d*m-d*x;for(let T=0;T!==a;++T)r[T]=p*o[h+T]+y*o[c+T]+v*o[l+T]+_*o[u+T];return r}},uh=class extends Ir{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=(i-t)/(s-t),u=1-h;for(let f=0;f!==a;++f)r[f]=o[c+f]*u+o[l+f]*h;return r}},fh=class extends Ir{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e){return this.copySampleValue_(e-1)}},yi=class{constructor(e,t,i,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Hc(t,this.TimeBufferType),this.values=Hc(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:Hc(e.times,Array),values:Hc(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(i.interpolation=s)}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new fh(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new uh(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new hh(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case $a:t=this.InterpolantFactoryMethodDiscrete;break;case Zc:t=this.InterpolantFactoryMethodLinear;break;case Wc:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return $a;case this.InterpolantFactoryMethodLinear:return Zc;case this.InterpolantFactoryMethodSmooth:return Wc}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]*=e}return this}trim(e,t){let i=this.times,s=i.length,r=0,o=s-1;for(;r!==s&&i[r]<e;)++r;for(;o!==-1&&i[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=i.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,s=this.values,r=i.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let l=i[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),e=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),e=!1;break}o=l}if(s!==void 0&&U_(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===Wc,r=e.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=e[a],h=e[a+1];if(c!==h&&(a!==1||c!==e[0]))if(s)l=!0;else{let u=a*i,f=u-i,d=u+i;for(let g=0;g!==i;++g){let x=t[u+g];if(x!==t[f+g]||x!==t[d+g]){l=!0;break}}}if(l){if(a!==o){e[o]=e[a];let u=a*i,f=o*i;for(let d=0;d!==i;++d)t[f+d]=t[u+d]}++o}}if(r>0){e[o]=e[r];for(let a=r*i,l=o*i,c=0;c!==i;++c)t[l+c]=t[a+c];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,s=new i(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}};yi.prototype.ValueTypeName="";yi.prototype.TimeBufferType=Float32Array;yi.prototype.ValueBufferType=Float32Array;yi.prototype.DefaultInterpolation=Zc;var er=class extends yi{constructor(e,t,i){super(e,t,i)}};er.prototype.ValueTypeName="bool";er.prototype.ValueBufferType=Array;er.prototype.DefaultInterpolation=$a;er.prototype.InterpolantFactoryMethodLinear=void 0;er.prototype.InterpolantFactoryMethodSmooth=void 0;var dh=class extends yi{constructor(e,t,i,s){super(e,t,i,s)}};dh.prototype.ValueTypeName="color";var ph=class extends yi{constructor(e,t,i,s){super(e,t,i,s)}};ph.prototype.ValueTypeName="number";var mh=class extends Ir{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(i-t)/(s-t),c=e*a;for(let h=c+a;c!==h;c+=4)Ms.slerpFlat(r,0,o,c-a,o,c,l);return r}},Sl=class extends yi{constructor(e,t,i,s){super(e,t,i,s)}InterpolantFactoryMethodLinear(e){return new mh(this.times,this.values,this.getValueSize(),e)}};Sl.prototype.ValueTypeName="quaternion";Sl.prototype.InterpolantFactoryMethodSmooth=void 0;var tr=class extends yi{constructor(e,t,i){super(e,t,i)}};tr.prototype.ValueTypeName="string";tr.prototype.ValueBufferType=Array;tr.prototype.DefaultInterpolation=$a;tr.prototype.InterpolantFactoryMethodLinear=void 0;tr.prototype.InterpolantFactoryMethodSmooth=void 0;var gh=class extends yi{constructor(e,t,i,s){super(e,t,i,s)}};gh.prototype.ValueTypeName="vector";var xh=class{constructor(e,t,i){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this.abortController=new AbortController,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=c.length;u<f;u+=2){let d=c[u],g=c[u+1];if(d.global&&(d.lastIndex=0),d.test(h))return g}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},K0=new xh,yh=class{constructor(e){this.manager=e!==void 0?e:K0,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let i=this;return new Promise(function(s,r){i.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};yh.DEFAULT_MATERIAL_NAME="__DEFAULT";var _h=class extends cn{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new me(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}};var Ff=new Dt,Qm=new z,jm=new z,Yf=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new J(512,512),this.mapType=Gi,this.map=null,this.mapPass=null,this.matrix=new Dt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Fo,this._frameExtents=new J(1,1),this._viewportCount=1,this._viewports=[new jt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,i=this.matrix;Qm.setFromMatrixPosition(e.matrixWorld),t.position.copy(Qm),jm.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(jm),t.updateMatrixWorld(),Ff.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Ff,t.coordinateSystem,t.reversedDepth),t.reversedDepth?i.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(Ff)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}};var Tl=class extends nl{constructor(e=-1,t=1,i=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-e,o=i+e,a=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Zf=class extends Yf{constructor(){super(new Tl(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},El=class extends _h{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(cn.DEFAULT_UP),this.updateMatrix(),this.target=new cn,this.shadow=new Zf}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var vh=class extends Un{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}};var xd="\\[\\]\\.:\\/",N_=new RegExp("["+xd+"]","g"),yd="[^"+xd+"]",F_="[^"+xd.replace("\\.","")+"]",k_=/((?:WC+[\/:])*)/.source.replace("WC",yd),B_=/(WCOD+)?/.source.replace("WCOD",F_),O_=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",yd),G_=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",yd),V_=new RegExp("^"+k_+B_+O_+G_+"$"),H_=["material","materials","bones","map"],$f=class{constructor(e,t,i){let s=i||Qt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},Qt=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(N_,"")}static parseTrackName(e){let t=V_.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);H_.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let l=i(a.children);if(l)return l}return null},s=i(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)e[t++]=i[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let c=t.objectIndex;switch(i){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(c!==void 0){if(e[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let o=e[s];if(o===void 0){let c=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Qt.Composite=$f;Qt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Qt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Qt.prototype.GetterByBindingType=[Qt.prototype._getValue_direct,Qt.prototype._getValue_array,Qt.prototype._getValue_arrayElement,Qt.prototype._getValue_toArray];Qt.prototype.SetterByBindingTypeAndVersioning=[[Qt.prototype._setValue_direct,Qt.prototype._setValue_direct_setNeedsUpdate,Qt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Qt.prototype._setValue_array,Qt.prototype._setValue_array_setNeedsUpdate,Qt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Qt.prototype._setValue_arrayElement,Qt.prototype._setValue_arrayElement_setNeedsUpdate,Qt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Qt.prototype._setValue_fromArray,Qt.prototype._setValue_fromArray_setNeedsUpdate,Qt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var uE=new Float32Array(1);var e0=new Dt,zr=class{constructor(e,t,i=0,s=1/0){this.ray=new Po(e,t),this.near=i,this.far=s,this.camera=null,this.layers=new Io,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return e0.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(e0),this}intersectObject(e,t=!0,i=[]){return Jf(e,this,i,t),i.sort(t0),i}intersectObjects(e,t=!0,i=[]){for(let s=0,r=e.length;s<r;s++)Jf(e[s],this,i,t);return i.sort(t0),i}};function t0(n,e){return n.distance-e.distance}function Jf(n,e,t,i){let s=!0;if(n.layers.test(e.layers)&&n.raycast(e,t)===!1&&(s=!1),s===!0&&i===!0){let r=n.children;for(let o=0,a=r.length;o<a;o++)Jf(r[o],e,t,!0)}}function _d(n,e,t,i){let s=W_(i);switch(t){case od:return n*e;case Dh:return n*e/s.components*s.byteLength;case Uh:return n*e/s.components*s.byteLength;case ld:return n*e*2/s.components*s.byteLength;case Nh:return n*e*2/s.components*s.byteLength;case ad:return n*e*3/s.components*s.byteLength;case Ei:return n*e*4/s.components*s.byteLength;case Fh:return n*e*4/s.components*s.byteLength;case Il:case zl:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Ll:case Dl:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Bh:case Gh:return Math.max(n,16)*Math.max(e,8)/4;case kh:case Oh:return Math.max(n,8)*Math.max(e,8)/2;case Vh:case Hh:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Wh:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Xh:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case qh:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case Yh:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case Zh:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case $h:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case Jh:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case Kh:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case Qh:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case jh:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case eu:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case tu:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case nu:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case iu:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case su:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case ru:case ou:case au:return Math.ceil(n/4)*Math.ceil(e/4)*16;case lu:case cu:return Math.ceil(n/4)*Math.ceil(e/4)*8;case hu:case uu:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function W_(n){switch(n){case Gi:case nd:return{byteLength:1,components:1};case Ho:case id:case Wo:return{byteLength:2,components:1};case zh:case Lh:return{byteLength:2,components:4};case nr:case Ih:case Vi:return{byteLength:4,components:1};case sd:case rd:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");function Mg(){let n=null,e=!1,t=null,i=null;function s(r,o){t(r,o),i=n.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(i=n.requestAnimationFrame(s),e=!0)},stop:function(){n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){n=r}}}function Q_(n){let e=new WeakMap;function t(a,l){let c=a.array,h=a.usage,u=c.byteLength,f=n.createBuffer();n.bindBuffer(l,f),n.bufferData(l,c,h),a.onUploadCallback();let d;if(c instanceof Float32Array)d=n.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)d=n.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?d=n.HALF_FLOAT:d=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)d=n.SHORT;else if(c instanceof Uint32Array)d=n.UNSIGNED_INT;else if(c instanceof Int32Array)d=n.INT;else if(c instanceof Int8Array)d=n.BYTE;else if(c instanceof Uint8Array)d=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)d=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:d,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:u}}function i(a,l,c){let h=l.array,u=l.updateRanges;if(n.bindBuffer(c,a),u.length===0)n.bufferSubData(c,0,h);else{u.sort((d,g)=>d.start-g.start);let f=0;for(let d=1;d<u.length;d++){let g=u[f],x=u[d];x.start<=g.start+g.count+1?g.count=Math.max(g.count,x.start+x.count-g.start):(++f,u[f]=x)}u.length=f+1;for(let d=0,g=u.length;d<g;d++){let x=u[d];n.bufferSubData(c,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=e.get(a);l&&(n.deleteBuffer(l.buffer),e.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=e.get(a);(!h||h.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=e.get(a);if(c===void 0)e.set(a,t(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}var j_=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,ev=`#ifdef USE_ALPHAHASH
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
#endif`,tv=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,nv=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,iv=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,sv=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,rv=`#ifdef USE_AOMAP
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
#endif`,ov=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,av=`#ifdef USE_BATCHING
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
#endif`,lv=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,cv=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,hv=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,uv=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,fv=`#ifdef USE_IRIDESCENCE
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
#endif`,dv=`#ifdef USE_BUMPMAP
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
#endif`,pv=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,mv=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,gv=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,xv=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,yv=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,_v=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,vv=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Mv=`#if defined( USE_COLOR_ALPHA )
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
#endif`,bv=`#define PI 3.141592653589793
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
} // validated`,wv=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Sv=`vec3 transformedNormal = objectNormal;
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
#endif`,Tv=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Ev=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Av=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Cv=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Rv="gl_FragColor = linearToOutputTexel( gl_FragColor );",Pv=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Iv=`#ifdef USE_ENVMAP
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
#endif`,zv=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Lv=`#ifdef USE_ENVMAP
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
#endif`,Dv=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Uv=`#ifdef USE_ENVMAP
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
#endif`,Nv=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Fv=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,kv=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Bv=`#ifdef USE_FOG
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
}`,Gv=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Vv=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Hv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Wv=`uniform bool receiveShadow;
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
#endif`,Xv=`#ifdef USE_ENVMAP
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
#endif`,qv=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Yv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Zv=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,$v=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Jv=`PhysicalMaterial material;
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
#endif`,Kv=`struct PhysicalMaterial {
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
}`,Qv=`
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
#endif`,jv=`#if defined( RE_IndirectDiffuse )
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
#endif`,eM=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,tM=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,nM=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,iM=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,sM=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,rM=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,oM=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,aM=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,lM=`#if defined( USE_POINTS_UV )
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
#endif`,cM=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,hM=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,uM=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,fM=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,dM=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,pM=`#ifdef USE_MORPHTARGETS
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
#endif`,mM=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,gM=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,xM=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,yM=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,_M=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,vM=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,MM=`#ifdef USE_NORMALMAP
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
#endif`,bM=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,wM=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,SM=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,TM=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,EM=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,AM=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,CM=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,RM=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,PM=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,IM=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,zM=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,LM=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,DM=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,UM=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,NM=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,FM=`float getShadowMask() {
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
#endif`,BM=`#ifdef USE_SKINNING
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
#endif`,OM=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,GM=`#ifdef USE_SKINNING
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
#endif`,VM=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,HM=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,WM=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,XM=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,qM=`#ifdef USE_TRANSMISSION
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
#endif`,YM=`#ifdef USE_TRANSMISSION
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
#endif`,ZM=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,$M=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,JM=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,KM=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,QM=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,jM=`uniform sampler2D t2D;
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
}`,eb=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,tb=`#ifdef ENVMAP_TYPE_CUBE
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
}`,nb=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,ib=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,sb=`#include <common>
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
}`,rb=`#if DEPTH_PACKING == 3200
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
}`,ob=`#define DISTANCE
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
}`,ab=`#define DISTANCE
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
}`,lb=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,cb=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,hb=`uniform float scale;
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
}`,ub=`uniform vec3 diffuse;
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
}`,fb=`#include <common>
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
}`,db=`uniform vec3 diffuse;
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
}`,pb=`#define LAMBERT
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
}`,mb=`#define LAMBERT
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
}`,gb=`#define MATCAP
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
}`,xb=`#define MATCAP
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
}`,yb=`#define NORMAL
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
}`,_b=`#define NORMAL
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
}`,vb=`#define PHONG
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
}`,Mb=`#define PHONG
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
}`,bb=`#define STANDARD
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
}`,wb=`#define STANDARD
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
}`,Sb=`#define TOON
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
}`,Tb=`#define TOON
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
}`,Eb=`uniform float size;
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
}`,Ab=`uniform vec3 diffuse;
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
}`,Cb=`#include <common>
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
}`,Rb=`uniform vec3 color;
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
}`,Pb=`uniform float rotation;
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
}`,Ib=`uniform vec3 diffuse;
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
}`,pt={alphahash_fragment:j_,alphahash_pars_fragment:ev,alphamap_fragment:tv,alphamap_pars_fragment:nv,alphatest_fragment:iv,alphatest_pars_fragment:sv,aomap_fragment:rv,aomap_pars_fragment:ov,batching_pars_vertex:av,batching_vertex:lv,begin_vertex:cv,beginnormal_vertex:hv,bsdfs:uv,iridescence_fragment:fv,bumpmap_pars_fragment:dv,clipping_planes_fragment:pv,clipping_planes_pars_fragment:mv,clipping_planes_pars_vertex:gv,clipping_planes_vertex:xv,color_fragment:yv,color_pars_fragment:_v,color_pars_vertex:vv,color_vertex:Mv,common:bv,cube_uv_reflection_fragment:wv,defaultnormal_vertex:Sv,displacementmap_pars_vertex:Tv,displacementmap_vertex:Ev,emissivemap_fragment:Av,emissivemap_pars_fragment:Cv,colorspace_fragment:Rv,colorspace_pars_fragment:Pv,envmap_fragment:Iv,envmap_common_pars_fragment:zv,envmap_pars_fragment:Lv,envmap_pars_vertex:Dv,envmap_physical_pars_fragment:Xv,envmap_vertex:Uv,fog_vertex:Nv,fog_pars_vertex:Fv,fog_fragment:kv,fog_pars_fragment:Bv,gradientmap_pars_fragment:Ov,lightmap_pars_fragment:Gv,lights_lambert_fragment:Vv,lights_lambert_pars_fragment:Hv,lights_pars_begin:Wv,lights_toon_fragment:qv,lights_toon_pars_fragment:Yv,lights_phong_fragment:Zv,lights_phong_pars_fragment:$v,lights_physical_fragment:Jv,lights_physical_pars_fragment:Kv,lights_fragment_begin:Qv,lights_fragment_maps:jv,lights_fragment_end:eM,logdepthbuf_fragment:tM,logdepthbuf_pars_fragment:nM,logdepthbuf_pars_vertex:iM,logdepthbuf_vertex:sM,map_fragment:rM,map_pars_fragment:oM,map_particle_fragment:aM,map_particle_pars_fragment:lM,metalnessmap_fragment:cM,metalnessmap_pars_fragment:hM,morphinstance_vertex:uM,morphcolor_vertex:fM,morphnormal_vertex:dM,morphtarget_pars_vertex:pM,morphtarget_vertex:mM,normal_fragment_begin:gM,normal_fragment_maps:xM,normal_pars_fragment:yM,normal_pars_vertex:_M,normal_vertex:vM,normalmap_pars_fragment:MM,clearcoat_normal_fragment_begin:bM,clearcoat_normal_fragment_maps:wM,clearcoat_pars_fragment:SM,iridescence_pars_fragment:TM,opaque_fragment:EM,packing:AM,premultiplied_alpha_fragment:CM,project_vertex:RM,dithering_fragment:PM,dithering_pars_fragment:IM,roughnessmap_fragment:zM,roughnessmap_pars_fragment:LM,shadowmap_pars_fragment:DM,shadowmap_pars_vertex:UM,shadowmap_vertex:NM,shadowmask_pars_fragment:FM,skinbase_vertex:kM,skinning_pars_vertex:BM,skinning_vertex:OM,skinnormal_vertex:GM,specularmap_fragment:VM,specularmap_pars_fragment:HM,tonemapping_fragment:WM,tonemapping_pars_fragment:XM,transmission_fragment:qM,transmission_pars_fragment:YM,uv_pars_fragment:ZM,uv_pars_vertex:$M,uv_vertex:JM,worldpos_vertex:KM,background_vert:QM,background_frag:jM,backgroundCube_vert:eb,backgroundCube_frag:tb,cube_vert:nb,cube_frag:ib,depth_vert:sb,depth_frag:rb,distanceRGBA_vert:ob,distanceRGBA_frag:ab,equirect_vert:lb,equirect_frag:cb,linedashed_vert:hb,linedashed_frag:ub,meshbasic_vert:fb,meshbasic_frag:db,meshlambert_vert:pb,meshlambert_frag:mb,meshmatcap_vert:gb,meshmatcap_frag:xb,meshnormal_vert:yb,meshnormal_frag:_b,meshphong_vert:vb,meshphong_frag:Mb,meshphysical_vert:bb,meshphysical_frag:wb,meshtoon_vert:Sb,meshtoon_frag:Tb,points_vert:Eb,points_frag:Ab,shadow_vert:Cb,shadow_frag:Rb,sprite_vert:Pb,sprite_frag:Ib},be={common:{diffuse:{value:new me(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new at},alphaMap:{value:null},alphaMapTransform:{value:new at},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new at}},envmap:{envMap:{value:null},envMapRotation:{value:new at},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new at}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new at}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new at},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new at},normalScale:{value:new J(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new at},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new at}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new at}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new at}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new me(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new me(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new at},alphaTest:{value:0},uvTransform:{value:new at}},sprite:{diffuse:{value:new me(16777215)},opacity:{value:1},center:{value:new J(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new at},alphaMap:{value:null},alphaMapTransform:{value:new at},alphaTest:{value:0}}},ss={basic:{uniforms:Wn([be.common,be.specularmap,be.envmap,be.aomap,be.lightmap,be.fog]),vertexShader:pt.meshbasic_vert,fragmentShader:pt.meshbasic_frag},lambert:{uniforms:Wn([be.common,be.specularmap,be.envmap,be.aomap,be.lightmap,be.emissivemap,be.bumpmap,be.normalmap,be.displacementmap,be.fog,be.lights,{emissive:{value:new me(0)}}]),vertexShader:pt.meshlambert_vert,fragmentShader:pt.meshlambert_frag},phong:{uniforms:Wn([be.common,be.specularmap,be.envmap,be.aomap,be.lightmap,be.emissivemap,be.bumpmap,be.normalmap,be.displacementmap,be.fog,be.lights,{emissive:{value:new me(0)},specular:{value:new me(1118481)},shininess:{value:30}}]),vertexShader:pt.meshphong_vert,fragmentShader:pt.meshphong_frag},standard:{uniforms:Wn([be.common,be.envmap,be.aomap,be.lightmap,be.emissivemap,be.bumpmap,be.normalmap,be.displacementmap,be.roughnessmap,be.metalnessmap,be.fog,be.lights,{emissive:{value:new me(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:pt.meshphysical_vert,fragmentShader:pt.meshphysical_frag},toon:{uniforms:Wn([be.common,be.aomap,be.lightmap,be.emissivemap,be.bumpmap,be.normalmap,be.displacementmap,be.gradientmap,be.fog,be.lights,{emissive:{value:new me(0)}}]),vertexShader:pt.meshtoon_vert,fragmentShader:pt.meshtoon_frag},matcap:{uniforms:Wn([be.common,be.bumpmap,be.normalmap,be.displacementmap,be.fog,{matcap:{value:null}}]),vertexShader:pt.meshmatcap_vert,fragmentShader:pt.meshmatcap_frag},points:{uniforms:Wn([be.points,be.fog]),vertexShader:pt.points_vert,fragmentShader:pt.points_frag},dashed:{uniforms:Wn([be.common,be.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:pt.linedashed_vert,fragmentShader:pt.linedashed_frag},depth:{uniforms:Wn([be.common,be.displacementmap]),vertexShader:pt.depth_vert,fragmentShader:pt.depth_frag},normal:{uniforms:Wn([be.common,be.bumpmap,be.normalmap,be.displacementmap,{opacity:{value:1}}]),vertexShader:pt.meshnormal_vert,fragmentShader:pt.meshnormal_frag},sprite:{uniforms:Wn([be.sprite,be.fog]),vertexShader:pt.sprite_vert,fragmentShader:pt.sprite_frag},background:{uniforms:{uvTransform:{value:new at},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:pt.background_vert,fragmentShader:pt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new at}},vertexShader:pt.backgroundCube_vert,fragmentShader:pt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:pt.cube_vert,fragmentShader:pt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:pt.equirect_vert,fragmentShader:pt.equirect_frag},distanceRGBA:{uniforms:Wn([be.common,be.displacementmap,{referencePosition:{value:new z},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:pt.distanceRGBA_vert,fragmentShader:pt.distanceRGBA_frag},shadow:{uniforms:Wn([be.lights,be.fog,{color:{value:new me(0)},opacity:{value:1}}]),vertexShader:pt.shadow_vert,fragmentShader:pt.shadow_frag}};ss.physical={uniforms:Wn([ss.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new at},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new at},clearcoatNormalScale:{value:new J(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new at},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new at},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new at},sheen:{value:0},sheenColor:{value:new me(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new at},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new at},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new at},transmissionSamplerSize:{value:new J},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new at},attenuationDistance:{value:0},attenuationColor:{value:new me(0)},specularColor:{value:new me(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new at},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new at},anisotropyVector:{value:new J},anisotropyMap:{value:null},anisotropyMapTransform:{value:new at}}]),vertexShader:pt.meshphysical_vert,fragmentShader:pt.meshphysical_frag};var fu={r:0,b:0,g:0},Nr=new Bi,zb=new Dt;function Lb(n,e,t,i,s,r,o){let a=new me(0),l=r===!0?0:1,c,h,u=null,f=0,d=null;function g(v){let _=v.isScene===!0?v.background:null;return _&&_.isTexture&&(_=(v.backgroundBlurriness>0?t:e).get(_)),_}function x(v){let _=!1,T=g(v);T===null?p(a,l):T&&T.isColor&&(p(T,1),_=!0);let E=n.xr.getEnvironmentBlendMode();E==="additive"?i.buffers.color.setClear(0,0,0,1,o):E==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,o),(n.autoClear||_)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function m(v,_){let T=g(_);T&&(T.isCubeTexture||T.mapping===Rl)?(h===void 0&&(h=new Ne(new Nn(1,1,1),new ii({name:"BackgroundCubeMaterial",uniforms:Ur(ss.backgroundCube.uniforms),vertexShader:ss.backgroundCube.vertexShader,fragmentShader:ss.backgroundCube.fragmentShader,side:$n,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(E,P,A){this.matrixWorld.copyPosition(A.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),Nr.copy(_.backgroundRotation),Nr.x*=-1,Nr.y*=-1,Nr.z*=-1,T.isCubeTexture&&T.isRenderTargetTexture===!1&&(Nr.y*=-1,Nr.z*=-1),h.material.uniforms.envMap.value=T,h.material.uniforms.flipEnvMap.value=T.isCubeTexture&&T.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=_.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(zb.makeRotationFromEuler(Nr)),h.material.toneMapped=At.getTransfer(T.colorSpace)!==Ft,(u!==T||f!==T.version||d!==n.toneMapping)&&(h.material.needsUpdate=!0,u=T,f=T.version,d=n.toneMapping),h.layers.enableAll(),v.unshift(h,h.geometry,h.material,0,0,null)):T&&T.isTexture&&(c===void 0&&(c=new Ne(new hn(2,2),new ii({name:"BackgroundMaterial",uniforms:Ur(ss.background.uniforms),vertexShader:ss.background.vertexShader,fragmentShader:ss.background.fragmentShader,side:_s,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=T,c.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,c.material.toneMapped=At.getTransfer(T.colorSpace)!==Ft,T.matrixAutoUpdate===!0&&T.updateMatrix(),c.material.uniforms.uvTransform.value.copy(T.matrix),(u!==T||f!==T.version||d!==n.toneMapping)&&(c.material.needsUpdate=!0,u=T,f=T.version,d=n.toneMapping),c.layers.enableAll(),v.unshift(c,c.geometry,c.material,0,0,null))}function p(v,_){v.getRGB(fu,md(n)),i.buffers.color.setClear(fu.r,fu.g,fu.b,_,o)}function y(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(v,_=1){a.set(v),l=_,p(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(v){l=v,p(a,l)},render:x,addToRenderList:m,dispose:y}}function Db(n,e){let t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=f(null),r=s,o=!1;function a(b,R,L,F,V){let O=!1,H=u(F,L,R);r!==H&&(r=H,c(r.object)),O=d(b,F,L,V),O&&g(b,F,L,V),V!==null&&e.update(V,n.ELEMENT_ARRAY_BUFFER),(O||o)&&(o=!1,_(b,R,L,F),V!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(V).buffer))}function l(){return n.createVertexArray()}function c(b){return n.bindVertexArray(b)}function h(b){return n.deleteVertexArray(b)}function u(b,R,L){let F=L.wireframe===!0,V=i[b.id];V===void 0&&(V={},i[b.id]=V);let O=V[R.id];O===void 0&&(O={},V[R.id]=O);let H=O[F];return H===void 0&&(H=f(l()),O[F]=H),H}function f(b){let R=[],L=[],F=[];for(let V=0;V<t;V++)R[V]=0,L[V]=0,F[V]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:R,enabledAttributes:L,attributeDivisors:F,object:b,attributes:{},index:null}}function d(b,R,L,F){let V=r.attributes,O=R.attributes,H=0,K=L.getAttributes();for(let U in K)if(K[U].location>=0){let re=V[U],ce=O[U];if(ce===void 0&&(U==="instanceMatrix"&&b.instanceMatrix&&(ce=b.instanceMatrix),U==="instanceColor"&&b.instanceColor&&(ce=b.instanceColor)),re===void 0||re.attribute!==ce||ce&&re.data!==ce.data)return!0;H++}return r.attributesNum!==H||r.index!==F}function g(b,R,L,F){let V={},O=R.attributes,H=0,K=L.getAttributes();for(let U in K)if(K[U].location>=0){let re=O[U];re===void 0&&(U==="instanceMatrix"&&b.instanceMatrix&&(re=b.instanceMatrix),U==="instanceColor"&&b.instanceColor&&(re=b.instanceColor));let ce={};ce.attribute=re,re&&re.data&&(ce.data=re.data),V[U]=ce,H++}r.attributes=V,r.attributesNum=H,r.index=F}function x(){let b=r.newAttributes;for(let R=0,L=b.length;R<L;R++)b[R]=0}function m(b){p(b,0)}function p(b,R){let L=r.newAttributes,F=r.enabledAttributes,V=r.attributeDivisors;L[b]=1,F[b]===0&&(n.enableVertexAttribArray(b),F[b]=1),V[b]!==R&&(n.vertexAttribDivisor(b,R),V[b]=R)}function y(){let b=r.newAttributes,R=r.enabledAttributes;for(let L=0,F=R.length;L<F;L++)R[L]!==b[L]&&(n.disableVertexAttribArray(L),R[L]=0)}function v(b,R,L,F,V,O,H){H===!0?n.vertexAttribIPointer(b,R,L,V,O):n.vertexAttribPointer(b,R,L,F,V,O)}function _(b,R,L,F){x();let V=F.attributes,O=L.getAttributes(),H=R.defaultAttributeValues;for(let K in O){let U=O[K];if(U.location>=0){let q=V[K];if(q===void 0&&(K==="instanceMatrix"&&b.instanceMatrix&&(q=b.instanceMatrix),K==="instanceColor"&&b.instanceColor&&(q=b.instanceColor)),q!==void 0){let re=q.normalized,ce=q.itemSize,Pe=e.get(q);if(Pe===void 0)continue;let et=Pe.buffer,wt=Pe.type,ct=Pe.bytesPerElement,$=wt===n.INT||wt===n.UNSIGNED_INT||q.gpuType===Ih;if(q.isInterleavedBufferAttribute){let ne=q.data,Re=ne.stride,We=q.offset;if(ne.isInstancedInterleavedBuffer){for(let Fe=0;Fe<U.locationSize;Fe++)p(U.location+Fe,ne.meshPerAttribute);b.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=ne.meshPerAttribute*ne.count)}else for(let Fe=0;Fe<U.locationSize;Fe++)m(U.location+Fe);n.bindBuffer(n.ARRAY_BUFFER,et);for(let Fe=0;Fe<U.locationSize;Fe++)v(U.location+Fe,ce/U.locationSize,wt,re,Re*ct,(We+ce/U.locationSize*Fe)*ct,$)}else{if(q.isInstancedBufferAttribute){for(let ne=0;ne<U.locationSize;ne++)p(U.location+ne,q.meshPerAttribute);b.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=q.meshPerAttribute*q.count)}else for(let ne=0;ne<U.locationSize;ne++)m(U.location+ne);n.bindBuffer(n.ARRAY_BUFFER,et);for(let ne=0;ne<U.locationSize;ne++)v(U.location+ne,ce/U.locationSize,wt,re,ce*ct,ce/U.locationSize*ne*ct,$)}}else if(H!==void 0){let re=H[K];if(re!==void 0)switch(re.length){case 2:n.vertexAttrib2fv(U.location,re);break;case 3:n.vertexAttrib3fv(U.location,re);break;case 4:n.vertexAttrib4fv(U.location,re);break;default:n.vertexAttrib1fv(U.location,re)}}}}y()}function T(){A();for(let b in i){let R=i[b];for(let L in R){let F=R[L];for(let V in F)h(F[V].object),delete F[V];delete R[L]}delete i[b]}}function E(b){if(i[b.id]===void 0)return;let R=i[b.id];for(let L in R){let F=R[L];for(let V in F)h(F[V].object),delete F[V];delete R[L]}delete i[b.id]}function P(b){for(let R in i){let L=i[R];if(L[b.id]===void 0)continue;let F=L[b.id];for(let V in F)h(F[V].object),delete F[V];delete L[b.id]}}function A(){M(),o=!0,r!==s&&(r=s,c(r.object))}function M(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:A,resetDefaultState:M,dispose:T,releaseStatesOfGeometry:E,releaseStatesOfProgram:P,initAttributes:x,enableAttribute:m,disableUnusedAttributes:y}}function Ub(n,e,t){let i;function s(c){i=c}function r(c,h){n.drawArrays(i,c,h),t.update(h,i,1)}function o(c,h,u){u!==0&&(n.drawArraysInstanced(i,c,h,u),t.update(h,i,u))}function a(c,h,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,h,0,u);let d=0;for(let g=0;g<u;g++)d+=h[g];t.update(d,i,1)}function l(c,h,u,f){if(u===0)return;let d=e.get("WEBGL_multi_draw");if(d===null)for(let g=0;g<c.length;g++)o(c[g],h[g],f[g]);else{d.multiDrawArraysInstancedWEBGL(i,c,0,h,0,f,0,u);let g=0;for(let x=0;x<u;x++)g+=h[x]*f[x];t.update(g,i,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function Nb(n,e,t,i){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let P=e.get("EXT_texture_filter_anisotropic");s=n.getParameter(P.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(P){return!(P!==Ei&&i.convert(P)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(P){let A=P===Wo&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(P!==Gi&&i.convert(P)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&P!==Vi&&!A)}function l(P){if(P==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";P="mediump"}return P==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=t.logarithmicDepthBuffer===!0,f=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),d=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=n.getParameter(n.MAX_TEXTURE_SIZE),m=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),p=n.getParameter(n.MAX_VERTEX_ATTRIBS),y=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),v=n.getParameter(n.MAX_VARYING_VECTORS),_=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),T=g>0,E=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:f,maxTextures:d,maxVertexTextures:g,maxTextureSize:x,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:y,maxVaryings:v,maxFragmentUniforms:_,vertexTextures:T,maxSamples:E}}function Fb(n){let e=this,t=null,i=0,s=!1,r=!1,o=new ti,a=new at,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){let d=u.length!==0||f||i!==0||s;return s=f,i=u.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){t=h(u,f,0)},this.setState=function(u,f,d){let g=u.clippingPlanes,x=u.clipIntersection,m=u.clipShadows,p=n.get(u);if(!s||g===null||g.length===0||r&&!m)r?h(null):c();else{let y=r?0:i,v=y*4,_=p.clippingState||null;l.value=_,_=h(g,f,v,d);for(let T=0;T!==v;++T)_[T]=t[T];p.clippingState=_,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=y}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function h(u,f,d,g){let x=u!==null?u.length:0,m=null;if(x!==0){if(m=l.value,g!==!0||m===null){let p=d+x*4,y=f.matrixWorldInverse;a.getNormalMatrix(y),(m===null||m.length<p)&&(m=new Float32Array(p));for(let v=0,_=d;v!==x;++v,_+=4)o.copy(u[v]).applyMatrix4(y,a),o.normal.toArray(m,_),m[_+3]=o.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,m}}function kb(n){let e=new WeakMap;function t(o,a){return a===Vo?o.mapping=Lr:a===Rh&&(o.mapping=Dr),o}function i(o){if(o&&o.isTexture){let a=o.mapping;if(a===Vo||a===Rh)if(e.has(o)){let l=e.get(o).texture;return t(l,o.mapping)}else{let l=o.image;if(l&&l.height>0){let c=new eh(l.height);return c.fromEquirectangularTexture(n,o),e.set(o,c),o.addEventListener("dispose",s),t(c.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let l=e.get(a);l!==void 0&&(e.delete(a),l.dispose())}function r(){e=new WeakMap}return{get:i,dispose:r}}var $o=4,Q0=[.125,.215,.35,.446,.526,.582],Br=20,vd=new Tl,j0=new me,Md=null,bd=0,wd=0,Sd=!1,kr=(1+Math.sqrt(5))/2,Zo=1/kr,eg=[new z(-kr,Zo,0),new z(kr,Zo,0),new z(-Zo,0,kr),new z(Zo,0,kr),new z(0,kr,-Zo),new z(0,kr,Zo),new z(-1,1,-1),new z(1,1,-1),new z(-1,1,1),new z(1,1,1)],Bb=new z,Ko=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,i=.1,s=100,r={}){let{size:o=256,position:a=Bb}=r;Md=this._renderer.getRenderTarget(),bd=this._renderer.getActiveCubeFace(),wd=this._renderer.getActiveMipmapLevel(),Sd=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(e,i,s,l,a),t>0&&this._blur(l,0,0,t),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=ig(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=ng(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Md,bd,wd),this._renderer.xr.enabled=Sd,e.scissorTest=!1,du(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Lr||e.mapping===Dr?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Md=this._renderer.getRenderTarget(),bd=this._renderer.getActiveCubeFace(),wd=this._renderer.getActiveMipmapLevel(),Sd=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:Zn,minFilter:Zn,generateMipmaps:!1,type:Wo,format:Ei,colorSpace:Rr,depthBuffer:!1},s=tg(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=tg(e,t,i);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Ob(r)),this._blurMaterial=Gb(r,e,t)}return s}_compileMaterial(e){let t=new Ne(this._lodPlanes[0],e);this._renderer.compile(t,vd)}_sceneToCubeUV(e,t,i,s,r){let l=new Un(90,1,t,i),c=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],u=this._renderer,f=u.autoClear,d=u.toneMapping;u.getClearColor(j0),u.toneMapping=Ts,u.autoClear=!1,u.state.buffers.depth.getReversed()&&(u.setRenderTarget(s),u.clearDepth(),u.setRenderTarget(null));let x=new It({name:"PMREM.Background",side:$n,depthWrite:!1,depthTest:!1}),m=new Ne(new Nn,x),p=!1,y=e.background;y?y.isColor&&(x.color.copy(y),e.background=null,p=!0):(x.color.copy(j0),p=!0);for(let v=0;v<6;v++){let _=v%3;_===0?(l.up.set(0,c[v],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x+h[v],r.y,r.z)):_===1?(l.up.set(0,0,c[v]),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y+h[v],r.z)):(l.up.set(0,c[v],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y,r.z+h[v]));let T=this._cubeSize;du(s,_*T,v>2?T:0,T,T),u.setRenderTarget(s),p&&u.render(m,l),u.render(e,l)}m.geometry.dispose(),m.material.dispose(),u.toneMapping=d,u.autoClear=f,e.background=y}_textureToCubeUV(e,t){let i=this._renderer,s=e.mapping===Lr||e.mapping===Dr;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=ig()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=ng());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new Ne(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=e;let l=this._cubeSize;du(t,0,0,3*l,2*l),i.setRenderTarget(t),i.render(o,vd)}_applyPMREM(e){let t=this._renderer,i=t.autoClear;t.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=eg[(s-r-1)%eg.length];this._blur(e,r-1,r,o,a)}t.autoClear=i}_blur(e,t,i,s,r){let o=this._pingPongRenderTarget;this._halfBlur(e,o,t,i,s,"latitudinal",r),this._halfBlur(o,e,i,i,s,"longitudinal",r)}_halfBlur(e,t,i,s,r,o,a){let l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new Ne(this._lodPlanes[s],c),f=c.uniforms,d=this._sizeLods[i]-1,g=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*Br-1),x=r/g,m=isFinite(r)?1+Math.floor(h*x):Br;m>Br&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Br}`);let p=[],y=0;for(let P=0;P<Br;++P){let A=P/x,M=Math.exp(-A*A/2);p.push(M),P===0?y+=M:P<m&&(y+=2*M)}for(let P=0;P<p.length;P++)p[P]=p[P]/y;f.envMap.value=e.texture,f.samples.value=m,f.weights.value=p,f.latitudinal.value=o==="latitudinal",a&&(f.poleAxis.value=a);let{_lodMax:v}=this;f.dTheta.value=g,f.mipInt.value=v-i;let _=this._sizeLods[s],T=3*_*(s>v-$o?s-v+$o:0),E=4*(this._cubeSize-_);du(t,T,E,3*_,2*_),l.setRenderTarget(t),l.render(u,vd)}};function Ob(n){let e=[],t=[],i=[],s=n,r=n-$o+1+Q0.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);t.push(a);let l=1/a;o>n-$o?l=Q0[o-n+$o-1]:o===0&&(l=0),i.push(l);let c=1/(a-2),h=-c,u=1+c,f=[h,h,u,h,u,u,h,h,u,u,h,u],d=6,g=6,x=3,m=2,p=1,y=new Float32Array(x*g*d),v=new Float32Array(m*g*d),_=new Float32Array(p*g*d);for(let E=0;E<d;E++){let P=E%3*2/3-1,A=E>2?0:-1,M=[P,A,0,P+2/3,A,0,P+2/3,A+1,0,P,A,0,P+2/3,A+1,0,P,A+1,0];y.set(M,x*g*E),v.set(f,m*g*E);let b=[E,E,E,E,E,E];_.set(b,p*g*E)}let T=new _t;T.setAttribute("position",new Ut(y,x)),T.setAttribute("uv",new Ut(v,m)),T.setAttribute("faceIndex",new Ut(_,p)),e.push(T),s>$o&&s--}return{lodPlanes:e,sizeLods:t,sigmas:i}}function tg(n,e,t){let i=new Qi(n,e,t);return i.texture.mapping=Rl,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function du(n,e,t,i,s){n.viewport.set(e,t,i,s),n.scissor.set(e,t,i,s)}function Gb(n,e,t){let i=new Float32Array(Br),s=new z(0,1,0);return new ii({name:"SphericalGaussianBlur",defines:{n:Br,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Dd(),fragmentShader:`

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
		`,blending:Ss,depthTest:!1,depthWrite:!1})}function ng(){return new ii({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Dd(),fragmentShader:`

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
		`,blending:Ss,depthTest:!1,depthWrite:!1})}function ig(){return new ii({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Dd(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Ss,depthTest:!1,depthWrite:!1})}function Dd(){return`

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
	`}function Vb(n){let e=new WeakMap,t=null;function i(a){if(a&&a.isTexture){let l=a.mapping,c=l===Vo||l===Rh,h=l===Lr||l===Dr;if(c||h){let u=e.get(a),f=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==f)return t===null&&(t=new Ko(n)),u=c?t.fromEquirectangular(a,u):t.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,e.set(a,u),u.texture;if(u!==void 0)return u.texture;{let d=a.image;return c&&d&&d.height>0||h&&d&&s(d)?(t===null&&(t=new Ko(n)),u=c?t.fromEquirectangular(a):t.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,e.set(a,u),a.addEventListener("dispose",r),u.texture):null}}}return a}function s(a){let l=0,c=6;for(let h=0;h<c;h++)a[h]!==void 0&&l++;return l===c}function r(a){let l=a.target;l.removeEventListener("dispose",r);let c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:i,dispose:o}}function Hb(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let s;switch(i){case"WEBGL_depth_texture":s=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=n.getExtension(i)}return e[i]=s,s}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let s=t(i);return s===null&&Co("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function Wb(n,e,t,i){let s={},r=new WeakMap;function o(u){let f=u.target;f.index!==null&&e.remove(f.index);for(let g in f.attributes)e.remove(f.attributes[g]);f.removeEventListener("dispose",o),delete s[f.id];let d=r.get(f);d&&(e.remove(d),r.delete(f)),i.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,t.memory.geometries--}function a(u,f){return s[f.id]===!0||(f.addEventListener("dispose",o),s[f.id]=!0,t.memory.geometries++),f}function l(u){let f=u.attributes;for(let d in f)e.update(f[d],n.ARRAY_BUFFER)}function c(u){let f=[],d=u.index,g=u.attributes.position,x=0;if(d!==null){let y=d.array;x=d.version;for(let v=0,_=y.length;v<_;v+=3){let T=y[v+0],E=y[v+1],P=y[v+2];f.push(T,E,E,P,P,T)}}else if(g!==void 0){let y=g.array;x=g.version;for(let v=0,_=y.length/3-1;v<_;v+=3){let T=v+0,E=v+1,P=v+2;f.push(T,E,E,P,P,T)}}else return;let m=new(pd(f)?tl:el)(f,1);m.version=x;let p=r.get(u);p&&e.remove(p),r.set(u,m)}function h(u){let f=r.get(u);if(f){let d=u.index;d!==null&&f.version<d.version&&c(u)}else c(u);return r.get(u)}return{get:a,update:l,getWireframeAttribute:h}}function Xb(n,e,t){let i;function s(f){i=f}let r,o;function a(f){r=f.type,o=f.bytesPerElement}function l(f,d){n.drawElements(i,d,r,f*o),t.update(d,i,1)}function c(f,d,g){g!==0&&(n.drawElementsInstanced(i,d,r,f*o,g),t.update(d,i,g))}function h(f,d,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,d,0,r,f,0,g);let m=0;for(let p=0;p<g;p++)m+=d[p];t.update(m,i,1)}function u(f,d,g,x){if(g===0)return;let m=e.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<f.length;p++)c(f[p]/o,d[p],x[p]);else{m.multiDrawElementsInstancedWEBGL(i,d,0,r,f,0,x,0,g);let p=0;for(let y=0;y<g;y++)p+=d[y]*x[y];t.update(p,i,1)}}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function qb(n){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,a){switch(t.calls++,o){case n.TRIANGLES:t.triangles+=a*(r/3);break;case n.LINES:t.lines+=a*(r/2);break;case n.LINE_STRIP:t.lines+=a*(r-1);break;case n.LINE_LOOP:t.lines+=a*r;break;case n.POINTS:t.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:i}}function Yb(n,e,t){let i=new WeakMap,s=new jt;function r(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,f=i.get(a);if(f===void 0||f.count!==u){let M=function(){P.dispose(),i.delete(a),a.removeEventListener("dispose",M)};f!==void 0&&f.texture.dispose();let d=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],y=a.morphAttributes.color||[],v=0;d===!0&&(v=1),g===!0&&(v=2),x===!0&&(v=3);let _=a.attributes.position.count*v,T=1;_>e.maxTextureSize&&(T=Math.ceil(_/e.maxTextureSize),_=e.maxTextureSize);let E=new Float32Array(_*T*4*u),P=new ja(E,_,T,u);P.type=Vi,P.needsUpdate=!0;let A=v*4;for(let b=0;b<u;b++){let R=m[b],L=p[b],F=y[b],V=_*T*4*b;for(let O=0;O<R.count;O++){let H=O*A;d===!0&&(s.fromBufferAttribute(R,O),E[V+H+0]=s.x,E[V+H+1]=s.y,E[V+H+2]=s.z,E[V+H+3]=0),g===!0&&(s.fromBufferAttribute(L,O),E[V+H+4]=s.x,E[V+H+5]=s.y,E[V+H+6]=s.z,E[V+H+7]=0),x===!0&&(s.fromBufferAttribute(F,O),E[V+H+8]=s.x,E[V+H+9]=s.y,E[V+H+10]=s.z,E[V+H+11]=F.itemSize===4?s.w:1)}}f={count:u,texture:P,size:new J(_,T)},i.set(a,f),a.addEventListener("dispose",M)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",o.morphTexture,t);else{let d=0;for(let x=0;x<c.length;x++)d+=c[x];let g=a.morphTargetsRelative?1:1-d;l.getUniforms().setValue(n,"morphTargetBaseInfluence",g),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",f.texture,t),l.getUniforms().setValue(n,"morphTargetsTextureSize",f.size)}return{update:r}}function Zb(n,e,t,i){let s=new WeakMap;function r(l){let c=i.render.frame,h=l.geometry,u=e.get(l,h);if(s.get(u)!==c&&(e.update(u),s.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),s.get(l)!==c&&(t.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,n.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){let f=l.skeleton;s.get(f)!==c&&(f.update(),s.set(f,c))}return u}function o(){s=new WeakMap}function a(l){let c=l.target;c.removeEventListener("dispose",a),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:r,dispose:o}}var bg=new En,sg=new al(1,1),wg=new ja,Sg=new Qc,Tg=new il,rg=[],og=[],ag=new Float32Array(16),lg=new Float32Array(9),cg=new Float32Array(4);function Qo(n,e,t){let i=n[0];if(i<=0||i>0)return n;let s=e*t,r=rg[s];if(r===void 0&&(r=new Float32Array(s),rg[s]=r),e!==0){i.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,n[o].toArray(r,a)}return r}function Cn(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function Rn(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function gu(n,e){let t=og[e];t===void 0&&(t=new Int32Array(e),og[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function $b(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function Jb(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Cn(t,e))return;n.uniform2fv(this.addr,e),Rn(t,e)}}function Kb(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Cn(t,e))return;n.uniform3fv(this.addr,e),Rn(t,e)}}function Qb(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Cn(t,e))return;n.uniform4fv(this.addr,e),Rn(t,e)}}function jb(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Cn(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),Rn(t,e)}else{if(Cn(t,i))return;cg.set(i),n.uniformMatrix2fv(this.addr,!1,cg),Rn(t,i)}}function ew(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Cn(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),Rn(t,e)}else{if(Cn(t,i))return;lg.set(i),n.uniformMatrix3fv(this.addr,!1,lg),Rn(t,i)}}function tw(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Cn(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),Rn(t,e)}else{if(Cn(t,i))return;ag.set(i),n.uniformMatrix4fv(this.addr,!1,ag),Rn(t,i)}}function nw(n,e){let t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function iw(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Cn(t,e))return;n.uniform2iv(this.addr,e),Rn(t,e)}}function sw(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Cn(t,e))return;n.uniform3iv(this.addr,e),Rn(t,e)}}function rw(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Cn(t,e))return;n.uniform4iv(this.addr,e),Rn(t,e)}}function ow(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function aw(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Cn(t,e))return;n.uniform2uiv(this.addr,e),Rn(t,e)}}function lw(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Cn(t,e))return;n.uniform3uiv(this.addr,e),Rn(t,e)}}function cw(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Cn(t,e))return;n.uniform4uiv(this.addr,e),Rn(t,e)}}function hw(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?(sg.compareFunction=hd,r=sg):r=bg,t.setTexture2D(e||r,s)}function uw(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture3D(e||Sg,s)}function fw(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTextureCube(e||Tg,s)}function dw(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture2DArray(e||wg,s)}function pw(n){switch(n){case 5126:return $b;case 35664:return Jb;case 35665:return Kb;case 35666:return Qb;case 35674:return jb;case 35675:return ew;case 35676:return tw;case 5124:case 35670:return nw;case 35667:case 35671:return iw;case 35668:case 35672:return sw;case 35669:case 35673:return rw;case 5125:return ow;case 36294:return aw;case 36295:return lw;case 36296:return cw;case 35678:case 36198:case 36298:case 36306:case 35682:return hw;case 35679:case 36299:case 36307:return uw;case 35680:case 36300:case 36308:case 36293:return fw;case 36289:case 36303:case 36311:case 36292:return dw}}function mw(n,e){n.uniform1fv(this.addr,e)}function gw(n,e){let t=Qo(e,this.size,2);n.uniform2fv(this.addr,t)}function xw(n,e){let t=Qo(e,this.size,3);n.uniform3fv(this.addr,t)}function yw(n,e){let t=Qo(e,this.size,4);n.uniform4fv(this.addr,t)}function _w(n,e){let t=Qo(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function vw(n,e){let t=Qo(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function Mw(n,e){let t=Qo(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function bw(n,e){n.uniform1iv(this.addr,e)}function ww(n,e){n.uniform2iv(this.addr,e)}function Sw(n,e){n.uniform3iv(this.addr,e)}function Tw(n,e){n.uniform4iv(this.addr,e)}function Ew(n,e){n.uniform1uiv(this.addr,e)}function Aw(n,e){n.uniform2uiv(this.addr,e)}function Cw(n,e){n.uniform3uiv(this.addr,e)}function Rw(n,e){n.uniform4uiv(this.addr,e)}function Pw(n,e,t){let i=this.cache,s=e.length,r=gu(t,s);Cn(i,r)||(n.uniform1iv(this.addr,r),Rn(i,r));for(let o=0;o!==s;++o)t.setTexture2D(e[o]||bg,r[o])}function Iw(n,e,t){let i=this.cache,s=e.length,r=gu(t,s);Cn(i,r)||(n.uniform1iv(this.addr,r),Rn(i,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||Sg,r[o])}function zw(n,e,t){let i=this.cache,s=e.length,r=gu(t,s);Cn(i,r)||(n.uniform1iv(this.addr,r),Rn(i,r));for(let o=0;o!==s;++o)t.setTextureCube(e[o]||Tg,r[o])}function Lw(n,e,t){let i=this.cache,s=e.length,r=gu(t,s);Cn(i,r)||(n.uniform1iv(this.addr,r),Rn(i,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||wg,r[o])}function Dw(n){switch(n){case 5126:return mw;case 35664:return gw;case 35665:return xw;case 35666:return yw;case 35674:return _w;case 35675:return vw;case 35676:return Mw;case 5124:case 35670:return bw;case 35667:case 35671:return ww;case 35668:case 35672:return Sw;case 35669:case 35673:return Tw;case 5125:return Ew;case 36294:return Aw;case 36295:return Cw;case 36296:return Rw;case 35678:case 36198:case 36298:case 36306:case 35682:return Pw;case 35679:case 36299:case 36307:return Iw;case 35680:case 36300:case 36308:case 36293:return zw;case 36289:case 36303:case 36311:case 36292:return Lw}}var Ed=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=pw(t.type)}},Ad=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Dw(t.type)}},Cd=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(e,t[a.id],i)}}},Td=/(\w+)(\])?(\[|\.)?/g;function hg(n,e){n.seq.push(e),n.map[e.id]=e}function Uw(n,e,t){let i=n.name,s=i.length;for(Td.lastIndex=0;;){let r=Td.exec(i),o=Td.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){hg(t,c===void 0?new Ed(a,n,e):new Ad(a,n,e));break}else{let u=t.map[a];u===void 0&&(u=new Cd(a),hg(t,u)),t=u}}}var Jo=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){let r=e.getActiveUniform(t,s),o=e.getUniformLocation(t,r.name);Uw(r,o,this)}}setValue(e,t,i,s){let r=this.map[t];r!==void 0&&r.setValue(e,i,s)}setOptional(e,t,i){let s=t[i];s!==void 0&&this.setValue(e,i,s)}static upload(e,t,i,s){for(let r=0,o=t.length;r!==o;++r){let a=t[r],l=i[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,s)}}static seqWithValue(e,t){let i=[];for(let s=0,r=e.length;s!==r;++s){let o=e[s];o.id in t&&i.push(o)}return i}};function ug(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}var Nw=37297,Fw=0;function kw(n,e){let t=n.split(`
`),i=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){let a=o+1;i.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return i.join(`
`)}var fg=new at;function Bw(n){At._getMatrix(fg,At.workingColorSpace,n);let e=`mat3( ${fg.elements.map(t=>t.toFixed(4))} )`;switch(At.getTransfer(n)){case Ja:return[e,"LinearTransferOETF"];case Ft:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function dg(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),r=(n.getShaderInfoLog(e)||"").trim();if(i&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+kw(n.getShaderSource(e),a)}else return r}function Ow(n,e){let t=Bw(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function Gw(n,e){let t;switch(e){case T0:t="Linear";break;case E0:t="Reinhard";break;case A0:t="Cineon";break;case Ch:t="ACESFilmic";break;case R0:t="AgX";break;case P0:t="Neutral";break;case C0:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var pu=new z;function Vw(){At.getLuminanceCoefficients(pu);let n=pu.x.toFixed(4),e=pu.y.toFixed(4),t=pu.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Hw(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ul).join(`
`)}function Ww(n){let e=[];for(let t in n){let i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function Xw(n,e){let t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(e,s),o=r.name,a=1;r.type===n.FLOAT_MAT2&&(a=2),r.type===n.FLOAT_MAT3&&(a=3),r.type===n.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:n.getAttribLocation(e,o),locationSize:a}}return t}function Ul(n){return n!==""}function pg(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function mg(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var qw=/^[ \t]*#include +<([\w\d./]+)>/gm;function Rd(n){return n.replace(qw,Zw)}var Yw=new Map;function Zw(n,e){let t=pt[e];if(t===void 0){let i=Yw.get(e);if(i!==void 0)t=pt[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("Can not resolve #include <"+e+">")}return Rd(t)}var $w=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function gg(n){return n.replace($w,Jw)}function Jw(n,e,t,i){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function xg(n){let e=`precision ${n.precision} float;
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
#define LOW_PRECISION`),e}function Kw(n){let e="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===Al?e="SHADOWMAP_TYPE_PCF":n.shadowMapType===s0?e="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===ns&&(e="SHADOWMAP_TYPE_VSM"),e}function Qw(n){let e="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case Lr:case Dr:e="ENVMAP_TYPE_CUBE";break;case Rl:e="ENVMAP_TYPE_CUBE_UV";break}return e}function jw(n){let e="ENVMAP_MODE_REFLECTION";return n.envMap&&n.envMapMode===Dr&&(e="ENVMAP_MODE_REFRACTION"),e}function eS(n){let e="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case ed:e="ENVMAP_BLENDING_MULTIPLY";break;case w0:e="ENVMAP_BLENDING_MIX";break;case S0:e="ENVMAP_BLENDING_ADD";break}return e}function tS(n){let e=n.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:i,maxMip:t}}function nS(n,e,t,i){let s=n.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,l=Kw(t),c=Qw(t),h=jw(t),u=eS(t),f=tS(t),d=Hw(t),g=Ww(r),x=s.createProgram(),m,p,y=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Ul).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Ul).join(`
`),p.length>0&&(p+=`
`)):(m=[xg(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ul).join(`
`),p=[xg(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Ts?"#define TONE_MAPPING":"",t.toneMapping!==Ts?pt.tonemapping_pars_fragment:"",t.toneMapping!==Ts?Gw("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",pt.colorspace_pars_fragment,Ow("linearToOutputTexel",t.outputColorSpace),Vw(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Ul).join(`
`)),o=Rd(o),o=pg(o,t),o=mg(o,t),a=Rd(a),a=pg(a,t),a=mg(a,t),o=gg(o),a=gg(a),t.isRawShaderMaterial!==!0&&(y=`#version 300 es
`,m=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",t.glslVersion===fd?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===fd?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let v=y+m+o,_=y+p+a,T=ug(s,s.VERTEX_SHADER,v),E=ug(s,s.FRAGMENT_SHADER,_);s.attachShader(x,T),s.attachShader(x,E),t.index0AttributeName!==void 0?s.bindAttribLocation(x,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function P(R){if(n.debug.checkShaderErrors){let L=s.getProgramInfoLog(x)||"",F=s.getShaderInfoLog(T)||"",V=s.getShaderInfoLog(E)||"",O=L.trim(),H=F.trim(),K=V.trim(),U=!0,q=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(U=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,x,T,E);else{let re=dg(s,T,"vertex"),ce=dg(s,E,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+O+`
`+re+`
`+ce)}else O!==""?console.warn("THREE.WebGLProgram: Program Info Log:",O):(H===""||K==="")&&(q=!1);q&&(R.diagnostics={runnable:U,programLog:O,vertexShader:{log:H,prefix:m},fragmentShader:{log:K,prefix:p}})}s.deleteShader(T),s.deleteShader(E),A=new Jo(s,x),M=Xw(s,x)}let A;this.getUniforms=function(){return A===void 0&&P(this),A};let M;this.getAttributes=function(){return M===void 0&&P(this),M};let b=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return b===!1&&(b=s.getProgramParameter(x,Nw)),b},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Fw++,this.cacheKey=e,this.usedTimes=1,this.program=x,this.vertexShader=T,this.fragmentShader=E,this}var iS=0,Pd=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,i=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(i),o=this._getShaderCacheForMaterial(e);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new Id(e),t.set(e,i)),i}},Id=class{constructor(e){this.id=iS++,this.code=e,this.usedTimes=0}};function sS(n,e,t,i,s,r,o){let a=new Io,l=new Pd,c=new Set,h=[],u=s.logarithmicDepthBuffer,f=s.vertexTextures,d=s.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(M){return c.add(M),M===0?"uv":`uv${M}`}function m(M,b,R,L,F){let V=L.fog,O=F.geometry,H=M.isMeshStandardMaterial?L.environment:null,K=(M.isMeshStandardMaterial?t:e).get(M.envMap||H),U=K&&K.mapping===Rl?K.image.height:null,q=g[M.type];M.precision!==null&&(d=s.getMaxPrecision(M.precision),d!==M.precision&&console.warn("THREE.WebGLProgram.getParameters:",M.precision,"not supported, using",d,"instead."));let re=O.morphAttributes.position||O.morphAttributes.normal||O.morphAttributes.color,ce=re!==void 0?re.length:0,Pe=0;O.morphAttributes.position!==void 0&&(Pe=1),O.morphAttributes.normal!==void 0&&(Pe=2),O.morphAttributes.color!==void 0&&(Pe=3);let et,wt,ct,$;if(q){let Lt=ss[q];et=Lt.vertexShader,wt=Lt.fragmentShader}else et=M.vertexShader,wt=M.fragmentShader,l.update(M),ct=l.getVertexShaderID(M),$=l.getFragmentShaderID(M);let ne=n.getRenderTarget(),Re=n.state.buffers.depth.getReversed(),We=F.isInstancedMesh===!0,Fe=F.isBatchedMesh===!0,xt=!!M.map,qt=!!M.matcap,I=!!K,se=!!M.aoMap,ee=!!M.lightMap,j=!!M.bumpMap,Q=!!M.normalMap,ye=!!M.displacementMap,le=!!M.emissiveMap,_e=!!M.metalnessMap,rt=!!M.roughnessMap,it=M.anisotropy>0,C=M.clearcoat>0,w=M.dispersion>0,B=M.iridescence>0,Y=M.sheen>0,ie=M.transmission>0,Z=it&&!!M.anisotropyMap,Ge=C&&!!M.clearcoatMap,ge=C&&!!M.clearcoatNormalMap,ke=C&&!!M.clearcoatRoughnessMap,Be=B&&!!M.iridescenceMap,he=B&&!!M.iridescenceThicknessMap,Te=Y&&!!M.sheenColorMap,Ke=Y&&!!M.sheenRoughnessMap,Ve=!!M.specularMap,we=!!M.specularColorMap,ht=!!M.specularIntensityMap,D=ie&&!!M.transmissionMap,pe=ie&&!!M.thicknessMap,ve=!!M.gradientMap,Ie=!!M.alphaMap,ue=M.alphaTest>0,te=!!M.alphaHash,Oe=!!M.extensions,ot=Ts;M.toneMapped&&(ne===null||ne.isXRRenderTarget===!0)&&(ot=n.toneMapping);let Yt={shaderID:q,shaderType:M.type,shaderName:M.name,vertexShader:et,fragmentShader:wt,defines:M.defines,customVertexShaderID:ct,customFragmentShaderID:$,isRawShaderMaterial:M.isRawShaderMaterial===!0,glslVersion:M.glslVersion,precision:d,batching:Fe,batchingColor:Fe&&F._colorsTexture!==null,instancing:We,instancingColor:We&&F.instanceColor!==null,instancingMorph:We&&F.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:ne===null?n.outputColorSpace:ne.isXRRenderTarget===!0?ne.texture.colorSpace:Rr,alphaToCoverage:!!M.alphaToCoverage,map:xt,matcap:qt,envMap:I,envMapMode:I&&K.mapping,envMapCubeUVHeight:U,aoMap:se,lightMap:ee,bumpMap:j,normalMap:Q,displacementMap:f&&ye,emissiveMap:le,normalMapObjectSpace:Q&&M.normalMapType===D0,normalMapTangentSpace:Q&&M.normalMapType===cd,metalnessMap:_e,roughnessMap:rt,anisotropy:it,anisotropyMap:Z,clearcoat:C,clearcoatMap:Ge,clearcoatNormalMap:ge,clearcoatRoughnessMap:ke,dispersion:w,iridescence:B,iridescenceMap:Be,iridescenceThicknessMap:he,sheen:Y,sheenColorMap:Te,sheenRoughnessMap:Ke,specularMap:Ve,specularColorMap:we,specularIntensityMap:ht,transmission:ie,transmissionMap:D,thicknessMap:pe,gradientMap:ve,opaque:M.transparent===!1&&M.blending===Ar&&M.alphaToCoverage===!1,alphaMap:Ie,alphaTest:ue,alphaHash:te,combine:M.combine,mapUv:xt&&x(M.map.channel),aoMapUv:se&&x(M.aoMap.channel),lightMapUv:ee&&x(M.lightMap.channel),bumpMapUv:j&&x(M.bumpMap.channel),normalMapUv:Q&&x(M.normalMap.channel),displacementMapUv:ye&&x(M.displacementMap.channel),emissiveMapUv:le&&x(M.emissiveMap.channel),metalnessMapUv:_e&&x(M.metalnessMap.channel),roughnessMapUv:rt&&x(M.roughnessMap.channel),anisotropyMapUv:Z&&x(M.anisotropyMap.channel),clearcoatMapUv:Ge&&x(M.clearcoatMap.channel),clearcoatNormalMapUv:ge&&x(M.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ke&&x(M.clearcoatRoughnessMap.channel),iridescenceMapUv:Be&&x(M.iridescenceMap.channel),iridescenceThicknessMapUv:he&&x(M.iridescenceThicknessMap.channel),sheenColorMapUv:Te&&x(M.sheenColorMap.channel),sheenRoughnessMapUv:Ke&&x(M.sheenRoughnessMap.channel),specularMapUv:Ve&&x(M.specularMap.channel),specularColorMapUv:we&&x(M.specularColorMap.channel),specularIntensityMapUv:ht&&x(M.specularIntensityMap.channel),transmissionMapUv:D&&x(M.transmissionMap.channel),thicknessMapUv:pe&&x(M.thicknessMap.channel),alphaMapUv:Ie&&x(M.alphaMap.channel),vertexTangents:!!O.attributes.tangent&&(Q||it),vertexColors:M.vertexColors,vertexAlphas:M.vertexColors===!0&&!!O.attributes.color&&O.attributes.color.itemSize===4,pointsUvs:F.isPoints===!0&&!!O.attributes.uv&&(xt||Ie),fog:!!V,useFog:M.fog===!0,fogExp2:!!V&&V.isFogExp2,flatShading:M.flatShading===!0&&M.wireframe===!1,sizeAttenuation:M.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:Re,skinning:F.isSkinnedMesh===!0,morphTargets:O.morphAttributes.position!==void 0,morphNormals:O.morphAttributes.normal!==void 0,morphColors:O.morphAttributes.color!==void 0,morphTargetsCount:ce,morphTextureStride:Pe,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbes:b.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:M.dithering,shadowMapEnabled:n.shadowMap.enabled&&R.length>0,shadowMapType:n.shadowMap.type,toneMapping:ot,decodeVideoTexture:xt&&M.map.isVideoTexture===!0&&At.getTransfer(M.map.colorSpace)===Ft,decodeVideoTextureEmissive:le&&M.emissiveMap.isVideoTexture===!0&&At.getTransfer(M.emissiveMap.colorSpace)===Ft,premultipliedAlpha:M.premultipliedAlpha,doubleSided:M.side===zt,flipSided:M.side===$n,useDepthPacking:M.depthPacking>=0,depthPacking:M.depthPacking||0,index0AttributeName:M.index0AttributeName,extensionClipCullDistance:Oe&&M.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Oe&&M.extensions.multiDraw===!0||Fe)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:M.customProgramCacheKey()};return Yt.vertexUv1s=c.has(1),Yt.vertexUv2s=c.has(2),Yt.vertexUv3s=c.has(3),c.clear(),Yt}function p(M){let b=[];if(M.shaderID?b.push(M.shaderID):(b.push(M.customVertexShaderID),b.push(M.customFragmentShaderID)),M.defines!==void 0)for(let R in M.defines)b.push(R),b.push(M.defines[R]);return M.isRawShaderMaterial===!1&&(y(b,M),v(b,M),b.push(n.outputColorSpace)),b.push(M.customProgramCacheKey),b.join()}function y(M,b){M.push(b.precision),M.push(b.outputColorSpace),M.push(b.envMapMode),M.push(b.envMapCubeUVHeight),M.push(b.mapUv),M.push(b.alphaMapUv),M.push(b.lightMapUv),M.push(b.aoMapUv),M.push(b.bumpMapUv),M.push(b.normalMapUv),M.push(b.displacementMapUv),M.push(b.emissiveMapUv),M.push(b.metalnessMapUv),M.push(b.roughnessMapUv),M.push(b.anisotropyMapUv),M.push(b.clearcoatMapUv),M.push(b.clearcoatNormalMapUv),M.push(b.clearcoatRoughnessMapUv),M.push(b.iridescenceMapUv),M.push(b.iridescenceThicknessMapUv),M.push(b.sheenColorMapUv),M.push(b.sheenRoughnessMapUv),M.push(b.specularMapUv),M.push(b.specularColorMapUv),M.push(b.specularIntensityMapUv),M.push(b.transmissionMapUv),M.push(b.thicknessMapUv),M.push(b.combine),M.push(b.fogExp2),M.push(b.sizeAttenuation),M.push(b.morphTargetsCount),M.push(b.morphAttributeCount),M.push(b.numDirLights),M.push(b.numPointLights),M.push(b.numSpotLights),M.push(b.numSpotLightMaps),M.push(b.numHemiLights),M.push(b.numRectAreaLights),M.push(b.numDirLightShadows),M.push(b.numPointLightShadows),M.push(b.numSpotLightShadows),M.push(b.numSpotLightShadowsWithMaps),M.push(b.numLightProbes),M.push(b.shadowMapType),M.push(b.toneMapping),M.push(b.numClippingPlanes),M.push(b.numClipIntersection),M.push(b.depthPacking)}function v(M,b){a.disableAll(),b.supportsVertexTextures&&a.enable(0),b.instancing&&a.enable(1),b.instancingColor&&a.enable(2),b.instancingMorph&&a.enable(3),b.matcap&&a.enable(4),b.envMap&&a.enable(5),b.normalMapObjectSpace&&a.enable(6),b.normalMapTangentSpace&&a.enable(7),b.clearcoat&&a.enable(8),b.iridescence&&a.enable(9),b.alphaTest&&a.enable(10),b.vertexColors&&a.enable(11),b.vertexAlphas&&a.enable(12),b.vertexUv1s&&a.enable(13),b.vertexUv2s&&a.enable(14),b.vertexUv3s&&a.enable(15),b.vertexTangents&&a.enable(16),b.anisotropy&&a.enable(17),b.alphaHash&&a.enable(18),b.batching&&a.enable(19),b.dispersion&&a.enable(20),b.batchingColor&&a.enable(21),b.gradientMap&&a.enable(22),M.push(a.mask),a.disableAll(),b.fog&&a.enable(0),b.useFog&&a.enable(1),b.flatShading&&a.enable(2),b.logarithmicDepthBuffer&&a.enable(3),b.reversedDepthBuffer&&a.enable(4),b.skinning&&a.enable(5),b.morphTargets&&a.enable(6),b.morphNormals&&a.enable(7),b.morphColors&&a.enable(8),b.premultipliedAlpha&&a.enable(9),b.shadowMapEnabled&&a.enable(10),b.doubleSided&&a.enable(11),b.flipSided&&a.enable(12),b.useDepthPacking&&a.enable(13),b.dithering&&a.enable(14),b.transmission&&a.enable(15),b.sheen&&a.enable(16),b.opaque&&a.enable(17),b.pointsUvs&&a.enable(18),b.decodeVideoTexture&&a.enable(19),b.decodeVideoTextureEmissive&&a.enable(20),b.alphaToCoverage&&a.enable(21),M.push(a.mask)}function _(M){let b=g[M.type],R;if(b){let L=ss[b];R=X0.clone(L.uniforms)}else R=M.uniforms;return R}function T(M,b){let R;for(let L=0,F=h.length;L<F;L++){let V=h[L];if(V.cacheKey===b){R=V,++R.usedTimes;break}}return R===void 0&&(R=new nS(n,b,M,r),h.push(R)),R}function E(M){if(--M.usedTimes===0){let b=h.indexOf(M);h[b]=h[h.length-1],h.pop(),M.destroy()}}function P(M){l.remove(M)}function A(){l.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:_,acquireProgram:T,releaseProgram:E,releaseShaderCache:P,programs:h,dispose:A}}function rS(){let n=new WeakMap;function e(o){return n.has(o)}function t(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function s(o,a,l){n.get(o)[a]=l}function r(){n=new WeakMap}return{has:e,get:t,remove:i,update:s,dispose:r}}function oS(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.z!==e.z?n.z-e.z:n.id-e.id}function yg(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function _g(){let n=[],e=0,t=[],i=[],s=[];function r(){e=0,t.length=0,i.length=0,s.length=0}function o(u,f,d,g,x,m){let p=n[e];return p===void 0?(p={id:u.id,object:u,geometry:f,material:d,groupOrder:g,renderOrder:u.renderOrder,z:x,group:m},n[e]=p):(p.id=u.id,p.object=u,p.geometry=f,p.material=d,p.groupOrder=g,p.renderOrder=u.renderOrder,p.z=x,p.group=m),e++,p}function a(u,f,d,g,x,m){let p=o(u,f,d,g,x,m);d.transmission>0?i.push(p):d.transparent===!0?s.push(p):t.push(p)}function l(u,f,d,g,x,m){let p=o(u,f,d,g,x,m);d.transmission>0?i.unshift(p):d.transparent===!0?s.unshift(p):t.unshift(p)}function c(u,f){t.length>1&&t.sort(u||oS),i.length>1&&i.sort(f||yg),s.length>1&&s.sort(f||yg)}function h(){for(let u=e,f=n.length;u<f;u++){let d=n[u];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:t,transmissive:i,transparent:s,init:r,push:a,unshift:l,finish:h,sort:c}}function aS(){let n=new WeakMap;function e(i,s){let r=n.get(i),o;return r===void 0?(o=new _g,n.set(i,[o])):s>=r.length?(o=new _g,r.push(o)):o=r[s],o}function t(){n=new WeakMap}return{get:e,dispose:t}}function lS(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new z,color:new me};break;case"SpotLight":t={position:new z,direction:new z,color:new me,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new z,color:new me,distance:0,decay:0};break;case"HemisphereLight":t={direction:new z,skyColor:new me,groundColor:new me};break;case"RectAreaLight":t={color:new me,position:new z,halfWidth:new z,halfHeight:new z};break}return n[e.id]=t,t}}}function cS(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new J};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new J};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new J,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}var hS=0;function uS(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function fS(n){let e=new lS,t=cS(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new z);let s=new z,r=new Dt,o=new Dt;function a(c){let h=0,u=0,f=0;for(let M=0;M<9;M++)i.probe[M].set(0,0,0);let d=0,g=0,x=0,m=0,p=0,y=0,v=0,_=0,T=0,E=0,P=0;c.sort(uS);for(let M=0,b=c.length;M<b;M++){let R=c[M],L=R.color,F=R.intensity,V=R.distance,O=R.shadow&&R.shadow.map?R.shadow.map.texture:null;if(R.isAmbientLight)h+=L.r*F,u+=L.g*F,f+=L.b*F;else if(R.isLightProbe){for(let H=0;H<9;H++)i.probe[H].addScaledVector(R.sh.coefficients[H],F);P++}else if(R.isDirectionalLight){let H=e.get(R);if(H.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){let K=R.shadow,U=t.get(R);U.shadowIntensity=K.intensity,U.shadowBias=K.bias,U.shadowNormalBias=K.normalBias,U.shadowRadius=K.radius,U.shadowMapSize=K.mapSize,i.directionalShadow[d]=U,i.directionalShadowMap[d]=O,i.directionalShadowMatrix[d]=R.shadow.matrix,y++}i.directional[d]=H,d++}else if(R.isSpotLight){let H=e.get(R);H.position.setFromMatrixPosition(R.matrixWorld),H.color.copy(L).multiplyScalar(F),H.distance=V,H.coneCos=Math.cos(R.angle),H.penumbraCos=Math.cos(R.angle*(1-R.penumbra)),H.decay=R.decay,i.spot[x]=H;let K=R.shadow;if(R.map&&(i.spotLightMap[T]=R.map,T++,K.updateMatrices(R),R.castShadow&&E++),i.spotLightMatrix[x]=K.matrix,R.castShadow){let U=t.get(R);U.shadowIntensity=K.intensity,U.shadowBias=K.bias,U.shadowNormalBias=K.normalBias,U.shadowRadius=K.radius,U.shadowMapSize=K.mapSize,i.spotShadow[x]=U,i.spotShadowMap[x]=O,_++}x++}else if(R.isRectAreaLight){let H=e.get(R);H.color.copy(L).multiplyScalar(F),H.halfWidth.set(R.width*.5,0,0),H.halfHeight.set(0,R.height*.5,0),i.rectArea[m]=H,m++}else if(R.isPointLight){let H=e.get(R);if(H.color.copy(R.color).multiplyScalar(R.intensity),H.distance=R.distance,H.decay=R.decay,R.castShadow){let K=R.shadow,U=t.get(R);U.shadowIntensity=K.intensity,U.shadowBias=K.bias,U.shadowNormalBias=K.normalBias,U.shadowRadius=K.radius,U.shadowMapSize=K.mapSize,U.shadowCameraNear=K.camera.near,U.shadowCameraFar=K.camera.far,i.pointShadow[g]=U,i.pointShadowMap[g]=O,i.pointShadowMatrix[g]=R.shadow.matrix,v++}i.point[g]=H,g++}else if(R.isHemisphereLight){let H=e.get(R);H.skyColor.copy(R.color).multiplyScalar(F),H.groundColor.copy(R.groundColor).multiplyScalar(F),i.hemi[p]=H,p++}}m>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=be.LTC_FLOAT_1,i.rectAreaLTC2=be.LTC_FLOAT_2):(i.rectAreaLTC1=be.LTC_HALF_1,i.rectAreaLTC2=be.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=u,i.ambient[2]=f;let A=i.hash;(A.directionalLength!==d||A.pointLength!==g||A.spotLength!==x||A.rectAreaLength!==m||A.hemiLength!==p||A.numDirectionalShadows!==y||A.numPointShadows!==v||A.numSpotShadows!==_||A.numSpotMaps!==T||A.numLightProbes!==P)&&(i.directional.length=d,i.spot.length=x,i.rectArea.length=m,i.point.length=g,i.hemi.length=p,i.directionalShadow.length=y,i.directionalShadowMap.length=y,i.pointShadow.length=v,i.pointShadowMap.length=v,i.spotShadow.length=_,i.spotShadowMap.length=_,i.directionalShadowMatrix.length=y,i.pointShadowMatrix.length=v,i.spotLightMatrix.length=_+T-E,i.spotLightMap.length=T,i.numSpotLightShadowsWithMaps=E,i.numLightProbes=P,A.directionalLength=d,A.pointLength=g,A.spotLength=x,A.rectAreaLength=m,A.hemiLength=p,A.numDirectionalShadows=y,A.numPointShadows=v,A.numSpotShadows=_,A.numSpotMaps=T,A.numLightProbes=P,i.version=hS++)}function l(c,h){let u=0,f=0,d=0,g=0,x=0,m=h.matrixWorldInverse;for(let p=0,y=c.length;p<y;p++){let v=c[p];if(v.isDirectionalLight){let _=i.directional[u];_.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(m),u++}else if(v.isSpotLight){let _=i.spot[d];_.position.setFromMatrixPosition(v.matrixWorld),_.position.applyMatrix4(m),_.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(m),d++}else if(v.isRectAreaLight){let _=i.rectArea[g];_.position.setFromMatrixPosition(v.matrixWorld),_.position.applyMatrix4(m),o.identity(),r.copy(v.matrixWorld),r.premultiply(m),o.extractRotation(r),_.halfWidth.set(v.width*.5,0,0),_.halfHeight.set(0,v.height*.5,0),_.halfWidth.applyMatrix4(o),_.halfHeight.applyMatrix4(o),g++}else if(v.isPointLight){let _=i.point[f];_.position.setFromMatrixPosition(v.matrixWorld),_.position.applyMatrix4(m),f++}else if(v.isHemisphereLight){let _=i.hemi[x];_.direction.setFromMatrixPosition(v.matrixWorld),_.direction.transformDirection(m),x++}}}return{setup:a,setupView:l,state:i}}function vg(n){let e=new fS(n),t=[],i=[];function s(h){c.camera=h,t.length=0,i.length=0}function r(h){t.push(h)}function o(h){i.push(h)}function a(){e.setup(t)}function l(h){e.setupView(t,h)}let c={lightsArray:t,shadowsArray:i,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:a,setupLightsView:l,pushLight:r,pushShadow:o}}function dS(n){let e=new WeakMap;function t(s,r=0){let o=e.get(s),a;return o===void 0?(a=new vg(n),e.set(s,[a])):r>=o.length?(a=new vg(n),o.push(a)):a=o[r],a}function i(){e=new WeakMap}return{get:t,dispose:i}}var pS=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,mS=`uniform sampler2D shadow_pass;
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
}`;function gS(n,e,t){let i=new Fo,s=new J,r=new J,o=new jt,a=new lh({depthPacking:L0}),l=new ch,c={},h=t.maxTextureSize,u={[_s]:$n,[$n]:_s,[zt]:zt},f=new ii({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new J},radius:{value:4}},vertexShader:pS,fragmentShader:mS}),d=f.clone();d.defines.HORIZONTAL_PASS=1;let g=new _t;g.setAttribute("position",new Ut(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new Ne(g,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Al;let p=this.type;this.render=function(E,P,A){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||E.length===0)return;let M=n.getRenderTarget(),b=n.getActiveCubeFace(),R=n.getActiveMipmapLevel(),L=n.state;L.setBlending(Ss),L.buffers.depth.getReversed()===!0?L.buffers.color.setClear(0,0,0,0):L.buffers.color.setClear(1,1,1,1),L.buffers.depth.setTest(!0),L.setScissorTest(!1);let F=p!==ns&&this.type===ns,V=p===ns&&this.type!==ns;for(let O=0,H=E.length;O<H;O++){let K=E[O],U=K.shadow;if(U===void 0){console.warn("THREE.WebGLShadowMap:",K,"has no shadow.");continue}if(U.autoUpdate===!1&&U.needsUpdate===!1)continue;s.copy(U.mapSize);let q=U.getFrameExtents();if(s.multiply(q),r.copy(U.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/q.x),s.x=r.x*q.x,U.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/q.y),s.y=r.y*q.y,U.mapSize.y=r.y)),U.map===null||F===!0||V===!0){let ce=this.type!==ns?{minFilter:ni,magFilter:ni}:{};U.map!==null&&U.map.dispose(),U.map=new Qi(s.x,s.y,ce),U.map.texture.name=K.name+".shadowMap",U.camera.updateProjectionMatrix()}n.setRenderTarget(U.map),n.clear();let re=U.getViewportCount();for(let ce=0;ce<re;ce++){let Pe=U.getViewport(ce);o.set(r.x*Pe.x,r.y*Pe.y,r.x*Pe.z,r.y*Pe.w),L.viewport(o),U.updateMatrices(K,ce),i=U.getFrustum(),_(P,A,U.camera,K,this.type)}U.isPointLightShadow!==!0&&this.type===ns&&y(U,A),U.needsUpdate=!1}p=this.type,m.needsUpdate=!1,n.setRenderTarget(M,b,R)};function y(E,P){let A=e.update(x);f.defines.VSM_SAMPLES!==E.blurSamples&&(f.defines.VSM_SAMPLES=E.blurSamples,d.defines.VSM_SAMPLES=E.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),E.mapPass===null&&(E.mapPass=new Qi(s.x,s.y)),f.uniforms.shadow_pass.value=E.map.texture,f.uniforms.resolution.value=E.mapSize,f.uniforms.radius.value=E.radius,n.setRenderTarget(E.mapPass),n.clear(),n.renderBufferDirect(P,null,A,f,x,null),d.uniforms.shadow_pass.value=E.mapPass.texture,d.uniforms.resolution.value=E.mapSize,d.uniforms.radius.value=E.radius,n.setRenderTarget(E.map),n.clear(),n.renderBufferDirect(P,null,A,d,x,null)}function v(E,P,A,M){let b=null,R=A.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(R!==void 0)b=R;else if(b=A.isPointLight===!0?l:a,n.localClippingEnabled&&P.clipShadows===!0&&Array.isArray(P.clippingPlanes)&&P.clippingPlanes.length!==0||P.displacementMap&&P.displacementScale!==0||P.alphaMap&&P.alphaTest>0||P.map&&P.alphaTest>0||P.alphaToCoverage===!0){let L=b.uuid,F=P.uuid,V=c[L];V===void 0&&(V={},c[L]=V);let O=V[F];O===void 0&&(O=b.clone(),V[F]=O,P.addEventListener("dispose",T)),b=O}if(b.visible=P.visible,b.wireframe=P.wireframe,M===ns?b.side=P.shadowSide!==null?P.shadowSide:P.side:b.side=P.shadowSide!==null?P.shadowSide:u[P.side],b.alphaMap=P.alphaMap,b.alphaTest=P.alphaToCoverage===!0?.5:P.alphaTest,b.map=P.map,b.clipShadows=P.clipShadows,b.clippingPlanes=P.clippingPlanes,b.clipIntersection=P.clipIntersection,b.displacementMap=P.displacementMap,b.displacementScale=P.displacementScale,b.displacementBias=P.displacementBias,b.wireframeLinewidth=P.wireframeLinewidth,b.linewidth=P.linewidth,A.isPointLight===!0&&b.isMeshDistanceMaterial===!0){let L=n.properties.get(b);L.light=A}return b}function _(E,P,A,M,b){if(E.visible===!1)return;if(E.layers.test(P.layers)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&b===ns)&&(!E.frustumCulled||i.intersectsObject(E))){E.modelViewMatrix.multiplyMatrices(A.matrixWorldInverse,E.matrixWorld);let F=e.update(E),V=E.material;if(Array.isArray(V)){let O=F.groups;for(let H=0,K=O.length;H<K;H++){let U=O[H],q=V[U.materialIndex];if(q&&q.visible){let re=v(E,q,M,b);E.onBeforeShadow(n,E,P,A,F,re,U),n.renderBufferDirect(A,null,F,re,E,U),E.onAfterShadow(n,E,P,A,F,re,U)}}}else if(V.visible){let O=v(E,V,M,b);E.onBeforeShadow(n,E,P,A,F,O,null),n.renderBufferDirect(A,null,F,O,E,null),E.onAfterShadow(n,E,P,A,F,O,null)}}let L=E.children;for(let F=0,V=L.length;F<V;F++)_(L[F],P,A,M,b)}function T(E){E.target.removeEventListener("dispose",T);for(let A in c){let M=c[A],b=E.target.uuid;b in M&&(M[b].dispose(),delete M[b])}}}var xS={[Mh]:bh,[wh]:Eh,[Sh]:Ah,[Cr]:Th,[bh]:Mh,[Eh]:wh,[Ah]:Sh,[Th]:Cr};function yS(n,e){function t(){let D=!1,pe=new jt,ve=null,Ie=new jt(0,0,0,0);return{setMask:function(ue){ve!==ue&&!D&&(n.colorMask(ue,ue,ue,ue),ve=ue)},setLocked:function(ue){D=ue},setClear:function(ue,te,Oe,ot,Yt){Yt===!0&&(ue*=ot,te*=ot,Oe*=ot),pe.set(ue,te,Oe,ot),Ie.equals(pe)===!1&&(n.clearColor(ue,te,Oe,ot),Ie.copy(pe))},reset:function(){D=!1,ve=null,Ie.set(-1,0,0,0)}}}function i(){let D=!1,pe=!1,ve=null,Ie=null,ue=null;return{setReversed:function(te){if(pe!==te){let Oe=e.get("EXT_clip_control");te?Oe.clipControlEXT(Oe.LOWER_LEFT_EXT,Oe.ZERO_TO_ONE_EXT):Oe.clipControlEXT(Oe.LOWER_LEFT_EXT,Oe.NEGATIVE_ONE_TO_ONE_EXT),pe=te;let ot=ue;ue=null,this.setClear(ot)}},getReversed:function(){return pe},setTest:function(te){te?ne(n.DEPTH_TEST):Re(n.DEPTH_TEST)},setMask:function(te){ve!==te&&!D&&(n.depthMask(te),ve=te)},setFunc:function(te){if(pe&&(te=xS[te]),Ie!==te){switch(te){case Mh:n.depthFunc(n.NEVER);break;case bh:n.depthFunc(n.ALWAYS);break;case wh:n.depthFunc(n.LESS);break;case Cr:n.depthFunc(n.LEQUAL);break;case Sh:n.depthFunc(n.EQUAL);break;case Th:n.depthFunc(n.GEQUAL);break;case Eh:n.depthFunc(n.GREATER);break;case Ah:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}Ie=te}},setLocked:function(te){D=te},setClear:function(te){ue!==te&&(pe&&(te=1-te),n.clearDepth(te),ue=te)},reset:function(){D=!1,ve=null,Ie=null,ue=null,pe=!1}}}function s(){let D=!1,pe=null,ve=null,Ie=null,ue=null,te=null,Oe=null,ot=null,Yt=null;return{setTest:function(Lt){D||(Lt?ne(n.STENCIL_TEST):Re(n.STENCIL_TEST))},setMask:function(Lt){pe!==Lt&&!D&&(n.stencilMask(Lt),pe=Lt)},setFunc:function(Lt,us,Zi){(ve!==Lt||Ie!==us||ue!==Zi)&&(n.stencilFunc(Lt,us,Zi),ve=Lt,Ie=us,ue=Zi)},setOp:function(Lt,us,Zi){(te!==Lt||Oe!==us||ot!==Zi)&&(n.stencilOp(Lt,us,Zi),te=Lt,Oe=us,ot=Zi)},setLocked:function(Lt){D=Lt},setClear:function(Lt){Yt!==Lt&&(n.clearStencil(Lt),Yt=Lt)},reset:function(){D=!1,pe=null,ve=null,Ie=null,ue=null,te=null,Oe=null,ot=null,Yt=null}}}let r=new t,o=new i,a=new s,l=new WeakMap,c=new WeakMap,h={},u={},f=new WeakMap,d=[],g=null,x=!1,m=null,p=null,y=null,v=null,_=null,T=null,E=null,P=new me(0,0,0),A=0,M=!1,b=null,R=null,L=null,F=null,V=null,O=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),H=!1,K=0,U=n.getParameter(n.VERSION);U.indexOf("WebGL")!==-1?(K=parseFloat(/^WebGL (\d)/.exec(U)[1]),H=K>=1):U.indexOf("OpenGL ES")!==-1&&(K=parseFloat(/^OpenGL ES (\d)/.exec(U)[1]),H=K>=2);let q=null,re={},ce=n.getParameter(n.SCISSOR_BOX),Pe=n.getParameter(n.VIEWPORT),et=new jt().fromArray(ce),wt=new jt().fromArray(Pe);function ct(D,pe,ve,Ie){let ue=new Uint8Array(4),te=n.createTexture();n.bindTexture(D,te),n.texParameteri(D,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(D,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Oe=0;Oe<ve;Oe++)D===n.TEXTURE_3D||D===n.TEXTURE_2D_ARRAY?n.texImage3D(pe,0,n.RGBA,1,1,Ie,0,n.RGBA,n.UNSIGNED_BYTE,ue):n.texImage2D(pe+Oe,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,ue);return te}let $={};$[n.TEXTURE_2D]=ct(n.TEXTURE_2D,n.TEXTURE_2D,1),$[n.TEXTURE_CUBE_MAP]=ct(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),$[n.TEXTURE_2D_ARRAY]=ct(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),$[n.TEXTURE_3D]=ct(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),ne(n.DEPTH_TEST),o.setFunc(Cr),j(!1),Q(Kf),ne(n.CULL_FACE),se(Ss);function ne(D){h[D]!==!0&&(n.enable(D),h[D]=!0)}function Re(D){h[D]!==!1&&(n.disable(D),h[D]=!1)}function We(D,pe){return u[D]!==pe?(n.bindFramebuffer(D,pe),u[D]=pe,D===n.DRAW_FRAMEBUFFER&&(u[n.FRAMEBUFFER]=pe),D===n.FRAMEBUFFER&&(u[n.DRAW_FRAMEBUFFER]=pe),!0):!1}function Fe(D,pe){let ve=d,Ie=!1;if(D){ve=f.get(pe),ve===void 0&&(ve=[],f.set(pe,ve));let ue=D.textures;if(ve.length!==ue.length||ve[0]!==n.COLOR_ATTACHMENT0){for(let te=0,Oe=ue.length;te<Oe;te++)ve[te]=n.COLOR_ATTACHMENT0+te;ve.length=ue.length,Ie=!0}}else ve[0]!==n.BACK&&(ve[0]=n.BACK,Ie=!0);Ie&&n.drawBuffers(ve)}function xt(D){return g!==D?(n.useProgram(D),g=D,!0):!1}let qt={[Qs]:n.FUNC_ADD,[o0]:n.FUNC_SUBTRACT,[a0]:n.FUNC_REVERSE_SUBTRACT};qt[l0]=n.MIN,qt[c0]=n.MAX;let I={[h0]:n.ZERO,[u0]:n.ONE,[f0]:n.SRC_COLOR,[Xc]:n.SRC_ALPHA,[y0]:n.SRC_ALPHA_SATURATE,[g0]:n.DST_COLOR,[p0]:n.DST_ALPHA,[d0]:n.ONE_MINUS_SRC_COLOR,[qc]:n.ONE_MINUS_SRC_ALPHA,[x0]:n.ONE_MINUS_DST_COLOR,[m0]:n.ONE_MINUS_DST_ALPHA,[_0]:n.CONSTANT_COLOR,[v0]:n.ONE_MINUS_CONSTANT_COLOR,[M0]:n.CONSTANT_ALPHA,[b0]:n.ONE_MINUS_CONSTANT_ALPHA};function se(D,pe,ve,Ie,ue,te,Oe,ot,Yt,Lt){if(D===Ss){x===!0&&(Re(n.BLEND),x=!1);return}if(x===!1&&(ne(n.BLEND),x=!0),D!==r0){if(D!==m||Lt!==M){if((p!==Qs||_!==Qs)&&(n.blendEquation(n.FUNC_ADD),p=Qs,_=Qs),Lt)switch(D){case Ar:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Cl:n.blendFunc(n.ONE,n.ONE);break;case Qf:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case jf:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",D);break}else switch(D){case Ar:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Cl:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case Qf:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case jf:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",D);break}y=null,v=null,T=null,E=null,P.set(0,0,0),A=0,m=D,M=Lt}return}ue=ue||pe,te=te||ve,Oe=Oe||Ie,(pe!==p||ue!==_)&&(n.blendEquationSeparate(qt[pe],qt[ue]),p=pe,_=ue),(ve!==y||Ie!==v||te!==T||Oe!==E)&&(n.blendFuncSeparate(I[ve],I[Ie],I[te],I[Oe]),y=ve,v=Ie,T=te,E=Oe),(ot.equals(P)===!1||Yt!==A)&&(n.blendColor(ot.r,ot.g,ot.b,Yt),P.copy(ot),A=Yt),m=D,M=!1}function ee(D,pe){D.side===zt?Re(n.CULL_FACE):ne(n.CULL_FACE);let ve=D.side===$n;pe&&(ve=!ve),j(ve),D.blending===Ar&&D.transparent===!1?se(Ss):se(D.blending,D.blendEquation,D.blendSrc,D.blendDst,D.blendEquationAlpha,D.blendSrcAlpha,D.blendDstAlpha,D.blendColor,D.blendAlpha,D.premultipliedAlpha),o.setFunc(D.depthFunc),o.setTest(D.depthTest),o.setMask(D.depthWrite),r.setMask(D.colorWrite);let Ie=D.stencilWrite;a.setTest(Ie),Ie&&(a.setMask(D.stencilWriteMask),a.setFunc(D.stencilFunc,D.stencilRef,D.stencilFuncMask),a.setOp(D.stencilFail,D.stencilZFail,D.stencilZPass)),le(D.polygonOffset,D.polygonOffsetFactor,D.polygonOffsetUnits),D.alphaToCoverage===!0?ne(n.SAMPLE_ALPHA_TO_COVERAGE):Re(n.SAMPLE_ALPHA_TO_COVERAGE)}function j(D){b!==D&&(D?n.frontFace(n.CW):n.frontFace(n.CCW),b=D)}function Q(D){D!==n0?(ne(n.CULL_FACE),D!==R&&(D===Kf?n.cullFace(n.BACK):D===i0?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):Re(n.CULL_FACE),R=D}function ye(D){D!==L&&(H&&n.lineWidth(D),L=D)}function le(D,pe,ve){D?(ne(n.POLYGON_OFFSET_FILL),(F!==pe||V!==ve)&&(n.polygonOffset(pe,ve),F=pe,V=ve)):Re(n.POLYGON_OFFSET_FILL)}function _e(D){D?ne(n.SCISSOR_TEST):Re(n.SCISSOR_TEST)}function rt(D){D===void 0&&(D=n.TEXTURE0+O-1),q!==D&&(n.activeTexture(D),q=D)}function it(D,pe,ve){ve===void 0&&(q===null?ve=n.TEXTURE0+O-1:ve=q);let Ie=re[ve];Ie===void 0&&(Ie={type:void 0,texture:void 0},re[ve]=Ie),(Ie.type!==D||Ie.texture!==pe)&&(q!==ve&&(n.activeTexture(ve),q=ve),n.bindTexture(D,pe||$[D]),Ie.type=D,Ie.texture=pe)}function C(){let D=re[q];D!==void 0&&D.type!==void 0&&(n.bindTexture(D.type,null),D.type=void 0,D.texture=void 0)}function w(){try{n.compressedTexImage2D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function B(){try{n.compressedTexImage3D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Y(){try{n.texSubImage2D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function ie(){try{n.texSubImage3D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Z(){try{n.compressedTexSubImage2D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Ge(){try{n.compressedTexSubImage3D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function ge(){try{n.texStorage2D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function ke(){try{n.texStorage3D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Be(){try{n.texImage2D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function he(){try{n.texImage3D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Te(D){et.equals(D)===!1&&(n.scissor(D.x,D.y,D.z,D.w),et.copy(D))}function Ke(D){wt.equals(D)===!1&&(n.viewport(D.x,D.y,D.z,D.w),wt.copy(D))}function Ve(D,pe){let ve=c.get(pe);ve===void 0&&(ve=new WeakMap,c.set(pe,ve));let Ie=ve.get(D);Ie===void 0&&(Ie=n.getUniformBlockIndex(pe,D.name),ve.set(D,Ie))}function we(D,pe){let Ie=c.get(pe).get(D);l.get(pe)!==Ie&&(n.uniformBlockBinding(pe,Ie,D.__bindingPointIndex),l.set(pe,Ie))}function ht(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),h={},q=null,re={},u={},f=new WeakMap,d=[],g=null,x=!1,m=null,p=null,y=null,v=null,_=null,T=null,E=null,P=new me(0,0,0),A=0,M=!1,b=null,R=null,L=null,F=null,V=null,et.set(0,0,n.canvas.width,n.canvas.height),wt.set(0,0,n.canvas.width,n.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:ne,disable:Re,bindFramebuffer:We,drawBuffers:Fe,useProgram:xt,setBlending:se,setMaterial:ee,setFlipSided:j,setCullFace:Q,setLineWidth:ye,setPolygonOffset:le,setScissorTest:_e,activeTexture:rt,bindTexture:it,unbindTexture:C,compressedTexImage2D:w,compressedTexImage3D:B,texImage2D:Be,texImage3D:he,updateUBOMapping:Ve,uniformBlockBinding:we,texStorage2D:ge,texStorage3D:ke,texSubImage2D:Y,texSubImage3D:ie,compressedTexSubImage2D:Z,compressedTexSubImage3D:Ge,scissor:Te,viewport:Ke,reset:ht}}function _S(n,e,t,i,s,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new J,h=new WeakMap,u,f=new WeakMap,d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(C,w){return d?new OffscreenCanvas(C,w):Qa("canvas")}function x(C,w,B){let Y=1,ie=it(C);if((ie.width>B||ie.height>B)&&(Y=B/Math.max(ie.width,ie.height)),Y<1)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap||typeof VideoFrame<"u"&&C instanceof VideoFrame){let Z=Math.floor(Y*ie.width),Ge=Math.floor(Y*ie.height);u===void 0&&(u=g(Z,Ge));let ge=w?g(Z,Ge):u;return ge.width=Z,ge.height=Ge,ge.getContext("2d").drawImage(C,0,0,Z,Ge),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ie.width+"x"+ie.height+") to ("+Z+"x"+Ge+")."),ge}else return"data"in C&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ie.width+"x"+ie.height+")."),C;return C}function m(C){return C.generateMipmaps}function p(C){n.generateMipmap(C)}function y(C){return C.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:C.isWebGL3DRenderTarget?n.TEXTURE_3D:C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function v(C,w,B,Y,ie=!1){if(C!==null){if(n[C]!==void 0)return n[C];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let Z=w;if(w===n.RED&&(B===n.FLOAT&&(Z=n.R32F),B===n.HALF_FLOAT&&(Z=n.R16F),B===n.UNSIGNED_BYTE&&(Z=n.R8)),w===n.RED_INTEGER&&(B===n.UNSIGNED_BYTE&&(Z=n.R8UI),B===n.UNSIGNED_SHORT&&(Z=n.R16UI),B===n.UNSIGNED_INT&&(Z=n.R32UI),B===n.BYTE&&(Z=n.R8I),B===n.SHORT&&(Z=n.R16I),B===n.INT&&(Z=n.R32I)),w===n.RG&&(B===n.FLOAT&&(Z=n.RG32F),B===n.HALF_FLOAT&&(Z=n.RG16F),B===n.UNSIGNED_BYTE&&(Z=n.RG8)),w===n.RG_INTEGER&&(B===n.UNSIGNED_BYTE&&(Z=n.RG8UI),B===n.UNSIGNED_SHORT&&(Z=n.RG16UI),B===n.UNSIGNED_INT&&(Z=n.RG32UI),B===n.BYTE&&(Z=n.RG8I),B===n.SHORT&&(Z=n.RG16I),B===n.INT&&(Z=n.RG32I)),w===n.RGB_INTEGER&&(B===n.UNSIGNED_BYTE&&(Z=n.RGB8UI),B===n.UNSIGNED_SHORT&&(Z=n.RGB16UI),B===n.UNSIGNED_INT&&(Z=n.RGB32UI),B===n.BYTE&&(Z=n.RGB8I),B===n.SHORT&&(Z=n.RGB16I),B===n.INT&&(Z=n.RGB32I)),w===n.RGBA_INTEGER&&(B===n.UNSIGNED_BYTE&&(Z=n.RGBA8UI),B===n.UNSIGNED_SHORT&&(Z=n.RGBA16UI),B===n.UNSIGNED_INT&&(Z=n.RGBA32UI),B===n.BYTE&&(Z=n.RGBA8I),B===n.SHORT&&(Z=n.RGBA16I),B===n.INT&&(Z=n.RGBA32I)),w===n.RGB&&(B===n.UNSIGNED_INT_5_9_9_9_REV&&(Z=n.RGB9_E5),B===n.UNSIGNED_INT_10F_11F_11F_REV&&(Z=n.R11F_G11F_B10F)),w===n.RGBA){let Ge=ie?Ja:At.getTransfer(Y);B===n.FLOAT&&(Z=n.RGBA32F),B===n.HALF_FLOAT&&(Z=n.RGBA16F),B===n.UNSIGNED_BYTE&&(Z=Ge===Ft?n.SRGB8_ALPHA8:n.RGBA8),B===n.UNSIGNED_SHORT_4_4_4_4&&(Z=n.RGBA4),B===n.UNSIGNED_SHORT_5_5_5_1&&(Z=n.RGB5_A1)}return(Z===n.R16F||Z===n.R32F||Z===n.RG16F||Z===n.RG32F||Z===n.RGBA16F||Z===n.RGBA32F)&&e.get("EXT_color_buffer_float"),Z}function _(C,w){let B;return C?w===null||w===nr||w===Xo?B=n.DEPTH24_STENCIL8:w===Vi?B=n.DEPTH32F_STENCIL8:w===Ho&&(B=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):w===null||w===nr||w===Xo?B=n.DEPTH_COMPONENT24:w===Vi?B=n.DEPTH_COMPONENT32F:w===Ho&&(B=n.DEPTH_COMPONENT16),B}function T(C,w){return m(C)===!0||C.isFramebufferTexture&&C.minFilter!==ni&&C.minFilter!==Zn?Math.log2(Math.max(w.width,w.height))+1:C.mipmaps!==void 0&&C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?w.mipmaps.length:1}function E(C){let w=C.target;w.removeEventListener("dispose",E),A(w),w.isVideoTexture&&h.delete(w)}function P(C){let w=C.target;w.removeEventListener("dispose",P),b(w)}function A(C){let w=i.get(C);if(w.__webglInit===void 0)return;let B=C.source,Y=f.get(B);if(Y){let ie=Y[w.__cacheKey];ie.usedTimes--,ie.usedTimes===0&&M(C),Object.keys(Y).length===0&&f.delete(B)}i.remove(C)}function M(C){let w=i.get(C);n.deleteTexture(w.__webglTexture);let B=C.source,Y=f.get(B);delete Y[w.__cacheKey],o.memory.textures--}function b(C){let w=i.get(C);if(C.depthTexture&&(C.depthTexture.dispose(),i.remove(C.depthTexture)),C.isWebGLCubeRenderTarget)for(let Y=0;Y<6;Y++){if(Array.isArray(w.__webglFramebuffer[Y]))for(let ie=0;ie<w.__webglFramebuffer[Y].length;ie++)n.deleteFramebuffer(w.__webglFramebuffer[Y][ie]);else n.deleteFramebuffer(w.__webglFramebuffer[Y]);w.__webglDepthbuffer&&n.deleteRenderbuffer(w.__webglDepthbuffer[Y])}else{if(Array.isArray(w.__webglFramebuffer))for(let Y=0;Y<w.__webglFramebuffer.length;Y++)n.deleteFramebuffer(w.__webglFramebuffer[Y]);else n.deleteFramebuffer(w.__webglFramebuffer);if(w.__webglDepthbuffer&&n.deleteRenderbuffer(w.__webglDepthbuffer),w.__webglMultisampledFramebuffer&&n.deleteFramebuffer(w.__webglMultisampledFramebuffer),w.__webglColorRenderbuffer)for(let Y=0;Y<w.__webglColorRenderbuffer.length;Y++)w.__webglColorRenderbuffer[Y]&&n.deleteRenderbuffer(w.__webglColorRenderbuffer[Y]);w.__webglDepthRenderbuffer&&n.deleteRenderbuffer(w.__webglDepthRenderbuffer)}let B=C.textures;for(let Y=0,ie=B.length;Y<ie;Y++){let Z=i.get(B[Y]);Z.__webglTexture&&(n.deleteTexture(Z.__webglTexture),o.memory.textures--),i.remove(B[Y])}i.remove(C)}let R=0;function L(){R=0}function F(){let C=R;return C>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+C+" texture units while this GPU supports only "+s.maxTextures),R+=1,C}function V(C){let w=[];return w.push(C.wrapS),w.push(C.wrapT),w.push(C.wrapR||0),w.push(C.magFilter),w.push(C.minFilter),w.push(C.anisotropy),w.push(C.internalFormat),w.push(C.format),w.push(C.type),w.push(C.generateMipmaps),w.push(C.premultiplyAlpha),w.push(C.flipY),w.push(C.unpackAlignment),w.push(C.colorSpace),w.join()}function O(C,w){let B=i.get(C);if(C.isVideoTexture&&_e(C),C.isRenderTargetTexture===!1&&C.isExternalTexture!==!0&&C.version>0&&B.__version!==C.version){let Y=C.image;if(Y===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(Y.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{$(B,C,w);return}}else C.isExternalTexture&&(B.__webglTexture=C.sourceTexture?C.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,B.__webglTexture,n.TEXTURE0+w)}function H(C,w){let B=i.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&B.__version!==C.version){$(B,C,w);return}t.bindTexture(n.TEXTURE_2D_ARRAY,B.__webglTexture,n.TEXTURE0+w)}function K(C,w){let B=i.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&B.__version!==C.version){$(B,C,w);return}t.bindTexture(n.TEXTURE_3D,B.__webglTexture,n.TEXTURE0+w)}function U(C,w){let B=i.get(C);if(C.version>0&&B.__version!==C.version){ne(B,C,w);return}t.bindTexture(n.TEXTURE_CUBE_MAP,B.__webglTexture,n.TEXTURE0+w)}let q={[Ki]:n.REPEAT,[Ks]:n.CLAMP_TO_EDGE,[Yc]:n.MIRRORED_REPEAT},re={[ni]:n.NEAREST,[I0]:n.NEAREST_MIPMAP_NEAREST,[Pl]:n.NEAREST_MIPMAP_LINEAR,[Zn]:n.LINEAR,[Ph]:n.LINEAR_MIPMAP_NEAREST,[is]:n.LINEAR_MIPMAP_LINEAR},ce={[U0]:n.NEVER,[G0]:n.ALWAYS,[N0]:n.LESS,[hd]:n.LEQUAL,[F0]:n.EQUAL,[O0]:n.GEQUAL,[k0]:n.GREATER,[B0]:n.NOTEQUAL};function Pe(C,w){if(w.type===Vi&&e.has("OES_texture_float_linear")===!1&&(w.magFilter===Zn||w.magFilter===Ph||w.magFilter===Pl||w.magFilter===is||w.minFilter===Zn||w.minFilter===Ph||w.minFilter===Pl||w.minFilter===is)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(C,n.TEXTURE_WRAP_S,q[w.wrapS]),n.texParameteri(C,n.TEXTURE_WRAP_T,q[w.wrapT]),(C===n.TEXTURE_3D||C===n.TEXTURE_2D_ARRAY)&&n.texParameteri(C,n.TEXTURE_WRAP_R,q[w.wrapR]),n.texParameteri(C,n.TEXTURE_MAG_FILTER,re[w.magFilter]),n.texParameteri(C,n.TEXTURE_MIN_FILTER,re[w.minFilter]),w.compareFunction&&(n.texParameteri(C,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(C,n.TEXTURE_COMPARE_FUNC,ce[w.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(w.magFilter===ni||w.minFilter!==Pl&&w.minFilter!==is||w.type===Vi&&e.has("OES_texture_float_linear")===!1)return;if(w.anisotropy>1||i.get(w).__currentAnisotropy){let B=e.get("EXT_texture_filter_anisotropic");n.texParameterf(C,B.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(w.anisotropy,s.getMaxAnisotropy())),i.get(w).__currentAnisotropy=w.anisotropy}}}function et(C,w){let B=!1;C.__webglInit===void 0&&(C.__webglInit=!0,w.addEventListener("dispose",E));let Y=w.source,ie=f.get(Y);ie===void 0&&(ie={},f.set(Y,ie));let Z=V(w);if(Z!==C.__cacheKey){ie[Z]===void 0&&(ie[Z]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,B=!0),ie[Z].usedTimes++;let Ge=ie[C.__cacheKey];Ge!==void 0&&(ie[C.__cacheKey].usedTimes--,Ge.usedTimes===0&&M(w)),C.__cacheKey=Z,C.__webglTexture=ie[Z].texture}return B}function wt(C,w,B){return Math.floor(Math.floor(C/B)/w)}function ct(C,w,B,Y){let Z=C.updateRanges;if(Z.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,w.width,w.height,B,Y,w.data);else{Z.sort((he,Te)=>he.start-Te.start);let Ge=0;for(let he=1;he<Z.length;he++){let Te=Z[Ge],Ke=Z[he],Ve=Te.start+Te.count,we=wt(Ke.start,w.width,4),ht=wt(Te.start,w.width,4);Ke.start<=Ve+1&&we===ht&&wt(Ke.start+Ke.count-1,w.width,4)===we?Te.count=Math.max(Te.count,Ke.start+Ke.count-Te.start):(++Ge,Z[Ge]=Ke)}Z.length=Ge+1;let ge=n.getParameter(n.UNPACK_ROW_LENGTH),ke=n.getParameter(n.UNPACK_SKIP_PIXELS),Be=n.getParameter(n.UNPACK_SKIP_ROWS);n.pixelStorei(n.UNPACK_ROW_LENGTH,w.width);for(let he=0,Te=Z.length;he<Te;he++){let Ke=Z[he],Ve=Math.floor(Ke.start/4),we=Math.ceil(Ke.count/4),ht=Ve%w.width,D=Math.floor(Ve/w.width),pe=we,ve=1;n.pixelStorei(n.UNPACK_SKIP_PIXELS,ht),n.pixelStorei(n.UNPACK_SKIP_ROWS,D),t.texSubImage2D(n.TEXTURE_2D,0,ht,D,pe,ve,B,Y,w.data)}C.clearUpdateRanges(),n.pixelStorei(n.UNPACK_ROW_LENGTH,ge),n.pixelStorei(n.UNPACK_SKIP_PIXELS,ke),n.pixelStorei(n.UNPACK_SKIP_ROWS,Be)}}function $(C,w,B){let Y=n.TEXTURE_2D;(w.isDataArrayTexture||w.isCompressedArrayTexture)&&(Y=n.TEXTURE_2D_ARRAY),w.isData3DTexture&&(Y=n.TEXTURE_3D);let ie=et(C,w),Z=w.source;t.bindTexture(Y,C.__webglTexture,n.TEXTURE0+B);let Ge=i.get(Z);if(Z.version!==Ge.__version||ie===!0){t.activeTexture(n.TEXTURE0+B);let ge=At.getPrimaries(At.workingColorSpace),ke=w.colorSpace===Es?null:At.getPrimaries(w.colorSpace),Be=w.colorSpace===Es||ge===ke?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,w.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,w.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Be);let he=x(w.image,!1,s.maxTextureSize);he=rt(w,he);let Te=r.convert(w.format,w.colorSpace),Ke=r.convert(w.type),Ve=v(w.internalFormat,Te,Ke,w.colorSpace,w.isVideoTexture);Pe(Y,w);let we,ht=w.mipmaps,D=w.isVideoTexture!==!0,pe=Ge.__version===void 0||ie===!0,ve=Z.dataReady,Ie=T(w,he);if(w.isDepthTexture)Ve=_(w.format===qo,w.type),pe&&(D?t.texStorage2D(n.TEXTURE_2D,1,Ve,he.width,he.height):t.texImage2D(n.TEXTURE_2D,0,Ve,he.width,he.height,0,Te,Ke,null));else if(w.isDataTexture)if(ht.length>0){D&&pe&&t.texStorage2D(n.TEXTURE_2D,Ie,Ve,ht[0].width,ht[0].height);for(let ue=0,te=ht.length;ue<te;ue++)we=ht[ue],D?ve&&t.texSubImage2D(n.TEXTURE_2D,ue,0,0,we.width,we.height,Te,Ke,we.data):t.texImage2D(n.TEXTURE_2D,ue,Ve,we.width,we.height,0,Te,Ke,we.data);w.generateMipmaps=!1}else D?(pe&&t.texStorage2D(n.TEXTURE_2D,Ie,Ve,he.width,he.height),ve&&ct(w,he,Te,Ke)):t.texImage2D(n.TEXTURE_2D,0,Ve,he.width,he.height,0,Te,Ke,he.data);else if(w.isCompressedTexture)if(w.isCompressedArrayTexture){D&&pe&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Ie,Ve,ht[0].width,ht[0].height,he.depth);for(let ue=0,te=ht.length;ue<te;ue++)if(we=ht[ue],w.format!==Ei)if(Te!==null)if(D){if(ve)if(w.layerUpdates.size>0){let Oe=_d(we.width,we.height,w.format,w.type);for(let ot of w.layerUpdates){let Yt=we.data.subarray(ot*Oe/we.data.BYTES_PER_ELEMENT,(ot+1)*Oe/we.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ue,0,0,ot,we.width,we.height,1,Te,Yt)}w.clearLayerUpdates()}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ue,0,0,0,we.width,we.height,he.depth,Te,we.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,ue,Ve,we.width,we.height,he.depth,0,we.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else D?ve&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,ue,0,0,0,we.width,we.height,he.depth,Te,Ke,we.data):t.texImage3D(n.TEXTURE_2D_ARRAY,ue,Ve,we.width,we.height,he.depth,0,Te,Ke,we.data)}else{D&&pe&&t.texStorage2D(n.TEXTURE_2D,Ie,Ve,ht[0].width,ht[0].height);for(let ue=0,te=ht.length;ue<te;ue++)we=ht[ue],w.format!==Ei?Te!==null?D?ve&&t.compressedTexSubImage2D(n.TEXTURE_2D,ue,0,0,we.width,we.height,Te,we.data):t.compressedTexImage2D(n.TEXTURE_2D,ue,Ve,we.width,we.height,0,we.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):D?ve&&t.texSubImage2D(n.TEXTURE_2D,ue,0,0,we.width,we.height,Te,Ke,we.data):t.texImage2D(n.TEXTURE_2D,ue,Ve,we.width,we.height,0,Te,Ke,we.data)}else if(w.isDataArrayTexture)if(D){if(pe&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Ie,Ve,he.width,he.height,he.depth),ve)if(w.layerUpdates.size>0){let ue=_d(he.width,he.height,w.format,w.type);for(let te of w.layerUpdates){let Oe=he.data.subarray(te*ue/he.data.BYTES_PER_ELEMENT,(te+1)*ue/he.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,te,he.width,he.height,1,Te,Ke,Oe)}w.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,he.width,he.height,he.depth,Te,Ke,he.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,Ve,he.width,he.height,he.depth,0,Te,Ke,he.data);else if(w.isData3DTexture)D?(pe&&t.texStorage3D(n.TEXTURE_3D,Ie,Ve,he.width,he.height,he.depth),ve&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,he.width,he.height,he.depth,Te,Ke,he.data)):t.texImage3D(n.TEXTURE_3D,0,Ve,he.width,he.height,he.depth,0,Te,Ke,he.data);else if(w.isFramebufferTexture){if(pe)if(D)t.texStorage2D(n.TEXTURE_2D,Ie,Ve,he.width,he.height);else{let ue=he.width,te=he.height;for(let Oe=0;Oe<Ie;Oe++)t.texImage2D(n.TEXTURE_2D,Oe,Ve,ue,te,0,Te,Ke,null),ue>>=1,te>>=1}}else if(ht.length>0){if(D&&pe){let ue=it(ht[0]);t.texStorage2D(n.TEXTURE_2D,Ie,Ve,ue.width,ue.height)}for(let ue=0,te=ht.length;ue<te;ue++)we=ht[ue],D?ve&&t.texSubImage2D(n.TEXTURE_2D,ue,0,0,Te,Ke,we):t.texImage2D(n.TEXTURE_2D,ue,Ve,Te,Ke,we);w.generateMipmaps=!1}else if(D){if(pe){let ue=it(he);t.texStorage2D(n.TEXTURE_2D,Ie,Ve,ue.width,ue.height)}ve&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,Te,Ke,he)}else t.texImage2D(n.TEXTURE_2D,0,Ve,Te,Ke,he);m(w)&&p(Y),Ge.__version=Z.version,w.onUpdate&&w.onUpdate(w)}C.__version=w.version}function ne(C,w,B){if(w.image.length!==6)return;let Y=et(C,w),ie=w.source;t.bindTexture(n.TEXTURE_CUBE_MAP,C.__webglTexture,n.TEXTURE0+B);let Z=i.get(ie);if(ie.version!==Z.__version||Y===!0){t.activeTexture(n.TEXTURE0+B);let Ge=At.getPrimaries(At.workingColorSpace),ge=w.colorSpace===Es?null:At.getPrimaries(w.colorSpace),ke=w.colorSpace===Es||Ge===ge?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,w.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,w.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,ke);let Be=w.isCompressedTexture||w.image[0].isCompressedTexture,he=w.image[0]&&w.image[0].isDataTexture,Te=[];for(let te=0;te<6;te++)!Be&&!he?Te[te]=x(w.image[te],!0,s.maxCubemapSize):Te[te]=he?w.image[te].image:w.image[te],Te[te]=rt(w,Te[te]);let Ke=Te[0],Ve=r.convert(w.format,w.colorSpace),we=r.convert(w.type),ht=v(w.internalFormat,Ve,we,w.colorSpace),D=w.isVideoTexture!==!0,pe=Z.__version===void 0||Y===!0,ve=ie.dataReady,Ie=T(w,Ke);Pe(n.TEXTURE_CUBE_MAP,w);let ue;if(Be){D&&pe&&t.texStorage2D(n.TEXTURE_CUBE_MAP,Ie,ht,Ke.width,Ke.height);for(let te=0;te<6;te++){ue=Te[te].mipmaps;for(let Oe=0;Oe<ue.length;Oe++){let ot=ue[Oe];w.format!==Ei?Ve!==null?D?ve&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+te,Oe,0,0,ot.width,ot.height,Ve,ot.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+te,Oe,ht,ot.width,ot.height,0,ot.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):D?ve&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+te,Oe,0,0,ot.width,ot.height,Ve,we,ot.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+te,Oe,ht,ot.width,ot.height,0,Ve,we,ot.data)}}}else{if(ue=w.mipmaps,D&&pe){ue.length>0&&Ie++;let te=it(Te[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,Ie,ht,te.width,te.height)}for(let te=0;te<6;te++)if(he){D?ve&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+te,0,0,0,Te[te].width,Te[te].height,Ve,we,Te[te].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+te,0,ht,Te[te].width,Te[te].height,0,Ve,we,Te[te].data);for(let Oe=0;Oe<ue.length;Oe++){let Yt=ue[Oe].image[te].image;D?ve&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+te,Oe+1,0,0,Yt.width,Yt.height,Ve,we,Yt.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+te,Oe+1,ht,Yt.width,Yt.height,0,Ve,we,Yt.data)}}else{D?ve&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+te,0,0,0,Ve,we,Te[te]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+te,0,ht,Ve,we,Te[te]);for(let Oe=0;Oe<ue.length;Oe++){let ot=ue[Oe];D?ve&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+te,Oe+1,0,0,Ve,we,ot.image[te]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+te,Oe+1,ht,Ve,we,ot.image[te])}}}m(w)&&p(n.TEXTURE_CUBE_MAP),Z.__version=ie.version,w.onUpdate&&w.onUpdate(w)}C.__version=w.version}function Re(C,w,B,Y,ie,Z){let Ge=r.convert(B.format,B.colorSpace),ge=r.convert(B.type),ke=v(B.internalFormat,Ge,ge,B.colorSpace),Be=i.get(w),he=i.get(B);if(he.__renderTarget=w,!Be.__hasExternalTextures){let Te=Math.max(1,w.width>>Z),Ke=Math.max(1,w.height>>Z);ie===n.TEXTURE_3D||ie===n.TEXTURE_2D_ARRAY?t.texImage3D(ie,Z,ke,Te,Ke,w.depth,0,Ge,ge,null):t.texImage2D(ie,Z,ke,Te,Ke,0,Ge,ge,null)}t.bindFramebuffer(n.FRAMEBUFFER,C),le(w)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,Y,ie,he.__webglTexture,0,ye(w)):(ie===n.TEXTURE_2D||ie>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&ie<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,Y,ie,he.__webglTexture,Z),t.bindFramebuffer(n.FRAMEBUFFER,null)}function We(C,w,B){if(n.bindRenderbuffer(n.RENDERBUFFER,C),w.depthBuffer){let Y=w.depthTexture,ie=Y&&Y.isDepthTexture?Y.type:null,Z=_(w.stencilBuffer,ie),Ge=w.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ge=ye(w);le(w)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,ge,Z,w.width,w.height):B?n.renderbufferStorageMultisample(n.RENDERBUFFER,ge,Z,w.width,w.height):n.renderbufferStorage(n.RENDERBUFFER,Z,w.width,w.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Ge,n.RENDERBUFFER,C)}else{let Y=w.textures;for(let ie=0;ie<Y.length;ie++){let Z=Y[ie],Ge=r.convert(Z.format,Z.colorSpace),ge=r.convert(Z.type),ke=v(Z.internalFormat,Ge,ge,Z.colorSpace),Be=ye(w);B&&le(w)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,Be,ke,w.width,w.height):le(w)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Be,ke,w.width,w.height):n.renderbufferStorage(n.RENDERBUFFER,ke,w.width,w.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Fe(C,w){if(w&&w.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(n.FRAMEBUFFER,C),!(w.depthTexture&&w.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let Y=i.get(w.depthTexture);Y.__renderTarget=w,(!Y.__webglTexture||w.depthTexture.image.width!==w.width||w.depthTexture.image.height!==w.height)&&(w.depthTexture.image.width=w.width,w.depthTexture.image.height=w.height,w.depthTexture.needsUpdate=!0),O(w.depthTexture,0);let ie=Y.__webglTexture,Z=ye(w);if(w.depthTexture.format===Eo)le(w)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,ie,0,Z):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,ie,0);else if(w.depthTexture.format===qo)le(w)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,ie,0,Z):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,ie,0);else throw new Error("Unknown depthTexture format")}function xt(C){let w=i.get(C),B=C.isWebGLCubeRenderTarget===!0;if(w.__boundDepthTexture!==C.depthTexture){let Y=C.depthTexture;if(w.__depthDisposeCallback&&w.__depthDisposeCallback(),Y){let ie=()=>{delete w.__boundDepthTexture,delete w.__depthDisposeCallback,Y.removeEventListener("dispose",ie)};Y.addEventListener("dispose",ie),w.__depthDisposeCallback=ie}w.__boundDepthTexture=Y}if(C.depthTexture&&!w.__autoAllocateDepthBuffer){if(B)throw new Error("target.depthTexture not supported in Cube render targets");let Y=C.texture.mipmaps;Y&&Y.length>0?Fe(w.__webglFramebuffer[0],C):Fe(w.__webglFramebuffer,C)}else if(B){w.__webglDepthbuffer=[];for(let Y=0;Y<6;Y++)if(t.bindFramebuffer(n.FRAMEBUFFER,w.__webglFramebuffer[Y]),w.__webglDepthbuffer[Y]===void 0)w.__webglDepthbuffer[Y]=n.createRenderbuffer(),We(w.__webglDepthbuffer[Y],C,!1);else{let ie=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Z=w.__webglDepthbuffer[Y];n.bindRenderbuffer(n.RENDERBUFFER,Z),n.framebufferRenderbuffer(n.FRAMEBUFFER,ie,n.RENDERBUFFER,Z)}}else{let Y=C.texture.mipmaps;if(Y&&Y.length>0?t.bindFramebuffer(n.FRAMEBUFFER,w.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,w.__webglFramebuffer),w.__webglDepthbuffer===void 0)w.__webglDepthbuffer=n.createRenderbuffer(),We(w.__webglDepthbuffer,C,!1);else{let ie=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Z=w.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,Z),n.framebufferRenderbuffer(n.FRAMEBUFFER,ie,n.RENDERBUFFER,Z)}}t.bindFramebuffer(n.FRAMEBUFFER,null)}function qt(C,w,B){let Y=i.get(C);w!==void 0&&Re(Y.__webglFramebuffer,C,C.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),B!==void 0&&xt(C)}function I(C){let w=C.texture,B=i.get(C),Y=i.get(w);C.addEventListener("dispose",P);let ie=C.textures,Z=C.isWebGLCubeRenderTarget===!0,Ge=ie.length>1;if(Ge||(Y.__webglTexture===void 0&&(Y.__webglTexture=n.createTexture()),Y.__version=w.version,o.memory.textures++),Z){B.__webglFramebuffer=[];for(let ge=0;ge<6;ge++)if(w.mipmaps&&w.mipmaps.length>0){B.__webglFramebuffer[ge]=[];for(let ke=0;ke<w.mipmaps.length;ke++)B.__webglFramebuffer[ge][ke]=n.createFramebuffer()}else B.__webglFramebuffer[ge]=n.createFramebuffer()}else{if(w.mipmaps&&w.mipmaps.length>0){B.__webglFramebuffer=[];for(let ge=0;ge<w.mipmaps.length;ge++)B.__webglFramebuffer[ge]=n.createFramebuffer()}else B.__webglFramebuffer=n.createFramebuffer();if(Ge)for(let ge=0,ke=ie.length;ge<ke;ge++){let Be=i.get(ie[ge]);Be.__webglTexture===void 0&&(Be.__webglTexture=n.createTexture(),o.memory.textures++)}if(C.samples>0&&le(C)===!1){B.__webglMultisampledFramebuffer=n.createFramebuffer(),B.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,B.__webglMultisampledFramebuffer);for(let ge=0;ge<ie.length;ge++){let ke=ie[ge];B.__webglColorRenderbuffer[ge]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,B.__webglColorRenderbuffer[ge]);let Be=r.convert(ke.format,ke.colorSpace),he=r.convert(ke.type),Te=v(ke.internalFormat,Be,he,ke.colorSpace,C.isXRRenderTarget===!0),Ke=ye(C);n.renderbufferStorageMultisample(n.RENDERBUFFER,Ke,Te,C.width,C.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ge,n.RENDERBUFFER,B.__webglColorRenderbuffer[ge])}n.bindRenderbuffer(n.RENDERBUFFER,null),C.depthBuffer&&(B.__webglDepthRenderbuffer=n.createRenderbuffer(),We(B.__webglDepthRenderbuffer,C,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(Z){t.bindTexture(n.TEXTURE_CUBE_MAP,Y.__webglTexture),Pe(n.TEXTURE_CUBE_MAP,w);for(let ge=0;ge<6;ge++)if(w.mipmaps&&w.mipmaps.length>0)for(let ke=0;ke<w.mipmaps.length;ke++)Re(B.__webglFramebuffer[ge][ke],C,w,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ge,ke);else Re(B.__webglFramebuffer[ge],C,w,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ge,0);m(w)&&p(n.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Ge){for(let ge=0,ke=ie.length;ge<ke;ge++){let Be=ie[ge],he=i.get(Be),Te=n.TEXTURE_2D;(C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(Te=C.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(Te,he.__webglTexture),Pe(Te,Be),Re(B.__webglFramebuffer,C,Be,n.COLOR_ATTACHMENT0+ge,Te,0),m(Be)&&p(Te)}t.unbindTexture()}else{let ge=n.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(ge=C.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(ge,Y.__webglTexture),Pe(ge,w),w.mipmaps&&w.mipmaps.length>0)for(let ke=0;ke<w.mipmaps.length;ke++)Re(B.__webglFramebuffer[ke],C,w,n.COLOR_ATTACHMENT0,ge,ke);else Re(B.__webglFramebuffer,C,w,n.COLOR_ATTACHMENT0,ge,0);m(w)&&p(ge),t.unbindTexture()}C.depthBuffer&&xt(C)}function se(C){let w=C.textures;for(let B=0,Y=w.length;B<Y;B++){let ie=w[B];if(m(ie)){let Z=y(C),Ge=i.get(ie).__webglTexture;t.bindTexture(Z,Ge),p(Z),t.unbindTexture()}}}let ee=[],j=[];function Q(C){if(C.samples>0){if(le(C)===!1){let w=C.textures,B=C.width,Y=C.height,ie=n.COLOR_BUFFER_BIT,Z=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Ge=i.get(C),ge=w.length>1;if(ge)for(let Be=0;Be<w.length;Be++)t.bindFramebuffer(n.FRAMEBUFFER,Ge.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Be,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,Ge.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Be,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,Ge.__webglMultisampledFramebuffer);let ke=C.texture.mipmaps;ke&&ke.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ge.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ge.__webglFramebuffer);for(let Be=0;Be<w.length;Be++){if(C.resolveDepthBuffer&&(C.depthBuffer&&(ie|=n.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&(ie|=n.STENCIL_BUFFER_BIT)),ge){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Ge.__webglColorRenderbuffer[Be]);let he=i.get(w[Be]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,he,0)}n.blitFramebuffer(0,0,B,Y,0,0,B,Y,ie,n.NEAREST),l===!0&&(ee.length=0,j.length=0,ee.push(n.COLOR_ATTACHMENT0+Be),C.depthBuffer&&C.resolveDepthBuffer===!1&&(ee.push(Z),j.push(Z),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,j)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,ee))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),ge)for(let Be=0;Be<w.length;Be++){t.bindFramebuffer(n.FRAMEBUFFER,Ge.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Be,n.RENDERBUFFER,Ge.__webglColorRenderbuffer[Be]);let he=i.get(w[Be]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,Ge.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Be,n.TEXTURE_2D,he,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ge.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.resolveDepthBuffer===!1&&l){let w=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[w])}}}function ye(C){return Math.min(s.maxSamples,C.samples)}function le(C){let w=i.get(C);return C.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&w.__useRenderToTexture!==!1}function _e(C){let w=o.render.frame;h.get(C)!==w&&(h.set(C,w),C.update())}function rt(C,w){let B=C.colorSpace,Y=C.format,ie=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||B!==Rr&&B!==Es&&(At.getTransfer(B)===Ft?(Y!==Ei||ie!==Gi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",B)),w}function it(C){return typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement?(c.width=C.naturalWidth||C.width,c.height=C.naturalHeight||C.height):typeof VideoFrame<"u"&&C instanceof VideoFrame?(c.width=C.displayWidth,c.height=C.displayHeight):(c.width=C.width,c.height=C.height),c}this.allocateTextureUnit=F,this.resetTextureUnits=L,this.setTexture2D=O,this.setTexture2DArray=H,this.setTexture3D=K,this.setTextureCube=U,this.rebindTextures=qt,this.setupRenderTarget=I,this.updateRenderTargetMipmap=se,this.updateMultisampleRenderTarget=Q,this.setupDepthRenderbuffer=xt,this.setupFrameBufferTexture=Re,this.useMultisampledRTT=le}function vS(n,e){function t(i,s=Es){let r,o=At.getTransfer(s);if(i===Gi)return n.UNSIGNED_BYTE;if(i===zh)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Lh)return n.UNSIGNED_SHORT_5_5_5_1;if(i===sd)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===rd)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===nd)return n.BYTE;if(i===id)return n.SHORT;if(i===Ho)return n.UNSIGNED_SHORT;if(i===Ih)return n.INT;if(i===nr)return n.UNSIGNED_INT;if(i===Vi)return n.FLOAT;if(i===Wo)return n.HALF_FLOAT;if(i===od)return n.ALPHA;if(i===ad)return n.RGB;if(i===Ei)return n.RGBA;if(i===Eo)return n.DEPTH_COMPONENT;if(i===qo)return n.DEPTH_STENCIL;if(i===Dh)return n.RED;if(i===Uh)return n.RED_INTEGER;if(i===ld)return n.RG;if(i===Nh)return n.RG_INTEGER;if(i===Fh)return n.RGBA_INTEGER;if(i===Il||i===zl||i===Ll||i===Dl)if(o===Ft)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===Il)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===zl)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Ll)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Dl)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===Il)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===zl)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Ll)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Dl)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===kh||i===Bh||i===Oh||i===Gh)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===kh)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Bh)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Oh)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Gh)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Vh||i===Hh||i===Wh)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(i===Vh||i===Hh)return o===Ft?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===Wh)return o===Ft?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===Xh||i===qh||i===Yh||i===Zh||i===$h||i===Jh||i===Kh||i===Qh||i===jh||i===eu||i===tu||i===nu||i===iu||i===su)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(i===Xh)return o===Ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===qh)return o===Ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Yh)return o===Ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Zh)return o===Ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===$h)return o===Ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Jh)return o===Ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Kh)return o===Ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Qh)return o===Ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===jh)return o===Ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===eu)return o===Ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===tu)return o===Ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===nu)return o===Ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===iu)return o===Ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===su)return o===Ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===ru||i===ou||i===au)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(i===ru)return o===Ft?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===ou)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===au)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===lu||i===cu||i===hu||i===uu)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(i===lu)return r.COMPRESSED_RED_RGTC1_EXT;if(i===cu)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===hu)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===uu)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Xo?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}var MS=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,bS=`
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

}`,zd=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let i=new ll(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new ii({vertexShader:MS,fragmentShader:bS,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Ne(new hn(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Ld=class extends vs{constructor(e,t){super();let i=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,u=null,f=null,d=null,g=null,x=typeof XRWebGLBinding<"u",m=new zd,p={},y=t.getContextAttributes(),v=null,_=null,T=[],E=[],P=new J,A=null,M=new Un;M.viewport=new jt;let b=new Un;b.viewport=new jt;let R=[M,b],L=new vh,F=null,V=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function($){let ne=T[$];return ne===void 0&&(ne=new zo,T[$]=ne),ne.getTargetRaySpace()},this.getControllerGrip=function($){let ne=T[$];return ne===void 0&&(ne=new zo,T[$]=ne),ne.getGripSpace()},this.getHand=function($){let ne=T[$];return ne===void 0&&(ne=new zo,T[$]=ne),ne.getHandSpace()};function O($){let ne=E.indexOf($.inputSource);if(ne===-1)return;let Re=T[ne];Re!==void 0&&(Re.update($.inputSource,$.frame,c||o),Re.dispatchEvent({type:$.type,data:$.inputSource}))}function H(){s.removeEventListener("select",O),s.removeEventListener("selectstart",O),s.removeEventListener("selectend",O),s.removeEventListener("squeeze",O),s.removeEventListener("squeezestart",O),s.removeEventListener("squeezeend",O),s.removeEventListener("end",H),s.removeEventListener("inputsourceschange",K);for(let $=0;$<T.length;$++){let ne=E[$];ne!==null&&(E[$]=null,T[$].disconnect(ne))}F=null,V=null,m.reset();for(let $ in p)delete p[$];e.setRenderTarget(v),d=null,f=null,u=null,s=null,_=null,ct.stop(),i.isPresenting=!1,e.setPixelRatio(A),e.setSize(P.width,P.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function($){r=$,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function($){a=$,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function($){c=$},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return u===null&&x&&(u=new XRWebGLBinding(s,t)),u},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function($){if(s=$,s!==null){if(v=e.getRenderTarget(),s.addEventListener("select",O),s.addEventListener("selectstart",O),s.addEventListener("selectend",O),s.addEventListener("squeeze",O),s.addEventListener("squeezestart",O),s.addEventListener("squeezeend",O),s.addEventListener("end",H),s.addEventListener("inputsourceschange",K),y.xrCompatible!==!0&&await t.makeXRCompatible(),A=e.getPixelRatio(),e.getSize(P),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let Re=null,We=null,Fe=null;y.depth&&(Fe=y.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Re=y.stencil?qo:Eo,We=y.stencil?Xo:nr);let xt={colorFormat:t.RGBA8,depthFormat:Fe,scaleFactor:r};u=this.getBinding(),f=u.createProjectionLayer(xt),s.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),_=new Qi(f.textureWidth,f.textureHeight,{format:Ei,type:Gi,depthTexture:new al(f.textureWidth,f.textureHeight,We,void 0,void 0,void 0,void 0,void 0,void 0,Re),stencilBuffer:y.stencil,colorSpace:e.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}else{let Re={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,t,Re),s.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),_=new Qi(d.framebufferWidth,d.framebufferHeight,{format:Ei,type:Gi,colorSpace:e.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),ct.setContext(s),ct.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function K($){for(let ne=0;ne<$.removed.length;ne++){let Re=$.removed[ne],We=E.indexOf(Re);We>=0&&(E[We]=null,T[We].disconnect(Re))}for(let ne=0;ne<$.added.length;ne++){let Re=$.added[ne],We=E.indexOf(Re);if(We===-1){for(let xt=0;xt<T.length;xt++)if(xt>=E.length){E.push(Re),We=xt;break}else if(E[xt]===null){E[xt]=Re,We=xt;break}if(We===-1)break}let Fe=T[We];Fe&&Fe.connect(Re)}}let U=new z,q=new z;function re($,ne,Re){U.setFromMatrixPosition(ne.matrixWorld),q.setFromMatrixPosition(Re.matrixWorld);let We=U.distanceTo(q),Fe=ne.projectionMatrix.elements,xt=Re.projectionMatrix.elements,qt=Fe[14]/(Fe[10]-1),I=Fe[14]/(Fe[10]+1),se=(Fe[9]+1)/Fe[5],ee=(Fe[9]-1)/Fe[5],j=(Fe[8]-1)/Fe[0],Q=(xt[8]+1)/xt[0],ye=qt*j,le=qt*Q,_e=We/(-j+Q),rt=_e*-j;if(ne.matrixWorld.decompose($.position,$.quaternion,$.scale),$.translateX(rt),$.translateZ(_e),$.matrixWorld.compose($.position,$.quaternion,$.scale),$.matrixWorldInverse.copy($.matrixWorld).invert(),Fe[10]===-1)$.projectionMatrix.copy(ne.projectionMatrix),$.projectionMatrixInverse.copy(ne.projectionMatrixInverse);else{let it=qt+_e,C=I+_e,w=ye-rt,B=le+(We-rt),Y=se*I/C*it,ie=ee*I/C*it;$.projectionMatrix.makePerspective(w,B,Y,ie,it,C),$.projectionMatrixInverse.copy($.projectionMatrix).invert()}}function ce($,ne){ne===null?$.matrixWorld.copy($.matrix):$.matrixWorld.multiplyMatrices(ne.matrixWorld,$.matrix),$.matrixWorldInverse.copy($.matrixWorld).invert()}this.updateCamera=function($){if(s===null)return;let ne=$.near,Re=$.far;m.texture!==null&&(m.depthNear>0&&(ne=m.depthNear),m.depthFar>0&&(Re=m.depthFar)),L.near=b.near=M.near=ne,L.far=b.far=M.far=Re,(F!==L.near||V!==L.far)&&(s.updateRenderState({depthNear:L.near,depthFar:L.far}),F=L.near,V=L.far),L.layers.mask=$.layers.mask|6,M.layers.mask=L.layers.mask&3,b.layers.mask=L.layers.mask&5;let We=$.parent,Fe=L.cameras;ce(L,We);for(let xt=0;xt<Fe.length;xt++)ce(Fe[xt],We);Fe.length===2?re(L,M,b):L.projectionMatrix.copy(M.projectionMatrix),Pe($,L,We)};function Pe($,ne,Re){Re===null?$.matrix.copy(ne.matrixWorld):($.matrix.copy(Re.matrixWorld),$.matrix.invert(),$.matrix.multiply(ne.matrixWorld)),$.matrix.decompose($.position,$.quaternion,$.scale),$.updateMatrixWorld(!0),$.projectionMatrix.copy(ne.projectionMatrix),$.projectionMatrixInverse.copy(ne.projectionMatrixInverse),$.isPerspectiveCamera&&($.fov=Ao*2*Math.atan(1/$.projectionMatrix.elements[5]),$.zoom=1)}this.getCamera=function(){return L},this.getFoveation=function(){if(!(f===null&&d===null))return l},this.setFoveation=function($){l=$,f!==null&&(f.fixedFoveation=$),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=$)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(L)},this.getCameraTexture=function($){return p[$]};let et=null;function wt($,ne){if(h=ne.getViewerPose(c||o),g=ne,h!==null){let Re=h.views;d!==null&&(e.setRenderTargetFramebuffer(_,d.framebuffer),e.setRenderTarget(_));let We=!1;Re.length!==L.cameras.length&&(L.cameras.length=0,We=!0);for(let I=0;I<Re.length;I++){let se=Re[I],ee=null;if(d!==null)ee=d.getViewport(se);else{let Q=u.getViewSubImage(f,se);ee=Q.viewport,I===0&&(e.setRenderTargetTextures(_,Q.colorTexture,Q.depthStencilTexture),e.setRenderTarget(_))}let j=R[I];j===void 0&&(j=new Un,j.layers.enable(I),j.viewport=new jt,R[I]=j),j.matrix.fromArray(se.transform.matrix),j.matrix.decompose(j.position,j.quaternion,j.scale),j.projectionMatrix.fromArray(se.projectionMatrix),j.projectionMatrixInverse.copy(j.projectionMatrix).invert(),j.viewport.set(ee.x,ee.y,ee.width,ee.height),I===0&&(L.matrix.copy(j.matrix),L.matrix.decompose(L.position,L.quaternion,L.scale)),We===!0&&L.cameras.push(j)}let Fe=s.enabledFeatures;if(Fe&&Fe.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&x){u=i.getBinding();let I=u.getDepthInformation(Re[0]);I&&I.isValid&&I.texture&&m.init(I,s.renderState)}if(Fe&&Fe.includes("camera-access")&&x){e.state.unbindTexture(),u=i.getBinding();for(let I=0;I<Re.length;I++){let se=Re[I].camera;if(se){let ee=p[se];ee||(ee=new ll,p[se]=ee);let j=u.getCameraImage(se);ee.sourceTexture=j}}}}for(let Re=0;Re<T.length;Re++){let We=E[Re],Fe=T[Re];We!==null&&Fe!==void 0&&Fe.update(We,ne,c||o)}et&&et($,ne),ne.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:ne}),g=null}let ct=new Mg;ct.setAnimationLoop(wt),this.setAnimationLoop=function($){et=$},this.dispose=function(){}}},Fr=new Bi,wS=new Dt;function SS(n,e){function t(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function i(m,p){p.color.getRGB(m.fogColor.value,md(n)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function s(m,p,y,v,_){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(m,p):p.isMeshToonMaterial?(r(m,p),u(m,p)):p.isMeshPhongMaterial?(r(m,p),h(m,p)):p.isMeshStandardMaterial?(r(m,p),f(m,p),p.isMeshPhysicalMaterial&&d(m,p,_)):p.isMeshMatcapMaterial?(r(m,p),g(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),x(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(o(m,p),p.isLineDashedMaterial&&a(m,p)):p.isPointsMaterial?l(m,p,y,v):p.isSpriteMaterial?c(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,t(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===$n&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,t(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===$n&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,t(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,t(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let y=e.get(p),v=y.envMap,_=y.envMapRotation;v&&(m.envMap.value=v,Fr.copy(_),Fr.x*=-1,Fr.y*=-1,Fr.z*=-1,v.isCubeTexture&&v.isRenderTargetTexture===!1&&(Fr.y*=-1,Fr.z*=-1),m.envMapRotation.value.setFromMatrix4(wS.makeRotationFromEuler(Fr)),m.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,m.aoMapTransform))}function o(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform))}function a(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function l(m,p,y,v){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*y,m.scale.value=v*.5,p.map&&(m.map.value=p.map,t(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function c(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function u(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function f(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function d(m,p,y){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===$n&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=y.texture,m.transmissionSamplerSize.value.set(y.width,y.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function x(m,p){let y=e.get(p).light;m.referencePosition.value.setFromMatrixPosition(y.matrixWorld),m.nearDistance.value=y.shadow.camera.near,m.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function TS(n,e,t,i){let s={},r={},o=[],a=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function l(y,v){let _=v.program;i.uniformBlockBinding(y,_)}function c(y,v){let _=s[y.id];_===void 0&&(g(y),_=h(y),s[y.id]=_,y.addEventListener("dispose",m));let T=v.program;i.updateUBOMapping(y,T);let E=e.render.frame;r[y.id]!==E&&(f(y),r[y.id]=E)}function h(y){let v=u();y.__bindingPointIndex=v;let _=n.createBuffer(),T=y.__size,E=y.usage;return n.bindBuffer(n.UNIFORM_BUFFER,_),n.bufferData(n.UNIFORM_BUFFER,T,E),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,v,_),_}function u(){for(let y=0;y<a;y++)if(o.indexOf(y)===-1)return o.push(y),y;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(y){let v=s[y.id],_=y.uniforms,T=y.__cache;n.bindBuffer(n.UNIFORM_BUFFER,v);for(let E=0,P=_.length;E<P;E++){let A=Array.isArray(_[E])?_[E]:[_[E]];for(let M=0,b=A.length;M<b;M++){let R=A[M];if(d(R,E,M,T)===!0){let L=R.__offset,F=Array.isArray(R.value)?R.value:[R.value],V=0;for(let O=0;O<F.length;O++){let H=F[O],K=x(H);typeof H=="number"||typeof H=="boolean"?(R.__data[0]=H,n.bufferSubData(n.UNIFORM_BUFFER,L+V,R.__data)):H.isMatrix3?(R.__data[0]=H.elements[0],R.__data[1]=H.elements[1],R.__data[2]=H.elements[2],R.__data[3]=0,R.__data[4]=H.elements[3],R.__data[5]=H.elements[4],R.__data[6]=H.elements[5],R.__data[7]=0,R.__data[8]=H.elements[6],R.__data[9]=H.elements[7],R.__data[10]=H.elements[8],R.__data[11]=0):(H.toArray(R.__data,V),V+=K.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,L,R.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function d(y,v,_,T){let E=y.value,P=v+"_"+_;if(T[P]===void 0)return typeof E=="number"||typeof E=="boolean"?T[P]=E:T[P]=E.clone(),!0;{let A=T[P];if(typeof E=="number"||typeof E=="boolean"){if(A!==E)return T[P]=E,!0}else if(A.equals(E)===!1)return A.copy(E),!0}return!1}function g(y){let v=y.uniforms,_=0,T=16;for(let P=0,A=v.length;P<A;P++){let M=Array.isArray(v[P])?v[P]:[v[P]];for(let b=0,R=M.length;b<R;b++){let L=M[b],F=Array.isArray(L.value)?L.value:[L.value];for(let V=0,O=F.length;V<O;V++){let H=F[V],K=x(H),U=_%T,q=U%K.boundary,re=U+q;_+=q,re!==0&&T-re<K.storage&&(_+=T-re),L.__data=new Float32Array(K.storage/Float32Array.BYTES_PER_ELEMENT),L.__offset=_,_+=K.storage}}}let E=_%T;return E>0&&(_+=T-E),y.__size=_,y.__cache={},this}function x(y){let v={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(v.boundary=4,v.storage=4):y.isVector2?(v.boundary=8,v.storage=8):y.isVector3||y.isColor?(v.boundary=16,v.storage=12):y.isVector4?(v.boundary=16,v.storage=16):y.isMatrix3?(v.boundary=48,v.storage=48):y.isMatrix4?(v.boundary=64,v.storage=64):y.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",y),v}function m(y){let v=y.target;v.removeEventListener("dispose",m);let _=o.indexOf(v.__bindingPointIndex);o.splice(_,1),n.deleteBuffer(s[v.id]),delete s[v.id],delete r[v.id]}function p(){for(let y in s)n.deleteBuffer(s[y]);o=[],s={},r={}}return{bind:l,update:c,dispose:p}}var mu=class{constructor(e={}){let{canvas:t=V0(),context:i=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:f=!1}=e;this.isWebGLRenderer=!0;let d;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=i.getContextAttributes().alpha}else d=o;let g=new Uint32Array(4),x=new Int32Array(4),m=null,p=null,y=[],v=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Ts,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let _=this,T=!1;this._outputColorSpace=Zt;let E=0,P=0,A=null,M=-1,b=null,R=new jt,L=new jt,F=null,V=new me(0),O=0,H=t.width,K=t.height,U=1,q=null,re=null,ce=new jt(0,0,H,K),Pe=new jt(0,0,H,K),et=!1,wt=new Fo,ct=!1,$=!1,ne=new Dt,Re=new z,We=new jt,Fe={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},xt=!1;function qt(){return A===null?U:1}let I=i;function se(S,N){return t.getContext(S,N)}try{let S={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"180"}`),t.addEventListener("webglcontextlost",ve,!1),t.addEventListener("webglcontextrestored",Ie,!1),t.addEventListener("webglcontextcreationerror",ue,!1),I===null){let N="webgl2";if(I=se(N,S),I===null)throw se(N)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(S){throw console.error("THREE.WebGLRenderer: "+S.message),S}let ee,j,Q,ye,le,_e,rt,it,C,w,B,Y,ie,Z,Ge,ge,ke,Be,he,Te,Ke,Ve,we,ht;function D(){ee=new Hb(I),ee.init(),Ve=new vS(I,ee),j=new Nb(I,ee,e,Ve),Q=new yS(I,ee),j.reversedDepthBuffer&&f&&Q.buffers.depth.setReversed(!0),ye=new qb(I),le=new rS,_e=new _S(I,ee,Q,le,j,Ve,ye),rt=new kb(_),it=new Vb(_),C=new Q_(I),we=new Db(I,C),w=new Wb(I,C,ye,we),B=new Zb(I,w,C,ye),he=new Yb(I,j,_e),ge=new Fb(le),Y=new sS(_,rt,it,ee,j,we,ge),ie=new SS(_,le),Z=new aS,Ge=new dS(ee),Be=new Lb(_,rt,it,Q,B,d,l),ke=new gS(_,B,j),ht=new TS(I,ye,j,Q),Te=new Ub(I,ee,ye),Ke=new Xb(I,ee,ye),ye.programs=Y.programs,_.capabilities=j,_.extensions=ee,_.properties=le,_.renderLists=Z,_.shadowMap=ke,_.state=Q,_.info=ye}D();let pe=new Ld(_,I);this.xr=pe,this.getContext=function(){return I},this.getContextAttributes=function(){return I.getContextAttributes()},this.forceContextLoss=function(){let S=ee.get("WEBGL_lose_context");S&&S.loseContext()},this.forceContextRestore=function(){let S=ee.get("WEBGL_lose_context");S&&S.restoreContext()},this.getPixelRatio=function(){return U},this.setPixelRatio=function(S){S!==void 0&&(U=S,this.setSize(H,K,!1))},this.getSize=function(S){return S.set(H,K)},this.setSize=function(S,N,W=!0){if(pe.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}H=S,K=N,t.width=Math.floor(S*U),t.height=Math.floor(N*U),W===!0&&(t.style.width=S+"px",t.style.height=N+"px"),this.setViewport(0,0,S,N)},this.getDrawingBufferSize=function(S){return S.set(H*U,K*U).floor()},this.setDrawingBufferSize=function(S,N,W){H=S,K=N,U=W,t.width=Math.floor(S*W),t.height=Math.floor(N*W),this.setViewport(0,0,S,N)},this.getCurrentViewport=function(S){return S.copy(R)},this.getViewport=function(S){return S.copy(ce)},this.setViewport=function(S,N,W,X){S.isVector4?ce.set(S.x,S.y,S.z,S.w):ce.set(S,N,W,X),Q.viewport(R.copy(ce).multiplyScalar(U).round())},this.getScissor=function(S){return S.copy(Pe)},this.setScissor=function(S,N,W,X){S.isVector4?Pe.set(S.x,S.y,S.z,S.w):Pe.set(S,N,W,X),Q.scissor(L.copy(Pe).multiplyScalar(U).round())},this.getScissorTest=function(){return et},this.setScissorTest=function(S){Q.setScissorTest(et=S)},this.setOpaqueSort=function(S){q=S},this.setTransparentSort=function(S){re=S},this.getClearColor=function(S){return S.copy(Be.getClearColor())},this.setClearColor=function(){Be.setClearColor(...arguments)},this.getClearAlpha=function(){return Be.getClearAlpha()},this.setClearAlpha=function(){Be.setClearAlpha(...arguments)},this.clear=function(S=!0,N=!0,W=!0){let X=0;if(S){let k=!1;if(A!==null){let fe=A.texture.format;k=fe===Fh||fe===Nh||fe===Uh}if(k){let fe=A.texture.type,Se=fe===Gi||fe===nr||fe===Ho||fe===Xo||fe===zh||fe===Lh,Ue=Be.getClearColor(),Ae=Be.getClearAlpha(),Je=Ue.r,je=Ue.g,qe=Ue.b;Se?(g[0]=Je,g[1]=je,g[2]=qe,g[3]=Ae,I.clearBufferuiv(I.COLOR,0,g)):(x[0]=Je,x[1]=je,x[2]=qe,x[3]=Ae,I.clearBufferiv(I.COLOR,0,x))}else X|=I.COLOR_BUFFER_BIT}N&&(X|=I.DEPTH_BUFFER_BIT),W&&(X|=I.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),I.clear(X)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",ve,!1),t.removeEventListener("webglcontextrestored",Ie,!1),t.removeEventListener("webglcontextcreationerror",ue,!1),Be.dispose(),Z.dispose(),Ge.dispose(),le.dispose(),rt.dispose(),it.dispose(),B.dispose(),we.dispose(),ht.dispose(),Y.dispose(),pe.dispose(),pe.removeEventListener("sessionstart",Zi),pe.removeEventListener("sessionend",ym),vr.stop()};function ve(S){S.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),T=!0}function Ie(){console.log("THREE.WebGLRenderer: Context Restored."),T=!1;let S=ye.autoReset,N=ke.enabled,W=ke.autoUpdate,X=ke.needsUpdate,k=ke.type;D(),ye.autoReset=S,ke.enabled=N,ke.autoUpdate=W,ke.needsUpdate=X,ke.type=k}function ue(S){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",S.statusMessage)}function te(S){let N=S.target;N.removeEventListener("dispose",te),Oe(N)}function Oe(S){ot(S),le.remove(S)}function ot(S){let N=le.get(S).programs;N!==void 0&&(N.forEach(function(W){Y.releaseProgram(W)}),S.isShaderMaterial&&Y.releaseShaderCache(S))}this.renderBufferDirect=function(S,N,W,X,k,fe){N===null&&(N=Fe);let Se=k.isMesh&&k.matrixWorld.determinant()<0,Ue=yy(S,N,W,X,k);Q.setMaterial(X,Se);let Ae=W.index,Je=1;if(X.wireframe===!0){if(Ae=w.getWireframeAttribute(W),Ae===void 0)return;Je=2}let je=W.drawRange,qe=W.attributes.position,yt=je.start*Je,Gt=(je.start+je.count)*Je;fe!==null&&(yt=Math.max(yt,fe.start*Je),Gt=Math.min(Gt,(fe.start+fe.count)*Je)),Ae!==null?(yt=Math.max(yt,0),Gt=Math.min(Gt,Ae.count)):qe!=null&&(yt=Math.max(yt,0),Gt=Math.min(Gt,qe.count));let dn=Gt-yt;if(dn<0||dn===1/0)return;we.setup(k,X,Ue,W,Ae);let Kt,Ht=Te;if(Ae!==null&&(Kt=C.get(Ae),Ht=Ke,Ht.setIndex(Kt)),k.isMesh)X.wireframe===!0?(Q.setLineWidth(X.wireframeLinewidth*qt()),Ht.setMode(I.LINES)):Ht.setMode(I.TRIANGLES);else if(k.isLine){let Ze=X.linewidth;Ze===void 0&&(Ze=1),Q.setLineWidth(Ze*qt()),k.isLineSegments?Ht.setMode(I.LINES):k.isLineLoop?Ht.setMode(I.LINE_LOOP):Ht.setMode(I.LINE_STRIP)}else k.isPoints?Ht.setMode(I.POINTS):k.isSprite&&Ht.setMode(I.TRIANGLES);if(k.isBatchedMesh)if(k._multiDrawInstances!==null)Co("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),Ht.renderMultiDrawInstances(k._multiDrawStarts,k._multiDrawCounts,k._multiDrawCount,k._multiDrawInstances);else if(ee.get("WEBGL_multi_draw"))Ht.renderMultiDraw(k._multiDrawStarts,k._multiDrawCounts,k._multiDrawCount);else{let Ze=k._multiDrawStarts,on=k._multiDrawCounts,Rt=k._multiDrawCount,di=Ae?C.get(Ae).bytesPerElement:1,oo=le.get(X).currentProgram.getUniforms();for(let pi=0;pi<Rt;pi++)oo.setValue(I,"_gl_DrawID",pi),Ht.render(Ze[pi]/di,on[pi])}else if(k.isInstancedMesh)Ht.renderInstances(yt,dn,k.count);else if(W.isInstancedBufferGeometry){let Ze=W._maxInstanceCount!==void 0?W._maxInstanceCount:1/0,on=Math.min(W.instanceCount,Ze);Ht.renderInstances(yt,dn,on)}else Ht.render(yt,dn)};function Yt(S,N,W){S.transparent===!0&&S.side===zt&&S.forceSinglePass===!1?(S.side=$n,S.needsUpdate=!0,gc(S,N,W),S.side=_s,S.needsUpdate=!0,gc(S,N,W),S.side=zt):gc(S,N,W)}this.compile=function(S,N,W=null){W===null&&(W=S),p=Ge.get(W),p.init(N),v.push(p),W.traverseVisible(function(k){k.isLight&&k.layers.test(N.layers)&&(p.pushLight(k),k.castShadow&&p.pushShadow(k))}),S!==W&&S.traverseVisible(function(k){k.isLight&&k.layers.test(N.layers)&&(p.pushLight(k),k.castShadow&&p.pushShadow(k))}),p.setupLights();let X=new Set;return S.traverse(function(k){if(!(k.isMesh||k.isPoints||k.isLine||k.isSprite))return;let fe=k.material;if(fe)if(Array.isArray(fe))for(let Se=0;Se<fe.length;Se++){let Ue=fe[Se];Yt(Ue,W,k),X.add(Ue)}else Yt(fe,W,k),X.add(fe)}),p=v.pop(),X},this.compileAsync=function(S,N,W=null){let X=this.compile(S,N,W);return new Promise(k=>{function fe(){if(X.forEach(function(Se){le.get(Se).currentProgram.isReady()&&X.delete(Se)}),X.size===0){k(S);return}setTimeout(fe,10)}ee.get("KHR_parallel_shader_compile")!==null?fe():setTimeout(fe,10)})};let Lt=null;function us(S){Lt&&Lt(S)}function Zi(){vr.stop()}function ym(){vr.start()}let vr=new Mg;vr.setAnimationLoop(us),typeof self<"u"&&vr.setContext(self),this.setAnimationLoop=function(S){Lt=S,pe.setAnimationLoop(S),S===null?vr.stop():vr.start()},pe.addEventListener("sessionstart",Zi),pe.addEventListener("sessionend",ym),this.render=function(S,N){if(N!==void 0&&N.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(T===!0)return;if(S.matrixWorldAutoUpdate===!0&&S.updateMatrixWorld(),N.parent===null&&N.matrixWorldAutoUpdate===!0&&N.updateMatrixWorld(),pe.enabled===!0&&pe.isPresenting===!0&&(pe.cameraAutoUpdate===!0&&pe.updateCamera(N),N=pe.getCamera()),S.isScene===!0&&S.onBeforeRender(_,S,N,A),p=Ge.get(S,v.length),p.init(N),v.push(p),ne.multiplyMatrices(N.projectionMatrix,N.matrixWorldInverse),wt.setFromProjectionMatrix(ne,ki,N.reversedDepth),$=this.localClippingEnabled,ct=ge.init(this.clippingPlanes,$),m=Z.get(S,y.length),m.init(),y.push(m),pe.enabled===!0&&pe.isPresenting===!0){let fe=_.xr.getDepthSensingMesh();fe!==null&&hf(fe,N,-1/0,_.sortObjects)}hf(S,N,0,_.sortObjects),m.finish(),_.sortObjects===!0&&m.sort(q,re),xt=pe.enabled===!1||pe.isPresenting===!1||pe.hasDepthSensing()===!1,xt&&Be.addToRenderList(m,S),this.info.render.frame++,ct===!0&&ge.beginShadows();let W=p.state.shadowsArray;ke.render(W,S,N),ct===!0&&ge.endShadows(),this.info.autoReset===!0&&this.info.reset();let X=m.opaque,k=m.transmissive;if(p.setupLights(),N.isArrayCamera){let fe=N.cameras;if(k.length>0)for(let Se=0,Ue=fe.length;Se<Ue;Se++){let Ae=fe[Se];vm(X,k,S,Ae)}xt&&Be.render(S);for(let Se=0,Ue=fe.length;Se<Ue;Se++){let Ae=fe[Se];_m(m,S,Ae,Ae.viewport)}}else k.length>0&&vm(X,k,S,N),xt&&Be.render(S),_m(m,S,N);A!==null&&P===0&&(_e.updateMultisampleRenderTarget(A),_e.updateRenderTargetMipmap(A)),S.isScene===!0&&S.onAfterRender(_,S,N),we.resetDefaultState(),M=-1,b=null,v.pop(),v.length>0?(p=v[v.length-1],ct===!0&&ge.setGlobalState(_.clippingPlanes,p.state.camera)):p=null,y.pop(),y.length>0?m=y[y.length-1]:m=null};function hf(S,N,W,X){if(S.visible===!1)return;if(S.layers.test(N.layers)){if(S.isGroup)W=S.renderOrder;else if(S.isLOD)S.autoUpdate===!0&&S.update(N);else if(S.isLight)p.pushLight(S),S.castShadow&&p.pushShadow(S);else if(S.isSprite){if(!S.frustumCulled||wt.intersectsSprite(S)){X&&We.setFromMatrixPosition(S.matrixWorld).applyMatrix4(ne);let Se=B.update(S),Ue=S.material;Ue.visible&&m.push(S,Se,Ue,W,We.z,null)}}else if((S.isMesh||S.isLine||S.isPoints)&&(!S.frustumCulled||wt.intersectsObject(S))){let Se=B.update(S),Ue=S.material;if(X&&(S.boundingSphere!==void 0?(S.boundingSphere===null&&S.computeBoundingSphere(),We.copy(S.boundingSphere.center)):(Se.boundingSphere===null&&Se.computeBoundingSphere(),We.copy(Se.boundingSphere.center)),We.applyMatrix4(S.matrixWorld).applyMatrix4(ne)),Array.isArray(Ue)){let Ae=Se.groups;for(let Je=0,je=Ae.length;Je<je;Je++){let qe=Ae[Je],yt=Ue[qe.materialIndex];yt&&yt.visible&&m.push(S,Se,yt,W,We.z,qe)}}else Ue.visible&&m.push(S,Se,Ue,W,We.z,null)}}let fe=S.children;for(let Se=0,Ue=fe.length;Se<Ue;Se++)hf(fe[Se],N,W,X)}function _m(S,N,W,X){let k=S.opaque,fe=S.transmissive,Se=S.transparent;p.setupLightsView(W),ct===!0&&ge.setGlobalState(_.clippingPlanes,W),X&&Q.viewport(R.copy(X)),k.length>0&&mc(k,N,W),fe.length>0&&mc(fe,N,W),Se.length>0&&mc(Se,N,W),Q.buffers.depth.setTest(!0),Q.buffers.depth.setMask(!0),Q.buffers.color.setMask(!0),Q.setPolygonOffset(!1)}function vm(S,N,W,X){if((W.isScene===!0?W.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[X.id]===void 0&&(p.state.transmissionRenderTarget[X.id]=new Qi(1,1,{generateMipmaps:!0,type:ee.has("EXT_color_buffer_half_float")||ee.has("EXT_color_buffer_float")?Wo:Gi,minFilter:is,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:At.workingColorSpace}));let fe=p.state.transmissionRenderTarget[X.id],Se=X.viewport||R;fe.setSize(Se.z*_.transmissionResolutionScale,Se.w*_.transmissionResolutionScale);let Ue=_.getRenderTarget(),Ae=_.getActiveCubeFace(),Je=_.getActiveMipmapLevel();_.setRenderTarget(fe),_.getClearColor(V),O=_.getClearAlpha(),O<1&&_.setClearColor(16777215,.5),_.clear(),xt&&Be.render(W);let je=_.toneMapping;_.toneMapping=Ts;let qe=X.viewport;if(X.viewport!==void 0&&(X.viewport=void 0),p.setupLightsView(X),ct===!0&&ge.setGlobalState(_.clippingPlanes,X),mc(S,W,X),_e.updateMultisampleRenderTarget(fe),_e.updateRenderTargetMipmap(fe),ee.has("WEBGL_multisampled_render_to_texture")===!1){let yt=!1;for(let Gt=0,dn=N.length;Gt<dn;Gt++){let Kt=N[Gt],Ht=Kt.object,Ze=Kt.geometry,on=Kt.material,Rt=Kt.group;if(on.side===zt&&Ht.layers.test(X.layers)){let di=on.side;on.side=$n,on.needsUpdate=!0,Mm(Ht,W,X,Ze,on,Rt),on.side=di,on.needsUpdate=!0,yt=!0}}yt===!0&&(_e.updateMultisampleRenderTarget(fe),_e.updateRenderTargetMipmap(fe))}_.setRenderTarget(Ue,Ae,Je),_.setClearColor(V,O),qe!==void 0&&(X.viewport=qe),_.toneMapping=je}function mc(S,N,W){let X=N.isScene===!0?N.overrideMaterial:null;for(let k=0,fe=S.length;k<fe;k++){let Se=S[k],Ue=Se.object,Ae=Se.geometry,Je=Se.group,je=Se.material;je.allowOverride===!0&&X!==null&&(je=X),Ue.layers.test(W.layers)&&Mm(Ue,N,W,Ae,je,Je)}}function Mm(S,N,W,X,k,fe){S.onBeforeRender(_,N,W,X,k,fe),S.modelViewMatrix.multiplyMatrices(W.matrixWorldInverse,S.matrixWorld),S.normalMatrix.getNormalMatrix(S.modelViewMatrix),k.onBeforeRender(_,N,W,X,S,fe),k.transparent===!0&&k.side===zt&&k.forceSinglePass===!1?(k.side=$n,k.needsUpdate=!0,_.renderBufferDirect(W,N,X,k,S,fe),k.side=_s,k.needsUpdate=!0,_.renderBufferDirect(W,N,X,k,S,fe),k.side=zt):_.renderBufferDirect(W,N,X,k,S,fe),S.onAfterRender(_,N,W,X,k,fe)}function gc(S,N,W){N.isScene!==!0&&(N=Fe);let X=le.get(S),k=p.state.lights,fe=p.state.shadowsArray,Se=k.state.version,Ue=Y.getParameters(S,k.state,fe,N,W),Ae=Y.getProgramCacheKey(Ue),Je=X.programs;X.environment=S.isMeshStandardMaterial?N.environment:null,X.fog=N.fog,X.envMap=(S.isMeshStandardMaterial?it:rt).get(S.envMap||X.environment),X.envMapRotation=X.environment!==null&&S.envMap===null?N.environmentRotation:S.envMapRotation,Je===void 0&&(S.addEventListener("dispose",te),Je=new Map,X.programs=Je);let je=Je.get(Ae);if(je!==void 0){if(X.currentProgram===je&&X.lightsStateVersion===Se)return wm(S,Ue),je}else Ue.uniforms=Y.getUniforms(S),S.onBeforeCompile(Ue,_),je=Y.acquireProgram(Ue,Ae),Je.set(Ae,je),X.uniforms=Ue.uniforms;let qe=X.uniforms;return(!S.isShaderMaterial&&!S.isRawShaderMaterial||S.clipping===!0)&&(qe.clippingPlanes=ge.uniform),wm(S,Ue),X.needsLights=vy(S),X.lightsStateVersion=Se,X.needsLights&&(qe.ambientLightColor.value=k.state.ambient,qe.lightProbe.value=k.state.probe,qe.directionalLights.value=k.state.directional,qe.directionalLightShadows.value=k.state.directionalShadow,qe.spotLights.value=k.state.spot,qe.spotLightShadows.value=k.state.spotShadow,qe.rectAreaLights.value=k.state.rectArea,qe.ltc_1.value=k.state.rectAreaLTC1,qe.ltc_2.value=k.state.rectAreaLTC2,qe.pointLights.value=k.state.point,qe.pointLightShadows.value=k.state.pointShadow,qe.hemisphereLights.value=k.state.hemi,qe.directionalShadowMap.value=k.state.directionalShadowMap,qe.directionalShadowMatrix.value=k.state.directionalShadowMatrix,qe.spotShadowMap.value=k.state.spotShadowMap,qe.spotLightMatrix.value=k.state.spotLightMatrix,qe.spotLightMap.value=k.state.spotLightMap,qe.pointShadowMap.value=k.state.pointShadowMap,qe.pointShadowMatrix.value=k.state.pointShadowMatrix),X.currentProgram=je,X.uniformsList=null,je}function bm(S){if(S.uniformsList===null){let N=S.currentProgram.getUniforms();S.uniformsList=Jo.seqWithValue(N.seq,S.uniforms)}return S.uniformsList}function wm(S,N){let W=le.get(S);W.outputColorSpace=N.outputColorSpace,W.batching=N.batching,W.batchingColor=N.batchingColor,W.instancing=N.instancing,W.instancingColor=N.instancingColor,W.instancingMorph=N.instancingMorph,W.skinning=N.skinning,W.morphTargets=N.morphTargets,W.morphNormals=N.morphNormals,W.morphColors=N.morphColors,W.morphTargetsCount=N.morphTargetsCount,W.numClippingPlanes=N.numClippingPlanes,W.numIntersection=N.numClipIntersection,W.vertexAlphas=N.vertexAlphas,W.vertexTangents=N.vertexTangents,W.toneMapping=N.toneMapping}function yy(S,N,W,X,k){N.isScene!==!0&&(N=Fe),_e.resetTextureUnits();let fe=N.fog,Se=X.isMeshStandardMaterial?N.environment:null,Ue=A===null?_.outputColorSpace:A.isXRRenderTarget===!0?A.texture.colorSpace:Rr,Ae=(X.isMeshStandardMaterial?it:rt).get(X.envMap||Se),Je=X.vertexColors===!0&&!!W.attributes.color&&W.attributes.color.itemSize===4,je=!!W.attributes.tangent&&(!!X.normalMap||X.anisotropy>0),qe=!!W.morphAttributes.position,yt=!!W.morphAttributes.normal,Gt=!!W.morphAttributes.color,dn=Ts;X.toneMapped&&(A===null||A.isXRRenderTarget===!0)&&(dn=_.toneMapping);let Kt=W.morphAttributes.position||W.morphAttributes.normal||W.morphAttributes.color,Ht=Kt!==void 0?Kt.length:0,Ze=le.get(X),on=p.state.lights;if(ct===!0&&($===!0||S!==b)){let qn=S===b&&X.id===M;ge.setState(X,S,qn)}let Rt=!1;X.version===Ze.__version?(Ze.needsLights&&Ze.lightsStateVersion!==on.state.version||Ze.outputColorSpace!==Ue||k.isBatchedMesh&&Ze.batching===!1||!k.isBatchedMesh&&Ze.batching===!0||k.isBatchedMesh&&Ze.batchingColor===!0&&k.colorTexture===null||k.isBatchedMesh&&Ze.batchingColor===!1&&k.colorTexture!==null||k.isInstancedMesh&&Ze.instancing===!1||!k.isInstancedMesh&&Ze.instancing===!0||k.isSkinnedMesh&&Ze.skinning===!1||!k.isSkinnedMesh&&Ze.skinning===!0||k.isInstancedMesh&&Ze.instancingColor===!0&&k.instanceColor===null||k.isInstancedMesh&&Ze.instancingColor===!1&&k.instanceColor!==null||k.isInstancedMesh&&Ze.instancingMorph===!0&&k.morphTexture===null||k.isInstancedMesh&&Ze.instancingMorph===!1&&k.morphTexture!==null||Ze.envMap!==Ae||X.fog===!0&&Ze.fog!==fe||Ze.numClippingPlanes!==void 0&&(Ze.numClippingPlanes!==ge.numPlanes||Ze.numIntersection!==ge.numIntersection)||Ze.vertexAlphas!==Je||Ze.vertexTangents!==je||Ze.morphTargets!==qe||Ze.morphNormals!==yt||Ze.morphColors!==Gt||Ze.toneMapping!==dn||Ze.morphTargetsCount!==Ht)&&(Rt=!0):(Rt=!0,Ze.__version=X.version);let di=Ze.currentProgram;Rt===!0&&(di=gc(X,N,k));let oo=!1,pi=!1,Da=!1,an=di.getUniforms(),wi=Ze.uniforms;if(Q.useProgram(di.program)&&(oo=!0,pi=!0,Da=!0),X.id!==M&&(M=X.id,pi=!0),oo||b!==S){Q.buffers.depth.getReversed()&&S.reversedDepth!==!0&&(S._reversedDepth=!0,S.updateProjectionMatrix()),an.setValue(I,"projectionMatrix",S.projectionMatrix),an.setValue(I,"viewMatrix",S.matrixWorldInverse);let ei=an.map.cameraPosition;ei!==void 0&&ei.setValue(I,Re.setFromMatrixPosition(S.matrixWorld)),j.logarithmicDepthBuffer&&an.setValue(I,"logDepthBufFC",2/(Math.log(S.far+1)/Math.LN2)),(X.isMeshPhongMaterial||X.isMeshToonMaterial||X.isMeshLambertMaterial||X.isMeshBasicMaterial||X.isMeshStandardMaterial||X.isShaderMaterial)&&an.setValue(I,"isOrthographic",S.isOrthographicCamera===!0),b!==S&&(b=S,pi=!0,Da=!0)}if(k.isSkinnedMesh){an.setOptional(I,k,"bindMatrix"),an.setOptional(I,k,"bindMatrixInverse");let qn=k.skeleton;qn&&(qn.boneTexture===null&&qn.computeBoneTexture(),an.setValue(I,"boneTexture",qn.boneTexture,_e))}k.isBatchedMesh&&(an.setOptional(I,k,"batchingTexture"),an.setValue(I,"batchingTexture",k._matricesTexture,_e),an.setOptional(I,k,"batchingIdTexture"),an.setValue(I,"batchingIdTexture",k._indirectTexture,_e),an.setOptional(I,k,"batchingColorTexture"),k._colorsTexture!==null&&an.setValue(I,"batchingColorTexture",k._colorsTexture,_e));let Si=W.morphAttributes;if((Si.position!==void 0||Si.normal!==void 0||Si.color!==void 0)&&he.update(k,W,di),(pi||Ze.receiveShadow!==k.receiveShadow)&&(Ze.receiveShadow=k.receiveShadow,an.setValue(I,"receiveShadow",k.receiveShadow)),X.isMeshGouraudMaterial&&X.envMap!==null&&(wi.envMap.value=Ae,wi.flipEnvMap.value=Ae.isCubeTexture&&Ae.isRenderTargetTexture===!1?-1:1),X.isMeshStandardMaterial&&X.envMap===null&&N.environment!==null&&(wi.envMapIntensity.value=N.environmentIntensity),pi&&(an.setValue(I,"toneMappingExposure",_.toneMappingExposure),Ze.needsLights&&_y(wi,Da),fe&&X.fog===!0&&ie.refreshFogUniforms(wi,fe),ie.refreshMaterialUniforms(wi,X,U,K,p.state.transmissionRenderTarget[S.id]),Jo.upload(I,bm(Ze),wi,_e)),X.isShaderMaterial&&X.uniformsNeedUpdate===!0&&(Jo.upload(I,bm(Ze),wi,_e),X.uniformsNeedUpdate=!1),X.isSpriteMaterial&&an.setValue(I,"center",k.center),an.setValue(I,"modelViewMatrix",k.modelViewMatrix),an.setValue(I,"normalMatrix",k.normalMatrix),an.setValue(I,"modelMatrix",k.matrixWorld),X.isShaderMaterial||X.isRawShaderMaterial){let qn=X.uniformsGroups;for(let ei=0,uf=qn.length;ei<uf;ei++){let Mr=qn[ei];ht.update(Mr,di),ht.bind(Mr,di)}}return di}function _y(S,N){S.ambientLightColor.needsUpdate=N,S.lightProbe.needsUpdate=N,S.directionalLights.needsUpdate=N,S.directionalLightShadows.needsUpdate=N,S.pointLights.needsUpdate=N,S.pointLightShadows.needsUpdate=N,S.spotLights.needsUpdate=N,S.spotLightShadows.needsUpdate=N,S.rectAreaLights.needsUpdate=N,S.hemisphereLights.needsUpdate=N}function vy(S){return S.isMeshLambertMaterial||S.isMeshToonMaterial||S.isMeshPhongMaterial||S.isMeshStandardMaterial||S.isShadowMaterial||S.isShaderMaterial&&S.lights===!0}this.getActiveCubeFace=function(){return E},this.getActiveMipmapLevel=function(){return P},this.getRenderTarget=function(){return A},this.setRenderTargetTextures=function(S,N,W){let X=le.get(S);X.__autoAllocateDepthBuffer=S.resolveDepthBuffer===!1,X.__autoAllocateDepthBuffer===!1&&(X.__useRenderToTexture=!1),le.get(S.texture).__webglTexture=N,le.get(S.depthTexture).__webglTexture=X.__autoAllocateDepthBuffer?void 0:W,X.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(S,N){let W=le.get(S);W.__webglFramebuffer=N,W.__useDefaultFramebuffer=N===void 0};let My=I.createFramebuffer();this.setRenderTarget=function(S,N=0,W=0){A=S,E=N,P=W;let X=!0,k=null,fe=!1,Se=!1;if(S){let Ae=le.get(S);if(Ae.__useDefaultFramebuffer!==void 0)Q.bindFramebuffer(I.FRAMEBUFFER,null),X=!1;else if(Ae.__webglFramebuffer===void 0)_e.setupRenderTarget(S);else if(Ae.__hasExternalTextures)_e.rebindTextures(S,le.get(S.texture).__webglTexture,le.get(S.depthTexture).__webglTexture);else if(S.depthBuffer){let qe=S.depthTexture;if(Ae.__boundDepthTexture!==qe){if(qe!==null&&le.has(qe)&&(S.width!==qe.image.width||S.height!==qe.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");_e.setupDepthRenderbuffer(S)}}let Je=S.texture;(Je.isData3DTexture||Je.isDataArrayTexture||Je.isCompressedArrayTexture)&&(Se=!0);let je=le.get(S).__webglFramebuffer;S.isWebGLCubeRenderTarget?(Array.isArray(je[N])?k=je[N][W]:k=je[N],fe=!0):S.samples>0&&_e.useMultisampledRTT(S)===!1?k=le.get(S).__webglMultisampledFramebuffer:Array.isArray(je)?k=je[W]:k=je,R.copy(S.viewport),L.copy(S.scissor),F=S.scissorTest}else R.copy(ce).multiplyScalar(U).floor(),L.copy(Pe).multiplyScalar(U).floor(),F=et;if(W!==0&&(k=My),Q.bindFramebuffer(I.FRAMEBUFFER,k)&&X&&Q.drawBuffers(S,k),Q.viewport(R),Q.scissor(L),Q.setScissorTest(F),fe){let Ae=le.get(S.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_CUBE_MAP_POSITIVE_X+N,Ae.__webglTexture,W)}else if(Se){let Ae=N;for(let Je=0;Je<S.textures.length;Je++){let je=le.get(S.textures[Je]);I.framebufferTextureLayer(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0+Je,je.__webglTexture,W,Ae)}}else if(S!==null&&W!==0){let Ae=le.get(S.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,Ae.__webglTexture,W)}M=-1},this.readRenderTargetPixels=function(S,N,W,X,k,fe,Se,Ue=0){if(!(S&&S.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ae=le.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&Se!==void 0&&(Ae=Ae[Se]),Ae){Q.bindFramebuffer(I.FRAMEBUFFER,Ae);try{let Je=S.textures[Ue],je=Je.format,qe=Je.type;if(!j.textureFormatReadable(je)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!j.textureTypeReadable(qe)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}N>=0&&N<=S.width-X&&W>=0&&W<=S.height-k&&(S.textures.length>1&&I.readBuffer(I.COLOR_ATTACHMENT0+Ue),I.readPixels(N,W,X,k,Ve.convert(je),Ve.convert(qe),fe))}finally{let Je=A!==null?le.get(A).__webglFramebuffer:null;Q.bindFramebuffer(I.FRAMEBUFFER,Je)}}},this.readRenderTargetPixelsAsync=async function(S,N,W,X,k,fe,Se,Ue=0){if(!(S&&S.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ae=le.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&Se!==void 0&&(Ae=Ae[Se]),Ae)if(N>=0&&N<=S.width-X&&W>=0&&W<=S.height-k){Q.bindFramebuffer(I.FRAMEBUFFER,Ae);let Je=S.textures[Ue],je=Je.format,qe=Je.type;if(!j.textureFormatReadable(je))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!j.textureTypeReadable(qe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let yt=I.createBuffer();I.bindBuffer(I.PIXEL_PACK_BUFFER,yt),I.bufferData(I.PIXEL_PACK_BUFFER,fe.byteLength,I.STREAM_READ),S.textures.length>1&&I.readBuffer(I.COLOR_ATTACHMENT0+Ue),I.readPixels(N,W,X,k,Ve.convert(je),Ve.convert(qe),0);let Gt=A!==null?le.get(A).__webglFramebuffer:null;Q.bindFramebuffer(I.FRAMEBUFFER,Gt);let dn=I.fenceSync(I.SYNC_GPU_COMMANDS_COMPLETE,0);return I.flush(),await H0(I,dn,4),I.bindBuffer(I.PIXEL_PACK_BUFFER,yt),I.getBufferSubData(I.PIXEL_PACK_BUFFER,0,fe),I.deleteBuffer(yt),I.deleteSync(dn),fe}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(S,N=null,W=0){let X=Math.pow(2,-W),k=Math.floor(S.image.width*X),fe=Math.floor(S.image.height*X),Se=N!==null?N.x:0,Ue=N!==null?N.y:0;_e.setTexture2D(S,0),I.copyTexSubImage2D(I.TEXTURE_2D,W,0,0,Se,Ue,k,fe),Q.unbindTexture()};let by=I.createFramebuffer(),wy=I.createFramebuffer();this.copyTextureToTexture=function(S,N,W=null,X=null,k=0,fe=null){fe===null&&(k!==0?(Co("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),fe=k,k=0):fe=0);let Se,Ue,Ae,Je,je,qe,yt,Gt,dn,Kt=S.isCompressedTexture?S.mipmaps[fe]:S.image;if(W!==null)Se=W.max.x-W.min.x,Ue=W.max.y-W.min.y,Ae=W.isBox3?W.max.z-W.min.z:1,Je=W.min.x,je=W.min.y,qe=W.isBox3?W.min.z:0;else{let Si=Math.pow(2,-k);Se=Math.floor(Kt.width*Si),Ue=Math.floor(Kt.height*Si),S.isDataArrayTexture?Ae=Kt.depth:S.isData3DTexture?Ae=Math.floor(Kt.depth*Si):Ae=1,Je=0,je=0,qe=0}X!==null?(yt=X.x,Gt=X.y,dn=X.z):(yt=0,Gt=0,dn=0);let Ht=Ve.convert(N.format),Ze=Ve.convert(N.type),on;N.isData3DTexture?(_e.setTexture3D(N,0),on=I.TEXTURE_3D):N.isDataArrayTexture||N.isCompressedArrayTexture?(_e.setTexture2DArray(N,0),on=I.TEXTURE_2D_ARRAY):(_e.setTexture2D(N,0),on=I.TEXTURE_2D),I.pixelStorei(I.UNPACK_FLIP_Y_WEBGL,N.flipY),I.pixelStorei(I.UNPACK_PREMULTIPLY_ALPHA_WEBGL,N.premultiplyAlpha),I.pixelStorei(I.UNPACK_ALIGNMENT,N.unpackAlignment);let Rt=I.getParameter(I.UNPACK_ROW_LENGTH),di=I.getParameter(I.UNPACK_IMAGE_HEIGHT),oo=I.getParameter(I.UNPACK_SKIP_PIXELS),pi=I.getParameter(I.UNPACK_SKIP_ROWS),Da=I.getParameter(I.UNPACK_SKIP_IMAGES);I.pixelStorei(I.UNPACK_ROW_LENGTH,Kt.width),I.pixelStorei(I.UNPACK_IMAGE_HEIGHT,Kt.height),I.pixelStorei(I.UNPACK_SKIP_PIXELS,Je),I.pixelStorei(I.UNPACK_SKIP_ROWS,je),I.pixelStorei(I.UNPACK_SKIP_IMAGES,qe);let an=S.isDataArrayTexture||S.isData3DTexture,wi=N.isDataArrayTexture||N.isData3DTexture;if(S.isDepthTexture){let Si=le.get(S),qn=le.get(N),ei=le.get(Si.__renderTarget),uf=le.get(qn.__renderTarget);Q.bindFramebuffer(I.READ_FRAMEBUFFER,ei.__webglFramebuffer),Q.bindFramebuffer(I.DRAW_FRAMEBUFFER,uf.__webglFramebuffer);for(let Mr=0;Mr<Ae;Mr++)an&&(I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,le.get(S).__webglTexture,k,qe+Mr),I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,le.get(N).__webglTexture,fe,dn+Mr)),I.blitFramebuffer(Je,je,Se,Ue,yt,Gt,Se,Ue,I.DEPTH_BUFFER_BIT,I.NEAREST);Q.bindFramebuffer(I.READ_FRAMEBUFFER,null),Q.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else if(k!==0||S.isRenderTargetTexture||le.has(S)){let Si=le.get(S),qn=le.get(N);Q.bindFramebuffer(I.READ_FRAMEBUFFER,by),Q.bindFramebuffer(I.DRAW_FRAMEBUFFER,wy);for(let ei=0;ei<Ae;ei++)an?I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,Si.__webglTexture,k,qe+ei):I.framebufferTexture2D(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,Si.__webglTexture,k),wi?I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,qn.__webglTexture,fe,dn+ei):I.framebufferTexture2D(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,qn.__webglTexture,fe),k!==0?I.blitFramebuffer(Je,je,Se,Ue,yt,Gt,Se,Ue,I.COLOR_BUFFER_BIT,I.NEAREST):wi?I.copyTexSubImage3D(on,fe,yt,Gt,dn+ei,Je,je,Se,Ue):I.copyTexSubImage2D(on,fe,yt,Gt,Je,je,Se,Ue);Q.bindFramebuffer(I.READ_FRAMEBUFFER,null),Q.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else wi?S.isDataTexture||S.isData3DTexture?I.texSubImage3D(on,fe,yt,Gt,dn,Se,Ue,Ae,Ht,Ze,Kt.data):N.isCompressedArrayTexture?I.compressedTexSubImage3D(on,fe,yt,Gt,dn,Se,Ue,Ae,Ht,Kt.data):I.texSubImage3D(on,fe,yt,Gt,dn,Se,Ue,Ae,Ht,Ze,Kt):S.isDataTexture?I.texSubImage2D(I.TEXTURE_2D,fe,yt,Gt,Se,Ue,Ht,Ze,Kt.data):S.isCompressedTexture?I.compressedTexSubImage2D(I.TEXTURE_2D,fe,yt,Gt,Kt.width,Kt.height,Ht,Kt.data):I.texSubImage2D(I.TEXTURE_2D,fe,yt,Gt,Se,Ue,Ht,Ze,Kt);I.pixelStorei(I.UNPACK_ROW_LENGTH,Rt),I.pixelStorei(I.UNPACK_IMAGE_HEIGHT,di),I.pixelStorei(I.UNPACK_SKIP_PIXELS,oo),I.pixelStorei(I.UNPACK_SKIP_ROWS,pi),I.pixelStorei(I.UNPACK_SKIP_IMAGES,Da),fe===0&&N.generateMipmaps&&I.generateMipmap(on),Q.unbindTexture()},this.initRenderTarget=function(S){le.get(S).__webglFramebuffer===void 0&&_e.setupRenderTarget(S)},this.initTexture=function(S){S.isCubeTexture?_e.setTextureCube(S,0):S.isData3DTexture?_e.setTexture3D(S,0):S.isDataArrayTexture||S.isCompressedArrayTexture?_e.setTexture2DArray(S,0):_e.setTexture2D(S,0),Q.unbindTexture()},this.resetState=function(){E=0,P=0,A=null,Q.reset(),we.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ki}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=At._getDrawingBufferColorSpace(e),t.unpackColorSpace=At._getUnpackColorSpace()}};var Nl=[],Ag=[],Ud={},Eg=n=>"tex/"+n+".webp?v=1";function Nd(n){let e=new Image,t=0;return e.decoding="async",new Promise((i,s)=>{e.onload=()=>e.decode().then(()=>i(e),()=>i(e)),e.onerror=()=>t++<3?setTimeout(()=>{e.src=Eg(n)+"&r="+t},500*t):s(Error("picture "+n)),e.src=Eg(n)})}function _i(n,e){if(Ud[n])return Ud[n];let t=Ud[n]=new En;return t.wrapS=t.wrapT=Ki,t.anisotropy=8,e&&(t.colorSpace=Zt),Ag.push(t),Nl.push(Nd(n).then(i=>{t.image=i,t.needsUpdate=!0})),t}function mt(n,e=!1){let t=n[0].index!==null,i=new Set(Object.keys(n[0].attributes)),s=new Set(Object.keys(n[0].morphAttributes)),r={},o={},a=n[0].morphTargetsRelative,l=new _t,c=0;for(let h=0;h<n.length;++h){let u=n[h],f=0;if(t!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let d in u.attributes){if(!i.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+d+'" attribute exists among all geometries, or in none of them.'),null;r[d]===void 0&&(r[d]=[]),r[d].push(u.attributes[d]),f++}if(f!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let d in u.morphAttributes){if(!s.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;o[d]===void 0&&(o[d]=[]),o[d].push(u.morphAttributes[d])}if(e){let d;if(t)d=u.index.count;else if(u.attributes.position!==void 0)d=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,d,h),c+=d}}if(t){let h=0,u=[];for(let f=0;f<n.length;++f){let d=n[f].index;for(let g=0;g<d.count;++g)u.push(d.getX(g)+h);h+=n[f].attributes.position.count}l.setIndex(u)}for(let h in r){let u=Cg(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,u)}for(let h in o){let u=o[h][0].length;if(u===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let f=0;f<u;++f){let d=[];for(let x=0;x<o[h].length;++x)d.push(o[h][x][f]);let g=Cg(d);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(g)}}return l}function Cg(n){let e,t,i,s=-1,r=0;for(let c=0;c<n.length;++c){let h=n[c];if(e===void 0&&(e=h.array.constructor),e!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=h.itemSize),t!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=h.normalized),i!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*t}let o=new e(r),a=new Ut(o,t,i),l=0;for(let c=0;c<n.length;++c){let h=n[c];if(h.isInterleavedBufferAttribute){let u=l/t;for(let f=0,d=h.count;f<d;f++)for(let g=0;g<t;g++){let x=h.getComponent(f,g);a.setComponent(f+u,g,x)}}else o.set(h.array,l);l+=h.count*t}return s!==void 0&&(a.gpuType=s),a}function Rg(n,e=1e-4){e=Math.max(e,Number.EPSILON);let t={},i=n.getIndex(),s=n.getAttribute("position"),r=i?i.count:s.count,o=0,a=Object.keys(n.attributes),l={},c={},h=[],u=["getX","getY","getZ","getW"],f=["setX","setY","setZ","setW"];for(let y=0,v=a.length;y<v;y++){let _=a[y],T=n.attributes[_];l[_]=new T.constructor(new T.array.constructor(T.count*T.itemSize),T.itemSize,T.normalized);let E=n.morphAttributes[_];E&&(c[_]||(c[_]=[]),E.forEach((P,A)=>{let M=new P.array.constructor(P.count*P.itemSize);c[_][A]=new P.constructor(M,P.itemSize,P.normalized)}))}let d=e*.5,g=Math.log10(1/e),x=Math.pow(10,g),m=d*x;for(let y=0;y<r;y++){let v=i?i.getX(y):y,_="";for(let T=0,E=a.length;T<E;T++){let P=a[T],A=n.getAttribute(P),M=A.itemSize;for(let b=0;b<M;b++)_+=`${~~(A[u[b]](v)*x+m)},`}if(_ in t)h.push(t[_]);else{for(let T=0,E=a.length;T<E;T++){let P=a[T],A=n.getAttribute(P),M=n.morphAttributes[P],b=A.itemSize,R=l[P],L=c[P];for(let F=0;F<b;F++){let V=u[F],O=f[F];if(R[O](o,A[V](v)),M)for(let H=0,K=M.length;H<K;H++)L[H][O](o,M[H][V](v))}}t[_]=o,h.push(o),o++}}let p=n.clone();for(let y in n.attributes){let v=l[y];if(p.setAttribute(y,new v.constructor(v.array.slice(0,o*v.itemSize),v.itemSize,v.normalized)),y in c)for(let _=0;_<c[y].length;_++){let T=c[y][_];p.morphAttributes[y][_]=new T.constructor(T.array.slice(0,o*T.itemSize),T.itemSize,T.normalized)}}return p.setIndex(h),p}var Fl=new z;function Ai(n,e,t,i,s,r){let o=2*Math.PI*s/4,a=Math.max(r-2*s,0),l=Math.PI/4;Fl.copy(e),Fl[i]=0,Fl.normalize();let c=.5*o/(o+a),h=1-Fl.angleTo(n)/l;return Math.sign(Fl[t])===1?h*c:a/(o+a)+c+c*(1-h)}var si=class n extends Nn{constructor(e=1,t=1,i=1,s=2,r=.1){let o=s*2+1;if(r=Math.min(e/2,t/2,i/2,r),super(1,1,1,o,o,o),this.type="RoundedBoxGeometry",this.parameters={width:e,height:t,depth:i,segments:s,radius:r},o===1)return;let a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;let l=new z,c=new z,h=new z(e,t,i).divideScalar(2).subScalar(r),u=this.attributes.position.array,f=this.attributes.normal.array,d=this.attributes.uv.array,g=u.length/6,x=new z,m=.5/o;for(let p=0,y=0;p<u.length;p+=3,y+=2)switch(l.fromArray(u,p),c.copy(l),c.x-=Math.sign(c.x)*m,c.y-=Math.sign(c.y)*m,c.z-=Math.sign(c.z)*m,c.normalize(),u[p+0]=h.x*Math.sign(l.x)+c.x*r,u[p+1]=h.y*Math.sign(l.y)+c.y*r,u[p+2]=h.z*Math.sign(l.z)+c.z*r,f[p+0]=c.x,f[p+1]=c.y,f[p+2]=c.z,Math.floor(p/g)){case 0:x.set(1,0,0),d[y+0]=Ai(x,c,"z","y",r,i),d[y+1]=1-Ai(x,c,"y","z",r,t);break;case 1:x.set(-1,0,0),d[y+0]=1-Ai(x,c,"z","y",r,i),d[y+1]=1-Ai(x,c,"y","z",r,t);break;case 2:x.set(0,1,0),d[y+0]=1-Ai(x,c,"x","z",r,e),d[y+1]=Ai(x,c,"z","x",r,i);break;case 3:x.set(0,-1,0),d[y+0]=1-Ai(x,c,"x","z",r,e),d[y+1]=1-Ai(x,c,"z","x",r,i);break;case 4:x.set(0,0,1),d[y+0]=1-Ai(x,c,"x","y",r,e),d[y+1]=1-Ai(x,c,"y","x",r,t);break;case 5:x.set(0,0,-1),d[y+0]=Ai(x,c,"x","y",r,e),d[y+1]=1-Ai(x,c,"y","x",r,t);break}}static fromJSON(e){return new n(e.width,e.height,e.depth,e.segments,e.radius)}};var jo=["#e8413c","#2f7df0","#f2b61f","#1fb574","#b25be8","#f27a2c"],As=[{id:"glass",name:"Glass Bay",blurb:"Open ice, nowhere to hide",shape:"circle",hole:0,rocks:[],sky:"day"},{id:"boulder",name:"Boulder Shelf",blurb:"Square floe, rocks to bank off",shape:"square",hole:0,rocks:[[0,0,.75],[.36,.36,.5],[-.36,.36,.5],[.36,-.36,.5],[-.36,-.36,.5]],sky:"dusk"},{id:"drain",name:"The Drain",blurb:"Open water in the middle",shape:"circle",hole:1.7,rocks:[],sky:"night"},{id:"clover",name:"Clover",blurb:"Three lobes, tight necks",shape:"trefoil",hole:0,rocks:[[0,0,.6]],sky:"day"}];var eC={map:[0,As.length-1],maps:[0,(1<<As.length)-1],size:[80,130],slip:[0,100],bnc:[0,100],melt:[0,25],time:[5,40],win:[1,7],bots:[0,5],turns:[0,1],pow:[0,1],give:[0,1],wx:[0,3],seal:[0,1],team:[0,1],gore:[0,3],spy:[0,2],mtn:[0,4],cup:[1,8],len:[0,2],game:[0,2]},Fd={maxPlayers:6,penguins:{1:3,2:4,3:3,4:2,5:2,6:2},radius:{1:6.6,2:6.6,3:6.9,4:7.1,5:7.6,6:8},minRadius:2.6,launch:10,penguinR:.52,penguinM:1,ballR:.36,ballM:.5,speedBoost:1.5,stoneM:14,stoneSpeed:.75,bumperR:.5,bumperLasts:3,itemR:.5,maxItems:4,giantR:.92,giantM:3.4,blastR:2.7,blastKick:7.5,wind:1.9,sealR:1.9,sealKick:7};var uC=1/120;function kl(n,e,t){if(n==="square"){let i=Math.max(Math.abs(e),Math.abs(t));return Math.min(.88/i,1.12)}return n==="trefoil"?.98+.13*(4*t*t*t-3*t):1}function ES(n,e,t,i){let s=Math.sqrt(t*t+i*i);return s<1e-6?!n.hole:s<e*kl(n.shape,t/s,i/s)&&s>n.hole}var Pg=(n,e,t)=>n.rocks.map(([i,s,r])=>({x:i*e,z:s*e,r})).filter(i=>ES(n,t,i.x*1.04,i.z*1.04)||i.x===0&&i.z===0);var ea={near:!0,mirror:!0},Bd=new Set,xu=new Map,zg=null,Lg=n=>{zg=n};function Tt(n,e,t={}){let i=new cn;return i.geo=n,i.mat=e,i.o=t,i}var Jn=n=>(Bd.add(n),n),yn=n=>Bd.delete(n),kd=new Map,Dg=.76;function Ug(n){Dg=n;for(let e of kd.values())e.color.copy(e.src.color).multiplyScalar(n)}function AS(n){let e=kd.get(n);return e||(e=new It({map:n.map,vertexColors:n.vertexColors,side:n.side,transparent:n.transparent,opacity:n.opacity}),e.src=n,e.color.copy(n.color).multiplyScalar(Dg),kd.set(n,e)),e}function Ig(n,e,t,i){let s=n.id+"."+e.id+(i?"m":""),r=xu.get(s);return r||(r=new ts(n,i?AS(e):e,64),r.count=0,r.frustumCulled=!1,r.instanceMatrix.setUsage(ud),r.castShadow=!i&&!!t.cast,r.take=!i&&!!t.receive,r.renderOrder=t.order||0,i&&(r.scale.y=-1),zg.add(r),xu.set(s,r),r)}function Ng(n,e){if(n.visible){if(n.geo){let t=n.geo.hi?ea.near?n.geo.hi:n.geo.lo:n.geo,i=Ig(t,n.mat,n.o,!1);if(i.count<64&&i.setMatrixAt(i.count++,n.matrixWorld),e&&n.o.mirror){let s=Ig(t,n.mat,n.o,!0);s.count<64&&s.setMatrixAt(s.count++,n.matrixWorld)}}for(let t of n.children)Ng(t,e)}}function Fg(){for(let n of xu.values())n.count=0;for(let n of Bd)n.visible&&(n.updateMatrixWorld(!0),Ng(n,ea.mirror&&n.mirror!==!1&&!n.off&&n.position.y>-.05));for(let n of xu.values())n.visible=n.count>0,n.receiveShadow=n.take&&ea.near,n.count&&(n.instanceMatrix.needsUpdate=!0)}var Xg={day:{sun:[.55,.52,.45],c:"#fff1dc",i:3.6,env:1,lit:.95,amb:"#dce8ea",water:"#06303f",shelf:"#2fb3bd"},dusk:{sun:[.8,.3,-.35],c:"#ffb27a",i:3.8,env:1,lit:.64,amb:"#ddd9e4",water:"#0b2434",shelf:"#3a9fb0"},night:{sun:[-.4,.75,.6],c:"#a9c8ff",i:1.5,env:1.5,lit:.34,amb:"#93c0f4",water:"#0b3348",shelf:"#27b3a8"}},Hd=20,qg=n=>{Hd=n},Yg=document.getElementById("view"),Is=matchMedia("(pointer:coarse)").matches,aa=new mu({canvas:Yg,antialias:!0,powerPreference:"high-performance"}),Pn=aa;Pn.toneMapping=Ch;Pn.toneMappingExposure=.95;Pn.shadowMap.enabled=!0;Pn.shadowMap.type=Al;Pn.shadowMap.autoUpdate=!1;var Jt=new rl,Qe=new St;Jt.add(Qe);Lg(Qe);var un=new Un(50,1,.3,900);Jt.fog=new sl("#dfeaf1",1e5,2e5);var In=new El;In.castShadow=!0;In.shadow.mapSize.set(Is?1024:2048,Is?1024:2048);In.shadow.bias=-4e-4;In.shadow.normalBias=.03;In.shadow.radius=3;Object.assign(In.shadow.camera,{left:-11,right:11,top:11,bottom:-11,near:5,far:70});Jt.add(In,In.target);function Zg(n){let e=In.shadow.camera;e.left=e.bottom=-n,e.right=e.top=n,e.updateProjectionMatrix()}var $g=_i("ice_c",1),CS=_i("ice_d"),la=_i("ice_n"),RS=_i("water_n"),Jg=new $e({map:$g,roughnessMap:CS,normalMap:la,normalScale:new J(.7,.7),roughness:1,transparent:!0}),Su=document.createElement("canvas");Su.width=Su.height=512;var Gl=Su.getContext("2d");Gl.fillStyle="#000";Gl.fillRect(0,0,512,512);Gl.lineCap="round";var Au=new Fn(Su);Au.generateMipmaps=!1;Au.minFilter=Zn;var PS=0,Wd=!1;function IS(){Gl.fillStyle="#000",Gl.fillRect(0,0,512,512),Wd=!0}Jg.onBeforeCompile=n=>{n.uniforms.uTrk={value:Au},n.uniforms.uAmb=pn.amb,n.fragmentShader=n.fragmentShader.replace("#include <common>",`#include <common>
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
      #include <opaque_fragment>`)};var Kg=new It({map:$g}),zS=new me("#4c8ea0"),LS=new $e({vertexColors:!0,normalMap:la,normalScale:new J(1.6,1.6),roughness:.32,emissive:"#0a4a5c",emissiveIntensity:.5,side:zt}),Xd=new $e({color:"#a9dbe8",normalMap:la,normalScale:new J(1.4,1.4),roughness:.16,emissive:"#0d5468",emissiveIntensity:.35,flatShading:!1}),pn={amb:{value:new me},t:{value:0},shelf:{value:new me},R:{value:7},hole:{value:0},sq:{value:0},on:{value:0},rip:{value:Array.from({length:4},()=>new jt(0,0,-99,0))}},Kd=new $e({roughness:.07,metalness:0,normalMap:RS,transparent:!0,normalScale:new J(.55,.55)});Kd.onBeforeCompile=n=>{n.fragmentShader=n.fragmentShader.replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
 roughnessFactor = mix(roughnessFactor + clamp(foam, 0., 1.) * .6, .3, smoothstep(14., 110., r));`),Object.assign(n.uniforms,{uT:pn.t,uShelf:pn.shelf,uR:pn.R,uHole:pn.hole,uSq:pn.sq,uRip:pn.rip,uRipOn:pn.on,uAmb:pn.amb}),n.vertexShader=n.vertexShader.replace("#include <common>",`#include <common>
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
      reflectedLight.indirectDiffuse = diffuseColor.rgb * uAmb; reflectedLight.directDiffuse = diffuseColor.rgb * directionalLights[0].color * nl * .3183; reflectedLight.indirectSpecular = sky * fr; reflectedLight.directSpecular = directionalLights[0].color * min(nl * fr * a2 / (3.1416 * dn * dn) * .5, 6.);`).replace("#include <lights_fragment_begin>","").replace("#include <lights_fragment_maps>","").replace("#include <lights_fragment_end>","")};var Cu=new Ne(new Hn(0,200,96,24).rotateX(-Math.PI/2),Kd);Cu.position.y=-.42;Cu.receiveShadow=!1;Cu.renderOrder=-1;Jt.add(Cu);var DS=n=>{let e=Math.sin(n*78.233)*43758.5453;return e-Math.floor(e)},US=n=>.012*Math.sin(n*9+1)+.01*Math.sin(n*23+4)+.007*Math.sin(n*51);function kg(n,e,t,i,s,r,o){let a=Math.max(3,Math.ceil((s-i)*30)),l=Math.max(1,Math.ceil((t-e)/.6)),c=[],h=[],u=[],f=(A,M,b)=>(A===r?A:A*kl(n,Math.cos(M),Math.sin(M)))*(1+(b?US(M):0));for(let A=0;A<=l;A++)for(let M=0;M<=a;M++){let b=i+(s-i)*M/a,R=f(e+(t-e)*A/l,b,A===l||A===0&&e>0),L=Math.cos(b)*R,F=Math.sin(b)*R;if(c.push(L,A===l||A===0&&e>0?-.03:0,F),h.push(L/Hd+.5,-F/Hd+.5),A<l&&M<a){let V=A*(a+1)+M,O=V+a+1;u.push(V,V+1,O,O,V+1,O+1)}}let d=new _t;d.setAttribute("position",new Xe(c,3)),d.setAttribute("uv",new Xe(h,2)),d.setIndex(u),d.computeVertexNormals();let g=[],x=[],m=[],p=[],y=A=>{let M=[0,-.09,-.3,-.55,-1.1],b=g.length/3,R=A.length;M.forEach((L,F)=>A.forEach(([V,O,H,K,U],q)=>{let re=F?(DS(q*7.3+F*3.1+U)-.45)*.13+(F>2?.22*(F-2):0):0;g.push(V+H*re,L-.03,O+K*re),x.push(q*.05,L*.4);let ce=[.95,.72,.42,.3,.2][F];if(m.push(ce*.62,ce*.93,ce),F&&q<R-1){let Pe=b+(F-1)*R+q,et=Pe+R;p.push(Pe,Pe+1,et,et,Pe+1,et+1)}}))},v=(A,M)=>Array.from({length:a*2+1},(b,R)=>{let L=i+(s-i)*R/a/2,F=f(A,L,!0);return[Math.cos(L)*F,Math.sin(L)*F,M*Math.cos(L),M*Math.sin(L),R===a*2&&o?-R*7.3:0]});if(y(v(t,1)),e>0&&y(v(e,-1)),!o)for(let A of[i,s])y(Array.from({length:6},(b,R)=>{let L=f(e+(t-e)*R/5,A,R===0||R===5);return[Math.cos(A)*L,Math.sin(A)*L,0,0,0]}));let _=new _t;_.setAttribute("position",new Xe(g,3)),_.setAttribute("uv",new Xe(x,2)),_.setAttribute("color",new Xe(m,3)),_.setIndex(p),_.computeVertexNormals();let T=new St,E=new Ne(d,Jg),P=new Ne(_,LS);if(E.receiveShadow=!0,T.add(E,P),o){let A=new Ne(d,Kg);A.position.y=-2.2,A.scale.set(1,1,1),T.add(A)}return T}var Qg=n=>{n.parent?.remove(n),n.traverse(e=>e.geometry?.dispose())},yu,Od=[],ir,Kn=As[0],oa=7,qd=[],Vr;function NS(n){let e=new Oi(1,5),t=e.attributes.position,i=new z;for(let r=0;r<t.count;r++){i.fromBufferAttribute(t,r);let o=Math.sin(i.x*4+n.x*5)*Math.sin(i.y*5+1)*Math.sin(i.z*4+n.z*3),a=Math.round((i.x*.7+i.y+i.z*.5)*3)/3,l=1+o*.16+(a-(i.x*.7+i.y+i.z*.5))*.22;t.setXYZ(r,i.x*l*n.r,Math.max(-.1,i.y*l*n.r*1.25+.1),i.z*l*n.r)}e.computeVertexNormals();let s=new Ne(e,Xd);return s.position.set(n.x,0,n.z),s.castShadow=s.receiveShadow=!0,s}function Hl(n,e,t,i){let s=oa,r=Kn;if(Kn=As[n],oa=t,yu&&Qg(yu),yu=kg(Kn.shape,Kn.hole,t,0,Math.PI*2,Kn.hole,!0),Qe.add(yu),i||IS(),Od.forEach(o=>{Qe.remove(o),o.geometry.dispose()}),Od=Pg(Kn,e,t).map(NS),Od.forEach(o=>Qe.add(o)),i&&r===Kn&&s>t+.01){let o=Math.random(),a=o+Math.PI*2;for(;o<a-.05;){let l=Math.min(a,o+.32+Math.random()*.4);a-l<.2&&(l=a);let c=kg(Kn.shape,t,s,o,l,Kn.hole,!1),h=(o+l)/2;Jt.add(c),qd.push({g:c,t:-Math.random()*.25,dx:Math.cos(h),dz:Math.sin(h),s:.5+Math.random()*.7,rx:Math.random()-.5,rz:Math.random()-.5,px:Math.cos(h)*t,pz:Math.sin(h)*t}),o=l}}pn.R.value=t,pn.hole.value=Kn.hole,pn.sq.value={circle:0,square:1,trefoil:2}[Kn.shape],Xl(Kn.sky)}var Yd=new It({color:"#ff5a36",transparent:!0,opacity:.75,depthWrite:!1,toneMapped:!1});function Wl(n){if(ir&&(Qe.remove(ir),ir.geometry.dispose(),ir=null),!n)return;let e=[],t=[],i=150;for(let r=0;r<i;r++){let o=e.length/3;for(let a of[0,.55])for(let l of[-.03,.03]){let c=(r+a)/i*2*Math.PI,h=n*kl(Kn.shape,Math.cos(c),Math.sin(c))+l*.8;e.push(Math.cos(c)*h,.012,Math.sin(c)*h)}t.push(o,o+2,o+1,o+1,o+2,o+3)}let s=new _t;s.setAttribute("position",new Xe(e,3)),s.setIndex(t),ir=new Ne(s,Yd),Yd.side=zt,ir.renderOrder=3,Qe.add(ir)}var FS=new Ko(Pn),Ol={},Ru=Promise.resolve();function Xl(n){if(n===Vr)return;Vr=n;let e=Xg[n];In.color.set(e.c),In.intensity=e.i,In.position.set(...e.sun).normalize().multiplyScalar(36),Kd.color.set(e.water),pn.shelf.value.set(e.shelf),pn.amb.value.set(e.amb).multiplyScalar(e.lit),Kg.color.copy(zS).multiplyScalar(e.lit),Ug(e.lit*.8),Jt.environmentIntensity=e.env;let t=i=>{Vr===n&&(Mu||(Jt.background=ze.bg||i.t),Jt.environment=i.e)};return Ol[n]?t(Ol[n]):(Jt.background||(Jt.background=new me("#8fb4d0")),Ru=Nd(n).then(i=>{let s=new En(i);s.needsUpdate=!0,s.mapping=Vo,s.colorSpace=Zt,Ol[n]={t:s,e:FS.fromEquirectangular(s).texture},t(Ol[n])}))}var Hi=(()=>{let n=7;return()=>(n=n*16807%2147483647)/2147483647})();{let n=new Oi(1,1),e=n.attributes.position;for(let o=0;o<e.count;o++){let a=e.getX(o),l=e.getY(o),c=e.getZ(o),h=1+.22*Math.sin(a*5+1)*Math.sin(c*4)+.12*Math.sin(l*9+a*6);e.setXYZ(o,a*h,Math.min(l*.5,.34)*h,c*h)}n.computeVertexNormals();let t=new $e({color:"#dff0f6",normalMap:la,normalScale:new J(1.2,1.2),roughness:.4,emissive:"#1b6a7c",emissiveIntensity:.22});t.onBeforeCompile=o=>{o.uniforms.uT=pn.t,o.vertexShader=o.vertexShader.replace("#include <common>",`#include <common>
uniform float uT;`).replace("#include <begin_vertex>",`#include <begin_vertex>
#ifdef USE_INSTANCING
 transformed.y += sin(uT * .8 + instanceMatrix[3].x * 2.) * .18; transformed.x += sin(uT * .5 + instanceMatrix[3].z) * position.y * .12;
#endif`)};let i=Is?80:130,s=new ts(n,t,i),r=new cn;for(let o=0;o<i;o++){let a=Hi()*6.283,l=13.5+Math.pow(Hi(),1.5)*50,c=.12+Math.pow(Hi(),3)*1.1;r.position.set(Math.cos(a)*l,-.44,Math.sin(a)*l),r.scale.set(c,c*(.6+Hi()*.6),c*(.6+Hi()*.7)),r.rotation.y=Hi()*6,r.updateMatrix(),s.setMatrixAt(o,r.matrix)}s.frustumCulled=!1,Jt.add(s)}{let n=new $e({vertexColors:!0,normalMap:la,normalScale:new J(1.5,1.5),roughness:.5}),e=new me("#1f8ea0"),t=new me("#9fd3e6"),i=new me("#f3f8fb"),s=new me;for(let r=0;r<6;r++){let o=new Oi(1,Is?13:20);o.deleteAttribute("uv"),o.deleteAttribute("normal"),o=Rg(o,1e-4);let a=o.attributes.position,l=[],c=r*3.7,h=new z,u=new Ut(new Float32Array(a.count*2),2);o.setAttribute("uv",u);for(let m=0;m<a.count;m++){h.fromBufferAttribute(a,m);let p=0,y=1,v=1.7;for(let A=0;A<5;A++)p+=y*(1-Math.abs(Math.sin(h.x*v+c+A)*Math.cos(h.z*v*1.1+c*2-A)+.5*Math.sin(h.y*v*1.4+A+c))),y*=.5,v*=2.03;let _=.62+.34*p,T=.75+.75*Math.max(0,Math.sin(h.x*1.9+c)*.6+.5),E=h.y>0?h.y*_*T:h.y*.03;a.setXYZ(m,h.x*_,E,h.z*_);let P=Math.round(E*9+Math.sin(h.x*3)*.7)%2?.06:0;s.copy(e).lerp(t,Yo.smoothstep(E,-.02,.05)).lerp(i,Yo.smoothstep(E,.05,.3)-P),l.push(s.r,s.g,s.b),u.setXY(m,h.x*_*1.2+h.z,E*1.2)}o.setAttribute("color",new Xe(l,3)),o.computeVertexNormals();let f=r/6*6.283+Hi()*.7,d=62+Hi()*55,g=5+Hi()*7,x=new Ne(o,n);x.position.set(Math.cos(f)*d,-.7,Math.sin(f)*d),x.scale.set(g,g*(.7+Hi()*.5),g),x.rotation.y=Hi()*6,Jt.add(x)}}var kS=(()=>{let n=document.createElement("canvas");n.width=n.height=64;let e=n.getContext("2d"),t=e.createRadialGradient(32,32,2,32,32,31);return t.addColorStop(0,"rgba(2,16,26,.75)"),t.addColorStop(.45,"rgba(2,16,26,.36)"),t.addColorStop(1,"rgba(2,16,26,0)"),e.fillStyle=t,e.fillRect(0,0,64,64),new Fn(n)})(),jg=new It({map:kS,transparent:!0,depthWrite:!1,toneMapped:!1}),ex=new hn(1.25,1.25).rotateX(-Math.PI/2);function tx(){let n=Jn(Tt(ex,jg,{order:1}));return n.position.y=.008,n}var Ps=[],BS=[],ri=null,Gr=0,OS=(()=>{let n=document.createElement("canvas");n.width=n.height=128;let e=n.getContext("2d");e.font="900 104px Archivo, Arial Black, sans-serif",e.textAlign="center",e.textBaseline="middle",e.lineWidth=16,e.lineJoin="round",e.strokeStyle="rgba(20,40,90,.85)",e.strokeText("?",64,70),e.fillStyle="#fff",e.fillText("?",64,70);let t=new Fn(n);return t.colorSpace=Zt,t})(),Tu=document.createElement("canvas");Tu.width=Tu.height=256;var Pu=new Fn(Tu);Pu.colorSpace=Zt;Pu.anisotropy=4;function nx(){let n=Tu.getContext("2d"),e=5,t=()=>(e=e*16807%2147483647)/2147483647;for(let s=0;s<4;s++){n.fillStyle=["#b98a58","#c4976a","#ae7f50","#bd9060"][s],n.fillRect(0,s*64,256,64);for(let r=0;r<26;r++){n.strokeStyle=`rgba(70,42,20,${.06+t()*.16})`,n.lineWidth=.8+t()*1.6;let o=s*64+t()*64;n.beginPath(),n.moveTo(0,o),n.bezierCurveTo(80,o+t()*8-4,170,o+t()*8-4,256,o),n.stroke()}n.fillStyle="rgba(40,22,10,.6)",n.fillRect(0,s*64-2,256,4)}let i=34;n.fillStyle="#d8321e",n.fillRect(0,0,256,i),n.fillRect(0,256-i,256,i),n.fillRect(0,0,i,256),n.fillRect(256-i,0,i,256),n.strokeStyle="rgba(80,10,4,.55)",n.lineWidth=3,n.strokeRect(i,i,256-2*i,256-2*i),n.strokeRect(1.5,1.5,253,253);for(let s=0;s<70;s++){n.fillStyle=`rgba(196,150,104,${.25+t()*.5})`;let r=t()*4|0,o=t()*256,a=t()*i,l=2+t()*9;n.fillRect(r<2?o:r===2?a:256-a,r===0?a:r===1?256-a:o,r<2?l:1.6,r<2?1.6:l)}for(let s of[17,239])for(let r of[17,239])n.fillStyle="#5a1a10",n.beginPath(),n.arc(s,r,6.5,0,7),n.fill(),n.fillStyle="#d9d2c4",n.beginPath(),n.arc(s-1,r-1,4.6,0,7),n.fill();n.font="400 176px Bagel, Archivo, sans-serif",n.textAlign="center",n.textBaseline="alphabetic",n.lineJoin="round",n.lineWidth=22,n.strokeStyle="#0b2b3c",n.strokeText("?",128,190),n.fillStyle="#fffdf6",n.fillText("?",128,190),Pu.needsUpdate=!0}var vC=new js({map:OS,transparent:!0,depthWrite:!1,toneMapped:!1});nx();document.fonts?.load?.("400 176px Bagel","?").then(nx,()=>{});var GS=new $e({map:Pu,roughness:.72}),zs=new $e({color:"#f4f9fc",roughness:.85,normalMap:la,normalScale:new J(.5,.5)}),rs=(n,e,t,i,s,r,o)=>{let a=new lt(n,14,10),l=a.attributes.position;for(let c=0;c<l.count;c++){let h=1+.1*Math.sin(l.getX(c)/n*5+s*9)*Math.sin(l.getZ(c)/n*4+o*7);l.setXYZ(c,l.getX(c)*e*h,l.getY(c)*t*h,l.getZ(c)*i*h)}return a.computeVertexNormals(),a.translate(s,r,o),a},VS=new si(.78,.78,.78,3,.045),Cs=.39,HS=mt([rs(.12,1.5,.24,.7,-.27,Cs,-.31),rs(.1,1.7,.2,.55,.02,Cs,-.34),rs(.13,1.1,.3,.9,.3,Cs,-.29),rs(.09,.6,.26,1.5,.345,Cs,-.04),rs(.08,.6,.22,1.3,-.35,Cs,-.06),rs(.075,1.4,.24,.7,-.26,Cs,.335),rs(.055,.5,1.5,.4,.385,Cs-.06,-.2),rs(.05,.5,1.4,.4,-.18,Cs-.05,-.385),rs(.045,.9,1.5,.4,-.29,Cs-.05,.385)]),WS=mt(Array.from({length:11},(n,e)=>{let t=e/11*6.283,i=.5+.05*Math.sin(e*2.4);return rs(.2+.05*Math.sin(e*4.1),1.15,.42,1.15,Math.cos(t)*i,-.02,Math.sin(t)*i)}));function ql(n){let e=(n||[]).map(t=>t[1]+","+t[2]);Ps=Ps.filter(t=>e.includes(t.key)||(Qe.remove(t),!1));for(let[,t,i]of n||[]){if(Ps.some(u=>u.key===t+","+i))continue;let s=new St,r=new St,o=new St,a=new Ne(VS,GS),l=new Ne(HS,zs),c=new Ne(WS,zs),h=new Ne(ex,jg);for(let u of[a,l])u.castShadow=u.receiveShadow=!0,r.add(u);c.receiveShadow=!0,h.renderOrder=1,h.position.y=.009,h.scale.setScalar(1.5),o.add(c,h),s.add(r,o),s.box=r,s.base=o,s.position.set(t,0,i),s.key=t+","+i,s.born=pn.t.value+Ps.length*.12,s.tilt=Math.sin(t*7+i*3)*.35,Qe.add(s),Ps.push(s)}}var ix=["#ff5fa2","#ffb03a","#fff06a","#5fe08c","#49c2ff","#a98bff"].map(n=>new me(n)),Zd=[];function sx(n,e){let t=Ps.findIndex(s=>s.key===n+","+e);if(t<0)return;let i=Ps[t];Ps.splice(t,1),i.t=0,i.base.visible=!1,i.box.position.y=.39,Zd.push(i),ox(n,.4,e,14,2.6,rx)}var rx=["#d8321e","#c4976a","#f4f9fc","#ffc51f","#b98a58","#f4f9fc"].map(n=>new me(n));function ox(n,e,t,i,s,r=ix){for(;i--;)st(n,e,t,oi()*s*1.6,1.2+Math.random()*s,oi()*s*1.6,.13,.75,r[i%6])}function ax(n=0,e=0,t=70){for(;t--;)st(n+oi()*7,3+Math.random()*2.5,e+oi()*7,oi()*2,1+Math.random()*2.5,oi()*2,.16,2.2,ix[t%6],2.2)}var XS=(()=>{let n=document.createElement("canvas");n.width=n.height=256;let e=n.getContext("2d");e.translate(128,128),e.lineCap="round";for(let i=0;i<3;i++){e.rotate(2.0944);for(let s=0;s<40;s++){let r=s/40,o=r*3.6,a=18+r*98,l=(s+1.2)/40*3.6,c=18+(s+1.2)/40*98;e.strokeStyle=`rgba(255,255,255,${Math.sin(r*Math.PI)**.7})`,e.lineWidth=5+15*Math.sin(r*Math.PI),e.beginPath(),e.moveTo(Math.cos(o)*a,Math.sin(o)*a),e.lineTo(Math.cos(l)*c,Math.sin(l)*c),e.stroke()}}return new Fn(n)})(),MC=new It({map:XS,color:"#b78bff",transparent:!0,depthWrite:!1,toneMapped:!1}),bC=new hn(2.7,2.7).rotateX(-Math.PI/2),Bg=[];var qS=new Hn(.8,1,72).rotateX(-Math.PI/2),vu=[];function Qd(n,e,t=Fd.blastR,i="#ffffff"){for(let s=0;s<2;s++){let r=new Ne(qS,new It({color:s?"#ffb060":i,transparent:!0,depthWrite:!1,toneMapped:!1,side:zt}));r.position.set(n,.04+s*.01,e),r.renderOrder=5,r.t=-s*.07,r.R=t*(1-s*.2),r.scale.setScalar(.01),Qe.add(r),vu.push(r)}for(let s=0;s<64;s++){let r=s/64*6.283,o=4+Math.random()*4;st(n+Math.cos(r)*.4,.12,e+Math.sin(r)*.4,Math.cos(r)*o,1+Math.random()*2.6,Math.sin(r)*o,.17,.7)}}var wC=(()=>{let n=new ut(.95,.74,.42,11,2),e=n.attributes.position;for(let t=0;t<e.count;t++){let i=e.getX(t),s=e.getZ(t),r=Math.atan2(s,i),o=1+.09*Math.sin(r*3+1)+.06*Math.sin(r*7);e.setX(t,i*o),e.setZ(t,s*o),e.getY(t)>.1&&e.setY(t,.21+.02*Math.sin(r*4))}return n.computeVertexNormals(),n})();var Gd={};function YS(n){if(Gd[n])return Gd[n];let e=640,t=document.createElement("canvas");t.width=t.height=e;let i=t.getContext("2d"),s=d=>{let g=Math.sin(d*127.1+n*311.7)*43758.5453;return g-Math.floor(g)},r=23,o=e/5.2;i.translate(e/2,e/2),i.lineJoin="round";let a=Array.from({length:r},(d,g)=>[(g+(s(g)-.5)*.62)/r*6.2832,1+(g%2?.13:-.07)+(s(g+40)-.5)*.2]),l=(d,g=0)=>{i.beginPath(),a.forEach(([x,m])=>i.lineTo(Math.cos(x)*m*d*o,Math.sin(x)*m*d*o+g)),i.closePath()},c=i.createRadialGradient(0,0,o*.9,0,0,o*2.4);c.addColorStop(0,"rgba(240,250,255,.85)"),c.addColorStop(.35,"rgba(225,243,250,.32)"),c.addColorStop(1,"rgba(225,243,250,0)"),i.fillStyle=c,i.beginPath(),i.arc(0,0,o*2.45,0,7),i.fill();for(let d=0;d<17;d++){let g=(d+s(d+9)*.8)/17*6.2832,x=1,m=5+s(d+3)*5,p=1.45+s(d+70)*1.05;i.strokeStyle="rgba(248,253,255,.95)";let y=Math.cos(g)*o,v=Math.sin(g)*o;for(;x<p;){let _=x+.16+s(d*9+x*31)*.16;g+=(s(d*5+x*77)-.5)*.3;let T=Math.cos(g)*_*o,E=Math.sin(g)*_*o;if(i.lineWidth=Math.max(1,m*(1-(x-1)/(p-.95))),i.beginPath(),i.moveTo(y,v),i.lineTo(T,E),i.stroke(),s(d*3+x*13)<.4){let P=g+(s(d+x*9)-.5)*2.2;i.lineWidth*=.55,i.beginPath(),i.moveTo(T,E),i.lineTo(T+Math.cos(P)*o*.22,E+Math.sin(P)*o*.22),i.stroke()}y=T,v=E,x=_}}l(1.1),i.fillStyle="#f5fbfe",i.fill(),l(1.02),i.fillStyle="#cfeaf4",i.fill(),i.save(),l(.98),i.clip();let h=i.createLinearGradient(0,-o*1.15,0,o*.1);h.addColorStop(0,"#b9ecf5"),h.addColorStop(.45,"#4db9cd"),h.addColorStop(1,"#127a92"),i.fillStyle=h,i.fillRect(-e,-e,e*2,e*2),i.strokeStyle="rgba(255,255,255,.35)",i.lineWidth=3;for(let d=0;d<26;d++){let g=Math.PI+(d+s(d))/26*Math.PI,x=o*1.1;i.beginPath(),i.moveTo(Math.cos(g)*x,Math.sin(g)*x),i.lineTo(Math.cos(g)*x*.96,Math.sin(g)*x+o*.34),i.stroke()}l(.95,o*.24);let u=i.createRadialGradient(0,o*.35,0,0,o*.24,o*1.05);u.addColorStop(0,"#01161f"),u.addColorStop(.7,"#042a38"),u.addColorStop(1,"#0b4a5c"),i.fillStyle=u,i.fill(),i.lineWidth=7,i.strokeStyle="rgba(214,243,250,.75)",i.stroke(),i.lineWidth=2;for(let d=0;d<9;d++)i.strokeStyle=`rgba(150,215,230,${.12+.2*s(d+5)})`,i.beginPath(),i.ellipse((s(d)-.5)*o,o*(.05+s(d+20)*.7),o*(.1+s(d+2)*.22),o*.03,0,0,7),i.stroke();i.restore();let f=new Fn(t);return f.colorSpace=Zt,f.anisotropy=8,Gd[n]=new It({map:f,transparent:!0,toneMapped:!1,polygonOffset:!0,polygonOffsetFactor:-3})}var Og=[0,1,2].map(n=>{let e=new ws,t=5;for(let s=0;s<t;s++){let r=s/t*6.2832+n,o=.5*(.7+.5*Math.abs(Math.sin(s*3.7+n*2.1)));e[s?"lineTo":"moveTo"](Math.cos(r)*o,Math.sin(r)*o*.75)}return new _l(e,{depth:.15,bevelEnabled:!0,bevelSize:.03,bevelThickness:.03,bevelSegments:1}).rotateX(-Math.PI/2)});function lx(n,e=1,t=13){let i=new St,s=new Ne(new hn(5.2*n,5.2*n).rotateX(-Math.PI/2),YS(e));s.position.y=.014,s.renderOrder=1,i.add(s),i.slabs=[],i.bits=[];for(let r=0;r<t;r++){let o=(r+Math.random()*.7)/t*6.2832,a=.55+Math.random()*.75,l=new Ne(Og[r%3],Xd);l.castShadow=!0,Object.assign(l,{a:o,big:a,r:n*(1.1+Math.random()*.2),lean:.25+Math.random()*.55,late:Math.random()*.12}),l.rotation.order="YXZ",l.rotation.y=Math.PI/2-o,i.add(l),i.slabs.push(l)}for(let r=0;r<6;r++){let o=new Ne(Og[r%3],Xd);Object.assign(o,{a:r*1.9,r:n*(.35+Math.random()*.4),k:(.3+Math.random()*.35)*n}),o.scale.setScalar(o.k),i.add(o),i.bits.push(o)}return i.set=(r,o,a)=>{i.visible=r>.01,s.rotation.y=Math.PI/2-ze.az,s.scale.setScalar(Math.max(.01,r<1?r*(1.4-.4*r):1)),i.slabs.forEach(l=>{let c=Math.min(1,Math.max(0,(o-l.late)/.34)),h=Math.sin(c*Math.PI)*.7*l.big,u=l.big*n*.74*Math.min(1,c*3)*r;l.visible=u>.02,l.scale.set(u,u,u),l.position.set(Math.cos(l.a)*l.r*(.8+.2*c)*(.5+.5*r),.02+h,Math.sin(l.a)*l.r*(.8+.2*c)*(.5+.5*r)),l.rotation.x=-l.lean*(1+(1-c)*2.4)*r}),i.bits.forEach((l,c)=>{let h=l.a+a*.12*(c%2?1:-1),u=Math.max(.01,l.k*Math.min(1,Math.max(0,(o-.9)*2))*r);l.scale.setScalar(u),l.position.set(Math.cos(h)*l.r*r,-.05*n+.03*Math.sin(a*2.1+c*2),Math.sin(h)*l.r*r),l.rotation.set(.12*Math.sin(a*1.7+c),h*2,.12*Math.cos(a*1.4+c))})},i.set(0,0,0),i}var ZS=0,$S={value:new z(0,0,0)},Vd=new me,Bl=0,Mu=!1;function Iu(n,e){let t=Math.hypot(n,e)||1;return oa*kl(Kn.shape,n/t,e/t)}var SC=[new vl([[0,.42],[.2,.43],[.34,.4],[.43,.34],[.47,.25],[.46,.16],[.5,.08],[.5,0]].reverse().map(([n,e])=>new J(n,e)),40),new $t(.445,.045,10,40).rotateX(Math.PI/2).translate(0,.24,0),new ut(.17,.19,.05,28).translate(0,.435,0)],TC=[new $e({color:"#d8203c",roughness:.42}),new $e({color:"#f3f3ef",roughness:.5}),new $e({color:"#f3f3ef",roughness:.5})];function JS(n,e){for(let t=vu.length;t--;){let i=vu[t];i.t+=e;let s=i.t/.5;if(s>=1){Qe.remove(i),i.material.dispose(),vu.splice(t,1);continue}s<=0||(i.scale.setScalar(i.R*(1-Math.pow(1-s,3))),i.material.opacity=.95*(1-s*s))}if(Bg=Bg.filter(t=>(t.t+=e,t.t>t.life?(Qe.remove(t),!1):(t.rotation.y+=e*9,t.scale.setScalar(Math.max(.01,Math.min(1,t.t*6)*Math.min(1,(t.life-t.t)*5))),!0))),Zd=Zd.filter(t=>{t.t+=e;let i=t.t/.5;if(i>=1)return Qe.remove(t),ox(t.position.x,1.7,t.position.z,34,3.4,rx),!1;let s=i<.55?1+.5*Math.sin(i/.55*1.571):1.5*(1-Math.pow((i-.55)/.45,2));return t.scale.setScalar(Math.max(.01,s)),t.box.position.y=(.39+1.4*Math.sin(Math.min(1,i*1.3)*1.571))/Math.max(.6,s),t.box.rotation.y+=e*(10+26*i),t.box.rotation.x+=e*7,!0}),Ps.forEach((t,i)=>{let s=n-t.born;t.visible=s>0;let r=Math.min(1,s/.42),o=6*(1-r*r),a=Math.max(0,s-.42),l=(n*.55+i*.37+t.tilt)%1,c=a>1&&l<.16?Math.sin(l/.16*Math.PI):0,h=a<.5?-.24*Math.exp(-a*9)*Math.cos(a*26)*(r<1?0:1):l>.16&&l<.3?-.07*Math.sin((l-.16)/.14*Math.PI):0;if(r===1&&!t.hit){t.hit=!0;for(let u=0;u<14;u++){let f=Math.random()*6.283;st(t.position.x+Math.cos(f)*.45,.08,t.position.z+Math.sin(f)*.45,Math.cos(f)*2.4,.8+Math.random()*1.4,Math.sin(f)*2.4,.15,.5)}}t.box.position.y=.39*(1+h)+o+c*.17,t.box.scale.set(1-h*.5,1+h,1-h*.5),t.box.rotation.set(0,Math.PI/2-ze.az+t.tilt+c*.12*Math.sin(n*40),c*.1*Math.sin(n*34)),t.base.scale.setScalar(r<1?.01:Math.min(1,.35+a*5))}),ri?.visible&&ri.hole.set(Gr>0?Math.min(1,Gr*1.6):Math.min(1,.2+(ri.t=(ri.t||0)+e)*3),ri.t||1,n),ri?.visible){if(Gr>0){Gr-=e;let t=Math.min(1,(2.6-Gr)*5)*Math.min(1,Math.max(0,Gr)*2.2);ri.body.position.y=-1.5+1.75*t,ri.body.rotation.y=Math.sin(n*5)*.5,Gr<=0&&(ri.visible=!1)}else ri.body.position.y=ri.soon?-.78+.07*Math.sin(n*9):-1.12+.05*Math.sin(n*3),ri.warn.material.opacity=ri.soon?.55+.4*Math.sin(n*11):.3;ri.body.rotation.y||=0}if(Bl+=((ZS===2?1:0)-Bl)*Math.min(1,e*1.2),Bl>.02){let t=un.position.length(),i=Vr==="night";Vd.set(i?"#31506b":Vr==="dusk"?"#cdbcc8":"#dfeaf1"),Mu=!0,Jt.fog.color.copy(Vd),Jt.fog.near=t-oa*.15+(1-Bl)*60,Jt.fog.far=t+oa*.72+(1-Bl)*160,Jt.background=Vd}else Mu&&(Mu=!1,Jt.fog.near=1e5,Jt.fog.far=2e5,Jt.background=Ol[Vr]?.t||Jt.background);BS.forEach(t=>{t.pop=Math.max(0,t.pop-e*2.2);let i=1+.28*Math.sin(t.pop*14)*t.pop;t.scale.set(i,2-i,i)})}var ca=1200,sa=new Float32Array(ca*3).fill(-99),Eu=new Float32Array(ca*2),jd=[],Gg=0;for(let n=0;n<ca;n++)jd.push([0,0,0,0,1]);var Hr=new _t;Hr.setAttribute("position",new Ut(sa,3));Hr.setAttribute("k",new Ut(Eu,2));var cx=new Float32Array(ca*3).fill(1);Hr.setAttribute("c",new Ut(cx,3));var ra={value:600},ep=new ko(Hr,new ii({transparent:!0,depthWrite:!1,uniforms:{s:ra},vertexShader:"attribute vec2 k;attribute vec3 c;varying vec3 vc;varying float a;uniform float s;void main(){a=k.y;vc=c;vec4 m=modelViewMatrix*vec4(position,1.);gl_PointSize=k.x*s/-m.z;gl_Position=projectionMatrix*m;}",fragmentShader:"varying float a;varying vec3 vc;void main(){float d=length(gl_PointCoord-.5);gl_FragColor=vec4(vc,a*smoothstep(.5,.08,d));}"}));ep.frustumCulled=!1;ep.renderOrder=5;Jt.add(ep);var KS=new me(.93,.97,1);function st(n,e,t,i,s,r,o,a,l=ze.dust||KS,c=7){let h=Gg=(Gg+1)%ca;sa.set([n,e,t],h*3),jd[h]=[i,s,r,a,a,c],l.toArray(cx,h*3),Eu[h*2]=o,Eu[h*2+1]=.8}var oi=()=>Math.random()-.5;function tp(n,e,t,i,s=1,r=1){for(;s--;)st(n+oi()*.4,.05,e+oi()*.4,t*.25+oi()*2*r,.4+Math.random()*1.7*r,i*.25+oi()*2*r,.05+Math.random()*.13,.35+Math.random()*.4)}var Vg=0,hx=-99;function QS(n,e){hx=pn.t.value,pn.rip.value[Vg=(Vg+1)%4].set(n,e,pn.t.value,0)}function Mi(n,e){QS(n,e);for(let t=0;t<46;t++){let i=Math.random()*6.28,s=.2+Math.random()*.35;st(n+Math.cos(i)*s,-.35,e+Math.sin(i)*s,Math.cos(i)*1.5,2+Math.random()*4.2,Math.sin(i)*1.5,.08+Math.random()*.2,.6+Math.random()*.6)}}var ux=1100,fx=new Float32Array(ux*3);for(let n=0;n<ux;n++)fx.set([oi()*34,Math.random()*14,oi()*34],n*3);var np=new _t;np.setAttribute("position",new Ut(fx,3));var ip=new ko(np,new ii({transparent:!0,depthWrite:!1,uniforms:{t:pn.t,s:ra,w:$S},vertexShader:"uniform float t,s;uniform vec3 w;varying float a;void main(){vec3 p=position;p.y=mod(p.y-t*(.6+fract(p.x*7.)*.5+w.z*2.),14.);p.x+=sin(t*.6+p.z)*.7+t*(.5+w.x);p.z+=t*w.y;p.x=mod(p.x+17.,34.)-17.;p.z=mod(p.z+17.,34.)-17.;vec4 m=modelViewMatrix*vec4(p,1.);a=smoothstep(2.,5.,-m.z)*smoothstep(0.,1.,p.y);gl_PointSize=(.03+.04*fract(position.z*5.))*(1.+w.z)*s/-m.z+.6;gl_Position=projectionMatrix*m;}",fragmentShader:"varying float a;void main(){gl_FragColor=vec4(1.,1.,1.,a*.75*smoothstep(.5,.1,length(gl_PointCoord-.5)));}"}));ip.frustumCulled=!1;np.setDrawRange(0,240);ip.renderOrder=6;Jt.add(ip);var Rs={t:0,b:0,r:0},Hg=new z,Wg=new z,ze={track:null,intro:1,dip:0,dv:0,mode:"home",az:Math.PI/2,shake:0,focus:null},vt={p:.16,d:13,az:1.2,fov:50,ty:1,tx:0,tz:0},vi=0,Qn=0,Vl=1,dx={fps:60,scale:1},jS=devicePixelRatio||1,sp=[{pr:2,sh:2048,mir:1,ev:1},{pr:1.75,sh:1024,mir:1,ev:1},{pr:1.5,sh:1024,mir:1,ev:1},{pr:1.25,sh:1024,mir:1,ev:2},{pr:1,sh:512,mir:0,ev:2}],rp=sp.length-1,Wr=1,px="auto",na=.016,ia=0,$d=0,bu=0,mx=0,wu=!1,e2=0;function Jd(n){Wr=Math.max(0,Math.min(rp,n));let e=sp[Wr];Vl=Math.min(jS,e.pr),ea.mirror=!!e.mir,In.shadow.mapSize.x!==e.sh&&(In.shadow.mapSize.set(e.sh,e.sh),In.shadow.map?.dispose(),In.shadow.map=null),dx.level=Wr}function gx(n,e){px=n,wu=!1,mx=bu=ia=0,na=.016,$d=1,Jd(n==="sharp"?0:n==="smooth"?rp-1:e!==void 0?Math.max(Is?1:0,e-1):Is?1:0)}function t2(n){if(!(px!=="auto"||n>.24||wu||!n)&&(na+=(n-na)*.08,!(($d+=n)<.8)&&(ia=na>.0188?ia+n:Math.max(0,ia-n*2),!(ia<.6)))){if(ia=0,$d=-.4,bu&&na>bu*.93&&++mx>1){Jd(Is?1:0),wu=!0;return}bu=na,Wr<rp?(Jd(Wr+1),dx.onLevel?.(Wr)):wu=!0}}function n2(){let n=innerWidth,e=innerHeight;n===vi&&e===Qn&&Pn.getPixelRatio()===Vl||(vi=n,Qn=e,Pn.setPixelRatio(Vl),Pn.setSize(n,e,!1),un.aspect=n/e)}var ta=new Un(60,1,.3,260);function i2(n){let[e,t,i,s]=n.r,r=Qn-t-s;ta.position.set(...n.p),ta.lookAt(...n.l),ta.aspect=i/s,ta.updateProjectionMatrix();let o=ra.value;ra.value=s*Vl/(2*Math.tan(ta.fov*Math.PI/360)),Pn.setScissorTest(!0),Pn.setScissor(e,r,i,s),Pn.setViewport(e,r,i,s),Pn.info.render.frame++,Pn.render(Jt,ta),Pn.setScissorTest(!1),Pn.setViewport(0,0,vi,Qn),ra.value=o}function zu(n,e){n2(),pn.t.value=n;let t=vi/Qn,i=ze.mode==="lobby",s=ze.mode==="home"||i,r=t>1&&innerHeight<560,o=s&&!r?Math.max(0,780-innerHeight)/116:0,a=ze.mode==="replay"||ze.mode==="dress",l=ze.mode==="replay"?{p:.34,fov:t<1?58:40}:ze.mode==="dress"?{p:.16,fov:t<1?50:36}:ze.mode==="cards"?{p:t<1?.92:.8,fov:t<1?46:38}:s?{p:.315,fov:t<1?56:42}:ze.mode==="aim"?{p:.92,fov:t<1?50:38}:{p:t<1?.5:.42,fov:t<1?58:42};ze.intro=Math.min(1,ze.intro+e/2);let c=1-Math.exp(-e*(ze.mode==="replay"?7:2.6*Math.min(1,.3+ze.intro*1.6)));vt.p+=(l.p-vt.p)*c,vt.fov+=(l.fov-vt.fov)*c;for(let g in Rs)Rs[g]+=((ze.pad?ze.pad[g]:0)-Rs[g])*Math.min(1,e*5);let h=Math.tan(vt.fov*Math.PI/360),u=Math.max(oa,4.2)*(Kn.shape==="square"?1.08:1.06)+.5,f=ze.mode==="cards"?Math.max(4.05/(h*t),4.6/h)*1.02:ze.mode==="replay"?t<1?8.5:7:ze.mode==="dress"?4.6:s?i?Math.max(5.7/(2*h*t)+4.1,t<1?12:14):Math.max(7/(2*h*t),t<1?11:13.5)+Math.min(2,o)*2:Math.max(u*vi/(vi-Rs.r)/(h*t),u*Math.sin(vt.p)*(ze.pad?1.2*Qn/Math.max(120,Qn-Rs.t-Rs.b):1.42)/h)+u*.1;vt.d+=(f-vt.d)*c;let d=s?Math.PI/2+Math.sin(n*.23)*(i?.05:.11):ze.az;{let g=((d-vt.az+Math.PI)%(2*Math.PI)+2*Math.PI)%(2*Math.PI)-Math.PI;vt.az+=g*c}vt.ty+=((ze.mode==="dress"?t<1?-.15:.6:a?.4:s?i?t<1?-1.15-(ze.lift||0)*.0062-Math.max(0,780-innerHeight)*.0062:-.2:(t<1?-.75:0)-Math.min(2,o)*.5:0)-vt.ty)*c,vt.tx+=((a&&ze.focus?ze.focus[0]:0)-vt.tx)*c,vt.tz+=((a&&ze.focus?ze.focus[1]:0)-vt.tz)*c,ze.shake*=Math.exp(-e*7),un.fov=vt.fov,ze.mode==="race"?un.view?.enabled&&un.clearViewOffset():s&&r?un.setViewOffset(vi,Qn,vi*.2,0,vi,Qn):ze.mode==="cards"?un.setViewOffset(vi,Qn,0,Qn*(t<1?.075:.1),vi,Qn):ze.pad?un.setViewOffset(vi,Qn,Rs.r/2,(Rs.b-Rs.t)/2,vi,Qn):un.view?.enabled&&un.clearViewOffset(),un.position.set(vt.tx+Math.cos(vt.az)*Math.cos(vt.p)*vt.d+oi()*ze.shake,Math.sin(vt.p)*vt.d+oi()*ze.shake,vt.tz+Math.sin(vt.az)*Math.cos(vt.p)*vt.d);{let g=ze.track;g?(un.position.lerp(Hg.set(...g.p),g.w),Wg.set(vt.tx,vt.ty,vt.tz).lerp(Hg.set(...g.l),g.w),un.lookAt(Wg),un.fov=ze.mode==="race"?ze.fovR||60:g.fov?vt.fov+(g.fov-vt.fov)*g.w:vt.fov+9*g.w,g.roll&&un.rotateZ(g.roll*g.w)):un.lookAt(vt.tx,vt.ty,vt.tz)}if(un.updateProjectionMatrix(),_u&&(Qe.position.set(0,0,0),Qe.rotation.set(0,0,0),ze.sunAt)){let[g,x,m]=ze.sunAt;In.target.position.set(g,x,m),In.position.set(...Xg[Vr].sun).normalize().multiplyScalar(36).add(In.target.position)}ra.value=Qn*Vl/(2*(_u?Math.tan(un.fov*Math.PI/360):h));for(let g=0;g<ca;g++){let x=jd[g];if(x[3]<=0)continue;let m=e*(ze.slow??1);x[3]-=m,x[1]-=(x[5]||7)*m;let p=g*3;sa[p]+=x[0]*m,sa[p+1]+=x[1]*m,sa[p+2]+=x[2]*m,Eu[g*2+1]=Math.max(0,x[3]/x[4])*.85,x[3]<=0&&(sa[p+1]=-99)}Hr.attributes.position.needsUpdate=Hr.attributes.k.needsUpdate=Hr.attributes.c.needsUpdate=!0,qd=qd.filter(g=>{g.t+=e;let x=Math.max(0,g.t);if(x>3.4)return Qg(g.g),!1;let m=x*g.s;return g.g.position.set(g.dx*m*.9,-.02*x-Math.max(0,x-.5)**2*.22,g.dz*m*.9),g.g.rotation.set(g.rx*.12*x,0,g.rz*.12*x),!0});for(let g=0;g<2;g++)ze.dv+=(-ze.dip*70-ze.dv*7)*e/2,ze.dip+=ze.dv*e/2;_u||(Qe.position.y=Math.sin(n*.7)*.022+Math.max(-.16,ze.dip)),_u||Qe.rotation.set(Math.sin(n*.53)*.0045,0,Math.sin(n*.61+1)*.0045),Wd&&++PS%3===0&&(Au.needsUpdate=!0,Wd=!1),JS(n,e),ir&&(Yd.opacity=.42+.16*Math.sin(n*3)),pn.on.value=n-hx<4?1:0,ea.near=s||a,Fg(),Pn.shadowMap.needsUpdate=++e2%sp[Wr].ev===0,Pn.info.render.frame++,Pn.render(Jt,un),ze.pip&&i2(ze.pip),t2(e)}var EC=new zr,AC=new ti(new z(0,1,0),0),CC=new z;Yg.addEventListener("webglcontextlost",n=>{n.preventDefault(),setTimeout(()=>location.reload(),400)});var _u=null,RC=new me;var Xr=n=>((n+Math.PI)%(2*Math.PI)+2*Math.PI)%(2*Math.PI)-Math.PI,s2=(n,e,t)=>n+(e-n)*t,vx=n=>Math.min(1,Math.max(0,n)),ai=(n,e,t)=>(t=vx((t-n)/(e-n)),t*t*(3-2*t));function ua(n,e){let t=0;for(;t<n.length-2&&e>n[t+1][0];)t++;let i=y=>n[Math.min(n.length-1,Math.max(0,y))],[s,r]=i(t),[o,a]=i(t+1),[l,c]=i(t-1),[h,u]=i(t+2),f=o-s,d=vx((e-s)/f),g=t?(a-c)/(o-l)*f:a-r,x=t<n.length-2?(u-r)/(h-s)*f:a-r,m=d*d,p=m*d;return r*(2*p-3*m+1)+g*(p-2*m+d)+a*(3*m-2*p)+x*(p-m)}var hp=[[0,.015],[.02,.17],[.07,.285],[.16,.356],[.28,.392],[.42,.388],[.54,.354],[.64,.3],[.71,.232],[.765,.19],[.81,.182],[.86,.194],[.905,.19],[.945,.158],[.975,.105],[1,.004]],up=[[0,-.05],[.12,0],[.3,.05],[.45,.065],[.6,.035],[.72,-.004],[.8,0],[.88,.03],[1,.03]],fa=1.42,qr=.735;function Lu(n,e,t,i){let s=[],r=[],o=[];for(let c=0;c<=t;c++)for(let h=0;h<=i;h++){let u=s2(n,e,c/t),f=h/i*2*Math.PI-Math.PI,d=Math.cos(f),g=Math.sin(f),x=Math.max(.002,ua(hp,u)),m=1+.1*ai(.03,.22,u)*(1-ai(.45,.68,u))*Math.max(0,d),p=1-.07*ai(.1,.4,u)*(1-ai(.6,.75,u))*Math.max(0,-d),y=u>.8?1.07:1,v=1+.025*ai(.35,.55,u)*(1-ai(.6,.7,u))*Math.pow(Math.max(0,d),8);s.push(g*x*(u>.78?.92:1.02),u*fa,ua(up,u)+d*x*m*p*y*v*.97),r.push(h/i,u)}for(let c=0;c<t;c++)for(let h=0;h<i;h++){let u=c*(i+1)+h,f=u+i+1;o.push(u,u+1,f,f,u+1,f+1)}let a=new _t;a.setAttribute("position",new Xe(s,3)),a.setAttribute("uv",new Xe(r,2)),a.setIndex(o),a.computeVertexNormals();let l=a.attributes.normal;for(let c=0;c<=t;c++){let h=c*(i+1),u=h+i,f=l.getX(h)+l.getX(u),d=l.getY(h)+l.getY(u),g=l.getZ(h)+l.getZ(u),x=Math.hypot(f,d,g)||1;l.setXYZ(h,f/x,d/x,g/x),l.setXYZ(u,f/x,d/x,g/x)}return a}function li(n,e){let t=n.attributes.position,i=new Float32Array(t.count*3),s=new me;for(let r=0;r<t.count;r++)e(s,t.getX(r),t.getY(r),t.getZ(r)),s.toArray(i,r*3);return n.setAttribute("color",new Ut(i,3)),n}var fp=new me("#141920"),r2=new me("#2b353f"),o2=new me("#e9ebe8");function xx(n,e=18,t=24){let i=new lt(1,e,t),s=i.attributes.position,r=i.attributes.uv,o=[];for(let l=0;l<s.count;l++){let c=s.getX(l),h=s.getY(l),u=s.getZ(l),f=(1-h)/2,d=.118*(1-.28*f)*Math.pow(Math.max(0,1-Math.pow(Math.abs(2*f-1),5)),.5)/Math.max(.05,Math.sqrt(1-h*h));o.push(n*c),s.setXYZ(l,c*.03*(1+.5*u)*(1-.45*f)+n*.05*Math.sin(f*2.7),-f*.7+.06,u*d-.13*f*f+.02*Math.sin(f*5)),r.setXY(l,r.getX(l)*.3,r.getY(l)*.5)}i.computeVertexNormals();let a=0;return li(i,(l,c,h,u)=>{let f=o[a++];l.copy(f>-.12?fp:o2),f<=-.12?l.lerp(fp,ai(.52,.66,-h)*.8+ai(.055,.1,Math.abs(u+.13*h*h))*.6):l.lerp(r2,ai(.02,.1,u))})}function a2(){let n=new me("#120d0c"),e=[],t=(i,s,r,o,a,l)=>{let c=new me(a),h=new lt(1,20,16),u=h.attributes.position;for(let f=0;f<u.count;f++){let d=Math.max(0,u.getZ(f)),g=1-.62*d*d;u.setXYZ(f,u.getX(f)*i*g,u.getY(f)*i*l*g-r*d*d*d,u.getZ(f)*s)}return h.translate(0,o,.185),h.computeVertexNormals(),li(h,(f,d,g,x)=>f.copy(c).lerp(n,ai(.25,.8,(x-.185)/s)))};return e.push(t(.038,.165,.028,1.186,"#6e3324",.9)),e.push(t(.031,.135,.004,1.16,"#87452f",.62)),e}var l2=1.232,op=.74;function ap(n,e=1){let t=[];for(let i of[-1,1]){let s=l=>{l.rotateY(i*op),l.translate(i*Math.sin(op)*.186,0,.03+Math.cos(op)*.186),t.push(l)};if(n==="happy"){let l=new $t(.038,.0085,8,20,Math.PI);l.scale(1,.8,1),l.translate(0,-.012,.006),s(li(l,c=>c.set("#eef2f4")));continue}let r=new $t(.0375,.0105,10*e|0,30*e|0);r.scale(.96,1.04,.8),r.translate(0,0,.001),s(li(r,l=>l.set("#f3f5f4")));let o=new lt(.0345,24*e|0,18*e|0);o.scale(1,1.04,.62),s(li(o,(l,c,h)=>{let u=Math.hypot(c,h);l.set("#4b2a18").lerp(new me("#050405"),1-ai(.0165,.0195,u)).lerp(new me("#0a0708"),ai(.026,.031,u))}));let a=new lt(.0068,10,8);a.scale(1,1,.5),a.translate(-.0095,.0125,.0185),s(li(a,l=>l.set("#ffffff")))}return mt(t)}function c2(){let n=mt(a2());return n.translate(0,-qr*fa,0),n}function h2(n,e){if(!n||n==="none")return null;let t=[],i=(x,m,p=0,y=0,v=.03)=>{x.translate(p,y,v),t.push(li(x,typeof m=="function"?m:_=>_.set(m)))},s=new me(jo[e]),r=new me("#f4f1ea"),o=(x,m)=>s.clone().lerp(new me(x),m),a=o("#05070c",.45),l=o("#07080c",.82),c=o("#ffffff",.35),h="#c9952e",u=(x,m,p)=>{let y=new lt(x,32,18,0,Math.PI*2,0,Math.PI/2);return y.scale(1,m,1),y.translate(0,p,0),y},f=(x,m)=>new $t(x,m,12,40).rotateX(Math.PI/2),d=x=>{let m=new lt(x,22,16),p=m.attributes.position;for(let y=0;y<p.count;y++){let v=p.getX(y)/x,_=p.getY(y)/x,T=p.getZ(y)/x,E=1+.13*Math.sin(v*11+1)*Math.sin(_*12)*Math.sin(T*10+2)+.07*Math.sin(v*23+T*19);p.setXYZ(y,v*x*E,_*x*E,T*x*E)}return m.computeVertexNormals(),m};if(n==="beanie"&&(i(u(.196,.98,.235),(x,m,p)=>x.copy(Math.sin(p*62)>.55?r:s)),i(f(.19,.031).scale(1,1.45,1),a,0,.24),i(d(.052),r,0,.458)),n==="santa"){let x=new An(.185,.36,30,14),m=x.attributes.position;for(let p=0;p<m.count;p++){let y=(m.getY(p)+.18)/.36,v=1+.05*Math.sin(y*16)*(1-y);m.setX(p,m.getX(p)*v+.2*y*y),m.setZ(p,m.getZ(p)*v),m.setY(p,m.getY(p)-.1*y*y*y)}x.computeVertexNormals(),i(x,s,0,.43),i(f(.186,.042),r,0,.255),i(d(.052),r,.205,.515)}if(n==="bow"){for(let x of[-1,1]){let m=new lt(.085,20,14),p=m.attributes.position;for(let y=0;y<p.count;y++){let v=Math.abs(p.getX(y))/.085,_=x*p.getX(y)<0?1-.55*v:1;p.setY(y,p.getY(y)*.8*_),p.setZ(y,p.getZ(y)*.42*_)}m.computeVertexNormals(),m.rotateZ(x*.32),i(m,(y,v,_)=>y.copy(s).lerp(a,.5*Math.max(0,Math.sin(_*160))**6),x*.083,.378,.07)}i(new lt(.031,14,12),a,0,.372,.092)}if(n==="party"&&(i(new An(.115,.33,30,24),(x,m,p)=>x.copy(Math.sin(p*52)>.1?s:r),0,.485),i(d(.04),r,0,.652)),n==="prop"&&(i(u(.194,.8,.245),(x,m,p,y)=>x.copy(Math.floor((Math.atan2(y-.03,m)/Math.PI+1)*3+.001)%2?s:r)),i(new ut(.19,.2,.018,28,1).scale(1,1,.8),a,0,.25,.14),i(new ut(.009,.009,.07,8),"#8a8f96",0,.43)),n==="phones"){i(new $t(.205,.018,10,34,Math.PI),"#202329",0,.19);for(let x of[-1,1]){let m=new ut(.07,.064,.05,26);m.rotateZ(Math.PI/2*-x),i(m,s,x*.205,.19);let p=new $t(.052,.017,10,26).rotateY(Math.PI/2);i(p,"#17191e",x*.185,.19)}}if(n==="top"&&(i(new ut(.225,.225,.016,40),l,0,.3),i(new $t(.225,.009,8,44).rotateX(Math.PI/2),l,0,.3),i(new ut(.152,.134,.25,40),l,0,.43),i(new ut(.1405,.1375,.055,40),s,0,.34)),n==="viking"){i(u(.198,.85,.24),o("#8f979f",.35)),i(f(.195,.021),h,0,.245);let x=new $t(.2,.013,8,30,Math.PI).scale(1,.86,1).rotateY(Math.PI/2);i(x,h,0,.24);for(let m of[-1,1]){let p=new An(.045,.22,16,10),y=p.attributes.position;for(let v=0;v<y.count;v++){let _=(y.getY(v)+.11)/.22;y.setX(v,y.getX(v)+m*-.09*_*_)}p.computeVertexNormals(),p.rotateZ(-m*.85),i(p,"#e6d8b8",m*.24,.345)}}if(n==="crown"){i(new ut(.155,.145,.07,36,1),h,0,.345),i(u(.142,.55,.355),s);for(let x=0;x<6;x++){let m=x/6*6.283;i(new An(.042,.11,10),h,Math.cos(m)*.137,.42,.03+Math.sin(m)*.137),i(new lt(.019,12,10),c,Math.cos(m)*.137,.482,.03+Math.sin(m)*.137)}}if(n==="chef"){i(new ut(.185,.19,.15,36),(x,m,p)=>x.copy(p<.285?s:r),0,.3);for(let x=0;x<7;x++){let m=x/7*6.283;i(new lt(.105,18,14),r,Math.cos(m)*.125,.44+.015*Math.sin(x*2),.03+Math.sin(m)*.125)}i(new lt(.15,20,16),r,0,.48)}if(n==="cowboy"){let x=new ut(.33,.33,.016,44,1),m=x.attributes.position;for(let _=0;_<m.count;_++){let T=m.getX(_)/.33;m.setY(_,m.getY(_)+.13*T*T*T*T+.03*Math.abs(T)),m.setX(_,m.getX(_)*.92)}x.computeVertexNormals();let p=o("#6b4323",.62);i(x,p,0,.27);let y=new ut(.13,.175,.2,36,6),v=y.attributes.position;for(let _=0;_<v.count;_++){let T=(v.getY(_)+.1)/.2;v.setY(_,v.getY(_)-.05*T*Math.exp(-((v.getX(_)/.05)**2))),v.setX(_,v.getX(_)*(1-.12*T))}y.computeVertexNormals(),i(y,p,0,.37),i(new ut(.168,.176,.04,36,1,!0),s,0,.3),i(new lt(.022,12,8),h,0,.305,.205)}if(n==="pirate"){let x=new ut(.3,.3,.018,48,1),m=x.attributes.position;for(let p=0;p<m.count;p++){let y=Math.atan2(m.getZ(p),m.getX(p)),v=Math.hypot(m.getX(p),m.getZ(p))/.3;m.setY(p,m.getY(p)+v*v*(.075+.085*Math.cos(3*y-Math.PI/2+Math.PI)))}x.computeVertexNormals(),i(x,(p,y,v,_)=>p.copy(Math.hypot(y,_-.03)>.275?s:l),0,.27),i(u(.18,.85,.27),l),i(new lt(.045,16,12).scale(1,.95,.4),r,0,.345,.2);for(let p of[-1,1])i(new lt(.0115,8,8),"#0a0a0c",p*.017,.35,.219),i(new ut(.009,.009,.13,6).rotateZ(p*.95),r,0,.305,.205)}if(n==="wizard"){let x=new An(.17,.5,34,18),m=x.attributes.position;for(let y=0;y<m.count;y++){let v=(m.getY(y)+.25)/.5;m.setX(y,m.getX(y)*(1+.05*Math.sin(v*24))-.13*v*v*v),m.setZ(y,m.getZ(y)*(1+.05*Math.sin(v*24))-.05*v*v)}x.computeVertexNormals();let p=o("#0b0a26",.5);i(x,p,0,.5),i(new ut(.3,.31,.016,44),p,0,.262),i(new ut(.163,.172,.045,34,1,!0),h,0,.292);for(let y=0;y<9;y++){let v=y*2.4,_=.36+y*.032,T=.172*(1-(_-.25)/.5)+.006;i(new Ml(.017),"#ffe27a",Math.cos(v)*T-.13*((_-.25)/.5)**3,_,.03+Math.sin(v)*T)}}if(n==="shark"){let x=o("#5d7384",.55),m=new lt(.235,36,24,0,Math.PI*2,0,Math.PI*.56),p=m.attributes.position;for(let v=0;v<p.count;v++){let _=p.getZ(v)/.235;p.setZ(v,p.getZ(v)*(_>0?1.28:1.1)),p.setY(v,p.getY(v)*(.98-.2*Math.max(0,_)))}m.computeVertexNormals(),i(m,x,0,.235);let y=new An(.085,.2,4).scale(.25,1,1);y.rotateX(-.45),i(y,x,0,.52,-.05);for(let v of[-1,1])i(new lt(.03,14,10),r,v*.165,.345,.15),i(new lt(.016,10,8),"#0a0a0c",v*.181,.35,.17);for(let v=0;v<15;v++){let _=-.35+v/14*3.84;i(new An(.021,.062,6).rotateX(Math.PI),"#ffffff",Math.cos(_)*.218,.178,.03+Math.sin(_)*(Math.sin(_)>0?.285:.24))}}n==="halo"&&(i(new $t(.17,.024,14,48).rotateX(Math.PI/2).rotateZ(.1),"#ffd96b",0,.56),i(new $t(.17,.012,8,48).rotateX(Math.PI/2).rotateZ(.1),c,0,.572));let g=Mx(t);return n!=="phones"&&(g.translate(0,-.24,0),g.rotateX(-.13),g.translate(0,.24+({beanie:.052,santa:.052,prop:.05,viking:.045,crown:-.012,bow:-.01,chef:.02,cowboy:.035,pirate:.035,wizard:.035,shark:.01}[n]||0),-.008)),g}var Mx=n=>mt(n.some(e=>!e.index)?n.map(e=>e.index?e.toNonIndexed():e):n);function u2(n,e){if(!n||n==="none")return null;let t=[],i=(c,h,u=0,f=0,d=0)=>{c.translate(u,f,d),t.push(li(c,typeof h=="function"?h:g=>g.set(h)))},s=new me(jo[e]),r=new me("#f6f4ee"),o=(c,h)=>s.clone().lerp(new me(c),h),a=o("#05070c",.5),l=(c,h,u,...f)=>new ut(c,h,u,26,...f);if(n==="shades"){for(let h of[-1,1]){let u=new $t(.06,.0125,10,30),f=new lt(.06,22,14).scale(1,1,.3);for(let g of[u,f])g.scale(1.12,.95,1),g.rotateY(h*.68),g.translate(h*.127,.19,.188);i(u,s),i(f,"#07080b");let d=new Nn(.012,.016,.2);d.rotateY(h*.12),i(d,s,h*.2,.2,.06)}let c=new $t(.062,.011,8,16,Math.PI);i(c,s,0,.185,.232)}if(n==="pack"){let c=new si(.4,.46,.22,4,.08);i(c,s,0,.62,-.43),i(new si(.3,.2,.1,3,.04),a,0,.52,-.56),i(new si(.42,.13,.24,3,.06),o("#fff",.25),0,.82,-.43),i(new lt(.022,10,8),"#d9b24a",0,.56,-.615);for(let h of[-1,1]){let u=new $t(.24,.024,8,26,Math.PI*1.1);u.rotateY(Math.PI/2),u.rotateX(-.1),i(u,a,h*.2,.73,-.14)}}if(n==="cape"){let u=new hn(1,1,26,16),f=u.attributes.position;for(let d=0;d<f.count;d++){let g=f.getX(d)*2,x=.5-f.getY(d),m=.97-x*.88,p=g*(1.12+.25*x),y=.235+.3*Math.pow(x,.55)+.035*Math.sin(g*13)*x;f.setXYZ(d,Math.sin(p)*y,m,-Math.cos(p)*y*1.02-.01)}u.computeVertexNormals(),i(u,(d,g,x)=>d.copy(s).lerp(r,x<.14?.8:0)),i(new $t(.235,.03,8,34).rotateX(Math.PI/2),o("#fff",.3),0,.965)}if(n==="shell"){let c=new lt(.42,84,60),h=c.attributes.position;for(let u=0;u<h.count;u++){let f=h.getZ(u);h.setXYZ(u,h.getX(u)*.93,h.getY(u)*1.02,f>0?f*.1:f*.72)}c.computeVertexNormals(),i(c,(u,f,d,g)=>{let x=Math.atan2(d-.56,f),m=Math.hypot(f,d-.56),p=m<.17?Math.abs(m-.16)<.012:Math.abs(Math.sin(x*3))<.07||Math.abs(m-.33)<.014;u.copy(p?a:s).lerp(r,p?0:.12*(m<.16?1:0))},0,.56,-.24),i(new $t(.4,.04,12,46).scale(.95,1.03,1),"#e9dcae",0,.56,-.225)}if(n==="jet"){for(let c of[-1,1])i(l(.1,.1,.4),s,c*.125,.62,-.44),i(new lt(.1,22,12,0,6.2832,0,1.5708).scale(1,1.25,1),r,c*.125,.82,-.44),i(l(.06,.1,.09),"#4b5058",c*.125,.375,-.44),i(l(.103,.103,.035),r,c*.125,.52,-.44);i(new si(.14,.26,.12,3,.03),"#3a3f47",0,.62,-.42),i(new lt(.03,12,10),"#ffd23f",0,.68,-.485)}if(n==="wings")for(let c of[-1,1])for(let h=0;h<2;h++)for(let u=0;u<7;u++){let f=(h?.34:.56)*(1-u*.075),d=new lt(1,12,10).scale(.055,f/2,.016);d.translate(0,-f/2,0),d.rotateZ(c*(2.15-u*.235)),i(d,(g,x,m)=>g.copy(r).lerp(s,h?.55:.12),c*(.09+u*.012),.86-u*.012,-.37-h*.022)}return Mx(t)}var f2=n=>{let e=new lt(1,14,8);return e.scale(.17,.008,.03),li(e,t=>t.set(jo[n]).lerp(new me("#fff"),.25))};function d2(n){let e=new $t(.4,.125,14,44);e.rotateX(Math.PI/2);let t=new me(n),i=new me("#fffaf0");return li(e,(s,r,o,a)=>s.copy(Math.sin(Math.atan2(a,r)*5)>0?t:i))}function p2(){let n=new ws;for(let e=0;e<10;e++){let t=e%2?.035:.08,i=e/10*6.283+Math.PI/2;n[e?"lineTo":"moveTo"](Math.cos(i)*t,Math.sin(i)*t)}return new bl(n)}function m2(){let n=[];for(let t of[-1,1]){let i=new lt(1,14,10);{let s=i.attributes.position;for(let r=0;r<s.count;r++)s.setXYZ(r,s.getX(r)*.085,Math.max(-.01,s.getY(r)*.05),s.getZ(r)*.11)}i.translate(t*.15,.014,.14),i.computeVertexNormals(),n.push(li(i,s=>s.set("#a87a6c")));for(let[s,r]of[[-.36,.17],[0,.205],[.36,.17]]){let o=new cl(.024,r,4,8);o.rotateX(Math.PI/2),o.scale(1,.75,1),o.translate(0,.017,r/2+.04),o.rotateY(s+t*.1),o.translate(t*.15,0,.14),n.push(li(o,(l,c,h,u)=>l.set("#c0907f").lerp(new me("#5a3f39"),ai(.03,0,h)*.6)));let a=new An(.013,.06,6);a.rotateX(Math.PI/2+.3),a.translate(0,.014,r+.085),a.rotateY(s+t*.1),a.translate(t*.15,0,.14),n.push(li(a,l=>l.set("#1b1615")))}}let e=new An(.1,.34,12);return e.scale(1,1,.32),e.rotateX(-2.2),e.translate(0,.1,-.37),n.push(li(e,t=>t.copy(fp))),mt(n.map(t=>(t.index,t)))}function bx(n){let t=new Uint8Array(65536);for(let s=0;s<128;s++)for(let r=0;r<128;r++){let o=r%16/16,a=(s+Math.abs(o-.5)*18)%10/10,l=120+130*Math.pow(Math.sin(a*Math.PI),.7)*(.45+.55*Math.abs(Math.sin(o*Math.PI*2)))+Math.sin(r*12.9+s*78.2)*43758.5%1*14,c=(s*128+r)*4,h=r/128,u=s/128,f=n==="stripe"?Math.floor(h*4)%2:n==="dots"?Math.hypot(h*4%1-.5,u*2%1-.5)<.27:n==="check"?(Math.floor(h*4)+Math.floor(u*2))%2:n==="zig"?(u*3+Math.abs(h*4%1-.5)*1.4)%1<.42:n==="candy"?(h*3+u*2)%1<.45:n==="race"?Math.abs(u*2%1-.5)<.2:0;t[c]=t[c+1]=t[c+2]=Math.min(255,l),t[c+3]=f?0:255}let i=new Uo(t,128,128);return i.wrapS=i.wrapT=Ki,i.repeat.set(7,1),i.generateMipmaps=!0,i.minFilter=is,i.magFilter=Zn,i.anisotropy=4,i.needsUpdate=!0,i}function yx(n=1){let e=new $t(.205,.06,12*n|0,36*n|0);{let r=e.attributes.position;for(let o=0;o<r.count;o++){let a=r.getX(o),l=r.getY(o),c=Math.atan2(l,a),h=1+.05*Math.sin(c*5+r.getZ(o)*30);r.setXYZ(o,a*h,l*h,r.getZ(o)*1.45+.012*Math.sin(c*3))}}e.rotateX(Math.PI/2),e.translate(0,1.045,0);let t=[e],i=(r,o,a,l)=>{let c=new Nn(.125,r,.032,4,8,1),h=c.attributes.position;for(let u=0;u<h.count;u++){let f=.5-h.getY(u)/r,d=(1.02-f*r)/fa,g=ua(hp,d);h.setZ(u,h.getZ(u)+ua(up,d)+g*.97*(1+.1*(1-ai(.45,.68,d)))*Math.cos(Math.min(1,o/g))+.034+.008*Math.sin(f*9+o*20)),h.setX(u,h.getX(u)*(1+.12*f))}if(c.rotateZ(a),c.translate(o,1.02-r/2,l),t.push(c),n===1)for(let u=0;u<6;u++){let f=new ut(.007,.009,.07,5),d=(1-r)/fa;f.translate((u-2.5)*.023,-r/2-.03,ua(up,d)+ua(hp,d)*1.04+.04),f.rotateZ(a),f.translate(o,1.02-r/2,l),t.push(f)}};i(.36,.1,.14,0),i(.25,.03,-.1,.012);let s=mt(t);return s.computeVertexNormals(),s}var ha;function lp(n,e){return n.onBeforeCompile=t=>{t.fragmentShader=t.fragmentShader.replace("#include <opaque_fragment>",`float rv = 1. - saturate(dot(normal, normalize(vViewPosition))); outgoingLight += (diffuseColor.rgb * .6 + vec3(.05, .07, .09)) * pow(rv, 3.) * ${e};
#include <opaque_fragment>`)},n}function dp(){if(ha)return ha;let n=_i("skin_c",1),e=_i("skin_n"),t=s=>(s.translate(0,-qr*fa,0),s),i=_i("ice_n");ha={body:{hi:Lu(0,qr+.035,44,44),lo:Lu(0,qr+.035,20,22)},head:{hi:t(Lu(qr-.035,1,28,38)),lo:t(Lu(qr-.035,1,15,22))},hg:c2(),feet:m2(),fl:[-1,1].map(s=>({hi:xx(s),lo:xx(s,8,10)})),scarf:{hi:yx(),lo:yx(.55)},eye:{hi:ap(),lo:ap("",.5)},happy:ap("happy"),prop:{},star:p2(),rings:jo.map(d2),hats:{},gear:{},pats:{},sheet:new $e({vertexColors:!0,roughness:.75,side:zt}),mstar:new It({color:"#ffd83d",side:zt,toneMapped:!1}),ring:new $e({vertexColors:!0,roughness:.28}),cloth:new $e({vertexColors:!0,roughness:.55}),wool:lp(new $e({vertexColors:!0,roughness:1,bumpMap:bx("solid"),bumpScale:2.6}),".7"),ball:new Oi(.36,4),skin:lp(new $e({map:n,normalMap:e,normalScale:new J(.55,.55),roughness:.6}),"1.1"),wing:lp(new $e({vertexColors:!0,normalMap:e,normalScale:new J(.45,.45),roughness:.55,side:zt}),".8"),gloss:new $e({vertexColors:!0,roughness:.16}),foot:new $e({vertexColors:!0,roughness:.5}),ghost:new $e({color:"#bff2ff",emissive:"#5fd4ff",emissiveIntensity:.45,transparent:!0,opacity:.34,roughness:.2,depthWrite:!1}),stone:new $e({color:"#8d949b",normalMap:i,normalScale:new J(2.2,2.2),roughness:.92}),mw:new $e({color:"#f4f8fc",roughness:.92,normalMap:i,normalScale:new J(1.2,1.2)})};{let s=ha.ball.attributes.position;for(let r=0;r<s.count;r++){let o=s.getX(r),a=s.getY(r),l=s.getZ(r),c=1+.035*Math.sin(o*21+1)*Math.sin(a*19)*Math.sin(l*23+2);s.setXYZ(r,o*c,a*c,l*c)}ha.ball.computeVertexNormals()}return ha}function g2(n,e){let t=dp(),i=n+e;if(t.pats[i])return t.pats[i];let s=t.pats["t"+e]||=bx(e),r=new $e({color:jo[n],map:s,bumpMap:s,bumpScale:2.2,roughness:.95});return r.onBeforeCompile=o=>{o.fragmentShader=o.fragmentShader.replace("#include <map_fragment>","vec4 kn = texture2D(map, vMapUv); diffuseColor.rgb = mix(vec3(.93, .92, .86), diffuseColor.rgb, kn.a) * kn.rgb;")},t.pats[i]=r}var x2=.05,y2=1.2;function _2(n,e){let t=dp(),i=new St,s=new St,r=new St,o=new St;i.add(s),s.add(r,o),r.scale.set(1.02,.9,1.02),o.position.y=.925,o.scale.setScalar(y2);let a=[],l=(y,v,_=r,T={})=>{let E=Tt(y,v,{receive:!0,...T});return E.base=v,_.add(E),a.push(E),E},c={cast:!0,mirror:!0};l(t.body,t.skin,r,c),l(t.feet,t.foot).scale.set(1.12,1.3,1.12),l(t.scarf,g2(n,e.p||"solid"),r,{mirror:!0}).scale.set(1.12,1,1.12),l(t.head,t.skin,o,c),l(t.hg,t.gloss,o,{mirror:!0});let h=l(t.eye,t.gloss,o,{mirror:!0}),u=l(t.happy,t.gloss,o);h.position.y=u.position.y=l2-qr*fa,u.visible=!1;let f=[l(t.fl[0],t.wing,r,{cast:!0}),l(t.fl[1],t.wing,r,{cast:!0})];f[0].position.set(-.335,.9,0),f[1].position.set(.335,.9,0),f.forEach(y=>y.scale.set(1.1,.92,1.1));let d=e.h&&e.h!=="none"?t.hats[e.h+n]||=h2(e.h,n):null,g=null;d&&l(d,["beanie","santa"].includes(e.h)?t.wool:t.cloth,o,c);let x=e.x&&e.x!=="none"?t.gear[e.x+n]||=u2(e.x,n):null;x&&l(x,e.x==="shades"?t.gloss:e.x==="cape"||e.x==="wings"?t.sheet:t.cloth,e.x==="shades"?o:r,c),e.h==="prop"&&(g=l(t.prop[n]||=f2(n),t.cloth,o),g.position.set(0,.515,0));let m=l(t.rings[n],t.ring,s);m.position.y=.34,m.visible=!1;let p=new St;for(let y=0;y<4;y++)p.add(Tt(t.star,t.mstar));return p.position.y=.62,o.add(p),p.visible=!1,{g:i,tilt:s,head:o,fl:f,all:a,eye:h,happy:u,ring:m,prop:g,stars:p}}var mn=(n,e,t)=>{let i=Math.min(1,Math.max(0,(t-n)/(e-n)));return i*i*(3-2*i)},Ls=(n,e,t)=>t>n&&t<e?Math.sin((t-n)/(e-n)*Math.PI):0,cp=3.5;function _x(n,e){let t={flip:0,z:0,x:0,y:0,yaw:0,roll:0,pitch:0,sq:0,fl:.3,fr:.3,fx:0,hx:0,hy:0,hz:0,lie:0,eye:1,smile:!1};if(n===0){let i=e*2.2*Math.PI,s=Math.abs(Math.sin(i)),r=Ls(1.5,2.3,e),o=Math.sin(i);t.y=s*.34+r*.55,t.sq=s<.3?-(.3-s)*.75:.07,t.roll=.26*o*(1-r),t.x=.12*o,t.yaw=6.28318*mn(1.5,2.3,e),t.fl=1.75+.75*o,t.fr=1.75-.75*o,r&&(t.fl=t.fr=2.5),t.hz=-.35*o,t.hx=-.12,t.smile=!0}else if(n===1){let i=Math.sin(e*14),s=mn(1.55,1.8,e)*(1-mn(2.95,3.25,e));t.pitch=.1*(1-s),t.hx=.1+.1*Math.sin(e*2.6)-.45*s+.05*i,t.hy=.3*Math.sin(e*3.2),t.sq=-.12+.05*i,t.roll=.06*Math.sin(e*2.4)+s*.1*Math.sin(e*21),t.fl=.06+s*(1.5+.8*Math.sin(e*21)),t.fr=.06+s*(1.5-.8*Math.sin(e*21)),t.lie=s,t.eye=.42}else if(n===3){let i=mn(.35,1.05,e),s=mn(1.5,2.25,e),r=Ls(.35,1.05,e),o=Ls(1.5,2.25,e),a=Ls(.1,.38,e)+Ls(1.2,1.52,e),l=Ls(1.03,1.3,e)+Ls(2.23,2.55,e);t.y=1.25*r+1.7*o,t.flip=-6.28318*(i+s),t.yaw=6.28318*s,t.sq=-.32*a-.3*l+.1*(r+o),t.fl=t.fr=.3+2*Math.max(r,o)+2.1*mn(2.4,2.65,e),t.smile=e>2.4,t.eye=1.25,t.hx=-.15*mn(2.4,2.6,e)}else if(n===4){let i=mn(.05,.3,e)*(1-mn(3.05,3.35,e)),s=e*8.6;t.lie=i,t.flip=.42*Math.sin(s)*i,t.y=.16*Math.abs(Math.sin(s))*i,t.z=(.55*Math.sin(e*1.9)-.1)*i,t.sq=.16*Math.sin(s+1.2)*i,t.fl=t.fr=1.5+.5*Math.sin(s+2),t.hx=-.35*Math.sin(s-.8)*i-.15,t.eye=1.15,t.smile=e%1.2>.75,t.yaw=.9*Math.sin(e*1.1)*i}else if(n===5){let i=mn(.1,.35,e)*(1-mn(2.35,2.5,e)),s=mn(2.35,2.85,e),r=Math.sin(e*11);t.yaw=1.5708*i+12.56637*s,t.z=(.85-1.7*mn(.3,2.35,e))*i,t.pitch=(-.13+.05*r)*i,t.roll=.05*r*i,t.hx=(.16*Math.sin(e*5.5)+.06)*i,t.sq=-.05*Math.abs(r)*i,t.fl=.25+.35*i*(r>0?1:0),t.fr=.25+.35*i*(r>0?0:1)+2.45*mn(2.8,2.95,e),t.hz=-.28*mn(2.8,2.95,e),t.smile=e>2.85,t.y=.28*Ls(2.35,2.85,e),t.feet=.5*r*i}else{let i=1-mn(1.4,1.6,e),s=mn(1.42,1.62,e)*(1-mn(2.6,2.78,e)),r=mn(2.72,2.9,e),o=Math.sin(e*19);t.yaw=Math.PI*mn(0,.25,e)+Math.PI*3*mn(1.45,2.8,e),t.roll=.36*o*i,t.x=-.13*o*i,t.y=.08*Math.abs(o)*i+.6*Ls(2.66,3.02,e),t.pitch=.28*i,t.lie=s,t.fl=1.1*i+1.5*s+2.45*r,t.fr=t.fl,t.hy=1.15*i*(e%.9<.45?1:-1)*mn(.2,.35,e),t.hz=.2*o*i,t.smile=r>.5||e>.3&&e<1.4&&e%.9>.3,t.eye=s>.5?1.3:1,t.hx=-.2*r}return t}var da=class{constructor(e,t={}){this.p=_2(e,t),this.wear={ci:e,...t},Jn(this.p.g),Object.assign(this,{x:0,y:0,z:0,yaw:0,lie:0,seed:Math.random()*99,spin:0,hy:0,look:null,cheer:0,fx:"",big:1,bigTo:1,sq:0,sv:0,dizzy:0,scared:0,mood:0,moodT:0,face:0,dk:0,ringOn:!1,floating:!1})}effect(e){if(this.fx===e)return;this.fx=e;let t=e&&dp()[e];this.p.all.forEach((i,s)=>{i.mat=t&&!(e==="stone"&&s===2)?t:i.base}),this.p.g.mirror=e!=="ghost"}bonk(e){this.sv-=Math.min(9,e*1.5),e>4&&(this.dizzy=Math.min(2.2,e*.22))}emote(e,t){this.mood=e,this.moodT=cp,t!==void 0&&(this.face=t)}pose(e,t,i=0,s=0){let r=Math.hypot(i,s),o=r>1.2&&!this.floating?1:0;o&&!this.was&&(this.leap=.3),this.was=o,this.leap=Math.max(0,(this.leap||0)-t),this.lie+=(o-this.lie)*Math.min(1,t*(o?15:4.5)),r>.4&&(this.yaw+=Xr(Math.atan2(i,s)-this.yaw)*Math.min(1,t*12));let a=this.fx==="stone",l=a?0:1,c=e*l+this.seed,h=this.spin>0||this.scared>.5;this.moodT=Math.max(0,this.moodT-t);let u=(this.moodT>0||this.cheer)&&!a&&!o&&!this.spin?1:0,f=this.moodT>0||!this.cheer&&this.dk>.004?_x(this.mood,cp-this.moodT):_x(0,e%2.7273);this.dk+=((this.moodT>.25||this.cheer&&u?u:0)-this.dk)*Math.min(1,t*11);let d=this.dk<.004?0:this.dk>.97?1:this.dk;d<1&&(f.flip=Xr(f.flip),f.yaw=Xr(f.yaw));let g=1-d,x=this.floating?0:f.lie*d,m=Math.min(1,this.lie+x),p=1-m;for(let U=0;U<2;U++)this.sv+=(-this.sq*190-this.sv*11)*t/2,this.sq+=this.sv*t/2;this.sq=Math.max(-.42,Math.min(.42,this.sq)),this.big+=(this.bigTo-this.big)*Math.min(1,t*7),this.dizzy=Math.max(0,this.dizzy-t);let y=Math.sin(c*2.1),v=Math.sin(c*2.1)*.014,_=(Math.sin(c*1.05)*.055+(h?Math.sin(e*24)*.08:0)+(this.dizzy?Math.sin(e*7)*.16:0))*p*g,T=Math.pow(Math.max(0,Math.sin(c*.41)),60)*Math.abs(Math.sin(c*9))*.12*l*p*g,E=this.look?Yo.clamp(Xr(Math.atan2(this.look[0]-this.x,this.look[1]-this.z)-this.yaw),-1.2,1.2):Math.sin(c*.37)*Math.sin(c*.23+2)*.9;this.hy+=(E*p-this.hy)*Math.min(1,t*5)*l,this.doze=(this.doze||0)+((this.nap?1:0)-(this.doze||0))*Math.min(1,t*3);let P=Math.sin(c*.53+1)*.06*p*g-m*.9+f.hx*d+this.doze*(.42+.07*Math.sin(e*1.6)),A=Math.sin(c*.31+2)*.16*p*g,M=this.doze>.5||!l||c*.37%1<.045||(c*.23+.4)%1<.03?.08:1+(f.eye-1)*d,b=h||this.scared?1.22:1,R=d>.5&&f.smile&&!h,L=this.big,F=this.sq+f.sq*d,V=1+F*.8-v,O=1-F*.55+v,H=this.yaw+(Xr(this.face-this.yaw)+f.yaw)*d,K=f.x*d;{let U=this.p;if(U.g.position.set(this.x+Math.cos(H)*K,this.y+T+f.y*d+Math.sin(Math.PI*this.leap/.3)*.16,this.z-Math.sin(H)*K),U.g.rotation.y=H,U.g.scale.setScalar(L),U.tilt.rotation.set(m*1.42+this.spin+f.pitch*d,0,_+f.roll*d+this.lie*Math.min(1,r/5)*Math.sin(e*9+this.seed)*.07),U.tilt.position.set(0,m*(.37+x2+Math.max(0,O-1)*.5),-m*.55),U.tilt.scale.set(O,V,O),U.head.rotation.set(P,this.hy*g+f.hy*d,A-_*.9+f.hz*d),U.eye.visible=!R,U.happy.visible=R,U.eye.scale.set(b,M*b,1),U.all[1].rotation.x=m*1.25,U.all[2].scale.z=1.12-m*.45,f.flip||this.roll){let ce=f.flip*d+(this.roll||0),Pe=U.tilt.rotation.x;U.tilt.rotation.x+=ce,U.tilt.position.y+=.62*(Math.cos(Pe)-Math.cos(Pe+ce)),U.tilt.position.z+=.62*(Math.sin(Pe)-Math.sin(Pe+ce))}f.z&&(U.g.position.x+=Math.sin(this.face)*f.z*d*(this.mood===5?0:1)+(this.mood===5?Math.cos(this.face)*f.z*d:0),U.g.position.z+=Math.cos(this.face)*f.z*d*(this.mood===5?0:1)-(this.mood===5?Math.sin(this.face)*f.z*d:0)),U.all[1].rotation.y=(f.feet||0)*d;let q=(.3+.1*Math.max(0,y)*p+this.lie*(.55+.12*Math.sin(e*9+this.seed))+(h?1.2+.8*Math.sin(e*34):0)+(this.floating?.5:0))*g,re=this.floating&&Math.sin(c*.5)>.3?(1.4+.4*Math.sin(e*11))*g:0;U.fl[0].rotation.z=-q-f.fl*d,U.fl[1].rotation.z=q+re+f.fr*d,U.fl[0].rotation.x=U.fl[1].rotation.x=this.lie*.35,U.ring.visible=this.ringOn||this.floating,U.prop&&(U.prop.rotation.y=e*(6+r*5)),U.stars.visible=this.dizzy>0,this.dizzy&&U.stars.children.forEach((ce,Pe)=>{let et=e*5+Pe*1.571;ce.position.set(Math.cos(et)*.24,.03*Math.sin(e*8+Pe),Math.sin(et)*.24),ce.rotation.y=e*4+Pe})}}bits(){if(this.dk<.5||this.hidden)return-1;let e=cp-this.moodT,t=this.mood;return this.moodT?t<2?t:t===2?e>1.6&&e<2.6?2:-1:t===3?e>2.25?0:-1:t===4?e>.3&&e<3?2:-1:e>2.8?0:-1:this.cheer?0:-1}show(e){this.hidden=!e,this.p.g.visible=e}dispose(){yn(this.p.g)}};var Uu=1.15,Px=new $e({vertexColors:!0,roughness:.62}),xp=_i("fur_n");xp.repeat.set(1,1);var pp=(n,e,t)=>(n.onBeforeCompile=i=>{i.fragmentShader=i.fragmentShader.replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
 float rm = 1. - saturate(dot(normalize(vViewPosition), normal)); totalEmissiveRadiance += vec3(${t}) * rm * rm * rm * ${e};`)},n.customProgramCacheKey=()=>"rim"+e+t,n),OC=[pp(new $e({vertexColors:!0,roughness:.82,normalMap:xp,normalScale:new J(.6,.6),side:zt}),".30",".85,.93,1."),pp(new wl({vertexColors:!0,roughness:.24,clearcoat:.6,clearcoatRoughness:.12,side:zt}),".22",".6,.85,1."),pp(new $e({vertexColors:!0,roughness:.72,normalMap:xp,normalScale:new J(.45,.45),side:zt}),".16",".9,.85,.8")];var zn=()=>Math.random()-.5;var Ds=n=>new me(n),vp=Ds("#d0121b"),v2=Ds("#8f0710"),wx=Ds("#f7f1df"),M2=[Ds("#1a1e26"),Ds("#ffffff"),Ds("#c9d2da")],GC=Ds("#eef2f5"),Mp=(n,e)=>{let t=n.attributes.position,i=new Float32Array(t.count*3),s=new me;for(let r=0;r<t.count;r++)typeof e=="function"?e(s,t.getX(r),t.getY(r),t.getZ(r)):s.copy(e),s.toArray(i,r*3);return n.setAttribute("color",new Ut(i,3)),n},yp=(n,e,t,i,s,r=s,o=s,a=0,l=0)=>Mp(new lt(1,22,16).scale(s,r,o).rotateX(a).rotateZ(l).translate(e,t,i),n);var b2=(n,e=Px)=>{let t=new Ne(mt(n),e);return t.castShadow=!0,t};var w2=()=>mt([Mp(new ut(.035,.035,.3,8),wx),...[-1,1].flatMap(n=>[-1,1].map(e=>yp(wx,e*.035,n*.16,0,.05)))]),S2=()=>b2([-1,1].flatMap(n=>[yp(Ds("#f0a088"),n*.17,.04,.06,.14,.04,.19),Mp(new ut(.06,.07,.12,10).translate(n*.17,.1,0),Ds("#f0a088")),yp(vp,n*.17,.165,0,.062,.02,.062)])),bp=(n,e)=>{let t=document.createElement("canvas");t.width=t.height=n;let i=t.getContext("2d");i.translate(n/2,n/2),e(i,n/2);let s=new Fn(t);return s.colorSpace=Zt,s.anisotropy=4,s},T2=null,E2=()=>T2||=[0,1].map(n=>new It({transparent:!0,depthWrite:!1,map:bp(256,e=>{let t=11+n*37,i=()=>(t=t*16807%2147483647)/2147483647,s=(r,o)=>{e.fillStyle=r,e.beginPath();for(let a=0;a<=90;a++){let l=a/90*6.2832,c=58+12*Math.sin(l*3+n)+20*Math.max(0,Math.sin(l*(9+n*2)))**3+11*Math.sin(l*5+2)+o;e.lineTo(Math.cos(l)*c,Math.sin(l)*c)}e.fill(),t=91+n;for(let a=0;a<22;a++){let l=i()*6.28,c=82+i()*36,h=2+i()*7;e.beginPath(),e.ellipse(Math.cos(l)*c,Math.sin(l)*c,h*1.6+o,h+o,l,0,7),e.fill()}};s("#6f040b",4),s("#c9101a",0),e.fillStyle="rgba(255,255,255,.3)",e.beginPath(),e.ellipse(-20,-26,19,7,-.6,0,7),e.fill()})})),Ix=new hn(1,1).rotateX(-Math.PI/2),Zl=[],Nu=[],_p=[],Sx;function mp(n,e,t){if(Math.hypot(n,e)+t*.3>Iu(n,e))return;let i=new Ne(Ix,E2()[Math.random()*2|0]);i.position.set(n,.006+Zl.length%8*6e-4,e),i.rotation.y=Math.random()*6.28,i.t=0,i.s=t,i.scale.setScalar(.01),i.renderOrder=1,Qe.add(i),Zl.push(i),Zl.length>14&&Qe.remove(Zl.shift())}var A2={},C2=n=>A2[n]||=new js({transparent:!0,depthTest:!1,depthWrite:!1,toneMapped:!1,fog:!1,map:bp(512,e=>{let t=(s,r,o)=>{e.fillStyle=o,e.beginPath();for(let a=0;a<28;a++){let l=a/28*6.2832-.1,c=a%2?r:s*(.88+.12*Math.sin(a*5.3));e.lineTo(Math.cos(l)*c,Math.sin(l)*c*.74)}e.closePath(),e.fill()};t(252,176,"#14060a"),t(238,164,"#e0141f"),t(204,142,"#ffd62e"),e.rotate(-.1);let i=128;e.font=`400 ${i}px Bagel, Impact, sans-serif`,i=Math.min(128,128*300/e.measureText(n).width),e.font=`400 ${i}px Bagel, Impact, sans-serif`,e.textAlign="center",e.textBaseline="middle",e.lineJoin="round",e.lineWidth=24,e.strokeStyle="#14060a",e.strokeText(n,0,6),e.fillStyle="#fff",e.fillText(n,0,6)})});function Yl(n,e,t,i,s=2.9){Nu.splice(0).forEach(o=>Qe.remove(o));let r=new Do(C2(n));r.position.set(e*.82,t,i*.9),r.renderOrder=10,r.t=0,r.size=s,r.scale.setScalar(.01),Qe.add(r),Nu.push(r)}function jn(n,e,t,i=40,s=1){for(;i--;){let r=Math.random()*6.28,o=(1+Math.random()*3.4)*s;st(n,e,t,Math.cos(r)*o,1.5+Math.random()*4.5*s,Math.sin(r)*o,.09+Math.random()*.2,.75+Math.random()*.4,i%3?vp:v2,10)}}var Yr=(n,e,t,i=14)=>{for(;i--;)st(n+zn()*.7,e+zn()*.5,t+zn()*.7,zn()*5,1+Math.random()*3,zn()*5,.15,1.5,M2[i%3],2.3)};function sr(n,e,t,i,s=1){for(Sx||=w2();i--;){let r=new Ne(Sx,Px),o=Math.random()*6.28;r.castShadow=!0,r.position.set(n,e,t),r.v=[Math.cos(o)*(1+Math.random()*2)*s,3+Math.random()*3*s,Math.sin(o)*(1+Math.random()*2)*s],r.r=[zn()*20,zn()*20],r.t=0,Qe.add(r),_p.push(r)}}var Tx,Ex=()=>{Tx||=new It({transparent:!0,depthWrite:!1,opacity:.55,map:bp(64,e=>{let t=e.createRadialGradient(0,0,3,0,0,31);t.addColorStop(0,"rgba(3,10,18,1)"),t.addColorStop(1,"rgba(3,10,18,0)"),e.fillStyle=t,e.fillRect(-32,-32,64,64)})});let n=new Ne(Ix,Tx);return n.renderOrder=2,n.position.y=.02,Qe.add(n),n};var Ax=[];var R2=new z,VC=new z,ci=n=>n*n*(3-2*n),gn=(n,e=0,t=1)=>Math.min(t,Math.max(e,n)),Ye=(n,e,t,i,s)=>{n.rotation[e]+=(t-n.rotation[e])*(1-Math.exp(-i*s))},zx=n=>((n+Math.PI)%6.28318+6.28318)%6.28318-Math.PI,Cx=(n,e,t,i,s)=>{n.rotation.y+=zx(Math.atan2(e-n.position.x,t-n.position.z)-n.rotation.y)*(1-Math.exp(-i*s))};var P2=n=>{n.big=n.bigTo=1,n.spin=0,n.y=0,n.scared=0,n.p.g.mirror=!0};function Rx(n){Qe.remove(n.o),n.extra.forEach(e=>Qe.remove(e)),n.sh&&Qe.remove(n.sh),n.res==="eaten"&&(n.k.show(!1),P2(n.k))}var pa=(n,e,t)=>Math.random()<e*t,Wi=(n,e,t)=>!n[e]&&t&&(n[e]=!0),Du=(n,e,t,i)=>Qe.worldToLocal(n.localToWorld(R2.set(e,t,i)));function gp(n,e,t,i){let{fuL:s,fuR:r,flL:o,flR:a,fpL:l,fpR:c,huL:h,huR:u,hlL:f,hlR:d,hpL:g,hpR:x,hips:m,neck:p,head:y}=n.k,v=Math.sin,_=26,T=(P,A,M,b)=>{Ye(P,"x",t*(-.12+.78*v(b)),_,i),Ye(A,"x",t*.95*Math.max(0,v(b+1.9))**1.4,_,i),Ye(M,"x",t*.5*v(b+2.3),_,i)},E=(P,A,M,b)=>{Ye(P,"x",t*(.02+.8*v(b)),_,i),Ye(A,"x",t*.8*Math.max(0,v(b+2)),_,i),Ye(M,"x",t*-.55*Math.max(0,v(b+1.7)),_,i)};T(s,o,l,e),T(r,a,c,e-.65),E(h,f,g,e+2.75),E(u,d,x,e+2.35),Ye(m,"x",t*.2*v(e+2.5),_,i),Ye(p,"x",t*(-.05+.16*v(e+2.2)),_,i),Ye(y,"x",t*-.13*v(e+2.2),_,i),n.b.position.y=t*(.09+.13*v(e-1.1)),n.b.rotation.x=t*.1*v(e+.35)}var I2=[(n,e,t,i,s)=>{let{o:r,k:o}=n,a=r.k,l=n.res==="eaten",c=r.position.x,h=r.position.z;if(t<0){let d=gn(e/Uu),g=n.x-n.x0,x=n.z-n.z0,m=Math.hypot(g,x)||1,p=Math.max(.1,m-1.72),y=d*d*(1.7-.7*d),v=gn((d-.74)/.26),_=gn(d/.3);n.in||(n.in=1,r.rotation.y=Math.atan2(g,x)),r.position.set(n.x0+g/m*p*y,-1.7*(1-ci(_))+.42*Math.sin(v*Math.PI),n.z0+x/m*p*y),Cx(r,n.x,n.z,10,s),n.ph+=Math.hypot(r.position.x-c,r.position.z-h)*2.7+s*4;let T=Math.sin(_*Math.PI);if(gp(r,n.ph,1-v*.9,s),r.b.rotation.x-=.55*T+.22*Math.sin(v*Math.PI),v>0){for(let E of["fuL","fuR"])Ye(a[E],"x",-1.05,22,s);for(let E of["huL","huR"])Ye(a[E],"x",.7,22,s)}Ye(a.jaw,"x",.12+.62*ci(v),24,s),Ye(a.head,"x",-.25*v,20,s),pa(n,s,26)&&_===1&&st(r.position.x+zn(),.06,r.position.z+zn(),zn()*2,1+Math.random(),zn()*2,.13,.5);return}let u=l?2.55:.95;if(t<u){if(gp(r,n.ph,0,s),r.position.y+=(0-r.position.y)*(1-Math.exp(-s*16)),l){let d=ci(gn(t/.12))*(1-ci(gn((t-.85)/.15))),g=ci(gn((t-.92)/.2))*(1-ci(gn((t-1.34)/.22))),x=Math.sin(t*19)*d,m=t>1.4&&t<2?Math.max(0,Math.sin(t*21))*.26:0,p=ci(gn((t-2.02)/.12))*(1-ci(gn((t-2.3)/.15)));if(Ye(a.neck,"y",x*.42,40,s),Ye(a.head,"y",x*.5,40,s),Ye(a.head,"z",x*.25,40,s),Ye(a.hips,"y",-x*.14,30,s),Ye(a.neck,"x",.3*(1-g)*gn(1.5-t)-.62*g-.12*p,16,s),Ye(a.head,"x",.12-.75*g-.3*p,16,s),Ye(a.jaw,"x",t<.92?.34:.3*(1-gn((t-1.3)/.06))+.35*g*(t<1.3)+m+.55*p,30,s),t<1.36){r.updateMatrixWorld(!0);let y=ci(gn((t-1.1)/.24)),v=Du(a.head,0,-.06+.16*g,.47-.3*y);o.big=o.bigTo=1-.72*y,o.x=v.x,o.y=v.y-.62*o.big,o.z=v.z,o.yaw=r.rotation.y+1.57+a.neck.rotation.y+a.head.rotation.y,o.spin=1.35*(1-g)+.4*x,o.scared=1,o.pose(i,s),pa(n,s,26*d)&&(jn(v.x,v.y,v.z,3,.8),Math.random()<.3&&mp(v.x+zn()*2.4,v.z+zn()*2.4,.25+Math.random()*.45)),pa(n,s,12*d)&&Yr(v.x,v.y,v.z,2)}if(Wi(n,"gone",t>=1.36)){let y=Du(a.head,0,-.05,.4);o.show(!1),Yl("CRUNCH!",y.x,3.4,y.z,2.4),n.snd.chomp(),jn(y.x,y.y,y.z,22,.7),Yr(y.x,y.y,y.z,10),sr(y.x,y.y,y.z,6,.7)}if(Wi(n,"bp",t>2.05)){let y=Du(a.head,0,0,.5);Yl("BURP!",y.x,3.2,y.z,2.1),n.snd.burp()}}else{let d=Math.sin(t*24)*(1-t/u);Ye(a.head,"y",d*.5,30,s),Ye(a.neck,"x",-.25,10,s),Ye(a.jaw,"x",.15,12,s)}n.v=0;return}n.v=Math.min(8.5,n.v+s*13);for(let d of["neck","head","hips"])Ye(a[d],"y",0,10,s),Ye(a[d],"z",0,10,s);Ye(a.jaw,"x",.06,10,s),Cx(r,n.x0*1.6,n.z0*1.6,5.5,s);let f=Math.max(0,Math.cos(zx(Math.atan2(n.x0*1.6-r.position.x,n.z0*1.6-r.position.z)-r.rotation.y)));return r.position.x+=Math.sin(r.rotation.y)*n.v*(.25+.75*f)*s,r.position.z+=Math.cos(r.rotation.y)*n.v*(.25+.75*f)*s,n.ph+=n.v*s*2.7,gp(r,n.ph,Math.min(1,n.v/4),s),Math.hypot(r.position.x,r.position.z)>Iu(r.position.x,r.position.z)+.5&&(n.vy=(n.vy??2.2)-14*s,r.position.y+=n.vy*s,r.b.rotation.x+=.5,Wi(n,"wet",r.position.y<-.9)&&Mi(r.position.x,r.position.z),r.position.y<-2.6)?!0:t>6},(n,e,t,i,s)=>{let{o:r,k:o}=n,a=r.k;if(n.hs||(n.hs=lx(1.3,1),Qe.add(n.hs),n.extra.push(n.hs),n.sh=Ex()),t<0){let f=gn(e/Uu),d=e*4.2,g=2.1*(1-ci(f));if(n.sh.position.x=n.x+Math.cos(d)*g,n.sh.position.z=n.z+Math.sin(d)*g,n.sh.scale.set(1+1.6*f,1,2.4+.9*f),n.sh.rotation.y=-d,r.position.set(n.x,-14,n.z),f>.55&&(ze.shake=Math.max(ze.shake,.12*(f-.55)),pa(n,s,30))){let x=Math.random()*6.28;st(n.x+Math.cos(x)*1.1,.05,n.z+Math.sin(x)*1.1,Math.cos(x),1.6,Math.sin(x),.11,.5)}return}Wi(n,"up",!0)&&(n.sh.visible=!1,r.rotation.y=Math.PI/2-ze.az+.6,r.b.rotation.x=-Math.PI/2,a.jaw.rotation.x=.75,a.head.rotation.x=-.32);let l=1.2-20*(t-.5)**2,c=-40*(t-.5),h=gn((t-.2)/.09),u=t>.42&&t<.8?Math.max(0,Math.sin(t*26))*.2:0;if(r.position.set(n.x,l,n.z),r.rotation.y+=s*1.5,r.b.rotation.z=.16*Math.sin(t*3),Ye(a.jaw,"x",.78*(1-ci(h))+u,34,s),Ye(a.head,"x",-.34*(1-ci(h))-u*.4,34,s),Ye(a.tail,"x",gn(c*.025,-.4,.4),9,s),Ye(a.fluke,"x",gn(c*.04,-.6,.6)+.25*Math.sin(t*13),9,s),Ye(a.pecL,"z",.5-c*.02,8,s),Ye(a.pecR,"z",-.5+c*.02,8,s),Wi(n,"burst",t>.06)){n.hs.position.set(n.x,0,n.z),Mi(n.x,n.z);for(let f=0;f<80;f++){let d=Math.random()*6.28,g=1.2+Math.random()*3;st(n.x+Math.cos(d)*1.15,.1,n.z+Math.sin(d)*1.15,Math.cos(d)*g,3+Math.random()*6,Math.sin(d)*g,.2,1.1)}}if(n.res==="eaten"){if(t<.27){r.updateMatrixWorld(!0);let f=Du(a.head,0,-.1,.75);o.y=Math.max(0,f.y-.25),o.big=o.bigTo=1-.25*gn(t/.27),o.spin=t*3,o.scared=1,o.pose(i,s)}if(Wi(n,"gone",t>=.27)){o.show(!1);let f=l+2.2;jn(n.x,f,n.z,30,.8),Yr(n.x,f,n.z,14)}if(t>.3&&t<.8&&pa(n,s,22)&&jn(n.x,l+2.1,n.z,3,.7),Wi(n,"cr",t>.55)){Yl("CRUNCH!",n.x,4.2,n.z,2.3),n.snd.chomp();for(let f=0;f<4;f++){let d=Math.random()*6.28;mp(n.x+Math.cos(d)*1.9,n.z+Math.sin(d)*1.9,.4+Math.random()*.6)}}Wi(n,"bp",t>1.9)&&(Yl("BURP!",n.x,2.3,n.z,2.1),n.snd.burp(),sr(n.x,.1,n.z,8,.9),Yr(n.x,.5,n.z,6))}return Wi(n,"back",t>1)&&Mi(n.x,n.z),l<-7&&(r.visible=!1),n.hs.set(t>.06?Math.min(1,.55+(t-.06)*5)*(1-ci(gn((t-2.5)/.9))):0,t-.06,i),t>3.45},(n,e,t,i,s)=>{let{o:r,k:o}=n,a=r.k;n.sh||=Ex(),r.scale.setScalar(1.12),n.az===void 0&&(n.az=Math.atan2(n.x0,n.z0)+1.1,n.wp=0);let l=-Math.sin(n.az),c=-Math.cos(n.az),h=(x,m,p)=>{Ye(a.wiL,"z",x,p,s),Ye(a.wiR,"z",-x,p,s),Ye(a.woL,"z",m,p,s),Ye(a.woR,"z",-m,p,s)},u=(x,m)=>{Ye(a.wiL,"y",x,m,s),Ye(a.wiR,"y",-x,m,s),Ye(a.woL,"y",x*1.4,m,s),Ye(a.woR,"y",-x*1.4,m,s)},f=2.12;if(t<0){let x=gn(e/Uu),m=1-x,p=2*x*m,y=m*m;r.position.set(n.x-l*(10*y+2.6*p),f*x*x+9.5*y+2.7*p,n.z-c*(10*y+2.6*p)),r.rotation.y=Math.atan2(l,c);let v=ci(gn((x-.72)/.28));Ye(r.b,"x",.62*(1-x)-.55*v,14,s),Ye(r.b,"z",.35*Math.sin(x*3)*m,10,s),h(-.12*(1-v)+.75*v,.1+.25*v,13),u(.55*(1-v),10);for(let _ of["legL","legR"])Ye(a[_],"x",v?-.75*v:.9,16,s);Ye(a.head,"x",-.35*m+.3*v,10,s),Ye(a.jaw,"x",.35*v,14,s),Ye(a.tail,"x",-.45*v,12,s),n.sh.position.x=r.position.x,n.sh.position.z=r.position.z,n.sh.scale.set(4.2-1.2*x,1,2),n.sh.rotation.y=n.az;return}n.wp+=s*(t<1.6?19:15);let d=4.5*t+1.5*t*t,g=Math.sin(n.wp);r.position.set(n.x+l*d,f+1.5*t+1.6*t*t-.13*g*gn(t*4),n.z+c*d),t<.1&&(r.position.y-=.1*Math.sin(t*31)),h(.18+.72*g,.5*Math.sin(n.wp-1.05),34),u(.1-.18*Math.cos(n.wp),20),Ye(r.b,"x",-.38+.06*g,7,s),Ye(r.b,"z",0,6,s),Ye(a.tail,"x",.12+.1*g,10,s),Ye(a.head,"x",.25,8,s),Ye(a.jaw,"x",t<.3||t>1.05&&t<1.4?.4:.05,14,s);for(let x of["legL","legR"])Ye(a[x],"x",n.res==="eaten"&&t<1.25?.1:1,12,s);if(n.sh.position.x=r.position.x,n.sh.position.z=r.position.z,n.sh.scale.set(Math.max(.01,3-t),1,Math.max(.01,1.7-t*.5)),n.res==="eaten"){if(Wi(n,"ftt",!0)){let x=S2();x.position.set(n.x,0,n.z),x.rotation.y=o.yaw,Qe.add(x),n.extra.push(x),n.y0=o.yaw}t<1.2?(o.x=r.position.x,o.y=r.position.y-2.1,o.z=r.position.z,o.yaw=n.y0+.5*Math.sin(t*9),o.spin=-.28*gn(t*3)+.2*Math.sin(t*11),o.scared=1,o.pose(i,s),pa(n,s,30)&&(st(o.x+zn()*.2,o.y+.1,o.z+zn()*.2,zn()*.5,0,zn()*.5,.13,.8,vp,11),Math.random()<.16&&mp(o.x+zn()*.4,o.z+zn()*.4,.22+Math.random()*.35))):Wi(n,"gone",!0)&&(o.show(!1),Yl("RIP!",o.x,o.y+1.6,o.z,2.4),jn(o.x,o.y+.6,o.z,34,.7),Yr(o.x,o.y+.7,o.z,20),sr(o.x,o.y+.6,o.z,5,.7),n.snd.chomp())}return t>2.6}];function Lx(n,e){Ax=Ax.filter(t=>(t.t+=e,t.hit===null&&(t.k.dead||(t.x=t.k.x,t.z=t.k.z),t.t>Uu+1.4)||I2[t.kind](t,t.t,t.hit===null?-1:t.t-t.hit,n,e)?(Rx(t),!1):!0)),Zl.forEach(t=>{t.t>1||(t.t+=e*6,t.scale.setScalar(t.s*Math.min(1,t.t)*(1+.15*Math.sin(Math.min(1,t.t)*Math.PI))))}),Nu=Nu.filter(t=>{if(t.t+=e,t.t>1.05)return Qe.remove(t),!1;let i=Math.min(1,t.t*9);return t.scale.setScalar(Math.max(.01,t.size*(i+.45*Math.sin(i*Math.PI))*Math.min(1,(1.05-t.t)*7))),t.position.y+=e*.35,!0}),_p=_p.filter(t=>{if(t.t+=e,t.t>2.6)return Qe.remove(t),!1;if(t.v){let[i,,s]=t.v;t.v[1]-=13*e,t.position.x+=i*e,t.position.y+=t.v[1]*e,t.position.z+=s*e,t.rotation.x+=t.r[0]*e,t.rotation.z+=t.r[1]*e,t.position.y<.06&&Math.hypot(t.position.x,t.position.z)<Iu(t.position.x,t.position.z)&&(t.position.y=.06,t.v[1]<-2.5?t.v=[i*.5,-t.v[1]*.35,s*.5]:(t.v=null,t.rotation.x=Math.PI/2))}return t.scale.setScalar(Math.min(1,(2.6-t.t)*4)),!0})}var Ci=.016666666666666666,xa=15,Gu=.375,Bu=.43,wp=.7,Le={speed:5.7,accel:15,dash:11.5,dashT:.36,dashCool:1.5,ammo:3,reload:1.05,bankReload:.3,throwCool:.22,stun:.45,thaw:1.6,selfThaw:9,mash:.04,sink:45,R:11,small:[9.4,7.9,6.5],respawn:3,back:4.5,target:15,charge:.55,win:[.5,.7],hold:.72,quick:{v:11.5,r:6,chill:13},full:{v:19,r:12,chill:24},perfect:{v:23,r:13,chill:38},perfectDodge:.24,hp:140,catchT:.34,catchCool:1,hot:4,fish:10,fishHold:12},kn={shotgun:{name:"Shotgun",n:5,cool:.62,kick:5,want:3.6},minigun:{name:"Minigun",n:70,cool:.055,auto:1,kick:.55,want:6},bazooka:{name:"Bazooka",n:3,cool:.85,kick:7,want:7},flame:{name:"Flamethrower",n:4.2,auto:1,fuel:1,want:2.6},saw:{name:"Chainsaw",n:7,auto:1,fuel:1,melee:1.7,want:.4},katana:{name:"Katana",n:7,cool:.36,melee:1.95,want:.8},grenade:{name:"Grenades",n:4,cool:.5,lob:1,want:6}},Xi=(n,e)=>n.pows.find(t=>t.k===e),Ap=(n,e)=>{n.pows=n.pows.filter(t=>t.k!==e)},Ns={giant:{name:"Giant snowball",n:3},triple:{name:"Triple shot",t:9},rapid:{name:"Rapid fire",t:5},shield:{name:"Snow shield",t:14},speed:{name:"Speed boost",t:8}},Fu=n=>n.flatMap(([e,t,...i])=>[[e,t,...i],[-e,-t,...i]]),Pi={bay:{name:"Glacier Bay",walls:[[-3,7.1,.28,3,3],[3,7.1,-.28,3,3],[0,4.1,0,3,3],[-5.2,4,.75,3,3],[5.6,2.2,-.5,3,2],[-2.7,1.2,1.2,2,2]],banks:[[0,0,1.25],...Fu([[-7.7,3.6,1],[-6.6,7.2,.85]])]},rink:{name:"Hockey Night",boards:!0,zamboni:!0,walls:[[0,6.6,0,4,2],[-5.3,5.2,.55,3,3],[5.3,5.2,-.55,3,3],[-2.6,2.1,0,2,3],[7.4,1.6,1.57,2,2]],banks:Fu([[8.1,4.4,.9],[-3.4,8.7,.8]])},ship:{name:"Shipwreck",cannons:Fu([[-3.3,7.6]]),walls:[[-3.3,1,-.3,5,4,1],[2.6,5.1,.15,3,3],[-6.6,4.9,.7,3,3],[6.9,3.1,-1.1,2,2],[-1.1,4.3,.1,2,2]],banks:Fu([[5.6,7.1,.85],[-8.3,1.8,.9]])}},Nx={freeze:"Deep Freeze",dm:"Deathmatch",fish:"Fish Grab"},Fx={freeze:120,dm:240,fish:180},Ce=Math.hypot,Jl=(n,e,t)=>Math.min(t,Math.max(e,n)),Us=n=>((n+Math.PI)%6.28318531+6.28318531)%6.28318531-Math.PI;function kx(n={}){let e={mode:n.mode||"freeze",map:Pi[n.map]?n.map:"bay",host:n.host??!0,net:!!n.net,out:[],base:n.base||0,uv:!!n.uv,skill:n.skill??1,rnd:n.rnd||Math.random,humans:n.humans??[0],best:n.best||2,wins:[0,0],score:[0,0],round:0,events:[],P:[],id:0};for(let t=0;t<(n.players||6);t++)e.P.push({i:t,team:t%2,mine:!0,fish:0,bot:!e.humans.includes(t),kills:0,saves:0,deaths:0,combo:0,comboT:0,lastBy:-1});return Cp(e),e}function z2(n){let e=[],t=0;for(let[i,s,r,o,a,l]of Pi[n].walls)for(let c of[1,-1]){for(let h=0;h<o;h++){let u=(h-(o-1)/2)*.78;e.push({x:c*(i+u*Math.cos(r)),z:c*(s-u*Math.sin(r)),a:r,h:a,h0:a,w:t,i:h,solid:!!l})}t++}return e}function Cp(n){if(Object.assign(n,{t:0,clock:Fx[n.mode],wait:3.2,over:0,done:!1,R:Le.R,sunk:0,warn:0,cold:!1,C:z2(n.map),banks:Pi[n.map].banks,B:[],X:[],crateT:n.uv?0:3,fish:[],fishT:1.5,lead:-1,hold:0,cn:[0,0],zam:null,out:[]}),n.round++,n.mode!=="freeze"&&(n.score=[0,0]),n.P.forEach(e=>{e.fish=0,Bx(n,e)}),n.events.push({k:"round",n:n.round}),n.uv&&n.host)for(let e=0;e<2;e++)$x(n,e)}function Bx(n,e){let t=e.i>>1,i=e.team?-1:1,s=i*[0,-2.6,2.6][t],r=i*8.6,o=Math.min(1,(n.R-1)/Ce(s,r));s*=o,r*=o,Object.assign(e,{x:s,z:r,y:0,vx:0,vz:0,vy:0,yaw:i>0?Math.PI:0,chill:0,chg:0,hits:0,frozen:!1,thaw:0,hp:Le.hp,ammo:Le.ammo,rl:0,cool:0,dash:0,dashC:0,dx:0,dz:0,stun:0,kb:0,dead:!1,out:!1,deadT:0,stunSafe:0,gun:null,gunN:0,pows:[],catchT:0,hot:0,hotT:0,flat:0,cannon:-1,burn:0,burnBy:-1,safe:n.wait>0?0:1.6,firing:0,aim:null,bank:!1,fell:!1,brain:{t:0,mx:0,mz:0,side:n.rnd()<.5?1:-1,st:0}})}var hi=(n,e)=>{n.net&&n.out.push(e)},nn=(n,e)=>{n.events.push(e),hi(n,["e",e])},Vu=n=>n.base+ ++n.id,tt=n=>Math.round(n*100)/100,Hu=(n,e)=>{n.B.push(e),hi(n,["b",e.id,e.by,e.k,...[e.x,e.z,e.y,e.vx,e.vz,e.vy,e.g,e.r,e.chill||0].map(tt),e.perfect?1:0,e.lv||0])},tn=n=>!n.dead&&!n.out&&!n.fell,_n=n=>tn(n)&&!n.frozen,Ri=(n,e)=>n.team!==e.team;function $l(n,e,t,i=99){let s=null,r=i;for(let o of n.P){if(o===e||!t(o))continue;let a=Ce(o.x-e.x,o.z-e.z);a<r&&(r=a,s=o)}return s}function Ox(n,e,t=Le.full.v,i=1){let s=Ce(e.x-n.x,e.z-n.z),r=s/t*i;return[e.x+(e.frozen?0:e.vx*r)-n.x,e.z+(e.frozen?0:e.vz*r)-n.z]}function Gx(n,e,t,i,s=.14,r=.5,o=Le.full.v){let a=null,l=s,c=Math.atan2(t,i);for(let h of n.P){if(!Ri(e,h)||!tn(h)||h.frozen&&!e.gun)continue;let[u,f]=Ox(e,h,o,r);if(Ce(u,f)>13.5)continue;let g=Math.abs(Us(Math.atan2(u,f)-c));g<l&&(l=g,a=[u,f])}return a}function Vx(n,e){let t=$l(n,e,i=>Ri(e,i)&&(e.gun?tn(i):_n(i))&&Math.abs(Us(Math.atan2(i.x-e.x,i.z-e.z)-e.yaw))<1.3,9);return t?[t.x-e.x,t.z-e.z]:[Math.sin(e.yaw)*6,Math.cos(e.yaw)*6]}function Kl(n,e,t,i,s,r=.8){let o=i-e,a=s-t,l=Ce(o,a)||1,c=null,h=9e9;for(let u of n.C){if(u.h*Gu<r)continue;let f=((u.x-e)*o+(u.z-t)*a)/l;if(f<0||f>l)continue;Math.abs((u.x-e)*a-(u.z-t)*o)/l<.4&&f<h&&(h=f,c=u)}return c&&{c,d:h}}function Hx(n,e,t,i,s={}){let r=Jl(Ce(t,i),1.6,13),o=Math.atan2(t,i),a=s.v,l=r/a,c=s.k==="giant"?12:xa,h=1.25,u=(.6-h)/l+c*l/2;Hu(n,{id:Vu(n),by:e.i,team:e.team,k:s.k,x:e.x+Math.sin(o)*.5,z:e.z+Math.cos(o)*.5,y:h,vx:Math.sin(o)*a,vz:Math.cos(o)*a,vy:u,g:c,r:s.r,t:0,chill:60})}function Ql(n){let e=Le.win;if(n>=e[0]&&n<=e[1])return{...Le.perfect,c:1,perfect:!0};let t=Jl(n/Le.charge,0,1),i=s=>Le.quick[s]+(Le.full[s]-Le.quick[s])*t;return{v:i("v"),r:i("r"),chill:i("chill"),c:t}}function L2(n,e,t,i,s=1){let o=i.r/i.v,a=.98;Hu(n,{id:Vu(n),by:e.i,team:e.team,k:"snow",perfect:i.perfect,lv:i.lv||0,x:e.x+Math.sin(t)*.45,z:e.z+Math.cos(t)*.45,y:a,vx:Math.sin(t)*i.v,vz:Math.cos(t)*i.v,vy:(.5-a)/o+6*o/2,g:6,r:.2+i.c*.05,t:0,chill:i.chill*s})}function D2(n,e,t,i){if(!_n(e)||e.stun>0||e.cool>0||e.dash>0||n.wait>0)return!1;let s=Ce(t,i)||1,r=t/s,o=i/s;if(e.yaw=Math.atan2(r,o),e.safe=0,e.gun)return U2(n,e,t,i,r,o);let a=Xi(e,"rapid"),l=Xi(e,"giant"),c=Math.atan2(r,o);if(e.ammo<1&&!a)return e.cool=.25,n.events.push({k:"empty",i:e.i}),!1;let h=e.hot?{v:Le.perfect.v+e.hot*2.4,r:14,chill:Le.perfect.chill+e.hot*6,c:1,perfect:!0,lv:e.hot}:Ql(e.chg);if(e.chg=0,e.hot=0,e.cool=a?l?.34:.13:Le.throwCool,a||(e.ammo--,e.rl=0),e.cannon>=0&&n.cn[e.cannon]<=0){let d=e.cannon,[g,x]=Pi[n.map].cannons[d];return n.cn[d]=9,hi(n,["G",d]),Hu(n,{id:Vu(n),by:e.i,team:e.team,k:"cannon",x:g+r*1.1,z:x+o*1.1,y:1,vx:r*21,vz:o*21,vy:1.2,g:3,r:.4,t:0,chill:70}),nn(n,{k:"cannon",i:e.i,n:d,ux:tt(r),uz:tt(o)}),!0}let u=Xi(e,"triple")?[-.17,0,.17]:[0],f=a?(n.rnd()-.5)*.14:0;for(let d of u)if(l){let g=Math.sin(c+d+f),x=Math.cos(c+d+f);Hx(n,e,g*h.r*.8,x*h.r*.8,{k:"giant",r:.62,v:9+h.c*4})}else L2(n,e,c+d+f,a?{v:16,r:9,chill:9,c:0}:h,u.length>1?.75:1);return l&&--l.n<=0&&Ap(e,"giant"),nn(n,{k:"throw",i:e.i,big:!!l,perfect:!!h.perfect&&!a,c:tt(h.c),lv:h.lv||0}),!0}function U2(n,e,t,i,s,r){let o=e.gun,a=kn[o];if(e.cool=a.cool||0,e.gunN-=a.fuel?Ci:1,e.firing=.12,a.kick&&(e.vx-=s*a.kick,e.vz-=r*a.kick),o==="shotgun")for(let l=0;l<8;l++)Ux(n,e,Math.atan2(s,r)+(l-3.5)*.075+(n.rnd()-.5)*.05,7.5,13,2.2);else if(o==="minigun")Ux(n,e,Math.atan2(s,r)+(n.rnd()-.5)*.13,13,6,.35);else if(o==="bazooka")Hu(n,{id:Vu(n),by:e.i,team:e.team,k:"rocket",x:e.x+s*.9,z:e.z+r*.9,y:1,vx:s*9,vz:r*9,vy:0,g:0,r:.22,t:0});else if(o==="grenade")Hx(n,e,t,i,{k:"grenade",r:.16,v:11});else if(o==="flame")for(let l of n.P){if(l===e||!tn(l))continue;let c=l.x-e.x,h=l.z-e.z,u=Ce(c,h);if(!(u>4||Math.abs(Us(Math.atan2(c,h)-e.yaw))>.42+.3/Math.max(.5,u)||Kl(n,e.x,e.z,l.x,l.z,.9))){if(!Ri(e,l)){l.frozen&&Sp(n,l,Ci*1.6,e);continue}if(l.frozen){Sp(n,l,Ci*1.2,null);continue}l.mine&&(l.burn=Math.max(l.burn,1.6),l.burnBy=e.i),ga(n,l,Ci*42,e,"burn",s*.1,r*.1)}}else{let l=o==="saw",c=!1;l||(e.vx+=s*6,e.vz+=r*6);for(let h of n.P){if(!tn(h)||!Ri(e,h))continue;let u=h.x-e.x,f=h.z-e.z,d=Ce(u,f)||1;d>a.melee+(h.frozen?.3:0)||Math.abs(Us(Math.atan2(u,f)-e.yaw))>(l?.8:1.15)||(c=!0,ga(n,h,l?Ci*150:55,e,"slice",l?0:u/d*6,l?0:f/d*6),l&&(h.mine&&(h.vx*=.8,h.vz*=.8),e.vx+=u/d*.3,e.vz+=f/d*.3))}if(!l)for(let h of n.B)h.team!==e.team&&Ce(h.x-e.x,h.z-e.z)<2.3&&(h.team=e.team,h.by=e.i,h.vx*=-1.15,h.vz*=-1.15,hi(n,["v",h.id,e.i,tt(h.vx),tt(h.vz)]),nn(n,{k:"deflect",x:h.x,y:h.y,z:h.z}));for(let h of n.C)h.h&&Ce(h.x-e.x,h.z-e.z)<a.melee-.3&&Math.abs(Us(Math.atan2(h.x-e.x,h.z-e.z)-e.yaw))<.7&&(!l||n.rnd()<.14)&&ya(n,h,s,r);return nn(n,{k:"fire",i:e.i,w:o,any:c}),e.gunN<=0&&Dx(n,e),!0}return nn(n,{k:"fire",i:e.i,w:o}),e.gunN<=0&&Dx(n,e),!0}function Dx(n,e){nn(n,{k:"dry",i:e.i,w:e.gun}),e.gun=null,e.cool=Math.max(e.cool,.25)}function Ux(n,e,t,i,s,r){let o=Math.sin(t),a=Math.cos(t),l=e.x+o*.6,c=e.z+a*.6,h=i,u=null;for(let d of n.P){if(!tn(d)||!Ri(e,d))continue;let g=(d.x-l)*o+(d.z-c)*a;g<-.3||g>h||Math.abs((d.x-l)*a-(d.z-c)*o)<(d.frozen?.68:.47)&&(h=Math.max(0,g-.3),u=d)}let f=Kl(n,l,c,l+o*h,c+a*h,.8);f&&(h=f.d,u=null,n.rnd()<.3&&ya(n,f.c,o,a)),nn(n,{k:"shot",x:tt(l),z:tt(c),X:tt(l+o*h),Z:tt(c+a*h),hit:u?u.i:-1,wall:!!f}),u&&ga(n,u,s,e,"shot",o*r,a*r)}function ya(n,e,t=0,i=0,s=1){if(!e.solid&&(s=Math.min(s,e.h),!!s)){for(let r=0;r<s;r++)n.events.push({k:"brick",x:e.x,z:e.z,y:(e.h-.5-r)*Gu,ux:t,uz:i,a:e.a});e.h-=s}}function ma(n,e,t,i=0,s=0){n.vx+=e,n.vz+=t,i&&(n.vy=Math.max(n.vy,i),n.y=Math.max(n.y,.01)),n.kb=Math.max(n.kb,Math.min(.5,Ce(e,t)*.05+i*.05)),s&&!(n.stunSafe>0)&&(n.stun=s,n.stunSafe=s+1.6,n.dash=0,n.chg=0)}function Rp(n,e,t=1){if(e.safe>0)return!0;let i=Xi(e,"shield");return!i||e.frozen?!1:(i.n-=t,nn(n,{k:"shield",i:e.i,x:tt(e.x),z:tt(e.z)}),i.n<=0&&(Ap(e,"shield"),nn(n,{k:"unshield",i:e.i})),!0)}function Sp(n,e,t,i){if(!e.mine){let s=n.out.find(r=>r[0]==="w"&&r[1]===e.i);s?s[2]+=t:hi(n,["w",e.i,t,i?i.i:-1]);return}e.thaw+=t,i&&(e.thawBy=i.i)}function ga(n,e,t,i,s,r=0,o=0,a=0){if(!(!tn(e)||n.over)){if(!e.mine){let l=n.out.find(c=>c[0]==="h"&&c[1]===e.i&&c[3]===(i?i.i:-1)&&c[4]===s);l?(l[2]=tt(l[2]+t),l[5]=tt(l[5]+r),l[6]=tt(l[6]+o),l[7]=Math.max(l[7],a)):hi(n,["h",e.i,tt(t),i?i.i:-1,s,tt(r),tt(o),tt(a)]);return}if(!Rp(n,e,t/40)){if(e.frozen){e.ice=(e.ice??26)-t,e.ice<=0?Ou(n,e,i,"shatter",r,o):n.events.push({k:"chip",i:e.i});return}e.hp-=t,e.lastBy=i?i.i:-1,(r||o||a)&&(e.vx+=r,e.vz+=o,Ce(r,o)>2&&(e.kb=Math.max(e.kb,.25)),a&&ma(e,0,0,a,.5)),t>3?nn(n,{k:"hurt",i:e.i,n:Math.round(t),how:s,kx:tt(r),kz:tt(o)}):n.events.push({k:"hurt",i:e.i,n:t,how:s,kx:r,kz:o}),e.hp<=0&&Ou(n,e,i,s,r,o)}}}function Wx(n,e,t){return!e||e.team===t.team?0:(e.kills++,e.combo=e.comboT>0?e.combo+1:1,e.comboT=4.5,e.combo)}function Xx(n,e){n.mode==="dm"&&n.score[1-e.team]++}function Ou(n,e,t,i,s=0,r=0){if(e.dead||e.out||!e.mine)return;let o=n.mode==="freeze"&&n.clock<Le.sink,a=["K",e.i,t?t.i:-1,i,tt(s),tt(r),tt(e.x),tt(e.z),o?1:0];hi(n,a),qx(n,...a.slice(1))}function qx(n,e,t,i,s,r,o,a,l){let c=n.P[e],h=n.P[t]||null,u=c.frozen;if(c.dead)return;let f=u&&n.mode!=="freeze"&&i!=="shatter"?0:Wx(n,h,c);u&&c.paid||Xx(n,c),Object.assign(c,{dead:!0,deadT:n.mode==="freeze"?Le.back:Le.respawn,chg:0,frozen:!1,fell:!1,dash:0,burn:0,gun:null,pows:[],hot:0,catchT:0,flat:0,out:!!l}),c.deaths++,n.events.push({k:"kill",i:e,by:t,how:i,kx:s,kz:r,combo:f,was:u,x:o,z:a})}var Pp=n=>{n.hits=n.chill>=60?2:n.chill>=12?1:0};function N2(n,e,t,i){e.chill=Math.min(99,e.chill+t),e.warm=0,e.lastBy=i.i,Pp(e)}function Yx(n,e,t,i,s,r=0,o=0){if(!(!_n(e)||n.over)&&!Rp(n,e)){if(e.chill+=i,e.lastBy=t?t.i:-1,e.warm=0,e.burn=0,Pp(e),e.chill<100){nn(n,{k:"hit",i:e.i,by:t?t.i:-1,n:Math.round(i),c:Math.round(e.chill),perfect:!!s,ux:tt(r),uz:tt(o)});return}hi(n,["F",e.i,t?t.i:-1]),Zx(n,e.i,t?t.i:-1)}}function Zx(n,e,t){let i=n.P[e],s=n.P[t]||null;if(i.frozen||i.dead)return;Object.assign(i,{chill:100,hits:2,frozen:!0,thaw:0,ice:26,dash:0,stun:0,burn:0,chg:0,gun:null,pows:[],hot:0,catchT:0,flat:0,paid:n.mode!=="freeze"});let r=Wx(n,s,i);i.paid&&(Xx(n,i),i.deaths++),n.events.push({k:"freeze",i:e,by:t,combo:r})}function ku(n,e,t,i,s=2.7){n.events.push({k:"boom",x:e,z:t,R:s});for(let r of n.P){if(!tn(r)||!r.mine)continue;let o=r.team===i.team,a=r===i;if(o&&!a)continue;let l=r.x-e,c=r.z-t,h=Ce(l,c)||.01;if(h>s+.3)continue;let u=1.15-h/s*.7;l/=h,c/=h,ga(n,r,(a?28:88)*u,i,"blast",l*9*u,c*9*u,4.5*u)}for(let r of n.C){let o=Ce(r.x-e,r.z-t);r.h&&o<s&&ya(n,r,(r.x-e)/(o||1),(r.z-t)/(o||1),o<s*.6?9:2)}}function $x(n,e){let t=n.uv?Object.keys(kn):Object.keys(Ns),i=n.lastK,s;do s=t[n.rnd()*t.length|0];while(s===i);n.lastK=s,n.uv&&n.rnd()<.12&&(s="shield");for(let r=0;r<40;r++){let o=n.rnd()*6.283,a=n.rnd()**.6*(n.R-1.6),l=Math.round(Math.cos(o)*a*10)/10,c=e===void 0?Math.round(Math.sin(o)*a*10)/10:(e%2?1:-1)*(1.2+n.rnd()*2.6);if(!(n.C.some(h=>h.h&&Ce(h.x-l,h.z-c)<1)||n.X.some(h=>Ce(h.x-l,h.z-c)<2.4)||n.banks.some(([h,u,f])=>Ce(h-l,u-c)<f+.5)||Pi[n.map].cannons?.some(([h,u])=>Ce(h-l,u-c)<1.6)||Ce(l,c)>n.R-1.3)){n.X.push({k:s,x:l,z:c,t:0}),n.events.push({k:"crate",x:l,z:c});return}}}function Jx(n,e,t,i){if(!_n(e)||e.dashC>0||e.stun>0||e.flat>0||n.wait>0)return!1;let s=Ce(t,i);if(e.chg=0,s<=.15)return e.catchT=Le.catchT,e.dashC=Le.catchCool,nn(n,{k:"reach",i:e.i}),!0;e.dx=t/s,e.dz=i/s,e.dash=Le.dashT,e.dashC=Le.dashCool,e.yaw=Math.atan2(e.dx,e.dz),e.bowled=[];for(let r of n.B){if(r.team===e.team||r.k==="grenade")continue;let o=Ce(r.vx,r.vz)||1,a=e.x-r.x,l=e.z-r.z,c=(a*r.vx+l*r.vz)/o;if(c>-.2&&c/o<Le.perfectDodge&&Math.abs(a*r.vz-l*r.vx)/o<.85){e.dashC=.3,e.ammo=Math.min(Le.ammo,e.ammo+1),nn(n,{k:"dodge",i:e.i,x:tt(e.x),z:tt(e.z)});break}}return nn(n,{k:"dash",i:e.i}),!0}function F2(n,e){e.chg>.12&&(e.chg=0,e.cool=.12,nn(n,{k:"fake",i:e.i}),Kx(n,e))}function Kx(n,e){for(let t of n.P)t.bot&&t.mine&&Ri(e,t)&&_n(t)&&t.dashC<=0&&Ce(t.x-e.x,t.z-e.z)<9&&n.rnd()<.4&&Jx(n,t,0,0)}function Ip(n,e){if(e.frozen&&n.mode==="freeze"&&!n.over&&!n.cold){let t=n.t;if(t-(e.mashT||-9)<.09)return;e.mashT=t,e.thaw+=Le.mash,nn(n,{k:"wiggle",i:e.i})}}function Qx(n,e={}){let t=Ci;if(n.t+=t,n.wait>0){let i=Math.ceil(n.wait);n.wait-=t;let s=Math.ceil(n.wait);i!==s&&n.events.push({k:"count",n:Math.max(0,s)})}n.over>0?(n.over-=t,n.over<=0&&(n.done=!0,n.over=1e-9)):n.wait<=0&&(n.clock-=t,k2(n,t),O2(n,t),n.mode==="fish"&&G2(n,t),n.crateT-=t,n.crateT<=0&&(n.crateT=n.uv?5.5:6.5,n.host&&n.X.length<(n.uv?4:3)&&$x(n)));for(let i of n.P){for(let r of["cool","dashC","stun","kb","safe","firing","comboT","stunSafe","catchT","flat"])i[r]>0&&(i[r]-=t);if(!i.mine){H2(n,i,t);continue}if(i.hot&&(i.hotT-=t)<=0&&(i.hot=0),i.dead){i.deadT-=t,i.deadT<=0&&!i.out&&!n.over&&(Bx(n,i),i.brain.st=0,nn(n,{k:"spawn",i:i.i}));continue}if(i.out)continue;if(i.fell){if(i.vy-=xa*t,i.y+=i.vy*t,i.x+=i.vx*t,i.z+=i.vz*t,i.y<-.9){i.y=-.9;let r=n.P[i.lastBy];i.fell=!1,nn(n,{k:"splash",x:tt(i.x),z:tt(i.z)}),Ou(n,i,r&&r.team!==i.team?r:null,"sea")}continue}let s=e[i.i];if(i.bot&&n.wait<=0&&!n.over&&(s=K2(n,i,t)),s||={mx:0,mz:0},(n.wait>0||n.over)&&(s={mx:0,mz:0}),s.cancel&&F2(n,i),s.dash&&Jx(n,i,s.mx,s.mz),_n(i)&&!i.gun&&i.catchT<=0&&i.flat<=0&&!Xi(i,"rapid")&&i.ammo>=1&&i.stun<=0&&i.dash<=0&&i.cool<=0&&n.wait<=0&&!n.over)if(s.charge){i.chg||n.events.push({k:"charge",i:i.i});let r=i.chg;i.chg+=t,r<Le.win[0]&&i.chg>=Le.win[0]&&n.events.push({k:"ready",i:i.i})}else s.fire||(i.chg=0);else i.chg=0;s.fire&&D2(n,i,s.fire[0],s.fire[1]),i.aim=s.aim||null,W2(n,i,s,t)}X2(n),Y2(n,t);for(let i of n.P)Z2(n,i);n.host&&($2(n),J2(n))}function k2(n,e){if(n.mode!=="freeze")return;let t=n.clock,i=n.sunk;if(Pi[n.map].boards){t<Le.sink&&!n.cold&&(n.cold=!0,n.events.push({k:"cold"}));return}if(i>=3)return;let s=Le.sink-i*13;if(t<s+4&&!n.warn&&(n.warn=Le.small[i],n.events.push({k:"warn",R:n.warn})),t<s){n.R=Le.small[i],n.sunk++,n.warn=0;for(let r of n.C)r.h&&Ce(r.x,r.z)>n.R-.3&&(r.h=0,n.events.push({k:"sink",x:r.x,z:r.z}));n.X=n.X.filter(r=>Ce(r.x,r.z)<n.R-.5||(n.events.push({k:"lost",x:r.x,z:r.z}),!1)),n.events.push({k:"break",R:n.R});for(let r of n.P)r.mine&&tn(r)&&Ce(r.x,r.z)>n.R&&(r.kb=1,r.lastBy=-1)}}function B2(n){if(!Pi[n.map].zamboni||n.wait>0)return null;let e=Fx[n.mode]-n.clock-8,t=Math.floor(e/16),i=e-t*16,s=[0,4.3,-4.3][(t%3+3)%3],r=t%2?-1:1;if(t>=0&&i<6.4)return{x:r*(-14.4+28.8*i/6.4),z:s,dir:r,n:t};let o=t+1;return i>13.6&&o>=0?{soon:16-i,z:[0,4.3,-4.3][o%3],dir:o%2?-1:1,n:o}:null}function O2(n,e){for(let r of[0,1])n.cn[r]>0&&(n.cn[r]-=e);let t=Pi[n.map].cannons;if(t)for(let r of n.P)r.cannon=!r.gun&&_n(r)?t.findIndex(([o,a],l)=>n.cn[l]<=0&&Ce(o-r.x,a-r.z)<1.45):-1;let i=n.zam,s=n.zam=B2(n);if(s?.soon&&!i&&n.events.push({k:"horn",z:s.z,dir:s.dir}),!(!s||s.soon)){for(let r of n.C)r.h&&!r.solid&&Math.abs(r.x-s.x)<1.2&&Math.abs(r.z-s.z)<1&&ya(n,r,s.dir,0,9);n.B=n.B.filter(r=>!(Math.abs(r.x-s.x)<1.3&&Math.abs(r.z-s.z)<.8&&r.y<1.7&&(n.events.push({k:"puff",x:r.x,y:r.y,z:r.z}),!0)));for(let r of n.P){if(!r.mine||!tn(r)||r.y>1.2||Math.abs(r.x-s.x)>1.55||Math.abs(r.z-s.z)>1.15||r.zn===s.n||r.dash>0&&!r.frozen&&Math.sign(r.x-s.x)!==s.dir)continue;r.zn=s.n;let o=n.P[r.lastBy],a=o&&o.team!==r.team&&(r.kb>0||r.frozen||r.stun>0)?o:null;if(r.frozen||n.uv){Ou(n,r,a,"flat",s.dir*4,0);continue}r.flat=1.3,r.chg=0,r.dash=0,r.vx=r.vz=0,nn(n,{k:"flat",i:r.i,by:a?a.i:-1}),Yx(n,r,a,40)}}}function G2(n,e){if(!n.host){n.lead>=0&&(n.hold-=e);return}let t=(s,r)=>{let o=Ce(s,r),a=Math.min(1,(n.R-1)/(o||1));n.fish.push({id:++n.id,x:tt(s*a),z:tt(r*a),t:0})};for(let s of n.fish)s.t+=e;if((n.fishT-=e)<=0&&(n.fishT=2.6,n.fish.length+n.P.reduce((s,r)=>s+r.fish,0)<21))for(let s=0;s<12;s++){let r=n.rnd()*6.283,o=1.4+n.rnd()*3.4,a=Math.cos(r)*o,l=Math.sin(r)*o;if(!n.C.some(c=>c.h&&Ce(c.x-a,c.z-l)<.95)){t(a,l),n.events.push({k:"fishup",x:a,z:l});break}}for(let s of n.P){if(s.fish&&!_n(s)){for(let r=0;r<s.fish;r++){let o=r/s.fish*6.283+n.rnd(),a=.7+n.rnd()*1.1;t(s.x+Math.cos(o)*a,s.z+Math.sin(o)*a)}s.fish=0}if(_n(s)&&s.y<1)for(let r=n.fish.length;r--;){let o=n.fish[r];o.t>.45&&Ce(o.x-s.x,o.z-s.z)<.85&&(n.fish.splice(r,1),s.fish++,n.events.push({k:"fish",i:s.i}))}}V2(n);let i=[0,1].find(s=>n.score[s]>=Le.fish&&n.score[s]>n.score[1-s])??-1;i!==n.lead&&(n.lead=i,n.hold=Le.fishHold,i>=0&&n.events.push({k:"lead",t:i})),i>=0&&(n.hold-=e)}var V2=n=>{n.score=[0,1].map(e=>n.P.reduce((t,i)=>t+(i.team===e?i.fish:0),0))};function H2(n,e,t){if(e.dead){e.deadT-=t;return}if(e.dash>0&&(e.dash-=t),e.burn>0&&(e.burn-=t),e.chg>0&&(e.chg+=t),e.frozen&&(e.thaw+=0),e.age=(e.age||0)+t,e.tx===void 0)return;let i=e.age<.5?1:0;e.tx+=e.vx*t*i,e.tz+=e.vz*t*i,e.x+=e.vx*t*i,e.z+=e.vz*t*i;let s=e.tx-e.x,r=e.tz-e.z,o=Ce(s,r),a=o>3?1:1-Math.exp(-11*t);e.x+=s*a,e.z+=r*a,e.y+=(e.ty-e.y)*(1-Math.exp(-20*t)),e.yaw=Us(e.yaw+Us(e.tyaw-e.yaw)*(1-Math.exp(-16*t)))}function Tp(n,e,t,i,s,r){let o=n.P[e];o.frozen&&(o.frozen=!1,r?(o.dead=!0,o.deadT=.5):(Object.assign(o,{chill:30,hits:1,hp:Math.max(o.hp,60),safe:1.2,ammo:Le.ammo}),n.P[t]&&n.P[t].saves++),n.events.push({k:"burst",i:e,by:t,x:i,z:s,gone:!!r}))}function W2(n,e,t,i){if((e.y>0||e.vy>0)&&(e.vy-=xa*i,e.y+=e.vy*i,e.y<=0)){e.y=0;let r=e.vy;e.vy=0,n.events.push({k:"land",i:e.i,v:-r})}if(e.frozen){let r=Math.exp(-.75*i);e.vx*=r,e.vz*=r;let o=n.mode==="freeze"&&$l(n,e,a=>a.team===e.team&&_n(a),1.75);if(e.saver=o?o.i:-1,e.thaw+=i*(n.mode!=="freeze"?1/2.2:o?(n.cold?.45:1)/Le.thaw:n.cold?0:1/Le.selfThaw),e.thaw>=1){if(n.mode!=="freeze"){hi(n,["U",e.i,-1,tt(e.x),tt(e.z),1]),Tp(n,e.i,-1,e.x,e.z,1);return}let a=o||e.thawBy!==void 0&&n.P[e.thawBy],l=a?a.i:-1;e.thawBy=void 0,hi(n,["U",e.i,l,tt(e.x),tt(e.z),0]),Tp(n,e.i,l,e.x,e.z,0)}}else if(e.dash>0){e.dash-=i;let r=Le.dash*(e.dash>.1?1:.7);e.vx=e.dx*r,e.vz=e.dz*r}else{let r=Math.min(1,Ce(t.mx,t.mz)),o=Math.atan2(t.mx,t.mz),a=e.burn>0,l=Le.speed*(1-.2*e.chill/100)*(e.chg>0?Le.hold:1)*(Xi(e,"speed")?1.45:1)*(e.catchT>0?.12:1)*(1-Math.min(.3,e.fish*.035))*(a?1.2:1)*(e.gun==="saw"?1.28:e.gun==="minigun"&&e.firing>0?.45:1)*(e.stun>0||e.flat>0?0:1),c=e.kb>0?1.6:Le.accel,h=1-Math.exp(-c*i);if(e.vx+=(Math.sin(o)*r*l-e.vx)*h,e.vz+=(Math.cos(o)*r*l-e.vz)*h,r>.15&&e.stun<=0&&e.firing<=0){let u=e.aim?Math.atan2(...e.aim):e.cool>.05?e.yaw:o;e.yaw=Us(e.yaw+Us(u-e.yaw)*(1-Math.exp(-14*i)))}else e.aim&&(e.yaw=Math.atan2(...e.aim));if(e.burn>0&&(e.burn-=i,ga(n,e,i*16,n.P[e.burnBy],"burn"),e.dead))return}if(e.x+=e.vx*i,e.z+=e.vz*i,e.y>1.2)return;let s=e.frozen?wp:Bu;for(let r of n.C){if(!r.h||r.h*Gu<e.y)continue;let o=e.x-r.x,a=e.z-r.z;if(o*o+a*a>1.6)continue;let l=Math.cos(r.a),c=Math.sin(r.a),h=o*l-a*c,u=o*c+a*l,f=h-Jl(h,-.39,.39),d=u-Jl(u,-.25,.25),g=Ce(f,d),x=s-g;if(x<=0)continue;g<1e-5&&(f=0,d=u<0?-1:1,x=s+.25-Math.abs(u),g=1),f/=g,d/=g;let m=f*l+d*c,p=-f*c+d*l,y=-(e.vx*m+e.vz*p);if(y>7&&r.h&&(ya(n,r,e.vx/9,e.vz/9),n.events.push({k:"crash",i:e.i,x:r.x,z:r.z}),e.dash>0&&(e.dash=Math.min(e.dash,.12))),e.x+=m*x,e.z+=p*x,y>0){let v=e.frozen?1.45:1;e.vx+=m*y*v,e.vz+=p*y*v}}if(!e.frozen){e.bank=n.banks.some(([r,o,a])=>Ce(r-e.x,o-e.z)<a+.75&&Ce(r,o)<n.R),e.ammo<Le.ammo&&!e.gun&&(e.rl+=i,e.rl>=(e.bank?Le.bankReload:Le.reload)&&(e.rl=0,e.ammo++,n.events.push({k:"load",i:e.i}))),e.chill>0&&(e.warm=(e.warm||0)+i)>3.5&&(e.chill=Math.max(0,e.chill-i*9),Pp(e));for(let r of e.pows)r.t>0&&(r.t-=i)<=0&&(r.off=!0);e.pows.some(r=>r.off)&&(e.pows=e.pows.filter(r=>!r.off))}}function Ep(n,e,t,i,s,r){if(!e.mine){hi(n,["n",e.i,tt(t),tt(i),s.i,r]),r==="shove"&&n.events.push({k:r,i:e.i,by:s.i});return}if(r==="bowl"){if(e.dash>0||Rp(n,e))return;ma(e,t,i,2.8,Le.stun),N2(n,e,14,s)}else if(e.frozen)ma(e,t,i);else return;e.lastBy=s.i,nn(n,{k:r,i:e.i,by:s.i})}function X2(n){for(let e=0;e<n.P.length;e++)for(let t=e+1;t<n.P.length;t++){let i=n.P[e],s=n.P[t];if(!tn(i)||!tn(s)||Math.abs(i.y-s.y)>1)continue;let r=s.x-i.x,o=s.z-i.z,a=(i.frozen?wp:Bu)+(s.frozen?wp:Bu),l=Ce(r,o)||.01;if(l>=a)continue;r/=l,o/=l;let c=i.frozen?1.6:1,h=s.frozen?1.6:1,u=(a-l)/(c+h);if(!i.mine&&!s.mine)continue;let f=i.mine?s.mine?1:1.3:0,d=s.mine?i.mine?1:1.3:0;i.x-=r*u*h*f,i.z-=o*u*h*f,s.x+=r*u*c*d,s.z+=o*u*c*d;for(let[x,m,p]of[[i,s,1],[s,i,-1]])x.mine&&x.dash>0&&!x.bowled?.includes(m.i)&&(x.bowled?.push(m.i),m.frozen?Ri(x,m)&&(Ep(n,m,r*p*8+x.dx*2.5,o*p*8+x.dz*2.5,x,"shove"),x.dash=Math.min(x.dash,.05)):Ri(x,m)&&Ep(n,m,x.dx*6,x.dz*6,x,"bowl"));let g=(s.vx-i.vx)*r+(s.vz-i.vz)*o;if(g<0){let x=i.frozen||s.frozen?.5:.1,m=-(1+x)*g/(1/c+1/h);if(i.mine&&(i.vx-=m*r/c,i.vz-=m*o/c),s.mine&&(s.vx+=m*r/h,s.vz+=m*o/h),i.frozen!==s.frozen){let p=i.frozen?i:s,y=i.frozen?s:i;Ri(i,s)&&(p.lastBy=y.i),Ce(p.vx,p.vz)>6&&y.mine&&!(y.dash>0)&&Ri(i,s)&&ma(y,0,0,3,.5)}}}}function q2(n,e,t){e.ammo=Math.min(Le.ammo,e.ammo+1),e.hot=Math.min(5,(t.lv||0)+1),e.hotT=Le.hot,e.catchT=0,e.dashC=.25,e.cool=0;let i=n.P[t.by];e.yaw=Math.atan2(i.x-e.x,i.z-e.z),hi(n,["x",t.id]),nn(n,{k:"catch",i:e.i,by:t.by,lv:e.hot})}function Y2(n,e){for(let i of n.B)if(i.k==="snow"&&!i.gone)for(let s of n.B)s.team!==i.team&&s.k==="snow"&&!s.gone&&Ce(i.x-s.x,i.y-s.y,i.z-s.z)<.55&&(i.gone=s.gone=!0,n.events.push({k:"clash",x:(i.x+s.x)/2,y:i.y,z:(i.z+s.z)/2,a:i.by,b:s.by}));n.B=n.B.filter(i=>!i.gone);let t=[];for(let i of n.B){i.t+=e;let s=i.g??xa;if(i.k==="rocket"){let h=Math.min(21,9+i.t*34),u=Ce(i.vx,i.vz);i.vx*=h/u,i.vz*=h/u}i.vy-=s*e,i.x+=i.vx*e,i.y+=i.vy*e,i.z+=i.vz*e;let r=n.P[i.by],o=i.t>5||Ce(i.x,i.z)>24,a=i.k==="rocket"||i.k==="grenade"||i.k==="cannon"&&n.uv,l=i.k==="giant"||i.k==="cannon",c=Ce(i.x,i.z)<n.R;for(let h of n.C){if(o||!h.h||i.y-(i.k==="snow"?0:i.r)>h.h*Gu||Ce(h.x-i.x,h.z-i.z)>.4+i.r*.8)continue;let u=Ce(i.vx,i.vz)||1;if(i.k==="grenade"){let f=i.x-h.x,d=i.z-h.z,g=Ce(f,d)||1,x=(i.vx*f+i.vz*d)/g;x<0&&(i.vx-=1.5*x*f/g,i.vz-=1.5*x*d/g);continue}ya(n,h,i.vx/u,i.vz/u,l?3:1),!(l&&!h.solid&&(i.plow=(i.plow||0)+1)<4)&&(o=!0,a?ku(n,i.x,i.z,r):n.events.push({k:"puff",x:i.x,y:i.y,z:i.z,big:l}))}if(!o)for(let h of n.P){if(!tn(h)||h.team===i.team||h.y-.1>i.y+i.r||i.y-i.r>h.y+(h.frozen?1.85:1.5))continue;let u=Ce(h.x-i.x,h.z-i.z);if(h.dash>0&&!a&&u<1.15)continue;if(h.mine&&h.catchT>0&&i.k==="snow"&&u<1.05){q2(n,h,i),o=!0;break}if(u>(h.frozen?.68:Bu)+i.r||i.seen?.includes(h.i))continue;let f=Ce(i.vx,i.vz)||1,d=i.vx/f,g=i.vz/f;if(a){o=!0,ku(n,i.x,i.z,r);break}if(!h.mine){if(n.events.push({k:"puff",x:i.x,y:i.y,z:i.z,big:l}),l&&((i.seen||=[]).push(h.i),i.seen.length<3))continue;o=!0;break}if(h.frozen?(ma(h,d*(l?8:2.6),g*(l?8:2.6)),h.lastBy=i.by):(h.safe>0||Xi(h,"shield")||ma(h,d*(l?8:i.perfect?4.5:1.6),g*(l?8:i.perfect?4.5:1.6),l?3.6:0,l?.6:0),Yx(n,h,r,i.chill,i.perfect,d,g)),l||hi(n,["x",i.id]),nn(n,{k:"splat",x:tt(i.x),y:tt(i.y),z:tt(i.z),i:h.i,big:l,perfect:!!i.perfect,ux:tt(d),uz:tt(g)}),!(l&&((i.seen||=[]).push(h.i),i.seen.length<3))){o=!0;break}}!o&&i.k==="grenade"?(i.y<i.r&&c&&(i.y=i.r,i.vy=Math.abs(i.vy)*.42,i.vx*=.62,i.vz*=.62,i.vy>1&&n.events.push({k:"tink",x:i.x,z:i.z})),i.t>1.7&&(o=!0,ku(n,i.x,i.z,r,3))):!o&&i.k==="cannon"&&i.y<i.r&&c&&n.uv?(o=!0,ku(n,i.x,i.z,r)):!o&&l&&i.y<i.r&&c?(i.y=i.r,i.vy=0,i.vx*=Math.exp(-.9*e),i.vz*=Math.exp(-.9*e),i.t>2.2&&(o=!0,n.events.push({k:"puff",x:i.x,y:i.y,z:i.z,big:!0}))):!o&&i.y<i.r*.6&&c&&i.k!=="rocket"&&(o=!0,n.events.push({k:"puff",x:i.x,y:.1,z:i.z})),!o&&i.y<-.5&&(o=!0,n.events.push({k:"plop",x:i.x,z:i.z})),o||t.push(i)}n.B=t.filter(i=>n.B.includes(i))}function Z2(n,e){if(!tn(e)||!e.mine)return;let t=Ce(e.x,e.z),i=n.R-.28;if(t<=i)return;let s=e.x/t,r=e.z/t,o=e.vx*s+e.vz*r;if(Pi[n.map].boards){e.x=s*i,e.z=r*i,o>0&&(e.vx-=s*o*1.6,e.vz-=r*o*1.6,o>5&&nn(n,{k:"board",i:e.i,x:tt(e.x),z:tt(e.z)})),e.dash>0&&(e.dash=Math.min(e.dash,.05));return}if(!e.frozen&&e.kb<=0){e.x=s*i,e.z=r*i,o>0&&(e.vx-=s*o,e.vz-=r*o),e.dash>0&&(e.dash=Math.min(e.dash,.05));return}t>n.R+.12&&(e.fell=!0,e.vy=Math.max(e.vy,2.6),e.vx+=s*1.6,e.vz+=r*1.6,nn(n,{k:"fall",i:e.i,by:e.lastBy}))}function $2(n){for(let e=n.X.length;e--;){let t=n.X[e];if(t.t+=Ci,t.t<.5)continue;let i=n.P.find(s=>_n(s)&&s.y<1&&Ce(s.x-t.x,s.z-t.z)<.95);i&&(n.X.splice(e,1),hi(n,["k",i.i,t.k,t.x,t.z]),jx(n,i.i,t.k,t.x,t.z))}}function jx(n,e,t,i,s){let r=n.P[e];r.mine&&(kn[t]?(r.gun=t,r.gunN=kn[t].n,r.cool=.15,r.chg=0):(Ap(r,t),r.pows.push({k:t,n:t==="shield"?3:Ns[t].n||0,t:Ns[t].t||0}),r.pows.length>2&&r.pows.shift())),n.events.push({k:"take",i:e,w:t,x:i,z:s})}function J2(n){if(n.over||n.wait>0)return;let e=-2;if(n.mode==="freeze"){let t=[0,1].map(i=>n.P.filter(s=>s.team===i&&_n(s)).length);!t[0]||!t[1]?e=t[0]?0:t[1]?1:-1:n.clock<=0&&(e=t[0]===t[1]?-1:t[0]>t[1]?0:1)}else n.mode==="fish"?n.lead>=0&&n.hold<=0?e=n.lead:n.clock<=0&&(e=n.score[0]===n.score[1]?-1:n.score[0]>n.score[1]?0:1):(n.score[0]>=Le.target||n.score[1]>=Le.target||n.clock<=0)&&(e=n.score[0]===n.score[1]?-1:n.score[0]>n.score[1]?0:1);e!==-2&&(e>=0&&n.wins[e]++,zp(n,e,n.mode!=="freeze"||n.wins[0]>=n.best||n.wins[1]>=n.best||n.round>=7))}function zp(n,e,t){n.over||(n.winner=e,n.over=4.2,n.match=t,n.events.push({k:"over",w:e,match:t}))}function e1(n,e){let t=n.P[e[1]];switch(e[0]){case"e":if(e[1]&&n.P[e[1].i??0]){if(n.events.push(e[1]),e[1].k==="fake"&&n.host&&Kx(n,n.P[e[1].i]),e[1].k==="dash"){let i=n.P[e[1].i];i.dash=Le.dashT}e[1].k==="reach"&&(n.P[e[1].i].catchT=Le.catchT)}break;case"b":{let[,i,s,r,o,a,l,c,h,u,f,d,g,x,m]=e;n.P[s]&&!n.B.some(p=>p.id===i)&&n.B.push({id:i,by:s,team:n.P[s].team,k:r,x:o,z:a,y:l,vx:c,vz:h,vy:u,g:f,r:d,chill:g,perfect:!!x,lv:m,t:0});break}case"x":n.B=n.B.filter(i=>i.id!==e[1]);break;case"v":{let i=n.B.find(r=>r.id===e[1]),s=n.P[e[2]];i&&s&&(i.by=s.i,i.team=s.team,i.vx=e[3],i.vz=e[4]);break}case"h":t?.mine&&(e[4]==="burn"&&(t.burn=Math.max(t.burn,1.6),t.burnBy=e[3]),ga(n,t,e[2],n.P[e[3]]||null,e[4],e[5],e[6],e[7]));break;case"w":t?.mine&&t.frozen&&Sp(n,t,e[2],n.P[e[3]]||null);break;case"n":t?.mine&&tn(t)&&n.P[e[4]]&&Ep(n,t,e[2],e[3],n.P[e[4]],e[5]);break;case"K":t&&!t.mine&&qx(n,...e.slice(1));break;case"F":t&&!t.mine&&Zx(n,e[1],e[2]);break;case"U":t&&!t.mine&&Tp(n,...e.slice(1));break;case"G":n.cn[e[1]]=9;break;case"k":t&&(n.X=n.X.filter(i=>!(i.x===e[3]&&i.z===e[4])),jx(n,...e.slice(1)));break}}function K2(n,e,t){let i=e.brain,s=e.skill??n.skill,r=[.35,.65,.95][s],o=n.rnd;i.t-=t,i.st+=t,i.shot=(i.shot||0)-t;let a={mx:i.mx,mz:i.mz};if(e.frozen||e.stun>0)return{mx:0,mz:0};if(e.dashC<=0&&!i.dodge)for(let A of n.B){if(A.team===e.team||A.seen)continue;let M=e.x-A.x,b=e.z-A.z,R=Ce(M,b),L=Ce(A.vx,A.vz)||1;if(R<3.2&&(M*A.vx+b*A.vz)/R/L>.93){if(A.seen0||={},A.seen0[e.i])continue;if(A.seen0[e.i]=1,o()<[.12,.3,.6][s]){let F=o()<.5?1:-1,V=-A.vz/L*F,O=A.vx/L*F;return Ce(e.x+V*4,e.z+O*4)>n.R-.8&&(V*=-1,O*=-1),{mx:V,mz:O,dash:!0}}if(i.k!=="giant"&&A.k==="snow"&&o()<[.03,.12,.3][s])return{mx:0,mz:0,dash:!0}}}let l=n.zam;if(l&&(l.soon||Math.sign(e.x-l.x)===l.dir)&&Math.abs(e.z-l.z)<1.7&&o()<[.5,.85,1][s])return i.sx=0,i.sz=0,{mx:0,mz:e.z>=l.z?1:-1};let c=e.gun&&kn[e.gun],h=n.mode==="freeze"&&$l(n,e,A=>A.team===e.team&&A.frozen&&tn(A)),u=n.P.filter(A=>Ri(e,A)&&tn(A)),f=u.filter(A=>!A.frozen),d=i.target!==void 0&&n.P[i.target];if((!d||!tn(d)||d.frozen||i.t<=0)&&(d=f.map(A=>[A,Ce(A.x-e.x,A.z-e.z)-A.chill*.012-A.fish*.7+o()*2+3.2*n.P.filter(M=>M!==e&&M.team===e.team&&M.bot&&_n(M)&&M.brain.target===A.i).length]).sort((A,M)=>A[1]-M[1])[0]?.[0],i.target=d?.i),i.t<=0){i.t=.14+(1-r)*.22+o()*.1;let A=0,M=0,b=null,R=.5,L=null,F=h&&$l(n,h,q=>q.team===e.team&&_n(q))===e,V=!e.gun&&e.pows.length<2&&n.X.map(q=>[q,Ce(q.x-e.x,q.z-e.z)]).sort((q,re)=>q[1]-re[1])[0],O=u.find(q=>q.frozen&&Ce(q.x-e.x,q.z-e.z)<4.5);if(F)b=h,R=1.25;else if(n.mode==="fish"&&n.fish.length&&e.fish<6&&(L=n.fish.map(q=>[q,Ce(q.x-e.x,q.z-e.z)+1.6*n.P.filter(re=>re!==e&&re.team===e.team&&_n(re)&&Ce(q.x-re.x,q.z-re.z)<2).length]).sort((q,re)=>q[1]-re[1])[0])[1]<9)b=L[0],R=0;else if(n.mode==="fish"&&e.fish>=5)b={x:e.x*.6,z:(e.team?-1:1)*7.6},R=.8;else if(V&&V[1]<(n.uv?9:5))b=V[0],R=0;else if(O&&!(e.gun&&d)&&n.mode==="freeze"&&o()<.22){let q=Ce(O.x,O.z)||1,re=O.x-O.x/q*1.35,ce=O.z-O.z/q*1.35;if(Ce(e.x-re,e.z-ce)<.75)return i.t=.3,{mx:O.x-e.x,mz:O.z-e.z,dash:!0};b={x:re,z:ce},R=0}if(b)A=b.x-e.x,M=b.z-e.z,Ce(A,M)<R&&(A=M=0);else if(d){let q=d.x-e.x,re=d.z-e.z,ce=Ce(q,re)||1,Pe=c?c.want:e.ammo?5.2:7.5,et=Jl((ce-Pe)/1.6,-1,1),wt=Math.sin(n.t*1.1+e.i*2)>0?i.side:-i.side,ct=c?.melee?.15:.85;if(A=q/ce*et-re/ce*wt*ct,M=re/ce*et+q/ce*wt*ct,e.gun==="saw"&&ce<5&&e.dashC<=0&&ce>2&&o()<.25)return{mx:q,mz:re,dash:!0};if(!e.gun&&ce<2.3&&e.dashC<=0&&o()<[.02,.06,.13][s])return{mx:q,mz:re,dash:!0}}let H=n.warn||n.R,K=Ce(e.x,e.z);if(K>H-1.7){let q=(K-H+1.7)*1.8;A-=e.x/K*q,M-=e.z/K*q}let U=Ce(A,M);if(U>1&&(A/=U,M/=U),U=Math.min(1,U),U>.1)for(let q of n.C){if(!q.h)continue;let re=q.x-e.x,ce=q.z-e.z,Pe=Ce(re,ce),et=(re*A+ce*M)/U;if(Pe<1.7&&et>.2){let wt=re*M-ce*A>0?-1:1,ct=(1.7-Pe)*1.3,$=A,ne=M;A+=-re/Pe*ct*.6+ne*wt*ct,M+=-ce/Pe*ct*.6-$*wt*ct}}if(i.lx!==void 0&&U>.4&&Ce(e.x-i.lx,e.z-i.lz)<.12){if(i.stuck=(i.stuck||0)+1,i.stuck>2){i.side*=-1;let q=o()*6.283;A=Math.sin(q),M=Math.cos(q),i.t=.45,i.stuck=0}}else i.stuck=0;i.lx=e.x,i.lz=e.z,e.burn>0&&(A+=Math.sin(n.t*13+e.i)*1.3,M+=Math.cos(n.t*11)*1.3),i.mx=a.mx=A,i.mz=a.mz=M}i.sx=(i.sx||0)+(i.mx-(i.sx||0))*Math.min(1,t*9),i.sz=(i.sz||0)+(i.mz-(i.sz||0))*Math.min(1,t*9),a.mx=i.sx,a.mz=i.sz;let g=d&&_n(d)?d:e.gun?$l(n,e,A=>Ri(e,A)&&tn(A),6):null,x=[.3,.17,.07][s];if(!g||i.st<.8)return a;let m=[1.5,.85,.4][s],p=!c&&!Xi(e,"rapid"),[y,v]=Ox(e,g,p?Ql(i.goal||.4).v:17,[.35,.7,.95][s]),_=Ce(y,v),T=Kl(n,e.x,e.z,g.x,g.z,c?.lob||Xi(e,"giant")?1.1:.8),E=!(T&&T.d<_-.5);if(p){if(e.chg>0){if(a.charge=!0,a.aim=[y,v],e.chg>=i.goal&&(E||e.chg>1.3)){let A=Math.atan2(y,v)+(o()+o()-1)*x*1.3;a.fire=[Math.sin(A),Math.cos(A)],a.charge=!1,i.shot=m*(.5+o())}}else i.shot<=0&&e.ammo>=1&&e.cool<=0&&E&&_<10.5&&(i.goal=o()<[.05,.18,.5][s]?.58:_<4.5&&o()<.6?.12+o()*.2:.74+o()*.3,a.charge=!0);return a}let P=c?e.gun==="shotgun"?5:e.gun==="flame"?3.7:c.melee?c.melee+.1:10:8.5;if(i.shot<=0&&e.cool<=0&&_<P&&E){let A=Math.atan2(y,v)+(o()+o()-1)*x*(c?.auto?1.6:1.2),M=_*(1+(o()-.5)*x);a.fire=[Math.sin(A)*M,Math.cos(A)*M],c?.auto||!c?o()<.025&&(i.shot=m*.8):i.shot=m*(.6+o())}return a}var Np=_i("ice_n"),Et=Math.PI,j2=n=>new me(n),vn=(n,e)=>{n.index&&(n=n.toNonIndexed());let t=n.attributes.position,i=new Float32Array(t.count*3),s=j2(e);for(let r=0;r<t.count;r++)s.toArray(i,r*3);return n.setAttribute("color",new Ut(i,3)),n},Zr=(n,e=.05)=>{let t=n.attributes.position;for(let i=0;i<t.count;i++){let s=t.getX(i),r=t.getY(i),o=t.getZ(i),a=1+e*Math.sin(s*7+o*3)*Math.sin(r*6+s*2)*Math.sin(o*8+1);t.setXYZ(i,s*a,r*a,o*a)}return n.computeVertexNormals(),n},kt=(n,e,t,i,s,r,o=e,a=12)=>vn(new ut(o,e,t,a).rotateX(Et/2).translate(i,s,r),n),Bn=(n,e,t,i,s,r,o=e)=>vn(new ut(o,e,t,12).translate(i,s,r),n),Mt=(n,e,t,i,s,r,o,a=0)=>vn(new Nn(e,t,i).rotateX(a).translate(s,r,o),n),Bt=(n,e,t,i,s,r=1,o=1,a=1)=>vn(new lt(e,16,12).scale(r,o,a).translate(t,i,s),n),nt={steel:new $e({vertexColors:!0,roughness:.36,metalness:.35}),prop:new $e({vertexColors:!0,roughness:.7}),snow:zs,brick:new $e({color:"#eef6fa",roughness:.85,normalMap:Np,normalScale:new J(.5,.5)}),char:new $e({color:"#17130f",roughness:1,emissive:"#3a1204",emissiveIntensity:.5}),basic:n=>new It({color:n,transparent:!0,toneMapped:!1,depthWrite:!1,side:zt}),iron:new $e({color:"#2b3138",roughness:.4,metalness:.5}),shell:new $e({color:"#a9eaff",transparent:!0,opacity:.3,roughness:.1,emissive:"#4fc3ff",emissiveIntensity:.5,depthWrite:!1})},as={W:1.42,H:1.78,D:1.3},t1=(n,e,t,i)=>{let s=new $e({color:"#8fdcf5",roughness:.1,transparent:!0,normalMap:Np,normalScale:new J(.8,.8),emissive:"#1a7fa0",emissiveIntensity:.18,depthWrite:!1});return s.onBeforeCompile=r=>{r.vertexShader=r.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vL;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vL=position;`),r.fragmentShader=r.fragmentShader.replace("#include <common>",`#include <common>
    varying vec3 vL; float hs(vec2 p){return fract(sin(dot(p,vec2(12.98,78.23)))*43758.5);} float ns(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(hs(i),hs(i+vec2(1,0)),f.x),mix(hs(i+vec2(0,1)),hs(i+vec2(1,1)),f.x),f.y);}`).replace("#include <opaque_fragment>",`vec3 a=abs(vL)/vec3(${(n/2).toFixed(3)},${(e/2).toFixed(3)},${(t/2).toFixed(3)}); float hi=max(a.x,max(a.y,a.z)),lo=min(a.x,min(a.y,a.z)),mid=a.x+a.y+a.z-hi-lo; vec2 q=vL.xy*1.3+vL.zz; float n=ns(q*5.);
    float ed=smoothstep(.72,1.,mid+(n-.5)*.34),cr=smoothstep(.05,0.,abs(ns(q*2.6+4.)-.5))*.55,fr=pow(1.-saturate(abs(dot(normal,normalize(vViewPosition)))),2.);
    outgoingLight=mix(outgoingLight,vec3(.80,.93,1.),clamp(ed*.85+cr,0.,1.)); diffuseColor.a=clamp(${i}+ed*.6+cr*.6+fr*.35,0.,.96);
    #include <opaque_fragment>`)},s.customProgramCacheKey=()=>"brawlice"+n+e,s},eT=Zr(new si(as.W,as.H,as.D,6,.17),.09),tT=Zr(new si(1.24,.72,1.12,6,.15),.1),nT=t1(as.W,as.H,as.D,".30"),iT=t1(1.24,.72,1.12,".26"),Up=(n,e,t,i,s)=>{let r=Zr(new lt(n,14,9),.16);return r.scale(1,s,1),r.translate(e,t,i),r},sT=mt([0,1,2,3,4,5,6,7,8].map(n=>Up(.34,(n%3-1)*.4,as.H/2-.02,(Math.floor(n/3)-1)*.36,.36)).concat([0,1,2,3,4,5,6].map(n=>Up(.2+n*7%5*.02,Math.cos(n*.9)*.76,-as.H/2,Math.sin(n*.9)*.72,.6)))),Fp=()=>{let n=new St;return n.add(Tt(eT,nT,{cast:!0,order:4}),Tt(sT,zs,{cast:!0})),n},kp=()=>Tt(tT,iT,{order:4}),Bp=()=>{let n=new St;return[[-.12,.72,.43,.17],[.17,.5,.45,.1],[.05,.95,.37,.12],[-.2,.42,.4,.08]].forEach(([e,t,i,s])=>{let r=Tt(rT,zs);r.position.set(e,t,i),r.scale.set(s,s,s*.5),n.add(r)}),n},rT=Zr(new lt(1,14,10),.2),oT=Array.from({length:17},(n,e)=>{let t=e/16;return Mt("#e8edf0",.03,.05,.05,0,(e%2?.115:-.075)+.02,.3+t*.78,.78)}),aT=(()=>{let n=new Nn(.026,.085,1.18,1,1,14),e=n.attributes.position;for(let t=0;t<e.count;t++){let i=(e.getZ(t)+.59)/1.18;e.setY(t,e.getY(t)*(i>.93?.35:1)+i*i*.2),e.getY(t)<i*i*.2&&e.setX(t,e.getX(t)*.15)}return n.computeVertexNormals(),n.translate(0,0,.78),vn(n,"#eef4f8")})(),va={shotgun:mt([kt("#3d444b",.055,.86,-.058,.05,.46),kt("#3d444b",.055,.86,.058,.05,.46),kt("#14181b",.044,.02,-.058,.05,.9),kt("#14181b",.044,.02,.058,.05,.9),kt("#8a4b22",.085,.28,0,-.03,.42),Mt("#8a4b22",.1,.2,.42,0,-.1,-.24,-.24),Mt("#565f67",.15,.17,.26,0,.01,.02),Bt("#ffc51f",.025,0,.12,.84)]),minigun:mt([kt("#e8b21e",.17,.34,0,0,.02),kt("#30373d",.19,.08,0,0,.22),Mt("#30373d",.08,.2,.1,0,.22,0),Mt("#30373d",.26,.06,.1,0,.32,0),Mt("#4d6a3a",.3,.3,.34,-.26,-.14,-.04),Mt("#e8b21e",.31,.05,.35,-.26,-.06,-.04),kt("#565f67",.12,.2,0,0,-.22)]),barrels:mt([...Array.from({length:6},(n,e)=>kt("#59636b",.034,.72,Math.cos(e*Et/3)*.098,Math.sin(e*Et/3)*.098,.6)),kt("#30373d",.15,.05,0,0,.56),kt("#30373d",.15,.06,0,0,.93)]),bazooka:mt([kt("#5b7040",.14,1.35,0,0,.12),kt("#46562f",.15,.16,0,0,.74,.2),kt("#46562f",.22,.18,0,0,-.58,.15),Mt("#30373d",.07,.2,.1,0,-.2,.2),Mt("#30373d",.06,.13,.16,-.17,.13,.18),kt("#e8413c",.115,.2,0,0,.84),kt("#f7f3e6",.11,.22,0,0,1.03,.012),Mt("#ffc51f",.29,.05,.1,0,0,-.2)]),flame:mt([kt("#3d444b",.045,.75,0,0,.42),kt("#c9361f",.085,.3,0,0,.12),kt("#ffb52b",.075,.13,0,0,.82,.1),Mt("#30373d",.07,.2,.1,0,-.14,.05),Bn("#d8321e",.15,.55,-.42,.06,-.72),Bn("#d8321e",.15,.55,-.12,.06,-.72),Bt("#ffc51f",.15,-.42,.34,-.72,1,.5,1),Bt("#ffc51f",.15,-.12,.34,-.72,1,.5,1),kt("#30373d",.025,.75,-.1,-.08,-.28)]),saw:mt([Mt("#f27a2c",.26,.3,.44,0,0,0),Mt("#30373d",.27,.1,.3,0,-.16,0),Mt("#30373d",.05,.07,.36,0,.25,-.02),Mt("#30373d",.05,.16,.05,0,.2,.14),Mt("#cfd8dd",.035,.15,.84,0,.02,.68),Bt("#cfd8dd",.075,0,.02,1.1,.25,1,1),kt("#f7f3e6",.07,.04,.14,.02,.02),...oT]),katana:mt([aT,kt("#ffc51f",.1,.035,0,0,.17),kt("#1d2126",.036,.36,0,0,0),...[0,1,2,3].map(n=>kt("#c9361f",.039,.03,0,0,-.12+n*.08))]),grenade:mt([Bt("#4d6a3a",.17,0,0,.12,1,1.2,1),Bn("#30373d",.055,.09,0,.23,.12),Mt("#cfd8dd",.05,.2,.03,.07,.18,.12),...[-.08,.02,.12].map(n=>Bn("#3a5230",.176,.02,0,n,.12))])},Op={shotgun:[.12,.66,.42],minigun:[.16,.55,.42],bazooka:[.34,.98,.12],flame:[.2,.62,.42],saw:[.1,.58,.52],katana:[.3,.66,.4],grenade:[.36,.85,.3]},Gp={shotgun:.95,minigun:.98,bazooka:1.1,flame:.9},Vp=mt([kt("#e8413c",.115,.34,0,0,0),kt("#f7f3e6",.11,.24,0,0,.28,.01),Mt("#30373d",.36,.02,.14,0,0,-.16),Mt("#30373d",.02,.36,.14,0,0,-.16)]),qi=(()=>{let n=new lt(1,18,13);return Zr(n,.07)})(),Hp=(()=>{let n=[];for(let i of[0,1])for(let s=0;s<7;s++){let r=s/7*2*Et,o=(s+.5)/7*2*Et,a=(s+1)/7*2*Et,l=c=>[Math.cos(c[0])*c[1],i?0:Math.sin(c[0])*c[1],i?Math.sin(c[0])*c[1]+.15:.02];n.push(0,0,i?.15:.02,...l([r,.15]),...l([o,.46]),0,0,i?.15:.02,...l([o,.46]),...l([a,.15]))}let t=new _t;return t.setAttribute("position",new Xe(n,3)),t})(),Wu={brick:[Zr(new si(.36,.28,.34,2,.06),.1),nt.brick],shard:[(()=>{let n=new Oi(.2,0);return n.scale(1,1.5,.7),n})(),new $e({color:"#a5e6fa",transparent:!0,opacity:.78,roughness:.08,emissive:"#1a7fa0",emissiveIntensity:.25})],casing:[kt("#ffc53a",.03,.11,0,0,0),nt.steel],shellr:[mt([kt("#d8321e",.045,.12,0,0,.03),kt("#ffc53a",.047,.05,0,0,-.05)]),nt.steel],boots:[mt([-1,1].flatMap(n=>[Bt("#f0a088",.13,n*.16,.05,.06,1,.32,1.4),Bn("#f0a088",.055,.16,n*.16,.12,0),Bt("#f7f1df",.035,n*.16,.21,0),Bt("#d0121b",.06,n*.16,.18,0,1,.4,1)])),nt.prop],drum:[mt([Bt("#b5651d",.13,0,.02,0,1,1.25,1),Bn("#f7f1df",.032,.26,0,.24,0),Bt("#f7f1df",.05,-.03,.37,0),Bt("#f7f1df",.05,.03,.37,0)]),nt.prop],roast:[mt([vn(new ut(.62,.46,.07,28).translate(0,.05,0),"#fdfdf9"),vn(new $t(.5,.02,8,32).rotateX(Et/2).translate(0,.09,0),"#2f7df0"),Bt("#a9571a",.33,0,.33,0,1,.8,1.25),Bt("#b5651d",.15,-.24,.33,.22,1,1,1.5),Bt("#b5651d",.15,.24,.33,.22,1,1,1.5),Bn("#f7f1df",.035,.2,-.26,.45,.42),Bn("#f7f1df",.035,.2,.26,.45,.42),Bt("#f7f1df",.055,-.26,.56,.42),Bt("#f7f1df",.055,.26,.56,.42),...[0,1,2,3,4,5].map(n=>Bt(n%2?"#3f9a3c":"#e8413c",.075,Math.cos(n*1.05+.4)*.46,.13,Math.sin(n*1.05+.4)*.46,1.2,.6,1.2))]),nt.prop]},lT=(()=>{let n=document.createElement("canvas");n.width=n.height=128;let e=n.getContext("2d");e.translate(64,64);for(let[i,s]of[["#7d050c",0],["#c5101a",-5]]){e.fillStyle=i,e.beginPath();for(let r=0;r<=80;r++){let o=r/80*2*Et,a=32+6*Math.sin(o*3)+16*Math.max(0,Math.sin(o*9+1))**3+7*Math.sin(o*5+2)+s;e.lineTo(Math.cos(o)*a,Math.sin(o)*a)}e.fill();for(let r=0;r<9;r++){let o=r*2.4,a=48+r%4*4;e.beginPath(),e.arc(Math.cos(o)*a,Math.sin(o)*a,3.5+r%3+s*.3,0,7),e.fill()}}let t=new Fn(n);return t.colorSpace=Zt,t})(),ec=new It({map:lT,transparent:!0,depthWrite:!1}),Xu=new It({color:"#1a2a33",transparent:!0,opacity:.4,depthWrite:!1}),Wp=new hn(1,1).rotateX(-Et/2),Xp=new Bo(.5,28).rotateX(-Et/2),cT=Zr(new si(.79,.385,.52,3,.085),.08),bi=null;var _a=[],os=new cn,hT=new Dt().makeScale(0,0,0);function qp(n,e,t="bay"){bi&&(Qe.remove(bi),bi.dispose()),_a.forEach(a=>Qe.remove(a.m)),_a=[];let i=n.reduce((a,l)=>a+(l.solid?0:l.h0),0);bi=new ts(cT,nt.brick,i),bi.castShadow=bi.receiveShadow=!0,bi.frustumCulled=!1;let s=0,r=new me;for(let a of n)if(!a.solid){a.at=s;for(let l=0;l<a.h0;l++){let c=(l%2?.19:-.19)*(a.i%2?.4:1),h=Math.sin(s*12.9)*.035;os.position.set(a.x+Math.cos(a.a)*c,.19+l*.372,a.z-Math.sin(a.a)*c),os.rotation.set(0,a.a+h,h),os.updateMatrix(),bi.setMatrixAt(s,os.matrix),bi.setColorAt(s,r.setScalar(.9+.1*Math.abs(Math.sin(s*7.1)))),s++}}Qe.add(bi),_T(t);let o=(a,l,c,h)=>{let u=new Ne(a,l);return u.position.set(c,0,h),u.castShadow=u.receiveShadow=!0,Qe.add(u),_a.push({m:u,x:c,z:h}),u};for(let[a,l,c]of e){let h=[];for(let f=0;f<8;f++){let d=f*.8,g=f?.62*c:0;h.push(Up((.42+f*5%4*.05)*c,Math.cos(d)*g,0,Math.sin(d)*g,f?.55:1))}o(mt(h),zs,a,l);let u=[[0,.5,0],[.3,.34,.2],[-.27,.36,.22],[.02,.36,-.3],[.02,.72,.04]].map(([f,d,g])=>qi.clone().scale(.19,.19,.19).translate(f*c,d*c+.06,g*c));o(mt(u),zs,a,l)}if(t!=="rink")for(let[a,l]of[[10.1,"#4fc3ff"],[-10.1,"#ff8a4c"]])for(let c of[-1,1]){let h=c*2.9,u=new hn(1.25,.78,14,5),f=u.attributes.position;for(let x=0;x<f.count;x++){let m=(f.getX(x)+.625)/1.25;f.setZ(x,.12*Math.sin(m*7)*m),f.setY(x,f.getY(x)*(1-.12*m))}u.computeVertexNormals();let d=Math.sign(a)*9.7;o(mt([Bn("#8b7259",.055,2.7,0,1.35,0),Bt("#ffc51f",.09,0,2.75,0)]),nt.prop,h,d);let g=o(u,new $e({color:l,emissive:l,emissiveIntensity:.3,side:zt,roughness:.8}),h,d);g.position.y=2.25,g.position.x+=.66*c,g.scale.x=c,g.flag=!0}}function Yp(n,e){if(!(!bi||n.solid)){for(let t=Math.max(0,e);t<n.h0;t++)bi.setMatrixAt(n.at+t,hT);bi.instanceMatrix.needsUpdate=!0}}function n1(n){_a=_a.filter(e=>Math.hypot(e.x,e.z)<n-.3||(Qe.remove(e.m),!1))}function i1(n){for(let e of _a)e.m.flag&&(e.m.rotation.y=Math.sin(n*2.3+e.x)*.16,e.m.scale.y=1+.05*Math.sin(n*5+e.x))}var Lp=null;function s1(n){if(Lp)return Lp;let e=n.index?n.toNonIndexed():n,t=e.attributes.position,i=e.attributes.color,s=e.attributes.normal,r=[[],[],[]];for(let o=0;o<t.count;o+=3){let a=(t.getX(o)+t.getX(o+1)+t.getX(o+2))/3,l=(t.getZ(o)+t.getZ(o+1)+t.getZ(o+2))/3;r[l<-.12?2:a<0?0:1].push(o,o+1,o+2)}return Lp=r.map(o=>{let a=new _t;for(let[l,c]of[["position",t],["color",i],["normal",s]]){let h=new Float32Array(o.length*3);o.forEach((u,f)=>{h[f*3]=c.getX(u),h[f*3+1]=c.getY(u),h[f*3+2]=c.getZ(u)}),a.setAttribute(l,new Ut(h,3))}return a})}var qu=mt([Bt("#ff9a3d",.15,0,0,.02,.62,.95,1.7),Bt("#ffe1b8",.11,0,-.05,.05,.6,.7,1.7),vn(new An(.15,.2,4).rotateX(Et/2).scale(.3,1.1,1).translate(0,0,-.3),"#f2741b"),Bt("#14202a",.025,.075,.04,.16),Bt("#14202a",.025,-.075,.04,.16)]),Fs=null,r1={value:0},Wt={zam:null,stripes:null,cannons:[]},Dp=(n,e,t,i)=>{let s=new Ne(new Hn(n,e,72).rotateX(-Et/2),i);return s.position.y=t,s.receiveShadow=!0,s},uT=(()=>{let n=document.createElement("canvas");n.width=n.height=64;let e=n.getContext("2d"),t=e.createRadialGradient(32,32,1,32,32,32);return t.addColorStop(0,"rgba(255,214,130,1)"),t.addColorStop(.35,"rgba(255,170,70,.45)"),t.addColorStop(1,"rgba(255,140,40,0)"),e.fillStyle=t,e.fillRect(0,0,64,64),new Fn(n)})();function fT(){let n=document.createElement("canvas");n.width=n.height=1024;let e=n.getContext("2d"),t=1024/22.7;e.fillStyle="#dfeef4",e.fillRect(0,0,1024,1024);for(let r=0;r<260;r++){e.strokeStyle=`rgba(${r%2?"255,255,255":"150,190,210"},${.12+Math.random()*.22})`,e.lineWidth=.6+Math.random()*1.6,e.beginPath();let o=Math.random()*1024,a=Math.random()*1024;e.moveTo(o,a),e.quadraticCurveTo(o+(Math.random()-.5)*260,a+(Math.random()-.5)*260,o+(Math.random()-.5)*360,a+(Math.random()-.5)*360),e.stroke()}e.translate(512,512);let i=(r,o,a)=>{e.fillStyle=a,e.fillRect(-512,r*t-o*t/2,1024,o*t)};i(0,.34,"#d8321e"),i(3.4,.34,"#1f6fc4"),i(-3.4,.34,"#1f6fc4"),i(8.9,.1,"#d8321e"),i(-8.9,.1,"#d8321e"),e.strokeStyle="#1f6fc4",e.lineWidth=.14*t,e.beginPath(),e.arc(0,0,2.5*t,0,7),e.stroke(),e.strokeStyle="#d8321e";for(let r of[-5.4,5.4])for(let o of[-6.3,6.3])e.beginPath(),e.arc(r*t,o*t,1.6*t,0,7),e.stroke(),e.fillStyle="#d8321e",e.beginPath(),e.arc(r*t,o*t,.24*t,0,7),e.fill();e.fillStyle="#0b2b3c",e.beginPath(),e.ellipse(0,0,.95*t,1.25*t,0,0,7),e.fill(),e.fillStyle="#fff",e.beginPath(),e.ellipse(0,.25*t,.62*t,.86*t,0,0,7),e.fill(),e.fillStyle="#ff9a3d",e.beginPath(),e.moveTo(-.2*t,-.62*t),e.lineTo(.2*t,-.62*t),e.lineTo(0,-.3*t),e.fill();let s=new Fn(n);return s.colorSpace=Zt,s.anisotropy=8,s}var jl=(n,e,t,i,s,r=1,o=1,a=1)=>vn(new lt(e,7,5).scale(r,o,a).translate(t,i,s),n),o1=mt([jl("#23282f",.3,0,.34,0,1,1.25,.9),jl("#f4f8fb",.22,0,.3,.12,1,1.25,.8),jl("#23282f",.2,0,.8,.02),vn(new An(.05,.16,6).rotateX(Et/2).translate(0,.8,.24),"#ff9a3d"),jl("#ffffff",.05,-.08,.86,.16),jl("#ffffff",.05,.08,.86,.16)]),a1=mt([Mt("#1f78b4",1.5,.72,2.5,0,.62,0),Mt("#fdfdf9",1.52,.16,2.52,0,.8,0),Mt("#0b2b3c",1.4,.3,2.2,0,.2,0),Mt("#ffc51f",1.75,.3,.3,0,.22,1.36),Mt("#fdfdf9",1.3,.62,1.1,0,1.25,.62),Mt("#d8321e",1.32,.1,1.12,0,1.58,.62),...[-1,1].flatMap(n=>[-.8,.8].map(e=>vn(new ut(.33,.33,.24,16).rotateZ(Et/2).translate(n*.78,.33,e),"#1b1f24"))),Bt("#23282f",.34,0,1.38,-.62,1,1.2,.9),Bt("#f4f8fb",.25,0,1.36,-.46,1,1.2,.8),Bt("#23282f",.24,0,1.92,-.58),vn(new An(.06,.2,6).rotateX(Et/2).translate(0,1.92,-.3),"#ff9a3d"),Mt("#d8321e",.5,.12,.5,0,2.12,-.58),Mt("#d8321e",.4,.04,.3,0,2.08,-.28),Bn("#ffb52b",.09,.16,.5,1.7,.9)]);function dT(n){let e=new Ne(new Bo(11.35,80).rotateX(-Et/2),new $e({map:fT(),roughness:.28,normalMap:Np,normalScale:new J(.12,.12),polygonOffset:!0,polygonOffsetFactor:-1}));e.position.y=.004,e.receiveShadow=!0,n.add(e);let t=new Ne(mt([["#fdfdf9",.78,.47],["#ffc51f",.16,.08],["#d8321e",.1,.91]].map(([f,d,g])=>vn(new ut(11.36,11.36,d,80,1,!0).translate(0,g,0),f))),new $e({vertexColors:!0,side:zt,roughness:.5}));t.receiveShadow=!0,n.add(t);let i=new Ne(new ut(11.36,11.36,1,80,1,!0),new It({color:"#d9f3ff",transparent:!0,opacity:.1,side:zt,depthWrite:!1}));i.position.y=1.46,i.renderOrder=3,n.add(i);let s=["#16384c","#1c475f"].map(f=>new $e({color:f,roughness:.9,side:zt}));for(let f=0;f<6;f++){let d=12+f*1.25;n.add(Dp(d,d+1.26,.35+f*.5,s[f%2]));let g=new Ne(new ut(d,d,.52,72,1,!0),s[(f+1)%2]);g.position.y=.1+f*.5,n.add(g)}n.add(Dp(11.3,12.1,.02,new $e({color:"#0f2b3a",roughness:.9})),Dp(19.4,90,2.4,new It({color:"#071a25"})));let r=210,o=new $e({vertexColors:!0,roughness:.8});o.onBeforeCompile=f=>{f.uniforms.uC=r1,f.vertexShader=f.vertexShader.replace("#include <common>",`#include <common>
uniform float uC;`).replace("#include <begin_vertex>",`#include <begin_vertex>
#ifdef USE_INSTANCING
 float hp = abs(sin(uC * (3.2 + fract(instanceMatrix[3].x * 3.7) * 2.) + instanceMatrix[3].z * 2.1)); transformed.y += hp * .16; transformed.x += (hp - .5) * .05 * position.y;
#endif`)};let a=new ts(o1,o,r),l=new me;for(let f=0;f<r;f++){let d=f%6,g=f*2.39996%6.2832,x=12.65+d*1.25;os.position.set(Math.cos(g)*x,.35+d*.5,Math.sin(g)*x),os.rotation.set(0,Math.atan2(-Math.cos(g),-Math.sin(g)),0),os.scale.setScalar(.95+f*7%5*.05),os.updateMatrix(),a.setMatrixAt(f,os.matrix),a.setColorAt(f,l.set(f%5?"#ffffff":Math.sin(g)>0?"#8fd6ff":"#ffb48a"))}os.scale.setScalar(1),a.frustumCulled=!1,n.add(a);for(let f of[-1,1]){let d=new Ne(mt([Bn("#d8321e",.05,.95,-.95,.47,0),Bn("#d8321e",.05,.95,.95,.47,0),vn(new ut(.05,.05,1.95,10).rotateZ(Et/2).translate(0,.95,0),"#d8321e"),...Array.from({length:9},(g,x)=>Mt("#f4f8fb",.02,.9,.02,-.8+x*.2,.45,f*.5)),...Array.from({length:5},(g,x)=>Mt("#f4f8fb",1.8,.02,.02,0,.1+x*.2,f*.5))]),nt.prop);d.position.set(0,0,f*9.6),d.castShadow=!0,n.add(d)}Wt.zam=new Ne(a1,nt.prop),Wt.zam.castShadow=!0,Wt.zam.visible=!1,n.add(Wt.zam);let c=document.createElement("canvas");c.width=256,c.height=32;let h=c.getContext("2d");for(let f=0;f<8;f++)h.fillStyle=f%2?"#d8321e":"#ffc51f",h.beginPath(),h.moveTo(f*32,0),h.lineTo(f*32+32,0),h.lineTo(f*32+48,32),h.lineTo(f*32+16,32),h.fill();let u=new Fn(c);u.wrapS=Ki,u.repeat.x=3,u.colorSpace=Zt,Wt.stripes=new Ne(new hn(22,2.1).rotateX(-Et/2),new It({map:u,transparent:!0,opacity:.5,depthWrite:!1})),Wt.stripes.position.y=.02,Wt.stripes.renderOrder=2,Wt.stripes.visible=!1,n.add(Wt.stripes)}var pT=["#6d4a2c","#7d5634","#5c3d23","#8a623d"];function mT(n){let e=[];for(let s=0;s<5;s++)for(let r=0;r<4;r++){let a=-1.975+.9875*(r+.5),l=.16+s*.3,c=.1+s*.055;if(!(r===3&&s>3||r===3&&s===2&&n))for(let h of[-1,1])e.push(Mt(pT[(s*3+r+(h>0))%4],.9875-.03,.27,.1,a,l,h*(.3+c)*(r===0?.72:1)))}for(let s=0;s<5;s++)for(let r of[-1,1])e.push(Mt("#4a311c",.12,1.72,.14,-3.95/2+.25+s*.85,.84,r*.52));e.push(Mt("#7d5634",3.95-.5,.08,.95,-.1,1.28,0),Mt("#5c3d23",3.95+.25,.13,.16,-.05,1.66,.57),Mt("#5c3d23",3.95-.5,.13,.16,-.35,1.66,-.57));let i=new An(.72,1.25,4,1).rotateZ(Et/2).scale(1,1.05,.8).translate(-3.95/2-.5,.88,0);return e.push(vn(i,"#6d4a2c"),vn(new ut(.05,.09,1.7,8).rotateZ(Et/2-.35).translate(-3.95/2-1.3,1.75,0),"#8b6a45"),Bt("#f4f8fb",.17,-3.95/2-1.15,1.32,0),Bt("#23282f",.2,-3.95/2-1.05,1.42,0,1,1.1,1)),n?e.push(Bn("#7a5a3a",.12,3.3,.2,2.7,0,.08),vn(new ut(.05,.05,2.3,8).rotateX(Et/2).translate(.2,3.5,0),"#7a5a3a")):e.push(Bn("#7a5a3a",.13,1.1,.3,1.8,0,.12)),mt(e)}var l1=mt([vn(new ut(.19,.27,1.35,16).rotateX(Et/2).translate(0,.72,.3),"#2b3138"),vn(new $t(.2,.05,8,18).translate(0,.72,.95),"#434c55"),vn(new $t(.26,.045,8,18).translate(0,.72,0),"#c98c00"),Bt("#2b3138",.27,0,.72,-.38),Bt("#2b3138",.09,0,.72,-.68),Mt("#6d4a2c",.5,.2,.95,0,.42,-.05)]),c1=mt([Mt("#5c3d23",.62,.16,1.05,0,.26,-.05),...[-1,1].flatMap(n=>[-.34,.3].map(e=>vn(new ut(.21,.21,.12,14).rotateZ(Et/2).translate(n*.36,.21,e),"#8a623d")))]),gT=new $e({vertexColors:!0,color:new me(2.3,2.1,1.9),roughness:.85});function xT(n){for(let[o,a,l,c]of[[1,-3.3,1,-.3],[0,3.3,-1,-.3]]){let h=new Ne(mT(o),gT);h.position.set(a,0,l),h.rotation.y=o?c:c+Et,h.castShadow=h.receiveShadow=!0,n.add(h);for(let u=0;u<4;u++){let f=new Ne(qi,zs);f.scale.set(.5,.16,.42),f.position.set(-1.3+u*.75,1.36,(u%2-.5)*.3),h.add(f)}}let e=new hn(1.9,1.7,12,10),t=e.attributes.position;for(let o=0;o<t.count;o++){let a=t.getX(o),l=t.getY(o);t.setZ(o,.28*Math.cos(a*1.5)*(1-(l+.85)*.25)),l<-.45&&t.setY(o,l+.28*Math.abs(Math.sin(a*7)))}e.computeVertexNormals();let i=new Ne(e,new $e({color:"#e9e2cf",side:zt,roughness:1}));i.position.set(-3.1,2.7,1.05),i.rotation.y=Et/2-.3,i.castShadow=!0,n.add(i);let s=new It({map:uT,color:"#ff9a3c",opacity:.5,transparent:!0,depthWrite:!1,blending:Cl,toneMapped:!1}),r=new It({color:"#ffd98a",toneMapped:!1});for(let[o,a,l]of[[-1.5,1.95,.35],[1.5,1.95,-.35],[-5.4,1.9,1.7],[5.4,1.9,-1.7],[-6.4,1.1,8],[6.4,1.1,-8],[9.2,1.1,2.6],[-9.2,1.1,-2.6]]){let c=new Ne(new lt(.13,12,10),r);c.position.set(o,a,l);let h=new Ne(new hn(6,6).rotateX(-Et/2),s);h.position.set(o,.03,l),h.renderOrder=2;let u=new Ne(mt([Bn("#2b3138",.16,.05,0,.17,0),Bn("#2b3138",.16,.05,0,-.17,0),...a<1.5?[Bn("#6d4a2c",.05,a-.1,0,-a/2-.1,0)]:[]]),nt.prop);u.position.copy(c.position),n.add(c,h,u)}Wt.cannons=[[-3.3,7.6],[3.3,-7.6]].map(([o,a],l)=>{let c=new St,h=new Ne(l1,nt.steel),u=new Ne(c1,nt.prop),f=new Ne(new Hn(1.32,1.45,48).rotateX(-Et/2),nt.basic("#ffc51f"));return h.castShadow=u.castShadow=!0,f.position.y=.02,f.renderOrder=2,c.position.set(o,0,a),c.add(h,u,f),Object.assign(c,{b:h,c:u,r:f,yaw:l?0:Et,kick:0}),n.add(c),c})}var yT=new Set([a1,l1,c1,qi,o1]);function _T(n){Fs?.map!==n&&(Fs&&(Qe.remove(Fs),Fs.traverse(e=>{e.geometry&&!yT.has(e.geometry)&&e.geometry.dispose()})),Wt.zam=Wt.stripes=null,Wt.cannons=[],Fs=new St,Fs.map=n,n==="rink"&&dT(Fs),n==="ship"&&xT(Fs),Qe.add(Fs))}function h1(n,e,t){r1.value=n;let i=t.zam;if(Wt.zam){let s=i&&!i.soon;Wt.zam.visible=!!s,s&&(Wt.zam.position.set(i.x,.03*Math.abs(Math.sin(n*22)),i.z),Wt.zam.rotation.y=i.dir*Et/2),Wt.stripes.visible=!!i,i&&(Wt.stripes.position.z=i.z,Wt.stripes.material.opacity=i.soon?.3+.35*Math.abs(Math.sin(n*9)):.3,Wt.stripes.material.map.offset.x=-n*.5*i.dir)}Wt.cannons.forEach((s,r)=>{let o=t.cn[r]<=0,a=t.P.find(l=>l.cannon===r);if(a){let l=a.yaw-s.yaw;l=((l+Et)%(2*Et)+2*Et)%(2*Et)-Et,s.yaw+=l*Math.min(1,e*9)}s.kick=Math.max(0,s.kick-e*3),s.b.rotation.y=s.c.rotation.y=s.yaw,s.b.position.set(-Math.sin(s.yaw)*s.kick*.4,0,-Math.cos(s.yaw)*s.kick*.4),s.r.material.opacity=o?.7+.25*Math.sin(n*5):.18,s.r.scale.setScalar(o?1:1-.5*t.cn[r]/9)})}var Mn=null,Zu=null,or=null,rr=null,Ma=0,tc=0,MT=0,nc={mute:!1,music:!0};function $r(){try{if(!Mn){Mn=new(window.AudioContext||window.webkitAudioContext);let n=Mn.createDynamicsCompressor();or=Mn.createGain(),or.gain.value=.8,or.connect(n).connect(Mn.destination),rr=Mn.createGain(),rr.gain.value=.32,rr.connect(or),Zu=Mn.createBuffer(1,Mn.sampleRate,Mn.sampleRate);let e=Zu.getChannelData(0);for(let t=0;t<e.length;t++)e[t]=Math.random()*2-1}Mn.state!=="running"&&Mn.resume()}catch{}}function f1(n){nc.mute=n,or&&(or.gain.value=n?0:.8)}var Zp=()=>Mn&&Zu&&!nc.mute&&Mn.state==="running";function bt(n,e,t,i,s="bandpass",r,o=0,a=or){if(!Zp())return;let l=Mn.createBufferSource(),c=Mn.createBiquadFilter(),h=Mn.createGain(),u=Mn.currentTime+o;l.buffer=Zu,l.loop=!0,c.type=s,c.frequency.setValueAtTime(n,u),r&&c.frequency.exponentialRampToValueAtTime(r,u+t),c.Q.value=e,h.gain.setValueAtTime(i,u),h.gain.exponentialRampToValueAtTime(5e-4,u+t),l.connect(c).connect(h).connect(a),l.start(u,Math.random()*.5),l.stop(u+t)}function De(n,e,t,i,s=0,r="sine",o=or){if(!Zp())return;let a=Mn.createOscillator(),l=Mn.createGain(),c=Mn.currentTime+s;a.type=r,a.frequency.setValueAtTime(n,c),a.frequency.exponentialRampToValueAtTime(e,c+t),l.gain.setValueAtTime(i,c),l.gain.exponentialRampToValueAtTime(5e-4,c+t),a.connect(l).connect(o),a.start(c),a.stop(c+t)}var u1={},Ii=Math.random,ks=(n,e)=>{let t=performance.now();return t-(u1[n]||0)<e?!0:(u1[n]=t,!1)},Me={throw:n=>{bt(700,.8,.16,.34*n,"bandpass",2300),Ii()<.3&&De(700+Ii()*300,1150,.07,.07*n,0,"triangle")},splat:n=>{ks("sp",35)||(bt(1300,.6,.13,.7*n,"lowpass",300),De(260,90,.1,.32*n,0,"triangle"))},puff:n=>{ks("pf",50)||bt(900,.5,.09,.26*n,"lowpass",300)},brick:n=>{ks("br",45)||(bt(420,.7,.17,.5*n,"lowpass",130),De(130,60,.1,.25*n))},hurt:n=>{ks("hu",110)||De(780+Ii()*380,420,.13,.2*n,0,"sawtooth")},squeal:n=>{if(ks("sq",260))return;let e=900+Ii()*300;for(let t=0;t<4;t++)De(e*(t%2?1.25:1),e*(t%2?1:1.3),.08,.14*n,t*.08,"sawtooth")},ready:()=>De(1320,1320,.06,.2,0,"triangle"),perfect:()=>{De(1320,1980,.1,.2,0,"square"),bt(1600,.8,.2,.35,"bandpass",4200)},dodge:n=>{bt(1200,1.5,.22,.3*n,"bandpass",4800),De(880,1760,.14,.16*n,.02,"triangle")},tag:n=>De(500+n*7,520+n*7,.07,.22,0,"square"),freeze:n=>{[1568,2093,2637,3136,3951].forEach((e,t)=>De(e,e*1.01,.34,.09*n,t*.035,"triangle")),bt(5200,2,.35,.28*n,"highpass"),De(170,65,.2,.4*n)},burst:n=>{bt(3300,1,.3,.5*n,"highpass",6e3),[784,988,1319].forEach((e,t)=>De(e,e,.2,.13*n,.05+t*.07,"triangle"))},wiggle:n=>De(300+Ii()*160,480,.06,.16*n,0,"square"),dash:n=>{bt(500,.7,.34,.3*n,"bandpass",1900)},bowl:n=>{De(210,60,.16,.5*n,0,"square"),De(520,1200,.22,.13*n,.05,"triangle")},shove:n=>{De(120,55,.22,.6*n),bt(1700,1,.4,.22*n,"bandpass",700)},splash:n=>{bt(850,.5,.7,.75*n,"lowpass",190),bt(2600,.6,.4,.3*n,"bandpass",900)},fall:n=>De(1500,260,.6,.15*n,0,"triangle"),shotgun:n=>{bt(1500,.4,.34,1*n,"lowpass",110),De(170,38,.24,.8*n,0,"square"),bt(2600,3,.05,.3*n,"bandpass",1500,.28),bt(2e3,3,.05,.3*n,"bandpass",2700,.38)},minigun:n=>{ks("mg",48)||(bt(1900,.6,.07,.5*n,"lowpass",400),De(230,80,.06,.3*n,0,"square"))},bazooka:n=>{bt(420,.6,.55,.7*n,"bandpass",1800),De(95,48,.3,.5*n)},grenade:n=>{Me.throw(n),De(1900,1900,.03,.12*n,0,"square")},tink:n=>De(1350,900,.07,.15*n,0,"triangle"),flame:n=>{ks("fl",90)||bt(520+Ii()*200,.5,.24,.32*n,"lowpass",260)},saw:(n,e)=>{if(ks("sw",60))return;let t=e?74:104;De(t,t*1.12,.085,.34*n,0,"sawtooth"),De(t*2.02,t*2.3,.085,.15*n,0,"square"),e&&bt(1700,1,.07,.3*n)},katana:n=>{bt(2400,2.5,.17,.5*n,"bandpass",6500),De(2300,3300,.16,.06*n,.02)},deflect:n=>{[1870,2790,4100].forEach(e=>De(e,e*.99,.4,.09*n,0,"triangle"))},boom:n=>{bt(900,.3,.95,1.1*n,"lowpass",55),De(115,26,.65,.95*n),bt(3400,.6,.13,.5*n,"highpass")},slice:n=>{bt(1500,1,.1,.7*n,"bandpass",380),De(210,55,.16,.4*n,.04,"square")},shatter:n=>{for(let e=0;e<9;e++)De(1700+Ii()*2700,1300+Ii()*1600,.13+Ii()*.2,.08*n,Ii()*.22,"triangle");bt(3800,.8,.45,.7*n,"highpass",7e3),De(140,45,.2,.5*n,0,"square")},ding:()=>{De(1568,1568,.5,.2,0,"triangle"),De(2349,2349,.6,.12,.06,"triangle")},boing:n=>De(170,660,.3,.24*n,0,"triangle"),crate:n=>De(330,660,.12,.12*n,0,"triangle"),take:n=>[659,880,1175].forEach((e,t)=>De(e,e,.1,.16*n,t*.06,"square")),cock:n=>{bt(2100,3,.05,.4*n),bt(2900,3,.06,.4*n,"bandpass",1900,.11)},dry:n=>De(330,160,.16,.2*n,0,"square"),empty:()=>{ks("em",160)||De(210,170,.07,.15,0,"square")},load:()=>De(520,700,.05,.07,0,"triangle"),shield:n=>De(420,980,.22,.18*n,0,"sine"),count:n=>De(n?523:1047,n?523:1047,n?.14:.5,.28,0,"square"),warn:()=>{for(let n=0;n<3;n++)De(700,520,.2,.2,n*.27,"square")},crack:()=>{bt(700,.4,1.1,.9,"lowpass",70);for(let n=0;n<6;n++)bt(2500+Ii()*2e3,2,.05,.5,"bandpass",900,Ii()*.5)},ko:n=>{let e=[523,659,784,1047,1319];for(let t=0;t<Math.min(5,n+1);t++)De(e[t],e[t],.13,.18,t*.07,"square")},win:()=>[523,659,784,1047,784,1047,1319].forEach((n,e)=>{De(n,n,.22,.2,e*.12,"square"),De(n/2,n/2,.22,.16,e*.12,"triangle")}),lose:()=>[392,370,349,262].forEach((n,e)=>De(n,e===3?170:n*.97,e===3?.9:.28,.18,e*.28,"sawtooth")),click:()=>De(600,800,.05,.12,0,"triangle")},bT=[[40,40,0,40,43,0,45,0],[40,40,0,40,47,0,45,43],[36,36,0,36,40,0,43,0],[38,38,0,38,42,0,45,47]],wT=[64,67,71,67,69,67,64,62,64,0,67,71,74,71,69,67],Yu=n=>440*2**((n-69)/12);function d1(n=0,e=!1){if(!Zp()||!nc.music){Ma=0;return}let t=Mn.currentTime,i=60/(e?158:146)/2;for(Ma<t&&(Ma=t+.05);Ma<t+.14;){let s=Ma-t,r=tc%8,o=(tc>>3)%4,a=bT[o][r],l=e?-3:0;if(a&&De(Yu(a+l),Yu(a+l)*.995,i*.9,.55,s,e?"sawtooth":"square",rr),r%4===0&&De(135,42,.13,1,s,"sine",rr),r%4===2&&bt(1900,.6,.11,.6,"bandpass",900,s,rr),(n>.3||r%2)&&bt(7500,1,.035,.3,"highpass",void 0,s,rr),(tc>>5)%2||n>.6){let c=wT[(tc+MT)%16];c&&De(Yu(c+l+(o===2?-4:0)),Yu(c+l+(o===2?-4:0)),i*.8,.22,s,"square",rr)}tc++,Ma+=i}}Object.assign(Me,{catch:(n,e)=>{bt(900,1,.09,.5*n,"bandpass",400),De(620+e*110,930+e*165,.13,.26*n,0,"square")},reach:n=>bt(1500,1.2,.1,.14*n,"bandpass",700),fake:n=>{bt(800,1,.12,.2*n,"bandpass",500),De(520,380,.09,.1*n,0,"triangle")},horn:()=>{for(let n of[196,247,294])De(n,n*.99,.7,.13,0,"sawtooth")},squish:n=>{bt(500,.6,.3,.6*n,"lowpass",90),De(300,55,.32,.4*n,0,"square"),De(900,1500,.16,.12*n,.34,"triangle")},cannon:n=>{bt(700,.3,.8,1.1*n,"lowpass",50),De(90,28,.5,1*n)},board:n=>{bt(300,.8,.16,.6*n,"lowpass",90),De(110,60,.12,.4*n)},fish:n=>{De(700,1100,.07,.18*n,0,"triangle"),De(1100,1500,.07,.14*n,.06,"triangle")},fishup:n=>De(300,760,.12,.12*n,0,"sine"),lead:n=>(n?[659,880,1047]:[523,440,349]).forEach((e,t)=>De(e,e,.16,.22,t*.13,"square")),cold:()=>[1568,1319,1047,784].forEach((n,e)=>De(n,n*.98,.3,.14,e*.1,"triangle")),join:()=>[523,784].forEach((n,e)=>De(n,n,.12,.16,e*.09,"triangle"))});var x1=window.__relays||["wss://mqtt.eclipseprojects.io:443/mqtt","wss://public:public@public.cloud.shiftr.io:443","wss://broker.emqx.io:8084/mqtt","wss://broker.hivemq.com:8884/mqtt","wss://test.mosquitto.org:8081/mqtt"],ST=18e4,y1=6e5,TT=1800,Bs=n=>`last-floe/v16/${n}/`,ba=[],Xt={},wa=new Map,p1,ic=0,$p=0,_1=0,Jp=!1,v1=new Set,M1=()=>{},m1=()=>v1.forEach(n=>n()),Jr=()=>ba.filter(n=>n.connected),ET=()=>p1||=new Promise((n,e)=>{let t=document.createElement("script");t.src="js/mqtt.min.js?v=1",t.onload=n,t.onerror=()=>{p1=null,e()},document.head.append(t)});async function b1(){if(!ba.length){try{await ET()}catch{setTimeout(b1,2e3);return}ba.length||(ba=x1.map(n=>{let e=window.__relays||n.includes("shiftr"),t=new URL(n),i=t.username?{username:t.username,password:t.password}:{};t.username=t.password="";let s=window.mqtt.connect(t.href,{...i,protocolVersion:e?4:5,clean:!0,keepalive:20,reconnectPeriod:1500,connectTimeout:8e3,queueQoSZero:!1,clientId:"lf"+Math.random().toString(36).slice(2,14)});return s.on("connect",()=>{Xt.code&&w1(s)}),s.on("error",()=>{}),s.on("message",(r,o)=>{if(r.endsWith("/f")){let u=r.split("/")[3];if(Xt.code&&r.startsWith(Bs(Xt.code))&&u!==Xt.pid&&o.length<3e3)try{M1(u,JSON.parse(o.toString()))}catch{}return}let a=Xt.code,l=r.split("/")[3];if(!a||!r.startsWith(Bs(a))||l===Xt.pid)return;if(!o.length){wa.delete(l)&&m1();return}if(o.length>9e3)return;let c;try{c=JSON.parse(o.toString())}catch{return}if(!c||typeof c.p!="object"||!c.p||c.p.pid!==l||!Number.isFinite(c.t))return;let h=wa.get(l);h&&c.t<=h.t||(wa.set(l,{p:c.p,t:c.t,at:h?Date.now():Math.min(Date.now(),Math.max(c.t,Date.now()-y1))}),m1())}),s}))}}function w1(n){n.subscribe(Bs(Xt.code)+"+/f",{qos:0}),n.subscribe(Bs(Xt.code)+"+",{qos:0},e=>{!e&&!ic&&(ic=Date.now())}),$u([n])}function $u(n=Jr()){if(!Xt.code||!Xt.pid)return;$p=Math.max($p+1,Date.now()),_1=Date.now();let e=JSON.stringify({t:$p,p:Xt});for(let t of n)t.publish(Bs(Xt.code)+Xt.pid,e,{qos:0,retain:!0,...t.options.protocolVersion===5?{properties:{messageExpiryInterval:TT}}:{}})}function AT(){Jp||(Jp=!0,setTimeout(()=>{Jp=!1,$u()},4))}setInterval(()=>{Xt.code&&Date.now()-_1>2500&&$u()},1e3);var g1=0;document.addEventListener("visibilitychange",()=>{if(document.hidden){g1=Date.now();return}Date.now()-g1>6e3?ba.forEach(n=>{try{n.connected?n.stream.destroy():n.reconnect()}catch{}}):$u()});b1();var Os={fast(n){if(!Xt.code||!Xt.pid)return;let e=JSON.stringify(n);for(let t of Jr().slice(0,3))t.publish(Bs(Xt.code)+Xt.pid+"/f",e,{qos:0})},onFast:n=>{M1=n},ready:Promise.resolve(!0),live:()=>!0,up:()=>Jr().length>0,connected:()=>Jr().length>0&&ic>0&&Date.now()-ic>2500,relays:()=>Jr().length,status:()=>x1.map((n,e)=>[new URL(n).hostname,!!ba[e]?.connected]),onChange:n=>v1.add(n),publish(n){let e=Xt.code;if(e&&"code"in n&&n.code!==e)for(let t of Jr())t.publish(Bs(e)+Xt.pid,"",{qos:0,retain:!0}),t.unsubscribe([Bs(e)+"+",Bs(e)+"+/f"]);Object.assign(Xt,n);for(let t in Xt)Xt[t]===null&&delete Xt[t];Xt.code!==e?(wa.clear(),ic=0,Xt.code&&Jr().forEach(w1)):Xt.code&&AT()},age:n=>{let e=wa.get(n);return e?Date.now()-e.at:1e9},peers:()=>{let n=Date.now();return[...wa.values()].filter(e=>n-e.at<(e.p.g?.ph==="lobby"?y1:ST)).map(e=>e.p)}};var S1=Object.keys(kn),T1=Object.keys(Ns),zi=n=>Math.round(n*100),E1=["frozen","dead","out","fell"],A1=["stun","burn","safe","catchT","firing","dash","flat"];function C1(n){let e=0,t=0,i=[],s={},r={};return{send(o){for(let l of n.out.splice(0))i.push({t:o,m:[++e,...l]});i=i.filter(l=>o-l.t<.5);let a={r:n.round,q:++t,p:n.P.filter(l=>l.mine).map(l=>[l.i,zi(l.x),zi(l.z),zi(Math.max(-2,l.y)),zi(l.vx),zi(l.vz),zi(l.yaw),E1.reduce((c,h,u)=>c|(l[h]?1<<u:0),0)|A1.reduce((c,h,u)=>c|(l[h]>0?16<<u:0),0),Math.round(l.chill),Math.round(l.hp),zi(l.chg),l.ammo,l.gun?S1.indexOf(l.gun)+1:0,Math.round(l.gunN*10),l.pows.map(c=>[T1.indexOf(c.k),c.n,Math.round(c.t)]),zi(l.thaw),l.saver??-1,Math.round(l.deadT*10),l.hot]),m:i.map(l=>l.m)};return t%8===0&&(a.c=n.C.map(l=>l.h).join("")),n.host&&(a.h={cl:zi(n.clock),wt:zi(n.wait),ov:zi(n.over>0?n.over:0),w:n.winner??-1,mt:n.match?1:0,sc:n.score,wi:n.wins,x:n.X.map(l=>[l.k,l.x,l.z]),...n.mode==="fish"?{f:n.fish.map(l=>[l.id,l.x,l.z]),pf:n.P.map(l=>l.fish),ld:n.lead,hd:zi(n.hold)}:{},...t%10===0?{st:n.P.map(l=>[l.kills,l.saves,l.deaths])}:{}}),a},recv(o,a,l){if(!a||!Number.isInteger(a.q)||!Array.isArray(a.p)||!Array.isArray(a.m))return;if(a.r!==n.round)return a.r;let c=a.q<=(r[o]??-1);if(c&&r[o]-a.q>40)r[o]=-1,s[o]=null;else if(c)return a.r;r[o]=a.q;let h=s[o]||=new Set;for(let u of a.m)if(!(!Array.isArray(u)||h.has(u[0]))){h.add(u[0]);try{e1(n,u.slice(1))}catch{}}h.size>600&&(s[o]=new Set([...h].slice(-200))),l&&!n.host&&a.h&&this.fromHost(a.h);for(let u of a.p){let f=n.P[u[0]];if(!f||f.mine||u.slice(1,14).some(K=>!Number.isFinite(K)))continue;let[,d,g,x,m,p,y,v,_,T,E,P,A,M,b,R,L,F,V]=u,O=E1.map((K,U)=>!!(v&1<<U));f.dead&&!O[1]?(f.x=d/100,f.z=g/100,f.yaw=y/100,f.out=!1,f.dead=!1,n.events.push({k:"arrive",i:f.i})):!f.dead&&O[1]&&n.events.push({k:"burst",i:f.i,by:-1,x:f.x,z:f.z,gone:!0}),O[0]&&!f.frozen&&n.events.push({k:"iced",i:f.i}),!O[0]&&f.frozen&&!O[1]&&n.events.push({k:"arrive",i:f.i}),[f.frozen,f.dead,f.out,f.fell]=O,A1.forEach((K,U)=>{let q=v&16<<U;K==="dash"?q?f.dash>0||(f.dash=.12):f.dash=0:f[K]=q?.2:0});let H=f.tx===void 0;f.age=0,f.tx=d/100,f.tz=g/100,f.ty=x/100,f.vx=m/100,f.vz=p/100,f.tyaw=y/100,H&&(f.x=f.tx,f.z=f.tz),f.dx=Math.sin(f.tyaw),f.dz=Math.cos(f.tyaw),f.chill=_,f.hits=_>=60?2:_>=12?1:0,f.hp=T,f.chg=E/100,f.ammo=P,f.gun=S1[A-1]||null,f.gunN=M/10,f.pows=(b||[]).map(([K,U,q])=>({k:T1[K],n:U,t:q})),f.thaw=R/100,f.saver=L,f.deadT=F/10,f.hot=V}return typeof a.c=="string"&&a.c.length===n.C.length&&n.C.forEach((u,f)=>{let d=+a.c[f];for(;!u.solid&&u.h>d;)u.h--,n.events.push({k:"brick",x:u.x,z:u.z,y:(u.h+.5)*.375,ux:0,uz:0,a:u.a})}),a.r},fromHost(o){Math.abs(n.clock-o.cl/100)>.2&&(n.clock=o.cl/100),(o.wt>0!=n.wait>0||Math.abs(n.wait-o.wt/100)>.4)&&(n.wait=o.wt/100),n.wins=o.wi,n.mode!=="freeze"&&(n.score=o.sc),o.ov>0&&!n.over&&zp(n,o.w,!!o.mt);let a=n.X.length;if(n.X=o.x.filter(l=>kn[l[0]]||Ns[l[0]]).map(([l,c,h])=>n.X.find(u=>u.x===c&&u.z===h)||{k:l,x:c,z:h,t:0}),(n.X.length!==a||n.X.some(l=>!l.seen))&&(n.X.forEach(l=>{l.seen=1}),n.events.push({k:"crate",x:0,z:0})),o.f){for(let[l,c,h]of o.f)n.fish.some(u=>u.id===l)||n.events.push({k:"fishup",x:c,z:h});n.fish=o.f.map(([l,c,h])=>n.fish.find(u=>u.id===l)||{id:l,x:c,z:h,t:0}),o.pf.forEach((l,c)=>{l>n.P[c].fish&&n.events.push({k:"fish",i:c}),n.P[c].fish=l}),o.ld!==n.lead&&o.ld>=0&&n.events.push({k:"lead",t:o.ld}),n.lead=o.ld,n.hold=o.hd/100}o.st&&o.st.forEach((l,c)=>{[n.P[c].kills,n.P[c].saves,n.P[c].deaths]=l})}}}function Kp(n,e,t,i){n.host=i,n.P.forEach((s,r)=>{let o=e[r]?e[r]===t:i;s.bot=!e[r],o&&!s.mine&&(s.tx=void 0,s.kb=s.stun=s.catchT=s.flat=0,s.y=Math.max(0,s.y),s.brain||={t:0,mx:0,mz:0,side:1,st:0}),s.mine=o})}var de=n=>document.getElementById(n),{hypot:fn,sin:ft,cos:Dn,atan2:Ra,min:Ot,max:gt,abs:dr,PI:rn}=Math,ae=Math.random,oe=()=>ae()-.5,Tn=(n,e=0,t=1)=>Ot(t,gt(e,n)),pr=n=>n[ae()*n.length|0],N1=n=>n*n*(3-2*n),fi=(n,e)=>{try{return e===void 0?localStorage.getItem("pi-brawl-"+n):localStorage.setItem("pi-brawl-"+n,e)}catch{return null}},lc=matchMedia("(prefers-reduced-motion:reduce)").matches;As.push({id:"brawl",name:"Snowbrawl",shape:"circle",hole:0,rocks:[],sky:"day"});var ju=As.length-1,F1=["day","dusk","night"],nm=["Captain Cod","Waddles","Pebble","Big Tuna","Flipper","Sir Slips"],cc=["Frost","Ember"],Pa=["#4fc3ff","#ff8a4c"],hc=["You",...nm.slice(1)],Aa=[{h:"beanie",p:"stripe"},{h:"cowboy"},{h:"viking"},{h:"pirate"},{h:"phones",p:"dots"},{h:"chef",p:"check"}],xr=["#fff3b0","#ffc53a","#ff8a1f","#f2541b","#5a4a44"].map(n=>new me(n)),Hs=["#3a3a40","#6b6b72","#8d8f96"].map(n=>new me(n)),oc=new me("#a5ecff"),k1=new me("#d0121b"),Qp=new me("#ffd83d"),uR=new me("#20242c"),G=null,xn=[],He=0,Vt={mode:fi("mode")||"freeze",uv:fi("uv")==="1",skill:+(fi("skill")??1),map:fi("map")||"bay"},Pt=!0,no=!1;var rc=0,Gs=0,ef=0;var mr=0,jp=0,ar=null,cr=()=>!Pt&&G.P[He]?.team===1?-1:1,io=Xi,xe={mx:0,mz:0,dash:!1,hold:!1,aim:null,tap:0},im=new Hn(.5,.6,40).rotateX(-rn/2),B1=new Hn(.52,.7,40).rotateX(-rn/2),O1=new hn(.96,.13),G1=new hn(.9,.075).translate(.45,0,0),em=Pa.map(n=>nt.basic(n)),Ca=nt.basic("#ffffff"),V1=nt.basic("#0b2b3c"),sm=["#4fdc6a","#ffc53a","#f0382c"].map(n=>nt.basic(n)),H1=nt.basic("#ffe27a"),rm=nt.basic("#ffffff"),W1=new lt(.95,22,16),X1=new Hn(1,1.85,26,1,rn/2-1.25,2.5).rotateX(-rn/2).scale(1,1,-1);rm.opacity=.75;var om=nt.basic("#ffffff"),tf=nt.basic("#ffc51f"),nf=nt.basic("#9db4bf"),q1=nt.basic("#7be8ff"),CT=()=>new Hn(.84,1,48,1,rn/2,-rn*2).rotateX(-rn/2),Y1=nt.basic("#7be8ff");function Z1(n,e){let t=n%2,i=new da(t?5:1,e),s={i:n,team:t,k:i,blob:tx(),ph:ae()*6,th:9,rec:0,x:0,z:0,px:0,pz:0,tum:0,die:null,ice:0,sw:9,hop:0};i.fx="";{let o=i.p.all[1];o.visible=!1,s.feet=new St,s.feet.scale.copy(o.scale),o.parent.add(s.feet),s.foot=s1(o.geo).map(a=>{let l=Tt(a,o.mat,{receive:!0});return l.base=o.mat,s.feet.add(l),i.p.all.push(l),l}),s.hat=e.h&&e.h!=="none"?i.p.all[9]:null,Object.assign(s,{fx:0,fz:0,fvx:0,fvz:0,lx:0,lz:0,ax:0,az:0,shk:0,fk:0,hatT:0,sqz:0})}let r=(o,a=i.p.g)=>(a.add(o),o);s.block=r(Fp()),s.block.position.y=as.H/2-.03,s.waist=r(kp()),s.waist.position.y=.33,s.lumps=r(Bp(),i.p.tilt),s.guns={},s.hand=r(new St),s.kick=r(new St,s.hand);for(let o in Op){let a=s.guns[o]=r(Tt(va[o],nt.steel,{cast:!0}),s.kick);a.scale.setScalar(o==="bazooka"||o==="flame"?1.1:1.22),o==="minigun"&&(s.barrels=r(Tt(va.barrels,nt.steel,{cast:!0}),a)),a.visible=!1}s.ball=r(Tt(qi,nt.snow,{cast:!0})),s.flash=r(Tt(Hp,H1,{order:6}),s.kick),s.flash.visible=!1,s.bubble=r(Tt(W1,nt.shell,{order:5})),s.bubble.position.y=.75,s.swish=r(Tt(X1,rm,{order:5})),s.swish.position.y=.75,s.tag=Jn(new St),s.ring=Tt(n===He?B1:im,em[t],{order:2}),s.ring.position.y=.02,s.bar=new St,s.bar.add(Tt(O1,V1,{order:7})),s.fill=Tt(G1,sm[0],{order:8}),s.fill.position.set(-.45,0,.01),s.bar.add(s.fill),s.am=new St;for(let o=0;o<3;o++){let a=Tt(qi,nt.snow);a.scale.setScalar(.085),a.position.x=(o-1)*.22,s.am.add(a)}s.fish=new St;for(let o=0;o<6;o++){let a=Tt(qu,nt.prop,{cast:!0});a.position.y=o*.2,a.rotation.set(0,o*2.1,rn/2*0),s.fish.add(a)}return s.tag.add(s.ring,s.bar,s.am,s.fish),Qe.add(s.blob),s.arcT=new Ne(new Hn(1.62,1.78,72,1,rn/2,-rn*2).rotateX(-rn/2),q1),s.arcT.position.y=.03,s.arcT.renderOrder=3,s.arcT.visible=!1,Qe.add(s.arcT),s.arcC=new Ne(CT(),om),s.arcC.renderOrder=3,s.arcC.visible=!1,Qe.add(s.arcC),s}function $1(n){n.k.dispose(),yn(n.tag),yn(n.blob),Qe.remove(n.blob,n.arcT,n.arcC),n.arcC.geometry.dispose(),n.arcT.geometry.dispose()}function Ju(n){let e=n.k;n.die=null,n.tum=0,e.scared=0,e.big=e.bigTo=1,e.spin=0,e.lie=0,e.sq=.3,e.dizzy=0,e.cheer=0,e.moodT=0,e.dk=0,e.fx="x",e.effect(""),e.p.head.position.set(0,.925,0),e.show(!0),n.blob.visible=!0,n.hat&&(n.hat.visible=!0),n.hatT=0,e.floating=!1,e.y=0,n.sqz=0}function Ku(n,e=0,t=0){if(!n.hat||!n.hat.visible)return;n.hat.visible=!1,n.hatT=5;let i=Jn(Tt(n.hat.geo,n.hat.mat,{cast:!0,mirror:!0}));i.position.set(n.k.x,n.k.y+1,n.k.z),cs.push({o:i,kind:"hat",vx:e*4+oe()*2,vy:5+ae()*2,vz:t*4+oe()*2,rx:4+ae()*5,rz:oe()*8,t:0,life:4.6,sc:1.2,low:-.32})}var R1=n=>n.k.p.all.forEach(e=>{e.mat=nt.char}),cs=[],hr=[],jr=[],eo=[],Sa=new Map;function Ws(n,e,t,i,s,r,o,a=2.2,l=1){let[c,h]=Wu[n],u=cs.filter(g=>g.kind===n);u.length>28&&(yn(u[0].o),cs.splice(cs.indexOf(u[0]),1));let f=Jn(Tt(c,h,{cast:n!=="shard"&&n!=="casing",order:n==="shard"?3:0}));f.position.set(e,t,i),f.scale.setScalar(l),f.rotation.set(ae()*6,ae()*6,0);let d={o:f,kind:n,vx:s,vy:r,vz:o,rx:oe()*16,rz:oe()*16,t:0,life:a,sc:l,low:n==="brick"?.13:n==="shard"?.1:.05};return cs.push(d),d}function Ta(n,e,t,i=ec,s=14){if(fn(n,e)+t*.4>G.R)return;let r=Jn(Tt(i===ec?Wp:Xp,i,{order:1}));r.position.set(n,.006+hr.length%9*7e-4,e),r.rotation.y=ae()*6,hr.push({o:r,size:t,t:0,life:s}),hr.length>26&&yn(hr.shift().o)}var J1=new Nn(.035,.035,1),K1=new It({color:"#fff0a8",toneMapped:!1});function RT(n){let e=fn(n.X-n.x,n.Z-n.z);if(e<.4)return;let t=Jn(Tt(J1,K1));t.position.set((n.x+n.X)/2,.78,(n.z+n.Z)/2),t.rotation.y=Ra(n.X-n.x,n.Z-n.z),t.scale.z=e,jr.push({o:t,t:.05}),jr.length>26&&yn(jr.shift().o)}function PT(n){cs=cs.filter(e=>{e.t+=n;let t=e.o.position;if(e.t>e.life)return yn(e.o),!1;e.vy-=15*n,t.x+=e.vx*n,t.y+=e.vy*n,t.z+=e.vz*n,e.o.rotation.x+=e.rx*n,e.o.rotation.z+=e.rz*n;let i=fn(t.x,t.z)<G.R;if(t.y<e.low&&i&&e.vy<0&&(t.y=e.low,e.vy=e.vy<-2?-e.vy*.36:0,e.vx*=.7,e.vz*=.7,e.rx*=.5,e.rz*=.5,e.flat&&(e.rx=e.rz=0,e.o.rotation.set(0,e.o.rotation.y,0))),t.y<-.5&&!i)return Mi(t.x,t.z),yn(e.o),!1;let s=Ot(1,(e.life-e.t)*3);return e.o.scale.setScalar(gt(.01,s*e.sc)),!0}),hr=hr.filter(e=>(e.t+=n,e.t>e.life||fn(e.o.position.x,e.o.position.z)>G.R?(yn(e.o),!1):(e.o.scale.setScalar(e.size*Ot(1,.3+e.t*7)*Ot(1,(e.life-e.t)*1.5)),!0))),jr=jr.filter(e=>(e.t-=n)>0||(yn(e.o),!1))}var sf=(n,e,t=14,i=.9,s=1)=>{for(;t--;)Ws("shard",n+oe()*.8,i+oe(),e+oe()*.8,oe()*9*s,2+ae()*5.5*s,oe()*9*s,1.6+ae(),.5+ae()*.9)},ui=(n,e,t,i=16,s=3)=>{for(;i--;)st(n,e,t,oe()*s*1.6,ae()*s,oe()*s*1.6,.1+ae()*.17,.3+ae()*.35)};function IT(n,e,t){for(let i=0;i<46;i++){let s=ae()*6.28,r=ae()**.5*t*.5;st(n+Dn(s)*r*.4,.4+ae()*.5,e+ft(s)*r*.4,Dn(s)*r*3.4,1+ae()*5,ft(s)*r*3.4,.5+ae()*.75,.22+ae()*.35,xr[i%4],2)}for(let i=0;i<20;i++)st(n+oe()*t*.7,.6+ae(),e+oe()*t*.7,oe()*2,2+ae()*2.4,oe()*2,.6+ae()*.6,.8+ae()*.7,Hs[i%3],-1)}var ur=new z,am=(n,e,t)=>(ur.set(n,e,t).project(un),[(ur.x+1)/2*innerWidth,(1-ur.y)/2*innerHeight,ur.z<1]);function wn(n,e,t,i,s="#fff",r=26){if(Pt)return;let o=document.createElement("b");o.textContent=n,o.style.cssText=`color:${s};font-size:${r}px`,de("pops").append(o),eo.push({d:o,x:e,y:t,z:i,t:0,tilt:oe()*16}),eo.length>9&&eo.shift().d.remove()}function zT(n){eo=eo.filter(e=>{if(e.t+=n,e.t>.95)return e.d.remove(),!1;let[t,i]=am(e.x,e.y+e.t*.9,e.z),s=e.t<.14?.3+e.t*7.5:1+.35*Math.exp(-(e.t-.14)*16);return e.d.style.transform=`translate(${Tn(t,60,innerWidth-60)}px,${Tn(i,130,innerHeight-40)}px) translate(-50%,-50%) rotate(${e.tilt}deg) scale(${s})`,e.d.style.opacity=Ot(1,(.95-e.t)*4),!0})}var fr=(n,e)=>{let t=Pt?{x:0,z:3}:G.P[iy()];return Pt?0:Tn(1.15-fn(n-t.x,e-t.z)/17,.16,1)},LT={sea:["{b} sent {a} for a swim","{a} took the polar plunge, thanks to {b}","{b} returned {a} to the ocean"],blast:["{b} turned {a} into confetti","{a} caught {b}\u2019s rocket science","{b} gave {a} flying lessons"],shot:["{b} ventilated {a}","{a} is now mostly holes. {b} did it","{b} filled {a} with lead"],burn:["{b} served {a} medium rare","{a} was roasted by {b}","{b} preheated {a}"],slice:["{b} took a little off the top of {a}","{a} lost their head over {b}","{b} julienned {a}"],shatter:["{b} made {a} into crushed ice","{a} went to pieces. Blame {b}","{b} dropped {a} on the rocks"],flat:["{b} fed {a} to the Zamboni","{a} got resurfaced. Nice work, {b}","{b} left {a} in the driver\u2019s path"],freeze:["{b} chilled {a}","{b} put {a} on ice","{a} is a {b} popsicle"]},DT={flat:"{a} lost to the Zamboni",freeze:"{a} froze solid",sea:"{a} slipped into the sea",blast:"{a} blew up",burn:"{a} overcooked it"},UT=["","","Double trouble!","Triple chill!","Ice cold!","Unstoppable!"],NT=["","","Double kill!","Triple kill!","Fowl play!","Birdemic!"];function Q1(n,e,t){if(Pt)return;let i=o=>o===He?"you":hc[o],s=o=>o[0].toUpperCase()+o.slice(1),r=document.createElement("div");for(r.textContent=s((t<0?DT[n]||"{a} is out":pr(LT[n])).replace("{a}\u2019s",i(e)+"\u2019s").replace("{a}",i(e)).replace("{b}\u2019s",t===He?"your":i(t)+"\u2019s").replace("{b}",i(t))).replace("you is","you are").replace("You is","You are").replace("You was","You were"),r.style.borderColor=Pa[t<0?1-e%2:t%2],de("feed").append(r);de("feed").children.length>3;)de("feed").firstChild.remove();setTimeout(()=>r.remove(),3400)}var P1=0;function Yi(n,e="",t="#fff",i=1.4){if(Pt)return;let s=de("banner");s.innerHTML="";let r=document.createElement("b"),o=document.createElement("span");r.textContent=n,r.style.color=t,o.textContent=e,s.append(r,o),s.className="",s.offsetWidth,s.className="go",clearTimeout(P1),P1=setTimeout(()=>{s.className=""},i*1e3)}var Xn=n=>{if(!Pt)try{navigator.vibrate?.(n)}catch{}},On=(n,e,t)=>{lc||(ef=gt(ef,n*(Pt?.5:fr(e,t))))};function j1(n){!Pt&&gr<ac.length&&n.k===ac[gr][1]&&(n.i===He||n.by===He)&&ac[gr][2](n)&&ry();let e=G.P[n.i],t=xn[n.i],i=xn[n.by],s=e?fr(e.x,e.z):n.x!==void 0?fr(n.x,n.z):1,r=n.i===He&&!Pt;switch(n.k){case"throw":if(t.th=0,t.perf=0,Me.throw(s*(.6+.4*n.c)),n.perfect){r&&(Me.perfect(),Xn(15),n.lv||wn("Perfect!",e.x,2.1,e.z,"#ffd83d",24));for(let o=0;o<12;o++)st(e.x,1.1,e.z,oe()*5,1+oe()*3,oe()*5,.1,.3,Qp,1)}n.big&&t.k.bonk(3);break;case"splat":ui(n.x,n.y,n.z,n.big?40:20,n.big?5:3),Me.splat(s),On(n.big?.35:.1,n.x,n.z),n.big&&wn("Wham!",n.x,1.9,n.z,"#fff",34);break;case"puff":ui(n.x,n.y,n.z,n.big?34:9,n.big?4.5:2),Me.puff(s);break;case"plop":Mi(n.x,n.z);break;case"charge":break;case"reach":t.rc=.34,Me.reach(s);break;case"catch":t.k.bonk(5),t.th=9,Me.catch(s,n.lv),ui(e.x,1,e.z,14,3);for(let o=0;o<10;o++)st(e.x,1,e.z,oe()*5,1+oe()*3,oe()*5,.11,.35,Qp,1);(r||n.by===He||s>.7)&&wn(n.lv>1?"Rally \xD7"+n.lv+"!":"Caught!",e.x,2.2,e.z,"#ffd83d",26+n.lv*4),r&&(Xn(30),Gs=.08);break;case"fake":t.fk=.3,Me.fake(s),r&&wn("Fake!",e.x,2.1,e.z,"#fff",20);break;case"cannon":{Me.cannon(s),On(.5,e.x,e.z);let o=Wt.cannons[n.n];if(o){o.kick=1,o.yaw=Ra(n.ux,n.uz);let a=o.position.x+n.ux*1.4,l=o.position.z+n.uz*1.4;for(let c=0;c<26;c++)st(a,1,l,n.ux*(2+ae()*7)+oe()*3,oe()*3+1,n.uz*(2+ae()*7)+oe()*3,.4+ae()*.5,.6,c%4?Hs[2]:xr[c%3],-.5)}r&&Xn(80);break}case"horn":Me.horn(),Yi("Zamboni!","Clear the lane","#ffc51f",1.3);break;case"flat":t.sqz=1.3,Me.squish(s),On(.3,e.x,e.z),ui(e.x,.2,e.z,20,4),wn("Squish!",e.x,1.4,e.z,"#ffd83d",32),Ku(t),r&&Xn([50,30,80]);break;case"cold":Me.cold(),Yi("Deep cold!","Only teammates can thaw you now","#9fe8ff",2);break;case"board":Me.board(s),ui(e.x,.5,e.z,8,2.5),t.k.bonk(6);break;case"fishup":Me.fishup(fr(n.x,n.z)*.7),ui(n.x,.2,n.z,6,2);break;case"fish":Me.fish(s*(r?1:.5)),r&&wn("+1",e.x,2.3,e.z,"#ffb03a",24);break;case"lead":{let o=n.t===so();Pt||Me.lead(o),Yi(o?"Hold on!":"Stop them!",cc[n.t]+" have ten fish",Pa[n.t],1.6);break}case"iced":t.ice=0;break;case"arrive":Ju(t);break;case"ready":r&&(Me.ready(),Xn(8));break;case"dodge":Me.dodge(s);for(let o=0;o<16;o++)st(e.x+oe(),.3+ae(),e.z+oe(),-e.dx*4+oe()*3,oe()*2,-e.dz*4+oe()*3,.12,.35,oc,0);r&&(Gs=.14,Xn(25)),(r||s>.7)&&wn("Dodged!",e.x,2.1,e.z,"#8ff0a8",28);break;case"clash":ui(n.x,n.y,n.z,26,5),Me.splat(s),On(.12,n.x,n.z),(n.a===He||n.b===He)&&wn("Blocked!",n.x,1.8,n.z,"#fff",26);break;case"hit":t.k.bonk(4+n.n*.16),t.pain=.12;{let o=2.4+n.n*.1;t.fvx+=(n.ux||0)*o,t.fvz+=(n.uz||0)*o}n.perfect&&Ku(t,n.ux,n.uz),n.by===He&&!Pt&&Me.tag(n.c??e.chill),Me.hurt(s),r&&(Xn(30),z1("#bfeeff")),(n.by===He||r)&&wn(n.perfect?"Smack!":String(n.n),e.x,1.8,e.z,n.perfect?"#ffd83d":"#fff",n.perfect?32:20);break;case"freeze":t.ice=0,Ku(t),t.k.scared=1,Me.freeze(s);for(let o=0;o<26;o++)st(e.x+oe()*1.3,ae()*1.8,e.z+oe()*1.3,oe()*2,ae()*2,oe()*2,.12,.7,oc,1);On(.22,e.x,e.z),Q1("freeze",n.i,n.by),t.shk=0,r?(Xn([60,30,60]),Yi("Frozen!",G.mode==="freeze"?"Tap fast to break out":"Back in a moment","#9fe8ff",2)):wn("Frozen!",e.x,2.2,e.z,"#9fe8ff",30),ey(n,n.combo),ty(n.by);break;case"burst":if(sf(n.x,n.z,12),Me.burst(s),n.gone)t.k.show(!1),t.blob.visible=!1;else{Ju(t),t.shk=1;for(let o=0;o<16;o++)st(n.x,.8,n.z,oe()*7,ae()*3,oe()*7,.09,.4,oc);n.by>=0&&wn("Thanks!",n.x,2.1,n.z,"#8ff0a8"),r&&Yi("Thawed out!","","#8ff0a8",.9)}break;case"wiggle":t.wig=.16,r&&(Me.wiggle(1),Xn(8));break;case"dash":Me.dash(s);for(let o=0;o<12;o++)st(e.x,.1,e.z,-e.dx*3+oe()*3,1+ae()*1.5,-e.dz*3+oe()*3,.16,.4);break;case"bowl":Me.bowl(s),t.k.bonk(12),t.tum=.001,ui(e.x,.6,e.z,14,3),On(.25,e.x,e.z),(n.by===He||r)&&wn(pr(["Strike!","Timber!","Bowled!"]),e.x,1.9,e.z,"#ffd83d",32),r&&Xn(50);break;case"shove":Me.shove(s),ui(e.x,.3,e.z,16,3),On(.18,e.x,e.z);break;case"fall":t.k.scared=1,t.tum=.001,Me.fall(s);break;case"splash":Mi(n.x,n.z),Mi(n.x,n.z),Me.splash(s),On(.2,n.x,n.z);break;case"brick":{let o=G.C.find(a=>a.x===n.x&&a.z===n.z);o&&Yp(o,o.h);for(let a=0;a<2;a++)Ws("brick",n.x+oe()*.4,n.y,n.z+oe()*.4,n.ux*(3+ae()*4)+oe()*3,2+ae()*3.5,n.uz*(3+ae()*4)+oe()*3,1.6+ae());ui(n.x,n.y,n.z,8,2.4),Me.brick(s);break}case"crash":Me.bowl(s*.7),On(.16,n.x,n.z),t.k.bonk(9);break;case"sink":{let o=G.C.find(a=>a.x===n.x&&a.z===n.z);o&&Yp(o,0);break}case"warn":Wl(n.R),Me.warn(),Yi("Ice is breaking!","Get inside the line","#ff8a4c",1.8);break;case"break":Wl(0),Hl(ju,Le.R,n.R,!0),Xl(tm()),n1(n.R),ql(G.X.map(o=>[0,o.x,o.z])),Me.crack(),On(.5,0,0),Xn([80,40,80]);break;case"crate":ql(G.X.map(o=>[0,o.x,o.z])),Me.crate(s*.6);break;case"take":if(sx(n.x,n.z),Me.take(s),kn[n.w]&&Me.cock(s),r){let o=kn[n.w]||Ns[n.w];Yi(o.name+"!","",kn[n.w]?"#ff6a5a":"#ffd83d",.9),Xn(25)}break;case"dry":Me.dry(s);{let o=Ws("casing",e.x,1,e.z,oe()*3,4,oe()*3);o.sc=2}break;case"empty":r&&Me.empty();break;case"load":r&&Me.load();break;case"shield":Me.shield(s),ui(e.x,1,e.z,10,3);break;case"unshield":wn("Shield down!",e.x,2,e.z);break;case"land":t.k.bonk(6),tp(e.x,e.z,0,0,8),t.tum&&(t.tum=0);break;case"fire":FT(n,e,t,s);break;case"shot":RT(n),n.wall&&ui(n.X,.8,n.Z,4,2),n.hit>=0&&jn(n.X,.85,n.Z,3,.6);break;case"deflect":Me.deflect(s);for(let o=0;o<8;o++)st(n.x,n.y,n.z,oe()*6,oe()*5,oe()*6,.09,.25,Qp);wn("Ting!",n.x,1.9,n.z,"#ffd83d");break;case"tink":Me.tink(s);break;case"boom":IT(n.x,n.z,n.R),Qd(n.x,n.z,n.R),Ta(n.x,n.z,n.R*1.1,Xu,9),Me.boom(s),On(.75,n.x,n.z),s>.6&&Xn(90),wn(pr(["Kaboom!","Boom!","Blammo!"]),n.x,2.1,n.z,"#ffd83d",36);break;case"hurt":(n.kx||n.kz)&&(t.fvx+=n.kx*.5,t.fvz+=n.kz*.5),(n.how!=="burn"||ae()<.1)&&(n.how!=="burn"?(t.k.bonk(5),ae()<.5&&jn(e.x,.8,e.z,n.how==="slice"?4:2,.5),Me.hurt(s)):Me.squeal(s)),r&&(z1("#ff2a2a"),ae()<.3&&Xn(20));break;case"chip":ae()<.3&&sf(e.x,e.z,1);break;case"kill":BT(n,e,t,s,r);break;case"spawn":Ju(t),t.hop=1,ui(e.x,.5,e.z,24,4),Me.boing(s),r&&Yi("Go!","","#fff",.6);break;case"count":if(Pt)break;Me.count(n.n),Yi(n.n?String(n.n):G.uv?"Get \u2019em!":"Snowball fight!","",n.n?"#fff":"#ffd83d",.8);break;case"over":QT(n);break}}function FT(n,e,t,i){let s=ft(e.yaw),r=Dn(e.yaw),o=n.w,a=Gp[o]||.9,l=e.x+s*(.4+a),c=e.z+r*(.4+a);if(o==="shotgun"){t.rec=1,t.fl=.06,Me.shotgun(i),On(.32,e.x,e.z),n.i===He&&Xn(40),setTimeout(()=>Ws("shellr",e.x,1,e.z,r*2+oe(),3.5,-s*2+oe(),1.6),260);for(let h=0;h<9;h++)st(l,.75,c,s*3+oe()*2,1+ae(),r*3+oe()*2,.32,.45,Hs[2],0)}else if(o==="minigun")t.rec=.4,t.fl=.035,t.spinB=30,Me.minigun(i),On(.04,e.x,e.z),ae()<.45&&Ws("casing",e.x+s*.3,.8,e.z+r*.3,r*3+oe(),3+ae()*2,-s*3+oe(),1.1);else if(o==="bazooka"){t.rec=1.2,Me.bazooka(i),On(.25,e.x,e.z);for(let h=0;h<22;h++)st(e.x-s*.7,1,e.z-r*.7,-s*(3+ae()*6)+oe()*2,oe()*2+1,-r*(3+ae()*6)+oe()*2,.4,.5,h%3?Hs[2]:xr[h%4],0)}else if(o==="grenade")t.th=0,Me.grenade(i);else if(o==="flame"){Me.flame(i);for(let h=0;h<3;h++){let u=6+ae()*4,f=e.yaw+oe()*.45;st(l,.72,c,ft(f)*u,.4+ae()*1.2,Dn(f)*u,.22+ae()*.55,.26+ae()*.2,xr[ae()*4|0],-1)}}else o==="saw"?(t.rec=.15+ae()*.2,Me.saw(i,n.any),n.any?(jn(l-s*.2,.8,c-r*.2,2,.8),On(.12,e.x,e.z)):ae()<.3&&st(e.x,1,e.z,oe(),1,oe(),.2,.4,Hs[2],0)):o==="katana"&&(t.sw=0,t.th=0,Me.katana(i))}function ey(n,e){n.by!==He||Pt||(e>1?(Yi((G.uv?NT:UT)[Ot(5,e)],"","#ffd83d",1),Me.ko(e)):Me.ko(0))}function ty(n){let e=xn[n];!e||n===He&&!Pt||ae()>.45||setTimeout(()=>{xn[n]===e&&G.P[n].kills&&_n(G.P[n])&&!e.die&&e.k.emote(pr([0,2]),e.k.yaw)},250)}var kT=n=>n.was;function BT(n,e,t,i,s){let r=t.k,o=e.y;if(t.ring.visible=t.bar.visible=t.arcT.visible=t.arcC.visible=!1,(G.uv||n.how==="sea"||n.how==="flat")&&Q1(n.how,n.i,n.by),ey(n,n.combo),n.by>=0&&ty(n.by),s&&Xn([90,40,140]),n.how!=="sea"&&Ku(t,n.kx*.1,n.kz*.1),n.how==="sea"){t.die={how:"sea",t:0,x:n.x,z:n.z};return}let a=fn(n.kx,n.kz)||1,l=n.kx/a,c=n.kz/a,h=t.die={how:n.how,t:0,x:n.x,y:o,z:n.z,vx:l*5,vz:c*5,vy:5,yaw:e.yaw,hx:0,hy:0,hz:0};r.scared=1,n.how!=="burn"&&(Yr(n.x,1,n.z,14),G.uv&&Ta(n.x+l*.5,n.z+c*.5,1.7+ae()*.8)),n.how==="flat"?(h.vx=h.vz=h.vy=0,r.scared=0,Me.squish(i),Me.squeal(i),On(.4,n.x,n.z),G.uv&&jn(n.x,.3,n.z,34,1),kT(n)&&sf(n.x,n.z,18,.5,1.2),wn(pr(["Pancaked!","Resurfaced!","Flattened!"]),n.x,1.6,n.z,"#ffd83d",34)):n.how==="shatter"?(r.show(!1),t.blob.visible=!1,sf(n.x,n.z,22,.9,1.3),sr(n.x,.9,n.z,5,.8),jn(n.x,.9,n.z,26,.8),Ws("drum",n.x,1,n.z,oe()*5,6,oe()*5,3.5),Ws("boots",n.x,.1,n.z,0,0,0,5).flat=!0,Me.shatter(i),On(.4,n.x,n.z),wn("Shattered!",n.x,2.2,n.z,"#9fe8ff",36)):n.how==="blast"?(h.vx=l*(3+ae()*3),h.vz=c*(3+ae()*3),h.vy=11+ae()*3,R1(t),jn(n.x,.9,n.z,30,1.1),ae()<.5&&(Ws("boots",n.x,.1,n.z,0,0,0,6).flat=!0),sr(n.x,1,n.z,3,1),Me.squeal(i)):n.how==="slice"?(h.vy=0,h.hvx=oe()*2,h.hvy=7.5+ae()*2,h.hvz=oe()*2,h.side=ae()<.5?1:-1,jn(n.x,1.1,n.z,34,.9),Me.slice(i),wn(pr(["Off the top!","Sliced!","Heads up!"]),n.x,2.3,n.z,"#ff6a5a",32)):n.how==="burn"?(h.vy=0,R1(t),Me.squeal(i),h.a=e.yaw):(h.vx=l*8,h.vz=c*8,h.vy=5.5,jn(n.x,.9,n.z,36,1),sr(n.x,.9,n.z,2,.7),Me.squeal(i),wn(pr(["Splat!","Blam!","Rekt!"]),n.x,2.1,n.z,"#ff6a5a",32))}function OT(n,e,t){let i=n.die,s=n.k,r=s.p;i.t+=e;let o=()=>{s.show(!1),n.blob.visible=!1};if(s.hidden)return;let a=()=>fn(i.x,i.z)<G.R-.1;if(i.how==="sea"){let c=i.t;if(c>2.4)return o();s.floating=!0,s.x=i.x,s.z=i.z,s.y=c<.5?-1.7:-1+.1*ft(t*5)-gt(0,c-1.7)*1.6,s.pose(t,e),n.blob.visible=!1,c>1.7&&(s.floating=!1);return}s.floating=!1;let l=()=>(i.vy-=15*e,i.x+=i.vx*e,i.y+=i.vy*e,i.z+=i.vz*e,i.y<-.5&&!a()&&(Mi(i.x,i.z),Me.splash(fr(i.x,i.z)),o()),i.y<=0&&a()&&i.vy<0);if(i.how==="flat"){s.x=i.x,s.z=i.z,s.y=0,s.pose(t,1e-4);let c=Ot(1,i.t*9),h=i.t>1.9?gt(0,1-(i.t-1.9)*2):1;r.tilt.scale.set(1+.7*c,gt(.07,1-c*.95),1+.7*c),r.g.scale.setScalar(gt(.01,h)),i.t>2.4&&o()}else if(i.how==="blast")i.stuck||(ae()<e*50&&st(i.x,i.y+.7,i.z,0,1,0,.4,.6,Hs[ae()*3|0],-1),l()&&(i.stuck=i.t,i.y=0,ui(i.x,.2,i.z,24,4),Me.bowl(fr(i.x,i.z)),Ta(i.x,i.z,1.1,Xu,5))),s.x=i.x,s.z=i.z,s.y=gt(0,i.y),s.yaw=i.yaw,s.scared=1,s.pose(t,e),i.stuck?(r.tilt.rotation.set(rn+.16*ft(t*15)*gt(0,1-(i.t-i.stuck)*.5),0,.14*ft(t*11)),r.tilt.position.set(0,.98-gt(0,i.t-i.stuck-1.7)*1.5,0),i.t-i.stuck>2.4&&o()):(r.tilt.rotation.x=i.t*13,r.tilt.position.y=.6-.6*Dn(i.t*13));else if(i.how==="slice"){let c=Ot(1,gt(0,1.7-i.t)*4),h=N1(Tn((i.t-1.65)/.3));if(i.yaw+=e*5.5*i.side*c,i.x+=ft(i.yaw)*3.3*c*e,i.z+=Dn(i.yaw)*3.3*c*e,!a()){Mi(i.x,i.z),o();return}s.x=i.x,s.z=i.z,s.y=dr(ft(i.t*17))*.13*c,s.yaw=i.yaw,s.scared=1,s.pose(t,e),r.tilt.rotation.x+=h*1.5,r.tilt.rotation.z+=ft(i.t*17)*.25*c,r.tilt.position.y+=h*.3,i.t<1.9&&ae()<e*60&&st(i.x,1.05*(1-h*.7),i.z,oe()*1.6,2.6+ae()*2.4*(1.9-i.t),oe()*1.6,.13+ae()*.12,.7,k1,10),ae()<e*4&&Ta(i.x,i.z,.5+ae()*.5),i.hvy-=15*e,i.hx+=i.hvx*e,i.hy+=i.hvy*e,i.hz+=i.hvz*e,i.hy<-.72&&(i.hy=-.72,i.hvy=i.hvy<-2?-i.hvy*.5:0,i.hvx*=.7,i.hvz*=.7),i.H||(i.H=[i.x,i.z]);let u=i.H[0]+i.hx-i.x,f=i.H[1]+i.hz-i.z,d=-i.yaw;r.tilt.updateMatrix();let g=ur.set(u*Dn(d)+f*ft(d),.925+i.hy-s.y,-u*ft(d)+f*Dn(d));r.head.position.copy(g.applyMatrix4(r.tilt.matrix.clone().invert())),r.head.rotation.set(i.t*7*Ot(1,gt(0,i.hvy?1:0)),i.t*2,0),i.t>3.4&&o()}else if(i.how==="burn")if(i.t<1.25)i.a+=(oe()*16+3)*e,i.x+=ft(i.a)*5*e,i.z+=Dn(i.a)*5*e,fn(i.x,i.z)>G.R-.6&&(i.x*=.97,i.z*=.97,i.a+=rn*.7),s.x=i.x,s.z=i.z,s.yaw=i.a,s.y=dr(ft(i.t*20))*.16,s.scared=1,s.pose(t,e),r.tilt.rotation.z+=ft(i.t*20)*.25,ny(i.x,i.z,e,2);else{o();let c=Ws("roast",i.x,.4,i.z,0,3.2,0,4.2);c.flat=!0,c.rx=c.rz=0,c.low=.01,c.o.rotation.set(0,0,0),c.steam=!0;for(let h=0;h<18;h++)st(i.x,.6,i.z,oe()*4,2+ae()*2,oe()*4,.5,.7,Hs[h%3],-1);Me.ding(),wn("Dinner\u2019s ready!",i.x,1.9,i.z,"#ffd83d",28)}else{if(!i.down)l()&&(i.down=i.t,i.y=0,Me.bowl(fr(i.x,i.z)*.6),Ta(i.x,i.z,1.3));else{let h=Math.exp(-1.6*e);if(i.vx*=h,i.vz*=h,i.x+=i.vx*e,i.z+=i.vz*e,fn(i.vx,i.vz)>1&&ae()<e*16&&Ta(i.x,i.z,.55+ae()*.3,ec,8),!a()){Mi(i.x,i.z),Me.splash(fr(i.x,i.z)),o();return}}s.x=i.x,s.z=i.z,s.y=gt(0,i.y),s.yaw=Ra(-i.vx,-i.vz)||s.yaw,s.scared=i.down&&i.t-i.down>.5?0:1,s.pose(t,e);let c=i.down?1:Tn(i.t*2.4);r.tilt.rotation.x=-1.5*c-(i.down?0:ft(c*rn)*.6),r.tilt.position.y=.38*c,i.down&&(r.head.rotation.z=.5),i.t>3.2&&o()}n.blob.visible=!s.hidden,n.blob.position.x=i.x,n.blob.position.z=i.z}var ny=(n,e,t,i=1)=>{ae()<t*45*i&&st(n+oe()*.5,.3+ae()*.9,e+oe()*.5,oe(),1.6+ae()*2,oe(),.25+ae()*.35,.3+ae()*.2,xr[ae()*4|0],-2),ae()<t*12*i&&st(n,1.5,e,oe(),2,oe(),.4,.7,Hs[0],-1)};function GT(n,e,t,i,s){let r=n.k,o=r.p;if(n.die){OT(n,s,i),n.tag.visible=!1,n.hand.visible=n.block.visible=n.waist.visible=n.lumps.visible=n.ball.visible=n.bubble.visible=n.swish.visible=!1;return}if(n.ring.geo=n.i===He&&!Pt?B1:im,r.hidden){n.tag.visible=!1;return}r.floating=!1;let a=n.px+(e.x-n.px)*t,l=n.pz+(e.z-n.pz)*t,c=fn(e.vx,e.vz),h=e.dash>0&&e.y<.3,u=e.y>.05||e.fell;r.x=a,r.z=l,n.hop=gt(0,n.hop-s*2.2),r.y=gt(-1.2,(n.py??e.y)+(e.y-(n.py??e.y))*t)+3.4*n.hop*n.hop,r.yaw+=Xr(e.yaw-r.yaw)*(1-Math.exp(-(e.frozen?0:17)*s));let f=r.yaw,d=!e.frozen&&G.P.find(M=>M.team!==e.team&&_n(M)&&fn(M.x-e.x,M.z-e.z)<7);r.look=d?[d.x,d.z]:null;let g=G.over>0&&G.winner===e.team&&G.over<3.8;r.cheer=g?1:0,g&&(r.face=0),G.over>0&&G.winner>=0&&!g&&G.over<3.6&&!r.moodT&&!e.frozen&&r.emote(1,0),c>1&&!g&&(r.moodT=0),r.scared=e.frozen||u||e.burn>0||e.stun>0?1:0,e.stun>0&&(r.dizzy=gt(r.dizzy,.3)),r.scared&&e.frozen&&(r.scared=.4),e.frozen?r.pose(6+n.i,1e-4):h?r.pose(i,s,e.vx,e.vz):r.pose(i,s),!g&&!r.moodT&&(r.yaw=f,o.g.rotation.y=f);let x=Ot(1,r.lie),m=e.frozen||u?0:Ot(1,c/3.4)*(1-x);n.ph+=Ot(c,7)*s*3.3;let p=ft(n.ph);o.tilt.rotation.z+=p*.17*m,o.g.position.y+=dr(p)*.06*m,o.tilt.rotation.x+=.15*m,o.g.rotation.y+=Dn(n.ph)*.13*m;let y=o.fl[0].rotation,v=o.fl[1].rotation;y.z-=(.45+.3*p)*m,v.z+=(.45-.3*p)*m,m>.5&&ae()<s*7&&st(a,.04,l,-e.vx*.2,.6,-e.vz*.2,.1,.3);{let M=[gt(0,p),gt(0,-p)],b=[Dn(n.ph),-Dn(n.ph)];for(let R of[0,1])n.foot[R].position.set(0,M[R]*.11*m,b[R]*.13*m),n.foot[R].rotation.x=-M[R]*.5*m;n.feet.rotation.x=o.all[1].rotation.x}{let M=Tn((e.vx-n.lx)/gt(s,.004),-40,40),b=Tn((e.vz-n.lz)/gt(s,.004),-40,40);n.lx=e.vx,n.lz=e.vz;let R=1-Math.exp(-9*s);n.ax+=(M-n.ax)*R,n.az+=(b-n.az)*R,n.fvx+=(-n.fx*150-n.fvx*13)*s,n.fvz+=(-n.fz*150-n.fvz*13)*s,n.fx+=n.fvx*s,n.fz+=n.fvz*s;let L=e.frozen||u?0:1,F=(Tn(n.fx,-.9,.9)+(h?0:n.ax*.009))*L,V=(Tn(n.fz,-.9,.9)+(h?0:n.az*.009))*L,O=Dn(f),H=ft(f);o.tilt.rotation.x+=F*H+V*O,o.tilt.rotation.z-=F*O-V*H}if(e.chill>62&&!e.frozen){let M=(e.chill-55)*.0011;o.g.position.x+=oe()*M,o.g.position.z+=oe()*M,y.z=-.12+oe()*.1,v.z=.12+oe()*.1,ae()<s*3&&st(a,1.5,l,oe()*.5,.7,oe()*.5,.16,.6,oc,-.5)}if(n.shk>0&&(n.shk=gt(0,n.shk-s*1.7),o.g.rotation.y+=ft(i*46)*.34*n.shk,y.z-=.9*n.shk,v.z+=.9*n.shk),n.hatT>0&&(n.hatT-=s)<=0&&n.hat&&(n.hat.visible=!0),e.flat>0||n.sqz>0){n.sqz=gt(0,n.sqz-s);let M=n.sqz>.25?1:n.sqz/.25,b=n.sqz<.25&&n.sqz>0?1+.35*ft(M*rn):1;o.tilt.scale.set(1+.6*M,gt(.1,(1-.88*M)*b),1+.6*M)}h&&ae()<s*60&&st(a-e.dx*.5,.1,l-e.dz*.5,oe()*2,1+ae(),oe()*2,.15,.4),e.burn>0&&ny(a,l,s),u&&n.tum&&(n.tum+=s,o.tilt.rotation.x-=n.tum*9,o.tilt.position.y+=.55-.55*Dn(n.tum*9)),n.th+=s;let _=e.gun,T=e.chg>0;n.pain=gt(0,(n.pain||0)-s),n.rec=gt(0,n.rec-s*7),n.sw+=s,n.fl=(n.fl||0)-s;let E=!e.frozen&&!u&&!h&&!g&&!r.moodT&&!(e.flat>0);if(n.rc=gt(0,(n.rc||0)-s),n.fk=gt(0,(n.fk||0)-s),n.hand.visible=!!_&&!e.frozen,n.ball.visible=!1,_&&E){let M=Op[_];if(n.hand.position.set(M[0],M[1]+dr(p)*.04*m,M[2]),n.kick.position.z=-n.rec*.28,n.kick.rotation.set(-n.rec*.5,0,0),y.set(-1.25-n.rec*.3,.3,-.1),v.set(-1.25-n.rec*.3,-.3,.1),o.tilt.rotation.x-=n.rec*.28,_==="katana"){let b=Tn(n.sw/.2);n.hand.rotation.set(n.sw<.3?0:-.7,n.sw<.3?1.5-3*N1(b):.3,n.sw<.3?1.4:0),n.sw<.2&&(o.g.rotation.y+=.7-1.4*b)}else n.hand.rotation.set(0,0,_==="saw"&&e.firing>0?oe()*.1:0),_==="bazooka"&&(v.set(-2,0,.3),y.set(-1.7,.4,.2)),_==="grenade"&&(y.set(0,0,-.4),v.set(n.th<.3?-1.2+n.th*3:-2.3,0,.5),n.hand.visible=n.th>.3)}else if(E&&(n.rc>0||e.catchT>0))y.set(-1.45,.5,-.35),v.set(-1.45,-.5,.35),o.tilt.rotation.x+=.16,o.g.position.y-=.03;else if(E&&n.fk>0){let M=1-n.fk/.3;v.set(-2.6+1.9*Ot(1,M*2.4),0,.4),y.set(-.9,0,-.6),o.tilt.rotation.x+=.24*ft(M*rn),n.ball.visible=!0,n.ball.scale.setScalar(.2),n.ball.position.set(.36,1.3,.1+.3*ft(M*rn))}else if(E&&(n.th<.32||T||e.hot))if(n.th<.32){let M=n.th/.32,b=M<.35?-2.7+M/.35*3.1:.4-(M-.35)*.6;v.set(b,0,.35),y.set(.4-M,0,-.8+M*.4),o.tilt.rotation.x+=.34*ft(M*rn),o.g.rotation.y+=.45*ft(M*rn*.9)}else{v.set(-2.6,0,.5),y.set(-1.1,0,-.6),o.tilt.rotation.x-=.16,n.ball.visible=!0;let M=Ot(1,e.chg/Le.charge),b=e.hot&&!T?.24:(io(e,"giant")?.4:.13)*(1+.75*M);e.hot&&ae()<s*40&&st(a+ft(r.yaw+1.2)*.4,1.5,l+Dn(r.yaw+1.2)*.4,oe(),1+ae(),oe(),.2,.3,xr[ae()*3|0],-1),o.g.position.x+=oe()*.035*M,o.tilt.rotation.x-=.16*M,n.ball.scale.setScalar(b),n.ball.position.set(.36,1.42+b*.7,-.12)}for(let M in n.guns)n.guns[M].visible=M===_;n.spinB=(n.spinB||0)*Math.exp(-2.5*s),n.barrels.rotation.z+=n.spinB*s,n.flash.visible=n.fl>0,n.flash.visible&&(n.flash.position.set(0,.04,Gp[_]||.9),n.flash.rotation.z=ae()*6,n.flash.scale.setScalar(_==="shotgun"?1.4:.9+ae()*.5)),n.swish.visible=n.sw<.16,n.swish.visible&&n.swish.scale.setScalar(.8+n.sw*2),n.bubble.visible=!!io(e,"shield")||e.safe>.05&&G.t>4&&!e.frozen,n.bubble.visible&&n.bubble.scale.setScalar(1+.04*ft(i*9));{let M=Le.win,b=e.chg>.04&&!e.frozen,R=e.chg>=M[0]&&e.chg<=M[1];if(n.arcC.visible=b,b){n.arcC.position.set(a,.035,l),n.arcC.geometry.setDrawRange(0,Math.ceil(Ot(1,e.chg/M[0])*48)*6),n.arcC.material=R?tf:e.chg>M[1]?nf:n.i===He?om:em[n.team];let L=R?1.14:1;n.arcC.scale.set(L,1,L)}}if(n.wig=gt(0,(n.wig||0)-s),n.block.visible=e.frozen,n.lumps.visible=e.hits>0&&!e.frozen,n.waist.visible=e.hits===2&&!e.frozen,e.frozen){n.ice=Ot(1,n.ice+s*6);let M=n.ice<1?.5+.6*ft(n.ice*2.2):1;n.block.scale.set(M,M,M);let b=(n.wig>0?.09:0)+gt(0,e.thaw-.7)*.15;n.block.rotation.z=o.tilt.rotation.z=oe()*b,(e.y>.02||c>3)&&tp(a,l,e.vx,e.vz,1,.5),e.saver>=0&&ae()<s*22&&st(a+oe()*1.3,ae()*1.7,l+oe()*1.3,0,.8,0,.11,.6,oc,-1);let R=G.mode==="freeze"?Tn(e.thaw):0;n.arcT.visible=R>.02||e.saver>=0,n.arcT.position.x=a,n.arcT.position.z=l,n.arcT.geometry.setDrawRange(0,Math.ceil(R*72)*6)}else n.arcT.visible=!1;if(n.blob.visible=e.y>-.1,n.blob.position.x=a,n.blob.position.z=l,n.blob.scale.setScalar(1.15/(1+gt(0,r.y)*.5)),n.tag.visible=!e.fell,n.tag.position.set(a,0,l),n.ring.visible=!e.frozen&&r.y<.4,n.i===He&&!Pt){n.ring.mat=Ca;let M=1.05+.05*ft(i*5);n.ring.scale.set(M,1,M)}else n.ring.mat=em[n.team];n.arcC.visible&&=!e.fell;let P=!(G.uv&&e.hp<Le.hp),A=P?e.chill/100:e.hp/Le.hp;if(n.bar.visible=!e.frozen&&(P?e.chill>2:!0),n.bar.visible){n.bar.position.set(0,r.y+2.05,0),n.bar.rotation.set(-.72,cr()<0?rn:0,0,"YXZ");let M=Tn(A);n.fill.scale.x=gt(.01,M),n.fill.mat=n.pain>0?Ca:P?Y1:sm[M>.55?0:M>.28?1:2]}n.am.visible=!e.frozen&&!e.gun&&!Pt&&n.i!==He&&!u,n.am.position.set(0,r.y+2.28,0),n.am.children.forEach((M,b)=>{M.visible=b<e.ammo}),n.fish.visible=e.fish>0&&!e.frozen,n.fish.visible&&(n.fish.position.set(ft(i*3+n.i)*.03,r.y+1.62+dr(p)*.05*m,0),n.fish.children.forEach((M,b)=>{M.visible=b<e.fish,M.position.x=ft(i*4+b*.7)*.03*b}))}function VT(n,e){let t=new Set;for(let i of G.B){t.add(i.id);let s=Sa.get(i.id);s||(s=Jn(i.k==="rocket"?Tt(Vp,nt.steel,{cast:!0}):i.k==="grenade"?Tt(va.grenade,nt.steel,{cast:!0}):Tt(qi,nt.snow,{cast:!0})),i.k==="cannon"&&(s.mat=nt.iron),(i.k==="snow"||i.k==="giant"||i.k==="cannon")&&s.scale.setScalar(i.r*1.1),Sa.set(i.id,s),s.n=0);let r=(n-1)*Ci;s.position.set(i.x+i.vx*r,i.y+i.vy*r,i.z+i.vz*r),i.k==="rocket"?(s.rotation.set(0,Ra(i.vx,i.vz),0),(s.n+=e)>.012&&(s.n=0,st(i.x-i.vx*.02,i.y,i.z-i.vz*.02,oe(),.5+oe(),oe(),.34,.6,Hs[ae()*3|0],-.5),st(i.x-i.vx*.015,i.y,i.z-i.vz*.015,0,0,0,.3,.12,xr[1],0))):(s.rotation.x+=e*9,s.rotation.z+=e*5,(s.n+=e)>(i.k==="giant"||i.lv?.015:.035)&&(s.n=0,i.lv?st(i.x,i.y,i.z,0,.3,0,.3+i.lv*.06,.22,xr[ae()*3|0],-1):st(i.x+oe()*i.r,i.y+oe()*i.r,i.z+oe()*i.r,0,.2,0,i.k==="giant"?.24:.1,.3)),i.k==="grenade"&&ft(i.t*i.t*26)>0&&st(i.x,i.y+.3,i.z,0,.5,0,.14,.1,k1,0))}for(let[i,s]of Sa)t.has(i)||(yn(s),Sa.delete(i))}var Ea=new Map;function HT(n){let e=new Set;for(let t of G.fish){e.add(t.id);let i=Ea.get(t.id);i||(i=Jn(Tt(qu,nt.prop,{cast:!0})),Ea.set(t.id,i),i.t0=n);let s=Ot(1,(n-i.t0)/.45),r=dr(ft(n*7+t.id))*(ft(n*1.7+t.id*2)>.2?1:.15);i.position.set(t.x*(.3+.7*s),.13+1.6*s*(1-s)*2+r*.22,t.z*(.3+.7*s)),i.rotation.set(0,t.id*2.4+n*.6,rn/2+ft(n*9+t.id)*.4*r),i.scale.setScalar(1.45)}for(let[t,i]of Ea)e.has(t)||(yn(i),Ea.delete(t))}var I1=Array.from({length:11},(n,e)=>{let t=Jn(Tt(qi,Ca,{order:6}));return t.scale.setScalar(.085-e*.003),t.visible=!1,t}),Qu=Jn(Tt(new Hn(.42,.52,36).rotateX(-rn/2),nt.basic("#ffd83d"),{order:3}));Qu.visible=!1;var uc=new It({color:"#ffffff",transparent:!0,opacity:.62,depthWrite:!1,toneMapped:!1}),lr=new Ne(new hn(.34,1).rotateX(-rn/2).translate(0,0,.5),uc),WT=(()=>{let n=new _t;return n.setAttribute("position",new Xe([-.42,0,0,.42,0,0,0,0,.62].map((e,t,i)=>i[t]),3)),n.setIndex([0,2,1]),n})(),Kr=new Ne(WT,uc);uc.side=zt;for(let n of[lr,Kr])n.renderOrder=3,n.visible=!1,n.frustumCulled=!1,Qe.add(n);function XT(n){lr.visible=Kr.visible=!1;let e=xe.aim&&(xe.hold||xe.exact)&&_n(n)&&!Pt&&!G.over;if(I1.forEach(p=>{p.visible=!1}),Qu.visible=!1,!e)return;let[t,i]=lm(n),s=Tn(fn(t,i),1.6,13),r=t/fn(t,i),o=i/fn(t,i),a=n.gun&&kn[n.gun],l=!a?.lob,c=11,h=s/c,u=xa,f=(.6-1.25)/h+u*h/2,d=xn[He].k.x,g=xn[He].k.z,x=a?l?a.melee||{shotgun:6,flame:4}[n.gun]||9:s:Ql(n.chg).r,m=!1;if(l&&!a?.melee){let p=Kl(G,d,g,d+r*x,g+o*x,.8);p&&(x=gt(.8,p.d-.3),m=!0)}if(l){let p=n.chg>=Le.win[0]&&n.chg<=Le.win[1]&&!a,y=Ra(r,o),v=gt(.2,x-.95-(m?0:.5));uc.color.set(a?"#ff5a3c":p?"#ffc51f":m?"#5d7f8f":"#ffffff"),uc.opacity=p?.9:.62,lr.visible=!0,lr.position.set(d+r*.95,.04,g+o*.95),lr.rotation.y=y,lr.scale.z=v,Kr.visible=!m,Kr.position.set(d+r*(.95+v),.04,g+o*(.95+v)),Kr.rotation.y=y;return}I1.forEach((p,y)=>{let v=(y+1.5)/12;p.mat=m?nf:n.chg>=Le.win[0]&&n.chg<=Le.win[1]?tf:Ca,p.visible=!0,p.position.set(d+r*x*v,l?.1:1.25+f*h*v-u*h*h*v*v/2,g+o*x*v)}),l||(Qu.visible=!0,Qu.position.set(d+r*s,.03,g+o*s))}function lm(n){let e=Ot(1,fn(...xe.aim)),t=fn(...xe.aim)||1,i=xe.exact?fn(...xe.exact):2.5+e*8.5,s=xe.aim[0]/t,r=xe.aim[1]/t,o=n.gun?24:Ql(n.chg).v;return Gx(G,n,s,r,xe.exact?.05:n.gun?.16:.13,n.gun?.8:.5,o)||[s*i,r*i]}var iy=()=>{let n=G.P[He];return!n.out||xn[He]?.die&&xn[He].die.t<1.7?He:((ar===null||ar<0||G.P[ar].out||G.P[ar].dead)&&(ar=G.P.findIndex(e=>e.team===n.team&&tn(e))),ar<0?He:ar)},sn={x:0,z:0,ax:0,az:0,h:10,b:8,a:0};function qT(n,e){let t=innerWidth/innerHeight,i=t<1,s,r,o,a,l=i?56:43;if(Pt){let T=lc?.4:e*.12;ze.track={p:[ft(T)*17,i?9:6.5,Dn(T)*17],l:[0,i?-3.4:.4,0],w:1},ze.fovR=i?58:40,sn.x=sn.z=0;return}let c=G.P[iy()],h=xn[c.i].die,u=h?h.x:xn[c.i].k.x,f=h?h.z:xn[c.i].k.z;s=Tn(u,-7.6,7.6)*.92;let d=cr();r=d*Tn(f*d,-8.4,i?6.2:7.6);let g=G.over>0&&G.over<3.9;o=i?13:10.6,a=i?8.4:9;let x=xe.aim&&c.i===He?xe.aim:[0,0],m=1-Math.exp(-9*n);if(g){let T=G.P.filter(E=>E.team===G.winner&&!E.out&&!E.dead);T.length&&(s=T.reduce((E,P)=>E+P.x,0)/T.length,r=T.reduce((E,P)=>E+P.z,0)/T.length),o=4.6,a=7.2}G.wait>1.2&&(o+=2,a+=2),sn.x+=(s-sn.x)*m,sn.z+=(r-sn.z)*m;{let T=1-Math.exp(-3.5*n);sn.ax+=(x[0]*1.2-sn.ax)*T,sn.az+=(x[1]*1.5-sn.az)*T}sn.h+=(o-sn.h)*m*.6,sn.b+=(a-sn.b)*m*.6,ef*=Math.exp(-8*n);let p=ef,y=[ft(e*38)*p*.3,ft(e*33+2)*p*.3,ft(e*41+4)*p*.25],v=sn.x+sn.ax,_=sn.z+sn.az-d*(g?0:i?.9:2.3);ze.track={p:[v+y[0],sn.h+y[1],_+sn.b*d+y[2]],l:[v+y[0]*.4,g?.7:.2,_+y[1]*.3],w:1},window.brawl?.spy&&(ze.track=window.brawl.spy),ze.fovR=l-(lc?0:Ot(4,p*5))}var ac=[["Hold Throw to wind up. Let go when the ring turns gold.","throw",n=>n.perfect],["Slide just before a snowball hits to dodge it.","dodge",()=>!0],["Stand still and tap Catch as a snowball arrives. Then throw it back.","catch",n=>n.i===He],["Slide into a frozen rival to shove them.","shove",n=>n.by===He]],gr=+(fi("tip")||0),sy=0;function YT(n){let e=gr<ac.length&&G.wait<=0&&!G.over&&_n(G.P[He])&&(gr<3||G.P.some(t=>t.team&&t.frozen));de("tip").hidden=!e,de("feed").classList.toggle("low",e),e&&(de("tip").textContent=ac[gr][0],(sy+=n)>16&&ry())}function ry(){gr++,sy=0,fi("tip",gr)}var rf="";var so=()=>G.P[He]?.team??0;function z1(n){let e=de("hurt");e.style.setProperty("--c",n),e.className="",e.offsetWidth,e.className="go"}var ZT=n=>G.P.filter(e=>e.team===n).map(e=>`<i class="${e.out||e.dead?"x":e.frozen?"f":""}"></i>`).join("");function $T(){let n=G.P[He],e=gt(0,Math.ceil(G.clock)),t=n.gun&&kn[n.gun],i=[G.mode,G.score,G.wins,e,G.P.map(r=>+(r.out||r.dead)+2*r.frozen),n.ammo,n.gun,Math.ceil(n.gunN),n.pows.map(r=>r.k),!fn(xe.mx,xe.mz)&&!Sn.KeyW&&!Sn.KeyA&&!Sn.KeyS&&!Sn.KeyD,n.cannon,G.lead,Math.ceil(G.hold),G.cold,n.fish,n.dashC>0,Math.ceil(n.deadT),n.dead,n.frozen,n.bank].join();if(KT(),de("dash").style.setProperty("--u",Tn(1-n.dashC/Le.dashCool)),de("mash").style.setProperty("--u",Tn(n.thaw)),i===rf)return;rf=i;for(let r of[0,1])de("t"+r).querySelector(".pips").innerHTML=ZT(r),de("t"+r).querySelector(".n").textContent=G.mode==="freeze"?G.wins[r]:G.score[r];de("clock").textContent=(e/60|0)+":"+String(e%60).padStart(2,"0"),de("clock").className=e<=10?"hot":"";let s=de("ammo");t?s.innerHTML=`<em style="width:${Tn(n.gunN/t.n)*100}%"></em>`:io(n,"rapid")?s.innerHTML='<em style="width:100%"></em>':s.innerHTML=Array.from({length:Le.ammo},(r,o)=>`<i class="${o<n.ammo?"on":""}"></i>`).join(""),s.className=t||io(n,"rapid")?"bar":"",de("what").textContent=n.cannon>=0?"Cannon ready":t?t.name:n.pows.length?n.pows.map(r=>Ns[r.k].name).join(" + "):n.bank?"Fast reload":"",de("fireN").textContent=t?{katana:"Slice",saw:"Hold",flame:"Hold",minigun:"Hold",grenade:"Lob"}[n.gun]||"Fire":n.cannon>=0?"Fire!":"Throw",de("dash").firstChild.nodeValue=fn(xe.mx,xe.mz)||Sn.KeyW||Sn.KeyA||Sn.KeyS||Sn.KeyD?"Slide":"Catch",de("holdN").hidden=!(G.mode==="fish"&&G.lead>=0&&!G.over),de("holdN").textContent=G.lead===so()?`Keep your fish! ${Math.max(0,Math.ceil(G.hold))}`:`Freeze a fish carrier! ${Math.max(0,Math.ceil(G.hold))}`,de("fire").className=t||n.cannon>=0?"gun":"",de("mash").hidden=!(n.frozen&&G.mode==="freeze"&&!G.over),de("mash").textContent=G.cold?"Wait for a teammate!":"Tap to wiggle free!",de("pad").style.opacity=n.frozen||n.out?.25:1,de("spec").hidden=!((n.out||n.dead&&G.mode==="freeze")&&!G.over),de("spec").textContent=n.out?"You\u2019re out. Cheer on your team!":"Back in "+Math.max(1,Math.ceil(n.deadT))}var JT=Array.from({length:5},()=>{let n=document.createElement("i");return n.innerHTML='<svg viewBox="0 0 24 24"><path d="M12 3l8 15-8-4-8 4z"/></svg>',de("arrows").append(n),n});function KT(){G.P.filter(n=>n.i!==He).forEach((n,e)=>{let t=JT[e],i=!tn(n)||G.over||n.team===so()&&!n.frozen,[s,r]=am(n.x,.8,n.z),o=innerWidth,a=innerHeight,l=s<8||s>o-8||r<(a<560?62:90)||r>a-8;if(i||!l){t.style.display="none";return}let c=o/2,h=a*.46,u=Ra(r-h,s-c),f=Ot((o/2-24)/gt(.01,dr(Dn(u))),(ft(u)<0?h-(a<560?84:112):a-h-(a<560?30:200))/gt(.01,dr(ft(u))));t.style.display="",t.style.color=n.frozen&&n.team===so()?"#9fe8ff":Pa[n.team],t.style.transform=`translate(${c+Dn(u)*f-13}px,${h+ft(u)*f-13}px) rotate(${u+rn/2}rad)`})}var Qr=[],tm=()=>G.map==="ship"?"night":G.map==="rink"?G.uv?"night":"dusk":F1[mr],cm=n=>Pi[n]?n:pr(Object.keys(Pi).filter(e=>e!==G?.map));function Ia(n){cs.forEach(e=>yn(e.o)),hr.forEach(e=>yn(e.o)),jr.forEach(e=>yn(e.o)),Sa.forEach(e=>yn(e)),eo.forEach(e=>e.d.remove()),cs=[],hr=[],jr=[],eo=[],Sa.clear(),de("feed").innerHTML="",Ea.forEach(e=>yn(e)),Ea.clear(),n?(xn.forEach($1),G=kx(n),xn=G.P.map((e,t)=>Z1(t,Qr[t]||Aa[t]))):Cp(G),Wl(0),Hl(ju,G.R,G.R),Xl(tm()),aa.toneMappingExposure=tm()==="night"?1.3:.95,qp(G.C,G.banks,G.map),ql([]),xn.forEach((e,t)=>{Ju(e),e.px=G.P[t].x,e.pz=G.P[t].z,e.k.yaw=G.P[t].yaw}),rc=0,ar=null,rf="",Gs=0,sn.x=0,sn.z=9*cr(),sn.h=15,sn.b=13}function hm(){if(Object.assign(xe,{mx:0,mz:0,hold:!1,aim:null,tap:0,shot:null,dash:!1}),$r(),Me.click(),Ct)return sE();Pt=!1,no=!1,oy(),mr=Vt.uv?1:0,He=0,hc=["You",...nm.slice(1)],Qr=[dm()],Ia({mode:Vt.mode,uv:Vt.uv,skill:Vt.skill,map:cm(Vt.map),best:3}),za("hud"),document.body.classList.toggle("uv",Vt.uv)}var oy=()=>{fi("mode",Vt.mode),fi("uv",Vt.uv?"1":"0"),fi("skill",Vt.skill),fi("map",Vt.map)};function _r(){Pt=!0,no=!1,mr=0,de("banner").className="",He=0,Qr=[],Ia({mode:"dm",uv:!1,humans:[],skill:1,map:cm(Vt.map)}),G.wait=.01,za("menu"),ro()}var za=n=>{for(let e of["menu","hud","result","pause"])de(e).hidden=e!==n&&!(e==="hud"&&n!=="menu")};function QT(n){if(Gs=gt(Gs,.55),n.w>=0&&setTimeout(()=>{let t=G.P.find(i=>i.team===n.w&&tn(i));t&&ax(t.x,t.z,110)},500),Pt)return;let e=n.w===so();Yi(n.w<0?"A draw!":cc[n.w]+" win"+(G.mode==="freeze"?" the round!":"!"),G.mode==="freeze"?`${G.wins[0]} \u2013 ${G.wins[1]}`:`${G.score[0]} \u2013 ${G.score[1]}`,n.w<0?"#fff":Pa[n.w],3.4),e?Me.win():Me.lose()}function jT(){let n=G.mode==="freeze"?G.wins[0]===G.wins[1]?-1:G.wins[0]>G.wins[1]?0:1:G.winner;n===so()&&fi("wins",+(fi("wins")||0)+1),de("rT").textContent=n<0?"It\u2019s a draw":n===so()?"You win!":cc[n]+" win";let e=[...G.P].sort((t,i)=>i.kills+i.saves-t.kills-t.saves)[0];de("rS").textContent=`${e.i===He?"You were":hc[e.i]+" was"} the best bird on the ice`,de("rB").replaceChildren(...[...G.P].sort((t,i)=>t.team-i.team||i.kills-t.kills).map(t=>{let i=document.createElement("tr");i.className="t"+t.team+(t.i===He?" me":"");for(let s of[hc[t.i],t.kills,t.saves,t.deaths]){let r=document.createElement("td");r.textContent=s,i.append(r)}return i})),za("result"),ro()}var ls={id:null},hs={id:null},Sn={},yr=()=>!Pt&&!no&&G&&He>=0&&de("result").hidden,to=(n,e,t)=>{n.style.transform=`translate(${e}px,${t}px)`};de("hud").addEventListener("pointerdown",n=>{if(n.target.closest(".ui")||($r(),!yr()))return;n.preventDefault();let e=G.P[He];if(!(e.frozen&&(Ip(G,e),n.pointerType!=="mouse"))){if(n.pointerType==="mouse"){n.button===0?(xe.hold=!0,ly(n)):xe.dash=!0;return}if(n.target.closest("#dash")){xe.dash=!0;return}if(n.target.closest("#fire")||n.clientX>innerWidth*.52){if(hs.id!==null)return;Object.assign(hs,{id:n.pointerId,x:n.clientX,y:n.clientY,t:performance.now(),far:!1}),xe.hold=!0,xe.block=!1,de("fire").classList.add("dn");return}if(ls.id===null){Object.assign(ls,{id:n.pointerId,x:n.clientX,y:n.clientY});let t=de("pad");t.style.left=Tn(n.clientX,70,innerWidth*.5)-62+"px",t.style.top=Tn(n.clientY,160,innerHeight-70)-62+"px",t.style.bottom="auto"}}},{passive:!1});addEventListener("pointermove",n=>{if(n.pointerType==="mouse"){yr()&&ly(n);return}if(n.pointerId===ls.id){let e=n.clientX-ls.x,t=n.clientY-ls.y,i=fn(e,t);i>62&&(ls.x+=e*(1-62/i),ls.y+=t*(1-62/i),e*=62/i,t*=62/i,i=62),to(de("nub"),e*.62,t*.62);let s=i<7?0:Ot(1,i/42)/i;xe.mx=e*s*cr(),xe.mz=t*s*cr()}else if(n.pointerId===hs.id){let e=n.clientX-hs.x,t=n.clientY-hs.y,i=fn(e,t);if(i<14)xe.aim=null,to(de("fire"),0,0);else{let s=Ot(1,i/85);xe.aim=[e/i*s*cr(),t/i*s*cr()],i>26&&(hs.far=!0),to(de("fire"),e/i*Ot(i,34),t/i*Ot(i,34))}}});var ay=n=>{if(n.pointerType==="mouse"){xe.block?xe.block=!1:xe.hold&&n.button===0&&yr()&&!kn[G.P[He].gun]?.auto&&!io(G.P[He],"rapid")&&(xe.tap=1),xe.hold=!1;return}if(n.pointerId===ls.id){ls.id=null,xe.mx=xe.mz=0,to(de("nub"),0,0);let e=de("pad").style;e.left=e.top=e.bottom=""}else if(n.pointerId===hs.id){if(hs.id=null,xe.hold=!1,de("fire").classList.remove("dn"),to(de("fire"),0,0),n.type==="pointerup"&&yr()){let e=kn[G.P[He].gun];xe.block?xe.block=!1:hs.far&&!xe.aim&&!e?.auto?xe.cancel=!0:!e?.auto&&!io(G.P[He],"rapid")&&(xe.shot=xe.aim?lm(G.P[He]):null,xe.tap=1,xe.keep=!0)}xe.aim=null}};addEventListener("pointerup",ay);addEventListener("pointercancel",ay);for(let n of["touchstart","touchmove","touchend"])de("hud").addEventListener(n,e=>{!e.target.closest(".ui")&&e.cancelable&&e.preventDefault()},{passive:!1});document.addEventListener("gesturestart",n=>n.preventDefault());document.addEventListener("dblclick",n=>n.preventDefault());var eE=new ti(new z(0,1,0),0),L1=new zr;function ly(n){if(L1.setFromCamera({x:n.clientX/innerWidth*2-1,y:1-n.clientY/innerHeight*2},un),!L1.ray.intersectPlane(eE,ur))return;let e=G.P[He],t=ur.x-e.x,i=ur.z-e.z,s=fn(t,i)||1;xe.exact=[t,i],xe.aim=[t/s*Ot(1,s/11),i/s*Ot(1,s/11)]}de("hud").addEventListener("contextmenu",n=>n.preventDefault());addEventListener("keydown",n=>{n.repeat||(Sn[n.code]=1,yr()&&(n.code==="Space"&&(n.preventDefault(),G.P[He].frozen?Ip(G,G.P[He]):xe.dash=!0),(n.code==="Escape"||n.code==="KeyP")&&af(!0),n.code==="KeyF"&&(xe.hold=!0),(n.code==="KeyQ"||n.code==="KeyE")&&(xe.cancel=!0,xe.block=xe.hold)))});addEventListener("keyup",n=>{delete Sn[n.code],n.code==="KeyF"&&xe.hold&&(xe.hold=!1,xe.tap=1)});addEventListener("blur",()=>{for(let n in Sn)delete Sn[n]});function tE(){let n=(Sn.KeyD||Sn.ArrowRight?1:0)-(Sn.KeyA||Sn.ArrowLeft?1:0),e=(Sn.KeyS||Sn.ArrowDown?1:0)-(Sn.KeyW||Sn.ArrowUp?1:0),t=G.P[He],i=kn[t.gun],s=i?.auto||io(t,"rapid"),r=cr(),o={mx:n*r||xe.mx,mz:e*r||xe.mz,dash:xe.dash,cancel:xe.cancel,charge:xe.hold&&!xe.block&&!t.gun,aim:xe.aim&&(xe.hold||xe.exact)?xe.aim:null};return xe.dash&&xe.hold&&t.chg>0&&(xe.block=!0),xe.dash=xe.cancel=!1,(xe.hold&&s||xe.tap)&&(t.cool<=0||i?.fuel?(o.fire=xe.shot||(xe.aim?lm(t):Vx(G,t)),xe.tap=0,xe.shot=null,o.charge=!1):++xe.tap>24&&(xe.tap=0,xe.shot=null)),o}var af=n=>{no=n,Object.assign(xe,{mx:0,mz:0,hold:!1,aim:null,tap:0,shot:null}),ls.id=hs.id=null,to(de("nub"),0,0),to(de("fire"),0,0),de("fire").classList.remove("dn"),za(n?"pause":"hud"),Me.click()};document.addEventListener("visibilitychange",()=>{document.hidden&&yr()&&!G.over&&!Ct&&af(!0)});de("bPause").onclick=()=>{$r(),af(!0)};de("bResume").onclick=()=>af(!1);de("bQuit").onclick=()=>Ct?gm():_r();de("bAgain").onclick=hm;de("bMenu").onclick=()=>Ct?Ee?.host===en?pc({ph:"lobby"}):gm():_r();de("bPlay").onclick=hm;de("dash").addEventListener("click",()=>{yr()&&(xe.dash=!0)});var cy=n=>{f1(n),fi("mute",n?"1":"0");for(let e of document.querySelectorAll(".snd"))e.setAttribute("aria-checked",!n)};for(let n of document.querySelectorAll(".snd"))n.onclick=()=>{$r(),cy(!nc.mute),Me.click()};var nE={freeze:"Have all three rivals frozen or out of play at once. Stand by a frozen teammate to thaw them. First to three rounds.",dm:`First team to ${Le.target} knockouts. Everyone comes right back.`,fish:"Grab fish from the middle. Hold ten between you for twelve seconds. Get frozen and you drop the lot."},La=()=>{let n=!!Ct&&Ee?.host!==en;for(let[e,t]of[["modes","mode"],["maps","map"],["skill","skill"]])for(let i of de(e).children)i.setAttribute("aria-pressed",i.dataset.v===String(Vt[t])),i.disabled=n;de("uv").disabled=n,de("uv").setAttribute("aria-checked",Vt.uv),de("how").textContent=nE[Vt.mode],de("uvN").textContent=Vt.uv?"Real weapons. Cartoon gore. No manners.":"Snowballs only",document.body.classList.toggle("uv",Vt.uv)},hy=n=>{Ct&&Ee?.host!==en||(Object.assign(Vt,n),oy(),Ct&&Ee&&pc({set:{...Vt}}),La(),Me.click())};for(let[n,e]of[["modes","mode"],["maps","map"],["skill","skill"]])for(let t of de(n).children)t.onclick=()=>{hy({[e]:e==="skill"?+t.dataset.v:t.dataset.v}),e==="map"&&Pt&&_r()};de("uv").onclick=()=>{$r(),hy({uv:!Vt.uv}),Vt.uv&&Me.cock(1)};var um=n=>Array.from({length:n},()=>"ABCDEFGHJKLMNPQRSTUVWXYZ"[ae()*24|0]).join(""),fc=(n,e)=>{try{return e===void 0?sessionStorage.getItem(n):sessionStorage.setItem(n,e)}catch{return null}},fm=(n,e)=>{try{return e===void 0?localStorage.getItem(n):localStorage.setItem(n,e)}catch{return null}},en=fc("pi-brawl-pid")||um(10);fc("pi-brawl-pid",en);var uy=Date.now(),fy={},Ct="",Ee=null,dy=0,py=!1,lf=-1,Vs="",Li=null,D1=0,sc=0,dm=()=>{try{let n=JSON.parse(fm("lf-fit")||"null");return n&&n.h?{h:String(n.h),p:String(n.p),x:String(n.x||"none")}:Aa[0]}catch{return Aa[0]}},pm=()=>(de("nick").value.trim()||"Player").slice(0,12);de("nick").value=fm("lf-nick")||"";var dc=()=>Os.publish({pid:en,nick:pm(),born:uy,fit:dm(),tm:lf,code:Ct?"SB"+Ct:null,g:Ct&&Ee?.host===en?Ee:null}),mm=()=>Os.peers().filter(n=>n.code==="SB"+Ct&&n.pid!==en&&(Os.age(n.pid)<8500||Date.now()-(fy[n.pid]||0)<3500)),iE=n=>n&&typeof n=="object"&&Number.isFinite(n.v)&&typeof n.host=="string"&&Array.isArray(n.slots)&&n.slots.length===6&&Array.isArray(n.who)&&n.who.length===6&&n.set&&Nx[n.set.mode];function pc(n){Ee={...Ee,...n,v:Ee.v+1},my(),dc()}function sE(){!Ee||Ee.host!==en||pc({ph:"play",id:um(6),map:cm(Vt.map),set:{...Vt}})}function cf(n,e=!1){$r(),Ct=n,py=e,Ee=null,dy=Date.now(),lf=-1,fc("pi-brawl-room",n);try{history.replaceState(null,"","#"+n)}catch{}dc(),ro(),La()}function gm(){Ct="",Ee=null,Vs="",Li=null,fc("pi-brawl-room","");try{history.replaceState(null,"",location.pathname)}catch{}Os.publish({code:null,g:null}),_r(),La()}function U1(){let n=[{pid:en,nick:pm(),fit:dm(),born:uy,tm:lf},...mm()].sort((r,o)=>r.born-o.born),e=Ee.slots.map(r=>n.some(o=>o.pid===r)?r:null),t=r=>e.filter((o,a)=>o&&a%2===r).length,i=r=>e.findIndex((o,a)=>!o&&a%2===r);for(let r of n){let o=e.indexOf(r.pid);if(o>=0){(r.tm===0||r.tm===1)&&o%2!==r.tm&&Ee.ph==="lobby"&&i(r.tm)>=0&&(e[o]=null,e[i(r.tm)]=r.pid);continue}let a=r.tm===0||r.tm===1?r.tm:t(0)<=t(1)?0:1;i(a)<0&&(a=1-a),i(a)>=0&&(e[i(a)]=r.pid)}let s=e.map(r=>{let o=n.find(a=>a.pid===r);return o?{n:String(o.nick||"Player").slice(0,12),f:o.fit}:null});JSON.stringify([e,s])!==JSON.stringify([Ee.slots,Ee.who])&&(e.filter(Boolean).length>Ee.slots.filter(Boolean).length&&Me.join(),pc({slots:e,who:s}))}function my(){if(!Ee)return;Ee.host!==en&&(Object.assign(Vt,Ee.set),La());let n=Ee.slots.indexOf(en);Ee.ph==="play"&&n>=0?(hc=Ee.who.map((e,t)=>t===n?"You":e?e.n:nm[t]),Qr=Ee.who.map(e=>e?.f&&typeof e.f=="object"?{h:String(e.f.h||"none"),p:String(e.f.p||"solid"),x:String(e.f.x||"none")}:null),Vs!==Ee.id?(Vs=Ee.id,He=n,Pt=!1,no=!1,mr=Vt.uv?1:0,Object.assign(xe,{mx:0,mz:0,hold:!1,aim:null,tap:0,shot:null,dash:!1}),Ia({mode:Ee.set.mode,uv:!!Ee.set.uv,skill:Ee.set.skill,map:Ee.map,best:3,humans:[],net:!0,host:Ee.host===en,base:(1+ae()*8e6|0)*1e3}),Li=C1(G),Kp(G,Ee.slots,en,Ee.host===en),za("hud")):(He=n,Kp(G,Ee.slots,en,Ee.host===en),xn.forEach((e,t)=>{let i=JSON.stringify(Qr[t]||Aa[t]);if(e.want&&e.want!==i){let s=e.k.hidden;$1(e);let r=xn[t]=Z1(t,Qr[t]||Aa[t]);Object.assign(r,{px:G.P[t].x,pz:G.P[t].z}),s&&r.k.show(!1)}xn[t].want=i})),xn.forEach((e,t)=>{e.want=JSON.stringify(Qr[t]||Aa[t])}),rf="",aE()):Ee.ph==="lobby"&&Vs&&(Vs="",Li=null,_r()),ro()}Os.onFast((n,e)=>{if(!Ct||!Li||e?.g!==Vs)return;fy[n]=Date.now();let t=Li.recv(n,e,n===Ee.host);Number.isInteger(t)&&n===Ee.host&&!G.host&&t>G.round&&t<99&&(G.round=t-1,de("result").hidden=!0,Vt.uv||(mr=t%3),Ia(),za("hud"))});setInterval(()=>{if(!Ct)return;let n=mm(),e=Ee;for(let t of n)iE(t.g)&&t.g.host===t.pid&&(!e||t.g.v>e.v||t.g.v===e.v&&t.g.host<e.host)&&(e=t.g);e!==Ee&&(Ee=e,dc(),my()),!Ee&&Os.connected()&&Date.now()-dy>(py?0:5e3)&&(Ee={v:1,host:en,ph:"lobby",id:"",map:"bay",set:{...Vt},slots:Array(6).fill(null),who:Array(6).fill(null)},U1(),La()),Ee&&Ee.host!==en&&(n.some(t=>t.pid===Ee.host)?sc=0:sc?Date.now()-sc>2e3&&[en,...n.map(t=>t.pid)].sort()[0]===en&&(sc=0,pc({host:en})):sc=Date.now()),Ee?.host===en&&U1(),ro()},350);function rE(n){if(!Li||!Vs||n-D1<78)return;D1=n;let e=Li.send(n/1e3);mm().length&&Os.fast({g:Vs,...e})}var oE=()=>location.href.split("#")[0]+"#"+Ct;function ro(){document.body.classList.toggle("in",!!Ct),de("room").hidden=!Ct,de("bFriends").hidden=!!Ct;let n=Ee?.host===en,e=Ee?.who[Ee.slots.indexOf(Ee.host)]?.n||"the host";if(de("bPlay").disabled=!!Ct&&!n,de("bPlay").textContent=Ct?Ee?n?"Start the match":`Waiting for ${e}`:Os.up()?"Finding the room\u2026":"Connecting\u2026":"Play with bots",de("bAgain").disabled=!!Ct&&!n,de("bAgain").textContent=Ct&&!n?`Waiting for ${e}`:"Rematch",de("bMenu").textContent=Ct?n?"Back to the room":"Leave":"Change mode",de("bQuit").textContent=Ct?"Leave the room":"Quit to menu",!Ct)return;de("code").textContent=Ct;let t=Ee&&Ee.slots.indexOf(en)<0&&Ee.slots.every(Boolean);de("roomN").textContent=t?"This room is full. You\u2019ll get a spot when someone leaves.":Ee?.ph==="play"&&!Vs?"Joining the match\u2026":"Send your friends the link. Bots fill the empty spots.";let i=JSON.stringify([Ee?.slots,Ee?.who,Ee?.host]);ro.k!==i&&(ro.k=i,de("who").replaceChildren(...[0,1].map(s=>{let r=document.createElement("div"),o=document.createElement("button");return o.className="tb t"+s,o.textContent=cc[s],o.setAttribute("aria-label","Join team "+cc[s]),o.onclick=()=>{lf=s,dc(),Me.click()},r.append(o,...[0,1,2].map(a=>{let l=a*2+s,c=Ee?.who[l],h=document.createElement("span");return h.textContent=c?c.n+(Ee.slots[l]===Ee.host?" (host)":""):"Bot",h.className=c?Ee.slots[l]===en?"mine":"":"bot",h})),r})))}de("bFriends").onclick=()=>{cf(um(4),!0)};de("bLeave").onclick=()=>gm();de("nick").onchange=()=>{fm("lf-nick",pm()),Ct&&dc()};de("bShare").onclick=async()=>{let n=oE(),e=t=>{de("bShare").textContent=t,setTimeout(()=>{de("bShare").textContent="Send the link"},1800)};try{if(navigator.share)return await navigator.share({title:"Snowbrawl",text:"Snowball fight! Join my room:",url:n});await navigator.clipboard.writeText(n),e("Link copied")}catch(t){t?.name!=="AbortError"&&e(n)}};addEventListener("hashchange",()=>{let n=location.hash.slice(1).toUpperCase();/^[A-Z]{4}$/.test(n)&&n!==Ct&&cf(n)});var gy=Array.from({length:6},()=>{let n=document.createElement("b");return de("tags").append(n),n});function aE(){gy.forEach((n,e)=>{let t=Ct&&Ee?.who[e];n.textContent=t&&e!==He?t.n:"",n.style.color=Pa[e%2]})}function lE(){gy.forEach((n,e)=>{if(!n.textContent)return;let t=xn[e],i=G.P[e];if(!(Ct&&!Pt&&tn(i)&&!t.k.hidden&&de("result").hidden)){n.style.opacity=0;return}let[r,o]=am(t.k.x,t.k.y+2.75+Ot(6,i.fish)*.2,t.k.z);n.style.opacity=1,n.style.transform=`translate(${r}px,${o}px) translate(-50%,-50%)`})}La();function xm(n,e){if(!no||Ct){Gs=gt(0,Gs-n);let t=Gs>0&&!lc&&!Li?.4:1;rc+=Ot(n,.1)*t;let i=Pt?{}:{[He]:null};for(;rc>=Ci;){rc-=Ci,xn.forEach((o,a)=>{o.px=G.P[a].x,o.pz=G.P[a].z,o.py=G.P[a].y}),Pt||(i[He]=yr()?tE():null),Qx(G,i);for(let o of G.events.splice(0))j1(o);if(G.done){G.done=!1,Pt?_r():G.match?(jT(),G.over=1e9):Li&&!G.host?G.over=1e9:(mr=Vt.uv?mr===1?2:1:(mr+1)%3,Ia());break}}let s=n*t,r=rc/Ci;xn.forEach((o,a)=>{fn(o.px-G.P[a].x,o.pz-G.P[a].z)>2&&(o.px=G.P[a].x,o.pz=G.P[a].z),GT(o,G.P[a],r,e,s)}),VT(r,s),HT(e),h1(e,s,G),PT(s),Lx(e,s),i1(e),Pt||(XT(G.P[He]),$T(),YT(n)),cs.forEach(o=>{o.steam&&ae()<s*9&&st(o.o.position.x,.7,o.o.position.z,oe()*.4,1,oe()*.4,.25,.8,void 0,-1)}),jp+=(G.P.filter(o=>o.frozen||o.gun).length/4-jp)*n,!Pt&&!G.over&&d1(jp,G.uv)}Li&&rE(performance.now()),zT(n),qT(n,e),lE(),zu(e,no&&!Ct?0:n*(Gs>0&&!lc&&!Li?.4:1))}var of=0;function xy(n){requestAnimationFrame(xy);let e=n/1e3,t=Ot(.1,e-of);of=e,window.__hand||xm(t,e)}async function cE(){let n=new St,e=(r,o,a={cast:!0})=>n.add(Tt(r,o,a));for(let r in Wu)e(...Wu[r],{cast:r!=="shard"&&r!=="casing",order:r==="shard"?3:0});for(let r in va)e(va[r],nt.steel);e(Vp,nt.steel),e(qi,nt.snow);for(let r of[Ca,tf,nf])e(qi,r,{order:6});e(Wp,ec,{order:1}),e(Xp,Xu,{order:1}),e(J1,K1,{}),e(Hp,H1,{order:6}),e(W1,nt.shell,{order:5}),e(X1,rm,{order:5});for(let r of[...sm,Y1,Ca])e(G1,r,{order:8});e(O1,V1,{order:7}),e(qu,nt.prop),e(qi,nt.iron),n.add(Fp(),kp(),Bp()),Jn(n);let t=[om,tf,nf,q1].map(r=>{let o=new Ne(im,r);return Qe.add(o),o}),i=new da(1,{h:"none"});i.effect("ghost");let s=new da(5,{h:"none"});s.p.all.forEach(r=>{r.mat=nt.char}),[i,s].forEach(r=>{r.dizzy=1,r.floating=!0,r.pose(1,.01)}),sr(0,.5,0,1),jn(0,1,0,2),Qd(0,0),Mi(0,0),ql([[0,1,1]]),lr.visible=Kr.visible=!0,Wl(8),Hl(ju,11,11),Hl(ju,11,9.4,!0),aa.shadowMap.needsUpdate=!0;for(let[r,o]of F1.entries()){qp(G.C,G.banks,["bay","rink","ship"][r]),Wt.zam&&(Wt.zam.visible=Wt.stripes.visible=!0),Xl(o),await Ru;for(let a=0;a<3;a++)zu(1+a*.02,.02);await new Promise(a=>setTimeout(a,0))}await aa.compileAsync?.(Jt,un).catch(()=>{}),zu(2,4),yn(n),lr.visible=Kr.visible=!1,t.forEach(r=>Qe.remove(r)),[i,s].forEach(r=>r.dispose()),_r()}async function hE(){let n=t=>{de("bar").style.width=t*100+"%"};ze.mode="race",ze.fovR=50,Zg(12.5),qg(23.5),gx("auto",Is?3:0),_r();let e=0;Nl.forEach(t=>t.then(()=>n(.1+.8*++e/Nl.length),()=>{})),await Promise.all([...Nl,Ru,document.fonts?.ready]),await cE(),of=performance.now()/1e3,xm(.016,of),n(1),cy(fi("mute")==="1"),requestAnimationFrame(xy),setTimeout(()=>de("load").classList.add("go"),60),setTimeout(()=>de("load").remove(),700);{let t=(location.hash.slice(1)||fc("pi-brawl-room")||"").toUpperCase();/^[A-Z]{4}$/.test(t)&&cf(t)}}window.brawl={renderer:aa,view:ze,get s(){return G},V:()=>xn,I:xe,opt:Vt,play:hm,tickBy:xm,open:Ia,happen:j1,get G(){return Ee},get me(){return He},joinRoom:cf,get sync(){return Li}};hE().catch(n=>{console.error(n),de("loadT").textContent="Couldn\u2019t load the island. Check your connection and reload."});export{xm as tickBy};
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2025 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/

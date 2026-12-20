(()=>{var Ol=0,ro=1,Bl=2;var si=1,Dr=2,Di=3,gn=0,Me=1,en=2,wn=0,Ni=1,ao=2,oo=3,lo=4,Nr=5;var Rn=100,zl=101,Gl=102,kl=103,Vl=104,Ur=200,Fr=201,Hl=202,Wl=203,co=204,ho=205,Xl=206,ql=207,Yl=208,Zl=209,Jl=210,$l=211,Kl=212,Ql=213,jl=214,er=0,nr=1,ir=2,Mi=3,sr=4,rr=5,ar=6,or=7,Or=0,tc=1,ec=2,nn=0,uo=1,fo=2,po=3,mo=4,go=5,_o=6,xo=7;var vo=300,ri=301,Ui=302,Br=303,zr=304,lr=1e3,Je=1001,cr=1002,he=1003,nc=1004;var ys=1005;var Se=1006,Gr=1007;var dn=1008;var Re=1009,yo=1010,So=1011,Fi=1012,kr=1013,Ge=1014,ke=1015,Ve=1016,Vr=1017,Hr=1018,ai=1020,Mo=35902,bo=35899,To=1021,Ao=1022,He=1023,cn=1026,Cn=1027,Eo=1028,Wr=1029,qn=1030,Xr=1031;var qr=1033,Ss=33776,Ms=33777,bs=33778,Ts=33779,Yr=35840,Zr=35841,Jr=35842,$r=35843,Kr=36196,Qr=37492,jr=37496,ta=37488,ea=37489,As=37490,na=37491,ia=37808,sa=37809,ra=37810,aa=37811,oa=37812,la=37813,ca=37814,ha=37815,ua=37816,da=37817,fa=37818,pa=37819,ma=37820,ga=37821,_a=36492,xa=36494,va=36495,ya=36283,Sa=36284,Es=36285,Ma=36286;var Zi=2300,hr=2301,js=2302,Qa=2303,ja=2400,to=2401,eo=2402;var ic=3200;var ba=0,sc=1,In="",Pe="srgb",ti="srgb-linear",Ji="linear",Yt="srgb";var tr=7680;var rc=519,ac=512,oc=513,lc=514,wo=515,cc=516,hc=517,Ro=518,Co=519,uc=35044;var Io="300 es",$e=2e3,bi=2001;function rh(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function ah(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function $i(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function dc(){let i=$i("canvas");return i.style.display="block",i}var fl={},Ti=null;function Po(...i){let t="THREE."+i.shift();Ti?Ti("log",t,...i):console.log(t,...i)}function fc(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function wt(...i){i=fc(i);let t="THREE."+i.shift();if(Ti)Ti("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function Ct(...i){i=fc(i);let t="THREE."+i.shift();if(Ti)Ti("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function Xi(...i){let t=i.join(" ");t in fl||(fl[t]=!0,wt(...i))}function pc(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var mc={[er]:er,[ir]:ar,[sr]:sr,[Mi]:rr,[nr]:nr,[ar]:ir,[or]:or,[rr]:Mi},mn=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},Ae=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],pl=1234567,qi=Math.PI/180,Ai=180/Math.PI;function Oi(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Ae[i&255]+Ae[i>>8&255]+Ae[i>>16&255]+Ae[i>>24&255]+"-"+Ae[t&255]+Ae[t>>8&255]+"-"+Ae[t>>16&15|64]+Ae[t>>24&255]+"-"+Ae[e&63|128]+Ae[e>>8&255]+"-"+Ae[e>>16&255]+Ae[e>>24&255]+Ae[n&255]+Ae[n>>8&255]+Ae[n>>16&255]+Ae[n>>24&255]).toLowerCase()}function Wt(i,t,e){return Math.max(t,Math.min(e,i))}function Lo(i,t){return(i%t+t)%t}function oh(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function lh(i,t,e){return i!==t?(e-i)/(t-i):0}function Yi(i,t,e){return(1-e)*i+e*t}function ch(i,t,e,n){return Yi(i,t,1-Math.exp(-e*n))}function hh(i,t=1){return t-Math.abs(Lo(i,t*2)-t)}function uh(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function dh(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function fh(i,t){return i+Math.floor(Math.random()*(t-i+1))}function ph(i,t){return i+Math.random()*(t-i)}function mh(i){return i*(.5-Math.random())}function gh(i){i!==void 0&&(pl=i);let t=pl+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function _h(i){return i*qi}function xh(i){return i*Ai}function vh(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function yh(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function Do(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Sh(i,t,e,n,s){let r=Math.cos,a=Math.sin,o=r(e/2),c=a(e/2),l=r((t+n)/2),h=a((t+n)/2),f=r((t-n)/2),u=a((t-n)/2),m=r((n-t)/2),x=a((n-t)/2);switch(s){case"XYX":i.set(o*h,c*f,c*u,o*l);break;case"YZY":i.set(c*u,o*h,c*f,o*l);break;case"ZXZ":i.set(c*f,c*u,o*h,o*l);break;case"XZX":i.set(o*h,c*x,c*m,o*l);break;case"YXY":i.set(c*m,o*h,c*x,o*l);break;case"ZYZ":i.set(c*x,c*m,o*h,o*l);break;default:wt("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function No(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function gc(i,t){if(t.constructor===Float32Array)return i;let e=No(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function _c(i,t){if(t.constructor===Float32Array)return i;let e=No(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}var Uo={DEG2RAD:qi,RAD2DEG:Ai,generateUUID:Oi,clamp:Wt,euclideanModulo:Lo,mapLinear:oh,inverseLerp:lh,lerp:Yi,damp:ch,pingpong:hh,smoothstep:uh,smootherstep:dh,randInt:fh,randFloat:ph,randFloatSpread:mh,seededRandom:gh,degToRad:_h,radToDeg:xh,isPowerOfTwo:vh,ceilPowerOfTwo:yh,floorPowerOfTwo:Do,setQuaternionFromProperEuler:Sh,normalize:_c,denormalize:gc},Go=class Go{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Wt(this.x,t.x,e.x),this.y=Wt(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Wt(this.x,t,e),this.y=Wt(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Wt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Wt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Go.prototype.isVector2=!0;var Ut=Go,Qe=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,o){let c=n[s+0],l=n[s+1],h=n[s+2],f=n[s+3],u=r[a+0],m=r[a+1],x=r[a+2],b=r[a+3];if(f!==b||c!==u||l!==m||h!==x){let p=c*u+l*m+h*x+f*b;p<0&&(u=-u,m=-m,x=-x,b=-b,p=-p);let d=1-o;if(p<.9995){let y=Math.acos(p),E=Math.sin(y);d=Math.sin(d*y)/E,o=Math.sin(o*y)/E,c=c*d+u*o,l=l*d+m*o,h=h*d+x*o,f=f*d+b*o}else{c=c*d+u*o,l=l*d+m*o,h=h*d+x*o,f=f*d+b*o;let y=1/Math.sqrt(c*c+l*l+h*h+f*f);c*=y,l*=y,h*=y,f*=y}}t[e]=c,t[e+1]=l,t[e+2]=h,t[e+3]=f}static multiplyQuaternionsFlat(t,e,n,s,r,a){let o=n[s],c=n[s+1],l=n[s+2],h=n[s+3],f=r[a],u=r[a+1],m=r[a+2],x=r[a+3];return t[e]=o*x+h*f+c*m-l*u,t[e+1]=c*x+h*u+l*f-o*m,t[e+2]=l*x+h*m+o*u-c*f,t[e+3]=h*x-o*f-c*u-l*m,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,c=Math.sin,l=o(n/2),h=o(s/2),f=o(r/2),u=c(n/2),m=c(s/2),x=c(r/2);switch(a){case"XYZ":this._x=u*h*f+l*m*x,this._y=l*m*f-u*h*x,this._z=l*h*x+u*m*f,this._w=l*h*f-u*m*x;break;case"YXZ":this._x=u*h*f+l*m*x,this._y=l*m*f-u*h*x,this._z=l*h*x-u*m*f,this._w=l*h*f+u*m*x;break;case"ZXY":this._x=u*h*f-l*m*x,this._y=l*m*f+u*h*x,this._z=l*h*x+u*m*f,this._w=l*h*f-u*m*x;break;case"ZYX":this._x=u*h*f-l*m*x,this._y=l*m*f+u*h*x,this._z=l*h*x-u*m*f,this._w=l*h*f+u*m*x;break;case"YZX":this._x=u*h*f+l*m*x,this._y=l*m*f+u*h*x,this._z=l*h*x-u*m*f,this._w=l*h*f-u*m*x;break;case"XZY":this._x=u*h*f-l*m*x,this._y=l*m*f-u*h*x,this._z=l*h*x+u*m*f,this._w=l*h*f+u*m*x;break;default:wt("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],o=e[5],c=e[9],l=e[2],h=e[6],f=e[10],u=n+o+f;if(u>0){let m=.5/Math.sqrt(u+1);this._w=.25/m,this._x=(h-c)*m,this._y=(r-l)*m,this._z=(a-s)*m}else if(n>o&&n>f){let m=2*Math.sqrt(1+n-o-f);this._w=(h-c)/m,this._x=.25*m,this._y=(s+a)/m,this._z=(r+l)/m}else if(o>f){let m=2*Math.sqrt(1+o-n-f);this._w=(r-l)/m,this._x=(s+a)/m,this._y=.25*m,this._z=(c+h)/m}else{let m=2*Math.sqrt(1+f-n-o);this._w=(a-s)/m,this._x=(r+l)/m,this._y=(c+h)/m,this._z=.25*m}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Wt(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=e._x,c=e._y,l=e._z,h=e._w;return this._x=n*h+a*o+s*l-r*c,this._y=s*h+a*c+r*o-n*l,this._z=r*h+a*l+n*c-s*o,this._w=a*h-n*o-s*c-r*l,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let c=1-e;if(o<.9995){let l=Math.acos(o),h=Math.sin(l);c=Math.sin(c*l)/h,e=Math.sin(e*l)/h,this._x=this._x*c+n*e,this._y=this._y*c+s*e,this._z=this._z*c+r*e,this._w=this._w*c+a*e,this._onChangeCallback()}else this._x=this._x*c+n*e,this._y=this._y*c+s*e,this._z=this._z*c+r*e,this._w=this._w*c+a*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},ko=class ko{constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(ml.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(ml.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,o=t.z,c=t.w,l=2*(a*s-o*n),h=2*(o*e-r*s),f=2*(r*n-a*e);return this.x=e+c*l+a*f-o*h,this.y=n+c*h+o*l-r*f,this.z=s+c*f+r*h-a*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Wt(this.x,t.x,e.x),this.y=Wt(this.y,t.y,e.y),this.z=Wt(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Wt(this.x,t,e),this.y=Wt(this.y,t,e),this.z=Wt(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Wt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,a=e.x,o=e.y,c=e.z;return this.x=s*c-r*o,this.y=r*a-n*c,this.z=n*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return La.copy(this).projectOnVector(t),this.sub(La)}reflect(t){return this.sub(La.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Wt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};ko.prototype.isVector3=!0;var B=ko,La=new B,ml=new Qe,Vo=class Vo{constructor(t,e,n,s,r,a,o,c,l){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,c,l)}set(t,e,n,s,r,a,o,c,l){let h=this.elements;return h[0]=t,h[1]=s,h[2]=o,h[3]=e,h[4]=r,h[5]=c,h[6]=n,h[7]=a,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[3],c=n[6],l=n[1],h=n[4],f=n[7],u=n[2],m=n[5],x=n[8],b=s[0],p=s[3],d=s[6],y=s[1],E=s[4],M=s[7],w=s[2],A=s[5],g=s[8];return r[0]=a*b+o*y+c*w,r[3]=a*p+o*E+c*A,r[6]=a*d+o*M+c*g,r[1]=l*b+h*y+f*w,r[4]=l*p+h*E+f*A,r[7]=l*d+h*M+f*g,r[2]=u*b+m*y+x*w,r[5]=u*p+m*E+x*A,r[8]=u*d+m*M+x*g,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],h=t[8];return e*a*h-e*o*l-n*r*h+n*o*c+s*r*l-s*a*c}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],h=t[8],f=h*a-o*l,u=o*c-h*r,m=l*r-a*c,x=e*f+n*u+s*m;if(x===0)return this.set(0,0,0,0,0,0,0,0,0);let b=1/x;return t[0]=f*b,t[1]=(s*l-h*n)*b,t[2]=(o*n-s*a)*b,t[3]=u*b,t[4]=(h*e-s*c)*b,t[5]=(s*r-o*e)*b,t[6]=m*b,t[7]=(n*c-l*e)*b,t[8]=(a*e-n*r)*b,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,o){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*a+l*o)+a+t,-s*l,s*c,-s*(-l*a+c*o)+o+e,0,0,1),this}scale(t,e){return Xi("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Da.makeScale(t,e)),this}rotate(t){return Xi("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Da.makeRotation(-t)),this}translate(t,e){return Xi("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Da.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}};Vo.prototype.isMatrix3=!0;var It=Vo,Da=new It,gl=new It().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),_l=new It().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Mh(){let i={enabled:!0,workingColorSpace:ti,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===Yt&&(s.r=En(s.r),s.g=En(s.g),s.b=En(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Yt&&(s.r=Si(s.r),s.g=Si(s.g),s.b=Si(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===In?Ji:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[ti]:{primaries:t,whitePoint:n,transfer:Ji,toXYZ:gl,fromXYZ:_l,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Pe},outputColorSpaceConfig:{drawingBufferColorSpace:Pe}},[Pe]:{primaries:t,whitePoint:n,transfer:Yt,toXYZ:gl,fromXYZ:_l,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Pe}}}),i}var Ht=Mh();function En(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Si(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var li,ur=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement=="undefined")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{li===void 0&&(li=$i("canvas")),li.width=t.width,li.height=t.height;let s=li.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=li}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement!="undefined"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&t instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&t instanceof ImageBitmap){let e=$i("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=En(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(En(e[n]/255)*255):e[n]=En(e[n]);return{data:e,width:t.width,height:t.height}}else return wt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},bh=0,Ei=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:bh++}),this.uuid=Oi(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement!="undefined"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame!="undefined"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Na(s[a].image)):r.push(Na(s[a]))}else r=Na(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function Na(i){return typeof HTMLImageElement!="undefined"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&i instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&i instanceof ImageBitmap?ur.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(wt("Texture: Unable to serialize Texture."),{})}var Th=0,Ua=new B,Ue=class i extends mn{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=Je,s=Je,r=Se,a=dn,o=He,c=Re,l=i.DEFAULT_ANISOTROPY,h=In){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Th++}),this.uuid=Oi(),this.name="",this.source=new Ei(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new Ut(0,0),this.repeat=new Ut(1,1),this.center=new Ut(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new It,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Ua).x}get height(){return this.source.getSize(Ua).y}get depth(){return this.source.getSize(Ua).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){wt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){wt(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==vo)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case lr:t.x=t.x-Math.floor(t.x);break;case Je:t.x=t.x<0?0:1;break;case cr:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case lr:t.y=t.y-Math.floor(t.y);break;case Je:t.y=t.y<0?0:1;break;case cr:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Ue.DEFAULT_IMAGE=null;Ue.DEFAULT_MAPPING=vo;Ue.DEFAULT_ANISOTROPY=1;var Ho=class Ho{constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,c=t.elements,l=c[0],h=c[4],f=c[8],u=c[1],m=c[5],x=c[9],b=c[2],p=c[6],d=c[10];if(Math.abs(h-u)<.01&&Math.abs(f-b)<.01&&Math.abs(x-p)<.01){if(Math.abs(h+u)<.1&&Math.abs(f+b)<.1&&Math.abs(x+p)<.1&&Math.abs(l+m+d-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let E=(l+1)/2,M=(m+1)/2,w=(d+1)/2,A=(h+u)/4,g=(f+b)/4,S=(x+p)/4;return E>M&&E>w?E<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(E),s=A/n,r=g/n):M>w?M<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(M),n=A/s,r=S/s):w<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(w),n=g/r,s=S/r),this.set(n,s,r,e),this}let y=Math.sqrt((p-x)*(p-x)+(f-b)*(f-b)+(u-h)*(u-h));return Math.abs(y)<.001&&(y=1),this.x=(p-x)/y,this.y=(f-b)/y,this.z=(u-h)/y,this.w=Math.acos((l+m+d-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Wt(this.x,t.x,e.x),this.y=Wt(this.y,t.y,e.y),this.z=Wt(this.z,t.z,e.z),this.w=Wt(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Wt(this.x,t,e),this.y=Wt(this.y,t,e),this.z=Wt(this.z,t,e),this.w=Wt(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Wt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Ho.prototype.isVector4=!0;var se=Ho,dr=class extends mn{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Se,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new se(0,0,t,e),this.scissorTest=!1,this.viewport=new se(0,0,t,e),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new Ue({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:Se,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new Ei(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},De=class extends dr{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Ki=class extends Ue{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=he,this.minFilter=he,this.wrapR=Je,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var fr=class extends Ue{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=he,this.minFilter=he,this.wrapR=Je,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var Lr=class Lr{constructor(t,e,n,s,r,a,o,c,l,h,f,u,m,x,b,p){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,c,l,h,f,u,m,x,b,p)}set(t,e,n,s,r,a,o,c,l,h,f,u,m,x,b,p){let d=this.elements;return d[0]=t,d[4]=e,d[8]=n,d[12]=s,d[1]=r,d[5]=a,d[9]=o,d[13]=c,d[2]=l,d[6]=h,d[10]=f,d[14]=u,d[3]=m,d[7]=x,d[11]=b,d[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Lr().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/ci.setFromMatrixColumn(t,0).length(),r=1/ci.setFromMatrixColumn(t,1).length(),a=1/ci.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),c=Math.cos(s),l=Math.sin(s),h=Math.cos(r),f=Math.sin(r);if(t.order==="XYZ"){let u=a*h,m=a*f,x=o*h,b=o*f;e[0]=c*h,e[4]=-c*f,e[8]=l,e[1]=m+x*l,e[5]=u-b*l,e[9]=-o*c,e[2]=b-u*l,e[6]=x+m*l,e[10]=a*c}else if(t.order==="YXZ"){let u=c*h,m=c*f,x=l*h,b=l*f;e[0]=u+b*o,e[4]=x*o-m,e[8]=a*l,e[1]=a*f,e[5]=a*h,e[9]=-o,e[2]=m*o-x,e[6]=b+u*o,e[10]=a*c}else if(t.order==="ZXY"){let u=c*h,m=c*f,x=l*h,b=l*f;e[0]=u-b*o,e[4]=-a*f,e[8]=x+m*o,e[1]=m+x*o,e[5]=a*h,e[9]=b-u*o,e[2]=-a*l,e[6]=o,e[10]=a*c}else if(t.order==="ZYX"){let u=a*h,m=a*f,x=o*h,b=o*f;e[0]=c*h,e[4]=x*l-m,e[8]=u*l+b,e[1]=c*f,e[5]=b*l+u,e[9]=m*l-x,e[2]=-l,e[6]=o*c,e[10]=a*c}else if(t.order==="YZX"){let u=a*c,m=a*l,x=o*c,b=o*l;e[0]=c*h,e[4]=b-u*f,e[8]=x*f+m,e[1]=f,e[5]=a*h,e[9]=-o*h,e[2]=-l*h,e[6]=m*f+x,e[10]=u-b*f}else if(t.order==="XZY"){let u=a*c,m=a*l,x=o*c,b=o*l;e[0]=c*h,e[4]=-f,e[8]=l*h,e[1]=u*f+b,e[5]=a*h,e[9]=m*f-x,e[2]=x*f-m,e[6]=o*h,e[10]=b*f+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Ah,t,Eh)}lookAt(t,e,n){let s=this.elements;return Oe.subVectors(t,e),Oe.lengthSq()===0&&(Oe.z=1),Oe.normalize(),Dn.crossVectors(n,Oe),Dn.lengthSq()===0&&(Math.abs(n.z)===1?Oe.x+=1e-4:Oe.z+=1e-4,Oe.normalize(),Dn.crossVectors(n,Oe)),Dn.normalize(),Ds.crossVectors(Oe,Dn),s[0]=Dn.x,s[4]=Ds.x,s[8]=Oe.x,s[1]=Dn.y,s[5]=Ds.y,s[9]=Oe.y,s[2]=Dn.z,s[6]=Ds.z,s[10]=Oe.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[4],c=n[8],l=n[12],h=n[1],f=n[5],u=n[9],m=n[13],x=n[2],b=n[6],p=n[10],d=n[14],y=n[3],E=n[7],M=n[11],w=n[15],A=s[0],g=s[4],S=s[8],L=s[12],C=s[1],N=s[5],U=s[9],H=s[13],I=s[2],V=s[6],q=s[10],k=s[14],et=s[3],X=s[7],Q=s[11],j=s[15];return r[0]=a*A+o*C+c*I+l*et,r[4]=a*g+o*N+c*V+l*X,r[8]=a*S+o*U+c*q+l*Q,r[12]=a*L+o*H+c*k+l*j,r[1]=h*A+f*C+u*I+m*et,r[5]=h*g+f*N+u*V+m*X,r[9]=h*S+f*U+u*q+m*Q,r[13]=h*L+f*H+u*k+m*j,r[2]=x*A+b*C+p*I+d*et,r[6]=x*g+b*N+p*V+d*X,r[10]=x*S+b*U+p*q+d*Q,r[14]=x*L+b*H+p*k+d*j,r[3]=y*A+E*C+M*I+w*et,r[7]=y*g+E*N+M*V+w*X,r[11]=y*S+E*U+M*q+w*Q,r[15]=y*L+E*H+M*k+w*j,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],o=t[5],c=t[9],l=t[13],h=t[2],f=t[6],u=t[10],m=t[14],x=t[3],b=t[7],p=t[11],d=t[15],y=c*m-l*u,E=o*m-l*f,M=o*u-c*f,w=a*m-l*h,A=a*u-c*h,g=a*f-o*h;return e*(b*y-p*E+d*M)-n*(x*y-p*w+d*A)+s*(x*E-b*w+d*g)-r*(x*M-b*A+p*g)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],a=t[5],o=t[9],c=t[2],l=t[6],h=t[10];return e*(a*h-o*l)-n*(r*h-o*c)+s*(r*l-a*c)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],h=t[8],f=t[9],u=t[10],m=t[11],x=t[12],b=t[13],p=t[14],d=t[15],y=e*o-n*a,E=e*c-s*a,M=e*l-r*a,w=n*c-s*o,A=n*l-r*o,g=s*l-r*c,S=h*b-f*x,L=h*p-u*x,C=h*d-m*x,N=f*p-u*b,U=f*d-m*b,H=u*d-m*p,I=y*H-E*U+M*N+w*C-A*L+g*S;if(I===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let V=1/I;return t[0]=(o*H-c*U+l*N)*V,t[1]=(s*U-n*H-r*N)*V,t[2]=(b*g-p*A+d*w)*V,t[3]=(u*A-f*g-m*w)*V,t[4]=(c*C-a*H-l*L)*V,t[5]=(e*H-s*C+r*L)*V,t[6]=(p*M-x*g-d*E)*V,t[7]=(h*g-u*M+m*E)*V,t[8]=(a*U-o*C+l*S)*V,t[9]=(n*C-e*U-r*S)*V,t[10]=(x*A-b*M+d*y)*V,t[11]=(f*M-h*A-m*y)*V,t[12]=(o*L-a*N-c*S)*V,t[13]=(e*N-n*L+s*S)*V,t[14]=(b*E-x*w-p*y)*V,t[15]=(h*w-f*E+u*y)*V,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,o=t.y,c=t.z,l=r*a,h=r*o;return this.set(l*a+n,l*o-s*c,l*c+s*o,0,l*o+s*c,h*o+n,h*c-s*a,0,l*c-s*o,h*c+s*a,r*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,a=e._y,o=e._z,c=e._w,l=r+r,h=a+a,f=o+o,u=r*l,m=r*h,x=r*f,b=a*h,p=a*f,d=o*f,y=c*l,E=c*h,M=c*f,w=n.x,A=n.y,g=n.z;return s[0]=(1-(b+d))*w,s[1]=(m+M)*w,s[2]=(x-E)*w,s[3]=0,s[4]=(m-M)*A,s[5]=(1-(u+d))*A,s[6]=(p+y)*A,s[7]=0,s[8]=(x+E)*g,s[9]=(p-y)*g,s[10]=(1-(u+b))*g,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let a=ci.set(s[0],s[1],s[2]).length(),o=ci.set(s[4],s[5],s[6]).length(),c=ci.set(s[8],s[9],s[10]).length();r<0&&(a=-a),rn.copy(this);let l=1/a,h=1/o,f=1/c;return rn.elements[0]*=l,rn.elements[1]*=l,rn.elements[2]*=l,rn.elements[4]*=h,rn.elements[5]*=h,rn.elements[6]*=h,rn.elements[8]*=f,rn.elements[9]*=f,rn.elements[10]*=f,e.setFromRotationMatrix(rn),n.x=a,n.y=o,n.z=c,this}makePerspective(t,e,n,s,r,a,o=$e,c=!1){let l=this.elements,h=2*r/(e-t),f=2*r/(n-s),u=(e+t)/(e-t),m=(n+s)/(n-s),x,b;if(c)x=r/(a-r),b=a*r/(a-r);else if(o===$e)x=-(a+r)/(a-r),b=-2*a*r/(a-r);else if(o===bi)x=-a/(a-r),b=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=h,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=f,l[9]=m,l[13]=0,l[2]=0,l[6]=0,l[10]=x,l[14]=b,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,s,r,a,o=$e,c=!1){let l=this.elements,h=2/(e-t),f=2/(n-s),u=-(e+t)/(e-t),m=-(n+s)/(n-s),x,b;if(c)x=1/(a-r),b=a/(a-r);else if(o===$e)x=-2/(a-r),b=-(a+r)/(a-r);else if(o===bi)x=-1/(a-r),b=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=h,l[4]=0,l[8]=0,l[12]=u,l[1]=0,l[5]=f,l[9]=0,l[13]=m,l[2]=0,l[6]=0,l[10]=x,l[14]=b,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}};Lr.prototype.isMatrix4=!0;var jt=Lr,ci=new B,rn=new jt,Ah=new B(0,0,0),Eh=new B(1,1,1),Dn=new B,Ds=new B,Oe=new B,xl=new jt,vl=new Qe,hn=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],c=s[1],l=s[5],h=s[9],f=s[2],u=s[6],m=s[10];switch(e){case"XYZ":this._y=Math.asin(Wt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,m),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(u,l),this._z=0);break;case"YXZ":this._x=Math.asin(-Wt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,m),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(Wt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-f,m),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-Wt(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(u,m),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(Wt(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(o,m));break;case"XZY":this._z=Math.asin(-Wt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(u,l),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,m),this._y=0);break;default:wt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return xl.makeRotationFromQuaternion(t),this.setFromRotationMatrix(xl,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return vl.setFromEuler(this),this.setFromQuaternion(vl,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};hn.DEFAULT_ORDER="XYZ";var Qi=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},wh=0,yl=new B,hi=new Qe,yn=new jt,Ns=new B,ki=new B,Rh=new B,Ch=new Qe,Sl=new B(1,0,0),Ml=new B(0,1,0),bl=new B(0,0,1),Tl={type:"added"},Ih={type:"removed"},ui={type:"childadded",child:null},Fa={type:"childremoved",child:null},we=class i extends mn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:wh++}),this.uuid=Oi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new B,e=new hn,n=new Qe,s=new B(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new jt},normalMatrix:{value:new It}}),this.matrix=new jt,this.matrixWorld=new jt,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Qi,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return hi.setFromAxisAngle(t,e),this.quaternion.multiply(hi),this}rotateOnWorldAxis(t,e){return hi.setFromAxisAngle(t,e),this.quaternion.premultiply(hi),this}rotateX(t){return this.rotateOnAxis(Sl,t)}rotateY(t){return this.rotateOnAxis(Ml,t)}rotateZ(t){return this.rotateOnAxis(bl,t)}translateOnAxis(t,e){return yl.copy(t).applyQuaternion(this.quaternion),this.position.add(yl.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Sl,t)}translateY(t){return this.translateOnAxis(Ml,t)}translateZ(t){return this.translateOnAxis(bl,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(yn.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Ns.copy(t):Ns.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),ki.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?yn.lookAt(ki,Ns,this.up):yn.lookAt(Ns,ki,this.up),this.quaternion.setFromRotationMatrix(yn),s&&(yn.extractRotation(s.matrixWorld),hi.setFromRotationMatrix(yn),this.quaternion.premultiply(hi.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Ct("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Tl),ui.child=t,this.dispatchEvent(ui),ui.child=null):Ct("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Ih),Fa.child=t,this.dispatchEvent(Fa),Fa.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),yn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),yn.multiply(t.parent.matrixWorld)),t.applyMatrix4(yn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Tl),ui.child=t,this.dispatchEvent(ui),ui.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ki,t,Rh),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ki,Ch,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let c=o.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let f=c[l];r(t.shapes,f)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(r(t.materials,this.material[c]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let c=this.animations[o];s.animations.push(r(t.animations,c))}}if(e){let o=a(t.geometries),c=a(t.materials),l=a(t.textures),h=a(t.images),f=a(t.shapes),u=a(t.skeletons),m=a(t.animations),x=a(t.nodes);o.length>0&&(n.geometries=o),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),f.length>0&&(n.shapes=f),u.length>0&&(n.skeletons=u),m.length>0&&(n.animations=m),x.length>0&&(n.nodes=x)}return n.object=s,n;function a(o){let c=[];for(let l in o){let h=o[l];delete h.metadata,c.push(h)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};we.DEFAULT_UP=new B(0,1,0);we.DEFAULT_MATRIX_AUTO_UPDATE=!0;we.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var An=class extends we{constructor(){super(),this.isGroup=!0,this.type="Group"}},Ph={type:"move"},wi=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new An,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new An,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new B,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new B),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new An,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new B,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new B,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null,o=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){a=!0;for(let b of t.hand.values()){let p=e.getJointPose(b,n),d=this._getHandJoint(l,b);p!==null&&(d.matrix.fromArray(p.transform.matrix),d.matrix.decompose(d.position,d.quaternion,d.scale),d.matrixWorldNeedsUpdate=!0,d.jointRadius=p.radius),d.visible=p!==null}let h=l.joints["index-finger-tip"],f=l.joints["thumb-tip"],u=h.position.distanceTo(f.position),m=.02,x=.005;l.inputState.pinching&&u>m+x?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&u<=m-x&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.quaternion,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1,c.eventsEnabled&&c.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Ph)))}return o!==null&&(o.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new An;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},xc={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Nn={h:0,s:0,l:0},Us={h:0,s:0,l:0};function Oa(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var Ot=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Pe){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Ht.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=Ht.workingColorSpace){return this.r=t,this.g=e,this.b=n,Ht.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=Ht.workingColorSpace){if(t=Lo(t,1),e=Wt(e,0,1),n=Wt(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=Oa(a,r,t+1/3),this.g=Oa(a,r,t),this.b=Oa(a,r,t-1/3)}return Ht.colorSpaceToWorking(this,s),this}setStyle(t,e=Pe){function n(r){r!==void 0&&parseFloat(r)<1&&wt("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:wt("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);wt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Pe){let n=xc[t.toLowerCase()];return n!==void 0?this.setHex(n,e):wt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=En(t.r),this.g=En(t.g),this.b=En(t.b),this}copyLinearToSRGB(t){return this.r=Si(t.r),this.g=Si(t.g),this.b=Si(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Pe){return Ht.workingToColorSpace(Ee.copy(this),t),Math.round(Wt(Ee.r*255,0,255))*65536+Math.round(Wt(Ee.g*255,0,255))*256+Math.round(Wt(Ee.b*255,0,255))}getHexString(t=Pe){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Ht.workingColorSpace){Ht.workingToColorSpace(Ee.copy(this),e);let n=Ee.r,s=Ee.g,r=Ee.b,a=Math.max(n,s,r),o=Math.min(n,s,r),c,l,h=(o+a)/2;if(o===a)c=0,l=0;else{let f=a-o;switch(l=h<=.5?f/(a+o):f/(2-a-o),a){case n:c=(s-r)/f+(s<r?6:0);break;case s:c=(r-n)/f+2;break;case r:c=(n-s)/f+4;break}c/=6}return t.h=c,t.s=l,t.l=h,t}getRGB(t,e=Ht.workingColorSpace){return Ht.workingToColorSpace(Ee.copy(this),e),t.r=Ee.r,t.g=Ee.g,t.b=Ee.b,t}getStyle(t=Pe){Ht.workingToColorSpace(Ee.copy(this),t);let e=Ee.r,n=Ee.g,s=Ee.b;return t!==Pe?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Nn),this.setHSL(Nn.h+t,Nn.s+e,Nn.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Nn),t.getHSL(Us);let n=Yi(Nn.h,Us.h,e),s=Yi(Nn.s,Us.s,e),r=Yi(Nn.l,Us.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Ee=new Ot;Ot.NAMES=xc;var ji=class i{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new Ot(t),this.density=e}clone(){return new i(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}},ts=class i{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new Ot(t),this.near=e,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},es=class extends we{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new hn,this.environmentIntensity=1,this.environmentRotation=new hn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},an=new B,Sn=new B,Ba=new B,Mn=new B,di=new B,fi=new B,Al=new B,za=new B,Ga=new B,ka=new B,Va=new se,Ha=new se,Wa=new se,Bn=class i{constructor(t=new B,e=new B,n=new B){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),an.subVectors(t,e),s.cross(an);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){an.subVectors(s,e),Sn.subVectors(n,e),Ba.subVectors(t,e);let a=an.dot(an),o=an.dot(Sn),c=an.dot(Ba),l=Sn.dot(Sn),h=Sn.dot(Ba),f=a*l-o*o;if(f===0)return r.set(0,0,0),null;let u=1/f,m=(l*c-o*h)*u,x=(a*h-o*c)*u;return r.set(1-m-x,x,m)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Mn)===null?!1:Mn.x>=0&&Mn.y>=0&&Mn.x+Mn.y<=1}static getInterpolation(t,e,n,s,r,a,o,c){return this.getBarycoord(t,e,n,s,Mn)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Mn.x),c.addScaledVector(a,Mn.y),c.addScaledVector(o,Mn.z),c)}static getInterpolatedAttribute(t,e,n,s,r,a){return Va.setScalar(0),Ha.setScalar(0),Wa.setScalar(0),Va.fromBufferAttribute(t,e),Ha.fromBufferAttribute(t,n),Wa.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(Va,r.x),a.addScaledVector(Ha,r.y),a.addScaledVector(Wa,r.z),a}static isFrontFacing(t,e,n,s){return an.subVectors(n,e),Sn.subVectors(t,e),an.cross(Sn).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return an.subVectors(this.c,this.b),Sn.subVectors(this.a,this.b),an.cross(Sn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,a,o;di.subVectors(s,n),fi.subVectors(r,n),za.subVectors(t,n);let c=di.dot(za),l=fi.dot(za);if(c<=0&&l<=0)return e.copy(n);Ga.subVectors(t,s);let h=di.dot(Ga),f=fi.dot(Ga);if(h>=0&&f<=h)return e.copy(s);let u=c*f-h*l;if(u<=0&&c>=0&&h<=0&&c-h>0)return a=c/(c-h),e.copy(n).addScaledVector(di,a);ka.subVectors(t,r);let m=di.dot(ka),x=fi.dot(ka);if(x>=0&&m<=x)return e.copy(r);let b=m*l-c*x;if(b<=0&&l>=0&&x<=0)return o=l/(l-x),e.copy(n).addScaledVector(fi,o);let p=h*x-m*f;if(p<=0&&f-h>=0&&m-x>=0)return Al.subVectors(r,s),o=(f-h)/(f-h+(m-x)),e.copy(s).addScaledVector(Al,o);let d=1/(p+b+u);return a=b*d,o=u*d,e.copy(n).addScaledVector(di,a).addScaledVector(fi,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},zn=class{constructor(t=new B(1/0,1/0,1/0),e=new B(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(on.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(on.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=on.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,on):on.fromBufferAttribute(r,a),on.applyMatrix4(t.matrixWorld),this.expandByPoint(on);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Fs.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Fs.copy(n.boundingBox)),Fs.applyMatrix4(t.matrixWorld),this.union(Fs)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,on),on.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Vi),Os.subVectors(this.max,Vi),pi.subVectors(t.a,Vi),mi.subVectors(t.b,Vi),gi.subVectors(t.c,Vi),Un.subVectors(mi,pi),Fn.subVectors(gi,mi),$n.subVectors(pi,gi);let e=[0,-Un.z,Un.y,0,-Fn.z,Fn.y,0,-$n.z,$n.y,Un.z,0,-Un.x,Fn.z,0,-Fn.x,$n.z,0,-$n.x,-Un.y,Un.x,0,-Fn.y,Fn.x,0,-$n.y,$n.x,0];return!Xa(e,pi,mi,gi,Os)||(e=[1,0,0,0,1,0,0,0,1],!Xa(e,pi,mi,gi,Os))?!1:(Bs.crossVectors(Un,Fn),e=[Bs.x,Bs.y,Bs.z],Xa(e,pi,mi,gi,Os))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,on).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(on).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(bn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),bn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),bn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),bn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),bn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),bn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),bn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),bn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(bn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},bn=[new B,new B,new B,new B,new B,new B,new B,new B],on=new B,Fs=new zn,pi=new B,mi=new B,gi=new B,Un=new B,Fn=new B,$n=new B,Vi=new B,Os=new B,Bs=new B,Kn=new B;function Xa(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){Kn.fromArray(i,r);let o=s.x*Math.abs(Kn.x)+s.y*Math.abs(Kn.y)+s.z*Math.abs(Kn.z),c=t.dot(Kn),l=e.dot(Kn),h=n.dot(Kn);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>o)return!1}return!0}var ce=new B,zs=new Ut,Lh=0,Ke=class extends mn{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Lh++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=uc,this.updateRanges=[],this.gpuType=ke,this.version=0,this._normalizationScale=t!==void 0?No(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)zs.fromBufferAttribute(this,e),zs.applyMatrix3(t),this.setXY(e,zs.x,zs.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)ce.fromBufferAttribute(this,e),ce.applyMatrix3(t),this.setXYZ(e,ce.x,ce.y,ce.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)ce.fromBufferAttribute(this,e),ce.applyMatrix4(t),this.setXYZ(e,ce.x,ce.y,ce.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)ce.fromBufferAttribute(this,e),ce.applyNormalMatrix(t),this.setXYZ(e,ce.x,ce.y,ce.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)ce.fromBufferAttribute(this,e),ce.transformDirection(t),this.setXYZ(e,ce.x,ce.y,ce.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):gc(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):_c(t,this.array)}};var ns=class extends Ke{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var is=class extends Ke{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var ie=class extends Ke{constructor(t,e,n){super(new Float32Array(t),e,n)}},Dh=new zn,Hi=new B,qa=new B,Ri=class{constructor(t=new B,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):Dh.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Hi.subVectors(t,this.center);let e=Hi.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Hi,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(qa.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Hi.copy(t.center).add(qa)),this.expandByPoint(Hi.copy(t.center).sub(qa))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Nh=0,Ze=new jt,Ya=new we,_i=new B,Be=new zn,Wi=new zn,xe=new B,Fe=class i extends mn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Nh++}),this.uuid=Oi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(rh(t)?is:ns)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new It().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Ze.makeRotationFromQuaternion(t),this.applyMatrix4(Ze),this}rotateX(t){return Ze.makeRotationX(t),this.applyMatrix4(Ze),this}rotateY(t){return Ze.makeRotationY(t),this.applyMatrix4(Ze),this}rotateZ(t){return Ze.makeRotationZ(t),this.applyMatrix4(Ze),this}translate(t,e,n){return Ze.makeTranslation(t,e,n),this.applyMatrix4(Ze),this}scale(t,e,n){return Ze.makeScale(t,e,n),this.applyMatrix4(Ze),this}lookAt(t){return Ya.lookAt(t),Ya.updateMatrix(),this.applyMatrix4(Ya.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(_i).negate(),this.translate(_i.x,_i.y,_i.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new ie(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&wt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new zn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Ct("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new B(-1/0,-1/0,-1/0),new B(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];Be.setFromBufferAttribute(r),this.morphTargetsRelative?(xe.addVectors(this.boundingBox.min,Be.min),this.boundingBox.expandByPoint(xe),xe.addVectors(this.boundingBox.max,Be.max),this.boundingBox.expandByPoint(xe)):(this.boundingBox.expandByPoint(Be.min),this.boundingBox.expandByPoint(Be.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Ct('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ri);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Ct("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new B,1/0);return}if(t){let n=this.boundingSphere.center;if(Be.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];Wi.setFromBufferAttribute(o),this.morphTargetsRelative?(xe.addVectors(Be.min,Wi.min),Be.expandByPoint(xe),xe.addVectors(Be.max,Wi.max),Be.expandByPoint(xe)):(Be.expandByPoint(Wi.min),Be.expandByPoint(Wi.max))}Be.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)xe.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(xe));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],c=this.morphTargetsRelative;for(let l=0,h=o.count;l<h;l++)xe.fromBufferAttribute(o,l),c&&(_i.fromBufferAttribute(t,l),xe.add(_i)),s=Math.max(s,n.distanceToSquared(xe))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Ct('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Ct("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new Ke(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],c=[],l=new Uint8Array(n.count);for(let L=0;L<n.count;L++)o[L]=new B,c[L]=new B;let h=new B,f=new B,u=new B,m=new Ut,x=new Ut,b=new Ut,p=new B,d=new B;function y(L,C,N){l[L]=l[C]=l[N]=1,h.fromBufferAttribute(n,L),f.fromBufferAttribute(n,C),u.fromBufferAttribute(n,N),m.fromBufferAttribute(r,L),x.fromBufferAttribute(r,C),b.fromBufferAttribute(r,N),f.sub(h),u.sub(h),x.sub(m),b.sub(m);let U=1/(x.x*b.y-b.x*x.y);isFinite(U)&&(p.copy(f).multiplyScalar(b.y).addScaledVector(u,-x.y).multiplyScalar(U),d.copy(u).multiplyScalar(x.x).addScaledVector(f,-b.x).multiplyScalar(U),o[L].add(p),o[C].add(p),o[N].add(p),c[L].add(d),c[C].add(d),c[N].add(d))}let E=this.groups;E.length===0&&(E=[{start:0,count:t.count}]);for(let L=0,C=E.length;L<C;++L){let N=E[L],U=N.start,H=N.count;for(let I=U,V=U+H;I<V;I+=3)y(t.getX(I+0),t.getX(I+1),t.getX(I+2))}let M=new B,w=new B,A=new B,g=new B;function S(L){A.fromBufferAttribute(s,L),g.copy(A);let C=o[L];M.copy(C),M.sub(A.multiplyScalar(A.dot(C))).normalize(),w.crossVectors(g,C);let U=w.dot(c[L])<0?-1:1;a.setXYZW(L,M.x,M.y,M.z,U)}for(let L=0,C=n.count;L<C;++L)l[L]&&S(L);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new Ke(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let u=0,m=n.count;u<m;u++)n.setXYZ(u,0,0,0);let s=new B,r=new B,a=new B,o=new B,c=new B,l=new B,h=new B,f=new B;if(t)for(let u=0,m=t.count;u<m;u+=3){let x=t.getX(u+0),b=t.getX(u+1),p=t.getX(u+2);s.fromBufferAttribute(e,x),r.fromBufferAttribute(e,b),a.fromBufferAttribute(e,p),h.subVectors(a,r),f.subVectors(s,r),h.cross(f),o.fromBufferAttribute(n,x),c.fromBufferAttribute(n,b),l.fromBufferAttribute(n,p),o.add(h),c.add(h),l.add(h),n.setXYZ(x,o.x,o.y,o.z),n.setXYZ(b,c.x,c.y,c.z),n.setXYZ(p,l.x,l.y,l.z)}else for(let u=0,m=e.count;u<m;u+=3)s.fromBufferAttribute(e,u+0),r.fromBufferAttribute(e,u+1),a.fromBufferAttribute(e,u+2),h.subVectors(a,r),f.subVectors(s,r),h.cross(f),n.setXYZ(u+0,h.x,h.y,h.z),n.setXYZ(u+1,h.x,h.y,h.z),n.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)xe.fromBufferAttribute(t,e),xe.normalize(),t.setXYZ(e,xe.x,xe.y,xe.z)}toNonIndexed(){function t(o,c){let l=o.array,h=o.itemSize,f=o.normalized,u=new l.constructor(c.length*h),m=0,x=0;for(let b=0,p=c.length;b<p;b++){o.isInterleavedBufferAttribute?m=c[b]*o.data.stride+o.offset:m=c[b]*h;for(let d=0;d<h;d++)u[x++]=l[m++]}return new Ke(u,h,f)}if(this.index===null)return wt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let o in s){let c=s[o],l=t(c,n);e.setAttribute(o,l)}let r=this.morphAttributes;for(let o in r){let c=[],l=r[o];for(let h=0,f=l.length;h<f;h++){let u=l[h],m=t(u,n);c.push(m)}e.morphAttributes[o]=c}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,c=a.length;o<c;o++){let l=a[o];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let c in n){let l=n[c];t.data.attributes[c]=l.toJSON(t.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let f=0,u=l.length;f<u;f++){let m=l[f];h.push(m.toJSON(t.data))}h.length>0&&(s[c]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let l in s){let h=s[l];this.setAttribute(l,h.clone(e))}let r=t.morphAttributes;for(let l in r){let h=[],f=r[l];for(let u=0,m=f.length;u<m;u++)h.push(f[u].clone(e));this.morphAttributes[l]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let l=0,h=a.length;l<h;l++){let f=a[l];this.addGroup(f.start,f.count,f.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var Za=new B,Uh=new B,Fh=new It,ln=class{constructor(t=new B(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=Za.subVectors(n,e).cross(Uh.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(Za),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(s,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||Fh.getNormalMatrix(t),s=this.coplanarPoint(Za).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},Oh=0,Gn=class extends mn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Oh++}),this.uuid=Oi(),this.name="",this.type="Material",this.blending=Ni,this.side=gn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=co,this.blendDst=ho,this.blendEquation=Rn,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ot(0,0,0),this.blendAlpha=0,this.depthFunc=Mi,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=rc,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=tr,this.stencilZFail=tr,this.stencilZPass=tr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){wt(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){wt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let c=r[o];delete c.metadata,a.push(c)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Ot().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new ln().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Ut().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Ut().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var Tn=new B,Ja=new B,Gs=new B,ks=new B,pr=class{constructor(t=new B,e=new B(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Tn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Tn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Tn.copy(this.origin).addScaledVector(this.direction,e),Tn.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Ja.copy(t).add(e).multiplyScalar(.5),Gs.copy(e).sub(t).normalize(),ks.copy(this.origin).sub(Ja);let r=t.distanceTo(e)*.5,a=-this.direction.dot(Gs),o=ks.dot(this.direction),c=-ks.dot(Gs),l=ks.lengthSq(),h=Math.abs(1-a*a),f,u,m,x;if(h>0)if(f=a*c-o,u=a*o-c,x=r*h,f>=0)if(u>=-x)if(u<=x){let b=1/h;f*=b,u*=b,m=f*(f+a*u+2*o)+u*(a*f+u+2*c)+l}else u=r,f=Math.max(0,-(a*u+o)),m=-f*f+u*(u+2*c)+l;else u=-r,f=Math.max(0,-(a*u+o)),m=-f*f+u*(u+2*c)+l;else u<=-x?(f=Math.max(0,-(-a*r+o)),u=f>0?-r:Math.min(Math.max(-r,-c),r),m=-f*f+u*(u+2*c)+l):u<=x?(f=0,u=Math.min(Math.max(-r,-c),r),m=u*(u+2*c)+l):(f=Math.max(0,-(a*r+o)),u=f>0?r:Math.min(Math.max(-r,-c),r),m=-f*f+u*(u+2*c)+l);else u=a>0?-r:r,f=Math.max(0,-(a*u+o)),m=-f*f+u*(u+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(Ja).addScaledVector(Gs,u),m}intersectSphere(t,e){if(t.radius<0)return null;Tn.subVectors(t.center,this.origin);let n=Tn.dot(this.direction),s=Tn.dot(Tn)-n*n,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,c=n+a;return c<0?null:o<0?this.at(c,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,o,c,l=1/this.direction.x,h=1/this.direction.y,f=1/this.direction.z,u=this.origin;return l>=0?(n=(t.min.x-u.x)*l,s=(t.max.x-u.x)*l):(n=(t.max.x-u.x)*l,s=(t.min.x-u.x)*l),h>=0?(r=(t.min.y-u.y)*h,a=(t.max.y-u.y)*h):(r=(t.max.y-u.y)*h,a=(t.min.y-u.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),f>=0?(o=(t.min.z-u.z)*f,c=(t.max.z-u.z)*f):(o=(t.max.z-u.z)*f,c=(t.min.z-u.z)*f),n>c||o>s)||((o>n||n!==n)&&(n=o),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,Tn)!==null}intersectTriangle(t,e,n,s,r){let a=this.origin,o=this.direction,c=o.x,l=o.y,h=o.z,f=t.x-a.x,u=t.y-a.y,m=t.z-a.z,x=e.x-a.x,b=e.y-a.y,p=e.z-a.z,d=n.x-a.x,y=n.y-a.y,E=n.z-a.z,M=Math.abs(c),w=Math.abs(l),A=Math.abs(h),g,S,L,C,N,U,H,I,V,q,k,et;if(M>=w&&M>=A?(L=c,U=f,V=x,et=d,c>=0?(g=l,S=h,C=u,N=m,H=b,I=p,q=y,k=E):(g=h,S=l,C=m,N=u,H=p,I=b,q=E,k=y)):w>=A?(L=l,U=u,V=b,et=y,l>=0?(g=h,S=c,C=m,N=f,H=p,I=x,q=E,k=d):(g=c,S=h,C=f,N=m,H=x,I=p,q=d,k=E)):(L=h,U=m,V=p,et=E,h>=0?(g=c,S=l,C=f,N=u,H=x,I=b,q=d,k=y):(g=l,S=c,C=u,N=f,H=b,I=x,q=y,k=d)),L===0)return null;let X=g/L,Q=S/L,j=1/L,St=C-X*U,Lt=N-Q*U,J=H-X*V,pt=I-Q*V,xt=q-X*et,At=k-Q*et,mt=xt*pt-At*J,Nt=St*At-Lt*xt,oe=J*Lt-pt*St;if(s){if(mt<0||Nt<0||oe<0)return null}else if((mt<0||Nt<0||oe<0)&&(mt>0||Nt>0||oe>0))return null;let Rt=mt+Nt+oe;if(Rt===0)return null;let Zt=j*(mt*U+Nt*V+oe*et);return(Rt>0?Zt<0:Zt>0)?null:this.at(Zt/Rt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ci=class extends Gn{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ot(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new hn,this.combine=Or,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},El=new jt,Qn=new pr,Vs=new Ri,wl=new B,Hs=new B,Ws=new B,Xs=new B,$a=new B,qs=new B,Rl=new B,Ys=new B,je=class extends we{constructor(t=new Fe,e=new Ci){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let o=this.morphTargetInfluences;if(r&&o){qs.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let h=o[c],f=r[c];h!==0&&($a.fromBufferAttribute(f,t),a?qs.addScaledVector($a,h):qs.addScaledVector($a.sub(e),h))}e.add(qs)}return e}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Vs.copy(n.boundingSphere),Vs.applyMatrix4(r),Qn.copy(t.ray).recast(t.near),!(Vs.containsPoint(Qn.origin)===!1&&(Qn.intersectSphere(Vs,wl)===null||Qn.origin.distanceToSquared(wl)>(t.far-t.near)**2))&&(El.copy(r).invert(),Qn.copy(t.ray).applyMatrix4(El),!(n.boundingBox!==null&&Qn.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Qn)))}_computeIntersections(t,e,n){let s,r=this.geometry,a=this.material,o=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,f=r.attributes.normal,u=r.groups,m=r.drawRange;if(o!==null)if(Array.isArray(a))for(let x=0,b=u.length;x<b;x++){let p=u[x],d=a[p.materialIndex],y=Math.max(p.start,m.start),E=Math.min(o.count,Math.min(p.start+p.count,m.start+m.count));for(let M=y,w=E;M<w;M+=3){let A=o.getX(M),g=o.getX(M+1),S=o.getX(M+2);s=Zs(this,d,t,n,l,h,f,A,g,S),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{let x=Math.max(0,m.start),b=Math.min(o.count,m.start+m.count);for(let p=x,d=b;p<d;p+=3){let y=o.getX(p),E=o.getX(p+1),M=o.getX(p+2);s=Zs(this,a,t,n,l,h,f,y,E,M),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(a))for(let x=0,b=u.length;x<b;x++){let p=u[x],d=a[p.materialIndex],y=Math.max(p.start,m.start),E=Math.min(c.count,Math.min(p.start+p.count,m.start+m.count));for(let M=y,w=E;M<w;M+=3){let A=M,g=M+1,S=M+2;s=Zs(this,d,t,n,l,h,f,A,g,S),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{let x=Math.max(0,m.start),b=Math.min(c.count,m.start+m.count);for(let p=x,d=b;p<d;p+=3){let y=p,E=p+1,M=p+2;s=Zs(this,a,t,n,l,h,f,y,E,M),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}}};function Bh(i,t,e,n,s,r,a,o){let c;if(t.side===Me?c=n.intersectTriangle(a,r,s,!0,o):c=n.intersectTriangle(s,r,a,t.side===gn,o),c===null)return null;Ys.copy(o),Ys.applyMatrix4(i.matrixWorld);let l=e.ray.origin.distanceTo(Ys);return l<e.near||l>e.far?null:{distance:l,point:Ys.clone(),object:i}}function Zs(i,t,e,n,s,r,a,o,c,l){i.getVertexPosition(o,Hs),i.getVertexPosition(c,Ws),i.getVertexPosition(l,Xs);let h=Bh(i,t,e,n,Hs,Ws,Xs,Rl);if(h){let f=new B;Bn.getBarycoord(Rl,Hs,Ws,Xs,f),s&&(h.uv=Bn.getInterpolatedAttribute(s,o,c,l,f,new Ut)),r&&(h.uv1=Bn.getInterpolatedAttribute(r,o,c,l,f,new Ut)),a&&(h.normal=Bn.getInterpolatedAttribute(a,o,c,l,f,new B),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let u={a:o,b:c,c:l,normal:new B,materialIndex:0};Bn.getNormal(Hs,Ws,Xs,u.normal),h.face=u,h.barycoord=f}return h}var mr=class extends Ue{constructor(t=null,e=1,n=1,s,r,a,o,c,l=he,h=he,f,u){super(null,a,o,c,l,h,s,r,f,u),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var jn=new Ri,zh=new Ut(.5,.5),Js=new B,kn=class{constructor(t=new ln,e=new ln,n=new ln,s=new ln,r=new ln,a=new ln){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=$e,n=!1){let s=this.planes,r=t.elements,a=r[0],o=r[1],c=r[2],l=r[3],h=r[4],f=r[5],u=r[6],m=r[7],x=r[8],b=r[9],p=r[10],d=r[11],y=r[12],E=r[13],M=r[14],w=r[15];if(s[0].setComponents(l-a,m-h,d-x,w-y).normalize(),s[1].setComponents(l+a,m+h,d+x,w+y).normalize(),s[2].setComponents(l+o,m+f,d+b,w+E).normalize(),s[3].setComponents(l-o,m-f,d-b,w-E).normalize(),n)s[4].setComponents(c,u,p,M).normalize(),s[5].setComponents(l-c,m-u,d-p,w-M).normalize();else if(s[4].setComponents(l-c,m-u,d-p,w-M).normalize(),e===$e)s[5].setComponents(l+c,m+u,d+p,w+M).normalize();else if(e===bi)s[5].setComponents(c,u,p,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),jn.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),jn.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(jn)}intersectsSprite(t){jn.center.set(0,0,0);let e=zh.distanceTo(t.center);return jn.radius=.7071067811865476+e,jn.applyMatrix4(t.matrixWorld),this.intersectsSphere(jn)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(Js.x=s.normal.x>0?t.max.x:t.min.x,Js.y=s.normal.y>0?t.max.y:t.min.y,Js.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Js)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Cl=new jt,gr=class i{constructor(){this.coordinateSystem=$e,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];Cl.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new kn),n[s].setFromProjectionMatrix(Cl,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new kn),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new i().copy(this)}};var ss=class extends Ue{constructor(t=[],e=ri,n,s,r,a,o,c,l,h){super(t,e,n,s,r,a,o,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}};var un=class extends Ue{constructor(t,e,n=Ge,s,r,a,o=he,c=he,l,h=cn,f=1){if(h!==cn&&h!==Cn)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:t,height:e,depth:f};super(u,s,r,a,o,c,h,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Ei(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},rs=class extends un{constructor(t,e=Ge,n=ri,s,r,a=he,o=he,c,l=cn){let h={width:t,height:t,depth:1},f=[h,h,h,h,h,h];super(t,t,e,n,s,r,a,o,c,l),this.image=f,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},as=class extends Ue{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},Vn=class i extends Fe{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let c=[],l=[],h=[],f=[],u=0,m=0;x("z","y","x",-1,-1,n,e,t,a,r,0),x("z","y","x",1,-1,n,e,-t,a,r,1),x("x","z","y",1,1,t,n,e,s,a,2),x("x","z","y",1,-1,t,n,-e,s,a,3),x("x","y","z",1,-1,t,e,n,s,r,4),x("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new ie(l,3)),this.setAttribute("normal",new ie(h,3)),this.setAttribute("uv",new ie(f,2));function x(b,p,d,y,E,M,w,A,g,S,L){let C=M/g,N=w/S,U=M/2,H=w/2,I=A/2,V=g+1,q=S+1,k=0,et=0,X=new B;for(let Q=0;Q<q;Q++){let j=Q*N-H;for(let St=0;St<V;St++){let Lt=St*C-U;X[b]=Lt*y,X[p]=j*E,X[d]=I,l.push(X.x,X.y,X.z),X[b]=0,X[p]=0,X[d]=A>0?1:-1,h.push(X.x,X.y,X.z),f.push(St/g),f.push(1-Q/S),k+=1}}for(let Q=0;Q<S;Q++)for(let j=0;j<g;j++){let St=u+j+V*Q,Lt=u+j+V*(Q+1),J=u+(j+1)+V*(Q+1),pt=u+(j+1)+V*Q;c.push(St,Lt,pt),c.push(Lt,J,pt),et+=6}o.addGroup(m,et,L),m+=et,u+=k}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var os=class i extends Fe{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);let r=[],a=[],o=[],c=[],l=new B,h=new Ut;a.push(0,0,0),o.push(0,0,1),c.push(.5,.5);for(let f=0,u=3;f<=e;f++,u+=3){let m=n+f/e*s;l.x=t*Math.cos(m),l.y=t*Math.sin(m),a.push(l.x,l.y,l.z),o.push(0,0,1),h.x=(a[u]/t+1)/2,h.y=(a[u+1]/t+1)/2,c.push(h.x,h.y)}for(let f=1;f<=e;f++)r.push(f,f+1,0);this.setIndex(r),this.setAttribute("position",new ie(a,3)),this.setAttribute("normal",new ie(o,3)),this.setAttribute("uv",new ie(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.segments,t.thetaStart,t.thetaLength)}},Ii=class i extends Fe{constructor(t=1,e=1,n=1,s=32,r=1,a=!1,o=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:c};let l=this;s=Math.floor(s),r=Math.floor(r);let h=[],f=[],u=[],m=[],x=0,b=[],p=n/2,d=0;y(),a===!1&&(t>0&&E(!0),e>0&&E(!1)),this.setIndex(h),this.setAttribute("position",new ie(f,3)),this.setAttribute("normal",new ie(u,3)),this.setAttribute("uv",new ie(m,2));function y(){let M=new B,w=new B,A=0,g=(e-t)/n;for(let S=0;S<=r;S++){let L=[],C=S/r,N=C*(e-t)+t;for(let U=0;U<=s;U++){let H=U/s,I=H*c+o,V=Math.sin(I),q=Math.cos(I);w.x=N*V,w.y=-C*n+p,w.z=N*q,f.push(w.x,w.y,w.z),M.set(V,g,q).normalize(),u.push(M.x,M.y,M.z),m.push(H,1-C),L.push(x++)}b.push(L)}for(let S=0;S<s;S++)for(let L=0;L<r;L++){let C=b[L][S],N=b[L+1][S],U=b[L+1][S+1],H=b[L][S+1];(t>0||L!==0)&&(h.push(C,N,H),A+=3),(e>0||L!==r-1)&&(h.push(N,U,H),A+=3)}l.addGroup(d,A,0),d+=A}function E(M){let w=x,A=new Ut,g=new B,S=0,L=M===!0?t:e,C=M===!0?1:-1;for(let U=1;U<=s;U++)f.push(0,p*C,0),u.push(0,C,0),m.push(.5,.5),x++;let N=x;for(let U=0;U<=s;U++){let I=U/s*c+o,V=Math.cos(I),q=Math.sin(I);g.x=L*q,g.y=p*C,g.z=L*V,f.push(g.x,g.y,g.z),u.push(0,C,0),A.x=V*.5+.5,A.y=q*.5*C+.5,m.push(A.x,A.y),x++}for(let U=0;U<s;U++){let H=w+U,I=N+U;M===!0?h.push(I,I+1,H):h.push(I+1,I,H),S+=3}l.addGroup(d,S,M===!0?1:2),d+=S}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},ls=class i extends Ii{constructor(t=1,e=1,n=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,t,e,n,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(t){return new i(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},ei=class i extends Fe{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};let r=[],a=[];o(s),l(n),h(),this.setAttribute("position",new ie(r,3)),this.setAttribute("normal",new ie(r.slice(),3)),this.setAttribute("uv",new ie(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(y){let E=new B,M=new B,w=new B;for(let A=0;A<e.length;A+=3)m(e[A+0],E),m(e[A+1],M),m(e[A+2],w),c(E,M,w,y)}function c(y,E,M,w){let A=w+1,g=[];for(let S=0;S<=A;S++){g[S]=[];let L=y.clone().lerp(M,S/A),C=E.clone().lerp(M,S/A),N=A-S;for(let U=0;U<=N;U++)U===0&&S===A?g[S][U]=L:g[S][U]=L.clone().lerp(C,U/N)}for(let S=0;S<A;S++)for(let L=0;L<2*(A-S)-1;L++){let C=Math.floor(L/2);L%2===0?(u(g[S][C+1]),u(g[S+1][C]),u(g[S][C])):(u(g[S][C+1]),u(g[S+1][C+1]),u(g[S+1][C]))}}function l(y){let E=new B;for(let M=0;M<r.length;M+=3)E.x=r[M+0],E.y=r[M+1],E.z=r[M+2],E.normalize().multiplyScalar(y),r[M+0]=E.x,r[M+1]=E.y,r[M+2]=E.z}function h(){let y=new B;for(let E=0;E<r.length;E+=3){y.x=r[E+0],y.y=r[E+1],y.z=r[E+2];let M=p(y)/2/Math.PI+.5,w=d(y)/Math.PI+.5;a.push(M,1-w)}x(),f()}function f(){for(let y=0;y<a.length;y+=6){let E=a[y+0],M=a[y+2],w=a[y+4],A=Math.max(E,M,w),g=Math.min(E,M,w);A>.9&&g<.1&&(E<.2&&(a[y+0]+=1),M<.2&&(a[y+2]+=1),w<.2&&(a[y+4]+=1))}}function u(y){r.push(y.x,y.y,y.z)}function m(y,E){let M=y*3;E.x=t[M+0],E.y=t[M+1],E.z=t[M+2]}function x(){let y=new B,E=new B,M=new B,w=new B,A=new Ut,g=new Ut,S=new Ut;for(let L=0,C=0;L<r.length;L+=9,C+=6){y.set(r[L+0],r[L+1],r[L+2]),E.set(r[L+3],r[L+4],r[L+5]),M.set(r[L+6],r[L+7],r[L+8]),A.set(a[C+0],a[C+1]),g.set(a[C+2],a[C+3]),S.set(a[C+4],a[C+5]),w.copy(y).add(E).add(M).divideScalar(3);let N=p(w);b(A,C+0,y,N),b(g,C+2,E,N),b(S,C+4,M,N)}}function b(y,E,M,w){w<0&&y.x===1&&(a[E]=y.x-1),M.x===0&&M.z===0&&(a[E]=w/2/Math.PI+.5)}function p(y){return Math.atan2(y.z,-y.x)}function d(y){return Math.atan2(-y.y,Math.sqrt(y.x*y.x+y.z*y.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.vertices,t.indices,t.radius,t.detail)}},cs=class i extends ei{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,s=1/n,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-s,-n,0,-s,n,0,s,-n,0,s,n,-s,-n,0,-s,n,0,s,-n,0,s,n,0,-n,0,-s,n,0,-s,-n,0,s,n,0,s],a=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,a,t,e),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}};var hs=class i extends ei{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}};var us=class i extends ei{constructor(t=1,e=0){let n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,s,t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}},ni=class i extends Fe{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(n),c=Math.floor(s),l=o+1,h=c+1,f=t/o,u=e/c,m=[],x=[],b=[],p=[];for(let d=0;d<h;d++){let y=d*u-a;for(let E=0;E<l;E++){let M=E*f-r;x.push(M,-y,0),b.push(0,0,1),p.push(E/o),p.push(1-d/c)}}for(let d=0;d<c;d++)for(let y=0;y<o;y++){let E=y+l*d,M=y+l*(d+1),w=y+1+l*(d+1),A=y+1+l*d;m.push(E,M,A),m.push(M,w,A)}this.setIndex(m),this.setAttribute("position",new ie(x,3)),this.setAttribute("normal",new ie(b,3)),this.setAttribute("uv",new ie(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}};var ds=class i extends Fe{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let c=Math.min(a+o,Math.PI),l=0,h=[],f=new B,u=new B,m=[],x=[],b=[],p=[];for(let d=0;d<=n;d++){let y=[],E=d/n,M=a+E*o,w=t*Math.cos(M),A=Math.sqrt(t*t-w*w),g=0;d===0&&a===0?g=.5/e:d===n&&c===Math.PI&&(g=-.5/e);for(let S=0;S<=e;S++){let L=S/e,C=s+L*r;f.x=-A*Math.cos(C),f.y=w,f.z=A*Math.sin(C),x.push(f.x,f.y,f.z),u.copy(f).normalize(),b.push(u.x,u.y,u.z),p.push(L+g,1-E),y.push(l++)}h.push(y)}for(let d=0;d<n;d++)for(let y=0;y<e;y++){let E=h[d][y+1],M=h[d][y],w=h[d+1][y],A=h[d+1][y+1];(d!==0||a>0)&&m.push(E,M,A),(d!==n-1||c<Math.PI)&&m.push(M,w,A)}this.setIndex(m),this.setAttribute("position",new ie(x,3)),this.setAttribute("normal",new ie(b,3)),this.setAttribute("uv",new ie(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}},fs=class i extends ei{constructor(t=1,e=0){let n=[1,1,1,-1,-1,1,-1,1,-1,1,-1,-1],s=[2,1,0,0,3,2,1,3,0,2,3,1];super(n,s,t,e),this.type="TetrahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}};function oi(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(Il(s))s.isRenderTargetTexture?(wt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(Il(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function Ce(i){let t={};for(let e=0;e<i.length;e++){let n=oi(i[e]);for(let s in n)t[s]=n[s]}return t}function Il(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function Gh(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Fo(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Ht.workingColorSpace}var vc={clone:oi,merge:Ce},kh=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Vh=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,tn=class extends Gn{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=kh,this.fragmentShader=Vh,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=oi(t.uniforms),this.uniformsGroups=Gh(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new Ot().setHex(s.value);break;case"v2":this.uniforms[n].value=new Ut().fromArray(s.value);break;case"v3":this.uniforms[n].value=new B().fromArray(s.value);break;case"v4":this.uniforms[n].value=new se().fromArray(s.value);break;case"m3":this.uniforms[n].value=new It().fromArray(s.value);break;case"m4":this.uniforms[n].value=new jt().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},_r=class extends tn{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var ps=class extends Gn{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Ot(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ot(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ba,this.normalScale=new Ut(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new hn,this.combine=Or,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},xr=class extends Gn{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=ic,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},vr=class extends Gn{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function xi(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function $s(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var Hn=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=e[++n],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(n=2,r=o);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=e[--n-1],t>=r)break t}a=n,n=0;break e}break n}for(;n<a;){let o=n+a>>>1;t<e[o]?a=o:n=o+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},yr=class extends Hn{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:ja,endingEnd:ja}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],c=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case to:r=t,o=2*e-n;break;case eo:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=n}if(c===void 0)switch(this.getSettings_().endingEnd){case to:a=t,c=2*n-e;break;case eo:a=1,c=n+s[1]-s[0];break;default:a=t-1,c=e}let l=(n-e)*.5,h=this.valueSize;this._weightPrev=l/(e-o),this._weightNext=l/(c-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=t*o,l=c-o,h=this._offsetPrev,f=this._offsetNext,u=this._weightPrev,m=this._weightNext,x=(n-e)/(s-e),b=x*x,p=b*x,d=-u*p+2*u*b-u*x,y=(1+u)*p+(-1.5-2*u)*b+(-.5+u)*x+1,E=(-1-m)*p+(1.5+m)*b+.5*x,M=m*p-m*b;for(let w=0;w!==o;++w)r[w]=d*a[h+w]+y*a[l+w]+E*a[c+w]+M*a[f+w];return r}},Sr=class extends Hn{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=t*o,l=c-o,h=(n-e)/(s-e),f=1-h;for(let u=0;u!==o;++u)r[u]=a[l+u]*f+a[c+u]*h;return r}},Mr=class extends Hn{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},br=class extends Hn{interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=t*o,l=c-o,h=this.inTangents,f=this.outTangents;if(!h||!f){let x=(n-e)/(s-e),b=1-x;for(let p=0;p!==o;++p)r[p]=a[l+p]*b+a[c+p]*x;return r}let u=o*2,m=t-1;for(let x=0;x!==o;++x){let b=a[l+x],p=a[c+x],d=m*u+x*2,y=f[d],E=f[d+1],M=t*u+x*2,w=h[M],A=h[M+1],g=Wh(n,e,y,w,s);r[x]=yc(g,b,E,A,p)}return r}};function yc(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function Hh(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function Wh(i,t,e,n,s){let r=(i-t)/(s-t);for(let a=0;a<8;a++){let o=yc(r,t,e,n,s)-i;if(Math.abs(o)<1e-10)break;let c=Hh(r,t,e,n,s);if(Math.abs(c)<1e-10)break;r=Math.max(0,Math.min(1,r-o/c))}return r}var ze=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=xi(e,this.TimeBufferType),this.values=xi(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:xi(t.times,Array),values:xi(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),$s(t.settings)&&(n.settings={inTangents:xi(t.settings.inTangents,Array),outTangents:xi(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Mr(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Sr(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new yr(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new br(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case Zi:e=this.InterpolantFactoryMethodDiscrete;break;case hr:e=this.InterpolantFactoryMethodLinear;break;case js:e=this.InterpolantFactoryMethodSmooth;break;case Qa:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return wt("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Zi;case this.InterpolantFactoryMethodLinear:return hr;case this.InterpolantFactoryMethodSmooth:return js;case this.InterpolantFactoryMethodBezier:return Qa}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t;$s(this.settings)&&(Pl(this.settings.inTangents,t),Pl(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;$s(this.settings)&&(Ll(this.settings.inTangents,t),Ll(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Ct("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(Ct("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let c=n[o];if(typeof c=="number"&&isNaN(c)){Ct("KeyframeTrack: Time is not a valid number.",this,o,c),t=!1;break}if(a!==null&&a>c){Ct("KeyframeTrack: Out of order keys.",this,o,c,a),t=!1;break}a=c}if(s!==void 0&&ah(s))for(let o=0,c=s.length;o!==c;++o){let l=s[o];if(isNaN(l)){Ct("KeyframeTrack: Value is not a valid number.",this,o,l),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===js,r=t.length-1,a=1;for(let o=1;o<r;++o){let c=!1,l=t[o],h=t[o+1];if(l!==h&&(o!==1||l!==t[0]))if(s)c=!0;else{let f=o*n,u=f-n,m=f+n;for(let x=0;x!==n;++x){let b=e[f+x];if(b!==e[u+x]||b!==e[m+x]){c=!0;break}}}if(c){if(o!==a){t[a]=t[o];let f=o*n,u=a*n;for(let m=0;m!==n;++m)e[u+m]=e[f+m]}++a}}if(r>0){t[a]=t[r];for(let o=r*n,c=a*n,l=0;l!==n;++l)e[c+l]=e[o+l];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,$s(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Pl(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function Ll(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}ze.prototype.ValueTypeName="";ze.prototype.TimeBufferType=Float32Array;ze.prototype.ValueBufferType=Float32Array;ze.prototype.DefaultInterpolation=hr;var Wn=class extends ze{constructor(t,e,n){super(t,e,n)}};Wn.prototype.ValueTypeName="bool";Wn.prototype.ValueBufferType=Array;Wn.prototype.DefaultInterpolation=Zi;Wn.prototype.InterpolantFactoryMethodLinear=void 0;Wn.prototype.InterpolantFactoryMethodSmooth=void 0;var Tr=class extends ze{constructor(t,e,n,s){super(t,e,n,s)}};Tr.prototype.ValueTypeName="color";var Ar=class extends ze{constructor(t,e,n,s){super(t,e,n,s)}};Ar.prototype.ValueTypeName="number";var Er=class extends Hn{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=(n-e)/(s-e),l=t*o;for(let h=l+o;l!==h;l+=4)Qe.slerpFlat(r,0,a,l-o,a,l,c);return r}},ms=class extends ze{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new Er(this.times,this.values,this.getValueSize(),t)}};ms.prototype.ValueTypeName="quaternion";ms.prototype.InterpolantFactoryMethodSmooth=void 0;var Xn=class extends ze{constructor(t,e,n){super(t,e,n)}};Xn.prototype.ValueTypeName="string";Xn.prototype.ValueBufferType=Array;Xn.prototype.DefaultInterpolation=Zi;Xn.prototype.InterpolantFactoryMethodLinear=void 0;Xn.prototype.InterpolantFactoryMethodSmooth=void 0;var wr=class extends ze{constructor(t,e,n,s){super(t,e,n,s)}};wr.prototype.ValueTypeName="vector";var Rr=class{constructor(t,e,n){let s=this,r=!1,a=0,o=0,c,l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,f){return l.push(h,f),this},this.removeHandler=function(h){let f=l.indexOf(h);return f!==-1&&l.splice(f,2),this},this.getHandler=function(h){for(let f=0,u=l.length;f<u;f+=2){let m=l[f],x=l[f+1];if(m.global&&(m.lastIndex=0),m.test(h))return x}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Sc=new Rr,Cr=class{constructor(t){this.manager=t!==void 0?t:Sc,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};Cr.DEFAULT_MATERIAL_NAME="__DEFAULT";var Pi=class extends we{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Ot(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},gs=class extends Pi{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(we.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ot(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},Ka=new jt,Dl=new B,Nl=new B,Ir=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ut(512,512),this.mapType=Re,this.map=null,this.mapPass=null,this.matrix=new jt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new kn,this._frameExtents=new Ut(1,1),this._viewportCount=1,this._viewports=[new se(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;Dl.setFromMatrixPosition(t.matrixWorld),e.position.copy(Dl),Nl.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Nl),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,s){Ka.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(Ka,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,c=s?s.x/r.x:0,l=s?s.y/r.y:0;t.coordinateSystem===bi||t.reversedDepth?e.set(.5*a,0,0,.5*a+c,0,.5*o,0,.5*o+l,0,0,1,0,0,0,0,1):e.set(.5*a,0,0,.5*a+c,0,.5*o,0,.5*o+l,0,0,.5,.5,0,0,0,1),e.multiply(Ka)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},Ks=new B,Qs=new Qe,pn=new B,_s=class extends we{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new jt,this.projectionMatrix=new jt,this.projectionMatrixInverse=new jt,this.coordinateSystem=$e,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Ks,Qs,pn),pn.x===1&&pn.y===1&&pn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ks,Qs,pn.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){super.updateWorldMatrix(t,e,n),this.matrixWorld.decompose(Ks,Qs,pn),pn.x===1&&pn.y===1&&pn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ks,Qs,pn.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},On=new B,Ul=new Ut,Fl=new Ut,Le=class extends _s{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Ai*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(qi*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Ai*2*Math.atan(Math.tan(qi*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){On.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(On.x,On.y).multiplyScalar(-t/On.z),On.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(On.x,On.y).multiplyScalar(-t/On.z)}getViewSize(t,e){return this.getViewBounds(t,Ul,Fl),e.subVectors(Fl,Ul)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(qi*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let c=a.fullWidth,l=a.fullHeight;r+=a.offsetX*s/c,e-=a.offsetY*n/l,s*=a.width/c,n*=a.height/l}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var ii=class extends _s{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,a=n+t,o=s+e,c=s-e;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,a=r+l*this.view.width,o-=h*this.view.offsetY,c=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},no=class extends Ir{constructor(){super(new ii(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},xs=class extends Pi{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(we.DEFAULT_UP),this.updateMatrix(),this.target=new we,this.shadow=new no}dispose(){super.dispose(),this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}},vs=class extends Pi{constructor(t,e){super(t,e),this.isAmbientLight=!0,this.type="AmbientLight"}};var vi=-90,yi=1,Li=class extends we{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Le(vi,yi,t,e);s.layers=this.layers,this.add(s);let r=new Le(vi,yi,t,e);r.layers=this.layers,this.add(r);let a=new Le(vi,yi,t,e);a.layers=this.layers,this.add(a);let o=new Le(vi,yi,t,e);o.layers=this.layers,this.add(o);let c=new Le(vi,yi,t,e);c.layers=this.layers,this.add(c);let l=new Le(vi,yi,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,o,c]=e;for(let l of e)this.remove(l);if(t===$e)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===bi)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,c,l,h]=this.children,f=t.getRenderTarget(),u=t.getActiveCubeFace(),m=t.getActiveMipmapLevel(),x=t.xr.enabled;t.xr.enabled=!1;let b=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let p=!1;t.isWebGLRenderer===!0?p=t.state.buffers.depth.getReversed():p=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,2,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,3,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),t.setRenderTarget(n,4,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),n.texture.mipmapsAutoUpdate=b,t.setRenderTarget(n,5,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(f,u,m),t.xr.enabled=x,n.texture.needsPMREMUpdate=!0}},Pr=class extends Le{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var Oo="\\[\\]\\.:\\/",Xh=new RegExp("["+Oo+"]","g"),Bo="[^"+Oo+"]",qh="[^"+Oo.replace("\\.","")+"]",Yh=/((?:WC+[\/:])*)/.source.replace("WC",Bo),Zh=/(WCOD+)?/.source.replace("WCOD",qh),Jh=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Bo),$h=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Bo),Kh=new RegExp("^"+Yh+Zh+Jh+$h+"$"),Qh=["material","materials","bones","map"],io=class{constructor(t,e,n){let s=n||te.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},te=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Xh,"")}static parseTrackName(t){let e=Kh.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Qh.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let c=n(o.children);if(c)return c}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){wt("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=e.objectIndex;switch(n){case"materials":if(!t.material){Ct("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Ct("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Ct("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===l){l=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Ct("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Ct("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){Ct("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(l!==void 0){if(t[l]===void 0){Ct("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[l]}}let a=t[s];if(a===void 0){let l=e.nodeName;Ct("PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){Ct("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Ct("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(c=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};te.Composite=io;te.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};te.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};te.prototype.GetterByBindingType=[te.prototype._getValue_direct,te.prototype._getValue_array,te.prototype._getValue_arrayElement,te.prototype._getValue_toArray];te.prototype.SetterByBindingTypeAndVersioning=[[te.prototype._setValue_direct,te.prototype._setValue_direct_setNeedsUpdate,te.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[te.prototype._setValue_array,te.prototype._setValue_array_setNeedsUpdate,te.prototype._setValue_array_setMatrixWorldNeedsUpdate],[te.prototype._setValue_arrayElement,te.prototype._setValue_arrayElement_setNeedsUpdate,te.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[te.prototype._setValue_fromArray,te.prototype._setValue_fromArray_setNeedsUpdate,te.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Gm=new Float32Array(1);var Wo=class Wo{constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}};Wo.prototype.isMatrix2=!0;var so=Wo;function zo(i,t,e,n){let s=jh(n);switch(e){case To:return i*t;case Eo:return i*t/s.components*s.byteLength;case Wr:return i*t/s.components*s.byteLength;case qn:return i*t*2/s.components*s.byteLength;case Xr:return i*t*2/s.components*s.byteLength;case Ao:return i*t*3/s.components*s.byteLength;case He:return i*t*4/s.components*s.byteLength;case qr:return i*t*4/s.components*s.byteLength;case Ss:case Ms:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case bs:case Ts:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Zr:case $r:return Math.max(i,16)*Math.max(t,8)/4;case Yr:case Jr:return Math.max(i,8)*Math.max(t,8)/2;case Kr:case Qr:case ta:case ea:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case jr:case As:case na:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case ia:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case sa:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case ra:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case aa:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case oa:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case la:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case ca:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case ha:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case ua:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case da:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case fa:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case pa:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case ma:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case ga:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case _a:case xa:case va:return Math.ceil(i/4)*Math.ceil(t/4)*16;case ya:case Sa:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Es:case Ma:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function jh(i){switch(i){case Re:case yo:return{byteLength:1,components:1};case Fi:case So:case Ve:return{byteLength:2,components:1};case Vr:case Hr:return{byteLength:2,components:4};case Ge:case kr:case ke:return{byteLength:4,components:1};case Mo:case bo:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window!="undefined"&&(window.__THREE__?wt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function Hc(){let i=null,t=!1,e=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),e(r,a)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function tu(i){let t=new WeakMap;function e(o,c){let l=o.array,h=o.usage,f=l.byteLength,u=i.createBuffer();i.bindBuffer(c,u),i.bufferData(c,l,h),o.onUploadCallback();let m;if(l instanceof Float32Array)m=i.FLOAT;else if(typeof Float16Array!="undefined"&&l instanceof Float16Array)m=i.HALF_FLOAT;else if(l instanceof Uint16Array)o.isFloat16BufferAttribute?m=i.HALF_FLOAT:m=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)m=i.SHORT;else if(l instanceof Uint32Array)m=i.UNSIGNED_INT;else if(l instanceof Int32Array)m=i.INT;else if(l instanceof Int8Array)m=i.BYTE;else if(l instanceof Uint8Array)m=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)m=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:u,type:m,bytesPerElement:l.BYTES_PER_ELEMENT,version:o.version,size:f}}function n(o,c,l){let h=c.array,f=c.updateRanges;if(i.bindBuffer(l,o),f.length===0)i.bufferSubData(l,0,h);else{f.sort((m,x)=>m.start-x.start);let u=0;for(let m=1;m<f.length;m++){let x=f[u],b=f[m];b.start<=x.start+x.count+1?x.count=Math.max(x.count,b.start+b.count-x.start):(++u,f[u]=b)}f.length=u+1;for(let m=0,x=f.length;m<x;m++){let b=f[m];i.bufferSubData(l,b.start*h.BYTES_PER_ELEMENT,h,b.start,b.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let c=t.get(o);c&&(i.deleteBuffer(c.buffer),t.delete(o))}function a(o,c){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=t.get(o);(!h||h.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let l=t.get(o);if(l===void 0)t.set(o,e(o,c));else if(l.version<o.version){if(l.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,o,c),l.version=o.version}}return{get:s,remove:r,update:a}}var eu=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,nu=`#ifdef USE_ALPHAHASH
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
#endif`,iu=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,su=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,ru=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,au=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,ou=`#ifdef USE_AOMAP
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
#endif`,lu=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,cu=`#ifdef USE_BATCHING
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
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,hu=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,uu=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,du=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,fu=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,pu=`#ifdef USE_IRIDESCENCE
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
#endif`,mu=`#ifdef USE_BUMPMAP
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
#endif`,gu=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,_u=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,xu=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,vu=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,yu=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Su=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Mu=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,bu=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,Tu=`#define PI 3.141592653589793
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
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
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
} // validated`,Au=`vec3 transformedNormal = objectNormal;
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
#endif`,Eu=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,wu=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Ru=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Cu=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Iu="gl_FragColor = linearToOutputTexel( gl_FragColor );",Pu=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Lu=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,Du=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Nu=`#ifdef USE_ENVMAP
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
#endif`,Uu=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Fu=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,Ou=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Bu=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,zu=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Gu=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,ku=`#ifdef USE_GRADIENTMAP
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
}`,Vu=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Hu=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Wu=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Xu=`uniform bool receiveShadow;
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
	vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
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
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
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
#endif
#include <lightprobes_pars_fragment>`,qu=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					vec3 bentNormal = cross( bitangent, viewDir );
					bentNormal = normalize( cross( bentNormal, bitangent ) );
					bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
					return getIBLRetroRadiance( viewDir, bentNormal, roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,Yu=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Zu=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Ju=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,$u=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Ku=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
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
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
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
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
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
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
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
#endif`,Qu=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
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
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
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
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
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
		return 0.5 / max( gv + gl, EPSILON );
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
		float roughness = max( material.clearcoatRoughness, 0.045 );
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
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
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
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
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
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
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
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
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
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = texture2D( ltc_1, uvClearcoat );
			vec4 t2Clearcoat = texture2D( ltc_2, uvClearcoat );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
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
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness ) * RECIPROCAL_PI;
 	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuse = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness ) * ( 1.0 - totalScatteringDielectric );
	#else
		vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	#endif
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	vec3 indirectSpecular = radiance * singleScattering;
	indirectSpecular += multiScattering * cosineWeightedIrradiance;
	vec3 indirectDiffuse = diffuse * cosineWeightedIrradiance;
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
		indirectDiffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
	reflectedLight.indirectDiffuse += indirectDiffuse;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,ju=`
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
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = texture2D( dfgLUT, vec2( material.roughness, dotNVms ) ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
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
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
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
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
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
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,td=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,ed=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,nd=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5;
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = texture( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ) );
	vec4 s1 = texture( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ) );
	vec4 s2 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s3 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s4 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s5 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s6 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ) );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,id=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,sd=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,rd=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,ad=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,od=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,ld=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,cd=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,hd=`#if defined( USE_POINTS_UV )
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
#endif`,ud=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,dd=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,fd=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,pd=`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,md=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,gd=`#ifdef USE_MORPHTARGETS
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
#endif`,_d=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,xd=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
	#ifdef DOUBLE_SIDED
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
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,vd=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,yd=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Sd=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Md=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,bd=`#ifdef USE_NORMALMAP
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
#endif`,Td=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Ad=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Ed=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,wd=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Rd=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Cd=`vec3 packNormalToRGB( const in vec3 normal ) {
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
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,Id=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Pd=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Ld=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Dd=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Nd=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Ud=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Fd=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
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
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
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
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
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
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = texture2D( shadowMap, shadowCoord.xy ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = texture2D( shadowMap, shadowCoord.xy ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureCube( shadowMap, bd3D ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,Od=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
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
#endif`,Bd=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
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
#endif`,zd=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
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
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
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
}`,Gd=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,kd=`#ifdef USE_SKINNING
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
#endif`,Vd=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Hd=`#ifdef USE_SKINNING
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
#endif`,Wd=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Xd=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,qd=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Yd=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Zd=`#ifdef USE_TRANSMISSION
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
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,Jd=`#ifdef USE_TRANSMISSION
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
#endif`,$d=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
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
#endif`,Kd=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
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
#endif`,Qd=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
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
#endif`,jd=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,tf=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,ef=`uniform sampler2D t2D;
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
}`,nf=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,sf=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,rf=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,af=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,of=`#include <common>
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
}`,lf=`#if DEPTH_PACKING == 3200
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
}`,cf=`#define DISTANCE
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
}`,hf=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,uf=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,df=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ff=`uniform float scale;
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
}`,pf=`uniform vec3 diffuse;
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
}`,mf=`#include <common>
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
}`,gf=`uniform vec3 diffuse;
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
}`,_f=`#define LAMBERT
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
}`,xf=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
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
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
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
}`,vf=`#define MATCAP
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
}`,yf=`#define MATCAP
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
}`,Sf=`#define NORMAL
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
}`,Mf=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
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
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,bf=`#define PHONG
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
}`,Tf=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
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
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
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
}`,Af=`#define STANDARD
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
}`,Ef=`#define STANDARD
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
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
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
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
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
}`,wf=`#define TOON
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
}`,Rf=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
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
}`,Cf=`uniform float size;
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
}`,If=`uniform vec3 diffuse;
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
}`,Pf=`#include <common>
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
}`,Lf=`uniform vec3 color;
uniform float opacity;
#include <common>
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
	#include <premultiplied_alpha_fragment>
}`,Df=`uniform float rotation;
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
}`,Nf=`uniform vec3 diffuse;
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
}`,zt={alphahash_fragment:eu,alphahash_pars_fragment:nu,alphamap_fragment:iu,alphamap_pars_fragment:su,alphatest_fragment:ru,alphatest_pars_fragment:au,aomap_fragment:ou,aomap_pars_fragment:lu,batching_pars_vertex:cu,batching_vertex:hu,begin_vertex:uu,beginnormal_vertex:du,bsdfs:fu,iridescence_fragment:pu,bumpmap_pars_fragment:mu,clipping_planes_fragment:gu,clipping_planes_pars_fragment:_u,clipping_planes_pars_vertex:xu,clipping_planes_vertex:vu,color_fragment:yu,color_pars_fragment:Su,color_pars_vertex:Mu,color_vertex:bu,common:Tu,defaultnormal_vertex:Au,displacementmap_pars_vertex:Eu,displacementmap_vertex:wu,emissivemap_fragment:Ru,emissivemap_pars_fragment:Cu,colorspace_fragment:Iu,colorspace_pars_fragment:Pu,envmap_fragment:Lu,envmap_common_pars_fragment:Du,envmap_pars_fragment:Nu,envmap_pars_vertex:Uu,envmap_physical_pars_fragment:qu,envmap_vertex:Fu,fog_vertex:Ou,fog_pars_vertex:Bu,fog_fragment:zu,fog_pars_fragment:Gu,gradientmap_pars_fragment:ku,lightmap_pars_fragment:Vu,lights_lambert_fragment:Hu,lights_lambert_pars_fragment:Wu,lights_pars_begin:Xu,lights_toon_fragment:Yu,lights_toon_pars_fragment:Zu,lights_phong_fragment:Ju,lights_phong_pars_fragment:$u,lights_physical_fragment:Ku,lights_physical_pars_fragment:Qu,lights_fragment_begin:ju,lights_fragment_maps:td,lights_fragment_end:ed,lightprobes_pars_fragment:nd,logdepthbuf_fragment:id,logdepthbuf_pars_fragment:sd,logdepthbuf_pars_vertex:rd,logdepthbuf_vertex:ad,map_fragment:od,map_pars_fragment:ld,map_particle_fragment:cd,map_particle_pars_fragment:hd,metalnessmap_fragment:ud,metalnessmap_pars_fragment:dd,morphinstance_vertex:fd,morphcolor_vertex:pd,morphnormal_vertex:md,morphtarget_pars_vertex:gd,morphtarget_vertex:_d,normal_fragment_begin:xd,normal_fragment_maps:vd,normal_pars_fragment:yd,normal_pars_vertex:Sd,normal_vertex:Md,normalmap_pars_fragment:bd,clearcoat_normal_fragment_begin:Td,clearcoat_normal_fragment_maps:Ad,clearcoat_pars_fragment:Ed,iridescence_pars_fragment:wd,opaque_fragment:Rd,packing:Cd,premultiplied_alpha_fragment:Id,project_vertex:Pd,dithering_fragment:Ld,dithering_pars_fragment:Dd,roughnessmap_fragment:Nd,roughnessmap_pars_fragment:Ud,shadowmap_pars_fragment:Fd,shadowmap_pars_vertex:Od,shadowmap_vertex:Bd,shadowmask_pars_fragment:zd,skinbase_vertex:Gd,skinning_pars_vertex:kd,skinning_vertex:Vd,skinnormal_vertex:Hd,specularmap_fragment:Wd,specularmap_pars_fragment:Xd,tonemapping_fragment:qd,tonemapping_pars_fragment:Yd,transmission_fragment:Zd,transmission_pars_fragment:Jd,uv_pars_fragment:$d,uv_pars_vertex:Kd,uv_vertex:Qd,worldpos_vertex:jd,background_vert:tf,background_frag:ef,backgroundCube_vert:nf,backgroundCube_frag:sf,cube_vert:rf,cube_frag:af,depth_vert:of,depth_frag:lf,distance_vert:cf,distance_frag:hf,equirect_vert:uf,equirect_frag:df,linedashed_vert:ff,linedashed_frag:pf,meshbasic_vert:mf,meshbasic_frag:gf,meshlambert_vert:_f,meshlambert_frag:xf,meshmatcap_vert:vf,meshmatcap_frag:yf,meshnormal_vert:Sf,meshnormal_frag:Mf,meshphong_vert:bf,meshphong_frag:Tf,meshphysical_vert:Af,meshphysical_frag:Ef,meshtoon_vert:wf,meshtoon_frag:Rf,points_vert:Cf,points_frag:If,shadow_vert:Pf,shadow_frag:Lf,sprite_vert:Df,sprite_frag:Nf},ft={common:{diffuse:{value:new Ot(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new It},alphaMap:{value:null},alphaMapTransform:{value:new It},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new It}},envmap:{envMap:{value:null},envMapRotation:{value:new It},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new It}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new It}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new It},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new It},normalScale:{value:new Ut(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new It},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new It}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new It}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new It}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ot(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Ot(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new It},alphaTest:{value:0},uvTransform:{value:new It}},sprite:{diffuse:{value:new Ot(16777215)},opacity:{value:1},center:{value:new Ut(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new It},alphaMap:{value:null},alphaMapTransform:{value:new It},alphaTest:{value:0}}},xn={basic:{uniforms:Ce([ft.common,ft.specularmap,ft.envmap,ft.aomap,ft.lightmap,ft.fog]),vertexShader:zt.meshbasic_vert,fragmentShader:zt.meshbasic_frag},lambert:{uniforms:Ce([ft.common,ft.specularmap,ft.envmap,ft.aomap,ft.lightmap,ft.emissivemap,ft.bumpmap,ft.normalmap,ft.displacementmap,ft.fog,ft.lights,{emissive:{value:new Ot(0)},envMapIntensity:{value:1}}]),vertexShader:zt.meshlambert_vert,fragmentShader:zt.meshlambert_frag},phong:{uniforms:Ce([ft.common,ft.specularmap,ft.envmap,ft.aomap,ft.lightmap,ft.emissivemap,ft.bumpmap,ft.normalmap,ft.displacementmap,ft.fog,ft.lights,{emissive:{value:new Ot(0)},specular:{value:new Ot(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:zt.meshphong_vert,fragmentShader:zt.meshphong_frag},standard:{uniforms:Ce([ft.common,ft.envmap,ft.aomap,ft.lightmap,ft.emissivemap,ft.bumpmap,ft.normalmap,ft.displacementmap,ft.roughnessmap,ft.metalnessmap,ft.fog,ft.lights,{emissive:{value:new Ot(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:zt.meshphysical_vert,fragmentShader:zt.meshphysical_frag},toon:{uniforms:Ce([ft.common,ft.aomap,ft.lightmap,ft.emissivemap,ft.bumpmap,ft.normalmap,ft.displacementmap,ft.gradientmap,ft.fog,ft.lights,{emissive:{value:new Ot(0)}}]),vertexShader:zt.meshtoon_vert,fragmentShader:zt.meshtoon_frag},matcap:{uniforms:Ce([ft.common,ft.bumpmap,ft.normalmap,ft.displacementmap,ft.fog,{matcap:{value:null}}]),vertexShader:zt.meshmatcap_vert,fragmentShader:zt.meshmatcap_frag},points:{uniforms:Ce([ft.points,ft.fog]),vertexShader:zt.points_vert,fragmentShader:zt.points_frag},dashed:{uniforms:Ce([ft.common,ft.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:zt.linedashed_vert,fragmentShader:zt.linedashed_frag},depth:{uniforms:Ce([ft.common,ft.displacementmap]),vertexShader:zt.depth_vert,fragmentShader:zt.depth_frag},normal:{uniforms:Ce([ft.common,ft.bumpmap,ft.normalmap,ft.displacementmap,{opacity:{value:1}}]),vertexShader:zt.meshnormal_vert,fragmentShader:zt.meshnormal_frag},sprite:{uniforms:Ce([ft.sprite,ft.fog]),vertexShader:zt.sprite_vert,fragmentShader:zt.sprite_frag},background:{uniforms:{uvTransform:{value:new It},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:zt.background_vert,fragmentShader:zt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new It}},vertexShader:zt.backgroundCube_vert,fragmentShader:zt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:zt.cube_vert,fragmentShader:zt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:zt.equirect_vert,fragmentShader:zt.equirect_frag},distance:{uniforms:Ce([ft.common,ft.displacementmap,{referencePosition:{value:new B},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:zt.distance_vert,fragmentShader:zt.distance_frag},shadow:{uniforms:Ce([ft.lights,ft.fog,{color:{value:new Ot(0)},opacity:{value:1}}]),vertexShader:zt.shadow_vert,fragmentShader:zt.shadow_frag}};xn.physical={uniforms:Ce([xn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new It},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new It},clearcoatNormalScale:{value:new Ut(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new It},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new It},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new It},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new It},sheen:{value:0},sheenColor:{value:new Ot(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new It},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new It},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new It},transmissionSamplerSize:{value:new Ut},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new It},attenuationDistance:{value:0},attenuationColor:{value:new Ot(0)},specularColor:{value:new Ot(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new It},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new It},anisotropyVector:{value:new Ut},anisotropyMap:{value:null},anisotropyMapTransform:{value:new It}}]),vertexShader:zt.meshphysical_vert,fragmentShader:zt.meshphysical_frag};var Ta={r:0,b:0,g:0},Uf=new jt,Wc=new It;Wc.set(-1,0,0,0,1,0,0,0,1);function Ff(i,t,e,n,s,r){let a=new Ot(0),o=s===!0?0:1,c,l,h=null,f=0,u=null;function m(y){let E=y.isScene===!0?y.background:null;if(E&&E.isTexture){let M=y.backgroundBlurriness>0;E=t.get(E,M)}return E}function x(y){let E=!1,M=m(y);M===null?p(a,o):M&&M.isColor&&(p(M,1),E=!0);let w=i.xr.getEnvironmentBlendMode();w==="additive"?e.buffers.color.setClear(0,0,0,1,r):w==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||E)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function b(y,E){let M=m(E);M&&M.isCubeTexture?(l===void 0&&(l=new je(new Vn(1,1,1),new tn({name:"BackgroundCubeMaterial",uniforms:oi(xn.backgroundCube.uniforms),vertexShader:xn.backgroundCube.vertexShader,fragmentShader:xn.backgroundCube.fragmentShader,side:Me,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(w,A,g){this.matrixWorld.copyPosition(g.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(l)),l.material.uniforms.envMap.value=M,l.material.uniforms.backgroundBlurriness.value=E.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=E.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(Uf.makeRotationFromEuler(E.backgroundRotation)).transpose(),M.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(Wc),l.material.toneMapped=Ht.getTransfer(M.colorSpace)!==Yt,(h!==M||f!==M.version||u!==i.toneMapping)&&(l.material.needsUpdate=!0,h=M,f=M.version,u=i.toneMapping),l.layers.enableAll(),y.unshift(l,l.geometry,l.material,0,0,null)):M&&M.isTexture&&(c===void 0&&(c=new je(new ni(2,2),new tn({name:"BackgroundMaterial",uniforms:oi(xn.background.uniforms),vertexShader:xn.background.vertexShader,fragmentShader:xn.background.fragmentShader,side:gn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(c)),c.material.uniforms.t2D.value=M,c.material.uniforms.backgroundIntensity.value=E.backgroundIntensity,c.material.toneMapped=Ht.getTransfer(M.colorSpace)!==Yt,M.matrixAutoUpdate===!0&&M.updateMatrix(),c.material.uniforms.uvTransform.value.copy(M.matrix),(h!==M||f!==M.version||u!==i.toneMapping)&&(c.material.needsUpdate=!0,h=M,f=M.version,u=i.toneMapping),c.layers.enableAll(),y.unshift(c,c.geometry,c.material,0,0,null))}function p(y,E){y.getRGB(Ta,Fo(i)),e.buffers.color.setClear(Ta.r,Ta.g,Ta.b,E,r)}function d(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(y,E=1){a.set(y),o=E,p(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(y){o=y,p(a,o)},render:x,addToRenderList:b,dispose:d}}function Of(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=u(null),r=s,a=!1;function o(N,U,H,I,V){let q=!1,k=f(N,I,H,U);r!==k&&(r=k,l(r.object)),q=m(N,I,H,V),q&&x(N,I,H,V),V!==null&&t.update(V,i.ELEMENT_ARRAY_BUFFER),(q||a)&&(a=!1,M(N,U,H,I),V!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(V).buffer))}function c(){return i.createVertexArray()}function l(N){return i.bindVertexArray(N)}function h(N){return i.deleteVertexArray(N)}function f(N,U,H,I){let V=I.wireframe===!0,q=n[U.id];q===void 0&&(q={},n[U.id]=q);let k=N.isInstancedMesh===!0?N.id:0,et=q[k];et===void 0&&(et={},q[k]=et);let X=et[H.id];X===void 0&&(X={},et[H.id]=X);let Q=X[V];return Q===void 0&&(Q=u(c()),X[V]=Q),Q}function u(N){let U=[],H=[],I=[];for(let V=0;V<e;V++)U[V]=0,H[V]=0,I[V]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:U,enabledAttributes:H,attributeDivisors:I,object:N,attributes:{},index:null}}function m(N,U,H,I){let V=r.attributes,q=U.attributes,k=0,et=H.getAttributes();for(let X in et)if(et[X].location>=0){let j=V[X],St=q[X];if(St===void 0&&(X==="instanceMatrix"&&N.instanceMatrix&&(St=N.instanceMatrix),X==="instanceColor"&&N.instanceColor&&(St=N.instanceColor)),j===void 0||j.attribute!==St||St&&j.data!==St.data)return!0;k++}return r.attributesNum!==k||r.index!==I}function x(N,U,H,I){let V={},q=U.attributes,k=0,et=H.getAttributes();for(let X in et)if(et[X].location>=0){let j=q[X];j===void 0&&(X==="instanceMatrix"&&N.instanceMatrix&&(j=N.instanceMatrix),X==="instanceColor"&&N.instanceColor&&(j=N.instanceColor));let St={};St.attribute=j,j&&j.data&&(St.data=j.data),V[X]=St,k++}r.attributes=V,r.attributesNum=k,r.index=I}function b(){let N=r.newAttributes;for(let U=0,H=N.length;U<H;U++)N[U]=0}function p(N){d(N,0)}function d(N,U){let H=r.newAttributes,I=r.enabledAttributes,V=r.attributeDivisors;H[N]=1,I[N]===0&&(i.enableVertexAttribArray(N),I[N]=1),V[N]!==U&&(i.vertexAttribDivisor(N,U),V[N]=U)}function y(){let N=r.newAttributes,U=r.enabledAttributes;for(let H=0,I=U.length;H<I;H++)U[H]!==N[H]&&(i.disableVertexAttribArray(H),U[H]=0)}function E(N,U,H,I,V,q,k){k===!0?i.vertexAttribIPointer(N,U,H,V,q):i.vertexAttribPointer(N,U,H,I,V,q)}function M(N,U,H,I){b();let V=I.attributes,q=H.getAttributes(),k=U.defaultAttributeValues;for(let et in q){let X=q[et];if(X.location>=0){let Q=V[et];if(Q===void 0&&(et==="instanceMatrix"&&N.instanceMatrix&&(Q=N.instanceMatrix),et==="instanceColor"&&N.instanceColor&&(Q=N.instanceColor)),Q!==void 0){let j=Q.normalized,St=Q.itemSize,Lt=t.get(Q);if(Lt===void 0)continue;let J=Lt.buffer,pt=Lt.type,xt=Lt.bytesPerElement,At=pt===i.INT||pt===i.UNSIGNED_INT||Q.gpuType===kr;if(Q.isInterleavedBufferAttribute){let mt=Q.data,Nt=mt.isInterleavedBuffer===!0?mt.stride:mt.itemSize,oe=Q.offset;if(mt.isInstancedInterleavedBuffer||mt.isInstancedBufferAttribute){for(let Rt=0;Rt<X.locationSize;Rt++)d(X.location+Rt,mt.meshPerAttribute);N.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=mt.meshPerAttribute*mt.count)}else for(let Rt=0;Rt<X.locationSize;Rt++)p(X.location+Rt);i.bindBuffer(i.ARRAY_BUFFER,J);for(let Rt=0;Rt<X.locationSize;Rt++)E(X.location+Rt,St/X.locationSize,pt,j,Nt*xt,(oe+St/X.locationSize*Rt)*xt,At)}else{if(Q.isInstancedBufferAttribute){for(let mt=0;mt<X.locationSize;mt++)d(X.location+mt,Q.meshPerAttribute);N.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=Q.meshPerAttribute*Q.count)}else for(let mt=0;mt<X.locationSize;mt++)p(X.location+mt);i.bindBuffer(i.ARRAY_BUFFER,J);for(let mt=0;mt<X.locationSize;mt++)E(X.location+mt,St/X.locationSize,pt,j,St*xt,St/X.locationSize*mt*xt,At)}}else if(k!==void 0){let j=k[et];if(j!==void 0)switch(j.length){case 2:i.vertexAttrib2fv(X.location,j);break;case 3:i.vertexAttrib3fv(X.location,j);break;case 4:i.vertexAttrib4fv(X.location,j);break;default:i.vertexAttrib1fv(X.location,j)}}}}y()}function w(){L();for(let N in n){let U=n[N];for(let H in U){let I=U[H];for(let V in I){let q=I[V];for(let k in q)h(q[k].object),delete q[k];delete I[V]}}delete n[N]}}function A(N){if(n[N.id]===void 0)return;let U=n[N.id];for(let H in U){let I=U[H];for(let V in I){let q=I[V];for(let k in q)h(q[k].object),delete q[k];delete I[V]}}delete n[N.id]}function g(N){for(let U in n){let H=n[U];for(let I in H){let V=H[I];if(V[N.id]===void 0)continue;let q=V[N.id];for(let k in q)h(q[k].object),delete q[k];delete V[N.id]}}}function S(N){for(let U in n){let H=n[U],I=N.isInstancedMesh===!0?N.id:0,V=H[I];if(V!==void 0){for(let q in V){let k=V[q];for(let et in k)h(k[et].object),delete k[et];delete V[q]}delete H[I],Object.keys(H).length===0&&delete n[U]}}}function L(){C(),a=!0,r!==s&&(r=s,l(r.object))}function C(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:L,resetDefaultState:C,dispose:w,releaseStatesOfGeometry:A,releaseStatesOfObject:S,releaseStatesOfProgram:g,initAttributes:b,enableAttribute:p,disableUnusedAttributes:y}}function Bf(i,t,e){let n;function s(c){n=c}function r(c,l){i.drawArrays(n,c,l),e.update(l,n,1)}function a(c,l,h){h!==0&&(i.drawArraysInstanced(n,c,l,h),e.update(l,n,h))}function o(c,l,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,l,0,h);let u=0;for(let m=0;m<h;m++)u+=l[m];e.update(u,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function zf(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let g=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(g.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(g){return!(g!==He&&n.convert(g)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(g){let S=g===Ve&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(g!==Re&&g!==ke&&!S&&n.convert(g)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function c(g){if(g==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";g="mediump"}return g==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp",h=c(l);h!==l&&(wt("WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);let f=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),u=e.logarithmicDepthBuffer===!0&&f===!1;e.reversedDepthBuffer===!0&&f===!1&&wt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&f===!0&&wt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let m=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),b=i.getParameter(i.MAX_TEXTURE_SIZE),p=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),d=i.getParameter(i.MAX_VERTEX_ATTRIBS),y=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),E=i.getParameter(i.MAX_VARYING_VECTORS),M=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),w=i.getParameter(i.MAX_SAMPLES),A=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:o,precision:l,logarithmicDepthBuffer:u,reversedDepthBuffer:f,maxTextures:m,maxVertexTextures:x,maxTextureSize:b,maxCubemapSize:p,maxAttributes:d,maxVertexUniforms:y,maxVaryings:E,maxFragmentUniforms:M,maxSamples:w,samples:A}}function Gf(i){let t=this,e=null,n=0,s=!1,r=!1,a=new ln,o=new It,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(f,u){let m=f.length!==0||u||n!==0||s;return s=u,n=f.length,m},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,u){e=h(f,u,0)},this.setState=function(f,u,m){let x=f.clippingPlanes,b=f.clipIntersection,p=f.clipShadows,d=i.get(f);if(!s||x===null||x.length===0||r&&!p)r?h(null):l();else{let y=r?0:n,E=y*4,M=d.clippingState||null;c.value=M,M=h(x,u,E,m);for(let w=0;w!==E;++w)M[w]=e[w];d.clippingState=M,this.numIntersection=b?this.numPlanes:0,this.numPlanes+=y}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(f,u,m,x){let b=f!==null?f.length:0,p=null;if(b!==0){if(p=c.value,x!==!0||p===null){let d=m+b*4,y=u.matrixWorldInverse;o.getNormalMatrix(y),(p===null||p.length<d)&&(p=new Float32Array(d));for(let E=0,M=m;E!==b;++E,M+=4)a.copy(f[E]).applyMatrix4(y,o),a.normal.toArray(p,M),p[M+3]=a.constant}c.value=p,c.needsUpdate=!0}return t.numPlanes=b,t.numIntersection=0,p}}var Cs=class extends De{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new ss(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Vn(5,5,5),r=new tn({name:"CubemapFromEquirect",uniforms:oi(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Me,blending:wn});r.uniforms.tEquirect.value=e;let a=new je(s,r),o=e.minFilter;return e.minFilter===dn&&(e.minFilter=Se),new Li(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}},Mc=256,kf=3,Vf=20,Xc=256,qc=16,Hf=3,Wf=new B,Xf=new Ot,Ea=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Li(1,10,null),this._boxMesh=new je(new Vn(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:a=256,position:o=Wf}=r,c=this._renderer;this._setSize(a);let l=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let f=c.autoClear,u=c.autoClearColor,m=c.autoClearDepth,x=c.autoClearStencil,b=t.background;c.autoClear=!0,c.autoClearColor=!0,c.autoClearDepth=!0,c.autoClearStencil=!0,b===null&&(t.background=c.getClearColor(Xf));let p=new Li(n,s,h);return p.position.copy(o),p.update(c,t),c.autoClear=f,c.autoClearColor=u,c.autoClearDepth=m,c.autoClearStencil=x,t.background=b,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(l,e)),this._applyPMREM(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Ac(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Tc(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(Mc,Do(t))}_fromTexture(t,e){t.mapping===ri||t.mapping===Ui?this._setSize(t.image.length===0?Mc:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._textureToCubemap(t),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=bc(t,!1,!1),n=Math.log2(t)-kf;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=bc(e,!0,t)),this._sourceTarget}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(t,e,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}_textureToCubemap(t){let e;t.mapping===ri||t.mapping===Ui?(this._cubemapMaterial===null&&(this._cubemapMaterial=Ac()),e=this._cubemapMaterial,e.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Tc()),e=this._equirectMaterial),e.uniforms.envMap.value=t,this._renderCube(this._getSourceTarget(),0,e)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=qf(),this._integrationMaterial=Yf());let e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/qc);for(let a=0;a<=n;a++){let o=i.lodToRoughness(a,n);if(a>n-Hf)r.roughness.value=o,this._renderCube(t,a,this._integrationMaterial);else{let c=o>0?Math.log2(e)+.5*Math.log2(6/(Xc*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=c,this._renderCube(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=Zf());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(t,0,n),s.envMap.value=t.texture,this._renderCube(r,0,n)}};function bc(i,t,e){return new Cs(i,{minFilter:dn,generateMipmaps:t,type:Ve,colorSpace:ti,depthBuffer:e})}function Is(i,t,e){return new tn({name:i,uniforms:t,vertexShader:zt.cube_vert,fragmentShader:e,side:Me,blending:wn,depthTest:!1,depthWrite:!1})}function qf(){return Is("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Xc}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function Yf(){return Is("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:qc}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function Zf(){return Is("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Vf}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function Tc(){return Is("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function Ac(){return Is("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function Jf(i){let t=new WeakMap,e=new WeakMap,n=null;function s(u,m=!1){return u==null?null:m?a(u):r(u)}function r(u){if(u&&u.isTexture){let m=u.mapping;if(m===Br||m===zr)if(t.has(u)){let x=t.get(u).texture;return o(x,u.mapping)}else{let x=u.image;if(x&&x.height>0){let b=new Cs(x.height);return b.fromEquirectangularTexture(i,u),t.set(u,b),u.addEventListener("dispose",l),o(b.texture,u.mapping)}else return null}}return u}function a(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){let m=u.mapping,x=m===Br||m===zr,b=m===ri||m===Ui;if(x||b){let p=e.get(u),d=p!==void 0?p.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==d)return n===null&&(n=new Ea(i)),p=x?n.fromEquirectangular(u,p):n.fromCubemap(u,p),p.texture.pmremVersion=u.pmremVersion,e.set(u,p),p.texture;if(p!==void 0)return p.texture;{let y=u.image;return x&&y&&y.height>0||b&&y&&c(y)?(n===null&&(n=new Ea(i)),p=x?n.fromEquirectangular(u):n.fromCubemap(u),p.texture.pmremVersion=u.pmremVersion,e.set(u,p),u.addEventListener("dispose",h),p.texture):null}}}return u}function o(u,m){return m===Br?u.mapping=ri:m===zr&&(u.mapping=Ui),u}function c(u){let m=0,x=6;for(let b=0;b<x;b++)u[b]!==void 0&&m++;return m===x}function l(u){let m=u.target;m.removeEventListener("dispose",l);let x=t.get(m);x!==void 0&&(t.delete(m),x.dispose())}function h(u){let m=u.target;m.removeEventListener("dispose",h);let x=e.get(m);x!==void 0&&(e.delete(m),x.dispose())}function f(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:f}}function $f(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&Xi("WebGLRenderer: "+n+" extension not supported."),s}}}function Kf(i,t,e,n){let s={},r=new WeakMap,a=new FinalizationRegistry(x=>delete s[x]);function o(x){c(x.target)}function c(x){x.index!==null&&t.remove(x.index);for(let p in x.attributes)t.remove(x.attributes[p]);x.removeEventListener("dispose",o),delete s[x.id],a.unregister(x);let b=r.get(x);b&&(t.remove(b),r.delete(x)),n.releaseStatesOfGeometry(x),x.isInstancedBufferGeometry===!0&&delete x._maxInstanceCount,e.memory.geometries--}function l(x,b){return s[b.id]!==void 0||(b.addEventListener("dispose",o),s[b.id]=new WeakRef(b),a.register(b,b.id,b),e.memory.geometries++),b}function h(x){let b=x.attributes;for(let p in b)t.update(b[p],i.ARRAY_BUFFER)}function f(x){let b=x.index,p=x.attributes.position,d=0;if(p===void 0)return;let y=b!==null?b.array.length:p.array.length/3-1,E=p.count>=65535?is:ns,M=new E(Math.ceil(y/3)*6,1),w=M.array;if(b!==null){let g=b.array;d=b.version;for(let S=0,L=0;S<y;S+=3){let C=g[S+0],N=g[S+1],U=g[S+2];w[L++]=C,w[L++]=N,w[L++]=N,w[L++]=U,w[L++]=U,w[L++]=C}}else{d=p.version;for(let g=0,S=0;g<y;g+=3){let L=g+0,C=g+1,N=g+2;w[S++]=L,w[S++]=C,w[S++]=C,w[S++]=N,w[S++]=N,w[S++]=L}}M.version=d;let A=r.get(x);A&&t.remove(A),r.set(x,M)}function u(x){let b=r.get(x);if(b){let p=x.index;p!==null&&b.version<p.version&&f(x)}else f(x);return r.get(x)}function m(){for(let x in s){let b=s[x].deref();b!==void 0&&c(b)}}return{get:l,update:h,getWireframeAttribute:u,dispose:m}}function Qf(i,t,e){let n;function s(f){n=f}let r,a;function o(f){r=f.type,a=f.bytesPerElement}function c(f,u){i.drawElements(n,u,r,f*a),e.update(u,n,1)}function l(f,u,m){m!==0&&(i.drawElementsInstanced(n,u,r,f*a,m),e.update(u,n,m))}function h(f,u,m){if(m===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,u,0,r,f,0,m);let b=0;for(let p=0;p<m;p++)b+=u[p];e.update(b,n,1)}this.setMode=s,this.setIndex=o,this.render=c,this.renderInstances=l,this.renderMultiDraw=h}function jf(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=o*(r/3);break;case i.LINES:e.lines+=o*(r/2);break;case i.LINE_STRIP:e.lines+=o*(r-1);break;case i.LINE_LOOP:e.lines+=o*r;break;case i.POINTS:e.points+=o*r;break;default:Ct("WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function tp(i,t,e){let n=new WeakMap,s=new se;function r(a,o,c){let l=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,f=h!==void 0?h.length:0,u=n.get(o);if(u===void 0||u.count!==f){let L=function(){g.dispose(),n.delete(o),o.removeEventListener("dispose",L)};u!==void 0&&u.texture.dispose();let m=o.morphAttributes.position!==void 0,x=o.morphAttributes.normal!==void 0,b=o.morphAttributes.color!==void 0,p=o.morphAttributes.position||[],d=o.morphAttributes.normal||[],y=o.morphAttributes.color||[],E=0;m===!0&&(E=1),x===!0&&(E=2),b===!0&&(E=3);let M=o.attributes.position.count*E,w=1;M>t.maxTextureSize&&(w=Math.ceil(M/t.maxTextureSize),M=t.maxTextureSize);let A=new Float32Array(M*w*4*f),g=new Ki(A,M,w,f);g.type=ke,g.needsUpdate=!0;let S=E*4;for(let C=0;C<f;C++){let N=p[C],U=d[C],H=y[C],I=M*w*4*C;for(let V=0;V<N.count;V++){let q=V*S;m===!0&&(s.fromBufferAttribute(N,V),A[I+q+0]=s.x,A[I+q+1]=s.y,A[I+q+2]=s.z,A[I+q+3]=0),x===!0&&(s.fromBufferAttribute(U,V),A[I+q+4]=s.x,A[I+q+5]=s.y,A[I+q+6]=s.z,A[I+q+7]=0),b===!0&&(s.fromBufferAttribute(H,V),A[I+q+8]=s.x,A[I+q+9]=s.y,A[I+q+10]=s.z,A[I+q+11]=H.itemSize===4?s.w:1)}}u={count:f,texture:g,size:new Ut(M,w)},n.set(o,u),o.addEventListener("dispose",L)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let m=0;for(let b=0;b<l.length;b++)m+=l[b];let x=o.morphTargetsRelative?1:1-m;c.getUniforms().setValue(i,"morphTargetBaseInfluence",x),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",u.texture,e),c.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}return{update:r}}function ep(i,t,e,n,s){let r=new WeakMap;function a(l){let h=s.render.frame,f=l.geometry,u=t.get(l,f);if(r.get(u)!==h&&(t.update(u),r.set(u,h)),l.isInstancedMesh&&(l.hasEventListener("dispose",c)===!1&&l.addEventListener("dispose",c),r.get(l)!==h&&(e.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,i.ARRAY_BUFFER),r.set(l,h))),l.isSkinnedMesh){let m=l.skeleton;r.get(m)!==h&&(m.update(),r.set(m,h))}return u}function o(){r=new WeakMap}function c(l){let h=l.target;h.removeEventListener("dispose",c),n.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:a,dispose:o}}var np={[uo]:"LINEAR_TONE_MAPPING",[fo]:"REINHARD_TONE_MAPPING",[po]:"CINEON_TONE_MAPPING",[mo]:"ACES_FILMIC_TONE_MAPPING",[_o]:"AGX_TONE_MAPPING",[xo]:"NEUTRAL_TONE_MAPPING",[go]:"CUSTOM_TONE_MAPPING"};function ip(i,t,e,n,s,r){let a=new De(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,c=null,l=null,h=new Fe;h.setAttribute("position",new ie([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new ie([0,2,0,0,2,0],2));let f=new _r({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),u=new je(h,f),m=new ii(-1,1,1,-1,0,1),x=null,b=null,p=!1,d,y=null,E=[],M=!1;this.setSize=function(w,A){a.setSize(w,A),o!==null&&o.setSize(w,A),c!==null&&c.setSize(w,A);for(let g=0;g<E.length;g++){let S=E[g];S.setSize&&S.setSize(w,A)}},this.setEffects=function(w){E=w,M=E.length>0&&E[0].isRenderPass===!0;let A=a.width,g=a.height;E.length>0&&o===null&&(o=new De(A,g,{type:Ve,depthBuffer:!1,stencilBuffer:!1}),c=new De(A,g,{type:Ve,depthBuffer:!1,stencilBuffer:!1}));let S=s===!0&&E.some(L=>L.needsDepthTexture===!0);S!==(a.depthTexture!==null)&&(S===!0&&l===null&&(l=new un(A,g),r===!0&&(l.format=Cn,l.type=ai)),a.dispose(),a.depthTexture=S?l:null,a.resolveDepthBuffer=S,a.storeMultisampledDepthBuffer=S);for(let L=0;L<E.length;L++){let C=E[L];C.setSize&&C.setSize(A,g),S&&C.needsDepthTexture===!0&&C.setDepthTexture&&C.setDepthTexture(l)}},this.begin=function(w,A){if(p||w.toneMapping===nn&&E.length===0)return!1;if(y=A,A!==null){let g=A.width,S=A.height;(a.width!==g||a.height!==S)&&this.setSize(g,S)}return M===!1&&w.setRenderTarget(a),d=w.toneMapping,w.toneMapping=nn,!0},this.hasRenderPass=function(){return M},this.end=function(w,A){w.toneMapping=d,p=!0;let g=a,S=o;for(let L=0;L<E.length;L++){let C=E[L];C.enabled!==!1&&(C.render(w,S,g,A),C.needsSwap!==!1&&(g=S,S=S===o?c:o))}if(x!==w.outputColorSpace||b!==w.toneMapping){x=w.outputColorSpace,b=w.toneMapping,f.defines={},Ht.getTransfer(x)===Yt&&(f.defines.SRGB_TRANSFER="");let L=np[b];L&&(f.defines[L]=""),f.needsUpdate=!0}f.uniforms.tDiffuse.value=g.texture,w.setRenderTarget(y),w.render(u,m),y=null,p=!1},this.isCompositing=function(){return p},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),c!==null&&c.dispose(),h.dispose(),f.dispose()}}var Yc=new Ue,Zc=new un(1,1),Jc=new rs(1),$c=new Ki,Kc=new fr,Qc=new ss,Ec=[],wc=[],Rc=new Float32Array(16),Cc=new Float32Array(9),Ic=new Float32Array(4);function zi(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=Ec[s];if(r===void 0&&(r=new Float32Array(s),Ec[s]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,i[a].toArray(r,o)}return r}function fe(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function pe(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Ra(i,t){let e=wc[t];e===void 0&&(e=new Int32Array(t),wc[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function sp(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function rp(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(fe(e,t))return;i.uniform2fv(this.addr,t),pe(e,t)}}function ap(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(fe(e,t))return;i.uniform3fv(this.addr,t),pe(e,t)}}function op(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(fe(e,t))return;i.uniform4fv(this.addr,t),pe(e,t)}}function lp(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(fe(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),pe(e,t)}else{if(fe(e,n))return;Ic.set(n),i.uniformMatrix2fv(this.addr,!1,Ic),pe(e,n)}}function cp(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(fe(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),pe(e,t)}else{if(fe(e,n))return;Cc.set(n),i.uniformMatrix3fv(this.addr,!1,Cc),pe(e,n)}}function hp(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(fe(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),pe(e,t)}else{if(fe(e,n))return;Rc.set(n),i.uniformMatrix4fv(this.addr,!1,Rc),pe(e,n)}}function up(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function dp(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(fe(e,t))return;i.uniform2iv(this.addr,t),pe(e,t)}}function fp(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(fe(e,t))return;i.uniform3iv(this.addr,t),pe(e,t)}}function pp(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(fe(e,t))return;i.uniform4iv(this.addr,t),pe(e,t)}}function mp(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function gp(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(fe(e,t))return;i.uniform2uiv(this.addr,t),pe(e,t)}}function _p(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(fe(e,t))return;i.uniform3uiv(this.addr,t),pe(e,t)}}function xp(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(fe(e,t))return;i.uniform4uiv(this.addr,t),pe(e,t)}}function Ca(i){return i.version===0&&(i.compareFunction=Co,i.needsUpdate=!0),i}function vp(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=Ca(Zc):r=Yc,e.setTexture2D(t||r,s)}function yp(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||Kc,s)}function Sp(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=Ca(Jc):r=Qc,e.setTextureCube(t||r,s)}function Mp(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||$c,s)}function bp(i){switch(i){case 5126:return sp;case 35664:return rp;case 35665:return ap;case 35666:return op;case 35674:return lp;case 35675:return cp;case 35676:return hp;case 5124:case 35670:return up;case 35667:case 35671:return dp;case 35668:case 35672:return fp;case 35669:case 35673:return pp;case 5125:return mp;case 36294:return gp;case 36295:return _p;case 36296:return xp;case 35678:case 36198:case 36298:case 36306:case 35682:return vp;case 35679:case 36299:case 36307:return yp;case 35680:case 36300:case 36308:case 36293:return Sp;case 36289:case 36303:case 36311:case 36292:return Mp}}function Tp(i,t){i.uniform1fv(this.addr,t)}function Ap(i,t){let e=zi(t,this.size,2);i.uniform2fv(this.addr,e)}function Ep(i,t){let e=zi(t,this.size,3);i.uniform3fv(this.addr,e)}function wp(i,t){let e=zi(t,this.size,4);i.uniform4fv(this.addr,e)}function Rp(i,t){let e=zi(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function Cp(i,t){let e=zi(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function Ip(i,t){let e=zi(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function Pp(i,t){i.uniform1iv(this.addr,t)}function Lp(i,t){i.uniform2iv(this.addr,t)}function Dp(i,t){i.uniform3iv(this.addr,t)}function Np(i,t){i.uniform4iv(this.addr,t)}function Up(i,t){i.uniform1uiv(this.addr,t)}function Fp(i,t){i.uniform2uiv(this.addr,t)}function Op(i,t){i.uniform3uiv(this.addr,t)}function Bp(i,t){i.uniform4uiv(this.addr,t)}function zp(i,t,e){let n=this.cache,s=t.length,r=Ra(e,s);fe(n,r)||(i.uniform1iv(this.addr,r),pe(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=Ca(Zc):a=Yc;for(let o=0;o!==s;++o)e.setTexture2D(t[o]||a,r[o])}function Gp(i,t,e){let n=this.cache,s=t.length,r=Ra(e,s);fe(n,r)||(i.uniform1iv(this.addr,r),pe(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||Kc,r[a])}function kp(i,t,e){let n=this.cache,s=t.length,r=Ra(e,s);fe(n,r)||(i.uniform1iv(this.addr,r),pe(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=Ca(Jc):a=Qc;for(let o=0;o!==s;++o)e.setTextureCube(t[o]||a,r[o])}function Vp(i,t,e){let n=this.cache,s=t.length,r=Ra(e,s);fe(n,r)||(i.uniform1iv(this.addr,r),pe(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||$c,r[a])}function Hp(i){switch(i){case 5126:return Tp;case 35664:return Ap;case 35665:return Ep;case 35666:return wp;case 35674:return Rp;case 35675:return Cp;case 35676:return Ip;case 5124:case 35670:return Pp;case 35667:case 35671:return Lp;case 35668:case 35672:return Dp;case 35669:case 35673:return Np;case 5125:return Up;case 36294:return Fp;case 36295:return Op;case 36296:return Bp;case 35678:case 36198:case 36298:case 36306:case 35682:return zp;case 35679:case 36299:case 36307:return Gp;case 35680:case 36300:case 36308:case 36293:return kp;case 36289:case 36303:case 36311:case 36292:return Vp}}var Yo=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=bp(e.type)}},Zo=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Hp(e.type)}},Jo=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],n)}}},Xo=/(\w+)(\])?(\[|\.)?/g;function Pc(i,t){i.seq.push(t),i.map[t.id]=t}function Wp(i,t,e){let n=i.name,s=n.length;for(Xo.lastIndex=0;;){let r=Xo.exec(n),a=Xo.lastIndex,o=r[1],c=r[2]==="]",l=r[3];if(c&&(o=o|0),l===void 0||l==="["&&a+2===s){Pc(e,l===void 0?new Yo(o,i,t):new Zo(o,i,t));break}else{let f=e.map[o];f===void 0&&(f=new Jo(o),Pc(e,f)),e=f}}}var Bi=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=t.getActiveUniform(e,a),c=t.getUniformLocation(e,o.name);Wp(o,c,this)}let s=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],c=n[o.id];c.needsUpdate!==!1&&o.setValue(t,c.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&n.push(a)}return n}};function Lc(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var Xp=37297,qp=0;function Yp(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}var Dc=new It;function Zp(i){Ht._getMatrix(Dc,Ht.workingColorSpace,i);let t=`mat3( ${Dc.elements.map(e=>e.toFixed(4))} )`;switch(Ht.getTransfer(i)){case Ji:return[t,"LinearTransferOETF"];case Yt:return[t,"sRGBTransferOETF"];default:return wt("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Nc(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+Yp(i.getShaderSource(t),o)}else return r}function Jp(i,t){let e=Zp(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var $p={[uo]:"Linear",[fo]:"Reinhard",[po]:"Cineon",[mo]:"ACESFilmic",[_o]:"AgX",[xo]:"Neutral",[go]:"Custom"};function Kp(i,t){let e=$p[t];return e===void 0?(wt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Aa=new B;function Qp(){Ht.getLuminanceCoefficients(Aa);let i=Aa.x.toFixed(4),t=Aa.y.toFixed(4),e=Aa.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function jp(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Rs).join(`
`)}function tm(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function em(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:o}}return e}function Rs(i){return i!==""}function Uc(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Fc(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var nm=/^[ \t]*#include +<([\w\d./]+)>/gm;function $o(i){return i.replace(nm,im)}function im(i,t){let e=zt[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return $o(e)}var sm=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Oc(i){return i.replace(sm,rm)}function rm(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Bc(i){let t=`precision ${i.precision} float;
	precision ${i.precision} int;
	precision ${i.precision} sampler2D;
	precision ${i.precision} samplerCube;
	precision ${i.precision} sampler3D;
	precision ${i.precision} sampler2DArray;
	precision ${i.precision} sampler2DShadow;
	precision ${i.precision} samplerCubeShadow;
	precision ${i.precision} sampler2DArrayShadow;
	precision ${i.precision} isampler2D;
	precision ${i.precision} isampler3D;
	precision ${i.precision} isamplerCube;
	precision ${i.precision} isampler2DArray;
	precision ${i.precision} usampler2D;
	precision ${i.precision} usampler3D;
	precision ${i.precision} usamplerCube;
	precision ${i.precision} usampler2DArray;
	`;return i.precision==="highp"?t+=`
#define HIGH_PRECISION`:i.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}var am={[si]:"SHADOWMAP_TYPE_PCF",[Di]:"SHADOWMAP_TYPE_VSM"};function om(i){return am[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var lm={[Ui]:"ENVMAP_MODE_REFRACTION"};function cm(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":lm[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var hm={[Or]:"ENVMAP_BLENDING_MULTIPLY",[tc]:"ENVMAP_BLENDING_MIX",[ec]:"ENVMAP_BLENDING_ADD"};function um(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":hm[i.combine]||"ENVMAP_BLENDING_NONE"}function dm(i,t,e,n){let s=i.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,c=om(e),l=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=cm(e),f=um(e),u=jp(e),m=tm(r),x=s.createProgram(),b,p,d=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(b=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(Rs).join(`
`),b.length>0&&(b+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(Rs).join(`
`),p.length>0&&(p+=`
`)):(b=[Bc(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Rs).join(`
`),p=[Bc(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+h:"",e.envMap?"#define "+f:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==nn?"#define TONE_MAPPING":"",e.toneMapping!==nn?zt.tonemapping_pars_fragment:"",e.toneMapping!==nn?Kp("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",zt.colorspace_pars_fragment,Jp("linearToOutputTexel",e.outputColorSpace),Qp(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Rs).join(`
`)),a=$o(a),a=Uc(a,e),a=Fc(a,e),o=$o(o),o=Uc(o,e),o=Fc(o,e),a=Oc(a),o=Oc(o),e.isRawShaderMaterial!==!0&&(d=`#version 300 es
`,b=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+b,p=["#define varying in",e.glslVersion===Io?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Io?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let y=d+b+a,E=d+p+o,M=Lc(s,s.VERTEX_SHADER,y),w=Lc(s,s.FRAGMENT_SHADER,E);s.attachShader(x,M),s.attachShader(x,w),e.index0AttributeName!==void 0?s.bindAttribLocation(x,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function A(C){if(i.debug.checkShaderErrors){let N=s.getProgramInfoLog(x)||"",U=s.getShaderInfoLog(M)||"",H=s.getShaderInfoLog(w)||"",I=N.trim(),V=U.trim(),q=H.trim(),k=!0,et=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(k=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,x,M,w);else{let X=Nc(s,M,"vertex"),Q=Nc(s,w,"fragment");Ct("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+I+`
`+X+`
`+Q)}else I!==""?wt("WebGLProgram: Program Info Log:",I):(V===""||q==="")&&(et=!1);et&&(C.diagnostics={runnable:k,programLog:I,vertexShader:{log:V,prefix:b},fragmentShader:{log:q,prefix:p}})}s.deleteShader(M),s.deleteShader(w),g=new Bi(s,x),S=em(s,x)}let g;this.getUniforms=function(){return g===void 0&&A(this),g};let S;this.getAttributes=function(){return S===void 0&&A(this),S};let L=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return L===!1&&(L=s.getProgramParameter(x,Xp)),L},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=qp++,this.cacheKey=t,this.usedTimes=1,this.program=x,this.vertexShader=M,this.fragmentShader=w,this}var fm=0,Ko=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Qo(t),e.set(t,n)),n}},Qo=class{constructor(t){this.id=fm++,this.code=t,this.usedTimes=0}};function pm(i){return i===qn||i===As||i===Es}function mm(i,t,e,n,s,r){let a=new Qi,o=new Ko,c=new Set,l=[],h=new Map,f=n.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function m(g){return c.add(g),g===0?"uv":`uv${g}`}function x(g,S,L,C,N,U){let H=C.fog,I=N.geometry,V=g.isMeshStandardMaterial||g.isMeshLambertMaterial||g.isMeshPhongMaterial?C.environment:null,q=g.isMeshStandardMaterial||g.isMeshLambertMaterial&&!g.envMap||g.isMeshPhongMaterial&&!g.envMap,k=t.get(g.envMap||V,q),et=u[g.type],X=n.precision;g.precision!==null&&(X=n.getMaxPrecision(g.precision),X!==g.precision&&wt("WebGLProgram.getParameters:",g.precision,"not supported, using",X,"instead."));let Q=I.morphAttributes.position||I.morphAttributes.normal||I.morphAttributes.color,j=Q!==void 0?Q.length:0,St=0;I.morphAttributes.position!==void 0&&(St=1),I.morphAttributes.normal!==void 0&&(St=2),I.morphAttributes.color!==void 0&&(St=3);let Lt,J,pt,xt;if(et){let dt=xn[et];Lt=dt.vertexShader,J=dt.fragmentShader}else{Lt=g.vertexShader,J=g.fragmentShader;let dt=o.getVertexShaderStage(g),Jt=o.getFragmentShaderStage(g);o.update(g,dt,Jt),pt=dt.id,xt=Jt.id}let At=i.getRenderTarget(),mt=i.state.buffers.depth.getReversed(),Nt=N.isInstancedMesh===!0,oe=N.isBatchedMesh===!0,Rt=!!g.map,Zt=!!g.matcap,$t=!!k,Gt=$t&&k.isPMREMTexture===!0,ve=!!g.aoMap,ue=!!g.lightMap,Ne=!!g.bumpMap&&g.wireframe===!1,re=!!g.normalMap,fn=!!g.displacementMap,me=!!g.emissiveMap,We=!!g.metalnessMap,Xe=!!g.roughnessMap,qe=g.anisotropy>0,D=g.clearcoat>0,Ye=g.diffuseRoughness>0,ee=g.dispersion>0,ne=g.retroreflectivity>0,ut=g.iridescence>0,de=g.sheen>0,Et=g.transmission>0,Pt=qe&&!!g.anisotropyMap,T=D&&!!g.clearcoatMap,_=D&&!!g.clearcoatNormalMap,O=D&&!!g.clearcoatRoughnessMap,tt=Ye&&!!g.diffuseRoughnessMap,K=ut&&!!g.iridescenceMap,st=ut&&!!g.iridescenceThicknessMap,ct=de&&!!g.sheenColorMap,Y=de&&!!g.sheenRoughnessMap,Z=!!g.specularMap,at=!!g.specularColorMap,R=!!g.specularIntensityMap,$=Et&&!!g.transmissionMap,W=Et&&!!g.thicknessMap,ot=!!g.gradientMap,it=!!g.alphaMap,rt=g.alphaTest>0,bt=!!g.alphaHash,Bt=!!g.extensions,nt=nn;g.toneMapped&&(At===null||At.isXRRenderTarget===!0)&&(nt=i.toneMapping);let Tt=Gt?k.isCompressedCubeTexture?k.image[0].mipmaps:k.mipmaps:null,Ft={shaderID:et,shaderType:g.type,shaderName:g.name,vertexShader:Lt,fragmentShader:J,defines:g.defines,customVertexShaderID:pt,customFragmentShaderID:xt,isRawShaderMaterial:g.isRawShaderMaterial===!0,glslVersion:g.glslVersion,precision:X,batching:oe,batchingColor:oe&&N._colorsTexture!==null,instancing:Nt,instancingColor:Nt&&N.instanceColor!==null,instancingMorph:Nt&&N.morphTexture!==null,outputColorSpace:At===null?i.outputColorSpace:At.isXRRenderTarget===!0?At.texture.colorSpace:Ht.workingColorSpace,alphaToCoverage:!!g.alphaToCoverage,map:Rt,matcap:Zt,envMap:$t,envMapMode:$t&&k.mapping,envMapPMREM:Gt,envMapMaxLod:Gt?Tt.length-1:null,envMapSize:Gt?Tt[0].width:null,aoMap:ve,lightMap:ue,bumpMap:Ne,normalMap:re,displacementMap:fn,emissiveMap:me,normalMapObjectSpace:re&&g.normalMapType===sc,normalMapTangentSpace:re&&g.normalMapType===ba,packedNormalMap:re&&g.normalMapType===ba&&pm(g.normalMap.format),metalnessMap:We,roughnessMap:Xe,anisotropy:qe,anisotropyMap:Pt,clearcoat:D,clearcoatMap:T,clearcoatNormalMap:_,clearcoatRoughnessMap:O,diffuseRoughness:Ye,diffuseRoughnessMap:tt,dispersion:ee,retroreflection:ne,iridescence:ut,iridescenceMap:K,iridescenceThicknessMap:st,sheen:de,sheenColorMap:ct,sheenRoughnessMap:Y,specularMap:Z,specularColorMap:at,specularIntensityMap:R,transmission:Et,transmissionMap:$,thicknessMap:W,gradientMap:ot,opaque:g.transparent===!1&&g.blending===Ni&&g.alphaToCoverage===!1,alphaMap:it,alphaTest:rt,alphaHash:bt,combine:g.combine,mapUv:Rt&&m(g.map.channel),aoMapUv:ve&&m(g.aoMap.channel),lightMapUv:ue&&m(g.lightMap.channel),bumpMapUv:Ne&&m(g.bumpMap.channel),normalMapUv:re&&m(g.normalMap.channel),displacementMapUv:fn&&m(g.displacementMap.channel),emissiveMapUv:me&&m(g.emissiveMap.channel),metalnessMapUv:We&&m(g.metalnessMap.channel),roughnessMapUv:Xe&&m(g.roughnessMap.channel),anisotropyMapUv:Pt&&m(g.anisotropyMap.channel),clearcoatMapUv:T&&m(g.clearcoatMap.channel),clearcoatNormalMapUv:_&&m(g.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:O&&m(g.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:tt&&m(g.diffuseRoughnessMap.channel),iridescenceMapUv:K&&m(g.iridescenceMap.channel),iridescenceThicknessMapUv:st&&m(g.iridescenceThicknessMap.channel),sheenColorMapUv:ct&&m(g.sheenColorMap.channel),sheenRoughnessMapUv:Y&&m(g.sheenRoughnessMap.channel),specularMapUv:Z&&m(g.specularMap.channel),specularColorMapUv:at&&m(g.specularColorMap.channel),specularIntensityMapUv:R&&m(g.specularIntensityMap.channel),transmissionMapUv:$&&m(g.transmissionMap.channel),thicknessMapUv:W&&m(g.thicknessMap.channel),alphaMapUv:it&&m(g.alphaMap.channel),vertexTangents:!!I.attributes.tangent&&(re||qe),vertexNormals:!!I.attributes.normal,vertexColors:g.vertexColors,vertexAlphas:g.vertexColors===!0&&!!I.attributes.color&&I.attributes.color.itemSize===4,pointsUvs:N.isPoints===!0&&!!I.attributes.uv&&(Rt||it),fog:!!H,useFog:g.fog===!0,fogExp2:!!H&&H.isFogExp2,flatShading:g.wireframe===!1&&(g.flatShading===!0||I.attributes.normal===void 0&&re===!1&&(g.isMeshLambertMaterial||g.isMeshPhongMaterial||g.isMeshStandardMaterial||g.isMeshPhysicalMaterial)),sizeAttenuation:g.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:mt,skinning:N.isSkinnedMesh===!0,hasPositionAttribute:I.attributes.position!==void 0,morphTargets:I.morphAttributes.position!==void 0,morphNormals:I.morphAttributes.normal!==void 0,morphColors:I.morphAttributes.color!==void 0,morphTargetsCount:j,morphTextureStride:St,numSunLights:S.sun.length,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numSunLightShadows:S.sunShadowMap.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numLightProbeGrids:U.filter(dt=>dt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:g.dithering,shadowMapEnabled:i.shadowMap.enabled&&L.length>0,shadowMapType:i.shadowMap.type,toneMapping:nt,decodeVideoTexture:Rt&&g.map.isVideoTexture===!0&&Ht.getTransfer(g.map.colorSpace)===Yt,decodeVideoTextureEmissive:me&&g.emissiveMap.isVideoTexture===!0&&Ht.getTransfer(g.emissiveMap.colorSpace)===Yt,premultipliedAlpha:g.premultipliedAlpha,doubleSided:g.side===en,flipSided:g.side===Me,useDepthPacking:g.depthPacking>=0,depthPacking:g.depthPacking||0,index0AttributeName:g.index0AttributeName,extensionClipCullDistance:Bt&&g.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Bt&&g.extensions.multiDraw===!0||oe)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:g.customProgramCacheKey()};return Ft.vertexUv1s=c.has(1),Ft.vertexUv2s=c.has(2),Ft.vertexUv3s=c.has(3),c.clear(),Ft}function b(g){let S=[];if(g.shaderID?S.push(g.shaderID):(S.push(g.customVertexShaderID),S.push(g.customFragmentShaderID)),g.defines!==void 0)for(let L in g.defines)S.push(L),S.push(g.defines[L]);return g.isRawShaderMaterial===!1&&(p(S,g),d(S,g),S.push(i.outputColorSpace)),S.push(g.customProgramCacheKey),S.join()}function p(g,S){g.push(S.precision),g.push(S.outputColorSpace),g.push(S.envMapMode),g.push(S.envMapPMREM),g.push(S.envMapMaxLod),g.push(S.envMapSize),g.push(S.mapUv),g.push(S.alphaMapUv),g.push(S.lightMapUv),g.push(S.aoMapUv),g.push(S.bumpMapUv),g.push(S.normalMapUv),g.push(S.displacementMapUv),g.push(S.emissiveMapUv),g.push(S.metalnessMapUv),g.push(S.roughnessMapUv),g.push(S.anisotropyMapUv),g.push(S.clearcoatMapUv),g.push(S.clearcoatNormalMapUv),g.push(S.clearcoatRoughnessMapUv),g.push(S.diffuseRoughnessMapUv),g.push(S.iridescenceMapUv),g.push(S.iridescenceThicknessMapUv),g.push(S.sheenColorMapUv),g.push(S.sheenRoughnessMapUv),g.push(S.specularMapUv),g.push(S.specularColorMapUv),g.push(S.specularIntensityMapUv),g.push(S.transmissionMapUv),g.push(S.thicknessMapUv),g.push(S.combine),g.push(S.fogExp2),g.push(S.sizeAttenuation),g.push(S.morphTargetsCount),g.push(S.numSunLights),g.push(S.numDirLights),g.push(S.numPointLights),g.push(S.numSpotLights),g.push(S.numSpotLightMaps),g.push(S.numHemiLights),g.push(S.numRectAreaLights),g.push(S.numSunLightShadows),g.push(S.numDirLightShadows),g.push(S.numPointLightShadows),g.push(S.numSpotLightShadows),g.push(S.numSpotLightShadowsWithMaps),g.push(S.numLightProbes),g.push(S.numLightProbeGrids),g.push(S.shadowMapType),g.push(S.toneMapping),g.push(S.numClippingPlanes),g.push(S.numClipIntersection),g.push(S.depthPacking)}function d(g,S){a.disableAll(),S.instancing&&a.enable(0),S.instancingColor&&a.enable(1),S.instancingMorph&&a.enable(2),S.matcap&&a.enable(3),S.envMap&&a.enable(4),S.normalMapObjectSpace&&a.enable(5),S.normalMapTangentSpace&&a.enable(6),S.clearcoat&&a.enable(7),S.iridescence&&a.enable(8),S.alphaTest&&a.enable(9),S.vertexColors&&a.enable(10),S.vertexAlphas&&a.enable(11),S.vertexUv1s&&a.enable(12),S.vertexUv2s&&a.enable(13),S.vertexUv3s&&a.enable(14),S.vertexTangents&&a.enable(15),S.anisotropy&&a.enable(16),S.alphaHash&&a.enable(17),S.batching&&a.enable(18),S.dispersion&&a.enable(19),S.retroreflection&&a.enable(24),S.diffuseRoughness&&a.enable(25),S.batchingColor&&a.enable(20),S.gradientMap&&a.enable(21),S.packedNormalMap&&a.enable(22),S.vertexNormals&&a.enable(23),g.push(a.mask),a.disableAll(),S.fog&&a.enable(0),S.useFog&&a.enable(1),S.flatShading&&a.enable(2),S.logarithmicDepthBuffer&&a.enable(3),S.reversedDepthBuffer&&a.enable(4),S.skinning&&a.enable(5),S.morphTargets&&a.enable(6),S.morphNormals&&a.enable(7),S.morphColors&&a.enable(8),S.premultipliedAlpha&&a.enable(9),S.shadowMapEnabled&&a.enable(10),S.doubleSided&&a.enable(11),S.flipSided&&a.enable(12),S.useDepthPacking&&a.enable(13),S.dithering&&a.enable(14),S.transmission&&a.enable(15),S.sheen&&a.enable(16),S.opaque&&a.enable(17),S.pointsUvs&&a.enable(18),S.decodeVideoTexture&&a.enable(19),S.decodeVideoTextureEmissive&&a.enable(20),S.alphaToCoverage&&a.enable(21),S.numLightProbeGrids>0&&a.enable(22),S.hasPositionAttribute&&a.enable(23),g.push(a.mask)}function y(g){let S=u[g.type],L;if(S){let C=xn[S];L=vc.clone(C.uniforms)}else L=g.uniforms;return L}function E(g,S){let L=h.get(S);return L!==void 0?++L.usedTimes:(L=new dm(i,S,g,s),l.push(L),h.set(S,L)),L}function M(g){if(--g.usedTimes===0){let S=l.indexOf(g);l[S]=l[l.length-1],l.pop(),h.delete(g.cacheKey),g.destroy()}}function w(g){o.remove(g)}function A(){o.dispose()}return{getParameters:x,getProgramCacheKey:b,getUniforms:y,acquireProgram:E,releaseProgram:M,releaseShaderCache:w,programs:l,dispose:A}}function gm(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,c){i.get(a)[o]=c}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function _m(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function zc(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Gc(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(u){let m=0;return u.isInstancedMesh&&(m+=2),u.isSkinnedMesh&&(m+=1),m}function o(u,m,x,b,p,d){let y=i[t];return y===void 0?(y={id:u.id,object:u,geometry:m,material:x,materialVariant:a(u),groupOrder:b,renderOrder:u.renderOrder,z:p,group:d},i[t]=y):(y.id=u.id,y.object=u,y.geometry=m,y.material=x,y.materialVariant=a(u),y.groupOrder=b,y.renderOrder=u.renderOrder,y.z=p,y.group=d),t++,y}function c(u,m,x,b,p,d,y){y.reversedDepth===!0&&(p=-p);let E=o(u,m,x,b,p,d);x.transmission>0?n.push(E):x.transparent===!0?s.push(E):e.push(E)}function l(u,m,x,b,p,d){let y=o(u,m,x,b,p,d);x.transmission>0?n.unshift(y):x.transparent===!0?s.unshift(y):e.unshift(y)}function h(u,m){e.length>1&&e.sort(u||_m),n.length>1&&n.sort(m||zc),s.length>1&&s.sort(m||zc)}function f(){for(let u=t,m=i.length;u<m;u++){let x=i[u];if(x.id===null)break;x.id=null,x.object=null,x.geometry=null,x.material=null,x.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:c,unshift:l,finish:f,sort:h}}function xm(){let i=new WeakMap;function t(n,s){let r=i.get(n),a;return r===void 0?(a=new Gc,i.set(n,[a])):s>=r.length?(a=new Gc,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function vm(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new B,color:new Ot};break;case"SpotLight":e={position:new B,direction:new B,color:new Ot,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new B,color:new Ot,distance:0,decay:0};break;case"HemisphereLight":e={direction:new B,skyColor:new Ot,groundColor:new Ot};break;case"RectAreaLight":e={color:new Ot,position:new B,halfWidth:new B,halfHeight:new B};break}return i[t.id]=e,e}}}function ym(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ut};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ut};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ut,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var Sm=0;function Mm(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function bm(i){let t=new vm,e=ym(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new B);let s=new B,r=new jt,a=new jt;function o(l){let h=0,f=0,u=0;for(let U=0;U<9;U++)n.probe[U].set(0,0,0);let m=0,x=0,b=0,p=0,d=0,y=0,E=0,M=0,w=0,A=0,g=0,S=0,L=0,C=0;l.sort(Mm);for(let U=0,H=l.length;U<H;U++){let I=l[U],V=I.color,q=I.intensity,k=I.distance,et=null;if(I.shadow&&I.shadow.map&&(I.shadow.map.texture.format===qn?et=I.shadow.map.texture:et=I.shadow.map.depthTexture||I.shadow.map.texture),I.isAmbientLight)h+=V.r*q,f+=V.g*q,u+=V.b*q;else if(I.isLightProbe){for(let X=0;X<9;X++)n.probe[X].addScaledVector(I.sh.coefficients[X],q);C++}else if(I.isSunLight){let X=t.get(I);if(X.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let Q=I.shadow,j=e.get(I);j.shadowIntensity=Q.intensity,j.shadowBias=Q.bias,j.shadowNormalBias=Q.normalBias,j.shadowRadius=Q.radius,j.shadowMapSize.copy(Q.mapSize).multiply(Q.getFrameExtents()),n.sunShadow[x]=j,n.sunShadowMap[x]=et;let St=Q.getViewportCount();for(let Lt=0;Lt<St;Lt++)n.sunShadowMatrix[b+Lt]=Q.getMatrix(Lt),n.sunShadowCascade[b+Lt]=Q._cascadeData[Lt];b+=St,x++}n.sun[m]=X,m++}else if(I.isDirectionalLight){let X=t.get(I);if(X.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let Q=I.shadow,j=e.get(I);j.shadowIntensity=Q.intensity,j.shadowBias=Q.bias,j.shadowNormalBias=Q.normalBias,j.shadowRadius=Q.radius,j.shadowMapSize=Q.mapSize,n.directionalShadow[p]=j,n.directionalShadowMap[p]=et,n.directionalShadowMatrix[p]=I.shadow.matrix,w++}n.directional[p]=X,p++}else if(I.isSpotLight){let X=t.get(I);X.position.setFromMatrixPosition(I.matrixWorld),X.color.copy(V).multiplyScalar(q),X.distance=k,X.coneCos=Math.cos(I.angle),X.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),X.decay=I.decay,n.spot[y]=X;let Q=I.shadow;if(I.map&&(n.spotLightMap[S]=I.map,S++,Q.updateMatrices(I),I.castShadow&&L++),n.spotLightMatrix[y]=Q.matrix,I.castShadow){let j=e.get(I);j.shadowIntensity=Q.intensity,j.shadowBias=Q.bias,j.shadowNormalBias=Q.normalBias,j.shadowRadius=Q.radius,j.shadowMapSize=Q.mapSize,n.spotShadow[y]=j,n.spotShadowMap[y]=et,g++}y++}else if(I.isRectAreaLight){let X=t.get(I);X.color.copy(V).multiplyScalar(q),X.halfWidth.set(I.width*.5,0,0),X.halfHeight.set(0,I.height*.5,0),n.rectArea[E]=X,E++}else if(I.isPointLight){let X=t.get(I);if(X.color.copy(I.color).multiplyScalar(I.intensity),X.distance=I.distance,X.decay=I.decay,I.castShadow){let Q=I.shadow,j=e.get(I);j.shadowIntensity=Q.intensity,j.shadowBias=Q.bias,j.shadowNormalBias=Q.normalBias,j.shadowRadius=Q.radius,j.shadowMapSize=Q.mapSize,j.shadowCameraNear=Q.camera.near,j.shadowCameraFar=Q.camera.far,n.pointShadow[d]=j,n.pointShadowMap[d]=et,n.pointShadowMatrix[d]=I.shadow.matrix,A++}n.point[d]=X,d++}else if(I.isHemisphereLight){let X=t.get(I);X.skyColor.copy(I.color).multiplyScalar(q),X.groundColor.copy(I.groundColor).multiplyScalar(q),n.hemi[M]=X,M++}}E>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=ft.LTC_FLOAT_1,n.rectAreaLTC2=ft.LTC_FLOAT_2):(n.rectAreaLTC1=ft.LTC_HALF_1,n.rectAreaLTC2=ft.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=f,n.ambient[2]=u;let N=n.hash;(N.sunLength!==m||N.directionalLength!==p||N.pointLength!==d||N.spotLength!==y||N.rectAreaLength!==E||N.hemiLength!==M||N.numSunShadows!==x||N.numDirectionalShadows!==w||N.numPointShadows!==A||N.numSpotShadows!==g||N.numSpotMaps!==S||N.numLightProbes!==C)&&(n.sun.length=m,n.directional.length=p,n.spot.length=y,n.rectArea.length=E,n.point.length=d,n.hemi.length=M,n.sunShadow.length=x,n.sunShadowMap.length=x,n.sunShadowMatrix.length=b,n.sunShadowCascade.length=b,n.directionalShadow.length=w,n.directionalShadowMap.length=w,n.directionalShadowMatrix.length=w,n.pointShadow.length=A,n.pointShadowMap.length=A,n.pointShadowMatrix.length=A,n.spotShadow.length=g,n.spotShadowMap.length=g,n.spotLightMatrix.length=g+S-L,n.spotLightMap.length=S,n.numSpotLightShadowsWithMaps=L,n.numLightProbes=C,N.sunLength=m,N.directionalLength=p,N.pointLength=d,N.spotLength=y,N.rectAreaLength=E,N.hemiLength=M,N.numSunShadows=x,N.numDirectionalShadows=w,N.numPointShadows=A,N.numSpotShadows=g,N.numSpotMaps=S,N.numLightProbes=C,n.version=Sm++)}function c(l,h){let f=0,u=0,m=0,x=0,b=0,p=0,d=h.matrixWorldInverse;for(let y=0,E=l.length;y<E;y++){let M=l[y];if(M.isSunLight){let w=n.sun[f];w.direction.setFromMatrixPosition(M.matrixWorld),w.direction.transformDirection(d),f++}else if(M.isDirectionalLight){let w=n.directional[u];w.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),w.direction.sub(s),w.direction.transformDirection(d),u++}else if(M.isSpotLight){let w=n.spot[x];w.position.setFromMatrixPosition(M.matrixWorld),w.position.applyMatrix4(d),w.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),w.direction.sub(s),w.direction.transformDirection(d),x++}else if(M.isRectAreaLight){let w=n.rectArea[b];w.position.setFromMatrixPosition(M.matrixWorld),w.position.applyMatrix4(d),a.identity(),r.copy(M.matrixWorld),r.premultiply(d),a.extractRotation(r),w.halfWidth.set(M.width*.5,0,0),w.halfHeight.set(0,M.height*.5,0),w.halfWidth.applyMatrix4(a),w.halfHeight.applyMatrix4(a),b++}else if(M.isPointLight){let w=n.point[m];w.position.setFromMatrixPosition(M.matrixWorld),w.position.applyMatrix4(d),m++}else if(M.isHemisphereLight){let w=n.hemi[p];w.direction.setFromMatrixPosition(M.matrixWorld),w.direction.transformDirection(d),p++}}}return{setup:o,setupView:c,state:n}}function kc(i){let t=new bm(i),e=[],n=[],s=[];function r(f){h.camera=f,e.length=0,n.length=0,s.length=0}function a(f){f.isLightProbeGrid?s.push(f):e.push(f)}function o(f){n.push(f)}function c(){t.setup(e),s.sort((f,u)=>f.priority-u.priority||f.id-u.id)}function l(f){t.setupView(e,f)}let h={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:c,setupLightsView:l,pushLight:a,pushShadow:o}}function Tm(i){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new kc(i),t.set(s,[o])):r>=a.length?(o=new kc(i),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}var Am=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Em=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,wm=[new B(1,0,0),new B(-1,0,0),new B(0,1,0),new B(0,-1,0),new B(0,0,1),new B(0,0,-1)],Rm=[new B(0,-1,0),new B(0,-1,0),new B(0,0,1),new B(0,0,-1),new B(0,-1,0),new B(0,-1,0)],Vc=new jt,ws=new B,qo=new B;function Cm(i,t,e){let n=new kn,s=new Ut,r=new Ut,a=new se,o=new xr,c=new vr,l={},h=e.maxTextureSize,f={[gn]:Me,[Me]:gn,[en]:en},u=new tn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ut},radius:{value:4}},vertexShader:Am,fragmentShader:Em}),m=u.clone();m.defines.HORIZONTAL_PASS=1;let x=new Fe;x.setAttribute("position",new Ke(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let b=new je(x,u),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=si;let d=this.type;this.render=function(A,g,S){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||A.length===0)return;this.type===Dr&&(wt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=si);let L=i.getRenderTarget(),C=i.getActiveCubeFace(),N=i.getActiveMipmapLevel(),U=i.state;U.setBlending(wn),U.buffers.depth.getReversed()===!0?U.buffers.color.setClear(0,0,0,0):U.buffers.color.setClear(1,1,1,1),U.buffers.depth.setTest(!0),U.setScissorTest(!1);let H=d!==this.type;H&&g.traverse(function(I){I.material&&(Array.isArray(I.material)?I.material.forEach(V=>V.needsUpdate=!0):I.material.needsUpdate=!0)});for(let I=0,V=A.length;I<V;I++){let q=A[I],k=q.shadow;if(k===void 0){wt("WebGLShadowMap:",q,"has no shadow.");continue}if(k.autoUpdate===!1&&k.needsUpdate===!1)continue;s.copy(k.mapSize);let et=k.getFrameExtents();s.multiply(et),r.copy(k.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/et.x),s.x=r.x*et.x,k.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/et.y),s.y=r.y*et.y,k.mapSize.y=r.y));let X=i.state.buffers.depth.getReversed();if(k.camera._reversedDepth=X,k.map===null||H===!0){if(k.map!==null&&(k.map.depthTexture!==null&&(k.map.depthTexture.dispose(),k.map.depthTexture=null),k.map.dispose()),this.type===Di){if(q.isPointLight){wt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}k.map=new De(s.x,s.y,{format:qn,type:Ve,minFilter:Se,magFilter:Se,generateMipmaps:!1}),k.map.texture.name=q.name+".shadowMap",k.map.depthTexture=new un(s.x,s.y,ke),k.map.depthTexture.name=q.name+".shadowMapDepth",k.map.depthTexture.format=cn,k.map.depthTexture.compareFunction=null,k.map.depthTexture.minFilter=he,k.map.depthTexture.magFilter=he}else q.isPointLight?(k.map=new Cs(s.x),k.map.depthTexture=new rs(s.x,Ge)):(k.map=new De(s.x,s.y),k.map.depthTexture=new un(s.x,s.y,Ge)),k.map.depthTexture.name=q.name+".shadowMap",k.map.depthTexture.format=cn,this.type===si?(k.map.depthTexture.compareFunction=X?Ro:wo,k.map.depthTexture.minFilter=Se,k.map.depthTexture.magFilter=Se):(k.map.depthTexture.compareFunction=null,k.map.depthTexture.minFilter=he,k.map.depthTexture.magFilter=he);k.camera.updateProjectionMatrix()}k.map.isWebGLCubeRenderTarget!==!0&&(k.map.width!==s.x||k.map.height!==s.y)&&k.map.setSize(s.x,s.y);let Q=k.map.isWebGLCubeRenderTarget?6:k.getViewportCount();q.isPointLight!==!0&&k.updateMatrices(q,S);let j=(k.camera.layers.mask&4294967294)!==0?k.camera.layers:S.layers;for(let St=0;St<Q;St++){let Lt=k.getCamera(St);if(q.isPointLight){let J=k.camera,pt=k.matrix,xt=q.distance||J.far;xt!==J.far&&(J.far=xt,J.updateProjectionMatrix()),ws.setFromMatrixPosition(q.matrixWorld),J.position.copy(ws),qo.copy(J.position),qo.add(wm[St]),J.up.copy(Rm[St]),J.lookAt(qo),J.updateMatrixWorld(),pt.makeTranslation(-ws.x,-ws.y,-ws.z),Vc.multiplyMatrices(J.projectionMatrix,J.matrixWorldInverse),k._frustum.setFromProjectionMatrix(Vc,J.coordinateSystem,J.reversedDepth)}if(k.map.isWebGLCubeRenderTarget)i.setRenderTarget(k.map,St),i.clear();else{St===0&&(i.setRenderTarget(k.map),i.clear());let J=k.getViewport(St);a.set(r.x*J.x,r.y*J.y,r.x*J.z,r.y*J.w),U.viewport(a)}n=k.getFrustum(St),M(g,S,Lt,q,j,this.type)}k.isPointLightShadow!==!0&&this.type===Di&&y(k,S),k.needsUpdate=!1}d=this.type,p.needsUpdate=!1,i.setRenderTarget(L,C,N)};function y(A,g){let S=t.update(b);u.defines.VSM_SAMPLES!==A.blurSamples&&(u.defines.VSM_SAMPLES=A.blurSamples,m.defines.VSM_SAMPLES=A.blurSamples,u.needsUpdate=!0,m.needsUpdate=!0),A.mapPass===null?A.mapPass=new De(s.x,s.y,{format:qn,type:Ve}):(A.mapPass.width!==A.map.width||A.mapPass.height!==A.map.height)&&A.mapPass.setSize(A.map.width,A.map.height),u.uniforms.shadow_pass.value=A.map.depthTexture,u.uniforms.resolution.value.set(A.map.width,A.map.height),u.uniforms.radius.value=A.radius,i.setRenderTarget(A.mapPass),i.clear(),i.renderBufferDirect(g,null,S,u,b,null),m.uniforms.shadow_pass.value=A.mapPass.texture,m.uniforms.resolution.value.set(A.map.width,A.map.height),m.uniforms.radius.value=A.radius,i.setRenderTarget(A.map),i.clear(),i.renderBufferDirect(g,null,S,m,b,null)}function E(A,g,S,L){let C=null,N=S.isPointLight===!0?A.customDistanceMaterial:A.customDepthMaterial;if(N!==void 0)C=N;else if(C=S.isPointLight===!0?c:o,i.localClippingEnabled&&g.clipShadows===!0&&Array.isArray(g.clippingPlanes)&&g.clippingPlanes.length!==0||g.displacementMap&&g.displacementScale!==0||g.alphaMap&&g.alphaTest>0||g.map&&g.alphaTest>0||g.alphaToCoverage===!0){let U=C.uuid,H=g.uuid,I=l[U];I===void 0&&(I={},l[U]=I);let V=I[H];V===void 0&&(V=C.clone(),I[H]=V,g.addEventListener("dispose",w)),C=V}if(C.visible=g.visible,C.wireframe=g.wireframe,L===Di?C.side=g.shadowSide!==null?g.shadowSide:g.side:C.side=g.shadowSide!==null?g.shadowSide:f[g.side],C.alphaMap=g.alphaMap,C.alphaTest=g.alphaToCoverage===!0?.5:g.alphaTest,C.map=g.map,C.clipShadows=g.clipShadows,C.clippingPlanes=g.clippingPlanes,C.clipIntersection=g.clipIntersection,C.displacementMap=g.displacementMap,C.displacementScale=g.displacementScale,C.displacementBias=g.displacementBias,C.wireframeLinewidth=g.wireframeLinewidth,C.linewidth=g.linewidth,S.isPointLight===!0&&C.isMeshDistanceMaterial===!0){let U=i.properties.get(C);U.light=S}return C}function M(A,g,S,L,C,N){if(A.visible===!1)return;if(A.layers.test(C)&&(A.isMesh||A.isLine||A.isPoints)&&(A.castShadow||A.receiveShadow&&N===Di)&&(!A.frustumCulled||A.intersectsFrustum(n))){A.modelViewMatrix.multiplyMatrices(S.matrixWorldInverse,A.matrixWorld);let I=t.update(A),V=A.material;if(Array.isArray(V)){let q=I.groups;for(let k=0,et=q.length;k<et;k++){let X=q[k],Q=V[X.materialIndex];if(Q&&Q.visible){let j=E(A,Q,L,N);A.onBeforeShadow(i,A,g,S,I,j,X),i.renderBufferDirect(S,null,I,j,A,X),A.onAfterShadow(i,A,g,S,I,j,X)}}}else if(V.visible){let q=E(A,V,L,N);A.onBeforeShadow(i,A,g,S,I,q,null),i.renderBufferDirect(S,null,I,q,A,null),A.onAfterShadow(i,A,g,S,I,q,null)}}let H=A.children;for(let I=0,V=H.length;I<V;I++)M(H[I],g,S,L,C,N)}function w(A){A.target.removeEventListener("dispose",w);for(let S in l){let L=l[S],C=A.target.uuid;C in L&&(L[C].dispose(),delete L[C])}}}function Im(i,t){function e(){let R=!1,$=new se,W=null,ot=new se(0,0,0,0);return{setMask:function(it){W!==it&&!R&&(i.colorMask(it,it,it,it),W=it)},setLocked:function(it){R=it},setClear:function(it,rt,bt,Bt,nt){nt===!0&&(it*=Bt,rt*=Bt,bt*=Bt),$.set(it,rt,bt,Bt),ot.equals($)===!1&&(i.clearColor(it,rt,bt,Bt),ot.copy($))},reset:function(){R=!1,W=null,ot.set(-1,0,0,0)}}}function n(){let R=!1,$=!1,W=null,ot=null,it=null;return{setReversed:function(rt){if($!==rt){let bt=t.get("EXT_clip_control");rt?bt.clipControlEXT(bt.LOWER_LEFT_EXT,bt.ZERO_TO_ONE_EXT):bt.clipControlEXT(bt.LOWER_LEFT_EXT,bt.NEGATIVE_ONE_TO_ONE_EXT),$=rt;let Bt=it;it=null,this.setClear(Bt)}},getReversed:function(){return $},setTest:function(rt){rt?mt(i.DEPTH_TEST):Nt(i.DEPTH_TEST)},setMask:function(rt){W!==rt&&!R&&(i.depthMask(rt),W=rt)},setFunc:function(rt){if($&&(rt=mc[rt]),ot!==rt){switch(rt){case er:i.depthFunc(i.NEVER);break;case nr:i.depthFunc(i.ALWAYS);break;case ir:i.depthFunc(i.LESS);break;case Mi:i.depthFunc(i.LEQUAL);break;case sr:i.depthFunc(i.EQUAL);break;case rr:i.depthFunc(i.GEQUAL);break;case ar:i.depthFunc(i.GREATER);break;case or:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}ot=rt}},setLocked:function(rt){R=rt},setClear:function(rt){it!==rt&&(it=rt,$&&(rt=1-rt),i.clearDepth(rt))},reset:function(){R=!1,W=null,ot=null,it=null,$=!1}}}function s(){let R=!1,$=null,W=null,ot=null,it=null,rt=null,bt=null,Bt=null,nt=null;return{setTest:function(Tt){R||(Tt?mt(i.STENCIL_TEST):Nt(i.STENCIL_TEST))},setMask:function(Tt){$!==Tt&&!R&&(i.stencilMask(Tt),$=Tt)},setFunc:function(Tt,Ft,dt){(W!==Tt||ot!==Ft||it!==dt)&&(i.stencilFunc(Tt,Ft,dt),W=Tt,ot=Ft,it=dt)},setOp:function(Tt,Ft,dt){(rt!==Tt||bt!==Ft||Bt!==dt)&&(i.stencilOp(Tt,Ft,dt),rt=Tt,bt=Ft,Bt=dt)},setLocked:function(Tt){R=Tt},setClear:function(Tt){nt!==Tt&&(i.clearStencil(Tt),nt=Tt)},reset:function(){R=!1,$=null,W=null,ot=null,it=null,rt=null,bt=null,Bt=null,nt=null}}}let r=new e,a=new n,o=new s,c={},l=new WeakMap,h={},f={},u={},m=new WeakMap,x=[],b=null,p=!1,d=null,y=null,E=null,M=null,w=null,A=null,g=null,S=new Ot(0,0,0),L=0,C=!1,N=null,U=null,H=null,I=null,V=null,q=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),k=!1,et=0,X=i.getParameter(i.VERSION);X.indexOf("WebGL")!==-1?(et=parseFloat(/^WebGL (\d)/.exec(X)[1]),k=et>=1):X.indexOf("OpenGL ES")!==-1&&(et=parseFloat(/^OpenGL ES (\d)/.exec(X)[1]),k=et>=2);let Q=null,j={},St=i.getParameter(i.SCISSOR_BOX),Lt=i.getParameter(i.VIEWPORT),J=new se().fromArray(St),pt=new se().fromArray(Lt);function xt(R,$,W,ot){let it=new Uint8Array(4),rt=i.createTexture();i.bindTexture(R,rt),i.texParameteri(R,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(R,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let bt=0;bt<W;bt++)R===i.TEXTURE_3D||R===i.TEXTURE_2D_ARRAY?i.texImage3D($,0,i.RGBA,1,1,ot,0,i.RGBA,i.UNSIGNED_BYTE,it):i.texImage2D($+bt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,it);return rt}let At={};At[i.TEXTURE_2D]=xt(i.TEXTURE_2D,i.TEXTURE_2D,1),At[i.TEXTURE_CUBE_MAP]=xt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),At[i.TEXTURE_2D_ARRAY]=xt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),At[i.TEXTURE_3D]=xt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),mt(i.DEPTH_TEST),a.setFunc(Mi),Ne(!1),re(ro),mt(i.CULL_FACE),ve(wn);function mt(R){h[R]!==!0&&(i.enable(R),h[R]=!0)}function Nt(R){h[R]!==!1&&(i.disable(R),h[R]=!1)}function oe(R,$){return u[R]!==$?(i.bindFramebuffer(R,$),u[R]=$,R===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=$),R===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=$),!0):!1}function Rt(R,$){let W=x,ot=!1;if(R){W=m.get($),W===void 0&&(W=[],m.set($,W));let it=R.textures;if(W.length!==it.length||W[0]!==i.COLOR_ATTACHMENT0){for(let rt=0,bt=it.length;rt<bt;rt++)W[rt]=i.COLOR_ATTACHMENT0+rt;W.length=it.length,ot=!0}}else W[0]!==i.BACK&&(W[0]=i.BACK,ot=!0);ot&&i.drawBuffers(W)}function Zt(R){return b!==R?(i.useProgram(R),b=R,!0):!1}let $t={[Rn]:i.FUNC_ADD,[zl]:i.FUNC_SUBTRACT,[Gl]:i.FUNC_REVERSE_SUBTRACT};$t[kl]=i.MIN,$t[Vl]=i.MAX;let Gt={[Ur]:i.ZERO,[Fr]:i.ONE,[Hl]:i.SRC_COLOR,[co]:i.SRC_ALPHA,[Jl]:i.SRC_ALPHA_SATURATE,[Yl]:i.DST_COLOR,[Xl]:i.DST_ALPHA,[Wl]:i.ONE_MINUS_SRC_COLOR,[ho]:i.ONE_MINUS_SRC_ALPHA,[Zl]:i.ONE_MINUS_DST_COLOR,[ql]:i.ONE_MINUS_DST_ALPHA,[$l]:i.CONSTANT_COLOR,[Kl]:i.ONE_MINUS_CONSTANT_COLOR,[Ql]:i.CONSTANT_ALPHA,[jl]:i.ONE_MINUS_CONSTANT_ALPHA};function ve(R,$,W,ot,it,rt,bt,Bt,nt,Tt){if(R===wn){p===!0&&(Nt(i.BLEND),p=!1);return}if(p===!1&&(mt(i.BLEND),p=!0),R!==Nr){if(R!==d||Tt!==C){if((y!==Rn||w!==Rn)&&(i.blendEquation(i.FUNC_ADD),y=Rn,w=Rn),Tt)switch(R){case Ni:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ao:i.blendFunc(i.ONE,i.ONE);break;case oo:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case lo:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Ct("WebGLState: Invalid blending: ",R);break}else switch(R){case Ni:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ao:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case oo:Ct("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case lo:Ct("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Ct("WebGLState: Invalid blending: ",R);break}E=null,M=null,A=null,g=null,S.set(0,0,0),L=0,d=R,C=Tt}return}it=it||$,rt=rt||W,bt=bt||ot,($!==y||it!==w)&&(i.blendEquationSeparate($t[$],$t[it]),y=$,w=it),(W!==E||ot!==M||rt!==A||bt!==g)&&(i.blendFuncSeparate(Gt[W],Gt[ot],Gt[rt],Gt[bt]),E=W,M=ot,A=rt,g=bt),(Bt.equals(S)===!1||nt!==L)&&(i.blendColor(Bt.r,Bt.g,Bt.b,nt),S.copy(Bt),L=nt),d=R,C=!1}function ue(R,$){R.side===en?Nt(i.CULL_FACE):mt(i.CULL_FACE);let W=R.side===Me;$&&(W=!W),Ne(W),R.blending===Ni&&R.transparent===!1?ve(wn):ve(R.blending,R.blendEquation,R.blendSrc,R.blendDst,R.blendEquationAlpha,R.blendSrcAlpha,R.blendDstAlpha,R.blendColor,R.blendAlpha,R.premultipliedAlpha),a.setFunc(R.depthFunc),a.setTest(R.depthTest),a.setMask(R.depthWrite),r.setMask(R.colorWrite);let ot=R.stencilWrite;o.setTest(ot),ot&&(o.setMask(R.stencilWriteMask),o.setFunc(R.stencilFunc,R.stencilRef,R.stencilFuncMask),o.setOp(R.stencilFail,R.stencilZFail,R.stencilZPass)),me(R.polygonOffset,R.polygonOffsetFactor,R.polygonOffsetUnits),R.alphaToCoverage===!0?mt(i.SAMPLE_ALPHA_TO_COVERAGE):Nt(i.SAMPLE_ALPHA_TO_COVERAGE)}function Ne(R){N!==R&&(R?i.frontFace(i.CW):i.frontFace(i.CCW),N=R)}function re(R){R!==Ol?(mt(i.CULL_FACE),R!==U&&(R===ro?i.cullFace(i.BACK):R===Bl?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Nt(i.CULL_FACE),U=R}function fn(R){R!==H&&(k&&i.lineWidth(R),H=R)}function me(R,$,W){R?(mt(i.POLYGON_OFFSET_FILL),(I!==$||V!==W)&&(I=$,V=W,a.getReversed()&&($=-$,W=-W),i.polygonOffset($,W))):Nt(i.POLYGON_OFFSET_FILL)}function We(R){R?mt(i.SCISSOR_TEST):Nt(i.SCISSOR_TEST)}function Xe(R){R===void 0&&(R=i.TEXTURE0+q-1),Q!==R&&(i.activeTexture(R),Q=R)}function qe(R,$,W){W===void 0&&(Q===null?W=i.TEXTURE0+q-1:W=Q);let ot=j[W];ot===void 0&&(ot={type:void 0,texture:void 0},j[W]=ot),(ot.type!==R||ot.texture!==$)&&(Q!==W&&(i.activeTexture(W),Q=W),i.bindTexture(R,$||At[R]),ot.type=R,ot.texture=$)}function D(){let R=j[Q];R!==void 0&&R.type!==void 0&&(i.bindTexture(R.type,null),R.type=void 0,R.texture=void 0)}function Ye(){try{i.compressedTexImage2D(...arguments)}catch(R){Ct("WebGLState:",R)}}function ee(){try{i.compressedTexImage3D(...arguments)}catch(R){Ct("WebGLState:",R)}}function ne(){try{i.texSubImage2D(...arguments)}catch(R){Ct("WebGLState:",R)}}function ut(){try{i.texSubImage3D(...arguments)}catch(R){Ct("WebGLState:",R)}}function de(){try{i.compressedTexSubImage2D(...arguments)}catch(R){Ct("WebGLState:",R)}}function Et(){try{i.compressedTexSubImage3D(...arguments)}catch(R){Ct("WebGLState:",R)}}function Pt(){try{i.texStorage2D(...arguments)}catch(R){Ct("WebGLState:",R)}}function T(){try{i.texStorage3D(...arguments)}catch(R){Ct("WebGLState:",R)}}function _(){try{i.texImage2D(...arguments)}catch(R){Ct("WebGLState:",R)}}function O(){try{i.texImage3D(...arguments)}catch(R){Ct("WebGLState:",R)}}function tt(R){return f[R]!==void 0?f[R]:i.getParameter(R)}function K(R,$){f[R]!==$&&(i.pixelStorei(R,$),f[R]=$)}function st(R){J.equals(R)===!1&&(i.scissor(R.x,R.y,R.z,R.w),J.copy(R))}function ct(R){pt.equals(R)===!1&&(i.viewport(R.x,R.y,R.z,R.w),pt.copy(R))}function Y(R,$){let W=l.get($);W===void 0&&(W=new WeakMap,l.set($,W));let ot=W.get(R);ot===void 0&&(ot=i.getUniformBlockIndex($,R.name),i.uniformBlockBinding($,ot,ot),W.set(R,ot))}function Z(R,$,W){let it=l.get($).get(R);c[it]!==W&&(i.bindBufferBase(i.UNIFORM_BUFFER,it,W),c[it]=W)}function at(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},f={},Q=null,j={},u={},c={},m=new WeakMap,x=[],b=null,p=!1,d=null,y=null,E=null,M=null,w=null,A=null,g=null,S=new Ot(0,0,0),L=0,C=!1,N=null,U=null,H=null,I=null,V=null,J.set(0,0,i.canvas.width,i.canvas.height),pt.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:mt,disable:Nt,bindFramebuffer:oe,drawBuffers:Rt,useProgram:Zt,setBlending:ve,setMaterial:ue,setFlipSided:Ne,setCullFace:re,setLineWidth:fn,setPolygonOffset:me,setScissorTest:We,activeTexture:Xe,bindTexture:qe,unbindTexture:D,compressedTexImage2D:Ye,compressedTexImage3D:ee,texImage2D:_,texImage3D:O,pixelStorei:K,getParameter:tt,updateUBOMapping:Y,uniformBlockBinding:Z,texStorage2D:Pt,texStorage3D:T,texSubImage2D:ne,texSubImage3D:ut,compressedTexSubImage2D:de,compressedTexSubImage3D:Et,scissor:st,viewport:ct,reset:at}}function Pm(i,t,e,n,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator=="undefined"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new Ut,h=new WeakMap,f=new Set,u,m=new WeakMap,x=new Set,b=new FinalizationRegistry(T=>x.delete(T)),p=!1;try{p=typeof OffscreenCanvas!="undefined"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function d(T,_){return p?new OffscreenCanvas(T,_):$i("canvas")}function y(T,_,O){let tt=1,K=Pt(T);if((K.width>O||K.height>O)&&(tt=O/Math.max(K.width,K.height)),tt<1)if(typeof HTMLImageElement!="undefined"&&T instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&T instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&T instanceof ImageBitmap||typeof VideoFrame!="undefined"&&T instanceof VideoFrame){let st=Math.floor(tt*K.width),ct=Math.floor(tt*K.height);u===void 0&&(u=d(st,ct));let Y=_?d(st,ct):u;return Y.width=st,Y.height=ct,Y.getContext("2d").drawImage(T,0,0,st,ct),wt("WebGLRenderer: Texture has been resized from ("+K.width+"x"+K.height+") to ("+st+"x"+ct+")."),Y}else return"data"in T&&wt("WebGLRenderer: Image in DataTexture is too big ("+K.width+"x"+K.height+")."),T;return T}function E(T){return T.generateMipmaps}function M(T){i.generateMipmap(T)}function w(T){return T.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:T.isWebGL3DRenderTarget?i.TEXTURE_3D:T.isWebGLArrayRenderTarget||T.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function A(T,_,O,tt,K,st=!1){if(T!==null){if(i[T]!==void 0)return i[T];wt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+T+"'")}let ct;tt&&(ct=t.get("EXT_texture_norm16"),ct||wt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let Y=_;if(_===i.RED&&(O===i.FLOAT&&(Y=i.R32F),O===i.HALF_FLOAT&&(Y=i.R16F),O===i.UNSIGNED_BYTE&&(Y=i.R8),O===i.UNSIGNED_SHORT&&ct&&(Y=ct.R16_EXT),O===i.SHORT&&ct&&(Y=ct.R16_SNORM_EXT)),_===i.RED_INTEGER&&(O===i.UNSIGNED_BYTE&&(Y=i.R8UI),O===i.UNSIGNED_SHORT&&(Y=i.R16UI),O===i.UNSIGNED_INT&&(Y=i.R32UI),O===i.BYTE&&(Y=i.R8I),O===i.SHORT&&(Y=i.R16I),O===i.INT&&(Y=i.R32I)),_===i.RG&&(O===i.FLOAT&&(Y=i.RG32F),O===i.HALF_FLOAT&&(Y=i.RG16F),O===i.UNSIGNED_BYTE&&(Y=i.RG8),O===i.UNSIGNED_SHORT&&ct&&(Y=ct.RG16_EXT),O===i.SHORT&&ct&&(Y=ct.RG16_SNORM_EXT)),_===i.RG_INTEGER&&(O===i.UNSIGNED_BYTE&&(Y=i.RG8UI),O===i.UNSIGNED_SHORT&&(Y=i.RG16UI),O===i.UNSIGNED_INT&&(Y=i.RG32UI),O===i.BYTE&&(Y=i.RG8I),O===i.SHORT&&(Y=i.RG16I),O===i.INT&&(Y=i.RG32I)),_===i.RGB_INTEGER&&(O===i.UNSIGNED_BYTE&&(Y=i.RGB8UI),O===i.UNSIGNED_SHORT&&(Y=i.RGB16UI),O===i.UNSIGNED_INT&&(Y=i.RGB32UI),O===i.BYTE&&(Y=i.RGB8I),O===i.SHORT&&(Y=i.RGB16I),O===i.INT&&(Y=i.RGB32I)),_===i.RGBA_INTEGER&&(O===i.UNSIGNED_BYTE&&(Y=i.RGBA8UI),O===i.UNSIGNED_SHORT&&(Y=i.RGBA16UI),O===i.UNSIGNED_INT&&(Y=i.RGBA32UI),O===i.BYTE&&(Y=i.RGBA8I),O===i.SHORT&&(Y=i.RGBA16I),O===i.INT&&(Y=i.RGBA32I)),_===i.RGB&&(O===i.UNSIGNED_SHORT&&ct&&(Y=ct.RGB16_EXT),O===i.SHORT&&ct&&(Y=ct.RGB16_SNORM_EXT),O===i.UNSIGNED_INT_5_9_9_9_REV&&(Y=i.RGB9_E5),O===i.UNSIGNED_INT_10F_11F_11F_REV&&(Y=i.R11F_G11F_B10F)),_===i.RGBA){let Z=st?Ji:Ht.getTransfer(K);O===i.FLOAT&&(Y=i.RGBA32F),O===i.HALF_FLOAT&&(Y=i.RGBA16F),O===i.UNSIGNED_BYTE&&(Y=Z===Yt?i.SRGB8_ALPHA8:i.RGBA8),O===i.UNSIGNED_SHORT&&ct&&(Y=ct.RGBA16_EXT),O===i.SHORT&&ct&&(Y=ct.RGBA16_SNORM_EXT),O===i.UNSIGNED_SHORT_4_4_4_4&&(Y=i.RGBA4),O===i.UNSIGNED_SHORT_5_5_5_1&&(Y=i.RGB5_A1)}return(Y===i.R16F||Y===i.R32F||Y===i.RG16F||Y===i.RG32F||Y===i.RGBA16F||Y===i.RGBA32F)&&t.get("EXT_color_buffer_float"),Y}function g(T,_){let O;return T?_===null||_===Ge||_===ai?O=i.DEPTH24_STENCIL8:_===ke?O=i.DEPTH32F_STENCIL8:_===Fi&&(O=i.DEPTH24_STENCIL8,wt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):_===null||_===Ge||_===ai?O=i.DEPTH_COMPONENT24:_===ke?O=i.DEPTH_COMPONENT32F:_===Fi&&(O=i.DEPTH_COMPONENT16),O}function S(T,_){return E(T)===!0||T.isFramebufferTexture&&T.minFilter!==he&&T.minFilter!==Se?Math.log2(Math.max(_.width,_.height))+1:T.mipmaps.length>0?T.mipmaps.length:T.isCompressedTexture&&Array.isArray(T.image)?_.mipmaps.length:1}function L(T){let _=new WeakRef(T);n.get(T).__ref=_,x.add(_),b.register(T,_,_)}function C(T){let _=n.get(T).__ref;_!==void 0&&(x.delete(_),b.unregister(_))}function N(T){H(T.target)}function U(T){I(T.target)}function H(T){T.removeEventListener("dispose",N),C(T),q(T),T.isVideoTexture&&h.delete(T),T.isHTMLTexture&&f.delete(T)}function I(T){T.removeEventListener("dispose",U),C(T),et(T)}function V(){for(let T of x){let _=T.deref();_!==void 0&&(_.isRenderTarget===!0?I(_):H(_))}x.clear(),f.clear()}function q(T){let _=n.get(T);if(_.__webglInit===void 0)return;let O=T.source,tt=m.get(O);if(tt){let K=tt[_.__cacheKey];K.usedTimes--,K.usedTimes===0&&k(T),Object.keys(tt).length===0&&m.delete(O)}n.remove(T)}function k(T){let _=n.get(T);i.deleteTexture(_.__webglTexture);let O=T.source,tt=m.get(O);delete tt[_.__cacheKey],a.memory.textures--}function et(T){let _=n.get(T);_.__depthDisposeCallback&&_.__depthDisposeCallback();let O=T.depthTexture;if(O&&O.renderTarget===T&&H(O),T.isWebGLCubeRenderTarget)for(let K=0;K<6;K++){if(Array.isArray(_.__webglFramebuffer[K]))for(let st=0;st<_.__webglFramebuffer[K].length;st++)i.deleteFramebuffer(_.__webglFramebuffer[K][st]);else i.deleteFramebuffer(_.__webglFramebuffer[K]);_.__webglDepthbuffer&&i.deleteRenderbuffer(_.__webglDepthbuffer[K])}else{if(Array.isArray(_.__webglFramebuffer))for(let K=0;K<_.__webglFramebuffer.length;K++)i.deleteFramebuffer(_.__webglFramebuffer[K]);else i.deleteFramebuffer(_.__webglFramebuffer);if(_.__webglDepthbuffer&&i.deleteRenderbuffer(_.__webglDepthbuffer),_.__webglMultisampledFramebuffer&&i.deleteFramebuffer(_.__webglMultisampledFramebuffer),_.__webglColorRenderbuffer)for(let K=0;K<_.__webglColorRenderbuffer.length;K++)_.__webglColorRenderbuffer[K]&&i.deleteRenderbuffer(_.__webglColorRenderbuffer[K]);_.__webglDepthRenderbuffer&&i.deleteRenderbuffer(_.__webglDepthRenderbuffer)}let tt=T.textures;for(let K=0,st=tt.length;K<st;K++){let ct=n.get(tt[K]);ct.__webglTexture&&(i.deleteTexture(ct.__webglTexture),a.memory.textures--),n.remove(tt[K])}n.remove(T)}let X=0;function Q(){X=0}function j(){return X}function St(T){X=T}function Lt(){let T=X;return T>=s.maxTextures&&wt("WebGLTextures: Trying to use "+(T+1)+" texture units while this GPU supports only "+s.maxTextures),X+=1,T}function J(T){let _=[];return _.push(T.wrapS),_.push(T.wrapT),_.push(T.wrapR||0),_.push(T.magFilter),_.push(T.minFilter),_.push(T.anisotropy),_.push(T.internalFormat),_.push(T.format),_.push(T.type),_.push(T.generateMipmaps),_.push(T.mipmapsAutoUpdate),_.push(T.premultiplyAlpha),_.push(T.flipY),_.push(T.unpackAlignment),_.push(T.colorSpace),_.join()}function pt(T,_){let O=n.get(T);if(T.isVideoTexture&&de(T),T.isRenderTargetTexture===!1&&T.isExternalTexture!==!0&&T.version>0&&O.__version!==T.version){let tt=T.image;if(tt===null)wt("WebGLRenderer: Texture marked for update but no image data found.");else if(tt.complete===!1)wt("WebGLRenderer: Texture marked for update but image is incomplete");else{ue(O,T,_);return}}else T.isExternalTexture&&(O.__webglTexture=T.sourceTexture?T.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,O.__webglTexture,i.TEXTURE0+_)}function xt(T,_){let O=n.get(T);if(T.isRenderTargetTexture===!1&&T.version>0&&O.__version!==T.version){ue(O,T,_);return}else T.isExternalTexture&&(O.__webglTexture=T.sourceTexture?T.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,O.__webglTexture,i.TEXTURE0+_)}function At(T,_){let O=n.get(T);if(T.isRenderTargetTexture===!1&&T.version>0&&O.__version!==T.version){ue(O,T,_);return}e.bindTexture(i.TEXTURE_3D,O.__webglTexture,i.TEXTURE0+_)}function mt(T,_){let O=n.get(T);if(T.version>0&&O.__version!==T.version){Ne(O,T,_);return}e.bindTexture(i.TEXTURE_CUBE_MAP,O.__webglTexture,i.TEXTURE0+_)}let Nt={[lr]:i.REPEAT,[Je]:i.CLAMP_TO_EDGE,[cr]:i.MIRRORED_REPEAT},oe={[he]:i.NEAREST,[nc]:i.NEAREST_MIPMAP_NEAREST,[ys]:i.NEAREST_MIPMAP_LINEAR,[Se]:i.LINEAR,[Gr]:i.LINEAR_MIPMAP_NEAREST,[dn]:i.LINEAR_MIPMAP_LINEAR},Rt={[ac]:i.NEVER,[Co]:i.ALWAYS,[oc]:i.LESS,[wo]:i.LEQUAL,[lc]:i.EQUAL,[Ro]:i.GEQUAL,[cc]:i.GREATER,[hc]:i.NOTEQUAL};function Zt(T,_){if(_.type===ke&&t.has("OES_texture_float_linear")===!1&&(_.magFilter===Se||_.magFilter===Gr||_.magFilter===ys||_.magFilter===dn||_.minFilter===Se||_.minFilter===Gr||_.minFilter===ys||_.minFilter===dn)&&wt("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(T,i.TEXTURE_WRAP_S,Nt[_.wrapS]),i.texParameteri(T,i.TEXTURE_WRAP_T,Nt[_.wrapT]),(T===i.TEXTURE_3D||T===i.TEXTURE_2D_ARRAY)&&i.texParameteri(T,i.TEXTURE_WRAP_R,Nt[_.wrapR]),i.texParameteri(T,i.TEXTURE_MAG_FILTER,oe[_.magFilter]),i.texParameteri(T,i.TEXTURE_MIN_FILTER,oe[_.minFilter]),_.compareFunction&&(i.texParameteri(T,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(T,i.TEXTURE_COMPARE_FUNC,Rt[_.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(_.magFilter===he||_.minFilter!==ys&&_.minFilter!==dn||_.type===ke&&t.has("OES_texture_float_linear")===!1)return;if(_.anisotropy>1||n.get(_).__currentAnisotropy){let O=t.get("EXT_texture_filter_anisotropic");i.texParameterf(T,O.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(_.anisotropy,s.getMaxAnisotropy())),n.get(_).__currentAnisotropy=_.anisotropy}}}function $t(T,_){let O=!1;T.__webglInit===void 0&&(T.__webglInit=!0,_.addEventListener("dispose",N),L(_));let tt=_.source,K=m.get(tt);K===void 0&&(K={},m.set(tt,K));let st=J(_);if(st!==T.__cacheKey){K[st]===void 0&&(K[st]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,O=!0),K[st].usedTimes++;let ct=K[T.__cacheKey];ct!==void 0&&(K[T.__cacheKey].usedTimes--,ct.usedTimes===0&&k(_)),T.__cacheKey=st,T.__webglTexture=K[st].texture}return O}function Gt(T,_,O){return Math.floor(Math.floor(T/O)/_)}function ve(T,_,O,tt){let st=T.updateRanges;if(st.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,_.width,_.height,O,tt,_.data);else{st.sort((R,$)=>R.start-$.start);let ct=0;for(let R=1;R<st.length;R++){let $=st[ct],W=st[R],ot=$.start+$.count,it=Gt(W.start,_.width,4),rt=Gt($.start,_.width,4);W.start<=ot+1&&it===rt&&Gt(W.start+W.count-1,_.width,4)===it?$.count=Math.max($.count,W.start+W.count-$.start):(++ct,st[ct]=W)}st.length=ct+1;let Y=e.getParameter(i.UNPACK_ROW_LENGTH),Z=e.getParameter(i.UNPACK_SKIP_PIXELS),at=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,_.width);for(let R=0,$=st.length;R<$;R++){let W=st[R],ot=Math.floor(W.start/4),it=Math.ceil(W.count/4),rt=ot%_.width,bt=Math.floor(ot/_.width),Bt=it,nt=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,rt),e.pixelStorei(i.UNPACK_SKIP_ROWS,bt),e.texSubImage2D(i.TEXTURE_2D,0,rt,bt,Bt,nt,O,tt,_.data)}T.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,Y),e.pixelStorei(i.UNPACK_SKIP_PIXELS,Z),e.pixelStorei(i.UNPACK_SKIP_ROWS,at)}}function ue(T,_,O){let tt=i.TEXTURE_2D;(_.isDataArrayTexture||_.isCompressedArrayTexture)&&(tt=i.TEXTURE_2D_ARRAY),_.isData3DTexture&&(tt=i.TEXTURE_3D);let K=$t(T,_),st=_.source;e.bindTexture(tt,T.__webglTexture,i.TEXTURE0+O);let ct=n.get(st);if(st.version!==ct.__version||K===!0){if(e.activeTexture(i.TEXTURE0+O),(typeof ImageBitmap!="undefined"&&_.image instanceof ImageBitmap)===!1){let nt=Ht.getPrimaries(Ht.workingColorSpace),Tt=_.colorSpace===In?null:Ht.getPrimaries(_.colorSpace),Ft=_.colorSpace===In||nt===Tt?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,_.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,_.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ft)}e.pixelStorei(i.UNPACK_ALIGNMENT,_.unpackAlignment);let Z=y(_.image,!1,s.maxTextureSize);Z=Et(_,Z);let at=r.convert(_.format,_.colorSpace),R=r.convert(_.type),$=A(_.internalFormat,at,R,_.normalized,_.colorSpace,_.isVideoTexture);Zt(tt,_);let W,ot=_.mipmaps,it=_.isVideoTexture!==!0,rt=ct.__version===void 0||K===!0,bt=st.dataReady,Bt=S(_,Z);if(_.isDepthTexture)$=g(_.format===Cn,_.type),rt&&(it?e.texStorage2D(i.TEXTURE_2D,1,$,Z.width,Z.height):e.texImage2D(i.TEXTURE_2D,0,$,Z.width,Z.height,0,at,R,null));else if(_.isDataTexture)if(ot.length>0){it&&rt&&e.texStorage2D(i.TEXTURE_2D,Bt,$,ot[0].width,ot[0].height);for(let nt=0,Tt=ot.length;nt<Tt;nt++)W=ot[nt],it?bt&&e.texSubImage2D(i.TEXTURE_2D,nt,0,0,W.width,W.height,at,R,W.data):e.texImage2D(i.TEXTURE_2D,nt,$,W.width,W.height,0,at,R,W.data);_.generateMipmaps=!1}else it?(rt&&e.texStorage2D(i.TEXTURE_2D,Bt,$,Z.width,Z.height),bt&&ve(_,Z,at,R)):e.texImage2D(i.TEXTURE_2D,0,$,Z.width,Z.height,0,at,R,Z.data);else if(_.isCompressedTexture)if(_.isCompressedArrayTexture){it&&rt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Bt,$,ot[0].width,ot[0].height,Z.depth);for(let nt=0,Tt=ot.length;nt<Tt;nt++)if(W=ot[nt],_.format!==He)if(at!==null)if(it){if(bt)if(_.layerUpdates.size>0){let Ft=zo(W.width,W.height,_.format,_.type);for(let dt of _.layerUpdates){let Jt=W.data.subarray(dt*Ft/W.data.BYTES_PER_ELEMENT,(dt+1)*Ft/W.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,nt,0,0,dt,W.width,W.height,1,at,Jt)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,nt,0,0,0,W.width,W.height,Z.depth,at,W.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,nt,$,W.width,W.height,Z.depth,0,W.data,0,0);else wt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else it?bt&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,nt,0,0,0,W.width,W.height,Z.depth,at,R,W.data):e.texImage3D(i.TEXTURE_2D_ARRAY,nt,$,W.width,W.height,Z.depth,0,at,R,W.data);_.layerUpdates.size>0&&_.clearLayerUpdates()}else{it&&rt&&e.texStorage2D(i.TEXTURE_2D,Bt,$,ot[0].width,ot[0].height);for(let nt=0,Tt=ot.length;nt<Tt;nt++)W=ot[nt],_.format!==He?at!==null?it?bt&&e.compressedTexSubImage2D(i.TEXTURE_2D,nt,0,0,W.width,W.height,at,W.data):e.compressedTexImage2D(i.TEXTURE_2D,nt,$,W.width,W.height,0,W.data):wt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):it?bt&&e.texSubImage2D(i.TEXTURE_2D,nt,0,0,W.width,W.height,at,R,W.data):e.texImage2D(i.TEXTURE_2D,nt,$,W.width,W.height,0,at,R,W.data)}else if(_.isDataArrayTexture)if(it){if(rt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Bt,$,Z.width,Z.height,Z.depth),bt)if(_.layerUpdates.size>0){let nt=zo(Z.width,Z.height,_.format,_.type);for(let Tt of _.layerUpdates){let Ft=Z.data.subarray(Tt*nt/Z.data.BYTES_PER_ELEMENT,(Tt+1)*nt/Z.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Tt,Z.width,Z.height,1,at,R,Ft)}_.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,Z.width,Z.height,Z.depth,at,R,Z.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,$,Z.width,Z.height,Z.depth,0,at,R,Z.data);else if(_.isData3DTexture)it?(rt&&e.texStorage3D(i.TEXTURE_3D,Bt,$,Z.width,Z.height,Z.depth),bt&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,Z.width,Z.height,Z.depth,at,R,Z.data)):e.texImage3D(i.TEXTURE_3D,0,$,Z.width,Z.height,Z.depth,0,at,R,Z.data);else if(_.isFramebufferTexture){if(rt)if(it)e.texStorage2D(i.TEXTURE_2D,Bt,$,Z.width,Z.height);else{let nt=Z.width,Tt=Z.height;for(let Ft=0;Ft<Bt;Ft++)e.texImage2D(i.TEXTURE_2D,Ft,$,nt,Tt,0,at,R,null),nt>>=1,Tt>>=1}}else if(_.isHTMLTexture){if("texElementImage2D"in i){let nt=i.canvas;if(nt.hasAttribute("layoutsubtree")||nt.setAttribute("layoutsubtree","true"),Z.parentNode!==nt){nt.appendChild(Z),f.add(_),nt.onpaint=Tt=>{let Ft=Tt.changedElements;for(let dt of f)Ft.includes(dt.image)&&(dt.needsUpdate=!0)},nt.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,Z);else{let Ft=i.RGBA,dt=i.RGBA,Jt=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,Ft,dt,Jt,Z)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(ot.length>0){if(it&&rt){let nt=Pt(ot[0]);e.texStorage2D(i.TEXTURE_2D,Bt,$,nt.width,nt.height)}for(let nt=0,Tt=ot.length;nt<Tt;nt++)W=ot[nt],it?bt&&e.texSubImage2D(i.TEXTURE_2D,nt,0,0,at,R,W):e.texImage2D(i.TEXTURE_2D,nt,$,at,R,W);_.generateMipmaps=!1}else if(it){if(rt){let nt=Pt(Z);e.texStorage2D(i.TEXTURE_2D,Bt,$,nt.width,nt.height)}bt&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,at,R,Z)}else e.texImage2D(i.TEXTURE_2D,0,$,at,R,Z);E(_)&&_.mipmapsAutoUpdate===!0&&M(tt),ct.__version=st.version,_.onUpdate&&_.onUpdate(_)}T.__version=_.version}function Ne(T,_,O){if(_.image.length!==6)return;let tt=$t(T,_),K=_.source;e.bindTexture(i.TEXTURE_CUBE_MAP,T.__webglTexture,i.TEXTURE0+O);let st=n.get(K);if(K.version!==st.__version||tt===!0){e.activeTexture(i.TEXTURE0+O);let ct=Ht.getPrimaries(Ht.workingColorSpace),Y=_.colorSpace===In?null:Ht.getPrimaries(_.colorSpace),Z=_.colorSpace===In||ct===Y?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,_.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,_.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,_.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Z);let at=_.isCompressedTexture||_.image[0].isCompressedTexture,R=_.image[0]&&_.image[0].isDataTexture,$=[];for(let dt=0;dt<6;dt++)!at&&!R?$[dt]=y(_.image[dt],!0,s.maxCubemapSize):$[dt]=R?_.image[dt].image:_.image[dt],$[dt]=Et(_,$[dt]);let W=$[0],ot=r.convert(_.format,_.colorSpace),it=r.convert(_.type),rt=A(_.internalFormat,ot,it,_.normalized,_.colorSpace),bt=_.isVideoTexture!==!0,Bt=st.__version===void 0||tt===!0,nt=K.dataReady,Tt=S(_,W);Zt(i.TEXTURE_CUBE_MAP,_);let Ft;if(_.isDepthTexture){if(rt=g(_.format===Cn,_.type),Bt)if(bt)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,rt,W.width,W.height);else for(let dt=0;dt<6;dt++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+dt,0,rt,W.width,W.height,0,ot,it,null)}else if(at){bt&&Bt&&e.texStorage2D(i.TEXTURE_CUBE_MAP,Tt,rt,W.width,W.height);for(let dt=0;dt<6;dt++){Ft=$[dt].mipmaps;for(let Jt=0;Jt<Ft.length;Jt++){let ge=Ft[Jt];_.format!==He?ot!==null?bt?nt&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+dt,Jt,0,0,ge.width,ge.height,ot,ge.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+dt,Jt,rt,ge.width,ge.height,0,ge.data):wt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):bt?nt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+dt,Jt,0,0,ge.width,ge.height,ot,it,ge.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+dt,Jt,rt,ge.width,ge.height,0,ot,it,ge.data)}}}else{if(Ft=_.mipmaps,bt&&Bt){Ft.length>0&&Tt++;let dt=Pt($[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,Tt,rt,dt.width,dt.height)}for(let dt=0;dt<6;dt++)if(R){bt?nt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+dt,0,0,0,$[dt].width,$[dt].height,ot,it,$[dt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+dt,0,rt,$[dt].width,$[dt].height,0,ot,it,$[dt].data);for(let Jt=0;Jt<Ft.length;Jt++){let Pn=Ft[Jt].image[dt].image;bt?nt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+dt,Jt+1,0,0,Pn.width,Pn.height,ot,it,Pn.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+dt,Jt+1,rt,Pn.width,Pn.height,0,ot,it,Pn.data)}}else{bt?nt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+dt,0,0,0,ot,it,$[dt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+dt,0,rt,ot,it,$[dt]);for(let Jt=0;Jt<Ft.length;Jt++){let ge=Ft[Jt];bt?nt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+dt,Jt+1,0,0,ot,it,ge.image[dt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+dt,Jt+1,rt,ot,it,ge.image[dt])}}}E(_)&&_.mipmapsAutoUpdate===!0&&M(i.TEXTURE_CUBE_MAP),st.__version=K.version,_.onUpdate&&_.onUpdate(_)}T.__version=_.version}function re(T,_,O,tt,K,st){let ct=r.convert(O.format,O.colorSpace),Y=r.convert(O.type),Z=A(O.internalFormat,ct,Y,O.normalized,O.colorSpace),at=n.get(_),R=n.get(O);if(R.__renderTarget=_,!at.__hasExternalTextures){let $=Math.max(1,_.width>>st),W=Math.max(1,_.height>>st);K===i.TEXTURE_3D||K===i.TEXTURE_2D_ARRAY?e.texImage3D(K,st,Z,$,W,_.depth,0,ct,Y,null):e.texImage2D(K,st,Z,$,W,0,ct,Y,null)}e.bindFramebuffer(i.FRAMEBUFFER,T),ut(_)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,tt,K,R.__webglTexture,0,ne(_)):(K===i.TEXTURE_2D||K>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&K<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,tt,K,R.__webglTexture,st),e.bindFramebuffer(i.FRAMEBUFFER,null)}function fn(T,_,O){if(i.bindRenderbuffer(i.RENDERBUFFER,T),_.depthBuffer){let tt=_.depthTexture,K=tt&&tt.isDepthTexture?tt.type:null,st=g(_.stencilBuffer,K),ct=_.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;ut(_)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ne(_),st,_.width,_.height):O?i.renderbufferStorageMultisample(i.RENDERBUFFER,ne(_),st,_.width,_.height):i.renderbufferStorage(i.RENDERBUFFER,st,_.width,_.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,ct,i.RENDERBUFFER,T)}else{let tt=_.textures;for(let K=0;K<tt.length;K++){let st=tt[K],ct=r.convert(st.format,st.colorSpace),Y=r.convert(st.type),Z=A(st.internalFormat,ct,Y,st.normalized,st.colorSpace);ut(_)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ne(_),Z,_.width,_.height):O?i.renderbufferStorageMultisample(i.RENDERBUFFER,ne(_),Z,_.width,_.height):i.renderbufferStorage(i.RENDERBUFFER,Z,_.width,_.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function me(T,_,O){let tt=_.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,T),!(_.depthTexture&&_.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let K=n.get(_.depthTexture);K.__renderTarget=_;let st=tt?_.depthTexture.image[0]:_.depthTexture.image;(!K.__webglTexture||st.width!==_.width||st.height!==_.height)&&(st.width=_.width,st.height=_.height,_.depthTexture.needsUpdate=!0),tt?mt(_.depthTexture,0):pt(_.depthTexture,0);let ct=K.__webglTexture,Y=ne(_),Z=tt?i.TEXTURE_CUBE_MAP_POSITIVE_X+O:i.TEXTURE_2D,at=_.depthTexture.format===Cn?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(_.depthTexture.format===cn)ut(_)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,at,Z,ct,0,Y):i.framebufferTexture2D(i.FRAMEBUFFER,at,Z,ct,0);else if(_.depthTexture.format===Cn)ut(_)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,at,Z,ct,0,Y):i.framebufferTexture2D(i.FRAMEBUFFER,at,Z,ct,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function We(T){let _=n.get(T),O=T.isWebGLCubeRenderTarget===!0;if(_.__boundDepthTexture!==T.depthTexture){let tt=T.depthTexture;if(_.__depthDisposeCallback&&_.__depthDisposeCallback(),tt){let K=()=>{delete _.__boundDepthTexture,delete _.__depthDisposeCallback,tt.removeEventListener("dispose",K)};tt.addEventListener("dispose",K),_.__depthDisposeCallback=K}_.__boundDepthTexture=tt}if(T.depthTexture&&!_.__autoAllocateDepthBuffer)if(O)for(let tt=0;tt<6;tt++)me(_.__webglFramebuffer[tt],T,tt);else T.texture.mipmaps.length>0?me(_.__webglFramebuffer[0],T,0):me(_.__webglFramebuffer,T,0);else if(O){_.__webglDepthbuffer=[];for(let tt=0;tt<6;tt++)if(e.bindFramebuffer(i.FRAMEBUFFER,_.__webglFramebuffer[tt]),_.__webglDepthbuffer[tt]===void 0)_.__webglDepthbuffer[tt]=i.createRenderbuffer(),fn(_.__webglDepthbuffer[tt],T,!1);else{let K=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,st=_.__webglDepthbuffer[tt];i.bindRenderbuffer(i.RENDERBUFFER,st),i.framebufferRenderbuffer(i.FRAMEBUFFER,K,i.RENDERBUFFER,st)}}else if(T.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,_.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,_.__webglFramebuffer),_.__webglDepthbuffer===void 0)_.__webglDepthbuffer=i.createRenderbuffer(),fn(_.__webglDepthbuffer,T,!1);else{let K=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,st=_.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,st),i.framebufferRenderbuffer(i.FRAMEBUFFER,K,i.RENDERBUFFER,st)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function Xe(T,_,O){let tt=n.get(T);_!==void 0&&re(tt.__webglFramebuffer,T,T.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),O!==void 0&&We(T)}function qe(T){let _=T.texture,O=n.get(T),tt=n.get(_);T.addEventListener("dispose",U),L(T);let K=T.textures,st=T.isWebGLCubeRenderTarget===!0,ct=K.length>1;if(ct||(tt.__webglTexture===void 0&&(tt.__webglTexture=i.createTexture()),tt.__version=_.version,a.memory.textures++),st){O.__webglFramebuffer=[];for(let Y=0;Y<6;Y++)if(_.mipmaps.length>0){O.__webglFramebuffer[Y]=[];for(let Z=0;Z<_.mipmaps.length;Z++)O.__webglFramebuffer[Y][Z]=i.createFramebuffer()}else O.__webglFramebuffer[Y]=i.createFramebuffer()}else{if(_.mipmaps.length>0){O.__webglFramebuffer=[];for(let Y=0;Y<_.mipmaps.length;Y++)O.__webglFramebuffer[Y]=i.createFramebuffer()}else O.__webglFramebuffer=i.createFramebuffer();if(ct)for(let Y=0,Z=K.length;Y<Z;Y++){let at=n.get(K[Y]);at.__webglTexture===void 0&&(at.__webglTexture=i.createTexture(),a.memory.textures++)}if(T.samples>0&&ut(T)===!1){O.__webglMultisampledFramebuffer=i.createFramebuffer(),O.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,O.__webglMultisampledFramebuffer);for(let Y=0;Y<K.length;Y++){let Z=K[Y];O.__webglColorRenderbuffer[Y]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,O.__webglColorRenderbuffer[Y]);let at=r.convert(Z.format,Z.colorSpace),R=r.convert(Z.type),$=A(Z.internalFormat,at,R,Z.normalized,Z.colorSpace,T.isXRRenderTarget===!0),W=ne(T);i.renderbufferStorageMultisample(i.RENDERBUFFER,W,$,T.width,T.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Y,i.RENDERBUFFER,O.__webglColorRenderbuffer[Y])}i.bindRenderbuffer(i.RENDERBUFFER,null),T.depthBuffer&&(O.__webglDepthRenderbuffer=i.createRenderbuffer(),fn(O.__webglDepthRenderbuffer,T,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(st){e.bindTexture(i.TEXTURE_CUBE_MAP,tt.__webglTexture),Zt(i.TEXTURE_CUBE_MAP,_);for(let Y=0;Y<6;Y++)if(_.mipmaps.length>0)for(let Z=0;Z<_.mipmaps.length;Z++)re(O.__webglFramebuffer[Y][Z],T,_,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Y,Z);else re(O.__webglFramebuffer[Y],T,_,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Y,0);E(_)?M(i.TEXTURE_CUBE_MAP):_.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,_.mipmaps.length-1),e.unbindTexture()}else if(ct){for(let Y=0,Z=K.length;Y<Z;Y++){let at=K[Y],R=n.get(at),$=i.TEXTURE_2D;(T.isWebGL3DRenderTarget||T.isWebGLArrayRenderTarget)&&($=T.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture($,R.__webglTexture),Zt($,at),re(O.__webglFramebuffer,T,at,i.COLOR_ATTACHMENT0+Y,$,0),E(at)&&M($)}e.unbindTexture()}else{let Y=i.TEXTURE_2D;if((T.isWebGL3DRenderTarget||T.isWebGLArrayRenderTarget)&&(Y=T.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(Y,tt.__webglTexture),Zt(Y,_),_.mipmaps.length>0)for(let Z=0;Z<_.mipmaps.length;Z++)re(O.__webglFramebuffer[Z],T,_,i.COLOR_ATTACHMENT0,Y,Z);else re(O.__webglFramebuffer,T,_,i.COLOR_ATTACHMENT0,Y,0);E(_)?M(Y):_.mipmaps.length>0&&i.texParameteri(Y,i.TEXTURE_MAX_LEVEL,_.mipmaps.length-1),e.unbindTexture()}T.depthBuffer&&We(T)}function D(T){let _=T.textures;for(let O=0,tt=_.length;O<tt;O++){let K=_[O];if(E(K)&&K.mipmapsAutoUpdate===!0){let st=w(T),ct=n.get(K).__webglTexture;e.bindTexture(st,ct),M(st),e.unbindTexture()}}}let Ye=[];function ee(T){if(T.samples>0){if(ut(T)===!1){let _=T.textures,O=T.width,tt=T.height,K=i.COLOR_BUFFER_BIT,st=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ct=n.get(T),Y=_.length>1;if(Y)for(let at=0;at<_.length;at++)e.bindFramebuffer(i.FRAMEBUFFER,ct.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+at,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,ct.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+at,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,ct.__webglMultisampledFramebuffer),T.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,ct.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,ct.__webglFramebuffer);for(let at=0;at<_.length;at++){if(T.resolveDepthBuffer&&(T.depthBuffer&&(K|=i.DEPTH_BUFFER_BIT),T.stencilBuffer&&T.resolveStencilBuffer&&(K|=i.STENCIL_BUFFER_BIT)),Y){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,ct.__webglColorRenderbuffer[at]);let R=n.get(_[at]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,R,0)}i.blitFramebuffer(0,0,O,tt,0,0,O,tt,K,i.NEAREST),c===!0&&(Ye.length=0,Ye.push(i.COLOR_ATTACHMENT0+at),T.depthBuffer&&T.storeMultisampledDepthBuffer===!1&&Ye.push(st),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Ye))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),Y)for(let at=0;at<_.length;at++){e.bindFramebuffer(i.FRAMEBUFFER,ct.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+at,i.RENDERBUFFER,ct.__webglColorRenderbuffer[at]);let R=n.get(_[at]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,ct.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+at,i.TEXTURE_2D,R,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,ct.__webglMultisampledFramebuffer)}else if(T.depthBuffer&&T.storeMultisampledDepthBuffer===!1&&c){let _=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[_])}}}function ne(T){return Math.min(s.maxSamples,T.samples)}function ut(T){let _=n.get(T);return T.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&_.__useRenderToTexture!==!1}function de(T){let _=a.render.frame;h.get(T)!==_&&(h.set(T,_),T.update())}function Et(T,_){let O=T.colorSpace,tt=T.format,K=T.type;return T.isCompressedTexture===!0||T.isVideoTexture===!0||O!==ti&&O!==In&&(Ht.getTransfer(O)===Yt?(tt!==He||K!==Re)&&wt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Ct("WebGLTextures: Unsupported texture color space:",O)),_}function Pt(T){return typeof HTMLImageElement!="undefined"&&T instanceof HTMLImageElement?(l.width=T.naturalWidth||T.width,l.height=T.naturalHeight||T.height):typeof VideoFrame!="undefined"&&T instanceof VideoFrame?(l.width=T.displayWidth,l.height=T.displayHeight):(l.width=T.width,l.height=T.height),l}this.allocateTextureUnit=Lt,this.resetTextureUnits=Q,this.getTextureUnits=j,this.setTextureUnits=St,this.setTexture2D=pt,this.setTexture2DArray=xt,this.setTexture3D=At,this.setTextureCube=mt,this.rebindTextures=Xe,this.setupRenderTarget=qe,this.updateRenderTargetMipmap=D,this.updateMultisampleRenderTarget=ee,this.setupDepthRenderbuffer=We,this.setupFrameBufferTexture=re,this.useMultisampledRTT=ut,this.dispose=V}function Lm(i,t){function e(n,s=In){let r,a=Ht.getTransfer(s);if(n===Re)return i.UNSIGNED_BYTE;if(n===Vr)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Hr)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Mo)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===bo)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===yo)return i.BYTE;if(n===So)return i.SHORT;if(n===Fi)return i.UNSIGNED_SHORT;if(n===kr)return i.INT;if(n===Ge)return i.UNSIGNED_INT;if(n===ke)return i.FLOAT;if(n===Ve)return i.HALF_FLOAT;if(n===To)return i.ALPHA;if(n===Ao)return i.RGB;if(n===He)return i.RGBA;if(n===cn)return i.DEPTH_COMPONENT;if(n===Cn)return i.DEPTH_STENCIL;if(n===Eo)return i.RED;if(n===Wr)return i.RED_INTEGER;if(n===qn)return i.RG;if(n===Xr)return i.RG_INTEGER;if(n===qr)return i.RGBA_INTEGER;if(n===Ss||n===Ms||n===bs||n===Ts)if(a===Yt)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Ss)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Ms)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===bs)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Ts)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Ss)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Ms)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===bs)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Ts)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Yr||n===Zr||n===Jr||n===$r)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Yr)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Zr)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Jr)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===$r)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Kr||n===Qr||n===jr||n===ta||n===ea||n===As||n===na)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Kr||n===Qr)return a===Yt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===jr)return a===Yt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===ta)return r.COMPRESSED_R11_EAC;if(n===ea)return r.COMPRESSED_SIGNED_R11_EAC;if(n===As)return r.COMPRESSED_RG11_EAC;if(n===na)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===ia||n===sa||n===ra||n===aa||n===oa||n===la||n===ca||n===ha||n===ua||n===da||n===fa||n===pa||n===ma||n===ga)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===ia)return a===Yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===sa)return a===Yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===ra)return a===Yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===aa)return a===Yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===oa)return a===Yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===la)return a===Yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===ca)return a===Yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===ha)return a===Yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===ua)return a===Yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===da)return a===Yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===fa)return a===Yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===pa)return a===Yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===ma)return a===Yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===ga)return a===Yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===_a||n===xa||n===va)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===_a)return a===Yt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===xa)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===va)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===ya||n===Sa||n===Es||n===Ma)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===ya)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Sa)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Es)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Ma)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===ai?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var Dm=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Nm=`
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

}`,jo=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new as(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new tn({vertexShader:Dm,fragmentShader:Nm,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new je(new ni(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},tl=class extends mn{constructor(t,e){super();let n=this,s=null,r=1,a=null,o="local-floor",c=1,l=null,h=null,f=null,u=null,m=null,x=null,b=typeof XRWebGLBinding!="undefined",p=new jo,d={},y=e.getContextAttributes(),E=null,M=null,w=[],A=[],g=new Ut,S=null,L=null,C=new Le;C.viewport=new se;let N=new Le;N.viewport=new se;let U=[C,N],H=new Pr,I=null,V=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(J){let pt=w[J];return pt===void 0&&(pt=new wi,w[J]=pt),pt.getTargetRaySpace()},this.getControllerGrip=function(J){let pt=w[J];return pt===void 0&&(pt=new wi,w[J]=pt),pt.getGripSpace()},this.getHand=function(J){let pt=w[J];return pt===void 0&&(pt=new wi,w[J]=pt),pt.getHandSpace()};function q(J){let pt=A.indexOf(J.inputSource);if(pt===-1)return;let xt=w[pt];xt!==void 0&&(xt.update(J.inputSource,J.frame,l||a),xt.dispatchEvent({type:J.type,data:J.inputSource}))}function k(){s.removeEventListener("select",q),s.removeEventListener("selectstart",q),s.removeEventListener("selectend",q),s.removeEventListener("squeeze",q),s.removeEventListener("squeezestart",q),s.removeEventListener("squeezeend",q),s.removeEventListener("end",k),s.removeEventListener("inputsourceschange",et);for(let J=0;J<w.length;J++){let pt=A[J];pt!==null&&(A[J]=null,w[J].disconnect(pt))}I=null,V=null,p.reset();for(let J in d)delete d[J];if(t.setRenderTarget(E),m=null,u=null,f=null,s=null,M=null,Lt.stop(),n.isPresenting=!1,t.setPixelRatio(S),t.setSize(g.width,g.height,!1),L!==null){let J=L.camera;J.fov=L.fov,J.zoom=L.zoom,J.updateProjectionMatrix(),L=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(J){r=J,n.isPresenting===!0&&wt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(J){o=J,n.isPresenting===!0&&wt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function(J){l=J},this.getBaseLayer=function(){return u!==null?u:m},this.getBinding=function(){return f===null&&b&&(f=new XRWebGLBinding(s,e)),f},this.getFrame=function(){return x},this.getSession=function(){return s},this.setSession=async function(J){if(s=J,s!==null){if(E=t.getRenderTarget(),s.addEventListener("select",q),s.addEventListener("selectstart",q),s.addEventListener("selectend",q),s.addEventListener("squeeze",q),s.addEventListener("squeezestart",q),s.addEventListener("squeezeend",q),s.addEventListener("end",k),s.addEventListener("inputsourceschange",et),y.xrCompatible!==!0&&await e.makeXRCompatible(),S=t.getPixelRatio(),t.getSize(g),b&&"createProjectionLayer"in XRWebGLBinding.prototype){let xt=null,At=null,mt=null;y.depth&&(mt=y.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,xt=y.stencil?Cn:cn,At=y.stencil?ai:Ge);let Nt={colorFormat:e.RGBA8,depthFormat:mt,scaleFactor:r};f=this.getBinding(),u=f.createProjectionLayer(Nt),s.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),M=new De(u.textureWidth,u.textureHeight,{format:He,type:Re,depthTexture:new un(u.textureWidth,u.textureHeight,At,void 0,void 0,void 0,void 0,void 0,void 0,xt),stencilBuffer:y.stencil,colorSpace:t.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let xt={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:r};m=new XRWebGLLayer(s,e,xt),s.updateRenderState({baseLayer:m}),t.setPixelRatio(1),t.setSize(m.framebufferWidth,m.framebufferHeight,!1),M=new De(m.framebufferWidth,m.framebufferHeight,{format:He,type:Re,colorSpace:t.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:m.ignoreDepthValues===!1,resolveStencilBuffer:m.ignoreDepthValues===!1,storeMultisampledDepthBuffer:m.ignoreDepthValues===!1,storeMultisampledStencilBuffer:m.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(c),l=null,a=await s.requestReferenceSpace(o),Lt.setContext(s),Lt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function et(J){for(let pt=0;pt<J.removed.length;pt++){let xt=J.removed[pt],At=A.indexOf(xt);At>=0&&(A[At]=null,w[At].disconnect(xt))}for(let pt=0;pt<J.added.length;pt++){let xt=J.added[pt],At=A.indexOf(xt);if(At===-1){for(let Nt=0;Nt<w.length;Nt++)if(Nt>=A.length){A.push(xt),At=Nt;break}else if(A[Nt]===null){A[Nt]=xt,At=Nt;break}if(At===-1)break}let mt=w[At];mt&&mt.connect(xt)}}function X(J,pt){pt===null?J.matrixWorld.copy(J.matrix):J.matrixWorld.multiplyMatrices(pt.matrixWorld,J.matrix),J.matrixWorldInverse.copy(J.matrixWorld).invert()}this.updateCamera=function(J){if(s===null)return;let pt=J.near,xt=J.far;p.texture!==null&&(p.depthNear>0&&(pt=p.depthNear),p.depthFar>0&&(xt=p.depthFar)),H.near=N.near=C.near=pt,H.far=N.far=C.far=xt,(I!==H.near||V!==H.far)&&(s.updateRenderState({depthNear:H.near,depthFar:H.far}),I=H.near,V=H.far),H.layers.mask=J.layers.mask|6,C.layers.mask=H.layers.mask&-5,N.layers.mask=H.layers.mask&-3;let At=J.parent,mt=H.cameras;X(H,At);for(let Nt=0;Nt<mt.length;Nt++)X(mt[Nt],At);H.projectionMatrix.copy(C.projectionMatrix),H.projectionMatrixInverse.copy(C.projectionMatrixInverse),L===null&&J.isPerspectiveCamera&&(L={camera:J,fov:J.fov,zoom:J.zoom}),Q(J,H,At)};function Q(J,pt,xt){xt===null?J.matrix.copy(pt.matrixWorld):(J.matrix.copy(xt.matrixWorld),J.matrix.invert(),J.matrix.multiply(pt.matrixWorld)),J.matrix.decompose(J.position,J.quaternion,J.scale),J.updateMatrixWorld(!0),J.projectionMatrix.copy(pt.projectionMatrix),J.projectionMatrixInverse.copy(pt.projectionMatrixInverse),J.isPerspectiveCamera&&(J.fov=Ai*2*Math.atan(1/J.projectionMatrix.elements[5]),J.zoom=1)}this.getCamera=function(){return H},this.getFoveation=function(){if(!(u===null&&m===null))return c},this.setFoveation=function(J){c=J,u!==null&&(u.fixedFoveation=J),m!==null&&m.fixedFoveation!==void 0&&(m.fixedFoveation=J)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(H)},this.getCameraTexture=function(J){return d[J]};let j=null;function St(J,pt){if(h=pt.getViewerPose(l||a),x=pt,h!==null){let xt=h.views;m!==null&&(t.setRenderTargetFramebuffer(M,m.framebuffer),t.setRenderTarget(M));let At=!1;xt.length!==H.cameras.length&&(H.cameras.length=0,At=!0);for(let Rt=0;Rt<xt.length;Rt++){let Zt=xt[Rt],$t=null;if(m!==null)$t=m.getViewport(Zt);else{let ve=f.getViewSubImage(u,Zt);$t=ve.viewport,Rt===0&&(t.setRenderTargetTextures(M,ve.colorTexture,ve.depthStencilTexture),t.setRenderTarget(M))}let Gt=U[Rt];Gt===void 0&&(Gt=new Le,Gt.layers.enable(Rt),Gt.viewport=new se,U[Rt]=Gt),Gt.matrix.fromArray(Zt.transform.matrix),Gt.matrix.decompose(Gt.position,Gt.quaternion,Gt.scale),Gt.projectionMatrix.fromArray(Zt.projectionMatrix),Gt.projectionMatrixInverse.copy(Gt.projectionMatrix).invert(),Gt.viewport.set($t.x,$t.y,$t.width,$t.height),Rt===0&&(H.matrix.copy(Gt.matrix),H.matrix.decompose(H.position,H.quaternion,H.scale)),At===!0&&H.cameras.push(Gt)}let mt=s.enabledFeatures;if(mt&&mt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&b){f=n.getBinding();let Rt=f.getDepthInformation(xt[0]);Rt&&Rt.isValid&&Rt.texture&&p.init(Rt,s.renderState)}if(mt&&mt.includes("camera-access")&&b){t.state.unbindTexture(),f=n.getBinding();for(let Rt=0;Rt<xt.length;Rt++){let Zt=xt[Rt].camera;if(Zt){let $t=d[Zt];$t||($t=new as,d[Zt]=$t);let Gt=f.getCameraImage(Zt);$t.sourceTexture=Gt}}}}for(let xt=0;xt<w.length;xt++){let At=A[xt],mt=w[xt];At!==null&&mt!==void 0&&mt.update(At,pt,l||a)}j&&j(J,pt),pt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:pt}),x=null}let Lt=new Hc;Lt.setAnimationLoop(St),this.setAnimationLoop=function(J){j=J},this.dispose=function(){}}},Um=new jt,jc=new It;jc.set(-1,0,0,0,1,0,0,0,1);function Fm(i,t){function e(p,d){p.matrixAutoUpdate===!0&&p.updateMatrix(),d.value.copy(p.matrix)}function n(p,d){d.color.getRGB(p.fogColor.value,Fo(i)),d.isFog?(p.fogNear.value=d.near,p.fogFar.value=d.far):d.isFogExp2&&(p.fogDensity.value=d.density)}function s(p,d,y,E,M){d.isNodeMaterial?d.uniformsNeedUpdate=!1:d.isMeshBasicMaterial?r(p,d):d.isMeshLambertMaterial?(r(p,d),d.envMap&&(p.envMapIntensity.value=d.envMapIntensity)):d.isMeshToonMaterial?(r(p,d),f(p,d)):d.isMeshPhongMaterial?(r(p,d),h(p,d),d.envMap&&(p.envMapIntensity.value=d.envMapIntensity)):d.isMeshStandardMaterial?(r(p,d),u(p,d),d.isMeshPhysicalMaterial&&m(p,d,M)):d.isMeshMatcapMaterial?(r(p,d),x(p,d)):d.isMeshDepthMaterial?r(p,d):d.isMeshDistanceMaterial?(r(p,d),b(p,d)):d.isMeshNormalMaterial?r(p,d):d.isLineBasicMaterial?(a(p,d),d.isLineDashedMaterial&&o(p,d)):d.isPointsMaterial?c(p,d,y,E):d.isSpriteMaterial?l(p,d):d.isShadowMaterial?(p.color.value.copy(d.color),p.opacity.value=d.opacity):d.isShaderMaterial&&(d.uniformsNeedUpdate=!1)}function r(p,d){p.opacity.value=d.opacity,d.color&&p.diffuse.value.copy(d.color),d.emissive&&p.emissive.value.copy(d.emissive).multiplyScalar(d.emissiveIntensity),d.map&&(p.map.value=d.map,e(d.map,p.mapTransform)),d.alphaMap&&(p.alphaMap.value=d.alphaMap,e(d.alphaMap,p.alphaMapTransform)),d.bumpMap&&(p.bumpMap.value=d.bumpMap,e(d.bumpMap,p.bumpMapTransform),p.bumpScale.value=d.bumpScale,d.side===Me&&(p.bumpScale.value*=-1)),d.normalMap&&(p.normalMap.value=d.normalMap,e(d.normalMap,p.normalMapTransform),p.normalScale.value.copy(d.normalScale),d.side===Me&&p.normalScale.value.negate()),d.displacementMap&&(p.displacementMap.value=d.displacementMap,e(d.displacementMap,p.displacementMapTransform),p.displacementScale.value=d.displacementScale,p.displacementBias.value=d.displacementBias),d.emissiveMap&&(p.emissiveMap.value=d.emissiveMap,e(d.emissiveMap,p.emissiveMapTransform)),d.specularMap&&(p.specularMap.value=d.specularMap,e(d.specularMap,p.specularMapTransform)),d.alphaTest>0&&(p.alphaTest.value=d.alphaTest);let y=t.get(d),E=y.envMap,M=y.envMapRotation;E&&(p.envMap.value=E,p.envMapRotation.value.setFromMatrix4(Um.makeRotationFromEuler(M)).transpose(),E.isCubeTexture&&E.isRenderTargetTexture===!1&&p.envMapRotation.value.premultiply(jc),p.reflectivity.value=d.reflectivity,p.ior.value=d.ior,p.refractionRatio.value=d.refractionRatio),d.lightMap&&(p.lightMap.value=d.lightMap,p.lightMapIntensity.value=d.lightMapIntensity,e(d.lightMap,p.lightMapTransform)),d.aoMap&&(p.aoMap.value=d.aoMap,p.aoMapIntensity.value=d.aoMapIntensity,e(d.aoMap,p.aoMapTransform))}function a(p,d){p.diffuse.value.copy(d.color),p.opacity.value=d.opacity,d.map&&(p.map.value=d.map,e(d.map,p.mapTransform))}function o(p,d){p.dashSize.value=d.dashSize,p.totalSize.value=d.dashSize+d.gapSize,p.scale.value=d.scale}function c(p,d,y,E){p.diffuse.value.copy(d.color),p.opacity.value=d.opacity,p.size.value=d.size*y,p.scale.value=E*.5,d.map&&(p.map.value=d.map,e(d.map,p.uvTransform)),d.alphaMap&&(p.alphaMap.value=d.alphaMap,e(d.alphaMap,p.alphaMapTransform)),d.alphaTest>0&&(p.alphaTest.value=d.alphaTest)}function l(p,d){p.diffuse.value.copy(d.color),p.opacity.value=d.opacity,p.rotation.value=d.rotation,d.map&&(p.map.value=d.map,e(d.map,p.mapTransform)),d.alphaMap&&(p.alphaMap.value=d.alphaMap,e(d.alphaMap,p.alphaMapTransform)),d.alphaTest>0&&(p.alphaTest.value=d.alphaTest)}function h(p,d){p.specular.value.copy(d.specular),p.shininess.value=Math.max(d.shininess,1e-4)}function f(p,d){d.gradientMap&&(p.gradientMap.value=d.gradientMap)}function u(p,d){p.metalness.value=d.metalness,d.metalnessMap&&(p.metalnessMap.value=d.metalnessMap,e(d.metalnessMap,p.metalnessMapTransform)),p.roughness.value=d.roughness,d.roughnessMap&&(p.roughnessMap.value=d.roughnessMap,e(d.roughnessMap,p.roughnessMapTransform)),d.envMap&&(p.envMapIntensity.value=d.envMapIntensity)}function m(p,d,y){p.ior.value=d.ior,d.diffuseRoughness>0&&(p.diffuseRoughness.value=d.diffuseRoughness,d.diffuseRoughnessMap&&(p.diffuseRoughnessMap.value=d.diffuseRoughnessMap,e(d.diffuseRoughnessMap,p.diffuseRoughnessMapTransform))),d.sheen>0&&(p.sheenColor.value.copy(d.sheenColor).multiplyScalar(d.sheen),p.sheenRoughness.value=d.sheenRoughness,d.sheenColorMap&&(p.sheenColorMap.value=d.sheenColorMap,e(d.sheenColorMap,p.sheenColorMapTransform)),d.sheenRoughnessMap&&(p.sheenRoughnessMap.value=d.sheenRoughnessMap,e(d.sheenRoughnessMap,p.sheenRoughnessMapTransform))),d.clearcoat>0&&(p.clearcoat.value=d.clearcoat,p.clearcoatRoughness.value=d.clearcoatRoughness,d.clearcoatMap&&(p.clearcoatMap.value=d.clearcoatMap,e(d.clearcoatMap,p.clearcoatMapTransform)),d.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=d.clearcoatRoughnessMap,e(d.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),d.clearcoatNormalMap&&(p.clearcoatNormalMap.value=d.clearcoatNormalMap,e(d.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(d.clearcoatNormalScale),d.side===Me&&p.clearcoatNormalScale.value.negate())),d.dispersion>0&&(p.dispersion.value=d.dispersion),d.retroreflectivity>0&&(p.retroreflectivity.value=d.retroreflectivity),d.iridescence>0&&(p.iridescence.value=d.iridescence,p.iridescenceIOR.value=d.iridescenceIOR,p.iridescenceThicknessMinimum.value=d.iridescenceThicknessMinimum,p.iridescenceThicknessMaximum.value=d.iridescenceThicknessMaximum,d.iridescenceMap&&(p.iridescenceMap.value=d.iridescenceMap,e(d.iridescenceMap,p.iridescenceMapTransform)),d.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=d.iridescenceThicknessMap,e(d.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),d.transmission>0&&(p.transmission.value=d.transmission,p.transmissionSamplerMap.value=y.texture,p.transmissionSamplerSize.value.set(y.width,y.height),d.transmissionMap&&(p.transmissionMap.value=d.transmissionMap,e(d.transmissionMap,p.transmissionMapTransform)),p.thickness.value=d.thickness,d.thicknessMap&&(p.thicknessMap.value=d.thicknessMap,e(d.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=d.attenuationDistance,p.attenuationColor.value.copy(d.attenuationColor)),d.anisotropy>0&&(p.anisotropyVector.value.set(d.anisotropy*Math.cos(d.anisotropyRotation),d.anisotropy*Math.sin(d.anisotropyRotation)),d.anisotropyMap&&(p.anisotropyMap.value=d.anisotropyMap,e(d.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=d.specularIntensity,p.specularColor.value.copy(d.specularColor),d.specularColorMap&&(p.specularColorMap.value=d.specularColorMap,e(d.specularColorMap,p.specularColorMapTransform)),d.specularIntensityMap&&(p.specularIntensityMap.value=d.specularIntensityMap,e(d.specularIntensityMap,p.specularIntensityMapTransform))}function x(p,d){d.matcap&&(p.matcap.value=d.matcap)}function b(p,d){let y=t.get(d).light;p.referencePosition.value.setFromMatrixPosition(y.matrixWorld),p.nearDistance.value=y.shadow.camera.near,p.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Om(i,t,e,n){let s={},r={};function a(y,E){let M=E.program;n.uniformBlockBinding(y,M,s[y.id])}function o(y,E){let M=s[y.id];M===void 0&&(x(y),M=c(y),s[y.id]=M,y.addEventListener("dispose",p));let w=E.program;n.updateUBOMapping(y,w);let A=t.render.frame;r[y.id]!==A&&(l(y),r[y.id]=A)}function c(y){let E=i.createBuffer(),M=y.__size,w=y.usage;return i.bindBuffer(i.UNIFORM_BUFFER,E),i.bufferData(i.UNIFORM_BUFFER,M,w),i.bindBuffer(i.UNIFORM_BUFFER,null),E}function l(y){let E=s[y.id],M=y.uniforms,w=y.__cache;i.bindBuffer(i.UNIFORM_BUFFER,E);for(let A=0,g=M.length;A<g;A++){let S=M[A];if(Array.isArray(S))for(let L=0,C=S.length;L<C;L++)h(S[L],A,L,w);else h(S,A,0,w)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(y,E,M,w){if(u(y,E,M,w)===!0){let A=y.__offset,g=y.value;if(Array.isArray(g)){let S=0;for(let L=0;L<g.length;L++){let C=g[L],N=b(C,!0);f(C,y.__data,S),S+=N.storage/Float32Array.BYTES_PER_ELEMENT}}else f(g,y.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,A,y.__data)}}function f(y,E,M){typeof y=="number"||typeof y=="boolean"?E[M]=y:y.isMatrix3?(E[M]=y.elements[0],E[M+1]=y.elements[1],E[M+2]=y.elements[2],E[M+3]=0,E[M+4]=y.elements[3],E[M+5]=y.elements[4],E[M+6]=y.elements[5],E[M+7]=0,E[M+8]=y.elements[6],E[M+9]=y.elements[7],E[M+10]=y.elements[8],E[M+11]=0):ArrayBuffer.isView(y)?E.set(y.subarray(0,E.length-M),M):y.toArray(E,M)}function u(y,E,M,w){let A=y.value,g=E+"_"+M;if(Array.isArray(A)){w[g]===void 0&&(w[g]=[]);let S=w[g],L=!1;for(let C=0;C<A.length;C++)m(A[C],S,C)===!0&&(L=!0);return L}return m(A,w,g)}function m(y,E,M){if(E[M]===void 0)return typeof y=="number"||typeof y=="boolean"?E[M]=y:ArrayBuffer.isView(y)?E[M]=y.slice():E[M]=y.clone(),!0;{let w=E[M];if(typeof y=="number"||typeof y=="boolean"){if(w!==y)return E[M]=y,!0}else{if(ArrayBuffer.isView(y))return!0;if(w.equals(y)===!1)return w.copy(y),!0}}return!1}function x(y){let E=y.uniforms,M=0,w=16;for(let g=0,S=E.length;g<S;g++){let L=Array.isArray(E[g])?E[g]:[E[g]];for(let C=0,N=L.length;C<N;C++){let U=L[C],H=Array.isArray(U.value)?U.value:[U.value],I=Array.isArray(E[g])||Array.isArray(U.value),V=M;for(let k=0,et=H.length;k<et;k++){let X=H[k],Q=b(X,I),j=M%w,St=j%Q.boundary,Lt=j+St;M+=St,Lt!==0&&w-Lt<Q.storage&&(M+=w-Lt),k===0&&(V=M),M+=Q.storage}let q=U.type==="int"?Int32Array:U.type==="uint"?Uint32Array:Float32Array;U.__data=new q((M-V)/Float32Array.BYTES_PER_ELEMENT),U.__offset=V}}let A=M%w;return A>0&&(M+=w-A),y.__size=M,y.__cache={},this}function b(y,E){let M={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(M.boundary=4,M.storage=4):y.isVector2?(M.boundary=8,M.storage=8):y.isVector3||y.isColor?(M.boundary=16,M.storage=12):y.isVector4?(M.boundary=16,M.storage=16):y.isMatrix3?(M.boundary=16,M.storage=48):y.isMatrix4?(M.boundary=16,M.storage=64):y.isTexture?wt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(y)?(M.boundary=16,M.storage=y.byteLength):wt("WebGLRenderer: Unsupported uniform value type.",y),E===!0&&(M.boundary=16,M.storage=Math.ceil(M.storage/16)*16),M}function p(y){let E=y.target;E.removeEventListener("dispose",p),i.deleteBuffer(s[E.id]),delete s[E.id],delete r[E.id]}function d(){for(let y in s)i.deleteBuffer(s[y]);s={},r={}}return{bind:a,update:o,dispose:d}}var Bm=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),_n=null;function zm(){return _n===null&&(_n=new mr(Bm,16,16,qn,Ve),_n.name="DFG_LUT",_n.minFilter=Se,_n.magFilter=Se,_n.wrapS=Je,_n.wrapT=Je,_n.generateMipmaps=!1,_n.needsUpdate=!0),_n}var wa=class{constructor(t={}){let{canvas:e=dc(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:u=!1,outputBufferType:m=Re}=t;this.isWebGLRenderer=!0;let x;if(n!==null){if(typeof WebGLRenderingContext!="undefined"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");x=n.getContextAttributes().alpha}else x=a;let b=m,p=new Set([qr,Xr,Wr]),d=new Set([Re,Ge,Fi,ai,Vr,Hr]),y=new Uint32Array(4),E=new Int32Array(4),M={textures:[],min:[],max:[],resolution:[]},w=null,A=null,g=[],S=[],L=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=nn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let C=this,N=!1,U=null,H=null,I=null,V=null;this._outputColorSpace=Pe;let q=0,k=0,et=null,X=-1,Q=null,j=new se,St=new se,Lt=null,J=new Ot(0),pt=0,xt=e.width,At=e.height,mt=1,Nt=null,oe=null,Rt=new se(0,0,xt,At),Zt=new se(0,0,xt,At),$t=!1,Gt=new kn,ve=new gr,ue=!1,Ne=!1,re=new jt,fn=new B,me=new se,We={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Xe=!1;function qe(){return et===null?mt:1}let D=n;function Ye(v,P){return e.getContext(v,P)}let ee,ne,ut,de,Et,Pt,T,_,O,tt,K,st,ct,Y,Z,at,R,$,W,ot,it,rt,bt;try{let v={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:f};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"187"}`),e.addEventListener("webglcontextlost",Tt,!1),e.addEventListener("webglcontextrestored",Ft,!1),e.addEventListener("webglcontextcreationerror",dt,!1),D===null){let P="webgl2";if(D=Ye(P,v),D===null)throw Ye(P)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Bt()}catch(v){throw e.removeEventListener("webglcontextlost",Tt,!1),e.removeEventListener("webglcontextrestored",Ft,!1),e.removeEventListener("webglcontextcreationerror",dt,!1),Ct("WebGLRenderer: "+v.message),v}function Bt(){ee=new $f(D),ee.init(),it=new Lm(D,ee),ne=new zf(D,ee,t,it),ut=new Im(D,ee),ne.reversedDepthBuffer&&u&&ut.buffers.depth.setReversed(!0),H=D.createFramebuffer(),I=D.createFramebuffer(),V=D.createFramebuffer(),de=new jf(D),Et=new gm,Pt=new Pm(D,ee,ut,Et,ne,it,de),T=new Jf(C),_=new tu(D),rt=new Of(D,_),O=new Kf(D,_,de,rt),tt=new ep(D,O,_,rt,de),$=new tp(D,ne,Pt),Z=new Gf(Et),K=new mm(C,T,ee,ne,rt,Z),st=new Fm(C,Et),ct=new xm,Y=new Tm(ee),R=new Ff(C,T,ut,tt,x,c),at=new Cm(C,tt,ne),bt=new Om(D,de,ne,ut),W=new Bf(D,ee,de),ot=new Qf(D,ee,de),de.programs=K.programs,C.capabilities=ne,C.extensions=ee,C.properties=Et,C.renderLists=ct,C.shadowMap=at,C.state=ut,C.info=de}b!==Re&&(L=new ip(b,e.width,e.height,o,s,r));let nt=new tl(C,D);this.xr=nt,this.getContext=function(){return D},this.getContextAttributes=function(){return D.getContextAttributes()},this.forceContextLoss=function(){let v=ee.get("WEBGL_lose_context");v&&v.loseContext()},this.forceContextRestore=function(){let v=ee.get("WEBGL_lose_context");v&&v.restoreContext()},this.getPixelRatio=function(){return mt},this.setPixelRatio=function(v){v!==void 0&&(mt=v,this.setSize(xt,At,!1))},this.getSize=function(v){return v.set(xt,At)},this.setSize=function(v,P,G=!0){if(nt.isPresenting){wt("WebGLRenderer: Can't change size while VR device is presenting.");return}xt=v,At=P,e.width=Math.floor(v*mt),e.height=Math.floor(P*mt),G===!0&&(e.style.width=v+"px",e.style.height=P+"px"),L!==null&&L.setSize(e.width,e.height),this.setViewport(0,0,v,P)},this.getDrawingBufferSize=function(v){return v.set(xt*mt,At*mt).floor()},this.setDrawingBufferSize=function(v,P,G){xt=v,At=P,mt=G,e.width=Math.floor(v*G),e.height=Math.floor(P*G),this.setViewport(0,0,v,P)},this.setEffects=function(v){if(b===Re){Ct("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(v){for(let P=0;P<v.length;P++)if(v[P].isOutputPass===!0){wt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}L.setEffects(v||[])},this.getCurrentViewport=function(v){return v.copy(j)},this.getViewport=function(v){return v.copy(Rt)},this.setViewport=function(v,P,G,F){v.isVector4?Rt.set(v.x,v.y,v.z,v.w):Rt.set(v,P,G,F),ut.viewport(j.copy(Rt).multiplyScalar(qe()).round())},this.getScissor=function(v){return v.copy(Zt)},this.setScissor=function(v,P,G,F){v.isVector4?Zt.set(v.x,v.y,v.z,v.w):Zt.set(v,P,G,F),ut.scissor(St.copy(Zt).multiplyScalar(qe()).round())},this.getScissorTest=function(){return $t},this.setScissorTest=function(v){ut.setScissorTest($t=v)},this.setOpaqueSort=function(v){Nt=v},this.setTransparentSort=function(v){oe=v},this.getClearColor=function(v){return v.copy(R.getClearColor())},this.setClearColor=function(){R.setClearColor(...arguments)},this.getClearAlpha=function(){return R.getClearAlpha()},this.setClearAlpha=function(){R.setClearAlpha(...arguments)},this.clear=function(v=!0,P=!0,G=!0){let F=0;if(v){let z=!1;if(et!==null){let ht=et.texture.format;z=p.has(ht)}if(z){let ht=et.texture.type,_t=d.has(ht),lt=R.getClearColor(),gt=R.getClearAlpha(),Mt=lt.r,Dt=lt.g,kt=lt.b;_t?(y[0]=Mt,y[1]=Dt,y[2]=kt,y[3]=gt,D.clearBufferuiv(D.COLOR,0,y)):(E[0]=Mt,E[1]=Dt,E[2]=kt,E[3]=gt,D.clearBufferiv(D.COLOR,0,E))}else F|=D.COLOR_BUFFER_BIT}P&&(F|=D.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),G&&(F|=D.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),F!==0&&D.clear(F)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(v){v.setRenderer(this),U=v},this.dispose=function(){e.removeEventListener("webglcontextlost",Tt,!1),e.removeEventListener("webglcontextrestored",Ft,!1),e.removeEventListener("webglcontextcreationerror",dt,!1),R.dispose(),ct.dispose(),Y.dispose(),Pt.dispose(),Et.dispose(),T.dispose(),tt.dispose(),O.dispose(),rt.dispose(),bt.dispose(),K.dispose(),nt.dispose(),nt.removeEventListener("sessionstart",il),nt.removeEventListener("sessionend",sl),Yn.stop()};function Tt(v){v.preventDefault(),Po("WebGLRenderer: Context Lost."),N=!0}function Ft(){Po("WebGLRenderer: Context Restored."),N=!1;let v=de.autoReset,P=at.enabled,G=at.autoUpdate,F=at.needsUpdate,z=at.type;Bt(),de.autoReset=v,at.enabled=P,at.autoUpdate=G,at.needsUpdate=F,at.type=z}function dt(v){Ct("WebGLRenderer: A WebGL context could not be created. Reason: ",v.statusMessage)}function Jt(v){let P=v.target;P.removeEventListener("dispose",Jt),ge(P)}function ge(v){Pn(v),Et.remove(v)}function Pn(v){let P=Et.get(v).programs;P!==void 0&&(P.forEach(function(G){K.releaseProgram(G)}),v.isShaderMaterial&&K.releaseShaderCache(v))}this.renderBufferDirect=function(v,P,G,F,z,ht){P===null&&(P=We);let _t=z.isMesh&&z.matrixWorld.determinantAffine()<0,lt=nh(v,P,G,F,z);ut.setMaterial(F,_t);let gt=G.index,Mt=1;if(F.wireframe===!0){if(gt=O.getWireframeAttribute(G),gt===void 0)return;Mt=2}let Dt=G.drawRange,kt=G.attributes.position,vt=Dt.start*Mt,Vt=(Dt.start+Dt.count)*Mt;ht!==null&&(vt=Math.max(vt,ht.start*Mt),Vt=Math.min(Vt,(ht.start+ht.count)*Mt)),gt!==null?(vt=Math.max(vt,0),Vt=Math.min(Vt,gt.count)):kt!=null&&(vt=Math.max(vt,0),Vt=Math.min(Vt,kt.count));let le=Vt-vt;if(le<0||le===1/0)return;rt.setup(z,F,lt,G,gt);let Qt,Kt=W;if(gt!==null&&(Qt=_.get(gt),Kt=ot,Kt.setIndex(Qt)),z.isMesh)F.wireframe===!0?(ut.setLineWidth(F.wireframeLinewidth*qe()),Kt.setMode(D.LINES)):Kt.setMode(D.TRIANGLES);else if(z.isLine){let be=F.linewidth;be===void 0&&(be=1),ut.setLineWidth(be*qe()),z.isLineSegments?Kt.setMode(D.LINES):z.isLineLoop?Kt.setMode(D.LINE_LOOP):Kt.setMode(D.LINE_STRIP)}else z.isPoints?Kt.setMode(D.POINTS):z.isSprite&&Kt.setMode(D.TRIANGLES);if(z.isBatchedMesh)if(ee.get("WEBGL_multi_draw"))Kt.renderMultiDraw(z._multiDrawStarts,z._multiDrawCounts,z._multiDrawCount);else{let be=z._multiDrawStarts,yt=z._multiDrawCounts,Ie=z._multiDrawCount,qt=gt?_.get(gt).bytesPerElement:1,Zn=Et.get(F).currentProgram.getUniforms();for(let Te=0;Te<Ie;Te++)Zn.setValue(D,"_gl_DrawID",Te),Kt.render(be[Te]/qt,yt[Te])}else if(z.isInstancedMesh)Kt.renderInstances(vt,le,z.count);else if(G.isInstancedBufferGeometry){let be=G._maxInstanceCount!==void 0?G._maxInstanceCount:1/0,yt=Math.min(G.instanceCount,be);Kt.renderInstances(vt,le,yt)}else Kt.render(vt,le)};function nl(v,P,G,F){U!==null&&v.isNodeMaterial&&U.setObject(F,v),ue===!0&&Z.setState(v,G,!1),v.transparent===!0&&v.side===en&&v.forceSinglePass===!1?(v.side=Me,v.needsUpdate=!0,Gi(v,P,F),v.side=gn,v.needsUpdate=!0,Gi(v,P,F),v.side=en):Gi(v,P,F)}this.compile=function(v,P,G=null){G===null&&(G=v),U!==null&&U.renderStart(v,P,G),A=Y.get(G),A.init(P),S.push(A),G.traverseVisible(function(z){z.isLight&&z.layers.test(P.layers)&&(A.pushLight(z),z.castShadow&&A.pushShadow(z))}),v!==G&&v.traverseVisible(function(z){z.isLight&&z.layers.test(P.layers)&&(A.pushLight(z),z.castShadow&&A.pushShadow(z))}),A.setupLights(),U!==null&&U.updateLights(A.state.lightsArray),Ne=this.localClippingEnabled,ue=Z.init(this.clippingPlanes,Ne),ue===!0&&Z.setGlobalState(this.clippingPlanes,P),U!==null&&at.render(A.state.shadowsArray,G,P);let F=new Set;return v.traverse(function(z){if(!(z.isMesh||z.isPoints||z.isLine||z.isSprite))return;let ht=z.material;if(ht)if(Array.isArray(ht))for(let _t=0;_t<ht.length;_t++){let lt=ht[_t];nl(lt,G,P,z),F.add(lt)}else nl(ht,G,P,z),F.add(ht)}),A=S.pop(),U!==null&&U.renderEnd(),F},this.compileAsync=function(v,P,G=null){let F=this.compile(v,P,G);return new Promise(z=>{function ht(){if(F.forEach(function(_t){let gt=Et.get(_t).currentProgram;(gt===void 0||gt.isReady())&&F.delete(_t)}),F.size===0){z(v);return}setTimeout(ht,10)}ee.get("KHR_parallel_shader_compile")!==null?ht():setTimeout(ht,10)})};let Ia=null;function th(v){Ia&&Ia(v)}function il(){Yn.stop()}function sl(){Yn.start()}let Yn=new Hc;Yn.setAnimationLoop(th),typeof self!="undefined"&&Yn.setContext(self),this.setAnimationLoop=function(v){Ia=v,nt.setAnimationLoop(v),v===null?Yn.stop():Yn.start()},nt.addEventListener("sessionstart",il),nt.addEventListener("sessionend",sl),this.render=function(v,P){if(P!==void 0&&P.isCamera!==!0){Ct("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(N===!0)return;U!==null&&U.renderStart(v,P);let G=nt.enabled===!0&&nt.isPresenting===!0,F=L!==null&&(et===null||G)&&L.begin(C,et);if(v.matrixWorldAutoUpdate===!0&&v.updateMatrixWorld(),P.parent===null&&P.matrixWorldAutoUpdate===!0&&P.updateMatrixWorld(),nt.enabled===!0&&nt.isPresenting===!0&&(L===null||L.isCompositing()===!1)&&(nt.cameraAutoUpdate===!0&&nt.updateCamera(P),P=nt.getCamera()),v.isScene===!0&&v.onBeforeRender(C,v,P,et),A=Y.get(v,S.length),A.init(P),A.state.textureUnits=Pt.getTextureUnits(),S.push(A),re.multiplyMatrices(P.projectionMatrix,P.matrixWorldInverse),P.isArrayCamera?ve.setFromArrayCamera(P):Gt.setFromProjectionMatrix(re,$e,P.reversedDepth),Ne=this.localClippingEnabled,ue=Z.init(this.clippingPlanes,Ne),w=ct.get(v,g.length),w.init(),g.push(w),this.info.render.frame++,nt.enabled===!0&&nt.isPresenting===!0){let _t=C.xr.getDepthSensingMesh();_t!==null&&Pa(_t,P,-1/0,C.sortObjects)}Pa(v,P,0,C.sortObjects),w.finish(),U!==null&&U.updateLights(A.state.lightsArray),C.sortObjects===!0&&w.sort(Nt,oe),Xe=nt.enabled===!1||nt.isPresenting===!1||nt.hasDepthSensing()===!1,Xe&&R.addToRenderList(w,v),this.info.autoReset===!0&&this.info.reset(),ue===!0&&Z.beginShadows();let z=A.state.shadowsArray;if(at.render(z,v,P),ue===!0&&Z.endShadows(),(F&&L.hasRenderPass())===!1){let _t=w.opaque,lt=w.transmissive;if(A.setupLights(),P.isArrayCamera){let gt=P.cameras;if(lt.length>0)for(let Mt=0,Dt=gt.length;Mt<Dt;Mt++){let kt=gt[Mt];al(_t,lt,v,kt)}Xe&&R.render(v);for(let Mt=0,Dt=gt.length;Mt<Dt;Mt++){let kt=gt[Mt];rl(w,v,kt,kt.viewport)}}else lt.length>0&&al(_t,lt,v,P),Xe&&R.render(v),rl(w,v,P)}et!==null&&k===0&&(Pt.updateMultisampleRenderTarget(et),Pt.updateRenderTargetMipmap(et)),F&&L.end(C),v.isScene===!0&&v.onAfterRender(C,v,P),rt.resetDefaultState(),X=-1,Q=null,S.pop(),S.length>0?(A=S[S.length-1],Pt.setTextureUnits(A.state.textureUnits),ue===!0&&Z.setGlobalState(C.clippingPlanes,A.state.camera)):A=null,g.pop(),g.length>0?w=g[g.length-1]:w=null,U!==null&&U.renderEnd()};function Pa(v,P,G,F){if(v.visible===!1)return;if(v.layers.test(P.layers)){if(v.isGroup)G=v.renderOrder;else if(v.isLOD)v.autoUpdate===!0&&v.update(P);else if(v.isLight)A.pushLight(v),v.castShadow&&A.pushShadow(v);else if(v.isSprite){let _t=P.isArrayCamera?ve:Gt;if(!v.frustumCulled||v.intersectsFrustum(_t)){F&&me.setFromMatrixPosition(v.matrixWorld).applyMatrix4(re);let lt=tt.update(v),gt=v.material;gt.visible&&w.push(v,lt,gt,G,me.z,null,P)}}else if(v.isMesh||v.isLine||v.isPoints){let _t=P.isArrayCamera?ve:Gt;if(!v.frustumCulled||v.intersectsFrustum(_t)){let lt=tt.update(v),gt=v.material;if(F&&(v.boundingSphere!==void 0?(v.boundingSphere===null&&v.computeBoundingSphere(),me.copy(v.boundingSphere.center)):(lt.boundingSphere===null&&lt.computeBoundingSphere(),me.copy(lt.boundingSphere.center)),me.applyMatrix4(v.matrixWorld).applyMatrix4(re)),Array.isArray(gt)){let Mt=lt.groups;for(let Dt=0,kt=Mt.length;Dt<kt;Dt++){let vt=Mt[Dt],Vt=gt[vt.materialIndex];Vt&&Vt.visible&&w.push(v,lt,Vt,G,me.z,vt,P)}}else gt.visible&&w.push(v,lt,gt,G,me.z,null,P)}}}let ht=v.children;for(let _t=0,lt=ht.length;_t<lt;_t++)Pa(ht[_t],P,G,F)}function rl(v,P,G,F){let{opaque:z,transmissive:ht,transparent:_t}=v;A.setupLightsView(G),ue===!0&&Z.setGlobalState(C.clippingPlanes,G),F&&ut.viewport(j.copy(F)),z.length>0&&Ps(z,P,G),ht.length>0&&Ps(ht,P,G),_t.length>0&&Ps(_t,P,G),ut.buffers.depth.setTest(!0),ut.buffers.depth.setMask(!0),ut.buffers.color.setMask(!0),ut.setPolygonOffset(!1)}function al(v,P,G,F){if((G.isScene===!0?G.overrideMaterial:null)!==null)return;if(A.state.transmissionRenderTarget[F.id]===void 0){let vt=ee.has("EXT_color_buffer_half_float")||ee.has("EXT_color_buffer_float");A.state.transmissionRenderTarget[F.id]=new De(1,1,{generateMipmaps:!0,type:vt?Ve:Re,minFilter:dn,samples:Math.max(4,ne.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Ht.workingColorSpace})}let ht=A.state.transmissionRenderTarget[F.id],_t=F.viewport||j;ht.setSize(_t.z*C.transmissionResolutionScale,_t.w*C.transmissionResolutionScale);let lt=C.getRenderTarget(),gt=C.getActiveCubeFace(),Mt=C.getActiveMipmapLevel();C.setRenderTarget(ht),C.getClearColor(J),pt=C.getClearAlpha(),pt<1&&C.setClearColor(16777215,.5),C.clear(),Xe&&R.render(G);let Dt=C.toneMapping;C.toneMapping=nn;let kt=F.viewport;if(F.viewport!==void 0&&(F.viewport=void 0),A.setupLightsView(F),ue===!0&&Z.setGlobalState(C.clippingPlanes,F),Ps(v,G,F),Pt.updateMultisampleRenderTarget(ht),Pt.updateRenderTargetMipmap(ht),ee.has("WEBGL_multisampled_render_to_texture")===!1){let vt=!1;for(let Vt=0,le=P.length;Vt<le;Vt++){let Qt=P[Vt],{object:Kt,geometry:be,material:yt,group:Ie}=Qt;if(yt.side===en&&Kt.layers.test(F.layers)){let qt=yt.side;yt.side=Me,yt.needsUpdate=!0,ol(Kt,G,F,be,yt,Ie),yt.side=qt,yt.needsUpdate=!0,vt=!0}}vt===!0&&(Pt.updateMultisampleRenderTarget(ht),Pt.updateRenderTargetMipmap(ht))}C.setRenderTarget(lt,gt,Mt),C.setClearColor(J,pt),kt!==void 0&&(F.viewport=kt),C.toneMapping=Dt}function Ps(v,P,G){let F=P.isScene===!0?P.overrideMaterial:null;for(let z=0,ht=v.length;z<ht;z++){let _t=v[z],{object:lt,geometry:gt,group:Mt}=_t,Dt=_t.material;Dt.allowOverride===!0&&F!==null&&(Dt=F),lt.layers.test(G.layers)&&ol(lt,P,G,gt,Dt,Mt)}}function ol(v,P,G,F,z,ht){U!==null&&z.isNodeMaterial&&U.setObject(v,z),v.onBeforeRender(C,P,G,F,z,ht),v.modelViewMatrix.multiplyMatrices(G.matrixWorldInverse,v.matrixWorld),v.normalMatrix.getNormalMatrix(v.modelViewMatrix),z.onBeforeRender(C,P,G,F,v,ht),z.transparent===!0&&z.side===en&&z.forceSinglePass===!1?(z.side=Me,z.needsUpdate=!0,C.renderBufferDirect(G,P,F,z,v,ht),z.side=gn,z.needsUpdate=!0,C.renderBufferDirect(G,P,F,z,v,ht),z.side=en):C.renderBufferDirect(G,P,F,z,v,ht),v.onAfterRender(C,P,G,F,z,ht)}function ll(v){let P=0;for(let G of v)G.texture!==null&&P++;return P}function Gi(v,P,G){P.isScene!==!0&&(P=We);let F=Et.get(v),z=A.state.lights,ht=A.state.shadowsArray,_t=z.state.version,lt=K.getParameters(v,z.state,ht,P,G,A.state.lightProbeGridArray),gt=K.getProgramCacheKey(lt),Mt=F.programs;F.environment=v.isMeshStandardMaterial||v.isMeshLambertMaterial||v.isMeshPhongMaterial?P.environment:null,F.fog=P.fog;let Dt=v.isMeshStandardMaterial||v.isMeshLambertMaterial&&!v.envMap||v.isMeshPhongMaterial&&!v.envMap;F.envMap=T.get(v.envMap||F.environment,Dt),F.envMapRotation=F.environment!==null&&v.envMap===null?P.environmentRotation:v.envMapRotation,Mt===void 0&&(v.addEventListener("dispose",Jt),Mt=new Map,F.programs=Mt,F.programVariants=new Map);let kt=Mt.get(gt);if(kt!==void 0){if(F.currentProgram===kt&&F.lightsStateVersion===_t)return hl(v,lt),kt}else lt.uniforms=K.getUniforms(v),U!==null&&v.isNodeMaterial&&U.build(v,G,lt),v.onBeforeCompile(lt,C),kt=K.acquireProgram(lt,gt),Mt.set(gt,kt),F.uniforms=lt.uniforms;let vt=F.uniforms;return(!v.isShaderMaterial&&!v.isRawShaderMaterial||v.clipping===!0)&&(vt.clippingPlanes=Z.uniform),hl(v,lt),F.needsLights=sh(v),F.lightsStateVersion=_t,F.needsLights&&(vt.ambientLightColor.value=z.state.ambient,vt.lightProbe.value=z.state.probe,vt.sunLights.value=z.state.sun,vt.sunLightShadows.value=z.state.sunShadow,vt.directionalLights.value=z.state.directional,vt.directionalLightShadows.value=z.state.directionalShadow,vt.spotLights.value=z.state.spot,vt.spotLightShadows.value=z.state.spotShadow,vt.rectAreaLights.value=z.state.rectArea,vt.ltc_1.value=z.state.rectAreaLTC1,vt.ltc_2.value=z.state.rectAreaLTC2,vt.pointLights.value=z.state.point,vt.pointLightShadows.value=z.state.pointShadow,vt.hemisphereLights.value=z.state.hemi,vt.sunShadowMatrix.value=z.state.sunShadowMatrix,vt.sunShadowCascade.value=z.state.sunShadowCascade,vt.directionalShadowMatrix.value=z.state.directionalShadowMatrix,vt.spotLightMatrix.value=z.state.spotLightMatrix,vt.spotLightMap.value=z.state.spotLightMap,vt.pointShadowMatrix.value=z.state.pointShadowMatrix),F.numLightProbeGrids=ll(A.state.lightProbeGridArray),F.currentProgram=kt,F.uniformsList=null,kt}function eh(v,P,G,F,z){let ht=Et.get(v),_t=ht.currentProgram.id+","+F+","+z,lt=ht.programVariants.get(_t);return lt===void 0?(lt=Gi(v,P,G),ht.programVariants.set(_t,lt)):(ht.currentProgram=lt,ht.uniformsList=null,ht.outputColorSpace=F,ht.toneMapping=z),lt}function cl(v){if(v.uniformsList===null){let P=v.currentProgram.getUniforms();v.uniformsList=Bi.seqWithValue(P.seq,v.uniforms)}return v.uniformsList}function hl(v,P){let G=Et.get(v);G.outputColorSpace=P.outputColorSpace,G.batching=P.batching,G.batchingColor=P.batchingColor,G.instancing=P.instancing,G.instancingColor=P.instancingColor,G.instancingMorph=P.instancingMorph,G.skinning=P.skinning,G.morphTargets=P.morphTargets,G.morphNormals=P.morphNormals,G.morphColors=P.morphColors,G.morphTargetsCount=P.morphTargetsCount,G.numClippingPlanes=P.numClippingPlanes,G.numIntersection=P.numClipIntersection,G.vertexAlphas=P.vertexAlphas,G.vertexTangents=P.vertexTangents,G.toneMapping=P.toneMapping}function nh(v,P,G,F,z){P.isScene!==!0&&(P=We),Pt.resetTextureUnits();let ht=P.fog,_t=F.isMeshStandardMaterial||F.isMeshLambertMaterial||F.isMeshPhongMaterial?P.environment:null,lt=et===null?C.outputColorSpace:et.isXRRenderTarget===!0?et.texture.colorSpace:Ht.workingColorSpace,gt=F.isMeshStandardMaterial||F.isMeshLambertMaterial&&!F.envMap||F.isMeshPhongMaterial&&!F.envMap,Mt=T.get(F.envMap||_t,gt),Dt=F.vertexColors===!0&&!!G.attributes.color&&G.attributes.color.itemSize===4,kt=!!G.attributes.tangent&&(!!F.normalMap||F.anisotropy>0),vt=!!G.morphAttributes.position,Vt=!!G.morphAttributes.normal,le=!!G.morphAttributes.color,Qt=nn;F.toneMapped&&(et===null||et.isXRRenderTarget===!0)&&(Qt=C.toneMapping);let Kt=G.morphAttributes.position||G.morphAttributes.normal||G.morphAttributes.color,be=Kt!==void 0?Kt.length:0,yt=Et.get(F),Ie=A.state.lights;if(ue===!0&&(Ne===!0||v!==Q)){let ae=v===Q&&F.id===X;Z.setState(F,v,ae)}let qt=!1,Zn=!1;F.version===yt.__version?yt.needsLights&&yt.lightsStateVersion!==Ie.state.version||z.isBatchedMesh&&yt.batching===!1||!z.isBatchedMesh&&yt.batching===!0||z.isBatchedMesh&&yt.batchingColor===!0&&z._colorsTexture===null||z.isBatchedMesh&&yt.batchingColor===!1&&z._colorsTexture!==null||z.isInstancedMesh&&yt.instancing===!1||!z.isInstancedMesh&&yt.instancing===!0||z.isSkinnedMesh&&yt.skinning===!1||!z.isSkinnedMesh&&yt.skinning===!0||z.isInstancedMesh&&yt.instancingColor===!0&&z.instanceColor===null||z.isInstancedMesh&&yt.instancingColor===!1&&z.instanceColor!==null||z.isInstancedMesh&&yt.instancingMorph===!0&&z.morphTexture===null||z.isInstancedMesh&&yt.instancingMorph===!1&&z.morphTexture!==null||yt.envMap!==Mt||F.fog===!0&&yt.fog!==ht||yt.numClippingPlanes!==void 0&&(yt.numClippingPlanes!==Z.numPlanes||yt.numIntersection!==Z.numIntersection)||yt.vertexAlphas!==Dt||yt.vertexTangents!==kt||yt.morphTargets!==vt||yt.morphNormals!==Vt||yt.morphColors!==le||yt.morphTargetsCount!==be||yt.numLightProbeGrids!==ll(A.state.lightProbeGridArray)?qt=!0:(yt.outputColorSpace!==lt||yt.toneMapping!==Qt)&&(Zn=!0):(qt=!0,yt.__version=F.version);let Te=yt.currentProgram;(qt===!0||Zn===!0)&&(Te=Zn===!0?eh(F,P,z,lt,Qt):Gi(F,P,z),U&&F.isNodeMaterial&&U.onUpdateProgram(F,Te,yt));let Ls=!1,Ln=!1,Jn=!1,Xt=Te.getUniforms(),ye=yt.uniforms;if(ut.useProgram(Te.program)&&(Ls=!0,Ln=!0,Jn=!0),F.id!==X&&(X=F.id,Ln=!0),Ls||Q!==v){ut.buffers.depth.getReversed()&&v.reversedDepth!==!0&&(v._reversedDepth=!0,v.updateProjectionMatrix()),Xt.setValue(D,"projectionMatrix",v.projectionMatrix),Xt.setValue(D,"viewMatrix",v.matrixWorldInverse);let _e=Xt.map.cameraPosition;_e!==void 0&&_e.setValue(D,fn.setFromMatrixPosition(v.matrixWorld)),ne.logarithmicDepthBuffer&&Xt.setValue(D,"logDepthBufFC",2/(Math.log(v.far+1)/Math.LN2)),(F.isMeshPhongMaterial||F.isMeshToonMaterial||F.isMeshLambertMaterial||F.isMeshBasicMaterial||F.isMeshStandardMaterial||F.isShaderMaterial)&&Xt.setValue(D,"isOrthographic",v.isOrthographicCamera===!0),Q!==v&&(Q=v,Ln=!0,Jn=!0)}if(yt.needsLights&&(Ie.state.sunShadowMap.length>0&&Xt.setValue(D,"sunShadowMap",Ie.state.sunShadowMap,Pt),Ie.state.directionalShadowMap.length>0&&Xt.setValue(D,"directionalShadowMap",Ie.state.directionalShadowMap,Pt),Ie.state.spotShadowMap.length>0&&Xt.setValue(D,"spotShadowMap",Ie.state.spotShadowMap,Pt),Ie.state.pointShadowMap.length>0&&Xt.setValue(D,"pointShadowMap",Ie.state.pointShadowMap,Pt)),z.isSkinnedMesh){Xt.setOptional(D,z,"bindMatrix"),Xt.setOptional(D,z,"bindMatrixInverse");let ae=z.skeleton;ae&&(ae.boneTexture===null&&ae.computeBoneTexture(),Xt.setValue(D,"boneTexture",ae.boneTexture,Pt))}z.isBatchedMesh&&(Xt.setOptional(D,z,"batchingTexture"),Xt.setValue(D,"batchingTexture",z._matricesTexture,Pt),Xt.setOptional(D,z,"batchingIdTexture"),Xt.setValue(D,"batchingIdTexture",z._indirectTexture,Pt),Xt.setOptional(D,z,"batchingColorTexture"),z._colorsTexture!==null&&Xt.setValue(D,"batchingColorTexture",z._colorsTexture,Pt));let sn=G.morphAttributes;if((sn.position!==void 0||sn.normal!==void 0||sn.color!==void 0)&&$.update(z,G,Te),(Ln||yt.receiveShadow!==z.receiveShadow)&&(yt.receiveShadow=z.receiveShadow,Xt.setValue(D,"receiveShadow",z.receiveShadow)),(F.isMeshStandardMaterial||F.isMeshLambertMaterial||F.isMeshPhongMaterial)&&F.envMap===null&&P.environment!==null&&(ye.envMapIntensity.value=P.environmentIntensity),ye.dfgLUT!==void 0&&(ye.dfgLUT.value=zm()),Ln){if(Xt.setValue(D,"toneMappingExposure",C.toneMappingExposure),yt.needsLights&&ih(ye,Jn),ht&&F.fog===!0&&st.refreshFogUniforms(ye,ht),st.refreshMaterialUniforms(ye,F,mt,At,A.state.transmissionRenderTarget[v.id]),yt.needsLights&&yt.numLightProbeGrids>0){let ae=M,_e=0;for(let vn of A.state.lightProbeGridArray)vn.texture!==null&&(ae.textures[_e]=vn.texture,ae.min[_e]=vn.boundingBox.min,ae.max[_e]=vn.boundingBox.max,ae.resolution[_e]=vn.resolution,_e++);for(let vn in ae)ae[vn].length=_e;ye.probesSH.value=ae.textures,ye.probesMin.value=ae.min,ye.probesMax.value=ae.max,ye.probesResolution.value=ae.resolution}Bi.upload(D,cl(yt),ye,Pt)}if(F.isShaderMaterial&&F.uniformsNeedUpdate===!0&&(Bi.upload(D,cl(yt),ye,Pt),F.uniformsNeedUpdate=!1),F.isSpriteMaterial&&Xt.setValue(D,"center",z.center),Xt.setValue(D,"modelViewMatrix",z.modelViewMatrix),Xt.setValue(D,"normalMatrix",z.normalMatrix),Xt.setValue(D,"modelMatrix",z.matrixWorld),F.uniformsGroups!==void 0){let ae=F.uniformsGroups;for(let _e=0,vn=ae.length;_e<vn;_e++){let dl=ae[_e];bt.update(dl,Te),bt.bind(dl,Te)}}return Te}function ih(v,P){v.ambientLightColor.needsUpdate=P,v.lightProbe.needsUpdate=P,v.sunLights.needsUpdate=P,v.sunLightShadows.needsUpdate=P,v.directionalLights.needsUpdate=P,v.directionalLightShadows.needsUpdate=P,v.pointLights.needsUpdate=P,v.pointLightShadows.needsUpdate=P,v.spotLights.needsUpdate=P,v.spotLightShadows.needsUpdate=P,v.rectAreaLights.needsUpdate=P,v.hemisphereLights.needsUpdate=P}function sh(v){return v.isMeshLambertMaterial||v.isMeshToonMaterial||v.isMeshPhongMaterial||v.isMeshStandardMaterial||v.isShadowMaterial||v.isShaderMaterial&&v.lights===!0}this.getActiveCubeFace=function(){return q},this.getActiveMipmapLevel=function(){return k},this.getRenderTarget=function(){return et},this.setRenderTargetTextures=function(v,P,G){let F=Et.get(v);F.__autoAllocateDepthBuffer=v.resolveDepthBuffer===!1,F.__autoAllocateDepthBuffer===!1&&(F.__useRenderToTexture=!1),Et.get(v.texture).__webglTexture=P,Et.get(v.depthTexture).__webglTexture=F.__autoAllocateDepthBuffer?void 0:G,F.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(v,P){let G=Et.get(v);G.__webglFramebuffer=P,G.__useDefaultFramebuffer=P===void 0},this.setRenderTarget=function(v,P=0,G=0){et=v,q=P,k=G;let F=null,z=!1,ht=!1;if(v){let lt=Et.get(v);if(lt.__useDefaultFramebuffer!==void 0){ut.bindFramebuffer(D.FRAMEBUFFER,lt.__webglFramebuffer),j.copy(v.viewport),St.copy(v.scissor),Lt=v.scissorTest,ut.viewport(j),ut.scissor(St),ut.setScissorTest(Lt),X=-1;return}else if(lt.__webglFramebuffer===void 0)Pt.setupRenderTarget(v);else if(lt.__hasExternalTextures)Pt.rebindTextures(v,Et.get(v.texture).__webglTexture,Et.get(v.depthTexture).__webglTexture);else if(v.depthBuffer){let Dt=v.depthTexture;if(lt.__boundDepthTexture!==Dt){if(Dt!==null&&Et.has(Dt)&&(v.width!==Dt.image.width||v.height!==Dt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Pt.setupDepthRenderbuffer(v)}}let gt=v.texture;(gt.isData3DTexture||gt.isDataArrayTexture||gt.isCompressedArrayTexture)&&(ht=!0);let Mt=Et.get(v).__webglFramebuffer;v.isWebGLCubeRenderTarget?(Array.isArray(Mt[P])?F=Mt[P][G]:F=Mt[P],z=!0):v.samples>0&&Pt.useMultisampledRTT(v)===!1?F=Et.get(v).__webglMultisampledFramebuffer:Array.isArray(Mt)?F=Mt[G]:F=Mt,j.copy(v.viewport),St.copy(v.scissor),Lt=v.scissorTest}else j.copy(Rt).multiplyScalar(mt).floor(),St.copy(Zt).multiplyScalar(mt).floor(),Lt=$t;if(G!==0&&(F=H),ut.bindFramebuffer(D.FRAMEBUFFER,F)&&ut.drawBuffers(v,F),ut.viewport(j),ut.scissor(St),ut.setScissorTest(Lt),z){let lt=Et.get(v.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_CUBE_MAP_POSITIVE_X+P,lt.__webglTexture,G)}else if(ht){let lt=P;for(let gt=0;gt<v.textures.length;gt++){let Mt=Et.get(v.textures[gt]);D.framebufferTextureLayer(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0+gt,Mt.__webglTexture,G,lt)}}else if(v!==null&&G!==0){let lt=Et.get(v.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,lt.__webglTexture,G)}X=-1};function ul(v){let P=Et.get(v);return(P.__readFormat!==v.format||P.__readType!==v.type)&&(P.__readFormat=v.format,P.__readType=v.type,P.__formatReadable=ne.textureFormatReadable(v.format),P.__typeReadable=ne.textureTypeReadable(v.type)),P}this.readRenderTargetPixels=function(v,P,G,F,z,ht,_t,lt=0){if(!(v&&v.isWebGLRenderTarget)){Ct("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let gt=Et.get(v).__webglFramebuffer;if(v.isWebGLCubeRenderTarget&&_t!==void 0&&(gt=gt[_t],Array.isArray(gt)&&(gt=gt[0])),gt){ut.bindFramebuffer(D.FRAMEBUFFER,gt);try{let Mt=v.textures[lt],Dt=Mt.format,kt=Mt.type;v.textures.length>1&&D.readBuffer(D.COLOR_ATTACHMENT0+lt);let vt=ul(Mt);if(vt.__formatReadable===!1){Ct("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(vt.__typeReadable===!1){Ct("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}P>=0&&P<=v.width-F&&G>=0&&G<=v.height-z&&D.readPixels(P,G,F,z,it.convert(Dt),it.convert(kt),ht)}finally{let Mt=et!==null?Et.get(et).__webglFramebuffer:null;ut.bindFramebuffer(D.FRAMEBUFFER,Mt)}}},this.readRenderTargetPixelsAsync=async function(v,P,G,F,z,ht,_t,lt=0){if(!(v&&v.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let gt=Et.get(v).__webglFramebuffer;if(v.isWebGLCubeRenderTarget&&_t!==void 0&&(gt=gt[_t],Array.isArray(gt)&&(gt=gt[0])),gt)if(P>=0&&P<=v.width-F&&G>=0&&G<=v.height-z){ut.bindFramebuffer(D.FRAMEBUFFER,gt);let Mt=v.textures[lt],Dt=Mt.format,kt=Mt.type;v.textures.length>1&&D.readBuffer(D.COLOR_ATTACHMENT0+lt);let vt=ul(Mt);if(vt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(vt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Vt=D.createBuffer();D.bindBuffer(D.PIXEL_PACK_BUFFER,Vt),D.bufferData(D.PIXEL_PACK_BUFFER,ht.byteLength,D.STREAM_READ),D.readPixels(P,G,F,z,it.convert(Dt),it.convert(kt),0),D.bindBuffer(D.PIXEL_PACK_BUFFER,null);let le=et!==null?Et.get(et).__webglFramebuffer:null;ut.bindFramebuffer(D.FRAMEBUFFER,le);let Qt=D.fenceSync(D.SYNC_GPU_COMMANDS_COMPLETE,0);return D.flush(),await pc(D,Qt,4),D.bindBuffer(D.PIXEL_PACK_BUFFER,Vt),D.getBufferSubData(D.PIXEL_PACK_BUFFER,0,ht),D.bindBuffer(D.PIXEL_PACK_BUFFER,null),D.deleteBuffer(Vt),D.deleteSync(Qt),ht}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(v,P=null,G=0){let F=Math.pow(2,-G),z=Math.floor(v.image.width*F),ht=Math.floor(v.image.height*F),_t=P!==null?P.x:0,lt=P!==null?P.y:0;Pt.setTexture2D(v,0),D.copyTexSubImage2D(D.TEXTURE_2D,G,0,0,_t,lt,z,ht),ut.unbindTexture()},this.copyTextureToTexture=function(v,P,G=null,F=null,z=0,ht=0){let _t,lt,gt,Mt,Dt,kt,vt,Vt,le,Qt=v.isCompressedTexture?v.mipmaps[ht]:v.image;if(G!==null)_t=G.max.x-G.min.x,lt=G.max.y-G.min.y,gt=G.isBox3?G.max.z-G.min.z:1,Mt=G.min.x,Dt=G.min.y,kt=G.isBox3?G.min.z:0;else{let Xt=Math.pow(2,-z);_t=Math.floor(Qt.width*Xt),lt=Math.floor(Qt.height*Xt),v.isDataArrayTexture?gt=Qt.depth:v.isData3DTexture?gt=Math.floor(Qt.depth*Xt):gt=1,Mt=0,Dt=0,kt=0}F!==null?(vt=F.x,Vt=F.y,le=F.z):(vt=0,Vt=0,le=0);let Kt=it.convert(P.format),be=it.convert(P.type),yt;P.isData3DTexture?(Pt.setTexture3D(P,0),yt=D.TEXTURE_3D):P.isDataArrayTexture||P.isCompressedArrayTexture?(Pt.setTexture2DArray(P,0),yt=D.TEXTURE_2D_ARRAY):(Pt.setTexture2D(P,0),yt=D.TEXTURE_2D),ut.activeTexture(D.TEXTURE0),ut.pixelStorei(D.UNPACK_FLIP_Y_WEBGL,P.flipY),ut.pixelStorei(D.UNPACK_PREMULTIPLY_ALPHA_WEBGL,P.premultiplyAlpha),ut.pixelStorei(D.UNPACK_ALIGNMENT,P.unpackAlignment);let Ie=ut.getParameter(D.UNPACK_ROW_LENGTH),qt=ut.getParameter(D.UNPACK_IMAGE_HEIGHT),Zn=ut.getParameter(D.UNPACK_SKIP_PIXELS),Te=ut.getParameter(D.UNPACK_SKIP_ROWS),Ls=ut.getParameter(D.UNPACK_SKIP_IMAGES);ut.pixelStorei(D.UNPACK_ROW_LENGTH,Qt.width),ut.pixelStorei(D.UNPACK_IMAGE_HEIGHT,Qt.height),ut.pixelStorei(D.UNPACK_SKIP_PIXELS,Mt),ut.pixelStorei(D.UNPACK_SKIP_ROWS,Dt),ut.pixelStorei(D.UNPACK_SKIP_IMAGES,kt);let Ln=v.isDataArrayTexture||v.isData3DTexture,Jn=P.isDataArrayTexture||P.isData3DTexture;if(v.isDepthTexture){let Xt=Et.get(v),ye=Et.get(P),sn=Et.get(Xt.__renderTarget),ae=Et.get(ye.__renderTarget);ut.bindFramebuffer(D.READ_FRAMEBUFFER,sn.__webglFramebuffer),ut.bindFramebuffer(D.DRAW_FRAMEBUFFER,ae.__webglFramebuffer);for(let _e=0;_e<gt;_e++)Ln&&(D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,Et.get(v).__webglTexture,z,kt+_e),D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,Et.get(P).__webglTexture,ht,le+_e)),D.blitFramebuffer(Mt,Dt,Mt+_t,Dt+lt,vt,Vt,vt+_t,Vt+lt,D.DEPTH_BUFFER_BIT,D.NEAREST);ut.bindFramebuffer(D.READ_FRAMEBUFFER,null),ut.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else if(z!==0||v.isRenderTargetTexture||Et.has(v)){let Xt=Et.get(v),ye=Et.get(P);ut.bindFramebuffer(D.READ_FRAMEBUFFER,I),ut.bindFramebuffer(D.DRAW_FRAMEBUFFER,V);for(let sn=0;sn<gt;sn++)Ln?D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,Xt.__webglTexture,z,kt+sn):D.framebufferTexture2D(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,Xt.__webglTexture,z),Jn?D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,ye.__webglTexture,ht,le+sn):D.framebufferTexture2D(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,ye.__webglTexture,ht),z!==0?D.blitFramebuffer(Mt,Dt,Mt+_t,Dt+lt,vt,Vt,vt+_t,Vt+lt,D.COLOR_BUFFER_BIT,D.NEAREST):Jn?D.copyTexSubImage3D(yt,ht,vt,Vt,le+sn,Mt,Dt,_t,lt):D.copyTexSubImage2D(yt,ht,vt,Vt,Mt,Dt,_t,lt);ut.bindFramebuffer(D.READ_FRAMEBUFFER,null),ut.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else Jn?v.isDataTexture||v.isData3DTexture?D.texSubImage3D(yt,ht,vt,Vt,le,_t,lt,gt,Kt,be,Qt.data):P.isCompressedArrayTexture?D.compressedTexSubImage3D(yt,ht,vt,Vt,le,_t,lt,gt,Kt,Qt.data):D.texSubImage3D(yt,ht,vt,Vt,le,_t,lt,gt,Kt,be,Qt):v.isDataTexture?D.texSubImage2D(D.TEXTURE_2D,ht,vt,Vt,_t,lt,Kt,be,Qt.data):v.isCompressedTexture?D.compressedTexSubImage2D(D.TEXTURE_2D,ht,vt,Vt,Qt.width,Qt.height,Kt,Qt.data):D.texSubImage2D(D.TEXTURE_2D,ht,vt,Vt,_t,lt,Kt,be,Qt);ut.pixelStorei(D.UNPACK_ROW_LENGTH,Ie),ut.pixelStorei(D.UNPACK_IMAGE_HEIGHT,qt),ut.pixelStorei(D.UNPACK_SKIP_PIXELS,Zn),ut.pixelStorei(D.UNPACK_SKIP_ROWS,Te),ut.pixelStorei(D.UNPACK_SKIP_IMAGES,Ls),ht===0&&P.generateMipmaps===!0&&P.mipmapsAutoUpdate===!0&&D.generateMipmap(yt),ut.unbindTexture()},this.initRenderTarget=function(v){Et.get(v).__webglFramebuffer===void 0&&Pt.setupRenderTarget(v)},this.initTexture=function(v){v.isCubeTexture?Pt.setTextureCube(v,0):v.isData3DTexture?Pt.setTexture3D(v,0):v.isDataArrayTexture||v.isCompressedArrayTexture?Pt.setTexture2DArray(v,0):Pt.setTexture2D(v,0),ut.unbindTexture()},this.resetState=function(){q=0,k=0,et=null,ut.reset(),rt.reset()},typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return $e}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=Ht._getDrawingBufferColorSpace(t),e.unpackColorSpace=Ht._getUnpackColorSpace()}};window.T3={WebGLRenderer:wa,WebGLRenderTarget:De,DepthTexture:un,Scene:es,PerspectiveCamera:Le,OrthographicCamera:ii,Mesh:je,Group:An,BufferGeometry:Fe,BufferAttribute:Ke,Color:Ot,Vector2:Ut,Vector3:B,Matrix4:jt,Quaternion:Qe,Euler:hn,MeshLambertMaterial:ps,MeshBasicMaterial:Ci,ShaderMaterial:tn,DirectionalLight:xs,HemisphereLight:gs,AmbientLight:vs,FogExp2:ji,Fog:ts,BoxGeometry:Vn,CylinderGeometry:Ii,ConeGeometry:ls,IcosahedronGeometry:hs,OctahedronGeometry:us,DodecahedronGeometry:cs,TetrahedronGeometry:fs,SphereGeometry:ds,PlaneGeometry:ni,CircleGeometry:os,HalfFloatType:Ve,FloatType:ke,UnsignedByteType:Re,UnsignedIntType:Ge,LinearFilter:Se,NearestFilter:he,LinearMipmapLinearFilter:dn,RGBAFormat:He,DepthFormat:cn,BackSide:Me,FrontSide:gn,DoubleSide:en,PCFSoftShadowMap:Dr,PCFShadowMap:si,CustomBlending:Nr,NoBlending:wn,AddEquation:Rn,OneFactor:Fr,ZeroFactor:Ur,NoToneMapping:nn,SRGBColorSpace:Pe,LinearSRGBColorSpace:ti,ClampToEdgeWrapping:Je,MathUtils:Uo,REVISION:"187"};})();

;(function(){
"use strict";
/* ===== Motor das cenas (parte 1): física, sensores, registro, métricas. Contrato: docs/CENAS-API.md =====
   Independente do resto do site: só usa window/DOM padrão. */
var G=(typeof window!=="undefined")?window:globalThis;
var C=G.CENAS=G.CENAS||{};
var PI=Math.PI,R2D=180/PI,D2R=PI/180,log2=Math.log2||function(x){return Math.log(x)/Math.LN2};
function cl(x,a,b){return x<a?a:x>b?b:x}
function fmt(x,d){return (+x).toFixed(d==null?1:d).replace(".",",")}

/* ---------- física (funções puras; distâncias em m, focal/sensor em mm) ---------- */
var fis={
 evCamera:function(f,t,iso){return log2(f*f/t)-log2(iso/100)},
 exposicao:function(evCena,f,t,iso){return evCena-fis.evCamera(f,t,iso)},
 fovH:function(w,focal){return 2*Math.atan(w/(2*focal))*R2D},
 cdc:function(focal,N,foco,d){ // disco de confusão no sensor (mm)
  var F=focal,s=Math.max(foco*1000,F*1.01),D=d*1000;
  if(!isFinite(s)&&!isFinite(D))return 0;
  if(!isFinite(s))return F*F/(N*D);
  if(!isFinite(D))return F*F/(N*(s-F));
  return F*F*Math.abs(D-s)/(N*D*(s-F))},
 limite:function(sn){return sn.diag/1500}, // maior disco de confusão "nítido" (mm)
 hiperfocal:function(focal,N,sn){return(focal*focal/(N*fis.limite(sn))+focal)/1000},
 dof:function(focal,N,foco,sn){
  var F=focal,H=fis.hiperfocal(F,N,sn)*1000,s=Math.max(foco*1000,F*1.01);
  if(!isFinite(s))return{perto:H/2000,longe:Infinity,total:Infinity};
  var perto=s*(H-F)/(H+s-2*F),longe=s>=H?Infinity:s*(H-F)/(H-s);
  return{perto:perto/1000,longe:longe/1000,total:longe===Infinity?Infinity:(longe-perto)/1000}},
 borraMov:function(focal,v,t,d){return focal*v*t/d}, // mm no sensor
 difracao:function(N){return 2.44*0.00055*N}, // disco de Airy (mm)
 equivalente:function(focal,N,iso,sn){return{focal:focal*sn.crop,f:N*sn.crop,iso:iso*sn.crop*sn.crop}}
};
C.fisica=fis;

/* ---------- sensores ---------- */
var TAB={"35mm":[36,24,.3,12.5,"filme"],"Full frame":[36,24,.16,13.5,"digital"],"APS-H":[28.7,19.1,.2,12.8,"digital"],"APS-C":[23.5,15.6,.24,12.5,"digital"],
 "Micro 4/3":[17.3,13,.31,11.8,"digital"],"1,5″":[18.7,14,.3,11.5,"digital"],"1″":[13.2,8.8,.43,11,"digital"],"2/3″":[8.8,6.6,.6,10.2,"digital"],
 "1/1,7″":[7.6,5.7,.72,9.8,"digital"],"1/1,8″":[7.2,5.3,.75,9.6,"digital"],"1/2,3″":[6.17,4.55,.88,9,"digital"],"≤1/2,7″":[5.37,4.04,1,8.5,"digital"],
 "Médio formato":[56,41.5,.12,13,"filme"],"Outros filmes":[17,13,.6,9.5,"filme"],"Instantâneo":[62,46,.4,7.5,"filme"]};
function mkS(id,w,h,ru,dr,tipo,nome){return{id:id,nome:nome||id,w:w,h:h,diag:Math.hypot(w,h),crop:43.2666/Math.hypot(w,h),ruido:ru,dr:dr,tipo:tipo,area:w*h}}
C.sensor=function(fm){var t=TAB[fm]||TAB["APS-C"];return mkS(TAB[fm]?fm:"APS-C",t[0],t[1],t[2],t[3],t[4],(fm||"APS-C")+" "+t[0]+"×"+t[1]+" mm")};
function num(s){return parseFloat(String(s).replace(",","."))}
C.sensorDeCamera=function(c){
 c=c||{};var s=String(c.s||""),fm=c.fm||"APS-C",b=C.sensor(fm),w=b.w,h=b.h,film=/^Filme/.test(s)||b.tipo==="filme"&&!/CMOS|CCD|Sensor/.test(s),m;
 if(fm==="APS-C"&&/Canon/.test(c.b||""))w=22.3,h=14.9;
 if(/Foveon/.test(s))w=20.7,h=13.8;
 if(fm==="Médio formato"){if(film)w=56,h=41.5;else w=43.8,h=32.9}
 if(m=s.match(/(\d+(?:[.,]\d+)?)\s*[×x]\s*(\d+(?:[.,]\d+)?)\s*(mm|cm)/)){var a=num(m[1]),d=num(m[2]),u=m[3]==="cm"?10:1;w=Math.max(a,d)*u;h=Math.min(a,d)*u}
 else if(film&&(m=s.match(/(?:120|620)\D+(\d)[×x](\d(?:,\d)?)/))){var q=num(m[2]);w=56*(q>6?q/6:1);h=q<6?41.5:56;if(q>6)w=56*q/6,h=56}
 else if(/Filme APS/.test(s))w=30.2,h=16.7;
 else if(/Instax|instantâneo/i.test(s))w=62,h=46;
 if(/SX-70|i-Type/.test(s))w=h=79;
 var r=mkS(fm,w,h,b.ruido,b.dr,film?"filme":"digital",fm+" "+w+"×"+h+" mm");r.tipo=film?"filme":"digital";return r};

/* ---------- registro de cenas ---------- */
var REG={};C.lista=[];C._reg=REG;
C.registrar=function(d){
 if(!d||!d.id)throw new Error("cena sem id");
 var vs=(d.variantes&&d.variantes.length?d.variantes:[{id:"padrao",nome:"Padrão",ev:d.ev}]).map(function(v){return{id:v.id,nome:v.nome||v.id,ev:v.ev!=null?v.ev:d.ev}});
 var pub={id:d.id,nome:d.nome||d.id,desc:d.desc||"",dica:d.dica||"",ev:d.ev!=null?d.ev:vs[0].ev,variantes:vs,duracao:d.duracao||8,
  alvo:Object.assign({nome:"Alvo",dist:5,altura:1,largura:1},d.alvo),fundo:Object.assign({dist:50},d.fundo),velocidadeAlvo:d.velocidadeAlvo||0};
 REG[d.id]={def:d,pub:pub};
 for(var i=0;i<C.lista.length;i++)if(C.lista[i].id===d.id){C.lista[i]=pub;return pub}
 C.lista.push(pub);return pub};
C.cena=function(id){return REG[id]?REG[id].pub:null};

/* ---------- parâmetros normalizados ---------- */
var MIRA_X=25,MIRA_Y=18;
function norm(o){
 o=o||{};var r=REG[o.cena]||REG[C.lista[0]&&C.lista[0].id];if(!r)throw new Error("nenhuma cena registrada");
 var pub=r.pub,v=pub.variantes[0];for(var i=0;i<pub.variantes.length;i++)if(pub.variantes[i].id===o.variante)v=pub.variantes[i];
 var sn=o.sensor&&o.sensor.w?o.sensor:C.sensor(typeof o.sensor==="string"?o.sensor:"Full frame");
 var p={o:o,def:r.def,pub:pub,variante:v.id,evCena:v.ev,sensor:sn,focal:cl(+o.focal||50,2,2000),f:cl(+o.f||5.6,0.7,128),t:cl(+o.t||1/125,1e-5,600),
  iso:cl(+o.iso||100,6,1e6),foco:o.foco==null?pub.alvo.dist:+o.foco,mira:{x:cl(+(o.mira&&o.mira.x)||0,-1.5,1.5),y:cl(+(o.mira&&o.mira.y)||0,-1.5,1.5)},
  tremor:o.tremor==null?1:+o.tremor,pan:cl(+o.pan||0,0,1),tempo:+o.tempo||0,semente:(o.semente==null?1234:o.semente)|0,
  vinheta:cl(+o.vinheta||0,0,1),nitidez:o.nitidez==null?1:cl(+o.nitidez,0,1),lamelas:o.lamelas|0,qualidade:o.qualidade==="visor"?"visor":"foto"};
 if(!(p.foco>0))p.foco=pub.alvo.dist;
 var fl=o.filme||{};p.filme={iso:+fl.iso||400,cor:fl.cor!==false,grao:fl.grao==null?1:+fl.grao};
 if(sn.tipo==="filme")p.iso=p.filme.iso;
 return p}
function alvoPos(p,t){var d=p.def,a=d.alvoPos?d.alvoPos(t==null?p.tempo:t,p.variante):null;
 return a?{x:a.x||0,y:a.y||0,z:a.z||p.pub.alvo.dist}:{x:0,y:0,z:p.pub.alvo.dist}}
C._norm=norm;C._alvoPos=alvoPos;
C.posicaoAlvo=function(id,tempo,vari){var r=REG[id];if(!r)return{x:0,y:0};var p=norm({cena:id,variante:vari,tempo:tempo});var a=alvoPos(p);
 return{x:Math.atan(a.x/a.z)*R2D/MIRA_X,y:Math.atan(a.y/a.z)*R2D/MIRA_Y}};

/* ---------- ruído: desvio relativo em tom médio ---------- */
function sigmaMedio(p){var sn=p.sensor,g=p.iso/100/Math.max(sn.area/864,.01);return 0.02*Math.sqrt(g*0.18)*(sn.tipo==="filme"?0.8:1)}
C._sigmaMedio=sigmaMedio;

/* ---------- métricas (sem desenhar) ---------- */
C.metricas=function(o){
 var p=norm(o),sn=p.sensor,F=p.focal,kPx=1000/sn.w,al=p.pub.alvo,ap=alvoPos(p),dist=ap.z;
 var evK=fis.evCamera(p.f,p.t,p.iso),expo=p.evCena-evK,dof=fis.dof(F,p.f,p.foco,sn),hip=fis.hiperfocal(F,p.f,sn);
 var cT=fis.cdc(F,p.f,p.foco,dist)*kPx,fd=p.pub.fundo.dist,cF=fis.cdc(F,p.f,p.foco,fd)*kPx;
 var feq=F*sn.crop,tremPx=p.tremor*0.8*feq*p.t;
 var vAlvo=p.pub.velocidadeAlvo,movPx=fis.borraMov(F,vAlvo*(1-p.pan),p.t,dist)*kPx;
 var tx=Math.tan(p.mira.x*MIRA_X*D2R),ty=Math.tan(p.mira.y*MIRA_Y*D2R);
 var u=F*(ap.x/dist-tx),vv=F*(ap.y/dist-ty),hw=al.largura/2*F/dist,hh=al.altura/2*F/dist,W2=sn.w/2,H2=sn.h/2;
 var dentro=Math.abs(u)<=W2&&Math.abs(vv)<=H2;
 var inter=!(u+hw<-W2||u-hw>W2||vv+hh<-H2||vv-hh>H2),cort=inter&&(u-hw<-W2||u+hw>W2||vv-hh<-H2||vv+hh>H2);
 var dif=fis.difracao(p.f)*kPx,lente=sn.diag*0.00018*Math.pow(4/p.f,2)*(2-p.nitidez)*kPx;
 var tot=Math.sqrt(cT*cT+movPx*movPx+tremPx*tremPx+dif*dif+lente*lente);
 var sg=sigmaMedio(p),ruido=cl(sg/0.1,0,1);
 var med=Math.log(0.18)/Math.LN2+expo,sd=1.8,Phi=function(z){return 0.5*(1+erf(z/Math.SQRT2))};
 var cA=1-Phi((Math.log(0.9)/Math.LN2-med)/sd),cB=Phi((-p.sensor.dr+1.5-med)/sd);
 var m={evCena:p.evCena,evCamera:evK,expo:expo,fovH:fis.fovH(sn.w,F),fovV:fis.fovH(sn.h,F),dof:dof,hiperfocal:hip,
  alvo:{nome:al.nome,dist:dist,desfoquePx:cT,nitido:1/(1+Math.pow(tot/2,2)),noQuadro:dentro,cheio:Math.min(1,al.altura*F/dist/sn.h),cortado:cort,pos:{x:u/W2,y:vv/H2},borraoPx:tot},
  fundo:{dist:fd,desfoquePx:cF},borraMovPx:movPx,borraTremorPx:tremPx,ruido:ruido,clipAlto:cA,clipBaixo:cB,notas:[]};
 m.notas=notas(m,p);return m};
function erf(x){var s=x<0?-1:1;x=Math.abs(x);var t=1/(1+0.3275911*x);return s*(1-(((((1.061405429*t-1.453152027)*t)+1.421413741)*t-0.284496736)*t+0.254829592)*t*Math.exp(-x*x))}
function notas(m,p){var n=[],e=m.expo,F=p.focal,feq=F*p.sensor.crop;
 if(Math.abs(e)<0.4)n.push("Exposição correta.");
 else if(e>=1.2)n.push("Foto muito clara ("+fmt(e)+" passos acima): os brancos estouraram. Feche o diafragma, use tempo mais curto ou ISO menor.");
 else if(e>0)n.push("Foto um pouco clara ("+fmt(e)+" passo(s) acima).");
 else if(e<=-1.2)n.push("Foto muito escura ("+fmt(-e)+" passos abaixo). Abra o diafragma, use tempo mais longo ou suba o ISO.");
 else n.push("Foto um pouco escura ("+fmt(-e)+" passo(s) abaixo).");
 n.push("Campo de visão: "+fmt(m.fovH)+"° × "+fmt(m.fovV)+"°"+(p.sensor.crop>1.05?" (equivale a "+Math.round(feq)+" mm em full frame).":"."));
 if(m.alvo.desfoquePx>2)n.push("O alvo ("+m.alvo.nome+", a "+fmt(m.alvo.dist)+" m) está fora de foco: foco a "+(isFinite(p.foco)?fmt(p.foco)+" m":"infinito")+". Ajuste o foco ou feche o diafragma.");
 else n.push("O alvo está em foco.");
 n.push("Profundidade de campo: de "+fmt(m.dof.perto,2)+" m até "+(isFinite(m.dof.longe)?fmt(m.dof.longe,2)+" m":"o infinito")+" (hiperfocal "+fmt(m.hiperfocal)+" m).");
 if(m.fundo.desfoquePx>8)n.push("Fundo bem desfocado ("+Math.round(m.fundo.desfoquePx)+" px): o alvo se destaca.");
 else if(m.fundo.desfoquePx<1.5)n.push("O fundo também está nítido: abra o diafragma ou use focal maior para desfocá-lo.");
 if(m.borraMovPx>2)n.push("O alvo em movimento ficou borrado ("+Math.round(m.borraMovPx)+" px). Use tempo mais curto ou acompanhe o movimento (pan).");
 else if(p.pan>0.6&&p.pub.velocidadeAlvo)n.push("Panorâmica: alvo congelado e fundo riscado.");
 if(m.borraTremorPx>1.5)n.push("Tremor de mão ("+fmt(m.borraTremorPx)+" px): use tempo de "+"1/"+Math.round(feq)+" s ou mais curto, ou tripé.");
 if(m.ruido>0.45)n.push("ISO alto para este sensor: muito ruído"+(p.sensor.tipo==="filme"?" (grão)":"")+".");
 if(p.f>=16*p.sensor.crop/1.5&&p.f>=11)n.push("Abertura muito fechada: a difração suaviza a imagem.");
 return n}
})();
;(function(){
"use strict";
/* ===== Motor das cenas (parte 2): desenho por camadas, desfoque, luzes, exposição, ruído ===== */
var C=(typeof window!=="undefined"?window:globalThis).CENAS,fis=C.fisica,R2D=180/Math.PI,D2R=Math.PI/180;
function cl(x,a,b){return x<a?a:x>b?b:x}
/* utilidades para as cenas */
function rng(seed){var a=seed>>>0;return function(){a=(a+0x6D2B79F5)>>>0;var t=a;t=Math.imul(t^t>>>15,t|1);t^=t+Math.imul(t^t>>>7,t|61);return((t^t>>>14)>>>0)/4294967296}}
function hash(s){var h=2166136261;for(var i=0;i<s.length;i++){h^=s.charCodeAt(i);h=Math.imul(h,16777619)}return h>>>0}
function vn(x,seed){var i=Math.floor(x),f=x-i,r=function(n){return rng(n*7919+seed*104729+13)()},u=f*f*(3-2*f);return r(i)*(1-u)+r(i+1)*u}
function fbm(x,seed,o){var s=0,a=.5,f=1;for(var i=0;i<(o||4);i++){s+=a*vn(x*f,seed+i*17);a*=.5;f*=2}return s}
function hex(c){if(typeof c!=="string")return c;var m=c.replace("#","");if(m.length===3)m=m[0]+m[0]+m[1]+m[1]+m[2]+m[2];return[parseInt(m.substr(0,2),16),parseInt(m.substr(2,2),16),parseInt(m.substr(4,2),16)]}
function mix(a,b,t){a=hex(a);b=hex(b);return"rgb("+Math.round(a[0]+(b[0]-a[0])*t)+","+Math.round(a[1]+(b[1]-a[1])*t)+","+Math.round(a[2]+(b[2]-a[2])*t)+")"}
C.util={rng:rng,hash:hash,ruido:vn,fbm:fbm,mix:mix,hex:hex};

var pool={};
function canvas(w,h,k){w=Math.max(1,w|0);h=Math.max(1,h|0);var c=pool[k];if(!c){c=pool[k]=document.createElement("canvas");c._x=c.getContext("2d",{willReadFrequently:true})}
 if(c.width!==w||c.height!==h){c.width=w;c.height=h}else c._x.clearRect(0,0,w,h);return c}
function fresh(w,h){var c=document.createElement("canvas");c.width=Math.max(1,w|0);c.height=Math.max(1,h|0);return c}
var SRGB=new Float32Array(256);for(var i=0;i<256;i++){var x=i/255;SRGB[i]=x<=.04045?x/12.92:Math.pow((x+.055)/1.055,2.4)}
var ENC=new Uint8Array(4097);for(i=0;i<=4096;i++){var y=i/4096;ENC[i]=Math.round(255*(y<=.0031308?12.92*y:1.055*Math.pow(y,1/2.4)-.055))}

/* média de várias cópias deslocadas (desfoque/rastro) */
function taps(src,dst,offs,w,h){var g=dst.getContext("2d");g.clearRect(0,0,w,h);g.globalCompositeOperation="source-over";
 for(var i=0;i<offs.length;i++){g.globalAlpha=1/(i+1);g.drawImage(src,offs[i][0],offs[i][1])}g.globalAlpha=1;return dst}
function discOffs(r){if(r<.3)return[[0,0]];var o=[[0,0]],n=r<1?4:8;for(var i=0;i<n;i++)o.push([Math.cos(i*6.2832/n)*r*.8,Math.sin(i*6.2832/n)*r*.8]);if(r>=1.6)for(i=0;i<n;i++)o.push([Math.cos((i+.5)*6.2832/n)*r*.4,Math.sin((i+.5)*6.2832/n)*r*.4]);return o}
function lineOffs(dx,dy,n){var o=[];for(var i=0;i<n;i++){var u=n>1?i/(n-1)-.5:0;o.push([dx*u,dy*u])}return o}

function render(cv,o){
 var p=C._norm(o),W=cv.width,H=cv.height,sn=p.sensor,F=p.focal,k=W/sn.w,vis=p.qualidade==="visor",m=C.metricas(o);
 var comp=canvas(W,H,"comp"),cx=comp._x,al=p.pub.alvo;
 var tx0=Math.tan(p.mira.x*25*D2R),ty0=Math.tan(p.mira.y*18*D2R);
 var camadas=(p.def.camadas||[]).slice().sort(function(a,b){return b.z-a.z});
 var ap0=C._alvoPos(p,p.tempo-p.t/2),ap1=C._alvoPos(p,p.tempo+p.t/2),dTotal=(ap1.x/ap1.z-ap0.x/ap0.z)*F*k;
 var feq=F*sn.crop,lente=sn.diag*0.00018*Math.pow(4/p.f,2)*(2-p.nitidez),dif=fis.difracao(p.f);
 var t00=performance.now();
 camadas.forEach(function(L){
  var z=L.z,S=F*k/z;
  var rMm=Math.sqrt(Math.pow(fis.cdc(F,p.f,p.foco,L.zFoco||z),2)+lente*lente+dif*dif),r=rMm*k/2;
  var smearL=0,mov=!!L.movel,K=1;
  if(!mov&&p.pan>0&&dTotal)smearL=Math.abs(dTotal)*p.pan;
  if(mov){var rel=Math.abs(dTotal)*(1-p.pan);K=cl(Math.ceil(rel/(vis?6:3)),1,vis?4:12);if(L.anim)K=Math.max(K,vis?2:6)}
  var dtExp=p.t;
  var s=1;if(r>=1.2){s=Math.pow(2,Math.floor(Math.log(r/1.2)/Math.LN2));s=Math.min(s,16)}
  var mg=Math.ceil(r*2.2+smearL/2+2),rw=Math.ceil((W+2*mg)/s),rh=Math.ceil((H+2*mg)/s);
  var x0=z*(tx0-(W/2+mg)/(F*k)),x1=z*(tx0+(W/2+mg)/(F*k)),y1=z*(ty0+(H/2+mg)/(F*k)),y0=z*(ty0-(H/2+mg)/(F*k));
  if(L.y&&(L.y[1]<y0||L.y[0]>y1))return;
  var raw=canvas(rw,rh,"raw"),acc=K>1?canvas(rw,rh,"acc"):null,lights=[];
  for(var q=0;q<K;q++){
   var tq=p.tempo+(K>1?(q/(K-1)-.5)*p.t:0),shiftPx=mov&&K>1?-p.pan*(q/(K-1)-.5)*dTotal:0;
   var g=raw._x;g.setTransform(1,0,0,1,0,0);g.clearRect(0,0,rw,rh);g.save();
   g.setTransform(S/s,0,0,-S/s,(W/2-F*tx0*k+mg+shiftPx)/s,(H/2+F*ty0*k+mg)/s);
   var v={x0:x0,x1:x1,y0:y0,y1:y1,S:S/s,mpx:1/(S/s),z:z,tempo:tq,dt:dtExp,variante:p.variante,W:W,H:H,qual:p.qualidade,vis:vis,rng:rng,util:C.util,
    luz:function(x,y,rm,cor,inten){lights.push({x:x,y:y,r:rm,c:hex(cor||"#ffffff"),i:(inten==null?10:inten)/K})},
    texto:function(t,x,y,tam,cor,fonte){g.save();g.scale(1,-1);g.font=tam+"px "+(fonte||"sans-serif");g.fillStyle=cor;g.textAlign="center";g.textBaseline="middle";g.fillText(t,x,-y);g.restore()}};
   L.desenhar(g,v);g.restore();
   if(K>1){var a2=acc._x;a2.globalCompositeOperation="lighter";a2.globalAlpha=1/K;a2.drawImage(raw,0,0);a2.globalAlpha=1;a2.globalCompositeOperation="source-over"}
   }
  var src=K>1?acc:raw;
  if(smearL>.8){var t1=canvas(rw,rh,"t1"),n=Math.min(vis?10:24,Math.ceil(smearL/s/2)+1);taps(src,t1,lineOffs(smearL/s,0,n),rw,rh);src=t1}
  if(r>.3){var t2=canvas(rw,rh,"t2");taps(src,t2,discOffs(r/s),rw,rh);src=t2}
  cx.imageSmoothingEnabled=true;cx.drawImage(src,-mg,-mg,rw*s,rh*s);
  /* luzes: discos de bokeh (energia conservada, brilho limitado ao 8 bits) */
  var base=[W/2-F*tx0*k,H/2+F*ty0*k];
  cx.globalCompositeOperation="lighter";
  lights.forEach(function(l){var px=base[0]+l.x*S,py=base[1]-l.y*S,r0=Math.max(.6,l.r*S),rho=Math.sqrt(r0*r0+r*r);
   if(px<-rho||px>W+rho||py<-rho||py>H+rho)return;
   var b=cl(l.i*Math.pow(r0/rho,2)*(r>r0?1.6:1)+.15,0,1),c=l.c;
   cx.fillStyle="rgba("+c[0]+","+c[1]+","+c[2]+","+b.toFixed(3)+")";cx.beginPath();
   var nl=p.lamelas;if(nl>=3){for(var j=0;j<nl;j++){var an=j*6.2832/nl+.4;cx.lineTo(px+Math.cos(an)*rho,py+Math.sin(an)*rho)}}else cx.arc(px,py,rho,0,6.2832);
   cx.fill()});
  cx.globalCompositeOperation="source-over"});
 /* tremor: rastro do quadro todo */
 var trem=m.borraTremorPx*W/1000;
 if(trem>.6){var rr=rng(p.semente*31+7),ang=rr()*6.2832,t3=canvas(W,H,"t3");taps(comp,t3,lineOffs(Math.cos(ang)*trem,Math.sin(ang)*trem,Math.min(vis?6:20,Math.ceil(trem)+1)),W,H);comp=t3}
 var tp=performance.now();post(cv,comp,p,m,W,H,vis);m._ms={camadas:tp-t00,post:performance.now()-tp};return m}

function post(cv,comp,p,m,W,H,vis){
 var im=comp.getContext("2d").getImageData(0,0,W,H),d=im.data,sn=p.sensor,film=sn.tipo==="filme",gain=Math.pow(2,m.expo),r=rng(p.semente*977+13);
 var sg=C._sigmaMedio(p)*(film?1.25:1),floor=Math.pow(2,-sn.dr+1),x0=film?.5:.8;
 var TN=new Uint8Array(4097),SD=new Float32Array(1025),j;
 for(j=0;j<=4096;j++)TN[j]=ENC[(tone(j/512,x0,floor)*4096)|0];
 for(j=0;j<=1024;j++){var lm=j/512;SD[j]=Math.sqrt(sg*sg/0.18*lm+sg*sg*.02+floor*floor*.05)}
 var cx=W/2,cy=H/2,rmax=cx*cx+cy*cy,vg=p.vinheta*cl((5.6-p.f)/4.2,0,1)+.12*(1-cl(sn.w/(sn.w*.7),0,1))*0+.1;
 var clipA=0,clipB=0,N=W*H,bw=!p.filme.cor&&film,gs=film?Math.max(1,Math.round(p.filme.grao*(p.iso/400)*1.2)):1;
 var nr=new Float32Array(Math.ceil(W/gs)+1),nc1=new Float32Array(W/2+2),nc2=new Float32Array(W/2+2),y,x,i;
 var gn=function(){return(r()+r()-1)*3.4};
 for(y=0;y<H;y++){
  if(y%gs===0)for(x=0;x<nr.length;x++)nr[x]=gn();
  if((y&1)===0)for(x=0;x<nc1.length;x++){nc1[x]=gn()*.3;nc2[x]=gn()*.3}
  var dy=y-cy,dy2=dy*dy;
  for(x=0;x<W;x++){i=(y*W+x)*4;var dx=x-cx,vv=gain*(1-vg*(dx*dx+dy2)/rmax);
   var R=SRGB[d[i]]*vv,Gc=SRGB[d[i+1]]*vv,B=SRGB[d[i+2]]*vv;
   if(bw)R=Gc=B=.2126*R+.7152*Gc+.0722*B;
   var lum=.2126*R+.7152*Gc+.0722*B,li=lum*512,sd=SD[li>1024?1024:li|0],n0=nr[(x/gs)|0]*sd;
   if(film){var env=Math.sqrt(lum>1?0:lum*(1.2-lum))*.6+.15;n0=nr[(x/gs)|0]*sg*.9*env*1.25;R+=n0;Gc+=n0;B+=n0}
   else{R+=n0+nc1[x>>1]*sd;Gc+=n0;B+=n0+nc2[x>>1]*sd}
   var a1=(R*512)|0,a2=(Gc*512)|0,a3=(B*512)|0;
   d[i]=TN[a1<0?0:a1>4096?4096:a1];d[i+1]=TN[a2<0?0:a2>4096?4096:a2];d[i+2]=TN[a3<0?0:a3>4096?4096:a3];d[i+3]=255;
   var Lm=d[i+1];if(Lm>=250)clipA++;else if(Lm<=4)clipB++}}
 cv.getContext("2d").putImageData(im,0,0);
 m.clipAlto=clipA/N;m.clipBaixo=clipB/N}
function tone(x,x0,floor){if(x<=floor*.5)return 0;if(x<x0)return x<floor?x*x/floor*.5:x;var t=(x-x0)/(1-x0);return x0+(1-x0)*(t/(1+t))}
C.render=function(cv,o){return render(cv,o)};
})();
;(function(){
"use strict";
/* ===== Cena: paisagem (lago, montanhas, rochas e flores em primeiro plano). Desenhada por código. ===== */
var C=(typeof window!=="undefined"?window:globalThis).CENAS,U=C.util,mix=U.mix,fbm=U.fbm,rng=U.rng;
var HOR=-0.05; // horizonte (tangente)
var PAL={
 dia:{top:"#2f78c2",hor:"#cfe8f4",sol:[0.2,0.3],solc:"#fffbe8",nuv:"#ffffff",nuvS:"#c9dcec",m1:"#a3b8d0",m1s:"#7f97b5",neve:"#f6f9fc",m2:"#6c86a6",m2s:"#4d6685",col:"#2f5d46",col2:"#234a38",
  lago0:"#7db4d4",lago1:"#2b6c8c",junco:"#6f8338",junco2:"#9aab52",pedra:"#7a6e62",pedra2:"#5d5248",pedraL:"#a29484",capim:"#4d7a2b",capim2:"#7aa83c",flor:"#f4c430",flor2:"#ffffff",ceu2:"#fff4d0",neb:"rgba(220,235,245,"},
 pordosol:{top:"#222f6b",hor:"#f7a64c",sol:[0.12,-0.01],solc:"#fff2c0",nuv:"#ff9a6b",nuvS:"#8a4a7a",m1:"#a67a9a",m1s:"#7d5b86",neve:"#f6c3ad",m2:"#5d4a7c",m2s:"#3d3260",col:"#222c4a",col2:"#161d36",
  lago0:"#f2a05e",lago1:"#3a3a78",junco:"#2c3a2a",junco2:"#55603a",pedra:"#4d4040",pedra2:"#352c30",pedraL:"#8a6a5e",capim:"#34411f",capim2:"#6d7a30",flor:"#ffb23c",flor2:"#ffd9a0",ceu2:"#ffd08a",neb:"rgba(255,170,120,"}};
var cache={};
function A(z,t){return z*t}
function ridgeFn(seed,base,amp,freq,pk){return function(xt){var n=fbm(xt*freq,seed,5),r=Math.pow(n,1.6)*amp+base;var p=Math.abs(Math.sin(xt*freq*3.1+seed))*pk;return r+p*n}}
var RF={m1:ridgeFn(11,0.03,0.2,5,0.03),m2:ridgeFn(5,0.012,0.09,9,0.012),col:ridgeFn(3,0.004,0.035,22,0.003)};
function wnd(v,z){return{a:v.x0/z,b:v.x1/z}}
function ridgePath(g,v,z,fn,y0){var st=Math.max(v.mpx*1.5,z*0.0004),xs=Math.floor(v.x0/st)*st;g.beginPath();g.moveTo(xs,y0);
 for(var x=xs;x<=v.x1+st;x+=st)g.lineTo(x,z*(HOR+fn(x/z)));g.lineTo(v.x1+st,y0);g.closePath()}
function layerCeu(P){return{id:"ceu",z:1e5,desenhar:function(g,v){var z=v.z,yh=z*HOR,yt=Math.max(v.y1,yh+z*.9);
 var gr=g.createLinearGradient(0,yh,0,yh+z*0.75);gr.addColorStop(0,P.hor);gr.addColorStop(1,P.top);g.fillStyle=gr;g.fillRect(v.x0,v.y0,v.x1-v.x0,Math.max(v.y1,yt)-v.y0);
 var sx=z*P.sol[0],sy=z*(HOR+P.sol[1]+(P.sol[1]<0.1?0.08:0)),R=z*0.55;var rg=g.createRadialGradient(sx,sy,0,sx,sy,R);rg.addColorStop(0,P.solc);rg.addColorStop(0.03,P.ceu2);rg.addColorStop(1,"rgba(255,230,180,0)");g.globalAlpha=.8;g.fillStyle=rg;g.fillRect(v.x0,v.y0,v.x1-v.x0,v.y1-v.y0);g.globalAlpha=1;
 g.fillStyle=P.solc;g.beginPath();g.arc(sx,sy,z*0.012,0,6.3);g.fill();
 var r=rng(77);for(var i=0;i<46;i++){var cx=(r()*2-1)*z*1.8,cy=z*(HOR+0.10+r()*0.5),w=z*(0.05+r()*0.16),h=w*(0.14+r()*0.12);
  if(cx+w<v.x0||cx-w>v.x1||cy+h<v.y0||cy-h>v.y1)continue;
  for(var j=0;j<9;j++){var ox=(r()-.5)*w*1.4,oy=(r()-.2)*h*.9,rr=h*(0.5+r()*0.6);g.fillStyle=j%3?P.nuv:P.nuvS;g.globalAlpha=.55;g.beginPath();g.ellipse(cx+ox,cy+oy,rr*2,rr,0,0,6.3);g.fill()}
  g.globalAlpha=1}}}}
function layerMont(P,id,z,fn,cor,sombra,neve){return{id:id,z:z,desenhar:function(g,v){var yb=z*(HOR-0.01);ridgePath(g,v,z,fn,yb);
 var gr=g.createLinearGradient(0,z*(HOR+0.2),0,yb);gr.addColorStop(0,cor);gr.addColorStop(1,mix(cor,P.hor,.55));g.fillStyle=gr;g.fill();
 g.save();g.clip();var r=rng(z|0),st=Math.max(v.mpx*3,z*0.004);
 g.fillStyle=sombra;g.globalAlpha=.4;
 for(var x=Math.floor(v.x0/st)*st;x<v.x1;x+=st*3){var h=fn(x/z)*z;if(r()<.6){g.beginPath();g.moveTo(x,z*HOR+h);g.lineTo(x+st*(1+r()*3),z*HOR+h*(.2+r()*.3));g.lineTo(x-st,z*HOR);g.closePath();g.fill()}}
 g.globalAlpha=1;
 if(neve){g.fillStyle=P.neve;for(var x2=Math.floor(v.x0/st)*st;x2<v.x1;x2+=st){var xt=x2/z,hh=fn(xt);if(hh>0.075){var yb2=z*(HOR+hh*0.6+0.012*fbm(xt*140,4,3)),yt2=z*(HOR+hh);g.fillRect(x2,yb2,st*1.05,yt2-yb2)}}}
 g.restore()}}}
function layerColinas(P){return{id:"colinas",z:1600,desenhar:function(g,v){var z=1600,yb=z*(HOR-0.012);ridgePath(g,v,z,RF.col,yb);var gr=g.createLinearGradient(0,z*(HOR+0.04),0,yb);gr.addColorStop(0,P.col);gr.addColorStop(1,mix(P.col,P.hor,.45));g.fillStyle=gr;g.fill();
 var r=rng(31),st=Math.max(v.mpx*1.2,z*.0016);g.fillStyle=P.col2;g.beginPath();
 for(var x=Math.floor(v.x0/st)*st;x<v.x1;x+=st){var b=z*(HOR+RF.col(x/z)),h=z*(0.004+r()*.0055);g.moveTo(x-st*.6,b-z*.002);g.lineTo(x,b+h);g.lineTo(x+st*.6,b-z*.002)}
 g.fill();
 g.fillStyle=P.neb+".18)";g.fillRect(v.x0,z*(HOR-0.02),v.x1-v.x0,z*0.03)}}}
function layerLago(P){return{id:"lago",z:400,y:null,desenhar:function(g,v){var z=400,yh=z*HOR,yb=z*(HOR-0.14);
 var gr=g.createLinearGradient(0,yh,0,yb);gr.addColorStop(0,P.lago0);gr.addColorStop(1,P.lago1);g.fillStyle=gr;g.fillRect(v.x0,yb,v.x1-v.x0,yh-yb+z*0.0005);
 var P2=C._palMount||0;
 g.save();g.beginPath();g.rect(v.x0,yb,v.x1-v.x0,yh-yb);g.clip();
 [[RF.m2,P.m2,5000],[RF.m1,P.m1,12000]].forEach(function(m){var st=Math.max(v.mpx*2,z*.0007);g.fillStyle=m[1];g.globalAlpha=.55;g.beginPath();g.moveTo(v.x0,yh);
  for(var x=Math.floor(v.x0/st)*st;x<=v.x1+st;x+=st){var rip=Math.sin(x/z*900+3)*z*.0006;g.lineTo(x,yh-z*m[0](x/z)*0.9+rip)}g.lineTo(v.x1+st,yh);g.closePath();g.fill()});
 g.globalAlpha=1;
 var r=rng(55);for(var i=0;i<(v.vis?160:420);i++){var f=Math.pow(r(),1.7),y=yh-f*(yh-yb),w=z*(0.004+f*0.06)*(0.4+r()),x=v.x0+r()*(v.x1-v.x0);
  g.fillStyle=r()<.5?"rgba(255,255,255,.35)":"rgba(10,40,70,.28)";g.fillRect(x,y,w,z*(0.0003+f*0.0016))}
 g.restore()}}}
function layerJuncos(P){return{id:"juncos",z:45,desenhar:function(g,v){var z=45,base=z*-0.17;g.fillStyle=mix(P.junco,P.lago1,.3);g.fillRect(v.x0,base-z*.05,v.x1-v.x0,z*.05+0.1);
 var r=rng(12),st=Math.max(v.mpx*1.1,.05);g.lineWidth=Math.max(v.mpx*.9,.012);g.lineCap="round";
 [P.junco,P.junco2].forEach(function(c,ci){g.strokeStyle=c;g.beginPath();for(var x=Math.floor(v.x0/st)*st;x<v.x1;x+=st*(1.4+ci*.8)){var cl=fbm(x*.08,3,2),h=(.3+cl*1.6)*(.5+r()),bx=x+r()*st;g.moveTo(bx,base);g.quadraticCurveTo(bx+(r()-.5)*.3,base+h*.6,bx+(r()-.5)*.5,base+h)}g.stroke()})}}}
function layerAlvo(P){return{id:"alvo",z:3,desenhar:function(g,v){var z=3,r=rng(8),lw=Math.max(v.mpx,.003);
 // plataforma de rocha
 var top=function(x){return -0.6+.16*fbm(x*1.4,6,4)-.05*x};
 g.beginPath();g.moveTo(v.x0,v.y0-1);for(var x=v.x0;x<=v.x1;x+=Math.max(v.mpx*2,.01))g.lineTo(x,top(x));g.lineTo(v.x1,v.y0-1);g.closePath();
 var gr=g.createLinearGradient(0,-0.4,0,-1.6);gr.addColorStop(0,P.pedra);gr.addColorStop(1,P.pedra2);g.fillStyle=gr;g.fill();
 g.save();g.clip();g.lineWidth=lw;
 for(var i=0;i<(v.vis?90:260);i++){var y=-0.55-r()*1.3,x1=v.x0+r()*(v.x1-v.x0),l=.1+r()*.6;g.strokeStyle=r()<.5?"rgba(0,0,0,.22)":"rgba(255,240,220,.16)";g.beginPath();g.moveTo(x1,y);g.lineTo(x1+l,y+(r()-.5)*.05);g.stroke()}
 for(i=0;i<(v.vis?200:700);i++){g.fillStyle=r()<.5?P.pedra2:P.pedraL;g.globalAlpha=.5;g.fillRect(v.x0+r()*(v.x1-v.x0),-0.6-r()*1.4,.012+r()*.02,.008+r()*.012)}g.globalAlpha=1;g.restore();
 // marco de pedras
 var cx=0.1,by=top(cx)-0.02,es=[[0,0,.3,.11],[.02,.13,.24,.1],[-.01,.25,.18,.085],[.01,.35,.12,.07],[0,.43,.07,.05]];
 es.forEach(function(e,k){var ex=cx+e[0],ey=by+e[1]+.04;var g2=g.createLinearGradient(ex-e[2]/2,ey,ex+e[2]/2,ey);g2.addColorStop(0,P.pedraL);g2.addColorStop(1,P.pedra2);g.fillStyle=g2;g.beginPath();g.ellipse(ex,ey,e[2]/2,e[3]/2+.03,0,0,6.3);g.fill();
  g.strokeStyle="rgba(0,0,0,.35)";g.lineWidth=lw*1.5;g.stroke();for(var j=0;j<14;j++){g.fillStyle="rgba(0,0,0,.25)";g.fillRect(ex+(r()-.5)*e[2]*.8,ey+(r()-.5)*e[3],.006,.004)}});
 // poste e placa
 var px=.55,pb=top(px)-.02;g.fillStyle="#6b4a2c";g.fillRect(px-.025,pb,.05,.8);g.fillStyle="#8a6a40";g.fillRect(px-.025,pb,.012,.8);
 g.strokeStyle="rgba(0,0,0,.35)";g.lineWidth=lw;for(i=0;i<9;i++){g.beginPath();g.moveTo(px-.02+r()*.04,pb+r()*.8);g.lineTo(px-.02+r()*.04,pb+r()*.8);g.stroke()}
 g.fillStyle="#d8c08a";g.fillRect(px-.2,pb+.5,.4,.22);g.strokeStyle="#4a3520";g.lineWidth=lw*2;g.strokeRect(px-.2,pb+.5,.4,.22);
 v.texto("TRILHA DO LAGO",px,pb+.65,.045,"#3a2812","serif");v.texto("2,4 km  \u2192",px,pb+.57,.04,"#7a1d12","sans-serif");
 // flores e capim junto da base
 for(i=0;i<(v.vis?40:90);i++){var fx=v.x0+r()*(v.x1-v.x0),fy=top(fx)-.01,h=.05+r()*.16;g.strokeStyle=P.capim;g.lineWidth=lw*2;g.beginPath();g.moveTo(fx,fy);g.lineTo(fx+(r()-.5)*.05,fy+h);g.stroke();
  if(r()<.5){g.fillStyle=r()<.7?P.flor:P.flor2;g.beginPath();g.arc(fx+(r()-.5)*.05,fy+h,.014+r()*.01,0,6.3);g.fill();g.fillStyle="#7a4a10";g.beginPath();g.arc(fx,fy+h,.005,0,6.3);g.fill()}}}}}
function layerCapim(P){return{id:"capim",z:1.8,desenhar:function(g,v){var z=1.8,r=rng(3),st=Math.max(v.mpx*1.5,.012),lw=Math.max(v.mpx*1.6,.01);g.lineCap="round";
 [P.capim,P.capim2].forEach(function(c,ci){g.strokeStyle=c;g.lineWidth=lw*(1+ci*.4);g.beginPath();
  for(var x=Math.floor(v.x0/st)*st;x<v.x1;x+=st*(ci?2:1.2)){var edge=Math.abs(x)>0.35?1:0.15,h=(.08+r()*.5)*edge*(1+ci*.4);if(h<.05&&r()<.7)continue;var by=-.9-.3*r();g.moveTo(x,by);g.quadraticCurveTo(x+(r()-.5)*.12,by+h*.6,x+(r()-.35)*.2,by+h)}
  g.stroke()});
 for(var i=0;i<14;i++){var fx=(r()<.5?-1:1)*(.45+r()*.5),fy=-.3-r()*.5;g.strokeStyle=P.capim;g.lineWidth=lw;g.beginPath();g.moveTo(fx,-1.2);g.lineTo(fx,fy);g.stroke();
  for(var j=0;j<8;j++){g.fillStyle=P.flor;g.beginPath();g.ellipse(fx+Math.cos(j*.785)*.035,fy+Math.sin(j*.785)*.035,.028,.014,j*.785,0,6.3);g.fill()}g.fillStyle="#8a4b10";g.beginPath();g.arc(fx,fy,.016,0,6.3);g.fill()}}}}
function camadas(v){var P=PAL[v];return[layerCeu(P),layerMont(P,"m1",12000,RF.m1,P.m1,P.m1s,true),layerMont(P,"m2",5000,RF.m2,P.m2,P.m2s,false),layerColinas(P),layerLago(P),layerJuncos(P),layerAlvo(P),layerCapim(P)]}
function def(vari){var d={id:"paisagem",nome:"Paisagem",desc:"Lago e montanhas com rochas, uma trilha e flores bem perto.",dica:"Para tudo nítido, feche o diafragma e foque no hiperfocal; para destacar as flores, abra o diafragma.",
 ev:15,variantes:[{id:"dia",nome:"Dia",ev:15},{id:"pordosol",nome:"Pôr do sol",ev:11}],duracao:8,alvo:{nome:"Marco de pedras",dist:3,altura:.9,largura:.9},fundo:{dist:5000},velocidadeAlvo:0,
 alvoPos:function(){return{x:.1,y:-.2,z:3}}};
 d.camadas=[];["dia","pordosol"].forEach(function(id){});return d}
var D=def();var byV={dia:camadas("dia"),pordosol:camadas("pordosol")};
var all=byV.dia.map(function(L,i){return{id:L.id,z:L.z,y:L.y,desenhar:function(g,v){return(byV[v.variante]||byV.dia)[i].desenhar(g,v)}}});
D.camadas=all;C.registrar(D);
})();
;(function(){
"use strict";
/* ===== Cena: urbana (rua com fachadas em perspectiva, letreiros, postes, pedestres e carro) ===== */
var C=(typeof window!=="undefined"?window:globalThis).CENAS,U=C.util,mix=U.mix,rng=U.rng,fbm=U.fbm;
var CAM=1.6,TONS=["#c9a27a","#b5655a","#d8c9a8","#7f9aa8","#c98f4a","#a9b58a","#9a8aa8","#d9b8a0"];
function P(z,X,Y,Z){return[z*X/Z,z*(Y-CAM)/Z]}
function quad(g,z,a,b,c,d){var p=[P(z,a[0],a[1],a[2]),P(z,b[0],b[1],b[2]),P(z,c[0],c[1],c[2]),P(z,d[0],d[1],d[2])];g.beginPath();g.moveTo(p[0][0],p[0][1]);for(var i=1;i<4;i++)g.lineTo(p[i][0],p[i][1]);g.closePath()}
function facade(side,Z0,Z1,idx){var zl=Math.sqrt(Z0*Z1),X=side*8.2,r=rng(idx*131+(side>0?7:3)),H=9+r()*10,cor=TONS[(r()*TONS.length)|0],nf=Math.floor(H/3);
 var sg=["PADARIA","LIVROS","CAFÉ","FLORES","HOTEL","BAR","DISCOS","RELÓGIOS"],nome=sg[(idx*3+(side>0?1:0))%sg.length],aw=["#b3322a","#2c6a8f","#d09a2a","#3a7a4a"][(r()*4)|0];
 return{id:"fac"+side+"_"+idx,z:zl,desenhar:function(g,v){
  quad(g,zl,[X,0,Z0],[X,H,Z0],[X,H,Z1],[X,0,Z1]);var gr=g.createLinearGradient(0,P(zl,X,H,Z0)[1],0,P(zl,X,0,Z0)[1]);gr.addColorStop(0,mix(cor,"#ffffff",.15));gr.addColorStop(1,mix(cor,"#3a2a20",.25));g.fillStyle=gr;g.fill();
  g.strokeStyle="rgba(40,25,15,.45)";g.lineWidth=Math.max(v.mpx,.01);g.stroke();
  // reboco: manchas e linhas de tijolo/junta
  for(var i=0;i<nf*2;i++){var Y=2.7+i*1.5;quad(g,zl,[X,Y,Z0],[X,Y+.04,Z0],[X,Y+.04,Z1],[X,Y,Z1]);g.fillStyle="rgba(0,0,0,.10)";g.fill()}
  for(var f=1;f<nf;f++)for(var Z=Z0+1.1;Z<Z1-1.4;Z+=2.8){var Y0=f*3+.5;
   quad(g,zl,[X,Y0,Z],[X,Y0+1.7,Z],[X,Y0+1.7,Z+1.3],[X,Y0,Z+1.3]);var wg=g.createLinearGradient(0,P(zl,X,Y0+1.7,Z)[1],0,P(zl,X,Y0,Z)[1]);wg.addColorStop(0,"#bcd8e8");wg.addColorStop(.5,"#6d8fa6");wg.addColorStop(1,r()<.3?"#f0cf8a":"#2f4658");g.fillStyle=wg;g.fill();g.strokeStyle="#f2ead8";g.lineWidth=Math.max(v.mpx*1.5,.014);g.stroke();
   quad(g,zl,[X,Y0,Z+.65],[X,Y0+1.7,Z+.65],[X,Y0+1.7,Z+.68],[X,Y0,Z+.68]);g.fillStyle="#f2ead8";g.fill();
   quad(g,zl,[X,Y0-.08,Z-.1],[X,Y0,Z-.1],[X,Y0,Z+1.4],[X,Y0-.08,Z+1.4]);g.fillStyle="#9a8a78";g.fill()}
  // loja do térreo
  quad(g,zl,[X,.2,Z0+.8],[X,2.6,Z0+.8],[X,2.6,Z1-.8],[X,.2,Z1-.8]);g.fillStyle="#26323a";g.fill();
  quad(g,zl,[X,.3,Z0+1],[X,2.2,Z0+1],[X,2.2,Z0+(Z1-Z0)*.55],[X,.3,Z0+(Z1-Z0)*.55]);g.fillStyle="rgba(255,214,140,.55)";g.fill();
  for(var s=0;s<8;s++){var za=Z0+.8+(Z1-Z0-1.6)*s/8,zb=Z0+.8+(Z1-Z0-1.6)*(s+1)/8;quad(g,zl,[X-side*.5,2.6,za],[X-side*.9,2.2,za],[X-side*.9,2.2,zb],[X-side*.5,2.6,zb]);g.fillStyle=s%2?"#f4efe4":aw;g.fill()}
  // letreiro horizontal sobre o toldo (afinado em perspectiva)
  var pa=P(zl,X,3.6,Z0+1),pb=P(zl,X,2.7,Z1-1);g.fillStyle="#1b1b1b";g.fillRect(Math.min(pa[0],pb[0]),pb[1],Math.abs(pb[0]-pa[0]),pa[1]-pb[1]);
  g.save();g.translate((pa[0]+pb[0])/2,(pa[1]+pb[1])/2);g.scale(Math.abs(pb[0]-pa[0])/(.62*nome.length*.9),1);g.scale(1,-1);g.font="bold "+(Math.abs(pa[1]-pb[1])*.62)+"px sans-serif";g.fillStyle="#f6d778";g.textAlign="center";g.textBaseline="middle";g.fillText(nome,0,0);g.restore()}}}
function chao(Z0,Z1){var zl=Math.sqrt(Z0*Z1);return{id:"chao"+Z0,z:zl,desenhar:function(g,v){
 quad(g,zl,[-30,0,Z0],[30,0,Z0],[30,0,Z1],[-30,0,Z1]);g.fillStyle="#b8ad9b";g.fill();
 quad(g,zl,[-6,0,Z0],[6,0,Z0],[6,0,Z1],[-6,0,Z1]);var gr=g.createLinearGradient(0,P(zl,0,0,Z0)[1],0,P(zl,0,0,Z1)[1]);gr.addColorStop(0,"#4a4a50");gr.addColorStop(1,"#6a6a70");g.fillStyle=gr;g.fill();
 var r=rng(Z0|0);for(var i=0;i<(v.vis?60:160);i++){var X=(r()*2-1)*6,Z=Z0+r()*(Z1-Z0),a=P(zl,X,0,Z),b=P(zl,X+.15,0,Z+.1);g.fillStyle=r()<.5?"rgba(255,255,255,.07)":"rgba(0,0,0,.12)";g.fillRect(a[0],a[1],Math.max(b[0]-a[0],v.mpx),Math.max(a[1]-b[1],v.mpx))}
 for(var Zd=Math.ceil(Z0/6)*6;Zd<Z1;Zd+=6){quad(g,zl,[-.08,0,Zd],[.08,0,Zd],[.08,0,Zd+3],[-.08,0,Zd+3]);g.fillStyle="#e8d27a";g.fill()}
 if(Z0<=10&&Z1>=10)for(var k=-5;k<=5;k++){quad(g,zl,[k*1.1-.4,0,10],[k*1.1+.4,0,10],[k*1.1+.4,0,12.5],[k*1.1-.4,0,12.5]);g.fillStyle="#f2f0e8";g.fill()}
 [-6,6].forEach(function(X){quad(g,zl,[X,0,Z0],[X+Math.sign(X)*.2,0,Z0],[X+Math.sign(X)*.2,0,Z1],[X,0,Z1]);g.fillStyle="#d8d0c0";g.fill();for(var Z=Math.ceil(Z0/2)*2;Z<Z1;Z+=2){quad(g,zl,[X+Math.sign(X)*.2,0,Z],[X+Math.sign(X)*2,0,Z],[X+Math.sign(X)*2,0,Z+.03],[X+Math.sign(X)*.2,0,Z+.03]);g.fillStyle="rgba(60,50,40,.35)";g.fill()}})}}}
function poste(Z,side){return{id:"poste"+Z+side,z:Z,desenhar:function(g,v){var x=side*6.4,lw=Math.max(.12,v.mpx);g.fillStyle="#2f3a40";g.fillRect(x-lw/2,-CAM,lw,CAM+6);g.fillRect(x-lw*.7,-CAM,lw*1.4,.5);g.beginPath();g.moveTo(x,4.6);g.quadraticCurveTo(x-side*.9,5.9,x-side*1.4,5.9);g.lineWidth=lw*.7;g.strokeStyle="#2f3a40";g.stroke();g.fillStyle="#fff6d0";g.beginPath();g.ellipse(x-side*1.5,5.85,.35,.12,0,0,6.3);g.fill()}}}
function pessoa(id,Z,X,cor,calca,pele,alvo){return{id:id,z:Z,desenhar:function(g,v){var u=1,lw=Math.max(v.mpx,.008);
 g.fillStyle=calca;g.fillRect(X-.17,-CAM,.14,.9);g.fillRect(X+.03,-CAM,.14,.9);g.fillStyle="#222";g.fillRect(X-.19,-CAM,.17,.07);g.fillRect(X+.03,-CAM,.17,.07);
 var gr=g.createLinearGradient(X-.25,0,X+.25,0);gr.addColorStop(0,mix(cor,"#000",.3));gr.addColorStop(.4,cor);gr.addColorStop(1,mix(cor,"#000",.25));g.fillStyle=gr;g.beginPath();g.moveTo(X-.25,-CAM+.85);g.lineTo(X+.25,-CAM+.85);g.lineTo(X+.22,-CAM+1.45);g.quadraticCurveTo(X,-CAM+1.58,X-.22,-CAM+1.45);g.closePath();g.fill();
 g.strokeStyle="rgba(0,0,0,.25)";g.lineWidth=lw;for(var i=0;i<6;i++){g.beginPath();g.moveTo(X-.2+i*.08,-CAM+.9);g.lineTo(X-.2+i*.08,-CAM+1.4);g.stroke()}
 g.fillStyle=pele;g.beginPath();g.arc(X,-CAM+1.65,.11,0,6.3);g.fill();g.fillStyle="#3a2418";g.beginPath();g.arc(X,-CAM+1.69,.115,3.3,6.1);g.fill();
 g.fillStyle=cor;g.fillRect(X-.33,-CAM+.9,.09,.55);g.fillRect(X+.24,-CAM+.9,.09,.55)}}}
function carro(Z){return{id:"carro",z:Z,desenhar:function(g,v){var X=-2.3,y0=-CAM,lw=Math.max(v.mpx,.008);
 g.fillStyle="#1e1e22";g.fillRect(X-.9,y0,.25,.35);g.fillRect(X+.65,y0,.25,.35);
 var gr=g.createLinearGradient(0,y0,0,y0+1.4);gr.addColorStop(0,"#9c1f24");gr.addColorStop(1,"#c63a32");g.fillStyle=gr;g.beginPath();g.moveTo(X-.95,y0+.3);g.lineTo(X-.95,y0+.85);g.lineTo(X-.7,y0+1.0);g.lineTo(X-.6,y0+1.4);g.lineTo(X+.6,y0+1.4);g.lineTo(X+.7,y0+1.0);g.lineTo(X+.95,y0+.85);g.lineTo(X+.95,y0+.3);g.closePath();g.fill();
 g.fillStyle="#1d2a34";g.beginPath();g.moveTo(X-.52,y0+1.0);g.lineTo(X-.46,y0+1.33);g.lineTo(X+.46,y0+1.33);g.lineTo(X+.52,y0+1.0);g.closePath();g.fill();
 g.fillStyle="#ff3b2a";g.fillRect(X-.9,y0+.7,.3,.12);g.fillRect(X+.6,y0+.7,.3,.12);g.fillStyle="#eee";g.fillRect(X-.25,y0+.42,.5,.17);v.texto("RUA 1D23",X,y0+.505,.1,"#111","monospace");
 g.strokeStyle="rgba(0,0,0,.4)";g.lineWidth=lw;for(var i=0;i<8;i++){g.beginPath();g.moveTo(X-.9,y0+.32+i*.015);g.lineTo(X+.9,y0+.32+i*.015);g.stroke()}}}}
function placaBandeira(Z,side,txt,cor){return{id:"band"+txt,z:Z,desenhar:function(g,v){var x=side*6.2;g.fillStyle="#2a2a2a";g.fillRect(x-.04,2.6-CAM,.08,.5);g.fillStyle=cor;g.fillRect(x-1.0*side-(side>0?1.0:0)+(side>0?0:-1.0),3.0-CAM,2,.7);
 g.strokeStyle="#f3ead0";g.lineWidth=.04;g.strokeRect(x-1.0*side-(side>0?1.0:0)+(side>0?0:-1.0),3.0-CAM,2,.7);v.texto(txt,x-side*1.0,3.35-CAM,.4,"#f8f0d8","bold sans-serif")}}}
var cam=[];
[[8,14],[14,22],[22,34],[34,52],[52,80],[80,130]].forEach(function(z,i){cam.push(facade(-1,z[0],z[1],i),facade(1,z[0],z[1],i+10))});
[[3,7],[7,12],[12,20],[20,35],[35,70],[70,160]].forEach(function(z){cam.push(chao(z[0],z[1]))});
cam.push({id:"ceu",z:1e5,desenhar:function(g,v){var gr=g.createLinearGradient(0,0,0,v.z*.6);gr.addColorStop(0,"#e8e2d4");gr.addColorStop(1,"#6fa2cf");g.fillStyle=gr;g.fillRect(v.x0,v.y0,v.x1-v.x0,v.y1-v.y0);var r=rng(4);for(var i=0;i<16;i++){g.fillStyle="rgba(255,255,255,.55)";g.beginPath();g.ellipse((r()*2-1)*v.z*.7,v.z*(.15+r()*.4),v.z*(.05+r()*.06),v.z*.012,0,0,6.3);g.fill()}}});
cam.push({id:"skyline",z:300,desenhar:function(g,v){var r=rng(9);for(var x=Math.floor(v.x0/22)*22;x<v.x1;x+=22){var rr=rng((x/22+500)|0),h=20+rr()*60,w=18+rr()*10;g.fillStyle=mix("#9fb0bc","#d8dcdc",rr()*.5);g.fillRect(x,-CAM*0+(-CAM),w,h+CAM);g.fillStyle="rgba(255,255,255,.35)";for(var yy=2;yy<h;yy+=4)for(var xx=2;xx<w-2;xx+=4)if(rr()<.5)g.fillRect(x+xx,yy,1.6,2.2)}}});
cam.push(poste(15,-1),poste(15,1),poste(32,-1),poste(32,1),poste(60,-1),poste(60,1));
cam.push(placaBandeira(18,1,"HOTEL","#7a2230"),placaBandeira(26,-1,"CAFÉ","#2f5a42"),placaBandeira(40,1,"DISCOS","#2d3f7a"));
cam.push(carro(17),pessoa("p1",12,-1.4,"#3b6aa0","#2a2a33","#d9a07a"),pessoa("p2",13,-1.9,"#c96a2a","#4a3a2a","#8a5a3a"),pessoa("p3",9.5,1.1,"#c8312a","#2b2b30","#e0b48c"),pessoa("p4",21,1.8,"#6a8a4a","#333","#c88a60"));
C.registrar({id:"urbana",nome:"Urbana",desc:"Rua com fachadas, letreiros, postes, pedestres e um carro.",dica:"Grande-angular mostra as linhas convergindo; foque no pedestre e abra o diafragma para separar do fundo.",
 ev:13,duracao:8,alvo:{nome:"Pedestre de casaco vermelho",dist:9.5,altura:1.75,largura:.6},fundo:{dist:60},velocidadeAlvo:0,
 alvoPos:function(){return{x:1.1,y:-CAM+.9,z:9.5}},camadas:cam});
})();
;(function(){
"use strict";
/* ===== Cena: retrato (pessoa a 2,5 m, folhagem a 12 m e luzes ao fundo a 22 m) ===== */
var C=(typeof window!=="undefined"?window:globalThis).CENAS,U=C.util,mix=U.mix,rng=U.rng;
var ZP=2.5;
function fundo(){return{id:"fundo",z:22,desenhar:function(g,v){var gr=g.createLinearGradient(0,v.y0,0,v.y1);gr.addColorStop(0,"#3d5a2a");gr.addColorStop(.5,"#7a9a48");gr.addColorStop(1,"#cfe0a0");g.fillStyle=gr;g.fillRect(v.x0,v.y0,v.x1-v.x0,v.y1-v.y0);
 var r=rng(21);for(var i=0;i<60;i++){g.fillStyle=mix("#2f4a22","#a8c060",r());g.globalAlpha=.55;g.beginPath();g.ellipse(v.x0+r()*(v.x1-v.x0),v.y0+r()*(v.y1-v.y0),1+r()*3,.7+r()*2,r()*3,0,6.3);g.fill()}g.globalAlpha=1;
 g.fillStyle="#e8d4b0";g.fillRect(-9,-3,7,6);g.fillStyle="#8a4a2a";g.fillRect(-9.3,3,7.6,.5);
 for(i=0;i<70;i++)v.luz(v.x0+r()*(v.x1-v.x0),v.y0+r()*(v.y1-v.y0),.05+r()*.07,r()<.7?"#ffe9a8":"#fff6d8",18+r()*30)}}}
function folhagem(){return{id:"folhagem",z:12,desenhar:function(g,v){var r=rng(12),cols=["#2c5a24","#3f7a2e","#5c9a3a","#86b84a","#1f4220"],n=v.vis?380:700;
 var gr=g.createLinearGradient(0,v.y0,0,v.y1);gr.addColorStop(0,"#2a4a20");gr.addColorStop(1,"#4f7a30");g.fillStyle=gr;g.globalAlpha=.55;g.fillRect(v.x0,v.y0,v.x1-v.x0,v.y1-v.y0);g.globalAlpha=1;
 for(var c=0;c<cols.length;c++){g.fillStyle=cols[c];g.beginPath();for(var i=0;i<n/cols.length;i++){var x=v.x0+r()*(v.x1-v.x0),y=v.y0+r()*(v.y1-v.y0),l=.25+r()*.45,a=r()*6.28,w=l*.4;
  if(Math.abs(x)<.0&&false)continue;g.moveTo(x+Math.cos(a)*l,y+Math.sin(a)*l);g.quadraticCurveTo(x-Math.sin(a)*w,y+Math.cos(a)*w,x-Math.cos(a)*l,y-Math.sin(a)*l);g.quadraticCurveTo(x+Math.sin(a)*w,y-Math.cos(a)*w,x+Math.cos(a)*l,y+Math.sin(a)*l)}g.fill()}
 g.strokeStyle="rgba(20,40,15,.35)";g.lineWidth=Math.max(v.mpx,.01);g.beginPath();for(i=0;i<120;i++){x=v.x0+r()*(v.x1-v.x0);y=v.y0+r()*(v.y1-v.y0);g.moveTo(x,y);g.lineTo(x+(r()-.5)*.4,y+(r()-.5)*.4)}g.stroke();
 for(i=0;i<(v.vis?25:50);i++)v.luz(v.x0+r()*(v.x1-v.x0),v.y0+r()*(v.y1-v.y0)*.9,.03+r()*.04,"#fff2c0",14)}}}
function pessoa(){return{id:"pessoa",z:ZP,desenhar:function(g,v){var r=rng(5),lw=Math.max(v.mpx,.0015),pele="#e2a888",peleS="#c98a6a",cab=["#4a2412","#6a3a1c","#8a5228","#2c140a"];
 // ombros e suéter de tricô
 var sw=g.createLinearGradient(-.25,0,.25,0);sw.addColorStop(0,"#9a3b2a");sw.addColorStop(.5,"#c4523a");sw.addColorStop(1,"#8a3224");g.fillStyle=sw;g.beginPath();g.moveTo(-.34,-.5);g.quadraticCurveTo(-.34,-.2,-.17,-.16);g.lineTo(.17,-.16);g.quadraticCurveTo(.34,-.2,.34,-.5);g.closePath();g.fill();
 g.save();g.clip();g.strokeStyle="rgba(60,10,5,.28)";g.lineWidth=lw*1.2;for(var i=-12;i<=12;i++){g.beginPath();g.moveTo(i*.03,-.5);for(var y=-.5;y<-.15;y+=.02)g.lineTo(i*.03+Math.sin(y*90+i)*.006,y);g.stroke()}
 g.strokeStyle="rgba(255,200,170,.18)";for(i=0;i<22;i++){g.beginPath();g.moveTo(-.34,-.5+i*.016);g.lineTo(.34,-.5+i*.016);g.stroke()}g.restore();
 g.fillStyle="#e8d8b8";g.beginPath();g.ellipse(0,-.165,.1,.034,0,0,6.3);g.fill();g.strokeStyle="rgba(100,70,40,.4)";g.lineWidth=lw;for(i=0;i<9;i++){g.beginPath();g.arc(-.09+i*.022,-.165,.012,0,3.14);g.stroke()}
 // cabelo ao fundo
 g.fillStyle=cab[0];g.beginPath();g.moveTo(-.115,.02);g.quadraticCurveTo(-.15,.17,0,.16);g.quadraticCurveTo(.15,.17,.115,.02);g.quadraticCurveTo(.15,-.12,.11,-.19);g.lineTo(-.11,-.19);g.quadraticCurveTo(-.15,-.12,-.115,.02);g.fill();
 // pescoço e cabeça
 g.fillStyle=peleS;g.fillRect(-.036,-.17,.072,.085);g.fillStyle=pele;g.beginPath();g.ellipse(0,-.005,.074,.097,0,0,6.3);g.fill();
 g.beginPath();g.ellipse(-.076,-.005,.011,.022,0,0,6.3);g.ellipse(.076,-.005,.011,.022,0,0,6.3);g.fill();
 var fg=g.createRadialGradient(-.02,.03,.01,0,0,.11);fg.addColorStop(0,"rgba(255,230,200,.35)");fg.addColorStop(1,"rgba(150,80,50,.25)");g.fillStyle=fg;g.beginPath();g.ellipse(0,-.005,.074,.097,0,0,6.3);g.fill();
 g.fillStyle="rgba(220,110,100,.28)";g.beginPath();g.ellipse(-.045,-.03,.02,.012,0,0,6.3);g.ellipse(.045,-.03,.02,.012,0,0,6.3);g.fill();
 // olhos
 [-1,1].forEach(function(s){var ex=s*.033,ey=.012;g.fillStyle="#f6f0e8";g.beginPath();g.moveTo(ex-.0145,ey);g.quadraticCurveTo(ex,ey+.0125,ex+.0145,ey);g.quadraticCurveTo(ex,ey-.009,ex-.0145,ey);g.fill();
  g.save();g.beginPath();g.moveTo(ex-.0145,ey);g.quadraticCurveTo(ex,ey+.0125,ex+.0145,ey);g.quadraticCurveTo(ex,ey-.009,ex-.0145,ey);g.clip();
  var ig=g.createRadialGradient(ex,ey,.001,ex,ey,.0062);ig.addColorStop(0,"#3a2a14");ig.addColorStop(.5,"#6a8a4a");ig.addColorStop(.9,"#2e4a2a");ig.addColorStop(1,"#14200f");g.fillStyle=ig;g.beginPath();g.arc(ex,ey,.0062,0,6.3);g.fill();
  g.strokeStyle="rgba(230,220,150,.5)";g.lineWidth=lw*.7;for(var k=0;k<14;k++){g.beginPath();g.moveTo(ex+Math.cos(k*.45)*.0025,ey+Math.sin(k*.45)*.0025);g.lineTo(ex+Math.cos(k*.45)*.0058,ey+Math.sin(k*.45)*.0058);g.stroke()}
  g.fillStyle="#0a0a0a";g.beginPath();g.arc(ex,ey,.0027,0,6.3);g.fill();g.fillStyle="rgba(255,255,255,.95)";g.beginPath();g.arc(ex-.0022,ey+.0025,.0014,0,6.3);g.fill();g.restore();
  g.strokeStyle="#2a1208";g.lineWidth=lw*2;g.beginPath();g.moveTo(ex-.0155,ey);g.quadraticCurveTo(ex,ey+.014,ex+.0155,ey);g.stroke();
  g.lineWidth=lw*.9;for(k=0;k<9;k++){var t=k/8,lx=ex-.0145+t*.029,ly=ey+.0125*4*t*(1-t)*.98;g.beginPath();g.moveTo(lx,ly);g.lineTo(lx+s*.002*(t-.5)*4,ly+.0055);g.stroke()}
  g.strokeStyle="#3a1c0c";g.lineWidth=lw*.8;for(k=0;k<26;k++){g.beginPath();var bx=ex-.02+k*.0016;g.moveTo(bx,ey+.027+Math.sin(k*.12)*.003);g.lineTo(bx+.004*s,ey+.024+Math.sin(k*.12)*.003+.001);g.stroke()}
  g.strokeStyle="rgba(150,90,70,.4)";g.lineWidth=lw;g.beginPath();g.moveTo(ex-.015,ey+.012);g.quadraticCurveTo(ex,ey+.022,ex+.015,ey+.012);g.stroke()});
 // nariz e boca
 g.strokeStyle="rgba(150,80,60,.55)";g.lineWidth=lw*1.5;g.beginPath();g.moveTo(0,.004);g.quadraticCurveTo(-.006,-.025,-.012,-.034);g.quadraticCurveTo(0,-.04,.012,-.034);g.stroke();
 g.fillStyle="#b04a44";g.beginPath();g.moveTo(-.022,-.06);g.quadraticCurveTo(-.01,-.052,0,-.055);g.quadraticCurveTo(.01,-.052,.022,-.06);g.quadraticCurveTo(0,-.075,-.022,-.06);g.fill();g.strokeStyle="#7a2a2a";g.lineWidth=lw*1.2;g.beginPath();g.moveTo(-.022,-.06);g.quadraticCurveTo(0,-.062,.022,-.06);g.stroke();
 // franja e fios
 for(var c=0;c<cab.length;c++){g.strokeStyle=cab[c];g.lineWidth=Math.max(lw*(1.4-c*.2),.0007);g.beginPath();for(i=0;i<(v.vis?150:340);i++){var a=Math.PI*(.05+r()*.9),rad=.085+r()*.03,sx=Math.cos(a)*rad*.9,sy=Math.sin(a)*rad*1.1+.01;
  var dir=sx<0?-1:1,ex2,ey2;if(Math.abs(sx)<.05){dir=r()<.5?-1:1;ex2=sx+dir*(.03+r()*.07);ey2=Math.max(sy-.02-r()*.03,.075+r()*.02)}else{ex2=sx+dir*(r()*.04);ey2=sy-.1-r()*.2}g.moveTo(sx+(r()-.5)*.01,sy);g.bezierCurveTo(sx+dir*.02,sy+.01,ex2,ey2+.05,ex2,ey2)}g.stroke()}
 g.strokeStyle="#3a1c0c";g.lineWidth=lw*1.1;for(i=0;i<40;i++){var bx2=-.052+i*.0013,by=.04+Math.sin(i*.08)*.005;g.beginPath();g.moveTo(bx2-.03,by);g.lineTo(bx2-.027,by+.004);g.stroke();g.beginPath();g.moveTo(bx2+.06,by+.002);g.lineTo(bx2+.063,by+.006);g.stroke()}}}}
function primeiro(){return{id:"primeiro",z:1.0,desenhar:function(g,v){var r=rng(3);[[-.75,-.35],[.75,.42]].forEach(function(p,k){g.fillStyle=k?"#2f6a2a":"#3a7a30";for(var i=0;i<6;i++){g.beginPath();g.ellipse(p[0]+(r()-.5)*.25,p[1]+(r()-.5)*.25,.28,.09,r()*3,0,6.3);g.fill()}})}}}
C.registrar({id:"retrato",nome:"Retrato",desc:"Uma pessoa a 2,5 m, com folhagem e luzes desfocadas ao fundo.",dica:"Abertura grande e 85 mm separam a pessoa do fundo; foque no olho.",
 ev:12,duracao:8,alvo:{nome:"Olho",dist:ZP,altura:.16,largura:.2},fundo:{dist:22},velocidadeAlvo:0,alvoPos:function(){return{x:.033,y:.012,z:ZP}},
 camadas:[fundo(),folhagem(),pessoa(),primeiro()]});
})();
;(function(){
"use strict";
/* ===== Cena: movimento (ciclista cruzando o quadro a 8 m, 8 m/s; tempo cíclico de 3 s) ===== */
var C=(typeof window!=="undefined"?window:globalThis).CENAS,U=C.util,mix=U.mix,rng=U.rng;
var CAM=1.4,ZA=8,VEL=8,DUR=3,CIC=0.34;
function xAt(t){var u=((t%DUR)+DUR)%DUR;return -12+VEL*u}
function ceu(){return{id:"ceu",z:1e5,desenhar:function(g,v){var gr=g.createLinearGradient(0,0,0,v.z*.5);gr.addColorStop(0,"#d9ecf6");gr.addColorStop(1,"#4a8fd0");g.fillStyle=gr;g.fillRect(v.x0,v.y0,v.x1-v.x0,v.y1-v.y0);var r=rng(2);for(var i=0;i<14;i++){g.fillStyle="rgba(255,255,255,.7)";g.beginPath();g.ellipse((r()*2-1)*v.z*.8,v.z*(.08+r()*.35),v.z*(.05+r()*.05),v.z*.012,0,0,6.3);g.fill()}}}}
function arvores(){return{id:"arvores",z:60,desenhar:function(g,v){var r=rng(6);g.fillStyle="#9fbf9a";g.fillRect(v.x0,-CAM*60/60-0.2,v.x1-v.x0,12);
 for(var x=Math.floor(v.x0/6)*6;x<v.x1;x+=6){var rr=rng((x/6+300)|0),h=8+rr()*9;g.fillStyle="#5a4630";g.fillRect(x+2.6,-CAM,.6,h*.5);
  for(var k=0;k<5;k++){g.fillStyle=mix("#2f6a2c","#8fc050",rr());g.beginPath();g.ellipse(x+3+(rr()-.5)*3,-CAM+h*.5+rr()*h*.5,2.2+rr()*1.5,1.8+rr()*1.4,0,0,6.3);g.fill()}}}}}
function cerca(){return{id:"cerca",z:14,desenhar:function(g,v){var yb=-CAM,h=1.5,r=rng(14);g.fillStyle="#3f7a2e";g.fillRect(v.x0,yb-8,v.x1-v.x0,8.4);
 var st=Math.max(.12,v.mpx*2);g.fillStyle="#8a6a44";for(var x=Math.floor(v.x0/.28)*.28;x<v.x1;x+=.28){g.fillStyle=((x/.28)|0)%2?"#8a6a44":"#7a5a38";g.fillRect(x,yb,.2,h)}
 g.fillStyle="#5a4028";g.fillRect(v.x0,yb+.35,v.x1-v.x0,.08);g.fillRect(v.x0,yb+1.1,v.x1-v.x0,.08);
 g.fillStyle="#4a3420";for(x=Math.floor(v.x0/4)*4;x<v.x1;x+=4)g.fillRect(x,yb-.05,.16,h+.15);
 g.strokeStyle="rgba(0,0,0,.25)";g.lineWidth=Math.max(v.mpx,.006);g.beginPath();for(x=Math.floor(v.x0/.28)*.28;x<v.x1;x+=.28){g.moveTo(x+.1,yb);g.lineTo(x+.1+(r()-.5)*.02,yb+h)}g.stroke()}}}
function pista(){return{id:"pista",z:ZA,desenhar:function(g,v){var yb=-CAM;g.fillStyle="#6f6a62";g.fillRect(v.x0,yb-3,v.x1-v.x0,3.2);g.fillStyle="#8a8478";g.fillRect(v.x0,yb-.05,v.x1-v.x0,.2);
 g.fillStyle="#f0efe6";for(var x=Math.floor(v.x0/2)*2;x<v.x1;x+=2)g.fillRect(x,yb-1.2,1,.1);var r=rng(5);g.fillStyle="rgba(0,0,0,.18)";for(var i=0;i<(v.vis?200:600);i++)g.fillRect(v.x0+r()*(v.x1-v.x0),yb-3+r()*3,.04,.02)}}}
function ciclista(){return{id:"ciclista",z:ZA,movel:true,anim:true,desenhar:function(g,v){var x=xAt(v.tempo),y0=-CAM+CIC,lw=Math.max(v.mpx,.004),ang=-x/CIC,pa=ang*1.0;
 function roda(cx){g.strokeStyle="#16161a";g.lineWidth=.045;g.beginPath();g.arc(cx,y0,CIC,0,6.3);g.stroke();g.strokeStyle="#c9c9d0";g.lineWidth=.012;g.beginPath();g.arc(cx,y0,CIC-.035,0,6.3);g.stroke();
  g.strokeStyle="rgba(210,210,220,.9)";g.lineWidth=Math.max(lw*.8,.004);g.beginPath();for(var i=0;i<24;i++){var a=ang+i*.2618;g.moveTo(cx,y0);g.lineTo(cx+Math.cos(a)*(CIC-.04),y0+Math.sin(a)*(CIC-.04))}g.stroke();g.fillStyle="#999";g.beginPath();g.arc(cx,y0,.02,0,6.3);g.fill()}
 roda(x-.55);roda(x+.55);
 g.strokeStyle="#c8222a";g.lineWidth=.035;g.lineCap="round";g.beginPath();g.moveTo(x-.55,y0);g.lineTo(x-.12,y0+.02);g.lineTo(x+.08,y0+.58);g.lineTo(x-.3,y0+.55);g.lineTo(x-.55,y0);g.moveTo(x+.08,y0+.58);g.lineTo(x+.5,y0+.62);g.lineTo(x+.55,y0);g.moveTo(x-.12,y0+.02);g.lineTo(x-.15,y0+.62);g.stroke();
 g.strokeStyle="#111";g.lineWidth=.03;g.beginPath();g.moveTo(x+.42,y0+.7);g.lineTo(x+.58,y0+.68);g.moveTo(x-.2,y0+.66);g.lineTo(x-.08,y0+.66);g.stroke();
 var px=Math.cos(pa)*.17,py=Math.sin(pa)*.17;g.strokeStyle="#222";g.lineWidth=.03;g.beginPath();g.moveTo(x-px,y0+.02-py);g.lineTo(x+px,y0+.02+py);g.stroke();
 // pernas
 g.strokeStyle="#1d2a44";g.lineWidth=.1;g.beginPath();g.moveTo(x-.14,y0+.68);g.lineTo(x+.1+px,y0+.35+py);g.lineTo(x+px,y0+.02+py);g.moveTo(x-.14,y0+.68);g.lineTo(x+.1-px,y0+.35-py);g.lineTo(x-px,y0+.02-py);g.stroke();
 // tronco com listras
 g.fillStyle="#f2c230";g.beginPath();g.moveTo(x-.3,y0+.78);g.lineTo(x-.12,y0+.68);g.lineTo(x+.38,y0+1.02);g.lineTo(x+.34,y0+1.2);g.lineTo(x-.12,y0+1.0);g.closePath();g.fill();
 g.save();g.clip();g.strokeStyle="#1d4f9a";g.lineWidth=.045;for(var i=0;i<8;i++){g.beginPath();g.moveTo(x-.3+i*.1,y0+.6);g.lineTo(x-.1+i*.1,y0+1.3);g.stroke()}g.restore();
 g.strokeStyle="#e0a583";g.lineWidth=.06;g.beginPath();g.moveTo(x+.3,y0+1.1);g.lineTo(x+.45,y0+.88);g.lineTo(x+.5,y0+.7);g.stroke();
 g.fillStyle="#e0a583";g.beginPath();g.arc(x+.46,y0+1.22,.09,0,6.3);g.fill();g.fillStyle="#c8222a";g.beginPath();g.ellipse(x+.45,y0+1.28,.13,.08,.15,0,Math.PI);g.fill();g.beginPath();g.ellipse(x+.44,y0+1.29,.14,.07,.1,0,6.3);g.fill();
 g.strokeStyle="#fff";g.lineWidth=.012;g.beginPath();g.moveTo(x+.34,y0+1.3);g.lineTo(x+.54,y0+1.26);g.stroke()}}}
function moita(){return{id:"moita",z:4,desenhar:function(g,v){var r=rng(41);[[-1,-.2],[1,.1]].forEach(function(p){var bx=p[0]*(v.x1-v.x0)*.46+(v.x0+v.x1)/2;for(var i=0;i<(v.vis?60:140);i++){g.fillStyle=mix("#1f4a22","#6aa040",r());g.beginPath();g.ellipse(bx+(r()-.5)*1.8,-CAM+r()*.9,.14+r()*.14,.07+r()*.08,r()*3,0,6.3);g.fill()}})}}}
C.registrar({id:"movimento",nome:"Movimento",desc:"Um ciclista cruza o quadro a 8 m, a 8 m/s. O tempo é cíclico (3 s).",dica:"1/1000 s congela; 1/60 s com panorâmica (pan) deixa o ciclista nítido e o fundo riscado.",
 ev:14,duracao:DUR,alvo:{nome:"Ciclista",dist:ZA,altura:1.7,largura:1.8},fundo:{dist:60},velocidadeAlvo:VEL,
 alvoPos:function(t){return{x:xAt(t),y:-CAM+.85,z:ZA}},camadas:[ceu(),arvores(),cerca(),pista(),ciclista(),moita()]});
})();
;(function(){
"use strict";
/* ===== Cena: noturna (cidade à noite: neon, luzes, carros com rastros, céu estrelado) ===== */
var C=(typeof window!=="undefined"?window:globalThis).CENAS,U=C.util,mix=U.mix,rng=U.rng;
var CAM=1.6,DUR=6,VEL=12,X0=-40;
function ceu(){return{id:"ceu",z:1e5,desenhar:function(g,v){var gr=g.createLinearGradient(0,0,0,v.z*.7);gr.addColorStop(0,"#3a2a4a");gr.addColorStop(.25,"#1a1a3a");gr.addColorStop(1,"#05070f");g.fillStyle=gr;g.fillRect(v.x0,v.y0,v.x1-v.x0,v.y1-v.y0);
 var r=rng(99);for(var i=0;i<(v.vis?120:260);i++)v.luz((r()*2-1)*v.z*1.5,v.z*(.05+r()*.8),v.z*.00035,r()<.3?"#ffd9b0":"#cfe0ff",6+r()*40);
 var mx=v.z*.35,my=v.z*.28;g.fillStyle="#f4efe0";g.beginPath();g.arc(mx,my,v.z*.012,0,6.3);g.fill();g.fillStyle="#05070f";g.beginPath();g.arc(mx+v.z*.006,my+v.z*.003,v.z*.0105,0,6.3);g.fill()}}}
function skyline(){return{id:"skyline",z:250,desenhar:function(g,v){for(var x=Math.floor(v.x0/20)*20;x<v.x1;x+=20){var r=rng((x/20+800)|0),h=25+r()*70,w=16+r()*8;g.fillStyle=mix("#0c0f1c","#1a1f33",r());g.fillRect(x,-CAM,w,h+CAM);
  var rr=rng((x/20+900)|0);g.fillStyle="#ffd98a";for(var yy=1;yy<h;yy+=3.2)for(var xx=1.5;xx<w-2;xx+=3)if(rr()<.38){g.globalAlpha=.55+rr()*.45;g.fillRect(x+xx,yy-CAM,1.5,1.9)}g.globalAlpha=1;
  if(r()<.4)v.luz(x+w/2,h-CAM+1,.5,"#ff3322",60)}}}}
function predios(){return{id:"predios",z:40,desenhar:function(g,v){var yb=-CAM;[[-22,-1],[10,1]].forEach(function(p,k){var x0=p[0]-(k?0:18),w=18,h=[26,34][k],r=rng(70+k);g.fillStyle=k?"#141826":"#10131f";g.fillRect(x0,yb,w,h+1.6);
  for(var yy=3;yy<h;yy+=3)for(var xx=1;xx<w-1.5;xx+=2.4){var on=r()<.5;g.fillStyle=on?mix("#ffcf7a","#ffe9b0",r()):"#1d2536";g.fillRect(x0+xx,yb+yy,1.5,1.9);if(on)v.luz(x0+xx+.75,yb+yy+.95,.5,"#ffd070",1.5)}})}}}
function neon(){return{id:"neon",z:24,desenhar:function(g,v){var cx=3,cy=2.2;g.fillStyle="#1a1020";g.fillRect(cx-2.2,cy-.9,4.4,1.8);g.strokeStyle="#3a2a44";g.lineWidth=.05;g.strokeRect(cx-2.2,cy-.9,4.4,1.8);
 var lw=Math.max(v.mpx,.02);function txt(t,x,y,tam,cor,glow){g.save();g.translate(x,y);g.scale(1,-1);g.font="bold "+tam+"px sans-serif";g.textAlign="center";g.textBaseline="middle";g.lineJoin="round";
  g.strokeStyle=glow;g.lineWidth=tam*.2;g.globalAlpha=.35;g.strokeText(t,0,0);g.globalAlpha=1;g.fillStyle=cor;g.fillText(t,0,0);g.restore()}
 txt("BAR",cx-.7,cy+.1,1.1,"#ffd0e8","#ff2d95");txt("24H",cx+1.35,cy+.15,.6,"#d0fff0","#00e0a0");
 g.strokeStyle="#4dd2ff";g.lineWidth=.06;g.beginPath();g.moveTo(cx-2,cy-.65);g.lineTo(cx+2,cy-.65);g.stroke();
 v.luz(cx-.7,cy+.1,.35,"#ff4fa5",25);v.luz(cx+1.35,cy+.15,.2,"#30ffc0",25);v.luz(cx,cy-.65,.12,"#4dd2ff",30);
 g.fillStyle="#262230";g.fillRect(cx-2.6,-CAM,5.2,cy-.9+CAM);g.fillStyle="#ffcf7a";g.fillRect(cx-1.4,-CAM+.2,1.6,1.9);g.fillStyle="#d8c8a0";g.fillRect(cx-1.5,-CAM+2.1,1.8,.15)}}}
function chao(){return{id:"chao",z:30,desenhar:function(g,v){var yb=-CAM;var gr=g.createLinearGradient(0,yb,0,yb-3);gr.addColorStop(0,"#1b1c26");gr.addColorStop(1,"#0a0a10");g.fillStyle=gr;g.fillRect(v.x0,yb-60,v.x1-v.x0,60);
 var r=rng(31);[["#ff2d95",3],["#4dd2ff",3],["#ffcf7a",-6]].forEach(function(c){for(var i=0;i<8;i++){g.fillStyle=c[0];g.globalAlpha=.12+r()*.1;g.fillRect(c[1]+(r()-.5)*2,yb-2.6*r(),.1+r()*.3,.6+r()*.9)}});g.globalAlpha=1;
 g.fillStyle="rgba(255,255,255,.18)";for(var x=Math.floor(v.x0/6)*6;x<v.x1;x+=6)g.fillRect(x,yb-1.8,2.5,.12)}}}
function poste(Z,X){return{id:"poste"+Z,z:Z,desenhar:function(g,v){var lw=Math.max(.1,v.mpx);g.fillStyle="#0b0b10";g.fillRect(X-lw/2,-CAM,lw,CAM+6.5);g.beginPath();g.moveTo(X,5);g.quadraticCurveTo(X+.6,6.6,X+1.6,6.4);g.lineWidth=lw*.7;g.strokeStyle="#0b0b10";g.stroke();
 var gr=g.createRadialGradient(X+1.6,6.3,0,X+1.6,6.3,5);gr.addColorStop(0,"rgba(255,200,110,.35)");gr.addColorStop(1,"rgba(255,200,110,0)");g.fillStyle=gr;g.fillRect(X-4,1,11,6);v.luz(X+1.6,6.3,.18,"#ffc870",120)}}}
function carros(){return{id:"carros",z:30,desenhar:function(g,v){var T=v.dt||0,pos=function(s,ph,dir){var u=(((s+ph)%DUR)+DUR)%DUR;return dir>0?X0+VEL*u:-X0-VEL*u},cars=[[0,1,0],[2.1,1,0],[4.3,1,0],[1,-1,.9],[3.6,-1,.9]];
 cars.forEach(function(c,i){var dir=c[1],yy=-CAM+.72+c[2]*0;var s0=v.tempo-T/2,s1=v.tempo+T/2,n=Math.max(1,Math.min(60,Math.ceil(T*VEL/.8))),
  ok=T*VEL>1.2;function seg(col,off,w,inten){var pts=[];for(var k=0;k<=n;k++){var s=s0+(s1-s0)*k/n;pts.push(pos(s,c[0],dir)+off)}
   for(k=1;k<=n;k++){var a=pts[k-1],b=pts[k];if(Math.abs(b-a)>VEL*(s1-s0)/n*3)continue;g.strokeStyle=col;g.lineWidth=w;g.globalAlpha=.95;g.lineCap="round";g.beginPath();g.moveTo(a,yy);g.lineTo(b,yy);g.stroke()}
   v.luz(pos(v.tempo,c[0],dir)+off,yy,w*.5,col,inten)}
  if(!ok){var cx=pos(v.tempo,c[0],dir);g.fillStyle="#0d0d12";g.beginPath();g.moveTo(cx-2.2,-CAM+.3);g.lineTo(cx-2.2,-CAM+.85);g.lineTo(cx-1,-CAM+1.05);g.lineTo(cx-.6,-CAM+1.45);g.lineTo(cx+.8,-CAM+1.45);g.lineTo(cx+1.4,-CAM+1.05);g.lineTo(cx+2.2,-CAM+.9);g.lineTo(cx+2.2,-CAM+.3);g.closePath();g.fill();g.fillStyle="#000";g.beginPath();g.arc(cx-1.3,-CAM+.3,.34,0,6.3);g.arc(cx+1.4,-CAM+.3,.34,0,6.3);g.fill()}
  seg("#fff2d0",dir*2.1,.26,90);seg("#ff2a1a",-dir*2.1,.2,70)})}}}
function ponto(){return{id:"ponto",z:4,desenhar:function(g,v){var yb=-CAM;g.fillStyle="#0a0b10";g.fillRect(-2.6,yb,.1,2.6);g.fillRect(1.8,yb,.1,2.6);g.fillRect(-2.7,yb+2.5,4.7,.12);
 g.fillStyle="#e8f0ff";g.fillRect(-2.3,yb+.5,1.9,1.6);g.fillStyle="#d8452a";g.fillRect(-2.3,yb+1.7,1.9,.4);v.texto("VIAJE",-1.35,yb+1.35,.38,"#2a3a6a","bold sans-serif");v.texto("LINHA 24",-1.35,yb+.8,.2,"#223","sans-serif");
 g.strokeStyle="#0a0b10";g.lineWidth=.05;g.beginPath();g.moveTo(-2.7,yb+.9);g.lineTo(2,yb+.9);g.stroke()}}}
C.registrar({id:"noturna",nome:"Noturna",desc:"Cidade à noite: neon, janelas acesas, carros com rastros de luz e céu estrelado.",dica:"Tripé + tempo longo (2 a 8 s) desenha rastros de luz; ISO alto com tempo curto traz ruído.",
 ev:4,duracao:DUR,alvo:{nome:"Letreiro de neon",dist:24,altura:1.8,largura:4.4},fundo:{dist:250},velocidadeAlvo:0,alvoPos:function(){return{x:3,y:2.2,z:24}},
 camadas:[ceu(),skyline(),predios(),neon(),chao(),poste(18,-7),poste(36,9),carros(),ponto()]});
})();
;(function(){
"use strict";
/* ===== Cenas 3D (parte 1): núcleo. WebGL2 fora da tela + three.js (window.T3) + pós-processamento próprio.
   Contrato em docs/CENAS-API.md, seção "Cenas 3D". Se não houver WebGL2 (ou der erro), tudo cai nas cenas 2D (13-cenas-*.js). ===== */
var G=(typeof window!=="undefined")?window:globalThis,C=G.CENAS,T=G.T3;
if(!C||!T||typeof document==="undefined")return;
var PI=Math.PI,D2R=PI/180,R2D=180/PI;
function cl(x,a,b){return x<a?a:x>b?b:x}
var cfg={ss:1.25,ssPrev:1,nFoto:28,nPrev:14,subFoto:5,subPrev:3,passoSub:7,mapaSombra:2048,cocMax:.1,previewPx:230000};
var CE=G.CENAS3D={cfg:cfg,defs:{},estado:{disponivel:null,erro:null}};
var C2={render:C.render,metricas:C.metricas,posicaoAlvo:C.posicaoAlvo};   // as versões 2D (intactas)
var PUB2={},PUB3={},ENT={},ORDEM=[];

/* ---------- disponibilidade ---------- */
function disponivel(){
 if(CE.estado.disponivel!==null)return CE.estado.disponivel;
 var ok=false;try{var c=document.createElement("canvas"),g=c.getContext("webgl2");ok=!!g;if(g){var e=g.getExtension("WEBGL_lose_context");if(e)e.loseContext()}}catch(e){ok=false}
 CE.estado.disponivel=ok;return ok}
CE.disponivel=disponivel;
function falha(e){CE.estado.disponivel=false;CE.estado.erro=e;try{console.warn("CENAS3D indisponível, usando 2D:",e&&e.message||e)}catch(x){}sinc()}
function usa3d(id){return !!PUB3[id]&&disponivel()}
function sinc(){for(var i=C.lista.length-1;i>=0;i--){var id=C.lista[i].id;if(!PUB3[id])continue;if(usa3d(id))C.lista[i]=PUB3[id];else if(PUB2[id])C.lista[i]=PUB2[id];else C.lista.splice(i,1)}
 for(var k in PUB3)if(!PUB2[k]&&usa3d(k)&&!C.lista.some(function(x){return x.id===k}))C.lista.push(PUB3[k])}

/* ---------- utilidades para as cenas ---------- */
function mulberry(seed){var a=seed>>>0;return function(){a=(a+0x6D2B79F5)>>>0;var t=a;t=Math.imul(t^t>>>15,t|1);t^=t+Math.imul(t^t>>>7,t|61);return((t^t>>>14)>>>0)/4294967296}}
function h2(x,z,s){var h=Math.imul(x|0,374761393)^Math.imul(z|0,668265263)^Math.imul(s|0,1442695041);h=Math.imul(h^h>>>13,1274126177);return((h^h>>>16)>>>0)/4294967296}
function vn2(x,z,s){var ix=Math.floor(x),iz=Math.floor(z),fx=x-ix,fz=z-iz,ux=fx*fx*(3-2*fx),uz=fz*fz*(3-2*fz);
 return (h2(ix,iz,s)*(1-ux)+h2(ix+1,iz,s)*ux)*(1-uz)+(h2(ix,iz+1,s)*(1-ux)+h2(ix+1,iz+1,s)*ux)*uz}
function fbm2(x,z,s,o){var r=0,a=.5,f=1;for(var i=0;i<(o||4);i++){r+=a*vn2(x*f,z*f,s+i*31);a*=.5;f*=2}return r/(1-Math.pow(.5,o||4))*1}
var U3={rng:mulberry,ruido:vn2,fbm:fbm2,cl:cl,mix:function(a,b,t){return a+(b-a)*t},suave:function(a,b,x){x=cl((x-a)/(b-a),0,1);return x*x*(3-2*x)}};

/* primitivas low-poly (base em y=0 quando faz sentido) */
var _prim={};
function prim(nome,a,b){var k=nome+"|"+a+"|"+b;if(_prim[k])return _prim[k];var g;
 switch(nome){
  case"cubo":g=new T.BoxGeometry(1,1,1);g.translate(0,.5,0);break;
  case"cone":g=new T.ConeGeometry(1,1,a||6,1);g.translate(0,.5,0);break;
  case"cil":g=new T.CylinderGeometry(1,1,1,a||6,1);g.translate(0,.5,0);break;
  case"tronco":g=new T.CylinderGeometry(b==null?.6:b,1,1,a||6,1);g.translate(0,.5,0);break;
  case"ico":g=new T.IcosahedronGeometry(1,a||0);break;
  case"octa":g=new T.OctahedronGeometry(1,0);break;
  case"dodeca":g=new T.DodecahedronGeometry(1,0);break;
  case"tetra":g=new T.TetrahedronGeometry(1,0);break;
  case"esfera":g=new T.SphereGeometry(1,a||8,b||6);break;
  case"plano":g=new T.PlaneGeometry(1,1);g.rotateX(-PI/2);break;
  default:throw new Error("primitiva desconhecida: "+nome)}
 return _prim[k]=g}

var MAT=null;function matLote(){return MAT||(MAT=new T.MeshLambertMaterial({vertexColors:true}))}
var _M=new T.Matrix4(),_Q=new T.Quaternion(),_E=new T.Euler(),_V=new T.Vector3(),_P=new T.Vector3(),_S=new T.Vector3(),_C=new T.Color(),_C2=new T.Color();
function Lote(ctx,seed){this.ctx=ctx;this.P=[];this.K=[];this.r=mulberry(seed||1)}
/* add(geo, {p:[x,y,z], r:[rx,ry,rz], s:n|[sx,sy,sz]}, cor|função(x,y,z,t)->cor, {vari:.03, face:.02, jit:0, ao:0}) */
Lote.prototype.add=function(geo,xf,cor,op){
 xf=xf||{};op=op||{};var g=geo._ni||(geo._ni=geo.index?geo.toNonIndexed():geo),pa=g.attributes.position,n=pa.count,r=this.r;
 var p=xf.p||[0,0,0],rr=xf.r||[0,0,0],s=xf.s==null?1:xf.s;s=typeof s==="number"?[s,s,s]:s;
 _E.set(rr[0],rr[1],rr[2],"YXZ");_Q.setFromEuler(_E);_M.compose(_P.set(p[0],p[1],p[2]),_Q,_S.set(s[0],s[1],s[2]));
 if(!geo.boundingBox)geo.computeBoundingBox();var by0=geo.boundingBox.min.y,bh=Math.max(1e-6,geo.boundingBox.max.y-by0);
 var vari=op.vari==null?.03:op.vari,fv=op.face==null?.025:op.face,jit=op.jit||0,ao=op.ao||0;
 var base=null;if(typeof cor!=="function"){base=new T.Color(cor);if(vari){base.offsetHSL((r()-.5)*vari*.6,(r()-.5)*vari*1.5,(r()-.5)*vari*2)}}
 var tmp=[];for(var i=0;i<n;i++){_V.fromBufferAttribute(pa,i);var t=(_V.y-by0)/bh;
  if(jit){var q=Math.round(_V.x*977)+","+Math.round(_V.y*977)+","+Math.round(_V.z*977),hh=0;for(var c=0;c<q.length;c++)hh=Math.imul(hh^q.charCodeAt(c),16777619);
   var j1=((hh>>>0)%1000)/1000-.5,j2=((hh>>>10)%1000)/1000-.5,j3=((hh>>>20)%1000)/1000-.5;_V.x+=j1*jit;_V.y+=j2*jit;_V.z+=j3*jit}
  _V.applyMatrix4(_M);tmp.push(_V.x,_V.y,_V.z,t)}
 for(i=0;i<n;i+=3){var fo=fv?(r()-.5)*fv*2:0;
  for(var k=0;k<3;k++){var o=(i+k)*4,x=tmp[o],y=tmp[o+1],z=tmp[o+2],t2=tmp[o+3];this.P.push(x,y,z);
   if(base)_C.copy(base);else{var cc=cor(x,y,z,t2);_C.set(cc)}
   if(ao)_C.multiplyScalar(1-ao*(1-t2));if(fo)_C.offsetHSL(0,0,fo);this.K.push(_C.r,_C.g,_C.b)}}
 return this};
/* grade(x0,z0,x1,z1,nx,nz, fy(x,z)->y, fcor(x,y,z,ny)->cor, {oco:função(x,z)->true para omitir, jit}) : terreno facetado */
Lote.prototype.grade=function(x0,z0,x1,z1,nx,nz,fy,fcor,op){
 op=op||{};var r=this.r,dx=(x1-x0)/nx,dz=(z1-z0)/nz,Y=[],ix,iz;var jt=op.jit||0;
 for(iz=0;iz<=nz;iz++){var row=[];for(ix=0;ix<=nx;ix++){var x=x0+ix*dx+(jt?(h2(ix,iz,7)-.5)*dx*jt:0),z=z0+iz*dz+(jt?(h2(ix,iz,9)-.5)*dz*jt:0);row.push([x,fy(x,z),z])}Y.push(row)}
 var self=this;function tri(a,b,c){var ux=b[0]-a[0],uy=b[1]-a[1],uz=b[2]-a[2],vx=c[0]-a[0],vy=c[1]-a[1],vz=c[2]-a[2];
  var nxx=uy*vz-uz*vy,nyy=uz*vx-ux*vz,nzz=ux*vy-uy*vx,l=Math.hypot(nxx,nyy,nzz)||1;
  if(nyy<0){var t=b;b=c;c=t;nyy=-nyy}
  var cx=(a[0]+b[0]+c[0])/3,cy=(a[1]+b[1]+c[1])/3,cz=(a[2]+b[2]+c[2])/3;
  if(op.oco&&op.oco(cx,cy,cz))return;
  _C.set(fcor(cx,cy,cz,nyy/l));var fo=(r()-.5)*(op.face==null?.03:op.face)*2;if(fo)_C.offsetHSL(0,0,fo);
  [a,b,c].forEach(function(v){self.P.push(v[0],v[1],v[2]);self.K.push(_C.r,_C.g,_C.b)})}
 for(iz=0;iz<nz;iz++)for(ix=0;ix<nx;ix++){var a=Y[iz][ix],b=Y[iz][ix+1],c=Y[iz+1][ix],d=Y[iz+1][ix+1];
  if((ix+iz)&1){tri(a,c,b);tri(b,c,d)}else{tri(a,c,d);tri(a,d,b)}}
 return this};
Lote.prototype.malha=function(op){op=op||{};var g=new T.BufferGeometry();
 g.setAttribute("position",new T.BufferAttribute(new Float32Array(this.P),3));g.setAttribute("color",new T.BufferAttribute(new Float32Array(this.K),3));g.computeVertexNormals();
 var m=new T.Mesh(g,op.material||matLote());m.castShadow=op.sombra!==false;m.receiveShadow=op.recebe!==false;m.frustumCulled=false;this.ctx._geos.push(g);return m};

/* espelho: cópia refletida em y=yAgua, com a luz "cozida" nas cores (para lagos) */
function espelhar(ctx,malha,yAgua,fator){
 var g0=malha.geometry,P=g0.attributes.position.array,K=g0.attributes.color.array,N=g0.attributes.normal.array,n=P.length/3,A=ctx.amb||{},sol=A.sol||{dir:[.3,1,.2],cor:"#fff",inten:1},hm=A.hemi||{ceu:"#fff",chao:"#888",inten:.5};
 var sd=new T.Vector3(sol.dir[0],sol.dir[1],sol.dir[2]).normalize(),sc=new T.Color(sol.cor),hc=new T.Color(hm.ceu),hg=new T.Color(hm.chao),P2=new Float32Array(P.length),K2=new Float32Array(K.length);
 fator=fator==null?1:fator;
 for(var i=0;i<n;i+=3){var o=[i,i+2,i+1];for(var k=0;k<3;k++){var s=i+k,d=(o[k])*3,t=s*3;
  P2[t]=P[d];P2[t+1]=2*yAgua-P[d+1];P2[t+2]=P[d+2];
  var nx=N[d],ny=N[d+1],nz=N[d+2],dl=Math.max(0,nx*sd.x+ny*sd.y+nz*sd.z),hw=.5+.5*ny,ir=function(a,b,c){return sc[c]*sol.inten*dl+(hg[c]*(1-hw)+hc[c]*hw)*hm.inten};
  K2[t]=K[d]*ir(0,0,"r")*fator;K2[t+1]=K[d+1]*ir(0,0,"g")*fator;K2[t+2]=K[d+2]*ir(0,0,"b")*fator}}
 var g=new T.BufferGeometry();g.setAttribute("position",new T.BufferAttribute(P2,3));g.setAttribute("color",new T.BufferAttribute(K2,3));
 var m=new T.Mesh(g,new T.MeshBasicMaterial({vertexColors:true}));m.frustumCulled=false;ctx._geos.push(g);return m}

/* ---------- sky dome e água ---------- */
var SKYV="varying vec3 vDir;void main(){vDir=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}";
var SKYF="precision highp float;uniform vec3 uTop,uHor,uMid,uSunCol,uSunDir,uGround,uTint;uniform float uSunCos,uGlow,uEsp;varying vec3 vDir;"+
"vec3 sky(vec3 d){float t=clamp(d.y,0.,1.);vec3 c=mix(uHor,uMid,smoothstep(0.,.14,t));c=mix(c,uTop,smoothstep(.1,.75,t));"+
"float s=max(dot(d,uSunDir),0.);c+=uSunCol*(uGlow*pow(s,6.)*.35+uGlow*pow(s,48.)*.9);"+
"float disc=smoothstep(uSunCos-.00035,uSunCos+.00035,dot(d,uSunDir));c=mix(c,uSunCol*40.,disc);return c;}"+
"void main(){vec3 d=normalize(vDir);vec3 c;if(d.y>=0.||uEsp<.5){c=sky(vec3(d.x,max(d.y,0.),d.z));if(d.y<0.)c=mix(c,uGround,smoothstep(0.,-.12,d.y));}else{c=sky(vec3(d.x,-d.y,d.z))*uTint;}gl_FragColor=vec4(c,1.);}";
var WATF="precision highp float;uniform vec3 uCor,uSunCol,uSunDir;uniform float uA;uniform vec3 uCam;varying vec3 vW;"+
"float hh(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}float vn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(hh(i),hh(i+vec2(1,0)),f.x),mix(hh(i+vec2(0,1)),hh(i+vec2(1,1)),f.x),f.y);}"+
"void main(){vec3 v=normalize(vW-uCam);vec2 q=vec2(vW.x*.35,vW.z*3.2);float rp=vn(q)*.6+vn(q*2.3+7.)*.4;"+
"vec3 n=normalize(vec3((rp-.5)*.10,1.,(vn(q+3.)-.5)*.05));vec3 r=reflect(v,n);float sp=pow(max(dot(r,uSunDir),0.),220.)*1.4+pow(max(dot(r,uSunDir),0.),24.)*.2;"+
"float fr=pow(1.-abs(v.y),3.);float a=clamp(uA*(.75+.5*rp)+fr*.18,0.,.9);vec3 c=uCor*(.8+.4*rp)+uSunCol*sp;gl_FragColor=vec4(c,a);}";
function ctxAgua(ctx,o){
 var x0=o.x0,x1=o.x1,z0=o.z0,z1=o.z1,g=new T.PlaneGeometry(x1-x0,z1-z0);g.rotateX(-PI/2);g.translate((x0+x1)/2,o.y,(z0+z1)/2);
 var A=ctx.amb||{},sol=A.sol||{dir:[0,1,0],cor:"#fff"},cam=ctx.camera;
 var m=new T.ShaderMaterial({transparent:true,depthWrite:false,uniforms:{uCor:{value:new T.Color(o.cor||"#3a7a9a")},uA:{value:o.alpha==null?.45:o.alpha},uSunCol:{value:new T.Color(sol.cor)},uSunDir:{value:new T.Vector3(sol.dir[0],sol.dir[1],sol.dir[2]).normalize()},uCam:{value:new T.Vector3(cam[0],cam[1],cam[2])}},
  vertexShader:"varying vec3 vW;void main(){vec4 w=modelMatrix*vec4(position,1.);vW=w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}",fragmentShader:WATF});
 var me=new T.Mesh(g,m);me.renderOrder=5;me.frustumCulled=false;ctx._geos.push(g);return me}

function montaCeu(A,camPos){
 var c=A.ceu,sd=new T.Vector3(A.sol.dir[0],A.sol.dir[1],A.sol.dir[2]).normalize();
 var mat=new T.ShaderMaterial({side:T.BackSide,depthWrite:false,fog:false,vertexShader:SKYV,fragmentShader:SKYF,uniforms:{
  uTop:{value:new T.Color(c.topo)},uHor:{value:new T.Color(c.horizonte)},uMid:{value:new T.Color(c.meio||c.horizonte)},uGround:{value:new T.Color(c.chao||c.horizonte)},uSunCol:{value:new T.Color(A.sol.cor)},uSunDir:{value:sd},
  uSunCos:{value:Math.cos((c.solRaio||1.6)*D2R)},uGlow:{value:c.brilho==null?1:c.brilho},uEsp:{value:c.espelho?1:0},uTint:{value:new T.Color(c.espelhoCor||"#cfe0ee")}}});
 var m=new T.Mesh(new T.SphereGeometry(5000,32,20),mat);m.position.set(camPos[0],camPos[1],camPos[2]);m.renderOrder=-10;m.frustumCulled=false;return m}

/* ---------- entradas (cenas construídas, em cache) ---------- */
function ambienteDe(def,vari){return typeof def.ambiente==="function"?def.ambiente(vari):def.ambiente}
function constroi(id,vari){
 var def=CE.defs[id],A=ambienteDe(def,vari),cam=(def.camera&&def.camera.pos)||[0,1.6,0],scene=new T.Scene(),geos=[];
 var ctx={T:T,cena:scene,variante:vari,camera:cam,amb:A,_geos:geos,util:U3,rng:mulberry,prim:prim,ruido:vn2,fbm:fbm2,
  lote:function(seed){return new Lote(ctx,seed)},espelhar:function(m,y,f){return espelhar(ctx,m,y,f)},agua:function(o){return ctxAgua(ctx,o)},
  cor:function(h){return new T.Color(h)}};
 var res=def.construir(ctx)||{};
 var f=A.nevoa||{cor:A.ceu.horizonte,dens:.0003};scene.fog=new T.FogExp2(new T.Color(f.cor),f.dens);
 var sol=A.sol,hm=A.hemi||{ceu:"#bcd0ff",chao:"#7a6a50",inten:.5};
 var sun=new T.DirectionalLight(new T.Color(sol.cor),sol.inten*PI),sd=new T.Vector3(sol.dir[0],sol.dir[1],sol.dir[2]).normalize(),sb=A.sombra||{centro:[0,0,-20],raio:40};
 var ce=sb.centro;sun.position.set(ce[0]+sd.x*sb.raio*2,ce[1]+sd.y*sb.raio*2,ce[2]+sd.z*sb.raio*2);sun.target.position.set(ce[0],ce[1],ce[2]);
 sun.castShadow=true;var sc=sun.shadow.camera,rd=sb.raio;sc.left=-rd;sc.right=rd;sc.top=rd;sc.bottom=-rd;sc.near=.5;sc.far=rd*5;sun.shadow.mapSize.set(cfg.mapaSombra,cfg.mapaSombra);
 sun.shadow.bias=sb.bias==null?-.0006:sb.bias;sun.shadow.normalBias=sb.normalBias==null?.04:sb.normalBias;sun.shadow.radius=3;
 scene.add(sun,sun.target);
 if(A.fill){var fd=A.fill.dir,fl=new T.DirectionalLight(new T.Color(A.fill.cor),A.fill.inten*PI);fl.position.set(cam[0]+fd[0]*50,cam[1]+fd[1]*50,cam[2]+fd[2]*50);fl.target.position.set(cam[0],cam[1],cam[2]);scene.add(fl,fl.target)}
 scene.add(new T.HemisphereLight(new T.Color(hm.ceu),new T.Color(hm.chao),hm.inten*PI));
 var ceu=montaCeu(A,cam);scene.add(ceu);
 var e={id:id,vari:vari,scene:scene,sun:sun,ceu:ceu,res:res,A:A,cam:cam,geos:geos,sombraOk:false,fog:scene.fog};
 return e}
function entrada(id,vari){
 var k=id+"|"+vari,e=ENT[k];
 if(e){ORDEM.splice(ORDEM.indexOf(k),1);ORDEM.push(k);return e}
 e=ENT[k]=constroi(id,vari);ORDEM.push(k);
 while(ORDEM.length>3){var kk=ORDEM.shift(),o=ENT[kk];delete ENT[kk];try{o.sun.shadow.dispose&&o.sun.shadow.dispose();o.geos.forEach(function(g){g.dispose()});o.scene.traverse(function(x){if(x.material&&x.material!==MAT)x.material.dispose&&x.material.dispose()})}catch(x){}}
 return e}

/* ---------- renderizador compartilhado e passes de pós ---------- */
var R=null,HDR=true,QUAD=null,QCAM=null,MAT_={},RTS=null,SZ={w:0,h:0};
var PV="varying vec2 vUv;void main(){vUv=position.xy*.5+.5;gl_Position=vec4(position.xy,0.,1.);}";
var FA="precision highp float;uniform sampler2D tColor,tDepth;uniform float uNear,uFar,uF,uN,uS,uK,uRho0,uCmax,uW,uDs,uDt,uSa,uSb,uTx;varying vec2 vUv;"+
"float lin(float z){float nd=z*2.-1.;return 2.*uNear*uFar/(uFar+uNear-nd*(uFar-uNear))*1000.;}"+
"void main(){vec3 c=texture2D(tColor,vUv).rgb;float D=lin(texture2D(tDepth,vUv).x);"+
/* suavização do degrau entre subquadros: o subquadro é espalhado na horizontal por uSa px (camada do alvo: |prof-uDs|<uDt) ou uSb px (resto), pegando só amostras da camada que se move; vence a mais próxima */
"if(uSa+uSb>2.5){float n=clamp(ceil(max(uSa,uSb)/4.5),2.,4.);vec3 ac=vec3(0.);bool inA=abs(D-uDs)<uDt;"+
" for(int i=0;i<4;i++){if(float(i)>=n)break;float f=(float(i)+.5)/n-.5;vec3 cc=c;float dd=D;"+
"  if(uSa>.5){vec2 ua=vUv+vec2(f*uSa*uTx,0.);float da=lin(texture2D(tDepth,ua).x);if(abs(da-uDs)<uDt&&(da<dd||inA)){cc=texture2D(tColor,ua).rgb;dd=da;}}"+
"  if(uSb>.5){vec2 ub=vUv+vec2(f*uSb*uTx,0.);float db=lin(texture2D(tDepth,ub).x);if(abs(db-uDs)>=uDt&&(db<dd||!inA)){cc=texture2D(tColor,ub).rgb;dd=db;}}"+
"  ac+=cc;}c=ac/n;}"+
"float zl=D*.001;"+
"float coc=uF*uF*(D-uS)/(uN*D*(uS-uF));float rho=.5*coc*uK;float rr=(rho<0.?-1.:1.)*sqrt(rho*rho+uRho0*uRho0);rr=clamp(rr,-uCmax,uCmax);gl_FragColor=vec4(min(c,vec3(64.)),rr)*uW;}";
var FCP="precision highp float;uniform sampler2D tSrc;varying vec2 vUv;void main(){gl_FragColor=texture2D(tSrc,vUv);}";
var FT1="precision highp float;uniform sampler2D tSrc;uniform vec2 uTile;varying vec2 vUv;void main(){float m=0.;for(int j=0;j<4;j++)for(int i=0;i<4;i++){vec2 o=(vec2(float(i),float(j))-1.5)/4.*uTile;m=max(m,-textureLod(tSrc,vUv+o,1.).a);}gl_FragColor=vec4(m,0.,0.,1.);}";
var FT2="precision highp float;uniform sampler2D tTile;uniform vec2 uTexel;uniform int uK;varying vec2 vUv;void main(){float m=0.;for(int j=-10;j<=10;j++){if(j<-uK||j>uK)continue;for(int i=-10;i<=10;i++){if(i<-uK||i>uK)continue;"+
"float v=texture2D(tTile,vUv+vec2(float(i),float(j))*uTexel).r;float d=length(vec2(float(i),float(j)))*8.;if(v+8.>=d)m=max(m,v);}}gl_FragColor=vec4(m,0.,0.,1.);}";
var FF="precision highp float;uniform sampler2D tAcc,tTile;uniform vec2 uSize;uniform float uGain,uVg,uSg,uFloor,uX0,uSh,uSeed,uGs,uFilm,uBw,uBlades,uTremLen,uCmax,uSs;uniform int uN;uniform vec2 uTremDir;varying vec2 vUv;"+
"float h12(vec2 p){vec3 p3=fract(vec3(p.xyx)*.1031+uSeed*.0137);p3+=dot(p3,p3.yzx+33.33);return fract((p3.x+p3.y)*p3.z);}"+
"float gn(vec2 p,float s){return(h12(p+s)+h12(p*1.37+s+17.)-1.)*3.4;}"+
"float tone(float x){if(x<=uFloor*.5)return 0.;if(x<uX0)return x<uFloor?x*x/uFloor*.5:x;float t=(x-uX0)/(1.-uX0);return min(1.,uX0+(1.-uX0)*uSh*(t/(1.+t)));}"+
"float enc(float y){return y<=.0031308?12.92*y:1.055*pow(y,1./2.4)-.055;}"+
"void main(){const vec3 LW=vec3(.2126,.7152,.0722);vec2 px=vUv*uSize;vec4 c0=textureLod(tAcc,vUv,0.);float cc=c0.a;float R=min(max(abs(cc),texture2D(tTile,vUv).r),uCmax);vec3 col;"+
"float ign=fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))));"+
"if(R<.6&&uTremLen<.6){vec2 e=.3/uSize;col=(textureLod(tAcc,vUv+vec2(e.x,e.y*.4),0.).rgb+textureLod(tAcc,vUv+vec2(-e.x,-e.y*.4),0.).rgb+textureLod(tAcc,vUv+vec2(-e.x*.4,e.y),0.).rgb+textureLod(tAcc,vUv+vec2(e.x*.4,-e.y),0.).rgb)*.25;}"+
"else{float hw0=1.+.2*min(dot(c0.rgb,LW),24.);vec3 bgC=c0.rgb*hw0,fgC=vec3(0.);float bgW=hw0,fgW=0.,fgA=0.;float rc=max(abs(cc),.6);int nn=min(uN,8+int(R*1.5));float fn=float(nn);float sp=R*sqrt(3.14159/fn);float lod=max(0.,log2(max(sp*uSs,1.))-.35);float rot=ign*6.2831853;"+
" for(int i=0;i<64;i++){if(i>=nn)break;float fi=float(i)+.5;float r=R*sqrt(fi/fn);float a=fi*2.39996323+rot;if(uBlades>2.5){float sg=6.2831853/uBlades;float an=mod(a,sg)-sg*.5;r*=cos(3.14159265/uBlades)/cos(an);}"+
"  vec2 d=vec2(cos(a),sin(a))*r;vec2 off=d+uTremDir*uTremLen*(fract(fi*.61803399+ign)-.5);vec4 s=textureLod(tAcc,vUv+off/uSize,lod);float cs=s.a;float hw=1.+.2*min(dot(s.rgb,LW),24.);float dist=length(d);"+
"  if(cs<cc-1.&&cs<-.75){float rho=-cs;float cv=clamp(rho-dist+.5,0.,1.);fgC+=s.rgb*cv*hw;fgW+=cv*hw;fgA+=cv*R*R/(fn*max(rho*rho,.36));}"+
"  else{float rad=cs>cc?min(abs(cs),rc):abs(cs);float cv=clamp(rad-dist+.5,0.,1.);bgC+=s.rgb*cv*hw;bgW+=cv*hw;}}"+
" vec3 bg=bgC/bgW;vec3 fg=fgW>0.?fgC/fgW:bg;col=mix(bg,fg,clamp(fgA,0.,1.));}"+
"vec2 q=px-uSize*.5;float vv=uGain*(1.-uVg*dot(q,q)/dot(uSize*.5,uSize*.5));vec3 L=col*vv;if(uBw>.5)L=vec3(dot(L,LW));float lum=dot(L,LW);"+
"vec2 gp=floor(px/uGs);float sd=sqrt(uSg*uSg/.18*lum+uSg*uSg*.02+uFloor*uFloor*.05);"+
"if(uFilm>.5){float env=sqrt(lum>1.?0.:lum*(1.2-lum))*.6+.15;float n0=gn(gp,3.)*uSg*.9*env*1.25;L+=n0;}else{float n0=gn(px,1.)*sd;vec2 cp=floor(px*.5);L+=vec3(n0+gn(cp,5.)*.3*sd,n0,n0+gn(cp,8.)*.3*sd);}"+
"vec3 o=vec3(enc(tone(L.r)),enc(tone(L.g)),enc(tone(L.b)));o+=(h12(px+.5)-.5)/255.;gl_FragColor=vec4(o,1.);}";

function mkMat(frag,uni,extra){var m=new T.ShaderMaterial(Object.assign({vertexShader:PV,fragmentShader:frag,uniforms:uni,depthTest:false,depthWrite:false,transparent:false},extra||{}));return m}
function U(v){return{value:v}}
function iniciaR(){
 if(R)return;
 var cv=document.createElement("canvas");cv.width=64;cv.height=64;
 R=new T.WebGLRenderer({canvas:cv,antialias:false,alpha:false,depth:true,stencil:false,powerPreference:"high-performance",preserveDrawingBuffer:false});
 R.autoClear=false;R.setPixelRatio(1);R.outputColorSpace=T.LinearSRGBColorSpace;R.toneMapping=T.NoToneMapping;R.setClearColor(0x000000,1);
 R.shadowMap.enabled=true;R.shadowMap.type=T.PCFShadowMap;R.shadowMap.autoUpdate=false;
 HDR=R.extensions.has("EXT_color_buffer_float")||R.extensions.has("EXT_color_buffer_half_float");
 var g=new T.BufferGeometry();g.setAttribute("position",new T.BufferAttribute(new Float32Array([-1,-1,0,3,-1,0,-1,3,0]),3));
 QUAD=new T.Mesh(g,new T.MeshBasicMaterial());QUAD.frustumCulled=false;QCAM=new T.OrthographicCamera(-1,1,1,-1,0,1);
 MAT_.coc=mkMat(FA,{tColor:U(null),tDepth:U(null),uNear:U(.3),uFar:U(6000),uF:U(50),uN:U(2.8),uS:U(3000),uK:U(1),uRho0:U(0),uCmax:U(50),uW:U(1),uDs:U(0),uDt:U(1),uSa:U(0),uSb:U(0),uTx:U(1)},{blending:T.CustomBlending,blendEquation:T.AddEquation,blendSrc:T.OneFactor,blendDst:T.OneFactor,blendSrcAlpha:T.OneFactor,blendDstAlpha:T.OneFactor,blendEquationAlpha:T.AddEquation});
 MAT_.cp=mkMat(FCP,{tSrc:U(null)});
 MAT_.t1=mkMat(FT1,{tSrc:U(null),uTile:U(new T.Vector2(.1,.1))});
 MAT_.t2=mkMat(FT2,{tTile:U(null),uTexel:U(new T.Vector2(.1,.1)),uK:U(1)});
 MAT_.fin=mkMat(FF,{tAcc:U(null),tTile:U(null),uSize:U(new T.Vector2(64,64)),uGain:U(1),uVg:U(0),uSg:U(.01),uFloor:U(1e-4),uX0:U(.8),uSh:U(1.15),uSeed:U(1),uGs:U(1),uFilm:U(0),uBw:U(0),uBlades:U(0),uTremLen:U(0),uCmax:U(50),uSs:U(1),uN:U(16),uTremDir:U(new T.Vector2(1,0))});
 QUAD.material=MAT_.cp}
function passe(mat,alvo,limpa){QUAD.material=mat;R.setRenderTarget(alvo||null);if(limpa){R.setClearColor(0x000000,0);R.clear(true,false,false);R.setClearColor(0x000000,1)}R.render(QUAD,QCAM)}
function mkRT(w,h,op){return new T.WebGLRenderTarget(w,h,Object.assign({type:HDR?T.HalfFloatType:T.UnsignedByteType,format:T.RGBAFormat,minFilter:T.LinearFilter,magFilter:T.LinearFilter,depthBuffer:false,stencilBuffer:false,generateMipmaps:false},op||{}))}
function alocaRTs(rw,rh,W,H){
 var k=rw+"x"+rh+"x"+W+"x"+H+HDR;if(RTS&&RTS.k===k)return RTS;
 if(RTS)["cena","acc","mip","t1","t2"].forEach(function(n){RTS[n]&&RTS[n].dispose()});
 var dt=new T.DepthTexture(rw,rh);dt.type=T.UnsignedIntType;dt.format=T.DepthFormat;
 var tw=Math.ceil(W/8),th=Math.ceil(H/8);
 RTS={k:k,cena:mkRT(rw,rh,{depthBuffer:true,depthTexture:dt}),acc:mkRT(rw,rh),mip:mkRT(rw,rh,{generateMipmaps:true,minFilter:T.LinearMipmapLinearFilter}),t1:mkRT(tw,th),t2:mkRT(tw,th),tw:tw,th:th};return RTS}

/* ---------- câmera ---------- */
function camAjusta(cam,e,p,W,H,yaw,pitch){
 var fovH=C.fisica.fovH(p.sensor.w,p.focal)*D2R,asp=W/H;cam.aspect=asp;cam.fov=2*Math.atan(Math.tan(fovH/2)/asp)*R2D;cam.near=.3;cam.far=6000;cam.updateProjectionMatrix();
 cam.position.set(e.cam[0],e.cam[1],e.cam[2]);cam.rotation.set(pitch,-yaw,0,"YXZ");cam.updateMatrixWorld(true)}
var CAMERA=null;
function angAlvo(p,def,t,cam){var a=def.alvoPos(t,p.variante);return{yaw:Math.atan2(a.x,a.z),pit:Math.atan2(a.y,Math.hypot(a.x,a.z))}}

/* ---------- registro ---------- */
CE.registrar3d=function(id,def){
 if(!id||!def||typeof def.construir!=="function"||typeof def.alvoPos!=="function")throw new Error("registrar3d: precisa de id, construir(ctx) e alvoPos(t,variante)");
 def.id=id;CE.defs[id]=def;
 var p2=PUB2[id]||C.cena(id)||{};if(!PUB2[id]&&p2.id)PUB2[id]=p2;
 var vs=(def.variantes&&def.variantes.length?def.variantes:(p2.variantes||[{id:"padrao",nome:"Padrão",ev:def.ev}])).map(function(v){return{id:v.id,nome:v.nome||v.id,ev:v.ev!=null?v.ev:(def.ev!=null?def.ev:p2.ev)}});
 var pub={id:id,nome:def.nome||p2.nome||id,desc:def.desc||p2.desc||"",dica:def.dica||p2.dica||"",ev:def.ev!=null?def.ev:(p2.ev!=null?p2.ev:vs[0].ev),variantes:vs,duracao:def.duracao||p2.duracao||8,
  alvo:Object.assign({nome:"Alvo",dist:5,altura:1,largura:1},p2.alvo,def.alvo),fundo:Object.assign({dist:50},p2.fundo,def.fundo),velocidadeAlvo:def.velocidadeAlvo!=null?def.velocidadeAlvo:(p2.velocidadeAlvo||0),motor:"3d"};
 PUB3[id]=pub;if(!PUB2[id]&&!C.lista.some(function(x){return x.id===id}))C.lista.push(pub);
 /* definição-sombra no registro 2D: só serve para as métricas (norm/alvoPos) reutilizarem a física existente */
 C._reg["3d:"+id]={def:{id:"3d:"+id,alvoPos:def.alvoPos,camadas:[]},pub:Object.assign({},pub,{id:"3d:"+id})};
 sinc();return pub};

/* ---------- API pública (envolve a 2D) ---------- */
C.cena=function(id){for(var i=0;i<C.lista.length;i++)if(C.lista[i].id===id)return C.lista[i];return null};
C.metricas=function(o){var id=o&&o.cena;return usa3d(id)?metricas3d(o):C2.metricas(o)};
function metricas3d(o){var m=C2.metricas(Object.assign({},o,{cena:"3d:"+o.cena}));return m}
C.posicaoAlvo=function(id,tempo,vari){
 if(!usa3d(id))return C2.posicaoAlvo(id,tempo,vari);
 var a=CE.defs[id].alvoPos(+tempo||0,vari||PUB3[id].variantes[0].id);return{x:Math.atan2(a.x,a.z)*R2D/25,y:Math.atan2(a.y,Math.hypot(a.x,a.z))*R2D/18}};
/* posição do alvo na tela (0..1, y para baixo) para uma pose de câmera qualquer; só 3D */
C.telaAlvo=function(o){var id=o&&o.cena;if(!usa3d(id))return null;var m=metricas3d(o);return{x:m.alvo.pos.x/2+.5,y:.5-m.alvo.pos.y/2}};
C.render=function(cv,o){
 var id=o&&o.cena;if(!usa3d(id))return C2.render(cv,o);
 try{return render3d(cv,o)}catch(e){falha(e);return C2.render(cv,o)}};

/* ---------- renderização ---------- */
var _tmpv=new T.Vector3();
function render3d(cv,o){
 iniciaR();
 var gl=R.getContext(),PF=CE.perfil?{}:null,mk=function(n){if(PF){gl.finish();PF[n]=performance.now()}},t00=performance.now(),id=o.cena,def=CE.defs[id],W=cv.width|0,H=cv.height|0,m=metricas3d(o),pn=C._norm(Object.assign({},o,{cena:"3d:"+id})),sn=pn.sensor,F=pn.focal;
 var prev=(o.preview!=null?!!o.preview:pn.qualidade==="visor")||W*H<cfg.previewPx*.5;
 var e=entrada(id,pn.variante),res=e.res;mk('entrada');
 var k=W/sn.w;
 /* movimento: deslocamento do alvo durante a exposição (px) */
 var a0=def.alvoPos(pn.tempo-pn.t/2,pn.variante),a1=def.alvoPos(pn.tempo+pn.t/2,pn.variante);
 var dTot=Math.abs((a1.x/a1.z-a0.x/a0.z)*F*k),din=!!res.atualizar&&(PUB3[id].velocidadeAlvo>0||def.dinamica);
 var K=1;if(din&&dTot>1)K=cl(Math.ceil(Math.max(dTot*(1-pn.pan),dTot*pn.pan)/(prev?9:cfg.passoSub)),1,prev?cfg.subPrev:cfg.subFoto);
 var ss=(prev||K>1)?cfg.ssPrev:cfg.ss,rw=Math.max(8,Math.round(W*ss)),rh=Math.max(8,Math.round(H*ss)),rt=alocaRTs(rw,rh,W,H);
 if(SZ.w!==W||SZ.h!==H){R.setSize(W,H,false);SZ.w=W;SZ.h=H}
 if(!CAMERA)CAMERA=new T.PerspectiveCamera(50,1,.3,6000);
 var yaw0=pn.mira.x*25*D2R,pit0=pn.mira.y*18*D2R,tc=angAlvo(pn,def,pn.tempo);
 /* parâmetros do pós */
 var lente=sn.diag*.00018*Math.pow(4/pn.f,2)*(2-pn.nitidez),dif=C.fisica.difracao(pn.f),rho0=.5*Math.sqrt(lente*lente+dif*dif)*k,cmax=Math.max(8,cfg.cocMax*W);
 var foco=isFinite(pn.foco)?Math.min(pn.foco*1000,1e9):1e9;
 var mc=MAT_.coc.uniforms;mc.uNear.value=.3;mc.uFar.value=6000;mc.uF.value=F;mc.uN.value=pn.f;mc.uS.value=Math.max(foco,F*1.01);mc.uK.value=k;mc.uRho0.value=rho0;mc.uCmax.value=cmax;mc.uW.value=1/K;var spA=K>1?dTot*(1-pn.pan)*ss/(K-1):0,spB=K>1?dTot*pn.pan*ss/(K-1):0,tolS=Math.max(.6,.5*((PUB3[id].alvo&&PUB3[id].alvo.largura)||1))*1000;mc.uSa.value=spA;mc.uSb.value=spB;mc.uDt.value=tolS;mc.uTx.value=1/rw;
 var alvoAcc=K>1?rt.acc:rt.mip;
 R.setRenderTarget(alvoAcc);R.setClearColor(0x000000,0);R.clear(true,false,false);R.setClearColor(0x000000,1);
 for(var q=0;q<K;q++){
  var u=K>1?q/(K-1)-.5:0,tq=pn.tempo+u*pn.t,yaw=yaw0,pit=pit0;
  if(pn.pan>0&&K>1){var ta=angAlvo(pn,def,tq);yaw+=pn.pan*(ta.yaw-tc.yaw);pit+=pn.pan*(ta.pit-tc.pit)}
  if(res.atualizar)res.atualizar(tq,pn.variante);
  camAjusta(CAMERA,e,pn,W,H,yaw,pit);
  if(K>1){var as_=def.alvoPos(tq,pn.variante);_tmpv.set(e.cam[0]+as_.x,e.cam[1]+as_.y,e.cam[2]-as_.z).applyMatrix4(CAMERA.matrixWorldInverse);mc.uDs.value=-_tmpv.z*1000}
  if(q===0&&(!e.sombraOk||res.sombraDinamica))R.shadowMap.needsUpdate=true;   // sombras: uma vez por foto (só atualiza se algo se move)
  R.setRenderTarget(rt.cena);R.clear(true,true,false);R.render(e.scene,CAMERA);mk('cena');R.shadowMap.needsUpdate=false;e.sombraOk=true;
  mc.tColor.value=rt.cena.texture;mc.tDepth.value=rt.cena.depthTexture;passe(MAT_.coc,alvoAcc,false)}
 R.shadowMap.needsUpdate=false;
 if(K>1){MAT_.cp.uniforms.tSrc.value=rt.acc.texture;passe(MAT_.cp,rt.mip,false)}mk('coc');
 /* tiles do desfoque do primeiro plano */
 MAT_.t1.uniforms.tSrc.value=rt.mip.texture;MAT_.t1.uniforms.uTile.value.set(8/W,8/H);passe(MAT_.t1,rt.t1,false);
 MAT_.t2.uniforms.tTile.value=rt.t1.texture;MAT_.t2.uniforms.uTexel.value.set(1/rt.tw,1/rt.th);MAT_.t2.uniforms.uK.value=Math.min(10,Math.ceil(cmax/8)+1);passe(MAT_.t2,rt.t2,false);
 mk('tiles');
 /* passe final: desfoque + exposição + tom + ruído + vinheta + tremor */
 var film=sn.tipo==="filme",gain=Math.pow(2,m.expo),sg=C._sigmaMedio(pn)*(film?1.25:1),floor=Math.pow(2,-sn.dr+1),vg=pn.vinheta*cl((5.6-pn.f)/4.2,0,1)+.1,gs=film?Math.max(1,Math.round(pn.filme.grao*(pn.iso/400)*1.2)):1;
 var trem=m.borraTremorPx*W/1000,rr=C.util.rng(pn.semente*31+7),ang=rr()*6.2832,mf=MAT_.fin.uniforms;
 mf.tAcc.value=rt.mip.texture;mf.tTile.value=rt.t2.texture;mf.uSize.value.set(W,H);mf.uGain.value=gain;mf.uVg.value=vg;mf.uSg.value=sg;mf.uFloor.value=floor;mf.uX0.value=film?.5:.8;mf.uSh.value=film?1.02:1.15;
 mf.uSeed.value=(pn.semente%9973)+1;mf.uGs.value=gs;mf.uFilm.value=film?1:0;mf.uBw.value=(!pn.filme.cor&&film)?1:0;mf.uBlades.value=pn.lamelas>=3?pn.lamelas:0;
 mf.uTremLen.value=trem>.4?trem:0;mf.uTremDir.value.set(Math.cos(ang),-Math.sin(ang));mf.uCmax.value=cmax;mf.uSs.value=ss;mf.uN.value=prev?cfg.nPrev:cfg.nFoto;
 passe(MAT_.fin,null,false);mk('final');
 cv.getContext("2d").drawImage(R.domElement,0,0,W,H);mk('draw');
 /* posição do alvo no quadro (projeção exata) */
 camAjusta(CAMERA,e,pn,W,H,yaw0,pit0);var a=def.alvoPos(pn.tempo,pn.variante);_tmpv.set(e.cam[0]+a.x,e.cam[1]+a.y,e.cam[2]-a.z).project(CAMERA);
 m.alvo.pos={x:_tmpv.x,y:_tmpv.y};m.alvo.noQuadro=Math.abs(_tmpv.x)<=1&&Math.abs(_tmpv.y)<=1&&_tmpv.z<1;
 /* realces/sombras medidos (só na foto) */
 if(!prev){try{var d=cv.getContext("2d").getImageData(0,0,W,H).data,cA=0,cB=0,n=0;for(var i=1;i<d.length;i+=16){n++;if(d[i]>=250)cA++;else if(d[i]<=4)cB++}m.clipAlto=cA/n;m.clipBaixo=cB/n}catch(x){}}
 m.motor="3d";m._ms={total:performance.now()-t00,sub:K};if(PF){var ks=['entrada','cena','coc','tiles','final','draw'],pv=t00,o2={};ks.forEach(function(k){o2[k]=Math.round(PF[k]-pv);pv=PF[k]});m._ms.etapas=o2}return m}
CE._entradas=function(){return ENT};CE._camera=function(){return CAMERA};
CE.limpa=function(){ORDEM.slice().forEach(function(k){delete ENT[k]});ORDEM.length=0};
CE.Lote=Lote;CE.prim=prim;CE.util=U3;
})();
;(function(){
"use strict";
/* ===== Cena 3D: paisagem (diorama low-poly: marco de pedras a 3 m, lago espelhado, ilhas, floresta e montanhas em camadas) =====
   Mundo: câmera fixa em (0, 0,7, 0) olhando para -Z; água em y = -0,6. */
var E=window.CENAS3D;if(!E)return;
var YW=-0.6,CAM=[0,.7,0];
var SOL={dia:{dir:[-.2825,.6157,-.7357],cor:"#ffe0a8",inten:1.15},pordosol:{dir:[-.36,.17,-.92],cor:"#ff9a58",inten:1.3}};
function ambiente(v){var d=v!=="pordosol";return{
 sol:SOL[d?"dia":"pordosol"],
 hemi:d?{ceu:"#b4cdf0",chao:"#9d8a68",inten:.8}:{ceu:"#c4a0c0",chao:"#b08a70",inten:1},
 ceu:d?{topo:"#4a86cf",meio:"#8fbbe4",horizonte:"#f6e6cc",solRaio:1.5,brilho:.9,chao:"#d9cdb8",espelho:true,espelhoCor:"#bcd4e2"}
      :{topo:"#34377a",meio:"#c4668a",horizonte:"#ffb06a",solRaio:2,brilho:1.1,chao:"#c98a6a",espelho:true,espelhoCor:"#d9b6c0"},
 nevoa:d?{cor:"#ecdcc2",dens:.00023}:{cor:"#e6a279",dens:.0003},
 sombra:{centro:[0,0,-16],raio:46}}}
var P={
 dia:{capim:["#9cbc6c","#8db061","#acc77a","#80a45e"],seco:"#c9b87a",terra:"#b99c76",pedra:["#b9ae9f","#a39687","#c9bdab","#8f867b"],pedraM:["#9a9187","#7d756e","#aaa196"],
  flor:["#ffd44a","#fff4e0","#ff8fa3","#b79cff","#ffb35a"],pinho:["#3f6b4a","#4f7d52","#2f5a45","#5a8a55"],outono:["#e9903a","#f2b347","#d6602f","#f0c05a"],tronco:"#6b4a33",
  baixo:"#5f8068",medio:"#56738c",alto:"#7a86a8",neve:"#eef0f6",rocha:"#66749a",nuvem:"#fff8ee",parede:"#e0bd92",teto:"#b24d3c",madeira:"#8a6040"},
 pordosol:{capim:["#9aa55a","#86964f","#aeb363","#74883f"],seco:"#c19a62",terra:"#a88466",pedra:["#b39c92","#9a8579","#c4ab9c","#85766f"],pedraM:["#8d7a77","#6f6264","#9d8b86"],
  flor:["#ffb23c","#ffe2b0","#ff7f8f","#c590d8","#ff9a4a"],pinho:["#34574a","#3f6850","#284a42","#4a7452"],outono:["#e87f36","#f0a23f","#cc5030","#eeb050"],tronco:"#5e4033",
  baixo:"#5d7358",medio:"#58607a",alto:"#9a7f98",neve:"#f9cfc0",rocha:"#8a6f88",nuvem:"#ffd9c0",parede:"#e6b88a",teto:"#a8402f",madeira:"#7e5538"}};
function zs(U,x){return -10.5-2.6*U.fbm(x*.045+3,5.5,3,3)}
function hPerto(U,x,z){var d=z-zs(U,x);return -.66+.66*U.suave(-.4,3.2,d)+(U.fbm(x*.09,z*.09,4,3)-.5)*.5*U.suave(2,9,d)+Math.min(.5,Math.max(0,(d-12)*.04))}
function zs2(U,x){return -430+.00004*x*x+70*(U.fbm(x*.0021,2.2,6,3)-.5)}
function hFundo(U,x,z){var d=zs2(U,x)-z;if(d<0)return -.9+d*.003;
 var a=10*U.suave(0,260,d)+110*Math.pow(U.suave(120,1100,d),1.5)*(.45+U.fbm(x*.0016,z*.0016,8,3)*1.1);
 return YW+a+(U.fbm(x*.012,z*.012,9,3)-.5)*26*U.suave(40,500,d)}
function ilha(x,z,cx,cz,R,A){var r=Math.hypot(x-cx,(z-cz)*1.3)/R;return r>=1?-9:YW-.12+A*Math.pow(1-r*r,1.25)}
function hIlhas(U,x,z){return Math.max(ilha(x,z,-34,-112,40,5.2),ilha(x,z,42,-98,26,3.6),ilha(x,z,6,-215,38,4.4))}
function crista(U,x,z,L,zc,amp){var f=U.fbm(x*.00095+L*7.3,z*.001,20+L,4),r=Math.pow(1-Math.abs(2*f-1),1.1),big=.5+1*U.fbm(x*.00032+L,L*3.1,30+L,3),vx=(x/Math.abs(z)+.384)/.1;big*=1-.8*Math.exp(-vx*vx);
 var env=1-Math.pow(Math.min(1,Math.abs(z-zc)/560),2);return Math.max(YW-.2,amp*r*big*env-6)}

function gable(T){if(gable.g)return gable.g;var g=new T.BufferGeometry(),A=[-.5,0,.5,.5,0,.5,.5,1,0,-.5,0,.5,.5,1,0,-.5,1,0,.5,0,-.5,-.5,0,-.5,-.5,1,0,.5,0,-.5,-.5,1,0,.5,1,0,.5,0,.5,.5,0,-.5,.5,1,0,-.5,0,-.5,-.5,0,.5,-.5,1,0];
 g.setAttribute('position',new T.BufferAttribute(new Float32Array(A),3));return gable.g=g}
function construir(ctx){
 var T=ctx.T,U=ctx.util,v=ctx.variante==="pordosol"?"pordosol":"dia",Q=P[v],r=ctx.rng(4242),pick=function(a){return a[(r()*a.length)|0]},sc=ctx.cena;
 var capimA=Q.capim;
 /* --- terreno do primeiro plano (sombras) --- */
 var cor=function(x,y,z,ny){var d=z-zs(U,x);if(d<1.6)return Q.terra;if(d<3&&ny>.6)return Q.seco;var t=U.fbm(x*.15,z*.15,11,2);
  if(ny<.78)return Q.terra;return capimA[Math.min(3,(t*4.4)|0)]};
 var perto=ctx.lote(11);
 perto.grade(-36,6,36,-18,72,24,function(x,z){return hPerto(U,x,z)},cor,{jit:.55,oco:function(x,y){return y<YW-.02}});
 sc.add(perto.malha());
 var lados=ctx.lote(12);
 [[-420,-36],[36,420]].forEach(function(b){lados.grade(b[0],8,b[1],-30,Math.round((b[1]-b[0])/6),9,function(x,z){return hPerto(U,x,z)},cor,{jit:.4,oco:function(x,y){return y<YW-.02}})});
 sc.add(lados.malha({sombra:false}));
 /* --- pedras, cairn (alvo), flores e capim --- */
 var ped=ctx.lote(13),ge=ctx.prim("dodeca"),gi=ctx.prim("ico",0);
 var cx=.35,cz=-3,tp=hPerto(U,cx,cz),pedras=[[.52,.15,.5],[.42,.17,.4],[.32,.15,.3],[.23,.14,.22],[.15,.12,.14]],y=tp-.02;
 pedras.forEach(function(pe,i){var rot=r()*6,sx=pe[0]*.5,sy=pe[1]*.5;ped.add(ge,{p:[cx+(r()-.5)*.03*i,y+sy*.9,cz+(r()-.5)*.03*i],r:[(r()-.5)*.25,rot,(r()-.5)*.25],s:[sx*1.15,sy,sx]},Q.pedra[i%4],{jit:.07,face:.045});y+=sy*1.75});
 [[-1.7,-2.4,.55],[-2.6,-3.8,.8],[1.9,-2.1,.38],[2.8,-4.6,.62],[-.9,-5.2,.5],[4.6,-3.2,.9],[-5,-5.8,1.1],[1.2,-7.8,.7]].forEach(function(b,i){var h=hPerto(U,b[0],b[1]);
  ped.add(ge,{p:[b[0],h+b[2]*.28,b[1]],r:[r()*.4,r()*6,r()*.4],s:[b[2],b[2]*.62,b[2]*.85]},Q.pedraM[i%3],{jit:.12,face:.05,ao:.3})});
 /* rochas no lago */
 [[-4,-15,1.1],[7,-24,.9],[-12,-34,1.6],[18,-52,2.2],[2,-70,1.4]].forEach(function(b,i){ped.add(ge,{p:[b[0],YW+b[2]*.1,b[1]],r:[r(),r()*6,r()],s:[b[2],b[2]*.7,b[2]*.9]},Q.pedraM[i%3],{jit:.1,face:.05})});
 sc.add(ped.malha());
 var fl=ctx.lote(14),cs=ctx.prim("cone",3),cil=ctx.prim("cil",3),oc=ctx.prim("octa");
 for(var i=0;i<700;i++){var x=(r()-.5)*15+(r()<.35?(r()<.5?-8:8)*r():0),z=-.9-Math.pow(r(),1.25)*8.5,h=hPerto(U,x,z);if(Math.hypot(x-cx,z-cz)<.6||z<zs(U,x)+1.5)continue;
  var nb=2+((r()*3)|0),cg=pick(capimA);for(var q=0;q<nb;q++)fl.add(cs,{p:[x+(r()-.5)*.1,h-.01,z+(r()-.5)*.1],r:[(r()-.5)*.35,r()*6,(r()-.5)*.35],s:[.03,.07+r()*.2,.03]},cg,{vari:.05,face:.05});
  if(r()<.2+.15*(z<-2.5?1:0)){var fh=.1+r()*.16,col=pick(Q.flor);fl.add(cil,{p:[x,h,z],r:[0,0,0],s:[.006,fh,.006]},"#6d9a48",{vari:0,face:0});
   fl.add(oc,{p:[x,h+fh,z],r:[r()*.5,r()*6,0],s:[.03+r()*.015,.016,.03+r()*.015]},col,{vari:.03,face:.03})}}
 sc.add(fl.malha({sombra:false}));
 /* juncos na margem direita */
 var ju=ctx.lote(15);for(i=0;i<110;i++){var jx=3.5+r()*7.5,jz=zs(U,jx)-.3-r()*2.2;ju.add(cs,{p:[jx,YW-.1,jz],r:[(r()-.5)*.3,r()*6,(r()-.5)*.3],s:[.035,.9+r()*1.2,.035]},r()<.5?"#8a9a4a":"#a3ae5a",{vari:.04,face:.03})}
 sc.add(ju.malha({sombra:false}));
 /* --- ilhas: chalé, árvore de outono, pinheiros --- */
 var il=ctx.lote(21);
 il.grade(-120,-60,120,-260,80,66,function(x,z){return hIlhas(U,x,z)},function(x,y,z,ny){return y<YW+.5?Q.terra:(ny<.7?Q.terra:capimA[Math.min(3,(U.fbm(x*.2,z*.2,3,2)*4.4)|0)])},{jit:.4,oco:function(x,y){return y<YW-.03}});
 sc.add(il.malha());var tr=ctx.lote(22),ge2=ctx.prim("tronco",5,.55),co=ctx.prim("cone",6),cu=ctx.prim("cubo"),pr=ctx.prim("cil",3);
 function pinho(L,x,z,h,y0,far){var yb=y0==null?hIlhas(U,x,z):y0,cp=pick(Q.pinho);
  if(!far)L.add(ge2,{p:[x,yb-.1,z],s:[h*.035,h*.2,h*.035]},Q.tronco,{vari:.02,face:.03});
  for(var k=0;k<(far?2:3);k++){var w=h*(far?.32-k*.1:.3-k*.07);L.add(co,{p:[x,yb+h*((far?.1:.15)+k*(far?.3:.22)),z],r:[0,r()*6,0],s:[w,h*(far?.5:.42),w]},cp,{vari:.04,face:.05,ao:.38})}}
 function ilhaPinhos(cxx,czz,rad,n,hmin,hmax,evita){for(var k=0;k<n;k++){var a=r()*6.283,rr=Math.sqrt(r())*rad,x=cxx+Math.cos(a)*rr,z=czz+Math.sin(a)*rr*.75,h=hIlhas(U,x,z);if(h<YW+.6)continue;if(evita&&Math.hypot(x-evita[0],z-evita[1])<evita[2])continue;pinho(tr,x,z,hmin+r()*(hmax-hmin))}}
 ilhaPinhos(-34,-112,36,30,7,13,[-30,-96,13]);ilhaPinhos(42,-98,22,9,6,10,[42,-98,10]);ilhaPinhos(6,-215,34,26,9,17);
 /* árvore de destaque (outono) */
 var ax=42,az=-98,ay=hIlhas(U,ax,az);tr.add(ge2,{p:[ax,ay-.2,az],s:[.65,7,.65]},Q.tronco,{vari:0,ao:.3});
 [[0,9,0,5.2],[-3.3,7.2,.8,3.6],[3.1,7.6,-.9,3.8],[.4,11.2,.6,3.3],[-1.4,8.4,-2.6,3]].forEach(function(b,k){tr.add(ctx.prim("ico",1),{p:[ax+b[0],ay+b[1],az+b[2]],r:[r(),r()*6,0],s:[b[3],b[3]*.82,b[3]]},Q.outono[k%4],{jit:.35,face:.05,ao:.28})});
 /* chalé (telhado de duas águas feito à mão) */
 var hx=-30,hz=-96,hy=hIlhas(U,hx,hz)-.15,ya=.35,cy=Math.cos(ya),sy=Math.sin(ya);
 function loc(dx,dy,dz){return[hx+dx*cy+dz*sy,hy+dy,hz-dx*sy+dz*cy]}
 tr.add(cu,{p:[hx,hy,hz],r:[0,ya,0],s:[9,4.2,6.6]},Q.parede,{vari:0,face:.015,ao:.12});
 tr.add(gable(T),{p:loc(0,4.1,0),r:[0,ya,0],s:[10.6,3,8]},Q.teto,{vari:0,face:.02});
 tr.add(cu,{p:loc(2.4,4.8,-1),r:[0,ya,0],s:[1,2.6,1]},"#7a5a4a",{vari:0});
 tr.add(cu,{p:loc(-2,.05,3.3),r:[0,ya,0],s:[1.3,2.4,.2]},"#5a3b2a",{vari:0,face:0});
 [1.4,3.3].forEach(function(o){tr.add(cu,{p:loc(o,1.3,3.3),r:[0,ya,0],s:[1,1.2,.2]},"#fff0b8",{vari:0,face:0})});
 /* cais */
 tr.add(cu,{p:[hx+1.5,YW+.45,hz+14],r:[0,.12,0],s:[2.2,.22,16]},Q.madeira,{vari:.02,face:.03});
 for(i=0;i<5;i++)tr.add(ctx.prim("cil",4),{p:[hx+.6+(i%2)*1.8+.16*i,YW-.6,hz+8+i*3.2],s:[.18,1.1,.18]},Q.tronco,{vari:0});
 sc.add(tr.malha());
 var ilhasMesh=il.malha({sombra:false});
 /* --- floresta e colinas do fundo --- */
 var fd=ctx.lote(31),fcor=function(x,y,z,ny){var f=U.fbm(x*.01,z*.01,5,2);if(y>60)return f>.5?Q.alto:Q.medio;return f>.55?Q.baixo:Q.medio};
 fd.grade(-7000,-150,7000,-1790,175,30,function(x,z){return hFundo(U,x,z)},function(x,y,z,ny){if(y>90)return Q.alto;return fcor(x,y,z,ny)},{jit:.5,face:.035,oco:function(x,y){return y<YW-.05}});
 var fdM=fd.malha({sombra:false,recebe:false});sc.add(fdM);
 var fl2=ctx.lote(32);var nf=0;for(i=0;i<5200&&nf<720;i++){var tx=(r()-.5)*2600*(r()<.7?1:3),tz=-(450+Math.pow(r(),1.2)*650);if(Math.abs(tx)>5600)continue;var th=hFundo(U,tx,tz);if(th<YW+2||th>110)continue;if(U.fbm(tx*.01,tz*.01,5,2)<.4&&r()<.7)continue;nf++;
  pinho(fl2,tx,tz,16+r()*18,th-.5,true)}
 var arvM=fl2.malha({sombra:false,recebe:false});sc.add(arvM);
 /* --- montanhas em camadas --- */
 var mont=[];
 [[-2350,560,1],[-3350,820,2],[-4400,1080,3]].forEach(function(L,k){[[-16000,-6500],[6500,16000]].forEach(function(b){var mg=ctx.lote(60+k);mg.grade(b[0],L[0]+570,b[1],L[0]-570,24,6,function(x,z){return crista(U,x,z,L[2],L[0],L[1])},function(x,y,z,ny){var t=y/L[1];if(t>.62)return Q.neve;return t>.34?Q.alto:Q.rocha},{jit:.5,face:.06});var mm=mg.malha({sombra:false,recebe:false});mont.push(mm);sc.add(mm)})});
 [[-2350,560,1],[-3350,820,2],[-4400,1080,3]].forEach(function(L,k){var mg=ctx.lote(40+k);
  mg.grade(-6500,L[0]+570,6500,L[0]-570,200,10,function(x,z){return crista(U,x,z,L[2],L[0],L[1])},function(x,y,z,ny){var t=y/L[1];if(y<60)return Q.baixo;if(t>.62+.1*U.ruido(x*.004,z*.004,7))return Q.neve;if(t>.34)return ny>.62?Q.rocha:Q.alto;return ny>.7?Q.medio:Q.rocha},{jit:.5,face:.075});
  var mm=mg.malha({sombra:false,recebe:false});mont.push(mm);sc.add(mm)});
 /* --- nuvens --- */
 var nu=ctx.lote(50),nb=ctx.prim("ico",1);
 for(i=0;i<9;i++){var nx=(r()-.5)*7000,nz=-(2600+r()*2000),ny=520+r()*620,ns=180+r()*180;for(var k=0;k<5;k++)nu.add(nb,{p:[nx+(k-2)*ns*.75,ny+(k%2)*ns*.12,nz+(r()-.5)*ns],r:[0,r()*6,0],s:[ns*(.7+r()*.5),ns*.3,ns*.55]},Q.nuvem,{vari:0,face:.03,ao:.5})}
 var nuM=nu.malha({sombra:false,recebe:false});sc.add(nuM);
 /* --- lago: reflexos espelhados + água --- */
 [ilhasMesh,fdM,arvM].concat(mont).forEach(function(m){sc.add(ctx.espelhar(m,YW,.92))});
 sc.add(ilhasMesh);
 sc.add(ctx.agua({x0:-20000,x1:20000,z0:-6000,z1:-8,y:YW,cor:v==="dia"?"#3d7c9d":"#59477a",alpha:v==="dia"?.34:.4}));
 return{}}

E.registrar3d("paisagem",{
 variantes:[{id:"dia",nome:"Dia",ev:15},{id:"pordosol",nome:"Pôr do sol",ev:11}],
 camera:{pos:CAM},ambiente:ambiente,construir:construir,
 /* marco de pedras: 3 m à frente, base no chão (câmera a 0,7 m) */
 alvoPos:function(t,v){return{x:.35,y:hPerto(E.util,.35,-3)+.4-CAM[1],z:3}}
});
})();
;(function(){
"use strict";
/* ===== Cena 3D: retrato (pessoa low-poly a 2,5 m num parque; folhagem e luzinhas a 8-30 m viram bokeh) =====
   Mundo: câmera fixa em (0, 1,5, 0) olhando para -Z; pessoa em (0, 0, -2,5) de frente para a câmera. */
var E=window.CENAS3D;if(!E)return;
var CAM=[0,1.5,0],ZP=-2.5,OLHO={x:.033,y:1.585};
var PI=Math.PI;
function ambiente(){return{
 sol:{dir:[-.5,.27,-.82],cor:"#ffcf8f",inten:1.5},
 fill:{dir:[.5,.45,.75],cor:"#fff1dc",inten:.55},
 hemi:{ceu:"#bdd0ea",chao:"#a39060",inten:.62},
 ceu:{topo:"#7ea6d6",meio:"#cddbe4",horizonte:"#fbe2b4",solRaio:1.8,brilho:1.2,chao:"#b9a678"},
 nevoa:{cor:"#f1dcb8",dens:.006},
 sombra:{centro:[0,0,-7],raio:20,normalBias:.03}}}
var V=["#7fae5a","#9cc26a","#5e9a55","#c8d77a","#3f7a4e","#b0cf6c","#6fa860"],TR="#6d4c3a";
function construir(ctx){
 var T=ctx.T,U=ctx.util,r=ctx.rng(777),sc=ctx.cena,pick=function(a){return a[(r()*a.length)|0]};
 var ico1=ctx.prim("ico",1),ico2=ctx.prim("ico",2),ico0=ctx.prim("ico",0),cil=ctx.prim("cil",8),tro=ctx.prim("tronco",8,.8),cubo=ctx.prim("cubo"),cone=ctx.prim("cone",6),oct=ctx.prim("octa");
 /* --- chão: gramado com trilha curva --- */
 var camB=function(z){return Math.sin(z*.11)*1.3+Math.sin(z*.04)*2},camX=function(z){return camB(z)-camB(ZP)};
 var chao=ctx.lote(1);
 chao.grade(-45,8,45,-60,45,34,function(x,z){return .08*(U.fbm(x*.2,z*.2,3,2)-.5)+Math.max(0,(Math.abs(x)-12)*.015)},function(x,y,z,ny){var d=Math.abs(x-camX(z));
  if(d<1.25)return U.ruido(x*3,z*3,4)>.5?"#f0dfb8":"#e8d4aa";if(d<1.7)return "#b9c47a";return pick(["#a3c46f","#98bb68","#b0cd78","#8fb463"])},{jit:.55,face:.04});
 sc.add(chao.malha());
 /* --- árvores em arco, moita e muro de folhagem ao fundo --- */
 var ar=ctx.lote(2),moitas=ctx.lote(3);
 function arvore(L,x,z,h,folha){var cx=camX(z)*0;L.add(tro,{p:[x,0,z],s:[h*.032,h*.55,h*.032]},TR,{vari:.02,ao:.3});
  for(var k=0;k<5;k++){var a=r()*6.283,rr=h*.12*r(),s=h*(.15+r()*.09);L.add(ico1,{p:[x+Math.cos(a)*rr,h*(.62+k*.1+r()*.05),z+Math.sin(a)*rr],r:[r(),r()*6,0],s:[s,s*.85,s]},folha?folha[k%folha.length]:pick(V),{jit:.2,face:.05,ao:.22})}}
 for(var i=0;i<34;i++){var an=(-112+224*(i+r()*.8)/34)*PI/180,rad=9+r()*9,x=Math.sin(an)*rad,z=-Math.cos(an)*rad;if(Math.abs(x-camX(z))<2.6&&z>-20)continue;arvore(ar,x,z,5+r()*4)}
 for(i=0;i<260;i++){an=(-120+240*r())*PI/180;rad=15+r()*20;var bx=Math.sin(an)*rad,bz=-Math.cos(an)*rad,bs=1.1+r()*2.6;ar.add(ico1,{p:[bx,bs*.6+r()*6.5,bz],r:[r(),r()*6,0],s:[bs,bs*.8,bs]},pick(V),{jit:.2,face:.06,ao:.25})}
 for(i=0;i<46;i++){an=(-115+230*r())*PI/180;rad=7+r()*9;bx=Math.sin(an)*rad;bz=-Math.cos(an)*rad;if(Math.abs(bx)<3.4||Math.abs(bx-camX(bz))<2.2)continue;bs=.4+r()*.5;moitas.add(ico1,{p:[bx,bs*.5,bz],r:[r(),r()*6,0],s:[bs*1.3,bs*.8,bs*1.1]},pick(V),{jit:.18,face:.06,ao:.35})}
 /* flores no gramado */
 for(i=0;i<170;i++){var fx=(r()-.5)*20,fz=-1-r()*18;if(Math.abs(fx-camX(fz))<1.9||Math.hypot(fx,fz-ZP)<.7)continue;moitas.add(oct,{p:[fx,.07,fz],r:[0,r()*6,0],s:[.05,.025,.05]},pick(["#ffd54a","#fff4e0","#ff9fb2","#c9a8ff"]),{vari:.02})}
 sc.add(ar.malha({sombra:true}));sc.add(moitas.malha());
 /* banco e postes */
 var ob=ctx.lote(4),bx0=-2.7+camX(-6)*.0,bz0=-6.4;
 ob.add(cubo,{p:[bx0,.42,bz0],s:[1.5,.06,.45]},"#b7835a",{vari:.02});ob.add(cubo,{p:[bx0,.72,bz0-.24],r:[-.15,0,0],s:[1.5,.4,.05]},"#b7835a",{vari:.02});
 [-.65,.65].forEach(function(o){ob.add(cubo,{p:[bx0+o,0,bz0],s:[.06,.45,.4]},"#4a4a52",{vari:0})});
 var lampadas=[],lamp=function(x,z,h){ob.add(cil,{p:[x,0,z],s:[.045,h,.045]},"#3d3f48",{vari:0});ob.add(cil,{p:[x,h,z],s:[.12,.05,.12]},"#3d3f48",{vari:0});lampadas.push([x,h+.14,z,.11,9])};
 lamp(-4.4,-9.5,3.2);lamp(5.2,-13.5,3.6);lamp(-8.5,-17,3.6);lamp(10,-21,4);lamp(2.4,-26,4);
 sc.add(ob.malha());
 /* --- luzes: lâmpadas e varais (emissivas, HDR: viram discos de bokeh) --- */
 for(i=0;i<5;i++){var x0=-16+i*7+r()*3,z0=-15-r()*12,x1=x0+8+r()*3,z1=z0-1-r()*3,hh=3.4+r()*1.2,n=12;for(var k=0;k<=n;k++){var u=k/n;lampadas.push([x0+(x1-x0)*u,hh-.9*Math.sin(u*PI)*1.0,z0+(z1-z0)*u,.05+r()*.025,5+r()*4])}}
 for(i=0;i<46;i++){an=(-95+190*r())*PI/180;rad=9+r()*20;lampadas.push([Math.sin(an)*rad,1.4+r()*4.2,-Math.cos(an)*rad,.05+r()*.05,5+r()*5])}
 for(i=0;i<34;i++)lampadas.push([(r()-.5)*11,.9+r()*3.3,-(9+r()*13),.05+r()*.05,5+r()*5]);
 for(i=0;i<2;i++){var xa=-6+i*3,za=-8.5-i*2.2,n2=14;for(k=0;k<=n2;k++){var u2=k/n2;lampadas.push([xa+u2*9,2.9-.7*Math.sin(u2*PI)+i*.3,za-u2*1.5,.04,7])}}
 var k;var lg=new T.SphereGeometry(1,6,4);ctx._geos.push(lg);
 var cols=["#ffe2a8","#fff4d8","#ffc98a","#ffe9b8"],mats={};
 lampadas.forEach(function(L,k){var c=cols[k%4],M=mats[c+L[4]|0]||(mats[c+L[4]|0]=new T.MeshBasicMaterial({color:new T.Color(c).multiplyScalar(L[4]),fog:false}));var m=new T.Mesh(lg,M);m.position.set(L[0],L[1],L[2]);m.scale.setScalar(L[3]);sc.add(m)});
 /* folhagem de primeiro plano, bem perto (borrada: dá profundidade) */
 var fp=ctx.lote(5);
 [[-.95,2.05,-1.1,.5],[-.62,2.4,-1.6,.55],[.95,2.2,-1.3,.5],[1.3,1.7,-1.5,.55],[-1.5,.5,-1.4,.5],[1.55,.55,-1.7,.55],[.55,2.55,-1.9,.5]].forEach(function(b){for(var k=0;k<4;k++)fp.add(ico1,{p:[b[0]+(r()-.5)*.5,b[1]+(r()-.5)*.35,b[2]-r()*.35],r:[r(),r()*6,0],s:[b[3]*(.5+r()*.6),b[3]*.38,b[3]*.5]},pick(V),{jit:.2,face:.05})});
 sc.add(fp.malha({sombra:false}));
 /* --- a pessoa --- */
 var P=ctx.lote(9),pele="#eeb897",peleS="#dca07e",cab=["#6f4126","#7f4d2c","#5b331e","#93603a"],X=0,Z=ZP;
 var headC=[X,1.6,Z],hx=.082,hy=.106,hz=.092;
 function superf(x,y){var u=x/hx,v=(y-headC[1])/hy,q=1-u*u-v*v;return q>0?Z+Math.sqrt(q)*hz:Z}
 /* pernas, sapatos, tronco, pescoço, braços */
 var SW="#ee775f",SW2="#e8705a";
 [-1,1].forEach(function(s){P.add(cil,{p:[X+s*.095,.09,Z],s:[.07,.9,.07]},"#3f567c",{vari:0,face:.015});P.add(cubo,{p:[X+s*.095,0,Z+.04],s:[.1,.09,.26]},"#f1ece0",{vari:0});
  P.add(cil,{p:[X+s*.218,1.12,Z],r:[0,0,s*.06],s:[.05,.29,.05]},SW2,{vari:0,face:.025});
  P.add(cil,{p:[X+s*.224,1.12,Z],r:[PI-.5,0,0],s:[.043,.28,.043]},SW2,{vari:0,face:.025});
  P.add(cil,{p:[X+s*.224,.89,Z+.125],r:[PI-.5,0,0],s:[.047,.035,.047]},"#f3e3c3",{vari:0});
  P.add(ico1,{p:[X+s*.224,.855,Z+.15],s:[.04,.045,.045]},pele,{vari:0,face:.02});
  P.add(ico1,{p:[X+s*.198,1.392,Z],s:[.06,.052,.058]},SW,{vari:0,face:.02})});
 P.add(ctx.prim("tronco",8,1.3),{p:[X,.96,Z],s:[.15,.46,.095]},SW,{vari:0,face:.02,ao:.25});
 P.add(cil,{p:[X,.93,Z],s:[.172,.035,.106]},"#f3e3c3",{vari:0,face:.01});
 P.add(ico2,{p:[X,1.395,Z],s:[.195,.068,.11]},SW,{vari:0,face:.02});
 P.add(cil,{p:[X,1.38,Z],s:[.045,.14,.045]},peleS,{vari:0});
 P.add(cil,{p:[X,1.425,Z],s:[.09,.065,.09]},"#f3e3c3",{vari:0,face:.03});[-1,1].forEach(function(q){P.add(ico1,{p:[X+q*.045,1.44,Z+.07],s:[.055,.04,.045]},q>0?"#f3e3c3":"#e9d6b0",{vari:0,face:.03})});
 /* cabeça, orelhas, bochechas */
 P.add(ico2,{p:headC,r:[0,.3,0],s:[hx,hy,hz]},pele,{vari:0,face:.012});
 [-1,1].forEach(function(s){P.add(ico1,{p:[X+s*.083,1.595,Z-.005],s:[.012,.026,.02]},peleS,{vari:0});P.add(ico0,{p:[X+s*.048,1.545,superf(X+s*.048,1.545)-.004],s:[.021,.013,.008]},"#f29b8c",{vari:0,face:.01})});
 /* olhos (brancos + íris + brilho), sobrancelhas, nariz, boca */
 [-1,1].forEach(function(s){var ex=X+s*.033,ey=OLHO.y,ez=superf(ex,ey);if(s>0)ex=OLHO.x;ez=superf(ex,ey);
  P.add(ico1,{p:[ex,ey,ez-.001],s:[.0145,.0105,.008]},"#fbf6ee",{vari:0,face:0});P.add(ico1,{p:[ex,ey-.0005,ez+.0038],s:[.0085,.0085,.0042]},"#3b5a3a",{vari:0,face:0});
  P.add(ico0,{p:[ex,ey-.0005,ez+.0078],s:[.0043,.0043,.002]},"#0d0d10",{vari:0,face:0});P.add(ico0,{p:[ex+.0035,ey+.0035,ez+.0088],s:[.0022,.0022,.0014]},"#ffffff",{vari:0,face:0});
  P.add(cubo,{p:[ex,ey+.0165,ez+.0005],r:[0,0,s*.12],s:[.022,.0035,.006]},"#3a2314",{vari:0,face:0});
  P.add(cubo,{p:[ex,ey+.034,ez-.002],r:[0,0,s*.18],s:[.03,.005,.008]},cab[2],{vari:0,face:0})});
 P.add(cone,{p:[X,1.571,superf(X,1.56)-.004],r:[1.2,0,0],s:[.0105,.03,.0105]},peleS,{vari:0,face:.01});
 P.add(cubo,{p:[X,1.535,superf(X,1.535)-.002],s:[.034,.0045,.006]},"#c4574c",{vari:0,face:0});
 /* cabelo: massa atrás, franja e mechas */
 P.add(ico2,{p:[X,1.585,Z-.068],r:[0,.2,0],s:[.116,.13,.1]},cab[0],{jit:.012,face:.05,ao:.1});
 P.add(ico2,{p:[X,1.66,Z-.012],r:[0,.2,0],s:[.1,.07,.1]},cab[3],{jit:.012,face:.05});
 for(i=0;i<7;i++){var fx2=-.075+i*.025;P.add(ico0,{p:[X+fx2,1.684-Math.abs(fx2)*.2,Z+.05-Math.abs(fx2)*.2],r:[r()*.5,r()*6,r()*.5],s:[.03,.018,.03]},pick(cab),{vari:0,face:.03})}
 [-1,1].forEach(function(s){P.add(cone,{p:[X+s*.093,1.665,Z+.004],r:[PI,0,s*.06],s:[.024,.1,.028]},cab[1],{vari:0,face:.04})});
 sc.add(P.malha());
 return{}}

E.registrar3d("retrato",{
 camera:{pos:CAM},ambiente:ambiente,construir:construir,
 alvoPos:function(){return{x:OLHO.x,y:OLHO.y-CAM[1],z:-ZP}}
});
})();
;(function(){
"use strict";
/* ===== Cena 3D: urbana (rua de cidade na hora dourada; pedestre de casaco vermelho a 9,5 m numa faixa de pedestres, café de esquina ao fundo,
   carros parados, árvores, postes e semáforo; a rua foge para o fundo na névoa). Gerador comum em 13-cenas3d-4a-cidade.js.
   Mundo: câmera fixa em (0, 1,6, 0) olhando para -Z; avenida de 9,2 m (x -4,6..4,6), calçadas até |x| = 7, cruzamento em z -13,5..-20,5. ===== */
var E=window.CENAS3D;if(!E)return;
var PI=Math.PI,PI2=Math.PI/2,CAM=[0,1.6,0],ZP=-9.5,ZC0=-13.5,ZC1=-20.5;
var FAC=["#e9c9a0","#d98f7a","#c8d4b0","#a9bfca","#e6b866","#bba7c8","#f0dcbc","#c98f6a","#d9a69a","#9fb9a8"];
var NOMES=["PADARIA","LIVROS","FLORES","HOTEL","BAR","DISCOS","PIZZA","CINEMA"],VERDES=["#7fae5a","#9cc26a","#5e9a55","#b0cf6c","#6fa860"];
function ambiente(){return{
 sol:{dir:[.4,.38,.83],cor:"#ffc784",inten:1.4},
 hemi:{ceu:"#aac8f0",chao:"#b0936a",inten:.72},
 ceu:{topo:"#5a8fd0",meio:"#b6cde0",horizonte:"#f6dfb9",solRaio:2,brilho:1,chao:"#e8d6b4"},
 nevoa:{cor:"#f1dcbc",dens:.0032},
 sombra:{centro:[0,0,-20],raio:50,normalBias:.03}}}
function construir(ctx){
 var K=window.CIDADE3D,T=ctx.T,k=K.kit(ctx,310,false),r=k.r,g=k.g,sc=ctx.cena,C=k.C;
 var OF={pal:FAC,nomes:NOMES,roofC:["#b5604a","#a8553f","#8f5a48"]};
 K.rua(k,{zc0:ZC0,zc1:ZC1,zp:ZP,fim:null});
 /* quarteirões: direita (z 28..-11,1 | -22,9..-430) e esquerda */
 [1,-1].forEach(function(l){K.fila(k,l,28,ZC0+2.4,OF);});
 /* café de esquina (direita) e livraria (esquerda), de frente para a câmera na esquina do cruzamento */
 var cafe={cx:12.5,cz:ZC1-2.4-6,sx:11,sz:12,h:7.8,cor:"#f0dcbc",f:["R","F"],H0:4,tel:true,roofC:"#b5604a"};
 K.predio(k,cafe);
 var fF=K.frame(cafe,"F"),fR=K.frame(cafe,"R");
 K.loja(k,fF,7.5,14.3,{nome:"CAF\u00c9",aw:"#b3322a",txt:"#ffe08a",vit:"#f3dca8",placa:"#2a2430"});
 K.loja(k,fR,cafe.cz-5.5,cafe.cz+5.2,{nome:"CAF\u00c9",aw:"#b3322a",txt:"#ffe08a"});
 var lib={cx:-12.5,cz:ZC1-2.4-5,sx:11,sz:10,h:12.5,cor:"#a9bfca",f:["L","F"],H0:4};
 K.predio(k,lib);K.loja(k,K.frame(lib,"F"),-13.8,-7.6,{nome:"LIVROS",aw:"#2c6a8f"});
 K.fila(k,1,ZC1-2.4-12,-430,OF);K.fila(k,-1,ZC1-2.4-10,-430,OF);
 /* mesas do café na calçada: tampo + guarda-sol */
 [[9.2,-21.6],[12.4,-21.7],[11,-23.2]].forEach(function(m,i){if(m[1]<-22.8)return;C.add(g.cil,{p:[m[0],.15,m[1]],s:[.4,.74,.4]},"#4a3a2e",{vari:0});C.add(g.cil,{p:[m[0],.88,m[1]],s:[.55,.05,.55]},"#e8dcc4",{vari:0});
  [[-.7,0],[.7,0],[0,.7]].forEach(function(c){C.add(g.cubo,{p:[m[0]+c[0],.15,m[1]+c[1]],s:[.38,.45,.38]},i%2?"#2c6a8f":"#b3322a",{vari:.02})});
  C.add(g.cil,{p:[m[0],.15,m[1]],s:[.04,2.3,.04]},"#d8d0c0",{vari:0});C.add(g.cone,{p:[m[0],2.2,m[1]],s:[1.5,.5,1.5]},i%2?"#f2ead6":"#e0a23a",{vari:0,face:.02})});
 /* postes, árvores, semáforo, placas */
 [[-4.95,-3],[-4.95,-24],[-4.95,-48],[-4.95,-80],[-4.95,-120],[4.95,-30],[4.95,-60],[4.95,-95],[4.95,-140]].forEach(function(p){K.poste(k,p[0],p[1],p[0]>0?1:-1,6.4)});
 K.poste(k,4.95,-1.5,1,6.4);
 [[-6,-8],[-6,-30],[-6,-42],[-6,-56],[-6,-72],[-6,-90],[6,-5.5],[6,-26],[6,-38],[6,-52],[6,-68],[6,-86],[6,-105],[-6,-110]].forEach(function(p){K.arvore(k,p[0],p[1],4.4+r()*1.4,VERDES)});
 K.semaforo(k,5.6,-12.2,1,[1.4,3.0],0);K.semaforo(k,-5.6,-21.2,-1,[1.4,3.0],0);
 [[-5.2,-6.5,"P","#2a5aa8"],[5.2,-17,"P","#2a5aa8"]].forEach(function(s){C.add(g.cil,{p:[s[0],.15,s[1]],s:[.04,2.3,.04]},"#555a62",{vari:0});C.add(g.cil,{p:[s[0],2.1,s[1]],r:[PI2,0,0],s:[.3,.04,.3]},s[3],{vari:0});K.texto(k,C,s[2],{ry:0,pt:function(t,e){return[s[0]+t,s[1]+.07+e]}},0,0,2.0,.3,"#ffffff")});
 /* carros: estacionados e na avenida */
 [[-3.65,-5.8,PI,"#3b6ea5"],[-3.65,-27,PI,"#e0b13a"],[-3.65,-33.5,PI,"#d8d4cc"],[-3.65,-50,PI,"#a8402f"],[3.65,-30,0,"#6d7f5a"],[3.65,-45,0,"#2c3a52"],
  [1.35,-25,0,"#c63a32"],[1.35,-40,0,"#e8e2d4"],[1.35,-57,0,"#3b6ea5"],[-1.35,-30,PI,"#d8d4cc"],[-1.35,-47,PI,"#e0b13a"],[-1.35,-66,PI,"#2c3a52"]].forEach(function(c){K.carro(k,{x:c[0],z:c[1],a:c[2],cor:c[3]})});
 K.carro(k,{x:3.65,z:-4.6,a:0,cor:"#a9d0c0",van:true});
 /* pedestres */
 K.pessoa(k,{x:1.1,z:ZP,ry:.95,casaco:"#d0312b",calca:"#2d3140",pele:"#e0b48c",cabelo:"#3a2418",passo:.3,bolsa:"#6b4a2a",cache:"#f1e6c8"});
 K.pessoa(k,{x:-2.3,z:ZP+.4,ry:-1.2,casaco:"#3b6aa0",calca:"#3a3a40",pele:"#8a5a3a",cabelo:"#1a1410",passo:.3});
 K.pessoa(k,{x:5.8,z:-7,ry:.2,casaco:"#6a8a4a",calca:"#333844",pele:"#c88a60",cabelo:"#4a3020",passo:.25});
 K.pessoa(k,{x:-5.9,z:-11,ry:PI-.2,casaco:"#c98a2a",calca:"#2b2b30",pele:"#e0b48c",cabelo:"#5a3a22",passo:.25});
 K.pessoa(k,{x:8.6,z:-21.4,ry:-.4,casaco:"#5a4a7a",calca:"#2b2b30",pele:"#d9a07a",cabelo:"#2a1a10",passo:0});
 /* cones de obra no primeiro plano */
 [[-.9,-4.4],[-1.5,-5.0]].forEach(function(p){C.add(g.cubo,{p:[p[0],0,p[1]],s:[.4,.04,.4]},"#2b2b30",{vari:0});C.add(g.tro,{p:[p[0],.04,p[1]],s:[.19,.62,.19]},"#e8661e",{vari:.01});C.add(g.tro,{p:[p[0],.3,p[1]],s:[.14,.1,.14]},"#f2ead6",{vari:0})});
 /* torres ao fundo e nuvens */
 K.torres(k,{z0:-330,z1:-800,n:46,largura:800,cores:["#b8c3d2","#a7b4c6","#c4cad6","#9fb0c4"],hmin:50,hmax:120});
 k.fim();
 var nu=ctx.lote(900),nb=ctx.prim("ico",1);
 for(var i=0;i<12;i++){var nx=(r()-.5)*5200,nz=-(2600+r()*1600),ny=700+r()*700,ns=200+r()*220;for(var q=0;q<5;q++)nu.add(nb,{p:[nx+(q-2)*ns*.75,ny+(q%2)*ns*.12,nz+(r()-.5)*ns],r:[0,r()*6,0],s:[ns*(.7+r()*.5),ns*.28,ns*.55]},k.pick(["#fff3df","#ffe8cf","#fbeee0"]),{vari:0,face:.03,ao:.45})}
 sc.add(nu.malha({sombra:false,recebe:false,material:new T.MeshBasicMaterial({vertexColors:true,fog:false})}));
 return{}}

E.registrar3d("urbana",{
 camera:{pos:CAM},ambiente:ambiente,construir:construir,
 alvoPos:function(){return{x:1.1,y:-.7,z:9.5}}
});
})();
;(function(){
"use strict";
/* ===== Cenas 3D: gerador de cidade compartilhado (urbana de dia e noturna) -> window.CIDADE3D =====
   Só funções; nada é construído aqui. As cenas chamam CIDADE3D dentro de construir(ctx), então a ordem de carregamento não importa.
   Convenções: câmera em (0,1.6,0) olhando para -Z; rua ao longo de Z; fachadas: "R" (prédio à direita, olha para -x), "L" (à esquerda, olha para +x),
   "F" (fachada de topo, olha para +z). Em cada fachada, t = coordenada tangente no sentido de leitura (esquerda->direita para quem olha). */
var T3=window.T3,PI=Math.PI,K=window.CIDADE3D={};
var FONT={A:"01110,10001,10001,11111,10001,10001,10001",B:"11110,10001,10001,11110,10001,10001,11110",C:"01110,10001,10000,10000,10000,10001,01110",D:"11110,10001,10001,10001,10001,10001,11110",
E:"11111,10000,10000,11110,10000,10000,11111",F:"11111,10000,10000,11110,10000,10000,10000",G:"01110,10001,10000,10111,10001,10001,01111",H:"10001,10001,10001,11111,10001,10001,10001",
I:"01110,00100,00100,00100,00100,00100,01110",J:"00111,00010,00010,00010,10010,10010,01100",K:"10001,10010,10100,11000,10100,10010,10001",L:"10000,10000,10000,10000,10000,10000,11111",M:"10001,11011,10101,10101,10001,10001,10001",
N:"10001,11001,10101,10011,10001,10001,10001",O:"01110,10001,10001,10001,10001,10001,01110",P:"11110,10001,10001,11110,10000,10000,10000",R:"11110,10001,10001,11110,10100,10010,10001",
S:"01111,10000,10000,01110,00001,00001,11110",T:"11111,00100,00100,00100,00100,00100,00100",U:"10001,10001,10001,10001,10001,10001,01110",V:"10001,10001,10001,10001,10001,01010,00100",
Z:"11111,00001,00010,00100,01000,10000,11111",
0:"01110,10001,10011,10101,11001,10001,01110",1:"00100,01100,00100,00100,00100,00100,01110",2:"01110,10001,00001,00010,00100,01000,11111",3:"11110,00001,00001,01110,00001,00001,11110",
4:"00010,00110,01010,10010,11111,00010,00010",5:"11111,10000,11110,00001,00001,10001,01110",6:"00110,01000,10000,11110,10001,10001,01110",7:"11111,00001,00010,00100,01000,01000,01000",
8:"01110,10001,10001,01110,10001,10001,01110",9:"01110,10001,10001,01111,00001,00010,01100","\u00c9":"11111,10000,10000,11110,10000,10000,11111","+":"00000,00100,00100,11111,00100,00100,00000"};
function cor(h,v){var c=new T3.Color(h);return v==null?c:c.multiplyScalar(v)}
K.cor=cor;
function claro(h,a){return new T3.Color(h).offsetHSL(0,0,a)}
K.claro=claro;
/* moldura da fachada: t = tangente (sentido de leitura); pt(t,e) -> [x,z] do ponto à distância e da parede */
function frame(o,f){
 if(f==="F")return{t0:o.cx-o.sx/2,t1:o.cx+o.sx/2,ry:0,pt:function(t,e){return[t,o.cz+o.sz/2+e]}};
 if(f==="R")return{t0:o.cz-o.sz/2,t1:o.cz+o.sz/2,ry:-PI/2,pt:function(t,e){return[o.cx-o.sx/2-e,t]}};
 return{t0:-(o.cz+o.sz/2),t1:-(o.cz-o.sz/2),ry:PI/2,pt:function(t,e){return[o.cx+o.sx/2+e,-t]}}}
K.frame=frame;
function gableGeo(T){var g=new T.BufferGeometry(),A=[-.5,0,.5,.5,0,.5,.5,1,0,-.5,0,.5,.5,1,0,-.5,1,0,.5,0,-.5,-.5,0,-.5,-.5,1,0,.5,0,-.5,-.5,1,0,.5,1,0,.5,0,.5,.5,0,-.5,.5,1,0,-.5,0,-.5,-.5,0,.5,-.5,1,0];
 g.setAttribute("position",new T.BufferAttribute(new Float32Array(A),3));return g}

/* ---------- kit: 3 lotes (corpo iluminado, acesos com névoa, pontos de luz HDR sem névoa) ---------- */
K.kit=function(ctx,seed,noite){
 var T=ctx.T,k={ctx:ctx,T:T,noite:!!noite,r:ctx.rng(seed),C:ctx.lote(seed+1),J:ctx.lote(seed+2),L:ctx.lote(seed+3),A:ctx.lote(seed+4)};
 k.g={cubo:ctx.prim("cubo"),cil:ctx.prim("cil",8),cil5:ctx.prim("cil",5),tro:ctx.prim("tronco",8,.7),ico1:ctx.prim("ico",1),ico0:ctx.prim("ico",0),esf:ctx.prim("esfera",6,4),cone:ctx.prim("cone",8)};
 k.quad=new T.PlaneGeometry(1,1);k.quad.translate(0,.5,0);ctx._geos.push(k.quad);
 k.gable=gableGeo(T);ctx._geos.push(k.gable);
 k.pick=function(a){return a[(k.r()*a.length)|0]};
 /* adiciona as malhas à cena; devolve {C,J,L} */
 k.fim=function(){var sc=ctx.cena,m={};
  m.C=k.C.malha({sombra:true,recebe:true});sc.add(m.C);m.A=k.A.malha({sombra:false,recebe:true});sc.add(m.A);
  m.J=k.J.malha({sombra:false,recebe:false,material:new T.MeshBasicMaterial({vertexColors:true})});sc.add(m.J);
  m.L=k.L.malha({sombra:false,recebe:false,material:new T.MeshBasicMaterial({vertexColors:true,fog:false})});sc.add(m.L);
  return m};
 return k};

/* caixa no referencial da fachada: centro tangente t, afastamento e (centro), base y, tamanhos (tangente, altura, normal) */
function lbox(k,L,f,t,e,y,sx,sy,sz,c,op,rx){var p=f.pt(t,e);L.add(k.g.cubo,{p:[p[0],y,p[1]],r:[rx||0,f.ry,0],s:[sx,sy,sz]},c,op||{vari:.01,face:.01})}
K.lbox=lbox;
function lquad(k,L,f,t,e,y,sx,sy,c){var p=f.pt(t,e);L.add(k.quad,{p:[p[0],y,p[1]],r:[0,f.ry,0],s:[sx,sy,1]},c,{vari:0,face:0})}
K.lquad=lquad;

/* texto em pixels (fonte 5x7): quads 2 triângulos por pixel */
K.texto=function(k,L,txt,f,t,e,y,h,c){
 var p=h/7,n=txt.length,w=n*6*p-p,x0=t-w/2;
 for(var i=0;i<n;i++){var gl=FONT[txt[i]];if(!gl)continue;var rows=gl.split(",");
  for(var j=0;j<7;j++)for(var q=0;q<5;q++)if(rows[j][q]==="1")lquad(k,L,f,x0+(i*6+q+.5)*p,e,y+(6-j)*p,p*1.05,p*1.05,c);
  if(txt[i]==="\u00c9")lquad(k,L,f,x0+(i*6+3.5)*p,e,y+7.4*p,p*1.05,p*1.05,c)}
 return w};

/* loja térrea: vitrine, batentes, toldo listrado, placa com nome. f=fachada, [ta,tb]=trecho. o:{nome,aw,txt,neon,vit} */
K.loja=function(k,f,ta,tb,o){
 var C=k.C,J=k.J,w=tb-ta,tc=(ta+tb)/2,n=k.noite,aw=o.aw||"#b3322a";
 lquad(k,C,f,tc,.02,.25,w-.9,2.5,o.vidro||(n?"#12151f":"#2b3a46"));
 if(n)lquad(k,J,f,tc,.05,.3,w-1.4,2.0,cor(o.vit||"#ff9d45",o.vitI||1.0));
 else lquad(k,C,f,tc,.05,.3,w-1.4,2.0,o.vit||"#e9cf9a");
 [ta+.35,tb-.35].forEach(function(t){lbox(k,C,f,t,.1,0,.4,2.9,.22,"#3a3a46",{vari:0,face:.01})});
 lbox(k,C,f,tc,.1,2.55,w-.1,.3,.22,"#3a3a46",{vari:0,face:.01});
 var ns=Math.max(4,Math.round((w-.8)/.65)),sw=(w-.8)/ns;
 for(var j=0;j<ns;j++)lbox(k,C,f,ta+.4+(j+.5)*sw,.75,2.55,sw*.98,.07,1.5,j%2?"#f2ead6":aw,{vari:0,face:.015},.38);
 if(n)for(var q=0;q*.9<w-1.2;q++){var bp=f.pt(ta+.6+q*.9,1.45);k.L.add(k.g.esf,{p:[bp[0],2.42,bp[1]],s:.055},cor(q%3?"#ffd9a0":"#ffb070",6),{vari:0,face:0})}
 lbox(k,C,f,tc,.18,3.1,w-.5,.95,.3,o.placa||(n?"#15121c":"#2a2430"),{vari:0,face:.01});
 var tx=o.nome||"",hh=Math.min(.62,(w-1.2)/(Math.max(1,tx.length)*6-1)*7);
 K.texto(k,n?J:C,tx,f,tc,.35,3.1+(.95-hh)/2,hh,n?cor(o.neon||"#ff5fa8",o.neonI||3):(o.txt||"#f6d778"))};

/* prédio: corpo + cornijas + janelas + pilastras + telhado. o:{cx,cz,sx,sz,h,cor,f:[fachadas],H0,pitch,tel,loja:[{f,nomes}]} */
K.predio=function(k,o){
 var r=k.r,g=k.g,C=k.C,J=k.J,n=k.noite,band=claro(o.cor,n?.05:.12),roof=o.roof||claro(o.cor,-.18),FH=o.FH||3.2;
 C.add(g.cubo,{p:[o.cx,0,o.cz],s:[o.sx,o.h,o.sz]},o.cor,{vari:.015,face:.012,ao:.1});
 if(o.tel){var rh=Math.min(Math.min(o.sx,o.sz)*.42,3.4);C.add(k.gable,{p:[o.cx,o.h,o.cz],r:[0,o.sz>o.sx?0:PI/2,0],s:o.sz>o.sx?[o.sx*1.06,rh,o.sz*1.04]:[o.sz*1.04,rh,o.sx*1.06]},o.roofC||"#b5604a",{vari:.01,face:.02})}
 else{C.add(g.cubo,{p:[o.cx,o.h,o.cz],s:[o.sx+.3,.4,o.sz+.3]},roof,{vari:.01,face:.01});
  for(var i=0,m=1+((r()*3)|0);i<m;i++){var bw=1.2+r()*1.8;C.add(g.cubo,{p:[o.cx+(r()-.5)*(o.sx-bw*1.5),o.h+.4,o.cz+(r()-.5)*(o.sz-bw*1.5)],s:[bw,.8+r()*1.4,bw*(.8+r()*.6)]},claro(roof,.05),{vari:.02})}}
 (o.f||[]).forEach(function(fc){var f=frame(o,fc),H0=o.H0||0,nf=Math.max(1,Math.floor((o.h-H0-.5)/FH)),pitch=o.pitch||(2.3+r()*.6),pal=o.vid||["#86aac4","#7799b4","#9dbdd2","#6c8ca6","#a8c3d4"];
  lbox(k,C,f,f.t0+.3,.05,0,.6,o.h,.1,band,{vari:0,face:.01});lbox(k,C,f,f.t1-.3,.05,0,.6,o.h,.1,band,{vari:0,face:.01});
  for(var j=0;j<nf;j++){var yb=H0+j*FH;if(j>0||H0)lbox(k,C,f,(f.t0+f.t1)/2,.07,yb-.06,f.t1-f.t0,.22,.14,band,{vari:0,face:.01});
   for(var t=f.t0+1.1;t+1.3<=f.t1-.9;t+=pitch){var tc=t+.6,on=r(),c;
    if(n){if(on<(o.luz==null?.38:o.luz)){var q=r();c=cor(q<.12?"#cfe3ff":q<.5?"#ffd48a":q<.8?"#ffe7b0":"#f2b868",1.5+r()*1.2);lquad(k,J,f,tc,.04,yb+.85,1.2,1.55,c);continue}c=r()<.5?"#141a2a":"#1a2236"}
    else c=on<.1?"#f2d79a":on<.2?"#e9dfca":on<.28?"#b9d3e2":pal[(r()*pal.length)|0];
    lquad(k,C,f,tc,.04,yb+.85,1.2,1.55,c)}}});
 /* lojas térreas */
 (o.loja||[]).forEach(function(lj){var f=frame(o,lj.f),nm=lj.nomes,i=0,t=f.t0+.6;while(t+4.6<f.t1-.4){var w=Math.min(f.t1-.4-t,5.4+r()*2.4);if(f.t1-.4-(t+w)<4.2)w=f.t1-.4-t;
   K.loja(k,f,t,t+w,{nome:nm[i%nm.length],aw:k.pick(lj.aw||["#b3322a","#2c6a8f","#d09a2a","#3a7a4a"]),neon:k.pick(lj.neon||["#ff5fa8","#4dd2ff","#ffd070","#7dffb5"])});t+=w+.2;i++}})};

/* carro (o:{x,z,a:guinada (0 = frente para -z; PI = frente para a câmera),cor,van,lig}) */
K.carro=function(k,o){
 var g=k.g,C=k.C,L=k.L,a=o.a||0,sa=Math.sin(a),ca=Math.cos(a),x=o.x,z=o.z,n=k.noite,vn=o.van;
 function P(lx,lz){return[x+lx*ca+lz*sa,z-lx*sa+lz*ca]}
 function bx(lx,y,lz,sx,sy,sz,c,op){var p=P(lx,lz);C.add(g.cubo,{p:[p[0],y,p[1]],r:[0,a,0],s:[sx,sy,sz]},c,op||{vari:.01,face:.01})}
 var len=vn?5.0:4.2,hf=len/2,cb=o.cor,gl=n?"#0d1018":"#1f2d3a";
 if(vn){bx(0,.35,0,2.0,1.9,len,cb,{vari:.01,face:.01,ao:.1});bx(0,1.55,-hf+.5,1.8,.55,.9,gl);bx(0,.28,.0,1.9,.14,len+.06,"#2a2a30",{vari:0});bx(-.45,1.05,hf+.005,.7,.75,.04,gl,{vari:0});bx(.45,1.05,hf+.005,.7,.75,.04,gl,{vari:0});bx(0,.35,hf+.005,1.9,.06,.05,"#2a2a30",{vari:0})}
 else{bx(0,.3,0,1.8,.62,len,cb,{vari:.01,face:.012,ao:.1});bx(0,.92,.3,1.64,.5,2.1,gl,{vari:0,face:.02});bx(0,1.4,.3,1.5,.08,1.7,cb);
  bx(0,.2,-hf,1.74,.2,.12,"#2b2b32",{vari:0});bx(0,.2,hf,1.74,.2,.12,"#2b2b32",{vari:0})}
 [[-1,-1.3],[1,-1.3],[-1,1.3],[1,1.3]].forEach(function(w){var p=P(w[0]*.93,w[1]*(vn?1.1:1));C.add(g.cil,{p:[p[0],.33,p[1]],r:[0,a,w[0]>0?PI/2:-PI/2],s:[.33,.24,.33]},"#1b1b21",{vari:0,face:0})});
 var ly=vn?.9:.62,lx=.62,sp=function(lz,c,v,rr){[-1,1].forEach(function(s){var p=P(s*lx,lz);L.add(g.esf,{p:[p[0],ly,p[1]],s:rr},cor(c,v),{vari:0,face:0})})};
 [[-hf-.02,"#fff1d0",n?14:3],[hf+.02,"#ff2a18",n?8:1.6]].forEach(function(q,i){var p0=q[0];
  if(n){if(o.lig!==false)sp(p0,q[1],q[2],i?.1:.13)}
  else [-1,1].forEach(function(s){bx(s*lx,ly-.07,p0,.36,.14,.06,i?"#a8261c":"#f2ead2",{vari:0,face:0})})})};

/* poste de luz (lado +1 = poste à direita, braço para -x) */
K.poste=function(k,x,z,lado,h){
 var g=k.g,C=k.C,n=k.noite;h=h||6.2;
 C.add(g.cil,{p:[x,0,z],s:[.07,h,.07]},"#33363f",{vari:0});C.add(g.cil,{p:[x,0,z],s:[.14,.5,.14]},"#2b2d36",{vari:0});
 C.add(g.cubo,{p:[x-lado*.6,h,z],s:[1.3,.08,.08]},"#33363f",{vari:0});
 C.add(g.cubo,{p:[x-lado*1.2,h-.1,z],s:[.55,.12,.26]},"#2b2d36",{vari:0});
 if(n)k.L.add(k.g.esf,{p:[x-lado*1.2,h-.2,z],s:.2},cor("#ffc57a",11),{vari:0,face:0});
 else C.add(g.cubo,{p:[x-lado*1.2,h-.14,z],s:[.4,.05,.18]},"#f4ecd6",{vari:0})};

/* semáforo em mastro com braço (lado +1 = mastro à direita); lados: faces para +z; verm. ativo */
K.semaforo=function(k,x,z,lado,cabecas,ativo){
 var g=k.g,C=k.C,n=k.noite,h=5.4,cs=["#ff3a2a","#ffc02a","#3adf6a"];
 C.add(g.cil,{p:[x,0,z],s:[.09,h,.09]},"#2b2d36",{vari:0});C.add(g.cubo,{p:[x-lado*1.6,h-.1,z],s:[3.4,.1,.1]},"#2b2d36",{vari:0});
 cabecas.forEach(function(hx){var X=x-lado*hx;C.add(g.cubo,{p:[X,h-1.35,z],s:[.38,1.05,.3]},"#1d1f26",{vari:0});
  C.add(g.cubo,{p:[X,h-.3,z+.17],s:[.5,.04,.34]},"#1d1f26",{vari:0});
  for(var i=0;i<3;i++){var on=i===ativo,p=[X,h-.55-i*.3,z+.19];
   if(on&&n)k.L.add(g.esf,{p:p,s:.11},cor(cs[i],12),{vari:0,face:0});else C.add(g.esf,{p:p,s:.1},on?cs[i]:"#3a2a2a",{vari:0,face:0})}})};

/* árvore de calçada */
K.arvore=function(k,x,z,h,pal){
 var g=k.g,C=k.C,r=k.r;C.add(g.tro,{p:[x,0,z],s:[.11,h*.58,.11]},"#6d4c3a",{vari:.02,ao:.2});
 for(var i=0;i<5;i++){var a=r()*6.28,rr=h*.1*r(),s=h*(.17+r()*.07);C.add(g.ico1,{p:[x+Math.cos(a)*rr,h*(.62+i*.07),z+Math.sin(a)*rr],r:[r(),r()*6,0],s:[s,s*.85,s]},k.pick(pal),{jit:.18,face:.05,ao:.22})}};

/* pessoa low-poly (1,75 m). o:{x,z,ry (frente = +z local),casaco,calca,pele,cabelo,passo,esc (escala)} */
K.pessoa=function(k,o){
 var g=k.g,C=k.C,a=o.ry||0,sa=Math.sin(a),ca=Math.cos(a),x=o.x,z=o.z,sc=o.esc||1,ps=o.passo==null?.35:o.passo;
 function P(lx,lz){return[x+(lx*ca+lz*sa)*sc,z+(-lx*sa+lz*ca)*sc]}
 function add(geo,lx,y,lz,s,c,r3,op){var p=P(lx,lz);C.add(geo,{p:[p[0],y*sc,p[1]],r:r3||[0,a,0],s:[s[0]*sc,s[1]*sc,s[2]*sc]},c,op||{vari:0,face:.015})}
 [-1,1].forEach(function(s){add(g.cil,s*.1,.9,s*ps*.25,[.075,.9,.075],o.calca,[PI+s*ps,a,0]);add(g.cubo,s*.1,0,.0+s*(-ps)*.45+.05,[.12,.08,.26],"#26262c",[0,a,0],{vari:0,face:0})});
 add(g.tro,0,.72,0,[.25,.8,.17],o.casaco,[0,a,0],{vari:0,face:.02,ao:.12});
 [-1,1].forEach(function(s){add(g.cil,s*.25,1.43,0,[.05,.62,.05],o.casaco,[PI-s*ps*1.1,a,0],{vari:0,face:.02});add(g.ico0,s*.25+(s*ps*0),.84,s*ps*.5,[.04,.04,.04],o.pele,[0,a,0],{vari:0,face:0})});
 add(g.cil,0,1.43,0,[.05,.1,.05],o.pele,[0,a,0],{vari:0});
 add(g.cil,0,1.42,0,[.13,.07,.11],o.cache||"#efe3c8",[0,a,0],{vari:0,face:.03});
 add(g.ico1,0,1.63,.01,[.1,.12,.105],o.pele,[0,a,0],{vari:0,face:.01});
 add(g.ico1,0,1.67,-.03,[.112,.118,.11],o.cabelo,[0,a,0],{vari:0,face:.03});
 if(o.bolsa)add(g.cubo,-.3,.85,.02,[.1,.3,.24],o.bolsa,[0,a,0],{vari:0,face:.02})};

/* chão da rua: asfalto (k.A), calçadas (k.C), meio-fio, faixas. o:{zc0,zc1 (cruzamento: bordas próxima/distante), fim (z final da avenida ou null), seco (sem asfalto: noite molhada)} */
K.rua=function(k,o){
 var r=k.r,C=k.C,A=k.A,n=k.noite,asf=n?["#2a2c37","#30323e","#262833"]:["#706a72","#68646e","#767178","#645f6a"],cal=n?["#4a4658","#444052","#504b5e"]:["#d8cdb8","#cfc4ae","#e0d6c2","#c8bda6"];
 var zc0=o.zc0,zc1=o.zc1,fim=o.fim,ze=fim==null?-440:fim,E=45;
 function asfalto(x0,z0,x1,z1,nx,nz){if(o.molhado)return;A.grade(x0,z0,x1,z1,nx,nz,function(){return 0},function(){return k.pick(asf)},{face:.02})}
 function calcada(x0,z0,x1,z1){var nz=Math.max(1,Math.round(Math.abs(z1-z0)/2.5)),nx=Math.max(1,Math.round(Math.abs(x1-x0)/1.6));C.grade(x0,z0,x1,z1,nx,nz,function(){return .15},function(){return k.pick(cal)},{face:.025})}
 /* asfalto: avenida (perto/longe) + cruzamento */
 asfalto(-4.6,28,4.6,zc0,4,Math.round((28-zc0)/2));asfalto(-E,zc0,E,zc1,18,3);
 if(fim==null){asfalto(-4.6,zc1,4.6,-80,3,Math.round(Math.abs(-80-zc1)/2.5));asfalto(-4.6,-80,4.6,ze,2,35)}
 /* calçadas */
 [-1,1].forEach(function(s){var xa=s*4.6,xb=s*7;
  calcada(xa,28,xb,zc0);if(fim==null)calcada(xa,zc1,xb,ze);
  calcada(s*7,zc0,s*E,zc0+2.4);calcada(s*7,zc1-2.4,s*E,zc1);
  /* meio-fio */
  C.add(k.g.cubo,{p:[s*4.55,0,(28+zc0)/2],s:[.14,.15,28-zc0]},"#b9ae9b",{vari:0,face:.01});
  if(fim==null)C.add(k.g.cubo,{p:[s*4.55,0,(zc1+ze)/2],s:[.14,.15,zc1-ze]},"#b9ae9b",{vari:0,face:.01})});
 if(fim!=null)calcada(-7,zc1-2.4,7,zc1);
 /* ladrilho do chão sob os quarteirões e horizonte */
 if(!o.molhado)C.add(k.g.cubo,{p:[0,-.4,-200],s:[900,.37,900]},n?"#2a2833":"#a39b8a",{vari:0,face:0});
 /* faixas: eixo tracejado, faixa de pedestres, linhas de retenção */
 var lc=n?"#c9c3a8":"#e8cf6a",lb=n?"#c8c8c8":"#f4f0e4";
 for(var z=24;z>zc0+1;z-=6)if(z<-6.5||z>-12)A.add(k.g.cubo,{p:[0,0,z-1.2],s:[.14,.04,2.4]},lc,{vari:0,face:0});
 if(fim==null)for(z=zc1-3;z>ze+6;z-=(z>-100?6:14))A.add(k.g.cubo,{p:[0,0,z],s:[.14,.04,2.4+(z>-100?0:6)]},lc,{vari:0,face:0});
 for(var i=-4;i<=4;i++)A.add(k.g.cubo,{p:[i*1.0,0,o.zp],s:[.52,.04,2.3]},lb,{vari:0,face:0});
 A.add(k.g.cubo,{p:[2.3,0,o.zp+1.65],s:[4.4,.04,.35]},lb,{vari:0,face:0});A.add(k.g.cubo,{p:[-2.3,0,o.zp-1.65],s:[4.4,.04,.35]},lb,{vari:0,face:0});
};


/* fila de prédios ao longo da avenida (lado +1 direita / -1 esquerda), de z0 até z1. o:{pal,nomes,roofC,lojasAte} */
K.fila=function(k,lado,z0,z1,o){
 var r=k.r,z=z0,fc=lado>0?"R":"L";
 while(z>z1+6){var w=Math.min(8+r()*5.5,z-z1);if(z-w-z1<6)w=z-z1;
  var h,cz=z-w/2,vis=cz<1;
  if(!vis)h=4;else if(cz>-12)h=lado>0?8+r()*1.5:10+r()*6;else h=12+r()*14+(cz<-100?r()*10:0);
  var lj=vis&&cz>(o.lojasAte||-150);
  K.predio(k,{cx:lado*12.5,cz:cz,sx:11,sz:w,h:h,cor:k.pick(o.pal),f:vis?[fc]:[],H0:lj?4:0,tel:vis&&h<13&&r()<.3,roofC:k.pick(o.roofC),
   loja:lj?[{f:fc,nomes:o.nomes.slice((r()*4)|0)}]:null});
  z-=w}};

/* skyline de torres distantes (caixas com janelas esparsas). o:{z0,z1,n,cores,acesas} */
K.torres=function(k,o){
 var r=k.r,C=k.C,J=k.J,n=k.noite;
 for(var i=0;i<o.n;i++){var cx=-(o.largura||500)+(o.largura||500)*2*(i+r()*.8)/o.n,cz=o.z0+(o.z1-o.z0)*r(),sx=18+r()*22,sz=18+r()*20,h=(o.hmin||40)+r()*(o.hmax||110);
  var cc=k.pick(o.cores);C.add(k.g.cubo,{p:[cx,0,cz],s:[sx,h,sz]},cc,{vari:.02,face:.015});C.add(k.g.cubo,{p:[cx,h,cz],s:[sx*.6,h*.08,sz*.6]},claro(cc,-.06),{vari:0});
  if(n){var fz=cz+sz/2+.05;for(var y=4;y<h-3;y+=4.2)for(var x=cx-sx/2+2.2;x<cx+sx/2-2.2;x+=4.4)if(r()<(o.acesas||.35))J.add(k.quad,{p:[x,y,fz],s:[2,2.4,1]},cor(r()<.2?"#cfe3ff":"#ffd48a",1.3+r()*1.2),{vari:0,face:0});
   if(r()<.3)k.L.add(k.g.esf,{p:[cx,h+h*.08+.8,cz],s:1.2},cor("#ff3322",9),{vari:0,face:0})}}};
})();
;(function(){
"use strict";
/* ===== Cena 3D: noturna (a mesma rua à noite: asfalto molhado com reflexos, letreiro de neon "BAR 24H" a 24 m na fachada do fundo,
   postes, faróis, varais de lâmpadas e janelas acesas = muitos pontos emissivos que viram bokeh). Gerador comum em 13-cenas3d-4a-cidade.js.
   Mundo: câmera fixa em (0, 1,6, 0) olhando para -Z; a avenida termina num T em z = -24, onde fica a fachada do bar (letreiro centrado em x = 3, y = 3,8). ===== */
var E=window.CENAS3D;if(!E)return;
var PI=Math.PI,CAM=[0,1.6,0],ZP=-9.5,ZC0=-14.4,ZC1=-21.6,ZF=ZC1-2.4;
var FA=["#7d7a96","#8a6f7a","#6f8294","#9a8a78","#74808f","#85758f","#8f7f6a"],NOMES=["PIZZA","HOTEL","LIVROS","CINEMA","BAR","DISCOS","FLORES","PADARIA"],VERDES=["#4f7f4a","#5e8f55","#3f6f4f","#6f9a52"];
function ambiente(){return{
 sol:{dir:[-.35,.55,.75],cor:"#8fa8e6",inten:.34},
 fill:{dir:[.3,.35,.85],cor:"#ffa868",inten:.14},
 hemi:{ceu:"#2e3d78",chao:"#241f30",inten:.3},
 ceu:{topo:"#070d2a",meio:"#142048",horizonte:"#463a66",solRaio:.01,brilho:0,chao:"#14122a"},
 nevoa:{cor:"#1d1f40",dens:.004},
 sombra:{centro:[0,0,-12],raio:42,normalBias:.03}}}
function construir(ctx){
 var K=window.CIDADE3D,T=ctx.T,k=K.kit(ctx,520,true),r=k.r,g=k.g,sc=ctx.cena,C=k.C,J=k.J,L=k.L,cor=K.cor;
 var OF={pal:FA,nomes:NOMES,roofC:["#5a4650","#4a4658","#55485a"],lojasAte:-120};
 function lu(x,y,z,rad,hex,v){L.add(g.esf,{p:[x,y,z],s:rad},cor(hex,v),{vari:0,face:0})}
 K.rua(k,{zc0:ZC0,zc1:ZC1,zp:ZP,fim:ZC1,molhado:true});
 [1,-1].forEach(function(l){K.fila(k,l,28,ZC0+2.4,OF)});
 /* fachada do fundo (T): fileira de lojas; o bar com o letreiro no centro */
 function topo(x,dir,nomes,fixo){var w=fixo||(9+r()*5),cx=x+dir*w/2,o={cx:cx,cz:ZF-7,sx:w,sz:14,h:9+r()*4,cor:k.pick(FA),f:["F"],H0:4,loja:[{f:"F",nomes:nomes}]};K.predio(k,o);return o}
 var farm=topo(-1.5,-1,["FARMACIA"],10),f0=K.frame(farm,"F");
 K.lbox(k,J,f0,farm.cx,.3,5.0,1.5,.38,.1,cor("#46ff9a",3.2));K.lbox(k,J,f0,farm.cx,.3,4.43,.38,1.5,.1,cor("#46ff9a",3.2));
 for(var x=-1.5-10,i=0;x>-46;i++){var o=topo(x,-1,NOMES.slice(i%5));x-=o.sx}
 for(x=8.5,i=0;x<46;i++){o=topo(x,1,NOMES.slice((i+2)%6));x+=o.sx}
 var bar={cx:3.5,cz:ZF-7,sx:10,sz:14,h:10.6,cor:"#6f6a88",f:["F"],H0:4.2},fB=K.frame(bar,"F");
 K.predio(k,bar);K.loja(k,fB,-1.2,7.2,{nome:"",aw:"#8a2a3a",vit:"#ffb060",vitI:1.1});
 K.lbox(k,C,fB,3,.2,2.85,4.8,1.95,.35,"#1a1020",{vari:0,face:0});
 var rosa="#ff4fa5",ciano="#4dd2ff",menta="#30ffc0";
 K.texto(k,J,"BAR",fB,2.0,.42,3.4,1.0,cor(rosa,3.4));K.texto(k,J,"24H",fB,4.45,.42,3.4,.62,cor(menta,3.2));
 K.lbox(k,J,fB,3,.4,3.08,4.3,.06,.04,cor(ciano,3.6));
 [[3,4.55,4.5,.06],[3,2.93,4.5,.06]].forEach(function(b){K.lbox(k,J,fB,b[0],.4,b[1],b[2],b[3],.04,cor(rosa,2.6))});
 [.78,5.22].forEach(function(t){K.lbox(k,J,fB,t,.4,2.93,.06,1.7,.04,cor(rosa,2.6))});
 /* mesas e banquinhos na calçada do bar */
 [[0.8,-22.9],[5.6,-22.9]].forEach(function(m){C.add(g.cil,{p:[m[0],.15,m[1]],s:[.35,.7,.35]},"#3a3040",{vari:0});C.add(g.cil,{p:[m[0],.85,m[1]],s:[.5,.05,.5]},"#c9b890",{vari:0})});
 /* postes e semáforos */
 [[4.95,-1.5,1],[4.95,-9.5,1],[-4.95,-5,-1],[-4.95,-12.5,-1],[9,-13.2,1],[-9,-13.2,-1],[-9,-22.8,-1],[11,-22.8,1]].forEach(function(p){K.poste(k,p[0],p[1],p[2],6.4)});
 K.semaforo(k,5.6,-12.2,1,[1.4,3.0],0);K.semaforo(k,-5.6,-22.8,-1,[1.4,3.0],2);
 [[-6,-3],[6,-6.5],[-6,-9],[6,-13]].forEach(function(p){K.arvore(k,p[0],p[1],4.4+r()*1.2,VERDES)});
 /* carros: faróis, lanternas e luzes de freio */
 [[1.35,-7.4,0,"#4a6a84"],[-1.35,-13.7,PI,"#6a2a30"],[-3.65,-26,0],[3.65,-12.5,0,"#3a3a46",0],[-2,-18.8,PI/2,"#d8d4cc"],[5.5,-16.5,-PI/2,"#a8402f"]].forEach(function(c){if(c[1]<-22)return;K.carro(k,{x:c[0],z:c[1],a:c[2],cor:c[3],lig:c[4]!==0})});
 K.pessoa(k,{x:5.8,z:-7.2,ry:.3,casaco:"#2a2f45",calca:"#25252c",pele:"#c88a60",cabelo:"#2a1a10",passo:.25});
 K.pessoa(k,{x:-5.9,z:-10.5,ry:PI-.3,casaco:"#4a2a3a",calca:"#25252c",pele:"#e0b48c",cabelo:"#5a3a22",passo:.25});
 /* varais de lâmpadas atravessando a rua */
 [[-10.5,5.6,.8,24,["#ffe2a8","#fff4d8"]],[-16.5,5.3,.7,26,["#ffc98a","#ffe9b8"]],[-5.5,6.2,.9,22,["#ffd9a0","#ffe2a8"]]].forEach(function(v){
  for(var q=0;q<=v[3];q++){var u=q/v[3];lu(-6.8+13.6*u,v[1]-v[2]*Math.sin(u*PI)*1.0+(r()-.5)*.05,v[0]+(r()-.5)*.1,.075,v[4][q%2],7+r()*3)}});
 /* tubos de neon verticais nas fachadas da avenida */
 [[-6.6,-7,5,rosa],[6.6,-8.5,4.2,ciano],[-6.6,-10,3.4,menta],[6.6,-5,5.6,"#ffb04a"],[-6.6,-4.2,4.2,ciano],[6.6,-11,3.4,rosa]].forEach(function(n){J.add(g.cubo,{p:[n[0],n[2],n[1]],s:[.14,1.9,.14]},cor(n[3],4),{vari:0,face:0});lu(n[0],n[2]+2.05,n[1],.09,n[3],8)});
 /* torres ao fundo com janelas e luzes de aviso, estrelas e lua */
 K.torres(k,{z0:-60,z1:-420,n:70,largura:230,cores:["#252a42","#2a2c48","#2f2a46","#202640"],hmin:35,hmax:110,acesas:.4});
 for(i=0;i<80;i++){var az=(r()*2-1)*2.3,el=(.14+r()*.95),ce=Math.cos(el);lu(Math.sin(az)*ce*3000,Math.sin(el)*3000,-Math.cos(az)*ce*3000,6+r()*5,r()<.3?"#ffd9b0":"#cfe0ff",8+r()*18)}
 lu(.3*3000,.55*3000,-.78*3000,70,"#e8eeff",2.4);
 var m=k.fim();
 /* asfalto molhado: plano translúcido sobre o reflexo da cidade */
 sc.add(ctx.agua({x0:-45,x1:45,z0:ZC1,z1:28,y:.01,cor:"#12141d",alpha:.66}));
 sc.add(ctx.espelhar(m.C,0,.8));
 [m.J,m.L].forEach(function(q){var e=new T.Mesh(q.geometry,new T.MeshBasicMaterial({vertexColors:true,fog:q.material.fog,color:new T.Color(.5,.5,.55)}));e.scale.y=-1;e.frustumCulled=false;sc.add(e)});
 return{}}
E.registrar3d("noturna",{
 camera:{pos:CAM},ambiente:ambiente,construir:construir,
 alvoPos:function(){return{x:3,y:2.2,z:24}}
});
})();
;(function(){
"use strict";
/* ===== Cena 3D: movimento (ciclista low-poly cruzando a ciclovia de um parque ao entardecer) =====
   Mundo: câmera fixa em (0, 1,4, 0) olhando para -Z. A ciclovia corre ao longo de x em z = -8; o ciclista (olhando para +x)
   passa a 8 m, a 8 m/s, em laço de 3 s (x: -12 -> +12, igual à cena 2D). Atrás: cerca de ripas (riscos no pan), sebe, árvores, colinas e montanhas na névoa. */
var E=window.CENAS3D;if(!E)return;
var CAM=[0,1.4,0],ZA=8,VEL=8,DUR=3,RR=.34,PI=Math.PI,ZW=-ZA;
function xAt(t){var u=((t%DUR)+DUR)%DUR;return -12+VEL*u}
function ambiente(){return{
 sol:{dir:[-.5,.27,.62],cor:"#ffb878",inten:1.45},
 fill:{dir:[.6,.3,.5],cor:"#cdd6f2",inten:.12},
 hemi:{ceu:"#a9b9e4",chao:"#8c7e66",inten:.74},
 ceu:{topo:"#4f78bd",meio:"#cfb4bd",horizonte:"#ffcfa0",solRaio:2,brilho:1,chao:"#c8a57e"},
 nevoa:{cor:"#f0cfae",dens:.0021},
 sombra:{centro:[0,0,-9],raio:20,normalBias:.03,bias:-.0004}}}
var VERDES=["#8aab55","#79a04e","#9bb863","#6f9650","#a7bd69"],FOLHAS=["#5f8f48","#74a04e","#4f7d46","#8db35a","#6b9a4a","#a3b95a"],PINHOS=["#35634a","#42704f","#2f5844","#4a7a52"];
function construir(ctx){
 var T=ctx.T,U=ctx.util,r=ctx.rng(4242),sc=ctx.cena,pick=function(a){return a[(r()*a.length)|0]};
 var cubo=ctx.prim("cubo"),cil=ctx.prim("cil",8),cil4=ctx.prim("cil",4),cil6=ctx.prim("cil",6),ico0=ctx.prim("ico",0),ico1=ctx.prim("ico",1),cone6=ctx.prim("cone",6),cone4=ctx.prim("cone",4),cone7=ctx.prim("cone",7),tro=ctx.prim("tronco",7,.55);
 var C1=new T.Color(),C2=new T.Color();
 function mixc(a,b,t){C1.set(a);C2.set(b);return C1.lerp(C2,Math.max(0,Math.min(1,t))).getStyle()}
 /* ---- terreno ---- */
 function H(x,z){if(z>-14)return 0;var d=-z-14,s=U.suave(0,70,d),b=U.suave(150,520,d);
  return s*3.2*(U.fbm(x*.03,z*.03,7,3)-.4)+U.suave(30,320,d)*34*(U.fbm(x*.0048,z*.0048,3,3)-.35)+b*150*Math.pow(1-Math.abs(2*U.fbm(x*.0016+9,z*.0016,21,4)-1),1.15)*(.35+U.fbm(x*.0009,z*.0009,5,2)) }
 function corTer(x,y,z,ny){var d=-z-14,n=U.ruido(x*.07,z*.07,3);if(d<0)return pick(VERDES);
  var c=pick(VERDES);if(y>45)return mixc(mixc("#6d84a0","#8e93b8",U.suave(45,230,y)),"#d9c2c0",U.suave(180,320,y)*.6);if(y>10)return mixc(c,"#6f8aa0",U.suave(10,45,y)*.7);
  if(n>.62)return mixc(c,"#c3b36a",.5);return c}
 var ter=ctx.lote(1);
 /* frente da ciclovia: gramado + calçada de grama (y=0) */
 ter.grade(-60,6,60,-6.45,40,12,function(x,z){return .14*(U.fbm(x*.35,z*.35,1,2)-.5)*U.suave(-6.3,-3,z)},function(x,y,z,ny){return mixc("#86a851","#a4bb66",U.ruido(x*.18,z*.18,2))},{face:.025});
 /* atrás da ciclovia */
 ter.grade(-140,-9.7,140,-70,70,26,H,corTer,{face:.04});
 sc.add(ter.malha({sombra:false}));
 var terL=ctx.lote(10);
 terL.grade(-420,-70,420,-220,60,16,H,corTer,{face:.045});
 terL.grade(-1100,-220,1100,-560,54,16,H,corTer,{face:.05});
 terL.grade(-1900,-560,1900,-1000,44,10,H,corTer,{face:.05});
 sc.add(terL.malha({sombra:false,recebe:false}));
 /* ---- ciclovia (asfalto), faixas e meio-fio ---- */
 var via=ctx.lote(2);
 via.grade(-160,-6.45,160,-9.7,120,3,function(){return 0},function(x,y,z){return U.ruido(x*.8,z*3,6)>.55?"#6c666c":(U.ruido(x*.35,z*.6,7)>.5?"#777077":"#7e777c")},{face:.025});
 for(var i=-50;i<50;i++){via.add(cubo,{p:[i*3+1,0,-6.78],s:[2.6,.012,.09]},"#efe9dc",{vari:.01,face:.01});via.add(cubo,{p:[i*3+1,0,-9.38],s:[2.6,.012,.09]},"#efe9dc",{vari:.01,face:.01})}
 for(i=-46;i<46;i++){var cc=pick(["#bdb29c","#b3a892","#c4baa5"]);via.add(cubo,{p:[i*3.5,0,-6.55],s:[3.46,.13,.26]},cc,{vari:.02,face:.02});via.add(cubo,{p:[i*3.5,0,-9.9],s:[3.46,.13,.26]},cc,{vari:.02,face:.02})}
 sc.add(via.malha({sombra:false}));
 /* ---- cerca de ripas (riscos verticais) ---- */
 var ce=ctx.lote(3),ZF=-11.8;
 for(i=-44;i<=44;i+=2.4){ce.add(cubo,{p:[i,0,ZF-.03],s:[.1,1.5,.1]},"#8b6a48",{vari:.02,face:.02})}
 ce.add(cubo,{p:[0,.28,ZF-.01],s:[130,.07,.035]},"#a47d58",{vari:0,face:0});ce.add(cubo,{p:[0,.9,ZF-.01],s:[130,.07,.035]},"#a47d58",{vari:0,face:0});
 for(i=-325;i<325;i++){var px=i*.2,hh=1.2+(r()-.5)*.06;var pc=pick(["#f1e8d4","#e9dfc8","#f6eedc","#e4d8bd"]);
  ce.add(cubo,{p:[px,0,ZF],s:[.125,hh,.024]},pc,{vari:.015,face:.02});ce.add(cone4,{p:[px,hh,ZF],r:[0,PI/4,0],s:[.088,.1,.088*.024/.125*1.1]},pc,{vari:.015,face:.02})}
 sc.add(ce.malha({sombra:true}));
 /* ---- vegetação: sebe atrás da cerca, árvores, pinheiros ---- */
 var arv=ctx.lote(4),sebe=ctx.lote(5),far=ctx.lote(6);
 for(i=0;i<110;i++){var hx=-48+96*(i+r()*.8)/110,hz=ZF-1.3-r()*1.6,hs=1+r()*.8;sebe.add(ico0,{p:[hx,hs*.55,hz],r:[r(),r()*6,0],s:[hs*1.3,hs*.85,hs]},pick(FOLHAS),{jit:.14,face:.06,ao:.35})}
 for(i=0;i<40;i++){hx=-50+100*(i+r())/40;hz=ZF-2.6-r()*3;hs=.8+r()*.9;sebe.add(ico0,{p:[hx,hs*.7,hz],r:[r(),r()*6,0],s:[hs*1.1,hs*.9,hs]},pick(FOLHAS),{jit:.14,face:.06,ao:.3})}
 function arvore(L,x,z,h,paleta){var y0=H(x,z);L.add(tro,{p:[x,y0,z],s:[h*.03,h*.55,h*.03]},"#6a4b37",{vari:.02,ao:.3});
  for(var k=0;k<5;k++){var a=r()*6.283,rr=h*.1*r(),s=h*(.15+r()*.07);L.add(k<2?ico1:ico0,{p:[x+Math.cos(a)*rr,y0+h*(.58+k*.09+r()*.05),z+Math.sin(a)*rr],r:[r(),r()*6,0],s:[s,s*.85,s]},pick(paleta||FOLHAS),{jit:.2,face:.06,ao:.22})}}
 function pinheiro(L,x,z,h){var y0=H(x,z);L.add(cil6,{p:[x,y0,z],s:[h*.025,h*.2,h*.025]},"#5a4030",{vari:0});
  for(var k=0;k<4;k++){var s=h*(.2-k*.036);L.add(cone7,{p:[x,y0+h*(.14+k*.19),z],r:[0,r()*3,0],s:[s,h*.3,s]},pick(PINHOS),{jit:.06,face:.06,ao:.35})}}
 for(i=0;i<34;i++){hx=-56+112*(i+r()*.8)/34;arvore(arv,hx,-(21+r()*22),6.5+r()*4)}
 for(i=0;i<26;i++){hx=-60+120*(i+r()*.8)/26;pinheiro(arv,hx,-(26+r()*34),8+r()*6)}
 var folhaOut=["#d9a441","#c8803a","#b5ab4a","#8db35a"];for(i=0;i<5;i++)arvore(arv,-30+r()*60,-(18+r()*8),6+r()*2,folhaOut);
 for(i=0;i<220;i++){hz=-(70+r()*330);hx=(r()*2-1)*(Math.abs(hz)*1.1+20);var hh2=H(hx,hz);if(hh2>60)continue;var s2=4+r()*6+Math.abs(hz)*.012;
  if(r()<.55)far.add(cone6,{p:[hx,hh2-.5,hz],s:[s2*.45,s2*1.5,s2*.45]},pick(PINHOS),{jit:.1,face:.05,ao:.3});else far.add(ico0,{p:[hx,hh2+s2*.6,hz],r:[r(),r()*6,0],s:[s2,s2*.8,s2]},pick(FOLHAS),{jit:.2,face:.06,ao:.25})}
 sc.add(arv.malha({sombra:false,recebe:false}));sc.add(sebe.malha({sombra:false,recebe:false}));sc.add(far.malha({sombra:false,recebe:false}));
 /* ---- nuvens ---- */
 var nu=ctx.lote(7);
 for(i=0;i<10;i++){var nx=-420+840*(i+r()*.8)/10,nz=-(380+r()*380),ny=70+r()*110,ns=18+r()*26,n2=3+((r()*2)|0);
  for(var k=0;k<n2;k++)nu.add(ico0,{p:[nx+(k-n2/2)*ns*.9,ny+(r()-.5)*ns*.3,nz],r:[r(),r()*6,0],s:[ns*(.8+r()*.5),ns*.32,ns*.6]},pick(["#ffe8d8","#ffd9c4","#fff1e6","#f6cfd0"]),{vari:.02,face:.03})}
 sc.add(nu.malha({sombra:false,recebe:false}));
 /* ---- primeiro plano: tufos, flores, moitas laterais, mourões ---- */
 var pp=ctx.lote(8);
 for(i=0;i<220;i++){var fx=(r()-.5)*40,fz=3-r()*9.2;if(Math.abs(fx)<1.6&&fz>-2)continue;var t=r();
  if(t<.55)pp.add(ctx.prim("tetra"),{p:[fx,.02,fz],r:[r()*.4,r()*6,r()*.4],s:[.05,.16+r()*.14,.05]},pick(VERDES),{vari:.05,face:.04});
  else pp.add(ctx.prim("octa"),{p:[fx,.12,fz],r:[0,r()*6,0],s:[.045,.03,.045]},pick(["#ffd54a","#fff4e0","#ff9fb2","#c9a8ff"]),{vari:.02})}
 [[-4.2,-3,1.1],[4.6,-3.4,1.2],[-6.8,-5,1.5],[7.4,-4.8,1.3],[-2.8,-5.4,.7],[3.6,-5.5,.8]].forEach(function(b){for(var k=0;k<5;k++){var s=b[2]*(.5+r()*.6);pp.add(ico1,{p:[b[0]+(r()-.5)*b[2],s*.6,b[1]+(r()-.5)*b[2]],r:[r(),r()*6,0],s:[s,s*.75,s]},pick(FOLHAS),{jit:.18,face:.06,ao:.3})}});
 for(i=0;i<8;i++){var bxx=-14+i*4.1;pp.add(cil6,{p:[bxx,0,-6.0],s:[.05,.5,.05]},"#e8e0cf",{vari:.02});pp.add(cil6,{p:[bxx,.5,-6.0],s:[.055,.04,.055]},"#d9672f",{vari:0})}
 sc.add(pp.malha({sombra:false,recebe:false}));
 /* ---- lampadas, banco, lixeira, placas ---- */
 var ob=ctx.lote(9),luz=[];
 function poste(x,z,h){ob.add(cil6,{p:[x,0,z],s:[.07,h,.07]},"#40434d",{vari:0});ob.add(cubo,{p:[x+.35,h-.05,z],s:[.8,.05,.05]},"#40434d",{vari:0});ob.add(cil6,{p:[x+.75,h-.12,z],s:[.14,.1,.14]},"#40434d",{vari:0});luz.push([x+.75,h-.2,z,.12,7])}
 for(i=-4;i<=4;i++)poste(i*12.5-3,-10.9,4.2);
 for(i=-5;i<=5;i++)poste(i*15+2,-27,4.6);
 var bq=[-7.5,-10.7];
 ob.add(cubo,{p:[bq[0],.42,bq[1]],s:[1.6,.06,.45]},"#b7835a",{vari:.02});ob.add(cubo,{p:[bq[0],.72,bq[1]-.24],r:[-.15,0,0],s:[1.6,.4,.05]},"#b7835a",{vari:.02});
 [-.7,.7].forEach(function(o){ob.add(cubo,{p:[bq[0]+o,0,bq[1]],s:[.06,.45,.4]},"#4a4a52",{vari:0})});
 ob.add(cil6,{p:[8.5,0,-10.6],s:[.22,.7,.22]},"#4f6b5a",{vari:.02});ob.add(cil6,{p:[8.5,.7,-10.6],s:[.25,.05,.25]},"#3d5246",{vari:0});
 ob.add(cil6,{p:[17,0,-6.2],s:[.04,1.8,.04]},"#6c6f77",{vari:0});ob.add(cubo,{p:[17,1.5,-6.2],s:[.55,.5,.04]},"#2f7fb5",{vari:.01});ob.add(cubo,{p:[17,1.62,-6.17],s:[.22,.04,.01]},"#fff",{vari:0});
 sc.add(ob.malha({sombra:true}));
 var lg=new T.SphereGeometry(1,6,4);ctx._geos.push(lg);var mats={};
 luz.forEach(function(L,k){var M=mats[L[4]]||(mats[L[4]]=new T.MeshBasicMaterial({color:new T.Color("#ffd9a0").multiplyScalar(L[4]),fog:false}));var m=new T.Mesh(lg,M);m.position.set(L[0],L[1],L[2]);m.scale.setScalar(L[3]);sc.add(m)});
 /* ---- o ciclista ---- */
 var Y=new T.Vector3(0,1,0),_q=new T.Quaternion(),_e=new T.Euler(),_v=new T.Vector3(),_w=new T.Vector3();
 function tubo(L,a,b,r0,r1,cor,op){_v.set(b[0]-a[0],b[1]-a[1],b[2]-a[2]);var len=_v.length();_q.setFromUnitVectors(Y,_v.multiplyScalar(1/len));_e.setFromQuaternion(_q,"YXZ");
  L.add(ctx.prim("tronco",6,r1/r0),{p:a,r:[_e.x,_e.y,_e.z],s:[r0,len,r0]},cor,op||{vari:0,face:.012})}
 function ik(H,A,L1,L2,hint){var d=_v.set(A[0]-H[0],A[1]-H[1],A[2]-H[2]),D=d.length(),u=d.clone().multiplyScalar(1/D);
  if(D>L1+L2-.002){D=L1+L2-.002}var a=(L1*L1-L2*L2+D*D)/(2*D),h=Math.sqrt(Math.max(0,L1*L1-a*a));
  var hv=new T.Vector3(hint[0],hint[1],hint[2]);hv.sub(u.clone().multiplyScalar(hv.dot(u))).normalize();
  return[H[0]+u.x*a+hv.x*h,H[1]+u.y*a+hv.y*h,H[2]+u.z*a+hv.z*h]}
 var G=new T.Group();sc.add(G);
 var AZUL="#2b9a93",PELE="#d99a73",CAMI="#f0a93b",SHORT="#2c3350",CAPA="#e4573d",SAPA="#f4efe6";
 /* rodas (rotacionam em z) */
 function roda(seed){var L=ctx.lote(seed),n=22,seg=2*RR*Math.sin(PI/n)*1.14,k;
  for(k=0;k<n;k++){var a=k/n*PI*2,c=Math.cos(a),s=Math.sin(a);L.add(cubo,{p:[c*(RR-.036),s*(RR-.036),0],r:[0,0,a-PI/2],s:[seg,.036,.05]},"#2a2c33",{vari:0,face:.02});
   L.add(cubo,{p:[c*(RR-.062),s*(RR-.062),0],r:[0,0,a-PI/2],s:[seg*.9,.018,.034]},"#c9ced6",{vari:0,face:.02})}
  for(k=0;k<16;k++){a=k/16*PI*2;L.add(cil4,{p:[0,0,k%2?.014:-.014],r:[0,0,a-PI/2],s:[.0045,RR-.07,.0045]},"#dfe3e8",{vari:0,face:0})}
  L.add(cil,{p:[0,0,-.04],r:[PI/2,0,0],s:[.026,.08,.026]},"#9aa0aa",{vari:0});
  var m=L.malha({sombra:true});return m}
 var rodaT=roda(11),rodaF=roda(12);rodaT.position.set(-.55,RR,0);rodaF.position.set(.55,RR,0);G.add(rodaT);G.add(rodaF);
 /* quadro */
 var Q=ctx.lote(13),BB=[0,.3,0],Tt=[-.13,.9,0],Cb=[-.15,.96,0],Hh=[.44,.9,0],Hb=[.47,.78,0];
 tubo(Q,BB,Tt,.019,.017,AZUL);tubo(Q,Tt,Cb,.012,.012,"#25272d");tubo(Q,[-.12,.86,0],Hh,.017,.017,AZUL);tubo(Q,BB,Hb,.024,.02,AZUL);tubo(Q,Hb,[.455,.92,0],.022,.022,AZUL);
 [-1,1].forEach(function(s){tubo(Q,BB,[-.55,RR,s*.052],.012,.01,AZUL);tubo(Q,[-.13,.86,0],[-.55,RR,s*.052],.011,.009,AZUL);tubo(Q,[.465,.8,0],[.55,RR,s*.056],.014,.011,"#25272d");
  Q.add(cil,{p:[.5,.99,s*.19],r:[0,0,-.3],s:[.011,.1,.011]},"#25272d",{vari:0});Q.add(cil,{p:[.6,.9,s*.2],r:[0,0,-.1],s:[.011,.06,.011]},"#25272d",{vari:0})});
 Q.add(cil,{p:[.5,.995,-.2],r:[PI/2,0,0],s:[.012,.4,.012]},"#25272d",{vari:0});tubo(Q,[.46,.92,0],[.5,1.0,0],.016,.014,"#25272d");
 Q.add(cubo,{p:[-.2,.98,0],r:[0,0,.05],s:[.27,.045,.12]},"#2a2b31",{vari:0,face:.02});Q.add(cil,{p:[-.18,.96,0],s:[.012,.04,.012]},"#25272d",{vari:0});
 tubo(Q,[.05,.4,.0],[.04,.57,.0],.03,.03,"#d6dde6",{vari:0,face:0});   // garrafa
 G.add(Q.malha({sombra:true}));
 /* corpo (parte fixa em relação à bicicleta) */
 var B=ctx.lote(14),HIP=[-.15,.98,0],SH=[.27,1.34,0],NK=[.33,1.4,0],HD=[.4,1.5,0];
 B.add(ctx.prim("tronco",8,1.18),{p:HIP,r:[0,0,-Math.atan2(SH[0]-HIP[0],SH[1]-HIP[1])],s:[.082,Math.hypot(SH[0]-HIP[0],SH[1]-HIP[1]),.145]},function(x,y,z,t){return(t>.4&&t<.52)?"#fff1d6":(t>.62&&t<.7?"#d9702f":CAMI)},{vari:0,face:.015});
 B.add(cil,{p:[HIP[0]-.01,HIP[1]-.06,0],r:[0,0,-.2],s:[.1,.1,.15]},SHORT,{vari:0});
 tubo(B,SH,NK,.05,.045,PELE);
 B.add(ctx.prim("ico",2),{p:HD,r:[0,0,0],s:[.092,.1,.088]},PELE,{vari:0,face:.01});
 B.add(ctx.prim("ico",2),{p:[HD[0]-.012,HD[1]+.035,0],r:[0,0,.12],s:[.135,.095,.118]},CAPA,{vari:0,face:.02});
 B.add(cubo,{p:[HD[0]-.01,HD[1]+.07,0],s:[.1,.03,.2]},"#fff0e0",{vari:0}),B.add(cubo,{p:[HD[0]+.085,HD[1]+.005,0],r:[0,0,.1],s:[.05,.03,.16]},"#1f2229",{vari:0});
 B.add(ico0,{p:[HD[0]+.082,HD[1]-.04,0],s:[.03,.022,.03]},"#c9876a",{vari:0});
 B.add(ico0,{p:[HD[0]-.13,HD[1]+.0,0],s:[.04,.04,.04]},"#7a4a30",{vari:0});
 [-1,1].forEach(function(s){var S=[.27,1.32,s*.18],Hn=[.52,.995,s*.2];var El=ik(S,Hn,.3,.29,[-.25,-.2,s*.9]);
  tubo(B,S,El,.05,.042,CAMI,{vari:0,face:.015});tubo(B,El,Hn,.037,.03,PELE);B.add(ico1,{p:Hn,s:[.045,.04,.045]},"#25272d",{vari:0});B.add(ico1,{p:S,s:[.062,.06,.062]},CAMI,{vari:0})});
 var corpo=B.malha({sombra:true});G.add(corpo);
 /* manivela, pedais, sapatos, pernas */
 var M;
 /* a haste da manivela precisa ficar em z=±.085: refaz com deslocamento (dois braços) */
 M=ctx.lote(15);M.add(cil,{p:[0,0,.075],s:[.016,.17,.016]},"#25272d",{vari:0});M.add(cil,{p:[0,0,-.075],r:[0,0,PI],s:[.016,.17,.016]},"#25272d",{vari:0});
 M.add(cil,{p:[0,0,.058],r:[PI/2,0,0],s:[.1,.012,.1]},"#cfd4db",{vari:0,face:.02});M.add(cil6,{p:[0,0,.058],r:[PI/2,0,0],s:[.05,.016,.05]},"#7a7f88",{vari:0});
 var manivela=M.malha({sombra:true});manivela.position.set(BB[0],BB[1],0);G.add(manivela);
 function sapato(seed){var L=ctx.lote(seed);L.add(cubo,{p:[-.015,-.02,0],s:[.17,.07,.085]},SAPA,{vari:0,face:.015});L.add(ico1,{p:[.085,.015,0],s:[.07,.04,.045]},SAPA,{vari:0,face:.015});L.add(cubo,{p:[-.04,.0,0],s:[.1,.012,.088]},"#25272d",{vari:0});return L.malha({sombra:true})}
 function membro(seed,cor,cor2){var L=ctx.lote(seed);L.add(ctx.prim("tronco",7,.78),{s:[1,1,1]},cor,{vari:0,face:.012});return L.malha({sombra:true})}
 var pernas=[-1,1].map(function(s,i){return{s:s,sapato:sapato(20+i),coxa:membro(22+i,SHORT),canela:membro(24+i,PELE),joelho:null}});
 var coxaGeo=function(seed){var L=ctx.lote(seed);L.add(ctx.prim("tronco",7,.72),{s:[1,1,1]},SHORT,{vari:0,face:.012});return L.malha({sombra:true})};
 pernas.forEach(function(p,i){p.coxa=coxaGeo(30+i);G.add(p.sapato);G.add(p.coxa);G.add(p.canela);
  var L=ctx.lote(40+i);L.add(ico1,{s:[1,1,1]},PELE,{vari:0});p.joelho=L.malha({sombra:false});G.add(p.joelho)});
 var Yv=new T.Vector3(0,1,0);
 function limb(m,a,b,r0){_v.set(b[0]-a[0],b[1]-a[1],b[2]-a[2]);var len=_v.length();m.position.set(a[0],a[1],a[2]);m.quaternion.setFromUnitVectors(Yv,_v.multiplyScalar(1/len));m.scale.set(r0,len,r0)}
 /* luzes do ciclista (emissivas: viram rastro/bokeh) */
 var Mf=new T.MeshBasicMaterial({color:new T.Color("#fff0c8").multiplyScalar(14),fog:false}),Mt=new T.MeshBasicMaterial({color:new T.Color("#ff2a1a").multiplyScalar(10),fog:false});
 var lf=new T.Mesh(lg,Mf);lf.position.set(.545,.99,0);lf.scale.set(.03,.022,.04);G.add(lf);var lt=new T.Mesh(lg,Mt);lt.position.set(-.215,.89,0);lt.scale.set(.022,.022,.03);G.add(lt);
 G.position.z=ZW;G.userData.movel=true;   // o teste de invariância ignora o que se move com o tempo
 function atualizar(t){
  var x=xAt(t),pa=-x/RR/2.4;G.position.x=x;
  rodaT.rotation.z=-x/RR;rodaF.rotation.z=-x/RR;
  manivela.rotation.z=pa-PI/2;corpo.position.y=.006*Math.sin(2*pa);
  pernas.forEach(function(p,i){var ang=pa+(p.s>0?0:PI),px=BB[0]+Math.cos(ang)*.17,py=BB[1]+Math.sin(ang)*.17,z=p.s*.13;
   p.sapato.position.set(px+.03,py+.04,z);p.sapato.rotation.z=.1+.12*Math.sin(ang);
   var A=[px-.035,py+.085,z],Hp=[HIP[0]-.01,HIP[1]-.03+corpo.position.y,p.s*.085],Kn=ik(Hp,A,.43,.42,[1,.15,p.s*.2]);
   limb(p.coxa,Hp,Kn,.075);limb(p.canela,Kn,A,.05);p.joelho.position.set(Kn[0],Kn[1],Kn[2]);p.joelho.scale.set(.052,.052,.052)})}
 atualizar(0);
 return{atualizar:atualizar,sombraDinamica:true}}

E.registrar3d("movimento",{
 camera:{pos:CAM},ambiente:ambiente,construir:construir,
 alvoPos:function(t){return{x:xAt(t),y:-CAM[1]+.85,z:ZA}}
});
})();
/* ===== Fotografar (aba "jogo") · 1/5 · utilidades, escalas de exposição, formatação e guardar no navegador =====
   Os arquivos 14-jogo-*.js e 14-jogo.js formam o minigame. Tudo mora em window.JG (nada de nomes soltos no topo).
   Design e decisões: docs/JOGO-DESIGN.md. Motor das cenas: window.CENAS (docs/CENAS-API.md). */
(function(){
"use strict";
const JG=window.JG=window.JG||{};
const ES=typeof esc==="function"?esc:s=>String(s).replace(/[&<>"']/g,m=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[m]));
const clamp=(x,a,b)=>Math.max(a,Math.min(b,x));
const log2=Math.log2;

/* ---------- formatação (pt-BR) ---------- */
const vir=s=>String(s).replace(".",",");
const n1=x=>vir((Math.round(x*10)/10).toFixed(1));
const n2=x=>vir((Math.round(x*100)/100).toFixed(2));
const fEv=e=>{const v=Math.round(e*10)/10;return(v>0?"+":v<0?"−":"")+vir(Math.abs(v).toFixed(1))};
const fN=n=>"f/"+vir(n>=10?String(Math.round(n)):String(Math.round(n*10)/10));
const fT=t=>{if(t>=0.95)return(Math.abs(t-Math.round(t))<.05?String(Math.round(t)):vir(String(Math.round(t*10)/10)))+"″";
 if(t>=0.7)return vir(String(Math.round(t*10)/10))+"″";if(t>=0.45)return"1/2";if(t>=0.37)return"0,4″";if(t>=0.28)return"1/3";
 return"1/"+Math.round(1/t)};
const fTsr=t=>{if(t>=0.95)return(Math.abs(t-Math.round(t))<.05?String(Math.round(t)):vir(String(Math.round(t*10)/10)))+" segundos";return"1 sobre "+Math.round(1/t)+" de segundo"};
const fD=m=>m===Infinity||m>=1e4?"∞":m<1?Math.round(m*100)+" cm":m<10?vir(String(Math.round(m*10)/10))+" m":Math.round(m)+" m";
const fMm=x=>(x>=100?Math.round(x):Math.round(x*10)/10).toString().replace(".",",")+" mm";
const pad2=n=>String(n).padStart(2,"0");
const hoje=()=>{const d=new Date();return d.getFullYear()+"-"+pad2(d.getMonth()+1)+"-"+pad2(d.getDate())};
const dataBR=ts=>{const d=new Date(ts);return pad2(d.getDate())+"/"+pad2(d.getMonth()+1)+"/"+d.getFullYear()};
const hash=s=>{let h=2166136261;s=String(s);for(let i=0;i<s.length;i++){h^=s.charCodeAt(i);h=Math.imul(h,16777619)}return h>>>0};
const rng=seed=>{let a=(seed>>>0)||1;return()=>{a=(a+0x6D2B79F5)|0;let t=Math.imul(a^(a>>>15),1|a);t=(t+Math.imul(t^(t>>>7),61|t))^t;return((t^(t>>>14))>>>0)/4294967296}};
const plural=(n,a,b)=>n+" "+(n===1?a:b);
/* texto limpo (valores vindos de fora): sem controle, sem bidi, tamanho limitado */
const limpa=(s,max)=>(typeof s==="string"?s:"").replace(/[\u0000-\u001f\u007f-\u009f‪-‮⁦-⁩]/g," ").replace(/\s+/g," ").trim().slice(0,max||80);
const num=(x,a,b,d)=>{x=+x;return isFinite(x)?clamp(x,a,b):d};

/* ---------- escalas de 1/3 de passo ---------- */
/* abertura: do mais fechado para o mais aberto; tempo: do mais rápido para o mais lento; ISO: do mais baixo para o mais alto.
   Em todas, andar para a DIREITA (índice maior) = MAIS LUZ. */
const AB=[64,57,51,45,40,36,32,29,25,22,20,18,16,14,13,11,10,9,8,7.1,6.3,5.6,5,4.5,4,3.5,3.2,2.8,2.5,2.2,2,1.8,1.6,1.4,1.2,1.1,1];
const TEMPOS=[8000,6400,5000,4000,3200,2500,2000,1600,1250,1000,800,640,500,400,320,250,200,160,125,100,80,60,50,40,30,25,20,15,13,10,8,6,5,4].map(d=>1/d)
 .concat([0.3,0.4,0.5,0.6,0.8,1,1.3,1.6,2,2.5,3.2,4,5,6,8,10,13,15,20,25,30]);
const ISOS=[50,64,80,100,125,160,200,250,320,400,500,640,800,1000,1250,1600,2000,2500,3200,4000,5000,6400,8000,10000,12800,16000,20000,25600,32000,40000,51200,64000,80000,102400];
const ISOS_PASSO_INTEIRO=[50,100,200,400,800,1600,3200,6400,12800,25600,51200,102400];
const ISOF=[10,25,50,64,100,125,200,400,800,1600,3200];
/* índice do valor mais próximo (em passos de luz) */
const maisPerto=(arr,v,f)=>{let bi=0,bd=1e9;arr.forEach((x,i)=>{const d=Math.abs(log2((f?f(x):x)/(f?f(v):v)));if(d<bd){bd=d;bi=i}});return bi};

/* ---------- guardar no navegador (localStorage com try/catch; se falhar, só memória) ---------- */
const KEY="evcam_jg",KALB="evcam_jg_alb";
const arm={mem:false,avisou:false,cheio:false};
const memo={};
function ler(k){try{const s=localStorage.getItem(k);if(s==null)return memo[k]||null;return JSON.parse(s)}catch(e){arm.mem=true;return memo[k]||null}}
function gravar(k,obj){memo[k]=obj;try{const s=JSON.stringify(obj);localStorage.setItem(k,s);if(localStorage.getItem(k)!==s)throw 0;arm.mem=false;return true}catch(e){arm.mem=true;return false}}

JG.u={ES,clamp,log2,vir,n1,n2,fEv,fN,fT,fTsr,fD,fMm,pad2,hoje,dataBR,hash,rng,plural,limpa,num,maisPerto};
JG.esc={AB,TEMPOS,ISOS,ISOS_PASSO_INTEIRO,ISOF};
JG.arm=arm;
JG.KEY=KEY;JG.KALB=KALB;
JG.ler=ler;JG.gravar=gravar;
})();
/* ===== Fotografar · 2/5 · perfil da câmera (limites típicos), lentes (catálogo, genéricas, embutida) e exposição automática ===== */
(function(){
"use strict";
const JG=window.JG,U=JG.u,E=JG.esc,clamp=U.clamp,log2=U.log2,vir=U.vir;
const NOME=c=>typeof qn==="function"?qn(c):c.n;
const sensorDe=c=>{try{return window.CENAS.sensorDeCamera(c)}catch(e){return null}};

/* ============ lentes ============ */
/* abertura máxima numa focal (zoom: interpolação em log entre as pontas; bifocal: duas posições) */
function abAt(L,focal){
 if(L.pontos&&L.pontos.length>1){return Math.abs(focal-L.pontos[0])<=Math.abs(focal-L.pontos[1])?L.abMax:L.abMaxTele}
 if(!(L.fmax>L.fmin*1.001)||L.abMaxTele===L.abMax)return L.abMax;
 const k=clamp((Math.log(focal)-Math.log(L.fmin))/(Math.log(L.fmax)-Math.log(L.fmin)),0,1);
 return L.abMax*Math.pow(L.abMaxTele/L.abMax,k)}
const r1=x=>Math.round(x*10)/10;
function descLente(L){
 const ab=L.abMax===L.abMaxTele?U.fN(L.abMax):U.fN(L.abMax)+"–"+vir(r1(L.abMaxTele));
 if(L.pontos)return L.pontos.map(x=>U.fMm(x)).join(" / ")+" "+ab;
 return(L.fmin===L.fmax?U.fMm(L.fmin):vir(r1(L.fmin))+"–"+U.fMm(L.fmax))+" "+ab}
function lente(o){
 const L=Object.assign({tipo:"fixa",fmin:50,fmax:50,abMax:2.8,abMaxTele:null,abMin:22,minFoco:0.5,lamelas:7,vinheta:.15,nitidez:.94,is:0,origem:"generica",encaixe:"",adaptada:false,travaAb:false,pontos:null,nome:""},o);
 if(L.abMaxTele==null)L.abMaxTele=L.abMax;
 L.abMin=Math.max(L.abMin,L.abMax*1.4);
 L.abAt=f=>abAt(L,f);L.desc=descLente(L);
 if(!L.nome)L.nome=L.desc;
 return L}

/* ----- lente embutida: lê o texto do campo "m" ("Zoom 28–140mm f/2.8–4.5 (equiv.)", "Lente fixa 35mm f/2.8", "Lente bifocal 38/80 mm f/3.7–7.3", "Zoom até 115 mm"…) ----- */
const NUM="(\\d+(?:[.,]\\d+)?)",DASH="\\s*[–—-]\\s*";
const pf=s=>parseFloat(String(s).replace(",","."));
function parseTexto(m){
 m=String(m||"");const r={equiv:/equiv/i.test(m),bifocal:null,zoom:null,prime:null,ab:null,abT:null,ate:null,semNumeros:false,realNoParenteses:false};
 let x;
 if(x=m.match(new RegExp("bifocal\\s*"+NUM+"\\s*/\\s*"+NUM+"\\s*mm","i")))r.bifocal=[pf(x[1]),pf(x[2])];
 else if(x=m.match(new RegExp("zoom\\s*"+NUM+DASH+NUM+"\\s*mm","i")))r.zoom=[pf(x[1]),pf(x[2])];
 else if(x=m.match(new RegExp("zoom\\s*at[eé]\\s*"+NUM+"\\s*mm","i")))r.ate=pf(x[1]);
 else if(x=m.match(new RegExp(NUM+"\\s*mm","i")))r.prime=pf(x[1]);
 if(/\(\s*equiv\.?\s*\d/i.test(m)){r.realNoParenteses=true}
 if(x=m.match(new RegExp("f\\s*/\\s*"+NUM+"(?:"+DASH+NUM+")?","i"))){r.ab=pf(x[1]);if(x[2])r.abT=pf(x[2])}
 r.semNumeros=!r.bifocal&&!r.zoom&&r.ate==null&&r.prime==null;
 return r}
function lenteEmbutida(c,sn){
 const t=parseTexto(c.m),crop=sn.crop||1,diag=sn.diag||43.3;
 const compactoDigital=sn.tipo==="digital"&&crop>=1.75;
 /* "equiv." (ou compacta digital de sensor pequeno sem a palavra): os números são equivalentes em 35 mm; "(equiv. 28mm)" depois do número real quer dizer o contrário */
 const eq=!t.realNoParenteses&&(t.equiv||compactoDigital);
 const real=v=>eq?v/crop:v;
 const minAb=crop>=4?8:crop>=2?11:crop>=1?16:22;
 let o={nome:"",origem:"embutida",tipo:"fixa",minFoco:crop>=3?0.05:0.4,lamelas:crop>=2?0:7,is:0,vinheta:.08,nitidez:.93};
 const film35=sn.tipo==="filme"&&crop>0.9&&crop<1.1;
 const abPadrao=crop>=4?3.2:film35?3.5:2.8;
 let aprox=false;
 if(t.bifocal){o.tipo="bifocal";o.pontos=t.bifocal.map(real);o.fmin=o.pontos[0];o.fmax=o.pontos[1];o.abMax=t.ab||3.5;o.abMaxTele=t.abT||t.ab||6.5}
 else if(t.zoom){o.tipo="zoom";o.fmin=real(t.zoom[0]);o.fmax=real(t.zoom[1]);o.abMax=t.ab||abPadrao;o.abMaxTele=t.abT||t.ab||o.abMax*Math.sqrt(t.zoom[1]/t.zoom[0])}
 else if(t.ate!=null){aprox=true;const a=film35?38:Math.min(38,t.ate/2.2);o.tipo="zoom";o.fmin=real(a);o.fmax=real(t.ate);o.abMax=t.ab||4.5;o.abMaxTele=t.abT||t.ab||Math.round(4.5*Math.sqrt(t.ate/a)*10)/10}
 else if(t.prime!=null){o.fmin=o.fmax=real(t.prime);o.abMax=t.ab||abPadrao;o.abMaxTele=o.abMax}
 else{ /* sem números: aproxima pela categoria (aviso na interface) */
  aprox=true;
  if(/bifocal/i.test(c.m)){o.tipo="bifocal";o.pontos=[38,/wide/i.test(c.m)?65:70];o.fmin=o.pontos[0];o.fmax=o.pontos[1];o.abMax=3.5;o.abMaxTele=6.5}
  else if(/zoom/i.test(c.m)){o.tipo="zoom";o.fmin=38;o.fmax=70;o.abMax=4.5;o.abMaxTele=8}
  else{const caixa=/^Caixa/.test(c.t);o.fmin=o.fmax=Math.round(caixa?diag:film35?38:diag);o.abMax=caixa?11:sn.tipo==="filme"&&c.l===7?10:abPadrao;o.abMaxTele=o.abMax}}
 o.aprox=aprox;o.abMin=Math.max(minAb,o.abMax*1.4);
 /* instantâneas e caixas: abertura pequena é o normal; abMin não pode ser menor que a máxima */
 const L=lente(o);
 L.nome=(c.fixed?"Lente embutida: ":"")+L.desc;
 L.nomeCurto=L.desc;
 return L}

/* ----- lentes genéricas didáticas (quando o catálogo não tem nada compatível) ----- */
function genericas(sn){
 const crop=sn.crop||1,out=[];
 const mk=(f,ab,mf,ex)=>out.push(lente(Object.assign({tipo:"fixa",fmin:f,fmax:f,abMax:ab,abMin:crop>4?11:crop>2?16:22,minFoco:mf,lamelas:f<=35?7:9,vinheta:.2,nitidez:.93,origem:"generica",nome:"Genérica "+U.fMm(f)+" "+U.fN(ab)},ex||{})));
 const zm=(a,b,ab1,ab2,mf,is)=>out.push(lente({tipo:"zoom",fmin:a,fmax:b,abMax:ab1,abMaxTele:ab2,abMin:crop>4?11:crop>2?16:22,minFoco:mf,lamelas:7,vinheta:.2,nitidez:.9,is:is||0,origem:"generica",nome:"Genérica "+U.fMm(a).replace(" mm","")+"–"+U.fMm(b)+" "+U.fN(ab1)+(ab1===ab2?"":"–"+vir(r1(ab2)))}));
 const nice=x=>x<20?Math.round(x):Math.round(x/ (x<60?1:5))*(x<60?1:5);
 if(crop<0.72){ /* médio formato */
  [[40,4],[50,4],[80,2.8],[110,2.8],[150,4],[250,5.6]].forEach(a=>mk(a[0],a[1],a[0]<100?0.6:1.2))}
 else if(crop<=1.7){
  [[14,2.8,.25],[24,2,.25],[35,1.8,.3],[50,1.4,.45],[85,1.4,.85],[135,2,1],[200,2.8,1.5]].forEach(a=>mk(a[0],a[1],a[2]));
  zm(18,55,3.5,5.6,.25,3);zm(24,70,2.8,2.8,.38,0);zm(70,200,2.8,2.8,1.2,3);zm(100,400,4.5,5.6,1.8,3)}
 else{ /* sensores pequenos: mesmas equivalências, focal real menor */
  [[18,2.8,.25],[24,2,.25],[35,1.8,.3],[50,1.4,.45],[85,1.4,.85],[135,2,1],[200,2.8,1.5]].forEach(a=>{const f=Math.max(3,nice(a[0]/crop*(crop>3?1:1)));mk(f,a[1],Math.max(.1,a[2]/(crop>3?3:1.5)))});
  zm(nice(18/crop),nice(55/crop),3.5,5.6,.25,3);zm(nice(24/crop),nice(70/crop),2.8,2.8,.3,0);zm(nice(70/crop),nice(200/crop),2.8,2.8,.8,3);zm(nice(100/crop),nice(400/crop),4.5,5.6,1.2,3)}
 return out}

/* ----- catálogo (DADOS.lentes) ----- */
const COB={"full frame":43.3,"APS-C":28.4,"APS-H":34.5,"Micro 4/3":21.6,"Four Thirds":21.6,"1 polegada":16,"médio formato 645":70,"médio formato 6x6":79,"médio formato 6x7":90,"médio formato 44x33":55};
function deCatalogo(c,sn,P){
 const cat=typeof DADOS!=="undefined"&&Array.isArray(DADOS.lentes)?DADOS.lentes:[];
 if(!cat.length)return[];
 const nativos=new Set(c.mts||[]);
 let adNomes=new Set();
 try{const a=typeof adaptable==="function"?adaptable(c):null;if(a)adNomes=new Set(a.map(x=>x[0]))}catch(e){}
 const out=[];
 cat.forEach(L=>{
  if(!L||typeof L!=="object"||typeof L.encaixe!=="string")return;
  const nat=nativos.has(L.encaixe),ad=!nat&&adNomes.has(L.encaixe);
  if(!nat&&!ad)return;
  const fmin=+L.focal_min,fmax=+L.focal_max,ab=+L.ab_max;
  if(!(fmin>0)||!(fmax>=fmin)||!(ab>0))return;
  const abT=+L.ab_max_tele>0?+L.ab_max_tele:ab,abMin=+L.ab_min>0?+L.ab_min:22;
  const car=L.carater&&typeof L.carater==="object"?L.carater:{};
  const vin=typeof car.vinheta_aberta==="number"?clamp((car.vinheta_aberta-1)/4*.75+.05,0,.85):.18;
  const nit=typeof car.nitidez_aberta==="number"?clamp(.6+car.nitidez_aberta*.08,.6,1):.93;
  let is=0;const mIS=String(L.estabilizacao||"").match(/(\d(?:[.,]\d)?)\s*(?:stops?|passos?)/i);if(mIS)is=pf(mIS[1]);
  let travaAb=false,nota="";
  if(ad){const f=FLM[L.encaixe],oficial=(c.mts||[]).some(m=>OFF[L.encaixe+">"+m]);
   if(f&&!f[3]&&!oficial){travaAb=true;nota="Adaptador simples: a abertura fica travada na máxima."}
   else if(oficial)nota="Adaptador oficial: controles mantidos.";else nota="Adaptador simples: abertura pelo anel da lente."}
  let vinheta=vin;
  const cov=COB[L.cobertura]||(FLM[L.encaixe]?FLM[L.encaixe][2]:0);
  if(cov&&sn.diag>cov*1.03)vinheta=clamp(.35+(sn.diag/cov-1)*2,vin,1);
  const kit=Array.isArray(L.kit_com)&&L.kit_com.includes(c.id);
  out.push(lente({id:"cat:"+String(L.id||"").slice(0,60),nome:U.limpa(L.nome,70)||"Lente",tipo:fmax>fmin?"zoom":"fixa",fmin,fmax,abMax:ab,abMaxTele:abT,abMin,minFoco:+L.dist_min_foco_m>0?+L.dist_min_foco_m:.5,
   lamelas:Number.isInteger(L.lamelas)?L.lamelas:7,vinheta,nitidez:nit,is,origem:"catalogo",encaixe:L.encaixe,adaptada:ad,travaAb,nota,kit,marca:U.limpa(L.marca,24)}))});
 return out}

/* ============ perfil da câmera ============ */
const CACHE={};
/* tempo mais rápido típico da categoria e da época (s) */
function tRapido(c,sn){
 const y=c.y,t=c.t,tr=c.tr,l=c.l,mf=c.fm==="Médio formato";
 if(/^Caixa/.test(t))return 1/50;
 if(l===0)return y<=1935?1/250:1/500;
 if(l===1)return mf?1/500:y<=1955?1/500:1/1000;
 if(l===2)return y<1960?1/250:1/500;
 if(l===3){if(mf)return y>=1975&&!/duas lentes|TLR/.test(t)&&!/^Hasselblad/.test(c.b)?1/1000:1/500;
  return y<1980?1/1000:y<1990?1/2000:tr==="P"?1/8000:tr==="E"?1/2000:1/4000}
 if(l===4)return mf?1/4000:(y<=2006||tr==="E")?1/4000:1/8000;
 if(l===5)return mf?1/4000:(y<=2012&&tr!=="P")?1/4000:1/8000;
 if(l===6)return y<=2003?1/1000:tr==="E"?1/1600:y>=2010?1/4000:1/2000;
 return 1/250}
function tLento(modo,c,sn){
 if(modo==="auto")return sn.tipo==="filme"?1/8:1;
 if(modo==="av")return 4;
 if(c.l===6)return c.tr==="E"?4:15;
 return 30}
function isoDigital(c,sn){
 const y=c.y;let max=y<=2003?400:y<=2008?1600:y<=2013?6400:y<=2019?12800:25600;
 const k=sn.crop||1;
 if(k>=2.5)max=Math.min(max,y<=2013?1600:6400);else if(k>=1.8)max=Math.min(max,y<=2013?3200:12800);
 if(k<=1.05){if(y>=2014)max=Math.max(max,25600);if(y>=2020)max=51200;if(y>=2022&&c.tr==="P")max=102400}
 if(k<0.9)max=Math.min(max,12800);
 const src=y<=2005?E.ISOS_PASSO_INTEIRO:E.ISOS;
 const lista=src.filter(v=>v>=100&&v<=max);
 return lista.length?lista:[100]}
function isoDeFilme(c){
 const y=c.y;
 return y<1936?[10,25,50]:y<1960?[25,50,100,200]:y<1980?[25,50,100,200,400,800]:[50,100,200,400,800,1600,3200]}
function isoInstantanea(c){
 const n=(c.n||"")+" "+(c.s||"");
 if(/Instax/i.test(n))return 800;if(/SX-70|OneStep/i.test(n))return 160;if(/Now|i-Type/i.test(n))return 640;if(/Land/i.test(n))return 100;return 400}
const FILME_POSES=sn=>sn.id==="Instantâneo"?8:sn.id==="Médio formato"?(sn.h>=60?10:sn.w/sn.h>1.4?8:12):sn.id==="Outros filmes"?12:12;

function perfil(c){
 if(!c)return null;
 if(CACHE[c.id])return CACHE[c.id];
 const sn=sensorDe(c);if(!sn)return null;
 const t=c.t||"",film=sn.tipo==="filme",inst=c.l===7,caixa=/^Caixa/.test(t);
 const modo=caixa?"fixo":inst?"auto":/^Compacta AF/.test(t)?"auto":/^Compacta (de filme|telem)/.test(t)?(c.y<1960?"manual":"av"):(c.l===6&&c.y<=2001&&c.tr==="E")?"auto":"manual";
 const afSo=/^Compacta AF/.test(t);
 const af=!caixa&&!inst&&(afSo||/\bAF\b/.test(t)||c.l===4||c.l===5||c.l===6);
 const mf=!afSo&&!caixa&&!inst||(inst&&/SX-70|Land/i.test(c.n));
 const focoFixo=caixa?3:(inst&&!mf)?2.5:null;
 const P={id:c.id,c,nome:NOME(c),sn,filme:film,instant:inst,caixa,modo,af,mf,focoFixo,
  tRapido:tRapido(c,sn),tLento:tLento(modo,c,sn),
  isoDig:film?null:isoDigital(c,sn),isoFilm:film?(inst?[isoInstantanea(c)]:isoDeFilme(c)):null,
  poses:film?FILME_POSES(sn):0,
  fixa:!!c.fixed,trocavel:!c.fixed,
  corpoIS:/estabiliza[cç][aã]o no corpo|IBIS/i.test(c.d||"")?3:0,
  ecMax:2};
 P.embutida=c.fixed?lenteEmbutida(c,sn):null;
 CACHE[c.id]=P;return P}
/* lentes disponíveis para esta câmera (embutida: uma só) */
function lentesDe(P){
 if(P.fixa)return[P.embutida];
 const cat=deCatalogo(P.c,P.sn,P);
 const gen=genericas(P.sn);
 gen.forEach((L,i)=>{L.id="gen:"+i});
 return{catalogo:cat,genericas:gen}}
/* lente padrão: a do kit, ou um zoom que cubra a focal "normal"; senão o prime mais próximo */
function lentePadrao(lista,P){
 const normal=50/(P.sn.crop||1);
 const cobre=L=>normal>=L.fmin*.98&&normal<=L.fmax*1.02;
 let L=lista.find(x=>x.kit)||lista.find(x=>x.tipo==="zoom"&&cobre(x)&&x.origem==="catalogo"&&x.abMax<=4);
 if(!L)L=lista.find(x=>x.tipo==="zoom"&&cobre(x));
 if(!L){let b=1e9;lista.forEach(x=>{const d=Math.abs(Math.log(((x.fmin*x.fmax)**.5)/normal));if(d<b){b=d;L=x}})}
 return L||lista[0]}
/* escolhe lente + focal para um enquadramento em focal equivalente (35 mm) */
function lentePara(lista,P,eq,atual){
 const alvo=eq/(P.sn.crop||1);let best=null,bs=1e9;
 lista.forEach(L=>{
  const dentro=alvo>=L.fmin*.97&&alvo<=L.fmax*1.03;
  const foc=clamp(alvo,L.fmin,L.fmax);
  const erro=Math.abs(Math.log(foc/alvo));
  if(erro>.14)return;
  let s=erro*20+(dentro&&L.tipo==="zoom"?0:0)+L.abAt(foc)*.9+(atual&&L.id===atual.id?-1.5:0)+(L.adaptada?1.5:0)+(L.tipo==="zoom"?.3:0);
  if(s<bs){bs=s;best={L,focal:foc}}});
 return best}

/* ============ exposição automática ============ */
const idxT=t=>U.maisPerto(E.TEMPOS,t),idxAb=n=>U.maisPerto(E.AB,n);
/* pref: "prog" (programa), "av" (abertura dada em f), "abertura" (a mais aberta possível), "movimento" (tempo mais curto possível)
   devolve {f,t,iso}; "iso" só muda em automático de ISO (digital) */
function ae(P,L,focal,evCena,iso,opts){
 opts=opts||{};const ec=opts.ec||0,K=()=>Math.pow(2,evCena-ec)*iso/100;
 const crop=P.sn.crop||1,Nopen=L.abAt(focal),Nclose=L.abMin,tF=P.tRapido,tS=P.tLento;
 const snapN=n=>{n=clamp(n,Nopen,Nclose);let b=n,bd=1e9;E.AB.forEach(v=>{if(v<Nopen*.97||v>Nclose*1.03)return;const d=Math.abs(log2(v/n));if(d<bd){bd=d;b=v}});if(Math.abs(log2(Nopen/n))<bd)b=Nopen;return b};
 const snapT=t=>{t=clamp(t,tF,tS);let b=t,bd=1e9;E.TEMPOS.forEach(v=>{if(v<tF*.98||v>tS*1.02)return;const d=Math.abs(log2(v/t));if(d<bd){bd=d;b=v}});return b};
 const solve=iso2=>{
  const k=Math.pow(2,evCena-ec)*iso2/100;let N,t;
  if(opts.pref==="av"){N=snapN(opts.f);t=snapT(N*N/k)}
  else if(opts.pref==="abertura"){N=Nopen;t=N*N/k;if(t<tF){t=tF;N=snapN(Math.sqrt(k*t))}else t=snapT(t);t=snapT(N*N/k)}
  else if(opts.pref==="movimento"){t=tF;N=snapN(Math.sqrt(k*t));t=snapT(N*N/k)}
  else{const tSafe=clamp(1/Math.max(60,focal*crop*1.3),tF,tS);N=snapN(Math.sqrt(k*tSafe));t=snapT(N*N/k);if(t===tF||t===tS)N=snapN(Math.sqrt(k*t));t=snapT(N*N/k)}
  return{f:N,t,iso:iso2}};
 let r=solve(iso);
 if(opts.isoAuto&&P.isoDig){ /* sobe o ISO até o tempo ficar seguro (ou até o limite) */
  const lim=opts.isoMax||P.isoDig[P.isoDig.length-1],tSeg=clamp(1/Math.max(60,focal*crop*1.3),tF,tS);
  for(const v of P.isoDig){if(v<iso||v>lim)continue;r=solve(v);if(r.t<=tSeg*1.05)break}}
 return r}

JG.cam={perfil,lentesDe,lentePadrao,lentePara,lenteEmbutida,parseTexto,ae,abAt,lente,genericas,NOME,tRapido,isoDigital,isoDeFilme,FILME_POSES};
})();
/* ===== Fotografar · 3/5 · o jogo: visor, controles, disparo, pontuação, galeria "Rolo" =====
   Usa window.CENAS (motor) e JG.cam (14-jogo-2). Estilos: src/css/jogo.css. Design: docs/JOGO-DESIGN.md */
(function(){
"use strict";
const JG=window.JG,U=JG.u,E=JG.esc,ES=U.ES,clamp=U.clamp,vir=U.vir;
const $$=(s,r)=>(r||document).querySelector(s),qa=(s,r)=>[...(r||document).querySelectorAll(s)];
const root=()=>$$("#jogo");
const RM=matchMedia("(prefers-reduced-motion: reduce)");
const say=(m,a)=>{try{window.toast(m,a)}catch(e){}};

/* ---------- progresso (localStorage, validado) ---------- */
let PR={v:1,m:{},b:{},n:0,cams:[],som:1,grade:0,rolo:[]};
(function(){const j=JG.ler(JG.KEY);if(!j||typeof j!=="object")return;
 if(j.m&&typeof j.m==="object")Object.keys(j.m).forEach(k=>{if(/^[a-z0-9]{2,8}$/.test(k))PR.m[k]=U.num(j.m[k],0,3,0)|0});
 if(j.b&&typeof j.b==="object")Object.keys(j.b).forEach(k=>{if(/^[a-z0-9-]{2,24}$/.test(k))PR.b[k]=1});
 PR.n=U.num(j.n,0,1e6,0)|0;PR.cams=(Array.isArray(j.cams)?j.cams:[]).filter(x=>typeof x==="string"&&B[x]).slice(0,60);
 PR.som=j.som===0?0:1;PR.grade=j.grade?1:0})();
const ALB=(()=>{const a=JG.ler(JG.KALB);return(Array.isArray(a)?a:[]).filter(x=>x&&typeof x==="object"&&typeof x.th==="string"&&/^data:image\/jpeg;base64,[A-Za-z0-9+\/=]+$/.test(x.th)&&B[x.cam]&&x.o&&typeof x.o==="object").slice(0,30)})();
function salvaPR(){PR.rolo=[];JG.gravar(JG.KEY,{v:1,m:PR.m,b:PR.b,n:PR.n,cams:PR.cams,som:PR.som,grade:PR.grade});avisoMem()}
function salvaAlb(){let ok=JG.gravar(JG.KALB,ALB);while(!ok&&ALB.length>1){ALB.pop();ok=JG.gravar(JG.KALB,ALB)}avisoMem();return ok}
function avisoMem(){const e=$$("#jg-mem");if(e)e.hidden=!JG.arm.mem}

/* ---------- missões: 3 estrelas cumulativas, cada meta mostra valor × limite ---------- */
const abs=Math.abs;
const CR={
 ex:t=>({r:"Exposição certa",f:(m)=>({ok:abs(m.expo)<=t,v:"erro de "+U.n1(abs(m.expo))+" passo (máx. "+U.n1(t)+")"})}),
 nit:n=>({r:"Alvo nítido e no quadro",f:m=>({ok:m.alvo.noQuadro&&m.alvo.nitido>=n,v:m.alvo.noQuadro?"nitidez "+Math.round(m.alvo.nitido*100)+"% (mín. "+Math.round(n*100)+"%)":"o alvo saiu do quadro"})}),
 fmin:p=>({r:"Fundo bem desfocado",f:m=>({ok:m.fundo.desfoquePx>=p,v:U.n1(m.fundo.desfoquePx)+" px (mín. "+p+")"})}),
 fmax:p=>({r:"Fundo também nítido",f:m=>({ok:m.fundo.desfoquePx<=p,v:U.n1(m.fundo.desfoquePx)+" px (máx. "+p+")"})}),
 mov:p=>({r:"Movimento congelado",f:m=>({ok:m.borraMovPx<=p,v:"borrão de "+U.n1(m.borraMovPx)+" px (máx. "+p+")"})}),
 movmin:p=>({r:"Borrão de movimento (de propósito)",f:m=>({ok:m.borraMovPx>=p,v:"borrão de "+U.n1(m.borraMovPx)+" px (mín. "+p+")"})}),
 rui:p=>({r:"Pouco ruído",f:m=>({ok:m.ruido<=p,v:"ruído "+Math.round(m.ruido*100)+"% (máx. "+Math.round(p*100)+"%)"})}),
 tre:p=>({r:"Sem tremor",f:m=>({ok:m.borraTremorPx<=p,v:"tremor "+U.n1(m.borraTremorPx)+" px (máx. "+p+")"})}),
 fov:(a,b)=>({r:a>0?"Grande-angular":"Teleobjetiva",f:m=>({ok:m.fovH>=a&&m.fovH<=b,v:"campo de visão "+Math.round(m.fovH)+"° ("+(a>0?"mín. "+a:"máx. "+b)+"°)"})}),
 chei:(a,b)=>({r:"Enquadramento do alvo",f:m=>({ok:m.alvo.noQuadro&&m.alvo.cheio>=a&&m.alvo.cheio<=b,v:"ocupa "+Math.round(m.alvo.cheio*100)+"% da altura (entre "+Math.round(a*100)+" e "+Math.round(b*100)+"%)"})}),
 clip:(a,b)=>({r:"Luzes e sombras preservadas",f:m=>({ok:m.clipAlto<=a&&m.clipBaixo<=b,v:"estourado "+Math.round(m.clipAlto*100)+"%, chapado "+Math.round(m.clipBaixo*100)+"%"})}),
 tmin:s=>({r:"Tempo longo",f:(m,o)=>({ok:o.t>=s,v:"tempo "+U.fT(o.t)+" (mín. "+U.fT(s)+")"})}),
 tmax:s=>({r:"Tempo curto o bastante",f:(m,o)=>({ok:o.t<=s,v:"tempo "+U.fT(o.t)+" (máx. "+U.fT(s)+")"})}),
 tri:()=>({r:"Com tripé",f:(m,o,x)=>({ok:!!x.tripe,v:x.tripe?"tripé ligado":"sem tripé"})})};
const MIS=[
 {id:"pai1",c:"paisagem",t:"Do primeiro plano ao infinito",p:"Rocha e montanha nítidas ao mesmo tempo: foque na distância hiperfocal e feche a abertura.",d:"Abertura f/8 a f/16 e foco por volta de 2 a 4 m.",s:[[CR.ex(1)],[CR.nit(.9),CR.fmax(1.5)],[CR.fov(55,180),CR.rui(.35),CR.tre(1.2)]]},
 {id:"pai2",c:"paisagem",t:"Só a rocha",p:"Isole o primeiro plano: a montanha deve ficar macia.",d:"Abertura grande, focal longa e foco na rocha.",e:"Pede sensor médio ou grande.",s:[[CR.ex(1)],[CR.nit(.9),CR.fmin(5)],[CR.fmin(12)]]},
 {id:"pai3",c:"paisagem",v:"pordosol",t:"Pôr do sol sem queimar",p:"Preserve luzes e sombras no fim da tarde.",d:"ISO baixo e tripé deixam a foto limpa.",s:[[CR.ex(1)],[CR.clip(.06,.18)],[CR.rui(.3),CR.tre(1)]]},
 {id:"urb1",c:"urbana",t:"A rua inteira",p:"Mostre a rua toda, tudo nítido.",d:"Grande-angular e abertura média.",s:[[CR.ex(1)],[CR.nit(.9),CR.fmax(2)],[CR.fov(60,180)]]},
 {id:"urb2",c:"urbana",t:"O letreiro",p:"O letreiro legível e grande no quadro, fundo suave.",d:"Aproxime com o zoom e use abertura mais aberta.",s:[[CR.ex(1)],[CR.nit(.9),CR.chei(.25,.9)],[CR.fmin(6)]]},
 {id:"urb3",c:"urbana",t:"Rua achatada pela tele",p:"Teleobjetiva comprime as distâncias.",d:"Zoom no máximo e tempo curto contra o tremor.",s:[[CR.ex(1)],[CR.nit(.9),CR.fov(0,15)],[CR.fov(0,8),CR.tre(1.2)]]},
 {id:"ret1",c:"retrato",t:"Separe do fundo",p:"Olhos nítidos, fundo borrado.",d:"85 mm ou mais, abertura bem aberta, foco na pessoa.",s:[[CR.ex(1)],[CR.nit(.9),CR.fmin(10)],[CR.fmin(25),CR.chei(.4,.95),CR.ex(.7)]]},
 {id:"ret2",c:"retrato",t:"Bokeh das luzes",p:"Transforme o fundo em manchas macias.",d:"A lente mais aberta que tiver e tele.",e:"Pede sensor grande e lente f/2 ou mais aberta.",s:[[CR.ex(1)],[CR.nit(.9),CR.fmin(20)],[CR.fmin(40),CR.chei(.3,.95)]]},
 {id:"ret3",c:"retrato",t:"Retrato ambiental",p:"Pessoa e lugar nítidos, contando a história.",d:"Grande-angular e abertura média.",s:[[CR.ex(1)],[CR.nit(.9),CR.fmax(5)],[CR.fov(45,180),CR.chei(.4,1)]]},
 {id:"mov1",c:"movimento",t:"Congele o ciclista",p:"Nenhum borrão: o ciclista parado no ar.",d:"Tempo de 1/1000 ou menos; compense com abertura ou ISO.",s:[[CR.ex(1)],[CR.nit(.5),CR.mov(1.5)],[CR.mov(1),CR.nit(.9),CR.rui(.45)]]},
 {id:"mov2",c:"movimento",t:"Panorâmica",p:"Ciclista nítido, fundo riscado: acompanhe o ciclista.",d:"Ligue 'Acompanhar', tempo lento (1/30), mão livre.",s:[[CR.ex(1)],[CR.nit(.5),CR.mov(4),CR.tmin(1/125)],[CR.tmin(1/60),CR.tmax(1/8),CR.mov(3)]]},
 {id:"mov3",c:"movimento",t:"Fantasma de longa exposição",p:"Fundo parado e nítido, ciclista como um rastro.",d:"Tripé e tempo longo.",s:[[CR.ex(1)],[CR.movmin(12),CR.tre(1)],[CR.movmin(25),CR.tri()]]},
 {id:"not1",c:"noturna",t:"Rua à noite, sem tripé",p:"Foto clara e sem tremor na mão.",d:"Abertura máxima, ISO alto, tempo seguro.",s:[[CR.ex(1)],[CR.tre(1.5)],[CR.rui(.45)]]},
 {id:"not2",c:"noturna",t:"Rastros de luz",p:"Tempo longo no tripé.",d:"Tripé, 2 s ou mais, ISO baixo.",s:[[CR.ex(1)],[CR.tmin(2),CR.tri(),CR.tre(.5)],[CR.rui(.25)]]},
 {id:"not3",c:"noturna",t:"Neon em bokeh",p:"Luzes do fundo viram discos macios.",d:"Abertura máxima e tele.",e:"Lente luminosa ajuda muito.",s:[[CR.ex(1)],[CR.nit(.8),CR.fmin(8)],[CR.rui(.5),CR.tre(1.5)]]}];
function avalia(mi,m,o,x){const it=[];let est=0,vivo=true;
 mi.s.forEach((cs,i)=>{let ok=true;cs.forEach(c=>{const r=c.f(m,o,x);it.push({e:i+1,r:c.r,ok:r.ok,v:r.v});if(!r.ok)ok=false});if(vivo&&ok)est=i+1;else vivo=false});
 return{est,it}}
/* "porquê": até 3 frases sobre os números mais marcantes */
function porque(m,o,x){const L=[],f=U.fN(o.f),t=U.fT(o.t);
 if(m.expo>1)L.push("Superexposta em "+U.fEv(m.expo)+": feche a abertura, use tempo mais curto ou ISO menor.");
 else if(m.expo<-1)L.push("Subexposta em "+U.fEv(m.expo)+": abra a abertura, use tempo mais longo ou ISO maior (o fotômetro ajuda).");
 else L.push("Exposição boa ("+U.fEv(m.expo)+").");
 if(m.fundo.desfoquePx>=15)L.push("O fundo ficou bem desfocado ("+Math.round(m.fundo.desfoquePx)+" px) porque a abertura "+f+" com "+U.fMm(o.focal)+" dá pouca profundidade de campo.");
 else if(m.fundo.desfoquePx<2)L.push("O fundo ficou nítido: abertura "+f+" e focal curta dão muita profundidade de campo.");
 if(m.borraMovPx>3)L.push("O alvo borrou ("+U.n1(m.borraMovPx)+" px): com "+t+" s ele andou durante a exposição.");
 else if(m.borraTremorPx>1.5)L.push("Tremor de mão ("+U.n1(m.borraTremorPx)+" px): com "+U.fMm(o.focal)+" o tempo seguro seria perto de 1/"+Math.round(o.focal*x.crop)+" s, ou use tripé.");
 else if(m.ruido>.5)L.push("Ruído alto: ISO "+o.iso+" num sensor "+(x.crop>2?"pequeno":"destes")+" aparece nas sombras.");
 else if(m.alvo.nitido<.7&&m.alvo.noQuadro)L.push("O alvo está fora de foco: ajuste a distância de foco (alvo a "+U.fD(m.alvo.dist)+").");
 return L.slice(0,3)}
const SELOS=[
 ["daguerre","Daguerre","Primeira foto: Daguerre divulgou o primeiro processo fotográfico prático, em 1839.",x=>PR.n>=1],
 ["adams","Ansel Adams · f/64","3 estrelas em 'Do primeiro plano ao infinito': tudo nítido, como o Grupo f/64.",x=>PR.m.pai1===3],
 ["cartier","Cartier-Bresson","3 estrelas congelando o ciclista: o instante decisivo.",x=>PR.m.mov1===3],
 ["brassai","Brassaï","3 estrelas nos rastros de luz: a noite com longa exposição.",x=>PR.m.not2===3],
 ["karsh","Karsh","3 estrelas no retrato com fundo separado.",x=>PR.m.ret1===3],
 ["eastman","Eastman","Primeiro rolo revelado: 'você aperta o botão, nós fazemos o resto'.",x=>!!PR.b.eastman&&false],
 ["dez","Dez disparos","Dez fotos tiradas.",x=>PR.n>=10],
 ["coleciona","Colecionador","Fotografou com 3 câmeras diferentes.",x=>PR.cams.length>=3]];
function checaSelos(ev){SELOS.forEach(s=>{if(!PR.b[s[0]]&&(s[0]==="eastman"?ev==="rolo":s[3]())){PR.b[s[0]]=1;say("Novo selo: "+s[1])}})}

/* ---------- estado do estúdio ---------- */
const S={camId:null,P:null,lentes:[],L:null,focal:50,f:2.8,t:1/125,iso:400,foco:3,mira:{x:0,y:0},tripe:0,tripeBusy:0,cena:"retrato",varId:"",grade:0,mis:null,ec:0,
 filmIso:400,cor:true,pend:[],view:"estudio",last:null,prev:null,anim:!RM.matches,tempo:0,pan:0,sel:[],m:null,busy:false,dirty:true,ladders:{}};
const cenaObj=()=>CENAS.cena(S.cena);
const evCena=()=>{const c=cenaObj(),v=(c.variantes||[]).find(x=>x.id===S.varId);return v?v.ev:c.ev};
function escadas(){const P=S.P,L=S.L,Nopen=L.abAt(S.focal);
 const ab=E.AB.filter(v=>v>Nopen*1.03&&v<=L.abMin*1.02);ab.push(Math.round(Nopen*10)/10);
 if(L.travaAb)ab.splice(0,ab.length,Math.round(Nopen*10)/10);
 const t=E.TEMPOS.filter(v=>v>=P.tRapido*.98&&v<=P.tLento*1.02);
 const iso=P.filme?[S.filmIso]:P.isoDig;
 S.ladders={ab,t,iso}}
const snap=(arr,v)=>arr[U.maisPerto(arr,v)];
function autoExp(){const P=S.P;
 if(P.modo==="manual")return;
 if(P.modo==="fixo"){S.f=Math.round(S.L.abMax*10)/10;S.t=P.tRapido;return}
 const r=JG.cam.ae(P,S.L,S.focal,evCena(),(P.filme?S.filmIso:S.iso),P.modo==="av"?{pref:"av",f:S.f,ec:S.ec}:{pref:"prog",ec:S.ec});
 S.f=r.f;S.t=r.t}
/* ponto de partida razoável no modo manual: usa o medidor (como se fosse o programa automático), uma vez só */
function expInicial(){const P=S.P;if(!P||P.modo!=="manual")return;
 try{const noite=S.cena==="noturna";
  if(!P.filme&&!noite)S.iso=snap(S.ladders.iso,100);
  const f0=snap(S.ladders.ab,noite?S.L.abAt(S.focal):Math.max(S.L.abAt(S.focal),5.6));
  const r=JG.cam.ae(P,S.L,S.focal,evCena(),P.filme?S.filmIso:S.iso,{pref:"av",f:f0,ec:0});
  if(r&&r.f>0&&r.t>0){S.f=snap(S.ladders.ab,r.f);S.t=snap(S.ladders.t,r.t)}}catch(e){}}
function setCam(id,keepScene){
 const c=B[id];if(!c)return;const P=JG.cam.perfil(c);if(!P){return}
 S.camId=id;S.P=P;const l=JG.cam.lentesDe(P);
 S.lentes=P.fixa?l:[].concat(l.catalogo,l.genericas);
 S.L=P.fixa?l[0]:JG.cam.lentePadrao(S.lentes,P);
 S.focal=S.L.pontos?S.L.pontos[0]:clamp(50/(P.sn.crop||1),S.L.fmin,S.L.fmax);
 if(P.filme){S.filmIso=snap(P.isoFilm,400);S.cor=true;S.pend=[]}
 S.iso=P.filme?S.filmIso:snap(P.isoDig,400);
 S.tripe=0;S.f=S.L.abAt(S.focal);S.t=1/125;escadas();
 S.f=snap(S.ladders.ab,Math.max(S.f,4));S.t=snap(S.ladders.t,1/125);
 S.foco=P.focoFixo||3;expInicial();autoExp();S.dirty=true}
function mudaLente(L,focal){S.L=L;S.focal=focal!=null?focal:(L.pontos?L.pontos[0]:clamp(S.focal,L.fmin,L.fmax));escadas();S.f=snap(S.ladders.ab,S.f);autoExp();S.dirty=true}

/* ---------- parâmetros para o motor ---------- */
const semente=()=>1234;
function params(q,tempo){const P=S.P,L=S.L;const is=(L.is||0)+P.corpoIS;
 const o={cena:S.cena,variante:S.varId||undefined,sensor:P.sn,focal:S.focal,f:S.f,t:S.t,iso:P.filme?S.filmIso:S.iso,foco:S.foco,mira:{x:S.mira.x,y:S.mira.y},
  tremor:S.tripe?0:1/Math.pow(2,is*.75),pan:S.pan,tempo:tempo==null?S.tempo:tempo,semente:semente(),vinheta:L.vinheta,nitidez:L.nitidez,lamelas:L.lamelas,qualidade:q};
 if(P.filme)o.filme={iso:S.filmIso,cor:S.cor,grao:1};return o}
const extra=()=>({crop:S.P.sn.crop||1,tripe:S.tripe});

/* ---------- montagem da tela ---------- */
const IC={sound:'<path d="M4 9v6h4l5 4V5L8 9z"/><path d="M16.5 9a4 4 0 010 6"/>',mute:'<path d="M4 9v6h4l5 4V5L8 9z"/><path d="M17 9l4 6M21 9l-4 6"/>'};
const ic=k=>'<svg class="ic" viewBox="0 0 24 24" aria-hidden="true">'+IC[k]+'</svg>';
function dial(id,lb,dica){return'<div class="jg-dial" data-dial="'+id+'" role="group" aria-label="'+lb+'"><span class="jg-dl" title="'+ES(dica)+'">'+lb+'</span><button type="button" class="jg-st" data-d="'+id+'" data-s="-1" aria-label="'+lb+': menos luz">‹</button><output id="jg-o-'+id+'" aria-live="off"></output><button type="button" class="jg-st" data-d="'+id+'" data-s="1" aria-label="'+lb+': mais luz">›</button></div>'}
function mount(){
 const el=root();if(!el||el.dataset.m)return;el.dataset.m="1";
 if(!window.CENAS){el.innerHTML='<div class="gw jg"><h2>Fotografar</h2><p class="sub">O motor de cenas ainda não está nesta versão do site.</p></div>';return}
 const my=[...MY].filter(i=>B[i]);
 el.innerHTML='<div class="gw jg"><h2>Fotografar</h2><p class="sub">Escolha a câmera, olhe pelo visor, ajuste a luz e dispare. A cada foto você vê o porquê do resultado.</p>'+
 '<div class="jg-modos" role="tablist" aria-label="Modos">'+[["livre","Livre"],["missoes","Missões"],["rolo","Rolo"]].map((x,i)=>'<button type="button" role="tab" id="jg-t-'+x[0]+'" data-modo="'+x[0]+'" aria-selected="'+(i===0)+'" tabindex="'+(i===0?0:-1)+'">'+x[1]+'</button>').join("")+'</div>'+
 '<p class="sub" id="jg-mem" hidden>Este navegador não deixa salvar: o progresso vale só até fechar a página.</p>'+
 '<div id="jg-estudio"><div class="jg-pauta" id="jg-pauta" hidden></div><div class="jg-main"><div class="jg-stage"><div class="jg-cam" id="jg-cam"><div class="jg-vf" id="jg-vf" tabindex="0" role="group" aria-label="Visor da câmera. Setas movem o enquadramento. Espaço dispara."><canvas id="jg-cv" width="480" height="320"></canvas><div class="jg-grade" id="jg-grade"></div><div class="jg-foco" id="jg-foco"></div><div class="jg-hud" id="jg-hud"></div><div class="jg-tre" id="jg-tre" hidden>Tremor!</div><div class="jg-black" id="jg-black"></div></div>'+
 '<div class="jg-meter" id="jg-meter" role="meter" aria-label="Fotômetro" aria-valuemin="-3" aria-valuemax="3"><span class="jg-ticks"></span><i id="jg-agulha"></i></div>'+
 '<div class="jg-rule" id="jg-rule"><div class="jg-dof" id="jg-dof"></div><i class="jg-mk a" id="jg-mka" title="Alvo"></i><i class="jg-mk b" id="jg-mkb" title="Fundo"></i><input type="range" id="jg-foco-r" min="0" max="1000" step="1" aria-label="Distância de foco"></div><p class="sub jg-fov" id="jg-fov"></p></div>'+
 '<div class="jg-rev" id="jg-rev" hidden></div></div>'+
 '<div class="jg-ctl"><div class="jg-row"><label class="jg-f">Câmera<input class="in" id="jg-cam-i" list="jg-cam-l" autocomplete="off" aria-label="Câmera"></label><datalist id="jg-cam-l">'+C_LIST()+'</datalist></div><div class="tch" id="jg-minhas">'+my.map(i=>'<button type="button" class="qc" data-cam="'+i+'">★ '+ES(B[i].n)+'</button>').join("")+'</div>'+
 '<div class="jg-row"><label class="jg-f">Lente<select class="sl" id="jg-lente" aria-label="Lente"></select></label></div>'+
 '<div class="jg-row"><label class="jg-f">Cena<select class="sl" id="jg-cena" aria-label="Cena">'+CENAS.lista.map(c=>'<option value="'+ES(c.id)+'">'+ES(c.nome)+'</option>').join("")+'</select></label><label class="jg-f" id="jg-varw">Variante<select class="sl" id="jg-var" aria-label="Variante da cena"></select></label></div>'+
 '<label class="jg-f">Zoom <output id="jg-o-focal"></output><input type="range" id="jg-zoom" min="0" max="1000" aria-label="Distância focal (anel de zoom)"></label><div class="tch" id="jg-eqs"></div>'+
 dial("ab","Abertura","f menor = mais luz e fundo mais desfocado")+dial("t","Tempo","tempo longo = mais luz, mas borra movimento e tremor")+dial("iso","ISO","ISO alto = mais luz, mais ruído")+
 '<div class="jg-row" id="jg-filmw" hidden><label class="jg-f">Filme<select class="sl" id="jg-filme" aria-label="ISO do filme"></select></label><label class="ck"><input type="checkbox" id="jg-cor" checked> Cor</label></div>'+
 '<div class="tch" id="jg-focop"></div>'+
 '<div class="tch"><button type="button" class="btn" id="jg-tri" aria-pressed="false">Tripé</button><button type="button" class="btn" id="jg-grd" aria-pressed="false">Grade</button><button type="button" class="btn" id="jg-pan" aria-pressed="false">Acompanhar</button><button type="button" class="btn" id="jg-som" aria-pressed="true">Som</button><button type="button" class="btn" id="jg-cen">Enquadrar alvo</button></div>'+
 '<p class="sub" id="jg-nota"></p><button type="button" class="btn p jg-shut" id="jg-shut">Disparar</button><p class="jg-rolo" id="jg-rolo-st" hidden></p>'+
 '<details class="jg-atal"><summary>Atalhos do teclado</summary><p class="sub">Setas: enquadrar · A: abertura · T: tempo · I: ISO · F: foco · + e −: zoom · (Shift inverte) · Espaço ou Enter: disparar · G: grade · E: tripé · M: mudo. Limites de tempo e ISO são típicos da categoria e da época da câmera, não as especificações do modelo.</summary></details></div></div></div>'+
 '<div id="jg-miss" hidden></div><div id="jg-galeria" hidden></div><div id="jg-live" class="sr" aria-live="polite"></div></div>';
 ligar();setCam(PICK_DEFAULT());ui();renderMis();avisoMem();loop()}
function C_LIST(){return C.map(c=>'<option value="'+ES(qn(c)+" ("+c.y+")")+'">').join("")}
function PICK_DEFAULT(){const i=["40d","e3000n","ss80"].concat([...MY]).find(x=>B[x]);return i||C[0].id}

/* ---------- interface: atualizar valores ---------- */
function ui(){
 const P=S.P,L=S.L;if(!P)return;
 $$("#jg-cam-i").value=qn(P.c)+" ("+P.c.y+")";
 const sel=$$("#jg-lente");
 const grp=(t,a)=>a.length?'<optgroup label="'+t+'">'+a.map(x=>'<option value="'+S.lentes.indexOf(x)+'">'+ES(x.nome)+(x.adaptada?" (adaptador)":"")+'</option>').join("")+'</optgroup>':"";
 if(P.fixa)sel.innerHTML='<option value="0">'+ES(L.nome)+'</option>';
 else sel.innerHTML=grp("Catálogo do site",S.lentes.filter(x=>x.origem==="catalogo"))+grp("Genéricas (didáticas)",S.lentes.filter(x=>x.origem==="generica"));
 sel.value=String(S.lentes.indexOf(L));sel.disabled=P.fixa;
 $$("#jg-cena").value=S.cena;
 const vs=cenaObj().variantes||[];$$("#jg-varw").hidden=!vs.length;$$("#jg-var").innerHTML=vs.map(v=>'<option value="'+ES(v.id)+'">'+ES(v.nome)+'</option>').join("");if(vs.length){if(!vs.some(v=>v.id===S.varId))S.varId=vs[0].id;$$("#jg-var").value=S.varId}else S.varId="";
 $$("#jg-cena").disabled=!!S.mis;$$("#jg-var").disabled=!!S.mis;
 const z=$$("#jg-zoom");z.disabled=L.fmin===L.fmax;z.value=String(Math.round(1000*Math.log(S.focal/L.fmin)/Math.max(1e-9,Math.log(L.fmax/L.fmin))||0));
 if(L.pontos){z.max=1;z.step=1;z.value=Math.abs(S.focal-L.pontos[0])<Math.abs(S.focal-L.pontos[1])?0:1}else{z.max=1000;z.step=1}
 $$("#jg-o-focal").textContent=U.fMm(S.focal)+" (equiv. "+Math.round(S.focal*(P.sn.crop||1))+" mm)";
 $$("#jg-eqs").innerHTML=!P.fixa?[24,35,50,85,135,200].map(e=>'<button type="button" class="qc" data-eq="'+e+'">'+e+'</button>').join(""):L.pontos?L.pontos.map((x,i)=>'<button type="button" class="qc" data-pt="'+i+'">'+Math.round(x)+' mm</button>').join(""):"";
 const man=P.modo==="manual";
 const set=(id,txt,dis)=>{const o=$$("#jg-o-"+id);o.textContent=txt;qa('[data-d="'+id+'"]').forEach(b=>b.disabled=dis)};
 set("ab",U.fN(S.f),!(man||P.modo==="av")||S.ladders.ab.length<2);set("t",U.fT(S.t),!man||S.ladders.t.length<2);
 set("iso",P.filme?"ISO "+S.filmIso+" (rolo)":String(S.iso),P.filme||S.ladders.iso.length<2);
 $$("#jg-filmw").hidden=!P.filme;if(P.filme){const fs=$$("#jg-filme");fs.innerHTML=P.isoFilm.map(v=>'<option>'+v+'</option>').join("");fs.value=String(S.filmIso);fs.disabled=P.instant||S.pend.length>0;$$("#jg-cor").checked=S.cor;$$("#jg-cor").disabled=S.pend.length>0}
 $$("#jg-nota").textContent=({manual:"Controle total da exposição.",av:"Prioridade de abertura: você escolhe a abertura, a câmera escolhe o tempo.",auto:"Câmera automática: ela escolhe abertura e tempo. Use o zoom, o foco e o tripé.",fixo:"Câmera simples: tempo e abertura fixos. Escolha o filme (ISO) para acertar a luz."})[P.modo]+(P.aprox?"":"")+" Limites: tempo "+U.fT(P.tRapido)+" a "+U.fT(P.tLento)+" (típicos da categoria).";
 const fp=$$("#jg-focop");fp.innerHTML=P.focoFixo?'<span class="sub">Foco fixo.</span>':'<button type="button" class="qc" data-fp="a">Foco no alvo</button><button type="button" class="qc" data-fp="b">Foco no fundo</button><button type="button" class="qc" data-fp="i">Foco ∞</button>';
 $$("#jg-foco-r").disabled=!!P.focoFixo||(P.af&&!P.mf);
 $$("#jg-tri").setAttribute("aria-pressed",!!S.tripe);$$("#jg-grd").setAttribute("aria-pressed",!!PR.grade);$$("#jg-grade").hidden=!PR.grade;
 $$("#jg-som").setAttribute("aria-pressed",!!PR.som);$$("#jg-pan").hidden=!(cenaObj().velocidadeAlvo>0);$$("#jg-pan").setAttribute("aria-pressed",!!S.pan);
 const cv=$$("#jg-cv"),w=480,h=Math.round(w*P.sn.h/P.sn.w);if(cv.height!==h){cv.height=h}$$("#jg-vf").style.aspectRatio=P.sn.w+"/"+P.sn.h;
 filmSt();dist();S.dirty=true}
const fz=p=>p>=1000?Infinity:0.3*Math.pow(100/0.3,p/1000);
const zf=d=>!isFinite(d)||d>=100?1000:clamp(1000*Math.log(d/0.3)/Math.log(100/0.3),0,1000);
function dist(){$$("#jg-foco-r").value=Math.round(zf(S.foco))}
function filmSt(){const e=$$("#jg-rolo-st"),P=S.P;if(!P.filme){e.hidden=true;return}e.hidden=false;
 e.innerHTML='Rolo na câmera: <b>'+S.pend.length+' / '+P.poses+'</b> poses. '+(S.pend.length?'<button type="button" class="btn" id="jg-rev-b">Revelar rolo</button>':'A foto só aparece depois de revelar.')}

/* ---------- laço do visor ---------- */
let raf=0,ult=0;
function ativo(){const e=root();return e&&!e.classList.contains("hide")&&!document.hidden&&S.P&&S.view==="estudio"&&$$("#jg-estudio")&&!$$("#jg-estudio").hidden}
function loop(){raf=requestAnimationFrame(ts=>{loop();if(!ativo())return;const fps=cenaObj().velocidadeAlvo>0?18:10;
 if(!(S.dirty||(S.anim&&ts-ult>1000/fps)))return;if(ts-ult<45)return;ult=ts;
 if(S.anim&&!S.dirtyOnly)S.tempo=(performance.now()/1000)%Math.max(1,cenaObj().duracao||10);
 desenha()})}
function desenha(){S.dirty=false;autoExp();$$("#jg-o-ab").textContent=U.fN(S.f);$$("#jg-o-t").textContent=U.fT(S.t);
 const cv=$$("#jg-cv");let m;try{m=CENAS.render(cv,params("visor"))}catch(e){return}
 S.m=m;hud(m)}
function hud(m){
 const meter=$$("#jg-meter"),e=clamp(m.expo,-3.3,3.3);$$("#jg-agulha").style.left=((e+3.3)/6.6*100)+"%";
 const cor=Math.abs(m.expo)<=.4?"ok":Math.abs(m.expo)<=1.2?"mid":"ruim";meter.dataset.q=cor;
 const txt=Math.abs(m.expo)<=.4?"exposição certa":m.expo>0?"superexposta":"subexposta";
 meter.setAttribute("aria-valuenow",U.n1(e));meter.setAttribute("aria-valuetext",U.fEv(m.expo)+" passos, "+txt);
 $$("#jg-hud").innerHTML='<span>'+U.fT(S.t)+'</span><span>'+U.fN(S.f)+'</span><span>ISO '+(S.P.filme?S.filmIso:S.iso)+'</span><span>'+Math.round(S.focal)+' mm</span><span>'+U.fD(S.foco)+'</span>';
 const f=$$("#jg-foco");f.dataset.q=m.alvo.noQuadro?(m.alvo.nitido>=.9?"ok":m.alvo.nitido>=.6?"mid":"ruim"):"fora";
 $$("#jg-tre").hidden=!(m.borraTremorPx>=1.5);
 const to=d=>isFinite(d)?zf(d)/10:100;
 const dof=$$("#jg-dof"),a=to(m.dof.perto),b=isFinite(m.dof.longe)?to(m.dof.longe):100;dof.style.left=a+"%";dof.style.width=Math.max(.8,b-a)+"%";
 $$("#jg-mka").style.left=to(m.alvo.dist)+"%";$$("#jg-mkb").style.left=to(m.fundo.dist)+"%";
 $$("#jg-fov").textContent="Campo de visão "+Math.round(m.fovH)+"° · profundidade de campo "+U.fD(m.dof.perto)+" a "+U.fD(m.dof.longe)+" · hiperfocal "+U.fD(m.hiperfocal);
 const lv=$$("#jg-live");const k=Math.round(m.expo*2);if(S.lastK!==k){S.lastK=k;clearTimeout(S.lt);S.lt=setTimeout(()=>{lv.textContent="Fotômetro "+U.fEv(m.expo)+": "+txt},500)}}

/* ---------- ações ---------- */
function passo(id,s){const P=S.P,ar=S.ladders[id==="ab"?"ab":id==="t"?"t":"iso"];if(!ar)return;
 if(id==="ab"&&P.modo==="av"||P.modo==="manual"||id==="ab"&&P.modo==="av"){}
 const cur=id==="ab"?S.f:id==="t"?S.t:S.iso;let i=U.maisPerto(ar,cur);i=clamp(i+s,0,ar.length-1);
 if(id==="ab")S.f=ar[i];else if(id==="t")S.t=ar[i];else S.iso=ar[i];
 fecha();autoExp();ui()}
function zoomTo(p){const L=S.L;if(L.fmin===L.fmax)return;S.focal=L.pontos?L.pontos[p>=1?1:0]:L.fmin*Math.pow(L.fmax/L.fmin,clamp(p,0,1000)/1000);escadas();S.f=snap(S.ladders.ab,S.f);fecha();ui()}
function zoomStep(s){const L=S.L;if(L.fmin===L.fmax||L.pontos)return;S.focal=clamp(S.focal*Math.pow(2,s/6),L.fmin,L.fmax);escadas();S.f=snap(S.ladders.ab,S.f);fecha();ui()}
function foca(d){if(S.P.focoFixo)return;S.foco=d;fecha();dist();S.dirty=true}
function fecha(){if(S.view==="estudio"&&!$$("#jg-rev").hidden){$$("#jg-rev").hidden=true;$$("#jg-cam").hidden=false}S.dirty=true}
function toggleTri(){if(S.tripeBusy)return;if(S.tripe){S.tripe=0;ui();return}
 S.tripeBusy=1;const b=$$("#jg-tri");b.textContent="Montando…";$$("#jg-shut").disabled=true;
 setTimeout(()=>{S.tripe=1;S.tripeBusy=0;b.textContent="Tripé";$$("#jg-shut").disabled=false;ui()},RM.matches?600:2000)}
function enquadra(){const m=S.m;if(!m)return;const p=m.alvo.pos;S.mira.x=clamp(S.mira.x+(p.x-.5)*m.fovH/25,-1,1);S.mira.y=clamp(S.mira.y-(p.y-.5)*m.fovV/25,-1,1);S.dirty=true}
function setCena(id){S.cena=id;S.varId="";S.mira={x:0,y:0};S.pan=0;const c=cenaObj();S.foco=S.P.focoFixo||c.alvo.dist;expInicial();fecha();ui()}

/* som: clique sintetizado, só depois de um gesto */
let AC=null;
function clique(){if(!PR.som)return;try{AC=AC||new (window.AudioContext||window.webkitAudioContext)();const t=AC.currentTime;
 [[0,.03,1800],[.07,.02,3200]].forEach(a=>{const n=AC.createBufferSource(),b=AC.createBuffer(1,AC.sampleRate*a[1],AC.sampleRate),d=b.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=(Math.random()*2-1)*(1-i/d.length);n.buffer=b;const f=AC.createBiquadFilter();f.type="bandpass";f.frequency.value=a[2];const g=AC.createGain();g.gain.value=.25;n.connect(f);f.connect(g);g.connect(AC.destination);n.start(t+a[0])})}catch(e){}}

/* ---------- disparo ---------- */
function disparar(){
 if(S.busy||S.tripeBusy||!S.P)return;const P=S.P;
 if(P.filme&&S.pend.length>=P.poses){say("Rolo cheio: revele para continuar");return}
 S.busy=true;clique();const bk=$$("#jg-black");bk.classList.add("on");setTimeout(()=>bk.classList.remove("on"),RM.matches?0:180);
 const o=params("foto",S.tempo),snapx={cena:S.cena,varId:S.varId,cam:S.camId,lente:S.L.nome,tripe:S.tripe,mis:S.mis,crop:P.sn.crop||1};
 PR.n++;if(!PR.cams.includes(S.camId))PR.cams.push(S.camId);
 if(P.filme){S.pend.push({o,x:snapx});S.busy=false;filmSt();ui();$$("#jg-live").textContent="Pose "+S.pend.length+" de "+P.poses+" registrada no rolo.";say("Pose "+S.pend.length+"/"+P.poses+" no rolo");salvaPR();checaSelos();return}
 setTimeout(()=>{try{resultado(o,snapx)}catch(e){console.error(e)}S.busy=false},40)}
function fotoCanvas(o,w){const cv=document.createElement("canvas");cv.width=w;cv.height=Math.round(w*o.sensor.h/o.sensor.w);const m=CENAS.render(cv,Object.assign({},o,{qualidade:"foto"}));return{cv,m}}
function miss(id){return MIS.find(x=>x.id===id)}
function thumb(cv){const t=document.createElement("canvas");t.width=240;t.height=Math.round(240*cv.height/cv.width);t.getContext("2d").drawImage(cv,0,0,t.width,t.height);return t.toDataURL("image/jpeg",.7)}
function cartao(o,x,cv,m,extraHtml){
 const mi=x.mis?miss(x.mis):null,av=mi?avalia(mi,m,o,x):null,why=porque(m,o,x);
 if(av){const ant=PR.m[mi.id]||0;if(av.est>ant){PR.m[mi.id]=av.est}}
 const stars=av?'<div class="jg-stars" aria-label="'+av.est+' de 3 estrelas">'+[1,2,3].map(i=>'<span class="'+(i<=av.est?"on":"")+'">★</span>').join("")+'</div>':"";
 const chk=av?'<ul class="jg-chk">'+av.it.map(i=>'<li class="'+(i.ok?"ok":"no")+'"><b>'+(i.ok?"✓":"✗")+'</b> <small>'+i.e+'★</small> '+ES(i.r)+': '+ES(i.v)+'</li>').join("")+'</ul>':"";
 const met='<ul class="jg-met"><li>Exposição <b>'+U.fEv(m.expo)+'</b></li><li>Alvo <b>'+Math.round(m.alvo.nitido*100)+'%</b> nítido</li><li>Fundo <b>'+U.n1(m.fundo.desfoquePx)+' px</b> de desfoque</li><li>Movimento <b>'+U.n1(m.borraMovPx)+' px</b></li><li>Ruído <b>'+Math.round(m.ruido*100)+'%</b></li></ul>';
 const rev=$$("#jg-rev");
 rev.innerHTML='<div class="jg-ph"></div>'+stars+(mi?'<p class="sub"><b>'+ES(mi.t)+'</b></p>':'')+met+chk+'<ul class="jg-why">'+why.map(w=>'<li>'+ES(w)+'</li>').join("")+'</ul>'+
 '<div class="tch"><button type="button" class="btn p" data-a="outra">Tirar outra</button><button type="button" class="btn" data-a="ver">Ver em tela cheia</button><button type="button" class="btn" data-a="salvar">Salvar no rolo</button><button type="button" class="btn" data-a="baixar">Baixar PNG</button>'+(S.prev?'<button type="button" class="btn" data-a="comp">Comparar com a anterior</button>':'')+'</div><div id="jg-cmp"></div>';
 rev.querySelector(".jg-ph").append(cv);cv.classList.add("jg-zoomable");cv.title="Toque para ver em tela cheia";cv.onclick=()=>verAtual();cv.setAttribute("role","img");cv.setAttribute("aria-label","Foto tirada: exposição "+U.fEv(m.expo));
 rev.hidden=false;$$("#jg-cam").hidden=true;
 S.last={o,x,m,cv,av};$$("#jg-live").textContent=av?"Resultado: "+av.est+" de 3 estrelas.":"Foto revelada. Exposição "+U.fEv(m.expo)+".";
 salvaPR();checaSelos();renderMis();
 if(!RM.matches)rev.scrollIntoView({block:"nearest",behavior:"smooth"});else rev.scrollIntoView({block:"nearest"})}
function resultado(o,x){const{cv,m}=fotoCanvas(o,960);cartao(o,x,cv,m)}
function registro(L){const l=S.last;if(!l)return;return{id:"f"+Date.now().toString(36)+Math.floor(Math.random()*1e3),ts:Date.now(),cam:l.x.cam,lente:l.x.lente,cena:l.x.cena,o:{focal:l.o.focal,f:l.o.f,t:l.o.t,iso:l.o.iso,foco:isFinite(l.o.foco)?l.o.foco:null,mira:l.o.mira,tremor:l.o.tremor,pan:l.o.pan,tempo:l.o.tempo,variante:l.o.variante||null,filme:l.o.filme||null,vinheta:l.o.vinheta,nitidez:l.o.nitidez,lamelas:l.o.lamelas},mis:l.x.mis||null,s:l.av?l.av.est:null,tripe:l.x.tripe?1:0,th:thumb(l.cv)}}
function salvar(){const r=registro();if(!r)return;if(ALB.length>=30){say("Rolo cheio (30 fotos). Apague alguma na aba Rolo.");return}ALB.unshift(r);salvaAlb();say("Foto salva no rolo");renderGal()}
function legenda(c,r){const P=JG.cam.perfil(B[r.cam]);return[(B[r.cam]?qn(B[r.cam]):"Câmera")+" · "+r.lente,U.fN(r.o.f)+" · "+U.fT(r.o.t)+" s · ISO "+r.o.iso+" · "+U.fMm(r.o.focal),(CENAS.cena(r.cena)||{}).nome+" · "+U.dataBR(r.ts)]}
function baixa(cv,linhas,nome){
 const w=cv.width,h=cv.height,fs=Math.max(14,Math.round(w/44)),pad=fs,out=document.createElement("canvas");out.width=w;out.height=h+pad*4+fs*linhas.length*1.4;
 const g=out.getContext("2d");g.fillStyle="#f4f1ea";g.fillRect(0,0,out.width,out.height);g.drawImage(cv,0,0);
 g.fillStyle="#7d5f25";g.fillRect(0,h,w,3);g.fillStyle="#16130f";g.font="600 "+fs*1.15+"px Fraunces,Georgia,serif";g.fillText("A Evolução das Câmeras · Fotografar",pad,h+pad*2);
 g.font="400 "+fs+"px 'DM Sans',system-ui,sans-serif";linhas.forEach((l,i)=>g.fillText(l,pad,h+pad*3.2+i*fs*1.4));
 out.toBlob(async b=>{if(!b)return;try{const r=await saveFile(nome,b);say(r==="declined"?"Download cancelado":"Foto baixada")}catch(e){say("Não consegui baixar a foto")}},"image/png")}
function baixarAtual(){const l=S.last;if(!l)return;const{cv}=fotoCanvas(l.o,1200);baixa(cv,legenda(null,{cam:l.x.cam,lente:l.x.lente,o:l.o,cena:l.x.cena,ts:Date.now()}),"fotografar-"+Date.now()+".png")}

/* ---------- ver a foto em tela cheia (sem baixar) ---------- */
function ampliar(cv,linhas){let d=$$("#jg-tela");
 if(!d){d=document.createElement("dialog");d.id="jg-tela";d.className="jg-tela";d.setAttribute("aria-label","Foto em tela cheia");
  d.innerHTML='<div class="jg-zb"><button type="button" class="btn" data-z="baixar">Baixar PNG</button><button type="button" class="btn p" data-z="x">Fechar</button></div><img alt=""><p class="jg-zc"></p>';
  d.addEventListener("click",e=>{const b=e.target.closest("[data-z]");if(b){if(b.dataset.z==="x")d.close();else if(d._baixar)d._baixar();return}if(e.target===d)d.close()});
  d.addEventListener("close",()=>{const r=d._volta;d._volta=null;if(r&&r.focus)try{r.focus()}catch(e){}});
  document.body.append(d)}
 const img=d.querySelector("img");img.src=cv.toDataURL("image/jpeg",.92);img.alt="Foto tirada"+(linhas&&linhas.length?": "+linhas.join(" · "):"");
 d.querySelector(".jg-zc").textContent=(linhas||[]).join(" · ");d._baixar=()=>baixa(cv,linhas||[],"fotografar-"+Date.now()+".png");
 d._volta=document.activeElement;
 if(typeof d.showModal==="function"){try{d.showModal()}catch(e){d.setAttribute("open","")}}else d.setAttribute("open","");
 d.querySelector('[data-z="x"]').focus()}
function legAtual(l){return legenda(null,{cam:l.x.cam,lente:l.x.lente,o:l.o,cena:l.x.cena,ts:Date.now()})}
function verAtual(l){l=l||S.last;if(!l)return;const{cv}=fotoCanvas(l.o,1600);ampliar(cv,legAtual(l))}

/* ---------- revelar rolo ---------- */
async function revelar(){
 const P=S.P,lst=S.pend.slice();if(!lst.length)return;const rev=$$("#jg-rev");rev.hidden=false;$$("#jg-cam").hidden=true;
 rev.innerHTML='<p class="sub" role="status">Revelando… <span id="jg-rp">0</span>/'+lst.length+'</p><div class="jg-tira" id="jg-tira"></div><div class="tch"><button type="button" class="btn p" data-a="outra">Voltar ao visor</button></div>';
 S.pend=[];filmSt();ui();
 for(let i=0;i<lst.length;i++){await new Promise(r=>setTimeout(r,30));const{o,x}=lst[i];const{cv,m}=fotoCanvas(o,640);
  const mi=x.mis?miss(x.mis):null,av=mi?avalia(mi,m,o,x):null;if(av&&av.est>(PR.m[mi.id]||0))PR.m[mi.id]=av.est;
  S.last={o,x,m,cv,av};const f=document.createElement("figure");f.className="jg-fr";f.append(cv);const cap=document.createElement("figcaption");cap.textContent="Pose "+(i+1)+" · exposição "+U.fEv(m.expo)+(av?" · "+av.est+"★":"");f.append(cap);
  const z={o,x,m,cv,av};cv.classList.add("jg-zoomable");cv.title="Toque para ver em tela cheia";cv.onclick=()=>verAtual(z);
  const bv=document.createElement("button");bv.type="button";bv.className="btn";bv.textContent="Ver";bv.onclick=()=>verAtual(z);f.append(bv);
  const bt=document.createElement("button");bt.type="button";bt.className="btn";bt.textContent="Salvar";bt.onclick=()=>{S.last={o,x,m,cv,av};salvar();bt.disabled=true};f.append(bt);$$("#jg-tira").append(f);$$("#jg-rp").textContent=i+1}
 salvaPR();checaSelos("rolo");renderMis();$$("#jg-live").textContent="Rolo revelado.";say("Rolo revelado")}

/* ---------- missões e rolo (galeria) ---------- */
function totalEst(){return Object.values(PR.m).reduce((a,b)=>a+b,0)}
function renderMis(){const el=$$("#jg-miss");if(!el)return;
 const por={};MIS.forEach(m=>(por[m.c]=por[m.c]||[]).push(m));
 el.innerHTML='<p class="sub"><b>'+totalEst()+' de '+MIS.length*3+' estrelas.</b> Cada estrela exige as metas anteriores. Toque numa missão para jogar.</p>'+
 CENAS.lista.filter(c=>por[c.id]).map(c=>'<h3 class="jg-h">'+ES(c.nome)+'</h3><div class="jg-mg">'+por[c.id].map(m=>'<button type="button" class="jg-mc" data-mis="'+m.id+'"><b>'+ES(m.t)+'</b><span class="jg-es" aria-label="'+(PR.m[m.id]||0)+' de 3 estrelas">'+[1,2,3].map(i=>'<i class="'+(i<=(PR.m[m.id]||0)?"on":"")+'">★</i>').join("")+'</span><small>'+ES(m.p)+'</small></button>').join("")+'</div>').join("")+
 '<h3 class="jg-h">Selos</h3><div class="jg-selos">'+SELOS.map(s=>'<div class="jg-selo'+(PR.b[s[0]]?" on":"")+'"><b>'+ES(s[1])+'</b><small>'+ES(s[2])+'</small></div>').join("")+'</div>'}
function iniciaMis(id){const m=miss(id);if(!m||!CENAS.cena(m.c))return;S.mis=id;S.cena=m.c;S.varId=m.v||"";S.mira={x:0,y:0};S.pan=0;S.foco=S.P.focoFixo||cenaObj().alvo.dist;
 modo("livre");const pa=$$("#jg-pauta");pa.hidden=false;pa.innerHTML='<b>'+ES(m.t)+'</b> <button type="button" class="btn" data-a="sair">Sair da missão</button><p>'+ES(m.p)+'</p><ol class="jg-metas">'+m.s.map((cs,i)=>'<li>'+(i+1)+'★ '+cs.map(c=>ES(c.r)).join(" + ")+'</li>').join("")+'</ol><p class="sub">Dica: '+ES(m.d)+(m.e?" Equipamento: "+ES(m.e):"")+'</p>';ui()}
function renderGal(){const el=$$("#jg-galeria");if(!el)return;
 el.innerHTML=ALB.length?'<p class="sub">'+U.plural(ALB.length,"foto","fotos")+' no rolo (máx. 30). Marque duas para comparar.</p><div class="jg-gal">'+ALB.map((r,i)=>'<figure class="jg-it"><img src="'+r.th+'" alt="Foto '+(i+1)+': '+ES(r.lente)+'"><figcaption><small>'+ES(legenda(null,r)[0])+'<br>'+ES(legenda(null,r)[1])+(r.s!=null?' · '+r.s+'★':'')+'</small></figcaption><label class="ck"><input type="checkbox" data-sel="'+r.id+'"'+(S.sel.includes(r.id)?" checked":"")+'> Comparar</label><div class="tch"><button type="button" class="btn" data-gv="'+r.id+'">Ver</button><button type="button" class="btn" data-gb="'+r.id+'">Baixar</button><button type="button" class="btn" data-gx="'+r.id+'">Apagar</button></div></figure>').join("")+'</div><div id="jg-cmp2"></div>':'<p class="sub">O rolo está vazio. Tire fotos e use "Salvar no rolo".</p>'}
function comparaGal(){const a=S.sel.map(id=>ALB.find(r=>r.id===id)).filter(Boolean),el=$$("#jg-cmp2");if(!el)return;if(a.length<2){el.innerHTML="";return}
 const d=(r)=>legenda(null,r).join("<br>")+"<br>Estrelas: "+(r.s==null?"—":r.s);
 el.innerHTML='<h3 class="jg-h">Lado a lado</h3><div class="jg-cp">'+a.map(r=>'<figure><img src="'+r.th+'" alt="Foto para comparar"><figcaption><small>'+ES(legenda(null,r)[0])+'<br>'+ES(legenda(null,r)[1])+'<br>Foco '+(r.o.foco?U.fD(r.o.foco):"∞")+'</small></figcaption></figure>').join("")+'</div>'}
function regO(r){const P=JG.cam.perfil(B[r.cam]);return Object.assign({cena:r.cena,sensor:P.sn,semente:semente(),filme:r.o.filme||undefined},r.o,{foco:r.o.foco==null?Infinity:r.o.foco,variante:r.o.variante||undefined,sensor:P.sn})}
async function baixarReg(id){const r=ALB.find(x=>x.id===id);if(!r||!B[r.cam])return;const{cv}=fotoCanvas(regO(r),1200);baixa(cv,legenda(null,r),"fotografar-"+r.id+".png")}
function verReg(id){const r=ALB.find(x=>x.id===id);if(!r||!B[r.cam])return;const{cv}=fotoCanvas(regO(r),1600);ampliar(cv,legenda(null,r))}
function modo(m){S.modo=m;qa("#jogo [data-modo]").forEach(b=>{const on=b.dataset.modo===m||(m==="livre"&&b.dataset.modo==="livre");b.setAttribute("aria-selected",on);b.tabIndex=on?0:-1});
 const est=m==="livre"||m==="estudio";$$("#jg-estudio").hidden=!est;$$("#jg-miss").hidden=m!=="missoes";$$("#jg-galeria").hidden=m!=="rolo";
 if(m==="missoes")renderMis();if(m==="rolo")renderGal();if(est){if(!S.mis){const p=$$("#jg-pauta");p.hidden=true}S.dirty=true}}

/* ---------- eventos ---------- */
function ligar(){
 const el=root();
 el.addEventListener("click",e=>{const t=e.target;let b;
  if(b=t.closest("[data-modo]")){if(b.dataset.modo!=="livre")S.view="estudio";modo(b.dataset.modo);return}
  if(b=t.closest("[data-d]")){passo(b.dataset.d,+b.dataset.s);return}
  if(b=t.closest("[data-cam]")){setCam(b.dataset.cam);S.mis=null;ui();return}
  if(b=t.closest("[data-eq]")){const r=JG.cam.lentePara(S.lentes,S.P,+b.dataset.eq,S.L);if(r){mudaLente(r.L,r.focal);fecha();ui()}else say("Esta câmera não tem lente para esse enquadramento");return}
  if(b=t.closest("[data-pt]")){S.focal=S.L.pontos[+b.dataset.pt];escadas();fecha();ui();return}
  if(b=t.closest("[data-fp]")){const m=S.m;if(!m)return;foca(b.dataset.fp==="a"?m.alvo.dist:b.dataset.fp==="b"?m.fundo.dist:Infinity);return}
  if(b=t.closest("[data-mis]")){iniciaMis(b.dataset.mis);return}
  if(b=t.closest("[data-gb]")){baixarReg(b.dataset.gb);return}
  if(b=t.closest("[data-gv]")){verReg(b.dataset.gv);return}
  if(b=t.closest("[data-gx]")){const i=ALB.findIndex(r=>r.id===b.dataset.gx);if(i>=0){ALB.splice(i,1);S.sel=S.sel.filter(x=>x!==b.dataset.gx);salvaAlb();renderGal()}return}
  if(b=t.closest("[data-a]")){const a=b.dataset.a;if(a==="outra"){$$("#jg-rev").hidden=true;$$("#jg-cam").hidden=false;S.prev=S.last;S.dirty=true;$$("#jg-shut").focus()}
   else if(a==="salvar")salvar();else if(a==="baixar")baixarAtual();else if(a==="ver")verAtual();
   else if(a==="comp"){const c=$$("#jg-cmp"),p=S.prev,l=S.last;if(!p||!c)return;c.innerHTML='<div class="jg-cp"></div>';const cp=c.firstChild;[p,l].forEach((z,i)=>{const f=document.createElement("figure"),cc=document.createElement("canvas");cc.width=480;cc.height=Math.round(480*z.cv.height/z.cv.width);cc.getContext("2d").drawImage(z.cv,0,0,cc.width,cc.height);f.append(cc);const cap=document.createElement("figcaption");cap.innerHTML="<small>"+(i?"Esta":"Anterior")+": "+ES(U.fN(z.o.f)+" · "+U.fT(z.o.t)+" s · ISO "+z.o.iso+" · "+U.fMm(z.o.focal))+"</small>";f.append(cap);cp.append(f)})}
   else if(a==="sair"){S.mis=null;$$("#jg-pauta").hidden=true;ui()}return}
  if(t.id==="jg-shut"){disparar();return}if(t.id==="jg-tri"){toggleTri();return}
  if(t.id==="jg-grd"){PR.grade=PR.grade?0:1;salvaPR();ui();return}if(t.id==="jg-som"){PR.som=PR.som?0:1;salvaPR();ui();return}
  if(t.id==="jg-pan"){S.pan=S.pan?0:(S.tripe?0:1);if(S.pan&&S.tripe)say("Para acompanhar, solte o tripé");ui();return}
  if(t.id==="jg-cen"){enquadra();return}if(t.id==="jg-rev-b"){revelar();return}});
 el.addEventListener("change",e=>{const t=e.target;
  if(t.dataset&&t.dataset.sel){S.sel=t.checked?S.sel.concat(t.dataset.sel).slice(-2):S.sel.filter(x=>x!==t.dataset.sel);renderGal();comparaGal();return}
  if(t.id==="jg-lente"){const L=S.lentes[+t.value];if(L)mudaLente(L);fecha();ui()}
  else if(t.id==="jg-cena")setCena(t.value);else if(t.id==="jg-var"){S.varId=t.value;S.dirty=true}
  else if(t.id==="jg-filme"){S.filmIso=+t.value;ui()}else if(t.id==="jg-cor"){S.cor=t.checked;S.dirty=true}
  else if(t.id==="jg-cam-i"){const v=t.value.trim(),c=C.find(x=>qn(x)+" ("+x.y+")"===v)||C.find(x=>norm(qn(x))===norm(v));if(c){setCam(c.id);S.mis=null;ui()}else{say("Escolha um nome da lista");ui()}}});
 el.addEventListener("input",e=>{const t=e.target;if(t.id==="jg-zoom")zoomTo(+t.value);else if(t.id==="jg-foco-r")foca(fz(+t.value))});
 el.addEventListener("wheel",e=>{const d=e.target.closest("[data-dial]");if(d&&!d.querySelector("button:disabled")){e.preventDefault();passo(d.dataset.dial,e.deltaY<0?1:-1)}else if(e.target.closest("#jg-zoom")){e.preventDefault();zoomStep(e.deltaY<0?1:-1)}},{passive:false});
 /* arrastar o visor = mira; toque simples = foco (câmeras AF) */
 const vf=$$("#jg-vf");let dr=null;
 vf.addEventListener("pointerdown",e=>{dr={x:e.clientX,y:e.clientY,mx:0,m:false};try{vf.setPointerCapture(e.pointerId)}catch(_){}});
 vf.addEventListener("pointermove",e=>{if(!dr||!S.m)return;const dx=e.clientX-dr.x,dy=e.clientY-dr.y;if(!dr.m&&Math.hypot(dx,dy)<6)return;dr.m=true;
  const r=vf.getBoundingClientRect();S.mira.x=clamp(S.mira.x-dx/r.width*S.m.fovH/25,-1,1);S.mira.y=clamp(S.mira.y+dy/r.height*S.m.fovV/25,-1,1);dr.x=e.clientX;dr.y=e.clientY;S.dirty=true});
 vf.addEventListener("pointerup",e=>{if(dr&&!dr.m&&S.P&&S.P.af&&S.m){const r=vf.getBoundingClientRect(),p=S.m.alvo.pos,px=(e.clientX-r.left)/r.width,py=(e.clientY-r.top)/r.height,near=Math.hypot(px-p.x,(py-p.y)*r.height/r.width)<Math.max(.12,S.m.alvo.cheio*.5);foca(near?S.m.alvo.dist:S.m.fundo.dist);say(near?"Foco no alvo":"Foco no fundo")}dr=null});
 el.addEventListener("keydown",e=>{const t=e.target;if(/^(INPUT|SELECT|TEXTAREA)$/.test(t.tagName)&&t.type!=="range"&&t.type!=="checkbox")return;if(e.ctrlKey||e.metaKey||e.altKey||S.view!=="estudio"||$$("#jg-estudio").hidden)return;
  const k=e.key,s=e.shiftKey?-1:1,inVf=t.id==="jg-vf";let h=true;
  if(inVf&&k.startsWith("Arrow")){const st=.06;if(k==="ArrowLeft")S.mira.x=clamp(S.mira.x-st,-1,1);else if(k==="ArrowRight")S.mira.x=clamp(S.mira.x+st,-1,1);else if(k==="ArrowUp")S.mira.y=clamp(S.mira.y+st,-1,1);else S.mira.y=clamp(S.mira.y-st,-1,1);S.dirty=true}
  else if((k===" "||k==="Enter")&&(inVf)){disparar()}
  else if(/^[aA]$/.test(k)&&S.P.modo!=="auto"&&S.P.modo!=="fixo")passo("ab",s);else if(/^[tT]$/.test(k)&&S.P.modo==="manual")passo("t",s);else if(/^[iI]$/.test(k)&&!S.P.filme)passo("iso",s);
  else if(/^[fF]$/.test(k)&&!S.P.focoFixo)foca(clamp((isFinite(S.foco)?S.foco:100)*Math.pow(1.25,s),.3,1e9)>=100?Infinity:clamp((isFinite(S.foco)?S.foco:100)*Math.pow(1.25,s),.3,100));
  else if(k==="+"||k==="=")zoomStep(1);else if(k==="-"||k==="_")zoomStep(-1);else if(/^[gG]$/.test(k)){PR.grade=PR.grade?0:1;ui()}else if(/^[eE]$/.test(k))toggleTri();else if(/^[mM]$/.test(k)){PR.som=PR.som?0:1;ui()}else h=false;
  if(h)e.preventDefault()});
 const tl=el.querySelector(".jg-modos");tl.addEventListener("keydown",e=>{if(e.key!=="ArrowRight"&&e.key!=="ArrowLeft")return;const b=qa("[data-modo]",tl),i=b.indexOf(document.activeElement);if(i<0)return;const n=b[(i+(e.key==="ArrowRight"?1:b.length-1))%b.length];n.focus();n.click()});
 document.addEventListener("visibilitychange",()=>{S.dirty=true})}

/* ---------- integração com o site ---------- */
const _th=window.tabHook;window.tabHook=function(k){if(_th)_th.apply(this,arguments);if(k==="jogo"){mount();S.dirty=true}};
/* botão na ficha da câmera */
{const _i=window.info;window.info=function(){const r=_i.apply(this,arguments);try{const b=$$("#info [data-my]");if(b&&sel&&!$$("#info [data-jg]"))b.insertAdjacentHTML("afterend",' <button class="btn" type="button" data-jg="'+sel+'">Fotografar com esta</button>')}catch(e){}return r}}
document.addEventListener("click",e=>{const b=e.target.closest("[data-jg]");if(!b||!B[b.dataset.jg])return;window.tab("jogo");mount();if(S.P||window.CENAS){setCam(b.dataset.jg);S.mis=null;ui()}});
JG.S=S;JG.mis=MIS;JG.avalia=avalia;JG.params=params;
})();

(()=>{var Bl=Object.defineProperty;var zl=(r,t,e)=>t in r?Bl(r,t,{enumerable:!0,configurable:!0,writable:!0,value:e}):r[t]=e;var ir=(r,t,e)=>zl(r,typeof t!="symbol"?t+"":t,e);var ma=1;var ga=3,Ri=0,kn=1,nn=2;var xa=1,jr=2;var _a=100;var ya=204,va=205;var Cr=0,Ir=1,Pr=2,xs=3,Lr=4,Dr=5,Nr=6,Ur=7,to=0,Ma=1,ba=2;var eo=1,no=2,io=3,so=4,ro=5,oo=6,ao=7,Fr="attached",Sa="detached",lo=300;var Ta=302;var re=1e3,si=1001,Or=1002,Br=1003;var Ws=1006;var wa=1008;var Aa=1009;var co=1015;var Ea=1023;var Ra=1028;var ci=2300,_s=2301,ds=2302,zr=2303,kr=2400,Gr=2401,Vr=2402;var Ca=0;var Ci="",Rt="srgb",Hr="srgb-linear",Wr="linear",ps="srgb";var ms=7680;var Ia=519;var Pa=35044;var ri=2e3,Xr=2001;function kl(r){for(let t=r.length-1;t>=0;--t)if(r[t]>=65535)return!0;return!1}function Gl(r){return ArrayBuffer.isView(r)&&!(r instanceof DataView)}function qr(r){return document.createElementNS("http://www.w3.org/1999/xhtml",r)}var zo={},ys=null;function La(r){let t=r[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=r[1];e&&e.isStackTrace?r[0]+=" "+e.getLocation():r[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return r}function Nt(...r){r=La(r);let t="THREE."+r.shift();if(ys)ys("warn",t,...r);else{let e=r[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...r)}}function Et(...r){r=La(r);let t="THREE."+r.shift();if(ys)ys("error",t,...r);else{let e=r[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...r)}}function gs(...r){let t=r.join(" ");t in zo||(zo[t]=!0,Nt(...r))}var Vl={[Cr]:Cr,[Pr]:Nr,[Lr]:Lr,[xs]:Dr,[Ir]:Ir,[Nr]:Pr,[Ur]:Ur,[Dr]:xs},Qe=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let i=n[t];if(i!==void 0){let s=i.indexOf(e);s!==-1&&i.splice(s,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let i=n.slice(0);for(let s=0,o=i.length;s<o;s++)i[s].call(this,t);t.target=null}}},Kt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Md=Math.PI/180,Hl=180/Math.PI;function Gn(){let r=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Kt[r&255]+Kt[r>>8&255]+Kt[r>>16&255]+Kt[r>>24&255]+"-"+Kt[t&255]+Kt[t>>8&255]+"-"+Kt[t>>16&15|64]+Kt[t>>24&255]+"-"+Kt[e&63|128]+Kt[e>>8&255]+"-"+Kt[e>>16&255]+Kt[e>>24&255]+Kt[n&255]+Kt[n>>8&255]+Kt[n>>16&255]+Kt[n>>24&255]).toLowerCase()}function mt(r,t,e){return Math.max(t,Math.min(e,r))}function Wl(r,t){return(r%t+t)%t}function sr(r,t,e){return(1-e)*r+e*t}function uo(r){switch(r.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Xl(r,t){if(t.constructor===Float32Array)return r;let e=uo(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(r/e,-1)}function ql(r,t){if(t.constructor===Float32Array)return r;let e=uo(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(r*e)}var mo=class mo{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,i=t.elements;return this.x=i[0]*e+i[3]*n+i[6],this.y=i[1]*e+i[4]*n+i[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=mt(this.x,t.x,e.x),this.y=mt(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=mt(this.x,t,e),this.y=mt(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(mt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(mt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),i=Math.sin(e),s=this.x-t.x,o=this.y-t.y;return this.x=s*n-o*i+t.x,this.y=s*i+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};mo.prototype.isVector2=!0;var X=mo,he=class{constructor(t=0,e=0,n=0,i=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=i}static slerpFlat(t,e,n,i,s,o,a){let l=n[i+0],c=n[i+1],u=n[i+2],f=n[i+3],h=s[o+0],p=s[o+1],d=s[o+2],g=s[o+3];if(f!==g||l!==h||c!==p||u!==d){let m=l*h+c*p+u*d+f*g;m<0&&(h=-h,p=-p,d=-d,g=-g,m=-m);let v=1-a;if(m<.9995){let _=Math.acos(m),y=Math.sin(_);v=Math.sin(v*_)/y,a=Math.sin(a*_)/y,l=l*v+h*a,c=c*v+p*a,u=u*v+d*a,f=f*v+g*a}else{l=l*v+h*a,c=c*v+p*a,u=u*v+d*a,f=f*v+g*a;let _=1/Math.sqrt(l*l+c*c+u*u+f*f);l*=_,c*=_,u*=_,f*=_}}t[e]=l,t[e+1]=c,t[e+2]=u,t[e+3]=f}static multiplyQuaternionsFlat(t,e,n,i,s,o){let a=n[i],l=n[i+1],c=n[i+2],u=n[i+3],f=s[o],h=s[o+1],p=s[o+2],d=s[o+3];return t[e]=a*d+u*f+l*p-c*h,t[e+1]=l*d+u*h+c*f-a*p,t[e+2]=c*d+u*p+a*h-l*f,t[e+3]=u*d-a*f-l*h-c*p,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,i){return this._x=t,this._y=e,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,i=t._y,s=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(n/2),u=a(i/2),f=a(s/2),h=l(n/2),p=l(i/2),d=l(s/2);switch(o){case"XYZ":this._x=h*u*f+c*p*d,this._y=c*p*f-h*u*d,this._z=c*u*d+h*p*f,this._w=c*u*f-h*p*d;break;case"YXZ":this._x=h*u*f+c*p*d,this._y=c*p*f-h*u*d,this._z=c*u*d-h*p*f,this._w=c*u*f+h*p*d;break;case"ZXY":this._x=h*u*f-c*p*d,this._y=c*p*f+h*u*d,this._z=c*u*d+h*p*f,this._w=c*u*f-h*p*d;break;case"ZYX":this._x=h*u*f-c*p*d,this._y=c*p*f+h*u*d,this._z=c*u*d-h*p*f,this._w=c*u*f+h*p*d;break;case"YZX":this._x=h*u*f+c*p*d,this._y=c*p*f+h*u*d,this._z=c*u*d-h*p*f,this._w=c*u*f-h*p*d;break;case"XZY":this._x=h*u*f-c*p*d,this._y=c*p*f-h*u*d,this._z=c*u*d+h*p*f,this._w=c*u*f+h*p*d;break;default:Nt("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,i=Math.sin(n);return this._x=t.x*i,this._y=t.y*i,this._z=t.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],i=e[4],s=e[8],o=e[1],a=e[5],l=e[9],c=e[2],u=e[6],f=e[10],h=n+a+f;if(h>0){let p=.5/Math.sqrt(h+1);this._w=.25/p,this._x=(u-l)*p,this._y=(s-c)*p,this._z=(o-i)*p}else if(n>a&&n>f){let p=2*Math.sqrt(1+n-a-f);this._w=(u-l)/p,this._x=.25*p,this._y=(i+o)/p,this._z=(s+c)/p}else if(a>f){let p=2*Math.sqrt(1+a-n-f);this._w=(s-c)/p,this._x=(i+o)/p,this._y=.25*p,this._z=(l+u)/p}else{let p=2*Math.sqrt(1+f-n-a);this._w=(o-i)/p,this._x=(s+c)/p,this._y=(l+u)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(mt(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let i=Math.min(1,e/n);return this.slerp(t,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,i=t._y,s=t._z,o=t._w,a=e._x,l=e._y,c=e._z,u=e._w;return this._x=n*u+o*a+i*c-s*l,this._y=i*u+o*l+s*a-n*c,this._z=s*u+o*c+n*l-i*a,this._w=o*u-n*a-i*l-s*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,i=t._y,s=t._z,o=t._w,a=this.dot(t);a<0&&(n=-n,i=-i,s=-s,o=-o,a=-a);let l=1-e;if(a<.9995){let c=Math.acos(a),u=Math.sin(c);l=Math.sin(l*c)/u,e=Math.sin(e*c)/u,this._x=this._x*l+n*e,this._y=this._y*l+i*e,this._z=this._z*l+s*e,this._w=this._w*l+o*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+i*e,this._z=this._z*l+s*e,this._w=this._w*l+o*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(i*Math.sin(t),i*Math.cos(t),s*Math.sin(e),s*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},go=class go{constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(ko.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(ko.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,i=this.z,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6]*i,this.y=s[1]*e+s[4]*n+s[7]*i,this.z=s[2]*e+s[5]*n+s[8]*i,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,i=this.z,s=t.elements,o=1/(s[3]*e+s[7]*n+s[11]*i+s[15]);return this.x=(s[0]*e+s[4]*n+s[8]*i+s[12])*o,this.y=(s[1]*e+s[5]*n+s[9]*i+s[13])*o,this.z=(s[2]*e+s[6]*n+s[10]*i+s[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,i=this.z,s=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*i-a*n),u=2*(a*e-s*i),f=2*(s*n-o*e);return this.x=e+l*c+o*f-a*u,this.y=n+l*u+a*c-s*f,this.z=i+l*f+s*u-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,i=this.z,s=t.elements;return this.x=s[0]*e+s[4]*n+s[8]*i,this.y=s[1]*e+s[5]*n+s[9]*i,this.z=s[2]*e+s[6]*n+s[10]*i,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=mt(this.x,t.x,e.x),this.y=mt(this.y,t.y,e.y),this.z=mt(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=mt(this.x,t,e),this.y=mt(this.y,t,e),this.z=mt(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(mt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,i=t.y,s=t.z,o=e.x,a=e.y,l=e.z;return this.x=i*l-s*a,this.y=s*o-n*l,this.z=n*a-i*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return rr.copy(this).projectOnVector(t),this.sub(rr)}reflect(t){return this.sub(rr.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(mt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,i=this.z-t.z;return e*e+n*n+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let i=Math.sin(e)*t;return this.x=i*Math.sin(n),this.y=Math.cos(e)*t,this.z=i*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),i=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=i,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};go.prototype.isVector3=!0;var A=go,rr=new A,ko=new he,xo=class xo{constructor(t,e,n,i,s,o,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,i,s,o,a,l,c)}set(t,e,n,i,s,o,a,l,c){let u=this.elements;return u[0]=t,u[1]=i,u[2]=a,u[3]=e,u[4]=s,u[5]=l,u[6]=n,u[7]=o,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,s=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],u=n[4],f=n[7],h=n[2],p=n[5],d=n[8],g=i[0],m=i[3],v=i[6],_=i[1],y=i[4],x=i[7],T=i[2],S=i[5],M=i[8];return s[0]=o*g+a*_+l*T,s[3]=o*m+a*y+l*S,s[6]=o*v+a*x+l*M,s[1]=c*g+u*_+f*T,s[4]=c*m+u*y+f*S,s[7]=c*v+u*x+f*M,s[2]=h*g+p*_+d*T,s[5]=h*m+p*y+d*S,s[8]=h*v+p*x+d*M,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],i=t[2],s=t[3],o=t[4],a=t[5],l=t[6],c=t[7],u=t[8];return e*o*u-e*a*c-n*s*u+n*a*l+i*s*c-i*o*l}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],s=t[3],o=t[4],a=t[5],l=t[6],c=t[7],u=t[8],f=u*o-a*c,h=a*l-u*s,p=c*s-o*l,d=e*f+n*h+i*p;if(d===0)return this.set(0,0,0,0,0,0,0,0,0);let g=1/d;return t[0]=f*g,t[1]=(i*c-u*n)*g,t[2]=(a*n-i*o)*g,t[3]=h*g,t[4]=(u*e-i*l)*g,t[5]=(i*s-a*e)*g,t[6]=p*g,t[7]=(n*l-c*e)*g,t[8]=(o*e-n*s)*g,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,i,s,o,a){let l=Math.cos(s),c=Math.sin(s);return this.set(n*l,n*c,-n*(l*o+c*a)+o+t,-i*c,i*l,-i*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return gs("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(or.makeScale(t,e)),this}rotate(t){return gs("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(or.makeRotation(-t)),this}translate(t,e){return gs("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(or.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<9;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}};xo.prototype.isMatrix3=!0;var ft=xo,or=new ft,Go=new ft().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Vo=new ft().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Yl(){let r={enabled:!0,workingColorSpace:Hr,spaces:{},convert:function(i,s,o){return this.enabled===!1||s===o||!s||!o||(this.spaces[s].transfer===ps&&(i.r=Be(i.r),i.g=Be(i.g),i.b=Be(i.b)),this.spaces[s].primaries!==this.spaces[o].primaries&&(i.applyMatrix3(this.spaces[s].toXYZ),i.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===ps&&(i.r=Fn(i.r),i.g=Fn(i.g),i.b=Fn(i.b))),i},workingToColorSpace:function(i,s){return this.convert(i,this.workingColorSpace,s)},colorSpaceToWorking:function(i,s){return this.convert(i,s,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===Ci?Wr:this.spaces[i].transfer},getToneMappingMode:function(i){return this.spaces[i].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(i,s=this.workingColorSpace){return i.fromArray(this.spaces[s].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,s,o){return i.copy(this.spaces[o].fromXYZ).multiply(this.spaces[s].toXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return r.define({[Hr]:{primaries:t,whitePoint:n,transfer:Wr,toXYZ:Go,fromXYZ:Vo,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Rt},outputColorSpaceConfig:{drawingBufferColorSpace:Rt}},[Rt]:{primaries:t,whitePoint:n,transfer:ps,toXYZ:Go,fromXYZ:Vo,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Rt}}}),r}var ge=Yl();function Be(r){return r<.04045?r*.0773993808:Math.pow(r*.9478672986+.0521327014,2.4)}function Fn(r){return r<.0031308?r*12.92:1.055*Math.pow(r,.41666)-.055}var Tn,vs=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Tn===void 0&&(Tn=qr("canvas")),Tn.width=t.width,Tn.height=t.height;let i=Tn.getContext("2d");t instanceof ImageData?i.putImageData(t,0,0):i.drawImage(t,0,0,t.width,t.height),n=Tn}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=qr("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let i=n.getImageData(0,0,t.width,t.height),s=i.data;for(let o=0;o<s.length;o++)s[o]=Be(s[o]/255)*255;return n.putImageData(i,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Be(e[n]/255)*255):e[n]=Be(e[n]);return{data:e,width:t.width,height:t.height}}else return Nt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},$l=0,Ms=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:$l++}),this.uuid=Gn(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let s;if(Array.isArray(i)){s=[];for(let o=0,a=i.length;o<a;o++)i[o].isDataTexture?s.push(ar(i[o].image)):s.push(ar(i[o]))}else s=ar(i);n.url=s}return e||(t.images[this.uuid]=n),n}};function ar(r){return typeof HTMLImageElement<"u"&&r instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&r instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&r instanceof ImageBitmap?vs.getDataURL(r):r.data?{data:Array.from(r.data),width:r.width,height:r.height,type:r.data.constructor.name}:(Nt("Texture: Unable to serialize Texture."),{})}var Zl=0,lr=new A,Re=class r extends Qe{constructor(t=r.DEFAULT_IMAGE,e=r.DEFAULT_MAPPING,n=si,i=si,s=Ws,o=wa,a=Ea,l=Aa,c=r.DEFAULT_ANISOTROPY,u=Ci){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Zl++}),this.uuid=Gn(),this.name="",this.source=new Ms(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=s,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new X(0,0),this.repeat=new X(1,1),this.center=new X(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ft,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(lr).x}get height(){return this.source.getSize(lr).y}get depth(){return this.source.getSize(lr).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){Nt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let i=this[e];if(i===void 0){Nt(`Texture.setValues(): property '${e}' does not exist.`);continue}i&&n&&i.isVector2&&n.isVector2||i&&n&&i.isVector3&&n.isVector3||i&&n&&i.isMatrix3&&n.isMatrix3?i.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==lo)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case re:t.x=t.x-Math.floor(t.x);break;case si:t.x=t.x<0?0:1;break;case Or:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case re:t.y=t.y-Math.floor(t.y);break;case si:t.y=t.y<0?0:1;break;case Or:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Re.DEFAULT_IMAGE=null;Re.DEFAULT_MAPPING=lo;Re.DEFAULT_ANISOTROPY=1;var _o=class _o{constructor(t=0,e=0,n=0,i=1){this.x=t,this.y=e,this.z=n,this.w=i}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,i){return this.x=t,this.y=e,this.z=n,this.w=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,i=this.z,s=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*i+o[12]*s,this.y=o[1]*e+o[5]*n+o[9]*i+o[13]*s,this.z=o[2]*e+o[6]*n+o[10]*i+o[14]*s,this.w=o[3]*e+o[7]*n+o[11]*i+o[15]*s,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,i,s,l=t.elements,c=l[0],u=l[4],f=l[8],h=l[1],p=l[5],d=l[9],g=l[2],m=l[6],v=l[10];if(Math.abs(u-h)<.01&&Math.abs(f-g)<.01&&Math.abs(d-m)<.01){if(Math.abs(u+h)<.1&&Math.abs(f+g)<.1&&Math.abs(d+m)<.1&&Math.abs(c+p+v-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let y=(c+1)/2,x=(p+1)/2,T=(v+1)/2,S=(u+h)/4,M=(f+g)/4,b=(d+m)/4;return y>x&&y>T?y<.01?(n=0,i=.707106781,s=.707106781):(n=Math.sqrt(y),i=S/n,s=M/n):x>T?x<.01?(n=.707106781,i=0,s=.707106781):(i=Math.sqrt(x),n=S/i,s=b/i):T<.01?(n=.707106781,i=.707106781,s=0):(s=Math.sqrt(T),n=M/s,i=b/s),this.set(n,i,s,e),this}let _=Math.sqrt((m-d)*(m-d)+(f-g)*(f-g)+(h-u)*(h-u));return Math.abs(_)<.001&&(_=1),this.x=(m-d)/_,this.y=(f-g)/_,this.z=(h-u)/_,this.w=Math.acos((c+p+v-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=mt(this.x,t.x,e.x),this.y=mt(this.y,t.y,e.y),this.z=mt(this.z,t.z,e.z),this.w=mt(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=mt(this.x,t,e),this.y=mt(this.y,t,e),this.z=mt(this.z,t,e),this.w=mt(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(mt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};_o.prototype.isVector4=!0;var be=_o;var Hs=class Hs{constructor(t,e,n,i,s,o,a,l,c,u,f,h,p,d,g,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,i,s,o,a,l,c,u,f,h,p,d,g,m)}set(t,e,n,i,s,o,a,l,c,u,f,h,p,d,g,m){let v=this.elements;return v[0]=t,v[4]=e,v[8]=n,v[12]=i,v[1]=s,v[5]=o,v[9]=a,v[13]=l,v[2]=c,v[6]=u,v[10]=f,v[14]=h,v[3]=p,v[7]=d,v[11]=g,v[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Hs().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,i=1/wn.setFromMatrixColumn(t,0).length(),s=1/wn.setFromMatrixColumn(t,1).length(),o=1/wn.setFromMatrixColumn(t,2).length();return e[0]=n[0]*i,e[1]=n[1]*i,e[2]=n[2]*i,e[3]=0,e[4]=n[4]*s,e[5]=n[5]*s,e[6]=n[6]*s,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,i=t.y,s=t.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(i),c=Math.sin(i),u=Math.cos(s),f=Math.sin(s);if(t.order==="XYZ"){let h=o*u,p=o*f,d=a*u,g=a*f;e[0]=l*u,e[4]=-l*f,e[8]=c,e[1]=p+d*c,e[5]=h-g*c,e[9]=-a*l,e[2]=g-h*c,e[6]=d+p*c,e[10]=o*l}else if(t.order==="YXZ"){let h=l*u,p=l*f,d=c*u,g=c*f;e[0]=h+g*a,e[4]=d*a-p,e[8]=o*c,e[1]=o*f,e[5]=o*u,e[9]=-a,e[2]=p*a-d,e[6]=g+h*a,e[10]=o*l}else if(t.order==="ZXY"){let h=l*u,p=l*f,d=c*u,g=c*f;e[0]=h-g*a,e[4]=-o*f,e[8]=d+p*a,e[1]=p+d*a,e[5]=o*u,e[9]=g-h*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let h=o*u,p=o*f,d=a*u,g=a*f;e[0]=l*u,e[4]=d*c-p,e[8]=h*c+g,e[1]=l*f,e[5]=g*c+h,e[9]=p*c-d,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let h=o*l,p=o*c,d=a*l,g=a*c;e[0]=l*u,e[4]=g-h*f,e[8]=d*f+p,e[1]=f,e[5]=o*u,e[9]=-a*u,e[2]=-c*u,e[6]=p*f+d,e[10]=h-g*f}else if(t.order==="XZY"){let h=o*l,p=o*c,d=a*l,g=a*c;e[0]=l*u,e[4]=-f,e[8]=c*u,e[1]=h*f+g,e[5]=o*u,e[9]=p*f-d,e[2]=d*f-p,e[6]=a*u,e[10]=g*f+h}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Jl,t,Kl)}lookAt(t,e,n){let i=this.elements;return ce.subVectors(t,e),ce.lengthSq()===0&&(ce.z=1),ce.normalize(),Ye.crossVectors(n,ce),Ye.lengthSq()===0&&(Math.abs(n.z)===1?ce.x+=1e-4:ce.z+=1e-4,ce.normalize(),Ye.crossVectors(n,ce)),Ye.normalize(),qi.crossVectors(ce,Ye),i[0]=Ye.x,i[4]=qi.x,i[8]=ce.x,i[1]=Ye.y,i[5]=qi.y,i[9]=ce.y,i[2]=Ye.z,i[6]=qi.z,i[10]=ce.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,s=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],u=n[1],f=n[5],h=n[9],p=n[13],d=n[2],g=n[6],m=n[10],v=n[14],_=n[3],y=n[7],x=n[11],T=n[15],S=i[0],M=i[4],b=i[8],w=i[12],P=i[1],I=i[5],N=i[9],E=i[13],O=i[2],L=i[6],k=i[10],K=i[14],ot=i[3],nt=i[7],V=i[11],Y=i[15];return s[0]=o*S+a*P+l*O+c*ot,s[4]=o*M+a*I+l*L+c*nt,s[8]=o*b+a*N+l*k+c*V,s[12]=o*w+a*E+l*K+c*Y,s[1]=u*S+f*P+h*O+p*ot,s[5]=u*M+f*I+h*L+p*nt,s[9]=u*b+f*N+h*k+p*V,s[13]=u*w+f*E+h*K+p*Y,s[2]=d*S+g*P+m*O+v*ot,s[6]=d*M+g*I+m*L+v*nt,s[10]=d*b+g*N+m*k+v*V,s[14]=d*w+g*E+m*K+v*Y,s[3]=_*S+y*P+x*O+T*ot,s[7]=_*M+y*I+x*L+T*nt,s[11]=_*b+y*N+x*k+T*V,s[15]=_*w+y*E+x*K+T*Y,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],i=t[8],s=t[12],o=t[1],a=t[5],l=t[9],c=t[13],u=t[2],f=t[6],h=t[10],p=t[14],d=t[3],g=t[7],m=t[11],v=t[15],_=l*p-c*h,y=a*p-c*f,x=a*h-l*f,T=o*p-c*u,S=o*h-l*u,M=o*f-a*u;return e*(g*_-m*y+v*x)-n*(d*_-m*T+v*S)+i*(d*y-g*T+v*M)-s*(d*x-g*S+m*M)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],i=t[8],s=t[1],o=t[5],a=t[9],l=t[2],c=t[6],u=t[10];return e*(o*u-a*c)-n*(s*u-a*l)+i*(s*c-o*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let i=this.elements;return t.isVector3?(i[12]=t.x,i[13]=t.y,i[14]=t.z):(i[12]=t,i[13]=e,i[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],s=t[3],o=t[4],a=t[5],l=t[6],c=t[7],u=t[8],f=t[9],h=t[10],p=t[11],d=t[12],g=t[13],m=t[14],v=t[15],_=e*a-n*o,y=e*l-i*o,x=e*c-s*o,T=n*l-i*a,S=n*c-s*a,M=i*c-s*l,b=u*g-f*d,w=u*m-h*d,P=u*v-p*d,I=f*m-h*g,N=f*v-p*g,E=h*v-p*m,O=_*E-y*N+x*I+T*P-S*w+M*b;if(O===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let L=1/O;return t[0]=(a*E-l*N+c*I)*L,t[1]=(i*N-n*E-s*I)*L,t[2]=(g*M-m*S+v*T)*L,t[3]=(h*S-f*M-p*T)*L,t[4]=(l*P-o*E-c*w)*L,t[5]=(e*E-i*P+s*w)*L,t[6]=(m*x-d*M-v*y)*L,t[7]=(u*M-h*x+p*y)*L,t[8]=(o*N-a*P+c*b)*L,t[9]=(n*P-e*N-s*b)*L,t[10]=(d*S-g*x+v*_)*L,t[11]=(f*x-u*S-p*_)*L,t[12]=(a*w-o*I-l*b)*L,t[13]=(e*I-n*w+i*b)*L,t[14]=(g*y-d*T-m*_)*L,t[15]=(u*T-f*y+h*_)*L,this}scale(t){let e=this.elements,n=t.x,i=t.y,s=t.z;return e[0]*=n,e[4]*=i,e[8]*=s,e[1]*=n,e[5]*=i,e[9]*=s,e[2]*=n,e[6]*=i,e[10]*=s,e[3]*=n,e[7]*=i,e[11]*=s,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],i=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,i))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),i=Math.sin(e),s=1-n,o=t.x,a=t.y,l=t.z,c=s*o,u=s*a;return this.set(c*o+n,c*a-i*l,c*l+i*a,0,c*a+i*l,u*a+n,u*l-i*o,0,c*l-i*a,u*l+i*o,s*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,i,s,o){return this.set(1,n,s,0,t,1,o,0,e,i,1,0,0,0,0,1),this}compose(t,e,n){let i=this.elements,s=e._x,o=e._y,a=e._z,l=e._w,c=s+s,u=o+o,f=a+a,h=s*c,p=s*u,d=s*f,g=o*u,m=o*f,v=a*f,_=l*c,y=l*u,x=l*f,T=n.x,S=n.y,M=n.z;return i[0]=(1-(g+v))*T,i[1]=(p+x)*T,i[2]=(d-y)*T,i[3]=0,i[4]=(p-x)*S,i[5]=(1-(h+v))*S,i[6]=(m+_)*S,i[7]=0,i[8]=(d+y)*M,i[9]=(m-_)*M,i[10]=(1-(h+g))*M,i[11]=0,i[12]=t.x,i[13]=t.y,i[14]=t.z,i[15]=1,this}decompose(t,e,n){let i=this.elements;t.x=i[12],t.y=i[13],t.z=i[14];let s=this.determinantAffine();if(s===0)return n.set(1,1,1),e.identity(),this;let o=wn.set(i[0],i[1],i[2]).length(),a=wn.set(i[4],i[5],i[6]).length(),l=wn.set(i[8],i[9],i[10]).length();s<0&&(o=-o),ye.copy(this);let c=1/o,u=1/a,f=1/l;return ye.elements[0]*=c,ye.elements[1]*=c,ye.elements[2]*=c,ye.elements[4]*=u,ye.elements[5]*=u,ye.elements[6]*=u,ye.elements[8]*=f,ye.elements[9]*=f,ye.elements[10]*=f,e.setFromRotationMatrix(ye),n.x=o,n.y=a,n.z=l,this}makePerspective(t,e,n,i,s,o,a=ri,l=!1){let c=this.elements,u=2*s/(e-t),f=2*s/(n-i),h=(e+t)/(e-t),p=(n+i)/(n-i),d,g;if(l)d=s/(o-s),g=o*s/(o-s);else if(a===ri)d=-(o+s)/(o-s),g=-2*o*s/(o-s);else if(a===Xr)d=-o/(o-s),g=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=h,c[12]=0,c[1]=0,c[5]=f,c[9]=p,c[13]=0,c[2]=0,c[6]=0,c[10]=d,c[14]=g,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,i,s,o,a=ri,l=!1){let c=this.elements,u=2/(e-t),f=2/(n-i),h=-(e+t)/(e-t),p=-(n+i)/(n-i),d,g;if(l)d=1/(o-s),g=o/(o-s);else if(a===ri)d=-2/(o-s),g=-(o+s)/(o-s);else if(a===Xr)d=-1/(o-s),g=-s/(o-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=0,c[12]=h,c[1]=0,c[5]=f,c[9]=0,c[13]=p,c[2]=0,c[6]=0,c[10]=d,c[14]=g,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<16;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}};Hs.prototype.isMatrix4=!0;var bt=Hs,wn=new A,ye=new bt,Jl=new A(0,0,0),Kl=new A(1,1,1),Ye=new A,qi=new A,ce=new A,Ho=new bt,Wo=new he,ze=class r{constructor(t=0,e=0,n=0,i=r.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=i}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,i=this._order){return this._x=t,this._y=e,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let i=t.elements,s=i[0],o=i[4],a=i[8],l=i[1],c=i[5],u=i[9],f=i[2],h=i[6],p=i[10];switch(e){case"XYZ":this._y=Math.asin(mt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,p),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(h,c),this._z=0);break;case"YXZ":this._x=Math.asin(-mt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,s),this._z=0);break;case"ZXY":this._x=Math.asin(mt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-f,p),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-mt(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(h,p),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(mt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-f,s)):(this._x=0,this._y=Math.atan2(a,p));break;case"XZY":this._z=Math.asin(-mt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(h,c),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-u,p),this._y=0);break;default:Nt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Ho.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Ho,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Wo.setFromEuler(this),this.setFromQuaternion(Wo,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};ze.DEFAULT_ORDER="XYZ";var bs=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Ql=0,Xo=new A,An=new he,De=new bt,Yi=new A,Kn=new A,jl=new A,tc=new he,qo=new A(1,0,0),Yo=new A(0,1,0),$o=new A(0,0,1),Zo={type:"added"},ec={type:"removed"},En={type:"childadded",child:null},cr={type:"childremoved",child:null},ke=class r extends Qe{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Ql++}),this.uuid=Gn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=r.DEFAULT_UP.clone();let t=new A,e=new ze,n=new he,i=new A(1,1,1);function s(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(s),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new bt},normalMatrix:{value:new ft}}),this.matrix=new bt,this.matrixWorld=new bt,this.matrixAutoUpdate=r.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=r.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new bs,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return An.setFromAxisAngle(t,e),this.quaternion.multiply(An),this}rotateOnWorldAxis(t,e){return An.setFromAxisAngle(t,e),this.quaternion.premultiply(An),this}rotateX(t){return this.rotateOnAxis(qo,t)}rotateY(t){return this.rotateOnAxis(Yo,t)}rotateZ(t){return this.rotateOnAxis($o,t)}translateOnAxis(t,e){return Xo.copy(t).applyQuaternion(this.quaternion),this.position.add(Xo.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(qo,t)}translateY(t){return this.translateOnAxis(Yo,t)}translateZ(t){return this.translateOnAxis($o,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(De.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Yi.copy(t):Yi.set(t,e,n);let i=this.parent;this.updateWorldMatrix(!0,!1),Kn.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?De.lookAt(Kn,Yi,this.up):De.lookAt(Yi,Kn,this.up),this.quaternion.setFromRotationMatrix(De),i&&(De.extractRotation(i.matrixWorld),An.setFromRotationMatrix(De),this.quaternion.premultiply(An.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Et("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Zo),En.child=t,this.dispatchEvent(En),En.child=null):Et("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(ec),cr.child=t,this.dispatchEvent(cr),cr.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),De.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),De.multiply(t.parent.matrixWorld)),t.applyMatrix4(De),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Zo),En.child=t,this.dispatchEvent(En),En.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,i=this.children.length;n<i;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let i=this.children;for(let s=0,o=i.length;s<o;s++)i[s].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Kn,t,jl),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Kn,tc,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,i=t.z,s=this.matrix.elements;s[12]+=e-s[0]*e-s[4]*n-s[8]*i,s[13]+=n-s[1]*e-s[5]*n-s[9]*i,s[14]+=i-s[2]*e-s[6]*n-s[10]*i}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let s=this.children;for(let o=0,a=s.length;o<a;o++)s[o].updateWorldMatrix(!1,!0,n)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let i={};i.uuid=this.uuid,i.type=this.type,i.name=this.name,i.castShadow=this.castShadow,i.receiveShadow=this.receiveShadow,i.visible=this.visible,i.frustumCulled=this.frustumCulled,i.renderOrder=this.renderOrder,i.static=this.static,i.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.pivot!==null&&(i.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(i.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(i.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map(a=>({...a})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(t),i.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(i.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(i.boundingBox=this.boundingBox.toJSON()));function s(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=s(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){let f=l[c];s(t.shapes,f)}else s(t.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(t.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(s(t.materials,this.material[l]));i.material=a}else i.material=s(t.materials,this.material);if(this.children.length>0){i.children=[];for(let a=0;a<this.children.length;a++)i.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){i.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];i.animations.push(s(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),c=o(t.textures),u=o(t.images),f=o(t.shapes),h=o(t.skeletons),p=o(t.animations),d=o(t.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),u.length>0&&(n.images=u),f.length>0&&(n.shapes=f),h.length>0&&(n.skeletons=h),p.length>0&&(n.animations=p),d.length>0&&(n.nodes=d)}return n.object=i,n;function o(a){let l=[];for(let c in a){let u=a[c];delete u.metadata,l.push(u)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let i=t.children[n];this.add(i.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};ke.DEFAULT_UP=new A(0,1,0);ke.DEFAULT_MATRIX_AUTO_UPDATE=!0;ke.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Ut=class extends ke{constructor(){super(),this.isGroup=!0,this.type="Group"}};var Da={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},$e={h:0,s:0,l:0},$i={h:0,s:0,l:0};function ur(r,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?r+(t-r)*6*e:e<1/2?t:e<2/3?r+(t-r)*6*(2/3-e):r}var pt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let i=t;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Rt){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ge.colorSpaceToWorking(this,e),this}setRGB(t,e,n,i=ge.workingColorSpace){return this.r=t,this.g=e,this.b=n,ge.colorSpaceToWorking(this,i),this}setHSL(t,e,n,i=ge.workingColorSpace){if(t=Wl(t,1),e=mt(e,0,1),n=mt(n,0,1),e===0)this.r=this.g=this.b=n;else{let s=n<=.5?n*(1+e):n+e-n*e,o=2*n-s;this.r=ur(o,s,t+1/3),this.g=ur(o,s,t),this.b=ur(o,s,t-1/3)}return ge.colorSpaceToWorking(this,i),this}setStyle(t,e=Rt){function n(s){s!==void 0&&parseFloat(s)<1&&Nt("Color: Alpha component of "+t+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(t)){let s,o=i[1],a=i[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,e);if(s=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(100,parseFloat(s[1]))/100,Math.min(100,parseFloat(s[2]))/100,Math.min(100,parseFloat(s[3]))/100,e);break;case"hsl":case"hsla":if(s=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,e);break;default:Nt("Color: Unknown color model "+t)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(t)){let s=i[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(s,16),e);Nt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Rt){let n=Da[t.toLowerCase()];return n!==void 0?this.setHex(n,e):Nt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Be(t.r),this.g=Be(t.g),this.b=Be(t.b),this}copyLinearToSRGB(t){return this.r=Fn(t.r),this.g=Fn(t.g),this.b=Fn(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Rt){return ge.workingToColorSpace(Qt.copy(this),t),Math.round(mt(Qt.r*255,0,255))*65536+Math.round(mt(Qt.g*255,0,255))*256+Math.round(mt(Qt.b*255,0,255))}getHexString(t=Rt){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ge.workingColorSpace){ge.workingToColorSpace(Qt.copy(this),e);let n=Qt.r,i=Qt.g,s=Qt.b,o=Math.max(n,i,s),a=Math.min(n,i,s),l,c,u=(a+o)/2;if(a===o)l=0,c=0;else{let f=o-a;switch(c=u<=.5?f/(o+a):f/(2-o-a),o){case n:l=(i-s)/f+(i<s?6:0);break;case i:l=(s-n)/f+2;break;case s:l=(n-i)/f+4;break}l/=6}return t.h=l,t.s=c,t.l=u,t}getRGB(t,e=ge.workingColorSpace){return ge.workingToColorSpace(Qt.copy(this),e),t.r=Qt.r,t.g=Qt.g,t.b=Qt.b,t}getStyle(t=Rt){ge.workingToColorSpace(Qt.copy(this),t);let e=Qt.r,n=Qt.g,i=Qt.b;return t!==Rt?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(t,e,n){return this.getHSL($e),this.setHSL($e.h+t,$e.s+e,$e.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL($e),t.getHSL($i);let n=sr($e.h,$i.h,e),i=sr($e.s,$i.s,e),s=sr($e.l,$i.l,e);return this.setHSL(n,i,s),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,i=this.b,s=t.elements;return this.r=s[0]*e+s[3]*n+s[6]*i,this.g=s[1]*e+s[4]*n+s[7]*i,this.b=s[2]*e+s[5]*n+s[8]*i,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Qt=new pt;pt.NAMES=Da;var ve=new A,Ne=new A,hr=new A,Ue=new A,Rn=new A,Cn=new A,Jo=new A,fr=new A,dr=new A,pr=new A,mr=new be,gr=new be,xr=new be,Ke=class r{constructor(t=new A,e=new A,n=new A){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,i){i.subVectors(n,e),ve.subVectors(t,e),i.cross(ve);let s=i.lengthSq();return s>0?i.multiplyScalar(1/Math.sqrt(s)):i.set(0,0,0)}static getBarycoord(t,e,n,i,s){ve.subVectors(i,e),Ne.subVectors(n,e),hr.subVectors(t,e);let o=ve.dot(ve),a=ve.dot(Ne),l=ve.dot(hr),c=Ne.dot(Ne),u=Ne.dot(hr),f=o*c-a*a;if(f===0)return s.set(0,0,0),null;let h=1/f,p=(c*l-a*u)*h,d=(o*u-a*l)*h;return s.set(1-p-d,d,p)}static containsPoint(t,e,n,i){return this.getBarycoord(t,e,n,i,Ue)===null?!1:Ue.x>=0&&Ue.y>=0&&Ue.x+Ue.y<=1}static getInterpolation(t,e,n,i,s,o,a,l){return this.getBarycoord(t,e,n,i,Ue)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,Ue.x),l.addScaledVector(o,Ue.y),l.addScaledVector(a,Ue.z),l)}static getInterpolatedAttribute(t,e,n,i,s,o){return mr.setScalar(0),gr.setScalar(0),xr.setScalar(0),mr.fromBufferAttribute(t,e),gr.fromBufferAttribute(t,n),xr.fromBufferAttribute(t,i),o.setScalar(0),o.addScaledVector(mr,s.x),o.addScaledVector(gr,s.y),o.addScaledVector(xr,s.z),o}static isFrontFacing(t,e,n,i){return ve.subVectors(n,e),Ne.subVectors(t,e),ve.cross(Ne).dot(i)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,i){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[i]),this}setFromAttributeAndIndices(t,e,n,i){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,i),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return ve.subVectors(this.c,this.b),Ne.subVectors(this.a,this.b),ve.cross(Ne).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return r.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return r.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,i,s){return r.getInterpolation(t,this.a,this.b,this.c,e,n,i,s)}containsPoint(t){return r.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return r.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,i=this.b,s=this.c,o,a;Rn.subVectors(i,n),Cn.subVectors(s,n),fr.subVectors(t,n);let l=Rn.dot(fr),c=Cn.dot(fr);if(l<=0&&c<=0)return e.copy(n);dr.subVectors(t,i);let u=Rn.dot(dr),f=Cn.dot(dr);if(u>=0&&f<=u)return e.copy(i);let h=l*f-u*c;if(h<=0&&l>=0&&u<=0&&l-u>0)return o=l/(l-u),e.copy(n).addScaledVector(Rn,o);pr.subVectors(t,s);let p=Rn.dot(pr),d=Cn.dot(pr);if(d>=0&&p<=d)return e.copy(s);let g=p*c-l*d;if(g<=0&&c>=0&&d<=0)return a=c/(c-d),e.copy(n).addScaledVector(Cn,a);let m=u*d-p*f;if(m<=0&&f-u>=0&&p-d>=0)return Jo.subVectors(s,i),a=(f-u)/(f-u+(p-d)),e.copy(i).addScaledVector(Jo,a);let v=1/(m+g+h);return o=g*v,a=h*v,e.copy(n).addScaledVector(Rn,o).addScaledVector(Cn,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Se=class{constructor(t=new A(1/0,1/0,1/0),e=new A(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Me.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Me.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Me.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let s=n.getAttribute("position");if(e===!0&&s!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let o=0,a=s.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,Me):Me.fromBufferAttribute(s,o),Me.applyMatrix4(t.matrixWorld),this.expandByPoint(Me);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Zi.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Zi.copy(n.boundingBox)),Zi.applyMatrix4(t.matrixWorld),this.union(Zi)}let i=t.children;for(let s=0,o=i.length;s<o;s++)this.expandByObject(i[s],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Me),Me.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Qn),Ji.subVectors(this.max,Qn),In.subVectors(t.a,Qn),Pn.subVectors(t.b,Qn),Ln.subVectors(t.c,Qn),Ze.subVectors(Pn,In),Je.subVectors(Ln,Pn),un.subVectors(In,Ln);let e=[0,-Ze.z,Ze.y,0,-Je.z,Je.y,0,-un.z,un.y,Ze.z,0,-Ze.x,Je.z,0,-Je.x,un.z,0,-un.x,-Ze.y,Ze.x,0,-Je.y,Je.x,0,-un.y,un.x,0];return!_r(e,In,Pn,Ln,Ji)||(e=[1,0,0,0,1,0,0,0,1],!_r(e,In,Pn,Ln,Ji))?!1:(Ki.crossVectors(Ze,Je),e=[Ki.x,Ki.y,Ki.z],_r(e,In,Pn,Ln,Ji))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Me).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Me).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Fe[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Fe[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Fe[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Fe[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Fe[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Fe[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Fe[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Fe[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Fe),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Fe=[new A,new A,new A,new A,new A,new A,new A,new A],Me=new A,Zi=new Se,In=new A,Pn=new A,Ln=new A,Ze=new A,Je=new A,un=new A,Qn=new A,Ji=new A,Ki=new A,hn=new A;function _r(r,t,e,n,i){for(let s=0,o=r.length-3;s<=o;s+=3){hn.fromArray(r,s);let a=i.x*Math.abs(hn.x)+i.y*Math.abs(hn.y)+i.z*Math.abs(hn.z),l=t.dot(hn),c=e.dot(hn),u=n.dot(hn);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>a)return!1}return!0}var zt=new A,Qi=new X,nc=0,kt=class extends Qe{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:nc++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Pa,this.updateRanges=[],this.gpuType=co,this.version=0,this._normalizationScale=t!==void 0?uo(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let i=0,s=this.itemSize;i<s;i++)this.array[t+i]=e.array[n+i];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Qi.fromBufferAttribute(this,e),Qi.applyMatrix3(t),this.setXY(e,Qi.x,Qi.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)zt.fromBufferAttribute(this,e),zt.applyMatrix3(t),this.setXYZ(e,zt.x,zt.y,zt.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)zt.fromBufferAttribute(this,e),zt.applyMatrix4(t),this.setXYZ(e,zt.x,zt.y,zt.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)zt.fromBufferAttribute(this,e),zt.applyNormalMatrix(t),this.setXYZ(e,zt.x,zt.y,zt.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)zt.fromBufferAttribute(this,e),zt.transformDirection(t),this.setXYZ(e,zt.x,zt.y,zt.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,i){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),i=this._normalize(i)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this}setXYZW(t,e,n,i,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),i=this._normalize(i),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this.array[t+3]=s,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Xl(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):ql(t,this.array)}};var Ss=class extends kt{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var Ts=class extends kt{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var lt=class extends kt{constructor(t,e,n){super(new Float32Array(t),e,n)}},ic=new Se,jn=new A,yr=new A,Ge=class{constructor(t=new A,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):ic.setFromPoints(t).getCenter(n);let i=0;for(let s=0,o=t.length;s<o;s++)i=Math.max(i,n.distanceToSquared(t[s]));return this.radius=Math.sqrt(i),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;jn.subVectors(t,this.center);let e=jn.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),i=(n-this.radius)*.5;this.center.addScaledVector(jn,i/n),this.radius+=i}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(yr.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(jn.copy(t.center).add(yr)),this.expandByPoint(jn.copy(t.center).sub(yr))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},sc=0,me=new bt,vr=new ke,Dn=new A,ue=new Se,ti=new Se,Ht=new A,At=class r extends Qe{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:sc++}),this.uuid=Gn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(kl(t)?Ts:Ss)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let s=new ft().getNormalMatrix(t);n.applyNormalMatrix(s),n.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(t),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return me.makeRotationFromQuaternion(t),this.applyMatrix4(me),this}rotateX(t){return me.makeRotationX(t),this.applyMatrix4(me),this}rotateY(t){return me.makeRotationY(t),this.applyMatrix4(me),this}rotateZ(t){return me.makeRotationZ(t),this.applyMatrix4(me),this}translate(t,e,n){return me.makeTranslation(t,e,n),this.applyMatrix4(me),this}scale(t,e,n){return me.makeScale(t,e,n),this.applyMatrix4(me),this}lookAt(t){return vr.lookAt(t),vr.updateMatrix(),this.applyMatrix4(vr.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Dn).negate(),this.translate(Dn.x,Dn.y,Dn.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let i=0,s=t.length;i<s;i++){let o=t[i];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new lt(n,3))}else{let n=Math.min(t.length,e.count);for(let i=0;i<n;i++){let s=t[i];e.setXYZ(i,s.x,s.y,s.z||0)}t.length>e.count&&Nt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Se);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Et("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new A(-1/0,-1/0,-1/0),new A(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,i=e.length;n<i;n++){let s=e[n];ue.setFromBufferAttribute(s),this.morphTargetsRelative?(Ht.addVectors(this.boundingBox.min,ue.min),this.boundingBox.expandByPoint(Ht),Ht.addVectors(this.boundingBox.max,ue.max),this.boundingBox.expandByPoint(Ht)):(this.boundingBox.expandByPoint(ue.min),this.boundingBox.expandByPoint(ue.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Et('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ge);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Et("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new A,1/0);return}if(t){let n=this.boundingSphere.center;if(ue.setFromBufferAttribute(t),e)for(let s=0,o=e.length;s<o;s++){let a=e[s];ti.setFromBufferAttribute(a),this.morphTargetsRelative?(Ht.addVectors(ue.min,ti.min),ue.expandByPoint(Ht),Ht.addVectors(ue.max,ti.max),ue.expandByPoint(Ht)):(ue.expandByPoint(ti.min),ue.expandByPoint(ti.max))}ue.getCenter(n);let i=0;for(let s=0,o=t.count;s<o;s++)Ht.fromBufferAttribute(t,s),i=Math.max(i,n.distanceToSquared(Ht));if(e)for(let s=0,o=e.length;s<o;s++){let a=e[s],l=this.morphTargetsRelative;for(let c=0,u=a.count;c<u;c++)Ht.fromBufferAttribute(a,c),l&&(Dn.fromBufferAttribute(t,c),Ht.add(Dn)),i=Math.max(i,n.distanceToSquared(Ht))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&Et('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Et("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,i=e.normal,s=e.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new kt(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));let a=[],l=[],c=new Uint8Array(n.count);for(let w=0;w<n.count;w++)a[w]=new A,l[w]=new A;let u=new A,f=new A,h=new A,p=new X,d=new X,g=new X,m=new A,v=new A;function _(w,P,I){c[w]=c[P]=c[I]=1,u.fromBufferAttribute(n,w),f.fromBufferAttribute(n,P),h.fromBufferAttribute(n,I),p.fromBufferAttribute(s,w),d.fromBufferAttribute(s,P),g.fromBufferAttribute(s,I),f.sub(u),h.sub(u),d.sub(p),g.sub(p);let N=1/(d.x*g.y-g.x*d.y);isFinite(N)&&(m.copy(f).multiplyScalar(g.y).addScaledVector(h,-d.y).multiplyScalar(N),v.copy(h).multiplyScalar(d.x).addScaledVector(f,-g.x).multiplyScalar(N),a[w].add(m),a[P].add(m),a[I].add(m),l[w].add(v),l[P].add(v),l[I].add(v))}let y=this.groups;y.length===0&&(y=[{start:0,count:t.count}]);for(let w=0,P=y.length;w<P;++w){let I=y[w],N=I.start,E=I.count;for(let O=N,L=N+E;O<L;O+=3)_(t.getX(O+0),t.getX(O+1),t.getX(O+2))}let x=new A,T=new A,S=new A,M=new A;function b(w){S.fromBufferAttribute(i,w),M.copy(S);let P=a[w];x.copy(P),x.sub(S.multiplyScalar(S.dot(P))).normalize(),T.crossVectors(M,P);let N=T.dot(l[w])<0?-1:1;o.setXYZW(w,x.x,x.y,x.z,N)}for(let w=0,P=n.count;w<P;++w)c[w]&&b(w);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new kt(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let h=0,p=n.count;h<p;h++)n.setXYZ(h,0,0,0);let i=new A,s=new A,o=new A,a=new A,l=new A,c=new A,u=new A,f=new A;if(t)for(let h=0,p=t.count;h<p;h+=3){let d=t.getX(h+0),g=t.getX(h+1),m=t.getX(h+2);i.fromBufferAttribute(e,d),s.fromBufferAttribute(e,g),o.fromBufferAttribute(e,m),u.subVectors(o,s),f.subVectors(i,s),u.cross(f),a.fromBufferAttribute(n,d),l.fromBufferAttribute(n,g),c.fromBufferAttribute(n,m),a.add(u),l.add(u),c.add(u),n.setXYZ(d,a.x,a.y,a.z),n.setXYZ(g,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let h=0,p=e.count;h<p;h+=3)i.fromBufferAttribute(e,h+0),s.fromBufferAttribute(e,h+1),o.fromBufferAttribute(e,h+2),u.subVectors(o,s),f.subVectors(i,s),u.cross(f),n.setXYZ(h+0,u.x,u.y,u.z),n.setXYZ(h+1,u.x,u.y,u.z),n.setXYZ(h+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Ht.fromBufferAttribute(t,e),Ht.normalize(),t.setXYZ(e,Ht.x,Ht.y,Ht.z)}toNonIndexed(){function t(a,l){let c=a.array,u=a.itemSize,f=a.normalized,h=new c.constructor(l.length*u),p=0,d=0;for(let g=0,m=l.length;g<m;g++){a.isInterleavedBufferAttribute?p=l[g]*a.data.stride+a.offset:p=l[g]*u;for(let v=0;v<u;v++)h[d++]=c[p++]}return new kt(h,u,f)}if(this.index===null)return Nt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new r,n=this.index.array,i=this.attributes;for(let a in i){let l=i[a],c=t(l,n);e.setAttribute(a,c)}let s=this.morphAttributes;for(let a in s){let l=[],c=s[a];for(let u=0,f=c.length;u<f;u++){let h=c[u],p=t(h,n);l.push(p)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let i={},s=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],u=[];for(let f=0,h=c.length;f<h;f++){let p=c[f];u.push(p.toJSON(t.data))}u.length>0&&(i[l]=u,s=!0)}s&&(t.data.morphAttributes=i,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let i=t.attributes;for(let c in i){let u=i[c];this.setAttribute(c,u.clone(e))}let s=t.morphAttributes;for(let c in s){let u=[],f=s[c];for(let h=0,p=f.length;h<p;h++)u.push(f[h].clone(e));this.morphAttributes[c]=u}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let c=0,u=o.length;c<u;c++){let f=o[c];this.addGroup(f.start,f.count,f.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var Mr=new A,rc=new A,oc=new ft,ws=class{constructor(t=new A(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,i){return this.normal.set(t,e,n),this.constant=i,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let i=Mr.subVectors(n,e).cross(rc.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(i,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let i=t.delta(Mr),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let o=-(t.start.dot(this.normal)+this.constant)/s;return n===!0&&(o<0||o>1)?null:e.copy(t.start).addScaledVector(i,o)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||oc.getNormalMatrix(t),i=this.coplanarPoint(Mr).applyMatrix4(t),s=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(s),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},ac=0,ui=class extends Qe{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:ac++}),this.uuid=Gn(),this.name="",this.type="Material",this.blending=xa,this.side=Ri,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=ya,this.blendDst=va,this.blendEquation=_a,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new pt(0,0,0),this.blendAlpha=0,this.depthFunc=xs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Ia,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ms,this.stencilZFail=ms,this.stencilZPass=ms,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){Nt(`Material: parameter '${e}' has value of undefined.`);continue}let i=this[e];if(i===void 0){Nt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector2&&n&&n.isVector2||i&&i.isEuler&&n&&n.isEuler||i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(s=>s.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(s){let o=[];for(let a in s){let l=s[a];delete l.metadata,o.push(l)}return o}if(e){let s=i(t.textures),o=i(t.images);s.length>0&&(n.textures=s),o.length>0&&(n.images=o)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new pt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new ws().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new X().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new X().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let i=e.length;n=new Array(i);for(let s=0;s!==i;++s)n[s]=e[s].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var Oe=new A,br=new A,ji=new A,ts=new A,hi=class{constructor(t=new A,e=new A(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Oe)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Oe.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Oe.copy(this.origin).addScaledVector(this.direction,e),Oe.distanceToSquared(t))}distanceSqToSegment(t,e,n,i){br.copy(t).add(e).multiplyScalar(.5),ji.copy(e).sub(t).normalize(),ts.copy(this.origin).sub(br);let s=t.distanceTo(e)*.5,o=-this.direction.dot(ji),a=ts.dot(this.direction),l=-ts.dot(ji),c=ts.lengthSq(),u=Math.abs(1-o*o),f,h,p,d;if(u>0)if(f=o*l-a,h=o*a-l,d=s*u,f>=0)if(h>=-d)if(h<=d){let g=1/u;f*=g,h*=g,p=f*(f+o*h+2*a)+h*(o*f+h+2*l)+c}else h=s,f=Math.max(0,-(o*h+a)),p=-f*f+h*(h+2*l)+c;else h=-s,f=Math.max(0,-(o*h+a)),p=-f*f+h*(h+2*l)+c;else h<=-d?(f=Math.max(0,-(-o*s+a)),h=f>0?-s:Math.min(Math.max(-s,-l),s),p=-f*f+h*(h+2*l)+c):h<=d?(f=0,h=Math.min(Math.max(-s,-l),s),p=h*(h+2*l)+c):(f=Math.max(0,-(o*s+a)),h=f>0?s:Math.min(Math.max(-s,-l),s),p=-f*f+h*(h+2*l)+c);else h=o>0?-s:s,f=Math.max(0,-(o*h+a)),p=-f*f+h*(h+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,f),i&&i.copy(br).addScaledVector(ji,h),p}intersectSphere(t,e){if(t.radius<0)return null;Oe.subVectors(t.center,this.origin);let n=Oe.dot(this.direction),i=Oe.dot(Oe)-n*n,s=t.radius*t.radius;if(i>s)return null;let o=Math.sqrt(s-i),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,i,s,o,a,l,c=1/this.direction.x,u=1/this.direction.y,f=1/this.direction.z,h=this.origin;return c>=0?(n=(t.min.x-h.x)*c,i=(t.max.x-h.x)*c):(n=(t.max.x-h.x)*c,i=(t.min.x-h.x)*c),u>=0?(s=(t.min.y-h.y)*u,o=(t.max.y-h.y)*u):(s=(t.max.y-h.y)*u,o=(t.min.y-h.y)*u),n>o||s>i||((s>n||isNaN(n))&&(n=s),(o<i||isNaN(i))&&(i=o),f>=0?(a=(t.min.z-h.z)*f,l=(t.max.z-h.z)*f):(a=(t.max.z-h.z)*f,l=(t.min.z-h.z)*f),n>l||a>i)||((a>n||n!==n)&&(n=a),(l<i||i!==i)&&(i=l),i<0)?null:this.at(n>=0?n:i,e)}intersectsBox(t){return this.intersectBox(t,Oe)!==null}intersectTriangle(t,e,n,i,s){let o=this.origin,a=this.direction,l=a.x,c=a.y,u=a.z,f=t.x-o.x,h=t.y-o.y,p=t.z-o.z,d=e.x-o.x,g=e.y-o.y,m=e.z-o.z,v=n.x-o.x,_=n.y-o.y,y=n.z-o.z,x=Math.abs(l),T=Math.abs(c),S=Math.abs(u),M,b,w,P,I,N,E,O,L,k,K,ot;if(x>=T&&x>=S?(w=l,N=f,L=d,ot=v,l>=0?(M=c,b=u,P=h,I=p,E=g,O=m,k=_,K=y):(M=u,b=c,P=p,I=h,E=m,O=g,k=y,K=_)):T>=S?(w=c,N=h,L=g,ot=_,c>=0?(M=u,b=l,P=p,I=f,E=m,O=d,k=y,K=v):(M=l,b=u,P=f,I=p,E=d,O=m,k=v,K=y)):(w=u,N=p,L=m,ot=y,u>=0?(M=l,b=c,P=f,I=h,E=d,O=g,k=v,K=_):(M=c,b=l,P=h,I=f,E=g,O=d,k=_,K=v)),w===0)return null;let nt=M/w,V=b/w,Y=1/w,st=P-nt*N,B=I-V*N,Tt=E-nt*L,It=O-V*L,$t=k-nt*ot,Ae=K-V*ot,le=$t*It-Ae*Tt,Ot=st*Ae-B*$t,Bt=Tt*B-It*st;if(i){if(le<0||Ot<0||Bt<0)return null}else if((le<0||Ot<0||Bt<0)&&(le>0||Ot>0||Bt>0))return null;let ee=le+Ot+Bt;if(ee===0)return null;let Pt=Y*(le*N+Ot*L+Bt*ot);return(ee>0?Pt<0:Pt>0)?null:this.at(Pt/ee,s)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},dn=class extends ui{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new pt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ze,this.combine=to,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},Ko=new bt,fn=new hi,es=new Ge,Qo=new A,ns=new A,is=new A,ss=new A,Sr=new A,rs=new A,jo=new A,os=new A,it=class extends ke{constructor(t=new At,e=new dn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=i.length;s<o;s++){let a=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(t,e){let n=this.geometry,i=n.attributes.position,s=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(i,t);let a=this.morphTargetInfluences;if(s&&a){rs.set(0,0,0);for(let l=0,c=s.length;l<c;l++){let u=a[l],f=s[l];u!==0&&(Sr.fromBufferAttribute(f,t),o?rs.addScaledVector(Sr,u):rs.addScaledVector(Sr.sub(e),u))}e.add(rs)}return e}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,i=this.material,s=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),es.copy(n.boundingSphere),es.applyMatrix4(s),fn.copy(t.ray).recast(t.near),!(es.containsPoint(fn.origin)===!1&&(fn.intersectSphere(es,Qo)===null||fn.origin.distanceToSquared(Qo)>(t.far-t.near)**2))&&(Ko.copy(s).invert(),fn.copy(t.ray).applyMatrix4(Ko),!(n.boundingBox!==null&&fn.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,fn)))}_computeIntersections(t,e,n){let i,s=this.geometry,o=this.material,a=s.index,l=s.attributes.position,c=s.attributes.uv,u=s.attributes.uv1,f=s.attributes.normal,h=s.groups,p=s.drawRange;if(a!==null)if(Array.isArray(o))for(let d=0,g=h.length;d<g;d++){let m=h[d],v=o[m.materialIndex],_=Math.max(m.start,p.start),y=Math.min(a.count,Math.min(m.start+m.count,p.start+p.count));for(let x=_,T=y;x<T;x+=3){let S=a.getX(x),M=a.getX(x+1),b=a.getX(x+2);i=as(this,v,t,n,c,u,f,S,M,b),i&&(i.faceIndex=Math.floor(x/3),i.face.materialIndex=m.materialIndex,e.push(i))}}else{let d=Math.max(0,p.start),g=Math.min(a.count,p.start+p.count);for(let m=d,v=g;m<v;m+=3){let _=a.getX(m),y=a.getX(m+1),x=a.getX(m+2);i=as(this,o,t,n,c,u,f,_,y,x),i&&(i.faceIndex=Math.floor(m/3),e.push(i))}}else if(l!==void 0)if(Array.isArray(o))for(let d=0,g=h.length;d<g;d++){let m=h[d],v=o[m.materialIndex],_=Math.max(m.start,p.start),y=Math.min(l.count,Math.min(m.start+m.count,p.start+p.count));for(let x=_,T=y;x<T;x+=3){let S=x,M=x+1,b=x+2;i=as(this,v,t,n,c,u,f,S,M,b),i&&(i.faceIndex=Math.floor(x/3),i.face.materialIndex=m.materialIndex,e.push(i))}}else{let d=Math.max(0,p.start),g=Math.min(l.count,p.start+p.count);for(let m=d,v=g;m<v;m+=3){let _=m,y=m+1,x=m+2;i=as(this,o,t,n,c,u,f,_,y,x),i&&(i.faceIndex=Math.floor(m/3),e.push(i))}}}};function lc(r,t,e,n,i,s,o,a){let l;if(t.side===kn?l=n.intersectTriangle(o,s,i,!0,a):l=n.intersectTriangle(i,s,o,t.side===Ri,a),l===null)return null;os.copy(a),os.applyMatrix4(r.matrixWorld);let c=e.ray.origin.distanceTo(os);return c<e.near||c>e.far?null:{distance:c,point:os.clone(),object:r}}function as(r,t,e,n,i,s,o,a,l,c){r.getVertexPosition(a,ns),r.getVertexPosition(l,is),r.getVertexPosition(c,ss);let u=lc(r,t,e,n,ns,is,ss,jo);if(u){let f=new A;Ke.getBarycoord(jo,ns,is,ss,f),i&&(u.uv=Ke.getInterpolatedAttribute(i,a,l,c,f,new X)),s&&(u.uv1=Ke.getInterpolatedAttribute(s,a,l,c,f,new X)),o&&(u.normal=Ke.getInterpolatedAttribute(o,a,l,c,f,new A),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let h={a,b:l,c,normal:new A,materialIndex:0};Ke.getNormal(ns,is,ss,h.normal),u.face=h,u.barycoord=f}return u}var ei=new be,ta=new be,ea=new be,cc=new be,na=new bt,ls=new A,Tr=new Ge,ia=new bt,wr=new hi,fi=class extends it{constructor(t,e){super(t,e),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Fr,this.bindMatrix=new bt,this.bindMatrixInverse=new bt,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let t=this.geometry;this.boundingBox===null&&(this.boundingBox=new Se),this.boundingBox.makeEmpty();let e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,ls),this.boundingBox.expandByPoint(ls)}computeBoundingSphere(){let t=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Ge),this.boundingSphere.makeEmpty();let e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,ls),this.boundingSphere.expandByPoint(ls)}copy(t,e){return super.copy(t,e),this.bindMode=t.bindMode,this.bindMatrix.copy(t.bindMatrix),this.bindMatrixInverse.copy(t.bindMatrixInverse),this.skeleton=t.skeleton,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}raycast(t,e){let n=this.material,i=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Tr.copy(this.boundingSphere),Tr.applyMatrix4(i),t.ray.intersectsSphere(Tr)!==!1&&(ia.copy(i).invert(),wr.copy(t.ray).applyMatrix4(ia),!(this.boundingBox!==null&&wr.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(t,e,wr)))}getVertexPosition(t,e){return super.getVertexPosition(t,e),this.applyBoneTransform(t,e),e}bind(t,e){this.skeleton=t,e===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),e=this.matrixWorld),this.bindMatrix.copy(e),this.bindMatrixInverse.copy(e).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let t=new be,e=this.geometry.attributes.skinWeight;for(let n=0,i=e.count;n<i;n++){t.fromBufferAttribute(e,n);let s=1/t.manhattanLength();s!==1/0?t.multiplyScalar(s):t.set(1,0,0,0),e.setXYZW(n,t.x,t.y,t.z,t.w)}}updateMatrixWorld(t){super.updateMatrixWorld(t),this.bindMode===Fr?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Sa?this.bindMatrixInverse.copy(this.bindMatrix).invert():Nt("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(t,e){let n=this.skeleton,i=this.geometry;ta.fromBufferAttribute(i.attributes.skinIndex,t),ea.fromBufferAttribute(i.attributes.skinWeight,t),e.isVector4?(ei.copy(e),e.set(0,0,0,0)):(ei.set(e.x,e.y,e.z,1),e.set(0,0,0)),ei.applyMatrix4(this.bindMatrix);for(let s=0;s<4;s++){let o=ea.getComponent(s);if(o!==0){let a=ta.getComponent(s);na.multiplyMatrices(n.bones[a].matrixWorld,n.boneInverses[a]),e.addScaledVector(cc.copy(ei).applyMatrix4(na),o)}}return e.isVector4&&(e.w=ei.w),e.applyMatrix4(this.bindMatrixInverse)}};var As=class extends Re{constructor(t=null,e=1,n=1,i,s,o,a,l,c=Br,u=Br,f,h){super(null,o,a,l,c,u,i,s,f,h),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var On=class extends kt{constructor(t,e,n,i=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Nn=new bt,sa=new bt,cs=[],ra=new Se,uc=new bt,ni=new it,ii=new Ge,xe=class extends it{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new On(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,uc)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Se),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Nn),ra.copy(t.boundingBox).applyMatrix4(Nn),this.boundingBox.union(ra)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Ge),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Nn),ii.copy(t.boundingSphere).applyMatrix4(Nn),this.boundingSphere.union(ii)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,i=this.morphTexture.source.data.data,s=n.length+1,o=t*s+1;for(let a=0;a<n.length;a++)n[a]=i[o+a]}raycast(t,e){let n=this.matrixWorld,i=this.count;if(ni.geometry=this.geometry,ni.material=this.material,ni.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ii.copy(this.boundingSphere),ii.applyMatrix4(n),t.ray.intersectsSphere(ii)!==!1))for(let s=0;s<i;s++){this.getMatrixAt(s,Nn),sa.multiplyMatrices(n,Nn),ni.matrixWorld=sa,ni.raycast(t,cs);for(let o=0,a=cs.length;o<a;o++){let l=cs[o];l.instanceId=s,l.object=this,e.push(l)}cs.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new On(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new As(new Float32Array(i*this.count),i,this.count,Ra,co));let s=this.morphTexture.source.data.data,o=0;for(let c=0;c<n.length;c++)o+=n[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=i*t;return s[l]=a,s.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}};var Te=class extends Re{constructor(t,e,n,i,s,o,a,l,c){super(t,e,n,i,s,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Mt=class r extends At{constructor(t=1,e=1,n=1,i=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:i,heightSegments:s,depthSegments:o};let a=this;i=Math.floor(i),s=Math.floor(s),o=Math.floor(o);let l=[],c=[],u=[],f=[],h=0,p=0;d("z","y","x",-1,-1,n,e,t,o,s,0),d("z","y","x",1,-1,n,e,-t,o,s,1),d("x","z","y",1,1,t,n,e,i,o,2),d("x","z","y",1,-1,t,n,-e,i,o,3),d("x","y","z",1,-1,t,e,n,i,s,4),d("x","y","z",-1,-1,t,e,-n,i,s,5),this.setIndex(l),this.setAttribute("position",new lt(c,3)),this.setAttribute("normal",new lt(u,3)),this.setAttribute("uv",new lt(f,2));function d(g,m,v,_,y,x,T,S,M,b,w){let P=x/M,I=T/b,N=x/2,E=T/2,O=S/2,L=M+1,k=b+1,K=0,ot=0,nt=new A;for(let V=0;V<k;V++){let Y=V*I-E;for(let st=0;st<L;st++){let B=st*P-N;nt[g]=B*_,nt[m]=Y*y,nt[v]=O,c.push(nt.x,nt.y,nt.z),nt[g]=0,nt[m]=0,nt[v]=S>0?1:-1,u.push(nt.x,nt.y,nt.z),f.push(st/M),f.push(1-V/b),K+=1}}for(let V=0;V<b;V++)for(let Y=0;Y<M;Y++){let st=h+Y+L*V,B=h+Y+L*(V+1),Tt=h+(Y+1)+L*(V+1),It=h+(Y+1)+L*V;l.push(st,B,It),l.push(B,Tt,It),ot+=6}a.addGroup(p,ot,w),p+=ot,h+=K}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new r(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var pn=class r extends At{constructor(t=1,e=32,n=0,i=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:i},e=Math.max(3,e);let s=[],o=[],a=[],l=[],c=new A,u=new X;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let f=0,h=3;f<=e;f++,h+=3){let p=n+f/e*i;c.x=t*Math.cos(p),c.y=t*Math.sin(p),o.push(c.x,c.y,c.z),a.push(0,0,1),u.x=(o[h]/t+1)/2,u.y=(o[h+1]/t+1)/2,l.push(u.x,u.y)}for(let f=1;f<=e;f++)s.push(f,f+1,0);this.setIndex(s),this.setAttribute("position",new lt(o,3)),this.setAttribute("normal",new lt(a,3)),this.setAttribute("uv",new lt(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new r(t.radius,t.segments,t.thetaStart,t.thetaLength)}},Wt=class r extends At{constructor(t=1,e=1,n=1,i=32,s=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:i,heightSegments:s,openEnded:o,thetaStart:a,thetaLength:l};let c=this;i=Math.floor(i),s=Math.floor(s);let u=[],f=[],h=[],p=[],d=0,g=[],m=n/2,v=0;_(),o===!1&&(t>0&&y(!0),e>0&&y(!1)),this.setIndex(u),this.setAttribute("position",new lt(f,3)),this.setAttribute("normal",new lt(h,3)),this.setAttribute("uv",new lt(p,2));function _(){let x=new A,T=new A,S=0,M=(e-t)/n;for(let b=0;b<=s;b++){let w=[],P=b/s,I=P*(e-t)+t;for(let N=0;N<=i;N++){let E=N/i,O=E*l+a,L=Math.sin(O),k=Math.cos(O);T.x=I*L,T.y=-P*n+m,T.z=I*k,f.push(T.x,T.y,T.z),x.set(L,M,k).normalize(),h.push(x.x,x.y,x.z),p.push(E,1-P),w.push(d++)}g.push(w)}for(let b=0;b<i;b++)for(let w=0;w<s;w++){let P=g[w][b],I=g[w+1][b],N=g[w+1][b+1],E=g[w][b+1];(t>0||w!==0)&&(u.push(P,I,E),S+=3),(e>0||w!==s-1)&&(u.push(I,N,E),S+=3)}c.addGroup(v,S,0),v+=S}function y(x){let T=d,S=new X,M=new A,b=0,w=x===!0?t:e,P=x===!0?1:-1;for(let N=1;N<=i;N++)f.push(0,m*P,0),h.push(0,P,0),p.push(.5,.5),d++;let I=d;for(let N=0;N<=i;N++){let O=N/i*l+a,L=Math.cos(O),k=Math.sin(O);M.x=w*k,M.y=m*P,M.z=w*L,f.push(M.x,M.y,M.z),h.push(0,P,0),S.x=L*.5+.5,S.y=k*.5*P+.5,p.push(S.x,S.y),d++}for(let N=0;N<i;N++){let E=T+N,O=I+N;x===!0?u.push(O,O+1,E):u.push(O+1,O,E),b+=3}c.addGroup(v,b,x===!0?1:2),v+=b}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new r(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},di=class r extends Wt{constructor(t=1,e=1,n=32,i=1,s=!1,o=0,a=Math.PI*2){super(0,t,e,n,i,s,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:i,openEnded:s,thetaStart:o,thetaLength:a}}static fromJSON(t){return new r(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},pi=class r extends At{constructor(t=[],e=[],n=1,i=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:i};let s=[],o=[];a(i),c(n),u(),this.setAttribute("position",new lt(s,3)),this.setAttribute("normal",new lt(s.slice(),3)),this.setAttribute("uv",new lt(o,2)),i===0?this.computeVertexNormals():this.normalizeNormals();function a(_){let y=new A,x=new A,T=new A;for(let S=0;S<e.length;S+=3)p(e[S+0],y),p(e[S+1],x),p(e[S+2],T),l(y,x,T,_)}function l(_,y,x,T){let S=T+1,M=[];for(let b=0;b<=S;b++){M[b]=[];let w=_.clone().lerp(x,b/S),P=y.clone().lerp(x,b/S),I=S-b;for(let N=0;N<=I;N++)N===0&&b===S?M[b][N]=w:M[b][N]=w.clone().lerp(P,N/I)}for(let b=0;b<S;b++)for(let w=0;w<2*(S-b)-1;w++){let P=Math.floor(w/2);w%2===0?(h(M[b][P+1]),h(M[b+1][P]),h(M[b][P])):(h(M[b][P+1]),h(M[b+1][P+1]),h(M[b+1][P]))}}function c(_){let y=new A;for(let x=0;x<s.length;x+=3)y.x=s[x+0],y.y=s[x+1],y.z=s[x+2],y.normalize().multiplyScalar(_),s[x+0]=y.x,s[x+1]=y.y,s[x+2]=y.z}function u(){let _=new A;for(let y=0;y<s.length;y+=3){_.x=s[y+0],_.y=s[y+1],_.z=s[y+2];let x=m(_)/2/Math.PI+.5,T=v(_)/Math.PI+.5;o.push(x,1-T)}d(),f()}function f(){for(let _=0;_<o.length;_+=6){let y=o[_+0],x=o[_+2],T=o[_+4],S=Math.max(y,x,T),M=Math.min(y,x,T);S>.9&&M<.1&&(y<.2&&(o[_+0]+=1),x<.2&&(o[_+2]+=1),T<.2&&(o[_+4]+=1))}}function h(_){s.push(_.x,_.y,_.z)}function p(_,y){let x=_*3;y.x=t[x+0],y.y=t[x+1],y.z=t[x+2]}function d(){let _=new A,y=new A,x=new A,T=new A,S=new X,M=new X,b=new X;for(let w=0,P=0;w<s.length;w+=9,P+=6){_.set(s[w+0],s[w+1],s[w+2]),y.set(s[w+3],s[w+4],s[w+5]),x.set(s[w+6],s[w+7],s[w+8]),S.set(o[P+0],o[P+1]),M.set(o[P+2],o[P+3]),b.set(o[P+4],o[P+5]),T.copy(_).add(y).add(x).divideScalar(3);let I=m(T);g(S,P+0,_,I),g(M,P+2,y,I),g(b,P+4,x,I)}}function g(_,y,x,T){T<0&&_.x===1&&(o[y]=_.x-1),x.x===0&&x.z===0&&(o[y]=T/2/Math.PI+.5)}function m(_){return Math.atan2(_.z,-_.x)}function v(_){return Math.atan2(-_.y,Math.sqrt(_.x*_.x+_.z*_.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new r(t.vertices,t.indices,t.radius,t.detail)}},mi=class r extends pi{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,i=1/n,s=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-i,-n,0,-i,n,0,i,-n,0,i,n,-i,-n,0,-i,n,0,i,-n,0,i,n,0,-n,0,-i,n,0,-i,-n,0,i,n,0,i],o=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(s,o,t,e),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new r(t.radius,t.detail)}};var fe=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Nt("Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,i=this.getPoint(0),s=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),s+=n.distanceTo(i),e.push(s),i=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),i=0,s=n.length,o;e?o=e:o=t*n[s-1];let a=0,l=s-1,c;for(;a<=l;)if(i=Math.floor(a+(l-a)/2),c=n[i]-o,c<0)a=i+1;else if(c>0)l=i-1;else{l=i;break}if(i=l,n[i]===o)return i/(s-1);let u=n[i],h=n[i+1]-u,p=(o-u)/h;return(i+p)/(s-1)}getTangent(t,e){let i=t-1e-4,s=t+1e-4;i<0&&(i=0),s>1&&(s=1);let o=this.getPoint(i),a=this.getPoint(s),l=e||(o.isVector2?new X:new A);return l.copy(a).sub(o).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new A,i=[],s=[],o=[],a=new A,l=new bt;for(let p=0;p<=t;p++){let d=p/t;i[p]=this.getTangentAt(d,new A)}s[0]=new A,o[0]=new A;let c=Number.MAX_VALUE,u=Math.abs(i[0].x),f=Math.abs(i[0].y),h=Math.abs(i[0].z);u<=c&&(c=u,n.set(1,0,0)),f<=c&&(c=f,n.set(0,1,0)),h<=c&&n.set(0,0,1),a.crossVectors(i[0],n).normalize(),s[0].crossVectors(i[0],a),o[0].crossVectors(i[0],s[0]);for(let p=1;p<=t;p++){if(s[p]=s[p-1].clone(),o[p]=o[p-1].clone(),a.crossVectors(i[p-1],i[p]),a.length()>Number.EPSILON){a.normalize();let d=Math.acos(mt(i[p-1].dot(i[p]),-1,1));s[p].applyMatrix4(l.makeRotationAxis(a,d))}o[p].crossVectors(i[p],s[p])}if(e===!0){let p=Math.acos(mt(s[0].dot(s[t]),-1,1));p/=t,i[0].dot(a.crossVectors(s[0],s[t]))>0&&(p=-p);for(let d=1;d<=t;d++)s[d].applyMatrix4(l.makeRotationAxis(i[d],p*d)),o[d].crossVectors(i[d],s[d])}return{tangents:i,normals:s,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},Bn=class extends fe{constructor(t=0,e=0,n=1,i=1,s=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=i,this.aStartAngle=s,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(t,e=new X){let n=e,i=Math.PI*2,s=this.aEndAngle-this.aStartAngle,o=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=i;for(;s>i;)s-=i;s<Number.EPSILON&&(o?s=0:s=i),this.aClockwise===!0&&!o&&(s===i?s=-i:s=s-i);let a=this.aStartAngle+t*s,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let u=Math.cos(this.aRotation),f=Math.sin(this.aRotation),h=l-this.aX,p=c-this.aY;l=h*u-p*f+this.aX,c=h*f+p*u+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Es=class extends Bn{constructor(t,e,n,i,s,o){super(t,e,n,n,i,s,o),this.isArcCurve=!0,this.type="ArcCurve"}};function ho(){let r=0,t=0,e=0,n=0;function i(s,o,a,l){r=s,t=a,e=-3*s+3*o-2*a-l,n=2*s-2*o+a+l}return{initCatmullRom:function(s,o,a,l,c){i(o,a,c*(a-s),c*(l-o))},initNonuniformCatmullRom:function(s,o,a,l,c,u,f){let h=(o-s)/c-(a-s)/(c+u)+(a-o)/u,p=(a-o)/u-(l-o)/(u+f)+(l-a)/f;h*=u,p*=u,i(o,a,h,p)},calc:function(s){let o=s*s,a=o*s;return r+t*s+e*o+n*a}}}var oa=new A,aa=new A,Ar=new ho,Er=new ho,Rr=new ho,Rs=class extends fe{constructor(t=[],e=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=i}getPoint(t,e=new A){let n=e,i=this.points,s=i.length,o=(s-(this.closed?0:1))*t,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/s)+1)*s:l===0&&a===s-1&&(a=s-2,l=1);let c,u;this.closed||a>0?c=i[(a-1)%s]:(aa.subVectors(i[0],i[1]).add(i[0]),c=aa);let f=i[a%s],h=i[(a+1)%s];if(this.closed||a+2<s?u=i[(a+2)%s]:(oa.subVectors(i[s-1],i[s-2]).add(i[s-1]),u=oa),this.curveType==="centripetal"||this.curveType==="chordal"){let p=this.curveType==="chordal"?.5:.25,d=Math.pow(c.distanceToSquared(f),p),g=Math.pow(f.distanceToSquared(h),p),m=Math.pow(h.distanceToSquared(u),p);g<1e-4&&(g=1),d<1e-4&&(d=g),m<1e-4&&(m=g),Ar.initNonuniformCatmullRom(c.x,f.x,h.x,u.x,d,g,m),Er.initNonuniformCatmullRom(c.y,f.y,h.y,u.y,d,g,m),Rr.initNonuniformCatmullRom(c.z,f.z,h.z,u.z,d,g,m)}else this.curveType==="catmullrom"&&(Ar.initCatmullRom(c.x,f.x,h.x,u.x,this.tension),Er.initCatmullRom(c.y,f.y,h.y,u.y,this.tension),Rr.initCatmullRom(c.z,f.z,h.z,u.z,this.tension));return n.set(Ar.calc(l),Er.calc(l),Rr.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(i.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let i=this.points[e];t.points.push(i.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(new A().fromArray(i))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function la(r,t,e,n,i){let s=(n-t)*.5,o=(i-e)*.5,a=r*r,l=r*a;return(2*e-2*n+s+o)*l+(-3*e+3*n-2*s-o)*a+s*r+e}function hc(r,t){let e=1-r;return e*e*t}function fc(r,t){return 2*(1-r)*r*t}function dc(r,t){return r*r*t}function ai(r,t,e,n){return hc(r,t)+fc(r,e)+dc(r,n)}function pc(r,t){let e=1-r;return e*e*e*t}function mc(r,t){let e=1-r;return 3*e*e*r*t}function gc(r,t){return 3*(1-r)*r*r*t}function xc(r,t){return r*r*r*t}function li(r,t,e,n,i){return pc(r,t)+mc(r,e)+gc(r,n)+xc(r,i)}var gi=class extends fe{constructor(t=new X,e=new X,n=new X,i=new X){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new X){let n=e,i=this.v0,s=this.v1,o=this.v2,a=this.v3;return n.set(li(t,i.x,s.x,o.x,a.x),li(t,i.y,s.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Cs=class extends fe{constructor(t=new A,e=new A,n=new A,i=new A){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new A){let n=e,i=this.v0,s=this.v1,o=this.v2,a=this.v3;return n.set(li(t,i.x,s.x,o.x,a.x),li(t,i.y,s.y,o.y,a.y),li(t,i.z,s.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},xi=class extends fe{constructor(t=new X,e=new X){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new X){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new X){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Is=class extends fe{constructor(t=new A,e=new A){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new A){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new A){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},_i=class extends fe{constructor(t=new X,e=new X,n=new X){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new X){let n=e,i=this.v0,s=this.v1,o=this.v2;return n.set(ai(t,i.x,s.x,o.x),ai(t,i.y,s.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ps=class extends fe{constructor(t=new A,e=new A,n=new A){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new A){let n=e,i=this.v0,s=this.v1,o=this.v2;return n.set(ai(t,i.x,s.x,o.x),ai(t,i.y,s.y,o.y),ai(t,i.z,s.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},yi=class extends fe{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new X){let n=e,i=this.points,s=(i.length-1)*t,o=Math.floor(s),a=s-o,l=i[o===0?o:o-1],c=i[o],u=i[o>i.length-2?i.length-1:o+1],f=i[o>i.length-3?i.length-1:o+2];return n.set(la(a,l.x,c.x,u.x,f.x),la(a,l.y,c.y,u.y,f.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(i.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let i=this.points[e];t.points.push(i.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(new X().fromArray(i))}return this}},Yr=Object.freeze({__proto__:null,ArcCurve:Es,CatmullRomCurve3:Rs,CubicBezierCurve:gi,CubicBezierCurve3:Cs,EllipseCurve:Bn,LineCurve:xi,LineCurve3:Is,QuadraticBezierCurve:_i,QuadraticBezierCurve3:Ps,SplineCurve:yi}),Ls=class extends fe{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Yr[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),i=this.getCurveLengths(),s=0;for(;s<i.length;){if(i[s]>=n){let o=i[s]-n,a=this.curves[s],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,e)}s++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,i=this.curves.length;n<i;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let i=0,s=this.curves;i<s.length;i++){let o=s[i],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,l=o.getPoints(a);for(let c=0;c<l.length;c++){let u=l[c];n&&n.equals(u)||(e.push(u),n=u)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let i=t.curves[e];this.curves.push(i.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let i=this.curves[e];t.curves.push(i.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let i=t.curves[e];this.curves.push(new Yr[i.type]().fromJSON(i))}return this.cacheLengths=null,this}},vi=class extends Ls{constructor(t){super(),this.type="Path",this.currentPoint=new X,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new xi(this.currentPoint.clone(),new X(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,i){let s=new _i(this.currentPoint.clone(),new X(t,e),new X(n,i));return this.curves.push(s),this.currentPoint.set(n,i),this}bezierCurveTo(t,e,n,i,s,o){let a=new gi(this.currentPoint.clone(),new X(t,e),new X(n,i),new X(s,o));return this.curves.push(a),this.currentPoint.set(s,o),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new yi(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,i,s,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+a,e+l,n,i,s,o),this}absarc(t,e,n,i,s,o){return this.absellipse(t,e,n,n,i,s,o),this}ellipse(t,e,n,i,s,o,a,l){let c=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(t+c,e+u,n,i,s,o,a,l),this}absellipse(t,e,n,i,s,o,a,l){let c=new Bn(t,e,n,i,s,o,a,l);if(this.curves.length>0){let f=c.getPoint(0);f.equals(this.currentPoint)||this.lineTo(f.x,f.y)}this.curves.push(c);let u=c.getPoint(1);return this.currentPoint.copy(u),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},ne=class extends vi{constructor(t){super(t),this.uuid=Gn(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,i=this.holes.length;n<i;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let i=t.holes[e];this.holes.push(i.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let i=this.holes[e];t.holes.push(i.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let i=t.holes[e];this.holes.push(new vi().fromJSON(i))}return this}};function _c(r,t,e=2){let n=t&&t.length,i=n?t[0]*e:r.length,s=Na(r,0,i,e,!0),o=[];if(!s||s.next===s.prev)return o;let a,l,c;if(n&&(s=Sc(r,t,s,e)),r.length>80*e){a=r[0],l=r[1];let u=a,f=l;for(let h=e;h<i;h+=e){let p=r[h],d=r[h+1];p<a&&(a=p),d<l&&(l=d),p>u&&(u=p),d>f&&(f=d)}c=Math.max(u-a,f-l),c=c!==0?32767/c:0}return Mi(s,o,e,a,l,c,0),o}function Na(r,t,e,n,i){let s;if(i===Nc(r,t,e,n)>0)for(let o=t;o<e;o+=n)s=ca(o/n|0,r[o],r[o+1],s);else for(let o=e-n;o>=t;o-=n)s=ca(o/n|0,r[o],r[o+1],s);return s&&zn(s,s.next)&&(Si(s),s=s.next),s}function mn(r,t){if(!r)return r;t||(t=r);let e=r,n;do if(n=!1,!e.steiner&&(zn(e,e.next)||Lt(e.prev,e,e.next)===0)){if(Si(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function Mi(r,t,e,n,i,s,o){if(!r)return;!o&&s&&Rc(r,n,i,s);let a=r;for(;r.prev!==r.next;){let l=r.prev,c=r.next;if(s?vc(r,n,i,s):yc(r)){t.push(l.i,r.i,c.i),Si(r),r=c.next,a=c.next;continue}if(r=c,r===a){o?o===1?(r=Mc(mn(r),t),Mi(r,t,e,n,i,s,2)):o===2&&bc(r,t,e,n,i,s):Mi(mn(r),t,e,n,i,s,1);break}}}function yc(r){let t=r.prev,e=r,n=r.next;if(Lt(t,e,n)>=0)return!1;let i=t.x,s=e.x,o=n.x,a=t.y,l=e.y,c=n.y,u=Math.min(i,s,o),f=Math.min(a,l,c),h=Math.max(i,s,o),p=Math.max(a,l,c),d=n.next;for(;d!==t;){if(d.x>=u&&d.x<=h&&d.y>=f&&d.y<=p&&oi(i,a,s,l,o,c,d.x,d.y)&&Lt(d.prev,d,d.next)>=0)return!1;d=d.next}return!0}function vc(r,t,e,n){let i=r.prev,s=r,o=r.next;if(Lt(i,s,o)>=0)return!1;let a=i.x,l=s.x,c=o.x,u=i.y,f=s.y,h=o.y,p=Math.min(a,l,c),d=Math.min(u,f,h),g=Math.max(a,l,c),m=Math.max(u,f,h),v=$r(p,d,t,e,n),_=$r(g,m,t,e,n),y=r.prevZ,x=r.nextZ;for(;y&&y.z>=v&&x&&x.z<=_;){if(y.x>=p&&y.x<=g&&y.y>=d&&y.y<=m&&y!==i&&y!==o&&oi(a,u,l,f,c,h,y.x,y.y)&&Lt(y.prev,y,y.next)>=0||(y=y.prevZ,x.x>=p&&x.x<=g&&x.y>=d&&x.y<=m&&x!==i&&x!==o&&oi(a,u,l,f,c,h,x.x,x.y)&&Lt(x.prev,x,x.next)>=0))return!1;x=x.nextZ}for(;y&&y.z>=v;){if(y.x>=p&&y.x<=g&&y.y>=d&&y.y<=m&&y!==i&&y!==o&&oi(a,u,l,f,c,h,y.x,y.y)&&Lt(y.prev,y,y.next)>=0)return!1;y=y.prevZ}for(;x&&x.z<=_;){if(x.x>=p&&x.x<=g&&x.y>=d&&x.y<=m&&x!==i&&x!==o&&oi(a,u,l,f,c,h,x.x,x.y)&&Lt(x.prev,x,x.next)>=0)return!1;x=x.nextZ}return!0}function Mc(r,t){let e=r;do{let n=e.prev,i=e.next.next;!zn(n,i)&&Fa(n,e,e.next,i)&&bi(n,i)&&bi(i,n)&&(t.push(n.i,e.i,i.i),Si(e),Si(e.next),e=r=i),e=e.next}while(e!==r);return mn(e)}function bc(r,t,e,n,i,s){let o=r;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&Pc(o,a)){let l=Oa(o,a);o=mn(o,o.next),l=mn(l,l.next),Mi(o,t,e,n,i,s,0),Mi(l,t,e,n,i,s,0);return}a=a.next}o=o.next}while(o!==r)}function Sc(r,t,e,n){let i=[];for(let s=0,o=t.length;s<o;s++){let a=t[s]*n,l=s<o-1?t[s+1]*n:r.length,c=Na(r,a,l,n,!1);c===c.next&&(c.steiner=!0),i.push(Ic(c))}i.sort(Tc);for(let s=0;s<i.length;s++)e=wc(i[s],e);return e}function Tc(r,t){let e=r.x-t.x;if(e===0&&(e=r.y-t.y,e===0)){let n=(r.next.y-r.y)/(r.next.x-r.x),i=(t.next.y-t.y)/(t.next.x-t.x);e=n-i}return e}function wc(r,t){let e=Ac(r,t);if(!e)return t;let n=Oa(e,r);return mn(n,n.next),mn(e,e.next)}function Ac(r,t){let e=t,n=r.x,i=r.y,s=-1/0,o;if(zn(r,e))return e;do{if(zn(r,e.next))return e.next;if(i<=e.y&&i>=e.next.y&&e.next.y!==e.y){let f=e.x+(i-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(f<=n&&f>s&&(s=f,o=e.x<e.next.x?e:e.next,f===n))return o}e=e.next}while(e!==t);if(!o)return null;let a=o,l=o.x,c=o.y,u=1/0;e=o;do{if(n>=e.x&&e.x>=l&&n!==e.x&&Ua(i<c?n:s,i,l,c,i<c?s:n,i,e.x,e.y)){let f=Math.abs(i-e.y)/(n-e.x);bi(e,r)&&(f<u||f===u&&(e.x>o.x||e.x===o.x&&Ec(o,e)))&&(o=e,u=f)}e=e.next}while(e!==a);return o}function Ec(r,t){return Lt(r.prev,r,t.prev)<0&&Lt(t.next,r,r.next)<0}function Rc(r,t,e,n){let i=r;do i.z===0&&(i.z=$r(i.x,i.y,t,e,n)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==r);i.prevZ.nextZ=null,i.prevZ=null,Cc(i)}function Cc(r){let t,e=1;do{let n=r,i;r=null;let s=null;for(t=0;n;){t++;let o=n,a=0;for(let c=0;c<e&&(a++,o=o.nextZ,!!o);c++);let l=e;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||n.z<=o.z)?(i=n,n=n.nextZ,a--):(i=o,o=o.nextZ,l--),s?s.nextZ=i:r=i,i.prevZ=s,s=i;n=o}s.nextZ=null,e*=2}while(t>1);return r}function $r(r,t,e,n,i){return r=(r-e)*i|0,t=(t-n)*i|0,r=(r|r<<8)&16711935,r=(r|r<<4)&252645135,r=(r|r<<2)&858993459,r=(r|r<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,r|t<<1}function Ic(r){let t=r,e=r;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==r);return e}function Ua(r,t,e,n,i,s,o,a){return(i-o)*(t-a)>=(r-o)*(s-a)&&(r-o)*(n-a)>=(e-o)*(t-a)&&(e-o)*(s-a)>=(i-o)*(n-a)}function oi(r,t,e,n,i,s,o,a){return!(r===o&&t===a)&&Ua(r,t,e,n,i,s,o,a)}function Pc(r,t){return r.next.i!==t.i&&r.prev.i!==t.i&&!Lc(r,t)&&(bi(r,t)&&bi(t,r)&&Dc(r,t)&&(Lt(r.prev,r,t.prev)||Lt(r,t.prev,t))||zn(r,t)&&Lt(r.prev,r,r.next)>0&&Lt(t.prev,t,t.next)>0)}function Lt(r,t,e){return(t.y-r.y)*(e.x-t.x)-(t.x-r.x)*(e.y-t.y)}function zn(r,t){return r.x===t.x&&r.y===t.y}function Fa(r,t,e,n){let i=hs(Lt(r,t,e)),s=hs(Lt(r,t,n)),o=hs(Lt(e,n,r)),a=hs(Lt(e,n,t));return!!(i!==s&&o!==a||i===0&&us(r,e,t)||s===0&&us(r,n,t)||o===0&&us(e,r,n)||a===0&&us(e,t,n))}function us(r,t,e){return t.x<=Math.max(r.x,e.x)&&t.x>=Math.min(r.x,e.x)&&t.y<=Math.max(r.y,e.y)&&t.y>=Math.min(r.y,e.y)}function hs(r){return r>0?1:r<0?-1:0}function Lc(r,t){let e=r;do{if(e.i!==r.i&&e.next.i!==r.i&&e.i!==t.i&&e.next.i!==t.i&&Fa(e,e.next,r,t))return!0;e=e.next}while(e!==r);return!1}function bi(r,t){return Lt(r.prev,r,r.next)<0?Lt(r,t,r.next)>=0&&Lt(r,r.prev,t)>=0:Lt(r,t,r.prev)<0||Lt(r,r.next,t)<0}function Dc(r,t){let e=r,n=!1,i=(r.x+t.x)/2,s=(r.y+t.y)/2;do e.y>s!=e.next.y>s&&e.next.y!==e.y&&i<(e.next.x-e.x)*(s-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==r);return n}function Oa(r,t){let e=Zr(r.i,r.x,r.y),n=Zr(t.i,t.x,t.y),i=r.next,s=t.prev;return r.next=t,t.prev=r,e.next=i,i.prev=e,n.next=e,e.prev=n,s.next=n,n.prev=s,n}function ca(r,t,e,n){let i=Zr(r,t,e);return n?(i.next=n.next,i.prev=n,n.next.prev=i,n.next=i):(i.prev=i,i.next=i),i}function Si(r){r.next.prev=r.prev,r.prev.next=r.next,r.prevZ&&(r.prevZ.nextZ=r.nextZ),r.nextZ&&(r.nextZ.prevZ=r.prevZ)}function Zr(r,t,e){return{i:r,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Nc(r,t,e,n){let i=0;for(let s=t,o=e-n;s<e;s+=n)i+=(r[o]-r[s])*(r[s+1]+r[o+1]),o=s;return i}var Jr=class{static triangulate(t,e,n=2){return _c(t,e,n)}},Ee=class r{static area(t){let e=t.length,n=0;for(let i=e-1,s=0;s<e;i=s++)n+=t[i].x*t[s].y-t[s].x*t[i].y;return n*.5}static isClockWise(t){return r.area(t)<0}static triangulateShape(t,e){let n=[],i=[],s=[];ua(t),ha(n,t);let o=t.length;e.forEach(ua);for(let l=0;l<e.length;l++)i.push(o),o+=e[l].length,ha(n,e[l]);let a=Jr.triangulate(n,i);for(let l=0;l<a.length;l+=3)s.push(a.slice(l,l+3));return s}};function ua(r){let t=r.length;t>2&&r[t-1].equals(r[0])&&r.pop()}function ha(r,t){for(let e=0;e<t.length;e++)r.push(t[e].x),r.push(t[e].y)}var Ve=class r extends At{constructor(t=new ne([new X(.5,.5),new X(-.5,.5),new X(-.5,-.5),new X(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,i=[],s=[];for(let a=0,l=t.length;a<l;a++){let c=t[a];o(c)}this.setAttribute("position",new lt(i,3)),this.setAttribute("uv",new lt(s,2)),this.computeVertexNormals();function o(a){let l=[],c=e.curveSegments!==void 0?e.curveSegments:12,u=e.steps!==void 0?e.steps:1,f=e.depth!==void 0?e.depth:1,h=e.bevelEnabled!==void 0?e.bevelEnabled:!0,p=e.bevelThickness!==void 0?e.bevelThickness:.2,d=e.bevelSize!==void 0?e.bevelSize:p-.1,g=e.bevelOffset!==void 0?e.bevelOffset:0,m=e.bevelSegments!==void 0?e.bevelSegments:3,v=e.extrudePath,_=e.UVGenerator!==void 0?e.UVGenerator:Uc,y,x=!1,T,S,M,b;if(v){y=v.getSpacedPoints(u),x=!0,h=!1;let F=v.isCatmullRomCurve3?v.closed:!1;T=v.computeFrenetFrames(u,F),S=new A,M=new A,b=new A}h||(m=0,p=0,d=0,g=0);let w=a.extractPoints(c),P=w.shape,I=w.holes;if(!Ee.isClockWise(P)){P=P.reverse();for(let F=0,G=I.length;F<G;F++){let H=I[F];Ee.isClockWise(H)&&(I[F]=H.reverse())}}function E(F){let H=10000000000000001e-36,q=F[0];for(let z=1;z<=F.length;z++){let ct=z%F.length,at=F[ct],xt=at.x-q.x,R=at.y-q.y,U=xt*xt+R*R,Z=Math.max(Math.abs(at.x),Math.abs(at.y),Math.abs(q.x),Math.abs(q.y)),J=H*Z*Z;if(U<=J){F.splice(ct,1),z--;continue}q=at}}E(P),I.forEach(E);let O=I.length,L=P;for(let F=0;F<O;F++){let G=I[F];P=P.concat(G)}function k(F,G,H){return G||Et("ExtrudeGeometry: vec does not exist"),F.clone().addScaledVector(G,H)}let K=P.length;function ot(F,G,H){let q,z,ct,at=F.x-G.x,xt=F.y-G.y,R=H.x-F.x,U=H.y-F.y,Z=at*at+xt*xt,J=at*U-xt*R;if(Math.abs(J)>Number.EPSILON){let tt=Math.sqrt(Z),j=Math.sqrt(R*R+U*U),ut=G.x-xt/tt,dt=G.y+at/tt,vt=H.x-U/j,se=H.y+R/j,$n=((vt-ut)*U-(se-dt)*R)/(at*U-xt*R);q=ut+at*$n-F.x,z=dt+xt*$n-F.y;let _t=q*q+z*z;if(_t<=2)return new X(q,z);ct=Math.sqrt(_t/2)}else{let tt=!1;at>Number.EPSILON?R>Number.EPSILON&&(tt=!0):at<-Number.EPSILON?R<-Number.EPSILON&&(tt=!0):Math.sign(xt)===Math.sign(U)&&(tt=!0),tt?(q=-xt,z=at,ct=Math.sqrt(Z)):(q=at,z=xt,ct=Math.sqrt(Z/2))}return new X(q/ct,z/ct)}let nt=[];for(let F=0,G=L.length,H=G-1,q=F+1;F<G;F++,H++,q++)H===G&&(H=0),q===G&&(q=0),nt[F]=ot(L[F],L[H],L[q]);let V=[],Y,st=nt.concat();for(let F=0,G=O;F<G;F++){let H=I[F];Y=[];for(let q=0,z=H.length,ct=z-1,at=q+1;q<z;q++,ct++,at++)ct===z&&(ct=0),at===z&&(at=0),Y[q]=ot(H[q],H[ct],H[at]);V.push(Y),st=st.concat(Y)}let B;if(m===0)B=Ee.triangulateShape(L,I);else{let F=[],G=[];for(let H=0;H<m;H++){let q=H/m,z=p*Math.cos(q*Math.PI/2),ct=d*Math.sin(q*Math.PI/2)+g;for(let at=0,xt=L.length;at<xt;at++){let R=k(L[at],nt[at],ct);Ot(R.x,R.y,-z),q===0&&F.push(R)}for(let at=0,xt=O;at<xt;at++){let R=I[at];Y=V[at];let U=[];for(let Z=0,J=R.length;Z<J;Z++){let tt=k(R[Z],Y[Z],ct);Ot(tt.x,tt.y,-z),q===0&&U.push(tt)}q===0&&G.push(U)}}B=Ee.triangulateShape(F,G)}let Tt=B.length,It=d+g;for(let F=0;F<K;F++){let G=h?k(P[F],st[F],It):P[F];x?(M.copy(T.normals[0]).multiplyScalar(G.x),S.copy(T.binormals[0]).multiplyScalar(G.y),b.copy(y[0]).add(M).add(S),Ot(b.x,b.y,b.z)):Ot(G.x,G.y,0)}for(let F=1;F<=u;F++)for(let G=0;G<K;G++){let H=h?k(P[G],st[G],It):P[G];x?(M.copy(T.normals[F]).multiplyScalar(H.x),S.copy(T.binormals[F]).multiplyScalar(H.y),b.copy(y[F]).add(M).add(S),Ot(b.x,b.y,b.z)):Ot(H.x,H.y,f/u*F)}for(let F=m-1;F>=0;F--){let G=F/m,H=p*Math.cos(G*Math.PI/2),q=d*Math.sin(G*Math.PI/2)+g;for(let z=0,ct=L.length;z<ct;z++){let at=k(L[z],nt[z],q);Ot(at.x,at.y,f+H)}for(let z=0,ct=I.length;z<ct;z++){let at=I[z];Y=V[z];for(let xt=0,R=at.length;xt<R;xt++){let U=k(at[xt],Y[xt],q);x?Ot(U.x,U.y+y[u-1].y,y[u-1].x+H):Ot(U.x,U.y,f+H)}}}$t(),Ae();function $t(){let F=i.length/3;if(h){let G=0,H=K*G;for(let q=0;q<Tt;q++){let z=B[q];Bt(z[2]+H,z[1]+H,z[0]+H)}G=u+m*2,H=K*G;for(let q=0;q<Tt;q++){let z=B[q];Bt(z[0]+H,z[1]+H,z[2]+H)}}else{for(let G=0;G<Tt;G++){let H=B[G];Bt(H[2],H[1],H[0])}for(let G=0;G<Tt;G++){let H=B[G];Bt(H[0]+K*u,H[1]+K*u,H[2]+K*u)}}n.addGroup(F,i.length/3-F,0)}function Ae(){let F=i.length/3,G=0;le(L,G),G+=L.length;for(let H=0,q=I.length;H<q;H++){let z=I[H];le(z,G),G+=z.length}n.addGroup(F,i.length/3-F,1)}function le(F,G){let H=F.length;for(;--H>=0;){let q=H,z=H-1;z<0&&(z=F.length-1);for(let ct=0,at=u+m*2;ct<at;ct++){let xt=K*ct,R=K*(ct+1),U=G+q+xt,Z=G+z+xt,J=G+z+R,tt=G+q+R;ee(U,Z,J,tt)}}}function Ot(F,G,H){l.push(F),l.push(G),l.push(H)}function Bt(F,G,H){Pt(F),Pt(G),Pt(H);let q=i.length/3,z=_.generateTopUV(n,i,q-3,q-2,q-1);yt(z[0]),yt(z[1]),yt(z[2])}function ee(F,G,H,q){Pt(F),Pt(G),Pt(q),Pt(G),Pt(H),Pt(q);let z=i.length/3,ct=_.generateSideWallUV(n,i,z-6,z-3,z-2,z-1);yt(ct[0]),yt(ct[1]),yt(ct[3]),yt(ct[1]),yt(ct[2]),yt(ct[3])}function Pt(F){i.push(l[F*3+0]),i.push(l[F*3+1]),i.push(l[F*3+2])}function yt(F){s.push(F.x),s.push(F.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return Fc(e,n,t)}static fromJSON(t,e){let n=[];for(let s=0,o=t.shapes.length;s<o;s++){let a=e[t.shapes[s]];n.push(a)}let i=t.options.extrudePath;return i!==void 0&&(t.options.extrudePath=new Yr[i.type]().fromJSON(i)),new r(n,t.options)}},Uc={generateTopUV:function(r,t,e,n,i){let s=t[e*3],o=t[e*3+1],a=t[n*3],l=t[n*3+1],c=t[i*3],u=t[i*3+1];return[new X(s,o),new X(a,l),new X(c,u)]},generateSideWallUV:function(r,t,e,n,i,s){let o=t[e*3],a=t[e*3+1],l=t[e*3+2],c=t[n*3],u=t[n*3+1],f=t[n*3+2],h=t[i*3],p=t[i*3+1],d=t[i*3+2],g=t[s*3],m=t[s*3+1],v=t[s*3+2];return Math.abs(a-u)<Math.abs(o-c)?[new X(o,1-l),new X(c,1-f),new X(h,1-d),new X(g,1-v)]:[new X(a,1-l),new X(u,1-f),new X(p,1-d),new X(m,1-v)]}};function Fc(r,t,e){if(e.shapes=[],Array.isArray(r))for(let n=0,i=r.length;n<i;n++){let s=r[n];e.shapes.push(s.uuid)}else e.shapes.push(r.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var Ti=class r extends pi{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,i=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],s=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(i,s,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new r(t.radius,t.detail)}};var jt=class r extends At{constructor(t=1,e=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:i};let s=t/2,o=e/2,a=Math.floor(n),l=Math.floor(i),c=a+1,u=l+1,f=t/a,h=e/l,p=[],d=[],g=[],m=[];for(let v=0;v<u;v++){let _=v*h-o;for(let y=0;y<c;y++){let x=y*f-s;d.push(x,-_,0),g.push(0,0,1),m.push(y/a),m.push(1-v/l)}}for(let v=0;v<l;v++)for(let _=0;_<a;_++){let y=_+c*v,x=_+c*(v+1),T=_+1+c*(v+1),S=_+1+c*v;p.push(y,x,S),p.push(x,T,S)}this.setIndex(p),this.setAttribute("position",new lt(d,3)),this.setAttribute("normal",new lt(g,3)),this.setAttribute("uv",new lt(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new r(t.width,t.height,t.widthSegments,t.heightSegments)}};var we=class r extends At{constructor(t=new ne([new X(0,.5),new X(-.5,-.5),new X(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};let n=[],i=[],s=[],o=[],a=0,l=0;if(Array.isArray(t)===!1)c(t);else for(let u=0;u<t.length;u++)c(t[u]),this.addGroup(a,l,u),a+=l,l=0;this.setIndex(n),this.setAttribute("position",new lt(i,3)),this.setAttribute("normal",new lt(s,3)),this.setAttribute("uv",new lt(o,2));function c(u){let f=i.length/3,h=u.extractPoints(e),p=h.shape,d=h.holes;Ee.isClockWise(p)===!1&&(p=p.reverse());for(let m=0,v=d.length;m<v;m++){let _=d[m];Ee.isClockWise(_)===!0&&(d[m]=_.reverse())}let g=Ee.triangulateShape(p,d);for(let m=0,v=d.length;m<v;m++){let _=d[m];p=p.concat(_)}for(let m=0,v=p.length;m<v;m++){let _=p[m];i.push(_.x,_.y,0),s.push(0,0,1),o.push(_.x,_.y)}for(let m=0,v=g.length;m<v;m++){let _=g[m],y=_[0]+f,x=_[1]+f,T=_[2]+f;n.push(y,x,T),l+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes;return Oc(e,t)}static fromJSON(t,e){let n=[];for(let i=0,s=t.shapes.length;i<s;i++){let o=e[t.shapes[i]];n.push(o)}return new r(n,t.curveSegments)}};function Oc(r,t){if(t.shapes=[],Array.isArray(r))for(let e=0,n=r.length;e<n;e++){let i=r[e];t.shapes.push(i.uuid)}else t.shapes.push(r.uuid);return t}var wi=class r extends At{constructor(t=1,e=32,n=16,i=0,s=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:i,phiLength:s,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,u=[],f=new A,h=new A,p=[],d=[],g=[],m=[];for(let v=0;v<=n;v++){let _=[],y=v/n,x=o+y*a,T=t*Math.cos(x),S=Math.sqrt(t*t-T*T),M=0;v===0&&o===0?M=.5/e:v===n&&l===Math.PI&&(M=-.5/e);for(let b=0;b<=e;b++){let w=b/e,P=i+w*s;f.x=-S*Math.cos(P),f.y=T,f.z=S*Math.sin(P),d.push(f.x,f.y,f.z),h.copy(f).normalize(),g.push(h.x,h.y,h.z),m.push(w+M,1-y),_.push(c++)}u.push(_)}for(let v=0;v<n;v++)for(let _=0;_<e;_++){let y=u[v][_+1],x=u[v][_],T=u[v+1][_],S=u[v+1][_+1];(v!==0||o>0)&&p.push(y,x,S),(v!==n-1||l<Math.PI)&&p.push(x,T,S)}this.setIndex(p),this.setAttribute("position",new lt(d,3)),this.setAttribute("normal",new lt(g,3)),this.setAttribute("uv",new lt(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new r(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var Ai=class r extends At{constructor(t=1,e=.4,n=12,i=48,s=Math.PI*2,o=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:i,arc:s,thetaStart:o,thetaLength:a},n=Math.floor(n),i=Math.floor(i);let l=[],c=[],u=[],f=[],h=new A,p=new A,d=new A;for(let g=0;g<=n;g++){let m=o+g/n*a;for(let v=0;v<=i;v++){let _=v/i*s;p.x=(t+e*Math.cos(m))*Math.cos(_),p.y=(t+e*Math.cos(m))*Math.sin(_),p.z=e*Math.sin(m),c.push(p.x,p.y,p.z),h.x=t*Math.cos(_),h.y=t*Math.sin(_),d.subVectors(p,h).normalize(),u.push(d.x,d.y,d.z),f.push(v/i),f.push(g/n)}}for(let g=1;g<=n;g++)for(let m=1;m<=i;m++){let v=(i+1)*g+m-1,_=(i+1)*(g-1)+m-1,y=(i+1)*(g-1)+m,x=(i+1)*g+m;l.push(v,_,x),l.push(_,y,x)}this.setIndex(l),this.setAttribute("position",new lt(c,3)),this.setAttribute("normal",new lt(u,3)),this.setAttribute("uv",new lt(f,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new r(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};function Ba(r){let t={};for(let e in r){t[e]={};for(let n in r[e]){let i=r[e][n];if(fa(i))i.isRenderTargetTexture?(Nt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=i.clone();else if(Array.isArray(i))if(fa(i[0])){let s=[];for(let o=0,a=i.length;o<a;o++)s[o]=i[o].clone();t[e][n]=s}else t[e][n]=i.slice();else t[e][n]=i}}return t}function ie(r){let t={};for(let e=0;e<r.length;e++){let n=Ba(r[e]);for(let i in n)t[i]=n[i]}return t}function fa(r){return r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)}var Gt=class extends ui{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new pt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new pt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ca,this.normalScale=new X(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ze,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};function Un(r,t){return!r||r.constructor===t?r:typeof t.BYTES_PER_ELEMENT=="number"?new t(r):Array.prototype.slice.call(r)}function fs(r){return r!==void 0&&r.inTangents!==void 0&&r.outTangents!==void 0}var je=class{constructor(t,e,n,i){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,i=e[n],s=e[n-1];n:{t:{let o;e:{i:if(!(t<i)){for(let a=n+2;;){if(i===void 0){if(t<s)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(s=i,i=e[++n],t<i)break t}o=e.length;break e}if(!(t>=s)){let a=e[1];t<a&&(n=2,s=a);for(let l=n-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(i=s,s=e[--n-1],t>=s)break t}o=n,n=0;break e}break n}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(i=e[n],s=e[n-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,s,i)}return this.interpolate_(n,s,t,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,i=this.valueSize,s=t*i;for(let o=0;o!==i;++o)e[o]=n[s+o];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Ds=class extends je{constructor(t,e,n,i){super(t,e,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:kr,endingEnd:kr}}intervalChanged_(t,e,n){let i=this.parameterPositions,s=t-2,o=t+1,a=i[s],l=i[o];if(a===void 0)switch(this.getSettings_().endingStart){case Gr:s=t,a=2*e-n;break;case Vr:s=i.length-2,a=e+i[s]-i[s+1];break;default:s=t,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Gr:o=t,l=2*n-e;break;case Vr:o=1,l=n+i[1]-i[0];break;default:o=t-1,l=e}let c=(n-e)*.5,u=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(l-n),this._offsetPrev=s*u,this._offsetNext=o*u}interpolate_(t,e,n,i){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,u=this._offsetPrev,f=this._offsetNext,h=this._weightPrev,p=this._weightNext,d=(n-e)/(i-e),g=d*d,m=g*d,v=-h*m+2*h*g-h*d,_=(1+h)*m+(-1.5-2*h)*g+(-.5+h)*d+1,y=(-1-p)*m+(1.5+p)*g+.5*d,x=p*m-p*g;for(let T=0;T!==a;++T)s[T]=v*o[u+T]+_*o[c+T]+y*o[l+T]+x*o[f+T];return s}},Ns=class extends je{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,u=(n-e)/(i-e),f=1-u;for(let h=0;h!==a;++h)s[h]=o[c+h]*f+o[l+h]*u;return s}},Us=class extends je{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t){return this.copySampleValue_(t-1)}},Fs=class extends je{interpolate_(t,e,n,i){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,u=this.inTangents,f=this.outTangents;if(!u||!f){let d=(n-e)/(i-e),g=1-d;for(let m=0;m!==a;++m)s[m]=o[c+m]*g+o[l+m]*d;return s}let h=a*2,p=t-1;for(let d=0;d!==a;++d){let g=o[c+d],m=o[l+d],v=p*h+d*2,_=f[v],y=f[v+1],x=t*h+d*2,T=u[x],S=u[x+1],M=zc(n,e,_,T,i);s[d]=za(M,g,y,S,m)}return s}};function za(r,t,e,n,i){let s=1-r;return s*s*s*t+3*s*s*r*e+3*s*r*r*n+r*r*r*i}function Bc(r,t,e,n,i){let s=1-r;return 3*s*s*(e-t)+6*s*r*(n-e)+3*r*r*(i-n)}function zc(r,t,e,n,i){let s=(r-t)/(i-t);for(let o=0;o<8;o++){let a=za(s,t,e,n,i)-r;if(Math.abs(a)<1e-10)break;let l=Bc(s,t,e,n,i);if(Math.abs(l)<1e-10)break;s=Math.max(0,Math.min(1,s-a/l))}return s}var de=class{constructor(t,e,n,i){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Un(e,this.TimeBufferType),this.values=Un(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Un(t.times,Array),values:Un(t.values,Array)};let i=t.getInterpolation();i!==t.DefaultInterpolation&&(n.interpolation=i),fs(t.settings)&&(n.settings={inTangents:Un(t.settings.inTangents,Array),outTangents:Un(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Us(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Ns(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Ds(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new Fs(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case ci:e=this.InterpolantFactoryMethodDiscrete;break;case _s:e=this.InterpolantFactoryMethodLinear;break;case ds:e=this.InterpolantFactoryMethodSmooth;break;case zr:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Nt("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ci;case this.InterpolantFactoryMethodLinear:return _s;case this.InterpolantFactoryMethodSmooth:return ds;case this.InterpolantFactoryMethodBezier:return zr}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]+=t;fs(this.settings)&&(da(this.settings.inTangents,t),da(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]*=t;fs(this.settings)&&(pa(this.settings.inTangents,t),pa(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,i=n.length,s=0,o=i-1;for(;s!==i&&n[s]<t;)++s;for(;o!==-1&&n[o]>e;)--o;if(++o,s!==0||o!==i){s>=o&&(o=Math.max(o,1),s=o-1);let a=this.getValueSize();this.times=n.slice(s,o),this.values=this.values.slice(s*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Et("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,i=this.values,s=n.length;s===0&&(Et("KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==s;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){Et("KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){Et("KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(i!==void 0&&Gl(i))for(let a=0,l=i.length;a!==l;++a){let c=i[a];if(isNaN(c)){Et("KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===ds,s=t.length-1,o=1;for(let a=1;a<s;++a){let l=!1,c=t[a],u=t[a+1];if(c!==u&&(a!==1||c!==t[0]))if(i)l=!0;else{let f=a*n,h=f-n,p=f+n;for(let d=0;d!==n;++d){let g=e[f+d];if(g!==e[h+d]||g!==e[p+d]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let f=a*n,h=o*n;for(let p=0;p!==n;++p)e[h+p]=e[f+p]}++o}}if(s>0){t[o]=t[s];for(let a=s*n,l=o*n,c=0;c!==n;++c)e[l+c]=e[a+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,i=new n(this.name,t,e);return i.createInterpolant=this.createInterpolant,fs(this.settings)&&(i.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),i}};function da(r,t){for(let e=0,n=r.length;e!==n;e+=2)r[e]+=t}function pa(r,t){for(let e=0,n=r.length;e!==n;e+=2)r[e]*=t}de.prototype.ValueTypeName="";de.prototype.TimeBufferType=Float32Array;de.prototype.ValueBufferType=Float32Array;de.prototype.DefaultInterpolation=_s;var tn=class extends de{constructor(t,e,n){super(t,e,n)}};tn.prototype.ValueTypeName="bool";tn.prototype.ValueBufferType=Array;tn.prototype.DefaultInterpolation=ci;tn.prototype.InterpolantFactoryMethodLinear=void 0;tn.prototype.InterpolantFactoryMethodSmooth=void 0;var Os=class extends de{constructor(t,e,n,i){super(t,e,n,i)}};Os.prototype.ValueTypeName="color";var Bs=class extends de{constructor(t,e,n,i){super(t,e,n,i)}};Bs.prototype.ValueTypeName="number";var zs=class extends je{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-e)/(i-e),c=t*a;for(let u=c+a;c!==u;c+=4)he.slerpFlat(s,0,o,c-a,o,c,l);return s}},Ei=class extends de{constructor(t,e,n,i){super(t,e,n,i)}InterpolantFactoryMethodLinear(t){return new zs(this.times,this.values,this.getValueSize(),t)}};Ei.prototype.ValueTypeName="quaternion";Ei.prototype.InterpolantFactoryMethodSmooth=void 0;var en=class extends de{constructor(t,e,n){super(t,e,n)}};en.prototype.ValueTypeName="string";en.prototype.ValueBufferType=Array;en.prototype.DefaultInterpolation=ci;en.prototype.InterpolantFactoryMethodLinear=void 0;en.prototype.InterpolantFactoryMethodSmooth=void 0;var ks=class extends de{constructor(t,e,n,i){super(t,e,n,i)}};ks.prototype.ValueTypeName="vector";var Gs=class{constructor(t,e,n){let i=this,s=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(u){a++,s===!1&&i.onStart!==void 0&&i.onStart(u,o,a),s=!0},this.itemEnd=function(u){o++,i.onProgress!==void 0&&i.onProgress(u,o,a),o===a&&(s=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(u){i.onError!==void 0&&i.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,f){return c.push(u,f),this},this.removeHandler=function(u){let f=c.indexOf(u);return f!==-1&&c.splice(f,2),this},this.getHandler=function(u){for(let f=0,h=c.length;f<h;f+=2){let p=c[f],d=c[f+1];if(p.global&&(p.lastIndex=0),p.test(u))return d}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},ka=new Gs,Vs=class{constructor(t){this.manager=t!==void 0?t:ka,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(i,s){n.load(t,i,e,s)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};Vs.DEFAULT_MATERIAL_NAME="__DEFAULT";var fo="\\[\\]\\.:\\/",kc=new RegExp("["+fo+"]","g"),po="[^"+fo+"]",Gc="[^"+fo.replace("\\.","")+"]",Vc=/((?:WC+[\/:])*)/.source.replace("WC",po),Hc=/(WCOD+)?/.source.replace("WCOD",Gc),Wc=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",po),Xc=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",po),qc=new RegExp("^"+Vc+Hc+Wc+Xc+"$"),Yc=["material","materials","bones","map"],Kr=class{constructor(t,e,n){let i=n||wt.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,i)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,s=n.length;i!==s;++i)n[i].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},wt=class r{constructor(t,e,n){this.path=e,this.parsedPath=n||r.parseTrackName(e),this.node=r.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new r.Composite(t,e,n):new r(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(kc,"")}static parseTrackName(t){let e=qc.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let s=n.nodeName.substring(i+1);Yc.indexOf(s)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=s)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(s){for(let o=0;o<s.length;o++){let a=s[o];if(a.name===e||a.uuid===e)return a;let l=n(a.children);if(l)return l}return null},i=n(t.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)t[e++]=n[i]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,i=e.propertyName,s=e.propertyIndex;if(t||(t=r.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Nt("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){Et("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Et("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Et("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let u=0;u<t.length;u++)if(t[u].name===c){c=u;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Et("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Et("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){Et("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){Et("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let o=t[i];if(o===void 0){let c=e.nodeName;Et("PropertyBinding: Trying to update property for track: "+c+"."+i+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(s!==void 0){if(i==="morphTargetInfluences"){if(!t.geometry){Et("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Et("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[s]!==void 0&&(s=t.morphTargetDictionary[s])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=s}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};wt.Composite=Kr;wt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};wt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};wt.prototype.GetterByBindingType=[wt.prototype._getValue_direct,wt.prototype._getValue_array,wt.prototype._getValue_arrayElement,wt.prototype._getValue_toArray];wt.prototype.SetterByBindingTypeAndVersioning=[[wt.prototype._setValue_direct,wt.prototype._setValue_direct_setNeedsUpdate,wt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[wt.prototype._setValue_array,wt.prototype._setValue_array_setNeedsUpdate,wt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[wt.prototype._setValue_arrayElement,wt.prototype._setValue_arrayElement_setNeedsUpdate,wt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[wt.prototype._setValue_fromArray,wt.prototype._setValue_fromArray_setNeedsUpdate,wt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var bd=new Float32Array(1);var yo=class yo{constructor(t,e,n,i){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,i)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,i){let s=this.elements;return s[0]=t,s[2]=e,s[1]=n,s[3]=i,this}};yo.prototype.isMatrix2=!0;var Qr=yo;typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?Nt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");var tu=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,eu=`#ifdef USE_ALPHAHASH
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
#endif`,nu=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,iu=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,su=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,ru=`#ifdef USE_ALPHATEST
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
#endif`,au=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,lu=`#ifdef USE_BATCHING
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
#endif`,cu=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,uu=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,hu=`vec3 objectNormal = vec3( normal );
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
} // validated`,du=`#ifdef USE_IRIDESCENCE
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
#endif`,pu=`#ifdef USE_BUMPMAP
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
#endif`,mu=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,gu=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,xu=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,_u=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,yu=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,vu=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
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
#endif`,Su=`#define PI 3.141592653589793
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
} // validated`,Tu=`vec3 transformedNormal = objectNormal;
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
#endif`,wu=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Au=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Eu=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Ru=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Cu="gl_FragColor = linearToOutputTexel( gl_FragColor );",Iu=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Pu=`#ifdef USE_ENVMAP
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
#endif`,Lu=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Du=`#ifdef USE_ENVMAP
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
#endif`,Nu=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Uu=`#ifdef USE_ENVMAP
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
#endif`,Fu=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Ou=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Bu=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,zu=`#ifdef USE_FOG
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
}`,Gu=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Vu=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Hu=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Wu=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Xu=`#ifdef USE_ENVMAP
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
#endif`,qu=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Yu=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,$u=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Zu=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Ju=`PhysicalMaterial material;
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
#endif`,Ku=`uniform sampler2D dfgLUT;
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
}`,Qu=`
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
#endif`,ju=`#if defined( RE_IndirectDiffuse )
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
#endif`,th=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,eh=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,nh=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,ih=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,sh=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,rh=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,oh=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,ah=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,lh=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,ch=`#if defined( USE_POINTS_UV )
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
#endif`,uh=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,hh=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,fh=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,dh=`#if defined( USE_MORPHCOLORS )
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
#endif`,ph=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,mh=`#ifdef USE_MORPHTARGETS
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
#endif`,gh=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,xh=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,_h=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,yh=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,vh=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Mh=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,bh=`#ifdef USE_NORMALMAP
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
#endif`,Sh=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Th=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,wh=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Ah=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Eh=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Rh=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Ch=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Ih=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Ph=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Lh=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Dh=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Nh=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Uh=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Fh=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Oh=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Bh=`float getShadowMask() {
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
}`,zh=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,kh=`#ifdef USE_SKINNING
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
#endif`,Gh=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Vh=`#ifdef USE_SKINNING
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
#endif`,Hh=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Wh=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Xh=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,qh=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Yh=`#ifdef USE_TRANSMISSION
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
#endif`,$h=`#ifdef USE_TRANSMISSION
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
#endif`,Zh=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Jh=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Kh=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Qh=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,jh=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,tf=`uniform sampler2D t2D;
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
}`,ef=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,nf=`uniform float backgroundBlurriness;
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
}`,sf=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,rf=`uniform samplerCube tCube;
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
}`,af=`#if DEPTH_PACKING == 3200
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
}`,lf=`#define DISTANCE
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
}`,cf=`#define DISTANCE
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
}`,hf=`uniform sampler2D tEquirect;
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
}`,df=`uniform vec3 diffuse;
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
}`,pf=`#include <common>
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
}`,mf=`uniform vec3 diffuse;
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
}`,gf=`#define LAMBERT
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
}`,_f=`#define MATCAP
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
}`,vf=`#define NORMAL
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
}`,Sf=`#define PHONG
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
}`,Tf=`#define STANDARD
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
}`,wf=`#define STANDARD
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
}`,Af=`#define TOON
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
}`,Ef=`#define TOON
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
}`,Rf=`uniform float size;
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
}`,Cf=`uniform vec3 diffuse;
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
}`,If=`#include <common>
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
}`,Pf=`uniform vec3 color;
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
}`,Lf=`uniform float rotation;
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
}`,Df=`uniform vec3 diffuse;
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
}`,gt={alphahash_fragment:tu,alphahash_pars_fragment:eu,alphamap_fragment:nu,alphamap_pars_fragment:iu,alphatest_fragment:su,alphatest_pars_fragment:ru,aomap_fragment:ou,aomap_pars_fragment:au,batching_pars_vertex:lu,batching_vertex:cu,begin_vertex:uu,beginnormal_vertex:hu,bsdfs:fu,iridescence_fragment:du,bumpmap_pars_fragment:pu,clipping_planes_fragment:mu,clipping_planes_pars_fragment:gu,clipping_planes_pars_vertex:xu,clipping_planes_vertex:_u,color_fragment:yu,color_pars_fragment:vu,color_pars_vertex:Mu,color_vertex:bu,common:Su,defaultnormal_vertex:Tu,displacementmap_pars_vertex:wu,displacementmap_vertex:Au,emissivemap_fragment:Eu,emissivemap_pars_fragment:Ru,colorspace_fragment:Cu,colorspace_pars_fragment:Iu,envmap_fragment:Pu,envmap_common_pars_fragment:Lu,envmap_pars_fragment:Du,envmap_pars_vertex:Nu,envmap_physical_pars_fragment:Xu,envmap_vertex:Uu,fog_vertex:Fu,fog_pars_vertex:Ou,fog_fragment:Bu,fog_pars_fragment:zu,gradientmap_pars_fragment:ku,lightmap_pars_fragment:Gu,lights_lambert_fragment:Vu,lights_lambert_pars_fragment:Hu,lights_pars_begin:Wu,lights_toon_fragment:qu,lights_toon_pars_fragment:Yu,lights_phong_fragment:$u,lights_phong_pars_fragment:Zu,lights_physical_fragment:Ju,lights_physical_pars_fragment:Ku,lights_fragment_begin:Qu,lights_fragment_maps:ju,lights_fragment_end:th,lightprobes_pars_fragment:eh,logdepthbuf_fragment:nh,logdepthbuf_pars_fragment:ih,logdepthbuf_pars_vertex:sh,logdepthbuf_vertex:rh,map_fragment:oh,map_pars_fragment:ah,map_particle_fragment:lh,map_particle_pars_fragment:ch,metalnessmap_fragment:uh,metalnessmap_pars_fragment:hh,morphinstance_vertex:fh,morphcolor_vertex:dh,morphnormal_vertex:ph,morphtarget_pars_vertex:mh,morphtarget_vertex:gh,normal_fragment_begin:xh,normal_fragment_maps:_h,normal_pars_fragment:yh,normal_pars_vertex:vh,normal_vertex:Mh,normalmap_pars_fragment:bh,clearcoat_normal_fragment_begin:Sh,clearcoat_normal_fragment_maps:Th,clearcoat_pars_fragment:wh,iridescence_pars_fragment:Ah,opaque_fragment:Eh,packing:Rh,premultiplied_alpha_fragment:Ch,project_vertex:Ih,dithering_fragment:Ph,dithering_pars_fragment:Lh,roughnessmap_fragment:Dh,roughnessmap_pars_fragment:Nh,shadowmap_pars_fragment:Uh,shadowmap_pars_vertex:Fh,shadowmap_vertex:Oh,shadowmask_pars_fragment:Bh,skinbase_vertex:zh,skinning_pars_vertex:kh,skinning_vertex:Gh,skinnormal_vertex:Vh,specularmap_fragment:Hh,specularmap_pars_fragment:Wh,tonemapping_fragment:Xh,tonemapping_pars_fragment:qh,transmission_fragment:Yh,transmission_pars_fragment:$h,uv_pars_fragment:Zh,uv_pars_vertex:Jh,uv_vertex:Kh,worldpos_vertex:Qh,background_vert:jh,background_frag:tf,backgroundCube_vert:ef,backgroundCube_frag:nf,cube_vert:sf,cube_frag:rf,depth_vert:of,depth_frag:af,distance_vert:lf,distance_frag:cf,equirect_vert:uf,equirect_frag:hf,linedashed_vert:ff,linedashed_frag:df,meshbasic_vert:pf,meshbasic_frag:mf,meshlambert_vert:gf,meshlambert_frag:xf,meshmatcap_vert:_f,meshmatcap_frag:yf,meshnormal_vert:vf,meshnormal_frag:Mf,meshphong_vert:bf,meshphong_frag:Sf,meshphysical_vert:Tf,meshphysical_frag:wf,meshtoon_vert:Af,meshtoon_frag:Ef,points_vert:Rf,points_frag:Cf,shadow_vert:If,shadow_frag:Pf,sprite_vert:Lf,sprite_frag:Df},$={common:{diffuse:{value:new pt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ft},alphaMap:{value:null},alphaMapTransform:{value:new ft},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ft}},envmap:{envMap:{value:null},envMapRotation:{value:new ft},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ft}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ft}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ft},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ft},normalScale:{value:new X(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ft},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ft}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ft}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ft}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new pt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new pt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ft},alphaTest:{value:0},uvTransform:{value:new ft}},sprite:{diffuse:{value:new pt(16777215)},opacity:{value:1},center:{value:new X(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ft},alphaMap:{value:null},alphaMapTransform:{value:new ft},alphaTest:{value:0}}},Ga={basic:{uniforms:ie([$.common,$.specularmap,$.envmap,$.aomap,$.lightmap,$.fog]),vertexShader:gt.meshbasic_vert,fragmentShader:gt.meshbasic_frag},lambert:{uniforms:ie([$.common,$.specularmap,$.envmap,$.aomap,$.lightmap,$.emissivemap,$.bumpmap,$.normalmap,$.displacementmap,$.fog,$.lights,{emissive:{value:new pt(0)},envMapIntensity:{value:1}}]),vertexShader:gt.meshlambert_vert,fragmentShader:gt.meshlambert_frag},phong:{uniforms:ie([$.common,$.specularmap,$.envmap,$.aomap,$.lightmap,$.emissivemap,$.bumpmap,$.normalmap,$.displacementmap,$.fog,$.lights,{emissive:{value:new pt(0)},specular:{value:new pt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:gt.meshphong_vert,fragmentShader:gt.meshphong_frag},standard:{uniforms:ie([$.common,$.envmap,$.aomap,$.lightmap,$.emissivemap,$.bumpmap,$.normalmap,$.displacementmap,$.roughnessmap,$.metalnessmap,$.fog,$.lights,{emissive:{value:new pt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:gt.meshphysical_vert,fragmentShader:gt.meshphysical_frag},toon:{uniforms:ie([$.common,$.aomap,$.lightmap,$.emissivemap,$.bumpmap,$.normalmap,$.displacementmap,$.gradientmap,$.fog,$.lights,{emissive:{value:new pt(0)}}]),vertexShader:gt.meshtoon_vert,fragmentShader:gt.meshtoon_frag},matcap:{uniforms:ie([$.common,$.bumpmap,$.normalmap,$.displacementmap,$.fog,{matcap:{value:null}}]),vertexShader:gt.meshmatcap_vert,fragmentShader:gt.meshmatcap_frag},points:{uniforms:ie([$.points,$.fog]),vertexShader:gt.points_vert,fragmentShader:gt.points_frag},dashed:{uniforms:ie([$.common,$.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:gt.linedashed_vert,fragmentShader:gt.linedashed_frag},depth:{uniforms:ie([$.common,$.displacementmap]),vertexShader:gt.depth_vert,fragmentShader:gt.depth_frag},normal:{uniforms:ie([$.common,$.bumpmap,$.normalmap,$.displacementmap,{opacity:{value:1}}]),vertexShader:gt.meshnormal_vert,fragmentShader:gt.meshnormal_frag},sprite:{uniforms:ie([$.sprite,$.fog]),vertexShader:gt.sprite_vert,fragmentShader:gt.sprite_frag},background:{uniforms:{uvTransform:{value:new ft},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:gt.background_vert,fragmentShader:gt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ft}},vertexShader:gt.backgroundCube_vert,fragmentShader:gt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:gt.cube_vert,fragmentShader:gt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:gt.equirect_vert,fragmentShader:gt.equirect_frag},distance:{uniforms:ie([$.common,$.displacementmap,{referencePosition:{value:new A},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:gt.distance_vert,fragmentShader:gt.distance_frag},shadow:{uniforms:ie([$.lights,$.fog,{color:{value:new pt(0)},opacity:{value:1}}]),vertexShader:gt.shadow_vert,fragmentShader:gt.shadow_frag}};Ga.physical={uniforms:ie([Ga.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ft},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ft},clearcoatNormalScale:{value:new X(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ft},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new ft},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ft},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ft},sheen:{value:0},sheenColor:{value:new pt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ft},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ft},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ft},transmissionSamplerSize:{value:new X},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ft},attenuationDistance:{value:0},attenuationColor:{value:new pt(0)},specularColor:{value:new pt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ft},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ft},anisotropyVector:{value:new X},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ft}}]),vertexShader:gt.meshphysical_vert,fragmentShader:gt.meshphysical_frag};var Nf=new ft;Nf.set(-1,0,0,0,1,0,0,0,1);var qx={[eo]:"LINEAR_TONE_MAPPING",[no]:"REINHARD_TONE_MAPPING",[io]:"CINEON_TONE_MAPPING",[so]:"ACES_FILMIC_TONE_MAPPING",[oo]:"AGX_TONE_MAPPING",[ao]:"NEUTRAL_TONE_MAPPING",[ro]:"CUSTOM_TONE_MAPPING"};var Yx=new Float32Array(16),$x=new Float32Array(9),Zx=new Float32Array(4);var Jx={[eo]:"Linear",[no]:"Reinhard",[io]:"Cineon",[so]:"ACESFilmic",[oo]:"AgX",[ao]:"Neutral",[ro]:"Custom"};var Kx={[ma]:"SHADOWMAP_TYPE_PCF",[ga]:"SHADOWMAP_TYPE_VSM"};var Qx={[Ta]:"ENVMAP_MODE_REFRACTION"};var jx={[to]:"ENVMAP_BLENDING_MULTIPLY",[Ma]:"ENVMAP_BLENDING_MIX",[ba]:"ENVMAP_BLENDING_ADD"};var Uf=new ft;Uf.set(-1,0,0,0,1,0,0,0,1);var t_=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);function Xs(r,t=!1){let e=r[0].index!==null,n=new Set(Object.keys(r[0].attributes)),i=new Set(Object.keys(r[0].morphAttributes)),s={},o={},a=r[0].morphTargetsRelative,l=new At;l.morphTargetsRelative=a;let c=0;for(let u=0;u<r.length;++u){let f=r[u],h=0,p=0;if(e!==(f.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let d in f.attributes){if(!n.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have compatible attributes; make sure "'+d+'" attribute exists among all geometries, or in none of them.'),null;s[d]===void 0&&(s[d]=[]),s[d].push(f.attributes[d]),h++}if(h!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of attributes."),null;if(a!==f.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let d in f.morphAttributes){if(!i.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+".  .morphAttributes must be consistent throughout all geometries."),null;if(f.morphAttributes[d].length!==r[0].morphAttributes[d].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have the same number of morph targets for the "'+d+'" morph attribute.'),null;o[d]===void 0&&(o[d]=[]),o[d].push(f.morphAttributes[d]),p++}if(p!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of morph attributes."),null;if(t){let d;if(e)d=f.index.count;else if(f.attributes.position!==void 0)d=f.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,d,u),c+=d}}if(e){let u=0,f=[];for(let h=0;h<r.length;++h){let p=r[h].index;for(let d=0;d<p.count;++d)f.push(p.getX(d)+u);u+=r[h].attributes.position.count}l.setIndex(f)}for(let u in s){let f=Va(s[u]);if(!f)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" attribute."),null;l.setAttribute(u,f)}for(let u in o){let f=o[u][0].length;if(f!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[u]=[];for(let h=0;h<f;++h){let p=[];for(let g=0;g<o[u].length;++g)p.push(o[u][g][h]);let d=Va(p);if(!d)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" morphAttribute."),null;l.morphAttributes[u].push(d)}}}return l}function Va(r){let t,e,n,i=-1,s=0;for(let c=0;c<r.length;++c){let u=r[c];if(t===void 0&&(t=u.array.constructor),t!==u.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=u.itemSize),e!==u.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=u.normalized),n!==u.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(i===-1&&(i=u.gpuType),i!==u.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;s+=u.count*e}let o=new t(s),a=new kt(o,e,n),l=0;for(let c=0;c<r.length;++c){let u=r[c];if(u.isInterleavedBufferAttribute){let f=l/e;for(let h=0,p=u.count;h<p;h++)for(let d=0;d<e;d++){let g=u.getComponent(h,d);a.setComponent(h+f,d,g)}}else o.set(u.array,l);l+=u.count*e}return i!==void 0&&(a.gpuType=i),a}var sn=new Map,Ff=["asphalt_02","ballast","ballast_light","concrete_floor","concrete_floor_worn_001","concrete_moss","corrugated_iron","forest_floor","rusty_metal_04"],Of=["asphalt_02_nor","concrete_floor_nor","corrugated_iron_nor"];async function Ya(r,t=!1){for(let e of Ff)sn.has(e)||sn.set(e,await r(e));if(t)for(let e of Of)sn.has(e)||sn.set(e,await r(e))}function Bf(r){let t=sn.get(r);if(!t)throw Error("surface not loaded: "+r);return t}var Ha=new Map;function D(r,t={}){let e=JSON.stringify([new pt(r).getHex(),t]),n=Ha.get(e);return n||(n=new Gt({color:r,roughness:t.rough??.8,metalness:t.metal??0,map:t.map?Bf(t.map):null,side:t.side??Ri}),t.map&&sn.has(t.map+"_nor")&&(n.normalMap=sn.get(t.map+"_nor")),t.emissive!==void 0&&(n.emissive=new pt(t.emissive),n.emissiveIntensity=t.glow??1),t.opacity!==void 0&&t.opacity<1&&(n.transparent=!0,n.opacity=t.opacity,n.depthWrite=!1),t.lamp&&(n.userData.lamp=!0),t.indoor&&(n.userData.indoor=!0),t.organic&&(n.userData.organic=!0),t.finish&&(n.userData.finish=t.finish),Ha.set(e,n)),n}var Zt='"Hiragino Sans","Hiragino Kaku Gothic ProN","Noto Sans CJK JP","Noto Sans JP","Yu Gothic",sans-serif';function St(r,t,e,n={}){let i=document.createElement("canvas");i.width=r,i.height=t,e(i.getContext("2d"),r,t);let s=new Te(i);s.colorSpace=Rt,n.repeat&&(s.wrapS=s.wrapT=re);let o=new Gt({map:s,roughness:n.rough??.7});return n.glow&&(o.emissive=new pt(16777215),o.emissiveMap=s,o.emissiveIntensity=n.glow),n.lamp&&(o.userData.lamp=!0),n.indoor&&(o.userData.indoor=!0),n.clean&&(o.userData.clean=!0),n.metal&&(o.metalness=n.metal),o}function Jt(r,t,e,n){let i=qt(n.seed??97);for(let s=0;s<(n.stains??0)*18;s++){let o=i()*t,a=i()*e,l=6+i()*t*.18,c=4+i()*e*.12,u=r.createRadialGradient(o,a,0,o,a,Math.max(l,c)),f=.04+i()*.08;u.addColorStop(0,`rgba(40,34,28,${f})`),u.addColorStop(1,"rgba(40,34,28,0)"),r.fillStyle=u,r.beginPath(),r.ellipse(o,a,l,c,i()*3,0,7),r.fill()}for(let s=0;s<(n.streaks??0)*30;s++){let o=i()*t,a=e*(.2+i()*.8),l=1+i()*3,c=r.createLinearGradient(0,0,0,a);c.addColorStop(0,`rgba(30,28,24,${.1+i()*.14})`),c.addColorStop(1,"rgba(30,28,24,0)"),r.fillStyle=c,r.fillRect(o,0,l,a)}r.lineCap="round";for(let s=0;s<(n.cracks??0)*8;s++){let o=i()*t,a=i()*e,l=i()*6.28;r.strokeStyle=`rgba(25,22,20,${.25+i()*.25})`,r.lineWidth=.6+i()*.8,r.beginPath(),r.moveTo(o,a);for(let c=0;c<6+i()*14;c++)l+=(i()-.5)*1.2,o+=Math.cos(l)*(3+i()*6),a+=Math.sin(l)*(3+i()*6),r.lineTo(o,a);r.stroke()}for(let s=0;s<(n.gum??0)*60;s++){let o=i()*t,a=i()*e,l=1+i()*2.2;r.fillStyle=i()<.7?`rgba(40,38,36,${.35+i()*.3})`:`rgba(210,205,195,${.3+i()*.3})`,r.beginPath(),r.ellipse(o,a,l,l*(.7+i()*.3),i()*3,0,7),r.fill()}for(let s=0;s<(n.rust??0)*24;s++){let o=i()*t,a=i()*e,l=1+i()*4;if(r.fillStyle=`rgba(${120+i()*40|0},${60+i()*20|0},${30+i()*15|0},${.25+i()*.35})`,r.beginPath(),r.ellipse(o,a,l,l*.7,i()*3,0,7),r.fill(),i()<.5){let c=r.createLinearGradient(0,a,0,a+12+i()*30);c.addColorStop(0,"rgba(120,60,30,.25)"),c.addColorStop(1,"rgba(120,60,30,0)"),r.fillStyle=c,r.fillRect(o-1,a,2,40)}}if(n.moss){let s=r.createLinearGradient(0,e*.7,0,e);s.addColorStop(0,"rgba(60,80,40,0)"),s.addColorStop(1,`rgba(60,80,40,${.25*n.moss})`),r.fillStyle=s,r.fillRect(0,e*.7,t,e*.3);for(let o=0;o<40*n.moss;o++)r.fillStyle=`rgba(${50+i()*30|0},${80+i()*30|0},${35+i()*15|0},${.2+i()*.3})`,r.beginPath(),r.ellipse(i()*t,e*(.8+i()*.2),2+i()*6,1+i()*3,0,0,7),r.fill()}}function Pi(r="#77736d"){return gn("wa"+r,()=>St(512,512,(t,e,n)=>{let i=sn.get("asphalt_02")?.image;i?t.drawImage(i,0,0,e,n):(t.fillStyle="#555",t.fillRect(0,0,e,n)),t.globalCompositeOperation="multiply",t.fillStyle=r,t.fillRect(0,0,e,n),t.globalCompositeOperation="source-over";let s=qt(5);for(let o=0;o<5;o++)t.fillStyle=`rgba(${s()<.5?"25,25,25":"120,112,100"},${.07+s()*.08})`,t.fillRect(s()*e*.8,s()*n*.8,30+s()*140,20+s()*90);Jt(t,e,n,{stains:1.6,cracks:2.2,gum:1,moss:.3,seed:31});for(let o=0;o<7;o++){let a=s()*e,l=s()*n,c=20+s()*60,u=t.createRadialGradient(a,l,0,a,l,c);u.addColorStop(0,`rgba(15,14,12,${.25+s()*.25})`),u.addColorStop(1,"rgba(15,14,12,0)"),t.fillStyle=u,t.fillRect(a-c,l-c,2*c,2*c)}{let o=t.createLinearGradient(e*.3,0,e*.7,0);o.addColorStop(0,"rgba(230,225,215,0)"),o.addColorStop(.5,"rgba(230,225,215,.12)"),o.addColorStop(1,"rgba(230,225,215,0)"),t.fillStyle=o,t.fillRect(0,0,e,n)}},{repeat:!0,rough:.85}))}function an(r="#6d7678"){return gn("ps"+r,()=>St(128,128,(t,e,n)=>{t.fillStyle=r,t.fillRect(0,0,e,n),Li(t,e,n,600,.06,13),Jt(t,e,n,{stains:.8,rust:1.4,streaks:.6,seed:17})},{repeat:!0,rough:.72,metal:.25}))}var Wa=new Map;function gn(r,t){let e=Wa.get(r);return e||(e=t(),Wa.set(r,e)),e}function Li(r,t,e,n,i,s){let o=qt(s);for(let a=0;a<n;a++)r.fillStyle=o()<.5?`rgba(0,0,0,${i*o()})`:`rgba(255,255,255,${i*o()})`,r.fillRect(o()*t,o()*e,1+o()*2,1+o()*2)}function Vn(r="#ece6d6",t={}){return gn("pl"+r+t.indoor,()=>St(256,256,(e,n,i)=>{e.fillStyle=r,e.fillRect(0,0,n,i);let s=qt(11);for(let o=0;o<14;o++)e.fillStyle=`rgba(90,80,60,${.02+s()*.03})`,e.beginPath(),e.ellipse(s()*n,s()*i,8+s()*30,6+s()*20,s()*3,0,7),e.fill();Li(e,n,i,1500,.06,3),t.indoor||Jt(e,n,i,{streaks:1.1,stains:1.1,cracks:.5,seed:41})},{repeat:!0,rough:.92,indoor:t.indoor}))}function $a(){return gn("namako",()=>St(128,128,(r,t,e)=>{r.fillStyle="#2c3034",r.fillRect(0,0,t,e),Li(r,t,e,800,.08,5),r.strokeStyle="#e9e6dc",r.lineWidth=7,r.lineCap="round",r.beginPath();for(let n=-t;n<=t*2;n+=t/2)r.moveTo(n,0),r.lineTo(n+e,e),r.moveTo(n,e),r.lineTo(n+e,0);r.stroke()},{repeat:!0,rough:.5}))}function He(r,t=8,e={}){return gn("sd"+r+t+e.roof,()=>St(128,128,(n,i,s)=>{n.fillStyle=r,n.fillRect(0,0,i,s);let o=i/t;for(let l=0;l<i;l+=o){let c=e.roof?n.createLinearGradient(0,l,0,l+o):n.createLinearGradient(l,0,l+o,0);c.addColorStop(0,"rgba(255,255,255,.12)"),c.addColorStop(.5,"rgba(0,0,0,.14)"),c.addColorStop(1,"rgba(255,255,255,.12)"),n.fillStyle=c,e.roof?n.fillRect(0,l,i,o):n.fillRect(l,0,o,s)}let a=qt(r.length*7+t);for(let l=0;l<10;l++)n.fillStyle=`rgba(${e.roof?110:90},${e.roof?60:70},40,${.03+a()*.05})`,n.fillRect(a()*i,a()*s,2+a()*6,10+a()*40);Li(n,i,s,600,.05,9),n.fillStyle=`rgba(255,250,240,${.05+a()*.05})`,n.fillRect(0,0,i,s);{let l=Math.floor(a()*4)*i/4;n.fillStyle=`rgba(${a()<.5?"40,30,25":"150,140,125"},${.12+a()*.1})`,n.fillRect(l,a()*s*.5,i/4,s*.5)}Jt(n,i,s,{rust:1.2,streaks:.6,stains:.7,seed:r.length*5+t})},{repeat:!0,rough:.74,metal:.2}))}function Za(r=!1){return gn("weeds"+r,()=>St(256,256,(t,e,n)=>{let i=qt(r?41:43);t.fillStyle=r?"#5b6b3c":"#857b6a",t.fillRect(0,0,e,n);for(let s=0;s<30;s++)t.fillStyle=r?`rgba(${70+i()*40|0},${90+i()*40|0},${40+i()*20|0},.18)`:`rgba(${70+i()*40|0},${85+i()*35|0},${50+i()*20|0},.28)`,t.beginPath(),t.ellipse(i()*e,i()*n,10+i()*40,8+i()*30,i()*3,0,7),t.fill();for(let s=0;s<4e3;s++){let o=i();t.fillStyle=r?`rgba(${40+o*60|0},${60+o*70|0},${25+o*30|0},.6)`:o<.6?`rgba(${120+o*80|0},${110+o*70|0},${95+o*60|0},.6)`:"rgba(60,80,40,.5)",r?t.fillRect(i()*e,i()*n,1,3+i()*4):t.fillRect(i()*e,i()*n,1+i()*2,1+i()*2)}},{repeat:!0,rough:.95}))}function Ja(r,t,e={}){return gn("ck"+r+t,()=>St(128,128,(n,i,s)=>{for(let o=0;o<2;o++)for(let a=0;a<2;a++)n.fillStyle=(a+o)%2?r:t,n.fillRect(a*i/2,o*s/2,i/2,s/2);Li(n,i,s,500,.06,2)},{repeat:!0,rough:.35,indoor:e.indoor}))}var Xa=new Map;function Xt(r="#bdbab3",t=!0){let e=r+t,n=Xa.get(e);if(!n){let i=qt(7);n=St(256,256,(s,o,a)=>{s.fillStyle=r,s.fillRect(0,0,o,a);for(let l=0;l<5e3;l++){let c=i();s.fillStyle=c<.5?`rgba(0,0,0,${.03+i()*.05})`:`rgba(255,255,255,${.03+i()*.05})`,s.fillRect(i()*o,i()*a,1+i()*2,1+i()*2)}for(let l=0;l<8;l++)s.fillStyle=`rgba(80,70,60,${.03+i()*.04})`,s.beginPath(),s.ellipse(i()*o,i()*a,20+i()*50,10+i()*30,i()*3,0,7),s.fill();t&&(s.fillStyle="rgba(0,0,0,.18)",s.fillRect(0,0,o,2),s.fillRect(0,0,2,a)),Jt(s,o,a,{stains:2,cracks:1.2,streaks:1.3,moss:1.2,seed:r.length*13+(t?1:0)});for(let l=0;l<60;l++)s.fillStyle=i()<.5?`rgba(225,220,210,${.25+i()*.3})`:`rgba(40,36,32,${.25+i()*.3})`,s.fillRect(i()*o,i()*a,1+i()*4,1+i()*3)},{repeat:!0,rough:.85}),Xa.set(e,n)}return n}function Ka(r,t){let e=r.attributes.position,n=r.attributes.normal,i=new Float32Array(e.count*2);for(let s=0;s<e.count;s++){let o=Math.abs(n.getX(s)),a=Math.abs(n.getY(s)),l=Math.abs(n.getZ(s)),c,u;a>=o&&a>=l?(c=e.getX(s),u=e.getZ(s)):o>=l?(c=e.getZ(s),u=e.getY(s)):(c=e.getX(s),u=e.getY(s)),i[s*2]=c/t,i[s*2+1]=u/t}return r.setAttribute("uv",new kt(i,2)),r}function zf(r,t,e,n=0,i=1.6){let s=a=>Math.max(1,Math.min(48,Math.ceil(a/i))),o=new Mt(r,t,e,s(r),s(t),s(e));return n>0&&Ka(o,n),o}function C(r,t,e,n,i,s,o,a,l={}){let c=new it(zf(s,o,a,l.tile??0,l.step),t);return c.position.set(e,n,i),c.rotation.set(l.rx??0,l.ry??0,l.rz??0),r.add(c),c}function Vt(r,t,e,n,i,s,o,a,l=0){return C(r,t,(e+s)/2,(n+o)/2,(i+a)/2,Math.abs(s-e),Math.abs(o-n),Math.abs(a-i),{tile:l})}var r_=new A(0,1,0);function Di(r,t,e,n,i,s,o,a,l=2){let c=i-e,u=s-n,f=new jt(c,u,Math.max(1,Math.ceil(c/l)),Math.max(1,Math.ceil(u/l)));f.rotateX(-Math.PI/2),f.translate((e+i)/2,o,(n+s)/2);let h=f.attributes.position,p=f.attributes.uv;for(let g=0;g<h.count;g++)p.setXY(g,h.getX(g)/a,-h.getZ(g)/a);let d=new it(f,t);return r.add(d),d}function vo(r,t,e,n,i,s,o,a,l,c=.12){let u=i-e,f=s-n,h=(e+i)/2,p=(n+s)/2,d=f>=u,g=(d?u:f)/2,m=d?[h,n+g]:[e+g,p],v=d?[h,s-g]:[i-g,p],_=o+a,y=(L,k,K)=>new A(L,k,K),x=y(e,o,n),T=y(i,o,n),S=y(i,o,s),M=y(e,o,s),b=y(m[0],_,m[1]),w=y(v[0],_,v[1]),P=d?[[x,b,T],[T,b,w],[T,w,S],[S,w,M],[M,w,b],[M,b,x]]:[[x,b,M],[x,T,w],[x,w,b],[T,S,w],[S,M,b],[S,b,w]],I=[],N=[];for(let L of P){let k=new A().subVectors(L[1],L[0]).cross(new A().subVectors(L[2],L[0])),K=k.y<0?[L[0],L[2],L[1]]:L;for(let ot of K)I.push(ot.x,ot.y+c,ot.z),N.push((Math.abs(k.x)>Math.abs(k.z)?ot.z:ot.x)/2,(ot.y-o)/1.2+(Math.abs(k.x)>Math.abs(k.z)?ot.x:ot.z)/2*0)}let E=new At;E.setAttribute("position",new lt(I,3)),E.setAttribute("uv",new lt(N,2)),E.computeVertexNormals(),r.add(new it(E,t));let O=l??t;C(r,O,h,o+c/2,n,u,c+.04,.04),C(r,O,h,o+c/2,s,u,c+.04,.04),C(r,O,e,o+c/2,p,.04,c+.04,f),C(r,O,i,o+c/2,p,.04,c+.04,f),l&&C(r,l,h,o-.01,p,u-.05,.02,f-.05,{step:2})}function Qa(r,t,e,n,i,s,o,a){let l=new ne;l.moveTo(-e/2,0),l.lineTo(-i/2,0),l.lineTo(-i/2,s-o),l.quadraticCurveTo(-i/2,s,-i/2+o,s),l.lineTo(i/2-o,s),l.quadraticCurveTo(i/2,s,i/2,s-o),l.lineTo(i/2,0),l.lineTo(e/2,0),l.lineTo(e/2,n),l.lineTo(-e/2,n),l.closePath();let c=new Ve(l,{depth:a,bevelEnabled:!1,curveSegments:8});c.translate(0,0,-a/2),Ka(c,1.5);let u=new it(c,t);return r.add(u),u}function ja(r,t,e,n,i,s,o,a,l={}){let c=new Ut,u=l.thick??.12,f=s/2,h=Math.hypot(f,a),p=Math.atan2(a,f);for(let m of[-1,1]){let v=C(c,t,m*f/2,a/2+u/2,0,h,u,o,{rz:-m*p,tile:2});v.userData.roof=m}let d=new ne([new X(-f,0),new X(f,0),new X(0,a)]),g=new we(d);for(let m of[-1,1]){let v=new it(g,l.under??t);v.position.set(0,0,m*(o/2-(l.overhang??.5))),m<0&&(v.rotation.y=Math.PI),c.add(v)}return c.position.set(e,n,i),l.alongX&&(c.rotation.y=Math.PI/2),r.add(c),c}function qt(r){return()=>(r=Math.imul(r,1664525)+1013904223>>>0)/4294967296}var Hn=[],qs=[],Ni=!0;function Mo(r){Ni=r}var Ii=null;function bo(r){Ii=r}var rn=r=>Ii?Ii.ax-r:r,on=r=>Ii?Ii.az-r:r;function Yt(r,t,e,n,i){r=rn(r),e=rn(e),t=on(t),n=on(n),Ni&&Hn.push({x0:Math.min(r,e),z0:Math.min(t,n),x1:Math.max(r,e),z1:Math.max(t,n),y0:i,y1:i,axis:-1})}function Ui(r,t,e,n,i,s){r=rn(r),t=rn(t),e=on(e),n=on(n),Ni&&Hn.push({x0:r,z0:Math.min(e,n),x1:t,z1:Math.max(e,n),y0:i,y1:s,axis:0})}function Fi(r,t,e,n,i,s){r=rn(r),t=rn(t),e=on(e),n=on(n),Ni&&Hn.push({x0:Math.min(r,t),z0:e,x1:Math.max(r,t),z1:n,y0:i,y1:s,axis:1})}function ln(r,t,e,n,i,s){r=rn(r),e=rn(e),t=on(t),n=on(n),Ni&&qs.push({x:(r+e)/2,z:(t+n)/2,w:Math.abs(e-r)/2,d:Math.abs(n-t)/2,y0:i,y1:s})}function pe(r,t,e){if(!e.length)return;let n=Xs(e.map(i=>(i.userData.keepUV||(i.deleteAttribute("uv"),i.setAttribute("uv",new lt(new Float32Array(i.attributes.position.count*2),2))),i.index?i.toNonIndexed():i)),!1);n&&r.add(new it(n,t))}var Ie=(r,t,e,n,i=1,s=1,o=1,a=0,l=0,c=0)=>{let u=new bt().compose(new A(t,e,n),new he().setFromEuler(new ze(c,a,l)),new A(i,s,o)),f=r.clone().applyMatrix4(u);return f.userData={...r.userData},f},qa=new Map;function Wn(r,t="leaf"){let e=r+t,n=qa.get(e);if(!n){let i=qt(t==="needle"?5:9);n=St(128,128,(s,o,a)=>{s.clearRect(0,0,o,a);let l=new pt(r),c=u=>`rgb(${Math.min(255,l.r*255*u)|0},${Math.min(255,l.g*255*u)|0},${Math.min(255,l.b*255*u)|0})`;if(t==="needle")for(let u=0;u<9;u++){let f=16+i()*96,h=16+i()*96;for(let p=0;p<40;p++){let d=i()*6.283,g=8+i()*16;s.strokeStyle=c(.6+i()*.7),s.lineWidth=1.2+i()*.8,s.beginPath(),s.moveTo(f,h),s.lineTo(f+Math.cos(d)*g,h+Math.sin(d)*g),s.stroke()}}else for(let u=0;u<70;u++){let f=12+i()*104,h=12+i()*104,p=i()*6.283,d=5+i()*7;s.fillStyle=c(.55+i()*.8),s.beginPath(),s.ellipse(f,h,d,d*.5,p,0,7),s.fill()}},{rough:.9}),n.alphaTest=.5,n.side=nn,n.userData.organic=!0,n.map.generateMipmaps=!1,n.map.minFilter=Ws,qa.set(e,n)}return n}function Xn(r,t,e,n,i,s,o,a){let l=new jt(1,1);l.userData.keepUV=!0;let c=Math.round(8+s*a*o*7),u=n+o*.45;for(let f=0;f<c;f++){let h=t()*6.283,p=Math.acos(1-t()*1.6),d=.5+.5*Math.sqrt(t()),g=Math.sin(p)*Math.cos(h)*d,m=Math.cos(p)*d,v=Math.sin(p)*Math.sin(h)*d,_=(.35+t()*.35)*Math.min(s,a,1.6),y=m<.3?0:m<.7?1:2,x=e+g*s*.5,T=n+m*o,S=i+v*a*.5;for(let M of[0,1.5708]){let b=Ie(l,x,T,S,_,_,_,t()*6.283+M,(t()-.5)*1.2,(t()-.5)*1.2),w=new A(x-e,(T-u)*1.5,S-i).normalize(),P=b.attributes.normal;for(let I=0;I<P.count;I++)P.setXYZ(I,w.x,w.y,w.z);r[Math.min(3,y+(t()<.25?1:0))].push(b)}}}var qn={x:.7883,z:.6153},Ys={x:.6153,z:-.7883},We=(r,t)=>({x:r*qn.x+t*Ys.x,z:r*qn.z+t*Ys.z}),Yn=(r,t)=>({u:r*qn.x+t*qn.z,v:r*Ys.x+t*Ys.z});function So(){let r=new Ut;return r.rotation.y=Math.atan2(qn.x,qn.z),r}var _e=9.45,Xe=13.45,Ct=21.4,W={v0:3.9,v1:7.9,u0:-71,u1:71},ht={v0:15,v1:19.85,u0:-71,u1:43},Oi=.16,rt=.92+Oi,oe={u0:-15,u1:8,v0:-8,v1:3.9},xn=28.5,te={u:-89.5,v0:-4.6,v1:34.6},et=Oi+5.6;function tl(r){let t=(p,d)=>{let g=We(p,d);return r.height(g.x,g.z)};Yt(W.v0+.3,W.u0+.2,W.v1-.45,W.u1-.3,rt),Yt(ht.v0+.45,ht.u0+.2,ht.v1-.45,ht.u1-.3,rt),Fi(W.v0+.35,W.v0+1.65,W.u0+.25,W.u0-1.95,rt,-.3),Yt(-8,-76,W.v0+1.8,W.u0-1.8,-.3);let e=W.v0+.6,n=ht.v1-1.2,i=xn-1.4,s=xn+1.4;Yt(e+.3,i+.3,n-.3,s-.3,et);for(let p of[W.v0+1.6,ht.v1-2])Yt(p-.7,i-.1,p+.7,i+.5,et),Fi(p-.7,p+.7,i,i-8.2,et,rt);let o=te.u,a=te.v0-1.3;Yt(te.v0-.05,o-1,te.v1+.05,o+1,et),Yt(a-1,o-1.45,te.v0+.1,o+1.45,et),Fi(a-1,a+1,o-1.3,o-11.3,et,-.3),Fi(a-1,a+1,o+1.3,o+1.3+29,et,-.3);let l=te.v1+9.5,c=l+1.6,u=c+9.5,f=et/2;Ui(te.v1,l,o-1,o+1,et,f),Yt(l-.05,o-1,c+.05,o+1,f),Ui(c,u,o-1,o+1,f,t(o,u)),Yt(u-.1,o-4,u+8,o+4,t(o,u+4)),Yt(-10.8,o-12,-6.7,oe.u1+14,-.3),Yt(-6.8,o-12,-3.4,oe.u0-14,-.3);let h=t(-3,-24);Ui(-10.8,-12.4,oe.u0-20,oe.u1+14,-.3,h),Yt(-40,-34,-12.3,24,h),Ui(-9.05,-10.7,-6.1,-.9,1.2,-.3)}function wo(r){let t=new DataView(r),e=t.getUint32(4,!0),n=t.getFloat32(8,!0),i=t.getFloat32(12,!0);return{n:e,spacing:n,half:i,h:new Float32Array(r,16,e*e)}}function el(r,t,e){let n=(t+r.half)/r.spacing,i=(e+r.half)/r.spacing;if(n<0||i<0||n>r.n-1.001||i>r.n-1.001)return NaN;let s=Math.floor(n),o=Math.floor(i),a=n-s,l=i-o,c=r.n,u=r.h[o*c+s],f=r.h[o*c+s+1],h=r.h[(o+1)*c+s],p=r.h[(o+1)*c+s+1];return(u*(1-a)+f*a)*(1-l)+(h*(1-a)+p*a)*l}var $s=class{constructor(t,e){this.near=t;this.far=e;ir(this,"base");this.base=0,this.base=this.raw(0,0)}raw(t,e){let n=el(this.near,t,e);return n!==n&&(n=el(this.far,t,e)),n!==n&&(n=this.base),n-this.base}height(t,e){let n=this.raw(t,e),{u:i,v:s}=Yn(t,e),o=Math.max(0,Math.abs(s-9)-19),a=Math.max(0,Math.abs(i)-420),l=Math.hypot(o,a),c=Math.min(1,l/14),u=c*c*(3-2*c);return n*u-.35*(1-u)}};function nl(r,t,e,n,i){let s=Math.round(2*t/e)+1,o=new Float32Array(s*s*3),a=new Float32Array(s*s*2);for(let f=0;f<s;f++)for(let h=0;h<s;h++){let p=-t+h*e,d=-t+f*e,g=f*s+h,m=r.height(p,d);n>0&&Math.abs(p)<n&&Math.abs(d)<n&&(m-=i),o[g*3]=p,o[g*3+1]=m,o[g*3+2]=d,a[g*2]=h/(s-1),a[g*2+1]=1-f/(s-1)}let l=new Uint32Array((s-1)*(s-1)*6),c=0;for(let f=0;f<s-1;f++)for(let h=0;h<s-1;h++){let p=f*s+h,d=p+1,g=p+s,m=g+1;l[c++]=p,l[c++]=g,l[c++]=d,l[c++]=d,l[c++]=g,l[c++]=m}let u=new At;return u.setAttribute("position",new kt(o,3)),u.setAttribute("uv",new kt(a,2)),u.setIndex(new kt(l,1)),u.computeVertexNormals(),u}function zi(r,t){let e=Math.sin(r*127.1+t*311.7)*43758.5453;return e-Math.floor(e)}function Bi(r,t){let e=Math.floor(r),n=Math.floor(t),i=r-e,s=t-n;i=i*i*(3-2*i),s=s*s*(3-2*s);let o=zi(e,n),a=zi(e+1,n),l=zi(e,n+1),c=zi(e+1,n+1);return o+(a-o)*i+(l-o)*s+(o-a-l+c)*i*s}var kf=r=>(r/=255,r<=.04045?r/12.92:Math.pow((r+.055)/1.055,2.4)),To=r=>(r=Math.max(0,Math.min(1,r)),255*(r<=.0031308?r*12.92:1.055*Math.pow(r,1/2.4)-.055));function Ao(r,t,e){let n=r.width,i=r.height,s=document.createElement("canvas");s.width=n,s.height=i;let o=s.getContext("2d");o.drawImage(r,0,0);let a=o.getImageData(0,0,n,i),l=a.data,c=new Float32Array(256);for(let p=0;p<256;p++)c[p]=kf(p);let u=[.006,.014,.008],f=[.017,.033,.016],h=[.044,.068,.026];for(let p=0;p<i;p++){let d=-t+(p+.5)/i*2*t;for(let g=0;g<n;g++){let m=-t+(g+.5)/n*2*t,v=(p*n+g)*4,_=c[l[v]],y=c[l[v+1]],x=c[l[v+2]],T=.2126*_+.7152*y+.0722*x;_=(T+(_-T)*1.15)*.86+.018,y=(T+(y-T)*1.15)*.86+.02,x=(T+(x-T)*1.15)*.86+.017;{let b=.2126*_+.7152*y+.0722*x;if(b>.12){let w=(.12+(b-.12)*.35)/b;_*=w,y*=w,x*=w}}let S=e.height(m,d);{let b=(Math.hypot(m,d)-450)/400;b=b<0?0:b>1?1:b,b=b*b*(3-2*b)*.6,_+=(.045-_)*b,y+=(.06-y)*b,x+=(.04-x)*b}let M=(S-5)/14;if(M=M<0?0:M>1?1:M,M=M*M*(3-2*M),M>0){let b=Bi(m*.02,d*.02)*.6+Bi(m*.09,d*.09)*.4,w=(T*.7+b*.5-.15)/.45;w=w<0?0:w>1?1:w,w=w*w*(3-2*w);let P=(b-.62)/.28;P=P<0?0:P>1?1:P,P=P*P*(3-2*P)*.6;let N=.42+(Bi(m*.23,d*.23)*.6+zi(Math.floor(m/3.5),Math.floor(d/3.5))*.4)*1.1,E=[0,1,2].map(Y=>{let st=u[Y]+(f[Y]-u[Y])*w;return(st+(h[Y]-st)*P)*N}),O=Bi(m*.004+3.1,d*.004+7.7)*.7+Bi(m*.013,d*.013)*.3,L=(O-.55)/.1;L=L<0?0:L>1?1:L;let k=(.4-O)/.12;k=k<0?0:k>1?1:k;let K=t>1e3?20:8,nt=(e.height(m+K,d)+e.height(m-K,d)+e.height(m,d+K)+e.height(m,d-K)-4*S)/(K*K)*(t>1e3?18:10);nt=nt<-1?-1:nt>1?1:nt;let V=(1-.38*Math.max(0,nt)+.25*Math.max(0,-nt))*(1-.3*L)*(1+.25*k);E[0]*=V*(1-.15*L+.25*k),E[1]*=V*(1+.05*k),E[2]*=V*(1+.12*L-.2*k),_+=(E[0]-_)*M,y+=(E[1]-y)*M,x+=(E[2]-x)*M}l[v]=To(_),l[v+1]=To(y),l[v+2]=To(x),l[v+3]=255}}return o.putImageData(a,0,0),s}function il(r,t){let e=new Te(r);e.colorSpace=Rt,e.anisotropy=8,e.name=t;let n=new Gt({map:e,roughness:.95,metalness:0});return n.userData.canopy=!0,n.onBeforeCompile=i=>{i.uniforms.canSun={value:new X(-.709,.497)},i.vertexShader=i.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vCanW;`).replace("#include <worldpos_vertex>",`#include <worldpos_vertex>
vCanW=(modelMatrix*vec4(transformed,1.)).xyz;`),i.fragmentShader=i.fragmentShader.replace("#include <common>",`#include <common>
      varying vec3 vCanW;uniform vec2 canSun;
      float vhash(ivec2 p){
        uint h=uint(p.x)*1597334677u^uint(p.y)*3812015801u;
        h^=h>>16;h*=2246822519u;h^=h>>13;
        return float(h&65535u)/65535.;
      }
      float vnoise(vec2 x){
        vec2 i=floor(x),f=x-i;f=f*f*(3.-2.*f);ivec2 k=ivec2(i);
        float a=vhash(k),b=vhash(k+ivec2(1,0)),c=vhash(k+ivec2(0,1)),d=vhash(k+ivec2(1,1));
        return a+(b-a)*f.x+(c-a)*f.y+(a-b-c+d)*f.x*f.y;
      }`).replace("#include <map_fragment>",`#include <map_fragment>
      {
        vec3 c=diffuseColor.rgb;
        float wg=clamp((c.g-max(c.r,c.b))/(c.g+1e-4)*3.,0.,1.)*clamp((.25-dot(c,vec3(.2126,.7152,.0722)))/.1,0.,1.);
        float footM=length(vViewPosition)*.00055;   // ~ the start view (31 deg, 1000 px)
        float amp=wg*clamp(1.-(footM-1.2)/2.5,0.,1.);
        float g2=(1.-wg)*clamp(1.-(footM-.04)/.5,0.,1.);
        if(g2>0.){   // yards, lots, verges: patches and a fine grit (as render.cpp)
          vec2 p=vCanW.xz;
          float m=vnoise(p*.35+vec2(3,9))*.6+vnoise(p*1.1)*.4;
          float fine=vnoise(p*7.)*.55+vnoise(p*19.+vec2(5,0))*.45;
          float fa=clamp(1.-(footM-.02)/.12,0.,1.);
          diffuseColor.rgb*=1.+((m-.5)*.45+(fine-.5)*.55*fa)*g2;
        }
        if(amp>0.){
          vec2 p=vCanW.xz;
          float n0=vnoise(p*.22);
          float n=.65*n0+.35*vnoise(p*.09+vec2(17,5));
          float lit=vnoise((p+canSun*1.6)*.22)-n0;
          float t=smoothstep(.2,.8,n);
          diffuseColor.rgb*=1.+(max(.15,.4+1.2*t+lit*.9)-1.)*amp;
        }
      }`)},n.customProgramCacheKey=()=>"canopy",n}function sl(r,t,e,n=1){let i=new Ut,s=new it(nl(r,5e3,25*n,630,4),il(e,"photo_far"));s.receiveShadow=!0,i.add(s);let o=new it(nl(r,640,2.5*n,0,0),il(t,"photo_near"));return o.receiveShadow=!0,i.add(o),i}function ki(r){return()=>(r=Math.imul(r,1664525)+1013904223>>>0)/4294967296}function Gf(r){let t={a:0,cx:0,cz:0,hw:0,hd:0,area:1e18};for(let e=0;e<r.length-1;e++){let n=r[e+1][0]-r[e][0],i=r[e+1][1]-r[e][1];if(n*n+i*i<.04)continue;let s=Math.atan2(i,n),o=Math.cos(s),a=Math.sin(s),l=1e9,c=-1e9,u=1e9,f=-1e9;for(let[p,d]of r){let g=p*o+d*a,m=-p*a+d*o;l=Math.min(l,g),c=Math.max(c,g),u=Math.min(u,m),f=Math.max(f,m)}let h=(c-l)*(f-u);if(h<t.area){let p=(l+c)/2,d=(u+f)/2;t={a:s,cx:p*o-d*a,cz:p*a+d*o,hw:(c-l)/2,hd:(f-u)/2,area:h}}}return t}function Vf(r){let t=0;for(let e=0;e<r.length-1;e++)t+=r[e][0]*r[e+1][1]-r[e+1][0]*r[e][1];return t/2}var rl=[13815234,13485752,12894131,12170927,11185839,10131087,9075304,13156268,14078923],ol=[3814964,4405812,4603962,3027512,4866104,4015434,5196357,4669498,5593178,4867392];function Hf(){let r=document.createElement("canvas");r.width=256,r.height=256;let t=r.getContext("2d");t.fillStyle="#fff",t.fillRect(0,0,256,256);let e=ki(9);for(let i=0;i<2;i++)for(let s=0;s<4;s++){if(e()<.25)continue;let o=s*64+10+e()*8,a=i*128+34,l=36+e()*10,c=44;t.fillStyle="#8b9398",t.fillRect(o-3,a-3,l+6,c+6),t.fillStyle=e()<.5?"#2a3238":"#3b454c",t.fillRect(o,a,l,c),t.fillStyle="rgba(255,255,255,.18)",t.fillRect(o,a,l,c*.35),t.fillStyle="#9aa1a4",t.fillRect(o+l/2-1,a,2,c)}for(let i=0;i<2;i++)t.fillStyle="rgba(60,50,40,.35)",t.fillRect(0,i*128+120,256,5);t.fillStyle="rgba(40,35,30,.25)",t.fillRect(0,236,256,20);for(let i=0;i<3e3;i++)t.fillStyle=`rgba(0,0,0,${e()*.05})`,t.fillRect(e()*256,e()*256,2,2);Jt(t,256,256,{streaks:.8,stains:1,cracks:.3,seed:23});{let i=t.createLinearGradient(0,200,0,256);i.addColorStop(0,"rgba(60,50,40,0)"),i.addColorStop(1,"rgba(55,45,35,.55)"),t.fillStyle=i,t.fillRect(0,200,256,56);let s=t.createLinearGradient(0,0,0,40);s.addColorStop(0,"rgba(40,35,30,.5)"),s.addColorStop(1,"rgba(40,35,30,0)"),t.fillStyle=s,t.fillRect(0,0,256,40)}let n=new Te(r);return n.colorSpace=Rt,n.wrapS=n.wrapT=re,n.anisotropy=8,n}function Wf(){let r=document.createElement("canvas");r.width=256,r.height=256;let t=r.getContext("2d"),e=ki(17);t.fillStyle="#fff",t.fillRect(0,0,256,256);for(let i=0;i<2e3;i++)t.fillStyle=`rgba(120,100,70,${e()*.05})`,t.fillRect(e()*256,e()*256,3,3);t.fillStyle="#3a2a1e";for(let i of[0,64,128,192])t.fillRect(i,0,7,256);for(let i of[0,118,128,250])t.fillRect(0,i,256,6);for(let i=140;i<250;i+=5)t.fillRect(i,150,2,80);t.fillRect(138,148,112,4),t.fillRect(138,228,112,4);for(let[i,s]of[[16,30],[80,30],[16,160],[208,30]])t.fillStyle="#2b2f31",t.fillRect(i,s,40,52),t.fillStyle="#3a2a1e",t.fillRect(i+18,s,3,52),t.fillRect(i,s+24,40,3);t.fillStyle="rgba(40,30,20,.35)",t.fillRect(0,236,256,20),Jt(t,256,256,{streaks:.8,stains:1,cracks:.3,seed:29});{let i=t.createLinearGradient(0,200,0,256);i.addColorStop(0,"rgba(60,50,40,0)"),i.addColorStop(1,"rgba(55,45,35,.55)"),t.fillStyle=i,t.fillRect(0,200,256,56);let s=t.createLinearGradient(0,0,0,40);s.addColorStop(0,"rgba(40,35,30,.5)"),s.addColorStop(1,"rgba(40,35,30,0)"),t.fillStyle=s,t.fillRect(0,0,256,40)}let n=new Te(r);return n.colorSpace=Rt,n.wrapS=n.wrapT=re,n.anisotropy=8,n}function Xf(){let r=document.createElement("canvas");r.width=128,r.height=128;let t=r.getContext("2d");t.fillStyle="#fff",t.fillRect(0,0,128,128);let e=ki(3);for(let i=0;i<128;i+=32){t.fillStyle="rgba(255,255,255,.35)",t.fillRect(i,0,2,128),t.fillStyle="rgba(0,0,0,.35)",t.fillRect(i+2,0,2,128);let s=t.createLinearGradient(i+4,0,i+32,0);s.addColorStop(0,"rgba(0,0,0,.10)"),s.addColorStop(1,"rgba(255,255,255,.06)"),t.fillStyle=s,t.fillRect(i+4,0,28,128)}for(let i=0;i<60;i++){let s=Math.floor(e()*4)*32+4+e()*26;t.fillStyle=`rgba(${e()<.5?"255,250,240":"40,30,25"},${.04+e()*.08})`,t.fillRect(s,e()*128,2+e()*8,20+e()*90)}for(let i=0;i<400;i++)t.fillStyle=`rgba(90,60,40,${e()*.12})`,t.fillRect(e()*128,e()*128,2,6);Jt(t,128,128,{stains:.6,rust:.3,seed:37});let n=new Te(r);return n.colorSpace=Rt,n.wrapS=n.wrapT=re,n.anisotropy=8,n}function al(r,t,e){let n=ki(1934),i=[],s=[],o=[],a=[],l=[],c=new pt,u=(_,y,x)=>{c.setHex(y),x>0&&c.multiplyScalar(1-x/2+n()*x);let T=_.attributes.position.count,S=new Float32Array(T*3);for(let M=0;M<T;M++)S[M*3]=c.r,S[M*3+1]=c.g,S[M*3+2]=c.b;return _.setAttribute("color",new kt(S,3)),_},f=0;for(let _ of r.buildings){let y=_.g[0];if(!y||y.length<4)continue;let x=0,T=0;for(let V of y)x+=V[0],T+=V[1];if(x/=y.length,T/=y.length,Math.hypot(x,T)>1050||e(x,T))continue;let S=Math.abs(Vf(y));if(S<6)continue;let M=1e9;for(let V of y)M=Math.min(M,t.height(V[0],V[1]));let b=_.c,w=b===3103?5+Math.floor(n()*4):b===3102?2+Math.floor(n()*3):b===3111||b===3112?0:S>140&&n()<.3?1:n()<.72?2:1,P=b===3111||b===3112?3.2:w*2.85+.4+n()*.4,I=Gf(y),N=S/(4*I.hw*I.hd),E=b===3101&&N>.82&&I.hw*I.hd*4<420,O=new ne,L=E?(()=>{let V=Math.cos(I.a),Y=Math.sin(I.a);return[[-1,-1],[1,-1],[1,1],[-1,1]].map(([st,B])=>[I.cx+st*I.hw*V-B*I.hd*Y,I.cz+st*I.hw*Y+B*I.hd*V])})():y.slice(0,-1);O.moveTo(L[0][0],-L[0][1]);for(let V of L.slice(1))O.lineTo(V[0],-V[1]);let k=new Ve(O,{depth:P,bevelEnabled:!1});k.rotateX(-Math.PI/2),k.translate(0,M-.3,0);{let V=k.attributes.position,Y=k.attributes.normal,st=k.attributes.uv;for(let B=0;B<V.count;B++){let Tt=Y.getX(B),It=Y.getZ(B),$t=Math.abs(Tt)>Math.abs(It)?V.getZ(B)*Math.sign(Tt):-V.getX(B)*Math.sign(It);st.setXY(B,$t/7.2,(V.getY(B)-M+.3)/5.6)}}let K=E&&n()<.45,ot=Math.abs(Math.sin(x*3.17+T*5.71)*24634.6)%1,nt=(V,Y)=>new pt(V).lerp(new pt(9406070),Y).getHex();if(K?s.push(u(k,nt(11774616,.25+.4*ot),.08)):i.push(u(k,nt(rl[Math.floor(n()*rl.length)],.15+.4*ot),.12)),f++,E){let V=I.hw>=I.hd,Y=(V?I.hw:I.hd)+.5,st=(V?I.hd:I.hw)+.5,B=st*(.42+n()*.2),Tt=n()<.35?Math.min(st*.9,Y*.6):0,It=M-.3+P,$t=[[-Y,0,-st],[Y,0,-st],[Y,0,st],[-Y,0,st],[-Y+Tt,B,0],[Y-Tt,B,0]],Ae=[[0,4,1],[1,4,5],[2,5,4],[2,4,3],[0,3,4],[1,5,2]],le=[],Ot=[];for(let yt of Ae)for(let F of yt)le.push($t[F][0],$t[F][1],$t[F][2]),Ot.push($t[F][0]/1.6,($t[F][2]+$t[F][1])/1.6);let Bt=new At;Bt.setAttribute("position",new lt(le,3)),Bt.setAttribute("uv",new lt(Ot,2)),Bt.computeVertexNormals(),Bt.rotateY(-(I.a+(V?0:Math.PI/2))),Bt.translate(I.cx,It,I.cz);let ee=new Mt(2*Y,.12,2*st);ee.rotateY(-(I.a+(V?0:Math.PI/2))),ee.translate(I.cx,It+.02,I.cz),ee.deleteAttribute("uv"),ee.setAttribute("uv",new lt(new Float32Array(ee.attributes.position.count*2),2));let Pt=ol[Math.floor(n()*ol.length)];if(o.push(u(Bt,Pt,.15)),o.push(u(ee,5919306,.1)),P>5&&Math.abs(Math.sin(I.cx*12.9898+I.cz*78.233)*43758.5453)%1<.8){let yt=I.hw+.7,F=I.hd+.7,G=M-.3+2.95,H=new Mt(2*yt,.09,2*F);H.rotateY(-I.a),H.translate(I.cx,G,I.cz),H.deleteAttribute("uv"),H.setAttribute("uv",new lt(new Float32Array(H.attributes.position.count*2),2)),o.push(u(H,Pt,0))}if(Math.hypot(I.cx,I.cz)<220){let yt=z=>Math.abs(Math.sin(I.cx*(12.99+z)+I.cz*(78.23-z))*43758.55)%1,F=-(I.a+(V?0:Math.PI/2)),G=(z,ct,at,xt,R)=>{z.translate(ct,at,xt),z.rotateY(F),z.translate(I.cx,0,I.cz),z.deleteAttribute("uv"),z.setAttribute("uv",new lt(new Float32Array(z.attributes.position.count*2),2)),l.push(u(z,R,0))},H=yt(1)<.5?3948353:9077880,q=st-.5;for(let z of[-1,1])G(new Mt(2*Y,.11,.13),0,It-.1,z*(st+.03),H),G(new Mt(.08,It-M+.2,.08),(yt(2+z)<.5?-1:1)*(Y-.7),(It+M)/2-.15,z*(q+.07),H),yt(4+z)<.6&&G(new Mt(.8,.56,.28),(yt(6+z)-.5)*(Y-1.2),M+.05,z*(q+.16),14210767),P>5&&yt(8+z)<.35&&G(new Mt(.75,.5,.26),(yt(9+z)-.5)*(Y-1),M+3.3,z*(q+.15),13618630);if(K){let z=new pt(2761244).lerp(new pt(4867132),yt(15)).getHex(),ct=Y-.5,at=M-.3,xt=It-at,R=Math.max(2,Math.round(2*ct/1.8));for(let j of[-1,1]){for(let ut=0;ut<=R;ut++)G(new Mt(.13,xt,.08),-ct+2*ct*ut/R,at+xt/2,j*(q+.04),z);for(let ut of P>5?[M+2.55,It-.2]:[It-.2])G(new Mt(2*ct+.1,.17,.1),0,ut,j*(q+.05),z)}let U=Math.max(1,Math.round(2*q/1.8));for(let j of[-1,1]){for(let ut=0;ut<=U;ut++)G(new Mt(.08,xt,.13),j*(ct+.04),at+xt/2,-q+2*q*ut/U,z);G(new Mt(.1,.17,2*q+.1),j*(ct+.05),It-.2,0,z)}let Z=yt(11)<.5?-1:1,J=Math.min(2*ct-1,4+yt(12)*3),tt=(yt(13)-.5)*(2*ct-J-.6);for(let j=-J/2;j<=J/2;j+=.11)G(new Mt(.035,2.1,.05),tt+j,M+.85,Z*(q+.12),4863270);for(let j of[M-.2,M+1.9])G(new Mt(J+.1,.08,.09),tt,j,Z*(q+.12),z);if(P>5){let j=Math.min(2*ct-.8,3+yt(14)*2),ut=M+2.75+.15;G(new Mt(j,.06,.07),0,ut+.85,Z*(q+.32),z),G(new Mt(j,.05,.06),0,ut+.1,Z*(q+.32),z);for(let dt=-j/2;dt<=j/2;dt+=.13)G(new Mt(.03,.75,.03),dt,ut+.47,Z*(q+.32),z)}}}}else{let V=new we(O);V.rotateX(-Math.PI/2),V.translate(0,M-.3+P+.01,0),a.push(u(V,b===3111?5198678:6710367,.2))}}let h=new Ut,p=new Gt({vertexColors:!0,map:Hf(),roughness:.85}),d=new Gt({vertexColors:!0,map:Xf(),roughness:.78,metalness:.1}),g=new Gt({vertexColors:!0,roughness:.9}),m=new Gt({vertexColors:!0,map:Wf(),roughness:.85}),v=new Gt({vertexColors:!0,roughness:.55,metalness:.2});for(let[_,y]of[[i,p],[s,m],[o,d],[a,g],[l,v]])for(let x=0;x<_.length;x+=400){let T=Xs(_.slice(x,x+400).map(M=>M.index?M.toNonIndexed():M),!1);if(!T)continue;let S=new it(T,y);S.castShadow=!0,S.receiveShadow=!0,h.add(S)}return console.log("town:",f,"buildings"),h}function ll(r,t,e,n){let i=ki(77),s=new Ti(1,1);{let S=s.attributes.position;for(let M=0;M<S.count;M++){let b=.82+.3*Math.sin(S.getX(M)*5.1+S.getY(M)*3.7)*Math.cos(S.getZ(M)*4.3);S.setXYZ(M,S.getX(M)*b,S.getY(M)*b*.85,S.getZ(M)*b)}s.computeVertexNormals()}let o=new di(1,1,8);o.translate(0,.5,0);let a=new Wt(.12,.18,1,6);a.translate(0,.5,0);let l=6e3,c=new xe(s,new Gt({color:16777215,roughness:.9}),l),u=new xe(o,new Gt({color:16777215,roughness:.9}),l),f=new xe(a,new Gt({color:4864556,roughness:.9}),l*2),h=0,p=0,d=0,g=new bt,m=new he,v=new A,_=new A,y=new pt,x=r.width;for(let S=0;S<16e4&&(h<l||p<l);S++){let M=(i()*2-1)*t,b=(i()*2-1)*t;if(Math.hypot(M,b)>t||n(M,b))continue;let w=Math.floor((M+t)/(2*t)*x),I=(Math.floor((b+t)/(2*t)*x)*x+w)*4,N=r.data[I],E=r.data[I+1],O=r.data[I+2];if(!(E>N*1&&E>O*.98&&E<170&&N+E+O<400&&E-O>4))continue;let L=e.height(M,b),k=8+i()*9,K=i()<.35;if(y.setRGB(N/255*1.1,E/255*1.1,O/255).convertSRGBToLinear(),K&&p<l)_.set(M,L+k*.25,b),v.set(k*.2,k*.85,k*.2),g.compose(_,m,v),u.setMatrixAt(p,g),u.setColorAt(p,y.clone().multiplyScalar(.75)),p++;else if(h<l){let ot=2.2+i()*2.8;_.set(M+(i()-.5),L+k*.55,b),v.set(ot,ot*.9,ot),g.compose(_,m,v),c.setMatrixAt(h,g),c.setColorAt(h,y),h++}else continue;d<l*2&&(_.set(M,L,b),v.set(1,k*.5,1),g.compose(_,m,v),f.setMatrixAt(d++,g))}c.count=h,u.count=p,f.count=d;let T=new Ut;for(let S of[c,u,f])S.castShadow=!0,S.receiveShadow=!0,T.add(S);return console.log("trees:",h,"broadleaf",p,"cedar"),T}var Eo=1.55,ul={x0:0+Eo,x1:7.2,z0:-58,z1:62},cl={x0:-14+Eo,x1:-4.2-Eo,z0:-52,z1:50},Zs={x0:7.2,x1:17.4,z0:-10,z1:10};var __=(cl.x0+cl.x1)/2;var Ro={car:21.3,cars:2,front:-30},qf=Ro.car*Ro.cars,y_=Ro.front+qf/2;var _n=15922681;function hl(){return D(16052710,{emissive:16773590,glow:2.6,lamp:!0,rough:.4})}function qe(r,t,e,n,i,s,o,a,l,c){let u=(h,p,d,g)=>{p-h<.01||g-d<.01||(e?C(r,t,n,(d+g)/2,(h+p)/2,l,g-d,p-h,{tile:3.2}):C(r,t,(h+p)/2,(d+g)/2,n,p-h,g-d,l,{tile:3.2}))},f=i;for(let h of[...c].sort((p,d)=>p.a-d.a))u(f,h.a,o,a),u(h.a,h.b,o,o+h.y0),u(h.a,h.b,o+h.y1,a),f=h.b;u(f,s,o,a)}function Gi(r,t,e,n,i,s,o,a,l,c){let u=(i+s)/2,f=s-i,h=a-o,p=(o+a)/2,d=(m,v,_,y,x,T=0)=>{t?C(r,x,e+n*m,p+T,u,y,_,v):C(r,x,u,p+T,e+n*m,v,_,y)};d(-.16,f,h,.02,c),d(-.13,f+.1,.07,.08,l,h/2),d(-.13,f+.1,.07,.08,l,-h/2);let g=m=>{t?C(r,l,e-n*.13,p,u+m,.08,h,.06):C(r,l,u+m,p,e-n*.13,.06,h,.08)};g(-f/2),g(f/2),g(0),d(.06,f+.2,.06,.14,l,-h/2-.04)}function fl(r,t,e,n,i,s,o,a){let l=(f,h)=>{let p=new ne,d=f/2;return p.moveTo(-d,0),p.lineTo(d,0),p.lineTo(d,h-d),p.absarc(0,h-d,d,0,Math.PI,!1),p.closePath(),new we(p,10)},c=new it(l(i+.18,s+.09),a);c.position.set(t+.04,e-.09,n),c.rotation.y=Math.PI/2,r.add(c);let u=new it(l(i,s),o);u.position.set(t+.06,e,n),u.rotation.y=Math.PI/2,r.add(u),C(r,a,t+.07,e+(s-i/2)/2,n,.03,s-i/2,.05),C(r,a,t+.07,e+s*.45,n,.03,.05,i)}function $f(){return St(1024,224,(r,t,e)=>{r.fillStyle="#f6f6f2",r.fillRect(0,0,t,e),r.fillStyle="#1f2226",r.textAlign="center",r.textBaseline="middle",r.font=`800 128px ${Zt}`,r.fillText("\u98DB \u9A28 \u53E4 \u5DDD \u99C5",t/2+40,88),r.font=`600 40px ${Zt}`,r.fillText("H I D A F U R U K A W A   S T A T I O N",t/2+40,182)},{rough:.5,clean:!0})}function Zf(r,t,e,n,i,s,o,a){let l=[[-3.9,-.1],[-3.45,1.35],[-1.9,2.75],[0,3.25],[1.9,2.75],[3.45,1.35],[3.9,-.1]],c=i-n;for(let d=0;d+1<l.length;d++){let[g,m]=l[d],[v,_]=l[d+1],y=v-g,x=_-m,T=Math.hypot(y,x),S=C(r,t,(n+i)/2,o+(m+_)/2+.07,s+(g+v)/2,c,.12,T+.04,{rx:-Math.atan2(x,y)});a&&Math.abs(x/y)<1.2&&C(r,D(_n,{rough:.95}),(n+i)/2,o+(m+_)/2+.22,s+(g+v)/2,c,.2,T,{rx:-Math.atan2(x,y)})}let u=new ne,f=.92;u.moveTo(l[0][0]*f,-.6);for(let[d,g]of l)u.lineTo(d*f,Math.max(-.6,g-.12));u.lineTo(l[l.length-1][0]*f,-.6),u.closePath();let h=new it(new Ve(u,{depth:.2,bevelEnabled:!1}),e);h.rotation.y=Math.PI/2,h.position.set(i-.35,o,s),r.add(h);let p=D(4862756,{rough:.7});for(let d=0;d+1<l.length;d++){let[g,m]=l[d],[v,_]=l[d+1],y=v-g,x=_-m,T=Math.hypot(y,x);C(r,p,i+.02,o+(m+_)/2,s+(g+v)/2,.08,.22,T,{rx:-Math.atan2(x,y)})}}function dl(r,t){let e=t==="winter",{x0:n,x1:i,z0:s,z1:o}=Zs,a=Vn("#bdb4a0"),l=Vn("#efe9d9",{indoor:!0}),c=D(5059878,{rough:.7}),u=D(5916214,{rough:.45,metal:.4}),f=D(2240570,{rough:.06,metal:.5,emissive:16768170,glow:.55,lamp:!0}),h=e?D(_n,{rough:.95}):He("#56766a",10,{roof:!0}),p=e?D(_n,{rough:.95}):He("#4a3a31",10,{roof:!0}),d=D(15987178,{rough:.6}),g=$a(),m=1.2,v=m+4.3,_=.22;Vt(r,Xt("#857f75",!1),n,0,s,i,m,o,2);let y=(R,U)=>({a:R,b:U,y0:1,y1:2.4}),x=[y(-8.9,-6.9),y(-6.2,-4.4),{a:-2.2,b:2.2,y0:0,y1:2.6},y(4.4,6.2),y(6.9,8.9)],T=[y(-8.6,-6.6),{a:-2,b:2,y0:0,y1:2.6},y(5,7)];qe(r,a,!0,i-_/2,s,o,m,v,_,x),qe(r,a,!0,n+_/2,s,o,m,v,_,T),qe(r,a,!1,s+_/2,n+_,i-_,m,v,_,[y(9,11),y(13.5,15.5)]),qe(r,a,!1,o-_/2,n+_,i-_,m,v,_,[{a:13.6,b:15.4,y0:0,y1:2.3}]);for(let R of x)R.y0>0&&Gi(r,!0,i,1,R.a,R.b,m+R.y0,m+R.y1,u,f);for(let R of T)R.y0>0&&Gi(r,!0,n,-1,R.a,R.b,m+R.y0,m+R.y1,u,f);Gi(r,!1,s,-1,9,11,m+1,m+2.4,u,f),Gi(r,!1,s,-1,13.5,15.5,m+1,m+2.4,u,f);for(let R of[s+_+.01,o-_-.01])C(r,l,(n+i)/2,m+2,R,i-n-2*_,4,.02);let S=(R,U,Z,J,tt)=>{if(J-Z<.1)return;let j=R?C(r,g,U+tt*.03,m+.5,(Z+J)/2,.04,1,J-Z):C(r,g,(Z+J)/2,m+.5,U+tt*.03,J-Z,1,.04),ut=j.geometry.attributes.uv,dt=j.geometry.attributes.position;for(let vt=0;vt<ut.count;vt++)ut.setXY(vt,(R?dt.getZ(vt):dt.getX(vt))/.5,dt.getY(vt)/.5);R?C(r,d,U+tt*.06,m+1.02,(Z+J)/2,.08,.07,J-Z):C(r,d,(Z+J)/2,m+1.02,U+tt*.06,J-Z,.07,.08)};for(let[R,U]of[[s,-2.2],[2.2,o]])S(!0,i,R,U,1);S(!1,s,n,i,-1);for(let[R,U]of[[s-.3,-3.1],[3.1,o+.3]])C(r,e?D(_n,{rough:.95}):c,i+.45,m+3.05,(R+U)/2,1,.08,U-R,{rz:-.22}),C(r,c,i+.92,m+2.94,(R+U)/2,.06,.16,U-R);vo(r,h,n-.6,s-.6,i+.6,o+.6,v,3.3,c,.12),Zf(r,h,a,i-5.5,i+.55,0,v,e),fl(r,i-.12,v+.35,-.65,1,1.45,f,d),fl(r,i-.12,v+.35,.65,1,1.45,f,d),C(r,c,i+.03,v-.05,0,.1,.18,7.3);for(let R of[s-.02,o+.02])for(let U of[9.5,15])C(r,f,U,v-.55,R,1.1,.5,.03);let M=3.2,b=i+2.6,w=new Ut,P=Qa(w,a,2*M,3.55,4.3,2.95,1.1,.32);w.position.set(b,m,0),w.rotation.y=Math.PI/2,r.add(w);for(let R of[-1,1]){C(r,a,(i+b)/2,m+1.78,R*(M-.16),b-i,3.55,.32,{tile:1.5});let U=C(r,g,b+.17,m+.55,R*(M-.47),.04,1.1,.95),Z=U.geometry.attributes.uv,J=U.geometry.attributes.position;for(let dt=0;dt<Z.count;dt++)Z.setXY(dt,J.getZ(dt)/.5,J.getY(dt)/.5);C(r,d,b+.2,m+1.12,R*(M-.47),.08,.07,1);let tt=C(r,g,(i+b)/2,m+.55,R*(M+.03),b-i-.1,1.1,.04),j=tt.geometry.attributes.uv,ut=tt.geometry.attributes.position;for(let dt=0;dt<j.count;dt++)j.setXY(dt,ut.getX(dt)/.5,ut.getY(dt)/.5)}C(r,e?D(_n,{rough:.95}):D(7170660,{rough:.8}),(i+b)/2+.1,m+3.62,0,b-i+.4,.14,2*M+.4),C(r,c,b+.27,m+3.55,0,.08,.26,2*M+.4),C(r,D(15328470,{rough:.9}),(i+b)/2,m+3.42,0,b-i,.04,2*M-.6),C(r,hl(),(i+b)/2,m+3.38,0,.5,.04,.5);let I=D(2766144,{rough:.05,metal:.4,opacity:.45});C(r,I,i-.05,m+1.3,0,.03,2.6,4.2),C(r,u,i-.04,m+1.3,0,.06,2.6,.08),C(r,u,i-.04,m+2.6,0,.08,.1,4.4);let N=n+1,E=i-.6,O=o,L=o+12,k=m+3.2,K=(R,U)=>({a:R,b:U,y0:.95,y1:2.25}),ot=[K(12.8,15.4),K(16.4,19.6),{a:20.4,b:21.3,y0:0,y1:2.2}];qe(r,a,!0,E-_/2,O,L,m,k,_,ot),qe(r,a,!0,N+_/2,O,L,m,k,_,[K(14,17)]),qe(r,a,!1,L-_/2,N,E,m,k,_,[K(10.5,13)]);for(let R of ot)R.y0>0&&Gi(r,!0,E,1,R.a,R.b,m+R.y0,m+R.y1,u,f);C(r,D(5980722,{rough:.6}),E+.03,m+1.1,20.85,.06,2.2,.9);for(let[R,U]of[[O,12.8],[15.4,16.4],[19.6,20.4],[21.3,L]])S(!0,E,R,U,1);S(!1,L,N,E,1),vo(r,p,N-.5,O,E+.6,L+.5,k,1.5,c,.1);let nt=new it(new jt(7.2,1.58),$f());nt.position.set(E-1.2,k+2.15,(O+L)/2),nt.rotation.y=Math.PI/2,r.add(nt),C(r,D(9080207,{rough:.5,metal:.5}),E-1.24,k+2.15,(O+L)/2,.05,1.64,7.28);for(let R of[-1,1])C(r,D(7238003,{rough:.5,metal:.5}),E-1.3,k+.8,(O+L)/2+R*2.6,.12,2,.12);let V=St(128,128,(R,U,Z)=>{R.fillStyle="#7a5a44",R.fillRect(0,0,U,Z);for(let J=0;J<4;J++)for(let tt=0;tt<4;tt++)R.fillStyle=`rgba(${(tt*7+J*3)%5*6+100},${70+(tt+J)%3*6},50,.35)`,R.fillRect(tt*32+1,J*32+1,30,30);R.strokeStyle="rgba(30,20,15,.5)",R.lineWidth=1.5;for(let J=0;J<=4;J++)R.beginPath(),R.moveTo(J*32,0),R.lineTo(J*32,Z),R.moveTo(0,J*32),R.lineTo(U,J*32),R.stroke()},{repeat:!0,rough:.4,indoor:!0});Di(r,V,n+_,s+_,i-_,o-_,m+.005,1.2,1),Di(r,V,N+_,O,E-_,L-_,m+.005,1.2,1);let Y=D(15526108,{rough:.9,indoor:!0,side:kn});C(r,Y,(n+i)/2,m+4,(s+o)/2,i-n-.4,.06,o-s-.4),C(r,Y,(N+E)/2,m+2.9,(O+L)/2,E-N-.4,.06,L-O-.2);for(let R of[m+2.35,m+3.5])for(let U of[n+_+.02,i-_-.02])C(r,D(5913899,{rough:.6,indoor:!0}),U,R,(s+o)/2,.03,.08,o-s-.5);let st=hl();for(let R=n+2.2;R<i-1;R+=3)for(let U=s+2.5;U<o-1;U+=4.5)C(r,st,R,m+3.95,U,.16,.05,1.25);let B=-4.6;qe(r,l,!1,B,n+3.4,i-_,m,m+4,.15,[{a:n+5,b:n+7.6,y0:.95,y1:2.2}]),qe(r,l,!0,n+3.4,s+_,B,m,m+4,.15,[]),C(r,D(14209734,{rough:.5,indoor:!0}),n+6.3,m+.95,B+.25,3,.08,.5),C(r,D(2371642,{rough:.05,metal:.4,opacity:.35,indoor:!0}),n+6.3,m+1.6,B,2.6,1.25,.03),C(r,St(256,64,(R,U,Z)=>{R.fillStyle="#22a347",R.fillRect(0,0,U,Z),R.fillStyle="#fff",R.font=`700 34px ${Zt}`,R.textAlign="center",R.textBaseline="middle",R.fillText("\u304D\u3063\u3077\u3046\u308A\u3070",U/2,Z/2+2)},{indoor:!0,glow:.5,clean:!0}),n+6.3,m+2.5,B+.09,1.6,.4,.03),ln(n+3.3,s,i,B+.6,m-.1,m+.1);let Tt=D(9067068,{rough:.5,indoor:!0}),It=D(7830398,{rough:.4,metal:.6,indoor:!0});for(let R of[3.4,6.4])for(let U of[11,14.2]){C(r,Tt,U,m+.44,R,2.6,.06,.45),C(r,Tt,U,m+.72,R+.22,2.6,.45,.05);for(let Z of[-1.1,1.1])C(r,It,U+Z,m+.22,R,.05,.44,.4);ln(U-1.4,R-.35,U+1.4,R+.4,m-.1,m+.1)}let $t=(R,U,Z)=>{C(r,D(Z==="red"?12985902:15263972,{rough:.4,indoor:!0}),R,m+.92,U,.75,1.84,1);let J=St(96,192,(j,ut,dt)=>{j.fillStyle="#f4f4ef",j.fillRect(0,0,ut,dt);for(let vt=0;vt<4;vt++)for(let se=0;se<5;se++)j.fillStyle=["#c33","#258","#e93","#3a5","#ddd","#933"][(vt*2+se)%6],j.fillRect(6+se*17,10+vt*30,12,24);j.fillStyle=Z==="red"?"#c6262e":"#888",j.fillRect(0,130,ut,62)},{glow:.8,clean:!0}),tt=new it(new jt(.95,1.8),J);tt.position.set(R+.38,m+.92,U),tt.rotation.y=Math.PI/2,r.add(tt),ln(R-.4,U-.5,R+.4,U+.5,m-.1,m+.1)};$t(n+.62,4,"red"),$t(n+.62,5.1,"white"),$t(n+.62,6.2,"white"),Yt(n+.4,s+.4,i-.4,o-.2,m),Yt(N+.4,O-.3,E-.4,L-.4,m),Yt(ul.x1-.5,-1.8,n+.6,1.8,m),Yt(i-.6,-2.8,b+.2,2.8,m);let Ae=D(3878695,{rough:.6,metal:.3}),le=D(16183516,{emissive:16769712,glow:2.2,lamp:!0,rough:.5}),Ot=(R,U)=>{C(r,Ae,R,1.05+1.6,U,.14,3.2,.14),C(r,Ae,R,1.05+3.25,U,.5,.08,.5),C(r,le,R,1.05+3.55,U,.38,.52,.38),C(r,Ae,R,1.05+3.86,U,.5,.08,.5),ln(R-.15,U-.15,R+.15,U+.15,1.05-.1,1.05+.1)};for(let[R,U]of[[24,-8],[24,8],[33,-14],[33,14],[42,-4],[42,6]])Ot(R,U);let Bt=D(13115420,{rough:.4}),ee=new it(new Wt(.24,.24,1.15,16),Bt);ee.position.set(b+.7,1.05+.62,4.4),r.add(ee),C(r,Bt,b+.7,1.05+1.27,4.4,.56,.14,.56),C(r,D(2236962),b+.95,1.05+.95,4.4,.02,.04,.22),ln(b+.4,4.1,b+1,4.7,1.05-.1,1.05+.1);let Pt=b+.9,yt=-4.6;for(let[R,U]of[[-.45,-.45],[.45,-.45],[-.45,.45],[.45,.45]])C(r,D(9212564,{rough:.4,metal:.5}),Pt+R,1.05+1.1,yt+U,.06,2.2,.06);if(C(r,D(8225926,{rough:.4,metal:.5}),Pt,1.05+2.25,yt,1,.12,1),C(r,D(10400959,{opacity:.3,rough:.05}),Pt,1.05+1.1,yt,.92,2.1,.92),C(r,D(3836490,{rough:.5}),Pt,1.05+1.1,yt,.25,.4,.2),ln(Pt-.55,yt-.55,Pt+.55,yt+.55,1.05-.1,1.05+.1),Di(r,e?D(15330802,{rough:.9}):Xt("#9a958b"),23.4,-27.5,27.4,30.5,1.05+.012,.9,1),Di(r,e?D(15330802,{rough:.9}):Pi("#8c877e"),27.4,-27.5,51,30.5,1.05+.008,11,2),!e){let R=Xt("#8f8a80",!1);C(r,R,27.45,1.05+.06,1.5,.18,.14,58);let U=D(12433579,{rough:.9}),Z=D(12033354,{rough:.9});for(let _t=-24;_t<=-6;_t+=5.5)C(r,Z,29.9,1.05+.016,_t,5,.004,.12);C(r,Z,32.4,1.05+.016,-15,.12,.004,19);for(let _t=8;_t<=28;_t+=2.6)C(r,U,46,1.05+.016,_t,5,.004,.1);for(let _t of[-26,-12,4,18])C(r,D(2762790,{rough:.6,metal:.3}),27.75,1.05+.014,_t,.4,.01,.9);let J=Xt("#a29d93",!1);for(let _t=-6;_t<=6;_t+=1.6)if(Math.abs(_t)>2.2){let Mn=new it(new Wt(.09,.11,.75,10),J);Mn.position.set(27.2,1.05+.38,_t),r.add(Mn)}let tt=D(7237746,{rough:.6,metal:.3});C(r,tt,28,1.05+1.3,20,.07,2.6,.07);let j=St(128,128,(_t,Mn,js)=>{_t.fillStyle="#c8c2b2",_t.beginPath(),_t.arc(64,64,62,0,7),_t.fill(),_t.fillStyle="#3b6a3c",_t.beginPath(),_t.arc(64,64,50,0,7),_t.fill(),_t.fillStyle="#e8e4d8",_t.font=`bold 34px ${Zt}`,_t.textAlign="center",_t.fillText("\u30D0\u30B9",64,76),Jt(_t,Mn,js,{rust:1,stains:1,seed:5})},{rough:.6}),ut=new it(new pn(.3,20),j);ut.position.set(28,1.05+2.5,20),ut.rotation.y=-Math.PI/2,r.add(ut),C(r,D(14209728,{rough:.7}),28,1.05+1.5,20,.04,.6,.45);let dt=D(5922402,{rough:.5,metal:.5}),vt=D(1842204,{rough:.8}),se=qt(31),$n=[10103332,3162714,13157560,2960685,4876864];for(let _t=0;_t<7;_t++){let Mn=6.6+_t*.62,js=24.4+(se()-.5)*.2,Ul=Math.PI/2+(se()-.5)*.15,Zn=D($n[Math.floor(se()*$n.length)],{rough:.4,metal:.4}),cn=new Ut;cn.position.set(js,1.05,Mn),cn.rotation.y=Ul;for(let Jn of[-.55,.55]){let Sn=new it(new Ai(.32,.025,6,20),vt);Sn.position.set(Jn,.34,0),cn.add(Sn)}let bn=(Jn,Sn,tr,er,Fl)=>{let Ol=Math.hypot(tr-Jn,er-Sn),nr=new it(new Wt(.018,.018,Ol,5),Fl);nr.position.set((Jn+tr)/2,(Sn+er)/2,0),nr.rotation.z=Math.atan2(Jn-tr,er-Sn),cn.add(nr)};bn(-.55,.34,-.05,.36,Zn),bn(-.05,.36,.35,.8,Zn),bn(-.55,.34,-.15,.8,Zn),bn(-.15,.8,.35,.8,Zn),bn(.55,.34,.35,.8,Zn),bn(.35,.8,.3,1,dt),C(cn,vt,-.2,.86,0,.22,.05,.1),C(cn,dt,.3,1,0,.05,.03,.5),r.add(cn)}}let F=Xt("#8f8a80",!1);Vt(r,F,26,1.05,-3.2,36,1.05+.42,-2.9,1),Vt(r,F,26,1.05,2.9,36,1.05+.42,3.2,1),Vt(r,F,26,1.05,-2.9,26.3,1.05+.42,2.9,1),Vt(r,F,35.7,1.05,-2.9,36,1.05+.42,2.9,1),C(r,e?D(_n,{rough:.95}):D(3878436,{rough:1}),31,1.05+.36,0,9.4,.04,5.8,{step:1});{let R=qt(77),U=[D(e?14673644:2242076,{rough:.95,organic:!0}),D(e?15265266:3295780,{rough:.95,organic:!0})],Z=[[],[],[],[]];for(let j=0;j<14;j++){let ut=27.2+R()*7.6,dt=-2.1+R()*4.2;Math.hypot(ut-30.4,dt-.4)<1.1||Xn(Z,R,ut,1.05+.3,dt,.9+R()*.7,.5+R()*.35,.9+R()*.7)}let J=e?[14673644,15002351,15265266,15528180]:[2768928,3691048,4875826,6191676];for(let j=0;j<4;j++)pe(r,Wn(J[j]),Z[j]);let tt=Xt("#7d776d",!1);for(let[j,ut,dt]of[[27.6,1.9,.35],[34.4,-1.8,.42],[32.2,2.2,.28]]){let vt=new it(new mi(dt,0),tt);vt.position.set(j,1.05+.4,ut),vt.scale.set(1.3,.6,1),r.add(vt)}}let G=St(64,128,(R,U,Z)=>{R.fillStyle="#4d3a2e",R.fillRect(0,0,U,Z);let J=qt(23);for(let tt=0;tt<60;tt++){R.fillStyle=`rgba(${J()<.5?"25,18,14":"120,95,75"},${.3+J()*.4})`;let j=J()*U,ut=J()*Z;R.fillRect(j,ut,4+J()*10,6+J()*18)}for(let tt=0;tt<U;tt+=6+J()*6)R.fillStyle="rgba(15,10,8,.6)",R.fillRect(tt,0,1.5,Z)},{repeat:!0,rough:.95}),H=(R,U,Z,J)=>{let tt=new A(U.x-R.x,U.y-R.y,U.z-R.z),j=new Wt(J,Z,tt.length(),9),ut=j.attributes.uv;for(let vt=0;vt<ut.count;vt++)ut.setXY(vt,ut.getX(vt)*2,ut.getY(vt)*tt.length()/1.2);let dt=new it(j,G);dt.position.set((R.x+U.x)/2,(R.y+U.y)/2,(R.z+U.z)/2),dt.quaternion.setFromUnitVectors(new A(0,1,0),tt.normalize()),r.add(dt)},q=[[30.5,1.05+.4,.5,.26],[30.9,1.05+1.8,.2,.23],[30.2,1.05+3.2,-.3,.2],[29.6,1.05+4.6,.1,.17],[30.1,1.05+6,.4,.14],[29.8,1.05+7.4,-.1,.11],[29.9,1.05+8.6,0,.08]];for(let R=0;R+1<q.length;R++){let[U,Z,J,tt]=q[R],[j,ut,dt,vt]=q[R+1];H({x:U,y:Z,z:J},{x:j,y:ut,z:dt},tt,vt)}let z=e?[3424826,3951418,4609610,5596762]:[2900774,3822124,4875828,6060606],ct=[[27.6,1.05+4.4,-1.8,1.5,3],[33,1.05+5.2,1.6,1.4,2],[28.2,1.05+6.3,1.5,1.2,4],[31.8,1.05+6.9,-1.4,1.1,3],[29,1.05+8,-.6,1,5],[30.8,1.05+8.4,.9,.8,5],[29.9,1.05+9.3,0,.75,6]],at=[[],[],[],[]],xt=qt(808);for(let[R,U,Z,J,tt]of ct){let[j,ut,dt]=q[tt],vt={x:(j+R)/2+(xt()-.5)*.4,y:(ut+U)/2+.2,z:(dt+Z)/2+(xt()-.5)*.4};if(H({x:j,y:ut,z:dt},vt,.08,.06),H(vt,{x:R,y:U-.1,z:Z},.06,.04),Xn(at,xt,R,U-.2*J,Z,2.2*J,.5*J,2.2*J),e){let se=new it(new wi(J*.85,8,4),D(_n,{rough:.95}));se.position.set(R,U+.18,Z),se.scale.set(1,.22,1),r.add(se)}}for(let R=0;R<4;R++)pe(r,Wn(z[R],"needle"),at[R]);ln(26,-3.2,36,3.2,1.05-.1,1.05+.1)}var Po=21.3,ae=20.8,Co=Po-ae;var Js="#ea6d16",Dt=[[1.38,.98],[1.44,1.08],[1.465,1.45],[1.47,1.95],[1.462,2.55],[1.44,3],[1.39,3.22],[1.28,3.4],[1.08,3.53],[.7,3.62],[.3,3.66],[0,3.67]];function gl(){let r=0;for(let t=1;t<Dt.length;t++)r+=Math.hypot(Dt[t][0]-Dt[t-1][0],Dt[t][1]-Dt[t-1][1]);return r}function pl(r,t){return St(2048,512,i=>{let s=gl(),o=h=>{let p=0;for(let d=1;d<Dt.length;d++){let[g,m]=Dt[d-1],[v,_]=Dt[d],y=Math.hypot(v-g,_-m);if(h<=_){p+=y*Math.max(0,Math.min(1,(h-m)/(_-m)));break}p+=y}return 512-p/s*512},a=h=>(t?ae-h:h)/ae*2048,l=i.createLinearGradient(0,o(3.3),0,o(1));l.addColorStop(0,"#d6d9db"),l.addColorStop(.45,"#c3c7ca"),l.addColorStop(.55,"#d0d3d6"),l.addColorStop(1,"#a9adb0"),i.fillStyle=l,i.fillRect(0,0,2048,512);for(let h=0;h<2048;h+=6)i.fillStyle="rgba(255,255,255,.10)",i.fillRect(h,o(3),2,o(1.25)-o(3)),i.fillStyle="rgba(0,0,0,.06)",i.fillRect(h+3,o(3),1,o(1.25)-o(3));i.fillStyle="#8f9396",i.fillRect(0,0,2048,o(3.24)),i.fillStyle="#6d7174",i.fillRect(0,o(3.24),2048,3),i.fillStyle=Js,i.fillRect(0,o(1.86),2048,o(1.62)-o(1.86)),i.fillStyle=Js,i.fillRect(0,o(2.92),2048,o(2.86)-o(2.92));let c=h=>{let p=a(h-.65),d=a(h+.65),g=Math.min(p,d),m=Math.max(p,d);i.fillStyle="#b6babd",i.fillRect(g,o(3),m-g,o(1.05)-o(3)),i.strokeStyle="#5d6164",i.lineWidth=3,i.strokeRect(g,o(3),m-g,o(1.05)-o(3)),i.beginPath(),i.moveTo((g+m)/2,o(3)),i.lineTo((g+m)/2,o(1.05)),i.stroke();for(let v of[-1,1]){let _=(g+m)/2+v*(m-g)*.25;i.fillStyle="#1f262b",i.fillRect(_-(m-g)*.17,o(2.75),(m-g)*.34,o(1.85)-o(2.75))}i.fillStyle=Js,i.fillRect(g,o(1.86),m-g,o(1.62)-o(1.86))};c(3.4),c(ae-3.4);let u=(h,p)=>{let d=Math.min(a(h),a(p)),g=Math.max(a(h),a(p));i.fillStyle="#14191d",i.fillRect(d-4,o(2.82)-4,g-d+8,o(1.92)-o(2.82)+8);let m=i.createLinearGradient(0,o(2.8),0,o(1.95));m.addColorStop(0,"#5c6a73"),m.addColorStop(.35,"#26323a"),m.addColorStop(1,"#1a2228"),i.fillStyle=m,i.fillRect(d,o(2.8),g-d,o(1.95)-o(2.8)),i.fillStyle="rgba(255,255,255,.12)",i.fillRect(d,o(2.8),g-d,4)};for(let h=0;h<5;h++){let p=5+h*2.25;u(p,p+1.9)}u(.9,2.3),u(ae-2.3,ae-.9),i.fillStyle="#2b2f33",i.font=`600 22px ${Zt}`,i.textBaseline="middle",i.fillText(r==="front"?"\u30AD\u30CF25-1012":"\u30AD\u30CF25-1512",a(t?ae-5.6:5.6)-40,o(1.4)),i.fillStyle="#e8e2c8",i.fillRect(a(t?ae-6.8:6.8)-30,o(2.55),60,22),i.fillStyle="#1d4f9c",i.font=`700 15px ${Zt}`,i.fillText("\u30EF\u30F3\u30DE\u30F3",a(t?ae-6.8:6.8)-28,o(2.55)+11);let f=i.createLinearGradient(0,o(1.5),0,o(.98));f.addColorStop(0,"rgba(80,70,60,0)"),f.addColorStop(1,"rgba(70,60,50,.35)"),i.fillStyle=f,i.fillRect(0,o(1.5),2048,o(.98)-o(1.5)),i.fillStyle="rgba(90,80,70,.10)",i.fillRect(0,0,2048,512),Jt(i,2048,512,{streaks:1.2,stains:1,rust:.3,seed:66})},{rough:.6,metal:.35,clean:!0})}function Jf(){return St(512,512,(r,t,e)=>{let n=o=>(o/2.94+.5)*t,i=o=>e-(o-.95)/2.75*e;r.fillStyle="#c9cdd0",r.fillRect(0,0,t,e),r.fillStyle="#15191c",r.beginPath(),r.moveTo(n(-1.36),i(1.98)),r.lineTo(n(1.36),i(1.98)),r.lineTo(n(1.3),i(3.18)),r.lineTo(n(-1.3),i(3.18)),r.closePath(),r.fill();for(let[o,a]of[[-1.25,-.47],[.47,1.25]]){let l=r.createLinearGradient(0,i(3.1),0,i(2.1));l.addColorStop(0,"#6b7a84"),l.addColorStop(.5,"#2a363e"),l.addColorStop(1,"#1b2329"),r.fillStyle=l,r.fillRect(n(o),i(3.08),n(a)-n(o),i(2.12)-i(3.08))}r.fillStyle="#bfc3c6",r.fillRect(n(-.4),i(3.15),n(.4)-n(-.4),i(1)-i(3.15)),r.strokeStyle="#4f5357",r.lineWidth=3,r.strokeRect(n(-.4),i(3.15),n(.4)-n(-.4),i(1)-i(3.15)),r.fillStyle="#1d252b",r.fillRect(n(-.3),i(3),n(.3)-n(-.3),i(2.2)-i(3)),r.fillStyle=Js,r.fillRect(0,i(1.9),t,i(1.62)-i(1.9)),r.fillStyle="#2a2d30";for(let o of[-1,1])r.fillRect(n(o*1.05)-26,i(1.5)-14,52,28);r.fillStyle="#111",r.font=`700 26px ${Zt}`,r.textAlign="center",r.fillText("\u666E\u901A",n(0),i(3.35));let s=r.createLinearGradient(0,i(1.6),0,i(.95));s.addColorStop(0,"rgba(60,50,40,0)"),s.addColorStop(1,"rgba(60,50,40,.4)"),r.fillStyle=s,r.fillRect(0,i(1.6),t,i(.95)-i(1.6)),Jt(r,t,e,{streaks:1,stains:1,seed:67})},{rough:.55,metal:.4,clean:!0})}function Kf(r,t,e,n,i){let s=gl(),o=[],a=[],l=[],c=[],u=[],f=[],h=[],p=0;h.push({x:Dt[0][0],y:Dt[0][1],s:0});for(let m=1;m<Dt.length;m++)p+=Math.hypot(Dt[m][0]-Dt[m-1][0],Dt[m][1]-Dt[m-1][1]),h.push({x:Dt[m][0],y:Dt[m][1],s:p});let d=12;for(let m of[1,-1])for(let v=0;v+1<h.length;v++){let _=h[v],y=h[v+1],x=_.y>=3.22;for(let T=0;T<d;T++){let S=n+(i-n)*T/d,M=n+(i-n)*(T+1)/d,b=[[_,S],[y,S],[y,M],[_,M]],w=m>0?[0,1,2,0,2,3]:[0,2,1,0,3,2];for(let P of w){let[I,N]=b[P],E=x?a:m>0?o:u,O=x?c:m>0?l:f;E.push(m*I.x,I.y,N);let L=(N-n)/(i-n);O.push(x||m<0?L:1-L,I.s/s)}}}let g=(m,v,_)=>{let y=new At;return y.setAttribute("position",new lt(m,3)),y.setAttribute("uv",new lt(v,2)),y.computeVertexNormals(),new it(y,_)};return[g(o,l,r),g(u,f,t),g(a,c,e)]}function Qf(r=0){let t=new ne;t.moveTo(-(Dt[0][0]-r),Dt[0][1]);for(let[e,n]of Dt)t.lineTo(-(e-r),n-r*.3);for(let e=Dt.length-2;e>=0;e--)t.lineTo(Dt[e][0]-r,Dt[e][1]-r*.3);return t.closePath(),t}function Ft(r,t,e,n,i,s,o,a){let l=new it(new Mt(s,o,a),t);return l.position.set(e,n,i),r.add(l),l}function Pe(r,t,e,n,i,s,o,a,l=14){let c=new it(new Wt(s,s,o,l),t);return a==="x"?c.rotation.z=Math.PI/2:a==="z"&&(c.rotation.x=Math.PI/2),c.position.set(e,n,i),r.add(c),c}function ml(r,t){let e=D(2960169,{rough:.6,metal:.5}),n=D(3814448,{rough:.4,metal:.7}),i=D(10131606,{rough:.25,metal:.9}),s=D(4867908,{rough:.5,metal:.5}),o=D(13148702,{rough:.5});for(let a of[-1,1]){Ft(r,e,a*1.02,.62,t,.14,.22,2.6),Ft(r,e,a*1.02,.48,t,.12,.12,1.2);for(let l of[-1.05,1.05])Ft(r,e,a*1.02,.46,t+l,.2,.24,.36),Pe(r,s,a*1.02,.66,t+l,.09,.22,"y",10),Pe(r,n,a*.72,.43,t+l,.43,.1,"x",20),Pe(r,i,a*.7,.43,t+l,.43,.05,"x",20),Pe(r,o,a*1.14,.46,t+l,.07,.04,"x",10)}for(let a of[-1.05,1.05])Pe(r,e,0,.43,t+a,.08,1.5,"x",10);Ft(r,e,0,.78,t,2,.16,.5),Ft(r,D(1907739,{rough:.7}),0,.95,t,2.2,.14,2.8)}function jf(r,t,e){let n=D(2763048,{rough:.7,metal:.3}),i=D(6119264,{rough:.6,metal:.4}),s=D(1579290,{rough:.8});Ft(r,s,0,.96,t+e/2,2.6,.12,e-6.4),Ft(r,n,.1,.7,t+e*.45,1.3,.62,3.2),Ft(r,i,-.55,.72,t+e*.62,.9,.5,2.2),Pe(r,n,.85,.74,t+e*.32,.34,2.6,"z",16);for(let[o,a,l,c]of[[-.95,.3,.5,1.2],[.95,.55,.4,1],[-.9,.7,.5,.9],[.9,.78,.5,1.4]])Ft(r,i,o,.74,t+e*a,l,.42,c);Ft(r,D(4013888,{rough:.6}),-.7,.68,t+e*.36,1,.5,1.6);for(let o=0;o<8;o++)Ft(r,s,-.7,.68,t+e*.36-.7+o*.2,1.02,.42,.04)}function td(r,t,e){let n=D(12172736,{rough:.45,metal:.6}),i=D(4869713,{rough:.6,metal:.4}),s=D(2829615,{rough:.6});for(let o of[t+e*.3,t+e*.7]){Ft(r,n,0,3.78,o,1.9,.26,2.4);for(let a=-4;a<=4;a++)Ft(r,i,0,3.92,o+a*.24,1.6,.02,.1);for(let a of[-1,1])Pe(r,i,a*.5,3.93,o,.32,.04,"y",16)}Pe(r,s,.35,3.86,t+e*.45,.12,.4,"y",10),Pe(r,i,-.35,3.74,t+e*.45,.45,.1,"y",18),Ft(r,s,0,3.8,t+1.6,.06,.3,.5),Ft(r,s,.5,3.74,t+2.6,.25,.12,.6);for(let o of[-1,1])Ft(r,D(8093570,{rough:.5,metal:.6}),o*1.4,3.24,t+e/2,.05,.05,e)}function ed(r,t,e,n,i){let s=pl(i===0?"front":"rear",!1),o=pl(i===0?"front":"rear",!0),a=D(7105126,{rough:.75,metal:.2});for(let u of Kf(o,s,a,t,t+ae))r.add(u);let l=Jf(),c=D(11843771,{rough:.45,metal:.6});for(let[u,f,h]of[[t,e,-1],[t+ae,n,1]]){let p=new it(new we(Qf(0),8),f?l:c),d=p.geometry.attributes.position,g=p.geometry.attributes.uv;for(let m=0;m<d.count;m++)g.setXY(m,d.getX(m)/2.94+.5,(d.getY(m)-.95)/2.75);if(p.position.z=u,h<0&&(p.rotation.y=Math.PI),h<0)for(let m=0;m<d.count;m++)g.setX(m,1-g.getX(m));if(r.add(p),f){let m=D(16775400,{emissive:16774104,glow:5}),v=D(5901581,{emissive:16722452,glow:3}),_=h<0;for(let T of[-1,1])Pe(r,_?m:D(14276300,{rough:.2,metal:.5}),T*1.05,3.32,u+h*.03,.11,.06,"z",16),Ft(r,_?D(3870736,{rough:.3}):v,T*1.05,1.5,u+h*.03,.34,.17,.05),Ft(r,D(1118481),T*.86,2.15,u+h*.03,.03,.5,.02).rotation.z=T*.4;let y=D(3092787,{rough:.6,metal:.4}),x=new it(new Mt(2.5,.55,.12),y);x.position.set(0,.55,u+h*.35),x.rotation.x=h*.35,r.add(x);for(let T of[-1,1]){let S=new it(new Mt(.9,.55,.12),y);S.position.set(T*1,.55,u+h*.2),S.rotation.y=T*h*.5,r.add(S)}Ft(r,D(3947064,{rough:.5,metal:.6}),0,.82,u+h*.45,.3,.22,.5),Ft(r,D(7040366,{rough:.4,metal:.7}),0,1.02,u+h*.08,1,.05,.18);for(let T of[-1,1])Ft(r,D(14014424,{rough:.3,metal:.8}),T*.55,2.1,u+h*.06,.03,.9,.03)}else Ft(r,D(1974048,{rough:.9}),0,2.05,u+h*Co/2,1.2,2.2,Co+.02)}td(r,t,ae),jf(r,t,ae),ml(r,t+3.2),ml(r,t+ae-3.2)}var Io=2,A_=Io*Po;function xl(){let r=new Ut;for(let t=0;t<Io;t++)ed(r,t*Po+Co/2,t===0,t===Io-1,t);return r}var vl=r=>r.traverse(t=>{t instanceof it&&(t.castShadow=!0,t.receiveShadow=!0)});function nd(r,t,e,n){let i=n-e,s=(e+n)/2,o=D(8219744,{map:"ballast_light",rough:.95});C(r,o,t,-.07,s,3,.14,i,{tile:1.2,step:4}),C(r,o,t,-.12,s,3.8,.08,i,{tile:1.2,step:4});let a=D(7226416,{rough:.75,metal:.3}),l=D(12894910,{rough:.2,metal:.95});for(let h of[-1,1]){let p=t+h*.5335;C(r,a,p,.035,s,.13,.03,i,{step:8}),C(r,a,p,.09,s,.03,.08,i,{step:8}),C(r,l,p,Oi-.017,s,.066,.034,i,{step:8})}{let h=new Mt(.16,.06,.12),p=[];for(let d=Math.max(e,-110)+.3;d<Math.min(n,70);d+=.6)for(let g of[-.62,-.45,.45,.62])p.push(Ie(h,t+g,.03,d));pe(r,D(4862758,{rough:.85,metal:.3}),p)}let c=Math.floor(i/.6),u=new xe(new Mt(2,.12,.24),Xt("#504842",!1),c),f=new bt;for(let h=0;h<c;h++)f.makeTranslation(t,-.04,e+.3+h*.6),u.setMatrixAt(h,f);u.receiveShadow=!0,r.add(u)}function _l(r,t,e,n,i,s){let o=Pi("#d2c8b6"),a=Xt("#8e8a83");Vt(r,a,t,0,n,e,rt-.1,i,2);let l=.1,c=s.includes(t)?t-l:t,u=s.includes(e)?e+l:e;C(r,o,(c+u)/2,rt-.05,(n+i)/2,u-c,.1,i-n,{tile:5.5,step:1.6});let f=D(12894390,{rough:.9}),h=St(64,256,(p,d,g)=>{p.fillStyle="#b09848",p.fillRect(0,0,d,g);let m=qt(77);for(let v=0;v<g;v+=16)p.fillStyle="rgba(40,35,25,.35)",p.fillRect(0,v,d,1);for(let v=0;v<40;v++)p.fillStyle=m()<.6?`rgba(60,50,35,${.15+m()*.25})`:`rgba(220,210,180,${.15+m()*.2})`,p.fillRect(m()*d,m()*g,4+m()*20,3+m()*14);Jt(p,d,g,{stains:1.5,gum:.8,seed:81})},{repeat:!0,rough:.85});for(let p of s){let d=p===t?1:-1,g=p===t?c:u;C(r,f,g+d*.12,rt+.004,(n+i)/2,.24,.01,i-n,{step:4}),C(r,h,g+d*.85,rt+.007,(n+i)/2,.22,.012,i-n,{step:4,tile:1.2})}}function id(r,t,e,n){let i=Xt("#7c7871",!1),s=D(1446671,{rough:.7}),o=n-e,a=(e+n)/2;C(r,s,t,-.07,a,1.1,.04,o,{step:4});for(let c of[-1,1])C(r,i,t+c*.62,-.02,a,.16,.24,o,{tile:2,step:4});let l=Xt("#8a857c",!1);for(let c=e+1;c<n;c+=2.2)C(r,l,t,.06,c,1.36,.08,.32)}function yl(r,t,e,n,i,s,o,a){let l=an("#6d7678"),c=D(5911586,{rough:.9});for(let f of s)for(let h=n+1.5;h<=i-1.4;h+=6.5)C(r,l,f,(rt+o)/2,h,.18,o-rt,.18),C(r,c,f,rt+.18,h,.2,.36,.2),C(r,D(4078133,{rough:.9}),f,rt+.03,h,.32,.06,.32);for(let f=n+1.5;f<=i-1.4;f+=6.5)C(r,l,(t+e)/2,o-.1,f,e-t,.18,.12);C(r,a,(t+e)/2,o+.05,(n+i)/2,e-t,.07,i-n,{tile:1.6,step:2,rz:.04}),C(r,D(14473938,{rough:.8}),(t+e)/2,o-.02,(n+i)/2,e-t-.1,.02,i-n-.1,{step:2});let u=D(16052710,{emissive:16773590,glow:2.2,lamp:!0});for(let f=n+2;f<i-1;f+=4)C(r,u,(t+e)/2,o-.08,f,.12,.05,1.2)}function Ml(r,t,e,n,i,s,o,a){let l=Math.round((i-s)/.17),c=(n-e)/l,u=(i-s)/l;for(let p=0;p<l;p++)C(r,a,t,i-u*p-.085,e+c*(p+.5),o,.17,Math.abs(c)+.01);let f=Math.hypot(n-e,i-s),h=Math.atan2(i-s,Math.abs(n-e))*Math.sign(n-e);C(r,a,t,(i+s)/2-.3,(e+n)/2,o,.18,f,{rx:h})}function sd(r){let t=He("#ded8c6",14),e=an("#4a4f52"),n=D(9213070,{opacity:.45,rough:.2,metal:.1}),i=He("#5f6b66",10,{roof:!0}),s=Ja("#5b4636","#cdbf9f"),o=W.v0+.6,a=ht.v1-1.2,l=xn-1.4,c=xn+1.4;Vt(r,e,o,et-.5,l,a,et-.12,c),Vt(r,s,o,et-.12,l+.05,a,et,c-.05,.9);let u=et+2.6;for(let p of[l,c]){Vt(r,t,o,et,p-.04,a,et+1.1,p+.04,1.5),Vt(r,t,o,et+2.15,p-.04,a,u,p+.04,1.5),C(r,n,(o+a)/2,et+1.62,p,a-o,1.05,.02);for(let d=o;d<=a+.01;d+=1.6)C(r,e,d,et+1.62,p,.06,1.05,.08)}for(let p of[o,a])Vt(r,t,p-.04,et,l,p+.04,u,c,1.5);C(r,i,(o+a)/2,u+.06,xn,a-o+.5,.1,3.3,{tile:1.6});for(let p of[W.v1-.4,(_e+Xe)/2,ht.v0+.4])for(let d of[l+.2,c-.2])C(r,e,p,(et-.5)/2,d,.25,et-.5,.25);let f=(p,d)=>St(256,64,(g,m,v)=>{g.fillStyle="#1f2a36",g.fillRect(0,0,m,v),g.fillStyle="#fff",g.font=`700 30px ${Zt}`,g.textBaseline="middle",g.fillText(p,14,32),g.font=`500 20px ${Zt}`,g.fillText(d,110,34)},{glow:.7,clean:!0});for(let[p,d,g]of[[W.v0+1.6,"1","\u5BCC\u5C71\u65B9\u9762 \u2193"],[ht.v1-2,"2\u30FB3","\u9AD8\u5C71\u65B9\u9762 \u2193"]]){let m=new it(new jt(1.4,.35),f(d,g));m.position.set(p,et+2.3,l+.05),m.rotation.y=Math.PI,r.add(m)}let h=Xt("#a8a59e",!1);for(let p of[W.v0+1.6,ht.v1-2]){Ml(r,p,l,l-8.2,et,rt,1.8,h);let d=Math.hypot(8.2,et-rt),g=Math.atan2(et-rt,8.2);for(let m of[-1,1])C(r,t,p+m*.95,(et+rt)/2+.6,l-4.1,.06,1.2,d,{rx:-g});C(r,i,p,(et+rt)/2+2.4,l-4.1,2.4,.08,d,{rx:-g})}}function rd(r){let t=an("#6d7f7c"),e=D(8223348,{map:"asphalt_02",rough:.9}),n=D(11911099,{rough:.5,metal:.3}),i=St(64,64,(x,T,S)=>{x.clearRect(0,0,T,S),x.strokeStyle="rgba(80,96,94,1)",x.lineWidth=2.4;for(let M=-T;M<T*2;M+=12)x.beginPath(),x.moveTo(M,0),x.lineTo(M+S,S),x.stroke(),x.beginPath(),x.moveTo(M,S),x.lineTo(M+S,0),x.stroke()},{repeat:!0});i.transparent=!0,i.alphaTest=.3,i.side=nn;let s=te.u,o=2.6,{v0:a,v1:l}=te;Vt(r,t,a,et-.9,s-o/2,l,et-.12,s+o/2),Vt(r,e,a,et-.12,s-o/2+.05,l,et,s+o/2-.05,2);for(let x of[a+.4,(_e+Xe)/2+.3,(ht.v0+ht.v1)/2,Ct+2.6,l-.4])C(r,t,x,(et-.9)/2,s,.45,et-.9,1.4);let c=(x,T,S)=>{let M=Math.hypot(T.x-x.x,T.y-x.y,T.z-x.z),b=new Ut;C(b,n,0,.35,0,M,.7,.04,{tile:2}),C(b,t,0,S,0,M,.06,.1);let w=C(b,i,0,(S+.7)/2,0,M,S-.7,.01),P=w.geometry.attributes.uv,I=w.geometry.attributes.position;for(let N=0;N<P.count;N++)P.setXY(N,I.getX(N)/.3,I.getY(N)/.3);for(let N=-M/2;N<=M/2+.01;N+=2)C(b,t,N,S/2,0,.07,S,.07);b.position.set((x.x+T.x)/2,(x.y+T.y)/2,(x.z+T.z)/2),b.rotation.order="YZX",b.rotation.y=Math.atan2(-(T.z-x.z),T.x-x.x),b.rotation.z=Math.atan2(T.y-x.y,Math.hypot(T.x-x.x,T.z-x.z)),r.add(b)};for(let x of[-1,1])c({x:a,y:et,z:s+x*(o/2-.05)},{x:l,y:et,z:s+x*(o/2-.05)},1.25);let u=Xt("#9d9a93",!1),f=a-1.3;Vt(r,e,f-1.3,et-.12,s-o/2,a,et,s+o/2,2),Ml(r,f,s-o/2,s-o/2-10,et,0,2.2,u);let h=29,p=Math.atan2(et,h);C(r,e,f,et/2-.06,s+o/2+h/2,2.2,.12,Math.hypot(h,et),{rx:p,tile:2});for(let x of[-1,1])c({x:f+x*1.1,y:et,z:s+o/2},{x:f+x*1.1,y:0,z:s+o/2+h},1.2),c({x:f+x*1.1,y:et,z:s-o/2},{x:f+x*1.1,y:0,z:s-o/2-10},1.2);for(let x=1;x<5;x++)C(r,t,f,et*(1-x/5)/2,s+o/2+h*x/5,.3,et*(1-x/5),.3);let d=et/2,g=l,m=l+9.5,v=m+1.6,_=v+9.5,y=(x,T,S,M)=>{let b=Math.round((S-M)/.17),w=(T-x)/b,P=(S-M)/b;for(let I=0;I<b;I++)C(r,u,x+w*(I+.5),S-P*I-.085,s,Math.abs(w)+.01,.17,2.2)};y(g,m,et,d),Vt(r,u,m,d-.2,s-1.1,v,d,s+1.1),y(v,_,d,0);for(let x of[-1,1])c({x:g,y:et,z:s+x*1.1},{x:m,y:d,z:s+x*1.1},1.2),c({x:v,y:d,z:s+x*1.1},{x:_,y:0,z:s+x*1.1},1.2);C(r,t,(m+v)/2,(d-.2)/2,s,.4,d-.2,1.4)}function od(){return St(1024,448,(r,t,e)=>{r.fillStyle="#fbfbf8",r.fillRect(0,0,t,e),r.fillStyle="#e8701a",r.fillRect(0,0,t,22),r.fillStyle="#1d1d1d",r.textAlign="center",r.textBaseline="middle",r.font=`700 150px ${Zt}`,r.fillText("\u3072\u3060\u3075\u308B\u304B\u308F",t/2,140),r.font=`500 56px ${Zt}`,r.fillText("\u98DB\u9A52\u53E4\u5DDD",t/2,250),r.font=`400 40px ${Zt}`,r.fillText("Hida-Furukawa",t/2,305),r.fillStyle="#e8701a",r.fillRect(0,340,t,62),r.fillStyle="#fff",r.font=`600 38px ${Zt}`,r.textAlign="left",r.fillText("\u25C0 \u3059\u304E\u3055\u304D",24,372),r.textAlign="right",r.fillText("\u3072\u3060\u3053\u304F\u3075 \u25B6",t-24,372)},{rough:.5,clean:!0})}function Lo(){let r=So(),t=xl();return t.position.set(_e,Oi,ad),r.add(t),vl(r),r}var ad=-32;function ld(r){let t=qt(911),e=Xt("#a29f98",!1),n=D(6119780,{rough:.5,metal:.5}),i=D(9067072,{rough:.4}),s=D(2500907,{rough:.6,metal:.3}),o=[],a=[],l=[],c=[],u=[],f=new Wt(.12,.17,1,8),h=new Mt(1,1,1);for(let M=-260;M<=150;M+=27+t()*8){let b=10.2+t()*1.2,w=Ct+2.6+(t()-.5)*.3,P=(t()-.5)*.03;a.push(Ie(f,w,b/2,M,1,b,1,0,P));let I=[b-.5,b-1.4,...t()<.5?[b-2.6]:[]];for(let N of I){let E=N===b-.5?1.6:1.1;l.push(Ie(h,w,N,M,E,.08,.08));for(let O of[-E/2+.1,-.2,.2,E/2-.1])c.push(Ie(f,w+O,N+.1,M,.4,.14,.4))}t()<.3&&(l.push(Ie(new Wt(.3,.3,.9,10),w-.4,b-3.6,M+.3)),l.push(Ie(h,w-.25,b-3.6,M+.3,.2,.06,.06))),o.push({u:M,top:b,arms:I})}pe(r,e,a),pe(r,n,l),pe(r,i,c);let p=new Wt(.013,.013,1,4,1,!0);for(let M=0;M+1<o.length;M++){let b=o[M],w=o[M+1],P=Math.min(b.arms.length,w.arms.length);for(let I=0;I<P;I++)for(let N of[-.55,-.2,.2,.55]){let E=w.u-b.u,O=.25+E*.012+t()*.1,L=10,k=Ct+2.6+N,K=new A(k,b.arms[I]+.18,b.u);for(let ot=1;ot<=L;ot++){let nt=ot/L,V=b.arms[I]+(w.arms[I]-b.arms[I])*nt+.18-4*O*nt*(1-nt),Y=new A(k,V,b.u+E*nt),st=Y.clone().sub(K),B=st.length(),Tt=new it(p);Tt.position.copy(K).add(Y).multiplyScalar(.5),Tt.quaternion.setFromUnitVectors(new A(0,1,0),st.normalize()),Tt.scale.set(1,B,1),Tt.updateMatrix(),u.push(p.clone().applyMatrix4(Tt.matrix)),K=Y}}}pe(r,s,u);let d=an("#9aa0a0"),g=Xt("#9c978e",!1);for(let[M,b]of[[Ct+2,-58],[Ct+2,-12],[Ct+2.1,36],[W.v0-.6,-80],[ht.v1+.9,-76]]){let w=.7+t()*.5,P=1.1+t()*.5;C(r,g,M,.08,b,w+.3,.16,.8),C(r,d,M,.16+P/2,b,w,P,.55,{ry:(t()-.5)*.04}),C(r,n,M,.2+P,b,w+.08,.05,.62)}let m=D(6972765,{rough:.9}),v=[];for(let M=-240;M<140;M+=1)t()<.03||v.push(Ie(h,Ct+1.85+(t()-.5)*.03,.06+(t()-.5)*.02,M+.5,.32,.12,.97,(t()-.5)*.02,(t()-.5)*.03));pe(r,m,v);let _=D(15263454,{rough:.6});for(let M of[-140,-96,-40,60,110])C(r,n,Ct+2.3,.7,M,.06,1.4,.06),C(r,_,Ct+2.3,1.35,M,.04,.35,.45);let y=[[],[],[],[]],x=new At;x.setAttribute("position",new lt([-.5,0,0,.5,0,0,0,1,0],3)),x.setAttribute("normal",new lt([0,.3,1,0,.3,1,0,.3,1],3));for(let M=0;M<1400;M++){let b=-200+t()*320,w=t(),P=w<.3?Ct+1.6+t()*.6:w<.45?_e-1.9-t()*.3:w<.6?Ct+3+t()*.6:w<.8?[_e,Xe,Ct][Math.floor(t()*3)]+(t()<.5?-1:1)*(.75+t()*.5):(_e+Xe)/2+(t()<.5?-1:1)*(.75+t()*.15),I=w>=.6,N=I?.07+t()*.13:.12+t()*.28,E=I?5+Math.floor(t()*6):8+Math.floor(t()*10),O=t()<.35;for(let L=0;L<E;L++){let k=t()*6.283,K=(t()-.2)*.7;y[O?3:Math.floor(t()*3)].push(Ie(x,P+(t()-.5)*.16,-.01,b+(t()-.5)*.16,.03+t()*.03,N*(.6+t()*.7),1,k,0,K))}}let T=[[],[],[],[]];for(let M=-160;M<90;M+=1.6+t()*2.4){if(t()<.2||M>-64&&M<-45)continue;let b=t()<.06;Xn(T,t,Ct+4.6+t()*2,.5,M,b?2.6+t()*1.2:1.2+t()*1.2,b?3+t()*1.5:.5+t()*.9,b?2.6+t():1.3+t()*1.2)}let S=[2637856,3428394,4482610,5798972];for(let M=0;M<4;M++)pe(r,Wn(S[M]),T[M]),pe(r,D([4016672,5595178,6975026,9074256][M],{rough:.95,organic:!0,side:nn}),y[M])}function cd(r,t){let e=(d,g)=>{let m=We(d,g);return t.height(m.x,m.z)},n=qt(4242),i=-62,s=-47,o=26.5,a=36.5,l=Math.min(e(i,o),e(s,a),e(i,a),e(s,o)),c=Vn("#cdc8bb"),u=D(2764337,{rough:.15,metal:.4}),f=D(5591114,{rough:.6}),h=l+6.6;Vt(r,c,o,l-1.2,i,a,h,s,1.5),ja(r,He("#4a4d4f",10,{roof:!0}),(o+a)/2,h,(i+s)/2,a-o+1.2,s-i+1.2,2.6,{under:c,overhang:.6}),C(r,D(8223348,{rough:.9}),(o+a)/2,l+.35,(i+s)/2,a-o+.06,.7,s-i+.06);for(let d of[1.1,3.9])for(let g=i+1.2;g<s-1;g+=2.6)C(r,u,o-.02,l+d+.65,g+.6,.03,1.3,1.2),C(r,f,o-.06,l+d-.02,g+.6,.1,.06,1.35);for(let d of[1.1,3.9])for(let g of[o+2.2,a-2.2])C(r,u,g,l+d+.65,i-.02,1.3,1.3,.03),C(r,f,g,l+d-.02,i-.06,1.45,.06,.1);C(r,D(3948353,{rough:.5,metal:.3}),o-.55,h-.05,(i+s)/2,.14,.12,s-i+1.2);for(let d of[i+.3,s-.3])C(r,D(3948353,{rough:.5,metal:.3}),o-.5,l+3.2,d,.08,6.6,.08);{let d=[[],[],[],[]],v=e(-64.5,24.6),_=D(4864558,{rough:.9});C(r,_,24.6,v+1.4,-64.5,.25,2.8,.25,{rz:.05}),Xn(d,n,24.6,v+1.8,-64.5,4.2,4.2,4);let y=[2769440,3559978,4614706,5930556];for(let x=0;x<4;x++)pe(r,Wn(y[x]),d[x])}let p=[15921904,15263974,10396584,2829616,7041400,8006182,3099242,14209212];{let d=Pi("#6a665f"),g=28.5,m=60,v=-80,_=80,y=new jt(m-g,_-v,14,23);y.rotateX(-Math.PI/2);let x=y.attributes.position,T=y.attributes.uv;for(let S=0;S<x.count;S++){let M=(v+_)/2+x.getZ(S),b=(g+m)/2+x.getX(S);x.setXYZ(S,b,e(M,b)+.04,M),T.setXY(S,b/5,M/5)}y.computeVertexNormals(),r.add(new it(y,d))}for(let d=0;d<3;d++)for(let g=0;g<12;g++){if(n()<.3)continue;let m=36+d*7,v=-42+g*2.6+(n()-.5)*.3,_=e(v,m),y=D(p[Math.floor(n()*p.length)],{rough:.3,metal:.5}),x=D(1909544,{rough:.1,metal:.5});C(r,y,m,_+.55,v,4.2,.7,1.7,{ry:Math.PI/2+(n()-.5)*.08}),C(r,x,m,_+1.15,v-.2,2.2,.55,1.55,{ry:Math.PI/2}),C(r,y,m,_+1.45,v-.2,2,.06,1.5,{ry:Math.PI/2})}}function ud(r){let t=an("#5f6568"),e=D(2829873,{rough:.5,metal:.4}),n=D(16184298,{emissive:16774370,glow:2.4,lamp:!0,rough:.3}),i=(h,p,d)=>{C(r,t,h,rt+2.4,p,.12,4.8,.12),C(r,t,h+d*.35,rt+4.75,p,.8,.07,.1),C(r,e,h+d*.7,rt+4.68,p,.42,.1,.2),C(r,n,h+d*.7,rt+4.62,p,.36,.02,.15)};for(let h of[-66,-54,-42,-30,30,44,58])i(W.v0+.45,h,1);for(let h of[-66,-54,-42,-30,-18,32])i((ht.v0+ht.v1)/2,h,1);let s=St(64,64,(h,p,d)=>{h.clearRect(0,0,p,d),h.fillStyle="#e8e4d8",h.beginPath(),h.moveTo(4,60),h.lineTo(60,60),h.lineTo(32,8),h.closePath(),h.fill(),h.fillStyle="#2a6fb0",h.font="bold 26px sans-serif",h.textAlign="center",h.fillText("1",32,52)},{clean:!0});s.transparent=!0,s.alphaTest=.4;for(let[h,p]of[[W.v1-1.45,[-50,-29,-8,13]],[ht.v0+1.45,[-50,-29,-8,13]],[ht.v1-1.45,[-50,-29,-8,13]]])for(let d of p){let g=new it(new jt(.5,.5),s);g.rotation.x=-Math.PI/2,g.position.set(h,rt+.012,d),r.add(g)}let o=(h,p)=>{for(let d=0;d<3;d++)C(r,D([3960476,5212746,9080723][d],{rough:.4,metal:.2}),h,rt+.45,p+d*.48,.4,.9,.42),C(r,e,h-.21,rt+.75,p+d*.48,.02,.08,.22)};o(W.v0+.5,-21),o((ht.v0+ht.v1)/2+.9,-3);for(let[h,p]of[[W.v0+.3,-12],[(ht.v0+ht.v1)/2,6]])C(r,D(12592671,{rough:.4}),h,rt+.55,p,.3,.9,.35);let a=St(512,192,(h,p,d)=>{h.fillStyle="#d8d3c6",h.fillRect(0,0,p,d);let g=["#c43c2a","#2f5d8a","#e0a32a","#3f7a4a","#8a5a9a"];for(let m=0;m<5;m++){let v=10+m*100;h.fillStyle="#fbfaf6",h.fillRect(v,14,88,164),h.fillStyle=g[m],h.fillRect(v+6,20,76,90),h.fillStyle="rgba(255,255,255,.85)",h.fillRect(v+12,30,40,8),h.fillRect(v+12,44,56,5),h.fillStyle="#333";for(let _=0;_<5;_++)h.fillRect(v+8,120+_*10,70-_*6,3)}},{rough:.6,clean:!0}),l=new it(new jt(3.2,1.2),a);l.position.set(W.v0+.03,rt+1.5,-28),l.rotation.y=Math.PI/2,r.add(l),C(r,e,W.v0+.01,rt+1.5,-28,.04,1.3,3.3);for(let h of[-1,1])C(r,t,W.v0+.05,rt+.75,-28+h*1.6,.08,1.5,.08);for(let h=oe.u0+1.5;h<=21;h+=13)C(r,D(15132384,{rough:.5}),W.v0+.8,rt+2.85,h+.15,.22,.3,.22),C(r,D(14211282,{rough:.4}),W.v0+.8,rt+2.6,h-.2,.12,.12,.28).rotation.x=.3;let c=St(128,128,(h,p,d)=>{h.fillStyle="#f8f8f4",h.beginPath(),h.arc(64,64,62,0,7),h.fill(),h.strokeStyle="#222",h.lineWidth=3,h.stroke(),h.fillStyle="#222";for(let g=0;g<12;g++){let m=g/12*6.283;h.fillRect(64+Math.sin(m)*50-2,64-Math.cos(m)*50-2,4,4)}h.lineWidth=5,h.beginPath(),h.moveTo(64,64),h.lineTo(64+Math.sin(5.5)*30,64-Math.cos(5.5)*30),h.stroke(),h.lineWidth=3,h.beginPath(),h.moveTo(64,64),h.lineTo(64+Math.sin(2.1)*44,64-Math.cos(2.1)*44),h.stroke()},{rough:.4,clean:!0});for(let h of[Math.PI/2,-Math.PI/2]){let p=new it(new pn(.3,24),c);p.position.set((W.v0+W.v1)/2+(h>0?.03:-.03),rt+2.75,2),p.rotation.y=h,r.add(p)}C(r,e,(W.v0+W.v1)/2,rt+2.75,2,.05,.64,.64),C(r,t,(W.v0+W.v1)/2,rt+3.05,2,.04,.3,.04);let u=Xt("#9b978f",!1);C(r,u,Ct+2,.12,0,.5,.24,800,{tile:2,step:6});for(let h=-400;h<400;h+=1)C(r,D(7301989,{rough:.9}),Ct+2,.245,h,.52,.01,.02);let f=(h,p)=>{C(r,t,h,1.9,p,.14,3.8,.14),C(r,e,h,3.85,p,.42,.95,.25);for(let d=0;d<3;d++)C(r,d===2?D(3211152,{emissive:4259738,glow:3}):D(1711391,{rough:.3}),h,4.15-d*.3,p-.13,.2,.2,.02)};f(W.v1+.6,W.u1+8),f(ht.v0-.6,ht.u1+8)}function bl(r,t=!0,e){let n=So(),i=D(9401182,{map:"ballast_light",rough:.95});C(n,i,(W.v0+Ct+3)/2,-.2,0,Ct+3-W.v0+6,.2,840,{tile:1.4,step:6});for(let _ of[_e,Xe,Ct])nd(n,_,-420,420);id(n,(_e+Xe)/2,-75,75),_l(n,W.v0,W.v1,W.u0,W.u1,[W.v1]),_l(n,ht.v0,ht.v1,ht.u0,ht.u1,[ht.v0,ht.v1]);let s=Xt("#9c9993",!1),o=an("#c2c0b6");for(let _=0;_<6;_++)C(n,s,W.v0+1,rt-.09-_*.18,W.u0-.15-_*.3,1.4,.18,.3);for(let _ of[W.v0+.25,W.v0+1.75])C(n,o,_,rt+.45,W.u0-.9,.05,.05,1.9,{rx:-.5});for(let _ of[W.u0+.2,W.u0+6])C(n,o,(W.v0+W.v1)/2,rt+1,_,W.v1-W.v0-.3,.05,.05);for(let[_,y]of[[W.v0+.2,W.u0+.2],[W.v1-.2,W.u0+.2],[W.v0+.2,W.u0+6],[W.v1-.2,W.u0+6]])C(n,o,_,rt+.5,y,.06,1,.06);let a=He("#5e6a6a",10,{roof:!0}),l=He("#56766a",10,{roof:!0});yl(n,W.v0,W.v1+.2,oe.u0,21,[W.v0+.8],rt+3.1,a),yl(n,ht.v0+.3,ht.v1-.3,0,22,[(ht.v0+ht.v1)/2],rt+3,l);let c=Vn("#ece7da");Vt(n,c,ht.v0+1.5,rt,8,ht.v1-1.5,rt+2.4,13,1.5),C(n,D(2765368,{rough:.1,metal:.4}),ht.v0+1.48,rt+1.5,10.5,.03,1,3.5);let u=D(14709802,{rough:.45}),f=D(6121066,{rough:.5,metal:.5});for(let[_,y]of[[W.v0+.6,-6],[W.v0+.6,4],[(ht.v0+ht.v1)/2,-6],[(ht.v0+ht.v1)/2,16]])for(let x=0;x<4;x++)C(n,u,_,rt+.45,y-.75+x*.5,.42,.08,.44);let h=od();for(let[_,y,x]of[[W.v0+1.2,40,Math.PI/2],[(ht.v0+ht.v1)/2+.05,-30,Math.PI/2],[(ht.v0+ht.v1)/2-.05,-30,-Math.PI/2]]){let T=new it(new jt(2,.875),h);T.position.set(_,rt+1.75,y),T.rotation.y=x,n.add(T);for(let S of[-1,1])C(n,f,_,rt+1.1,y+S*.95,.08,2.2,.08)}let p=an("#767a70");for(let[_,y]of[[W.u0,oe.u0-10],[21,W.u1]]){C(n,p,W.v0-.05,rt+1.1,(_+y)/2,.05,.05,y-_);for(let x=_;x<=y;x+=2)C(n,p,W.v0-.05,rt+.55,x,.05,1.1,.05)}let d=Za(!0);C(n,d,Ct+5.5,.25,0,5,.5,840,{tile:3,step:4});for(let _=-400;_<=400;_+=3)C(n,p,Ct+3.2,.8,_,.05,1.2,.05);C(n,p,Ct+3.2,1.35,0,.05,.05,800),ld(n);for(let[_,y,x,T,S]of[[W.v0+.02,-60,Math.PI/2,"\u5371\u967A","#c9c2b0"],[W.v0+.02,-48,Math.PI/2,"\u7ACB\u5165\u7981\u6B62","#d0c8b4"],[Ct+3.15,-70,-Math.PI/2,"\u7DDA\u8DEF\u5185\u7ACB\u5165\u7981\u6B62","#cfc6ae"],[Ct+3.15,-30,-Math.PI/2,"\u98DB\u9A28\u53E4\u5DDD\u99C5","#c7beac"]]){let M=St(256,128,(w,P,I)=>{w.fillStyle=S,w.fillRect(0,0,P,I),w.fillStyle="#8a2a22",w.font=`bold ${T.length>5?34:52}px ${Zt}`,w.textAlign="center",w.textBaseline="middle",w.fillText(T,P/2,I/2),w.strokeStyle="rgba(60,40,30,.6)",w.lineWidth=6,w.strokeRect(3,3,P-6,I-6),Jt(w,P,I,{rust:2,streaks:1.2,stains:1,seed:T.length*7})},{rough:.7}),b=new it(new jt(.9,.45),M);b.position.set(_,_<W.v1?rt+.85:1.05,y),b.rotation.y=x,n.add(b)}e&&cd(n,e),sd(n),rd(n),ud(n);let g=new Ut,m=oe.v1+Zs.x0,v=(oe.u0+oe.u1)/2;return bo({ax:m,az:v}),dl(g,r),bo(null),g.rotation.y=Math.PI,g.position.set(m,0,v),n.add(g),t&&n.add(Lo()),vl(n),n}function Sl(r,t){let{u:e,v:n}=Yn(r,t);return Math.abs(e)<450&&n>W.v0-1.5&&n<30||e>oe.u0-14&&e<30&&n>-10&&n<W.v0||Math.abs(e-te.u)<14&&n>-8&&n<70||e>te.u-12&&e<te.u+32&&n>-8&&n<0||e>-68&&e<-40&&n>24&&n<42}var Do={u:te.u+1.05,v:(_e+Xe)/2+.3,y:et+1.62,yaw:-.01,pitch:-.115,fov:35};async function Tl(r,t=()=>{},e={}){let[n,i,s,o,a]=await Promise.all([r.bin("dem_near.bin"),r.bin("dem_far.bin"),r.json("town.json"),r.image("photo_near.jpg"),r.image("photo_far.jpg")]);await Ya(r.texture,e.normals),Hn.length=0,qs.length=0,Mo(!0),await t("data");let l=new $s(wo(n),wo(i)),c=new Ut;c.add(sl(l,Ao(o,640,l),Ao(a,5e3,l),e.detail??1)),await t("ground"),c.add(al(s,l,Sl));let u=o.getContext("2d").getImageData(0,0,o.width,o.height);return c.add(ll(u,640,l,Sl)),await t("town"),c.add(bl("summer",!1,l)),tl(l),Mo(!1),await t("station"),{world:c,train:Lo(),ground:l,walkways:[...Hn],obstacles:[...qs]}}function wl(){let r=hd(Do),t=We(1,0);return{spawn:[r.x,r.z,r.yaw,r.pitch],view:[t.x,t.z,Do.y,Do.fov]}}function hd(r){let t=We(r.u,r.v),e=We(1,0),n=We(0,1),i=e.x*Math.cos(r.yaw)+n.x*Math.sin(r.yaw),s=e.z*Math.cos(r.yaw)+n.z*Math.sin(r.yaw);return{x:t.x,y:r.y,z:t.z,yaw:Math.atan2(-i,-s),pitch:r.pitch,dir:{x:i,z:s}}}var fd=Number(globalThis.process?.env?.MAX_TEX??2048);function Al(r,t){let e=document.createElement("canvas");return e.width=r,e.height=t,e}function El(r){let t=r.image;if(!t)return null;let e=t.width,n=t.height;if(!e||!n)return null;if(!t.getContext&&!t.data){let i=Al(e,n);return i.getContext("2d").drawImage(t,0,0),El(Object.assign(Object.create(r),{image:i}))}if(t.getContext){let i=1;for(;Math.max(e*i,n*i)>fd;)i/=2;let s=Math.max(1,Math.round(e*i)),o=Math.max(1,Math.round(n*i)),a=t;if(i<1){a=Al(s,o);let c=a.getContext("2d");c.imageSmoothingQuality="high",c.drawImage(t,0,0,s,o)}let l=a.getContext("2d").getImageData(0,0,s,o).data;return{w:s,h:o,data:new Uint8Array(l.buffer,l.byteOffset,l.byteLength)}}if(t.data){let i=t.data,s=e*n,o=i.length/s,a=new Uint8Array(s*4),l=i instanceof Uint8Array||i instanceof Uint8ClampedArray?1:255;for(let u=0;u<s;u++)for(let f=0;f<4;f++){let h=f<o?i[u*o+f]*l:f===3?255:o===1?i[u*o]*l:0;a[u*4+f]=Math.max(0,Math.min(255,Math.round(h)))}let c=new Uint8Array(s*4);for(let u=0;u<n;u++)c.set(a.subarray((n-1-u)*e*4,(n-u)*e*4),u*e*4);return{w:e,h:n,data:c}}return console.warn("unreadable texture",r.name),null}async function Rl(r,t,e,n){let i=new Map,s=new Map,o=[],a=Object.keys(r);e.begin(a);let l=0,c=0;function u(y){if(!y)return-1;if(i.has(y))return i.get(y);let x=El(y);if(!x)return i.set(y,-1),-1;let T=y.image,S=(y.wrapS===re?1:0)|(y.wrapT===re?2:0)|(y.colorSpace===Rt?4:0)|(T.getContext?y.flipY?8:0:8);return e.texture(x.w,x.h,S,y.name||y.userData.surface||"",x.data),i.set(y,l),l++}function f(y){if(s.has(y))return s.get(y);let x=y,T=x.color??new pt(1,1,1),S=x.emissive?x.emissive.clone().multiplyScalar(x.emissiveIntensity??1):new pt(0,0,0),M=new Int32Array([u(x.map),u(x.emissiveMap),u(x.alphaMap)]),b=new Float32Array([T.r,T.g,T.b,S.r,S.g,S.b,x.roughness??1,x.metalness??0,x.opacity??1,x.alphaTest??0]),w=(x.transparent?1:0)|(x.side===nn?2:0)|(x.side===kn?4:0)|(x.vertexColors?8:0)|(y instanceof dn?16:0)|(x.depthWrite===!1?32:0)|(x.blending===jr?64:0);return e.material(b,M,w,JSON.stringify({type:y.type,name:y.name,...y.userData})),s.set(y,c),c++}let h=new Set;a.forEach((y,x)=>{let T=r[y];T.updateMatrixWorld(!0),T.traverseVisible(S=>{if(!(S instanceof it)||S instanceof fi)return;if(Array.isArray(S.material)){h.add("multi-material "+S.name);return}!(S.material instanceof Gt)&&!(S.material instanceof dn)&&h.add(S.material.type+" "+(S.material.name||S.name));let M=S instanceof xe?S.count:1;for(let b=0;b<M;b++)o.push({era:x,mesh:S,instance:S instanceof xe?b:-1})})});for(let y of h)console.warn("material kept as plain colour:",y);let p=new bt,d=new bt,g=new ft,m=new A,v=new pt,_=0;for(let{era:y,mesh:x,instance:T}of o){let S=x.geometry,M=S.attributes.position;if(!M)continue;S.attributes.normal||S.computeVertexNormals();let b=S.attributes.normal,w=S.attributes.uv,P=S.attributes.color,I=S.attributes.emissiveGain;p.copy(x.matrixWorld);let N=null;if(T>=0){let B=x;B.getMatrixAt(T,d),p.multiply(d),B.instanceColor&&(B.getColorAt(T,v),N=v)}g.getNormalMatrix(p);let E=M.count,O=S.index,L=O?O.count:E,k=f(x.material),K=new Float32Array(E*3),ot=new Float32Array(E*3);for(let B=0;B<E;B++)m.fromBufferAttribute(M,B).applyMatrix4(p).toArray(K,B*3),m.fromBufferAttribute(b,B).applyNormalMatrix(g).toArray(ot,B*3);let nt=null,V=null,Y=null;if(w){nt=new Float32Array(E*2);for(let B=0;B<E;B++)nt[B*2]=w.getX(B),nt[B*2+1]=w.getY(B)}if(P||N){V=new Float32Array(E*3);for(let B=0;B<E;B++)V[B*3]=P?P.getX(B):1,V[B*3+1]=P?P.getY(B):1,V[B*3+2]=P?P.getZ(B):1,N&&(V[B*3]*=N.r,V[B*3+1]*=N.g,V[B*3+2]*=N.b)}if(I){Y=new Float32Array(E);for(let B=0;B<E;B++)Y[B]=I.getX(B)}let st=new Uint32Array(L);for(let B=0;B<L;B++)st[B]=O?O.getX(B):B;if(p.determinant()<0)for(let B=0;B<L;B+=3){let Tt=st[B+1];st[B+1]=st[B+2],st[B+2]=Tt}await e.mesh({era:y,material:k,pos:K,nrm:ot,uv:nt,col:V,gain:Y,idx:st}),n&&await n(++_,o.length)}for(let y of t.obstacles)e.obstacle(y);for(let y of t.walkways)e.walkway(y);e.layout(t.layout.spawn,t.layout.view)}var Vi={path:""};async function Cl(r){let t=await fetch(Vi.path+"textures/"+r+".jpg");if(!t.ok)throw Error("\u8AAD\u8FBC\u30A8\u30E9\u30FC textures/"+r+".jpg");let e=await createImageBitmap(await t.blob()),n=document.createElement("canvas");n.width=e.width,n.height=e.height,n.getContext("2d",{willReadFrequently:!0}).drawImage(e,0,0);let i=new Re(n);return i.name=r,i.colorSpace=r.endsWith("_nor")?Ci:Rt,i.anisotropy=8,i.wrapS=i.wrapT=re,i.needsUpdate=!0,i}var Il={bin:async r=>{let t=await fetch(Vi.path+"data/"+r);if(!t.ok)throw Error("\u8AAD\u8FBC\u30A8\u30E9\u30FC "+r);return t.arrayBuffer()},json:async r=>{let t=await fetch(Vi.path+"data/"+r);if(!t.ok)throw Error("\u8AAD\u8FBC\u30A8\u30E9\u30FC "+r);return t.json()},image:async r=>{let t=await fetch(Vi.path+"data/"+r);if(!t.ok)throw Error("\u8AAD\u8FBC\u30A8\u30E9\u30FC "+r);let e=await createImageBitmap(await t.blob()),n=document.createElement("canvas");return n.width=e.width,n.height=e.height,n.getContext("2d",{willReadFrequently:!0}).drawImage(e,0,0),n},texture:Cl};var Uo=null;function Ll(){return Uo.wasmMemory?.buffer??Uo.HEAPU8.buffer}var Ks=null,Qs=null;function Xi(){let r=Ll();return(!Ks||Ks.buffer!==r)&&(Ks=new Uint8Array(r)),Ks}function dd(){let r=Ll();return(!Qs||Qs.buffer!==r)&&(Qs=new Float32Array(r)),Qs}var Le=r=>document.getElementById(r),Fo=document.getElementById("stage");function Pl(){let r=document,t=Fo;r.fullscreenElement||r.webkitFullscreenElement?(r.exitFullscreen||r.webkitExitFullscreen).call(r):(t.requestFullscreen||t.webkitRequestFullscreen).call(t)}var vn=new URLSearchParams(location.search),Oo=["day"],pd={day:"\u521D\u590F\u306E\u663C"},Dl={day:["data/sky_summer_2k.bin",.595],dusk:["sky_sunrise.bin",.60034],snow:["sky_overcast.bin",.5]},md=Oo.includes(vn.get("t")??"")?vn.get("t"):"day",Nl=Le("status"),gd=Le("bar"),xd=[];function yn(r,t){gd.style.width=Math.round(r)+"%",t&&(Nl.textContent=t)}var Hi=()=>new Promise(r=>setTimeout(r,0));async function No(r){let t=await fetch(r);if(!t.ok)throw Error("\u8AAD\u8FBC\u30A8\u30E9\u30FC "+r);return new Uint8Array(await t.arrayBuffer())}var Bo=class{constructor(t,e){this.M=t;this.skies=e}put(t){if(!t)return 0;let e=new Uint8Array(t.buffer,t.byteOffset,t.byteLength),n=this.M._malloc(Math.max(4,e.length));return Xi().set(e,n),n}begin(t){this.M.ccall("tp_begin",null,["string"],[t.join(",")]),t.forEach((e,n)=>{let i=Dl[e];if(!i)return;let s=this.put(this.skies[e]);this.M._tp_sky(n,s,this.skies[e].length,i[1]),this.M._free(s)})}texture(t,e,n,i,s){let o=this.put(s);this.M.ccall("tp_texture","number",["number","number","number","string","number"],[t,e,n,i,o]),this.M._free(o)}material(t,e,n,i){let s=this.put(t),o=this.put(e);this.M.ccall("tp_material","number",["number","number","number","string"],[s,o,n,i]),this.M._free(s),this.M._free(o)}mesh(t){let e=[t.pos,t.nrm,t.uv,t.col,t.gain,t.idx].map(n=>this.put(n));this.M._tp_mesh(t.era,t.material,t.pos.length/3,t.idx.length,...e);for(let n of e)n&&this.M._free(n)}obstacle(t){this.M._tp_obstacle(t.x,t.z,t.w,t.d,t.y0,t.y1)}walkway(t){this.M._tp_walkway(t.x0,t.z0,t.x1,t.z1,t.y0,t.y1,t.axis)}layout(t,e){this.M._tp_layout(t[0],t[1],t[2],t[3],e[0],e[1],e[2],e[3])}};async function _d(){yn(1,"WASM \u3092\u8AAD\u307F\u8FBC\u307F\u4E2D");let[r,...t]=await Promise.all([createHida(),...Oo.map(f=>No(Dl[f][0]))]);Uo=r,r._tp_threads(HIDA_THREADS),yn(5,"\u99C5\u3092\u7D44\u307F\u7ACB\u3066\u4E2D"),await Hi();let e=["data","ground","town","station"],{world:n,train:i,walkways:s,obstacles:o}=await Tl(Il,async f=>{let h=e.indexOf(f);yn(5+(h+1)*9,"\u99C5\u3068\u753A\u3092\u7D44\u307F\u7ACB\u3066\u4E2D: "+f),await Hi()}),a={day:n,train:i};yn(42,"WASM \u306B\u6E21\u3057\u3066\u3044\u307E\u3059"),await Hi();let l={};Oo.forEach((f,h)=>l[f]=t[h]);let c=new Bo(r,l),u=performance.now();await Rl(a,{obstacles:o,walkways:s,layout:wl()},c,async(f,h)=>{performance.now()-u>60&&(yn(42+40*f/h),u=performance.now(),await Hi())});try{let[f,h,p]=await Promise.all([fetch("data/clouds_day.json").then(S=>S.json()),fetch("data/clouds_day.webp").then(S=>S.blob()).then(S=>createImageBitmap(S)),No("data/clouds_clear.bin")]),d=f.w,g=f.h,m=document.createElement("canvas");m.width=d,m.height=2*g;let v=m.getContext("2d",{willReadFrequently:!0});v.drawImage(h,0,0);let _=v.getImageData(0,0,d,2*g).data,y=new Uint8Array(d*g*4);for(let S=0;S<d*g;S++){let M=S*4;y[M]=_[M],y[M+1]=_[M+1],y[M+2]=_[M+2],y[M+3]=_[(d*g+S)*4]}let x=r._malloc(y.length),T=r._malloc(p.length);Xi().set(y,x),Xi().set(p,T),r.ccall("tp_clouds","number",["string","number","number","number","number","number","number","number","number"],["day",x,d,g,f.e0,f.e1,f.scale,T,p.length]),r._free(x),r._free(T)}catch(f){console.warn("no clouds",f)}try{let f=await No("data/gi.bin"),h=r._malloc(f.length);Xi().set(f,h),r._tp_gi(h,f.length),r._free(h)}catch(f){console.warn("no gi.bin",f)}yn(85,"\u5149\u3068\u5F71\u3092\u8A08\u7B97\u4E2D\uFF08\u4E8B\u524D\u8A08\u7B97\u3057\u305F\u9593\u63A5\u5149\u3068\u3001\u7A7A\u306E\u898B\u3048\u5177\u5408\uFF09"),await Hi(),r.ccall("tp_finish",null,["string"],[md]),yn(100,""),yd(r)}var Wi={KeyW:0,KeyA:1,KeyS:2,KeyD:3,ShiftLeft:4,ShiftRight:4,KeyC:5,ArrowLeft:6,ArrowRight:7,ArrowUp:8,ArrowDown:9,KeyQ:10,KeyE:11};function yd(r){let t=Le("view"),e=t.getContext("2d"),n=document.createElement("canvas"),i=!!(n.getContext("webgl2")||n.getContext("webgl")),s=!1;navigator.gpu?.requestAdapter().then(E=>{s=!!E},()=>{});let o=Le("engine"),a=0;document.body.classList.add("ready");let l=Le("info"),c=[.25,.33,.4,.5,.6,.75,1],u=Number(vn.get("scale")??0)||.5,f=0,h=!vn.get("scale"),p=(()=>{try{return localStorage.getItem("hida_quality")}catch{return null}})(),d=vn.has("quality")?vn.get("quality")!=="0":p!=="0",g=()=>Math.min(2,window.devicePixelRatio||1),m=-1e9,v=.5,_=new Set;function y(E){d=E,u=E?g():v,f=performance.now();try{localStorage.setItem("hida_quality",E?"1":"0")}catch{}Le("quality").textContent=E?"\u901F\u5EA6\u512A\u5148\u306B\u3059\u308B (G)":"\u753B\u8CEA\u512A\u5148\u306B\u3059\u308B (G)"}y(d),Le("quality").addEventListener("click",E=>{E.stopPropagation(),y(!d)});let x=new Set(["KeyW","KeyA","KeyS","KeyD","ArrowLeft","ArrowRight","ArrowUp","ArrowDown","KeyQ","KeyE"]);window.addEventListener("keydown",E=>{x.has(E.code)&&!E.metaKey&&!E.ctrlKey&&!E.altKey&&_.add(E.code)}),window.addEventListener("keyup",E=>_.delete(E.code)),window.addEventListener("blur",()=>_.clear()),window.addEventListener("mousemove",()=>{document.pointerLockElement===t&&(m=performance.now())}),window.addEventListener("pointermove",E=>{E.pointerType!=="mouse"&&(m=performance.now())});let T=vn.get("perf")==="1";l.hidden=!T;let S=()=>{document.body.classList.remove("help"),t.requestPointerLock?.()};t.addEventListener("click",S),Le("help").addEventListener("click",S),window.addEventListener("mousemove",E=>{document.pointerLockElement===t&&r._tp_look(E.movementX,E.movementY)}),window.addEventListener("keydown",E=>{if(!(E.metaKey||E.ctrlKey||E.altKey)){if(E.code in Wi){E.preventDefault(),r._tp_key(Wi[E.code],1);return}E.repeat||(E.code==="KeyT"?r._tp_travel():E.code==="KeyR"?r._tp_restart():E.code==="KeyH"?document.body.classList.toggle("help"):E.code==="KeyF"?Pl():E.code==="KeyP"?(T=!T,l.hidden=!T):E.code==="KeyG"?y(!d):E.code==="Escape"&&document.body.classList.add("help"))}}),window.addEventListener("keyup",E=>{E.code in Wi&&r._tp_key(Wi[E.code],0)}),window.addEventListener("blur",()=>{for(let E of Object.values(Wi))r._tp_key(E,0)}),Le("full").addEventListener("click",E=>{E.stopPropagation(),Pl()});let M=new Map;t.addEventListener("pointerdown",E=>{E.pointerType!=="mouse"&&(M.set(E.pointerId,{x:E.clientX,y:E.clientY}),document.body.classList.remove("help"),M.size>=2&&r._tp_key(0,1))}),t.addEventListener("pointermove",E=>{let O=M.get(E.pointerId);O&&(r._tp_look((E.clientX-O.x)*1.6,(E.clientY-O.y)*1.6),O.x=E.clientX,O.y=E.clientY)});let b=E=>{M.delete(E.pointerId),M.size<2&&r._tp_key(0,0)};t.addEventListener("pointerup",b),t.addEventListener("pointercancel",b);let w=performance.now(),P=40,I=null;function N(E){let O=Math.min(.072,(E-w)/1e3);w=E,_.size&&(m=E),d&&(u=E-m<400?v:g());let L=Math.max(1,Math.round(Fo.clientWidth*u)),k=Math.max(1,Math.round(Fo.clientHeight*u));(t.width!==L||t.height!==k)&&(t.width=L,t.height=k);let K=performance.now(),ot=r._tp_frame(O,L,k);(!I||I.width!==L||I.height!==k)&&(I=new ImageData(L,k)),I.data.set(Xi().subarray(ot,ot+L*k*4)),e.putImageData(I,0,0);let nt=performance.now()-K;if(P=P*.9+nt*.1,h&&!d&&E-f>1500){let st=c.indexOf(u);P>42&&st>0?(u=c[st-1],f=E):P<20&&st<c.length-1&&(u=c[st+1],f=E),v=u}let V=r._tp_info()>>2,Y=dd();T&&(l.textContent=`${L}x${k}  ${P.toFixed(1)} ms  ${HIDA_THREADS} threads  ${Y[V+1]} clusters  ${Y[V+2]} tris  ${(Y[V+3]/1e3).toFixed(0)}k px  x ${Y[V+4].toFixed(2)} y ${Y[V+10].toFixed(2)} z ${Y[V+5].toFixed(2)}  scene ${Y[V+9].toFixed(2)}M tris`),E-a>500&&(a=E,o.innerHTML=`\u63CF\u753B: <b>WebGL\u30FBWebGPU \u306A\u3057</b> \u2014 CPU\uFF08C++\u2192WASM, ${HIDA_THREADS} \u30B9\u30EC\u30C3\u30C9\uFF09\u3067\u63CF\u3044\u3066 Canvas 2D \u306B\u8EE2\u9001 \xB7 ${d?"\u753B\u8CEA\u512A\u5148":"\u901F\u5EA6\u512A\u5148"} ${L}\xD7${k} ${P.toFixed(0)} ms \xB7 \u3053\u306E\u30D6\u30E9\u30A6\u30B6\u306E WebGL ${i?"\u3042\u308A":"\u306A\u3057"} / WebGPU ${s?"\u3042\u308A":"\u306A\u3057"}\uFF08\u3069\u3061\u3089\u3082\u672A\u4F7F\u7528\uFF09`),Le("year").textContent=pd[xd[Y[V+6]]]??"",requestAnimationFrame(N)}requestAnimationFrame(N)}_d().catch(r=>{console.error(r),Nl.textContent="\u30A8\u30E9\u30FC: "+(r?.message??r),document.body.classList.add("failed")});})();

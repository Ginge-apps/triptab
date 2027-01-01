var oc=0,Go=1,ac=2;var Ci=1,cc=2,on=3,hi=0,Ue=1,SA=2,Ii=0,an=1,Oo=2,ko=3,jo=4,lc=5;var yi=100,hc=101,fc=102,uc=103,dc=104,gc=200,pc=201,mc=202,Mc=203,Jo=204,Vo=205,wc=206,Bc=207,Ec=208,vc=209,Cc=210,Ic=211,yc=212,xc=213,Dc=214,Hs=0,zs=1,Gs=2,qi=3,Os=4,ks=5,js=6,Js=7,gr=0,Qc=1,Pc=2,_A=0,Wo=1,Xo=2,Ko=3,Zo=4,qo=5,$o=6,Wn=7;var ta=300,xi=301,cn=302,pr=303,mr=304,Bi=1e3,vA=1001,Vs=1002,Fe=1003,Sc=1004;var Xn=1005;var Ve=1006,Mr=1007;var JA=1008;var qe=1009,ea=1010,Aa=1011,ln=1012,wr=1013,pA=1014,lA=1015,mA=1016,Br=1017,Er=1018,Di=1020,ia=35902,na=35899,sa=1021,ra=1022,MA=1023,OA=1026,VA=1027,vr=1028,Cr=1029,fi=1030,Ir=1031;var yr=1033,Kn=33776,Zn=33777,qn=33778,$n=33779,xr=35840,Dr=35841,Qr=35842,Pr=35843,Sr=36196,_r=37492,Tr=37496,Fr=37488,br=37489,ts=37490,Rr=37491,Ur=37808,Nr=37809,Lr=37810,Yr=37811,Hr=37812,zr=37813,Gr=37814,Or=37815,kr=37816,jr=37817,Jr=37818,Vr=37819,Wr=37820,Xr=37821,Kr=36492,Zr=36494,qr=36495,$r=36283,to=36284,es=36285,eo=36286;var Dn=2300,Ws=2301,Ls=2302,Fo=2303,bo=2400,Ro=2401,Uo=2402;var _c=3200;var As=0,Tc=1,WA="",Je="srgb",Qn="srgb-linear",Pn="linear",se="srgb";var Ys=7680;var Fc=519,bc=512,Rc=513,Uc=514,oa=515,Nc=516,Lc=517,aa=518,ca=519,Yc=35044;var la="300 es",aA=2e3,$i=2001;function Wl(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function Xl(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Sn(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Hc(){let i=Sn("canvas");return i.style.display="block",i}var ba={},tn=null;function ha(...i){let t="THREE."+i.shift();tn?tn("log",t,...i):console.log(t,...i)}function zc(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Rt(...i){i=zc(i);let t="THREE."+i.shift();if(tn)tn("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function Ut(...i){i=zc(i);let t="THREE."+i.shift();if(tn)tn("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function wi(...i){let t=i.join(" ");t in ba||(ba[t]=!0,Rt(...i))}function Gc(i,t,e){return new Promise(function(A,n){function s(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:n();break;case i.TIMEOUT_EXPIRED:setTimeout(s,e);break;default:A()}}setTimeout(s,e)})}var Oc={[Hs]:Hs,[Gs]:js,[Os]:Os,[qi]:ks,[zs]:zs,[js]:Gs,[Js]:Js,[ks]:qi},CA=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let A=this._listeners;A[t]===void 0&&(A[t]=[]),A[t].indexOf(e)===-1&&A[t].push(e)}hasEventListener(t,e){let A=this._listeners;return A===void 0?!1:A[t]!==void 0&&A[t].indexOf(e)!==-1}removeEventListener(t,e){let A=this._listeners;if(A===void 0)return;let n=A[t];if(n!==void 0){let s=n.indexOf(e);s!==-1&&n.splice(s,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let A=e[t.type];if(A!==void 0){t.target=this;let n=A.slice(0);for(let s=0,r=n.length;s<r;s++)n[s].call(this,t);t.target=null}}},He=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var lo=Math.PI/180,Xs=180/Math.PI;function is(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,A=Math.random()*4294967295|0;return(He[i&255]+He[i>>8&255]+He[i>>16&255]+He[i>>24&255]+"-"+He[t&255]+He[t>>8&255]+"-"+He[t>>16&15|64]+He[t>>24&255]+"-"+He[e&63|128]+He[e>>8&255]+"-"+He[e>>16&255]+He[e>>24&255]+He[A&255]+He[A>>8&255]+He[A>>16&255]+He[A>>24&255]).toLowerCase()}function Kt(i,t,e){return Math.max(t,Math.min(e,i))}function Kl(i,t){return(i%t+t)%t}function ho(i,t,e){return(1-e)*i+e*t}function kc(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function fa(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Zl(i,t){if(t.constructor===Float32Array)return i;let e=fa(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function ql(i,t){if(t.constructor===Float32Array)return i;let e=fa(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}var jt=class{static{this.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,A=this.y,n=t.elements;return this.x=n[0]*e+n[3]*A+n[6],this.y=n[1]*e+n[4]*A+n[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Kt(this.x,t.x,e.x),this.y=Kt(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Kt(this.x,t,e),this.y=Kt(this.y,t,e),this}clampLength(t,e){let A=this.length();return this.divideScalar(A||1).multiplyScalar(Kt(A,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let A=this.dot(t)/e;return Math.acos(Kt(A,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,A=this.y-t.y;return e*e+A*A}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,A){return this.x=t.x+(e.x-t.x)*A,this.y=t.y+(e.y-t.y)*A,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let A=Math.cos(e),n=Math.sin(e),s=this.x-t.x,r=this.y-t.y;return this.x=s*A-r*n+t.x,this.y=s*n+r*A+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},iA=class{constructor(t=0,e=0,A=0,n=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=A,this._w=n}static slerpFlat(t,e,A,n,s,r,o){let c=A[n+0],a=A[n+1],l=A[n+2],f=A[n+3],h=s[r+0],u=s[r+1],m=s[r+2],B=s[r+3];if(f!==B||c!==h||a!==u||l!==m){let g=c*h+a*u+l*m+f*B;g<0&&(h=-h,u=-u,m=-m,B=-B,g=-g);let d=1-o;if(g<.9995){let E=Math.acos(g),Q=Math.sin(E);d=Math.sin(d*E)/Q,o=Math.sin(o*E)/Q,c=c*d+h*o,a=a*d+u*o,l=l*d+m*o,f=f*d+B*o}else{c=c*d+h*o,a=a*d+u*o,l=l*d+m*o,f=f*d+B*o;let E=1/Math.sqrt(c*c+a*a+l*l+f*f);c*=E,a*=E,l*=E,f*=E}}t[e]=c,t[e+1]=a,t[e+2]=l,t[e+3]=f}static multiplyQuaternionsFlat(t,e,A,n,s,r){let o=A[n],c=A[n+1],a=A[n+2],l=A[n+3],f=s[r],h=s[r+1],u=s[r+2],m=s[r+3];return t[e]=o*m+l*f+c*u-a*h,t[e+1]=c*m+l*h+a*f-o*u,t[e+2]=a*m+l*u+o*h-c*f,t[e+3]=l*m-o*f-c*h-a*u,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,A,n){return this._x=t,this._y=e,this._z=A,this._w=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let A=t._x,n=t._y,s=t._z,r=t._order,o=Math.cos,c=Math.sin,a=o(A/2),l=o(n/2),f=o(s/2),h=c(A/2),u=c(n/2),m=c(s/2);switch(r){case"XYZ":this._x=h*l*f+a*u*m,this._y=a*u*f-h*l*m,this._z=a*l*m+h*u*f,this._w=a*l*f-h*u*m;break;case"YXZ":this._x=h*l*f+a*u*m,this._y=a*u*f-h*l*m,this._z=a*l*m-h*u*f,this._w=a*l*f+h*u*m;break;case"ZXY":this._x=h*l*f-a*u*m,this._y=a*u*f+h*l*m,this._z=a*l*m+h*u*f,this._w=a*l*f-h*u*m;break;case"ZYX":this._x=h*l*f-a*u*m,this._y=a*u*f+h*l*m,this._z=a*l*m-h*u*f,this._w=a*l*f+h*u*m;break;case"YZX":this._x=h*l*f+a*u*m,this._y=a*u*f+h*l*m,this._z=a*l*m-h*u*f,this._w=a*l*f-h*u*m;break;case"XZY":this._x=h*l*f-a*u*m,this._y=a*u*f-h*l*m,this._z=a*l*m+h*u*f,this._w=a*l*f+h*u*m;break;default:Rt("Quaternion: .setFromEuler() encountered an unknown order: "+r)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let A=e/2,n=Math.sin(A);return this._x=t.x*n,this._y=t.y*n,this._z=t.z*n,this._w=Math.cos(A),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,A=e[0],n=e[4],s=e[8],r=e[1],o=e[5],c=e[9],a=e[2],l=e[6],f=e[10],h=A+o+f;if(h>0){let u=.5/Math.sqrt(h+1);this._w=.25/u,this._x=(l-c)*u,this._y=(s-a)*u,this._z=(r-n)*u}else if(A>o&&A>f){let u=2*Math.sqrt(1+A-o-f);this._w=(l-c)/u,this._x=.25*u,this._y=(n+r)/u,this._z=(s+a)/u}else if(o>f){let u=2*Math.sqrt(1+o-A-f);this._w=(s-a)/u,this._x=(n+r)/u,this._y=.25*u,this._z=(c+l)/u}else{let u=2*Math.sqrt(1+f-A-o);this._w=(r-n)/u,this._x=(s+a)/u,this._y=(c+l)/u,this._z=.25*u}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let A=t.dot(e)+1;return A<1e-8?(A=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=A):(this._x=0,this._y=-t.z,this._z=t.y,this._w=A)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=A),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Kt(this.dot(t),-1,1)))}rotateTowards(t,e){let A=this.angleTo(t);if(A===0)return this;let n=Math.min(1,e/A);return this.slerp(t,n),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let A=t._x,n=t._y,s=t._z,r=t._w,o=e._x,c=e._y,a=e._z,l=e._w;return this._x=A*l+r*o+n*a-s*c,this._y=n*l+r*c+s*o-A*a,this._z=s*l+r*a+A*c-n*o,this._w=r*l-A*o-n*c-s*a,this._onChangeCallback(),this}slerp(t,e){let A=t._x,n=t._y,s=t._z,r=t._w,o=this.dot(t);o<0&&(A=-A,n=-n,s=-s,r=-r,o=-o);let c=1-e;if(o<.9995){let a=Math.acos(o),l=Math.sin(a);c=Math.sin(c*a)/l,e=Math.sin(e*a)/l,this._x=this._x*c+A*e,this._y=this._y*c+n*e,this._z=this._z*c+s*e,this._w=this._w*c+r*e,this._onChangeCallback()}else this._x=this._x*c+A*e,this._y=this._y*c+n*e,this._z=this._z*c+s*e,this._w=this._w*c+r*e,this.normalize();return this}slerpQuaternions(t,e,A){return this.copy(t).slerp(e,A)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),A=Math.random(),n=Math.sqrt(1-A),s=Math.sqrt(A);return this.set(n*Math.sin(t),n*Math.cos(t),s*Math.sin(e),s*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},H=class{static{this.prototype.isVector3=!0}constructor(t=0,e=0,A=0){this.x=t,this.y=e,this.z=A}set(t,e,A){return A===void 0&&(A=this.z),this.x=t,this.y=e,this.z=A,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Ra.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Ra.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,A=this.y,n=this.z,s=t.elements;return this.x=s[0]*e+s[3]*A+s[6]*n,this.y=s[1]*e+s[4]*A+s[7]*n,this.z=s[2]*e+s[5]*A+s[8]*n,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,A=this.y,n=this.z,s=t.elements,r=1/(s[3]*e+s[7]*A+s[11]*n+s[15]);return this.x=(s[0]*e+s[4]*A+s[8]*n+s[12])*r,this.y=(s[1]*e+s[5]*A+s[9]*n+s[13])*r,this.z=(s[2]*e+s[6]*A+s[10]*n+s[14])*r,this}applyQuaternion(t){let e=this.x,A=this.y,n=this.z,s=t.x,r=t.y,o=t.z,c=t.w,a=2*(r*n-o*A),l=2*(o*e-s*n),f=2*(s*A-r*e);return this.x=e+c*a+r*f-o*l,this.y=A+c*l+o*a-s*f,this.z=n+c*f+s*l-r*a,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,A=this.y,n=this.z,s=t.elements;return this.x=s[0]*e+s[4]*A+s[8]*n,this.y=s[1]*e+s[5]*A+s[9]*n,this.z=s[2]*e+s[6]*A+s[10]*n,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Kt(this.x,t.x,e.x),this.y=Kt(this.y,t.y,e.y),this.z=Kt(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Kt(this.x,t,e),this.y=Kt(this.y,t,e),this.z=Kt(this.z,t,e),this}clampLength(t,e){let A=this.length();return this.divideScalar(A||1).multiplyScalar(Kt(A,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,A){return this.x=t.x+(e.x-t.x)*A,this.y=t.y+(e.y-t.y)*A,this.z=t.z+(e.z-t.z)*A,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let A=t.x,n=t.y,s=t.z,r=e.x,o=e.y,c=e.z;return this.x=n*c-s*o,this.y=s*r-A*c,this.z=A*o-n*r,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let A=t.dot(this)/e;return this.copy(t).multiplyScalar(A)}projectOnPlane(t){return fo.copy(this).projectOnVector(t),this.sub(fo)}reflect(t){return this.sub(fo.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let A=this.dot(t)/e;return Math.acos(Kt(A,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,A=this.y-t.y,n=this.z-t.z;return e*e+A*A+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,A){let n=Math.sin(e)*t;return this.x=n*Math.sin(A),this.y=Math.cos(e)*t,this.z=n*Math.cos(A),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,A){return this.x=t*Math.sin(e),this.y=A,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),A=this.setFromMatrixColumn(t,1).length(),n=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=A,this.z=n,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,A=Math.sqrt(1-e*e);return this.x=A*Math.cos(t),this.y=e,this.z=A*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},fo=new H,Ra=new iA,Nt=class{static{this.prototype.isMatrix3=!0}constructor(t,e,A,n,s,r,o,c,a){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,A,n,s,r,o,c,a)}set(t,e,A,n,s,r,o,c,a){let l=this.elements;return l[0]=t,l[1]=n,l[2]=o,l[3]=e,l[4]=s,l[5]=c,l[6]=A,l[7]=r,l[8]=a,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,A=t.elements;return e[0]=A[0],e[1]=A[1],e[2]=A[2],e[3]=A[3],e[4]=A[4],e[5]=A[5],e[6]=A[6],e[7]=A[7],e[8]=A[8],this}extractBasis(t,e,A){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),A.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let A=t.elements,n=e.elements,s=this.elements,r=A[0],o=A[3],c=A[6],a=A[1],l=A[4],f=A[7],h=A[2],u=A[5],m=A[8],B=n[0],g=n[3],d=n[6],E=n[1],Q=n[4],I=n[7],x=n[2],y=n[5],p=n[8];return s[0]=r*B+o*E+c*x,s[3]=r*g+o*Q+c*y,s[6]=r*d+o*I+c*p,s[1]=a*B+l*E+f*x,s[4]=a*g+l*Q+f*y,s[7]=a*d+l*I+f*p,s[2]=h*B+u*E+m*x,s[5]=h*g+u*Q+m*y,s[8]=h*d+u*I+m*p,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],A=t[1],n=t[2],s=t[3],r=t[4],o=t[5],c=t[6],a=t[7],l=t[8];return e*r*l-e*o*a-A*s*l+A*o*c+n*s*a-n*r*c}invert(){let t=this.elements,e=t[0],A=t[1],n=t[2],s=t[3],r=t[4],o=t[5],c=t[6],a=t[7],l=t[8],f=l*r-o*a,h=o*c-l*s,u=a*s-r*c,m=e*f+A*h+n*u;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let B=1/m;return t[0]=f*B,t[1]=(n*a-l*A)*B,t[2]=(o*A-n*r)*B,t[3]=h*B,t[4]=(l*e-n*c)*B,t[5]=(n*s-o*e)*B,t[6]=u*B,t[7]=(A*c-a*e)*B,t[8]=(r*e-A*s)*B,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,A,n,s,r,o){let c=Math.cos(s),a=Math.sin(s);return this.set(A*c,A*a,-A*(c*r+a*o)+r+t,-n*a,n*c,-n*(-a*r+c*o)+o+e,0,0,1),this}scale(t,e){return wi("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(uo.makeScale(t,e)),this}rotate(t){return wi("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(uo.makeRotation(-t)),this}translate(t,e){return wi("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(uo.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),A=Math.sin(t);return this.set(e,-A,0,A,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,A=t.elements;for(let n=0;n<9;n++)if(e[n]!==A[n])return!1;return!0}fromArray(t,e=0){for(let A=0;A<9;A++)this.elements[A]=t[A+e];return this}toArray(t=[],e=0){let A=this.elements;return t[e]=A[0],t[e+1]=A[1],t[e+2]=A[2],t[e+3]=A[3],t[e+4]=A[4],t[e+5]=A[5],t[e+6]=A[6],t[e+7]=A[7],t[e+8]=A[8],t}clone(){return new this.constructor().fromArray(this.elements)}},uo=new Nt,Ua=new Nt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Na=new Nt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function $l(){let i={enabled:!0,workingColorSpace:Qn,spaces:{},convert:function(n,s,r){return this.enabled===!1||s===r||!s||!r||(this.spaces[s].transfer===se&&(n.r=GA(n.r),n.g=GA(n.g),n.b=GA(n.b)),this.spaces[s].primaries!==this.spaces[r].primaries&&(n.applyMatrix3(this.spaces[s].toXYZ),n.applyMatrix3(this.spaces[r].fromXYZ)),this.spaces[r].transfer===se&&(n.r=Zi(n.r),n.g=Zi(n.g),n.b=Zi(n.b))),n},workingToColorSpace:function(n,s){return this.convert(n,this.workingColorSpace,s)},colorSpaceToWorking:function(n,s){return this.convert(n,s,this.workingColorSpace)},getPrimaries:function(n){return this.spaces[n].primaries},getTransfer:function(n){return n===WA?Pn:this.spaces[n].transfer},getToneMappingMode:function(n){return this.spaces[n].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(n,s=this.workingColorSpace){return n.fromArray(this.spaces[s].luminanceCoefficients)},define:function(n){Object.assign(this.spaces,n)},_getMatrix:function(n,s,r){return n.copy(this.spaces[r].fromXYZ).multiply(this.spaces[s].toXYZ)},_getDrawingBufferColorSpace:function(n){return this.spaces[n].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(n=this.workingColorSpace){return this.spaces[n].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],A=[.3127,.329];return i.define({[Qn]:{primaries:t,whitePoint:A,transfer:Pn,toXYZ:Ua,fromXYZ:Na,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Je},outputColorSpaceConfig:{drawingBufferColorSpace:Je}},[Je]:{primaries:t,whitePoint:A,transfer:se,toXYZ:Ua,fromXYZ:Na,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Je}}}),i}var Xt=$l();function GA(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Zi(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Ni,Ks=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let A;if(t instanceof HTMLCanvasElement)A=t;else{Ni===void 0&&(Ni=Sn("canvas")),Ni.width=t.width,Ni.height=t.height;let n=Ni.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),A=Ni}return A.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Sn("canvas");e.width=t.width,e.height=t.height;let A=e.getContext("2d");A.drawImage(t,0,0,t.width,t.height);let n=A.getImageData(0,0,t.width,t.height),s=n.data;for(let r=0;r<s.length;r++)s[r]=GA(s[r]/255)*255;return A.putImageData(n,0,0),e}else if(t.data){let e=t.data.slice(0);for(let A=0;A<e.length;A++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[A]=Math.floor(GA(e[A]/255)*255):e[A]=GA(e[A]);return{data:e,width:t.width,height:t.height}}else return Rt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},th=0,en=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:th++}),this.uuid=is(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let A={uuid:this.uuid,url:""},n=this.data;if(n!==null){let s;if(Array.isArray(n)){s=[];for(let r=0,o=n.length;r<o;r++)n[r].isDataTexture?s.push(go(n[r].image)):s.push(go(n[r]))}else s=go(n);A.url=s}return e||(t.images[this.uuid]=A),A}};function go(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Ks.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Rt("Texture: Unable to serialize Texture."),{})}var eh=0,po=new H,We=class i extends CA{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,A=vA,n=vA,s=Ve,r=JA,o=MA,c=qe,a=i.DEFAULT_ANISOTROPY,l=WA){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:eh++}),this.uuid=is(),this.name="",this.source=new en(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=A,this.wrapT=n,this.magFilter=s,this.minFilter=r,this.anisotropy=a,this.format=o,this.internalFormat=null,this.type=c,this.offset=new jt(0,0),this.repeat=new jt(1,1),this.center=new jt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Nt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=l,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(po).x}get height(){return this.source.getSize(po).y}get depth(){return this.source.getSize(po).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let A=t[e];if(A===void 0){Rt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let n=this[e];if(n===void 0){Rt(`Texture.setValues(): property '${e}' does not exist.`);continue}n&&A&&n.isVector2&&A.isVector2||n&&A&&n.isVector3&&A.isVector3||n&&A&&n.isMatrix3&&A.isMatrix3?n.copy(A):this[e]=A}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let A={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(A.userData=this.userData),e||(t.textures[this.uuid]=A),A}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==ta)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Bi:t.x=t.x-Math.floor(t.x);break;case vA:t.x=t.x<0?0:1;break;case Vs:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Bi:t.y=t.y-Math.floor(t.y);break;case vA:t.y=t.y<0?0:1;break;case Vs:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};We.DEFAULT_IMAGE=null;We.DEFAULT_MAPPING=ta;We.DEFAULT_ANISOTROPY=1;var we=class{static{this.prototype.isVector4=!0}constructor(t=0,e=0,A=0,n=1){this.x=t,this.y=e,this.z=A,this.w=n}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,A,n){return this.x=t,this.y=e,this.z=A,this.w=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,A=this.y,n=this.z,s=this.w,r=t.elements;return this.x=r[0]*e+r[4]*A+r[8]*n+r[12]*s,this.y=r[1]*e+r[5]*A+r[9]*n+r[13]*s,this.z=r[2]*e+r[6]*A+r[10]*n+r[14]*s,this.w=r[3]*e+r[7]*A+r[11]*n+r[15]*s,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,A,n,s,c=t.elements,a=c[0],l=c[4],f=c[8],h=c[1],u=c[5],m=c[9],B=c[2],g=c[6],d=c[10];if(Math.abs(l-h)<.01&&Math.abs(f-B)<.01&&Math.abs(m-g)<.01){if(Math.abs(l+h)<.1&&Math.abs(f+B)<.1&&Math.abs(m+g)<.1&&Math.abs(a+u+d-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let Q=(a+1)/2,I=(u+1)/2,x=(d+1)/2,y=(l+h)/4,p=(f+B)/4,v=(m+g)/4;return Q>I&&Q>x?Q<.01?(A=0,n=.707106781,s=.707106781):(A=Math.sqrt(Q),n=y/A,s=p/A):I>x?I<.01?(A=.707106781,n=0,s=.707106781):(n=Math.sqrt(I),A=y/n,s=v/n):x<.01?(A=.707106781,n=.707106781,s=0):(s=Math.sqrt(x),A=p/s,n=v/s),this.set(A,n,s,e),this}let E=Math.sqrt((g-m)*(g-m)+(f-B)*(f-B)+(h-l)*(h-l));return Math.abs(E)<.001&&(E=1),this.x=(g-m)/E,this.y=(f-B)/E,this.z=(h-l)/E,this.w=Math.acos((a+u+d-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Kt(this.x,t.x,e.x),this.y=Kt(this.y,t.y,e.y),this.z=Kt(this.z,t.z,e.z),this.w=Kt(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Kt(this.x,t,e),this.y=Kt(this.y,t,e),this.z=Kt(this.z,t,e),this.w=Kt(this.w,t,e),this}clampLength(t,e){let A=this.length();return this.divideScalar(A||1).multiplyScalar(Kt(A,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,A){return this.x=t.x+(e.x-t.x)*A,this.y=t.y+(e.y-t.y)*A,this.z=t.z+(e.z-t.z)*A,this.w=t.w+(e.w-t.w)*A,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Zs=class extends CA{constructor(t=1,e=1,A={}){super(),A=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ve,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},A),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=A.depth,this.scissor=new we(0,0,t,e),this.scissorTest=!1,this.viewport=new we(0,0,t,e),this.textures=[];let n=A.count;for(let s=0;s<n;s++)this.textures[s]=new We({width:t,height:e,depth:A.depth}),this.textures[s].isRenderTargetTexture=!0,this.textures[s].renderTarget=this;this._setTextureOptions(A),this.depthBuffer=A.depthBuffer,this.stencilBuffer=A.stencilBuffer,this.resolveColorBuffer=A.resolveColorBuffer,this.resolveDepthBuffer=A.resolveDepthBuffer,this.resolveStencilBuffer=A.resolveStencilBuffer,this.storeMultisampledColorBuffer=A.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=A.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=A.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=A.depthTexture,this.samples=A.samples,this.multiview=A.multiview,this.useArrayDepthTexture=A.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:Ve,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let A=0;A<this.textures.length;A++)this.textures[A].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,A=1){if(this.width!==t||this.height!==e||this.depth!==A){this.width=t,this.height=e,this.depth=A;for(let n=0,s=this.textures.length;n<s;n++)this.textures[n].image.width=t,this.textures[n].image.height=e,this.textures[n].image.depth=A,this.textures[n].isData3DTexture!==!0&&(this.textures[n].isArrayTexture=this.textures[n].image.depth>1);this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,A=t.textures.length;e<A;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let n=Object.assign({},t.textures[e].image);this.textures[e].source=new en(n)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},nA=class extends Zs{constructor(t=1,e=1,A={}){super(t,e,A),this.isWebGLRenderTarget=!0}},_n=class extends We{constructor(t=null,e=1,A=1,n=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:A,depth:n},this.magFilter=Fe,this.minFilter=Fe,this.wrapR=vA,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var qs=class extends We{constructor(t=null,e=1,A=1,n=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:A,depth:n},this.magFilter=Fe,this.minFilter=Fe,this.wrapR=vA,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var re=class i{static{this.prototype.isMatrix4=!0}constructor(t,e,A,n,s,r,o,c,a,l,f,h,u,m,B,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,A,n,s,r,o,c,a,l,f,h,u,m,B,g)}set(t,e,A,n,s,r,o,c,a,l,f,h,u,m,B,g){let d=this.elements;return d[0]=t,d[4]=e,d[8]=A,d[12]=n,d[1]=s,d[5]=r,d[9]=o,d[13]=c,d[2]=a,d[6]=l,d[10]=f,d[14]=h,d[3]=u,d[7]=m,d[11]=B,d[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,A=t.elements;return e[0]=A[0],e[1]=A[1],e[2]=A[2],e[3]=A[3],e[4]=A[4],e[5]=A[5],e[6]=A[6],e[7]=A[7],e[8]=A[8],e[9]=A[9],e[10]=A[10],e[11]=A[11],e[12]=A[12],e[13]=A[13],e[14]=A[14],e[15]=A[15],this}copyPosition(t){let e=this.elements,A=t.elements;return e[12]=A[12],e[13]=A[13],e[14]=A[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,A){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),A.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),A.setFromMatrixColumn(this,2),this)}makeBasis(t,e,A){return this.set(t.x,e.x,A.x,0,t.y,e.y,A.y,0,t.z,e.z,A.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,A=t.elements,n=1/Li.setFromMatrixColumn(t,0).length(),s=1/Li.setFromMatrixColumn(t,1).length(),r=1/Li.setFromMatrixColumn(t,2).length();return e[0]=A[0]*n,e[1]=A[1]*n,e[2]=A[2]*n,e[3]=0,e[4]=A[4]*s,e[5]=A[5]*s,e[6]=A[6]*s,e[7]=0,e[8]=A[8]*r,e[9]=A[9]*r,e[10]=A[10]*r,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,A=t.x,n=t.y,s=t.z,r=Math.cos(A),o=Math.sin(A),c=Math.cos(n),a=Math.sin(n),l=Math.cos(s),f=Math.sin(s);if(t.order==="XYZ"){let h=r*l,u=r*f,m=o*l,B=o*f;e[0]=c*l,e[4]=-c*f,e[8]=a,e[1]=u+m*a,e[5]=h-B*a,e[9]=-o*c,e[2]=B-h*a,e[6]=m+u*a,e[10]=r*c}else if(t.order==="YXZ"){let h=c*l,u=c*f,m=a*l,B=a*f;e[0]=h+B*o,e[4]=m*o-u,e[8]=r*a,e[1]=r*f,e[5]=r*l,e[9]=-o,e[2]=u*o-m,e[6]=B+h*o,e[10]=r*c}else if(t.order==="ZXY"){let h=c*l,u=c*f,m=a*l,B=a*f;e[0]=h-B*o,e[4]=-r*f,e[8]=m+u*o,e[1]=u+m*o,e[5]=r*l,e[9]=B-h*o,e[2]=-r*a,e[6]=o,e[10]=r*c}else if(t.order==="ZYX"){let h=r*l,u=r*f,m=o*l,B=o*f;e[0]=c*l,e[4]=m*a-u,e[8]=h*a+B,e[1]=c*f,e[5]=B*a+h,e[9]=u*a-m,e[2]=-a,e[6]=o*c,e[10]=r*c}else if(t.order==="YZX"){let h=r*c,u=r*a,m=o*c,B=o*a;e[0]=c*l,e[4]=B-h*f,e[8]=m*f+u,e[1]=f,e[5]=r*l,e[9]=-o*l,e[2]=-a*l,e[6]=u*f+m,e[10]=h-B*f}else if(t.order==="XZY"){let h=r*c,u=r*a,m=o*c,B=o*a;e[0]=c*l,e[4]=-f,e[8]=a*l,e[1]=h*f+B,e[5]=r*l,e[9]=u*f-m,e[2]=m*f-u,e[6]=o*l,e[10]=B*f+h}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Ah,t,ih)}lookAt(t,e,A){let n=this.elements;return $e.subVectors(t,e),$e.lengthSq()===0&&($e.z=1),$e.normalize(),ZA.crossVectors(A,$e),ZA.lengthSq()===0&&(Math.abs(A.z)===1?$e.x+=1e-4:$e.z+=1e-4,$e.normalize(),ZA.crossVectors(A,$e)),ZA.normalize(),ms.crossVectors($e,ZA),n[0]=ZA.x,n[4]=ms.x,n[8]=$e.x,n[1]=ZA.y,n[5]=ms.y,n[9]=$e.y,n[2]=ZA.z,n[6]=ms.z,n[10]=$e.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let A=t.elements,n=e.elements,s=this.elements,r=A[0],o=A[4],c=A[8],a=A[12],l=A[1],f=A[5],h=A[9],u=A[13],m=A[2],B=A[6],g=A[10],d=A[14],E=A[3],Q=A[7],I=A[11],x=A[15],y=n[0],p=n[4],v=n[8],U=n[12],T=n[1],b=n[5],L=n[9],O=n[13],S=n[2],j=n[6],J=n[10],G=n[14],nt=n[3],V=n[7],tt=n[11],et=n[15];return s[0]=r*y+o*T+c*S+a*nt,s[4]=r*p+o*b+c*j+a*V,s[8]=r*v+o*L+c*J+a*tt,s[12]=r*U+o*O+c*G+a*et,s[1]=l*y+f*T+h*S+u*nt,s[5]=l*p+f*b+h*j+u*V,s[9]=l*v+f*L+h*J+u*tt,s[13]=l*U+f*O+h*G+u*et,s[2]=m*y+B*T+g*S+d*nt,s[6]=m*p+B*b+g*j+d*V,s[10]=m*v+B*L+g*J+d*tt,s[14]=m*U+B*O+g*G+d*et,s[3]=E*y+Q*T+I*S+x*nt,s[7]=E*p+Q*b+I*j+x*V,s[11]=E*v+Q*L+I*J+x*tt,s[15]=E*U+Q*O+I*G+x*et,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],A=t[4],n=t[8],s=t[12],r=t[1],o=t[5],c=t[9],a=t[13],l=t[2],f=t[6],h=t[10],u=t[14],m=t[3],B=t[7],g=t[11],d=t[15],E=c*u-a*h,Q=o*u-a*f,I=o*h-c*f,x=r*u-a*l,y=r*h-c*l,p=r*f-o*l;return e*(B*E-g*Q+d*I)-A*(m*E-g*x+d*y)+n*(m*Q-B*x+d*p)-s*(m*I-B*y+g*p)}determinantAffine(){let t=this.elements,e=t[0],A=t[4],n=t[8],s=t[1],r=t[5],o=t[9],c=t[2],a=t[6],l=t[10];return e*(r*l-o*a)-A*(s*l-o*c)+n*(s*a-r*c)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,A){let n=this.elements;return t.isVector3?(n[12]=t.x,n[13]=t.y,n[14]=t.z):(n[12]=t,n[13]=e,n[14]=A),this}invert(){let t=this.elements,e=t[0],A=t[1],n=t[2],s=t[3],r=t[4],o=t[5],c=t[6],a=t[7],l=t[8],f=t[9],h=t[10],u=t[11],m=t[12],B=t[13],g=t[14],d=t[15],E=e*o-A*r,Q=e*c-n*r,I=e*a-s*r,x=A*c-n*o,y=A*a-s*o,p=n*a-s*c,v=l*B-f*m,U=l*g-h*m,T=l*d-u*m,b=f*g-h*B,L=f*d-u*B,O=h*d-u*g,S=E*O-Q*L+I*b+x*T-y*U+p*v;if(S===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let j=1/S;return t[0]=(o*O-c*L+a*b)*j,t[1]=(n*L-A*O-s*b)*j,t[2]=(B*p-g*y+d*x)*j,t[3]=(h*y-f*p-u*x)*j,t[4]=(c*T-r*O-a*U)*j,t[5]=(e*O-n*T+s*U)*j,t[6]=(g*I-m*p-d*Q)*j,t[7]=(l*p-h*I+u*Q)*j,t[8]=(r*L-o*T+a*v)*j,t[9]=(A*T-e*L-s*v)*j,t[10]=(m*y-B*I+d*E)*j,t[11]=(f*I-l*y-u*E)*j,t[12]=(o*U-r*b-c*v)*j,t[13]=(e*b-A*U+n*v)*j,t[14]=(B*Q-m*x-g*E)*j,t[15]=(l*x-f*Q+h*E)*j,this}scale(t){let e=this.elements,A=t.x,n=t.y,s=t.z;return e[0]*=A,e[4]*=n,e[8]*=s,e[1]*=A,e[5]*=n,e[9]*=s,e[2]*=A,e[6]*=n,e[10]*=s,e[3]*=A,e[7]*=n,e[11]*=s,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],A=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],n=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,A,n))}makeTranslation(t,e,A){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,A,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),A=Math.sin(t);return this.set(1,0,0,0,0,e,-A,0,0,A,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),A=Math.sin(t);return this.set(e,0,A,0,0,1,0,0,-A,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),A=Math.sin(t);return this.set(e,-A,0,0,A,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let A=Math.cos(e),n=Math.sin(e),s=1-A,r=t.x,o=t.y,c=t.z,a=s*r,l=s*o;return this.set(a*r+A,a*o-n*c,a*c+n*o,0,a*o+n*c,l*o+A,l*c-n*r,0,a*c-n*o,l*c+n*r,s*c*c+A,0,0,0,0,1),this}makeScale(t,e,A){return this.set(t,0,0,0,0,e,0,0,0,0,A,0,0,0,0,1),this}makeShear(t,e,A,n,s,r){return this.set(1,A,s,0,t,1,r,0,e,n,1,0,0,0,0,1),this}compose(t,e,A){let n=this.elements,s=e._x,r=e._y,o=e._z,c=e._w,a=s+s,l=r+r,f=o+o,h=s*a,u=s*l,m=s*f,B=r*l,g=r*f,d=o*f,E=c*a,Q=c*l,I=c*f,x=A.x,y=A.y,p=A.z;return n[0]=(1-(B+d))*x,n[1]=(u+I)*x,n[2]=(m-Q)*x,n[3]=0,n[4]=(u-I)*y,n[5]=(1-(h+d))*y,n[6]=(g+E)*y,n[7]=0,n[8]=(m+Q)*p,n[9]=(g-E)*p,n[10]=(1-(h+B))*p,n[11]=0,n[12]=t.x,n[13]=t.y,n[14]=t.z,n[15]=1,this}decompose(t,e,A){let n=this.elements;t.x=n[12],t.y=n[13],t.z=n[14];let s=this.determinantAffine();if(s===0)return A.set(1,1,1),e.identity(),this;let r=Li.set(n[0],n[1],n[2]).length(),o=Li.set(n[4],n[5],n[6]).length(),c=Li.set(n[8],n[9],n[10]).length();s<0&&(r=-r),uA.copy(this);let a=1/r,l=1/o,f=1/c;return uA.elements[0]*=a,uA.elements[1]*=a,uA.elements[2]*=a,uA.elements[4]*=l,uA.elements[5]*=l,uA.elements[6]*=l,uA.elements[8]*=f,uA.elements[9]*=f,uA.elements[10]*=f,e.setFromRotationMatrix(uA),A.x=r,A.y=o,A.z=c,this}makePerspective(t,e,A,n,s,r,o=aA,c=!1){let a=this.elements,l=2*s/(e-t),f=2*s/(A-n),h=(e+t)/(e-t),u=(A+n)/(A-n),m,B;if(c)m=s/(r-s),B=r*s/(r-s);else if(o===aA)m=-(r+s)/(r-s),B=-2*r*s/(r-s);else if(o===$i)m=-r/(r-s),B=-r*s/(r-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return a[0]=l,a[4]=0,a[8]=h,a[12]=0,a[1]=0,a[5]=f,a[9]=u,a[13]=0,a[2]=0,a[6]=0,a[10]=m,a[14]=B,a[3]=0,a[7]=0,a[11]=-1,a[15]=0,this}makeOrthographic(t,e,A,n,s,r,o=aA,c=!1){let a=this.elements,l=2/(e-t),f=2/(A-n),h=-(e+t)/(e-t),u=-(A+n)/(A-n),m,B;if(c)m=1/(r-s),B=r/(r-s);else if(o===aA)m=-2/(r-s),B=-(r+s)/(r-s);else if(o===$i)m=-1/(r-s),B=-s/(r-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return a[0]=l,a[4]=0,a[8]=0,a[12]=h,a[1]=0,a[5]=f,a[9]=0,a[13]=u,a[2]=0,a[6]=0,a[10]=m,a[14]=B,a[3]=0,a[7]=0,a[11]=0,a[15]=1,this}equals(t){let e=this.elements,A=t.elements;for(let n=0;n<16;n++)if(e[n]!==A[n])return!1;return!0}fromArray(t,e=0){for(let A=0;A<16;A++)this.elements[A]=t[A+e];return this}toArray(t=[],e=0){let A=this.elements;return t[e]=A[0],t[e+1]=A[1],t[e+2]=A[2],t[e+3]=A[3],t[e+4]=A[4],t[e+5]=A[5],t[e+6]=A[6],t[e+7]=A[7],t[e+8]=A[8],t[e+9]=A[9],t[e+10]=A[10],t[e+11]=A[11],t[e+12]=A[12],t[e+13]=A[13],t[e+14]=A[14],t[e+15]=A[15],t}},Li=new H,uA=new re,Ah=new H(0,0,0),ih=new H(1,1,1),ZA=new H,ms=new H,$e=new H,La=new re,Ya=new iA,IA=class i{constructor(t=0,e=0,A=0,n=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=A,this._order=n}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,A,n=this._order){return this._x=t,this._y=e,this._z=A,this._order=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,A=!0){let n=t.elements,s=n[0],r=n[4],o=n[8],c=n[1],a=n[5],l=n[9],f=n[2],h=n[6],u=n[10];switch(e){case"XYZ":this._y=Math.asin(Kt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-l,u),this._z=Math.atan2(-r,s)):(this._x=Math.atan2(h,a),this._z=0);break;case"YXZ":this._x=Math.asin(-Kt(l,-1,1)),Math.abs(l)<.9999999?(this._y=Math.atan2(o,u),this._z=Math.atan2(c,a)):(this._y=Math.atan2(-f,s),this._z=0);break;case"ZXY":this._x=Math.asin(Kt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-f,u),this._z=Math.atan2(-r,a)):(this._y=0,this._z=Math.atan2(c,s));break;case"ZYX":this._y=Math.asin(-Kt(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(h,u),this._z=Math.atan2(c,s)):(this._x=0,this._z=Math.atan2(-r,a));break;case"YZX":this._z=Math.asin(Kt(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-l,a),this._y=Math.atan2(-f,s)):(this._x=0,this._y=Math.atan2(o,u));break;case"XZY":this._z=Math.asin(-Kt(r,-1,1)),Math.abs(r)<.9999999?(this._x=Math.atan2(h,a),this._y=Math.atan2(o,s)):(this._x=Math.atan2(-l,u),this._y=0);break;default:Rt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,A===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,A){return La.makeRotationFromQuaternion(t),this.setFromRotationMatrix(La,e,A)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Ya.setFromEuler(this),this.setFromQuaternion(Ya,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};IA.DEFAULT_ORDER="XYZ";var An=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},nh=0,Ha=new H,Yi=new iA,UA=new re,Ms=new H,En=new H,sh=new H,rh=new iA,za=new H(1,0,0),Ga=new H(0,1,0),Oa=new H(0,0,1),ka={type:"added"},oh={type:"removed"},Hi={type:"childadded",child:null},mo={type:"childremoved",child:null},Re=class i extends CA{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:nh++}),this.uuid=is(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new H,e=new IA,A=new iA,n=new H(1,1,1);function s(){A.setFromEuler(e,!1)}function r(){e.setFromQuaternion(A,void 0,!1)}e._onChange(s),A._onChange(r),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:A},scale:{configurable:!0,enumerable:!0,value:n},modelViewMatrix:{value:new re},normalMatrix:{value:new Nt}}),this.matrix=new re,this.matrixWorld=new re,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new An,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Yi.setFromAxisAngle(t,e),this.quaternion.multiply(Yi),this}rotateOnWorldAxis(t,e){return Yi.setFromAxisAngle(t,e),this.quaternion.premultiply(Yi),this}rotateX(t){return this.rotateOnAxis(za,t)}rotateY(t){return this.rotateOnAxis(Ga,t)}rotateZ(t){return this.rotateOnAxis(Oa,t)}translateOnAxis(t,e){return Ha.copy(t).applyQuaternion(this.quaternion),this.position.add(Ha.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(za,t)}translateY(t){return this.translateOnAxis(Ga,t)}translateZ(t){return this.translateOnAxis(Oa,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(UA.copy(this.matrixWorld).invert())}lookAt(t,e,A){t.isVector3?Ms.copy(t):Ms.set(t,e,A);let n=this.parent;this.updateWorldMatrix(!0,!1),En.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?UA.lookAt(En,Ms,this.up):UA.lookAt(Ms,En,this.up),this.quaternion.setFromRotationMatrix(UA),n&&(UA.extractRotation(n.matrixWorld),Yi.setFromRotationMatrix(UA),this.quaternion.premultiply(Yi.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Ut("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(ka),Hi.child=t,this.dispatchEvent(Hi),Hi.child=null):Ut("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let A=0;A<arguments.length;A++)this.remove(arguments[A]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(oh),mo.child=t,this.dispatchEvent(mo),mo.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),UA.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),UA.multiply(t.parent.matrixWorld)),t.applyMatrix4(UA),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(ka),Hi.child=t,this.dispatchEvent(Hi),Hi.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let A=0,n=this.children.length;A<n;A++){let r=this.children[A].getObjectByProperty(t,e);if(r!==void 0)return r}}getObjectsByProperty(t,e,A=[]){this[t]===e&&A.push(this);let n=this.children;for(let s=0,r=n.length;s<r;s++)n[s].getObjectsByProperty(t,e,A);return A}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(En,t,sh),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(En,rh,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let A=0,n=e.length;A<n;A++)e[A].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let A=0,n=e.length;A<n;A++)e[A].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,A=t.y,n=t.z,s=this.matrix.elements;s[12]+=e-s[0]*e-s[4]*A-s[8]*n,s[13]+=A-s[1]*e-s[5]*A-s[9]*n,s[14]+=n-s[2]*e-s[6]*A-s[10]*n}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let A=0,n=e.length;A<n;A++)e[A].updateMatrixWorld(t)}updateWorldMatrix(t,e,A=!1){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||A)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,A=!0),e===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0,A)}}toJSON(t){let e=t===void 0||typeof t=="string",A={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},A.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let n={};n.uuid=this.uuid,n.type=this.type,n.name=this.name,n.castShadow=this.castShadow,n.receiveShadow=this.receiveShadow,n.visible=this.visible,n.frustumCulled=this.frustumCulled,n.renderOrder=this.renderOrder,n.static=this.static,n.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(n.userData=this.userData),n.layers=this.layers.mask,n.matrix=this.matrix.toArray(),n.up=this.up.toArray(),this.pivot!==null&&(n.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(n.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(n.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(n.type="InstancedMesh",n.count=this.count,n.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(n.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(n.type="BatchedMesh",n.perObjectFrustumCulled=this.perObjectFrustumCulled,n.sortObjects=this.sortObjects,n.drawRanges=this._drawRanges,n.reservedRanges=this._reservedRanges,n.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),n.instanceInfo=this._instanceInfo.map(o=>({...o})),n.availableInstanceIds=this._availableInstanceIds.slice(),n.availableGeometryIds=this._availableGeometryIds.slice(),n.nextIndexStart=this._nextIndexStart,n.nextVertexStart=this._nextVertexStart,n.geometryCount=this._geometryCount,n.maxInstanceCount=this._maxInstanceCount,n.maxVertexCount=this._maxVertexCount,n.maxIndexCount=this._maxIndexCount,n.geometryInitialized=this._geometryInitialized,n.matricesTexture=this._matricesTexture.toJSON(t),n.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(n.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(n.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(n.boundingBox=this.boundingBox.toJSON()));function s(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?n.background=this.background.toJSON():this.background.isTexture&&(n.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(n.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){n.geometry=s(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let c=o.shapes;if(Array.isArray(c))for(let a=0,l=c.length;a<l;a++){let f=c[a];s(t.shapes,f)}else s(t.shapes,c)}}if(this.isSkinnedMesh&&(n.bindMode=this.bindMode,n.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(t.skeletons,this.skeleton),n.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let c=0,a=this.material.length;c<a;c++)o.push(s(t.materials,this.material[c]));n.material=o}else n.material=s(t.materials,this.material);if(this.children.length>0){n.children=[];for(let o=0;o<this.children.length;o++)n.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){n.animations=[];for(let o=0;o<this.animations.length;o++){let c=this.animations[o];n.animations.push(s(t.animations,c))}}if(e){let o=r(t.geometries),c=r(t.materials),a=r(t.textures),l=r(t.images),f=r(t.shapes),h=r(t.skeletons),u=r(t.animations),m=r(t.nodes);o.length>0&&(A.geometries=o),c.length>0&&(A.materials=c),a.length>0&&(A.textures=a),l.length>0&&(A.images=l),f.length>0&&(A.shapes=f),h.length>0&&(A.skeletons=h),u.length>0&&(A.animations=u),m.length>0&&(A.nodes=m)}return A.object=n,A;function r(o){let c=[];for(let a in o){let l=o[a];delete l.metadata,c.push(l)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let A=0;A<t.children.length;A++){let n=t.children[A];this.add(n.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};Re.DEFAULT_UP=new H(0,1,0);Re.DEFAULT_MATRIX_AUTO_UPDATE=!0;Re.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var zA=class extends Re{constructor(){super(),this.isGroup=!0,this.type="Group"}},ah={type:"move"},nn=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new zA,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new zA,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new H,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new H),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new zA,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new H,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new H,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let A of t.hand.values())this._getHandJoint(e,A)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,A){let n=null,s=null,r=null,o=this._targetRay,c=this._grip,a=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(a&&t.hand){r=!0;for(let B of t.hand.values()){let g=e.getJointPose(B,A),d=this._getHandJoint(a,B);g!==null&&(d.matrix.fromArray(g.transform.matrix),d.matrix.decompose(d.position,d.quaternion,d.scale),d.matrixWorldNeedsUpdate=!0,d.jointRadius=g.radius),d.visible=g!==null}let l=a.joints["index-finger-tip"],f=a.joints["thumb-tip"],h=l.position.distanceTo(f.position),u=.02,m=.005;a.inputState.pinching&&h>u+m?(a.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!a.inputState.pinching&&h<=u-m&&(a.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(s=e.getPose(t.gripSpace,A),s!==null&&(c.matrix.fromArray(s.transform.matrix),c.matrix.decompose(c.position,c.quaternion,c.scale),c.matrixWorldNeedsUpdate=!0,s.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(s.linearVelocity)):c.hasLinearVelocity=!1,s.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(s.angularVelocity)):c.hasAngularVelocity=!1,c.eventsEnabled&&c.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(n=e.getPose(t.targetRaySpace,A),n===null&&s!==null&&(n=s),n!==null&&(o.matrix.fromArray(n.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,n.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(n.linearVelocity)):o.hasLinearVelocity=!1,n.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(n.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(ah)))}return o!==null&&(o.visible=n!==null),c!==null&&(c.visible=s!==null),a!==null&&(a.visible=r!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let A=new zA;A.matrixAutoUpdate=!1,A.visible=!1,t.joints[e.jointName]=A,t.add(A)}return t.joints[e.jointName]}},jc={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},qA={h:0,s:0,l:0},ws={h:0,s:0,l:0};function Mo(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var zt=class{constructor(t,e,A){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,A)}set(t,e,A){if(e===void 0&&A===void 0){let n=t;n&&n.isColor?this.copy(n):typeof n=="number"?this.setHex(n):typeof n=="string"&&this.setStyle(n)}else this.setRGB(t,e,A);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Je){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Xt.colorSpaceToWorking(this,e),this}setRGB(t,e,A,n=Xt.workingColorSpace){return this.r=t,this.g=e,this.b=A,Xt.colorSpaceToWorking(this,n),this}setHSL(t,e,A,n=Xt.workingColorSpace){if(t=Kl(t,1),e=Kt(e,0,1),A=Kt(A,0,1),e===0)this.r=this.g=this.b=A;else{let s=A<=.5?A*(1+e):A+e-A*e,r=2*A-s;this.r=Mo(r,s,t+1/3),this.g=Mo(r,s,t),this.b=Mo(r,s,t-1/3)}return Xt.colorSpaceToWorking(this,n),this}setStyle(t,e=Je){function A(s){s!==void 0&&parseFloat(s)<1&&Rt("Color: Alpha component of "+t+" will be ignored.")}let n;if(n=/^(\w+)\(([^\)]*)\)/.exec(t)){let s,r=n[1],o=n[2];switch(r){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return A(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,e);if(s=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return A(s[4]),this.setRGB(Math.min(100,parseFloat(s[1]))/100,Math.min(100,parseFloat(s[2]))/100,Math.min(100,parseFloat(s[3]))/100,e);break;case"hsl":case"hsla":if(s=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return A(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,e);break;default:Rt("Color: Unknown color model "+t)}}else if(n=/^\#([A-Fa-f\d]+)$/.exec(t)){let s=n[1],r=s.length;if(r===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,e);if(r===6)return this.setHex(parseInt(s,16),e);Rt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Je){let A=jc[t.toLowerCase()];return A!==void 0?this.setHex(A,e):Rt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=GA(t.r),this.g=GA(t.g),this.b=GA(t.b),this}copyLinearToSRGB(t){return this.r=Zi(t.r),this.g=Zi(t.g),this.b=Zi(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Je){return Xt.workingToColorSpace(ze.copy(this),t),Math.round(Kt(ze.r*255,0,255))*65536+Math.round(Kt(ze.g*255,0,255))*256+Math.round(Kt(ze.b*255,0,255))}getHexString(t=Je){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Xt.workingColorSpace){Xt.workingToColorSpace(ze.copy(this),e);let A=ze.r,n=ze.g,s=ze.b,r=Math.max(A,n,s),o=Math.min(A,n,s),c,a,l=(o+r)/2;if(o===r)c=0,a=0;else{let f=r-o;switch(a=l<=.5?f/(r+o):f/(2-r-o),r){case A:c=(n-s)/f+(n<s?6:0);break;case n:c=(s-A)/f+2;break;case s:c=(A-n)/f+4;break}c/=6}return t.h=c,t.s=a,t.l=l,t}getRGB(t,e=Xt.workingColorSpace){return Xt.workingToColorSpace(ze.copy(this),e),t.r=ze.r,t.g=ze.g,t.b=ze.b,t}getStyle(t=Je){Xt.workingToColorSpace(ze.copy(this),t);let e=ze.r,A=ze.g,n=ze.b;return t!==Je?`color(${t} ${e.toFixed(3)} ${A.toFixed(3)} ${n.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(A*255)},${Math.round(n*255)})`}offsetHSL(t,e,A){return this.getHSL(qA),this.setHSL(qA.h+t,qA.s+e,qA.l+A)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,A){return this.r=t.r+(e.r-t.r)*A,this.g=t.g+(e.g-t.g)*A,this.b=t.b+(e.b-t.b)*A,this}lerpHSL(t,e){this.getHSL(qA),t.getHSL(ws);let A=ho(qA.h,ws.h,e),n=ho(qA.s,ws.s,e),s=ho(qA.l,ws.l,e);return this.setHSL(A,n,s),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,A=this.g,n=this.b,s=t.elements;return this.r=s[0]*e+s[3]*A+s[6]*n,this.g=s[1]*e+s[4]*A+s[7]*n,this.b=s[2]*e+s[5]*A+s[8]*n,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},ze=new zt;zt.NAMES=jc;var Ei=class extends Re{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new IA,this.environmentIntensity=1,this.environmentRotation=new IA,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},dA=new H,NA=new H,wo=new H,LA=new H,zi=new H,Gi=new H,ja=new H,Bo=new H,Eo=new H,vo=new H,Co=new we,Io=new we,yo=new we,Ai=class i{constructor(t=new H,e=new H,A=new H){this.a=t,this.b=e,this.c=A}static getNormal(t,e,A,n){n.subVectors(A,e),dA.subVectors(t,e),n.cross(dA);let s=n.lengthSq();return s>0?n.multiplyScalar(1/Math.sqrt(s)):n.set(0,0,0)}static getBarycoord(t,e,A,n,s){dA.subVectors(n,e),NA.subVectors(A,e),wo.subVectors(t,e);let r=dA.dot(dA),o=dA.dot(NA),c=dA.dot(wo),a=NA.dot(NA),l=NA.dot(wo),f=r*a-o*o;if(f===0)return s.set(0,0,0),null;let h=1/f,u=(a*c-o*l)*h,m=(r*l-o*c)*h;return s.set(1-u-m,m,u)}static containsPoint(t,e,A,n){return this.getBarycoord(t,e,A,n,LA)===null?!1:LA.x>=0&&LA.y>=0&&LA.x+LA.y<=1}static getInterpolation(t,e,A,n,s,r,o,c){return this.getBarycoord(t,e,A,n,LA)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(s,LA.x),c.addScaledVector(r,LA.y),c.addScaledVector(o,LA.z),c)}static getInterpolatedAttribute(t,e,A,n,s,r){return Co.setScalar(0),Io.setScalar(0),yo.setScalar(0),Co.fromBufferAttribute(t,e),Io.fromBufferAttribute(t,A),yo.fromBufferAttribute(t,n),r.setScalar(0),r.addScaledVector(Co,s.x),r.addScaledVector(Io,s.y),r.addScaledVector(yo,s.z),r}static isFrontFacing(t,e,A,n){return dA.subVectors(A,e),NA.subVectors(t,e),dA.cross(NA).dot(n)<0}set(t,e,A){return this.a.copy(t),this.b.copy(e),this.c.copy(A),this}setFromPointsAndIndices(t,e,A,n){return this.a.copy(t[e]),this.b.copy(t[A]),this.c.copy(t[n]),this}setFromAttributeAndIndices(t,e,A,n){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,A),this.c.fromBufferAttribute(t,n),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return dA.subVectors(this.c,this.b),NA.subVectors(this.a,this.b),dA.cross(NA).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,A,n,s){return i.getInterpolation(t,this.a,this.b,this.c,e,A,n,s)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let A=this.a,n=this.b,s=this.c,r,o;zi.subVectors(n,A),Gi.subVectors(s,A),Bo.subVectors(t,A);let c=zi.dot(Bo),a=Gi.dot(Bo);if(c<=0&&a<=0)return e.copy(A);Eo.subVectors(t,n);let l=zi.dot(Eo),f=Gi.dot(Eo);if(l>=0&&f<=l)return e.copy(n);let h=c*f-l*a;if(h<=0&&c>=0&&l<=0&&c-l>0)return r=c/(c-l),e.copy(A).addScaledVector(zi,r);vo.subVectors(t,s);let u=zi.dot(vo),m=Gi.dot(vo);if(m>=0&&u<=m)return e.copy(s);let B=u*a-c*m;if(B<=0&&a>=0&&m<=0)return o=a/(a-m),e.copy(A).addScaledVector(Gi,o);let g=l*m-u*f;if(g<=0&&f-l>=0&&u-m>=0)return ja.subVectors(s,n),o=(f-l)/(f-l+(u-m)),e.copy(n).addScaledVector(ja,o);let d=1/(g+B+h);return r=B*d,o=h*d,e.copy(A).addScaledVector(zi,r).addScaledVector(Gi,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},yA=class{constructor(t=new H(1/0,1/0,1/0),e=new H(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,A=t.length;e<A;e+=3)this.expandByPoint(gA.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,A=t.count;e<A;e++)this.expandByPoint(gA.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,A=t.length;e<A;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let A=gA.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(A),this.max.copy(t).add(A),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let A=t.geometry;if(A!==void 0){let s=A.getAttribute("position");if(e===!0&&s!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let r=0,o=s.count;r<o;r++)t.isMesh===!0?t.getVertexPosition(r,gA):gA.fromBufferAttribute(s,r),gA.applyMatrix4(t.matrixWorld),this.expandByPoint(gA);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Bs.copy(t.boundingBox)):(A.boundingBox===null&&A.computeBoundingBox(),Bs.copy(A.boundingBox)),Bs.applyMatrix4(t.matrixWorld),this.union(Bs)}let n=t.children;for(let s=0,r=n.length;s<r;s++)this.expandByObject(n[s],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,gA),gA.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,A;return t.normal.x>0?(e=t.normal.x*this.min.x,A=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,A=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,A+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,A+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,A+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,A+=t.normal.z*this.min.z),e<=-t.constant&&A>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(vn),Es.subVectors(this.max,vn),Oi.subVectors(t.a,vn),ki.subVectors(t.b,vn),ji.subVectors(t.c,vn),$A.subVectors(ki,Oi),ti.subVectors(ji,ki),gi.subVectors(Oi,ji);let e=[0,-$A.z,$A.y,0,-ti.z,ti.y,0,-gi.z,gi.y,$A.z,0,-$A.x,ti.z,0,-ti.x,gi.z,0,-gi.x,-$A.y,$A.x,0,-ti.y,ti.x,0,-gi.y,gi.x,0];return!xo(e,Oi,ki,ji,Es)||(e=[1,0,0,0,1,0,0,0,1],!xo(e,Oi,ki,ji,Es))?!1:(vs.crossVectors($A,ti),e=[vs.x,vs.y,vs.z],xo(e,Oi,ki,ji,Es))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,gA).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(gA).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(YA[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),YA[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),YA[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),YA[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),YA[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),YA[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),YA[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),YA[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(YA),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},YA=[new H,new H,new H,new H,new H,new H,new H,new H],gA=new H,Bs=new yA,Oi=new H,ki=new H,ji=new H,$A=new H,ti=new H,gi=new H,vn=new H,Es=new H,vs=new H,pi=new H;function xo(i,t,e,A,n){for(let s=0,r=i.length-3;s<=r;s+=3){pi.fromArray(i,s);let o=n.x*Math.abs(pi.x)+n.y*Math.abs(pi.y)+n.z*Math.abs(pi.z),c=t.dot(pi),a=e.dot(pi),l=A.dot(pi);if(Math.max(-Math.max(c,a,l),Math.min(c,a,l))>o)return!1}return!0}var xe=new H,Cs=new jt,ch=0,AA=class extends CA{constructor(t,e,A=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:ch++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=A,this.usage=Yc,this.updateRanges=[],this.gpuType=lA,this.version=0,this._normalizationScale=t!==void 0?fa(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,A){t*=this.itemSize,A*=e.itemSize;for(let n=0,s=this.itemSize;n<s;n++)this.array[t+n]=e.array[A+n];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,A=this.count;e<A;e++)Cs.fromBufferAttribute(this,e),Cs.applyMatrix3(t),this.setXY(e,Cs.x,Cs.y);else if(this.itemSize===3)for(let e=0,A=this.count;e<A;e++)xe.fromBufferAttribute(this,e),xe.applyMatrix3(t),this.setXYZ(e,xe.x,xe.y,xe.z);return this}applyMatrix4(t){for(let e=0,A=this.count;e<A;e++)xe.fromBufferAttribute(this,e),xe.applyMatrix4(t),this.setXYZ(e,xe.x,xe.y,xe.z);return this}applyNormalMatrix(t){for(let e=0,A=this.count;e<A;e++)xe.fromBufferAttribute(this,e),xe.applyNormalMatrix(t),this.setXYZ(e,xe.x,xe.y,xe.z);return this}transformDirection(t){for(let e=0,A=this.count;e<A;e++)xe.fromBufferAttribute(this,e),xe.transformDirection(t),this.setXYZ(e,xe.x,xe.y,xe.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let A=this.array[t*this.itemSize+e];return this.normalized&&(A=this._denormalize(A)),A}setComponent(t,e,A){return this.normalized&&(A=this._normalize(A)),this.array[t*this.itemSize+e]=A,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,A){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),A=this._normalize(A)),this.array[t+0]=e,this.array[t+1]=A,this}setXYZ(t,e,A,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),A=this._normalize(A),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=A,this.array[t+2]=n,this}setXYZW(t,e,A,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),A=this._normalize(A),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=A,this.array[t+2]=n,this.array[t+3]=s,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Zl(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):ql(t,this.array)}};var Tn=class extends AA{constructor(t,e,A){super(new Uint16Array(t),e,A)}};var Fn=class extends AA{constructor(t,e,A){super(new Uint32Array(t),e,A)}};var cA=class extends AA{constructor(t,e,A){super(new Float32Array(t),e,A)}},lh=new yA,Cn=new H,Do=new H,ii=class{constructor(t=new H,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let A=this.center;e!==void 0?A.copy(e):lh.setFromPoints(t).getCenter(A);let n=0;for(let s=0,r=t.length;s<r;s++)n=Math.max(n,A.distanceToSquared(t[s]));return this.radius=Math.sqrt(n),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let A=this.center.distanceToSquared(t);return e.copy(t),A>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Cn.subVectors(t,this.center);let e=Cn.lengthSq();if(e>this.radius*this.radius){let A=Math.sqrt(e),n=(A-this.radius)*.5;this.center.addScaledVector(Cn,n/A),this.radius+=n}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Do.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Cn.copy(t.center).add(Do)),this.expandByPoint(Cn.copy(t.center).sub(Do))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},hh=0,oA=new re,Qo=new Re,Ji=new H,tA=new yA,In=new yA,Te=new H,ni=class i extends CA{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:hh++}),this.uuid=is(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Wl(t)?Fn:Tn)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,A=0){this.groups.push({start:t,count:e,materialIndex:A})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let A=this.attributes.normal;if(A!==void 0){let s=new Nt().getNormalMatrix(t);A.applyNormalMatrix(s),A.needsUpdate=!0}let n=this.attributes.tangent;return n!==void 0&&(n.transformDirection(t),n.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return oA.makeRotationFromQuaternion(t),this.applyMatrix4(oA),this}rotateX(t){return oA.makeRotationX(t),this.applyMatrix4(oA),this}rotateY(t){return oA.makeRotationY(t),this.applyMatrix4(oA),this}rotateZ(t){return oA.makeRotationZ(t),this.applyMatrix4(oA),this}translate(t,e,A){return oA.makeTranslation(t,e,A),this.applyMatrix4(oA),this}scale(t,e,A){return oA.makeScale(t,e,A),this.applyMatrix4(oA),this}lookAt(t){return Qo.lookAt(t),Qo.updateMatrix(),this.applyMatrix4(Qo.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ji).negate(),this.translate(Ji.x,Ji.y,Ji.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let A=[];for(let n=0,s=t.length;n<s;n++){let r=t[n];A.push(r.x,r.y,r.z||0)}this.setAttribute("position",new cA(A,3))}else{let A=Math.min(t.length,e.count);for(let n=0;n<A;n++){let s=t[n];e.setXYZ(n,s.x,s.y,s.z||0)}t.length>e.count&&Rt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new yA);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Ut("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new H(-1/0,-1/0,-1/0),new H(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let A=0,n=e.length;A<n;A++){let s=e[A];tA.setFromBufferAttribute(s),this.morphTargetsRelative?(Te.addVectors(this.boundingBox.min,tA.min),this.boundingBox.expandByPoint(Te),Te.addVectors(this.boundingBox.max,tA.max),this.boundingBox.expandByPoint(Te)):(this.boundingBox.expandByPoint(tA.min),this.boundingBox.expandByPoint(tA.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Ut('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ii);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Ut("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new H,1/0);return}if(t){let A=this.boundingSphere.center;if(tA.setFromBufferAttribute(t),e)for(let s=0,r=e.length;s<r;s++){let o=e[s];In.setFromBufferAttribute(o),this.morphTargetsRelative?(Te.addVectors(tA.min,In.min),tA.expandByPoint(Te),Te.addVectors(tA.max,In.max),tA.expandByPoint(Te)):(tA.expandByPoint(In.min),tA.expandByPoint(In.max))}tA.getCenter(A);let n=0;for(let s=0,r=t.count;s<r;s++)Te.fromBufferAttribute(t,s),n=Math.max(n,A.distanceToSquared(Te));if(e)for(let s=0,r=e.length;s<r;s++){let o=e[s],c=this.morphTargetsRelative;for(let a=0,l=o.count;a<l;a++)Te.fromBufferAttribute(o,a),c&&(Ji.fromBufferAttribute(t,a),Te.add(Ji)),n=Math.max(n,A.distanceToSquared(Te))}this.boundingSphere.radius=Math.sqrt(n),isNaN(this.boundingSphere.radius)&&Ut('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Ut("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let A=e.position,n=e.normal,s=e.uv,r=this.getAttribute("tangent");(r===void 0||r.count!==A.count)&&(r=new AA(new Float32Array(4*A.count),4),this.setAttribute("tangent",r));let o=[],c=[],a=new Uint8Array(A.count);for(let U=0;U<A.count;U++)o[U]=new H,c[U]=new H;let l=new H,f=new H,h=new H,u=new jt,m=new jt,B=new jt,g=new H,d=new H;function E(U,T,b){a[U]=a[T]=a[b]=1,l.fromBufferAttribute(A,U),f.fromBufferAttribute(A,T),h.fromBufferAttribute(A,b),u.fromBufferAttribute(s,U),m.fromBufferAttribute(s,T),B.fromBufferAttribute(s,b),f.sub(l),h.sub(l),m.sub(u),B.sub(u);let L=1/(m.x*B.y-B.x*m.y);isFinite(L)&&(g.copy(f).multiplyScalar(B.y).addScaledVector(h,-m.y).multiplyScalar(L),d.copy(h).multiplyScalar(m.x).addScaledVector(f,-B.x).multiplyScalar(L),o[U].add(g),o[T].add(g),o[b].add(g),c[U].add(d),c[T].add(d),c[b].add(d))}let Q=this.groups;Q.length===0&&(Q=[{start:0,count:t.count}]);for(let U=0,T=Q.length;U<T;++U){let b=Q[U],L=b.start,O=b.count;for(let S=L,j=L+O;S<j;S+=3)E(t.getX(S+0),t.getX(S+1),t.getX(S+2))}let I=new H,x=new H,y=new H,p=new H;function v(U){y.fromBufferAttribute(n,U),p.copy(y);let T=o[U];I.copy(T),I.sub(y.multiplyScalar(y.dot(T))).normalize(),x.crossVectors(p,T);let L=x.dot(c[U])<0?-1:1;r.setXYZW(U,I.x,I.y,I.z,L)}for(let U=0,T=A.count;U<T;++U)a[U]&&v(U);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let A=this.getAttribute("normal");if(A===void 0||A.count!==e.count)A=new AA(new Float32Array(e.count*3),3),this.setAttribute("normal",A);else for(let h=0,u=A.count;h<u;h++)A.setXYZ(h,0,0,0);let n=new H,s=new H,r=new H,o=new H,c=new H,a=new H,l=new H,f=new H;if(t)for(let h=0,u=t.count;h<u;h+=3){let m=t.getX(h+0),B=t.getX(h+1),g=t.getX(h+2);n.fromBufferAttribute(e,m),s.fromBufferAttribute(e,B),r.fromBufferAttribute(e,g),l.subVectors(r,s),f.subVectors(n,s),l.cross(f),o.fromBufferAttribute(A,m),c.fromBufferAttribute(A,B),a.fromBufferAttribute(A,g),o.add(l),c.add(l),a.add(l),A.setXYZ(m,o.x,o.y,o.z),A.setXYZ(B,c.x,c.y,c.z),A.setXYZ(g,a.x,a.y,a.z)}else for(let h=0,u=e.count;h<u;h+=3)n.fromBufferAttribute(e,h+0),s.fromBufferAttribute(e,h+1),r.fromBufferAttribute(e,h+2),l.subVectors(r,s),f.subVectors(n,s),l.cross(f),A.setXYZ(h+0,l.x,l.y,l.z),A.setXYZ(h+1,l.x,l.y,l.z),A.setXYZ(h+2,l.x,l.y,l.z);this.normalizeNormals(),A.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,A=t.count;e<A;e++)Te.fromBufferAttribute(t,e),Te.normalize(),t.setXYZ(e,Te.x,Te.y,Te.z)}toNonIndexed(){function t(o,c){let a=o.array,l=o.itemSize,f=o.normalized,h=new a.constructor(c.length*l),u=0,m=0;for(let B=0,g=c.length;B<g;B++){o.isInterleavedBufferAttribute?u=c[B]*o.data.stride+o.offset:u=c[B]*l;for(let d=0;d<l;d++)h[m++]=a[u++]}return new AA(h,l,f)}if(this.index===null)return Rt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,A=this.index.array,n=this.attributes;for(let o in n){let c=n[o],a=t(c,A);e.setAttribute(o,a)}let s=this.morphAttributes;for(let o in s){let c=[],a=s[o];for(let l=0,f=a.length;l<f;l++){let h=a[l],u=t(h,A);c.push(u)}e.morphAttributes[o]=c}e.morphTargetsRelative=this.morphTargetsRelative;let r=this.groups;for(let o=0,c=r.length;o<c;o++){let a=r[o];e.addGroup(a.start,a.count,a.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let c=this.parameters;for(let a in c)c[a]!==void 0&&(t[a]=c[a]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let A=this.attributes;for(let c in A){let a=A[c];t.data.attributes[c]=a.toJSON(t.data)}let n={},s=!1;for(let c in this.morphAttributes){let a=this.morphAttributes[c],l=[];for(let f=0,h=a.length;f<h;f++){let u=a[f];l.push(u.toJSON(t.data))}l.length>0&&(n[c]=l,s=!0)}s&&(t.data.morphAttributes=n,t.data.morphTargetsRelative=this.morphTargetsRelative);let r=this.groups;r.length>0&&(t.data.groups=JSON.parse(JSON.stringify(r)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let A=t.index;A!==null&&this.setIndex(A.clone());let n=t.attributes;for(let a in n){let l=n[a];this.setAttribute(a,l.clone(e))}let s=t.morphAttributes;for(let a in s){let l=[],f=s[a];for(let h=0,u=f.length;h<u;h++)l.push(f[h].clone(e));this.morphAttributes[a]=l}this.morphTargetsRelative=t.morphTargetsRelative;let r=t.groups;for(let a=0,l=r.length;a<l;a++){let f=r[a];this.addGroup(f.start,f.count,f.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var Po=new H,fh=new H,uh=new Nt,eA=class{constructor(t=new H(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,A,n){return this.normal.set(t,e,A),this.constant=n,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,A){let n=Po.subVectors(A,e).cross(fh.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(n,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,A=!0){let n=t.delta(Po),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return A===!0&&(r<0||r>1)?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),A=this.distanceToPoint(t.end);return e<0&&A>0||A<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let A=e||uh.getNormalMatrix(t),n=this.coplanarPoint(Po).applyMatrix4(t),s=this.normal.applyMatrix3(A).normalize();return this.constant=-n.dot(s),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},dh=0,kA=class extends CA{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:dh++}),this.uuid=is(),this.name="",this.type="Material",this.blending=an,this.side=hi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Jo,this.blendDst=Vo,this.blendEquation=yi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new zt(0,0,0),this.blendAlpha=0,this.depthFunc=qi,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Fc,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ys,this.stencilZFail=Ys,this.stencilZPass=Ys,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let A=t[e];if(A===void 0){Rt(`Material: parameter '${e}' has value of undefined.`);continue}let n=this[e];if(n===void 0){Rt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}n&&n.isColor?n.set(A):n&&n.isVector2&&A&&A.isVector2||n&&n.isEuler&&A&&A.isEuler||n&&n.isVector3&&A&&A.isVector3?n.copy(A):this[e]=A}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let A={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};A.uuid=this.uuid,A.type=this.type,A.blending=this.blending,A.side=this.side,A.shadowSide=this.shadowSide,A.vertexColors=this.vertexColors,A.opacity=this.opacity,A.transparent=this.transparent,A.blendSrc=this.blendSrc,A.blendDst=this.blendDst,A.blendEquation=this.blendEquation,A.blendSrcAlpha=this.blendSrcAlpha,A.blendDstAlpha=this.blendDstAlpha,A.blendEquationAlpha=this.blendEquationAlpha,A.blendColor=this.blendColor.getHex(),A.blendAlpha=this.blendAlpha,A.depthFunc=this.depthFunc,A.depthTest=this.depthTest,A.depthWrite=this.depthWrite,A.colorWrite=this.colorWrite,A.clipIntersection=this.clipIntersection,A.clipShadows=this.clipShadows,A.stencilWriteMask=this.stencilWriteMask,A.stencilFunc=this.stencilFunc,A.stencilRef=this.stencilRef,A.stencilFuncMask=this.stencilFuncMask,A.stencilFail=this.stencilFail,A.stencilZFail=this.stencilZFail,A.stencilZPass=this.stencilZPass,A.stencilWrite=this.stencilWrite,A.polygonOffset=this.polygonOffset,A.polygonOffsetFactor=this.polygonOffsetFactor,A.polygonOffsetUnits=this.polygonOffsetUnits,A.dithering=this.dithering,A.alphaTest=this.alphaTest,A.alphaHash=this.alphaHash,A.alphaToCoverage=this.alphaToCoverage,A.premultipliedAlpha=this.premultipliedAlpha,A.forceSinglePass=this.forceSinglePass,A.allowOverride=this.allowOverride,A.visible=this.visible,A.toneMapped=this.toneMapped,A.name=this.name,this.color&&this.color.isColor&&(A.color=this.color.getHex()),this.roughness!==void 0&&(A.roughness=this.roughness),this.metalness!==void 0&&(A.metalness=this.metalness),this.sheen!==void 0&&(A.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(A.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(A.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(A.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(A.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(A.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(A.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(A.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(A.shininess=this.shininess),this.clearcoat!==void 0&&(A.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(A.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(A.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(A.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(A.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(A.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(A.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,A.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(A.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(A.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(A.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(A.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(A.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(A.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(A.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(A.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(A.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(A.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(A.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(A.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(A.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(A.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(A.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(A.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(A.lightMap=this.lightMap.toJSON(t).uuid,A.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(A.aoMap=this.aoMap.toJSON(t).uuid,A.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(A.bumpMap=this.bumpMap.toJSON(t).uuid,A.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(A.normalMap=this.normalMap.toJSON(t).uuid,A.normalMapType=this.normalMapType,A.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(A.displacementMap=this.displacementMap.toJSON(t).uuid,A.displacementScale=this.displacementScale,A.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(A.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(A.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(A.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(A.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(A.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(A.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(A.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(A.combine=this.combine)),this.envMapRotation!==void 0&&(A.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(A.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(A.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(A.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(A.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(A.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(A.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(A.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(A.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(A.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(A.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(A.size=this.size),this.sizeAttenuation!==void 0&&(A.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(A.clippingPlanes=this.clippingPlanes.map(s=>s.toJSON())),this.rotation!==void 0&&(A.rotation=this.rotation),this.depthPacking!==void 0&&(A.depthPacking=this.depthPacking),this.linewidth!==void 0&&(A.linewidth=this.linewidth),this.linecap!==void 0&&(A.linecap=this.linecap),this.linejoin!==void 0&&(A.linejoin=this.linejoin),this.dashSize!==void 0&&(A.dashSize=this.dashSize),this.gapSize!==void 0&&(A.gapSize=this.gapSize),this.scale!==void 0&&(A.scale=this.scale),this.wireframe!==void 0&&(A.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(A.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(A.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(A.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(A.flatShading=this.flatShading),this.fog!==void 0&&(A.fog=this.fog),Object.keys(this.userData).length>0&&(A.userData=this.userData);function n(s){let r=[];for(let o in s){let c=s[o];delete c.metadata,r.push(c)}return r}if(e){let s=n(t.textures),r=n(t.images);s.length>0&&(A.textures=s),r.length>0&&(A.images=r)}return A}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new zt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(A=>new eA().fromJSON(A))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let A=t.normalScale;Array.isArray(A)===!1&&(A=[A,A]),this.normalScale=new jt().fromArray(A)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new jt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,A=null;if(e!==null){let n=e.length;A=new Array(n);for(let s=0;s!==n;++s)A[s]=e[s].clone()}return this.clippingPlanes=A,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var HA=new H,So=new H,Is=new H,ys=new H,bn=class{constructor(t=new H,e=new H(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,HA)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let A=e.dot(this.direction);return A<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,A)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=HA.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(HA.copy(this.origin).addScaledVector(this.direction,e),HA.distanceToSquared(t))}distanceSqToSegment(t,e,A,n){So.copy(t).add(e).multiplyScalar(.5),Is.copy(e).sub(t).normalize(),ys.copy(this.origin).sub(So);let s=t.distanceTo(e)*.5,r=-this.direction.dot(Is),o=ys.dot(this.direction),c=-ys.dot(Is),a=ys.lengthSq(),l=Math.abs(1-r*r),f,h,u,m;if(l>0)if(f=r*c-o,h=r*o-c,m=s*l,f>=0)if(h>=-m)if(h<=m){let B=1/l;f*=B,h*=B,u=f*(f+r*h+2*o)+h*(r*f+h+2*c)+a}else h=s,f=Math.max(0,-(r*h+o)),u=-f*f+h*(h+2*c)+a;else h=-s,f=Math.max(0,-(r*h+o)),u=-f*f+h*(h+2*c)+a;else h<=-m?(f=Math.max(0,-(-r*s+o)),h=f>0?-s:Math.min(Math.max(-s,-c),s),u=-f*f+h*(h+2*c)+a):h<=m?(f=0,h=Math.min(Math.max(-s,-c),s),u=h*(h+2*c)+a):(f=Math.max(0,-(r*s+o)),h=f>0?s:Math.min(Math.max(-s,-c),s),u=-f*f+h*(h+2*c)+a);else h=r>0?-s:s,f=Math.max(0,-(r*h+o)),u=-f*f+h*(h+2*c)+a;return A&&A.copy(this.origin).addScaledVector(this.direction,f),n&&n.copy(So).addScaledVector(Is,h),u}intersectSphere(t,e){if(t.radius<0)return null;HA.subVectors(t.center,this.origin);let A=HA.dot(this.direction),n=HA.dot(HA)-A*A,s=t.radius*t.radius;if(n>s)return null;let r=Math.sqrt(s-n),o=A-r,c=A+r;return c<0?null:o<0?this.at(c,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let A=-(this.origin.dot(t.normal)+t.constant)/e;return A>=0?A:null}intersectPlane(t,e){let A=this.distanceToPlane(t);return A===null?null:this.at(A,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let A,n,s,r,o,c,a=1/this.direction.x,l=1/this.direction.y,f=1/this.direction.z,h=this.origin;return a>=0?(A=(t.min.x-h.x)*a,n=(t.max.x-h.x)*a):(A=(t.max.x-h.x)*a,n=(t.min.x-h.x)*a),l>=0?(s=(t.min.y-h.y)*l,r=(t.max.y-h.y)*l):(s=(t.max.y-h.y)*l,r=(t.min.y-h.y)*l),A>r||s>n||((s>A||isNaN(A))&&(A=s),(r<n||isNaN(n))&&(n=r),f>=0?(o=(t.min.z-h.z)*f,c=(t.max.z-h.z)*f):(o=(t.max.z-h.z)*f,c=(t.min.z-h.z)*f),A>c||o>n)||((o>A||A!==A)&&(A=o),(c<n||n!==n)&&(n=c),n<0)?null:this.at(A>=0?A:n,e)}intersectsBox(t){return this.intersectBox(t,HA)!==null}intersectTriangle(t,e,A,n,s){let r=this.origin,o=this.direction,c=o.x,a=o.y,l=o.z,f=t.x-r.x,h=t.y-r.y,u=t.z-r.z,m=e.x-r.x,B=e.y-r.y,g=e.z-r.z,d=A.x-r.x,E=A.y-r.y,Q=A.z-r.z,I=Math.abs(c),x=Math.abs(a),y=Math.abs(l),p,v,U,T,b,L,O,S,j,J,G,nt;if(I>=x&&I>=y?(U=c,L=f,j=m,nt=d,c>=0?(p=a,v=l,T=h,b=u,O=B,S=g,J=E,G=Q):(p=l,v=a,T=u,b=h,O=g,S=B,J=Q,G=E)):x>=y?(U=a,L=h,j=B,nt=E,a>=0?(p=l,v=c,T=u,b=f,O=g,S=m,J=Q,G=d):(p=c,v=l,T=f,b=u,O=m,S=g,J=d,G=Q)):(U=l,L=u,j=g,nt=Q,l>=0?(p=c,v=a,T=f,b=h,O=m,S=B,J=d,G=E):(p=a,v=c,T=h,b=f,O=B,S=m,J=E,G=d)),U===0)return null;let V=p/U,tt=v/U,et=1/U,Ct=T-V*L,Ft=b-tt*L,X=O-V*j,pt=S-tt*j,Et=J-V*nt,St=G-tt*nt,Mt=Et*pt-St*X,Lt=Ct*St-Ft*Et,Be=X*Ft-pt*Ct;if(n){if(Mt<0||Lt<0||Be<0)return null}else if((Mt<0||Lt<0||Be<0)&&(Mt>0||Lt>0||Be>0))return null;let bt=Mt+Lt+Be;if(bt===0)return null;let te=et*(Mt*L+Lt*j+Be*nt);return(bt>0?te<0:te>0)?null:this.at(te/bt,s)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},$s=class extends kA{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new zt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new IA,this.combine=gr,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},Ja=new re,mi=new bn,xs=new ii,Va=new H,Ds=new H,Qs=new H,Ps=new H,_o=new H,Ss=new H,Wa=new H,_s=new H,de=class extends Re{constructor(t=new ni,e=new $s){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,A=Object.keys(e);if(A.length>0){let n=e[A[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,r=n.length;s<r;s++){let o=n[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}getVertexPosition(t,e){let A=this.geometry,n=A.attributes.position,s=A.morphAttributes.position,r=A.morphTargetsRelative;e.fromBufferAttribute(n,t);let o=this.morphTargetInfluences;if(s&&o){Ss.set(0,0,0);for(let c=0,a=s.length;c<a;c++){let l=o[c],f=s[c];l!==0&&(_o.fromBufferAttribute(f,t),r?Ss.addScaledVector(_o,l):Ss.addScaledVector(_o.sub(e),l))}e.add(Ss)}return e}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let A=this.geometry,n=this.material,s=this.matrixWorld;n!==void 0&&(A.boundingSphere===null&&A.computeBoundingSphere(),xs.copy(A.boundingSphere),xs.applyMatrix4(s),mi.copy(t.ray).recast(t.near),!(xs.containsPoint(mi.origin)===!1&&(mi.intersectSphere(xs,Va)===null||mi.origin.distanceToSquared(Va)>(t.far-t.near)**2))&&(Ja.copy(s).invert(),mi.copy(t.ray).applyMatrix4(Ja),!(A.boundingBox!==null&&mi.intersectsBox(A.boundingBox)===!1)&&this._computeIntersections(t,e,mi)))}_computeIntersections(t,e,A){let n,s=this.geometry,r=this.material,o=s.index,c=s.attributes.position,a=s.attributes.uv,l=s.attributes.uv1,f=s.attributes.normal,h=s.groups,u=s.drawRange;if(o!==null)if(Array.isArray(r))for(let m=0,B=h.length;m<B;m++){let g=h[m],d=r[g.materialIndex],E=Math.max(g.start,u.start),Q=Math.min(o.count,Math.min(g.start+g.count,u.start+u.count));for(let I=E,x=Q;I<x;I+=3){let y=o.getX(I),p=o.getX(I+1),v=o.getX(I+2);n=Ts(this,d,t,A,a,l,f,y,p,v),n&&(n.faceIndex=Math.floor(I/3),n.face.materialIndex=g.materialIndex,e.push(n))}}else{let m=Math.max(0,u.start),B=Math.min(o.count,u.start+u.count);for(let g=m,d=B;g<d;g+=3){let E=o.getX(g),Q=o.getX(g+1),I=o.getX(g+2);n=Ts(this,r,t,A,a,l,f,E,Q,I),n&&(n.faceIndex=Math.floor(g/3),e.push(n))}}else if(c!==void 0)if(Array.isArray(r))for(let m=0,B=h.length;m<B;m++){let g=h[m],d=r[g.materialIndex],E=Math.max(g.start,u.start),Q=Math.min(c.count,Math.min(g.start+g.count,u.start+u.count));for(let I=E,x=Q;I<x;I+=3){let y=I,p=I+1,v=I+2;n=Ts(this,d,t,A,a,l,f,y,p,v),n&&(n.faceIndex=Math.floor(I/3),n.face.materialIndex=g.materialIndex,e.push(n))}}else{let m=Math.max(0,u.start),B=Math.min(c.count,u.start+u.count);for(let g=m,d=B;g<d;g+=3){let E=g,Q=g+1,I=g+2;n=Ts(this,r,t,A,a,l,f,E,Q,I),n&&(n.faceIndex=Math.floor(g/3),e.push(n))}}}};function gh(i,t,e,A,n,s,r,o){let c;if(t.side===Ue?c=A.intersectTriangle(r,s,n,!0,o):c=A.intersectTriangle(n,s,r,t.side===hi,o),c===null)return null;_s.copy(o),_s.applyMatrix4(i.matrixWorld);let a=e.ray.origin.distanceTo(_s);return a<e.near||a>e.far?null:{distance:a,point:_s.clone(),object:i}}function Ts(i,t,e,A,n,s,r,o,c,a){i.getVertexPosition(o,Ds),i.getVertexPosition(c,Qs),i.getVertexPosition(a,Ps);let l=gh(i,t,e,A,Ds,Qs,Ps,Wa);if(l){let f=new H;Ai.getBarycoord(Wa,Ds,Qs,Ps,f),n&&(l.uv=Ai.getInterpolatedAttribute(n,o,c,a,f,new jt)),s&&(l.uv1=Ai.getInterpolatedAttribute(s,o,c,a,f,new jt)),r&&(l.normal=Ai.getInterpolatedAttribute(r,o,c,a,f,new H),l.normal.dot(A.direction)>0&&l.normal.multiplyScalar(-1));let h={a:o,b:c,c:a,normal:new H,materialIndex:0};Ai.getNormal(Ds,Qs,Ps,h.normal),l.face=h,l.barycoord=f}return l}var Rn=class extends We{constructor(t=null,e=1,A=1,n,s,r,o,c,a=Fe,l=Fe,f,h){super(null,r,o,c,a,l,n,s,f,h),this.isDataTexture=!0,this.image={data:t,width:e,height:A},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var vi=class extends AA{constructor(t,e,A,n=1){super(t,e,A),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=n}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Vi=new re,Xa=new re,Fs=[],Ka=new yA,ph=new re,yn=new de,xn=new ii,si=class extends de{constructor(t,e,A){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new vi(new Float32Array(A*16),16),this.instanceColor=null,this.morphTexture=null,this.count=A,this.boundingBox=null,this.boundingSphere=null;for(let n=0;n<A;n++)this.setMatrixAt(n,ph)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new yA),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let A=0;A<e;A++)this.getMatrixAt(A,Vi),Ka.copy(t.boundingBox).applyMatrix4(Vi),this.boundingBox.union(Ka)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new ii),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let A=0;A<e;A++)this.getMatrixAt(A,Vi),xn.copy(t.boundingSphere).applyMatrix4(Vi),this.boundingSphere.union(xn)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let A=e.morphTargetInfluences,n=this.morphTexture.source.data.data,s=A.length+1,r=t*s+1;for(let o=0;o<A.length;o++)A[o]=n[r+o]}raycast(t,e){let A=this.matrixWorld,n=this.count;if(yn.geometry=this.geometry,yn.material=this.material,yn.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),xn.copy(this.boundingSphere),xn.applyMatrix4(A),t.ray.intersectsSphere(xn)!==!1))for(let s=0;s<n;s++){this.getMatrixAt(s,Vi),Xa.multiplyMatrices(A,Vi),yn.matrixWorld=Xa,yn.raycast(t,Fs);for(let r=0,o=Fs.length;r<o;r++){let c=Fs[r];c.instanceId=s,c.object=this,e.push(c)}Fs.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new vi(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let A=e.morphTargetInfluences,n=A.length+1;this.morphTexture===null&&(this.morphTexture=new Rn(new Float32Array(n*this.count),n,this.count,vr,lA));let s=this.morphTexture.source.data.data,r=0;for(let a=0;a<A.length;a++)r+=A[a];let o=this.geometry.morphTargetsRelative?1:1-r,c=n*t;return s[c]=o,s.set(A,c+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Mi=new ii,mh=new jt(.5,.5),bs=new H,ri=class{constructor(t=new eA,e=new eA,A=new eA,n=new eA,s=new eA,r=new eA){this.planes=[t,e,A,n,s,r]}set(t,e,A,n,s,r){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(A),o[3].copy(n),o[4].copy(s),o[5].copy(r),this}copy(t){let e=this.planes;for(let A=0;A<6;A++)e[A].copy(t.planes[A]);return this}setFromProjectionMatrix(t,e=aA,A=!1){let n=this.planes,s=t.elements,r=s[0],o=s[1],c=s[2],a=s[3],l=s[4],f=s[5],h=s[6],u=s[7],m=s[8],B=s[9],g=s[10],d=s[11],E=s[12],Q=s[13],I=s[14],x=s[15];if(n[0].setComponents(a-r,u-l,d-m,x-E).normalize(),n[1].setComponents(a+r,u+l,d+m,x+E).normalize(),n[2].setComponents(a+o,u+f,d+B,x+Q).normalize(),n[3].setComponents(a-o,u-f,d-B,x-Q).normalize(),A)n[4].setComponents(c,h,g,I).normalize(),n[5].setComponents(a-c,u-h,d-g,x-I).normalize();else if(n[4].setComponents(a-c,u-h,d-g,x-I).normalize(),e===aA)n[5].setComponents(a+c,u+h,d+g,x+I).normalize();else if(e===$i)n[5].setComponents(c,h,g,I).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Mi.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Mi.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Mi)}intersectsSprite(t){Mi.center.set(0,0,0);let e=mh.distanceTo(t.center);return Mi.radius=.7071067811865476+e,Mi.applyMatrix4(t.matrixWorld),this.intersectsSphere(Mi)}intersectsSphere(t){let e=this.planes,A=t.center,n=-t.radius;for(let s=0;s<6;s++)if(e[s].distanceToPoint(A)<n)return!1;return!0}intersectsBox(t){let e=this.planes;for(let A=0;A<6;A++){let n=e[A];if(bs.x=n.normal.x>0?t.max.x:t.min.x,bs.y=n.normal.y>0?t.max.y:t.min.y,bs.z=n.normal.z>0?t.max.z:t.min.z,n.distanceToPoint(bs)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let A=0;A<6;A++)if(e[A].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Za=new re,tr=class i{constructor(){this.coordinateSystem=aA,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,A=this._frustums;for(let n=0;n<e.length;n++){let s=e[n];Za.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse),A[n]===void 0&&(A[n]=new ri),A[n].setFromProjectionMatrix(Za,s.coordinateSystem,s.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let A=0;A<this._count;A++)if(e[A].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let A=0;A<this._count;A++)if(e[A].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let A=0;A<this._count;A++)if(e[A].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let A=0;A<this._count;A++)if(e[A].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let A=0;A<this._count;A++)if(e[A].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,A=t._frustums;for(let n=0;n<t._count;n++)e[n]===void 0&&(e[n]=new ri),e[n].copy(A[n]);return this._count=t._count,this}clone(){return new i().copy(this)}};var Un=class extends We{constructor(t=[],e=xi,A,n,s,r,o,c,a,l){super(t,e,A,n,s,r,o,c,a,l),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},sn=class extends We{constructor(t,e,A,n,s,r,o,c,a){super(t,e,A,n,s,r,o,c,a),this.isCanvasTexture=!0,this.needsUpdate=!0}};var jA=class extends We{constructor(t,e,A=pA,n,s,r,o=Fe,c=Fe,a,l=OA,f=1){if(l!==OA&&l!==VA)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let h={width:t,height:e,depth:f};super(h,n,s,r,o,c,l,A,a),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new en(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},Nn=class extends jA{constructor(t,e=pA,A=xi,n,s,r=Fe,o=Fe,c,a=OA){let l={width:t,height:t,depth:1},f=[l,l,l,l,l,l];super(t,t,e,A,n,s,r,o,c,a),this.image=f,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},Ln=class extends We{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},xA=class i extends ni{constructor(t=1,e=1,A=1,n=1,s=1,r=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:A,widthSegments:n,heightSegments:s,depthSegments:r};let o=this;n=Math.floor(n),s=Math.floor(s),r=Math.floor(r);let c=[],a=[],l=[],f=[],h=0,u=0;m("z","y","x",-1,-1,A,e,t,r,s,0),m("z","y","x",1,-1,A,e,-t,r,s,1),m("x","z","y",1,1,t,A,e,n,r,2),m("x","z","y",1,-1,t,A,-e,n,r,3),m("x","y","z",1,-1,t,e,A,n,s,4),m("x","y","z",-1,-1,t,e,-A,n,s,5),this.setIndex(c),this.setAttribute("position",new cA(a,3)),this.setAttribute("normal",new cA(l,3)),this.setAttribute("uv",new cA(f,2));function m(B,g,d,E,Q,I,x,y,p,v,U){let T=I/p,b=x/v,L=I/2,O=x/2,S=y/2,j=p+1,J=v+1,G=0,nt=0,V=new H;for(let tt=0;tt<J;tt++){let et=tt*b-O;for(let Ct=0;Ct<j;Ct++){let Ft=Ct*T-L;V[B]=Ft*E,V[g]=et*Q,V[d]=S,a.push(V.x,V.y,V.z),V[B]=0,V[g]=0,V[d]=y>0?1:-1,l.push(V.x,V.y,V.z),f.push(Ct/p),f.push(1-tt/v),G+=1}}for(let tt=0;tt<v;tt++)for(let et=0;et<p;et++){let Ct=h+et+j*tt,Ft=h+et+j*(tt+1),X=h+(et+1)+j*(tt+1),pt=h+(et+1)+j*tt;c.push(Ct,Ft,pt),c.push(Ft,X,pt),nt+=6}o.addGroup(u,nt,U),u+=nt,h+=G}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var DA=class i extends ni{constructor(t=1,e=1,A=1,n=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:A,heightSegments:n};let s=t/2,r=e/2,o=Math.floor(A),c=Math.floor(n),a=o+1,l=c+1,f=t/o,h=e/c,u=[],m=[],B=[],g=[];for(let d=0;d<l;d++){let E=d*h-r;for(let Q=0;Q<a;Q++){let I=Q*f-s;m.push(I,-E,0),B.push(0,0,1),g.push(Q/o),g.push(1-d/c)}}for(let d=0;d<c;d++)for(let E=0;E<o;E++){let Q=E+a*d,I=E+a*(d+1),x=E+1+a*(d+1),y=E+1+a*d;u.push(Q,I,y),u.push(I,x,y)}this.setIndex(u),this.setAttribute("position",new cA(m,3)),this.setAttribute("normal",new cA(B,3)),this.setAttribute("uv",new cA(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}};function Qi(i){let t={};for(let e in i){t[e]={};for(let A in i[e]){let n=i[e][A];if(qa(n))n.isRenderTargetTexture?(Rt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][A]=null):t[e][A]=n.clone();else if(Array.isArray(n))if(qa(n[0])){let s=[];for(let r=0,o=n.length;r<o;r++)s[r]=n[r].clone();t[e][A]=s}else t[e][A]=n.slice();else t[e][A]=n}}return t}function Oe(i){let t={};for(let e=0;e<i.length;e++){let A=Qi(i[e]);for(let n in A)t[n]=A[n]}return t}function qa(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function Mh(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function ua(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Xt.workingColorSpace}var Jc={clone:Qi,merge:Oe},wh=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Bh=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,QA=class extends kA{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=wh,this.fragmentShader=Bh,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Qi(t.uniforms),this.uniformsGroups=Mh(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let n in this.uniforms){let r=this.uniforms[n].value;r&&r.isTexture?e.uniforms[n]={type:"t",value:r.toJSON(t).uuid}:r&&r.isColor?e.uniforms[n]={type:"c",value:r.getHex()}:r&&r.isVector2?e.uniforms[n]={type:"v2",value:r.toArray()}:r&&r.isVector3?e.uniforms[n]={type:"v3",value:r.toArray()}:r&&r.isVector4?e.uniforms[n]={type:"v4",value:r.toArray()}:r&&r.isMatrix3?e.uniforms[n]={type:"m3",value:r.toArray()}:r&&r.isMatrix4?e.uniforms[n]={type:"m4",value:r.toArray()}:e.uniforms[n]={value:r}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let A={};for(let n in this.extensions)this.extensions[n]===!0&&(A[n]=!0);return Object.keys(A).length>0&&(e.extensions=A),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let A in t.uniforms){let n=t.uniforms[A];switch(this.uniforms[A]={},n.type){case"t":this.uniforms[A].value=e[n.value]||null;break;case"c":this.uniforms[A].value=new zt().setHex(n.value);break;case"v2":this.uniforms[A].value=new jt().fromArray(n.value);break;case"v3":this.uniforms[A].value=new H().fromArray(n.value);break;case"v4":this.uniforms[A].value=new we().fromArray(n.value);break;case"m3":this.uniforms[A].value=new Nt().fromArray(n.value);break;case"m4":this.uniforms[A].value=new re().fromArray(n.value);break;default:this.uniforms[A].value=n.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let A in t.extensions)this.extensions[A]=t.extensions[A];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},er=class extends QA{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},PA=class extends kA{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new zt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new zt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=As,this.normalScale=new jt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new IA,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},oi=class extends PA{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new jt(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Kt(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new zt(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new zt(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new zt(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(t){this._diffuseRoughness>0!=t>0&&this.version++,this._diffuseRoughness=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(t){this._retroreflectivity>0!=t>0&&this.version++,this._retroreflectivity=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}get iridescenceThicknessRange(){return wi('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(t){wi('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=t[0],this.iridescenceThicknessMaximum=t[1]}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.diffuseRoughness=t.diffuseRoughness,this.diffuseRoughnessMap=t.diffuseRoughnessMap,this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum,this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.retroreflectivity=t.retroreflectivity,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}};var Yn=class extends kA{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new zt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new zt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=As,this.normalScale=new jt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new IA,this.combine=gr,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},Ar=class extends kA{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=_c,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},ir=class extends kA{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Wi(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function Rs(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var ai=class{constructor(t,e,A,n){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=n!==void 0?n:new e.constructor(A),this.sampleValues=e,this.valueSize=A,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,A=this._cachedIndex,n=e[A],s=e[A-1];A:{t:{let r;e:{i:if(!(t<n)){for(let o=A+2;;){if(n===void 0){if(t<s)break i;return A=e.length,this._cachedIndex=A,this.copySampleValue_(A-1)}if(A===o)break;if(s=n,n=e[++A],t<n)break t}r=e.length;break e}if(!(t>=s)){let o=e[1];t<o&&(A=2,s=o);for(let c=A-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(A===c)break;if(n=s,s=e[--A-1],t>=s)break t}r=A,A=0;break e}break A}for(;A<r;){let o=A+r>>>1;t<e[o]?r=o:A=o+1}if(n=e[A],s=e[A-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===void 0)return A=e.length,this._cachedIndex=A,this.copySampleValue_(A-1)}this._cachedIndex=A,this.intervalChanged_(A,s,n)}return this.interpolate_(A,s,t,n)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,A=this.sampleValues,n=this.valueSize,s=t*n;for(let r=0;r!==n;++r)e[r]=A[s+r];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},nr=class extends ai{constructor(t,e,A,n){super(t,e,A,n),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:bo,endingEnd:bo}}intervalChanged_(t,e,A){let n=this.parameterPositions,s=t-2,r=t+1,o=n[s],c=n[r];if(o===void 0)switch(this.getSettings_().endingStart){case Ro:s=t,o=2*e-A;break;case Uo:s=n.length-2,o=e+n[s]-n[s+1];break;default:s=t,o=A}if(c===void 0)switch(this.getSettings_().endingEnd){case Ro:r=t,c=2*A-e;break;case Uo:r=1,c=A+n[1]-n[0];break;default:r=t-1,c=e}let a=(A-e)*.5,l=this.valueSize;this._weightPrev=a/(e-o),this._weightNext=a/(c-A),this._offsetPrev=s*l,this._offsetNext=r*l}interpolate_(t,e,A,n){let s=this.resultBuffer,r=this.sampleValues,o=this.valueSize,c=t*o,a=c-o,l=this._offsetPrev,f=this._offsetNext,h=this._weightPrev,u=this._weightNext,m=(A-e)/(n-e),B=m*m,g=B*m,d=-h*g+2*h*B-h*m,E=(1+h)*g+(-1.5-2*h)*B+(-.5+h)*m+1,Q=(-1-u)*g+(1.5+u)*B+.5*m,I=u*g-u*B;for(let x=0;x!==o;++x)s[x]=d*r[l+x]+E*r[a+x]+Q*r[c+x]+I*r[f+x];return s}},sr=class extends ai{constructor(t,e,A,n){super(t,e,A,n)}interpolate_(t,e,A,n){let s=this.resultBuffer,r=this.sampleValues,o=this.valueSize,c=t*o,a=c-o,l=(A-e)/(n-e),f=1-l;for(let h=0;h!==o;++h)s[h]=r[a+h]*f+r[c+h]*l;return s}},rr=class extends ai{constructor(t,e,A,n){super(t,e,A,n)}interpolate_(t){return this.copySampleValue_(t-1)}},or=class extends ai{interpolate_(t,e,A,n){let s=this.resultBuffer,r=this.sampleValues,o=this.valueSize,c=t*o,a=c-o,l=this.inTangents,f=this.outTangents;if(!l||!f){let m=(A-e)/(n-e),B=1-m;for(let g=0;g!==o;++g)s[g]=r[a+g]*B+r[c+g]*m;return s}let h=o*2,u=t-1;for(let m=0;m!==o;++m){let B=r[a+m],g=r[c+m],d=u*h+m*2,E=f[d],Q=f[d+1],I=t*h+m*2,x=l[I],y=l[I+1],p=vh(A,e,E,x,n);s[m]=Vc(p,B,Q,y,g)}return s}};function Vc(i,t,e,A,n){let s=1-i;return s*s*s*t+3*s*s*i*e+3*s*i*i*A+i*i*i*n}function Eh(i,t,e,A,n){let s=1-i;return 3*s*s*(e-t)+6*s*i*(A-e)+3*i*i*(n-A)}function vh(i,t,e,A,n){let s=(i-t)/(n-t);for(let r=0;r<8;r++){let o=Vc(s,t,e,A,n)-i;if(Math.abs(o)<1e-10)break;let c=Eh(s,t,e,A,n);if(Math.abs(c)<1e-10)break;s=Math.max(0,Math.min(1,s-o/c))}return s}var sA=class{constructor(t,e,A,n){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Wi(e,this.TimeBufferType),this.values=Wi(A,this.ValueBufferType),this.setInterpolation(n||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,A;if(e.toJSON!==this.toJSON)A=e.toJSON(t);else{A={name:t.name,times:Wi(t.times,Array),values:Wi(t.values,Array)};let n=t.getInterpolation();n!==t.DefaultInterpolation&&(A.interpolation=n),Rs(t.settings)&&(A.settings={inTangents:Wi(t.settings.inTangents,Array),outTangents:Wi(t.settings.outTangents,Array)})}return A.type=t.ValueTypeName,A}InterpolantFactoryMethodDiscrete(t){return new rr(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new sr(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new nr(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new or(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case Dn:e=this.InterpolantFactoryMethodDiscrete;break;case Ws:e=this.InterpolantFactoryMethodLinear;break;case Ls:e=this.InterpolantFactoryMethodSmooth;break;case Fo:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let A="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(A);return Rt("KeyframeTrack:",A),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Dn;case this.InterpolantFactoryMethodLinear:return Ws;case this.InterpolantFactoryMethodSmooth:return Ls;case this.InterpolantFactoryMethodBezier:return Fo}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let A=0,n=e.length;A!==n;++A)e[A]+=t;Rs(this.settings)&&($a(this.settings.inTangents,t),$a(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let A=0,n=e.length;A!==n;++A)e[A]*=t;Rs(this.settings)&&(tc(this.settings.inTangents,t),tc(this.settings.outTangents,t))}return this}trim(t,e){let A=this.times,n=A.length,s=0,r=n-1;for(;s!==n&&A[s]<t;)++s;for(;r!==-1&&A[r]>e;)--r;if(++r,s!==0||r!==n){s>=r&&(r=Math.max(r,1),s=r-1);let o=this.getValueSize();this.times=A.slice(s,r),this.values=this.values.slice(s*o,r*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Ut("KeyframeTrack: Invalid value size in track.",this),t=!1);let A=this.times,n=this.values,s=A.length;s===0&&(Ut("KeyframeTrack: Track is empty.",this),t=!1);let r=null;for(let o=0;o!==s;o++){let c=A[o];if(typeof c=="number"&&isNaN(c)){Ut("KeyframeTrack: Time is not a valid number.",this,o,c),t=!1;break}if(r!==null&&r>c){Ut("KeyframeTrack: Out of order keys.",this,o,c,r),t=!1;break}r=c}if(n!==void 0&&Xl(n))for(let o=0,c=n.length;o!==c;++o){let a=n[o];if(isNaN(a)){Ut("KeyframeTrack: Value is not a valid number.",this,o,a),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),A=this.getValueSize(),n=this.getInterpolation()===Ls,s=t.length-1,r=1;for(let o=1;o<s;++o){let c=!1,a=t[o],l=t[o+1];if(a!==l&&(o!==1||a!==t[0]))if(n)c=!0;else{let f=o*A,h=f-A,u=f+A;for(let m=0;m!==A;++m){let B=e[f+m];if(B!==e[h+m]||B!==e[u+m]){c=!0;break}}}if(c){if(o!==r){t[r]=t[o];let f=o*A,h=r*A;for(let u=0;u!==A;++u)e[h+u]=e[f+u]}++r}}if(s>0){t[r]=t[s];for(let o=s*A,c=r*A,a=0;a!==A;++a)e[c+a]=e[o+a];++r}return r!==t.length?(this.times=t.slice(0,r),this.values=e.slice(0,r*A)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),A=this.constructor,n=new A(this.name,t,e);return n.createInterpolant=this.createInterpolant,Rs(this.settings)&&(n.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),n}};function $a(i,t){for(let e=0,A=i.length;e!==A;e+=2)i[e]+=t}function tc(i,t){for(let e=0,A=i.length;e!==A;e+=2)i[e]*=t}sA.prototype.ValueTypeName="";sA.prototype.TimeBufferType=Float32Array;sA.prototype.ValueBufferType=Float32Array;sA.prototype.DefaultInterpolation=Ws;var ci=class extends sA{constructor(t,e,A){super(t,e,A)}};ci.prototype.ValueTypeName="bool";ci.prototype.ValueBufferType=Array;ci.prototype.DefaultInterpolation=Dn;ci.prototype.InterpolantFactoryMethodLinear=void 0;ci.prototype.InterpolantFactoryMethodSmooth=void 0;var ar=class extends sA{constructor(t,e,A,n){super(t,e,A,n)}};ar.prototype.ValueTypeName="color";var cr=class extends sA{constructor(t,e,A,n){super(t,e,A,n)}};cr.prototype.ValueTypeName="number";var lr=class extends ai{constructor(t,e,A,n){super(t,e,A,n)}interpolate_(t,e,A,n){let s=this.resultBuffer,r=this.sampleValues,o=this.valueSize,c=(A-e)/(n-e),a=t*o;for(let l=a+o;a!==l;a+=4)iA.slerpFlat(s,0,r,a-o,r,a,c);return s}},Hn=class extends sA{constructor(t,e,A,n){super(t,e,A,n)}InterpolantFactoryMethodLinear(t){return new lr(this.times,this.values,this.getValueSize(),t)}};Hn.prototype.ValueTypeName="quaternion";Hn.prototype.InterpolantFactoryMethodSmooth=void 0;var li=class extends sA{constructor(t,e,A){super(t,e,A)}};li.prototype.ValueTypeName="string";li.prototype.ValueBufferType=Array;li.prototype.DefaultInterpolation=Dn;li.prototype.InterpolantFactoryMethodLinear=void 0;li.prototype.InterpolantFactoryMethodSmooth=void 0;var hr=class extends sA{constructor(t,e,A,n){super(t,e,A,n)}};hr.prototype.ValueTypeName="vector";var fr=class{constructor(t,e,A){let n=this,s=!1,r=0,o=0,c,a=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=A,this._abortController=null,this.itemStart=function(l){o++,s===!1&&n.onStart!==void 0&&n.onStart(l,r,o),s=!0},this.itemEnd=function(l){r++,n.onProgress!==void 0&&n.onProgress(l,r,o),r===o&&(s=!1,n.onLoad!==void 0&&n.onLoad())},this.itemError=function(l){n.onError!==void 0&&n.onError(l)},this.resolveURL=function(l){return l=l.normalize("NFC"),c?c(l):l},this.setURLModifier=function(l){return c=l,this},this.addHandler=function(l,f){return a.push(l,f),this},this.removeHandler=function(l){let f=a.indexOf(l);return f!==-1&&a.splice(f,2),this},this.getHandler=function(l){for(let f=0,h=a.length;f<h;f+=2){let u=a[f],m=a[f+1];if(u.global&&(u.lastIndex=0),u.test(l))return m}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Wc=new fr,ur=class{constructor(t){this.manager=t!==void 0?t:Wc,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let A=this;return new Promise(function(n,s){A.load(t,n,e,s)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};ur.DEFAULT_MATERIAL_NAME="__DEFAULT";var zn=class extends Re{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new zt(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}};var To=new re,ec=new H,Ac=new H,Gn=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new jt(512,512),this.mapType=qe,this.map=null,this.mapPass=null,this.matrix=new re,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ri,this._frameExtents=new jt(1,1),this._viewportCount=1,this._viewports=[new we(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;ec.setFromMatrixPosition(t.matrixWorld),e.position.copy(ec),Ac.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Ac),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,A,n){To.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),A.setFromProjectionMatrix(To,t.coordinateSystem,t.reversedDepth);let s=this._frameExtents,r=n?n.z/s.x:1,o=n?n.w/s.y:1,c=n?n.x/s.x:0,a=n?n.y/s.y:0;t.coordinateSystem===$i||t.reversedDepth?e.set(.5*r,0,0,.5*r+c,0,.5*o,0,.5*o+a,0,0,1,0,0,0,0,1):e.set(.5*r,0,0,.5*r+c,0,.5*o,0,.5*o+a,0,0,.5,.5,0,0,0,1),e.multiply(To)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},Us=new H,Ns=new iA,EA=new H,On=class extends Re{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new re,this.projectionMatrix=new re,this.projectionMatrixInverse=new re,this.coordinateSystem=aA,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Us,Ns,EA),EA.x===1&&EA.y===1&&EA.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Us,Ns,EA.set(1,1,1)).invert()}updateWorldMatrix(t,e,A=!1){super.updateWorldMatrix(t,e,A),this.matrixWorld.decompose(Us,Ns,EA),EA.x===1&&EA.y===1&&EA.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Us,Ns,EA.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},ei=new H,ic=new jt,nc=new jt,Ge=class extends On{constructor(t=50,e=1,A=.1,n=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=A,this.far=n,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Xs*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(lo*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Xs*2*Math.atan(Math.tan(lo*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,A){ei.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(ei.x,ei.y).multiplyScalar(-t/ei.z),ei.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),A.set(ei.x,ei.y).multiplyScalar(-t/ei.z)}getViewSize(t,e){return this.getViewBounds(t,ic,nc),e.subVectors(nc,ic)}setViewOffset(t,e,A,n,s,r){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=A,this.view.offsetY=n,this.view.width=s,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(lo*.5*this.fov)/this.zoom,A=2*e,n=this.aspect*A,s=-.5*n,r=this.view;if(this.view!==null&&this.view.enabled){let c=r.fullWidth,a=r.fullHeight;s+=r.offsetX*n/c,e-=r.offsetY*A/a,n*=r.width/c,A*=r.height/a}let o=this.filmOffset;o!==0&&(s+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+n,e,e-A,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var No=class extends Gn{constructor(){super(new Ge(90,1,.5,500)),this.isPointLightShadow=!0}},kn=class extends zn{constructor(t,e,A=0,n=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=A,this.decay=n,this.shadow=new No}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.decay=this.decay,e.object.shadow=this.shadow.toJSON(),e}},jn=class extends On{constructor(t=-1,e=1,A=1,n=-1,s=.1,r=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=A,this.bottom=n,this.near=s,this.far=r,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,A,n,s,r){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=A,this.view.offsetY=n,this.view.width=s,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),A=(this.right+this.left)/2,n=(this.top+this.bottom)/2,s=A-t,r=A+t,o=n+e,c=n-e;if(this.view!==null&&this.view.enabled){let a=(this.right-this.left)/this.view.fullWidth/this.zoom,l=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=a*this.view.offsetX,r=s+a*this.view.width,o-=l*this.view.offsetY,c=o-l*this.view.height}this.projectionMatrix.makeOrthographic(s,r,o,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Lo=class extends Gn{constructor(){super(new jn(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Jn=class extends zn{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Re.DEFAULT_UP),this.updateMatrix(),this.target=new Re,this.shadow=new Lo}dispose(){super.dispose(),this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var Xi=-90,Ki=1,rn=class extends Re{constructor(t,e,A){super(),this.type="CubeCamera",this.renderTarget=A,this.coordinateSystem=null,this.activeMipmapLevel=0;let n=new Ge(Xi,Ki,t,e);n.layers=this.layers,this.add(n);let s=new Ge(Xi,Ki,t,e);s.layers=this.layers,this.add(s);let r=new Ge(Xi,Ki,t,e);r.layers=this.layers,this.add(r);let o=new Ge(Xi,Ki,t,e);o.layers=this.layers,this.add(o);let c=new Ge(Xi,Ki,t,e);c.layers=this.layers,this.add(c);let a=new Ge(Xi,Ki,t,e);a.layers=this.layers,this.add(a)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[A,n,s,r,o,c]=e;for(let a of e)this.remove(a);if(t===aA)A.up.set(0,1,0),A.lookAt(1,0,0),n.up.set(0,1,0),n.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),r.up.set(0,0,1),r.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===$i)A.up.set(0,-1,0),A.lookAt(-1,0,0),n.up.set(0,-1,0),n.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),r.up.set(0,0,-1),r.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let a of e)this.add(a),a.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:A,activeMipmapLevel:n}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[s,r,o,c,a,l]=this.children,f=t.getRenderTarget(),h=t.getActiveCubeFace(),u=t.getActiveMipmapLevel(),m=t.xr.enabled;t.xr.enabled=!1;let B=A.texture.mipmapsAutoUpdate;A.texture.mipmapsAutoUpdate=!1;let g=!1;t.isWebGLRenderer===!0?g=t.state.buffers.depth.getReversed():g=t.reversedDepthBuffer,t.setRenderTarget(A,0,n),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,s),t.setRenderTarget(A,1,n),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(A,2,n),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(A,3,n),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),t.setRenderTarget(A,4,n),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),A.texture.mipmapsAutoUpdate=B,t.setRenderTarget(A,5,n),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(f,h,u),t.xr.enabled=m,A.texture.needsPMREMUpdate=!0}},dr=class extends Ge{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var da="\\[\\]\\.:\\/",Ch=new RegExp("["+da+"]","g"),ga="[^"+da+"]",Ih="[^"+da.replace("\\.","")+"]",yh=/((?:WC+[\/:])*)/.source.replace("WC",ga),xh=/(WCOD+)?/.source.replace("WCOD",Ih),Dh=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",ga),Qh=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",ga),Ph=new RegExp("^"+yh+xh+Dh+Qh+"$"),Sh=["material","materials","bones","map"],Yo=class{constructor(t,e,A){let n=A||me.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,n)}getValue(t,e){this.bind();let A=this._targetGroup.nCachedObjects_,n=this._bindings[A];n!==void 0&&n.getValue(t,e)}setValue(t,e){let A=this._bindings;for(let n=this._targetGroup.nCachedObjects_,s=A.length;n!==s;++n)A[n].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,A=t.length;e!==A;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,A=t.length;e!==A;++e)t[e].unbind()}},me=class i{constructor(t,e,A){this.path=e,this.parsedPath=A||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,A){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,A):new i(t,e,A)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Ch,"")}static parseTrackName(t){let e=Ph.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let A={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},n=A.nodeName&&A.nodeName.lastIndexOf(".");if(n!==void 0&&n!==-1){let s=A.nodeName.substring(n+1);Sh.indexOf(s)!==-1&&(A.nodeName=A.nodeName.substring(0,n),A.objectName=s)}if(A.propertyName===null||A.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return A}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let A=t.skeleton.getBoneByName(e);if(A!==void 0)return A}if(t.children){let A=function(s){for(let r=0;r<s.length;r++){let o=s[r];if(o.name===e||o.uuid===e)return o;let c=A(o.children);if(c)return c}return null},n=A(t.children);if(n)return n}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let A=this.resolvedProperty;for(let n=0,s=A.length;n!==s;++n)t[e++]=A[n]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let A=this.resolvedProperty;for(let n=0,s=A.length;n!==s;++n)A[n]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let A=this.resolvedProperty;for(let n=0,s=A.length;n!==s;++n)A[n]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let A=this.resolvedProperty;for(let n=0,s=A.length;n!==s;++n)A[n]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,A=e.objectName,n=e.propertyName,s=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Rt("PropertyBinding: No target node found for track: "+this.path+".");return}if(A){let a=e.objectIndex;switch(A){case"materials":if(!t.material){Ut("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Ut("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Ut("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let l=0;l<t.length;l++)if(t[l].name===a){a=l;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Ut("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Ut("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[A]===void 0){Ut("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[A]}if(a!==void 0){if(t[a]===void 0){Ut("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[a]}}let r=t[n];if(r===void 0){let a=e.nodeName;Ut("PropertyBinding: Trying to update property for track: "+a+"."+n+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(s!==void 0){if(n==="morphTargetInfluences"){if(!t.geometry){Ut("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Ut("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[s]!==void 0&&(s=t.morphTargetDictionary[s])}c=this.BindingType.ArrayElement,this.resolvedProperty=r,this.propertyIndex=s}else r.fromArray!==void 0&&r.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=r):Array.isArray(r)?(c=this.BindingType.EntireArray,this.resolvedProperty=r):this.propertyName=n;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};me.Composite=Yo;me.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};me.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};me.prototype.GetterByBindingType=[me.prototype._getValue_direct,me.prototype._getValue_array,me.prototype._getValue_arrayElement,me.prototype._getValue_toArray];me.prototype.SetterByBindingTypeAndVersioning=[[me.prototype._setValue_direct,me.prototype._setValue_direct_setNeedsUpdate,me.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[me.prototype._setValue_array,me.prototype._setValue_array_setNeedsUpdate,me.prototype._setValue_array_setMatrixWorldNeedsUpdate],[me.prototype._setValue_arrayElement,me.prototype._setValue_arrayElement_setNeedsUpdate,me.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[me.prototype._setValue_fromArray,me.prototype._setValue_fromArray_setNeedsUpdate,me.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var _p=new Float32Array(1);var sc=new re,Vn=class{constructor(t,e,A=0,n=1/0){this.ray=new bn(t,e),this.near=A,this.far=n,this.camera=null,this.layers=new An,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,e.projectionMatrix.elements[14]).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):Ut("Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return sc.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(sc),this}intersectObject(t,e=!0,A=[]){return Ho(t,this,A,e),A.sort(rc),A}intersectObjects(t,e=!0,A=[]){for(let n=0,s=t.length;n<s;n++)Ho(t[n],this,A,e);return A.sort(rc),A}};function rc(i,t){return i.distance-t.distance}function Ho(i,t,e,A){let n=!0;if(i.layers.test(t.layers)&&i.raycast(t,e)===!1&&(n=!1),n===!0&&A===!0){let s=i.children;for(let r=0,o=s.length;r<o;r++)Ho(s[r],t,e,!0)}}var zo=class{static{this.prototype.isMatrix2=!0}constructor(t,e,A,n){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,A,n)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let A=0;A<4;A++)this.elements[A]=t[A+e];return this}set(t,e,A,n){let s=this.elements;return s[0]=t,s[2]=e,s[1]=A,s[3]=n,this}};function pa(i,t,e,A){let n=_h(A);switch(e){case sa:return i*t;case vr:return i*t/n.components*n.byteLength;case Cr:return i*t/n.components*n.byteLength;case fi:return i*t*2/n.components*n.byteLength;case Ir:return i*t*2/n.components*n.byteLength;case ra:return i*t*3/n.components*n.byteLength;case MA:return i*t*4/n.components*n.byteLength;case yr:return i*t*4/n.components*n.byteLength;case Kn:case Zn:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case qn:case $n:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Dr:case Pr:return Math.max(i,16)*Math.max(t,8)/4;case xr:case Qr:return Math.max(i,8)*Math.max(t,8)/2;case Sr:case _r:case Fr:case br:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Tr:case ts:case Rr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Ur:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Nr:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Lr:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Yr:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Hr:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case zr:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Gr:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Or:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case kr:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case jr:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Jr:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Vr:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Wr:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Xr:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Kr:case Zr:case qr:return Math.ceil(i/4)*Math.ceil(t/4)*16;case $r:case to:return Math.ceil(i/4)*Math.ceil(t/4)*8;case es:case eo:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function _h(i){switch(i){case qe:case ea:return{byteLength:1,components:1};case ln:case Aa:case mA:return{byteLength:2,components:1};case Br:case Er:return{byteLength:2,components:4};case pA:case wr:case lA:return{byteLength:4,components:1};case ia:case na:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?Rt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function pl(){let i=null,t=!1,e=null,A=null;function n(s,r){A=i.requestAnimationFrame(n),e(s,r)}return{start:function(){t!==!0&&e!==null&&i!==null&&(A=i.requestAnimationFrame(n),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(A),t=!1},setAnimationLoop:function(s){e=s},setContext:function(s){i=s}}}function Fh(i){let t=new WeakMap;function e(o,c){let a=o.array,l=o.usage,f=a.byteLength,h=i.createBuffer();i.bindBuffer(c,h),i.bufferData(c,a,l),o.onUploadCallback();let u;if(a instanceof Float32Array)u=i.FLOAT;else if(typeof Float16Array<"u"&&a instanceof Float16Array)u=i.HALF_FLOAT;else if(a instanceof Uint16Array)o.isFloat16BufferAttribute?u=i.HALF_FLOAT:u=i.UNSIGNED_SHORT;else if(a instanceof Int16Array)u=i.SHORT;else if(a instanceof Uint32Array)u=i.UNSIGNED_INT;else if(a instanceof Int32Array)u=i.INT;else if(a instanceof Int8Array)u=i.BYTE;else if(a instanceof Uint8Array)u=i.UNSIGNED_BYTE;else if(a instanceof Uint8ClampedArray)u=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+a);return{buffer:h,type:u,bytesPerElement:a.BYTES_PER_ELEMENT,version:o.version,size:f}}function A(o,c,a){let l=c.array,f=c.updateRanges;if(i.bindBuffer(a,o),f.length===0)i.bufferSubData(a,0,l);else{f.sort((u,m)=>u.start-m.start);let h=0;for(let u=1;u<f.length;u++){let m=f[h],B=f[u];B.start<=m.start+m.count+1?m.count=Math.max(m.count,B.start+B.count-m.start):(++h,f[h]=B)}f.length=h+1;for(let u=0,m=f.length;u<m;u++){let B=f[u];i.bufferSubData(a,B.start*l.BYTES_PER_ELEMENT,l,B.start,B.count)}c.clearUpdateRanges()}c.onUploadCallback()}function n(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function s(o){o.isInterleavedBufferAttribute&&(o=o.data);let c=t.get(o);c&&(i.deleteBuffer(c.buffer),t.delete(o))}function r(o,c){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let l=t.get(o);(!l||l.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let a=t.get(o);if(a===void 0)t.set(o,e(o,c));else if(a.version<o.version){if(a.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");A(a.buffer,o,c),a.version=o.version}}return{get:n,remove:s,update:r}}var bh=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Rh=`#ifdef USE_ALPHAHASH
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
#endif`,Uh=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Nh=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Lh=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Yh=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Hh=`#ifdef USE_AOMAP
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
#endif`,zh=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Gh=`#ifdef USE_BATCHING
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
#endif`,Oh=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,kh=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,jh=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Jh=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Vh=`#ifdef USE_IRIDESCENCE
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
#endif`,Wh=`#ifdef USE_BUMPMAP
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
#endif`,Xh=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Kh=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Zh=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,qh=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,$h=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,tf=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,ef=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Af=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,nf=`#define PI 3.141592653589793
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
} // validated`,sf=`vec3 transformedNormal = objectNormal;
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
#endif`,rf=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,of=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,af=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,cf=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,lf="gl_FragColor = linearToOutputTexel( gl_FragColor );",hf=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,ff=`#ifdef USE_ENVMAP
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
#endif`,uf=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,df=`#ifdef USE_ENVMAP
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
#endif`,gf=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,pf=`#ifdef USE_ENVMAP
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
#endif`,mf=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Mf=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,wf=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Bf=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Ef=`#ifdef USE_GRADIENTMAP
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
}`,vf=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Cf=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,If=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,yf=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,xf=`#ifdef USE_ENVMAP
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
#endif`,Df=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Qf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Pf=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Sf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,_f=`PhysicalMaterial material;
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
#endif`,Tf=`uniform sampler2D dfgLUT;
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
}`,Ff=`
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
#endif`,bf=`#if defined( RE_IndirectDiffuse )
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
#endif`,Rf=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Uf=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Nf=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Lf=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Yf=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Hf=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,zf=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Gf=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Of=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,kf=`#if defined( USE_POINTS_UV )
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
#endif`,jf=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Jf=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Vf=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Wf=`#if defined( USE_MORPHCOLORS )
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
#endif`,Xf=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Kf=`#ifdef USE_MORPHTARGETS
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
#endif`,Zf=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,qf=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,$f=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,tu=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,eu=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Au=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,iu=`#ifdef USE_NORMALMAP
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
#endif`,nu=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,su=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,ru=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,ou=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,au=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,cu=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,lu=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,hu=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,fu=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,uu=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,du=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,gu=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,pu=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,mu=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Mu=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,wu=`float getShadowMask() {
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
}`,Bu=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Eu=`#ifdef USE_SKINNING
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
#endif`,vu=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Cu=`#ifdef USE_SKINNING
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
#endif`,Iu=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,yu=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,xu=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Du=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Qu=`#ifdef USE_TRANSMISSION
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
#endif`,Pu=`#ifdef USE_TRANSMISSION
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
#endif`,Su=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,_u=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Tu=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Fu=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,bu=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Ru=`uniform sampler2D t2D;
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
}`,Uu=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Nu=`uniform float backgroundBlurriness;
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
}`,Lu=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Yu=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Hu=`#include <common>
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
}`,zu=`#if DEPTH_PACKING == 3200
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
}`,Gu=`#define DISTANCE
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
}`,Ou=`#define DISTANCE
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
}`,ku=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,ju=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Ju=`uniform float scale;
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
}`,Vu=`uniform vec3 diffuse;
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
}`,Wu=`#include <common>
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
}`,Xu=`uniform vec3 diffuse;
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
}`,Ku=`#define LAMBERT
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
}`,Zu=`#define LAMBERT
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
}`,qu=`#define MATCAP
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
}`,$u=`#define MATCAP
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
}`,td=`#define NORMAL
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
}`,ed=`#define NORMAL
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
}`,Ad=`#define PHONG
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
}`,id=`#define PHONG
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
}`,nd=`#define STANDARD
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
}`,sd=`#define STANDARD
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
}`,rd=`#define TOON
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
}`,od=`#define TOON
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
}`,ad=`uniform float size;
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
}`,cd=`uniform vec3 diffuse;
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
}`,ld=`#include <common>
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
}`,hd=`uniform vec3 color;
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
}`,fd=`uniform float rotation;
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
}`,ud=`uniform vec3 diffuse;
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
}`,kt={alphahash_fragment:bh,alphahash_pars_fragment:Rh,alphamap_fragment:Uh,alphamap_pars_fragment:Nh,alphatest_fragment:Lh,alphatest_pars_fragment:Yh,aomap_fragment:Hh,aomap_pars_fragment:zh,batching_pars_vertex:Gh,batching_vertex:Oh,begin_vertex:kh,beginnormal_vertex:jh,bsdfs:Jh,iridescence_fragment:Vh,bumpmap_pars_fragment:Wh,clipping_planes_fragment:Xh,clipping_planes_pars_fragment:Kh,clipping_planes_pars_vertex:Zh,clipping_planes_vertex:qh,color_fragment:$h,color_pars_fragment:tf,color_pars_vertex:ef,color_vertex:Af,common:nf,defaultnormal_vertex:sf,displacementmap_pars_vertex:rf,displacementmap_vertex:of,emissivemap_fragment:af,emissivemap_pars_fragment:cf,colorspace_fragment:lf,colorspace_pars_fragment:hf,envmap_fragment:ff,envmap_common_pars_fragment:uf,envmap_pars_fragment:df,envmap_pars_vertex:gf,envmap_physical_pars_fragment:xf,envmap_vertex:pf,fog_vertex:mf,fog_pars_vertex:Mf,fog_fragment:wf,fog_pars_fragment:Bf,gradientmap_pars_fragment:Ef,lightmap_pars_fragment:vf,lights_lambert_fragment:Cf,lights_lambert_pars_fragment:If,lights_pars_begin:yf,lights_toon_fragment:Df,lights_toon_pars_fragment:Qf,lights_phong_fragment:Pf,lights_phong_pars_fragment:Sf,lights_physical_fragment:_f,lights_physical_pars_fragment:Tf,lights_fragment_begin:Ff,lights_fragment_maps:bf,lights_fragment_end:Rf,lightprobes_pars_fragment:Uf,logdepthbuf_fragment:Nf,logdepthbuf_pars_fragment:Lf,logdepthbuf_pars_vertex:Yf,logdepthbuf_vertex:Hf,map_fragment:zf,map_pars_fragment:Gf,map_particle_fragment:Of,map_particle_pars_fragment:kf,metalnessmap_fragment:jf,metalnessmap_pars_fragment:Jf,morphinstance_vertex:Vf,morphcolor_vertex:Wf,morphnormal_vertex:Xf,morphtarget_pars_vertex:Kf,morphtarget_vertex:Zf,normal_fragment_begin:qf,normal_fragment_maps:$f,normal_pars_fragment:tu,normal_pars_vertex:eu,normal_vertex:Au,normalmap_pars_fragment:iu,clearcoat_normal_fragment_begin:nu,clearcoat_normal_fragment_maps:su,clearcoat_pars_fragment:ru,iridescence_pars_fragment:ou,opaque_fragment:au,packing:cu,premultiplied_alpha_fragment:lu,project_vertex:hu,dithering_fragment:fu,dithering_pars_fragment:uu,roughnessmap_fragment:du,roughnessmap_pars_fragment:gu,shadowmap_pars_fragment:pu,shadowmap_pars_vertex:mu,shadowmap_vertex:Mu,shadowmask_pars_fragment:wu,skinbase_vertex:Bu,skinning_pars_vertex:Eu,skinning_vertex:vu,skinnormal_vertex:Cu,specularmap_fragment:Iu,specularmap_pars_fragment:yu,tonemapping_fragment:xu,tonemapping_pars_fragment:Du,transmission_fragment:Qu,transmission_pars_fragment:Pu,uv_pars_fragment:Su,uv_pars_vertex:_u,uv_vertex:Tu,worldpos_vertex:Fu,background_vert:bu,background_frag:Ru,backgroundCube_vert:Uu,backgroundCube_frag:Nu,cube_vert:Lu,cube_frag:Yu,depth_vert:Hu,depth_frag:zu,distance_vert:Gu,distance_frag:Ou,equirect_vert:ku,equirect_frag:ju,linedashed_vert:Ju,linedashed_frag:Vu,meshbasic_vert:Wu,meshbasic_frag:Xu,meshlambert_vert:Ku,meshlambert_frag:Zu,meshmatcap_vert:qu,meshmatcap_frag:$u,meshnormal_vert:td,meshnormal_frag:ed,meshphong_vert:Ad,meshphong_frag:id,meshphysical_vert:nd,meshphysical_frag:sd,meshtoon_vert:rd,meshtoon_frag:od,points_vert:ad,points_frag:cd,shadow_vert:ld,shadow_frag:hd,sprite_vert:fd,sprite_frag:ud},wt={common:{diffuse:{value:new zt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Nt},alphaMap:{value:null},alphaMapTransform:{value:new Nt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Nt}},envmap:{envMap:{value:null},envMapRotation:{value:new Nt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Nt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Nt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Nt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Nt},normalScale:{value:new jt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Nt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Nt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Nt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Nt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new zt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new zt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Nt},alphaTest:{value:0},uvTransform:{value:new Nt}},sprite:{diffuse:{value:new zt(16777215)},opacity:{value:1},center:{value:new jt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Nt},alphaMap:{value:null},alphaMapTransform:{value:new Nt},alphaTest:{value:0}}},FA={basic:{uniforms:Oe([wt.common,wt.specularmap,wt.envmap,wt.aomap,wt.lightmap,wt.fog]),vertexShader:kt.meshbasic_vert,fragmentShader:kt.meshbasic_frag},lambert:{uniforms:Oe([wt.common,wt.specularmap,wt.envmap,wt.aomap,wt.lightmap,wt.emissivemap,wt.bumpmap,wt.normalmap,wt.displacementmap,wt.fog,wt.lights,{emissive:{value:new zt(0)},envMapIntensity:{value:1}}]),vertexShader:kt.meshlambert_vert,fragmentShader:kt.meshlambert_frag},phong:{uniforms:Oe([wt.common,wt.specularmap,wt.envmap,wt.aomap,wt.lightmap,wt.emissivemap,wt.bumpmap,wt.normalmap,wt.displacementmap,wt.fog,wt.lights,{emissive:{value:new zt(0)},specular:{value:new zt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:kt.meshphong_vert,fragmentShader:kt.meshphong_frag},standard:{uniforms:Oe([wt.common,wt.envmap,wt.aomap,wt.lightmap,wt.emissivemap,wt.bumpmap,wt.normalmap,wt.displacementmap,wt.roughnessmap,wt.metalnessmap,wt.fog,wt.lights,{emissive:{value:new zt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:kt.meshphysical_vert,fragmentShader:kt.meshphysical_frag},toon:{uniforms:Oe([wt.common,wt.aomap,wt.lightmap,wt.emissivemap,wt.bumpmap,wt.normalmap,wt.displacementmap,wt.gradientmap,wt.fog,wt.lights,{emissive:{value:new zt(0)}}]),vertexShader:kt.meshtoon_vert,fragmentShader:kt.meshtoon_frag},matcap:{uniforms:Oe([wt.common,wt.bumpmap,wt.normalmap,wt.displacementmap,wt.fog,{matcap:{value:null}}]),vertexShader:kt.meshmatcap_vert,fragmentShader:kt.meshmatcap_frag},points:{uniforms:Oe([wt.points,wt.fog]),vertexShader:kt.points_vert,fragmentShader:kt.points_frag},dashed:{uniforms:Oe([wt.common,wt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:kt.linedashed_vert,fragmentShader:kt.linedashed_frag},depth:{uniforms:Oe([wt.common,wt.displacementmap]),vertexShader:kt.depth_vert,fragmentShader:kt.depth_frag},normal:{uniforms:Oe([wt.common,wt.bumpmap,wt.normalmap,wt.displacementmap,{opacity:{value:1}}]),vertexShader:kt.meshnormal_vert,fragmentShader:kt.meshnormal_frag},sprite:{uniforms:Oe([wt.sprite,wt.fog]),vertexShader:kt.sprite_vert,fragmentShader:kt.sprite_frag},background:{uniforms:{uvTransform:{value:new Nt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:kt.background_vert,fragmentShader:kt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Nt}},vertexShader:kt.backgroundCube_vert,fragmentShader:kt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:kt.cube_vert,fragmentShader:kt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:kt.equirect_vert,fragmentShader:kt.equirect_frag},distance:{uniforms:Oe([wt.common,wt.displacementmap,{referencePosition:{value:new H},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:kt.distance_vert,fragmentShader:kt.distance_frag},shadow:{uniforms:Oe([wt.lights,wt.fog,{color:{value:new zt(0)},opacity:{value:1}}]),vertexShader:kt.shadow_vert,fragmentShader:kt.shadow_frag}};FA.physical={uniforms:Oe([FA.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Nt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Nt},clearcoatNormalScale:{value:new jt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Nt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Nt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Nt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Nt},sheen:{value:0},sheenColor:{value:new zt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Nt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Nt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Nt},transmissionSamplerSize:{value:new jt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Nt},attenuationDistance:{value:0},attenuationColor:{value:new zt(0)},specularColor:{value:new zt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Nt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Nt},anisotropyVector:{value:new jt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Nt}}]),vertexShader:kt.meshphysical_vert,fragmentShader:kt.meshphysical_frag};var Ao={r:0,b:0,g:0},dd=new re,ml=new Nt;ml.set(-1,0,0,0,1,0,0,0,1);function gd(i,t,e,A,n,s){let r=new zt(0),o=n===!0?0:1,c,a,l=null,f=0,h=null;function u(E){let Q=E.isScene===!0?E.background:null;if(Q&&Q.isTexture){let I=E.backgroundBlurriness>0;Q=t.get(Q,I)}return Q}function m(E){let Q=!1,I=u(E);I===null?g(r,o):I&&I.isColor&&(g(I,1),Q=!0);let x=i.xr.getEnvironmentBlendMode();x==="additive"?e.buffers.color.setClear(0,0,0,1,s):x==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,s),(i.autoClear||Q)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function B(E,Q){let I=u(Q);I&&I.isCubeTexture?(a===void 0&&(a=new de(new xA(1,1,1),new QA({name:"BackgroundCubeMaterial",uniforms:Qi(FA.backgroundCube.uniforms),vertexShader:FA.backgroundCube.vertexShader,fragmentShader:FA.backgroundCube.fragmentShader,side:Ue,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),a.geometry.deleteAttribute("normal"),a.geometry.deleteAttribute("uv"),a.onBeforeRender=function(x,y,p){this.matrixWorld.copyPosition(p.matrixWorld)},Object.defineProperty(a.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),A.update(a)),a.material.uniforms.envMap.value=I,a.material.uniforms.backgroundBlurriness.value=Q.backgroundBlurriness,a.material.uniforms.backgroundIntensity.value=Q.backgroundIntensity,a.material.uniforms.backgroundRotation.value.setFromMatrix4(dd.makeRotationFromEuler(Q.backgroundRotation)).transpose(),I.isRenderTargetTexture===!1&&a.material.uniforms.backgroundRotation.value.premultiply(ml),a.material.toneMapped=Xt.getTransfer(I.colorSpace)!==se,(l!==I||f!==I.version||h!==i.toneMapping)&&(a.material.needsUpdate=!0,l=I,f=I.version,h=i.toneMapping),a.layers.enableAll(),E.unshift(a,a.geometry,a.material,0,0,null)):I&&I.isTexture&&(c===void 0&&(c=new de(new DA(2,2),new QA({name:"BackgroundMaterial",uniforms:Qi(FA.background.uniforms),vertexShader:FA.background.vertexShader,fragmentShader:FA.background.fragmentShader,side:hi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),A.update(c)),c.material.uniforms.t2D.value=I,c.material.uniforms.backgroundIntensity.value=Q.backgroundIntensity,c.material.toneMapped=Xt.getTransfer(I.colorSpace)!==se,I.matrixAutoUpdate===!0&&I.updateMatrix(),c.material.uniforms.uvTransform.value.copy(I.matrix),(l!==I||f!==I.version||h!==i.toneMapping)&&(c.material.needsUpdate=!0,l=I,f=I.version,h=i.toneMapping),c.layers.enableAll(),E.unshift(c,c.geometry,c.material,0,0,null))}function g(E,Q){E.getRGB(Ao,ua(i)),e.buffers.color.setClear(Ao.r,Ao.g,Ao.b,Q,s)}function d(){a!==void 0&&(a.geometry.dispose(),a.material.dispose(),a=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return r},setClearColor:function(E,Q=1){r.set(E),o=Q,g(r,o)},getClearAlpha:function(){return o},setClearAlpha:function(E){o=E,g(r,o)},render:m,addToRenderList:B,dispose:d}}function pd(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),A={},n=h(null),s=n,r=!1;function o(b,L,O,S,j){let J=!1,G=f(b,S,O,L);s!==G&&(s=G,a(s.object)),J=u(b,S,O,j),J&&m(b,S,O,j),j!==null&&t.update(j,i.ELEMENT_ARRAY_BUFFER),(J||r)&&(r=!1,I(b,L,O,S),j!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(j).buffer))}function c(){return i.createVertexArray()}function a(b){return i.bindVertexArray(b)}function l(b){return i.deleteVertexArray(b)}function f(b,L,O,S){let j=S.wireframe===!0,J=A[L.id];J===void 0&&(J={},A[L.id]=J);let G=b.isInstancedMesh===!0?b.id:0,nt=J[G];nt===void 0&&(nt={},J[G]=nt);let V=nt[O.id];V===void 0&&(V={},nt[O.id]=V);let tt=V[j];return tt===void 0&&(tt=h(c()),V[j]=tt),tt}function h(b){let L=[],O=[],S=[];for(let j=0;j<e;j++)L[j]=0,O[j]=0,S[j]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:L,enabledAttributes:O,attributeDivisors:S,object:b,attributes:{},index:null}}function u(b,L,O,S){let j=s.attributes,J=L.attributes,G=0,nt=O.getAttributes();for(let V in nt)if(nt[V].location>=0){let et=j[V],Ct=J[V];if(Ct===void 0&&(V==="instanceMatrix"&&b.instanceMatrix&&(Ct=b.instanceMatrix),V==="instanceColor"&&b.instanceColor&&(Ct=b.instanceColor)),et===void 0||et.attribute!==Ct||Ct&&et.data!==Ct.data)return!0;G++}return s.attributesNum!==G||s.index!==S}function m(b,L,O,S){let j={},J=L.attributes,G=0,nt=O.getAttributes();for(let V in nt)if(nt[V].location>=0){let et=J[V];et===void 0&&(V==="instanceMatrix"&&b.instanceMatrix&&(et=b.instanceMatrix),V==="instanceColor"&&b.instanceColor&&(et=b.instanceColor));let Ct={};Ct.attribute=et,et&&et.data&&(Ct.data=et.data),j[V]=Ct,G++}s.attributes=j,s.attributesNum=G,s.index=S}function B(){let b=s.newAttributes;for(let L=0,O=b.length;L<O;L++)b[L]=0}function g(b){d(b,0)}function d(b,L){let O=s.newAttributes,S=s.enabledAttributes,j=s.attributeDivisors;O[b]=1,S[b]===0&&(i.enableVertexAttribArray(b),S[b]=1),j[b]!==L&&(i.vertexAttribDivisor(b,L),j[b]=L)}function E(){let b=s.newAttributes,L=s.enabledAttributes;for(let O=0,S=L.length;O<S;O++)L[O]!==b[O]&&(i.disableVertexAttribArray(O),L[O]=0)}function Q(b,L,O,S,j,J,G){G===!0?i.vertexAttribIPointer(b,L,O,j,J):i.vertexAttribPointer(b,L,O,S,j,J)}function I(b,L,O,S){B();let j=S.attributes,J=O.getAttributes(),G=L.defaultAttributeValues;for(let nt in J){let V=J[nt];if(V.location>=0){let tt=j[nt];if(tt===void 0&&(nt==="instanceMatrix"&&b.instanceMatrix&&(tt=b.instanceMatrix),nt==="instanceColor"&&b.instanceColor&&(tt=b.instanceColor)),tt!==void 0){let et=tt.normalized,Ct=tt.itemSize,Ft=t.get(tt);if(Ft===void 0)continue;let X=Ft.buffer,pt=Ft.type,Et=Ft.bytesPerElement,St=pt===i.INT||pt===i.UNSIGNED_INT||tt.gpuType===wr;if(tt.isInterleavedBufferAttribute){let Mt=tt.data,Lt=Mt.isInterleavedBuffer===!0?Mt.stride:Mt.itemSize,Be=tt.offset;if(Mt.isInstancedInterleavedBuffer||Mt.isInstancedBufferAttribute){for(let bt=0;bt<V.locationSize;bt++)d(V.location+bt,Mt.meshPerAttribute);b.isInstancedMesh!==!0&&S._maxInstanceCount===void 0&&(S._maxInstanceCount=Mt.meshPerAttribute*Mt.count)}else for(let bt=0;bt<V.locationSize;bt++)g(V.location+bt);i.bindBuffer(i.ARRAY_BUFFER,X);for(let bt=0;bt<V.locationSize;bt++)Q(V.location+bt,Ct/V.locationSize,pt,et,Lt*Et,(Be+Ct/V.locationSize*bt)*Et,St)}else{if(tt.isInstancedBufferAttribute){for(let Mt=0;Mt<V.locationSize;Mt++)d(V.location+Mt,tt.meshPerAttribute);b.isInstancedMesh!==!0&&S._maxInstanceCount===void 0&&(S._maxInstanceCount=tt.meshPerAttribute*tt.count)}else for(let Mt=0;Mt<V.locationSize;Mt++)g(V.location+Mt);i.bindBuffer(i.ARRAY_BUFFER,X);for(let Mt=0;Mt<V.locationSize;Mt++)Q(V.location+Mt,Ct/V.locationSize,pt,et,Ct*Et,Ct/V.locationSize*Mt*Et,St)}}else if(G!==void 0){let et=G[nt];if(et!==void 0)switch(et.length){case 2:i.vertexAttrib2fv(V.location,et);break;case 3:i.vertexAttrib3fv(V.location,et);break;case 4:i.vertexAttrib4fv(V.location,et);break;default:i.vertexAttrib1fv(V.location,et)}}}}E()}function x(){U();for(let b in A){let L=A[b];for(let O in L){let S=L[O];for(let j in S){let J=S[j];for(let G in J)l(J[G].object),delete J[G];delete S[j]}}delete A[b]}}function y(b){if(A[b.id]===void 0)return;let L=A[b.id];for(let O in L){let S=L[O];for(let j in S){let J=S[j];for(let G in J)l(J[G].object),delete J[G];delete S[j]}}delete A[b.id]}function p(b){for(let L in A){let O=A[L];for(let S in O){let j=O[S];if(j[b.id]===void 0)continue;let J=j[b.id];for(let G in J)l(J[G].object),delete J[G];delete j[b.id]}}}function v(b){for(let L in A){let O=A[L],S=b.isInstancedMesh===!0?b.id:0,j=O[S];if(j!==void 0){for(let J in j){let G=j[J];for(let nt in G)l(G[nt].object),delete G[nt];delete j[J]}delete O[S],Object.keys(O).length===0&&delete A[L]}}}function U(){T(),r=!0,s!==n&&(s=n,a(s.object))}function T(){n.geometry=null,n.program=null,n.wireframe=!1}return{setup:o,reset:U,resetDefaultState:T,dispose:x,releaseStatesOfGeometry:y,releaseStatesOfObject:v,releaseStatesOfProgram:p,initAttributes:B,enableAttribute:g,disableUnusedAttributes:E}}function md(i,t,e){let A;function n(c){A=c}function s(c,a){i.drawArrays(A,c,a),e.update(a,A,1)}function r(c,a,l){l!==0&&(i.drawArraysInstanced(A,c,a,l),e.update(a,A,l))}function o(c,a,l){if(l===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(A,c,0,a,0,l);let h=0;for(let u=0;u<l;u++)h+=a[u];e.update(h,A,1)}this.setMode=n,this.render=s,this.renderInstances=r,this.renderMultiDraw=o}function Md(i,t,e,A){let n;function s(){if(n!==void 0)return n;if(t.has("EXT_texture_filter_anisotropic")===!0){let p=t.get("EXT_texture_filter_anisotropic");n=i.getParameter(p.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else n=0;return n}function r(p){return!(p!==MA&&A.convert(p)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(p){let v=p===mA&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(p!==qe&&p!==lA&&!v&&A.convert(p)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function c(p){if(p==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";p="mediump"}return p==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let a=e.precision!==void 0?e.precision:"highp",l=c(a);l!==a&&(Rt("WebGLRenderer:",a,"not supported, using",l,"instead."),a=l);let f=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),h=e.logarithmicDepthBuffer===!0&&f===!1;e.reversedDepthBuffer===!0&&f===!1&&Rt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&f===!0&&Rt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let u=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),m=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),B=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),d=i.getParameter(i.MAX_VERTEX_ATTRIBS),E=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),Q=i.getParameter(i.MAX_VARYING_VECTORS),I=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),x=i.getParameter(i.MAX_SAMPLES),y=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:c,textureFormatReadable:r,textureTypeReadable:o,precision:a,logarithmicDepthBuffer:h,reversedDepthBuffer:f,maxTextures:u,maxVertexTextures:m,maxTextureSize:B,maxCubemapSize:g,maxAttributes:d,maxVertexUniforms:E,maxVaryings:Q,maxFragmentUniforms:I,maxSamples:x,samples:y}}function wd(i){let t=this,e=null,A=0,n=!1,s=!1,r=new eA,o=new Nt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(f,h){let u=f.length!==0||h||A!==0||n;return n=h,A=f.length,u},this.beginShadows=function(){s=!0,l(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(f,h){e=l(f,h,0)},this.setState=function(f,h,u){let m=f.clippingPlanes,B=f.clipIntersection,g=f.clipShadows,d=i.get(f);if(!n||m===null||m.length===0||s&&!g)s?l(null):a();else{let E=s?0:A,Q=E*4,I=d.clippingState||null;c.value=I,I=l(m,h,Q,u);for(let x=0;x!==Q;++x)I[x]=e[x];d.clippingState=I,this.numIntersection=B?this.numPlanes:0,this.numPlanes+=E}};function a(){c.value!==e&&(c.value=e,c.needsUpdate=A>0),t.numPlanes=A,t.numIntersection=0}function l(f,h,u,m){let B=f!==null?f.length:0,g=null;if(B!==0){if(g=c.value,m!==!0||g===null){let d=u+B*4,E=h.matrixWorldInverse;o.getNormalMatrix(E),(g===null||g.length<d)&&(g=new Float32Array(d));for(let Q=0,I=u;Q!==B;++Q,I+=4)r.copy(f[Q]).applyMatrix4(E,o),r.normal.toArray(g,I),g[I+3]=r.constant}c.value=g,c.needsUpdate=!0}return t.numPlanes=B,t.numIntersection=0,g}}var rs=class extends nA{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let A={width:t,height:t,depth:1},n=[A,A,A,A,A,A];this.texture=new Un(n),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let A={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},n=new xA(5,5,5),s=new QA({name:"CubemapFromEquirect",uniforms:Qi(A.uniforms),vertexShader:A.vertexShader,fragmentShader:A.fragmentShader,side:Ue,blending:Ii});s.uniforms.tEquirect.value=e;let r=new de(n,s),o=e.minFilter;return e.minFilter===JA&&(e.minFilter=Ve),new rn(1,10,this).update(t,r),e.minFilter=o,r.geometry.dispose(),r.material.dispose(),this}clear(t,e=!0,A=!0,n=!0){let s=t.getRenderTarget();for(let r=0;r<6;r++)t.setRenderTarget(this,r),t.clear(e,A,n);t.setRenderTarget(s)}},Xc=256,Bd=3,Ed=20,Ml=256,wl=16,vd=3,Cd=new H,Id=new zt,fn=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new rn(1,10,null),this._boxMesh=new de(new xA(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,A=.1,n=100,s={}){let{size:r=256,position:o=Cd}=s,c=this._renderer;this._setSize(r);let a=this._allocateTarget(),l=this._getSourceTarget(!0);e>0&&(l.texture.mipmapsAutoUpdate=!1);let f=c.autoClear,h=c.autoClearColor,u=c.autoClearDepth,m=c.autoClearStencil,B=t.background;c.autoClear=!0,c.autoClearColor=!0,c.autoClearDepth=!0,c.autoClearStencil=!0,B===null&&(t.background=c.getClearColor(Id));let g=new rn(A,n,l);return g.position.copy(o),g.update(c,t),c.autoClear=f,c.autoClearColor=h,c.autoClearDepth=u,c.autoClearStencil=m,t.background=B,e>0&&(l.texture.mipmapsAutoUpdate=!0,this._blur(a,e)),this._applyPMREM(a),a}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=qc(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Zc(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(Xc,kc(t))}_fromTexture(t,e){t.mapping===xi||t.mapping===cn?this._setSize(t.image.length===0?Xc:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let A=e||this._allocateTarget();return this._textureToCubemap(t),this._applyPMREM(A),A}_allocateTarget(){let t=this._cubeSize,e=Kc(t,!1,!1),A=Math.log2(t)-Bd;for(let n=0;n<=A;n++)e.texture.mipmaps.push({width:t>>n,height:t>>n});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,A=this._sourceTarget;return(A===null||A.width!==e||t&&A.depthBuffer===!1)&&(A!==null&&A.dispose(),this._sourceTarget=Kc(e,!0,t)),this._sourceTarget}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(t,e,A){let n=this._boxMesh,s=this._cubeCamera;n.material=A,s.renderTarget=t,s.activeMipmapLevel=e;let r=t.width>>e;t.viewport.set(0,0,r,r),s.update(this._renderer,n),t.viewport.set(0,0,t.width,t.height)}_textureToCubemap(t){let e;t.mapping===xi||t.mapping===cn?(this._cubemapMaterial===null&&(this._cubemapMaterial=qc()),e=this._cubemapMaterial,e.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Zc()),e=this._equirectMaterial),e.uniforms.envMap.value=t,this._renderCube(this._getSourceTarget(),0,e)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=yd(),this._integrationMaterial=xd());let e=this._cubeSize,A=t.texture.mipmaps.length-1,n=this._ggxMaterial.uniforms;n.envMap.value=this._sourceTarget.texture;let s=this._integrationMaterial.uniforms;s.envMap.value=this._sourceTarget.texture,s.sourceLod.value=Math.log2(e/wl);for(let r=0;r<=A;r++){let o=i.lodToRoughness(r,A);if(r>A-vd)s.roughness.value=o,this._renderCube(t,r,this._integrationMaterial);else{let c=o>0?Math.log2(e)+.5*Math.log2(6/(Ml*Math.pow(o,4)))+.5:0;n.roughness.value=o,n.lodBias.value=c,this._renderCube(t,r,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=Dd());let A=this._blurMaterial,n=A.uniforms,s=this._sourceTarget;n.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,n.envMap.value=s.texture,this._renderCube(t,0,A),n.envMap.value=t.texture,this._renderCube(s,0,A)}};function Kc(i,t,e){return new rs(i,{minFilter:JA,generateMipmaps:t,type:mA,colorSpace:Qn,depthBuffer:e})}function os(i,t,e){return new QA({name:i,uniforms:t,vertexShader:kt.cube_vert,fragmentShader:e,side:Ue,blending:Ii,depthTest:!1,depthWrite:!1})}function yd(){return os("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Ml}u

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
	`)}function xd(){return os("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:wl}},`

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
	`)}function Dd(){return os("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Ed}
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
	`)}function Zc(){return os("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function qc(){return os("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function Qd(i){let t=new WeakMap,e=new WeakMap,A=null;function n(h,u=!1){return h==null?null:u?r(h):s(h)}function s(h){if(h&&h.isTexture){let u=h.mapping;if(u===pr||u===mr)if(t.has(h)){let m=t.get(h).texture;return o(m,h.mapping)}else{let m=h.image;if(m&&m.height>0){let B=new rs(m.height);return B.fromEquirectangularTexture(i,h),t.set(h,B),h.addEventListener("dispose",a),o(B.texture,h.mapping)}else return null}}return h}function r(h){if(h&&h.isTexture&&h.isPMREMTexture!==!0){let u=h.mapping,m=u===pr||u===mr,B=u===xi||u===cn;if(m||B){let g=e.get(h),d=g!==void 0?g.texture.pmremVersion:0;if(h.isRenderTargetTexture&&h.pmremVersion!==d)return A===null&&(A=new fn(i)),g=m?A.fromEquirectangular(h,g):A.fromCubemap(h,g),g.texture.pmremVersion=h.pmremVersion,e.set(h,g),g.texture;if(g!==void 0)return g.texture;{let E=h.image;return m&&E&&E.height>0||B&&E&&c(E)?(A===null&&(A=new fn(i)),g=m?A.fromEquirectangular(h):A.fromCubemap(h),g.texture.pmremVersion=h.pmremVersion,e.set(h,g),h.addEventListener("dispose",l),g.texture):null}}}return h}function o(h,u){return u===pr?h.mapping=xi:u===mr&&(h.mapping=cn),h}function c(h){let u=0,m=6;for(let B=0;B<m;B++)h[B]!==void 0&&u++;return u===m}function a(h){let u=h.target;u.removeEventListener("dispose",a);let m=t.get(u);m!==void 0&&(t.delete(u),m.dispose())}function l(h){let u=h.target;u.removeEventListener("dispose",l);let m=e.get(u);m!==void 0&&(e.delete(u),m.dispose())}function f(){t=new WeakMap,e=new WeakMap,A!==null&&(A.dispose(),A=null)}return{get:n,dispose:f}}function Pd(i){let t={};function e(A){if(t[A]!==void 0)return t[A];let n=i.getExtension(A);return t[A]=n,n}return{has:function(A){return e(A)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(A){let n=e(A);return n===null&&wi("WebGLRenderer: "+A+" extension not supported."),n}}}function Sd(i,t,e,A){let n={},s=new WeakMap,r=new FinalizationRegistry(m=>delete n[m]);function o(m){c(m.target)}function c(m){m.index!==null&&t.remove(m.index);for(let g in m.attributes)t.remove(m.attributes[g]);m.removeEventListener("dispose",o),delete n[m.id],r.unregister(m);let B=s.get(m);B&&(t.remove(B),s.delete(m)),A.releaseStatesOfGeometry(m),m.isInstancedBufferGeometry===!0&&delete m._maxInstanceCount,e.memory.geometries--}function a(m,B){return n[B.id]!==void 0||(B.addEventListener("dispose",o),n[B.id]=new WeakRef(B),r.register(B,B.id,B),e.memory.geometries++),B}function l(m){let B=m.attributes;for(let g in B)t.update(B[g],i.ARRAY_BUFFER)}function f(m){let B=m.index,g=m.attributes.position,d=0;if(g===void 0)return;let E=B!==null?B.array.length:g.array.length/3-1,Q=g.count>=65535?Fn:Tn,I=new Q(Math.ceil(E/3)*6,1),x=I.array;if(B!==null){let p=B.array;d=B.version;for(let v=0,U=0;v<E;v+=3){let T=p[v+0],b=p[v+1],L=p[v+2];x[U++]=T,x[U++]=b,x[U++]=b,x[U++]=L,x[U++]=L,x[U++]=T}}else{d=g.version;for(let p=0,v=0;p<E;p+=3){let U=p+0,T=p+1,b=p+2;x[v++]=U,x[v++]=T,x[v++]=T,x[v++]=b,x[v++]=b,x[v++]=U}}I.version=d;let y=s.get(m);y&&t.remove(y),s.set(m,I)}function h(m){let B=s.get(m);if(B){let g=m.index;g!==null&&B.version<g.version&&f(m)}else f(m);return s.get(m)}function u(){for(let m in n){let B=n[m].deref();B!==void 0&&c(B)}}return{get:a,update:l,getWireframeAttribute:h,dispose:u}}function _d(i,t,e){let A;function n(f){A=f}let s,r;function o(f){s=f.type,r=f.bytesPerElement}function c(f,h){i.drawElements(A,h,s,f*r),e.update(h,A,1)}function a(f,h,u){u!==0&&(i.drawElementsInstanced(A,h,s,f*r,u),e.update(h,A,u))}function l(f,h,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(A,h,0,s,f,0,u);let B=0;for(let g=0;g<u;g++)B+=h[g];e.update(B,A,1)}this.setMode=n,this.setIndex=o,this.render=c,this.renderInstances=a,this.renderMultiDraw=l}function Td(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function A(s,r,o){switch(e.calls++,r){case i.TRIANGLES:e.triangles+=o*(s/3);break;case i.LINES:e.lines+=o*(s/2);break;case i.LINE_STRIP:e.lines+=o*(s-1);break;case i.LINE_LOOP:e.lines+=o*s;break;case i.POINTS:e.points+=o*s;break;default:Ut("WebGLInfo: Unknown draw mode:",r);break}}function n(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:n,update:A}}function Fd(i,t,e){let A=new WeakMap,n=new we;function s(r,o,c){let a=r.morphTargetInfluences,l=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,f=l!==void 0?l.length:0,h=A.get(o);if(h===void 0||h.count!==f){let U=function(){p.dispose(),A.delete(o),o.removeEventListener("dispose",U)};h!==void 0&&h.texture.dispose();let u=o.morphAttributes.position!==void 0,m=o.morphAttributes.normal!==void 0,B=o.morphAttributes.color!==void 0,g=o.morphAttributes.position||[],d=o.morphAttributes.normal||[],E=o.morphAttributes.color||[],Q=0;u===!0&&(Q=1),m===!0&&(Q=2),B===!0&&(Q=3);let I=o.attributes.position.count*Q,x=1;I>t.maxTextureSize&&(x=Math.ceil(I/t.maxTextureSize),I=t.maxTextureSize);let y=new Float32Array(I*x*4*f),p=new _n(y,I,x,f);p.type=lA,p.needsUpdate=!0;let v=Q*4;for(let T=0;T<f;T++){let b=g[T],L=d[T],O=E[T],S=I*x*4*T;for(let j=0;j<b.count;j++){let J=j*v;u===!0&&(n.fromBufferAttribute(b,j),y[S+J+0]=n.x,y[S+J+1]=n.y,y[S+J+2]=n.z,y[S+J+3]=0),m===!0&&(n.fromBufferAttribute(L,j),y[S+J+4]=n.x,y[S+J+5]=n.y,y[S+J+6]=n.z,y[S+J+7]=0),B===!0&&(n.fromBufferAttribute(O,j),y[S+J+8]=n.x,y[S+J+9]=n.y,y[S+J+10]=n.z,y[S+J+11]=O.itemSize===4?n.w:1)}}h={count:f,texture:p,size:new jt(I,x)},A.set(o,h),o.addEventListener("dispose",U)}if(r.isInstancedMesh===!0&&r.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",r.morphTexture,e);else{let u=0;for(let B=0;B<a.length;B++)u+=a[B];let m=o.morphTargetsRelative?1:1-u;c.getUniforms().setValue(i,"morphTargetBaseInfluence",m),c.getUniforms().setValue(i,"morphTargetInfluences",a)}c.getUniforms().setValue(i,"morphTargetsTexture",h.texture,e),c.getUniforms().setValue(i,"morphTargetsTextureSize",h.size)}return{update:s}}function bd(i,t,e,A,n){let s=new WeakMap;function r(a){let l=n.render.frame,f=a.geometry,h=t.get(a,f);if(s.get(h)!==l&&(t.update(h),s.set(h,l)),a.isInstancedMesh&&(a.hasEventListener("dispose",c)===!1&&a.addEventListener("dispose",c),s.get(a)!==l&&(e.update(a.instanceMatrix,i.ARRAY_BUFFER),a.instanceColor!==null&&e.update(a.instanceColor,i.ARRAY_BUFFER),s.set(a,l))),a.isSkinnedMesh){let u=a.skeleton;s.get(u)!==l&&(u.update(),s.set(u,l))}return h}function o(){s=new WeakMap}function c(a){let l=a.target;l.removeEventListener("dispose",c),A.releaseStatesOfObject(l),e.remove(l.instanceMatrix),l.instanceColor!==null&&e.remove(l.instanceColor)}return{update:r,dispose:o}}var Rd={[Wo]:"LINEAR_TONE_MAPPING",[Xo]:"REINHARD_TONE_MAPPING",[Ko]:"CINEON_TONE_MAPPING",[Zo]:"ACES_FILMIC_TONE_MAPPING",[$o]:"AGX_TONE_MAPPING",[Wn]:"NEUTRAL_TONE_MAPPING",[qo]:"CUSTOM_TONE_MAPPING"};function Ud(i,t,e,A,n,s){let r=new nA(t,e,{type:i,depthBuffer:n,stencilBuffer:s,samples:A?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,c=null,a=null,l=new ni;l.setAttribute("position",new cA([-1,3,0,-1,-1,0,3,-1,0],3)),l.setAttribute("uv",new cA([0,2,0,0,2,0],2));let f=new er({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),h=new de(l,f),u=new jn(-1,1,1,-1,0,1),m=null,B=null,g=!1,d,E=null,Q=[],I=!1;this.setSize=function(x,y){r.setSize(x,y),o!==null&&o.setSize(x,y),c!==null&&c.setSize(x,y);for(let p=0;p<Q.length;p++){let v=Q[p];v.setSize&&v.setSize(x,y)}},this.setEffects=function(x){Q=x,I=Q.length>0&&Q[0].isRenderPass===!0;let y=r.width,p=r.height;Q.length>0&&o===null&&(o=new nA(y,p,{type:mA,depthBuffer:!1,stencilBuffer:!1}),c=new nA(y,p,{type:mA,depthBuffer:!1,stencilBuffer:!1}));let v=n===!0&&Q.some(U=>U.needsDepthTexture===!0);v!==(r.depthTexture!==null)&&(v===!0&&a===null&&(a=new jA(y,p),s===!0&&(a.format=VA,a.type=Di)),r.dispose(),r.depthTexture=v?a:null,r.resolveDepthBuffer=v,r.storeMultisampledDepthBuffer=v);for(let U=0;U<Q.length;U++){let T=Q[U];T.setSize&&T.setSize(y,p),v&&T.needsDepthTexture===!0&&T.setDepthTexture&&T.setDepthTexture(a)}},this.begin=function(x,y){if(g||x.toneMapping===_A&&Q.length===0)return!1;if(E=y,y!==null){let p=y.width,v=y.height;(r.width!==p||r.height!==v)&&this.setSize(p,v)}return I===!1&&x.setRenderTarget(r),d=x.toneMapping,x.toneMapping=_A,!0},this.hasRenderPass=function(){return I},this.end=function(x,y){x.toneMapping=d,g=!0;let p=r,v=o;for(let U=0;U<Q.length;U++){let T=Q[U];T.enabled!==!1&&(T.render(x,v,p,y),T.needsSwap!==!1&&(p=v,v=v===o?c:o))}if(m!==x.outputColorSpace||B!==x.toneMapping){m=x.outputColorSpace,B=x.toneMapping,f.defines={},Xt.getTransfer(m)===se&&(f.defines.SRGB_TRANSFER="");let U=Rd[B];U&&(f.defines[U]=""),f.needsUpdate=!0}f.uniforms.tDiffuse.value=p.texture,x.setRenderTarget(E),x.render(h,u),E=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){r.dispose(),o!==null&&o.dispose(),c!==null&&c.dispose(),l.dispose(),f.dispose()}}var Bl=new We,El=new jA(1,1),vl=new Nn(1),Cl=new _n,Il=new qs,yl=new Un,$c=[],tl=[],el=new Float32Array(16),Al=new Float32Array(9),il=new Float32Array(4);function un(i,t,e){let A=i[0];if(A<=0||A>0)return i;let n=t*e,s=$c[n];if(s===void 0&&(s=new Float32Array(n),$c[n]=s),t!==0){A.toArray(s,0);for(let r=1,o=0;r!==t;++r)o+=e,i[r].toArray(s,o)}return s}function Pe(i,t){if(i.length!==t.length)return!1;for(let e=0,A=i.length;e<A;e++)if(i[e]!==t[e])return!1;return!0}function Se(i,t){for(let e=0,A=t.length;e<A;e++)i[e]=t[e]}function so(i,t){let e=tl[t];e===void 0&&(e=new Int32Array(t),tl[t]=e);for(let A=0;A!==t;++A)e[A]=i.allocateTextureUnit();return e}function Nd(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function Ld(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Pe(e,t))return;i.uniform2fv(this.addr,t),Se(e,t)}}function Yd(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Pe(e,t))return;i.uniform3fv(this.addr,t),Se(e,t)}}function Hd(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Pe(e,t))return;i.uniform4fv(this.addr,t),Se(e,t)}}function zd(i,t){let e=this.cache,A=t.elements;if(A===void 0){if(Pe(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Se(e,t)}else{if(Pe(e,A))return;il.set(A),i.uniformMatrix2fv(this.addr,!1,il),Se(e,A)}}function Gd(i,t){let e=this.cache,A=t.elements;if(A===void 0){if(Pe(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Se(e,t)}else{if(Pe(e,A))return;Al.set(A),i.uniformMatrix3fv(this.addr,!1,Al),Se(e,A)}}function Od(i,t){let e=this.cache,A=t.elements;if(A===void 0){if(Pe(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Se(e,t)}else{if(Pe(e,A))return;el.set(A),i.uniformMatrix4fv(this.addr,!1,el),Se(e,A)}}function kd(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function jd(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Pe(e,t))return;i.uniform2iv(this.addr,t),Se(e,t)}}function Jd(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Pe(e,t))return;i.uniform3iv(this.addr,t),Se(e,t)}}function Vd(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Pe(e,t))return;i.uniform4iv(this.addr,t),Se(e,t)}}function Wd(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function Xd(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Pe(e,t))return;i.uniform2uiv(this.addr,t),Se(e,t)}}function Kd(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Pe(e,t))return;i.uniform3uiv(this.addr,t),Se(e,t)}}function Zd(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Pe(e,t))return;i.uniform4uiv(this.addr,t),Se(e,t)}}function ro(i){return i.version===0&&(i.compareFunction=ca,i.needsUpdate=!0),i}function qd(i,t,e){let A=this.cache,n=e.allocateTextureUnit();A[0]!==n&&(i.uniform1i(this.addr,n),A[0]=n);let s;this.type===i.SAMPLER_2D_SHADOW?s=ro(El):s=Bl,e.setTexture2D(t||s,n)}function $d(i,t,e){let A=this.cache,n=e.allocateTextureUnit();A[0]!==n&&(i.uniform1i(this.addr,n),A[0]=n),e.setTexture3D(t||Il,n)}function tg(i,t,e){let A=this.cache,n=e.allocateTextureUnit();A[0]!==n&&(i.uniform1i(this.addr,n),A[0]=n);let s;this.type===i.SAMPLER_CUBE_SHADOW?s=ro(vl):s=yl,e.setTextureCube(t||s,n)}function eg(i,t,e){let A=this.cache,n=e.allocateTextureUnit();A[0]!==n&&(i.uniform1i(this.addr,n),A[0]=n),e.setTexture2DArray(t||Cl,n)}function Ag(i){switch(i){case 5126:return Nd;case 35664:return Ld;case 35665:return Yd;case 35666:return Hd;case 35674:return zd;case 35675:return Gd;case 35676:return Od;case 5124:case 35670:return kd;case 35667:case 35671:return jd;case 35668:case 35672:return Jd;case 35669:case 35673:return Vd;case 5125:return Wd;case 36294:return Xd;case 36295:return Kd;case 36296:return Zd;case 35678:case 36198:case 36298:case 36306:case 35682:return qd;case 35679:case 36299:case 36307:return $d;case 35680:case 36300:case 36308:case 36293:return tg;case 36289:case 36303:case 36311:case 36292:return eg}}function ig(i,t){i.uniform1fv(this.addr,t)}function ng(i,t){let e=un(t,this.size,2);i.uniform2fv(this.addr,e)}function sg(i,t){let e=un(t,this.size,3);i.uniform3fv(this.addr,e)}function rg(i,t){let e=un(t,this.size,4);i.uniform4fv(this.addr,e)}function og(i,t){let e=un(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function ag(i,t){let e=un(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function cg(i,t){let e=un(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function lg(i,t){i.uniform1iv(this.addr,t)}function hg(i,t){i.uniform2iv(this.addr,t)}function fg(i,t){i.uniform3iv(this.addr,t)}function ug(i,t){i.uniform4iv(this.addr,t)}function dg(i,t){i.uniform1uiv(this.addr,t)}function gg(i,t){i.uniform2uiv(this.addr,t)}function pg(i,t){i.uniform3uiv(this.addr,t)}function mg(i,t){i.uniform4uiv(this.addr,t)}function Mg(i,t,e){let A=this.cache,n=t.length,s=so(e,n);Pe(A,s)||(i.uniform1iv(this.addr,s),Se(A,s));let r;this.type===i.SAMPLER_2D_SHADOW?r=ro(El):r=Bl;for(let o=0;o!==n;++o)e.setTexture2D(t[o]||r,s[o])}function wg(i,t,e){let A=this.cache,n=t.length,s=so(e,n);Pe(A,s)||(i.uniform1iv(this.addr,s),Se(A,s));for(let r=0;r!==n;++r)e.setTexture3D(t[r]||Il,s[r])}function Bg(i,t,e){let A=this.cache,n=t.length,s=so(e,n);Pe(A,s)||(i.uniform1iv(this.addr,s),Se(A,s));let r;this.type===i.SAMPLER_CUBE_SHADOW?r=ro(vl):r=yl;for(let o=0;o!==n;++o)e.setTextureCube(t[o]||r,s[o])}function Eg(i,t,e){let A=this.cache,n=t.length,s=so(e,n);Pe(A,s)||(i.uniform1iv(this.addr,s),Se(A,s));for(let r=0;r!==n;++r)e.setTexture2DArray(t[r]||Cl,s[r])}function vg(i){switch(i){case 5126:return ig;case 35664:return ng;case 35665:return sg;case 35666:return rg;case 35674:return og;case 35675:return ag;case 35676:return cg;case 5124:case 35670:return lg;case 35667:case 35671:return hg;case 35668:case 35672:return fg;case 35669:case 35673:return ug;case 5125:return dg;case 36294:return gg;case 36295:return pg;case 36296:return mg;case 35678:case 36198:case 36298:case 36306:case 35682:return Mg;case 35679:case 36299:case 36307:return wg;case 35680:case 36300:case 36308:case 36293:return Bg;case 36289:case 36303:case 36311:case 36292:return Eg}}var wa=class{constructor(t,e,A){this.id=t,this.addr=A,this.cache=[],this.type=e.type,this.setValue=Ag(e.type)}},Ba=class{constructor(t,e,A){this.id=t,this.addr=A,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=vg(e.type)}},Ea=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,A){let n=this.seq;for(let s=0,r=n.length;s!==r;++s){let o=n[s];o.setValue(t,e[o.id],A)}}},ma=/(\w+)(\])?(\[|\.)?/g;function nl(i,t){i.seq.push(t),i.map[t.id]=t}function Cg(i,t,e){let A=i.name,n=A.length;for(ma.lastIndex=0;;){let s=ma.exec(A),r=ma.lastIndex,o=s[1],c=s[2]==="]",a=s[3];if(c&&(o=o|0),a===void 0||a==="["&&r+2===n){nl(e,a===void 0?new wa(o,i,t):new Ba(o,i,t));break}else{let f=e.map[o];f===void 0&&(f=new Ea(o),nl(e,f)),e=f}}}var hn=class{constructor(t,e){this.seq=[],this.map={};let A=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let r=0;r<A;++r){let o=t.getActiveUniform(e,r),c=t.getUniformLocation(e,o.name);Cg(o,c,this)}let n=[],s=[];for(let r of this.seq)r.type===t.SAMPLER_2D_SHADOW||r.type===t.SAMPLER_CUBE_SHADOW||r.type===t.SAMPLER_2D_ARRAY_SHADOW?n.push(r):s.push(r);n.length>0&&(this.seq=n.concat(s))}setValue(t,e,A,n){let s=this.map[e];s!==void 0&&s.setValue(t,A,n)}setOptional(t,e,A){let n=e[A];n!==void 0&&this.setValue(t,A,n)}static upload(t,e,A,n){for(let s=0,r=e.length;s!==r;++s){let o=e[s],c=A[o.id];c.needsUpdate!==!1&&o.setValue(t,c.value,n)}}static seqWithValue(t,e){let A=[];for(let n=0,s=t.length;n!==s;++n){let r=t[n];r.id in e&&A.push(r)}return A}};function sl(i,t,e){let A=i.createShader(t);return i.shaderSource(A,e),i.compileShader(A),A}var Ig=37297,yg=0;function xg(i,t){let e=i.split(`
`),A=[],n=Math.max(t-6,0),s=Math.min(t+6,e.length);for(let r=n;r<s;r++){let o=r+1;A.push(`${o===t?">":" "} ${o}: ${e[r]}`)}return A.join(`
`)}var rl=new Nt;function Dg(i){Xt._getMatrix(rl,Xt.workingColorSpace,i);let t=`mat3( ${rl.elements.map(e=>e.toFixed(4))} )`;switch(Xt.getTransfer(i)){case Pn:return[t,"LinearTransferOETF"];case se:return[t,"sRGBTransferOETF"];default:return Rt("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function ol(i,t,e){let A=i.getShaderParameter(t,i.COMPILE_STATUS),s=(i.getShaderInfoLog(t)||"").trim();if(A&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let o=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+xg(i.getShaderSource(t),o)}else return s}function Qg(i,t){let e=Dg(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var Pg={[Wo]:"Linear",[Xo]:"Reinhard",[Ko]:"Cineon",[Zo]:"ACESFilmic",[$o]:"AgX",[Wn]:"Neutral",[qo]:"Custom"};function Sg(i,t){let e=Pg[t];return e===void 0?(Rt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var io=new H;function _g(){Xt.getLuminanceCoefficients(io);let i=io.x.toFixed(4),t=io.y.toFixed(4),e=io.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Tg(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ss).join(`
`)}function Fg(i){let t=[];for(let e in i){let A=i[e];A!==!1&&t.push("#define "+e+" "+A)}return t.join(`
`)}function bg(i,t){let e={},A=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let n=0;n<A;n++){let s=i.getActiveAttrib(t,n),r=s.name,o=1;s.type===i.FLOAT_MAT2&&(o=2),s.type===i.FLOAT_MAT3&&(o=3),s.type===i.FLOAT_MAT4&&(o=4),e[r]={type:s.type,location:i.getAttribLocation(t,r),locationSize:o}}return e}function ss(i){return i!==""}function al(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function cl(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Rg=/^[ \t]*#include +<([\w\d./]+)>/gm;function va(i){return i.replace(Rg,Ug)}function Ug(i,t){let e=kt[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return va(e)}var Ng=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function ll(i){return i.replace(Ng,Lg)}function Lg(i,t,e,A){let n="";for(let s=parseInt(t);s<parseInt(e);s++)n+=A.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return n}function hl(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}var Yg={[Ci]:"SHADOWMAP_TYPE_PCF",[on]:"SHADOWMAP_TYPE_VSM"};function Hg(i){return Yg[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var zg={[cn]:"ENVMAP_MODE_REFRACTION"};function Gg(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":zg[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Og={[gr]:"ENVMAP_BLENDING_MULTIPLY",[Qc]:"ENVMAP_BLENDING_MIX",[Pc]:"ENVMAP_BLENDING_ADD"};function kg(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":Og[i.combine]||"ENVMAP_BLENDING_NONE"}function jg(i,t,e,A){let n=i.getContext(),s=e.defines,r=e.vertexShader,o=e.fragmentShader,c=Hg(e),a=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",l=Gg(e),f=kg(e),h=Tg(e),u=Fg(s),m=n.createProgram(),B,g,d=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(B=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,u].filter(ss).join(`
`),B.length>0&&(B+=`
`),g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,u].filter(ss).join(`
`),g.length>0&&(g+=`
`)):(B=[hl(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,u,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ss).join(`
`),g=[hl(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,u,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+a:"",e.envMap?"#define "+l:"",e.envMap?"#define "+f:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==_A?"#define TONE_MAPPING":"",e.toneMapping!==_A?kt.tonemapping_pars_fragment:"",e.toneMapping!==_A?Sg("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",kt.colorspace_pars_fragment,Qg("linearToOutputTexel",e.outputColorSpace),_g(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(ss).join(`
`)),r=va(r),r=al(r,e),r=cl(r,e),o=va(o),o=al(o,e),o=cl(o,e),r=ll(r),o=ll(o),e.isRawShaderMaterial!==!0&&(d=`#version 300 es
`,B=[h,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+B,g=["#define varying in",e.glslVersion===la?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===la?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let E=d+B+r,Q=d+g+o,I=sl(n,n.VERTEX_SHADER,E),x=sl(n,n.FRAGMENT_SHADER,Q);n.attachShader(m,I),n.attachShader(m,x),e.index0AttributeName!==void 0?n.bindAttribLocation(m,0,e.index0AttributeName):e.hasPositionAttribute===!0&&n.bindAttribLocation(m,0,"position"),n.linkProgram(m);function y(T){if(i.debug.checkShaderErrors){let b=n.getProgramInfoLog(m)||"",L=n.getShaderInfoLog(I)||"",O=n.getShaderInfoLog(x)||"",S=b.trim(),j=L.trim(),J=O.trim(),G=!0,nt=!0;if(n.getProgramParameter(m,n.LINK_STATUS)===!1)if(G=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(n,m,I,x);else{let V=ol(n,I,"vertex"),tt=ol(n,x,"fragment");Ut("WebGLProgram: Shader Error "+n.getError()+" - VALIDATE_STATUS "+n.getProgramParameter(m,n.VALIDATE_STATUS)+`

Material Name: `+T.name+`
Material Type: `+T.type+`

Program Info Log: `+S+`
`+V+`
`+tt)}else S!==""?Rt("WebGLProgram: Program Info Log:",S):(j===""||J==="")&&(nt=!1);nt&&(T.diagnostics={runnable:G,programLog:S,vertexShader:{log:j,prefix:B},fragmentShader:{log:J,prefix:g}})}n.deleteShader(I),n.deleteShader(x),p=new hn(n,m),v=bg(n,m)}let p;this.getUniforms=function(){return p===void 0&&y(this),p};let v;this.getAttributes=function(){return v===void 0&&y(this),v};let U=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return U===!1&&(U=n.getProgramParameter(m,Ig)),U},this.destroy=function(){A.releaseStatesOfProgram(this),n.deleteProgram(m),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=yg++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=I,this.fragmentShader=x,this}var Jg=0,Ca=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,A){let n=this._getShaderCacheForMaterial(t);return n.has(e)===!1&&(n.add(e),e.usedTimes++),n.has(A)===!1&&(n.add(A),A.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let A of e)A.usedTimes--,A.usedTimes===0&&this.shaderCache.delete(A.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,A=e.get(t);return A===void 0&&(A=new Set,e.set(t,A)),A}_getShaderStage(t){let e=this.shaderCache,A=e.get(t);return A===void 0&&(A=new Ia(t),e.set(t,A)),A}},Ia=class{constructor(t){this.id=Jg++,this.code=t,this.usedTimes=0}};function Vg(i){return i===fi||i===ts||i===es}function Wg(i,t,e,A,n,s){let r=new An,o=new Ca,c=new Set,a=[],l=new Map,f=A.logarithmicDepthBuffer,h={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function u(p){return c.add(p),p===0?"uv":`uv${p}`}function m(p,v,U,T,b,L){let O=T.fog,S=b.geometry,j=p.isMeshStandardMaterial||p.isMeshLambertMaterial||p.isMeshPhongMaterial?T.environment:null,J=p.isMeshStandardMaterial||p.isMeshLambertMaterial&&!p.envMap||p.isMeshPhongMaterial&&!p.envMap,G=t.get(p.envMap||j,J),nt=h[p.type],V=A.precision;p.precision!==null&&(V=A.getMaxPrecision(p.precision),V!==p.precision&&Rt("WebGLProgram.getParameters:",p.precision,"not supported, using",V,"instead."));let tt=S.morphAttributes.position||S.morphAttributes.normal||S.morphAttributes.color,et=tt!==void 0?tt.length:0,Ct=0;S.morphAttributes.position!==void 0&&(Ct=1),S.morphAttributes.normal!==void 0&&(Ct=2),S.morphAttributes.color!==void 0&&(Ct=3);let Ft,X,pt,Et;if(nt){let mt=FA[nt];Ft=mt.vertexShader,X=mt.fragmentShader}else{Ft=p.vertexShader,X=p.fragmentShader;let mt=o.getVertexShaderStage(p),ee=o.getFragmentShaderStage(p);o.update(p,mt,ee),pt=mt.id,Et=ee.id}let St=i.getRenderTarget(),Mt=i.state.buffers.depth.getReversed(),Lt=b.isInstancedMesh===!0,Be=b.isBatchedMesh===!0,bt=!!p.map,te=!!p.matcap,Jt=!!G,Gt=Jt&&G.isPMREMTexture===!0,le=!!p.aoMap,Zt=!!p.lightMap,pe=!!p.bumpMap&&p.wireframe===!1,oe=!!p.normalMap,De=!!p.displacementMap,he=!!p.emissiveMap,Ke=!!p.metalnessMap,Qe=!!p.roughnessMap,ke=p.anisotropy>0,F=p.clearcoat>0,Ze=p.diffuseRoughness>0,ae=p.dispersion>0,fe=p.retroreflectivity>0,ut=p.iridescence>0,Ee=p.sheen>0,Tt=p.transmission>0,_t=ke&&!!p.anisotropyMap,C=F&&!!p.clearcoatMap,M=F&&!!p.clearcoatNormalMap,R=F&&!!p.clearcoatRoughnessMap,At=Ze&&!!p.diffuseRoughnessMap,$=ut&&!!p.iridescenceMap,ot=ut&&!!p.iridescenceThicknessMap,st=Ee&&!!p.sheenColorMap,K=Ee&&!!p.sheenRoughnessMap,Z=!!p.specularMap,lt=!!p.specularColorMap,P=!!p.specularIntensityMap,q=Tt&&!!p.transmissionMap,k=Tt&&!!p.thicknessMap,ct=!!p.gradientMap,rt=!!p.alphaMap,at=p.alphaTest>0,Dt=!!p.alphaHash,Yt=!!p.extensions,it=_A;p.toneMapped&&(St===null||St.isXRRenderTarget===!0)&&(it=i.toneMapping);let Pt=Gt?G.isCompressedCubeTexture?G.image[0].mipmaps:G.mipmaps:null,Ot={shaderID:nt,shaderType:p.type,shaderName:p.name,vertexShader:Ft,fragmentShader:X,defines:p.defines,customVertexShaderID:pt,customFragmentShaderID:Et,isRawShaderMaterial:p.isRawShaderMaterial===!0,glslVersion:p.glslVersion,precision:V,batching:Be,batchingColor:Be&&b._colorsTexture!==null,instancing:Lt,instancingColor:Lt&&b.instanceColor!==null,instancingMorph:Lt&&b.morphTexture!==null,outputColorSpace:St===null?i.outputColorSpace:St.isXRRenderTarget===!0?St.texture.colorSpace:Xt.workingColorSpace,alphaToCoverage:!!p.alphaToCoverage,map:bt,matcap:te,envMap:Jt,envMapMode:Jt&&G.mapping,envMapPMREM:Gt,envMapMaxLod:Gt?Pt.length-1:null,envMapSize:Gt?Pt[0].width:null,aoMap:le,lightMap:Zt,bumpMap:pe,normalMap:oe,displacementMap:De,emissiveMap:he,normalMapObjectSpace:oe&&p.normalMapType===Tc,normalMapTangentSpace:oe&&p.normalMapType===As,packedNormalMap:oe&&p.normalMapType===As&&Vg(p.normalMap.format),metalnessMap:Ke,roughnessMap:Qe,anisotropy:ke,anisotropyMap:_t,clearcoat:F,clearcoatMap:C,clearcoatNormalMap:M,clearcoatRoughnessMap:R,diffuseRoughness:Ze,diffuseRoughnessMap:At,dispersion:ae,retroreflection:fe,iridescence:ut,iridescenceMap:$,iridescenceThicknessMap:ot,sheen:Ee,sheenColorMap:st,sheenRoughnessMap:K,specularMap:Z,specularColorMap:lt,specularIntensityMap:P,transmission:Tt,transmissionMap:q,thicknessMap:k,gradientMap:ct,opaque:p.transparent===!1&&p.blending===an&&p.alphaToCoverage===!1,alphaMap:rt,alphaTest:at,alphaHash:Dt,combine:p.combine,mapUv:bt&&u(p.map.channel),aoMapUv:le&&u(p.aoMap.channel),lightMapUv:Zt&&u(p.lightMap.channel),bumpMapUv:pe&&u(p.bumpMap.channel),normalMapUv:oe&&u(p.normalMap.channel),displacementMapUv:De&&u(p.displacementMap.channel),emissiveMapUv:he&&u(p.emissiveMap.channel),metalnessMapUv:Ke&&u(p.metalnessMap.channel),roughnessMapUv:Qe&&u(p.roughnessMap.channel),anisotropyMapUv:_t&&u(p.anisotropyMap.channel),clearcoatMapUv:C&&u(p.clearcoatMap.channel),clearcoatNormalMapUv:M&&u(p.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:R&&u(p.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:At&&u(p.diffuseRoughnessMap.channel),iridescenceMapUv:$&&u(p.iridescenceMap.channel),iridescenceThicknessMapUv:ot&&u(p.iridescenceThicknessMap.channel),sheenColorMapUv:st&&u(p.sheenColorMap.channel),sheenRoughnessMapUv:K&&u(p.sheenRoughnessMap.channel),specularMapUv:Z&&u(p.specularMap.channel),specularColorMapUv:lt&&u(p.specularColorMap.channel),specularIntensityMapUv:P&&u(p.specularIntensityMap.channel),transmissionMapUv:q&&u(p.transmissionMap.channel),thicknessMapUv:k&&u(p.thicknessMap.channel),alphaMapUv:rt&&u(p.alphaMap.channel),vertexTangents:!!S.attributes.tangent&&(oe||ke),vertexNormals:!!S.attributes.normal,vertexColors:p.vertexColors,vertexAlphas:p.vertexColors===!0&&!!S.attributes.color&&S.attributes.color.itemSize===4,pointsUvs:b.isPoints===!0&&!!S.attributes.uv&&(bt||rt),fog:!!O,useFog:p.fog===!0,fogExp2:!!O&&O.isFogExp2,flatShading:p.wireframe===!1&&(p.flatShading===!0||S.attributes.normal===void 0&&oe===!1&&(p.isMeshLambertMaterial||p.isMeshPhongMaterial||p.isMeshStandardMaterial||p.isMeshPhysicalMaterial)),sizeAttenuation:p.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:Mt,skinning:b.isSkinnedMesh===!0,hasPositionAttribute:S.attributes.position!==void 0,morphTargets:S.morphAttributes.position!==void 0,morphNormals:S.morphAttributes.normal!==void 0,morphColors:S.morphAttributes.color!==void 0,morphTargetsCount:et,morphTextureStride:Ct,numSunLights:v.sun.length,numDirLights:v.directional.length,numPointLights:v.point.length,numSpotLights:v.spot.length,numSpotLightMaps:v.spotLightMap.length,numRectAreaLights:v.rectArea.length,numHemiLights:v.hemi.length,numSunLightShadows:v.sunShadowMap.length,numDirLightShadows:v.directionalShadowMap.length,numPointLightShadows:v.pointShadowMap.length,numSpotLightShadows:v.spotShadowMap.length,numSpotLightShadowsWithMaps:v.numSpotLightShadowsWithMaps,numLightProbes:v.numLightProbes,numLightProbeGrids:L.filter(mt=>mt.texture!==null).length,numClippingPlanes:s.numPlanes,numClipIntersection:s.numIntersection,dithering:p.dithering,shadowMapEnabled:i.shadowMap.enabled&&U.length>0,shadowMapType:i.shadowMap.type,toneMapping:it,decodeVideoTexture:bt&&p.map.isVideoTexture===!0&&Xt.getTransfer(p.map.colorSpace)===se,decodeVideoTextureEmissive:he&&p.emissiveMap.isVideoTexture===!0&&Xt.getTransfer(p.emissiveMap.colorSpace)===se,premultipliedAlpha:p.premultipliedAlpha,doubleSided:p.side===SA,flipSided:p.side===Ue,useDepthPacking:p.depthPacking>=0,depthPacking:p.depthPacking||0,index0AttributeName:p.index0AttributeName,extensionClipCullDistance:Yt&&p.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Yt&&p.extensions.multiDraw===!0||Be)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:p.customProgramCacheKey()};return Ot.vertexUv1s=c.has(1),Ot.vertexUv2s=c.has(2),Ot.vertexUv3s=c.has(3),c.clear(),Ot}function B(p){let v=[];if(p.shaderID?v.push(p.shaderID):(v.push(p.customVertexShaderID),v.push(p.customFragmentShaderID)),p.defines!==void 0)for(let U in p.defines)v.push(U),v.push(p.defines[U]);return p.isRawShaderMaterial===!1&&(g(v,p),d(v,p),v.push(i.outputColorSpace)),v.push(p.customProgramCacheKey),v.join()}function g(p,v){p.push(v.precision),p.push(v.outputColorSpace),p.push(v.envMapMode),p.push(v.envMapPMREM),p.push(v.envMapMaxLod),p.push(v.envMapSize),p.push(v.mapUv),p.push(v.alphaMapUv),p.push(v.lightMapUv),p.push(v.aoMapUv),p.push(v.bumpMapUv),p.push(v.normalMapUv),p.push(v.displacementMapUv),p.push(v.emissiveMapUv),p.push(v.metalnessMapUv),p.push(v.roughnessMapUv),p.push(v.anisotropyMapUv),p.push(v.clearcoatMapUv),p.push(v.clearcoatNormalMapUv),p.push(v.clearcoatRoughnessMapUv),p.push(v.diffuseRoughnessMapUv),p.push(v.iridescenceMapUv),p.push(v.iridescenceThicknessMapUv),p.push(v.sheenColorMapUv),p.push(v.sheenRoughnessMapUv),p.push(v.specularMapUv),p.push(v.specularColorMapUv),p.push(v.specularIntensityMapUv),p.push(v.transmissionMapUv),p.push(v.thicknessMapUv),p.push(v.combine),p.push(v.fogExp2),p.push(v.sizeAttenuation),p.push(v.morphTargetsCount),p.push(v.numSunLights),p.push(v.numDirLights),p.push(v.numPointLights),p.push(v.numSpotLights),p.push(v.numSpotLightMaps),p.push(v.numHemiLights),p.push(v.numRectAreaLights),p.push(v.numSunLightShadows),p.push(v.numDirLightShadows),p.push(v.numPointLightShadows),p.push(v.numSpotLightShadows),p.push(v.numSpotLightShadowsWithMaps),p.push(v.numLightProbes),p.push(v.numLightProbeGrids),p.push(v.shadowMapType),p.push(v.toneMapping),p.push(v.numClippingPlanes),p.push(v.numClipIntersection),p.push(v.depthPacking)}function d(p,v){r.disableAll(),v.instancing&&r.enable(0),v.instancingColor&&r.enable(1),v.instancingMorph&&r.enable(2),v.matcap&&r.enable(3),v.envMap&&r.enable(4),v.normalMapObjectSpace&&r.enable(5),v.normalMapTangentSpace&&r.enable(6),v.clearcoat&&r.enable(7),v.iridescence&&r.enable(8),v.alphaTest&&r.enable(9),v.vertexColors&&r.enable(10),v.vertexAlphas&&r.enable(11),v.vertexUv1s&&r.enable(12),v.vertexUv2s&&r.enable(13),v.vertexUv3s&&r.enable(14),v.vertexTangents&&r.enable(15),v.anisotropy&&r.enable(16),v.alphaHash&&r.enable(17),v.batching&&r.enable(18),v.dispersion&&r.enable(19),v.retroreflection&&r.enable(24),v.diffuseRoughness&&r.enable(25),v.batchingColor&&r.enable(20),v.gradientMap&&r.enable(21),v.packedNormalMap&&r.enable(22),v.vertexNormals&&r.enable(23),p.push(r.mask),r.disableAll(),v.fog&&r.enable(0),v.useFog&&r.enable(1),v.flatShading&&r.enable(2),v.logarithmicDepthBuffer&&r.enable(3),v.reversedDepthBuffer&&r.enable(4),v.skinning&&r.enable(5),v.morphTargets&&r.enable(6),v.morphNormals&&r.enable(7),v.morphColors&&r.enable(8),v.premultipliedAlpha&&r.enable(9),v.shadowMapEnabled&&r.enable(10),v.doubleSided&&r.enable(11),v.flipSided&&r.enable(12),v.useDepthPacking&&r.enable(13),v.dithering&&r.enable(14),v.transmission&&r.enable(15),v.sheen&&r.enable(16),v.opaque&&r.enable(17),v.pointsUvs&&r.enable(18),v.decodeVideoTexture&&r.enable(19),v.decodeVideoTextureEmissive&&r.enable(20),v.alphaToCoverage&&r.enable(21),v.numLightProbeGrids>0&&r.enable(22),v.hasPositionAttribute&&r.enable(23),p.push(r.mask)}function E(p){let v=h[p.type],U;if(v){let T=FA[v];U=Jc.clone(T.uniforms)}else U=p.uniforms;return U}function Q(p,v){let U=l.get(v);return U!==void 0?++U.usedTimes:(U=new jg(i,v,p,n),a.push(U),l.set(v,U)),U}function I(p){if(--p.usedTimes===0){let v=a.indexOf(p);a[v]=a[a.length-1],a.pop(),l.delete(p.cacheKey),p.destroy()}}function x(p){o.remove(p)}function y(){o.dispose()}return{getParameters:m,getProgramCacheKey:B,getUniforms:E,acquireProgram:Q,releaseProgram:I,releaseShaderCache:x,programs:a,dispose:y}}function Xg(){let i=new WeakMap;function t(r){return i.has(r)}function e(r){let o=i.get(r);return o===void 0&&(o={},i.set(r,o)),o}function A(r){i.delete(r)}function n(r,o,c){i.get(r)[o]=c}function s(){i=new WeakMap}return{has:t,get:e,remove:A,update:n,dispose:s}}function Kg(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function fl(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function ul(){let i=[],t=0,e=[],A=[],n=[];function s(){t=0,e.length=0,A.length=0,n.length=0}function r(h){let u=0;return h.isInstancedMesh&&(u+=2),h.isSkinnedMesh&&(u+=1),u}function o(h,u,m,B,g,d){let E=i[t];return E===void 0?(E={id:h.id,object:h,geometry:u,material:m,materialVariant:r(h),groupOrder:B,renderOrder:h.renderOrder,z:g,group:d},i[t]=E):(E.id=h.id,E.object=h,E.geometry=u,E.material=m,E.materialVariant=r(h),E.groupOrder=B,E.renderOrder=h.renderOrder,E.z=g,E.group=d),t++,E}function c(h,u,m,B,g,d,E){E.reversedDepth===!0&&(g=-g);let Q=o(h,u,m,B,g,d);m.transmission>0?A.push(Q):m.transparent===!0?n.push(Q):e.push(Q)}function a(h,u,m,B,g,d){let E=o(h,u,m,B,g,d);m.transmission>0?A.unshift(E):m.transparent===!0?n.unshift(E):e.unshift(E)}function l(h,u){e.length>1&&e.sort(h||Kg),A.length>1&&A.sort(u||fl),n.length>1&&n.sort(u||fl)}function f(){for(let h=t,u=i.length;h<u;h++){let m=i[h];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:e,transmissive:A,transparent:n,init:s,push:c,unshift:a,finish:f,sort:l}}function Zg(){let i=new WeakMap;function t(A,n){let s=i.get(A),r;return s===void 0?(r=new ul,i.set(A,[r])):n>=s.length?(r=new ul,s.push(r)):r=s[n],r}function e(){i=new WeakMap}return{get:t,dispose:e}}function qg(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new H,color:new zt};break;case"SpotLight":e={position:new H,direction:new H,color:new zt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new H,color:new zt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new H,skyColor:new zt,groundColor:new zt};break;case"RectAreaLight":e={color:new zt,position:new H,halfWidth:new H,halfHeight:new H};break}return i[t.id]=e,e}}}function $g(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new jt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new jt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new jt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var tp=0;function ep(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function Ap(i){let t=new qg,e=$g(),A={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let a=0;a<9;a++)A.probe.push(new H);let n=new H,s=new re,r=new re;function o(a){let l=0,f=0,h=0;for(let L=0;L<9;L++)A.probe[L].set(0,0,0);let u=0,m=0,B=0,g=0,d=0,E=0,Q=0,I=0,x=0,y=0,p=0,v=0,U=0,T=0;a.sort(ep);for(let L=0,O=a.length;L<O;L++){let S=a[L],j=S.color,J=S.intensity,G=S.distance,nt=null;if(S.shadow&&S.shadow.map&&(S.shadow.map.texture.format===fi?nt=S.shadow.map.texture:nt=S.shadow.map.depthTexture||S.shadow.map.texture),S.isAmbientLight)l+=j.r*J,f+=j.g*J,h+=j.b*J;else if(S.isLightProbe){for(let V=0;V<9;V++)A.probe[V].addScaledVector(S.sh.coefficients[V],J);T++}else if(S.isSunLight){let V=t.get(S);if(V.color.copy(S.color).multiplyScalar(S.intensity),S.castShadow){let tt=S.shadow,et=e.get(S);et.shadowIntensity=tt.intensity,et.shadowBias=tt.bias,et.shadowNormalBias=tt.normalBias,et.shadowRadius=tt.radius,et.shadowMapSize.copy(tt.mapSize).multiply(tt.getFrameExtents()),A.sunShadow[m]=et,A.sunShadowMap[m]=nt;let Ct=tt.getViewportCount();for(let Ft=0;Ft<Ct;Ft++)A.sunShadowMatrix[B+Ft]=tt.getMatrix(Ft),A.sunShadowCascade[B+Ft]=tt._cascadeData[Ft];B+=Ct,m++}A.sun[u]=V,u++}else if(S.isDirectionalLight){let V=t.get(S);if(V.color.copy(S.color).multiplyScalar(S.intensity),S.castShadow){let tt=S.shadow,et=e.get(S);et.shadowIntensity=tt.intensity,et.shadowBias=tt.bias,et.shadowNormalBias=tt.normalBias,et.shadowRadius=tt.radius,et.shadowMapSize=tt.mapSize,A.directionalShadow[g]=et,A.directionalShadowMap[g]=nt,A.directionalShadowMatrix[g]=S.shadow.matrix,x++}A.directional[g]=V,g++}else if(S.isSpotLight){let V=t.get(S);V.position.setFromMatrixPosition(S.matrixWorld),V.color.copy(j).multiplyScalar(J),V.distance=G,V.coneCos=Math.cos(S.angle),V.penumbraCos=Math.cos(S.angle*(1-S.penumbra)),V.decay=S.decay,A.spot[E]=V;let tt=S.shadow;if(S.map&&(A.spotLightMap[v]=S.map,v++,tt.updateMatrices(S),S.castShadow&&U++),A.spotLightMatrix[E]=tt.matrix,S.castShadow){let et=e.get(S);et.shadowIntensity=tt.intensity,et.shadowBias=tt.bias,et.shadowNormalBias=tt.normalBias,et.shadowRadius=tt.radius,et.shadowMapSize=tt.mapSize,A.spotShadow[E]=et,A.spotShadowMap[E]=nt,p++}E++}else if(S.isRectAreaLight){let V=t.get(S);V.color.copy(j).multiplyScalar(J),V.halfWidth.set(S.width*.5,0,0),V.halfHeight.set(0,S.height*.5,0),A.rectArea[Q]=V,Q++}else if(S.isPointLight){let V=t.get(S);if(V.color.copy(S.color).multiplyScalar(S.intensity),V.distance=S.distance,V.decay=S.decay,S.castShadow){let tt=S.shadow,et=e.get(S);et.shadowIntensity=tt.intensity,et.shadowBias=tt.bias,et.shadowNormalBias=tt.normalBias,et.shadowRadius=tt.radius,et.shadowMapSize=tt.mapSize,et.shadowCameraNear=tt.camera.near,et.shadowCameraFar=tt.camera.far,A.pointShadow[d]=et,A.pointShadowMap[d]=nt,A.pointShadowMatrix[d]=S.shadow.matrix,y++}A.point[d]=V,d++}else if(S.isHemisphereLight){let V=t.get(S);V.skyColor.copy(S.color).multiplyScalar(J),V.groundColor.copy(S.groundColor).multiplyScalar(J),A.hemi[I]=V,I++}}Q>0&&(i.has("OES_texture_float_linear")===!0?(A.rectAreaLTC1=wt.LTC_FLOAT_1,A.rectAreaLTC2=wt.LTC_FLOAT_2):(A.rectAreaLTC1=wt.LTC_HALF_1,A.rectAreaLTC2=wt.LTC_HALF_2)),A.ambient[0]=l,A.ambient[1]=f,A.ambient[2]=h;let b=A.hash;(b.sunLength!==u||b.directionalLength!==g||b.pointLength!==d||b.spotLength!==E||b.rectAreaLength!==Q||b.hemiLength!==I||b.numSunShadows!==m||b.numDirectionalShadows!==x||b.numPointShadows!==y||b.numSpotShadows!==p||b.numSpotMaps!==v||b.numLightProbes!==T)&&(A.sun.length=u,A.directional.length=g,A.spot.length=E,A.rectArea.length=Q,A.point.length=d,A.hemi.length=I,A.sunShadow.length=m,A.sunShadowMap.length=m,A.sunShadowMatrix.length=B,A.sunShadowCascade.length=B,A.directionalShadow.length=x,A.directionalShadowMap.length=x,A.directionalShadowMatrix.length=x,A.pointShadow.length=y,A.pointShadowMap.length=y,A.pointShadowMatrix.length=y,A.spotShadow.length=p,A.spotShadowMap.length=p,A.spotLightMatrix.length=p+v-U,A.spotLightMap.length=v,A.numSpotLightShadowsWithMaps=U,A.numLightProbes=T,b.sunLength=u,b.directionalLength=g,b.pointLength=d,b.spotLength=E,b.rectAreaLength=Q,b.hemiLength=I,b.numSunShadows=m,b.numDirectionalShadows=x,b.numPointShadows=y,b.numSpotShadows=p,b.numSpotMaps=v,b.numLightProbes=T,A.version=tp++)}function c(a,l){let f=0,h=0,u=0,m=0,B=0,g=0,d=l.matrixWorldInverse;for(let E=0,Q=a.length;E<Q;E++){let I=a[E];if(I.isSunLight){let x=A.sun[f];x.direction.setFromMatrixPosition(I.matrixWorld),x.direction.transformDirection(d),f++}else if(I.isDirectionalLight){let x=A.directional[h];x.direction.setFromMatrixPosition(I.matrixWorld),n.setFromMatrixPosition(I.target.matrixWorld),x.direction.sub(n),x.direction.transformDirection(d),h++}else if(I.isSpotLight){let x=A.spot[m];x.position.setFromMatrixPosition(I.matrixWorld),x.position.applyMatrix4(d),x.direction.setFromMatrixPosition(I.matrixWorld),n.setFromMatrixPosition(I.target.matrixWorld),x.direction.sub(n),x.direction.transformDirection(d),m++}else if(I.isRectAreaLight){let x=A.rectArea[B];x.position.setFromMatrixPosition(I.matrixWorld),x.position.applyMatrix4(d),r.identity(),s.copy(I.matrixWorld),s.premultiply(d),r.extractRotation(s),x.halfWidth.set(I.width*.5,0,0),x.halfHeight.set(0,I.height*.5,0),x.halfWidth.applyMatrix4(r),x.halfHeight.applyMatrix4(r),B++}else if(I.isPointLight){let x=A.point[u];x.position.setFromMatrixPosition(I.matrixWorld),x.position.applyMatrix4(d),u++}else if(I.isHemisphereLight){let x=A.hemi[g];x.direction.setFromMatrixPosition(I.matrixWorld),x.direction.transformDirection(d),g++}}}return{setup:o,setupView:c,state:A}}function dl(i){let t=new Ap(i),e=[],A=[],n=[];function s(f){l.camera=f,e.length=0,A.length=0,n.length=0}function r(f){f.isLightProbeGrid?n.push(f):e.push(f)}function o(f){A.push(f)}function c(){t.setup(e),n.sort((f,h)=>f.priority-h.priority||f.id-h.id)}function a(f){t.setupView(e,f)}let l={lightsArray:e,shadowsArray:A,lightProbeGridArray:n,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:s,state:l,setupLights:c,setupLightsView:a,pushLight:r,pushShadow:o}}function ip(i){let t=new WeakMap;function e(n,s=0){let r=t.get(n),o;return r===void 0?(o=new dl(i),t.set(n,[o])):s>=r.length?(o=new dl(i),r.push(o)):o=r[s],o}function A(){t=new WeakMap}return{get:e,dispose:A}}var np=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,sp=`uniform sampler2D shadow_pass;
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
}`,rp=[new H(1,0,0),new H(-1,0,0),new H(0,1,0),new H(0,-1,0),new H(0,0,1),new H(0,0,-1)],op=[new H(0,-1,0),new H(0,-1,0),new H(0,0,1),new H(0,0,-1),new H(0,-1,0),new H(0,-1,0)],gl=new re,ns=new H,Ma=new H;function ap(i,t,e){let A=new ri,n=new jt,s=new jt,r=new we,o=new Ar,c=new ir,a={},l=e.maxTextureSize,f={[hi]:Ue,[Ue]:hi,[SA]:SA},h=new QA({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new jt},radius:{value:4}},vertexShader:np,fragmentShader:sp}),u=h.clone();u.defines.HORIZONTAL_PASS=1;let m=new ni;m.setAttribute("position",new AA(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let B=new de(m,h),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ci;let d=this.type;this.render=function(y,p,v){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||y.length===0)return;this.type===cc&&(Rt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Ci);let U=i.getRenderTarget(),T=i.getActiveCubeFace(),b=i.getActiveMipmapLevel(),L=i.state;L.setBlending(Ii),L.buffers.depth.getReversed()===!0?L.buffers.color.setClear(0,0,0,0):L.buffers.color.setClear(1,1,1,1),L.buffers.depth.setTest(!0),L.setScissorTest(!1);let O=d!==this.type;O&&p.traverse(function(S){S.material&&(Array.isArray(S.material)?S.material.forEach(j=>j.needsUpdate=!0):S.material.needsUpdate=!0)});for(let S=0,j=y.length;S<j;S++){let J=y[S],G=J.shadow;if(G===void 0){Rt("WebGLShadowMap:",J,"has no shadow.");continue}if(G.autoUpdate===!1&&G.needsUpdate===!1)continue;n.copy(G.mapSize);let nt=G.getFrameExtents();n.multiply(nt),s.copy(G.mapSize),(n.x>l||n.y>l)&&(n.x>l&&(s.x=Math.floor(l/nt.x),n.x=s.x*nt.x,G.mapSize.x=s.x),n.y>l&&(s.y=Math.floor(l/nt.y),n.y=s.y*nt.y,G.mapSize.y=s.y));let V=i.state.buffers.depth.getReversed();if(G.camera._reversedDepth=V,G.map===null||O===!0){if(G.map!==null&&(G.map.depthTexture!==null&&(G.map.depthTexture.dispose(),G.map.depthTexture=null),G.map.dispose()),this.type===on){if(J.isPointLight){Rt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}G.map=new nA(n.x,n.y,{format:fi,type:mA,minFilter:Ve,magFilter:Ve,generateMipmaps:!1}),G.map.texture.name=J.name+".shadowMap",G.map.depthTexture=new jA(n.x,n.y,lA),G.map.depthTexture.name=J.name+".shadowMapDepth",G.map.depthTexture.format=OA,G.map.depthTexture.compareFunction=null,G.map.depthTexture.minFilter=Fe,G.map.depthTexture.magFilter=Fe}else J.isPointLight?(G.map=new rs(n.x),G.map.depthTexture=new Nn(n.x,pA)):(G.map=new nA(n.x,n.y),G.map.depthTexture=new jA(n.x,n.y,pA)),G.map.depthTexture.name=J.name+".shadowMap",G.map.depthTexture.format=OA,this.type===Ci?(G.map.depthTexture.compareFunction=V?aa:oa,G.map.depthTexture.minFilter=Ve,G.map.depthTexture.magFilter=Ve):(G.map.depthTexture.compareFunction=null,G.map.depthTexture.minFilter=Fe,G.map.depthTexture.magFilter=Fe);G.camera.updateProjectionMatrix()}G.map.isWebGLCubeRenderTarget!==!0&&(G.map.width!==n.x||G.map.height!==n.y)&&G.map.setSize(n.x,n.y);let tt=G.map.isWebGLCubeRenderTarget?6:G.getViewportCount();J.isPointLight!==!0&&G.updateMatrices(J,v);let et=(G.camera.layers.mask&4294967294)!==0?G.camera.layers:v.layers;for(let Ct=0;Ct<tt;Ct++){let Ft=G.getCamera(Ct);if(J.isPointLight){let X=G.camera,pt=G.matrix,Et=J.distance||X.far;Et!==X.far&&(X.far=Et,X.updateProjectionMatrix()),ns.setFromMatrixPosition(J.matrixWorld),X.position.copy(ns),Ma.copy(X.position),Ma.add(rp[Ct]),X.up.copy(op[Ct]),X.lookAt(Ma),X.updateMatrixWorld(),pt.makeTranslation(-ns.x,-ns.y,-ns.z),gl.multiplyMatrices(X.projectionMatrix,X.matrixWorldInverse),G._frustum.setFromProjectionMatrix(gl,X.coordinateSystem,X.reversedDepth)}if(G.map.isWebGLCubeRenderTarget)i.setRenderTarget(G.map,Ct),i.clear();else{Ct===0&&(i.setRenderTarget(G.map),i.clear());let X=G.getViewport(Ct);r.set(s.x*X.x,s.y*X.y,s.x*X.z,s.y*X.w),L.viewport(r)}A=G.getFrustum(Ct),I(p,v,Ft,J,et,this.type)}G.isPointLightShadow!==!0&&this.type===on&&E(G,v),G.needsUpdate=!1}d=this.type,g.needsUpdate=!1,i.setRenderTarget(U,T,b)};function E(y,p){let v=t.update(B);h.defines.VSM_SAMPLES!==y.blurSamples&&(h.defines.VSM_SAMPLES=y.blurSamples,u.defines.VSM_SAMPLES=y.blurSamples,h.needsUpdate=!0,u.needsUpdate=!0),y.mapPass===null?y.mapPass=new nA(n.x,n.y,{format:fi,type:mA}):(y.mapPass.width!==y.map.width||y.mapPass.height!==y.map.height)&&y.mapPass.setSize(y.map.width,y.map.height),h.uniforms.shadow_pass.value=y.map.depthTexture,h.uniforms.resolution.value.set(y.map.width,y.map.height),h.uniforms.radius.value=y.radius,i.setRenderTarget(y.mapPass),i.clear(),i.renderBufferDirect(p,null,v,h,B,null),u.uniforms.shadow_pass.value=y.mapPass.texture,u.uniforms.resolution.value.set(y.map.width,y.map.height),u.uniforms.radius.value=y.radius,i.setRenderTarget(y.map),i.clear(),i.renderBufferDirect(p,null,v,u,B,null)}function Q(y,p,v,U){let T=null,b=v.isPointLight===!0?y.customDistanceMaterial:y.customDepthMaterial;if(b!==void 0)T=b;else if(T=v.isPointLight===!0?c:o,i.localClippingEnabled&&p.clipShadows===!0&&Array.isArray(p.clippingPlanes)&&p.clippingPlanes.length!==0||p.displacementMap&&p.displacementScale!==0||p.alphaMap&&p.alphaTest>0||p.map&&p.alphaTest>0||p.alphaToCoverage===!0){let L=T.uuid,O=p.uuid,S=a[L];S===void 0&&(S={},a[L]=S);let j=S[O];j===void 0&&(j=T.clone(),S[O]=j,p.addEventListener("dispose",x)),T=j}if(T.visible=p.visible,T.wireframe=p.wireframe,U===on?T.side=p.shadowSide!==null?p.shadowSide:p.side:T.side=p.shadowSide!==null?p.shadowSide:f[p.side],T.alphaMap=p.alphaMap,T.alphaTest=p.alphaToCoverage===!0?.5:p.alphaTest,T.map=p.map,T.clipShadows=p.clipShadows,T.clippingPlanes=p.clippingPlanes,T.clipIntersection=p.clipIntersection,T.displacementMap=p.displacementMap,T.displacementScale=p.displacementScale,T.displacementBias=p.displacementBias,T.wireframeLinewidth=p.wireframeLinewidth,T.linewidth=p.linewidth,v.isPointLight===!0&&T.isMeshDistanceMaterial===!0){let L=i.properties.get(T);L.light=v}return T}function I(y,p,v,U,T,b){if(y.visible===!1)return;if(y.layers.test(T)&&(y.isMesh||y.isLine||y.isPoints)&&(y.castShadow||y.receiveShadow&&b===on)&&(!y.frustumCulled||y.intersectsFrustum(A))){y.modelViewMatrix.multiplyMatrices(v.matrixWorldInverse,y.matrixWorld);let S=t.update(y),j=y.material;if(Array.isArray(j)){let J=S.groups;for(let G=0,nt=J.length;G<nt;G++){let V=J[G],tt=j[V.materialIndex];if(tt&&tt.visible){let et=Q(y,tt,U,b);y.onBeforeShadow(i,y,p,v,S,et,V),i.renderBufferDirect(v,null,S,et,y,V),y.onAfterShadow(i,y,p,v,S,et,V)}}}else if(j.visible){let J=Q(y,j,U,b);y.onBeforeShadow(i,y,p,v,S,J,null),i.renderBufferDirect(v,null,S,J,y,null),y.onAfterShadow(i,y,p,v,S,J,null)}}let O=y.children;for(let S=0,j=O.length;S<j;S++)I(O[S],p,v,U,T,b)}function x(y){y.target.removeEventListener("dispose",x);for(let v in a){let U=a[v],T=y.target.uuid;T in U&&(U[T].dispose(),delete U[T])}}}function cp(i,t){function e(){let P=!1,q=new we,k=null,ct=new we(0,0,0,0);return{setMask:function(rt){k!==rt&&!P&&(i.colorMask(rt,rt,rt,rt),k=rt)},setLocked:function(rt){P=rt},setClear:function(rt,at,Dt,Yt,it){it===!0&&(rt*=Yt,at*=Yt,Dt*=Yt),q.set(rt,at,Dt,Yt),ct.equals(q)===!1&&(i.clearColor(rt,at,Dt,Yt),ct.copy(q))},reset:function(){P=!1,k=null,ct.set(-1,0,0,0)}}}function A(){let P=!1,q=!1,k=null,ct=null,rt=null;return{setReversed:function(at){if(q!==at){let Dt=t.get("EXT_clip_control");at?Dt.clipControlEXT(Dt.LOWER_LEFT_EXT,Dt.ZERO_TO_ONE_EXT):Dt.clipControlEXT(Dt.LOWER_LEFT_EXT,Dt.NEGATIVE_ONE_TO_ONE_EXT),q=at;let Yt=rt;rt=null,this.setClear(Yt)}},getReversed:function(){return q},setTest:function(at){at?Mt(i.DEPTH_TEST):Lt(i.DEPTH_TEST)},setMask:function(at){k!==at&&!P&&(i.depthMask(at),k=at)},setFunc:function(at){if(q&&(at=Oc[at]),ct!==at){switch(at){case Hs:i.depthFunc(i.NEVER);break;case zs:i.depthFunc(i.ALWAYS);break;case Gs:i.depthFunc(i.LESS);break;case qi:i.depthFunc(i.LEQUAL);break;case Os:i.depthFunc(i.EQUAL);break;case ks:i.depthFunc(i.GEQUAL);break;case js:i.depthFunc(i.GREATER);break;case Js:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}ct=at}},setLocked:function(at){P=at},setClear:function(at){rt!==at&&(rt=at,q&&(at=1-at),i.clearDepth(at))},reset:function(){P=!1,k=null,ct=null,rt=null,q=!1}}}function n(){let P=!1,q=null,k=null,ct=null,rt=null,at=null,Dt=null,Yt=null,it=null;return{setTest:function(Pt){P||(Pt?Mt(i.STENCIL_TEST):Lt(i.STENCIL_TEST))},setMask:function(Pt){q!==Pt&&!P&&(i.stencilMask(Pt),q=Pt)},setFunc:function(Pt,Ot,mt){(k!==Pt||ct!==Ot||rt!==mt)&&(i.stencilFunc(Pt,Ot,mt),k=Pt,ct=Ot,rt=mt)},setOp:function(Pt,Ot,mt){(at!==Pt||Dt!==Ot||Yt!==mt)&&(i.stencilOp(Pt,Ot,mt),at=Pt,Dt=Ot,Yt=mt)},setLocked:function(Pt){P=Pt},setClear:function(Pt){it!==Pt&&(i.clearStencil(Pt),it=Pt)},reset:function(){P=!1,q=null,k=null,ct=null,rt=null,at=null,Dt=null,Yt=null,it=null}}}let s=new e,r=new A,o=new n,c={},a=new WeakMap,l={},f={},h={},u=new WeakMap,m=[],B=null,g=!1,d=null,E=null,Q=null,I=null,x=null,y=null,p=null,v=new zt(0,0,0),U=0,T=!1,b=null,L=null,O=null,S=null,j=null,J=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),G=!1,nt=0,V=i.getParameter(i.VERSION);V.indexOf("WebGL")!==-1?(nt=parseFloat(/^WebGL (\d)/.exec(V)[1]),G=nt>=1):V.indexOf("OpenGL ES")!==-1&&(nt=parseFloat(/^OpenGL ES (\d)/.exec(V)[1]),G=nt>=2);let tt=null,et={},Ct=i.getParameter(i.SCISSOR_BOX),Ft=i.getParameter(i.VIEWPORT),X=new we().fromArray(Ct),pt=new we().fromArray(Ft);function Et(P,q,k,ct){let rt=new Uint8Array(4),at=i.createTexture();i.bindTexture(P,at),i.texParameteri(P,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(P,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Dt=0;Dt<k;Dt++)P===i.TEXTURE_3D||P===i.TEXTURE_2D_ARRAY?i.texImage3D(q,0,i.RGBA,1,1,ct,0,i.RGBA,i.UNSIGNED_BYTE,rt):i.texImage2D(q+Dt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,rt);return at}let St={};St[i.TEXTURE_2D]=Et(i.TEXTURE_2D,i.TEXTURE_2D,1),St[i.TEXTURE_CUBE_MAP]=Et(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),St[i.TEXTURE_2D_ARRAY]=Et(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),St[i.TEXTURE_3D]=Et(i.TEXTURE_3D,i.TEXTURE_3D,1,1),s.setClear(0,0,0,1),r.setClear(1),o.setClear(0),Mt(i.DEPTH_TEST),r.setFunc(qi),pe(!1),oe(Go),Mt(i.CULL_FACE),le(Ii);function Mt(P){l[P]!==!0&&(i.enable(P),l[P]=!0)}function Lt(P){l[P]!==!1&&(i.disable(P),l[P]=!1)}function Be(P,q){return h[P]!==q?(i.bindFramebuffer(P,q),h[P]=q,P===i.DRAW_FRAMEBUFFER&&(h[i.FRAMEBUFFER]=q),P===i.FRAMEBUFFER&&(h[i.DRAW_FRAMEBUFFER]=q),!0):!1}function bt(P,q){let k=m,ct=!1;if(P){k=u.get(q),k===void 0&&(k=[],u.set(q,k));let rt=P.textures;if(k.length!==rt.length||k[0]!==i.COLOR_ATTACHMENT0){for(let at=0,Dt=rt.length;at<Dt;at++)k[at]=i.COLOR_ATTACHMENT0+at;k.length=rt.length,ct=!0}}else k[0]!==i.BACK&&(k[0]=i.BACK,ct=!0);ct&&i.drawBuffers(k)}function te(P){return B!==P?(i.useProgram(P),B=P,!0):!1}let Jt={[yi]:i.FUNC_ADD,[hc]:i.FUNC_SUBTRACT,[fc]:i.FUNC_REVERSE_SUBTRACT};Jt[uc]=i.MIN,Jt[dc]=i.MAX;let Gt={[gc]:i.ZERO,[pc]:i.ONE,[mc]:i.SRC_COLOR,[Jo]:i.SRC_ALPHA,[Cc]:i.SRC_ALPHA_SATURATE,[Ec]:i.DST_COLOR,[wc]:i.DST_ALPHA,[Mc]:i.ONE_MINUS_SRC_COLOR,[Vo]:i.ONE_MINUS_SRC_ALPHA,[vc]:i.ONE_MINUS_DST_COLOR,[Bc]:i.ONE_MINUS_DST_ALPHA,[Ic]:i.CONSTANT_COLOR,[yc]:i.ONE_MINUS_CONSTANT_COLOR,[xc]:i.CONSTANT_ALPHA,[Dc]:i.ONE_MINUS_CONSTANT_ALPHA};function le(P,q,k,ct,rt,at,Dt,Yt,it,Pt){if(P===Ii){g===!0&&(Lt(i.BLEND),g=!1);return}if(g===!1&&(Mt(i.BLEND),g=!0),P!==lc){if(P!==d||Pt!==T){if((E!==yi||x!==yi)&&(i.blendEquation(i.FUNC_ADD),E=yi,x=yi),Pt)switch(P){case an:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Oo:i.blendFunc(i.ONE,i.ONE);break;case ko:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case jo:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Ut("WebGLState: Invalid blending: ",P);break}else switch(P){case an:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Oo:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case ko:Ut("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case jo:Ut("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Ut("WebGLState: Invalid blending: ",P);break}Q=null,I=null,y=null,p=null,v.set(0,0,0),U=0,d=P,T=Pt}return}rt=rt||q,at=at||k,Dt=Dt||ct,(q!==E||rt!==x)&&(i.blendEquationSeparate(Jt[q],Jt[rt]),E=q,x=rt),(k!==Q||ct!==I||at!==y||Dt!==p)&&(i.blendFuncSeparate(Gt[k],Gt[ct],Gt[at],Gt[Dt]),Q=k,I=ct,y=at,p=Dt),(Yt.equals(v)===!1||it!==U)&&(i.blendColor(Yt.r,Yt.g,Yt.b,it),v.copy(Yt),U=it),d=P,T=!1}function Zt(P,q){P.side===SA?Lt(i.CULL_FACE):Mt(i.CULL_FACE);let k=P.side===Ue;q&&(k=!k),pe(k),P.blending===an&&P.transparent===!1?le(Ii):le(P.blending,P.blendEquation,P.blendSrc,P.blendDst,P.blendEquationAlpha,P.blendSrcAlpha,P.blendDstAlpha,P.blendColor,P.blendAlpha,P.premultipliedAlpha),r.setFunc(P.depthFunc),r.setTest(P.depthTest),r.setMask(P.depthWrite),s.setMask(P.colorWrite);let ct=P.stencilWrite;o.setTest(ct),ct&&(o.setMask(P.stencilWriteMask),o.setFunc(P.stencilFunc,P.stencilRef,P.stencilFuncMask),o.setOp(P.stencilFail,P.stencilZFail,P.stencilZPass)),he(P.polygonOffset,P.polygonOffsetFactor,P.polygonOffsetUnits),P.alphaToCoverage===!0?Mt(i.SAMPLE_ALPHA_TO_COVERAGE):Lt(i.SAMPLE_ALPHA_TO_COVERAGE)}function pe(P){b!==P&&(P?i.frontFace(i.CW):i.frontFace(i.CCW),b=P)}function oe(P){P!==oc?(Mt(i.CULL_FACE),P!==L&&(P===Go?i.cullFace(i.BACK):P===ac?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Lt(i.CULL_FACE),L=P}function De(P){P!==O&&(G&&i.lineWidth(P),O=P)}function he(P,q,k){P?(Mt(i.POLYGON_OFFSET_FILL),(S!==q||j!==k)&&(S=q,j=k,r.getReversed()&&(q=-q,k=-k),i.polygonOffset(q,k))):Lt(i.POLYGON_OFFSET_FILL)}function Ke(P){P?Mt(i.SCISSOR_TEST):Lt(i.SCISSOR_TEST)}function Qe(P){P===void 0&&(P=i.TEXTURE0+J-1),tt!==P&&(i.activeTexture(P),tt=P)}function ke(P,q,k){k===void 0&&(tt===null?k=i.TEXTURE0+J-1:k=tt);let ct=et[k];ct===void 0&&(ct={type:void 0,texture:void 0},et[k]=ct),(ct.type!==P||ct.texture!==q)&&(tt!==k&&(i.activeTexture(k),tt=k),i.bindTexture(P,q||St[P]),ct.type=P,ct.texture=q)}function F(){let P=et[tt];P!==void 0&&P.type!==void 0&&(i.bindTexture(P.type,null),P.type=void 0,P.texture=void 0)}function Ze(){try{i.compressedTexImage2D(...arguments)}catch(P){Ut("WebGLState:",P)}}function ae(){try{i.compressedTexImage3D(...arguments)}catch(P){Ut("WebGLState:",P)}}function fe(){try{i.texSubImage2D(...arguments)}catch(P){Ut("WebGLState:",P)}}function ut(){try{i.texSubImage3D(...arguments)}catch(P){Ut("WebGLState:",P)}}function Ee(){try{i.compressedTexSubImage2D(...arguments)}catch(P){Ut("WebGLState:",P)}}function Tt(){try{i.compressedTexSubImage3D(...arguments)}catch(P){Ut("WebGLState:",P)}}function _t(){try{i.texStorage2D(...arguments)}catch(P){Ut("WebGLState:",P)}}function C(){try{i.texStorage3D(...arguments)}catch(P){Ut("WebGLState:",P)}}function M(){try{i.texImage2D(...arguments)}catch(P){Ut("WebGLState:",P)}}function R(){try{i.texImage3D(...arguments)}catch(P){Ut("WebGLState:",P)}}function At(P){return f[P]!==void 0?f[P]:i.getParameter(P)}function $(P,q){f[P]!==q&&(i.pixelStorei(P,q),f[P]=q)}function ot(P){X.equals(P)===!1&&(i.scissor(P.x,P.y,P.z,P.w),X.copy(P))}function st(P){pt.equals(P)===!1&&(i.viewport(P.x,P.y,P.z,P.w),pt.copy(P))}function K(P,q){let k=a.get(q);k===void 0&&(k=new WeakMap,a.set(q,k));let ct=k.get(P);ct===void 0&&(ct=i.getUniformBlockIndex(q,P.name),i.uniformBlockBinding(q,ct,ct),k.set(P,ct))}function Z(P,q,k){let rt=a.get(q).get(P);c[rt]!==k&&(i.bindBufferBase(i.UNIFORM_BUFFER,rt,k),c[rt]=k)}function lt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),r.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),l={},f={},tt=null,et={},h={},c={},u=new WeakMap,m=[],B=null,g=!1,d=null,E=null,Q=null,I=null,x=null,y=null,p=null,v=new zt(0,0,0),U=0,T=!1,b=null,L=null,O=null,S=null,j=null,X.set(0,0,i.canvas.width,i.canvas.height),pt.set(0,0,i.canvas.width,i.canvas.height),s.reset(),r.reset(),o.reset()}return{buffers:{color:s,depth:r,stencil:o},enable:Mt,disable:Lt,bindFramebuffer:Be,drawBuffers:bt,useProgram:te,setBlending:le,setMaterial:Zt,setFlipSided:pe,setCullFace:oe,setLineWidth:De,setPolygonOffset:he,setScissorTest:Ke,activeTexture:Qe,bindTexture:ke,unbindTexture:F,compressedTexImage2D:Ze,compressedTexImage3D:ae,texImage2D:M,texImage3D:R,pixelStorei:$,getParameter:At,updateUBOMapping:K,uniformBlockBinding:Z,texStorage2D:_t,texStorage3D:C,texSubImage2D:fe,texSubImage3D:ut,compressedTexSubImage2D:Ee,compressedTexSubImage3D:Tt,scissor:ot,viewport:st,reset:lt}}function lp(i,t,e,A,n,s,r){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),a=new jt,l=new WeakMap,f=new Set,h,u=new WeakMap,m=new Set,B=new FinalizationRegistry(C=>m.delete(C)),g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function d(C,M){return g?new OffscreenCanvas(C,M):Sn("canvas")}function E(C,M,R){let At=1,$=_t(C);if(($.width>R||$.height>R)&&(At=R/Math.max($.width,$.height)),At<1)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap||typeof VideoFrame<"u"&&C instanceof VideoFrame){let ot=Math.floor(At*$.width),st=Math.floor(At*$.height);h===void 0&&(h=d(ot,st));let K=M?d(ot,st):h;return K.width=ot,K.height=st,K.getContext("2d").drawImage(C,0,0,ot,st),Rt("WebGLRenderer: Texture has been resized from ("+$.width+"x"+$.height+") to ("+ot+"x"+st+")."),K}else return"data"in C&&Rt("WebGLRenderer: Image in DataTexture is too big ("+$.width+"x"+$.height+")."),C;return C}function Q(C){return C.generateMipmaps}function I(C){i.generateMipmap(C)}function x(C){return C.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:C.isWebGL3DRenderTarget?i.TEXTURE_3D:C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function y(C,M,R,At,$,ot=!1){if(C!==null){if(i[C]!==void 0)return i[C];Rt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let st;At&&(st=t.get("EXT_texture_norm16"),st||Rt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let K=M;if(M===i.RED&&(R===i.FLOAT&&(K=i.R32F),R===i.HALF_FLOAT&&(K=i.R16F),R===i.UNSIGNED_BYTE&&(K=i.R8),R===i.UNSIGNED_SHORT&&st&&(K=st.R16_EXT),R===i.SHORT&&st&&(K=st.R16_SNORM_EXT)),M===i.RED_INTEGER&&(R===i.UNSIGNED_BYTE&&(K=i.R8UI),R===i.UNSIGNED_SHORT&&(K=i.R16UI),R===i.UNSIGNED_INT&&(K=i.R32UI),R===i.BYTE&&(K=i.R8I),R===i.SHORT&&(K=i.R16I),R===i.INT&&(K=i.R32I)),M===i.RG&&(R===i.FLOAT&&(K=i.RG32F),R===i.HALF_FLOAT&&(K=i.RG16F),R===i.UNSIGNED_BYTE&&(K=i.RG8),R===i.UNSIGNED_SHORT&&st&&(K=st.RG16_EXT),R===i.SHORT&&st&&(K=st.RG16_SNORM_EXT)),M===i.RG_INTEGER&&(R===i.UNSIGNED_BYTE&&(K=i.RG8UI),R===i.UNSIGNED_SHORT&&(K=i.RG16UI),R===i.UNSIGNED_INT&&(K=i.RG32UI),R===i.BYTE&&(K=i.RG8I),R===i.SHORT&&(K=i.RG16I),R===i.INT&&(K=i.RG32I)),M===i.RGB_INTEGER&&(R===i.UNSIGNED_BYTE&&(K=i.RGB8UI),R===i.UNSIGNED_SHORT&&(K=i.RGB16UI),R===i.UNSIGNED_INT&&(K=i.RGB32UI),R===i.BYTE&&(K=i.RGB8I),R===i.SHORT&&(K=i.RGB16I),R===i.INT&&(K=i.RGB32I)),M===i.RGBA_INTEGER&&(R===i.UNSIGNED_BYTE&&(K=i.RGBA8UI),R===i.UNSIGNED_SHORT&&(K=i.RGBA16UI),R===i.UNSIGNED_INT&&(K=i.RGBA32UI),R===i.BYTE&&(K=i.RGBA8I),R===i.SHORT&&(K=i.RGBA16I),R===i.INT&&(K=i.RGBA32I)),M===i.RGB&&(R===i.UNSIGNED_SHORT&&st&&(K=st.RGB16_EXT),R===i.SHORT&&st&&(K=st.RGB16_SNORM_EXT),R===i.UNSIGNED_INT_5_9_9_9_REV&&(K=i.RGB9_E5),R===i.UNSIGNED_INT_10F_11F_11F_REV&&(K=i.R11F_G11F_B10F)),M===i.RGBA){let Z=ot?Pn:Xt.getTransfer($);R===i.FLOAT&&(K=i.RGBA32F),R===i.HALF_FLOAT&&(K=i.RGBA16F),R===i.UNSIGNED_BYTE&&(K=Z===se?i.SRGB8_ALPHA8:i.RGBA8),R===i.UNSIGNED_SHORT&&st&&(K=st.RGBA16_EXT),R===i.SHORT&&st&&(K=st.RGBA16_SNORM_EXT),R===i.UNSIGNED_SHORT_4_4_4_4&&(K=i.RGBA4),R===i.UNSIGNED_SHORT_5_5_5_1&&(K=i.RGB5_A1)}return(K===i.R16F||K===i.R32F||K===i.RG16F||K===i.RG32F||K===i.RGBA16F||K===i.RGBA32F)&&t.get("EXT_color_buffer_float"),K}function p(C,M){let R;return C?M===null||M===pA||M===Di?R=i.DEPTH24_STENCIL8:M===lA?R=i.DEPTH32F_STENCIL8:M===ln&&(R=i.DEPTH24_STENCIL8,Rt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):M===null||M===pA||M===Di?R=i.DEPTH_COMPONENT24:M===lA?R=i.DEPTH_COMPONENT32F:M===ln&&(R=i.DEPTH_COMPONENT16),R}function v(C,M){return Q(C)===!0||C.isFramebufferTexture&&C.minFilter!==Fe&&C.minFilter!==Ve?Math.log2(Math.max(M.width,M.height))+1:C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?M.mipmaps.length:1}function U(C){let M=new WeakRef(C);A.get(C).__ref=M,m.add(M),B.register(C,M,M)}function T(C){let M=A.get(C).__ref;M!==void 0&&(m.delete(M),B.unregister(M))}function b(C){O(C.target)}function L(C){S(C.target)}function O(C){C.removeEventListener("dispose",b),T(C),J(C),C.isVideoTexture&&l.delete(C),C.isHTMLTexture&&f.delete(C)}function S(C){C.removeEventListener("dispose",L),T(C),nt(C)}function j(){for(let C of m){let M=C.deref();M!==void 0&&(M.isRenderTarget===!0?S(M):O(M))}m.clear(),f.clear()}function J(C){let M=A.get(C);if(M.__webglInit===void 0)return;let R=C.source,At=u.get(R);if(At){let $=At[M.__cacheKey];$.usedTimes--,$.usedTimes===0&&G(C),Object.keys(At).length===0&&u.delete(R)}A.remove(C)}function G(C){let M=A.get(C);i.deleteTexture(M.__webglTexture);let R=C.source,At=u.get(R);delete At[M.__cacheKey],r.memory.textures--}function nt(C){let M=A.get(C);M.__depthDisposeCallback&&M.__depthDisposeCallback();let R=C.depthTexture;if(R&&R.renderTarget===C&&O(R),C.isWebGLCubeRenderTarget)for(let $=0;$<6;$++){if(Array.isArray(M.__webglFramebuffer[$]))for(let ot=0;ot<M.__webglFramebuffer[$].length;ot++)i.deleteFramebuffer(M.__webglFramebuffer[$][ot]);else i.deleteFramebuffer(M.__webglFramebuffer[$]);M.__webglDepthbuffer&&i.deleteRenderbuffer(M.__webglDepthbuffer[$])}else{if(Array.isArray(M.__webglFramebuffer))for(let $=0;$<M.__webglFramebuffer.length;$++)i.deleteFramebuffer(M.__webglFramebuffer[$]);else i.deleteFramebuffer(M.__webglFramebuffer);if(M.__webglDepthbuffer&&i.deleteRenderbuffer(M.__webglDepthbuffer),M.__webglMultisampledFramebuffer&&i.deleteFramebuffer(M.__webglMultisampledFramebuffer),M.__webglColorRenderbuffer)for(let $=0;$<M.__webglColorRenderbuffer.length;$++)M.__webglColorRenderbuffer[$]&&i.deleteRenderbuffer(M.__webglColorRenderbuffer[$]);M.__webglDepthRenderbuffer&&i.deleteRenderbuffer(M.__webglDepthRenderbuffer)}let At=C.textures;for(let $=0,ot=At.length;$<ot;$++){let st=A.get(At[$]);st.__webglTexture&&(i.deleteTexture(st.__webglTexture),r.memory.textures--),A.remove(At[$])}A.remove(C)}let V=0;function tt(){V=0}function et(){return V}function Ct(C){V=C}function Ft(){let C=V;return C>=n.maxTextures&&Rt("WebGLTextures: Trying to use "+(C+1)+" texture units while this GPU supports only "+n.maxTextures),V+=1,C}function X(C){let M=[];return M.push(C.wrapS),M.push(C.wrapT),M.push(C.wrapR||0),M.push(C.magFilter),M.push(C.minFilter),M.push(C.anisotropy),M.push(C.internalFormat),M.push(C.format),M.push(C.type),M.push(C.generateMipmaps),M.push(C.mipmapsAutoUpdate),M.push(C.premultiplyAlpha),M.push(C.flipY),M.push(C.unpackAlignment),M.push(C.colorSpace),M.join()}function pt(C,M){let R=A.get(C);if(C.isVideoTexture&&Ee(C),C.isRenderTargetTexture===!1&&C.isExternalTexture!==!0&&C.version>0&&R.__version!==C.version){let At=C.image;if(At===null)Rt("WebGLRenderer: Texture marked for update but no image data found.");else if(At.complete===!1)Rt("WebGLRenderer: Texture marked for update but image is incomplete");else{Zt(R,C,M);return}}else C.isExternalTexture&&(R.__webglTexture=C.sourceTexture?C.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,R.__webglTexture,i.TEXTURE0+M)}function Et(C,M){let R=A.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&R.__version!==C.version){Zt(R,C,M);return}else C.isExternalTexture&&(R.__webglTexture=C.sourceTexture?C.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,R.__webglTexture,i.TEXTURE0+M)}function St(C,M){let R=A.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&R.__version!==C.version){Zt(R,C,M);return}e.bindTexture(i.TEXTURE_3D,R.__webglTexture,i.TEXTURE0+M)}function Mt(C,M){let R=A.get(C);if(C.version>0&&R.__version!==C.version){pe(R,C,M);return}e.bindTexture(i.TEXTURE_CUBE_MAP,R.__webglTexture,i.TEXTURE0+M)}let Lt={[Bi]:i.REPEAT,[vA]:i.CLAMP_TO_EDGE,[Vs]:i.MIRRORED_REPEAT},Be={[Fe]:i.NEAREST,[Sc]:i.NEAREST_MIPMAP_NEAREST,[Xn]:i.NEAREST_MIPMAP_LINEAR,[Ve]:i.LINEAR,[Mr]:i.LINEAR_MIPMAP_NEAREST,[JA]:i.LINEAR_MIPMAP_LINEAR},bt={[bc]:i.NEVER,[ca]:i.ALWAYS,[Rc]:i.LESS,[oa]:i.LEQUAL,[Uc]:i.EQUAL,[aa]:i.GEQUAL,[Nc]:i.GREATER,[Lc]:i.NOTEQUAL};function te(C,M){if(M.type===lA&&t.has("OES_texture_float_linear")===!1&&(M.magFilter===Ve||M.magFilter===Mr||M.magFilter===Xn||M.magFilter===JA||M.minFilter===Ve||M.minFilter===Mr||M.minFilter===Xn||M.minFilter===JA)&&Rt("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(C,i.TEXTURE_WRAP_S,Lt[M.wrapS]),i.texParameteri(C,i.TEXTURE_WRAP_T,Lt[M.wrapT]),(C===i.TEXTURE_3D||C===i.TEXTURE_2D_ARRAY)&&i.texParameteri(C,i.TEXTURE_WRAP_R,Lt[M.wrapR]),i.texParameteri(C,i.TEXTURE_MAG_FILTER,Be[M.magFilter]),i.texParameteri(C,i.TEXTURE_MIN_FILTER,Be[M.minFilter]),M.compareFunction&&(i.texParameteri(C,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(C,i.TEXTURE_COMPARE_FUNC,bt[M.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(M.magFilter===Fe||M.minFilter!==Xn&&M.minFilter!==JA||M.type===lA&&t.has("OES_texture_float_linear")===!1)return;if(M.anisotropy>1||A.get(M).__currentAnisotropy){let R=t.get("EXT_texture_filter_anisotropic");i.texParameterf(C,R.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(M.anisotropy,n.getMaxAnisotropy())),A.get(M).__currentAnisotropy=M.anisotropy}}}function Jt(C,M){let R=!1;C.__webglInit===void 0&&(C.__webglInit=!0,M.addEventListener("dispose",b),U(M));let At=M.source,$=u.get(At);$===void 0&&($={},u.set(At,$));let ot=X(M);if(ot!==C.__cacheKey){$[ot]===void 0&&($[ot]={texture:i.createTexture(),usedTimes:0},r.memory.textures++,R=!0),$[ot].usedTimes++;let st=$[C.__cacheKey];st!==void 0&&($[C.__cacheKey].usedTimes--,st.usedTimes===0&&G(M)),C.__cacheKey=ot,C.__webglTexture=$[ot].texture}return R}function Gt(C,M,R){return Math.floor(Math.floor(C/R)/M)}function le(C,M,R,At){let ot=C.updateRanges;if(ot.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,M.width,M.height,R,At,M.data);else{ot.sort((P,q)=>P.start-q.start);let st=0;for(let P=1;P<ot.length;P++){let q=ot[st],k=ot[P],ct=q.start+q.count,rt=Gt(k.start,M.width,4),at=Gt(q.start,M.width,4);k.start<=ct+1&&rt===at&&Gt(k.start+k.count-1,M.width,4)===rt?q.count=Math.max(q.count,k.start+k.count-q.start):(++st,ot[st]=k)}ot.length=st+1;let K=e.getParameter(i.UNPACK_ROW_LENGTH),Z=e.getParameter(i.UNPACK_SKIP_PIXELS),lt=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,M.width);for(let P=0,q=ot.length;P<q;P++){let k=ot[P],ct=Math.floor(k.start/4),rt=Math.ceil(k.count/4),at=ct%M.width,Dt=Math.floor(ct/M.width),Yt=rt,it=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,at),e.pixelStorei(i.UNPACK_SKIP_ROWS,Dt),e.texSubImage2D(i.TEXTURE_2D,0,at,Dt,Yt,it,R,At,M.data)}C.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,K),e.pixelStorei(i.UNPACK_SKIP_PIXELS,Z),e.pixelStorei(i.UNPACK_SKIP_ROWS,lt)}}function Zt(C,M,R){let At=i.TEXTURE_2D;(M.isDataArrayTexture||M.isCompressedArrayTexture)&&(At=i.TEXTURE_2D_ARRAY),M.isData3DTexture&&(At=i.TEXTURE_3D);let $=Jt(C,M),ot=M.source;e.bindTexture(At,C.__webglTexture,i.TEXTURE0+R);let st=A.get(ot);if(ot.version!==st.__version||$===!0){if(e.activeTexture(i.TEXTURE0+R),(typeof ImageBitmap<"u"&&M.image instanceof ImageBitmap)===!1){let it=Xt.getPrimaries(Xt.workingColorSpace),Pt=M.colorSpace===WA?null:Xt.getPrimaries(M.colorSpace),Ot=M.colorSpace===WA||it===Pt?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,M.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ot)}e.pixelStorei(i.UNPACK_ALIGNMENT,M.unpackAlignment);let Z=E(M.image,!1,n.maxTextureSize);Z=Tt(M,Z);let lt=s.convert(M.format,M.colorSpace),P=s.convert(M.type),q=y(M.internalFormat,lt,P,M.normalized,M.colorSpace,M.isVideoTexture);te(At,M);let k,ct=M.mipmaps,rt=M.isVideoTexture!==!0,at=st.__version===void 0||$===!0,Dt=ot.dataReady,Yt=v(M,Z);if(M.isDepthTexture)q=p(M.format===VA,M.type),at&&(rt?e.texStorage2D(i.TEXTURE_2D,1,q,Z.width,Z.height):e.texImage2D(i.TEXTURE_2D,0,q,Z.width,Z.height,0,lt,P,null));else if(M.isDataTexture)if(ct.length>0){rt&&at&&e.texStorage2D(i.TEXTURE_2D,Yt,q,ct[0].width,ct[0].height);for(let it=0,Pt=ct.length;it<Pt;it++)k=ct[it],rt?Dt&&e.texSubImage2D(i.TEXTURE_2D,it,0,0,k.width,k.height,lt,P,k.data):e.texImage2D(i.TEXTURE_2D,it,q,k.width,k.height,0,lt,P,k.data);M.generateMipmaps=!1}else rt?(at&&e.texStorage2D(i.TEXTURE_2D,Yt,q,Z.width,Z.height),Dt&&le(M,Z,lt,P)):e.texImage2D(i.TEXTURE_2D,0,q,Z.width,Z.height,0,lt,P,Z.data);else if(M.isCompressedTexture)if(M.isCompressedArrayTexture){rt&&at&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Yt,q,ct[0].width,ct[0].height,Z.depth);for(let it=0,Pt=ct.length;it<Pt;it++)if(k=ct[it],M.format!==MA)if(lt!==null)if(rt){if(Dt)if(M.layerUpdates.size>0){let Ot=pa(k.width,k.height,M.format,M.type);for(let mt of M.layerUpdates){let ee=k.data.subarray(mt*Ot/k.data.BYTES_PER_ELEMENT,(mt+1)*Ot/k.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,it,0,0,mt,k.width,k.height,1,lt,ee)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,it,0,0,0,k.width,k.height,Z.depth,lt,k.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,it,q,k.width,k.height,Z.depth,0,k.data,0,0);else Rt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else rt?Dt&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,it,0,0,0,k.width,k.height,Z.depth,lt,P,k.data):e.texImage3D(i.TEXTURE_2D_ARRAY,it,q,k.width,k.height,Z.depth,0,lt,P,k.data);M.layerUpdates.size>0&&M.clearLayerUpdates()}else{rt&&at&&e.texStorage2D(i.TEXTURE_2D,Yt,q,ct[0].width,ct[0].height);for(let it=0,Pt=ct.length;it<Pt;it++)k=ct[it],M.format!==MA?lt!==null?rt?Dt&&e.compressedTexSubImage2D(i.TEXTURE_2D,it,0,0,k.width,k.height,lt,k.data):e.compressedTexImage2D(i.TEXTURE_2D,it,q,k.width,k.height,0,k.data):Rt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):rt?Dt&&e.texSubImage2D(i.TEXTURE_2D,it,0,0,k.width,k.height,lt,P,k.data):e.texImage2D(i.TEXTURE_2D,it,q,k.width,k.height,0,lt,P,k.data)}else if(M.isDataArrayTexture)if(rt){if(at&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Yt,q,Z.width,Z.height,Z.depth),Dt)if(M.layerUpdates.size>0){let it=pa(Z.width,Z.height,M.format,M.type);for(let Pt of M.layerUpdates){let Ot=Z.data.subarray(Pt*it/Z.data.BYTES_PER_ELEMENT,(Pt+1)*it/Z.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Pt,Z.width,Z.height,1,lt,P,Ot)}M.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,Z.width,Z.height,Z.depth,lt,P,Z.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,q,Z.width,Z.height,Z.depth,0,lt,P,Z.data);else if(M.isData3DTexture)rt?(at&&e.texStorage3D(i.TEXTURE_3D,Yt,q,Z.width,Z.height,Z.depth),Dt&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,Z.width,Z.height,Z.depth,lt,P,Z.data)):e.texImage3D(i.TEXTURE_3D,0,q,Z.width,Z.height,Z.depth,0,lt,P,Z.data);else if(M.isFramebufferTexture){if(at)if(rt)e.texStorage2D(i.TEXTURE_2D,Yt,q,Z.width,Z.height);else{let it=Z.width,Pt=Z.height;for(let Ot=0;Ot<Yt;Ot++)e.texImage2D(i.TEXTURE_2D,Ot,q,it,Pt,0,lt,P,null),it>>=1,Pt>>=1}}else if(M.isHTMLTexture){if("texElementImage2D"in i){let it=i.canvas;if(it.hasAttribute("layoutsubtree")||it.setAttribute("layoutsubtree","true"),Z.parentNode!==it){it.appendChild(Z),f.add(M),it.onpaint=Pt=>{let Ot=Pt.changedElements;for(let mt of f)Ot.includes(mt.image)&&(mt.needsUpdate=!0)},it.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,Z);else{let Ot=i.RGBA,mt=i.RGBA,ee=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,Ot,mt,ee,Z)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(ct.length>0){if(rt&&at){let it=_t(ct[0]);e.texStorage2D(i.TEXTURE_2D,Yt,q,it.width,it.height)}for(let it=0,Pt=ct.length;it<Pt;it++)k=ct[it],rt?Dt&&e.texSubImage2D(i.TEXTURE_2D,it,0,0,lt,P,k):e.texImage2D(i.TEXTURE_2D,it,q,lt,P,k);M.generateMipmaps=!1}else if(rt){if(at){let it=_t(Z);e.texStorage2D(i.TEXTURE_2D,Yt,q,it.width,it.height)}Dt&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,lt,P,Z)}else e.texImage2D(i.TEXTURE_2D,0,q,lt,P,Z);Q(M)&&M.mipmapsAutoUpdate===!0&&I(At),st.__version=ot.version,M.onUpdate&&M.onUpdate(M)}C.__version=M.version}function pe(C,M,R){if(M.image.length!==6)return;let At=Jt(C,M),$=M.source;e.bindTexture(i.TEXTURE_CUBE_MAP,C.__webglTexture,i.TEXTURE0+R);let ot=A.get($);if($.version!==ot.__version||At===!0){e.activeTexture(i.TEXTURE0+R);let st=Xt.getPrimaries(Xt.workingColorSpace),K=M.colorSpace===WA?null:Xt.getPrimaries(M.colorSpace),Z=M.colorSpace===WA||st===K?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,M.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,M.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Z);let lt=M.isCompressedTexture||M.image[0].isCompressedTexture,P=M.image[0]&&M.image[0].isDataTexture,q=[];for(let mt=0;mt<6;mt++)!lt&&!P?q[mt]=E(M.image[mt],!0,n.maxCubemapSize):q[mt]=P?M.image[mt].image:M.image[mt],q[mt]=Tt(M,q[mt]);let k=q[0],ct=s.convert(M.format,M.colorSpace),rt=s.convert(M.type),at=y(M.internalFormat,ct,rt,M.normalized,M.colorSpace),Dt=M.isVideoTexture!==!0,Yt=ot.__version===void 0||At===!0,it=$.dataReady,Pt=v(M,k);te(i.TEXTURE_CUBE_MAP,M);let Ot;if(M.isDepthTexture){if(at=p(M.format===VA,M.type),Yt)if(Dt)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,at,k.width,k.height);else for(let mt=0;mt<6;mt++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+mt,0,at,k.width,k.height,0,ct,rt,null)}else if(lt){Dt&&Yt&&e.texStorage2D(i.TEXTURE_CUBE_MAP,Pt,at,k.width,k.height);for(let mt=0;mt<6;mt++){Ot=q[mt].mipmaps;for(let ee=0;ee<Ot.length;ee++){let Ie=Ot[ee];M.format!==MA?ct!==null?Dt?it&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+mt,ee,0,0,Ie.width,Ie.height,ct,Ie.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+mt,ee,at,Ie.width,Ie.height,0,Ie.data):Rt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Dt?it&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+mt,ee,0,0,Ie.width,Ie.height,ct,rt,Ie.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+mt,ee,at,Ie.width,Ie.height,0,ct,rt,Ie.data)}}}else{if(Ot=M.mipmaps,Dt&&Yt){Ot.length>0&&Pt++;let mt=_t(q[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,Pt,at,mt.width,mt.height)}for(let mt=0;mt<6;mt++)if(P){Dt?it&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+mt,0,0,0,q[mt].width,q[mt].height,ct,rt,q[mt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+mt,0,at,q[mt].width,q[mt].height,0,ct,rt,q[mt].data);for(let ee=0;ee<Ot.length;ee++){let rA=Ot[ee].image[mt].image;Dt?it&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+mt,ee+1,0,0,rA.width,rA.height,ct,rt,rA.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+mt,ee+1,at,rA.width,rA.height,0,ct,rt,rA.data)}}else{Dt?it&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+mt,0,0,0,ct,rt,q[mt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+mt,0,at,ct,rt,q[mt]);for(let ee=0;ee<Ot.length;ee++){let Ie=Ot[ee];Dt?it&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+mt,ee+1,0,0,ct,rt,Ie.image[mt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+mt,ee+1,at,ct,rt,Ie.image[mt])}}}Q(M)&&M.mipmapsAutoUpdate===!0&&I(i.TEXTURE_CUBE_MAP),ot.__version=$.version,M.onUpdate&&M.onUpdate(M)}C.__version=M.version}function oe(C,M,R,At,$,ot){let st=s.convert(R.format,R.colorSpace),K=s.convert(R.type),Z=y(R.internalFormat,st,K,R.normalized,R.colorSpace),lt=A.get(M),P=A.get(R);if(P.__renderTarget=M,!lt.__hasExternalTextures){let q=Math.max(1,M.width>>ot),k=Math.max(1,M.height>>ot);$===i.TEXTURE_3D||$===i.TEXTURE_2D_ARRAY?e.texImage3D($,ot,Z,q,k,M.depth,0,st,K,null):e.texImage2D($,ot,Z,q,k,0,st,K,null)}e.bindFramebuffer(i.FRAMEBUFFER,C),ut(M)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,At,$,P.__webglTexture,0,fe(M)):($===i.TEXTURE_2D||$>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&$<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,At,$,P.__webglTexture,ot),e.bindFramebuffer(i.FRAMEBUFFER,null)}function De(C,M,R){if(i.bindRenderbuffer(i.RENDERBUFFER,C),M.depthBuffer){let At=M.depthTexture,$=At&&At.isDepthTexture?At.type:null,ot=p(M.stencilBuffer,$),st=M.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;ut(M)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,fe(M),ot,M.width,M.height):R?i.renderbufferStorageMultisample(i.RENDERBUFFER,fe(M),ot,M.width,M.height):i.renderbufferStorage(i.RENDERBUFFER,ot,M.width,M.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,st,i.RENDERBUFFER,C)}else{let At=M.textures;for(let $=0;$<At.length;$++){let ot=At[$],st=s.convert(ot.format,ot.colorSpace),K=s.convert(ot.type),Z=y(ot.internalFormat,st,K,ot.normalized,ot.colorSpace);ut(M)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,fe(M),Z,M.width,M.height):R?i.renderbufferStorageMultisample(i.RENDERBUFFER,fe(M),Z,M.width,M.height):i.renderbufferStorage(i.RENDERBUFFER,Z,M.width,M.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function he(C,M,R){let At=M.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,C),!(M.depthTexture&&M.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let $=A.get(M.depthTexture);$.__renderTarget=M;let ot=At?M.depthTexture.image[0]:M.depthTexture.image;(!$.__webglTexture||ot.width!==M.width||ot.height!==M.height)&&(ot.width=M.width,ot.height=M.height,M.depthTexture.needsUpdate=!0),At?Mt(M.depthTexture,0):pt(M.depthTexture,0);let st=$.__webglTexture,K=fe(M),Z=At?i.TEXTURE_CUBE_MAP_POSITIVE_X+R:i.TEXTURE_2D,lt=M.depthTexture.format===VA?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(M.depthTexture.format===OA)ut(M)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,lt,Z,st,0,K):i.framebufferTexture2D(i.FRAMEBUFFER,lt,Z,st,0);else if(M.depthTexture.format===VA)ut(M)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,lt,Z,st,0,K):i.framebufferTexture2D(i.FRAMEBUFFER,lt,Z,st,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Ke(C){let M=A.get(C),R=C.isWebGLCubeRenderTarget===!0;if(M.__boundDepthTexture!==C.depthTexture){let At=C.depthTexture;if(M.__depthDisposeCallback&&M.__depthDisposeCallback(),At){let $=()=>{delete M.__boundDepthTexture,delete M.__depthDisposeCallback,At.removeEventListener("dispose",$)};At.addEventListener("dispose",$),M.__depthDisposeCallback=$}M.__boundDepthTexture=At}if(C.depthTexture&&!M.__autoAllocateDepthBuffer)if(R)for(let At=0;At<6;At++)he(M.__webglFramebuffer[At],C,At);else C.texture.mipmaps.length>0?he(M.__webglFramebuffer[0],C,0):he(M.__webglFramebuffer,C,0);else if(R){M.__webglDepthbuffer=[];for(let At=0;At<6;At++)if(e.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer[At]),M.__webglDepthbuffer[At]===void 0)M.__webglDepthbuffer[At]=i.createRenderbuffer(),De(M.__webglDepthbuffer[At],C,!1);else{let $=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ot=M.__webglDepthbuffer[At];i.bindRenderbuffer(i.RENDERBUFFER,ot),i.framebufferRenderbuffer(i.FRAMEBUFFER,$,i.RENDERBUFFER,ot)}}else if(C.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer),M.__webglDepthbuffer===void 0)M.__webglDepthbuffer=i.createRenderbuffer(),De(M.__webglDepthbuffer,C,!1);else{let $=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ot=M.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,ot),i.framebufferRenderbuffer(i.FRAMEBUFFER,$,i.RENDERBUFFER,ot)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function Qe(C,M,R){let At=A.get(C);M!==void 0&&oe(At.__webglFramebuffer,C,C.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),R!==void 0&&Ke(C)}function ke(C){let M=C.texture,R=A.get(C),At=A.get(M);C.addEventListener("dispose",L),U(C);let $=C.textures,ot=C.isWebGLCubeRenderTarget===!0,st=$.length>1;if(st||(At.__webglTexture===void 0&&(At.__webglTexture=i.createTexture()),At.__version=M.version,r.memory.textures++),ot){R.__webglFramebuffer=[];for(let K=0;K<6;K++)if(M.mipmaps.length>0){R.__webglFramebuffer[K]=[];for(let Z=0;Z<M.mipmaps.length;Z++)R.__webglFramebuffer[K][Z]=i.createFramebuffer()}else R.__webglFramebuffer[K]=i.createFramebuffer()}else{if(M.mipmaps.length>0){R.__webglFramebuffer=[];for(let K=0;K<M.mipmaps.length;K++)R.__webglFramebuffer[K]=i.createFramebuffer()}else R.__webglFramebuffer=i.createFramebuffer();if(st)for(let K=0,Z=$.length;K<Z;K++){let lt=A.get($[K]);lt.__webglTexture===void 0&&(lt.__webglTexture=i.createTexture(),r.memory.textures++)}if(C.samples>0&&ut(C)===!1){R.__webglMultisampledFramebuffer=i.createFramebuffer(),R.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,R.__webglMultisampledFramebuffer);for(let K=0;K<$.length;K++){let Z=$[K];R.__webglColorRenderbuffer[K]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,R.__webglColorRenderbuffer[K]);let lt=s.convert(Z.format,Z.colorSpace),P=s.convert(Z.type),q=y(Z.internalFormat,lt,P,Z.normalized,Z.colorSpace,C.isXRRenderTarget===!0),k=fe(C);i.renderbufferStorageMultisample(i.RENDERBUFFER,k,q,C.width,C.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+K,i.RENDERBUFFER,R.__webglColorRenderbuffer[K])}i.bindRenderbuffer(i.RENDERBUFFER,null),C.depthBuffer&&(R.__webglDepthRenderbuffer=i.createRenderbuffer(),De(R.__webglDepthRenderbuffer,C,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(ot){e.bindTexture(i.TEXTURE_CUBE_MAP,At.__webglTexture),te(i.TEXTURE_CUBE_MAP,M);for(let K=0;K<6;K++)if(M.mipmaps.length>0)for(let Z=0;Z<M.mipmaps.length;Z++)oe(R.__webglFramebuffer[K][Z],C,M,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+K,Z);else oe(R.__webglFramebuffer[K],C,M,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+K,0);Q(M)?I(i.TEXTURE_CUBE_MAP):M.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,M.mipmaps.length-1),e.unbindTexture()}else if(st){for(let K=0,Z=$.length;K<Z;K++){let lt=$[K],P=A.get(lt),q=i.TEXTURE_2D;(C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(q=C.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(q,P.__webglTexture),te(q,lt),oe(R.__webglFramebuffer,C,lt,i.COLOR_ATTACHMENT0+K,q,0),Q(lt)&&I(q)}e.unbindTexture()}else{let K=i.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(K=C.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(K,At.__webglTexture),te(K,M),M.mipmaps.length>0)for(let Z=0;Z<M.mipmaps.length;Z++)oe(R.__webglFramebuffer[Z],C,M,i.COLOR_ATTACHMENT0,K,Z);else oe(R.__webglFramebuffer,C,M,i.COLOR_ATTACHMENT0,K,0);Q(M)?I(K):M.mipmaps.length>0&&i.texParameteri(K,i.TEXTURE_MAX_LEVEL,M.mipmaps.length-1),e.unbindTexture()}C.depthBuffer&&Ke(C)}function F(C){let M=C.textures;for(let R=0,At=M.length;R<At;R++){let $=M[R];if(Q($)&&$.mipmapsAutoUpdate===!0){let ot=x(C),st=A.get($).__webglTexture;e.bindTexture(ot,st),I(ot),e.unbindTexture()}}}let Ze=[];function ae(C){if(C.samples>0){if(ut(C)===!1){let M=C.textures,R=C.width,At=C.height,$=i.COLOR_BUFFER_BIT,ot=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,st=A.get(C),K=M.length>1;if(K)for(let lt=0;lt<M.length;lt++)e.bindFramebuffer(i.FRAMEBUFFER,st.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+lt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,st.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+lt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,st.__webglMultisampledFramebuffer),C.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,st.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,st.__webglFramebuffer);for(let lt=0;lt<M.length;lt++){if(C.resolveDepthBuffer&&(C.depthBuffer&&($|=i.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&($|=i.STENCIL_BUFFER_BIT)),K){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,st.__webglColorRenderbuffer[lt]);let P=A.get(M[lt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,P,0)}i.blitFramebuffer(0,0,R,At,0,0,R,At,$,i.NEAREST),c===!0&&(Ze.length=0,Ze.push(i.COLOR_ATTACHMENT0+lt),C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&Ze.push(ot),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Ze))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),K)for(let lt=0;lt<M.length;lt++){e.bindFramebuffer(i.FRAMEBUFFER,st.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+lt,i.RENDERBUFFER,st.__webglColorRenderbuffer[lt]);let P=A.get(M[lt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,st.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+lt,i.TEXTURE_2D,P,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,st.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&c){let M=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[M])}}}function fe(C){return Math.min(n.maxSamples,C.samples)}function ut(C){let M=A.get(C);return C.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&M.__useRenderToTexture!==!1}function Ee(C){let M=r.render.frame;l.get(C)!==M&&(l.set(C,M),C.update())}function Tt(C,M){let R=C.colorSpace,At=C.format,$=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||R!==Qn&&R!==WA&&(Xt.getTransfer(R)===se?(At!==MA||$!==qe)&&Rt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Ut("WebGLTextures: Unsupported texture color space:",R)),M}function _t(C){return typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement?(a.width=C.naturalWidth||C.width,a.height=C.naturalHeight||C.height):typeof VideoFrame<"u"&&C instanceof VideoFrame?(a.width=C.displayWidth,a.height=C.displayHeight):(a.width=C.width,a.height=C.height),a}this.allocateTextureUnit=Ft,this.resetTextureUnits=tt,this.getTextureUnits=et,this.setTextureUnits=Ct,this.setTexture2D=pt,this.setTexture2DArray=Et,this.setTexture3D=St,this.setTextureCube=Mt,this.rebindTextures=Qe,this.setupRenderTarget=ke,this.updateRenderTargetMipmap=F,this.updateMultisampleRenderTarget=ae,this.setupDepthRenderbuffer=Ke,this.setupFrameBufferTexture=oe,this.useMultisampledRTT=ut,this.dispose=j}function hp(i,t){function e(A,n=WA){let s,r=Xt.getTransfer(n);if(A===qe)return i.UNSIGNED_BYTE;if(A===Br)return i.UNSIGNED_SHORT_4_4_4_4;if(A===Er)return i.UNSIGNED_SHORT_5_5_5_1;if(A===ia)return i.UNSIGNED_INT_5_9_9_9_REV;if(A===na)return i.UNSIGNED_INT_10F_11F_11F_REV;if(A===ea)return i.BYTE;if(A===Aa)return i.SHORT;if(A===ln)return i.UNSIGNED_SHORT;if(A===wr)return i.INT;if(A===pA)return i.UNSIGNED_INT;if(A===lA)return i.FLOAT;if(A===mA)return i.HALF_FLOAT;if(A===sa)return i.ALPHA;if(A===ra)return i.RGB;if(A===MA)return i.RGBA;if(A===OA)return i.DEPTH_COMPONENT;if(A===VA)return i.DEPTH_STENCIL;if(A===vr)return i.RED;if(A===Cr)return i.RED_INTEGER;if(A===fi)return i.RG;if(A===Ir)return i.RG_INTEGER;if(A===yr)return i.RGBA_INTEGER;if(A===Kn||A===Zn||A===qn||A===$n)if(r===se)if(s=t.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(A===Kn)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(A===Zn)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(A===qn)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(A===$n)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=t.get("WEBGL_compressed_texture_s3tc"),s!==null){if(A===Kn)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(A===Zn)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(A===qn)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(A===$n)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(A===xr||A===Dr||A===Qr||A===Pr)if(s=t.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(A===xr)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(A===Dr)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(A===Qr)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(A===Pr)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(A===Sr||A===_r||A===Tr||A===Fr||A===br||A===ts||A===Rr)if(s=t.get("WEBGL_compressed_texture_etc"),s!==null){if(A===Sr||A===_r)return r===se?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(A===Tr)return r===se?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC;if(A===Fr)return s.COMPRESSED_R11_EAC;if(A===br)return s.COMPRESSED_SIGNED_R11_EAC;if(A===ts)return s.COMPRESSED_RG11_EAC;if(A===Rr)return s.COMPRESSED_SIGNED_RG11_EAC}else return null;if(A===Ur||A===Nr||A===Lr||A===Yr||A===Hr||A===zr||A===Gr||A===Or||A===kr||A===jr||A===Jr||A===Vr||A===Wr||A===Xr)if(s=t.get("WEBGL_compressed_texture_astc"),s!==null){if(A===Ur)return r===se?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(A===Nr)return r===se?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(A===Lr)return r===se?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(A===Yr)return r===se?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(A===Hr)return r===se?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(A===zr)return r===se?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(A===Gr)return r===se?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(A===Or)return r===se?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(A===kr)return r===se?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(A===jr)return r===se?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(A===Jr)return r===se?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(A===Vr)return r===se?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(A===Wr)return r===se?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(A===Xr)return r===se?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(A===Kr||A===Zr||A===qr)if(s=t.get("EXT_texture_compression_bptc"),s!==null){if(A===Kr)return r===se?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(A===Zr)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(A===qr)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(A===$r||A===to||A===es||A===eo)if(s=t.get("EXT_texture_compression_rgtc"),s!==null){if(A===$r)return s.COMPRESSED_RED_RGTC1_EXT;if(A===to)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(A===es)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(A===eo)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return A===Di?i.UNSIGNED_INT_24_8:i[A]!==void 0?i[A]:null}return{convert:e}}var fp=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,up=`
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

}`,ya=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let A=new Ln(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=A}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,A=new QA({vertexShader:fp,fragmentShader:up,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new de(new DA(20,20),A)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},xa=class extends CA{constructor(t,e){super();let A=this,n=null,s=1,r=null,o="local-floor",c=1,a=null,l=null,f=null,h=null,u=null,m=null,B=typeof XRWebGLBinding<"u",g=new ya,d={},E=e.getContextAttributes(),Q=null,I=null,x=[],y=[],p=new jt,v=null,U=null,T=new Ge;T.viewport=new we;let b=new Ge;b.viewport=new we;let L=[T,b],O=new dr,S=null,j=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(X){let pt=x[X];return pt===void 0&&(pt=new nn,x[X]=pt),pt.getTargetRaySpace()},this.getControllerGrip=function(X){let pt=x[X];return pt===void 0&&(pt=new nn,x[X]=pt),pt.getGripSpace()},this.getHand=function(X){let pt=x[X];return pt===void 0&&(pt=new nn,x[X]=pt),pt.getHandSpace()};function J(X){let pt=y.indexOf(X.inputSource);if(pt===-1)return;let Et=x[pt];Et!==void 0&&(Et.update(X.inputSource,X.frame,a||r),Et.dispatchEvent({type:X.type,data:X.inputSource}))}function G(){n.removeEventListener("select",J),n.removeEventListener("selectstart",J),n.removeEventListener("selectend",J),n.removeEventListener("squeeze",J),n.removeEventListener("squeezestart",J),n.removeEventListener("squeezeend",J),n.removeEventListener("end",G),n.removeEventListener("inputsourceschange",nt);for(let X=0;X<x.length;X++){let pt=y[X];pt!==null&&(y[X]=null,x[X].disconnect(pt))}S=null,j=null,g.reset();for(let X in d)delete d[X];if(t.setRenderTarget(Q),u=null,h=null,f=null,n=null,I=null,Ft.stop(),A.isPresenting=!1,t.setPixelRatio(v),t.setSize(p.width,p.height,!1),U!==null){let X=U.camera;X.fov=U.fov,X.zoom=U.zoom,X.updateProjectionMatrix(),U=null}A.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(X){s=X,A.isPresenting===!0&&Rt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(X){o=X,A.isPresenting===!0&&Rt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return a||r},this.setReferenceSpace=function(X){a=X},this.getBaseLayer=function(){return h!==null?h:u},this.getBinding=function(){return f===null&&B&&(f=new XRWebGLBinding(n,e)),f},this.getFrame=function(){return m},this.getSession=function(){return n},this.setSession=async function(X){if(n=X,n!==null){if(Q=t.getRenderTarget(),n.addEventListener("select",J),n.addEventListener("selectstart",J),n.addEventListener("selectend",J),n.addEventListener("squeeze",J),n.addEventListener("squeezestart",J),n.addEventListener("squeezeend",J),n.addEventListener("end",G),n.addEventListener("inputsourceschange",nt),E.xrCompatible!==!0&&await e.makeXRCompatible(),v=t.getPixelRatio(),t.getSize(p),B&&"createProjectionLayer"in XRWebGLBinding.prototype){let Et=null,St=null,Mt=null;E.depth&&(Mt=E.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,Et=E.stencil?VA:OA,St=E.stencil?Di:pA);let Lt={colorFormat:e.RGBA8,depthFormat:Mt,scaleFactor:s};f=this.getBinding(),h=f.createProjectionLayer(Lt),n.updateRenderState({layers:[h]}),t.setPixelRatio(1),t.setSize(h.textureWidth,h.textureHeight,!1),I=new nA(h.textureWidth,h.textureHeight,{format:MA,type:qe,depthTexture:new jA(h.textureWidth,h.textureHeight,St,void 0,void 0,void 0,void 0,void 0,void 0,Et),stencilBuffer:E.stencil,colorSpace:t.outputColorSpace,samples:E.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1,storeMultisampledDepthBuffer:h.ignoreDepthValues===!1,storeMultisampledStencilBuffer:h.ignoreDepthValues===!1})}else{let Et={antialias:E.antialias,alpha:!0,depth:E.depth,stencil:E.stencil,framebufferScaleFactor:s};u=new XRWebGLLayer(n,e,Et),n.updateRenderState({baseLayer:u}),t.setPixelRatio(1),t.setSize(u.framebufferWidth,u.framebufferHeight,!1),I=new nA(u.framebufferWidth,u.framebufferHeight,{format:MA,type:qe,colorSpace:t.outputColorSpace,stencilBuffer:E.stencil,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}I.isXRRenderTarget=!0,this.setFoveation(c),a=null,r=await n.requestReferenceSpace(o),Ft.setContext(n),Ft.start(),A.isPresenting=!0,A.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(n!==null)return n.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function nt(X){for(let pt=0;pt<X.removed.length;pt++){let Et=X.removed[pt],St=y.indexOf(Et);St>=0&&(y[St]=null,x[St].disconnect(Et))}for(let pt=0;pt<X.added.length;pt++){let Et=X.added[pt],St=y.indexOf(Et);if(St===-1){for(let Lt=0;Lt<x.length;Lt++)if(Lt>=y.length){y.push(Et),St=Lt;break}else if(y[Lt]===null){y[Lt]=Et,St=Lt;break}if(St===-1)break}let Mt=x[St];Mt&&Mt.connect(Et)}}function V(X,pt){pt===null?X.matrixWorld.copy(X.matrix):X.matrixWorld.multiplyMatrices(pt.matrixWorld,X.matrix),X.matrixWorldInverse.copy(X.matrixWorld).invert()}this.updateCamera=function(X){if(n===null)return;let pt=X.near,Et=X.far;g.texture!==null&&(g.depthNear>0&&(pt=g.depthNear),g.depthFar>0&&(Et=g.depthFar)),O.near=b.near=T.near=pt,O.far=b.far=T.far=Et,(S!==O.near||j!==O.far)&&(n.updateRenderState({depthNear:O.near,depthFar:O.far}),S=O.near,j=O.far),O.layers.mask=X.layers.mask|6,T.layers.mask=O.layers.mask&-5,b.layers.mask=O.layers.mask&-3;let St=X.parent,Mt=O.cameras;V(O,St);for(let Lt=0;Lt<Mt.length;Lt++)V(Mt[Lt],St);O.projectionMatrix.copy(T.projectionMatrix),O.projectionMatrixInverse.copy(T.projectionMatrixInverse),U===null&&X.isPerspectiveCamera&&(U={camera:X,fov:X.fov,zoom:X.zoom}),tt(X,O,St)};function tt(X,pt,Et){Et===null?X.matrix.copy(pt.matrixWorld):(X.matrix.copy(Et.matrixWorld),X.matrix.invert(),X.matrix.multiply(pt.matrixWorld)),X.matrix.decompose(X.position,X.quaternion,X.scale),X.updateMatrixWorld(!0),X.projectionMatrix.copy(pt.projectionMatrix),X.projectionMatrixInverse.copy(pt.projectionMatrixInverse),X.isPerspectiveCamera&&(X.fov=Xs*2*Math.atan(1/X.projectionMatrix.elements[5]),X.zoom=1)}this.getCamera=function(){return O},this.getFoveation=function(){if(!(h===null&&u===null))return c},this.setFoveation=function(X){c=X,h!==null&&(h.fixedFoveation=X),u!==null&&u.fixedFoveation!==void 0&&(u.fixedFoveation=X)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(O)},this.getCameraTexture=function(X){return d[X]};let et=null;function Ct(X,pt){if(l=pt.getViewerPose(a||r),m=pt,l!==null){let Et=l.views;u!==null&&(t.setRenderTargetFramebuffer(I,u.framebuffer),t.setRenderTarget(I));let St=!1;Et.length!==O.cameras.length&&(O.cameras.length=0,St=!0);for(let bt=0;bt<Et.length;bt++){let te=Et[bt],Jt=null;if(u!==null)Jt=u.getViewport(te);else{let le=f.getViewSubImage(h,te);Jt=le.viewport,bt===0&&(t.setRenderTargetTextures(I,le.colorTexture,le.depthStencilTexture),t.setRenderTarget(I))}let Gt=L[bt];Gt===void 0&&(Gt=new Ge,Gt.layers.enable(bt),Gt.viewport=new we,L[bt]=Gt),Gt.matrix.fromArray(te.transform.matrix),Gt.matrix.decompose(Gt.position,Gt.quaternion,Gt.scale),Gt.projectionMatrix.fromArray(te.projectionMatrix),Gt.projectionMatrixInverse.copy(Gt.projectionMatrix).invert(),Gt.viewport.set(Jt.x,Jt.y,Jt.width,Jt.height),bt===0&&(O.matrix.copy(Gt.matrix),O.matrix.decompose(O.position,O.quaternion,O.scale)),St===!0&&O.cameras.push(Gt)}let Mt=n.enabledFeatures;if(Mt&&Mt.includes("depth-sensing")&&n.depthUsage=="gpu-optimized"&&B){f=A.getBinding();let bt=f.getDepthInformation(Et[0]);bt&&bt.isValid&&bt.texture&&g.init(bt,n.renderState)}if(Mt&&Mt.includes("camera-access")&&B){t.state.unbindTexture(),f=A.getBinding();for(let bt=0;bt<Et.length;bt++){let te=Et[bt].camera;if(te){let Jt=d[te];Jt||(Jt=new Ln,d[te]=Jt);let Gt=f.getCameraImage(te);Jt.sourceTexture=Gt}}}}for(let Et=0;Et<x.length;Et++){let St=y[Et],Mt=x[Et];St!==null&&Mt!==void 0&&Mt.update(St,pt,a||r)}et&&et(X,pt),pt.detectedPlanes&&A.dispatchEvent({type:"planesdetected",data:pt}),m=null}let Ft=new pl;Ft.setAnimationLoop(Ct),this.setAnimationLoop=function(X){et=X},this.dispose=function(){}}},dp=new re,xl=new Nt;xl.set(-1,0,0,0,1,0,0,0,1);function gp(i,t){function e(g,d){g.matrixAutoUpdate===!0&&g.updateMatrix(),d.value.copy(g.matrix)}function A(g,d){d.color.getRGB(g.fogColor.value,ua(i)),d.isFog?(g.fogNear.value=d.near,g.fogFar.value=d.far):d.isFogExp2&&(g.fogDensity.value=d.density)}function n(g,d,E,Q,I){d.isNodeMaterial?d.uniformsNeedUpdate=!1:d.isMeshBasicMaterial?s(g,d):d.isMeshLambertMaterial?(s(g,d),d.envMap&&(g.envMapIntensity.value=d.envMapIntensity)):d.isMeshToonMaterial?(s(g,d),f(g,d)):d.isMeshPhongMaterial?(s(g,d),l(g,d),d.envMap&&(g.envMapIntensity.value=d.envMapIntensity)):d.isMeshStandardMaterial?(s(g,d),h(g,d),d.isMeshPhysicalMaterial&&u(g,d,I)):d.isMeshMatcapMaterial?(s(g,d),m(g,d)):d.isMeshDepthMaterial?s(g,d):d.isMeshDistanceMaterial?(s(g,d),B(g,d)):d.isMeshNormalMaterial?s(g,d):d.isLineBasicMaterial?(r(g,d),d.isLineDashedMaterial&&o(g,d)):d.isPointsMaterial?c(g,d,E,Q):d.isSpriteMaterial?a(g,d):d.isShadowMaterial?(g.color.value.copy(d.color),g.opacity.value=d.opacity):d.isShaderMaterial&&(d.uniformsNeedUpdate=!1)}function s(g,d){g.opacity.value=d.opacity,d.color&&g.diffuse.value.copy(d.color),d.emissive&&g.emissive.value.copy(d.emissive).multiplyScalar(d.emissiveIntensity),d.map&&(g.map.value=d.map,e(d.map,g.mapTransform)),d.alphaMap&&(g.alphaMap.value=d.alphaMap,e(d.alphaMap,g.alphaMapTransform)),d.bumpMap&&(g.bumpMap.value=d.bumpMap,e(d.bumpMap,g.bumpMapTransform),g.bumpScale.value=d.bumpScale,d.side===Ue&&(g.bumpScale.value*=-1)),d.normalMap&&(g.normalMap.value=d.normalMap,e(d.normalMap,g.normalMapTransform),g.normalScale.value.copy(d.normalScale),d.side===Ue&&g.normalScale.value.negate()),d.displacementMap&&(g.displacementMap.value=d.displacementMap,e(d.displacementMap,g.displacementMapTransform),g.displacementScale.value=d.displacementScale,g.displacementBias.value=d.displacementBias),d.emissiveMap&&(g.emissiveMap.value=d.emissiveMap,e(d.emissiveMap,g.emissiveMapTransform)),d.specularMap&&(g.specularMap.value=d.specularMap,e(d.specularMap,g.specularMapTransform)),d.alphaTest>0&&(g.alphaTest.value=d.alphaTest);let E=t.get(d),Q=E.envMap,I=E.envMapRotation;Q&&(g.envMap.value=Q,g.envMapRotation.value.setFromMatrix4(dp.makeRotationFromEuler(I)).transpose(),Q.isCubeTexture&&Q.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(xl),g.reflectivity.value=d.reflectivity,g.ior.value=d.ior,g.refractionRatio.value=d.refractionRatio),d.lightMap&&(g.lightMap.value=d.lightMap,g.lightMapIntensity.value=d.lightMapIntensity,e(d.lightMap,g.lightMapTransform)),d.aoMap&&(g.aoMap.value=d.aoMap,g.aoMapIntensity.value=d.aoMapIntensity,e(d.aoMap,g.aoMapTransform))}function r(g,d){g.diffuse.value.copy(d.color),g.opacity.value=d.opacity,d.map&&(g.map.value=d.map,e(d.map,g.mapTransform))}function o(g,d){g.dashSize.value=d.dashSize,g.totalSize.value=d.dashSize+d.gapSize,g.scale.value=d.scale}function c(g,d,E,Q){g.diffuse.value.copy(d.color),g.opacity.value=d.opacity,g.size.value=d.size*E,g.scale.value=Q*.5,d.map&&(g.map.value=d.map,e(d.map,g.uvTransform)),d.alphaMap&&(g.alphaMap.value=d.alphaMap,e(d.alphaMap,g.alphaMapTransform)),d.alphaTest>0&&(g.alphaTest.value=d.alphaTest)}function a(g,d){g.diffuse.value.copy(d.color),g.opacity.value=d.opacity,g.rotation.value=d.rotation,d.map&&(g.map.value=d.map,e(d.map,g.mapTransform)),d.alphaMap&&(g.alphaMap.value=d.alphaMap,e(d.alphaMap,g.alphaMapTransform)),d.alphaTest>0&&(g.alphaTest.value=d.alphaTest)}function l(g,d){g.specular.value.copy(d.specular),g.shininess.value=Math.max(d.shininess,1e-4)}function f(g,d){d.gradientMap&&(g.gradientMap.value=d.gradientMap)}function h(g,d){g.metalness.value=d.metalness,d.metalnessMap&&(g.metalnessMap.value=d.metalnessMap,e(d.metalnessMap,g.metalnessMapTransform)),g.roughness.value=d.roughness,d.roughnessMap&&(g.roughnessMap.value=d.roughnessMap,e(d.roughnessMap,g.roughnessMapTransform)),d.envMap&&(g.envMapIntensity.value=d.envMapIntensity)}function u(g,d,E){g.ior.value=d.ior,d.diffuseRoughness>0&&(g.diffuseRoughness.value=d.diffuseRoughness,d.diffuseRoughnessMap&&(g.diffuseRoughnessMap.value=d.diffuseRoughnessMap,e(d.diffuseRoughnessMap,g.diffuseRoughnessMapTransform))),d.sheen>0&&(g.sheenColor.value.copy(d.sheenColor).multiplyScalar(d.sheen),g.sheenRoughness.value=d.sheenRoughness,d.sheenColorMap&&(g.sheenColorMap.value=d.sheenColorMap,e(d.sheenColorMap,g.sheenColorMapTransform)),d.sheenRoughnessMap&&(g.sheenRoughnessMap.value=d.sheenRoughnessMap,e(d.sheenRoughnessMap,g.sheenRoughnessMapTransform))),d.clearcoat>0&&(g.clearcoat.value=d.clearcoat,g.clearcoatRoughness.value=d.clearcoatRoughness,d.clearcoatMap&&(g.clearcoatMap.value=d.clearcoatMap,e(d.clearcoatMap,g.clearcoatMapTransform)),d.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=d.clearcoatRoughnessMap,e(d.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),d.clearcoatNormalMap&&(g.clearcoatNormalMap.value=d.clearcoatNormalMap,e(d.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(d.clearcoatNormalScale),d.side===Ue&&g.clearcoatNormalScale.value.negate())),d.dispersion>0&&(g.dispersion.value=d.dispersion),d.retroreflectivity>0&&(g.retroreflectivity.value=d.retroreflectivity),d.iridescence>0&&(g.iridescence.value=d.iridescence,g.iridescenceIOR.value=d.iridescenceIOR,g.iridescenceThicknessMinimum.value=d.iridescenceThicknessMinimum,g.iridescenceThicknessMaximum.value=d.iridescenceThicknessMaximum,d.iridescenceMap&&(g.iridescenceMap.value=d.iridescenceMap,e(d.iridescenceMap,g.iridescenceMapTransform)),d.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=d.iridescenceThicknessMap,e(d.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),d.transmission>0&&(g.transmission.value=d.transmission,g.transmissionSamplerMap.value=E.texture,g.transmissionSamplerSize.value.set(E.width,E.height),d.transmissionMap&&(g.transmissionMap.value=d.transmissionMap,e(d.transmissionMap,g.transmissionMapTransform)),g.thickness.value=d.thickness,d.thicknessMap&&(g.thicknessMap.value=d.thicknessMap,e(d.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=d.attenuationDistance,g.attenuationColor.value.copy(d.attenuationColor)),d.anisotropy>0&&(g.anisotropyVector.value.set(d.anisotropy*Math.cos(d.anisotropyRotation),d.anisotropy*Math.sin(d.anisotropyRotation)),d.anisotropyMap&&(g.anisotropyMap.value=d.anisotropyMap,e(d.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=d.specularIntensity,g.specularColor.value.copy(d.specularColor),d.specularColorMap&&(g.specularColorMap.value=d.specularColorMap,e(d.specularColorMap,g.specularColorMapTransform)),d.specularIntensityMap&&(g.specularIntensityMap.value=d.specularIntensityMap,e(d.specularIntensityMap,g.specularIntensityMapTransform))}function m(g,d){d.matcap&&(g.matcap.value=d.matcap)}function B(g,d){let E=t.get(d).light;g.referencePosition.value.setFromMatrixPosition(E.matrixWorld),g.nearDistance.value=E.shadow.camera.near,g.farDistance.value=E.shadow.camera.far}return{refreshFogUniforms:A,refreshMaterialUniforms:n}}function pp(i,t,e,A){let n={},s={};function r(E,Q){let I=Q.program;A.uniformBlockBinding(E,I,n[E.id])}function o(E,Q){let I=n[E.id];I===void 0&&(m(E),I=c(E),n[E.id]=I,E.addEventListener("dispose",g));let x=Q.program;A.updateUBOMapping(E,x);let y=t.render.frame;s[E.id]!==y&&(a(E),s[E.id]=y)}function c(E){let Q=i.createBuffer(),I=E.__size,x=E.usage;return i.bindBuffer(i.UNIFORM_BUFFER,Q),i.bufferData(i.UNIFORM_BUFFER,I,x),i.bindBuffer(i.UNIFORM_BUFFER,null),Q}function a(E){let Q=n[E.id],I=E.uniforms,x=E.__cache;i.bindBuffer(i.UNIFORM_BUFFER,Q);for(let y=0,p=I.length;y<p;y++){let v=I[y];if(Array.isArray(v))for(let U=0,T=v.length;U<T;U++)l(v[U],y,U,x);else l(v,y,0,x)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function l(E,Q,I,x){if(h(E,Q,I,x)===!0){let y=E.__offset,p=E.value;if(Array.isArray(p)){let v=0;for(let U=0;U<p.length;U++){let T=p[U],b=B(T,!0);f(T,E.__data,v),v+=b.storage/Float32Array.BYTES_PER_ELEMENT}}else f(p,E.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,y,E.__data)}}function f(E,Q,I){typeof E=="number"||typeof E=="boolean"?Q[I]=E:E.isMatrix3?(Q[I]=E.elements[0],Q[I+1]=E.elements[1],Q[I+2]=E.elements[2],Q[I+3]=0,Q[I+4]=E.elements[3],Q[I+5]=E.elements[4],Q[I+6]=E.elements[5],Q[I+7]=0,Q[I+8]=E.elements[6],Q[I+9]=E.elements[7],Q[I+10]=E.elements[8],Q[I+11]=0):ArrayBuffer.isView(E)?Q.set(E.subarray(0,Q.length-I),I):E.toArray(Q,I)}function h(E,Q,I,x){let y=E.value,p=Q+"_"+I;if(Array.isArray(y)){x[p]===void 0&&(x[p]=[]);let v=x[p],U=!1;for(let T=0;T<y.length;T++)u(y[T],v,T)===!0&&(U=!0);return U}return u(y,x,p)}function u(E,Q,I){if(Q[I]===void 0)return typeof E=="number"||typeof E=="boolean"?Q[I]=E:ArrayBuffer.isView(E)?Q[I]=E.slice():Q[I]=E.clone(),!0;{let x=Q[I];if(typeof E=="number"||typeof E=="boolean"){if(x!==E)return Q[I]=E,!0}else{if(ArrayBuffer.isView(E))return!0;if(x.equals(E)===!1)return x.copy(E),!0}}return!1}function m(E){let Q=E.uniforms,I=0,x=16;for(let p=0,v=Q.length;p<v;p++){let U=Array.isArray(Q[p])?Q[p]:[Q[p]];for(let T=0,b=U.length;T<b;T++){let L=U[T],O=Array.isArray(L.value)?L.value:[L.value],S=Array.isArray(Q[p])||Array.isArray(L.value),j=I;for(let G=0,nt=O.length;G<nt;G++){let V=O[G],tt=B(V,S),et=I%x,Ct=et%tt.boundary,Ft=et+Ct;I+=Ct,Ft!==0&&x-Ft<tt.storage&&(I+=x-Ft),G===0&&(j=I),I+=tt.storage}let J=L.type==="int"?Int32Array:L.type==="uint"?Uint32Array:Float32Array;L.__data=new J((I-j)/Float32Array.BYTES_PER_ELEMENT),L.__offset=j}}let y=I%x;return y>0&&(I+=x-y),E.__size=I,E.__cache={},this}function B(E,Q){let I={boundary:0,storage:0};return typeof E=="number"||typeof E=="boolean"?(I.boundary=4,I.storage=4):E.isVector2?(I.boundary=8,I.storage=8):E.isVector3||E.isColor?(I.boundary=16,I.storage=12):E.isVector4?(I.boundary=16,I.storage=16):E.isMatrix3?(I.boundary=16,I.storage=48):E.isMatrix4?(I.boundary=16,I.storage=64):E.isTexture?Rt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(E)?(I.boundary=16,I.storage=E.byteLength):Rt("WebGLRenderer: Unsupported uniform value type.",E),Q===!0&&(I.boundary=16,I.storage=Math.ceil(I.storage/16)*16),I}function g(E){let Q=E.target;Q.removeEventListener("dispose",g),i.deleteBuffer(n[Q.id]),delete n[Q.id],delete s[Q.id]}function d(){for(let E in n)i.deleteBuffer(n[E]);n={},s={}}return{bind:r,update:o,dispose:d}}var mp=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),TA=null;function Mp(){return TA===null&&(TA=new Rn(mp,16,16,fi,mA),TA.name="DFG_LUT",TA.minFilter=Ve,TA.magFilter=Ve,TA.wrapS=vA,TA.wrapT=vA,TA.generateMipmaps=!1,TA.needsUpdate=!0),TA}var no=class{constructor(t={}){let{canvas:e=Hc(),context:A=null,depth:n=!0,stencil:s=!1,alpha:r=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:a=!1,powerPreference:l="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:h=!1,outputBufferType:u=qe}=t;this.isWebGLRenderer=!0;let m;if(A!==null){if(typeof WebGLRenderingContext<"u"&&A instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=A.getContextAttributes().alpha}else m=r;let B=u,g=new Set([yr,Ir,Cr]),d=new Set([qe,pA,ln,Di,Br,Er]),E=new Uint32Array(4),Q=new Int32Array(4),I={textures:[],min:[],max:[],resolution:[]},x=null,y=null,p=[],v=[],U=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=_A,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let T=this,b=!1,L=null,O=null,S=null,j=null;this._outputColorSpace=Je;let J=0,G=0,nt=null,V=-1,tt=null,et=new we,Ct=new we,Ft=null,X=new zt(0),pt=0,Et=e.width,St=e.height,Mt=1,Lt=null,Be=null,bt=new we(0,0,Et,St),te=new we(0,0,Et,St),Jt=!1,Gt=new ri,le=new tr,Zt=!1,pe=!1,oe=new re,De=new H,he=new we,Ke={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Qe=!1;function ke(){return nt===null?Mt:1}let F=A;function Ze(w,_){return e.getContext(w,_)}let ae,fe,ut,Ee,Tt,_t,C,M,R,At,$,ot,st,K,Z,lt,P,q,k,ct,rt,at,Dt;try{let w={alpha:!0,depth:n,stencil:s,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:a,powerPreference:l,failIfMajorPerformanceCaveat:f};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"187"}`),e.addEventListener("webglcontextlost",Pt,!1),e.addEventListener("webglcontextrestored",Ot,!1),e.addEventListener("webglcontextcreationerror",mt,!1),F===null){let _="webgl2";if(F=Ze(_,w),F===null)throw Ze(_)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Yt()}catch(w){throw e.removeEventListener("webglcontextlost",Pt,!1),e.removeEventListener("webglcontextrestored",Ot,!1),e.removeEventListener("webglcontextcreationerror",mt,!1),Ut("WebGLRenderer: "+w.message),w}function Yt(){ae=new Pd(F),ae.init(),rt=new hp(F,ae),fe=new Md(F,ae,t,rt),ut=new cp(F,ae),fe.reversedDepthBuffer&&h&&ut.buffers.depth.setReversed(!0),O=F.createFramebuffer(),S=F.createFramebuffer(),j=F.createFramebuffer(),Ee=new Td(F),Tt=new Xg,_t=new lp(F,ae,ut,Tt,fe,rt,Ee),C=new Qd(T),M=new Fh(F),at=new pd(F,M),R=new Sd(F,M,Ee,at),At=new bd(F,R,M,at,Ee),q=new Fd(F,fe,_t),Z=new wd(Tt),$=new Wg(T,C,ae,fe,at,Z),ot=new gp(T,Tt),st=new Zg,K=new ip(ae),P=new gd(T,C,ut,At,m,c),lt=new ap(T,At,fe),Dt=new pp(F,Ee,fe,ut),k=new md(F,ae,Ee),ct=new _d(F,ae,Ee),Ee.programs=$.programs,T.capabilities=fe,T.extensions=ae,T.properties=Tt,T.renderLists=st,T.shadowMap=lt,T.state=ut,T.info=Ee}B!==qe&&(U=new Ud(B,e.width,e.height,o,n,s));let it=new xa(T,F);this.xr=it,this.getContext=function(){return F},this.getContextAttributes=function(){return F.getContextAttributes()},this.forceContextLoss=function(){let w=ae.get("WEBGL_lose_context");w&&w.loseContext()},this.forceContextRestore=function(){let w=ae.get("WEBGL_lose_context");w&&w.restoreContext()},this.getPixelRatio=function(){return Mt},this.setPixelRatio=function(w){w!==void 0&&(Mt=w,this.setSize(Et,St,!1))},this.getSize=function(w){return w.set(Et,St)},this.setSize=function(w,_,z=!0){if(it.isPresenting){Rt("WebGLRenderer: Can't change size while VR device is presenting.");return}Et=w,St=_,e.width=Math.floor(w*Mt),e.height=Math.floor(_*Mt),z===!0&&(e.style.width=w+"px",e.style.height=_+"px"),U!==null&&U.setSize(e.width,e.height),this.setViewport(0,0,w,_)},this.getDrawingBufferSize=function(w){return w.set(Et*Mt,St*Mt).floor()},this.setDrawingBufferSize=function(w,_,z){Et=w,St=_,Mt=z,e.width=Math.floor(w*z),e.height=Math.floor(_*z),this.setViewport(0,0,w,_)},this.setEffects=function(w){if(B===qe){Ut("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(w){for(let _=0;_<w.length;_++)if(w[_].isOutputPass===!0){Rt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}U.setEffects(w||[])},this.getCurrentViewport=function(w){return w.copy(et)},this.getViewport=function(w){return w.copy(bt)},this.setViewport=function(w,_,z,N){w.isVector4?bt.set(w.x,w.y,w.z,w.w):bt.set(w,_,z,N),ut.viewport(et.copy(bt).multiplyScalar(ke()).round())},this.getScissor=function(w){return w.copy(te)},this.setScissor=function(w,_,z,N){w.isVector4?te.set(w.x,w.y,w.z,w.w):te.set(w,_,z,N),ut.scissor(Ct.copy(te).multiplyScalar(ke()).round())},this.getScissorTest=function(){return Jt},this.setScissorTest=function(w){ut.setScissorTest(Jt=w)},this.setOpaqueSort=function(w){Lt=w},this.setTransparentSort=function(w){Be=w},this.getClearColor=function(w){return w.copy(P.getClearColor())},this.setClearColor=function(){P.setClearColor(...arguments)},this.getClearAlpha=function(){return P.getClearAlpha()},this.setClearAlpha=function(){P.setClearAlpha(...arguments)},this.clear=function(w=!0,_=!0,z=!0){let N=0;if(w){let Y=!1;if(nt!==null){let gt=nt.texture.format;Y=g.has(gt)}if(Y){let gt=nt.texture.type,It=d.has(gt),dt=P.getClearColor(),Bt=P.getClearAlpha(),Qt=dt.r,Ht=dt.g,Vt=dt.b;It?(E[0]=Qt,E[1]=Ht,E[2]=Vt,E[3]=Bt,F.clearBufferuiv(F.COLOR,0,E)):(Q[0]=Qt,Q[1]=Ht,Q[2]=Vt,Q[3]=Bt,F.clearBufferiv(F.COLOR,0,Q))}else N|=F.COLOR_BUFFER_BIT}_&&(N|=F.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),z&&(N|=F.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),N!==0&&F.clear(N)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(w){w.setRenderer(this),L=w},this.dispose=function(){e.removeEventListener("webglcontextlost",Pt,!1),e.removeEventListener("webglcontextrestored",Ot,!1),e.removeEventListener("webglcontextcreationerror",mt,!1),P.dispose(),st.dispose(),K.dispose(),_t.dispose(),Tt.dispose(),C.dispose(),At.dispose(),R.dispose(),at.dispose(),Dt.dispose(),$.dispose(),it.dispose(),it.removeEventListener("sessionstart",Ui),it.removeEventListener("sessionend",D),W.stop()};function Pt(w){w.preventDefault(),ha("WebGLRenderer: Context Lost."),b=!0}function Ot(){ha("WebGLRenderer: Context Restored."),b=!1;let w=Ee.autoReset,_=lt.enabled,z=lt.autoUpdate,N=lt.needsUpdate,Y=lt.type;Yt(),Ee.autoReset=w,lt.enabled=_,lt.autoUpdate=z,lt.needsUpdate=N,lt.type=Y}function mt(w){Ut("WebGLRenderer: A WebGL context could not be created. Reason: ",w.statusMessage)}function ee(w){let _=w.target;_.removeEventListener("dispose",ee),Ie(_)}function Ie(w){rA(w),Tt.remove(w)}function rA(w){let _=Tt.get(w).programs;_!==void 0&&(_.forEach(function(z){$.releaseProgram(z)}),w.isShaderMaterial&&$.releaseShaderCache(w))}this.renderBufferDirect=function(w,_,z,N,Y,gt){_===null&&(_=Ke);let It=Y.isMesh&&Y.matrixWorld.determinantAffine()<0,dt=XA(w,_,z,N,Y);ut.setMaterial(N,It);let Bt=z.index,Qt=1;if(N.wireframe===!0){if(Bt=R.getWireframeAttribute(z),Bt===void 0)return;Qt=2}let Ht=z.drawRange,Vt=z.attributes.position,yt=Ht.start*Qt,Wt=(Ht.start+Ht.count)*Qt;gt!==null&&(yt=Math.max(yt,gt.start*Qt),Wt=Math.min(Wt,(gt.start+gt.count)*Qt)),Bt!==null?(yt=Math.max(yt,0),Wt=Math.min(Wt,Bt.count)):Vt!=null&&(yt=Math.max(yt,0),Wt=Math.min(Wt,Vt.count));let ye=Wt-yt;if(ye<0||ye===1/0)return;at.setup(Y,N,dt,z,Bt);let ge,ue=k;if(Bt!==null&&(ge=M.get(Bt),ue=ct,ue.setIndex(ge)),Y.isMesh)N.wireframe===!0?(ut.setLineWidth(N.wireframeLinewidth*ke()),ue.setMode(F.LINES)):ue.setMode(F.TRIANGLES);else if(Y.isLine){let Le=N.linewidth;Le===void 0&&(Le=1),ut.setLineWidth(Le*ke()),Y.isLineSegments?ue.setMode(F.LINES):Y.isLineLoop?ue.setMode(F.LINE_LOOP):ue.setMode(F.LINE_STRIP)}else Y.isPoints?ue.setMode(F.POINTS):Y.isSprite&&ue.setMode(F.TRIANGLES);if(Y.isBatchedMesh)if(ae.get("WEBGL_multi_draw"))ue.renderMultiDraw(Y._multiDrawStarts,Y._multiDrawCounts,Y._multiDrawCount);else{let Le=Y._multiDrawStarts,xt=Y._multiDrawCounts,je=Y._multiDrawCount,Ae=Bt?M.get(Bt).bytesPerElement:1,ui=Tt.get(N).currentProgram.getUniforms();for(let Ye=0;Ye<je;Ye++)ui.setValue(F,"_gl_DrawID",Ye),ue.render(Le[Ye]/Ae,xt[Ye])}else if(Y.isInstancedMesh)ue.renderInstances(yt,ye,Y.count);else if(z.isInstancedBufferGeometry){let Le=z._maxInstanceCount!==void 0?z._maxInstanceCount:1/0,xt=Math.min(z.instanceCount,Le);ue.renderInstances(yt,ye,xt)}else ue.render(yt,ye)};function wn(w,_,z,N){L!==null&&w.isNodeMaterial&&L.setObject(N,w),Zt===!0&&Z.setState(w,z,!1),w.transparent===!0&&w.side===SA&&w.forceSinglePass===!1?(w.side=Ue,w.needsUpdate=!0,ne(w,_,N),w.side=hi,w.needsUpdate=!0,ne(w,_,N),w.side=SA):ne(w,_,N)}this.compile=function(w,_,z=null){z===null&&(z=w),L!==null&&L.renderStart(w,_,z),y=K.get(z),y.init(_),v.push(y),z.traverseVisible(function(Y){Y.isLight&&Y.layers.test(_.layers)&&(y.pushLight(Y),Y.castShadow&&y.pushShadow(Y))}),w!==z&&w.traverseVisible(function(Y){Y.isLight&&Y.layers.test(_.layers)&&(y.pushLight(Y),Y.castShadow&&y.pushShadow(Y))}),y.setupLights(),L!==null&&L.updateLights(y.state.lightsArray),pe=this.localClippingEnabled,Zt=Z.init(this.clippingPlanes,pe),Zt===!0&&Z.setGlobalState(this.clippingPlanes,_),L!==null&&lt.render(y.state.shadowsArray,z,_);let N=new Set;return w.traverse(function(Y){if(!(Y.isMesh||Y.isPoints||Y.isLine||Y.isSprite))return;let gt=Y.material;if(gt)if(Array.isArray(gt))for(let It=0;It<gt.length;It++){let dt=gt[It];wn(dt,z,_,Y),N.add(dt)}else wn(gt,z,_,Y),N.add(gt)}),y=v.pop(),L!==null&&L.renderEnd(),N},this.compileAsync=function(w,_,z=null){let N=this.compile(w,_,z);return new Promise(Y=>{function gt(){if(N.forEach(function(It){let Bt=Tt.get(It).currentProgram;(Bt===void 0||Bt.isReady())&&N.delete(It)}),N.size===0){Y(w);return}setTimeout(gt,10)}ae.get("KHR_parallel_shader_compile")!==null?gt():setTimeout(gt,10)})};let Ri=null;function ds(w){Ri&&Ri(w)}function Ui(){W.stop()}function D(){W.start()}let W=new pl;W.setAnimationLoop(ds),typeof self<"u"&&W.setContext(self),this.setAnimationLoop=function(w){Ri=w,it.setAnimationLoop(w),w===null?W.stop():W.start()},it.addEventListener("sessionstart",Ui),it.addEventListener("sessionend",D),this.render=function(w,_){if(_!==void 0&&_.isCamera!==!0){Ut("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(b===!0)return;L!==null&&L.renderStart(w,_);let z=it.enabled===!0&&it.isPresenting===!0,N=U!==null&&(nt===null||z)&&U.begin(T,nt);if(w.matrixWorldAutoUpdate===!0&&w.updateMatrixWorld(),_.parent===null&&_.matrixWorldAutoUpdate===!0&&_.updateMatrixWorld(),it.enabled===!0&&it.isPresenting===!0&&(U===null||U.isCompositing()===!1)&&(it.cameraAutoUpdate===!0&&it.updateCamera(_),_=it.getCamera()),w.isScene===!0&&w.onBeforeRender(T,w,_,nt),y=K.get(w,v.length),y.init(_),y.state.textureUnits=_t.getTextureUnits(),v.push(y),oe.multiplyMatrices(_.projectionMatrix,_.matrixWorldInverse),_.isArrayCamera?le.setFromArrayCamera(_):Gt.setFromProjectionMatrix(oe,aA,_.reversedDepth),pe=this.localClippingEnabled,Zt=Z.init(this.clippingPlanes,pe),x=st.get(w,p.length),x.init(),p.push(x),this.info.render.frame++,it.enabled===!0&&it.isPresenting===!0){let It=T.xr.getDepthSensingMesh();It!==null&&ft(It,_,-1/0,T.sortObjects)}ft(w,_,0,T.sortObjects),x.finish(),L!==null&&L.updateLights(y.state.lightsArray),T.sortObjects===!0&&x.sort(Lt,Be),Qe=it.enabled===!1||it.isPresenting===!1||it.hasDepthSensing()===!1,Qe&&P.addToRenderList(x,w),this.info.autoReset===!0&&this.info.reset(),Zt===!0&&Z.beginShadows();let Y=y.state.shadowsArray;if(lt.render(Y,w,_),Zt===!0&&Z.endShadows(),(N&&U.hasRenderPass())===!1){let It=x.opaque,dt=x.transmissive;if(y.setupLights(),_.isArrayCamera){let Bt=_.cameras;if(dt.length>0)for(let Qt=0,Ht=Bt.length;Qt<Ht;Qt++){let Vt=Bt[Qt];ie(It,dt,w,Vt)}Qe&&P.render(w);for(let Qt=0,Ht=Bt.length;Qt<Ht;Qt++){let Vt=Bt[Qt];qt(x,w,Vt,Vt.viewport)}}else dt.length>0&&ie(It,dt,w,_),Qe&&P.render(w),qt(x,w,_)}nt!==null&&G===0&&(_t.updateMultisampleRenderTarget(nt),_t.updateRenderTargetMipmap(nt)),N&&U.end(T),w.isScene===!0&&w.onAfterRender(T,w,_),at.resetDefaultState(),V=-1,tt=null,v.pop(),v.length>0?(y=v[v.length-1],_t.setTextureUnits(y.state.textureUnits),Zt===!0&&Z.setGlobalState(T.clippingPlanes,y.state.camera)):y=null,p.pop(),p.length>0?x=p[p.length-1]:x=null,L!==null&&L.renderEnd()};function ft(w,_,z,N){if(w.visible===!1)return;if(w.layers.test(_.layers)){if(w.isGroup)z=w.renderOrder;else if(w.isLOD)w.autoUpdate===!0&&w.update(_);else if(w.isLight)y.pushLight(w),w.castShadow&&y.pushShadow(w);else if(w.isSprite){let It=_.isArrayCamera?le:Gt;if(!w.frustumCulled||w.intersectsFrustum(It)){N&&he.setFromMatrixPosition(w.matrixWorld).applyMatrix4(oe);let dt=At.update(w),Bt=w.material;Bt.visible&&x.push(w,dt,Bt,z,he.z,null,_)}}else if(w.isMesh||w.isLine||w.isPoints){let It=_.isArrayCamera?le:Gt;if(!w.frustumCulled||w.intersectsFrustum(It)){let dt=At.update(w),Bt=w.material;if(N&&(w.boundingSphere!==void 0?(w.boundingSphere===null&&w.computeBoundingSphere(),he.copy(w.boundingSphere.center)):(dt.boundingSphere===null&&dt.computeBoundingSphere(),he.copy(dt.boundingSphere.center)),he.applyMatrix4(w.matrixWorld).applyMatrix4(oe)),Array.isArray(Bt)){let Qt=dt.groups;for(let Ht=0,Vt=Qt.length;Ht<Vt;Ht++){let yt=Qt[Ht],Wt=Bt[yt.materialIndex];Wt&&Wt.visible&&x.push(w,dt,Wt,z,he.z,yt,_)}}else Bt.visible&&x.push(w,dt,Bt,z,he.z,null,_)}}}let gt=w.children;for(let It=0,dt=gt.length;It<dt;It++)ft(gt[It],_,z,N)}function qt(w,_,z,N){let{opaque:Y,transmissive:gt,transparent:It}=w;y.setupLightsView(z),Zt===!0&&Z.setGlobalState(T.clippingPlanes,z),N&&ut.viewport(et.copy(N)),Y.length>0&&ce(Y,_,z),gt.length>0&&ce(gt,_,z),It.length>0&&ce(It,_,z),ut.buffers.depth.setTest(!0),ut.buffers.depth.setMask(!0),ut.buffers.color.setMask(!0),ut.setPolygonOffset(!1)}function ie(w,_,z,N){if((z.isScene===!0?z.overrideMaterial:null)!==null)return;if(y.state.transmissionRenderTarget[N.id]===void 0){let yt=ae.has("EXT_color_buffer_half_float")||ae.has("EXT_color_buffer_float");y.state.transmissionRenderTarget[N.id]=new nA(1,1,{generateMipmaps:!0,type:yt?mA:qe,minFilter:JA,samples:Math.max(4,fe.samples),stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Xt.workingColorSpace})}let gt=y.state.transmissionRenderTarget[N.id],It=N.viewport||et;gt.setSize(It.z*T.transmissionResolutionScale,It.w*T.transmissionResolutionScale);let dt=T.getRenderTarget(),Bt=T.getActiveCubeFace(),Qt=T.getActiveMipmapLevel();T.setRenderTarget(gt),T.getClearColor(X),pt=T.getClearAlpha(),pt<1&&T.setClearColor(16777215,.5),T.clear(),Qe&&P.render(z);let Ht=T.toneMapping;T.toneMapping=_A;let Vt=N.viewport;if(N.viewport!==void 0&&(N.viewport=void 0),y.setupLightsView(N),Zt===!0&&Z.setGlobalState(T.clippingPlanes,N),ce(w,z,N),_t.updateMultisampleRenderTarget(gt),_t.updateRenderTargetMipmap(gt),ae.has("WEBGL_multisampled_render_to_texture")===!1){let yt=!1;for(let Wt=0,ye=_.length;Wt<ye;Wt++){let ge=_[Wt],{object:ue,geometry:Le,material:xt,group:je}=ge;if(xt.side===SA&&ue.layers.test(N.layers)){let Ae=xt.side;xt.side=Ue,xt.needsUpdate=!0,ht(ue,z,N,Le,xt,je),xt.side=Ae,xt.needsUpdate=!0,yt=!0}}yt===!0&&(_t.updateMultisampleRenderTarget(gt),_t.updateRenderTargetMipmap(gt))}T.setRenderTarget(dt,Bt,Qt),T.setClearColor(X,pt),Vt!==void 0&&(N.viewport=Vt),T.toneMapping=Ht}function ce(w,_,z){let N=_.isScene===!0?_.overrideMaterial:null;for(let Y=0,gt=w.length;Y<gt;Y++){let It=w[Y],{object:dt,geometry:Bt,group:Qt}=It,Ht=It.material;Ht.allowOverride===!0&&N!==null&&(Ht=N),dt.layers.test(z.layers)&&ht(dt,_,z,Bt,Ht,Qt)}}function ht(w,_,z,N,Y,gt){L!==null&&Y.isNodeMaterial&&L.setObject(w,Y),w.onBeforeRender(T,_,z,N,Y,gt),w.modelViewMatrix.multiplyMatrices(z.matrixWorldInverse,w.matrixWorld),w.normalMatrix.getNormalMatrix(w.modelViewMatrix),Y.onBeforeRender(T,_,z,N,w,gt),Y.transparent===!0&&Y.side===SA&&Y.forceSinglePass===!1?(Y.side=Ue,Y.needsUpdate=!0,T.renderBufferDirect(z,_,N,Y,w,gt),Y.side=hi,Y.needsUpdate=!0,T.renderBufferDirect(z,_,N,Y,w,gt),Y.side=SA):T.renderBufferDirect(z,_,N,Y,w,gt),w.onAfterRender(T,_,z,N,Y,gt)}function vt(w){let _=0;for(let z of w)z.texture!==null&&_++;return _}function ne(w,_,z){_.isScene!==!0&&(_=Ke);let N=Tt.get(w),Y=y.state.lights,gt=y.state.shadowsArray,It=Y.state.version,dt=$.getParameters(w,Y.state,gt,_,z,y.state.lightProbeGridArray),Bt=$.getProgramCacheKey(dt),Qt=N.programs;N.environment=w.isMeshStandardMaterial||w.isMeshLambertMaterial||w.isMeshPhongMaterial?_.environment:null,N.fog=_.fog;let Ht=w.isMeshStandardMaterial||w.isMeshLambertMaterial&&!w.envMap||w.isMeshPhongMaterial&&!w.envMap;N.envMap=C.get(w.envMap||N.environment,Ht),N.envMapRotation=N.environment!==null&&w.envMap===null?_.environmentRotation:w.envMapRotation,Qt===void 0&&(w.addEventListener("dispose",ee),Qt=new Map,N.programs=Qt,N.programVariants=new Map);let Vt=Qt.get(Bt);if(Vt!==void 0){if(N.currentProgram===Vt&&N.lightsStateVersion===It)return BA(w,dt),Vt}else dt.uniforms=$.getUniforms(w),L!==null&&w.isNodeMaterial&&L.build(w,z,dt),w.onBeforeCompile(dt,T),Vt=$.acquireProgram(dt,Bt),Qt.set(Bt,Vt),N.uniforms=dt.uniforms;let yt=N.uniforms;return(!w.isShaderMaterial&&!w.isRawShaderMaterial||w.clipping===!0)&&(yt.clippingPlanes=Z.uniform),BA(w,dt),N.needsLights=Bn(w),N.lightsStateVersion=It,N.needsLights&&(yt.ambientLightColor.value=Y.state.ambient,yt.lightProbe.value=Y.state.probe,yt.sunLights.value=Y.state.sun,yt.sunLightShadows.value=Y.state.sunShadow,yt.directionalLights.value=Y.state.directional,yt.directionalLightShadows.value=Y.state.directionalShadow,yt.spotLights.value=Y.state.spot,yt.spotLightShadows.value=Y.state.spotShadow,yt.rectAreaLights.value=Y.state.rectArea,yt.ltc_1.value=Y.state.rectAreaLTC1,yt.ltc_2.value=Y.state.rectAreaLTC2,yt.pointLights.value=Y.state.point,yt.pointLightShadows.value=Y.state.pointShadow,yt.hemisphereLights.value=Y.state.hemi,yt.sunShadowMatrix.value=Y.state.sunShadowMatrix,yt.sunShadowCascade.value=Y.state.sunShadowCascade,yt.directionalShadowMatrix.value=Y.state.directionalShadowMatrix,yt.spotLightMatrix.value=Y.state.spotLightMatrix,yt.spotLightMap.value=Y.state.spotLightMap,yt.pointShadowMatrix.value=Y.state.pointShadowMatrix),N.numLightProbeGrids=vt(y.state.lightProbeGridArray),N.currentProgram=Vt,N.uniformsList=null,Vt}function Me(w,_,z,N,Y){let gt=Tt.get(w),It=gt.currentProgram.id+","+N+","+Y,dt=gt.programVariants.get(It);return dt===void 0?(dt=ne(w,_,z),gt.programVariants.set(It,dt)):(gt.currentProgram=dt,gt.uniformsList=null,gt.outputColorSpace=N,gt.toneMapping=Y),dt}function Ne(w){if(w.uniformsList===null){let _=w.currentProgram.getUniforms();w.uniformsList=hn.seqWithValue(_.seq,w.uniforms)}return w.uniformsList}function BA(w,_){let z=Tt.get(w);z.outputColorSpace=_.outputColorSpace,z.batching=_.batching,z.batchingColor=_.batchingColor,z.instancing=_.instancing,z.instancingColor=_.instancingColor,z.instancingMorph=_.instancingMorph,z.skinning=_.skinning,z.morphTargets=_.morphTargets,z.morphNormals=_.morphNormals,z.morphColors=_.morphColors,z.morphTargetsCount=_.morphTargetsCount,z.numClippingPlanes=_.numClippingPlanes,z.numIntersection=_.numClipIntersection,z.vertexAlphas=_.vertexAlphas,z.vertexTangents=_.vertexTangents,z.toneMapping=_.toneMapping}function XA(w,_,z,N,Y){_.isScene!==!0&&(_=Ke),_t.resetTextureUnits();let gt=_.fog,It=N.isMeshStandardMaterial||N.isMeshLambertMaterial||N.isMeshPhongMaterial?_.environment:null,dt=nt===null?T.outputColorSpace:nt.isXRRenderTarget===!0?nt.texture.colorSpace:Xt.workingColorSpace,Bt=N.isMeshStandardMaterial||N.isMeshLambertMaterial&&!N.envMap||N.isMeshPhongMaterial&&!N.envMap,Qt=C.get(N.envMap||It,Bt),Ht=N.vertexColors===!0&&!!z.attributes.color&&z.attributes.color.itemSize===4,Vt=!!z.attributes.tangent&&(!!N.normalMap||N.anisotropy>0),yt=!!z.morphAttributes.position,Wt=!!z.morphAttributes.normal,ye=!!z.morphAttributes.color,ge=_A;N.toneMapped&&(nt===null||nt.isXRRenderTarget===!0)&&(ge=T.toneMapping);let ue=z.morphAttributes.position||z.morphAttributes.normal||z.morphAttributes.color,Le=ue!==void 0?ue.length:0,xt=Tt.get(N),je=y.state.lights;if(Zt===!0&&(pe===!0||w!==tt)){let ve=w===tt&&N.id===V;Z.setState(N,w,ve)}let Ae=!1,ui=!1;N.version===xt.__version?xt.needsLights&&xt.lightsStateVersion!==je.state.version||Y.isBatchedMesh&&xt.batching===!1||!Y.isBatchedMesh&&xt.batching===!0||Y.isBatchedMesh&&xt.batchingColor===!0&&Y._colorsTexture===null||Y.isBatchedMesh&&xt.batchingColor===!1&&Y._colorsTexture!==null||Y.isInstancedMesh&&xt.instancing===!1||!Y.isInstancedMesh&&xt.instancing===!0||Y.isSkinnedMesh&&xt.skinning===!1||!Y.isSkinnedMesh&&xt.skinning===!0||Y.isInstancedMesh&&xt.instancingColor===!0&&Y.instanceColor===null||Y.isInstancedMesh&&xt.instancingColor===!1&&Y.instanceColor!==null||Y.isInstancedMesh&&xt.instancingMorph===!0&&Y.morphTexture===null||Y.isInstancedMesh&&xt.instancingMorph===!1&&Y.morphTexture!==null||xt.envMap!==Qt||N.fog===!0&&xt.fog!==gt||xt.numClippingPlanes!==void 0&&(xt.numClippingPlanes!==Z.numPlanes||xt.numIntersection!==Z.numIntersection)||xt.vertexAlphas!==Ht||xt.vertexTangents!==Vt||xt.morphTargets!==yt||xt.morphNormals!==Wt||xt.morphColors!==ye||xt.morphTargetsCount!==Le||xt.numLightProbeGrids!==vt(y.state.lightProbeGridArray)?Ae=!0:(xt.outputColorSpace!==dt||xt.toneMapping!==ge)&&(ui=!0):(Ae=!0,xt.__version=N.version);let Ye=xt.currentProgram;(Ae===!0||ui===!0)&&(Ye=ui===!0?Me(N,_,Y,dt,ge):ne(N,_,Y),L&&N.isNodeMaterial&&L.onUpdateProgram(N,Ye,xt));let ps=!1,KA=!1,di=!1,$t=Ye.getUniforms(),be=xt.uniforms;if(ut.useProgram(Ye.program)&&(ps=!0,KA=!0,di=!0),N.id!==V&&(V=N.id,KA=!0),ps||tt!==w){ut.buffers.depth.getReversed()&&w.reversedDepth!==!0&&(w._reversedDepth=!0,w.updateProjectionMatrix()),$t.setValue(F,"projectionMatrix",w.projectionMatrix),$t.setValue(F,"viewMatrix",w.matrixWorldInverse);let _e=$t.map.cameraPosition;_e!==void 0&&_e.setValue(F,De.setFromMatrixPosition(w.matrixWorld)),fe.logarithmicDepthBuffer&&$t.setValue(F,"logDepthBufFC",2/(Math.log(w.far+1)/Math.LN2)),(N.isMeshPhongMaterial||N.isMeshToonMaterial||N.isMeshLambertMaterial||N.isMeshBasicMaterial||N.isMeshStandardMaterial||N.isShaderMaterial)&&$t.setValue(F,"isOrthographic",w.isOrthographicCamera===!0),tt!==w&&(tt=w,KA=!0,di=!0)}if(xt.needsLights&&(je.state.sunShadowMap.length>0&&$t.setValue(F,"sunShadowMap",je.state.sunShadowMap,_t),je.state.directionalShadowMap.length>0&&$t.setValue(F,"directionalShadowMap",je.state.directionalShadowMap,_t),je.state.spotShadowMap.length>0&&$t.setValue(F,"spotShadowMap",je.state.spotShadowMap,_t),je.state.pointShadowMap.length>0&&$t.setValue(F,"pointShadowMap",je.state.pointShadowMap,_t)),Y.isSkinnedMesh){$t.setOptional(F,Y,"bindMatrix"),$t.setOptional(F,Y,"bindMatrixInverse");let ve=Y.skeleton;ve&&(ve.boneTexture===null&&ve.computeBoneTexture(),$t.setValue(F,"boneTexture",ve.boneTexture,_t))}Y.isBatchedMesh&&($t.setOptional(F,Y,"batchingTexture"),$t.setValue(F,"batchingTexture",Y._matricesTexture,_t),$t.setOptional(F,Y,"batchingIdTexture"),$t.setValue(F,"batchingIdTexture",Y._indirectTexture,_t),$t.setOptional(F,Y,"batchingColorTexture"),Y._colorsTexture!==null&&$t.setValue(F,"batchingColorTexture",Y._colorsTexture,_t));let fA=z.morphAttributes;if((fA.position!==void 0||fA.normal!==void 0||fA.color!==void 0)&&q.update(Y,z,Ye),(KA||xt.receiveShadow!==Y.receiveShadow)&&(xt.receiveShadow=Y.receiveShadow,$t.setValue(F,"receiveShadow",Y.receiveShadow)),(N.isMeshStandardMaterial||N.isMeshLambertMaterial||N.isMeshPhongMaterial)&&N.envMap===null&&_.environment!==null&&(be.envMapIntensity.value=_.environmentIntensity),be.dfgLUT!==void 0&&(be.dfgLUT.value=Mp()),KA){if($t.setValue(F,"toneMappingExposure",T.toneMappingExposure),xt.needsLights&&gs(be,di),gt&&N.fog===!0&&ot.refreshFogUniforms(be,gt),ot.refreshMaterialUniforms(be,N,Mt,St,y.state.transmissionRenderTarget[w.id]),xt.needsLights&&xt.numLightProbeGrids>0){let ve=I,_e=0;for(let RA of y.state.lightProbeGridArray)RA.texture!==null&&(ve.textures[_e]=RA.texture,ve.min[_e]=RA.boundingBox.min,ve.max[_e]=RA.boundingBox.max,ve.resolution[_e]=RA.resolution,_e++);for(let RA in ve)ve[RA].length=_e;be.probesSH.value=ve.textures,be.probesMin.value=ve.min,be.probesMax.value=ve.max,be.probesResolution.value=ve.resolution}hn.upload(F,Ne(xt),be,_t)}if(N.isShaderMaterial&&N.uniformsNeedUpdate===!0&&(hn.upload(F,Ne(xt),be,_t),N.uniformsNeedUpdate=!1),N.isSpriteMaterial&&$t.setValue(F,"center",Y.center),$t.setValue(F,"modelViewMatrix",Y.modelViewMatrix),$t.setValue(F,"normalMatrix",Y.normalMatrix),$t.setValue(F,"modelMatrix",Y.matrixWorld),N.uniformsGroups!==void 0){let ve=N.uniformsGroups;for(let _e=0,RA=ve.length;_e<RA;_e++){let Fa=ve[_e];Dt.update(Fa,Ye),Dt.bind(Fa,Ye)}}return Ye}function gs(w,_){w.ambientLightColor.needsUpdate=_,w.lightProbe.needsUpdate=_,w.sunLights.needsUpdate=_,w.sunLightShadows.needsUpdate=_,w.directionalLights.needsUpdate=_,w.directionalLightShadows.needsUpdate=_,w.pointLights.needsUpdate=_,w.pointLightShadows.needsUpdate=_,w.spotLights.needsUpdate=_,w.spotLightShadows.needsUpdate=_,w.rectAreaLights.needsUpdate=_,w.hemisphereLights.needsUpdate=_}function Bn(w){return w.isMeshLambertMaterial||w.isMeshToonMaterial||w.isMeshPhongMaterial||w.isMeshStandardMaterial||w.isShadowMaterial||w.isShaderMaterial&&w.lights===!0}this.getActiveCubeFace=function(){return J},this.getActiveMipmapLevel=function(){return G},this.getRenderTarget=function(){return nt},this.setRenderTargetTextures=function(w,_,z){let N=Tt.get(w);N.__autoAllocateDepthBuffer=w.resolveDepthBuffer===!1,N.__autoAllocateDepthBuffer===!1&&(N.__useRenderToTexture=!1),Tt.get(w.texture).__webglTexture=_,Tt.get(w.depthTexture).__webglTexture=N.__autoAllocateDepthBuffer?void 0:z,N.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(w,_){let z=Tt.get(w);z.__webglFramebuffer=_,z.__useDefaultFramebuffer=_===void 0},this.setRenderTarget=function(w,_=0,z=0){nt=w,J=_,G=z;let N=null,Y=!1,gt=!1;if(w){let dt=Tt.get(w);if(dt.__useDefaultFramebuffer!==void 0){ut.bindFramebuffer(F.FRAMEBUFFER,dt.__webglFramebuffer),et.copy(w.viewport),Ct.copy(w.scissor),Ft=w.scissorTest,ut.viewport(et),ut.scissor(Ct),ut.setScissorTest(Ft),V=-1;return}else if(dt.__webglFramebuffer===void 0)_t.setupRenderTarget(w);else if(dt.__hasExternalTextures)_t.rebindTextures(w,Tt.get(w.texture).__webglTexture,Tt.get(w.depthTexture).__webglTexture);else if(w.depthBuffer){let Ht=w.depthTexture;if(dt.__boundDepthTexture!==Ht){if(Ht!==null&&Tt.has(Ht)&&(w.width!==Ht.image.width||w.height!==Ht.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");_t.setupDepthRenderbuffer(w)}}let Bt=w.texture;(Bt.isData3DTexture||Bt.isDataArrayTexture||Bt.isCompressedArrayTexture)&&(gt=!0);let Qt=Tt.get(w).__webglFramebuffer;w.isWebGLCubeRenderTarget?(Array.isArray(Qt[_])?N=Qt[_][z]:N=Qt[_],Y=!0):w.samples>0&&_t.useMultisampledRTT(w)===!1?N=Tt.get(w).__webglMultisampledFramebuffer:Array.isArray(Qt)?N=Qt[z]:N=Qt,et.copy(w.viewport),Ct.copy(w.scissor),Ft=w.scissorTest}else et.copy(bt).multiplyScalar(Mt).floor(),Ct.copy(te).multiplyScalar(Mt).floor(),Ft=Jt;if(z!==0&&(N=O),ut.bindFramebuffer(F.FRAMEBUFFER,N)&&ut.drawBuffers(w,N),ut.viewport(et),ut.scissor(Ct),ut.setScissorTest(Ft),Y){let dt=Tt.get(w.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_CUBE_MAP_POSITIVE_X+_,dt.__webglTexture,z)}else if(gt){let dt=_;for(let Bt=0;Bt<w.textures.length;Bt++){let Qt=Tt.get(w.textures[Bt]);F.framebufferTextureLayer(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0+Bt,Qt.__webglTexture,z,dt)}}else if(w!==null&&z!==0){let dt=Tt.get(w.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,dt.__webglTexture,z)}V=-1};function Ta(w){let _=Tt.get(w);return(_.__readFormat!==w.format||_.__readType!==w.type)&&(_.__readFormat=w.format,_.__readType=w.type,_.__formatReadable=fe.textureFormatReadable(w.format),_.__typeReadable=fe.textureTypeReadable(w.type)),_}this.readRenderTargetPixels=function(w,_,z,N,Y,gt,It,dt=0){if(!(w&&w.isWebGLRenderTarget)){Ut("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Bt=Tt.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&It!==void 0&&(Bt=Bt[It],Array.isArray(Bt)&&(Bt=Bt[0])),Bt){ut.bindFramebuffer(F.FRAMEBUFFER,Bt);try{let Qt=w.textures[dt],Ht=Qt.format,Vt=Qt.type;w.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+dt);let yt=Ta(Qt);if(yt.__formatReadable===!1){Ut("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(yt.__typeReadable===!1){Ut("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}_>=0&&_<=w.width-N&&z>=0&&z<=w.height-Y&&F.readPixels(_,z,N,Y,rt.convert(Ht),rt.convert(Vt),gt)}finally{let Qt=nt!==null?Tt.get(nt).__webglFramebuffer:null;ut.bindFramebuffer(F.FRAMEBUFFER,Qt)}}},this.readRenderTargetPixelsAsync=async function(w,_,z,N,Y,gt,It,dt=0){if(!(w&&w.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Bt=Tt.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&It!==void 0&&(Bt=Bt[It],Array.isArray(Bt)&&(Bt=Bt[0])),Bt)if(_>=0&&_<=w.width-N&&z>=0&&z<=w.height-Y){ut.bindFramebuffer(F.FRAMEBUFFER,Bt);let Qt=w.textures[dt],Ht=Qt.format,Vt=Qt.type;w.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+dt);let yt=Ta(Qt);if(yt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(yt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Wt=F.createBuffer();F.bindBuffer(F.PIXEL_PACK_BUFFER,Wt),F.bufferData(F.PIXEL_PACK_BUFFER,gt.byteLength,F.STREAM_READ),F.readPixels(_,z,N,Y,rt.convert(Ht),rt.convert(Vt),0),F.bindBuffer(F.PIXEL_PACK_BUFFER,null);let ye=nt!==null?Tt.get(nt).__webglFramebuffer:null;ut.bindFramebuffer(F.FRAMEBUFFER,ye);let ge=F.fenceSync(F.SYNC_GPU_COMMANDS_COMPLETE,0);return F.flush(),await Gc(F,ge,4),F.bindBuffer(F.PIXEL_PACK_BUFFER,Wt),F.getBufferSubData(F.PIXEL_PACK_BUFFER,0,gt),F.bindBuffer(F.PIXEL_PACK_BUFFER,null),F.deleteBuffer(Wt),F.deleteSync(ge),gt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(w,_=null,z=0){let N=Math.pow(2,-z),Y=Math.floor(w.image.width*N),gt=Math.floor(w.image.height*N),It=_!==null?_.x:0,dt=_!==null?_.y:0;_t.setTexture2D(w,0),F.copyTexSubImage2D(F.TEXTURE_2D,z,0,0,It,dt,Y,gt),ut.unbindTexture()},this.copyTextureToTexture=function(w,_,z=null,N=null,Y=0,gt=0){let It,dt,Bt,Qt,Ht,Vt,yt,Wt,ye,ge=w.isCompressedTexture?w.mipmaps[gt]:w.image;if(z!==null)It=z.max.x-z.min.x,dt=z.max.y-z.min.y,Bt=z.isBox3?z.max.z-z.min.z:1,Qt=z.min.x,Ht=z.min.y,Vt=z.isBox3?z.min.z:0;else{let $t=Math.pow(2,-Y);It=Math.floor(ge.width*$t),dt=Math.floor(ge.height*$t),w.isDataArrayTexture?Bt=ge.depth:w.isData3DTexture?Bt=Math.floor(ge.depth*$t):Bt=1,Qt=0,Ht=0,Vt=0}N!==null?(yt=N.x,Wt=N.y,ye=N.z):(yt=0,Wt=0,ye=0);let ue=rt.convert(_.format),Le=rt.convert(_.type),xt;_.isData3DTexture?(_t.setTexture3D(_,0),xt=F.TEXTURE_3D):_.isDataArrayTexture||_.isCompressedArrayTexture?(_t.setTexture2DArray(_,0),xt=F.TEXTURE_2D_ARRAY):(_t.setTexture2D(_,0),xt=F.TEXTURE_2D),ut.activeTexture(F.TEXTURE0),ut.pixelStorei(F.UNPACK_FLIP_Y_WEBGL,_.flipY),ut.pixelStorei(F.UNPACK_PREMULTIPLY_ALPHA_WEBGL,_.premultiplyAlpha),ut.pixelStorei(F.UNPACK_ALIGNMENT,_.unpackAlignment);let je=ut.getParameter(F.UNPACK_ROW_LENGTH),Ae=ut.getParameter(F.UNPACK_IMAGE_HEIGHT),ui=ut.getParameter(F.UNPACK_SKIP_PIXELS),Ye=ut.getParameter(F.UNPACK_SKIP_ROWS),ps=ut.getParameter(F.UNPACK_SKIP_IMAGES);ut.pixelStorei(F.UNPACK_ROW_LENGTH,ge.width),ut.pixelStorei(F.UNPACK_IMAGE_HEIGHT,ge.height),ut.pixelStorei(F.UNPACK_SKIP_PIXELS,Qt),ut.pixelStorei(F.UNPACK_SKIP_ROWS,Ht),ut.pixelStorei(F.UNPACK_SKIP_IMAGES,Vt);let KA=w.isDataArrayTexture||w.isData3DTexture,di=_.isDataArrayTexture||_.isData3DTexture;if(w.isDepthTexture){let $t=Tt.get(w),be=Tt.get(_),fA=Tt.get($t.__renderTarget),ve=Tt.get(be.__renderTarget);ut.bindFramebuffer(F.READ_FRAMEBUFFER,fA.__webglFramebuffer),ut.bindFramebuffer(F.DRAW_FRAMEBUFFER,ve.__webglFramebuffer);for(let _e=0;_e<Bt;_e++)KA&&(F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Tt.get(w).__webglTexture,Y,Vt+_e),F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Tt.get(_).__webglTexture,gt,ye+_e)),F.blitFramebuffer(Qt,Ht,Qt+It,Ht+dt,yt,Wt,yt+It,Wt+dt,F.DEPTH_BUFFER_BIT,F.NEAREST);ut.bindFramebuffer(F.READ_FRAMEBUFFER,null),ut.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else if(Y!==0||w.isRenderTargetTexture||Tt.has(w)){let $t=Tt.get(w),be=Tt.get(_);ut.bindFramebuffer(F.READ_FRAMEBUFFER,S),ut.bindFramebuffer(F.DRAW_FRAMEBUFFER,j);for(let fA=0;fA<Bt;fA++)KA?F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,$t.__webglTexture,Y,Vt+fA):F.framebufferTexture2D(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,$t.__webglTexture,Y),di?F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,be.__webglTexture,gt,ye+fA):F.framebufferTexture2D(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,be.__webglTexture,gt),Y!==0?F.blitFramebuffer(Qt,Ht,Qt+It,Ht+dt,yt,Wt,yt+It,Wt+dt,F.COLOR_BUFFER_BIT,F.NEAREST):di?F.copyTexSubImage3D(xt,gt,yt,Wt,ye+fA,Qt,Ht,It,dt):F.copyTexSubImage2D(xt,gt,yt,Wt,Qt,Ht,It,dt);ut.bindFramebuffer(F.READ_FRAMEBUFFER,null),ut.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else di?w.isDataTexture||w.isData3DTexture?F.texSubImage3D(xt,gt,yt,Wt,ye,It,dt,Bt,ue,Le,ge.data):_.isCompressedArrayTexture?F.compressedTexSubImage3D(xt,gt,yt,Wt,ye,It,dt,Bt,ue,ge.data):F.texSubImage3D(xt,gt,yt,Wt,ye,It,dt,Bt,ue,Le,ge):w.isDataTexture?F.texSubImage2D(F.TEXTURE_2D,gt,yt,Wt,It,dt,ue,Le,ge.data):w.isCompressedTexture?F.compressedTexSubImage2D(F.TEXTURE_2D,gt,yt,Wt,ge.width,ge.height,ue,ge.data):F.texSubImage2D(F.TEXTURE_2D,gt,yt,Wt,It,dt,ue,Le,ge);ut.pixelStorei(F.UNPACK_ROW_LENGTH,je),ut.pixelStorei(F.UNPACK_IMAGE_HEIGHT,Ae),ut.pixelStorei(F.UNPACK_SKIP_PIXELS,ui),ut.pixelStorei(F.UNPACK_SKIP_ROWS,Ye),ut.pixelStorei(F.UNPACK_SKIP_IMAGES,ps),gt===0&&_.generateMipmaps===!0&&_.mipmapsAutoUpdate===!0&&F.generateMipmap(xt),ut.unbindTexture()},this.initRenderTarget=function(w){Tt.get(w).__webglFramebuffer===void 0&&_t.setupRenderTarget(w)},this.initTexture=function(w){w.isCubeTexture?_t.setTextureCube(w,0):w.isData3DTexture?_t.setTexture3D(w,0):w.isDataArrayTexture||w.isCompressedArrayTexture?_t.setTexture2DArray(w,0):_t.setTexture2D(w,0),ut.unbindTexture()},this.resetState=function(){J=0,G=0,nt=null,ut.reset(),at.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return aA}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=Xt._getDrawingBufferColorSpace(t),e.unpackColorSpace=Xt._getUnpackColorSpace()}};var as=new H;function hA(i,t,e,A,n,s){let r=2*Math.PI*n/4,o=Math.max(s-2*n,0),c=Math.PI/4;as.copy(t),as[A]=0,as.normalize();let a=.5*r/(r+o),l=1-as.angleTo(i)/c;return Math.sign(as[e])===1?l*a:o/(r+o)+a+a*(1-l)}var Pi=class i extends xA{constructor(t=1,e=1,A=1,n=2,s=.1){let r=n*2+1;if(s=Math.min(t/2,e/2,A/2,s),super(1,1,1,r,r,r),this.type="RoundedBoxGeometry",this.parameters={width:t,height:e,depth:A,segments:n,radius:s},r===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let c=new H,a=new H,l=new H(t,e,A).divideScalar(2).subScalar(s),f=this.attributes.position.array,h=this.attributes.normal.array,u=this.attributes.uv.array,m=f.length/6,B=new H,g=.5/r;for(let d=0,E=0;d<f.length;d+=3,E+=2)switch(c.fromArray(f,d),a.copy(c),a.x-=Math.sign(a.x)*g,a.y-=Math.sign(a.y)*g,a.z-=Math.sign(a.z)*g,a.normalize(),f[d+0]=l.x*Math.sign(c.x)+a.x*s,f[d+1]=l.y*Math.sign(c.y)+a.y*s,f[d+2]=l.z*Math.sign(c.z)+a.z*s,h[d+0]=a.x,h[d+1]=a.y,h[d+2]=a.z,Math.floor(d/m)){case 0:B.set(1,0,0),u[E+0]=hA(B,a,"z","y",s,A),u[E+1]=1-hA(B,a,"y","z",s,e);break;case 1:B.set(-1,0,0),u[E+0]=1-hA(B,a,"z","y",s,A),u[E+1]=1-hA(B,a,"y","z",s,e);break;case 2:B.set(0,1,0),u[E+0]=1-hA(B,a,"x","z",s,t),u[E+1]=hA(B,a,"z","x",s,A);break;case 3:B.set(0,-1,0),u[E+0]=1-hA(B,a,"x","z",s,t),u[E+1]=1-hA(B,a,"z","x",s,A);break;case 4:B.set(0,0,1),u[E+0]=1-hA(B,a,"x","y",s,t),u[E+1]=1-hA(B,a,"y","x",s,e);break;case 5:B.set(0,0,-1),u[E+0]=hA(B,a,"x","y",s,t),u[E+1]=1-hA(B,a,"y","x",s,e);break}}static fromJSON(t){return new i(t.width,t.height,t.depth,t.segments,t.radius)}};var oo=class extends Ei{constructor(){super(),this.name="RoomEnvironment",this.position.y=-3.5;let t=new xA;t.deleteAttribute("uv");let e=new PA({side:Ue}),A=new PA,n=new kn(16777215,900,28,2);n.position.set(.418,16.199,.3),this.add(n);let s=new de(t,e);s.position.set(-.757,13.219,.717),s.scale.set(31.713,28.305,28.591),this.add(s);let r=new si(t,A,6),o=new Re;o.position.set(-10.906,2.009,1.846),o.rotation.set(0,-.195,0),o.scale.set(2.328,7.905,4.651),o.updateMatrix(),r.setMatrixAt(0,o.matrix),o.position.set(-5.607,-.754,-.758),o.rotation.set(0,.994,0),o.scale.set(1.97,1.534,3.955),o.updateMatrix(),r.setMatrixAt(1,o.matrix),o.position.set(6.167,.857,7.803),o.rotation.set(0,.561,0),o.scale.set(3.927,6.285,3.687),o.updateMatrix(),r.setMatrixAt(2,o.matrix),o.position.set(-2.017,.018,6.124),o.rotation.set(0,.333,0),o.scale.set(2.002,4.566,2.064),o.updateMatrix(),r.setMatrixAt(3,o.matrix),o.position.set(2.291,-.756,-2.621),o.rotation.set(0,-.286,0),o.scale.set(1.546,1.552,1.496),o.updateMatrix(),r.setMatrixAt(4,o.matrix),o.position.set(-2.193,-.369,-5.547),o.rotation.set(0,.516,0),o.scale.set(3.875,3.487,2.986),o.updateMatrix(),r.setMatrixAt(5,o.matrix),this.add(r);let c=new de(t,dn(50));c.position.set(-16.116,14.37,8.208),c.scale.set(.1,2.428,2.739),this.add(c);let a=new de(t,dn(50));a.position.set(-16.109,18.021,-8.207),a.scale.set(.1,2.425,2.751),this.add(a);let l=new de(t,dn(17));l.position.set(14.904,12.198,-1.832),l.scale.set(.15,4.265,6.331),this.add(l);let f=new de(t,dn(43));f.position.set(-.462,8.89,14.52),f.scale.set(4.38,5.441,.088),this.add(f);let h=new de(t,dn(20));h.position.set(3.235,11.486,-12.541),h.scale.set(2.5,2,.1),this.add(h);let u=new de(t,dn(100));u.position.set(0,20,0),u.scale.set(1,.1,1),this.add(u)}dispose(){let t=new Set;this.traverse(e=>{e.isMesh&&(t.add(e.geometry),t.add(e.material))});for(let e of t)e.dispose()}};function dn(i){return new Yn({color:0,emissive:16777215,emissiveIntensity:i})}var Dl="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",Ql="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AOEA9ABWAAIAWwADAAQACgBeAAsADAASABQAFwAaAB4AJQAtAC4AYAAvADMANgA+AD8AQwBEAEkAwwBsAG0AcADIAHIAzQBzAHQAfQCAAIMAhgCKAJEAmQCaAJsAngCiAKYArgCvALMAtAC5AFkAVwBaAFgAXQAIAAYABwAQAA4AJAArACkALAAqADwAOAA5AEUAxgDEAMcAxQBvAMsAyQDKAHsAeACQAJcAlQCYAJYArACoAKkAtQBcAG4AXwDOABEAfAAWAIIAGACEABkAhQAhAI0AIgCOAGEAnABiAJ0AMACfADEAoAA0AKMAPQCtAEYASgC6ADoAqgA7AKsAIwCPABUAgQAdAIkAQgCyAEAAsABBALEACQDMAEcAtwBIALgAAAH1AF4CzP/4AlMAJgLBABwCKAAmAigAJgIoACYCKAAmAigAJgIoACYCCgAfAvwAHAFWACgBVgAkAVYAKAFWACgBVgAnAVYAJAFT/8cBTwAUAo8AHAKPABwCjwAcAiEAHAIhABwCIQAcA1kAGANZABgDWQAYA1kAGALfABQC3wAUAt8AFALfABQC3wAUAt8AFALfABQC/gAxAv4AMQL+ADEC/gAxAv4AMQL+ADEC/gAxAv4AMQIpAB8C/gAxAgMASQIDAEkCAwBJAgMASQKDACgCgwAoAoMAKAK/AB0CvwAdAr8AHQK/AB0CvwAdAr8AHQK/AB0CvwAdApQAAgOPAAIDjwACA48AAgOPAAIChwACAmsAAgJrAAICawACAmsAAgJrAAICXQA4Al0AOAFPABQCKAAmAVYAKAL+ADECvwAdAVYAKAFPABQC3wAUAv4AMQIDAEkCXQA4Asz/+ALM//gCzP/4Asz/+ALM//gCqQAxAqkAMQKpADEC2wAxAtsAMQK6ACYCugAmAroAJgLM//gCqQAxAv4AMQJdACYCXQAmAl0AJgSHACgEGAAoAaUAKAIEAAUBqQAgAakAIAGpACAB/gAgAaIAIAExABQB/f//AQcAEAEHABABBwAAAQcAAAEHABABBwAEAQcAEAEHABABBwAQAQcAAQEHAAEBBwABAev//wHr//8B6///AQwADgEMAA4BDAAOAwkABQMJAAUDCQAFAwkABQIOAAUCDgAFAg4ABQIOAAUCDgAFAg4ABQIOAAUB6QAgAekAIAHpACAB6QAgAekAIAHpACAB6QAgAekAIAIB//oB9gAgAXsABQF7AAUBewAFAVEAKgFRACoBUQAqAVEAKgFQABcBUAAXAVAAFwFQABAB+QAJAfkACQH5AAkB+QAJAfkACQH5AAkB+QAJAfkACQG4/+8Crf/vAq3/7wKt/+8Crf/vAbgAAQGr/9kBq//ZAav/2QGr/9kBq//ZAZUAHwGVAB8BBwABAaIAIAEHABAB6QAgAfkACQEHABABBwABAfYAIAGlACgBpQAoAaUAKAGlACgBpQAoAaIAIAGiACABogAgAaIAIAGiACABwwAZAcMAGQGlACgDPgAUAl0AFARqABQDiAAUBGkAFANlABQDbQAUBFcAFANjABQDoQAUAz0AFAJCABQDLAAUAnUAFAI6ABQCNwAUA3sAGQHdABoBkgAgAYoAGwHIABcBmQA4AdEAJQGtAAwB6QAlAdEAGgH1ACUBhwAiAbsAFgGzACMB2gAMAcIALwHvADcBrQATAe8AJQHpACUBTAAoAesAIAHrAEoB6wAzAesATAHrACYB6wBGAesANwHrAEIB6wAlAesALQHrACEB6wBYAesAYQHrAC4B6wBoAesANwHrAC8B6wAhAesALQHrAHgBKQASAQYAGAD9ABMA+wAUAQ8ACAEGABgBFAAVAPIAFQEUABMBFAASASkAEgEGABgA/QATAPsAFAEPAAgBBgAYARQAFQDyABUBFAATARQAEgDqAAAAzwAsAN4AJADPACwBQwAbAJYAGwLMAEEBjgAdAAAAFAAWADkAOgAOAAcAAAABAAAACgFSAigAA0RGTFQBMGN5cmwBMGxhdG4AFAEgAApBWkUgAQZDUlQgAPBIVU4gANpLQVogAMRNT0wgAK5OTEQgAJhQTEsgAIJST00gAGxUQVQgAFZUUksgAEAAAP//AAgAAAABAAIAAwAEAA4ADwAQAAD//wAIAAAAAQACAAMABAANAA8AEAAA//8ACAAAAAEAAgADAAQADAAPABAAAP//AAgAAAABAAIAAwAEAAsADwAQAAD//wAIAAAAAQACAAMABAAKAA8AEAAA//8ACAAAAAEAAgADAAQACQAPABAAAP//AAgAAAABAAIAAwAEAAgADwAQAAD//wAIAAAAAQACAAMABAAHAA8AEAAA//8ACAAAAAEAAgADAAQABgAPABAAAP//AAgAAAABAAIAAwAEAAUADwAQAAQAAAAA//8ABwAAAAEAAgADAAQADwAQABFjYWx0AMxjY21wAMJkbm9tALxsaWdhALZsbnVtALBsb2NsAKpsb2NsAKRsb2NsAJ5sb2NsAJhsb2NsAJJsb2NsAIxsb2NsAIZsb2NsAIBsb2NsAHpsb2NsAHRudW1yAG50bnVtAGgAAAABABEAAAABAA4AAAABAAgAAAABAAcAAAABAAkAAAABAA0AAAABAAwAAAABAAoAAAABAAYAAAABAAsAAAABAAUAAAABAAQAAAABABAAAAABABgAAAABAA8AAAADAAAAAQACAAAAAwASABQAFgAZBkoFJgTeBNAEvAS8BLwEvAS8BKIEogRkBEIEHAPqA8gDpgNeAZgBfgFaAUwBDgEAADQABAAAAAEACAABALoAAwCoABYADAABAAQA4AACAM0AEACKAIIAegByAGoAYgBaAFIATABGAEAAOgA0AC4AKAAiAN8AAgCDAN4AAgB0AN0AAgCiANwAAgCAANsAAgB9ANoAAgBzANEAAgByANAAAgBsANkAAwByAKIA2AADAHIAgwDXAAMAcgCAANYAAwByAH0A1QADAHIAdADUAAMAcgBzANMAAwByAHIA0gADAHIAbAACAAwABgBqAAIAcwBpAAIAMwABAAMAMwByAM0AAQAAAAEACAABABj/+gAGAAAAAQAIAAEACgACACQAEgABAAIAUQDBAAEABAABAHgAAQAAAAEAAAAXAAEABAABAA4AAQAAAAEAAAAXAAEAAAABAAgAAQAgAAYABgAAAAEACAADAAAAAQASAAEAEgABAAAAFQABAAMAYABhAGIAAQAAAAEACAACAAoAAgBlAMIAAQACAC4AmgAGAAAADwGmAYwBcgFYAT4BJAEKAPAA2ADAAKIAiABuAEYAJAADAAAAAQBEAAEAEgABAAAAEwABAAYAmwCmAKgArgCvALAAAwAAAAEAIgABABIAAQAAABMAAQAGAJEAlQDDAMQAyADJAAEAAQCaAAMAAAABAVIAAQASAAEAAAATAAEAAgBgAJsAAwAAAAEBOAABABIAAQAAABMAAQACAEAAsAADAAAAAQEeAAEAEgABAAAAEwABAAQAPgA/AK4ArwADAAAAAQEAAAEAEgABAAAAEwABAAEARQADAAAAAQDoAAEAEgABAAAAEwABAAEARAADAAAAAQDQAAEAEgABAAAAEwABAAIAKQCVAAMAAAABALYAAQASAAEAAAATAAEAAgAlAJEAAwAAAAEAnAABABIAAQAAABMAAQACAAYAyQADAAAAAQCCAAEAEgABAAAAEwABAAIABADIAAMAAAABAGgAAQASAAEAAAATAAEAAgBXAMQAAwAAAAEATgABABIAAQAAABMAAQACAFYAwwADAAAAAQA0AAEAEgABAAAAEwABAAIAOACoAAMAAAABABoAAQASAAEAAAATAAEAAgA2AKYAAQABAC4AAQAAAAEACAACADAAFQD/AQABAQECAQMBBAEFAQYBBwD1APYA9wD4APkA+gD7APwA/QD+AQgBIAACAAIA4QD0AAABHgEeABQAAQAAAAEACAACAF4ACgDqAOwA7QDuAO8A8ADxAPIA8wDrAAEAAAABAAgAAgA8AAoBCQELAQwBDQEOAQ8BEAERARIBCgABAAAAAQAIAAIAGgAKARMBFQEWARcBGAEZARoBGwEcARQAAgACAOEA6QAAAPQA9AAJAAEAAAABAAgAAgAQAAUAUgBTAFQAVQBkAAEABQAhACkAMABKAFwAAQAAAAEACAACAA4ABABQAFEAwADBAAEABAAMABIAdAB9AAEAAAABAAgAAgAcAAsATABNAE4ATwBjAL0AvgC/AM8AvAEqAAEACwAGAA4AKQA4AFcAeACVAKgAxADJAScAAQAAAAEACAABAAYAAQABAAQAMQA0AKAAowABAAAAAQAIAAEABgAGAAEAAQB0AAEAAAABAAgAAQBGAAEABgAAAAIAJAAKAAMAAAABADYAAgAUACwAAQAAAAMAAQABASkAAwAAAAEAHAABABIAAQAAAAMAAgABASUBKAAAAAEAAgB0AH0ABAAAAAEACAABAPoADwDwAOYA1ADCAKgAngCUAIoAgABuAFwAQgA4AC4AJAABAAQAcQACASgAAQAEAGsAAgEoAAEABACnAAIBKAADABQADgAIAJQAAgEoAJIAAgEmAJMAAgEnAAIADAAGAIsAAgEmAIwAAgEnAAIADAAGAIcAAgEmAIgAAgEnAAEABAB2AAIBKAABAAQAdwACASgAAQAEAAEAAgEoAAEABAA3AAIBKAADABQADgAIACgAAgEoACYAAgEmACcAAgEnAAIADAAGAB8AAgEmACAAAgEnAAIADAAGABsAAgEmABwAAgEnAAEABAANAAIBKAAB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AGwAbwA8AHEAcQBAAHMAcwBBAHkAeQBCAIAAggBDAIYAigBGAI0AkQBLAJkAngBQAKAAoQBWAKYApgBYAK4AsgBZALQAuABeALwAvABjAMMAwwBkAMgAzgBlANAA0ABsANIA0gBtANQA1ABuANcA1wBvANoA2gBwANwA3ABxAOAA4QByAR4BIgB0AAIARAABAAEABQAlACwAAgAuAC4AAgAvADIAEQAzADUADgA2AD0AAwA+AEIADQBDAEMAFQBEAEgADABJAEkAGQBOAE4AAgBPAE8AAwBTAFMAAgBWAFoABQBbAF8AAgBjAGMABQBkAGUAAgBpAGoADgBrAGsABgBsAGwACgBtAG0ABwBuAG8AAQBwAHAABwBxAHEAAQBzAHMACgB0AHQAFwB1AHUABAB4AHgAFwB5AHkAGwB9AH0AHACAAIUACgCGAIoABACRAJEABwCSAJgAAQCZAJkABACaAJoABwCbAJsABACeAJ4AFACgAKEAFACiAKIABACmAKYABACoAKgABACuALIACwCzALMABAC0ALQAHQC1ALgAEgC5ALkABAC8ALwAAQC9AL0AFwC+AL4AAQDAAMAAFwDBAMEAHADCAMIABwDDAMMAEADEAMcABgDIAMgABwDJAMwAAQDNAM4ADwDPAM8ABgDgAOAADwDhAOEAFgDjAOMAGADkAOQAGgDlAOUAGADnAOcAGAEeASAAEwEhASEACAEiASIACQACADYAAQABAAIAAgACABwACgAKAB0AEgATABQAFAAWAAkAFwAZAAoALQAtABoAMwA1ABAANgA9AAEAPgBCAA4AQwBDABkARABIAA0ATwBPAAEAUQBRABQAVgBaAAIAYABiAA8AYwBjAAIAaQBpABAAagBqAAQAbABsAAMAbQBtABIAbgBvAAcAcQBxAAcAcwBzAAQAeQB5ABsAgACCAAgAhgCKAAQAjQCQAAQAkQCRAAMAmQCZAAMAmgCaAB4AmwCdABYAngCeABgAoAChABgApgCmAAwArgCyAAsAtAC0AAsAtQC4ABMAvAC8AAcAwwDDAAwAyADIABIAyQDMAAcAzQDOABEA0ADQAAMA0gDSAAMA1ADUAAQA1wDXAAgA2gDaAAQA3ADcAAgA4ADgABEA4QDhABUBHgEgABcBIQEhAAUBIgEiAAYAAQAMAAQAAAABABIAAQABAHkAAQEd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",Pl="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";var Bp=[256,340],wA=8,ls=5,bA="#a80f1f",Ti="#0b5533",Si="#123a7c",_i="#161c22",Xe=Math.PI*2;function gn(i){return()=>{i|=0,i=i+1831565813|0;let t=Math.imul(i^i>>>15,1|i);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}}function Ep(i,t,e,A,n,s){i.save(),i.translate(t,e),i.fillStyle=n,i.beginPath(),i.arc(0,0,A,0,Xe),i.fill(),i.globalCompositeOperation="destination-out",i.lineWidth=A*.1,i.beginPath(),i.arc(0,0,A*.8,0,Xe),i.stroke();let r=A>50?16:8;for(let o=0;o<r;o++)i.save(),i.rotate(o*Xe/r),i.beginPath(),i.ellipse(0,-A*.56,A*(r>8?.07:.12),A*.15,0,0,Xe),i.fill(),i.restore();i.beginPath(),i.arc(0,0,A*.34,0,Xe),i.fill(),i.globalCompositeOperation="source-over",i.fillStyle=s,i.beginPath(),i.arc(0,0,A*.25,0,Xe),i.fill(),i.restore()}function vp(i,t,e,A,n,s=0){i.save(),i.translate(t,e),i.rotate(s),i.fillStyle=n;let r=A*.2;for(let o of[-1,1])i.beginPath(),i.moveTo(-r*.5,o*2),i.quadraticCurveTo(-r*.36,o*A*.25,-r*.58,o*A*.5),i.lineTo(r*.58,o*A*.5),i.quadraticCurveTo(r*.36,o*A*.25,r*.5,o*2),i.fill();i.beginPath(),i.ellipse(0,0,r*.72,r*.22,0,0,Xe),i.fill(),i.globalCompositeOperation="destination-out",i.fillRect(-r*.09,-A*.42,r*.18,A*.3),i.fillRect(-r*.09,A*.12,r*.18,A*.3),i.restore()}function Cp(i,t,e){i.beginPath(),i.moveTo(0,0),i.bezierCurveTo(-e,-t*.3,-e*.95,-t*.95,-e*.18,-t),i.quadraticCurveTo(0,-t*.9,e*.18,-t),i.bezierCurveTo(e*.95,-t*.95,e,-t*.3,0,0),i.closePath()}function cs(i,t,e,A,n,s=1,r){let o=gn(s);i.save(),i.translate(t,e),i.rotate(o()*Xe);for(let[c,a,l,f]of[[9,1,.42,0],[8,.8,.37,1],[7,.6,.3,2],[6,.4,.22,3]])for(let h=0;h<c;h++){i.save(),i.rotate((h+(o()-.5)*.35+f*.4)*Xe/c);let u=A*a*(.92+o()*.16);if(Cp(i,u,A*l),!r){let m=i.createLinearGradient(0,0,0,-u);m.addColorStop(0,n[2]),m.addColorStop(.55,n[1]),m.addColorStop(1,n[0]),i.fillStyle=m,i.fill()}i.lineWidth=Math.max(1,A*.014),i.strokeStyle=n[3],i.stroke(),i.lineWidth=Math.max(.6,A*.007);for(let m of[-.34,0,.34])i.beginPath(),i.moveTo(0,-u*.25),i.quadraticCurveTo(m*A*l*.9,-u*.55,m*A*l*1.15,-u*.83),i.stroke();i.restore()}i.fillStyle=n[4];for(let c=0;c<14;c++){let a=o()*Xe,l=A*.13*Math.sqrt(o());i.beginPath(),i.arc(Math.cos(a)*l,Math.sin(a)*l,A*.026,0,Xe),i.fill()}i.restore()}function Da(i,t,e,A,n,s,r){i.save(),i.translate(t,e),i.rotate(n),i.beginPath(),i.moveTo(0,0),i.bezierCurveTo(A*.22,-A*.3,A*.7,-A*.3,A,0),i.bezierCurveTo(A*.7,A*.2,A*.25,A*.24,0,0),s&&(i.fillStyle=s,i.fill()),i.strokeStyle=r,i.lineWidth=Math.max(1,A*.018),i.stroke(),i.beginPath(),i.moveTo(0,0),i.quadraticCurveTo(A*.5,-A*.06,A*.95,0);for(let o=1;o<6;o++){let c=o/6.5;i.moveTo(A*c,-A*.03),i.lineTo(A*(c+.13),-A*.17*(1-c*.6)),i.moveTo(A*c,-A*.02),i.lineTo(A*(c+.13),A*.12*(1-c*.6))}i.stroke(),i.restore()}function Ip(i){i.save(),i.translate(128,182),i.fillStyle=Ti,i.beginPath(),i.moveTo(-52,8),i.bezierCurveTo(-46,-46,30,-52,58,-8),i.bezierCurveTo(40,38,-20,44,-52,8),i.fill();for(let t=0;t<6;t++)i.save(),i.translate(38,2),i.rotate(.12+t*.2),i.fillStyle=t%2?Si:Ti,i.beginPath(),i.ellipse(36,0,40,8,0,0,Xe),i.fill(),i.fillStyle=bA,i.beginPath(),i.arc(68,0,6,0,Xe),i.fill(),i.restore();i.strokeStyle=Ti,i.lineWidth=15,i.lineCap="round",i.beginPath(),i.moveTo(-38,-4),i.bezierCurveTo(-88,-34,-22,-76,-46,-116),i.stroke(),i.fillStyle=bA,i.beginPath(),i.arc(-46,-122,14,0,Xe),i.fill(),i.fillStyle=_i,i.beginPath(),i.moveTo(-56,-128),i.lineTo(-98,-112),i.lineTo(-54,-114),i.fill(),i.globalCompositeOperation="destination-out",i.lineWidth=4;for(let t=0;t<4;t++)i.beginPath(),i.arc(-18+t*16,-16,24,.5,1.9),i.stroke();i.beginPath(),i.arc(-48,-124,3.5,0,Xe),i.fill(),i.globalCompositeOperation="source-over",i.strokeStyle=_i,i.lineWidth=5,i.beginPath(),i.moveTo(-6,34),i.lineTo(-10,92),i.lineTo(-28,98),i.moveTo(-10,92),i.lineTo(10,98),i.moveTo(14,32),i.lineTo(20,84),i.stroke(),i.restore()}var Sl={1:[[0,0]],2:[[0,-1],[0,1]],3:[[-1,-1],[0,0],[1,1]],4:[[-.8,-1],[.8,-1],[-.8,1],[.8,1]],5:[[-.9,-1],[.9,-1],[0,0],[-.9,1],[.9,1]],6:[[-.75,-1],[.75,-1],[-.75,.1],[.75,.1],[-.75,1.05],[.75,1.05]],7:[[-.95,-1.2],[0,-.9],[.95,-.6],[-.7,.25],[.7,.25],[-.7,1.15],[.7,1.15]],8:[[-.7,-1.2],[.7,-1.2],[-.7,-.4],[.7,-.4],[-.7,.4],[.7,.4],[-.7,1.2],[.7,1.2]],9:[-1,0,1].flatMap(i=>[-1,0,1].map(t=>[t,i]))},yp=39;function _l(){let[i,t]=Bp,e=document.createElement("canvas");e.width=i*wA,e.height=t*ls;let A=e.getContext("2d");for(let n=0;n<yp;n++){let s=document.createElement("canvas");s.width=i,s.height=t;let r=s.getContext("2d");r.textAlign="center",r.textBaseline="middle";let o=(a,l)=>{r.fillStyle=l,r.font="700 54px MjDigit",r.fillText(a,32,38)},c=(a,l,f,h,u)=>{r.fillStyle=u,r.font=`900 ${h}px MjCjk`,r.fillText(a,l,f)};if(n<9){let a=n+1,l=a===1?88:a===2?56:a<6?44:a===9?33:a>6?31:38,f=a===9?72:a===7?66:60,h=a===8?84:a===7?86:a===6?88:a===9?92:86;Sl[a].forEach(([u,m],B)=>Ep(r,128+u*f,176+m*(a===8?h*.95:h),l,[Si,Ti,bA][a===1?0:(B+a)%3],a===1?bA:[bA,Si,Ti][(B+a)%3])),a>1&&a<9?o(a,_i):a===9&&(r.fillStyle=_i)}else if(n<18){let a=n-8;if(a===1)Ip(r);else{let l=a<4?118:a<7?104:a===9?82:74,f=a<5?50:a===9?62:58,h=a===9?92:a===8||a===7?78:76;Sl[a].forEach(([u,m],B)=>vp(r,128+u*f,182+m*h,l,a===5&&B===2||a===9&&B%3===1||a===7&&B===1?bA:B%2?Si:Ti))}o(a,_i)}else if(n<27){let a=n-17;c("\u4E00\u4E8C\u4E09\u56DB\u4E94\u516D\u4E03\u516B\u4E5D"[a-1],134,112,118,_i),c("\u842C",128,246,132,bA),o(a,bA)}else if(n<31){let a=n-27;c("\u6771\u5357\u897F\u5317"[a],128,196,168,_i),r.fillStyle=Si,r.font="700 62px MjDigit",r.fillText("ESWN"[a],46,52)}else if(n===31)c("\u4E2D",128,172,214,bA);else if(n===32)c("\u767C",128,172,204,Ti);else if(n===33){r.strokeStyle=Si,r.lineWidth=12,r.strokeRect(38,44,180,252),r.lineWidth=4,r.strokeRect(58,64,140,212);for(let[a,l]of[[58,64],[198,64],[58,276],[198,276]])r.fillStyle=Si,r.save(),r.translate(a,l),r.rotate(.785),r.fillRect(-13,-13,26,26),r.restore()}else if(n<38){let a=n-34,l=[["#f2b3bd","#d9566f","#a51e3c","#7d1830","#e7b54a"],["#f7ddb0","#e9a24e","#b85d1d","#8c4414","#8c2a1d"],["#c5cdee","#6d80c8","#33458f","#26346e","#e7b54a"],["#f0c3e0","#b965a4","#7c2e6b","#5b1f4e","#e7b54a"]][a];Da(r,118,214,100,.75,"#3f8a5f","#1c5137"),Da(r,126,214,96,2.45,"#3f8a5f","#1c5137"),r.strokeStyle="#1c5137",r.lineWidth=7,r.beginPath(),r.moveTo(126,190),r.quadraticCurveTo(140,260,122,316),r.stroke(),cs(r,128,146,92,l,a+3),o(a+1,l[2])}else cs(r,128,128,84,["#f1cf7c","#d99a2b","#a1291f","#7a1c16","#fff3cf"],11),r.fillStyle=bA,r.font="700 70px MjLatin",r.fillText("JOKER",128,272,226);A.drawImage(s,n%wA*i,(n/wA|0)*t)}return e}var ao={peacock:{name:"Peacock",base:["#11646b","#0a474e"],a:"#2f8a8c",b:"#17737a",line:"#58aba6",gold:"#d8b46a",back:"#1f7a5c"},porcelain:{name:"Porcelain",base:["#f0eee6","#dfe3e4"],a:"#8ba6cf",b:"#c3d0e4",line:"#40639f",gold:"#40639f",back:"#2c4f8f"},blush:{name:"Blush",base:["#eebfb9","#dda39f"],a:"#f9dcd4",b:"#f0c8c0",line:"#b45f66",gold:"#8f3a48",back:"#a8324a"}};function Tl(i,t=1536){let e=ao[i],A=document.createElement("canvas"),n=Math.round(t*1.18);A.width=t,A.height=n;let s=A.getContext("2d"),r=gn(41),o=s.createRadialGradient(t/2,n*.48,t*.1,t/2,n/2,t*.85);o.addColorStop(0,e.base[0]),o.addColorStop(1,e.base[1]),s.fillStyle=o,s.fillRect(0,0,t,n);let c=(h,u,m,B,g,d)=>{s.save(),s.strokeStyle=e.a,s.lineCap="round";let E=h,Q=u;for(let I=0;I<10;I++){m+=(r()-.5)*.5;let x=E+Math.cos(m)*B/10,y=Q+Math.sin(m)*B/10;s.lineWidth=g*(1-I/13),s.beginPath(),s.moveTo(E,Q),s.lineTo(x,y),s.stroke(),E=x,Q=y,I%2===1&&Da(s,E,Q,t*(.055+r()*.04),m+(r()>.5?1:-1)*(.6+r()*.6),e.b,e.line),d&&I%4===2&&c(E,Q,m+(r()>.5?1:-1)*(.7+r()*.5),B*.52,g*.6,d-1)}s.restore(),a.push([E,Q,t*(d?.1:.066)*(.85+r()*.4)])},a=[];c(t*.02,n*.99,-1.02,t*.72,t*.016,2),c(t*.99,n*.02,2.1,t*.74,t*.016,2);for(let[h,u]of a.entries())cs(s,...u,[e.a,e.b,e.a,e.line,e.gold],h+20);cs(s,t*.17,n*.83,t*.13,[e.a,e.b,e.a,e.line,e.gold],5),cs(s,t*.84,n*.17,t*.13,[e.a,e.b,e.a,e.line,e.gold],8),s.strokeStyle=e.gold;let l=t*.052;s.lineWidth=t*.0045,s.strokeRect(l,l,t-2*l,n-2*l),s.lineWidth=t*.0018,s.strokeRect(l*1.24,l*1.24,t-2.48*l,n-2.48*l);let f=t*.1;for(let[h,u,m,B]of[[l,l,1,1],[t-l,l,-1,1],[l,n-l,1,-1],[t-l,n-l,-1,-1]]){s.save(),s.translate(h,u),s.scale(m,B),s.fillStyle=e.base[1],s.fillRect(0,0,f,f),s.lineWidth=t*.0036,s.strokeRect(0,0,f,f),s.lineWidth=t*.0026;let g=f/4;s.beginPath(),s.rect(g*.6,g*.6,f-g*1.2,f-g*1.2),s.rect(g*1.4,g*1.4,f-g*2.8,f-g*2.8),s.moveTo(f/2,0),s.lineTo(f/2,g*1.4),s.moveTo(f/2,f),s.lineTo(f/2,f-g*1.4),s.moveTo(0,f/2),s.lineTo(g*1.4,f/2),s.moveTo(f,f/2),s.lineTo(f-g*1.4,f/2),s.stroke(),s.restore()}return A}function Fl(){let t=document.createElement("canvas");t.width=t.height=128;let e=t.getContext("2d"),A=e.createImageData(128,128),n=gn(3);for(let s=0;s<128;s++)for(let r=0;r<128;r++){let o=128+((r>>1)+(s>>1)&1?26:-26)*(.6+n()*.8)+(n()-.5)*40;A.data.set([o,o,o,255],(s*128+r)*4)}return e.putImageData(A,0,0),t}function bl(){let i=document.createElement("canvas");i.width=1024,i.height=256;let t=i.getContext("2d"),e=gn(9);t.fillStyle="#4a2415",t.fillRect(0,0,1024,256);for(let A=0;A<420;A++){let n=e()*256,s=e()*7;t.strokeStyle=e()>.5?`rgba(22,8,4,${.05+e()*.16})`:`rgba(168,92,48,${.03+e()*.1})`,t.lineWidth=.5+e()*2.2,t.beginPath();for(let r=0;r<=1024;r+=32)t.lineTo(r,n+Math.sin(r*.006+s)*5+Math.sin(r*.021+s*3)*1.6);t.stroke()}return i}function Rl(i,t,e){let A=document.createElement("canvas");A.width=1024,A.height=112;let n=A.getContext("2d");return n.textBaseline="middle",n.fillStyle=e?"#ffe2a0":"#e2bd78",n.font="700 86px MjLatin",n.textAlign="left",n.fillText(i,60,60,620),n.textAlign="right",n.font="700 68px MjDigit",n.fillText(t,964,60,260),A}var Ul=Math.hypot(.37,.495);function Pa(i,t,e,A){for(let s of i){if(s.tw)continue;for(let a of t){let l=s.x-a.x,f=s.y-a.y,h=Math.hypot(l,f);if(h<1.15){let u=Math.min(1,e*26*(1-h/1.25)),m=a.vx-s.vx,B=a.vy-s.vy;s.vx+=m*u,s.vy+=B*u,s.w+=(l*B-f*m)*u*.5,s.sleep=0}}let r=Math.hypot(s.vx,s.vy),o=Math.max(0,1-(5.2/(r+.001)+1.1)*e);s.vx*=r<.03?0:o,s.vy*=r<.03?0:o;let c=Math.abs(s.w);s.w*=c<.05?0:Math.max(0,1-(7/(c+.001)+1.2)*e),r>15&&(s.vx*=15/r,s.vy*=15/r),s.w=Math.max(-12,Math.min(12,s.w)),s.x+=s.vx*e,s.y+=s.vy*e,s.a+=s.w*e}let n=new Map;i.forEach((s,r)=>{if(s.tw)return;let o=(Math.floor(s.x/1.3)+50)*200+Math.floor(s.y/1.3)+50;s.g=o,s.i=r,(n.get(o)||n.set(o,[]).get(o)).push(s)});for(let s of i)if(!s.tw){for(let r of[0,1,199,200,201]){let o=n.get(s.g+r);if(o)for(let c of o)(r||c.i>s.i)&&xp(s,c,A)}Dp(s,A)}}function Qa(i){let t=Math.cos(i.a),e=Math.sin(i.a);return[[-.37,-.495],[.37,-.495],[.37,.495],[-.37,.495]].map(([A,n])=>[i.x+A*t-n*e,i.y+A*e+n*t])}function Nl(i,t){let e=i[0]-t.x,A=i[1]-t.y,n=Math.cos(t.a),s=Math.sin(t.a);return Math.abs(e*n+A*s)<=.37+.01&&Math.abs(-e*s+A*n)<=.495+.01}var Ll=1,co=(.74*.74+.99*.99)/12;function xp(i,t,e){let A=t.x-i.x,n=t.y-i.y;if(A*A+n*n>4*Ul*Ul)return;let s=1e9,r=0,o=0;for(let x of[i,t]){let y=Math.cos(x.a),p=Math.sin(x.a);for(let[v,U]of[[y,p],[-p,y]]){let T=A*v+n*U,b=0;for(let O of[i,t]){let S=Math.cos(O.a),j=Math.sin(O.a);b+=.37*Math.abs(S*v+j*U)+.495*Math.abs(-j*v+S*U)}let L=b-Math.abs(T);if(L<=0)return;if(L<s){s=L;let O=T<0?-1:1;r=v*O,o=U*O}}}let c=0,a=0,l=0;for(let x of Qa(i))Nl(x,t)&&(c+=x[0],a+=x[1],l++);for(let x of Qa(t))Nl(x,i)&&(c+=x[0],a+=x[1],l++);l?(c/=l,a/=l):(c=(i.x+t.x)/2,a=(i.y+t.y)/2);let f=c-i.x,h=a-i.y,u=c-t.x,m=a-t.y,B=t.vx-t.w*m-i.vx+i.w*h,g=t.vy+t.w*u-i.vy-i.w*f,d=B*r+g*o,E=f*o-h*r,Q=u*o-m*r;if(d<0){let x=-d*1.28/(2/Ll+(E*E+Q*Q)/co),y=-o,p=r,v=B*y+g*p,U=f*p-h*y,T=u*p-m*y,b=-v/(2/Ll+(U*U+T*T)/co);b=Math.max(-.22*x,Math.min(.22*x,b));let L=x*r+b*y,O=x*o+b*p;i.vx-=L,i.vy-=O,i.w-=(f*O-h*L)/co,t.vx+=L,t.vy+=O,t.w+=(u*O-m*L)/co,d<-.35&&e(-d,c,a,i,t)}let I=Math.min(.09,Math.max(0,s-.004)*.42);i.x-=r*I,i.y-=o*I,t.x+=r*I,t.y+=o*I}function Dp(i,t){let e=0,A=0,n=0,s=0;for(let[c,a]of Qa(i))e=Math.min(e,c+4.72),A=Math.max(A,c-4.72),n=Math.min(n,a+5.55),s=Math.max(s,a-5.55);let r=e||A,o=n||s;r&&(i.x-=r,i.vx*r>0&&(Math.abs(i.vx)>.8&&t(Math.abs(i.vx)*.7,i.x,i.y,i,null),i.vx*=-.25,i.w*=.7)),o&&(i.y-=o,i.vy*o>0&&(Math.abs(i.vy)>.8&&t(Math.abs(i.vy)*.7,i.x,i.y,i,null),i.vy*=-.25,i.w*=.7))}var Yl=[["clack",0,2600],["clack",2600,2600],["clack",5200,2600],["clack",7800,2600],["clack",10400,2600],["clack",13e3,2600],["clack",15600,2600],["clack",18200,2600],["clack",20800,2600],["clack",23400,2600],["down",26e3,5200],["down",31200,5200],["down",36400,5200],["down",41600,5200]],Hl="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BQAbACkAKgAeAAoA9P/i/+H/7/8AAAgACQAGAAMABQALAA8AEAAQAAsAAAD1/+3/7f/4/wYAEgAWABYAEwAMAAEA9v/v//L//P8EAAQA/f/0//L//v8PAB0AIQAZAAoA///2/+//7P/s//L/AAANABEADAAFAAIACAASABYADgD//+//5f/l/+7//f8PABoAFQAGAPr/9v/5/wIACwAMAAYAAAD+//7//v/9//r/+v/+/wMACAAJAAYAAAD8//v/AAAHAAsACAD///b/9v8AAAkADAAFAP3/+f/+/wYACQADAP3//f8CAAcABwACAP3/+v/6//v/AAAHAA0ADgALAAQA/P/1//X/+/8CAAcABgABAPz/+////wQACgAKAAcAAwAAAP///v///wAAAwADAAEAAAAAAAEAAwADAAEAAAD+//7///////z//f8BAAUABwAGAAQAAAD+//v/+f/4//v/AAAFAAYABQACAP///f/+////AQAEAAUAAwACAAAAAAD+//3//P/9////AQACAAEAAAAAAAAAAAAAAAAAAAAAAAAAAQABAAEAAQAAAP7//v///wAAAgADAAMAAwACAAAA/P/5//j//P8DAAgACQAGAAAA/v/9//7/AAAAAAAAAAAAAAAAAAD///////8AAAEAAwADAAIAAQD///3//f///wEAAwADAAEAAAD+//7///8AAAAAAQABAAIAAQAAAP///v///wAAAQABAAEAAAAAAAAAAAAAAAAAAAD//wAAAAAAAAAAAAAAAAAAAAAAAAEAAQABAAAAAAD/////AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD//93/yP/5/xwAggA3AUYBpgC8//P+s/9CAccANP7++6H8wQAJBEYCNf4Z/SEAQgTQBUkDGf5n+kf7y/6oARQCDf+d+wb8yv6mAcIEnQa4BnoF7AHT/kD+4/s29/v1sPuLBgMOQAp0/v7ydu9w9rkARwpgEkwPYgMI/fL06d8Zxb2yOcq6GqZn5nkmX5Ifz8jdnu67oug0+nju5tn93/0DfiUKMysssBhGCXr+hO/b4mjg3uvrBKwY6xRT/4Toj+Jr9P4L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AwACAAAA/v/6//j/+f/9/wEABAAEAAAA+v/3//z/BAAMABAACwAAAPf/9P/3//z//////wAABQAIAAYAAQD7//f/+v8BAAkACgAFAP7/+P/2//n//v8BAAQABQADAAIAAwAHAAkACAACAPn/7//r//H//v8MABQAEwAKAAAA+P/1//n//v8BAAIAAgABAAEAAAD///7//v///wAAAAAAAAAAAAAAAAEAAQABAAEAAAAAAAAA/v/7//r//P8AAAIABAADAAEAAAAAAAIAAgAAAPz/+P/4//z/AQAHAAoACAAEAP7/+f/3//j//P8BAAYABwAFAAIA///8//v//P/+/wAAAQACAAMAAwABAP///P/6//z///8DAAUABAABAP7//P/8//7/AAACAAMAAwABAAAA/v/8//z//f///wEAAwADAAIAAAAAAP//////////AAAAAAAAAAD///7//v8AAAEAAgACAAAAAAD//////////wAAAAABAAEAAAAAAP///////wAAAAAAAAEAAQAAAAAAAAD/////AAAAAAAAAAABAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA8AvgCrAbsB8//3/ZD9VP6A/xf/Cf5+AGACj//F/qsBsQXqCtkGcPiP8/P4//2JAloBrvtF/iEDNwHhAdQHtgwKDPT/he9g6gzxof0RC0kRxA0DAU7yPvRMBTAPIQyEAVP0Ie5u73P3vAt+HV4YCgHH5zbhv/SyCAgNxAn7/d7rTtIGrW+vHwH1WuZ542XUGROvroaJvJQJczGIHEPgTL/A2fAQoTdQMtcRlv6Y+gr0nvBu9mf+5AIVAn4BLwWCBcAAY/zV9SDuR/C+AaIYch4lCYruxOfk9YkLUxbOCij1X+qg7/T9Qw2dFYwSJQij/X70Du5b8GL6UAOhB5YIpAfVBqQFcgNmAdn9YPmu9/b3Svy/CHETzg80AUzxXufG6U/59w7fHfkaLwo6+SbvZOzv8Ev80QqIEj8M4f4V9YjyRfjkAmkJYwhuBI4B/P+D/lv9If6dAFcCGQEY/TD6BP03BVwMlwueAjX41vMT+JEAcAW0A2T/Zf23/ykEMQWzAGz7GPt4AI0GKAeqAST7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jf+a/+D/SgCkALAAXwDi/37/YP+M/9//KwBUAE4AHwDh/6n/hv+R/9L/LgB1AIAARQDl/5L/d/+c/+r/NABfAFkAKwD3/9T/xP++/8L/zf/W/93/6/8VAF0AmwCTAC8Amv8p/yz/ov80AH8AXQD+/7D/of/J/wAAKwBFAE0AOwAHALz/f/9//7v/AwAuADQAHgAAAO3/7P/1//n/8P/g/9//+P8fAEAAPgAMAMP/jv+J/7X//v9GAG4AYQAjANf/pf+f/77/8P8XACMAFwAGAAAAAQD4/9r/uv+5/+P/IgBNAEUADQDS/7n/yP/m////CwARABAABwD4/+b/4P/v/wgAFwAMAOn/vv+w/9D/CwA+AEYAIQDt/8n/xf/X/+z//P8MABwAGQD5/8z/sv++//L/MwBaAFAAHADZ/6f/n//C//v/LwBIADYABQDU/77/yf/q/woAHAAeABcACwD8/+r/4P/k//n/EgAfABUA9//Z/8//2f/u/wgAIQArACIADwD5/+n/5P/n/+//+f8CAA0AFQAVAAgA8v/a/87/2P/w/wgAGwAmACQAFQD8/+D/1f/k/wIAGwAcAAcA8v/t//z/EAAZAA0A8f/T/8f/1P/z/xkAOQBGADQABADN/6//wP/2/y4ARgAtAPb/xv+8/9f/AQAfACUAIQAZAA4A/v/m/87/w//Q/+7/EgAtADIAIgALAPX/4//c/+T/9v8GAA4ABwD5/+z/7P/5/woAFAAQAAQA+//4//n/9//y//H/9P/+/wgADwAPAAcA+P/p/+j/+P8PACAAGQD8/9v/y//X//f/HAAzAC8AFAD3/+j/6f/x//b/9f/2//3/CgAUABIAAgDv/+P/4v/s//v/BwAQABMADwAGAPz/9v/0//j//v8BAAAA+//4//r//f/8//f/9v/7/wUADgANAAQA/v/6//j/+//+//3/+v/8/wAAAgACAP3/9//3//3/BQALAAkAAQD9//3////+//f/8P/z/wAADQASAAgA+v/y//X//f8FAAkABQD+//j/+P/8/wAAAQAAAPv/+P/6/wAACAAOAA4ACQAAAPb/7P/o/+7//f8LABIADQADAPz/+f/7////AAABAAIAAQAAAP7/+//6//z/AAADAAYABQABAPv/9v/3/wAACgAMAAUA+//z//T/+/8BAAUABQABAP3/+//9/wAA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FQAtADcALAAMAOf/1P/j/w4ANQA5ABMA1P+c/43/r//6/00AeABeABkA0/+v/73/5/8PACMAHAALAAMAAgAAAPr/9f/7/wkAGAAYAAIA2/+y/6X/xv8NAFcAewBtADIA3/+T/23/f//N/zkAhQCKAEwA7P+Y/4H/r////z4ATQAuAPz/1P/I/9X/6f/8/wwAGgAiAB0ACwDv/9X/zP/Y/+7/AAABAPj/8P/0/wYAIAA0ADMAFwDq/7//rf/B//P/JgA/ADYAFQDw/9f/1P/i//T/AQAEAAEA//8BAAwAEAAEAPL/5v/o//b/AAD6/+n/4f/x/w8AKgAvABoA9v/Z/9P/5P///w4ADAD9/+f/3P/q/woAKQA0ACQA/v/V/7//w//e/wAAFwAaAA4AAgD9/wAACwAQAAkA9//o/+T/6P/s/+//9/8IACAAMgAtAAsA3v+6/6//wP/m/w8ALQA1ACwAGgAFAPH/3//V/9b/5v8BABoAIgAWAP7/5v/Z/9z/7v8DABMAFAAJAPz/9P/x//D/8v/2//v/AgAMABIAFQAQAAUA/v/6//b/8P/r/+v/9f8EAA4ADQADAPv/+f/3/+//5//k/+3/AAAVACMAJAAbAAoA9P/f/9T/2P/q/wIAFQAaABIABgD7//P/8f/0//v/AgAHAAQA/f/z//D/+f8GABAAEQAKAP//9f/w//H/9f/8/wIABgAIAAcABAD///r/9//4//z/BAAMABAACgD7/+n/4P/m//z/FAAjACAADwD7/+z/6P/q/+//9v8AAAwAGAAeABgABwD0/+f/5v/w//v/AQABAAAA//8AAAUACQALAAkABAD///v/+f/3//X/9v/5//7/AwAGAAYABQABAP3/+P/4//z/AwAIAAYAAAD8//r//f///wAA/v/7//r/+////wQACAAHAAIA/P/5//z/AgAHAAYA///1//H/9v8AAAoADQAIAAAA/P/9///////9//v//P/+/wEAAwAEAAMAAQAAAP7//v///wAAAgADAAQAAQD///v/+P/5//3/AAADAAYABgAEAAAA/v/8//z//v8AAAAAAAAAAAAAAQACAAIAAQAAAP////8AAAAAAAD///7//v///wAAAgAEAAQAAgD///z/+//9/wAAAgADAAIAAAD///7//v///wAAAQACAAIAAQAAAP///////wAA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OAAPAOL/w//H/+f/BwAYABwAFAAEAPr//v8LABUADQD0/9//3//t//n////9//f/+P8LACwAPwA1ABcA/P/w//T//v8EAAIA+f/s/+H/4P/s/wEAGAAlACAABwDt/+D/4P/s/wAAFAAfACIAHwAZABEABgD4/+n/5//4/wUA+//m/+P/9/8WACsAKQAVAAAA8//0//j/+f/8/wUACQD9/+//7f/1//f/9P/2////CAANABAAFQAdACYAJwAWAPf/2P/M/9X/5v/5/w0AHQAdAA8AAwAFAA0AEAAMAAEA8f/l/+b/9v8HAA8ACQD///f/9//+/wQACQAHAPb/3P/Q/+P/CgAxAEMAOgAhAAMA8f/u/+//6//o/+r/8P/4/wAABQAMABcAIQAhAA4A9v/r//H/+//+//z//v8EAAsABQDz/+D/3f/t/wUAFgAdACEAKAArAB0AAQDr/+L/5P/n/+r/7v/5/woAGwAjAB4ADgD8//L/9f///wIA///6//n/+//6//X/8v/4/wUAEAAOAAQAAAAEAA8AFgATAAYA9f/p/+r/8v/4//z/AwALAA4ACgAEAP///f8AAAIAAgD+//j/9//7//7/AQAEAAQAAAD+//3//f///wIACQAMAAoAAwD8//f/9//6//3//v8AAAIABQAFAAIAAAD+//7//v/+//z//f8AAAUACAAGAAIAAAD+//3//v/+//7//f/+/wAABQAJAAgABAD+//n/+f/8////AQACAAIAAAAAAP//AAACAAQAAwABAP///f/9////AAABAAAA/////wAAAQADAAQAAwAAAP3//P/+/wAAAQABAAAAAAAAAP///v///wAAAAACAAMAAgABAAAAAAAAAAAAAAAAAAAAAAD//wAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAANH/vQCaAa0BiQG+/nv89fzk+5r8yAALBCUJcw7tDOUDJ/jX+CkDO/xD8FLxnezu6yABrhNAHTofVgcj8sb5W/v19eL/HQE7+Tb+9f9N/N//jf5M/sYIsAryArb80/cv//cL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1v/t/wMAFQAnADQAMwAjAAgA9P/v//j/AAD2/9v/0f/q/w8AIgAfABQACQALACAAPABIADYAEwDu/8v/t//C/+H//v8RACAAKwA1ADsANAAWAPD/3P/g/+//+f///wcADwAQAAcA+//4/wIAEQAWABUAEQALAAAA7v/i/+r///8HAAIA/f8AAAYADQAYACUALQAqACEAEQD1/9P/wv/M/+b/AAARACEALwAuAB4ACgD5/+3/5v/Z/7X/hf9v/5L/8f9vAOIAIwEdAccAOgCm/zf//v4A/zb/kf///2gAsQDLALcAgQA0AOf/rP+V/6H/wP/k/wYAIQApAB0ABQDt/+L/7f8GACMAOQA/AC8ADgDq/87/xP/N/+L//P8TACQAMQA3ADAAGgD6/9z/z//b//b/DQAYABgAEwAKAAEA/f/8//7/AgAEAAEAAQAGAAkABgAAAPj/8v/z//7/DAAUABUAEAAHAP3/9//4//3/AgAEAAUABgAEAAAA+f/3//v/AgAKAA8ADgAJAAAA+f/1//X/+f///wQABwAIAAgABwAEAAEAAAD/////AAD///3//v8BAAQABgAFAAIAAAD//wAAAAAAAP7///8AAAEAAgACAAIAAQAAAP////8AAAEAAwADAAEA/v/8//3///8AAAIABAADAAIAAAD+//z//P/+/wAAAgAEAAQAAwACAAAA///9//z//f///wAAAQACAAEAAAAAAAAAAAAAAAAAAAAAAP///////wAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAARAJkACQHpACEAIf+w/mH/8gBiAp4CVAFK/8v9pP2t/tf/3f+q/gH+a/+MAlIFawUkAij9TfnB+L77FADGAtUCpwHVABABdAI6BLQEtwK0/lb6o/cU+MH73QBkBEwEigEw/3H/1wHmA4AD0wCr/Zj7kfvJ/f0ArgPrBNwBNPal44HVItnl86EeY0b9VI9AIBRZ57vN3svQ2ODn2/Gx9/L+owotFqUZSRO6CPD/hfuU+3b9Mv11+g35P/sb/6UBjwHd/qr6h/dT+J/96ATMCiUNLAukBVH/Qvsl+nT65/qF++v8WP84AlIEfgSFAqH/1P0c/s//3AFxA4cDhgEz/vv6Gfma+bT8+wB8BD0GRwb/BOICUACf/W77ivpk+7v9gwCGAmADbAPNAnUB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HgBBAEYALQDx/6j/iP+1/xQATQAwAPz/8P///xAAHAATAPb/3//U/9D/6P8cAEMAPAAUAOf/wP+0/9f/FAA7ADgAJwAjABQA4/+w/63/zP/u/xkASgBVACoA7v/F/73/x//S/9///P8yAGoAbQAxAOT/rv+d/7H/3v8JACkAPAA0ABEA8P/k/97/2P/o/wUACwD5//j/DQASAPr/5//z/wwAHQAqADQAHQDl/7v/u//S/+v/AwAbADAANAASAN//0P/0/yEANQAsAA8A6f/E/7P/yf/6/x0AKAAtACoADQDq/9f/0P/U//L/IgBDAEEAIADz/8//wP/F/+b/IgBNAD0ADQDv/+L/1v/W/+v/BAARABAACwAIAAkAEAAZABIA9P/R/8z/7P8TACYAHgAGAO//4//t/wQAEAAKAAoAEgALAPX/6//x//D/7f/5/wgAFAAbABkACgD5//P/AAAWABsABwDx/+b/4f/h//P/DQAZABMADgAPAAwABgAAAPP/7P/4/woAEwAVAA8AAAD1//H/8f/4/wkAGQATAAAA9P/n/+D//P8pADAAEQAAAAQAAADw/+z/+/8JAAoABwAKAAwABgD+//b/8v/3/wkAGQARAP7/9f/1//j/BAAWABsAEAD///D/6//w//3/DgAbABkADwAAAO//6P/w//v/CQAdACMAEQD4/+n/6//1/wAADAAWABwAGQAHAPL/6v/w//j/AAADAP7/+v8GABgAHgASAAAA9v/z//H/9/8DAAkAAAD3//r/CQAVABIABgAAAP3/+//5//v/AAAGAAkAAAD1//T///8GAAsADwANAAUAAgAHAAcA/f/r/+T/9P8LABgAGgARAP7/7P/q//T/AgAQABYAFAALAP7/8v/u//D/+P8EAAwADAAPABEABgD3//H/9f/7/wAAAgAAAAAABwALAAgAAwAAAP3/+//+/wIABgAGAAQAAgD+//n/+v/+/wAAAQAGAAsACQAAAPr//P8AAAQABQACAPz/+P/6//3///8FAAwADwAKAAQA///5//f/+f/+/wIACAAMAAgAAQD7//f/+f/9/wAABQAHAAUAAQD//wAAAAAAAAEAAQAAAP7//f8AAAQABgAEAAEAAAD+//3//v8AAAAAAwAGAAQA///9////AQAAAP////8AAAEAAQACAAMABAADAAAA/f/5//v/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uv/Z/wwAOwA4AAIA0P/F/9n/9v8JAAkA///0/97/xv/J/+r/DgAkABwA+P/k//v/DADs/73/uP/Y//n/CQACAPb/DQA6ADkAAADD/6H/pf/M//b/AADy/+7/AgATAAsA+f/t//X/DQAZAAwAAQABAPT/yP+S/4H/uP8YAFwAWwAbAND/sf/D/+r/DgAbABQACAD0/9//5v8AAA4AAwDt/+D/3P/J/7v/0f8DAD0AYABOABQA3v+7/7j/1P/3/wAA5f+6/6n/wf/u/x4AQABFADgAGQDp/8H/sv+y/8X/7P8RACIADwDo/9X/6/8UADIALgAKAOH/w/+6/8T/0f/a/+j//f8RACMAHwAHAPD/3v/P/9H/6P8EABYAEQD9/+z/6P/w/wAABQD+//L/5//l/+j/6P/s////EQAXAA8AAQD1/+j/1//V/9v/uP9Y//H+1P5M/2UAvwGzArkCzwFzACz/Sf7o/fr9Wf7t/qD/SADMABgBFgHOAGsAFwDi/77/oP+N/5b/uf/i//7/DQANAPj/2//P/9n/6/8HACwARQA6ABAA4f/B/7r/yv/q/wwAKgA8ADkAIgD7/8r/pv+g/7T/2/8KAC8AQAA7ACMAAwDm/9H/y//X/+7/AwAQABEABADy/97/1f/c/+//AgAQABYAEwAMAAUAAAD9//j/8f/q/+P/3f/e/+n/9v8AAAcACgANABEADwADAPL/3//U/9T/3//y/woAHQAgABIAAADt/+D/4f/t//7/DAASABMAEQAHAPn/6P/d/9v/5f/0/wIACgAKAAYAAgD9//b/8//0//r/AAAAAP3/+//9/wAAAQD+//r/+//8//n/8//w//P//P8FAAoACQADAP7/+v/5//j/+P/9/wEAAgD///v/+//9////////////AAD///z/+f/3//n///8EAAYAAgD///3//v8AAP///P/7//v/+//7////AQACAAEAAAD///////8AAAAAAAD+//3//v/+//7//v/+//z//P/9////AAACAAEAAAD+//7///8AAAEAAQAAAP///v/9//z//P/9////AAAAAAEAAgABAAEAAAAAAP///v/9//3//v8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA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6f/p/+f/4//i/+D/2v/T/9P/2P/f/+P/4P/Y/8//yf/K/8n/xP/L/9z/5P/j/+X/5f/l/+n/8v8CABMAHQAlAC4AMAA2AEMARAA8ADsAOAAxAC8ANQA6ADgAMAArACkAJQAgAB0AGgAcACEAIAAeABwAFQAOAA0ADAAKAA0ADgAOABEAGAAeACEAJAAlAB4AFAATABQADwALAAwADQAPABUAGwAdABsAGgAbABwAGgAYABYAEQAJAAMAAAD4/+//7v/x//L/+P8AAAgADwAPAA0AEQASABEAGAAeABoAGQAbABYAEAASABYAGwAiACkALwAyADQAMwAzADgAOAAxAC0ALgApACQAJQAmACMAGwAXAB0AJwAoACgALAAsACcAIAAXABEAEAASABkAHgAhACgALgAwADIAMwAuAC4ALQAnACcAKwAnACEAHwAeAB8AIgAjACgANAA6ADUALwAxADIAMwA5AEAAQgBEAEgASABGAEYARgBEAD8ANwAyADEAMgAxADAAMAAvACoAIwAZABAAEAAWABQAEQAVABYAEwARAA0ACAAFAAQABQAHAAYABQAEAAAA/f/+//7/AQADAPn/7v/s/+X/3//i/+H/3f/g/9//1v/U/9r/2//Z/93/5P/p/+j/6P/q/+b/4f/j/+j/7P/w//f/+//4//P/8f/u/+//9/8AAAYACwATABcAGAAcACQAJwAnACgAJwAmACsAMQAzADkAQwBCADwANwAxACoAJwAlACAAGgAXABQAFAAXABoAHAAgACUAIwAfAB4AHAAXABUAEgAQAA8ADAAJAAgABQADAAcACAAFAAYABgD///n//P8DAAoACwALAAsADgAQAA8AEAAUABcAGAAaABsAFwAVABUAFAAWABgAFgATABIADQAJAAgABwALABAAEAAPAA4ADgAQABcAHwAmAC0AMwA0AC4AKAAnACUAHgAaABoAGAARAAwACAADAAUACgALAA8AFwAYABYAGgAfACIAJAAjAB8AHAAYABQAEQAKAAMAAAD5//H/8f/1//r/AAADAAUACwANAAkAAwAAAAAABAAHAAcABQD///b/8//y//L/9P/1//f/+f/4//b/9//6//3////+/wAABAADAAIAAQD9//n/+f/3//P/8f/t/+n/6v/n/93/1v/Y/9n/1v/Y/9z/3v/h/+X/5v/q//D/9P/4//z//v/9//z/+//8//3//P/7//r/+v/+/wEAAwAGAAoACAACAP7/+P/z//H/7//u/+z/6v/t//D/7//u/+//7f/o/+P/4v/i/+L/5//u//X/+/8AAAAAAAD+//f/8v/v/+z/6f/p/+v/7v/y//T/9//8//3/+v/2//L/8P/w//D/8f/3//z//v8BAAYACwAOABAAEQASABQAGAAbAB0AHwAgAB0AGgAXABMAEgAVABkAGwAbABsAHQAeABkAFAASAA8ACgADAP3/9//4//7//f/6//r/+v/7//3//P/7//7/AAD9//3//f/5//X/7//s/+z/7v/x//f/9//y//H/8v/x//T/+/8AAAMACQAJAAkACwAOAA0ACwAKAAgABAAAAP//AAAAAP//AAAAAP7//f/+//7///8BAAIAAAACAAIA/////wQABwAIAAgABwAFAAIA///+/wAA///8//v/+f/4//z//v/7//r/+f/4//r//P/9/wAAAwABAAMACAAJAAkADQAPAA8AEQATABMAEAALAAkACAAEAAAA///8//f/9//7//v//f8AAP7//P/+//7//P/8//z//f8AAAAAAAACAAQABAAGAAoADwAUABYAFAASABEAEAARABEADwARABMADQAHAAgABwADAAIABAAFAAYABQACAAIABAADAAIAAQABAAQABAACAAEAAQACAAQABgAGAAgACAAEAAMAAgD/////AwAFAAQABAAGAAoACgAGAAIAAwACAAAA/f/7//n/9v/0//P/9P/0//X/+v/8//v//f/+////AQADAAEAAgAFAAYABwAHAAQAAgADAAEA//8AAAAAAQACAAEAAQADAAUACAALAA0ADAANAAwACwALAAgABAAFAAUAAQAAAAAAAAD+//7//f/8//7////+//7//v/8//7/AAABAAEAAAAAAAAA///+/////v/9//7//P/4//n/+//5//n//P/8//z//v/9//r/+f/3//f/+f/5//f/9//4//X/8v/x//P/9f/4//v//v/+//3///8CAAIAAQADAAYABwAGAAUAAwACAAEAAQACAAMABAAEAAIAAQAAAP7//v8AAAEAAAAAAAAA/v/+//7//v8AAAUABQADAAQABQAEAAMABQAGAAUABQAFAAMAAAD///7///8AAP///f/+/wAAAAAAAP/////+//7///8AAAAAAQACAAIAAQAAAP///v/+/wAAAAABAAEAAwADAAMAAwAFAAUABAAEAAUABAAEAAUABAAFAAUABAADAAIAAQAAAAAAAAAAAP7//v/+////AAAAAP//AAAAAAEAAQABAAIAAgACAAEAAQABAAEAAAD//////P/6//r/+v/6//z//f/7//r/+v/7//v/+//6//v//P/9//3//v///////////////v/+//7///8AAAAAAAAAAAAAAgACAAIAAAAAAP///v/+/////f/8//z//P/6//r/+//7//z//f/9//z//P/8//3//v/+//7//v/9//z/+//7//r/+//7//v/+v/6//r/+f/3//X/9f/2//f/9//5//v/+//7//z//f/+////AAAAAAEAAQAAAP7//f/+//3//P/8//z//f/8//v/+v/5//n/+f/5//n/+f/6//v/+//6//n/+f/4//n/+f/7//z//P/9//7////+//7//v/+////AAAAAAAAAAAAAAAAAQABAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD//wAA//8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD/////AAAAAAAAAAAAAAAAAQABAAAAAQACAAIAAgACAAIAAgABAAAAAAAAAAAAAAD///////////7//v/+/////v/+//7//f/8//z//P/8//z//P/8//3//v/+//7/////////AAAAAAAAAAAAAAAAAAABAAEAAAAAAAAAAAAAAAAAAQABAAEAAAAAAAAAAAAAAP///v/+//////8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABAAEAAQABAAEAAgACAAEAAgACAAEAAQABAAEAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABAAEAAAABAAEAAQABAAEAAQABAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAEAAQABAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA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/v8BAAAA9//9//r/4//k//P/7v/e/9H/zP/N/8j/wf/F/8H/tf+3/7n/qv+i/6P/pP+q/6v/oP+j/7T/s/+k/6H/q/+6/8X/wf+9/8X/w/+7/8v/2f/J/8T/0f/I/8b/3f/c/8v/1P/i/+L/5//m/+H/9/8NAAsADQANAAAABAATABIAEQAbABgAEgAaABwAEgAKAAoADQANAAoAEwApAC4AIQAiADUAQgBBAEUAUwBVAEwAUQBXAEcAOQA7ADkAMwA2ACwAIAAtADgAMQA0AEAANgAmACgAMwA4ADMAKQAoACgAHAAUABcAFAANAAwADAAPABMADQAOABsAHAAUABwAHwAVAB0AKwAiABUAFAAYABoAGQAUABUAEQACAAAACgAJAAAA+P/0//v//f/x/+r/6//s//L/6//U/9X/5f/j/+b/7P/V/9P/9//5/+D/6f/2//D/8//z/+n/8P/2/+//9v8EAAcAAgD4//H/+//+/+z/5P/r/+n/3f/V/9X/z//A/7r/wP/B/73/xf/M/8r/x//C/8P/0//i/+H/2//c/+H/4//o/+//7P/i/+f/7v/o/+v/8//q/+X/8//1/+3/7v/r/+L/6v/z/+v/4v/j/9//1//X/9n/1v/Z/+L/4//b/9n/3P/a/9r/4P/l/+v/7//t/+//9//4//T//P8GAP7/8f/0//f/9f/2//b/9////wEA/v8HABMAEAAOABMACwACAAoADgAJAAkABgADAAgACgAGABEAHAARAAkAFwAWAAQACAATAAwACwAaABoAEwAZAB0AGAAYABkAGwAmADIAOAA6ADkAPQBGAEcARwBOAFMAVgBcAFkAVQBfAGQAYABdAFkAVgBaAF4AXgBeAGIAbABxAGMAWgBgAFoATgBTAFYASABDAEQAPAA3ADsAOwA2ADIALwAuACYAIAAhABkADwAaACIAFQALAA4ADwAIAP7/+f/9//X/5f/l/+n/5P/h/93/2P/m//T/8P/w//P/7P/t//b/9P/w/+//6f/r//T/9v/3//f/8f/x//P/7v/w//r/+f/3/wAAAgABAAIAAgAAAP//+//7/wAAAAD4//H/8P/v//D/9v/7//r/+v/7//z//P/8//3/AwALAAMA+P/5/wAAAgAAAPv/9f/1//X/8//1//v///8BAAMABAAHAAsACgABAPn/+f/9//z/+P/3//r//P/6//n//v8GAA0ADQANABYAGwAXABgAGQAQABEAIgAkABkAFQAUABIAFgAaABkAFgAXAB0AHwAaABoAHwAgACQAKgAqAC0AMQAtACoAMAA0ADcAPQA+ADUAKwAqAC0AKwAoACkAJQAhACQAHwAWABsAIwAfABkAFwAVABUAEwAQABMAEwARABQAFQAVABwAHgAWABYAGQAVABMAEQAFAAAAAQAAAP//+v/1//r////8//3//v/6//n/+f/1//n/+v/y//H/+f/6//f/+P/7//r/9//4////AQACAAUABwADAAMABAABAAAAAwAGAAUAAgAAAPz/+//7//v/+//3/+//6f/q/+3/8P/v/+3/7//3//n/9f/y//b//v/7//P/9f/5//X/9f/6//r/+f/3/+7/7//5//X/6//t//D/7//r/+X/4//n/+f/5f/m/+T/4//j/+L/5P/l/93/2v/f/+L/4//m/+X/4P/e/+T/6v/p/+n/9P/6//P/7v/t/+3/7//w//H/9P/0//H/8f/u/+z/7//x//L/9f/0//P/+P/4//f/+//8//v/AwAFAAEAAwAGAAYADAAPAAYAAwAIAAsACwAIAAQAAQAAAAAAAAAAAP3/+P/2//r//v/7//b/8//z//X/+P/6//3//v/7//n/+P/3//b/9v/1//X/9//5//j/9f/1//j/+f/5//n/9//4//j/9v/0//X/9f/2//b/9//5//n/+P/6////AQABAAAAAAABAP//+v///wMAAAD9//7/AAACAAUABAADAAQABAAEAAMABAAJAAwACAAGAAgACwAJAAQAAwAIAAoACAAHAAcABQAGAAwADgANAA0ADgANAAwADAANAA8AEgASABEAEwAXABYAFQAUABIAEAAPAA0ADQAPABAAEAAPAA8AEgASABEAEQAQAA0ADgAQAAwACQAMAAsACAAMABEAEAAQABMAFQAVABMAFAAYABgAFQATABIAEAAQABMAEgARABEAEQARABEAEgAUABIADwAPABIAEwARABEAFAAXABcAFQATABQAFwAVABIAEwATABIAEgAPAAwADAAMAAsADQANAAsADAAOAA0ADQAMAAsADQAQAA4ADgAPAAwADAARABIAEQARABAAEAAQAA8ADgAOAA4ADwAQAA8ADwAOAA4ADAALAAsADAAKAAkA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CQD8//T/7P/n/+P/2v/U/9T/1//f/+j/5//l/+j/7f/3/wYAEgAZACIAKgAzAD8ARwBFAEQASABCADYAMAAtACcAIgAVAAAA9P/v/+X/2v/U/83/yf/I/8P/vf+8/8D/xP/D/77/v//G/8v/x//E/8v/1P/S/9P/3f/p//f/BgANAA0AFgAgACYAKwAsACkALQA3AD4ARABIAEkARAA8ADQAKAAVAAoACQAFAPn/7P/j/+H/4f/a/9T/0P/I/8P/zP/T/9H/yv/H/8r/zP/J/8r/y//I/8v/0//V/9P/2P/j/+7/7//t//f/BQAGAAMABwAJAAgABwABAPn/9v/1//D/6f/n/+X/3f/V/9b/2P/W/9P/0f/Q/9P/2//g/+T/6//0//r/+v/5//7/BgANABIAGQAgACYAKgAqACkALwA2ADcANwBAAEYAPwA7AEIATABQAFIAVQBVAFQAVABTAFAATgBRAFIATABDAEMARwBAADQALgAtAC0ALgArACUAIwAdABMADwANAAoACQAKAAsAFgAfABsAGQAbABoAHAAhAB8AHgAkACYAKAAvADEALQAvADcAPAA8AD4APwA9ADwAPAA+AEMARQA/AD4ARABDAD0ANwAwACwAKQAhABoAGQAUAAwADAANAAsACAADAAAA/f/3//H/7//r/+j/6f/k/9//4v/g/9f/1v/Y/9L/yf/F/8T/xP/E/8L/vv/B/8P/wP/A/8b/xv/E/8j/yv/G/8X/xv/L/9P/1P/U/9z/4f/j/+r/8P/r/+f/7P/z//j/+v///wYACgALAA4ADgAOABAAEAAQABIAFQAbACMAJgAjACMAJgAnACMAIAAfAB8AIQAlACQAIgAmACYAIQAgACAAHwAlACoAKgAtADIAMAAxADMAMwA2ADUAMwA6AEAAOwA2ADgAOgA4ADQAMwA1ADIALQAuAC8ALQAtAC8ALAAoACMAHAAXABIADAAJAAgABgACAPz/+v/6//b/8//1//T/9f/8/wEAAwAFAAgACgASABoAIAAlACcAJgAkACEAIgAmACcAIwAfAB8AIQAeABcAFQAVAA8ACAAIAAQA+//0//L/8f/w//L/9f/2//n///8AAP///f/9////AwAKABAAEgAQABAAEwARAAoABwAIAAQA/f/4//T/7//v//L/6//h/+H/4//k/+j/6v/q/+//8v/t/+7/9//+/wEABAAIAAkACQAKAA4AEAASABUAEwANAA0AEQATAA4ABAAAAAAA/f/6//r/9f/v/+7/7f/p/+T/4v/h/9//3P/b/9r/1v/W/9v/2//b/9v/2//g/+X/5P/k/+j/5v/h/+L/4v/i/+L/3//c/93/2//Y/9X/0f/Q/87/yv/H/8j/x//G/8r/zv/P/83/yv/H/8b/yv/O/8z/y//Q/9f/2f/W/9L/0v/U/9H/0P/U/9X/0//U/9X/1P/S/9L/0//T/9H/0f/W/97/4v/k/+n/7v/x//P/+f/9////AQAGAAgACAAKABEAEwASABMAFAASABUAGAAXABYAFgASABEAEgAPAA0ADQAHAAEAAwACAAAA///+//z/+v/4//f/9//1//T/9v/5//r/+v/4//r//f/8//r/+P/3//j/9//y/+//7v/u/+3/6v/n/+j/6v/q/+r/6f/p/+7/8v/z//j/+v/6//7/AwAHAAoADAAKAAwADAAKAA0ADwANAAsADQANAAwACgAIAAcABgAEAAMAAQAAAP///v/5//f/+f/4//P/8P/x//D/7v/r/+n/6P/r/+z/6v/q/+z/7P/t/+//8P/x//P/9P/0//X/+P/7//3//f/9/wAAAAAAAAEABQAFAAIAAQACAAIAAQACAAIAAwAEAAIAAAAAAAIAAgD//wAABQAFAAQABwAKAAkACgAMAAsADQAPABAAEwAVABMAEwAUABIAEQARAA8ADAANAA8AEAAOAA4AEAAQABAAEwAVABMAEQAQABEAEwASABIAFgAYABYAEwASABMAFgAXABYAFQAUABMAFAAUABIADwANAAwADAAKAAkACAAEAAEABAAGAAMAAAD//////v/7//f/9v/2//j/+P/1//T/9P/x/+//7//w//D/8v/0//b/9//2//f//P///wAAAQACAAYACgAMAA0ADwAQAA8ADQALAAkACAAGAAYABgADAAAAAAAAAAEAAAD///3/+v/7//3//v////7//f/9//3/+//7//7/AAAAAAAAAAACAAQABAACAAMABAADAAMAAwAEAAMAAgAAAP///v/+//z/+v/6//r/+f/3//b/9//3//T/9P/2//b/9//5//n/+v/+/wAAAAABAAEAAgADAAMABAAGAAYABwAIAAcABwAGAAQABAAGAAUAAQAAAAAAAAACAAMAAQAAAP////8AAAEAAQACAAQABQAFAAUABQADAAEAAgAEAAQABAAEAAMABQAFAAMAAgACAAAAAAABAAAA///9//z//P/9//z//P/9//3/+//5//j/+v/6//f/9f/1//X/9P/1//f/+P/6//r/+f/5//r/+//8//3/+//7//3//P/7//3//v/8//3//////wAAAAD/////AAAAAAEAAQAAAAAAAAD//////v////7//f/8//3//f/7//v/+//6//r/+v/5//n/+f/6//v/+//7//v//P///wAAAAAAAAAAAAAAAAIAAwAEAAUABwAIAAkACQAKAAoACgALAA0ADQALAAoACwAKAAkACAAIAAcABgAFAAMAAgACAAIAAAD+//3//P/7//r/+v/5//n/+f/6//v//P/9//3//v////7///8AAAEAAgADAAMAAwAFAAUAAwACAAIAAQACAAIAAQABAAEAAQAAAAAAAAAAAP7//v8AAAAAAAAAAP///////////v/+/////////wAAAAAAAP///v/+//3//P/8//z/+//7//v/+v/5//j/+v/6//r/+//9//3//f8AAAAAAAABAAMABAAEAAUABQAGAAYABgAFAAUABgAFAAQAAwADAAIAAQAAAAAA//////7//v/+//7//f/+////AAAAAAEAAQABAAIAAgACAAQABQAFAAYABgAFAAUABgAGAAYABgAGAAUABAAEAAQAAwADAAQAAwACAAMAAwACAAIAAwACAAIAAQAAAAAAAAAAAAAA///////////+//3//f/9//3//f/8//z//P/8//z//P/8//z//P/9//z//P/8//z//f/9//7//v/+//7//v/+////AAD////////+//////////////////////////////8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAQAAAAAAAQACAAEAAQABAAEAAQABAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABAAAAAAABAAEAAQABAAEAAAABAAEAAQABAAEAAQABAAIAAgABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQACAAIAAgACAAIAAgACAAIAAQABAAEAAQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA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AQABAAIAAAD//wAAAQAAAPv/9//6/wAAAQD+//j/8v/w//L/9f/5//r/+f/6//n/+f///wEAAAD9//z/+P/2//b/9//7//3//P/9//z/+v/6//v/+P/5////AQACAAIAAgADAAIAAAAAAP///f/9/wAAAAD9////AwAFAAUABQADAAIABwALAAkABwAIAAkACgAKAAkACAAKAA0ADwAOAA0ADwAQAA4AEAAVABUAEgASABMAEgARABIAEAANAA0ADAAKAAkACQAGAAQABQAHAAcABQADAAIAAwADAAIAAwAEAAMABAAFAAUABQAFAAIAAQAAAP3//f/9//7//v/+//3//v/+//7//f////7/+//5//r/+//8//v/+f/3//b/9//5//z/+//7//z/+//5//f/9//2//j/+f/6//r/+//7//v/+v/4//n/+//9//7//v/9//z//P/7//3//v/+//3/+//5//r//f/9//3//P/7//v//f/9//3//f/9//3//v8AAAEAAQAAAP///v///wAAAAD//wAAAQAAAAAAAAAAAAAAAAD///////8AAAAAAQABAAIAAwADAAUABgAFAAMAAQAAAAEAAQABAAEAAQAAAAAAAQACAAIAAgABAP///v8AAAEAAQAAAP///////////v//////////////AAAAAAAAAAAAAAAAAAAAAAAAAAD/////AAAAAP//AAAAAAAA/////wAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD//////////wAAAQABAAAAAAD/////AAAAAAAAAAAAAP////8AAAAAAAAAAAAAAAAAAAAAAAAAAP/////////////////////+//7///8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAQAAAAAAAAAAAAAAAAABAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAEAAQAAAAAAAQABAAEAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA";var Ce,Fi,Ol={clack:[],down:[]},pn,zl=0,Sa=0,Gl={},hs=!0;function kl(i){hs=i,Fi&&Fi.gain.setTargetAtTime(i?.9:0,Ce.currentTime,.02)}function mn(){if(Ce){Ce.state!=="running"&&Ce.resume();return}let i=window.AudioContext||window.webkitAudioContext;if(!i)return;try{navigator.audioSession&&(navigator.audioSession.type="playback")}catch{}Ce=new i,Fi=Ce.createGain(),Fi.gain.value=hs?.9:0;let t=Ce.createDynamicsCompressor();t.threshold.value=-16,t.ratio.value=5,t.attack.value=.002,t.release.value=.12,Fi.connect(t),t.connect(Ce.destination);let e=atob(Hl),A=new Uint8Array(e.length);for(let a=0;a<e.length;a++)A[a]=e.charCodeAt(a);let n=new Int16Array(A.buffer);for(let[a,l,f]of Yl){let h=Ce.createBuffer(1,f,44100),u=h.getChannelData(0);for(let m=0;m<f;m++)u[m]=n[l+m]/32768;Ol[a].push(h)}let s=Ce.createBuffer(1,88200,44100),r=s.getChannelData(0);for(let a=0;a<88200;a++)r[a]=Math.random()*2-1;let o=Ce.createBufferSource();o.buffer=s,o.loop=!0;let c=Ce.createBiquadFilter();c.type="bandpass",c.frequency.value=1100,c.Q.value=.6,pn=Ce.createGain(),pn.gain.value=0,o.connect(c),c.connect(pn),pn.connect(Fi),o.start(),Ce.resume()}function jl(i){pn&&pn.gain.setTargetAtTime(Math.min(.05,i*.0011),Ce.currentTime,.05)}function bi(i,t,e=0,A=1){if(!Ce||!hs)return;let n=Ce.currentTime;if(n-zl<.007||Sa>26)return;zl=n,Sa++;let s=Ol[i],r;do r=Math.random()*s.length|0;while(s.length>1&&r===Gl[i]);Gl[i]=r;let o=Ce.createBufferSource(),c=Ce.createBiquadFilter(),a=Ce.createGain(),l=Ce.createStereoPanner?Ce.createStereoPanner():Ce.createGain();o.buffer=s[r],o.playbackRate.value=A*(.9+Math.random()*.2),c.type="lowpass",c.frequency.value=1800+Math.min(1,t)*11e3,a.gain.value=Math.min(1,.05+Math.pow(Math.min(1,t),1.35)*.75),l.pan&&(l.pan.value=Math.max(-.7,Math.min(.7,e/6))),o.connect(c),c.connect(a),a.connect(l),l.connect(Fi),o.start(),o.onended=()=>Sa--,window.__plays=(window.__plays||0)+1}var Pp=`.mjt{position:absolute;inset:0;overflow:hidden;background:#2b170e;color:#f3e6cf;border-radius:inherit}.mjt.full{position:fixed;z-index:50;border-radius:0}.mjt canvas{position:absolute;inset:0;width:100%;height:100%;display:block;touch-action:none;cursor:grab;outline:0}
.mjt:after{content:"";position:absolute;inset:0;pointer-events:none;background:radial-gradient(ellipse at 50% 46%,transparent 55%,#0b0503a0 100%)}
.mjt-top,.mjt-bot{position:absolute;z-index:1;left:0;right:0;display:flex;align-items:center;gap:8px;pointer-events:none}.mjt-top{top:0;padding:calc(10px + env(safe-area-inset-top)) 12px 0}.mjt-bot{bottom:0;padding:0 12px calc(14px + env(safe-area-inset-bottom));flex-direction:column;gap:10px}
.mjt button{pointer-events:auto;min-height:44px;padding:6px 14px;font:600 16px/1.15 Figtree,system-ui,sans-serif;color:#f7ecd8;background:#2a170eea;border:1px solid #8a6238;border-radius:9px;cursor:pointer}.mjt button:active{background:#56341f}.mjt button:focus-visible{outline:2px solid #f0cf8c;outline-offset:2px}
.mjt .mats{display:flex;gap:2px;margin-right:auto}.mjt .mats button{width:44px;height:44px;min-height:0;padding:8px;background:none;border:0;border-radius:50%}.mjt .mats i{display:block;width:28px;height:28px;border-radius:50%}.mjt .mats [aria-pressed=true] i{outline:2px solid #f0cf8c;outline-offset:3px}
.mjt-row{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px;width:100%;max-width:520px}.mjt-row button{min-height:54px;padding-inline:6px}.mjt-say{margin:0;padding:7px 15px;border-radius:9px;background:#1d100be6;font:600 18px/1.3 Figtree,system-ui,sans-serif;text-align:center}.mjt-say:empty,.mjt [hidden]{display:none!important}
.mjt:not(.full) .mats,.mjt:not(.full) .mjt-bot,.mjt:not(.full) [data-t=close]{display:none}.mjt:not(.full) .mjt-top{top:auto;bottom:0;padding:0 10px 10px;justify-content:space-between}.mjt.full [data-t=open]{display:none}.mjt.show .mjt-row,.mjt.show .mats,.mjt.show [data-t=snd]{display:none}.mjt.show .mjt-top{justify-content:flex-end}`,Sp='<canvas aria-label="Mahjong table. Drag to move the tiles, tap one to turn it over."></canvas><div class="mjt-top"><div class="mats" role="group" aria-label="Mat"><button data-mat="peacock" aria-label="Peacock mat"><i style="background:#14717a"></i></button><button data-mat="porcelain" aria-label="Porcelain mat"><i style="background:#eef0ef;box-shadow:inset 0 0 0 5px #7f9ccb"></i></button><button data-mat="blush" aria-label="Blush mat"><i style="background:#eab8b2"></i></button></div><button data-t="snd">Sound on</button><button data-t="open">Full table</button><button data-t="close">Close</button></div><div class="mjt-bot"><p class="mjt-say" aria-live="polite"></p><div class="mjt-row"><button data-t="wash">Wash the tiles</button><button data-t="build">Build the walls</button><button data-t="hand">Show a winning hand</button></div></div>',_a=i=>Uint8Array.from(atob(i),t=>t.charCodeAt(0)),us=(()=>{try{return JSON.parse(localStorage.getItem("mahjong-table"))||{}}catch{return{}}})(),Vl=()=>{try{localStorage.setItem("mahjong-table",JSON.stringify(us))}catch{}};async function IB(i=()=>{}){let t=document.createElement("div");if(t.className="mjt",t.innerHTML=Sp,!document.getElementById("mjt-css")){let D=document.createElement("style");D.id="mjt-css",D.textContent=Pp,document.head.append(D)}let e=D=>t.querySelector(D),A=D=>e(`[data-t=${D}]`),n=[new FontFace("MjCjk",_a(Dl)),new FontFace("MjLatin",_a(Ql)),new FontFace("MjDigit",_a(Pl))];for(let D of n)await D.load(),document.fonts.add(D);let s=e("canvas"),r=new no({canvas:s,antialias:!0,powerPreference:"high-performance"});r.toneMapping=Wn,r.toneMappingExposure=.92,r.shadowMap.enabled=!0,r.shadowMap.type=Ci;let o=new Ei,c=new Ge(30,1,1,80),a=new fn(r);o.environment=a.fromScene(new oo,.04).texture,o.environmentIntensity=.34,o.background=new zt("#150d0a");let l=new Jn("#ffe9cc",3.1);l.position.set(-6,13,-7),l.castShadow=!0,l.shadow.mapSize.set(2048,2048),Object.assign(l.shadow.camera,{left:-8.5,right:8.5,top:9,bottom:-9,near:2,far:32}),l.shadow.bias=-4e-4,l.shadow.normalBias=.02,l.shadow.radius=3.2,o.add(l);let f=(D,W=!0)=>{let ft=new sn(D);return W&&(ft.colorSpace=Je),ft.anisotropy=8,ft},h=10.2,u=12.03,m=.66,B=f(bl());B.wrapS=B.wrapT=Bi;let g=D=>{let W=B.clone();return W.repeat.set(...D),new oi({map:W,roughness:.42,clearcoat:.55,clearcoatRoughness:.22})},d=(D,W,ft,qt,ie,ce,ht,vt=.08)=>{let ne=new de(new Pi(D,W,ft,4,vt),qt);return ne.position.set(ie,ce,ht),ne.castShadow=ne.receiveShadow=!0,o.add(ne),ne},E=new de(new DA(60,44),g([4.2,6]));E.rotation.x=-Math.PI/2,E.position.y=-.1,E.receiveShadow=!0,o.add(E);let Q=new sn(Fl());Q.wrapS=Q.wrapT=Bi,Q.repeat.set(22,26);let I=new oi({roughness:.94,bumpMap:Q,bumpScale:.5,sheen:.35,sheenRoughness:.6});d(h,.1,u,I,0,-.05,0,.04);let x=new de(new DA(h-.08,u-.08),I);x.rotation.x=-Math.PI/2,x.position.y=.003,x.receiveShadow=!0,o.add(x);let y=[0,1,2,3].map(()=>({name:"",pts:""})),p=[];for(let D=0;D<4;D++){let W=new zA;W.rotation.y=D*Math.PI/2;let ft=D%2,qt=ft?u-1.9:h-.1,ie=(ft?h:u)/2+.18,ce=new de(new Pi(qt,.5,m,4,.1),g([.9,.12]));ce.position.set(0,.22,ie),ce.castShadow=ce.receiveShadow=!0,W.add(ce);let ht=new PA({color:"#c99a4c",metalness:1,roughness:.28});for(let ne of[-1,1]){let Me=new de(new Pi(.14,.54,m+.05,3,.05),ht);Me.position.set(ne*(qt/2-.3),.22,ie),Me.castShadow=!0,W.add(Me)}let vt=new de(new DA(6,.656),new PA({transparent:!0,roughness:.35,metalness:.35}));vt.rotation.x=-Math.PI/2,vt.position.set(0,.474,ie),vt.receiveShadow=!0,W.add(vt),p.push(vt),o.add(W)}let v=(D,W)=>{let ft=p[D].material;ft.map?.dispose(),ft.map=f(Rl(y[D].name,String(y[D].pts),W)),ft.emissive.set(W?"#d89a3c":"#5a3c14"),ft.emissiveMap=ft.map,ft.needsUpdate=!0};y.forEach((D,W)=>v(W));function U(D){for(let W=0;W<4;W++){let ft=D[W]||{name:"",pts:""};(ft.name!==y[W].name||String(ft.pts)!==String(y[W].pts))&&(y[W]={name:ft.name,pts:ft.pts},v(W,!1))}Zt=Math.max(Zt,.2)}let T=72,b=gn(Date.now()&65535),L=[];for(let D=0;D<34;D++)for(let W=0;W<4;W++)L.push(D);for(let D=0;D<8;D++)L.push(34+D%4,38);let O=[[34,36,2,2,2,11,11,11,20,20,20,31,31,31],[35,36,5,5,5,38,14,14,14,14,23,23,23,23],[27,27,28,28,29,29,30,30,34,35,36,37,33,33],[34,35,36,37,8,8,8,8,17,17,17,38,26,26],[32,32,32,9,9,9,10,10,10,38,12,12,12,12]],S=[34,36,2,2,2,11,11,11,20,20,20,31,31,31];for(let D of S)L.splice(L.indexOf(D),1);for(let D=L.length-1;D>0;D--){let W=b()*(D+1)|0;[L[D],L[W]]=[L[W],L[D]]}let j=[...S,...L.slice(0,T-14)],J=j.map((D,W)=>({f:D,x:0,y:0,a:0,vx:0,vy:0,w:0,h:0,p:b()<.62?0:Math.PI,win:W<14})),G=new Pi(.74,.56,.99,6,.085);{let D=G.attributes.position,W=new Float32Array(D.count*3);for(let ft=0;ft<D.count;ft++)W[ft*3]=D.getY(ft);G.setAttribute("ty",new AA(new Float32Array(D.count).map((ft,qt)=>D.getY(qt)),1))}let nt={value:new zt},V=new oi({color:"#fff",roughness:.3,clearcoat:.7,clearcoatRoughness:.16,sheen:.2});V.onBeforeCompile=D=>{D.uniforms.back=nt,D.vertexShader=`attribute float ty;varying float vT;varying vec3 vP;varying float vS;
`+D.vertexShader.replace("#include <uv_vertex>",`#include <uv_vertex>
vT=ty;vP=position;vS=float(gl_InstanceID)*1.7;`),D.fragmentShader=`uniform vec3 back;varying float vT;varying vec3 vP;varying float vS;
`+D.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
float m=smoothstep(-.085,-.075,vT);float j=sin(vP.x*5.+sin(vP.z*7.+vS)*1.6+vS*3.)*sin(vP.z*4.3+sin(vP.x*6.)*1.3+vS*5.);vec3 jade=back*(1.+.28*j)+back*.5*smoothstep(.72,1.,j);diffuseColor.rgb=mix(jade,vec3(.905,.82,.655),m);`)};let tt=new si(G,V,T);tt.castShadow=tt.receiveShadow=!0,tt.frustumCulled=!1,o.add(tt);let et=_l(),Ct=new oi({map:f(et),transparent:!0,roughness:.5,clearcoat:.35,clearcoatRoughness:.3,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2});{let D=document.createElement("canvas");D.width=et.width,D.height=et.height;let W=D.getContext("2d");W.fillStyle="#fff",W.fillRect(0,0,D.width,D.height),W.filter="brightness(0) blur(2px)",W.drawImage(et,0,0),Ct.bumpMap=f(D,!1),Ct.bumpScale=3}Ct.onBeforeCompile=D=>{D.vertexShader=`attribute vec2 off;
`+D.vertexShader.replace("#include <uv_vertex>",`#include <uv_vertex>
vMapUv=uv*vec2(${1/wA},${1/ls})+off;vBumpMapUv=vMapUv;`)};let Ft=new DA(.74*.9,.99*.9);Ft.rotateX(-Math.PI/2),Ft.translate(0,.56/2+.0015,0),Ft.setAttribute("off",new vi(new Float32Array(J.flatMap(D=>[D.f%wA/wA,1-((D.f/wA|0)+1)/ls])),2));let X=new si(Ft,Ct,T);X.receiveShadow=!0,X.frustumCulled=!1,o.add(X);let pt=new re,Et=new iA,St=new iA,Mt=new H(0,1,0),Lt=new H(0,0,1),Be=new H,bt=new H(1,1,1);function te(){J.forEach((D,W)=>{let ft=Math.abs(Math.sin(D.p));Be.set(D.x,D.h+.56/2*(1-ft)+.74/2*ft+.004,-D.y),Et.setFromAxisAngle(Mt,D.a),St.setFromAxisAngle(Lt,D.p),pt.compose(Be,Et.multiply(St),bt),tt.setMatrixAt(W,pt),X.setMatrixAt(W,pt)}),tt.instanceMatrix.needsUpdate=X.instanceMatrix.needsUpdate=!0}J.map(D=>[b(),D]).sort((D,W)=>D[0]-W[0]).forEach(([,D],W)=>{D.x=(W%8-3.5)*1.12+(b()-.5)*.25,D.y=((W/8|0)-4)*1.15+(b()-.5)*.25,D.a=(b()-.5)*6.28});for(let D=0;D<160;D++)Pa(J,[],1/120,()=>{});let Jt="wash",Gt=new Map,le=null,Zt=2,pe=0,oe=0,De=[],he=(D,W)=>De.push({t:pe+D,f:W,run:oe}),Ke=(D,W)=>(D%=W,D>W/2?D-W:D<-W/2?D+W:D);function Qe(D,W,ft,qt,ie,ce){D.vx=D.vy=D.w=0,D.tw={s:pe+ft,d:qt,x:D.x,y:D.y,a:D.a,h:D.h,p:D.p,X:W.x??D.x,Y:W.y??D.y,A:D.a+Ke((W.a??D.a)-D.a,Math.PI*2),Hh:W.h??D.h,Pp:W.p??D.p,lift:ie,land:ce}}function ke(D){let W=[],ft=.74*1.012,qt=9;for(let ie=0;ie<qt;ie++)for(let ce=0;ce<4;ce++)for(let ht of[0,1]){let vt=(ie-(qt-1)/2)*ft+(ce%2,0),ne=ce%2?3.92:4,Me=ce*Math.PI/2,Ne=vt,BA=-ne;W.push({x:Ne*Math.cos(Me)-BA*Math.sin(Me),y:Ne*Math.sin(Me)+BA*Math.cos(Me),a:Me,h:ht*.56,l:ht})}return W.slice(0,D)}let F=(D,W)=>ft=>{bi("down",D,ft.x,W),bi("clack",D*.5,ft.x),Ze(6)},Ze=D=>{try{navigator.vibrate?.(D)}catch{}};function ae(){oe++,Jt="wash",le=null,J.forEach(D=>{if(D.tw&&(D.p=Math.round(D.p/Math.PI)*Math.PI,D.tw=null),D.fall=D.h>0,D.h>.56*.5){let W=Math.max(Math.abs(D.x),Math.abs(D.y)),ft=Math.abs(D.x)>Math.abs(D.y)?[-Math.sign(D.x),0]:[0,-Math.sign(D.y)];D.fall=!1,Qe(D,{x:D.x*(ft[0]?1:.8)+ft[0]*(1.06+b()*.2),y:D.y*(ft[1]?1:.8)+ft[1]*(1.06+b()*.2),a:D.a+(b()-.5)*.35,h:0},b()*.22,.3,.2,F(.3,1.15))}}),ot("all")}function fe(){ae(),le={s:pe,d:3.6},_t("")}function ut(){ae(),Zt=1,Jt="wall",le=null;let D=ke(T);[...J].sort(()=>b()-.5).forEach((ft,qt)=>{let ie=D[qt];Qe(ft,{...ie,p:Math.PI},qt*.03+(ie.l?.1:0),.5,1.1+ie.l*.4,F(.3+ie.l*.16,1.25))}),_t("")}function Ee(D){ae(),Jt="hand";let W=oe,ft=ke(T-14),qt=J.filter(ht=>ht.win),ie=J.filter(ht=>!ht.win).sort(()=>b()-.5),ce=O[b()*O.length|0];ie.forEach((ht,vt)=>Qe(ht,{...ft[vt],p:Math.PI},vt*.01,.45,1,vt%3?null:F(.16,1.3))),qt.forEach((ht,vt)=>Qe(ht,{x:(vt%7-3)*.74*1.02,y:vt<7?.72:-.72,a:0,h:0,p:Math.PI},.3+vt*.04,.5,1.6,F(.34,1.2))),he(.8,()=>ot("hand")),_t(D?`${D.name} won`:""),he(1.5,()=>qt.forEach((ht,vt)=>Tt(ht,ce[vt]))),qt.forEach((ht,vt)=>he(1.7+vt*.13+(vt>6?.2:0),()=>Qe(ht,{p:0},0,.3,.5,F(.42+(vt===13?.3:0),1.1+vt*.012)))),D&&(he(4.6,()=>{ot("all"),v(D.seat,!0)}),he(5,()=>{let ht=D.before,vt=D.people;for(let ne=1;ne<=8;ne++)he(ne*.08,()=>{vt.forEach((Me,Ne)=>{if(!Me)return;let BA=parseFloat(ht[Ne]?.pts)||0,XA=parseFloat(Me.pts)||0,gs=ne===8?Me.pts:(Bn=>/^[+-]/.test(Me.pts)&&Bn>0?"+"+Bn:String(Bn))(Math.round(BA+(XA-BA)*ne/8));y[Ne].pts!==gs&&(y[Ne].pts=gs,v(Ne,Ne===D.seat))}),bi("clack",.16,0,1.5)});_t(D.line)}),he(8,()=>{v(D.seat,!1),D.done()}))}let Tt=(D,W)=>{let ft=J.indexOf(D);D.f=W,Ft.attributes.off.setXY(ft,W%wA/wA,1-((W/wA|0)+1)/ls),Ft.attributes.off.needsUpdate=!0},_t=D=>{e(".mjt-say").textContent=D},C={all:{},hand:{}},M={d:30,z:0,e:1.1},R="all",At=2,$=0;function ot(D){R=D}function st(){let D=t.clientWidth,W=t.clientHeight;if(!D||!W)return;r.setPixelRatio(Math.min(At,devicePixelRatio||1)),r.setSize(D,W,!1),c.aspect=D/W;let ft=Math.tan(c.fov*Math.PI/360),qt=(ce,ht)=>Math.max(ce/2/(ft*c.aspect),ht/2/ft),ie=t.classList.contains("full");C.all=D/W<.8?{d:qt(11.5,15)+1,z:ie?.55:.2,e:1.2}:{d:qt(12.4,15.2)+.6,z:1.25,e:1.15},C.hand={d:qt(6.1,8)+.8,z:.1,e:1.02},(!st.done||st.full!==t.classList.contains("full"))&&(Object.assign(M,C[R]),st.done=1,st.full=t.classList.contains("full")),c.updateProjectionMatrix(),Zt=.3}new ResizeObserver(()=>{st(),st.done&&rA()}).observe(t);let Z=new Vn,lt=new eA(Mt,-.56/2),P=new jt,q=new H,k=D=>{let W=s.getBoundingClientRect();return P.set((D.clientX-W.left)/W.width*2-1,1-(D.clientY-W.top)/W.height*2),Z.setFromCamera(P,c),Z.ray.intersectPlane(lt,q)?{x:q.x,y:-q.z}:null};s.addEventListener("pointerdown",D=>{mn();let W=k(D);if(W){try{s.setPointerCapture(D.pointerId)}catch{}Gt.set(D.pointerId,{...W,tx:W.x,ty:W.y,vx:0,vy:0,sx:D.clientX,sy:D.clientY,t:performance.now(),moved:!1}),Zt=1}}),s.addEventListener("pointermove",D=>{let W=Gt.get(D.pointerId);if(!W)return;let ft=k(D);ft&&(W.tx=ft.x,W.ty=ft.y,!W.moved&&Math.hypot(D.clientX-W.sx,D.clientY-W.sy)>9&&(W.moved=!0,W.x=ft.x,W.y=ft.y,Jt!=="wash"&&(ae(),_t("")),le=null),Zt=1)});let ct=D=>{let W=Gt.get(D.pointerId);Gt.delete(D.pointerId),W&&!W.moved&&D.type==="pointerup"&&rt(D)};s.addEventListener("pointerup",ct),s.addEventListener("pointercancel",ct);function rt(D){k(D);let W=Z.intersectObject(tt)[0];if(!W)return;let ft=J[W.instanceId];ft.tw||Jt==="hand"&&!ft.win||(bi("clack",.2,ft.x,1.25),Qe(ft,{p:Math.abs(Math.cos(ft.p)-1)<.5?Math.PI:0},0,.34,.75,F(.45,1.1)))}function at(D){ao[D]||(D="peacock");let W=ao[D];us.mat=D,Vl(),I.map?.dispose(),I.map=f(Tl(D)),I.needsUpdate=!0,nt.value.set(W.back),t.querySelectorAll("[data-mat]").forEach(ft=>ft.setAttribute("aria-pressed",ft.dataset.mat===D)),Zt=.3}t.querySelectorAll("[data-mat]").forEach(D=>D.onclick=()=>at(D.dataset.mat));for(let[D,W]of[["wash",()=>{fe()}],["build",()=>ut()],["hand",()=>Ee()],["open",()=>it(!0)],["close",()=>it(!1)]])A(D).onclick=()=>{mn(),Zt=1,W()};let Dt=D=>{kl(D),A("snd").textContent=D?"Sound on":"Sound off",us.sound=D,Vl()};A("snd").onclick=()=>{mn(),Dt(!hs)},Dt(us.sound!==!1);let Yt=null;function it(D,W=!1){if(t.classList.toggle("full",D),t.classList.toggle("show",W),document.documentElement.style.overflow=D?"hidden":"",A("close").textContent=W?"Skip":"Close",D){if(!W){_t("Drag your fingers through the tiles. Tap one to turn it over.");let ft=oe;setTimeout(()=>{e(".mjt-say").textContent.startsWith("Drag")&&_t("")},5e3)}}else{_t(""),Jt==="hand"&&ut();let ft=Yt;Yt=null,ft?.()}st(),i(D)}addEventListener("keydown",D=>{D.key==="Escape"&&t.classList.contains("full")&&it(!1)});function Pt(D){mn();let W=y.map(ft=>({...ft}));it(!0,!0),Yt=()=>{U(D.people),D.end?.()},Ee({...D,before:W,done:()=>it(!1)})}at(us.mat||"peacock");let Ot=D=>D<.5?4*D*D*D:1-Math.pow(-2*D+2,3)/2,mt=new Map,ee=(D,W,ft,qt,ie)=>{let ce=qt.i*100+(ie?ie.i:99),ht=mt.get(ce)||-1;pe-ht>.09&&bi(ie?"clack":"down",Math.min(1,D/9),W,ie?1.06:1.2),mt.set(ce,pe)};function Ie(D){pe+=D;for(let ht=De.length-1;ht>=0;ht--)De[ht].run!==oe&&De.splice(ht,1);for(let ht of De.filter(vt=>vt.t<=pe))De.splice(De.indexOf(ht),1),ht.f();let W=[];for(let ht of Gt.values())if(ht.moved){ht.vx=(ht.tx-ht.x)/D,ht.vy=(ht.ty-ht.y)/D;let vt=Math.hypot(ht.vx,ht.vy);vt>16&&(ht.vx*=16/vt,ht.vy*=16/vt),ht.x+=ht.vx*D,ht.y+=ht.vy*D,W.push(ht)}if(le){let ht=(pe-le.s)/le.d;if(ht>=1)le=null;else{let vt=Math.sin(ht*Math.PI);for(let ne of[-1,1]){let Ne=pe*5.2*ne,BA=ne*2.05,XA=1.5;W.push({x:BA+Math.cos(Ne)*XA,y:-.3+Math.sin(Ne)*XA*1.9,vx:-Math.sin(Ne)*XA*5.2*ne*vt,vy:Math.cos(Ne)*XA*1.9*5.2*ne*vt})}}}let ft=0,qt=2;if(Jt==="wash")for(let ht=0;ht<qt;ht++)Pa(J,W,D/qt,ee);for(let ht of J){let vt=ht.tw;if(vt){ft=Math.max(ft,1);let ne=Math.max(0,Math.min(1,(pe-vt.s)/vt.d));if(ne>0){let Me=Ot(ne);ht.x=vt.x+(vt.X-vt.x)*Me,ht.y=vt.y+(vt.Y-vt.y)*Me,ht.a=vt.a+(vt.A-vt.a)*Me,ht.p=vt.p+(vt.Pp-vt.p)*Me,ht.h=vt.h+(vt.Hh-vt.h)*Me+Math.sin(Math.PI*Me)*vt.lift,ne===1&&(ht.tw=null,vt.land?.(ht))}}else ht.fall&&(ht.vh=(ht.vh||0)+30*D,ht.h-=ht.vh*D,ht.h<=0&&(ht.h=0,ht.fall=!1,ht.vh=0,bi("clack",.35,ht.x)),ft=1),ft+=Math.hypot(ht.vx,ht.vy)*.2}jl(Jt==="wash"?J.reduce((ht,vt)=>ht+(vt.tw?0:Math.hypot(vt.vx,vt.vy)),0):0);let ie=C[R],ce=0;for(let ht in M){let vt=ie[ht]-M[ht];M[ht]+=vt*Math.min(1,D*3.2),ce+=Math.abs(vt)}(ft>.02||ce>.01||Gt.size||De.length||le)&&(Zt=Math.max(Zt,.25)),Zt-=D}function rA(){te();let D=Math.sin(M.e)*M.d,W=Math.cos(M.e)*M.d;c.position.set(0,D,M.z+W),c.lookAt(0,0,M.z),r.render(o,c)}let wn=0,Ri=!1;function ds(D){if(Ri)return;requestAnimationFrame(ds);let W=Math.min(.12,(D-wn)/1e3||.016);if(wn=D,Zt>0&&st.done&&t.isConnected){let ft=Math.ceil(W/.034);for(let qt=0;qt<ft;qt++)Ie(W/ft);rA(),Ui.frames++,$=W>.03?$+1:Math.max(0,$-1),$>24&&At>1&&(At=At>1.5?1.5:1,$=0,st())}else $=0}let Ui={el:t,people:U,win:Pt,wash:()=>{mn(),Zt=1,fe(),he(3.9,ut)},build:ut,hand:Ee,full:it,setMat:at,tiles:J,tick:Ie,draw:rA,cur:M,fit:st,frames:0,get mode(){return Jt},get busy(){return Zt>0}};return s.addEventListener("webglcontextlost",()=>{Ri=!0,Ui.lost?.()}),requestAnimationFrame(ds),Ui}export{IB as mount};
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/

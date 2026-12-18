(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const r of document.querySelectorAll('link[rel="modulepreload"]'))i(r);new MutationObserver(r=>{for(const s of r)if(s.type==="childList")for(const a of s.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&i(a)}).observe(document,{childList:!0,subtree:!0});function t(r){const s={};return r.integrity&&(s.integrity=r.integrity),r.referrerPolicy&&(s.referrerPolicy=r.referrerPolicy),r.crossOrigin==="use-credentials"?s.credentials="include":r.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function i(r){if(r.ep)return;r.ep=!0;const s=t(r);fetch(r.href,s)}})();/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Pa="187",Sn={ROTATE:0,DOLLY:1,PAN:2},vn={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},Rc=0,go=1,Pc=2,Wn=1,Cc=2,kn=3,$i=0,zt=1,yi=2,kt=0,Xn=1,_o=2,vo=3,So=4,Cl=5,fi=100,Lc=101,Dc=102,Fc=103,Nc=104,zn=200,Ic=201,Uc=202,Oc=203,Ll=204,Dl=205,ks=206,Bc=207,zs=208,Gc=209,kc=210,zc=211,Hc=212,Vc=213,Wc=214,Hs=0,Vs=1,Ws=2,Zn=3,Xs=4,qs=5,Ys=6,Ks=7,Ca=0,Xc=1,qc=2,Ai=0,La=1,Da=2,Fa=3,Na=4,Ia=5,es=6,Ua=7,Fl=300,bn=301,$n=302,Br=303,as=304,Ji=1e3,ai=1001,Zs=1002,bt=1003,Yc=1004,or=1005,yt=1006,os=1007,Ti=1008,Wt=1009,Nl=1010,Il=1011,Jn=1012,Oa=1013,pi=1014,Zt=1015,Lt=1016,Ba=1017,Ga=1018,ji=1020,Ul=35902,Ol=35899,Bl=1021,Gl=1022,oi=1023,Gi=1026,wi=1027,ka=1028,za=1029,Qi=1030,Ha=1031,Va=1033,Gr=33776,kr=33777,zr=33778,Hr=33779,$s=35840,Js=35841,js=35842,Qs=35843,ea=36196,ta=37492,ia=37496,na=37488,ra=37489,Yr=37490,sa=37491,aa=37808,oa=37809,la=37810,ca=37811,da=37812,ha=37813,ua=37814,fa=37815,pa=37816,ma=37817,ga=37818,_a=37819,va=37820,Sa=37821,xa=36492,Ma=36494,ba=36495,ya=36283,Ea=36284,Kr=36285,Ta=36286,Kc=3200,jn=0,Zc=1,Ui="",Vt="srgb",Qn="srgb-linear",Zr="linear",at="srgb",ls=7680,$c=519,Jc=512,jc=513,Qc=514,kl=515,ed=516,td=517,zl=518,Hl=519,id=35044,xo="300 es",li=2e3,er=2001;function nd(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function $r(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function rd(){const n=$r("canvas");return n.style.display="block",n}const Mo={};function bo(...n){const e="THREE."+n.shift();console.log(e,...n)}function Vl(n){const e=n[0];if(typeof e=="string"&&e.startsWith("TSL:")){const t=n[1];t&&t.isStackTrace?n[0]+=" "+t.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function Oe(...n){n=Vl(n);const e="THREE."+n.shift();{const t=n[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...n)}}function tt(...n){n=Vl(n);const e="THREE."+n.shift();{const t=n[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...n)}}function xn(...n){const e=n.join(" ");e in Mo||(Mo[e]=!0,Oe(...n))}function sd(n,e,t){return new Promise(function(i,r){function s(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:r();break;case n.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:i()}}setTimeout(s,t)})}const ad={[Hs]:Hs,[Ws]:Ys,[Xs]:Xs,[Zn]:qs,[Vs]:Vs,[Ys]:Ws,[Ks]:Ks,[qs]:Zn};class zi{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){const i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){const i=this._listeners;if(i===void 0)return;const r=i[e];if(r!==void 0){const s=r.indexOf(t);s!==-1&&r.splice(s,1)}}dispatchEvent(e){const t=this._listeners;if(t===void 0)return;const i=t[e.type];if(i!==void 0){e.target=this;const r=i.slice(0);for(let s=0,a=r.length;s<a;s++)r[s].call(this,e);e.target=null}}}const Nt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let yo=1234567;const qn=Math.PI/180,tr=180/Math.PI;function Tn(){const n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Nt[n&255]+Nt[n>>8&255]+Nt[n>>16&255]+Nt[n>>24&255]+"-"+Nt[e&255]+Nt[e>>8&255]+"-"+Nt[e>>16&15|64]+Nt[e>>24&255]+"-"+Nt[t&63|128]+Nt[t>>8&255]+"-"+Nt[t>>16&255]+Nt[t>>24&255]+Nt[i&255]+Nt[i>>8&255]+Nt[i>>16&255]+Nt[i>>24&255]).toLowerCase()}function Xe(n,e,t){return Math.max(e,Math.min(t,n))}function Wa(n,e){return(n%e+e)%e}function od(n,e,t,i,r){return i+(n-e)*(r-i)/(t-e)}function ld(n,e,t){return n!==e?(t-n)/(e-n):0}function Yn(n,e,t){return(1-t)*n+t*e}function cd(n,e,t,i){return Yn(n,e,1-Math.exp(-t*i))}function dd(n,e=1){return e-Math.abs(Wa(n,e*2)-e)}function hd(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*(3-2*n))}function ud(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*n*(n*(n*6-15)+10))}function fd(n,e){return n+Math.floor(Math.random()*(e-n+1))}function pd(n,e){return n+Math.random()*(e-n)}function md(n){return n*(.5-Math.random())}function gd(n){n!==void 0&&(yo=n);let e=yo+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function _d(n){return n*qn}function vd(n){return n*tr}function Sd(n){return n>0&&Number.isInteger(n)&&2**Math.round(Math.log2(n))===n}function xd(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function Wl(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function Md(n,e,t,i,r){const s=Math.cos,a=Math.sin,o=s(t/2),c=a(t/2),l=s((e+i)/2),d=a((e+i)/2),p=s((e-i)/2),h=a((e-i)/2),u=s((i-e)/2),_=a((i-e)/2);switch(r){case"XYX":n.set(o*d,c*p,c*h,o*l);break;case"YZY":n.set(c*h,o*d,c*p,o*l);break;case"ZXZ":n.set(c*p,c*h,o*d,o*l);break;case"XZX":n.set(o*d,c*_,c*u,o*l);break;case"YXY":n.set(c*u,o*d,c*_,o*l);break;case"ZYZ":n.set(c*_,c*u,o*d,o*l);break;default:Oe("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+r)}}function Xa(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Xl(n,e){if(e.constructor===Float32Array)return n;const t=Xa(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/t,-1)}function ql(n,e){if(e.constructor===Float32Array)return n;const t=Xa(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*t)}const Gt={DEG2RAD:qn,RAD2DEG:tr,generateUUID:Tn,clamp:Xe,euclideanModulo:Wa,mapLinear:od,inverseLerp:ld,lerp:Yn,damp:cd,pingpong:dd,smoothstep:hd,smootherstep:ud,randInt:fd,randFloat:pd,randFloatSpread:md,seededRandom:gd,degToRad:_d,radToDeg:vd,isPowerOfTwo:Sd,ceilPowerOfTwo:xd,floorPowerOfTwo:Wl,setQuaternionFromProperEuler:Md,normalize:ql,denormalize:Xl};class Be{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,i=this.y,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6],this.y=r[1]*t+r[4]*i+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Xe(this.x,e.x,t.x),this.y=Xe(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Xe(this.x,e,t),this.y=Xe(this.y,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Xe(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(Xe(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const i=Math.cos(t),r=Math.sin(t),s=this.x-e.x,a=this.y-e.y;return this.x=s*i-a*r+e.x,this.y=s*r+a*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class ki{constructor(e=0,t=0,i=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=r}static slerpFlat(e,t,i,r,s,a,o){let c=i[r+0],l=i[r+1],d=i[r+2],p=i[r+3],h=s[a+0],u=s[a+1],_=s[a+2],S=s[a+3];if(p!==S||c!==h||l!==u||d!==_){let m=c*h+l*u+d*_+p*S;m<0&&(h=-h,u=-u,_=-_,S=-S,m=-m);let f=1-o;if(m<.9995){const y=Math.acos(m),C=Math.sin(y);f=Math.sin(f*y)/C,o=Math.sin(o*y)/C,c=c*f+h*o,l=l*f+u*o,d=d*f+_*o,p=p*f+S*o}else{c=c*f+h*o,l=l*f+u*o,d=d*f+_*o,p=p*f+S*o;const y=1/Math.sqrt(c*c+l*l+d*d+p*p);c*=y,l*=y,d*=y,p*=y}}e[t]=c,e[t+1]=l,e[t+2]=d,e[t+3]=p}static multiplyQuaternionsFlat(e,t,i,r,s,a){const o=i[r],c=i[r+1],l=i[r+2],d=i[r+3],p=s[a],h=s[a+1],u=s[a+2],_=s[a+3];return e[t]=o*_+d*p+c*u-l*h,e[t+1]=c*_+d*h+l*p-o*u,e[t+2]=l*_+d*u+o*h-c*p,e[t+3]=d*_-o*p-c*h-l*u,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,r){return this._x=e,this._y=t,this._z=i,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const i=e._x,r=e._y,s=e._z,a=e._order,o=Math.cos,c=Math.sin,l=o(i/2),d=o(r/2),p=o(s/2),h=c(i/2),u=c(r/2),_=c(s/2);switch(a){case"XYZ":this._x=h*d*p+l*u*_,this._y=l*u*p-h*d*_,this._z=l*d*_+h*u*p,this._w=l*d*p-h*u*_;break;case"YXZ":this._x=h*d*p+l*u*_,this._y=l*u*p-h*d*_,this._z=l*d*_-h*u*p,this._w=l*d*p+h*u*_;break;case"ZXY":this._x=h*d*p-l*u*_,this._y=l*u*p+h*d*_,this._z=l*d*_+h*u*p,this._w=l*d*p-h*u*_;break;case"ZYX":this._x=h*d*p-l*u*_,this._y=l*u*p+h*d*_,this._z=l*d*_-h*u*p,this._w=l*d*p+h*u*_;break;case"YZX":this._x=h*d*p+l*u*_,this._y=l*u*p+h*d*_,this._z=l*d*_-h*u*p,this._w=l*d*p-h*u*_;break;case"XZY":this._x=h*d*p-l*u*_,this._y=l*u*p-h*d*_,this._z=l*d*_+h*u*p,this._w=l*d*p+h*u*_;break;default:Oe("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const i=t/2,r=Math.sin(i);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,i=t[0],r=t[4],s=t[8],a=t[1],o=t[5],c=t[9],l=t[2],d=t[6],p=t[10],h=i+o+p;if(h>0){const u=.5/Math.sqrt(h+1);this._w=.25/u,this._x=(d-c)*u,this._y=(s-l)*u,this._z=(a-r)*u}else if(i>o&&i>p){const u=2*Math.sqrt(1+i-o-p);this._w=(d-c)/u,this._x=.25*u,this._y=(r+a)/u,this._z=(s+l)/u}else if(o>p){const u=2*Math.sqrt(1+o-i-p);this._w=(s-l)/u,this._x=(r+a)/u,this._y=.25*u,this._z=(c+d)/u}else{const u=2*Math.sqrt(1+p-i-o);this._w=(a-r)/u,this._x=(s+l)/u,this._y=(c+d)/u,this._z=.25*u}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Xe(this.dot(e),-1,1)))}rotateTowards(e,t){const i=this.angleTo(e);if(i===0)return this;const r=Math.min(1,t/i);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const i=e._x,r=e._y,s=e._z,a=e._w,o=t._x,c=t._y,l=t._z,d=t._w;return this._x=i*d+a*o+r*l-s*c,this._y=r*d+a*c+s*o-i*l,this._z=s*d+a*l+i*c-r*o,this._w=a*d-i*o-r*c-s*l,this._onChangeCallback(),this}slerp(e,t){let i=e._x,r=e._y,s=e._z,a=e._w,o=this.dot(e);o<0&&(i=-i,r=-r,s=-s,a=-a,o=-o);let c=1-t;if(o<.9995){const l=Math.acos(o),d=Math.sin(l);c=Math.sin(c*l)/d,t=Math.sin(t*l)/d,this._x=this._x*c+i*t,this._y=this._y*c+r*t,this._z=this._z*c+s*t,this._w=this._w*c+a*t,this._onChangeCallback()}else this._x=this._x*c+i*t,this._y=this._y*c+r*t,this._z=this._z*c+s*t,this._w=this._w*c+a*t,this.normalize();return this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),r=Math.sqrt(1-i),s=Math.sqrt(i);return this.set(r*Math.sin(e),r*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class V{static{this.prototype.isVector3=!0}constructor(e=0,t=0,i=0){this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Eo.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Eo.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6]*r,this.y=s[1]*t+s[4]*i+s[7]*r,this.z=s[2]*t+s[5]*i+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,i=this.y,r=this.z,s=e.elements,a=1/(s[3]*t+s[7]*i+s[11]*r+s[15]);return this.x=(s[0]*t+s[4]*i+s[8]*r+s[12])*a,this.y=(s[1]*t+s[5]*i+s[9]*r+s[13])*a,this.z=(s[2]*t+s[6]*i+s[10]*r+s[14])*a,this}applyQuaternion(e){const t=this.x,i=this.y,r=this.z,s=e.x,a=e.y,o=e.z,c=e.w,l=2*(a*r-o*i),d=2*(o*t-s*r),p=2*(s*i-a*t);return this.x=t+c*l+a*p-o*d,this.y=i+c*d+o*l-s*p,this.z=r+c*p+s*d-a*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[4]*i+s[8]*r,this.y=s[1]*t+s[5]*i+s[9]*r,this.z=s[2]*t+s[6]*i+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Xe(this.x,e.x,t.x),this.y=Xe(this.y,e.y,t.y),this.z=Xe(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Xe(this.x,e,t),this.y=Xe(this.y,e,t),this.z=Xe(this.z,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Xe(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const i=e.x,r=e.y,s=e.z,a=t.x,o=t.y,c=t.z;return this.x=r*c-s*o,this.y=s*a-i*c,this.z=i*o-r*a,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return cs.copy(this).projectOnVector(e),this.sub(cs)}reflect(e){return this.sub(cs.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(Xe(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y,r=this.z-e.z;return t*t+i*i+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){const r=Math.sin(t)*e;return this.x=r*Math.sin(i),this.y=Math.cos(t)*e,this.z=r*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const cs=new V,Eo=new ki;class ze{static{this.prototype.isMatrix3=!0}constructor(e,t,i,r,s,a,o,c,l){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,r,s,a,o,c,l)}set(e,t,i,r,s,a,o,c,l){const d=this.elements;return d[0]=e,d[1]=r,d[2]=o,d[3]=t,d[4]=s,d[5]=c,d[6]=i,d[7]=a,d[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,r=t.elements,s=this.elements,a=i[0],o=i[3],c=i[6],l=i[1],d=i[4],p=i[7],h=i[2],u=i[5],_=i[8],S=r[0],m=r[3],f=r[6],y=r[1],C=r[4],b=r[7],R=r[2],w=r[5],g=r[8];return s[0]=a*S+o*y+c*R,s[3]=a*m+o*C+c*w,s[6]=a*f+o*b+c*g,s[1]=l*S+d*y+p*R,s[4]=l*m+d*C+p*w,s[7]=l*f+d*b+p*g,s[2]=h*S+u*y+_*R,s[5]=h*m+u*C+_*w,s[8]=h*f+u*b+_*g,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],a=e[4],o=e[5],c=e[6],l=e[7],d=e[8];return t*a*d-t*o*l-i*s*d+i*o*c+r*s*l-r*a*c}invert(){const e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],a=e[4],o=e[5],c=e[6],l=e[7],d=e[8],p=d*a-o*l,h=o*c-d*s,u=l*s-a*c,_=t*p+i*h+r*u;if(_===0)return this.set(0,0,0,0,0,0,0,0,0);const S=1/_;return e[0]=p*S,e[1]=(r*l-d*i)*S,e[2]=(o*i-r*a)*S,e[3]=h*S,e[4]=(d*t-r*c)*S,e[5]=(r*s-o*t)*S,e[6]=u*S,e[7]=(i*c-l*t)*S,e[8]=(a*t-i*s)*S,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,r,s,a,o){const c=Math.cos(s),l=Math.sin(s);return this.set(i*c,i*l,-i*(c*a+l*o)+a+e,-r*l,r*c,-r*(-l*a+c*o)+o+t,0,0,1),this}scale(e,t){return xn("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(ds.makeScale(e,t)),this}rotate(e){return xn("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(ds.makeRotation(-e)),this}translate(e,t){return xn("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(ds.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,i=e.elements;for(let r=0;r<9;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const ds=new ze,To=new ze().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),wo=new ze().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function bd(){const n={enabled:!0,workingColorSpace:Qn,spaces:{},convert:function(r,s,a){return this.enabled===!1||s===a||!s||!a||(this.spaces[s].transfer===at&&(r.r=Ri(r.r),r.g=Ri(r.g),r.b=Ri(r.b)),this.spaces[s].primaries!==this.spaces[a].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===at&&(r.r=Mn(r.r),r.g=Mn(r.g),r.b=Mn(r.b))),r},workingToColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},colorSpaceToWorking:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===Ui?Zr:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,a){return r.copy(this.spaces[a].fromXYZ).multiply(this.spaces[s].toXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[Qn]:{primaries:e,whitePoint:i,transfer:Zr,toXYZ:To,fromXYZ:wo,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Vt},outputColorSpaceConfig:{drawingBufferColorSpace:Vt}},[Vt]:{primaries:e,whitePoint:i,transfer:at,toXYZ:To,fromXYZ:wo,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Vt}}}),n}const Ze=bd();function Ri(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Mn(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}let rn;class yd{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{rn===void 0&&(rn=$r("canvas")),rn.width=e.width,rn.height=e.height;const r=rn.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),i=rn}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=$r("canvas");t.width=e.width,t.height=e.height;const i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);const r=i.getImageData(0,0,e.width,e.height),s=r.data;for(let a=0;a<s.length;a++)s[a]=Ri(s[a]/255)*255;return i.putImageData(r,0,0),t}else if(e.data){const t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(Ri(t[i]/255)*255):t[i]=Ri(t[i]);return{data:t,width:e.width,height:e.height}}else return Oe("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let Ed=0;class qa{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Ed++}),this.uuid=Tn(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const i={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let a=0,o=r.length;a<o;a++)r[a].isDataTexture?s.push(hs(r[a].image)):s.push(hs(r[a]))}else s=hs(r);i.url=s}return t||(e.images[this.uuid]=i),i}}function hs(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?yd.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(Oe("Texture: Unable to serialize Texture."),{})}let Td=0;const us=new V;class Ut extends zi{constructor(e=Ut.DEFAULT_IMAGE,t=Ut.DEFAULT_MAPPING,i=ai,r=ai,s=yt,a=Ti,o=oi,c=Wt,l=Ut.DEFAULT_ANISOTROPY,d=Ui){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Td++}),this.uuid=Tn(),this.name="",this.source=new qa(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=r,this.magFilter=s,this.minFilter=a,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new Be(0,0),this.repeat=new Be(1,1),this.center=new Be(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ze,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=d,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(us).x}get height(){return this.source.getSize(us).y}get depth(){return this.source.getSize(us).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const t in e){const i=e[t];if(i===void 0){Oe(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}const r=this[t];if(r===void 0){Oe(`Texture.setValues(): property '${t}' does not exist.`);continue}r&&i&&r.isVector2&&i.isVector2||r&&i&&r.isVector3&&i.isVector3||r&&i&&r.isMatrix3&&i.isMatrix3?r.copy(i):this[t]=i}}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Fl)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Ji:e.x=e.x-Math.floor(e.x);break;case ai:e.x=e.x<0?0:1;break;case Zs:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Ji:e.y=e.y-Math.floor(e.y);break;case ai:e.y=e.y<0?0:1;break;case Zs:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}Ut.DEFAULT_IMAGE=null;Ut.DEFAULT_MAPPING=Fl;Ut.DEFAULT_ANISOTROPY=1;class _t{static{this.prototype.isVector4=!0}constructor(e=0,t=0,i=0,r=1){this.x=e,this.y=t,this.z=i,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,r){return this.x=e,this.y=t,this.z=i,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,i=this.y,r=this.z,s=this.w,a=e.elements;return this.x=a[0]*t+a[4]*i+a[8]*r+a[12]*s,this.y=a[1]*t+a[5]*i+a[9]*r+a[13]*s,this.z=a[2]*t+a[6]*i+a[10]*r+a[14]*s,this.w=a[3]*t+a[7]*i+a[11]*r+a[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,r,s;const c=e.elements,l=c[0],d=c[4],p=c[8],h=c[1],u=c[5],_=c[9],S=c[2],m=c[6],f=c[10];if(Math.abs(d-h)<.01&&Math.abs(p-S)<.01&&Math.abs(_-m)<.01){if(Math.abs(d+h)<.1&&Math.abs(p+S)<.1&&Math.abs(_+m)<.1&&Math.abs(l+u+f-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const C=(l+1)/2,b=(u+1)/2,R=(f+1)/2,w=(d+h)/4,g=(p+S)/4,x=(_+m)/4;return C>b&&C>R?C<.01?(i=0,r=.707106781,s=.707106781):(i=Math.sqrt(C),r=w/i,s=g/i):b>R?b<.01?(i=.707106781,r=0,s=.707106781):(r=Math.sqrt(b),i=w/r,s=x/r):R<.01?(i=.707106781,r=.707106781,s=0):(s=Math.sqrt(R),i=g/s,r=x/s),this.set(i,r,s,t),this}let y=Math.sqrt((m-_)*(m-_)+(p-S)*(p-S)+(h-d)*(h-d));return Math.abs(y)<.001&&(y=1),this.x=(m-_)/y,this.y=(p-S)/y,this.z=(h-d)/y,this.w=Math.acos((l+u+f-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Xe(this.x,e.x,t.x),this.y=Xe(this.y,e.y,t.y),this.z=Xe(this.z,e.z,t.z),this.w=Xe(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Xe(this.x,e,t),this.y=Xe(this.y,e,t),this.z=Xe(this.z,e,t),this.w=Xe(this.w,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Xe(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class wd extends zi{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:yt,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new _t(0,0,e,t),this.scissorTest=!1,this.viewport=new _t(0,0,e,t),this.textures=[];const r=i.count;for(let s=0;s<r;s++)this.textures[s]=new Ut({width:e,height:t,depth:i.depth}),this.textures[s].isRenderTargetTexture=!0,this.textures[s].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(e={}){const t={minFilter:yt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=i,this.textures[r].isData3DTexture!==!0&&(this.textures[r].isArrayTexture=this.textures[r].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;const r=Object.assign({},e.textures[t].image);this.textures[t].source=new qa(r)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){const t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class qt extends wd{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}}class Yl extends Ut{constructor(e=null,t=1,i=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=bt,this.minFilter=bt,this.wrapR=ai,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class Ad extends Ut{constructor(e=null,t=1,i=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=bt,this.minFilter=bt,this.wrapR=ai,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}}class st{static{this.prototype.isMatrix4=!0}constructor(e,t,i,r,s,a,o,c,l,d,p,h,u,_,S,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,r,s,a,o,c,l,d,p,h,u,_,S,m)}set(e,t,i,r,s,a,o,c,l,d,p,h,u,_,S,m){const f=this.elements;return f[0]=e,f[4]=t,f[8]=i,f[12]=r,f[1]=s,f[5]=a,f[9]=o,f[13]=c,f[2]=l,f[6]=d,f[10]=p,f[14]=h,f[3]=u,f[7]=_,f[11]=S,f[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new st().fromArray(this.elements)}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){const t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),i.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();const t=this.elements,i=e.elements,r=1/sn.setFromMatrixColumn(e,0).length(),s=1/sn.setFromMatrixColumn(e,1).length(),a=1/sn.setFromMatrixColumn(e,2).length();return t[0]=i[0]*r,t[1]=i[1]*r,t[2]=i[2]*r,t[3]=0,t[4]=i[4]*s,t[5]=i[5]*s,t[6]=i[6]*s,t[7]=0,t[8]=i[8]*a,t[9]=i[9]*a,t[10]=i[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,i=e.x,r=e.y,s=e.z,a=Math.cos(i),o=Math.sin(i),c=Math.cos(r),l=Math.sin(r),d=Math.cos(s),p=Math.sin(s);if(e.order==="XYZ"){const h=a*d,u=a*p,_=o*d,S=o*p;t[0]=c*d,t[4]=-c*p,t[8]=l,t[1]=u+_*l,t[5]=h-S*l,t[9]=-o*c,t[2]=S-h*l,t[6]=_+u*l,t[10]=a*c}else if(e.order==="YXZ"){const h=c*d,u=c*p,_=l*d,S=l*p;t[0]=h+S*o,t[4]=_*o-u,t[8]=a*l,t[1]=a*p,t[5]=a*d,t[9]=-o,t[2]=u*o-_,t[6]=S+h*o,t[10]=a*c}else if(e.order==="ZXY"){const h=c*d,u=c*p,_=l*d,S=l*p;t[0]=h-S*o,t[4]=-a*p,t[8]=_+u*o,t[1]=u+_*o,t[5]=a*d,t[9]=S-h*o,t[2]=-a*l,t[6]=o,t[10]=a*c}else if(e.order==="ZYX"){const h=a*d,u=a*p,_=o*d,S=o*p;t[0]=c*d,t[4]=_*l-u,t[8]=h*l+S,t[1]=c*p,t[5]=S*l+h,t[9]=u*l-_,t[2]=-l,t[6]=o*c,t[10]=a*c}else if(e.order==="YZX"){const h=a*c,u=a*l,_=o*c,S=o*l;t[0]=c*d,t[4]=S-h*p,t[8]=_*p+u,t[1]=p,t[5]=a*d,t[9]=-o*d,t[2]=-l*d,t[6]=u*p+_,t[10]=h-S*p}else if(e.order==="XZY"){const h=a*c,u=a*l,_=o*c,S=o*l;t[0]=c*d,t[4]=-p,t[8]=l*d,t[1]=h*p+S,t[5]=a*d,t[9]=u*p-_,t[2]=_*p-u,t[6]=o*d,t[10]=S*p+h}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Rd,e,Pd)}lookAt(e,t,i){const r=this.elements;return Yt.subVectors(e,t),Yt.lengthSq()===0&&(Yt.z=1),Yt.normalize(),Li.crossVectors(i,Yt),Li.lengthSq()===0&&(Math.abs(i.z)===1?Yt.x+=1e-4:Yt.z+=1e-4,Yt.normalize(),Li.crossVectors(i,Yt)),Li.normalize(),lr.crossVectors(Yt,Li),r[0]=Li.x,r[4]=lr.x,r[8]=Yt.x,r[1]=Li.y,r[5]=lr.y,r[9]=Yt.y,r[2]=Li.z,r[6]=lr.z,r[10]=Yt.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,r=t.elements,s=this.elements,a=i[0],o=i[4],c=i[8],l=i[12],d=i[1],p=i[5],h=i[9],u=i[13],_=i[2],S=i[6],m=i[10],f=i[14],y=i[3],C=i[7],b=i[11],R=i[15],w=r[0],g=r[4],x=r[8],D=r[12],P=r[1],E=r[5],L=r[9],N=r[13],T=r[2],I=r[6],O=r[10],G=r[14],ee=r[3],z=r[7],q=r[11],j=r[15];return s[0]=a*w+o*P+c*T+l*ee,s[4]=a*g+o*E+c*I+l*z,s[8]=a*x+o*L+c*O+l*q,s[12]=a*D+o*N+c*G+l*j,s[1]=d*w+p*P+h*T+u*ee,s[5]=d*g+p*E+h*I+u*z,s[9]=d*x+p*L+h*O+u*q,s[13]=d*D+p*N+h*G+u*j,s[2]=_*w+S*P+m*T+f*ee,s[6]=_*g+S*E+m*I+f*z,s[10]=_*x+S*L+m*O+f*q,s[14]=_*D+S*N+m*G+f*j,s[3]=y*w+C*P+b*T+R*ee,s[7]=y*g+C*E+b*I+R*z,s[11]=y*x+C*L+b*O+R*q,s[15]=y*D+C*N+b*G+R*j,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[4],r=e[8],s=e[12],a=e[1],o=e[5],c=e[9],l=e[13],d=e[2],p=e[6],h=e[10],u=e[14],_=e[3],S=e[7],m=e[11],f=e[15],y=c*u-l*h,C=o*u-l*p,b=o*h-c*p,R=a*u-l*d,w=a*h-c*d,g=a*p-o*d;return t*(S*y-m*C+f*b)-i*(_*y-m*R+f*w)+r*(_*C-S*R+f*g)-s*(_*b-S*w+m*g)}determinantAffine(){const e=this.elements,t=e[0],i=e[4],r=e[8],s=e[1],a=e[5],o=e[9],c=e[2],l=e[6],d=e[10];return t*(a*d-o*l)-i*(s*d-o*c)+r*(s*l-a*c)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){const r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=i),this}invert(){const e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],a=e[4],o=e[5],c=e[6],l=e[7],d=e[8],p=e[9],h=e[10],u=e[11],_=e[12],S=e[13],m=e[14],f=e[15],y=t*o-i*a,C=t*c-r*a,b=t*l-s*a,R=i*c-r*o,w=i*l-s*o,g=r*l-s*c,x=d*S-p*_,D=d*m-h*_,P=d*f-u*_,E=p*m-h*S,L=p*f-u*S,N=h*f-u*m,T=y*N-C*L+b*E+R*P-w*D+g*x;if(T===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const I=1/T;return e[0]=(o*N-c*L+l*E)*I,e[1]=(r*L-i*N-s*E)*I,e[2]=(S*g-m*w+f*R)*I,e[3]=(h*w-p*g-u*R)*I,e[4]=(c*P-a*N-l*D)*I,e[5]=(t*N-r*P+s*D)*I,e[6]=(m*b-_*g-f*C)*I,e[7]=(d*g-h*b+u*C)*I,e[8]=(a*L-o*P+l*x)*I,e[9]=(i*P-t*L-s*x)*I,e[10]=(_*w-S*b+f*y)*I,e[11]=(p*b-d*w-u*y)*I,e[12]=(o*D-a*E-c*x)*I,e[13]=(t*E-i*D+r*x)*I,e[14]=(S*C-_*R-m*y)*I,e[15]=(d*R-p*C+h*y)*I,this}scale(e){const t=this.elements,i=e.x,r=e.y,s=e.z;return t[0]*=i,t[4]*=r,t[8]*=s,t[1]*=i,t[5]*=r,t[9]*=s,t[2]*=i,t[6]*=r,t[10]*=s,t[3]*=i,t[7]*=r,t[11]*=s,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,r))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const i=Math.cos(t),r=Math.sin(t),s=1-i,a=e.x,o=e.y,c=e.z,l=s*a,d=s*o;return this.set(l*a+i,l*o-r*c,l*c+r*o,0,l*o+r*c,d*o+i,d*c-r*a,0,l*c-r*o,d*c+r*a,s*c*c+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,r,s,a){return this.set(1,i,s,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,i){const r=this.elements,s=t._x,a=t._y,o=t._z,c=t._w,l=s+s,d=a+a,p=o+o,h=s*l,u=s*d,_=s*p,S=a*d,m=a*p,f=o*p,y=c*l,C=c*d,b=c*p,R=i.x,w=i.y,g=i.z;return r[0]=(1-(S+f))*R,r[1]=(u+b)*R,r[2]=(_-C)*R,r[3]=0,r[4]=(u-b)*w,r[5]=(1-(h+f))*w,r[6]=(m+y)*w,r[7]=0,r[8]=(_+C)*g,r[9]=(m-y)*g,r[10]=(1-(h+S))*g,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,i){const r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];const s=this.determinantAffine();if(s===0)return i.set(1,1,1),t.identity(),this;let a=sn.set(r[0],r[1],r[2]).length();const o=sn.set(r[4],r[5],r[6]).length(),c=sn.set(r[8],r[9],r[10]).length();s<0&&(a=-a),ti.copy(this);const l=1/a,d=1/o,p=1/c;return ti.elements[0]*=l,ti.elements[1]*=l,ti.elements[2]*=l,ti.elements[4]*=d,ti.elements[5]*=d,ti.elements[6]*=d,ti.elements[8]*=p,ti.elements[9]*=p,ti.elements[10]*=p,t.setFromRotationMatrix(ti),i.x=a,i.y=o,i.z=c,this}makePerspective(e,t,i,r,s,a,o=li,c=!1){const l=this.elements,d=2*s/(t-e),p=2*s/(i-r),h=(t+e)/(t-e),u=(i+r)/(i-r);let _,S;if(c)_=s/(a-s),S=a*s/(a-s);else if(o===li)_=-(a+s)/(a-s),S=-2*a*s/(a-s);else if(o===er)_=-a/(a-s),S=-a*s/(a-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=d,l[4]=0,l[8]=h,l[12]=0,l[1]=0,l[5]=p,l[9]=u,l[13]=0,l[2]=0,l[6]=0,l[10]=_,l[14]=S,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,i,r,s,a,o=li,c=!1){const l=this.elements,d=2/(t-e),p=2/(i-r),h=-(t+e)/(t-e),u=-(i+r)/(i-r);let _,S;if(c)_=1/(a-s),S=a/(a-s);else if(o===li)_=-2/(a-s),S=-(a+s)/(a-s);else if(o===er)_=-1/(a-s),S=-s/(a-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=d,l[4]=0,l[8]=0,l[12]=h,l[1]=0,l[5]=p,l[9]=0,l[13]=u,l[2]=0,l[6]=0,l[10]=_,l[14]=S,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){const t=this.elements,i=e.elements;for(let r=0;r<16;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}}const sn=new V,ti=new st,Rd=new V(0,0,0),Pd=new V(1,1,1),Li=new V,lr=new V,Yt=new V,Ao=new st,Ro=new ki;class Pi{constructor(e=0,t=0,i=0,r=Pi.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,r=this._order){return this._x=e,this._y=t,this._z=i,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){const r=e.elements,s=r[0],a=r[4],o=r[8],c=r[1],l=r[5],d=r[9],p=r[2],h=r[6],u=r[10];switch(t){case"XYZ":this._y=Math.asin(Xe(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-d,u),this._z=Math.atan2(-a,s)):(this._x=Math.atan2(h,l),this._z=0);break;case"YXZ":this._x=Math.asin(-Xe(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(o,u),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-p,s),this._z=0);break;case"ZXY":this._x=Math.asin(Xe(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-p,u),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(c,s));break;case"ZYX":this._y=Math.asin(-Xe(p,-1,1)),Math.abs(p)<.9999999?(this._x=Math.atan2(h,u),this._z=Math.atan2(c,s)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(Xe(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-d,l),this._y=Math.atan2(-p,s)):(this._x=0,this._y=Math.atan2(o,u));break;case"XZY":this._z=Math.asin(-Xe(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(h,l),this._y=Math.atan2(o,s)):(this._x=Math.atan2(-d,u),this._y=0);break;default:Oe("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return Ao.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Ao,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Ro.setFromEuler(this),this.setFromQuaternion(Ro,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Pi.DEFAULT_ORDER="XYZ";class Kl{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let Cd=0;const Po=new V,an=new ki,gi=new st,cr=new V,Ln=new V,Ld=new V,Dd=new ki,Co=new V(1,0,0),Lo=new V(0,1,0),Do=new V(0,0,1),Fo={type:"added"},Fd={type:"removed"},on={type:"childadded",child:null},fs={type:"childremoved",child:null};class Et extends zi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Cd++}),this.uuid=Tn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Et.DEFAULT_UP.clone();const e=new V,t=new Pi,i=new ki,r=new V(1,1,1);function s(){i.setFromEuler(t,!1)}function a(){t.setFromQuaternion(i,void 0,!1)}t._onChange(s),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new st},normalMatrix:{value:new ze}}),this.matrix=new st,this.matrixWorld=new st,this.matrixAutoUpdate=Et.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Et.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Kl,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return an.setFromAxisAngle(e,t),this.quaternion.multiply(an),this}rotateOnWorldAxis(e,t){return an.setFromAxisAngle(e,t),this.quaternion.premultiply(an),this}rotateX(e){return this.rotateOnAxis(Co,e)}rotateY(e){return this.rotateOnAxis(Lo,e)}rotateZ(e){return this.rotateOnAxis(Do,e)}translateOnAxis(e,t){return Po.copy(e).applyQuaternion(this.quaternion),this.position.add(Po.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Co,e)}translateY(e){return this.translateOnAxis(Lo,e)}translateZ(e){return this.translateOnAxis(Do,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(gi.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?cr.copy(e):cr.set(e,t,i);const r=this.parent;this.updateWorldMatrix(!0,!1),Ln.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?gi.lookAt(Ln,cr,this.up):gi.lookAt(cr,Ln,this.up),this.quaternion.setFromRotationMatrix(gi),r&&(gi.extractRotation(r.matrixWorld),an.setFromRotationMatrix(gi),this.quaternion.premultiply(an.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(tt("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Fo),on.child=e,this.dispatchEvent(on),on.child=null):tt("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Fd),fs.child=e,this.dispatchEvent(fs),fs.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),gi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),gi.multiply(e.parent.matrixWorld)),e.applyMatrix4(gi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Fo),on.child=e,this.dispatchEvent(on),on.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,r=this.children.length;i<r;i++){const a=this.children[i].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);const r=this.children;for(let s=0,a=r.length;s<a;s++)r[s].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ln,e,Ld),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ln,Dd,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);const t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);const e=this.pivot;if(e!==null){const t=e.x,i=e.y,r=e.z,s=this.matrix.elements;s[12]+=t-s[0]*t-s[4]*i-s[8]*r,s[13]+=i-s[1]*t-s[5]*i-s[9]*r,s[14]+=r-s[2]*t-s[6]*i-s[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t,i=!1){const r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),t===!0){const s=this.children;for(let a=0,o=s.length;a<o;a++)s[a].updateWorldMatrix(!1,!0,i)}}toJSON(e){const t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(o=>({...o})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function s(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const c=o.shapes;if(Array.isArray(c))for(let l=0,d=c.length;l<d;l++){const p=c[l];s(e.shapes,p)}else s(e.shapes,c)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(s(e.materials,this.material[c]));r.material=o}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let o=0;o<this.children.length;o++)r.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let o=0;o<this.animations.length;o++){const c=this.animations[o];r.animations.push(s(e.animations,c))}}if(t){const o=a(e.geometries),c=a(e.materials),l=a(e.textures),d=a(e.images),p=a(e.shapes),h=a(e.skeletons),u=a(e.animations),_=a(e.nodes);o.length>0&&(i.geometries=o),c.length>0&&(i.materials=c),l.length>0&&(i.textures=l),d.length>0&&(i.images=d),p.length>0&&(i.shapes=p),h.length>0&&(i.skeletons=h),u.length>0&&(i.animations=u),_.length>0&&(i.nodes=_)}return i.object=r,i;function a(o){const c=[];for(const l in o){const d=o[l];delete d.metadata,c.push(d)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){const r=e.children[i];this.add(r.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}}Et.DEFAULT_UP=new V(0,1,0);Et.DEFAULT_MATRIX_AUTO_UPDATE=!0;Et.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;class Hn extends Et{constructor(){super(),this.isGroup=!0,this.type="Group"}}const Nd={type:"move"};class ps{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Hn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Hn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new V,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new V),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Hn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new V,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new V,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let r=null,s=null,a=null;const o=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){a=!0;for(const S of e.hand.values()){const m=t.getJointPose(S,i),f=this._getHandJoint(l,S);m!==null&&(f.matrix.fromArray(m.transform.matrix),f.matrix.decompose(f.position,f.quaternion,f.scale),f.matrixWorldNeedsUpdate=!0,f.jointRadius=m.radius),f.visible=m!==null}const d=l.joints["index-finger-tip"],p=l.joints["thumb-tip"],h=d.position.distanceTo(p.position),u=.02,_=.005;l.inputState.pinching&&h>u+_?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&h<=u-_&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,i),s!==null&&(c.matrix.fromArray(s.transform.matrix),c.matrix.decompose(c.position,c.quaternion,c.scale),c.matrixWorldNeedsUpdate=!0,s.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(s.linearVelocity)):c.hasLinearVelocity=!1,s.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(s.angularVelocity)):c.hasAngularVelocity=!1,c.eventsEnabled&&c.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(r=t.getPose(e.targetRaySpace,i),r===null&&s!==null&&(r=s),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Nd)))}return o!==null&&(o.visible=r!==null),c!==null&&(c.visible=s!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const i=new Hn;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}}const Zl={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Di={h:0,s:0,l:0},dr={h:0,s:0,l:0};function ms(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}class Ue{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){const r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Vt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Ze.colorSpaceToWorking(this,t),this}setRGB(e,t,i,r=Ze.workingColorSpace){return this.r=e,this.g=t,this.b=i,Ze.colorSpaceToWorking(this,r),this}setHSL(e,t,i,r=Ze.workingColorSpace){if(e=Wa(e,1),t=Xe(t,0,1),i=Xe(i,0,1),t===0)this.r=this.g=this.b=i;else{const s=i<=.5?i*(1+t):i+t-i*t,a=2*i-s;this.r=ms(a,s,e+1/3),this.g=ms(a,s,e),this.b=ms(a,s,e-1/3)}return Ze.colorSpaceToWorking(this,r),this}setStyle(e,t=Vt){function i(s){s!==void 0&&parseFloat(s)<1&&Oe("Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s;const a=r[1],o=r[2];switch(a){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(s[4]),this.setRGB(Math.min(100,parseFloat(s[1]))/100,Math.min(100,parseFloat(s[2]))/100,Math.min(100,parseFloat(s[3]))/100,t);break;case"hsl":case"hsla":if(s=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:Oe("Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){const s=r[1],a=s.length;if(a===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(s,16),t);Oe("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Vt){const i=Zl[e.toLowerCase()];return i!==void 0?this.setHex(i,t):Oe("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Ri(e.r),this.g=Ri(e.g),this.b=Ri(e.b),this}copyLinearToSRGB(e){return this.r=Mn(e.r),this.g=Mn(e.g),this.b=Mn(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Vt){return Ze.workingToColorSpace(It.copy(this),e),Math.round(Xe(It.r*255,0,255))*65536+Math.round(Xe(It.g*255,0,255))*256+Math.round(Xe(It.b*255,0,255))}getHexString(e=Vt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Ze.workingColorSpace){Ze.workingToColorSpace(It.copy(this),t);const i=It.r,r=It.g,s=It.b,a=Math.max(i,r,s),o=Math.min(i,r,s);let c,l;const d=(o+a)/2;if(o===a)c=0,l=0;else{const p=a-o;switch(l=d<=.5?p/(a+o):p/(2-a-o),a){case i:c=(r-s)/p+(r<s?6:0);break;case r:c=(s-i)/p+2;break;case s:c=(i-r)/p+4;break}c/=6}return e.h=c,e.s=l,e.l=d,e}getRGB(e,t=Ze.workingColorSpace){return Ze.workingToColorSpace(It.copy(this),t),e.r=It.r,e.g=It.g,e.b=It.b,e}getStyle(e=Vt){Ze.workingToColorSpace(It.copy(this),e);const t=It.r,i=It.g,r=It.b;return e!==Vt?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(r*255)})`}offsetHSL(e,t,i){return this.getHSL(Di),this.setHSL(Di.h+e,Di.s+t,Di.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(Di),e.getHSL(dr);const i=Yn(Di.h,dr.h,t),r=Yn(Di.s,dr.s,t),s=Yn(Di.l,dr.l,t);return this.setHSL(i,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,i=this.g,r=this.b,s=e.elements;return this.r=s[0]*t+s[3]*i+s[6]*r,this.g=s[1]*t+s[4]*i+s[7]*r,this.b=s[2]*t+s[5]*i+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const It=new Ue;Ue.NAMES=Zl;class $l extends Et{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Pi,this.environmentIntensity=1,this.environmentRotation=new Pi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}}const ii=new V,_i=new V,gs=new V,vi=new V,ln=new V,cn=new V,No=new V,_s=new V,vs=new V,Ss=new V,xs=new _t,Ms=new _t,bs=new _t;class si{constructor(e=new V,t=new V,i=new V){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,r){r.subVectors(i,t),ii.subVectors(e,t),r.cross(ii);const s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,t,i,r,s){ii.subVectors(r,t),_i.subVectors(i,t),gs.subVectors(e,t);const a=ii.dot(ii),o=ii.dot(_i),c=ii.dot(gs),l=_i.dot(_i),d=_i.dot(gs),p=a*l-o*o;if(p===0)return s.set(0,0,0),null;const h=1/p,u=(l*c-o*d)*h,_=(a*d-o*c)*h;return s.set(1-u-_,_,u)}static containsPoint(e,t,i,r){return this.getBarycoord(e,t,i,r,vi)===null?!1:vi.x>=0&&vi.y>=0&&vi.x+vi.y<=1}static getInterpolation(e,t,i,r,s,a,o,c){return this.getBarycoord(e,t,i,r,vi)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(s,vi.x),c.addScaledVector(a,vi.y),c.addScaledVector(o,vi.z),c)}static getInterpolatedAttribute(e,t,i,r,s,a){return xs.setScalar(0),Ms.setScalar(0),bs.setScalar(0),xs.fromBufferAttribute(e,t),Ms.fromBufferAttribute(e,i),bs.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(xs,s.x),a.addScaledVector(Ms,s.y),a.addScaledVector(bs,s.z),a}static isFrontFacing(e,t,i,r){return ii.subVectors(i,t),_i.subVectors(e,t),ii.cross(_i).dot(r)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,r){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,i,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return ii.subVectors(this.c,this.b),_i.subVectors(this.a,this.b),ii.cross(_i).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return si.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return si.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,r,s){return si.getInterpolation(e,this.a,this.b,this.c,t,i,r,s)}containsPoint(e){return si.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return si.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const i=this.a,r=this.b,s=this.c;let a,o;ln.subVectors(r,i),cn.subVectors(s,i),_s.subVectors(e,i);const c=ln.dot(_s),l=cn.dot(_s);if(c<=0&&l<=0)return t.copy(i);vs.subVectors(e,r);const d=ln.dot(vs),p=cn.dot(vs);if(d>=0&&p<=d)return t.copy(r);const h=c*p-d*l;if(h<=0&&c>=0&&d<=0&&c-d>0)return a=c/(c-d),t.copy(i).addScaledVector(ln,a);Ss.subVectors(e,s);const u=ln.dot(Ss),_=cn.dot(Ss);if(_>=0&&u<=_)return t.copy(s);const S=u*l-c*_;if(S<=0&&l>=0&&_<=0)return o=l/(l-_),t.copy(i).addScaledVector(cn,o);const m=d*_-u*p;if(m<=0&&p-d>=0&&u-_>=0)return No.subVectors(s,r),o=(p-d)/(p-d+(u-_)),t.copy(r).addScaledVector(No,o);const f=1/(m+S+h);return a=S*f,o=h*f,t.copy(i).addScaledVector(ln,a).addScaledVector(cn,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}class tn{constructor(e=new V(1/0,1/0,1/0),t=new V(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(ni.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(ni.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const i=ni.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const i=e.geometry;if(i!==void 0){const s=i.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,o=s.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,ni):ni.fromBufferAttribute(s,a),ni.applyMatrix4(e.matrixWorld),this.expandByPoint(ni);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),hr.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),hr.copy(i.boundingBox)),hr.applyMatrix4(e.matrixWorld),this.union(hr)}const r=e.children;for(let s=0,a=r.length;s<a;s++)this.expandByObject(r[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,ni),ni.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Dn),ur.subVectors(this.max,Dn),dn.subVectors(e.a,Dn),hn.subVectors(e.b,Dn),un.subVectors(e.c,Dn),Fi.subVectors(hn,dn),Ni.subVectors(un,hn),qi.subVectors(dn,un);let t=[0,-Fi.z,Fi.y,0,-Ni.z,Ni.y,0,-qi.z,qi.y,Fi.z,0,-Fi.x,Ni.z,0,-Ni.x,qi.z,0,-qi.x,-Fi.y,Fi.x,0,-Ni.y,Ni.x,0,-qi.y,qi.x,0];return!ys(t,dn,hn,un,ur)||(t=[1,0,0,0,1,0,0,0,1],!ys(t,dn,hn,un,ur))?!1:(fr.crossVectors(Fi,Ni),t=[fr.x,fr.y,fr.z],ys(t,dn,hn,un,ur))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,ni).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(ni).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Si[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Si[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Si[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Si[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Si[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Si[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Si[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Si[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Si),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const Si=[new V,new V,new V,new V,new V,new V,new V,new V],ni=new V,hr=new tn,dn=new V,hn=new V,un=new V,Fi=new V,Ni=new V,qi=new V,Dn=new V,ur=new V,fr=new V,Yi=new V;function ys(n,e,t,i,r){for(let s=0,a=n.length-3;s<=a;s+=3){Yi.fromArray(n,s);const o=r.x*Math.abs(Yi.x)+r.y*Math.abs(Yi.y)+r.z*Math.abs(Yi.z),c=e.dot(Yi),l=t.dot(Yi),d=i.dot(Yi);if(Math.max(-Math.max(c,l,d),Math.min(c,l,d))>o)return!1}return!0}const Ei=Id();function Id(){const n=new ArrayBuffer(4),e=new Float32Array(n),t=new Uint32Array(n),i=new Uint32Array(512),r=new Uint32Array(512);for(let c=0;c<256;++c){const l=c-127;l<-27?(i[c]=0,i[c|256]=32768,r[c]=24,r[c|256]=24):l<-14?(i[c]=1024>>-l-14,i[c|256]=1024>>-l-14|32768,r[c]=-l-1,r[c|256]=-l-1):l<=15?(i[c]=l+15<<10,i[c|256]=l+15<<10|32768,r[c]=13,r[c|256]=13):l<128?(i[c]=31744,i[c|256]=64512,r[c]=24,r[c|256]=24):(i[c]=31744,i[c|256]=64512,r[c]=13,r[c|256]=13)}const s=new Uint32Array(2048),a=new Uint32Array(64),o=new Uint32Array(64);for(let c=1;c<1024;++c){let l=c<<13,d=0;for(;(l&8388608)===0;)l<<=1,d-=8388608;l&=-8388609,d+=947912704,s[c]=l|d}for(let c=1024;c<2048;++c)s[c]=939524096+(c-1024<<13);for(let c=1;c<31;++c)a[c]=c<<23;a[31]=1199570944,a[32]=2147483648;for(let c=33;c<63;++c)a[c]=2147483648+(c-32<<23);a[63]=3347054592;for(let c=1;c<64;++c)c!==32&&(o[c]=1024);return{floatView:e,uint32View:t,baseTable:i,shiftTable:r,mantissaTable:s,exponentTable:a,offsetTable:o}}function Ud(n){Math.abs(n)>65504&&Oe("DataUtils.toHalfFloat(): Value out of range."),n=Xe(n,-65504,65504),Ei.floatView[0]=n;const e=Ei.uint32View[0],t=e>>23&511;return Ei.baseTable[t]+((e&8388607)>>Ei.shiftTable[t])}function Od(n){const e=n>>10;return Ei.uint32View[0]=Ei.mantissaTable[Ei.offsetTable[e]+(n&1023)]+Ei.exponentTable[e],Ei.floatView[0]}class pr{static toHalfFloat(e){return Ud(e)}static fromHalfFloat(e){return Od(e)}}const xt=new V,mr=new Be;let Bd=0;class Bi extends zi{constructor(e,t,i=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Bd++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=id,this.updateRanges=[],this.gpuType=Zt,this.version=0,this._normalizationScale=e!==void 0?Xa(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=t.array[i+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)mr.fromBufferAttribute(this,t),mr.applyMatrix3(e),this.setXY(t,mr.x,mr.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)xt.fromBufferAttribute(this,t),xt.applyMatrix3(e),this.setXYZ(t,xt.x,xt.y,xt.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)xt.fromBufferAttribute(this,t),xt.applyMatrix4(e),this.setXYZ(t,xt.x,xt.y,xt.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)xt.fromBufferAttribute(this,t),xt.applyNormalMatrix(e),this.setXYZ(t,xt.x,xt.y,xt.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)xt.fromBufferAttribute(this,t),xt.transformDirection(e),this.setXYZ(t,xt.x,xt.y,xt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this}setXYZW(e,t,i,r,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),r=this._normalize(r),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){const t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Xl(e,this.array)}_normalize(e){const t=this._normalizationScale;return t!==void 0?Math.round(e*t):ql(e,this.array)}}class Jl extends Bi{constructor(e,t,i){super(new Uint16Array(e),t,i)}}class jl extends Bi{constructor(e,t,i){super(new Uint32Array(e),t,i)}}class vt extends Bi{constructor(e,t,i){super(new Float32Array(e),t,i)}}const Gd=new tn,Fn=new V,Es=new V;class wn{constructor(e=new V,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const i=this.center;t!==void 0?i.copy(t):Gd.setFromPoints(e).getCenter(i);let r=0;for(let s=0,a=e.length;s<a;s++)r=Math.max(r,i.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Fn.subVectors(e,this.center);const t=Fn.lengthSq();if(t>this.radius*this.radius){const i=Math.sqrt(t),r=(i-this.radius)*.5;this.center.addScaledVector(Fn,r/i),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Es.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Fn.copy(e.center).add(Es)),this.expandByPoint(Fn.copy(e.center).sub(Es))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}let kd=0;const $t=new st,Ts=new Et,fn=new V,Kt=new tn,Nn=new tn,Rt=new V;class jt extends zi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:kd++}),this.uuid=Tn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(nd(e)?jl:Jl)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const s=new ze().getNormalMatrix(e);i.applyNormalMatrix(s),i.needsUpdate=!0}const r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return $t.makeRotationFromQuaternion(e),this.applyMatrix4($t),this}rotateX(e){return $t.makeRotationX(e),this.applyMatrix4($t),this}rotateY(e){return $t.makeRotationY(e),this.applyMatrix4($t),this}rotateZ(e){return $t.makeRotationZ(e),this.applyMatrix4($t),this}translate(e,t,i){return $t.makeTranslation(e,t,i),this.applyMatrix4($t),this}scale(e,t,i){return $t.makeScale(e,t,i),this.applyMatrix4($t),this}lookAt(e){return Ts.lookAt(e),Ts.updateMatrix(),this.applyMatrix4(Ts.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(fn).negate(),this.translate(fn.x,fn.y,fn.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const i=[];for(let r=0,s=e.length;r<s;r++){const a=e[r];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new vt(i,3))}else{const i=Math.min(e.length,t.count);for(let r=0;r<i;r++){const s=e[r];t.setXYZ(r,s.x,s.y,s.z||0)}e.length>t.count&&Oe("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new tn);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){tt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new V(-1/0,-1/0,-1/0),new V(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,r=t.length;i<r;i++){const s=t[i];Kt.setFromBufferAttribute(s),this.morphTargetsRelative?(Rt.addVectors(this.boundingBox.min,Kt.min),this.boundingBox.expandByPoint(Rt),Rt.addVectors(this.boundingBox.max,Kt.max),this.boundingBox.expandByPoint(Rt)):(this.boundingBox.expandByPoint(Kt.min),this.boundingBox.expandByPoint(Kt.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&tt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new wn);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){tt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new V,1/0);return}if(e){const i=this.boundingSphere.center;if(Kt.setFromBufferAttribute(e),t)for(let s=0,a=t.length;s<a;s++){const o=t[s];Nn.setFromBufferAttribute(o),this.morphTargetsRelative?(Rt.addVectors(Kt.min,Nn.min),Kt.expandByPoint(Rt),Rt.addVectors(Kt.max,Nn.max),Kt.expandByPoint(Rt)):(Kt.expandByPoint(Nn.min),Kt.expandByPoint(Nn.max))}Kt.getCenter(i);let r=0;for(let s=0,a=e.count;s<a;s++)Rt.fromBufferAttribute(e,s),r=Math.max(r,i.distanceToSquared(Rt));if(t)for(let s=0,a=t.length;s<a;s++){const o=t[s],c=this.morphTargetsRelative;for(let l=0,d=o.count;l<d;l++)Rt.fromBufferAttribute(o,l),c&&(fn.fromBufferAttribute(e,l),Rt.add(fn)),r=Math.max(r,i.distanceToSquared(Rt))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&tt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){tt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=t.position,r=t.normal,s=t.uv;let a=this.getAttribute("tangent");(a===void 0||a.count!==i.count)&&(a=new Bi(new Float32Array(4*i.count),4),this.setAttribute("tangent",a));const o=[],c=[],l=new Uint8Array(i.count);for(let D=0;D<i.count;D++)o[D]=new V,c[D]=new V;const d=new V,p=new V,h=new V,u=new Be,_=new Be,S=new Be,m=new V,f=new V;function y(D,P,E){l[D]=l[P]=l[E]=1,d.fromBufferAttribute(i,D),p.fromBufferAttribute(i,P),h.fromBufferAttribute(i,E),u.fromBufferAttribute(s,D),_.fromBufferAttribute(s,P),S.fromBufferAttribute(s,E),p.sub(d),h.sub(d),_.sub(u),S.sub(u);const L=1/(_.x*S.y-S.x*_.y);isFinite(L)&&(m.copy(p).multiplyScalar(S.y).addScaledVector(h,-_.y).multiplyScalar(L),f.copy(h).multiplyScalar(_.x).addScaledVector(p,-S.x).multiplyScalar(L),o[D].add(m),o[P].add(m),o[E].add(m),c[D].add(f),c[P].add(f),c[E].add(f))}let C=this.groups;C.length===0&&(C=[{start:0,count:e.count}]);for(let D=0,P=C.length;D<P;++D){const E=C[D],L=E.start,N=E.count;for(let T=L,I=L+N;T<I;T+=3)y(e.getX(T+0),e.getX(T+1),e.getX(T+2))}const b=new V,R=new V,w=new V,g=new V;function x(D){w.fromBufferAttribute(r,D),g.copy(w);const P=o[D];b.copy(P),b.sub(w.multiplyScalar(w.dot(P))).normalize(),R.crossVectors(g,P);const L=R.dot(c[D])<0?-1:1;a.setXYZW(D,b.x,b.y,b.z,L)}for(let D=0,P=i.count;D<P;++D)l[D]&&x(D);this._transformed=!0}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==t.count)i=new Bi(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let h=0,u=i.count;h<u;h++)i.setXYZ(h,0,0,0);const r=new V,s=new V,a=new V,o=new V,c=new V,l=new V,d=new V,p=new V;if(e)for(let h=0,u=e.count;h<u;h+=3){const _=e.getX(h+0),S=e.getX(h+1),m=e.getX(h+2);r.fromBufferAttribute(t,_),s.fromBufferAttribute(t,S),a.fromBufferAttribute(t,m),d.subVectors(a,s),p.subVectors(r,s),d.cross(p),o.fromBufferAttribute(i,_),c.fromBufferAttribute(i,S),l.fromBufferAttribute(i,m),o.add(d),c.add(d),l.add(d),i.setXYZ(_,o.x,o.y,o.z),i.setXYZ(S,c.x,c.y,c.z),i.setXYZ(m,l.x,l.y,l.z)}else for(let h=0,u=t.count;h<u;h+=3)r.fromBufferAttribute(t,h+0),s.fromBufferAttribute(t,h+1),a.fromBufferAttribute(t,h+2),d.subVectors(a,s),p.subVectors(r,s),d.cross(p),i.setXYZ(h+0,d.x,d.y,d.z),i.setXYZ(h+1,d.x,d.y,d.z),i.setXYZ(h+2,d.x,d.y,d.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)Rt.fromBufferAttribute(e,t),Rt.normalize(),e.setXYZ(t,Rt.x,Rt.y,Rt.z)}toNonIndexed(){function e(o,c){const l=o.array,d=o.itemSize,p=o.normalized,h=new l.constructor(c.length*d);let u=0,_=0;for(let S=0,m=c.length;S<m;S++){o.isInterleavedBufferAttribute?u=c[S]*o.data.stride+o.offset:u=c[S]*d;for(let f=0;f<d;f++)h[_++]=l[u++]}return new Bi(h,d,p)}if(this.index===null)return Oe("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new jt,i=this.index.array,r=this.attributes;for(const o in r){const c=r[o],l=e(c,i);t.setAttribute(o,l)}const s=this.morphAttributes;for(const o in s){const c=[],l=s[o];for(let d=0,p=l.length;d<p;d++){const h=l[d],u=e(h,i);c.push(u)}t.morphAttributes[o]=c}t.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let o=0,c=a.length;o<c;o++){const l=a[o];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){const c=this.parameters;for(const l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const i=this.attributes;for(const c in i){const l=i[c];e.data.attributes[c]=l.toJSON(e.data)}const r={};let s=!1;for(const c in this.morphAttributes){const l=this.morphAttributes[c],d=[];for(let p=0,h=l.length;p<h;p++){const u=l[p];d.push(u.toJSON(e.data))}d.length>0&&(r[c]=d,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));const o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const i=e.index;i!==null&&this.setIndex(i.clone());const r=e.attributes;for(const l in r){const d=r[l];this.setAttribute(l,d.clone(t))}const s=e.morphAttributes;for(const l in s){const d=[],p=s[l];for(let h=0,u=p.length;h<u;h++)d.push(p[h].clone(t));this.morphAttributes[l]=d}this.morphTargetsRelative=e.morphTargetsRelative;const a=e.groups;for(let l=0,d=a.length;l<d;l++){const p=a[l];this.addGroup(p.start,p.count,p.materialIndex)}const o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());const c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}const ws=new V,zd=new V,Hd=new ze;class bi{constructor(e=new V(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,r){return this.normal.set(e,t,i),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){const r=ws.subVectors(i,t).cross(zd.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,i=!0){const r=e.delta(ws),s=this.normal.dot(r);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const a=-(e.start.dot(this.normal)+this.constant)/s;return i===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(r,a)}intersectsLine(e){const t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const i=t||Hd.getNormalMatrix(e),r=this.coplanarPoint(ws).applyMatrix4(e),s=this.normal.applyMatrix3(i).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}}let Vd=0;class Hi extends zi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Vd++}),this.uuid=Tn(),this.name="",this.type="Material",this.blending=Xn,this.side=$i,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Ll,this.blendDst=Dl,this.blendEquation=fi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ue(0,0,0),this.blendAlpha=0,this.depthFunc=Zn,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=$c,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ls,this.stencilZFail=ls,this.stencilZPass=ls,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const i=e[t];if(i===void 0){Oe(`Material: parameter '${t}' has value of undefined.`);continue}const r=this[t];if(r===void 0){Oe(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(i):r&&r.isVector2&&i&&i.isVector2||r&&r.isEuler&&i&&i.isEuler||r&&r.isVector3&&i&&i.isVector3?r.copy(i):this[t]=i}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(s=>s.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function r(s){const a=[];for(const o in s){const c=s[o];delete c.metadata,a.push(c)}return a}if(t){const s=r(e.textures),a=r(e.images);s.length>0&&(i.textures=s),a.length>0&&(i.images=a)}return i}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Ue().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(i=>new bi().fromJSON(i))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let i=e.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new Be().fromArray(i)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Be().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let i=null;if(t!==null){const r=t.length;i=new Array(r);for(let s=0;s!==r;++s)i[s]=t[s].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}const xi=new V,As=new V,gr=new V,_r=new V;class Ya{constructor(e=new V,t=new V(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,xi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=xi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(xi.copy(this.origin).addScaledVector(this.direction,t),xi.distanceToSquared(e))}distanceSqToSegment(e,t,i,r){As.copy(e).add(t).multiplyScalar(.5),gr.copy(t).sub(e).normalize(),_r.copy(this.origin).sub(As);const s=e.distanceTo(t)*.5,a=-this.direction.dot(gr),o=_r.dot(this.direction),c=-_r.dot(gr),l=_r.lengthSq(),d=Math.abs(1-a*a);let p,h,u,_;if(d>0)if(p=a*c-o,h=a*o-c,_=s*d,p>=0)if(h>=-_)if(h<=_){const S=1/d;p*=S,h*=S,u=p*(p+a*h+2*o)+h*(a*p+h+2*c)+l}else h=s,p=Math.max(0,-(a*h+o)),u=-p*p+h*(h+2*c)+l;else h=-s,p=Math.max(0,-(a*h+o)),u=-p*p+h*(h+2*c)+l;else h<=-_?(p=Math.max(0,-(-a*s+o)),h=p>0?-s:Math.min(Math.max(-s,-c),s),u=-p*p+h*(h+2*c)+l):h<=_?(p=0,h=Math.min(Math.max(-s,-c),s),u=h*(h+2*c)+l):(p=Math.max(0,-(a*s+o)),h=p>0?s:Math.min(Math.max(-s,-c),s),u=-p*p+h*(h+2*c)+l);else h=a>0?-s:s,p=Math.max(0,-(a*h+o)),u=-p*p+h*(h+2*c)+l;return i&&i.copy(this.origin).addScaledVector(this.direction,p),r&&r.copy(As).addScaledVector(gr,h),u}intersectSphere(e,t){if(e.radius<0)return null;xi.subVectors(e.center,this.origin);const i=xi.dot(this.direction),r=xi.dot(xi)-i*i,s=e.radius*e.radius;if(r>s)return null;const a=Math.sqrt(s-r),o=i-a,c=i+a;return c<0?null:o<0?this.at(c,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){const i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,r,s,a,o,c;const l=1/this.direction.x,d=1/this.direction.y,p=1/this.direction.z,h=this.origin;return l>=0?(i=(e.min.x-h.x)*l,r=(e.max.x-h.x)*l):(i=(e.max.x-h.x)*l,r=(e.min.x-h.x)*l),d>=0?(s=(e.min.y-h.y)*d,a=(e.max.y-h.y)*d):(s=(e.max.y-h.y)*d,a=(e.min.y-h.y)*d),i>a||s>r||((s>i||isNaN(i))&&(i=s),(a<r||isNaN(r))&&(r=a),p>=0?(o=(e.min.z-h.z)*p,c=(e.max.z-h.z)*p):(o=(e.max.z-h.z)*p,c=(e.min.z-h.z)*p),i>c||o>r)||((o>i||i!==i)&&(i=o),(c<r||r!==r)&&(r=c),r<0)?null:this.at(i>=0?i:r,t)}intersectsBox(e){return this.intersectBox(e,xi)!==null}intersectTriangle(e,t,i,r,s){const a=this.origin,o=this.direction,c=o.x,l=o.y,d=o.z,p=e.x-a.x,h=e.y-a.y,u=e.z-a.z,_=t.x-a.x,S=t.y-a.y,m=t.z-a.z,f=i.x-a.x,y=i.y-a.y,C=i.z-a.z,b=Math.abs(c),R=Math.abs(l),w=Math.abs(d);let g,x,D,P,E,L,N,T,I,O,G,ee;if(b>=R&&b>=w?(D=c,L=p,I=_,ee=f,c>=0?(g=l,x=d,P=h,E=u,N=S,T=m,O=y,G=C):(g=d,x=l,P=u,E=h,N=m,T=S,O=C,G=y)):R>=w?(D=l,L=h,I=S,ee=y,l>=0?(g=d,x=c,P=u,E=p,N=m,T=_,O=C,G=f):(g=c,x=d,P=p,E=u,N=_,T=m,O=f,G=C)):(D=d,L=u,I=m,ee=C,d>=0?(g=c,x=l,P=p,E=h,N=_,T=S,O=f,G=y):(g=l,x=c,P=h,E=p,N=S,T=_,O=y,G=f)),D===0)return null;const z=g/D,q=x/D,j=1/D,se=P-z*L,Se=E-q*L,Y=N-z*I,ae=T-q*I,pe=O-z*ee,xe=G-q*ee,de=pe*ae-xe*Y,ie=se*xe-Se*pe,De=Y*Se-ae*se;if(r){if(de<0||ie<0||De<0)return null}else if((de<0||ie<0||De<0)&&(de>0||ie>0||De>0))return null;const Me=de+ie+De;if(Me===0)return null;const Ne=j*(de*L+ie*I+De*ee);return(Me>0?Ne<0:Ne>0)?null:this.at(Ne/Me,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Wd extends Hi{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ue(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Pi,this.combine=Ca,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const Io=new st,Ki=new Ya,vr=new wn,Uo=new V,Sr=new V,xr=new V,Mr=new V,Rs=new V,br=new V,Oo=new V,yr=new V;class Pt extends Et{constructor(e=new jt,t=new Wd){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const r=t[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=r.length;s<a;s++){const o=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}getVertexPosition(e,t){const i=this.geometry,r=i.attributes.position,s=i.morphAttributes.position,a=i.morphTargetsRelative;t.fromBufferAttribute(r,e);const o=this.morphTargetInfluences;if(s&&o){br.set(0,0,0);for(let c=0,l=s.length;c<l;c++){const d=o[c],p=s[c];d!==0&&(Rs.fromBufferAttribute(p,e),a?br.addScaledVector(Rs,d):br.addScaledVector(Rs.sub(t),d))}t.add(br)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){const i=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),vr.copy(i.boundingSphere),vr.applyMatrix4(s),Ki.copy(e.ray).recast(e.near),!(vr.containsPoint(Ki.origin)===!1&&(Ki.intersectSphere(vr,Uo)===null||Ki.origin.distanceToSquared(Uo)>(e.far-e.near)**2))&&(Io.copy(s).invert(),Ki.copy(e.ray).applyMatrix4(Io),!(i.boundingBox!==null&&Ki.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,Ki)))}_computeIntersections(e,t,i){let r;const s=this.geometry,a=this.material,o=s.index,c=s.attributes.position,l=s.attributes.uv,d=s.attributes.uv1,p=s.attributes.normal,h=s.groups,u=s.drawRange;if(o!==null)if(Array.isArray(a))for(let _=0,S=h.length;_<S;_++){const m=h[_],f=a[m.materialIndex],y=Math.max(m.start,u.start),C=Math.min(o.count,Math.min(m.start+m.count,u.start+u.count));for(let b=y,R=C;b<R;b+=3){const w=o.getX(b),g=o.getX(b+1),x=o.getX(b+2);r=Er(this,f,e,i,l,d,p,w,g,x),r&&(r.faceIndex=Math.floor(b/3),r.face.materialIndex=m.materialIndex,t.push(r))}}else{const _=Math.max(0,u.start),S=Math.min(o.count,u.start+u.count);for(let m=_,f=S;m<f;m+=3){const y=o.getX(m),C=o.getX(m+1),b=o.getX(m+2);r=Er(this,a,e,i,l,d,p,y,C,b),r&&(r.faceIndex=Math.floor(m/3),t.push(r))}}else if(c!==void 0)if(Array.isArray(a))for(let _=0,S=h.length;_<S;_++){const m=h[_],f=a[m.materialIndex],y=Math.max(m.start,u.start),C=Math.min(c.count,Math.min(m.start+m.count,u.start+u.count));for(let b=y,R=C;b<R;b+=3){const w=b,g=b+1,x=b+2;r=Er(this,f,e,i,l,d,p,w,g,x),r&&(r.faceIndex=Math.floor(b/3),r.face.materialIndex=m.materialIndex,t.push(r))}}else{const _=Math.max(0,u.start),S=Math.min(c.count,u.start+u.count);for(let m=_,f=S;m<f;m+=3){const y=m,C=m+1,b=m+2;r=Er(this,a,e,i,l,d,p,y,C,b),r&&(r.faceIndex=Math.floor(m/3),t.push(r))}}}}function Xd(n,e,t,i,r,s,a,o){let c;if(e.side===zt?c=i.intersectTriangle(a,s,r,!0,o):c=i.intersectTriangle(r,s,a,e.side===$i,o),c===null)return null;yr.copy(o),yr.applyMatrix4(n.matrixWorld);const l=t.ray.origin.distanceTo(yr);return l<t.near||l>t.far?null:{distance:l,point:yr.clone(),object:n}}function Er(n,e,t,i,r,s,a,o,c,l){n.getVertexPosition(o,Sr),n.getVertexPosition(c,xr),n.getVertexPosition(l,Mr);const d=Xd(n,e,t,i,Sr,xr,Mr,Oo);if(d){const p=new V;si.getBarycoord(Oo,Sr,xr,Mr,p),r&&(d.uv=si.getInterpolatedAttribute(r,o,c,l,p,new Be)),s&&(d.uv1=si.getInterpolatedAttribute(s,o,c,l,p,new Be)),a&&(d.normal=si.getInterpolatedAttribute(a,o,c,l,p,new V),d.normal.dot(i.direction)>0&&d.normal.multiplyScalar(-1));const h={a:o,b:c,c:l,normal:new V,materialIndex:0};si.getNormal(Sr,xr,Mr,h.normal),d.face=h,d.barycoord=p}return d}class yn extends Ut{constructor(e=null,t=1,i=1,r,s,a,o,c,l=bt,d=bt,p,h){super(null,a,o,c,l,d,r,s,p,h),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Kn extends Bi{constructor(e,t,i,r=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}const pn=new st,Bo=new st,Tr=[],Go=new tn,qd=new st,In=new Pt,Un=new wn;class Ka extends Pt{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Kn(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<i;r++)this.setMatrixAt(r,qd)}computeBoundingBox(){const e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new tn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,pn),Go.copy(e.boundingBox).applyMatrix4(pn),this.boundingBox.union(Go)}computeBoundingSphere(){const e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new wn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,pn),Un.copy(e.boundingSphere).applyMatrix4(pn),this.boundingSphere.union(Un)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){const i=t.morphTargetInfluences,r=this.morphTexture.source.data.data,s=i.length+1,a=e*s+1;for(let o=0;o<i.length;o++)i[o]=r[a+o]}raycast(e,t){const i=this.matrixWorld,r=this.count;if(In.geometry=this.geometry,In.material=this.material,In.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Un.copy(this.boundingSphere),Un.applyMatrix4(i),e.ray.intersectsSphere(Un)!==!1))for(let s=0;s<r;s++){this.getMatrixAt(s,pn),Bo.multiplyMatrices(i,pn),In.matrixWorld=Bo,In.raycast(e,Tr);for(let a=0,o=Tr.length;a<o;a++){const c=Tr[a];c.instanceId=s,c.object=this,t.push(c)}Tr.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new Kn(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){const i=t.morphTargetInfluences,r=i.length+1;this.morphTexture===null&&(this.morphTexture=new yn(new Float32Array(r*this.count),r,this.count,ka,Zt));const s=this.morphTexture.source.data.data;let a=0;for(let l=0;l<i.length;l++)a+=i[l];const o=this.geometry.morphTargetsRelative?1:1-a,c=r*e;return s[c]=o,s.set(i,c+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const Zi=new wn,Yd=new Be(.5,.5),wr=new V;class ir{constructor(e=new bi,t=new bi,i=new bi,r=new bi,s=new bi,a=new bi){this.planes=[e,t,i,r,s,a]}set(e,t,i,r,s,a){const o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(i),o[3].copy(r),o[4].copy(s),o[5].copy(a),this}copy(e){const t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=li,i=!1){const r=this.planes,s=e.elements,a=s[0],o=s[1],c=s[2],l=s[3],d=s[4],p=s[5],h=s[6],u=s[7],_=s[8],S=s[9],m=s[10],f=s[11],y=s[12],C=s[13],b=s[14],R=s[15];if(r[0].setComponents(l-a,u-d,f-_,R-y).normalize(),r[1].setComponents(l+a,u+d,f+_,R+y).normalize(),r[2].setComponents(l+o,u+p,f+S,R+C).normalize(),r[3].setComponents(l-o,u-p,f-S,R-C).normalize(),i)r[4].setComponents(c,h,m,b).normalize(),r[5].setComponents(l-c,u-h,f-m,R-b).normalize();else if(r[4].setComponents(l-c,u-h,f-m,R-b).normalize(),t===li)r[5].setComponents(l+c,u+h,f+m,R+b).normalize();else if(t===er)r[5].setComponents(c,h,m,b).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Zi.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Zi.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Zi)}intersectsSprite(e){Zi.center.set(0,0,0);const t=Yd.distanceTo(e.center);return Zi.radius=.7071067811865476+t,Zi.applyMatrix4(e.matrixWorld),this.intersectsSphere(Zi)}intersectsSphere(e){const t=this.planes,i=e.center,r=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(i)<r)return!1;return!0}intersectsBox(e){const t=this.planes;for(let i=0;i<6;i++){const r=t[i];if(wr.x=r.normal.x>0?e.max.x:e.min.x,wr.y=r.normal.y>0?e.max.y:e.min.y,wr.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(wr)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}const ko=new st;class Za{constructor(){this.coordinateSystem=li,this._frustums=[],this._count=0}setFromArrayCamera(e){const t=e.cameras,i=this._frustums;for(let r=0;r<t.length;r++){const s=t[r];ko.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse),i[r]===void 0&&(i[r]=new ir),i[r].setFromProjectionMatrix(ko,s.coordinateSystem,s.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){const t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsObject(e))return!0;return!1}intersectsSprite(e){const t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSprite(e))return!0;return!1}intersectsSphere(e){const t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSphere(e))return!0;return!1}intersectsBox(e){const t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsBox(e))return!0;return!1}containsPoint(e){const t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;const t=this._frustums,i=e._frustums;for(let r=0;r<e._count;r++)t[r]===void 0&&(t[r]=new ir),t[r].copy(i[r]);return this._count=e._count,this}clone(){return new Za().copy(this)}}class Ql extends Hi{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Ue(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}const Jr=new V,jr=new V,zo=new st,On=new Ya,Ar=new wn,Ps=new V,Ho=new V;class Kd extends Et{constructor(e=new jt,t=new Ql){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,i=[0];for(let r=1,s=t.count;r<s;r++)Jr.fromBufferAttribute(t,r-1),jr.fromBufferAttribute(t,r),i[r]=i[r-1],i[r]+=Jr.distanceTo(jr);e.setAttribute("lineDistance",new vt(i,1))}else Oe("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){const i=this.geometry,r=this.matrixWorld,s=e.params.Line.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Ar.copy(i.boundingSphere),Ar.applyMatrix4(r),Ar.radius+=s,e.ray.intersectsSphere(Ar)===!1)return;zo.copy(r).invert(),On.copy(e.ray).applyMatrix4(zo);const o=s/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,l=this.isLineSegments?2:1,d=i.index,h=i.attributes.position;if(d!==null){const u=Math.max(0,a.start),_=Math.min(d.count,a.start+a.count);for(let S=u,m=_-1;S<m;S+=l){const f=d.getX(S),y=d.getX(S+1),C=Rr(this,e,On,c,f,y,S);C&&t.push(C)}if(this.isLineLoop){const S=d.getX(_-1),m=d.getX(u),f=Rr(this,e,On,c,S,m,_-1);f&&t.push(f)}}else{const u=Math.max(0,a.start),_=Math.min(h.count,a.start+a.count);for(let S=u,m=_-1;S<m;S+=l){const f=Rr(this,e,On,c,S,S+1,S);f&&t.push(f)}if(this.isLineLoop){const S=Rr(this,e,On,c,_-1,u,_-1);S&&t.push(S)}}}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const r=t[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=r.length;s<a;s++){const o=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}}function Rr(n,e,t,i,r,s,a){const o=n.geometry.attributes.position;if(Jr.fromBufferAttribute(o,r),jr.fromBufferAttribute(o,s),t.distanceSqToSegment(Jr,jr,Ps,Ho)>i)return;Ps.applyMatrix4(n.matrixWorld);const l=e.ray.origin.distanceTo(Ps);if(!(l<e.near||l>e.far))return{distance:l,point:Ho.clone().applyMatrix4(n.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:n}}const Vo=new V,Wo=new V;class Zd extends Kd{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,i=[];for(let r=0,s=t.count;r<s;r+=2)Vo.fromBufferAttribute(t,r),Wo.fromBufferAttribute(t,r+1),i[r]=r===0?0:i[r-1],i[r+1]=i[r]+Vo.distanceTo(Wo);e.setAttribute("lineDistance",new vt(i,1))}else Oe("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class ec extends Ut{constructor(e=[],t=bn,i,r,s,a,o,c,l,d){super(e,t,i,r,s,a,o,c,l,d),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class $d extends Ut{constructor(e,t,i,r,s,a,o,c,l){super(e,t,i,r,s,a,o,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}}class en extends Ut{constructor(e,t,i=pi,r,s,a,o=bt,c=bt,l,d=Gi,p=1){if(d!==Gi&&d!==wi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const h={width:e,height:t,depth:p};super(h,r,s,a,o,c,d,i,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new qa(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}}class tc extends en{constructor(e,t=pi,i=bn,r,s,a=bt,o=bt,c,l=Gi){const d={width:e,height:e,depth:1},p=[d,d,d,d,d,d];super(e,e,t,i,r,s,a,o,c,l),this.image=p,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}}class ic extends Ut{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class An extends jt{constructor(e=1,t=1,i=1,r=1,s=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:r,heightSegments:s,depthSegments:a};const o=this;r=Math.floor(r),s=Math.floor(s),a=Math.floor(a);const c=[],l=[],d=[],p=[];let h=0,u=0;_("z","y","x",-1,-1,i,t,e,a,s,0),_("z","y","x",1,-1,i,t,-e,a,s,1),_("x","z","y",1,1,e,i,t,r,a,2),_("x","z","y",1,-1,e,i,-t,r,a,3),_("x","y","z",1,-1,e,t,i,r,s,4),_("x","y","z",-1,-1,e,t,-i,r,s,5),this.setIndex(c),this.setAttribute("position",new vt(l,3)),this.setAttribute("normal",new vt(d,3)),this.setAttribute("uv",new vt(p,2));function _(S,m,f,y,C,b,R,w,g,x,D){const P=b/g,E=R/x,L=b/2,N=R/2,T=w/2,I=g+1,O=x+1;let G=0,ee=0;const z=new V;for(let q=0;q<O;q++){const j=q*E-N;for(let se=0;se<I;se++){const Se=se*P-L;z[S]=Se*y,z[m]=j*C,z[f]=T,l.push(z.x,z.y,z.z),z[S]=0,z[m]=0,z[f]=w>0?1:-1,d.push(z.x,z.y,z.z),p.push(se/g),p.push(1-q/x),G+=1}}for(let q=0;q<x;q++)for(let j=0;j<g;j++){const se=h+j+I*q,Se=h+j+I*(q+1),Y=h+(j+1)+I*(q+1),ae=h+(j+1)+I*q;c.push(se,Se,ae),c.push(Se,Y,ae),ee+=6}o.addGroup(u,ee,D),u+=ee,h+=G}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new An(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}class $a extends jt{constructor(e=1,t=32,i=0,r=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:i,thetaLength:r},t=Math.max(3,t);const s=[],a=[],o=[],c=[],l=new V,d=new Be;a.push(0,0,0),o.push(0,0,1),c.push(.5,.5);for(let p=0,h=3;p<=t;p++,h+=3){const u=i+p/t*r;l.x=e*Math.cos(u),l.y=e*Math.sin(u),a.push(l.x,l.y,l.z),o.push(0,0,1),d.x=(a[h]/e+1)/2,d.y=(a[h+1]/e+1)/2,c.push(d.x,d.y)}for(let p=1;p<=t;p++)s.push(p,p+1,0);this.setIndex(s),this.setAttribute("position",new vt(a,3)),this.setAttribute("normal",new vt(o,3)),this.setAttribute("uv",new vt(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new $a(e.radius,e.segments,e.thetaStart,e.thetaLength)}}class ts extends jt{constructor(e=1,t=1,i=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:r};const s=e/2,a=t/2,o=Math.floor(i),c=Math.floor(r),l=o+1,d=c+1,p=e/o,h=t/c,u=[],_=[],S=[],m=[];for(let f=0;f<d;f++){const y=f*h-a;for(let C=0;C<l;C++){const b=C*p-s;_.push(b,-y,0),S.push(0,0,1),m.push(C/o),m.push(1-f/c)}}for(let f=0;f<c;f++)for(let y=0;y<o;y++){const C=y+l*f,b=y+l*(f+1),R=y+1+l*(f+1),w=y+1+l*f;u.push(C,b,w),u.push(b,R,w)}this.setIndex(u),this.setAttribute("position",new vt(_,3)),this.setAttribute("normal",new vt(S,3)),this.setAttribute("uv",new vt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ts(e.width,e.height,e.widthSegments,e.heightSegments)}}function En(n){const e={};for(const t in n){e[t]={};for(const i in n[t]){const r=n[t][i];if(Xo(r))r.isRenderTargetTexture?(Oe("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=r.clone();else if(Array.isArray(r))if(Xo(r[0])){const s=[];for(let a=0,o=r.length;a<o;a++)s[a]=r[a].clone();e[t][i]=s}else e[t][i]=r.slice();else e[t][i]=r}}return e}function Bt(n){const e={};for(let t=0;t<n.length;t++){const i=En(n[t]);for(const r in i)e[r]=i[r]}return e}function Xo(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function Jd(n){const e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function nc(n){const e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Ze.workingColorSpace}const Oi={clone:En,merge:Bt};var jd=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Qd=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Xt extends Hi{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=jd,this.fragmentShader=Qd,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=En(e.uniforms),this.uniformsGroups=Jd(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const r in this.uniforms){const a=this.uniforms[r].value;a&&a.isTexture?t.uniforms[r]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[r]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[r]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[r]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[r]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[r]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[r]={type:"m4",value:a.toArray()}:t.uniforms[r]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const i={};for(const r in this.extensions)this.extensions[r]===!0&&(i[r]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(const i in e.uniforms){const r=e.uniforms[i];switch(this.uniforms[i]={},r.type){case"t":this.uniforms[i].value=t[r.value]||null;break;case"c":this.uniforms[i].value=new Ue().setHex(r.value);break;case"v2":this.uniforms[i].value=new Be().fromArray(r.value);break;case"v3":this.uniforms[i].value=new V().fromArray(r.value);break;case"v4":this.uniforms[i].value=new _t().fromArray(r.value);break;case"m3":this.uniforms[i].value=new ze().fromArray(r.value);break;case"m4":this.uniforms[i].value=new st().fromArray(r.value);break;default:this.uniforms[i].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(const i in e.extensions)this.extensions[i]=e.extensions[i];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}}class rc extends Xt{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class Qr extends Hi{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ue(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ue(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=jn,this.normalScale=new Be(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Pi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class eh extends Qr{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Be(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Xe(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new Ue(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Ue(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Ue(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return xn('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){xn('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}}class th extends Hi{constructor(e){super(),this.isMeshNormalMaterial=!0,this.type="MeshNormalMaterial",this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=jn,this.normalScale=new Be(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.flatShading=!1,this.setValues(e)}copy(e){return super.copy(e),this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.flatShading=e.flatShading,this}}class ih extends Hi{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Ue(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ue(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=jn,this.normalScale=new Be(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Pi,this.combine=Ca,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class nh extends Hi{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Kc,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class rh extends Hi{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}const qo={enabled:!1,files:{},add:function(n,e){this.enabled!==!1&&(Yo(n)||(this.files[n]=e))},get:function(n){if(this.enabled!==!1&&!Yo(n))return this.files[n]},remove:function(n){delete this.files[n]},clear:function(){this.files={}}};function Yo(n){try{const e=n.slice(n.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}class sh{constructor(e,t,i){const r=this;let s=!1,a=0,o=0,c;const l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this._abortController=null,this.itemStart=function(d){o++,s===!1&&r.onStart!==void 0&&r.onStart(d,a,o),s=!0},this.itemEnd=function(d){a++,r.onProgress!==void 0&&r.onProgress(d,a,o),a===o&&(s=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(d){r.onError!==void 0&&r.onError(d)},this.resolveURL=function(d){return d=d.normalize("NFC"),c?c(d):d},this.setURLModifier=function(d){return c=d,this},this.addHandler=function(d,p){return l.push(d,p),this},this.removeHandler=function(d){const p=l.indexOf(d);return p!==-1&&l.splice(p,2),this},this.getHandler=function(d){for(let p=0,h=l.length;p<h;p+=2){const u=l[p],_=l[p+1];if(u.global&&(u.lastIndex=0),u.test(d))return _}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}}const ah=new sh;class Ja{constructor(e){this.manager=e!==void 0?e:ah,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){const i=this;return new Promise(function(r,s){i.load(e,r,t,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}}Ja.DEFAULT_MATERIAL_NAME="__DEFAULT";const Mi={};class oh extends Error{constructor(e,t){super(e),this.response=t}}class lh extends Ja{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,i,r){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const s=qo.get(`file:${e}`);if(s!==void 0){this.manager.itemStart(e),setTimeout(()=>{t&&t(s),this.manager.itemEnd(e)},0);return}if(Mi[e]!==void 0){Mi[e].push({onLoad:t,onProgress:i,onError:r});return}Mi[e]=[],Mi[e].push({onLoad:t,onProgress:i,onError:r});const a=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",priority:this.priority,cache:this.cache,signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),o=this.mimeType,c=this.responseType;fetch(a).then(l=>{if(l.status===200||l.status===0){if(l.status===0&&Oe("FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||l.body===void 0||l.body.getReader===void 0)return l;const d=Mi[e],p=l.body.getReader(),h=l.headers.get("X-File-Size")||l.headers.get("Content-Length"),u=h?parseInt(h):0,_=u!==0;let S=0;const m=new ReadableStream({start(f){y();function y(){p.read().then(({done:C,value:b})=>{if(C)f.close();else{S+=b.byteLength;const R=new ProgressEvent("progress",{lengthComputable:_,loaded:S,total:u});for(let w=0,g=d.length;w<g;w++){const x=d[w];x.onProgress&&x.onProgress(R)}f.enqueue(b),y()}},C=>{f.error(C)})}}});return new Response(m)}else throw new oh(`fetch for "${l.url}" responded with ${l.status}: ${l.statusText}`,l)}).then(l=>{switch(c){case"arraybuffer":return l.arrayBuffer();case"blob":return l.blob();case"document":return l.text().then(d=>new DOMParser().parseFromString(d,o));case"json":return l.json();default:if(o==="")return l.text();{const p=/charset="?([^;"\s]*)"?/i.exec(o),h=p&&p[1]?p[1].toLowerCase():void 0,u=new TextDecoder(h);return l.arrayBuffer().then(_=>u.decode(_))}}}).then(l=>{qo.add(`file:${e}`,l);const d=Mi[e];delete Mi[e];for(let p=0,h=d.length;p<h;p++){const u=d[p];u.onLoad&&u.onLoad(l)}}).catch(l=>{const d=Mi[e];if(d===void 0)throw this.manager.itemError(e),l;delete Mi[e];for(let p=0,h=d.length;p<h;p++){const u=d[p];u.onError&&u.onError(l)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}}class ch extends Ja{constructor(e){super(e)}load(e,t,i,r){const s=this,a=new yn,o=new lh(this.manager);return o.setPriority(this.priority),o.setCache(this.cache),o.setResponseType("arraybuffer"),o.setRequestHeader(this.requestHeader),o.setPath(this.path),o.setWithCredentials(s.withCredentials),o.load(e,function(c){let l;try{l=s.parse(c)}catch(d){r!==void 0?r(d):tt(d);return}s._applyTexData(a,l),t&&t(a,l)},i,r),a}createDataTexture(e){const t=new yn;return this._applyTexData(t,this.parse(e)),t}_applyTexData(e,t){t.image!==void 0?e.image=t.image:t.data!==void 0&&(e.image.width=t.width,e.image.height=t.height,e.image.data=t.data),e.wrapS=t.wrapS!==void 0?t.wrapS:ai,e.wrapT=t.wrapT!==void 0?t.wrapT:ai,e.magFilter=t.magFilter!==void 0?t.magFilter:yt,e.minFilter=t.minFilter!==void 0?t.minFilter:yt,e.anisotropy=t.anisotropy!==void 0?t.anisotropy:1,t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.mipmaps!==void 0&&(e.mipmaps=t.mipmaps,e.minFilter=Ti),t.mipmapCount===1&&(e.minFilter=yt),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),e.needsUpdate=!0}}class ja extends Et{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ue(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}}class dh extends ja{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Et.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ue(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){const t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}}const Cs=new st,Ko=new V,Zo=new V;class sc{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Be(512,512),this.mapType=Wt,this.map=null,this.mapPass=null,this.matrix=new st,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ir,this._frameExtents=new Be(1,1),this._viewportCount=1,this._viewports=[new _t(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera;Ko.setFromMatrixPosition(e.matrixWorld),t.position.copy(Ko),Zo.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Zo),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,i,r){Cs.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),i.setFromProjectionMatrix(Cs,e.coordinateSystem,e.reversedDepth);const s=this._frameExtents,a=r?r.z/s.x:1,o=r?r.w/s.y:1,c=r?r.x/s.x:0,l=r?r.y/s.y:0;e.coordinateSystem===er||e.reversedDepth?t.set(.5*a,0,0,.5*a+c,0,.5*o,0,.5*o+l,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+c,0,.5*o,0,.5*o+l,0,0,.5,.5,0,0,0,1),t.multiply(Cs)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}const Pr=new V,Cr=new ki,ci=new V;class ac extends Et{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new st,this.projectionMatrix=new st,this.projectionMatrixInverse=new st,this.coordinateSystem=li,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Pr,Cr,ci),ci.x===1&&ci.y===1&&ci.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Pr,Cr,ci.set(1,1,1)).invert()}updateWorldMatrix(e,t,i=!1){super.updateWorldMatrix(e,t,i),this.matrixWorld.decompose(Pr,Cr,ci),ci.x===1&&ci.y===1&&ci.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Pr,Cr,ci.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}}const Ii=new V,$o=new Be,Jo=new Be;class Jt extends ac{constructor(e=50,t=1,i=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=tr*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(qn*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return tr*2*Math.atan(Math.tan(qn*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){Ii.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Ii.x,Ii.y).multiplyScalar(-e/Ii.z),Ii.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Ii.x,Ii.y).multiplyScalar(-e/Ii.z)}getViewSize(e,t){return this.getViewBounds(e,$o,Jo),t.subVectors(Jo,$o)}setViewOffset(e,t,i,r,s,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(qn*.5*this.fov)/this.zoom,i=2*t,r=this.aspect*i,s=-.5*r;const a=this.view;if(this.view!==null&&this.view.enabled){const c=a.fullWidth,l=a.fullHeight;s+=a.offsetX*r/c,t-=a.offsetY*i/l,r*=a.width/c,i*=a.height/l}const o=this.filmOffset;o!==0&&(s+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}class hh extends sc{constructor(){super(new Jt(90,1,.5,500)),this.isPointLightShadow=!0}}class uh extends ja{constructor(e,t,i=0,r=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=r,this.shadow=new hh}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}}class Qa extends ac{constructor(e=-1,t=1,i=1,r=-1,s=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=r,this.near=s,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,r,s,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,r=(this.top+this.bottom)/2;let s=i-e,a=i+e,o=r+t,c=r-t;if(this.view!==null&&this.view.enabled){const l=(this.right-this.left)/this.view.fullWidth/this.zoom,d=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=l*this.view.offsetX,a=s+l*this.view.width,o-=d*this.view.offsetY,c=o-d*this.view.height}this.projectionMatrix.makeOrthographic(s,a,o,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}class fh extends sc{constructor(){super(new Qa(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Ls extends ja{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Et.DEFAULT_UP),this.updateMatrix(),this.target=new Et,this.shadow=new fh}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}}const mn=-90,gn=1;class wa extends Et{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const r=new Jt(mn,gn,e,t);r.layers=this.layers,this.add(r);const s=new Jt(mn,gn,e,t);s.layers=this.layers,this.add(s);const a=new Jt(mn,gn,e,t);a.layers=this.layers,this.add(a);const o=new Jt(mn,gn,e,t);o.layers=this.layers,this.add(o);const c=new Jt(mn,gn,e,t);c.layers=this.layers,this.add(c);const l=new Jt(mn,gn,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[i,r,s,a,o,c]=t;for(const l of t)this.remove(l);if(e===li)i.up.set(0,1,0),i.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===er)i.up.set(0,-1,0),i.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[s,a,o,c,l,d]=this.children,p=e.getRenderTarget(),h=e.getActiveCubeFace(),u=e.getActiveMipmapLevel(),_=e.xr.enabled;e.xr.enabled=!1;const S=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let m=!1;e.isWebGLRenderer===!0?m=e.state.buffers.depth.getReversed():m=e.reversedDepthBuffer,e.setRenderTarget(i,0,r),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(i,1,r),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(i,2,r),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(i,3,r),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),e.setRenderTarget(i,4,r),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),i.texture.mipmapsAutoUpdate=S,e.setRenderTarget(i,5,r),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,d),e.setRenderTarget(p,h,u),e.xr.enabled=_,i.texture.needsPMREMUpdate=!0}}class ph extends Jt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}}class mh{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(e){this._document=e,e.hidden!==void 0&&(this._pageVisibilityHandler=gh.bind(this),e.addEventListener("visibilitychange",this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener("visibilitychange",this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(e){return this._timescale=e,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(e){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(e!==void 0?e:performance.now())-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}}function gh(){this._document.hidden===!1&&this.reset()}class jo{constructor(e=1,t=0,i=0){this.radius=e,this.phi=t,this.theta=i}set(e,t,i){return this.radius=e,this.phi=t,this.theta=i,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=Xe(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,i){return this.radius=Math.sqrt(e*e+t*t+i*i),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,i),this.phi=Math.acos(Xe(t/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}}class _h extends Zd{constructor(e=10,t=10,i=4473924,r=8947848){i=new Ue(i),r=new Ue(r);const s=t/2,a=e/t,o=e/2,c=[],l=[];for(let h=0,u=0,_=-o;h<=t;h++,_+=a){c.push(-o,0,_,o,0,_),c.push(_,0,-o,_,0,o);const S=h===s?i:r;S.toArray(l,u),u+=3,S.toArray(l,u),u+=3,S.toArray(l,u),u+=3,S.toArray(l,u),u+=3}const d=new jt;d.setAttribute("position",new vt(c,3)),d.setAttribute("color",new vt(l,3));const p=new Ql({vertexColors:!0,toneMapped:!1});super(d,p),this.type="GridHelper"}dispose(){super.dispose(),this.geometry.dispose(),this.material.dispose()}}class vh extends zi{constructor(e,t=null){super(),this.object=e,this.domElement=t,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(e){this.domElement!==null&&this.disconnect(),this.domElement=e}disconnect(){}dispose(){}update(){}}function Qo(n,e,t,i){const r=Sh(i);switch(t){case Bl:return n*e;case ka:return n*e/r.components*r.byteLength;case za:return n*e/r.components*r.byteLength;case Qi:return n*e*2/r.components*r.byteLength;case Ha:return n*e*2/r.components*r.byteLength;case Gl:return n*e*3/r.components*r.byteLength;case oi:return n*e*4/r.components*r.byteLength;case Va:return n*e*4/r.components*r.byteLength;case Gr:case kr:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case zr:case Hr:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Js:case Qs:return Math.max(n,16)*Math.max(e,8)/4;case $s:case js:return Math.max(n,8)*Math.max(e,8)/2;case ea:case ta:case na:case ra:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case ia:case Yr:case sa:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case aa:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case oa:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case la:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case ca:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case da:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case ha:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case ua:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case fa:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case pa:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case ma:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case ga:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case _a:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case va:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case Sa:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case xa:case Ma:case ba:return Math.ceil(n/4)*Math.ceil(e/4)*16;case ya:case Ea:return Math.ceil(n/4)*Math.ceil(e/4)*8;case Kr:case Ta:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Sh(n){switch(n){case Wt:case Nl:return{byteLength:1,components:1};case Jn:case Il:case Lt:return{byteLength:2,components:1};case Ba:case Ga:return{byteLength:2,components:4};case pi:case Oa:case Zt:return{byteLength:4,components:1};case Ul:case Ol:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Pa}}));typeof window<"u"&&(window.__THREE__?Oe("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Pa);/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function oc(){let n=null,e=!1,t=null,i=null;function r(s,a){i=n.requestAnimationFrame(r),t(s,a)}return{start:function(){e!==!0&&t!==null&&n!==null&&(i=n.requestAnimationFrame(r),e=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){n=s}}}function xh(n){const e=new WeakMap;function t(o,c){const l=o.array,d=o.usage,p=l.byteLength,h=n.createBuffer();n.bindBuffer(c,h),n.bufferData(c,l,d),o.onUploadCallback();let u;if(l instanceof Float32Array)u=n.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)u=n.HALF_FLOAT;else if(l instanceof Uint16Array)o.isFloat16BufferAttribute?u=n.HALF_FLOAT:u=n.UNSIGNED_SHORT;else if(l instanceof Int16Array)u=n.SHORT;else if(l instanceof Uint32Array)u=n.UNSIGNED_INT;else if(l instanceof Int32Array)u=n.INT;else if(l instanceof Int8Array)u=n.BYTE;else if(l instanceof Uint8Array)u=n.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)u=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:h,type:u,bytesPerElement:l.BYTES_PER_ELEMENT,version:o.version,size:p}}function i(o,c,l){const d=c.array,p=c.updateRanges;if(n.bindBuffer(l,o),p.length===0)n.bufferSubData(l,0,d);else{p.sort((u,_)=>u.start-_.start);let h=0;for(let u=1;u<p.length;u++){const _=p[h],S=p[u];S.start<=_.start+_.count+1?_.count=Math.max(_.count,S.start+S.count-_.start):(++h,p[h]=S)}p.length=h+1;for(let u=0,_=p.length;u<_;u++){const S=p[u];n.bufferSubData(l,S.start*d.BYTES_PER_ELEMENT,d,S.start,S.count)}c.clearUpdateRanges()}c.onUploadCallback()}function r(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function s(o){o.isInterleavedBufferAttribute&&(o=o.data);const c=e.get(o);c&&(n.deleteBuffer(c.buffer),e.delete(o))}function a(o,c){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const d=e.get(o);(!d||d.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const l=e.get(o);if(l===void 0)e.set(o,t(o,c));else if(l.version<o.version){if(l.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(l.buffer,o,c),l.version=o.version}}return{get:r,remove:s,update:a}}var Mh=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,bh=`#ifdef USE_ALPHAHASH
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
#endif`,yh=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Eh=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Th=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,wh=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Ah=`#ifdef USE_AOMAP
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
#endif`,Rh=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Ph=`#ifdef USE_BATCHING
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
#endif`,Ch=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Lh=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Dh=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Fh=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Nh=`#ifdef USE_IRIDESCENCE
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
#endif`,Ih=`#ifdef USE_BUMPMAP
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
#endif`,Uh=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Oh=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Bh=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Gh=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,kh=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,zh=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Hh=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Vh=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Wh=`#define PI 3.141592653589793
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
} // validated`,Xh=`vec3 transformedNormal = objectNormal;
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
#endif`,qh=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Yh=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Kh=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Zh=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,$h="gl_FragColor = linearToOutputTexel( gl_FragColor );",Jh=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,jh=`#ifdef USE_ENVMAP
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
#endif`,Qh=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,eu=`#ifdef USE_ENVMAP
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
#endif`,tu=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,iu=`#ifdef USE_ENVMAP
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
#endif`,nu=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,ru=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,su=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,au=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,ou=`#ifdef USE_GRADIENTMAP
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
}`,lu=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,cu=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,du=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,hu=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,uu=`#ifdef USE_ENVMAP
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
#endif`,fu=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,pu=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,mu=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,gu=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,_u=`PhysicalMaterial material;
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
#endif`,vu=`uniform sampler2D dfgLUT;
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
}`,Su=`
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
#endif`,xu=`#if defined( RE_IndirectDiffuse )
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
#endif`,Mu=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,bu=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,yu=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Eu=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Tu=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,wu=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Au=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Ru=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Pu=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Cu=`#if defined( USE_POINTS_UV )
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
#endif`,Lu=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Du=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Fu=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Nu=`#if defined( USE_MORPHCOLORS )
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
#endif`,Iu=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Uu=`#ifdef USE_MORPHTARGETS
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
#endif`,Ou=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Bu=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Gu=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,ku=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,zu=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Hu=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Vu=`#ifdef USE_NORMALMAP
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
#endif`,Wu=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Xu=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,qu=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Yu=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Ku=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Zu=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,$u=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Ju=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,ju=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Qu=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,ef=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,tf=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,nf=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,rf=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,sf=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,af=`float getShadowMask() {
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
}`,of=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,lf=`#ifdef USE_SKINNING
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
#endif`,cf=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,df=`#ifdef USE_SKINNING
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
#endif`,hf=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,uf=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,ff=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,pf=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,mf=`#ifdef USE_TRANSMISSION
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
#endif`,gf=`#ifdef USE_TRANSMISSION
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
#endif`,_f=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,vf=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Sf=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,xf=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const Mf=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,bf=`uniform sampler2D t2D;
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
}`,yf=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Ef=`uniform float backgroundBlurriness;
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
}`,Tf=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,wf=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Af=`#include <common>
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
}`,Rf=`#if DEPTH_PACKING == 3200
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
}`,Pf=`#define DISTANCE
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
}`,Cf=`#define DISTANCE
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
}`,Lf=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Df=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Ff=`uniform float scale;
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
}`,Nf=`uniform vec3 diffuse;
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
}`,If=`#include <common>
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
}`,Uf=`uniform vec3 diffuse;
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
}`,Of=`#define LAMBERT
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
}`,Bf=`#define LAMBERT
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
}`,Gf=`#define MATCAP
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
}`,kf=`#define MATCAP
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
}`,zf=`#define NORMAL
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
}`,Hf=`#define NORMAL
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
}`,Vf=`#define PHONG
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
}`,Wf=`#define PHONG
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
}`,Xf=`#define STANDARD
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
}`,qf=`#define STANDARD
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
}`,Yf=`#define TOON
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
}`,Kf=`#define TOON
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
}`,Zf=`uniform float size;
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
}`,$f=`uniform vec3 diffuse;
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
}`,Jf=`#include <common>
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
}`,jf=`uniform vec3 color;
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
}`,Qf=`uniform float rotation;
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
}`,ep=`uniform vec3 diffuse;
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
}`,We={alphahash_fragment:Mh,alphahash_pars_fragment:bh,alphamap_fragment:yh,alphamap_pars_fragment:Eh,alphatest_fragment:Th,alphatest_pars_fragment:wh,aomap_fragment:Ah,aomap_pars_fragment:Rh,batching_pars_vertex:Ph,batching_vertex:Ch,begin_vertex:Lh,beginnormal_vertex:Dh,bsdfs:Fh,iridescence_fragment:Nh,bumpmap_pars_fragment:Ih,clipping_planes_fragment:Uh,clipping_planes_pars_fragment:Oh,clipping_planes_pars_vertex:Bh,clipping_planes_vertex:Gh,color_fragment:kh,color_pars_fragment:zh,color_pars_vertex:Hh,color_vertex:Vh,common:Wh,defaultnormal_vertex:Xh,displacementmap_pars_vertex:qh,displacementmap_vertex:Yh,emissivemap_fragment:Kh,emissivemap_pars_fragment:Zh,colorspace_fragment:$h,colorspace_pars_fragment:Jh,envmap_fragment:jh,envmap_common_pars_fragment:Qh,envmap_pars_fragment:eu,envmap_pars_vertex:tu,envmap_physical_pars_fragment:uu,envmap_vertex:iu,fog_vertex:nu,fog_pars_vertex:ru,fog_fragment:su,fog_pars_fragment:au,gradientmap_pars_fragment:ou,lightmap_pars_fragment:lu,lights_lambert_fragment:cu,lights_lambert_pars_fragment:du,lights_pars_begin:hu,lights_toon_fragment:fu,lights_toon_pars_fragment:pu,lights_phong_fragment:mu,lights_phong_pars_fragment:gu,lights_physical_fragment:_u,lights_physical_pars_fragment:vu,lights_fragment_begin:Su,lights_fragment_maps:xu,lights_fragment_end:Mu,lightprobes_pars_fragment:bu,logdepthbuf_fragment:yu,logdepthbuf_pars_fragment:Eu,logdepthbuf_pars_vertex:Tu,logdepthbuf_vertex:wu,map_fragment:Au,map_pars_fragment:Ru,map_particle_fragment:Pu,map_particle_pars_fragment:Cu,metalnessmap_fragment:Lu,metalnessmap_pars_fragment:Du,morphinstance_vertex:Fu,morphcolor_vertex:Nu,morphnormal_vertex:Iu,morphtarget_pars_vertex:Uu,morphtarget_vertex:Ou,normal_fragment_begin:Bu,normal_fragment_maps:Gu,normal_pars_fragment:ku,normal_pars_vertex:zu,normal_vertex:Hu,normalmap_pars_fragment:Vu,clearcoat_normal_fragment_begin:Wu,clearcoat_normal_fragment_maps:Xu,clearcoat_pars_fragment:qu,iridescence_pars_fragment:Yu,opaque_fragment:Ku,packing:Zu,premultiplied_alpha_fragment:$u,project_vertex:Ju,dithering_fragment:ju,dithering_pars_fragment:Qu,roughnessmap_fragment:ef,roughnessmap_pars_fragment:tf,shadowmap_pars_fragment:nf,shadowmap_pars_vertex:rf,shadowmap_vertex:sf,shadowmask_pars_fragment:af,skinbase_vertex:of,skinning_pars_vertex:lf,skinning_vertex:cf,skinnormal_vertex:df,specularmap_fragment:hf,specularmap_pars_fragment:uf,tonemapping_fragment:ff,tonemapping_pars_fragment:pf,transmission_fragment:mf,transmission_pars_fragment:gf,uv_pars_fragment:_f,uv_pars_vertex:vf,uv_vertex:Sf,worldpos_vertex:xf,background_vert:Mf,background_frag:bf,backgroundCube_vert:yf,backgroundCube_frag:Ef,cube_vert:Tf,cube_frag:wf,depth_vert:Af,depth_frag:Rf,distance_vert:Pf,distance_frag:Cf,equirect_vert:Lf,equirect_frag:Df,linedashed_vert:Ff,linedashed_frag:Nf,meshbasic_vert:If,meshbasic_frag:Uf,meshlambert_vert:Of,meshlambert_frag:Bf,meshmatcap_vert:Gf,meshmatcap_frag:kf,meshnormal_vert:zf,meshnormal_frag:Hf,meshphong_vert:Vf,meshphong_frag:Wf,meshphysical_vert:Xf,meshphysical_frag:qf,meshtoon_vert:Yf,meshtoon_frag:Kf,points_vert:Zf,points_frag:$f,shadow_vert:Jf,shadow_frag:jf,sprite_vert:Qf,sprite_frag:ep},ve={common:{diffuse:{value:new Ue(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ze},alphaMap:{value:null},alphaMapTransform:{value:new ze},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ze}},envmap:{envMap:{value:null},envMapRotation:{value:new ze},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ze}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ze}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ze},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ze},normalScale:{value:new Be(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ze},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ze}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ze}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ze}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ue(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Ue(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ze},alphaTest:{value:0},uvTransform:{value:new ze}},sprite:{diffuse:{value:new Ue(16777215)},opacity:{value:1},center:{value:new Be(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ze},alphaMap:{value:null},alphaMapTransform:{value:new ze},alphaTest:{value:0}}},ui={basic:{uniforms:Bt([ve.common,ve.specularmap,ve.envmap,ve.aomap,ve.lightmap,ve.fog]),vertexShader:We.meshbasic_vert,fragmentShader:We.meshbasic_frag},lambert:{uniforms:Bt([ve.common,ve.specularmap,ve.envmap,ve.aomap,ve.lightmap,ve.emissivemap,ve.bumpmap,ve.normalmap,ve.displacementmap,ve.fog,ve.lights,{emissive:{value:new Ue(0)},envMapIntensity:{value:1}}]),vertexShader:We.meshlambert_vert,fragmentShader:We.meshlambert_frag},phong:{uniforms:Bt([ve.common,ve.specularmap,ve.envmap,ve.aomap,ve.lightmap,ve.emissivemap,ve.bumpmap,ve.normalmap,ve.displacementmap,ve.fog,ve.lights,{emissive:{value:new Ue(0)},specular:{value:new Ue(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:We.meshphong_vert,fragmentShader:We.meshphong_frag},standard:{uniforms:Bt([ve.common,ve.envmap,ve.aomap,ve.lightmap,ve.emissivemap,ve.bumpmap,ve.normalmap,ve.displacementmap,ve.roughnessmap,ve.metalnessmap,ve.fog,ve.lights,{emissive:{value:new Ue(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:We.meshphysical_vert,fragmentShader:We.meshphysical_frag},toon:{uniforms:Bt([ve.common,ve.aomap,ve.lightmap,ve.emissivemap,ve.bumpmap,ve.normalmap,ve.displacementmap,ve.gradientmap,ve.fog,ve.lights,{emissive:{value:new Ue(0)}}]),vertexShader:We.meshtoon_vert,fragmentShader:We.meshtoon_frag},matcap:{uniforms:Bt([ve.common,ve.bumpmap,ve.normalmap,ve.displacementmap,ve.fog,{matcap:{value:null}}]),vertexShader:We.meshmatcap_vert,fragmentShader:We.meshmatcap_frag},points:{uniforms:Bt([ve.points,ve.fog]),vertexShader:We.points_vert,fragmentShader:We.points_frag},dashed:{uniforms:Bt([ve.common,ve.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:We.linedashed_vert,fragmentShader:We.linedashed_frag},depth:{uniforms:Bt([ve.common,ve.displacementmap]),vertexShader:We.depth_vert,fragmentShader:We.depth_frag},normal:{uniforms:Bt([ve.common,ve.bumpmap,ve.normalmap,ve.displacementmap,{opacity:{value:1}}]),vertexShader:We.meshnormal_vert,fragmentShader:We.meshnormal_frag},sprite:{uniforms:Bt([ve.sprite,ve.fog]),vertexShader:We.sprite_vert,fragmentShader:We.sprite_frag},background:{uniforms:{uvTransform:{value:new ze},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:We.background_vert,fragmentShader:We.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ze}},vertexShader:We.backgroundCube_vert,fragmentShader:We.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:We.cube_vert,fragmentShader:We.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:We.equirect_vert,fragmentShader:We.equirect_frag},distance:{uniforms:Bt([ve.common,ve.displacementmap,{referencePosition:{value:new V},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:We.distance_vert,fragmentShader:We.distance_frag},shadow:{uniforms:Bt([ve.lights,ve.fog,{color:{value:new Ue(0)},opacity:{value:1}}]),vertexShader:We.shadow_vert,fragmentShader:We.shadow_frag}};ui.physical={uniforms:Bt([ui.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ze},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ze},clearcoatNormalScale:{value:new Be(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ze},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new ze},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ze},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ze},sheen:{value:0},sheenColor:{value:new Ue(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ze},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ze},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ze},transmissionSamplerSize:{value:new Be},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ze},attenuationDistance:{value:0},attenuationColor:{value:new Ue(0)},specularColor:{value:new Ue(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ze},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ze},anisotropyVector:{value:new Be},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ze}}]),vertexShader:We.meshphysical_vert,fragmentShader:We.meshphysical_frag};const Lr={r:0,b:0,g:0},tp=new st,lc=new ze;lc.set(-1,0,0,0,1,0,0,0,1);function ip(n,e,t,i,r,s){const a=new Ue(0);let o=r===!0?0:1,c,l,d=null,p=0,h=null;function u(y){let C=y.isScene===!0?y.background:null;if(C&&C.isTexture){const b=y.backgroundBlurriness>0;C=e.get(C,b)}return C}function _(y){let C=!1;const b=u(y);b===null?m(a,o):b&&b.isColor&&(m(b,1),C=!0);const R=n.xr.getEnvironmentBlendMode();R==="additive"?t.buffers.color.setClear(0,0,0,1,s):R==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,s),(n.autoClear||C)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function S(y,C){const b=u(C);b&&b.isCubeTexture?(l===void 0&&(l=new Pt(new An(1,1,1),new Xt({name:"BackgroundCubeMaterial",uniforms:En(ui.backgroundCube.uniforms),vertexShader:ui.backgroundCube.vertexShader,fragmentShader:ui.backgroundCube.fragmentShader,side:zt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(R,w,g){this.matrixWorld.copyPosition(g.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(l)),l.material.uniforms.envMap.value=b,l.material.uniforms.backgroundBlurriness.value=C.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=C.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(tp.makeRotationFromEuler(C.backgroundRotation)).transpose(),b.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(lc),l.material.toneMapped=Ze.getTransfer(b.colorSpace)!==at,(d!==b||p!==b.version||h!==n.toneMapping)&&(l.material.needsUpdate=!0,d=b,p=b.version,h=n.toneMapping),l.layers.enableAll(),y.unshift(l,l.geometry,l.material,0,0,null)):b&&b.isTexture&&(c===void 0&&(c=new Pt(new ts(2,2),new Xt({name:"BackgroundMaterial",uniforms:En(ui.background.uniforms),vertexShader:ui.background.vertexShader,fragmentShader:ui.background.fragmentShader,side:$i,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(c)),c.material.uniforms.t2D.value=b,c.material.uniforms.backgroundIntensity.value=C.backgroundIntensity,c.material.toneMapped=Ze.getTransfer(b.colorSpace)!==at,b.matrixAutoUpdate===!0&&b.updateMatrix(),c.material.uniforms.uvTransform.value.copy(b.matrix),(d!==b||p!==b.version||h!==n.toneMapping)&&(c.material.needsUpdate=!0,d=b,p=b.version,h=n.toneMapping),c.layers.enableAll(),y.unshift(c,c.geometry,c.material,0,0,null))}function m(y,C){y.getRGB(Lr,nc(n)),t.buffers.color.setClear(Lr.r,Lr.g,Lr.b,C,s)}function f(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(y,C=1){a.set(y),o=C,m(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(y){o=y,m(a,o)},render:_,addToRenderList:S,dispose:f}}function np(n,e){const t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},r=h(null);let s=r,a=!1;function o(E,L,N,T,I){let O=!1;const G=p(E,T,N,L);s!==G&&(s=G,l(s.object)),O=u(E,T,N,I),O&&_(E,T,N,I),I!==null&&e.update(I,n.ELEMENT_ARRAY_BUFFER),(O||a)&&(a=!1,b(E,L,N,T),I!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(I).buffer))}function c(){return n.createVertexArray()}function l(E){return n.bindVertexArray(E)}function d(E){return n.deleteVertexArray(E)}function p(E,L,N,T){const I=T.wireframe===!0;let O=i[L.id];O===void 0&&(O={},i[L.id]=O);const G=E.isInstancedMesh===!0?E.id:0;let ee=O[G];ee===void 0&&(ee={},O[G]=ee);let z=ee[N.id];z===void 0&&(z={},ee[N.id]=z);let q=z[I];return q===void 0&&(q=h(c()),z[I]=q),q}function h(E){const L=[],N=[],T=[];for(let I=0;I<t;I++)L[I]=0,N[I]=0,T[I]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:L,enabledAttributes:N,attributeDivisors:T,object:E,attributes:{},index:null}}function u(E,L,N,T){const I=s.attributes,O=L.attributes;let G=0;const ee=N.getAttributes();for(const z in ee)if(ee[z].location>=0){const j=I[z];let se=O[z];if(se===void 0&&(z==="instanceMatrix"&&E.instanceMatrix&&(se=E.instanceMatrix),z==="instanceColor"&&E.instanceColor&&(se=E.instanceColor)),j===void 0||j.attribute!==se||se&&j.data!==se.data)return!0;G++}return s.attributesNum!==G||s.index!==T}function _(E,L,N,T){const I={},O=L.attributes;let G=0;const ee=N.getAttributes();for(const z in ee)if(ee[z].location>=0){let j=O[z];j===void 0&&(z==="instanceMatrix"&&E.instanceMatrix&&(j=E.instanceMatrix),z==="instanceColor"&&E.instanceColor&&(j=E.instanceColor));const se={};se.attribute=j,j&&j.data&&(se.data=j.data),I[z]=se,G++}s.attributes=I,s.attributesNum=G,s.index=T}function S(){const E=s.newAttributes;for(let L=0,N=E.length;L<N;L++)E[L]=0}function m(E){f(E,0)}function f(E,L){const N=s.newAttributes,T=s.enabledAttributes,I=s.attributeDivisors;N[E]=1,T[E]===0&&(n.enableVertexAttribArray(E),T[E]=1),I[E]!==L&&(n.vertexAttribDivisor(E,L),I[E]=L)}function y(){const E=s.newAttributes,L=s.enabledAttributes;for(let N=0,T=L.length;N<T;N++)L[N]!==E[N]&&(n.disableVertexAttribArray(N),L[N]=0)}function C(E,L,N,T,I,O,G){G===!0?n.vertexAttribIPointer(E,L,N,I,O):n.vertexAttribPointer(E,L,N,T,I,O)}function b(E,L,N,T){S();const I=T.attributes,O=N.getAttributes(),G=L.defaultAttributeValues;for(const ee in O){const z=O[ee];if(z.location>=0){let q=I[ee];if(q===void 0&&(ee==="instanceMatrix"&&E.instanceMatrix&&(q=E.instanceMatrix),ee==="instanceColor"&&E.instanceColor&&(q=E.instanceColor)),q!==void 0){const j=q.normalized,se=q.itemSize,Se=e.get(q);if(Se===void 0)continue;const Y=Se.buffer,ae=Se.type,pe=Se.bytesPerElement,xe=ae===n.INT||ae===n.UNSIGNED_INT||q.gpuType===Oa;if(q.isInterleavedBufferAttribute){const de=q.data,ie=de.isInterleavedBuffer===!0?de.stride:de.itemSize,De=q.offset;if(de.isInstancedInterleavedBuffer||de.isInstancedBufferAttribute){for(let Me=0;Me<z.locationSize;Me++)f(z.location+Me,de.meshPerAttribute);E.isInstancedMesh!==!0&&T._maxInstanceCount===void 0&&(T._maxInstanceCount=de.meshPerAttribute*de.count)}else for(let Me=0;Me<z.locationSize;Me++)m(z.location+Me);n.bindBuffer(n.ARRAY_BUFFER,Y);for(let Me=0;Me<z.locationSize;Me++)C(z.location+Me,se/z.locationSize,ae,j,ie*pe,(De+se/z.locationSize*Me)*pe,xe)}else{if(q.isInstancedBufferAttribute){for(let de=0;de<z.locationSize;de++)f(z.location+de,q.meshPerAttribute);E.isInstancedMesh!==!0&&T._maxInstanceCount===void 0&&(T._maxInstanceCount=q.meshPerAttribute*q.count)}else for(let de=0;de<z.locationSize;de++)m(z.location+de);n.bindBuffer(n.ARRAY_BUFFER,Y);for(let de=0;de<z.locationSize;de++)C(z.location+de,se/z.locationSize,ae,j,se*pe,se/z.locationSize*de*pe,xe)}}else if(G!==void 0){const j=G[ee];if(j!==void 0)switch(j.length){case 2:n.vertexAttrib2fv(z.location,j);break;case 3:n.vertexAttrib3fv(z.location,j);break;case 4:n.vertexAttrib4fv(z.location,j);break;default:n.vertexAttrib1fv(z.location,j)}}}}y()}function R(){D();for(const E in i){const L=i[E];for(const N in L){const T=L[N];for(const I in T){const O=T[I];for(const G in O)d(O[G].object),delete O[G];delete T[I]}}delete i[E]}}function w(E){if(i[E.id]===void 0)return;const L=i[E.id];for(const N in L){const T=L[N];for(const I in T){const O=T[I];for(const G in O)d(O[G].object),delete O[G];delete T[I]}}delete i[E.id]}function g(E){for(const L in i){const N=i[L];for(const T in N){const I=N[T];if(I[E.id]===void 0)continue;const O=I[E.id];for(const G in O)d(O[G].object),delete O[G];delete I[E.id]}}}function x(E){for(const L in i){const N=i[L],T=E.isInstancedMesh===!0?E.id:0,I=N[T];if(I!==void 0){for(const O in I){const G=I[O];for(const ee in G)d(G[ee].object),delete G[ee];delete I[O]}delete N[T],Object.keys(N).length===0&&delete i[L]}}}function D(){P(),a=!0,s!==r&&(s=r,l(s.object))}function P(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:o,reset:D,resetDefaultState:P,dispose:R,releaseStatesOfGeometry:w,releaseStatesOfObject:x,releaseStatesOfProgram:g,initAttributes:S,enableAttribute:m,disableUnusedAttributes:y}}function rp(n,e,t){let i;function r(c){i=c}function s(c,l){n.drawArrays(i,c,l),t.update(l,i,1)}function a(c,l,d){d!==0&&(n.drawArraysInstanced(i,c,l,d),t.update(l,i,d))}function o(c,l,d){if(d===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,l,0,d);let h=0;for(let u=0;u<d;u++)h+=l[u];t.update(h,i,1)}this.setMode=r,this.render=s,this.renderInstances=a,this.renderMultiDraw=o}function sp(n,e,t,i){let r;function s(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){const g=e.get("EXT_texture_filter_anisotropic");r=n.getParameter(g.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function a(g){return!(g!==oi&&i.convert(g)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(g){const x=g===Lt&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(g!==Wt&&g!==Zt&&!x&&i.convert(g)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function c(g){if(g==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";g="mediump"}return g==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp";const d=c(l);d!==l&&(Oe("WebGLRenderer:",l,"not supported, using",d,"instead."),l=d);const p=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),h=t.logarithmicDepthBuffer===!0&&p===!1;t.reversedDepthBuffer===!0&&p===!1&&Oe("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&p===!0&&Oe("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");const u=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),_=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),S=n.getParameter(n.MAX_TEXTURE_SIZE),m=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),f=n.getParameter(n.MAX_VERTEX_ATTRIBS),y=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),C=n.getParameter(n.MAX_VARYING_VECTORS),b=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),R=n.getParameter(n.MAX_SAMPLES),w=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:o,precision:l,logarithmicDepthBuffer:h,reversedDepthBuffer:p,maxTextures:u,maxVertexTextures:_,maxTextureSize:S,maxCubemapSize:m,maxAttributes:f,maxVertexUniforms:y,maxVaryings:C,maxFragmentUniforms:b,maxSamples:R,samples:w}}function ap(n){const e=this;let t=null,i=0,r=!1,s=!1;const a=new bi,o=new ze,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(p,h){const u=p.length!==0||h||i!==0||r;return r=h,i=p.length,u},this.beginShadows=function(){s=!0,d(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(p,h){t=d(p,h,0)},this.setState=function(p,h,u){const _=p.clippingPlanes,S=p.clipIntersection,m=p.clipShadows,f=n.get(p);if(!r||_===null||_.length===0||s&&!m)s?d(null):l();else{const y=s?0:i,C=y*4;let b=f.clippingState||null;c.value=b,b=d(_,h,C,u);for(let R=0;R!==C;++R)b[R]=t[R];f.clippingState=b,this.numIntersection=S?this.numPlanes:0,this.numPlanes+=y}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function d(p,h,u,_){const S=p!==null?p.length:0;let m=null;if(S!==0){if(m=c.value,_!==!0||m===null){const f=u+S*4,y=h.matrixWorldInverse;o.getNormalMatrix(y),(m===null||m.length<f)&&(m=new Float32Array(f));for(let C=0,b=u;C!==S;++C,b+=4)a.copy(p[C]).applyMatrix4(y,o),a.normal.toArray(m,b),m[b+3]=a.constant}c.value=m,c.needsUpdate=!0}return e.numPlanes=S,e.numIntersection=0,m}}class eo extends qt{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const i={width:e,height:e,depth:1},r=[i,i,i,i,i,i];this.texture=new ec(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new An(5,5,5),s=new Xt({name:"CubemapFromEquirect",uniforms:En(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:zt,blending:kt});s.uniforms.tEquirect.value=t;const a=new Pt(r,s),o=t.minFilter;return t.minFilter===Ti&&(t.minFilter=yt),new wa(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,i=!0,r=!0){const s=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,i,r);e.setRenderTarget(s)}}const el=256,op=3,lp=20,cc=256,dc=16,cp=3,dp=new V,hp=new Ue;class nr{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new wa(1,10,null),this._boxMesh=new Pt(new An(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,i=.1,r=100,s={}){const{size:a=256,position:o=dp}=s,c=this._renderer;this._setSize(a);const l=this._allocateTarget(),d=this._getSourceTarget(!0);t>0&&(d.texture.mipmapsAutoUpdate=!1);const p=c.autoClear,h=c.autoClearColor,u=c.autoClearDepth,_=c.autoClearStencil,S=e.background;c.autoClear=!0,c.autoClearColor=!0,c.autoClearDepth=!0,c.autoClearStencil=!0,S===null&&(e.background=c.getClearColor(hp));const m=new wa(i,r,d);return m.position.copy(o),m.update(c,e),c.autoClear=p,c.autoClearColor=h,c.autoClearDepth=u,c.autoClearStencil=_,e.background=S,t>0&&(d.texture.mipmapsAutoUpdate=!0,this._blur(l,t)),this._applyPMREM(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=nl(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=il(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(el,Wl(e))}_fromTexture(e,t){e.mapping===bn||e.mapping===$n?this._setSize(e.image.length===0?el:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);const i=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(i),i}_allocateTarget(){const e=this._cubeSize,t=tl(e,!1,!1),i=Math.log2(e)-op;for(let r=0;r<=i;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){const t=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==t||e&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=tl(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,i){const r=this._boxMesh,s=this._cubeCamera;r.material=i,s.renderTarget=e,s.activeMipmapLevel=t;const a=e.width>>t;e.viewport.set(0,0,a,a),s.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===bn||e.mapping===$n?(this._cubemapMaterial===null&&(this._cubemapMaterial=nl()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=il()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=up(),this._integrationMaterial=fp());const t=this._cubeSize,i=e.texture.mipmaps.length-1,r=this._ggxMaterial.uniforms;r.envMap.value=this._sourceTarget.texture;const s=this._integrationMaterial.uniforms;s.envMap.value=this._sourceTarget.texture,s.sourceLod.value=Math.log2(t/dc);for(let a=0;a<=i;a++){const o=nr.lodToRoughness(a,i);if(a>i-cp)s.roughness.value=o,this._renderCube(e,a,this._integrationMaterial);else{const c=o>0?Math.log2(t)+.5*Math.log2(6/(cc*Math.pow(o,4)))+.5:0;r.roughness.value=o,r.lodBias.value=c,this._renderCube(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=pp());const i=this._blurMaterial,r=i.uniforms,s=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=s.texture,this._renderCube(e,0,i),r.envMap.value=e.texture,this._renderCube(s,0,i)}}function tl(n,e,t){return new eo(n,{minFilter:Ti,generateMipmaps:e,type:Lt,colorSpace:Qn,depthBuffer:t})}function rr(n,e,t){return new Xt({name:n,uniforms:e,vertexShader:We.cube_vert,fragmentShader:t,side:zt,blending:kt,depthTest:!1,depthWrite:!1})}function up(){return rr("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${cc}u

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
	`)}function fp(){return rr("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:dc}},`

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
	`)}function pp(){return rr("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${lp}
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
	`)}function il(){return rr("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function nl(){return rr("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function mp(n){let e=new WeakMap,t=new WeakMap,i=null;function r(h,u=!1){return h==null?null:u?a(h):s(h)}function s(h){if(h&&h.isTexture){const u=h.mapping;if(u===Br||u===as)if(e.has(h)){const _=e.get(h).texture;return o(_,h.mapping)}else{const _=h.image;if(_&&_.height>0){const S=new eo(_.height);return S.fromEquirectangularTexture(n,h),e.set(h,S),h.addEventListener("dispose",l),o(S.texture,h.mapping)}else return null}}return h}function a(h){if(h&&h.isTexture&&h.isPMREMTexture!==!0){const u=h.mapping,_=u===Br||u===as,S=u===bn||u===$n;if(_||S){let m=t.get(h);const f=m!==void 0?m.texture.pmremVersion:0;if(h.isRenderTargetTexture&&h.pmremVersion!==f)return i===null&&(i=new nr(n)),m=_?i.fromEquirectangular(h,m):i.fromCubemap(h,m),m.texture.pmremVersion=h.pmremVersion,t.set(h,m),m.texture;if(m!==void 0)return m.texture;{const y=h.image;return _&&y&&y.height>0||S&&y&&c(y)?(i===null&&(i=new nr(n)),m=_?i.fromEquirectangular(h):i.fromCubemap(h),m.texture.pmremVersion=h.pmremVersion,t.set(h,m),h.addEventListener("dispose",d),m.texture):null}}}return h}function o(h,u){return u===Br?h.mapping=bn:u===as&&(h.mapping=$n),h}function c(h){let u=0;const _=6;for(let S=0;S<_;S++)h[S]!==void 0&&u++;return u===_}function l(h){const u=h.target;u.removeEventListener("dispose",l);const _=e.get(u);_!==void 0&&(e.delete(u),_.dispose())}function d(h){const u=h.target;u.removeEventListener("dispose",d);const _=t.get(u);_!==void 0&&(t.delete(u),_.dispose())}function p(){e=new WeakMap,t=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:r,dispose:p}}function gp(n){const e={};function t(i){if(e[i]!==void 0)return e[i];const r=n.getExtension(i);return e[i]=r,r}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){const r=t(i);return r===null&&xn("WebGLRenderer: "+i+" extension not supported."),r}}}function _p(n,e,t,i){const r={},s=new WeakMap,a=new FinalizationRegistry(_=>delete r[_]);function o(_){c(_.target)}function c(_){_.index!==null&&e.remove(_.index);for(const m in _.attributes)e.remove(_.attributes[m]);_.removeEventListener("dispose",o),delete r[_.id],a.unregister(_);const S=s.get(_);S&&(e.remove(S),s.delete(_)),i.releaseStatesOfGeometry(_),_.isInstancedBufferGeometry===!0&&delete _._maxInstanceCount,t.memory.geometries--}function l(_,S){return r[S.id]!==void 0||(S.addEventListener("dispose",o),r[S.id]=new WeakRef(S),a.register(S,S.id,S),t.memory.geometries++),S}function d(_){const S=_.attributes;for(const m in S)e.update(S[m],n.ARRAY_BUFFER)}function p(_){const S=_.index,m=_.attributes.position;let f=0;if(m===void 0)return;const y=S!==null?S.array.length:m.array.length/3-1,C=m.count>=65535?jl:Jl,b=new C(Math.ceil(y/3)*6,1),R=b.array;if(S!==null){const g=S.array;f=S.version;for(let x=0,D=0;x<y;x+=3){const P=g[x+0],E=g[x+1],L=g[x+2];R[D++]=P,R[D++]=E,R[D++]=E,R[D++]=L,R[D++]=L,R[D++]=P}}else{f=m.version;for(let g=0,x=0;g<y;g+=3){const D=g+0,P=g+1,E=g+2;R[x++]=D,R[x++]=P,R[x++]=P,R[x++]=E,R[x++]=E,R[x++]=D}}b.version=f;const w=s.get(_);w&&e.remove(w),s.set(_,b)}function h(_){const S=s.get(_);if(S){const m=_.index;m!==null&&S.version<m.version&&p(_)}else p(_);return s.get(_)}function u(){for(const _ in r){const S=r[_].deref();S!==void 0&&c(S)}}return{get:l,update:d,getWireframeAttribute:h,dispose:u}}function vp(n,e,t){let i;function r(p){i=p}let s,a;function o(p){s=p.type,a=p.bytesPerElement}function c(p,h){n.drawElements(i,h,s,p*a),t.update(h,i,1)}function l(p,h,u){u!==0&&(n.drawElementsInstanced(i,h,s,p*a,u),t.update(h,i,u))}function d(p,h,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,h,0,s,p,0,u);let S=0;for(let m=0;m<u;m++)S+=h[m];t.update(S,i,1)}this.setMode=r,this.setIndex=o,this.render=c,this.renderInstances=l,this.renderMultiDraw=d}function Sp(n){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(s,a,o){switch(t.calls++,a){case n.TRIANGLES:t.triangles+=o*(s/3);break;case n.LINES:t.lines+=o*(s/2);break;case n.LINE_STRIP:t.lines+=o*(s-1);break;case n.LINE_LOOP:t.lines+=o*s;break;case n.POINTS:t.points+=o*s;break;default:tt("WebGLInfo: Unknown draw mode:",a);break}}function r(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:r,update:i}}function xp(n,e,t){const i=new WeakMap,r=new _t;function s(a,o,c){const l=a.morphTargetInfluences,d=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,p=d!==void 0?d.length:0;let h=i.get(o);if(h===void 0||h.count!==p){let D=function(){g.dispose(),i.delete(o),o.removeEventListener("dispose",D)};h!==void 0&&h.texture.dispose();const u=o.morphAttributes.position!==void 0,_=o.morphAttributes.normal!==void 0,S=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],f=o.morphAttributes.normal||[],y=o.morphAttributes.color||[];let C=0;u===!0&&(C=1),_===!0&&(C=2),S===!0&&(C=3);let b=o.attributes.position.count*C,R=1;b>e.maxTextureSize&&(R=Math.ceil(b/e.maxTextureSize),b=e.maxTextureSize);const w=new Float32Array(b*R*4*p),g=new Yl(w,b,R,p);g.type=Zt,g.needsUpdate=!0;const x=C*4;for(let P=0;P<p;P++){const E=m[P],L=f[P],N=y[P],T=b*R*4*P;for(let I=0;I<E.count;I++){const O=I*x;u===!0&&(r.fromBufferAttribute(E,I),w[T+O+0]=r.x,w[T+O+1]=r.y,w[T+O+2]=r.z,w[T+O+3]=0),_===!0&&(r.fromBufferAttribute(L,I),w[T+O+4]=r.x,w[T+O+5]=r.y,w[T+O+6]=r.z,w[T+O+7]=0),S===!0&&(r.fromBufferAttribute(N,I),w[T+O+8]=r.x,w[T+O+9]=r.y,w[T+O+10]=r.z,w[T+O+11]=N.itemSize===4?r.w:1)}}h={count:p,texture:g,size:new Be(b,R)},i.set(o,h),o.addEventListener("dispose",D)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(n,"morphTexture",a.morphTexture,t);else{let u=0;for(let S=0;S<l.length;S++)u+=l[S];const _=o.morphTargetsRelative?1:1-u;c.getUniforms().setValue(n,"morphTargetBaseInfluence",_),c.getUniforms().setValue(n,"morphTargetInfluences",l)}c.getUniforms().setValue(n,"morphTargetsTexture",h.texture,t),c.getUniforms().setValue(n,"morphTargetsTextureSize",h.size)}return{update:s}}function Mp(n,e,t,i,r){let s=new WeakMap;function a(l){const d=r.render.frame,p=l.geometry,h=e.get(l,p);if(s.get(h)!==d&&(e.update(h),s.set(h,d)),l.isInstancedMesh&&(l.hasEventListener("dispose",c)===!1&&l.addEventListener("dispose",c),s.get(l)!==d&&(t.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,n.ARRAY_BUFFER),s.set(l,d))),l.isSkinnedMesh){const u=l.skeleton;s.get(u)!==d&&(u.update(),s.set(u,d))}return h}function o(){s=new WeakMap}function c(l){const d=l.target;d.removeEventListener("dispose",c),i.releaseStatesOfObject(d),t.remove(d.instanceMatrix),d.instanceColor!==null&&t.remove(d.instanceColor)}return{update:a,dispose:o}}const bp={[La]:"LINEAR_TONE_MAPPING",[Da]:"REINHARD_TONE_MAPPING",[Fa]:"CINEON_TONE_MAPPING",[Na]:"ACES_FILMIC_TONE_MAPPING",[es]:"AGX_TONE_MAPPING",[Ua]:"NEUTRAL_TONE_MAPPING",[Ia]:"CUSTOM_TONE_MAPPING"};function yp(n,e,t,i,r,s){const a=new qt(e,t,{type:n,depthBuffer:r,stencilBuffer:s,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1});let o=null,c=null,l=null;const d=new jt;d.setAttribute("position",new vt([-1,3,0,-1,-1,0,3,-1,0],3)),d.setAttribute("uv",new vt([0,2,0,0,2,0],2));const p=new rc({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),h=new Pt(d,p),u=new Qa(-1,1,1,-1,0,1);let _=null,S=null,m=!1,f,y=null,C=[],b=!1;this.setSize=function(R,w){a.setSize(R,w),o!==null&&o.setSize(R,w),c!==null&&c.setSize(R,w);for(let g=0;g<C.length;g++){const x=C[g];x.setSize&&x.setSize(R,w)}},this.setEffects=function(R){C=R,b=C.length>0&&C[0].isRenderPass===!0;const w=a.width,g=a.height;C.length>0&&o===null&&(o=new qt(w,g,{type:Lt,depthBuffer:!1,stencilBuffer:!1}),c=new qt(w,g,{type:Lt,depthBuffer:!1,stencilBuffer:!1}));const x=r===!0&&C.some(D=>D.needsDepthTexture===!0);x!==(a.depthTexture!==null)&&(x===!0&&l===null&&(l=new en(w,g),s===!0&&(l.format=wi,l.type=ji)),a.dispose(),a.depthTexture=x?l:null,a.resolveDepthBuffer=x,a.storeMultisampledDepthBuffer=x);for(let D=0;D<C.length;D++){const P=C[D];P.setSize&&P.setSize(w,g),x&&P.needsDepthTexture===!0&&P.setDepthTexture&&P.setDepthTexture(l)}},this.begin=function(R,w){if(m||R.toneMapping===Ai&&C.length===0)return!1;if(y=w,w!==null){const g=w.width,x=w.height;(a.width!==g||a.height!==x)&&this.setSize(g,x)}return b===!1&&R.setRenderTarget(a),f=R.toneMapping,R.toneMapping=Ai,!0},this.hasRenderPass=function(){return b},this.end=function(R,w){R.toneMapping=f,m=!0;let g=a,x=o;for(let D=0;D<C.length;D++){const P=C[D];P.enabled!==!1&&(P.render(R,x,g,w),P.needsSwap!==!1&&(g=x,x=x===o?c:o))}if(_!==R.outputColorSpace||S!==R.toneMapping){_=R.outputColorSpace,S=R.toneMapping,p.defines={},Ze.getTransfer(_)===at&&(p.defines.SRGB_TRANSFER="");const D=bp[S];D&&(p.defines[D]=""),p.needsUpdate=!0}p.uniforms.tDiffuse.value=g.texture,R.setRenderTarget(y),R.render(h,u),y=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),c!==null&&c.dispose(),d.dispose(),p.dispose()}}const hc=new Ut,uc=new en(1,1),fc=new tc(1),pc=new Yl,mc=new Ad,gc=new ec,rl=[],sl=[],al=new Float32Array(16),ol=new Float32Array(9),ll=new Float32Array(4);function Rn(n,e,t){const i=n[0];if(i<=0||i>0)return n;const r=e*t;let s=rl[r];if(s===void 0&&(s=new Float32Array(r),rl[r]=s),e!==0){i.toArray(s,0);for(let a=1,o=0;a!==e;++a)o+=t,n[a].toArray(s,o)}return s}function Tt(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function wt(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function is(n,e){let t=sl[e];t===void 0&&(t=new Int32Array(e),sl[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function Ep(n,e){const t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function Tp(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Tt(t,e))return;n.uniform2fv(this.addr,e),wt(t,e)}}function wp(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Tt(t,e))return;n.uniform3fv(this.addr,e),wt(t,e)}}function Ap(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Tt(t,e))return;n.uniform4fv(this.addr,e),wt(t,e)}}function Rp(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(Tt(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),wt(t,e)}else{if(Tt(t,i))return;ll.set(i),n.uniformMatrix2fv(this.addr,!1,ll),wt(t,i)}}function Pp(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(Tt(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),wt(t,e)}else{if(Tt(t,i))return;ol.set(i),n.uniformMatrix3fv(this.addr,!1,ol),wt(t,i)}}function Cp(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(Tt(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),wt(t,e)}else{if(Tt(t,i))return;al.set(i),n.uniformMatrix4fv(this.addr,!1,al),wt(t,i)}}function Lp(n,e){const t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function Dp(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Tt(t,e))return;n.uniform2iv(this.addr,e),wt(t,e)}}function Fp(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Tt(t,e))return;n.uniform3iv(this.addr,e),wt(t,e)}}function Np(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Tt(t,e))return;n.uniform4iv(this.addr,e),wt(t,e)}}function Ip(n,e){const t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function Up(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Tt(t,e))return;n.uniform2uiv(this.addr,e),wt(t,e)}}function Op(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Tt(t,e))return;n.uniform3uiv(this.addr,e),wt(t,e)}}function Bp(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Tt(t,e))return;n.uniform4uiv(this.addr,e),wt(t,e)}}function ns(n){return n.version===0&&(n.compareFunction=Hl,n.needsUpdate=!0),n}function Gp(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r);let s;this.type===n.SAMPLER_2D_SHADOW?s=ns(uc):s=hc,t.setTexture2D(e||s,r)}function kp(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture3D(e||mc,r)}function zp(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r);let s;this.type===n.SAMPLER_CUBE_SHADOW?s=ns(fc):s=gc,t.setTextureCube(e||s,r)}function Hp(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture2DArray(e||pc,r)}function Vp(n){switch(n){case 5126:return Ep;case 35664:return Tp;case 35665:return wp;case 35666:return Ap;case 35674:return Rp;case 35675:return Pp;case 35676:return Cp;case 5124:case 35670:return Lp;case 35667:case 35671:return Dp;case 35668:case 35672:return Fp;case 35669:case 35673:return Np;case 5125:return Ip;case 36294:return Up;case 36295:return Op;case 36296:return Bp;case 35678:case 36198:case 36298:case 36306:case 35682:return Gp;case 35679:case 36299:case 36307:return kp;case 35680:case 36300:case 36308:case 36293:return zp;case 36289:case 36303:case 36311:case 36292:return Hp}}function Wp(n,e){n.uniform1fv(this.addr,e)}function Xp(n,e){const t=Rn(e,this.size,2);n.uniform2fv(this.addr,t)}function qp(n,e){const t=Rn(e,this.size,3);n.uniform3fv(this.addr,t)}function Yp(n,e){const t=Rn(e,this.size,4);n.uniform4fv(this.addr,t)}function Kp(n,e){const t=Rn(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function Zp(n,e){const t=Rn(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function $p(n,e){const t=Rn(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function Jp(n,e){n.uniform1iv(this.addr,e)}function jp(n,e){n.uniform2iv(this.addr,e)}function Qp(n,e){n.uniform3iv(this.addr,e)}function em(n,e){n.uniform4iv(this.addr,e)}function tm(n,e){n.uniform1uiv(this.addr,e)}function im(n,e){n.uniform2uiv(this.addr,e)}function nm(n,e){n.uniform3uiv(this.addr,e)}function rm(n,e){n.uniform4uiv(this.addr,e)}function sm(n,e,t){const i=this.cache,r=e.length,s=is(t,r);Tt(i,s)||(n.uniform1iv(this.addr,s),wt(i,s));let a;this.type===n.SAMPLER_2D_SHADOW?a=ns(uc):a=hc;for(let o=0;o!==r;++o)t.setTexture2D(e[o]||a,s[o])}function am(n,e,t){const i=this.cache,r=e.length,s=is(t,r);Tt(i,s)||(n.uniform1iv(this.addr,s),wt(i,s));for(let a=0;a!==r;++a)t.setTexture3D(e[a]||mc,s[a])}function om(n,e,t){const i=this.cache,r=e.length,s=is(t,r);Tt(i,s)||(n.uniform1iv(this.addr,s),wt(i,s));let a;this.type===n.SAMPLER_CUBE_SHADOW?a=ns(fc):a=gc;for(let o=0;o!==r;++o)t.setTextureCube(e[o]||a,s[o])}function lm(n,e,t){const i=this.cache,r=e.length,s=is(t,r);Tt(i,s)||(n.uniform1iv(this.addr,s),wt(i,s));for(let a=0;a!==r;++a)t.setTexture2DArray(e[a]||pc,s[a])}function cm(n){switch(n){case 5126:return Wp;case 35664:return Xp;case 35665:return qp;case 35666:return Yp;case 35674:return Kp;case 35675:return Zp;case 35676:return $p;case 5124:case 35670:return Jp;case 35667:case 35671:return jp;case 35668:case 35672:return Qp;case 35669:case 35673:return em;case 5125:return tm;case 36294:return im;case 36295:return nm;case 36296:return rm;case 35678:case 36198:case 36298:case 36306:case 35682:return sm;case 35679:case 36299:case 36307:return am;case 35680:case 36300:case 36308:case 36293:return om;case 36289:case 36303:case 36311:case 36292:return lm}}class dm{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=Vp(t.type)}}class hm{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=cm(t.type)}}class um{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){const r=this.seq;for(let s=0,a=r.length;s!==a;++s){const o=r[s];o.setValue(e,t[o.id],i)}}}const Ds=/(\w+)(\])?(\[|\.)?/g;function cl(n,e){n.seq.push(e),n.map[e.id]=e}function fm(n,e,t){const i=n.name,r=i.length;for(Ds.lastIndex=0;;){const s=Ds.exec(i),a=Ds.lastIndex;let o=s[1];const c=s[2]==="]",l=s[3];if(c&&(o=o|0),l===void 0||l==="["&&a+2===r){cl(t,l===void 0?new dm(o,n,e):new hm(o,n,e));break}else{let p=t.map[o];p===void 0&&(p=new um(o),cl(t,p)),t=p}}}class Vr{constructor(e,t){this.seq=[],this.map={};const i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<i;++a){const o=e.getActiveUniform(t,a),c=e.getUniformLocation(t,o.name);fm(o,c,this)}const r=[],s=[];for(const a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(a):s.push(a);r.length>0&&(this.seq=r.concat(s))}setValue(e,t,i,r){const s=this.map[t];s!==void 0&&s.setValue(e,i,r)}setOptional(e,t,i){const r=t[i];r!==void 0&&this.setValue(e,i,r)}static upload(e,t,i,r){for(let s=0,a=t.length;s!==a;++s){const o=t[s],c=i[o.id];c.needsUpdate!==!1&&o.setValue(e,c.value,r)}}static seqWithValue(e,t){const i=[];for(let r=0,s=e.length;r!==s;++r){const a=e[r];a.id in t&&i.push(a)}return i}}function dl(n,e,t){const i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}const pm=37297;let mm=0;function gm(n,e){const t=n.split(`
`),i=[],r=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let a=r;a<s;a++){const o=a+1;i.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return i.join(`
`)}const hl=new ze;function _m(n){Ze._getMatrix(hl,Ze.workingColorSpace,n);const e=`mat3( ${hl.elements.map(t=>t.toFixed(4))} )`;switch(Ze.getTransfer(n)){case Zr:return[e,"LinearTransferOETF"];case at:return[e,"sRGBTransferOETF"];default:return Oe("WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function ul(n,e,t){const i=n.getShaderParameter(e,n.COMPILE_STATUS),s=(n.getShaderInfoLog(e)||"").trim();if(i&&s==="")return"";const a=/ERROR: 0:(\d+)/.exec(s);if(a){const o=parseInt(a[1]);return t.toUpperCase()+`

`+s+`

`+gm(n.getShaderSource(e),o)}else return s}function vm(n,e){const t=_m(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}const Sm={[La]:"Linear",[Da]:"Reinhard",[Fa]:"Cineon",[Na]:"ACESFilmic",[es]:"AgX",[Ua]:"Neutral",[Ia]:"Custom"};function xm(n,e){const t=Sm[e];return t===void 0?(Oe("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const Dr=new V;function Mm(){Ze.getLuminanceCoefficients(Dr);const n=Dr.x.toFixed(4),e=Dr.y.toFixed(4),t=Dr.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function bm(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Vn).join(`
`)}function ym(n){const e=[];for(const t in n){const i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function Em(n,e){const t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let r=0;r<i;r++){const s=n.getActiveAttrib(e,r),a=s.name;let o=1;s.type===n.FLOAT_MAT2&&(o=2),s.type===n.FLOAT_MAT3&&(o=3),s.type===n.FLOAT_MAT4&&(o=4),t[a]={type:s.type,location:n.getAttribLocation(e,a),locationSize:o}}return t}function Vn(n){return n!==""}function fl(n,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function pl(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const Tm=/^[ \t]*#include +<([\w\d./]+)>/gm;function Aa(n){return n.replace(Tm,wm)}function wm(n,e){const t=We[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return Aa(t)}const Am=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function ml(n){return n.replace(Am,Rm)}function Rm(n,e,t,i){let r="";for(let s=parseInt(e);s<parseInt(t);s++)r+=i.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function gl(n){let e=`precision ${n.precision} float;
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
#define LOW_PRECISION`),e}const Pm={[Wn]:"SHADOWMAP_TYPE_PCF",[kn]:"SHADOWMAP_TYPE_VSM"};function Cm(n){return Pm[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const Lm={[$n]:"ENVMAP_MODE_REFRACTION"};function Dm(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":Lm[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}const Fm={[Ca]:"ENVMAP_BLENDING_MULTIPLY",[Xc]:"ENVMAP_BLENDING_MIX",[qc]:"ENVMAP_BLENDING_ADD"};function Nm(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":Fm[n.combine]||"ENVMAP_BLENDING_NONE"}function Im(n,e,t,i){const r=n.getContext(),s=t.defines;let a=t.vertexShader,o=t.fragmentShader;const c=Cm(t),l=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",d=Dm(t),p=Nm(t),h=bm(t),u=ym(s),_=r.createProgram();let S,m,f=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(S=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,u].filter(Vn).join(`
`),S.length>0&&(S+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,u].filter(Vn).join(`
`),m.length>0&&(m+=`
`)):(S=[gl(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,u,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+d:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Vn).join(`
`),m=[gl(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,u,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+d:"",t.envMap?"#define "+p:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Ai?"#define TONE_MAPPING":"",t.toneMapping!==Ai?We.tonemapping_pars_fragment:"",t.toneMapping!==Ai?xm("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",We.colorspace_pars_fragment,vm("linearToOutputTexel",t.outputColorSpace),Mm(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Vn).join(`
`)),a=Aa(a),a=fl(a,t),a=pl(a,t),o=Aa(o),o=fl(o,t),o=pl(o,t),a=ml(a),o=ml(o),t.isRawShaderMaterial!==!0&&(f=`#version 300 es
`,S=[h,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+S,m=["#define varying in",t.glslVersion===xo?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===xo?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);const y=f+S+a,C=f+m+o,b=dl(r,r.VERTEX_SHADER,y),R=dl(r,r.FRAGMENT_SHADER,C);r.attachShader(_,b),r.attachShader(_,R),t.index0AttributeName!==void 0?r.bindAttribLocation(_,0,t.index0AttributeName):t.hasPositionAttribute===!0&&r.bindAttribLocation(_,0,"position"),r.linkProgram(_);function w(P){if(n.debug.checkShaderErrors){const E=r.getProgramInfoLog(_)||"",L=r.getShaderInfoLog(b)||"",N=r.getShaderInfoLog(R)||"",T=E.trim(),I=L.trim(),O=N.trim();let G=!0,ee=!0;if(r.getProgramParameter(_,r.LINK_STATUS)===!1)if(G=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(r,_,b,R);else{const z=ul(r,b,"vertex"),q=ul(r,R,"fragment");tt("WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(_,r.VALIDATE_STATUS)+`

Material Name: `+P.name+`
Material Type: `+P.type+`

Program Info Log: `+T+`
`+z+`
`+q)}else T!==""?Oe("WebGLProgram: Program Info Log:",T):(I===""||O==="")&&(ee=!1);ee&&(P.diagnostics={runnable:G,programLog:T,vertexShader:{log:I,prefix:S},fragmentShader:{log:O,prefix:m}})}r.deleteShader(b),r.deleteShader(R),g=new Vr(r,_),x=Em(r,_)}let g;this.getUniforms=function(){return g===void 0&&w(this),g};let x;this.getAttributes=function(){return x===void 0&&w(this),x};let D=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return D===!1&&(D=r.getProgramParameter(_,pm)),D},this.destroy=function(){i.releaseStatesOfProgram(this),r.deleteProgram(_),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=mm++,this.cacheKey=e,this.usedTimes=1,this.program=_,this.vertexShader=b,this.fragmentShader=R,this}let Um=0;class Om{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,i){const r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(i)===!1&&(r.add(i),i.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){const t=this.shaderCache;let i=t.get(e);return i===void 0&&(i=new Bm(e),t.set(e,i)),i}}class Bm{constructor(e){this.id=Um++,this.code=e,this.usedTimes=0}}function Gm(n){return n===Qi||n===Yr||n===Kr}function km(n,e,t,i,r,s){const a=new Kl,o=new Om,c=new Set,l=[],d=new Map,p=i.logarithmicDepthBuffer,h={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function u(g){return c.add(g),g===0?"uv":`uv${g}`}function _(g,x,D,P,E,L){const N=P.fog,T=E.geometry,I=g.isMeshStandardMaterial||g.isMeshLambertMaterial||g.isMeshPhongMaterial?P.environment:null,O=g.isMeshStandardMaterial||g.isMeshLambertMaterial&&!g.envMap||g.isMeshPhongMaterial&&!g.envMap,G=e.get(g.envMap||I,O),ee=h[g.type];let z=i.precision;g.precision!==null&&(z=i.getMaxPrecision(g.precision),z!==g.precision&&Oe("WebGLProgram.getParameters:",g.precision,"not supported, using",z,"instead."));const q=T.morphAttributes.position||T.morphAttributes.normal||T.morphAttributes.color,j=q!==void 0?q.length:0;let se=0;T.morphAttributes.position!==void 0&&(se=1),T.morphAttributes.normal!==void 0&&(se=2),T.morphAttributes.color!==void 0&&(se=3);let Se,Y,ae,pe;if(ee){const _e=ui[ee];Se=_e.vertexShader,Y=_e.fragmentShader}else{Se=g.vertexShader,Y=g.fragmentShader;const _e=o.getVertexShaderStage(g),qe=o.getFragmentShaderStage(g);o.update(g,_e,qe),ae=_e.id,pe=qe.id}const xe=n.getRenderTarget(),de=n.state.buffers.depth.getReversed(),ie=E.isInstancedMesh===!0,De=E.isBatchedMesh===!0,Me=!!g.map,Ne=!!g.matcap,Ie=!!G,be=Ie&&G.isPMREMTexture===!0,$e=!!g.aoMap,He=!!g.lightMap,it=!!g.bumpMap&&g.wireframe===!1,Je=!!g.normalMap,ut=!!g.displacementMap,ot=!!g.emissiveMap,pt=!!g.metalnessMap,mt=!!g.roughnessMap,dt=g.anisotropy>0,B=g.clearcoat>0,ft=g.diffuseRoughness>0,Qe=g.dispersion>0,je=g.retroreflectivity>0,fe=g.iridescence>0,Ge=g.sheen>0,Ee=g.transmission>0,we=dt&&!!g.anisotropyMap,A=B&&!!g.clearcoatMap,v=B&&!!g.clearcoatNormalMap,k=B&&!!g.clearcoatRoughnessMap,te=ft&&!!g.diffuseRoughnessMap,Q=fe&&!!g.iridescenceMap,re=fe&&!!g.iridescenceThicknessMap,ce=Ge&&!!g.sheenColorMap,Z=Ge&&!!g.sheenRoughnessMap,J=!!g.specularMap,oe=!!g.specularColorMap,F=!!g.specularIntensityMap,$=Ee&&!!g.transmissionMap,X=Ee&&!!g.thicknessMap,he=!!g.gradientMap,ne=!!g.alphaMap,ue=g.alphaTest>0,Ce=!!g.alphaHash,Ve=!!g.extensions;let le=Ai;g.toneMapped&&(xe===null||xe.isXRRenderTarget===!0)&&(le=n.toneMapping);const Te=be?G.isCompressedCubeTexture?G.image[0].mipmaps:G.mipmaps:null,Fe={shaderID:ee,shaderType:g.type,shaderName:g.name,vertexShader:Se,fragmentShader:Y,defines:g.defines,customVertexShaderID:ae,customFragmentShaderID:pe,isRawShaderMaterial:g.isRawShaderMaterial===!0,glslVersion:g.glslVersion,precision:z,batching:De,batchingColor:De&&E._colorsTexture!==null,instancing:ie,instancingColor:ie&&E.instanceColor!==null,instancingMorph:ie&&E.morphTexture!==null,outputColorSpace:xe===null?n.outputColorSpace:xe.isXRRenderTarget===!0?xe.texture.colorSpace:Ze.workingColorSpace,alphaToCoverage:!!g.alphaToCoverage,map:Me,matcap:Ne,envMap:Ie,envMapMode:Ie&&G.mapping,envMapPMREM:be,envMapMaxLod:be?Te.length-1:null,envMapSize:be?Te[0].width:null,aoMap:$e,lightMap:He,bumpMap:it,normalMap:Je,displacementMap:ut,emissiveMap:ot,normalMapObjectSpace:Je&&g.normalMapType===Zc,normalMapTangentSpace:Je&&g.normalMapType===jn,packedNormalMap:Je&&g.normalMapType===jn&&Gm(g.normalMap.format),metalnessMap:pt,roughnessMap:mt,anisotropy:dt,anisotropyMap:we,clearcoat:B,clearcoatMap:A,clearcoatNormalMap:v,clearcoatRoughnessMap:k,diffuseRoughness:ft,diffuseRoughnessMap:te,dispersion:Qe,retroreflection:je,iridescence:fe,iridescenceMap:Q,iridescenceThicknessMap:re,sheen:Ge,sheenColorMap:ce,sheenRoughnessMap:Z,specularMap:J,specularColorMap:oe,specularIntensityMap:F,transmission:Ee,transmissionMap:$,thicknessMap:X,gradientMap:he,opaque:g.transparent===!1&&g.blending===Xn&&g.alphaToCoverage===!1,alphaMap:ne,alphaTest:ue,alphaHash:Ce,combine:g.combine,mapUv:Me&&u(g.map.channel),aoMapUv:$e&&u(g.aoMap.channel),lightMapUv:He&&u(g.lightMap.channel),bumpMapUv:it&&u(g.bumpMap.channel),normalMapUv:Je&&u(g.normalMap.channel),displacementMapUv:ut&&u(g.displacementMap.channel),emissiveMapUv:ot&&u(g.emissiveMap.channel),metalnessMapUv:pt&&u(g.metalnessMap.channel),roughnessMapUv:mt&&u(g.roughnessMap.channel),anisotropyMapUv:we&&u(g.anisotropyMap.channel),clearcoatMapUv:A&&u(g.clearcoatMap.channel),clearcoatNormalMapUv:v&&u(g.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:k&&u(g.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:te&&u(g.diffuseRoughnessMap.channel),iridescenceMapUv:Q&&u(g.iridescenceMap.channel),iridescenceThicknessMapUv:re&&u(g.iridescenceThicknessMap.channel),sheenColorMapUv:ce&&u(g.sheenColorMap.channel),sheenRoughnessMapUv:Z&&u(g.sheenRoughnessMap.channel),specularMapUv:J&&u(g.specularMap.channel),specularColorMapUv:oe&&u(g.specularColorMap.channel),specularIntensityMapUv:F&&u(g.specularIntensityMap.channel),transmissionMapUv:$&&u(g.transmissionMap.channel),thicknessMapUv:X&&u(g.thicknessMap.channel),alphaMapUv:ne&&u(g.alphaMap.channel),vertexTangents:!!T.attributes.tangent&&(Je||dt),vertexNormals:!!T.attributes.normal,vertexColors:g.vertexColors,vertexAlphas:g.vertexColors===!0&&!!T.attributes.color&&T.attributes.color.itemSize===4,pointsUvs:E.isPoints===!0&&!!T.attributes.uv&&(Me||ne),fog:!!N,useFog:g.fog===!0,fogExp2:!!N&&N.isFogExp2,flatShading:g.wireframe===!1&&(g.flatShading===!0||T.attributes.normal===void 0&&Je===!1&&(g.isMeshLambertMaterial||g.isMeshPhongMaterial||g.isMeshStandardMaterial||g.isMeshPhysicalMaterial)),sizeAttenuation:g.sizeAttenuation===!0,logarithmicDepthBuffer:p,reversedDepthBuffer:de,skinning:E.isSkinnedMesh===!0,hasPositionAttribute:T.attributes.position!==void 0,morphTargets:T.morphAttributes.position!==void 0,morphNormals:T.morphAttributes.normal!==void 0,morphColors:T.morphAttributes.color!==void 0,morphTargetsCount:j,morphTextureStride:se,numSunLights:x.sun.length,numDirLights:x.directional.length,numPointLights:x.point.length,numSpotLights:x.spot.length,numSpotLightMaps:x.spotLightMap.length,numRectAreaLights:x.rectArea.length,numHemiLights:x.hemi.length,numSunLightShadows:x.sunShadowMap.length,numDirLightShadows:x.directionalShadowMap.length,numPointLightShadows:x.pointShadowMap.length,numSpotLightShadows:x.spotShadowMap.length,numSpotLightShadowsWithMaps:x.numSpotLightShadowsWithMaps,numLightProbes:x.numLightProbes,numLightProbeGrids:L.filter(_e=>_e.texture!==null).length,numClippingPlanes:s.numPlanes,numClipIntersection:s.numIntersection,dithering:g.dithering,shadowMapEnabled:n.shadowMap.enabled&&D.length>0,shadowMapType:n.shadowMap.type,toneMapping:le,decodeVideoTexture:Me&&g.map.isVideoTexture===!0&&Ze.getTransfer(g.map.colorSpace)===at,decodeVideoTextureEmissive:ot&&g.emissiveMap.isVideoTexture===!0&&Ze.getTransfer(g.emissiveMap.colorSpace)===at,premultipliedAlpha:g.premultipliedAlpha,doubleSided:g.side===yi,flipSided:g.side===zt,useDepthPacking:g.depthPacking>=0,depthPacking:g.depthPacking||0,index0AttributeName:g.index0AttributeName,extensionClipCullDistance:Ve&&g.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ve&&g.extensions.multiDraw===!0||De)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:g.customProgramCacheKey()};return Fe.vertexUv1s=c.has(1),Fe.vertexUv2s=c.has(2),Fe.vertexUv3s=c.has(3),c.clear(),Fe}function S(g){const x=[];if(g.shaderID?x.push(g.shaderID):(x.push(g.customVertexShaderID),x.push(g.customFragmentShaderID)),g.defines!==void 0)for(const D in g.defines)x.push(D),x.push(g.defines[D]);return g.isRawShaderMaterial===!1&&(m(x,g),f(x,g),x.push(n.outputColorSpace)),x.push(g.customProgramCacheKey),x.join()}function m(g,x){g.push(x.precision),g.push(x.outputColorSpace),g.push(x.envMapMode),g.push(x.envMapPMREM),g.push(x.envMapMaxLod),g.push(x.envMapSize),g.push(x.mapUv),g.push(x.alphaMapUv),g.push(x.lightMapUv),g.push(x.aoMapUv),g.push(x.bumpMapUv),g.push(x.normalMapUv),g.push(x.displacementMapUv),g.push(x.emissiveMapUv),g.push(x.metalnessMapUv),g.push(x.roughnessMapUv),g.push(x.anisotropyMapUv),g.push(x.clearcoatMapUv),g.push(x.clearcoatNormalMapUv),g.push(x.clearcoatRoughnessMapUv),g.push(x.diffuseRoughnessMapUv),g.push(x.iridescenceMapUv),g.push(x.iridescenceThicknessMapUv),g.push(x.sheenColorMapUv),g.push(x.sheenRoughnessMapUv),g.push(x.specularMapUv),g.push(x.specularColorMapUv),g.push(x.specularIntensityMapUv),g.push(x.transmissionMapUv),g.push(x.thicknessMapUv),g.push(x.combine),g.push(x.fogExp2),g.push(x.sizeAttenuation),g.push(x.morphTargetsCount),g.push(x.numSunLights),g.push(x.numDirLights),g.push(x.numPointLights),g.push(x.numSpotLights),g.push(x.numSpotLightMaps),g.push(x.numHemiLights),g.push(x.numRectAreaLights),g.push(x.numSunLightShadows),g.push(x.numDirLightShadows),g.push(x.numPointLightShadows),g.push(x.numSpotLightShadows),g.push(x.numSpotLightShadowsWithMaps),g.push(x.numLightProbes),g.push(x.numLightProbeGrids),g.push(x.shadowMapType),g.push(x.toneMapping),g.push(x.numClippingPlanes),g.push(x.numClipIntersection),g.push(x.depthPacking)}function f(g,x){a.disableAll(),x.instancing&&a.enable(0),x.instancingColor&&a.enable(1),x.instancingMorph&&a.enable(2),x.matcap&&a.enable(3),x.envMap&&a.enable(4),x.normalMapObjectSpace&&a.enable(5),x.normalMapTangentSpace&&a.enable(6),x.clearcoat&&a.enable(7),x.iridescence&&a.enable(8),x.alphaTest&&a.enable(9),x.vertexColors&&a.enable(10),x.vertexAlphas&&a.enable(11),x.vertexUv1s&&a.enable(12),x.vertexUv2s&&a.enable(13),x.vertexUv3s&&a.enable(14),x.vertexTangents&&a.enable(15),x.anisotropy&&a.enable(16),x.alphaHash&&a.enable(17),x.batching&&a.enable(18),x.dispersion&&a.enable(19),x.retroreflection&&a.enable(24),x.diffuseRoughness&&a.enable(25),x.batchingColor&&a.enable(20),x.gradientMap&&a.enable(21),x.packedNormalMap&&a.enable(22),x.vertexNormals&&a.enable(23),g.push(a.mask),a.disableAll(),x.fog&&a.enable(0),x.useFog&&a.enable(1),x.flatShading&&a.enable(2),x.logarithmicDepthBuffer&&a.enable(3),x.reversedDepthBuffer&&a.enable(4),x.skinning&&a.enable(5),x.morphTargets&&a.enable(6),x.morphNormals&&a.enable(7),x.morphColors&&a.enable(8),x.premultipliedAlpha&&a.enable(9),x.shadowMapEnabled&&a.enable(10),x.doubleSided&&a.enable(11),x.flipSided&&a.enable(12),x.useDepthPacking&&a.enable(13),x.dithering&&a.enable(14),x.transmission&&a.enable(15),x.sheen&&a.enable(16),x.opaque&&a.enable(17),x.pointsUvs&&a.enable(18),x.decodeVideoTexture&&a.enable(19),x.decodeVideoTextureEmissive&&a.enable(20),x.alphaToCoverage&&a.enable(21),x.numLightProbeGrids>0&&a.enable(22),x.hasPositionAttribute&&a.enable(23),g.push(a.mask)}function y(g){const x=h[g.type];let D;if(x){const P=ui[x];D=Oi.clone(P.uniforms)}else D=g.uniforms;return D}function C(g,x){let D=d.get(x);return D!==void 0?++D.usedTimes:(D=new Im(n,x,g,r),l.push(D),d.set(x,D)),D}function b(g){if(--g.usedTimes===0){const x=l.indexOf(g);l[x]=l[l.length-1],l.pop(),d.delete(g.cacheKey),g.destroy()}}function R(g){o.remove(g)}function w(){o.dispose()}return{getParameters:_,getProgramCacheKey:S,getUniforms:y,acquireProgram:C,releaseProgram:b,releaseShaderCache:R,programs:l,dispose:w}}function zm(){let n=new WeakMap;function e(a){return n.has(a)}function t(a){let o=n.get(a);return o===void 0&&(o={},n.set(a,o)),o}function i(a){n.delete(a)}function r(a,o,c){n.get(a)[o]=c}function s(){n=new WeakMap}return{has:e,get:t,remove:i,update:r,dispose:s}}function Hm(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.materialVariant!==e.materialVariant?n.materialVariant-e.materialVariant:n.z!==e.z?n.z-e.z:n.id-e.id}function _l(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function vl(){const n=[];let e=0;const t=[],i=[],r=[];function s(){e=0,t.length=0,i.length=0,r.length=0}function a(h){let u=0;return h.isInstancedMesh&&(u+=2),h.isSkinnedMesh&&(u+=1),u}function o(h,u,_,S,m,f){let y=n[e];return y===void 0?(y={id:h.id,object:h,geometry:u,material:_,materialVariant:a(h),groupOrder:S,renderOrder:h.renderOrder,z:m,group:f},n[e]=y):(y.id=h.id,y.object=h,y.geometry=u,y.material=_,y.materialVariant=a(h),y.groupOrder=S,y.renderOrder=h.renderOrder,y.z=m,y.group=f),e++,y}function c(h,u,_,S,m,f,y){y.reversedDepth===!0&&(m=-m);const C=o(h,u,_,S,m,f);_.transmission>0?i.push(C):_.transparent===!0?r.push(C):t.push(C)}function l(h,u,_,S,m,f){const y=o(h,u,_,S,m,f);_.transmission>0?i.unshift(y):_.transparent===!0?r.unshift(y):t.unshift(y)}function d(h,u){t.length>1&&t.sort(h||Hm),i.length>1&&i.sort(u||_l),r.length>1&&r.sort(u||_l)}function p(){for(let h=e,u=n.length;h<u;h++){const _=n[h];if(_.id===null)break;_.id=null,_.object=null,_.geometry=null,_.material=null,_.group=null}}return{opaque:t,transmissive:i,transparent:r,init:s,push:c,unshift:l,finish:p,sort:d}}function Vm(){let n=new WeakMap;function e(i,r){const s=n.get(i);let a;return s===void 0?(a=new vl,n.set(i,[a])):r>=s.length?(a=new vl,s.push(a)):a=s[r],a}function t(){n=new WeakMap}return{get:e,dispose:t}}function Wm(){const n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new V,color:new Ue};break;case"SpotLight":t={position:new V,direction:new V,color:new Ue,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new V,color:new Ue,distance:0,decay:0};break;case"HemisphereLight":t={direction:new V,skyColor:new Ue,groundColor:new Ue};break;case"RectAreaLight":t={color:new Ue,position:new V,halfWidth:new V,halfHeight:new V};break}return n[e.id]=t,t}}}function Xm(){const n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Be};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Be};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Be,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}let qm=0;function Ym(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function Km(n){const e=new Wm,t=Xm(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)i.probe.push(new V);const r=new V,s=new st,a=new st;function o(l){let d=0,p=0,h=0;for(let L=0;L<9;L++)i.probe[L].set(0,0,0);let u=0,_=0,S=0,m=0,f=0,y=0,C=0,b=0,R=0,w=0,g=0,x=0,D=0,P=0;l.sort(Ym);for(let L=0,N=l.length;L<N;L++){const T=l[L],I=T.color,O=T.intensity,G=T.distance;let ee=null;if(T.shadow&&T.shadow.map&&(T.shadow.map.texture.format===Qi?ee=T.shadow.map.texture:ee=T.shadow.map.depthTexture||T.shadow.map.texture),T.isAmbientLight)d+=I.r*O,p+=I.g*O,h+=I.b*O;else if(T.isLightProbe){for(let z=0;z<9;z++)i.probe[z].addScaledVector(T.sh.coefficients[z],O);P++}else if(T.isSunLight){const z=e.get(T);if(z.color.copy(T.color).multiplyScalar(T.intensity),T.castShadow){const q=T.shadow,j=t.get(T);j.shadowIntensity=q.intensity,j.shadowBias=q.bias,j.shadowNormalBias=q.normalBias,j.shadowRadius=q.radius,j.shadowMapSize.copy(q.mapSize).multiply(q.getFrameExtents()),i.sunShadow[_]=j,i.sunShadowMap[_]=ee;const se=q.getViewportCount();for(let Se=0;Se<se;Se++)i.sunShadowMatrix[S+Se]=q.getMatrix(Se),i.sunShadowCascade[S+Se]=q._cascadeData[Se];S+=se,_++}i.sun[u]=z,u++}else if(T.isDirectionalLight){const z=e.get(T);if(z.color.copy(T.color).multiplyScalar(T.intensity),T.castShadow){const q=T.shadow,j=t.get(T);j.shadowIntensity=q.intensity,j.shadowBias=q.bias,j.shadowNormalBias=q.normalBias,j.shadowRadius=q.radius,j.shadowMapSize=q.mapSize,i.directionalShadow[m]=j,i.directionalShadowMap[m]=ee,i.directionalShadowMatrix[m]=T.shadow.matrix,R++}i.directional[m]=z,m++}else if(T.isSpotLight){const z=e.get(T);z.position.setFromMatrixPosition(T.matrixWorld),z.color.copy(I).multiplyScalar(O),z.distance=G,z.coneCos=Math.cos(T.angle),z.penumbraCos=Math.cos(T.angle*(1-T.penumbra)),z.decay=T.decay,i.spot[y]=z;const q=T.shadow;if(T.map&&(i.spotLightMap[x]=T.map,x++,q.updateMatrices(T),T.castShadow&&D++),i.spotLightMatrix[y]=q.matrix,T.castShadow){const j=t.get(T);j.shadowIntensity=q.intensity,j.shadowBias=q.bias,j.shadowNormalBias=q.normalBias,j.shadowRadius=q.radius,j.shadowMapSize=q.mapSize,i.spotShadow[y]=j,i.spotShadowMap[y]=ee,g++}y++}else if(T.isRectAreaLight){const z=e.get(T);z.color.copy(I).multiplyScalar(O),z.halfWidth.set(T.width*.5,0,0),z.halfHeight.set(0,T.height*.5,0),i.rectArea[C]=z,C++}else if(T.isPointLight){const z=e.get(T);if(z.color.copy(T.color).multiplyScalar(T.intensity),z.distance=T.distance,z.decay=T.decay,T.castShadow){const q=T.shadow,j=t.get(T);j.shadowIntensity=q.intensity,j.shadowBias=q.bias,j.shadowNormalBias=q.normalBias,j.shadowRadius=q.radius,j.shadowMapSize=q.mapSize,j.shadowCameraNear=q.camera.near,j.shadowCameraFar=q.camera.far,i.pointShadow[f]=j,i.pointShadowMap[f]=ee,i.pointShadowMatrix[f]=T.shadow.matrix,w++}i.point[f]=z,f++}else if(T.isHemisphereLight){const z=e.get(T);z.skyColor.copy(T.color).multiplyScalar(O),z.groundColor.copy(T.groundColor).multiplyScalar(O),i.hemi[b]=z,b++}}C>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=ve.LTC_FLOAT_1,i.rectAreaLTC2=ve.LTC_FLOAT_2):(i.rectAreaLTC1=ve.LTC_HALF_1,i.rectAreaLTC2=ve.LTC_HALF_2)),i.ambient[0]=d,i.ambient[1]=p,i.ambient[2]=h;const E=i.hash;(E.sunLength!==u||E.directionalLength!==m||E.pointLength!==f||E.spotLength!==y||E.rectAreaLength!==C||E.hemiLength!==b||E.numSunShadows!==_||E.numDirectionalShadows!==R||E.numPointShadows!==w||E.numSpotShadows!==g||E.numSpotMaps!==x||E.numLightProbes!==P)&&(i.sun.length=u,i.directional.length=m,i.spot.length=y,i.rectArea.length=C,i.point.length=f,i.hemi.length=b,i.sunShadow.length=_,i.sunShadowMap.length=_,i.sunShadowMatrix.length=S,i.sunShadowCascade.length=S,i.directionalShadow.length=R,i.directionalShadowMap.length=R,i.directionalShadowMatrix.length=R,i.pointShadow.length=w,i.pointShadowMap.length=w,i.pointShadowMatrix.length=w,i.spotShadow.length=g,i.spotShadowMap.length=g,i.spotLightMatrix.length=g+x-D,i.spotLightMap.length=x,i.numSpotLightShadowsWithMaps=D,i.numLightProbes=P,E.sunLength=u,E.directionalLength=m,E.pointLength=f,E.spotLength=y,E.rectAreaLength=C,E.hemiLength=b,E.numSunShadows=_,E.numDirectionalShadows=R,E.numPointShadows=w,E.numSpotShadows=g,E.numSpotMaps=x,E.numLightProbes=P,i.version=qm++)}function c(l,d){let p=0,h=0,u=0,_=0,S=0,m=0;const f=d.matrixWorldInverse;for(let y=0,C=l.length;y<C;y++){const b=l[y];if(b.isSunLight){const R=i.sun[p];R.direction.setFromMatrixPosition(b.matrixWorld),R.direction.transformDirection(f),p++}else if(b.isDirectionalLight){const R=i.directional[h];R.direction.setFromMatrixPosition(b.matrixWorld),r.setFromMatrixPosition(b.target.matrixWorld),R.direction.sub(r),R.direction.transformDirection(f),h++}else if(b.isSpotLight){const R=i.spot[_];R.position.setFromMatrixPosition(b.matrixWorld),R.position.applyMatrix4(f),R.direction.setFromMatrixPosition(b.matrixWorld),r.setFromMatrixPosition(b.target.matrixWorld),R.direction.sub(r),R.direction.transformDirection(f),_++}else if(b.isRectAreaLight){const R=i.rectArea[S];R.position.setFromMatrixPosition(b.matrixWorld),R.position.applyMatrix4(f),a.identity(),s.copy(b.matrixWorld),s.premultiply(f),a.extractRotation(s),R.halfWidth.set(b.width*.5,0,0),R.halfHeight.set(0,b.height*.5,0),R.halfWidth.applyMatrix4(a),R.halfHeight.applyMatrix4(a),S++}else if(b.isPointLight){const R=i.point[u];R.position.setFromMatrixPosition(b.matrixWorld),R.position.applyMatrix4(f),u++}else if(b.isHemisphereLight){const R=i.hemi[m];R.direction.setFromMatrixPosition(b.matrixWorld),R.direction.transformDirection(f),m++}}}return{setup:o,setupView:c,state:i}}function Sl(n){const e=new Km(n),t=[],i=[],r=[];function s(p){d.camera=p,t.length=0,i.length=0,r.length=0}function a(p){p.isLightProbeGrid?r.push(p):t.push(p)}function o(p){i.push(p)}function c(){e.setup(t),r.sort((p,h)=>p.priority-h.priority||p.id-h.id)}function l(p){e.setupView(t,p)}const d={lightsArray:t,shadowsArray:i,lightProbeGridArray:r,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:s,state:d,setupLights:c,setupLightsView:l,pushLight:a,pushShadow:o}}function Zm(n){let e=new WeakMap;function t(r,s=0){const a=e.get(r);let o;return a===void 0?(o=new Sl(n),e.set(r,[o])):s>=a.length?(o=new Sl(n),a.push(o)):o=a[s],o}function i(){e=new WeakMap}return{get:t,dispose:i}}const $m=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Jm=`uniform sampler2D shadow_pass;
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
}`,jm=[new V(1,0,0),new V(-1,0,0),new V(0,1,0),new V(0,-1,0),new V(0,0,1),new V(0,0,-1)],Qm=[new V(0,-1,0),new V(0,-1,0),new V(0,0,1),new V(0,0,-1),new V(0,-1,0),new V(0,-1,0)],xl=new st,Bn=new V,Fs=new V;function eg(n,e,t){let i=new ir;const r=new Be,s=new Be,a=new _t,o=new nh,c=new rh,l={},d=t.maxTextureSize,p={[$i]:zt,[zt]:$i,[yi]:yi},h=new Xt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Be},radius:{value:4}},vertexShader:$m,fragmentShader:Jm}),u=h.clone();u.defines.HORIZONTAL_PASS=1;const _=new jt;_.setAttribute("position",new Bi(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const S=new Pt(_,h),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Wn;let f=this.type;this.render=function(w,g,x){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||w.length===0)return;this.type===Cc&&(Oe("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Wn);const D=n.getRenderTarget(),P=n.getActiveCubeFace(),E=n.getActiveMipmapLevel(),L=n.state;L.setBlending(kt),L.buffers.depth.getReversed()===!0?L.buffers.color.setClear(0,0,0,0):L.buffers.color.setClear(1,1,1,1),L.buffers.depth.setTest(!0),L.setScissorTest(!1);const N=f!==this.type;N&&g.traverse(function(T){T.material&&(Array.isArray(T.material)?T.material.forEach(I=>I.needsUpdate=!0):T.material.needsUpdate=!0)});for(let T=0,I=w.length;T<I;T++){const O=w[T],G=O.shadow;if(G===void 0){Oe("WebGLShadowMap:",O,"has no shadow.");continue}if(G.autoUpdate===!1&&G.needsUpdate===!1)continue;r.copy(G.mapSize);const ee=G.getFrameExtents();r.multiply(ee),s.copy(G.mapSize),(r.x>d||r.y>d)&&(r.x>d&&(s.x=Math.floor(d/ee.x),r.x=s.x*ee.x,G.mapSize.x=s.x),r.y>d&&(s.y=Math.floor(d/ee.y),r.y=s.y*ee.y,G.mapSize.y=s.y));const z=n.state.buffers.depth.getReversed();if(G.camera._reversedDepth=z,G.map===null||N===!0){if(G.map!==null&&(G.map.depthTexture!==null&&(G.map.depthTexture.dispose(),G.map.depthTexture=null),G.map.dispose()),this.type===kn){if(O.isPointLight){Oe("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}G.map=new qt(r.x,r.y,{format:Qi,type:Lt,minFilter:yt,magFilter:yt,generateMipmaps:!1}),G.map.texture.name=O.name+".shadowMap",G.map.depthTexture=new en(r.x,r.y,Zt),G.map.depthTexture.name=O.name+".shadowMapDepth",G.map.depthTexture.format=Gi,G.map.depthTexture.compareFunction=null,G.map.depthTexture.minFilter=bt,G.map.depthTexture.magFilter=bt}else O.isPointLight?(G.map=new eo(r.x),G.map.depthTexture=new tc(r.x,pi)):(G.map=new qt(r.x,r.y),G.map.depthTexture=new en(r.x,r.y,pi)),G.map.depthTexture.name=O.name+".shadowMap",G.map.depthTexture.format=Gi,this.type===Wn?(G.map.depthTexture.compareFunction=z?zl:kl,G.map.depthTexture.minFilter=yt,G.map.depthTexture.magFilter=yt):(G.map.depthTexture.compareFunction=null,G.map.depthTexture.minFilter=bt,G.map.depthTexture.magFilter=bt);G.camera.updateProjectionMatrix()}G.map.isWebGLCubeRenderTarget!==!0&&(G.map.width!==r.x||G.map.height!==r.y)&&G.map.setSize(r.x,r.y);const q=G.map.isWebGLCubeRenderTarget?6:G.getViewportCount();O.isPointLight!==!0&&G.updateMatrices(O,x);const j=(G.camera.layers.mask&4294967294)!==0?G.camera.layers:x.layers;for(let se=0;se<q;se++){const Se=G.getCamera(se);if(O.isPointLight){const Y=G.camera,ae=G.matrix,pe=O.distance||Y.far;pe!==Y.far&&(Y.far=pe,Y.updateProjectionMatrix()),Bn.setFromMatrixPosition(O.matrixWorld),Y.position.copy(Bn),Fs.copy(Y.position),Fs.add(jm[se]),Y.up.copy(Qm[se]),Y.lookAt(Fs),Y.updateMatrixWorld(),ae.makeTranslation(-Bn.x,-Bn.y,-Bn.z),xl.multiplyMatrices(Y.projectionMatrix,Y.matrixWorldInverse),G._frustum.setFromProjectionMatrix(xl,Y.coordinateSystem,Y.reversedDepth)}if(G.map.isWebGLCubeRenderTarget)n.setRenderTarget(G.map,se),n.clear();else{se===0&&(n.setRenderTarget(G.map),n.clear());const Y=G.getViewport(se);a.set(s.x*Y.x,s.y*Y.y,s.x*Y.z,s.y*Y.w),L.viewport(a)}i=G.getFrustum(se),b(g,x,Se,O,j,this.type)}G.isPointLightShadow!==!0&&this.type===kn&&y(G,x),G.needsUpdate=!1}f=this.type,m.needsUpdate=!1,n.setRenderTarget(D,P,E)};function y(w,g){const x=e.update(S);h.defines.VSM_SAMPLES!==w.blurSamples&&(h.defines.VSM_SAMPLES=w.blurSamples,u.defines.VSM_SAMPLES=w.blurSamples,h.needsUpdate=!0,u.needsUpdate=!0),w.mapPass===null?w.mapPass=new qt(r.x,r.y,{format:Qi,type:Lt}):(w.mapPass.width!==w.map.width||w.mapPass.height!==w.map.height)&&w.mapPass.setSize(w.map.width,w.map.height),h.uniforms.shadow_pass.value=w.map.depthTexture,h.uniforms.resolution.value.set(w.map.width,w.map.height),h.uniforms.radius.value=w.radius,n.setRenderTarget(w.mapPass),n.clear(),n.renderBufferDirect(g,null,x,h,S,null),u.uniforms.shadow_pass.value=w.mapPass.texture,u.uniforms.resolution.value.set(w.map.width,w.map.height),u.uniforms.radius.value=w.radius,n.setRenderTarget(w.map),n.clear(),n.renderBufferDirect(g,null,x,u,S,null)}function C(w,g,x,D){let P=null;const E=x.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(E!==void 0)P=E;else if(P=x.isPointLight===!0?c:o,n.localClippingEnabled&&g.clipShadows===!0&&Array.isArray(g.clippingPlanes)&&g.clippingPlanes.length!==0||g.displacementMap&&g.displacementScale!==0||g.alphaMap&&g.alphaTest>0||g.map&&g.alphaTest>0||g.alphaToCoverage===!0){const L=P.uuid,N=g.uuid;let T=l[L];T===void 0&&(T={},l[L]=T);let I=T[N];I===void 0&&(I=P.clone(),T[N]=I,g.addEventListener("dispose",R)),P=I}if(P.visible=g.visible,P.wireframe=g.wireframe,D===kn?P.side=g.shadowSide!==null?g.shadowSide:g.side:P.side=g.shadowSide!==null?g.shadowSide:p[g.side],P.alphaMap=g.alphaMap,P.alphaTest=g.alphaToCoverage===!0?.5:g.alphaTest,P.map=g.map,P.clipShadows=g.clipShadows,P.clippingPlanes=g.clippingPlanes,P.clipIntersection=g.clipIntersection,P.displacementMap=g.displacementMap,P.displacementScale=g.displacementScale,P.displacementBias=g.displacementBias,P.wireframeLinewidth=g.wireframeLinewidth,P.linewidth=g.linewidth,x.isPointLight===!0&&P.isMeshDistanceMaterial===!0){const L=n.properties.get(P);L.light=x}return P}function b(w,g,x,D,P,E){if(w.visible===!1)return;if(w.layers.test(P)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&E===kn)&&(!w.frustumCulled||w.intersectsFrustum(i))){w.modelViewMatrix.multiplyMatrices(x.matrixWorldInverse,w.matrixWorld);const T=e.update(w),I=w.material;if(Array.isArray(I)){const O=T.groups;for(let G=0,ee=O.length;G<ee;G++){const z=O[G],q=I[z.materialIndex];if(q&&q.visible){const j=C(w,q,D,E);w.onBeforeShadow(n,w,g,x,T,j,z),n.renderBufferDirect(x,null,T,j,w,z),w.onAfterShadow(n,w,g,x,T,j,z)}}}else if(I.visible){const O=C(w,I,D,E);w.onBeforeShadow(n,w,g,x,T,O,null),n.renderBufferDirect(x,null,T,O,w,null),w.onAfterShadow(n,w,g,x,T,O,null)}}const N=w.children;for(let T=0,I=N.length;T<I;T++)b(N[T],g,x,D,P,E)}function R(w){w.target.removeEventListener("dispose",R);for(const x in l){const D=l[x],P=w.target.uuid;P in D&&(D[P].dispose(),delete D[P])}}}function tg(n,e){function t(){let F=!1;const $=new _t;let X=null;const he=new _t(0,0,0,0);return{setMask:function(ne){X!==ne&&!F&&(n.colorMask(ne,ne,ne,ne),X=ne)},setLocked:function(ne){F=ne},setClear:function(ne,ue,Ce,Ve,le){le===!0&&(ne*=Ve,ue*=Ve,Ce*=Ve),$.set(ne,ue,Ce,Ve),he.equals($)===!1&&(n.clearColor(ne,ue,Ce,Ve),he.copy($))},reset:function(){F=!1,X=null,he.set(-1,0,0,0)}}}function i(){let F=!1,$=!1,X=null,he=null,ne=null;return{setReversed:function(ue){if($!==ue){const Ce=e.get("EXT_clip_control");ue?Ce.clipControlEXT(Ce.LOWER_LEFT_EXT,Ce.ZERO_TO_ONE_EXT):Ce.clipControlEXT(Ce.LOWER_LEFT_EXT,Ce.NEGATIVE_ONE_TO_ONE_EXT),$=ue;const Ve=ne;ne=null,this.setClear(Ve)}},getReversed:function(){return $},setTest:function(ue){ue?de(n.DEPTH_TEST):ie(n.DEPTH_TEST)},setMask:function(ue){X!==ue&&!F&&(n.depthMask(ue),X=ue)},setFunc:function(ue){if($&&(ue=ad[ue]),he!==ue){switch(ue){case Hs:n.depthFunc(n.NEVER);break;case Vs:n.depthFunc(n.ALWAYS);break;case Ws:n.depthFunc(n.LESS);break;case Zn:n.depthFunc(n.LEQUAL);break;case Xs:n.depthFunc(n.EQUAL);break;case qs:n.depthFunc(n.GEQUAL);break;case Ys:n.depthFunc(n.GREATER);break;case Ks:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}he=ue}},setLocked:function(ue){F=ue},setClear:function(ue){ne!==ue&&(ne=ue,$&&(ue=1-ue),n.clearDepth(ue))},reset:function(){F=!1,X=null,he=null,ne=null,$=!1}}}function r(){let F=!1,$=null,X=null,he=null,ne=null,ue=null,Ce=null,Ve=null,le=null;return{setTest:function(Te){F||(Te?de(n.STENCIL_TEST):ie(n.STENCIL_TEST))},setMask:function(Te){$!==Te&&!F&&(n.stencilMask(Te),$=Te)},setFunc:function(Te,Fe,_e){(X!==Te||he!==Fe||ne!==_e)&&(n.stencilFunc(Te,Fe,_e),X=Te,he=Fe,ne=_e)},setOp:function(Te,Fe,_e){(ue!==Te||Ce!==Fe||Ve!==_e)&&(n.stencilOp(Te,Fe,_e),ue=Te,Ce=Fe,Ve=_e)},setLocked:function(Te){F=Te},setClear:function(Te){le!==Te&&(n.clearStencil(Te),le=Te)},reset:function(){F=!1,$=null,X=null,he=null,ne=null,ue=null,Ce=null,Ve=null,le=null}}}const s=new t,a=new i,o=new r;let c={};const l=new WeakMap;let d={},p={},h={},u=new WeakMap,_=[],S=null,m=!1,f=null,y=null,C=null,b=null,R=null,w=null,g=null,x=new Ue(0,0,0),D=0,P=!1,E=null,L=null,N=null,T=null,I=null;const O=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let G=!1,ee=0;const z=n.getParameter(n.VERSION);z.indexOf("WebGL")!==-1?(ee=parseFloat(/^WebGL (\d)/.exec(z)[1]),G=ee>=1):z.indexOf("OpenGL ES")!==-1&&(ee=parseFloat(/^OpenGL ES (\d)/.exec(z)[1]),G=ee>=2);let q=null,j={};const se=n.getParameter(n.SCISSOR_BOX),Se=n.getParameter(n.VIEWPORT),Y=new _t().fromArray(se),ae=new _t().fromArray(Se);function pe(F,$,X,he){const ne=new Uint8Array(4),ue=n.createTexture();n.bindTexture(F,ue),n.texParameteri(F,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(F,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Ce=0;Ce<X;Ce++)F===n.TEXTURE_3D||F===n.TEXTURE_2D_ARRAY?n.texImage3D($,0,n.RGBA,1,1,he,0,n.RGBA,n.UNSIGNED_BYTE,ne):n.texImage2D($+Ce,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,ne);return ue}const xe={};xe[n.TEXTURE_2D]=pe(n.TEXTURE_2D,n.TEXTURE_2D,1),xe[n.TEXTURE_CUBE_MAP]=pe(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),xe[n.TEXTURE_2D_ARRAY]=pe(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),xe[n.TEXTURE_3D]=pe(n.TEXTURE_3D,n.TEXTURE_3D,1,1),s.setClear(0,0,0,1),a.setClear(1),o.setClear(0),de(n.DEPTH_TEST),a.setFunc(Zn),it(!1),Je(go),de(n.CULL_FACE),$e(kt);function de(F){d[F]!==!0&&(n.enable(F),d[F]=!0)}function ie(F){d[F]!==!1&&(n.disable(F),d[F]=!1)}function De(F,$){return h[F]!==$?(n.bindFramebuffer(F,$),h[F]=$,F===n.DRAW_FRAMEBUFFER&&(h[n.FRAMEBUFFER]=$),F===n.FRAMEBUFFER&&(h[n.DRAW_FRAMEBUFFER]=$),!0):!1}function Me(F,$){let X=_,he=!1;if(F){X=u.get($),X===void 0&&(X=[],u.set($,X));const ne=F.textures;if(X.length!==ne.length||X[0]!==n.COLOR_ATTACHMENT0){for(let ue=0,Ce=ne.length;ue<Ce;ue++)X[ue]=n.COLOR_ATTACHMENT0+ue;X.length=ne.length,he=!0}}else X[0]!==n.BACK&&(X[0]=n.BACK,he=!0);he&&n.drawBuffers(X)}function Ne(F){return S!==F?(n.useProgram(F),S=F,!0):!1}const Ie={[fi]:n.FUNC_ADD,[Lc]:n.FUNC_SUBTRACT,[Dc]:n.FUNC_REVERSE_SUBTRACT};Ie[Fc]=n.MIN,Ie[Nc]=n.MAX;const be={[zn]:n.ZERO,[Ic]:n.ONE,[Uc]:n.SRC_COLOR,[Ll]:n.SRC_ALPHA,[kc]:n.SRC_ALPHA_SATURATE,[zs]:n.DST_COLOR,[ks]:n.DST_ALPHA,[Oc]:n.ONE_MINUS_SRC_COLOR,[Dl]:n.ONE_MINUS_SRC_ALPHA,[Gc]:n.ONE_MINUS_DST_COLOR,[Bc]:n.ONE_MINUS_DST_ALPHA,[zc]:n.CONSTANT_COLOR,[Hc]:n.ONE_MINUS_CONSTANT_COLOR,[Vc]:n.CONSTANT_ALPHA,[Wc]:n.ONE_MINUS_CONSTANT_ALPHA};function $e(F,$,X,he,ne,ue,Ce,Ve,le,Te){if(F===kt){m===!0&&(ie(n.BLEND),m=!1);return}if(m===!1&&(de(n.BLEND),m=!0),F!==Cl){if(F!==f||Te!==P){if((y!==fi||R!==fi)&&(n.blendEquation(n.FUNC_ADD),y=fi,R=fi),Te)switch(F){case Xn:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case _o:n.blendFunc(n.ONE,n.ONE);break;case vo:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case So:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:tt("WebGLState: Invalid blending: ",F);break}else switch(F){case Xn:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case _o:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case vo:tt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case So:tt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:tt("WebGLState: Invalid blending: ",F);break}C=null,b=null,w=null,g=null,x.set(0,0,0),D=0,f=F,P=Te}return}ne=ne||$,ue=ue||X,Ce=Ce||he,($!==y||ne!==R)&&(n.blendEquationSeparate(Ie[$],Ie[ne]),y=$,R=ne),(X!==C||he!==b||ue!==w||Ce!==g)&&(n.blendFuncSeparate(be[X],be[he],be[ue],be[Ce]),C=X,b=he,w=ue,g=Ce),(Ve.equals(x)===!1||le!==D)&&(n.blendColor(Ve.r,Ve.g,Ve.b,le),x.copy(Ve),D=le),f=F,P=!1}function He(F,$){F.side===yi?ie(n.CULL_FACE):de(n.CULL_FACE);let X=F.side===zt;$&&(X=!X),it(X),F.blending===Xn&&F.transparent===!1?$e(kt):$e(F.blending,F.blendEquation,F.blendSrc,F.blendDst,F.blendEquationAlpha,F.blendSrcAlpha,F.blendDstAlpha,F.blendColor,F.blendAlpha,F.premultipliedAlpha),a.setFunc(F.depthFunc),a.setTest(F.depthTest),a.setMask(F.depthWrite),s.setMask(F.colorWrite);const he=F.stencilWrite;o.setTest(he),he&&(o.setMask(F.stencilWriteMask),o.setFunc(F.stencilFunc,F.stencilRef,F.stencilFuncMask),o.setOp(F.stencilFail,F.stencilZFail,F.stencilZPass)),ot(F.polygonOffset,F.polygonOffsetFactor,F.polygonOffsetUnits),F.alphaToCoverage===!0?de(n.SAMPLE_ALPHA_TO_COVERAGE):ie(n.SAMPLE_ALPHA_TO_COVERAGE)}function it(F){E!==F&&(F?n.frontFace(n.CW):n.frontFace(n.CCW),E=F)}function Je(F){F!==Rc?(de(n.CULL_FACE),F!==L&&(F===go?n.cullFace(n.BACK):F===Pc?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):ie(n.CULL_FACE),L=F}function ut(F){F!==N&&(G&&n.lineWidth(F),N=F)}function ot(F,$,X){F?(de(n.POLYGON_OFFSET_FILL),(T!==$||I!==X)&&(T=$,I=X,a.getReversed()&&($=-$,X=-X),n.polygonOffset($,X))):ie(n.POLYGON_OFFSET_FILL)}function pt(F){F?de(n.SCISSOR_TEST):ie(n.SCISSOR_TEST)}function mt(F){F===void 0&&(F=n.TEXTURE0+O-1),q!==F&&(n.activeTexture(F),q=F)}function dt(F,$,X){X===void 0&&(q===null?X=n.TEXTURE0+O-1:X=q);let he=j[X];he===void 0&&(he={type:void 0,texture:void 0},j[X]=he),(he.type!==F||he.texture!==$)&&(q!==X&&(n.activeTexture(X),q=X),n.bindTexture(F,$||xe[F]),he.type=F,he.texture=$)}function B(){const F=j[q];F!==void 0&&F.type!==void 0&&(n.bindTexture(F.type,null),F.type=void 0,F.texture=void 0)}function ft(){try{n.compressedTexImage2D(...arguments)}catch(F){tt("WebGLState:",F)}}function Qe(){try{n.compressedTexImage3D(...arguments)}catch(F){tt("WebGLState:",F)}}function je(){try{n.texSubImage2D(...arguments)}catch(F){tt("WebGLState:",F)}}function fe(){try{n.texSubImage3D(...arguments)}catch(F){tt("WebGLState:",F)}}function Ge(){try{n.compressedTexSubImage2D(...arguments)}catch(F){tt("WebGLState:",F)}}function Ee(){try{n.compressedTexSubImage3D(...arguments)}catch(F){tt("WebGLState:",F)}}function we(){try{n.texStorage2D(...arguments)}catch(F){tt("WebGLState:",F)}}function A(){try{n.texStorage3D(...arguments)}catch(F){tt("WebGLState:",F)}}function v(){try{n.texImage2D(...arguments)}catch(F){tt("WebGLState:",F)}}function k(){try{n.texImage3D(...arguments)}catch(F){tt("WebGLState:",F)}}function te(F){return p[F]!==void 0?p[F]:n.getParameter(F)}function Q(F,$){p[F]!==$&&(n.pixelStorei(F,$),p[F]=$)}function re(F){Y.equals(F)===!1&&(n.scissor(F.x,F.y,F.z,F.w),Y.copy(F))}function ce(F){ae.equals(F)===!1&&(n.viewport(F.x,F.y,F.z,F.w),ae.copy(F))}function Z(F,$){let X=l.get($);X===void 0&&(X=new WeakMap,l.set($,X));let he=X.get(F);he===void 0&&(he=n.getUniformBlockIndex($,F.name),n.uniformBlockBinding($,he,he),X.set(F,he))}function J(F,$,X){const ne=l.get($).get(F);c[ne]!==X&&(n.bindBufferBase(n.UNIFORM_BUFFER,ne,X),c[ne]=X)}function oe(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),a.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),d={},p={},q=null,j={},h={},c={},u=new WeakMap,_=[],S=null,m=!1,f=null,y=null,C=null,b=null,R=null,w=null,g=null,x=new Ue(0,0,0),D=0,P=!1,E=null,L=null,N=null,T=null,I=null,Y.set(0,0,n.canvas.width,n.canvas.height),ae.set(0,0,n.canvas.width,n.canvas.height),s.reset(),a.reset(),o.reset()}return{buffers:{color:s,depth:a,stencil:o},enable:de,disable:ie,bindFramebuffer:De,drawBuffers:Me,useProgram:Ne,setBlending:$e,setMaterial:He,setFlipSided:it,setCullFace:Je,setLineWidth:ut,setPolygonOffset:ot,setScissorTest:pt,activeTexture:mt,bindTexture:dt,unbindTexture:B,compressedTexImage2D:ft,compressedTexImage3D:Qe,texImage2D:v,texImage3D:k,pixelStorei:Q,getParameter:te,updateUBOMapping:Z,uniformBlockBinding:J,texStorage2D:we,texStorage3D:A,texSubImage2D:je,texSubImage3D:fe,compressedTexSubImage2D:Ge,compressedTexSubImage3D:Ee,scissor:re,viewport:ce,reset:oe}}function ig(n,e,t,i,r,s,a){const o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new Be,d=new WeakMap,p=new Set;let h;const u=new WeakMap,_=new Set,S=new FinalizationRegistry(A=>_.delete(A));let m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function f(A,v){return m?new OffscreenCanvas(A,v):$r("canvas")}function y(A,v,k){let te=1;const Q=we(A);if((Q.width>k||Q.height>k)&&(te=k/Math.max(Q.width,Q.height)),te<1)if(typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&A instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&A instanceof ImageBitmap||typeof VideoFrame<"u"&&A instanceof VideoFrame){const re=Math.floor(te*Q.width),ce=Math.floor(te*Q.height);h===void 0&&(h=f(re,ce));const Z=v?f(re,ce):h;return Z.width=re,Z.height=ce,Z.getContext("2d").drawImage(A,0,0,re,ce),Oe("WebGLRenderer: Texture has been resized from ("+Q.width+"x"+Q.height+") to ("+re+"x"+ce+")."),Z}else return"data"in A&&Oe("WebGLRenderer: Image in DataTexture is too big ("+Q.width+"x"+Q.height+")."),A;return A}function C(A){return A.generateMipmaps}function b(A){n.generateMipmap(A)}function R(A){return A.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:A.isWebGL3DRenderTarget?n.TEXTURE_3D:A.isWebGLArrayRenderTarget||A.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function w(A,v,k,te,Q,re=!1){if(A!==null){if(n[A]!==void 0)return n[A];Oe("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+A+"'")}let ce;te&&(ce=e.get("EXT_texture_norm16"),ce||Oe("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let Z=v;if(v===n.RED&&(k===n.FLOAT&&(Z=n.R32F),k===n.HALF_FLOAT&&(Z=n.R16F),k===n.UNSIGNED_BYTE&&(Z=n.R8),k===n.UNSIGNED_SHORT&&ce&&(Z=ce.R16_EXT),k===n.SHORT&&ce&&(Z=ce.R16_SNORM_EXT)),v===n.RED_INTEGER&&(k===n.UNSIGNED_BYTE&&(Z=n.R8UI),k===n.UNSIGNED_SHORT&&(Z=n.R16UI),k===n.UNSIGNED_INT&&(Z=n.R32UI),k===n.BYTE&&(Z=n.R8I),k===n.SHORT&&(Z=n.R16I),k===n.INT&&(Z=n.R32I)),v===n.RG&&(k===n.FLOAT&&(Z=n.RG32F),k===n.HALF_FLOAT&&(Z=n.RG16F),k===n.UNSIGNED_BYTE&&(Z=n.RG8),k===n.UNSIGNED_SHORT&&ce&&(Z=ce.RG16_EXT),k===n.SHORT&&ce&&(Z=ce.RG16_SNORM_EXT)),v===n.RG_INTEGER&&(k===n.UNSIGNED_BYTE&&(Z=n.RG8UI),k===n.UNSIGNED_SHORT&&(Z=n.RG16UI),k===n.UNSIGNED_INT&&(Z=n.RG32UI),k===n.BYTE&&(Z=n.RG8I),k===n.SHORT&&(Z=n.RG16I),k===n.INT&&(Z=n.RG32I)),v===n.RGB_INTEGER&&(k===n.UNSIGNED_BYTE&&(Z=n.RGB8UI),k===n.UNSIGNED_SHORT&&(Z=n.RGB16UI),k===n.UNSIGNED_INT&&(Z=n.RGB32UI),k===n.BYTE&&(Z=n.RGB8I),k===n.SHORT&&(Z=n.RGB16I),k===n.INT&&(Z=n.RGB32I)),v===n.RGBA_INTEGER&&(k===n.UNSIGNED_BYTE&&(Z=n.RGBA8UI),k===n.UNSIGNED_SHORT&&(Z=n.RGBA16UI),k===n.UNSIGNED_INT&&(Z=n.RGBA32UI),k===n.BYTE&&(Z=n.RGBA8I),k===n.SHORT&&(Z=n.RGBA16I),k===n.INT&&(Z=n.RGBA32I)),v===n.RGB&&(k===n.UNSIGNED_SHORT&&ce&&(Z=ce.RGB16_EXT),k===n.SHORT&&ce&&(Z=ce.RGB16_SNORM_EXT),k===n.UNSIGNED_INT_5_9_9_9_REV&&(Z=n.RGB9_E5),k===n.UNSIGNED_INT_10F_11F_11F_REV&&(Z=n.R11F_G11F_B10F)),v===n.RGBA){const J=re?Zr:Ze.getTransfer(Q);k===n.FLOAT&&(Z=n.RGBA32F),k===n.HALF_FLOAT&&(Z=n.RGBA16F),k===n.UNSIGNED_BYTE&&(Z=J===at?n.SRGB8_ALPHA8:n.RGBA8),k===n.UNSIGNED_SHORT&&ce&&(Z=ce.RGBA16_EXT),k===n.SHORT&&ce&&(Z=ce.RGBA16_SNORM_EXT),k===n.UNSIGNED_SHORT_4_4_4_4&&(Z=n.RGBA4),k===n.UNSIGNED_SHORT_5_5_5_1&&(Z=n.RGB5_A1)}return(Z===n.R16F||Z===n.R32F||Z===n.RG16F||Z===n.RG32F||Z===n.RGBA16F||Z===n.RGBA32F)&&e.get("EXT_color_buffer_float"),Z}function g(A,v){let k;return A?v===null||v===pi||v===ji?k=n.DEPTH24_STENCIL8:v===Zt?k=n.DEPTH32F_STENCIL8:v===Jn&&(k=n.DEPTH24_STENCIL8,Oe("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):v===null||v===pi||v===ji?k=n.DEPTH_COMPONENT24:v===Zt?k=n.DEPTH_COMPONENT32F:v===Jn&&(k=n.DEPTH_COMPONENT16),k}function x(A,v){return C(A)===!0||A.isFramebufferTexture&&A.minFilter!==bt&&A.minFilter!==yt?Math.log2(Math.max(v.width,v.height))+1:A.mipmaps.length>0?A.mipmaps.length:A.isCompressedTexture&&Array.isArray(A.image)?v.mipmaps.length:1}function D(A){const v=new WeakRef(A);i.get(A).__ref=v,_.add(v),S.register(A,v,v)}function P(A){const v=i.get(A).__ref;v!==void 0&&(_.delete(v),S.unregister(v))}function E(A){N(A.target)}function L(A){T(A.target)}function N(A){A.removeEventListener("dispose",E),P(A),O(A),A.isVideoTexture&&d.delete(A),A.isHTMLTexture&&p.delete(A)}function T(A){A.removeEventListener("dispose",L),P(A),ee(A)}function I(){for(const A of _){const v=A.deref();v!==void 0&&(v.isRenderTarget===!0?T(v):N(v))}_.clear(),p.clear()}function O(A){const v=i.get(A);if(v.__webglInit===void 0)return;const k=A.source,te=u.get(k);if(te){const Q=te[v.__cacheKey];Q.usedTimes--,Q.usedTimes===0&&G(A),Object.keys(te).length===0&&u.delete(k)}i.remove(A)}function G(A){const v=i.get(A);n.deleteTexture(v.__webglTexture);const k=A.source,te=u.get(k);delete te[v.__cacheKey],a.memory.textures--}function ee(A){const v=i.get(A);v.__depthDisposeCallback&&v.__depthDisposeCallback();const k=A.depthTexture;if(k&&k.renderTarget===A&&N(k),A.isWebGLCubeRenderTarget)for(let Q=0;Q<6;Q++){if(Array.isArray(v.__webglFramebuffer[Q]))for(let re=0;re<v.__webglFramebuffer[Q].length;re++)n.deleteFramebuffer(v.__webglFramebuffer[Q][re]);else n.deleteFramebuffer(v.__webglFramebuffer[Q]);v.__webglDepthbuffer&&n.deleteRenderbuffer(v.__webglDepthbuffer[Q])}else{if(Array.isArray(v.__webglFramebuffer))for(let Q=0;Q<v.__webglFramebuffer.length;Q++)n.deleteFramebuffer(v.__webglFramebuffer[Q]);else n.deleteFramebuffer(v.__webglFramebuffer);if(v.__webglDepthbuffer&&n.deleteRenderbuffer(v.__webglDepthbuffer),v.__webglMultisampledFramebuffer&&n.deleteFramebuffer(v.__webglMultisampledFramebuffer),v.__webglColorRenderbuffer)for(let Q=0;Q<v.__webglColorRenderbuffer.length;Q++)v.__webglColorRenderbuffer[Q]&&n.deleteRenderbuffer(v.__webglColorRenderbuffer[Q]);v.__webglDepthRenderbuffer&&n.deleteRenderbuffer(v.__webglDepthRenderbuffer)}const te=A.textures;for(let Q=0,re=te.length;Q<re;Q++){const ce=i.get(te[Q]);ce.__webglTexture&&(n.deleteTexture(ce.__webglTexture),a.memory.textures--),i.remove(te[Q])}i.remove(A)}let z=0;function q(){z=0}function j(){return z}function se(A){z=A}function Se(){const A=z;return A>=r.maxTextures&&Oe("WebGLTextures: Trying to use "+(A+1)+" texture units while this GPU supports only "+r.maxTextures),z+=1,A}function Y(A){const v=[];return v.push(A.wrapS),v.push(A.wrapT),v.push(A.wrapR||0),v.push(A.magFilter),v.push(A.minFilter),v.push(A.anisotropy),v.push(A.internalFormat),v.push(A.format),v.push(A.type),v.push(A.generateMipmaps),v.push(A.mipmapsAutoUpdate),v.push(A.premultiplyAlpha),v.push(A.flipY),v.push(A.unpackAlignment),v.push(A.colorSpace),v.join()}function ae(A,v){const k=i.get(A);if(A.isVideoTexture&&Ge(A),A.isRenderTargetTexture===!1&&A.isExternalTexture!==!0&&A.version>0&&k.__version!==A.version){const te=A.image;if(te===null)Oe("WebGLRenderer: Texture marked for update but no image data found.");else if(te.complete===!1)Oe("WebGLRenderer: Texture marked for update but image is incomplete");else{He(k,A,v);return}}else A.isExternalTexture&&(k.__webglTexture=A.sourceTexture?A.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,k.__webglTexture,n.TEXTURE0+v)}function pe(A,v){const k=i.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&k.__version!==A.version){He(k,A,v);return}else A.isExternalTexture&&(k.__webglTexture=A.sourceTexture?A.sourceTexture:null);t.bindTexture(n.TEXTURE_2D_ARRAY,k.__webglTexture,n.TEXTURE0+v)}function xe(A,v){const k=i.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&k.__version!==A.version){He(k,A,v);return}t.bindTexture(n.TEXTURE_3D,k.__webglTexture,n.TEXTURE0+v)}function de(A,v){const k=i.get(A);if(A.version>0&&k.__version!==A.version){it(k,A,v);return}t.bindTexture(n.TEXTURE_CUBE_MAP,k.__webglTexture,n.TEXTURE0+v)}const ie={[Ji]:n.REPEAT,[ai]:n.CLAMP_TO_EDGE,[Zs]:n.MIRRORED_REPEAT},De={[bt]:n.NEAREST,[Yc]:n.NEAREST_MIPMAP_NEAREST,[or]:n.NEAREST_MIPMAP_LINEAR,[yt]:n.LINEAR,[os]:n.LINEAR_MIPMAP_NEAREST,[Ti]:n.LINEAR_MIPMAP_LINEAR},Me={[Jc]:n.NEVER,[Hl]:n.ALWAYS,[jc]:n.LESS,[kl]:n.LEQUAL,[Qc]:n.EQUAL,[zl]:n.GEQUAL,[ed]:n.GREATER,[td]:n.NOTEQUAL};function Ne(A,v){if(v.type===Zt&&e.has("OES_texture_float_linear")===!1&&(v.magFilter===yt||v.magFilter===os||v.magFilter===or||v.magFilter===Ti||v.minFilter===yt||v.minFilter===os||v.minFilter===or||v.minFilter===Ti)&&Oe("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(A,n.TEXTURE_WRAP_S,ie[v.wrapS]),n.texParameteri(A,n.TEXTURE_WRAP_T,ie[v.wrapT]),(A===n.TEXTURE_3D||A===n.TEXTURE_2D_ARRAY)&&n.texParameteri(A,n.TEXTURE_WRAP_R,ie[v.wrapR]),n.texParameteri(A,n.TEXTURE_MAG_FILTER,De[v.magFilter]),n.texParameteri(A,n.TEXTURE_MIN_FILTER,De[v.minFilter]),v.compareFunction&&(n.texParameteri(A,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(A,n.TEXTURE_COMPARE_FUNC,Me[v.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(v.magFilter===bt||v.minFilter!==or&&v.minFilter!==Ti||v.type===Zt&&e.has("OES_texture_float_linear")===!1)return;if(v.anisotropy>1||i.get(v).__currentAnisotropy){const k=e.get("EXT_texture_filter_anisotropic");n.texParameterf(A,k.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(v.anisotropy,r.getMaxAnisotropy())),i.get(v).__currentAnisotropy=v.anisotropy}}}function Ie(A,v){let k=!1;A.__webglInit===void 0&&(A.__webglInit=!0,v.addEventListener("dispose",E),D(v));const te=v.source;let Q=u.get(te);Q===void 0&&(Q={},u.set(te,Q));const re=Y(v);if(re!==A.__cacheKey){Q[re]===void 0&&(Q[re]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,k=!0),Q[re].usedTimes++;const ce=Q[A.__cacheKey];ce!==void 0&&(Q[A.__cacheKey].usedTimes--,ce.usedTimes===0&&G(v)),A.__cacheKey=re,A.__webglTexture=Q[re].texture}return k}function be(A,v,k){return Math.floor(Math.floor(A/k)/v)}function $e(A,v,k,te){const re=A.updateRanges;if(re.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,v.width,v.height,k,te,v.data);else{re.sort((F,$)=>F.start-$.start);let ce=0;for(let F=1;F<re.length;F++){const $=re[ce],X=re[F],he=$.start+$.count,ne=be(X.start,v.width,4),ue=be($.start,v.width,4);X.start<=he+1&&ne===ue&&be(X.start+X.count-1,v.width,4)===ne?$.count=Math.max($.count,X.start+X.count-$.start):(++ce,re[ce]=X)}re.length=ce+1;const Z=t.getParameter(n.UNPACK_ROW_LENGTH),J=t.getParameter(n.UNPACK_SKIP_PIXELS),oe=t.getParameter(n.UNPACK_SKIP_ROWS);t.pixelStorei(n.UNPACK_ROW_LENGTH,v.width);for(let F=0,$=re.length;F<$;F++){const X=re[F],he=Math.floor(X.start/4),ne=Math.ceil(X.count/4),ue=he%v.width,Ce=Math.floor(he/v.width),Ve=ne,le=1;t.pixelStorei(n.UNPACK_SKIP_PIXELS,ue),t.pixelStorei(n.UNPACK_SKIP_ROWS,Ce),t.texSubImage2D(n.TEXTURE_2D,0,ue,Ce,Ve,le,k,te,v.data)}A.clearUpdateRanges(),t.pixelStorei(n.UNPACK_ROW_LENGTH,Z),t.pixelStorei(n.UNPACK_SKIP_PIXELS,J),t.pixelStorei(n.UNPACK_SKIP_ROWS,oe)}}function He(A,v,k){let te=n.TEXTURE_2D;(v.isDataArrayTexture||v.isCompressedArrayTexture)&&(te=n.TEXTURE_2D_ARRAY),v.isData3DTexture&&(te=n.TEXTURE_3D);const Q=Ie(A,v),re=v.source;t.bindTexture(te,A.__webglTexture,n.TEXTURE0+k);const ce=i.get(re);if(re.version!==ce.__version||Q===!0){if(t.activeTexture(n.TEXTURE0+k),(typeof ImageBitmap<"u"&&v.image instanceof ImageBitmap)===!1){const le=Ze.getPrimaries(Ze.workingColorSpace),Te=v.colorSpace===Ui?null:Ze.getPrimaries(v.colorSpace),Fe=v.colorSpace===Ui||le===Te?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,v.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Fe)}t.pixelStorei(n.UNPACK_ALIGNMENT,v.unpackAlignment);let J=y(v.image,!1,r.maxTextureSize);J=Ee(v,J);const oe=s.convert(v.format,v.colorSpace),F=s.convert(v.type);let $=w(v.internalFormat,oe,F,v.normalized,v.colorSpace,v.isVideoTexture);Ne(te,v);let X;const he=v.mipmaps,ne=v.isVideoTexture!==!0,ue=ce.__version===void 0||Q===!0,Ce=re.dataReady,Ve=x(v,J);if(v.isDepthTexture)$=g(v.format===wi,v.type),ue&&(ne?t.texStorage2D(n.TEXTURE_2D,1,$,J.width,J.height):t.texImage2D(n.TEXTURE_2D,0,$,J.width,J.height,0,oe,F,null));else if(v.isDataTexture)if(he.length>0){ne&&ue&&t.texStorage2D(n.TEXTURE_2D,Ve,$,he[0].width,he[0].height);for(let le=0,Te=he.length;le<Te;le++)X=he[le],ne?Ce&&t.texSubImage2D(n.TEXTURE_2D,le,0,0,X.width,X.height,oe,F,X.data):t.texImage2D(n.TEXTURE_2D,le,$,X.width,X.height,0,oe,F,X.data);v.generateMipmaps=!1}else ne?(ue&&t.texStorage2D(n.TEXTURE_2D,Ve,$,J.width,J.height),Ce&&$e(v,J,oe,F)):t.texImage2D(n.TEXTURE_2D,0,$,J.width,J.height,0,oe,F,J.data);else if(v.isCompressedTexture)if(v.isCompressedArrayTexture){ne&&ue&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Ve,$,he[0].width,he[0].height,J.depth);for(let le=0,Te=he.length;le<Te;le++)if(X=he[le],v.format!==oi)if(oe!==null)if(ne){if(Ce)if(v.layerUpdates.size>0){const Fe=Qo(X.width,X.height,v.format,v.type);for(const _e of v.layerUpdates){const qe=X.data.subarray(_e*Fe/X.data.BYTES_PER_ELEMENT,(_e+1)*Fe/X.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,le,0,0,_e,X.width,X.height,1,oe,qe)}}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,le,0,0,0,X.width,X.height,J.depth,oe,X.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,le,$,X.width,X.height,J.depth,0,X.data,0,0);else Oe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ne?Ce&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,le,0,0,0,X.width,X.height,J.depth,oe,F,X.data):t.texImage3D(n.TEXTURE_2D_ARRAY,le,$,X.width,X.height,J.depth,0,oe,F,X.data);v.layerUpdates.size>0&&v.clearLayerUpdates()}else{ne&&ue&&t.texStorage2D(n.TEXTURE_2D,Ve,$,he[0].width,he[0].height);for(let le=0,Te=he.length;le<Te;le++)X=he[le],v.format!==oi?oe!==null?ne?Ce&&t.compressedTexSubImage2D(n.TEXTURE_2D,le,0,0,X.width,X.height,oe,X.data):t.compressedTexImage2D(n.TEXTURE_2D,le,$,X.width,X.height,0,X.data):Oe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ne?Ce&&t.texSubImage2D(n.TEXTURE_2D,le,0,0,X.width,X.height,oe,F,X.data):t.texImage2D(n.TEXTURE_2D,le,$,X.width,X.height,0,oe,F,X.data)}else if(v.isDataArrayTexture)if(ne){if(ue&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Ve,$,J.width,J.height,J.depth),Ce)if(v.layerUpdates.size>0){const le=Qo(J.width,J.height,v.format,v.type);for(const Te of v.layerUpdates){const Fe=J.data.subarray(Te*le/J.data.BYTES_PER_ELEMENT,(Te+1)*le/J.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,Te,J.width,J.height,1,oe,F,Fe)}v.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,J.width,J.height,J.depth,oe,F,J.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,$,J.width,J.height,J.depth,0,oe,F,J.data);else if(v.isData3DTexture)ne?(ue&&t.texStorage3D(n.TEXTURE_3D,Ve,$,J.width,J.height,J.depth),Ce&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,J.width,J.height,J.depth,oe,F,J.data)):t.texImage3D(n.TEXTURE_3D,0,$,J.width,J.height,J.depth,0,oe,F,J.data);else if(v.isFramebufferTexture){if(ue)if(ne)t.texStorage2D(n.TEXTURE_2D,Ve,$,J.width,J.height);else{let le=J.width,Te=J.height;for(let Fe=0;Fe<Ve;Fe++)t.texImage2D(n.TEXTURE_2D,Fe,$,le,Te,0,oe,F,null),le>>=1,Te>>=1}}else if(v.isHTMLTexture){if("texElementImage2D"in n){const le=n.canvas;if(le.hasAttribute("layoutsubtree")||le.setAttribute("layoutsubtree","true"),J.parentNode!==le){le.appendChild(J),p.add(v),le.onpaint=Te=>{const Fe=Te.changedElements;for(const _e of p)Fe.includes(_e.image)&&(_e.needsUpdate=!0)},le.requestPaint();return}if(n.texElementImage2D.length===3)n.texElementImage2D(n.TEXTURE_2D,n.RGBA8,J);else{const Fe=n.RGBA,_e=n.RGBA,qe=n.UNSIGNED_BYTE;n.texElementImage2D(n.TEXTURE_2D,0,Fe,_e,qe,J)}n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(he.length>0){if(ne&&ue){const le=we(he[0]);t.texStorage2D(n.TEXTURE_2D,Ve,$,le.width,le.height)}for(let le=0,Te=he.length;le<Te;le++)X=he[le],ne?Ce&&t.texSubImage2D(n.TEXTURE_2D,le,0,0,oe,F,X):t.texImage2D(n.TEXTURE_2D,le,$,oe,F,X);v.generateMipmaps=!1}else if(ne){if(ue){const le=we(J);t.texStorage2D(n.TEXTURE_2D,Ve,$,le.width,le.height)}Ce&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,oe,F,J)}else t.texImage2D(n.TEXTURE_2D,0,$,oe,F,J);C(v)&&v.mipmapsAutoUpdate===!0&&b(te),ce.__version=re.version,v.onUpdate&&v.onUpdate(v)}A.__version=v.version}function it(A,v,k){if(v.image.length!==6)return;const te=Ie(A,v),Q=v.source;t.bindTexture(n.TEXTURE_CUBE_MAP,A.__webglTexture,n.TEXTURE0+k);const re=i.get(Q);if(Q.version!==re.__version||te===!0){t.activeTexture(n.TEXTURE0+k);const ce=Ze.getPrimaries(Ze.workingColorSpace),Z=v.colorSpace===Ui?null:Ze.getPrimaries(v.colorSpace),J=v.colorSpace===Ui||ce===Z?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,v.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),t.pixelStorei(n.UNPACK_ALIGNMENT,v.unpackAlignment),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,J);const oe=v.isCompressedTexture||v.image[0].isCompressedTexture,F=v.image[0]&&v.image[0].isDataTexture,$=[];for(let _e=0;_e<6;_e++)!oe&&!F?$[_e]=y(v.image[_e],!0,r.maxCubemapSize):$[_e]=F?v.image[_e].image:v.image[_e],$[_e]=Ee(v,$[_e]);const X=$[0],he=s.convert(v.format,v.colorSpace),ne=s.convert(v.type);let ue=w(v.internalFormat,he,ne,v.normalized,v.colorSpace);const Ce=v.isVideoTexture!==!0,Ve=re.__version===void 0||te===!0,le=Q.dataReady;let Te=x(v,X);Ne(n.TEXTURE_CUBE_MAP,v);let Fe;if(v.isDepthTexture){if(ue=g(v.format===wi,v.type),Ve)if(Ce)t.texStorage2D(n.TEXTURE_CUBE_MAP,1,ue,X.width,X.height);else for(let _e=0;_e<6;_e++)t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_e,0,ue,X.width,X.height,0,he,ne,null)}else if(oe){Ce&&Ve&&t.texStorage2D(n.TEXTURE_CUBE_MAP,Te,ue,X.width,X.height);for(let _e=0;_e<6;_e++){Fe=$[_e].mipmaps;for(let qe=0;qe<Fe.length;qe++){const gt=Fe[qe];v.format!==oi?he!==null?Ce?le&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_e,qe,0,0,gt.width,gt.height,he,gt.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_e,qe,ue,gt.width,gt.height,0,gt.data):Oe("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ce?le&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_e,qe,0,0,gt.width,gt.height,he,ne,gt.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_e,qe,ue,gt.width,gt.height,0,he,ne,gt.data)}}}else{if(Fe=v.mipmaps,Ce&&Ve){Fe.length>0&&Te++;const _e=we($[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,Te,ue,_e.width,_e.height)}for(let _e=0;_e<6;_e++)if(F){Ce?le&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_e,0,0,0,$[_e].width,$[_e].height,he,ne,$[_e].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_e,0,ue,$[_e].width,$[_e].height,0,he,ne,$[_e].data);for(let qe=0;qe<Fe.length;qe++){const Qt=Fe[qe].image[_e].image;Ce?le&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_e,qe+1,0,0,Qt.width,Qt.height,he,ne,Qt.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_e,qe+1,ue,Qt.width,Qt.height,0,he,ne,Qt.data)}}else{Ce?le&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_e,0,0,0,he,ne,$[_e]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_e,0,ue,he,ne,$[_e]);for(let qe=0;qe<Fe.length;qe++){const gt=Fe[qe];Ce?le&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_e,qe+1,0,0,he,ne,gt.image[_e]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_e,qe+1,ue,he,ne,gt.image[_e])}}}C(v)&&v.mipmapsAutoUpdate===!0&&b(n.TEXTURE_CUBE_MAP),re.__version=Q.version,v.onUpdate&&v.onUpdate(v)}A.__version=v.version}function Je(A,v,k,te,Q,re){const ce=s.convert(k.format,k.colorSpace),Z=s.convert(k.type),J=w(k.internalFormat,ce,Z,k.normalized,k.colorSpace),oe=i.get(v),F=i.get(k);if(F.__renderTarget=v,!oe.__hasExternalTextures){const $=Math.max(1,v.width>>re),X=Math.max(1,v.height>>re);Q===n.TEXTURE_3D||Q===n.TEXTURE_2D_ARRAY?t.texImage3D(Q,re,J,$,X,v.depth,0,ce,Z,null):t.texImage2D(Q,re,J,$,X,0,ce,Z,null)}t.bindFramebuffer(n.FRAMEBUFFER,A),fe(v)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,te,Q,F.__webglTexture,0,je(v)):(Q===n.TEXTURE_2D||Q>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&Q<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,te,Q,F.__webglTexture,re),t.bindFramebuffer(n.FRAMEBUFFER,null)}function ut(A,v,k){if(n.bindRenderbuffer(n.RENDERBUFFER,A),v.depthBuffer){const te=v.depthTexture,Q=te&&te.isDepthTexture?te.type:null,re=g(v.stencilBuffer,Q),ce=v.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;fe(v)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,je(v),re,v.width,v.height):k?n.renderbufferStorageMultisample(n.RENDERBUFFER,je(v),re,v.width,v.height):n.renderbufferStorage(n.RENDERBUFFER,re,v.width,v.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,ce,n.RENDERBUFFER,A)}else{const te=v.textures;for(let Q=0;Q<te.length;Q++){const re=te[Q],ce=s.convert(re.format,re.colorSpace),Z=s.convert(re.type),J=w(re.internalFormat,ce,Z,re.normalized,re.colorSpace);fe(v)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,je(v),J,v.width,v.height):k?n.renderbufferStorageMultisample(n.RENDERBUFFER,je(v),J,v.width,v.height):n.renderbufferStorage(n.RENDERBUFFER,J,v.width,v.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function ot(A,v,k){const te=v.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(n.FRAMEBUFFER,A),!(v.depthTexture&&v.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");const Q=i.get(v.depthTexture);Q.__renderTarget=v;const re=te?v.depthTexture.image[0]:v.depthTexture.image;(!Q.__webglTexture||re.width!==v.width||re.height!==v.height)&&(re.width=v.width,re.height=v.height,v.depthTexture.needsUpdate=!0),te?de(v.depthTexture,0):ae(v.depthTexture,0);const ce=Q.__webglTexture,Z=je(v),J=te?n.TEXTURE_CUBE_MAP_POSITIVE_X+k:n.TEXTURE_2D,oe=v.depthTexture.format===wi?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(v.depthTexture.format===Gi)fe(v)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,oe,J,ce,0,Z):n.framebufferTexture2D(n.FRAMEBUFFER,oe,J,ce,0);else if(v.depthTexture.format===wi)fe(v)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,oe,J,ce,0,Z):n.framebufferTexture2D(n.FRAMEBUFFER,oe,J,ce,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function pt(A){const v=i.get(A),k=A.isWebGLCubeRenderTarget===!0;if(v.__boundDepthTexture!==A.depthTexture){const te=A.depthTexture;if(v.__depthDisposeCallback&&v.__depthDisposeCallback(),te){const Q=()=>{delete v.__boundDepthTexture,delete v.__depthDisposeCallback,te.removeEventListener("dispose",Q)};te.addEventListener("dispose",Q),v.__depthDisposeCallback=Q}v.__boundDepthTexture=te}if(A.depthTexture&&!v.__autoAllocateDepthBuffer)if(k)for(let te=0;te<6;te++)ot(v.__webglFramebuffer[te],A,te);else A.texture.mipmaps.length>0?ot(v.__webglFramebuffer[0],A,0):ot(v.__webglFramebuffer,A,0);else if(k){v.__webglDepthbuffer=[];for(let te=0;te<6;te++)if(t.bindFramebuffer(n.FRAMEBUFFER,v.__webglFramebuffer[te]),v.__webglDepthbuffer[te]===void 0)v.__webglDepthbuffer[te]=n.createRenderbuffer(),ut(v.__webglDepthbuffer[te],A,!1);else{const Q=A.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,re=v.__webglDepthbuffer[te];n.bindRenderbuffer(n.RENDERBUFFER,re),n.framebufferRenderbuffer(n.FRAMEBUFFER,Q,n.RENDERBUFFER,re)}}else if(A.texture.mipmaps.length>0?t.bindFramebuffer(n.FRAMEBUFFER,v.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,v.__webglFramebuffer),v.__webglDepthbuffer===void 0)v.__webglDepthbuffer=n.createRenderbuffer(),ut(v.__webglDepthbuffer,A,!1);else{const Q=A.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,re=v.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,re),n.framebufferRenderbuffer(n.FRAMEBUFFER,Q,n.RENDERBUFFER,re)}t.bindFramebuffer(n.FRAMEBUFFER,null)}function mt(A,v,k){const te=i.get(A);v!==void 0&&Je(te.__webglFramebuffer,A,A.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),k!==void 0&&pt(A)}function dt(A){const v=A.texture,k=i.get(A),te=i.get(v);A.addEventListener("dispose",L),D(A);const Q=A.textures,re=A.isWebGLCubeRenderTarget===!0,ce=Q.length>1;if(ce||(te.__webglTexture===void 0&&(te.__webglTexture=n.createTexture()),te.__version=v.version,a.memory.textures++),re){k.__webglFramebuffer=[];for(let Z=0;Z<6;Z++)if(v.mipmaps.length>0){k.__webglFramebuffer[Z]=[];for(let J=0;J<v.mipmaps.length;J++)k.__webglFramebuffer[Z][J]=n.createFramebuffer()}else k.__webglFramebuffer[Z]=n.createFramebuffer()}else{if(v.mipmaps.length>0){k.__webglFramebuffer=[];for(let Z=0;Z<v.mipmaps.length;Z++)k.__webglFramebuffer[Z]=n.createFramebuffer()}else k.__webglFramebuffer=n.createFramebuffer();if(ce)for(let Z=0,J=Q.length;Z<J;Z++){const oe=i.get(Q[Z]);oe.__webglTexture===void 0&&(oe.__webglTexture=n.createTexture(),a.memory.textures++)}if(A.samples>0&&fe(A)===!1){k.__webglMultisampledFramebuffer=n.createFramebuffer(),k.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,k.__webglMultisampledFramebuffer);for(let Z=0;Z<Q.length;Z++){const J=Q[Z];k.__webglColorRenderbuffer[Z]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,k.__webglColorRenderbuffer[Z]);const oe=s.convert(J.format,J.colorSpace),F=s.convert(J.type),$=w(J.internalFormat,oe,F,J.normalized,J.colorSpace,A.isXRRenderTarget===!0),X=je(A);n.renderbufferStorageMultisample(n.RENDERBUFFER,X,$,A.width,A.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Z,n.RENDERBUFFER,k.__webglColorRenderbuffer[Z])}n.bindRenderbuffer(n.RENDERBUFFER,null),A.depthBuffer&&(k.__webglDepthRenderbuffer=n.createRenderbuffer(),ut(k.__webglDepthRenderbuffer,A,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(re){t.bindTexture(n.TEXTURE_CUBE_MAP,te.__webglTexture),Ne(n.TEXTURE_CUBE_MAP,v);for(let Z=0;Z<6;Z++)if(v.mipmaps.length>0)for(let J=0;J<v.mipmaps.length;J++)Je(k.__webglFramebuffer[Z][J],A,v,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+Z,J);else Je(k.__webglFramebuffer[Z],A,v,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0);C(v)?b(n.TEXTURE_CUBE_MAP):v.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,v.mipmaps.length-1),t.unbindTexture()}else if(ce){for(let Z=0,J=Q.length;Z<J;Z++){const oe=Q[Z],F=i.get(oe);let $=n.TEXTURE_2D;(A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&($=A.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture($,F.__webglTexture),Ne($,oe),Je(k.__webglFramebuffer,A,oe,n.COLOR_ATTACHMENT0+Z,$,0),C(oe)&&b($)}t.unbindTexture()}else{let Z=n.TEXTURE_2D;if((A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(Z=A.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(Z,te.__webglTexture),Ne(Z,v),v.mipmaps.length>0)for(let J=0;J<v.mipmaps.length;J++)Je(k.__webglFramebuffer[J],A,v,n.COLOR_ATTACHMENT0,Z,J);else Je(k.__webglFramebuffer,A,v,n.COLOR_ATTACHMENT0,Z,0);C(v)?b(Z):v.mipmaps.length>0&&n.texParameteri(Z,n.TEXTURE_MAX_LEVEL,v.mipmaps.length-1),t.unbindTexture()}A.depthBuffer&&pt(A)}function B(A){const v=A.textures;for(let k=0,te=v.length;k<te;k++){const Q=v[k];if(C(Q)&&Q.mipmapsAutoUpdate===!0){const re=R(A),ce=i.get(Q).__webglTexture;t.bindTexture(re,ce),b(re),t.unbindTexture()}}}const ft=[];function Qe(A){if(A.samples>0){if(fe(A)===!1){const v=A.textures,k=A.width,te=A.height;let Q=n.COLOR_BUFFER_BIT;const re=A.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ce=i.get(A),Z=v.length>1;if(Z)for(let oe=0;oe<v.length;oe++)t.bindFramebuffer(n.FRAMEBUFFER,ce.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+oe,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,ce.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+oe,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,ce.__webglMultisampledFramebuffer),A.texture.mipmaps.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,ce.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,ce.__webglFramebuffer);for(let oe=0;oe<v.length;oe++){if(A.resolveDepthBuffer&&(A.depthBuffer&&(Q|=n.DEPTH_BUFFER_BIT),A.stencilBuffer&&A.resolveStencilBuffer&&(Q|=n.STENCIL_BUFFER_BIT)),Z){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,ce.__webglColorRenderbuffer[oe]);const F=i.get(v[oe]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,F,0)}n.blitFramebuffer(0,0,k,te,0,0,k,te,Q,n.NEAREST),c===!0&&(ft.length=0,ft.push(n.COLOR_ATTACHMENT0+oe),A.depthBuffer&&A.storeMultisampledDepthBuffer===!1&&ft.push(re),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,ft))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),Z)for(let oe=0;oe<v.length;oe++){t.bindFramebuffer(n.FRAMEBUFFER,ce.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+oe,n.RENDERBUFFER,ce.__webglColorRenderbuffer[oe]);const F=i.get(v[oe]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,ce.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+oe,n.TEXTURE_2D,F,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,ce.__webglMultisampledFramebuffer)}else if(A.depthBuffer&&A.storeMultisampledDepthBuffer===!1&&c){const v=A.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[v])}}}function je(A){return Math.min(r.maxSamples,A.samples)}function fe(A){const v=i.get(A);return A.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&v.__useRenderToTexture!==!1}function Ge(A){const v=a.render.frame;d.get(A)!==v&&(d.set(A,v),A.update())}function Ee(A,v){const k=A.colorSpace,te=A.format,Q=A.type;return A.isCompressedTexture===!0||A.isVideoTexture===!0||k!==Qn&&k!==Ui&&(Ze.getTransfer(k)===at?(te!==oi||Q!==Wt)&&Oe("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):tt("WebGLTextures: Unsupported texture color space:",k)),v}function we(A){return typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement?(l.width=A.naturalWidth||A.width,l.height=A.naturalHeight||A.height):typeof VideoFrame<"u"&&A instanceof VideoFrame?(l.width=A.displayWidth,l.height=A.displayHeight):(l.width=A.width,l.height=A.height),l}this.allocateTextureUnit=Se,this.resetTextureUnits=q,this.getTextureUnits=j,this.setTextureUnits=se,this.setTexture2D=ae,this.setTexture2DArray=pe,this.setTexture3D=xe,this.setTextureCube=de,this.rebindTextures=mt,this.setupRenderTarget=dt,this.updateRenderTargetMipmap=B,this.updateMultisampleRenderTarget=Qe,this.setupDepthRenderbuffer=pt,this.setupFrameBufferTexture=Je,this.useMultisampledRTT=fe,this.dispose=I}function ng(n,e){function t(i,r=Ui){let s;const a=Ze.getTransfer(r);if(i===Wt)return n.UNSIGNED_BYTE;if(i===Ba)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Ga)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Ul)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Ol)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===Nl)return n.BYTE;if(i===Il)return n.SHORT;if(i===Jn)return n.UNSIGNED_SHORT;if(i===Oa)return n.INT;if(i===pi)return n.UNSIGNED_INT;if(i===Zt)return n.FLOAT;if(i===Lt)return n.HALF_FLOAT;if(i===Bl)return n.ALPHA;if(i===Gl)return n.RGB;if(i===oi)return n.RGBA;if(i===Gi)return n.DEPTH_COMPONENT;if(i===wi)return n.DEPTH_STENCIL;if(i===ka)return n.RED;if(i===za)return n.RED_INTEGER;if(i===Qi)return n.RG;if(i===Ha)return n.RG_INTEGER;if(i===Va)return n.RGBA_INTEGER;if(i===Gr||i===kr||i===zr||i===Hr)if(a===at)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(i===Gr)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===kr)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===zr)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Hr)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(i===Gr)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===kr)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===zr)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Hr)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===$s||i===Js||i===js||i===Qs)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(i===$s)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Js)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===js)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Qs)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===ea||i===ta||i===ia||i===na||i===ra||i===Yr||i===sa)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(i===ea||i===ta)return a===at?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(i===ia)return a===at?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC;if(i===na)return s.COMPRESSED_R11_EAC;if(i===ra)return s.COMPRESSED_SIGNED_R11_EAC;if(i===Yr)return s.COMPRESSED_RG11_EAC;if(i===sa)return s.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===aa||i===oa||i===la||i===ca||i===da||i===ha||i===ua||i===fa||i===pa||i===ma||i===ga||i===_a||i===va||i===Sa)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(i===aa)return a===at?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===oa)return a===at?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===la)return a===at?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===ca)return a===at?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===da)return a===at?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===ha)return a===at?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===ua)return a===at?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===fa)return a===at?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===pa)return a===at?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===ma)return a===at?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===ga)return a===at?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===_a)return a===at?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===va)return a===at?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Sa)return a===at?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===xa||i===Ma||i===ba)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(i===xa)return a===at?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Ma)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===ba)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===ya||i===Ea||i===Kr||i===Ta)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(i===ya)return s.COMPRESSED_RED_RGTC1_EXT;if(i===Ea)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Kr)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Ta)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===ji?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}const rg=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,sg=`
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

}`;class ag{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){const i=new ic(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,i=new Xt({vertexShader:rg,fragmentShader:sg,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Pt(new ts(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class og extends zi{constructor(e,t){super();const i=this;let r=null,s=1,a=null,o="local-floor",c=1,l=null,d=null,p=null,h=null,u=null,_=null;const S=typeof XRWebGLBinding<"u",m=new ag,f={},y=t.getContextAttributes();let C=null,b=null;const R=[],w=[],g=new Be;let x=null,D=null;const P=new Jt;P.viewport=new _t;const E=new Jt;E.viewport=new _t;const L=[P,E],N=new ph;let T=null,I=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Y){let ae=R[Y];return ae===void 0&&(ae=new ps,R[Y]=ae),ae.getTargetRaySpace()},this.getControllerGrip=function(Y){let ae=R[Y];return ae===void 0&&(ae=new ps,R[Y]=ae),ae.getGripSpace()},this.getHand=function(Y){let ae=R[Y];return ae===void 0&&(ae=new ps,R[Y]=ae),ae.getHandSpace()};function O(Y){const ae=w.indexOf(Y.inputSource);if(ae===-1)return;const pe=R[ae];pe!==void 0&&(pe.update(Y.inputSource,Y.frame,l||a),pe.dispatchEvent({type:Y.type,data:Y.inputSource}))}function G(){r.removeEventListener("select",O),r.removeEventListener("selectstart",O),r.removeEventListener("selectend",O),r.removeEventListener("squeeze",O),r.removeEventListener("squeezestart",O),r.removeEventListener("squeezeend",O),r.removeEventListener("end",G),r.removeEventListener("inputsourceschange",ee);for(let Y=0;Y<R.length;Y++){const ae=w[Y];ae!==null&&(w[Y]=null,R[Y].disconnect(ae))}T=null,I=null,m.reset();for(const Y in f)delete f[Y];if(e.setRenderTarget(C),u=null,h=null,p=null,r=null,b=null,Se.stop(),i.isPresenting=!1,e.setPixelRatio(x),e.setSize(g.width,g.height,!1),D!==null){const Y=D.camera;Y.fov=D.fov,Y.zoom=D.zoom,Y.updateProjectionMatrix(),D=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Y){s=Y,i.isPresenting===!0&&Oe("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Y){o=Y,i.isPresenting===!0&&Oe("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function(Y){l=Y},this.getBaseLayer=function(){return h!==null?h:u},this.getBinding=function(){return p===null&&S&&(p=new XRWebGLBinding(r,t)),p},this.getFrame=function(){return _},this.getSession=function(){return r},this.setSession=async function(Y){if(r=Y,r!==null){if(C=e.getRenderTarget(),r.addEventListener("select",O),r.addEventListener("selectstart",O),r.addEventListener("selectend",O),r.addEventListener("squeeze",O),r.addEventListener("squeezestart",O),r.addEventListener("squeezeend",O),r.addEventListener("end",G),r.addEventListener("inputsourceschange",ee),y.xrCompatible!==!0&&await t.makeXRCompatible(),x=e.getPixelRatio(),e.getSize(g),S&&"createProjectionLayer"in XRWebGLBinding.prototype){let pe=null,xe=null,de=null;y.depth&&(de=y.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,pe=y.stencil?wi:Gi,xe=y.stencil?ji:pi);const ie={colorFormat:t.RGBA8,depthFormat:de,scaleFactor:s};p=this.getBinding(),h=p.createProjectionLayer(ie),r.updateRenderState({layers:[h]}),e.setPixelRatio(1),e.setSize(h.textureWidth,h.textureHeight,!1),b=new qt(h.textureWidth,h.textureHeight,{format:oi,type:Wt,depthTexture:new en(h.textureWidth,h.textureHeight,xe,void 0,void 0,void 0,void 0,void 0,void 0,pe),stencilBuffer:y.stencil,colorSpace:e.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1,storeMultisampledDepthBuffer:h.ignoreDepthValues===!1,storeMultisampledStencilBuffer:h.ignoreDepthValues===!1})}else{const pe={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:s};u=new XRWebGLLayer(r,t,pe),r.updateRenderState({baseLayer:u}),e.setPixelRatio(1),e.setSize(u.framebufferWidth,u.framebufferHeight,!1),b=new qt(u.framebufferWidth,u.framebufferHeight,{format:oi,type:Wt,colorSpace:e.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}b.isXRRenderTarget=!0,this.setFoveation(c),l=null,a=await r.requestReferenceSpace(o),Se.setContext(r),Se.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function ee(Y){for(let ae=0;ae<Y.removed.length;ae++){const pe=Y.removed[ae],xe=w.indexOf(pe);xe>=0&&(w[xe]=null,R[xe].disconnect(pe))}for(let ae=0;ae<Y.added.length;ae++){const pe=Y.added[ae];let xe=w.indexOf(pe);if(xe===-1){for(let ie=0;ie<R.length;ie++)if(ie>=w.length){w.push(pe),xe=ie;break}else if(w[ie]===null){w[ie]=pe,xe=ie;break}if(xe===-1)break}const de=R[xe];de&&de.connect(pe)}}function z(Y,ae){ae===null?Y.matrixWorld.copy(Y.matrix):Y.matrixWorld.multiplyMatrices(ae.matrixWorld,Y.matrix),Y.matrixWorldInverse.copy(Y.matrixWorld).invert()}this.updateCamera=function(Y){if(r===null)return;let ae=Y.near,pe=Y.far;m.texture!==null&&(m.depthNear>0&&(ae=m.depthNear),m.depthFar>0&&(pe=m.depthFar)),N.near=E.near=P.near=ae,N.far=E.far=P.far=pe,(T!==N.near||I!==N.far)&&(r.updateRenderState({depthNear:N.near,depthFar:N.far}),T=N.near,I=N.far),N.layers.mask=Y.layers.mask|6,P.layers.mask=N.layers.mask&-5,E.layers.mask=N.layers.mask&-3;const xe=Y.parent,de=N.cameras;z(N,xe);for(let ie=0;ie<de.length;ie++)z(de[ie],xe);N.projectionMatrix.copy(P.projectionMatrix),N.projectionMatrixInverse.copy(P.projectionMatrixInverse),D===null&&Y.isPerspectiveCamera&&(D={camera:Y,fov:Y.fov,zoom:Y.zoom}),q(Y,N,xe)};function q(Y,ae,pe){pe===null?Y.matrix.copy(ae.matrixWorld):(Y.matrix.copy(pe.matrixWorld),Y.matrix.invert(),Y.matrix.multiply(ae.matrixWorld)),Y.matrix.decompose(Y.position,Y.quaternion,Y.scale),Y.updateMatrixWorld(!0),Y.projectionMatrix.copy(ae.projectionMatrix),Y.projectionMatrixInverse.copy(ae.projectionMatrixInverse),Y.isPerspectiveCamera&&(Y.fov=tr*2*Math.atan(1/Y.projectionMatrix.elements[5]),Y.zoom=1)}this.getCamera=function(){return N},this.getFoveation=function(){if(!(h===null&&u===null))return c},this.setFoveation=function(Y){c=Y,h!==null&&(h.fixedFoveation=Y),u!==null&&u.fixedFoveation!==void 0&&(u.fixedFoveation=Y)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(N)},this.getCameraTexture=function(Y){return f[Y]};let j=null;function se(Y,ae){if(d=ae.getViewerPose(l||a),_=ae,d!==null){const pe=d.views;u!==null&&(e.setRenderTargetFramebuffer(b,u.framebuffer),e.setRenderTarget(b));let xe=!1;pe.length!==N.cameras.length&&(N.cameras.length=0,xe=!0);for(let Me=0;Me<pe.length;Me++){const Ne=pe[Me];let Ie=null;if(u!==null)Ie=u.getViewport(Ne);else{const $e=p.getViewSubImage(h,Ne);Ie=$e.viewport,Me===0&&(e.setRenderTargetTextures(b,$e.colorTexture,$e.depthStencilTexture),e.setRenderTarget(b))}let be=L[Me];be===void 0&&(be=new Jt,be.layers.enable(Me),be.viewport=new _t,L[Me]=be),be.matrix.fromArray(Ne.transform.matrix),be.matrix.decompose(be.position,be.quaternion,be.scale),be.projectionMatrix.fromArray(Ne.projectionMatrix),be.projectionMatrixInverse.copy(be.projectionMatrix).invert(),be.viewport.set(Ie.x,Ie.y,Ie.width,Ie.height),Me===0&&(N.matrix.copy(be.matrix),N.matrix.decompose(N.position,N.quaternion,N.scale)),xe===!0&&N.cameras.push(be)}const de=r.enabledFeatures;if(de&&de.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&S){p=i.getBinding();const Me=p.getDepthInformation(pe[0]);Me&&Me.isValid&&Me.texture&&m.init(Me,r.renderState)}if(de&&de.includes("camera-access")&&S){e.state.unbindTexture(),p=i.getBinding();for(let Me=0;Me<pe.length;Me++){const Ne=pe[Me].camera;if(Ne){let Ie=f[Ne];Ie||(Ie=new ic,f[Ne]=Ie);const be=p.getCameraImage(Ne);Ie.sourceTexture=be}}}}for(let pe=0;pe<R.length;pe++){const xe=w[pe],de=R[pe];xe!==null&&de!==void 0&&de.update(xe,ae,l||a)}j&&j(Y,ae),ae.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:ae}),_=null}const Se=new oc;Se.setAnimationLoop(se),this.setAnimationLoop=function(Y){j=Y},this.dispose=function(){}}}const lg=new st,_c=new ze;_c.set(-1,0,0,0,1,0,0,0,1);function cg(n,e){function t(m,f){m.matrixAutoUpdate===!0&&m.updateMatrix(),f.value.copy(m.matrix)}function i(m,f){f.color.getRGB(m.fogColor.value,nc(n)),f.isFog?(m.fogNear.value=f.near,m.fogFar.value=f.far):f.isFogExp2&&(m.fogDensity.value=f.density)}function r(m,f,y,C,b){f.isNodeMaterial?f.uniformsNeedUpdate=!1:f.isMeshBasicMaterial?s(m,f):f.isMeshLambertMaterial?(s(m,f),f.envMap&&(m.envMapIntensity.value=f.envMapIntensity)):f.isMeshToonMaterial?(s(m,f),p(m,f)):f.isMeshPhongMaterial?(s(m,f),d(m,f),f.envMap&&(m.envMapIntensity.value=f.envMapIntensity)):f.isMeshStandardMaterial?(s(m,f),h(m,f),f.isMeshPhysicalMaterial&&u(m,f,b)):f.isMeshMatcapMaterial?(s(m,f),_(m,f)):f.isMeshDepthMaterial?s(m,f):f.isMeshDistanceMaterial?(s(m,f),S(m,f)):f.isMeshNormalMaterial?s(m,f):f.isLineBasicMaterial?(a(m,f),f.isLineDashedMaterial&&o(m,f)):f.isPointsMaterial?c(m,f,y,C):f.isSpriteMaterial?l(m,f):f.isShadowMaterial?(m.color.value.copy(f.color),m.opacity.value=f.opacity):f.isShaderMaterial&&(f.uniformsNeedUpdate=!1)}function s(m,f){m.opacity.value=f.opacity,f.color&&m.diffuse.value.copy(f.color),f.emissive&&m.emissive.value.copy(f.emissive).multiplyScalar(f.emissiveIntensity),f.map&&(m.map.value=f.map,t(f.map,m.mapTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,t(f.alphaMap,m.alphaMapTransform)),f.bumpMap&&(m.bumpMap.value=f.bumpMap,t(f.bumpMap,m.bumpMapTransform),m.bumpScale.value=f.bumpScale,f.side===zt&&(m.bumpScale.value*=-1)),f.normalMap&&(m.normalMap.value=f.normalMap,t(f.normalMap,m.normalMapTransform),m.normalScale.value.copy(f.normalScale),f.side===zt&&m.normalScale.value.negate()),f.displacementMap&&(m.displacementMap.value=f.displacementMap,t(f.displacementMap,m.displacementMapTransform),m.displacementScale.value=f.displacementScale,m.displacementBias.value=f.displacementBias),f.emissiveMap&&(m.emissiveMap.value=f.emissiveMap,t(f.emissiveMap,m.emissiveMapTransform)),f.specularMap&&(m.specularMap.value=f.specularMap,t(f.specularMap,m.specularMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest);const y=e.get(f),C=y.envMap,b=y.envMapRotation;C&&(m.envMap.value=C,m.envMapRotation.value.setFromMatrix4(lg.makeRotationFromEuler(b)).transpose(),C.isCubeTexture&&C.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(_c),m.reflectivity.value=f.reflectivity,m.ior.value=f.ior,m.refractionRatio.value=f.refractionRatio),f.lightMap&&(m.lightMap.value=f.lightMap,m.lightMapIntensity.value=f.lightMapIntensity,t(f.lightMap,m.lightMapTransform)),f.aoMap&&(m.aoMap.value=f.aoMap,m.aoMapIntensity.value=f.aoMapIntensity,t(f.aoMap,m.aoMapTransform))}function a(m,f){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,f.map&&(m.map.value=f.map,t(f.map,m.mapTransform))}function o(m,f){m.dashSize.value=f.dashSize,m.totalSize.value=f.dashSize+f.gapSize,m.scale.value=f.scale}function c(m,f,y,C){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,m.size.value=f.size*y,m.scale.value=C*.5,f.map&&(m.map.value=f.map,t(f.map,m.uvTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,t(f.alphaMap,m.alphaMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest)}function l(m,f){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,m.rotation.value=f.rotation,f.map&&(m.map.value=f.map,t(f.map,m.mapTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,t(f.alphaMap,m.alphaMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest)}function d(m,f){m.specular.value.copy(f.specular),m.shininess.value=Math.max(f.shininess,1e-4)}function p(m,f){f.gradientMap&&(m.gradientMap.value=f.gradientMap)}function h(m,f){m.metalness.value=f.metalness,f.metalnessMap&&(m.metalnessMap.value=f.metalnessMap,t(f.metalnessMap,m.metalnessMapTransform)),m.roughness.value=f.roughness,f.roughnessMap&&(m.roughnessMap.value=f.roughnessMap,t(f.roughnessMap,m.roughnessMapTransform)),f.envMap&&(m.envMapIntensity.value=f.envMapIntensity)}function u(m,f,y){m.ior.value=f.ior,f.diffuseRoughness>0&&(m.diffuseRoughness.value=f.diffuseRoughness,f.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=f.diffuseRoughnessMap,t(f.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),f.sheen>0&&(m.sheenColor.value.copy(f.sheenColor).multiplyScalar(f.sheen),m.sheenRoughness.value=f.sheenRoughness,f.sheenColorMap&&(m.sheenColorMap.value=f.sheenColorMap,t(f.sheenColorMap,m.sheenColorMapTransform)),f.sheenRoughnessMap&&(m.sheenRoughnessMap.value=f.sheenRoughnessMap,t(f.sheenRoughnessMap,m.sheenRoughnessMapTransform))),f.clearcoat>0&&(m.clearcoat.value=f.clearcoat,m.clearcoatRoughness.value=f.clearcoatRoughness,f.clearcoatMap&&(m.clearcoatMap.value=f.clearcoatMap,t(f.clearcoatMap,m.clearcoatMapTransform)),f.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=f.clearcoatRoughnessMap,t(f.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),f.clearcoatNormalMap&&(m.clearcoatNormalMap.value=f.clearcoatNormalMap,t(f.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(f.clearcoatNormalScale),f.side===zt&&m.clearcoatNormalScale.value.negate())),f.dispersion>0&&(m.dispersion.value=f.dispersion),f.retroreflectivity>0&&(m.retroreflectivity.value=f.retroreflectivity),f.iridescence>0&&(m.iridescence.value=f.iridescence,m.iridescenceIOR.value=f.iridescenceIOR,m.iridescenceThicknessMinimum.value=f.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=f.iridescenceThicknessMaximum,f.iridescenceMap&&(m.iridescenceMap.value=f.iridescenceMap,t(f.iridescenceMap,m.iridescenceMapTransform)),f.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=f.iridescenceThicknessMap,t(f.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),f.transmission>0&&(m.transmission.value=f.transmission,m.transmissionSamplerMap.value=y.texture,m.transmissionSamplerSize.value.set(y.width,y.height),f.transmissionMap&&(m.transmissionMap.value=f.transmissionMap,t(f.transmissionMap,m.transmissionMapTransform)),m.thickness.value=f.thickness,f.thicknessMap&&(m.thicknessMap.value=f.thicknessMap,t(f.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=f.attenuationDistance,m.attenuationColor.value.copy(f.attenuationColor)),f.anisotropy>0&&(m.anisotropyVector.value.set(f.anisotropy*Math.cos(f.anisotropyRotation),f.anisotropy*Math.sin(f.anisotropyRotation)),f.anisotropyMap&&(m.anisotropyMap.value=f.anisotropyMap,t(f.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=f.specularIntensity,m.specularColor.value.copy(f.specularColor),f.specularColorMap&&(m.specularColorMap.value=f.specularColorMap,t(f.specularColorMap,m.specularColorMapTransform)),f.specularIntensityMap&&(m.specularIntensityMap.value=f.specularIntensityMap,t(f.specularIntensityMap,m.specularIntensityMapTransform))}function _(m,f){f.matcap&&(m.matcap.value=f.matcap)}function S(m,f){const y=e.get(f).light;m.referencePosition.value.setFromMatrixPosition(y.matrixWorld),m.nearDistance.value=y.shadow.camera.near,m.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:r}}function dg(n,e,t,i){let r={},s={};function a(y,C){const b=C.program;i.uniformBlockBinding(y,b,r[y.id])}function o(y,C){let b=r[y.id];b===void 0&&(_(y),b=c(y),r[y.id]=b,y.addEventListener("dispose",m));const R=C.program;i.updateUBOMapping(y,R);const w=e.render.frame;s[y.id]!==w&&(l(y),s[y.id]=w)}function c(y){const C=n.createBuffer(),b=y.__size,R=y.usage;return n.bindBuffer(n.UNIFORM_BUFFER,C),n.bufferData(n.UNIFORM_BUFFER,b,R),n.bindBuffer(n.UNIFORM_BUFFER,null),C}function l(y){const C=r[y.id],b=y.uniforms,R=y.__cache;n.bindBuffer(n.UNIFORM_BUFFER,C);for(let w=0,g=b.length;w<g;w++){const x=b[w];if(Array.isArray(x))for(let D=0,P=x.length;D<P;D++)d(x[D],w,D,R);else d(x,w,0,R)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function d(y,C,b,R){if(h(y,C,b,R)===!0){const w=y.__offset,g=y.value;if(Array.isArray(g)){let x=0;for(let D=0;D<g.length;D++){const P=g[D],E=S(P,!0);p(P,y.__data,x),x+=E.storage/Float32Array.BYTES_PER_ELEMENT}}else p(g,y.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,w,y.__data)}}function p(y,C,b){typeof y=="number"||typeof y=="boolean"?C[b]=y:y.isMatrix3?(C[b]=y.elements[0],C[b+1]=y.elements[1],C[b+2]=y.elements[2],C[b+3]=0,C[b+4]=y.elements[3],C[b+5]=y.elements[4],C[b+6]=y.elements[5],C[b+7]=0,C[b+8]=y.elements[6],C[b+9]=y.elements[7],C[b+10]=y.elements[8],C[b+11]=0):ArrayBuffer.isView(y)?C.set(y.subarray(0,C.length-b),b):y.toArray(C,b)}function h(y,C,b,R){const w=y.value,g=C+"_"+b;if(Array.isArray(w)){R[g]===void 0&&(R[g]=[]);const x=R[g];let D=!1;for(let P=0;P<w.length;P++)u(w[P],x,P)===!0&&(D=!0);return D}return u(w,R,g)}function u(y,C,b){if(C[b]===void 0)return typeof y=="number"||typeof y=="boolean"?C[b]=y:ArrayBuffer.isView(y)?C[b]=y.slice():C[b]=y.clone(),!0;{const R=C[b];if(typeof y=="number"||typeof y=="boolean"){if(R!==y)return C[b]=y,!0}else{if(ArrayBuffer.isView(y))return!0;if(R.equals(y)===!1)return R.copy(y),!0}}return!1}function _(y){const C=y.uniforms;let b=0;const R=16;for(let g=0,x=C.length;g<x;g++){const D=Array.isArray(C[g])?C[g]:[C[g]];for(let P=0,E=D.length;P<E;P++){const L=D[P],N=Array.isArray(L.value)?L.value:[L.value],T=Array.isArray(C[g])||Array.isArray(L.value);let I=b;for(let G=0,ee=N.length;G<ee;G++){const z=N[G],q=S(z,T),j=b%R,se=j%q.boundary,Se=j+se;b+=se,Se!==0&&R-Se<q.storage&&(b+=R-Se),G===0&&(I=b),b+=q.storage}const O=L.type==="int"?Int32Array:L.type==="uint"?Uint32Array:Float32Array;L.__data=new O((b-I)/Float32Array.BYTES_PER_ELEMENT),L.__offset=I}}const w=b%R;return w>0&&(b+=R-w),y.__size=b,y.__cache={},this}function S(y,C){const b={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(b.boundary=4,b.storage=4):y.isVector2?(b.boundary=8,b.storage=8):y.isVector3||y.isColor?(b.boundary=16,b.storage=12):y.isVector4?(b.boundary=16,b.storage=16):y.isMatrix3?(b.boundary=16,b.storage=48):y.isMatrix4?(b.boundary=16,b.storage=64):y.isTexture?Oe("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(y)?(b.boundary=16,b.storage=y.byteLength):Oe("WebGLRenderer: Unsupported uniform value type.",y),C===!0&&(b.boundary=16,b.storage=Math.ceil(b.storage/16)*16),b}function m(y){const C=y.target;C.removeEventListener("dispose",m),n.deleteBuffer(r[C.id]),delete r[C.id],delete s[C.id]}function f(){for(const y in r)n.deleteBuffer(r[y]);r={},s={}}return{bind:a,update:o,dispose:f}}const hg=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let di=null;function ug(){return di===null&&(di=new yn(hg,16,16,Qi,Lt),di.name="DFG_LUT",di.minFilter=yt,di.magFilter=yt,di.wrapS=ai,di.wrapT=ai,di.generateMipmaps=!1,di.needsUpdate=!0),di}class fg{constructor(e={}){const{canvas:t=rd(),context:i=null,depth:r=!0,stencil:s=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:d="default",failIfMajorPerformanceCaveat:p=!1,reversedDepthBuffer:h=!1,outputBufferType:u=Wt}=e;this.isWebGLRenderer=!0;let _;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");_=i.getContextAttributes().alpha}else _=a;const S=u,m=new Set([Va,Ha,za]),f=new Set([Wt,pi,Jn,ji,Ba,Ga]),y=new Uint32Array(4),C=new Int32Array(4),b={textures:[],min:[],max:[],resolution:[]};let R=null,w=null;const g=[],x=[];let D=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Ai,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const P=this;let E=!1,L=null,N=null,T=null,I=null;this._outputColorSpace=Vt;let O=0,G=0,ee=null,z=-1,q=null;const j=new _t,se=new _t;let Se=null;const Y=new Ue(0);let ae=0,pe=t.width,xe=t.height,de=1,ie=null,De=null;const Me=new _t(0,0,pe,xe),Ne=new _t(0,0,pe,xe);let Ie=!1;const be=new ir,$e=new Za;let He=!1,it=!1;const Je=new st,ut=new V,ot=new _t,pt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let mt=!1;function dt(){return ee===null?de:1}let B=i;function ft(M,U){return t.getContext(M,U)}let Qe,je,fe,Ge,Ee,we,A,v,k,te,Q,re,ce,Z,J,oe,F,$,X,he,ne,ue,Ce;try{const M={alpha:!0,depth:r,stencil:s,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:d,failIfMajorPerformanceCaveat:p};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${Pa}`),t.addEventListener("webglcontextlost",Te,!1),t.addEventListener("webglcontextrestored",Fe,!1),t.addEventListener("webglcontextcreationerror",_e,!1),B===null){const U="webgl2";if(B=ft(U,M),B===null)throw ft(U)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Ve()}catch(M){throw t.removeEventListener("webglcontextlost",Te,!1),t.removeEventListener("webglcontextrestored",Fe,!1),t.removeEventListener("webglcontextcreationerror",_e,!1),tt("WebGLRenderer: "+M.message),M}function Ve(){Qe=new gp(B),Qe.init(),ne=new ng(B,Qe),je=new sp(B,Qe,e,ne),fe=new tg(B,Qe),je.reversedDepthBuffer&&h&&fe.buffers.depth.setReversed(!0),N=B.createFramebuffer(),T=B.createFramebuffer(),I=B.createFramebuffer(),Ge=new Sp(B),Ee=new zm,we=new ig(B,Qe,fe,Ee,je,ne,Ge),A=new mp(P),v=new xh(B),ue=new np(B,v),k=new _p(B,v,Ge,ue),te=new Mp(B,k,v,ue,Ge),$=new xp(B,je,we),J=new ap(Ee),Q=new km(P,A,Qe,je,ue,J),re=new cg(P,Ee),ce=new Vm,Z=new Zm(Qe),F=new ip(P,A,fe,te,_,c),oe=new eg(P,te,je),Ce=new dg(B,Ge,je,fe),X=new rp(B,Qe,Ge),he=new vp(B,Qe,Ge),Ge.programs=Q.programs,P.capabilities=je,P.extensions=Qe,P.properties=Ee,P.renderLists=ce,P.shadowMap=oe,P.state=fe,P.info=Ge}S!==Wt&&(D=new yp(S,t.width,t.height,o,r,s));const le=new og(P,B);this.xr=le,this.getContext=function(){return B},this.getContextAttributes=function(){return B.getContextAttributes()},this.forceContextLoss=function(){const M=Qe.get("WEBGL_lose_context");M&&M.loseContext()},this.forceContextRestore=function(){const M=Qe.get("WEBGL_lose_context");M&&M.restoreContext()},this.getPixelRatio=function(){return de},this.setPixelRatio=function(M){M!==void 0&&(de=M,this.setSize(pe,xe,!1))},this.getSize=function(M){return M.set(pe,xe)},this.setSize=function(M,U,K=!0){if(le.isPresenting){Oe("WebGLRenderer: Can't change size while VR device is presenting.");return}pe=M,xe=U,t.width=Math.floor(M*de),t.height=Math.floor(U*de),K===!0&&(t.style.width=M+"px",t.style.height=U+"px"),D!==null&&D.setSize(t.width,t.height),this.setViewport(0,0,M,U)},this.getDrawingBufferSize=function(M){return M.set(pe*de,xe*de).floor()},this.setDrawingBufferSize=function(M,U,K){pe=M,xe=U,de=K,t.width=Math.floor(M*K),t.height=Math.floor(U*K),this.setViewport(0,0,M,U)},this.setEffects=function(M){if(S===Wt){tt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(M){for(let U=0;U<M.length;U++)if(M[U].isOutputPass===!0){Oe("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}D.setEffects(M||[])},this.getCurrentViewport=function(M){return M.copy(j)},this.getViewport=function(M){return M.copy(Me)},this.setViewport=function(M,U,K,H){M.isVector4?Me.set(M.x,M.y,M.z,M.w):Me.set(M,U,K,H),fe.viewport(j.copy(Me).multiplyScalar(dt()).round())},this.getScissor=function(M){return M.copy(Ne)},this.setScissor=function(M,U,K,H){M.isVector4?Ne.set(M.x,M.y,M.z,M.w):Ne.set(M,U,K,H),fe.scissor(se.copy(Ne).multiplyScalar(dt()).round())},this.getScissorTest=function(){return Ie},this.setScissorTest=function(M){fe.setScissorTest(Ie=M)},this.setOpaqueSort=function(M){ie=M},this.setTransparentSort=function(M){De=M},this.getClearColor=function(M){return M.copy(F.getClearColor())},this.setClearColor=function(){F.setClearColor(...arguments)},this.getClearAlpha=function(){return F.getClearAlpha()},this.setClearAlpha=function(){F.setClearAlpha(...arguments)},this.clear=function(M=!0,U=!0,K=!0){let H=0;if(M){let W=!1;if(ee!==null){const ge=ee.texture.format;W=m.has(ge)}if(W){const ge=ee.texture.type,Ae=f.has(ge),me=F.getClearColor(),ye=F.getClearAlpha(),Le=me.r,ke=me.g,Ye=me.b;Ae?(y[0]=Le,y[1]=ke,y[2]=Ye,y[3]=ye,B.clearBufferuiv(B.COLOR,0,y)):(C[0]=Le,C[1]=ke,C[2]=Ye,C[3]=ye,B.clearBufferiv(B.COLOR,0,C))}else H|=B.COLOR_BUFFER_BIT}U&&(H|=B.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),K&&(H|=B.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),H!==0&&B.clear(H)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(M){M.setRenderer(this),L=M},this.dispose=function(){t.removeEventListener("webglcontextlost",Te,!1),t.removeEventListener("webglcontextrestored",Fe,!1),t.removeEventListener("webglcontextcreationerror",_e,!1),F.dispose(),ce.dispose(),Z.dispose(),we.dispose(),Ee.dispose(),A.dispose(),te.dispose(),k.dispose(),ue.dispose(),Ce.dispose(),Q.dispose(),le.dispose(),le.removeEventListener("sessionstart",so),le.removeEventListener("sessionend",ao),Vi.stop()};function Te(M){M.preventDefault(),bo("WebGLRenderer: Context Lost."),E=!0}function Fe(){bo("WebGLRenderer: Context Restored."),E=!1;const M=Ge.autoReset,U=oe.enabled,K=oe.autoUpdate,H=oe.needsUpdate,W=oe.type;Ve(),Ge.autoReset=M,oe.enabled=U,oe.autoUpdate=K,oe.needsUpdate=H,oe.type=W}function _e(M){tt("WebGLRenderer: A WebGL context could not be created. Reason: ",M.statusMessage)}function qe(M){const U=M.target;U.removeEventListener("dispose",qe),gt(U)}function gt(M){Qt(M),Ee.remove(M)}function Qt(M){const U=Ee.get(M).programs;U!==void 0&&(U.forEach(function(K){Q.releaseProgram(K)}),M.isShaderMaterial&&Q.releaseShaderCache(M))}this.renderBufferDirect=function(M,U,K,H,W,ge){U===null&&(U=pt);const Ae=W.isMesh&&W.matrixWorld.determinantAffine()<0,me=Tc(M,U,K,H,W);fe.setMaterial(H,Ae);let ye=K.index,Le=1;if(H.wireframe===!0){if(ye=k.getWireframeAttribute(K),ye===void 0)return;Le=2}const ke=K.drawRange,Ye=K.attributes.position;let Re=ke.start*Le,Ke=(ke.start+ke.count)*Le;ge!==null&&(Re=Math.max(Re,ge.start*Le),Ke=Math.min(Ke,(ge.start+ge.count)*Le)),ye!==null?(Re=Math.max(Re,0),Ke=Math.min(Ke,ye.count)):Ye!=null&&(Re=Math.max(Re,0),Ke=Math.min(Ke,Ye.count));const St=Ke-Re;if(St<0||St===1/0)return;ue.setup(W,H,me,K,ye);let ct,lt=X;if(ye!==null&&(ct=v.get(ye),lt=he,lt.setIndex(ct)),W.isMesh)H.wireframe===!0?(fe.setLineWidth(H.wireframeLinewidth*dt()),lt.setMode(B.LINES)):lt.setMode(B.TRIANGLES);else if(W.isLine){let Dt=H.linewidth;Dt===void 0&&(Dt=1),fe.setLineWidth(Dt*dt()),W.isLineSegments?lt.setMode(B.LINES):W.isLineLoop?lt.setMode(B.LINE_LOOP):lt.setMode(B.LINE_STRIP)}else W.isPoints?lt.setMode(B.POINTS):W.isSprite&&lt.setMode(B.TRIANGLES);if(W.isBatchedMesh)if(Qe.get("WEBGL_multi_draw"))lt.renderMultiDraw(W._multiDrawStarts,W._multiDrawCounts,W._multiDrawCount);else{const Dt=W._multiDrawStarts,Pe=W._multiDrawCounts,Ot=W._multiDrawCount,nt=ye?v.get(ye).bytesPerElement:1,Wi=Ee.get(H).currentProgram.getUniforms();for(let Ft=0;Ft<Ot;Ft++)Wi.setValue(B,"_gl_DrawID",Ft),lt.render(Dt[Ft]/nt,Pe[Ft])}else if(W.isInstancedMesh)lt.renderInstances(Re,St,W.count);else if(K.isInstancedBufferGeometry){const Dt=K._maxInstanceCount!==void 0?K._maxInstanceCount:1/0,Pe=Math.min(K.instanceCount,Dt);lt.renderInstances(Re,St,Pe)}else lt.render(Re,St)};function nn(M,U,K,H){L!==null&&M.isNodeMaterial&&L.setObject(H,M),He===!0&&J.setState(M,K,!1),M.transparent===!0&&M.side===yi&&M.forceSinglePass===!1?(M.side=zt,M.needsUpdate=!0,Cn(M,U,H),M.side=$i,M.needsUpdate=!0,Cn(M,U,H),M.side=yi):Cn(M,U,H)}this.compile=function(M,U,K=null){K===null&&(K=M),L!==null&&L.renderStart(M,U,K),w=Z.get(K),w.init(U),x.push(w),K.traverseVisible(function(W){W.isLight&&W.layers.test(U.layers)&&(w.pushLight(W),W.castShadow&&w.pushShadow(W))}),M!==K&&M.traverseVisible(function(W){W.isLight&&W.layers.test(U.layers)&&(w.pushLight(W),W.castShadow&&w.pushShadow(W))}),w.setupLights(),L!==null&&L.updateLights(w.state.lightsArray),it=this.localClippingEnabled,He=J.init(this.clippingPlanes,it),He===!0&&J.setGlobalState(this.clippingPlanes,U),L!==null&&oe.render(w.state.shadowsArray,K,U);const H=new Set;return M.traverse(function(W){if(!(W.isMesh||W.isPoints||W.isLine||W.isSprite))return;const ge=W.material;if(ge)if(Array.isArray(ge))for(let Ae=0;Ae<ge.length;Ae++){const me=ge[Ae];nn(me,K,U,W),H.add(me)}else nn(ge,K,U,W),H.add(ge)}),w=x.pop(),L!==null&&L.renderEnd(),H},this.compileAsync=function(M,U,K=null){const H=this.compile(M,U,K);return new Promise(W=>{function ge(){if(H.forEach(function(Ae){const ye=Ee.get(Ae).currentProgram;(ye===void 0||ye.isReady())&&H.delete(Ae)}),H.size===0){W(M);return}setTimeout(ge,10)}Qe.get("KHR_parallel_shader_compile")!==null?ge():setTimeout(ge,10)})};let rs=null;function yc(M){rs&&rs(M)}function so(){Vi.stop()}function ao(){Vi.start()}const Vi=new oc;Vi.setAnimationLoop(yc),typeof self<"u"&&Vi.setContext(self),this.setAnimationLoop=function(M){rs=M,le.setAnimationLoop(M),M===null?Vi.stop():Vi.start()},le.addEventListener("sessionstart",so),le.addEventListener("sessionend",ao),this.render=function(M,U){if(U!==void 0&&U.isCamera!==!0){tt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(E===!0)return;L!==null&&L.renderStart(M,U);const K=le.enabled===!0&&le.isPresenting===!0,H=D!==null&&(ee===null||K)&&D.begin(P,ee);if(M.matrixWorldAutoUpdate===!0&&M.updateMatrixWorld(),U.parent===null&&U.matrixWorldAutoUpdate===!0&&U.updateMatrixWorld(),le.enabled===!0&&le.isPresenting===!0&&(D===null||D.isCompositing()===!1)&&(le.cameraAutoUpdate===!0&&le.updateCamera(U),U=le.getCamera()),M.isScene===!0&&M.onBeforeRender(P,M,U,ee),w=Z.get(M,x.length),w.init(U),w.state.textureUnits=we.getTextureUnits(),x.push(w),Je.multiplyMatrices(U.projectionMatrix,U.matrixWorldInverse),U.isArrayCamera?$e.setFromArrayCamera(U):be.setFromProjectionMatrix(Je,li,U.reversedDepth),it=this.localClippingEnabled,He=J.init(this.clippingPlanes,it),R=ce.get(M,g.length),R.init(),g.push(R),this.info.render.frame++,le.enabled===!0&&le.isPresenting===!0){const Ae=P.xr.getDepthSensingMesh();Ae!==null&&ss(Ae,U,-1/0,P.sortObjects)}ss(M,U,0,P.sortObjects),R.finish(),L!==null&&L.updateLights(w.state.lightsArray),P.sortObjects===!0&&R.sort(ie,De),mt=le.enabled===!1||le.isPresenting===!1||le.hasDepthSensing()===!1,mt&&F.addToRenderList(R,M),this.info.autoReset===!0&&this.info.reset(),He===!0&&J.beginShadows();const W=w.state.shadowsArray;if(oe.render(W,M,U),He===!0&&J.endShadows(),(H&&D.hasRenderPass())===!1){const Ae=R.opaque,me=R.transmissive;if(w.setupLights(),U.isArrayCamera){const ye=U.cameras;if(me.length>0)for(let Le=0,ke=ye.length;Le<ke;Le++){const Ye=ye[Le];lo(Ae,me,M,Ye)}mt&&F.render(M);for(let Le=0,ke=ye.length;Le<ke;Le++){const Ye=ye[Le];oo(R,M,Ye,Ye.viewport)}}else me.length>0&&lo(Ae,me,M,U),mt&&F.render(M),oo(R,M,U)}ee!==null&&G===0&&(we.updateMultisampleRenderTarget(ee),we.updateRenderTargetMipmap(ee)),H&&D.end(P),M.isScene===!0&&M.onAfterRender(P,M,U),ue.resetDefaultState(),z=-1,q=null,x.pop(),x.length>0?(w=x[x.length-1],we.setTextureUnits(w.state.textureUnits),He===!0&&J.setGlobalState(P.clippingPlanes,w.state.camera)):w=null,g.pop(),g.length>0?R=g[g.length-1]:R=null,L!==null&&L.renderEnd()};function ss(M,U,K,H){if(M.visible===!1)return;if(M.layers.test(U.layers)){if(M.isGroup)K=M.renderOrder;else if(M.isLOD)M.autoUpdate===!0&&M.update(U);else if(M.isLight)w.pushLight(M),M.castShadow&&w.pushShadow(M);else if(M.isSprite){const Ae=U.isArrayCamera?$e:be;if(!M.frustumCulled||M.intersectsFrustum(Ae)){H&&ot.setFromMatrixPosition(M.matrixWorld).applyMatrix4(Je);const me=te.update(M),ye=M.material;ye.visible&&R.push(M,me,ye,K,ot.z,null,U)}}else if(M.isMesh||M.isLine||M.isPoints){const Ae=U.isArrayCamera?$e:be;if(!M.frustumCulled||M.intersectsFrustum(Ae)){const me=te.update(M),ye=M.material;if(H&&(M.boundingSphere!==void 0?(M.boundingSphere===null&&M.computeBoundingSphere(),ot.copy(M.boundingSphere.center)):(me.boundingSphere===null&&me.computeBoundingSphere(),ot.copy(me.boundingSphere.center)),ot.applyMatrix4(M.matrixWorld).applyMatrix4(Je)),Array.isArray(ye)){const Le=me.groups;for(let ke=0,Ye=Le.length;ke<Ye;ke++){const Re=Le[ke],Ke=ye[Re.materialIndex];Ke&&Ke.visible&&R.push(M,me,Ke,K,ot.z,Re,U)}}else ye.visible&&R.push(M,me,ye,K,ot.z,null,U)}}}const ge=M.children;for(let Ae=0,me=ge.length;Ae<me;Ae++)ss(ge[Ae],U,K,H)}function oo(M,U,K,H){const{opaque:W,transmissive:ge,transparent:Ae}=M;w.setupLightsView(K),He===!0&&J.setGlobalState(P.clippingPlanes,K),H&&fe.viewport(j.copy(H)),W.length>0&&sr(W,U,K),ge.length>0&&sr(ge,U,K),Ae.length>0&&sr(Ae,U,K),fe.buffers.depth.setTest(!0),fe.buffers.depth.setMask(!0),fe.buffers.color.setMask(!0),fe.setPolygonOffset(!1)}function lo(M,U,K,H){if((K.isScene===!0?K.overrideMaterial:null)!==null)return;if(w.state.transmissionRenderTarget[H.id]===void 0){const Re=Qe.has("EXT_color_buffer_half_float")||Qe.has("EXT_color_buffer_float");w.state.transmissionRenderTarget[H.id]=new qt(1,1,{generateMipmaps:!0,type:Re?Lt:Wt,minFilter:Ti,samples:Math.max(4,je.samples),stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Ze.workingColorSpace})}const ge=w.state.transmissionRenderTarget[H.id],Ae=H.viewport||j;ge.setSize(Ae.z*P.transmissionResolutionScale,Ae.w*P.transmissionResolutionScale);const me=P.getRenderTarget(),ye=P.getActiveCubeFace(),Le=P.getActiveMipmapLevel();P.setRenderTarget(ge),P.getClearColor(Y),ae=P.getClearAlpha(),ae<1&&P.setClearColor(16777215,.5),P.clear(),mt&&F.render(K);const ke=P.toneMapping;P.toneMapping=Ai;const Ye=H.viewport;if(H.viewport!==void 0&&(H.viewport=void 0),w.setupLightsView(H),He===!0&&J.setGlobalState(P.clippingPlanes,H),sr(M,K,H),we.updateMultisampleRenderTarget(ge),we.updateRenderTargetMipmap(ge),Qe.has("WEBGL_multisampled_render_to_texture")===!1){let Re=!1;for(let Ke=0,St=U.length;Ke<St;Ke++){const ct=U[Ke],{object:lt,geometry:Dt,material:Pe,group:Ot}=ct;if(Pe.side===yi&&lt.layers.test(H.layers)){const nt=Pe.side;Pe.side=zt,Pe.needsUpdate=!0,co(lt,K,H,Dt,Pe,Ot),Pe.side=nt,Pe.needsUpdate=!0,Re=!0}}Re===!0&&(we.updateMultisampleRenderTarget(ge),we.updateRenderTargetMipmap(ge))}P.setRenderTarget(me,ye,Le),P.setClearColor(Y,ae),Ye!==void 0&&(H.viewport=Ye),P.toneMapping=ke}function sr(M,U,K){const H=U.isScene===!0?U.overrideMaterial:null;for(let W=0,ge=M.length;W<ge;W++){const Ae=M[W],{object:me,geometry:ye,group:Le}=Ae;let ke=Ae.material;ke.allowOverride===!0&&H!==null&&(ke=H),me.layers.test(K.layers)&&co(me,U,K,ye,ke,Le)}}function co(M,U,K,H,W,ge){L!==null&&W.isNodeMaterial&&L.setObject(M,W),M.onBeforeRender(P,U,K,H,W,ge),M.modelViewMatrix.multiplyMatrices(K.matrixWorldInverse,M.matrixWorld),M.normalMatrix.getNormalMatrix(M.modelViewMatrix),W.onBeforeRender(P,U,K,H,M,ge),W.transparent===!0&&W.side===yi&&W.forceSinglePass===!1?(W.side=zt,W.needsUpdate=!0,P.renderBufferDirect(K,U,H,W,M,ge),W.side=$i,W.needsUpdate=!0,P.renderBufferDirect(K,U,H,W,M,ge),W.side=yi):P.renderBufferDirect(K,U,H,W,M,ge),M.onAfterRender(P,U,K,H,W,ge)}function ho(M){let U=0;for(const K of M)K.texture!==null&&U++;return U}function Cn(M,U,K){U.isScene!==!0&&(U=pt);const H=Ee.get(M),W=w.state.lights,ge=w.state.shadowsArray,Ae=W.state.version,me=Q.getParameters(M,W.state,ge,U,K,w.state.lightProbeGridArray),ye=Q.getProgramCacheKey(me);let Le=H.programs;H.environment=M.isMeshStandardMaterial||M.isMeshLambertMaterial||M.isMeshPhongMaterial?U.environment:null,H.fog=U.fog;const ke=M.isMeshStandardMaterial||M.isMeshLambertMaterial&&!M.envMap||M.isMeshPhongMaterial&&!M.envMap;H.envMap=A.get(M.envMap||H.environment,ke),H.envMapRotation=H.environment!==null&&M.envMap===null?U.environmentRotation:M.envMapRotation,Le===void 0&&(M.addEventListener("dispose",qe),Le=new Map,H.programs=Le,H.programVariants=new Map);let Ye=Le.get(ye);if(Ye!==void 0){if(H.currentProgram===Ye&&H.lightsStateVersion===Ae)return fo(M,me),Ye}else me.uniforms=Q.getUniforms(M),L!==null&&M.isNodeMaterial&&L.build(M,K,me),M.onBeforeCompile(me,P),Ye=Q.acquireProgram(me,ye),Le.set(ye,Ye),H.uniforms=me.uniforms;const Re=H.uniforms;return(!M.isShaderMaterial&&!M.isRawShaderMaterial||M.clipping===!0)&&(Re.clippingPlanes=J.uniform),fo(M,me),H.needsLights=Ac(M),H.lightsStateVersion=Ae,H.needsLights&&(Re.ambientLightColor.value=W.state.ambient,Re.lightProbe.value=W.state.probe,Re.sunLights.value=W.state.sun,Re.sunLightShadows.value=W.state.sunShadow,Re.directionalLights.value=W.state.directional,Re.directionalLightShadows.value=W.state.directionalShadow,Re.spotLights.value=W.state.spot,Re.spotLightShadows.value=W.state.spotShadow,Re.rectAreaLights.value=W.state.rectArea,Re.ltc_1.value=W.state.rectAreaLTC1,Re.ltc_2.value=W.state.rectAreaLTC2,Re.pointLights.value=W.state.point,Re.pointLightShadows.value=W.state.pointShadow,Re.hemisphereLights.value=W.state.hemi,Re.sunShadowMatrix.value=W.state.sunShadowMatrix,Re.sunShadowCascade.value=W.state.sunShadowCascade,Re.directionalShadowMatrix.value=W.state.directionalShadowMatrix,Re.spotLightMatrix.value=W.state.spotLightMatrix,Re.spotLightMap.value=W.state.spotLightMap,Re.pointShadowMatrix.value=W.state.pointShadowMatrix),H.numLightProbeGrids=ho(w.state.lightProbeGridArray),H.currentProgram=Ye,H.uniformsList=null,Ye}function Ec(M,U,K,H,W){const ge=Ee.get(M),Ae=ge.currentProgram.id+","+H+","+W;let me=ge.programVariants.get(Ae);return me===void 0?(me=Cn(M,U,K),ge.programVariants.set(Ae,me)):(ge.currentProgram=me,ge.uniformsList=null,ge.outputColorSpace=H,ge.toneMapping=W),me}function uo(M){if(M.uniformsList===null){const U=M.currentProgram.getUniforms();M.uniformsList=Vr.seqWithValue(U.seq,M.uniforms)}return M.uniformsList}function fo(M,U){const K=Ee.get(M);K.outputColorSpace=U.outputColorSpace,K.batching=U.batching,K.batchingColor=U.batchingColor,K.instancing=U.instancing,K.instancingColor=U.instancingColor,K.instancingMorph=U.instancingMorph,K.skinning=U.skinning,K.morphTargets=U.morphTargets,K.morphNormals=U.morphNormals,K.morphColors=U.morphColors,K.morphTargetsCount=U.morphTargetsCount,K.numClippingPlanes=U.numClippingPlanes,K.numIntersection=U.numClipIntersection,K.vertexAlphas=U.vertexAlphas,K.vertexTangents=U.vertexTangents,K.toneMapping=U.toneMapping}function Tc(M,U,K,H,W){U.isScene!==!0&&(U=pt),we.resetTextureUnits();const ge=U.fog,Ae=H.isMeshStandardMaterial||H.isMeshLambertMaterial||H.isMeshPhongMaterial?U.environment:null,me=ee===null?P.outputColorSpace:ee.isXRRenderTarget===!0?ee.texture.colorSpace:Ze.workingColorSpace,ye=H.isMeshStandardMaterial||H.isMeshLambertMaterial&&!H.envMap||H.isMeshPhongMaterial&&!H.envMap,Le=A.get(H.envMap||Ae,ye),ke=H.vertexColors===!0&&!!K.attributes.color&&K.attributes.color.itemSize===4,Ye=!!K.attributes.tangent&&(!!H.normalMap||H.anisotropy>0),Re=!!K.morphAttributes.position,Ke=!!K.morphAttributes.normal,St=!!K.morphAttributes.color;let ct=Ai;H.toneMapped&&(ee===null||ee.isXRRenderTarget===!0)&&(ct=P.toneMapping);const lt=K.morphAttributes.position||K.morphAttributes.normal||K.morphAttributes.color,Dt=lt!==void 0?lt.length:0,Pe=Ee.get(H),Ot=w.state.lights;if(He===!0&&(it===!0||M!==q)){const ht=M===q&&H.id===z;J.setState(H,M,ht)}let nt=!1,Wi=!1;H.version===Pe.__version?Pe.needsLights&&Pe.lightsStateVersion!==Ot.state.version||W.isBatchedMesh&&Pe.batching===!1||!W.isBatchedMesh&&Pe.batching===!0||W.isBatchedMesh&&Pe.batchingColor===!0&&W._colorsTexture===null||W.isBatchedMesh&&Pe.batchingColor===!1&&W._colorsTexture!==null||W.isInstancedMesh&&Pe.instancing===!1||!W.isInstancedMesh&&Pe.instancing===!0||W.isSkinnedMesh&&Pe.skinning===!1||!W.isSkinnedMesh&&Pe.skinning===!0||W.isInstancedMesh&&Pe.instancingColor===!0&&W.instanceColor===null||W.isInstancedMesh&&Pe.instancingColor===!1&&W.instanceColor!==null||W.isInstancedMesh&&Pe.instancingMorph===!0&&W.morphTexture===null||W.isInstancedMesh&&Pe.instancingMorph===!1&&W.morphTexture!==null||Pe.envMap!==Le||H.fog===!0&&Pe.fog!==ge||Pe.numClippingPlanes!==void 0&&(Pe.numClippingPlanes!==J.numPlanes||Pe.numIntersection!==J.numIntersection)||Pe.vertexAlphas!==ke||Pe.vertexTangents!==Ye||Pe.morphTargets!==Re||Pe.morphNormals!==Ke||Pe.morphColors!==St||Pe.morphTargetsCount!==Dt||Pe.numLightProbeGrids!==ho(w.state.lightProbeGridArray)?nt=!0:(Pe.outputColorSpace!==me||Pe.toneMapping!==ct)&&(Wi=!0):(nt=!0,Pe.__version=H.version);let Ft=Pe.currentProgram;(nt===!0||Wi===!0)&&(Ft=Wi===!0?Ec(H,U,W,me,ct):Cn(H,U,W),L&&H.isNodeMaterial&&L.onUpdateProgram(H,Ft,Pe));let ar=!1,Ci=!1,Xi=!1;const et=Ft.getUniforms(),Ct=Pe.uniforms;if(fe.useProgram(Ft.program)&&(ar=!0,Ci=!0,Xi=!0),H.id!==z&&(z=H.id,Ci=!0),ar||q!==M){fe.buffers.depth.getReversed()&&M.reversedDepth!==!0&&(M._reversedDepth=!0,M.updateProjectionMatrix()),et.setValue(B,"projectionMatrix",M.projectionMatrix),et.setValue(B,"viewMatrix",M.matrixWorldInverse);const At=et.map.cameraPosition;At!==void 0&&At.setValue(B,ut.setFromMatrixPosition(M.matrixWorld)),je.logarithmicDepthBuffer&&et.setValue(B,"logDepthBufFC",2/(Math.log(M.far+1)/Math.LN2)),(H.isMeshPhongMaterial||H.isMeshToonMaterial||H.isMeshLambertMaterial||H.isMeshBasicMaterial||H.isMeshStandardMaterial||H.isShaderMaterial)&&et.setValue(B,"isOrthographic",M.isOrthographicCamera===!0),q!==M&&(q=M,Ci=!0,Xi=!0)}if(Pe.needsLights&&(Ot.state.sunShadowMap.length>0&&et.setValue(B,"sunShadowMap",Ot.state.sunShadowMap,we),Ot.state.directionalShadowMap.length>0&&et.setValue(B,"directionalShadowMap",Ot.state.directionalShadowMap,we),Ot.state.spotShadowMap.length>0&&et.setValue(B,"spotShadowMap",Ot.state.spotShadowMap,we),Ot.state.pointShadowMap.length>0&&et.setValue(B,"pointShadowMap",Ot.state.pointShadowMap,we)),W.isSkinnedMesh){et.setOptional(B,W,"bindMatrix"),et.setOptional(B,W,"bindMatrixInverse");const ht=W.skeleton;ht&&(ht.boneTexture===null&&ht.computeBoneTexture(),et.setValue(B,"boneTexture",ht.boneTexture,we))}W.isBatchedMesh&&(et.setOptional(B,W,"batchingTexture"),et.setValue(B,"batchingTexture",W._matricesTexture,we),et.setOptional(B,W,"batchingIdTexture"),et.setValue(B,"batchingIdTexture",W._indirectTexture,we),et.setOptional(B,W,"batchingColorTexture"),W._colorsTexture!==null&&et.setValue(B,"batchingColorTexture",W._colorsTexture,we));const ei=K.morphAttributes;if((ei.position!==void 0||ei.normal!==void 0||ei.color!==void 0)&&$.update(W,K,Ft),(Ci||Pe.receiveShadow!==W.receiveShadow)&&(Pe.receiveShadow=W.receiveShadow,et.setValue(B,"receiveShadow",W.receiveShadow)),(H.isMeshStandardMaterial||H.isMeshLambertMaterial||H.isMeshPhongMaterial)&&H.envMap===null&&U.environment!==null&&(Ct.envMapIntensity.value=U.environmentIntensity),Ct.dfgLUT!==void 0&&(Ct.dfgLUT.value=ug()),Ci){if(et.setValue(B,"toneMappingExposure",P.toneMappingExposure),Pe.needsLights&&wc(Ct,Xi),ge&&H.fog===!0&&re.refreshFogUniforms(Ct,ge),re.refreshMaterialUniforms(Ct,H,de,xe,w.state.transmissionRenderTarget[M.id]),Pe.needsLights&&Pe.numLightProbeGrids>0){const ht=b;let At=0;for(const mi of w.state.lightProbeGridArray)mi.texture!==null&&(ht.textures[At]=mi.texture,ht.min[At]=mi.boundingBox.min,ht.max[At]=mi.boundingBox.max,ht.resolution[At]=mi.resolution,At++);for(const mi in ht)ht[mi].length=At;Ct.probesSH.value=ht.textures,Ct.probesMin.value=ht.min,Ct.probesMax.value=ht.max,Ct.probesResolution.value=ht.resolution}Vr.upload(B,uo(Pe),Ct,we)}if(H.isShaderMaterial&&H.uniformsNeedUpdate===!0&&(Vr.upload(B,uo(Pe),Ct,we),H.uniformsNeedUpdate=!1),H.isSpriteMaterial&&et.setValue(B,"center",W.center),et.setValue(B,"modelViewMatrix",W.modelViewMatrix),et.setValue(B,"normalMatrix",W.normalMatrix),et.setValue(B,"modelMatrix",W.matrixWorld),H.uniformsGroups!==void 0){const ht=H.uniformsGroups;for(let At=0,mi=ht.length;At<mi;At++){const mo=ht[At];Ce.update(mo,Ft),Ce.bind(mo,Ft)}}return Ft}function wc(M,U){M.ambientLightColor.needsUpdate=U,M.lightProbe.needsUpdate=U,M.sunLights.needsUpdate=U,M.sunLightShadows.needsUpdate=U,M.directionalLights.needsUpdate=U,M.directionalLightShadows.needsUpdate=U,M.pointLights.needsUpdate=U,M.pointLightShadows.needsUpdate=U,M.spotLights.needsUpdate=U,M.spotLightShadows.needsUpdate=U,M.rectAreaLights.needsUpdate=U,M.hemisphereLights.needsUpdate=U}function Ac(M){return M.isMeshLambertMaterial||M.isMeshToonMaterial||M.isMeshPhongMaterial||M.isMeshStandardMaterial||M.isShadowMaterial||M.isShaderMaterial&&M.lights===!0}this.getActiveCubeFace=function(){return O},this.getActiveMipmapLevel=function(){return G},this.getRenderTarget=function(){return ee},this.setRenderTargetTextures=function(M,U,K){const H=Ee.get(M);H.__autoAllocateDepthBuffer=M.resolveDepthBuffer===!1,H.__autoAllocateDepthBuffer===!1&&(H.__useRenderToTexture=!1),Ee.get(M.texture).__webglTexture=U,Ee.get(M.depthTexture).__webglTexture=H.__autoAllocateDepthBuffer?void 0:K,H.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(M,U){const K=Ee.get(M);K.__webglFramebuffer=U,K.__useDefaultFramebuffer=U===void 0},this.setRenderTarget=function(M,U=0,K=0){ee=M,O=U,G=K;let H=null,W=!1,ge=!1;if(M){const me=Ee.get(M);if(me.__useDefaultFramebuffer!==void 0){fe.bindFramebuffer(B.FRAMEBUFFER,me.__webglFramebuffer),j.copy(M.viewport),se.copy(M.scissor),Se=M.scissorTest,fe.viewport(j),fe.scissor(se),fe.setScissorTest(Se),z=-1;return}else if(me.__webglFramebuffer===void 0)we.setupRenderTarget(M);else if(me.__hasExternalTextures)we.rebindTextures(M,Ee.get(M.texture).__webglTexture,Ee.get(M.depthTexture).__webglTexture);else if(M.depthBuffer){const ke=M.depthTexture;if(me.__boundDepthTexture!==ke){if(ke!==null&&Ee.has(ke)&&(M.width!==ke.image.width||M.height!==ke.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");we.setupDepthRenderbuffer(M)}}const ye=M.texture;(ye.isData3DTexture||ye.isDataArrayTexture||ye.isCompressedArrayTexture)&&(ge=!0);const Le=Ee.get(M).__webglFramebuffer;M.isWebGLCubeRenderTarget?(Array.isArray(Le[U])?H=Le[U][K]:H=Le[U],W=!0):M.samples>0&&we.useMultisampledRTT(M)===!1?H=Ee.get(M).__webglMultisampledFramebuffer:Array.isArray(Le)?H=Le[K]:H=Le,j.copy(M.viewport),se.copy(M.scissor),Se=M.scissorTest}else j.copy(Me).multiplyScalar(de).floor(),se.copy(Ne).multiplyScalar(de).floor(),Se=Ie;if(K!==0&&(H=N),fe.bindFramebuffer(B.FRAMEBUFFER,H)&&fe.drawBuffers(M,H),fe.viewport(j),fe.scissor(se),fe.setScissorTest(Se),W){const me=Ee.get(M.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_CUBE_MAP_POSITIVE_X+U,me.__webglTexture,K)}else if(ge){const me=U;for(let ye=0;ye<M.textures.length;ye++){const Le=Ee.get(M.textures[ye]);B.framebufferTextureLayer(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0+ye,Le.__webglTexture,K,me)}}else if(M!==null&&K!==0){const me=Ee.get(M.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,me.__webglTexture,K)}z=-1};function po(M){const U=Ee.get(M);return(U.__readFormat!==M.format||U.__readType!==M.type)&&(U.__readFormat=M.format,U.__readType=M.type,U.__formatReadable=je.textureFormatReadable(M.format),U.__typeReadable=je.textureTypeReadable(M.type)),U}this.readRenderTargetPixels=function(M,U,K,H,W,ge,Ae,me=0){if(!(M&&M.isWebGLRenderTarget)){tt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let ye=Ee.get(M).__webglFramebuffer;if(M.isWebGLCubeRenderTarget&&Ae!==void 0&&(ye=ye[Ae],Array.isArray(ye)&&(ye=ye[0])),ye){fe.bindFramebuffer(B.FRAMEBUFFER,ye);try{const Le=M.textures[me],ke=Le.format,Ye=Le.type;M.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+me);const Re=po(Le);if(Re.__formatReadable===!1){tt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Re.__typeReadable===!1){tt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}U>=0&&U<=M.width-H&&K>=0&&K<=M.height-W&&B.readPixels(U,K,H,W,ne.convert(ke),ne.convert(Ye),ge)}finally{const Le=ee!==null?Ee.get(ee).__webglFramebuffer:null;fe.bindFramebuffer(B.FRAMEBUFFER,Le)}}},this.readRenderTargetPixelsAsync=async function(M,U,K,H,W,ge,Ae,me=0){if(!(M&&M.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let ye=Ee.get(M).__webglFramebuffer;if(M.isWebGLCubeRenderTarget&&Ae!==void 0&&(ye=ye[Ae],Array.isArray(ye)&&(ye=ye[0])),ye)if(U>=0&&U<=M.width-H&&K>=0&&K<=M.height-W){fe.bindFramebuffer(B.FRAMEBUFFER,ye);const Le=M.textures[me],ke=Le.format,Ye=Le.type;M.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+me);const Re=po(Le);if(Re.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Re.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const Ke=B.createBuffer();B.bindBuffer(B.PIXEL_PACK_BUFFER,Ke),B.bufferData(B.PIXEL_PACK_BUFFER,ge.byteLength,B.STREAM_READ),B.readPixels(U,K,H,W,ne.convert(ke),ne.convert(Ye),0),B.bindBuffer(B.PIXEL_PACK_BUFFER,null);const St=ee!==null?Ee.get(ee).__webglFramebuffer:null;fe.bindFramebuffer(B.FRAMEBUFFER,St);const ct=B.fenceSync(B.SYNC_GPU_COMMANDS_COMPLETE,0);return B.flush(),await sd(B,ct,4),B.bindBuffer(B.PIXEL_PACK_BUFFER,Ke),B.getBufferSubData(B.PIXEL_PACK_BUFFER,0,ge),B.bindBuffer(B.PIXEL_PACK_BUFFER,null),B.deleteBuffer(Ke),B.deleteSync(ct),ge}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(M,U=null,K=0){const H=Math.pow(2,-K),W=Math.floor(M.image.width*H),ge=Math.floor(M.image.height*H),Ae=U!==null?U.x:0,me=U!==null?U.y:0;we.setTexture2D(M,0),B.copyTexSubImage2D(B.TEXTURE_2D,K,0,0,Ae,me,W,ge),fe.unbindTexture()},this.copyTextureToTexture=function(M,U,K=null,H=null,W=0,ge=0){let Ae,me,ye,Le,ke,Ye,Re,Ke,St;const ct=M.isCompressedTexture?M.mipmaps[ge]:M.image;if(K!==null)Ae=K.max.x-K.min.x,me=K.max.y-K.min.y,ye=K.isBox3?K.max.z-K.min.z:1,Le=K.min.x,ke=K.min.y,Ye=K.isBox3?K.min.z:0;else{const et=Math.pow(2,-W);Ae=Math.floor(ct.width*et),me=Math.floor(ct.height*et),M.isDataArrayTexture?ye=ct.depth:M.isData3DTexture?ye=Math.floor(ct.depth*et):ye=1,Le=0,ke=0,Ye=0}H!==null?(Re=H.x,Ke=H.y,St=H.z):(Re=0,Ke=0,St=0);const lt=ne.convert(U.format),Dt=ne.convert(U.type);let Pe;U.isData3DTexture?(we.setTexture3D(U,0),Pe=B.TEXTURE_3D):U.isDataArrayTexture||U.isCompressedArrayTexture?(we.setTexture2DArray(U,0),Pe=B.TEXTURE_2D_ARRAY):(we.setTexture2D(U,0),Pe=B.TEXTURE_2D),fe.activeTexture(B.TEXTURE0),fe.pixelStorei(B.UNPACK_FLIP_Y_WEBGL,U.flipY),fe.pixelStorei(B.UNPACK_PREMULTIPLY_ALPHA_WEBGL,U.premultiplyAlpha),fe.pixelStorei(B.UNPACK_ALIGNMENT,U.unpackAlignment);const Ot=fe.getParameter(B.UNPACK_ROW_LENGTH),nt=fe.getParameter(B.UNPACK_IMAGE_HEIGHT),Wi=fe.getParameter(B.UNPACK_SKIP_PIXELS),Ft=fe.getParameter(B.UNPACK_SKIP_ROWS),ar=fe.getParameter(B.UNPACK_SKIP_IMAGES);fe.pixelStorei(B.UNPACK_ROW_LENGTH,ct.width),fe.pixelStorei(B.UNPACK_IMAGE_HEIGHT,ct.height),fe.pixelStorei(B.UNPACK_SKIP_PIXELS,Le),fe.pixelStorei(B.UNPACK_SKIP_ROWS,ke),fe.pixelStorei(B.UNPACK_SKIP_IMAGES,Ye);const Ci=M.isDataArrayTexture||M.isData3DTexture,Xi=U.isDataArrayTexture||U.isData3DTexture;if(M.isDepthTexture){const et=Ee.get(M),Ct=Ee.get(U),ei=Ee.get(et.__renderTarget),ht=Ee.get(Ct.__renderTarget);fe.bindFramebuffer(B.READ_FRAMEBUFFER,ei.__webglFramebuffer),fe.bindFramebuffer(B.DRAW_FRAMEBUFFER,ht.__webglFramebuffer);for(let At=0;At<ye;At++)Ci&&(B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,Ee.get(M).__webglTexture,W,Ye+At),B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,Ee.get(U).__webglTexture,ge,St+At)),B.blitFramebuffer(Le,ke,Le+Ae,ke+me,Re,Ke,Re+Ae,Ke+me,B.DEPTH_BUFFER_BIT,B.NEAREST);fe.bindFramebuffer(B.READ_FRAMEBUFFER,null),fe.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else if(W!==0||M.isRenderTargetTexture||Ee.has(M)){const et=Ee.get(M),Ct=Ee.get(U);fe.bindFramebuffer(B.READ_FRAMEBUFFER,T),fe.bindFramebuffer(B.DRAW_FRAMEBUFFER,I);for(let ei=0;ei<ye;ei++)Ci?B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,et.__webglTexture,W,Ye+ei):B.framebufferTexture2D(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,et.__webglTexture,W),Xi?B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,Ct.__webglTexture,ge,St+ei):B.framebufferTexture2D(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,Ct.__webglTexture,ge),W!==0?B.blitFramebuffer(Le,ke,Le+Ae,ke+me,Re,Ke,Re+Ae,Ke+me,B.COLOR_BUFFER_BIT,B.NEAREST):Xi?B.copyTexSubImage3D(Pe,ge,Re,Ke,St+ei,Le,ke,Ae,me):B.copyTexSubImage2D(Pe,ge,Re,Ke,Le,ke,Ae,me);fe.bindFramebuffer(B.READ_FRAMEBUFFER,null),fe.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else Xi?M.isDataTexture||M.isData3DTexture?B.texSubImage3D(Pe,ge,Re,Ke,St,Ae,me,ye,lt,Dt,ct.data):U.isCompressedArrayTexture?B.compressedTexSubImage3D(Pe,ge,Re,Ke,St,Ae,me,ye,lt,ct.data):B.texSubImage3D(Pe,ge,Re,Ke,St,Ae,me,ye,lt,Dt,ct):M.isDataTexture?B.texSubImage2D(B.TEXTURE_2D,ge,Re,Ke,Ae,me,lt,Dt,ct.data):M.isCompressedTexture?B.compressedTexSubImage2D(B.TEXTURE_2D,ge,Re,Ke,ct.width,ct.height,lt,ct.data):B.texSubImage2D(B.TEXTURE_2D,ge,Re,Ke,Ae,me,lt,Dt,ct);fe.pixelStorei(B.UNPACK_ROW_LENGTH,Ot),fe.pixelStorei(B.UNPACK_IMAGE_HEIGHT,nt),fe.pixelStorei(B.UNPACK_SKIP_PIXELS,Wi),fe.pixelStorei(B.UNPACK_SKIP_ROWS,Ft),fe.pixelStorei(B.UNPACK_SKIP_IMAGES,ar),ge===0&&U.generateMipmaps===!0&&U.mipmapsAutoUpdate===!0&&B.generateMipmap(Pe),fe.unbindTexture()},this.initRenderTarget=function(M){Ee.get(M).__webglFramebuffer===void 0&&we.setupRenderTarget(M)},this.initTexture=function(M){M.isCubeTexture?we.setTextureCube(M,0):M.isData3DTexture?we.setTexture3D(M,0):M.isDataArrayTexture||M.isCompressedArrayTexture?we.setTexture2DArray(M,0):we.setTexture2D(M,0),fe.unbindTexture()},this.resetState=function(){O=0,G=0,ee=null,fe.reset(),ue.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return li}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorSpace=Ze._getDrawingBufferColorSpace(e),t.unpackColorSpace=Ze._getUnpackColorSpace()}}const Ml={type:"change"},to={type:"start"},vc={type:"end"},Fr=new Ya,bl=new bi,pg=Math.cos(70*Gt.DEG2RAD),Mt=new V,Ht=2*Math.PI,rt={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},Ns=1e-6;class mg extends vh{constructor(e,t=null){super(e,t),this.state=rt.NONE,this.target=new V,this.cursor=new V,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:Sn.ROTATE,MIDDLE:Sn.DOLLY,RIGHT:Sn.PAN},this.touches={ONE:vn.ROTATE,TWO:vn.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._cursorStyle="auto",this._domElementKeyEvents=null,this._lastPosition=new V,this._lastQuaternion=new ki,this._lastTargetPosition=new V,this._quat=new ki().setFromUnitVectors(e.up,new V(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new jo,this._sphericalDelta=new jo,this._scale=1,this._panOffset=new V,this._rotateStart=new Be,this._rotateEnd=new Be,this._rotateDelta=new Be,this._panStart=new Be,this._panEnd=new Be,this._panDelta=new Be,this._dollyStart=new Be,this._dollyEnd=new Be,this._dollyDelta=new Be,this._dollyDirection=new V,this._mouse=new Be,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=_g.bind(this),this._onPointerDown=gg.bind(this),this._onPointerUp=vg.bind(this),this._onContextMenu=Tg.bind(this),this._onMouseWheel=Mg.bind(this),this._onKeyDown=bg.bind(this),this._onTouchStart=yg.bind(this),this._onTouchMove=Eg.bind(this),this._onMouseDown=Sg.bind(this),this._onMouseMove=xg.bind(this),this._interceptControlDown=wg.bind(this),this._interceptControlUp=Ag.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}set cursorStyle(e){this._cursorStyle=e,e==="grab"?this.domElement.style.cursor="grab":this.domElement.style.cursor="auto"}get cursorStyle(){return this._cursorStyle}connect(e){super.connect(e),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.ownerDocument.addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.state=rt.NONE,this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.ownerDocument.removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{capture:!0}),this._controlActive=!1,this._pointers.length=0,this._pointerPositions={},this.domElement.style.touchAction="",this.domElement.style.cursor="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(e){e.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=e}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(Ml),this.update(),this.state=rt.NONE}pan(e,t){this._pan(e,t),this.update()}dollyIn(e){this._dollyIn(e),this.update()}dollyOut(e){this._dollyOut(e),this.update()}rotateLeft(e){this._rotateLeft(e),this.update()}rotateUp(e){this._rotateUp(e),this.update()}update(e=null){const t=this.object.position;Mt.copy(t).sub(this.target),Mt.applyQuaternion(this._quat),this._spherical.setFromVector3(Mt),this.autoRotate&&this.state===rt.NONE&&this._rotateLeft(this._getAutoRotationAngle(e)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let i=this.minAzimuthAngle,r=this.maxAzimuthAngle;isFinite(i)&&isFinite(r)&&(i<-Math.PI?i+=Ht:i>Math.PI&&(i-=Ht),r<-Math.PI?r+=Ht:r>Math.PI&&(r-=Ht),i<=r?this._spherical.theta=Math.max(i,Math.min(r,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(i+r)/2?Math.max(i,this._spherical.theta):Math.min(r,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let s=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{const a=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),s=a!=this._spherical.radius}if(Mt.setFromSpherical(this._spherical),Mt.applyQuaternion(this._quatInverse),t.copy(this.target).add(Mt),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let a=null;if(this.object.isPerspectiveCamera){const o=Mt.length();a=this._clampDistance(o*this._scale);const c=o-a;this.object.position.addScaledVector(this._dollyDirection,c),this.object.updateMatrixWorld(),s=!!c}else if(this.object.isOrthographicCamera){const o=new V(this._mouse.x,this._mouse.y,0);o.unproject(this.object);const c=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),s=c!==this.object.zoom;const l=new V(this._mouse.x,this._mouse.y,0);l.unproject(this.object),this.object.position.sub(l).add(o),this.object.updateMatrixWorld(),a=Mt.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;a!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(a).add(this.object.position):(Fr.origin.copy(this.object.position),Fr.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(Fr.direction))<pg?this.object.lookAt(this.target):(bl.setFromNormalAndCoplanarPoint(this.object.up,this.target),Fr.intersectPlane(bl,this.target))))}else if(this.object.isOrthographicCamera){const a=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),a!==this.object.zoom&&(this.object.updateProjectionMatrix(),s=!0)}return this._scale=1,this._performCursorZoom=!1,s||this._lastPosition.distanceToSquared(this.object.position)>Ns||8*(1-this._lastQuaternion.dot(this.object.quaternion))>Ns||this._lastTargetPosition.distanceToSquared(this.target)>Ns?(this.dispatchEvent(Ml),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(e){return e!==null?Ht/60*this.autoRotateSpeed*e:Ht/60/60*this.autoRotateSpeed}_getZoomScale(e){const t=Math.abs(e*.01);return Math.pow(.95,this.zoomSpeed*t)}_rotateLeft(e){this._sphericalDelta.theta-=e}_rotateUp(e){this._sphericalDelta.phi-=e}_panLeft(e,t){Mt.setFromMatrixColumn(t,0),Mt.multiplyScalar(-e),this._panOffset.add(Mt)}_panUp(e,t){this.screenSpacePanning===!0?Mt.setFromMatrixColumn(t,1):(Mt.setFromMatrixColumn(t,0),Mt.crossVectors(this.object.up,Mt)),Mt.multiplyScalar(e),this._panOffset.add(Mt)}_pan(e,t){const i=this.domElement;if(this.object.isPerspectiveCamera){const r=this.object.position;Mt.copy(r).sub(this.target);let s=Mt.length();s*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*e*s/i.clientHeight,this.object.matrix),this._panUp(2*t*s/i.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(e*(this.object.right-this.object.left)/this.object.zoom/i.clientWidth,this.object.matrix),this._panUp(t*(this.object.top-this.object.bottom)/this.object.zoom/i.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(e,t){if(!this.zoomToCursor)return;this._performCursorZoom=!0;const i=this.domElement.getBoundingClientRect(),r=e-i.left,s=t-i.top,a=i.width,o=i.height;this._mouse.x=r/a*2-1,this._mouse.y=-(s/o)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(e){return Math.max(this.minDistance,Math.min(this.maxDistance,e))}_handleMouseDownRotate(e){this._rotateStart.set(e.clientX,e.clientY)}_handleMouseDownDolly(e){this._updateZoomParameters(e.clientX,e.clientY),this._dollyStart.set(e.clientX,e.clientY)}_handleMouseDownPan(e){this._panStart.set(e.clientX,e.clientY)}_handleMouseMoveRotate(e){this._rotateEnd.set(e.clientX,e.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const t=this.domElement;this._rotateLeft(Ht*this._rotateDelta.x/t.clientHeight),this._rotateUp(Ht*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(e){this._dollyEnd.set(e.clientX,e.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.zoomToCursor&&(this._performCursorZoom=!0,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()),this.update()}_handleMouseMovePan(e){this._panEnd.set(e.clientX,e.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(e){this._updateZoomParameters(e.clientX,e.clientY),e.deltaY<0?this._dollyIn(this._getZoomScale(e.deltaY)):e.deltaY>0&&this._dollyOut(this._getZoomScale(e.deltaY)),this.update()}_handleKeyDown(e){let t=!1;switch(e.code){case this.keys.UP:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(Ht*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),t=!0;break;case this.keys.BOTTOM:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(-Ht*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),t=!0;break;case this.keys.LEFT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(Ht*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),t=!0;break;case this.keys.RIGHT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(-Ht*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),t=!0;break}t&&(e.preventDefault(),this.update())}_handleTouchStartRotate(e){if(this._pointers.length===1)this._rotateStart.set(e.pageX,e.pageY);else{const t=this._getSecondPointerPosition(e),i=.5*(e.pageX+t.x),r=.5*(e.pageY+t.y);this._rotateStart.set(i,r)}}_handleTouchStartPan(e){if(this._pointers.length===1)this._panStart.set(e.pageX,e.pageY);else{const t=this._getSecondPointerPosition(e),i=.5*(e.pageX+t.x),r=.5*(e.pageY+t.y);this._panStart.set(i,r)}}_handleTouchStartDolly(e){const t=this._getSecondPointerPosition(e),i=e.pageX-t.x,r=e.pageY-t.y,s=Math.sqrt(i*i+r*r);this._dollyStart.set(0,s)}_handleTouchStartDollyPan(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enablePan&&this._handleTouchStartPan(e)}_handleTouchStartDollyRotate(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enableRotate&&this._handleTouchStartRotate(e)}_handleTouchMoveRotate(e){if(this._pointers.length==1)this._rotateEnd.set(e.pageX,e.pageY);else{const i=this._getSecondPointerPosition(e),r=.5*(e.pageX+i.x),s=.5*(e.pageY+i.y);this._rotateEnd.set(r,s)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const t=this.domElement;this._rotateLeft(Ht*this._rotateDelta.x/t.clientHeight),this._rotateUp(Ht*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(e){if(this._pointers.length===1)this._panEnd.set(e.pageX,e.pageY);else{const t=this._getSecondPointerPosition(e),i=.5*(e.pageX+t.x),r=.5*(e.pageY+t.y);this._panEnd.set(i,r)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(e){const t=this._getSecondPointerPosition(e),i=e.pageX-t.x,r=e.pageY-t.y,s=Math.sqrt(i*i+r*r);this._dollyEnd.set(0,s),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);const a=(e.pageX+t.x)*.5,o=(e.pageY+t.y)*.5;this._updateZoomParameters(a,o)}_handleTouchMoveDollyPan(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enablePan&&this._handleTouchMovePan(e)}_handleTouchMoveDollyRotate(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enableRotate&&this._handleTouchMoveRotate(e)}_addPointer(e){this._pointers.push(e.pointerId)}_removePointer(e){delete this._pointerPositions[e.pointerId];for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId){this._pointers.splice(t,1);return}}_isTrackingPointer(e){for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId)return!0;return!1}_trackPointer(e){let t=this._pointerPositions[e.pointerId];t===void 0&&(t=new Be,this._pointerPositions[e.pointerId]=t),t.set(e.pageX,e.pageY)}_getSecondPointerPosition(e){const t=e.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[t]}_customWheelEvent(e){const t=e.deltaMode,i={clientX:e.clientX,clientY:e.clientY,deltaY:e.deltaY};switch(t){case 1:i.deltaY*=16;break;case 2:i.deltaY*=100;break}return e.ctrlKey&&!this._controlActive&&(i.deltaY*=10),i}}function gg(n){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(n.pointerId),this.domElement.ownerDocument.addEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(n)&&(this._addPointer(n),n.pointerType==="touch"?this._onTouchStart(n):this._onMouseDown(n),this._cursorStyle==="grab"&&(this.domElement.style.cursor="grabbing")))}function _g(n){this.enabled!==!1&&(n.pointerType==="touch"?this._onTouchMove(n):this._onMouseMove(n))}function vg(n){switch(this._removePointer(n),this._pointers.length){case 0:this.domElement.releasePointerCapture(n.pointerId),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(vc),this.state=rt.NONE,this._cursorStyle==="grab"&&(this.domElement.style.cursor="grab");break;case 1:const e=this._pointers[0],t=this._pointerPositions[e];this._onTouchStart({pointerId:e,pageX:t.x,pageY:t.y});break}}function Sg(n){let e;switch(n.button){case 0:e=this.mouseButtons.LEFT;break;case 1:e=this.mouseButtons.MIDDLE;break;case 2:e=this.mouseButtons.RIGHT;break;default:e=-1}switch(e){case Sn.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(n),this.state=rt.DOLLY;break;case Sn.ROTATE:if(n.ctrlKey||n.metaKey||n.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(n),this.state=rt.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(n),this.state=rt.ROTATE}break;case Sn.PAN:if(n.ctrlKey||n.metaKey||n.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(n),this.state=rt.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(n),this.state=rt.PAN}break;default:this.state=rt.NONE}this.state!==rt.NONE&&this.dispatchEvent(to)}function xg(n){switch(this.state){case rt.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(n);break;case rt.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(n);break;case rt.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(n);break}}function Mg(n){this.enabled===!1||this.enableZoom===!1||this.state!==rt.NONE||(n.preventDefault(),this.dispatchEvent(to),this._handleMouseWheel(this._customWheelEvent(n)),this.dispatchEvent(vc))}function bg(n){this.enabled!==!1&&this._handleKeyDown(n)}function yg(n){switch(this._trackPointer(n),this._pointers.length){case 1:switch(this.touches.ONE){case vn.ROTATE:if(this.enableRotate===!1){this.state=rt.NONE;break}this._handleTouchStartRotate(n),this.state=rt.TOUCH_ROTATE;break;case vn.PAN:if(this.enablePan===!1){this.state=rt.NONE;break}this._handleTouchStartPan(n),this.state=rt.TOUCH_PAN;break;default:this.state=rt.NONE}break;case 2:switch(this.touches.TWO){case vn.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(n),this.state=rt.TOUCH_DOLLY_PAN;break;case vn.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(n),this.state=rt.TOUCH_DOLLY_ROTATE;break;default:this.state=rt.NONE}break;default:this.state=rt.NONE}this.state!==rt.NONE&&this.dispatchEvent(to)}function Eg(n){switch(this._trackPointer(n),this.state){case rt.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(n),this.update();break;case rt.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(n),this.update();break;case rt.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(n),this.update();break;case rt.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(n),this.update();break;default:this.state=rt.NONE}}function Tg(n){this.enabled!==!1&&n.preventDefault()}function wg(n){n.key==="Control"&&(this._controlActive=!0,this.domElement.ownerDocument.addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function Ag(n){n.key==="Control"&&(this._controlActive=!1,this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}class Rg extends ch{constructor(e){super(e),this.type=Lt}parse(e){const a=function(x,D){switch(x){case 1:throw new Error("THREE.HDRLoader: Read Error: "+(D||""));case 2:throw new Error("THREE.HDRLoader: Write Error: "+(D||""));case 3:throw new Error("THREE.HDRLoader: Bad File Format: "+(D||""));default:case 4:throw new Error("THREE.HDRLoader: Memory Error: "+(D||""))}},p=function(x,D,P){D=D||1024;let L=x.pos,N=-1,T=0,I="",O=String.fromCharCode.apply(null,new Uint16Array(x.subarray(L,L+128)));for(;0>(N=O.indexOf(`
`))&&T<D&&L<x.byteLength;)I+=O,T+=O.length,L+=128,O=String.fromCharCode.apply(null,new Uint16Array(x.subarray(L,L+128)));return-1<N?(x.pos+=T+N+1,I+O.slice(0,N)):!1},h=function(x){const D=/^#\?(\S+)/,P=/^\s*GAMMA\s*=\s*(\d+(\.\d+)?)\s*$/,E=/^\s*EXPOSURE\s*=\s*(\d+(\.\d+)?)\s*$/,L=/^\s*FORMAT=(\S+)\s*$/,N=/^\s*\-Y\s+(\d+)\s+\+X\s+(\d+)\s*$/,T={valid:0,string:"",comments:"",programtype:"RGBE",format:"",gamma:1,exposure:1,width:0,height:0};let I,O;for((x.pos>=x.byteLength||!(I=p(x)))&&a(1,"no header found"),(O=I.match(D))||a(3,"bad initial token"),T.valid|=1,T.programtype=O[1],T.string+=I+`
`;I=p(x),I!==!1;){if(T.string+=I+`
`,I.charAt(0)==="#"){T.comments+=I+`
`;continue}if((O=I.match(P))&&(T.gamma=parseFloat(O[1])),(O=I.match(E))&&(T.exposure=parseFloat(O[1])),(O=I.match(L))&&(T.valid|=2,T.format=O[1]),(O=I.match(N))&&(T.valid|=4,T.height=parseInt(O[1],10),T.width=parseInt(O[2],10)),T.valid&2&&T.valid&4)break}return T.valid&2||a(3,"missing format specifier"),T.valid&4||a(3,"missing image size specifier"),T},u=function(x,D,P){const E=D;if(E<8||E>32767||x[0]!==2||x[1]!==2||x[2]&128)return new Uint8Array(x);E!==(x[2]<<8|x[3])&&a(3,"wrong scanline width");const L=new Uint8Array(4*D*P);L.length||a(4,"unable to allocate buffer space");let N=0,T=0;const I=4*E,O=new Uint8Array(4),G=new Uint8Array(I);let ee=P;for(;ee>0&&T<x.byteLength;){T+4>x.byteLength&&a(1),O[0]=x[T++],O[1]=x[T++],O[2]=x[T++],O[3]=x[T++],(O[0]!=2||O[1]!=2||(O[2]<<8|O[3])!=E)&&a(3,"bad rgbe scanline format");let z=0,q;for(;z<I&&T<x.byteLength;){q=x[T++];const se=q>128;if(se&&(q-=128),(q===0||z+q>I)&&a(3,"bad scanline data"),se){const Se=x[T++];for(let Y=0;Y<q;Y++)G[z++]=Se}else G.set(x.subarray(T,T+q),z),z+=q,T+=q}const j=E;for(let se=0;se<j;se++){let Se=0;L[N]=G[se+Se],Se+=E,L[N+1]=G[se+Se],Se+=E,L[N+2]=G[se+Se],Se+=E,L[N+3]=G[se+Se],N+=4}ee--}return L},_=function(x,D,P,E){const L=x[D+3],N=Math.pow(2,L-128)/255;P[E+0]=x[D+0]*N,P[E+1]=x[D+1]*N,P[E+2]=x[D+2]*N,P[E+3]=1},S=function(x,D,P,E){const L=x[D+3],N=Math.pow(2,L-128)/255;P[E+0]=pr.toHalfFloat(Math.min(x[D+0]*N,65504)),P[E+1]=pr.toHalfFloat(Math.min(x[D+1]*N,65504)),P[E+2]=pr.toHalfFloat(Math.min(x[D+2]*N,65504)),P[E+3]=pr.toHalfFloat(1)},m=new Uint8Array(e);m.pos=0;const f=h(m),y=f.width,C=f.height,b=u(m.subarray(m.pos),y,C);let R,w,g;switch(this.type){case Zt:g=b.length/4;const x=new Float32Array(g*4);for(let P=0;P<g;P++)_(b,P*4,x,P*4);R=x,w=Zt;break;case Lt:g=b.length/4;const D=new Uint16Array(g*4);for(let P=0;P<g;P++)S(b,P*4,D,P*4);R=D,w=Lt;break;default:throw new Error("THREE.HDRLoader: Unsupported type: "+this.type)}return{width:y,height:C,data:R,header:f.string,gamma:f.gamma,exposure:f.exposure,type:w,colorSpace:Qn,minFilter:yt,magFilter:yt,generateMipmaps:!1,flipY:!0}}setDataType(e){return this.type=e,this}}class Pg extends $l{constructor(){super(),this.name="RoomEnvironment",this.position.y=-3.5;const e=new An;e.deleteAttribute("uv");const t=new Qr({side:zt}),i=new Qr,r=new uh(16777215,900,28,2);r.position.set(.418,16.199,.3),this.add(r);const s=new Pt(e,t);s.position.set(-.757,13.219,.717),s.scale.set(31.713,28.305,28.591),this.add(s);const a=new Ka(e,i,6),o=new Et;o.position.set(-10.906,2.009,1.846),o.rotation.set(0,-.195,0),o.scale.set(2.328,7.905,4.651),o.updateMatrix(),a.setMatrixAt(0,o.matrix),o.position.set(-5.607,-.754,-.758),o.rotation.set(0,.994,0),o.scale.set(1.97,1.534,3.955),o.updateMatrix(),a.setMatrixAt(1,o.matrix),o.position.set(6.167,.857,7.803),o.rotation.set(0,.561,0),o.scale.set(3.927,6.285,3.687),o.updateMatrix(),a.setMatrixAt(2,o.matrix),o.position.set(-2.017,.018,6.124),o.rotation.set(0,.333,0),o.scale.set(2.002,4.566,2.064),o.updateMatrix(),a.setMatrixAt(3,o.matrix),o.position.set(2.291,-.756,-2.621),o.rotation.set(0,-.286,0),o.scale.set(1.546,1.552,1.496),o.updateMatrix(),a.setMatrixAt(4,o.matrix),o.position.set(-2.193,-.369,-5.547),o.rotation.set(0,.516,0),o.scale.set(3.875,3.487,2.986),o.updateMatrix(),a.setMatrixAt(5,o.matrix),this.add(a);const c=new Pt(e,_n(50));c.position.set(-16.116,14.37,8.208),c.scale.set(.1,2.428,2.739),this.add(c);const l=new Pt(e,_n(50));l.position.set(-16.109,18.021,-8.207),l.scale.set(.1,2.425,2.751),this.add(l);const d=new Pt(e,_n(17));d.position.set(14.904,12.198,-1.832),d.scale.set(.15,4.265,6.331),this.add(d);const p=new Pt(e,_n(43));p.position.set(-.462,8.89,14.52),p.scale.set(4.38,5.441,.088),this.add(p);const h=new Pt(e,_n(20));h.position.set(3.235,11.486,-12.541),h.scale.set(2.5,2,.1),this.add(h);const u=new Pt(e,_n(100));u.position.set(0,20,0),u.scale.set(1,.1,1),this.add(u)}dispose(){const e=new Set;this.traverse(t=>{t.isMesh&&(e.add(t.geometry),e.add(t.material))});for(const t of e)t.dispose()}}function _n(n){return new ih({color:0,emissive:16777215,emissiveIntensity:n})}const Wr={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform float opacity;

		uniform sampler2D tDiffuse;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );
			gl_FragColor = opacity * texel;


		}`};class Pn{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}}const Cg=new Qa(-1,1,1,-1,0,1);class Lg extends jt{constructor(){super(),this.setAttribute("position",new vt([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new vt([0,2,0,0,2,0],2))}}const Dg=new Lg;class io{constructor(e){this._mesh=new Pt(Dg,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,Cg)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}}class Fg extends Pn{constructor(e,t="tDiffuse"){super(),this.textureID=t,this.uniforms=null,this.material=null,e instanceof Xt?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=Oi.clone(e.uniforms),this.material=new Xt({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this._fsQuad=new io(this.material)}render(e,t,i){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=i.texture),this._fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}class yl extends Pn{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,i){const r=e.getContext(),s=e.state;s.buffers.color.setMask(!1),s.buffers.depth.setMask(!1),s.buffers.color.setLocked(!0),s.buffers.depth.setLocked(!0);let a,o;this.inverse?(a=0,o=1):(a=1,o=0),s.buffers.stencil.setTest(!0),s.buffers.stencil.setOp(r.REPLACE,r.REPLACE,r.REPLACE),s.buffers.stencil.setFunc(r.ALWAYS,a,4294967295),s.buffers.stencil.setClear(o),s.buffers.stencil.setLocked(!0),e.setRenderTarget(i),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),s.buffers.color.setLocked(!1),s.buffers.depth.setLocked(!1),s.buffers.color.setMask(!0),s.buffers.depth.setMask(!0),s.buffers.stencil.setLocked(!1),s.buffers.stencil.setFunc(r.EQUAL,1,4294967295),s.buffers.stencil.setOp(r.KEEP,r.KEEP,r.KEEP),s.buffers.stencil.setLocked(!0)}}class Ng extends Pn{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}}class Ig{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){const i=e.getSize(new Be);this._width=i.width,this._height=i.height,t=new qt(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:Lt}),t.texture.name="EffectComposer.rt1"}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new Fg(Wr),this.copyPass.material.blending=kt,this.timer=new mh}swapBuffers(){const e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){const t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){this.timer.update(),e===void 0&&(e=this.timer.getDelta());const t=this.renderer.getRenderTarget();let i=!1;for(let r=0,s=this.passes.length;r<s;r++){const a=this.passes[r];if(a.enabled!==!1){if(a.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(r),a.render(this.renderer,this.writeBuffer,this.readBuffer,e,i),a.needsSwap){if(i){const o=this.renderer.getContext(),c=this.renderer.state.buffers.stencil;c.setFunc(o.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),c.setFunc(o.EQUAL,1,4294967295)}this.swapBuffers()}yl!==void 0&&(a instanceof yl?i=!0:a instanceof Ng&&(i=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){const t=this.renderer.getSize(new Be);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;const i=this._width*this._pixelRatio,r=this._height*this._pixelRatio;this.renderTarget1.setSize(i,r),this.renderTarget2.setSize(i,r);for(let s=0;s<this.passes.length;s++)this.passes[s].setSize(i,r)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}class Ug extends Pn{constructor(e,t,i=null,r=null,s=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=i,this.clearColor=r,this.clearAlpha=s,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new Ue}render(e,t,i){const r=e.autoClear;e.autoClear=!1;let s,a;this.overrideMaterial!==null&&(a=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(s=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:i),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(s),this.overrideMaterial!==null&&(this.scene.overrideMaterial=a),e.autoClear=r}}const Nr={defines:{PERSPECTIVE_CAMERA:1,SAMPLES:16,NORMAL_VECTOR_TYPE:1,SCREEN_SPACE_RADIUS:0,SCREEN_SPACE_RADIUS_SCALE:100,SCENE_CLIP_BOX:0},uniforms:{tNormal:{value:null},tDepth:{value:null},tNoise:{value:null},resolution:{value:new Be},cameraNear:{value:null},cameraFar:{value:null},cameraProjectionMatrix:{value:new st},cameraProjectionMatrixInverse:{value:new st},cameraWorldMatrix:{value:new st},radius:{value:.25},distanceExponent:{value:1},thickness:{value:1},distanceFallOff:{value:1},scale:{value:1},sceneBoxMin:{value:new V(-1,-1,-1)},sceneBoxMax:{value:new V(1,1,1)}},vertexShader:`

		varying vec2 vUv;

		void main() {
			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
		}`,fragmentShader:`
		varying vec2 vUv;
		uniform highp sampler2D tNormal;
		uniform highp sampler2D tDepth;
		uniform sampler2D tNoise;
		uniform vec2 resolution;
		uniform float cameraNear;
		uniform float cameraFar;
		uniform mat4 cameraProjectionMatrix;
		uniform mat4 cameraProjectionMatrixInverse;
		uniform mat4 cameraWorldMatrix;
		uniform float radius;
		uniform float distanceExponent;
		uniform float thickness;
		uniform float distanceFallOff;
		uniform float scale;
		#if SCENE_CLIP_BOX == 1
			uniform vec3 sceneBoxMin;
			uniform vec3 sceneBoxMax;
		#endif

		#include <common>
		#include <packing>

		#ifndef FRAGMENT_OUTPUT
		#define FRAGMENT_OUTPUT vec4(vec3(ao), 1.)
		#endif

		vec3 getViewPosition( const in vec2 screenPosition, const in float depth ) {
			#ifdef USE_REVERSED_DEPTH_BUFFER
				vec4 clipSpacePosition = vec4( vec2( screenPosition ) * 2.0 - 1.0, depth, 1.0 );
			#else
				vec4 clipSpacePosition = vec4( vec3( screenPosition, depth ) * 2.0 - 1.0, 1.0 );
			#endif
			vec4 viewSpacePosition = cameraProjectionMatrixInverse * clipSpacePosition;
			return viewSpacePosition.xyz / viewSpacePosition.w;
		}

		float getDepth(const vec2 uv) {
			return textureLod(tDepth, uv.xy, 0.0).r;
		}

		float fetchDepth(const ivec2 uv) {
			return texelFetch(tDepth, uv.xy, 0).r;
		}

		float getViewZ(const in float depth) {
			#if PERSPECTIVE_CAMERA == 1
				return perspectiveDepthToViewZ(depth, cameraNear, cameraFar);
			#else
				return orthographicDepthToViewZ(depth, cameraNear, cameraFar);
			#endif
		}

		vec3 computeNormalFromDepth(const vec2 uv) {
			vec2 size = vec2(textureSize(tDepth, 0));
			ivec2 p = ivec2(uv * size);
			float c0 = fetchDepth(p);
			float l2 = fetchDepth(p - ivec2(2, 0));
			float l1 = fetchDepth(p - ivec2(1, 0));
			float r1 = fetchDepth(p + ivec2(1, 0));
			float r2 = fetchDepth(p + ivec2(2, 0));
			float b2 = fetchDepth(p - ivec2(0, 2));
			float b1 = fetchDepth(p - ivec2(0, 1));
			float t1 = fetchDepth(p + ivec2(0, 1));
			float t2 = fetchDepth(p + ivec2(0, 2));
			float dl = abs((2.0 * l1 - l2) - c0);
			float dr = abs((2.0 * r1 - r2) - c0);
			float db = abs((2.0 * b1 - b2) - c0);
			float dt = abs((2.0 * t1 - t2) - c0);
			vec3 ce = getViewPosition(uv, c0).xyz;
			vec3 dpdx = (dl < dr) ? ce - getViewPosition((uv - vec2(1.0 / size.x, 0.0)), l1).xyz : -ce + getViewPosition((uv + vec2(1.0 / size.x, 0.0)), r1).xyz;
			vec3 dpdy = (db < dt) ? ce - getViewPosition((uv - vec2(0.0, 1.0 / size.y)), b1).xyz : -ce + getViewPosition((uv + vec2(0.0, 1.0 / size.y)), t1).xyz;
			return normalize(cross(dpdx, dpdy));
		}

		vec3 getViewNormal(const vec2 uv) {
			#if NORMAL_VECTOR_TYPE == 2
				return normalize(textureLod(tNormal, uv, 0.).rgb);
			#elif NORMAL_VECTOR_TYPE == 1
				return unpackRGBToNormal(textureLod(tNormal, uv, 0.).rgb);
			#else
				return computeNormalFromDepth(uv);
			#endif
		}

		vec3 getSceneUvAndDepth(vec3 sampleViewPos) {
			vec4 sampleClipPos = cameraProjectionMatrix * vec4(sampleViewPos, 1.);
			vec2 sampleUv = sampleClipPos.xy / sampleClipPos.w * 0.5 + 0.5;
			float sampleSceneDepth = getDepth(sampleUv);
			return vec3(sampleUv, sampleSceneDepth);
		}

		void main() {
			float depth = getDepth(vUv.xy);

			#ifdef USE_REVERSED_DEPTH_BUFFER
				if (depth <= 0.0) {
					discard;
					return;
				}
			#else
				if (depth >= 1.0) {
					discard;
					return;
				}
			#endif
			
			vec3 viewPos = getViewPosition(vUv, depth);
			vec3 viewNormal = getViewNormal(vUv);

			float radiusToUse = radius;
			float distanceFalloffToUse = thickness;
			#if SCREEN_SPACE_RADIUS == 1
				float radiusScale = getViewPosition(vec2(0.5 + float(SCREEN_SPACE_RADIUS_SCALE) / resolution.x, 0.0), depth).x;
				radiusToUse *= radiusScale;
				distanceFalloffToUse *= radiusScale;
			#endif

			#if SCENE_CLIP_BOX == 1
				vec3 worldPos = (cameraWorldMatrix * vec4(viewPos, 1.0)).xyz;
				float boxDistance = length(max(vec3(0.0), max(sceneBoxMin - worldPos, worldPos - sceneBoxMax)));
				if (boxDistance > radiusToUse) {
					discard;
					return;
				}
			#endif

			vec2 noiseResolution = vec2(textureSize(tNoise, 0));
			vec2 noiseUv = vUv * resolution / noiseResolution;
			vec4 noiseTexel = textureLod(tNoise, noiseUv, 0.0);
			vec3 randomVec = noiseTexel.xyz * 2.0 - 1.0;
			vec3 tangent = normalize(vec3(randomVec.xy, 0.));
			vec3 bitangent = vec3(-tangent.y, tangent.x, 0.);
			mat3 kernelMatrix = mat3(tangent, bitangent, vec3(0., 0., 1.));

			const int DIRECTIONS = SAMPLES < 30 ? 3 : 5;
			const int STEPS = (SAMPLES + DIRECTIONS - 1) / DIRECTIONS;
			float ao = 0.0;
			for (int i = 0; i < DIRECTIONS; ++i) {

				float angle = float(i) / float(DIRECTIONS) * PI;
				vec4 sampleDir = vec4(cos(angle), sin(angle), 0., 0.5 + 0.5 * noiseTexel.w);
				sampleDir.xyz = normalize(kernelMatrix * sampleDir.xyz);

				#if PERSPECTIVE_CAMERA == 1
					vec3 viewDir = normalize(-viewPos.xyz);
				#else
					vec3 viewDir = vec3(0., 0., 1.);
				#endif
				vec3 sliceBitangent = normalize(cross(sampleDir.xyz, viewDir));
				vec3 sliceTangent = cross(sliceBitangent, viewDir);
				vec3 normalInSlice = normalize(viewNormal - sliceBitangent * dot(viewNormal, sliceBitangent));

				vec3 tangentToNormalInSlice = cross(normalInSlice, sliceBitangent);
				vec2 cosHorizons = vec2(dot(viewDir, tangentToNormalInSlice), dot(viewDir, -tangentToNormalInSlice));

				for (int j = 0; j < STEPS; ++j) {
					vec3 sampleViewOffset = sampleDir.xyz * radiusToUse * sampleDir.w * pow(float(j + 1) / float(STEPS), distanceExponent);

					vec3 sampleSceneUvDepth = getSceneUvAndDepth(viewPos + sampleViewOffset);
					vec3 sampleSceneViewPos = getViewPosition(sampleSceneUvDepth.xy, sampleSceneUvDepth.z);
					vec3 viewDelta = sampleSceneViewPos - viewPos;
					if (abs(viewDelta.z) < thickness) {
						float sampleCosHorizon = dot(viewDir, normalize(viewDelta));
						cosHorizons.x += max(0., (sampleCosHorizon - cosHorizons.x) * mix(1., 2. / float(j + 2), distanceFallOff));
					}

					sampleSceneUvDepth = getSceneUvAndDepth(viewPos - sampleViewOffset);
					sampleSceneViewPos = getViewPosition(sampleSceneUvDepth.xy, sampleSceneUvDepth.z);
					viewDelta = sampleSceneViewPos - viewPos;
					if (abs(viewDelta.z) < thickness) {
						float sampleCosHorizon = dot(viewDir, normalize(viewDelta));
						cosHorizons.y += max(0., (sampleCosHorizon - cosHorizons.y) * mix(1., 2. / float(j + 2), distanceFallOff));
					}
				}

				vec2 sinHorizons = sqrt(1. - cosHorizons * cosHorizons);
				float nx = dot(normalInSlice, sliceTangent);
				float ny = dot(normalInSlice, viewDir);
				float nxb = 1. / 2. * (acos(cosHorizons.y) - acos(cosHorizons.x) + sinHorizons.x * cosHorizons.x - sinHorizons.y * cosHorizons.y);
				float nyb = 1. / 2. * (2. - cosHorizons.x * cosHorizons.x - cosHorizons.y * cosHorizons.y);
				float occlusion = nx * nxb + ny * nyb;
				ao += occlusion;
			}

			ao = clamp(ao / float(DIRECTIONS), 0., 1.);
		#if SCENE_CLIP_BOX == 1
			ao = mix(ao, 1., smoothstep(0., radiusToUse, boxDistance));
		#endif
			ao = pow(ao, scale);

			gl_FragColor = FRAGMENT_OUTPUT;
		}`},Ir={defines:{PERSPECTIVE_CAMERA:1},uniforms:{tDepth:{value:null},cameraNear:{value:null},cameraFar:{value:null}},vertexShader:`
		varying vec2 vUv;

		void main() {
			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
		}`,fragmentShader:`
		uniform sampler2D tDepth;
		uniform float cameraNear;
		uniform float cameraFar;
		varying vec2 vUv;

		#include <packing>

		float getLinearDepth( const in vec2 screenPosition ) {
			#if PERSPECTIVE_CAMERA == 1
				float fragCoordZ = texture2D( tDepth, screenPosition ).x;
				float viewZ = perspectiveDepthToViewZ( fragCoordZ, cameraNear, cameraFar );
				return viewZToOrthographicDepth( viewZ, cameraNear, cameraFar );
			#else
				return texture2D( tDepth, screenPosition ).x;
			#endif
		}

		void main() {
			float depth = getLinearDepth( vUv );
			gl_FragColor = vec4( vec3( 1.0 - depth ), 1.0 );

		}`},Is={uniforms:{tDiffuse:{value:null},intensity:{value:1}},vertexShader:`
		varying vec2 vUv;

		void main() {
			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
		}`,fragmentShader:`
		uniform float intensity;
		uniform sampler2D tDiffuse;
		varying vec2 vUv;

		void main() {
			vec4 texel = texture2D( tDiffuse, vUv );
			gl_FragColor = vec4(mix(vec3(1.), texel.rgb, intensity), texel.a);
		}`};function Og(n=5){const e=Math.floor(n)%2===0?Math.floor(n)+1:Math.floor(n),t=Bg(e),i=t.length,r=new Uint8Array(i*4);for(let a=0;a<i;++a){const o=t[a],c=2*Math.PI*o/i,l=new V(Math.cos(c),Math.sin(c),0).normalize();r[a*4]=(l.x*.5+.5)*255,r[a*4+1]=(l.y*.5+.5)*255,r[a*4+2]=127,r[a*4+3]=255}const s=new yn(r,e,e);return s.wrapS=Ji,s.wrapT=Ji,s.needsUpdate=!0,s}function Bg(n){const e=Math.floor(n)%2===0?Math.floor(n)+1:Math.floor(n),t=e*e,i=Array(t).fill(0);let r=Math.floor(e/2),s=e-1;for(let a=1;a<=t;){if(r===-1&&s===e?(s=e-2,r=0):(s===e&&(s=0),r<0&&(r=e-1)),i[r*e+s]!==0){s-=2,r++;continue}else i[r*e+s]=a++;s++,r--}return i}const Ur={defines:{SAMPLES:16,SAMPLE_VECTORS:Sc(16,2,1),NORMAL_VECTOR_TYPE:1},uniforms:{tDiffuse:{value:null},tNormal:{value:null},tDepth:{value:null},tNoise:{value:null},resolution:{value:new Be},cameraProjectionMatrixInverse:{value:new st},lumaPhi:{value:5},depthPhi:{value:5},normalPhi:{value:5},radius:{value:4},index:{value:0}},vertexShader:`

		varying vec2 vUv;

		void main() {
			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
		}`,fragmentShader:`

		varying vec2 vUv;

		uniform sampler2D tDiffuse;
		uniform sampler2D tNormal;
		uniform sampler2D tDepth;
		uniform sampler2D tNoise;
		uniform vec2 resolution;
		uniform mat4 cameraProjectionMatrixInverse;
		uniform float lumaPhi;
		uniform float depthPhi;
		uniform float normalPhi;
		uniform float radius;
		uniform int index;

		#include <common>
		#include <packing>

		#ifndef SAMPLE_LUMINANCE
		#define SAMPLE_LUMINANCE dot(vec3(0.2125, 0.7154, 0.0721), a)
		#endif

		#ifndef FRAGMENT_OUTPUT
		#define FRAGMENT_OUTPUT vec4(denoised, 1.)
		#endif

		float getLuminance(const in vec3 a) {
			return SAMPLE_LUMINANCE;
		}

		const vec3 poissonDisk[SAMPLES] = SAMPLE_VECTORS;

		vec3 getViewPosition( const in vec2 screenPosition, const in float depth ) {
			#ifdef USE_REVERSED_DEPTH_BUFFER
				vec4 clipSpacePosition = vec4( vec2( screenPosition ) * 2.0 - 1.0, depth, 1.0 );
			#else
				vec4 clipSpacePosition = vec4( vec3( screenPosition, depth ) * 2.0 - 1.0, 1.0 );
			#endif
			vec4 viewSpacePosition = cameraProjectionMatrixInverse * clipSpacePosition;
			return viewSpacePosition.xyz / viewSpacePosition.w;
		}

		float getDepth(const vec2 uv) {
			return textureLod(tDepth, uv.xy, 0.0).r;
		}

		float fetchDepth(const ivec2 uv) {
			return texelFetch(tDepth, uv.xy, 0).r;
		}

		vec3 computeNormalFromDepth(const vec2 uv) {
			vec2 size = vec2(textureSize(tDepth, 0));
			ivec2 p = ivec2(uv * size);
			float c0 = fetchDepth(p);
			float l2 = fetchDepth(p - ivec2(2, 0));
			float l1 = fetchDepth(p - ivec2(1, 0));
			float r1 = fetchDepth(p + ivec2(1, 0));
			float r2 = fetchDepth(p + ivec2(2, 0));
			float b2 = fetchDepth(p - ivec2(0, 2));
			float b1 = fetchDepth(p - ivec2(0, 1));
			float t1 = fetchDepth(p + ivec2(0, 1));
			float t2 = fetchDepth(p + ivec2(0, 2));
			float dl = abs((2.0 * l1 - l2) - c0);
			float dr = abs((2.0 * r1 - r2) - c0);
			float db = abs((2.0 * b1 - b2) - c0);
			float dt = abs((2.0 * t1 - t2) - c0);
			vec3 ce = getViewPosition(uv, c0).xyz;
			vec3 dpdx = (dl < dr) ?  ce - getViewPosition((uv - vec2(1.0 / size.x, 0.0)), l1).xyz
									: -ce + getViewPosition((uv + vec2(1.0 / size.x, 0.0)), r1).xyz;
			vec3 dpdy = (db < dt) ?  ce - getViewPosition((uv - vec2(0.0, 1.0 / size.y)), b1).xyz
									: -ce + getViewPosition((uv + vec2(0.0, 1.0 / size.y)), t1).xyz;
			return normalize(cross(dpdx, dpdy));
		}

		vec3 getViewNormal(const vec2 uv) {
		#if NORMAL_VECTOR_TYPE == 2
			return normalize(textureLod(tNormal, uv, 0.).rgb);
		#elif NORMAL_VECTOR_TYPE == 1
			return unpackRGBToNormal(textureLod(tNormal, uv, 0.).rgb);
		#else
			return computeNormalFromDepth(uv);
		#endif
		}

		void denoiseSample(in vec3 center, in vec3 viewNormal, in vec3 viewPos, in vec2 sampleUv, inout vec3 denoised, inout float totalWeight) {
			vec4 sampleTexel = textureLod(tDiffuse, sampleUv, 0.0);
			float sampleDepth = getDepth(sampleUv);
			vec3 sampleNormal = getViewNormal(sampleUv);
			vec3 neighborColor = sampleTexel.rgb;
			vec3 viewPosSample = getViewPosition(sampleUv, sampleDepth);

			float normalDiff = dot(viewNormal, sampleNormal);
			float normalSimilarity = pow(max(normalDiff, 0.), normalPhi);
			float lumaDiff = abs(getLuminance(neighborColor) - getLuminance(center));
			float lumaSimilarity = max(1.0 - lumaDiff / lumaPhi, 0.0);
			float depthDiff = abs(dot(viewPos - viewPosSample, viewNormal));
			float depthSimilarity = max(1. - depthDiff / depthPhi, 0.);
			float w = lumaSimilarity * depthSimilarity * normalSimilarity;

			denoised += w * neighborColor;
			totalWeight += w;
		}

		void main() {
			float depth = getDepth(vUv.xy);
			vec3 viewNormal = getViewNormal(vUv);
			if (depth == 1. || dot(viewNormal, viewNormal) == 0.) {
				discard;
				return;
			}
			vec4 texel = textureLod(tDiffuse, vUv, 0.0);
			vec3 center = texel.rgb;
			vec3 viewPos = getViewPosition(vUv, depth);

			vec2 noiseResolution = vec2(textureSize(tNoise, 0));
			vec2 noiseUv = vUv * resolution / noiseResolution;
			vec4 noiseTexel = textureLod(tNoise, noiseUv, 0.0);
      		vec2 noiseVec = vec2(sin(noiseTexel[index % 4] * 2. * PI), cos(noiseTexel[index % 4] * 2. * PI));
    		mat2 rotationMatrix = mat2(noiseVec.x, -noiseVec.y, noiseVec.x, noiseVec.y);

			float totalWeight = 1.0;
			vec3 denoised = texel.rgb;
			for (int i = 0; i < SAMPLES; i++) {
				vec3 sampleDir = poissonDisk[i];
				vec2 offset = rotationMatrix * (sampleDir.xy * (1. + sampleDir.z * (radius - 1.)) / resolution);
				vec2 sampleUv = vUv + offset;
				denoiseSample(center, viewNormal, viewPos, sampleUv, denoised, totalWeight);
			}

			if (totalWeight > 0.) {
				denoised /= totalWeight;
			}
			gl_FragColor = FRAGMENT_OUTPUT;
		}`};function Sc(n,e,t){const i=Gg(n,e,t);let r="vec3[SAMPLES](";for(let s=0;s<n;s++){const a=i[s];r+=`vec3(${a.x}, ${a.y}, ${a.z})${s<n-1?",":")"}`}return r}function Gg(n,e,t){const i=[];for(let r=0;r<n;r++){const s=2*Math.PI*e*r/n,a=Math.pow(r/(n-1),t);i.push(new V(Math.cos(s),Math.sin(s),a))}return i}class kg{constructor(e=Math){this.grad3=[[1,1,0],[-1,1,0],[1,-1,0],[-1,-1,0],[1,0,1],[-1,0,1],[1,0,-1],[-1,0,-1],[0,1,1],[0,-1,1],[0,1,-1],[0,-1,-1]],this.grad4=[[0,1,1,1],[0,1,1,-1],[0,1,-1,1],[0,1,-1,-1],[0,-1,1,1],[0,-1,1,-1],[0,-1,-1,1],[0,-1,-1,-1],[1,0,1,1],[1,0,1,-1],[1,0,-1,1],[1,0,-1,-1],[-1,0,1,1],[-1,0,1,-1],[-1,0,-1,1],[-1,0,-1,-1],[1,1,0,1],[1,1,0,-1],[1,-1,0,1],[1,-1,0,-1],[-1,1,0,1],[-1,1,0,-1],[-1,-1,0,1],[-1,-1,0,-1],[1,1,1,0],[1,1,-1,0],[1,-1,1,0],[1,-1,-1,0],[-1,1,1,0],[-1,1,-1,0],[-1,-1,1,0],[-1,-1,-1,0]],this.p=[];for(let t=0;t<256;t++)this.p[t]=Math.floor(e.random()*256);this.perm=[];for(let t=0;t<512;t++)this.perm[t]=this.p[t&255];this.simplex=[[0,1,2,3],[0,1,3,2],[0,0,0,0],[0,2,3,1],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,2,3,0],[0,2,1,3],[0,0,0,0],[0,3,1,2],[0,3,2,1],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,3,2,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,2,0,3],[0,0,0,0],[1,3,0,2],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,3,0,1],[2,3,1,0],[1,0,2,3],[1,0,3,2],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,0,3,1],[0,0,0,0],[2,1,3,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,0,1,3],[0,0,0,0],[0,0,0,0],[0,0,0,0],[3,0,1,2],[3,0,2,1],[0,0,0,0],[3,1,2,0],[2,1,0,3],[0,0,0,0],[0,0,0,0],[0,0,0,0],[3,1,0,2],[0,0,0,0],[3,2,0,1],[3,2,1,0]]}noise(e,t){let i,r,s;const a=.5*(Math.sqrt(3)-1),o=(e+t)*a,c=Math.floor(e+o),l=Math.floor(t+o),d=(3-Math.sqrt(3))/6,p=(c+l)*d,h=c-p,u=l-p,_=e-h,S=t-u;let m,f;_>S?(m=1,f=0):(m=0,f=1);const y=_-m+d,C=S-f+d,b=_-1+2*d,R=S-1+2*d,w=c&255,g=l&255,x=this.perm[w+this.perm[g]]%12,D=this.perm[w+m+this.perm[g+f]]%12,P=this.perm[w+1+this.perm[g+1]]%12;let E=.5-_*_-S*S;E<0?i=0:(E*=E,i=E*E*this._dot(this.grad3[x],_,S));let L=.5-y*y-C*C;L<0?r=0:(L*=L,r=L*L*this._dot(this.grad3[D],y,C));let N=.5-b*b-R*R;return N<0?s=0:(N*=N,s=N*N*this._dot(this.grad3[P],b,R)),70*(i+r+s)}noise3d(e,t,i){let r,s,a,o;const l=(e+t+i)*.3333333333333333,d=Math.floor(e+l),p=Math.floor(t+l),h=Math.floor(i+l),u=1/6,_=(d+p+h)*u,S=d-_,m=p-_,f=h-_,y=e-S,C=t-m,b=i-f;let R,w,g,x,D,P;y>=C?C>=b?(R=1,w=0,g=0,x=1,D=1,P=0):y>=b?(R=1,w=0,g=0,x=1,D=0,P=1):(R=0,w=0,g=1,x=1,D=0,P=1):C<b?(R=0,w=0,g=1,x=0,D=1,P=1):y<b?(R=0,w=1,g=0,x=0,D=1,P=1):(R=0,w=1,g=0,x=1,D=1,P=0);const E=y-R+u,L=C-w+u,N=b-g+u,T=y-x+2*u,I=C-D+2*u,O=b-P+2*u,G=y-1+3*u,ee=C-1+3*u,z=b-1+3*u,q=d&255,j=p&255,se=h&255,Se=this.perm[q+this.perm[j+this.perm[se]]]%12,Y=this.perm[q+R+this.perm[j+w+this.perm[se+g]]]%12,ae=this.perm[q+x+this.perm[j+D+this.perm[se+P]]]%12,pe=this.perm[q+1+this.perm[j+1+this.perm[se+1]]]%12;let xe=.6-y*y-C*C-b*b;xe<0?r=0:(xe*=xe,r=xe*xe*this._dot3(this.grad3[Se],y,C,b));let de=.6-E*E-L*L-N*N;de<0?s=0:(de*=de,s=de*de*this._dot3(this.grad3[Y],E,L,N));let ie=.6-T*T-I*I-O*O;ie<0?a=0:(ie*=ie,a=ie*ie*this._dot3(this.grad3[ae],T,I,O));let De=.6-G*G-ee*ee-z*z;return De<0?o=0:(De*=De,o=De*De*this._dot3(this.grad3[pe],G,ee,z)),32*(r+s+a+o)}noise4d(e,t,i,r){const s=this.grad4,a=this.simplex,o=this.perm,c=(Math.sqrt(5)-1)/4,l=(5-Math.sqrt(5))/20;let d,p,h,u,_;const S=(e+t+i+r)*c,m=Math.floor(e+S),f=Math.floor(t+S),y=Math.floor(i+S),C=Math.floor(r+S),b=(m+f+y+C)*l,R=m-b,w=f-b,g=y-b,x=C-b,D=e-R,P=t-w,E=i-g,L=r-x,N=D>P?32:0,T=D>E?16:0,I=P>E?8:0,O=D>L?4:0,G=P>L?2:0,ee=E>L?1:0,z=N+T+I+O+G+ee,q=a[z][0]>=3?1:0,j=a[z][1]>=3?1:0,se=a[z][2]>=3?1:0,Se=a[z][3]>=3?1:0,Y=a[z][0]>=2?1:0,ae=a[z][1]>=2?1:0,pe=a[z][2]>=2?1:0,xe=a[z][3]>=2?1:0,de=a[z][0]>=1?1:0,ie=a[z][1]>=1?1:0,De=a[z][2]>=1?1:0,Me=a[z][3]>=1?1:0,Ne=D-q+l,Ie=P-j+l,be=E-se+l,$e=L-Se+l,He=D-Y+2*l,it=P-ae+2*l,Je=E-pe+2*l,ut=L-xe+2*l,ot=D-de+3*l,pt=P-ie+3*l,mt=E-De+3*l,dt=L-Me+3*l,B=D-1+4*l,ft=P-1+4*l,Qe=E-1+4*l,je=L-1+4*l,fe=m&255,Ge=f&255,Ee=y&255,we=C&255,A=o[fe+o[Ge+o[Ee+o[we]]]]%32,v=o[fe+q+o[Ge+j+o[Ee+se+o[we+Se]]]]%32,k=o[fe+Y+o[Ge+ae+o[Ee+pe+o[we+xe]]]]%32,te=o[fe+de+o[Ge+ie+o[Ee+De+o[we+Me]]]]%32,Q=o[fe+1+o[Ge+1+o[Ee+1+o[we+1]]]]%32;let re=.6-D*D-P*P-E*E-L*L;re<0?d=0:(re*=re,d=re*re*this._dot4(s[A],D,P,E,L));let ce=.6-Ne*Ne-Ie*Ie-be*be-$e*$e;ce<0?p=0:(ce*=ce,p=ce*ce*this._dot4(s[v],Ne,Ie,be,$e));let Z=.6-He*He-it*it-Je*Je-ut*ut;Z<0?h=0:(Z*=Z,h=Z*Z*this._dot4(s[k],He,it,Je,ut));let J=.6-ot*ot-pt*pt-mt*mt-dt*dt;J<0?u=0:(J*=J,u=J*J*this._dot4(s[te],ot,pt,mt,dt));let oe=.6-B*B-ft*ft-Qe*Qe-je*je;return oe<0?_=0:(oe*=oe,_=oe*oe*this._dot4(s[Q],B,ft,Qe,je)),27*(d+p+h+u+_)}_dot(e,t,i){return e[0]*t+e[1]*i}_dot3(e,t,i,r){return e[0]*t+e[1]*i+e[2]*r}_dot4(e,t,i,r,s){return e[0]*t+e[1]*i+e[2]*r+e[3]*s}}class ri extends Pn{constructor(e,t,i=512,r=512,s,a,o){super(),this.width=i,this.height=r,this.clear=!0,this.camera=t,this.scene=e,this.output=0,this._renderGBuffer=!0,this._visibilityCache=[],this.blendIntensity=1,this.pdRings=2,this.pdRadiusExponent=2,this.pdSamples=16,this.gtaoNoiseTexture=Og(),this.pdNoiseTexture=this._generateNoise(),this.gtaoRenderTarget=new qt(this.width,this.height,{type:Lt,depthBuffer:!1}),this.pdRenderTarget=this.gtaoRenderTarget.clone(),this.gtaoMaterial=new Xt({defines:Object.assign({},Nr.defines),uniforms:Oi.clone(Nr.uniforms),vertexShader:Nr.vertexShader,fragmentShader:Nr.fragmentShader,blending:kt,depthTest:!1,depthWrite:!1}),this.gtaoMaterial.defines.PERSPECTIVE_CAMERA=this.camera.isPerspectiveCamera?1:0,this.gtaoMaterial.uniforms.tNoise.value=this.gtaoNoiseTexture,this.gtaoMaterial.uniforms.resolution.value.set(this.width,this.height),this.gtaoMaterial.uniforms.cameraNear.value=this.camera.near,this.gtaoMaterial.uniforms.cameraFar.value=this.camera.far,this.normalMaterial=new th,this.normalMaterial.blending=kt,this.pdMaterial=new Xt({defines:Object.assign({},Ur.defines),uniforms:Oi.clone(Ur.uniforms),vertexShader:Ur.vertexShader,fragmentShader:Ur.fragmentShader,depthTest:!1,depthWrite:!1}),this.pdMaterial.uniforms.tDiffuse.value=this.gtaoRenderTarget.texture,this.pdMaterial.uniforms.tNoise.value=this.pdNoiseTexture,this.pdMaterial.uniforms.resolution.value.set(this.width,this.height),this.pdMaterial.uniforms.lumaPhi.value=10,this.pdMaterial.uniforms.depthPhi.value=2,this.pdMaterial.uniforms.normalPhi.value=3,this.pdMaterial.uniforms.radius.value=8,this.depthRenderMaterial=new Xt({defines:Object.assign({},Ir.defines),uniforms:Oi.clone(Ir.uniforms),vertexShader:Ir.vertexShader,fragmentShader:Ir.fragmentShader,blending:kt}),this.depthRenderMaterial.uniforms.cameraNear.value=this.camera.near,this.depthRenderMaterial.uniforms.cameraFar.value=this.camera.far,this.copyMaterial=new Xt({uniforms:Oi.clone(Wr.uniforms),vertexShader:Wr.vertexShader,fragmentShader:Wr.fragmentShader,transparent:!0,depthTest:!1,depthWrite:!1,blendSrc:zs,blendDst:zn,blendEquation:fi,blendSrcAlpha:ks,blendDstAlpha:zn,blendEquationAlpha:fi}),this.blendMaterial=new Xt({uniforms:Oi.clone(Is.uniforms),vertexShader:Is.vertexShader,fragmentShader:Is.fragmentShader,transparent:!0,depthTest:!1,depthWrite:!1,blending:Cl,blendSrc:zs,blendDst:zn,blendEquation:fi,blendSrcAlpha:ks,blendDstAlpha:zn,blendEquationAlpha:fi}),this._fsQuad=new io(null),this._originalClearColor=new Ue,this.setGBuffer(s?s.depthTexture:void 0,s?s.normalTexture:void 0),a!==void 0&&this.updateGtaoMaterial(a),o!==void 0&&this.updatePdMaterial(o)}setSize(e,t){this.width=e,this.height=t,this.gtaoRenderTarget.setSize(e,t),this.normalRenderTarget&&this.normalRenderTarget.setSize(e,t),this.pdRenderTarget.setSize(e,t),this.gtaoMaterial.uniforms.resolution.value.set(e,t),this.gtaoMaterial.uniforms.cameraProjectionMatrix.value.copy(this.camera.projectionMatrix),this.gtaoMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse),this.pdMaterial.uniforms.resolution.value.set(e,t),this.pdMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse)}dispose(){this.gtaoNoiseTexture.dispose(),this.pdNoiseTexture.dispose(),this.normalRenderTarget&&this.normalRenderTarget.dispose(),this.gtaoRenderTarget.dispose(),this.pdRenderTarget.dispose(),this.normalMaterial.dispose(),this.pdMaterial.dispose(),this.copyMaterial.dispose(),this.depthRenderMaterial.dispose(),this._fsQuad.dispose()}get gtaoMap(){return this.pdRenderTarget.texture}setGBuffer(e,t){if(e!==void 0)this.depthTexture=e,this.normalTexture=t,this._renderGBuffer=!1;else{if(this.normalRenderTarget===void 0){const r=new en;r.format=wi,r.type=ji,this.normalRenderTarget=new qt(this.width,this.height,{minFilter:bt,magFilter:bt,type:Lt,depthTexture:r})}this.depthTexture=this.normalRenderTarget.depthTexture,this.normalTexture=this.normalRenderTarget.texture,this._renderGBuffer=!0}const i=this.normalTexture?1:0;this.gtaoMaterial.defines.NORMAL_VECTOR_TYPE=i,this.gtaoMaterial.needsUpdate=!0,this.gtaoMaterial.uniforms.tNormal.value=this.normalTexture,this.gtaoMaterial.uniforms.tDepth.value=this.depthTexture,this.pdMaterial.defines.NORMAL_VECTOR_TYPE=i,this.pdMaterial.needsUpdate=!0,this.pdMaterial.uniforms.tNormal.value=this.normalTexture,this.pdMaterial.uniforms.tDepth.value=this.depthTexture,this.depthRenderMaterial.uniforms.tDepth.value=this.depthTexture}setSceneClipBox(e){e?(this.gtaoMaterial.needsUpdate=this.gtaoMaterial.defines.SCENE_CLIP_BOX!==1,this.gtaoMaterial.defines.SCENE_CLIP_BOX=1,this.gtaoMaterial.uniforms.sceneBoxMin.value.copy(e.min),this.gtaoMaterial.uniforms.sceneBoxMax.value.copy(e.max)):(this.gtaoMaterial.needsUpdate=this.gtaoMaterial.defines.SCENE_CLIP_BOX===0,this.gtaoMaterial.defines.SCENE_CLIP_BOX=0)}updateGtaoMaterial(e){e.radius!==void 0&&(this.gtaoMaterial.uniforms.radius.value=e.radius),e.distanceExponent!==void 0&&(this.gtaoMaterial.uniforms.distanceExponent.value=e.distanceExponent),e.thickness!==void 0&&(this.gtaoMaterial.uniforms.thickness.value=e.thickness),e.distanceFallOff!==void 0&&(this.gtaoMaterial.uniforms.distanceFallOff.value=e.distanceFallOff,this.gtaoMaterial.needsUpdate=!0),e.scale!==void 0&&(this.gtaoMaterial.uniforms.scale.value=e.scale),e.samples!==void 0&&e.samples!==this.gtaoMaterial.defines.SAMPLES&&(this.gtaoMaterial.defines.SAMPLES=e.samples,this.gtaoMaterial.needsUpdate=!0),e.screenSpaceRadius!==void 0&&(e.screenSpaceRadius?1:0)!==this.gtaoMaterial.defines.SCREEN_SPACE_RADIUS&&(this.gtaoMaterial.defines.SCREEN_SPACE_RADIUS=e.screenSpaceRadius?1:0,this.gtaoMaterial.needsUpdate=!0)}updatePdMaterial(e){let t=!1;e.lumaPhi!==void 0&&(this.pdMaterial.uniforms.lumaPhi.value=e.lumaPhi),e.depthPhi!==void 0&&(this.pdMaterial.uniforms.depthPhi.value=e.depthPhi),e.normalPhi!==void 0&&(this.pdMaterial.uniforms.normalPhi.value=e.normalPhi),e.radius!==void 0&&e.radius!==this.radius&&(this.pdMaterial.uniforms.radius.value=e.radius),e.radiusExponent!==void 0&&e.radiusExponent!==this.pdRadiusExponent&&(this.pdRadiusExponent=e.radiusExponent,t=!0),e.rings!==void 0&&e.rings!==this.pdRings&&(this.pdRings=e.rings,t=!0),e.samples!==void 0&&e.samples!==this.pdSamples&&(this.pdSamples=e.samples,t=!0),t&&(this.pdMaterial.defines.SAMPLES=this.pdSamples,this.pdMaterial.defines.SAMPLE_VECTORS=Sc(this.pdSamples,this.pdRings,this.pdRadiusExponent),this.pdMaterial.needsUpdate=!0)}render(e,t,i){switch(this._renderGBuffer&&(this._overrideVisibility(),this._renderOverride(e,this.normalMaterial,this.normalRenderTarget,7829503,1),this._restoreVisibility()),this.gtaoMaterial.uniforms.cameraNear.value=this.camera.near,this.gtaoMaterial.uniforms.cameraFar.value=this.camera.far,this.gtaoMaterial.uniforms.cameraProjectionMatrix.value.copy(this.camera.projectionMatrix),this.gtaoMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse),this.gtaoMaterial.uniforms.cameraWorldMatrix.value.copy(this.camera.matrixWorld),this._renderPass(e,this.gtaoMaterial,this.gtaoRenderTarget,16777215,1),this.pdMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse),this._renderPass(e,this.pdMaterial,this.pdRenderTarget,16777215,1),this.output){case ri.OUTPUT.Off:break;case ri.OUTPUT.Diffuse:this.copyMaterial.uniforms.tDiffuse.value=i.texture,this.copyMaterial.blending=kt,this._renderPass(e,this.copyMaterial,this.renderToScreen?null:t);break;case ri.OUTPUT.AO:this.copyMaterial.uniforms.tDiffuse.value=this.gtaoRenderTarget.texture,this.copyMaterial.blending=kt,this._renderPass(e,this.copyMaterial,this.renderToScreen?null:t);break;case ri.OUTPUT.Denoise:this.copyMaterial.uniforms.tDiffuse.value=this.pdRenderTarget.texture,this.copyMaterial.blending=kt,this._renderPass(e,this.copyMaterial,this.renderToScreen?null:t);break;case ri.OUTPUT.Depth:this.depthRenderMaterial.uniforms.cameraNear.value=this.camera.near,this.depthRenderMaterial.uniforms.cameraFar.value=this.camera.far,this._renderPass(e,this.depthRenderMaterial,this.renderToScreen?null:t);break;case ri.OUTPUT.Normal:this.copyMaterial.uniforms.tDiffuse.value=this.normalTexture||null,this.copyMaterial.blending=kt,this._renderPass(e,this.copyMaterial,this.renderToScreen?null:t);break;case ri.OUTPUT.Default:this.copyMaterial.uniforms.tDiffuse.value=i.texture,this.copyMaterial.blending=kt,this._renderPass(e,this.copyMaterial,this.renderToScreen?null:t),this.blendMaterial.uniforms.intensity.value=this.blendIntensity,this.blendMaterial.uniforms.tDiffuse.value=this.pdRenderTarget.texture,this._renderPass(e,this.blendMaterial,this.renderToScreen?null:t);break;default:console.warn("THREE.GTAOPass: Unknown output type.")}}_renderPass(e,t,i,r,s){e.getClearColor(this._originalClearColor);const a=e.getClearAlpha(),o=e.autoClear;e.setRenderTarget(i),e.autoClear=!1,r!=null&&(e.setClearColor(r),e.setClearAlpha(s||0),e.clear()),this._fsQuad.material=t,this._fsQuad.render(e),e.autoClear=o,e.setClearColor(this._originalClearColor),e.setClearAlpha(a)}_renderOverride(e,t,i,r,s){e.getClearColor(this._originalClearColor);const a=e.getClearAlpha(),o=e.autoClear;e.setRenderTarget(i),e.autoClear=!1,r=t.clearColor||r,s=t.clearAlpha||s,r!=null&&(e.setClearColor(r),e.setClearAlpha(s||0),e.clear()),this.scene.overrideMaterial=t,e.render(this.scene,this.camera),this.scene.overrideMaterial=null,e.autoClear=o,e.setClearColor(this._originalClearColor),e.setClearAlpha(a)}_overrideVisibility(){const e=this.scene,t=this._visibilityCache;e.traverse(function(i){(i.isPoints||i.isLine||i.isLine2)&&i.visible&&(i.visible=!1,t.push(i))})}_restoreVisibility(){const e=this._visibilityCache;for(let t=0;t<e.length;t++)e[t].visible=!0;e.length=0}_generateNoise(e=64){const t=new kg,i=e*e*4,r=new Uint8Array(i);for(let a=0;a<e;a++)for(let o=0;o<e;o++){const c=a,l=o;r[(a*e+o)*4]=(t.noise(c,l)*.5+.5)*255,r[(a*e+o)*4+1]=(t.noise(c+e,l)*.5+.5)*255,r[(a*e+o)*4+2]=(t.noise(c,l+e)*.5+.5)*255,r[(a*e+o)*4+3]=(t.noise(c+e,l+e)*.5+.5)*255}const s=new yn(r,e,e,oi,Wt);return s.wrapS=Ji,s.wrapT=Ji,s.needsUpdate=!0,s}}ri.OUTPUT={Off:-1,Default:0,Diffuse:1,Depth:2,Normal:3,AO:4,Denoise:5};const Or={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		#include <tonemapping_pars_fragment>
		#include <colorspace_pars_fragment>

		varying vec2 vUv;

		void main() {

			gl_FragColor = texture2D( tDiffuse, vUv );

			// tone mapping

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

			// color space

			#ifdef SRGB_TRANSFER

				gl_FragColor = sRGBTransferOETF( gl_FragColor );

			#endif

		}`};class zg extends Pn{constructor(){super(),this.isOutputPass=!0,this.uniforms=Oi.clone(Or.uniforms),this.material=new rc({name:Or.name,uniforms:this.uniforms,vertexShader:Or.vertexShader,fragmentShader:Or.fragmentShader}),this._fsQuad=new io(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,i){this.uniforms.tDiffuse.value=i.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},Ze.getTransfer(this._outputColorSpace)===at&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===La?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===Da?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===Fa?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===Na?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===es?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===Ua?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===Ia&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}const no={pla:{label:"Standard PLA",roughness:.36,metalness:0,clearcoat:.2,clearcoatRoughness:.32,ior:1.46,envMapIntensity:.72,sheen:0,sheenRoughness:.5},matte_pla:{label:"Matte PLA",roughness:.84,metalness:0,clearcoat:0,clearcoatRoughness:.8,ior:1.45,envMapIntensity:.56,sheen:.08,sheenRoughness:.82},silk_pla:{label:"Silk PLA",roughness:.18,metalness:.56,clearcoat:.65,clearcoatRoughness:.15,ior:1.52,envMapIntensity:1.25,sheen:0,sheenRoughness:.3},petg:{label:"PETG",roughness:.16,metalness:0,clearcoat:.85,clearcoatRoughness:.08,ior:1.57,envMapIntensity:.96,sheen:0,sheenRoughness:.2},translucent_pla:{label:"Translucent PLA",roughness:.28,metalness:0,clearcoat:.22,clearcoatRoughness:.26,ior:1.47,envMapIntensity:.68,sheen:0,sheenRoughness:.5}};function xc(n){let e=n.r,t=n.g,i=n.b;const r=.2126*e+.7152*t+.0722*i;if(r<.03)if(r>1e-5){const s=.03/r;e*=s,t*=s,i*=s}else e=.03,t=.03,i=.03;else if(r>.85){const s=.85/r;e*=s,t*=s,i*=s}return[Math.max(.02,Math.min(.88,e)),Math.max(.02,Math.min(.88,t)),Math.max(.02,Math.min(.88,i))]}function Hg(n){const e=new Ue;return n.map(t=>{e.set(t||"#CCCCCC");const[i,r,s]=xc(e),a=.2126*i+.7152*r+.0722*s;return a<.08?.4:a<.28?1.2:a<.6?1.8:2.8})}function Us(n,e){return e==="off"?n.map(()=>0):e==="normal_pla"?n.map(t=>Math.min(.6,+(t*.3).toFixed(2))):n.map(t=>+t.toFixed(2))}function Vg(){const n=[[.5,0,.5],[.37,.4,.78],[0,.5,.98],[-.37,.4,.78],[-.5,0,.5],[-.37,-.4,.22],[0,-.5,.02],[.37,-.4,.22]],e=n.length,t=[],i=[],r=[],s=[],a=n.map(([h,u])=>{const _=u*1.15,S=Math.hypot(h,_)||1;return[h/S,_/S,0]});for(let h=0;h<e;h++){const[u,_,S]=n[h],[m,f,y]=a[h];t.push(u,_,.5),i.push(m,f,y),r.push(1,S),t.push(u,_,-.5),i.push(m,f,y),r.push(0,S)}for(let h=0;h<e;h++){const u=(h+1)%e,_=h*2,S=h*2+1,m=u*2,f=u*2+1;s.push(_,S,f),s.push(_,f,m)}const o=t.length/3;t.push(0,0,.5),i.push(0,0,1),r.push(.5,.5);const c=t.length/3;for(let h=0;h<e;h++)t.push(n[h][0],n[h][1],.5),i.push(0,0,1),r.push(.5,n[h][2]);for(let h=0;h<e;h++){const u=(h+1)%e;s.push(o,c+h,c+u)}const l=t.length/3;t.push(0,0,-.5),i.push(0,0,-1),r.push(.5,.5);const d=t.length/3;for(let h=0;h<e;h++)t.push(n[h][0],n[h][1],-.5),i.push(0,0,-1),r.push(.5,n[h][2]);for(let h=0;h<e;h++){const u=(h+1)%e;s.push(l,d+u,d+h)}const p=new jt;return p.setAttribute("position",new vt(t,3)),p.setAttribute("normal",new vt(i,3)),p.setAttribute("uv",new vt(r,2)),p.setIndex(s),p.computeBoundingSphere(),p}function Wg(n,e){const t=no[n],i=new eh({color:new Ue("#ffffff"),roughness:t.roughness,metalness:t.metalness,clearcoat:t.clearcoat,clearcoatRoughness:t.clearcoatRoughness,ior:t.ior,envMapIntensity:t.envMapIntensity,sheen:t.sheen,sheenRoughness:t.sheenRoughness,sheenColor:new Ue("#ffffff"),transparent:!1,depthWrite:!0,transmission:0,emissive:new Ue(0),emissiveIntensity:0});return i.customProgramCacheKey=()=>"fdm-physical-pbr-v3",i.onBeforeCompile=r=>{r.uniforms.uFlowGlossStrength=e.uFlowGlossStrength,r.uniforms.uGrooveAoStrength=e.uGrooveAoStrength,r.uniforms.uEnableZSeam=e.uEnableZSeam,r.uniforms.uFocalLenPx=e.uFocalLenPx,r.vertexShader=r.vertexShader.replace("#include <common>",`#include <common>
        attribute vec4 aFlowSeam;
        attribute vec3 aCoarseColor;
        uniform float uEnableZSeam;
        uniform float uFocalLenPx;
        varying float vFlowNorm;
        varying float vBeadV;
        varying float vLayersPerPx;
        varying vec3 vCoarseColor;`).replace("#include <beginnormal_vertex>",`#include <beginnormal_vertex>
        #ifdef USE_INSTANCING
          vec4 fdmCenterMv = modelViewMatrix * instanceMatrix * vec4(0.0, 0.0, 0.0, 1.0);
        #else
          vec4 fdmCenterMv = modelViewMatrix * vec4(0.0, 0.0, 0.0, 1.0);
        #endif
        float fdmViewDist = max(1.0, -fdmCenterMv.z);
        float fdmMmPerPx = fdmViewDist / max(uFocalLenPx, 1.0);
        vLayersPerPx = fdmMmPerPx / max(aFlowSeam.w, 0.04);
        vCoarseColor = aCoarseColor;
        float fdmNormFade = smoothstep(0.18, 0.85, vLayersPerPx);
        float fdmSideMask = smoothstep(0.08, 0.30, abs(objectNormal.x)) * (1.0 - smoothstep(0.20, 0.60, abs(objectNormal.z)));
        objectNormal.y *= mix(1.0, 0.08, fdmNormFade * fdmSideMask);
        objectNormal = normalize(objectNormal);`).replace("#include <begin_vertex>",`#include <begin_vertex>
        vFlowNorm = aFlowSeam.x;
        vBeadV = uv.y;
        if (uEnableZSeam > 0.5) {
          float zPinch = 0.0;
          if (aFlowSeam.y > 0.5) {
            zPinch = max(zPinch, aFlowSeam.y * smoothstep(0.16, 0.5, -position.z));
          }
          if (aFlowSeam.z > 0.5) {
            zPinch = max(zPinch, aFlowSeam.z * smoothstep(0.16, 0.5, position.z));
          }
          transformed.xy *= (1.0 - 0.16 * clamp(zPinch, 0.0, 1.0));
        }`),r.fragmentShader=r.fragmentShader.replace("#include <common>",`#include <common>
        uniform float uFlowGlossStrength;
        uniform float uGrooveAoStrength;
        varying float vFlowNorm;
        varying float vBeadV;
        varying float vLayersPerPx;
        varying vec3 vCoarseColor;`).replace("#include <color_fragment>",`#include <color_fragment>
        float fdmColorBlend = smoothstep(0.22, 0.95, vLayersPerPx);
        float fdmGrooveFade = 1.0 - smoothstep(0.18, 0.75, vLayersPerPx);
        diffuseColor.rgb = mix(diffuseColor.rgb, vCoarseColor, fdmColorBlend);
        float fdmSeamDist = min(vBeadV, 1.0 - vBeadV);
        float fdmGrooveAO = mix(0.82, 1.0, smoothstep(0.0, 0.24, fdmSeamDist));
        diffuseColor.rgb *= mix(1.0, fdmGrooveAO, uGrooveAoStrength * fdmGrooveFade);`).replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
        roughnessFactor = clamp(
          roughnessFactor + (vFlowNorm - 0.5) * 0.26 * uFlowGlossStrength,
          0.06,
          0.96
        );
        float fdmSpecAA = smoothstep(0.20, 0.90, vLayersPerPx);
        #ifndef FLAT_SHADED
          vec3 fdmDx = dFdx(vNormal);
          vec3 fdmDy = dFdy(vNormal);
          float fdmNormalVar = clamp(dot(fdmDx, fdmDx) + dot(fdmDy, fdmDy), 0.0, 1.0);
          roughnessFactor = sqrt(clamp(roughnessFactor * roughnessFactor + min(2.0 * fdmNormalVar, 0.22) + 0.14 * fdmSpecAA, 0.0036, 0.96));
        #else
          roughnessFactor = sqrt(clamp(roughnessFactor * roughnessFactor + 0.14 * fdmSpecAA, 0.0036, 0.96));
        #endif`)},i}function Xr(n,e,t){const i=no[e];n.transparent=!1,n.depthWrite=!0,n.transmission=0,n.emissive.setHex(0),n.emissiveIntensity=0,t?(n.roughness=Math.max(.3,i.roughness),n.metalness=i.metalness*.6,n.clearcoat=i.clearcoat*.5,n.clearcoatRoughness=i.clearcoatRoughness,n.ior=i.ior,n.envMapIntensity=Math.min(.58,i.envMapIntensity),n.sheen=i.sheen*.5,n.sheenRoughness=i.sheenRoughness):(n.roughness=i.roughness,n.metalness=i.metalness,n.clearcoat=i.clearcoat,n.clearcoatRoughness=i.clearcoatRoughness,n.ior=i.ior,n.envMapIntensity=i.envMapIntensity,n.sheen=i.sheen,n.sheenRoughness=i.sheenRoughness),n.needsUpdate=!0}const Ra=65535;function Xg(n,e){const{positions:t,dimensions:i,colorIndices:r,flags:s,segmentCount:a,bounds:o,defaultLineWidth:c,defaultLayerHeight:l}=n;let d=1/0;for(let N=0;N<a;N++){const T=i[N*2+1];T>=.04&&T<d&&(d=T)}const p=Gt.clamp(d<10?d:l,.04,.5),h=Math.max(.45,c*1.25),u=Math.max(1,Math.ceil((o.maxX-o.minX)/h)+2),_=Math.max(1,Math.ceil((o.maxY-o.minY)/h)+2),S=u*_,m=o.minX,f=o.minY,y=Number.isFinite(o.minZ)?o.minZ:0;let C=Math.max(4096,Math.floor(n.outerCount*2)),b=0,R=new Float32Array(C),w=new Float32Array(C),g=new Uint16Array(C),x=new Uint32Array(C),D=new Int32Array(C);const P=()=>{if(b<C)return;const N=Math.floor(C*1.6),T=new Float32Array(N);T.set(R),R=T;const I=new Float32Array(N);I.set(w),w=I;const O=new Uint16Array(N);O.set(g),g=O;const G=new Uint32Array(N);G.set(x),x=G;const ee=new Int32Array(N);ee.set(D),D=ee,C=N},E=new Map,L=h*.75;for(let N=0;N<a;N++){if(s[N]!==1&&s[N]!==2)continue;const T=N*6,I=t[T],O=t[T+1],G=t[T+2],ee=t[T+3],z=t[T+4],q=t[T+5],j=Math.hypot(ee-I,z-O),se=Math.max(1,Math.min(48,Math.ceil(j/L))),Se=r[N]%e;for(let Y=0;Y<=se;Y++){const ae=Y/se,pe=I+(ee-I)*ae,xe=O+(z-O)*ae,de=G+(q-G)*ae,ie=Math.max(0,Math.min(u-1,Math.floor((pe-m)/h))),De=Math.max(0,Math.min(_-1,Math.floor((xe-f)/h))),Ne=Math.max(0,Math.round((de-y)/p))*S+De*u+ie;P();const Ie=b++;R[Ie]=pe,w[Ie]=xe,g[Ie]=Se,x[Ie]=N;const be=E.get(Ne);D[Ie]=be===void 0?-1:be,E.set(Ne,Ie)}}return{cellXY:h,layerStepZ:p,gridW:u,gridH:_,minX:m,minY:f,minZ:y,cellHead:E,sampleX:R.slice(0,b),sampleY:w.slice(0,b),sampleColor:g.slice(0,b),sampleSegIdx:x.slice(0,b),sampleNext:D.slice(0,b)}}function Gn(n,e,t,i,r,s){const{cellXY:a,gridW:o,gridH:c,minX:l,minY:d,cellHead:p,sampleX:h,sampleY:u,sampleColor:_,sampleSegIdx:S,sampleNext:m}=n,f=o*c,y=i*f,C=Math.max(0,Math.min(o-1,Math.floor((e-l)/a))),b=Math.max(0,Math.min(c-1,Math.floor((t-d)/a))),R=Math.max(0,C-1),w=Math.min(o-1,C+1),g=Math.max(0,b-1),x=Math.min(c-1,b+1);let D=r,P=-1;for(let E=g;E<=x;E++){const L=y+E*o;for(let N=R;N<=w;N++){let T=p.get(L+N);if(T!==void 0)for(;T!==-1;){const I=h[T]-e,O=u[T]-t,G=I*I+O*O;G<=D&&(D=G,P=T),T=m[T]}}}return P===-1?(s.color=Ra,s.segIdx=-1,!1):(s.color=_[P],s.segIdx=S[P],s.x=h[P],s.y=u[P],s.dist=Math.sqrt(D),!0)}function Mc(n,e){const t=performance.now(),{data:i,colorCount:r,baseLinearColors:s,layerStepZ:a,minZ:o,entries:c}=n,{positions:l,dimensions:d,colorIndices:p,flags:h,backingColorIndices:u,segmentCount:_}=i,S={color:Ra,segIdx:-1,x:0,y:0,dist:0},m=new Float32Array(_*3);for(const C of c){const b=C.mesh.instanceColor;if(!b)continue;const R=b.array,w=C.mesh.count,g=C.visibleSegIndices,x=e[C.colorIndex]??0;if(x<=.005){const D=C.colorIndex*3,P=s[D],E=s[D+1],L=s[D+2];for(let N=0;N<w;N++){const T=N*3;R[T]=P,R[T+1]=E,R[T+2]=L;const I=g[N]*3;m[I]=P,m[I+1]=E,m[I+2]=L}b.needsUpdate=!0;continue}for(let D=0;D<w;D++){const P=g[D],E=p[P]%r,L=e[E]??x,N=E*3,T=s[N],I=s[N+1],O=s[N+2];if(L<=.005||h[P]!==1&&h[P]!==2){const Ge=D*3;R[Ge]=T,R[Ge+1]=I,R[Ge+2]=O;const Ee=P*3;m[Ee]=T,m[Ee+1]=I,m[Ee+2]=O;continue}const G=P*6,ee=P*2,z=d[ee],q=d[ee+1],j=Math.max(z,i.defaultLineWidth,.2),se=(l[G]+l[G+3])*.5,Se=(l[G+1]+l[G+4])*.5,Y=(l[G+2]+l[G+5])*.5,ae=Math.max(0,Math.round((Y-o)/a)),pe=1.2*j,xe=pe*pe,de=1/(j*j),ie=Math.max(.03,.55*L);let De=T,Me=I,Ne=O;if(h[P]===2){const Ge=1-Math.exp(-q/ie);let Ee=Ge*T,we=Ge*I,A=Ge*O,v=Ge,k=1-Ge;const te=Math.min(16,Math.max(1,Math.round(Math.min(ie*2.2,2.2)/a))),Q=1-Math.exp(-a/ie);let re=se,ce=Se;for(let J=1;J<=te&&k>.02;J++){const oe=ae-J;if(oe<0||!Gn(n,re,ce,oe,xe,S))break;re=S.x,ce=S.y;const F=Math.exp(-(S.dist*S.dist)*de),$=k*Q*F,X=S.color*3;Ee+=$*s[X],we+=$*s[X+1],A+=$*s[X+2],v+=$,k*=1-Q}const Z=v>1e-6?1/v:1;De=Ee*Z,Me=we*Z,Ne=A*Z}else{const Ge=Gt.clamp(.42+.53*Math.exp(-Math.pow(L/1.05,2)),.42,.95),Ee=Math.max(1,Math.min(4,Math.round(1+L*1.1)));let we=0,A=0,v=0,k=0,te=0,Q=0,re=0,ce=se,Z=Se;for(let F=1;F<=Ee&&Gn(n,ce,Z,ae+F,xe,S);F++){ce=S.x,Z=S.y;const $=Math.exp(-(F*a)/ie)*Math.exp(-(S.dist*S.dist)*de),X=S.color*3,he=s[X],ne=s[X+1],ue=s[X+2];we+=$*he,A+=$*ne,v+=$*ue,k+=$*Math.log(he),te+=$*Math.log(ne),Q+=$*Math.log(ue),re+=$}let J=se,oe=Se;for(let F=1;F<=Ee;F++){const $=ae-F;if($<0||!Gn(n,J,oe,$,xe,S))break;J=S.x,oe=S.y;const X=Math.exp(-(F*a)/ie)*Math.exp(-(S.dist*S.dist)*de),he=S.color*3,ne=s[he],ue=s[he+1],Ce=s[he+2];we+=X*ne,A+=X*ue,v+=X*Ce,k+=X*Math.log(ne),te+=X*Math.log(ue),Q+=X*Math.log(Ce),re+=X}if(re>1e-6){const F=1/re,$=.5*Math.exp(k*F)+.5*(we*F),X=.5*Math.exp(te*F)+.5*(A*F),he=.5*Math.exp(Q*F)+.5*(v*F),ne=1-Ge;De=Ge*T+ne*$,Me=Ge*I+ne*X,Ne=Ge*O+ne*he}}const Ie=1.5*j,be=1-Math.exp(-Ie/L),$e=u[P];let He,it,Je;if($e!==Ra){const Ge=$e%r*3;He=s[Ge],it=s[Ge+1],Je=s[Ge+2]}else He=T*.25,it=I*.25,Je=O*.25;const ut=1.25*j/Math.max(L,.06),ot=Math.pow(T,ut),pt=Math.pow(I,ut),mt=Math.pow(O,ut),dt=1-be,B=be*De+dt*He*ot,ft=be*Me+dt*it*pt,Qe=be*Ne+dt*Je*mt,je=D*3;R[je]=B,R[je+1]=ft,R[je+2]=Qe;const fe=P*3;m[fe]=B,m[fe+1]=ft,m[fe+2]=Qe}b.needsUpdate=!0}const f=4,y=[1,Math.exp(-.5*(1/2.1)*(1/2.1)),Math.exp(-.5*(2/2.1)*(2/2.1)),Math.exp(-.5*(3/2.1)*(3/2.1)),Math.exp(-.5*(4/2.1)*(4/2.1))];for(const C of c){const b=C.mesh.geometry.getAttribute("aCoarseColor");if(!b)continue;const R=b.array,w=C.mesh.count,g=C.visibleSegIndices;for(let x=0;x<w;x++){const D=g[x],P=D*3,E=m[P],L=m[P+1],N=m[P+2],T=x*3;if(r<=1||h[D]!==1&&h[D]!==2){R[T]=E,R[T+1]=L,R[T+2]=N;continue}const I=D*6,O=d[D*2],G=Math.max(O,i.defaultLineWidth,.2),ee=1.4*G,z=ee*ee,q=1/(G*G),j=(l[I]+l[I+3])*.5,se=(l[I+1]+l[I+4])*.5,Se=(l[I+2]+l[I+5])*.5,Y=Math.max(0,Math.round((Se-o)/a));let ae=E,pe=L,xe=N,de=1,ie=j,De=se;for(let be=1;be<=f&&!(!Gn(n,ie,De,Y+be,z,S)||S.segIdx<0);be++){ie=S.x,De=S.y;const $e=y[be]*Math.exp(-(S.dist*S.dist)*q),He=S.segIdx*3;ae+=$e*m[He],pe+=$e*m[He+1],xe+=$e*m[He+2],de+=$e}let Me=j,Ne=se;for(let be=1;be<=f;be++){const $e=Y-be;if($e<0||!Gn(n,Me,Ne,$e,z,S)||S.segIdx<0)break;Me=S.x,Ne=S.y;const He=y[be]*Math.exp(-(S.dist*S.dist)*q),it=S.segIdx*3;ae+=He*m[it],pe+=He*m[it+1],xe+=He*m[it+2],de+=He}const Ie=1/de;R[T]=ae*Ie,R[T+1]=pe*Ie,R[T+2]=xe*Ie}b.needsUpdate=!0}return+(performance.now()-t).toFixed(1)}function Os(n,e){let t=n*374761393+e*668265263|0;return t=(t^t>>>13)*1274126177|0,((t^t>>>16)>>>0)/4294967295*2-1}function qg(n,e,t,i,r,s,a,o){const c=performance.now(),l=new Hn;l.name="GcodeModelGroup";const{positions:d,dimensions:p,colorIndices:h,flags:u,flowRates:_,seamFlags:S,layerIndices:m,flowStats:f,segmentCount:y,filamentColors:C,bounds:b}=n,R=Math.max(1,C.length),w=new Uint32Array(R);let g=0;for(let ie=0;ie<y;ie++){if(!t&&u[ie]===0)continue;const De=h[ie]%R;w[De]++,g++}const x=(b.minX+b.maxX)*.5,D=(b.minY+b.maxY)*.5,P=Number.isFinite(b.minBottomZ)?b.minBottomZ:0,E=Math.max(0,b.maxX-b.minX),L=Math.max(0,b.maxZ-P),N=Math.max(0,b.maxY-b.minY),T=[],I=[],O=new Array(R).fill(null),G=new Array(R).fill(null),ee=new Array(R).fill(null),z=new Uint32Array(R),q=new Float32Array(R*3),j=new Ue;for(let ie=0;ie<R;ie++){j.set(C[ie]??"#CCCCCC");const[De,Me,Ne]=xc(j);q[ie*3]=De,q[ie*3+1]=Me,q[ie*3+2]=Ne}for(let ie=0;ie<R;ie++){if(w[ie]===0)continue;const De=Wg(i,o);Xr(De,i,r),T.push(De);const Me=e.clone(),Ne=new Float32Array(w[ie]*4);Me.setAttribute("aFlowSeam",new Kn(Ne,4));const Ie=new Float32Array(w[ie]*3);Me.setAttribute("aCoarseColor",new Kn(Ie,3)),I.push(Me);const be=new Ka(Me,De,w[ie]);be.instanceColor=new Kn(new Float32Array(w[ie]*3),3),be.castShadow=!0,be.receiveShadow=!0,be.frustumCulled=!1,be.name=`Filament_${ie}`,O[ie]=be,G[ie]=new Uint32Array(w[ie]),ee[ie]=Ne,l.add(be)}const se=Math.max(.5,f.maxFlow-f.minFlow);for(let ie=0;ie<y;ie++){if(!t&&u[ie]===0)continue;const De=h[ie]%R,Me=O[De],Ne=G[De],Ie=ee[De];if(!Me||!Ne||!Ie)continue;const be=ie*6,$e=ie*2;let He=p[$e];const it=p[$e+1];let Je=0,ut=0;if(a){const qe=m[ie];Je=Os(qe,1)*.008,ut=Os(qe,2)*.008,He*=1+Os(qe,3)*.025}const ot=d[be]-x+Je,pt=d[be+2]-it*.5-P,mt=-(d[be+1]-D)+ut,dt=d[be+3]-x+Je,B=d[be+5]-it*.5-P,ft=-(d[be+4]-D)+ut,Qe=dt-ot,je=B-pt,fe=ft-mt,Ge=Math.hypot(Qe,je,fe);if(Ge<1e-4)continue;const Ee=1/Ge,we=Qe*Ee,A=je*Ee,v=fe*Ee;let k,te,Q;if(Math.abs(A)>.99){const gt=-v,Qt=A,nn=1/(Math.hypot(0,gt,Qt)||1);k=0*nn,te=gt*nn,Q=Qt*nn}else{const qe=1/(Math.hypot(v,we)||1);k=v*qe,te=0,Q=-we*qe}const re=A*Q-v*te,ce=v*k-we*Q,Z=we*te-A*k,J=Ge+Math.min(He*.45,Ge*.42),oe=(ot+dt)*.5,F=(pt+B)*.5,$=(mt+ft)*.5,X=z[De]++;Ne[X]=ie;const he=Gt.clamp((_[ie]-f.minFlow)/se,0,1),ne=S[ie],ue=Math.min(1,1.4/Math.max(Ge,.5)),Ce=(ne&1)!==0?ue:0,Ve=(ne&2)!==0?ue:0,le=X*4;Ie[le]=he,Ie[le+1]=Ce,Ie[le+2]=Ve,Ie[le+3]=it;const Te=Me.instanceMatrix.array,Fe=X*16,_e=it*1.06;Te[Fe+0]=k*He,Te[Fe+1]=te*He,Te[Fe+2]=Q*He,Te[Fe+3]=0,Te[Fe+4]=re*_e,Te[Fe+5]=ce*_e,Te[Fe+6]=Z*_e,Te[Fe+7]=0,Te[Fe+8]=we*J,Te[Fe+9]=A*J,Te[Fe+10]=v*J,Te[Fe+11]=0,Te[Fe+12]=oe,Te[Fe+13]=F,Te[Fe+14]=$,Te[Fe+15]=1}const Se=[];for(let ie=0;ie<R;ie++){const De=O[ie],Me=G[ie];if(!De||!Me)continue;De.count=z[ie],De.instanceMatrix.needsUpdate=!0;const Ne=De.geometry.getAttribute("aFlowSeam");Ne&&(Ne.needsUpdate=!0),De.computeBoundingSphere(),Se.push({mesh:De,colorIndex:ie,visibleSegIndices:Me})}const Y=Xg(n,R),ae={data:n,colorCount:R,baseLinearColors:q,...Y,entries:Se};Mc(ae,s);const pe=e.index?e.index.count/3:28,xe=g*pe,de=+(performance.now()-c).toFixed(1);return{group:l,materials:T,clonedGeometries:I,tdCache:ae,visibleSegments:g,triangleCount:xe,buildTimeMs:de,sizeXMm:E,sizeYMm:L,sizeZMm:N}}const Yg={studio:"./hdri/studio.hdr",daylight:"./hdri/daylight.hdr",warm:"./hdri/warm.hdr"},Kg={"30cm":300,"50cm":500,"1m":1e3};function Zg(){const e=document.createElement("canvas");e.width=512,e.height=512;const t=e.getContext("2d"),i=t.createRadialGradient(512*.5,512*.5,20,512*.5,512*.5,512*.5);i.addColorStop(0,"#3d434f"),i.addColorStop(.55,"#2a2f38"),i.addColorStop(1,"#191d24"),t.fillStyle=i,t.fillRect(0,0,512,512);const r=t.getImageData(0,0,512,512),s=r.data;for(let o=0;o<s.length;o+=4){const c=(o*2654435761&255)/255-.5,l=Math.round(c*4);s[o]=Math.max(0,Math.min(255,s[o]+l)),s[o+1]=Math.max(0,Math.min(255,s[o+1]+l)),s[o+2]=Math.max(0,Math.min(255,s[o+2]+l))}t.putImageData(r,0,0);const a=new $d(e);return a.colorSpace=Vt,a.needsUpdate=!0,a}class $g{container;renderer;scene;camera;controls;pmrem;hdrLoader=new Rg;baseBeadGeo;modelGroup=null;modelMaterials=[];clonedGeometries=[];tdCache=null;fdmUniforms;tabletopMesh;tabletopMat;gridHelper;interactiveHemi;interactiveDir;keyLight;fillLight;roomEnvTex=null;hdriCache=new Map;hdriFallbackFlags=new Map;currentData=null;settings;modelBounds={sizeX:40,sizeY:40,sizeZ:40,radius:35};buildStats={visibleSegments:0,triangleCount:0,buildTimeMs:0};lastFrameMs=0;rafId=0;active=!0;disposed=!1;resizeObserver;onStatsUpdate;hdriLoadToken=0;constructor(e,t,i){this.container=e,this.settings={...t},this.onStatsUpdate=i,this.fdmUniforms={uFlowGlossStrength:{value:t.flowGlossStrength},uGrooveAoStrength:{value:t.grooveAoStrength},uEnableZSeam:{value:t.enableZSeam?1:0},uFocalLenPx:{value:900}},this.renderer=new fg({antialias:!0,powerPreference:"high-performance",preserveDrawingBuffer:!1}),this.renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,2)),this.renderer.setSize(e.clientWidth||1280,e.clientHeight||720,!1),this.renderer.toneMapping=es,this.renderer.toneMappingExposure=1.02,this.renderer.outputColorSpace=Vt,this.renderer.shadowMap.enabled=!0,this.renderer.shadowMap.type=Wn,this.renderer.domElement.style.width="100%",this.renderer.domElement.style.height="100%",this.renderer.domElement.style.display="block",e.appendChild(this.renderer.domElement),this.scene=new $l,this.scene.background=new Ue("#101319");const r=(e.clientWidth||1280)/Math.max(1,e.clientHeight||720);this.camera=new Jt(38,r,.5,4e3),this.camera.position.set(78,64,88),this.controls=new mg(this.camera,this.renderer.domElement),this.controls.enableDamping=!0,this.controls.dampingFactor=.07,this.controls.minDistance=8,this.controls.maxDistance=2e3,this.controls.maxPolarAngle=Math.PI*.495,this.controls.target.set(0,20,0),this.controls.update(),this.pmrem=new nr(this.renderer),this.pmrem.compileEquirectangularShader(),this.baseBeadGeo=Vg();const s=new $a(650,72);s.rotateX(-Math.PI/2);const a=Zg();this.tabletopMat=new Qr({map:a,roughness:.9,metalness:.04,envMapIntensity:.32}),this.tabletopMesh=new Pt(s,this.tabletopMat),this.tabletopMesh.position.y=-.02,this.tabletopMesh.receiveShadow=!0,this.scene.add(this.tabletopMesh),this.gridHelper=new _h(260,26,"#3b4454","#232833"),this.gridHelper.position.y=0,this.scene.add(this.gridHelper),this.interactiveHemi=new dh("#e8eefc","#1e222b",.6),this.interactiveDir=new Ls("#ffffff",1.2),this.interactiveDir.position.set(85,130,75),this.scene.add(this.interactiveHemi,this.interactiveDir),this.keyLight=new Ls("#fffaf2",2.15),this.keyLight.castShadow=!0,this.keyLight.shadow.mapSize.set(2048,2048),this.keyLight.shadow.radius=2,this.keyLight.shadow.bias=-3e-4,this.keyLight.shadow.normalBias=.025,this.scene.add(this.keyLight,this.keyLight.target),this.fillLight=new Ls("#dbe8ff",.2),this.fillLight.position.set(-70,50,-60),this.scene.add(this.fillLight);const o=new Pg;this.roomEnvTex=this.pmrem.fromScene(o,.04).texture,o.dispose(),this.applyLightingMode(),this.updateKeyLightTransform(),this.resizeObserver=new ResizeObserver(()=>this.handleResize()),this.resizeObserver.observe(e),this.startLoop()}handleResize(){const e=this.container.clientWidth,t=this.container.clientHeight;e<=0||t<=0||(this.renderer.setSize(e,t,!1),this.camera.aspect=e/t,this.settings.viewingDistance!=="free"?this.applyViewingDistance(!1):this.camera.updateProjectionMatrix())}updateFocalLengthUniform(e){const t=Gt.degToRad(this.camera.fov);this.fdmUniforms.uFocalLenPx.value=Math.max(1,e)/(2*Math.tan(t*.5))}startLoop(){if(this.disposed||!this.active||this.rafId!==0)return;const e=()=>{if(this.disposed||!this.active){this.rafId=0;return}this.rafId=requestAnimationFrame(e);const t=performance.now();this.controls.update(),this.updateFocalLengthUniform((this.container.clientHeight||720)*this.renderer.getPixelRatio()),this.renderer.render(this.scene,this.camera),this.lastFrameMs=+(performance.now()-t).toFixed(2)};e()}setActive(e){this.disposed||(this.active=e,e?(this.handleResize(),this.startLoop()):this.rafId!==0&&(cancelAnimationFrame(this.rafId),this.rafId=0))}clearModel(){this.disposeCurrentModel(),this.currentData=null,this.modelBounds={sizeX:40,sizeY:40,sizeZ:40,radius:35},this.buildStats={visibleSegments:0,triangleCount:0,buildTimeMs:0},this.tabletopMesh.scale.set(1,1,1),this.updateKeyLightTransform(),this.resetCamera(),this.disposed||(this.updateFocalLengthUniform((this.container.clientHeight||720)*this.renderer.getPixelRatio()),this.renderer.render(this.scene,this.camera))}setParsedData(e){this.currentData=e,this.rebuildModel(!0)}updateSettings(e){const t=this.settings;this.settings={...this.settings,...e},this.fdmUniforms.uFlowGlossStrength.value=this.settings.flowGlossStrength,this.fdmUniforms.uGrooveAoStrength.value=this.settings.grooveAoStrength,this.fdmUniforms.uEnableZSeam.value=this.settings.enableZSeam?1:0;const i=t.showAllStructures!==this.settings.showAllStructures||t.enableMicroJitter!==this.settings.enableMicroJitter,r=t.tdMode!==this.settings.tdMode||t.filamentTds!==this.settings.filamentTds,s=t.materialPreset!==this.settings.materialPreset||t.liveRealisticPreview!==this.settings.liveRealisticPreview,a=t.hdriPreset!==this.settings.hdriPreset||t.hdriRotationDeg!==this.settings.hdriRotationDeg||t.showHdriBackground!==this.settings.showHdriBackground||t.liveRealisticPreview!==this.settings.liveRealisticPreview,o=t.keyLightAzimuthDeg!==this.settings.keyLightAzimuthDeg||t.keyLightElevationDeg!==this.settings.keyLightElevationDeg||t.hdriPreset!==this.settings.hdriPreset,c=t.viewingDistance!==this.settings.viewingDistance||t.ppi!==this.settings.ppi;if(i&&this.currentData)this.rebuildModel(!1);else if(r&&this.tdCache&&Mc(this.tdCache,this.settings.filamentTds),s){const l=!this.settings.liveRealisticPreview;for(const d of this.modelMaterials)Xr(d,this.settings.materialPreset,l)}a&&this.applyLightingMode(),o&&this.updateKeyLightTransform(),c&&this.applyViewingDistance(!0),this.emitStats()}disposeCurrentModel(){if(this.modelGroup){this.scene.remove(this.modelGroup);for(const e of this.modelMaterials)e.dispose();for(const e of this.clonedGeometries)e.dispose();this.modelGroup.traverse(e=>{e instanceof Ka&&e.dispose()}),this.modelGroup=null,this.modelMaterials=[],this.clonedGeometries=[],this.tdCache=null}}rebuildModel(e){if(!this.currentData)return;this.disposeCurrentModel();const t=!this.settings.liveRealisticPreview,i=qg(this.currentData,this.baseBeadGeo,this.settings.showAllStructures,this.settings.materialPreset,t,this.settings.filamentTds,this.settings.enableMicroJitter,this.fdmUniforms);this.modelGroup=i.group,this.modelMaterials=i.materials,this.clonedGeometries=i.clonedGeometries,this.tdCache=i.tdCache,this.scene.add(this.modelGroup);const r=Math.max(12,Math.hypot(i.sizeXMm*.5,i.sizeYMm*.5,i.sizeZMm*.5));this.modelBounds={sizeX:i.sizeXMm,sizeY:i.sizeYMm,sizeZ:i.sizeZMm,radius:r},this.buildStats={visibleSegments:i.visibleSegments,triangleCount:i.triangleCount,buildTimeMs:i.buildTimeMs};const s=Math.max(1,r/45);this.tabletopMesh.scale.set(s,1,s),this.updateKeyLightTransform(),e?this.resetCamera():this.settings.viewingDistance!=="free"&&this.applyViewingDistance(!1),this.emitStats()}resetCamera(){const e=this.modelBounds.sizeY*.5;if(this.controls.target.set(0,e,0),this.settings.viewingDistance==="free"){this.camera.fov=38,this.camera.updateProjectionMatrix();const t=Math.max(55,this.modelBounds.radius*2.55),i=new V(.68,.44,.78).normalize();this.camera.position.copy(this.controls.target).addScaledVector(i,t),this.controls.enableZoom=!0}else{const t=new V(.68,.42,.78).normalize();this.camera.position.copy(this.controls.target).addScaledVector(t,300),this.applyViewingDistance(!0)}this.controls.update(),this.emitStats()}computeViewingTelemetry(){const e=Math.max(200,this.container.clientHeight||720),t=Math.max(60,Math.min(400,this.settings.ppi||110)),i=e*(25.4/t);if(this.settings.viewingDistance==="free"){const d=this.camera.position.distanceTo(this.controls.target),p=Gt.degToRad(this.camera.fov),h=2*d*Math.tan(p*.5),u=Math.min(100,this.modelBounds.sizeY/Math.max(1,h)*100);return{preset:"free",distanceMm:Math.round(d),fovDeg:+this.camera.fov.toFixed(1),screenHeightMm:+i.toFixed(0),apparentCoveragePct:+u.toFixed(1)}}const s=2*Math.atan(i/(2*500)),a=Gt.clamp(Gt.radToDeg(s),8,80),o=Kg[this.settings.viewingDistance],c=2*o*Math.tan(Gt.degToRad(a)*.5),l=Math.min(100,this.modelBounds.sizeY/Math.max(1,c)*100);return{preset:this.settings.viewingDistance,distanceMm:o,fovDeg:+a.toFixed(1),screenHeightMm:+i.toFixed(0),apparentCoveragePct:+l.toFixed(1)}}applyViewingDistance(e){const t=this.computeViewingTelemetry();if(this.settings.viewingDistance==="free"){this.camera.fov=38,this.camera.updateProjectionMatrix(),this.controls.enableZoom=!0,this.controls.update();return}if(this.camera.fov=t.fovDeg,this.camera.updateProjectionMatrix(),this.controls.enableZoom=!1,e){const i=this.controls.target,r=this.camera.position.clone().sub(i);r.lengthSq()<1e-4&&r.set(.68,.42,.78),r.normalize(),this.camera.position.copy(i).addScaledVector(r,t.distanceMm),this.controls.update()}}updateKeyLightTransform(e){const t=Math.max(24,this.modelBounds.radius),i=this.modelBounds.sizeY*.5,r=Gt.degToRad(this.settings.keyLightAzimuthDeg),s=Gt.degToRad(Gt.clamp(this.settings.keyLightElevationDeg,8,80)),a=t*3.4,o=Math.cos(s),c=Math.cos(r)*o*a,l=Math.sin(s)*a+i,d=Math.sin(r)*o*a;this.keyLight.position.set(c,l,d),this.keyLight.target.position.set(0,i,0),this.keyLight.target.updateMatrixWorld();const p=t*1.65,h=this.keyLight.shadow.camera;h.left=-p,h.right=p,h.top=p,h.bottom=-p,h.near=Math.max(1,a-t*2.6),h.far=a+t*3,h.updateProjectionMatrix();const u=Math.max(this.modelBounds.sizeX,this.modelBounds.sizeY,this.modelBounds.sizeZ),_=this.currentData?.defaultLayerHeight??.2;this.keyLight.shadow.bias=-3e-4,this.keyLight.shadow.normalBias=Gt.clamp(Math.max(_*.22,u*3e-4),.015,.055),this.keyLight.shadow.radius=2;const S=e??this.settings.liveRealisticPreview;this.settings.hdriPreset==="studio"?(this.keyLight.color.set("#fffdfa"),this.keyLight.intensity=S?2.15:1.7,this.fillLight.intensity=.2):this.settings.hdriPreset==="daylight"?(this.keyLight.color.set("#fff7e8"),this.keyLight.intensity=S?2.35:1.7,this.fillLight.intensity=S?.22:.2):(this.keyLight.color.set("#ffd9a8"),this.keyLight.intensity=S?2.2:1.7,this.fillLight.intensity=S?.18:.2)}async ensureHdriLoaded(e){const t=this.hdriCache.get(e);if(t)return{texture:t,isFallback:this.hdriFallbackFlags.get(e)??!1};try{const i=await this.hdrLoader.loadAsync(Yg[e]);i.mapping=Br;const r=this.pmrem.fromEquirectangular(i).texture;return i.dispose(),this.hdriCache.set(e,r),this.hdriFallbackFlags.set(e,!1),{texture:r,isFallback:!1}}catch(i){console.warn(`HDRI load failed for "${e}", falling back to RoomEnvironment:`,i);const r=this.roomEnvTex;return this.hdriCache.set(e,r),this.hdriFallbackFlags.set(e,!0),{texture:r,isFallback:!0}}}async applyLightingMode(e){const t=e??this.settings.liveRealisticPreview,i=++this.hdriLoadToken;if(!t){this.interactiveHemi.visible=!0,this.interactiveHemi.intensity=.55,this.interactiveDir.visible=!1,this.keyLight.visible=!0,this.fillLight.visible=!0,this.gridHelper.visible=!0,this.scene.environment=this.roomEnvTex,this.scene.environmentIntensity=.36,this.scene.background=new Ue("#101319"),this.scene.backgroundBlurriness=0,this.tabletopMat.envMapIntensity=.28,this.renderer.toneMappingExposure=1.02,this.updateKeyLightTransform(!1);for(const o of this.modelMaterials)Xr(o,this.settings.materialPreset,!0);return!1}const{texture:r,isFallback:s}=await this.ensureHdriLoaded(this.settings.hdriPreset);if(i!==this.hdriLoadToken&&e===void 0)return s;this.interactiveHemi.visible=!1,this.interactiveDir.visible=!1,this.keyLight.visible=!0,this.fillLight.visible=!0,this.gridHelper.visible=!1;const a=Gt.degToRad(this.settings.hdriRotationDeg);this.scene.environment=r,this.scene.environmentRotation.set(0,a,0),this.scene.environmentIntensity=.72,this.settings.showHdriBackground&&!s?(this.scene.background=r,this.scene.backgroundRotation.set(0,a,0),this.scene.backgroundBlurriness=.38,this.scene.backgroundIntensity=.85):(this.scene.background=new Ue(this.settings.hdriPreset==="warm"?"#14110f":"#0f1218"),this.scene.backgroundBlurriness=0),this.tabletopMat.envMapIntensity=.32,this.renderer.toneMappingExposure=1.05,this.updateKeyLightTransform(!0);for(const o of this.modelMaterials)Xr(o,this.settings.materialPreset,!1);return this.emitStats(),s}captureCanvasDataUrl(e,t,i,r=!1){const s=this.renderer.getContext(),a=Math.min(s.getParameter(s.MAX_RENDERBUFFER_SIZE)||4096,3840),o=Math.min(i,a/Math.max(e,t)),c=Math.max(2,Math.round(e*o)),l=Math.max(2,Math.round(t*o));this.renderer.setPixelRatio(1),this.renderer.setSize(c,l,!1),this.camera.aspect=c/l,this.camera.updateProjectionMatrix(),this.updateFocalLengthUniform(t);const d=document.createElement("canvas");d.width=e,d.height=t;const p=d.getContext("2d");p.imageSmoothingEnabled=!0,p.imageSmoothingQuality="high";const h=i>1?[[-.25,-.25],[.25,.25]]:[[0,0]];let u=!1;const _=()=>{if(r){let m=null,f=null,y=null,C=null,b=null;try{m=new qt(c,l,{type:Lt,samples:4}),f=new Ig(this.renderer,m),f.setPixelRatio(1),f.setSize(c,l),y=new Ug(this.scene,this.camera),C=new ri(this.scene,this.camera,c,l),C.output=ri.OUTPUT.Default,C.blendIntensity=.68,C.updateGtaoMaterial({radius:Gt.clamp(this.modelBounds.radius*.14,2.2,8.5),distanceExponent:1.8,thickness:2.5,scale:1,samples:12,distanceFallOff:.85}),C.updatePdMaterial({lumaPhi:10,depthPhi:2,normalPhi:3,radius:4}),b=new zg,f.addPass(y),f.addPass(C),f.addPass(b),f.render(),u=!0}catch(R){console.warn("Single-frame GTAO failed, falling back to direct supersampled render:",R),this.renderer.setRenderTarget(null),this.renderer.render(this.scene,this.camera)}finally{C?.dispose(),b?.dispose(),y?.dispose(),f?.dispose(),m?.dispose(),this.renderer.setRenderTarget(null)}}else this.renderer.render(this.scene,this.camera)};try{for(let m=0;m<h.length;m++){const[f,y]=h[m];f!==0||y!==0?this.camera.setViewOffset(c,l,f,y,c,l):this.camera.clearViewOffset(),_(),p.globalAlpha=1/(m+1),p.drawImage(this.renderer.domElement,0,0,c,l,0,0,e,t)}}finally{p.globalAlpha=1,this.camera.clearViewOffset()}return{dataUrl:d.toDataURL("image/png"),ssW:c,ssH:l,usedGtao:u}}async renderSupersampledComparison(){const e=performance.now(),t=Math.max(640,this.container.clientWidth||1280),i=Math.max(400,this.container.clientHeight||720),r=Math.min(1920,t),s=Math.max(360,Math.round(r*(i/t))),a=this.renderer.getPixelRatio(),o=this.settings.liveRealisticPreview;try{this.settings.viewingDistance!=="free"&&this.applyViewingDistance(!0),await this.applyLightingMode(!1);const c=this.captureCanvasDataUrl(r,s,1,!1),l=await this.applyLightingMode(!0);this.updateKeyLightTransform(!0);const d=this.captureCanvasDataUrl(r,s,2,this.settings.enableGtaoOnRender),p=+(performance.now()-e).toFixed(1),h=this.computeViewingTelemetry(),u=this.settings.tdMode==="off"?"":this.settings.filamentTds.map((_,S)=>`T${S}:${_.toFixed(1)}`).join(" ");return{beforeDataUrl:c.dataUrl,afterDataUrl:d.dataUrl,width:r,height:s,supersampleWidth:d.ssW,supersampleHeight:d.ssH,renderTimeMs:p,usedFallbackHdri:l,hdriPreset:this.settings.hdriPreset,materialPreset:this.settings.materialPreset,tdMode:this.settings.tdMode,tdSummary:u,usedGtao:d.usedGtao,viewing:h}}finally{this.renderer.setPixelRatio(a),this.renderer.setSize(t,i,!1),this.camera.aspect=t/i,this.camera.updateProjectionMatrix(),await this.applyLightingMode(o)}}emitStats(){if(!this.onStatsUpdate||!this.currentData)return;const e=this.hdriFallbackFlags.get(this.settings.hdriPreset)??!1;this.onStatsUpdate({sizeXMm:+this.modelBounds.sizeX.toFixed(1),sizeYMm:+this.modelBounds.sizeY.toFixed(1),sizeZMm:+this.modelBounds.sizeZ.toFixed(1),totalSegments:this.currentData.segmentCount,visibleSegments:this.buildStats.visibleSegments,triangleCount:this.buildStats.triangleCount,parseTimeMs:this.currentData.parseTimeMs,buildTimeMs:this.buildStats.buildTimeMs,lastFrameMs:this.lastFrameMs,viewing:this.computeViewingTelemetry(),hdriFallbackActive:e})}dispose(){if(this.disposed)return;if(this.disposed=!0,this.active=!1,this.rafId!==0&&(cancelAnimationFrame(this.rafId),this.rafId=0),this.resizeObserver.disconnect(),this.controls.dispose(),this.disposeCurrentModel(),this.baseBeadGeo.dispose(),this.tabletopMesh.geometry.dispose(),this.tabletopMat.map?.dispose(),this.tabletopMat.dispose(),this.gridHelper.geometry.dispose(),Array.isArray(this.gridHelper.material))for(const t of this.gridHelper.material)t.dispose();else this.gridHelper.material.dispose();this.keyLight.shadow.map?.dispose(),this.roomEnvTex?.dispose();for(const t of this.hdriCache.values())t!==this.roomEnvTex&&t.dispose();this.hdriCache.clear(),this.pmrem.dispose(),this.renderer.renderLists?.dispose(),this.renderer.dispose(),this.renderer.getContext()?.getExtension("WEBGL_lose_context")?.loseContext(),this.renderer.domElement.remove()}}function Jg(){const n=[],s=Math.PI*.875*.875,o=Math.round(40/.2),c=125,l=125;let d=0,p=c,h=l,u=0;const _=(b,R,w,g=.44,x=3200)=>{const D=b-p,P=R-h,E=Math.hypot(D,P);if(w&&E>.002){const L=g*.2*E;d+=L/s,n.push(`G1 X${b.toFixed(3)} Y${R.toFixed(3)} E${d.toFixed(5)} F${x}`)}else!w&&E>.002&&n.push(`G0 X${b.toFixed(3)} Y${R.toFixed(3)} F9000`);p=b,h=R},S=(b,R,w=3200)=>{if(!(b.length<2)){_(b[0][0],b[0][1],!1,R,w);for(let g=1;g<b.length;g++)_(b[g][0],b[g][1],!0,R,w);_(b[0][0],b[0][1],!0,R,w)}},m=(b,R,w)=>{const g=[],x=Math.min(R,b*.9),D=b-x,P=[[D,D,0],[-D,D,Math.PI*.5],[-D,-D,Math.PI],[D,-D,Math.PI*1.5]];for(const[E,L,N]of P)for(let T=0;T<=w;T++){const I=N+T/w*(Math.PI*.5);g.push([c+E+Math.cos(I)*x,l+L+Math.sin(I)*x])}return g},f=(b,R,w,g,x,D)=>{const P=[];for(let E=0;E<g;E++){const L=E/g,N=x+L*Math.PI*2,T=Math.sin(N*w)*R,I=E===0||E===g-1?-D:0,O=b+T+I;P.push([c+Math.cos(N)*O,l+Math.sin(N)*O])}return P};n.push("; HEADER_BLOCK_START"),n.push("; generated by GRender Sample Generator (OrcaSlicer 2.2.0 compatible)"),n.push("; model: Multi-Color Calibration Specimen 40x40x40mm"),n.push("; nozzle_diameter = 0.4"),n.push(`; layer_height = ${.2.toFixed(2)}`),n.push(`; initial_layer_print_height = ${.2.toFixed(2)}`),n.push(`; line_width = ${.44.toFixed(2)}`),n.push(`; outer_wall_line_width = ${.44.toFixed(2)}`),n.push("; filament_diameter = 1.75"),n.push("; filament_colour = #2D68B8;#F4F1EA;#E55934;#E9B44C"),n.push(`; total layer number: ${o}`),n.push("; HEADER_BLOCK_END"),n.push(""),n.push("G90 ; absolute positioning"),n.push("M82 ; absolute extrusion"),n.push("G92 E0"),n.push("T0");let y=0;const C=b=>{b!==y&&(y=b,n.push(`T${b}`))};for(let b=1;b<=o;b++){u=+(b*.2).toFixed(3),n.push(";LAYER_CHANGE"),n.push(`;Z:${u.toFixed(2)}`),n.push(`;HEIGHT:${.2.toFixed(2)}`),n.push(`G1 Z${u.toFixed(3)} F1800`);let R=0;u>8&&u<=12?R=1:u>15&&u<=21?R=2:u>26&&u<=30?R=3:u>35&&(R=1),C(R);const w=b<=2,g=b>=o-1,x=u<=8,D=u>15&&u<=21;if(x){const E=19.6-(u<1.2?(1.2-u)*.8:u>7.2?(u-7.2)*1.2:0),L=m(E,4.2,6),N=m(E-.44*1.05,3.8,5);if(n.push(w?";TYPE:Bottom surface":";TYPE:Outer wall"),n.push(`;WIDTH:${.44.toFixed(2)}`),S(L,.44,4600),n.push(";TYPE:Inner wall"),n.push(`;WIDTH:${.45.toFixed(2)}`),S(N,.45),w){n.push(";TYPE:Bottom surface"),n.push(`;WIDTH:${.44.toFixed(2)}`);const T=E-1.2;for(let I=-T;I<=T;I+=.44*1.02)_(c-T,l+I,!1,.44),_(c+T,l+I,!0,.44)}else{n.push(";TYPE:Sparse infill"),n.push(`;WIDTH:${.45.toFixed(2)}`);const T=E-2,I=4.2,O=b%2===0;for(let G=-T+1.5;G<=T-1.5;G+=I)O?(_(c-T,l+G,!1,.45),_(c+T,l+G,!0,.45)):(_(c+G,l-T,!1,.45),_(c+G,l+T,!0,.45))}}else{let P=13.8,E=.85,L=!1;if(D){const O=(u-15)/6;O<.65?(P=13.8+O/.65*5,L=!0):P=18.8-(O-.65)/.35*3.8,E=.65}else if(u>21&&u<=35)P=15-Math.sin((u-21)/14*Math.PI)*1.6,E=1.05;else if(u>35){const O=(u-35)/5;P=14.6-O*3.6,E=.35*(1-O)}const N=.62,T=f(P,E,16,72,N,.08),I=f(P-.44*1.05,E*.75,16,56,N,0);if(n.push(L?";TYPE:Overhang wall":";TYPE:Outer wall"),n.push(`;WIDTH:${.44.toFixed(2)}`),S(T,.44,L?1600:3200),n.push(";TYPE:Inner wall"),n.push(`;WIDTH:${.45.toFixed(2)}`),S(I,.45),g){n.push(";TYPE:Top surface"),n.push(`;WIDTH:${.44.toFixed(2)}`);const O=P-.9,G=(b%2===0?45:135)*(Math.PI/180),ee=Math.cos(G),z=Math.sin(G);for(let q=-O;q<=O;q+=.44*.98){const j=Math.sqrt(Math.max(0,O*O-q*q));if(j<.8)continue;const se=c+q*-z-j*ee,Se=l+q*ee-j*z,Y=c+q*-z+j*ee,ae=l+q*ee+j*z;_(se,Se,!1,.44,5400),_(Y,ae,!0,.44,5400)}}else{n.push(";TYPE:Sparse infill"),n.push(`;WIDTH:${.45.toFixed(2)}`);const O=P-1.5,G=4,ee=(b%2===0?45:-45)*(Math.PI/180),z=Math.cos(ee),q=Math.sin(ee);for(let j=-O+1.5;j<=O-1.5;j+=G){const se=Math.sqrt(Math.max(0,O*O-j*j));if(se<1.2)continue;const Se=c+j*-q-se*z,Y=l+j*z-se*q,ae=c+j*-q+se*z,pe=l+j*z+se*q;_(Se,Y,!1,.45),_(ae,pe,!0,.45)}}}}return n.push("; EXECUTABLE_BLOCK_END"),n.join(`
`)}const jg={en:{pageTitle:"GRender — Photorealistic 3D Print G-code Lighting & Viewing Simulator",currentModelTitle:"Current model",generatingSample:"Generating sample model...",noModel:"No G-code model loaded",loadingGcode:"Loading G-code...",hidePanel:"Hide Panel",showPanel:"Show Panel",sampleModel:"Sample Model",openGcode:"Open .gcode",resetView:"Reset View",layersSuffix:"{count} layers",secStructure:"Model & Structure Filter",showAllStructures:"Show all structures (infill & support)",showAllStructuresHint:"Internal infill, wipe towers, and inner supports are culled by default to keep high frame rates.",secMaterial:"Filament PBR Material",mat_pla:"Standard PLA",mat_matte_pla:"Matte PLA",mat_silk_pla:"Silk PLA",mat_petg:"PETG",mat_translucent_pla:"Translucent PLA",tdTitle:"Per-Color Transmission (TD)",tdModeOff:"Opaque (0.0)",tdModeNormal:"Standard PLA 0.3×",tdModeTranslucent:"Translucent 1.0×",tdModeCustom:"Custom per filament",tdBtnOff:"TD Off",tdBtnNormal:"Standard 0.3×",tdBtnTranslucent:"Translucent 1.0×",tdFineTuneSummary:"Per-filament TD tuning (mm)",tdHint:"Assigns physical TD by filament luminance with albedo clamping, dual-pass inner-wall transmission, and 3×3 slope scattering.",tdOffSummary:"TD Off",secDefects:"Physical Defects & Micro-Surface",microJitter:"Layer micro-jitter (±0.008mm)",zSeam:"Z-Seam start/stop micro-marks",gtaoOnRender:"GTAO crevice shadows on render",flowGloss:"Flow gloss variation",grooveAo:"Layer groove micro-AO",secHdri:"HDR Environment Lighting",hdri_studio:"Studio Softbox",hdri_daylight:"Natural Window",hdri_warm:"Warm Indoor",hdriRotation:"HDR rotation",showHdriBg:"Show blurred HDR background",liveRealisticPreview:"Live realistic preview (HDR + Shadows)",hdriFallbackWarn:"HDR load failed; automatically fell back to RoomEnvironment lighting.",roomEnvFallbackTag:" (RoomEnvironment fallback)",secKeyLight:"Oblique Key Light & Layer Shadows",keyLightAzimuth:"Key light azimuth",keyLightElevation:"Key light elevation (low reveals layers)",secViewing:"Physical Viewing Distance",view_free:"Free View",screenPpi:"Screen PPI",renderCta:"Render Image (2× Supersampling)",renderingCta:"Rendering 2× Supersampled...",renderHint:"Renders a 2× supersampled off-screen comparison under physical lighting and viewing distance, reducing moiré and exporting PNG.",hudDimensions:"Size (mm)",hudSegments:"Extrusion segs",hudTriangles:"Triangles",hudParseBuild:"Parse / Build",hudViewFov:"Dist / FOV",hudFreeView:"Free (~{dist}mm) / {fov}°",hudPresetView:"{preset} / FOV {fov}° (cov {coverage}%)",loadingParsing:"Parsing G-code...",loadingReadingGcode:"Reading sliced G-code...",loadingReceivingPct:"Receiving G-code ({pct}%)...",loadingReceivingMb:"Receiving G-code ({mb} MB)...",loadingParsingFile:"Parsing {file} in background...",loadingGeneratingSample:"Generating & parsing multi-color sample...",loadingReadingFile:"Reading {file}...",loadingRendering:"Loading HDR environment and rendering 2× supersampled image...",errParseFailed:"G-code parsing failed: {error}",errWorkerFailed:"G-code parser worker encountered an error",errLoadFailed:"Failed to load G-code: {error}",errRenderFailed:"Render failed: {error}",emptyTitle:"No G-code Model",emptySubtitle:'No G-code loaded. Slice a model and click "Send to Render", or drop a .gcode file here.',dropTitle:"Drop .gcode File Here",dropSubtitle:"Supports OrcaSlicer / Bambu Studio / PrusaSlicer multi-color G-code",modalTitle:"Photorealistic Lighting & Viewing Distance Comparison",pureResultBtn:"Result Only",splitCompareBtn:"Split Compare",exportPngBtn:"Export PNG",closeBtn:"Close",altBeforeView:"Interactive Baseline View",altAfterView:"Photorealistic 2× Render",badgeBefore:"Interactive View",badgeAfter:"Realistic 2× Supersampled",modalViewFree:"Free View (~{dist}mm)",modalViewPreset:"{preset} · PPI {ppi} · FOV {fov}°",modalRenderStats:"Internal {ssW}×{ssH} → Output {w}×{h} ({ms} ms)",webglErrTitle:"Unable to Initialize WebGL2 Rendering Context",webglErrDesc:"GRender requires WebGL2 hardware acceleration, but the current host environment could not create a WebGL2 context.",webglErrDetail:"Details: {reason}",webglErrNoContext:"Browser or embedded WebView failed to create a WebGL2 context.",webglErrTipDriver:"Ensure graphics drivers are installed and support OpenGL / WebGL2.",webglErrTipWin:"On Windows, verify Edge WebView2 GPU hardware acceleration is enabled.",webglErrTipLinux:"On Linux (WebKitGTK), check EGL / Mesa drivers or GPU sandbox settings.",webglErrTipMac:"On macOS, check system graphics acceleration and WKWebView status."},zh_CN:{pageTitle:"GRender — 3D 打印 G-code 真实光照与视距仿真预览器",currentModelTitle:"当前模型",generatingSample:"正在生成示例模型...",noModel:"暂无 G-code 模型",loadingGcode:"正在加载 G-code...",hidePanel:"隐藏面板",showPanel:"显示面板",sampleModel:"示例模型",openGcode:"打开 .gcode",resetView:"重置视角",layersSuffix:"{count} 层",secStructure:"模型与结构过滤",showAllStructures:"显示全部结构（含填充与支撑）",showAllStructuresHint:"默认剔除内部填充、擦拭塔与支撑内部，仅渲染可见外表面以保持高帧率。",secMaterial:"耗材 PBR 材质",mat_pla:"普通 PLA",mat_matte_pla:"哑光 PLA",mat_silk_pla:"丝绸 PLA",mat_petg:"PETG",mat_translucent_pla:"半透明 PLA",tdTitle:"分色透光模型 (TD)",tdModeOff:"纯不透明 (0.0)",tdModeNormal:"普通 PLA 0.3×",tdModeTranslucent:"半透明 1.0×",tdModeCustom:"单色自定义",tdBtnOff:"关闭 TD",tdBtnNormal:"普通 0.3×",tdBtnTranslucent:"半透明 1.0×",tdFineTuneSummary:"单耗材 TD 微调 (mm)",tdHint:"按耗材亮度自动分配物理 TD；含反照率钳位、内墙双程减色透射与 3×3 斜面散射。",tdOffSummary:"TD 关闭",secDefects:"真实物理缺陷与微表面",microJitter:"层间微米抖动 (±0.008mm)",zSeam:"Z-Seam 接缝启停微痕",gtaoOnRender:"出图叠加 GTAO 缝隙阴影",flowGloss:"流速光泽变化",grooveAo:"层缝微 AO 深度",secHdri:"HDR 环境光照",hdri_studio:"摄影棚柔光",hdri_daylight:"自然窗光",hdri_warm:"室内暖光",hdriRotation:"HDR 环境旋转",showHdriBg:"显示模糊 HDR 背景",liveRealisticPreview:"实时光照预览（HDR + 阴影）",hdriFallbackWarn:"当前 HDR 加载失败，已自动回退到 RoomEnvironment 兜底光照。",roomEnvFallbackTag:" (RoomEnvironment 兜底)",secKeyLight:"斜射主光与层纹阴影",keyLightAzimuth:"主光方位角",keyLightElevation:"主光俯仰角（低角度更显层纹）",secViewing:"真实物理视距换算",view_free:"自由视角",screenPpi:"屏幕 PPI",renderCta:"渲染出图 (2× 超采样)",renderingCta:"正在 2× 超采样渲染...",renderHint:"点击后将在真实光照与物理视距下进行 2× 超采样离屏渲染，消除层纹摩尔纹并支持分屏对比与 PNG 导出。",hudDimensions:"尺寸 (mm)",hudSegments:"挤出段数",hudTriangles:"三角面数",hudParseBuild:"解析 / 构建",hudViewFov:"视距 / FOV",hudFreeView:"自由 (~{dist}mm) / {fov}°",hudPresetView:"{preset} / FOV {fov}° (占屏 {coverage}%)",loadingParsing:"正在解析 G-code...",loadingReadingGcode:"正在读取切片 G-code...",loadingReceivingPct:"正在接收 G-code ({pct}%)...",loadingReceivingMb:"正在接收 G-code ({mb} MB)...",loadingParsingFile:"正在后台解析 {file}...",loadingGeneratingSample:"正在生成并解析多色示例模型...",loadingReadingFile:"正在读取 {file}...",loadingRendering:"正在加载 HDR 环境并执行 2× 超采样渲染...",errParseFailed:"G-code 解析失败: {error}",errWorkerFailed:"G-code 解析线程发生错误",errLoadFailed:"加载 G-code 失败: {error}",errRenderFailed:"渲染失败: {error}",emptyTitle:"暂无 G-code 模型",emptySubtitle:"暂无 G-code，请切片后点击「发送到渲染」或直接拖入 .gcode 文件",dropTitle:"拖放 .gcode 文件到此处",dropSubtitle:"支持 OrcaSlicer / Bambu Studio / PrusaSlicer 多色切片文件",modalTitle:"真实光照与物理视距渲染对比",pureResultBtn:"仅看成图",splitCompareBtn:"分屏对比",exportPngBtn:"导出 PNG",closeBtn:"关闭",altBeforeView:"原始交互视图",altAfterView:"真实光照 2x 出图",badgeBefore:"原始交互视图",badgeAfter:"真实光照 2× 超采样",modalViewFree:"自由视角 (~{dist}mm)",modalViewPreset:"{preset} · PPI {ppi} · FOV {fov}°",modalRenderStats:"内渲染 {ssW}×{ssH} → 输出 {w}×{h} ({ms} ms)",webglErrTitle:"无法初始化 WebGL2 渲染上下文",webglErrDesc:"GRender 物理光照渲染器依赖 WebGL2 硬件加速能力，当前宿主环境未能成功创建 WebGL2 上下文。",webglErrDetail:"详情：{reason}",webglErrNoContext:"浏览器或内置 WebView 未能创建 WebGL2 上下文。",webglErrTipDriver:"请检查显卡驱动是否已正确安装并支持 OpenGL / WebGL2；",webglErrTipWin:"Windows 请确认 Edge WebView2 运行时启用了 GPU 硬件加速；",webglErrTipLinux:"Linux（WebKitGTK）请检查 EGL / Mesa 驱动或尝试关闭沙箱硬件兼容限制；",webglErrTipMac:"macOS 请检查系统图形加速与 WKWebView 状态。"},zh_TW:{pageTitle:"GRender — 3D 列印 G-code 真實光照與視距模擬預覽器",currentModelTitle:"目前模型",generatingSample:"正在產生範例模型...",noModel:"暫無 G-code 模型",loadingGcode:"正在載入 G-code...",hidePanel:"隱藏面板",showPanel:"顯示面板",sampleModel:"範例模型",openGcode:"開啟 .gcode",resetView:"重設視角",layersSuffix:"{count} 層",secStructure:"模型與結構過濾",showAllStructures:"顯示全部結構（含填充與支撐）",showAllStructuresHint:"預設剔除內部填充、擦拭塔與支撐內部，僅渲染可見外表面以維持高幀率。",secMaterial:"耗材 PBR 材質",mat_pla:"一般 PLA",mat_matte_pla:"霧面 PLA",mat_silk_pla:"絲綢 PLA",mat_petg:"PETG",mat_translucent_pla:"半透明 PLA",tdTitle:"分色透光模型 (TD)",tdModeOff:"純不透明 (0.0)",tdModeNormal:"一般 PLA 0.3×",tdModeTranslucent:"半透明 1.0×",tdModeCustom:"單色自訂",tdBtnOff:"關閉 TD",tdBtnNormal:"一般 0.3×",tdBtnTranslucent:"半透明 1.0×",tdFineTuneSummary:"單耗材 TD 微調 (mm)",tdHint:"依耗材亮度自動分配物理 TD；含反照率鉗位、內牆雙程減色透射與 3×3 斜面散射。",tdOffSummary:"TD 關閉",secDefects:"真實物理缺陷與微表面",microJitter:"層間微米抖動 (±0.008mm)",zSeam:"Z-Seam 接縫啟停微痕",gtaoOnRender:"出圖疊加 GTAO 縫隙陰影",flowGloss:"流速光澤變化",grooveAo:"層縫微 AO 深度",secHdri:"HDR 環境光照",hdri_studio:"攝影棚柔光",hdri_daylight:"自然窗光",hdri_warm:"室內暖光",hdriRotation:"HDR 環境旋轉",showHdriBg:"顯示模糊 HDR 背景",liveRealisticPreview:"即時光照預覽（HDR + 陰影）",hdriFallbackWarn:"目前 HDR 載入失敗，已自動退回至 RoomEnvironment 備援光照。",roomEnvFallbackTag:" (RoomEnvironment 備援)",secKeyLight:"斜射主光與層紋陰影",keyLightAzimuth:"主光方位角",keyLightElevation:"主光俯仰角（低角度更顯層紋）",secViewing:"真實物理視距換算",view_free:"自由視角",screenPpi:"螢幕 PPI",renderCta:"渲染出圖 (2× 超取樣)",renderingCta:"正在 2× 超取樣渲染...",renderHint:"點擊後將在真實光照與物理視距下進行 2× 超取樣離屏渲染，消除層紋摩爾紋並支援分割對比與 PNG 匯出。",hudDimensions:"尺寸 (mm)",hudSegments:"擠出段數",hudTriangles:"三角面數",hudParseBuild:"解析 / 建構",hudViewFov:"視距 / FOV",hudFreeView:"自由 (~{dist}mm) / {fov}°",hudPresetView:"{preset} / FOV {fov}° (佔螢幕 {coverage}%)",loadingParsing:"正在解析 G-code...",loadingReadingGcode:"正在讀取切片 G-code...",loadingReceivingPct:"正在接收 G-code ({pct}%)...",loadingReceivingMb:"正在接收 G-code ({mb} MB)...",loadingParsingFile:"正在背景解析 {file}...",loadingGeneratingSample:"正在產生並解析多色範例模型...",loadingReadingFile:"正在讀取 {file}...",loadingRendering:"正在載入 HDR 環境並執行 2× 超取樣渲染...",errParseFailed:"G-code 解析失敗: {error}",errWorkerFailed:"G-code 解析執行緒發生錯誤",errLoadFailed:"載入 G-code 失敗: {error}",errRenderFailed:"渲染失敗: {error}",emptyTitle:"暫無 G-code 模型",emptySubtitle:"暫無 G-code，請切片後點擊「傳送到渲染」或直接拖入 .gcode 檔案",dropTitle:"拖放 .gcode 檔案到此處",dropSubtitle:"支援 OrcaSlicer / Bambu Studio / PrusaSlicer 多色切片檔案",modalTitle:"真實光照與物理視距渲染對比",pureResultBtn:"僅看成圖",splitCompareBtn:"分割對比",exportPngBtn:"匯出 PNG",closeBtn:"關閉",altBeforeView:"原始互動視圖",altAfterView:"真實光照 2x 出圖",badgeBefore:"原始互動視圖",badgeAfter:"真實光照 2× 超取樣",modalViewFree:"自由視角 (~{dist}mm)",modalViewPreset:"{preset} · PPI {ppi} · FOV {fov}°",modalRenderStats:"內渲染 {ssW}×{ssH} → 輸出 {w}×{h} ({ms} ms)",webglErrTitle:"無法初始化 WebGL2 渲染環境",webglErrDesc:"GRender 物理光照渲染器依賴 WebGL2 硬體加速能力，目前宿主環境未能成功建立 WebGL2 環境。",webglErrDetail:"詳情：{reason}",webglErrNoContext:"瀏覽器或內建 WebView 未能建立 WebGL2 環境。",webglErrTipDriver:"請檢查顯示卡驅動程式是否已正確安裝並支援 OpenGL / WebGL2；",webglErrTipWin:"Windows 請確認 Edge WebView2 執行階段已啟用 GPU 硬體加速；",webglErrTipLinux:"Linux（WebKitGTK）請檢查 EGL / Mesa 驅動程式或嘗試關閉沙盒硬體相容限制；",webglErrTipMac:"macOS 請檢查系統圖形加速與 WKWebView 狀態。"},ja:{pageTitle:"GRender — 3Dプリント G-code 実写ライティング＆視距離シミュレーター",currentModelTitle:"現在のモデル",generatingSample:"サンプルモデルを生成中...",noModel:"G-code モデルなし",loadingGcode:"G-code を読み込み中...",hidePanel:"パネルを隠す",showPanel:"パネルを表示",sampleModel:"サンプルモデル",openGcode:".gcode を開く",resetView:"視点をリセット",layersSuffix:"{count} 層",secStructure:"モデルと構造フィルター",showAllStructures:"全構造を表示（インフィル・サポート含む）",showAllStructuresHint:"高フレームレートを維持するため、内部インフィルやプライムタワー、サポート内部はデフォルトで非表示です。",secMaterial:"フィラメント PBR マテリアル",mat_pla:"通常 PLA",mat_matte_pla:"マット PLA",mat_silk_pla:"シルク PLA",mat_petg:"PETG",mat_translucent_pla:"半透明 PLA",tdTitle:"色別透過距離 (TD)",tdModeOff:"不透明 (0.0)",tdModeNormal:"通常 PLA 0.3×",tdModeTranslucent:"半透明 1.0×",tdModeCustom:"カスタム設定",tdBtnOff:"TD オフ",tdBtnNormal:"通常 0.3×",tdBtnTranslucent:"半透明 1.0×",tdFineTuneSummary:"フィラメント別 TD 微調整 (mm)",tdHint:"輝度に応じた物理 TD を割り当て、アルベドクランプ・内壁二重透過・3×3 斜面散乱を計算します。",tdOffSummary:"TD オフ",secDefects:"物理的微細形状と表面表現",microJitter:"積層マイクロジッター (±0.008mm)",zSeam:"Zシーム始点・終点の微細痕",gtaoOnRender:"出力時に GTAO 隙間シャドウを適用",flowGloss:"流量による光沢変化",grooveAo:"積層溝マイクロ AO",secHdri:"HDR 環境光",hdri_studio:"スタジオソフト光",hdri_daylight:"自然窓光",hdri_warm:"室内暖色光",hdriRotation:"HDR 回転角",showHdriBg:"ぼかし HDR 背景を表示",liveRealisticPreview:"リアルタイムライティング（HDR + 影）",hdriFallbackWarn:"HDR の読み込みに失敗したため、RoomEnvironment に自動フォールバックしました。",roomEnvFallbackTag:" (RoomEnvironment 代替)",secKeyLight:"斜め主光源と積層シャドウ",keyLightAzimuth:"主光源の方位角",keyLightElevation:"主光源の仰角（低角度で積層痕が際立つ）",secViewing:"物理視距離シミュレーション",view_free:"自由視点",screenPpi:"画面 PPI",renderCta:"レンダリング出力 (2× SSAA)",renderingCta:"2× スーパーサンプリング中...",renderHint:"物理ライティングと視距離で 2× スーパーサンプリング描画し、モアレを抑えて分割比較・PNG 保存ができます。",hudDimensions:"サイズ (mm)",hudSegments:"押出セグメント",hudTriangles:"三角形数",hudParseBuild:"解析 / 構築",hudViewFov:"視距離 / FOV",hudFreeView:"自由 (~{dist}mm) / {fov}°",hudPresetView:"{preset} / FOV {fov}° (占有率 {coverage}%)",loadingParsing:"G-code を解析中...",loadingReadingGcode:"スライス済み G-code を読み込み中...",loadingReceivingPct:"G-code を受信中 ({pct}%)...",loadingReceivingMb:"G-code を受信中 ({mb} MB)...",loadingParsingFile:"{file} をバックグラウンド解析中...",loadingGeneratingSample:"マルチカラーサンプルを生成・解析中...",loadingReadingFile:"{file} を読み込み中...",loadingRendering:"HDR 環境を読み込み、2× レンダリングを実行中...",errParseFailed:"G-code 解析に失敗しました: {error}",errWorkerFailed:"G-code 解析ワーカーでエラーが発生しました",errLoadFailed:"G-code の読み込みに失敗しました: {error}",errRenderFailed:"レンダリングに失敗しました: {error}",emptyTitle:"G-code モデルがありません",emptySubtitle:"スライス後に「レンダリングへ送信」をクリックするか、.gcode ファイルをドラッグ＆ドロップしてください。",dropTitle:"ここに .gcode ファイルをドロップ",dropSubtitle:"OrcaSlicer / Bambu Studio / PrusaSlicer のマルチカラー G-code に対応",modalTitle:"実写ライティング＆物理視距離比較",pureResultBtn:"結果のみ表示",splitCompareBtn:"分割比較",exportPngBtn:"PNG 出力",closeBtn:"閉じる",altBeforeView:"通常インタラクティブ表示",altAfterView:"実写ライティング 2x 出力",badgeBefore:"通常表示",badgeAfter:"実写 2× スーパーサンプリング",modalViewFree:"自由視点 (~{dist}mm)",modalViewPreset:"{preset} · PPI {ppi} · FOV {fov}°",modalRenderStats:"内部 {ssW}×{ssH} → 出力 {w}×{h} ({ms} ms)",webglErrTitle:"WebGL2 コンテキストを初期化できません",webglErrDesc:"GRender は WebGL2 ハードウェアアクセラレーションが必要ですが、現在の環境で WebGL2 を作成できませんでした。",webglErrDetail:"詳細: {reason}",webglErrNoContext:"ブラウザまたは内蔵 WebView で WebGL2 コンテキストを作成できませんでした。",webglErrTipDriver:"GPU ドライバーが正しくインストールされ、OpenGL / WebGL2 に対応しているか確認してください。",webglErrTipWin:"Windows では Edge WebView2 の GPU ハードウェアアクセラレーションが有効か確認してください。",webglErrTipLinux:"Linux (WebKitGTK) では EGL / Mesa ドライバーや GPU サンドボックス設定を確認してください。",webglErrTipMac:"macOS ではグラフィックスアクセラレーションと WKWebView の状態を確認してください。"},ko:{pageTitle:"GRender — 3D 프린팅 G-code 사실적 조명 및 시거리 시뮬레이터",currentModelTitle:"현재 모델",generatingSample:"샘플 모델 생성 중...",noModel:"G-code 모델 없음",loadingGcode:"G-code 불러오는 중...",hidePanel:"패널 숨기기",showPanel:"패널 표시",sampleModel:"샘플 모델",openGcode:".gcode 열기",resetView:"시점 초기화",layersSuffix:"{count} 레이어",secStructure:"모델 및 구조 필터",showAllStructures:"모든 구조 표시(채움 및 서포트 포함)",showAllStructuresHint:"높은 프레임률을 유지하기 위해 내부 채움, 프라임 타워, 내부 서포트는 기본적으로 숨겨집니다.",secMaterial:"필라멘트 PBR 재질",mat_pla:"일반 PLA",mat_matte_pla:"매트 PLA",mat_silk_pla:"실크 PLA",mat_petg:"PETG",mat_translucent_pla:"반투명 PLA",tdTitle:"색상별 투과 거리 (TD)",tdModeOff:"불투명 (0.0)",tdModeNormal:"일반 PLA 0.3×",tdModeTranslucent:"반투명 1.0×",tdModeCustom:"사용자 지정",tdBtnOff:"TD 끄기",tdBtnNormal:"일반 0.3×",tdBtnTranslucent:"반투명 1.0×",tdFineTuneSummary:"필라멘트별 TD 미세 조정 (mm)",tdHint:"필라멘트 밝기에 따라 물리 TD를 할당하며 알베도 클램핑, 내벽 이중 투과 및 3×3 경사 산란을 계산합니다.",tdOffSummary:"TD 꺼짐",secDefects:"물리적 적층 결함 및 미세 표면",microJitter:"레이어 미세 지터 (±0.008mm)",zSeam:"Z-Seam 시작/종료 미세 흔적",gtaoOnRender:"렌더링 시 GTAO 틈새 음영 적용",flowGloss:"유량에 따른 광택 변화",grooveAo:"레이어 홈 미세 AO",secHdri:"HDR 환경 조명",hdri_studio:"스튜디오 소프트광",hdri_daylight:"자연 창광",hdri_warm:"실내 난색광",hdriRotation:"HDR 회전 각도",showHdriBg:"흐린 HDR 배경 표시",liveRealisticPreview:"실시간 조명 미리보기 (HDR + 그림자)",hdriFallbackWarn:"HDR 로드에 실패하여 RoomEnvironment 기본 조명으로 자동 전환되었습니다.",roomEnvFallbackTag:" (RoomEnvironment 대체)",secKeyLight:"사선 주광 및 레이어 그림자",keyLightAzimuth:"주광 방위각",keyLightElevation:"주광 고도각 (낮을수록 적층선 강조)",secViewing:"물리적 시거리 환산",view_free:"자유 시점",screenPpi:"화면 PPI",renderCta:"이미지 렌더링 (2× 슈퍼샘플링)",renderingCta:"2× 슈퍼샘플링 렌더링 중...",renderHint:"실제 조명과 시거리 조건에서 2× 슈퍼샘플링 오프스크린 렌더링을 수행하여 모아레를 줄이고 PNG로 내보냅니다.",hudDimensions:"크기 (mm)",hudSegments:"압출 세그먼트",hudTriangles:"삼각형 수",hudParseBuild:"파싱 / 빌드",hudViewFov:"시거리 / FOV",hudFreeView:"자유 (~{dist}mm) / {fov}°",hudPresetView:"{preset} / FOV {fov}° (점유 {coverage}%)",loadingParsing:"G-code 파싱 중...",loadingReadingGcode:"슬라이스된 G-code 읽는 중...",loadingReceivingPct:"G-code 수신 중 ({pct}%)...",loadingReceivingMb:"G-code 수신 중 ({mb} MB)...",loadingParsingFile:"{file} 백그라운드 파싱 중...",loadingGeneratingSample:"멀티컬러 샘플 생성 및 파싱 중...",loadingReadingFile:"{file} 읽는 중...",loadingRendering:"HDR 환경 로드 및 2× 슈퍼샘플링 렌더링 중...",errParseFailed:"G-code 파싱 실패: {error}",errWorkerFailed:"G-code 파싱 워커 오류 발생",errLoadFailed:"G-code 로드 실패: {error}",errRenderFailed:"렌더링 실패: {error}",emptyTitle:"G-code 모델 없음",emptySubtitle:"슬라이스 후 「렌더링으로 보내기」를 클릭하거나 .gcode 파일을 끌어다 놓으세요.",dropTitle:"여기에 .gcode 파일을 놓으세요",dropSubtitle:"OrcaSlicer / Bambu Studio / PrusaSlicer 멀티컬러 G-code 지원",modalTitle:"사실적 조명 및 물리 시거리 비교",pureResultBtn:"결과만 보기",splitCompareBtn:"분할 비교",exportPngBtn:"PNG 내보내기",closeBtn:"닫기",altBeforeView:"기본 인터랙티브 뷰",altAfterView:"사실적 조명 2x 결과",badgeBefore:"기본 뷰",badgeAfter:"사실적 2× 슈퍼샘플링",modalViewFree:"자유 시점 (~{dist}mm)",modalViewPreset:"{preset} · PPI {ppi} · FOV {fov}°",modalRenderStats:"내부 {ssW}×{ssH} → 출력 {w}×{h} ({ms} ms)",webglErrTitle:"WebGL2 렌더링 컨텍스트를 초기화할 수 없습니다",webglErrDesc:"GRender는 WebGL2 하드웨어 가속이 필요하지만 현재 환경에서 WebGL2 컨텍스트를 생성하지 못했습니다.",webglErrDetail:"세부 정보: {reason}",webglErrNoContext:"브라우저 또는 내장 WebView가 WebGL2 컨텍스트를 생성하지 못했습니다.",webglErrTipDriver:"그래픽 드라이버가 올바르게 설치되어 OpenGL / WebGL2를 지원하는지 확인하세요.",webglErrTipWin:"Windows에서는 Edge WebView2 GPU 하드웨어 가속이 활성화되어 있는지 확인하세요.",webglErrTipLinux:"Linux(WebKitGTK)에서는 EGL / Mesa 드라이버 또는 GPU 샌드박스 설정을 확인하세요.",webglErrTipMac:"macOS에서는 시스템 그래픽 가속 및 WKWebView 상태를 확인하세요."},de:{pageTitle:"GRender — Fotorealistischer 3D-Druck G-code Licht- & Sehdistanz-Simulator",currentModelTitle:"Aktuelles Modell",generatingSample:"Beispielmodell wird erstellt...",noModel:"Kein G-code-Modell",loadingGcode:"G-code wird geladen...",hidePanel:"Panel ausblenden",showPanel:"Panel einblenden",sampleModel:"Beispielmodell",openGcode:".gcode öffnen",resetView:"Ansicht zurücksetzen",layersSuffix:"{count} Schichten",secStructure:"Modell- & Strukturfilter",showAllStructures:"Alle Strukturen anzeigen (Infill & Stützen)",showAllStructuresHint:"Internes Infill, Reinigungsturm und innere Stützen werden standardmäßig für hohe Bildraten ausgeblendet.",secMaterial:"Filament-PBR-Material",mat_pla:"Standard-PLA",mat_matte_pla:"Mattes PLA",mat_silk_pla:"Seiden-PLA",mat_petg:"PETG",mat_translucent_pla:"Transluzentes PLA",tdTitle:"Farbabhängige Transmission (TD)",tdModeOff:"Opak (0.0)",tdModeNormal:"Standard PLA 0.3×",tdModeTranslucent:"Transluzent 1.0×",tdModeCustom:"Benutzerdefiniert",tdBtnOff:"TD Aus",tdBtnNormal:"Standard 0.3×",tdBtnTranslucent:"Transluzent 1.0×",tdFineTuneSummary:"TD-Feinabstimmung pro Filament (mm)",tdHint:"Weist physikalische TD nach Luminanz zu inkl. Albedo-Begrenzung, Dual-Pass-Innenwandtransmission und 3×3-Neigungsstreuung.",tdOffSummary:"TD Aus",secDefects:"Physikalische Mikro-Oberfläche",microJitter:"Schicht-Mikrojitter (±0.008mm)",zSeam:"Z-Naht Start-/Stopp-Mikromarken",gtaoOnRender:"GTAO-Fugenschatten beim Rendern",flowGloss:"Flussabhängiger Glanz",grooveAo:"Schichtfugen-Mikro-AO",secHdri:"HDR-Umgebungsbeleuchtung",hdri_studio:"Studio-Softbox",hdri_daylight:"Tageslicht",hdri_warm:"Warmes Innenlicht",hdriRotation:"HDR-Drehung",showHdriBg:"Unscharfen HDR-Hintergrund zeigen",liveRealisticPreview:"Echtzeit-Lichtvorschau (HDR + Schatten)",hdriFallbackWarn:"HDR konnte nicht geladen werden; Rückfall auf RoomEnvironment-Beleuchtung.",roomEnvFallbackTag:" (RoomEnvironment-Fallback)",secKeyLight:"Schräges Hauptlicht & Schichtschatten",keyLightAzimuth:"Azimut des Hauptlichts",keyLightElevation:"Höhenwinkel (flach betont Schichtlinien)",secViewing:"Physikalischer Betrachtungsabstand",view_free:"Freie Ansicht",screenPpi:"Bildschirm-PPI",renderCta:"Bild rendern (2× Supersampling)",renderingCta:"2× Supersampling wird gerendert...",renderHint:"Rendert ein 2× supersampled Vergleichsbild mit physikalischem Licht und Sehdistanz ohne Moiré und ermöglicht PNG-Export.",hudDimensions:"Größe (mm)",hudSegments:"Extrusionsseg.",hudTriangles:"Dreiecke",hudParseBuild:"Parse / Bau",hudViewFov:"Abstand / FOV",hudFreeView:"Frei (~{dist}mm) / {fov}°",hudPresetView:"{preset} / FOV {fov}° ({coverage}% Höhe)",loadingParsing:"G-code wird geparst...",loadingReadingGcode:"Geslicter G-code wird gelesen...",loadingReceivingPct:"G-code wird empfangen ({pct}%)...",loadingReceivingMb:"G-code wird empfangen ({mb} MB)...",loadingParsingFile:"{file} wird im Hintergrund geparst...",loadingGeneratingSample:"Mehrfarbiges Beispiel wird erstellt...",loadingReadingFile:"{file} wird gelesen...",loadingRendering:"HDR-Umgebung wird geladen und 2× gerendert...",errParseFailed:"G-code-Analyse fehlgeschlagen: {error}",errWorkerFailed:"Fehler im G-code-Parser-Worker",errLoadFailed:"G-code konnte nicht geladen werden: {error}",errRenderFailed:"Rendering fehlgeschlagen: {error}",emptyTitle:"Kein G-code-Modell",emptySubtitle:"Kein G-code geladen. Slicen und „An Render senden“ klicken oder .gcode-Datei hier ablegen.",dropTitle:".gcode-Datei hier ablegen",dropSubtitle:"Unterstützt mehrfarbigen G-code von OrcaSlicer / Bambu Studio / PrusaSlicer",modalTitle:"Licht- & Sehdistanz-Rendervergleich",pureResultBtn:"Nur Ergebnis",splitCompareBtn:"Geteilter Vergleich",exportPngBtn:"PNG exportieren",closeBtn:"Schließen",altBeforeView:"Interaktive Basisansicht",altAfterView:"Fotorealistisches 2×-Bild",badgeBefore:"Interaktive Ansicht",badgeAfter:"Realistisch 2× Supersampling",modalViewFree:"Freie Ansicht (~{dist}mm)",modalViewPreset:"{preset} · PPI {ppi} · FOV {fov}°",modalRenderStats:"Intern {ssW}×{ssH} → Ausgabe {w}×{h} ({ms} ms)",webglErrTitle:"WebGL2-Rendering-Kontext konnte nicht initialisiert werden",webglErrDesc:"GRender benötigt WebGL2-Hardwarebeschleunigung, aber die Host-Umgebung konnte keinen WebGL2-Kontext erstellen.",webglErrDetail:"Details: {reason}",webglErrNoContext:"Browser oder WebView konnte keinen WebGL2-Kontext erstellen.",webglErrTipDriver:"Prüfen Sie, ob Grafiktreiber installiert sind und OpenGL / WebGL2 unterstützen.",webglErrTipWin:"Prüfen Sie unter Windows die GPU-Hardwarebeschleunigung von Edge WebView2.",webglErrTipLinux:"Prüfen Sie unter Linux (WebKitGTK) EGL / Mesa-Treiber oder GPU-Sandbox-Einstellungen.",webglErrTipMac:"Prüfen Sie unter macOS die System-Grafikbeschleunigung und WKWebView."},fr:{pageTitle:"GRender — Simulateur réaliste d’éclairage et de distance G-code",currentModelTitle:"Modèle actuel",generatingSample:"Génération du modèle exemple...",noModel:"Aucun modèle G-code",loadingGcode:"Chargement du G-code...",hidePanel:"Masquer le panneau",showPanel:"Afficher le panneau",sampleModel:"Modèle exemple",openGcode:"Ouvrir .gcode",resetView:"Réinitialiser la vue",layersSuffix:"{count} couches",secStructure:"Filtrage du modèle et des structures",showAllStructures:"Afficher toutes les structures (remplissage & supports)",showAllStructuresHint:"Le remplissage interne, la tour de purge et les supports internes sont masqués par défaut pour garder une fluidité élevée.",secMaterial:"Matériau PBR du filament",mat_pla:"PLA standard",mat_matte_pla:"PLA mat",mat_silk_pla:"PLA soie",mat_petg:"PETG",mat_translucent_pla:"PLA translucide",tdTitle:"Transmission par couleur (TD)",tdModeOff:"Opaque (0.0)",tdModeNormal:"PLA standard 0.3×",tdModeTranslucent:"Translucide 1.0×",tdModeCustom:"Personnalisé",tdBtnOff:"TD Désactivé",tdBtnNormal:"Standard 0.3×",tdBtnTranslucent:"Translucide 1.0×",tdFineTuneSummary:"Réglage fin TD par filament (mm)",tdHint:"Attribue la TD physique selon la luminance avec écrêtage d’albédo, transmission double-passe et diffusion de pente 3×3.",tdOffSummary:"TD Désactivé",secDefects:"Défauts physiques et micro-surface",microJitter:"Micro-gigue inter-couches (±0.008mm)",zSeam:"Micro-marques de jointure Z",gtaoOnRender:"Ombres de creux GTAO au rendu",flowGloss:"Variation de brillance selon le débit",grooveAo:"Micro-AO des sillons de couche",secHdri:"Éclairage d’environnement HDR",hdri_studio:"Studio doux",hdri_daylight:"Lumière du jour",hdri_warm:"Intérieur chaud",hdriRotation:"Rotation HDR",showHdriBg:"Afficher l’arrière-plan HDR flouté",liveRealisticPreview:"Aperçu réaliste temps réel (HDR + Ombres)",hdriFallbackWarn:"Échec du chargement HDR ; bascule automatique vers RoomEnvironment.",roomEnvFallbackTag:" (Repli RoomEnvironment)",secKeyLight:"Lumière clé oblique et ombres de couches",keyLightAzimuth:"Azimut de la lumière clé",keyLightElevation:"Élévation (angle bas révèle les couches)",secViewing:"Distance d’observation physique",view_free:"Vue libre",screenPpi:"PPI écran",renderCta:"Rendu haute qualité (2×)",renderingCta:"Rendu 2× en cours...",renderHint:"Effectue un rendu hors-écran suréchantillonné 2× sous éclairage physique et distance réelle, sans moiré, exportable en PNG.",hudDimensions:"Dimensions (mm)",hudSegments:"Segments",hudTriangles:"Triangles",hudParseBuild:"Analyse / Constr.",hudViewFov:"Dist. / FOV",hudFreeView:"Libre (~{dist}mm) / {fov}°",hudPresetView:"{preset} / FOV {fov}° ({coverage}%)",loadingParsing:"Analyse du G-code...",loadingReadingGcode:"Lecture du G-code tranché...",loadingReceivingPct:"Réception du G-code ({pct}%)...",loadingReceivingMb:"Réception du G-code ({mb} Mo)...",loadingParsingFile:"Analyse en arrière-plan de {file}...",loadingGeneratingSample:"Génération et analyse de l’exemple...",loadingReadingFile:"Lecture de {file}...",loadingRendering:"Chargement HDR et rendu suréchantillonné 2×...",errParseFailed:"Échec de l’analyse G-code : {error}",errWorkerFailed:"Erreur du thread d’analyse G-code",errLoadFailed:"Échec du chargement G-code : {error}",errRenderFailed:"Échec du rendu : {error}",emptyTitle:"Aucun modèle G-code",emptySubtitle:"Tranchez un modèle puis cliquez sur « Envoyer au rendu » ou déposez un fichier .gcode ici.",dropTitle:"Déposez le fichier .gcode ici",dropSubtitle:"Compatible G-code multicouleur OrcaSlicer / Bambu Studio / PrusaSlicer",modalTitle:"Comparaison éclairage réaliste & distance réelle",pureResultBtn:"Résultat seul",splitCompareBtn:"Comparaison scindée",exportPngBtn:"Exporter PNG",closeBtn:"Fermer",altBeforeView:"Vue interactive initiale",altAfterView:"Rendu réaliste 2×",badgeBefore:"Vue interactive",badgeAfter:"Réaliste 2× suréchantillonné",modalViewFree:"Vue libre (~{dist}mm)",modalViewPreset:"{preset} · PPI {ppi} · FOV {fov}°",modalRenderStats:"Interne {ssW}×{ssH} → Sortie {w}×{h} ({ms} ms)",webglErrTitle:"Impossible d’initialiser le contexte WebGL2",webglErrDesc:"GRender nécessite l’accélération matérielle WebGL2, mais l’environnement hôte n’a pas pu créer de contexte WebGL2.",webglErrDetail:"Détails : {reason}",webglErrNoContext:"Le navigateur ou la WebView intégrée n’a pas pu créer de contexte WebGL2.",webglErrTipDriver:"Vérifiez que les pilotes graphiques sont installés et compatibles OpenGL / WebGL2.",webglErrTipWin:"Sous Windows, vérifiez que l’accélération GPU d’Edge WebView2 est activée.",webglErrTipLinux:"Sous Linux (WebKitGTK), vérifiez les pilotes EGL / Mesa ou le bac à sable GPU.",webglErrTipMac:"Sous macOS, vérifiez l’accélération graphique système et l’état de WKWebView."},es:{pageTitle:"GRender — Simulador fotorrealista de iluminación y distancia G-code",currentModelTitle:"Modelo actual",generatingSample:"Generando modelo de ejemplo...",noModel:"Sin modelo G-code",loadingGcode:"Cargando G-code...",hidePanel:"Ocultar panel",showPanel:"Mostrar panel",sampleModel:"Modelo ejemplo",openGcode:"Abrir .gcode",resetView:"Restablecer vista",layersSuffix:"{count} capas",secStructure:"Filtro de modelo y estructuras",showAllStructures:"Mostrar todas las estructuras (relleno y soportes)",showAllStructuresHint:"El relleno interno, la torre de purga y los soportes internos se ocultan por defecto para mantener altos FPS.",secMaterial:"Material PBR del filamento",mat_pla:"PLA estándar",mat_matte_pla:"PLA mate",mat_silk_pla:"PLA seda",mat_petg:"PETG",mat_translucent_pla:"PLA translúcido",tdTitle:"Transmisión por color (TD)",tdModeOff:"Opaco (0.0)",tdModeNormal:"PLA normal 0.3×",tdModeTranslucent:"Translúcido 1.0×",tdModeCustom:"Personalizado",tdBtnOff:"TD Desactivado",tdBtnNormal:"Normal 0.3×",tdBtnTranslucent:"Translúcido 1.0×",tdFineTuneSummary:"Ajuste fino de TD por filamento (mm)",tdHint:"Asigna TD físico según luminancia con límite de albedo, transmisión interna de doble paso y dispersión 3×3.",tdOffSummary:"TD Desactivado",secDefects:"Defectos físicos y microsuperficie",microJitter:"Microvibración entre capas (±0.008mm)",zSeam:"Micromarcas de costura Z",gtaoOnRender:"Sombras de grieta GTAO al renderizar",flowGloss:"Variación de brillo por flujo",grooveAo:"Micro-AO de surco entre capas",secHdri:"Iluminación ambiental HDR",hdri_studio:"Estudio suave",hdri_daylight:"Luz natural",hdri_warm:"Interior cálido",hdriRotation:"Rotación HDR",showHdriBg:"Mostrar fondo HDR difuminado",liveRealisticPreview:"Vista realista en vivo (HDR + Sombras)",hdriFallbackWarn:"Error al cargar HDR; se usó RoomEnvironment como respaldo.",roomEnvFallbackTag:" (Respaldo RoomEnvironment)",secKeyLight:"Luz principal oblicua y sombras de capa",keyLightAzimuth:"Azimut de luz principal",keyLightElevation:"Elevación (ángulo bajo resalta capas)",secViewing:"Distancia física de visualización",view_free:"Vista libre",screenPpi:"PPI pantalla",renderCta:"Renderizar imagen (2×)",renderingCta:"Renderizando 2× supermuestreo...",renderHint:"Genera una comparativa 2× supermuestreada con luz física y distancia real, reduciendo moiré y permitiendo exportar PNG.",hudDimensions:"Tamaño (mm)",hudSegments:"Segmentos",hudTriangles:"Triángulos",hudParseBuild:"Análisis / Constr.",hudViewFov:"Dist. / FOV",hudFreeView:"Libre (~{dist}mm) / {fov}°",hudPresetView:"{preset} / FOV {fov}° ({coverage}%)",loadingParsing:"Analizando G-code...",loadingReadingGcode:"Leyendo G-code laminado...",loadingReceivingPct:"Recibiendo G-code ({pct}%)...",loadingReceivingMb:"Recibiendo G-code ({mb} MB)...",loadingParsingFile:"Analizando {file} en segundo plano...",loadingGeneratingSample:"Generando y analizando ejemplo multicolor...",loadingReadingFile:"Leyendo {file}...",loadingRendering:"Cargando entorno HDR y renderizando 2×...",errParseFailed:"Error al analizar G-code: {error}",errWorkerFailed:"Error en el trabajador de análisis G-code",errLoadFailed:"Error al cargar G-code: {error}",errRenderFailed:"Error de renderizado: {error}",emptyTitle:"Sin modelo G-code",emptySubtitle:"Lamina un modelo y pulsa «Enviar a renderizar» o arrastra un archivo .gcode aquí.",dropTitle:"Suelta el archivo .gcode aquí",dropSubtitle:"Compatible con G-code multicolor de OrcaSlicer / Bambu Studio / PrusaSlicer",modalTitle:"Comparativa de iluminación realista y distancia física",pureResultBtn:"Solo resultado",splitCompareBtn:"Comparar",exportPngBtn:"Exportar PNG",closeBtn:"Cerrar",altBeforeView:"Vista interactiva original",altAfterView:"Renderizado realista 2×",badgeBefore:"Vista interactiva",badgeAfter:"Realista 2× supermuestreado",modalViewFree:"Vista libre (~{dist}mm)",modalViewPreset:"{preset} · PPI {ppi} · FOV {fov}°",modalRenderStats:"Interno {ssW}×{ssH} → Salida {w}×{h} ({ms} ms)",webglErrTitle:"No se pudo inicializar el contexto WebGL2",webglErrDesc:"GRender requiere aceleración por hardware WebGL2, pero el entorno actual no pudo crear el contexto WebGL2.",webglErrDetail:"Detalles: {reason}",webglErrNoContext:"El navegador o WebView integrado no pudo crear un contexto WebGL2.",webglErrTipDriver:"Verifica que los controladores gráficos estén instalados y soporten OpenGL / WebGL2.",webglErrTipWin:"En Windows, comprueba que Edge WebView2 tenga habilitada la aceleración GPU.",webglErrTipLinux:"En Linux (WebKitGTK), revisa los controladores EGL / Mesa o el sandbox GPU.",webglErrTipMac:"En macOS, verifica la aceleración gráfica del sistema y WKWebView."},it:{pageTitle:"GRender — Simulatore fotorealistico di illuminazione e distanza G-code",currentModelTitle:"Modello attuale",generatingSample:"Generazione modello di esempio...",noModel:"Nessun modello G-code",loadingGcode:"Caricamento G-code...",hidePanel:"Nascondi pannello",showPanel:"Mostra pannello",sampleModel:"Modello esempio",openGcode:"Apri .gcode",resetView:"Reimposta vista",layersSuffix:"{count} layer",secStructure:"Filtro modello e strutture",showAllStructures:"Mostra tutte le strutture (riempimento e supporti)",showAllStructuresHint:"Riempimento interno, torre di spurgo e supporti interni sono esclusi di default per mantenere alto il framerate.",secMaterial:"Materiale PBR filamento",mat_pla:"PLA standard",mat_matte_pla:"PLA opaco",mat_silk_pla:"PLA seta",mat_petg:"PETG",mat_translucent_pla:"PLA traslucido",tdTitle:"Trasmissione per colore (TD)",tdModeOff:"Opaco (0.0)",tdModeNormal:"PLA normale 0.3×",tdModeTranslucent:"Traslucido 1.0×",tdModeCustom:"Personalizzato",tdBtnOff:"TD Off",tdBtnNormal:"Normale 0.3×",tdBtnTranslucent:"Traslucido 1.0×",tdFineTuneSummary:"Regolazione fine TD per filamento (mm)",tdHint:"Assegna TD fisico per luminanza con clamp dell’albedo, trasmissione interna a doppio passaggio e scattering 3×3.",tdOffSummary:"TD Off",secDefects:"Difetti fisici e micro-superficie",microJitter:"Micro-jitter tra layer (±0.008mm)",zSeam:"Micro-segni cucitura Z-Seam",gtaoOnRender:"Ombre fessura GTAO in rendering",flowGloss:"Variazione lucentezza da flusso",grooveAo:"Micro-AO solchi tra layer",secHdri:"Illuminazione ambientale HDR",hdri_studio:"Studio morbido",hdri_daylight:"Luce naturale",hdri_warm:"Interno caldo",hdriRotation:"Rotazione HDR",showHdriBg:"Mostra sfondo HDR sfocato",liveRealisticPreview:"Anteprima realistica live (HDR + Ombre)",hdriFallbackWarn:"Caricamento HDR fallito; fallback automatico a RoomEnvironment.",roomEnvFallbackTag:" (Fallback RoomEnvironment)",secKeyLight:"Luce principale obliqua e ombre layer",keyLightAzimuth:"Azimut luce principale",keyLightElevation:"Elevazione (bassa evidenzia i layer)",secViewing:"Distanza fisica di osservazione",view_free:"Vista libera",screenPpi:"PPI schermo",renderCta:"Renderizza immagine (2× SSAA)",renderingCta:"Rendering 2× in corso...",renderHint:"Esegue un rendering off-screen 2× con illuminazione fisica e distanza reale, riducendo il moiré con esportazione PNG.",hudDimensions:"Dimensioni (mm)",hudSegments:"Segmenti",hudTriangles:"Triangoli",hudParseBuild:"Analisi / Costr.",hudViewFov:"Dist. / FOV",hudFreeView:"Libera (~{dist}mm) / {fov}°",hudPresetView:"{preset} / FOV {fov}° ({coverage}%)",loadingParsing:"Analisi G-code...",loadingReadingGcode:"Lettura G-code generato...",loadingReceivingPct:"Ricezione G-code ({pct}%)...",loadingReceivingMb:"Ricezione G-code ({mb} MB)...",loadingParsingFile:"Analisi in background di {file}...",loadingGeneratingSample:"Generazione e analisi esempio multicolore...",loadingReadingFile:"Lettura {file}...",loadingRendering:"Caricamento HDR e rendering 2×...",errParseFailed:"Analisi G-code fallita: {error}",errWorkerFailed:"Errore nel worker di analisi G-code",errLoadFailed:"Caricamento G-code fallito: {error}",errRenderFailed:"Rendering fallito: {error}",emptyTitle:"Nessun modello G-code",emptySubtitle:"Esegui lo slicing e clicca «Invia al render» oppure trascina qui un file .gcode.",dropTitle:"Rilascia qui il file .gcode",dropSubtitle:"Supporta G-code multicolore OrcaSlicer / Bambu Studio / PrusaSlicer",modalTitle:"Confronto illuminazione realistica e distanza fisica",pureResultBtn:"Solo risultato",splitCompareBtn:"Confronto diviso",exportPngBtn:"Esporta PNG",closeBtn:"Chiudi",altBeforeView:"Vista interattiva originale",altAfterView:"Rendering realistico 2×",badgeBefore:"Vista interattiva",badgeAfter:"Realistico 2× supersampled",modalViewFree:"Vista libera (~{dist}mm)",modalViewPreset:"{preset} · PPI {ppi} · FOV {fov}°",modalRenderStats:"Interno {ssW}×{ssH} → Output {w}×{h} ({ms} ms)",webglErrTitle:"Impossibile inizializzare il contesto WebGL2",webglErrDesc:"GRender richiede accelerazione hardware WebGL2, ma l’ambiente host non è riuscito a creare un contesto WebGL2.",webglErrDetail:"Dettagli: {reason}",webglErrNoContext:"Il browser o WebView integrato non ha creato un contesto WebGL2.",webglErrTipDriver:"Verifica che i driver grafici siano installati e supportino OpenGL / WebGL2.",webglErrTipWin:"Su Windows, verifica che l’accelerazione GPU di Edge WebView2 sia attiva.",webglErrTipLinux:"Su Linux (WebKitGTK), controlla i driver EGL / Mesa o la sandbox GPU.",webglErrTipMac:"Su macOS, controlla l’accelerazione grafica di sistema e WKWebView."},pt_BR:{pageTitle:"GRender — Simulador fotorrealista de iluminação e distância G-code",currentModelTitle:"Modelo atual",generatingSample:"Gerando modelo de exemplo...",noModel:"Nenhum modelo G-code",loadingGcode:"Carregando G-code...",hidePanel:"Ocultar painel",showPanel:"Mostrar painel",sampleModel:"Modelo exemplo",openGcode:"Abrir .gcode",resetView:"Redefinir visão",layersSuffix:"{count} camadas",secStructure:"Filtro de modelo e estruturas",showAllStructures:"Mostrar todas as estruturas (preenchimento e suportes)",showAllStructuresHint:"Preenchimento interno, torre de purga e suportes internos são ocultados por padrão para manter alto FPS.",secMaterial:"Material PBR do filamento",mat_pla:"PLA padrão",mat_matte_pla:"PLA fosco",mat_silk_pla:"PLA seda",mat_petg:"PETG",mat_translucent_pla:"PLA translúcido",tdTitle:"Transmissão por cor (TD)",tdModeOff:"Opaco (0.0)",tdModeNormal:"PLA normal 0.3×",tdModeTranslucent:"Translúcido 1.0×",tdModeCustom:"Personalizado",tdBtnOff:"TD Desligado",tdBtnNormal:"Normal 0.3×",tdBtnTranslucent:"Translúcido 1.0×",tdFineTuneSummary:"Ajuste fino de TD por filamento (mm)",tdHint:"Atribui TD físico por luminância com limitação de albedo, transmissão interna dupla e espalhamento 3×3.",tdOffSummary:"TD Desligado",secDefects:"Defeitos físicos e microsuperfície",microJitter:"Microtremor entre camadas (±0.008mm)",zSeam:"Micromarcas de costura Z",gtaoOnRender:"Sombras GTAO nas frestas ao renderizar",flowGloss:"Variação de brilho por fluxo",grooveAo:"Micro-AO dos sulcos de camada",secHdri:"Iluminação ambiente HDR",hdri_studio:"Estúdio suave",hdri_daylight:"Luz natural",hdri_warm:"Interior quente",hdriRotation:"Rotação HDR",showHdriBg:"Mostrar fundo HDR desfocado",liveRealisticPreview:"Prévia realista ao vivo (HDR + Sombras)",hdriFallbackWarn:"Falha ao carregar HDR; alternado automaticamente para RoomEnvironment.",roomEnvFallbackTag:" (Fallback RoomEnvironment)",secKeyLight:"Luz principal oblíqua e sombras de camada",keyLightAzimuth:"Azimute da luz principal",keyLightElevation:"Elevação (ângulo baixo realça camadas)",secViewing:"Distância física de visualização",view_free:"Visão livre",screenPpi:"PPI da tela",renderCta:"Renderizar imagem (2× SSAA)",renderingCta:"Renderizando 2× superamostragem...",renderHint:"Renderiza comparação 2× off-screen sob iluminação física e distância real, reduzindo moiré com exportação PNG.",hudDimensions:"Tamanho (mm)",hudSegments:"Segmentos",hudTriangles:"Triângulos",hudParseBuild:"Análise / Constr.",hudViewFov:"Dist. / FOV",hudFreeView:"Livre (~{dist}mm) / {fov}°",hudPresetView:"{preset} / FOV {fov}° ({coverage}%)",loadingParsing:"Analisando G-code...",loadingReadingGcode:"Lendo G-code fatiado...",loadingReceivingPct:"Recebendo G-code ({pct}%)...",loadingReceivingMb:"Recebendo G-code ({mb} MB)...",loadingParsingFile:"Analisando {file} em segundo plano...",loadingGeneratingSample:"Gerando e analisando exemplo multicolorido...",loadingReadingFile:"Lendo {file}...",loadingRendering:"Carregando ambiente HDR e renderizando 2×...",errParseFailed:"Falha ao analisar G-code: {error}",errWorkerFailed:"Erro no worker de análise G-code",errLoadFailed:"Falha ao carregar G-code: {error}",errRenderFailed:"Falha na renderização: {error}",emptyTitle:"Sem modelo G-code",emptySubtitle:'Fatie um modelo e clique em "Enviar para Render" ou arraste um arquivo .gcode aqui.',dropTitle:"Solte o arquivo .gcode aqui",dropSubtitle:"Compatível com G-code multicolorido OrcaSlicer / Bambu Studio / PrusaSlicer",modalTitle:"Comparação de iluminação realista e distância física",pureResultBtn:"Somente resultado",splitCompareBtn:"Comparar",exportPngBtn:"Exportar PNG",closeBtn:"Fechar",altBeforeView:"Visão interativa original",altAfterView:"Renderização realista 2×",badgeBefore:"Visão interativa",badgeAfter:"Realista 2× superamostrado",modalViewFree:"Visão livre (~{dist}mm)",modalViewPreset:"{preset} · PPI {ppi} · FOV {fov}°",modalRenderStats:"Interno {ssW}×{ssH} → Saída {w}×{h} ({ms} ms)",webglErrTitle:"Não foi possível inicializar o contexto WebGL2",webglErrDesc:"O GRender requer aceleração por hardware WebGL2, mas o ambiente atual não pôde criar o contexto WebGL2.",webglErrDetail:"Detalhes: {reason}",webglErrNoContext:"O navegador ou WebView integrado não conseguiu criar um contexto WebGL2.",webglErrTipDriver:"Verifique se os drivers de vídeo estão instalados e oferecem suporte a OpenGL / WebGL2.",webglErrTipWin:"No Windows, verifique se a aceleração por GPU do Edge WebView2 está ativada.",webglErrTipLinux:"No Linux (WebKitGTK), verifique os drivers EGL / Mesa ou as restrições de sandbox de GPU.",webglErrTipMac:"No macOS, verifique a aceleração gráfica do sistema e o status do WKWebView."},ru:{pageTitle:"GRender — Фотореалистичный симулятор освещения и дистанции просмотра G-code",currentModelTitle:"Текущая модель",generatingSample:"Создание примера...",noModel:"Нет модели G-code",loadingGcode:"Загрузка G-code...",hidePanel:"Скрыть панель",showPanel:"Показать панель",sampleModel:"Пример модели",openGcode:"Открыть .gcode",resetView:"Сброс камеры",layersSuffix:"{count} сл.",secStructure:"Фильтр модели и структур",showAllStructures:"Показать все структуры (заполнение и поддержки)",showAllStructuresHint:"Внутреннее заполнение, башня очистки и внутренние поддержки скрыты по умолчанию для высокого FPS.",secMaterial:"PBR-материал пластика",mat_pla:"Обычный PLA",mat_matte_pla:"Матовый PLA",mat_silk_pla:"Шелковый PLA",mat_petg:"PETG",mat_translucent_pla:"Полупрозр. PLA",tdTitle:"Светопропускание (TD)",tdModeOff:"Непрозрачный (0.0)",tdModeNormal:"Обычный PLA 0.3×",tdModeTranslucent:"Полупрозр. 1.0×",tdModeCustom:"Пользовательский",tdBtnOff:"Выкл. TD",tdBtnNormal:"Обычн. 0.3×",tdBtnTranslucent:"Прозр. 1.0×",tdFineTuneSummary:"Тонкая настройка TD по цветам (мм)",tdHint:"Назначает физический TD по яркости с ограничением альбедо, двойным внутренним пропусканием и рассеянием 3×3.",tdOffSummary:"TD выкл.",secDefects:"Физические дефекты и микрорельеф",microJitter:"Микродрожание слоев (±0.008мм)",zSeam:"Микроследы начала/конца Z-шва",gtaoOnRender:"Тени щелей GTAO при рендере",flowGloss:"Глянец от скорости потока",grooveAo:"Микро-AO межслойных канавок",secHdri:"HDR-освещение окружения",hdri_studio:"Студийный мягкий",hdri_daylight:"Дневной свет",hdri_warm:"Теплый свет",hdriRotation:"Поворот HDR",showHdriBg:"Размытый HDR-фон",liveRealisticPreview:"Реалистичный предпросмотр (HDR + тени)",hdriFallbackWarn:"Не удалось загрузить HDR; применен резервный свет RoomEnvironment.",roomEnvFallbackTag:" (резерв RoomEnvironment)",secKeyLight:"Косой ключевой свет и тени слоев",keyLightAzimuth:"Азимут ключевого света",keyLightElevation:"Угол подъема (низкий выявляет слои)",secViewing:"Физическая дистанция просмотра",view_free:"Свободный вид",screenPpi:"PPI экрана",renderCta:"Рендер изображения (2× SSAA)",renderingCta:"Рендеринг 2× суперсэмплинг...",renderHint:"Выполняет 2× суперсэмплинг с физическим светом и дистанцией просмотра, устраняя муар с экспортом в PNG.",hudDimensions:"Размер (мм)",hudSegments:"Сегменты",hudTriangles:"Треугольники",hudParseBuild:"Разбор / Постр.",hudViewFov:"Дист. / FOV",hudFreeView:"Своб. (~{dist}мм) / {fov}°",hudPresetView:"{preset} / FOV {fov}° ({coverage}%)",loadingParsing:"Разбор G-code...",loadingReadingGcode:"Чтение нарезанного G-code...",loadingReceivingPct:"Получение G-code ({pct}%)...",loadingReceivingMb:"Получение G-code ({mb} МБ)...",loadingParsingFile:"Фоновый разбор {file}...",loadingGeneratingSample:"Создание и разбор цветного примера...",loadingReadingFile:"Чтение {file}...",loadingRendering:"Загрузка HDR и 2× рендеринг...",errParseFailed:"Ошибка разбора G-code: {error}",errWorkerFailed:"Ошибка потока разбора G-code",errLoadFailed:"Ошибка загрузки G-code: {error}",errRenderFailed:"Ошибка рендера: {error}",emptyTitle:"Нет модели G-code",emptySubtitle:"Нарежьте модель и нажмите «Отправить в рендер» или перетащите файл .gcode сюда.",dropTitle:"Перетащите файл .gcode сюда",dropSubtitle:"Поддержка многоцветного G-code OrcaSlicer / Bambu Studio / PrusaSlicer",modalTitle:"Сравнение реалистичного света и дистанции просмотра",pureResultBtn:"Только результат",splitCompareBtn:"Сравнение",exportPngBtn:"Экспорт PNG",closeBtn:"Закрыть",altBeforeView:"Исходный интерактивный вид",altAfterView:"Реалистичный 2× рендер",badgeBefore:"Обычный вид",badgeAfter:"Реалистичный 2× SSAA",modalViewFree:"Свободный вид (~{dist}мм)",modalViewPreset:"{preset} · PPI {ppi} · FOV {fov}°",modalRenderStats:"Внутр. {ssW}×{ssH} → Вывод {w}×{h} ({ms} мс)",webglErrTitle:"Не удалось инициализировать контекст WebGL2",webglErrDesc:"Для GRender требуется аппаратное ускорение WebGL2, но текущая среда не смогла создать контекст WebGL2.",webglErrDetail:"Подробности: {reason}",webglErrNoContext:"Браузер или встроенный WebView не смог создать контекст WebGL2.",webglErrTipDriver:"Проверьте установку видеодрайверов и поддержку OpenGL / WebGL2.",webglErrTipWin:"В Windows убедитесь, что включено GPU-ускорение Edge WebView2.",webglErrTipLinux:"В Linux (WebKitGTK) проверьте драйверы EGL / Mesa и настройки GPU-песочницы.",webglErrTipMac:"В macOS проверьте системное графическое ускорение и состояние WKWebView."}},Qg={ca:{pageTitle:"GRender — Simulador fotorealista d’il·luminació i distància G-code",currentModelTitle:"Model actual",generatingSample:"Generant model d’exemple...",noModel:"Cap model G-code",loadingGcode:"Carregant G-code...",hidePanel:"Amaga el tauler",showPanel:"Mostra el tauler",sampleModel:"Model d’exemple",openGcode:"Obre .gcode",resetView:"Restableix la vista",layersSuffix:"{count} capes",secStructure:"Filtre de model i estructures",showAllStructures:"Mostra totes les estructures (emplenament i suports)",showAllStructuresHint:"L’emplenament intern, la torre de purga i els suports interns s’oculten per defecte per mantenir FPS alts.",secMaterial:"Material PBR del filament",mat_pla:"PLA estàndard",mat_matte_pla:"PLA mat",mat_silk_pla:"PLA seda",mat_petg:"PETG",mat_translucent_pla:"PLA translúcid",tdTitle:"Transmissió per color (TD)",tdModeOff:"Opac (0.0)",tdModeNormal:"PLA normal 0.3×",tdModeTranslucent:"Translúcid 1.0×",tdModeCustom:"Personalitzat",tdBtnOff:"TD desactivat",tdBtnNormal:"Normal 0.3×",tdBtnTranslucent:"Translúcid 1.0×",tdFineTuneSummary:"Ajust fi de TD per filament (mm)",tdHint:"Assigna TD físic per luminància amb límit d’albedo, transmissió interna doble i dispersió 3×3.",tdOffSummary:"TD desactivat",secDefects:"Defectes físics i microsuperfície",microJitter:"Microvibració entre capes (±0.008mm)",zSeam:"Micromarques de costura Z",gtaoOnRender:"Ombres GTAO en renderitzar",flowGloss:"Variació de brillantor per flux",grooveAo:"Micro-AO de solcs de capa",secHdri:"Il·luminació ambiental HDR",hdri_studio:"Estudi suau",hdri_daylight:"Llum natural",hdri_warm:"Interior càlid",hdriRotation:"Rotació HDR",showHdriBg:"Mostra fons HDR difuminat",liveRealisticPreview:"Previsualització realista (HDR + Ombres)",hdriFallbackWarn:"No s’ha pogut carregar l’HDR; s’utilitza RoomEnvironment.",roomEnvFallbackTag:" (Alternativa RoomEnvironment)",secKeyLight:"Llum principal obliqua i ombres de capa",keyLightAzimuth:"Azimut de la llum principal",keyLightElevation:"Elevació (angle baix ressalta capes)",secViewing:"Distància física de visualització",view_free:"Vista lliure",screenPpi:"PPI de pantalla",renderCta:"Renderitza imatge (2× SSAA)",renderingCta:"Renderitzant 2×...",renderHint:"Genera una comparativa 2× amb llum física i distància real, reduint el moiré i exportant en PNG.",hudDimensions:"Mida (mm)",hudSegments:"Segments",hudTriangles:"Triangles",hudParseBuild:"Anàlisi / Constr.",hudViewFov:"Dist. / FOV",hudFreeView:"Lliure (~{dist}mm) / {fov}°",hudPresetView:"{preset} / FOV {fov}° ({coverage}%)",loadingParsing:"Analitzant G-code...",loadingReadingGcode:"Llegint G-code...",loadingReceivingPct:"Rebent G-code ({pct}%)...",loadingReceivingMb:"Rebent G-code ({mb} MB)...",loadingParsingFile:"Analitzant {file} en segon pla...",loadingGeneratingSample:"Generant exemple multicolor...",loadingReadingFile:"Llegint {file}...",loadingRendering:"Carregant HDR i renderitzant 2×...",errParseFailed:"Error en analitzar G-code: {error}",errWorkerFailed:"Error al worker d’anàlisi G-code",errLoadFailed:"Error en carregar G-code: {error}",errRenderFailed:"Error de renderització: {error}",emptyTitle:"Cap model G-code",emptySubtitle:"Feu el tall i feu clic a «Envia a renderització» o arrossegueu un fitxer .gcode aquí.",dropTitle:"Deixeu anar el fitxer .gcode aquí",dropSubtitle:"Compatible amb G-code multicolor OrcaSlicer / Bambu Studio / PrusaSlicer",modalTitle:"Comparativa d’il·luminació realista i distància",pureResultBtn:"Només resultat",splitCompareBtn:"Compara",exportPngBtn:"Exporta PNG",closeBtn:"Tanca",altBeforeView:"Vista interactiva original",altAfterView:"Renderització realista 2×",badgeBefore:"Vista interactiva",badgeAfter:"Realista 2× supermostrejat",modalViewFree:"Vista lliure (~{dist}mm)",modalViewPreset:"{preset} · PPI {ppi} · FOV {fov}°",modalRenderStats:"Intern {ssW}×{ssH} → Sortida {w}×{h} ({ms} ms)",webglErrTitle:"No s’ha pogut inicialitzar el context WebGL2",webglErrDesc:"GRender requereix acceleració per maquinari WebGL2, però l’entorn actual no ha pogut crear el context.",webglErrDetail:"Detalls: {reason}",webglErrNoContext:"El navegador o WebView integrat no ha pogut crear un context WebGL2.",webglErrTipDriver:"Comproveu que els controladors gràfics admetin OpenGL / WebGL2.",webglErrTipWin:"A Windows, verifiqueu l’acceleració GPU d’Edge WebView2.",webglErrTipLinux:"A Linux (WebKitGTK), reviseu els controladors EGL / Mesa o la sandbox GPU.",webglErrTipMac:"A macOS, comproveu l’acceleració gràfica i WKWebView."},cs:{pageTitle:"GRender — Fotorealistický simulátor osvětlení a pozorovací vzdálenosti G-code",currentModelTitle:"Aktuální model",generatingSample:"Generování ukázkového modelu...",noModel:"Žádný model G-code",loadingGcode:"Načítání G-code...",hidePanel:"Skrýt panel",showPanel:"Zobrazit panel",sampleModel:"Ukázkový model",openGcode:"Otevřít .gcode",resetView:"Obnovit pohled",layersSuffix:"{count} vrstev",secStructure:"Filtr modelu a struktur",showAllStructures:"Zobrazit všechny struktury (výplň a podpěry)",showAllStructuresHint:"Vnitřní výplň, čistící věž a vnitřní podpěry jsou ve výchozím nastavení skryté pro vysoké FPS.",secMaterial:"PBR materiál filamentu",mat_pla:"Běžné PLA",mat_matte_pla:"Matné PLA",mat_silk_pla:"Hedvábné PLA",mat_petg:"PETG",mat_translucent_pla:"Průsvitné PLA",tdTitle:"Propustnost dle barvy (TD)",tdModeOff:"Neprůhledné (0.0)",tdModeNormal:"Běžné PLA 0.3×",tdModeTranslucent:"Průsvitné 1.0×",tdModeCustom:"Vlastní",tdBtnOff:"TD vypnuto",tdBtnNormal:"Běžné 0.3×",tdBtnTranslucent:"Průsvitné 1.0×",tdFineTuneSummary:"Jemné doladění TD filamentu (mm)",tdHint:"Přiřazuje fyzikální TD dle jasu včetně omezení albeda, dvoucestné transmise a rozptylu 3×3.",tdOffSummary:"TD vypnuto",secDefects:"Fyzikální detaily a mikropovrch",microJitter:"Mikro-chvění vrstev (±0.008mm)",zSeam:"Mikrostopy Z-švu",gtaoOnRender:"GTAO stíny spár při renderu",flowGloss:"Lesk dle průtoku",grooveAo:"Mikro-AO drážek vrstev",secHdri:"HDR osvětlení prostředí",hdri_studio:"Ateliér měkké",hdri_daylight:"Denní světlo",hdri_warm:"Teplý interiér",hdriRotation:"Rotace HDR",showHdriBg:"Zobrazit rozmazané HDR pozadí",liveRealisticPreview:"Živý realistický náhled (HDR + stíny)",hdriFallbackWarn:"Načtení HDR selhalo; použito záložní osvětlení RoomEnvironment.",roomEnvFallbackTag:" (Záložní RoomEnvironment)",secKeyLight:"Šikmé hlavní světlo a stíny vrstev",keyLightAzimuth:"Azimut hlavního světla",keyLightElevation:"Elevace (nízký úhel zvýrazní vrstvy)",secViewing:"Fyzická pozorovací vzdálenost",view_free:"Volný pohled",screenPpi:"PPI obrazovky",renderCta:"Vykreslit obrázek (2× SSAA)",renderingCta:"Vykreslování 2×...",renderHint:"Vykreslí 2× převzorkovaný snímek s fyzikálním světlem a vzdáleností bez moaré s exportem do PNG.",hudDimensions:"Rozměry (mm)",hudSegments:"Segmenty",hudTriangles:"Trojúhelníky",hudParseBuild:"Analýza / Sest.",hudViewFov:"Vzdál. / FOV",hudFreeView:"Volný (~{dist}mm) / {fov}°",hudPresetView:"{preset} / FOV {fov}° ({coverage}%)",loadingParsing:"Analýza G-code...",loadingReadingGcode:"Čtení G-code...",loadingReceivingPct:"Příjem G-code ({pct}%)...",loadingReceivingMb:"Příjem G-code ({mb} MB)...",loadingParsingFile:"Analýza {file} na pozadí...",loadingGeneratingSample:"Generování vícebarevné ukázky...",loadingReadingFile:"Čtení {file}...",loadingRendering:"Načítání HDR a vykreslování 2×...",errParseFailed:"Analýza G-code selhala: {error}",errWorkerFailed:"Chyba vlákna pro analýzu G-code",errLoadFailed:"Načtení G-code selhalo: {error}",errRenderFailed:"Renderování selhalo: {error}",emptyTitle:"Žádný model G-code",emptySubtitle:"Nařežte model a klikněte na „Odeslat do renderu“ nebo sem přetáhněte soubor .gcode.",dropTitle:"Přetáhněte soubor .gcode sem",dropSubtitle:"Podporuje vícebarevný G-code z OrcaSlicer / Bambu Studio / PrusaSlicer",modalTitle:"Porovnání realistického osvětlení a vzdálenosti",pureResultBtn:"Pouze výsledek",splitCompareBtn:"Porovnat",exportPngBtn:"Exportovat PNG",closeBtn:"Zavřít",altBeforeView:"Původní interaktivní pohled",altAfterView:"Realistický 2× render",badgeBefore:"Interaktivní pohled",badgeAfter:"Realistický 2× SSAA",modalViewFree:"Volný pohled (~{dist}mm)",modalViewPreset:"{preset} · PPI {ppi} · FOV {fov}°",modalRenderStats:"Interně {ssW}×{ssH} → Výstup {w}×{h} ({ms} ms)",webglErrTitle:"Nelze inicializovat kontext WebGL2",webglErrDesc:"GRender vyžaduje hardwarovou akceleraci WebGL2, ale aktuální prostředí nemohlo vytvořit kontext WebGL2.",webglErrDetail:"Podrobnosti: {reason}",webglErrNoContext:"Prohlížeč nebo vestavěné WebView nevytvořilo kontext WebGL2.",webglErrTipDriver:"Zkontrolujte instalaci grafických ovladačů a podporu OpenGL / WebGL2.",webglErrTipWin:"Ve Windows ověřte GPU akceleraci Edge WebView2.",webglErrTipLinux:"V Linuxu (WebKitGTK) zkontrolujte ovladače EGL / Mesa nebo GPU sandbox.",webglErrTipMac:"V macOS zkontrolujte grafickou akceleraci a stav WKWebView."},hu:{pageTitle:"GRender — Fotórealisztikus 3D nyomtatási G-code világítás- és távolságszimulátor",currentModelTitle:"Aktuális modell",generatingSample:"Mintamodell létrehozása...",noModel:"Nincs G-code modell",loadingGcode:"G-code betöltése...",hidePanel:"Panel elrejtése",showPanel:"Panel megjelenítése",sampleModel:"Mintamodell",openGcode:".gcode megnyitása",resetView:"Nézet visszaállítása",layersSuffix:"{count} réteg",secStructure:"Modell- és struktúraszűrő",showAllStructures:"Összes struktúra (kitöltés és támasz is)",showAllStructuresHint:"A belső kitöltés, tisztítótorony és belső támaszok alapból rejtve vannak a magas FPS érdekében.",secMaterial:"Filament PBR anyag",mat_pla:"Normál PLA",mat_matte_pla:"Matt PLA",mat_silk_pla:"Selyem PLA",mat_petg:"PETG",mat_translucent_pla:"Áttetsző PLA",tdTitle:"Színenkénti áttetszőség (TD)",tdModeOff:"Átlátszatlan (0.0)",tdModeNormal:"Normál PLA 0.3×",tdModeTranslucent:"Áttetsző 1.0×",tdModeCustom:"Egyéni",tdBtnOff:"TD Ki",tdBtnNormal:"Normál 0.3×",tdBtnTranslucent:"Áttetsző 1.0×",tdFineTuneSummary:"Filamentenkénti TD finomhangolás (mm)",tdHint:"Fényerő alapján oszt ki fizikai TD-t albedó-korláttal, belső kettős áteresztéssel és 3×3 szóródással.",tdOffSummary:"TD Ki",secDefects:"Fizikai hibák és mikrofelszín",microJitter:"Réteg mikro-remegés (±0.008mm)",zSeam:"Z-varrat kezdő/záró nyomok",gtaoOnRender:"GTAO résárnyékok rendereléskor",flowGloss:"Áramlásfüggő fényesség",grooveAo:"Rétegvonal mikro-AO",secHdri:"HDR környezeti világítás",hdri_studio:"Stúdió lágy",hdri_daylight:"Természetes fény",hdri_warm:"Meleg beltér",hdriRotation:"HDR elforgatás",showHdriBg:"Elmosott HDR háttér megjelenítése",liveRealisticPreview:"Valós idejű világítás (HDR + Árnyék)",hdriFallbackWarn:"HDR betöltése sikertelen; RoomEnvironment tartalék világítás aktív.",roomEnvFallbackTag:" (RoomEnvironment tartalék)",secKeyLight:"Súrolófény és rétegárnyékok",keyLightAzimuth:"Főfény azimut",keyLightElevation:"Magassági szög (alacsony kiemeli a rétegeket)",secViewing:"Fizikai nézési távolság",view_free:"Szabad nézet",screenPpi:"Képernyő PPI",renderCta:"Kép renderelése (2× SSAA)",renderingCta:"2× renderelés folyamatban...",renderHint:"2× túlmintavételezett képet készít fizikai fénnyel és távolsággal, moiré-csökkentéssel és PNG exporttal.",hudDimensions:"Méret (mm)",hudSegments:"Szegmensek",hudTriangles:"Háromszögek",hudParseBuild:"Elemzés / Építés",hudViewFov:"Táv. / FOV",hudFreeView:"Szabad (~{dist}mm) / {fov}°",hudPresetView:"{preset} / FOV {fov}° ({coverage}%)",loadingParsing:"G-code elemzése...",loadingReadingGcode:"G-code olvasása...",loadingReceivingPct:"G-code fogadása ({pct}%)...",loadingReceivingMb:"G-code fogadása ({mb} MB)...",loadingParsingFile:"{file} háttérelemzése...",loadingGeneratingSample:"Többszínű minta létrehozása...",loadingReadingFile:"{file} olvasása...",loadingRendering:"HDR betöltése és 2× renderelés...",errParseFailed:"G-code elemzési hiba: {error}",errWorkerFailed:"G-code elemző szál hiba",errLoadFailed:"G-code betöltési hiba: {error}",errRenderFailed:"Renderelési hiba: {error}",emptyTitle:"Nincs G-code modell",emptySubtitle:"Szeletelés után kattintson a „Küldés renderelésre” gombra, vagy húzzon ide egy .gcode fájlt.",dropTitle:"Húzza ide a .gcode fájlt",dropSubtitle:"OrcaSlicer / Bambu Studio / PrusaSlicer többszínű G-code támogatás",modalTitle:"Valósághű világítás és távolság összehasonlítás",pureResultBtn:"Csak az eredmény",splitCompareBtn:"Osztott nézet",exportPngBtn:"PNG exportálás",closeBtn:"Bezárás",altBeforeView:"Eredeti interaktív nézet",altAfterView:"Valósághű 2× render",badgeBefore:"Interaktív nézet",badgeAfter:"Valósághű 2× SSAA",modalViewFree:"Szabad nézet (~{dist}mm)",modalViewPreset:"{preset} · PPI {ppi} · FOV {fov}°",modalRenderStats:"Belső {ssW}×{ssH} → Kimenet {w}×{h} ({ms} ms)",webglErrTitle:"WebGL2 renderelő kontextus nem indítható",webglErrDesc:"A GRender WebGL2 hardveres gyorsítást igényel, de a gazdakörnyezet nem tudott WebGL2 kontextust létrehozni.",webglErrDetail:"Részletek: {reason}",webglErrNoContext:"A böngésző vagy beágyazott WebView nem tudott WebGL2 kontextust létrehozni.",webglErrTipDriver:"Ellenőrizze a videokártya-illesztők OpenGL / WebGL2 támogatását.",webglErrTipWin:"Windows alatt ellenőrizze az Edge WebView2 GPU-gyorsítását.",webglErrTipLinux:"Linuxon (WebKitGTK) ellenőrizze az EGL / Mesa illesztőket és a GPU sandboxot.",webglErrTipMac:"macOS alatt ellenőrizze a grafikus gyorsítást és a WKWebView állapotát."},lt:{pageTitle:"GRender — Fotorealistinis G-code apšvietimo ir žiūrėjimo atstumo simuliatorius",currentModelTitle:"Dabartinis modelis",generatingSample:"Kuriamas pavyzdinis modelis...",noModel:"Nėra G-code modelio",loadingGcode:"Įkeliamas G-code...",hidePanel:"Slėpti skydelį",showPanel:"Rodyti skydelį",sampleModel:"Pavyzdinis modelis",openGcode:"Atidaryti .gcode",resetView:"Atstatyti vaizdą",layersSuffix:"{count} sl.",secStructure:"Modelio ir struktūrų filtras",showAllStructures:"Rodyti visas struktūras (užpildą ir atramas)",showAllStructuresHint:"Vidinis užpildas, valymo bokštas ir vidinės atramos pagal numatymą paslėpti dėl didesnio FPS.",secMaterial:"Filamento PBR medžiaga",mat_pla:"Įprastas PLA",mat_matte_pla:"Matinis PLA",mat_silk_pla:"Šilkinis PLA",mat_petg:"PETG",mat_translucent_pla:"Pusiau permat. PLA",tdTitle:"Spalvinis pralaidumas (TD)",tdModeOff:"Nepermatomas (0.0)",tdModeNormal:"Įprastas PLA 0.3×",tdModeTranslucent:"Permatomas 1.0×",tdModeCustom:"Pasirinktinis",tdBtnOff:"TD išj.",tdBtnNormal:"Įprastas 0.3×",tdBtnTranslucent:"Permatomas 1.0×",tdFineTuneSummary:"Tikslus TD derinimas (mm)",tdHint:"Priskiria fizinį TD pagal šviesumą su albedo ribojimu, dvigubu vidiniu pralaidumu ir 3×3 sklaida.",tdOffSummary:"TD išj.",secDefects:"Fiziniai defektai ir mikropaviršius",microJitter:"Sluoksnių mikrodrebėjimas (±0.008mm)",zSeam:"Z siūlės pradžios/pabaigos žymės",gtaoOnRender:"GTAO plyšių šešėliai renderiuojant",flowGloss:"Blizgesys pagal srautą",grooveAo:"Sluoksnių griovelių mikro-AO",secHdri:"HDR aplinkos apšvietimas",hdri_studio:"Studijos švelni",hdri_daylight:"Natūrali šviesa",hdri_warm:"Šilta vidaus",hdriRotation:"HDR pasukimas",showHdriBg:"Rodyti sulietą HDR foną",liveRealisticPreview:"Tiesioginė realistinė peržiūra (HDR + šešėliai)",hdriFallbackWarn:"Nepavyko įkelti HDR; naudojamas atsarginis RoomEnvironment apšvietimas.",roomEnvFallbackTag:" (RoomEnvironment atsarginis)",secKeyLight:"Įstriža šviesa ir sluoksnių šešėliai",keyLightAzimuth:"Pagrindinės šviesos azimutas",keyLightElevation:"Pakilimo kampas (žemas išryškina sluoksnius)",secViewing:"Fizinis žiūrėjimo atstumas",view_free:"Laisvas vaizdas",screenPpi:"Ekrano PPI",renderCta:"Renderiuoti vaizdą (2× SSAA)",renderingCta:"Renderiuojama 2×...",renderHint:"Sukuria 2× vaizdą su fiziniu apšvietimu ir atstumu, sumažina muarą ir leidžia eksportuoti PNG.",hudDimensions:"Dydis (mm)",hudSegments:"Segmentai",hudTriangles:"Trikampiai",hudParseBuild:"Analizė / Kūrimas",hudViewFov:"Atst. / FOV",hudFreeView:"Laisvas (~{dist}mm) / {fov}°",hudPresetView:"{preset} / FOV {fov}° ({coverage}%)",loadingParsing:"Analizuojamas G-code...",loadingReadingGcode:"Skaitomas G-code...",loadingReceivingPct:"Gaunamas G-code ({pct}%)...",loadingReceivingMb:"Gaunamas G-code ({mb} MB)...",loadingParsingFile:"Fone analizuojama {file}...",loadingGeneratingSample:"Kuriamas spalvotas pavyzdys...",loadingReadingFile:"Skaitoma {file}...",loadingRendering:"Įkeliamas HDR ir renderiuojama 2×...",errParseFailed:"Nepavyko išanalizuoti G-code: {error}",errWorkerFailed:"G-code analizės gijos klaida",errLoadFailed:"Nepavyko įkelti G-code: {error}",errRenderFailed:"Renderiavimo klaida: {error}",emptyTitle:"Nėra G-code modelio",emptySubtitle:"Supjaustę modelį spauskite „Siųsti į renderį“ arba įtempkite .gcode failą čia.",dropTitle:"Numeskite .gcode failą čia",dropSubtitle:"Palaikomas OrcaSlicer / Bambu Studio / PrusaSlicer kelių spalvų G-code",modalTitle:"Realistinio apšvietimo ir atstumo palyginimas",pureResultBtn:"Tik rezultatas",splitCompareBtn:"Palyginti",exportPngBtn:"Eksportuoti PNG",closeBtn:"Uždaryti",altBeforeView:"Pradinis interaktyvus vaizdas",altAfterView:"Realistinis 2× vaizdas",badgeBefore:"Interaktyvus vaizdas",badgeAfter:"Realistinis 2× SSAA",modalViewFree:"Laisvas vaizdas (~{dist}mm)",modalViewPreset:"{preset} · PPI {ppi} · FOV {fov}°",modalRenderStats:"Vidinis {ssW}×{ssH} → Išvestis {w}×{h} ({ms} ms)",webglErrTitle:"Nepavyko inicijuoti WebGL2 konteksto",webglErrDesc:"GRender reikalauja WebGL2 aparatinio spartinimo, tačiau dabartinė aplinka negalėjo sukurti konteksto.",webglErrDetail:"Išsamiau: {reason}",webglErrNoContext:"Naršyklė ar įterptasis WebView nesukūrė WebGL2 konteksto.",webglErrTipDriver:"Patikrinkite, ar įdiegtos vaizdo plokštės tvarkyklės palaiko OpenGL / WebGL2.",webglErrTipWin:"Windows sistemoje patikrinkite Edge WebView2 GPU spartinimą.",webglErrTipLinux:"Linux (WebKitGTK) sistemoje patikrinkite EGL / Mesa tvarkykles arba GPU smėliadėžę.",webglErrTipMac:"macOS sistemoje patikrinkite grafikos spartinimą ir WKWebView būseną."},nl:{pageTitle:"GRender — Fotorealistische G-code licht- en kijkafstandsimulator",currentModelTitle:"Huidig model",generatingSample:"Voorbeeldmodel genereren...",noModel:"Geen G-code-model",loadingGcode:"G-code laden...",hidePanel:"Paneel verbergen",showPanel:"Paneel tonen",sampleModel:"Voorbeeldmodel",openGcode:".gcode openen",resetView:"Weergave resetten",layersSuffix:"{count} lagen",secStructure:"Model- en structuurfilter",showAllStructures:"Alle structuren tonen (vulling & support)",showAllStructuresHint:"Interne vulling, reinigingstoren en interne supports zijn standaard verborgen voor hoge framerates.",secMaterial:"Filament PBR-materiaal",mat_pla:"Standaard PLA",mat_matte_pla:"Mat PLA",mat_silk_pla:"Zijde PLA",mat_petg:"PETG",mat_translucent_pla:"Doorschijnend PLA",tdTitle:"Transmissie per kleur (TD)",tdModeOff:"Ondoorzichtig (0.0)",tdModeNormal:"Standaard PLA 0.3×",tdModeTranslucent:"Doorschijnend 1.0×",tdModeCustom:"Aangepast",tdBtnOff:"TD Uit",tdBtnNormal:"Normaal 0.3×",tdBtnTranslucent:"Doorschijnend 1.0×",tdFineTuneSummary:"TD fijnregeling per filament (mm)",tdHint:"Wijst fysieke TD toe op helderheid met albedobegrenzing, dubbele binnenwandtransmissie en 3×3 verstrooiing.",tdOffSummary:"TD Uit",secDefects:"Fysieke defecten en micro-oppervlak",microJitter:"Laag micro-jitter (±0.008mm)",zSeam:"Z-naad start/stop microsporen",gtaoOnRender:"GTAO spleetschaduwen bij render",flowGloss:"Glansvariatie door debiet",grooveAo:"Laaggroef micro-AO",secHdri:"HDR-omgevingsverlichting",hdri_studio:"Studio softbox",hdri_daylight:"Daglicht",hdri_warm:"Warm binnenlicht",hdriRotation:"HDR-rotatie",showHdriBg:"Vage HDR-achtergrond tonen",liveRealisticPreview:"Live realistische weergave (HDR + schaduw)",hdriFallbackWarn:"HDR laden mislukt; teruggevallen op RoomEnvironment-verlichting.",roomEnvFallbackTag:" (RoomEnvironment-terugval)",secKeyLight:"Schuin hoofdlicht & laagschaduwen",keyLightAzimuth:"Azimut hoofdlicht",keyLightElevation:"Hoogtehoek (laag toont laaglijnen)",secViewing:"Fysieke kijkafstand",view_free:"Vrije weergave",screenPpi:"Scherm-PPI",renderCta:"Afbeelding renderen (2× SSAA)",renderingCta:"2× renderen...",renderHint:"Rendert een 2× supersampled vergelijking met fysiek licht en kijkafstand, minder moiré en PNG-export.",hudDimensions:"Afmeting (mm)",hudSegments:"Segmenten",hudTriangles:"Driehoeken",hudParseBuild:"Parse / Bouw",hudViewFov:"Afst. / FOV",hudFreeView:"Vrij (~{dist}mm) / {fov}°",hudPresetView:"{preset} / FOV {fov}° ({coverage}%)",loadingParsing:"G-code parseren...",loadingReadingGcode:"Geslicede G-code lezen...",loadingReceivingPct:"G-code ontvangen ({pct}%)...",loadingReceivingMb:"G-code ontvangen ({mb} MB)...",loadingParsingFile:"{file} op achtergrond parseren...",loadingGeneratingSample:"Meerkleurenvoorbeeld genereren...",loadingReadingFile:"{file} lezen...",loadingRendering:"HDR laden en 2× renderen...",errParseFailed:"G-code parseren mislukt: {error}",errWorkerFailed:"Fout in G-code parser-worker",errLoadFailed:"G-code laden mislukt: {error}",errRenderFailed:"Renderen mislukt: {error}",emptyTitle:"Geen G-code-model",emptySubtitle:'Slice een model en klik op "Verzenden naar Render" of sleep een .gcode-bestand hierheen.',dropTitle:"Sleep .gcode-bestand hierheen",dropSubtitle:"Ondersteunt meerkleurige OrcaSlicer / Bambu Studio / PrusaSlicer G-code",modalTitle:"Vergelijking realistisch licht en kijkafstand",pureResultBtn:"Alleen resultaat",splitCompareBtn:"Gesplitst vergelijken",exportPngBtn:"PNG exporteren",closeBtn:"Sluiten",altBeforeView:"Originele interactieve weergave",altAfterView:"Realistische 2× render",badgeBefore:"Interactieve weergave",badgeAfter:"Realistisch 2× SSAA",modalViewFree:"Vrije weergave (~{dist}mm)",modalViewPreset:"{preset} · PPI {ppi} · FOV {fov}°",modalRenderStats:"Intern {ssW}×{ssH} → Uitvoer {w}×{h} ({ms} ms)",webglErrTitle:"Kan WebGL2-rendercontext niet initialiseren",webglErrDesc:"GRender vereist WebGL2-hardwareversnelling, maar de huidige omgeving kon geen WebGL2-context aanmaken.",webglErrDetail:"Details: {reason}",webglErrNoContext:"Browser of ingebouwde WebView kon geen WebGL2-context aanmaken.",webglErrTipDriver:"Controleer of grafische stuurprogramma’s geïnstalleerd zijn en OpenGL / WebGL2 ondersteunen.",webglErrTipWin:"Controleer onder Windows of Edge WebView2 GPU-versnelling is ingeschakeld.",webglErrTipLinux:"Controleer onder Linux (WebKitGTK) EGL / Mesa-drivers of GPU-sandboxinstellingen.",webglErrTipMac:"Controleer onder macOS grafische systeemversnelling en WKWebView."},pl:{pageTitle:"GRender — Fotorealistyczny symulator oświetlenia i dystansu G-code",currentModelTitle:"Aktualny model",generatingSample:"Generowanie modelu przykładowego...",noModel:"Brak modelu G-code",loadingGcode:"Wczytywanie G-code...",hidePanel:"Ukryj panel",showPanel:"Pokaż panel",sampleModel:"Model przykładowy",openGcode:"Otwórz .gcode",resetView:"Resetuj widok",layersSuffix:"{count} warstw",secStructure:"Filtr modelu i struktur",showAllStructures:"Pokaż wszystkie struktury (wypełnienie i podpory)",showAllStructuresHint:"Wewnętrzne wypełnienie, wieża czyszcząca i wewnętrzne podpory są domyślnie ukryte dla wysokiej płynności.",secMaterial:"Materiał PBR filamentu",mat_pla:"Zwykłe PLA",mat_matte_pla:"Matowe PLA",mat_silk_pla:"Jedwabiste PLA",mat_petg:"PETG",mat_translucent_pla:"Półprzezrocz. PLA",tdTitle:"Przepuszczalność kolorów (TD)",tdModeOff:"Nieprzezroczysty (0.0)",tdModeNormal:"Zwykłe PLA 0.3×",tdModeTranslucent:"Półprzezrocz. 1.0×",tdModeCustom:"Własne",tdBtnOff:"TD Wył.",tdBtnNormal:"Zwykłe 0.3×",tdBtnTranslucent:"Przezrocz. 1.0×",tdFineTuneSummary:"Strojenie TD filamentów (mm)",tdHint:"Przypisuje fizyczne TD wg jasności z ograniczeniem albedo, podwójną transmisją i rozpraszaniem 3×3.",tdOffSummary:"TD Wył.",secDefects:"Fizyczne niedoskonałości i mikropowierzchnia",microJitter:"Mikrodrgania warstw (±0.008mm)",zSeam:"Mikroślady szwu Z-Seam",gtaoOnRender:"Cienie szczelin GTAO przy renderze",flowGloss:"Zmiana połysku od przepływu",grooveAo:"Mikro-AO rowków między warstwami",secHdri:"Oświetlenie środowiskowe HDR",hdri_studio:"Miękkie studio",hdri_daylight:"Światło dzienne",hdri_warm:"Ciepłe wnętrze",hdriRotation:"Obrót HDR",showHdriBg:"Pokaż rozmyte tło HDR",liveRealisticPreview:"Podgląd realistyczny (HDR + Cienie)",hdriFallbackWarn:"Nie udało się wczytać HDR; użyto zapasowego oświetlenia RoomEnvironment.",roomEnvFallbackTag:" (Zapasowe RoomEnvironment)",secKeyLight:"Skośne światło główne i cienie warstw",keyLightAzimuth:"Azymut światła głównego",keyLightElevation:"Elewacja (niski kąt podkreśla warstwy)",secViewing:"Fizyczna odległość oglądania",view_free:"Widok swobodny",screenPpi:"PPI ekranu",renderCta:"Renderuj obraz (2× SSAA)",renderingCta:"Renderowanie 2×...",renderHint:"Renderuje obraz 2× w fizycznym świetle i odległości, redukuje morę i pozwala zapisać PNG.",hudDimensions:"Wymiary (mm)",hudSegments:"Segmenty",hudTriangles:"Trójkąty",hudParseBuild:"Analiza / Budowa",hudViewFov:"Odl. / FOV",hudFreeView:"Swob. (~{dist}mm) / {fov}°",hudPresetView:"{preset} / FOV {fov}° ({coverage}%)",loadingParsing:"Analizowanie G-code...",loadingReadingGcode:"Odczyt pociętego G-code...",loadingReceivingPct:"Odbieranie G-code ({pct}%)...",loadingReceivingMb:"Odbieranie G-code ({mb} MB)...",loadingParsingFile:"Analiza {file} w tle...",loadingGeneratingSample:"Generowanie wielokolorowego przykładu...",loadingReadingFile:"Odczyt {file}...",loadingRendering:"Ładowanie HDR i renderowanie 2×...",errParseFailed:"Błąd analizy G-code: {error}",errWorkerFailed:"Błąd wątku analizy G-code",errLoadFailed:"Nie udało się wczytać G-code: {error}",errRenderFailed:"Błąd renderowania: {error}",emptyTitle:"Brak modelu G-code",emptySubtitle:"Potnij model i kliknij „Wyślij do renderowania” lub upuść plik .gcode tutaj.",dropTitle:"Upuść plik .gcode tutaj",dropSubtitle:"Obsługuje wielokolorowy G-code OrcaSlicer / Bambu Studio / PrusaSlicer",modalTitle:"Porównanie realistycznego światła i dystansu",pureResultBtn:"Tylko wynik",splitCompareBtn:"Porównaj",exportPngBtn:"Eksportuj PNG",closeBtn:"Zamknij",altBeforeView:"Widok interaktywny",altAfterView:"Realistyczny render 2×",badgeBefore:"Widok interaktywny",badgeAfter:"Realistyczny 2× SSAA",modalViewFree:"Widok swobodny (~{dist}mm)",modalViewPreset:"{preset} · PPI {ppi} · FOV {fov}°",modalRenderStats:"Wewn. {ssW}×{ssH} → Wyjście {w}×{h} ({ms} ms)",webglErrTitle:"Nie można zainicjować kontekstu WebGL2",webglErrDesc:"GRender wymaga akceleracji sprzętowej WebGL2, ale bieżące środowisko nie utworzyło kontekstu WebGL2.",webglErrDetail:"Szczegóły: {reason}",webglErrNoContext:"Przeglądarka lub osadzony WebView nie utworzył kontekstu WebGL2.",webglErrTipDriver:"Sprawdź, czy sterowniki graficzne obsługują OpenGL / WebGL2.",webglErrTipWin:"W Windows sprawdź akcelerację GPU dla Edge WebView2.",webglErrTipLinux:"W Linuxie (WebKitGTK) sprawdź sterowniki EGL / Mesa lub piaskownicę GPU.",webglErrTipMac:"W macOS sprawdź akcelerację grafiki i stan WKWebView."},sv:{pageTitle:"GRender — Fotorealistisk ljus- och betraktningsavståndssimulator för G-code",currentModelTitle:"Aktuell modell",generatingSample:"Skapar exempelmodell...",noModel:"Ingen G-code-modell",loadingGcode:"Läser in G-code...",hidePanel:"Dölj panel",showPanel:"Visa panel",sampleModel:"Exempelmodell",openGcode:"Öppna .gcode",resetView:"Återställ vy",layersSuffix:"{count} lager",secStructure:"Modell- & strukturfilter",showAllStructures:"Visa alla strukturer (fyllning & stöd)",showAllStructuresHint:"Intern fyllning, rensningstorn och inre stöd döljs som standard för hög bildfrekvens.",secMaterial:"Filament PBR-material",mat_pla:"Standard PLA",mat_matte_pla:"Matt PLA",mat_silk_pla:"Silke PLA",mat_petg:"PETG",mat_translucent_pla:"Halvtransp. PLA",tdTitle:"Färgtransmission (TD)",tdModeOff:"Opak (0.0)",tdModeNormal:"Standard PLA 0.3×",tdModeTranslucent:"Halvtransp. 1.0×",tdModeCustom:"Anpassad",tdBtnOff:"TD Av",tdBtnNormal:"Standard 0.3×",tdBtnTranslucent:"Transp. 1.0×",tdFineTuneSummary:"Finjustera TD per filament (mm)",tdHint:"Tilldelar fysisk TD efter luminans med albedobegränsning, dubbel inre transmission och 3×3-spridning.",tdOffSummary:"TD Av",secDefects:"Fysiska defekter & mikroyta",microJitter:"Lager mikro-jitter (±0.008mm)",zSeam:"Z-söm start/stopp mikromärken",gtaoOnRender:"GTAO spalt-skuggor vid rendering",flowGloss:"Glansvariation från flöde",grooveAo:"Lagerskåra mikro-AO",secHdri:"HDR-omgivningsljus",hdri_studio:"Studio mjukt",hdri_daylight:"Dagsljus",hdri_warm:"Varm inomhus",hdriRotation:"HDR-rotation",showHdriBg:"Visa suddig HDR-bakgrund",liveRealisticPreview:"Realtids ljusförhandsvisning (HDR + skugga)",hdriFallbackWarn:"HDR kunde inte läsas in; föll tillbaka till RoomEnvironment.",roomEnvFallbackTag:" (RoomEnvironment-reserv)",secKeyLight:"Snedställt huvudljus & lagerskuggor",keyLightAzimuth:"Huvudljus azimut",keyLightElevation:"Höjdvinkel (låg framhäver lager)",secViewing:"Fysiskt betraktningsavstånd",view_free:"Fri vy",screenPpi:"Skärm-PPI",renderCta:"Rendera bild (2× SSAA)",renderingCta:"Renderar 2×...",renderHint:"Renderar en 2× supersamplad jämförelse med fysiskt ljus och avstånd, mindre moiré och PNG-export.",hudDimensions:"Mått (mm)",hudSegments:"Segment",hudTriangles:"Trianglar",hudParseBuild:"Tolkning / Bygge",hudViewFov:"Avst. / FOV",hudFreeView:"Fri (~{dist}mm) / {fov}°",hudPresetView:"{preset} / FOV {fov}° ({coverage}%)",loadingParsing:"Tolkar G-code...",loadingReadingGcode:"Läser skivad G-code...",loadingReceivingPct:"Tar emot G-code ({pct}%)...",loadingReceivingMb:"Tar emot G-code ({mb} MB)...",loadingParsingFile:"Tolkar {file} i bakgrunden...",loadingGeneratingSample:"Skapar flerfärgsexempel...",loadingReadingFile:"Läser {file}...",loadingRendering:"Läser HDR och renderar 2×...",errParseFailed:"G-code-tolkning misslyckades: {error}",errWorkerFailed:"Fel i G-code-tolkningstråd",errLoadFailed:"Kunde inte läsa G-code: {error}",errRenderFailed:"Rendering misslyckades: {error}",emptyTitle:"Ingen G-code-modell",emptySubtitle:"Skiva en modell och klicka ”Skicka till rendering” eller släpp en .gcode-fil här.",dropTitle:"Släpp .gcode-filen här",dropSubtitle:"Stöder flerfärgad G-code från OrcaSlicer / Bambu Studio / PrusaSlicer",modalTitle:"Jämförelse av realistiskt ljus & betraktningsavstånd",pureResultBtn:"Endast resultat",splitCompareBtn:"Delad jämförelse",exportPngBtn:"Exportera PNG",closeBtn:"Stäng",altBeforeView:"Ursprunglig interaktiv vy",altAfterView:"Realistisk 2× rendering",badgeBefore:"Interaktiv vy",badgeAfter:"Realistisk 2× SSAA",modalViewFree:"Fri vy (~{dist}mm)",modalViewPreset:"{preset} · PPI {ppi} · FOV {fov}°",modalRenderStats:"Internt {ssW}×{ssH} → Utdata {w}×{h} ({ms} ms)",webglErrTitle:"Kunde inte initiera WebGL2-kontext",webglErrDesc:"GRender kräver WebGL2-hårdvaruacceleration, men värdmiljön kunde inte skapa en WebGL2-kontext.",webglErrDetail:"Detaljer: {reason}",webglErrNoContext:"Webbläsare eller inbäddad WebView kunde inte skapa WebGL2-kontext.",webglErrTipDriver:"Kontrollera att grafikdrivrutiner stöder OpenGL / WebGL2.",webglErrTipWin:"Kontrollera att GPU-acceleration är aktiverad i Edge WebView2 på Windows.",webglErrTipLinux:"Kontrollera EGL / Mesa-drivrutiner eller GPU-sandbox på Linux (WebKitGTK).",webglErrTipMac:"Kontrollera grafikacceleration och WKWebView på macOS."},tr:{pageTitle:"GRender — Fotogerçekçi 3B Baskı G-code Aydınlatma ve İzleme Mesafesi Simülatörü",currentModelTitle:"Geçerli model",generatingSample:"Örnek model oluşturuluyor...",noModel:"G-code modeli yok",loadingGcode:"G-code yükleniyor...",hidePanel:"Paneli Gizle",showPanel:"Paneli Göster",sampleModel:"Örnek Model",openGcode:".gcode Aç",resetView:"Görünümü Sıfırla",layersSuffix:"{count} katman",secStructure:"Model ve Yapı Filtresi",showAllStructures:"Tüm yapıları göster (dolgu ve destek)",showAllStructuresHint:"Yüksek FPS için iç dolgu, temizleme kulesi ve iç destekler varsayılan olarak gizlenir.",secMaterial:"Filament PBR Malzemesi",mat_pla:"Standart PLA",mat_matte_pla:"Mat PLA",mat_silk_pla:"İpek PLA",mat_petg:"PETG",mat_translucent_pla:"Yarı Saydam PLA",tdTitle:"Renk Bazlı Geçirgenlik (TD)",tdModeOff:"Opak (0.0)",tdModeNormal:"Normal PLA 0.3×",tdModeTranslucent:"Yarı Saydam 1.0×",tdModeCustom:"Özel",tdBtnOff:"TD Kapalı",tdBtnNormal:"Normal 0.3×",tdBtnTranslucent:"Saydam 1.0×",tdFineTuneSummary:"Filament TD ince ayarı (mm)",tdHint:"Parlaklığa göre fiziksel TD atar; albedo sınırlama, çift geçişli iç iletim ve 3×3 saçılım uygular.",tdOffSummary:"TD Kapalı",secDefects:"Fiziksel Kusurlar ve Mikro Yüzey",microJitter:"Katman mikro titreşimi (±0.008mm)",zSeam:"Z-Dikişi başlangıç/bitiş izleri",gtaoOnRender:"Çıktıda GTAO yarık gölgeleri",flowGloss:"Akışa bağlı parlaklık değişimi",grooveAo:"Katman oluğu mikro-AO",secHdri:"HDR Ortam Aydınlatması",hdri_studio:"Stüdyo Yumuşak",hdri_daylight:"Gün Işığı",hdri_warm:"Sıcak İç Mekan",hdriRotation:"HDR Döndürme",showHdriBg:"Bulanık HDR arka planı göster",liveRealisticPreview:"Canlı gerçekçi önizleme (HDR + Gölge)",hdriFallbackWarn:"HDR yüklenemedi; otomatik olarak RoomEnvironment ışığına geçildi.",roomEnvFallbackTag:" (RoomEnvironment yedeği)",secKeyLight:"Eğik Ana Işık ve Katman Gölgeleri",keyLightAzimuth:"Ana ışık azimutu",keyLightElevation:"Yükselti açısı (düşük açı katmanları belirginleştirir)",secViewing:"Fiziksel İzleme Mesafesi",view_free:"Serbest Görünüm",screenPpi:"Ekran PPI",renderCta:"Görüntü Renderla (2× SSAA)",renderingCta:"2× Renderlanıyor...",renderHint:"Fiziksel ışık ve izleme mesafesiyle 2× süper örneklemeli çıktı alır, harelenmeyi azaltır ve PNG kaydeder.",hudDimensions:"Boyut (mm)",hudSegments:"Segmentler",hudTriangles:"Üçgenler",hudParseBuild:"Ayrıştır / Kur",hudViewFov:"Mesafe / FOV",hudFreeView:"Serbest (~{dist}mm) / {fov}°",hudPresetView:"{preset} / FOV {fov}° (%{coverage})",loadingParsing:"G-code ayrıştırılıyor...",loadingReadingGcode:"Dilimlenmiş G-code okunuyor...",loadingReceivingPct:"G-code alınıyor (%{pct})...",loadingReceivingMb:"G-code alınıyor ({mb} MB)...",loadingParsingFile:"{file} arka planda ayrıştırılıyor...",loadingGeneratingSample:"Çok renkli örnek oluşturuluyor...",loadingReadingFile:"{file} okunuyor...",loadingRendering:"HDR yükleniyor ve 2× renderlanıyor...",errParseFailed:"G-code ayrıştırma başarısız: {error}",errWorkerFailed:"G-code ayrıştırıcı iş parçacığı hatası",errLoadFailed:"G-code yüklenemedi: {error}",errRenderFailed:"Render başarısız: {error}",emptyTitle:"G-code Modeli Yok",emptySubtitle:`Dilimledikten sonra "Render'a Gönder"e tıklayın veya buraya bir .gcode dosyası sürükleyin.`,dropTitle:".gcode dosyasını buraya bırakın",dropSubtitle:"OrcaSlicer / Bambu Studio / PrusaSlicer çok renkli G-code desteklenir",modalTitle:"Gerçekçi Işık ve İzleme Mesafesi Karşılaştırması",pureResultBtn:"Yalnızca Sonuç",splitCompareBtn:"Bölünmüş Karşılaştır",exportPngBtn:"PNG Dışa Aktar",closeBtn:"Kapat",altBeforeView:"Etkileşimli İlk Görünüm",altAfterView:"Gerçekçi 2× Render",badgeBefore:"Etkileşimli Görünüm",badgeAfter:"Gerçekçi 2× SSAA",modalViewFree:"Serbest Görünüm (~{dist}mm)",modalViewPreset:"{preset} · PPI {ppi} · FOV {fov}°",modalRenderStats:"İç {ssW}×{ssH} → Çıktı {w}×{h} ({ms} ms)",webglErrTitle:"WebGL2 Render Bağlamı Başlatılamadı",webglErrDesc:"GRender, WebGL2 donanım hızlandırması gerektirir ancak mevcut ortam WebGL2 bağlamı oluşturamadı.",webglErrDetail:"Ayrıntılar: {reason}",webglErrNoContext:"Tarayıcı veya gömülü WebView WebGL2 bağlamı oluşturamadı.",webglErrTipDriver:"Ekran kartı sürücülerinin OpenGL / WebGL2 desteklediğinden emin olun.",webglErrTipWin:"Windows’ta Edge WebView2 GPU hızlandırmasının etkin olduğunu doğrulayın.",webglErrTipLinux:"Linux’ta (WebKitGTK) EGL / Mesa sürücülerini veya GPU korumalı alanını kontrol edin.",webglErrTipMac:"macOS’ta sistem grafik hızlandırmasını ve WKWebView durumunu kontrol edin."},uk:{pageTitle:"GRender — Фотореалістичний симулятор освітлення та відстані перегляду G-code",currentModelTitle:"Поточна модель",generatingSample:"Створення зразка моделі...",noModel:"Немає моделі G-code",loadingGcode:"Завантаження G-code...",hidePanel:"Сховати панель",showPanel:"Показати панель",sampleModel:"Зразок моделі",openGcode:"Відкрити .gcode",resetView:"Скинути камеру",layersSuffix:"{count} шарів",secStructure:"Фільтр моделі та структур",showAllStructures:"Показати всі структури (заповнення й підтримки)",showAllStructuresHint:"Внутрішнє заповнення, вежа очищення та внутрішні підтримки типово приховані для високого FPS.",secMaterial:"PBR-матеріал філаменту",mat_pla:"Звичайний PLA",mat_matte_pla:"Матовий PLA",mat_silk_pla:"Шовковий PLA",mat_petg:"PETG",mat_translucent_pla:"Напівпроз. PLA",tdTitle:"Світлопроникність (TD)",tdModeOff:"Непрозорий (0.0)",tdModeNormal:"Звичайний PLA 0.3×",tdModeTranslucent:"Напівпроз. 1.0×",tdModeCustom:"Власний",tdBtnOff:"TD вимк.",tdBtnNormal:"Звичайний 0.3×",tdBtnTranslucent:"Прозорий 1.0×",tdFineTuneSummary:"Точне налаштування TD (мм)",tdHint:"Призначає фізичний TD за яскравістю з обмеженням альбедо, подвійним пропусканням і розсіюванням 3×3.",tdOffSummary:"TD вимк.",secDefects:"Фізичні дефекти та мікрорельєф",microJitter:"Мікротремтіння шарів (±0.008мм)",zSeam:"Мікросліди Z-шва",gtaoOnRender:"Тіні щілин GTAO при рендері",flowGloss:"Глянець від швидкості потоку",grooveAo:"Мікро-AO міжшарових канавок",secHdri:"HDR-освітлення середовища",hdri_studio:"Студійне м’яке",hdri_daylight:"Денне світло",hdri_warm:"Тепле світло",hdriRotation:"Обертання HDR",showHdriBg:"Розмитий HDR-фон",liveRealisticPreview:"Реалістичний перегляд (HDR + тіні)",hdriFallbackWarn:"Не вдалося завантажити HDR; застосовано резервне світло RoomEnvironment.",roomEnvFallbackTag:" (резерв RoomEnvironment)",secKeyLight:"Косе головне світло й тіні шарів",keyLightAzimuth:"Азимут головного світла",keyLightElevation:"Кут підйому (низький підкреслює шари)",secViewing:"Фізична відстань перегляду",view_free:"Вільний огляд",screenPpi:"PPI екрана",renderCta:"Рендер зображення (2× SSAA)",renderingCta:"Рендеринг 2×...",renderHint:"Виконує 2× суперсемплінг із фізичним світлом та відстанню перегляду, зменшує муар і зберігає PNG.",hudDimensions:"Розмір (мм)",hudSegments:"Сегменти",hudTriangles:"Трикутники",hudParseBuild:"Розбір / Побуд.",hudViewFov:"Відст. / FOV",hudFreeView:"Вільн. (~{dist}мм) / {fov}°",hudPresetView:"{preset} / FOV {fov}° ({coverage}%)",loadingParsing:"Розбір G-code...",loadingReadingGcode:"Читання G-code...",loadingReceivingPct:"Отримання G-code ({pct}%)...",loadingReceivingMb:"Отримання G-code ({mb} МБ)...",loadingParsingFile:"Фоновий розбір {file}...",loadingGeneratingSample:"Створення багатоколірного зразка...",loadingReadingFile:"Читання {file}...",loadingRendering:"Завантаження HDR та 2× рендеринг...",errParseFailed:"Помилка розбору G-code: {error}",errWorkerFailed:"Помилка потоку розбору G-code",errLoadFailed:"Помилка завантаження G-code: {error}",errRenderFailed:"Помилка рендерингу: {error}",emptyTitle:"Немає моделі G-code",emptySubtitle:"Наріжте модель і натисніть «Надіслати до рендеру» або перетягніть файл .gcode сюди.",dropTitle:"Перетягніть файл .gcode сюди",dropSubtitle:"Підтримка багатоколірного G-code OrcaSlicer / Bambu Studio / PrusaSlicer",modalTitle:"Порівняння реалістичного світла та відстані перегляду",pureResultBtn:"Лише результат",splitCompareBtn:"Порівняння",exportPngBtn:"Експорт PNG",closeBtn:"Закрити",altBeforeView:"Початковий інтерактивний вигляд",altAfterView:"Реалістичний 2× рендер",badgeBefore:"Інтерактивний вигляд",badgeAfter:"Реалістичний 2× SSAA",modalViewFree:"Вільний огляд (~{dist}мм)",modalViewPreset:"{preset} · PPI {ppi} · FOV {fov}°",modalRenderStats:"Внутр. {ssW}×{ssH} → Вивід {w}×{h} ({ms} мс)",webglErrTitle:"Не вдалося ініціалізувати контекст WebGL2",webglErrDesc:"GRender потребує апаратного прискорення WebGL2, але поточне середовище не змогло створити контекст WebGL2.",webglErrDetail:"Деталі: {reason}",webglErrNoContext:"Браузер або вбудований WebView не зміг створити контекст WebGL2.",webglErrTipDriver:"Перевірте драйвери відеокарти та підтримку OpenGL / WebGL2.",webglErrTipWin:"У Windows перевірте GPU-прискорення Edge WebView2.",webglErrTipLinux:"У Linux (WebKitGTK) перевірте драйвери EGL / Mesa або параметри GPU-пісочниці.",webglErrTipMac:"У macOS перевірте графічне прискорення системи та стан WKWebView."},vi:{pageTitle:"GRender — Trình mô phỏng ánh sáng thực tế & khoảng cách nhìn G-code",currentModelTitle:"Mô hình hiện tại",generatingSample:"Đang tạo mô hình mẫu...",noModel:"Chưa có mô hình G-code",loadingGcode:"Đang tải G-code...",hidePanel:"Ẩn bảng",showPanel:"Hiện bảng",sampleModel:"Mô hình mẫu",openGcode:"Mở .gcode",resetView:"Đặt lại góc nhìn",layersSuffix:"{count} lớp",secStructure:"Bộ lọc mô hình & cấu trúc",showAllStructures:"Hiện tất cả cấu trúc (điền đầy & giá đỡ)",showAllStructuresHint:"Mặc định ẩn phần điền đầy bên trong, tháp lau và giá đỡ trong để giữ FPS cao.",secMaterial:"Vật liệu PBR sợi nhựa",mat_pla:"PLA thường",mat_matte_pla:"PLA nhám",mat_silk_pla:"PLA lụa",mat_petg:"PETG",mat_translucent_pla:"PLA bán trong suốt",tdTitle:"Độ truyền sáng theo màu (TD)",tdModeOff:"Đục hoàn toàn (0.0)",tdModeNormal:"PLA thường 0.3×",tdModeTranslucent:"Bán trong suốt 1.0×",tdModeCustom:"Tùy chỉnh",tdBtnOff:"Tắt TD",tdBtnNormal:"Thường 0.3×",tdBtnTranslucent:"Trong suốt 1.0×",tdFineTuneSummary:"Tinh chỉnh TD từng sợi nhựa (mm)",tdHint:"Tự động phân bổ TD vật lý theo độ sáng với giới hạn albedo, truyền qua thành trong hai lượt và tán xạ 3×3.",tdOffSummary:"Tắt TD",secDefects:"Khuyết tật vật lý & vi bề mặt",microJitter:"Rung vi mô giữa các lớp (±0.008mm)",zSeam:"Vi vết nối Z-Seam đầu/cuối",gtaoOnRender:"Bóng khe GTAO khi xuất ảnh",flowGloss:"Độ bóng thay đổi theo lưu lượng",grooveAo:"Vi-AO rãnh giữa các lớp",secHdri:"Ánh sáng môi trường HDR",hdri_studio:"Studio dịu",hdri_daylight:"Ánh sáng tự nhiên",hdri_warm:"Trong nhà ấm",hdriRotation:"Xoay HDR",showHdriBg:"Hiện nền HDR làm mờ",liveRealisticPreview:"Xem trước thực tế (HDR + Bóng đổ)",hdriFallbackWarn:"Tải HDR thất bại; đã chuyển sang ánh sáng dự phòng RoomEnvironment.",roomEnvFallbackTag:" (Dự phòng RoomEnvironment)",secKeyLight:"Ánh sáng chính xiên & bóng lớp in",keyLightAzimuth:"Góc phương vị đèn chính",keyLightElevation:"Góc ngẩng (góc thấp làm rõ vân lớp)",secViewing:"Khoảng cách nhìn vật lý",view_free:"Góc nhìn tự do",screenPpi:"PPI màn hình",renderCta:"Kết xuất ảnh (2× Siêu lấy mẫu)",renderingCta:"Đang kết xuất 2×...",renderHint:"Kết xuất so sánh 2× dưới ánh sáng vật lý và khoảng cách thực, giảm moiré và hỗ trợ xuất PNG.",hudDimensions:"Kích thước (mm)",hudSegments:"Đoạn đùn",hudTriangles:"Số tam giác",hudParseBuild:"Phân tích / Dựng",hudViewFov:"Khoảng cách / FOV",hudFreeView:"Tự do (~{dist}mm) / {fov}°",hudPresetView:"{preset} / FOV {fov}° ({coverage}%)",loadingParsing:"Đang phân tích G-code...",loadingReadingGcode:"Đang đọc G-code đã cắt lớp...",loadingReceivingPct:"Đang nhận G-code ({pct}%)...",loadingReceivingMb:"Đang nhận G-code ({mb} MB)...",loadingParsingFile:"Đang phân tích nền {file}...",loadingGeneratingSample:"Đang tạo và phân tích mẫu đa màu...",loadingReadingFile:"Đang đọc {file}...",loadingRendering:"Đang tải HDR và kết xuất 2×...",errParseFailed:"Phân tích G-code thất bại: {error}",errWorkerFailed:"Lỗi luồng phân tích G-code",errLoadFailed:"Tải G-code thất bại: {error}",errRenderFailed:"Kết xuất thất bại: {error}",emptyTitle:"Chưa có mô hình G-code",emptySubtitle:"Hãy cắt lớp rồi nhấn «Gửi tới kết xuất» hoặc kéo thả tệp .gcode vào đây.",dropTitle:"Thả tệp .gcode vào đây",dropSubtitle:"Hỗ trợ G-code đa màu OrcaSlicer / Bambu Studio / PrusaSlicer",modalTitle:"So sánh ánh sáng thực tế & khoảng cách nhìn",pureResultBtn:"Chỉ xem kết quả",splitCompareBtn:"So sánh chia đôi",exportPngBtn:"Xuất PNG",closeBtn:"Đóng",altBeforeView:"Góc nhìn tương tác gốc",altAfterView:"Ảnh kết xuất thực tế 2×",badgeBefore:"Góc nhìn tương tác",badgeAfter:"Thực tế 2× siêu lấy mẫu",modalViewFree:"Góc nhìn tự do (~{dist}mm)",modalViewPreset:"{preset} · PPI {ppi} · FOV {fov}°",modalRenderStats:"Nội bộ {ssW}×{ssH} → Xuất {w}×{h} ({ms} ms)",webglErrTitle:"Không thể khởi tạo ngữ cảnh WebGL2",webglErrDesc:"GRender yêu cầu tăng tốc phần cứng WebGL2, nhưng môi trường hiện tại không thể tạo ngữ cảnh WebGL2.",webglErrDetail:"Chi tiết: {reason}",webglErrNoContext:"Trình duyệt hoặc WebView nhúng không thể tạo ngữ cảnh WebGL2.",webglErrTipDriver:"Kiểm tra trình điều khiển đồ họa đã cài đặt và hỗ trợ OpenGL / WebGL2.",webglErrTipWin:"Trên Windows, hãy đảm bảo Edge WebView2 đã bật tăng tốc phần cứng GPU.",webglErrTipLinux:"Trên Linux (WebKitGTK), hãy kiểm tra trình điều khiển EGL / Mesa hoặc sandbox GPU.",webglErrTipMac:"Trên macOS, hãy kiểm tra tăng tốc đồ họa hệ thống và trạng thái WKWebView."}},Bs={...jg,...Qg},e0={ca:"ca",cs:"cs",sk:"cs",de:"de",en:"en",es:"es",fr:"fr",hu:"hu",it:"it",ja:"ja",ko:"ko",lt:"lt",nl:"nl",pl:"pl",pt:"pt_BR",ru:"ru",sv:"sv",tr:"tr",uk:"uk",vi:"vi"};function ro(n){let e=(n??"").trim();if(!e&&typeof navigator<"u"&&navigator.language&&(e=navigator.language.trim()),!e)return"en";const t=e.toLowerCase().replace(/-/g,"_");if(t==="zh_tw"||t==="zh_hk"||t==="zh_mo"||t==="zh_hant"||t.startsWith("zh_hant_"))return"zh_TW";if(t==="zh_cn"||t==="zh_sg"||t==="zh_hans"||t.startsWith("zh_hans_")||t==="zh")return"zh_CN";if(t==="pt_br"||t==="pt")return"pt_BR";const i=t.split("_")[0];return e0[i]??"en"}function bc(n){return n==="zh_CN"?"zh-CN":n==="zh_TW"?"zh-TW":n==="pt_BR"?"pt-BR":n}function hi(n,e,t){let r=(Bs[n]??Bs.en)[e]??Bs.en[e];if(t)for(const[s,a]of Object.entries(t))r=r.replaceAll(`{${s}}`,String(a));return r}function t0(n){try{const t=document.createElement("canvas").getContext("webgl2");return t?(t.getExtension("WEBGL_lose_context")?.loseContext(),{ok:!0}):{ok:!1,reason:hi(n,"webglErrNoContext")}}catch(e){return{ok:!1,reason:e instanceof Error?e.message:String(e)}}}function i0(n){if(typeof n!="string")return null;const e=n.trim();return/^#[0-9a-fA-F]{6}$/.test(e)?e.toUpperCase():/^#[0-9a-fA-F]{8}$/.test(e)?e.slice(0,7).toUpperCase():/^[0-9a-fA-F]{6}$/.test(e)?`#${e.toUpperCase()}`:null}function El(n){const e=new URL(n,window.location.href);return e.searchParams.set("_ts",String(Date.now())),e.toString()}function Tl(n,e,t){let i=e;const r=()=>{document.documentElement.lang=bc(i),document.title=hi(i,"pageTitle");const s=t?t.replace(/[<>&"]/g,""):"";n.innerHTML=`
      <div class="webgl-error">
        <div class="webgl-error-card">
          <h1>${hi(i,"webglErrTitle")}</h1>
          <p>${hi(i,"webglErrDesc")}</p>
          ${s?`<p style="color:#94a3b8;font-size:12px;">${hi(i,"webglErrDetail",{reason:s})}</p>`:""}
          <ul>
            <li>${hi(i,"webglErrTipDriver")}</li>
            <li>${hi(i,"webglErrTipWin")}</li>
            <li>${hi(i,"webglErrTipLinux")}</li>
            <li>${hi(i,"webglErrTipMac")}</li>
          </ul>
        </div>
      </div>
    `};r(),window.GRenderBridge={load:async()=>{},clear:()=>{},setActive:()=>{},setLanguage:s=>{i=ro(s),r()},dispose:()=>{}}}const n0={showAllStructures:!1,materialPreset:"pla",tdMode:"normal_pla",filamentTds:[],enableMicroJitter:!0,enableZSeam:!0,flowGlossStrength:.65,grooveAoStrength:.85,enableGtaoOnRender:!0,hdriPreset:"studio",hdriRotationDeg:35,showHdriBackground:!1,liveRealisticPreview:!1,keyLightAzimuthDeg:42,keyLightElevationDeg:32,viewingDistance:"free",ppi:110},r0={"30cm":"30 cm","50cm":"50 cm","1m":"1 m"},wl={pla:"mat_pla",matte_pla:"mat_matte_pla",silk_pla:"mat_silk_pla",petg:"mat_petg",translucent_pla:"mat_translucent_pla"},Al={studio:"hdri_studio",daylight:"hdri_daylight",warm:"hdri_warm"},Rl={off:"tdModeOff",normal_pla:"tdModeNormal",translucent_pla:"tdModeTranslucent",custom:"tdModeCustom"};class s0{root;locale;settings={...n0};worker;parseRequestId=0;loadSeq=0;sceneCtrl;currentResult=null;currentFilamentColors=[];defaultBaseTds=[];lastStats=null;currentFileName="";currentLayerCount=0;isRendering=!1;isLoadingModel=!1;compareSplitPct=50;pureResultMode=!1;sidebarCollapsed=!1;disposed=!1;isEmbedded=!1;pendingMeta=null;fetchAbortCtrl=null;windowAbortCtrl=new AbortController;pendingParseResolve=null;pendingParseReject=null;errorToastTimer=null;filePillText;swatchesEl;hudEl;loadingPill;loadingText;errorToast;emptyStateEl;togglePanelBtn;renderBtn;fallbackWarnEl;dropOverlay;fileInput;modalBackdrop;modalMeta;compareWrap;compareBeforeWrap;compareBeforeImg;compareAfterImg;compareDivider;compareLeftBadge;pureToggleBtn;tdFilamentList;constructor(e,t){this.root=e,this.locale=t;const i=new URLSearchParams(window.location.search);this.isEmbedded=i.get("embedded")==="1";const r=i.get("empty")==="1",s=i.get("gcode"),a=i.get("meta");this.worker=new Worker(new URL(""+new URL("gcodeParser.worker-CNK5t93x.js",import.meta.url).href,import.meta.url),{type:"module"}),this.worker.onmessage=c=>{if(this.disposed)return;const l=c.data;if(l.id===this.parseRequestId){if(this.setLoading(!1),!l.ok){this.showError(this.tr("errParseFailed",{error:l.error})),this.enterEmptyState(),this.rejectPendingParse(new Error(l.error));return}this.onParsed(l.data),this.resolvePendingParse()}},this.worker.onerror=c=>{if(this.disposed)return;this.setLoading(!1),console.error("Worker error:",c);const l=c.message||this.tr("errWorkerFailed");this.showError(l),this.enterEmptyState(),this.rejectPendingParse(new Error(l))},this.buildDOM(),this.bindEvents(),this.applyLocale(this.locale);const o=this.root.querySelector("#viewport");this.sceneCtrl=new $g(o,this.settings,c=>{this.updateHud(c)}),this.registerBridge(),s&&!r?(this.enterEmptyState(),this.loadFromUrls(s,a??void 0).catch(c=>{console.error("Initial gcode load failed:",c)})):this.isEmbedded||r?this.enterEmptyState():this.loadSampleModel()}tr(e,t){return hi(this.locale,e,t)}viewLabel(e){return e==="free"?this.tr("view_free"):r0[e]}buildDOM(){this.root.innerHTML=`
      <div class="app-shell">
        <div id="viewport" class="viewport"></div>

        <header class="topbar">
          <div class="brand">
            <div class="brand-logo">G</div>
            <div class="brand-title">GRender</div>
            <div class="file-pill" data-i18n-title="currentModelTitle" title="">
              <div id="swatches" class="swatches"></div>
              <span id="fileNameText"></span>
            </div>
          </div>

          <div class="topbar-actions">
            <button id="togglePanelBtn" class="btn" type="button"></button>
            <button id="sampleBtn" class="btn" type="button" data-i18n="sampleModel"></button>
            <button id="openFileBtn" class="btn" type="button" data-i18n="openGcode"></button>
            <button id="resetCamBtn" class="btn" type="button" data-i18n="resetView"></button>
            <input id="fileInput" type="file" accept=".gcode,.gco,.g,text/plain" hidden />
          </div>
        </header>

        <aside id="sidebar" class="sidebar">
          <div class="section">
            <div class="section-title">
              <span data-i18n="secStructure"></span>
            </div>
            <label class="toggle-row">
              <span data-i18n="showAllStructures"></span>
              <input id="showAllChk" type="checkbox" />
            </label>
            <p class="hint-text" data-i18n="showAllStructuresHint"></p>
          </div>

          <div class="section">
            <div class="section-title"><span data-i18n="secMaterial"></span></div>
            <div id="materialBtns" class="seg-grid">
              ${Object.keys(no).map(e=>`<button class="seg-btn ${e==="translucent_pla"?"seg-btn-wide ":""}${e===this.settings.materialPreset?"active":""}" data-mat="${e}" data-i18n="${wl[e]}" type="button"></button>`).join("")}
            </div>
            <div class="td-box">
              <div class="slider-head">
                <span data-i18n="tdTitle"></span>
                <strong id="tdModeLabel"></strong>
              </div>
              <div id="tdModeBtns" class="td-presets">
                <button class="chip-btn" data-tdmode="off" data-i18n="tdBtnOff" type="button"></button>
                <button class="chip-btn active" data-tdmode="normal_pla" data-i18n="tdBtnNormal" type="button"></button>
                <button class="chip-btn" data-tdmode="translucent_pla" data-i18n="tdBtnTranslucent" type="button"></button>
              </div>
              <details class="td-details">
                <summary data-i18n="tdFineTuneSummary"></summary>
                <div id="tdFilamentList" class="td-filament-list"></div>
              </details>
              <p class="hint-text" data-i18n="tdHint"></p>
            </div>
          </div>

          <div class="section">
            <div class="section-title"><span data-i18n="secDefects"></span></div>
            <label class="toggle-row">
              <span data-i18n="microJitter"></span>
              <input id="microJitterChk" type="checkbox" checked />
            </label>
            <label class="toggle-row">
              <span data-i18n="zSeam"></span>
              <input id="zSeamChk" type="checkbox" checked />
            </label>
            <label class="toggle-row">
              <span data-i18n="gtaoOnRender"></span>
              <input id="gtaoChk" type="checkbox" checked />
            </label>
            <div class="slider-row">
              <div class="slider-head">
                <span data-i18n="flowGloss"></span>
                <strong id="flowGlossVal">${Math.round(this.settings.flowGlossStrength*100)}%</strong>
              </div>
              <input id="flowGlossSlider" type="range" min="0" max="100" value="${Math.round(this.settings.flowGlossStrength*100)}" />
            </div>
            <div class="slider-row">
              <div class="slider-head">
                <span data-i18n="grooveAo"></span>
                <strong id="grooveAoVal">${Math.round(this.settings.grooveAoStrength*100)}%</strong>
              </div>
              <input id="grooveAoSlider" type="range" min="0" max="100" value="${Math.round(this.settings.grooveAoStrength*100)}" />
            </div>
          </div>

          <div class="section">
            <div class="section-title"><span data-i18n="secHdri"></span></div>
            <div id="hdriBtns" class="seg-grid seg-grid-3">
              ${["studio","daylight","warm"].map(e=>`<button class="seg-btn ${e===this.settings.hdriPreset?"active":""}" data-hdri="${e}" data-i18n="${Al[e]}" type="button"></button>`).join("")}
            </div>
            <div class="slider-row">
              <div class="slider-head">
                <span data-i18n="hdriRotation"></span>
                <strong id="hdriRotVal">${this.settings.hdriRotationDeg}°</strong>
              </div>
              <input id="hdriRotSlider" type="range" min="0" max="360" value="${this.settings.hdriRotationDeg}" />
            </div>
            <label class="toggle-row">
              <span data-i18n="showHdriBg"></span>
              <input id="hdriBgChk" type="checkbox" />
            </label>
            <label class="toggle-row">
              <span data-i18n="liveRealisticPreview"></span>
              <input id="livePhotoChk" type="checkbox" />
            </label>
            <div id="fallbackWarn" class="warn-pill" style="display:none" data-i18n="hdriFallbackWarn"></div>
          </div>

          <div class="section">
            <div class="section-title"><span data-i18n="secKeyLight"></span></div>
            <div class="slider-row">
              <div class="slider-head">
                <span data-i18n="keyLightAzimuth"></span>
                <strong id="azVal">${this.settings.keyLightAzimuthDeg}°</strong>
              </div>
              <input id="azSlider" type="range" min="0" max="360" value="${this.settings.keyLightAzimuthDeg}" />
            </div>
            <div class="slider-row">
              <div class="slider-head">
                <span data-i18n="keyLightElevation"></span>
                <strong id="elVal">${this.settings.keyLightElevationDeg}°</strong>
              </div>
              <input id="elSlider" type="range" min="10" max="75" value="${this.settings.keyLightElevationDeg}" />
            </div>
          </div>

          <div class="section">
            <div class="section-title"><span data-i18n="secViewing"></span></div>
            <div id="viewBtns" class="seg-grid seg-grid-4">
              ${["free","30cm","50cm","1m"].map(e=>`<button class="seg-btn ${e===this.settings.viewingDistance?"active":""}" data-view="${e}" type="button">${this.viewLabel(e)}</button>`).join("")}
            </div>
            <div class="ppi-row">
              <span class="hint-text" data-i18n="screenPpi"></span>
              <div class="ppi-presets">
                <button class="chip-btn" data-ppi="96" type="button">96</button>
                <button class="chip-btn active" data-ppi="110" type="button">110</button>
                <button class="chip-btn" data-ppi="163" type="button">163</button>
                <button class="chip-btn" data-ppi="220" type="button">220</button>
              </div>
              <input id="ppiInput" class="ppi-input" type="number" min="60" max="400" value="${this.settings.ppi}" />
            </div>
          </div>

          <div class="section">
            <button id="renderBtn" class="btn btn-primary render-cta" type="button"></button>
            <p class="hint-text" data-i18n="renderHint"></p>
          </div>
        </aside>

        <div id="hud" class="hud"></div>

        <div id="loadingPill" class="loading-pill">
          <span id="loadingText"></span>
        </div>

        <div id="errorToast" class="error-toast" role="alert"></div>

        <div id="emptyState" class="empty-state">
          <div class="empty-card">
            <h2 data-i18n="emptyTitle"></h2>
            <p data-i18n="emptySubtitle"></p>
          </div>
        </div>

        <div id="dropOverlay" class="drop-overlay">
          <div class="drop-box">
            <h2 data-i18n="dropTitle"></h2>
            <p data-i18n="dropSubtitle"></p>
          </div>
        </div>

        <div id="modalBackdrop" class="modal-backdrop">
          <div class="modal">
            <div class="modal-head">
              <div>
                <div class="modal-title" data-i18n="modalTitle"></div>
                <div id="modalMeta" class="modal-meta"></div>
              </div>
              <div class="modal-actions">
                <button id="pureToggleBtn" class="btn" type="button"></button>
                <button id="downloadPngBtn" class="btn btn-primary" type="button" data-i18n="exportPngBtn"></button>
                <button id="closeModalBtn" class="btn" type="button" data-i18n="closeBtn"></button>
              </div>
            </div>
            <div id="compareStage" class="compare-stage">
              <div id="compareWrap" class="compare-wrap">
                <img id="compareAfterImg" data-i18n-alt="altAfterView" alt="" />
                <div id="compareBeforeWrap" class="compare-before">
                  <img id="compareBeforeImg" data-i18n-alt="altBeforeView" alt="" />
                </div>
                <div id="compareDivider" class="compare-divider" style="left: 50%">
                  <div class="compare-handle">⇄</div>
                </div>
                <div id="compareLeftBadge" class="compare-badge left" data-i18n="badgeBefore"></div>
                <div class="compare-badge right" data-i18n="badgeAfter"></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    `,this.filePillText=this.root.querySelector("#fileNameText"),this.swatchesEl=this.root.querySelector("#swatches"),this.hudEl=this.root.querySelector("#hud"),this.loadingPill=this.root.querySelector("#loadingPill"),this.loadingText=this.root.querySelector("#loadingText"),this.errorToast=this.root.querySelector("#errorToast"),this.emptyStateEl=this.root.querySelector("#emptyState"),this.togglePanelBtn=this.root.querySelector("#togglePanelBtn"),this.renderBtn=this.root.querySelector("#renderBtn"),this.fallbackWarnEl=this.root.querySelector("#fallbackWarn"),this.dropOverlay=this.root.querySelector("#dropOverlay"),this.fileInput=this.root.querySelector("#fileInput"),this.modalBackdrop=this.root.querySelector("#modalBackdrop"),this.modalMeta=this.root.querySelector("#modalMeta"),this.compareWrap=this.root.querySelector("#compareWrap"),this.compareBeforeWrap=this.root.querySelector("#compareBeforeWrap"),this.compareBeforeImg=this.root.querySelector("#compareBeforeImg"),this.compareAfterImg=this.root.querySelector("#compareAfterImg"),this.compareDivider=this.root.querySelector("#compareDivider"),this.compareLeftBadge=this.root.querySelector("#compareLeftBadge"),this.pureToggleBtn=this.root.querySelector("#pureToggleBtn"),this.tdFilamentList=this.root.querySelector("#tdFilamentList")}bindEvents(){const e=this.root.querySelector("#sidebar");this.togglePanelBtn.addEventListener("click",()=>{this.sidebarCollapsed=!this.sidebarCollapsed,e.classList.toggle("collapsed",this.sidebarCollapsed),this.togglePanelBtn.textContent=this.sidebarCollapsed?this.tr("showPanel"):this.tr("hidePanel")}),this.root.querySelector("#sampleBtn").addEventListener("click",()=>this.loadSampleModel()),this.root.querySelector("#openFileBtn").addEventListener("click",()=>this.fileInput.click()),this.root.querySelector("#resetCamBtn").addEventListener("click",()=>this.sceneCtrl.resetCamera()),this.fileInput.addEventListener("change",()=>{const E=this.fileInput.files?.[0];E&&this.loadFile(E),this.fileInput.value=""});let t=0;const i={signal:this.windowAbortCtrl.signal};window.addEventListener("dragenter",E=>{E.preventDefault(),t++,this.dropOverlay.classList.add("visible")},i),window.addEventListener("dragover",E=>E.preventDefault(),i),window.addEventListener("dragleave",()=>{t=Math.max(0,t-1),t===0&&this.dropOverlay.classList.remove("visible")},i),window.addEventListener("drop",E=>{E.preventDefault(),t=0,this.dropOverlay.classList.remove("visible");const L=E.dataTransfer?.files?.[0];L&&this.loadFile(L)},i);const r=this.root.querySelector("#showAllChk");r.addEventListener("change",()=>{this.applySettings({showAllStructures:r.checked})});const s=E=>{const L=this.root.querySelector("#tdModeLabel");L.textContent=this.tr(Rl[E]),this.root.querySelectorAll("[data-tdmode]").forEach(N=>{N.classList.toggle("active",N.dataset.tdmode===E)})},a=E=>{const L=Us(this.defaultBaseTds,E);s(E),this.settings={...this.settings,tdMode:E,filamentTds:L},this.renderTdFilamentSliders(),this.sceneCtrl.updateSettings({tdMode:E,filamentTds:L})};this.root.querySelector("#materialBtns").addEventListener("click",E=>{const L=E.target.closest("[data-mat]");if(!L)return;const N=L.dataset.mat;this.setActiveBtn("#materialBtns",L);let T=N==="translucent_pla"||N==="petg"?"translucent_pla":"normal_pla";const I=Us(this.defaultBaseTds,T);s(T),this.settings={...this.settings,materialPreset:N,tdMode:T,filamentTds:I},this.renderTdFilamentSliders(),this.sceneCtrl.updateSettings({materialPreset:N,tdMode:T,filamentTds:I})}),this.root.querySelector("#tdModeBtns").addEventListener("click",E=>{const L=E.target.closest("[data-tdmode]");if(!L)return;const N=L.dataset.tdmode;a(N)}),this.tdFilamentList.addEventListener("input",E=>{const L=E.target.closest("[data-fil-td]");if(!L)return;const N=Number(L.dataset.filTd),T=Number(L.value),I=[...this.settings.filamentTds];I[N]=T;const O=this.tdFilamentList.querySelector(`[data-fil-val="${N}"]`);O&&(O.textContent=`${T.toFixed(1)} mm`),s("custom"),this.applySettings({tdMode:"custom",filamentTds:I})});const o=this.root.querySelector("#microJitterChk");o.addEventListener("change",()=>{this.applySettings({enableMicroJitter:o.checked})});const c=this.root.querySelector("#zSeamChk");c.addEventListener("change",()=>{this.applySettings({enableZSeam:c.checked})});const l=this.root.querySelector("#gtaoChk");l.addEventListener("change",()=>{this.applySettings({enableGtaoOnRender:l.checked})});const d=this.root.querySelector("#flowGlossSlider"),p=this.root.querySelector("#flowGlossVal");d.addEventListener("input",()=>{const E=Number(d.value);p.textContent=`${E}%`,this.applySettings({flowGlossStrength:E/100})});const h=this.root.querySelector("#grooveAoSlider"),u=this.root.querySelector("#grooveAoVal");h.addEventListener("input",()=>{const E=Number(h.value);u.textContent=`${E}%`,this.applySettings({grooveAoStrength:E/100})}),this.root.querySelector("#hdriBtns").addEventListener("click",E=>{const L=E.target.closest("[data-hdri]");if(!L)return;const N=L.dataset.hdri;this.setActiveBtn("#hdriBtns",L),this.applySettings({hdriPreset:N})});const _=this.root.querySelector("#hdriRotSlider"),S=this.root.querySelector("#hdriRotVal");_.addEventListener("input",()=>{const E=Number(_.value);S.textContent=`${E}°`,this.applySettings({hdriRotationDeg:E})});const m=this.root.querySelector("#hdriBgChk");m.addEventListener("change",()=>{this.applySettings({showHdriBackground:m.checked})});const f=this.root.querySelector("#livePhotoChk");f.addEventListener("change",()=>{this.applySettings({liveRealisticPreview:f.checked})});const y=this.root.querySelector("#azSlider"),C=this.root.querySelector("#azVal");y.addEventListener("input",()=>{const E=Number(y.value);C.textContent=`${E}°`,this.applySettings({keyLightAzimuthDeg:E})});const b=this.root.querySelector("#elSlider"),R=this.root.querySelector("#elVal");b.addEventListener("input",()=>{const E=Number(b.value);R.textContent=`${E}°`,this.applySettings({keyLightElevationDeg:E})}),this.root.querySelector("#viewBtns").addEventListener("click",E=>{const L=E.target.closest("[data-view]");if(!L)return;const N=L.dataset.view;this.setActiveBtn("#viewBtns",L),this.applySettings({viewingDistance:N})});const w=this.root.querySelector("#ppiInput"),g=E=>{this.root.querySelectorAll("[data-ppi]").forEach(L=>{L.classList.toggle("active",Number(L.dataset.ppi)===E)})};w.addEventListener("change",()=>{const E=Math.max(60,Math.min(400,Number(w.value)||110));w.value=String(E),g(E),this.applySettings({ppi:E})}),this.root.querySelector(".ppi-presets").addEventListener("click",E=>{const L=E.target.closest("[data-ppi]");if(!L)return;const N=Number(L.dataset.ppi);w.value=String(N),g(N),this.applySettings({ppi:N})}),this.renderBtn.addEventListener("click",()=>void this.handleRenderClick()),this.root.querySelector("#closeModalBtn").addEventListener("click",()=>{this.modalBackdrop.classList.remove("open")}),this.modalBackdrop.addEventListener("click",E=>{E.target===this.modalBackdrop&&this.modalBackdrop.classList.remove("open")}),this.pureToggleBtn.addEventListener("click",()=>{this.pureResultMode=!this.pureResultMode,this.pureToggleBtn.textContent=this.pureResultMode?this.tr("splitCompareBtn"):this.tr("pureResultBtn"),this.updateCompareSplit(this.pureResultMode?0:this.compareSplitPct)}),this.root.querySelector("#downloadPngBtn").addEventListener("click",()=>{if(!this.currentResult)return;const E=document.createElement("a");E.href=this.currentResult.afterDataUrl,E.download=`grender-${this.currentResult.hdriPreset}-${this.currentResult.materialPreset}-${this.currentResult.viewing.preset}.png`,E.click()});let x=!1;const D=E=>{const L=this.compareWrap.getBoundingClientRect();if(L.width<=0)return;const N=Math.max(0,Math.min(100,(E-L.left)/L.width*100));this.compareSplitPct=N,this.pureResultMode&&(this.pureResultMode=!1,this.pureToggleBtn.textContent=this.tr("pureResultBtn")),this.updateCompareSplit(N)};this.root.querySelector("#compareStage").addEventListener("pointerdown",E=>{x=!0,D(E.clientX)}),window.addEventListener("pointermove",E=>{x&&D(E.clientX)},{signal:this.windowAbortCtrl.signal}),window.addEventListener("pointerup",()=>{x=!1},{signal:this.windowAbortCtrl.signal})}setActiveBtn(e,t){this.root.querySelectorAll(`${e} .seg-btn`).forEach(i=>i.classList.remove("active")),t.classList.add("active")}renderTdFilamentSliders(){this.tdFilamentList.innerHTML=this.currentFilamentColors.map((e,t)=>{const i=this.settings.filamentTds[t]??0;return`
          <div class="td-fil-item">
            <div class="td-fil-head">
              <span class="td-fil-name">
                <span class="swatch" style="background:${e}"></span>
                <span>T${t} (${e})</span>
              </span>
              <span class="td-fil-val" data-fil-val="${t}">${i.toFixed(1)} mm</span>
            </div>
            <input type="range" min="0" max="4.0" step="0.1" value="${i}" data-fil-td="${t}" />
          </div>
        `}).join("")}applySettings(e){this.settings={...this.settings,...e},this.sceneCtrl.updateSettings(e)}setLoading(e,t){this.loadingText.textContent=t??this.tr("loadingParsing"),this.loadingPill.classList.toggle("visible",e)}applyLocale(e){this.locale=ro(e),document.documentElement.lang=bc(this.locale),document.title=this.tr("pageTitle"),this.root.querySelectorAll("[data-i18n]").forEach(r=>{const s=r.dataset.i18n;s&&(r.textContent=this.tr(s))}),this.root.querySelectorAll("[data-i18n-title]").forEach(r=>{const s=r.dataset.i18nTitle;s&&(r.title=this.tr(s))}),this.root.querySelectorAll("[data-i18n-alt]").forEach(r=>{const s=r.dataset.i18nAlt;s&&(r.alt=this.tr(s))});const t=this.root.querySelector('[data-view="free"]');t&&(t.textContent=this.tr("view_free")),this.togglePanelBtn.textContent=this.sidebarCollapsed?this.tr("showPanel"):this.tr("hidePanel"),this.renderBtn.textContent=this.isRendering?this.tr("renderingCta"):this.tr("renderCta"),this.pureToggleBtn.textContent=this.pureResultMode?this.tr("splitCompareBtn"):this.tr("pureResultBtn");const i=this.root.querySelector("#tdModeLabel");i&&(i.textContent=this.tr(Rl[this.settings.tdMode])),this.currentFileName?this.filePillText.textContent=`${this.currentFileName} (${this.tr("layersSuffix",{count:this.currentLayerCount})})`:this.isLoadingModel?this.filePillText.textContent=this.tr("loadingGcode"):this.filePillText.textContent=this.tr("noModel"),this.lastStats?this.updateHud(this.lastStats):this.renderEmptyHud(),this.currentResult&&this.modalBackdrop.classList.contains("open")&&this.updateModalMetaText(this.currentResult)}renderEmptyHud(){this.hudEl.innerHTML=`
      <div class="hud-row"><span>${this.tr("hudDimensions")}</span><strong>--</strong></div>
      <div class="hud-row"><span>${this.tr("hudSegments")}</span><strong>--</strong></div>
      <div class="hud-row"><span>${this.tr("hudTriangles")}</span><strong>--</strong></div>
      <div class="hud-row"><span>${this.tr("hudParseBuild")}</span><strong>--</strong></div>
      <div class="hud-row"><span>${this.tr("hudViewFov")}</span><strong>--</strong></div>
    `}showError(e){this.errorToast.textContent=e,this.errorToast.classList.add("visible"),this.errorToastTimer!==null&&window.clearTimeout(this.errorToastTimer),this.errorToastTimer=window.setTimeout(()=>{this.errorToast.classList.remove("visible"),this.errorToastTimer=null},6e3)}setEmptyState(e){this.emptyStateEl.classList.toggle("visible",e),this.renderBtn.disabled=e}enterEmptyState(){this.pendingMeta=null,this.currentFilamentColors=[],this.defaultBaseTds=[],this.currentFileName="",this.currentLayerCount=0,this.lastStats=null,this.isLoadingModel=!1,this.filePillText.textContent=this.tr("noModel"),this.swatchesEl.innerHTML="",this.tdFilamentList.innerHTML="",this.renderEmptyHud(),this.sceneCtrl.clearModel(),this.setEmptyState(!0)}resolvePendingParse(){this.pendingParseResolve?.(),this.pendingParseResolve=null,this.pendingParseReject=null}rejectPendingParse(e){this.pendingParseReject?.(e),this.pendingParseResolve=null,this.pendingParseReject=null}registerBridge(){window.GRenderBridge={load:(e,t)=>this.loadFromUrls(e,t),clear:()=>this.clearScene(),setActive:e=>{this.disposed||this.sceneCtrl.setActive(!!e)},setLanguage:e=>{this.disposed||this.applyLocale(e)},dispose:()=>this.dispose()}}clearScene(){this.disposed||(this.loadSeq++,this.parseRequestId++,this.fetchAbortCtrl?.abort(),this.fetchAbortCtrl=null,this.setLoading(!1),this.rejectPendingParse(new Error("Cancelled")),this.enterEmptyState())}async fetchMetaSafely(e,t){if(!e)return null;try{const i=await fetch(El(e),{cache:"no-store",signal:t});if(!i.ok)return null;const r=await i.json();return!r||typeof r!="object"?null:r}catch{return null}}async loadFromUrls(e,t){if(this.disposed)return;const i=++this.loadSeq;this.fetchAbortCtrl?.abort(),this.rejectPendingParse(new Error("Superseded by newer G-code load"));const r=new AbortController;this.fetchAbortCtrl=r,this.sceneCtrl.clearModel(),this.currentFileName="",this.currentLayerCount=0,this.lastStats=null,this.isLoadingModel=!0,this.setEmptyState(!1),this.filePillText.textContent=this.tr("loadingGcode"),this.swatchesEl.innerHTML="",this.setLoading(!0,this.tr("loadingReadingGcode"));try{const s=this.fetchMetaSafely(t,r.signal),a=await fetch(El(e),{cache:"no-store",signal:r.signal});if(!a.ok)throw new Error(`HTTP ${a.status} ${a.statusText}`);const o=a.headers.get("content-length"),c=o?Number(o):0;let l="";if(a.body&&typeof a.body.getReader=="function"){const h=a.body.getReader(),u=new TextDecoder("utf-8"),_=[];let S=0;for(;;){const{done:m,value:f}=await h.read();if(m)break;if(i!==this.loadSeq||this.disposed)return;if(f)if(S+=f.byteLength,_.push(u.decode(f,{stream:!0})),c>0){const y=Math.min(100,Math.round(S/c*100));this.setLoading(!0,this.tr("loadingReceivingPct",{pct:y}))}else{const y=(S/1048576).toFixed(1);this.setLoading(!0,this.tr("loadingReceivingMb",{mb:y}))}}_.push(u.decode()),l=_.join("")}else l=await a.text();if(i!==this.loadSeq||this.disposed)return;const d=await s;if(i!==this.loadSeq||this.disposed)return;d&&typeof d.language=="string"&&d.language.trim().length>0&&this.applyLocale(d.language),this.pendingMeta=d;const p=d&&typeof d.fileName=="string"&&d.fileName.trim().length>0?d.fileName.trim():"job.gcode";this.setLoading(!0,this.tr("loadingParsingFile",{file:p})),await new Promise((h,u)=>{this.pendingParseResolve=h,this.pendingParseReject=u,this.dispatchWorkerParse(l,p)})}catch(s){if(r.signal.aborted||i!==this.loadSeq||this.disposed)return;this.isLoadingModel=!1,this.setLoading(!1);const a=s instanceof Error?s.message:String(s);throw this.showError(this.tr("errLoadFailed",{error:a})),this.enterEmptyState(),s}}loadSampleModel(){this.pendingMeta=null,this.isLoadingModel=!0,this.filePillText.textContent=this.tr("generatingSample"),this.setEmptyState(!1),this.setLoading(!0,this.tr("loadingGeneratingSample"));const e=Jg();this.dispatchWorkerParse(e,"Sample_MultiColor_Tower_40mm.gcode")}async loadFile(e){this.pendingMeta=null,this.isLoadingModel=!0,this.setEmptyState(!1),this.setLoading(!0,this.tr("loadingReadingFile",{file:e.name}));const t=await e.text();this.setLoading(!0,this.tr("loadingParsingFile",{file:e.name})),this.dispatchWorkerParse(t,e.name)}dispatchWorkerParse(e,t){const r={id:++this.parseRequestId,text:e,fileName:t};this.worker.postMessage(r)}onParsed(e){const t=this.pendingMeta;if(this.pendingMeta=null,t){if(typeof t.fileName=="string"&&t.fileName.trim().length>0&&(e.fileName=t.fileName.trim()),Array.isArray(t.filamentColors)&&t.filamentColors.length>0){const a=[...e.filamentColors];t.filamentColors.forEach((o,c)=>{const l=i0(o);l&&(a[c]=l)}),e.filamentColors=a}typeof t.layerHeight=="number"&&Number.isFinite(t.layerHeight)&&t.layerHeight>.02&&t.layerHeight<1.5&&(e.defaultLayerHeight>.02&&e.defaultLayerHeight<1.5||(e.defaultLayerHeight=t.layerHeight))}this.isLoadingModel=!1,this.currentFileName=e.fileName,this.currentLayerCount=e.layerCount,this.setEmptyState(!1),this.filePillText.textContent=`${e.fileName} (${this.tr("layersSuffix",{count:e.layerCount})})`,this.swatchesEl.innerHTML=e.filamentColors.slice(0,8).map(a=>`<span class="swatch" style="background:${a}" title="${a}"></span>`).join(""),this.currentFilamentColors=e.filamentColors;const i=Hg(e.filamentColors);t&&Array.isArray(t.filamentTds)&&t.filamentTds.forEach((a,o)=>{o<i.length&&typeof a=="number"&&Number.isFinite(a)&&a>0&&(i[o]=Math.max(.1,Math.min(4,+a.toFixed(2))))}),this.defaultBaseTds=i;const r=this.settings.tdMode==="off"?"off":this.settings.tdMode==="translucent_pla"?"translucent_pla":"normal_pla",s=Us(this.defaultBaseTds,r);this.settings={...this.settings,tdMode:r,filamentTds:s},this.renderTdFilamentSliders(),this.sceneCtrl.updateSettings({tdMode:r,filamentTds:s}),this.sceneCtrl.setParsedData(e)}dispose(){this.disposed||(this.disposed=!0,this.fetchAbortCtrl?.abort(),this.fetchAbortCtrl=null,this.windowAbortCtrl.abort(),this.errorToastTimer!==null&&(window.clearTimeout(this.errorToastTimer),this.errorToastTimer=null),this.rejectPendingParse(new Error("Disposed")),this.worker.terminate(),this.sceneCtrl.dispose())}updateHud(e){this.lastStats=e;const t=e.viewing.preset==="free"?this.tr("hudFreeView",{dist:e.viewing.distanceMm,fov:e.viewing.fovDeg}):this.tr("hudPresetView",{preset:this.viewLabel(e.viewing.preset),fov:e.viewing.fovDeg,coverage:e.viewing.apparentCoveragePct});this.hudEl.innerHTML=`
      <div class="hud-row"><span>${this.tr("hudDimensions")}</span><strong>${e.sizeXMm} × ${e.sizeZMm} × ${e.sizeYMm}</strong></div>
      <div class="hud-row"><span>${this.tr("hudSegments")}</span><strong>${e.visibleSegments.toLocaleString()} / ${e.totalSegments.toLocaleString()}</strong></div>
      <div class="hud-row"><span>${this.tr("hudTriangles")}</span><strong>${e.triangleCount.toLocaleString()}</strong></div>
      <div class="hud-row"><span>${this.tr("hudParseBuild")}</span><strong>${e.parseTimeMs} ms / ${e.buildTimeMs} ms</strong></div>
      <div class="hud-row"><span>${this.tr("hudViewFov")}</span><strong>${t}</strong></div>
    `,this.fallbackWarnEl.style.display=e.hdriFallbackActive?"block":"none"}async handleRenderClick(){this.isRendering=!0,this.renderBtn.disabled=!0,this.renderBtn.textContent=this.tr("renderingCta"),this.setLoading(!0,this.tr("loadingRendering"));try{const e=await this.sceneCtrl.renderSupersampledComparison();this.currentResult=e,this.showComparisonModal(e)}catch(e){console.error("Render failed:",e),this.showError(this.tr("errRenderFailed",{error:e instanceof Error?e.message:String(e)}))}finally{this.isRendering=!1,this.renderBtn.disabled=!1,this.renderBtn.textContent=this.tr("renderCta"),this.setLoading(!1)}}updateModalMetaText(e){const t=e.viewing.preset==="free"?this.tr("modalViewFree",{dist:e.viewing.distanceMm}):this.tr("modalViewPreset",{preset:this.viewLabel(e.viewing.preset),ppi:this.settings.ppi,fov:e.viewing.fovDeg}),i=e.tdMode==="off"||!e.tdSummary?this.tr("tdOffSummary"):e.tdSummary,r=this.tr(wl[e.materialPreset]),s=this.tr(Al[e.hdriPreset]),a=e.usedFallbackHdri?this.tr("roomEnvFallbackTag"):"",o=this.tr("modalRenderStats",{ssW:e.supersampleWidth,ssH:e.supersampleHeight,w:e.width,h:e.height,ms:e.renderTimeMs});this.modalMeta.textContent=`${s}${a} · AgX${e.usedGtao?"+GTAO":""} · ${r} (${i}) · ${t} · ${o}`}showComparisonModal(e){this.compareAfterImg.src=e.afterDataUrl,this.compareBeforeImg.src=e.beforeDataUrl,this.compareSplitPct=50,this.pureResultMode=!1,this.pureToggleBtn.textContent=this.tr("pureResultBtn"),this.updateCompareSplit(50),this.updateModalMetaText(e),this.modalBackdrop.classList.add("open")}updateCompareSplit(e){const t=Math.max(0,Math.min(100,e));this.compareBeforeWrap.style.clipPath=`inset(0 ${100-t}% 0 0)`,this.compareDivider.style.left=`${t}%`,this.compareDivider.style.display=t<=.5||t>=99.5?"none":"block",this.compareLeftBadge.style.display=t<8?"none":"block"}}const Gs=document.querySelector("#app"),qr=ro(new URLSearchParams(window.location.search).get("lang")),Pl=t0(qr);if(!Pl.ok)Tl(Gs,qr,Pl.reason);else try{new s0(Gs,qr)}catch(n){Tl(Gs,qr,n instanceof Error?n.message:String(n))}

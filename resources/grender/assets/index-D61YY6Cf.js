(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))i(s);new MutationObserver(s=>{for(const r of s)if(r.type==="childList")for(const a of r.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&i(a)}).observe(document,{childList:!0,subtree:!0});function t(s){const r={};return s.integrity&&(r.integrity=s.integrity),s.referrerPolicy&&(r.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?r.credentials="include":s.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function i(s){if(s.ep)return;s.ep=!0;const r=t(s);fetch(s.href,r)}})();/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Ga="187",Rn={ROTATE:0,DOLLY:1,PAN:2},En={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},Jc=0,yo=1,Qc=2,es=1,ed=2,jn=3,sn=0,Vt=1,Ai=2,zt=0,ts=1,wo=2,To=3,Eo=4,ql=5,vi=100,td=101,id=102,nd=103,sd=104,Jn=200,rd=201,ad=202,od=203,Yl=204,Kl=205,jr=206,ld=207,Jr=208,cd=209,dd=210,hd=211,ud=212,fd=213,pd=214,Qr=0,ea=1,ta=2,as=3,ia=4,na=5,sa=6,ra=7,ka=0,md=1,gd=2,Li=0,za=1,Va=2,Ha=3,Wa=4,Xa=5,qa=6,fr=7,Zl=300,Ln=301,os=302,Js=303,_r=304,rn=1e3,ci=1001,aa=1002,wt=1003,vd=1004,Ss=1005,Tt=1006,Sr=1007,Pi=1008,qt=1009,$l=1010,jl=1011,ls=1012,Ya=1013,_i=1014,jt=1015,Ft=1016,Ka=1017,Za=1018,an=1020,Jl=35902,Ql=35899,ec=1021,tc=1022,di=1023,Wi=1026,Ci=1027,$a=1028,ja=1029,on=1030,Ja=1031,Qa=1033,Qs=33776,er=33777,tr=33778,ir=33779,oa=35840,la=35841,ca=35842,da=35843,ha=36196,ua=37492,fa=37496,pa=37488,ma=37489,ar=37490,ga=37491,va=37808,_a=37809,Sa=37810,Ma=37811,xa=37812,ba=37813,ya=37814,wa=37815,Ta=37816,Ea=37817,Aa=37818,Ra=37819,Pa=37820,Ca=37821,La=36492,Da=36494,Fa=36495,Ia=36283,Na=36284,or=36285,Ua=36286,_d=3200,cs=0,Sd=1,zi="",Xt="srgb",ds="srgb-linear",lr="linear",dt="srgb",Mr=7680,Md=519,xd=512,bd=513,yd=514,ic=515,wd=516,Td=517,nc=518,sc=519,Ed=35044,Ao="300 es",hi=2e3,hs=2001;function Ad(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function cr(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Rd(){const n=cr("canvas");return n.style.display="block",n}const Ro={};function Po(...n){const e="THREE."+n.shift();console.log(e,...n)}function rc(n){const e=n[0];if(typeof e=="string"&&e.startsWith("TSL:")){const t=n[1];t&&t.isStackTrace?n[0]+=" "+t.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function Ue(...n){n=rc(n);const e="THREE."+n.shift();{const t=n[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...n)}}function ot(...n){n=rc(n);const e="THREE."+n.shift();{const t=n[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...n)}}function Pn(...n){const e=n.join(" ");e in Ro||(Ro[e]=!0,Ue(...n))}function Pd(n,e,t){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:i()}}setTimeout(r,t)})}const Cd={[Qr]:Qr,[ta]:sa,[ia]:ia,[as]:na,[ea]:ea,[sa]:ta,[ra]:ra,[na]:as};class Xi{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){const i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){const i=this._listeners;if(i===void 0)return;const s=i[e];if(s!==void 0){const r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){const t=this._listeners;if(t===void 0)return;const i=t[e.type];if(i!==void 0){e.target=this;const s=i.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}}const Ut=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let Co=1234567;const is=Math.PI/180,us=180/Math.PI;function In(){const n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Ut[n&255]+Ut[n>>8&255]+Ut[n>>16&255]+Ut[n>>24&255]+"-"+Ut[e&255]+Ut[e>>8&255]+"-"+Ut[e>>16&15|64]+Ut[e>>24&255]+"-"+Ut[t&63|128]+Ut[t>>8&255]+"-"+Ut[t>>16&255]+Ut[t>>24&255]+Ut[i&255]+Ut[i>>8&255]+Ut[i>>16&255]+Ut[i>>24&255]).toLowerCase()}function je(n,e,t){return Math.max(e,Math.min(t,n))}function eo(n,e){return(n%e+e)%e}function Ld(n,e,t,i,s){return i+(n-e)*(s-i)/(t-e)}function Dd(n,e,t){return n!==e?(t-n)/(e-n):0}function ns(n,e,t){return(1-t)*n+t*e}function Fd(n,e,t,i){return ns(n,e,1-Math.exp(-t*i))}function Id(n,e=1){return e-Math.abs(eo(n,e*2)-e)}function Nd(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*(3-2*n))}function Ud(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*n*(n*(n*6-15)+10))}function Od(n,e){return n+Math.floor(Math.random()*(e-n+1))}function Bd(n,e){return n+Math.random()*(e-n)}function Gd(n){return n*(.5-Math.random())}function kd(n){n!==void 0&&(Co=n);let e=Co+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function zd(n){return n*is}function Vd(n){return n*us}function Hd(n){return n>0&&Number.isInteger(n)&&2**Math.round(Math.log2(n))===n}function Wd(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function ac(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function Xd(n,e,t,i,s){const r=Math.cos,a=Math.sin,o=r(t/2),c=a(t/2),l=r((e+i)/2),d=a((e+i)/2),f=r((e-i)/2),h=a((e-i)/2),u=r((i-e)/2),m=a((i-e)/2);switch(s){case"XYX":n.set(o*d,c*f,c*h,o*l);break;case"YZY":n.set(c*h,o*d,c*f,o*l);break;case"ZXZ":n.set(c*f,c*h,o*d,o*l);break;case"XZX":n.set(o*d,c*m,c*u,o*l);break;case"YXY":n.set(c*u,o*d,c*m,o*l);break;case"ZYZ":n.set(c*m,c*u,o*d,o*l);break;default:Ue("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function to(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function oc(n,e){if(e.constructor===Float32Array)return n;const t=to(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/t,-1)}function lc(n,e){if(e.constructor===Float32Array)return n;const t=to(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*t)}const Wt={DEG2RAD:is,RAD2DEG:us,generateUUID:In,clamp:je,euclideanModulo:eo,mapLinear:Ld,inverseLerp:Dd,lerp:ns,damp:Fd,pingpong:Id,smoothstep:Nd,smootherstep:Ud,randInt:Od,randFloat:Bd,randFloatSpread:Gd,seededRandom:kd,degToRad:zd,radToDeg:Vd,isPowerOfTwo:Hd,ceilPowerOfTwo:Wd,floorPowerOfTwo:ac,setQuaternionFromProperEuler:Xd,normalize:lc,denormalize:oc};class Oe{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,i=this.y,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6],this.y=s[1]*t+s[4]*i+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=je(this.x,e.x,t.x),this.y=je(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=je(this.x,e,t),this.y=je(this.y,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(je(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(je(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const i=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*i-a*s+e.x,this.y=r*s+a*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class ui{constructor(e=0,t=0,i=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=s}static slerpFlat(e,t,i,s,r,a,o){let c=i[s+0],l=i[s+1],d=i[s+2],f=i[s+3],h=r[a+0],u=r[a+1],m=r[a+2],M=r[a+3];if(f!==M||c!==h||l!==u||d!==m){let g=c*h+l*u+d*m+f*M;g<0&&(h=-h,u=-u,m=-m,M=-M,g=-g);let p=1-o;if(g<.9995){const S=Math.acos(g),T=Math.sin(S);p=Math.sin(p*S)/T,o=Math.sin(o*S)/T,c=c*p+h*o,l=l*p+u*o,d=d*p+m*o,f=f*p+M*o}else{c=c*p+h*o,l=l*p+u*o,d=d*p+m*o,f=f*p+M*o;const S=1/Math.sqrt(c*c+l*l+d*d+f*f);c*=S,l*=S,d*=S,f*=S}}e[t]=c,e[t+1]=l,e[t+2]=d,e[t+3]=f}static multiplyQuaternionsFlat(e,t,i,s,r,a){const o=i[s],c=i[s+1],l=i[s+2],d=i[s+3],f=r[a],h=r[a+1],u=r[a+2],m=r[a+3];return e[t]=o*m+d*f+c*u-l*h,e[t+1]=c*m+d*h+l*f-o*u,e[t+2]=l*m+d*u+o*h-c*f,e[t+3]=d*m-o*f-c*h-l*u,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,s){return this._x=e,this._y=t,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const i=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,c=Math.sin,l=o(i/2),d=o(s/2),f=o(r/2),h=c(i/2),u=c(s/2),m=c(r/2);switch(a){case"XYZ":this._x=h*d*f+l*u*m,this._y=l*u*f-h*d*m,this._z=l*d*m+h*u*f,this._w=l*d*f-h*u*m;break;case"YXZ":this._x=h*d*f+l*u*m,this._y=l*u*f-h*d*m,this._z=l*d*m-h*u*f,this._w=l*d*f+h*u*m;break;case"ZXY":this._x=h*d*f-l*u*m,this._y=l*u*f+h*d*m,this._z=l*d*m+h*u*f,this._w=l*d*f-h*u*m;break;case"ZYX":this._x=h*d*f-l*u*m,this._y=l*u*f+h*d*m,this._z=l*d*m-h*u*f,this._w=l*d*f+h*u*m;break;case"YZX":this._x=h*d*f+l*u*m,this._y=l*u*f+h*d*m,this._z=l*d*m-h*u*f,this._w=l*d*f-h*u*m;break;case"XZY":this._x=h*d*f-l*u*m,this._y=l*u*f-h*d*m,this._z=l*d*m+h*u*f,this._w=l*d*f+h*u*m;break;default:Ue("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const i=t/2,s=Math.sin(i);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,i=t[0],s=t[4],r=t[8],a=t[1],o=t[5],c=t[9],l=t[2],d=t[6],f=t[10],h=i+o+f;if(h>0){const u=.5/Math.sqrt(h+1);this._w=.25/u,this._x=(d-c)*u,this._y=(r-l)*u,this._z=(a-s)*u}else if(i>o&&i>f){const u=2*Math.sqrt(1+i-o-f);this._w=(d-c)/u,this._x=.25*u,this._y=(s+a)/u,this._z=(r+l)/u}else if(o>f){const u=2*Math.sqrt(1+o-i-f);this._w=(r-l)/u,this._x=(s+a)/u,this._y=.25*u,this._z=(c+d)/u}else{const u=2*Math.sqrt(1+f-i-o);this._w=(a-s)/u,this._x=(r+l)/u,this._y=(c+d)/u,this._z=.25*u}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(je(this.dot(e),-1,1)))}rotateTowards(e,t){const i=this.angleTo(e);if(i===0)return this;const s=Math.min(1,t/i);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const i=e._x,s=e._y,r=e._z,a=e._w,o=t._x,c=t._y,l=t._z,d=t._w;return this._x=i*d+a*o+s*l-r*c,this._y=s*d+a*c+r*o-i*l,this._z=r*d+a*l+i*c-s*o,this._w=a*d-i*o-s*c-r*l,this._onChangeCallback(),this}slerp(e,t){let i=e._x,s=e._y,r=e._z,a=e._w,o=this.dot(e);o<0&&(i=-i,s=-s,r=-r,a=-a,o=-o);let c=1-t;if(o<.9995){const l=Math.acos(o),d=Math.sin(l);c=Math.sin(c*l)/d,t=Math.sin(t*l)/d,this._x=this._x*c+i*t,this._y=this._y*c+s*t,this._z=this._z*c+r*t,this._w=this._w*c+a*t,this._onChangeCallback()}else this._x=this._x*c+i*t,this._y=this._y*c+s*t,this._z=this._z*c+r*t,this._w=this._w*c+a*t,this.normalize();return this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class W{static{this.prototype.isVector3=!0}constructor(e=0,t=0,i=0){this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Lo.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Lo.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6]*s,this.y=r[1]*t+r[4]*i+r[7]*s,this.z=r[2]*t+r[5]*i+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,i=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*i+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*i+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*i+r[10]*s+r[14])*a,this}applyQuaternion(e){const t=this.x,i=this.y,s=this.z,r=e.x,a=e.y,o=e.z,c=e.w,l=2*(a*s-o*i),d=2*(o*t-r*s),f=2*(r*i-a*t);return this.x=t+c*l+a*f-o*d,this.y=i+c*d+o*l-r*f,this.z=s+c*f+r*d-a*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*s,this.y=r[1]*t+r[5]*i+r[9]*s,this.z=r[2]*t+r[6]*i+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=je(this.x,e.x,t.x),this.y=je(this.y,e.y,t.y),this.z=je(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=je(this.x,e,t),this.y=je(this.y,e,t),this.z=je(this.z,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(je(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const i=e.x,s=e.y,r=e.z,a=t.x,o=t.y,c=t.z;return this.x=s*c-r*o,this.y=r*a-i*c,this.z=i*o-s*a,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return xr.copy(this).projectOnVector(e),this.sub(xr)}reflect(e){return this.sub(xr.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(je(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y,s=this.z-e.z;return t*t+i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){const s=Math.sin(t)*e;return this.x=s*Math.sin(i),this.y=Math.cos(t)*e,this.z=s*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const xr=new W,Lo=new ui;class We{static{this.prototype.isMatrix3=!0}constructor(e,t,i,s,r,a,o,c,l){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,a,o,c,l)}set(e,t,i,s,r,a,o,c,l){const d=this.elements;return d[0]=e,d[1]=s,d[2]=o,d[3]=t,d[4]=r,d[5]=c,d[6]=i,d[7]=a,d[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,s=t.elements,r=this.elements,a=i[0],o=i[3],c=i[6],l=i[1],d=i[4],f=i[7],h=i[2],u=i[5],m=i[8],M=s[0],g=s[3],p=s[6],S=s[1],T=s[4],x=s[7],R=s[2],w=s[5],v=s[8];return r[0]=a*M+o*S+c*R,r[3]=a*g+o*T+c*w,r[6]=a*p+o*x+c*v,r[1]=l*M+d*S+f*R,r[4]=l*g+d*T+f*w,r[7]=l*p+d*x+f*v,r[2]=h*M+u*S+m*R,r[5]=h*g+u*T+m*w,r[8]=h*p+u*x+m*v,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],d=e[8];return t*a*d-t*o*l-i*r*d+i*o*c+s*r*l-s*a*c}invert(){const e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],d=e[8],f=d*a-o*l,h=o*c-d*r,u=l*r-a*c,m=t*f+i*h+s*u;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);const M=1/m;return e[0]=f*M,e[1]=(s*l-d*i)*M,e[2]=(o*i-s*a)*M,e[3]=h*M,e[4]=(d*t-s*c)*M,e[5]=(s*r-o*t)*M,e[6]=u*M,e[7]=(i*c-l*t)*M,e[8]=(a*t-i*r)*M,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,s,r,a,o){const c=Math.cos(r),l=Math.sin(r);return this.set(i*c,i*l,-i*(c*a+l*o)+a+e,-s*l,s*c,-s*(-l*a+c*o)+o+t,0,0,1),this}scale(e,t){return Pn("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(br.makeScale(e,t)),this}rotate(e){return Pn("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(br.makeRotation(-e)),this}translate(e,t){return Pn("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(br.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,i=e.elements;for(let s=0;s<9;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const br=new We,Do=new We().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Fo=new We().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function qd(){const n={enabled:!0,workingColorSpace:ds,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===dt&&(s.r=Di(s.r),s.g=Di(s.g),s.b=Di(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===dt&&(s.r=Cn(s.r),s.g=Cn(s.g),s.b=Cn(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===zi?lr:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[ds]:{primaries:e,whitePoint:i,transfer:lr,toXYZ:Do,fromXYZ:Fo,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Xt},outputColorSpaceConfig:{drawingBufferColorSpace:Xt}},[Xt]:{primaries:e,whitePoint:i,transfer:dt,toXYZ:Do,fromXYZ:Fo,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Xt}}}),n}const tt=qd();function Di(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Cn(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}let un;class Yd{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{un===void 0&&(un=cr("canvas")),un.width=e.width,un.height=e.height;const s=un.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),i=un}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=cr("canvas");t.width=e.width,t.height=e.height;const i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);const s=i.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Di(r[a]/255)*255;return i.putImageData(s,0,0),t}else if(e.data){const t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(Di(t[i]/255)*255):t[i]=Di(t[i]);return{data:t,width:e.width,height:e.height}}else return Ue("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let Kd=0;class io{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Kd++}),this.uuid=In(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(yr(s[a].image)):r.push(yr(s[a]))}else r=yr(s);i.url=r}return t||(e.images[this.uuid]=i),i}}function yr(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Yd.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(Ue("Texture: Unable to serialize Texture."),{})}let Zd=0;const wr=new W;class Bt extends Xi{constructor(e=Bt.DEFAULT_IMAGE,t=Bt.DEFAULT_MAPPING,i=ci,s=ci,r=Tt,a=Pi,o=di,c=qt,l=Bt.DEFAULT_ANISOTROPY,d=zi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Zd++}),this.uuid=In(),this.name="",this.source=new io(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new Oe(0,0),this.repeat=new Oe(1,1),this.center=new Oe(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new We,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=d,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(wr).x}get height(){return this.source.getSize(wr).y}get depth(){return this.source.getSize(wr).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const t in e){const i=e[t];if(i===void 0){Ue(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}const s=this[t];if(s===void 0){Ue(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[t]=i}}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Zl)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case rn:e.x=e.x-Math.floor(e.x);break;case ci:e.x=e.x<0?0:1;break;case aa:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case rn:e.y=e.y-Math.floor(e.y);break;case ci:e.y=e.y<0?0:1;break;case aa:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}Bt.DEFAULT_IMAGE=null;Bt.DEFAULT_MAPPING=Zl;Bt.DEFAULT_ANISOTROPY=1;class St{static{this.prototype.isVector4=!0}constructor(e=0,t=0,i=0,s=1){this.x=e,this.y=t,this.z=i,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,s){return this.x=e,this.y=t,this.z=i,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,i=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*i+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*i+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*i+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*i+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,s,r;const c=e.elements,l=c[0],d=c[4],f=c[8],h=c[1],u=c[5],m=c[9],M=c[2],g=c[6],p=c[10];if(Math.abs(d-h)<.01&&Math.abs(f-M)<.01&&Math.abs(m-g)<.01){if(Math.abs(d+h)<.1&&Math.abs(f+M)<.1&&Math.abs(m+g)<.1&&Math.abs(l+u+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const T=(l+1)/2,x=(u+1)/2,R=(p+1)/2,w=(d+h)/4,v=(f+M)/4,b=(m+g)/4;return T>x&&T>R?T<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(T),s=w/i,r=v/i):x>R?x<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(x),i=w/s,r=b/s):R<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(R),i=v/r,s=b/r),this.set(i,s,r,t),this}let S=Math.sqrt((g-m)*(g-m)+(f-M)*(f-M)+(h-d)*(h-d));return Math.abs(S)<.001&&(S=1),this.x=(g-m)/S,this.y=(f-M)/S,this.z=(h-d)/S,this.w=Math.acos((l+u+p-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=je(this.x,e.x,t.x),this.y=je(this.y,e.y,t.y),this.z=je(this.z,e.z,t.z),this.w=je(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=je(this.x,e,t),this.y=je(this.y,e,t),this.z=je(this.z,e,t),this.w=je(this.w,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(je(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class $d extends Xi{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Tt,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new St(0,0,e,t),this.scissorTest=!1,this.viewport=new St(0,0,e,t),this.textures=[];const s=i.count;for(let r=0;r<s;r++)this.textures[r]=new Bt({width:e,height:t,depth:i.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(e={}){const t={minFilter:Tt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=i,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;const s=Object.assign({},e.textures[t].image);this.textures[t].source=new io(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){const t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Kt extends $d{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}}class cc extends Bt{constructor(e=null,t=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=wt,this.minFilter=wt,this.wrapR=ci,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class jd extends Bt{constructor(e=null,t=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=wt,this.minFilter=wt,this.wrapR=ci,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}}class Je{static{this.prototype.isMatrix4=!0}constructor(e,t,i,s,r,a,o,c,l,d,f,h,u,m,M,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,a,o,c,l,d,f,h,u,m,M,g)}set(e,t,i,s,r,a,o,c,l,d,f,h,u,m,M,g){const p=this.elements;return p[0]=e,p[4]=t,p[8]=i,p[12]=s,p[1]=r,p[5]=a,p[9]=o,p[13]=c,p[2]=l,p[6]=d,p[10]=f,p[14]=h,p[3]=u,p[7]=m,p[11]=M,p[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Je().fromArray(this.elements)}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){const t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),i.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();const t=this.elements,i=e.elements,s=1/fn.setFromMatrixColumn(e,0).length(),r=1/fn.setFromMatrixColumn(e,1).length(),a=1/fn.setFromMatrixColumn(e,2).length();return t[0]=i[0]*s,t[1]=i[1]*s,t[2]=i[2]*s,t[3]=0,t[4]=i[4]*r,t[5]=i[5]*r,t[6]=i[6]*r,t[7]=0,t[8]=i[8]*a,t[9]=i[9]*a,t[10]=i[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,i=e.x,s=e.y,r=e.z,a=Math.cos(i),o=Math.sin(i),c=Math.cos(s),l=Math.sin(s),d=Math.cos(r),f=Math.sin(r);if(e.order==="XYZ"){const h=a*d,u=a*f,m=o*d,M=o*f;t[0]=c*d,t[4]=-c*f,t[8]=l,t[1]=u+m*l,t[5]=h-M*l,t[9]=-o*c,t[2]=M-h*l,t[6]=m+u*l,t[10]=a*c}else if(e.order==="YXZ"){const h=c*d,u=c*f,m=l*d,M=l*f;t[0]=h+M*o,t[4]=m*o-u,t[8]=a*l,t[1]=a*f,t[5]=a*d,t[9]=-o,t[2]=u*o-m,t[6]=M+h*o,t[10]=a*c}else if(e.order==="ZXY"){const h=c*d,u=c*f,m=l*d,M=l*f;t[0]=h-M*o,t[4]=-a*f,t[8]=m+u*o,t[1]=u+m*o,t[5]=a*d,t[9]=M-h*o,t[2]=-a*l,t[6]=o,t[10]=a*c}else if(e.order==="ZYX"){const h=a*d,u=a*f,m=o*d,M=o*f;t[0]=c*d,t[4]=m*l-u,t[8]=h*l+M,t[1]=c*f,t[5]=M*l+h,t[9]=u*l-m,t[2]=-l,t[6]=o*c,t[10]=a*c}else if(e.order==="YZX"){const h=a*c,u=a*l,m=o*c,M=o*l;t[0]=c*d,t[4]=M-h*f,t[8]=m*f+u,t[1]=f,t[5]=a*d,t[9]=-o*d,t[2]=-l*d,t[6]=u*f+m,t[10]=h-M*f}else if(e.order==="XZY"){const h=a*c,u=a*l,m=o*c,M=o*l;t[0]=c*d,t[4]=-f,t[8]=l*d,t[1]=h*f+M,t[5]=a*d,t[9]=u*f-m,t[2]=m*f-u,t[6]=o*d,t[10]=M*f+h}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Jd,e,Qd)}lookAt(e,t,i){const s=this.elements;return Zt.subVectors(e,t),Zt.lengthSq()===0&&(Zt.z=1),Zt.normalize(),Ni.crossVectors(i,Zt),Ni.lengthSq()===0&&(Math.abs(i.z)===1?Zt.x+=1e-4:Zt.z+=1e-4,Zt.normalize(),Ni.crossVectors(i,Zt)),Ni.normalize(),Ms.crossVectors(Zt,Ni),s[0]=Ni.x,s[4]=Ms.x,s[8]=Zt.x,s[1]=Ni.y,s[5]=Ms.y,s[9]=Zt.y,s[2]=Ni.z,s[6]=Ms.z,s[10]=Zt.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,s=t.elements,r=this.elements,a=i[0],o=i[4],c=i[8],l=i[12],d=i[1],f=i[5],h=i[9],u=i[13],m=i[2],M=i[6],g=i[10],p=i[14],S=i[3],T=i[7],x=i[11],R=i[15],w=s[0],v=s[4],b=s[8],L=s[12],C=s[1],D=s[5],F=s[9],U=s[13],E=s[2],I=s[6],B=s[10],z=s[14],J=s[3],P=s[7],O=s[11],V=s[15];return r[0]=a*w+o*C+c*E+l*J,r[4]=a*v+o*D+c*I+l*P,r[8]=a*b+o*F+c*B+l*O,r[12]=a*L+o*U+c*z+l*V,r[1]=d*w+f*C+h*E+u*J,r[5]=d*v+f*D+h*I+u*P,r[9]=d*b+f*F+h*B+u*O,r[13]=d*L+f*U+h*z+u*V,r[2]=m*w+M*C+g*E+p*J,r[6]=m*v+M*D+g*I+p*P,r[10]=m*b+M*F+g*B+p*O,r[14]=m*L+M*U+g*z+p*V,r[3]=S*w+T*C+x*E+R*J,r[7]=S*v+T*D+x*I+R*P,r[11]=S*b+T*F+x*B+R*O,r[15]=S*L+T*U+x*z+R*V,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[4],s=e[8],r=e[12],a=e[1],o=e[5],c=e[9],l=e[13],d=e[2],f=e[6],h=e[10],u=e[14],m=e[3],M=e[7],g=e[11],p=e[15],S=c*u-l*h,T=o*u-l*f,x=o*h-c*f,R=a*u-l*d,w=a*h-c*d,v=a*f-o*d;return t*(M*S-g*T+p*x)-i*(m*S-g*R+p*w)+s*(m*T-M*R+p*v)-r*(m*x-M*w+g*v)}determinantAffine(){const e=this.elements,t=e[0],i=e[4],s=e[8],r=e[1],a=e[5],o=e[9],c=e[2],l=e[6],d=e[10];return t*(a*d-o*l)-i*(r*d-o*c)+s*(r*l-a*c)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){const s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=i),this}invert(){const e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],d=e[8],f=e[9],h=e[10],u=e[11],m=e[12],M=e[13],g=e[14],p=e[15],S=t*o-i*a,T=t*c-s*a,x=t*l-r*a,R=i*c-s*o,w=i*l-r*o,v=s*l-r*c,b=d*M-f*m,L=d*g-h*m,C=d*p-u*m,D=f*g-h*M,F=f*p-u*M,U=h*p-u*g,E=S*U-T*F+x*D+R*C-w*L+v*b;if(E===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const I=1/E;return e[0]=(o*U-c*F+l*D)*I,e[1]=(s*F-i*U-r*D)*I,e[2]=(M*v-g*w+p*R)*I,e[3]=(h*w-f*v-u*R)*I,e[4]=(c*C-a*U-l*L)*I,e[5]=(t*U-s*C+r*L)*I,e[6]=(g*x-m*v-p*T)*I,e[7]=(d*v-h*x+u*T)*I,e[8]=(a*F-o*C+l*b)*I,e[9]=(i*C-t*F-r*b)*I,e[10]=(m*w-M*x+p*S)*I,e[11]=(f*x-d*w-u*S)*I,e[12]=(o*L-a*D-c*b)*I,e[13]=(t*D-i*L+s*b)*I,e[14]=(M*T-m*R-g*S)*I,e[15]=(d*R-f*T+h*S)*I,this}scale(e){const t=this.elements,i=e.x,s=e.y,r=e.z;return t[0]*=i,t[4]*=s,t[8]*=r,t[1]*=i,t[5]*=s,t[9]*=r,t[2]*=i,t[6]*=s,t[10]*=r,t[3]*=i,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,s))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const i=Math.cos(t),s=Math.sin(t),r=1-i,a=e.x,o=e.y,c=e.z,l=r*a,d=r*o;return this.set(l*a+i,l*o-s*c,l*c+s*o,0,l*o+s*c,d*o+i,d*c-s*a,0,l*c-s*o,d*c+s*a,r*c*c+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,s,r,a){return this.set(1,i,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,i){const s=this.elements,r=t._x,a=t._y,o=t._z,c=t._w,l=r+r,d=a+a,f=o+o,h=r*l,u=r*d,m=r*f,M=a*d,g=a*f,p=o*f,S=c*l,T=c*d,x=c*f,R=i.x,w=i.y,v=i.z;return s[0]=(1-(M+p))*R,s[1]=(u+x)*R,s[2]=(m-T)*R,s[3]=0,s[4]=(u-x)*w,s[5]=(1-(h+p))*w,s[6]=(g+S)*w,s[7]=0,s[8]=(m+T)*v,s[9]=(g-S)*v,s[10]=(1-(h+M))*v,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,i){const s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];const r=this.determinantAffine();if(r===0)return i.set(1,1,1),t.identity(),this;let a=fn.set(s[0],s[1],s[2]).length();const o=fn.set(s[4],s[5],s[6]).length(),c=fn.set(s[8],s[9],s[10]).length();r<0&&(a=-a),si.copy(this);const l=1/a,d=1/o,f=1/c;return si.elements[0]*=l,si.elements[1]*=l,si.elements[2]*=l,si.elements[4]*=d,si.elements[5]*=d,si.elements[6]*=d,si.elements[8]*=f,si.elements[9]*=f,si.elements[10]*=f,t.setFromRotationMatrix(si),i.x=a,i.y=o,i.z=c,this}makePerspective(e,t,i,s,r,a,o=hi,c=!1){const l=this.elements,d=2*r/(t-e),f=2*r/(i-s),h=(t+e)/(t-e),u=(i+s)/(i-s);let m,M;if(c)m=r/(a-r),M=a*r/(a-r);else if(o===hi)m=-(a+r)/(a-r),M=-2*a*r/(a-r);else if(o===hs)m=-a/(a-r),M=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=d,l[4]=0,l[8]=h,l[12]=0,l[1]=0,l[5]=f,l[9]=u,l[13]=0,l[2]=0,l[6]=0,l[10]=m,l[14]=M,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,i,s,r,a,o=hi,c=!1){const l=this.elements,d=2/(t-e),f=2/(i-s),h=-(t+e)/(t-e),u=-(i+s)/(i-s);let m,M;if(c)m=1/(a-r),M=a/(a-r);else if(o===hi)m=-2/(a-r),M=-(a+r)/(a-r);else if(o===hs)m=-1/(a-r),M=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=d,l[4]=0,l[8]=0,l[12]=h,l[1]=0,l[5]=f,l[9]=0,l[13]=u,l[2]=0,l[6]=0,l[10]=m,l[14]=M,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){const t=this.elements,i=e.elements;for(let s=0;s<16;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}}const fn=new W,si=new Je,Jd=new W(0,0,0),Qd=new W(1,1,1),Ni=new W,Ms=new W,Zt=new W,Io=new Je,No=new ui;class Fi{constructor(e=0,t=0,i=0,s=Fi.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,s=this._order){return this._x=e,this._y=t,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){const s=e.elements,r=s[0],a=s[4],o=s[8],c=s[1],l=s[5],d=s[9],f=s[2],h=s[6],u=s[10];switch(t){case"XYZ":this._y=Math.asin(je(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-d,u),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(h,l),this._z=0);break;case"YXZ":this._x=Math.asin(-je(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(o,u),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(je(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-f,u),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-je(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(h,u),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(je(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-d,l),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(o,u));break;case"XZY":this._z=Math.asin(-je(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(h,l),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-d,u),this._y=0);break;default:Ue("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return Io.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Io,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return No.setFromEuler(this),this.setFromQuaternion(No,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Fi.DEFAULT_ORDER="XYZ";class dc{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let eh=0;const Uo=new W,pn=new ui,Mi=new Je,xs=new W,zn=new W,th=new W,ih=new ui,Oo=new W(1,0,0),Bo=new W(0,1,0),Go=new W(0,0,1),ko={type:"added"},nh={type:"removed"},mn={type:"childadded",child:null},Tr={type:"childremoved",child:null};class Et extends Xi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:eh++}),this.uuid=In(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Et.DEFAULT_UP.clone();const e=new W,t=new Fi,i=new ui,s=new W(1,1,1);function r(){i.setFromEuler(t,!1)}function a(){t.setFromQuaternion(i,void 0,!1)}t._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Je},normalMatrix:{value:new We}}),this.matrix=new Je,this.matrixWorld=new Je,this.matrixAutoUpdate=Et.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Et.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new dc,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return pn.setFromAxisAngle(e,t),this.quaternion.multiply(pn),this}rotateOnWorldAxis(e,t){return pn.setFromAxisAngle(e,t),this.quaternion.premultiply(pn),this}rotateX(e){return this.rotateOnAxis(Oo,e)}rotateY(e){return this.rotateOnAxis(Bo,e)}rotateZ(e){return this.rotateOnAxis(Go,e)}translateOnAxis(e,t){return Uo.copy(e).applyQuaternion(this.quaternion),this.position.add(Uo.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Oo,e)}translateY(e){return this.translateOnAxis(Bo,e)}translateZ(e){return this.translateOnAxis(Go,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Mi.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?xs.copy(e):xs.set(e,t,i);const s=this.parent;this.updateWorldMatrix(!0,!1),zn.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Mi.lookAt(zn,xs,this.up):Mi.lookAt(xs,zn,this.up),this.quaternion.setFromRotationMatrix(Mi),s&&(Mi.extractRotation(s.matrixWorld),pn.setFromRotationMatrix(Mi),this.quaternion.premultiply(pn.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(ot("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(ko),mn.child=e,this.dispatchEvent(mn),mn.child=null):ot("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(nh),Tr.child=e,this.dispatchEvent(Tr),Tr.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Mi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Mi.multiply(e.parent.matrixWorld)),e.applyMatrix4(Mi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(ko),mn.child=e,this.dispatchEvent(mn),mn.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,s=this.children.length;i<s;i++){const a=this.children[i].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);const s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(zn,e,th),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(zn,ih,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);const t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);const e=this.pivot;if(e!==null){const t=e.x,i=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*i-r[8]*s,r[13]+=i-r[1]*t-r[5]*i-r[9]*s,r[14]+=s-r[2]*t-r[6]*i-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t,i=!1){const s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),t===!0){const r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,i)}}toJSON(e){const t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const c=o.shapes;if(Array.isArray(c))for(let l=0,d=c.length;l<d;l++){const f=c[l];r(e.shapes,f)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(r(e.materials,this.material[c]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){const c=this.animations[o];s.animations.push(r(e.animations,c))}}if(t){const o=a(e.geometries),c=a(e.materials),l=a(e.textures),d=a(e.images),f=a(e.shapes),h=a(e.skeletons),u=a(e.animations),m=a(e.nodes);o.length>0&&(i.geometries=o),c.length>0&&(i.materials=c),l.length>0&&(i.textures=l),d.length>0&&(i.images=d),f.length>0&&(i.shapes=f),h.length>0&&(i.skeletons=h),u.length>0&&(i.animations=u),m.length>0&&(i.nodes=m)}return i.object=s,i;function a(o){const c=[];for(const l in o){const d=o[l];delete d.metadata,c.push(d)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){const s=e.children[i];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}}Et.DEFAULT_UP=new W(0,1,0);Et.DEFAULT_MATRIX_AUTO_UPDATE=!0;Et.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;class nn extends Et{constructor(){super(),this.isGroup=!0,this.type="Group"}}const sh={type:"move"};class Er{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new nn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new nn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new W,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new W),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new nn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new W,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new W,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let s=null,r=null,a=null;const o=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){a=!0;for(const M of e.hand.values()){const g=t.getJointPose(M,i),p=this._getHandJoint(l,M);g!==null&&(p.matrix.fromArray(g.transform.matrix),p.matrix.decompose(p.position,p.quaternion,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=g.radius),p.visible=g!==null}const d=l.joints["index-finger-tip"],f=l.joints["thumb-tip"],h=d.position.distanceTo(f.position),u=.02,m=.005;l.inputState.pinching&&h>u+m?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&h<=u-m&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,i),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.quaternion,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1,c.eventsEnabled&&c.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(s=t.getPose(e.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(sh)))}return o!==null&&(o.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const i=new nn;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}}const hc={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ui={h:0,s:0,l:0},bs={h:0,s:0,l:0};function Ar(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}class Ne{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){const s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Xt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,tt.colorSpaceToWorking(this,t),this}setRGB(e,t,i,s=tt.workingColorSpace){return this.r=e,this.g=t,this.b=i,tt.colorSpaceToWorking(this,s),this}setHSL(e,t,i,s=tt.workingColorSpace){if(e=eo(e,1),t=je(t,0,1),i=je(i,0,1),t===0)this.r=this.g=this.b=i;else{const r=i<=.5?i*(1+t):i+t-i*t,a=2*i-r;this.r=Ar(a,r,e+1/3),this.g=Ar(a,r,e),this.b=Ar(a,r,e-1/3)}return tt.colorSpaceToWorking(this,s),this}setStyle(e,t=Xt){function i(r){r!==void 0&&parseFloat(r)<1&&Ue("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r;const a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:Ue("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){const r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);Ue("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Xt){const i=hc[e.toLowerCase()];return i!==void 0?this.setHex(i,t):Ue("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Di(e.r),this.g=Di(e.g),this.b=Di(e.b),this}copyLinearToSRGB(e){return this.r=Cn(e.r),this.g=Cn(e.g),this.b=Cn(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Xt){return tt.workingToColorSpace(Ot.copy(this),e),Math.round(je(Ot.r*255,0,255))*65536+Math.round(je(Ot.g*255,0,255))*256+Math.round(je(Ot.b*255,0,255))}getHexString(e=Xt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=tt.workingColorSpace){tt.workingToColorSpace(Ot.copy(this),t);const i=Ot.r,s=Ot.g,r=Ot.b,a=Math.max(i,s,r),o=Math.min(i,s,r);let c,l;const d=(o+a)/2;if(o===a)c=0,l=0;else{const f=a-o;switch(l=d<=.5?f/(a+o):f/(2-a-o),a){case i:c=(s-r)/f+(s<r?6:0);break;case s:c=(r-i)/f+2;break;case r:c=(i-s)/f+4;break}c/=6}return e.h=c,e.s=l,e.l=d,e}getRGB(e,t=tt.workingColorSpace){return tt.workingToColorSpace(Ot.copy(this),t),e.r=Ot.r,e.g=Ot.g,e.b=Ot.b,e}getStyle(e=Xt){tt.workingToColorSpace(Ot.copy(this),e);const t=Ot.r,i=Ot.g,s=Ot.b;return e!==Xt?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(e,t,i){return this.getHSL(Ui),this.setHSL(Ui.h+e,Ui.s+t,Ui.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(Ui),e.getHSL(bs);const i=ns(Ui.h,bs.h,t),s=ns(Ui.s,bs.s,t),r=ns(Ui.l,bs.l,t);return this.setHSL(i,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,i=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*i+r[6]*s,this.g=r[1]*t+r[4]*i+r[7]*s,this.b=r[2]*t+r[5]*i+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Ot=new Ne;Ne.NAMES=hc;class uc extends Et{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Fi,this.environmentIntensity=1,this.environmentRotation=new Fi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}}const ri=new W,xi=new W,Rr=new W,bi=new W,gn=new W,vn=new W,zo=new W,Pr=new W,Cr=new W,Lr=new W,Dr=new St,Fr=new St,Ir=new St;class li{constructor(e=new W,t=new W,i=new W){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,s){s.subVectors(i,t),ri.subVectors(e,t),s.cross(ri);const r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,i,s,r){ri.subVectors(s,t),xi.subVectors(i,t),Rr.subVectors(e,t);const a=ri.dot(ri),o=ri.dot(xi),c=ri.dot(Rr),l=xi.dot(xi),d=xi.dot(Rr),f=a*l-o*o;if(f===0)return r.set(0,0,0),null;const h=1/f,u=(l*c-o*d)*h,m=(a*d-o*c)*h;return r.set(1-u-m,m,u)}static containsPoint(e,t,i,s){return this.getBarycoord(e,t,i,s,bi)===null?!1:bi.x>=0&&bi.y>=0&&bi.x+bi.y<=1}static getInterpolation(e,t,i,s,r,a,o,c){return this.getBarycoord(e,t,i,s,bi)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,bi.x),c.addScaledVector(a,bi.y),c.addScaledVector(o,bi.z),c)}static getInterpolatedAttribute(e,t,i,s,r,a){return Dr.setScalar(0),Fr.setScalar(0),Ir.setScalar(0),Dr.fromBufferAttribute(e,t),Fr.fromBufferAttribute(e,i),Ir.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(Dr,r.x),a.addScaledVector(Fr,r.y),a.addScaledVector(Ir,r.z),a}static isFrontFacing(e,t,i,s){return ri.subVectors(i,t),xi.subVectors(e,t),ri.cross(xi).dot(s)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,s){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,i,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return ri.subVectors(this.c,this.b),xi.subVectors(this.a,this.b),ri.cross(xi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return li.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return li.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,s,r){return li.getInterpolation(e,this.a,this.b,this.c,t,i,s,r)}containsPoint(e){return li.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return li.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const i=this.a,s=this.b,r=this.c;let a,o;gn.subVectors(s,i),vn.subVectors(r,i),Pr.subVectors(e,i);const c=gn.dot(Pr),l=vn.dot(Pr);if(c<=0&&l<=0)return t.copy(i);Cr.subVectors(e,s);const d=gn.dot(Cr),f=vn.dot(Cr);if(d>=0&&f<=d)return t.copy(s);const h=c*f-d*l;if(h<=0&&c>=0&&d<=0&&c-d>0)return a=c/(c-d),t.copy(i).addScaledVector(gn,a);Lr.subVectors(e,r);const u=gn.dot(Lr),m=vn.dot(Lr);if(m>=0&&u<=m)return t.copy(r);const M=u*l-c*m;if(M<=0&&l>=0&&m<=0)return o=l/(l-m),t.copy(i).addScaledVector(vn,o);const g=d*m-u*f;if(g<=0&&f-d>=0&&u-m>=0)return zo.subVectors(r,s),o=(f-d)/(f-d+(u-m)),t.copy(s).addScaledVector(zo,o);const p=1/(g+M+h);return a=M*p,o=h*p,t.copy(i).addScaledVector(gn,a).addScaledVector(vn,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}class cn{constructor(e=new W(1/0,1/0,1/0),t=new W(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(ai.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(ai.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const i=ai.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const i=e.geometry;if(i!==void 0){const r=i.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,ai):ai.fromBufferAttribute(r,a),ai.applyMatrix4(e.matrixWorld),this.expandByPoint(ai);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),ys.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),ys.copy(i.boundingBox)),ys.applyMatrix4(e.matrixWorld),this.union(ys)}const s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,ai),ai.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Vn),ws.subVectors(this.max,Vn),_n.subVectors(e.a,Vn),Sn.subVectors(e.b,Vn),Mn.subVectors(e.c,Vn),Oi.subVectors(Sn,_n),Bi.subVectors(Mn,Sn),$i.subVectors(_n,Mn);let t=[0,-Oi.z,Oi.y,0,-Bi.z,Bi.y,0,-$i.z,$i.y,Oi.z,0,-Oi.x,Bi.z,0,-Bi.x,$i.z,0,-$i.x,-Oi.y,Oi.x,0,-Bi.y,Bi.x,0,-$i.y,$i.x,0];return!Nr(t,_n,Sn,Mn,ws)||(t=[1,0,0,0,1,0,0,0,1],!Nr(t,_n,Sn,Mn,ws))?!1:(Ts.crossVectors(Oi,Bi),t=[Ts.x,Ts.y,Ts.z],Nr(t,_n,Sn,Mn,ws))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,ai).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(ai).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(yi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),yi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),yi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),yi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),yi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),yi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),yi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),yi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(yi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const yi=[new W,new W,new W,new W,new W,new W,new W,new W],ai=new W,ys=new cn,_n=new W,Sn=new W,Mn=new W,Oi=new W,Bi=new W,$i=new W,Vn=new W,ws=new W,Ts=new W,ji=new W;function Nr(n,e,t,i,s){for(let r=0,a=n.length-3;r<=a;r+=3){ji.fromArray(n,r);const o=s.x*Math.abs(ji.x)+s.y*Math.abs(ji.y)+s.z*Math.abs(ji.z),c=e.dot(ji),l=t.dot(ji),d=i.dot(ji);if(Math.max(-Math.max(c,l,d),Math.min(c,l,d))>o)return!1}return!0}const Ri=rh();function rh(){const n=new ArrayBuffer(4),e=new Float32Array(n),t=new Uint32Array(n),i=new Uint32Array(512),s=new Uint32Array(512);for(let c=0;c<256;++c){const l=c-127;l<-27?(i[c]=0,i[c|256]=32768,s[c]=24,s[c|256]=24):l<-14?(i[c]=1024>>-l-14,i[c|256]=1024>>-l-14|32768,s[c]=-l-1,s[c|256]=-l-1):l<=15?(i[c]=l+15<<10,i[c|256]=l+15<<10|32768,s[c]=13,s[c|256]=13):l<128?(i[c]=31744,i[c|256]=64512,s[c]=24,s[c|256]=24):(i[c]=31744,i[c|256]=64512,s[c]=13,s[c|256]=13)}const r=new Uint32Array(2048),a=new Uint32Array(64),o=new Uint32Array(64);for(let c=1;c<1024;++c){let l=c<<13,d=0;for(;(l&8388608)===0;)l<<=1,d-=8388608;l&=-8388609,d+=947912704,r[c]=l|d}for(let c=1024;c<2048;++c)r[c]=939524096+(c-1024<<13);for(let c=1;c<31;++c)a[c]=c<<23;a[31]=1199570944,a[32]=2147483648;for(let c=33;c<63;++c)a[c]=2147483648+(c-32<<23);a[63]=3347054592;for(let c=1;c<64;++c)c!==32&&(o[c]=1024);return{floatView:e,uint32View:t,baseTable:i,shiftTable:s,mantissaTable:r,exponentTable:a,offsetTable:o}}function ah(n){Math.abs(n)>65504&&Ue("DataUtils.toHalfFloat(): Value out of range."),n=je(n,-65504,65504),Ri.floatView[0]=n;const e=Ri.uint32View[0],t=e>>23&511;return Ri.baseTable[t]+((e&8388607)>>Ri.shiftTable[t])}function oh(n){const e=n>>10;return Ri.uint32View[0]=Ri.mantissaTable[Ri.offsetTable[e]+(n&1023)]+Ri.exponentTable[e],Ri.floatView[0]}class Es{static toHalfFloat(e){return ah(e)}static fromHalfFloat(e){return oh(e)}}const bt=new W,As=new Oe;let lh=0;class Hi extends Xi{constructor(e,t,i=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:lh++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=Ed,this.updateRanges=[],this.gpuType=jt,this.version=0,this._normalizationScale=e!==void 0?to(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[i+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)As.fromBufferAttribute(this,t),As.applyMatrix3(e),this.setXY(t,As.x,As.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)bt.fromBufferAttribute(this,t),bt.applyMatrix3(e),this.setXYZ(t,bt.x,bt.y,bt.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)bt.fromBufferAttribute(this,t),bt.applyMatrix4(e),this.setXYZ(t,bt.x,bt.y,bt.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)bt.fromBufferAttribute(this,t),bt.applyNormalMatrix(e),this.setXYZ(t,bt.x,bt.y,bt.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)bt.fromBufferAttribute(this,t),bt.transformDirection(e),this.setXYZ(t,bt.x,bt.y,bt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){const t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):oc(e,this.array)}_normalize(e){const t=this._normalizationScale;return t!==void 0?Math.round(e*t):lc(e,this.array)}}class fc extends Hi{constructor(e,t,i){super(new Uint16Array(e),t,i)}}class pc extends Hi{constructor(e,t,i){super(new Uint32Array(e),t,i)}}class Mt extends Hi{constructor(e,t,i){super(new Float32Array(e),t,i)}}const ch=new cn,Hn=new W,Ur=new W;class Nn{constructor(e=new W,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const i=this.center;t!==void 0?i.copy(t):ch.setFromPoints(e).getCenter(i);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,i.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Hn.subVectors(e,this.center);const t=Hn.lengthSq();if(t>this.radius*this.radius){const i=Math.sqrt(t),s=(i-this.radius)*.5;this.center.addScaledVector(Hn,s/i),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Ur.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Hn.copy(e.center).add(Ur)),this.expandByPoint(Hn.copy(e.center).sub(Ur))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}let dh=0;const Jt=new Je,Or=new Et,xn=new W,$t=new cn,Wn=new cn,Ct=new W;class ti extends Xi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:dh++}),this.uuid=In(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Ad(e)?pc:fc)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const r=new We().getNormalMatrix(e);i.applyNormalMatrix(r),i.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Jt.makeRotationFromQuaternion(e),this.applyMatrix4(Jt),this}rotateX(e){return Jt.makeRotationX(e),this.applyMatrix4(Jt),this}rotateY(e){return Jt.makeRotationY(e),this.applyMatrix4(Jt),this}rotateZ(e){return Jt.makeRotationZ(e),this.applyMatrix4(Jt),this}translate(e,t,i){return Jt.makeTranslation(e,t,i),this.applyMatrix4(Jt),this}scale(e,t,i){return Jt.makeScale(e,t,i),this.applyMatrix4(Jt),this}lookAt(e){return Or.lookAt(e),Or.updateMatrix(),this.applyMatrix4(Or.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(xn).negate(),this.translate(xn.x,xn.y,xn.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const i=[];for(let s=0,r=e.length;s<r;s++){const a=e[s];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Mt(i,3))}else{const i=Math.min(e.length,t.count);for(let s=0;s<i;s++){const r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&Ue("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new cn);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){ot("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new W(-1/0,-1/0,-1/0),new W(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,s=t.length;i<s;i++){const r=t[i];$t.setFromBufferAttribute(r),this.morphTargetsRelative?(Ct.addVectors(this.boundingBox.min,$t.min),this.boundingBox.expandByPoint(Ct),Ct.addVectors(this.boundingBox.max,$t.max),this.boundingBox.expandByPoint(Ct)):(this.boundingBox.expandByPoint($t.min),this.boundingBox.expandByPoint($t.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&ot('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Nn);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){ot("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new W,1/0);return}if(e){const i=this.boundingSphere.center;if($t.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){const o=t[r];Wn.setFromBufferAttribute(o),this.morphTargetsRelative?(Ct.addVectors($t.min,Wn.min),$t.expandByPoint(Ct),Ct.addVectors($t.max,Wn.max),$t.expandByPoint(Ct)):($t.expandByPoint(Wn.min),$t.expandByPoint(Wn.max))}$t.getCenter(i);let s=0;for(let r=0,a=e.count;r<a;r++)Ct.fromBufferAttribute(e,r),s=Math.max(s,i.distanceToSquared(Ct));if(t)for(let r=0,a=t.length;r<a;r++){const o=t[r],c=this.morphTargetsRelative;for(let l=0,d=o.count;l<d;l++)Ct.fromBufferAttribute(o,l),c&&(xn.fromBufferAttribute(e,l),Ct.add(xn)),s=Math.max(s,i.distanceToSquared(Ct))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&ot('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){ot("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=t.position,s=t.normal,r=t.uv;let a=this.getAttribute("tangent");(a===void 0||a.count!==i.count)&&(a=new Hi(new Float32Array(4*i.count),4),this.setAttribute("tangent",a));const o=[],c=[],l=new Uint8Array(i.count);for(let L=0;L<i.count;L++)o[L]=new W,c[L]=new W;const d=new W,f=new W,h=new W,u=new Oe,m=new Oe,M=new Oe,g=new W,p=new W;function S(L,C,D){l[L]=l[C]=l[D]=1,d.fromBufferAttribute(i,L),f.fromBufferAttribute(i,C),h.fromBufferAttribute(i,D),u.fromBufferAttribute(r,L),m.fromBufferAttribute(r,C),M.fromBufferAttribute(r,D),f.sub(d),h.sub(d),m.sub(u),M.sub(u);const F=1/(m.x*M.y-M.x*m.y);isFinite(F)&&(g.copy(f).multiplyScalar(M.y).addScaledVector(h,-m.y).multiplyScalar(F),p.copy(h).multiplyScalar(m.x).addScaledVector(f,-M.x).multiplyScalar(F),o[L].add(g),o[C].add(g),o[D].add(g),c[L].add(p),c[C].add(p),c[D].add(p))}let T=this.groups;T.length===0&&(T=[{start:0,count:e.count}]);for(let L=0,C=T.length;L<C;++L){const D=T[L],F=D.start,U=D.count;for(let E=F,I=F+U;E<I;E+=3)S(e.getX(E+0),e.getX(E+1),e.getX(E+2))}const x=new W,R=new W,w=new W,v=new W;function b(L){w.fromBufferAttribute(s,L),v.copy(w);const C=o[L];x.copy(C),x.sub(w.multiplyScalar(w.dot(C))).normalize(),R.crossVectors(v,C);const F=R.dot(c[L])<0?-1:1;a.setXYZW(L,x.x,x.y,x.z,F)}for(let L=0,C=i.count;L<C;++L)l[L]&&b(L);this._transformed=!0}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==t.count)i=new Hi(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let h=0,u=i.count;h<u;h++)i.setXYZ(h,0,0,0);const s=new W,r=new W,a=new W,o=new W,c=new W,l=new W,d=new W,f=new W;if(e)for(let h=0,u=e.count;h<u;h+=3){const m=e.getX(h+0),M=e.getX(h+1),g=e.getX(h+2);s.fromBufferAttribute(t,m),r.fromBufferAttribute(t,M),a.fromBufferAttribute(t,g),d.subVectors(a,r),f.subVectors(s,r),d.cross(f),o.fromBufferAttribute(i,m),c.fromBufferAttribute(i,M),l.fromBufferAttribute(i,g),o.add(d),c.add(d),l.add(d),i.setXYZ(m,o.x,o.y,o.z),i.setXYZ(M,c.x,c.y,c.z),i.setXYZ(g,l.x,l.y,l.z)}else for(let h=0,u=t.count;h<u;h+=3)s.fromBufferAttribute(t,h+0),r.fromBufferAttribute(t,h+1),a.fromBufferAttribute(t,h+2),d.subVectors(a,r),f.subVectors(s,r),d.cross(f),i.setXYZ(h+0,d.x,d.y,d.z),i.setXYZ(h+1,d.x,d.y,d.z),i.setXYZ(h+2,d.x,d.y,d.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)Ct.fromBufferAttribute(e,t),Ct.normalize(),e.setXYZ(t,Ct.x,Ct.y,Ct.z)}toNonIndexed(){function e(o,c){const l=o.array,d=o.itemSize,f=o.normalized,h=new l.constructor(c.length*d);let u=0,m=0;for(let M=0,g=c.length;M<g;M++){o.isInterleavedBufferAttribute?u=c[M]*o.data.stride+o.offset:u=c[M]*d;for(let p=0;p<d;p++)h[m++]=l[u++]}return new Hi(h,d,f)}if(this.index===null)return Ue("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new ti,i=this.index.array,s=this.attributes;for(const o in s){const c=s[o],l=e(c,i);t.setAttribute(o,l)}const r=this.morphAttributes;for(const o in r){const c=[],l=r[o];for(let d=0,f=l.length;d<f;d++){const h=l[d],u=e(h,i);c.push(u)}t.morphAttributes[o]=c}t.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let o=0,c=a.length;o<c;o++){const l=a[o];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){const c=this.parameters;for(const l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const i=this.attributes;for(const c in i){const l=i[c];e.data.attributes[c]=l.toJSON(e.data)}const s={};let r=!1;for(const c in this.morphAttributes){const l=this.morphAttributes[c],d=[];for(let f=0,h=l.length;f<h;f++){const u=l[f];d.push(u.toJSON(e.data))}d.length>0&&(s[c]=d,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));const o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const i=e.index;i!==null&&this.setIndex(i.clone());const s=e.attributes;for(const l in s){const d=s[l];this.setAttribute(l,d.clone(t))}const r=e.morphAttributes;for(const l in r){const d=[],f=r[l];for(let h=0,u=f.length;h<u;h++)d.push(f[h].clone(t));this.morphAttributes[l]=d}this.morphTargetsRelative=e.morphTargetsRelative;const a=e.groups;for(let l=0,d=a.length;l<d;l++){const f=a[l];this.addGroup(f.start,f.count,f.materialIndex)}const o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());const c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Br=new W,hh=new W,uh=new We;class Ei{constructor(e=new W(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,s){return this.normal.set(e,t,i),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){const s=Br.subVectors(i,t).cross(hh.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,i=!0){const s=e.delta(Br),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const a=-(e.start.dot(this.normal)+this.constant)/r;return i===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(s,a)}intersectsLine(e){const t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const i=t||uh.getNormalMatrix(e),s=this.coplanarPoint(Br).applyMatrix4(e),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}}let fh=0;class qi extends Xi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:fh++}),this.uuid=In(),this.name="",this.type="Material",this.blending=ts,this.side=sn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Yl,this.blendDst=Kl,this.blendEquation=vi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ne(0,0,0),this.blendAlpha=0,this.depthFunc=as,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Md,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Mr,this.stencilZFail=Mr,this.stencilZPass=Mr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const i=e[t];if(i===void 0){Ue(`Material: parameter '${t}' has value of undefined.`);continue}const s=this[t];if(s===void 0){Ue(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector2&&i&&i.isVector2||s&&s.isEuler&&i&&i.isEuler||s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[t]=i}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){const a=[];for(const o in r){const c=r[o];delete c.metadata,a.push(c)}return a}if(t){const r=s(e.textures),a=s(e.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Ne().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(i=>new Ei().fromJSON(i))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let i=e.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new Oe().fromArray(i)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Oe().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let i=null;if(t!==null){const s=t.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=t[r].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}const wi=new W,Gr=new W,Rs=new W,Ps=new W;class no{constructor(e=new W,t=new W(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,wi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=wi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(wi.copy(this.origin).addScaledVector(this.direction,t),wi.distanceToSquared(e))}distanceSqToSegment(e,t,i,s){Gr.copy(e).add(t).multiplyScalar(.5),Rs.copy(t).sub(e).normalize(),Ps.copy(this.origin).sub(Gr);const r=e.distanceTo(t)*.5,a=-this.direction.dot(Rs),o=Ps.dot(this.direction),c=-Ps.dot(Rs),l=Ps.lengthSq(),d=Math.abs(1-a*a);let f,h,u,m;if(d>0)if(f=a*c-o,h=a*o-c,m=r*d,f>=0)if(h>=-m)if(h<=m){const M=1/d;f*=M,h*=M,u=f*(f+a*h+2*o)+h*(a*f+h+2*c)+l}else h=r,f=Math.max(0,-(a*h+o)),u=-f*f+h*(h+2*c)+l;else h=-r,f=Math.max(0,-(a*h+o)),u=-f*f+h*(h+2*c)+l;else h<=-m?(f=Math.max(0,-(-a*r+o)),h=f>0?-r:Math.min(Math.max(-r,-c),r),u=-f*f+h*(h+2*c)+l):h<=m?(f=0,h=Math.min(Math.max(-r,-c),r),u=h*(h+2*c)+l):(f=Math.max(0,-(a*r+o)),h=f>0?r:Math.min(Math.max(-r,-c),r),u=-f*f+h*(h+2*c)+l);else h=a>0?-r:r,f=Math.max(0,-(a*h+o)),u=-f*f+h*(h+2*c)+l;return i&&i.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(Gr).addScaledVector(Rs,h),u}intersectSphere(e,t){if(e.radius<0)return null;wi.subVectors(e.center,this.origin);const i=wi.dot(this.direction),s=wi.dot(wi)-i*i,r=e.radius*e.radius;if(s>r)return null;const a=Math.sqrt(r-s),o=i-a,c=i+a;return c<0?null:o<0?this.at(c,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){const i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,s,r,a,o,c;const l=1/this.direction.x,d=1/this.direction.y,f=1/this.direction.z,h=this.origin;return l>=0?(i=(e.min.x-h.x)*l,s=(e.max.x-h.x)*l):(i=(e.max.x-h.x)*l,s=(e.min.x-h.x)*l),d>=0?(r=(e.min.y-h.y)*d,a=(e.max.y-h.y)*d):(r=(e.max.y-h.y)*d,a=(e.min.y-h.y)*d),i>a||r>s||((r>i||isNaN(i))&&(i=r),(a<s||isNaN(s))&&(s=a),f>=0?(o=(e.min.z-h.z)*f,c=(e.max.z-h.z)*f):(o=(e.max.z-h.z)*f,c=(e.min.z-h.z)*f),i>c||o>s)||((o>i||i!==i)&&(i=o),(c<s||s!==s)&&(s=c),s<0)?null:this.at(i>=0?i:s,t)}intersectsBox(e){return this.intersectBox(e,wi)!==null}intersectTriangle(e,t,i,s,r){const a=this.origin,o=this.direction,c=o.x,l=o.y,d=o.z,f=e.x-a.x,h=e.y-a.y,u=e.z-a.z,m=t.x-a.x,M=t.y-a.y,g=t.z-a.z,p=i.x-a.x,S=i.y-a.y,T=i.z-a.z,x=Math.abs(c),R=Math.abs(l),w=Math.abs(d);let v,b,L,C,D,F,U,E,I,B,z,J;if(x>=R&&x>=w?(L=c,F=f,I=m,J=p,c>=0?(v=l,b=d,C=h,D=u,U=M,E=g,B=S,z=T):(v=d,b=l,C=u,D=h,U=g,E=M,B=T,z=S)):R>=w?(L=l,F=h,I=M,J=S,l>=0?(v=d,b=c,C=u,D=f,U=g,E=m,B=T,z=p):(v=c,b=d,C=f,D=u,U=m,E=g,B=p,z=T)):(L=d,F=u,I=g,J=T,d>=0?(v=c,b=l,C=f,D=h,U=m,E=M,B=p,z=S):(v=l,b=c,C=h,D=f,U=M,E=m,B=S,z=p)),L===0)return null;const P=v/L,O=b/L,V=1/L,te=C-P*F,ue=D-O*F,H=U-P*I,se=E-O*I,fe=B-P*J,Me=z-O*J,ce=fe*se-Me*H,Ee=te*Me-ue*fe,Ye=H*ue-se*te;if(s){if(ce<0||Ee<0||Ye<0)return null}else if((ce<0||Ee<0||Ye<0)&&(ce>0||Ee>0||Ye>0))return null;const Ae=ce+Ee+Ye;if(Ae===0)return null;const ke=V*(ce*F+Ee*I+Ye*J);return(Ae>0?ke<0:ke>0)?null:this.at(ke/Ae,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class ph extends qi{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ne(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Fi,this.combine=ka,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const Vo=new Je,Ji=new no,Cs=new Nn,Ho=new W,Ls=new W,Ds=new W,Fs=new W,kr=new W,Is=new W,Wo=new W,Ns=new W;class Lt extends Et{constructor(e=new ti,t=new ph){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){const i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,a=i.morphTargetsRelative;t.fromBufferAttribute(s,e);const o=this.morphTargetInfluences;if(r&&o){Is.set(0,0,0);for(let c=0,l=r.length;c<l;c++){const d=o[c],f=r[c];d!==0&&(kr.fromBufferAttribute(f,e),a?Is.addScaledVector(kr,d):Is.addScaledVector(kr.sub(t),d))}t.add(Is)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){const i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Cs.copy(i.boundingSphere),Cs.applyMatrix4(r),Ji.copy(e.ray).recast(e.near),!(Cs.containsPoint(Ji.origin)===!1&&(Ji.intersectSphere(Cs,Ho)===null||Ji.origin.distanceToSquared(Ho)>(e.far-e.near)**2))&&(Vo.copy(r).invert(),Ji.copy(e.ray).applyMatrix4(Vo),!(i.boundingBox!==null&&Ji.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,Ji)))}_computeIntersections(e,t,i){let s;const r=this.geometry,a=this.material,o=r.index,c=r.attributes.position,l=r.attributes.uv,d=r.attributes.uv1,f=r.attributes.normal,h=r.groups,u=r.drawRange;if(o!==null)if(Array.isArray(a))for(let m=0,M=h.length;m<M;m++){const g=h[m],p=a[g.materialIndex],S=Math.max(g.start,u.start),T=Math.min(o.count,Math.min(g.start+g.count,u.start+u.count));for(let x=S,R=T;x<R;x+=3){const w=o.getX(x),v=o.getX(x+1),b=o.getX(x+2);s=Us(this,p,e,i,l,d,f,w,v,b),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{const m=Math.max(0,u.start),M=Math.min(o.count,u.start+u.count);for(let g=m,p=M;g<p;g+=3){const S=o.getX(g),T=o.getX(g+1),x=o.getX(g+2);s=Us(this,a,e,i,l,d,f,S,T,x),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}else if(c!==void 0)if(Array.isArray(a))for(let m=0,M=h.length;m<M;m++){const g=h[m],p=a[g.materialIndex],S=Math.max(g.start,u.start),T=Math.min(c.count,Math.min(g.start+g.count,u.start+u.count));for(let x=S,R=T;x<R;x+=3){const w=x,v=x+1,b=x+2;s=Us(this,p,e,i,l,d,f,w,v,b),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{const m=Math.max(0,u.start),M=Math.min(c.count,u.start+u.count);for(let g=m,p=M;g<p;g+=3){const S=g,T=g+1,x=g+2;s=Us(this,a,e,i,l,d,f,S,T,x),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}}}function mh(n,e,t,i,s,r,a,o){let c;if(e.side===Vt?c=i.intersectTriangle(a,r,s,!0,o):c=i.intersectTriangle(s,r,a,e.side===sn,o),c===null)return null;Ns.copy(o),Ns.applyMatrix4(n.matrixWorld);const l=t.ray.origin.distanceTo(Ns);return l<t.near||l>t.far?null:{distance:l,point:Ns.clone(),object:n}}function Us(n,e,t,i,s,r,a,o,c,l){n.getVertexPosition(o,Ls),n.getVertexPosition(c,Ds),n.getVertexPosition(l,Fs);const d=mh(n,e,t,i,Ls,Ds,Fs,Wo);if(d){const f=new W;li.getBarycoord(Wo,Ls,Ds,Fs,f),s&&(d.uv=li.getInterpolatedAttribute(s,o,c,l,f,new Oe)),r&&(d.uv1=li.getInterpolatedAttribute(r,o,c,l,f,new Oe)),a&&(d.normal=li.getInterpolatedAttribute(a,o,c,l,f,new W),d.normal.dot(i.direction)>0&&d.normal.multiplyScalar(-1));const h={a:o,b:c,c:l,normal:new W,materialIndex:0};li.getNormal(Ls,Ds,Fs,h.normal),d.face=h,d.barycoord=f}return d}class Dn extends Bt{constructor(e=null,t=1,i=1,s,r,a,o,c,l=wt,d=wt,f,h){super(null,a,o,c,l,d,s,r,f,h),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class ki extends Hi{constructor(e,t,i,s=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}const bn=new Je,Xo=new Je,Os=[],qo=new cn,gh=new Je,Xn=new Lt,qn=new Nn;class so extends Lt{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new ki(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,gh)}computeBoundingBox(){const e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new cn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,bn),qo.copy(e.boundingBox).applyMatrix4(bn),this.boundingBox.union(qo)}computeBoundingSphere(){const e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Nn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,bn),qn.copy(e.boundingSphere).applyMatrix4(bn),this.boundingSphere.union(qn)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){const i=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,a=e*r+1;for(let o=0;o<i.length;o++)i[o]=s[a+o]}raycast(e,t){const i=this.matrixWorld,s=this.count;if(Xn.geometry=this.geometry,Xn.material=this.material,Xn.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),qn.copy(this.boundingSphere),qn.applyMatrix4(i),e.ray.intersectsSphere(qn)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,bn),Xo.multiplyMatrices(i,bn),Xn.matrixWorld=Xo,Xn.raycast(e,Os);for(let a=0,o=Os.length;a<o;a++){const c=Os[a];c.instanceId=r,c.object=this,t.push(c)}Os.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new ki(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){const i=t.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new Dn(new Float32Array(s*this.count),s,this.count,$a,jt));const r=this.morphTexture.source.data.data;let a=0;for(let l=0;l<i.length;l++)a+=i[l];const o=this.geometry.morphTargetsRelative?1:1-a,c=s*e;return r[c]=o,r.set(i,c+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const Qi=new Nn,vh=new Oe(.5,.5),Bs=new W;class fs{constructor(e=new Ei,t=new Ei,i=new Ei,s=new Ei,r=new Ei,a=new Ei){this.planes=[e,t,i,s,r,a]}set(e,t,i,s,r,a){const o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(i),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){const t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=hi,i=!1){const s=this.planes,r=e.elements,a=r[0],o=r[1],c=r[2],l=r[3],d=r[4],f=r[5],h=r[6],u=r[7],m=r[8],M=r[9],g=r[10],p=r[11],S=r[12],T=r[13],x=r[14],R=r[15];if(s[0].setComponents(l-a,u-d,p-m,R-S).normalize(),s[1].setComponents(l+a,u+d,p+m,R+S).normalize(),s[2].setComponents(l+o,u+f,p+M,R+T).normalize(),s[3].setComponents(l-o,u-f,p-M,R-T).normalize(),i)s[4].setComponents(c,h,g,x).normalize(),s[5].setComponents(l-c,u-h,p-g,R-x).normalize();else if(s[4].setComponents(l-c,u-h,p-g,R-x).normalize(),t===hi)s[5].setComponents(l+c,u+h,p+g,R+x).normalize();else if(t===hs)s[5].setComponents(c,h,g,x).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Qi.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Qi.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Qi)}intersectsSprite(e){Qi.center.set(0,0,0);const t=vh.distanceTo(e.center);return Qi.radius=.7071067811865476+t,Qi.applyMatrix4(e.matrixWorld),this.intersectsSphere(Qi)}intersectsSphere(e){const t=this.planes,i=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(e){const t=this.planes;for(let i=0;i<6;i++){const s=t[i];if(Bs.x=s.normal.x>0?e.max.x:e.min.x,Bs.y=s.normal.y>0?e.max.y:e.min.y,Bs.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Bs)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}const Yo=new Je;class ro{constructor(){this.coordinateSystem=hi,this._frustums=[],this._count=0}setFromArrayCamera(e){const t=e.cameras,i=this._frustums;for(let s=0;s<t.length;s++){const r=t[s];Yo.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),i[s]===void 0&&(i[s]=new fs),i[s].setFromProjectionMatrix(Yo,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){const t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsObject(e))return!0;return!1}intersectsSprite(e){const t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSprite(e))return!0;return!1}intersectsSphere(e){const t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSphere(e))return!0;return!1}intersectsBox(e){const t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsBox(e))return!0;return!1}containsPoint(e){const t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;const t=this._frustums,i=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new fs),t[s].copy(i[s]);return this._count=e._count,this}clone(){return new ro().copy(this)}}class mc extends qi{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Ne(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}const dr=new W,hr=new W,Ko=new Je,Yn=new no,Gs=new Nn,zr=new W,Zo=new W;class _h extends Et{constructor(e=new ti,t=new mc){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,i=[0];for(let s=1,r=t.count;s<r;s++)dr.fromBufferAttribute(t,s-1),hr.fromBufferAttribute(t,s),i[s]=i[s-1],i[s]+=dr.distanceTo(hr);e.setAttribute("lineDistance",new Mt(i,1))}else Ue("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){const i=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Gs.copy(i.boundingSphere),Gs.applyMatrix4(s),Gs.radius+=r,e.ray.intersectsSphere(Gs)===!1)return;Ko.copy(s).invert(),Yn.copy(e.ray).applyMatrix4(Ko);const o=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,l=this.isLineSegments?2:1,d=i.index,h=i.attributes.position;if(d!==null){const u=Math.max(0,a.start),m=Math.min(d.count,a.start+a.count);for(let M=u,g=m-1;M<g;M+=l){const p=d.getX(M),S=d.getX(M+1),T=ks(this,e,Yn,c,p,S,M);T&&t.push(T)}if(this.isLineLoop){const M=d.getX(m-1),g=d.getX(u),p=ks(this,e,Yn,c,M,g,m-1);p&&t.push(p)}}else{const u=Math.max(0,a.start),m=Math.min(h.count,a.start+a.count);for(let M=u,g=m-1;M<g;M+=l){const p=ks(this,e,Yn,c,M,M+1,M);p&&t.push(p)}if(this.isLineLoop){const M=ks(this,e,Yn,c,m-1,u,m-1);M&&t.push(M)}}}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}}function ks(n,e,t,i,s,r,a){const o=n.geometry.attributes.position;if(dr.fromBufferAttribute(o,s),hr.fromBufferAttribute(o,r),t.distanceSqToSegment(dr,hr,zr,Zo)>i)return;zr.applyMatrix4(n.matrixWorld);const l=e.ray.origin.distanceTo(zr);if(!(l<e.near||l>e.far))return{distance:l,point:Zo.clone().applyMatrix4(n.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:n}}const $o=new W,jo=new W;class Sh extends _h{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,i=[];for(let s=0,r=t.count;s<r;s+=2)$o.fromBufferAttribute(t,s),jo.fromBufferAttribute(t,s+1),i[s]=s===0?0:i[s-1],i[s+1]=i[s]+$o.distanceTo(jo);e.setAttribute("lineDistance",new Mt(i,1))}else Ue("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class gc extends Bt{constructor(e=[],t=Ln,i,s,r,a,o,c,l,d){super(e,t,i,s,r,a,o,c,l,d),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class Mh extends Bt{constructor(e,t,i,s,r,a,o,c,l){super(e,t,i,s,r,a,o,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}}class ln extends Bt{constructor(e,t,i=_i,s,r,a,o=wt,c=wt,l,d=Wi,f=1){if(d!==Wi&&d!==Ci)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const h={width:e,height:t,depth:f};super(h,s,r,a,o,c,d,i,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new io(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}}class vc extends ln{constructor(e,t=_i,i=Ln,s,r,a=wt,o=wt,c,l=Wi){const d={width:e,height:e,depth:1},f=[d,d,d,d,d,d];super(e,e,t,i,s,r,a,o,c,l),this.image=f,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}}class _c extends Bt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class Un extends ti{constructor(e=1,t=1,i=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:s,heightSegments:r,depthSegments:a};const o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);const c=[],l=[],d=[],f=[];let h=0,u=0;m("z","y","x",-1,-1,i,t,e,a,r,0),m("z","y","x",1,-1,i,t,-e,a,r,1),m("x","z","y",1,1,e,i,t,s,a,2),m("x","z","y",1,-1,e,i,-t,s,a,3),m("x","y","z",1,-1,e,t,i,s,r,4),m("x","y","z",-1,-1,e,t,-i,s,r,5),this.setIndex(c),this.setAttribute("position",new Mt(l,3)),this.setAttribute("normal",new Mt(d,3)),this.setAttribute("uv",new Mt(f,2));function m(M,g,p,S,T,x,R,w,v,b,L){const C=x/v,D=R/b,F=x/2,U=R/2,E=w/2,I=v+1,B=b+1;let z=0,J=0;const P=new W;for(let O=0;O<B;O++){const V=O*D-U;for(let te=0;te<I;te++){const ue=te*C-F;P[M]=ue*S,P[g]=V*T,P[p]=E,l.push(P.x,P.y,P.z),P[M]=0,P[g]=0,P[p]=w>0?1:-1,d.push(P.x,P.y,P.z),f.push(te/v),f.push(1-O/b),z+=1}}for(let O=0;O<b;O++)for(let V=0;V<v;V++){const te=h+V+I*O,ue=h+V+I*(O+1),H=h+(V+1)+I*(O+1),se=h+(V+1)+I*O;c.push(te,ue,se),c.push(ue,H,se),J+=6}o.addGroup(u,J,L),u+=J,h+=z}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Un(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}class ao extends ti{constructor(e=1,t=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:i,thetaLength:s},t=Math.max(3,t);const r=[],a=[],o=[],c=[],l=new W,d=new Oe;a.push(0,0,0),o.push(0,0,1),c.push(.5,.5);for(let f=0,h=3;f<=t;f++,h+=3){const u=i+f/t*s;l.x=e*Math.cos(u),l.y=e*Math.sin(u),a.push(l.x,l.y,l.z),o.push(0,0,1),d.x=(a[h]/e+1)/2,d.y=(a[h+1]/e+1)/2,c.push(d.x,d.y)}for(let f=1;f<=t;f++)r.push(f,f+1,0);this.setIndex(r),this.setAttribute("position",new Mt(a,3)),this.setAttribute("normal",new Mt(o,3)),this.setAttribute("uv",new Mt(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ao(e.radius,e.segments,e.thetaStart,e.thetaLength)}}class pr extends ti{constructor(e=1,t=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:s};const r=e/2,a=t/2,o=Math.floor(i),c=Math.floor(s),l=o+1,d=c+1,f=e/o,h=t/c,u=[],m=[],M=[],g=[];for(let p=0;p<d;p++){const S=p*h-a;for(let T=0;T<l;T++){const x=T*f-r;m.push(x,-S,0),M.push(0,0,1),g.push(T/o),g.push(1-p/c)}}for(let p=0;p<c;p++)for(let S=0;S<o;S++){const T=S+l*p,x=S+l*(p+1),R=S+1+l*(p+1),w=S+1+l*p;u.push(T,x,w),u.push(x,R,w)}this.setIndex(u),this.setAttribute("position",new Mt(m,3)),this.setAttribute("normal",new Mt(M,3)),this.setAttribute("uv",new Mt(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new pr(e.width,e.height,e.widthSegments,e.heightSegments)}}function Fn(n){const e={};for(const t in n){e[t]={};for(const i in n[t]){const s=n[t][i];if(Jo(s))s.isRenderTargetTexture?(Ue("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=s.clone();else if(Array.isArray(s))if(Jo(s[0])){const r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();e[t][i]=r}else e[t][i]=s.slice();else e[t][i]=s}}return e}function kt(n){const e={};for(let t=0;t<n.length;t++){const i=Fn(n[t]);for(const s in i)e[s]=i[s]}return e}function Jo(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function xh(n){const e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function Sc(n){const e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:tt.workingColorSpace}const Vi={clone:Fn,merge:kt};var bh=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,yh=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Yt extends qi{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=bh,this.fragmentShader=yh,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Fn(e.uniforms),this.uniformsGroups=xh(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const s in this.uniforms){const a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const i={};for(const s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(const i in e.uniforms){const s=e.uniforms[i];switch(this.uniforms[i]={},s.type){case"t":this.uniforms[i].value=t[s.value]||null;break;case"c":this.uniforms[i].value=new Ne().setHex(s.value);break;case"v2":this.uniforms[i].value=new Oe().fromArray(s.value);break;case"v3":this.uniforms[i].value=new W().fromArray(s.value);break;case"v4":this.uniforms[i].value=new St().fromArray(s.value);break;case"m3":this.uniforms[i].value=new We().fromArray(s.value);break;case"m4":this.uniforms[i].value=new Je().fromArray(s.value);break;default:this.uniforms[i].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(const i in e.extensions)this.extensions[i]=e.extensions[i];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}}class Mc extends Yt{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class ur extends qi{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ne(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ne(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=cs,this.normalScale=new Oe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Fi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class wh extends ur{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Oe(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return je(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new Ne(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Ne(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Ne(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return Pn('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){Pn('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}}class Th extends qi{constructor(e){super(),this.isMeshNormalMaterial=!0,this.type="MeshNormalMaterial",this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=cs,this.normalScale=new Oe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.flatShading=!1,this.setValues(e)}copy(e){return super.copy(e),this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.flatShading=e.flatShading,this}}class Eh extends qi{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Ne(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ne(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=cs,this.normalScale=new Oe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Fi,this.combine=ka,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class Ah extends qi{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=_d,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class Rh extends qi{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}const Qo={enabled:!1,files:{},add:function(n,e){this.enabled!==!1&&(el(n)||(this.files[n]=e))},get:function(n){if(this.enabled!==!1&&!el(n))return this.files[n]},remove:function(n){delete this.files[n]},clear:function(){this.files={}}};function el(n){try{const e=n.slice(n.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}class Ph{constructor(e,t,i){const s=this;let r=!1,a=0,o=0,c;const l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this._abortController=null,this.itemStart=function(d){o++,r===!1&&s.onStart!==void 0&&s.onStart(d,a,o),r=!0},this.itemEnd=function(d){a++,s.onProgress!==void 0&&s.onProgress(d,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(d){s.onError!==void 0&&s.onError(d)},this.resolveURL=function(d){return d=d.normalize("NFC"),c?c(d):d},this.setURLModifier=function(d){return c=d,this},this.addHandler=function(d,f){return l.push(d,f),this},this.removeHandler=function(d){const f=l.indexOf(d);return f!==-1&&l.splice(f,2),this},this.getHandler=function(d){for(let f=0,h=l.length;f<h;f+=2){const u=l[f],m=l[f+1];if(u.global&&(u.lastIndex=0),u.test(d))return m}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}}const Ch=new Ph;class oo{constructor(e){this.manager=e!==void 0?e:Ch,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){const i=this;return new Promise(function(s,r){i.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}}oo.DEFAULT_MATERIAL_NAME="__DEFAULT";const Ti={};class Lh extends Error{constructor(e,t){super(e),this.response=t}}class Dh extends oo{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,i,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const r=Qo.get(`file:${e}`);if(r!==void 0){this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0);return}if(Ti[e]!==void 0){Ti[e].push({onLoad:t,onProgress:i,onError:s});return}Ti[e]=[],Ti[e].push({onLoad:t,onProgress:i,onError:s});const a=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",priority:this.priority,cache:this.cache,signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),o=this.mimeType,c=this.responseType;fetch(a).then(l=>{if(l.status===200||l.status===0){if(l.status===0&&Ue("FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||l.body===void 0||l.body.getReader===void 0)return l;const d=Ti[e],f=l.body.getReader(),h=l.headers.get("X-File-Size")||l.headers.get("Content-Length"),u=h?parseInt(h):0,m=u!==0;let M=0;const g=new ReadableStream({start(p){S();function S(){f.read().then(({done:T,value:x})=>{if(T)p.close();else{M+=x.byteLength;const R=new ProgressEvent("progress",{lengthComputable:m,loaded:M,total:u});for(let w=0,v=d.length;w<v;w++){const b=d[w];b.onProgress&&b.onProgress(R)}p.enqueue(x),S()}},T=>{p.error(T)})}}});return new Response(g)}else throw new Lh(`fetch for "${l.url}" responded with ${l.status}: ${l.statusText}`,l)}).then(l=>{switch(c){case"arraybuffer":return l.arrayBuffer();case"blob":return l.blob();case"document":return l.text().then(d=>new DOMParser().parseFromString(d,o));case"json":return l.json();default:if(o==="")return l.text();{const f=/charset="?([^;"\s]*)"?/i.exec(o),h=f&&f[1]?f[1].toLowerCase():void 0,u=new TextDecoder(h);return l.arrayBuffer().then(m=>u.decode(m))}}}).then(l=>{Qo.add(`file:${e}`,l);const d=Ti[e];delete Ti[e];for(let f=0,h=d.length;f<h;f++){const u=d[f];u.onLoad&&u.onLoad(l)}}).catch(l=>{const d=Ti[e];if(d===void 0)throw this.manager.itemError(e),l;delete Ti[e];for(let f=0,h=d.length;f<h;f++){const u=d[f];u.onError&&u.onError(l)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}}class Fh extends oo{constructor(e){super(e)}load(e,t,i,s){const r=this,a=new Dn,o=new Dh(this.manager);return o.setPriority(this.priority),o.setCache(this.cache),o.setResponseType("arraybuffer"),o.setRequestHeader(this.requestHeader),o.setPath(this.path),o.setWithCredentials(r.withCredentials),o.load(e,function(c){let l;try{l=r.parse(c)}catch(d){s!==void 0?s(d):ot(d);return}r._applyTexData(a,l),t&&t(a,l)},i,s),a}createDataTexture(e){const t=new Dn;return this._applyTexData(t,this.parse(e)),t}_applyTexData(e,t){t.image!==void 0?e.image=t.image:t.data!==void 0&&(e.image.width=t.width,e.image.height=t.height,e.image.data=t.data),e.wrapS=t.wrapS!==void 0?t.wrapS:ci,e.wrapT=t.wrapT!==void 0?t.wrapT:ci,e.magFilter=t.magFilter!==void 0?t.magFilter:Tt,e.minFilter=t.minFilter!==void 0?t.minFilter:Tt,e.anisotropy=t.anisotropy!==void 0?t.anisotropy:1,t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.mipmaps!==void 0&&(e.mipmaps=t.mipmaps,e.minFilter=Pi),t.mipmapCount===1&&(e.minFilter=Tt),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),e.needsUpdate=!0}}class lo extends Et{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ne(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}}class Ih extends lo{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Et.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ne(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){const t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}}const Vr=new Je,tl=new W,il=new W;class xc{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Oe(512,512),this.mapType=qt,this.map=null,this.mapPass=null,this.matrix=new Je,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new fs,this._frameExtents=new Oe(1,1),this._viewportCount=1,this._viewports=[new St(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera;tl.setFromMatrixPosition(e.matrixWorld),t.position.copy(tl),il.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(il),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,i,s){Vr.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),i.setFromProjectionMatrix(Vr,e.coordinateSystem,e.reversedDepth);const r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,c=s?s.x/r.x:0,l=s?s.y/r.y:0;e.coordinateSystem===hs||e.reversedDepth?t.set(.5*a,0,0,.5*a+c,0,.5*o,0,.5*o+l,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+c,0,.5*o,0,.5*o+l,0,0,.5,.5,0,0,0,1),t.multiply(Vr)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}const zs=new W,Vs=new ui,fi=new W;class bc extends Et{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Je,this.projectionMatrix=new Je,this.projectionMatrixInverse=new Je,this.coordinateSystem=hi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(zs,Vs,fi),fi.x===1&&fi.y===1&&fi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(zs,Vs,fi.set(1,1,1)).invert()}updateWorldMatrix(e,t,i=!1){super.updateWorldMatrix(e,t,i),this.matrixWorld.decompose(zs,Vs,fi),fi.x===1&&fi.y===1&&fi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(zs,Vs,fi.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}}const Gi=new W,nl=new Oe,sl=new Oe;class Qt extends bc{constructor(e=50,t=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=us*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(is*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return us*2*Math.atan(Math.tan(is*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){Gi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Gi.x,Gi.y).multiplyScalar(-e/Gi.z),Gi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Gi.x,Gi.y).multiplyScalar(-e/Gi.z)}getViewSize(e,t){return this.getViewBounds(e,nl,sl),t.subVectors(sl,nl)}setViewOffset(e,t,i,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(is*.5*this.fov)/this.zoom,i=2*t,s=this.aspect*i,r=-.5*s;const a=this.view;if(this.view!==null&&this.view.enabled){const c=a.fullWidth,l=a.fullHeight;r+=a.offsetX*s/c,t-=a.offsetY*i/l,s*=a.width/c,i*=a.height/l}const o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}class Nh extends xc{constructor(){super(new Qt(90,1,.5,500)),this.isPointLightShadow=!0}}class Uh extends lo{constructor(e,t,i=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=s,this.shadow=new Nh}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}}class co extends bc{constructor(e=-1,t=1,i=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let r=i-e,a=i+e,o=s+t,c=s-t;if(this.view!==null&&this.view.enabled){const l=(this.right-this.left)/this.view.fullWidth/this.zoom,d=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,a=r+l*this.view.width,o-=d*this.view.offsetY,c=o-d*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}class Oh extends xc{constructor(){super(new co(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Hr extends lo{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Et.DEFAULT_UP),this.updateMatrix(),this.target=new Et,this.shadow=new Oh}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}}const yn=-90,wn=1;class Oa extends Et{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new Qt(yn,wn,e,t);s.layers=this.layers,this.add(s);const r=new Qt(yn,wn,e,t);r.layers=this.layers,this.add(r);const a=new Qt(yn,wn,e,t);a.layers=this.layers,this.add(a);const o=new Qt(yn,wn,e,t);o.layers=this.layers,this.add(o);const c=new Qt(yn,wn,e,t);c.layers=this.layers,this.add(c);const l=new Qt(yn,wn,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[i,s,r,a,o,c]=t;for(const l of t)this.remove(l);if(e===hi)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===hs)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[r,a,o,c,l,d]=this.children,f=e.getRenderTarget(),h=e.getActiveCubeFace(),u=e.getActiveMipmapLevel(),m=e.xr.enabled;e.xr.enabled=!1;const M=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let g=!1;e.isWebGLRenderer===!0?g=e.state.buffers.depth.getReversed():g=e.reversedDepthBuffer,e.setRenderTarget(i,0,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(i,1,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(i,2,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(i,3,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),e.setRenderTarget(i,4,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),i.texture.mipmapsAutoUpdate=M,e.setRenderTarget(i,5,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,d),e.setRenderTarget(f,h,u),e.xr.enabled=m,i.texture.needsPMREMUpdate=!0}}class Bh extends Qt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}}class Gh{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(e){this._document=e,e.hidden!==void 0&&(this._pageVisibilityHandler=kh.bind(this),e.addEventListener("visibilitychange",this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener("visibilitychange",this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(e){return this._timescale=e,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(e){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(e!==void 0?e:performance.now())-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}}function kh(){this._document.hidden===!1&&this.reset()}class rl{constructor(e=1,t=0,i=0){this.radius=e,this.phi=t,this.theta=i}set(e,t,i){return this.radius=e,this.phi=t,this.theta=i,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=je(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,i){return this.radius=Math.sqrt(e*e+t*t+i*i),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,i),this.phi=Math.acos(je(t/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}}class zh extends Sh{constructor(e=10,t=10,i=4473924,s=8947848){i=new Ne(i),s=new Ne(s);const r=t/2,a=e/t,o=e/2,c=[],l=[];for(let h=0,u=0,m=-o;h<=t;h++,m+=a){c.push(-o,0,m,o,0,m),c.push(m,0,-o,m,0,o);const M=h===r?i:s;M.toArray(l,u),u+=3,M.toArray(l,u),u+=3,M.toArray(l,u),u+=3,M.toArray(l,u),u+=3}const d=new ti;d.setAttribute("position",new Mt(c,3)),d.setAttribute("color",new Mt(l,3));const f=new mc({vertexColors:!0,toneMapped:!1});super(d,f),this.type="GridHelper"}dispose(){super.dispose(),this.geometry.dispose(),this.material.dispose()}}class Vh extends Xi{constructor(e,t=null){super(),this.object=e,this.domElement=t,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(e){this.domElement!==null&&this.disconnect(),this.domElement=e}disconnect(){}dispose(){}update(){}}function al(n,e,t,i){const s=Hh(i);switch(t){case ec:return n*e;case $a:return n*e/s.components*s.byteLength;case ja:return n*e/s.components*s.byteLength;case on:return n*e*2/s.components*s.byteLength;case Ja:return n*e*2/s.components*s.byteLength;case tc:return n*e*3/s.components*s.byteLength;case di:return n*e*4/s.components*s.byteLength;case Qa:return n*e*4/s.components*s.byteLength;case Qs:case er:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case tr:case ir:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case la:case da:return Math.max(n,16)*Math.max(e,8)/4;case oa:case ca:return Math.max(n,8)*Math.max(e,8)/2;case ha:case ua:case pa:case ma:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case fa:case ar:case ga:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case va:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case _a:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case Sa:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case Ma:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case xa:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case ba:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case ya:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case wa:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case Ta:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case Ea:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case Aa:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case Ra:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case Pa:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case Ca:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case La:case Da:case Fa:return Math.ceil(n/4)*Math.ceil(e/4)*16;case Ia:case Na:return Math.ceil(n/4)*Math.ceil(e/4)*8;case or:case Ua:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Hh(n){switch(n){case qt:case $l:return{byteLength:1,components:1};case ls:case jl:case Ft:return{byteLength:2,components:1};case Ka:case Za:return{byteLength:2,components:4};case _i:case Ya:case jt:return{byteLength:4,components:1};case Jl:case Ql:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Ga}}));typeof window<"u"&&(window.__THREE__?Ue("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Ga);/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function yc(){let n=null,e=!1,t=null,i=null;function s(r,a){i=n.requestAnimationFrame(s),t(r,a)}return{start:function(){e!==!0&&t!==null&&n!==null&&(i=n.requestAnimationFrame(s),e=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){n=r}}}function Wh(n){const e=new WeakMap;function t(o,c){const l=o.array,d=o.usage,f=l.byteLength,h=n.createBuffer();n.bindBuffer(c,h),n.bufferData(c,l,d),o.onUploadCallback();let u;if(l instanceof Float32Array)u=n.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)u=n.HALF_FLOAT;else if(l instanceof Uint16Array)o.isFloat16BufferAttribute?u=n.HALF_FLOAT:u=n.UNSIGNED_SHORT;else if(l instanceof Int16Array)u=n.SHORT;else if(l instanceof Uint32Array)u=n.UNSIGNED_INT;else if(l instanceof Int32Array)u=n.INT;else if(l instanceof Int8Array)u=n.BYTE;else if(l instanceof Uint8Array)u=n.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)u=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:h,type:u,bytesPerElement:l.BYTES_PER_ELEMENT,version:o.version,size:f}}function i(o,c,l){const d=c.array,f=c.updateRanges;if(n.bindBuffer(l,o),f.length===0)n.bufferSubData(l,0,d);else{f.sort((u,m)=>u.start-m.start);let h=0;for(let u=1;u<f.length;u++){const m=f[h],M=f[u];M.start<=m.start+m.count+1?m.count=Math.max(m.count,M.start+M.count-m.start):(++h,f[h]=M)}f.length=h+1;for(let u=0,m=f.length;u<m;u++){const M=f[u];n.bufferSubData(l,M.start*d.BYTES_PER_ELEMENT,d,M.start,M.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);const c=e.get(o);c&&(n.deleteBuffer(c.buffer),e.delete(o))}function a(o,c){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const d=e.get(o);(!d||d.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const l=e.get(o);if(l===void 0)e.set(o,t(o,c));else if(l.version<o.version){if(l.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(l.buffer,o,c),l.version=o.version}}return{get:s,remove:r,update:a}}var Xh=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,qh=`#ifdef USE_ALPHAHASH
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
#endif`,Yh=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Kh=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Zh=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,$h=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,jh=`#ifdef USE_AOMAP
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
#endif`,Jh=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Qh=`#ifdef USE_BATCHING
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
#endif`,eu=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,tu=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,iu=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,nu=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,su=`#ifdef USE_IRIDESCENCE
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
#endif`,ru=`#ifdef USE_BUMPMAP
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
#endif`,au=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,ou=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,lu=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,cu=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,du=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,hu=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,uu=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,fu=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,pu=`#define PI 3.141592653589793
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
} // validated`,mu=`vec3 transformedNormal = objectNormal;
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
#endif`,gu=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,vu=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,_u=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Su=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Mu="gl_FragColor = linearToOutputTexel( gl_FragColor );",xu=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,bu=`#ifdef USE_ENVMAP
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
#endif`,yu=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,wu=`#ifdef USE_ENVMAP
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
#endif`,Tu=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Eu=`#ifdef USE_ENVMAP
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
#endif`,Au=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Ru=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Pu=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Cu=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Lu=`#ifdef USE_GRADIENTMAP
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
}`,Du=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Fu=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Iu=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Nu=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Uu=`#ifdef USE_ENVMAP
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
#endif`,Ou=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Bu=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Gu=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,ku=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,zu=`PhysicalMaterial material;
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
#endif`,Vu=`uniform sampler2D dfgLUT;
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
}`,Hu=`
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
#endif`,Wu=`#if defined( RE_IndirectDiffuse )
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
#endif`,Xu=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,qu=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Yu=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Ku=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Zu=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,$u=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,ju=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Ju=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Qu=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,ef=`#if defined( USE_POINTS_UV )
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
#endif`,tf=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,nf=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,sf=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,rf=`#if defined( USE_MORPHCOLORS )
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
#endif`,af=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,of=`#ifdef USE_MORPHTARGETS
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
#endif`,lf=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,cf=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,df=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,hf=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,uf=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,ff=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,pf=`#ifdef USE_NORMALMAP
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
#endif`,mf=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,gf=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,vf=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,_f=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Sf=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Mf=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,xf=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,bf=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,yf=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,wf=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Tf=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Ef=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Af=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Rf=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Pf=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Cf=`float getShadowMask() {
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
}`,Lf=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Df=`#ifdef USE_SKINNING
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
#endif`,Ff=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,If=`#ifdef USE_SKINNING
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
#endif`,Nf=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Uf=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Of=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Bf=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Gf=`#ifdef USE_TRANSMISSION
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
#endif`,kf=`#ifdef USE_TRANSMISSION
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
#endif`,zf=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Vf=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Hf=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Wf=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const Xf=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,qf=`uniform sampler2D t2D;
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
}`,Yf=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Kf=`uniform float backgroundBlurriness;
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
}`,Zf=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,$f=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,jf=`#include <common>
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
}`,Jf=`#if DEPTH_PACKING == 3200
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
}`,Qf=`#define DISTANCE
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
}`,ep=`#define DISTANCE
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
}`,tp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,ip=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,np=`uniform float scale;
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
}`,sp=`uniform vec3 diffuse;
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
}`,rp=`#include <common>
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
}`,ap=`uniform vec3 diffuse;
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
}`,op=`#define LAMBERT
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
}`,lp=`#define LAMBERT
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
}`,cp=`#define MATCAP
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
}`,dp=`#define MATCAP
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
}`,hp=`#define NORMAL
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
}`,up=`#define NORMAL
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
}`,fp=`#define PHONG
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
}`,pp=`#define PHONG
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
}`,mp=`#define STANDARD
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
}`,gp=`#define STANDARD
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
}`,vp=`#define TOON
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
}`,_p=`#define TOON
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
}`,Sp=`uniform float size;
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
}`,Mp=`uniform vec3 diffuse;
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
}`,xp=`#include <common>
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
}`,bp=`uniform vec3 color;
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
}`,yp=`uniform float rotation;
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
}`,wp=`uniform vec3 diffuse;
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
}`,$e={alphahash_fragment:Xh,alphahash_pars_fragment:qh,alphamap_fragment:Yh,alphamap_pars_fragment:Kh,alphatest_fragment:Zh,alphatest_pars_fragment:$h,aomap_fragment:jh,aomap_pars_fragment:Jh,batching_pars_vertex:Qh,batching_vertex:eu,begin_vertex:tu,beginnormal_vertex:iu,bsdfs:nu,iridescence_fragment:su,bumpmap_pars_fragment:ru,clipping_planes_fragment:au,clipping_planes_pars_fragment:ou,clipping_planes_pars_vertex:lu,clipping_planes_vertex:cu,color_fragment:du,color_pars_fragment:hu,color_pars_vertex:uu,color_vertex:fu,common:pu,defaultnormal_vertex:mu,displacementmap_pars_vertex:gu,displacementmap_vertex:vu,emissivemap_fragment:_u,emissivemap_pars_fragment:Su,colorspace_fragment:Mu,colorspace_pars_fragment:xu,envmap_fragment:bu,envmap_common_pars_fragment:yu,envmap_pars_fragment:wu,envmap_pars_vertex:Tu,envmap_physical_pars_fragment:Uu,envmap_vertex:Eu,fog_vertex:Au,fog_pars_vertex:Ru,fog_fragment:Pu,fog_pars_fragment:Cu,gradientmap_pars_fragment:Lu,lightmap_pars_fragment:Du,lights_lambert_fragment:Fu,lights_lambert_pars_fragment:Iu,lights_pars_begin:Nu,lights_toon_fragment:Ou,lights_toon_pars_fragment:Bu,lights_phong_fragment:Gu,lights_phong_pars_fragment:ku,lights_physical_fragment:zu,lights_physical_pars_fragment:Vu,lights_fragment_begin:Hu,lights_fragment_maps:Wu,lights_fragment_end:Xu,lightprobes_pars_fragment:qu,logdepthbuf_fragment:Yu,logdepthbuf_pars_fragment:Ku,logdepthbuf_pars_vertex:Zu,logdepthbuf_vertex:$u,map_fragment:ju,map_pars_fragment:Ju,map_particle_fragment:Qu,map_particle_pars_fragment:ef,metalnessmap_fragment:tf,metalnessmap_pars_fragment:nf,morphinstance_vertex:sf,morphcolor_vertex:rf,morphnormal_vertex:af,morphtarget_pars_vertex:of,morphtarget_vertex:lf,normal_fragment_begin:cf,normal_fragment_maps:df,normal_pars_fragment:hf,normal_pars_vertex:uf,normal_vertex:ff,normalmap_pars_fragment:pf,clearcoat_normal_fragment_begin:mf,clearcoat_normal_fragment_maps:gf,clearcoat_pars_fragment:vf,iridescence_pars_fragment:_f,opaque_fragment:Sf,packing:Mf,premultiplied_alpha_fragment:xf,project_vertex:bf,dithering_fragment:yf,dithering_pars_fragment:wf,roughnessmap_fragment:Tf,roughnessmap_pars_fragment:Ef,shadowmap_pars_fragment:Af,shadowmap_pars_vertex:Rf,shadowmap_vertex:Pf,shadowmask_pars_fragment:Cf,skinbase_vertex:Lf,skinning_pars_vertex:Df,skinning_vertex:Ff,skinnormal_vertex:If,specularmap_fragment:Nf,specularmap_pars_fragment:Uf,tonemapping_fragment:Of,tonemapping_pars_fragment:Bf,transmission_fragment:Gf,transmission_pars_fragment:kf,uv_pars_fragment:zf,uv_pars_vertex:Vf,uv_vertex:Hf,worldpos_vertex:Wf,background_vert:Xf,background_frag:qf,backgroundCube_vert:Yf,backgroundCube_frag:Kf,cube_vert:Zf,cube_frag:$f,depth_vert:jf,depth_frag:Jf,distance_vert:Qf,distance_frag:ep,equirect_vert:tp,equirect_frag:ip,linedashed_vert:np,linedashed_frag:sp,meshbasic_vert:rp,meshbasic_frag:ap,meshlambert_vert:op,meshlambert_frag:lp,meshmatcap_vert:cp,meshmatcap_frag:dp,meshnormal_vert:hp,meshnormal_frag:up,meshphong_vert:fp,meshphong_frag:pp,meshphysical_vert:mp,meshphysical_frag:gp,meshtoon_vert:vp,meshtoon_frag:_p,points_vert:Sp,points_frag:Mp,shadow_vert:xp,shadow_frag:bp,sprite_vert:yp,sprite_frag:wp},ye={common:{diffuse:{value:new Ne(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new We},alphaMap:{value:null},alphaMapTransform:{value:new We},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new We}},envmap:{envMap:{value:null},envMapRotation:{value:new We},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new We}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new We}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new We},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new We},normalScale:{value:new Oe(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new We},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new We}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new We}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new We}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ne(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Ne(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new We},alphaTest:{value:0},uvTransform:{value:new We}},sprite:{diffuse:{value:new Ne(16777215)},opacity:{value:1},center:{value:new Oe(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new We},alphaMap:{value:null},alphaMapTransform:{value:new We},alphaTest:{value:0}}},gi={basic:{uniforms:kt([ye.common,ye.specularmap,ye.envmap,ye.aomap,ye.lightmap,ye.fog]),vertexShader:$e.meshbasic_vert,fragmentShader:$e.meshbasic_frag},lambert:{uniforms:kt([ye.common,ye.specularmap,ye.envmap,ye.aomap,ye.lightmap,ye.emissivemap,ye.bumpmap,ye.normalmap,ye.displacementmap,ye.fog,ye.lights,{emissive:{value:new Ne(0)},envMapIntensity:{value:1}}]),vertexShader:$e.meshlambert_vert,fragmentShader:$e.meshlambert_frag},phong:{uniforms:kt([ye.common,ye.specularmap,ye.envmap,ye.aomap,ye.lightmap,ye.emissivemap,ye.bumpmap,ye.normalmap,ye.displacementmap,ye.fog,ye.lights,{emissive:{value:new Ne(0)},specular:{value:new Ne(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:$e.meshphong_vert,fragmentShader:$e.meshphong_frag},standard:{uniforms:kt([ye.common,ye.envmap,ye.aomap,ye.lightmap,ye.emissivemap,ye.bumpmap,ye.normalmap,ye.displacementmap,ye.roughnessmap,ye.metalnessmap,ye.fog,ye.lights,{emissive:{value:new Ne(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:$e.meshphysical_vert,fragmentShader:$e.meshphysical_frag},toon:{uniforms:kt([ye.common,ye.aomap,ye.lightmap,ye.emissivemap,ye.bumpmap,ye.normalmap,ye.displacementmap,ye.gradientmap,ye.fog,ye.lights,{emissive:{value:new Ne(0)}}]),vertexShader:$e.meshtoon_vert,fragmentShader:$e.meshtoon_frag},matcap:{uniforms:kt([ye.common,ye.bumpmap,ye.normalmap,ye.displacementmap,ye.fog,{matcap:{value:null}}]),vertexShader:$e.meshmatcap_vert,fragmentShader:$e.meshmatcap_frag},points:{uniforms:kt([ye.points,ye.fog]),vertexShader:$e.points_vert,fragmentShader:$e.points_frag},dashed:{uniforms:kt([ye.common,ye.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:$e.linedashed_vert,fragmentShader:$e.linedashed_frag},depth:{uniforms:kt([ye.common,ye.displacementmap]),vertexShader:$e.depth_vert,fragmentShader:$e.depth_frag},normal:{uniforms:kt([ye.common,ye.bumpmap,ye.normalmap,ye.displacementmap,{opacity:{value:1}}]),vertexShader:$e.meshnormal_vert,fragmentShader:$e.meshnormal_frag},sprite:{uniforms:kt([ye.sprite,ye.fog]),vertexShader:$e.sprite_vert,fragmentShader:$e.sprite_frag},background:{uniforms:{uvTransform:{value:new We},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:$e.background_vert,fragmentShader:$e.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new We}},vertexShader:$e.backgroundCube_vert,fragmentShader:$e.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:$e.cube_vert,fragmentShader:$e.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:$e.equirect_vert,fragmentShader:$e.equirect_frag},distance:{uniforms:kt([ye.common,ye.displacementmap,{referencePosition:{value:new W},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:$e.distance_vert,fragmentShader:$e.distance_frag},shadow:{uniforms:kt([ye.lights,ye.fog,{color:{value:new Ne(0)},opacity:{value:1}}]),vertexShader:$e.shadow_vert,fragmentShader:$e.shadow_frag}};gi.physical={uniforms:kt([gi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new We},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new We},clearcoatNormalScale:{value:new Oe(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new We},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new We},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new We},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new We},sheen:{value:0},sheenColor:{value:new Ne(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new We},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new We},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new We},transmissionSamplerSize:{value:new Oe},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new We},attenuationDistance:{value:0},attenuationColor:{value:new Ne(0)},specularColor:{value:new Ne(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new We},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new We},anisotropyVector:{value:new Oe},anisotropyMap:{value:null},anisotropyMapTransform:{value:new We}}]),vertexShader:$e.meshphysical_vert,fragmentShader:$e.meshphysical_frag};const Hs={r:0,b:0,g:0},Tp=new Je,wc=new We;wc.set(-1,0,0,0,1,0,0,0,1);function Ep(n,e,t,i,s,r){const a=new Ne(0);let o=s===!0?0:1,c,l,d=null,f=0,h=null;function u(S){let T=S.isScene===!0?S.background:null;if(T&&T.isTexture){const x=S.backgroundBlurriness>0;T=e.get(T,x)}return T}function m(S){let T=!1;const x=u(S);x===null?g(a,o):x&&x.isColor&&(g(x,1),T=!0);const R=n.xr.getEnvironmentBlendMode();R==="additive"?t.buffers.color.setClear(0,0,0,1,r):R==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(n.autoClear||T)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function M(S,T){const x=u(T);x&&x.isCubeTexture?(l===void 0&&(l=new Lt(new Un(1,1,1),new Yt({name:"BackgroundCubeMaterial",uniforms:Fn(gi.backgroundCube.uniforms),vertexShader:gi.backgroundCube.vertexShader,fragmentShader:gi.backgroundCube.fragmentShader,side:Vt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(R,w,v){this.matrixWorld.copyPosition(v.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(l)),l.material.uniforms.envMap.value=x,l.material.uniforms.backgroundBlurriness.value=T.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(Tp.makeRotationFromEuler(T.backgroundRotation)).transpose(),x.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(wc),l.material.toneMapped=tt.getTransfer(x.colorSpace)!==dt,(d!==x||f!==x.version||h!==n.toneMapping)&&(l.material.needsUpdate=!0,d=x,f=x.version,h=n.toneMapping),l.layers.enableAll(),S.unshift(l,l.geometry,l.material,0,0,null)):x&&x.isTexture&&(c===void 0&&(c=new Lt(new pr(2,2),new Yt({name:"BackgroundMaterial",uniforms:Fn(gi.background.uniforms),vertexShader:gi.background.vertexShader,fragmentShader:gi.background.fragmentShader,side:sn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(c)),c.material.uniforms.t2D.value=x,c.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,c.material.toneMapped=tt.getTransfer(x.colorSpace)!==dt,x.matrixAutoUpdate===!0&&x.updateMatrix(),c.material.uniforms.uvTransform.value.copy(x.matrix),(d!==x||f!==x.version||h!==n.toneMapping)&&(c.material.needsUpdate=!0,d=x,f=x.version,h=n.toneMapping),c.layers.enableAll(),S.unshift(c,c.geometry,c.material,0,0,null))}function g(S,T){S.getRGB(Hs,Sc(n)),t.buffers.color.setClear(Hs.r,Hs.g,Hs.b,T,r)}function p(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(S,T=1){a.set(S),o=T,g(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(S){o=S,g(a,o)},render:m,addToRenderList:M,dispose:p}}function Ap(n,e){const t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=h(null);let r=s,a=!1;function o(D,F,U,E,I){let B=!1;const z=f(D,E,U,F);r!==z&&(r=z,l(r.object)),B=u(D,E,U,I),B&&m(D,E,U,I),I!==null&&e.update(I,n.ELEMENT_ARRAY_BUFFER),(B||a)&&(a=!1,x(D,F,U,E),I!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(I).buffer))}function c(){return n.createVertexArray()}function l(D){return n.bindVertexArray(D)}function d(D){return n.deleteVertexArray(D)}function f(D,F,U,E){const I=E.wireframe===!0;let B=i[F.id];B===void 0&&(B={},i[F.id]=B);const z=D.isInstancedMesh===!0?D.id:0;let J=B[z];J===void 0&&(J={},B[z]=J);let P=J[U.id];P===void 0&&(P={},J[U.id]=P);let O=P[I];return O===void 0&&(O=h(c()),P[I]=O),O}function h(D){const F=[],U=[],E=[];for(let I=0;I<t;I++)F[I]=0,U[I]=0,E[I]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:F,enabledAttributes:U,attributeDivisors:E,object:D,attributes:{},index:null}}function u(D,F,U,E){const I=r.attributes,B=F.attributes;let z=0;const J=U.getAttributes();for(const P in J)if(J[P].location>=0){const V=I[P];let te=B[P];if(te===void 0&&(P==="instanceMatrix"&&D.instanceMatrix&&(te=D.instanceMatrix),P==="instanceColor"&&D.instanceColor&&(te=D.instanceColor)),V===void 0||V.attribute!==te||te&&V.data!==te.data)return!0;z++}return r.attributesNum!==z||r.index!==E}function m(D,F,U,E){const I={},B=F.attributes;let z=0;const J=U.getAttributes();for(const P in J)if(J[P].location>=0){let V=B[P];V===void 0&&(P==="instanceMatrix"&&D.instanceMatrix&&(V=D.instanceMatrix),P==="instanceColor"&&D.instanceColor&&(V=D.instanceColor));const te={};te.attribute=V,V&&V.data&&(te.data=V.data),I[P]=te,z++}r.attributes=I,r.attributesNum=z,r.index=E}function M(){const D=r.newAttributes;for(let F=0,U=D.length;F<U;F++)D[F]=0}function g(D){p(D,0)}function p(D,F){const U=r.newAttributes,E=r.enabledAttributes,I=r.attributeDivisors;U[D]=1,E[D]===0&&(n.enableVertexAttribArray(D),E[D]=1),I[D]!==F&&(n.vertexAttribDivisor(D,F),I[D]=F)}function S(){const D=r.newAttributes,F=r.enabledAttributes;for(let U=0,E=F.length;U<E;U++)F[U]!==D[U]&&(n.disableVertexAttribArray(U),F[U]=0)}function T(D,F,U,E,I,B,z){z===!0?n.vertexAttribIPointer(D,F,U,I,B):n.vertexAttribPointer(D,F,U,E,I,B)}function x(D,F,U,E){M();const I=E.attributes,B=U.getAttributes(),z=F.defaultAttributeValues;for(const J in B){const P=B[J];if(P.location>=0){let O=I[J];if(O===void 0&&(J==="instanceMatrix"&&D.instanceMatrix&&(O=D.instanceMatrix),J==="instanceColor"&&D.instanceColor&&(O=D.instanceColor)),O!==void 0){const V=O.normalized,te=O.itemSize,ue=e.get(O);if(ue===void 0)continue;const H=ue.buffer,se=ue.type,fe=ue.bytesPerElement,Me=se===n.INT||se===n.UNSIGNED_INT||O.gpuType===Ya;if(O.isInterleavedBufferAttribute){const ce=O.data,Ee=ce.isInterleavedBuffer===!0?ce.stride:ce.itemSize,Ye=O.offset;if(ce.isInstancedInterleavedBuffer||ce.isInstancedBufferAttribute){for(let Ae=0;Ae<P.locationSize;Ae++)p(P.location+Ae,ce.meshPerAttribute);D.isInstancedMesh!==!0&&E._maxInstanceCount===void 0&&(E._maxInstanceCount=ce.meshPerAttribute*ce.count)}else for(let Ae=0;Ae<P.locationSize;Ae++)g(P.location+Ae);n.bindBuffer(n.ARRAY_BUFFER,H);for(let Ae=0;Ae<P.locationSize;Ae++)T(P.location+Ae,te/P.locationSize,se,V,Ee*fe,(Ye+te/P.locationSize*Ae)*fe,Me)}else{if(O.isInstancedBufferAttribute){for(let ce=0;ce<P.locationSize;ce++)p(P.location+ce,O.meshPerAttribute);D.isInstancedMesh!==!0&&E._maxInstanceCount===void 0&&(E._maxInstanceCount=O.meshPerAttribute*O.count)}else for(let ce=0;ce<P.locationSize;ce++)g(P.location+ce);n.bindBuffer(n.ARRAY_BUFFER,H);for(let ce=0;ce<P.locationSize;ce++)T(P.location+ce,te/P.locationSize,se,V,te*fe,te/P.locationSize*ce*fe,Me)}}else if(z!==void 0){const V=z[J];if(V!==void 0)switch(V.length){case 2:n.vertexAttrib2fv(P.location,V);break;case 3:n.vertexAttrib3fv(P.location,V);break;case 4:n.vertexAttrib4fv(P.location,V);break;default:n.vertexAttrib1fv(P.location,V)}}}}S()}function R(){L();for(const D in i){const F=i[D];for(const U in F){const E=F[U];for(const I in E){const B=E[I];for(const z in B)d(B[z].object),delete B[z];delete E[I]}}delete i[D]}}function w(D){if(i[D.id]===void 0)return;const F=i[D.id];for(const U in F){const E=F[U];for(const I in E){const B=E[I];for(const z in B)d(B[z].object),delete B[z];delete E[I]}}delete i[D.id]}function v(D){for(const F in i){const U=i[F];for(const E in U){const I=U[E];if(I[D.id]===void 0)continue;const B=I[D.id];for(const z in B)d(B[z].object),delete B[z];delete I[D.id]}}}function b(D){for(const F in i){const U=i[F],E=D.isInstancedMesh===!0?D.id:0,I=U[E];if(I!==void 0){for(const B in I){const z=I[B];for(const J in z)d(z[J].object),delete z[J];delete I[B]}delete U[E],Object.keys(U).length===0&&delete i[F]}}}function L(){C(),a=!0,r!==s&&(r=s,l(r.object))}function C(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:L,resetDefaultState:C,dispose:R,releaseStatesOfGeometry:w,releaseStatesOfObject:b,releaseStatesOfProgram:v,initAttributes:M,enableAttribute:g,disableUnusedAttributes:S}}function Rp(n,e,t){let i;function s(c){i=c}function r(c,l){n.drawArrays(i,c,l),t.update(l,i,1)}function a(c,l,d){d!==0&&(n.drawArraysInstanced(i,c,l,d),t.update(l,i,d))}function o(c,l,d){if(d===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,l,0,d);let h=0;for(let u=0;u<d;u++)h+=l[u];t.update(h,i,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function Pp(n,e,t,i){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){const v=e.get("EXT_texture_filter_anisotropic");s=n.getParameter(v.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(v){return!(v!==di&&i.convert(v)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(v){const b=v===Ft&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(v!==qt&&v!==jt&&!b&&i.convert(v)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function c(v){if(v==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";v="mediump"}return v==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp";const d=c(l);d!==l&&(Ue("WebGLRenderer:",l,"not supported, using",d,"instead."),l=d);const f=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),h=t.logarithmicDepthBuffer===!0&&f===!1;t.reversedDepthBuffer===!0&&f===!1&&Ue("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&f===!0&&Ue("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");const u=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),m=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),M=n.getParameter(n.MAX_TEXTURE_SIZE),g=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),p=n.getParameter(n.MAX_VERTEX_ATTRIBS),S=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),T=n.getParameter(n.MAX_VARYING_VECTORS),x=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),R=n.getParameter(n.MAX_SAMPLES),w=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:o,precision:l,logarithmicDepthBuffer:h,reversedDepthBuffer:f,maxTextures:u,maxVertexTextures:m,maxTextureSize:M,maxCubemapSize:g,maxAttributes:p,maxVertexUniforms:S,maxVaryings:T,maxFragmentUniforms:x,maxSamples:R,samples:w}}function Cp(n){const e=this;let t=null,i=0,s=!1,r=!1;const a=new Ei,o=new We,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(f,h){const u=f.length!==0||h||i!==0||s;return s=h,i=f.length,u},this.beginShadows=function(){r=!0,d(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,h){t=d(f,h,0)},this.setState=function(f,h,u){const m=f.clippingPlanes,M=f.clipIntersection,g=f.clipShadows,p=n.get(f);if(!s||m===null||m.length===0||r&&!g)r?d(null):l();else{const S=r?0:i,T=S*4;let x=p.clippingState||null;c.value=x,x=d(m,h,T,u);for(let R=0;R!==T;++R)x[R]=t[R];p.clippingState=x,this.numIntersection=M?this.numPlanes:0,this.numPlanes+=S}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function d(f,h,u,m){const M=f!==null?f.length:0;let g=null;if(M!==0){if(g=c.value,m!==!0||g===null){const p=u+M*4,S=h.matrixWorldInverse;o.getNormalMatrix(S),(g===null||g.length<p)&&(g=new Float32Array(p));for(let T=0,x=u;T!==M;++T,x+=4)a.copy(f[T]).applyMatrix4(S,o),a.normal.toArray(g,x),g[x+3]=a.constant}c.value=g,c.needsUpdate=!0}return e.numPlanes=M,e.numIntersection=0,g}}class ho extends Kt{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const i={width:e,height:e,depth:1},s=[i,i,i,i,i,i];this.texture=new gc(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Un(5,5,5),r=new Yt({name:"CubemapFromEquirect",uniforms:Fn(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Vt,blending:zt});r.uniforms.tEquirect.value=t;const a=new Lt(s,r),o=t.minFilter;return t.minFilter===Pi&&(t.minFilter=Tt),new Oa(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,i=!0,s=!0){const r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,i,s);e.setRenderTarget(r)}}const ol=256,Lp=3,Dp=20,Tc=256,Ec=16,Fp=3,Ip=new W,Np=new Ne;class ps{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Oa(1,10,null),this._boxMesh=new Lt(new Un(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,i=.1,s=100,r={}){const{size:a=256,position:o=Ip}=r,c=this._renderer;this._setSize(a);const l=this._allocateTarget(),d=this._getSourceTarget(!0);t>0&&(d.texture.mipmapsAutoUpdate=!1);const f=c.autoClear,h=c.autoClearColor,u=c.autoClearDepth,m=c.autoClearStencil,M=e.background;c.autoClear=!0,c.autoClearColor=!0,c.autoClearDepth=!0,c.autoClearStencil=!0,M===null&&(e.background=c.getClearColor(Np));const g=new Oa(i,s,d);return g.position.copy(o),g.update(c,e),c.autoClear=f,c.autoClearColor=h,c.autoClearDepth=u,c.autoClearStencil=m,e.background=M,t>0&&(d.texture.mipmapsAutoUpdate=!0,this._blur(l,t)),this._applyPMREM(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=dl(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=cl(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(ol,ac(e))}_fromTexture(e,t){e.mapping===Ln||e.mapping===os?this._setSize(e.image.length===0?ol:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);const i=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(i),i}_allocateTarget(){const e=this._cubeSize,t=ll(e,!1,!1),i=Math.log2(e)-Lp;for(let s=0;s<=i;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){const t=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==t||e&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=ll(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,i){const s=this._boxMesh,r=this._cubeCamera;s.material=i,r.renderTarget=e,r.activeMipmapLevel=t;const a=e.width>>t;e.viewport.set(0,0,a,a),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===Ln||e.mapping===os?(this._cubemapMaterial===null&&(this._cubemapMaterial=dl()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=cl()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=Up(),this._integrationMaterial=Op());const t=this._cubeSize,i=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;const r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/Ec);for(let a=0;a<=i;a++){const o=ps.lodToRoughness(a,i);if(a>i-Fp)r.roughness.value=o,this._renderCube(e,a,this._integrationMaterial);else{const c=o>0?Math.log2(t)+.5*Math.log2(6/(Tc*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=c,this._renderCube(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=Bp());const i=this._blurMaterial,s=i.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(e,0,i),s.envMap.value=e.texture,this._renderCube(r,0,i)}}function ll(n,e,t){return new ho(n,{minFilter:Pi,generateMipmaps:e,type:Ft,colorSpace:ds,depthBuffer:t})}function ms(n,e,t){return new Yt({name:n,uniforms:e,vertexShader:$e.cube_vert,fragmentShader:t,side:Vt,blending:zt,depthTest:!1,depthWrite:!1})}function Up(){return ms("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Tc}u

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
	`)}function Op(){return ms("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Ec}},`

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
	`)}function Bp(){return ms("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Dp}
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
	`)}function cl(){return ms("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function dl(){return ms("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function Gp(n){let e=new WeakMap,t=new WeakMap,i=null;function s(h,u=!1){return h==null?null:u?a(h):r(h)}function r(h){if(h&&h.isTexture){const u=h.mapping;if(u===Js||u===_r)if(e.has(h)){const m=e.get(h).texture;return o(m,h.mapping)}else{const m=h.image;if(m&&m.height>0){const M=new ho(m.height);return M.fromEquirectangularTexture(n,h),e.set(h,M),h.addEventListener("dispose",l),o(M.texture,h.mapping)}else return null}}return h}function a(h){if(h&&h.isTexture&&h.isPMREMTexture!==!0){const u=h.mapping,m=u===Js||u===_r,M=u===Ln||u===os;if(m||M){let g=t.get(h);const p=g!==void 0?g.texture.pmremVersion:0;if(h.isRenderTargetTexture&&h.pmremVersion!==p)return i===null&&(i=new ps(n)),g=m?i.fromEquirectangular(h,g):i.fromCubemap(h,g),g.texture.pmremVersion=h.pmremVersion,t.set(h,g),g.texture;if(g!==void 0)return g.texture;{const S=h.image;return m&&S&&S.height>0||M&&S&&c(S)?(i===null&&(i=new ps(n)),g=m?i.fromEquirectangular(h):i.fromCubemap(h),g.texture.pmremVersion=h.pmremVersion,t.set(h,g),h.addEventListener("dispose",d),g.texture):null}}}return h}function o(h,u){return u===Js?h.mapping=Ln:u===_r&&(h.mapping=os),h}function c(h){let u=0;const m=6;for(let M=0;M<m;M++)h[M]!==void 0&&u++;return u===m}function l(h){const u=h.target;u.removeEventListener("dispose",l);const m=e.get(u);m!==void 0&&(e.delete(u),m.dispose())}function d(h){const u=h.target;u.removeEventListener("dispose",d);const m=t.get(u);m!==void 0&&(t.delete(u),m.dispose())}function f(){e=new WeakMap,t=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:f}}function kp(n){const e={};function t(i){if(e[i]!==void 0)return e[i];const s=n.getExtension(i);return e[i]=s,s}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){const s=t(i);return s===null&&Pn("WebGLRenderer: "+i+" extension not supported."),s}}}function zp(n,e,t,i){const s={},r=new WeakMap,a=new FinalizationRegistry(m=>delete s[m]);function o(m){c(m.target)}function c(m){m.index!==null&&e.remove(m.index);for(const g in m.attributes)e.remove(m.attributes[g]);m.removeEventListener("dispose",o),delete s[m.id],a.unregister(m);const M=r.get(m);M&&(e.remove(M),r.delete(m)),i.releaseStatesOfGeometry(m),m.isInstancedBufferGeometry===!0&&delete m._maxInstanceCount,t.memory.geometries--}function l(m,M){return s[M.id]!==void 0||(M.addEventListener("dispose",o),s[M.id]=new WeakRef(M),a.register(M,M.id,M),t.memory.geometries++),M}function d(m){const M=m.attributes;for(const g in M)e.update(M[g],n.ARRAY_BUFFER)}function f(m){const M=m.index,g=m.attributes.position;let p=0;if(g===void 0)return;const S=M!==null?M.array.length:g.array.length/3-1,T=g.count>=65535?pc:fc,x=new T(Math.ceil(S/3)*6,1),R=x.array;if(M!==null){const v=M.array;p=M.version;for(let b=0,L=0;b<S;b+=3){const C=v[b+0],D=v[b+1],F=v[b+2];R[L++]=C,R[L++]=D,R[L++]=D,R[L++]=F,R[L++]=F,R[L++]=C}}else{p=g.version;for(let v=0,b=0;v<S;v+=3){const L=v+0,C=v+1,D=v+2;R[b++]=L,R[b++]=C,R[b++]=C,R[b++]=D,R[b++]=D,R[b++]=L}}x.version=p;const w=r.get(m);w&&e.remove(w),r.set(m,x)}function h(m){const M=r.get(m);if(M){const g=m.index;g!==null&&M.version<g.version&&f(m)}else f(m);return r.get(m)}function u(){for(const m in s){const M=s[m].deref();M!==void 0&&c(M)}}return{get:l,update:d,getWireframeAttribute:h,dispose:u}}function Vp(n,e,t){let i;function s(f){i=f}let r,a;function o(f){r=f.type,a=f.bytesPerElement}function c(f,h){n.drawElements(i,h,r,f*a),t.update(h,i,1)}function l(f,h,u){u!==0&&(n.drawElementsInstanced(i,h,r,f*a,u),t.update(h,i,u))}function d(f,h,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,h,0,r,f,0,u);let M=0;for(let g=0;g<u;g++)M+=h[g];t.update(M,i,1)}this.setMode=s,this.setIndex=o,this.render=c,this.renderInstances=l,this.renderMultiDraw=d}function Hp(n){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(t.calls++,a){case n.TRIANGLES:t.triangles+=o*(r/3);break;case n.LINES:t.lines+=o*(r/2);break;case n.LINE_STRIP:t.lines+=o*(r-1);break;case n.LINE_LOOP:t.lines+=o*r;break;case n.POINTS:t.points+=o*r;break;default:ot("WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:i}}function Wp(n,e,t){const i=new WeakMap,s=new St;function r(a,o,c){const l=a.morphTargetInfluences,d=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,f=d!==void 0?d.length:0;let h=i.get(o);if(h===void 0||h.count!==f){let L=function(){v.dispose(),i.delete(o),o.removeEventListener("dispose",L)};h!==void 0&&h.texture.dispose();const u=o.morphAttributes.position!==void 0,m=o.morphAttributes.normal!==void 0,M=o.morphAttributes.color!==void 0,g=o.morphAttributes.position||[],p=o.morphAttributes.normal||[],S=o.morphAttributes.color||[];let T=0;u===!0&&(T=1),m===!0&&(T=2),M===!0&&(T=3);let x=o.attributes.position.count*T,R=1;x>e.maxTextureSize&&(R=Math.ceil(x/e.maxTextureSize),x=e.maxTextureSize);const w=new Float32Array(x*R*4*f),v=new cc(w,x,R,f);v.type=jt,v.needsUpdate=!0;const b=T*4;for(let C=0;C<f;C++){const D=g[C],F=p[C],U=S[C],E=x*R*4*C;for(let I=0;I<D.count;I++){const B=I*b;u===!0&&(s.fromBufferAttribute(D,I),w[E+B+0]=s.x,w[E+B+1]=s.y,w[E+B+2]=s.z,w[E+B+3]=0),m===!0&&(s.fromBufferAttribute(F,I),w[E+B+4]=s.x,w[E+B+5]=s.y,w[E+B+6]=s.z,w[E+B+7]=0),M===!0&&(s.fromBufferAttribute(U,I),w[E+B+8]=s.x,w[E+B+9]=s.y,w[E+B+10]=s.z,w[E+B+11]=U.itemSize===4?s.w:1)}}h={count:f,texture:v,size:new Oe(x,R)},i.set(o,h),o.addEventListener("dispose",L)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(n,"morphTexture",a.morphTexture,t);else{let u=0;for(let M=0;M<l.length;M++)u+=l[M];const m=o.morphTargetsRelative?1:1-u;c.getUniforms().setValue(n,"morphTargetBaseInfluence",m),c.getUniforms().setValue(n,"morphTargetInfluences",l)}c.getUniforms().setValue(n,"morphTargetsTexture",h.texture,t),c.getUniforms().setValue(n,"morphTargetsTextureSize",h.size)}return{update:r}}function Xp(n,e,t,i,s){let r=new WeakMap;function a(l){const d=s.render.frame,f=l.geometry,h=e.get(l,f);if(r.get(h)!==d&&(e.update(h),r.set(h,d)),l.isInstancedMesh&&(l.hasEventListener("dispose",c)===!1&&l.addEventListener("dispose",c),r.get(l)!==d&&(t.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,n.ARRAY_BUFFER),r.set(l,d))),l.isSkinnedMesh){const u=l.skeleton;r.get(u)!==d&&(u.update(),r.set(u,d))}return h}function o(){r=new WeakMap}function c(l){const d=l.target;d.removeEventListener("dispose",c),i.releaseStatesOfObject(d),t.remove(d.instanceMatrix),d.instanceColor!==null&&t.remove(d.instanceColor)}return{update:a,dispose:o}}const qp={[za]:"LINEAR_TONE_MAPPING",[Va]:"REINHARD_TONE_MAPPING",[Ha]:"CINEON_TONE_MAPPING",[Wa]:"ACES_FILMIC_TONE_MAPPING",[qa]:"AGX_TONE_MAPPING",[fr]:"NEUTRAL_TONE_MAPPING",[Xa]:"CUSTOM_TONE_MAPPING"};function Yp(n,e,t,i,s,r){const a=new Kt(e,t,{type:n,depthBuffer:s,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1});let o=null,c=null,l=null;const d=new ti;d.setAttribute("position",new Mt([-1,3,0,-1,-1,0,3,-1,0],3)),d.setAttribute("uv",new Mt([0,2,0,0,2,0],2));const f=new Mc({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),h=new Lt(d,f),u=new co(-1,1,1,-1,0,1);let m=null,M=null,g=!1,p,S=null,T=[],x=!1;this.setSize=function(R,w){a.setSize(R,w),o!==null&&o.setSize(R,w),c!==null&&c.setSize(R,w);for(let v=0;v<T.length;v++){const b=T[v];b.setSize&&b.setSize(R,w)}},this.setEffects=function(R){T=R,x=T.length>0&&T[0].isRenderPass===!0;const w=a.width,v=a.height;T.length>0&&o===null&&(o=new Kt(w,v,{type:Ft,depthBuffer:!1,stencilBuffer:!1}),c=new Kt(w,v,{type:Ft,depthBuffer:!1,stencilBuffer:!1}));const b=s===!0&&T.some(L=>L.needsDepthTexture===!0);b!==(a.depthTexture!==null)&&(b===!0&&l===null&&(l=new ln(w,v),r===!0&&(l.format=Ci,l.type=an)),a.dispose(),a.depthTexture=b?l:null,a.resolveDepthBuffer=b,a.storeMultisampledDepthBuffer=b);for(let L=0;L<T.length;L++){const C=T[L];C.setSize&&C.setSize(w,v),b&&C.needsDepthTexture===!0&&C.setDepthTexture&&C.setDepthTexture(l)}},this.begin=function(R,w){if(g||R.toneMapping===Li&&T.length===0)return!1;if(S=w,w!==null){const v=w.width,b=w.height;(a.width!==v||a.height!==b)&&this.setSize(v,b)}return x===!1&&R.setRenderTarget(a),p=R.toneMapping,R.toneMapping=Li,!0},this.hasRenderPass=function(){return x},this.end=function(R,w){R.toneMapping=p,g=!0;let v=a,b=o;for(let L=0;L<T.length;L++){const C=T[L];C.enabled!==!1&&(C.render(R,b,v,w),C.needsSwap!==!1&&(v=b,b=b===o?c:o))}if(m!==R.outputColorSpace||M!==R.toneMapping){m=R.outputColorSpace,M=R.toneMapping,f.defines={},tt.getTransfer(m)===dt&&(f.defines.SRGB_TRANSFER="");const L=qp[M];L&&(f.defines[L]=""),f.needsUpdate=!0}f.uniforms.tDiffuse.value=v.texture,R.setRenderTarget(S),R.render(h,u),S=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),c!==null&&c.dispose(),d.dispose(),f.dispose()}}const Ac=new Bt,Rc=new ln(1,1),Pc=new vc(1),Cc=new cc,Lc=new jd,Dc=new gc,hl=[],ul=[],fl=new Float32Array(16),pl=new Float32Array(9),ml=new Float32Array(4);function On(n,e,t){const i=n[0];if(i<=0||i>0)return n;const s=e*t;let r=hl[s];if(r===void 0&&(r=new Float32Array(s),hl[s]=r),e!==0){i.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,n[a].toArray(r,o)}return r}function At(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function Rt(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function mr(n,e){let t=ul[e];t===void 0&&(t=new Int32Array(e),ul[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function Kp(n,e){const t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function Zp(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(At(t,e))return;n.uniform2fv(this.addr,e),Rt(t,e)}}function $p(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(At(t,e))return;n.uniform3fv(this.addr,e),Rt(t,e)}}function jp(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(At(t,e))return;n.uniform4fv(this.addr,e),Rt(t,e)}}function Jp(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(At(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),Rt(t,e)}else{if(At(t,i))return;ml.set(i),n.uniformMatrix2fv(this.addr,!1,ml),Rt(t,i)}}function Qp(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(At(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),Rt(t,e)}else{if(At(t,i))return;pl.set(i),n.uniformMatrix3fv(this.addr,!1,pl),Rt(t,i)}}function em(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(At(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),Rt(t,e)}else{if(At(t,i))return;fl.set(i),n.uniformMatrix4fv(this.addr,!1,fl),Rt(t,i)}}function tm(n,e){const t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function im(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(At(t,e))return;n.uniform2iv(this.addr,e),Rt(t,e)}}function nm(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(At(t,e))return;n.uniform3iv(this.addr,e),Rt(t,e)}}function sm(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(At(t,e))return;n.uniform4iv(this.addr,e),Rt(t,e)}}function rm(n,e){const t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function am(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(At(t,e))return;n.uniform2uiv(this.addr,e),Rt(t,e)}}function om(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(At(t,e))return;n.uniform3uiv(this.addr,e),Rt(t,e)}}function lm(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(At(t,e))return;n.uniform4uiv(this.addr,e),Rt(t,e)}}function gr(n){return n.version===0&&(n.compareFunction=sc,n.needsUpdate=!0),n}function cm(n,e,t){const i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?r=gr(Rc):r=Ac,t.setTexture2D(e||r,s)}function dm(n,e,t){const i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture3D(e||Lc,s)}function hm(n,e,t){const i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_CUBE_SHADOW?r=gr(Pc):r=Dc,t.setTextureCube(e||r,s)}function um(n,e,t){const i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture2DArray(e||Cc,s)}function fm(n){switch(n){case 5126:return Kp;case 35664:return Zp;case 35665:return $p;case 35666:return jp;case 35674:return Jp;case 35675:return Qp;case 35676:return em;case 5124:case 35670:return tm;case 35667:case 35671:return im;case 35668:case 35672:return nm;case 35669:case 35673:return sm;case 5125:return rm;case 36294:return am;case 36295:return om;case 36296:return lm;case 35678:case 36198:case 36298:case 36306:case 35682:return cm;case 35679:case 36299:case 36307:return dm;case 35680:case 36300:case 36308:case 36293:return hm;case 36289:case 36303:case 36311:case 36292:return um}}function pm(n,e){n.uniform1fv(this.addr,e)}function mm(n,e){const t=On(e,this.size,2);n.uniform2fv(this.addr,t)}function gm(n,e){const t=On(e,this.size,3);n.uniform3fv(this.addr,t)}function vm(n,e){const t=On(e,this.size,4);n.uniform4fv(this.addr,t)}function _m(n,e){const t=On(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function Sm(n,e){const t=On(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function Mm(n,e){const t=On(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function xm(n,e){n.uniform1iv(this.addr,e)}function bm(n,e){n.uniform2iv(this.addr,e)}function ym(n,e){n.uniform3iv(this.addr,e)}function wm(n,e){n.uniform4iv(this.addr,e)}function Tm(n,e){n.uniform1uiv(this.addr,e)}function Em(n,e){n.uniform2uiv(this.addr,e)}function Am(n,e){n.uniform3uiv(this.addr,e)}function Rm(n,e){n.uniform4uiv(this.addr,e)}function Pm(n,e,t){const i=this.cache,s=e.length,r=mr(t,s);At(i,r)||(n.uniform1iv(this.addr,r),Rt(i,r));let a;this.type===n.SAMPLER_2D_SHADOW?a=gr(Rc):a=Ac;for(let o=0;o!==s;++o)t.setTexture2D(e[o]||a,r[o])}function Cm(n,e,t){const i=this.cache,s=e.length,r=mr(t,s);At(i,r)||(n.uniform1iv(this.addr,r),Rt(i,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||Lc,r[a])}function Lm(n,e,t){const i=this.cache,s=e.length,r=mr(t,s);At(i,r)||(n.uniform1iv(this.addr,r),Rt(i,r));let a;this.type===n.SAMPLER_CUBE_SHADOW?a=gr(Pc):a=Dc;for(let o=0;o!==s;++o)t.setTextureCube(e[o]||a,r[o])}function Dm(n,e,t){const i=this.cache,s=e.length,r=mr(t,s);At(i,r)||(n.uniform1iv(this.addr,r),Rt(i,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||Cc,r[a])}function Fm(n){switch(n){case 5126:return pm;case 35664:return mm;case 35665:return gm;case 35666:return vm;case 35674:return _m;case 35675:return Sm;case 35676:return Mm;case 5124:case 35670:return xm;case 35667:case 35671:return bm;case 35668:case 35672:return ym;case 35669:case 35673:return wm;case 5125:return Tm;case 36294:return Em;case 36295:return Am;case 36296:return Rm;case 35678:case 36198:case 36298:case 36306:case 35682:return Pm;case 35679:case 36299:case 36307:return Cm;case 35680:case 36300:case 36308:case 36293:return Lm;case 36289:case 36303:case 36311:case 36292:return Dm}}class Im{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=fm(t.type)}}class Nm{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Fm(t.type)}}class Um{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){const s=this.seq;for(let r=0,a=s.length;r!==a;++r){const o=s[r];o.setValue(e,t[o.id],i)}}}const Wr=/(\w+)(\])?(\[|\.)?/g;function gl(n,e){n.seq.push(e),n.map[e.id]=e}function Om(n,e,t){const i=n.name,s=i.length;for(Wr.lastIndex=0;;){const r=Wr.exec(i),a=Wr.lastIndex;let o=r[1];const c=r[2]==="]",l=r[3];if(c&&(o=o|0),l===void 0||l==="["&&a+2===s){gl(t,l===void 0?new Im(o,n,e):new Nm(o,n,e));break}else{let f=t.map[o];f===void 0&&(f=new Um(o),gl(t,f)),t=f}}}class nr{constructor(e,t){this.seq=[],this.map={};const i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<i;++a){const o=e.getActiveUniform(t,a),c=e.getUniformLocation(t,o.name);Om(o,c,this)}const s=[],r=[];for(const a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,i,s){const r=this.map[t];r!==void 0&&r.setValue(e,i,s)}setOptional(e,t,i){const s=t[i];s!==void 0&&this.setValue(e,i,s)}static upload(e,t,i,s){for(let r=0,a=t.length;r!==a;++r){const o=t[r],c=i[o.id];c.needsUpdate!==!1&&o.setValue(e,c.value,s)}}static seqWithValue(e,t){const i=[];for(let s=0,r=e.length;s!==r;++s){const a=e[s];a.id in t&&i.push(a)}return i}}function vl(n,e,t){const i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}const Bm=37297;let Gm=0;function km(n,e){const t=n.split(`
`),i=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){const o=a+1;i.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return i.join(`
`)}const _l=new We;function zm(n){tt._getMatrix(_l,tt.workingColorSpace,n);const e=`mat3( ${_l.elements.map(t=>t.toFixed(4))} )`;switch(tt.getTransfer(n)){case lr:return[e,"LinearTransferOETF"];case dt:return[e,"sRGBTransferOETF"];default:return Ue("WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function Sl(n,e,t){const i=n.getShaderParameter(e,n.COMPILE_STATUS),r=(n.getShaderInfoLog(e)||"").trim();if(i&&r==="")return"";const a=/ERROR: 0:(\d+)/.exec(r);if(a){const o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+km(n.getShaderSource(e),o)}else return r}function Vm(n,e){const t=zm(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}const Hm={[za]:"Linear",[Va]:"Reinhard",[Ha]:"Cineon",[Wa]:"ACESFilmic",[qa]:"AgX",[fr]:"Neutral",[Xa]:"Custom"};function Wm(n,e){const t=Hm[e];return t===void 0?(Ue("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const Ws=new W;function Xm(){tt.getLuminanceCoefficients(Ws);const n=Ws.x.toFixed(4),e=Ws.y.toFixed(4),t=Ws.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function qm(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Qn).join(`
`)}function Ym(n){const e=[];for(const t in n){const i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function Km(n,e){const t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){const r=n.getActiveAttrib(e,s),a=r.name;let o=1;r.type===n.FLOAT_MAT2&&(o=2),r.type===n.FLOAT_MAT3&&(o=3),r.type===n.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:n.getAttribLocation(e,a),locationSize:o}}return t}function Qn(n){return n!==""}function Ml(n,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function xl(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const Zm=/^[ \t]*#include +<([\w\d./]+)>/gm;function Ba(n){return n.replace(Zm,$m)}function $m(n,e){const t=$e[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return Ba(t)}const jm=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function bl(n){return n.replace(jm,Jm)}function Jm(n,e,t,i){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function yl(n){let e=`precision ${n.precision} float;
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
#define LOW_PRECISION`),e}const Qm={[es]:"SHADOWMAP_TYPE_PCF",[jn]:"SHADOWMAP_TYPE_VSM"};function eg(n){return Qm[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const tg={[os]:"ENVMAP_MODE_REFRACTION"};function ig(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":tg[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}const ng={[ka]:"ENVMAP_BLENDING_MULTIPLY",[md]:"ENVMAP_BLENDING_MIX",[gd]:"ENVMAP_BLENDING_ADD"};function sg(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":ng[n.combine]||"ENVMAP_BLENDING_NONE"}function rg(n,e,t,i){const s=n.getContext(),r=t.defines;let a=t.vertexShader,o=t.fragmentShader;const c=eg(t),l=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",d=ig(t),f=sg(t),h=qm(t),u=Ym(r),m=s.createProgram();let M,g,p=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(M=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,u].filter(Qn).join(`
`),M.length>0&&(M+=`
`),g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,u].filter(Qn).join(`
`),g.length>0&&(g+=`
`)):(M=[yl(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,u,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+d:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Qn).join(`
`),g=[yl(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,u,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+d:"",t.envMap?"#define "+f:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Li?"#define TONE_MAPPING":"",t.toneMapping!==Li?$e.tonemapping_pars_fragment:"",t.toneMapping!==Li?Wm("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",$e.colorspace_pars_fragment,Vm("linearToOutputTexel",t.outputColorSpace),Xm(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Qn).join(`
`)),a=Ba(a),a=Ml(a,t),a=xl(a,t),o=Ba(o),o=Ml(o,t),o=xl(o,t),a=bl(a),o=bl(o),t.isRawShaderMaterial!==!0&&(p=`#version 300 es
`,M=[h,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+M,g=["#define varying in",t.glslVersion===Ao?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Ao?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);const S=p+M+a,T=p+g+o,x=vl(s,s.VERTEX_SHADER,S),R=vl(s,s.FRAGMENT_SHADER,T);s.attachShader(m,x),s.attachShader(m,R),t.index0AttributeName!==void 0?s.bindAttribLocation(m,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(m,0,"position"),s.linkProgram(m);function w(C){if(n.debug.checkShaderErrors){const D=s.getProgramInfoLog(m)||"",F=s.getShaderInfoLog(x)||"",U=s.getShaderInfoLog(R)||"",E=D.trim(),I=F.trim(),B=U.trim();let z=!0,J=!0;if(s.getProgramParameter(m,s.LINK_STATUS)===!1)if(z=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,m,x,R);else{const P=Sl(s,x,"vertex"),O=Sl(s,R,"fragment");ot("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(m,s.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+E+`
`+P+`
`+O)}else E!==""?Ue("WebGLProgram: Program Info Log:",E):(I===""||B==="")&&(J=!1);J&&(C.diagnostics={runnable:z,programLog:E,vertexShader:{log:I,prefix:M},fragmentShader:{log:B,prefix:g}})}s.deleteShader(x),s.deleteShader(R),v=new nr(s,m),b=Km(s,m)}let v;this.getUniforms=function(){return v===void 0&&w(this),v};let b;this.getAttributes=function(){return b===void 0&&w(this),b};let L=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return L===!1&&(L=s.getProgramParameter(m,Bm)),L},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(m),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Gm++,this.cacheKey=e,this.usedTimes=1,this.program=m,this.vertexShader=x,this.fragmentShader=R,this}let ag=0;class og{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,i){const s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(i)===!1&&(s.add(i),i.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){const t=this.shaderCache;let i=t.get(e);return i===void 0&&(i=new lg(e),t.set(e,i)),i}}class lg{constructor(e){this.id=ag++,this.code=e,this.usedTimes=0}}function cg(n){return n===on||n===ar||n===or}function dg(n,e,t,i,s,r){const a=new dc,o=new og,c=new Set,l=[],d=new Map,f=i.logarithmicDepthBuffer,h={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function u(v){return c.add(v),v===0?"uv":`uv${v}`}function m(v,b,L,C,D,F){const U=C.fog,E=D.geometry,I=v.isMeshStandardMaterial||v.isMeshLambertMaterial||v.isMeshPhongMaterial?C.environment:null,B=v.isMeshStandardMaterial||v.isMeshLambertMaterial&&!v.envMap||v.isMeshPhongMaterial&&!v.envMap,z=e.get(v.envMap||I,B),J=h[v.type];let P=i.precision;v.precision!==null&&(P=i.getMaxPrecision(v.precision),P!==v.precision&&Ue("WebGLProgram.getParameters:",v.precision,"not supported, using",P,"instead."));const O=E.morphAttributes.position||E.morphAttributes.normal||E.morphAttributes.color,V=O!==void 0?O.length:0;let te=0;E.morphAttributes.position!==void 0&&(te=1),E.morphAttributes.normal!==void 0&&(te=2),E.morphAttributes.color!==void 0&&(te=3);let ue,H,se,fe;if(J){const xe=gi[J];ue=xe.vertexShader,H=xe.fragmentShader}else{ue=v.vertexShader,H=v.fragmentShader;const xe=o.getVertexShaderStage(v),rt=o.getFragmentShaderStage(v);o.update(v,xe,rt),se=xe.id,fe=rt.id}const Me=n.getRenderTarget(),ce=n.state.buffers.depth.getReversed(),Ee=D.isInstancedMesh===!0,Ye=D.isBatchedMesh===!0,Ae=!!v.map,ke=!!v.matcap,oe=!!z,be=oe&&z.isPMREMTexture===!0,Ge=!!v.aoMap,Ie=!!v.lightMap,it=!!v.bumpMap&&v.wireframe===!1,Ze=!!v.normalMap,gt=!!v.displacementMap,nt=!!v.emissiveMap,ht=!!v.metalnessMap,ft=!!v.roughnessMap,Be=v.anisotropy>0,G=v.clearcoat>0,Xe=v.diffuseRoughness>0,ze=v.dispersion>0,ve=v.retroreflectivity>0,ie=v.iridescence>0,Ke=v.sheen>0,_e=v.transmission>0,we=Be&&!!v.anisotropyMap,A=G&&!!v.clearcoatMap,_=G&&!!v.clearcoatNormalMap,X=G&&!!v.clearcoatRoughnessMap,ne=Xe&&!!v.diffuseRoughnessMap,Q=ie&&!!v.iridescenceMap,re=ie&&!!v.iridescenceThicknessMap,le=Ke&&!!v.sheenColorMap,Z=Ke&&!!v.sheenRoughnessMap,j=!!v.specularMap,de=!!v.specularColorMap,N=!!v.specularIntensityMap,ee=_e&&!!v.transmissionMap,$=_e&&!!v.thicknessMap,me=!!v.gradientMap,he=!!v.alphaMap,pe=v.alphaTest>0,Le=!!v.alphaHash,qe=!!v.extensions;let ae=Li;v.toneMapped&&(Me===null||Me.isXRRenderTarget===!0)&&(ae=n.toneMapping);const Fe=be?z.isCompressedCubeTexture?z.image[0].mipmaps:z.mipmaps:null,He={shaderID:J,shaderType:v.type,shaderName:v.name,vertexShader:ue,fragmentShader:H,defines:v.defines,customVertexShaderID:se,customFragmentShaderID:fe,isRawShaderMaterial:v.isRawShaderMaterial===!0,glslVersion:v.glslVersion,precision:P,batching:Ye,batchingColor:Ye&&D._colorsTexture!==null,instancing:Ee,instancingColor:Ee&&D.instanceColor!==null,instancingMorph:Ee&&D.morphTexture!==null,outputColorSpace:Me===null?n.outputColorSpace:Me.isXRRenderTarget===!0?Me.texture.colorSpace:tt.workingColorSpace,alphaToCoverage:!!v.alphaToCoverage,map:Ae,matcap:ke,envMap:oe,envMapMode:oe&&z.mapping,envMapPMREM:be,envMapMaxLod:be?Fe.length-1:null,envMapSize:be?Fe[0].width:null,aoMap:Ge,lightMap:Ie,bumpMap:it,normalMap:Ze,displacementMap:gt,emissiveMap:nt,normalMapObjectSpace:Ze&&v.normalMapType===Sd,normalMapTangentSpace:Ze&&v.normalMapType===cs,packedNormalMap:Ze&&v.normalMapType===cs&&cg(v.normalMap.format),metalnessMap:ht,roughnessMap:ft,anisotropy:Be,anisotropyMap:we,clearcoat:G,clearcoatMap:A,clearcoatNormalMap:_,clearcoatRoughnessMap:X,diffuseRoughness:Xe,diffuseRoughnessMap:ne,dispersion:ze,retroreflection:ve,iridescence:ie,iridescenceMap:Q,iridescenceThicknessMap:re,sheen:Ke,sheenColorMap:le,sheenRoughnessMap:Z,specularMap:j,specularColorMap:de,specularIntensityMap:N,transmission:_e,transmissionMap:ee,thicknessMap:$,gradientMap:me,opaque:v.transparent===!1&&v.blending===ts&&v.alphaToCoverage===!1,alphaMap:he,alphaTest:pe,alphaHash:Le,combine:v.combine,mapUv:Ae&&u(v.map.channel),aoMapUv:Ge&&u(v.aoMap.channel),lightMapUv:Ie&&u(v.lightMap.channel),bumpMapUv:it&&u(v.bumpMap.channel),normalMapUv:Ze&&u(v.normalMap.channel),displacementMapUv:gt&&u(v.displacementMap.channel),emissiveMapUv:nt&&u(v.emissiveMap.channel),metalnessMapUv:ht&&u(v.metalnessMap.channel),roughnessMapUv:ft&&u(v.roughnessMap.channel),anisotropyMapUv:we&&u(v.anisotropyMap.channel),clearcoatMapUv:A&&u(v.clearcoatMap.channel),clearcoatNormalMapUv:_&&u(v.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:X&&u(v.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ne&&u(v.diffuseRoughnessMap.channel),iridescenceMapUv:Q&&u(v.iridescenceMap.channel),iridescenceThicknessMapUv:re&&u(v.iridescenceThicknessMap.channel),sheenColorMapUv:le&&u(v.sheenColorMap.channel),sheenRoughnessMapUv:Z&&u(v.sheenRoughnessMap.channel),specularMapUv:j&&u(v.specularMap.channel),specularColorMapUv:de&&u(v.specularColorMap.channel),specularIntensityMapUv:N&&u(v.specularIntensityMap.channel),transmissionMapUv:ee&&u(v.transmissionMap.channel),thicknessMapUv:$&&u(v.thicknessMap.channel),alphaMapUv:he&&u(v.alphaMap.channel),vertexTangents:!!E.attributes.tangent&&(Ze||Be),vertexNormals:!!E.attributes.normal,vertexColors:v.vertexColors,vertexAlphas:v.vertexColors===!0&&!!E.attributes.color&&E.attributes.color.itemSize===4,pointsUvs:D.isPoints===!0&&!!E.attributes.uv&&(Ae||he),fog:!!U,useFog:v.fog===!0,fogExp2:!!U&&U.isFogExp2,flatShading:v.wireframe===!1&&(v.flatShading===!0||E.attributes.normal===void 0&&Ze===!1&&(v.isMeshLambertMaterial||v.isMeshPhongMaterial||v.isMeshStandardMaterial||v.isMeshPhysicalMaterial)),sizeAttenuation:v.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:ce,skinning:D.isSkinnedMesh===!0,hasPositionAttribute:E.attributes.position!==void 0,morphTargets:E.morphAttributes.position!==void 0,morphNormals:E.morphAttributes.normal!==void 0,morphColors:E.morphAttributes.color!==void 0,morphTargetsCount:V,morphTextureStride:te,numSunLights:b.sun.length,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numSunLightShadows:b.sunShadowMap.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbes:b.numLightProbes,numLightProbeGrids:F.filter(xe=>xe.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:v.dithering,shadowMapEnabled:n.shadowMap.enabled&&L.length>0,shadowMapType:n.shadowMap.type,toneMapping:ae,decodeVideoTexture:Ae&&v.map.isVideoTexture===!0&&tt.getTransfer(v.map.colorSpace)===dt,decodeVideoTextureEmissive:nt&&v.emissiveMap.isVideoTexture===!0&&tt.getTransfer(v.emissiveMap.colorSpace)===dt,premultipliedAlpha:v.premultipliedAlpha,doubleSided:v.side===Ai,flipSided:v.side===Vt,useDepthPacking:v.depthPacking>=0,depthPacking:v.depthPacking||0,index0AttributeName:v.index0AttributeName,extensionClipCullDistance:qe&&v.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(qe&&v.extensions.multiDraw===!0||Ye)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:v.customProgramCacheKey()};return He.vertexUv1s=c.has(1),He.vertexUv2s=c.has(2),He.vertexUv3s=c.has(3),c.clear(),He}function M(v){const b=[];if(v.shaderID?b.push(v.shaderID):(b.push(v.customVertexShaderID),b.push(v.customFragmentShaderID)),v.defines!==void 0)for(const L in v.defines)b.push(L),b.push(v.defines[L]);return v.isRawShaderMaterial===!1&&(g(b,v),p(b,v),b.push(n.outputColorSpace)),b.push(v.customProgramCacheKey),b.join()}function g(v,b){v.push(b.precision),v.push(b.outputColorSpace),v.push(b.envMapMode),v.push(b.envMapPMREM),v.push(b.envMapMaxLod),v.push(b.envMapSize),v.push(b.mapUv),v.push(b.alphaMapUv),v.push(b.lightMapUv),v.push(b.aoMapUv),v.push(b.bumpMapUv),v.push(b.normalMapUv),v.push(b.displacementMapUv),v.push(b.emissiveMapUv),v.push(b.metalnessMapUv),v.push(b.roughnessMapUv),v.push(b.anisotropyMapUv),v.push(b.clearcoatMapUv),v.push(b.clearcoatNormalMapUv),v.push(b.clearcoatRoughnessMapUv),v.push(b.diffuseRoughnessMapUv),v.push(b.iridescenceMapUv),v.push(b.iridescenceThicknessMapUv),v.push(b.sheenColorMapUv),v.push(b.sheenRoughnessMapUv),v.push(b.specularMapUv),v.push(b.specularColorMapUv),v.push(b.specularIntensityMapUv),v.push(b.transmissionMapUv),v.push(b.thicknessMapUv),v.push(b.combine),v.push(b.fogExp2),v.push(b.sizeAttenuation),v.push(b.morphTargetsCount),v.push(b.numSunLights),v.push(b.numDirLights),v.push(b.numPointLights),v.push(b.numSpotLights),v.push(b.numSpotLightMaps),v.push(b.numHemiLights),v.push(b.numRectAreaLights),v.push(b.numSunLightShadows),v.push(b.numDirLightShadows),v.push(b.numPointLightShadows),v.push(b.numSpotLightShadows),v.push(b.numSpotLightShadowsWithMaps),v.push(b.numLightProbes),v.push(b.numLightProbeGrids),v.push(b.shadowMapType),v.push(b.toneMapping),v.push(b.numClippingPlanes),v.push(b.numClipIntersection),v.push(b.depthPacking)}function p(v,b){a.disableAll(),b.instancing&&a.enable(0),b.instancingColor&&a.enable(1),b.instancingMorph&&a.enable(2),b.matcap&&a.enable(3),b.envMap&&a.enable(4),b.normalMapObjectSpace&&a.enable(5),b.normalMapTangentSpace&&a.enable(6),b.clearcoat&&a.enable(7),b.iridescence&&a.enable(8),b.alphaTest&&a.enable(9),b.vertexColors&&a.enable(10),b.vertexAlphas&&a.enable(11),b.vertexUv1s&&a.enable(12),b.vertexUv2s&&a.enable(13),b.vertexUv3s&&a.enable(14),b.vertexTangents&&a.enable(15),b.anisotropy&&a.enable(16),b.alphaHash&&a.enable(17),b.batching&&a.enable(18),b.dispersion&&a.enable(19),b.retroreflection&&a.enable(24),b.diffuseRoughness&&a.enable(25),b.batchingColor&&a.enable(20),b.gradientMap&&a.enable(21),b.packedNormalMap&&a.enable(22),b.vertexNormals&&a.enable(23),v.push(a.mask),a.disableAll(),b.fog&&a.enable(0),b.useFog&&a.enable(1),b.flatShading&&a.enable(2),b.logarithmicDepthBuffer&&a.enable(3),b.reversedDepthBuffer&&a.enable(4),b.skinning&&a.enable(5),b.morphTargets&&a.enable(6),b.morphNormals&&a.enable(7),b.morphColors&&a.enable(8),b.premultipliedAlpha&&a.enable(9),b.shadowMapEnabled&&a.enable(10),b.doubleSided&&a.enable(11),b.flipSided&&a.enable(12),b.useDepthPacking&&a.enable(13),b.dithering&&a.enable(14),b.transmission&&a.enable(15),b.sheen&&a.enable(16),b.opaque&&a.enable(17),b.pointsUvs&&a.enable(18),b.decodeVideoTexture&&a.enable(19),b.decodeVideoTextureEmissive&&a.enable(20),b.alphaToCoverage&&a.enable(21),b.numLightProbeGrids>0&&a.enable(22),b.hasPositionAttribute&&a.enable(23),v.push(a.mask)}function S(v){const b=h[v.type];let L;if(b){const C=gi[b];L=Vi.clone(C.uniforms)}else L=v.uniforms;return L}function T(v,b){let L=d.get(b);return L!==void 0?++L.usedTimes:(L=new rg(n,b,v,s),l.push(L),d.set(b,L)),L}function x(v){if(--v.usedTimes===0){const b=l.indexOf(v);l[b]=l[l.length-1],l.pop(),d.delete(v.cacheKey),v.destroy()}}function R(v){o.remove(v)}function w(){o.dispose()}return{getParameters:m,getProgramCacheKey:M,getUniforms:S,acquireProgram:T,releaseProgram:x,releaseShaderCache:R,programs:l,dispose:w}}function hg(){let n=new WeakMap;function e(a){return n.has(a)}function t(a){let o=n.get(a);return o===void 0&&(o={},n.set(a,o)),o}function i(a){n.delete(a)}function s(a,o,c){n.get(a)[o]=c}function r(){n=new WeakMap}return{has:e,get:t,remove:i,update:s,dispose:r}}function ug(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.materialVariant!==e.materialVariant?n.materialVariant-e.materialVariant:n.z!==e.z?n.z-e.z:n.id-e.id}function wl(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function Tl(){const n=[];let e=0;const t=[],i=[],s=[];function r(){e=0,t.length=0,i.length=0,s.length=0}function a(h){let u=0;return h.isInstancedMesh&&(u+=2),h.isSkinnedMesh&&(u+=1),u}function o(h,u,m,M,g,p){let S=n[e];return S===void 0?(S={id:h.id,object:h,geometry:u,material:m,materialVariant:a(h),groupOrder:M,renderOrder:h.renderOrder,z:g,group:p},n[e]=S):(S.id=h.id,S.object=h,S.geometry=u,S.material=m,S.materialVariant=a(h),S.groupOrder=M,S.renderOrder=h.renderOrder,S.z=g,S.group=p),e++,S}function c(h,u,m,M,g,p,S){S.reversedDepth===!0&&(g=-g);const T=o(h,u,m,M,g,p);m.transmission>0?i.push(T):m.transparent===!0?s.push(T):t.push(T)}function l(h,u,m,M,g,p){const S=o(h,u,m,M,g,p);m.transmission>0?i.unshift(S):m.transparent===!0?s.unshift(S):t.unshift(S)}function d(h,u){t.length>1&&t.sort(h||ug),i.length>1&&i.sort(u||wl),s.length>1&&s.sort(u||wl)}function f(){for(let h=e,u=n.length;h<u;h++){const m=n[h];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:t,transmissive:i,transparent:s,init:r,push:c,unshift:l,finish:f,sort:d}}function fg(){let n=new WeakMap;function e(i,s){const r=n.get(i);let a;return r===void 0?(a=new Tl,n.set(i,[a])):s>=r.length?(a=new Tl,r.push(a)):a=r[s],a}function t(){n=new WeakMap}return{get:e,dispose:t}}function pg(){const n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new W,color:new Ne};break;case"SpotLight":t={position:new W,direction:new W,color:new Ne,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new W,color:new Ne,distance:0,decay:0};break;case"HemisphereLight":t={direction:new W,skyColor:new Ne,groundColor:new Ne};break;case"RectAreaLight":t={color:new Ne,position:new W,halfWidth:new W,halfHeight:new W};break}return n[e.id]=t,t}}}function mg(){const n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Oe};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Oe};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Oe,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}let gg=0;function vg(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function _g(n){const e=new pg,t=mg(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)i.probe.push(new W);const s=new W,r=new Je,a=new Je;function o(l){let d=0,f=0,h=0;for(let F=0;F<9;F++)i.probe[F].set(0,0,0);let u=0,m=0,M=0,g=0,p=0,S=0,T=0,x=0,R=0,w=0,v=0,b=0,L=0,C=0;l.sort(vg);for(let F=0,U=l.length;F<U;F++){const E=l[F],I=E.color,B=E.intensity,z=E.distance;let J=null;if(E.shadow&&E.shadow.map&&(E.shadow.map.texture.format===on?J=E.shadow.map.texture:J=E.shadow.map.depthTexture||E.shadow.map.texture),E.isAmbientLight)d+=I.r*B,f+=I.g*B,h+=I.b*B;else if(E.isLightProbe){for(let P=0;P<9;P++)i.probe[P].addScaledVector(E.sh.coefficients[P],B);C++}else if(E.isSunLight){const P=e.get(E);if(P.color.copy(E.color).multiplyScalar(E.intensity),E.castShadow){const O=E.shadow,V=t.get(E);V.shadowIntensity=O.intensity,V.shadowBias=O.bias,V.shadowNormalBias=O.normalBias,V.shadowRadius=O.radius,V.shadowMapSize.copy(O.mapSize).multiply(O.getFrameExtents()),i.sunShadow[m]=V,i.sunShadowMap[m]=J;const te=O.getViewportCount();for(let ue=0;ue<te;ue++)i.sunShadowMatrix[M+ue]=O.getMatrix(ue),i.sunShadowCascade[M+ue]=O._cascadeData[ue];M+=te,m++}i.sun[u]=P,u++}else if(E.isDirectionalLight){const P=e.get(E);if(P.color.copy(E.color).multiplyScalar(E.intensity),E.castShadow){const O=E.shadow,V=t.get(E);V.shadowIntensity=O.intensity,V.shadowBias=O.bias,V.shadowNormalBias=O.normalBias,V.shadowRadius=O.radius,V.shadowMapSize=O.mapSize,i.directionalShadow[g]=V,i.directionalShadowMap[g]=J,i.directionalShadowMatrix[g]=E.shadow.matrix,R++}i.directional[g]=P,g++}else if(E.isSpotLight){const P=e.get(E);P.position.setFromMatrixPosition(E.matrixWorld),P.color.copy(I).multiplyScalar(B),P.distance=z,P.coneCos=Math.cos(E.angle),P.penumbraCos=Math.cos(E.angle*(1-E.penumbra)),P.decay=E.decay,i.spot[S]=P;const O=E.shadow;if(E.map&&(i.spotLightMap[b]=E.map,b++,O.updateMatrices(E),E.castShadow&&L++),i.spotLightMatrix[S]=O.matrix,E.castShadow){const V=t.get(E);V.shadowIntensity=O.intensity,V.shadowBias=O.bias,V.shadowNormalBias=O.normalBias,V.shadowRadius=O.radius,V.shadowMapSize=O.mapSize,i.spotShadow[S]=V,i.spotShadowMap[S]=J,v++}S++}else if(E.isRectAreaLight){const P=e.get(E);P.color.copy(I).multiplyScalar(B),P.halfWidth.set(E.width*.5,0,0),P.halfHeight.set(0,E.height*.5,0),i.rectArea[T]=P,T++}else if(E.isPointLight){const P=e.get(E);if(P.color.copy(E.color).multiplyScalar(E.intensity),P.distance=E.distance,P.decay=E.decay,E.castShadow){const O=E.shadow,V=t.get(E);V.shadowIntensity=O.intensity,V.shadowBias=O.bias,V.shadowNormalBias=O.normalBias,V.shadowRadius=O.radius,V.shadowMapSize=O.mapSize,V.shadowCameraNear=O.camera.near,V.shadowCameraFar=O.camera.far,i.pointShadow[p]=V,i.pointShadowMap[p]=J,i.pointShadowMatrix[p]=E.shadow.matrix,w++}i.point[p]=P,p++}else if(E.isHemisphereLight){const P=e.get(E);P.skyColor.copy(E.color).multiplyScalar(B),P.groundColor.copy(E.groundColor).multiplyScalar(B),i.hemi[x]=P,x++}}T>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=ye.LTC_FLOAT_1,i.rectAreaLTC2=ye.LTC_FLOAT_2):(i.rectAreaLTC1=ye.LTC_HALF_1,i.rectAreaLTC2=ye.LTC_HALF_2)),i.ambient[0]=d,i.ambient[1]=f,i.ambient[2]=h;const D=i.hash;(D.sunLength!==u||D.directionalLength!==g||D.pointLength!==p||D.spotLength!==S||D.rectAreaLength!==T||D.hemiLength!==x||D.numSunShadows!==m||D.numDirectionalShadows!==R||D.numPointShadows!==w||D.numSpotShadows!==v||D.numSpotMaps!==b||D.numLightProbes!==C)&&(i.sun.length=u,i.directional.length=g,i.spot.length=S,i.rectArea.length=T,i.point.length=p,i.hemi.length=x,i.sunShadow.length=m,i.sunShadowMap.length=m,i.sunShadowMatrix.length=M,i.sunShadowCascade.length=M,i.directionalShadow.length=R,i.directionalShadowMap.length=R,i.directionalShadowMatrix.length=R,i.pointShadow.length=w,i.pointShadowMap.length=w,i.pointShadowMatrix.length=w,i.spotShadow.length=v,i.spotShadowMap.length=v,i.spotLightMatrix.length=v+b-L,i.spotLightMap.length=b,i.numSpotLightShadowsWithMaps=L,i.numLightProbes=C,D.sunLength=u,D.directionalLength=g,D.pointLength=p,D.spotLength=S,D.rectAreaLength=T,D.hemiLength=x,D.numSunShadows=m,D.numDirectionalShadows=R,D.numPointShadows=w,D.numSpotShadows=v,D.numSpotMaps=b,D.numLightProbes=C,i.version=gg++)}function c(l,d){let f=0,h=0,u=0,m=0,M=0,g=0;const p=d.matrixWorldInverse;for(let S=0,T=l.length;S<T;S++){const x=l[S];if(x.isSunLight){const R=i.sun[f];R.direction.setFromMatrixPosition(x.matrixWorld),R.direction.transformDirection(p),f++}else if(x.isDirectionalLight){const R=i.directional[h];R.direction.setFromMatrixPosition(x.matrixWorld),s.setFromMatrixPosition(x.target.matrixWorld),R.direction.sub(s),R.direction.transformDirection(p),h++}else if(x.isSpotLight){const R=i.spot[m];R.position.setFromMatrixPosition(x.matrixWorld),R.position.applyMatrix4(p),R.direction.setFromMatrixPosition(x.matrixWorld),s.setFromMatrixPosition(x.target.matrixWorld),R.direction.sub(s),R.direction.transformDirection(p),m++}else if(x.isRectAreaLight){const R=i.rectArea[M];R.position.setFromMatrixPosition(x.matrixWorld),R.position.applyMatrix4(p),a.identity(),r.copy(x.matrixWorld),r.premultiply(p),a.extractRotation(r),R.halfWidth.set(x.width*.5,0,0),R.halfHeight.set(0,x.height*.5,0),R.halfWidth.applyMatrix4(a),R.halfHeight.applyMatrix4(a),M++}else if(x.isPointLight){const R=i.point[u];R.position.setFromMatrixPosition(x.matrixWorld),R.position.applyMatrix4(p),u++}else if(x.isHemisphereLight){const R=i.hemi[g];R.direction.setFromMatrixPosition(x.matrixWorld),R.direction.transformDirection(p),g++}}}return{setup:o,setupView:c,state:i}}function El(n){const e=new _g(n),t=[],i=[],s=[];function r(f){d.camera=f,t.length=0,i.length=0,s.length=0}function a(f){f.isLightProbeGrid?s.push(f):t.push(f)}function o(f){i.push(f)}function c(){e.setup(t),s.sort((f,h)=>f.priority-h.priority||f.id-h.id)}function l(f){e.setupView(t,f)}const d={lightsArray:t,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:d,setupLights:c,setupLightsView:l,pushLight:a,pushShadow:o}}function Sg(n){let e=new WeakMap;function t(s,r=0){const a=e.get(s);let o;return a===void 0?(o=new El(n),e.set(s,[o])):r>=a.length?(o=new El(n),a.push(o)):o=a[r],o}function i(){e=new WeakMap}return{get:t,dispose:i}}const Mg=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,xg=`uniform sampler2D shadow_pass;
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
}`,bg=[new W(1,0,0),new W(-1,0,0),new W(0,1,0),new W(0,-1,0),new W(0,0,1),new W(0,0,-1)],yg=[new W(0,-1,0),new W(0,-1,0),new W(0,0,1),new W(0,0,-1),new W(0,-1,0),new W(0,-1,0)],Al=new Je,Kn=new W,Xr=new W;function wg(n,e,t){let i=new fs;const s=new Oe,r=new Oe,a=new St,o=new Ah,c=new Rh,l={},d=t.maxTextureSize,f={[sn]:Vt,[Vt]:sn,[Ai]:Ai},h=new Yt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Oe},radius:{value:4}},vertexShader:Mg,fragmentShader:xg}),u=h.clone();u.defines.HORIZONTAL_PASS=1;const m=new ti;m.setAttribute("position",new Hi(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const M=new Lt(m,h),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=es;let p=this.type;this.render=function(w,v,b){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||w.length===0)return;this.type===ed&&(Ue("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=es);const L=n.getRenderTarget(),C=n.getActiveCubeFace(),D=n.getActiveMipmapLevel(),F=n.state;F.setBlending(zt),F.buffers.depth.getReversed()===!0?F.buffers.color.setClear(0,0,0,0):F.buffers.color.setClear(1,1,1,1),F.buffers.depth.setTest(!0),F.setScissorTest(!1);const U=p!==this.type;U&&v.traverse(function(E){E.material&&(Array.isArray(E.material)?E.material.forEach(I=>I.needsUpdate=!0):E.material.needsUpdate=!0)});for(let E=0,I=w.length;E<I;E++){const B=w[E],z=B.shadow;if(z===void 0){Ue("WebGLShadowMap:",B,"has no shadow.");continue}if(z.autoUpdate===!1&&z.needsUpdate===!1)continue;s.copy(z.mapSize);const J=z.getFrameExtents();s.multiply(J),r.copy(z.mapSize),(s.x>d||s.y>d)&&(s.x>d&&(r.x=Math.floor(d/J.x),s.x=r.x*J.x,z.mapSize.x=r.x),s.y>d&&(r.y=Math.floor(d/J.y),s.y=r.y*J.y,z.mapSize.y=r.y));const P=n.state.buffers.depth.getReversed();if(z.camera._reversedDepth=P,z.map===null||U===!0){if(z.map!==null&&(z.map.depthTexture!==null&&(z.map.depthTexture.dispose(),z.map.depthTexture=null),z.map.dispose()),this.type===jn){if(B.isPointLight){Ue("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}z.map=new Kt(s.x,s.y,{format:on,type:Ft,minFilter:Tt,magFilter:Tt,generateMipmaps:!1}),z.map.texture.name=B.name+".shadowMap",z.map.depthTexture=new ln(s.x,s.y,jt),z.map.depthTexture.name=B.name+".shadowMapDepth",z.map.depthTexture.format=Wi,z.map.depthTexture.compareFunction=null,z.map.depthTexture.minFilter=wt,z.map.depthTexture.magFilter=wt}else B.isPointLight?(z.map=new ho(s.x),z.map.depthTexture=new vc(s.x,_i)):(z.map=new Kt(s.x,s.y),z.map.depthTexture=new ln(s.x,s.y,_i)),z.map.depthTexture.name=B.name+".shadowMap",z.map.depthTexture.format=Wi,this.type===es?(z.map.depthTexture.compareFunction=P?nc:ic,z.map.depthTexture.minFilter=Tt,z.map.depthTexture.magFilter=Tt):(z.map.depthTexture.compareFunction=null,z.map.depthTexture.minFilter=wt,z.map.depthTexture.magFilter=wt);z.camera.updateProjectionMatrix()}z.map.isWebGLCubeRenderTarget!==!0&&(z.map.width!==s.x||z.map.height!==s.y)&&z.map.setSize(s.x,s.y);const O=z.map.isWebGLCubeRenderTarget?6:z.getViewportCount();B.isPointLight!==!0&&z.updateMatrices(B,b);const V=(z.camera.layers.mask&4294967294)!==0?z.camera.layers:b.layers;for(let te=0;te<O;te++){const ue=z.getCamera(te);if(B.isPointLight){const H=z.camera,se=z.matrix,fe=B.distance||H.far;fe!==H.far&&(H.far=fe,H.updateProjectionMatrix()),Kn.setFromMatrixPosition(B.matrixWorld),H.position.copy(Kn),Xr.copy(H.position),Xr.add(bg[te]),H.up.copy(yg[te]),H.lookAt(Xr),H.updateMatrixWorld(),se.makeTranslation(-Kn.x,-Kn.y,-Kn.z),Al.multiplyMatrices(H.projectionMatrix,H.matrixWorldInverse),z._frustum.setFromProjectionMatrix(Al,H.coordinateSystem,H.reversedDepth)}if(z.map.isWebGLCubeRenderTarget)n.setRenderTarget(z.map,te),n.clear();else{te===0&&(n.setRenderTarget(z.map),n.clear());const H=z.getViewport(te);a.set(r.x*H.x,r.y*H.y,r.x*H.z,r.y*H.w),F.viewport(a)}i=z.getFrustum(te),x(v,b,ue,B,V,this.type)}z.isPointLightShadow!==!0&&this.type===jn&&S(z,b),z.needsUpdate=!1}p=this.type,g.needsUpdate=!1,n.setRenderTarget(L,C,D)};function S(w,v){const b=e.update(M);h.defines.VSM_SAMPLES!==w.blurSamples&&(h.defines.VSM_SAMPLES=w.blurSamples,u.defines.VSM_SAMPLES=w.blurSamples,h.needsUpdate=!0,u.needsUpdate=!0),w.mapPass===null?w.mapPass=new Kt(s.x,s.y,{format:on,type:Ft}):(w.mapPass.width!==w.map.width||w.mapPass.height!==w.map.height)&&w.mapPass.setSize(w.map.width,w.map.height),h.uniforms.shadow_pass.value=w.map.depthTexture,h.uniforms.resolution.value.set(w.map.width,w.map.height),h.uniforms.radius.value=w.radius,n.setRenderTarget(w.mapPass),n.clear(),n.renderBufferDirect(v,null,b,h,M,null),u.uniforms.shadow_pass.value=w.mapPass.texture,u.uniforms.resolution.value.set(w.map.width,w.map.height),u.uniforms.radius.value=w.radius,n.setRenderTarget(w.map),n.clear(),n.renderBufferDirect(v,null,b,u,M,null)}function T(w,v,b,L){let C=null;const D=b.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(D!==void 0)C=D;else if(C=b.isPointLight===!0?c:o,n.localClippingEnabled&&v.clipShadows===!0&&Array.isArray(v.clippingPlanes)&&v.clippingPlanes.length!==0||v.displacementMap&&v.displacementScale!==0||v.alphaMap&&v.alphaTest>0||v.map&&v.alphaTest>0||v.alphaToCoverage===!0){const F=C.uuid,U=v.uuid;let E=l[F];E===void 0&&(E={},l[F]=E);let I=E[U];I===void 0&&(I=C.clone(),E[U]=I,v.addEventListener("dispose",R)),C=I}if(C.visible=v.visible,C.wireframe=v.wireframe,L===jn?C.side=v.shadowSide!==null?v.shadowSide:v.side:C.side=v.shadowSide!==null?v.shadowSide:f[v.side],C.alphaMap=v.alphaMap,C.alphaTest=v.alphaToCoverage===!0?.5:v.alphaTest,C.map=v.map,C.clipShadows=v.clipShadows,C.clippingPlanes=v.clippingPlanes,C.clipIntersection=v.clipIntersection,C.displacementMap=v.displacementMap,C.displacementScale=v.displacementScale,C.displacementBias=v.displacementBias,C.wireframeLinewidth=v.wireframeLinewidth,C.linewidth=v.linewidth,b.isPointLight===!0&&C.isMeshDistanceMaterial===!0){const F=n.properties.get(C);F.light=b}return C}function x(w,v,b,L,C,D){if(w.visible===!1)return;if(w.layers.test(C)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&D===jn)&&(!w.frustumCulled||w.intersectsFrustum(i))){w.modelViewMatrix.multiplyMatrices(b.matrixWorldInverse,w.matrixWorld);const E=e.update(w),I=w.material;if(Array.isArray(I)){const B=E.groups;for(let z=0,J=B.length;z<J;z++){const P=B[z],O=I[P.materialIndex];if(O&&O.visible){const V=T(w,O,L,D);w.onBeforeShadow(n,w,v,b,E,V,P),n.renderBufferDirect(b,null,E,V,w,P),w.onAfterShadow(n,w,v,b,E,V,P)}}}else if(I.visible){const B=T(w,I,L,D);w.onBeforeShadow(n,w,v,b,E,B,null),n.renderBufferDirect(b,null,E,B,w,null),w.onAfterShadow(n,w,v,b,E,B,null)}}const U=w.children;for(let E=0,I=U.length;E<I;E++)x(U[E],v,b,L,C,D)}function R(w){w.target.removeEventListener("dispose",R);for(const b in l){const L=l[b],C=w.target.uuid;C in L&&(L[C].dispose(),delete L[C])}}}function Tg(n,e){function t(){let N=!1;const ee=new St;let $=null;const me=new St(0,0,0,0);return{setMask:function(he){$!==he&&!N&&(n.colorMask(he,he,he,he),$=he)},setLocked:function(he){N=he},setClear:function(he,pe,Le,qe,ae){ae===!0&&(he*=qe,pe*=qe,Le*=qe),ee.set(he,pe,Le,qe),me.equals(ee)===!1&&(n.clearColor(he,pe,Le,qe),me.copy(ee))},reset:function(){N=!1,$=null,me.set(-1,0,0,0)}}}function i(){let N=!1,ee=!1,$=null,me=null,he=null;return{setReversed:function(pe){if(ee!==pe){const Le=e.get("EXT_clip_control");pe?Le.clipControlEXT(Le.LOWER_LEFT_EXT,Le.ZERO_TO_ONE_EXT):Le.clipControlEXT(Le.LOWER_LEFT_EXT,Le.NEGATIVE_ONE_TO_ONE_EXT),ee=pe;const qe=he;he=null,this.setClear(qe)}},getReversed:function(){return ee},setTest:function(pe){pe?ce(n.DEPTH_TEST):Ee(n.DEPTH_TEST)},setMask:function(pe){$!==pe&&!N&&(n.depthMask(pe),$=pe)},setFunc:function(pe){if(ee&&(pe=Cd[pe]),me!==pe){switch(pe){case Qr:n.depthFunc(n.NEVER);break;case ea:n.depthFunc(n.ALWAYS);break;case ta:n.depthFunc(n.LESS);break;case as:n.depthFunc(n.LEQUAL);break;case ia:n.depthFunc(n.EQUAL);break;case na:n.depthFunc(n.GEQUAL);break;case sa:n.depthFunc(n.GREATER);break;case ra:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}me=pe}},setLocked:function(pe){N=pe},setClear:function(pe){he!==pe&&(he=pe,ee&&(pe=1-pe),n.clearDepth(pe))},reset:function(){N=!1,$=null,me=null,he=null,ee=!1}}}function s(){let N=!1,ee=null,$=null,me=null,he=null,pe=null,Le=null,qe=null,ae=null;return{setTest:function(Fe){N||(Fe?ce(n.STENCIL_TEST):Ee(n.STENCIL_TEST))},setMask:function(Fe){ee!==Fe&&!N&&(n.stencilMask(Fe),ee=Fe)},setFunc:function(Fe,He,xe){($!==Fe||me!==He||he!==xe)&&(n.stencilFunc(Fe,He,xe),$=Fe,me=He,he=xe)},setOp:function(Fe,He,xe){(pe!==Fe||Le!==He||qe!==xe)&&(n.stencilOp(Fe,He,xe),pe=Fe,Le=He,qe=xe)},setLocked:function(Fe){N=Fe},setClear:function(Fe){ae!==Fe&&(n.clearStencil(Fe),ae=Fe)},reset:function(){N=!1,ee=null,$=null,me=null,he=null,pe=null,Le=null,qe=null,ae=null}}}const r=new t,a=new i,o=new s;let c={};const l=new WeakMap;let d={},f={},h={},u=new WeakMap,m=[],M=null,g=!1,p=null,S=null,T=null,x=null,R=null,w=null,v=null,b=new Ne(0,0,0),L=0,C=!1,D=null,F=null,U=null,E=null,I=null;const B=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let z=!1,J=0;const P=n.getParameter(n.VERSION);P.indexOf("WebGL")!==-1?(J=parseFloat(/^WebGL (\d)/.exec(P)[1]),z=J>=1):P.indexOf("OpenGL ES")!==-1&&(J=parseFloat(/^OpenGL ES (\d)/.exec(P)[1]),z=J>=2);let O=null,V={};const te=n.getParameter(n.SCISSOR_BOX),ue=n.getParameter(n.VIEWPORT),H=new St().fromArray(te),se=new St().fromArray(ue);function fe(N,ee,$,me){const he=new Uint8Array(4),pe=n.createTexture();n.bindTexture(N,pe),n.texParameteri(N,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(N,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Le=0;Le<$;Le++)N===n.TEXTURE_3D||N===n.TEXTURE_2D_ARRAY?n.texImage3D(ee,0,n.RGBA,1,1,me,0,n.RGBA,n.UNSIGNED_BYTE,he):n.texImage2D(ee+Le,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,he);return pe}const Me={};Me[n.TEXTURE_2D]=fe(n.TEXTURE_2D,n.TEXTURE_2D,1),Me[n.TEXTURE_CUBE_MAP]=fe(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),Me[n.TEXTURE_2D_ARRAY]=fe(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),Me[n.TEXTURE_3D]=fe(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),ce(n.DEPTH_TEST),a.setFunc(as),it(!1),Ze(yo),ce(n.CULL_FACE),Ge(zt);function ce(N){d[N]!==!0&&(n.enable(N),d[N]=!0)}function Ee(N){d[N]!==!1&&(n.disable(N),d[N]=!1)}function Ye(N,ee){return h[N]!==ee?(n.bindFramebuffer(N,ee),h[N]=ee,N===n.DRAW_FRAMEBUFFER&&(h[n.FRAMEBUFFER]=ee),N===n.FRAMEBUFFER&&(h[n.DRAW_FRAMEBUFFER]=ee),!0):!1}function Ae(N,ee){let $=m,me=!1;if(N){$=u.get(ee),$===void 0&&($=[],u.set(ee,$));const he=N.textures;if($.length!==he.length||$[0]!==n.COLOR_ATTACHMENT0){for(let pe=0,Le=he.length;pe<Le;pe++)$[pe]=n.COLOR_ATTACHMENT0+pe;$.length=he.length,me=!0}}else $[0]!==n.BACK&&($[0]=n.BACK,me=!0);me&&n.drawBuffers($)}function ke(N){return M!==N?(n.useProgram(N),M=N,!0):!1}const oe={[vi]:n.FUNC_ADD,[td]:n.FUNC_SUBTRACT,[id]:n.FUNC_REVERSE_SUBTRACT};oe[nd]=n.MIN,oe[sd]=n.MAX;const be={[Jn]:n.ZERO,[rd]:n.ONE,[ad]:n.SRC_COLOR,[Yl]:n.SRC_ALPHA,[dd]:n.SRC_ALPHA_SATURATE,[Jr]:n.DST_COLOR,[jr]:n.DST_ALPHA,[od]:n.ONE_MINUS_SRC_COLOR,[Kl]:n.ONE_MINUS_SRC_ALPHA,[cd]:n.ONE_MINUS_DST_COLOR,[ld]:n.ONE_MINUS_DST_ALPHA,[hd]:n.CONSTANT_COLOR,[ud]:n.ONE_MINUS_CONSTANT_COLOR,[fd]:n.CONSTANT_ALPHA,[pd]:n.ONE_MINUS_CONSTANT_ALPHA};function Ge(N,ee,$,me,he,pe,Le,qe,ae,Fe){if(N===zt){g===!0&&(Ee(n.BLEND),g=!1);return}if(g===!1&&(ce(n.BLEND),g=!0),N!==ql){if(N!==p||Fe!==C){if((S!==vi||R!==vi)&&(n.blendEquation(n.FUNC_ADD),S=vi,R=vi),Fe)switch(N){case ts:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case wo:n.blendFunc(n.ONE,n.ONE);break;case To:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Eo:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:ot("WebGLState: Invalid blending: ",N);break}else switch(N){case ts:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case wo:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case To:ot("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Eo:ot("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:ot("WebGLState: Invalid blending: ",N);break}T=null,x=null,w=null,v=null,b.set(0,0,0),L=0,p=N,C=Fe}return}he=he||ee,pe=pe||$,Le=Le||me,(ee!==S||he!==R)&&(n.blendEquationSeparate(oe[ee],oe[he]),S=ee,R=he),($!==T||me!==x||pe!==w||Le!==v)&&(n.blendFuncSeparate(be[$],be[me],be[pe],be[Le]),T=$,x=me,w=pe,v=Le),(qe.equals(b)===!1||ae!==L)&&(n.blendColor(qe.r,qe.g,qe.b,ae),b.copy(qe),L=ae),p=N,C=!1}function Ie(N,ee){N.side===Ai?Ee(n.CULL_FACE):ce(n.CULL_FACE);let $=N.side===Vt;ee&&($=!$),it($),N.blending===ts&&N.transparent===!1?Ge(zt):Ge(N.blending,N.blendEquation,N.blendSrc,N.blendDst,N.blendEquationAlpha,N.blendSrcAlpha,N.blendDstAlpha,N.blendColor,N.blendAlpha,N.premultipliedAlpha),a.setFunc(N.depthFunc),a.setTest(N.depthTest),a.setMask(N.depthWrite),r.setMask(N.colorWrite);const me=N.stencilWrite;o.setTest(me),me&&(o.setMask(N.stencilWriteMask),o.setFunc(N.stencilFunc,N.stencilRef,N.stencilFuncMask),o.setOp(N.stencilFail,N.stencilZFail,N.stencilZPass)),nt(N.polygonOffset,N.polygonOffsetFactor,N.polygonOffsetUnits),N.alphaToCoverage===!0?ce(n.SAMPLE_ALPHA_TO_COVERAGE):Ee(n.SAMPLE_ALPHA_TO_COVERAGE)}function it(N){D!==N&&(N?n.frontFace(n.CW):n.frontFace(n.CCW),D=N)}function Ze(N){N!==Jc?(ce(n.CULL_FACE),N!==F&&(N===yo?n.cullFace(n.BACK):N===Qc?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):Ee(n.CULL_FACE),F=N}function gt(N){N!==U&&(z&&n.lineWidth(N),U=N)}function nt(N,ee,$){N?(ce(n.POLYGON_OFFSET_FILL),(E!==ee||I!==$)&&(E=ee,I=$,a.getReversed()&&(ee=-ee,$=-$),n.polygonOffset(ee,$))):Ee(n.POLYGON_OFFSET_FILL)}function ht(N){N?ce(n.SCISSOR_TEST):Ee(n.SCISSOR_TEST)}function ft(N){N===void 0&&(N=n.TEXTURE0+B-1),O!==N&&(n.activeTexture(N),O=N)}function Be(N,ee,$){$===void 0&&(O===null?$=n.TEXTURE0+B-1:$=O);let me=V[$];me===void 0&&(me={type:void 0,texture:void 0},V[$]=me),(me.type!==N||me.texture!==ee)&&(O!==$&&(n.activeTexture($),O=$),n.bindTexture(N,ee||Me[N]),me.type=N,me.texture=ee)}function G(){const N=V[O];N!==void 0&&N.type!==void 0&&(n.bindTexture(N.type,null),N.type=void 0,N.texture=void 0)}function Xe(){try{n.compressedTexImage2D(...arguments)}catch(N){ot("WebGLState:",N)}}function ze(){try{n.compressedTexImage3D(...arguments)}catch(N){ot("WebGLState:",N)}}function ve(){try{n.texSubImage2D(...arguments)}catch(N){ot("WebGLState:",N)}}function ie(){try{n.texSubImage3D(...arguments)}catch(N){ot("WebGLState:",N)}}function Ke(){try{n.compressedTexSubImage2D(...arguments)}catch(N){ot("WebGLState:",N)}}function _e(){try{n.compressedTexSubImage3D(...arguments)}catch(N){ot("WebGLState:",N)}}function we(){try{n.texStorage2D(...arguments)}catch(N){ot("WebGLState:",N)}}function A(){try{n.texStorage3D(...arguments)}catch(N){ot("WebGLState:",N)}}function _(){try{n.texImage2D(...arguments)}catch(N){ot("WebGLState:",N)}}function X(){try{n.texImage3D(...arguments)}catch(N){ot("WebGLState:",N)}}function ne(N){return f[N]!==void 0?f[N]:n.getParameter(N)}function Q(N,ee){f[N]!==ee&&(n.pixelStorei(N,ee),f[N]=ee)}function re(N){H.equals(N)===!1&&(n.scissor(N.x,N.y,N.z,N.w),H.copy(N))}function le(N){se.equals(N)===!1&&(n.viewport(N.x,N.y,N.z,N.w),se.copy(N))}function Z(N,ee){let $=l.get(ee);$===void 0&&($=new WeakMap,l.set(ee,$));let me=$.get(N);me===void 0&&(me=n.getUniformBlockIndex(ee,N.name),n.uniformBlockBinding(ee,me,me),$.set(N,me))}function j(N,ee,$){const he=l.get(ee).get(N);c[he]!==$&&(n.bindBufferBase(n.UNIFORM_BUFFER,he,$),c[he]=$)}function de(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),a.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),d={},f={},O=null,V={},h={},c={},u=new WeakMap,m=[],M=null,g=!1,p=null,S=null,T=null,x=null,R=null,w=null,v=null,b=new Ne(0,0,0),L=0,C=!1,D=null,F=null,U=null,E=null,I=null,H.set(0,0,n.canvas.width,n.canvas.height),se.set(0,0,n.canvas.width,n.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:ce,disable:Ee,bindFramebuffer:Ye,drawBuffers:Ae,useProgram:ke,setBlending:Ge,setMaterial:Ie,setFlipSided:it,setCullFace:Ze,setLineWidth:gt,setPolygonOffset:nt,setScissorTest:ht,activeTexture:ft,bindTexture:Be,unbindTexture:G,compressedTexImage2D:Xe,compressedTexImage3D:ze,texImage2D:_,texImage3D:X,pixelStorei:Q,getParameter:ne,updateUBOMapping:Z,uniformBlockBinding:j,texStorage2D:we,texStorage3D:A,texSubImage2D:ve,texSubImage3D:ie,compressedTexSubImage2D:Ke,compressedTexSubImage3D:_e,scissor:re,viewport:le,reset:de}}function Eg(n,e,t,i,s,r,a){const o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new Oe,d=new WeakMap,f=new Set;let h;const u=new WeakMap,m=new Set,M=new FinalizationRegistry(A=>m.delete(A));let g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(A,_){return g?new OffscreenCanvas(A,_):cr("canvas")}function S(A,_,X){let ne=1;const Q=we(A);if((Q.width>X||Q.height>X)&&(ne=X/Math.max(Q.width,Q.height)),ne<1)if(typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&A instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&A instanceof ImageBitmap||typeof VideoFrame<"u"&&A instanceof VideoFrame){const re=Math.floor(ne*Q.width),le=Math.floor(ne*Q.height);h===void 0&&(h=p(re,le));const Z=_?p(re,le):h;return Z.width=re,Z.height=le,Z.getContext("2d").drawImage(A,0,0,re,le),Ue("WebGLRenderer: Texture has been resized from ("+Q.width+"x"+Q.height+") to ("+re+"x"+le+")."),Z}else return"data"in A&&Ue("WebGLRenderer: Image in DataTexture is too big ("+Q.width+"x"+Q.height+")."),A;return A}function T(A){return A.generateMipmaps}function x(A){n.generateMipmap(A)}function R(A){return A.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:A.isWebGL3DRenderTarget?n.TEXTURE_3D:A.isWebGLArrayRenderTarget||A.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function w(A,_,X,ne,Q,re=!1){if(A!==null){if(n[A]!==void 0)return n[A];Ue("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+A+"'")}let le;ne&&(le=e.get("EXT_texture_norm16"),le||Ue("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let Z=_;if(_===n.RED&&(X===n.FLOAT&&(Z=n.R32F),X===n.HALF_FLOAT&&(Z=n.R16F),X===n.UNSIGNED_BYTE&&(Z=n.R8),X===n.UNSIGNED_SHORT&&le&&(Z=le.R16_EXT),X===n.SHORT&&le&&(Z=le.R16_SNORM_EXT)),_===n.RED_INTEGER&&(X===n.UNSIGNED_BYTE&&(Z=n.R8UI),X===n.UNSIGNED_SHORT&&(Z=n.R16UI),X===n.UNSIGNED_INT&&(Z=n.R32UI),X===n.BYTE&&(Z=n.R8I),X===n.SHORT&&(Z=n.R16I),X===n.INT&&(Z=n.R32I)),_===n.RG&&(X===n.FLOAT&&(Z=n.RG32F),X===n.HALF_FLOAT&&(Z=n.RG16F),X===n.UNSIGNED_BYTE&&(Z=n.RG8),X===n.UNSIGNED_SHORT&&le&&(Z=le.RG16_EXT),X===n.SHORT&&le&&(Z=le.RG16_SNORM_EXT)),_===n.RG_INTEGER&&(X===n.UNSIGNED_BYTE&&(Z=n.RG8UI),X===n.UNSIGNED_SHORT&&(Z=n.RG16UI),X===n.UNSIGNED_INT&&(Z=n.RG32UI),X===n.BYTE&&(Z=n.RG8I),X===n.SHORT&&(Z=n.RG16I),X===n.INT&&(Z=n.RG32I)),_===n.RGB_INTEGER&&(X===n.UNSIGNED_BYTE&&(Z=n.RGB8UI),X===n.UNSIGNED_SHORT&&(Z=n.RGB16UI),X===n.UNSIGNED_INT&&(Z=n.RGB32UI),X===n.BYTE&&(Z=n.RGB8I),X===n.SHORT&&(Z=n.RGB16I),X===n.INT&&(Z=n.RGB32I)),_===n.RGBA_INTEGER&&(X===n.UNSIGNED_BYTE&&(Z=n.RGBA8UI),X===n.UNSIGNED_SHORT&&(Z=n.RGBA16UI),X===n.UNSIGNED_INT&&(Z=n.RGBA32UI),X===n.BYTE&&(Z=n.RGBA8I),X===n.SHORT&&(Z=n.RGBA16I),X===n.INT&&(Z=n.RGBA32I)),_===n.RGB&&(X===n.UNSIGNED_SHORT&&le&&(Z=le.RGB16_EXT),X===n.SHORT&&le&&(Z=le.RGB16_SNORM_EXT),X===n.UNSIGNED_INT_5_9_9_9_REV&&(Z=n.RGB9_E5),X===n.UNSIGNED_INT_10F_11F_11F_REV&&(Z=n.R11F_G11F_B10F)),_===n.RGBA){const j=re?lr:tt.getTransfer(Q);X===n.FLOAT&&(Z=n.RGBA32F),X===n.HALF_FLOAT&&(Z=n.RGBA16F),X===n.UNSIGNED_BYTE&&(Z=j===dt?n.SRGB8_ALPHA8:n.RGBA8),X===n.UNSIGNED_SHORT&&le&&(Z=le.RGBA16_EXT),X===n.SHORT&&le&&(Z=le.RGBA16_SNORM_EXT),X===n.UNSIGNED_SHORT_4_4_4_4&&(Z=n.RGBA4),X===n.UNSIGNED_SHORT_5_5_5_1&&(Z=n.RGB5_A1)}return(Z===n.R16F||Z===n.R32F||Z===n.RG16F||Z===n.RG32F||Z===n.RGBA16F||Z===n.RGBA32F)&&e.get("EXT_color_buffer_float"),Z}function v(A,_){let X;return A?_===null||_===_i||_===an?X=n.DEPTH24_STENCIL8:_===jt?X=n.DEPTH32F_STENCIL8:_===ls&&(X=n.DEPTH24_STENCIL8,Ue("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):_===null||_===_i||_===an?X=n.DEPTH_COMPONENT24:_===jt?X=n.DEPTH_COMPONENT32F:_===ls&&(X=n.DEPTH_COMPONENT16),X}function b(A,_){return T(A)===!0||A.isFramebufferTexture&&A.minFilter!==wt&&A.minFilter!==Tt?Math.log2(Math.max(_.width,_.height))+1:A.mipmaps.length>0?A.mipmaps.length:A.isCompressedTexture&&Array.isArray(A.image)?_.mipmaps.length:1}function L(A){const _=new WeakRef(A);i.get(A).__ref=_,m.add(_),M.register(A,_,_)}function C(A){const _=i.get(A).__ref;_!==void 0&&(m.delete(_),M.unregister(_))}function D(A){U(A.target)}function F(A){E(A.target)}function U(A){A.removeEventListener("dispose",D),C(A),B(A),A.isVideoTexture&&d.delete(A),A.isHTMLTexture&&f.delete(A)}function E(A){A.removeEventListener("dispose",F),C(A),J(A)}function I(){for(const A of m){const _=A.deref();_!==void 0&&(_.isRenderTarget===!0?E(_):U(_))}m.clear(),f.clear()}function B(A){const _=i.get(A);if(_.__webglInit===void 0)return;const X=A.source,ne=u.get(X);if(ne){const Q=ne[_.__cacheKey];Q.usedTimes--,Q.usedTimes===0&&z(A),Object.keys(ne).length===0&&u.delete(X)}i.remove(A)}function z(A){const _=i.get(A);n.deleteTexture(_.__webglTexture);const X=A.source,ne=u.get(X);delete ne[_.__cacheKey],a.memory.textures--}function J(A){const _=i.get(A);_.__depthDisposeCallback&&_.__depthDisposeCallback();const X=A.depthTexture;if(X&&X.renderTarget===A&&U(X),A.isWebGLCubeRenderTarget)for(let Q=0;Q<6;Q++){if(Array.isArray(_.__webglFramebuffer[Q]))for(let re=0;re<_.__webglFramebuffer[Q].length;re++)n.deleteFramebuffer(_.__webglFramebuffer[Q][re]);else n.deleteFramebuffer(_.__webglFramebuffer[Q]);_.__webglDepthbuffer&&n.deleteRenderbuffer(_.__webglDepthbuffer[Q])}else{if(Array.isArray(_.__webglFramebuffer))for(let Q=0;Q<_.__webglFramebuffer.length;Q++)n.deleteFramebuffer(_.__webglFramebuffer[Q]);else n.deleteFramebuffer(_.__webglFramebuffer);if(_.__webglDepthbuffer&&n.deleteRenderbuffer(_.__webglDepthbuffer),_.__webglMultisampledFramebuffer&&n.deleteFramebuffer(_.__webglMultisampledFramebuffer),_.__webglColorRenderbuffer)for(let Q=0;Q<_.__webglColorRenderbuffer.length;Q++)_.__webglColorRenderbuffer[Q]&&n.deleteRenderbuffer(_.__webglColorRenderbuffer[Q]);_.__webglDepthRenderbuffer&&n.deleteRenderbuffer(_.__webglDepthRenderbuffer)}const ne=A.textures;for(let Q=0,re=ne.length;Q<re;Q++){const le=i.get(ne[Q]);le.__webglTexture&&(n.deleteTexture(le.__webglTexture),a.memory.textures--),i.remove(ne[Q])}i.remove(A)}let P=0;function O(){P=0}function V(){return P}function te(A){P=A}function ue(){const A=P;return A>=s.maxTextures&&Ue("WebGLTextures: Trying to use "+(A+1)+" texture units while this GPU supports only "+s.maxTextures),P+=1,A}function H(A){const _=[];return _.push(A.wrapS),_.push(A.wrapT),_.push(A.wrapR||0),_.push(A.magFilter),_.push(A.minFilter),_.push(A.anisotropy),_.push(A.internalFormat),_.push(A.format),_.push(A.type),_.push(A.generateMipmaps),_.push(A.mipmapsAutoUpdate),_.push(A.premultiplyAlpha),_.push(A.flipY),_.push(A.unpackAlignment),_.push(A.colorSpace),_.join()}function se(A,_){const X=i.get(A);if(A.isVideoTexture&&Ke(A),A.isRenderTargetTexture===!1&&A.isExternalTexture!==!0&&A.version>0&&X.__version!==A.version){const ne=A.image;if(ne===null)Ue("WebGLRenderer: Texture marked for update but no image data found.");else if(ne.complete===!1)Ue("WebGLRenderer: Texture marked for update but image is incomplete");else{Ie(X,A,_);return}}else A.isExternalTexture&&(X.__webglTexture=A.sourceTexture?A.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,X.__webglTexture,n.TEXTURE0+_)}function fe(A,_){const X=i.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&X.__version!==A.version){Ie(X,A,_);return}else A.isExternalTexture&&(X.__webglTexture=A.sourceTexture?A.sourceTexture:null);t.bindTexture(n.TEXTURE_2D_ARRAY,X.__webglTexture,n.TEXTURE0+_)}function Me(A,_){const X=i.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&X.__version!==A.version){Ie(X,A,_);return}t.bindTexture(n.TEXTURE_3D,X.__webglTexture,n.TEXTURE0+_)}function ce(A,_){const X=i.get(A);if(A.version>0&&X.__version!==A.version){it(X,A,_);return}t.bindTexture(n.TEXTURE_CUBE_MAP,X.__webglTexture,n.TEXTURE0+_)}const Ee={[rn]:n.REPEAT,[ci]:n.CLAMP_TO_EDGE,[aa]:n.MIRRORED_REPEAT},Ye={[wt]:n.NEAREST,[vd]:n.NEAREST_MIPMAP_NEAREST,[Ss]:n.NEAREST_MIPMAP_LINEAR,[Tt]:n.LINEAR,[Sr]:n.LINEAR_MIPMAP_NEAREST,[Pi]:n.LINEAR_MIPMAP_LINEAR},Ae={[xd]:n.NEVER,[sc]:n.ALWAYS,[bd]:n.LESS,[ic]:n.LEQUAL,[yd]:n.EQUAL,[nc]:n.GEQUAL,[wd]:n.GREATER,[Td]:n.NOTEQUAL};function ke(A,_){if(_.type===jt&&e.has("OES_texture_float_linear")===!1&&(_.magFilter===Tt||_.magFilter===Sr||_.magFilter===Ss||_.magFilter===Pi||_.minFilter===Tt||_.minFilter===Sr||_.minFilter===Ss||_.minFilter===Pi)&&Ue("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(A,n.TEXTURE_WRAP_S,Ee[_.wrapS]),n.texParameteri(A,n.TEXTURE_WRAP_T,Ee[_.wrapT]),(A===n.TEXTURE_3D||A===n.TEXTURE_2D_ARRAY)&&n.texParameteri(A,n.TEXTURE_WRAP_R,Ee[_.wrapR]),n.texParameteri(A,n.TEXTURE_MAG_FILTER,Ye[_.magFilter]),n.texParameteri(A,n.TEXTURE_MIN_FILTER,Ye[_.minFilter]),_.compareFunction&&(n.texParameteri(A,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(A,n.TEXTURE_COMPARE_FUNC,Ae[_.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(_.magFilter===wt||_.minFilter!==Ss&&_.minFilter!==Pi||_.type===jt&&e.has("OES_texture_float_linear")===!1)return;if(_.anisotropy>1||i.get(_).__currentAnisotropy){const X=e.get("EXT_texture_filter_anisotropic");n.texParameterf(A,X.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(_.anisotropy,s.getMaxAnisotropy())),i.get(_).__currentAnisotropy=_.anisotropy}}}function oe(A,_){let X=!1;A.__webglInit===void 0&&(A.__webglInit=!0,_.addEventListener("dispose",D),L(_));const ne=_.source;let Q=u.get(ne);Q===void 0&&(Q={},u.set(ne,Q));const re=H(_);if(re!==A.__cacheKey){Q[re]===void 0&&(Q[re]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,X=!0),Q[re].usedTimes++;const le=Q[A.__cacheKey];le!==void 0&&(Q[A.__cacheKey].usedTimes--,le.usedTimes===0&&z(_)),A.__cacheKey=re,A.__webglTexture=Q[re].texture}return X}function be(A,_,X){return Math.floor(Math.floor(A/X)/_)}function Ge(A,_,X,ne){const re=A.updateRanges;if(re.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,_.width,_.height,X,ne,_.data);else{re.sort((N,ee)=>N.start-ee.start);let le=0;for(let N=1;N<re.length;N++){const ee=re[le],$=re[N],me=ee.start+ee.count,he=be($.start,_.width,4),pe=be(ee.start,_.width,4);$.start<=me+1&&he===pe&&be($.start+$.count-1,_.width,4)===he?ee.count=Math.max(ee.count,$.start+$.count-ee.start):(++le,re[le]=$)}re.length=le+1;const Z=t.getParameter(n.UNPACK_ROW_LENGTH),j=t.getParameter(n.UNPACK_SKIP_PIXELS),de=t.getParameter(n.UNPACK_SKIP_ROWS);t.pixelStorei(n.UNPACK_ROW_LENGTH,_.width);for(let N=0,ee=re.length;N<ee;N++){const $=re[N],me=Math.floor($.start/4),he=Math.ceil($.count/4),pe=me%_.width,Le=Math.floor(me/_.width),qe=he,ae=1;t.pixelStorei(n.UNPACK_SKIP_PIXELS,pe),t.pixelStorei(n.UNPACK_SKIP_ROWS,Le),t.texSubImage2D(n.TEXTURE_2D,0,pe,Le,qe,ae,X,ne,_.data)}A.clearUpdateRanges(),t.pixelStorei(n.UNPACK_ROW_LENGTH,Z),t.pixelStorei(n.UNPACK_SKIP_PIXELS,j),t.pixelStorei(n.UNPACK_SKIP_ROWS,de)}}function Ie(A,_,X){let ne=n.TEXTURE_2D;(_.isDataArrayTexture||_.isCompressedArrayTexture)&&(ne=n.TEXTURE_2D_ARRAY),_.isData3DTexture&&(ne=n.TEXTURE_3D);const Q=oe(A,_),re=_.source;t.bindTexture(ne,A.__webglTexture,n.TEXTURE0+X);const le=i.get(re);if(re.version!==le.__version||Q===!0){if(t.activeTexture(n.TEXTURE0+X),(typeof ImageBitmap<"u"&&_.image instanceof ImageBitmap)===!1){const ae=tt.getPrimaries(tt.workingColorSpace),Fe=_.colorSpace===zi?null:tt.getPrimaries(_.colorSpace),He=_.colorSpace===zi||ae===Fe?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,_.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,_.premultiplyAlpha),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,He)}t.pixelStorei(n.UNPACK_ALIGNMENT,_.unpackAlignment);let j=S(_.image,!1,s.maxTextureSize);j=_e(_,j);const de=r.convert(_.format,_.colorSpace),N=r.convert(_.type);let ee=w(_.internalFormat,de,N,_.normalized,_.colorSpace,_.isVideoTexture);ke(ne,_);let $;const me=_.mipmaps,he=_.isVideoTexture!==!0,pe=le.__version===void 0||Q===!0,Le=re.dataReady,qe=b(_,j);if(_.isDepthTexture)ee=v(_.format===Ci,_.type),pe&&(he?t.texStorage2D(n.TEXTURE_2D,1,ee,j.width,j.height):t.texImage2D(n.TEXTURE_2D,0,ee,j.width,j.height,0,de,N,null));else if(_.isDataTexture)if(me.length>0){he&&pe&&t.texStorage2D(n.TEXTURE_2D,qe,ee,me[0].width,me[0].height);for(let ae=0,Fe=me.length;ae<Fe;ae++)$=me[ae],he?Le&&t.texSubImage2D(n.TEXTURE_2D,ae,0,0,$.width,$.height,de,N,$.data):t.texImage2D(n.TEXTURE_2D,ae,ee,$.width,$.height,0,de,N,$.data);_.generateMipmaps=!1}else he?(pe&&t.texStorage2D(n.TEXTURE_2D,qe,ee,j.width,j.height),Le&&Ge(_,j,de,N)):t.texImage2D(n.TEXTURE_2D,0,ee,j.width,j.height,0,de,N,j.data);else if(_.isCompressedTexture)if(_.isCompressedArrayTexture){he&&pe&&t.texStorage3D(n.TEXTURE_2D_ARRAY,qe,ee,me[0].width,me[0].height,j.depth);for(let ae=0,Fe=me.length;ae<Fe;ae++)if($=me[ae],_.format!==di)if(de!==null)if(he){if(Le)if(_.layerUpdates.size>0){const He=al($.width,$.height,_.format,_.type);for(const xe of _.layerUpdates){const rt=$.data.subarray(xe*He/$.data.BYTES_PER_ELEMENT,(xe+1)*He/$.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ae,0,0,xe,$.width,$.height,1,de,rt)}}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ae,0,0,0,$.width,$.height,j.depth,de,$.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,ae,ee,$.width,$.height,j.depth,0,$.data,0,0);else Ue("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else he?Le&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,ae,0,0,0,$.width,$.height,j.depth,de,N,$.data):t.texImage3D(n.TEXTURE_2D_ARRAY,ae,ee,$.width,$.height,j.depth,0,de,N,$.data);_.layerUpdates.size>0&&_.clearLayerUpdates()}else{he&&pe&&t.texStorage2D(n.TEXTURE_2D,qe,ee,me[0].width,me[0].height);for(let ae=0,Fe=me.length;ae<Fe;ae++)$=me[ae],_.format!==di?de!==null?he?Le&&t.compressedTexSubImage2D(n.TEXTURE_2D,ae,0,0,$.width,$.height,de,$.data):t.compressedTexImage2D(n.TEXTURE_2D,ae,ee,$.width,$.height,0,$.data):Ue("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):he?Le&&t.texSubImage2D(n.TEXTURE_2D,ae,0,0,$.width,$.height,de,N,$.data):t.texImage2D(n.TEXTURE_2D,ae,ee,$.width,$.height,0,de,N,$.data)}else if(_.isDataArrayTexture)if(he){if(pe&&t.texStorage3D(n.TEXTURE_2D_ARRAY,qe,ee,j.width,j.height,j.depth),Le)if(_.layerUpdates.size>0){const ae=al(j.width,j.height,_.format,_.type);for(const Fe of _.layerUpdates){const He=j.data.subarray(Fe*ae/j.data.BYTES_PER_ELEMENT,(Fe+1)*ae/j.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,Fe,j.width,j.height,1,de,N,He)}_.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,j.width,j.height,j.depth,de,N,j.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,ee,j.width,j.height,j.depth,0,de,N,j.data);else if(_.isData3DTexture)he?(pe&&t.texStorage3D(n.TEXTURE_3D,qe,ee,j.width,j.height,j.depth),Le&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,j.width,j.height,j.depth,de,N,j.data)):t.texImage3D(n.TEXTURE_3D,0,ee,j.width,j.height,j.depth,0,de,N,j.data);else if(_.isFramebufferTexture){if(pe)if(he)t.texStorage2D(n.TEXTURE_2D,qe,ee,j.width,j.height);else{let ae=j.width,Fe=j.height;for(let He=0;He<qe;He++)t.texImage2D(n.TEXTURE_2D,He,ee,ae,Fe,0,de,N,null),ae>>=1,Fe>>=1}}else if(_.isHTMLTexture){if("texElementImage2D"in n){const ae=n.canvas;if(ae.hasAttribute("layoutsubtree")||ae.setAttribute("layoutsubtree","true"),j.parentNode!==ae){ae.appendChild(j),f.add(_),ae.onpaint=Fe=>{const He=Fe.changedElements;for(const xe of f)He.includes(xe.image)&&(xe.needsUpdate=!0)},ae.requestPaint();return}if(n.texElementImage2D.length===3)n.texElementImage2D(n.TEXTURE_2D,n.RGBA8,j);else{const He=n.RGBA,xe=n.RGBA,rt=n.UNSIGNED_BYTE;n.texElementImage2D(n.TEXTURE_2D,0,He,xe,rt,j)}n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(me.length>0){if(he&&pe){const ae=we(me[0]);t.texStorage2D(n.TEXTURE_2D,qe,ee,ae.width,ae.height)}for(let ae=0,Fe=me.length;ae<Fe;ae++)$=me[ae],he?Le&&t.texSubImage2D(n.TEXTURE_2D,ae,0,0,de,N,$):t.texImage2D(n.TEXTURE_2D,ae,ee,de,N,$);_.generateMipmaps=!1}else if(he){if(pe){const ae=we(j);t.texStorage2D(n.TEXTURE_2D,qe,ee,ae.width,ae.height)}Le&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,de,N,j)}else t.texImage2D(n.TEXTURE_2D,0,ee,de,N,j);T(_)&&_.mipmapsAutoUpdate===!0&&x(ne),le.__version=re.version,_.onUpdate&&_.onUpdate(_)}A.__version=_.version}function it(A,_,X){if(_.image.length!==6)return;const ne=oe(A,_),Q=_.source;t.bindTexture(n.TEXTURE_CUBE_MAP,A.__webglTexture,n.TEXTURE0+X);const re=i.get(Q);if(Q.version!==re.__version||ne===!0){t.activeTexture(n.TEXTURE0+X);const le=tt.getPrimaries(tt.workingColorSpace),Z=_.colorSpace===zi?null:tt.getPrimaries(_.colorSpace),j=_.colorSpace===zi||le===Z?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,_.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,_.premultiplyAlpha),t.pixelStorei(n.UNPACK_ALIGNMENT,_.unpackAlignment),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,j);const de=_.isCompressedTexture||_.image[0].isCompressedTexture,N=_.image[0]&&_.image[0].isDataTexture,ee=[];for(let xe=0;xe<6;xe++)!de&&!N?ee[xe]=S(_.image[xe],!0,s.maxCubemapSize):ee[xe]=N?_.image[xe].image:_.image[xe],ee[xe]=_e(_,ee[xe]);const $=ee[0],me=r.convert(_.format,_.colorSpace),he=r.convert(_.type);let pe=w(_.internalFormat,me,he,_.normalized,_.colorSpace);const Le=_.isVideoTexture!==!0,qe=re.__version===void 0||ne===!0,ae=Q.dataReady;let Fe=b(_,$);ke(n.TEXTURE_CUBE_MAP,_);let He;if(_.isDepthTexture){if(pe=v(_.format===Ci,_.type),qe)if(Le)t.texStorage2D(n.TEXTURE_CUBE_MAP,1,pe,$.width,$.height);else for(let xe=0;xe<6;xe++)t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xe,0,pe,$.width,$.height,0,me,he,null)}else if(de){Le&&qe&&t.texStorage2D(n.TEXTURE_CUBE_MAP,Fe,pe,$.width,$.height);for(let xe=0;xe<6;xe++){He=ee[xe].mipmaps;for(let rt=0;rt<He.length;rt++){const st=He[rt];_.format!==di?me!==null?Le?ae&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xe,rt,0,0,st.width,st.height,me,st.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xe,rt,pe,st.width,st.height,0,st.data):Ue("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Le?ae&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xe,rt,0,0,st.width,st.height,me,he,st.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xe,rt,pe,st.width,st.height,0,me,he,st.data)}}}else{if(He=_.mipmaps,Le&&qe){He.length>0&&Fe++;const xe=we(ee[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,Fe,pe,xe.width,xe.height)}for(let xe=0;xe<6;xe++)if(N){Le?ae&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xe,0,0,0,ee[xe].width,ee[xe].height,me,he,ee[xe].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xe,0,pe,ee[xe].width,ee[xe].height,0,me,he,ee[xe].data);for(let rt=0;rt<He.length;rt++){const mt=He[rt].image[xe].image;Le?ae&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xe,rt+1,0,0,mt.width,mt.height,me,he,mt.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xe,rt+1,pe,mt.width,mt.height,0,me,he,mt.data)}}else{Le?ae&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xe,0,0,0,me,he,ee[xe]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xe,0,pe,me,he,ee[xe]);for(let rt=0;rt<He.length;rt++){const st=He[rt];Le?ae&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xe,rt+1,0,0,me,he,st.image[xe]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xe,rt+1,pe,me,he,st.image[xe])}}}T(_)&&_.mipmapsAutoUpdate===!0&&x(n.TEXTURE_CUBE_MAP),re.__version=Q.version,_.onUpdate&&_.onUpdate(_)}A.__version=_.version}function Ze(A,_,X,ne,Q,re){const le=r.convert(X.format,X.colorSpace),Z=r.convert(X.type),j=w(X.internalFormat,le,Z,X.normalized,X.colorSpace),de=i.get(_),N=i.get(X);if(N.__renderTarget=_,!de.__hasExternalTextures){const ee=Math.max(1,_.width>>re),$=Math.max(1,_.height>>re);Q===n.TEXTURE_3D||Q===n.TEXTURE_2D_ARRAY?t.texImage3D(Q,re,j,ee,$,_.depth,0,le,Z,null):t.texImage2D(Q,re,j,ee,$,0,le,Z,null)}t.bindFramebuffer(n.FRAMEBUFFER,A),ie(_)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ne,Q,N.__webglTexture,0,ve(_)):(Q===n.TEXTURE_2D||Q>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&Q<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,ne,Q,N.__webglTexture,re),t.bindFramebuffer(n.FRAMEBUFFER,null)}function gt(A,_,X){if(n.bindRenderbuffer(n.RENDERBUFFER,A),_.depthBuffer){const ne=_.depthTexture,Q=ne&&ne.isDepthTexture?ne.type:null,re=v(_.stencilBuffer,Q),le=_.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;ie(_)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,ve(_),re,_.width,_.height):X?n.renderbufferStorageMultisample(n.RENDERBUFFER,ve(_),re,_.width,_.height):n.renderbufferStorage(n.RENDERBUFFER,re,_.width,_.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,le,n.RENDERBUFFER,A)}else{const ne=_.textures;for(let Q=0;Q<ne.length;Q++){const re=ne[Q],le=r.convert(re.format,re.colorSpace),Z=r.convert(re.type),j=w(re.internalFormat,le,Z,re.normalized,re.colorSpace);ie(_)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,ve(_),j,_.width,_.height):X?n.renderbufferStorageMultisample(n.RENDERBUFFER,ve(_),j,_.width,_.height):n.renderbufferStorage(n.RENDERBUFFER,j,_.width,_.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function nt(A,_,X){const ne=_.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(n.FRAMEBUFFER,A),!(_.depthTexture&&_.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");const Q=i.get(_.depthTexture);Q.__renderTarget=_;const re=ne?_.depthTexture.image[0]:_.depthTexture.image;(!Q.__webglTexture||re.width!==_.width||re.height!==_.height)&&(re.width=_.width,re.height=_.height,_.depthTexture.needsUpdate=!0),ne?ce(_.depthTexture,0):se(_.depthTexture,0);const le=Q.__webglTexture,Z=ve(_),j=ne?n.TEXTURE_CUBE_MAP_POSITIVE_X+X:n.TEXTURE_2D,de=_.depthTexture.format===Ci?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(_.depthTexture.format===Wi)ie(_)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,de,j,le,0,Z):n.framebufferTexture2D(n.FRAMEBUFFER,de,j,le,0);else if(_.depthTexture.format===Ci)ie(_)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,de,j,le,0,Z):n.framebufferTexture2D(n.FRAMEBUFFER,de,j,le,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function ht(A){const _=i.get(A),X=A.isWebGLCubeRenderTarget===!0;if(_.__boundDepthTexture!==A.depthTexture){const ne=A.depthTexture;if(_.__depthDisposeCallback&&_.__depthDisposeCallback(),ne){const Q=()=>{delete _.__boundDepthTexture,delete _.__depthDisposeCallback,ne.removeEventListener("dispose",Q)};ne.addEventListener("dispose",Q),_.__depthDisposeCallback=Q}_.__boundDepthTexture=ne}if(A.depthTexture&&!_.__autoAllocateDepthBuffer)if(X)for(let ne=0;ne<6;ne++)nt(_.__webglFramebuffer[ne],A,ne);else A.texture.mipmaps.length>0?nt(_.__webglFramebuffer[0],A,0):nt(_.__webglFramebuffer,A,0);else if(X){_.__webglDepthbuffer=[];for(let ne=0;ne<6;ne++)if(t.bindFramebuffer(n.FRAMEBUFFER,_.__webglFramebuffer[ne]),_.__webglDepthbuffer[ne]===void 0)_.__webglDepthbuffer[ne]=n.createRenderbuffer(),gt(_.__webglDepthbuffer[ne],A,!1);else{const Q=A.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,re=_.__webglDepthbuffer[ne];n.bindRenderbuffer(n.RENDERBUFFER,re),n.framebufferRenderbuffer(n.FRAMEBUFFER,Q,n.RENDERBUFFER,re)}}else if(A.texture.mipmaps.length>0?t.bindFramebuffer(n.FRAMEBUFFER,_.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,_.__webglFramebuffer),_.__webglDepthbuffer===void 0)_.__webglDepthbuffer=n.createRenderbuffer(),gt(_.__webglDepthbuffer,A,!1);else{const Q=A.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,re=_.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,re),n.framebufferRenderbuffer(n.FRAMEBUFFER,Q,n.RENDERBUFFER,re)}t.bindFramebuffer(n.FRAMEBUFFER,null)}function ft(A,_,X){const ne=i.get(A);_!==void 0&&Ze(ne.__webglFramebuffer,A,A.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),X!==void 0&&ht(A)}function Be(A){const _=A.texture,X=i.get(A),ne=i.get(_);A.addEventListener("dispose",F),L(A);const Q=A.textures,re=A.isWebGLCubeRenderTarget===!0,le=Q.length>1;if(le||(ne.__webglTexture===void 0&&(ne.__webglTexture=n.createTexture()),ne.__version=_.version,a.memory.textures++),re){X.__webglFramebuffer=[];for(let Z=0;Z<6;Z++)if(_.mipmaps.length>0){X.__webglFramebuffer[Z]=[];for(let j=0;j<_.mipmaps.length;j++)X.__webglFramebuffer[Z][j]=n.createFramebuffer()}else X.__webglFramebuffer[Z]=n.createFramebuffer()}else{if(_.mipmaps.length>0){X.__webglFramebuffer=[];for(let Z=0;Z<_.mipmaps.length;Z++)X.__webglFramebuffer[Z]=n.createFramebuffer()}else X.__webglFramebuffer=n.createFramebuffer();if(le)for(let Z=0,j=Q.length;Z<j;Z++){const de=i.get(Q[Z]);de.__webglTexture===void 0&&(de.__webglTexture=n.createTexture(),a.memory.textures++)}if(A.samples>0&&ie(A)===!1){X.__webglMultisampledFramebuffer=n.createFramebuffer(),X.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,X.__webglMultisampledFramebuffer);for(let Z=0;Z<Q.length;Z++){const j=Q[Z];X.__webglColorRenderbuffer[Z]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,X.__webglColorRenderbuffer[Z]);const de=r.convert(j.format,j.colorSpace),N=r.convert(j.type),ee=w(j.internalFormat,de,N,j.normalized,j.colorSpace,A.isXRRenderTarget===!0),$=ve(A);n.renderbufferStorageMultisample(n.RENDERBUFFER,$,ee,A.width,A.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Z,n.RENDERBUFFER,X.__webglColorRenderbuffer[Z])}n.bindRenderbuffer(n.RENDERBUFFER,null),A.depthBuffer&&(X.__webglDepthRenderbuffer=n.createRenderbuffer(),gt(X.__webglDepthRenderbuffer,A,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(re){t.bindTexture(n.TEXTURE_CUBE_MAP,ne.__webglTexture),ke(n.TEXTURE_CUBE_MAP,_);for(let Z=0;Z<6;Z++)if(_.mipmaps.length>0)for(let j=0;j<_.mipmaps.length;j++)Ze(X.__webglFramebuffer[Z][j],A,_,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+Z,j);else Ze(X.__webglFramebuffer[Z],A,_,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0);T(_)?x(n.TEXTURE_CUBE_MAP):_.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,_.mipmaps.length-1),t.unbindTexture()}else if(le){for(let Z=0,j=Q.length;Z<j;Z++){const de=Q[Z],N=i.get(de);let ee=n.TEXTURE_2D;(A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(ee=A.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(ee,N.__webglTexture),ke(ee,de),Ze(X.__webglFramebuffer,A,de,n.COLOR_ATTACHMENT0+Z,ee,0),T(de)&&x(ee)}t.unbindTexture()}else{let Z=n.TEXTURE_2D;if((A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(Z=A.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(Z,ne.__webglTexture),ke(Z,_),_.mipmaps.length>0)for(let j=0;j<_.mipmaps.length;j++)Ze(X.__webglFramebuffer[j],A,_,n.COLOR_ATTACHMENT0,Z,j);else Ze(X.__webglFramebuffer,A,_,n.COLOR_ATTACHMENT0,Z,0);T(_)?x(Z):_.mipmaps.length>0&&n.texParameteri(Z,n.TEXTURE_MAX_LEVEL,_.mipmaps.length-1),t.unbindTexture()}A.depthBuffer&&ht(A)}function G(A){const _=A.textures;for(let X=0,ne=_.length;X<ne;X++){const Q=_[X];if(T(Q)&&Q.mipmapsAutoUpdate===!0){const re=R(A),le=i.get(Q).__webglTexture;t.bindTexture(re,le),x(re),t.unbindTexture()}}}const Xe=[];function ze(A){if(A.samples>0){if(ie(A)===!1){const _=A.textures,X=A.width,ne=A.height;let Q=n.COLOR_BUFFER_BIT;const re=A.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,le=i.get(A),Z=_.length>1;if(Z)for(let de=0;de<_.length;de++)t.bindFramebuffer(n.FRAMEBUFFER,le.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+de,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,le.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+de,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,le.__webglMultisampledFramebuffer),A.texture.mipmaps.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,le.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,le.__webglFramebuffer);for(let de=0;de<_.length;de++){if(A.resolveDepthBuffer&&(A.depthBuffer&&(Q|=n.DEPTH_BUFFER_BIT),A.stencilBuffer&&A.resolveStencilBuffer&&(Q|=n.STENCIL_BUFFER_BIT)),Z){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,le.__webglColorRenderbuffer[de]);const N=i.get(_[de]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,N,0)}n.blitFramebuffer(0,0,X,ne,0,0,X,ne,Q,n.NEAREST),c===!0&&(Xe.length=0,Xe.push(n.COLOR_ATTACHMENT0+de),A.depthBuffer&&A.storeMultisampledDepthBuffer===!1&&Xe.push(re),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,Xe))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),Z)for(let de=0;de<_.length;de++){t.bindFramebuffer(n.FRAMEBUFFER,le.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+de,n.RENDERBUFFER,le.__webglColorRenderbuffer[de]);const N=i.get(_[de]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,le.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+de,n.TEXTURE_2D,N,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,le.__webglMultisampledFramebuffer)}else if(A.depthBuffer&&A.storeMultisampledDepthBuffer===!1&&c){const _=A.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[_])}}}function ve(A){return Math.min(s.maxSamples,A.samples)}function ie(A){const _=i.get(A);return A.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&_.__useRenderToTexture!==!1}function Ke(A){const _=a.render.frame;d.get(A)!==_&&(d.set(A,_),A.update())}function _e(A,_){const X=A.colorSpace,ne=A.format,Q=A.type;return A.isCompressedTexture===!0||A.isVideoTexture===!0||X!==ds&&X!==zi&&(tt.getTransfer(X)===dt?(ne!==di||Q!==qt)&&Ue("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):ot("WebGLTextures: Unsupported texture color space:",X)),_}function we(A){return typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement?(l.width=A.naturalWidth||A.width,l.height=A.naturalHeight||A.height):typeof VideoFrame<"u"&&A instanceof VideoFrame?(l.width=A.displayWidth,l.height=A.displayHeight):(l.width=A.width,l.height=A.height),l}this.allocateTextureUnit=ue,this.resetTextureUnits=O,this.getTextureUnits=V,this.setTextureUnits=te,this.setTexture2D=se,this.setTexture2DArray=fe,this.setTexture3D=Me,this.setTextureCube=ce,this.rebindTextures=ft,this.setupRenderTarget=Be,this.updateRenderTargetMipmap=G,this.updateMultisampleRenderTarget=ze,this.setupDepthRenderbuffer=ht,this.setupFrameBufferTexture=Ze,this.useMultisampledRTT=ie,this.dispose=I}function Ag(n,e){function t(i,s=zi){let r;const a=tt.getTransfer(s);if(i===qt)return n.UNSIGNED_BYTE;if(i===Ka)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Za)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Jl)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Ql)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===$l)return n.BYTE;if(i===jl)return n.SHORT;if(i===ls)return n.UNSIGNED_SHORT;if(i===Ya)return n.INT;if(i===_i)return n.UNSIGNED_INT;if(i===jt)return n.FLOAT;if(i===Ft)return n.HALF_FLOAT;if(i===ec)return n.ALPHA;if(i===tc)return n.RGB;if(i===di)return n.RGBA;if(i===Wi)return n.DEPTH_COMPONENT;if(i===Ci)return n.DEPTH_STENCIL;if(i===$a)return n.RED;if(i===ja)return n.RED_INTEGER;if(i===on)return n.RG;if(i===Ja)return n.RG_INTEGER;if(i===Qa)return n.RGBA_INTEGER;if(i===Qs||i===er||i===tr||i===ir)if(a===dt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===Qs)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===er)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===tr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===ir)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===Qs)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===er)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===tr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===ir)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===oa||i===la||i===ca||i===da)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===oa)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===la)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===ca)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===da)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===ha||i===ua||i===fa||i===pa||i===ma||i===ar||i===ga)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(i===ha||i===ua)return a===dt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===fa)return a===dt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===pa)return r.COMPRESSED_R11_EAC;if(i===ma)return r.COMPRESSED_SIGNED_R11_EAC;if(i===ar)return r.COMPRESSED_RG11_EAC;if(i===ga)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===va||i===_a||i===Sa||i===Ma||i===xa||i===ba||i===ya||i===wa||i===Ta||i===Ea||i===Aa||i===Ra||i===Pa||i===Ca)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(i===va)return a===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===_a)return a===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Sa)return a===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Ma)return a===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===xa)return a===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===ba)return a===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===ya)return a===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===wa)return a===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Ta)return a===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Ea)return a===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Aa)return a===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Ra)return a===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Pa)return a===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Ca)return a===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===La||i===Da||i===Fa)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(i===La)return a===dt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Da)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Fa)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Ia||i===Na||i===or||i===Ua)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(i===Ia)return r.COMPRESSED_RED_RGTC1_EXT;if(i===Na)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===or)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Ua)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===an?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}const Rg=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Pg=`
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

}`;class Cg{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){const i=new _c(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,i=new Yt({vertexShader:Rg,fragmentShader:Pg,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Lt(new pr(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class Lg extends Xi{constructor(e,t){super();const i=this;let s=null,r=1,a=null,o="local-floor",c=1,l=null,d=null,f=null,h=null,u=null,m=null;const M=typeof XRWebGLBinding<"u",g=new Cg,p={},S=t.getContextAttributes();let T=null,x=null;const R=[],w=[],v=new Oe;let b=null,L=null;const C=new Qt;C.viewport=new St;const D=new Qt;D.viewport=new St;const F=[C,D],U=new Bh;let E=null,I=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(H){let se=R[H];return se===void 0&&(se=new Er,R[H]=se),se.getTargetRaySpace()},this.getControllerGrip=function(H){let se=R[H];return se===void 0&&(se=new Er,R[H]=se),se.getGripSpace()},this.getHand=function(H){let se=R[H];return se===void 0&&(se=new Er,R[H]=se),se.getHandSpace()};function B(H){const se=w.indexOf(H.inputSource);if(se===-1)return;const fe=R[se];fe!==void 0&&(fe.update(H.inputSource,H.frame,l||a),fe.dispatchEvent({type:H.type,data:H.inputSource}))}function z(){s.removeEventListener("select",B),s.removeEventListener("selectstart",B),s.removeEventListener("selectend",B),s.removeEventListener("squeeze",B),s.removeEventListener("squeezestart",B),s.removeEventListener("squeezeend",B),s.removeEventListener("end",z),s.removeEventListener("inputsourceschange",J);for(let H=0;H<R.length;H++){const se=w[H];se!==null&&(w[H]=null,R[H].disconnect(se))}E=null,I=null,g.reset();for(const H in p)delete p[H];if(e.setRenderTarget(T),u=null,h=null,f=null,s=null,x=null,ue.stop(),i.isPresenting=!1,e.setPixelRatio(b),e.setSize(v.width,v.height,!1),L!==null){const H=L.camera;H.fov=L.fov,H.zoom=L.zoom,H.updateProjectionMatrix(),L=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(H){r=H,i.isPresenting===!0&&Ue("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(H){o=H,i.isPresenting===!0&&Ue("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function(H){l=H},this.getBaseLayer=function(){return h!==null?h:u},this.getBinding=function(){return f===null&&M&&(f=new XRWebGLBinding(s,t)),f},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function(H){if(s=H,s!==null){if(T=e.getRenderTarget(),s.addEventListener("select",B),s.addEventListener("selectstart",B),s.addEventListener("selectend",B),s.addEventListener("squeeze",B),s.addEventListener("squeezestart",B),s.addEventListener("squeezeend",B),s.addEventListener("end",z),s.addEventListener("inputsourceschange",J),S.xrCompatible!==!0&&await t.makeXRCompatible(),b=e.getPixelRatio(),e.getSize(v),M&&"createProjectionLayer"in XRWebGLBinding.prototype){let fe=null,Me=null,ce=null;S.depth&&(ce=S.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,fe=S.stencil?Ci:Wi,Me=S.stencil?an:_i);const Ee={colorFormat:t.RGBA8,depthFormat:ce,scaleFactor:r};f=this.getBinding(),h=f.createProjectionLayer(Ee),s.updateRenderState({layers:[h]}),e.setPixelRatio(1),e.setSize(h.textureWidth,h.textureHeight,!1),x=new Kt(h.textureWidth,h.textureHeight,{format:di,type:qt,depthTexture:new ln(h.textureWidth,h.textureHeight,Me,void 0,void 0,void 0,void 0,void 0,void 0,fe),stencilBuffer:S.stencil,colorSpace:e.outputColorSpace,samples:S.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1,storeMultisampledDepthBuffer:h.ignoreDepthValues===!1,storeMultisampledStencilBuffer:h.ignoreDepthValues===!1})}else{const fe={antialias:S.antialias,alpha:!0,depth:S.depth,stencil:S.stencil,framebufferScaleFactor:r};u=new XRWebGLLayer(s,t,fe),s.updateRenderState({baseLayer:u}),e.setPixelRatio(1),e.setSize(u.framebufferWidth,u.framebufferHeight,!1),x=new Kt(u.framebufferWidth,u.framebufferHeight,{format:di,type:qt,colorSpace:e.outputColorSpace,stencilBuffer:S.stencil,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}x.isXRRenderTarget=!0,this.setFoveation(c),l=null,a=await s.requestReferenceSpace(o),ue.setContext(s),ue.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function J(H){for(let se=0;se<H.removed.length;se++){const fe=H.removed[se],Me=w.indexOf(fe);Me>=0&&(w[Me]=null,R[Me].disconnect(fe))}for(let se=0;se<H.added.length;se++){const fe=H.added[se];let Me=w.indexOf(fe);if(Me===-1){for(let Ee=0;Ee<R.length;Ee++)if(Ee>=w.length){w.push(fe),Me=Ee;break}else if(w[Ee]===null){w[Ee]=fe,Me=Ee;break}if(Me===-1)break}const ce=R[Me];ce&&ce.connect(fe)}}function P(H,se){se===null?H.matrixWorld.copy(H.matrix):H.matrixWorld.multiplyMatrices(se.matrixWorld,H.matrix),H.matrixWorldInverse.copy(H.matrixWorld).invert()}this.updateCamera=function(H){if(s===null)return;let se=H.near,fe=H.far;g.texture!==null&&(g.depthNear>0&&(se=g.depthNear),g.depthFar>0&&(fe=g.depthFar)),U.near=D.near=C.near=se,U.far=D.far=C.far=fe,(E!==U.near||I!==U.far)&&(s.updateRenderState({depthNear:U.near,depthFar:U.far}),E=U.near,I=U.far),U.layers.mask=H.layers.mask|6,C.layers.mask=U.layers.mask&-5,D.layers.mask=U.layers.mask&-3;const Me=H.parent,ce=U.cameras;P(U,Me);for(let Ee=0;Ee<ce.length;Ee++)P(ce[Ee],Me);U.projectionMatrix.copy(C.projectionMatrix),U.projectionMatrixInverse.copy(C.projectionMatrixInverse),L===null&&H.isPerspectiveCamera&&(L={camera:H,fov:H.fov,zoom:H.zoom}),O(H,U,Me)};function O(H,se,fe){fe===null?H.matrix.copy(se.matrixWorld):(H.matrix.copy(fe.matrixWorld),H.matrix.invert(),H.matrix.multiply(se.matrixWorld)),H.matrix.decompose(H.position,H.quaternion,H.scale),H.updateMatrixWorld(!0),H.projectionMatrix.copy(se.projectionMatrix),H.projectionMatrixInverse.copy(se.projectionMatrixInverse),H.isPerspectiveCamera&&(H.fov=us*2*Math.atan(1/H.projectionMatrix.elements[5]),H.zoom=1)}this.getCamera=function(){return U},this.getFoveation=function(){if(!(h===null&&u===null))return c},this.setFoveation=function(H){c=H,h!==null&&(h.fixedFoveation=H),u!==null&&u.fixedFoveation!==void 0&&(u.fixedFoveation=H)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(U)},this.getCameraTexture=function(H){return p[H]};let V=null;function te(H,se){if(d=se.getViewerPose(l||a),m=se,d!==null){const fe=d.views;u!==null&&(e.setRenderTargetFramebuffer(x,u.framebuffer),e.setRenderTarget(x));let Me=!1;fe.length!==U.cameras.length&&(U.cameras.length=0,Me=!0);for(let Ae=0;Ae<fe.length;Ae++){const ke=fe[Ae];let oe=null;if(u!==null)oe=u.getViewport(ke);else{const Ge=f.getViewSubImage(h,ke);oe=Ge.viewport,Ae===0&&(e.setRenderTargetTextures(x,Ge.colorTexture,Ge.depthStencilTexture),e.setRenderTarget(x))}let be=F[Ae];be===void 0&&(be=new Qt,be.layers.enable(Ae),be.viewport=new St,F[Ae]=be),be.matrix.fromArray(ke.transform.matrix),be.matrix.decompose(be.position,be.quaternion,be.scale),be.projectionMatrix.fromArray(ke.projectionMatrix),be.projectionMatrixInverse.copy(be.projectionMatrix).invert(),be.viewport.set(oe.x,oe.y,oe.width,oe.height),Ae===0&&(U.matrix.copy(be.matrix),U.matrix.decompose(U.position,U.quaternion,U.scale)),Me===!0&&U.cameras.push(be)}const ce=s.enabledFeatures;if(ce&&ce.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&M){f=i.getBinding();const Ae=f.getDepthInformation(fe[0]);Ae&&Ae.isValid&&Ae.texture&&g.init(Ae,s.renderState)}if(ce&&ce.includes("camera-access")&&M){e.state.unbindTexture(),f=i.getBinding();for(let Ae=0;Ae<fe.length;Ae++){const ke=fe[Ae].camera;if(ke){let oe=p[ke];oe||(oe=new _c,p[ke]=oe);const be=f.getCameraImage(ke);oe.sourceTexture=be}}}}for(let fe=0;fe<R.length;fe++){const Me=w[fe],ce=R[fe];Me!==null&&ce!==void 0&&ce.update(Me,se,l||a)}V&&V(H,se),se.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:se}),m=null}const ue=new yc;ue.setAnimationLoop(te),this.setAnimationLoop=function(H){V=H},this.dispose=function(){}}}const Dg=new Je,Fc=new We;Fc.set(-1,0,0,0,1,0,0,0,1);function Fg(n,e){function t(g,p){g.matrixAutoUpdate===!0&&g.updateMatrix(),p.value.copy(g.matrix)}function i(g,p){p.color.getRGB(g.fogColor.value,Sc(n)),p.isFog?(g.fogNear.value=p.near,g.fogFar.value=p.far):p.isFogExp2&&(g.fogDensity.value=p.density)}function s(g,p,S,T,x){p.isNodeMaterial?p.uniformsNeedUpdate=!1:p.isMeshBasicMaterial?r(g,p):p.isMeshLambertMaterial?(r(g,p),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)):p.isMeshToonMaterial?(r(g,p),f(g,p)):p.isMeshPhongMaterial?(r(g,p),d(g,p),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)):p.isMeshStandardMaterial?(r(g,p),h(g,p),p.isMeshPhysicalMaterial&&u(g,p,x)):p.isMeshMatcapMaterial?(r(g,p),m(g,p)):p.isMeshDepthMaterial?r(g,p):p.isMeshDistanceMaterial?(r(g,p),M(g,p)):p.isMeshNormalMaterial?r(g,p):p.isLineBasicMaterial?(a(g,p),p.isLineDashedMaterial&&o(g,p)):p.isPointsMaterial?c(g,p,S,T):p.isSpriteMaterial?l(g,p):p.isShadowMaterial?(g.color.value.copy(p.color),g.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(g,p){g.opacity.value=p.opacity,p.color&&g.diffuse.value.copy(p.color),p.emissive&&g.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(g.map.value=p.map,t(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.bumpMap&&(g.bumpMap.value=p.bumpMap,t(p.bumpMap,g.bumpMapTransform),g.bumpScale.value=p.bumpScale,p.side===Vt&&(g.bumpScale.value*=-1)),p.normalMap&&(g.normalMap.value=p.normalMap,t(p.normalMap,g.normalMapTransform),g.normalScale.value.copy(p.normalScale),p.side===Vt&&g.normalScale.value.negate()),p.displacementMap&&(g.displacementMap.value=p.displacementMap,t(p.displacementMap,g.displacementMapTransform),g.displacementScale.value=p.displacementScale,g.displacementBias.value=p.displacementBias),p.emissiveMap&&(g.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,g.emissiveMapTransform)),p.specularMap&&(g.specularMap.value=p.specularMap,t(p.specularMap,g.specularMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest);const S=e.get(p),T=S.envMap,x=S.envMapRotation;T&&(g.envMap.value=T,g.envMapRotation.value.setFromMatrix4(Dg.makeRotationFromEuler(x)).transpose(),T.isCubeTexture&&T.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(Fc),g.reflectivity.value=p.reflectivity,g.ior.value=p.ior,g.refractionRatio.value=p.refractionRatio),p.lightMap&&(g.lightMap.value=p.lightMap,g.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,g.lightMapTransform)),p.aoMap&&(g.aoMap.value=p.aoMap,g.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,g.aoMapTransform))}function a(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,p.map&&(g.map.value=p.map,t(p.map,g.mapTransform))}function o(g,p){g.dashSize.value=p.dashSize,g.totalSize.value=p.dashSize+p.gapSize,g.scale.value=p.scale}function c(g,p,S,T){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.size.value=p.size*S,g.scale.value=T*.5,p.map&&(g.map.value=p.map,t(p.map,g.uvTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function l(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.rotation.value=p.rotation,p.map&&(g.map.value=p.map,t(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function d(g,p){g.specular.value.copy(p.specular),g.shininess.value=Math.max(p.shininess,1e-4)}function f(g,p){p.gradientMap&&(g.gradientMap.value=p.gradientMap)}function h(g,p){g.metalness.value=p.metalness,p.metalnessMap&&(g.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,g.metalnessMapTransform)),g.roughness.value=p.roughness,p.roughnessMap&&(g.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,g.roughnessMapTransform)),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)}function u(g,p,S){g.ior.value=p.ior,p.diffuseRoughness>0&&(g.diffuseRoughness.value=p.diffuseRoughness,p.diffuseRoughnessMap&&(g.diffuseRoughnessMap.value=p.diffuseRoughnessMap,t(p.diffuseRoughnessMap,g.diffuseRoughnessMapTransform))),p.sheen>0&&(g.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),g.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(g.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,g.sheenColorMapTransform)),p.sheenRoughnessMap&&(g.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,g.sheenRoughnessMapTransform))),p.clearcoat>0&&(g.clearcoat.value=p.clearcoat,g.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(g.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,g.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(g.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Vt&&g.clearcoatNormalScale.value.negate())),p.dispersion>0&&(g.dispersion.value=p.dispersion),p.retroreflectivity>0&&(g.retroreflectivity.value=p.retroreflectivity),p.iridescence>0&&(g.iridescence.value=p.iridescence,g.iridescenceIOR.value=p.iridescenceIOR,g.iridescenceThicknessMinimum.value=p.iridescenceThicknessMinimum,g.iridescenceThicknessMaximum.value=p.iridescenceThicknessMaximum,p.iridescenceMap&&(g.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,g.iridescenceMapTransform)),p.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),p.transmission>0&&(g.transmission.value=p.transmission,g.transmissionSamplerMap.value=S.texture,g.transmissionSamplerSize.value.set(S.width,S.height),p.transmissionMap&&(g.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,g.transmissionMapTransform)),g.thickness.value=p.thickness,p.thicknessMap&&(g.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=p.attenuationDistance,g.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(g.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(g.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=p.specularIntensity,g.specularColor.value.copy(p.specularColor),p.specularColorMap&&(g.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,g.specularColorMapTransform)),p.specularIntensityMap&&(g.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,g.specularIntensityMapTransform))}function m(g,p){p.matcap&&(g.matcap.value=p.matcap)}function M(g,p){const S=e.get(p).light;g.referencePosition.value.setFromMatrixPosition(S.matrixWorld),g.nearDistance.value=S.shadow.camera.near,g.farDistance.value=S.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function Ig(n,e,t,i){let s={},r={};function a(S,T){const x=T.program;i.uniformBlockBinding(S,x,s[S.id])}function o(S,T){let x=s[S.id];x===void 0&&(m(S),x=c(S),s[S.id]=x,S.addEventListener("dispose",g));const R=T.program;i.updateUBOMapping(S,R);const w=e.render.frame;r[S.id]!==w&&(l(S),r[S.id]=w)}function c(S){const T=n.createBuffer(),x=S.__size,R=S.usage;return n.bindBuffer(n.UNIFORM_BUFFER,T),n.bufferData(n.UNIFORM_BUFFER,x,R),n.bindBuffer(n.UNIFORM_BUFFER,null),T}function l(S){const T=s[S.id],x=S.uniforms,R=S.__cache;n.bindBuffer(n.UNIFORM_BUFFER,T);for(let w=0,v=x.length;w<v;w++){const b=x[w];if(Array.isArray(b))for(let L=0,C=b.length;L<C;L++)d(b[L],w,L,R);else d(b,w,0,R)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function d(S,T,x,R){if(h(S,T,x,R)===!0){const w=S.__offset,v=S.value;if(Array.isArray(v)){let b=0;for(let L=0;L<v.length;L++){const C=v[L],D=M(C,!0);f(C,S.__data,b),b+=D.storage/Float32Array.BYTES_PER_ELEMENT}}else f(v,S.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,w,S.__data)}}function f(S,T,x){typeof S=="number"||typeof S=="boolean"?T[x]=S:S.isMatrix3?(T[x]=S.elements[0],T[x+1]=S.elements[1],T[x+2]=S.elements[2],T[x+3]=0,T[x+4]=S.elements[3],T[x+5]=S.elements[4],T[x+6]=S.elements[5],T[x+7]=0,T[x+8]=S.elements[6],T[x+9]=S.elements[7],T[x+10]=S.elements[8],T[x+11]=0):ArrayBuffer.isView(S)?T.set(S.subarray(0,T.length-x),x):S.toArray(T,x)}function h(S,T,x,R){const w=S.value,v=T+"_"+x;if(Array.isArray(w)){R[v]===void 0&&(R[v]=[]);const b=R[v];let L=!1;for(let C=0;C<w.length;C++)u(w[C],b,C)===!0&&(L=!0);return L}return u(w,R,v)}function u(S,T,x){if(T[x]===void 0)return typeof S=="number"||typeof S=="boolean"?T[x]=S:ArrayBuffer.isView(S)?T[x]=S.slice():T[x]=S.clone(),!0;{const R=T[x];if(typeof S=="number"||typeof S=="boolean"){if(R!==S)return T[x]=S,!0}else{if(ArrayBuffer.isView(S))return!0;if(R.equals(S)===!1)return R.copy(S),!0}}return!1}function m(S){const T=S.uniforms;let x=0;const R=16;for(let v=0,b=T.length;v<b;v++){const L=Array.isArray(T[v])?T[v]:[T[v]];for(let C=0,D=L.length;C<D;C++){const F=L[C],U=Array.isArray(F.value)?F.value:[F.value],E=Array.isArray(T[v])||Array.isArray(F.value);let I=x;for(let z=0,J=U.length;z<J;z++){const P=U[z],O=M(P,E),V=x%R,te=V%O.boundary,ue=V+te;x+=te,ue!==0&&R-ue<O.storage&&(x+=R-ue),z===0&&(I=x),x+=O.storage}const B=F.type==="int"?Int32Array:F.type==="uint"?Uint32Array:Float32Array;F.__data=new B((x-I)/Float32Array.BYTES_PER_ELEMENT),F.__offset=I}}const w=x%R;return w>0&&(x+=R-w),S.__size=x,S.__cache={},this}function M(S,T){const x={boundary:0,storage:0};return typeof S=="number"||typeof S=="boolean"?(x.boundary=4,x.storage=4):S.isVector2?(x.boundary=8,x.storage=8):S.isVector3||S.isColor?(x.boundary=16,x.storage=12):S.isVector4?(x.boundary=16,x.storage=16):S.isMatrix3?(x.boundary=16,x.storage=48):S.isMatrix4?(x.boundary=16,x.storage=64):S.isTexture?Ue("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(S)?(x.boundary=16,x.storage=S.byteLength):Ue("WebGLRenderer: Unsupported uniform value type.",S),T===!0&&(x.boundary=16,x.storage=Math.ceil(x.storage/16)*16),x}function g(S){const T=S.target;T.removeEventListener("dispose",g),n.deleteBuffer(s[T.id]),delete s[T.id],delete r[T.id]}function p(){for(const S in s)n.deleteBuffer(s[S]);s={},r={}}return{bind:a,update:o,dispose:p}}const Ng=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let pi=null;function Ug(){return pi===null&&(pi=new Dn(Ng,16,16,on,Ft),pi.name="DFG_LUT",pi.minFilter=Tt,pi.magFilter=Tt,pi.wrapS=ci,pi.wrapT=ci,pi.generateMipmaps=!1,pi.needsUpdate=!0),pi}class Og{constructor(e={}){const{canvas:t=Rd(),context:i=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:d="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:h=!1,outputBufferType:u=qt}=e;this.isWebGLRenderer=!0;let m;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=i.getContextAttributes().alpha}else m=a;const M=u,g=new Set([Qa,Ja,ja]),p=new Set([qt,_i,ls,an,Ka,Za]),S=new Uint32Array(4),T=new Int32Array(4),x={textures:[],min:[],max:[],resolution:[]};let R=null,w=null;const v=[],b=[];let L=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Li,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const C=this;let D=!1,F=null,U=null,E=null,I=null;this._outputColorSpace=Xt;let B=0,z=0,J=null,P=-1,O=null;const V=new St,te=new St;let ue=null;const H=new Ne(0);let se=0,fe=t.width,Me=t.height,ce=1,Ee=null,Ye=null;const Ae=new St(0,0,fe,Me),ke=new St(0,0,fe,Me);let oe=!1;const be=new fs,Ge=new ro;let Ie=!1,it=!1;const Ze=new Je,gt=new W,nt=new St,ht={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let ft=!1;function Be(){return J===null?ce:1}let G=i;function Xe(y,k){return t.getContext(y,k)}let ze,ve,ie,Ke,_e,we,A,_,X,ne,Q,re,le,Z,j,de,N,ee,$,me,he,pe,Le;try{const y={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:d,failIfMajorPerformanceCaveat:f};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${Ga}`),t.addEventListener("webglcontextlost",Fe,!1),t.addEventListener("webglcontextrestored",He,!1),t.addEventListener("webglcontextcreationerror",xe,!1),G===null){const k="webgl2";if(G=Xe(k,y),G===null)throw Xe(k)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}qe()}catch(y){throw t.removeEventListener("webglcontextlost",Fe,!1),t.removeEventListener("webglcontextrestored",He,!1),t.removeEventListener("webglcontextcreationerror",xe,!1),ot("WebGLRenderer: "+y.message),y}function qe(){ze=new kp(G),ze.init(),he=new Ag(G,ze),ve=new Pp(G,ze,e,he),ie=new Tg(G,ze),ve.reversedDepthBuffer&&h&&ie.buffers.depth.setReversed(!0),U=G.createFramebuffer(),E=G.createFramebuffer(),I=G.createFramebuffer(),Ke=new Hp(G),_e=new hg,we=new Eg(G,ze,ie,_e,ve,he,Ke),A=new Gp(C),_=new Wh(G),pe=new Ap(G,_),X=new zp(G,_,Ke,pe),ne=new Xp(G,X,_,pe,Ke),ee=new Wp(G,ve,we),j=new Cp(_e),Q=new dg(C,A,ze,ve,pe,j),re=new Fg(C,_e),le=new fg,Z=new Sg(ze),N=new Ep(C,A,ie,ne,m,c),de=new wg(C,ne,ve),Le=new Ig(G,Ke,ve,ie),$=new Rp(G,ze,Ke),me=new Vp(G,ze,Ke),Ke.programs=Q.programs,C.capabilities=ve,C.extensions=ze,C.properties=_e,C.renderLists=le,C.shadowMap=de,C.state=ie,C.info=Ke}M!==qt&&(L=new Yp(M,t.width,t.height,o,s,r));const ae=new Lg(C,G);this.xr=ae,this.getContext=function(){return G},this.getContextAttributes=function(){return G.getContextAttributes()},this.forceContextLoss=function(){const y=ze.get("WEBGL_lose_context");y&&y.loseContext()},this.forceContextRestore=function(){const y=ze.get("WEBGL_lose_context");y&&y.restoreContext()},this.getPixelRatio=function(){return ce},this.setPixelRatio=function(y){y!==void 0&&(ce=y,this.setSize(fe,Me,!1))},this.getSize=function(y){return y.set(fe,Me)},this.setSize=function(y,k,K=!0){if(ae.isPresenting){Ue("WebGLRenderer: Can't change size while VR device is presenting.");return}fe=y,Me=k,t.width=Math.floor(y*ce),t.height=Math.floor(k*ce),K===!0&&(t.style.width=y+"px",t.style.height=k+"px"),L!==null&&L.setSize(t.width,t.height),this.setViewport(0,0,y,k)},this.getDrawingBufferSize=function(y){return y.set(fe*ce,Me*ce).floor()},this.setDrawingBufferSize=function(y,k,K){fe=y,Me=k,ce=K,t.width=Math.floor(y*K),t.height=Math.floor(k*K),this.setViewport(0,0,y,k)},this.setEffects=function(y){if(M===qt){ot("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(y){for(let k=0;k<y.length;k++)if(y[k].isOutputPass===!0){Ue("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}L.setEffects(y||[])},this.getCurrentViewport=function(y){return y.copy(V)},this.getViewport=function(y){return y.copy(Ae)},this.setViewport=function(y,k,K,q){y.isVector4?Ae.set(y.x,y.y,y.z,y.w):Ae.set(y,k,K,q),ie.viewport(V.copy(Ae).multiplyScalar(Be()).round())},this.getScissor=function(y){return y.copy(ke)},this.setScissor=function(y,k,K,q){y.isVector4?ke.set(y.x,y.y,y.z,y.w):ke.set(y,k,K,q),ie.scissor(te.copy(ke).multiplyScalar(Be()).round())},this.getScissorTest=function(){return oe},this.setScissorTest=function(y){ie.setScissorTest(oe=y)},this.setOpaqueSort=function(y){Ee=y},this.setTransparentSort=function(y){Ye=y},this.getClearColor=function(y){return y.copy(N.getClearColor())},this.setClearColor=function(){N.setClearColor(...arguments)},this.getClearAlpha=function(){return N.getClearAlpha()},this.setClearAlpha=function(){N.setClearAlpha(...arguments)},this.clear=function(y=!0,k=!0,K=!0){let q=0;if(y){let Y=!1;if(J!==null){const Se=J.texture.format;Y=g.has(Se)}if(Y){const Se=J.texture.type,Re=p.has(Se),ge=N.getClearColor(),Te=N.getClearAlpha(),De=ge.r,Ve=ge.g,Qe=ge.b;Re?(S[0]=De,S[1]=Ve,S[2]=Qe,S[3]=Te,G.clearBufferuiv(G.COLOR,0,S)):(T[0]=De,T[1]=Ve,T[2]=Qe,T[3]=Te,G.clearBufferiv(G.COLOR,0,T))}else q|=G.COLOR_BUFFER_BIT}k&&(q|=G.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),K&&(q|=G.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),q!==0&&G.clear(q)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(y){y.setRenderer(this),F=y},this.dispose=function(){t.removeEventListener("webglcontextlost",Fe,!1),t.removeEventListener("webglcontextrestored",He,!1),t.removeEventListener("webglcontextcreationerror",xe,!1),N.dispose(),le.dispose(),Z.dispose(),we.dispose(),_e.dispose(),A.dispose(),ne.dispose(),X.dispose(),pe.dispose(),Le.dispose(),Q.dispose(),ae.dispose(),ae.removeEventListener("sessionstart",Gn),ae.removeEventListener("sessionend",hn),Yi.stop()};function Fe(y){y.preventDefault(),Po("WebGLRenderer: Context Lost."),D=!0}function He(){Po("WebGLRenderer: Context Restored."),D=!1;const y=Ke.autoReset,k=de.enabled,K=de.autoUpdate,q=de.needsUpdate,Y=de.type;qe(),Ke.autoReset=y,de.enabled=k,de.autoUpdate=K,de.needsUpdate=q,de.type=Y}function xe(y){ot("WebGLRenderer: A WebGL context could not be created. Reason: ",y.statusMessage)}function rt(y){const k=y.target;k.removeEventListener("dispose",rt),st(k)}function st(y){mt(y),_e.remove(y)}function mt(y){const k=_e.get(y).programs;k!==void 0&&(k.forEach(function(K){Q.releaseProgram(K)}),y.isShaderMaterial&&Q.releaseShaderCache(y))}this.renderBufferDirect=function(y,k,K,q,Y,Se){k===null&&(k=ht);const Re=Y.isMesh&&Y.matrixWorld.determinantAffine()<0,ge=Zc(y,k,K,q,Y);ie.setMaterial(q,Re);let Te=K.index,De=1;if(q.wireframe===!0){if(Te=X.getWireframeAttribute(K),Te===void 0)return;De=2}const Ve=K.drawRange,Qe=K.attributes.position;let Pe=Ve.start*De,et=(Ve.start+Ve.count)*De;Se!==null&&(Pe=Math.max(Pe,Se.start*De),et=Math.min(et,(Se.start+Se.count)*De)),Te!==null?(Pe=Math.max(Pe,0),et=Math.min(et,Te.count)):Qe!=null&&(Pe=Math.max(Pe,0),et=Math.min(et,Qe.count));const xt=et-Pe;if(xt<0||xt===1/0)return;pe.setup(Y,q,ge,K,Te);let pt,ut=$;if(Te!==null&&(pt=_.get(Te),ut=me,ut.setIndex(pt)),Y.isMesh)q.wireframe===!0?(ie.setLineWidth(q.wireframeLinewidth*Be()),ut.setMode(G.LINES)):ut.setMode(G.TRIANGLES);else if(Y.isLine){let It=q.linewidth;It===void 0&&(It=1),ie.setLineWidth(It*Be()),Y.isLineSegments?ut.setMode(G.LINES):Y.isLineLoop?ut.setMode(G.LINE_LOOP):ut.setMode(G.LINE_STRIP)}else Y.isPoints?ut.setMode(G.POINTS):Y.isSprite&&ut.setMode(G.TRIANGLES);if(Y.isBatchedMesh)if(ze.get("WEBGL_multi_draw"))ut.renderMultiDraw(Y._multiDrawStarts,Y._multiDrawCounts,Y._multiDrawCount);else{const It=Y._multiDrawStarts,Ce=Y._multiDrawCounts,Gt=Y._multiDrawCount,lt=Te?_.get(Te).bytesPerElement:1,Ki=_e.get(q).currentProgram.getUniforms();for(let Nt=0;Nt<Gt;Nt++)Ki.setValue(G,"_gl_DrawID",Nt),ut.render(It[Nt]/lt,Ce[Nt])}else if(Y.isInstancedMesh)ut.renderInstances(Pe,xt,Y.count);else if(K.isInstancedBufferGeometry){const It=K._maxInstanceCount!==void 0?K._maxInstanceCount:1/0,Ce=Math.min(K.instanceCount,It);ut.renderInstances(Pe,xt,Ce)}else ut.render(Pe,xt)};function dn(y,k,K,q){F!==null&&y.isNodeMaterial&&F.setObject(q,y),Ie===!0&&j.setState(y,K,!1),y.transparent===!0&&y.side===Ai&&y.forceSinglePass===!1?(y.side=Vt,y.needsUpdate=!0,kn(y,k,q),y.side=sn,y.needsUpdate=!0,kn(y,k,q),y.side=Ai):kn(y,k,q)}this.compile=function(y,k,K=null){K===null&&(K=y),F!==null&&F.renderStart(y,k,K),w=Z.get(K),w.init(k),b.push(w),K.traverseVisible(function(Y){Y.isLight&&Y.layers.test(k.layers)&&(w.pushLight(Y),Y.castShadow&&w.pushShadow(Y))}),y!==K&&y.traverseVisible(function(Y){Y.isLight&&Y.layers.test(k.layers)&&(w.pushLight(Y),Y.castShadow&&w.pushShadow(Y))}),w.setupLights(),F!==null&&F.updateLights(w.state.lightsArray),it=this.localClippingEnabled,Ie=j.init(this.clippingPlanes,it),Ie===!0&&j.setGlobalState(this.clippingPlanes,k),F!==null&&de.render(w.state.shadowsArray,K,k);const q=new Set;return y.traverse(function(Y){if(!(Y.isMesh||Y.isPoints||Y.isLine||Y.isSprite))return;const Se=Y.material;if(Se)if(Array.isArray(Se))for(let Re=0;Re<Se.length;Re++){const ge=Se[Re];dn(ge,K,k,Y),q.add(ge)}else dn(Se,K,k,Y),q.add(Se)}),w=b.pop(),F!==null&&F.renderEnd(),q},this.compileAsync=function(y,k,K=null){const q=this.compile(y,k,K);return new Promise(Y=>{function Se(){if(q.forEach(function(Re){const Te=_e.get(Re).currentProgram;(Te===void 0||Te.isReady())&&q.delete(Re)}),q.size===0){Y(y);return}setTimeout(Se,10)}ze.get("KHR_parallel_shader_compile")!==null?Se():setTimeout(Se,10)})};let ii=null;function gs(y){ii&&ii(y)}function Gn(){Yi.stop()}function hn(){Yi.start()}const Yi=new yc;Yi.setAnimationLoop(gs),typeof self<"u"&&Yi.setContext(self),this.setAnimationLoop=function(y){ii=y,ae.setAnimationLoop(y),y===null?Yi.stop():Yi.start()},ae.addEventListener("sessionstart",Gn),ae.addEventListener("sessionend",hn),this.render=function(y,k){if(k!==void 0&&k.isCamera!==!0){ot("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(D===!0)return;F!==null&&F.renderStart(y,k);const K=ae.enabled===!0&&ae.isPresenting===!0,q=L!==null&&(J===null||K)&&L.begin(C,J);if(y.matrixWorldAutoUpdate===!0&&y.updateMatrixWorld(),k.parent===null&&k.matrixWorldAutoUpdate===!0&&k.updateMatrixWorld(),ae.enabled===!0&&ae.isPresenting===!0&&(L===null||L.isCompositing()===!1)&&(ae.cameraAutoUpdate===!0&&ae.updateCamera(k),k=ae.getCamera()),y.isScene===!0&&y.onBeforeRender(C,y,k,J),w=Z.get(y,b.length),w.init(k),w.state.textureUnits=we.getTextureUnits(),b.push(w),Ze.multiplyMatrices(k.projectionMatrix,k.matrixWorldInverse),k.isArrayCamera?Ge.setFromArrayCamera(k):be.setFromProjectionMatrix(Ze,hi,k.reversedDepth),it=this.localClippingEnabled,Ie=j.init(this.clippingPlanes,it),R=le.get(y,v.length),R.init(),v.push(R),this.info.render.frame++,ae.enabled===!0&&ae.isPresenting===!0){const Re=C.xr.getDepthSensingMesh();Re!==null&&vr(Re,k,-1/0,C.sortObjects)}vr(y,k,0,C.sortObjects),R.finish(),F!==null&&F.updateLights(w.state.lightsArray),C.sortObjects===!0&&R.sort(Ee,Ye),ft=ae.enabled===!1||ae.isPresenting===!1||ae.hasDepthSensing()===!1,ft&&N.addToRenderList(R,y),this.info.autoReset===!0&&this.info.reset(),Ie===!0&&j.beginShadows();const Y=w.state.shadowsArray;if(de.render(Y,y,k),Ie===!0&&j.endShadows(),(q&&L.hasRenderPass())===!1){const Re=R.opaque,ge=R.transmissive;if(w.setupLights(),k.isArrayCamera){const Te=k.cameras;if(ge.length>0)for(let De=0,Ve=Te.length;De<Ve;De++){const Qe=Te[De];go(Re,ge,y,Qe)}ft&&N.render(y);for(let De=0,Ve=Te.length;De<Ve;De++){const Qe=Te[De];mo(R,y,Qe,Qe.viewport)}}else ge.length>0&&go(Re,ge,y,k),ft&&N.render(y),mo(R,y,k)}J!==null&&z===0&&(we.updateMultisampleRenderTarget(J),we.updateRenderTargetMipmap(J)),q&&L.end(C),y.isScene===!0&&y.onAfterRender(C,y,k),pe.resetDefaultState(),P=-1,O=null,b.pop(),b.length>0?(w=b[b.length-1],we.setTextureUnits(w.state.textureUnits),Ie===!0&&j.setGlobalState(C.clippingPlanes,w.state.camera)):w=null,v.pop(),v.length>0?R=v[v.length-1]:R=null,F!==null&&F.renderEnd()};function vr(y,k,K,q){if(y.visible===!1)return;if(y.layers.test(k.layers)){if(y.isGroup)K=y.renderOrder;else if(y.isLOD)y.autoUpdate===!0&&y.update(k);else if(y.isLight)w.pushLight(y),y.castShadow&&w.pushShadow(y);else if(y.isSprite){const Re=k.isArrayCamera?Ge:be;if(!y.frustumCulled||y.intersectsFrustum(Re)){q&&nt.setFromMatrixPosition(y.matrixWorld).applyMatrix4(Ze);const ge=ne.update(y),Te=y.material;Te.visible&&R.push(y,ge,Te,K,nt.z,null,k)}}else if(y.isMesh||y.isLine||y.isPoints){const Re=k.isArrayCamera?Ge:be;if(!y.frustumCulled||y.intersectsFrustum(Re)){const ge=ne.update(y),Te=y.material;if(q&&(y.boundingSphere!==void 0?(y.boundingSphere===null&&y.computeBoundingSphere(),nt.copy(y.boundingSphere.center)):(ge.boundingSphere===null&&ge.computeBoundingSphere(),nt.copy(ge.boundingSphere.center)),nt.applyMatrix4(y.matrixWorld).applyMatrix4(Ze)),Array.isArray(Te)){const De=ge.groups;for(let Ve=0,Qe=De.length;Ve<Qe;Ve++){const Pe=De[Ve],et=Te[Pe.materialIndex];et&&et.visible&&R.push(y,ge,et,K,nt.z,Pe,k)}}else Te.visible&&R.push(y,ge,Te,K,nt.z,null,k)}}}const Se=y.children;for(let Re=0,ge=Se.length;Re<ge;Re++)vr(Se[Re],k,K,q)}function mo(y,k,K,q){const{opaque:Y,transmissive:Se,transparent:Re}=y;w.setupLightsView(K),Ie===!0&&j.setGlobalState(C.clippingPlanes,K),q&&ie.viewport(V.copy(q)),Y.length>0&&vs(Y,k,K),Se.length>0&&vs(Se,k,K),Re.length>0&&vs(Re,k,K),ie.buffers.depth.setTest(!0),ie.buffers.depth.setMask(!0),ie.buffers.color.setMask(!0),ie.setPolygonOffset(!1)}function go(y,k,K,q){if((K.isScene===!0?K.overrideMaterial:null)!==null)return;if(w.state.transmissionRenderTarget[q.id]===void 0){const Pe=ze.has("EXT_color_buffer_half_float")||ze.has("EXT_color_buffer_float");w.state.transmissionRenderTarget[q.id]=new Kt(1,1,{generateMipmaps:!0,type:Pe?Ft:qt,minFilter:Pi,samples:Math.max(4,ve.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:tt.workingColorSpace})}const Se=w.state.transmissionRenderTarget[q.id],Re=q.viewport||V;Se.setSize(Re.z*C.transmissionResolutionScale,Re.w*C.transmissionResolutionScale);const ge=C.getRenderTarget(),Te=C.getActiveCubeFace(),De=C.getActiveMipmapLevel();C.setRenderTarget(Se),C.getClearColor(H),se=C.getClearAlpha(),se<1&&C.setClearColor(16777215,.5),C.clear(),ft&&N.render(K);const Ve=C.toneMapping;C.toneMapping=Li;const Qe=q.viewport;if(q.viewport!==void 0&&(q.viewport=void 0),w.setupLightsView(q),Ie===!0&&j.setGlobalState(C.clippingPlanes,q),vs(y,K,q),we.updateMultisampleRenderTarget(Se),we.updateRenderTargetMipmap(Se),ze.has("WEBGL_multisampled_render_to_texture")===!1){let Pe=!1;for(let et=0,xt=k.length;et<xt;et++){const pt=k[et],{object:ut,geometry:It,material:Ce,group:Gt}=pt;if(Ce.side===Ai&&ut.layers.test(q.layers)){const lt=Ce.side;Ce.side=Vt,Ce.needsUpdate=!0,vo(ut,K,q,It,Ce,Gt),Ce.side=lt,Ce.needsUpdate=!0,Pe=!0}}Pe===!0&&(we.updateMultisampleRenderTarget(Se),we.updateRenderTargetMipmap(Se))}C.setRenderTarget(ge,Te,De),C.setClearColor(H,se),Qe!==void 0&&(q.viewport=Qe),C.toneMapping=Ve}function vs(y,k,K){const q=k.isScene===!0?k.overrideMaterial:null;for(let Y=0,Se=y.length;Y<Se;Y++){const Re=y[Y],{object:ge,geometry:Te,group:De}=Re;let Ve=Re.material;Ve.allowOverride===!0&&q!==null&&(Ve=q),ge.layers.test(K.layers)&&vo(ge,k,K,Te,Ve,De)}}function vo(y,k,K,q,Y,Se){F!==null&&Y.isNodeMaterial&&F.setObject(y,Y),y.onBeforeRender(C,k,K,q,Y,Se),y.modelViewMatrix.multiplyMatrices(K.matrixWorldInverse,y.matrixWorld),y.normalMatrix.getNormalMatrix(y.modelViewMatrix),Y.onBeforeRender(C,k,K,q,y,Se),Y.transparent===!0&&Y.side===Ai&&Y.forceSinglePass===!1?(Y.side=Vt,Y.needsUpdate=!0,C.renderBufferDirect(K,k,q,Y,y,Se),Y.side=sn,Y.needsUpdate=!0,C.renderBufferDirect(K,k,q,Y,y,Se),Y.side=Ai):C.renderBufferDirect(K,k,q,Y,y,Se),y.onAfterRender(C,k,K,q,Y,Se)}function _o(y){let k=0;for(const K of y)K.texture!==null&&k++;return k}function kn(y,k,K){k.isScene!==!0&&(k=ht);const q=_e.get(y),Y=w.state.lights,Se=w.state.shadowsArray,Re=Y.state.version,ge=Q.getParameters(y,Y.state,Se,k,K,w.state.lightProbeGridArray),Te=Q.getProgramCacheKey(ge);let De=q.programs;q.environment=y.isMeshStandardMaterial||y.isMeshLambertMaterial||y.isMeshPhongMaterial?k.environment:null,q.fog=k.fog;const Ve=y.isMeshStandardMaterial||y.isMeshLambertMaterial&&!y.envMap||y.isMeshPhongMaterial&&!y.envMap;q.envMap=A.get(y.envMap||q.environment,Ve),q.envMapRotation=q.environment!==null&&y.envMap===null?k.environmentRotation:y.envMapRotation,De===void 0&&(y.addEventListener("dispose",rt),De=new Map,q.programs=De,q.programVariants=new Map);let Qe=De.get(Te);if(Qe!==void 0){if(q.currentProgram===Qe&&q.lightsStateVersion===Re)return Mo(y,ge),Qe}else ge.uniforms=Q.getUniforms(y),F!==null&&y.isNodeMaterial&&F.build(y,K,ge),y.onBeforeCompile(ge,C),Qe=Q.acquireProgram(ge,Te),De.set(Te,Qe),q.uniforms=ge.uniforms;const Pe=q.uniforms;return(!y.isShaderMaterial&&!y.isRawShaderMaterial||y.clipping===!0)&&(Pe.clippingPlanes=j.uniform),Mo(y,ge),q.needsLights=jc(y),q.lightsStateVersion=Re,q.needsLights&&(Pe.ambientLightColor.value=Y.state.ambient,Pe.lightProbe.value=Y.state.probe,Pe.sunLights.value=Y.state.sun,Pe.sunLightShadows.value=Y.state.sunShadow,Pe.directionalLights.value=Y.state.directional,Pe.directionalLightShadows.value=Y.state.directionalShadow,Pe.spotLights.value=Y.state.spot,Pe.spotLightShadows.value=Y.state.spotShadow,Pe.rectAreaLights.value=Y.state.rectArea,Pe.ltc_1.value=Y.state.rectAreaLTC1,Pe.ltc_2.value=Y.state.rectAreaLTC2,Pe.pointLights.value=Y.state.point,Pe.pointLightShadows.value=Y.state.pointShadow,Pe.hemisphereLights.value=Y.state.hemi,Pe.sunShadowMatrix.value=Y.state.sunShadowMatrix,Pe.sunShadowCascade.value=Y.state.sunShadowCascade,Pe.directionalShadowMatrix.value=Y.state.directionalShadowMatrix,Pe.spotLightMatrix.value=Y.state.spotLightMatrix,Pe.spotLightMap.value=Y.state.spotLightMap,Pe.pointShadowMatrix.value=Y.state.pointShadowMatrix),q.numLightProbeGrids=_o(w.state.lightProbeGridArray),q.currentProgram=Qe,q.uniformsList=null,Qe}function Kc(y,k,K,q,Y){const Se=_e.get(y),Re=Se.currentProgram.id+","+q+","+Y;let ge=Se.programVariants.get(Re);return ge===void 0?(ge=kn(y,k,K),Se.programVariants.set(Re,ge)):(Se.currentProgram=ge,Se.uniformsList=null,Se.outputColorSpace=q,Se.toneMapping=Y),ge}function So(y){if(y.uniformsList===null){const k=y.currentProgram.getUniforms();y.uniformsList=nr.seqWithValue(k.seq,y.uniforms)}return y.uniformsList}function Mo(y,k){const K=_e.get(y);K.outputColorSpace=k.outputColorSpace,K.batching=k.batching,K.batchingColor=k.batchingColor,K.instancing=k.instancing,K.instancingColor=k.instancingColor,K.instancingMorph=k.instancingMorph,K.skinning=k.skinning,K.morphTargets=k.morphTargets,K.morphNormals=k.morphNormals,K.morphColors=k.morphColors,K.morphTargetsCount=k.morphTargetsCount,K.numClippingPlanes=k.numClippingPlanes,K.numIntersection=k.numClipIntersection,K.vertexAlphas=k.vertexAlphas,K.vertexTangents=k.vertexTangents,K.toneMapping=k.toneMapping}function Zc(y,k,K,q,Y){k.isScene!==!0&&(k=ht),we.resetTextureUnits();const Se=k.fog,Re=q.isMeshStandardMaterial||q.isMeshLambertMaterial||q.isMeshPhongMaterial?k.environment:null,ge=J===null?C.outputColorSpace:J.isXRRenderTarget===!0?J.texture.colorSpace:tt.workingColorSpace,Te=q.isMeshStandardMaterial||q.isMeshLambertMaterial&&!q.envMap||q.isMeshPhongMaterial&&!q.envMap,De=A.get(q.envMap||Re,Te),Ve=q.vertexColors===!0&&!!K.attributes.color&&K.attributes.color.itemSize===4,Qe=!!K.attributes.tangent&&(!!q.normalMap||q.anisotropy>0),Pe=!!K.morphAttributes.position,et=!!K.morphAttributes.normal,xt=!!K.morphAttributes.color;let pt=Li;q.toneMapped&&(J===null||J.isXRRenderTarget===!0)&&(pt=C.toneMapping);const ut=K.morphAttributes.position||K.morphAttributes.normal||K.morphAttributes.color,It=ut!==void 0?ut.length:0,Ce=_e.get(q),Gt=w.state.lights;if(Ie===!0&&(it===!0||y!==O)){const vt=y===O&&q.id===P;j.setState(q,y,vt)}let lt=!1,Ki=!1;q.version===Ce.__version?Ce.needsLights&&Ce.lightsStateVersion!==Gt.state.version||Y.isBatchedMesh&&Ce.batching===!1||!Y.isBatchedMesh&&Ce.batching===!0||Y.isBatchedMesh&&Ce.batchingColor===!0&&Y._colorsTexture===null||Y.isBatchedMesh&&Ce.batchingColor===!1&&Y._colorsTexture!==null||Y.isInstancedMesh&&Ce.instancing===!1||!Y.isInstancedMesh&&Ce.instancing===!0||Y.isSkinnedMesh&&Ce.skinning===!1||!Y.isSkinnedMesh&&Ce.skinning===!0||Y.isInstancedMesh&&Ce.instancingColor===!0&&Y.instanceColor===null||Y.isInstancedMesh&&Ce.instancingColor===!1&&Y.instanceColor!==null||Y.isInstancedMesh&&Ce.instancingMorph===!0&&Y.morphTexture===null||Y.isInstancedMesh&&Ce.instancingMorph===!1&&Y.morphTexture!==null||Ce.envMap!==De||q.fog===!0&&Ce.fog!==Se||Ce.numClippingPlanes!==void 0&&(Ce.numClippingPlanes!==j.numPlanes||Ce.numIntersection!==j.numIntersection)||Ce.vertexAlphas!==Ve||Ce.vertexTangents!==Qe||Ce.morphTargets!==Pe||Ce.morphNormals!==et||Ce.morphColors!==xt||Ce.morphTargetsCount!==It||Ce.numLightProbeGrids!==_o(w.state.lightProbeGridArray)?lt=!0:(Ce.outputColorSpace!==ge||Ce.toneMapping!==pt)&&(Ki=!0):(lt=!0,Ce.__version=q.version);let Nt=Ce.currentProgram;(lt===!0||Ki===!0)&&(Nt=Ki===!0?Kc(q,k,Y,ge,pt):kn(q,k,Y),F&&q.isNodeMaterial&&F.onUpdateProgram(q,Nt,Ce));let _s=!1,Ii=!1,Zi=!1;const at=Nt.getUniforms(),Dt=Ce.uniforms;if(ie.useProgram(Nt.program)&&(_s=!0,Ii=!0,Zi=!0),q.id!==P&&(P=q.id,Ii=!0),_s||O!==y){ie.buffers.depth.getReversed()&&y.reversedDepth!==!0&&(y._reversedDepth=!0,y.updateProjectionMatrix()),at.setValue(G,"projectionMatrix",y.projectionMatrix),at.setValue(G,"viewMatrix",y.matrixWorldInverse);const Pt=at.map.cameraPosition;Pt!==void 0&&Pt.setValue(G,gt.setFromMatrixPosition(y.matrixWorld)),ve.logarithmicDepthBuffer&&at.setValue(G,"logDepthBufFC",2/(Math.log(y.far+1)/Math.LN2)),(q.isMeshPhongMaterial||q.isMeshToonMaterial||q.isMeshLambertMaterial||q.isMeshBasicMaterial||q.isMeshStandardMaterial||q.isShaderMaterial)&&at.setValue(G,"isOrthographic",y.isOrthographicCamera===!0),O!==y&&(O=y,Ii=!0,Zi=!0)}if(Ce.needsLights&&(Gt.state.sunShadowMap.length>0&&at.setValue(G,"sunShadowMap",Gt.state.sunShadowMap,we),Gt.state.directionalShadowMap.length>0&&at.setValue(G,"directionalShadowMap",Gt.state.directionalShadowMap,we),Gt.state.spotShadowMap.length>0&&at.setValue(G,"spotShadowMap",Gt.state.spotShadowMap,we),Gt.state.pointShadowMap.length>0&&at.setValue(G,"pointShadowMap",Gt.state.pointShadowMap,we)),Y.isSkinnedMesh){at.setOptional(G,Y,"bindMatrix"),at.setOptional(G,Y,"bindMatrixInverse");const vt=Y.skeleton;vt&&(vt.boneTexture===null&&vt.computeBoneTexture(),at.setValue(G,"boneTexture",vt.boneTexture,we))}Y.isBatchedMesh&&(at.setOptional(G,Y,"batchingTexture"),at.setValue(G,"batchingTexture",Y._matricesTexture,we),at.setOptional(G,Y,"batchingIdTexture"),at.setValue(G,"batchingIdTexture",Y._indirectTexture,we),at.setOptional(G,Y,"batchingColorTexture"),Y._colorsTexture!==null&&at.setValue(G,"batchingColorTexture",Y._colorsTexture,we));const ni=K.morphAttributes;if((ni.position!==void 0||ni.normal!==void 0||ni.color!==void 0)&&ee.update(Y,K,Nt),(Ii||Ce.receiveShadow!==Y.receiveShadow)&&(Ce.receiveShadow=Y.receiveShadow,at.setValue(G,"receiveShadow",Y.receiveShadow)),(q.isMeshStandardMaterial||q.isMeshLambertMaterial||q.isMeshPhongMaterial)&&q.envMap===null&&k.environment!==null&&(Dt.envMapIntensity.value=k.environmentIntensity),Dt.dfgLUT!==void 0&&(Dt.dfgLUT.value=Ug()),Ii){if(at.setValue(G,"toneMappingExposure",C.toneMappingExposure),Ce.needsLights&&$c(Dt,Zi),Se&&q.fog===!0&&re.refreshFogUniforms(Dt,Se),re.refreshMaterialUniforms(Dt,q,ce,Me,w.state.transmissionRenderTarget[y.id]),Ce.needsLights&&Ce.numLightProbeGrids>0){const vt=x;let Pt=0;for(const Si of w.state.lightProbeGridArray)Si.texture!==null&&(vt.textures[Pt]=Si.texture,vt.min[Pt]=Si.boundingBox.min,vt.max[Pt]=Si.boundingBox.max,vt.resolution[Pt]=Si.resolution,Pt++);for(const Si in vt)vt[Si].length=Pt;Dt.probesSH.value=vt.textures,Dt.probesMin.value=vt.min,Dt.probesMax.value=vt.max,Dt.probesResolution.value=vt.resolution}nr.upload(G,So(Ce),Dt,we)}if(q.isShaderMaterial&&q.uniformsNeedUpdate===!0&&(nr.upload(G,So(Ce),Dt,we),q.uniformsNeedUpdate=!1),q.isSpriteMaterial&&at.setValue(G,"center",Y.center),at.setValue(G,"modelViewMatrix",Y.modelViewMatrix),at.setValue(G,"normalMatrix",Y.normalMatrix),at.setValue(G,"modelMatrix",Y.matrixWorld),q.uniformsGroups!==void 0){const vt=q.uniformsGroups;for(let Pt=0,Si=vt.length;Pt<Si;Pt++){const bo=vt[Pt];Le.update(bo,Nt),Le.bind(bo,Nt)}}return Nt}function $c(y,k){y.ambientLightColor.needsUpdate=k,y.lightProbe.needsUpdate=k,y.sunLights.needsUpdate=k,y.sunLightShadows.needsUpdate=k,y.directionalLights.needsUpdate=k,y.directionalLightShadows.needsUpdate=k,y.pointLights.needsUpdate=k,y.pointLightShadows.needsUpdate=k,y.spotLights.needsUpdate=k,y.spotLightShadows.needsUpdate=k,y.rectAreaLights.needsUpdate=k,y.hemisphereLights.needsUpdate=k}function jc(y){return y.isMeshLambertMaterial||y.isMeshToonMaterial||y.isMeshPhongMaterial||y.isMeshStandardMaterial||y.isShadowMaterial||y.isShaderMaterial&&y.lights===!0}this.getActiveCubeFace=function(){return B},this.getActiveMipmapLevel=function(){return z},this.getRenderTarget=function(){return J},this.setRenderTargetTextures=function(y,k,K){const q=_e.get(y);q.__autoAllocateDepthBuffer=y.resolveDepthBuffer===!1,q.__autoAllocateDepthBuffer===!1&&(q.__useRenderToTexture=!1),_e.get(y.texture).__webglTexture=k,_e.get(y.depthTexture).__webglTexture=q.__autoAllocateDepthBuffer?void 0:K,q.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(y,k){const K=_e.get(y);K.__webglFramebuffer=k,K.__useDefaultFramebuffer=k===void 0},this.setRenderTarget=function(y,k=0,K=0){J=y,B=k,z=K;let q=null,Y=!1,Se=!1;if(y){const ge=_e.get(y);if(ge.__useDefaultFramebuffer!==void 0){ie.bindFramebuffer(G.FRAMEBUFFER,ge.__webglFramebuffer),V.copy(y.viewport),te.copy(y.scissor),ue=y.scissorTest,ie.viewport(V),ie.scissor(te),ie.setScissorTest(ue),P=-1;return}else if(ge.__webglFramebuffer===void 0)we.setupRenderTarget(y);else if(ge.__hasExternalTextures)we.rebindTextures(y,_e.get(y.texture).__webglTexture,_e.get(y.depthTexture).__webglTexture);else if(y.depthBuffer){const Ve=y.depthTexture;if(ge.__boundDepthTexture!==Ve){if(Ve!==null&&_e.has(Ve)&&(y.width!==Ve.image.width||y.height!==Ve.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");we.setupDepthRenderbuffer(y)}}const Te=y.texture;(Te.isData3DTexture||Te.isDataArrayTexture||Te.isCompressedArrayTexture)&&(Se=!0);const De=_e.get(y).__webglFramebuffer;y.isWebGLCubeRenderTarget?(Array.isArray(De[k])?q=De[k][K]:q=De[k],Y=!0):y.samples>0&&we.useMultisampledRTT(y)===!1?q=_e.get(y).__webglMultisampledFramebuffer:Array.isArray(De)?q=De[K]:q=De,V.copy(y.viewport),te.copy(y.scissor),ue=y.scissorTest}else V.copy(Ae).multiplyScalar(ce).floor(),te.copy(ke).multiplyScalar(ce).floor(),ue=oe;if(K!==0&&(q=U),ie.bindFramebuffer(G.FRAMEBUFFER,q)&&ie.drawBuffers(y,q),ie.viewport(V),ie.scissor(te),ie.setScissorTest(ue),Y){const ge=_e.get(y.texture);G.framebufferTexture2D(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_CUBE_MAP_POSITIVE_X+k,ge.__webglTexture,K)}else if(Se){const ge=k;for(let Te=0;Te<y.textures.length;Te++){const De=_e.get(y.textures[Te]);G.framebufferTextureLayer(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0+Te,De.__webglTexture,K,ge)}}else if(y!==null&&K!==0){const ge=_e.get(y.texture);G.framebufferTexture2D(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_2D,ge.__webglTexture,K)}P=-1};function xo(y){const k=_e.get(y);return(k.__readFormat!==y.format||k.__readType!==y.type)&&(k.__readFormat=y.format,k.__readType=y.type,k.__formatReadable=ve.textureFormatReadable(y.format),k.__typeReadable=ve.textureTypeReadable(y.type)),k}this.readRenderTargetPixels=function(y,k,K,q,Y,Se,Re,ge=0){if(!(y&&y.isWebGLRenderTarget)){ot("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Te=_e.get(y).__webglFramebuffer;if(y.isWebGLCubeRenderTarget&&Re!==void 0&&(Te=Te[Re],Array.isArray(Te)&&(Te=Te[0])),Te){ie.bindFramebuffer(G.FRAMEBUFFER,Te);try{const De=y.textures[ge],Ve=De.format,Qe=De.type;y.textures.length>1&&G.readBuffer(G.COLOR_ATTACHMENT0+ge);const Pe=xo(De);if(Pe.__formatReadable===!1){ot("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Pe.__typeReadable===!1){ot("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}k>=0&&k<=y.width-q&&K>=0&&K<=y.height-Y&&G.readPixels(k,K,q,Y,he.convert(Ve),he.convert(Qe),Se)}finally{const De=J!==null?_e.get(J).__webglFramebuffer:null;ie.bindFramebuffer(G.FRAMEBUFFER,De)}}},this.readRenderTargetPixelsAsync=async function(y,k,K,q,Y,Se,Re,ge=0){if(!(y&&y.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Te=_e.get(y).__webglFramebuffer;if(y.isWebGLCubeRenderTarget&&Re!==void 0&&(Te=Te[Re],Array.isArray(Te)&&(Te=Te[0])),Te)if(k>=0&&k<=y.width-q&&K>=0&&K<=y.height-Y){ie.bindFramebuffer(G.FRAMEBUFFER,Te);const De=y.textures[ge],Ve=De.format,Qe=De.type;y.textures.length>1&&G.readBuffer(G.COLOR_ATTACHMENT0+ge);const Pe=xo(De);if(Pe.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Pe.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const et=G.createBuffer();G.bindBuffer(G.PIXEL_PACK_BUFFER,et),G.bufferData(G.PIXEL_PACK_BUFFER,Se.byteLength,G.STREAM_READ),G.readPixels(k,K,q,Y,he.convert(Ve),he.convert(Qe),0),G.bindBuffer(G.PIXEL_PACK_BUFFER,null);const xt=J!==null?_e.get(J).__webglFramebuffer:null;ie.bindFramebuffer(G.FRAMEBUFFER,xt);const pt=G.fenceSync(G.SYNC_GPU_COMMANDS_COMPLETE,0);return G.flush(),await Pd(G,pt,4),G.bindBuffer(G.PIXEL_PACK_BUFFER,et),G.getBufferSubData(G.PIXEL_PACK_BUFFER,0,Se),G.bindBuffer(G.PIXEL_PACK_BUFFER,null),G.deleteBuffer(et),G.deleteSync(pt),Se}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(y,k=null,K=0){const q=Math.pow(2,-K),Y=Math.floor(y.image.width*q),Se=Math.floor(y.image.height*q),Re=k!==null?k.x:0,ge=k!==null?k.y:0;we.setTexture2D(y,0),G.copyTexSubImage2D(G.TEXTURE_2D,K,0,0,Re,ge,Y,Se),ie.unbindTexture()},this.copyTextureToTexture=function(y,k,K=null,q=null,Y=0,Se=0){let Re,ge,Te,De,Ve,Qe,Pe,et,xt;const pt=y.isCompressedTexture?y.mipmaps[Se]:y.image;if(K!==null)Re=K.max.x-K.min.x,ge=K.max.y-K.min.y,Te=K.isBox3?K.max.z-K.min.z:1,De=K.min.x,Ve=K.min.y,Qe=K.isBox3?K.min.z:0;else{const at=Math.pow(2,-Y);Re=Math.floor(pt.width*at),ge=Math.floor(pt.height*at),y.isDataArrayTexture?Te=pt.depth:y.isData3DTexture?Te=Math.floor(pt.depth*at):Te=1,De=0,Ve=0,Qe=0}q!==null?(Pe=q.x,et=q.y,xt=q.z):(Pe=0,et=0,xt=0);const ut=he.convert(k.format),It=he.convert(k.type);let Ce;k.isData3DTexture?(we.setTexture3D(k,0),Ce=G.TEXTURE_3D):k.isDataArrayTexture||k.isCompressedArrayTexture?(we.setTexture2DArray(k,0),Ce=G.TEXTURE_2D_ARRAY):(we.setTexture2D(k,0),Ce=G.TEXTURE_2D),ie.activeTexture(G.TEXTURE0),ie.pixelStorei(G.UNPACK_FLIP_Y_WEBGL,k.flipY),ie.pixelStorei(G.UNPACK_PREMULTIPLY_ALPHA_WEBGL,k.premultiplyAlpha),ie.pixelStorei(G.UNPACK_ALIGNMENT,k.unpackAlignment);const Gt=ie.getParameter(G.UNPACK_ROW_LENGTH),lt=ie.getParameter(G.UNPACK_IMAGE_HEIGHT),Ki=ie.getParameter(G.UNPACK_SKIP_PIXELS),Nt=ie.getParameter(G.UNPACK_SKIP_ROWS),_s=ie.getParameter(G.UNPACK_SKIP_IMAGES);ie.pixelStorei(G.UNPACK_ROW_LENGTH,pt.width),ie.pixelStorei(G.UNPACK_IMAGE_HEIGHT,pt.height),ie.pixelStorei(G.UNPACK_SKIP_PIXELS,De),ie.pixelStorei(G.UNPACK_SKIP_ROWS,Ve),ie.pixelStorei(G.UNPACK_SKIP_IMAGES,Qe);const Ii=y.isDataArrayTexture||y.isData3DTexture,Zi=k.isDataArrayTexture||k.isData3DTexture;if(y.isDepthTexture){const at=_e.get(y),Dt=_e.get(k),ni=_e.get(at.__renderTarget),vt=_e.get(Dt.__renderTarget);ie.bindFramebuffer(G.READ_FRAMEBUFFER,ni.__webglFramebuffer),ie.bindFramebuffer(G.DRAW_FRAMEBUFFER,vt.__webglFramebuffer);for(let Pt=0;Pt<Te;Pt++)Ii&&(G.framebufferTextureLayer(G.READ_FRAMEBUFFER,G.COLOR_ATTACHMENT0,_e.get(y).__webglTexture,Y,Qe+Pt),G.framebufferTextureLayer(G.DRAW_FRAMEBUFFER,G.COLOR_ATTACHMENT0,_e.get(k).__webglTexture,Se,xt+Pt)),G.blitFramebuffer(De,Ve,De+Re,Ve+ge,Pe,et,Pe+Re,et+ge,G.DEPTH_BUFFER_BIT,G.NEAREST);ie.bindFramebuffer(G.READ_FRAMEBUFFER,null),ie.bindFramebuffer(G.DRAW_FRAMEBUFFER,null)}else if(Y!==0||y.isRenderTargetTexture||_e.has(y)){const at=_e.get(y),Dt=_e.get(k);ie.bindFramebuffer(G.READ_FRAMEBUFFER,E),ie.bindFramebuffer(G.DRAW_FRAMEBUFFER,I);for(let ni=0;ni<Te;ni++)Ii?G.framebufferTextureLayer(G.READ_FRAMEBUFFER,G.COLOR_ATTACHMENT0,at.__webglTexture,Y,Qe+ni):G.framebufferTexture2D(G.READ_FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_2D,at.__webglTexture,Y),Zi?G.framebufferTextureLayer(G.DRAW_FRAMEBUFFER,G.COLOR_ATTACHMENT0,Dt.__webglTexture,Se,xt+ni):G.framebufferTexture2D(G.DRAW_FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_2D,Dt.__webglTexture,Se),Y!==0?G.blitFramebuffer(De,Ve,De+Re,Ve+ge,Pe,et,Pe+Re,et+ge,G.COLOR_BUFFER_BIT,G.NEAREST):Zi?G.copyTexSubImage3D(Ce,Se,Pe,et,xt+ni,De,Ve,Re,ge):G.copyTexSubImage2D(Ce,Se,Pe,et,De,Ve,Re,ge);ie.bindFramebuffer(G.READ_FRAMEBUFFER,null),ie.bindFramebuffer(G.DRAW_FRAMEBUFFER,null)}else Zi?y.isDataTexture||y.isData3DTexture?G.texSubImage3D(Ce,Se,Pe,et,xt,Re,ge,Te,ut,It,pt.data):k.isCompressedArrayTexture?G.compressedTexSubImage3D(Ce,Se,Pe,et,xt,Re,ge,Te,ut,pt.data):G.texSubImage3D(Ce,Se,Pe,et,xt,Re,ge,Te,ut,It,pt):y.isDataTexture?G.texSubImage2D(G.TEXTURE_2D,Se,Pe,et,Re,ge,ut,It,pt.data):y.isCompressedTexture?G.compressedTexSubImage2D(G.TEXTURE_2D,Se,Pe,et,pt.width,pt.height,ut,pt.data):G.texSubImage2D(G.TEXTURE_2D,Se,Pe,et,Re,ge,ut,It,pt);ie.pixelStorei(G.UNPACK_ROW_LENGTH,Gt),ie.pixelStorei(G.UNPACK_IMAGE_HEIGHT,lt),ie.pixelStorei(G.UNPACK_SKIP_PIXELS,Ki),ie.pixelStorei(G.UNPACK_SKIP_ROWS,Nt),ie.pixelStorei(G.UNPACK_SKIP_IMAGES,_s),Se===0&&k.generateMipmaps===!0&&k.mipmapsAutoUpdate===!0&&G.generateMipmap(Ce),ie.unbindTexture()},this.initRenderTarget=function(y){_e.get(y).__webglFramebuffer===void 0&&we.setupRenderTarget(y)},this.initTexture=function(y){y.isCubeTexture?we.setTextureCube(y,0):y.isData3DTexture?we.setTexture3D(y,0):y.isDataArrayTexture||y.isCompressedArrayTexture?we.setTexture2DArray(y,0):we.setTexture2D(y,0),ie.unbindTexture()},this.resetState=function(){B=0,z=0,J=null,ie.reset(),pe.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return hi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorSpace=tt._getDrawingBufferColorSpace(e),t.unpackColorSpace=tt._getUnpackColorSpace()}}const Rl={type:"change"},uo={type:"start"},Ic={type:"end"},Xs=new no,Pl=new Ei,Bg=Math.cos(70*Wt.DEG2RAD),yt=new W,Ht=2*Math.PI,ct={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},qr=1e-6;class Gg extends Vh{constructor(e,t=null){super(e,t),this.state=ct.NONE,this.target=new W,this.cursor=new W,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:Rn.ROTATE,MIDDLE:Rn.DOLLY,RIGHT:Rn.PAN},this.touches={ONE:En.ROTATE,TWO:En.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._cursorStyle="auto",this._domElementKeyEvents=null,this._lastPosition=new W,this._lastQuaternion=new ui,this._lastTargetPosition=new W,this._quat=new ui().setFromUnitVectors(e.up,new W(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new rl,this._sphericalDelta=new rl,this._scale=1,this._panOffset=new W,this._rotateStart=new Oe,this._rotateEnd=new Oe,this._rotateDelta=new Oe,this._panStart=new Oe,this._panEnd=new Oe,this._panDelta=new Oe,this._dollyStart=new Oe,this._dollyEnd=new Oe,this._dollyDelta=new Oe,this._dollyDirection=new W,this._mouse=new Oe,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=zg.bind(this),this._onPointerDown=kg.bind(this),this._onPointerUp=Vg.bind(this),this._onContextMenu=Zg.bind(this),this._onMouseWheel=Xg.bind(this),this._onKeyDown=qg.bind(this),this._onTouchStart=Yg.bind(this),this._onTouchMove=Kg.bind(this),this._onMouseDown=Hg.bind(this),this._onMouseMove=Wg.bind(this),this._interceptControlDown=$g.bind(this),this._interceptControlUp=jg.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}set cursorStyle(e){this._cursorStyle=e,e==="grab"?this.domElement.style.cursor="grab":this.domElement.style.cursor="auto"}get cursorStyle(){return this._cursorStyle}connect(e){super.connect(e),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.ownerDocument.addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.state=ct.NONE,this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.ownerDocument.removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{capture:!0}),this._controlActive=!1,this._pointers.length=0,this._pointerPositions={},this.domElement.style.touchAction="",this.domElement.style.cursor="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(e){e.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=e}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(Rl),this.update(),this.state=ct.NONE}pan(e,t){this._pan(e,t),this.update()}dollyIn(e){this._dollyIn(e),this.update()}dollyOut(e){this._dollyOut(e),this.update()}rotateLeft(e){this._rotateLeft(e),this.update()}rotateUp(e){this._rotateUp(e),this.update()}update(e=null){const t=this.object.position;yt.copy(t).sub(this.target),yt.applyQuaternion(this._quat),this._spherical.setFromVector3(yt),this.autoRotate&&this.state===ct.NONE&&this._rotateLeft(this._getAutoRotationAngle(e)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let i=this.minAzimuthAngle,s=this.maxAzimuthAngle;isFinite(i)&&isFinite(s)&&(i<-Math.PI?i+=Ht:i>Math.PI&&(i-=Ht),s<-Math.PI?s+=Ht:s>Math.PI&&(s-=Ht),i<=s?this._spherical.theta=Math.max(i,Math.min(s,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(i+s)/2?Math.max(i,this._spherical.theta):Math.min(s,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let r=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{const a=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),r=a!=this._spherical.radius}if(yt.setFromSpherical(this._spherical),yt.applyQuaternion(this._quatInverse),t.copy(this.target).add(yt),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let a=null;if(this.object.isPerspectiveCamera){const o=yt.length();a=this._clampDistance(o*this._scale);const c=o-a;this.object.position.addScaledVector(this._dollyDirection,c),this.object.updateMatrixWorld(),r=!!c}else if(this.object.isOrthographicCamera){const o=new W(this._mouse.x,this._mouse.y,0);o.unproject(this.object);const c=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),r=c!==this.object.zoom;const l=new W(this._mouse.x,this._mouse.y,0);l.unproject(this.object),this.object.position.sub(l).add(o),this.object.updateMatrixWorld(),a=yt.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;a!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(a).add(this.object.position):(Xs.origin.copy(this.object.position),Xs.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(Xs.direction))<Bg?this.object.lookAt(this.target):(Pl.setFromNormalAndCoplanarPoint(this.object.up,this.target),Xs.intersectPlane(Pl,this.target))))}else if(this.object.isOrthographicCamera){const a=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),a!==this.object.zoom&&(this.object.updateProjectionMatrix(),r=!0)}return this._scale=1,this._performCursorZoom=!1,r||this._lastPosition.distanceToSquared(this.object.position)>qr||8*(1-this._lastQuaternion.dot(this.object.quaternion))>qr||this._lastTargetPosition.distanceToSquared(this.target)>qr?(this.dispatchEvent(Rl),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(e){return e!==null?Ht/60*this.autoRotateSpeed*e:Ht/60/60*this.autoRotateSpeed}_getZoomScale(e){const t=Math.abs(e*.01);return Math.pow(.95,this.zoomSpeed*t)}_rotateLeft(e){this._sphericalDelta.theta-=e}_rotateUp(e){this._sphericalDelta.phi-=e}_panLeft(e,t){yt.setFromMatrixColumn(t,0),yt.multiplyScalar(-e),this._panOffset.add(yt)}_panUp(e,t){this.screenSpacePanning===!0?yt.setFromMatrixColumn(t,1):(yt.setFromMatrixColumn(t,0),yt.crossVectors(this.object.up,yt)),yt.multiplyScalar(e),this._panOffset.add(yt)}_pan(e,t){const i=this.domElement;if(this.object.isPerspectiveCamera){const s=this.object.position;yt.copy(s).sub(this.target);let r=yt.length();r*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*e*r/i.clientHeight,this.object.matrix),this._panUp(2*t*r/i.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(e*(this.object.right-this.object.left)/this.object.zoom/i.clientWidth,this.object.matrix),this._panUp(t*(this.object.top-this.object.bottom)/this.object.zoom/i.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(e,t){if(!this.zoomToCursor)return;this._performCursorZoom=!0;const i=this.domElement.getBoundingClientRect(),s=e-i.left,r=t-i.top,a=i.width,o=i.height;this._mouse.x=s/a*2-1,this._mouse.y=-(r/o)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(e){return Math.max(this.minDistance,Math.min(this.maxDistance,e))}_handleMouseDownRotate(e){this._rotateStart.set(e.clientX,e.clientY)}_handleMouseDownDolly(e){this._updateZoomParameters(e.clientX,e.clientY),this._dollyStart.set(e.clientX,e.clientY)}_handleMouseDownPan(e){this._panStart.set(e.clientX,e.clientY)}_handleMouseMoveRotate(e){this._rotateEnd.set(e.clientX,e.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const t=this.domElement;this._rotateLeft(Ht*this._rotateDelta.x/t.clientHeight),this._rotateUp(Ht*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(e){this._dollyEnd.set(e.clientX,e.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.zoomToCursor&&(this._performCursorZoom=!0,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()),this.update()}_handleMouseMovePan(e){this._panEnd.set(e.clientX,e.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(e){this._updateZoomParameters(e.clientX,e.clientY),e.deltaY<0?this._dollyIn(this._getZoomScale(e.deltaY)):e.deltaY>0&&this._dollyOut(this._getZoomScale(e.deltaY)),this.update()}_handleKeyDown(e){let t=!1;switch(e.code){case this.keys.UP:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(Ht*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),t=!0;break;case this.keys.BOTTOM:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(-Ht*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),t=!0;break;case this.keys.LEFT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(Ht*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),t=!0;break;case this.keys.RIGHT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(-Ht*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),t=!0;break}t&&(e.preventDefault(),this.update())}_handleTouchStartRotate(e){if(this._pointers.length===1)this._rotateStart.set(e.pageX,e.pageY);else{const t=this._getSecondPointerPosition(e),i=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._rotateStart.set(i,s)}}_handleTouchStartPan(e){if(this._pointers.length===1)this._panStart.set(e.pageX,e.pageY);else{const t=this._getSecondPointerPosition(e),i=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._panStart.set(i,s)}}_handleTouchStartDolly(e){const t=this._getSecondPointerPosition(e),i=e.pageX-t.x,s=e.pageY-t.y,r=Math.sqrt(i*i+s*s);this._dollyStart.set(0,r)}_handleTouchStartDollyPan(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enablePan&&this._handleTouchStartPan(e)}_handleTouchStartDollyRotate(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enableRotate&&this._handleTouchStartRotate(e)}_handleTouchMoveRotate(e){if(this._pointers.length==1)this._rotateEnd.set(e.pageX,e.pageY);else{const i=this._getSecondPointerPosition(e),s=.5*(e.pageX+i.x),r=.5*(e.pageY+i.y);this._rotateEnd.set(s,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const t=this.domElement;this._rotateLeft(Ht*this._rotateDelta.x/t.clientHeight),this._rotateUp(Ht*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(e){if(this._pointers.length===1)this._panEnd.set(e.pageX,e.pageY);else{const t=this._getSecondPointerPosition(e),i=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._panEnd.set(i,s)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(e){const t=this._getSecondPointerPosition(e),i=e.pageX-t.x,s=e.pageY-t.y,r=Math.sqrt(i*i+s*s);this._dollyEnd.set(0,r),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);const a=(e.pageX+t.x)*.5,o=(e.pageY+t.y)*.5;this._updateZoomParameters(a,o)}_handleTouchMoveDollyPan(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enablePan&&this._handleTouchMovePan(e)}_handleTouchMoveDollyRotate(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enableRotate&&this._handleTouchMoveRotate(e)}_addPointer(e){this._pointers.push(e.pointerId)}_removePointer(e){delete this._pointerPositions[e.pointerId];for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId){this._pointers.splice(t,1);return}}_isTrackingPointer(e){for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId)return!0;return!1}_trackPointer(e){let t=this._pointerPositions[e.pointerId];t===void 0&&(t=new Oe,this._pointerPositions[e.pointerId]=t),t.set(e.pageX,e.pageY)}_getSecondPointerPosition(e){const t=e.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[t]}_customWheelEvent(e){const t=e.deltaMode,i={clientX:e.clientX,clientY:e.clientY,deltaY:e.deltaY};switch(t){case 1:i.deltaY*=16;break;case 2:i.deltaY*=100;break}return e.ctrlKey&&!this._controlActive&&(i.deltaY*=10),i}}function kg(n){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(n.pointerId),this.domElement.ownerDocument.addEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(n)&&(this._addPointer(n),n.pointerType==="touch"?this._onTouchStart(n):this._onMouseDown(n),this._cursorStyle==="grab"&&(this.domElement.style.cursor="grabbing")))}function zg(n){this.enabled!==!1&&(n.pointerType==="touch"?this._onTouchMove(n):this._onMouseMove(n))}function Vg(n){switch(this._removePointer(n),this._pointers.length){case 0:this.domElement.releasePointerCapture(n.pointerId),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(Ic),this.state=ct.NONE,this._cursorStyle==="grab"&&(this.domElement.style.cursor="grab");break;case 1:const e=this._pointers[0],t=this._pointerPositions[e];this._onTouchStart({pointerId:e,pageX:t.x,pageY:t.y});break}}function Hg(n){let e;switch(n.button){case 0:e=this.mouseButtons.LEFT;break;case 1:e=this.mouseButtons.MIDDLE;break;case 2:e=this.mouseButtons.RIGHT;break;default:e=-1}switch(e){case Rn.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(n),this.state=ct.DOLLY;break;case Rn.ROTATE:if(n.ctrlKey||n.metaKey||n.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(n),this.state=ct.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(n),this.state=ct.ROTATE}break;case Rn.PAN:if(n.ctrlKey||n.metaKey||n.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(n),this.state=ct.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(n),this.state=ct.PAN}break;default:this.state=ct.NONE}this.state!==ct.NONE&&this.dispatchEvent(uo)}function Wg(n){switch(this.state){case ct.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(n);break;case ct.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(n);break;case ct.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(n);break}}function Xg(n){this.enabled===!1||this.enableZoom===!1||this.state!==ct.NONE||(n.preventDefault(),this.dispatchEvent(uo),this._handleMouseWheel(this._customWheelEvent(n)),this.dispatchEvent(Ic))}function qg(n){this.enabled!==!1&&this._handleKeyDown(n)}function Yg(n){switch(this._trackPointer(n),this._pointers.length){case 1:switch(this.touches.ONE){case En.ROTATE:if(this.enableRotate===!1){this.state=ct.NONE;break}this._handleTouchStartRotate(n),this.state=ct.TOUCH_ROTATE;break;case En.PAN:if(this.enablePan===!1){this.state=ct.NONE;break}this._handleTouchStartPan(n),this.state=ct.TOUCH_PAN;break;default:this.state=ct.NONE}break;case 2:switch(this.touches.TWO){case En.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(n),this.state=ct.TOUCH_DOLLY_PAN;break;case En.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(n),this.state=ct.TOUCH_DOLLY_ROTATE;break;default:this.state=ct.NONE}break;default:this.state=ct.NONE}this.state!==ct.NONE&&this.dispatchEvent(uo)}function Kg(n){switch(this._trackPointer(n),this.state){case ct.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(n),this.update();break;case ct.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(n),this.update();break;case ct.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(n),this.update();break;case ct.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(n),this.update();break;default:this.state=ct.NONE}}function Zg(n){this.enabled!==!1&&n.preventDefault()}function $g(n){n.key==="Control"&&(this._controlActive=!0,this.domElement.ownerDocument.addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function jg(n){n.key==="Control"&&(this._controlActive=!1,this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}class Jg extends Fh{constructor(e){super(e),this.type=Ft}parse(e){const a=function(b,L){switch(b){case 1:throw new Error("THREE.HDRLoader: Read Error: "+(L||""));case 2:throw new Error("THREE.HDRLoader: Write Error: "+(L||""));case 3:throw new Error("THREE.HDRLoader: Bad File Format: "+(L||""));default:case 4:throw new Error("THREE.HDRLoader: Memory Error: "+(L||""))}},f=function(b,L,C){L=L||1024;let F=b.pos,U=-1,E=0,I="",B=String.fromCharCode.apply(null,new Uint16Array(b.subarray(F,F+128)));for(;0>(U=B.indexOf(`
`))&&E<L&&F<b.byteLength;)I+=B,E+=B.length,F+=128,B=String.fromCharCode.apply(null,new Uint16Array(b.subarray(F,F+128)));return-1<U?(b.pos+=E+U+1,I+B.slice(0,U)):!1},h=function(b){const L=/^#\?(\S+)/,C=/^\s*GAMMA\s*=\s*(\d+(\.\d+)?)\s*$/,D=/^\s*EXPOSURE\s*=\s*(\d+(\.\d+)?)\s*$/,F=/^\s*FORMAT=(\S+)\s*$/,U=/^\s*\-Y\s+(\d+)\s+\+X\s+(\d+)\s*$/,E={valid:0,string:"",comments:"",programtype:"RGBE",format:"",gamma:1,exposure:1,width:0,height:0};let I,B;for((b.pos>=b.byteLength||!(I=f(b)))&&a(1,"no header found"),(B=I.match(L))||a(3,"bad initial token"),E.valid|=1,E.programtype=B[1],E.string+=I+`
`;I=f(b),I!==!1;){if(E.string+=I+`
`,I.charAt(0)==="#"){E.comments+=I+`
`;continue}if((B=I.match(C))&&(E.gamma=parseFloat(B[1])),(B=I.match(D))&&(E.exposure=parseFloat(B[1])),(B=I.match(F))&&(E.valid|=2,E.format=B[1]),(B=I.match(U))&&(E.valid|=4,E.height=parseInt(B[1],10),E.width=parseInt(B[2],10)),E.valid&2&&E.valid&4)break}return E.valid&2||a(3,"missing format specifier"),E.valid&4||a(3,"missing image size specifier"),E},u=function(b,L,C){const D=L;if(D<8||D>32767||b[0]!==2||b[1]!==2||b[2]&128)return new Uint8Array(b);D!==(b[2]<<8|b[3])&&a(3,"wrong scanline width");const F=new Uint8Array(4*L*C);F.length||a(4,"unable to allocate buffer space");let U=0,E=0;const I=4*D,B=new Uint8Array(4),z=new Uint8Array(I);let J=C;for(;J>0&&E<b.byteLength;){E+4>b.byteLength&&a(1),B[0]=b[E++],B[1]=b[E++],B[2]=b[E++],B[3]=b[E++],(B[0]!=2||B[1]!=2||(B[2]<<8|B[3])!=D)&&a(3,"bad rgbe scanline format");let P=0,O;for(;P<I&&E<b.byteLength;){O=b[E++];const te=O>128;if(te&&(O-=128),(O===0||P+O>I)&&a(3,"bad scanline data"),te){const ue=b[E++];for(let H=0;H<O;H++)z[P++]=ue}else z.set(b.subarray(E,E+O),P),P+=O,E+=O}const V=D;for(let te=0;te<V;te++){let ue=0;F[U]=z[te+ue],ue+=D,F[U+1]=z[te+ue],ue+=D,F[U+2]=z[te+ue],ue+=D,F[U+3]=z[te+ue],U+=4}J--}return F},m=function(b,L,C,D){const F=b[L+3],U=Math.pow(2,F-128)/255;C[D+0]=b[L+0]*U,C[D+1]=b[L+1]*U,C[D+2]=b[L+2]*U,C[D+3]=1},M=function(b,L,C,D){const F=b[L+3],U=Math.pow(2,F-128)/255;C[D+0]=Es.toHalfFloat(Math.min(b[L+0]*U,65504)),C[D+1]=Es.toHalfFloat(Math.min(b[L+1]*U,65504)),C[D+2]=Es.toHalfFloat(Math.min(b[L+2]*U,65504)),C[D+3]=Es.toHalfFloat(1)},g=new Uint8Array(e);g.pos=0;const p=h(g),S=p.width,T=p.height,x=u(g.subarray(g.pos),S,T);let R,w,v;switch(this.type){case jt:v=x.length/4;const b=new Float32Array(v*4);for(let C=0;C<v;C++)m(x,C*4,b,C*4);R=b,w=jt;break;case Ft:v=x.length/4;const L=new Uint16Array(v*4);for(let C=0;C<v;C++)M(x,C*4,L,C*4);R=L,w=Ft;break;default:throw new Error("THREE.HDRLoader: Unsupported type: "+this.type)}return{width:S,height:T,data:R,header:p.string,gamma:p.gamma,exposure:p.exposure,type:w,colorSpace:ds,minFilter:Tt,magFilter:Tt,generateMipmaps:!1,flipY:!0}}setDataType(e){return this.type=e,this}}class Qg extends uc{constructor(){super(),this.name="RoomEnvironment",this.position.y=-3.5;const e=new Un;e.deleteAttribute("uv");const t=new ur({side:Vt}),i=new ur,s=new Uh(16777215,900,28,2);s.position.set(.418,16.199,.3),this.add(s);const r=new Lt(e,t);r.position.set(-.757,13.219,.717),r.scale.set(31.713,28.305,28.591),this.add(r);const a=new so(e,i,6),o=new Et;o.position.set(-10.906,2.009,1.846),o.rotation.set(0,-.195,0),o.scale.set(2.328,7.905,4.651),o.updateMatrix(),a.setMatrixAt(0,o.matrix),o.position.set(-5.607,-.754,-.758),o.rotation.set(0,.994,0),o.scale.set(1.97,1.534,3.955),o.updateMatrix(),a.setMatrixAt(1,o.matrix),o.position.set(6.167,.857,7.803),o.rotation.set(0,.561,0),o.scale.set(3.927,6.285,3.687),o.updateMatrix(),a.setMatrixAt(2,o.matrix),o.position.set(-2.017,.018,6.124),o.rotation.set(0,.333,0),o.scale.set(2.002,4.566,2.064),o.updateMatrix(),a.setMatrixAt(3,o.matrix),o.position.set(2.291,-.756,-2.621),o.rotation.set(0,-.286,0),o.scale.set(1.546,1.552,1.496),o.updateMatrix(),a.setMatrixAt(4,o.matrix),o.position.set(-2.193,-.369,-5.547),o.rotation.set(0,.516,0),o.scale.set(3.875,3.487,2.986),o.updateMatrix(),a.setMatrixAt(5,o.matrix),this.add(a);const c=new Lt(e,Tn(50));c.position.set(-16.116,14.37,8.208),c.scale.set(.1,2.428,2.739),this.add(c);const l=new Lt(e,Tn(50));l.position.set(-16.109,18.021,-8.207),l.scale.set(.1,2.425,2.751),this.add(l);const d=new Lt(e,Tn(17));d.position.set(14.904,12.198,-1.832),d.scale.set(.15,4.265,6.331),this.add(d);const f=new Lt(e,Tn(43));f.position.set(-.462,8.89,14.52),f.scale.set(4.38,5.441,.088),this.add(f);const h=new Lt(e,Tn(20));h.position.set(3.235,11.486,-12.541),h.scale.set(2.5,2,.1),this.add(h);const u=new Lt(e,Tn(100));u.position.set(0,20,0),u.scale.set(1,.1,1),this.add(u)}dispose(){const e=new Set;this.traverse(t=>{t.isMesh&&(e.add(t.geometry),e.add(t.material))});for(const t of e)t.dispose()}}function Tn(n){return new Eh({color:0,emissive:16777215,emissiveIntensity:n})}const sr={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};class Bn{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}}const e0=new co(-1,1,1,-1,0,1);class t0 extends ti{constructor(){super(),this.setAttribute("position",new Mt([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new Mt([0,2,0,0,2,0],2))}}const i0=new t0;class fo{constructor(e){this._mesh=new Lt(i0,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,e0)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}}class n0 extends Bn{constructor(e,t="tDiffuse"){super(),this.textureID=t,this.uniforms=null,this.material=null,e instanceof Yt?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=Vi.clone(e.uniforms),this.material=new Yt({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this._fsQuad=new fo(this.material)}render(e,t,i){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=i.texture),this._fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}class Cl extends Bn{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,i){const s=e.getContext(),r=e.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let a,o;this.inverse?(a=0,o=1):(a=1,o=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),r.buffers.stencil.setFunc(s.ALWAYS,a,4294967295),r.buffers.stencil.setClear(o),r.buffers.stencil.setLocked(!0),e.setRenderTarget(i),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(s.EQUAL,1,4294967295),r.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),r.buffers.stencil.setLocked(!0)}}class s0 extends Bn{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}}class r0{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){const i=e.getSize(new Oe);this._width=i.width,this._height=i.height,t=new Kt(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:Ft}),t.texture.name="EffectComposer.rt1"}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new n0(sr),this.copyPass.material.blending=zt,this.timer=new Gh}swapBuffers(){const e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){const t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){this.timer.update(),e===void 0&&(e=this.timer.getDelta());const t=this.renderer.getRenderTarget();let i=!1;for(let s=0,r=this.passes.length;s<r;s++){const a=this.passes[s];if(a.enabled!==!1){if(a.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),a.render(this.renderer,this.writeBuffer,this.readBuffer,e,i),a.needsSwap){if(i){const o=this.renderer.getContext(),c=this.renderer.state.buffers.stencil;c.setFunc(o.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),c.setFunc(o.EQUAL,1,4294967295)}this.swapBuffers()}Cl!==void 0&&(a instanceof Cl?i=!0:a instanceof s0&&(i=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){const t=this.renderer.getSize(new Oe);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;const i=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(i,s),this.renderTarget2.setSize(i,s);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(i,s)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}class a0 extends Bn{constructor(e,t,i=null,s=null,r=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=i,this.clearColor=s,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new Ne}render(e,t,i){const s=e.autoClear;e.autoClear=!1;let r,a;this.overrideMaterial!==null&&(a=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(r=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:i),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=a),e.autoClear=s}}const qs={defines:{PERSPECTIVE_CAMERA:1,SAMPLES:16,NORMAL_VECTOR_TYPE:1,SCREEN_SPACE_RADIUS:0,SCREEN_SPACE_RADIUS_SCALE:100,SCENE_CLIP_BOX:0},uniforms:{tNormal:{value:null},tDepth:{value:null},tNoise:{value:null},resolution:{value:new Oe},cameraNear:{value:null},cameraFar:{value:null},cameraProjectionMatrix:{value:new Je},cameraProjectionMatrixInverse:{value:new Je},cameraWorldMatrix:{value:new Je},radius:{value:.25},distanceExponent:{value:1},thickness:{value:1},distanceFallOff:{value:1},scale:{value:1},sceneBoxMin:{value:new W(-1,-1,-1)},sceneBoxMax:{value:new W(1,1,1)}},vertexShader:`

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
		}`},Ys={defines:{PERSPECTIVE_CAMERA:1},uniforms:{tDepth:{value:null},cameraNear:{value:null},cameraFar:{value:null}},vertexShader:`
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

		}`},Yr={uniforms:{tDiffuse:{value:null},intensity:{value:1}},vertexShader:`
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
		}`};function o0(n=5){const e=Math.floor(n)%2===0?Math.floor(n)+1:Math.floor(n),t=l0(e),i=t.length,s=new Uint8Array(i*4);for(let a=0;a<i;++a){const o=t[a],c=2*Math.PI*o/i,l=new W(Math.cos(c),Math.sin(c),0).normalize();s[a*4]=(l.x*.5+.5)*255,s[a*4+1]=(l.y*.5+.5)*255,s[a*4+2]=127,s[a*4+3]=255}const r=new Dn(s,e,e);return r.wrapS=rn,r.wrapT=rn,r.needsUpdate=!0,r}function l0(n){const e=Math.floor(n)%2===0?Math.floor(n)+1:Math.floor(n),t=e*e,i=Array(t).fill(0);let s=Math.floor(e/2),r=e-1;for(let a=1;a<=t;){if(s===-1&&r===e?(r=e-2,s=0):(r===e&&(r=0),s<0&&(s=e-1)),i[s*e+r]!==0){r-=2,s++;continue}else i[s*e+r]=a++;r++,s--}return i}const Ks={defines:{SAMPLES:16,SAMPLE_VECTORS:Nc(16,2,1),NORMAL_VECTOR_TYPE:1},uniforms:{tDiffuse:{value:null},tNormal:{value:null},tDepth:{value:null},tNoise:{value:null},resolution:{value:new Oe},cameraProjectionMatrixInverse:{value:new Je},lumaPhi:{value:5},depthPhi:{value:5},normalPhi:{value:5},radius:{value:4},index:{value:0}},vertexShader:`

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
		}`};function Nc(n,e,t){const i=c0(n,e,t);let s="vec3[SAMPLES](";for(let r=0;r<n;r++){const a=i[r];s+=`vec3(${a.x}, ${a.y}, ${a.z})${r<n-1?",":")"}`}return s}function c0(n,e,t){const i=[];for(let s=0;s<n;s++){const r=2*Math.PI*e*s/n,a=Math.pow(s/(n-1),t);i.push(new W(Math.cos(r),Math.sin(r),a))}return i}class d0{constructor(e=Math){this.grad3=[[1,1,0],[-1,1,0],[1,-1,0],[-1,-1,0],[1,0,1],[-1,0,1],[1,0,-1],[-1,0,-1],[0,1,1],[0,-1,1],[0,1,-1],[0,-1,-1]],this.grad4=[[0,1,1,1],[0,1,1,-1],[0,1,-1,1],[0,1,-1,-1],[0,-1,1,1],[0,-1,1,-1],[0,-1,-1,1],[0,-1,-1,-1],[1,0,1,1],[1,0,1,-1],[1,0,-1,1],[1,0,-1,-1],[-1,0,1,1],[-1,0,1,-1],[-1,0,-1,1],[-1,0,-1,-1],[1,1,0,1],[1,1,0,-1],[1,-1,0,1],[1,-1,0,-1],[-1,1,0,1],[-1,1,0,-1],[-1,-1,0,1],[-1,-1,0,-1],[1,1,1,0],[1,1,-1,0],[1,-1,1,0],[1,-1,-1,0],[-1,1,1,0],[-1,1,-1,0],[-1,-1,1,0],[-1,-1,-1,0]],this.p=[];for(let t=0;t<256;t++)this.p[t]=Math.floor(e.random()*256);this.perm=[];for(let t=0;t<512;t++)this.perm[t]=this.p[t&255];this.simplex=[[0,1,2,3],[0,1,3,2],[0,0,0,0],[0,2,3,1],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,2,3,0],[0,2,1,3],[0,0,0,0],[0,3,1,2],[0,3,2,1],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,3,2,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,2,0,3],[0,0,0,0],[1,3,0,2],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,3,0,1],[2,3,1,0],[1,0,2,3],[1,0,3,2],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,0,3,1],[0,0,0,0],[2,1,3,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,0,1,3],[0,0,0,0],[0,0,0,0],[0,0,0,0],[3,0,1,2],[3,0,2,1],[0,0,0,0],[3,1,2,0],[2,1,0,3],[0,0,0,0],[0,0,0,0],[0,0,0,0],[3,1,0,2],[0,0,0,0],[3,2,0,1],[3,2,1,0]]}noise(e,t){let i,s,r;const a=.5*(Math.sqrt(3)-1),o=(e+t)*a,c=Math.floor(e+o),l=Math.floor(t+o),d=(3-Math.sqrt(3))/6,f=(c+l)*d,h=c-f,u=l-f,m=e-h,M=t-u;let g,p;m>M?(g=1,p=0):(g=0,p=1);const S=m-g+d,T=M-p+d,x=m-1+2*d,R=M-1+2*d,w=c&255,v=l&255,b=this.perm[w+this.perm[v]]%12,L=this.perm[w+g+this.perm[v+p]]%12,C=this.perm[w+1+this.perm[v+1]]%12;let D=.5-m*m-M*M;D<0?i=0:(D*=D,i=D*D*this._dot(this.grad3[b],m,M));let F=.5-S*S-T*T;F<0?s=0:(F*=F,s=F*F*this._dot(this.grad3[L],S,T));let U=.5-x*x-R*R;return U<0?r=0:(U*=U,r=U*U*this._dot(this.grad3[C],x,R)),70*(i+s+r)}noise3d(e,t,i){let s,r,a,o;const l=(e+t+i)*.3333333333333333,d=Math.floor(e+l),f=Math.floor(t+l),h=Math.floor(i+l),u=1/6,m=(d+f+h)*u,M=d-m,g=f-m,p=h-m,S=e-M,T=t-g,x=i-p;let R,w,v,b,L,C;S>=T?T>=x?(R=1,w=0,v=0,b=1,L=1,C=0):S>=x?(R=1,w=0,v=0,b=1,L=0,C=1):(R=0,w=0,v=1,b=1,L=0,C=1):T<x?(R=0,w=0,v=1,b=0,L=1,C=1):S<x?(R=0,w=1,v=0,b=0,L=1,C=1):(R=0,w=1,v=0,b=1,L=1,C=0);const D=S-R+u,F=T-w+u,U=x-v+u,E=S-b+2*u,I=T-L+2*u,B=x-C+2*u,z=S-1+3*u,J=T-1+3*u,P=x-1+3*u,O=d&255,V=f&255,te=h&255,ue=this.perm[O+this.perm[V+this.perm[te]]]%12,H=this.perm[O+R+this.perm[V+w+this.perm[te+v]]]%12,se=this.perm[O+b+this.perm[V+L+this.perm[te+C]]]%12,fe=this.perm[O+1+this.perm[V+1+this.perm[te+1]]]%12;let Me=.6-S*S-T*T-x*x;Me<0?s=0:(Me*=Me,s=Me*Me*this._dot3(this.grad3[ue],S,T,x));let ce=.6-D*D-F*F-U*U;ce<0?r=0:(ce*=ce,r=ce*ce*this._dot3(this.grad3[H],D,F,U));let Ee=.6-E*E-I*I-B*B;Ee<0?a=0:(Ee*=Ee,a=Ee*Ee*this._dot3(this.grad3[se],E,I,B));let Ye=.6-z*z-J*J-P*P;return Ye<0?o=0:(Ye*=Ye,o=Ye*Ye*this._dot3(this.grad3[fe],z,J,P)),32*(s+r+a+o)}noise4d(e,t,i,s){const r=this.grad4,a=this.simplex,o=this.perm,c=(Math.sqrt(5)-1)/4,l=(5-Math.sqrt(5))/20;let d,f,h,u,m;const M=(e+t+i+s)*c,g=Math.floor(e+M),p=Math.floor(t+M),S=Math.floor(i+M),T=Math.floor(s+M),x=(g+p+S+T)*l,R=g-x,w=p-x,v=S-x,b=T-x,L=e-R,C=t-w,D=i-v,F=s-b,U=L>C?32:0,E=L>D?16:0,I=C>D?8:0,B=L>F?4:0,z=C>F?2:0,J=D>F?1:0,P=U+E+I+B+z+J,O=a[P][0]>=3?1:0,V=a[P][1]>=3?1:0,te=a[P][2]>=3?1:0,ue=a[P][3]>=3?1:0,H=a[P][0]>=2?1:0,se=a[P][1]>=2?1:0,fe=a[P][2]>=2?1:0,Me=a[P][3]>=2?1:0,ce=a[P][0]>=1?1:0,Ee=a[P][1]>=1?1:0,Ye=a[P][2]>=1?1:0,Ae=a[P][3]>=1?1:0,ke=L-O+l,oe=C-V+l,be=D-te+l,Ge=F-ue+l,Ie=L-H+2*l,it=C-se+2*l,Ze=D-fe+2*l,gt=F-Me+2*l,nt=L-ce+3*l,ht=C-Ee+3*l,ft=D-Ye+3*l,Be=F-Ae+3*l,G=L-1+4*l,Xe=C-1+4*l,ze=D-1+4*l,ve=F-1+4*l,ie=g&255,Ke=p&255,_e=S&255,we=T&255,A=o[ie+o[Ke+o[_e+o[we]]]]%32,_=o[ie+O+o[Ke+V+o[_e+te+o[we+ue]]]]%32,X=o[ie+H+o[Ke+se+o[_e+fe+o[we+Me]]]]%32,ne=o[ie+ce+o[Ke+Ee+o[_e+Ye+o[we+Ae]]]]%32,Q=o[ie+1+o[Ke+1+o[_e+1+o[we+1]]]]%32;let re=.6-L*L-C*C-D*D-F*F;re<0?d=0:(re*=re,d=re*re*this._dot4(r[A],L,C,D,F));let le=.6-ke*ke-oe*oe-be*be-Ge*Ge;le<0?f=0:(le*=le,f=le*le*this._dot4(r[_],ke,oe,be,Ge));let Z=.6-Ie*Ie-it*it-Ze*Ze-gt*gt;Z<0?h=0:(Z*=Z,h=Z*Z*this._dot4(r[X],Ie,it,Ze,gt));let j=.6-nt*nt-ht*ht-ft*ft-Be*Be;j<0?u=0:(j*=j,u=j*j*this._dot4(r[ne],nt,ht,ft,Be));let de=.6-G*G-Xe*Xe-ze*ze-ve*ve;return de<0?m=0:(de*=de,m=de*de*this._dot4(r[Q],G,Xe,ze,ve)),27*(d+f+h+u+m)}_dot(e,t,i){return e[0]*t+e[1]*i}_dot3(e,t,i,s){return e[0]*t+e[1]*i+e[2]*s}_dot4(e,t,i,s,r){return e[0]*t+e[1]*i+e[2]*s+e[3]*r}}class oi extends Bn{constructor(e,t,i=512,s=512,r,a,o){super(),this.width=i,this.height=s,this.clear=!0,this.camera=t,this.scene=e,this.output=0,this._renderGBuffer=!0,this._visibilityCache=[],this.blendIntensity=1,this.pdRings=2,this.pdRadiusExponent=2,this.pdSamples=16,this.gtaoNoiseTexture=o0(),this.pdNoiseTexture=this._generateNoise(),this.gtaoRenderTarget=new Kt(this.width,this.height,{type:Ft,depthBuffer:!1}),this.pdRenderTarget=this.gtaoRenderTarget.clone(),this.gtaoMaterial=new Yt({defines:Object.assign({},qs.defines),uniforms:Vi.clone(qs.uniforms),vertexShader:qs.vertexShader,fragmentShader:qs.fragmentShader,blending:zt,depthTest:!1,depthWrite:!1}),this.gtaoMaterial.defines.PERSPECTIVE_CAMERA=this.camera.isPerspectiveCamera?1:0,this.gtaoMaterial.uniforms.tNoise.value=this.gtaoNoiseTexture,this.gtaoMaterial.uniforms.resolution.value.set(this.width,this.height),this.gtaoMaterial.uniforms.cameraNear.value=this.camera.near,this.gtaoMaterial.uniforms.cameraFar.value=this.camera.far,this.normalMaterial=new Th,this.normalMaterial.blending=zt,this.pdMaterial=new Yt({defines:Object.assign({},Ks.defines),uniforms:Vi.clone(Ks.uniforms),vertexShader:Ks.vertexShader,fragmentShader:Ks.fragmentShader,depthTest:!1,depthWrite:!1}),this.pdMaterial.uniforms.tDiffuse.value=this.gtaoRenderTarget.texture,this.pdMaterial.uniforms.tNoise.value=this.pdNoiseTexture,this.pdMaterial.uniforms.resolution.value.set(this.width,this.height),this.pdMaterial.uniforms.lumaPhi.value=10,this.pdMaterial.uniforms.depthPhi.value=2,this.pdMaterial.uniforms.normalPhi.value=3,this.pdMaterial.uniforms.radius.value=8,this.depthRenderMaterial=new Yt({defines:Object.assign({},Ys.defines),uniforms:Vi.clone(Ys.uniforms),vertexShader:Ys.vertexShader,fragmentShader:Ys.fragmentShader,blending:zt}),this.depthRenderMaterial.uniforms.cameraNear.value=this.camera.near,this.depthRenderMaterial.uniforms.cameraFar.value=this.camera.far,this.copyMaterial=new Yt({uniforms:Vi.clone(sr.uniforms),vertexShader:sr.vertexShader,fragmentShader:sr.fragmentShader,transparent:!0,depthTest:!1,depthWrite:!1,blendSrc:Jr,blendDst:Jn,blendEquation:vi,blendSrcAlpha:jr,blendDstAlpha:Jn,blendEquationAlpha:vi}),this.blendMaterial=new Yt({uniforms:Vi.clone(Yr.uniforms),vertexShader:Yr.vertexShader,fragmentShader:Yr.fragmentShader,transparent:!0,depthTest:!1,depthWrite:!1,blending:ql,blendSrc:Jr,blendDst:Jn,blendEquation:vi,blendSrcAlpha:jr,blendDstAlpha:Jn,blendEquationAlpha:vi}),this._fsQuad=new fo(null),this._originalClearColor=new Ne,this.setGBuffer(r?r.depthTexture:void 0,r?r.normalTexture:void 0),a!==void 0&&this.updateGtaoMaterial(a),o!==void 0&&this.updatePdMaterial(o)}setSize(e,t){this.width=e,this.height=t,this.gtaoRenderTarget.setSize(e,t),this.normalRenderTarget&&this.normalRenderTarget.setSize(e,t),this.pdRenderTarget.setSize(e,t),this.gtaoMaterial.uniforms.resolution.value.set(e,t),this.gtaoMaterial.uniforms.cameraProjectionMatrix.value.copy(this.camera.projectionMatrix),this.gtaoMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse),this.pdMaterial.uniforms.resolution.value.set(e,t),this.pdMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse)}dispose(){this.gtaoNoiseTexture.dispose(),this.pdNoiseTexture.dispose(),this.normalRenderTarget&&this.normalRenderTarget.dispose(),this.gtaoRenderTarget.dispose(),this.pdRenderTarget.dispose(),this.normalMaterial.dispose(),this.pdMaterial.dispose(),this.copyMaterial.dispose(),this.depthRenderMaterial.dispose(),this._fsQuad.dispose()}get gtaoMap(){return this.pdRenderTarget.texture}setGBuffer(e,t){if(e!==void 0)this.depthTexture=e,this.normalTexture=t,this._renderGBuffer=!1;else{if(this.normalRenderTarget===void 0){const s=new ln;s.format=Ci,s.type=an,this.normalRenderTarget=new Kt(this.width,this.height,{minFilter:wt,magFilter:wt,type:Ft,depthTexture:s})}this.depthTexture=this.normalRenderTarget.depthTexture,this.normalTexture=this.normalRenderTarget.texture,this._renderGBuffer=!0}const i=this.normalTexture?1:0;this.gtaoMaterial.defines.NORMAL_VECTOR_TYPE=i,this.gtaoMaterial.needsUpdate=!0,this.gtaoMaterial.uniforms.tNormal.value=this.normalTexture,this.gtaoMaterial.uniforms.tDepth.value=this.depthTexture,this.pdMaterial.defines.NORMAL_VECTOR_TYPE=i,this.pdMaterial.needsUpdate=!0,this.pdMaterial.uniforms.tNormal.value=this.normalTexture,this.pdMaterial.uniforms.tDepth.value=this.depthTexture,this.depthRenderMaterial.uniforms.tDepth.value=this.depthTexture}setSceneClipBox(e){e?(this.gtaoMaterial.needsUpdate=this.gtaoMaterial.defines.SCENE_CLIP_BOX!==1,this.gtaoMaterial.defines.SCENE_CLIP_BOX=1,this.gtaoMaterial.uniforms.sceneBoxMin.value.copy(e.min),this.gtaoMaterial.uniforms.sceneBoxMax.value.copy(e.max)):(this.gtaoMaterial.needsUpdate=this.gtaoMaterial.defines.SCENE_CLIP_BOX===0,this.gtaoMaterial.defines.SCENE_CLIP_BOX=0)}updateGtaoMaterial(e){e.radius!==void 0&&(this.gtaoMaterial.uniforms.radius.value=e.radius),e.distanceExponent!==void 0&&(this.gtaoMaterial.uniforms.distanceExponent.value=e.distanceExponent),e.thickness!==void 0&&(this.gtaoMaterial.uniforms.thickness.value=e.thickness),e.distanceFallOff!==void 0&&(this.gtaoMaterial.uniforms.distanceFallOff.value=e.distanceFallOff,this.gtaoMaterial.needsUpdate=!0),e.scale!==void 0&&(this.gtaoMaterial.uniforms.scale.value=e.scale),e.samples!==void 0&&e.samples!==this.gtaoMaterial.defines.SAMPLES&&(this.gtaoMaterial.defines.SAMPLES=e.samples,this.gtaoMaterial.needsUpdate=!0),e.screenSpaceRadius!==void 0&&(e.screenSpaceRadius?1:0)!==this.gtaoMaterial.defines.SCREEN_SPACE_RADIUS&&(this.gtaoMaterial.defines.SCREEN_SPACE_RADIUS=e.screenSpaceRadius?1:0,this.gtaoMaterial.needsUpdate=!0)}updatePdMaterial(e){let t=!1;e.lumaPhi!==void 0&&(this.pdMaterial.uniforms.lumaPhi.value=e.lumaPhi),e.depthPhi!==void 0&&(this.pdMaterial.uniforms.depthPhi.value=e.depthPhi),e.normalPhi!==void 0&&(this.pdMaterial.uniforms.normalPhi.value=e.normalPhi),e.radius!==void 0&&e.radius!==this.radius&&(this.pdMaterial.uniforms.radius.value=e.radius),e.radiusExponent!==void 0&&e.radiusExponent!==this.pdRadiusExponent&&(this.pdRadiusExponent=e.radiusExponent,t=!0),e.rings!==void 0&&e.rings!==this.pdRings&&(this.pdRings=e.rings,t=!0),e.samples!==void 0&&e.samples!==this.pdSamples&&(this.pdSamples=e.samples,t=!0),t&&(this.pdMaterial.defines.SAMPLES=this.pdSamples,this.pdMaterial.defines.SAMPLE_VECTORS=Nc(this.pdSamples,this.pdRings,this.pdRadiusExponent),this.pdMaterial.needsUpdate=!0)}render(e,t,i){switch(this._renderGBuffer&&(this._overrideVisibility(),this._renderOverride(e,this.normalMaterial,this.normalRenderTarget,7829503,1),this._restoreVisibility()),this.gtaoMaterial.uniforms.cameraNear.value=this.camera.near,this.gtaoMaterial.uniforms.cameraFar.value=this.camera.far,this.gtaoMaterial.uniforms.cameraProjectionMatrix.value.copy(this.camera.projectionMatrix),this.gtaoMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse),this.gtaoMaterial.uniforms.cameraWorldMatrix.value.copy(this.camera.matrixWorld),this._renderPass(e,this.gtaoMaterial,this.gtaoRenderTarget,16777215,1),this.pdMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse),this._renderPass(e,this.pdMaterial,this.pdRenderTarget,16777215,1),this.output){case oi.OUTPUT.Off:break;case oi.OUTPUT.Diffuse:this.copyMaterial.uniforms.tDiffuse.value=i.texture,this.copyMaterial.blending=zt,this._renderPass(e,this.copyMaterial,this.renderToScreen?null:t);break;case oi.OUTPUT.AO:this.copyMaterial.uniforms.tDiffuse.value=this.gtaoRenderTarget.texture,this.copyMaterial.blending=zt,this._renderPass(e,this.copyMaterial,this.renderToScreen?null:t);break;case oi.OUTPUT.Denoise:this.copyMaterial.uniforms.tDiffuse.value=this.pdRenderTarget.texture,this.copyMaterial.blending=zt,this._renderPass(e,this.copyMaterial,this.renderToScreen?null:t);break;case oi.OUTPUT.Depth:this.depthRenderMaterial.uniforms.cameraNear.value=this.camera.near,this.depthRenderMaterial.uniforms.cameraFar.value=this.camera.far,this._renderPass(e,this.depthRenderMaterial,this.renderToScreen?null:t);break;case oi.OUTPUT.Normal:this.copyMaterial.uniforms.tDiffuse.value=this.normalTexture||null,this.copyMaterial.blending=zt,this._renderPass(e,this.copyMaterial,this.renderToScreen?null:t);break;case oi.OUTPUT.Default:this.copyMaterial.uniforms.tDiffuse.value=i.texture,this.copyMaterial.blending=zt,this._renderPass(e,this.copyMaterial,this.renderToScreen?null:t),this.blendMaterial.uniforms.intensity.value=this.blendIntensity,this.blendMaterial.uniforms.tDiffuse.value=this.pdRenderTarget.texture,this._renderPass(e,this.blendMaterial,this.renderToScreen?null:t);break;default:console.warn("THREE.GTAOPass: Unknown output type.")}}_renderPass(e,t,i,s,r){e.getClearColor(this._originalClearColor);const a=e.getClearAlpha(),o=e.autoClear;e.setRenderTarget(i),e.autoClear=!1,s!=null&&(e.setClearColor(s),e.setClearAlpha(r||0),e.clear()),this._fsQuad.material=t,this._fsQuad.render(e),e.autoClear=o,e.setClearColor(this._originalClearColor),e.setClearAlpha(a)}_renderOverride(e,t,i,s,r){e.getClearColor(this._originalClearColor);const a=e.getClearAlpha(),o=e.autoClear;e.setRenderTarget(i),e.autoClear=!1,s=t.clearColor||s,r=t.clearAlpha||r,s!=null&&(e.setClearColor(s),e.setClearAlpha(r||0),e.clear()),this.scene.overrideMaterial=t,e.render(this.scene,this.camera),this.scene.overrideMaterial=null,e.autoClear=o,e.setClearColor(this._originalClearColor),e.setClearAlpha(a)}_overrideVisibility(){const e=this.scene,t=this._visibilityCache;e.traverse(function(i){(i.isPoints||i.isLine||i.isLine2)&&i.visible&&(i.visible=!1,t.push(i))})}_restoreVisibility(){const e=this._visibilityCache;for(let t=0;t<e.length;t++)e[t].visible=!0;e.length=0}_generateNoise(e=64){const t=new d0,i=e*e*4,s=new Uint8Array(i);for(let a=0;a<e;a++)for(let o=0;o<e;o++){const c=a,l=o;s[(a*e+o)*4]=(t.noise(c,l)*.5+.5)*255,s[(a*e+o)*4+1]=(t.noise(c+e,l)*.5+.5)*255,s[(a*e+o)*4+2]=(t.noise(c,l+e)*.5+.5)*255,s[(a*e+o)*4+3]=(t.noise(c+e,l+e)*.5+.5)*255}const r=new Dn(s,e,e,di,qt);return r.wrapS=rn,r.wrapT=rn,r.needsUpdate=!0,r}}oi.OUTPUT={Off:-1,Default:0,Diffuse:1,Depth:2,Normal:3,AO:4,Denoise:5};const Zs={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};class h0 extends Bn{constructor(){super(),this.isOutputPass=!0,this.uniforms=Vi.clone(Zs.uniforms),this.material=new Mc({name:Zs.name,uniforms:this.uniforms,vertexShader:Zs.vertexShader,fragmentShader:Zs.fragmentShader}),this._fsQuad=new fo(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,i){this.uniforms.tDiffuse.value=i.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},tt.getTransfer(this._outputColorSpace)===dt&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===za?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===Va?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===Ha?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===Wa?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===qa?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===fr?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===Xa&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}const An={pla:{label:"Standard PLA",group:"pla",roughness:.42,metalness:0,clearcoat:0,clearcoatRoughness:.35,ior:1.46,envMapIntensity:.38,sheen:0,sheenRoughness:.5,tdScale:1},matte_pla:{label:"Matte PLA",group:"pla",roughness:.84,metalness:0,clearcoat:0,clearcoatRoughness:.8,ior:1.45,envMapIntensity:.3,sheen:.08,sheenRoughness:.82,tdScale:.45},silk_pla:{label:"Silk PLA",group:"pla",roughness:.2,metalness:.48,clearcoat:.35,clearcoatRoughness:.12,ior:1.52,envMapIntensity:.85,sheen:0,sheenRoughness:.3,tdScale:.65},translucent_pla:{label:"Translucent PLA",group:"pla",roughness:.32,metalness:0,clearcoat:.08,clearcoatRoughness:.18,ior:1.47,envMapIntensity:.42,sheen:0,sheenRoughness:.5,tdScale:2},petg:{label:"PETG",group:"engineering",roughness:.18,metalness:0,clearcoat:.55,clearcoatRoughness:.08,ior:1.57,envMapIntensity:.62,sheen:0,sheenRoughness:.2,tdScale:1.35},abs:{label:"ABS",group:"engineering",roughness:.52,metalness:0,clearcoat:.05,clearcoatRoughness:.35,ior:1.54,envMapIntensity:.36,sheen:.04,sheenRoughness:.6,tdScale:.7},asa:{label:"ASA",group:"engineering",roughness:.68,metalness:0,clearcoat:0,clearcoatRoughness:.65,ior:1.54,envMapIntensity:.32,sheen:.06,sheenRoughness:.72,tdScale:.55},tpu:{label:"TPU 95A",group:"engineering",roughness:.3,metalness:0,clearcoat:.28,clearcoatRoughness:.18,ior:1.5,envMapIntensity:.46,sheen:.12,sheenRoughness:.42,tdScale:1.1},pa_nylon:{label:"PA (Nylon)",group:"engineering",roughness:.64,metalness:0,clearcoat:.04,clearcoatRoughness:.5,ior:1.53,envMapIntensity:.34,sheen:.15,sheenRoughness:.65,tdScale:.85},pc:{label:"PC",group:"engineering",roughness:.22,metalness:0,clearcoat:.45,clearcoatRoughness:.12,ior:1.585,envMapIntensity:.58,sheen:0,sheenRoughness:.25,tdScale:1.25},cf_filled:{label:"CF-Filled",group:"composite",roughness:.88,metalness:.08,clearcoat:0,clearcoatRoughness:.85,ior:1.5,envMapIntensity:.28,sheen:.18,sheenRoughness:.72,tdScale:.15},wood_pla:{label:"Wood PLA",group:"composite",roughness:.92,metalness:0,clearcoat:0,clearcoatRoughness:.9,ior:1.48,envMapIntensity:.24,sheen:.1,sheenRoughness:.85,tdScale:.25}};function Uc(n){let e=n.r,t=n.g,i=n.b;const s=.2126*e+.7152*t+.0722*i;if(s<.012)if(s>1e-5){const r=.012/s;e*=r,t*=r,i*=r}else e=.012,t=.012,i=.012;else if(s>.85){const r=.85/s;e*=r,t*=r,i*=r}return[Math.max(1e-6,Math.min(.85,e)),Math.max(1e-6,Math.min(.85,t)),Math.max(1e-6,Math.min(.85,i))]}function Ll(n){const e=new Ne;return n.map(t=>{e.set(t||"#CCCCCC");const[i,s,r]=Uc(e),a=.2126*i+.7152*s+.0722*r;return a<.06?.5:a<.25?1.4:a<.55?2:2.8})}function $s(n,e,t=1){if(e==="off")return n.map(()=>0);if(e==="normal_pla")return n.map(s=>+Math.max(.1,Math.min(8,s*t)).toFixed(2));const i=Math.max(t,1)*2;return n.map(s=>+Math.max(.4,Math.min(8,s*i)).toFixed(2))}function Dl(n,e,t=1){const i=n>.001&&t>.001?n*t:0;if(i<=0)return{ratio:0,nEff:1,kBase:0};const s=i/Math.max(e,.01),r=Math.min(3,Math.max(1,1+2*(1-Math.exp(-s/10)))),a=.48*(1-Math.exp(-s/6));return{ratio:s,nEff:r,kBase:a}}function u0(){const n=[[.5,0,.5],[.34,.48,.98],[-.34,.48,.98],[-.5,0,.5],[-.34,-.48,.02],[.34,-.48,.02]],e=n.length,t=[],i=[],s=[],r=[],a=n.map(([c,l])=>{const d=l*1.15,f=Math.hypot(c,d)||1;return[c/f,d/f,0]});for(let c=0;c<e;c++){const[l,d,f]=n[c],[h,u,m]=a[c];t.push(l,d,.5),i.push(h,u,m),s.push(1,f),t.push(l,d,-.5),i.push(h,u,m),s.push(0,f)}for(let c=0;c<e;c++){const l=(c+1)%e,d=c*2,f=c*2+1,h=l*2,u=l*2+1;r.push(d,f,u),r.push(d,u,h)}const o=new ti;return o.setAttribute("position",new Mt(t,3)),o.setAttribute("normal",new Mt(i,3)),o.setAttribute("uv",new Mt(s,2)),o.setIndex(r),o.computeBoundingSphere(),o}function Oc(n,e){const t=An[n],i=new wh({color:new Ne("#ffffff"),roughness:t.roughness,metalness:t.metalness,clearcoat:t.clearcoat,clearcoatRoughness:t.clearcoatRoughness,ior:t.ior,envMapIntensity:t.envMapIntensity,sheen:t.sheen,sheenRoughness:t.sheenRoughness,sheenColor:new Ne("#ffffff"),transparent:!1,depthWrite:!0,transmission:0,emissive:new Ne(0),emissiveIntensity:0});return i.customProgramCacheKey=()=>"fdm-physical-pbr-v7",i.onBeforeCompile=s=>{s.uniforms.uFlowGlossStrength=e.uFlowGlossStrength,s.uniforms.uGrooveAoStrength=e.uGrooveAoStrength,s.uniforms.uCavityBounceStrength=e.uCavityBounceStrength,s.uniforms.uTdCouplingScale=e.uTdCouplingScale,s.uniforms.uEnableZSeam=e.uEnableZSeam,s.uniforms.uFocalLenPx=e.uFocalLenPx,s.vertexShader=s.vertexShader.replace("#include <common>",`#include <common>
        attribute vec4 aFlowSeam;
        attribute vec3 aColorUp;
        attribute vec3 aColorDown;
        attribute vec3 aMacroColor;
        attribute float aFilamentTd;
        uniform float uEnableZSeam;
        uniform float uFocalLenPx;
        varying float vFlowNorm;
        varying float vBeadV;
        varying float vLayersPerPx;
        varying float vLayerHeight;
        varying float vFilamentTd;
        varying vec3 vColorUp;
        varying vec3 vColorDown;
        varying vec3 vMacroColor;`).replace("#include <beginnormal_vertex>",`#include <beginnormal_vertex>
        #ifdef USE_INSTANCING
          vec4 fdmCenterMv = modelViewMatrix * instanceMatrix * vec4(0.0, 0.0, 0.0, 1.0);
        #else
          vec4 fdmCenterMv = modelViewMatrix * vec4(0.0, 0.0, 0.0, 1.0);
        #endif
        float fdmViewDist = max(1.0, -fdmCenterMv.z);
        float fdmMmPerPx = fdmViewDist / max(uFocalLenPx, 1.0);
        vLayerHeight = max(aFlowSeam.w, 0.01);
        vLayersPerPx = fdmMmPerPx / max(vLayerHeight, 0.04);
        vFilamentTd = aFilamentTd;
        vColorUp = aColorUp;
        vColorDown = aColorDown;
        vMacroColor = aMacroColor;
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
        }`),s.fragmentShader=s.fragmentShader.replace("#include <common>",`#include <common>
        uniform float uFlowGlossStrength;
        uniform float uGrooveAoStrength;
        uniform float uCavityBounceStrength;
        uniform float uTdCouplingScale;
        varying float vFlowNorm;
        varying float vBeadV;
        varying float vLayersPerPx;
        varying float vLayerHeight;
        varying float vFilamentTd;
        varying vec3 vColorUp;
        varying vec3 vColorDown;
        varying vec3 vMacroColor;`).replace("#include <color_fragment>",`#include <color_fragment>
        vec3 fdmSelf = max(diffuseColor.rgb, vec3(1e-6));
        vec3 fdmUp = max(vColorUp, vec3(1e-6));
        vec3 fdmDown = max(vColorDown, vec3(1e-6));

        float fdmVSigned = clamp(vBeadV * 2.0 - 1.0, -1.0, 1.0);
        float fdmAbsV = abs(fdmVSigned);
        float fdmMacroBlend = smoothstep(0.16, 0.68, vLayersPerPx);

        vec3 fdmBaseAlbedo;
        if (fdmMacroBlend >= 0.995) {
          // Far/macro fast path: bypass exp() and 12 pow() calls
          fdmBaseAlbedo = max(vMacroColor, vec3(1e-6));
        } else {
          float fdmEffTd = max(0.0, vFilamentTd * uTdCouplingScale);
          float fdmTdRatio = fdmEffTd / max(vLayerHeight, 0.01);
          float fdmHasTd = step(0.001, fdmTdRatio);
          vec3 fdmDiffUp = fdmSelf - fdmUp;
          vec3 fdmDiffDown = fdmSelf - fdmDown;
          float fdmDiffSq = dot(fdmDiffUp, fdmDiffUp) + dot(fdmDiffDown, fdmDiffDown);

          vec3 fdmCoupled;
          if (fdmHasTd < 0.5 || fdmDiffSq < 1e-6) {
            // TD disabled or homogeneous neighborhood fast path
            fdmCoupled = fdmSelf;
          } else {
            // Calibrated against prusa3d/prusa-fdm-mixer holdout-set (Median dE00 = 7.75)
            float fdmNEff = clamp(1.0 + 2.0 * (1.0 - exp(-fdmTdRatio / 10.0)), 1.0, 3.0);
            float fdmKBase = 0.48 * (1.0 - exp(-fdmTdRatio / 6.0));
            float fdmSeamProx = smoothstep(0.15, 1.0, fdmAbsV);
            float fdmKTotal = clamp(fdmKBase + (1.0 - fdmKBase) * 0.32 * fdmSeamProx, 0.0, 0.72);
            float fdmUpBias = 0.5 + 0.42 * fdmVSigned;
            float fdmWUp = fdmKTotal * fdmUpBias;
            float fdmWDown = fdmKTotal * (1.0 - fdmUpBias);
            float fdmWSelf = max(0.0, 1.0 - fdmWUp - fdmWDown);

            float fdmInvN = 1.0 / fdmNEff;
            vec3 fdmYnSum = fdmWSelf * pow(fdmSelf, vec3(fdmInvN))
                          + fdmWUp * pow(fdmUp, vec3(fdmInvN))
                          + fdmWDown * pow(fdmDown, vec3(fdmInvN));
            fdmCoupled = pow(max(fdmYnSum, vec3(1e-6)), vec3(fdmNEff));

            float fdmLocalDiff = (length(fdmDiffUp) * fdmWUp + length(fdmDiffDown) * fdmWDown) / max(fdmKTotal, 1e-4);
            float fdmContrastFactor = clamp(fdmLocalDiff * 1.15, 0.0, 1.0);
            float fdmTdNorm = clamp((fdmNEff - 1.0) / 1.5, 0.0, 1.0);
            float fdmContrastDarken = 1.0 - 0.1983 * fdmTdNorm * fdmContrastFactor;
            fdmCoupled *= fdmContrastDarken;
          }
          fdmBaseAlbedo = mix(fdmCoupled, max(vMacroColor, vec3(1e-6)), fdmMacroBlend);
        }

        float fdmGrooveCurve = smoothstep(0.28, 1.0, fdmAbsV);
        float fdmGrooveLocal = fdmGrooveCurve * fdmGrooveCurve;
        float fdmEffGroove = mix(fdmGrooveLocal, 0.2601, fdmMacroBlend);
        float fdmAoStrength = clamp(uGrooveAoStrength, 0.0, 1.5);
        float fdmAoDarken = clamp(1.0 - fdmAoStrength * 0.42 * fdmEffGroove, 0.32, 1.0);

        vec3 fdmDirNeighbor = fdmVSigned >= 0.0 ? fdmUp : fdmDown;
        vec3 fdmAvgNeighbor = 0.5 * (fdmUp + fdmDown);
        vec3 fdmCavityNeighbor = mix(fdmDirNeighbor, fdmAvgNeighbor, fdmMacroBlend);
        float fdmOcclusion = 1.0 - fdmAoDarken;
        vec3 fdmBounce = (fdmBaseAlbedo * fdmCavityNeighbor)
                       * (fdmOcclusion * clamp(uCavityBounceStrength, 0.0, 1.5) * 1.1333);

        diffuseColor.rgb = fdmBaseAlbedo * fdmAoDarken + fdmBounce;`).replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
        float fdmRVSigned = clamp(vBeadV * 2.0 - 1.0, -1.0, 1.0);
        float fdmRCurve = smoothstep(0.28, 1.0, abs(fdmRVSigned));
        float fdmRGroove = fdmRCurve * fdmRCurve;
        float fdmRMacroBlend = smoothstep(0.16, 0.68, vLayersPerPx);
        roughnessFactor = clamp(
          roughnessFactor + (vFlowNorm - 0.5) * 0.26 * uFlowGlossStrength
                          + 0.18 * fdmRGroove * clamp(uGrooveAoStrength, 0.0, 1.5) * (1.0 - fdmRMacroBlend),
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
        #endif`)},i}function ss(n,e,t){const i=An[e],s=n.clearcoat>0,r=n.sheen>0,a=i.clearcoat>0,o=i.sheen>0;n.transparent=!1,n.depthWrite=!0,n.transmission=0,n.emissive.setHex(0),n.emissiveIntensity=0,n.roughness=i.roughness,n.metalness=i.metalness,n.clearcoat=i.clearcoat,n.clearcoatRoughness=i.clearcoatRoughness,n.ior=i.ior,n.envMapIntensity=i.envMapIntensity,n.sheen=i.sheen,n.sheenRoughness=i.sheenRoughness,(s!==a||r!==o)&&(n.needsUpdate=!0)}const _t=65535;function Fl(n,e){const t=n.length;if(t===0)return-1;if(t===1||e<=n[0])return 0;if(e>=n[t-1])return t-1;let i=0,s=t-1;for(;i+1<s;){const r=i+s>>>1;n[r]<=e?i=r:s=r}return Math.abs(e-n[i])<=Math.abs(n[s]-e)?i:s}function f0(n,e){const{positions:t,colorIndices:i,flags:s,segmentCount:r,bounds:a,defaultLineWidth:o}=n,c=[];for(let F=0;F<r;F++){if(s[F]!==1&&s[F]!==2)continue;const U=F*6;c.push((t[U+2]+t[U+5])*.5)}c.sort((F,U)=>F-U);const l=[];if(c.length>0){let F=c[0],U=c[0],E=1;for(let I=1;I<c.length;I++){const B=c[I];B-F<=.015?(U+=B,E++):(l.push(U/E),F=B,U=B,E=1)}l.push(U/E)}const d=new Float32Array(l),f=new Int32Array(r);f.fill(-1);const h=Math.max(.45,o*1.25),u=Math.max(1,Math.ceil((a.maxX-a.minX)/h)+2),m=Math.max(1,Math.ceil((a.maxY-a.minY)/h)+2),M=u*m,g=a.minX,p=a.minY;let S=Math.max(4096,Math.floor(n.outerCount*2)),T=0,x=new Float32Array(S),R=new Float32Array(S),w=new Uint16Array(S),v=new Uint32Array(S),b=new Int32Array(S);const L=()=>{if(T<S)return;const F=Math.floor(S*1.6),U=new Float32Array(F);U.set(x),x=U;const E=new Float32Array(F);E.set(R),R=E;const I=new Uint16Array(F);I.set(w),w=I;const B=new Uint32Array(F);B.set(v),v=B;const z=new Int32Array(F);z.set(b),b=z,S=F},C=new Map,D=h*.75;for(let F=0;F<r;F++){if(s[F]!==1&&s[F]!==2)continue;const U=F*6,E=t[U],I=t[U+1],B=t[U+2],z=t[U+3],J=t[U+4],P=t[U+5],O=(B+P)*.5,V=Fl(d,O);if(f[F]=V,V<0)continue;const te=Math.abs(P-B)<=.015,ue=Math.hypot(z-E,J-I),H=Math.max(1,Math.min(48,Math.ceil(ue/D))),se=i[F]%e;for(let fe=0;fe<=H;fe++){const Me=fe/H,ce=E+(z-E)*Me,Ee=I+(J-I)*Me,Ye=B+(P-B)*Me,Ae=Math.max(0,Math.min(u-1,Math.floor((ce-g)/h))),ke=Math.max(0,Math.min(m-1,Math.floor((Ee-p)/h))),be=(te?V:Fl(d,Ye))*M+ke*u+Ae;L();const Ge=T++;x[Ge]=ce,R[Ge]=Ee,w[Ge]=se,v[Ge]=F;const Ie=C.get(be);b[Ge]=Ie===void 0?-1:Ie,C.set(be,Ge)}}return{cellXY:h,levelZs:d,segZSlot:f,gridW:u,gridH:m,minX:g,minY:p,cellHead:C,sampleX:x.slice(0,T),sampleY:R.slice(0,T),sampleColor:w.slice(0,T),sampleSegIdx:v.slice(0,T),sampleNext:b.slice(0,T)}}function Zn(n,e,t,i,s,r){const{cellXY:a,gridW:o,gridH:c,minX:l,minY:d,cellHead:f,sampleX:h,sampleY:u,sampleColor:m,sampleSegIdx:M,sampleNext:g}=n,p=o*c,S=i*p,T=Math.max(0,Math.min(o-1,Math.floor((e-l)/a))),x=Math.max(0,Math.min(c-1,Math.floor((t-d)/a))),R=Math.max(0,T-1),w=Math.min(o-1,T+1),v=Math.max(0,x-1),b=Math.min(c-1,x+1);let L=s,C=-1;for(let D=v;D<=b;D++){const F=S+D*o;for(let U=R;U<=w;U++){let E=f.get(F+U);if(E!==void 0)for(;E!==-1;){const I=h[E]-e,B=u[E]-t,z=I*I+B*B;z<=L&&(L=z,C=E),E=g[E]}}}return C===-1?(r.color=_t,r.segIdx=-1,!1):(r.color=m[C],r.segIdx=M[C],r.x=h[C],r.y=u[C],r.dist=Math.sqrt(L),!0)}function p0(n,e,t){const i=f0(n,e),{positions:s,dimensions:r,colorIndices:a,flags:o,backingColorIndices:c}=n,{levelZs:l,segZSlot:d}=i,f=l.length,h={color:_t,segIdx:-1,x:0,y:0,dist:0},u=new Float32Array(e),m=new Uint16Array(e),M=new Uint16Array(4),g=new Float32Array(4);for(const p of t){const S=p.mesh.count,T=p.visibleSegIndices,{upColorIdx:x,downColorIdx:R,macroColorIds:w,macroWeights:v,macroAvgH:b}=p;for(let L=0;L<S;L++){const C=T[L],D=a[C]%e,F=o[C],U=Math.max(.04,r[C*2+1]||n.defaultLayerHeight),E=d[C],I=L*4;if(F!==1&&F!==2||E<0||f===0){x[L]=_t,R[L]=_t,w[I]=D,w[I+1]=_t,w[I+2]=_t,w[I+3]=_t,v[I]=1,v[I+1]=0,v[I+2]=0,v[I+3]=0,b[L]=U;continue}const B=C*6,z=r[C*2],J=Math.max(z,n.defaultLineWidth,.2),P=(s[B]+s[B+3])*.5,O=(s[B+1]+s[B+4])*.5,V=l[E],te=1.35*J,ue=te*te,H=Math.max(.35,2.2*U);let se=_t,fe=_t;if(F===1){for(let ve=E+1;ve<f&&!(l[ve]-V>H);ve++)if(Zn(i,P,O,ve,ue,h)){se=h.color;break}for(let ve=E-1;ve>=0&&!(V-l[ve]>H);ve--)if(Zn(i,P,O,ve,ue,h)){fe=h.color;break}}else{for(let ie=E-1;ie>=0&&!(V-l[ie]>H);ie--)if(Zn(i,P,O,ie,ue,h)){fe=h.color;break}const ve=c[C];fe===_t&&ve!==_t&&(fe=ve%e)}if(x[L]=se,R[L]=fe,e<=1){w[I]=D,w[I+1]=_t,w[I+2]=_t,w[I+3]=_t,v[I]=1,v[I+1]=0,v[I+2]=0,v[I+3]=0,b[L]=U;continue}const Me=1.45*J,ce=Me*Me,Ee=1/(J*J),Ye=Math.max(.45,4.5*U),Ae=Math.max(.24,3*U),ke=1/(2*Ae*Ae);let oe=0;const be=U*.85;u[D]=be,m[oe++]=D;let Ge=be,Ie=be*U,it=1,Ze=P,gt=O,nt=0;for(let ve=E+1;ve<f&&it<64;ve++){const ie=l[ve]-V;if(ie>Ye)break;if(!Zn(i,Ze,gt,ve,ce,h)||h.segIdx<0){if(nt++,nt>1)break;continue}nt=0,Ze=h.x,gt=h.y;const Ke=h.segIdx,_e=Math.max(.04,r[Ke*2+1]||U),we=h.color%e,A=_e*Math.exp(-ie*ie*ke)*Math.exp(-(h.dist*h.dist)*Ee);A>0&&(u[we]===0&&(m[oe++]=we),u[we]+=A,Ge+=A,Ie+=A*_e),it++}let ht=P,ft=O,Be=0;for(let ve=E-1;ve>=0&&it<64;ve--){const ie=V-l[ve];if(ie>Ye)break;if(!Zn(i,ht,ft,ve,ce,h)||h.segIdx<0){if(Be++,Be>1)break;continue}Be=0,ht=h.x,ft=h.y;const Ke=h.segIdx,_e=Math.max(.04,r[Ke*2+1]||U),we=h.color%e,A=_e*Math.exp(-ie*ie*ke)*Math.exp(-(h.dist*h.dist)*Ee);A>0&&(u[we]===0&&(m[oe++]=we),u[we]+=A,Ge+=A,Ie+=A*_e),it++}b[L]=Ge>1e-8?Ie/Ge:U,M.fill(_t),g.fill(0);const G=Math.min(4,oe);for(let ve=0;ve<oe;ve++){const ie=m[ve],Ke=u[ie];u[ie]=0;for(let _e=0;_e<4;_e++)if(Ke>g[_e]){for(let we=3;we>_e;we--)g[we]=g[we-1],M[we]=M[we-1];g[_e]=Ke,M[_e]=ie;break}}let Xe=0;for(let ve=0;ve<G;ve++)Xe+=g[ve];const ze=Xe>1e-8?1/Xe:1;for(let ve=0;ve<4;ve++)ve<G&&M[ve]!==_t&&g[ve]>0?(w[I+ve]=M[ve],v[I+ve]=g[ve]*ze):(w[I+ve]=_t,v[I+ve]=0)}}}function Bc(n,e,t=1){const i=performance.now(),{data:s,colorCount:r,baseLinearColors:a,entries:o}=n,{dimensions:c,colorIndices:l,flags:d,backingColorIndices:f}=s,h=t>.001;for(const u of o){const m=u.mesh.instanceColor,M=u.mesh.geometry.getAttribute("aColorUp"),g=u.mesh.geometry.getAttribute("aColorDown"),p=u.mesh.geometry.getAttribute("aMacroColor"),S=u.mesh.geometry.getAttribute("aFilamentTd");if(!m||!M||!g||!p||!S)continue;const T=m.array,x=M.array,R=g.array,w=p.array,v=S.array,b=u.mesh.count,L=u.visibleSegIndices,{upColorIdx:C,downColorIdx:D,macroColorIds:F,macroWeights:U,macroAvgH:E}=u;for(let I=0;I<b;I++){const B=L[I],z=l[B]%r,J=Math.max(0,e[z]??0),P=z*3;let O=a[P],V=a[P+1],te=a[P+2];const ue=d[B];if(ue===1||ue===2){const Be=f[B];if(J>.005&&h&&Be!==_t&&Be%r!==z){const G=B*2,Xe=c[G],ze=Math.max(.04,c[G+1]||s.defaultLayerHeight),ve=Math.max(Xe,s.defaultLineWidth,.2),ie=J*t,Ke=4.605*(ve*1.2)/Math.max(ie,.05),_e=.25*Math.exp(-Ke);if(_e>.005){const we=Be%r*3,A=a[we],_=a[we+1],X=a[we+2],{nEff:ne}=Dl(J,ze,t),Q=1/ne;O=Math.pow(Math.max(1e-6,(1-_e)*Math.pow(Math.max(1e-6,O),Q)+_e*Math.pow(Math.max(1e-6,A),Q)),ne),V=Math.pow(Math.max(1e-6,(1-_e)*Math.pow(Math.max(1e-6,V),Q)+_e*Math.pow(Math.max(1e-6,_),Q)),ne),te=Math.pow(Math.max(1e-6,(1-_e)*Math.pow(Math.max(1e-6,te),Q)+_e*Math.pow(Math.max(1e-6,X),Q)),ne)}}}const H=I*3;T[H]=O,T[H+1]=V,T[H+2]=te,v[I]=J;const se=C[I];if(se!==_t&&se<r){const Be=se*3;x[H]=a[Be],x[H+1]=a[Be+1],x[H+2]=a[Be+2]}else x[H]=O,x[H+1]=V,x[H+2]=te;const fe=D[I];if(fe!==_t&&fe<r){const Be=fe*3;R[H]=a[Be],R[H+1]=a[Be+1],R[H+2]=a[Be+2]}else R[H]=O,R[H+1]=V,R[H+2]=te;const Me=I*4;if(F[Me+1]===_t){w[H]=O,w[H+1]=V,w[H+2]=te;continue}let Ee=0,Ye=0,Ae=0,ke=0;for(let Be=0;Be<4;Be++){const G=F[Me+Be];if(G===_t)break;const Xe=U[Me+Be];if(Ee+=Xe*Math.max(0,e[G]??0),G===z)Ye+=Xe*O,Ae+=Xe*V,ke+=Xe*te;else{const ze=G*3;Ye+=Xe*a[ze],Ae+=Xe*a[ze+1],ke+=Xe*a[ze+2]}}const{nEff:oe}=Dl(Ee,E[I],t);if(oe<=1.001){w[H]=Ye,w[H+1]=Ae,w[H+2]=ke;continue}const be=1/oe;let Ge=0,Ie=0,it=0,Ze=0;for(let Be=0;Be<4;Be++){const G=F[Me+Be];if(G===_t)break;const Xe=U[Me+Be];let ze,ve,ie;if(G===z)ze=O,ve=V,ie=te;else{const Ke=G*3;ze=a[Ke],ve=a[Ke+1],ie=a[Ke+2]}Ge+=Xe*Math.pow(Math.max(1e-6,ze),be),Ie+=Xe*Math.pow(Math.max(1e-6,ve),be),it+=Xe*Math.pow(Math.max(1e-6,ie),be),Ze+=Xe*(Math.abs(ze-Ye)+Math.abs(ve-Ae)+Math.abs(ie-ke))}let gt=Math.pow(Math.max(1e-6,Ge),oe),nt=Math.pow(Math.max(1e-6,Ie),oe),ht=Math.pow(Math.max(1e-6,it),oe);const ft=Ze/1.5;if(ft>.001){const Be=Math.min(1,ft*1.6),Xe=1-.1983*Math.min(1,(oe-1)/1.5)*Be;gt*=Xe,nt*=Xe,ht*=Xe}w[H]=gt,w[H+1]=nt,w[H+2]=ht}m.needsUpdate=!0,M.needsUpdate=!0,g.needsUpdate=!0,p.needsUpdate=!0,S.needsUpdate=!0}return+(performance.now()-i).toFixed(1)}function Kr(n,e){let t=n*374761393+e*668265263|0;return t=(t^t>>>13)*1274126177|0,((t^t>>>16)>>>0)/4294967295*2-1}function Gc(n,e,t,i,s,r,a,o,c,l){const d=performance.now(),f=new nn;f.name="GcodeModelGroup";const{positions:h,dimensions:u,colorIndices:m,flags:M,flowRates:g,seamFlags:p,layerIndices:S,flowStats:T,segmentCount:x,filamentColors:R,bounds:w}=n,v=Math.max(1,R.length),b=l?.preserveWorldOrigin===!0,L=new Uint32Array(v);let C=0;for(let oe=0;oe<x;oe++){if(!t&&M[oe]!==1&&M[oe]!==2)continue;const be=m[oe]%v;L[be]++,C++}const D=b?0:(w.minX+w.maxX)*.5,F=b?0:(w.minY+w.maxY)*.5,U=b?0:Number.isFinite(w.minBottomZ)?w.minBottomZ:0,E=Math.max(0,w.maxX-w.minX),I=Math.max(0,w.maxZ-U),B=Math.max(0,w.maxY-w.minY),z=[],J=[],P=new Array(v).fill(null),O=new Array(v).fill(null),V=new Array(v).fill(null),te=new Uint32Array(v),ue=new Float32Array(v*3),H=new Ne;for(let oe=0;oe<v;oe++){H.set(R[oe]??"#CCCCCC");const[be,Ge,Ie]=Uc(H);ue[oe*3]=be,ue[oe*3+1]=Ge,ue[oe*3+2]=Ie}let se=l?.sharedMaterial??null;for(let oe=0;oe<v;oe++){if(L[oe]===0)continue;se||(se=Oc(i,c),ss(se,i),z.push(se));const be=e.clone(),Ge=new Float32Array(L[oe]*4);be.setAttribute("aFlowSeam",new ki(Ge,4)),be.setAttribute("aColorUp",new ki(new Float32Array(L[oe]*3),3)),be.setAttribute("aColorDown",new ki(new Float32Array(L[oe]*3),3)),be.setAttribute("aMacroColor",new ki(new Float32Array(L[oe]*3),3)),be.setAttribute("aFilamentTd",new ki(new Float32Array(L[oe]),1)),J.push(be);const Ie=new so(be,se,L[oe]);Ie.instanceColor=new ki(new Float32Array(L[oe]*3),3),Ie.castShadow=!0,Ie.receiveShadow=!0,Ie.frustumCulled=!1,Ie.name=`Filament_${oe}`,P[oe]=Ie,O[oe]=new Uint32Array(L[oe]),V[oe]=Ge,f.add(Ie)}const fe=Math.max(.5,T.maxFlow-T.minFlow);for(let oe=0;oe<x;oe++){if(!t&&M[oe]!==1&&M[oe]!==2)continue;const be=m[oe]%v,Ge=P[be],Ie=O[be],it=V[be];if(!Ge||!Ie||!it)continue;const Ze=oe*6,gt=oe*2;let nt=u[gt];const ht=u[gt+1];let ft=0,Be=0;if(o){const ii=S[oe];ft=Kr(ii,1)*.008,Be=Kr(ii,2)*.008,nt*=1+Kr(ii,3)*.025}const G=h[Ze]-D+ft,Xe=h[Ze+2]-ht*.5-U,ze=-(h[Ze+1]-F)+Be,ve=h[Ze+3]-D+ft,ie=h[Ze+5]-ht*.5-U,Ke=-(h[Ze+4]-F)+Be,_e=ve-G,we=ie-Xe,A=Ke-ze,_=Math.hypot(_e,we,A);if(_<1e-4)continue;const X=1/_,ne=_e*X,Q=we*X,re=A*X;let le,Z,j;if(Math.abs(Q)>.99){const gs=-re,Gn=Q,hn=1/(Math.hypot(0,gs,Gn)||1);le=0*hn,Z=gs*hn,j=Gn*hn}else{const ii=1/(Math.hypot(re,ne)||1);le=re*ii,Z=0,j=-ne*ii}const de=Q*j-re*Z,N=re*le-ne*j,ee=ne*Z-Q*le,$=_+Math.min(nt*.45,_*.42),me=(G+ve)*.5,he=(Xe+ie)*.5,pe=(ze+Ke)*.5,Le=te[be]++;Ie[Le]=oe;const qe=Wt.clamp((g[oe]-T.minFlow)/fe,0,1),ae=p[oe],Fe=Math.min(1,1.4/Math.max(_,.5)),He=(ae&1)!==0?Fe:0,xe=(ae&2)!==0?Fe:0,rt=Le*4;it[rt]=qe,it[rt+1]=He,it[rt+2]=xe,it[rt+3]=ht;const st=Ge.instanceMatrix.array,mt=Le*16,dn=ht*1.06;st[mt+0]=le*nt,st[mt+1]=Z*nt,st[mt+2]=j*nt,st[mt+3]=0,st[mt+4]=de*dn,st[mt+5]=N*dn,st[mt+6]=ee*dn,st[mt+7]=0,st[mt+8]=ne*$,st[mt+9]=Q*$,st[mt+10]=re*$,st[mt+11]=0,st[mt+12]=me,st[mt+13]=he,st[mt+14]=pe,st[mt+15]=1}const Me=[];let ce=0;for(let oe=0;oe<v;oe++){const be=P[oe],Ge=O[oe];if(!be||!Ge)continue;const Ie=te[oe];ce+=Ie,be.count=Ie,be.instanceMatrix.needsUpdate=!0;const it=be.geometry.getAttribute("aFlowSeam");it&&(it.needsUpdate=!0),be.computeBoundingSphere(),Me.push({mesh:be,colorIndex:oe,visibleSegIndices:Ge,upColorIdx:new Uint16Array(Ie),downColorIdx:new Uint16Array(Ie),macroColorIds:new Uint16Array(Ie*4),macroWeights:new Float32Array(Ie*4),macroAvgH:new Float32Array(Ie)})}C=ce,p0(n,v,Me);const Ee={data:n,colorCount:v,baseLinearColors:ue,entries:Me};Bc(Ee,r,a);const Ye=e.index?e.index.count/3:12,Ae=C*Ye,ke=+(performance.now()-d).toFixed(1);return{group:f,materials:z,clonedGeometries:J,tdCache:Ee,visibleSegments:C,triangleCount:Ae,buildTimeMs:ke,sizeXMm:E,sizeYMm:I,sizeZMm:B}}function m0(n,e,t,i,s,r,a,o,c){const l=performance.now(),d=new nn;d.name="AssembledModelRoot";const f=new nn;f.name="AssembledParts",d.add(f);const h=Oc(i,c);ss(h,i);const u=[],m=[];let M=0,g=0,p=1/0,S=-1/0,T=1/0,x=-1/0,R=1/0,w=-1/0;const v=new W;for(const L of n){const C=Gc(L.data,e,t,i,s,r,a,o,c,{preserveWorldOrigin:!0,sharedMaterial:h}),D=C.group;D.matrixAutoUpdate=!1,D.matrix.copy(L.threeMatrix),D.updateMatrixWorld(!0),f.add(D);for(const J of C.clonedGeometries)u.push(J);m.push(C.tdCache),M+=C.visibleSegments,g+=C.triangleCount;const F=L.data.bounds,U=F.maxZ,E=Number.isFinite(F.minBottomZ)?F.minBottomZ:F.minZ,I=[F.minX,F.maxX],B=[E,U],z=[-F.maxY,-F.minY];for(let J=0;J<2;J++)for(let P=0;P<2;P++)for(let O=0;O<2;O++)v.set(I[J],B[P],z[O]).applyMatrix4(L.threeMatrix),v.x<p&&(p=v.x),v.x>S&&(S=v.x),v.y<T&&(T=v.y),v.y>x&&(x=v.y),v.z<R&&(R=v.z),v.z>w&&(w=v.z)}Number.isFinite(p)||(p=S=T=x=R=w=0),f.position.set(-(p+S)*.5,-T,-(R+w)*.5),f.updateMatrixWorld(!0);const b=+(performance.now()-l).toFixed(1);return{group:d,materials:[h],clonedGeometries:u,tdCaches:m,visibleSegments:M,triangleCount:g,buildTimeMs:b,sizeXMm:Math.max(0,S-p),sizeYMm:Math.max(0,x-T),sizeZMm:Math.max(0,w-R)}}const g0={studio:"./hdri/studio.hdr",daylight:"./hdri/daylight.hdr",warm:"./hdri/warm.hdr"},v0={"30cm":300,"50cm":500,"1m":1e3};function _0(){const e=document.createElement("canvas");e.width=512,e.height=512;const t=e.getContext("2d"),i=t.createRadialGradient(512*.5,512*.5,20,512*.5,512*.5,512*.5);i.addColorStop(0,"#3d434f"),i.addColorStop(.55,"#2a2f38"),i.addColorStop(1,"#191d24"),t.fillStyle=i,t.fillRect(0,0,512,512);const s=t.getImageData(0,0,512,512),r=s.data;for(let o=0;o<r.length;o+=4){const c=(o*2654435761&255)/255-.5,l=Math.round(c*4);r[o]=Math.max(0,Math.min(255,r[o]+l)),r[o+1]=Math.max(0,Math.min(255,r[o+1]+l)),r[o+2]=Math.max(0,Math.min(255,r[o+2]+l))}t.putImageData(s,0,0);const a=new Mh(e);return a.colorSpace=Xt,a.needsUpdate=!0,a}class S0{container;renderer;scene;camera;controls;pmrem;hdrLoader=new Jg;baseBeadGeo;modelGroup=null;modelMaterials=[];clonedGeometries=[];tdCaches=[];fdmUniforms;tabletopMesh;tabletopMat;gridHelper;interactiveHemi;interactiveDir;keyLight;fillLight;roomEnvTex=null;hdriCache=new Map;hdriFallbackFlags=new Map;currentData=null;currentAssemblyParts=null;settings;modelBounds={sizeX:40,sizeY:40,sizeZ:40,radius:35};buildStats={visibleSegments:0,triangleCount:0,buildTimeMs:0};lastFrameMs=0;rafId=0;active=!0;disposed=!1;needsRender=!0;isInRenderFrame=!1;basePixelRatio=Math.min(window.devicePixelRatio||1,2);dprRestoreTimer=null;isInteractiveDpr=!1;prevCamPos=new W;prevCamQuat=new ui;resizeObserver;onStatsUpdate;onCameraChange;hdriLoadToken=0;camAnim=null;cancelCameraAnimation=()=>{this.camAnim=null};onControlsStart=()=>{this.cancelCameraAnimation(),this.enterInteractiveDpr()};onControlsEnd=()=>{this.scheduleRestoreDpr()};onControlsChange=()=>{this.isInRenderFrame||this.requestRender()};onCanvasWheel=()=>{this.enterInteractiveDpr(),this.scheduleRestoreDpr()};constructor(e,t,i){this.container=e,this.settings={...t},this.onStatsUpdate=i,this.fdmUniforms={uFlowGlossStrength:{value:t.flowGlossStrength},uGrooveAoStrength:{value:t.grooveAoStrength},uCavityBounceStrength:{value:t.cavityBounceStrength},uTdCouplingScale:{value:t.tdCouplingScale},uEnableZSeam:{value:t.enableZSeam?1:0},uFocalLenPx:{value:900}},this.renderer=new Og({antialias:!0,powerPreference:"high-performance",preserveDrawingBuffer:!1}),this.renderer.setPixelRatio(this.basePixelRatio),this.renderer.setSize(e.clientWidth||1280,e.clientHeight||720,!1),this.renderer.toneMapping=fr,this.renderer.toneMappingExposure=t.exposure,this.renderer.outputColorSpace=Xt,this.renderer.shadowMap.enabled=!0,this.renderer.shadowMap.type=es,this.renderer.shadowMap.autoUpdate=!1,this.renderer.shadowMap.needsUpdate=!0,this.renderer.domElement.style.width="100%",this.renderer.domElement.style.height="100%",this.renderer.domElement.style.display="block",e.appendChild(this.renderer.domElement),this.scene=new uc,this.scene.background=new Ne("#101319");const s=(e.clientWidth||1280)/Math.max(1,e.clientHeight||720);this.camera=new Qt(38,s,.5,4e3),this.camera.position.set(78,64,88),this.controls=new Gg(this.camera,this.renderer.domElement),this.controls.enableDamping=!0,this.controls.dampingFactor=.07,this.controls.minDistance=8,this.controls.maxDistance=2e3,this.controls.minPolarAngle=.015,this.controls.maxPolarAngle=Math.PI-.015,this.controls.target.set(0,20,0),this.controls.addEventListener("start",this.onControlsStart),this.controls.addEventListener("end",this.onControlsEnd),this.controls.addEventListener("change",this.onControlsChange),this.renderer.domElement.addEventListener("wheel",this.onCanvasWheel,{passive:!0}),this.controls.update(),this.pmrem=new ps(this.renderer),this.pmrem.compileEquirectangularShader(),this.baseBeadGeo=u0();const r=new ao(650,72);r.rotateX(-Math.PI/2);const a=_0();this.tabletopMat=new ur({map:a,roughness:.9,metalness:.04,envMapIntensity:.32}),this.tabletopMesh=new Lt(r,this.tabletopMat),this.tabletopMesh.position.y=-.02,this.tabletopMesh.receiveShadow=!0,this.scene.add(this.tabletopMesh),this.gridHelper=new zh(260,26,"#3b4454","#232833"),this.gridHelper.position.y=0,this.scene.add(this.gridHelper),this.interactiveHemi=new Ih("#ececec","#262626",.16),this.interactiveDir=new Hr("#ffffff",1.2),this.interactiveDir.position.set(85,130,75),this.scene.add(this.interactiveHemi,this.interactiveDir),this.keyLight=new Hr("#ffffff",1.85),this.keyLight.castShadow=!0,this.keyLight.shadow.mapSize.set(2048,2048),this.keyLight.shadow.radius=2,this.keyLight.shadow.bias=-3e-4,this.keyLight.shadow.normalBias=.025,this.scene.add(this.keyLight,this.keyLight.target),this.fillLight=new Hr("#ffffff",.12),this.fillLight.position.set(-70,50,-60),this.scene.add(this.fillLight);const o=new Qg;this.roomEnvTex=this.pmrem.fromScene(o,.04).texture,o.dispose(),this.applyLightingMode(),this.updateKeyLightTransform(),this.resizeObserver=new ResizeObserver(()=>this.handleResize()),this.resizeObserver.observe(e),this.invalidateShadowMap()}clearDprRestoreTimer(){this.dprRestoreTimer!==null&&(window.clearTimeout(this.dprRestoreTimer),this.dprRestoreTimer=null)}setRendererDpr(e){const t=this.container.clientWidth||1280,i=this.container.clientHeight||720;Math.abs(this.renderer.getPixelRatio()-e)>.01&&(this.renderer.setPixelRatio(e),this.renderer.setSize(t,i,!1))}enterInteractiveDpr(){if(this.disposed)return;this.clearDprRestoreTimer();const e=this.lastFrameMs>32?Math.min(.75,this.basePixelRatio):Math.min(1,this.basePixelRatio);this.isInteractiveDpr=e<this.basePixelRatio-.01,this.setRendererDpr(e),this.requestRender()}scheduleRestoreDpr(){this.disposed||(this.clearDprRestoreTimer(),this.dprRestoreTimer=window.setTimeout(()=>{this.dprRestoreTimer=null,!this.disposed&&(this.isInteractiveDpr=!1,this.setRendererDpr(this.basePixelRatio),this.requestRender())},120))}requestRender(){this.disposed||(this.needsRender=!0,this.active&&this.rafId===0&&(this.rafId=requestAnimationFrame(this.renderFrame)))}invalidateShadowMap(){this.renderer.shadowMap.needsUpdate=!0,this.requestRender()}handleResize(){const e=this.container.clientWidth,t=this.container.clientHeight;e<=0||t<=0||(this.basePixelRatio=Math.min(window.devicePixelRatio||1,2),this.isInteractiveDpr||this.renderer.setPixelRatio(this.basePixelRatio),this.renderer.setSize(e,t,!1),this.camera.aspect=e/t,this.settings.viewingDistance!=="free"?this.applyViewingDistance(!1):this.camera.updateProjectionMatrix(),this.requestRender())}updateFocalLengthUniform(e){const t=Wt.degToRad(this.camera.fov);this.fdmUniforms.uFocalLenPx.value=Math.max(1,e)/(2*Math.tan(t*.5))}setCameraChangeListener(e){this.onCameraChange=e??void 0,this.onCameraChange&&!this.disposed&&this.onCameraChange(this.camera.quaternion)}animateCameraToDirection(e,t=250){if(this.disposed)return;const i=this.controls.target,s=this.camera.position.clone().sub(i),r=Math.max(8,s.length()),a=s.lengthSq()>1e-8?s.normalize():new W(0,0,1),o=e.clone();o.lengthSq()<1e-8?o.set(0,0,1):o.normalize(),Math.abs(o.y)>.999&&(o.z+=.002,o.normalize());const c=Wt.clamp(a.dot(o),-1,1);if(c>.9999){this.camAnim=null,this.camera.position.copy(i).addScaledVector(o,r),this.camera.lookAt(i),this.controls.update(),this.onCameraChange?.(this.camera.quaternion),this.requestRender();return}const l=new W().crossVectors(a,o);l.lengthSq()<1e-6?l.set(0,1,0):l.normalize();const d=Math.acos(c);this.camAnim={startTime:performance.now(),durationMs:Math.max(120,t),startDir:a,rotAxis:l,rotAngle:d,dist:r},this.requestRender()}stepCameraAnimation(e){if(!this.camAnim)return!1;const{startTime:t,durationMs:i,startDir:s,rotAxis:r,rotAngle:a,dist:o}=this.camAnim,c=Math.min(1,Math.max(0,(e-t)/i)),l=1-Math.pow(1-c,3),d=s.clone().applyAxisAngle(r,a*l).normalize();return this.camera.position.copy(this.controls.target).addScaledVector(d,o),this.camera.lookAt(this.controls.target),c>=1?(this.camAnim=null,this.controls.update(),!1):!0}renderFrame=()=>{if(this.rafId=0,this.disposed||!this.active)return;this.isInRenderFrame=!0;const e=performance.now();let t=!1,i=!1;try{this.prevCamPos.copy(this.camera.position),this.prevCamQuat.copy(this.camera.quaternion),t=this.stepCameraAnimation(e),t||this.controls.update();const s=this.camera.position.distanceToSquared(this.prevCamPos),r=Math.abs(this.camera.quaternion.dot(this.prevCamQuat));i=s>1e-12||1-r>1e-12,(this.needsRender||t||i)&&(this.needsRender=!1,this.onCameraChange?.(this.camera.quaternion),this.updateFocalLengthUniform((this.container.clientHeight||720)*this.renderer.getPixelRatio()),this.renderer.render(this.scene,this.camera),this.lastFrameMs=+(performance.now()-e).toFixed(2))}finally{this.isInRenderFrame=!1}(this.needsRender||t||i)&&(this.rafId=requestAnimationFrame(this.renderFrame))};setActive(e){this.disposed||(this.active=e,e?(this.handleResize(),this.requestRender()):this.rafId!==0&&(cancelAnimationFrame(this.rafId),this.rafId=0))}clearModel(){this.disposeCurrentModel(),this.currentData=null,this.currentAssemblyParts=null,this.modelBounds={sizeX:40,sizeY:40,sizeZ:40,radius:35},this.buildStats={visibleSegments:0,triangleCount:0,buildTimeMs:0},this.tabletopMesh.scale.set(1,1,1),this.updateKeyLightTransform(),this.resetCamera(),this.invalidateShadowMap()}setParsedData(e){this.currentAssemblyParts=null,this.currentData=e,this.rebuildModel(!0)}setAssembledData(e){this.currentData=null,this.currentAssemblyParts=e,this.rebuildAssembledModel(!0)}updateSettings(e){const t=this.settings;this.settings={...this.settings,...e},this.fdmUniforms.uFlowGlossStrength.value=this.settings.flowGlossStrength,this.fdmUniforms.uGrooveAoStrength.value=this.settings.grooveAoStrength,this.fdmUniforms.uCavityBounceStrength.value=this.settings.cavityBounceStrength,this.fdmUniforms.uTdCouplingScale.value=this.settings.tdCouplingScale,this.fdmUniforms.uEnableZSeam.value=this.settings.enableZSeam?1:0,this.renderer.toneMappingExposure=this.settings.exposure;const i=t.showAllStructures!==this.settings.showAllStructures||t.enableMicroJitter!==this.settings.enableMicroJitter,s=t.tdMode!==this.settings.tdMode||t.filamentTds!==this.settings.filamentTds||t.tdCouplingScale!==this.settings.tdCouplingScale,r=t.materialPreset!==this.settings.materialPreset||t.liveRealisticPreview!==this.settings.liveRealisticPreview,a=t.hdriPreset!==this.settings.hdriPreset||t.hdriRotationDeg!==this.settings.hdriRotationDeg||t.showHdriBackground!==this.settings.showHdriBackground||t.liveRealisticPreview!==this.settings.liveRealisticPreview,o=t.keyLightAzimuthDeg!==this.settings.keyLightAzimuthDeg||t.keyLightElevationDeg!==this.settings.keyLightElevationDeg||t.hdriPreset!==this.settings.hdriPreset,c=t.viewingDistance!==this.settings.viewingDistance||t.ppi!==this.settings.ppi;if(i&&(this.currentData||this.currentAssemblyParts))this.currentAssemblyParts?this.rebuildAssembledModel(!1):this.rebuildModel(!1);else{if(s)for(const l of this.tdCaches)Bc(l,this.settings.filamentTds,this.settings.tdCouplingScale);if(r){this.settings.liveRealisticPreview;for(const l of this.modelMaterials)ss(l,this.settings.materialPreset)}}a&&this.applyLightingMode(),o&&this.updateKeyLightTransform(),c&&this.applyViewingDistance(!0),this.requestRender(),this.emitStats()}disposeCurrentModel(){if(this.modelGroup){this.scene.remove(this.modelGroup);for(const e of this.modelMaterials)e.dispose();for(const e of this.clonedGeometries)e.dispose();this.modelGroup.traverse(e=>{e instanceof so&&e.dispose()})}this.modelGroup=null,this.modelMaterials=[],this.clonedGeometries=[],this.tdCaches=[],this.currentAssemblyParts=null}rebuildModel(e){if(!this.currentData)return;this.disposeCurrentModel();const t=!this.settings.liveRealisticPreview,i=Gc(this.currentData,this.baseBeadGeo,this.settings.showAllStructures,this.settings.materialPreset,t,this.settings.filamentTds,this.settings.tdCouplingScale,this.settings.enableMicroJitter,this.fdmUniforms);this.modelGroup=i.group,this.modelMaterials=i.materials,this.clonedGeometries=i.clonedGeometries,this.tdCaches=[i.tdCache],this.scene.add(this.modelGroup);const s=Math.max(12,Math.hypot(i.sizeXMm*.5,i.sizeYMm*.5,i.sizeZMm*.5));this.modelBounds={sizeX:i.sizeXMm,sizeY:i.sizeYMm,sizeZ:i.sizeZMm,radius:s},this.buildStats={visibleSegments:i.visibleSegments,triangleCount:i.triangleCount,buildTimeMs:i.buildTimeMs};const r=Math.max(1,s/45);this.tabletopMesh.scale.set(r,1,r),this.updateKeyLightTransform(),e?this.resetCamera():this.settings.viewingDistance!=="free"&&this.applyViewingDistance(!1),this.invalidateShadowMap(),this.emitStats()}rebuildAssembledModel(e){const t=this.currentAssemblyParts;if(!t||t.length===0)return;this.disposeCurrentModel(),this.currentAssemblyParts=t;const i=!this.settings.liveRealisticPreview,s=m0(t,this.baseBeadGeo,this.settings.showAllStructures,this.settings.materialPreset,i,this.settings.filamentTds,this.settings.tdCouplingScale,this.settings.enableMicroJitter,this.fdmUniforms);this.modelGroup=s.group,this.modelMaterials=s.materials,this.clonedGeometries=s.clonedGeometries,this.tdCaches=s.tdCaches,this.scene.add(this.modelGroup);const r=Math.max(12,Math.hypot(s.sizeXMm*.5,s.sizeYMm*.5,s.sizeZMm*.5));this.modelBounds={sizeX:s.sizeXMm,sizeY:s.sizeYMm,sizeZ:s.sizeZMm,radius:r},this.buildStats={visibleSegments:s.visibleSegments,triangleCount:s.triangleCount,buildTimeMs:s.buildTimeMs};const a=Math.max(1,r/45);this.tabletopMesh.scale.set(a,1,a),this.updateKeyLightTransform(),e?this.resetCamera():this.settings.viewingDistance!=="free"&&this.applyViewingDistance(!1),this.invalidateShadowMap(),this.emitStats()}resetCamera(){this.camAnim=null;const e=this.modelBounds.sizeY*.5;if(this.controls.target.set(0,e,0),this.settings.viewingDistance==="free"){this.camera.fov=38,this.camera.updateProjectionMatrix();const t=Math.max(55,this.modelBounds.radius*2.55),i=new W(.68,.44,.78).normalize();this.camera.position.copy(this.controls.target).addScaledVector(i,t),this.controls.enableZoom=!0}else{const t=new W(.68,.42,.78).normalize();this.camera.position.copy(this.controls.target).addScaledVector(t,300),this.applyViewingDistance(!0)}this.controls.update(),this.onCameraChange?.(this.camera.quaternion),this.requestRender(),this.emitStats()}computeViewingTelemetry(){const e=Math.max(200,this.container.clientHeight||720),t=Math.max(60,Math.min(400,this.settings.ppi||110)),i=e*(25.4/t);if(this.settings.viewingDistance==="free"){const d=this.camera.position.distanceTo(this.controls.target),f=Wt.degToRad(this.camera.fov),h=2*d*Math.tan(f*.5),u=Math.min(100,this.modelBounds.sizeY/Math.max(1,h)*100);return{preset:"free",distanceMm:Math.round(d),fovDeg:+this.camera.fov.toFixed(1),screenHeightMm:+i.toFixed(0),apparentCoveragePct:+u.toFixed(1)}}const r=2*Math.atan(i/(2*500)),a=Wt.clamp(Wt.radToDeg(r),8,80),o=v0[this.settings.viewingDistance],c=2*o*Math.tan(Wt.degToRad(a)*.5),l=Math.min(100,this.modelBounds.sizeY/Math.max(1,c)*100);return{preset:this.settings.viewingDistance,distanceMm:o,fovDeg:+a.toFixed(1),screenHeightMm:+i.toFixed(0),apparentCoveragePct:+l.toFixed(1)}}applyViewingDistance(e){const t=this.computeViewingTelemetry();if(this.settings.viewingDistance==="free"){this.camera.fov=38,this.camera.updateProjectionMatrix(),this.controls.enableZoom=!0,this.controls.update();return}if(this.camera.fov=t.fovDeg,this.camera.updateProjectionMatrix(),this.controls.enableZoom=!1,e){const i=this.controls.target,s=this.camera.position.clone().sub(i);s.lengthSq()<1e-4&&s.set(.68,.42,.78),s.normalize(),this.camera.position.copy(i).addScaledVector(s,t.distanceMm),this.controls.update()}}updateKeyLightTransform(e){const t=Math.max(24,this.modelBounds.radius),i=this.modelBounds.sizeY*.5,s=Wt.degToRad(this.settings.keyLightAzimuthDeg),r=Wt.degToRad(Wt.clamp(this.settings.keyLightElevationDeg,8,80)),a=t*3.4,o=Math.cos(r),c=Math.cos(s)*o*a,l=Math.sin(r)*a+i,d=Math.sin(s)*o*a;this.keyLight.position.set(c,l,d),this.keyLight.target.position.set(0,i,0),this.keyLight.target.updateMatrixWorld();const f=t*1.65,h=this.keyLight.shadow.camera;h.left=-f,h.right=f,h.top=f,h.bottom=-f,h.near=Math.max(1,a-t*2.6),h.far=a+t*3,h.updateProjectionMatrix();const u=Math.max(this.modelBounds.sizeX,this.modelBounds.sizeY,this.modelBounds.sizeZ),m=this.currentData?.defaultLayerHeight??this.currentAssemblyParts?.[0]?.data.defaultLayerHeight??.2;this.keyLight.shadow.bias=-3e-4,this.keyLight.shadow.normalBias=Wt.clamp(Math.max(m*.22,u*3e-4),.015,.055),this.keyLight.shadow.radius=2;const M=e??this.settings.liveRealisticPreview;this.settings.hdriPreset==="studio"?(this.keyLight.color.set("#ffffff"),this.keyLight.intensity=1.85,this.fillLight.intensity=.12):this.settings.hdriPreset==="daylight"?(this.keyLight.color.set("#fff7e8"),this.keyLight.intensity=M?2:1.85,this.fillLight.intensity=M?.14:.12):(this.keyLight.color.set("#ffd9a8"),this.keyLight.intensity=M?1.9:1.85,this.fillLight.intensity=.12),this.invalidateShadowMap()}async ensureHdriLoaded(e){const t=this.hdriCache.get(e);if(t)return{texture:t,isFallback:this.hdriFallbackFlags.get(e)??!1};try{const i=await this.hdrLoader.loadAsync(g0[e]);i.mapping=Js;const s=this.pmrem.fromEquirectangular(i).texture;return i.dispose(),this.hdriCache.set(e,s),this.hdriFallbackFlags.set(e,!1),{texture:s,isFallback:!1}}catch(i){console.warn(`HDRI load failed for "${e}", falling back to RoomEnvironment:`,i);const s=this.roomEnvTex;return this.hdriCache.set(e,s),this.hdriFallbackFlags.set(e,!0),{texture:s,isFallback:!0}}}async applyLightingMode(e){const t=e??this.settings.liveRealisticPreview,i=++this.hdriLoadToken;if(!t){this.interactiveHemi.visible=!0,this.interactiveHemi.intensity=.16,this.interactiveDir.visible=!1,this.keyLight.visible=!0,this.fillLight.visible=!0,this.gridHelper.visible=!0,this.scene.environment=this.roomEnvTex,this.scene.environmentIntensity=.24,this.scene.background=new Ne("#101319"),this.scene.backgroundBlurriness=0,this.tabletopMat.envMapIntensity=.25,this.renderer.toneMappingExposure=this.settings.exposure,this.updateKeyLightTransform(!1);for(const o of this.modelMaterials)ss(o,this.settings.materialPreset);return this.invalidateShadowMap(),!1}const{texture:s,isFallback:r}=await this.ensureHdriLoaded(this.settings.hdriPreset);if(i!==this.hdriLoadToken&&e===void 0)return r;this.interactiveHemi.visible=!1,this.interactiveDir.visible=!1,this.keyLight.visible=!0,this.fillLight.visible=!0,this.gridHelper.visible=!1;const a=Wt.degToRad(this.settings.hdriRotationDeg);this.scene.environment=s,this.scene.environmentRotation.set(0,a,0),this.scene.environmentIntensity=r?.52*.75:.52,this.settings.showHdriBackground&&!r?(this.scene.background=s,this.scene.backgroundRotation.set(0,a,0),this.scene.backgroundBlurriness=.38,this.scene.backgroundIntensity=.72):(this.scene.background=new Ne(this.settings.hdriPreset==="warm"?"#14110f":"#0f1218"),this.scene.backgroundBlurriness=0),this.tabletopMat.envMapIntensity=.28,this.renderer.toneMappingExposure=this.settings.exposure,this.updateKeyLightTransform(!0);for(const o of this.modelMaterials)ss(o,this.settings.materialPreset);return this.invalidateShadowMap(),this.emitStats(),r}captureCanvasDataUrl(e,t,i,s=!1){const r=this.renderer.getContext(),a=Math.min(r.getParameter(r.MAX_RENDERBUFFER_SIZE)||4096,3840),o=Math.min(i,a/Math.max(e,t)),c=Math.max(2,Math.round(e*o)),l=Math.max(2,Math.round(t*o));this.renderer.setPixelRatio(1),this.renderer.setSize(c,l,!1),this.camera.aspect=c/l,this.camera.updateProjectionMatrix(),this.updateFocalLengthUniform(t);const d=document.createElement("canvas");d.width=e,d.height=t;const f=d.getContext("2d");f.imageSmoothingEnabled=!0,f.imageSmoothingQuality="high";const h=i>1?[[-.25,-.25],[.25,.25]]:[[0,0]];let u=!1;const m=()=>{if(s){let g=null,p=null,S=null,T=null,x=null;try{g=new Kt(c,l,{type:Ft,samples:4}),p=new r0(this.renderer,g),p.setPixelRatio(1),p.setSize(c,l),S=new a0(this.scene,this.camera),T=new oi(this.scene,this.camera,c,l),T.output=oi.OUTPUT.Default,T.blendIntensity=.5,T.updateGtaoMaterial({radius:Wt.clamp(this.modelBounds.radius*.14,2.2,8.5),distanceExponent:1.8,thickness:2.5,scale:1,samples:12,distanceFallOff:.85}),T.updatePdMaterial({lumaPhi:10,depthPhi:2,normalPhi:3,radius:4}),x=new h0,p.addPass(S),p.addPass(T),p.addPass(x),p.render(),u=!0}catch(R){console.warn("Single-frame GTAO failed, falling back to direct supersampled render:",R),this.renderer.setRenderTarget(null),this.renderer.render(this.scene,this.camera)}finally{T?.dispose(),x?.dispose(),S?.dispose(),p?.dispose(),g?.dispose(),this.renderer.setRenderTarget(null)}}else this.renderer.render(this.scene,this.camera)};try{for(let g=0;g<h.length;g++){g===0&&(this.renderer.shadowMap.needsUpdate=!0);const[p,S]=h[g];p!==0||S!==0?this.camera.setViewOffset(c,l,p,S,c,l):this.camera.clearViewOffset(),m(),f.globalAlpha=1/(g+1),f.drawImage(this.renderer.domElement,0,0,c,l,0,0,e,t)}}finally{f.globalAlpha=1,this.camera.clearViewOffset()}return{dataUrl:d.toDataURL("image/png"),ssW:c,ssH:l,usedGtao:u}}async renderSupersampledComparison(){const e=performance.now(),t=Math.max(640,this.container.clientWidth||1280),i=Math.max(400,this.container.clientHeight||720),s=Math.min(1920,t),r=Math.max(360,Math.round(s*(i/t)));this.clearDprRestoreTimer(),this.isInteractiveDpr=!1;const a=this.settings.liveRealisticPreview;try{this.settings.viewingDistance!=="free"&&this.applyViewingDistance(!0),await this.applyLightingMode(a);const o=this.captureCanvasDataUrl(s,r,1,!1),c=await this.applyLightingMode(!0);this.updateKeyLightTransform(!0);const l=this.captureCanvasDataUrl(s,r,2,this.settings.enableGtaoOnRender),d=+(performance.now()-e).toFixed(1),f=this.computeViewingTelemetry(),h=this.settings.tdMode==="off"?"":this.settings.filamentTds.map((u,m)=>`T${m}:${u.toFixed(1)}`).join(" ");return{beforeDataUrl:o.dataUrl,afterDataUrl:l.dataUrl,width:s,height:r,supersampleWidth:l.ssW,supersampleHeight:l.ssH,renderTimeMs:d,usedFallbackHdri:c,hdriPreset:this.settings.hdriPreset,materialPreset:this.settings.materialPreset,tdMode:this.settings.tdMode,tdSummary:h,usedGtao:l.usedGtao,viewing:f}}finally{this.renderer.setPixelRatio(this.basePixelRatio),this.renderer.setSize(t,i,!1),this.camera.aspect=t/i,this.camera.updateProjectionMatrix(),await this.applyLightingMode(a),this.invalidateShadowMap()}}emitStats(){if(!this.onStatsUpdate||!this.currentData&&!this.currentAssemblyParts)return;let e=this.currentData?.segmentCount??0,t=this.currentData?.parseTimeMs??0;if(!this.currentData&&this.currentAssemblyParts){e=0,t=0;for(const s of this.currentAssemblyParts)e+=s.data.segmentCount,t+=s.data.parseTimeMs;t=+t.toFixed(1)}const i=this.hdriFallbackFlags.get(this.settings.hdriPreset)??!1;this.onStatsUpdate({sizeXMm:+this.modelBounds.sizeX.toFixed(1),sizeYMm:+this.modelBounds.sizeY.toFixed(1),sizeZMm:+this.modelBounds.sizeZ.toFixed(1),totalSegments:e,visibleSegments:this.buildStats.visibleSegments,triangleCount:this.buildStats.triangleCount,parseTimeMs:t,buildTimeMs:this.buildStats.buildTimeMs,lastFrameMs:this.lastFrameMs,viewing:this.computeViewingTelemetry(),hdriFallbackActive:i})}dispose(){if(this.disposed)return;if(this.disposed=!0,this.active=!1,this.clearDprRestoreTimer(),this.rafId!==0&&(cancelAnimationFrame(this.rafId),this.rafId=0),this.resizeObserver.disconnect(),this.controls.removeEventListener("start",this.onControlsStart),this.controls.removeEventListener("end",this.onControlsEnd),this.controls.removeEventListener("change",this.onControlsChange),this.renderer.domElement.removeEventListener("wheel",this.onCanvasWheel),this.controls.dispose(),this.disposeCurrentModel(),this.baseBeadGeo.dispose(),this.tabletopMesh.geometry.dispose(),this.tabletopMat.map?.dispose(),this.tabletopMat.dispose(),this.gridHelper.geometry.dispose(),Array.isArray(this.gridHelper.material))for(const t of this.gridHelper.material)t.dispose();else this.gridHelper.material.dispose();this.keyLight.shadow.map?.dispose(),this.roomEnvTex?.dispose();for(const t of this.hdriCache.values())t!==this.roomEnvTex&&t.dispose();this.hdriCache.clear(),this.pmrem.dispose(),this.renderer.renderLists?.dispose(),this.renderer.dispose(),this.renderer.getContext()?.getExtension("WEBGL_lose_context")?.loseContext(),this.renderer.domElement.remove()}}function M0(){const n=[],r=Math.PI*.875*.875,o=Math.round(40/.2),c=125,l=125;let d=0,f=c,h=l,u=0;const m=(x,R,w,v=.44,b=3200)=>{const L=x-f,C=R-h,D=Math.hypot(L,C);if(w&&D>.002){const F=v*.2*D;d+=F/r,n.push(`G1 X${x.toFixed(3)} Y${R.toFixed(3)} E${d.toFixed(5)} F${b}`)}else!w&&D>.002&&n.push(`G0 X${x.toFixed(3)} Y${R.toFixed(3)} F9000`);f=x,h=R},M=(x,R,w=3200)=>{if(!(x.length<2)){m(x[0][0],x[0][1],!1,R,w);for(let v=1;v<x.length;v++)m(x[v][0],x[v][1],!0,R,w);m(x[0][0],x[0][1],!0,R,w)}},g=(x,R,w)=>{const v=[],b=Math.min(R,x*.9),L=x-b,C=[[L,L,0],[-L,L,Math.PI*.5],[-L,-L,Math.PI],[L,-L,Math.PI*1.5]];for(const[D,F,U]of C)for(let E=0;E<=w;E++){const I=U+E/w*(Math.PI*.5);v.push([c+D+Math.cos(I)*b,l+F+Math.sin(I)*b])}return v},p=(x,R,w,v,b,L)=>{const C=[];for(let D=0;D<v;D++){const F=D/v,U=b+F*Math.PI*2,E=Math.sin(U*w)*R,I=D===0||D===v-1?-L:0,B=x+E+I;C.push([c+Math.cos(U)*B,l+Math.sin(U)*B])}return C};n.push("; HEADER_BLOCK_START"),n.push("; generated by GRender Sample Generator (OrcaSlicer 2.2.0 compatible)"),n.push("; model: Multi-Color Calibration Specimen 40x40x40mm"),n.push("; nozzle_diameter = 0.4"),n.push(`; layer_height = ${.2.toFixed(2)}`),n.push(`; initial_layer_print_height = ${.2.toFixed(2)}`),n.push(`; line_width = ${.44.toFixed(2)}`),n.push(`; outer_wall_line_width = ${.44.toFixed(2)}`),n.push("; filament_diameter = 1.75"),n.push("; filament_colour = #2D68B8;#F4F1EA;#E55934;#E9B44C"),n.push(`; total layer number: ${o}`),n.push("; HEADER_BLOCK_END"),n.push(""),n.push("G90 ; absolute positioning"),n.push("M82 ; absolute extrusion"),n.push("G92 E0"),n.push("T0");let S=0;const T=x=>{x!==S&&(S=x,n.push(`T${x}`))};for(let x=1;x<=o;x++){u=+(x*.2).toFixed(3),n.push(";LAYER_CHANGE"),n.push(`;Z:${u.toFixed(2)}`),n.push(`;HEIGHT:${.2.toFixed(2)}`),n.push(`G1 Z${u.toFixed(3)} F1800`);let R=0;u>8&&u<=12?R=1:u>15&&u<=21?R=2:u>26&&u<=30?R=3:u>35&&(R=1),T(R);const w=x<=2,v=x>=o-1,b=u<=8,L=u>15&&u<=21;if(b){const D=19.6-(u<1.2?(1.2-u)*.8:u>7.2?(u-7.2)*1.2:0),F=g(D,4.2,6),U=g(D-.44*1.05,3.8,5);if(n.push(w?";TYPE:Bottom surface":";TYPE:Outer wall"),n.push(`;WIDTH:${.44.toFixed(2)}`),M(F,.44,4600),n.push(";TYPE:Inner wall"),n.push(`;WIDTH:${.45.toFixed(2)}`),M(U,.45),w){n.push(";TYPE:Bottom surface"),n.push(`;WIDTH:${.44.toFixed(2)}`);const E=D-1.2;for(let I=-E;I<=E;I+=.44*1.02)m(c-E,l+I,!1,.44),m(c+E,l+I,!0,.44)}else{n.push(";TYPE:Sparse infill"),n.push(`;WIDTH:${.45.toFixed(2)}`);const E=D-2,I=4.2,B=x%2===0;for(let z=-E+1.5;z<=E-1.5;z+=I)B?(m(c-E,l+z,!1,.45),m(c+E,l+z,!0,.45)):(m(c+z,l-E,!1,.45),m(c+z,l+E,!0,.45))}}else{let C=13.8,D=.85,F=!1;if(L){const B=(u-15)/6;B<.65?(C=13.8+B/.65*5,F=!0):C=18.8-(B-.65)/.35*3.8,D=.65}else if(u>21&&u<=35)C=15-Math.sin((u-21)/14*Math.PI)*1.6,D=1.05;else if(u>35){const B=(u-35)/5;C=14.6-B*3.6,D=.35*(1-B)}const U=.62,E=p(C,D,16,72,U,.08),I=p(C-.44*1.05,D*.75,16,56,U,0);if(n.push(F?";TYPE:Overhang wall":";TYPE:Outer wall"),n.push(`;WIDTH:${.44.toFixed(2)}`),M(E,.44,F?1600:3200),n.push(";TYPE:Inner wall"),n.push(`;WIDTH:${.45.toFixed(2)}`),M(I,.45),v){n.push(";TYPE:Top surface"),n.push(`;WIDTH:${.44.toFixed(2)}`);const B=C-.9,z=(x%2===0?45:135)*(Math.PI/180),J=Math.cos(z),P=Math.sin(z);for(let O=-B;O<=B;O+=.44*.98){const V=Math.sqrt(Math.max(0,B*B-O*O));if(V<.8)continue;const te=c+O*-P-V*J,ue=l+O*J-V*P,H=c+O*-P+V*J,se=l+O*J+V*P;m(te,ue,!1,.44,5400),m(H,se,!0,.44,5400)}}else{n.push(";TYPE:Sparse infill"),n.push(`;WIDTH:${.45.toFixed(2)}`);const B=C-1.5,z=4,J=(x%2===0?45:-45)*(Math.PI/180),P=Math.cos(J),O=Math.sin(J);for(let V=-B+1.5;V<=B-1.5;V+=z){const te=Math.sqrt(Math.max(0,B*B-V*V));if(te<1.2)continue;const ue=c+V*-O-te*P,H=l+V*P-te*O,se=c+V*-O+te*P,fe=l+V*P+te*O;m(ue,H,!1,.45),m(se,fe,!0,.45)}}}}return n.push("; EXECUTABLE_BLOCK_END"),n.join(`
`)}class ei extends Error{code;details;constructor(e,t,i={}){super(t),this.name="AssemblyError",this.code=e,this.details=i}}function tn(n,e){const t=[];for(let i=0;i<n.children.length;i++){const s=n.children[i];s.localName===e&&t.push(s)}return t}function kc(n,e){const t=n.getElementsByTagName(e);if(t.length>0)return Array.from(t);const i=[],s=n.getElementsByTagName("*");for(let r=0;r<s.length;r++)s[r].localName===e&&i.push(s[r]);return i}function zc(n,e){const t=tn(n,"metadata");for(const i of t)if(i.getAttribute("key")===e)return i.getAttribute("value")??""}function en(n,e,t=e){const i=n.getAttribute(e);return i!==null?i:zc(n,t)}function Vc(n,e){if(!n)return null;const t=n.trim().split(/[\s,]+/).filter(i=>i.length>0).map(Number);if(t.length<e)return null;for(let i=0;i<e;i++)if(!Number.isFinite(t[i]))return null;return t.slice(0,e)}function Hc(n){const e=Vc(n,12);if(!e)return null;const[t,i,s,r,a,o,c,l,d,f,h,u]=e;return new Je().set(t,r,c,f,i,a,l,h,s,o,d,u,0,0,0,1)}function Wc(){return new Je}function Xc(n){const e=n.elements;return[e[12],e[13],e[14]]}function qc(n,e){let t;try{t=new DOMParser().parseFromString(n,"application/xml")}catch(i){throw new ei(e,`Failed to parse XML: ${i instanceof Error?i.message:String(i)}`)}if(t.getElementsByTagName("parsererror").length>0)throw new ei(e,"XML parser reported an error");if(!t.documentElement)throw new ei(e,"XML document is empty");return t}function x0(n){const e=qc(n,"invalidModelXml"),t=[],i=new Map,s=kc(e,"build");for(const r of s){const a=tn(r,"item");for(const o of a){const c=o.getAttribute("printable"),l=!(c==="0"||c==="false");if(!l)continue;const d=o.getAttribute("objectid");if(!d)continue;const f=i.get(d)??0;i.set(d,f+1);const h=Hc(o.getAttribute("transform"))??Wc();t.push({objectId:d,instanceId:f,printable:l,transform:h,translation:Xc(h),itemIndex:t.length})}}return{items:t}}function Il(n){if(n===void 0)return 0;const e=parseInt(n,10);return Number.isFinite(e)&&e>=0?e:0}function b0(n){const e=qc(n,"invalidSettingsXml"),t=e.documentElement,i=new Map,s=tn(t,"object");for(const l of s){const d=l.getAttribute("id");if(!d)continue;const f=en(l,"name"),h=en(l,"extruder"),u=h!==void 0?parseInt(h,10):NaN,m=tn(l,"part").map(g=>({id:g.getAttribute("id")??void 0,subtype:g.getAttribute("subtype")??zc(g,"subtype"),name:en(g,"name")})),M=m.length>0&&m.every(g=>g.subtype==="negative_part"||g.subtype==="modifier_part");i.set(d,{id:d,name:f,extruder:Number.isFinite(u)?u:void 0,parts:m,ignorable:M})}const r=[];tn(t,"plate").forEach((l,d)=>{const f=en(l,"plater_id"),h=f!==void 0?parseInt(f,10):NaN,u=Number.isFinite(h)?h:d+1,m=[];for(const M of tn(l,"model_instance")){const g=en(M,"object_id");if(!g)continue;const p=en(M,"instance_id"),S=en(M,"identify_id");m.push({objectId:g,instanceId:Il(p),identifyId:S!==void 0&&S!==""?S:void 0})}r.push({plateId:u,instances:m})});const o=[],c=kc(e,"assemble");for(const l of c)for(const d of tn(l,"assemble_item")){const f=d.getAttribute("object_id")??d.getAttribute("objectid");if(!f)continue;const h=d.getAttribute("instance_id")??d.getAttribute("instanceid"),u=Hc(d.getAttribute("transform"))??Wc(),m=Vc(d.getAttribute("offset"),3),M=m?[m[0],m[1],m[2]]:[0,0,0];o.push({objectId:f,instanceId:Il(h??void 0),transform:u,offset:M,translation:Xc(u)})}return{objects:i,plates:r,assembleItems:o}}function Nl(n){const e=n.elements;return e[0]*(e[5]*e[10]-e[9]*e[6])-e[4]*(e[1]*e[10]-e[9]*e[2])+e[8]*(e[1]*e[6]-e[5]*e[2])}function y0(n,e){for(const o of n.items)if(Math.abs(Nl(o.transform))<=1e-6)throw new ei("nonInvertibleMatrix",`Build item (object_id=${o.objectId}, instance_id=${o.instanceId}) has a non-invertible transform`,{objectId:o.objectId,instanceId:o.instanceId,matrix:"build"});for(const o of e.assembleItems)if(Math.abs(Nl(o.transform))<=1e-6)throw new ei("nonInvertibleMatrix",`Assemble item (object_id=${o.objectId}, instance_id=${o.instanceId}) has a non-invertible transform`,{objectId:o.objectId,instanceId:o.instanceId,matrix:"assemble"});if(e.assembleItems.length===0)return{anchor:null,maxDeviationMm:0};const t=e.assembleItems.map(o=>{const[c,l,d]=o.translation;return[c-o.offset[0],l-o.offset[1],d-o.offset[2]]});let i=0,s=0,r=0;for(const o of t)i+=o[0],s+=o[1],r+=o[2];i/=t.length,s/=t.length,r/=t.length;let a=0;for(const o of t){const c=Math.hypot(o[0]-i,o[1]-s,o[2]-r);c>a&&(a=c)}if(a>1)throw new ei("assembleAnchorMismatch",`Assembly anchor mismatch: max deviation ${a.toFixed(3)} mm exceeds 1.0 mm tolerance`,{maxDeviationMm:+a.toFixed(3)});return{anchor:[i,s,r],maxDeviationMm:a}}function w0(n,e){const t=x0(n),i=b0(e),s=y0(t,i);return{buildItems:t.items,objects:i.objects,plates:i.plates,assembleItems:i.assembleItems,anchor:s.anchor}}function Ul(n){let e=n.trim();for(let t=0;t<3;t++)e=e.replace(/_copy_\d+$/i,""),e=e.replace(/_id_\d+$/i,""),e=e.replace(/\s+copy\s+\d+$/i,""),e=e.replace(/\s+id:\s*\S+$/i,"");return e.trim().toLowerCase()}function Ol(n){const{positions:e,segmentCount:t}=n;let i=0,s=0,r=0;for(let a=0;a<t;a++){const o=a*6,c=(e[o]+e[o+3])*.5,l=(e[o+1]+e[o+4])*.5,d=e[o+3]-e[o],f=e[o+4]-e[o+1],h=Math.hypot(d,f),u=h>1e-6?h:1;i+=c*u,s+=l*u,r+=u}return r<=1e-9?[0,0]:[i/r,s/r]}function Bl(n){return[(n.bounds.minX+n.bounds.maxX)*.5,(n.bounds.minY+n.bounds.maxY)*.5]}function js(n){if(n.length===0)return 0;const e=[...n].sort((i,s)=>i-s),t=e.length>>1;return e.length%2===1?e[t]:(e[t-1]+e[t])*.5}function T0(n,e){const t=new Map;for(const o of n.buildItems)t.set(`${o.objectId}#${o.instanceId}`,o);const i=n.plates.find(o=>o.plateId===e),s=[],r=new Set,a=(o,c,l)=>{const d=`${o}#${c}`;if(r.has(d))return;const f=t.get(d);if(!f)return;const h=n.objects.get(o);h?.ignorable||(r.add(d),s.push({key:d,buildItem:f,identifyId:l,objectInfo:h}))};if(i&&i.instances.length>0)for(const o of i.instances)a(o.objectId,o.instanceId,o.identifyId);else for(const o of n.buildItems)a(o.objectId,o.instanceId);return s}function Gl(n){let e=0;for(;n>0;)n&=n-1,e++;return e}function E0(n){const e=n.length;if(e===0)return[];const t=n[0]?.length??0;if(t===0||e>t)return new Array(e).fill(-1);if(t>14){const d=[];for(let u=0;u<e;u++)for(let m=0;m<t;m++)d.push({b:u,c:m,d:n[u][m]});d.sort((u,m)=>u.d-m.d);const f=new Array(e).fill(-1),h=new Set;for(const u of d)f[u.b]!==-1||h.has(u.c)||(f[u.b]=u.c,h.add(u.c));return f}const i=1<<t,s=new Float64Array(i);s.fill(1/0),s[0]=0;const r=new Int32Array(i);r.fill(-1);for(let d=0;d<i;d++){const f=Gl(d);if(!(f>=e||!Number.isFinite(s[d])))for(let h=0;h<t;h++){if(d&1<<h)continue;const u=d|1<<h,m=s[d]+n[f][h];m<s[u]&&(s[u]=m,r[u]=h)}}let a=-1,o=1/0;for(let d=0;d<i;d++)Gl(d)===e&&s[d]<o&&(o=s[d],a=d);if(a<0)return new Array(e).fill(-1);const c=new Array(e).fill(-1);let l=a;for(let d=e;d>0;d--){const f=r[l];if(f<0)break;c[d-1]=f,l^=1<<f}return c}const A0=new Je().set(1,0,0,0,0,0,1,0,0,-1,0,0,0,0,0,1),R0=new Je().set(1,0,0,0,0,0,-1,0,0,1,0,0,0,0,0,1);function P0(n,e,t){const i=new Je().makeTranslation(t[0],t[1],0),s=new Je().copy(n).invert(),r=new Je().copy(e).multiply(s).multiply(i),a=new Je().copy(A0).multiply(r).multiply(R0);return{gcodeToAssembly:r,threeMatrix:a}}function C0(n,e,t){const{plateIndex:i,objects:s}=e;if(s.length===0)return[];const r=T0(n,i);if(r.length===0)throw new ei("unmatchedObject",`Plate ${i}: no matching 3D model objects found in model metadata`,{plateIndex:i});const a=[],o=new Set,c=new Set,l=(m,M,g)=>{o.has(m)||c.has(M)||(o.add(m),c.add(M),a.push({bucketIndex:m,candidateIndex:M,priority:g}))};for(let m=0;m<s.length;m++){const M=s[m];if(!M.identifyId)continue;let g=-1,p=-1;for(let T=0;T<r.length;T++){if(c.has(T))continue;const x=r[T];if(x.identifyId===M.identifyId){if(M.instanceId===void 0||x.buildItem.instanceId===M.instanceId){g=T;break}p===-1&&(p=T)}}const S=g>=0?g:p;S>=0&&l(m,S,1)}for(let m=0;m<s.length;m++){if(o.has(m))continue;const M=s[m],g=Ul(M.rawName);if(!g)continue;let p=0,S=-1,T=-1;for(let x=0;x<r.length;x++){if(c.has(x))continue;const R=r[x],w=R.objectInfo?.name?Ul(R.objectInfo.name):"";if(!(!w||w!==g)&&(p++,T<0&&(T=x),M.instanceId!==void 0&&R.buildItem.instanceId===M.instanceId)){S=x;break}}M.instanceId!==void 0?S>=0&&l(m,S,2):p===1&&T>=0&&l(m,T,2)}r.length===1&&s.length===1&&!o.has(0)&&!c.has(0)&&l(0,0,3);const d=[];for(let m=0;m<s.length;m++)o.has(m)||d.push(m);const f=[];for(let m=0;m<r.length;m++)c.has(m)||f.push(m);if(d.length>0){if(f.length<d.length){const S=d.map(T=>s[T].rawName).join(", ");throw new ei("unmatchedObject",`Plate ${i}: cannot match G-code objects to model objects (${S})`,{plateIndex:i,objects:S})}let m;if(e.plateOrigin)m=[e.plateOrigin[0],e.plateOrigin[1]];else{const S=[],T=[];for(const x of a){const R=s[x.bucketIndex],w=r[x.candidateIndex],v=Bl(R.data);S.push(w.buildItem.translation[0]-v[0]),T.push(w.buildItem.translation[1]-v[1])}if(S.length>0)m=[js(S),js(T)];else{let x=0,R=0;for(const b of r)x+=b.buildItem.translation[0],R+=b.buildItem.translation[1];x/=r.length,R/=r.length;let w=0,v=0;for(const b of s){const L=Ol(b.data);w+=L[0],v+=L[1]}w/=s.length,v/=s.length,m=[x-w,R-v]}}const M=d.map(S=>{const T=Ol(s[S].data),x=T[0]+m[0],R=T[1]+m[1];return f.map(w=>{const v=r[w].buildItem.translation,b=x-v[0],L=R-v[1];return b*b+L*L})}),g=E0(M);for(let S=0;S<d.length;S++){const T=g[S];T>=0&&l(d[S],f[T],4)}const p=s.filter((S,T)=>!o.has(T));if(p.length>0){const S=p.map(T=>T.rawName).join(", ");throw new ei("unmatchedObject",`Plate ${i}: unmatched G-code objects (${S})`,{plateIndex:i,objects:S})}}let h;if(e.plateOrigin)h=[e.plateOrigin[0],e.plateOrigin[1]];else{const m=[],M=[];for(const g of a){const p=s[g.bucketIndex],S=r[g.candidateIndex],T=Bl(p.data);m.push(S.buildItem.translation[0]-T[0]),M.push(S.buildItem.translation[1]-T[1])}h=[js(m),js(M)]}const u=[];for(const m of a){const M=s[m.bucketIndex],g=r[m.candidateIndex],p=g.buildItem,S=t.get(g.key),T=S?S.transform:p.transform,x=P0(p.transform,T,h);u.push({data:M.data,threeMatrix:x.threeMatrix,rawName:M.rawName,identifyId:M.identifyId,instanceId:M.instanceId,objectId:p.objectId,buildInstanceId:p.instanceId,plateIndex:i,plateOrigin:h,matchPriority:m.priority,modelName:g.objectInfo?.name,extruder:g.objectInfo?.extruder})}return u}function rs(n){if(typeof n!="string")return null;const e=n.trim();return/^#[0-9a-fA-F]{6}$/.test(e)?e.toUpperCase():/^#[0-9a-fA-F]{8}$/.test(e)?e.slice(0,7).toUpperCase():/^[0-9a-fA-F]{6}$/.test(e)?`#${e.toUpperCase()}`:null}function L0(n,e){if(e.length===0)return;const t=i=>{for(let s=0;s<i.length;s++){const r=i[s];r!==65535&&(i[s]=e[r%e.length])}};t(n.colorIndices),t(n.backingColorIndices)}function D0(n,e){const t=[],i=new Map;if(n&&n.length>0)for(const s of n){const r=rs(s)??"#CCCCCC";i.has(r)||(i.set(r,t.length),t.push(r))}else for(const s of e)for(const r of s.data.filamentColors){const a=rs(r)??"#CCCCCC";i.has(a)||(i.set(a,t.length),t.push(a))}t.length===0&&(t.push("#CCCCCC"),i.set("#CCCCCC",0));for(const s of e){const r=s.data.filamentColors??[],a=new Array(r.length).fill(0);for(let o=0;o<r.length;o++){const c=rs(r[o])??"#CCCCCC";let l=i.get(c);l===void 0&&(l=t.length,t.push(c),i.set(c,l)),a[o]=l}L0(s.data,a),s.data.filamentColors=t}return t}function F0(n){const e=w0(n.modelXml,n.settingsXml),t=n.plates.flatMap(a=>a.objects);if(t.length===0)throw new ei("noPlateObjects","No printable objects were parsed from the plate G-code files");const i=new Map;for(const a of e.assembleItems){const o=`${a.objectId}#${a.instanceId}`;i.has(o)||i.set(o,a)}const s=[];for(const a of n.plates)s.push(...C0(e,a,i));if(s.length===0)throw new ei("noPlateObjects","No G-code objects could be matched to the 3D model");const r=D0(n.filamentColors,t);return{parts:s,globalFilamentColors:r,metadata:e}}const I0={en:{pageTitle:"GRender — Photorealistic 3D Print G-code Lighting & Viewing Simulator",currentModelTitle:"Current model",generatingSample:"Generating sample model...",noModel:"No G-code model loaded",loadingGcode:"Loading G-code...",hidePanel:"Hide Panel",showPanel:"Show Panel",sampleModel:"Sample Model",openGcode:"Open .gcode",resetView:"Reset View",layersSuffix:"{count} layers",secStructure:"Model & Structure Filter",showAllStructures:"Show all structures (infill & support)",showAllStructuresHint:"Internal infill, wipe towers, and inner supports are culled by default to keep high frame rates.",secMaterial:"Filament PBR Material",mat_pla:"Standard PLA",mat_matte_pla:"Matte PLA",mat_silk_pla:"Silk PLA",mat_petg:"PETG",mat_translucent_pla:"Translucent PLA",tdTitle:"Per-Color Transmission (TD)",tdModeOff:"Opaque (0.0)",tdModeNormal:"Material Default",tdModeTranslucent:"High TD 2×",tdModeCustom:"Custom per filament",tdBtnOff:"TD Off",tdBtnNormal:"Material Default",tdBtnTranslucent:"High TD 2×",tdFineTuneSummary:"Per-filament TD tuning (mm)",tdHint:"Assigns physical TD by filament luminance with albedo clamping, dual-pass inner-wall transmission, and 3×3 slope scattering.",tdOffSummary:"TD Off",secDefects:"Physical Defects & Micro-Surface",microJitter:"Layer micro-jitter (±0.008mm)",zSeam:"Z-Seam start/stop micro-marks",gtaoOnRender:"GTAO crevice shadows on render",flowGloss:"Flow gloss variation",grooveAo:"Layer groove micro-AO",cavityBounceStrength:"Cavity inter-reflection",tdCouplingScale:"TD/h optical coupling",exposure:"Exposure",secHdri:"HDR Environment Lighting",hdri_studio:"Studio Softbox",hdri_daylight:"Natural Window",hdri_warm:"Warm Indoor",hdriRotation:"HDR rotation",showHdriBg:"Show blurred HDR background",liveRealisticPreview:"Live realistic preview (HDR + Shadows)",hdriFallbackWarn:"HDR load failed; automatically fell back to RoomEnvironment lighting.",roomEnvFallbackTag:" (RoomEnvironment fallback)",secKeyLight:"Oblique Key Light & Layer Shadows",keyLightAzimuth:"Key light azimuth",keyLightElevation:"Key light elevation (low reveals layers)",secViewing:"Physical Viewing Distance",view_free:"Free View",screenPpi:"Screen PPI",renderCta:"Render Image (2× Supersampling)",renderingCta:"Rendering 2× Supersampled...",renderHint:"Renders a 2× supersampled off-screen comparison under physical lighting and viewing distance, reducing moiré and exporting PNG.",hudDimensions:"Size (mm)",hudSegments:"Extrusion segs",hudTriangles:"Triangles",hudParseBuild:"Parse / Build",hudViewFov:"Dist / FOV",hudFreeView:"Free (~{dist}mm) / {fov}°",hudPresetView:"{preset} / FOV {fov}° (cov {coverage}%)",loadingParsing:"Parsing G-code...",loadingReadingGcode:"Reading sliced G-code...",loadingReceivingPct:"Receiving G-code ({pct}%)...",loadingReceivingMb:"Receiving G-code ({mb} MB)...",loadingParsingFile:"Parsing {file} in background...",loadingGeneratingSample:"Generating & parsing multi-color sample...",loadingReadingFile:"Reading {file}...",loadingRendering:"Loading HDR environment and rendering 2× supersampled image...",errParseFailed:"G-code parsing failed: {error}",errWorkerFailed:"G-code parser worker encountered an error",errLoadFailed:"Failed to load G-code: {error}",errRenderFailed:"Render failed: {error}",loadingAssemblyPreparing:"Preparing multi-plate assembly ({total} plates)...",loadingAssemblyReceivingPlate:"Receiving plate {index} / {total} G-code...",loadingAssemblyParsingPlate:"Parsing plate {index} / {total} objects...",loadingAssemblyMetadata:"Loading 3MF assembly metadata...",loadingAssemblyMerging:"Assembling {count} objects into one 3D scene...",errAssemblyFailed:"Multi-plate assembly failed: {error}",errAssemblyPlateMissing:"Multi-plate assembly is incomplete: plate {plate} is missing",errAssemblyPlateCountMismatch:"Multi-plate assembly is incomplete: expected {total} plates, received {received} ({missing} missing)",errAssemblyMetadataMissing:"Multi-plate assembly metadata is missing (model XML / settings XML)",errAssemblySessionMismatch:"Assembly session is no longer active (superseded or cancelled)",errAssemblyAnchor:"Assembly anchor mismatch (max deviation {deviation} mm, tolerance 1.0 mm)",errAssemblyNonInvertible:"Assembly matrix is not invertible; the 3MF transform data is invalid",errAssemblyUnmatched:"Could not match G-code objects to the 3D model: {objects}",errAssemblyNoObjects:"No printable objects were found for the multi-plate assembly",emptyTitle:"No G-code Model",emptySubtitle:'No G-code loaded. Slice a model and click "Send to Render", or drop a .gcode file here.',dropTitle:"Drop .gcode File Here",dropSubtitle:"Supports OrcaSlicer / Bambu Studio / PrusaSlicer multi-color G-code",modalTitle:"Photorealistic Lighting & Viewing Distance Comparison",pureResultBtn:"Result Only",splitCompareBtn:"Split Compare",exportPngBtn:"Export PNG",closeBtn:"Close",altBeforeView:"Interactive Baseline View",altAfterView:"Photorealistic 2× Render",badgeBefore:"Interactive View",badgeAfter:"Realistic 2× Supersampled",modalViewFree:"Free View (~{dist}mm)",modalViewPreset:"{preset} · PPI {ppi} · FOV {fov}°",modalRenderStats:"Internal {ssW}×{ssH} → Output {w}×{h} ({ms} ms)",webglErrTitle:"Unable to Initialize WebGL2 Rendering Context",webglErrDesc:"GRender requires WebGL2 hardware acceleration, but the current host environment could not create a WebGL2 context.",webglErrDetail:"Details: {reason}",webglErrNoContext:"Browser or embedded WebView failed to create a WebGL2 context.",webglErrTipDriver:"Ensure graphics drivers are installed and support OpenGL / WebGL2.",webglErrTipWin:"On Windows, verify Edge WebView2 GPU hardware acceleration is enabled.",webglErrTipLinux:"On Linux (WebKitGTK), check EGL / Mesa drivers or GPU sandbox settings.",webglErrTipMac:"On macOS, check system graphics acceleration and WKWebView status.",simDisclaimer:"Simulation depends heavily on parameters & filament optics; for reference only.",tabMaterial:"Material",tabLighting:"Lighting",tabSurface:"Surface",tabView:"View",matGroupPla:"PLA Series",matGroupEngineering:"General & Engineering",matGroupComposite:"Composite & Specialty",mat_abs:"ABS",mat_asa:"ASA",mat_tpu:"TPU 95A",mat_pa_nylon:"PA Nylon",mat_pc:"PC",mat_cf_filled:"CF-Filled",mat_wood_pla:"Wood PLA",advancedOpticsSummary:"Advanced Optical Coupling",viewingHint:"Locks FOV and camera distance to match true physical viewing scale on your monitor.",vcTop:"Top",vcBottom:"Bottom",vcFront:"Front",vcBack:"Back",vcLeft:"Left",vcRight:"Right",vcIsoTitle:"Isometric / Reset view",modalModeView:"View Mode",modalModeCompare:"Split Compare",zoomFit:"Fit",zoomOriginal:"1:1",zoomInTitle:"Zoom in (+)",zoomOutTitle:"Zoom out (−)",comparePanHint:"Scroll to zoom · Drag divider to compare · Right-drag or Space+Drag to pan"},zh_CN:{pageTitle:"GRender — 3D 打印 G-code 真实光照与视距仿真预览器",currentModelTitle:"当前模型",generatingSample:"正在生成示例模型...",noModel:"暂无 G-code 模型",loadingGcode:"正在加载 G-code...",hidePanel:"隐藏面板",showPanel:"显示面板",sampleModel:"示例模型",openGcode:"打开 .gcode",resetView:"重置视角",layersSuffix:"{count} 层",secStructure:"模型与结构过滤",showAllStructures:"显示全部结构（含填充与支撑）",showAllStructuresHint:"默认剔除内部填充、擦拭塔与支撑内部，仅渲染可见外表面以保持高帧率。",secMaterial:"耗材 PBR 材质",mat_pla:"普通 PLA",mat_matte_pla:"哑光 PLA",mat_silk_pla:"丝绸 PLA",mat_petg:"PETG",mat_translucent_pla:"半透明 PLA",tdTitle:"分色透光模型 (TD)",tdModeOff:"纯不透明 (0.0)",tdModeNormal:"材质默认",tdModeTranslucent:"高透 2×",tdModeCustom:"单色自定义",tdBtnOff:"关闭 TD",tdBtnNormal:"材质默认",tdBtnTranslucent:"高透 2×",tdFineTuneSummary:"单耗材 TD 微调 (mm)",tdHint:"按耗材亮度自动分配物理 TD；含反照率钳位、内墙双程减色透射与 3×3 斜面散射。",tdOffSummary:"TD 关闭",secDefects:"真实物理缺陷与微表面",microJitter:"层间微米抖动 (±0.008mm)",zSeam:"Z-Seam 接缝启停微痕",gtaoOnRender:"出图叠加 GTAO 缝隙阴影",flowGloss:"流速光泽变化",grooveAo:"层缝微 AO 深度",cavityBounceStrength:"凹槽二次弹射",tdCouplingScale:"TD/h 跨层光学耦合",exposure:"曝光度",secHdri:"HDR 环境光照",hdri_studio:"摄影棚柔光",hdri_daylight:"自然窗光",hdri_warm:"室内暖光",hdriRotation:"HDR 环境旋转",showHdriBg:"显示模糊 HDR 背景",liveRealisticPreview:"实时光照预览（HDR + 阴影）",hdriFallbackWarn:"当前 HDR 加载失败，已自动回退到 RoomEnvironment 兜底光照。",roomEnvFallbackTag:" (RoomEnvironment 兜底)",secKeyLight:"斜射主光与层纹阴影",keyLightAzimuth:"主光方位角",keyLightElevation:"主光俯仰角（低角度更显层纹）",secViewing:"真实物理视距换算",view_free:"自由视角",screenPpi:"屏幕 PPI",renderCta:"渲染出图 (2× 超采样)",renderingCta:"正在 2× 超采样渲染...",renderHint:"点击后将在真实光照与物理视距下进行 2× 超采样离屏渲染，消除层纹摩尔纹并支持分屏对比与 PNG 导出。",hudDimensions:"尺寸 (mm)",hudSegments:"挤出段数",hudTriangles:"三角面数",hudParseBuild:"解析 / 构建",hudViewFov:"视距 / FOV",hudFreeView:"自由 (~{dist}mm) / {fov}°",hudPresetView:"{preset} / FOV {fov}° (占屏 {coverage}%)",loadingParsing:"正在解析 G-code...",loadingReadingGcode:"正在读取切片 G-code...",loadingReceivingPct:"正在接收 G-code ({pct}%)...",loadingReceivingMb:"正在接收 G-code ({mb} MB)...",loadingParsingFile:"正在后台解析 {file}...",loadingGeneratingSample:"正在生成并解析多色示例模型...",loadingReadingFile:"正在读取 {file}...",loadingRendering:"正在加载 HDR 环境并执行 2× 超采样渲染...",errParseFailed:"G-code 解析失败: {error}",errWorkerFailed:"G-code 解析线程发生错误",errLoadFailed:"加载 G-code 失败: {error}",errRenderFailed:"渲染失败: {error}",loadingAssemblyPreparing:"正在准备多盘 3D 装配（共 {total} 盘）...",loadingAssemblyReceivingPlate:"正在接收第 {index} / {total} 盘 G-code...",loadingAssemblyParsingPlate:"正在解析第 {index} / {total} 盘物体...",loadingAssemblyMetadata:"正在读取 3MF 装配元数据...",loadingAssemblyMerging:"正在将 {count} 个物体拼接为完整 3D 模型...",errAssemblyFailed:"多盘 3D 装配失败: {error}",errAssemblyPlateMissing:"多盘装配数据不完整：缺少第 {plate} 盘",errAssemblyPlateCountMismatch:"多盘装配数据不完整：期望 {total} 盘，已收到 {received} 盘（缺少 {missing} 盘）",errAssemblyMetadataMissing:"多盘装配缺少模型元数据（model XML / settings XML）",errAssemblySessionMismatch:"装配会话已失效或被新的加载操作替代",errAssemblyAnchor:"装配锚点不一致（最大偏差 {deviation} mm，容差 1.0 mm）",errAssemblyNonInvertible:"装配矩阵不可逆，3MF 变换数据非法",errAssemblyUnmatched:"无法将 G-code 物体与 3D 模型匹配: {objects}",errAssemblyNoObjects:"未在多盘装配数据中找到可打印物体",emptyTitle:"暂无 G-code 模型",emptySubtitle:"暂无 G-code，请切片后点击「发送到渲染」或直接拖入 .gcode 文件",dropTitle:"拖放 .gcode 文件到此处",dropSubtitle:"支持 OrcaSlicer / Bambu Studio / PrusaSlicer 多色切片文件",modalTitle:"真实光照与物理视距渲染对比",pureResultBtn:"仅看成图",splitCompareBtn:"分屏对比",exportPngBtn:"导出 PNG",closeBtn:"关闭",altBeforeView:"原始交互视图",altAfterView:"真实光照 2x 出图",badgeBefore:"原始交互视图",badgeAfter:"真实光照 2× 超采样",modalViewFree:"自由视角 (~{dist}mm)",modalViewPreset:"{preset} · PPI {ppi} · FOV {fov}°",modalRenderStats:"内渲染 {ssW}×{ssH} → 输出 {w}×{h} ({ms} ms)",webglErrTitle:"无法初始化 WebGL2 渲染上下文",webglErrDesc:"GRender 物理光照渲染器依赖 WebGL2 硬件加速能力，当前宿主环境未能成功创建 WebGL2 上下文。",webglErrDetail:"详情：{reason}",webglErrNoContext:"浏览器或内置 WebView 未能创建 WebGL2 上下文。",webglErrTipDriver:"请检查显卡驱动是否已正确安装并支持 OpenGL / WebGL2；",webglErrTipWin:"Windows 请确认 Edge WebView2 运行时启用了 GPU 硬件加速；",webglErrTipLinux:"Linux（WebKitGTK）请检查 EGL / Mesa 驱动或尝试关闭沙箱硬件兼容限制；",webglErrTipMac:"macOS 请检查系统图形加速与 WKWebView 状态。",simDisclaimer:"拟真受参数、耗材物理属性影响很大，仅供参考",tabMaterial:"材质",tabLighting:"光照",tabSurface:"细节",tabView:"视距",matGroupPla:"PLA 系列",matGroupEngineering:"通用与工程",matGroupComposite:"复合特种",mat_abs:"ABS",mat_asa:"ASA",mat_tpu:"TPU 95A",mat_pa_nylon:"尼龙 PA",mat_pc:"PC 聚碳酸酯",mat_cf_filled:"碳纤增强 CF",mat_wood_pla:"木质 PLA",advancedOpticsSummary:"高级光学耦合",viewingHint:"按屏幕物理 PPI 与实际距离锁定视场角，便于评估真实人眼观感。",vcTop:"顶",vcBottom:"底",vcFront:"前",vcBack:"后",vcLeft:"左",vcRight:"右",vcIsoTitle:"等轴测 / 复位视角",modalModeView:"查看模式",modalModeCompare:"分屏对比模式",zoomFit:"适应窗口",zoomOriginal:"1:1 原图",zoomInTitle:"放大 (+)",zoomOutTitle:"缩小 (-)",comparePanHint:"滚轮缩放 · 拖动分割线对比 · 右键或空格+左键拖拽平移"},zh_TW:{pageTitle:"GRender — 3D 列印 G-code 真實光照與視距模擬預覽器",currentModelTitle:"目前模型",generatingSample:"正在產生範例模型...",noModel:"暫無 G-code 模型",loadingGcode:"正在載入 G-code...",hidePanel:"隱藏面板",showPanel:"顯示面板",sampleModel:"範例模型",openGcode:"開啟 .gcode",resetView:"重設視角",layersSuffix:"{count} 層",secStructure:"模型與結構過濾",showAllStructures:"顯示全部結構（含填充與支撐）",showAllStructuresHint:"預設剔除內部填充、擦拭塔與支撐內部，僅渲染可見外表面以維持高幀率。",secMaterial:"耗材 PBR 材質",mat_pla:"一般 PLA",mat_matte_pla:"霧面 PLA",mat_silk_pla:"絲綢 PLA",mat_petg:"PETG",mat_translucent_pla:"半透明 PLA",tdTitle:"分色透光模型 (TD)",tdModeOff:"純不透明 (0.0)",tdModeNormal:"材質預設",tdModeTranslucent:"高透 2×",tdModeCustom:"單色自訂",tdBtnOff:"關閉 TD",tdBtnNormal:"材質預設",tdBtnTranslucent:"高透 2×",tdFineTuneSummary:"單耗材 TD 微調 (mm)",tdHint:"依耗材亮度自動分配物理 TD；含反照率鉗位、內牆雙程減色透射與 3×3 斜面散射。",tdOffSummary:"TD 關閉",secDefects:"真實物理缺陷與微表面",microJitter:"層間微米抖動 (±0.008mm)",zSeam:"Z-Seam 接縫啟停微痕",gtaoOnRender:"出圖疊加 GTAO 縫隙陰影",flowGloss:"流速光澤變化",grooveAo:"層縫微 AO 深度",cavityBounceStrength:"凹槽二次彈射",tdCouplingScale:"TD/h 跨層光學耦合",exposure:"曝光度",secHdri:"HDR 環境光照",hdri_studio:"攝影棚柔光",hdri_daylight:"自然窗光",hdri_warm:"室內暖光",hdriRotation:"HDR 環境旋轉",showHdriBg:"顯示模糊 HDR 背景",liveRealisticPreview:"即時光照預覽（HDR + 陰影）",hdriFallbackWarn:"目前 HDR 載入失敗，已自動退回至 RoomEnvironment 備援光照。",roomEnvFallbackTag:" (RoomEnvironment 備援)",secKeyLight:"斜射主光與層紋陰影",keyLightAzimuth:"主光方位角",keyLightElevation:"主光俯仰角（低角度更顯層紋）",secViewing:"真實物理視距換算",view_free:"自由視角",screenPpi:"螢幕 PPI",renderCta:"渲染出圖 (2× 超取樣)",renderingCta:"正在 2× 超取樣渲染...",renderHint:"點擊後將在真實光照與物理視距下進行 2× 超取樣離屏渲染，消除層紋摩爾紋並支援分割對比與 PNG 匯出。",hudDimensions:"尺寸 (mm)",hudSegments:"擠出段數",hudTriangles:"三角面數",hudParseBuild:"解析 / 建構",hudViewFov:"視距 / FOV",hudFreeView:"自由 (~{dist}mm) / {fov}°",hudPresetView:"{preset} / FOV {fov}° (佔螢幕 {coverage}%)",loadingParsing:"正在解析 G-code...",loadingReadingGcode:"正在讀取切片 G-code...",loadingReceivingPct:"正在接收 G-code ({pct}%)...",loadingReceivingMb:"正在接收 G-code ({mb} MB)...",loadingParsingFile:"正在背景解析 {file}...",loadingGeneratingSample:"正在產生並解析多色範例模型...",loadingReadingFile:"正在讀取 {file}...",loadingRendering:"正在載入 HDR 環境並執行 2× 超取樣渲染...",errParseFailed:"G-code 解析失敗: {error}",errWorkerFailed:"G-code 解析執行緒發生錯誤",errLoadFailed:"載入 G-code 失敗: {error}",errRenderFailed:"渲染失敗: {error}",loadingAssemblyPreparing:"正在準備多盤 3D 裝配（共 {total} 盤）...",loadingAssemblyReceivingPlate:"正在接收第 {index} / {total} 盤 G-code...",loadingAssemblyParsingPlate:"正在解析第 {index} / {total} 盤物體...",loadingAssemblyMetadata:"正在讀取 3MF 裝配中繼資料...",loadingAssemblyMerging:"正在將 {count} 個物體拼接為完整 3D 模型...",errAssemblyFailed:"多盤 3D 裝配失敗: {error}",errAssemblyPlateMissing:"多盤裝配資料不完整：缺少第 {plate} 盤",errAssemblyPlateCountMismatch:"多盤裝配資料不完整：期望 {total} 盤，已收到 {received} 盤（缺少 {missing} 盤）",errAssemblyMetadataMissing:"多盤裝配缺少模型中繼資料（model XML / settings XML）",errAssemblySessionMismatch:"裝配工作階段已失效或被新的載入操作取代",errAssemblyAnchor:"裝配錨點不一致（最大偏差 {deviation} mm，容差 1.0 mm）",errAssemblyNonInvertible:"裝配矩陣不可逆，3MF 轉換資料非法",errAssemblyUnmatched:"無法將 G-code 物體與 3D 模型匹配: {objects}",errAssemblyNoObjects:"未在多盤裝配資料中找到可列印物體",emptyTitle:"暫無 G-code 模型",emptySubtitle:"暫無 G-code，請切片後點擊「傳送到渲染」或直接拖入 .gcode 檔案",dropTitle:"拖放 .gcode 檔案到此處",dropSubtitle:"支援 OrcaSlicer / Bambu Studio / PrusaSlicer 多色切片檔案",modalTitle:"真實光照與物理視距渲染對比",pureResultBtn:"僅看成圖",splitCompareBtn:"分割對比",exportPngBtn:"匯出 PNG",closeBtn:"關閉",altBeforeView:"原始互動視圖",altAfterView:"真實光照 2x 出圖",badgeBefore:"原始互動視圖",badgeAfter:"真實光照 2× 超取樣",modalViewFree:"自由視角 (~{dist}mm)",modalViewPreset:"{preset} · PPI {ppi} · FOV {fov}°",modalRenderStats:"內渲染 {ssW}×{ssH} → 輸出 {w}×{h} ({ms} ms)",webglErrTitle:"無法初始化 WebGL2 渲染環境",webglErrDesc:"GRender 物理光照渲染器依賴 WebGL2 硬體加速能力，目前宿主環境未能成功建立 WebGL2 環境。",webglErrDetail:"詳情：{reason}",webglErrNoContext:"瀏覽器或內建 WebView 未能建立 WebGL2 環境。",webglErrTipDriver:"請檢查顯示卡驅動程式是否已正確安裝並支援 OpenGL / WebGL2；",webglErrTipWin:"Windows 請確認 Edge WebView2 執行階段已啟用 GPU 硬體加速；",webglErrTipLinux:"Linux（WebKitGTK）請檢查 EGL / Mesa 驅動程式或嘗試關閉沙盒硬體相容限制；",webglErrTipMac:"macOS 請檢查系統圖形加速與 WKWebView 狀態。",simDisclaimer:"模擬受參數與耗材物理特性影響極大，僅供參考",tabMaterial:"材質",tabLighting:"光照",tabSurface:"細節",tabView:"視距",matGroupPla:"PLA 系列",matGroupEngineering:"通用與工程",matGroupComposite:"複合特種",mat_abs:"ABS",mat_asa:"ASA",mat_tpu:"TPU 95A",mat_pa_nylon:"尼龍 PA",mat_pc:"PC 聚碳酸酯",mat_cf_filled:"碳纖增強 CF",mat_wood_pla:"木質 PLA",advancedOpticsSummary:"進階光學耦合",viewingHint:"依螢幕實體 PPI 與實際距離鎖定視角，便於評估真實人眼觀感。",vcTop:"頂",vcBottom:"底",vcFront:"前",vcBack:"後",vcLeft:"左",vcRight:"右",vcIsoTitle:"等軸測 / 重設視角",modalModeView:"檢視模式",modalModeCompare:"分割對比模式",zoomFit:"符合視窗",zoomOriginal:"1:1 原圖",zoomInTitle:"放大 (+)",zoomOutTitle:"縮小 (-)",comparePanHint:"滾輪縮放 · 拖曳分割線對比 · 右鍵或空白鍵+左鍵拖曳平移"},ja:{pageTitle:"GRender — 3Dプリント G-code 実写ライティング＆視距離シミュレーター",currentModelTitle:"現在のモデル",generatingSample:"サンプルモデルを生成中...",noModel:"G-code モデルなし",loadingGcode:"G-code を読み込み中...",hidePanel:"パネルを隠す",showPanel:"パネルを表示",sampleModel:"サンプルモデル",openGcode:".gcode を開く",resetView:"視点をリセット",layersSuffix:"{count} 層",secStructure:"モデルと構造フィルター",showAllStructures:"全構造を表示（インフィル・サポート含む）",showAllStructuresHint:"高フレームレートを維持するため、内部インフィルやプライムタワー、サポート内部はデフォルトで非表示です。",secMaterial:"フィラメント PBR マテリアル",mat_pla:"通常 PLA",mat_matte_pla:"マット PLA",mat_silk_pla:"シルク PLA",mat_petg:"PETG",mat_translucent_pla:"半透明 PLA",tdTitle:"色別透過距離 (TD)",tdModeOff:"不透明 (0.0)",tdModeNormal:"Material Default",tdModeTranslucent:"High TD 2×",tdModeCustom:"カスタム設定",tdBtnOff:"TD オフ",tdBtnNormal:"Default",tdBtnTranslucent:"High TD 2×",tdFineTuneSummary:"フィラメント別 TD 微調整 (mm)",tdHint:"輝度に応じた物理 TD を割り当て、アルベドクランプ・内壁二重透過・3×3 斜面散乱を計算します。",tdOffSummary:"TD オフ",secDefects:"物理的微細形状と表面表現",microJitter:"積層マイクロジッター (±0.008mm)",zSeam:"Zシーム始点・終点の微細痕",gtaoOnRender:"出力時に GTAO 隙間シャドウを適用",flowGloss:"流量による光沢変化",grooveAo:"積層溝マイクロ AO",secHdri:"HDR 環境光",hdri_studio:"スタジオソフト光",hdri_daylight:"自然窓光",hdri_warm:"室内暖色光",hdriRotation:"HDR 回転角",showHdriBg:"ぼかし HDR 背景を表示",liveRealisticPreview:"リアルタイムライティング（HDR + 影）",hdriFallbackWarn:"HDR の読み込みに失敗したため、RoomEnvironment に自動フォールバックしました。",roomEnvFallbackTag:" (RoomEnvironment 代替)",secKeyLight:"斜め主光源と積層シャドウ",keyLightAzimuth:"主光源の方位角",keyLightElevation:"主光源の仰角（低角度で積層痕が際立つ）",secViewing:"物理視距離シミュレーション",view_free:"自由視点",screenPpi:"画面 PPI",renderCta:"レンダリング出力 (2× SSAA)",renderingCta:"2× スーパーサンプリング中...",renderHint:"物理ライティングと視距離で 2× スーパーサンプリング描画し、モアレを抑えて分割比較・PNG 保存ができます。",hudDimensions:"サイズ (mm)",hudSegments:"押出セグメント",hudTriangles:"三角形数",hudParseBuild:"解析 / 構築",hudViewFov:"視距離 / FOV",hudFreeView:"自由 (~{dist}mm) / {fov}°",hudPresetView:"{preset} / FOV {fov}° (占有率 {coverage}%)",loadingParsing:"G-code を解析中...",loadingReadingGcode:"スライス済み G-code を読み込み中...",loadingReceivingPct:"G-code を受信中 ({pct}%)...",loadingReceivingMb:"G-code を受信中 ({mb} MB)...",loadingParsingFile:"{file} をバックグラウンド解析中...",loadingGeneratingSample:"マルチカラーサンプルを生成・解析中...",loadingReadingFile:"{file} を読み込み中...",loadingRendering:"HDR 環境を読み込み、2× レンダリングを実行中...",errParseFailed:"G-code 解析に失敗しました: {error}",errWorkerFailed:"G-code 解析ワーカーでエラーが発生しました",errLoadFailed:"G-code の読み込みに失敗しました: {error}",errRenderFailed:"レンダリングに失敗しました: {error}",emptyTitle:"G-code モデルがありません",emptySubtitle:"スライス後に「レンダリングへ送信」をクリックするか、.gcode ファイルをドラッグ＆ドロップしてください。",dropTitle:"ここに .gcode ファイルをドロップ",dropSubtitle:"OrcaSlicer / Bambu Studio / PrusaSlicer のマルチカラー G-code に対応",modalTitle:"実写ライティング＆物理視距離比較",pureResultBtn:"結果のみ表示",splitCompareBtn:"分割比較",exportPngBtn:"PNG 出力",closeBtn:"閉じる",altBeforeView:"通常インタラクティブ表示",altAfterView:"実写ライティング 2x 出力",badgeBefore:"通常表示",badgeAfter:"実写 2× スーパーサンプリング",modalViewFree:"自由視点 (~{dist}mm)",modalViewPreset:"{preset} · PPI {ppi} · FOV {fov}°",modalRenderStats:"内部 {ssW}×{ssH} → 出力 {w}×{h} ({ms} ms)",webglErrTitle:"WebGL2 コンテキストを初期化できません",webglErrDesc:"GRender は WebGL2 ハードウェアアクセラレーションが必要ですが、現在の環境で WebGL2 を作成できませんでした。",webglErrDetail:"詳細: {reason}",webglErrNoContext:"ブラウザまたは内蔵 WebView で WebGL2 コンテキストを作成できませんでした。",webglErrTipDriver:"GPU ドライバーが正しくインストールされ、OpenGL / WebGL2 に対応しているか確認してください。",webglErrTipWin:"Windows では Edge WebView2 の GPU ハードウェアアクセラレーションが有効か確認してください。",webglErrTipLinux:"Linux (WebKitGTK) では EGL / Mesa ドライバーや GPU サンドボックス設定を確認してください。",webglErrTipMac:"macOS ではグラフィックスアクセラレーションと WKWebView の状態を確認してください。",simDisclaimer:"Simulation depends heavily on parameters & filament optics; for reference only.",tabMaterial:"Material",tabLighting:"Lighting",tabSurface:"Surface",tabView:"View",matGroupPla:"PLA Series",matGroupEngineering:"General & Engineering",matGroupComposite:"Composite & Specialty",mat_abs:"ABS",mat_asa:"ASA",mat_tpu:"TPU 95A",mat_pa_nylon:"PA Nylon",mat_pc:"PC",mat_cf_filled:"CF-Filled",mat_wood_pla:"Wood PLA",advancedOpticsSummary:"Advanced Optical Coupling",viewingHint:"Locks FOV and camera distance to match true physical viewing scale on your monitor.",vcTop:"Top",vcBottom:"Bottom",vcFront:"Front",vcBack:"Back",vcLeft:"Left",vcRight:"Right",vcIsoTitle:"Isometric / Reset view",modalModeView:"View Mode",modalModeCompare:"Split Compare",zoomFit:"Fit",zoomOriginal:"1:1",zoomInTitle:"Zoom in (+)",zoomOutTitle:"Zoom out (−)",comparePanHint:"Scroll to zoom · Drag divider to compare · Right-drag or Space+Drag to pan",cavityBounceStrength:"Cavity inter-reflection",tdCouplingScale:"TD/h optical coupling",exposure:"Exposure"},ko:{pageTitle:"GRender — 3D 프린팅 G-code 사실적 조명 및 시거리 시뮬레이터",currentModelTitle:"현재 모델",generatingSample:"샘플 모델 생성 중...",noModel:"G-code 모델 없음",loadingGcode:"G-code 불러오는 중...",hidePanel:"패널 숨기기",showPanel:"패널 표시",sampleModel:"샘플 모델",openGcode:".gcode 열기",resetView:"시점 초기화",layersSuffix:"{count} 레이어",secStructure:"모델 및 구조 필터",showAllStructures:"모든 구조 표시(채움 및 서포트 포함)",showAllStructuresHint:"높은 프레임률을 유지하기 위해 내부 채움, 프라임 타워, 내부 서포트는 기본적으로 숨겨집니다.",secMaterial:"필라멘트 PBR 재질",mat_pla:"일반 PLA",mat_matte_pla:"매트 PLA",mat_silk_pla:"실크 PLA",mat_petg:"PETG",mat_translucent_pla:"반투명 PLA",tdTitle:"색상별 투과 거리 (TD)",tdModeOff:"불투명 (0.0)",tdModeNormal:"Material Default",tdModeTranslucent:"High TD 2×",tdModeCustom:"사용자 지정",tdBtnOff:"TD 끄기",tdBtnNormal:"Default",tdBtnTranslucent:"High TD 2×",tdFineTuneSummary:"필라멘트별 TD 미세 조정 (mm)",tdHint:"필라멘트 밝기에 따라 물리 TD를 할당하며 알베도 클램핑, 내벽 이중 투과 및 3×3 경사 산란을 계산합니다.",tdOffSummary:"TD 꺼짐",secDefects:"물리적 적층 결함 및 미세 표면",microJitter:"레이어 미세 지터 (±0.008mm)",zSeam:"Z-Seam 시작/종료 미세 흔적",gtaoOnRender:"렌더링 시 GTAO 틈새 음영 적용",flowGloss:"유량에 따른 광택 변화",grooveAo:"레이어 홈 미세 AO",secHdri:"HDR 환경 조명",hdri_studio:"스튜디오 소프트광",hdri_daylight:"자연 창광",hdri_warm:"실내 난색광",hdriRotation:"HDR 회전 각도",showHdriBg:"흐린 HDR 배경 표시",liveRealisticPreview:"실시간 조명 미리보기 (HDR + 그림자)",hdriFallbackWarn:"HDR 로드에 실패하여 RoomEnvironment 기본 조명으로 자동 전환되었습니다.",roomEnvFallbackTag:" (RoomEnvironment 대체)",secKeyLight:"사선 주광 및 레이어 그림자",keyLightAzimuth:"주광 방위각",keyLightElevation:"주광 고도각 (낮을수록 적층선 강조)",secViewing:"물리적 시거리 환산",view_free:"자유 시점",screenPpi:"화면 PPI",renderCta:"이미지 렌더링 (2× 슈퍼샘플링)",renderingCta:"2× 슈퍼샘플링 렌더링 중...",renderHint:"실제 조명과 시거리 조건에서 2× 슈퍼샘플링 오프스크린 렌더링을 수행하여 모아레를 줄이고 PNG로 내보냅니다.",hudDimensions:"크기 (mm)",hudSegments:"압출 세그먼트",hudTriangles:"삼각형 수",hudParseBuild:"파싱 / 빌드",hudViewFov:"시거리 / FOV",hudFreeView:"자유 (~{dist}mm) / {fov}°",hudPresetView:"{preset} / FOV {fov}° (점유 {coverage}%)",loadingParsing:"G-code 파싱 중...",loadingReadingGcode:"슬라이스된 G-code 읽는 중...",loadingReceivingPct:"G-code 수신 중 ({pct}%)...",loadingReceivingMb:"G-code 수신 중 ({mb} MB)...",loadingParsingFile:"{file} 백그라운드 파싱 중...",loadingGeneratingSample:"멀티컬러 샘플 생성 및 파싱 중...",loadingReadingFile:"{file} 읽는 중...",loadingRendering:"HDR 환경 로드 및 2× 슈퍼샘플링 렌더링 중...",errParseFailed:"G-code 파싱 실패: {error}",errWorkerFailed:"G-code 파싱 워커 오류 발생",errLoadFailed:"G-code 로드 실패: {error}",errRenderFailed:"렌더링 실패: {error}",emptyTitle:"G-code 모델 없음",emptySubtitle:"슬라이스 후 「렌더링으로 보내기」를 클릭하거나 .gcode 파일을 끌어다 놓으세요.",dropTitle:"여기에 .gcode 파일을 놓으세요",dropSubtitle:"OrcaSlicer / Bambu Studio / PrusaSlicer 멀티컬러 G-code 지원",modalTitle:"사실적 조명 및 물리 시거리 비교",pureResultBtn:"결과만 보기",splitCompareBtn:"분할 비교",exportPngBtn:"PNG 내보내기",closeBtn:"닫기",altBeforeView:"기본 인터랙티브 뷰",altAfterView:"사실적 조명 2x 결과",badgeBefore:"기본 뷰",badgeAfter:"사실적 2× 슈퍼샘플링",modalViewFree:"자유 시점 (~{dist}mm)",modalViewPreset:"{preset} · PPI {ppi} · FOV {fov}°",modalRenderStats:"내부 {ssW}×{ssH} → 출력 {w}×{h} ({ms} ms)",webglErrTitle:"WebGL2 렌더링 컨텍스트를 초기화할 수 없습니다",webglErrDesc:"GRender는 WebGL2 하드웨어 가속이 필요하지만 현재 환경에서 WebGL2 컨텍스트를 생성하지 못했습니다.",webglErrDetail:"세부 정보: {reason}",webglErrNoContext:"브라우저 또는 내장 WebView가 WebGL2 컨텍스트를 생성하지 못했습니다.",webglErrTipDriver:"그래픽 드라이버가 올바르게 설치되어 OpenGL / WebGL2를 지원하는지 확인하세요.",webglErrTipWin:"Windows에서는 Edge WebView2 GPU 하드웨어 가속이 활성화되어 있는지 확인하세요.",webglErrTipLinux:"Linux(WebKitGTK)에서는 EGL / Mesa 드라이버 또는 GPU 샌드박스 설정을 확인하세요.",webglErrTipMac:"macOS에서는 시스템 그래픽 가속 및 WKWebView 상태를 확인하세요.",simDisclaimer:"Simulation depends heavily on parameters & filament optics; for reference only.",tabMaterial:"Material",tabLighting:"Lighting",tabSurface:"Surface",tabView:"View",matGroupPla:"PLA Series",matGroupEngineering:"General & Engineering",matGroupComposite:"Composite & Specialty",mat_abs:"ABS",mat_asa:"ASA",mat_tpu:"TPU 95A",mat_pa_nylon:"PA Nylon",mat_pc:"PC",mat_cf_filled:"CF-Filled",mat_wood_pla:"Wood PLA",advancedOpticsSummary:"Advanced Optical Coupling",viewingHint:"Locks FOV and camera distance to match true physical viewing scale on your monitor.",vcTop:"Top",vcBottom:"Bottom",vcFront:"Front",vcBack:"Back",vcLeft:"Left",vcRight:"Right",vcIsoTitle:"Isometric / Reset view",modalModeView:"View Mode",modalModeCompare:"Split Compare",zoomFit:"Fit",zoomOriginal:"1:1",zoomInTitle:"Zoom in (+)",zoomOutTitle:"Zoom out (−)",comparePanHint:"Scroll to zoom · Drag divider to compare · Right-drag or Space+Drag to pan",cavityBounceStrength:"Cavity inter-reflection",tdCouplingScale:"TD/h optical coupling",exposure:"Exposure"},de:{pageTitle:"GRender — Fotorealistischer 3D-Druck G-code Licht- & Sehdistanz-Simulator",currentModelTitle:"Aktuelles Modell",generatingSample:"Beispielmodell wird erstellt...",noModel:"Kein G-code-Modell",loadingGcode:"G-code wird geladen...",hidePanel:"Panel ausblenden",showPanel:"Panel einblenden",sampleModel:"Beispielmodell",openGcode:".gcode öffnen",resetView:"Ansicht zurücksetzen",layersSuffix:"{count} Schichten",secStructure:"Modell- & Strukturfilter",showAllStructures:"Alle Strukturen anzeigen (Infill & Stützen)",showAllStructuresHint:"Internes Infill, Reinigungsturm und innere Stützen werden standardmäßig für hohe Bildraten ausgeblendet.",secMaterial:"Filament-PBR-Material",mat_pla:"Standard-PLA",mat_matte_pla:"Mattes PLA",mat_silk_pla:"Seiden-PLA",mat_petg:"PETG",mat_translucent_pla:"Transluzentes PLA",tdTitle:"Farbabhängige Transmission (TD)",tdModeOff:"Opak (0.0)",tdModeNormal:"Material Default",tdModeTranslucent:"High TD 2×",tdModeCustom:"Benutzerdefiniert",tdBtnOff:"TD Aus",tdBtnNormal:"Default",tdBtnTranslucent:"High TD 2×",tdFineTuneSummary:"TD-Feinabstimmung pro Filament (mm)",tdHint:"Weist physikalische TD nach Luminanz zu inkl. Albedo-Begrenzung, Dual-Pass-Innenwandtransmission und 3×3-Neigungsstreuung.",tdOffSummary:"TD Aus",secDefects:"Physikalische Mikro-Oberfläche",microJitter:"Schicht-Mikrojitter (±0.008mm)",zSeam:"Z-Naht Start-/Stopp-Mikromarken",gtaoOnRender:"GTAO-Fugenschatten beim Rendern",flowGloss:"Flussabhängiger Glanz",grooveAo:"Schichtfugen-Mikro-AO",secHdri:"HDR-Umgebungsbeleuchtung",hdri_studio:"Studio-Softbox",hdri_daylight:"Tageslicht",hdri_warm:"Warmes Innenlicht",hdriRotation:"HDR-Drehung",showHdriBg:"Unscharfen HDR-Hintergrund zeigen",liveRealisticPreview:"Echtzeit-Lichtvorschau (HDR + Schatten)",hdriFallbackWarn:"HDR konnte nicht geladen werden; Rückfall auf RoomEnvironment-Beleuchtung.",roomEnvFallbackTag:" (RoomEnvironment-Fallback)",secKeyLight:"Schräges Hauptlicht & Schichtschatten",keyLightAzimuth:"Azimut des Hauptlichts",keyLightElevation:"Höhenwinkel (flach betont Schichtlinien)",secViewing:"Physikalischer Betrachtungsabstand",view_free:"Freie Ansicht",screenPpi:"Bildschirm-PPI",renderCta:"Bild rendern (2× Supersampling)",renderingCta:"2× Supersampling wird gerendert...",renderHint:"Rendert ein 2× supersampled Vergleichsbild mit physikalischem Licht und Sehdistanz ohne Moiré und ermöglicht PNG-Export.",hudDimensions:"Größe (mm)",hudSegments:"Extrusionsseg.",hudTriangles:"Dreiecke",hudParseBuild:"Parse / Bau",hudViewFov:"Abstand / FOV",hudFreeView:"Frei (~{dist}mm) / {fov}°",hudPresetView:"{preset} / FOV {fov}° ({coverage}% Höhe)",loadingParsing:"G-code wird geparst...",loadingReadingGcode:"Geslicter G-code wird gelesen...",loadingReceivingPct:"G-code wird empfangen ({pct}%)...",loadingReceivingMb:"G-code wird empfangen ({mb} MB)...",loadingParsingFile:"{file} wird im Hintergrund geparst...",loadingGeneratingSample:"Mehrfarbiges Beispiel wird erstellt...",loadingReadingFile:"{file} wird gelesen...",loadingRendering:"HDR-Umgebung wird geladen und 2× gerendert...",errParseFailed:"G-code-Analyse fehlgeschlagen: {error}",errWorkerFailed:"Fehler im G-code-Parser-Worker",errLoadFailed:"G-code konnte nicht geladen werden: {error}",errRenderFailed:"Rendering fehlgeschlagen: {error}",emptyTitle:"Kein G-code-Modell",emptySubtitle:"Kein G-code geladen. Slicen und „An Render senden“ klicken oder .gcode-Datei hier ablegen.",dropTitle:".gcode-Datei hier ablegen",dropSubtitle:"Unterstützt mehrfarbigen G-code von OrcaSlicer / Bambu Studio / PrusaSlicer",modalTitle:"Licht- & Sehdistanz-Rendervergleich",pureResultBtn:"Nur Ergebnis",splitCompareBtn:"Geteilter Vergleich",exportPngBtn:"PNG exportieren",closeBtn:"Schließen",altBeforeView:"Interaktive Basisansicht",altAfterView:"Fotorealistisches 2×-Bild",badgeBefore:"Interaktive Ansicht",badgeAfter:"Realistisch 2× Supersampling",modalViewFree:"Freie Ansicht (~{dist}mm)",modalViewPreset:"{preset} · PPI {ppi} · FOV {fov}°",modalRenderStats:"Intern {ssW}×{ssH} → Ausgabe {w}×{h} ({ms} ms)",webglErrTitle:"WebGL2-Rendering-Kontext konnte nicht initialisiert werden",webglErrDesc:"GRender benötigt WebGL2-Hardwarebeschleunigung, aber die Host-Umgebung konnte keinen WebGL2-Kontext erstellen.",webglErrDetail:"Details: {reason}",webglErrNoContext:"Browser oder WebView konnte keinen WebGL2-Kontext erstellen.",webglErrTipDriver:"Prüfen Sie, ob Grafiktreiber installiert sind und OpenGL / WebGL2 unterstützen.",webglErrTipWin:"Prüfen Sie unter Windows die GPU-Hardwarebeschleunigung von Edge WebView2.",webglErrTipLinux:"Prüfen Sie unter Linux (WebKitGTK) EGL / Mesa-Treiber oder GPU-Sandbox-Einstellungen.",webglErrTipMac:"Prüfen Sie unter macOS die System-Grafikbeschleunigung und WKWebView.",simDisclaimer:"Simulation depends heavily on parameters & filament optics; for reference only.",tabMaterial:"Material",tabLighting:"Lighting",tabSurface:"Surface",tabView:"View",matGroupPla:"PLA Series",matGroupEngineering:"General & Engineering",matGroupComposite:"Composite & Specialty",mat_abs:"ABS",mat_asa:"ASA",mat_tpu:"TPU 95A",mat_pa_nylon:"PA Nylon",mat_pc:"PC",mat_cf_filled:"CF-Filled",mat_wood_pla:"Wood PLA",advancedOpticsSummary:"Advanced Optical Coupling",viewingHint:"Locks FOV and camera distance to match true physical viewing scale on your monitor.",vcTop:"Top",vcBottom:"Bottom",vcFront:"Front",vcBack:"Back",vcLeft:"Left",vcRight:"Right",vcIsoTitle:"Isometric / Reset view",modalModeView:"View Mode",modalModeCompare:"Split Compare",zoomFit:"Fit",zoomOriginal:"1:1",zoomInTitle:"Zoom in (+)",zoomOutTitle:"Zoom out (−)",comparePanHint:"Scroll to zoom · Drag divider to compare · Right-drag or Space+Drag to pan",cavityBounceStrength:"Cavity inter-reflection",tdCouplingScale:"TD/h optical coupling",exposure:"Exposure"},fr:{pageTitle:"GRender — Simulateur réaliste d’éclairage et de distance G-code",currentModelTitle:"Modèle actuel",generatingSample:"Génération du modèle exemple...",noModel:"Aucun modèle G-code",loadingGcode:"Chargement du G-code...",hidePanel:"Masquer le panneau",showPanel:"Afficher le panneau",sampleModel:"Modèle exemple",openGcode:"Ouvrir .gcode",resetView:"Réinitialiser la vue",layersSuffix:"{count} couches",secStructure:"Filtrage du modèle et des structures",showAllStructures:"Afficher toutes les structures (remplissage & supports)",showAllStructuresHint:"Le remplissage interne, la tour de purge et les supports internes sont masqués par défaut pour garder une fluidité élevée.",secMaterial:"Matériau PBR du filament",mat_pla:"PLA standard",mat_matte_pla:"PLA mat",mat_silk_pla:"PLA soie",mat_petg:"PETG",mat_translucent_pla:"PLA translucide",tdTitle:"Transmission par couleur (TD)",tdModeOff:"Opaque (0.0)",tdModeNormal:"Material Default",tdModeTranslucent:"High TD 2×",tdModeCustom:"Personnalisé",tdBtnOff:"TD Désactivé",tdBtnNormal:"Default",tdBtnTranslucent:"High TD 2×",tdFineTuneSummary:"Réglage fin TD par filament (mm)",tdHint:"Attribue la TD physique selon la luminance avec écrêtage d’albédo, transmission double-passe et diffusion de pente 3×3.",tdOffSummary:"TD Désactivé",secDefects:"Défauts physiques et micro-surface",microJitter:"Micro-gigue inter-couches (±0.008mm)",zSeam:"Micro-marques de jointure Z",gtaoOnRender:"Ombres de creux GTAO au rendu",flowGloss:"Variation de brillance selon le débit",grooveAo:"Micro-AO des sillons de couche",secHdri:"Éclairage d’environnement HDR",hdri_studio:"Studio doux",hdri_daylight:"Lumière du jour",hdri_warm:"Intérieur chaud",hdriRotation:"Rotation HDR",showHdriBg:"Afficher l’arrière-plan HDR flouté",liveRealisticPreview:"Aperçu réaliste temps réel (HDR + Ombres)",hdriFallbackWarn:"Échec du chargement HDR ; bascule automatique vers RoomEnvironment.",roomEnvFallbackTag:" (Repli RoomEnvironment)",secKeyLight:"Lumière clé oblique et ombres de couches",keyLightAzimuth:"Azimut de la lumière clé",keyLightElevation:"Élévation (angle bas révèle les couches)",secViewing:"Distance d’observation physique",view_free:"Vue libre",screenPpi:"PPI écran",renderCta:"Rendu haute qualité (2×)",renderingCta:"Rendu 2× en cours...",renderHint:"Effectue un rendu hors-écran suréchantillonné 2× sous éclairage physique et distance réelle, sans moiré, exportable en PNG.",hudDimensions:"Dimensions (mm)",hudSegments:"Segments",hudTriangles:"Triangles",hudParseBuild:"Analyse / Constr.",hudViewFov:"Dist. / FOV",hudFreeView:"Libre (~{dist}mm) / {fov}°",hudPresetView:"{preset} / FOV {fov}° ({coverage}%)",loadingParsing:"Analyse du G-code...",loadingReadingGcode:"Lecture du G-code tranché...",loadingReceivingPct:"Réception du G-code ({pct}%)...",loadingReceivingMb:"Réception du G-code ({mb} Mo)...",loadingParsingFile:"Analyse en arrière-plan de {file}...",loadingGeneratingSample:"Génération et analyse de l’exemple...",loadingReadingFile:"Lecture de {file}...",loadingRendering:"Chargement HDR et rendu suréchantillonné 2×...",errParseFailed:"Échec de l’analyse G-code : {error}",errWorkerFailed:"Erreur du thread d’analyse G-code",errLoadFailed:"Échec du chargement G-code : {error}",errRenderFailed:"Échec du rendu : {error}",emptyTitle:"Aucun modèle G-code",emptySubtitle:"Tranchez un modèle puis cliquez sur « Envoyer au rendu » ou déposez un fichier .gcode ici.",dropTitle:"Déposez le fichier .gcode ici",dropSubtitle:"Compatible G-code multicouleur OrcaSlicer / Bambu Studio / PrusaSlicer",modalTitle:"Comparaison éclairage réaliste & distance réelle",pureResultBtn:"Résultat seul",splitCompareBtn:"Comparaison scindée",exportPngBtn:"Exporter PNG",closeBtn:"Fermer",altBeforeView:"Vue interactive initiale",altAfterView:"Rendu réaliste 2×",badgeBefore:"Vue interactive",badgeAfter:"Réaliste 2× suréchantillonné",modalViewFree:"Vue libre (~{dist}mm)",modalViewPreset:"{preset} · PPI {ppi} · FOV {fov}°",modalRenderStats:"Interne {ssW}×{ssH} → Sortie {w}×{h} ({ms} ms)",webglErrTitle:"Impossible d’initialiser le contexte WebGL2",webglErrDesc:"GRender nécessite l’accélération matérielle WebGL2, mais l’environnement hôte n’a pas pu créer de contexte WebGL2.",webglErrDetail:"Détails : {reason}",webglErrNoContext:"Le navigateur ou la WebView intégrée n’a pas pu créer de contexte WebGL2.",webglErrTipDriver:"Vérifiez que les pilotes graphiques sont installés et compatibles OpenGL / WebGL2.",webglErrTipWin:"Sous Windows, vérifiez que l’accélération GPU d’Edge WebView2 est activée.",webglErrTipLinux:"Sous Linux (WebKitGTK), vérifiez les pilotes EGL / Mesa ou le bac à sable GPU.",webglErrTipMac:"Sous macOS, vérifiez l’accélération graphique système et l’état de WKWebView.",simDisclaimer:"Simulation depends heavily on parameters & filament optics; for reference only.",tabMaterial:"Material",tabLighting:"Lighting",tabSurface:"Surface",tabView:"View",matGroupPla:"PLA Series",matGroupEngineering:"General & Engineering",matGroupComposite:"Composite & Specialty",mat_abs:"ABS",mat_asa:"ASA",mat_tpu:"TPU 95A",mat_pa_nylon:"PA Nylon",mat_pc:"PC",mat_cf_filled:"CF-Filled",mat_wood_pla:"Wood PLA",advancedOpticsSummary:"Advanced Optical Coupling",viewingHint:"Locks FOV and camera distance to match true physical viewing scale on your monitor.",vcTop:"Top",vcBottom:"Bottom",vcFront:"Front",vcBack:"Back",vcLeft:"Left",vcRight:"Right",vcIsoTitle:"Isometric / Reset view",modalModeView:"View Mode",modalModeCompare:"Split Compare",zoomFit:"Fit",zoomOriginal:"1:1",zoomInTitle:"Zoom in (+)",zoomOutTitle:"Zoom out (−)",comparePanHint:"Scroll to zoom · Drag divider to compare · Right-drag or Space+Drag to pan",cavityBounceStrength:"Cavity inter-reflection",tdCouplingScale:"TD/h optical coupling",exposure:"Exposure"},es:{pageTitle:"GRender — Simulador fotorrealista de iluminación y distancia G-code",currentModelTitle:"Modelo actual",generatingSample:"Generando modelo de ejemplo...",noModel:"Sin modelo G-code",loadingGcode:"Cargando G-code...",hidePanel:"Ocultar panel",showPanel:"Mostrar panel",sampleModel:"Modelo ejemplo",openGcode:"Abrir .gcode",resetView:"Restablecer vista",layersSuffix:"{count} capas",secStructure:"Filtro de modelo y estructuras",showAllStructures:"Mostrar todas las estructuras (relleno y soportes)",showAllStructuresHint:"El relleno interno, la torre de purga y los soportes internos se ocultan por defecto para mantener altos FPS.",secMaterial:"Material PBR del filamento",mat_pla:"PLA estándar",mat_matte_pla:"PLA mate",mat_silk_pla:"PLA seda",mat_petg:"PETG",mat_translucent_pla:"PLA translúcido",tdTitle:"Transmisión por color (TD)",tdModeOff:"Opaco (0.0)",tdModeNormal:"Material Default",tdModeTranslucent:"High TD 2×",tdModeCustom:"Personalizado",tdBtnOff:"TD Desactivado",tdBtnNormal:"Default",tdBtnTranslucent:"High TD 2×",tdFineTuneSummary:"Ajuste fino de TD por filamento (mm)",tdHint:"Asigna TD físico según luminancia con límite de albedo, transmisión interna de doble paso y dispersión 3×3.",tdOffSummary:"TD Desactivado",secDefects:"Defectos físicos y microsuperficie",microJitter:"Microvibración entre capas (±0.008mm)",zSeam:"Micromarcas de costura Z",gtaoOnRender:"Sombras de grieta GTAO al renderizar",flowGloss:"Variación de brillo por flujo",grooveAo:"Micro-AO de surco entre capas",secHdri:"Iluminación ambiental HDR",hdri_studio:"Estudio suave",hdri_daylight:"Luz natural",hdri_warm:"Interior cálido",hdriRotation:"Rotación HDR",showHdriBg:"Mostrar fondo HDR difuminado",liveRealisticPreview:"Vista realista en vivo (HDR + Sombras)",hdriFallbackWarn:"Error al cargar HDR; se usó RoomEnvironment como respaldo.",roomEnvFallbackTag:" (Respaldo RoomEnvironment)",secKeyLight:"Luz principal oblicua y sombras de capa",keyLightAzimuth:"Azimut de luz principal",keyLightElevation:"Elevación (ángulo bajo resalta capas)",secViewing:"Distancia física de visualización",view_free:"Vista libre",screenPpi:"PPI pantalla",renderCta:"Renderizar imagen (2×)",renderingCta:"Renderizando 2× supermuestreo...",renderHint:"Genera una comparativa 2× supermuestreada con luz física y distancia real, reduciendo moiré y permitiendo exportar PNG.",hudDimensions:"Tamaño (mm)",hudSegments:"Segmentos",hudTriangles:"Triángulos",hudParseBuild:"Análisis / Constr.",hudViewFov:"Dist. / FOV",hudFreeView:"Libre (~{dist}mm) / {fov}°",hudPresetView:"{preset} / FOV {fov}° ({coverage}%)",loadingParsing:"Analizando G-code...",loadingReadingGcode:"Leyendo G-code laminado...",loadingReceivingPct:"Recibiendo G-code ({pct}%)...",loadingReceivingMb:"Recibiendo G-code ({mb} MB)...",loadingParsingFile:"Analizando {file} en segundo plano...",loadingGeneratingSample:"Generando y analizando ejemplo multicolor...",loadingReadingFile:"Leyendo {file}...",loadingRendering:"Cargando entorno HDR y renderizando 2×...",errParseFailed:"Error al analizar G-code: {error}",errWorkerFailed:"Error en el trabajador de análisis G-code",errLoadFailed:"Error al cargar G-code: {error}",errRenderFailed:"Error de renderizado: {error}",emptyTitle:"Sin modelo G-code",emptySubtitle:"Lamina un modelo y pulsa «Enviar a renderizar» o arrastra un archivo .gcode aquí.",dropTitle:"Suelta el archivo .gcode aquí",dropSubtitle:"Compatible con G-code multicolor de OrcaSlicer / Bambu Studio / PrusaSlicer",modalTitle:"Comparativa de iluminación realista y distancia física",pureResultBtn:"Solo resultado",splitCompareBtn:"Comparar",exportPngBtn:"Exportar PNG",closeBtn:"Cerrar",altBeforeView:"Vista interactiva original",altAfterView:"Renderizado realista 2×",badgeBefore:"Vista interactiva",badgeAfter:"Realista 2× supermuestreado",modalViewFree:"Vista libre (~{dist}mm)",modalViewPreset:"{preset} · PPI {ppi} · FOV {fov}°",modalRenderStats:"Interno {ssW}×{ssH} → Salida {w}×{h} ({ms} ms)",webglErrTitle:"No se pudo inicializar el contexto WebGL2",webglErrDesc:"GRender requiere aceleración por hardware WebGL2, pero el entorno actual no pudo crear el contexto WebGL2.",webglErrDetail:"Detalles: {reason}",webglErrNoContext:"El navegador o WebView integrado no pudo crear un contexto WebGL2.",webglErrTipDriver:"Verifica que los controladores gráficos estén instalados y soporten OpenGL / WebGL2.",webglErrTipWin:"En Windows, comprueba que Edge WebView2 tenga habilitada la aceleración GPU.",webglErrTipLinux:"En Linux (WebKitGTK), revisa los controladores EGL / Mesa o el sandbox GPU.",webglErrTipMac:"En macOS, verifica la aceleración gráfica del sistema y WKWebView.",simDisclaimer:"Simulation depends heavily on parameters & filament optics; for reference only.",tabMaterial:"Material",tabLighting:"Lighting",tabSurface:"Surface",tabView:"View",matGroupPla:"PLA Series",matGroupEngineering:"General & Engineering",matGroupComposite:"Composite & Specialty",mat_abs:"ABS",mat_asa:"ASA",mat_tpu:"TPU 95A",mat_pa_nylon:"PA Nylon",mat_pc:"PC",mat_cf_filled:"CF-Filled",mat_wood_pla:"Wood PLA",advancedOpticsSummary:"Advanced Optical Coupling",viewingHint:"Locks FOV and camera distance to match true physical viewing scale on your monitor.",vcTop:"Top",vcBottom:"Bottom",vcFront:"Front",vcBack:"Back",vcLeft:"Left",vcRight:"Right",vcIsoTitle:"Isometric / Reset view",modalModeView:"View Mode",modalModeCompare:"Split Compare",zoomFit:"Fit",zoomOriginal:"1:1",zoomInTitle:"Zoom in (+)",zoomOutTitle:"Zoom out (−)",comparePanHint:"Scroll to zoom · Drag divider to compare · Right-drag or Space+Drag to pan",cavityBounceStrength:"Cavity inter-reflection",tdCouplingScale:"TD/h optical coupling",exposure:"Exposure"},it:{pageTitle:"GRender — Simulatore fotorealistico di illuminazione e distanza G-code",currentModelTitle:"Modello attuale",generatingSample:"Generazione modello di esempio...",noModel:"Nessun modello G-code",loadingGcode:"Caricamento G-code...",hidePanel:"Nascondi pannello",showPanel:"Mostra pannello",sampleModel:"Modello esempio",openGcode:"Apri .gcode",resetView:"Reimposta vista",layersSuffix:"{count} layer",secStructure:"Filtro modello e strutture",showAllStructures:"Mostra tutte le strutture (riempimento e supporti)",showAllStructuresHint:"Riempimento interno, torre di spurgo e supporti interni sono esclusi di default per mantenere alto il framerate.",secMaterial:"Materiale PBR filamento",mat_pla:"PLA standard",mat_matte_pla:"PLA opaco",mat_silk_pla:"PLA seta",mat_petg:"PETG",mat_translucent_pla:"PLA traslucido",tdTitle:"Trasmissione per colore (TD)",tdModeOff:"Opaco (0.0)",tdModeNormal:"Material Default",tdModeTranslucent:"High TD 2×",tdModeCustom:"Personalizzato",tdBtnOff:"TD Off",tdBtnNormal:"Default",tdBtnTranslucent:"High TD 2×",tdFineTuneSummary:"Regolazione fine TD per filamento (mm)",tdHint:"Assegna TD fisico per luminanza con clamp dell’albedo, trasmissione interna a doppio passaggio e scattering 3×3.",tdOffSummary:"TD Off",secDefects:"Difetti fisici e micro-superficie",microJitter:"Micro-jitter tra layer (±0.008mm)",zSeam:"Micro-segni cucitura Z-Seam",gtaoOnRender:"Ombre fessura GTAO in rendering",flowGloss:"Variazione lucentezza da flusso",grooveAo:"Micro-AO solchi tra layer",secHdri:"Illuminazione ambientale HDR",hdri_studio:"Studio morbido",hdri_daylight:"Luce naturale",hdri_warm:"Interno caldo",hdriRotation:"Rotazione HDR",showHdriBg:"Mostra sfondo HDR sfocato",liveRealisticPreview:"Anteprima realistica live (HDR + Ombre)",hdriFallbackWarn:"Caricamento HDR fallito; fallback automatico a RoomEnvironment.",roomEnvFallbackTag:" (Fallback RoomEnvironment)",secKeyLight:"Luce principale obliqua e ombre layer",keyLightAzimuth:"Azimut luce principale",keyLightElevation:"Elevazione (bassa evidenzia i layer)",secViewing:"Distanza fisica di osservazione",view_free:"Vista libera",screenPpi:"PPI schermo",renderCta:"Renderizza immagine (2× SSAA)",renderingCta:"Rendering 2× in corso...",renderHint:"Esegue un rendering off-screen 2× con illuminazione fisica e distanza reale, riducendo il moiré con esportazione PNG.",hudDimensions:"Dimensioni (mm)",hudSegments:"Segmenti",hudTriangles:"Triangoli",hudParseBuild:"Analisi / Costr.",hudViewFov:"Dist. / FOV",hudFreeView:"Libera (~{dist}mm) / {fov}°",hudPresetView:"{preset} / FOV {fov}° ({coverage}%)",loadingParsing:"Analisi G-code...",loadingReadingGcode:"Lettura G-code generato...",loadingReceivingPct:"Ricezione G-code ({pct}%)...",loadingReceivingMb:"Ricezione G-code ({mb} MB)...",loadingParsingFile:"Analisi in background di {file}...",loadingGeneratingSample:"Generazione e analisi esempio multicolore...",loadingReadingFile:"Lettura {file}...",loadingRendering:"Caricamento HDR e rendering 2×...",errParseFailed:"Analisi G-code fallita: {error}",errWorkerFailed:"Errore nel worker di analisi G-code",errLoadFailed:"Caricamento G-code fallito: {error}",errRenderFailed:"Rendering fallito: {error}",emptyTitle:"Nessun modello G-code",emptySubtitle:"Esegui lo slicing e clicca «Invia al render» oppure trascina qui un file .gcode.",dropTitle:"Rilascia qui il file .gcode",dropSubtitle:"Supporta G-code multicolore OrcaSlicer / Bambu Studio / PrusaSlicer",modalTitle:"Confronto illuminazione realistica e distanza fisica",pureResultBtn:"Solo risultato",splitCompareBtn:"Confronto diviso",exportPngBtn:"Esporta PNG",closeBtn:"Chiudi",altBeforeView:"Vista interattiva originale",altAfterView:"Rendering realistico 2×",badgeBefore:"Vista interattiva",badgeAfter:"Realistico 2× supersampled",modalViewFree:"Vista libera (~{dist}mm)",modalViewPreset:"{preset} · PPI {ppi} · FOV {fov}°",modalRenderStats:"Interno {ssW}×{ssH} → Output {w}×{h} ({ms} ms)",webglErrTitle:"Impossibile inizializzare il contesto WebGL2",webglErrDesc:"GRender richiede accelerazione hardware WebGL2, ma l’ambiente host non è riuscito a creare un contesto WebGL2.",webglErrDetail:"Dettagli: {reason}",webglErrNoContext:"Il browser o WebView integrato non ha creato un contesto WebGL2.",webglErrTipDriver:"Verifica che i driver grafici siano installati e supportino OpenGL / WebGL2.",webglErrTipWin:"Su Windows, verifica che l’accelerazione GPU di Edge WebView2 sia attiva.",webglErrTipLinux:"Su Linux (WebKitGTK), controlla i driver EGL / Mesa o la sandbox GPU.",webglErrTipMac:"Su macOS, controlla l’accelerazione grafica di sistema e WKWebView.",simDisclaimer:"Simulation depends heavily on parameters & filament optics; for reference only.",tabMaterial:"Material",tabLighting:"Lighting",tabSurface:"Surface",tabView:"View",matGroupPla:"PLA Series",matGroupEngineering:"General & Engineering",matGroupComposite:"Composite & Specialty",mat_abs:"ABS",mat_asa:"ASA",mat_tpu:"TPU 95A",mat_pa_nylon:"PA Nylon",mat_pc:"PC",mat_cf_filled:"CF-Filled",mat_wood_pla:"Wood PLA",advancedOpticsSummary:"Advanced Optical Coupling",viewingHint:"Locks FOV and camera distance to match true physical viewing scale on your monitor.",vcTop:"Top",vcBottom:"Bottom",vcFront:"Front",vcBack:"Back",vcLeft:"Left",vcRight:"Right",vcIsoTitle:"Isometric / Reset view",modalModeView:"View Mode",modalModeCompare:"Split Compare",zoomFit:"Fit",zoomOriginal:"1:1",zoomInTitle:"Zoom in (+)",zoomOutTitle:"Zoom out (−)",comparePanHint:"Scroll to zoom · Drag divider to compare · Right-drag or Space+Drag to pan",cavityBounceStrength:"Cavity inter-reflection",tdCouplingScale:"TD/h optical coupling",exposure:"Exposure"},pt_BR:{pageTitle:"GRender — Simulador fotorrealista de iluminação e distância G-code",currentModelTitle:"Modelo atual",generatingSample:"Gerando modelo de exemplo...",noModel:"Nenhum modelo G-code",loadingGcode:"Carregando G-code...",hidePanel:"Ocultar painel",showPanel:"Mostrar painel",sampleModel:"Modelo exemplo",openGcode:"Abrir .gcode",resetView:"Redefinir visão",layersSuffix:"{count} camadas",secStructure:"Filtro de modelo e estruturas",showAllStructures:"Mostrar todas as estruturas (preenchimento e suportes)",showAllStructuresHint:"Preenchimento interno, torre de purga e suportes internos são ocultados por padrão para manter alto FPS.",secMaterial:"Material PBR do filamento",mat_pla:"PLA padrão",mat_matte_pla:"PLA fosco",mat_silk_pla:"PLA seda",mat_petg:"PETG",mat_translucent_pla:"PLA translúcido",tdTitle:"Transmissão por cor (TD)",tdModeOff:"Opaco (0.0)",tdModeNormal:"Material Default",tdModeTranslucent:"High TD 2×",tdModeCustom:"Personalizado",tdBtnOff:"TD Desligado",tdBtnNormal:"Default",tdBtnTranslucent:"High TD 2×",tdFineTuneSummary:"Ajuste fino de TD por filamento (mm)",tdHint:"Atribui TD físico por luminância com limitação de albedo, transmissão interna dupla e espalhamento 3×3.",tdOffSummary:"TD Desligado",secDefects:"Defeitos físicos e microsuperfície",microJitter:"Microtremor entre camadas (±0.008mm)",zSeam:"Micromarcas de costura Z",gtaoOnRender:"Sombras GTAO nas frestas ao renderizar",flowGloss:"Variação de brilho por fluxo",grooveAo:"Micro-AO dos sulcos de camada",secHdri:"Iluminação ambiente HDR",hdri_studio:"Estúdio suave",hdri_daylight:"Luz natural",hdri_warm:"Interior quente",hdriRotation:"Rotação HDR",showHdriBg:"Mostrar fundo HDR desfocado",liveRealisticPreview:"Prévia realista ao vivo (HDR + Sombras)",hdriFallbackWarn:"Falha ao carregar HDR; alternado automaticamente para RoomEnvironment.",roomEnvFallbackTag:" (Fallback RoomEnvironment)",secKeyLight:"Luz principal oblíqua e sombras de camada",keyLightAzimuth:"Azimute da luz principal",keyLightElevation:"Elevação (ângulo baixo realça camadas)",secViewing:"Distância física de visualização",view_free:"Visão livre",screenPpi:"PPI da tela",renderCta:"Renderizar imagem (2× SSAA)",renderingCta:"Renderizando 2× superamostragem...",renderHint:"Renderiza comparação 2× off-screen sob iluminação física e distância real, reduzindo moiré com exportação PNG.",hudDimensions:"Tamanho (mm)",hudSegments:"Segmentos",hudTriangles:"Triângulos",hudParseBuild:"Análise / Constr.",hudViewFov:"Dist. / FOV",hudFreeView:"Livre (~{dist}mm) / {fov}°",hudPresetView:"{preset} / FOV {fov}° ({coverage}%)",loadingParsing:"Analisando G-code...",loadingReadingGcode:"Lendo G-code fatiado...",loadingReceivingPct:"Recebendo G-code ({pct}%)...",loadingReceivingMb:"Recebendo G-code ({mb} MB)...",loadingParsingFile:"Analisando {file} em segundo plano...",loadingGeneratingSample:"Gerando e analisando exemplo multicolorido...",loadingReadingFile:"Lendo {file}...",loadingRendering:"Carregando ambiente HDR e renderizando 2×...",errParseFailed:"Falha ao analisar G-code: {error}",errWorkerFailed:"Erro no worker de análise G-code",errLoadFailed:"Falha ao carregar G-code: {error}",errRenderFailed:"Falha na renderização: {error}",emptyTitle:"Sem modelo G-code",emptySubtitle:'Fatie um modelo e clique em "Enviar para Render" ou arraste um arquivo .gcode aqui.',dropTitle:"Solte o arquivo .gcode aqui",dropSubtitle:"Compatível com G-code multicolorido OrcaSlicer / Bambu Studio / PrusaSlicer",modalTitle:"Comparação de iluminação realista e distância física",pureResultBtn:"Somente resultado",splitCompareBtn:"Comparar",exportPngBtn:"Exportar PNG",closeBtn:"Fechar",altBeforeView:"Visão interativa original",altAfterView:"Renderização realista 2×",badgeBefore:"Visão interativa",badgeAfter:"Realista 2× superamostrado",modalViewFree:"Visão livre (~{dist}mm)",modalViewPreset:"{preset} · PPI {ppi} · FOV {fov}°",modalRenderStats:"Interno {ssW}×{ssH} → Saída {w}×{h} ({ms} ms)",webglErrTitle:"Não foi possível inicializar o contexto WebGL2",webglErrDesc:"O GRender requer aceleração por hardware WebGL2, mas o ambiente atual não pôde criar o contexto WebGL2.",webglErrDetail:"Detalhes: {reason}",webglErrNoContext:"O navegador ou WebView integrado não conseguiu criar um contexto WebGL2.",webglErrTipDriver:"Verifique se os drivers de vídeo estão instalados e oferecem suporte a OpenGL / WebGL2.",webglErrTipWin:"No Windows, verifique se a aceleração por GPU do Edge WebView2 está ativada.",webglErrTipLinux:"No Linux (WebKitGTK), verifique os drivers EGL / Mesa ou as restrições de sandbox de GPU.",webglErrTipMac:"No macOS, verifique a aceleração gráfica do sistema e o status do WKWebView.",simDisclaimer:"Simulation depends heavily on parameters & filament optics; for reference only.",tabMaterial:"Material",tabLighting:"Lighting",tabSurface:"Surface",tabView:"View",matGroupPla:"PLA Series",matGroupEngineering:"General & Engineering",matGroupComposite:"Composite & Specialty",mat_abs:"ABS",mat_asa:"ASA",mat_tpu:"TPU 95A",mat_pa_nylon:"PA Nylon",mat_pc:"PC",mat_cf_filled:"CF-Filled",mat_wood_pla:"Wood PLA",advancedOpticsSummary:"Advanced Optical Coupling",viewingHint:"Locks FOV and camera distance to match true physical viewing scale on your monitor.",vcTop:"Top",vcBottom:"Bottom",vcFront:"Front",vcBack:"Back",vcLeft:"Left",vcRight:"Right",vcIsoTitle:"Isometric / Reset view",modalModeView:"View Mode",modalModeCompare:"Split Compare",zoomFit:"Fit",zoomOriginal:"1:1",zoomInTitle:"Zoom in (+)",zoomOutTitle:"Zoom out (−)",comparePanHint:"Scroll to zoom · Drag divider to compare · Right-drag or Space+Drag to pan",cavityBounceStrength:"Cavity inter-reflection",tdCouplingScale:"TD/h optical coupling",exposure:"Exposure"},ru:{pageTitle:"GRender — Фотореалистичный симулятор освещения и дистанции просмотра G-code",currentModelTitle:"Текущая модель",generatingSample:"Создание примера...",noModel:"Нет модели G-code",loadingGcode:"Загрузка G-code...",hidePanel:"Скрыть панель",showPanel:"Показать панель",sampleModel:"Пример модели",openGcode:"Открыть .gcode",resetView:"Сброс камеры",layersSuffix:"{count} сл.",secStructure:"Фильтр модели и структур",showAllStructures:"Показать все структуры (заполнение и поддержки)",showAllStructuresHint:"Внутреннее заполнение, башня очистки и внутренние поддержки скрыты по умолчанию для высокого FPS.",secMaterial:"PBR-материал пластика",mat_pla:"Обычный PLA",mat_matte_pla:"Матовый PLA",mat_silk_pla:"Шелковый PLA",mat_petg:"PETG",mat_translucent_pla:"Полупрозр. PLA",tdTitle:"Светопропускание (TD)",tdModeOff:"Непрозрачный (0.0)",tdModeNormal:"Material Default",tdModeTranslucent:"High TD 2×",tdModeCustom:"Пользовательский",tdBtnOff:"Выкл. TD",tdBtnNormal:"Default",tdBtnTranslucent:"High TD 2×",tdFineTuneSummary:"Тонкая настройка TD по цветам (мм)",tdHint:"Назначает физический TD по яркости с ограничением альбедо, двойным внутренним пропусканием и рассеянием 3×3.",tdOffSummary:"TD выкл.",secDefects:"Физические дефекты и микрорельеф",microJitter:"Микродрожание слоев (±0.008мм)",zSeam:"Микроследы начала/конца Z-шва",gtaoOnRender:"Тени щелей GTAO при рендере",flowGloss:"Глянец от скорости потока",grooveAo:"Микро-AO межслойных канавок",secHdri:"HDR-освещение окружения",hdri_studio:"Студийный мягкий",hdri_daylight:"Дневной свет",hdri_warm:"Теплый свет",hdriRotation:"Поворот HDR",showHdriBg:"Размытый HDR-фон",liveRealisticPreview:"Реалистичный предпросмотр (HDR + тени)",hdriFallbackWarn:"Не удалось загрузить HDR; применен резервный свет RoomEnvironment.",roomEnvFallbackTag:" (резерв RoomEnvironment)",secKeyLight:"Косой ключевой свет и тени слоев",keyLightAzimuth:"Азимут ключевого света",keyLightElevation:"Угол подъема (низкий выявляет слои)",secViewing:"Физическая дистанция просмотра",view_free:"Свободный вид",screenPpi:"PPI экрана",renderCta:"Рендер изображения (2× SSAA)",renderingCta:"Рендеринг 2× суперсэмплинг...",renderHint:"Выполняет 2× суперсэмплинг с физическим светом и дистанцией просмотра, устраняя муар с экспортом в PNG.",hudDimensions:"Размер (мм)",hudSegments:"Сегменты",hudTriangles:"Треугольники",hudParseBuild:"Разбор / Постр.",hudViewFov:"Дист. / FOV",hudFreeView:"Своб. (~{dist}мм) / {fov}°",hudPresetView:"{preset} / FOV {fov}° ({coverage}%)",loadingParsing:"Разбор G-code...",loadingReadingGcode:"Чтение нарезанного G-code...",loadingReceivingPct:"Получение G-code ({pct}%)...",loadingReceivingMb:"Получение G-code ({mb} МБ)...",loadingParsingFile:"Фоновый разбор {file}...",loadingGeneratingSample:"Создание и разбор цветного примера...",loadingReadingFile:"Чтение {file}...",loadingRendering:"Загрузка HDR и 2× рендеринг...",errParseFailed:"Ошибка разбора G-code: {error}",errWorkerFailed:"Ошибка потока разбора G-code",errLoadFailed:"Ошибка загрузки G-code: {error}",errRenderFailed:"Ошибка рендера: {error}",emptyTitle:"Нет модели G-code",emptySubtitle:"Нарежьте модель и нажмите «Отправить в рендер» или перетащите файл .gcode сюда.",dropTitle:"Перетащите файл .gcode сюда",dropSubtitle:"Поддержка многоцветного G-code OrcaSlicer / Bambu Studio / PrusaSlicer",modalTitle:"Сравнение реалистичного света и дистанции просмотра",pureResultBtn:"Только результат",splitCompareBtn:"Сравнение",exportPngBtn:"Экспорт PNG",closeBtn:"Закрыть",altBeforeView:"Исходный интерактивный вид",altAfterView:"Реалистичный 2× рендер",badgeBefore:"Обычный вид",badgeAfter:"Реалистичный 2× SSAA",modalViewFree:"Свободный вид (~{dist}мм)",modalViewPreset:"{preset} · PPI {ppi} · FOV {fov}°",modalRenderStats:"Внутр. {ssW}×{ssH} → Вывод {w}×{h} ({ms} мс)",webglErrTitle:"Не удалось инициализировать контекст WebGL2",webglErrDesc:"Для GRender требуется аппаратное ускорение WebGL2, но текущая среда не смогла создать контекст WebGL2.",webglErrDetail:"Подробности: {reason}",webglErrNoContext:"Браузер или встроенный WebView не смог создать контекст WebGL2.",webglErrTipDriver:"Проверьте установку видеодрайверов и поддержку OpenGL / WebGL2.",webglErrTipWin:"В Windows убедитесь, что включено GPU-ускорение Edge WebView2.",webglErrTipLinux:"В Linux (WebKitGTK) проверьте драйверы EGL / Mesa и настройки GPU-песочницы.",webglErrTipMac:"В macOS проверьте системное графическое ускорение и состояние WKWebView.",simDisclaimer:"Simulation depends heavily on parameters & filament optics; for reference only.",tabMaterial:"Material",tabLighting:"Lighting",tabSurface:"Surface",tabView:"View",matGroupPla:"PLA Series",matGroupEngineering:"General & Engineering",matGroupComposite:"Composite & Specialty",mat_abs:"ABS",mat_asa:"ASA",mat_tpu:"TPU 95A",mat_pa_nylon:"PA Nylon",mat_pc:"PC",mat_cf_filled:"CF-Filled",mat_wood_pla:"Wood PLA",advancedOpticsSummary:"Advanced Optical Coupling",viewingHint:"Locks FOV and camera distance to match true physical viewing scale on your monitor.",vcTop:"Top",vcBottom:"Bottom",vcFront:"Front",vcBack:"Back",vcLeft:"Left",vcRight:"Right",vcIsoTitle:"Isometric / Reset view",modalModeView:"View Mode",modalModeCompare:"Split Compare",zoomFit:"Fit",zoomOriginal:"1:1",zoomInTitle:"Zoom in (+)",zoomOutTitle:"Zoom out (−)",comparePanHint:"Scroll to zoom · Drag divider to compare · Right-drag or Space+Drag to pan",cavityBounceStrength:"Cavity inter-reflection",tdCouplingScale:"TD/h optical coupling",exposure:"Exposure"}},N0={ca:{pageTitle:"GRender — Simulador fotorealista d’il·luminació i distància G-code",currentModelTitle:"Model actual",generatingSample:"Generant model d’exemple...",noModel:"Cap model G-code",loadingGcode:"Carregant G-code...",hidePanel:"Amaga el tauler",showPanel:"Mostra el tauler",sampleModel:"Model d’exemple",openGcode:"Obre .gcode",resetView:"Restableix la vista",layersSuffix:"{count} capes",secStructure:"Filtre de model i estructures",showAllStructures:"Mostra totes les estructures (emplenament i suports)",showAllStructuresHint:"L’emplenament intern, la torre de purga i els suports interns s’oculten per defecte per mantenir FPS alts.",secMaterial:"Material PBR del filament",mat_pla:"PLA estàndard",mat_matte_pla:"PLA mat",mat_silk_pla:"PLA seda",mat_petg:"PETG",mat_translucent_pla:"PLA translúcid",tdTitle:"Transmissió per color (TD)",tdModeOff:"Opac (0.0)",tdModeNormal:"Material Default",tdModeTranslucent:"High TD 2×",tdModeCustom:"Personalitzat",tdBtnOff:"TD desactivat",tdBtnNormal:"Default",tdBtnTranslucent:"High TD 2×",tdFineTuneSummary:"Ajust fi de TD per filament (mm)",tdHint:"Assigna TD físic per luminància amb límit d’albedo, transmissió interna doble i dispersió 3×3.",tdOffSummary:"TD desactivat",secDefects:"Defectes físics i microsuperfície",microJitter:"Microvibració entre capes (±0.008mm)",zSeam:"Micromarques de costura Z",gtaoOnRender:"Ombres GTAO en renderitzar",flowGloss:"Variació de brillantor per flux",grooveAo:"Micro-AO de solcs de capa",secHdri:"Il·luminació ambiental HDR",hdri_studio:"Estudi suau",hdri_daylight:"Llum natural",hdri_warm:"Interior càlid",hdriRotation:"Rotació HDR",showHdriBg:"Mostra fons HDR difuminat",liveRealisticPreview:"Previsualització realista (HDR + Ombres)",hdriFallbackWarn:"No s’ha pogut carregar l’HDR; s’utilitza RoomEnvironment.",roomEnvFallbackTag:" (Alternativa RoomEnvironment)",secKeyLight:"Llum principal obliqua i ombres de capa",keyLightAzimuth:"Azimut de la llum principal",keyLightElevation:"Elevació (angle baix ressalta capes)",secViewing:"Distància física de visualització",view_free:"Vista lliure",screenPpi:"PPI de pantalla",renderCta:"Renderitza imatge (2× SSAA)",renderingCta:"Renderitzant 2×...",renderHint:"Genera una comparativa 2× amb llum física i distància real, reduint el moiré i exportant en PNG.",hudDimensions:"Mida (mm)",hudSegments:"Segments",hudTriangles:"Triangles",hudParseBuild:"Anàlisi / Constr.",hudViewFov:"Dist. / FOV",hudFreeView:"Lliure (~{dist}mm) / {fov}°",hudPresetView:"{preset} / FOV {fov}° ({coverage}%)",loadingParsing:"Analitzant G-code...",loadingReadingGcode:"Llegint G-code...",loadingReceivingPct:"Rebent G-code ({pct}%)...",loadingReceivingMb:"Rebent G-code ({mb} MB)...",loadingParsingFile:"Analitzant {file} en segon pla...",loadingGeneratingSample:"Generant exemple multicolor...",loadingReadingFile:"Llegint {file}...",loadingRendering:"Carregant HDR i renderitzant 2×...",errParseFailed:"Error en analitzar G-code: {error}",errWorkerFailed:"Error al worker d’anàlisi G-code",errLoadFailed:"Error en carregar G-code: {error}",errRenderFailed:"Error de renderització: {error}",emptyTitle:"Cap model G-code",emptySubtitle:"Feu el tall i feu clic a «Envia a renderització» o arrossegueu un fitxer .gcode aquí.",dropTitle:"Deixeu anar el fitxer .gcode aquí",dropSubtitle:"Compatible amb G-code multicolor OrcaSlicer / Bambu Studio / PrusaSlicer",modalTitle:"Comparativa d’il·luminació realista i distància",pureResultBtn:"Només resultat",splitCompareBtn:"Compara",exportPngBtn:"Exporta PNG",closeBtn:"Tanca",altBeforeView:"Vista interactiva original",altAfterView:"Renderització realista 2×",badgeBefore:"Vista interactiva",badgeAfter:"Realista 2× supermostrejat",modalViewFree:"Vista lliure (~{dist}mm)",modalViewPreset:"{preset} · PPI {ppi} · FOV {fov}°",modalRenderStats:"Intern {ssW}×{ssH} → Sortida {w}×{h} ({ms} ms)",webglErrTitle:"No s’ha pogut inicialitzar el context WebGL2",webglErrDesc:"GRender requereix acceleració per maquinari WebGL2, però l’entorn actual no ha pogut crear el context.",webglErrDetail:"Detalls: {reason}",webglErrNoContext:"El navegador o WebView integrat no ha pogut crear un context WebGL2.",webglErrTipDriver:"Comproveu que els controladors gràfics admetin OpenGL / WebGL2.",webglErrTipWin:"A Windows, verifiqueu l’acceleració GPU d’Edge WebView2.",webglErrTipLinux:"A Linux (WebKitGTK), reviseu els controladors EGL / Mesa o la sandbox GPU.",webglErrTipMac:"A macOS, comproveu l’acceleració gràfica i WKWebView.",simDisclaimer:"Simulation depends heavily on parameters & filament optics; for reference only.",tabMaterial:"Material",tabLighting:"Lighting",tabSurface:"Surface",tabView:"View",matGroupPla:"PLA Series",matGroupEngineering:"General & Engineering",matGroupComposite:"Composite & Specialty",mat_abs:"ABS",mat_asa:"ASA",mat_tpu:"TPU 95A",mat_pa_nylon:"PA Nylon",mat_pc:"PC",mat_cf_filled:"CF-Filled",mat_wood_pla:"Wood PLA",advancedOpticsSummary:"Advanced Optical Coupling",viewingHint:"Locks FOV and camera distance to match true physical viewing scale on your monitor.",vcTop:"Top",vcBottom:"Bottom",vcFront:"Front",vcBack:"Back",vcLeft:"Left",vcRight:"Right",vcIsoTitle:"Isometric / Reset view",modalModeView:"View Mode",modalModeCompare:"Split Compare",zoomFit:"Fit",zoomOriginal:"1:1",zoomInTitle:"Zoom in (+)",zoomOutTitle:"Zoom out (−)",comparePanHint:"Scroll to zoom · Drag divider to compare · Right-drag or Space+Drag to pan",cavityBounceStrength:"Cavity inter-reflection",tdCouplingScale:"TD/h optical coupling",exposure:"Exposure"},cs:{pageTitle:"GRender — Fotorealistický simulátor osvětlení a pozorovací vzdálenosti G-code",currentModelTitle:"Aktuální model",generatingSample:"Generování ukázkového modelu...",noModel:"Žádný model G-code",loadingGcode:"Načítání G-code...",hidePanel:"Skrýt panel",showPanel:"Zobrazit panel",sampleModel:"Ukázkový model",openGcode:"Otevřít .gcode",resetView:"Obnovit pohled",layersSuffix:"{count} vrstev",secStructure:"Filtr modelu a struktur",showAllStructures:"Zobrazit všechny struktury (výplň a podpěry)",showAllStructuresHint:"Vnitřní výplň, čistící věž a vnitřní podpěry jsou ve výchozím nastavení skryté pro vysoké FPS.",secMaterial:"PBR materiál filamentu",mat_pla:"Běžné PLA",mat_matte_pla:"Matné PLA",mat_silk_pla:"Hedvábné PLA",mat_petg:"PETG",mat_translucent_pla:"Průsvitné PLA",tdTitle:"Propustnost dle barvy (TD)",tdModeOff:"Neprůhledné (0.0)",tdModeNormal:"Material Default",tdModeTranslucent:"High TD 2×",tdModeCustom:"Vlastní",tdBtnOff:"TD vypnuto",tdBtnNormal:"Default",tdBtnTranslucent:"High TD 2×",tdFineTuneSummary:"Jemné doladění TD filamentu (mm)",tdHint:"Přiřazuje fyzikální TD dle jasu včetně omezení albeda, dvoucestné transmise a rozptylu 3×3.",tdOffSummary:"TD vypnuto",secDefects:"Fyzikální detaily a mikropovrch",microJitter:"Mikro-chvění vrstev (±0.008mm)",zSeam:"Mikrostopy Z-švu",gtaoOnRender:"GTAO stíny spár při renderu",flowGloss:"Lesk dle průtoku",grooveAo:"Mikro-AO drážek vrstev",secHdri:"HDR osvětlení prostředí",hdri_studio:"Ateliér měkké",hdri_daylight:"Denní světlo",hdri_warm:"Teplý interiér",hdriRotation:"Rotace HDR",showHdriBg:"Zobrazit rozmazané HDR pozadí",liveRealisticPreview:"Živý realistický náhled (HDR + stíny)",hdriFallbackWarn:"Načtení HDR selhalo; použito záložní osvětlení RoomEnvironment.",roomEnvFallbackTag:" (Záložní RoomEnvironment)",secKeyLight:"Šikmé hlavní světlo a stíny vrstev",keyLightAzimuth:"Azimut hlavního světla",keyLightElevation:"Elevace (nízký úhel zvýrazní vrstvy)",secViewing:"Fyzická pozorovací vzdálenost",view_free:"Volný pohled",screenPpi:"PPI obrazovky",renderCta:"Vykreslit obrázek (2× SSAA)",renderingCta:"Vykreslování 2×...",renderHint:"Vykreslí 2× převzorkovaný snímek s fyzikálním světlem a vzdáleností bez moaré s exportem do PNG.",hudDimensions:"Rozměry (mm)",hudSegments:"Segmenty",hudTriangles:"Trojúhelníky",hudParseBuild:"Analýza / Sest.",hudViewFov:"Vzdál. / FOV",hudFreeView:"Volný (~{dist}mm) / {fov}°",hudPresetView:"{preset} / FOV {fov}° ({coverage}%)",loadingParsing:"Analýza G-code...",loadingReadingGcode:"Čtení G-code...",loadingReceivingPct:"Příjem G-code ({pct}%)...",loadingReceivingMb:"Příjem G-code ({mb} MB)...",loadingParsingFile:"Analýza {file} na pozadí...",loadingGeneratingSample:"Generování vícebarevné ukázky...",loadingReadingFile:"Čtení {file}...",loadingRendering:"Načítání HDR a vykreslování 2×...",errParseFailed:"Analýza G-code selhala: {error}",errWorkerFailed:"Chyba vlákna pro analýzu G-code",errLoadFailed:"Načtení G-code selhalo: {error}",errRenderFailed:"Renderování selhalo: {error}",emptyTitle:"Žádný model G-code",emptySubtitle:"Nařežte model a klikněte na „Odeslat do renderu“ nebo sem přetáhněte soubor .gcode.",dropTitle:"Přetáhněte soubor .gcode sem",dropSubtitle:"Podporuje vícebarevný G-code z OrcaSlicer / Bambu Studio / PrusaSlicer",modalTitle:"Porovnání realistického osvětlení a vzdálenosti",pureResultBtn:"Pouze výsledek",splitCompareBtn:"Porovnat",exportPngBtn:"Exportovat PNG",closeBtn:"Zavřít",altBeforeView:"Původní interaktivní pohled",altAfterView:"Realistický 2× render",badgeBefore:"Interaktivní pohled",badgeAfter:"Realistický 2× SSAA",modalViewFree:"Volný pohled (~{dist}mm)",modalViewPreset:"{preset} · PPI {ppi} · FOV {fov}°",modalRenderStats:"Interně {ssW}×{ssH} → Výstup {w}×{h} ({ms} ms)",webglErrTitle:"Nelze inicializovat kontext WebGL2",webglErrDesc:"GRender vyžaduje hardwarovou akceleraci WebGL2, ale aktuální prostředí nemohlo vytvořit kontext WebGL2.",webglErrDetail:"Podrobnosti: {reason}",webglErrNoContext:"Prohlížeč nebo vestavěné WebView nevytvořilo kontext WebGL2.",webglErrTipDriver:"Zkontrolujte instalaci grafických ovladačů a podporu OpenGL / WebGL2.",webglErrTipWin:"Ve Windows ověřte GPU akceleraci Edge WebView2.",webglErrTipLinux:"V Linuxu (WebKitGTK) zkontrolujte ovladače EGL / Mesa nebo GPU sandbox.",webglErrTipMac:"V macOS zkontrolujte grafickou akceleraci a stav WKWebView.",simDisclaimer:"Simulation depends heavily on parameters & filament optics; for reference only.",tabMaterial:"Material",tabLighting:"Lighting",tabSurface:"Surface",tabView:"View",matGroupPla:"PLA Series",matGroupEngineering:"General & Engineering",matGroupComposite:"Composite & Specialty",mat_abs:"ABS",mat_asa:"ASA",mat_tpu:"TPU 95A",mat_pa_nylon:"PA Nylon",mat_pc:"PC",mat_cf_filled:"CF-Filled",mat_wood_pla:"Wood PLA",advancedOpticsSummary:"Advanced Optical Coupling",viewingHint:"Locks FOV and camera distance to match true physical viewing scale on your monitor.",vcTop:"Top",vcBottom:"Bottom",vcFront:"Front",vcBack:"Back",vcLeft:"Left",vcRight:"Right",vcIsoTitle:"Isometric / Reset view",modalModeView:"View Mode",modalModeCompare:"Split Compare",zoomFit:"Fit",zoomOriginal:"1:1",zoomInTitle:"Zoom in (+)",zoomOutTitle:"Zoom out (−)",comparePanHint:"Scroll to zoom · Drag divider to compare · Right-drag or Space+Drag to pan",cavityBounceStrength:"Cavity inter-reflection",tdCouplingScale:"TD/h optical coupling",exposure:"Exposure"},hu:{pageTitle:"GRender — Fotórealisztikus 3D nyomtatási G-code világítás- és távolságszimulátor",currentModelTitle:"Aktuális modell",generatingSample:"Mintamodell létrehozása...",noModel:"Nincs G-code modell",loadingGcode:"G-code betöltése...",hidePanel:"Panel elrejtése",showPanel:"Panel megjelenítése",sampleModel:"Mintamodell",openGcode:".gcode megnyitása",resetView:"Nézet visszaállítása",layersSuffix:"{count} réteg",secStructure:"Modell- és struktúraszűrő",showAllStructures:"Összes struktúra (kitöltés és támasz is)",showAllStructuresHint:"A belső kitöltés, tisztítótorony és belső támaszok alapból rejtve vannak a magas FPS érdekében.",secMaterial:"Filament PBR anyag",mat_pla:"Normál PLA",mat_matte_pla:"Matt PLA",mat_silk_pla:"Selyem PLA",mat_petg:"PETG",mat_translucent_pla:"Áttetsző PLA",tdTitle:"Színenkénti áttetszőség (TD)",tdModeOff:"Átlátszatlan (0.0)",tdModeNormal:"Material Default",tdModeTranslucent:"High TD 2×",tdModeCustom:"Egyéni",tdBtnOff:"TD Ki",tdBtnNormal:"Default",tdBtnTranslucent:"High TD 2×",tdFineTuneSummary:"Filamentenkénti TD finomhangolás (mm)",tdHint:"Fényerő alapján oszt ki fizikai TD-t albedó-korláttal, belső kettős áteresztéssel és 3×3 szóródással.",tdOffSummary:"TD Ki",secDefects:"Fizikai hibák és mikrofelszín",microJitter:"Réteg mikro-remegés (±0.008mm)",zSeam:"Z-varrat kezdő/záró nyomok",gtaoOnRender:"GTAO résárnyékok rendereléskor",flowGloss:"Áramlásfüggő fényesség",grooveAo:"Rétegvonal mikro-AO",secHdri:"HDR környezeti világítás",hdri_studio:"Stúdió lágy",hdri_daylight:"Természetes fény",hdri_warm:"Meleg beltér",hdriRotation:"HDR elforgatás",showHdriBg:"Elmosott HDR háttér megjelenítése",liveRealisticPreview:"Valós idejű világítás (HDR + Árnyék)",hdriFallbackWarn:"HDR betöltése sikertelen; RoomEnvironment tartalék világítás aktív.",roomEnvFallbackTag:" (RoomEnvironment tartalék)",secKeyLight:"Súrolófény és rétegárnyékok",keyLightAzimuth:"Főfény azimut",keyLightElevation:"Magassági szög (alacsony kiemeli a rétegeket)",secViewing:"Fizikai nézési távolság",view_free:"Szabad nézet",screenPpi:"Képernyő PPI",renderCta:"Kép renderelése (2× SSAA)",renderingCta:"2× renderelés folyamatban...",renderHint:"2× túlmintavételezett képet készít fizikai fénnyel és távolsággal, moiré-csökkentéssel és PNG exporttal.",hudDimensions:"Méret (mm)",hudSegments:"Szegmensek",hudTriangles:"Háromszögek",hudParseBuild:"Elemzés / Építés",hudViewFov:"Táv. / FOV",hudFreeView:"Szabad (~{dist}mm) / {fov}°",hudPresetView:"{preset} / FOV {fov}° ({coverage}%)",loadingParsing:"G-code elemzése...",loadingReadingGcode:"G-code olvasása...",loadingReceivingPct:"G-code fogadása ({pct}%)...",loadingReceivingMb:"G-code fogadása ({mb} MB)...",loadingParsingFile:"{file} háttérelemzése...",loadingGeneratingSample:"Többszínű minta létrehozása...",loadingReadingFile:"{file} olvasása...",loadingRendering:"HDR betöltése és 2× renderelés...",errParseFailed:"G-code elemzési hiba: {error}",errWorkerFailed:"G-code elemző szál hiba",errLoadFailed:"G-code betöltési hiba: {error}",errRenderFailed:"Renderelési hiba: {error}",emptyTitle:"Nincs G-code modell",emptySubtitle:"Szeletelés után kattintson a „Küldés renderelésre” gombra, vagy húzzon ide egy .gcode fájlt.",dropTitle:"Húzza ide a .gcode fájlt",dropSubtitle:"OrcaSlicer / Bambu Studio / PrusaSlicer többszínű G-code támogatás",modalTitle:"Valósághű világítás és távolság összehasonlítás",pureResultBtn:"Csak az eredmény",splitCompareBtn:"Osztott nézet",exportPngBtn:"PNG exportálás",closeBtn:"Bezárás",altBeforeView:"Eredeti interaktív nézet",altAfterView:"Valósághű 2× render",badgeBefore:"Interaktív nézet",badgeAfter:"Valósághű 2× SSAA",modalViewFree:"Szabad nézet (~{dist}mm)",modalViewPreset:"{preset} · PPI {ppi} · FOV {fov}°",modalRenderStats:"Belső {ssW}×{ssH} → Kimenet {w}×{h} ({ms} ms)",webglErrTitle:"WebGL2 renderelő kontextus nem indítható",webglErrDesc:"A GRender WebGL2 hardveres gyorsítást igényel, de a gazdakörnyezet nem tudott WebGL2 kontextust létrehozni.",webglErrDetail:"Részletek: {reason}",webglErrNoContext:"A böngésző vagy beágyazott WebView nem tudott WebGL2 kontextust létrehozni.",webglErrTipDriver:"Ellenőrizze a videokártya-illesztők OpenGL / WebGL2 támogatását.",webglErrTipWin:"Windows alatt ellenőrizze az Edge WebView2 GPU-gyorsítását.",webglErrTipLinux:"Linuxon (WebKitGTK) ellenőrizze az EGL / Mesa illesztőket és a GPU sandboxot.",webglErrTipMac:"macOS alatt ellenőrizze a grafikus gyorsítást és a WKWebView állapotát.",simDisclaimer:"Simulation depends heavily on parameters & filament optics; for reference only.",tabMaterial:"Material",tabLighting:"Lighting",tabSurface:"Surface",tabView:"View",matGroupPla:"PLA Series",matGroupEngineering:"General & Engineering",matGroupComposite:"Composite & Specialty",mat_abs:"ABS",mat_asa:"ASA",mat_tpu:"TPU 95A",mat_pa_nylon:"PA Nylon",mat_pc:"PC",mat_cf_filled:"CF-Filled",mat_wood_pla:"Wood PLA",advancedOpticsSummary:"Advanced Optical Coupling",viewingHint:"Locks FOV and camera distance to match true physical viewing scale on your monitor.",vcTop:"Top",vcBottom:"Bottom",vcFront:"Front",vcBack:"Back",vcLeft:"Left",vcRight:"Right",vcIsoTitle:"Isometric / Reset view",modalModeView:"View Mode",modalModeCompare:"Split Compare",zoomFit:"Fit",zoomOriginal:"1:1",zoomInTitle:"Zoom in (+)",zoomOutTitle:"Zoom out (−)",comparePanHint:"Scroll to zoom · Drag divider to compare · Right-drag or Space+Drag to pan",cavityBounceStrength:"Cavity inter-reflection",tdCouplingScale:"TD/h optical coupling",exposure:"Exposure"},lt:{pageTitle:"GRender — Fotorealistinis G-code apšvietimo ir žiūrėjimo atstumo simuliatorius",currentModelTitle:"Dabartinis modelis",generatingSample:"Kuriamas pavyzdinis modelis...",noModel:"Nėra G-code modelio",loadingGcode:"Įkeliamas G-code...",hidePanel:"Slėpti skydelį",showPanel:"Rodyti skydelį",sampleModel:"Pavyzdinis modelis",openGcode:"Atidaryti .gcode",resetView:"Atstatyti vaizdą",layersSuffix:"{count} sl.",secStructure:"Modelio ir struktūrų filtras",showAllStructures:"Rodyti visas struktūras (užpildą ir atramas)",showAllStructuresHint:"Vidinis užpildas, valymo bokštas ir vidinės atramos pagal numatymą paslėpti dėl didesnio FPS.",secMaterial:"Filamento PBR medžiaga",mat_pla:"Įprastas PLA",mat_matte_pla:"Matinis PLA",mat_silk_pla:"Šilkinis PLA",mat_petg:"PETG",mat_translucent_pla:"Pusiau permat. PLA",tdTitle:"Spalvinis pralaidumas (TD)",tdModeOff:"Nepermatomas (0.0)",tdModeNormal:"Material Default",tdModeTranslucent:"High TD 2×",tdModeCustom:"Pasirinktinis",tdBtnOff:"TD išj.",tdBtnNormal:"Default",tdBtnTranslucent:"High TD 2×",tdFineTuneSummary:"Tikslus TD derinimas (mm)",tdHint:"Priskiria fizinį TD pagal šviesumą su albedo ribojimu, dvigubu vidiniu pralaidumu ir 3×3 sklaida.",tdOffSummary:"TD išj.",secDefects:"Fiziniai defektai ir mikropaviršius",microJitter:"Sluoksnių mikrodrebėjimas (±0.008mm)",zSeam:"Z siūlės pradžios/pabaigos žymės",gtaoOnRender:"GTAO plyšių šešėliai renderiuojant",flowGloss:"Blizgesys pagal srautą",grooveAo:"Sluoksnių griovelių mikro-AO",secHdri:"HDR aplinkos apšvietimas",hdri_studio:"Studijos švelni",hdri_daylight:"Natūrali šviesa",hdri_warm:"Šilta vidaus",hdriRotation:"HDR pasukimas",showHdriBg:"Rodyti sulietą HDR foną",liveRealisticPreview:"Tiesioginė realistinė peržiūra (HDR + šešėliai)",hdriFallbackWarn:"Nepavyko įkelti HDR; naudojamas atsarginis RoomEnvironment apšvietimas.",roomEnvFallbackTag:" (RoomEnvironment atsarginis)",secKeyLight:"Įstriža šviesa ir sluoksnių šešėliai",keyLightAzimuth:"Pagrindinės šviesos azimutas",keyLightElevation:"Pakilimo kampas (žemas išryškina sluoksnius)",secViewing:"Fizinis žiūrėjimo atstumas",view_free:"Laisvas vaizdas",screenPpi:"Ekrano PPI",renderCta:"Renderiuoti vaizdą (2× SSAA)",renderingCta:"Renderiuojama 2×...",renderHint:"Sukuria 2× vaizdą su fiziniu apšvietimu ir atstumu, sumažina muarą ir leidžia eksportuoti PNG.",hudDimensions:"Dydis (mm)",hudSegments:"Segmentai",hudTriangles:"Trikampiai",hudParseBuild:"Analizė / Kūrimas",hudViewFov:"Atst. / FOV",hudFreeView:"Laisvas (~{dist}mm) / {fov}°",hudPresetView:"{preset} / FOV {fov}° ({coverage}%)",loadingParsing:"Analizuojamas G-code...",loadingReadingGcode:"Skaitomas G-code...",loadingReceivingPct:"Gaunamas G-code ({pct}%)...",loadingReceivingMb:"Gaunamas G-code ({mb} MB)...",loadingParsingFile:"Fone analizuojama {file}...",loadingGeneratingSample:"Kuriamas spalvotas pavyzdys...",loadingReadingFile:"Skaitoma {file}...",loadingRendering:"Įkeliamas HDR ir renderiuojama 2×...",errParseFailed:"Nepavyko išanalizuoti G-code: {error}",errWorkerFailed:"G-code analizės gijos klaida",errLoadFailed:"Nepavyko įkelti G-code: {error}",errRenderFailed:"Renderiavimo klaida: {error}",emptyTitle:"Nėra G-code modelio",emptySubtitle:"Supjaustę modelį spauskite „Siųsti į renderį“ arba įtempkite .gcode failą čia.",dropTitle:"Numeskite .gcode failą čia",dropSubtitle:"Palaikomas OrcaSlicer / Bambu Studio / PrusaSlicer kelių spalvų G-code",modalTitle:"Realistinio apšvietimo ir atstumo palyginimas",pureResultBtn:"Tik rezultatas",splitCompareBtn:"Palyginti",exportPngBtn:"Eksportuoti PNG",closeBtn:"Uždaryti",altBeforeView:"Pradinis interaktyvus vaizdas",altAfterView:"Realistinis 2× vaizdas",badgeBefore:"Interaktyvus vaizdas",badgeAfter:"Realistinis 2× SSAA",modalViewFree:"Laisvas vaizdas (~{dist}mm)",modalViewPreset:"{preset} · PPI {ppi} · FOV {fov}°",modalRenderStats:"Vidinis {ssW}×{ssH} → Išvestis {w}×{h} ({ms} ms)",webglErrTitle:"Nepavyko inicijuoti WebGL2 konteksto",webglErrDesc:"GRender reikalauja WebGL2 aparatinio spartinimo, tačiau dabartinė aplinka negalėjo sukurti konteksto.",webglErrDetail:"Išsamiau: {reason}",webglErrNoContext:"Naršyklė ar įterptasis WebView nesukūrė WebGL2 konteksto.",webglErrTipDriver:"Patikrinkite, ar įdiegtos vaizdo plokštės tvarkyklės palaiko OpenGL / WebGL2.",webglErrTipWin:"Windows sistemoje patikrinkite Edge WebView2 GPU spartinimą.",webglErrTipLinux:"Linux (WebKitGTK) sistemoje patikrinkite EGL / Mesa tvarkykles arba GPU smėliadėžę.",webglErrTipMac:"macOS sistemoje patikrinkite grafikos spartinimą ir WKWebView būseną.",simDisclaimer:"Simulation depends heavily on parameters & filament optics; for reference only.",tabMaterial:"Material",tabLighting:"Lighting",tabSurface:"Surface",tabView:"View",matGroupPla:"PLA Series",matGroupEngineering:"General & Engineering",matGroupComposite:"Composite & Specialty",mat_abs:"ABS",mat_asa:"ASA",mat_tpu:"TPU 95A",mat_pa_nylon:"PA Nylon",mat_pc:"PC",mat_cf_filled:"CF-Filled",mat_wood_pla:"Wood PLA",advancedOpticsSummary:"Advanced Optical Coupling",viewingHint:"Locks FOV and camera distance to match true physical viewing scale on your monitor.",vcTop:"Top",vcBottom:"Bottom",vcFront:"Front",vcBack:"Back",vcLeft:"Left",vcRight:"Right",vcIsoTitle:"Isometric / Reset view",modalModeView:"View Mode",modalModeCompare:"Split Compare",zoomFit:"Fit",zoomOriginal:"1:1",zoomInTitle:"Zoom in (+)",zoomOutTitle:"Zoom out (−)",comparePanHint:"Scroll to zoom · Drag divider to compare · Right-drag or Space+Drag to pan",cavityBounceStrength:"Cavity inter-reflection",tdCouplingScale:"TD/h optical coupling",exposure:"Exposure"},nl:{pageTitle:"GRender — Fotorealistische G-code licht- en kijkafstandsimulator",currentModelTitle:"Huidig model",generatingSample:"Voorbeeldmodel genereren...",noModel:"Geen G-code-model",loadingGcode:"G-code laden...",hidePanel:"Paneel verbergen",showPanel:"Paneel tonen",sampleModel:"Voorbeeldmodel",openGcode:".gcode openen",resetView:"Weergave resetten",layersSuffix:"{count} lagen",secStructure:"Model- en structuurfilter",showAllStructures:"Alle structuren tonen (vulling & support)",showAllStructuresHint:"Interne vulling, reinigingstoren en interne supports zijn standaard verborgen voor hoge framerates.",secMaterial:"Filament PBR-materiaal",mat_pla:"Standaard PLA",mat_matte_pla:"Mat PLA",mat_silk_pla:"Zijde PLA",mat_petg:"PETG",mat_translucent_pla:"Doorschijnend PLA",tdTitle:"Transmissie per kleur (TD)",tdModeOff:"Ondoorzichtig (0.0)",tdModeNormal:"Material Default",tdModeTranslucent:"High TD 2×",tdModeCustom:"Aangepast",tdBtnOff:"TD Uit",tdBtnNormal:"Default",tdBtnTranslucent:"High TD 2×",tdFineTuneSummary:"TD fijnregeling per filament (mm)",tdHint:"Wijst fysieke TD toe op helderheid met albedobegrenzing, dubbele binnenwandtransmissie en 3×3 verstrooiing.",tdOffSummary:"TD Uit",secDefects:"Fysieke defecten en micro-oppervlak",microJitter:"Laag micro-jitter (±0.008mm)",zSeam:"Z-naad start/stop microsporen",gtaoOnRender:"GTAO spleetschaduwen bij render",flowGloss:"Glansvariatie door debiet",grooveAo:"Laaggroef micro-AO",secHdri:"HDR-omgevingsverlichting",hdri_studio:"Studio softbox",hdri_daylight:"Daglicht",hdri_warm:"Warm binnenlicht",hdriRotation:"HDR-rotatie",showHdriBg:"Vage HDR-achtergrond tonen",liveRealisticPreview:"Live realistische weergave (HDR + schaduw)",hdriFallbackWarn:"HDR laden mislukt; teruggevallen op RoomEnvironment-verlichting.",roomEnvFallbackTag:" (RoomEnvironment-terugval)",secKeyLight:"Schuin hoofdlicht & laagschaduwen",keyLightAzimuth:"Azimut hoofdlicht",keyLightElevation:"Hoogtehoek (laag toont laaglijnen)",secViewing:"Fysieke kijkafstand",view_free:"Vrije weergave",screenPpi:"Scherm-PPI",renderCta:"Afbeelding renderen (2× SSAA)",renderingCta:"2× renderen...",renderHint:"Rendert een 2× supersampled vergelijking met fysiek licht en kijkafstand, minder moiré en PNG-export.",hudDimensions:"Afmeting (mm)",hudSegments:"Segmenten",hudTriangles:"Driehoeken",hudParseBuild:"Parse / Bouw",hudViewFov:"Afst. / FOV",hudFreeView:"Vrij (~{dist}mm) / {fov}°",hudPresetView:"{preset} / FOV {fov}° ({coverage}%)",loadingParsing:"G-code parseren...",loadingReadingGcode:"Geslicede G-code lezen...",loadingReceivingPct:"G-code ontvangen ({pct}%)...",loadingReceivingMb:"G-code ontvangen ({mb} MB)...",loadingParsingFile:"{file} op achtergrond parseren...",loadingGeneratingSample:"Meerkleurenvoorbeeld genereren...",loadingReadingFile:"{file} lezen...",loadingRendering:"HDR laden en 2× renderen...",errParseFailed:"G-code parseren mislukt: {error}",errWorkerFailed:"Fout in G-code parser-worker",errLoadFailed:"G-code laden mislukt: {error}",errRenderFailed:"Renderen mislukt: {error}",emptyTitle:"Geen G-code-model",emptySubtitle:'Slice een model en klik op "Verzenden naar Render" of sleep een .gcode-bestand hierheen.',dropTitle:"Sleep .gcode-bestand hierheen",dropSubtitle:"Ondersteunt meerkleurige OrcaSlicer / Bambu Studio / PrusaSlicer G-code",modalTitle:"Vergelijking realistisch licht en kijkafstand",pureResultBtn:"Alleen resultaat",splitCompareBtn:"Gesplitst vergelijken",exportPngBtn:"PNG exporteren",closeBtn:"Sluiten",altBeforeView:"Originele interactieve weergave",altAfterView:"Realistische 2× render",badgeBefore:"Interactieve weergave",badgeAfter:"Realistisch 2× SSAA",modalViewFree:"Vrije weergave (~{dist}mm)",modalViewPreset:"{preset} · PPI {ppi} · FOV {fov}°",modalRenderStats:"Intern {ssW}×{ssH} → Uitvoer {w}×{h} ({ms} ms)",webglErrTitle:"Kan WebGL2-rendercontext niet initialiseren",webglErrDesc:"GRender vereist WebGL2-hardwareversnelling, maar de huidige omgeving kon geen WebGL2-context aanmaken.",webglErrDetail:"Details: {reason}",webglErrNoContext:"Browser of ingebouwde WebView kon geen WebGL2-context aanmaken.",webglErrTipDriver:"Controleer of grafische stuurprogramma’s geïnstalleerd zijn en OpenGL / WebGL2 ondersteunen.",webglErrTipWin:"Controleer onder Windows of Edge WebView2 GPU-versnelling is ingeschakeld.",webglErrTipLinux:"Controleer onder Linux (WebKitGTK) EGL / Mesa-drivers of GPU-sandboxinstellingen.",webglErrTipMac:"Controleer onder macOS grafische systeemversnelling en WKWebView.",simDisclaimer:"Simulation depends heavily on parameters & filament optics; for reference only.",tabMaterial:"Material",tabLighting:"Lighting",tabSurface:"Surface",tabView:"View",matGroupPla:"PLA Series",matGroupEngineering:"General & Engineering",matGroupComposite:"Composite & Specialty",mat_abs:"ABS",mat_asa:"ASA",mat_tpu:"TPU 95A",mat_pa_nylon:"PA Nylon",mat_pc:"PC",mat_cf_filled:"CF-Filled",mat_wood_pla:"Wood PLA",advancedOpticsSummary:"Advanced Optical Coupling",viewingHint:"Locks FOV and camera distance to match true physical viewing scale on your monitor.",vcTop:"Top",vcBottom:"Bottom",vcFront:"Front",vcBack:"Back",vcLeft:"Left",vcRight:"Right",vcIsoTitle:"Isometric / Reset view",modalModeView:"View Mode",modalModeCompare:"Split Compare",zoomFit:"Fit",zoomOriginal:"1:1",zoomInTitle:"Zoom in (+)",zoomOutTitle:"Zoom out (−)",comparePanHint:"Scroll to zoom · Drag divider to compare · Right-drag or Space+Drag to pan",cavityBounceStrength:"Cavity inter-reflection",tdCouplingScale:"TD/h optical coupling",exposure:"Exposure"},pl:{pageTitle:"GRender — Fotorealistyczny symulator oświetlenia i dystansu G-code",currentModelTitle:"Aktualny model",generatingSample:"Generowanie modelu przykładowego...",noModel:"Brak modelu G-code",loadingGcode:"Wczytywanie G-code...",hidePanel:"Ukryj panel",showPanel:"Pokaż panel",sampleModel:"Model przykładowy",openGcode:"Otwórz .gcode",resetView:"Resetuj widok",layersSuffix:"{count} warstw",secStructure:"Filtr modelu i struktur",showAllStructures:"Pokaż wszystkie struktury (wypełnienie i podpory)",showAllStructuresHint:"Wewnętrzne wypełnienie, wieża czyszcząca i wewnętrzne podpory są domyślnie ukryte dla wysokiej płynności.",secMaterial:"Materiał PBR filamentu",mat_pla:"Zwykłe PLA",mat_matte_pla:"Matowe PLA",mat_silk_pla:"Jedwabiste PLA",mat_petg:"PETG",mat_translucent_pla:"Półprzezrocz. PLA",tdTitle:"Przepuszczalność kolorów (TD)",tdModeOff:"Nieprzezroczysty (0.0)",tdModeNormal:"Material Default",tdModeTranslucent:"High TD 2×",tdModeCustom:"Własne",tdBtnOff:"TD Wył.",tdBtnNormal:"Default",tdBtnTranslucent:"High TD 2×",tdFineTuneSummary:"Strojenie TD filamentów (mm)",tdHint:"Przypisuje fizyczne TD wg jasności z ograniczeniem albedo, podwójną transmisją i rozpraszaniem 3×3.",tdOffSummary:"TD Wył.",secDefects:"Fizyczne niedoskonałości i mikropowierzchnia",microJitter:"Mikrodrgania warstw (±0.008mm)",zSeam:"Mikroślady szwu Z-Seam",gtaoOnRender:"Cienie szczelin GTAO przy renderze",flowGloss:"Zmiana połysku od przepływu",grooveAo:"Mikro-AO rowków między warstwami",secHdri:"Oświetlenie środowiskowe HDR",hdri_studio:"Miękkie studio",hdri_daylight:"Światło dzienne",hdri_warm:"Ciepłe wnętrze",hdriRotation:"Obrót HDR",showHdriBg:"Pokaż rozmyte tło HDR",liveRealisticPreview:"Podgląd realistyczny (HDR + Cienie)",hdriFallbackWarn:"Nie udało się wczytać HDR; użyto zapasowego oświetlenia RoomEnvironment.",roomEnvFallbackTag:" (Zapasowe RoomEnvironment)",secKeyLight:"Skośne światło główne i cienie warstw",keyLightAzimuth:"Azymut światła głównego",keyLightElevation:"Elewacja (niski kąt podkreśla warstwy)",secViewing:"Fizyczna odległość oglądania",view_free:"Widok swobodny",screenPpi:"PPI ekranu",renderCta:"Renderuj obraz (2× SSAA)",renderingCta:"Renderowanie 2×...",renderHint:"Renderuje obraz 2× w fizycznym świetle i odległości, redukuje morę i pozwala zapisać PNG.",hudDimensions:"Wymiary (mm)",hudSegments:"Segmenty",hudTriangles:"Trójkąty",hudParseBuild:"Analiza / Budowa",hudViewFov:"Odl. / FOV",hudFreeView:"Swob. (~{dist}mm) / {fov}°",hudPresetView:"{preset} / FOV {fov}° ({coverage}%)",loadingParsing:"Analizowanie G-code...",loadingReadingGcode:"Odczyt pociętego G-code...",loadingReceivingPct:"Odbieranie G-code ({pct}%)...",loadingReceivingMb:"Odbieranie G-code ({mb} MB)...",loadingParsingFile:"Analiza {file} w tle...",loadingGeneratingSample:"Generowanie wielokolorowego przykładu...",loadingReadingFile:"Odczyt {file}...",loadingRendering:"Ładowanie HDR i renderowanie 2×...",errParseFailed:"Błąd analizy G-code: {error}",errWorkerFailed:"Błąd wątku analizy G-code",errLoadFailed:"Nie udało się wczytać G-code: {error}",errRenderFailed:"Błąd renderowania: {error}",emptyTitle:"Brak modelu G-code",emptySubtitle:"Potnij model i kliknij „Wyślij do renderowania” lub upuść plik .gcode tutaj.",dropTitle:"Upuść plik .gcode tutaj",dropSubtitle:"Obsługuje wielokolorowy G-code OrcaSlicer / Bambu Studio / PrusaSlicer",modalTitle:"Porównanie realistycznego światła i dystansu",pureResultBtn:"Tylko wynik",splitCompareBtn:"Porównaj",exportPngBtn:"Eksportuj PNG",closeBtn:"Zamknij",altBeforeView:"Widok interaktywny",altAfterView:"Realistyczny render 2×",badgeBefore:"Widok interaktywny",badgeAfter:"Realistyczny 2× SSAA",modalViewFree:"Widok swobodny (~{dist}mm)",modalViewPreset:"{preset} · PPI {ppi} · FOV {fov}°",modalRenderStats:"Wewn. {ssW}×{ssH} → Wyjście {w}×{h} ({ms} ms)",webglErrTitle:"Nie można zainicjować kontekstu WebGL2",webglErrDesc:"GRender wymaga akceleracji sprzętowej WebGL2, ale bieżące środowisko nie utworzyło kontekstu WebGL2.",webglErrDetail:"Szczegóły: {reason}",webglErrNoContext:"Przeglądarka lub osadzony WebView nie utworzył kontekstu WebGL2.",webglErrTipDriver:"Sprawdź, czy sterowniki graficzne obsługują OpenGL / WebGL2.",webglErrTipWin:"W Windows sprawdź akcelerację GPU dla Edge WebView2.",webglErrTipLinux:"W Linuxie (WebKitGTK) sprawdź sterowniki EGL / Mesa lub piaskownicę GPU.",webglErrTipMac:"W macOS sprawdź akcelerację grafiki i stan WKWebView.",simDisclaimer:"Simulation depends heavily on parameters & filament optics; for reference only.",tabMaterial:"Material",tabLighting:"Lighting",tabSurface:"Surface",tabView:"View",matGroupPla:"PLA Series",matGroupEngineering:"General & Engineering",matGroupComposite:"Composite & Specialty",mat_abs:"ABS",mat_asa:"ASA",mat_tpu:"TPU 95A",mat_pa_nylon:"PA Nylon",mat_pc:"PC",mat_cf_filled:"CF-Filled",mat_wood_pla:"Wood PLA",advancedOpticsSummary:"Advanced Optical Coupling",viewingHint:"Locks FOV and camera distance to match true physical viewing scale on your monitor.",vcTop:"Top",vcBottom:"Bottom",vcFront:"Front",vcBack:"Back",vcLeft:"Left",vcRight:"Right",vcIsoTitle:"Isometric / Reset view",modalModeView:"View Mode",modalModeCompare:"Split Compare",zoomFit:"Fit",zoomOriginal:"1:1",zoomInTitle:"Zoom in (+)",zoomOutTitle:"Zoom out (−)",comparePanHint:"Scroll to zoom · Drag divider to compare · Right-drag or Space+Drag to pan",cavityBounceStrength:"Cavity inter-reflection",tdCouplingScale:"TD/h optical coupling",exposure:"Exposure"},sv:{pageTitle:"GRender — Fotorealistisk ljus- och betraktningsavståndssimulator för G-code",currentModelTitle:"Aktuell modell",generatingSample:"Skapar exempelmodell...",noModel:"Ingen G-code-modell",loadingGcode:"Läser in G-code...",hidePanel:"Dölj panel",showPanel:"Visa panel",sampleModel:"Exempelmodell",openGcode:"Öppna .gcode",resetView:"Återställ vy",layersSuffix:"{count} lager",secStructure:"Modell- & strukturfilter",showAllStructures:"Visa alla strukturer (fyllning & stöd)",showAllStructuresHint:"Intern fyllning, rensningstorn och inre stöd döljs som standard för hög bildfrekvens.",secMaterial:"Filament PBR-material",mat_pla:"Standard PLA",mat_matte_pla:"Matt PLA",mat_silk_pla:"Silke PLA",mat_petg:"PETG",mat_translucent_pla:"Halvtransp. PLA",tdTitle:"Färgtransmission (TD)",tdModeOff:"Opak (0.0)",tdModeNormal:"Material Default",tdModeTranslucent:"High TD 2×",tdModeCustom:"Anpassad",tdBtnOff:"TD Av",tdBtnNormal:"Default",tdBtnTranslucent:"High TD 2×",tdFineTuneSummary:"Finjustera TD per filament (mm)",tdHint:"Tilldelar fysisk TD efter luminans med albedobegränsning, dubbel inre transmission och 3×3-spridning.",tdOffSummary:"TD Av",secDefects:"Fysiska defekter & mikroyta",microJitter:"Lager mikro-jitter (±0.008mm)",zSeam:"Z-söm start/stopp mikromärken",gtaoOnRender:"GTAO spalt-skuggor vid rendering",flowGloss:"Glansvariation från flöde",grooveAo:"Lagerskåra mikro-AO",secHdri:"HDR-omgivningsljus",hdri_studio:"Studio mjukt",hdri_daylight:"Dagsljus",hdri_warm:"Varm inomhus",hdriRotation:"HDR-rotation",showHdriBg:"Visa suddig HDR-bakgrund",liveRealisticPreview:"Realtids ljusförhandsvisning (HDR + skugga)",hdriFallbackWarn:"HDR kunde inte läsas in; föll tillbaka till RoomEnvironment.",roomEnvFallbackTag:" (RoomEnvironment-reserv)",secKeyLight:"Snedställt huvudljus & lagerskuggor",keyLightAzimuth:"Huvudljus azimut",keyLightElevation:"Höjdvinkel (låg framhäver lager)",secViewing:"Fysiskt betraktningsavstånd",view_free:"Fri vy",screenPpi:"Skärm-PPI",renderCta:"Rendera bild (2× SSAA)",renderingCta:"Renderar 2×...",renderHint:"Renderar en 2× supersamplad jämförelse med fysiskt ljus och avstånd, mindre moiré och PNG-export.",hudDimensions:"Mått (mm)",hudSegments:"Segment",hudTriangles:"Trianglar",hudParseBuild:"Tolkning / Bygge",hudViewFov:"Avst. / FOV",hudFreeView:"Fri (~{dist}mm) / {fov}°",hudPresetView:"{preset} / FOV {fov}° ({coverage}%)",loadingParsing:"Tolkar G-code...",loadingReadingGcode:"Läser skivad G-code...",loadingReceivingPct:"Tar emot G-code ({pct}%)...",loadingReceivingMb:"Tar emot G-code ({mb} MB)...",loadingParsingFile:"Tolkar {file} i bakgrunden...",loadingGeneratingSample:"Skapar flerfärgsexempel...",loadingReadingFile:"Läser {file}...",loadingRendering:"Läser HDR och renderar 2×...",errParseFailed:"G-code-tolkning misslyckades: {error}",errWorkerFailed:"Fel i G-code-tolkningstråd",errLoadFailed:"Kunde inte läsa G-code: {error}",errRenderFailed:"Rendering misslyckades: {error}",emptyTitle:"Ingen G-code-modell",emptySubtitle:"Skiva en modell och klicka ”Skicka till rendering” eller släpp en .gcode-fil här.",dropTitle:"Släpp .gcode-filen här",dropSubtitle:"Stöder flerfärgad G-code från OrcaSlicer / Bambu Studio / PrusaSlicer",modalTitle:"Jämförelse av realistiskt ljus & betraktningsavstånd",pureResultBtn:"Endast resultat",splitCompareBtn:"Delad jämförelse",exportPngBtn:"Exportera PNG",closeBtn:"Stäng",altBeforeView:"Ursprunglig interaktiv vy",altAfterView:"Realistisk 2× rendering",badgeBefore:"Interaktiv vy",badgeAfter:"Realistisk 2× SSAA",modalViewFree:"Fri vy (~{dist}mm)",modalViewPreset:"{preset} · PPI {ppi} · FOV {fov}°",modalRenderStats:"Internt {ssW}×{ssH} → Utdata {w}×{h} ({ms} ms)",webglErrTitle:"Kunde inte initiera WebGL2-kontext",webglErrDesc:"GRender kräver WebGL2-hårdvaruacceleration, men värdmiljön kunde inte skapa en WebGL2-kontext.",webglErrDetail:"Detaljer: {reason}",webglErrNoContext:"Webbläsare eller inbäddad WebView kunde inte skapa WebGL2-kontext.",webglErrTipDriver:"Kontrollera att grafikdrivrutiner stöder OpenGL / WebGL2.",webglErrTipWin:"Kontrollera att GPU-acceleration är aktiverad i Edge WebView2 på Windows.",webglErrTipLinux:"Kontrollera EGL / Mesa-drivrutiner eller GPU-sandbox på Linux (WebKitGTK).",webglErrTipMac:"Kontrollera grafikacceleration och WKWebView på macOS.",simDisclaimer:"Simulation depends heavily on parameters & filament optics; for reference only.",tabMaterial:"Material",tabLighting:"Lighting",tabSurface:"Surface",tabView:"View",matGroupPla:"PLA Series",matGroupEngineering:"General & Engineering",matGroupComposite:"Composite & Specialty",mat_abs:"ABS",mat_asa:"ASA",mat_tpu:"TPU 95A",mat_pa_nylon:"PA Nylon",mat_pc:"PC",mat_cf_filled:"CF-Filled",mat_wood_pla:"Wood PLA",advancedOpticsSummary:"Advanced Optical Coupling",viewingHint:"Locks FOV and camera distance to match true physical viewing scale on your monitor.",vcTop:"Top",vcBottom:"Bottom",vcFront:"Front",vcBack:"Back",vcLeft:"Left",vcRight:"Right",vcIsoTitle:"Isometric / Reset view",modalModeView:"View Mode",modalModeCompare:"Split Compare",zoomFit:"Fit",zoomOriginal:"1:1",zoomInTitle:"Zoom in (+)",zoomOutTitle:"Zoom out (−)",comparePanHint:"Scroll to zoom · Drag divider to compare · Right-drag or Space+Drag to pan",cavityBounceStrength:"Cavity inter-reflection",tdCouplingScale:"TD/h optical coupling",exposure:"Exposure"},tr:{pageTitle:"GRender — Fotogerçekçi 3B Baskı G-code Aydınlatma ve İzleme Mesafesi Simülatörü",currentModelTitle:"Geçerli model",generatingSample:"Örnek model oluşturuluyor...",noModel:"G-code modeli yok",loadingGcode:"G-code yükleniyor...",hidePanel:"Paneli Gizle",showPanel:"Paneli Göster",sampleModel:"Örnek Model",openGcode:".gcode Aç",resetView:"Görünümü Sıfırla",layersSuffix:"{count} katman",secStructure:"Model ve Yapı Filtresi",showAllStructures:"Tüm yapıları göster (dolgu ve destek)",showAllStructuresHint:"Yüksek FPS için iç dolgu, temizleme kulesi ve iç destekler varsayılan olarak gizlenir.",secMaterial:"Filament PBR Malzemesi",mat_pla:"Standart PLA",mat_matte_pla:"Mat PLA",mat_silk_pla:"İpek PLA",mat_petg:"PETG",mat_translucent_pla:"Yarı Saydam PLA",tdTitle:"Renk Bazlı Geçirgenlik (TD)",tdModeOff:"Opak (0.0)",tdModeNormal:"Material Default",tdModeTranslucent:"High TD 2×",tdModeCustom:"Özel",tdBtnOff:"TD Kapalı",tdBtnNormal:"Default",tdBtnTranslucent:"High TD 2×",tdFineTuneSummary:"Filament TD ince ayarı (mm)",tdHint:"Parlaklığa göre fiziksel TD atar; albedo sınırlama, çift geçişli iç iletim ve 3×3 saçılım uygular.",tdOffSummary:"TD Kapalı",secDefects:"Fiziksel Kusurlar ve Mikro Yüzey",microJitter:"Katman mikro titreşimi (±0.008mm)",zSeam:"Z-Dikişi başlangıç/bitiş izleri",gtaoOnRender:"Çıktıda GTAO yarık gölgeleri",flowGloss:"Akışa bağlı parlaklık değişimi",grooveAo:"Katman oluğu mikro-AO",secHdri:"HDR Ortam Aydınlatması",hdri_studio:"Stüdyo Yumuşak",hdri_daylight:"Gün Işığı",hdri_warm:"Sıcak İç Mekan",hdriRotation:"HDR Döndürme",showHdriBg:"Bulanık HDR arka planı göster",liveRealisticPreview:"Canlı gerçekçi önizleme (HDR + Gölge)",hdriFallbackWarn:"HDR yüklenemedi; otomatik olarak RoomEnvironment ışığına geçildi.",roomEnvFallbackTag:" (RoomEnvironment yedeği)",secKeyLight:"Eğik Ana Işık ve Katman Gölgeleri",keyLightAzimuth:"Ana ışık azimutu",keyLightElevation:"Yükselti açısı (düşük açı katmanları belirginleştirir)",secViewing:"Fiziksel İzleme Mesafesi",view_free:"Serbest Görünüm",screenPpi:"Ekran PPI",renderCta:"Görüntü Renderla (2× SSAA)",renderingCta:"2× Renderlanıyor...",renderHint:"Fiziksel ışık ve izleme mesafesiyle 2× süper örneklemeli çıktı alır, harelenmeyi azaltır ve PNG kaydeder.",hudDimensions:"Boyut (mm)",hudSegments:"Segmentler",hudTriangles:"Üçgenler",hudParseBuild:"Ayrıştır / Kur",hudViewFov:"Mesafe / FOV",hudFreeView:"Serbest (~{dist}mm) / {fov}°",hudPresetView:"{preset} / FOV {fov}° (%{coverage})",loadingParsing:"G-code ayrıştırılıyor...",loadingReadingGcode:"Dilimlenmiş G-code okunuyor...",loadingReceivingPct:"G-code alınıyor (%{pct})...",loadingReceivingMb:"G-code alınıyor ({mb} MB)...",loadingParsingFile:"{file} arka planda ayrıştırılıyor...",loadingGeneratingSample:"Çok renkli örnek oluşturuluyor...",loadingReadingFile:"{file} okunuyor...",loadingRendering:"HDR yükleniyor ve 2× renderlanıyor...",errParseFailed:"G-code ayrıştırma başarısız: {error}",errWorkerFailed:"G-code ayrıştırıcı iş parçacığı hatası",errLoadFailed:"G-code yüklenemedi: {error}",errRenderFailed:"Render başarısız: {error}",emptyTitle:"G-code Modeli Yok",emptySubtitle:`Dilimledikten sonra "Render'a Gönder"e tıklayın veya buraya bir .gcode dosyası sürükleyin.`,dropTitle:".gcode dosyasını buraya bırakın",dropSubtitle:"OrcaSlicer / Bambu Studio / PrusaSlicer çok renkli G-code desteklenir",modalTitle:"Gerçekçi Işık ve İzleme Mesafesi Karşılaştırması",pureResultBtn:"Yalnızca Sonuç",splitCompareBtn:"Bölünmüş Karşılaştır",exportPngBtn:"PNG Dışa Aktar",closeBtn:"Kapat",altBeforeView:"Etkileşimli İlk Görünüm",altAfterView:"Gerçekçi 2× Render",badgeBefore:"Etkileşimli Görünüm",badgeAfter:"Gerçekçi 2× SSAA",modalViewFree:"Serbest Görünüm (~{dist}mm)",modalViewPreset:"{preset} · PPI {ppi} · FOV {fov}°",modalRenderStats:"İç {ssW}×{ssH} → Çıktı {w}×{h} ({ms} ms)",webglErrTitle:"WebGL2 Render Bağlamı Başlatılamadı",webglErrDesc:"GRender, WebGL2 donanım hızlandırması gerektirir ancak mevcut ortam WebGL2 bağlamı oluşturamadı.",webglErrDetail:"Ayrıntılar: {reason}",webglErrNoContext:"Tarayıcı veya gömülü WebView WebGL2 bağlamı oluşturamadı.",webglErrTipDriver:"Ekran kartı sürücülerinin OpenGL / WebGL2 desteklediğinden emin olun.",webglErrTipWin:"Windows’ta Edge WebView2 GPU hızlandırmasının etkin olduğunu doğrulayın.",webglErrTipLinux:"Linux’ta (WebKitGTK) EGL / Mesa sürücülerini veya GPU korumalı alanını kontrol edin.",webglErrTipMac:"macOS’ta sistem grafik hızlandırmasını ve WKWebView durumunu kontrol edin.",simDisclaimer:"Simulation depends heavily on parameters & filament optics; for reference only.",tabMaterial:"Material",tabLighting:"Lighting",tabSurface:"Surface",tabView:"View",matGroupPla:"PLA Series",matGroupEngineering:"General & Engineering",matGroupComposite:"Composite & Specialty",mat_abs:"ABS",mat_asa:"ASA",mat_tpu:"TPU 95A",mat_pa_nylon:"PA Nylon",mat_pc:"PC",mat_cf_filled:"CF-Filled",mat_wood_pla:"Wood PLA",advancedOpticsSummary:"Advanced Optical Coupling",viewingHint:"Locks FOV and camera distance to match true physical viewing scale on your monitor.",vcTop:"Top",vcBottom:"Bottom",vcFront:"Front",vcBack:"Back",vcLeft:"Left",vcRight:"Right",vcIsoTitle:"Isometric / Reset view",modalModeView:"View Mode",modalModeCompare:"Split Compare",zoomFit:"Fit",zoomOriginal:"1:1",zoomInTitle:"Zoom in (+)",zoomOutTitle:"Zoom out (−)",comparePanHint:"Scroll to zoom · Drag divider to compare · Right-drag or Space+Drag to pan",cavityBounceStrength:"Cavity inter-reflection",tdCouplingScale:"TD/h optical coupling",exposure:"Exposure"},uk:{pageTitle:"GRender — Фотореалістичний симулятор освітлення та відстані перегляду G-code",currentModelTitle:"Поточна модель",generatingSample:"Створення зразка моделі...",noModel:"Немає моделі G-code",loadingGcode:"Завантаження G-code...",hidePanel:"Сховати панель",showPanel:"Показати панель",sampleModel:"Зразок моделі",openGcode:"Відкрити .gcode",resetView:"Скинути камеру",layersSuffix:"{count} шарів",secStructure:"Фільтр моделі та структур",showAllStructures:"Показати всі структури (заповнення й підтримки)",showAllStructuresHint:"Внутрішнє заповнення, вежа очищення та внутрішні підтримки типово приховані для високого FPS.",secMaterial:"PBR-матеріал філаменту",mat_pla:"Звичайний PLA",mat_matte_pla:"Матовий PLA",mat_silk_pla:"Шовковий PLA",mat_petg:"PETG",mat_translucent_pla:"Напівпроз. PLA",tdTitle:"Світлопроникність (TD)",tdModeOff:"Непрозорий (0.0)",tdModeNormal:"Material Default",tdModeTranslucent:"High TD 2×",tdModeCustom:"Власний",tdBtnOff:"TD вимк.",tdBtnNormal:"Default",tdBtnTranslucent:"High TD 2×",tdFineTuneSummary:"Точне налаштування TD (мм)",tdHint:"Призначає фізичний TD за яскравістю з обмеженням альбедо, подвійним пропусканням і розсіюванням 3×3.",tdOffSummary:"TD вимк.",secDefects:"Фізичні дефекти та мікрорельєф",microJitter:"Мікротремтіння шарів (±0.008мм)",zSeam:"Мікросліди Z-шва",gtaoOnRender:"Тіні щілин GTAO при рендері",flowGloss:"Глянець від швидкості потоку",grooveAo:"Мікро-AO міжшарових канавок",secHdri:"HDR-освітлення середовища",hdri_studio:"Студійне м’яке",hdri_daylight:"Денне світло",hdri_warm:"Тепле світло",hdriRotation:"Обертання HDR",showHdriBg:"Розмитий HDR-фон",liveRealisticPreview:"Реалістичний перегляд (HDR + тіні)",hdriFallbackWarn:"Не вдалося завантажити HDR; застосовано резервне світло RoomEnvironment.",roomEnvFallbackTag:" (резерв RoomEnvironment)",secKeyLight:"Косе головне світло й тіні шарів",keyLightAzimuth:"Азимут головного світла",keyLightElevation:"Кут підйому (низький підкреслює шари)",secViewing:"Фізична відстань перегляду",view_free:"Вільний огляд",screenPpi:"PPI екрана",renderCta:"Рендер зображення (2× SSAA)",renderingCta:"Рендеринг 2×...",renderHint:"Виконує 2× суперсемплінг із фізичним світлом та відстанню перегляду, зменшує муар і зберігає PNG.",hudDimensions:"Розмір (мм)",hudSegments:"Сегменти",hudTriangles:"Трикутники",hudParseBuild:"Розбір / Побуд.",hudViewFov:"Відст. / FOV",hudFreeView:"Вільн. (~{dist}мм) / {fov}°",hudPresetView:"{preset} / FOV {fov}° ({coverage}%)",loadingParsing:"Розбір G-code...",loadingReadingGcode:"Читання G-code...",loadingReceivingPct:"Отримання G-code ({pct}%)...",loadingReceivingMb:"Отримання G-code ({mb} МБ)...",loadingParsingFile:"Фоновий розбір {file}...",loadingGeneratingSample:"Створення багатоколірного зразка...",loadingReadingFile:"Читання {file}...",loadingRendering:"Завантаження HDR та 2× рендеринг...",errParseFailed:"Помилка розбору G-code: {error}",errWorkerFailed:"Помилка потоку розбору G-code",errLoadFailed:"Помилка завантаження G-code: {error}",errRenderFailed:"Помилка рендерингу: {error}",emptyTitle:"Немає моделі G-code",emptySubtitle:"Наріжте модель і натисніть «Надіслати до рендеру» або перетягніть файл .gcode сюди.",dropTitle:"Перетягніть файл .gcode сюди",dropSubtitle:"Підтримка багатоколірного G-code OrcaSlicer / Bambu Studio / PrusaSlicer",modalTitle:"Порівняння реалістичного світла та відстані перегляду",pureResultBtn:"Лише результат",splitCompareBtn:"Порівняння",exportPngBtn:"Експорт PNG",closeBtn:"Закрити",altBeforeView:"Початковий інтерактивний вигляд",altAfterView:"Реалістичний 2× рендер",badgeBefore:"Інтерактивний вигляд",badgeAfter:"Реалістичний 2× SSAA",modalViewFree:"Вільний огляд (~{dist}мм)",modalViewPreset:"{preset} · PPI {ppi} · FOV {fov}°",modalRenderStats:"Внутр. {ssW}×{ssH} → Вивід {w}×{h} ({ms} мс)",webglErrTitle:"Не вдалося ініціалізувати контекст WebGL2",webglErrDesc:"GRender потребує апаратного прискорення WebGL2, але поточне середовище не змогло створити контекст WebGL2.",webglErrDetail:"Деталі: {reason}",webglErrNoContext:"Браузер або вбудований WebView не зміг створити контекст WebGL2.",webglErrTipDriver:"Перевірте драйвери відеокарти та підтримку OpenGL / WebGL2.",webglErrTipWin:"У Windows перевірте GPU-прискорення Edge WebView2.",webglErrTipLinux:"У Linux (WebKitGTK) перевірте драйвери EGL / Mesa або параметри GPU-пісочниці.",webglErrTipMac:"У macOS перевірте графічне прискорення системи та стан WKWebView.",simDisclaimer:"Simulation depends heavily on parameters & filament optics; for reference only.",tabMaterial:"Material",tabLighting:"Lighting",tabSurface:"Surface",tabView:"View",matGroupPla:"PLA Series",matGroupEngineering:"General & Engineering",matGroupComposite:"Composite & Specialty",mat_abs:"ABS",mat_asa:"ASA",mat_tpu:"TPU 95A",mat_pa_nylon:"PA Nylon",mat_pc:"PC",mat_cf_filled:"CF-Filled",mat_wood_pla:"Wood PLA",advancedOpticsSummary:"Advanced Optical Coupling",viewingHint:"Locks FOV and camera distance to match true physical viewing scale on your monitor.",vcTop:"Top",vcBottom:"Bottom",vcFront:"Front",vcBack:"Back",vcLeft:"Left",vcRight:"Right",vcIsoTitle:"Isometric / Reset view",modalModeView:"View Mode",modalModeCompare:"Split Compare",zoomFit:"Fit",zoomOriginal:"1:1",zoomInTitle:"Zoom in (+)",zoomOutTitle:"Zoom out (−)",comparePanHint:"Scroll to zoom · Drag divider to compare · Right-drag or Space+Drag to pan",cavityBounceStrength:"Cavity inter-reflection",tdCouplingScale:"TD/h optical coupling",exposure:"Exposure"},vi:{pageTitle:"GRender — Trình mô phỏng ánh sáng thực tế & khoảng cách nhìn G-code",currentModelTitle:"Mô hình hiện tại",generatingSample:"Đang tạo mô hình mẫu...",noModel:"Chưa có mô hình G-code",loadingGcode:"Đang tải G-code...",hidePanel:"Ẩn bảng",showPanel:"Hiện bảng",sampleModel:"Mô hình mẫu",openGcode:"Mở .gcode",resetView:"Đặt lại góc nhìn",layersSuffix:"{count} lớp",secStructure:"Bộ lọc mô hình & cấu trúc",showAllStructures:"Hiện tất cả cấu trúc (điền đầy & giá đỡ)",showAllStructuresHint:"Mặc định ẩn phần điền đầy bên trong, tháp lau và giá đỡ trong để giữ FPS cao.",secMaterial:"Vật liệu PBR sợi nhựa",mat_pla:"PLA thường",mat_matte_pla:"PLA nhám",mat_silk_pla:"PLA lụa",mat_petg:"PETG",mat_translucent_pla:"PLA bán trong suốt",tdTitle:"Độ truyền sáng theo màu (TD)",tdModeOff:"Đục hoàn toàn (0.0)",tdModeNormal:"Material Default",tdModeTranslucent:"High TD 2×",tdModeCustom:"Tùy chỉnh",tdBtnOff:"Tắt TD",tdBtnNormal:"Default",tdBtnTranslucent:"High TD 2×",tdFineTuneSummary:"Tinh chỉnh TD từng sợi nhựa (mm)",tdHint:"Tự động phân bổ TD vật lý theo độ sáng với giới hạn albedo, truyền qua thành trong hai lượt và tán xạ 3×3.",tdOffSummary:"Tắt TD",secDefects:"Khuyết tật vật lý & vi bề mặt",microJitter:"Rung vi mô giữa các lớp (±0.008mm)",zSeam:"Vi vết nối Z-Seam đầu/cuối",gtaoOnRender:"Bóng khe GTAO khi xuất ảnh",flowGloss:"Độ bóng thay đổi theo lưu lượng",grooveAo:"Vi-AO rãnh giữa các lớp",secHdri:"Ánh sáng môi trường HDR",hdri_studio:"Studio dịu",hdri_daylight:"Ánh sáng tự nhiên",hdri_warm:"Trong nhà ấm",hdriRotation:"Xoay HDR",showHdriBg:"Hiện nền HDR làm mờ",liveRealisticPreview:"Xem trước thực tế (HDR + Bóng đổ)",hdriFallbackWarn:"Tải HDR thất bại; đã chuyển sang ánh sáng dự phòng RoomEnvironment.",roomEnvFallbackTag:" (Dự phòng RoomEnvironment)",secKeyLight:"Ánh sáng chính xiên & bóng lớp in",keyLightAzimuth:"Góc phương vị đèn chính",keyLightElevation:"Góc ngẩng (góc thấp làm rõ vân lớp)",secViewing:"Khoảng cách nhìn vật lý",view_free:"Góc nhìn tự do",screenPpi:"PPI màn hình",renderCta:"Kết xuất ảnh (2× Siêu lấy mẫu)",renderingCta:"Đang kết xuất 2×...",renderHint:"Kết xuất so sánh 2× dưới ánh sáng vật lý và khoảng cách thực, giảm moiré và hỗ trợ xuất PNG.",hudDimensions:"Kích thước (mm)",hudSegments:"Đoạn đùn",hudTriangles:"Số tam giác",hudParseBuild:"Phân tích / Dựng",hudViewFov:"Khoảng cách / FOV",hudFreeView:"Tự do (~{dist}mm) / {fov}°",hudPresetView:"{preset} / FOV {fov}° ({coverage}%)",loadingParsing:"Đang phân tích G-code...",loadingReadingGcode:"Đang đọc G-code đã cắt lớp...",loadingReceivingPct:"Đang nhận G-code ({pct}%)...",loadingReceivingMb:"Đang nhận G-code ({mb} MB)...",loadingParsingFile:"Đang phân tích nền {file}...",loadingGeneratingSample:"Đang tạo và phân tích mẫu đa màu...",loadingReadingFile:"Đang đọc {file}...",loadingRendering:"Đang tải HDR và kết xuất 2×...",errParseFailed:"Phân tích G-code thất bại: {error}",errWorkerFailed:"Lỗi luồng phân tích G-code",errLoadFailed:"Tải G-code thất bại: {error}",errRenderFailed:"Kết xuất thất bại: {error}",emptyTitle:"Chưa có mô hình G-code",emptySubtitle:"Hãy cắt lớp rồi nhấn «Gửi tới kết xuất» hoặc kéo thả tệp .gcode vào đây.",dropTitle:"Thả tệp .gcode vào đây",dropSubtitle:"Hỗ trợ G-code đa màu OrcaSlicer / Bambu Studio / PrusaSlicer",modalTitle:"So sánh ánh sáng thực tế & khoảng cách nhìn",pureResultBtn:"Chỉ xem kết quả",splitCompareBtn:"So sánh chia đôi",exportPngBtn:"Xuất PNG",closeBtn:"Đóng",altBeforeView:"Góc nhìn tương tác gốc",altAfterView:"Ảnh kết xuất thực tế 2×",badgeBefore:"Góc nhìn tương tác",badgeAfter:"Thực tế 2× siêu lấy mẫu",modalViewFree:"Góc nhìn tự do (~{dist}mm)",modalViewPreset:"{preset} · PPI {ppi} · FOV {fov}°",modalRenderStats:"Nội bộ {ssW}×{ssH} → Xuất {w}×{h} ({ms} ms)",webglErrTitle:"Không thể khởi tạo ngữ cảnh WebGL2",webglErrDesc:"GRender yêu cầu tăng tốc phần cứng WebGL2, nhưng môi trường hiện tại không thể tạo ngữ cảnh WebGL2.",webglErrDetail:"Chi tiết: {reason}",webglErrNoContext:"Trình duyệt hoặc WebView nhúng không thể tạo ngữ cảnh WebGL2.",webglErrTipDriver:"Kiểm tra trình điều khiển đồ họa đã cài đặt và hỗ trợ OpenGL / WebGL2.",webglErrTipWin:"Trên Windows, hãy đảm bảo Edge WebView2 đã bật tăng tốc phần cứng GPU.",webglErrTipLinux:"Trên Linux (WebKitGTK), hãy kiểm tra trình điều khiển EGL / Mesa hoặc sandbox GPU.",webglErrTipMac:"Trên macOS, hãy kiểm tra tăng tốc đồ họa hệ thống và trạng thái WKWebView.",simDisclaimer:"Simulation depends heavily on parameters & filament optics; for reference only.",tabMaterial:"Material",tabLighting:"Lighting",tabSurface:"Surface",tabView:"View",matGroupPla:"PLA Series",matGroupEngineering:"General & Engineering",matGroupComposite:"Composite & Specialty",mat_abs:"ABS",mat_asa:"ASA",mat_tpu:"TPU 95A",mat_pa_nylon:"PA Nylon",mat_pc:"PC",mat_cf_filled:"CF-Filled",mat_wood_pla:"Wood PLA",advancedOpticsSummary:"Advanced Optical Coupling",viewingHint:"Locks FOV and camera distance to match true physical viewing scale on your monitor.",vcTop:"Top",vcBottom:"Bottom",vcFront:"Front",vcBack:"Back",vcLeft:"Left",vcRight:"Right",vcIsoTitle:"Isometric / Reset view",modalModeView:"View Mode",modalModeCompare:"Split Compare",zoomFit:"Fit",zoomOriginal:"1:1",zoomInTitle:"Zoom in (+)",zoomOutTitle:"Zoom out (−)",comparePanHint:"Scroll to zoom · Drag divider to compare · Right-drag or Space+Drag to pan",cavityBounceStrength:"Cavity inter-reflection",tdCouplingScale:"TD/h optical coupling",exposure:"Exposure"}},Zr={...I0,...N0},U0={ca:"ca",cs:"cs",sk:"cs",de:"de",en:"en",es:"es",fr:"fr",hu:"hu",it:"it",ja:"ja",ko:"ko",lt:"lt",nl:"nl",pl:"pl",pt:"pt_BR",ru:"ru",sv:"sv",tr:"tr",uk:"uk",vi:"vi"};function po(n){let e=(n??"").trim();if(!e&&typeof navigator<"u"&&navigator.language&&(e=navigator.language.trim()),!e)return"en";const t=e.toLowerCase().replace(/-/g,"_");if(t==="zh_tw"||t==="zh_hk"||t==="zh_mo"||t==="zh_hant"||t.startsWith("zh_hant_"))return"zh_TW";if(t==="zh_cn"||t==="zh_sg"||t==="zh_hans"||t.startsWith("zh_hans_")||t==="zh")return"zh_CN";if(t==="pt_br"||t==="pt")return"pt_BR";const i=t.split("_")[0];return U0[i]??"en"}function Yc(n){return n==="zh_CN"?"zh-CN":n==="zh_TW"?"zh-TW":n==="pt_BR"?"pt-BR":n}function mi(n,e,t){let s=(Zr[n]??Zr.en)[e]??Zr.en[e]??"";if(t)for(const[r,a]of Object.entries(t))s=s.replaceAll(`{${r}}`,String(a));return s}function O0(n){try{const t=document.createElement("canvas").getContext("webgl2");return t?(t.getExtension("WEBGL_lose_context")?.loseContext(),{ok:!0}):{ok:!1,reason:mi(n,"webglErrNoContext")}}catch(e){return{ok:!1,reason:e instanceof Error?e.message:String(e)}}}function kl(n){if(typeof n!="string")return null;const e=n.trim();return/^#[0-9a-fA-F]{6}$/.test(e)?e.toUpperCase():/^#[0-9a-fA-F]{8}$/.test(e)?e.slice(0,7).toUpperCase():/^[0-9a-fA-F]{6}$/.test(e)?`#${e.toUpperCase()}`:null}function $n(n){const e=new URL(n,window.location.href);return e.searchParams.set("_ts",String(Date.now())),e.toString()}function zl(n,e,t){let i=e;const s=()=>{document.documentElement.lang=Yc(i),document.title=mi(i,"pageTitle");const r=t?t.replace(/[<>&"]/g,""):"";n.innerHTML=`
      <div class="webgl-error">
        <div class="webgl-error-card">
          <h1>${mi(i,"webglErrTitle")}</h1>
          <p>${mi(i,"webglErrDesc")}</p>
          ${r?`<p style="color:#94a3b8;font-size:12px;">${mi(i,"webglErrDetail",{reason:r})}</p>`:""}
          <ul>
            <li>${mi(i,"webglErrTipDriver")}</li>
            <li>${mi(i,"webglErrTipWin")}</li>
            <li>${mi(i,"webglErrTipLinux")}</li>
            <li>${mi(i,"webglErrTipMac")}</li>
          </ul>
        </div>
      </div>
    `};s(),window.GRenderBridge={load:async()=>{},clear:()=>{},setActive:()=>{},setLanguage:r=>{i=po(r),s()},dispose:()=>{},beginAssemblySession:()=>{},pushAssemblyPlate:async()=>{},pushAssemblyMetadata:async()=>{},commitAssemblySession:async()=>{}}}const B0={showAllStructures:!1,materialPreset:"pla",tdMode:"normal_pla",filamentTds:[],enableMicroJitter:!0,enableZSeam:!0,flowGlossStrength:.65,grooveAoStrength:.85,cavityBounceStrength:.75,tdCouplingScale:1,exposure:.95,enableGtaoOnRender:!0,hdriPreset:"studio",hdriRotationDeg:35,showHdriBackground:!1,liveRealisticPreview:!0,keyLightAzimuthDeg:42,keyLightElevationDeg:32,viewingDistance:"free",ppi:110},G0={"30cm":"30 cm","50cm":"50 cm","1m":"1 m"},Vl={pla:"mat_pla",matte_pla:"mat_matte_pla",silk_pla:"mat_silk_pla",translucent_pla:"mat_translucent_pla",petg:"mat_petg",abs:"mat_abs",asa:"mat_asa",tpu:"mat_tpu",pa_nylon:"mat_pa_nylon",pc:"mat_pc",cf_filled:"mat_cf_filled",wood_pla:"mat_wood_pla"},k0=[{titleKey:"matGroupPla",ids:["pla","matte_pla","silk_pla","translucent_pla"]},{titleKey:"matGroupEngineering",ids:["petg","abs","asa","tpu","pa_nylon","pc"]},{titleKey:"matGroupComposite",ids:["cf_filled","wood_pla"]}],z0={top:[0,1,0],bottom:[0,-1,0],front:[0,0,1],back:[0,0,-1],right:[1,0,0],left:[-1,0,0]},Hl={studio:"hdri_studio",daylight:"hdri_daylight",warm:"hdri_warm"},Wl={off:"tdModeOff",normal_pla:"tdModeNormal",translucent_pla:"tdModeTranslucent",custom:"tdModeCustom"};class V0{root;locale;settings={...B0};worker;parseRequestId=0;loadSeq=0;sceneCtrl;currentResult=null;currentFilamentColors=[];defaultBaseTds=[];lastStats=null;currentFileName="";currentLayerCount=0;isRendering=!1;isLoadingModel=!1;viewerMode="view";compareSplitPct=50;viewerNatW=1280;viewerNatH=720;viewerFitZoom=1;viewerZoom=1;viewerPanX=0;viewerPanY=0;spaceKeyDown=!1;sidebarCollapsed=!1;disposed=!1;isEmbedded=!1;pendingMeta=null;fetchAbortCtrl=null;windowAbortCtrl=new AbortController;pendingWorkerRequests=new Map;activeAssemblySession=null;errorToastTimer=null;vcRotMat=new Je;vcInvQuat=new ui;vcVec=new W;lastVcQuat=new ui(NaN,NaN,NaN,NaN);vcTriadReady=!1;vcAxes=[];vcOriginDot=null;vcLastOrder="";tdSliderTimer=null;pendingTdPatch=null;lightSliderRaf=0;pendingLightPatch=null;appShell;filePillText;swatchesEl;hudEl;loadingPill;loadingText;errorToast;emptyStateEl;togglePanelBtn;renderBtn;renderBtnText;fallbackWarnEl;dropOverlay;fileInput;viewCubeEl;vcTriadGroup;modalBackdrop;modalMeta;modeViewBtn;modeCompareBtn;compareStage;compareWrap;compareBeforeWrap;compareBeforeImg;compareAfterImg;compareDivider;compareLeftBadge;compareRightBadge;compareHintPill;zoomPctText;tdFilamentList;constructor(e,t){this.root=e,this.locale=t;const i=new URLSearchParams(window.location.search);this.isEmbedded=i.get("embedded")==="1";const s=i.get("empty")==="1",r=i.get("gcode"),a=i.get("meta");this.worker=new Worker(new URL(""+new URL("gcodeParser.worker-C1CVxBU0.js",import.meta.url).href,import.meta.url),{type:"module"}),this.worker.onmessage=c=>{if(this.disposed)return;const l=c.data,d=this.pendingWorkerRequests.get(l.id);if(d){if(this.pendingWorkerRequests.delete(l.id),d.sessionId){const f=this.activeAssemblySession;f&&f.sessionId===d.sessionId&&f.workerRequestIds.delete(l.id)}if(!l.ok){d.kind==="single"&&(this.setLoading(!1),this.showError(this.tr("errParseFailed",{error:l.error})),this.enterEmptyState()),d.reject(new Error(l.error));return}if(d.kind==="assembly"){"objects"in l?d.resolve(l.objects):d.reject(new Error("Unexpected worker response for assembly parse"));return}if(!("data"in l)){d.reject(new Error("Unexpected worker response for single parse"));return}this.setLoading(!1),this.onParsed(l.data),d.resolve(l.data)}},this.worker.onerror=c=>{if(this.disposed)return;this.setLoading(!1),console.error("Worker error:",c);const l=c.message||this.tr("errWorkerFailed");this.showError(l),this.cancelActiveAssembly("Worker error"),this.rejectAllPendingWorkerRequests(new Error(l)),this.enterEmptyState()},this.buildDOM(),this.initViewCubeTriad(),this.bindEvents(),this.applyLocale(this.locale);const o=this.root.querySelector("#viewport");this.sceneCtrl=new S0(o,this.settings,c=>{this.updateHud(c)}),this.sceneCtrl.setCameraChangeListener(c=>{this.syncViewCube(c)}),this.registerBridge(),r&&!s?(this.enterEmptyState(),this.loadFromUrls(r,a??void 0).catch(c=>{console.error("Initial gcode load failed:",c)})):this.isEmbedded||s?this.enterEmptyState():this.loadSampleModel()}tr(e,t){return mi(this.locale,e,t)}viewLabel(e){return e==="free"?this.tr("view_free"):G0[e]}buildDOM(){this.root.innerHTML=`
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
            <span id="simDisclaimer" class="sim-disclaimer" data-i18n="simDisclaimer" data-i18n-title="simDisclaimer"></span>
          </div>

          <div class="topbar-actions">
            <button id="togglePanelBtn" class="btn" type="button"></button>
            <button id="sampleBtn" class="btn" type="button" data-i18n="sampleModel"></button>
            <button id="openFileBtn" class="btn" type="button" data-i18n="openGcode"></button>
            <button id="resetCamBtn" class="btn" type="button" data-i18n="resetView"></button>
            <button id="renderBtn" class="btn btn-primary topbar-render-btn" type="button" data-i18n-title="renderHint">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                <path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z"></path>
                <circle cx="12" cy="13" r="4"></circle>
              </svg>
              <span id="renderBtnText"></span>
            </button>
            <input id="fileInput" type="file" accept=".gcode,.gco,.g,text/plain" hidden />
          </div>
        </header>

        <aside id="sidebar" class="sidebar">
          <div class="sidebar-tabs" role="tablist">
            <button class="sidebar-tab-btn active" data-tab="material" data-i18n="tabMaterial" type="button"></button>
            <button class="sidebar-tab-btn" data-tab="lighting" data-i18n="tabLighting" type="button"></button>
            <button class="sidebar-tab-btn" data-tab="surface" data-i18n="tabSurface" type="button"></button>
            <button class="sidebar-tab-btn" data-tab="view" data-i18n="tabView" type="button"></button>
          </div>

          <div class="sidebar-body">
            <div class="tab-pane active" data-tab-pane="material">
              <div class="section">
                <div class="section-title"><span data-i18n="secMaterial"></span></div>
                <div id="materialBtns" style="display:flex;flex-direction:column;gap:8px;">
                  ${k0.map(e=>`
                    <div class="mat-group">
                      <div class="mat-group-label" data-i18n="${e.titleKey}"></div>
                      <div class="seg-grid">
                        ${e.ids.map(t=>`<button class="seg-btn ${t===this.settings.materialPreset?"active":""}" data-mat="${t}" data-i18n="${Vl[t]}" type="button"></button>`).join("")}
                      </div>
                    </div>`).join("")}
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
                  <details class="td-details">
                    <summary data-i18n="advancedOpticsSummary"></summary>
                    <div class="slider-row" style="margin-top:8px;">
                      <div class="slider-head">
                        <span data-i18n="tdCouplingScale"></span>
                        <strong id="tdCouplingVal">${Math.round(this.settings.tdCouplingScale*100)}%</strong>
                      </div>
                      <input id="tdCouplingSlider" type="range" min="0" max="250" step="5" value="${Math.round(this.settings.tdCouplingScale*100)}" />
                    </div>
                  </details>
                  <p class="hint-text" data-i18n="tdHint"></p>
                </div>
              </div>
            </div>

            <div class="tab-pane" data-tab-pane="lighting">
              <div class="section">
                <div class="section-title"><span data-i18n="secHdri"></span></div>
                <div id="hdriBtns" class="seg-grid seg-grid-3">
                  ${["studio","daylight","warm"].map(e=>`<button class="seg-btn ${e===this.settings.hdriPreset?"active":""}" data-hdri="${e}" data-i18n="${Hl[e]}" type="button"></button>`).join("")}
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
                  <input id="livePhotoChk" type="checkbox" ${this.settings.liveRealisticPreview?"checked":""} />
                </label>
                <div class="slider-row">
                  <div class="slider-head">
                    <span data-i18n="exposure"></span>
                    <strong id="exposureVal">${this.settings.exposure.toFixed(2)}</strong>
                  </div>
                  <input id="exposureSlider" type="range" min="50" max="150" step="2" value="${Math.round(this.settings.exposure*100)}" />
                </div>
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
            </div>

            <div class="tab-pane" data-tab-pane="surface">
              <div class="section">
                <div class="section-title"><span data-i18n="secStructure"></span></div>
                <label class="toggle-row">
                  <span data-i18n="showAllStructures"></span>
                  <input id="showAllChk" type="checkbox" />
                </label>
                <p class="hint-text" data-i18n="showAllStructuresHint"></p>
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
                  <input id="grooveAoSlider" type="range" min="0" max="150" value="${Math.round(this.settings.grooveAoStrength*100)}" />
                </div>
                <div class="slider-row">
                  <div class="slider-head">
                    <span data-i18n="cavityBounceStrength"></span>
                    <strong id="cavityBounceVal">${Math.round(this.settings.cavityBounceStrength*100)}%</strong>
                  </div>
                  <input id="cavityBounceSlider" type="range" min="0" max="150" step="5" value="${Math.round(this.settings.cavityBounceStrength*100)}" />
                </div>
              </div>
            </div>

            <div class="tab-pane" data-tab-pane="view">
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
                <p class="hint-text" data-i18n="viewingHint"></p>
              </div>
            </div>
          </div>
        </aside>

        <div id="viewcubeDock" class="viewcube-dock">
          <div class="viewcube-stage">
            <div id="viewcubeCube" class="viewcube-cube">
              <button class="vc-face vc-front" data-vc="front" data-i18n="vcFront" type="button"></button>
              <button class="vc-face vc-back" data-vc="back" data-i18n="vcBack" type="button"></button>
              <button class="vc-face vc-right" data-vc="right" data-i18n="vcRight" type="button"></button>
              <button class="vc-face vc-left" data-vc="left" data-i18n="vcLeft" type="button"></button>
              <button class="vc-face vc-top" data-vc="top" data-i18n="vcTop" type="button"></button>
              <button class="vc-face vc-bottom" data-vc="bottom" data-i18n="vcBottom" type="button"></button>
            </div>
          </div>
          <div class="viewcube-side">
            <button id="vcIsoBtn" class="vc-iso-btn" data-i18n-title="vcIsoTitle" type="button">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round" aria-hidden="true">
                <path d="M12 2L2 7l10 5 10-5-10-5z"></path>
                <path d="M2 17l10 5 10-5"></path>
                <path d="M2 12l10 5 10-5"></path>
              </svg>
            </button>
            <svg class="vc-triad" viewBox="0 0 44 44" aria-hidden="true">
              <g id="vcTriadGroup"></g>
            </svg>
          </div>
        </div>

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
                <div class="modal-mode-switch">
                  <button id="modeViewBtn" class="modal-mode-btn active" type="button" data-i18n="modalModeView"></button>
                  <button id="modeCompareBtn" class="modal-mode-btn" type="button" data-i18n="modalModeCompare"></button>
                </div>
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
              </div>
              <div id="compareLeftBadge" class="compare-badge left" data-i18n="badgeBefore"></div>
              <div id="compareRightBadge" class="compare-badge right" data-i18n="badgeAfter"></div>
              <div id="compareHintPill" class="compare-pan-hint" data-i18n="comparePanHint"></div>
              <div class="viewer-zoom-bar">
                <button id="zoomOutBtn" class="zoom-bar-btn" type="button" data-i18n-title="zoomOutTitle">−</button>
                <span id="zoomPctText" class="zoom-pct-label">100%</span>
                <button id="zoomInBtn" class="zoom-bar-btn" type="button" data-i18n-title="zoomInTitle">+</button>
                <button id="zoom100Btn" class="zoom-bar-btn" type="button" data-i18n="zoomOriginal"></button>
                <button id="zoomFitBtn" class="zoom-bar-btn" type="button" data-i18n="zoomFit"></button>
              </div>
            </div>
          </div>
        </div>
      </div>
    `,this.appShell=this.root.querySelector(".app-shell"),this.filePillText=this.root.querySelector("#fileNameText"),this.swatchesEl=this.root.querySelector("#swatches"),this.hudEl=this.root.querySelector("#hud"),this.loadingPill=this.root.querySelector("#loadingPill"),this.loadingText=this.root.querySelector("#loadingText"),this.errorToast=this.root.querySelector("#errorToast"),this.emptyStateEl=this.root.querySelector("#emptyState"),this.togglePanelBtn=this.root.querySelector("#togglePanelBtn"),this.renderBtn=this.root.querySelector("#renderBtn"),this.renderBtnText=this.root.querySelector("#renderBtnText"),this.fallbackWarnEl=this.root.querySelector("#fallbackWarn"),this.dropOverlay=this.root.querySelector("#dropOverlay"),this.fileInput=this.root.querySelector("#fileInput"),this.viewCubeEl=this.root.querySelector("#viewcubeCube"),this.vcTriadGroup=this.root.querySelector("#vcTriadGroup"),this.modalBackdrop=this.root.querySelector("#modalBackdrop"),this.modalMeta=this.root.querySelector("#modalMeta"),this.modeViewBtn=this.root.querySelector("#modeViewBtn"),this.modeCompareBtn=this.root.querySelector("#modeCompareBtn"),this.compareStage=this.root.querySelector("#compareStage"),this.compareWrap=this.root.querySelector("#compareWrap"),this.compareBeforeWrap=this.root.querySelector("#compareBeforeWrap"),this.compareBeforeImg=this.root.querySelector("#compareBeforeImg"),this.compareAfterImg=this.root.querySelector("#compareAfterImg"),this.compareDivider=this.root.querySelector("#compareDivider"),this.compareLeftBadge=this.root.querySelector("#compareLeftBadge"),this.compareRightBadge=this.root.querySelector("#compareRightBadge"),this.compareHintPill=this.root.querySelector("#compareHintPill"),this.zoomPctText=this.root.querySelector("#zoomPctText"),this.tdFilamentList=this.root.querySelector("#tdFilamentList")}bindEvents(){const e=this.root.querySelector("#sidebar");this.togglePanelBtn.addEventListener("click",()=>{this.sidebarCollapsed=!this.sidebarCollapsed,e.classList.toggle("collapsed",this.sidebarCollapsed),this.appShell.classList.toggle("sidebar-collapsed",this.sidebarCollapsed),this.togglePanelBtn.textContent=this.sidebarCollapsed?this.tr("showPanel"):this.tr("hidePanel")}),this.root.querySelector(".sidebar-tabs").addEventListener("click",P=>{const O=P.target.closest("[data-tab]");if(!O)return;const V=O.dataset.tab;this.root.querySelectorAll(".sidebar-tab-btn").forEach(te=>{te.classList.toggle("active",te.dataset.tab===V)}),this.root.querySelectorAll("[data-tab-pane]").forEach(te=>{te.classList.toggle("active",te.dataset.tabPane===V)})}),this.root.querySelector("#viewcubeDock").addEventListener("click",P=>{const O=P.target.closest("[data-vc]");if(O){const V=O.dataset.vc,[te,ue,H]=z0[V];this.sceneCtrl.animateCameraToDirection(new W(te,ue,H));return}P.target.closest("#vcIsoBtn")&&this.sceneCtrl.animateCameraToDirection(new W(.68,.44,.78))}),this.root.querySelector("#sampleBtn").addEventListener("click",()=>this.loadSampleModel()),this.root.querySelector("#openFileBtn").addEventListener("click",()=>this.fileInput.click()),this.root.querySelector("#resetCamBtn").addEventListener("click",()=>this.sceneCtrl.resetCamera()),this.fileInput.addEventListener("change",()=>{const P=this.fileInput.files?.[0];P&&this.loadFile(P),this.fileInput.value=""});let t=0;const i={signal:this.windowAbortCtrl.signal};window.addEventListener("dragenter",P=>{P.preventDefault(),t++,this.dropOverlay.classList.add("visible")},i),window.addEventListener("dragover",P=>P.preventDefault(),i),window.addEventListener("dragleave",()=>{t=Math.max(0,t-1),t===0&&this.dropOverlay.classList.remove("visible")},i),window.addEventListener("drop",P=>{P.preventDefault(),t=0,this.dropOverlay.classList.remove("visible");const O=P.dataTransfer?.files?.[0];O&&this.loadFile(O)},i);const s=this.root.querySelector("#showAllChk");s.addEventListener("change",()=>{this.applySettings({showAllStructures:s.checked})});const r=P=>{const O=this.root.querySelector("#tdModeLabel");O.textContent=this.tr(Wl[P]),this.root.querySelectorAll("[data-tdmode]").forEach(V=>{V.classList.toggle("active",V.dataset.tdmode===P)})},a=P=>{const O=An[this.settings.materialPreset].tdScale,V=$s(this.defaultBaseTds,P,O);r(P),this.settings={...this.settings,tdMode:P,filamentTds:V},this.renderTdFilamentSliders(),this.sceneCtrl.updateSettings({tdMode:P,filamentTds:V})};this.root.querySelector("#materialBtns").addEventListener("click",P=>{const O=P.target.closest("[data-mat]");if(!O)return;const V=O.dataset.mat;this.setActiveBtn("#materialBtns",O);const te=An[V].tdScale,ue=this.settings.tdMode==="off"?"off":this.settings.tdMode==="translucent_pla"||V==="translucent_pla"?"translucent_pla":"normal_pla",H=$s(this.defaultBaseTds,ue,te);r(ue),this.settings={...this.settings,materialPreset:V,tdMode:ue,filamentTds:H},this.renderTdFilamentSliders(),this.sceneCtrl.updateSettings({materialPreset:V,tdMode:ue,filamentTds:H})}),this.root.querySelector("#tdModeBtns").addEventListener("click",P=>{const O=P.target.closest("[data-tdmode]");if(!O)return;const V=O.dataset.tdmode;a(V)}),this.tdFilamentList.addEventListener("input",P=>{const O=P.target.closest("[data-fil-td]");if(!O)return;const V=Number(O.dataset.filTd),te=Number(O.value),ue=[...this.settings.filamentTds];ue[V]=te;const H=this.tdFilamentList.querySelector(`[data-fil-val="${V}"]`);H&&(H.textContent=`${te.toFixed(1)} mm`),r("custom"),this.scheduleTdPatch({tdMode:"custom",filamentTds:ue})});const o=this.root.querySelector("#microJitterChk");o.addEventListener("change",()=>{this.applySettings({enableMicroJitter:o.checked})});const c=this.root.querySelector("#zSeamChk");c.addEventListener("change",()=>{this.applySettings({enableZSeam:c.checked})});const l=this.root.querySelector("#gtaoChk");l.addEventListener("change",()=>{this.applySettings({enableGtaoOnRender:l.checked})});const d=this.root.querySelector("#flowGlossSlider"),f=this.root.querySelector("#flowGlossVal");d.addEventListener("input",()=>{const P=Number(d.value);f.textContent=`${P}%`,this.scheduleLightPatch({flowGlossStrength:P/100})});const h=this.root.querySelector("#grooveAoSlider"),u=this.root.querySelector("#grooveAoVal");h.addEventListener("input",()=>{const P=Number(h.value);u.textContent=`${P}%`,this.scheduleLightPatch({grooveAoStrength:P/100})});const m=this.root.querySelector("#cavityBounceSlider"),M=this.root.querySelector("#cavityBounceVal");m.addEventListener("input",()=>{const P=Number(m.value);M.textContent=`${P}%`,this.scheduleLightPatch({cavityBounceStrength:P/100})});const g=this.root.querySelector("#tdCouplingSlider"),p=this.root.querySelector("#tdCouplingVal");g.addEventListener("input",()=>{const P=Number(g.value);p.textContent=`${P}%`,this.scheduleTdPatch({tdCouplingScale:P/100})});const S=this.root.querySelector("#exposureSlider"),T=this.root.querySelector("#exposureVal");S.addEventListener("input",()=>{const P=Number(S.value)/100;T.textContent=P.toFixed(2),this.scheduleLightPatch({exposure:P})}),this.root.querySelector("#hdriBtns").addEventListener("click",P=>{const O=P.target.closest("[data-hdri]");if(!O)return;const V=O.dataset.hdri;this.setActiveBtn("#hdriBtns",O),this.applySettings({hdriPreset:V})});const x=this.root.querySelector("#hdriRotSlider"),R=this.root.querySelector("#hdriRotVal");x.addEventListener("input",()=>{const P=Number(x.value);R.textContent=`${P}°`,this.scheduleLightPatch({hdriRotationDeg:P})});const w=this.root.querySelector("#hdriBgChk");w.addEventListener("change",()=>{this.applySettings({showHdriBackground:w.checked})});const v=this.root.querySelector("#livePhotoChk");v.addEventListener("change",()=>{this.applySettings({liveRealisticPreview:v.checked})});const b=this.root.querySelector("#azSlider"),L=this.root.querySelector("#azVal");b.addEventListener("input",()=>{const P=Number(b.value);L.textContent=`${P}°`,this.scheduleLightPatch({keyLightAzimuthDeg:P})});const C=this.root.querySelector("#elSlider"),D=this.root.querySelector("#elVal");C.addEventListener("input",()=>{const P=Number(C.value);D.textContent=`${P}°`,this.scheduleLightPatch({keyLightElevationDeg:P})}),this.root.querySelector("#viewBtns").addEventListener("click",P=>{const O=P.target.closest("[data-view]");if(!O)return;const V=O.dataset.view;this.setActiveBtn("#viewBtns",O),this.applySettings({viewingDistance:V})});const F=this.root.querySelector("#ppiInput"),U=P=>{this.root.querySelectorAll("[data-ppi]").forEach(O=>{O.classList.toggle("active",Number(O.dataset.ppi)===P)})};F.addEventListener("change",()=>{const P=Math.max(60,Math.min(400,Number(F.value)||110));F.value=String(P),U(P),this.applySettings({ppi:P})}),this.root.querySelector(".ppi-presets").addEventListener("click",P=>{const O=P.target.closest("[data-ppi]");if(!O)return;const V=Number(O.dataset.ppi);F.value=String(V),U(V),this.applySettings({ppi:V})}),this.renderBtn.addEventListener("click",()=>void this.handleRenderClick());const E=()=>{this.modalBackdrop.classList.remove("open")};this.root.querySelector("#closeModalBtn").addEventListener("click",E),this.modalBackdrop.addEventListener("click",P=>{P.target===this.modalBackdrop&&E()}),window.addEventListener("keydown",P=>{P.code==="Space"&&(this.spaceKeyDown=!0),P.key==="Escape"&&this.modalBackdrop.classList.contains("open")&&E()},i),window.addEventListener("keyup",P=>{P.code==="Space"&&(this.spaceKeyDown=!1)},i),this.modeViewBtn.addEventListener("click",()=>{this.viewerMode="view",this.syncViewerModeUi()}),this.modeCompareBtn.addEventListener("click",()=>{this.viewerMode="compare",this.syncViewerModeUi()}),this.root.querySelector("#zoomInBtn").addEventListener("click",()=>{this.zoomViewerAt(this.viewerZoom*1.25)}),this.root.querySelector("#zoomOutBtn").addEventListener("click",()=>{this.zoomViewerAt(this.viewerZoom/1.25)}),this.root.querySelector("#zoom100Btn").addEventListener("click",()=>{this.zoomViewerAt(1)}),this.root.querySelector("#zoomFitBtn").addEventListener("click",()=>{this.fitViewerToStage()}),this.root.querySelector("#downloadPngBtn").addEventListener("click",()=>{if(!this.currentResult)return;const P=document.createElement("a");P.href=this.currentResult.afterDataUrl,P.download=`grender-${this.currentResult.hdriPreset}-${this.currentResult.materialPreset}-${this.currentResult.viewing.preset}.png`,P.click()}),this.compareStage.addEventListener("contextmenu",P=>{this.viewerMode==="compare"&&P.preventDefault()}),this.compareStage.addEventListener("wheel",P=>{if(!this.modalBackdrop.classList.contains("open"))return;P.preventDefault();const O=P.deltaY<0?1.15:1/1.15;this.zoomViewerAt(this.viewerZoom*O,P.clientX,P.clientY)},{passive:!1}),this.compareStage.addEventListener("dblclick",P=>{this.viewerMode==="view"&&(Math.abs(this.viewerZoom-this.viewerFitZoom)<.03?this.zoomViewerAt(2,P.clientX,P.clientY):this.fitViewerToStage())});let I="none",B=0,z=0;const J=P=>{const O=this.compareWrap.getBoundingClientRect();if(O.width<=0)return;const V=Math.max(0,Math.min(100,(P-O.left)/O.width*100));this.compareSplitPct=V,this.updateCompareSplit(V)};this.compareStage.addEventListener("pointerdown",P=>{B=P.clientX,z=P.clientY,(this.viewerMode==="view"?P.button===0||P.button===1||P.button===2:P.button===1||P.button===2||P.button===0&&this.spaceKeyDown)?(I="pan",this.compareStage.classList.add("panning")):this.viewerMode==="compare"&&P.button===0&&(I="split",J(P.clientX))}),window.addEventListener("pointermove",P=>{I!=="none"&&(I==="pan"?(this.viewerPanX+=P.clientX-B,this.viewerPanY+=P.clientY-z,B=P.clientX,z=P.clientY,this.applyViewerTransform()):I==="split"&&J(P.clientX))},i),window.addEventListener("pointerup",()=>{I==="pan"&&this.compareStage.classList.remove("panning"),I="none"},i)}setActiveBtn(e,t){this.root.querySelectorAll(`${e} .seg-btn`).forEach(i=>i.classList.remove("active")),t.classList.add("active")}renderTdFilamentSliders(){this.tdFilamentList.innerHTML=this.currentFilamentColors.map((e,t)=>{const i=this.settings.filamentTds[t]??0;return`
          <div class="td-fil-item">
            <div class="td-fil-head">
              <span class="td-fil-name">
                <span class="swatch" style="background:${e}"></span>
                <span>T${t} (${e})</span>
              </span>
              <span class="td-fil-val" data-fil-val="${t}">${i.toFixed(1)} mm</span>
            </div>
            <input type="range" min="0" max="8.0" step="0.1" value="${i}" data-fil-td="${t}" />
          </div>
        `}).join("")}applySettings(e){this.tdSliderTimer!==null&&(window.clearTimeout(this.tdSliderTimer),this.tdSliderTimer=null,this.pendingTdPatch=null),this.settings={...this.settings,...e},this.sceneCtrl.updateSettings(e)}scheduleTdPatch(e){this.settings={...this.settings,...e},this.pendingTdPatch={...this.pendingTdPatch??{},...e},this.tdSliderTimer===null&&(this.tdSliderTimer=window.setTimeout(()=>{this.tdSliderTimer=null;const t=this.pendingTdPatch;this.pendingTdPatch=null,t&&!this.disposed&&this.sceneCtrl.updateSettings(t)},40))}scheduleLightPatch(e){this.settings={...this.settings,...e},this.pendingLightPatch={...this.pendingLightPatch??{},...e},this.lightSliderRaf===0&&(this.lightSliderRaf=requestAnimationFrame(()=>{this.lightSliderRaf=0;const t=this.pendingLightPatch;this.pendingLightPatch=null,t&&!this.disposed&&this.sceneCtrl.updateSettings(t)}))}setLoading(e,t){this.loadingText.textContent=t??this.tr("loadingParsing"),this.loadingPill.classList.toggle("visible",e)}applyLocale(e){this.locale=po(e),document.documentElement.lang=Yc(this.locale),document.title=this.tr("pageTitle"),this.root.querySelectorAll("[data-i18n]").forEach(s=>{const r=s.dataset.i18n;r&&(s.textContent=this.tr(r))}),this.root.querySelectorAll("[data-i18n-title]").forEach(s=>{const r=s.dataset.i18nTitle;r&&(s.title=this.tr(r))}),this.root.querySelectorAll("[data-i18n-alt]").forEach(s=>{const r=s.dataset.i18nAlt;r&&(s.alt=this.tr(r))});const t=this.root.querySelector('[data-view="free"]');t&&(t.textContent=this.tr("view_free")),this.togglePanelBtn.textContent=this.sidebarCollapsed?this.tr("showPanel"):this.tr("hidePanel"),this.renderBtnText.textContent=this.isRendering?this.tr("renderingCta"):this.tr("renderCta");const i=this.root.querySelector("#tdModeLabel");i&&(i.textContent=this.tr(Wl[this.settings.tdMode])),this.currentFileName?this.filePillText.textContent=`${this.currentFileName} (${this.tr("layersSuffix",{count:this.currentLayerCount})})`:this.isLoadingModel?this.filePillText.textContent=this.tr("loadingGcode"):this.filePillText.textContent=this.tr("noModel"),this.lastStats?this.updateHud(this.lastStats):this.renderEmptyHud(),this.currentResult&&this.modalBackdrop.classList.contains("open")&&this.updateModalMetaText(this.currentResult)}renderEmptyHud(){this.hudEl.innerHTML=`
      <div class="hud-row"><span>${this.tr("hudDimensions")}</span><strong>--</strong></div>
      <div class="hud-row"><span>${this.tr("hudSegments")}</span><strong>--</strong></div>
      <div class="hud-row"><span>${this.tr("hudTriangles")}</span><strong>--</strong></div>
      <div class="hud-row"><span>${this.tr("hudParseBuild")}</span><strong>--</strong></div>
      <div class="hud-row"><span>${this.tr("hudViewFov")}</span><strong>--</strong></div>
    `}showError(e){this.errorToast.textContent=e,this.errorToast.classList.add("visible"),this.errorToastTimer!==null&&window.clearTimeout(this.errorToastTimer),this.errorToastTimer=window.setTimeout(()=>{this.errorToast.classList.remove("visible"),this.errorToastTimer=null},6e3)}setEmptyState(e){this.emptyStateEl.classList.toggle("visible",e),this.renderBtn.disabled=e}enterEmptyState(){this.pendingMeta=null,this.currentFilamentColors=[],this.defaultBaseTds=[],this.currentFileName="",this.currentLayerCount=0,this.lastStats=null,this.isLoadingModel=!1,this.filePillText.textContent=this.tr("noModel"),this.swatchesEl.innerHTML="",this.tdFilamentList.innerHTML="",this.renderEmptyHud(),this.sceneCtrl.clearModel(),this.setEmptyState(!0)}rejectSinglePendingWorkerRequests(e){for(const[t,i]of Array.from(this.pendingWorkerRequests.entries()))i.kind==="single"&&(this.pendingWorkerRequests.delete(t),i.reject(e))}rejectAllPendingWorkerRequests(e){for(const[t,i]of Array.from(this.pendingWorkerRequests.entries()))this.pendingWorkerRequests.delete(t),i.reject(e)}cancelActiveAssembly(e){const t=this.activeAssemblySession;if(t){this.activeAssemblySession=null,t.cancelled=!0,t.abortCtrl.abort();for(const i of Array.from(t.workerRequestIds)){const s=this.pendingWorkerRequests.get(i);s&&(this.pendingWorkerRequests.delete(i),s.reject(new Error(e)))}t.workerRequestIds.clear()}}registerBridge(){window.GRenderBridge={__grenderReady:!0,load:(e,t)=>this.loadFromUrls(e,t),clear:()=>this.clearScene(),setActive:e=>{this.disposed||this.sceneCtrl.setActive(!!e)},setLanguage:e=>{this.disposed||this.applyLocale(e)},dispose:()=>this.dispose(),beginAssemblySession:e=>this.beginAssemblySession(e),pushAssemblyPlate:e=>this.pushAssemblyPlate(e),pushAssemblyMetadata:e=>this.pushAssemblyMetadata(e),commitAssemblySession:e=>this.commitAssemblySession(e)}}clearScene(){this.disposed||(this.loadSeq++,this.parseRequestId++,this.cancelActiveAssembly("Cancelled"),this.fetchAbortCtrl?.abort(),this.fetchAbortCtrl=null,this.setLoading(!1),this.rejectAllPendingWorkerRequests(new Error("Cancelled")),this.enterEmptyState())}async fetchMetaSafely(e,t){if(!e)return null;try{const i=await fetch($n(e),{cache:"no-store",signal:t});if(!i.ok)return null;const s=await i.json();return!s||typeof s!="object"?null:s}catch{return null}}async loadFromUrls(e,t){if(this.disposed)return;const i=++this.loadSeq;this.cancelActiveAssembly("Superseded by newer G-code load"),this.fetchAbortCtrl?.abort(),this.rejectSinglePendingWorkerRequests(new Error("Superseded by newer G-code load"));const s=new AbortController;this.fetchAbortCtrl=s,this.sceneCtrl.clearModel(),this.currentFileName="",this.currentLayerCount=0,this.lastStats=null,this.isLoadingModel=!0,this.setEmptyState(!1),this.filePillText.textContent=this.tr("loadingGcode"),this.swatchesEl.innerHTML="",this.setLoading(!0,this.tr("loadingReadingGcode"));try{const r=this.fetchMetaSafely(t,s.signal),a=await fetch($n(e),{cache:"no-store",signal:s.signal});if(!a.ok)throw new Error(`HTTP ${a.status} ${a.statusText}`);const o=a.headers.get("content-length"),c=o?Number(o):0;let l="";if(a.body&&typeof a.body.getReader=="function"){const h=a.body.getReader(),u=new TextDecoder("utf-8"),m=[];let M=0;for(;;){const{done:g,value:p}=await h.read();if(g)break;if(i!==this.loadSeq||this.disposed)return;if(p)if(M+=p.byteLength,m.push(u.decode(p,{stream:!0})),c>0){const S=Math.min(100,Math.round(M/c*100));this.setLoading(!0,this.tr("loadingReceivingPct",{pct:S}))}else{const S=(M/1048576).toFixed(1);this.setLoading(!0,this.tr("loadingReceivingMb",{mb:S}))}}m.push(u.decode()),l=m.join("")}else l=await a.text();if(i!==this.loadSeq||this.disposed)return;const d=await r;if(i!==this.loadSeq||this.disposed)return;d&&typeof d.language=="string"&&d.language.trim().length>0&&this.applyLocale(d.language),this.pendingMeta=d;const f=d&&typeof d.fileName=="string"&&d.fileName.trim().length>0?d.fileName.trim():"job.gcode";this.setLoading(!0,this.tr("loadingParsingFile",{file:f})),await this.dispatchWorkerParse(l,f)}catch(r){if(s.signal.aborted||i!==this.loadSeq||this.disposed)return;this.isLoadingModel=!1,this.setLoading(!1);const a=r instanceof Error?r.message:String(r);throw this.showError(this.tr("errLoadFailed",{error:a})),this.enterEmptyState(),r}}loadSampleModel(){if(this.disposed)return;this.cancelActiveAssembly("Superseded by sample model load"),this.rejectSinglePendingWorkerRequests(new Error("Superseded by sample model load")),this.loadSeq++,this.pendingMeta=null,this.isLoadingModel=!0,this.filePillText.textContent=this.tr("generatingSample"),this.setEmptyState(!1),this.setLoading(!0,this.tr("loadingGeneratingSample"));const e=M0();this.dispatchWorkerParse(e,"Sample_MultiColor_Tower_40mm.gcode").catch(()=>{})}async loadFile(e){if(this.disposed)return;this.cancelActiveAssembly("Superseded by local file load"),this.rejectSinglePendingWorkerRequests(new Error("Superseded by local file load")),this.loadSeq++;const t=this.loadSeq;this.pendingMeta=null,this.isLoadingModel=!0,this.setEmptyState(!1),this.setLoading(!0,this.tr("loadingReadingFile",{file:e.name}));let i;try{i=await e.text()}catch(s){if(this.disposed||t!==this.loadSeq)return;this.isLoadingModel=!1,this.setLoading(!1);const r=s instanceof Error?s.message:String(s);this.showError(this.tr("errLoadFailed",{error:r})),this.enterEmptyState();return}this.disposed||t!==this.loadSeq||(this.setLoading(!0,this.tr("loadingParsingFile",{file:e.name})),this.dispatchWorkerParse(i,e.name).catch(()=>{}))}dispatchWorkerParse(e,t){const i=++this.parseRequestId,s={id:i,text:e,fileName:t};return new Promise((r,a)=>{this.pendingWorkerRequests.set(i,{kind:"single",resolve:o=>r(o),reject:a}),this.worker.postMessage(s)})}dispatchWorkerAssemblyParse(e,t,i){const s=++this.parseRequestId,r={id:s,text:e,fileName:t,splitByObject:!0};return i.workerRequestIds.add(s),new Promise((a,o)=>{this.pendingWorkerRequests.set(s,{kind:"assembly",sessionId:i.sessionId,resolve:c=>a(c),reject:o}),this.worker.postMessage(r)})}beginAssemblySession(e){if(this.disposed)return;this.cancelActiveAssembly("Superseded by new assembly session"),this.rejectSinglePendingWorkerRequests(new Error("Superseded by new assembly session")),this.loadSeq++,this.fetchAbortCtrl?.abort(),this.fetchAbortCtrl=null;const t=e??{},i=String(t.sessionId??""),s=Math.max(1,Math.floor(Number(t.totalPlates)||0)),r={config:{...t,sessionId:i,totalPlates:s},sessionId:i,totalPlates:s,startSeq:this.loadSeq,abortCtrl:new AbortController,plates:new Map,tasks:new Set,inFlightPlates:new Set,workerRequestIds:new Set,modelXml:null,settingsXml:null,metadataTask:null,cancelled:!1};this.activeAssemblySession=r,this.enterEmptyState(),this.isLoadingModel=!0,typeof t.language=="string"&&t.language.trim().length>0&&this.applyLocale(t.language),this.setEmptyState(!1);const a=this.tr("loadingAssemblyPreparing",{total:s});this.filePillText.textContent=a,this.setLoading(!0,a)}pushAssemblyPlate(e){if(this.disposed)return Promise.reject(new Error("Disposed"));const t=this.activeAssemblySession,i=o=>(this.disposed||this.showError(o),Promise.reject(new Error(o)));if(!t||t.cancelled||!e||e.sessionId!==t.sessionId)return i(this.tr("errAssemblySessionMismatch"));const s=Math.floor(Number(e.plateIndex));if(!Number.isFinite(s)||s<1)return i(this.tr("errAssemblyFailed",{error:`Invalid plate index: ${String(e.plateIndex)}`}));if(t.plates.has(s)||t.inFlightPlates.has(s))return i(this.tr("errAssemblyFailed",{error:`Duplicate plate index: ${s}`}));t.inFlightPlates.add(s);const r=this.runPushAssemblyPlate(t,e,s);let a;return a=r.finally(()=>{t.inFlightPlates.delete(s),t.tasks.delete(a)}),t.tasks.add(a),a.catch(()=>{}),a}pushAssemblyMetadata(e){if(this.disposed)return Promise.reject(new Error("Disposed"));const t=this.activeAssemblySession;if(!t||t.cancelled||!e||e.sessionId!==t.sessionId){const r=this.tr("errAssemblySessionMismatch");return this.disposed||this.showError(r),Promise.reject(new Error(r))}if(t.metadataTask)return t.metadataTask;const i=this.runPushAssemblyMetadata(t,e);let s;return s=i.finally(()=>{t.tasks.delete(s),t.metadataTask===s&&(t.metadataTask=null)}),t.metadataTask=s,t.tasks.add(s),s.catch(()=>{}),s}async runPushAssemblyPlate(e,t,i){const s=e.abortCtrl.signal,r=e.totalPlates,a=()=>!e.cancelled&&!s.aborted&&!this.disposed&&this.activeAssemblySession===e;try{this.setLoading(!0,this.tr("loadingAssemblyReceivingPlate",{index:i,total:r}));const o=this.fetchMetaSafely(t.metaUrl,s),c=await fetch($n(t.gcodeUrl),{cache:"no-store",signal:s});if(!c.ok)throw new Error(`HTTP ${c.status} ${c.statusText}`);const l=await c.text();if(!a())throw new Error("Cancelled");const d=await o;if(!a())throw new Error("Cancelled");const f=t.fileName?.trim()||`plate_${i}.gcode`,h=d&&typeof d.fileName=="string"&&d.fileName.trim().length>0?d.fileName.trim():f;this.setLoading(!0,this.tr("loadingAssemblyParsingPlate",{index:i,total:r}));const u=await this.dispatchWorkerAssemblyParse(l,h,e);if(!a())throw new Error("Cancelled");this.applyPlateMetaToObjects(u,d,h),e.plates.set(i,{payload:t,objects:u})}catch(o){if(!e.cancelled&&!s.aborted&&!this.disposed&&this.activeAssemblySession===e){this.setLoading(!1);const c=o instanceof Error?o.message:String(o);this.showError(this.tr("errAssemblyFailed",{error:c}))}throw o instanceof Error?o:new Error(String(o))}}applyPlateMetaToObjects(e,t,i){for(const s of e)if(s.data.fileName=i,t){if(Array.isArray(t.filamentColors)&&t.filamentColors.length>0){const r=[...s.data.filamentColors];t.filamentColors.forEach((a,o)=>{const c=kl(a);c&&(r[o]=c)}),s.data.filamentColors=r}typeof t.layerHeight=="number"&&Number.isFinite(t.layerHeight)&&t.layerHeight>.02&&t.layerHeight<1.5&&(s.data.defaultLayerHeight>.02&&s.data.defaultLayerHeight<1.5||(s.data.defaultLayerHeight=t.layerHeight))}}async runPushAssemblyMetadata(e,t){const i=e.abortCtrl.signal,s=()=>!e.cancelled&&!i.aborted&&!this.disposed&&this.activeAssemblySession===e;try{this.setLoading(!0,this.tr("loadingAssemblyMetadata"));const[r,a]=await Promise.all([fetch($n(t.modelXmlUrl),{cache:"no-store",signal:i}),fetch($n(t.settingsXmlUrl),{cache:"no-store",signal:i})]);if(!r.ok)throw new Error(`Model XML HTTP ${r.status} ${r.statusText}`);if(!a.ok)throw new Error(`Settings XML HTTP ${a.status} ${a.statusText}`);const[o,c]=await Promise.all([r.text(),a.text()]);if(!s())throw new Error("Cancelled");e.modelXml=o,e.settingsXml=c}catch(r){if(!e.cancelled&&!i.aborted&&!this.disposed&&this.activeAssemblySession===e){this.setLoading(!1);const a=r instanceof Error?r.message:String(r);this.showError(this.tr("errAssemblyFailed",{error:a}))}throw r instanceof Error?r:new Error(String(r))}}translateAssemblyError(e){if(e instanceof ei)switch(e.code){case"assembleAnchorMismatch":return this.tr("errAssemblyAnchor",{deviation:String(e.details.maxDeviationMm??"?")});case"nonInvertibleMatrix":return this.tr("errAssemblyNonInvertible");case"unmatchedObject":return this.tr("errAssemblyUnmatched",{objects:String(e.details.objects??"")});case"noPlateObjects":return this.tr("errAssemblyNoObjects");default:return this.tr("errAssemblyFailed",{error:e.message})}return this.tr("errAssemblyFailed",{error:e instanceof Error?e.message:String(e)})}applyAssemblyResult(e,t){const i=t.globalFilamentColors,s=Ll(i),r=e.config.filamentColors,a=e.config.filamentTds;if(Array.isArray(a))if(Array.isArray(r)&&r.length>0){const m=new Map;i.forEach((g,p)=>{const S=rs(g);S&&!m.has(S)&&m.set(S,p)});const M=new Set;r.forEach((g,p)=>{const S=a[p];if(!(typeof S=="number"&&Number.isFinite(S)&&S>0))return;const T=rs(g)??"#CCCCCC",x=m.get(T);x===void 0||M.has(x)||(M.add(x),s[x]=Math.max(.1,Math.min(8,+S.toFixed(2))))})}else a.forEach((m,M)=>{M<s.length&&typeof m=="number"&&Number.isFinite(m)&&m>0&&(s[M]=Math.max(.1,Math.min(8,+m.toFixed(2))))});this.defaultBaseTds=s,this.currentFilamentColors=i,this.pendingMeta=null;const o=this.settings.tdMode==="off"?"off":this.settings.tdMode==="translucent_pla"?"translucent_pla":"normal_pla",c=An[this.settings.materialPreset].tdScale,l=$s(this.defaultBaseTds,o,c);this.settings={...this.settings,tdMode:o,filamentTds:l},this.renderTdFilamentSliders(),this.sceneCtrl.updateSettings({tdMode:o,filamentTds:l});let d=0;for(const m of t.parts)m.data.layerCount>d&&(d=m.data.layerCount);const f=e.config.projectName?.trim(),h=t.parts[0]?.data.fileName?.trim(),u=f||h||"Assembly";this.currentFileName=u,this.currentLayerCount=Math.max(1,d),this.isLoadingModel=!1,this.setEmptyState(!1),this.filePillText.textContent=`${u} (${this.tr("layersSuffix",{count:this.currentLayerCount})})`,this.swatchesEl.innerHTML=i.slice(0,8).map(m=>`<span class="swatch" style="background:${m}" title="${m}"></span>`).join(""),this.sceneCtrl.setAssembledData(t.parts.map(m=>({data:m.data,threeMatrix:m.threeMatrix,rawName:m.rawName,identifyId:m.identifyId,instanceId:m.instanceId,objectId:m.objectId,plateIndex:m.plateIndex,matchPriority:m.matchPriority})))}async commitAssemblySession(e){if(this.disposed)throw new Error("Disposed");const t=this.activeAssemblySession;if(!t||t.cancelled||t.sessionId!==e||t.startSeq!==this.loadSeq){const o=this.tr("errAssemblySessionMismatch");throw this.disposed||this.showError(o),new Error(o)}if(await Promise.allSettled(Array.from(t.tasks)),t.cancelled||this.disposed||this.activeAssemblySession!==t||t.startSeq!==this.loadSeq){const o=this.tr("errAssemblySessionMismatch");throw this.disposed||this.showError(o),new Error(o)}if(t.plates.size<t.totalPlates){let o=!0;for(const l of t.plates.keys())if(l>t.totalPlates){o=!1;break}let c;if(o){const l=[];for(let d=1;d<=t.totalPlates;d++)t.plates.has(d)||l.push(d);c=this.tr("errAssemblyPlateMissing",{plate:l.join(", ")})}else c=this.tr("errAssemblyPlateCountMismatch",{missing:t.totalPlates-t.plates.size,total:t.totalPlates,received:t.plates.size});throw this.setLoading(!1),this.showError(c),new Error(c)}if(t.modelXml===null||t.settingsXml===null){const o=this.tr("errAssemblyMetadataMissing");throw this.setLoading(!1),this.showError(o),new Error(o)}const i=Array.from(t.plates.entries()).sort((o,c)=>o[0]-c[0]),s=[];let r=0;for(const[o,c]of i)s.push({plateIndex:o,plateOrigin:c.payload.plateOrigin,objects:c.objects}),r+=c.objects.length;this.setLoading(!0,this.tr("loadingAssemblyMerging",{count:r}));let a;try{a=F0({modelXml:t.modelXml,settingsXml:t.settingsXml,plates:s,filamentColors:t.config.filamentColors})}catch(o){const c=this.translateAssemblyError(o);throw this.setLoading(!1),this.showError(c),this.sceneCtrl.clearModel(),this.enterEmptyState(),new Error(c)}if(t.cancelled||this.disposed||this.activeAssemblySession!==t||t.startSeq!==this.loadSeq){const o=this.tr("errAssemblySessionMismatch");throw this.disposed||this.showError(o),new Error(o)}this.applyAssemblyResult(t,a),this.activeAssemblySession=null,this.setLoading(!1)}onParsed(e){const t=this.pendingMeta;if(this.pendingMeta=null,t){if(typeof t.fileName=="string"&&t.fileName.trim().length>0&&(e.fileName=t.fileName.trim()),Array.isArray(t.filamentColors)&&t.filamentColors.length>0){const o=[...e.filamentColors];t.filamentColors.forEach((c,l)=>{const d=kl(c);d&&(o[l]=d)}),e.filamentColors=o}typeof t.layerHeight=="number"&&Number.isFinite(t.layerHeight)&&t.layerHeight>.02&&t.layerHeight<1.5&&(e.defaultLayerHeight>.02&&e.defaultLayerHeight<1.5||(e.defaultLayerHeight=t.layerHeight))}this.isLoadingModel=!1,this.currentFileName=e.fileName,this.currentLayerCount=e.layerCount,this.setEmptyState(!1),this.filePillText.textContent=`${e.fileName} (${this.tr("layersSuffix",{count:e.layerCount})})`,this.swatchesEl.innerHTML=e.filamentColors.slice(0,8).map(o=>`<span class="swatch" style="background:${o}" title="${o}"></span>`).join(""),this.currentFilamentColors=e.filamentColors;const i=Ll(e.filamentColors);t&&Array.isArray(t.filamentTds)&&t.filamentTds.forEach((o,c)=>{c<i.length&&typeof o=="number"&&Number.isFinite(o)&&o>0&&(i[c]=Math.max(.1,Math.min(8,+o.toFixed(2))))}),this.defaultBaseTds=i;const s=this.settings.tdMode==="off"?"off":this.settings.tdMode==="translucent_pla"?"translucent_pla":"normal_pla",r=An[this.settings.materialPreset].tdScale,a=$s(this.defaultBaseTds,s,r);this.settings={...this.settings,tdMode:s,filamentTds:a},this.renderTdFilamentSliders(),this.sceneCtrl.updateSettings({tdMode:s,filamentTds:a}),this.sceneCtrl.setParsedData(e)}dispose(){this.disposed||(this.disposed=!0,this.fetchAbortCtrl?.abort(),this.fetchAbortCtrl=null,this.windowAbortCtrl.abort(),this.errorToastTimer!==null&&(window.clearTimeout(this.errorToastTimer),this.errorToastTimer=null),this.tdSliderTimer!==null&&(window.clearTimeout(this.tdSliderTimer),this.tdSliderTimer=null),this.lightSliderRaf!==0&&(cancelAnimationFrame(this.lightSliderRaf),this.lightSliderRaf=0),this.cancelActiveAssembly("Disposed"),this.rejectAllPendingWorkerRequests(new Error("Disposed")),this.worker.terminate(),this.sceneCtrl.dispose())}updateHud(e){this.lastStats=e;const t=e.viewing.preset==="free"?this.tr("hudFreeView",{dist:e.viewing.distanceMm,fov:e.viewing.fovDeg}):this.tr("hudPresetView",{preset:this.viewLabel(e.viewing.preset),fov:e.viewing.fovDeg,coverage:e.viewing.apparentCoveragePct});this.hudEl.innerHTML=`
      <div class="hud-row"><span>${this.tr("hudDimensions")}</span><strong>${e.sizeXMm} × ${e.sizeZMm} × ${e.sizeYMm}</strong></div>
      <div class="hud-row"><span>${this.tr("hudSegments")}</span><strong>${e.visibleSegments.toLocaleString()} / ${e.totalSegments.toLocaleString()}</strong></div>
      <div class="hud-row"><span>${this.tr("hudTriangles")}</span><strong>${e.triangleCount.toLocaleString()}</strong></div>
      <div class="hud-row"><span>${this.tr("hudParseBuild")}</span><strong>${e.parseTimeMs} ms / ${e.buildTimeMs} ms</strong></div>
      <div class="hud-row"><span>${this.tr("hudViewFov")}</span><strong>${t}</strong></div>
    `,this.fallbackWarnEl.style.display=e.hdriFallbackActive?"block":"none"}initViewCubeTriad(){if(!this.vcTriadGroup||this.vcTriadReady)return;const e="http://www.w3.org/2000/svg",t=[{label:"X",color:"#ef4444",dx:1,dy:0,dz:0},{label:"Y",color:"#22c55e",dx:0,dy:0,dz:-1},{label:"Z",color:"#3b82f6",dx:0,dy:1,dz:0}];this.vcAxes=t.map(s=>{const r=document.createElementNS(e,"line");r.setAttribute("x1","22"),r.setAttribute("y1","22"),r.setAttribute("stroke",s.color),r.setAttribute("stroke-width","1.8"),r.setAttribute("stroke-linecap","round");const a=document.createElementNS(e,"text");return a.setAttribute("fill",s.color),a.setAttribute("font-size","8"),a.setAttribute("font-weight","700"),a.setAttribute("text-anchor","middle"),a.textContent=s.label,this.vcTriadGroup.appendChild(r),this.vcTriadGroup.appendChild(a),{label:s.label,dx:s.dx,dy:s.dy,dz:s.dz,line:r,text:a,px:22,py:22,depth:0}});const i=document.createElementNS(e,"circle");i.setAttribute("cx","22"),i.setAttribute("cy","22"),i.setAttribute("r","2"),i.setAttribute("fill","#e2e8f0"),this.vcTriadGroup.appendChild(i),this.vcOriginDot=i,this.vcTriadReady=!0,this.vcLastOrder=""}syncViewCube(e){if(!this.viewCubeEl||!this.vcTriadGroup||(this.vcTriadReady||this.initViewCubeTriad(),Math.abs(e.dot(this.lastVcQuat))>.999999))return;this.lastVcQuat.copy(e),this.vcRotMat.makeRotationFromQuaternion(e).transpose();const t=this.vcRotMat.elements;this.viewCubeEl.style.transform=`matrix3d(${t[0].toFixed(4)},${(-t[1]).toFixed(4)},${t[2].toFixed(4)},0,${(-t[4]).toFixed(4)},${t[5].toFixed(4)},${(-t[6]).toFixed(4)},0,${t[8].toFixed(4)},${(-t[9]).toFixed(4)},${t[10].toFixed(4)},0,0,0,0,1)`,this.vcInvQuat.copy(e).invert();for(let r=0;r<this.vcAxes.length;r++){const a=this.vcAxes[r];this.vcVec.set(a.dx,a.dy,a.dz).applyQuaternion(this.vcInvQuat),a.px=22+this.vcVec.x*14,a.py=22-this.vcVec.y*14,a.depth=this.vcVec.z,a.line.setAttribute("x2",a.px.toFixed(1)),a.line.setAttribute("y2",a.py.toFixed(1)),a.text.setAttribute("x",(22+(a.px-22)*1.24).toFixed(1)),a.text.setAttribute("y",(22+(a.py-22)*1.24+3).toFixed(1))}const i=[...this.vcAxes].sort((r,a)=>r.depth-a.depth),s=i[0].label+i[1].label+i[2].label;if(s!==this.vcLastOrder){this.vcLastOrder=s;for(let r=0;r<i.length;r++)this.vcTriadGroup.appendChild(i[r].line),this.vcTriadGroup.appendChild(i[r].text);this.vcOriginDot&&this.vcTriadGroup.appendChild(this.vcOriginDot)}}async handleRenderClick(){this.isRendering=!0,this.renderBtn.disabled=!0,this.renderBtnText.textContent=this.tr("renderingCta"),this.setLoading(!0,this.tr("loadingRendering"));try{const e=await this.sceneCtrl.renderSupersampledComparison();this.currentResult=e,this.showComparisonModal(e)}catch(e){console.error("Render failed:",e),this.showError(this.tr("errRenderFailed",{error:e instanceof Error?e.message:String(e)}))}finally{this.isRendering=!1,this.renderBtn.disabled=!1,this.renderBtnText.textContent=this.tr("renderCta"),this.setLoading(!1)}}updateModalMetaText(e){const t=e.viewing.preset==="free"?this.tr("modalViewFree",{dist:e.viewing.distanceMm}):this.tr("modalViewPreset",{preset:this.viewLabel(e.viewing.preset),ppi:this.settings.ppi,fov:e.viewing.fovDeg}),i=e.tdMode==="off"||!e.tdSummary?this.tr("tdOffSummary"):e.tdSummary,s=this.tr(Vl[e.materialPreset]),r=this.tr(Hl[e.hdriPreset]),a=e.usedFallbackHdri?this.tr("roomEnvFallbackTag"):"",o=this.tr("modalRenderStats",{ssW:e.supersampleWidth,ssH:e.supersampleHeight,w:e.width,h:e.height,ms:e.renderTimeMs});this.modalMeta.textContent=`${r}${a} · Neutral${e.usedGtao?"+GTAO":""} · ${s} (${i}) · ${t} · ${o}`}applyViewerTransform(){this.compareWrap.style.width=`${this.viewerNatW}px`,this.compareWrap.style.height=`${this.viewerNatH}px`,this.compareWrap.style.transform=`translate(${this.viewerPanX.toFixed(2)}px, ${this.viewerPanY.toFixed(2)}px) scale(${this.viewerZoom.toFixed(5)})`,this.zoomPctText.textContent=`${Math.round(this.viewerZoom*100)}%`}fitViewerToStage(){const e=Math.max(100,this.compareStage.clientWidth),t=Math.max(100,this.compareStage.clientHeight),i=Math.min((e-28)/this.viewerNatW,(t-28)/this.viewerNatH,1);this.viewerFitZoom=Math.max(.25,i),this.viewerZoom=this.viewerFitZoom,this.viewerPanX=(e-this.viewerNatW*this.viewerZoom)*.5,this.viewerPanY=(t-this.viewerNatH*this.viewerZoom)*.5,this.applyViewerTransform()}zoomViewerAt(e,t,i){const s=Math.min(.5,this.viewerFitZoom),r=Math.max(s,Math.min(8,e)),a=this.compareStage.getBoundingClientRect(),o=t!==void 0?t-a.left:a.width*.5,c=i!==void 0?i-a.top:a.height*.5,l=(o-this.viewerPanX)/this.viewerZoom,d=(c-this.viewerPanY)/this.viewerZoom;this.viewerZoom=r,this.viewerPanX=o-l*r,this.viewerPanY=c-d*r,this.applyViewerTransform()}syncViewerModeUi(){const e=this.viewerMode==="compare";this.modeViewBtn.classList.toggle("active",!e),this.modeCompareBtn.classList.toggle("active",e),this.compareStage.classList.toggle("compare-active",e),this.compareBeforeWrap.style.display=e?"block":"none",this.compareLeftBadge.style.display=e&&this.compareSplitPct>=8?"block":"none",this.compareRightBadge.style.display=e?"block":"none",this.compareHintPill.style.display=e?"block":"none",e?this.updateCompareSplit(this.compareSplitPct):this.compareDivider.style.display="none"}showComparisonModal(e){this.compareAfterImg.src=e.afterDataUrl,this.compareBeforeImg.src=e.beforeDataUrl,this.viewerNatW=Math.max(1,e.width),this.viewerNatH=Math.max(1,e.height),this.viewerMode="view",this.compareSplitPct=50,this.updateModalMetaText(e),this.modalBackdrop.classList.add("open"),this.syncViewerModeUi(),requestAnimationFrame(()=>this.fitViewerToStage())}updateCompareSplit(e){const t=Math.max(0,Math.min(100,e));this.compareBeforeWrap.style.clipPath=`inset(0 ${100-t}% 0 0)`,this.compareDivider.style.left=`${t}%`;const i=this.viewerMode==="compare";this.compareDivider.style.display=i&&t>.5&&t<99.5?"block":"none",this.compareLeftBadge.style.display=i&&t>=8?"block":"none"}}const $r=document.querySelector("#app"),rr=po(new URLSearchParams(window.location.search).get("lang")),Xl=O0(rr);if(!Xl.ok)zl($r,rr,Xl.reason);else try{new V0($r,rr)}catch(n){zl($r,rr,n instanceof Error?n.message:String(n))}

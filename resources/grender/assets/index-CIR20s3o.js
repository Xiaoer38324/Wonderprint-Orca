(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const r of document.querySelectorAll('link[rel="modulepreload"]'))i(r);new MutationObserver(r=>{for(const a of r)if(a.type==="childList")for(const s of a.addedNodes)s.tagName==="LINK"&&s.rel==="modulepreload"&&i(s)}).observe(document,{childList:!0,subtree:!0});function t(r){const a={};return r.integrity&&(a.integrity=r.integrity),r.referrerPolicy&&(a.referrerPolicy=r.referrerPolicy),r.crossOrigin==="use-credentials"?a.credentials="include":r.crossOrigin==="anonymous"?a.credentials="omit":a.credentials="same-origin",a}function i(r){if(r.ep)return;r.ep=!0;const a=t(r);fetch(r.href,a)}})();/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Ls="187",Mn={ROTATE:0,DOLLY:1,PAN:2},xn={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},Cc=0,vo=1,Lc=2,Kn=1,Dc=2,Wn=3,ji=0,Vt=1,wi=2,zt=0,Zn=1,_o=2,So=3,xo=4,Fl=5,mi=100,Fc=101,Ic=102,Nc=103,Uc=104,Xn=200,Oc=201,Bc=202,Gc=203,Il=204,Nl=205,Ha=206,kc=207,Wa=208,zc=209,Vc=210,Hc=211,Wc=212,Xc=213,qc=214,Xa=0,qa=1,Ya=2,Qn=3,Ka=4,Za=5,$a=6,Ja=7,Ds=0,Yc=1,Kc=2,Pi=0,Fs=1,Is=2,Ns=3,Us=4,Os=5,Bs=6,ra=7,Ul=300,Tn=301,er=302,Vr=303,ca=304,Qi=1e3,oi=1001,ja=1002,yt=1003,Zc=1004,hr=1005,Tt=1006,da=1007,Ai=1008,qt=1009,Ol=1010,Bl=1011,tr=1012,Gs=1013,gi=1014,Jt=1015,Dt=1016,ks=1017,zs=1018,en=1020,Gl=35902,kl=35899,zl=1021,Vl=1022,li=1023,Vi=1026,Ri=1027,Vs=1028,Hs=1029,tn=1030,Ws=1031,Xs=1033,Hr=33776,Wr=33777,Xr=33778,qr=33779,Qa=35840,es=35841,ts=35842,is=35843,ns=36196,rs=37492,as=37496,ss=37488,os=37489,Jr=37490,ls=37491,cs=37808,ds=37809,hs=37810,us=37811,fs=37812,ps=37813,ms=37814,gs=37815,vs=37816,_s=37817,Ss=37818,xs=37819,Ms=37820,bs=37821,ys=36492,Ts=36494,ws=36495,Es=36283,As=36284,jr=36285,Rs=36286,$c=3200,ir=0,Jc=1,Gi="",Xt="srgb",nr="srgb-linear",Qr="linear",lt="srgb",ha=7680,jc=519,Qc=512,ed=513,td=514,Hl=515,id=516,nd=517,Wl=518,Xl=519,rd=35044,Mo="300 es",ci=2e3,rr=2001;function ad(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function ea(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function sd(){const n=ea("canvas");return n.style.display="block",n}const bo={};function yo(...n){const e="THREE."+n.shift();console.log(e,...n)}function ql(n){const e=n[0];if(typeof e=="string"&&e.startsWith("TSL:")){const t=n[1];t&&t.isStackTrace?n[0]+=" "+t.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function Ue(...n){n=ql(n);const e="THREE."+n.shift();{const t=n[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...n)}}function rt(...n){n=ql(n);const e="THREE."+n.shift();{const t=n[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...n)}}function bn(...n){const e=n.join(" ");e in bo||(bo[e]=!0,Ue(...n))}function od(n,e,t){return new Promise(function(i,r){function a(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:r();break;case n.TIMEOUT_EXPIRED:setTimeout(a,t);break;default:i()}}setTimeout(a,t)})}const ld={[Xa]:Xa,[Ya]:$a,[Ka]:Ka,[Qn]:Za,[qa]:qa,[$a]:Ya,[Ja]:Ja,[Za]:Qn};class Hi{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){const i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){const i=this._listeners;if(i===void 0)return;const r=i[e];if(r!==void 0){const a=r.indexOf(t);a!==-1&&r.splice(a,1)}}dispatchEvent(e){const t=this._listeners;if(t===void 0)return;const i=t[e.type];if(i!==void 0){e.target=this;const r=i.slice(0);for(let a=0,s=r.length;a<s;a++)r[a].call(this,e);e.target=null}}}const Ut=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let To=1234567;const $n=Math.PI/180,ar=180/Math.PI;function An(){const n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Ut[n&255]+Ut[n>>8&255]+Ut[n>>16&255]+Ut[n>>24&255]+"-"+Ut[e&255]+Ut[e>>8&255]+"-"+Ut[e>>16&15|64]+Ut[e>>24&255]+"-"+Ut[t&63|128]+Ut[t>>8&255]+"-"+Ut[t>>16&255]+Ut[t>>24&255]+Ut[i&255]+Ut[i>>8&255]+Ut[i>>16&255]+Ut[i>>24&255]).toLowerCase()}function Je(n,e,t){return Math.max(e,Math.min(t,n))}function qs(n,e){return(n%e+e)%e}function cd(n,e,t,i,r){return i+(n-e)*(r-i)/(t-e)}function dd(n,e,t){return n!==e?(t-n)/(e-n):0}function Jn(n,e,t){return(1-t)*n+t*e}function hd(n,e,t,i){return Jn(n,e,1-Math.exp(-t*i))}function ud(n,e=1){return e-Math.abs(qs(n,e*2)-e)}function fd(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*(3-2*n))}function pd(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*n*(n*(n*6-15)+10))}function md(n,e){return n+Math.floor(Math.random()*(e-n+1))}function gd(n,e){return n+Math.random()*(e-n)}function vd(n){return n*(.5-Math.random())}function _d(n){n!==void 0&&(To=n);let e=To+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Sd(n){return n*$n}function xd(n){return n*ar}function Md(n){return n>0&&Number.isInteger(n)&&2**Math.round(Math.log2(n))===n}function bd(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function Yl(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function yd(n,e,t,i,r){const a=Math.cos,s=Math.sin,o=a(t/2),c=s(t/2),l=a((e+i)/2),d=s((e+i)/2),f=a((e-i)/2),h=s((e-i)/2),u=a((i-e)/2),v=s((i-e)/2);switch(r){case"XYX":n.set(o*d,c*f,c*h,o*l);break;case"YZY":n.set(c*h,o*d,c*f,o*l);break;case"ZXZ":n.set(c*f,c*h,o*d,o*l);break;case"XZX":n.set(o*d,c*v,c*u,o*l);break;case"YXY":n.set(c*u,o*d,c*v,o*l);break;case"ZYZ":n.set(c*v,c*u,o*d,o*l);break;default:Ue("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+r)}}function Ys(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Kl(n,e){if(e.constructor===Float32Array)return n;const t=Ys(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/t,-1)}function Zl(n,e){if(e.constructor===Float32Array)return n;const t=Ys(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*t)}const Wt={DEG2RAD:$n,RAD2DEG:ar,generateUUID:An,clamp:Je,euclideanModulo:qs,mapLinear:cd,inverseLerp:dd,lerp:Jn,damp:hd,pingpong:ud,smoothstep:fd,smootherstep:pd,randInt:md,randFloat:gd,randFloatSpread:vd,seededRandom:_d,degToRad:Sd,radToDeg:xd,isPowerOfTwo:Md,ceilPowerOfTwo:bd,floorPowerOfTwo:Yl,setQuaternionFromProperEuler:yd,normalize:Zl,denormalize:Kl};class Oe{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,i=this.y,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6],this.y=r[1]*t+r[4]*i+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Je(this.x,e.x,t.x),this.y=Je(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Je(this.x,e,t),this.y=Je(this.y,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Je(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(Je(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const i=Math.cos(t),r=Math.sin(t),a=this.x-e.x,s=this.y-e.y;return this.x=a*i-s*r+e.x,this.y=a*r+s*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class di{constructor(e=0,t=0,i=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=r}static slerpFlat(e,t,i,r,a,s,o){let c=i[r+0],l=i[r+1],d=i[r+2],f=i[r+3],h=a[s+0],u=a[s+1],v=a[s+2],b=a[s+3];if(f!==b||c!==h||l!==u||d!==v){let g=c*h+l*u+d*v+f*b;g<0&&(h=-h,u=-u,v=-v,b=-b,g=-g);let p=1-o;if(g<.9995){const y=Math.acos(g),C=Math.sin(y);p=Math.sin(p*y)/C,o=Math.sin(o*y)/C,c=c*p+h*o,l=l*p+u*o,d=d*p+v*o,f=f*p+b*o}else{c=c*p+h*o,l=l*p+u*o,d=d*p+v*o,f=f*p+b*o;const y=1/Math.sqrt(c*c+l*l+d*d+f*f);c*=y,l*=y,d*=y,f*=y}}e[t]=c,e[t+1]=l,e[t+2]=d,e[t+3]=f}static multiplyQuaternionsFlat(e,t,i,r,a,s){const o=i[r],c=i[r+1],l=i[r+2],d=i[r+3],f=a[s],h=a[s+1],u=a[s+2],v=a[s+3];return e[t]=o*v+d*f+c*u-l*h,e[t+1]=c*v+d*h+l*f-o*u,e[t+2]=l*v+d*u+o*h-c*f,e[t+3]=d*v-o*f-c*h-l*u,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,r){return this._x=e,this._y=t,this._z=i,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const i=e._x,r=e._y,a=e._z,s=e._order,o=Math.cos,c=Math.sin,l=o(i/2),d=o(r/2),f=o(a/2),h=c(i/2),u=c(r/2),v=c(a/2);switch(s){case"XYZ":this._x=h*d*f+l*u*v,this._y=l*u*f-h*d*v,this._z=l*d*v+h*u*f,this._w=l*d*f-h*u*v;break;case"YXZ":this._x=h*d*f+l*u*v,this._y=l*u*f-h*d*v,this._z=l*d*v-h*u*f,this._w=l*d*f+h*u*v;break;case"ZXY":this._x=h*d*f-l*u*v,this._y=l*u*f+h*d*v,this._z=l*d*v+h*u*f,this._w=l*d*f-h*u*v;break;case"ZYX":this._x=h*d*f-l*u*v,this._y=l*u*f+h*d*v,this._z=l*d*v-h*u*f,this._w=l*d*f+h*u*v;break;case"YZX":this._x=h*d*f+l*u*v,this._y=l*u*f+h*d*v,this._z=l*d*v-h*u*f,this._w=l*d*f-h*u*v;break;case"XZY":this._x=h*d*f-l*u*v,this._y=l*u*f-h*d*v,this._z=l*d*v+h*u*f,this._w=l*d*f+h*u*v;break;default:Ue("Quaternion: .setFromEuler() encountered an unknown order: "+s)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const i=t/2,r=Math.sin(i);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,i=t[0],r=t[4],a=t[8],s=t[1],o=t[5],c=t[9],l=t[2],d=t[6],f=t[10],h=i+o+f;if(h>0){const u=.5/Math.sqrt(h+1);this._w=.25/u,this._x=(d-c)*u,this._y=(a-l)*u,this._z=(s-r)*u}else if(i>o&&i>f){const u=2*Math.sqrt(1+i-o-f);this._w=(d-c)/u,this._x=.25*u,this._y=(r+s)/u,this._z=(a+l)/u}else if(o>f){const u=2*Math.sqrt(1+o-i-f);this._w=(a-l)/u,this._x=(r+s)/u,this._y=.25*u,this._z=(c+d)/u}else{const u=2*Math.sqrt(1+f-i-o);this._w=(s-r)/u,this._x=(a+l)/u,this._y=(c+d)/u,this._z=.25*u}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Je(this.dot(e),-1,1)))}rotateTowards(e,t){const i=this.angleTo(e);if(i===0)return this;const r=Math.min(1,t/i);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const i=e._x,r=e._y,a=e._z,s=e._w,o=t._x,c=t._y,l=t._z,d=t._w;return this._x=i*d+s*o+r*l-a*c,this._y=r*d+s*c+a*o-i*l,this._z=a*d+s*l+i*c-r*o,this._w=s*d-i*o-r*c-a*l,this._onChangeCallback(),this}slerp(e,t){let i=e._x,r=e._y,a=e._z,s=e._w,o=this.dot(e);o<0&&(i=-i,r=-r,a=-a,s=-s,o=-o);let c=1-t;if(o<.9995){const l=Math.acos(o),d=Math.sin(l);c=Math.sin(c*l)/d,t=Math.sin(t*l)/d,this._x=this._x*c+i*t,this._y=this._y*c+r*t,this._z=this._z*c+a*t,this._w=this._w*c+s*t,this._onChangeCallback()}else this._x=this._x*c+i*t,this._y=this._y*c+r*t,this._z=this._z*c+a*t,this._w=this._w*c+s*t,this.normalize();return this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),r=Math.sqrt(1-i),a=Math.sqrt(i);return this.set(r*Math.sin(e),r*Math.cos(e),a*Math.sin(t),a*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class X{static{this.prototype.isVector3=!0}constructor(e=0,t=0,i=0){this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(wo.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(wo.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,i=this.y,r=this.z,a=e.elements;return this.x=a[0]*t+a[3]*i+a[6]*r,this.y=a[1]*t+a[4]*i+a[7]*r,this.z=a[2]*t+a[5]*i+a[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,i=this.y,r=this.z,a=e.elements,s=1/(a[3]*t+a[7]*i+a[11]*r+a[15]);return this.x=(a[0]*t+a[4]*i+a[8]*r+a[12])*s,this.y=(a[1]*t+a[5]*i+a[9]*r+a[13])*s,this.z=(a[2]*t+a[6]*i+a[10]*r+a[14])*s,this}applyQuaternion(e){const t=this.x,i=this.y,r=this.z,a=e.x,s=e.y,o=e.z,c=e.w,l=2*(s*r-o*i),d=2*(o*t-a*r),f=2*(a*i-s*t);return this.x=t+c*l+s*f-o*d,this.y=i+c*d+o*l-a*f,this.z=r+c*f+a*d-s*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,i=this.y,r=this.z,a=e.elements;return this.x=a[0]*t+a[4]*i+a[8]*r,this.y=a[1]*t+a[5]*i+a[9]*r,this.z=a[2]*t+a[6]*i+a[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Je(this.x,e.x,t.x),this.y=Je(this.y,e.y,t.y),this.z=Je(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Je(this.x,e,t),this.y=Je(this.y,e,t),this.z=Je(this.z,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Je(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const i=e.x,r=e.y,a=e.z,s=t.x,o=t.y,c=t.z;return this.x=r*c-a*o,this.y=a*s-i*c,this.z=i*o-r*s,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return ua.copy(this).projectOnVector(e),this.sub(ua)}reflect(e){return this.sub(ua.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(Je(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y,r=this.z-e.z;return t*t+i*i+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){const r=Math.sin(t)*e;return this.x=r*Math.sin(i),this.y=Math.cos(t)*e,this.z=r*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const ua=new X,wo=new di;class Xe{static{this.prototype.isMatrix3=!0}constructor(e,t,i,r,a,s,o,c,l){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,r,a,s,o,c,l)}set(e,t,i,r,a,s,o,c,l){const d=this.elements;return d[0]=e,d[1]=r,d[2]=o,d[3]=t,d[4]=a,d[5]=c,d[6]=i,d[7]=s,d[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,r=t.elements,a=this.elements,s=i[0],o=i[3],c=i[6],l=i[1],d=i[4],f=i[7],h=i[2],u=i[5],v=i[8],b=r[0],g=r[3],p=r[6],y=r[1],C=r[4],M=r[7],R=r[2],T=r[5],m=r[8];return a[0]=s*b+o*y+c*R,a[3]=s*g+o*C+c*T,a[6]=s*p+o*M+c*m,a[1]=l*b+d*y+f*R,a[4]=l*g+d*C+f*T,a[7]=l*p+d*M+f*m,a[2]=h*b+u*y+v*R,a[5]=h*g+u*C+v*T,a[8]=h*p+u*M+v*m,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[1],r=e[2],a=e[3],s=e[4],o=e[5],c=e[6],l=e[7],d=e[8];return t*s*d-t*o*l-i*a*d+i*o*c+r*a*l-r*s*c}invert(){const e=this.elements,t=e[0],i=e[1],r=e[2],a=e[3],s=e[4],o=e[5],c=e[6],l=e[7],d=e[8],f=d*s-o*l,h=o*c-d*a,u=l*a-s*c,v=t*f+i*h+r*u;if(v===0)return this.set(0,0,0,0,0,0,0,0,0);const b=1/v;return e[0]=f*b,e[1]=(r*l-d*i)*b,e[2]=(o*i-r*s)*b,e[3]=h*b,e[4]=(d*t-r*c)*b,e[5]=(r*a-o*t)*b,e[6]=u*b,e[7]=(i*c-l*t)*b,e[8]=(s*t-i*a)*b,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,r,a,s,o){const c=Math.cos(a),l=Math.sin(a);return this.set(i*c,i*l,-i*(c*s+l*o)+s+e,-r*l,r*c,-r*(-l*s+c*o)+o+t,0,0,1),this}scale(e,t){return bn("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(fa.makeScale(e,t)),this}rotate(e){return bn("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(fa.makeRotation(-e)),this}translate(e,t){return bn("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(fa.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,i=e.elements;for(let r=0;r<9;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const fa=new Xe,Eo=new Xe().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Ao=new Xe().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Td(){const n={enabled:!0,workingColorSpace:nr,spaces:{},convert:function(r,a,s){return this.enabled===!1||a===s||!a||!s||(this.spaces[a].transfer===lt&&(r.r=Ci(r.r),r.g=Ci(r.g),r.b=Ci(r.b)),this.spaces[a].primaries!==this.spaces[s].primaries&&(r.applyMatrix3(this.spaces[a].toXYZ),r.applyMatrix3(this.spaces[s].fromXYZ)),this.spaces[s].transfer===lt&&(r.r=yn(r.r),r.g=yn(r.g),r.b=yn(r.b))),r},workingToColorSpace:function(r,a){return this.convert(r,this.workingColorSpace,a)},colorSpaceToWorking:function(r,a){return this.convert(r,a,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===Gi?Qr:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,a=this.workingColorSpace){return r.fromArray(this.spaces[a].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,a,s){return r.copy(this.spaces[s].fromXYZ).multiply(this.spaces[a].toXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[nr]:{primaries:e,whitePoint:i,transfer:Qr,toXYZ:Eo,fromXYZ:Ao,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Xt},outputColorSpaceConfig:{drawingBufferColorSpace:Xt}},[Xt]:{primaries:e,whitePoint:i,transfer:lt,toXYZ:Eo,fromXYZ:Ao,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Xt}}}),n}const tt=Td();function Ci(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function yn(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}let sn;class wd{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{sn===void 0&&(sn=ea("canvas")),sn.width=e.width,sn.height=e.height;const r=sn.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),i=sn}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=ea("canvas");t.width=e.width,t.height=e.height;const i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);const r=i.getImageData(0,0,e.width,e.height),a=r.data;for(let s=0;s<a.length;s++)a[s]=Ci(a[s]/255)*255;return i.putImageData(r,0,0),t}else if(e.data){const t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(Ci(t[i]/255)*255):t[i]=Ci(t[i]);return{data:t,width:e.width,height:e.height}}else return Ue("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let Ed=0;class Ks{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Ed++}),this.uuid=An(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const i={uuid:this.uuid,url:""},r=this.data;if(r!==null){let a;if(Array.isArray(r)){a=[];for(let s=0,o=r.length;s<o;s++)r[s].isDataTexture?a.push(pa(r[s].image)):a.push(pa(r[s]))}else a=pa(r);i.url=a}return t||(e.images[this.uuid]=i),i}}function pa(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?wd.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(Ue("Texture: Unable to serialize Texture."),{})}let Ad=0;const ma=new X;class Bt extends Hi{constructor(e=Bt.DEFAULT_IMAGE,t=Bt.DEFAULT_MAPPING,i=oi,r=oi,a=Tt,s=Ai,o=li,c=qt,l=Bt.DEFAULT_ANISOTROPY,d=Gi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Ad++}),this.uuid=An(),this.name="",this.source=new Ks(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=r,this.magFilter=a,this.minFilter=s,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new Oe(0,0),this.repeat=new Oe(1,1),this.center=new Oe(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Xe,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=d,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(ma).x}get height(){return this.source.getSize(ma).y}get depth(){return this.source.getSize(ma).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const t in e){const i=e[t];if(i===void 0){Ue(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}const r=this[t];if(r===void 0){Ue(`Texture.setValues(): property '${t}' does not exist.`);continue}r&&i&&r.isVector2&&i.isVector2||r&&i&&r.isVector3&&i.isVector3||r&&i&&r.isMatrix3&&i.isMatrix3?r.copy(i):this[t]=i}}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Ul)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Qi:e.x=e.x-Math.floor(e.x);break;case oi:e.x=e.x<0?0:1;break;case ja:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Qi:e.y=e.y-Math.floor(e.y);break;case oi:e.y=e.y<0?0:1;break;case ja:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}Bt.DEFAULT_IMAGE=null;Bt.DEFAULT_MAPPING=Ul;Bt.DEFAULT_ANISOTROPY=1;class _t{static{this.prototype.isVector4=!0}constructor(e=0,t=0,i=0,r=1){this.x=e,this.y=t,this.z=i,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,r){return this.x=e,this.y=t,this.z=i,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,i=this.y,r=this.z,a=this.w,s=e.elements;return this.x=s[0]*t+s[4]*i+s[8]*r+s[12]*a,this.y=s[1]*t+s[5]*i+s[9]*r+s[13]*a,this.z=s[2]*t+s[6]*i+s[10]*r+s[14]*a,this.w=s[3]*t+s[7]*i+s[11]*r+s[15]*a,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,r,a;const c=e.elements,l=c[0],d=c[4],f=c[8],h=c[1],u=c[5],v=c[9],b=c[2],g=c[6],p=c[10];if(Math.abs(d-h)<.01&&Math.abs(f-b)<.01&&Math.abs(v-g)<.01){if(Math.abs(d+h)<.1&&Math.abs(f+b)<.1&&Math.abs(v+g)<.1&&Math.abs(l+u+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const C=(l+1)/2,M=(u+1)/2,R=(p+1)/2,T=(d+h)/4,m=(f+b)/4,S=(v+g)/4;return C>M&&C>R?C<.01?(i=0,r=.707106781,a=.707106781):(i=Math.sqrt(C),r=T/i,a=m/i):M>R?M<.01?(i=.707106781,r=0,a=.707106781):(r=Math.sqrt(M),i=T/r,a=S/r):R<.01?(i=.707106781,r=.707106781,a=0):(a=Math.sqrt(R),i=m/a,r=S/a),this.set(i,r,a,t),this}let y=Math.sqrt((g-v)*(g-v)+(f-b)*(f-b)+(h-d)*(h-d));return Math.abs(y)<.001&&(y=1),this.x=(g-v)/y,this.y=(f-b)/y,this.z=(h-d)/y,this.w=Math.acos((l+u+p-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Je(this.x,e.x,t.x),this.y=Je(this.y,e.y,t.y),this.z=Je(this.z,e.z,t.z),this.w=Je(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Je(this.x,e,t),this.y=Je(this.y,e,t),this.z=Je(this.z,e,t),this.w=Je(this.w,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Je(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Rd extends Hi{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Tt,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new _t(0,0,e,t),this.scissorTest=!1,this.viewport=new _t(0,0,e,t),this.textures=[];const r=i.count;for(let a=0;a<r;a++)this.textures[a]=new Bt({width:e,height:t,depth:i.depth}),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(e={}){const t={minFilter:Tt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let r=0,a=this.textures.length;r<a;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=i,this.textures[r].isData3DTexture!==!0&&(this.textures[r].isArrayTexture=this.textures[r].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;const r=Object.assign({},e.textures[t].image);this.textures[t].source=new Ks(r)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){const t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Kt extends Rd{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}}class $l extends Bt{constructor(e=null,t=1,i=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=yt,this.minFilter=yt,this.wrapR=oi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class Pd extends Bt{constructor(e=null,t=1,i=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=yt,this.minFilter=yt,this.wrapR=oi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}}class at{static{this.prototype.isMatrix4=!0}constructor(e,t,i,r,a,s,o,c,l,d,f,h,u,v,b,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,r,a,s,o,c,l,d,f,h,u,v,b,g)}set(e,t,i,r,a,s,o,c,l,d,f,h,u,v,b,g){const p=this.elements;return p[0]=e,p[4]=t,p[8]=i,p[12]=r,p[1]=a,p[5]=s,p[9]=o,p[13]=c,p[2]=l,p[6]=d,p[10]=f,p[14]=h,p[3]=u,p[7]=v,p[11]=b,p[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new at().fromArray(this.elements)}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){const t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),i.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();const t=this.elements,i=e.elements,r=1/on.setFromMatrixColumn(e,0).length(),a=1/on.setFromMatrixColumn(e,1).length(),s=1/on.setFromMatrixColumn(e,2).length();return t[0]=i[0]*r,t[1]=i[1]*r,t[2]=i[2]*r,t[3]=0,t[4]=i[4]*a,t[5]=i[5]*a,t[6]=i[6]*a,t[7]=0,t[8]=i[8]*s,t[9]=i[9]*s,t[10]=i[10]*s,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,i=e.x,r=e.y,a=e.z,s=Math.cos(i),o=Math.sin(i),c=Math.cos(r),l=Math.sin(r),d=Math.cos(a),f=Math.sin(a);if(e.order==="XYZ"){const h=s*d,u=s*f,v=o*d,b=o*f;t[0]=c*d,t[4]=-c*f,t[8]=l,t[1]=u+v*l,t[5]=h-b*l,t[9]=-o*c,t[2]=b-h*l,t[6]=v+u*l,t[10]=s*c}else if(e.order==="YXZ"){const h=c*d,u=c*f,v=l*d,b=l*f;t[0]=h+b*o,t[4]=v*o-u,t[8]=s*l,t[1]=s*f,t[5]=s*d,t[9]=-o,t[2]=u*o-v,t[6]=b+h*o,t[10]=s*c}else if(e.order==="ZXY"){const h=c*d,u=c*f,v=l*d,b=l*f;t[0]=h-b*o,t[4]=-s*f,t[8]=v+u*o,t[1]=u+v*o,t[5]=s*d,t[9]=b-h*o,t[2]=-s*l,t[6]=o,t[10]=s*c}else if(e.order==="ZYX"){const h=s*d,u=s*f,v=o*d,b=o*f;t[0]=c*d,t[4]=v*l-u,t[8]=h*l+b,t[1]=c*f,t[5]=b*l+h,t[9]=u*l-v,t[2]=-l,t[6]=o*c,t[10]=s*c}else if(e.order==="YZX"){const h=s*c,u=s*l,v=o*c,b=o*l;t[0]=c*d,t[4]=b-h*f,t[8]=v*f+u,t[1]=f,t[5]=s*d,t[9]=-o*d,t[2]=-l*d,t[6]=u*f+v,t[10]=h-b*f}else if(e.order==="XZY"){const h=s*c,u=s*l,v=o*c,b=o*l;t[0]=c*d,t[4]=-f,t[8]=l*d,t[1]=h*f+b,t[5]=s*d,t[9]=u*f-v,t[2]=v*f-u,t[6]=o*d,t[10]=b*f+h}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Cd,e,Ld)}lookAt(e,t,i){const r=this.elements;return Zt.subVectors(e,t),Zt.lengthSq()===0&&(Zt.z=1),Zt.normalize(),Fi.crossVectors(i,Zt),Fi.lengthSq()===0&&(Math.abs(i.z)===1?Zt.x+=1e-4:Zt.z+=1e-4,Zt.normalize(),Fi.crossVectors(i,Zt)),Fi.normalize(),ur.crossVectors(Zt,Fi),r[0]=Fi.x,r[4]=ur.x,r[8]=Zt.x,r[1]=Fi.y,r[5]=ur.y,r[9]=Zt.y,r[2]=Fi.z,r[6]=ur.z,r[10]=Zt.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,r=t.elements,a=this.elements,s=i[0],o=i[4],c=i[8],l=i[12],d=i[1],f=i[5],h=i[9],u=i[13],v=i[2],b=i[6],g=i[10],p=i[14],y=i[3],C=i[7],M=i[11],R=i[15],T=r[0],m=r[4],S=r[8],D=r[12],P=r[1],L=r[5],F=r[9],U=r[13],w=r[2],N=r[6],B=r[10],z=r[14],Q=r[3],A=r[7],G=r[11],V=r[15];return a[0]=s*T+o*P+c*w+l*Q,a[4]=s*m+o*L+c*N+l*A,a[8]=s*S+o*F+c*B+l*G,a[12]=s*D+o*U+c*z+l*V,a[1]=d*T+f*P+h*w+u*Q,a[5]=d*m+f*L+h*N+u*A,a[9]=d*S+f*F+h*B+u*G,a[13]=d*D+f*U+h*z+u*V,a[2]=v*T+b*P+g*w+p*Q,a[6]=v*m+b*L+g*N+p*A,a[10]=v*S+b*F+g*B+p*G,a[14]=v*D+b*U+g*z+p*V,a[3]=y*T+C*P+M*w+R*Q,a[7]=y*m+C*L+M*N+R*A,a[11]=y*S+C*F+M*B+R*G,a[15]=y*D+C*U+M*z+R*V,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[4],r=e[8],a=e[12],s=e[1],o=e[5],c=e[9],l=e[13],d=e[2],f=e[6],h=e[10],u=e[14],v=e[3],b=e[7],g=e[11],p=e[15],y=c*u-l*h,C=o*u-l*f,M=o*h-c*f,R=s*u-l*d,T=s*h-c*d,m=s*f-o*d;return t*(b*y-g*C+p*M)-i*(v*y-g*R+p*T)+r*(v*C-b*R+p*m)-a*(v*M-b*T+g*m)}determinantAffine(){const e=this.elements,t=e[0],i=e[4],r=e[8],a=e[1],s=e[5],o=e[9],c=e[2],l=e[6],d=e[10];return t*(s*d-o*l)-i*(a*d-o*c)+r*(a*l-s*c)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){const r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=i),this}invert(){const e=this.elements,t=e[0],i=e[1],r=e[2],a=e[3],s=e[4],o=e[5],c=e[6],l=e[7],d=e[8],f=e[9],h=e[10],u=e[11],v=e[12],b=e[13],g=e[14],p=e[15],y=t*o-i*s,C=t*c-r*s,M=t*l-a*s,R=i*c-r*o,T=i*l-a*o,m=r*l-a*c,S=d*b-f*v,D=d*g-h*v,P=d*p-u*v,L=f*g-h*b,F=f*p-u*b,U=h*p-u*g,w=y*U-C*F+M*L+R*P-T*D+m*S;if(w===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const N=1/w;return e[0]=(o*U-c*F+l*L)*N,e[1]=(r*F-i*U-a*L)*N,e[2]=(b*m-g*T+p*R)*N,e[3]=(h*T-f*m-u*R)*N,e[4]=(c*P-s*U-l*D)*N,e[5]=(t*U-r*P+a*D)*N,e[6]=(g*M-v*m-p*C)*N,e[7]=(d*m-h*M+u*C)*N,e[8]=(s*F-o*P+l*S)*N,e[9]=(i*P-t*F-a*S)*N,e[10]=(v*T-b*M+p*y)*N,e[11]=(f*M-d*T-u*y)*N,e[12]=(o*D-s*L-c*S)*N,e[13]=(t*L-i*D+r*S)*N,e[14]=(b*C-v*R-g*y)*N,e[15]=(d*R-f*C+h*y)*N,this}scale(e){const t=this.elements,i=e.x,r=e.y,a=e.z;return t[0]*=i,t[4]*=r,t[8]*=a,t[1]*=i,t[5]*=r,t[9]*=a,t[2]*=i,t[6]*=r,t[10]*=a,t[3]*=i,t[7]*=r,t[11]*=a,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,r))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const i=Math.cos(t),r=Math.sin(t),a=1-i,s=e.x,o=e.y,c=e.z,l=a*s,d=a*o;return this.set(l*s+i,l*o-r*c,l*c+r*o,0,l*o+r*c,d*o+i,d*c-r*s,0,l*c-r*o,d*c+r*s,a*c*c+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,r,a,s){return this.set(1,i,a,0,e,1,s,0,t,r,1,0,0,0,0,1),this}compose(e,t,i){const r=this.elements,a=t._x,s=t._y,o=t._z,c=t._w,l=a+a,d=s+s,f=o+o,h=a*l,u=a*d,v=a*f,b=s*d,g=s*f,p=o*f,y=c*l,C=c*d,M=c*f,R=i.x,T=i.y,m=i.z;return r[0]=(1-(b+p))*R,r[1]=(u+M)*R,r[2]=(v-C)*R,r[3]=0,r[4]=(u-M)*T,r[5]=(1-(h+p))*T,r[6]=(g+y)*T,r[7]=0,r[8]=(v+C)*m,r[9]=(g-y)*m,r[10]=(1-(h+b))*m,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,i){const r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];const a=this.determinantAffine();if(a===0)return i.set(1,1,1),t.identity(),this;let s=on.set(r[0],r[1],r[2]).length();const o=on.set(r[4],r[5],r[6]).length(),c=on.set(r[8],r[9],r[10]).length();a<0&&(s=-s),ii.copy(this);const l=1/s,d=1/o,f=1/c;return ii.elements[0]*=l,ii.elements[1]*=l,ii.elements[2]*=l,ii.elements[4]*=d,ii.elements[5]*=d,ii.elements[6]*=d,ii.elements[8]*=f,ii.elements[9]*=f,ii.elements[10]*=f,t.setFromRotationMatrix(ii),i.x=s,i.y=o,i.z=c,this}makePerspective(e,t,i,r,a,s,o=ci,c=!1){const l=this.elements,d=2*a/(t-e),f=2*a/(i-r),h=(t+e)/(t-e),u=(i+r)/(i-r);let v,b;if(c)v=a/(s-a),b=s*a/(s-a);else if(o===ci)v=-(s+a)/(s-a),b=-2*s*a/(s-a);else if(o===rr)v=-s/(s-a),b=-s*a/(s-a);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=d,l[4]=0,l[8]=h,l[12]=0,l[1]=0,l[5]=f,l[9]=u,l[13]=0,l[2]=0,l[6]=0,l[10]=v,l[14]=b,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,i,r,a,s,o=ci,c=!1){const l=this.elements,d=2/(t-e),f=2/(i-r),h=-(t+e)/(t-e),u=-(i+r)/(i-r);let v,b;if(c)v=1/(s-a),b=s/(s-a);else if(o===ci)v=-2/(s-a),b=-(s+a)/(s-a);else if(o===rr)v=-1/(s-a),b=-a/(s-a);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=d,l[4]=0,l[8]=0,l[12]=h,l[1]=0,l[5]=f,l[9]=0,l[13]=u,l[2]=0,l[6]=0,l[10]=v,l[14]=b,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){const t=this.elements,i=e.elements;for(let r=0;r<16;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}}const on=new X,ii=new at,Cd=new X(0,0,0),Ld=new X(1,1,1),Fi=new X,ur=new X,Zt=new X,Ro=new at,Po=new di;class Li{constructor(e=0,t=0,i=0,r=Li.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,r=this._order){return this._x=e,this._y=t,this._z=i,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){const r=e.elements,a=r[0],s=r[4],o=r[8],c=r[1],l=r[5],d=r[9],f=r[2],h=r[6],u=r[10];switch(t){case"XYZ":this._y=Math.asin(Je(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-d,u),this._z=Math.atan2(-s,a)):(this._x=Math.atan2(h,l),this._z=0);break;case"YXZ":this._x=Math.asin(-Je(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(o,u),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-f,a),this._z=0);break;case"ZXY":this._x=Math.asin(Je(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-f,u),this._z=Math.atan2(-s,l)):(this._y=0,this._z=Math.atan2(c,a));break;case"ZYX":this._y=Math.asin(-Je(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(h,u),this._z=Math.atan2(c,a)):(this._x=0,this._z=Math.atan2(-s,l));break;case"YZX":this._z=Math.asin(Je(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-d,l),this._y=Math.atan2(-f,a)):(this._x=0,this._y=Math.atan2(o,u));break;case"XZY":this._z=Math.asin(-Je(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(h,l),this._y=Math.atan2(o,a)):(this._x=Math.atan2(-d,u),this._y=0);break;default:Ue("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return Ro.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Ro,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Po.setFromEuler(this),this.setFromQuaternion(Po,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Li.DEFAULT_ORDER="XYZ";class Jl{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let Dd=0;const Co=new X,ln=new di,_i=new at,fr=new X,Nn=new X,Fd=new X,Id=new di,Lo=new X(1,0,0),Do=new X(0,1,0),Fo=new X(0,0,1),Io={type:"added"},Nd={type:"removed"},cn={type:"childadded",child:null},ga={type:"childremoved",child:null};class wt extends Hi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Dd++}),this.uuid=An(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=wt.DEFAULT_UP.clone();const e=new X,t=new Li,i=new di,r=new X(1,1,1);function a(){i.setFromEuler(t,!1)}function s(){t.setFromQuaternion(i,void 0,!1)}t._onChange(a),i._onChange(s),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new at},normalMatrix:{value:new Xe}}),this.matrix=new at,this.matrixWorld=new at,this.matrixAutoUpdate=wt.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=wt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Jl,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return ln.setFromAxisAngle(e,t),this.quaternion.multiply(ln),this}rotateOnWorldAxis(e,t){return ln.setFromAxisAngle(e,t),this.quaternion.premultiply(ln),this}rotateX(e){return this.rotateOnAxis(Lo,e)}rotateY(e){return this.rotateOnAxis(Do,e)}rotateZ(e){return this.rotateOnAxis(Fo,e)}translateOnAxis(e,t){return Co.copy(e).applyQuaternion(this.quaternion),this.position.add(Co.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Lo,e)}translateY(e){return this.translateOnAxis(Do,e)}translateZ(e){return this.translateOnAxis(Fo,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(_i.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?fr.copy(e):fr.set(e,t,i);const r=this.parent;this.updateWorldMatrix(!0,!1),Nn.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?_i.lookAt(Nn,fr,this.up):_i.lookAt(fr,Nn,this.up),this.quaternion.setFromRotationMatrix(_i),r&&(_i.extractRotation(r.matrixWorld),ln.setFromRotationMatrix(_i),this.quaternion.premultiply(ln.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(rt("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Io),cn.child=e,this.dispatchEvent(cn),cn.child=null):rt("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Nd),ga.child=e,this.dispatchEvent(ga),ga.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),_i.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),_i.multiply(e.parent.matrixWorld)),e.applyMatrix4(_i),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Io),cn.child=e,this.dispatchEvent(cn),cn.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,r=this.children.length;i<r;i++){const s=this.children[i].getObjectByProperty(e,t);if(s!==void 0)return s}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);const r=this.children;for(let a=0,s=r.length;a<s;a++)r[a].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Nn,e,Fd),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Nn,Id,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);const t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);const e=this.pivot;if(e!==null){const t=e.x,i=e.y,r=e.z,a=this.matrix.elements;a[12]+=t-a[0]*t-a[4]*i-a[8]*r,a[13]+=i-a[1]*t-a[5]*i-a[9]*r,a[14]+=r-a[2]*t-a[6]*i-a[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t,i=!1){const r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),t===!0){const a=this.children;for(let s=0,o=a.length;s<o;s++)a[s].updateWorldMatrix(!1,!0,i)}}toJSON(e){const t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(o=>({...o})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function a(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=a(e.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const c=o.shapes;if(Array.isArray(c))for(let l=0,d=c.length;l<d;l++){const f=c[l];a(e.shapes,f)}else a(e.shapes,c)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(a(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(a(e.materials,this.material[c]));r.material=o}else r.material=a(e.materials,this.material);if(this.children.length>0){r.children=[];for(let o=0;o<this.children.length;o++)r.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let o=0;o<this.animations.length;o++){const c=this.animations[o];r.animations.push(a(e.animations,c))}}if(t){const o=s(e.geometries),c=s(e.materials),l=s(e.textures),d=s(e.images),f=s(e.shapes),h=s(e.skeletons),u=s(e.animations),v=s(e.nodes);o.length>0&&(i.geometries=o),c.length>0&&(i.materials=c),l.length>0&&(i.textures=l),d.length>0&&(i.images=d),f.length>0&&(i.shapes=f),h.length>0&&(i.skeletons=h),u.length>0&&(i.animations=u),v.length>0&&(i.nodes=v)}return i.object=r,i;function s(o){const c=[];for(const l in o){const d=o[l];delete d.metadata,c.push(d)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){const r=e.children[i];this.add(r.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}}wt.DEFAULT_UP=new X(0,1,0);wt.DEFAULT_MATRIX_AUTO_UPDATE=!0;wt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;class qn extends wt{constructor(){super(),this.isGroup=!0,this.type="Group"}}const Ud={type:"move"};class va{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new qn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new qn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new X,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new X),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new qn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new X,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new X,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let r=null,a=null,s=null;const o=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){s=!0;for(const b of e.hand.values()){const g=t.getJointPose(b,i),p=this._getHandJoint(l,b);g!==null&&(p.matrix.fromArray(g.transform.matrix),p.matrix.decompose(p.position,p.quaternion,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=g.radius),p.visible=g!==null}const d=l.joints["index-finger-tip"],f=l.joints["thumb-tip"],h=d.position.distanceTo(f.position),u=.02,v=.005;l.inputState.pinching&&h>u+v?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&h<=u-v&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(a=t.getPose(e.gripSpace,i),a!==null&&(c.matrix.fromArray(a.transform.matrix),c.matrix.decompose(c.position,c.quaternion,c.scale),c.matrixWorldNeedsUpdate=!0,a.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(a.linearVelocity)):c.hasLinearVelocity=!1,a.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(a.angularVelocity)):c.hasAngularVelocity=!1,c.eventsEnabled&&c.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(r=t.getPose(e.targetRaySpace,i),r===null&&a!==null&&(r=a),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Ud)))}return o!==null&&(o.visible=r!==null),c!==null&&(c.visible=a!==null),l!==null&&(l.visible=s!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const i=new qn;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}}const jl={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ii={h:0,s:0,l:0},pr={h:0,s:0,l:0};function _a(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}class Ne{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){const r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Xt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,tt.colorSpaceToWorking(this,t),this}setRGB(e,t,i,r=tt.workingColorSpace){return this.r=e,this.g=t,this.b=i,tt.colorSpaceToWorking(this,r),this}setHSL(e,t,i,r=tt.workingColorSpace){if(e=qs(e,1),t=Je(t,0,1),i=Je(i,0,1),t===0)this.r=this.g=this.b=i;else{const a=i<=.5?i*(1+t):i+t-i*t,s=2*i-a;this.r=_a(s,a,e+1/3),this.g=_a(s,a,e),this.b=_a(s,a,e-1/3)}return tt.colorSpaceToWorking(this,r),this}setStyle(e,t=Xt){function i(a){a!==void 0&&parseFloat(a)<1&&Ue("Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let a;const s=r[1],o=r[2];switch(s){case"rgb":case"rgba":if(a=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(a[4]),this.setRGB(Math.min(255,parseInt(a[1],10))/255,Math.min(255,parseInt(a[2],10))/255,Math.min(255,parseInt(a[3],10))/255,t);if(a=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(a[4]),this.setRGB(Math.min(100,parseFloat(a[1]))/100,Math.min(100,parseFloat(a[2]))/100,Math.min(100,parseFloat(a[3]))/100,t);break;case"hsl":case"hsla":if(a=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(a[4]),this.setHSL(parseFloat(a[1])/360,parseFloat(a[2])/100,parseFloat(a[3])/100,t);break;default:Ue("Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){const a=r[1],s=a.length;if(s===3)return this.setRGB(parseInt(a.charAt(0),16)/15,parseInt(a.charAt(1),16)/15,parseInt(a.charAt(2),16)/15,t);if(s===6)return this.setHex(parseInt(a,16),t);Ue("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Xt){const i=jl[e.toLowerCase()];return i!==void 0?this.setHex(i,t):Ue("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Ci(e.r),this.g=Ci(e.g),this.b=Ci(e.b),this}copyLinearToSRGB(e){return this.r=yn(e.r),this.g=yn(e.g),this.b=yn(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Xt){return tt.workingToColorSpace(Ot.copy(this),e),Math.round(Je(Ot.r*255,0,255))*65536+Math.round(Je(Ot.g*255,0,255))*256+Math.round(Je(Ot.b*255,0,255))}getHexString(e=Xt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=tt.workingColorSpace){tt.workingToColorSpace(Ot.copy(this),t);const i=Ot.r,r=Ot.g,a=Ot.b,s=Math.max(i,r,a),o=Math.min(i,r,a);let c,l;const d=(o+s)/2;if(o===s)c=0,l=0;else{const f=s-o;switch(l=d<=.5?f/(s+o):f/(2-s-o),s){case i:c=(r-a)/f+(r<a?6:0);break;case r:c=(a-i)/f+2;break;case a:c=(i-r)/f+4;break}c/=6}return e.h=c,e.s=l,e.l=d,e}getRGB(e,t=tt.workingColorSpace){return tt.workingToColorSpace(Ot.copy(this),t),e.r=Ot.r,e.g=Ot.g,e.b=Ot.b,e}getStyle(e=Xt){tt.workingToColorSpace(Ot.copy(this),e);const t=Ot.r,i=Ot.g,r=Ot.b;return e!==Xt?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(r*255)})`}offsetHSL(e,t,i){return this.getHSL(Ii),this.setHSL(Ii.h+e,Ii.s+t,Ii.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(Ii),e.getHSL(pr);const i=Jn(Ii.h,pr.h,t),r=Jn(Ii.s,pr.s,t),a=Jn(Ii.l,pr.l,t);return this.setHSL(i,r,a),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,i=this.g,r=this.b,a=e.elements;return this.r=a[0]*t+a[3]*i+a[6]*r,this.g=a[1]*t+a[4]*i+a[7]*r,this.b=a[2]*t+a[5]*i+a[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Ot=new Ne;Ne.NAMES=jl;class Ql extends wt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Li,this.environmentIntensity=1,this.environmentRotation=new Li,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}}const ni=new X,Si=new X,Sa=new X,xi=new X,dn=new X,hn=new X,No=new X,xa=new X,Ma=new X,ba=new X,ya=new _t,Ta=new _t,wa=new _t;class si{constructor(e=new X,t=new X,i=new X){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,r){r.subVectors(i,t),ni.subVectors(e,t),r.cross(ni);const a=r.lengthSq();return a>0?r.multiplyScalar(1/Math.sqrt(a)):r.set(0,0,0)}static getBarycoord(e,t,i,r,a){ni.subVectors(r,t),Si.subVectors(i,t),Sa.subVectors(e,t);const s=ni.dot(ni),o=ni.dot(Si),c=ni.dot(Sa),l=Si.dot(Si),d=Si.dot(Sa),f=s*l-o*o;if(f===0)return a.set(0,0,0),null;const h=1/f,u=(l*c-o*d)*h,v=(s*d-o*c)*h;return a.set(1-u-v,v,u)}static containsPoint(e,t,i,r){return this.getBarycoord(e,t,i,r,xi)===null?!1:xi.x>=0&&xi.y>=0&&xi.x+xi.y<=1}static getInterpolation(e,t,i,r,a,s,o,c){return this.getBarycoord(e,t,i,r,xi)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(a,xi.x),c.addScaledVector(s,xi.y),c.addScaledVector(o,xi.z),c)}static getInterpolatedAttribute(e,t,i,r,a,s){return ya.setScalar(0),Ta.setScalar(0),wa.setScalar(0),ya.fromBufferAttribute(e,t),Ta.fromBufferAttribute(e,i),wa.fromBufferAttribute(e,r),s.setScalar(0),s.addScaledVector(ya,a.x),s.addScaledVector(Ta,a.y),s.addScaledVector(wa,a.z),s}static isFrontFacing(e,t,i,r){return ni.subVectors(i,t),Si.subVectors(e,t),ni.cross(Si).dot(r)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,r){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,i,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return ni.subVectors(this.c,this.b),Si.subVectors(this.a,this.b),ni.cross(Si).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return si.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return si.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,r,a){return si.getInterpolation(e,this.a,this.b,this.c,t,i,r,a)}containsPoint(e){return si.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return si.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const i=this.a,r=this.b,a=this.c;let s,o;dn.subVectors(r,i),hn.subVectors(a,i),xa.subVectors(e,i);const c=dn.dot(xa),l=hn.dot(xa);if(c<=0&&l<=0)return t.copy(i);Ma.subVectors(e,r);const d=dn.dot(Ma),f=hn.dot(Ma);if(d>=0&&f<=d)return t.copy(r);const h=c*f-d*l;if(h<=0&&c>=0&&d<=0&&c-d>0)return s=c/(c-d),t.copy(i).addScaledVector(dn,s);ba.subVectors(e,a);const u=dn.dot(ba),v=hn.dot(ba);if(v>=0&&u<=v)return t.copy(a);const b=u*l-c*v;if(b<=0&&l>=0&&v<=0)return o=l/(l-v),t.copy(i).addScaledVector(hn,o);const g=d*v-u*f;if(g<=0&&f-d>=0&&u-v>=0)return No.subVectors(a,r),o=(f-d)/(f-d+(u-v)),t.copy(r).addScaledVector(No,o);const p=1/(g+b+h);return s=b*p,o=h*p,t.copy(i).addScaledVector(dn,s).addScaledVector(hn,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}class rn{constructor(e=new X(1/0,1/0,1/0),t=new X(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(ri.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(ri.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const i=ri.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const i=e.geometry;if(i!==void 0){const a=i.getAttribute("position");if(t===!0&&a!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let s=0,o=a.count;s<o;s++)e.isMesh===!0?e.getVertexPosition(s,ri):ri.fromBufferAttribute(a,s),ri.applyMatrix4(e.matrixWorld),this.expandByPoint(ri);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),mr.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),mr.copy(i.boundingBox)),mr.applyMatrix4(e.matrixWorld),this.union(mr)}const r=e.children;for(let a=0,s=r.length;a<s;a++)this.expandByObject(r[a],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,ri),ri.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Un),gr.subVectors(this.max,Un),un.subVectors(e.a,Un),fn.subVectors(e.b,Un),pn.subVectors(e.c,Un),Ni.subVectors(fn,un),Ui.subVectors(pn,fn),Ki.subVectors(un,pn);let t=[0,-Ni.z,Ni.y,0,-Ui.z,Ui.y,0,-Ki.z,Ki.y,Ni.z,0,-Ni.x,Ui.z,0,-Ui.x,Ki.z,0,-Ki.x,-Ni.y,Ni.x,0,-Ui.y,Ui.x,0,-Ki.y,Ki.x,0];return!Ea(t,un,fn,pn,gr)||(t=[1,0,0,0,1,0,0,0,1],!Ea(t,un,fn,pn,gr))?!1:(vr.crossVectors(Ni,Ui),t=[vr.x,vr.y,vr.z],Ea(t,un,fn,pn,gr))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,ri).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(ri).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Mi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Mi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Mi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Mi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Mi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Mi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Mi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Mi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Mi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const Mi=[new X,new X,new X,new X,new X,new X,new X,new X],ri=new X,mr=new rn,un=new X,fn=new X,pn=new X,Ni=new X,Ui=new X,Ki=new X,Un=new X,gr=new X,vr=new X,Zi=new X;function Ea(n,e,t,i,r){for(let a=0,s=n.length-3;a<=s;a+=3){Zi.fromArray(n,a);const o=r.x*Math.abs(Zi.x)+r.y*Math.abs(Zi.y)+r.z*Math.abs(Zi.z),c=e.dot(Zi),l=t.dot(Zi),d=i.dot(Zi);if(Math.max(-Math.max(c,l,d),Math.min(c,l,d))>o)return!1}return!0}const Ei=Od();function Od(){const n=new ArrayBuffer(4),e=new Float32Array(n),t=new Uint32Array(n),i=new Uint32Array(512),r=new Uint32Array(512);for(let c=0;c<256;++c){const l=c-127;l<-27?(i[c]=0,i[c|256]=32768,r[c]=24,r[c|256]=24):l<-14?(i[c]=1024>>-l-14,i[c|256]=1024>>-l-14|32768,r[c]=-l-1,r[c|256]=-l-1):l<=15?(i[c]=l+15<<10,i[c|256]=l+15<<10|32768,r[c]=13,r[c|256]=13):l<128?(i[c]=31744,i[c|256]=64512,r[c]=24,r[c|256]=24):(i[c]=31744,i[c|256]=64512,r[c]=13,r[c|256]=13)}const a=new Uint32Array(2048),s=new Uint32Array(64),o=new Uint32Array(64);for(let c=1;c<1024;++c){let l=c<<13,d=0;for(;(l&8388608)===0;)l<<=1,d-=8388608;l&=-8388609,d+=947912704,a[c]=l|d}for(let c=1024;c<2048;++c)a[c]=939524096+(c-1024<<13);for(let c=1;c<31;++c)s[c]=c<<23;s[31]=1199570944,s[32]=2147483648;for(let c=33;c<63;++c)s[c]=2147483648+(c-32<<23);s[63]=3347054592;for(let c=1;c<64;++c)c!==32&&(o[c]=1024);return{floatView:e,uint32View:t,baseTable:i,shiftTable:r,mantissaTable:a,exponentTable:s,offsetTable:o}}function Bd(n){Math.abs(n)>65504&&Ue("DataUtils.toHalfFloat(): Value out of range."),n=Je(n,-65504,65504),Ei.floatView[0]=n;const e=Ei.uint32View[0],t=e>>23&511;return Ei.baseTable[t]+((e&8388607)>>Ei.shiftTable[t])}function Gd(n){const e=n>>10;return Ei.uint32View[0]=Ei.mantissaTable[Ei.offsetTable[e]+(n&1023)]+Ei.exponentTable[e],Ei.floatView[0]}class _r{static toHalfFloat(e){return Bd(e)}static fromHalfFloat(e){return Gd(e)}}const Mt=new X,Sr=new Oe;let kd=0;class zi extends Hi{constructor(e,t,i=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:kd++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=rd,this.updateRanges=[],this.gpuType=Jt,this.version=0,this._normalizationScale=e!==void 0?Ys(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let r=0,a=this.itemSize;r<a;r++)this.array[e+r]=t.array[i+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)Sr.fromBufferAttribute(this,t),Sr.applyMatrix3(e),this.setXY(t,Sr.x,Sr.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)Mt.fromBufferAttribute(this,t),Mt.applyMatrix3(e),this.setXYZ(t,Mt.x,Mt.y,Mt.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)Mt.fromBufferAttribute(this,t),Mt.applyMatrix4(e),this.setXYZ(t,Mt.x,Mt.y,Mt.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Mt.fromBufferAttribute(this,t),Mt.applyNormalMatrix(e),this.setXYZ(t,Mt.x,Mt.y,Mt.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Mt.fromBufferAttribute(this,t),Mt.transformDirection(e),this.setXYZ(t,Mt.x,Mt.y,Mt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this}setXYZW(e,t,i,r,a){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),r=this._normalize(r),a=this._normalize(a)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this.array[e+3]=a,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){const t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Kl(e,this.array)}_normalize(e){const t=this._normalizationScale;return t!==void 0?Math.round(e*t):Zl(e,this.array)}}class ec extends zi{constructor(e,t,i){super(new Uint16Array(e),t,i)}}class tc extends zi{constructor(e,t,i){super(new Uint32Array(e),t,i)}}class St extends zi{constructor(e,t,i){super(new Float32Array(e),t,i)}}const zd=new rn,On=new X,Aa=new X;class Rn{constructor(e=new X,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const i=this.center;t!==void 0?i.copy(t):zd.setFromPoints(e).getCenter(i);let r=0;for(let a=0,s=e.length;a<s;a++)r=Math.max(r,i.distanceToSquared(e[a]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;On.subVectors(e,this.center);const t=On.lengthSq();if(t>this.radius*this.radius){const i=Math.sqrt(t),r=(i-this.radius)*.5;this.center.addScaledVector(On,r/i),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Aa.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(On.copy(e.center).add(Aa)),this.expandByPoint(On.copy(e.center).sub(Aa))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}let Vd=0;const jt=new at,Ra=new wt,mn=new X,$t=new rn,Bn=new rn,Pt=new X;class ei extends Hi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Vd++}),this.uuid=An(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(ad(e)?tc:ec)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const a=new Xe().getNormalMatrix(e);i.applyNormalMatrix(a),i.needsUpdate=!0}const r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return jt.makeRotationFromQuaternion(e),this.applyMatrix4(jt),this}rotateX(e){return jt.makeRotationX(e),this.applyMatrix4(jt),this}rotateY(e){return jt.makeRotationY(e),this.applyMatrix4(jt),this}rotateZ(e){return jt.makeRotationZ(e),this.applyMatrix4(jt),this}translate(e,t,i){return jt.makeTranslation(e,t,i),this.applyMatrix4(jt),this}scale(e,t,i){return jt.makeScale(e,t,i),this.applyMatrix4(jt),this}lookAt(e){return Ra.lookAt(e),Ra.updateMatrix(),this.applyMatrix4(Ra.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(mn).negate(),this.translate(mn.x,mn.y,mn.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const i=[];for(let r=0,a=e.length;r<a;r++){const s=e[r];i.push(s.x,s.y,s.z||0)}this.setAttribute("position",new St(i,3))}else{const i=Math.min(e.length,t.count);for(let r=0;r<i;r++){const a=e[r];t.setXYZ(r,a.x,a.y,a.z||0)}e.length>t.count&&Ue("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new rn);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){rt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new X(-1/0,-1/0,-1/0),new X(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,r=t.length;i<r;i++){const a=t[i];$t.setFromBufferAttribute(a),this.morphTargetsRelative?(Pt.addVectors(this.boundingBox.min,$t.min),this.boundingBox.expandByPoint(Pt),Pt.addVectors(this.boundingBox.max,$t.max),this.boundingBox.expandByPoint(Pt)):(this.boundingBox.expandByPoint($t.min),this.boundingBox.expandByPoint($t.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&rt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Rn);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){rt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new X,1/0);return}if(e){const i=this.boundingSphere.center;if($t.setFromBufferAttribute(e),t)for(let a=0,s=t.length;a<s;a++){const o=t[a];Bn.setFromBufferAttribute(o),this.morphTargetsRelative?(Pt.addVectors($t.min,Bn.min),$t.expandByPoint(Pt),Pt.addVectors($t.max,Bn.max),$t.expandByPoint(Pt)):($t.expandByPoint(Bn.min),$t.expandByPoint(Bn.max))}$t.getCenter(i);let r=0;for(let a=0,s=e.count;a<s;a++)Pt.fromBufferAttribute(e,a),r=Math.max(r,i.distanceToSquared(Pt));if(t)for(let a=0,s=t.length;a<s;a++){const o=t[a],c=this.morphTargetsRelative;for(let l=0,d=o.count;l<d;l++)Pt.fromBufferAttribute(o,l),c&&(mn.fromBufferAttribute(e,l),Pt.add(mn)),r=Math.max(r,i.distanceToSquared(Pt))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&rt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){rt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=t.position,r=t.normal,a=t.uv;let s=this.getAttribute("tangent");(s===void 0||s.count!==i.count)&&(s=new zi(new Float32Array(4*i.count),4),this.setAttribute("tangent",s));const o=[],c=[],l=new Uint8Array(i.count);for(let D=0;D<i.count;D++)o[D]=new X,c[D]=new X;const d=new X,f=new X,h=new X,u=new Oe,v=new Oe,b=new Oe,g=new X,p=new X;function y(D,P,L){l[D]=l[P]=l[L]=1,d.fromBufferAttribute(i,D),f.fromBufferAttribute(i,P),h.fromBufferAttribute(i,L),u.fromBufferAttribute(a,D),v.fromBufferAttribute(a,P),b.fromBufferAttribute(a,L),f.sub(d),h.sub(d),v.sub(u),b.sub(u);const F=1/(v.x*b.y-b.x*v.y);isFinite(F)&&(g.copy(f).multiplyScalar(b.y).addScaledVector(h,-v.y).multiplyScalar(F),p.copy(h).multiplyScalar(v.x).addScaledVector(f,-b.x).multiplyScalar(F),o[D].add(g),o[P].add(g),o[L].add(g),c[D].add(p),c[P].add(p),c[L].add(p))}let C=this.groups;C.length===0&&(C=[{start:0,count:e.count}]);for(let D=0,P=C.length;D<P;++D){const L=C[D],F=L.start,U=L.count;for(let w=F,N=F+U;w<N;w+=3)y(e.getX(w+0),e.getX(w+1),e.getX(w+2))}const M=new X,R=new X,T=new X,m=new X;function S(D){T.fromBufferAttribute(r,D),m.copy(T);const P=o[D];M.copy(P),M.sub(T.multiplyScalar(T.dot(P))).normalize(),R.crossVectors(m,P);const F=R.dot(c[D])<0?-1:1;s.setXYZW(D,M.x,M.y,M.z,F)}for(let D=0,P=i.count;D<P;++D)l[D]&&S(D);this._transformed=!0}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==t.count)i=new zi(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let h=0,u=i.count;h<u;h++)i.setXYZ(h,0,0,0);const r=new X,a=new X,s=new X,o=new X,c=new X,l=new X,d=new X,f=new X;if(e)for(let h=0,u=e.count;h<u;h+=3){const v=e.getX(h+0),b=e.getX(h+1),g=e.getX(h+2);r.fromBufferAttribute(t,v),a.fromBufferAttribute(t,b),s.fromBufferAttribute(t,g),d.subVectors(s,a),f.subVectors(r,a),d.cross(f),o.fromBufferAttribute(i,v),c.fromBufferAttribute(i,b),l.fromBufferAttribute(i,g),o.add(d),c.add(d),l.add(d),i.setXYZ(v,o.x,o.y,o.z),i.setXYZ(b,c.x,c.y,c.z),i.setXYZ(g,l.x,l.y,l.z)}else for(let h=0,u=t.count;h<u;h+=3)r.fromBufferAttribute(t,h+0),a.fromBufferAttribute(t,h+1),s.fromBufferAttribute(t,h+2),d.subVectors(s,a),f.subVectors(r,a),d.cross(f),i.setXYZ(h+0,d.x,d.y,d.z),i.setXYZ(h+1,d.x,d.y,d.z),i.setXYZ(h+2,d.x,d.y,d.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)Pt.fromBufferAttribute(e,t),Pt.normalize(),e.setXYZ(t,Pt.x,Pt.y,Pt.z)}toNonIndexed(){function e(o,c){const l=o.array,d=o.itemSize,f=o.normalized,h=new l.constructor(c.length*d);let u=0,v=0;for(let b=0,g=c.length;b<g;b++){o.isInterleavedBufferAttribute?u=c[b]*o.data.stride+o.offset:u=c[b]*d;for(let p=0;p<d;p++)h[v++]=l[u++]}return new zi(h,d,f)}if(this.index===null)return Ue("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new ei,i=this.index.array,r=this.attributes;for(const o in r){const c=r[o],l=e(c,i);t.setAttribute(o,l)}const a=this.morphAttributes;for(const o in a){const c=[],l=a[o];for(let d=0,f=l.length;d<f;d++){const h=l[d],u=e(h,i);c.push(u)}t.morphAttributes[o]=c}t.morphTargetsRelative=this.morphTargetsRelative;const s=this.groups;for(let o=0,c=s.length;o<c;o++){const l=s[o];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){const c=this.parameters;for(const l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const i=this.attributes;for(const c in i){const l=i[c];e.data.attributes[c]=l.toJSON(e.data)}const r={};let a=!1;for(const c in this.morphAttributes){const l=this.morphAttributes[c],d=[];for(let f=0,h=l.length;f<h;f++){const u=l[f];d.push(u.toJSON(e.data))}d.length>0&&(r[c]=d,a=!0)}a&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);const s=this.groups;s.length>0&&(e.data.groups=JSON.parse(JSON.stringify(s)));const o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const i=e.index;i!==null&&this.setIndex(i.clone());const r=e.attributes;for(const l in r){const d=r[l];this.setAttribute(l,d.clone(t))}const a=e.morphAttributes;for(const l in a){const d=[],f=a[l];for(let h=0,u=f.length;h<u;h++)d.push(f[h].clone(t));this.morphAttributes[l]=d}this.morphTargetsRelative=e.morphTargetsRelative;const s=e.groups;for(let l=0,d=s.length;l<d;l++){const f=s[l];this.addGroup(f.start,f.count,f.materialIndex)}const o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());const c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Pa=new X,Hd=new X,Wd=new Xe;class Ti{constructor(e=new X(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,r){return this.normal.set(e,t,i),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){const r=Pa.subVectors(i,t).cross(Hd.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,i=!0){const r=e.delta(Pa),a=this.normal.dot(r);if(a===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const s=-(e.start.dot(this.normal)+this.constant)/a;return i===!0&&(s<0||s>1)?null:t.copy(e.start).addScaledVector(r,s)}intersectsLine(e){const t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const i=t||Wd.getNormalMatrix(e),r=this.coplanarPoint(Pa).applyMatrix4(e),a=this.normal.applyMatrix3(i).normalize();return this.constant=-r.dot(a),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}}let Xd=0;class Wi extends Hi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Xd++}),this.uuid=An(),this.name="",this.type="Material",this.blending=Zn,this.side=ji,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Il,this.blendDst=Nl,this.blendEquation=mi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ne(0,0,0),this.blendAlpha=0,this.depthFunc=Qn,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=jc,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ha,this.stencilZFail=ha,this.stencilZPass=ha,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const i=e[t];if(i===void 0){Ue(`Material: parameter '${t}' has value of undefined.`);continue}const r=this[t];if(r===void 0){Ue(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(i):r&&r.isVector2&&i&&i.isVector2||r&&r.isEuler&&i&&i.isEuler||r&&r.isVector3&&i&&i.isVector3?r.copy(i):this[t]=i}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(a=>a.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function r(a){const s=[];for(const o in a){const c=a[o];delete c.metadata,s.push(c)}return s}if(t){const a=r(e.textures),s=r(e.images);a.length>0&&(i.textures=a),s.length>0&&(i.images=s)}return i}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Ne().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(i=>new Ti().fromJSON(i))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let i=e.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new Oe().fromArray(i)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Oe().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let i=null;if(t!==null){const r=t.length;i=new Array(r);for(let a=0;a!==r;++a)i[a]=t[a].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}const bi=new X,Ca=new X,xr=new X,Mr=new X;class Zs{constructor(e=new X,t=new X(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,bi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=bi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(bi.copy(this.origin).addScaledVector(this.direction,t),bi.distanceToSquared(e))}distanceSqToSegment(e,t,i,r){Ca.copy(e).add(t).multiplyScalar(.5),xr.copy(t).sub(e).normalize(),Mr.copy(this.origin).sub(Ca);const a=e.distanceTo(t)*.5,s=-this.direction.dot(xr),o=Mr.dot(this.direction),c=-Mr.dot(xr),l=Mr.lengthSq(),d=Math.abs(1-s*s);let f,h,u,v;if(d>0)if(f=s*c-o,h=s*o-c,v=a*d,f>=0)if(h>=-v)if(h<=v){const b=1/d;f*=b,h*=b,u=f*(f+s*h+2*o)+h*(s*f+h+2*c)+l}else h=a,f=Math.max(0,-(s*h+o)),u=-f*f+h*(h+2*c)+l;else h=-a,f=Math.max(0,-(s*h+o)),u=-f*f+h*(h+2*c)+l;else h<=-v?(f=Math.max(0,-(-s*a+o)),h=f>0?-a:Math.min(Math.max(-a,-c),a),u=-f*f+h*(h+2*c)+l):h<=v?(f=0,h=Math.min(Math.max(-a,-c),a),u=h*(h+2*c)+l):(f=Math.max(0,-(s*a+o)),h=f>0?a:Math.min(Math.max(-a,-c),a),u=-f*f+h*(h+2*c)+l);else h=s>0?-a:a,f=Math.max(0,-(s*h+o)),u=-f*f+h*(h+2*c)+l;return i&&i.copy(this.origin).addScaledVector(this.direction,f),r&&r.copy(Ca).addScaledVector(xr,h),u}intersectSphere(e,t){if(e.radius<0)return null;bi.subVectors(e.center,this.origin);const i=bi.dot(this.direction),r=bi.dot(bi)-i*i,a=e.radius*e.radius;if(r>a)return null;const s=Math.sqrt(a-r),o=i-s,c=i+s;return c<0?null:o<0?this.at(c,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){const i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,r,a,s,o,c;const l=1/this.direction.x,d=1/this.direction.y,f=1/this.direction.z,h=this.origin;return l>=0?(i=(e.min.x-h.x)*l,r=(e.max.x-h.x)*l):(i=(e.max.x-h.x)*l,r=(e.min.x-h.x)*l),d>=0?(a=(e.min.y-h.y)*d,s=(e.max.y-h.y)*d):(a=(e.max.y-h.y)*d,s=(e.min.y-h.y)*d),i>s||a>r||((a>i||isNaN(i))&&(i=a),(s<r||isNaN(r))&&(r=s),f>=0?(o=(e.min.z-h.z)*f,c=(e.max.z-h.z)*f):(o=(e.max.z-h.z)*f,c=(e.min.z-h.z)*f),i>c||o>r)||((o>i||i!==i)&&(i=o),(c<r||r!==r)&&(r=c),r<0)?null:this.at(i>=0?i:r,t)}intersectsBox(e){return this.intersectBox(e,bi)!==null}intersectTriangle(e,t,i,r,a){const s=this.origin,o=this.direction,c=o.x,l=o.y,d=o.z,f=e.x-s.x,h=e.y-s.y,u=e.z-s.z,v=t.x-s.x,b=t.y-s.y,g=t.z-s.z,p=i.x-s.x,y=i.y-s.y,C=i.z-s.z,M=Math.abs(c),R=Math.abs(l),T=Math.abs(d);let m,S,D,P,L,F,U,w,N,B,z,Q;if(M>=R&&M>=T?(D=c,F=f,N=v,Q=p,c>=0?(m=l,S=d,P=h,L=u,U=b,w=g,B=y,z=C):(m=d,S=l,P=u,L=h,U=g,w=b,B=C,z=y)):R>=T?(D=l,F=h,N=b,Q=y,l>=0?(m=d,S=c,P=u,L=f,U=g,w=v,B=C,z=p):(m=c,S=d,P=f,L=u,U=v,w=g,B=p,z=C)):(D=d,F=u,N=g,Q=C,d>=0?(m=c,S=l,P=f,L=h,U=v,w=b,B=p,z=y):(m=l,S=c,P=h,L=f,U=b,w=v,B=y,z=p)),D===0)return null;const A=m/D,G=S/D,V=1/D,te=P-A*F,fe=L-G*F,H=U-A*N,ae=w-G*N,pe=B-A*Q,Me=z-G*Q,he=pe*ae-Me*H,Re=te*Me-fe*pe,Ye=H*fe-ae*te;if(r){if(he<0||Re<0||Ye<0)return null}else if((he<0||Re<0||Ye<0)&&(he>0||Re>0||Ye>0))return null;const ne=he+Re+Ye;if(ne===0)return null;const Ee=V*(he*F+Re*N+Ye*Q);return(ne>0?Ee<0:Ee>0)?null:this.at(Ee/ne,a)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class qd extends Wi{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ne(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Li,this.combine=Ds,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const Uo=new at,$i=new Zs,br=new Rn,Oo=new X,yr=new X,Tr=new X,wr=new X,La=new X,Er=new X,Bo=new X,Ar=new X;class Ct extends wt{constructor(e=new ei,t=new qd){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const r=t[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let a=0,s=r.length;a<s;a++){const o=r[a].name||String(a);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=a}}}}getVertexPosition(e,t){const i=this.geometry,r=i.attributes.position,a=i.morphAttributes.position,s=i.morphTargetsRelative;t.fromBufferAttribute(r,e);const o=this.morphTargetInfluences;if(a&&o){Er.set(0,0,0);for(let c=0,l=a.length;c<l;c++){const d=o[c],f=a[c];d!==0&&(La.fromBufferAttribute(f,e),s?Er.addScaledVector(La,d):Er.addScaledVector(La.sub(t),d))}t.add(Er)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){const i=this.geometry,r=this.material,a=this.matrixWorld;r!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),br.copy(i.boundingSphere),br.applyMatrix4(a),$i.copy(e.ray).recast(e.near),!(br.containsPoint($i.origin)===!1&&($i.intersectSphere(br,Oo)===null||$i.origin.distanceToSquared(Oo)>(e.far-e.near)**2))&&(Uo.copy(a).invert(),$i.copy(e.ray).applyMatrix4(Uo),!(i.boundingBox!==null&&$i.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,$i)))}_computeIntersections(e,t,i){let r;const a=this.geometry,s=this.material,o=a.index,c=a.attributes.position,l=a.attributes.uv,d=a.attributes.uv1,f=a.attributes.normal,h=a.groups,u=a.drawRange;if(o!==null)if(Array.isArray(s))for(let v=0,b=h.length;v<b;v++){const g=h[v],p=s[g.materialIndex],y=Math.max(g.start,u.start),C=Math.min(o.count,Math.min(g.start+g.count,u.start+u.count));for(let M=y,R=C;M<R;M+=3){const T=o.getX(M),m=o.getX(M+1),S=o.getX(M+2);r=Rr(this,p,e,i,l,d,f,T,m,S),r&&(r.faceIndex=Math.floor(M/3),r.face.materialIndex=g.materialIndex,t.push(r))}}else{const v=Math.max(0,u.start),b=Math.min(o.count,u.start+u.count);for(let g=v,p=b;g<p;g+=3){const y=o.getX(g),C=o.getX(g+1),M=o.getX(g+2);r=Rr(this,s,e,i,l,d,f,y,C,M),r&&(r.faceIndex=Math.floor(g/3),t.push(r))}}else if(c!==void 0)if(Array.isArray(s))for(let v=0,b=h.length;v<b;v++){const g=h[v],p=s[g.materialIndex],y=Math.max(g.start,u.start),C=Math.min(c.count,Math.min(g.start+g.count,u.start+u.count));for(let M=y,R=C;M<R;M+=3){const T=M,m=M+1,S=M+2;r=Rr(this,p,e,i,l,d,f,T,m,S),r&&(r.faceIndex=Math.floor(M/3),r.face.materialIndex=g.materialIndex,t.push(r))}}else{const v=Math.max(0,u.start),b=Math.min(c.count,u.start+u.count);for(let g=v,p=b;g<p;g+=3){const y=g,C=g+1,M=g+2;r=Rr(this,s,e,i,l,d,f,y,C,M),r&&(r.faceIndex=Math.floor(g/3),t.push(r))}}}}function Yd(n,e,t,i,r,a,s,o){let c;if(e.side===Vt?c=i.intersectTriangle(s,a,r,!0,o):c=i.intersectTriangle(r,a,s,e.side===ji,o),c===null)return null;Ar.copy(o),Ar.applyMatrix4(n.matrixWorld);const l=t.ray.origin.distanceTo(Ar);return l<t.near||l>t.far?null:{distance:l,point:Ar.clone(),object:n}}function Rr(n,e,t,i,r,a,s,o,c,l){n.getVertexPosition(o,yr),n.getVertexPosition(c,Tr),n.getVertexPosition(l,wr);const d=Yd(n,e,t,i,yr,Tr,wr,Bo);if(d){const f=new X;si.getBarycoord(Bo,yr,Tr,wr,f),r&&(d.uv=si.getInterpolatedAttribute(r,o,c,l,f,new Oe)),a&&(d.uv1=si.getInterpolatedAttribute(a,o,c,l,f,new Oe)),s&&(d.normal=si.getInterpolatedAttribute(s,o,c,l,f,new X),d.normal.dot(i.direction)>0&&d.normal.multiplyScalar(-1));const h={a:o,b:c,c:l,normal:new X,materialIndex:0};si.getNormal(yr,Tr,wr,h.normal),d.face=h,d.barycoord=f}return d}class wn extends Bt{constructor(e=null,t=1,i=1,r,a,s,o,c,l=yt,d=yt,f,h){super(null,s,o,c,l,d,r,a,f,h),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Bi extends zi{constructor(e,t,i,r=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}const gn=new at,Go=new at,Pr=[],ko=new rn,Kd=new at,Gn=new Ct,kn=new Rn;class $s extends Ct{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Bi(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<i;r++)this.setMatrixAt(r,Kd)}computeBoundingBox(){const e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new rn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,gn),ko.copy(e.boundingBox).applyMatrix4(gn),this.boundingBox.union(ko)}computeBoundingSphere(){const e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Rn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,gn),kn.copy(e.boundingSphere).applyMatrix4(gn),this.boundingSphere.union(kn)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){const i=t.morphTargetInfluences,r=this.morphTexture.source.data.data,a=i.length+1,s=e*a+1;for(let o=0;o<i.length;o++)i[o]=r[s+o]}raycast(e,t){const i=this.matrixWorld,r=this.count;if(Gn.geometry=this.geometry,Gn.material=this.material,Gn.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),kn.copy(this.boundingSphere),kn.applyMatrix4(i),e.ray.intersectsSphere(kn)!==!1))for(let a=0;a<r;a++){this.getMatrixAt(a,gn),Go.multiplyMatrices(i,gn),Gn.matrixWorld=Go,Gn.raycast(e,Pr);for(let s=0,o=Pr.length;s<o;s++){const c=Pr[s];c.instanceId=a,c.object=this,t.push(c)}Pr.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new Bi(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){const i=t.morphTargetInfluences,r=i.length+1;this.morphTexture===null&&(this.morphTexture=new wn(new Float32Array(r*this.count),r,this.count,Vs,Jt));const a=this.morphTexture.source.data.data;let s=0;for(let l=0;l<i.length;l++)s+=i[l];const o=this.geometry.morphTargetsRelative?1:1-s,c=r*e;return a[c]=o,a.set(i,c+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const Ji=new Rn,Zd=new Oe(.5,.5),Cr=new X;class sr{constructor(e=new Ti,t=new Ti,i=new Ti,r=new Ti,a=new Ti,s=new Ti){this.planes=[e,t,i,r,a,s]}set(e,t,i,r,a,s){const o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(i),o[3].copy(r),o[4].copy(a),o[5].copy(s),this}copy(e){const t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=ci,i=!1){const r=this.planes,a=e.elements,s=a[0],o=a[1],c=a[2],l=a[3],d=a[4],f=a[5],h=a[6],u=a[7],v=a[8],b=a[9],g=a[10],p=a[11],y=a[12],C=a[13],M=a[14],R=a[15];if(r[0].setComponents(l-s,u-d,p-v,R-y).normalize(),r[1].setComponents(l+s,u+d,p+v,R+y).normalize(),r[2].setComponents(l+o,u+f,p+b,R+C).normalize(),r[3].setComponents(l-o,u-f,p-b,R-C).normalize(),i)r[4].setComponents(c,h,g,M).normalize(),r[5].setComponents(l-c,u-h,p-g,R-M).normalize();else if(r[4].setComponents(l-c,u-h,p-g,R-M).normalize(),t===ci)r[5].setComponents(l+c,u+h,p+g,R+M).normalize();else if(t===rr)r[5].setComponents(c,h,g,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Ji.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Ji.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Ji)}intersectsSprite(e){Ji.center.set(0,0,0);const t=Zd.distanceTo(e.center);return Ji.radius=.7071067811865476+t,Ji.applyMatrix4(e.matrixWorld),this.intersectsSphere(Ji)}intersectsSphere(e){const t=this.planes,i=e.center,r=-e.radius;for(let a=0;a<6;a++)if(t[a].distanceToPoint(i)<r)return!1;return!0}intersectsBox(e){const t=this.planes;for(let i=0;i<6;i++){const r=t[i];if(Cr.x=r.normal.x>0?e.max.x:e.min.x,Cr.y=r.normal.y>0?e.max.y:e.min.y,Cr.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(Cr)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}const zo=new at;class Js{constructor(){this.coordinateSystem=ci,this._frustums=[],this._count=0}setFromArrayCamera(e){const t=e.cameras,i=this._frustums;for(let r=0;r<t.length;r++){const a=t[r];zo.multiplyMatrices(a.projectionMatrix,a.matrixWorldInverse),i[r]===void 0&&(i[r]=new sr),i[r].setFromProjectionMatrix(zo,a.coordinateSystem,a.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){const t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsObject(e))return!0;return!1}intersectsSprite(e){const t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSprite(e))return!0;return!1}intersectsSphere(e){const t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSphere(e))return!0;return!1}intersectsBox(e){const t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsBox(e))return!0;return!1}containsPoint(e){const t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;const t=this._frustums,i=e._frustums;for(let r=0;r<e._count;r++)t[r]===void 0&&(t[r]=new sr),t[r].copy(i[r]);return this._count=e._count,this}clone(){return new Js().copy(this)}}class ic extends Wi{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Ne(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}const ta=new X,ia=new X,Vo=new at,zn=new Zs,Lr=new Rn,Da=new X,Ho=new X;class $d extends wt{constructor(e=new ei,t=new ic){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,i=[0];for(let r=1,a=t.count;r<a;r++)ta.fromBufferAttribute(t,r-1),ia.fromBufferAttribute(t,r),i[r]=i[r-1],i[r]+=ta.distanceTo(ia);e.setAttribute("lineDistance",new St(i,1))}else Ue("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){const i=this.geometry,r=this.matrixWorld,a=e.params.Line.threshold,s=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Lr.copy(i.boundingSphere),Lr.applyMatrix4(r),Lr.radius+=a,e.ray.intersectsSphere(Lr)===!1)return;Vo.copy(r).invert(),zn.copy(e.ray).applyMatrix4(Vo);const o=a/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,l=this.isLineSegments?2:1,d=i.index,h=i.attributes.position;if(d!==null){const u=Math.max(0,s.start),v=Math.min(d.count,s.start+s.count);for(let b=u,g=v-1;b<g;b+=l){const p=d.getX(b),y=d.getX(b+1),C=Dr(this,e,zn,c,p,y,b);C&&t.push(C)}if(this.isLineLoop){const b=d.getX(v-1),g=d.getX(u),p=Dr(this,e,zn,c,b,g,v-1);p&&t.push(p)}}else{const u=Math.max(0,s.start),v=Math.min(h.count,s.start+s.count);for(let b=u,g=v-1;b<g;b+=l){const p=Dr(this,e,zn,c,b,b+1,b);p&&t.push(p)}if(this.isLineLoop){const b=Dr(this,e,zn,c,v-1,u,v-1);b&&t.push(b)}}}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const r=t[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let a=0,s=r.length;a<s;a++){const o=r[a].name||String(a);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=a}}}}}function Dr(n,e,t,i,r,a,s){const o=n.geometry.attributes.position;if(ta.fromBufferAttribute(o,r),ia.fromBufferAttribute(o,a),t.distanceSqToSegment(ta,ia,Da,Ho)>i)return;Da.applyMatrix4(n.matrixWorld);const l=e.ray.origin.distanceTo(Da);if(!(l<e.near||l>e.far))return{distance:l,point:Ho.clone().applyMatrix4(n.matrixWorld),index:s,face:null,faceIndex:null,barycoord:null,object:n}}const Wo=new X,Xo=new X;class Jd extends $d{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,i=[];for(let r=0,a=t.count;r<a;r+=2)Wo.fromBufferAttribute(t,r),Xo.fromBufferAttribute(t,r+1),i[r]=r===0?0:i[r-1],i[r+1]=i[r]+Wo.distanceTo(Xo);e.setAttribute("lineDistance",new St(i,1))}else Ue("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class nc extends Bt{constructor(e=[],t=Tn,i,r,a,s,o,c,l,d){super(e,t,i,r,a,s,o,c,l,d),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class jd extends Bt{constructor(e,t,i,r,a,s,o,c,l){super(e,t,i,r,a,s,o,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}}class nn extends Bt{constructor(e,t,i=gi,r,a,s,o=yt,c=yt,l,d=Vi,f=1){if(d!==Vi&&d!==Ri)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const h={width:e,height:t,depth:f};super(h,r,a,s,o,c,d,i,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Ks(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}}class rc extends nn{constructor(e,t=gi,i=Tn,r,a,s=yt,o=yt,c,l=Vi){const d={width:e,height:e,depth:1},f=[d,d,d,d,d,d];super(e,e,t,i,r,a,s,o,c,l),this.image=f,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}}class ac extends Bt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class Pn extends ei{constructor(e=1,t=1,i=1,r=1,a=1,s=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:r,heightSegments:a,depthSegments:s};const o=this;r=Math.floor(r),a=Math.floor(a),s=Math.floor(s);const c=[],l=[],d=[],f=[];let h=0,u=0;v("z","y","x",-1,-1,i,t,e,s,a,0),v("z","y","x",1,-1,i,t,-e,s,a,1),v("x","z","y",1,1,e,i,t,r,s,2),v("x","z","y",1,-1,e,i,-t,r,s,3),v("x","y","z",1,-1,e,t,i,r,a,4),v("x","y","z",-1,-1,e,t,-i,r,a,5),this.setIndex(c),this.setAttribute("position",new St(l,3)),this.setAttribute("normal",new St(d,3)),this.setAttribute("uv",new St(f,2));function v(b,g,p,y,C,M,R,T,m,S,D){const P=M/m,L=R/S,F=M/2,U=R/2,w=T/2,N=m+1,B=S+1;let z=0,Q=0;const A=new X;for(let G=0;G<B;G++){const V=G*L-U;for(let te=0;te<N;te++){const fe=te*P-F;A[b]=fe*y,A[g]=V*C,A[p]=w,l.push(A.x,A.y,A.z),A[b]=0,A[g]=0,A[p]=T>0?1:-1,d.push(A.x,A.y,A.z),f.push(te/m),f.push(1-G/S),z+=1}}for(let G=0;G<S;G++)for(let V=0;V<m;V++){const te=h+V+N*G,fe=h+V+N*(G+1),H=h+(V+1)+N*(G+1),ae=h+(V+1)+N*G;c.push(te,fe,ae),c.push(fe,H,ae),Q+=6}o.addGroup(u,Q,D),u+=Q,h+=z}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Pn(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}class js extends ei{constructor(e=1,t=32,i=0,r=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:i,thetaLength:r},t=Math.max(3,t);const a=[],s=[],o=[],c=[],l=new X,d=new Oe;s.push(0,0,0),o.push(0,0,1),c.push(.5,.5);for(let f=0,h=3;f<=t;f++,h+=3){const u=i+f/t*r;l.x=e*Math.cos(u),l.y=e*Math.sin(u),s.push(l.x,l.y,l.z),o.push(0,0,1),d.x=(s[h]/e+1)/2,d.y=(s[h+1]/e+1)/2,c.push(d.x,d.y)}for(let f=1;f<=t;f++)a.push(f,f+1,0);this.setIndex(a),this.setAttribute("position",new St(s,3)),this.setAttribute("normal",new St(o,3)),this.setAttribute("uv",new St(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new js(e.radius,e.segments,e.thetaStart,e.thetaLength)}}class aa extends ei{constructor(e=1,t=1,i=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:r};const a=e/2,s=t/2,o=Math.floor(i),c=Math.floor(r),l=o+1,d=c+1,f=e/o,h=t/c,u=[],v=[],b=[],g=[];for(let p=0;p<d;p++){const y=p*h-s;for(let C=0;C<l;C++){const M=C*f-a;v.push(M,-y,0),b.push(0,0,1),g.push(C/o),g.push(1-p/c)}}for(let p=0;p<c;p++)for(let y=0;y<o;y++){const C=y+l*p,M=y+l*(p+1),R=y+1+l*(p+1),T=y+1+l*p;u.push(C,M,T),u.push(M,R,T)}this.setIndex(u),this.setAttribute("position",new St(v,3)),this.setAttribute("normal",new St(b,3)),this.setAttribute("uv",new St(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new aa(e.width,e.height,e.widthSegments,e.heightSegments)}}function En(n){const e={};for(const t in n){e[t]={};for(const i in n[t]){const r=n[t][i];if(qo(r))r.isRenderTargetTexture?(Ue("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=r.clone();else if(Array.isArray(r))if(qo(r[0])){const a=[];for(let s=0,o=r.length;s<o;s++)a[s]=r[s].clone();e[t][i]=a}else e[t][i]=r.slice();else e[t][i]=r}}return e}function kt(n){const e={};for(let t=0;t<n.length;t++){const i=En(n[t]);for(const r in i)e[r]=i[r]}return e}function qo(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function Qd(n){const e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function sc(n){const e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:tt.workingColorSpace}const ki={clone:En,merge:kt};var eh=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,th=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Yt extends Wi{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=eh,this.fragmentShader=th,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=En(e.uniforms),this.uniformsGroups=Qd(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const r in this.uniforms){const s=this.uniforms[r].value;s&&s.isTexture?t.uniforms[r]={type:"t",value:s.toJSON(e).uuid}:s&&s.isColor?t.uniforms[r]={type:"c",value:s.getHex()}:s&&s.isVector2?t.uniforms[r]={type:"v2",value:s.toArray()}:s&&s.isVector3?t.uniforms[r]={type:"v3",value:s.toArray()}:s&&s.isVector4?t.uniforms[r]={type:"v4",value:s.toArray()}:s&&s.isMatrix3?t.uniforms[r]={type:"m3",value:s.toArray()}:s&&s.isMatrix4?t.uniforms[r]={type:"m4",value:s.toArray()}:t.uniforms[r]={value:s}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const i={};for(const r in this.extensions)this.extensions[r]===!0&&(i[r]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(const i in e.uniforms){const r=e.uniforms[i];switch(this.uniforms[i]={},r.type){case"t":this.uniforms[i].value=t[r.value]||null;break;case"c":this.uniforms[i].value=new Ne().setHex(r.value);break;case"v2":this.uniforms[i].value=new Oe().fromArray(r.value);break;case"v3":this.uniforms[i].value=new X().fromArray(r.value);break;case"v4":this.uniforms[i].value=new _t().fromArray(r.value);break;case"m3":this.uniforms[i].value=new Xe().fromArray(r.value);break;case"m4":this.uniforms[i].value=new at().fromArray(r.value);break;default:this.uniforms[i].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(const i in e.extensions)this.extensions[i]=e.extensions[i];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}}class oc extends Yt{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class na extends Wi{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ne(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ne(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ir,this.normalScale=new Oe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Li,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class ih extends na{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Oe(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Je(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new Ne(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Ne(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Ne(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return bn('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){bn('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}}class nh extends Wi{constructor(e){super(),this.isMeshNormalMaterial=!0,this.type="MeshNormalMaterial",this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ir,this.normalScale=new Oe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.flatShading=!1,this.setValues(e)}copy(e){return super.copy(e),this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.flatShading=e.flatShading,this}}class rh extends Wi{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Ne(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ne(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ir,this.normalScale=new Oe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Li,this.combine=Ds,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class ah extends Wi{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=$c,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class sh extends Wi{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}const Yo={enabled:!1,files:{},add:function(n,e){this.enabled!==!1&&(Ko(n)||(this.files[n]=e))},get:function(n){if(this.enabled!==!1&&!Ko(n))return this.files[n]},remove:function(n){delete this.files[n]},clear:function(){this.files={}}};function Ko(n){try{const e=n.slice(n.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}class oh{constructor(e,t,i){const r=this;let a=!1,s=0,o=0,c;const l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this._abortController=null,this.itemStart=function(d){o++,a===!1&&r.onStart!==void 0&&r.onStart(d,s,o),a=!0},this.itemEnd=function(d){s++,r.onProgress!==void 0&&r.onProgress(d,s,o),s===o&&(a=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(d){r.onError!==void 0&&r.onError(d)},this.resolveURL=function(d){return d=d.normalize("NFC"),c?c(d):d},this.setURLModifier=function(d){return c=d,this},this.addHandler=function(d,f){return l.push(d,f),this},this.removeHandler=function(d){const f=l.indexOf(d);return f!==-1&&l.splice(f,2),this},this.getHandler=function(d){for(let f=0,h=l.length;f<h;f+=2){const u=l[f],v=l[f+1];if(u.global&&(u.lastIndex=0),u.test(d))return v}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}}const lh=new oh;class Qs{constructor(e){this.manager=e!==void 0?e:lh,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){const i=this;return new Promise(function(r,a){i.load(e,r,t,a)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}}Qs.DEFAULT_MATERIAL_NAME="__DEFAULT";const yi={};class ch extends Error{constructor(e,t){super(e),this.response=t}}class dh extends Qs{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,i,r){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const a=Yo.get(`file:${e}`);if(a!==void 0){this.manager.itemStart(e),setTimeout(()=>{t&&t(a),this.manager.itemEnd(e)},0);return}if(yi[e]!==void 0){yi[e].push({onLoad:t,onProgress:i,onError:r});return}yi[e]=[],yi[e].push({onLoad:t,onProgress:i,onError:r});const s=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",priority:this.priority,cache:this.cache,signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),o=this.mimeType,c=this.responseType;fetch(s).then(l=>{if(l.status===200||l.status===0){if(l.status===0&&Ue("FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||l.body===void 0||l.body.getReader===void 0)return l;const d=yi[e],f=l.body.getReader(),h=l.headers.get("X-File-Size")||l.headers.get("Content-Length"),u=h?parseInt(h):0,v=u!==0;let b=0;const g=new ReadableStream({start(p){y();function y(){f.read().then(({done:C,value:M})=>{if(C)p.close();else{b+=M.byteLength;const R=new ProgressEvent("progress",{lengthComputable:v,loaded:b,total:u});for(let T=0,m=d.length;T<m;T++){const S=d[T];S.onProgress&&S.onProgress(R)}p.enqueue(M),y()}},C=>{p.error(C)})}}});return new Response(g)}else throw new ch(`fetch for "${l.url}" responded with ${l.status}: ${l.statusText}`,l)}).then(l=>{switch(c){case"arraybuffer":return l.arrayBuffer();case"blob":return l.blob();case"document":return l.text().then(d=>new DOMParser().parseFromString(d,o));case"json":return l.json();default:if(o==="")return l.text();{const f=/charset="?([^;"\s]*)"?/i.exec(o),h=f&&f[1]?f[1].toLowerCase():void 0,u=new TextDecoder(h);return l.arrayBuffer().then(v=>u.decode(v))}}}).then(l=>{Yo.add(`file:${e}`,l);const d=yi[e];delete yi[e];for(let f=0,h=d.length;f<h;f++){const u=d[f];u.onLoad&&u.onLoad(l)}}).catch(l=>{const d=yi[e];if(d===void 0)throw this.manager.itemError(e),l;delete yi[e];for(let f=0,h=d.length;f<h;f++){const u=d[f];u.onError&&u.onError(l)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}}class hh extends Qs{constructor(e){super(e)}load(e,t,i,r){const a=this,s=new wn,o=new dh(this.manager);return o.setPriority(this.priority),o.setCache(this.cache),o.setResponseType("arraybuffer"),o.setRequestHeader(this.requestHeader),o.setPath(this.path),o.setWithCredentials(a.withCredentials),o.load(e,function(c){let l;try{l=a.parse(c)}catch(d){r!==void 0?r(d):rt(d);return}a._applyTexData(s,l),t&&t(s,l)},i,r),s}createDataTexture(e){const t=new wn;return this._applyTexData(t,this.parse(e)),t}_applyTexData(e,t){t.image!==void 0?e.image=t.image:t.data!==void 0&&(e.image.width=t.width,e.image.height=t.height,e.image.data=t.data),e.wrapS=t.wrapS!==void 0?t.wrapS:oi,e.wrapT=t.wrapT!==void 0?t.wrapT:oi,e.magFilter=t.magFilter!==void 0?t.magFilter:Tt,e.minFilter=t.minFilter!==void 0?t.minFilter:Tt,e.anisotropy=t.anisotropy!==void 0?t.anisotropy:1,t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.mipmaps!==void 0&&(e.mipmaps=t.mipmaps,e.minFilter=Ai),t.mipmapCount===1&&(e.minFilter=Tt),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),e.needsUpdate=!0}}class eo extends wt{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ne(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}}class uh extends eo{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(wt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ne(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){const t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}}const Fa=new at,Zo=new X,$o=new X;class lc{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Oe(512,512),this.mapType=qt,this.map=null,this.mapPass=null,this.matrix=new at,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new sr,this._frameExtents=new Oe(1,1),this._viewportCount=1,this._viewports=[new _t(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera;Zo.setFromMatrixPosition(e.matrixWorld),t.position.copy(Zo),$o.setFromMatrixPosition(e.target.matrixWorld),t.lookAt($o),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,i,r){Fa.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),i.setFromProjectionMatrix(Fa,e.coordinateSystem,e.reversedDepth);const a=this._frameExtents,s=r?r.z/a.x:1,o=r?r.w/a.y:1,c=r?r.x/a.x:0,l=r?r.y/a.y:0;e.coordinateSystem===rr||e.reversedDepth?t.set(.5*s,0,0,.5*s+c,0,.5*o,0,.5*o+l,0,0,1,0,0,0,0,1):t.set(.5*s,0,0,.5*s+c,0,.5*o,0,.5*o+l,0,0,.5,.5,0,0,0,1),t.multiply(Fa)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}const Fr=new X,Ir=new di,hi=new X;class cc extends wt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new at,this.projectionMatrix=new at,this.projectionMatrixInverse=new at,this.coordinateSystem=ci,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Fr,Ir,hi),hi.x===1&&hi.y===1&&hi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Fr,Ir,hi.set(1,1,1)).invert()}updateWorldMatrix(e,t,i=!1){super.updateWorldMatrix(e,t,i),this.matrixWorld.decompose(Fr,Ir,hi),hi.x===1&&hi.y===1&&hi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Fr,Ir,hi.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}}const Oi=new X,Jo=new Oe,jo=new Oe;class Qt extends cc{constructor(e=50,t=1,i=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=ar*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan($n*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return ar*2*Math.atan(Math.tan($n*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){Oi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Oi.x,Oi.y).multiplyScalar(-e/Oi.z),Oi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Oi.x,Oi.y).multiplyScalar(-e/Oi.z)}getViewSize(e,t){return this.getViewBounds(e,Jo,jo),t.subVectors(jo,Jo)}setViewOffset(e,t,i,r,a,s){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=a,this.view.height=s,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan($n*.5*this.fov)/this.zoom,i=2*t,r=this.aspect*i,a=-.5*r;const s=this.view;if(this.view!==null&&this.view.enabled){const c=s.fullWidth,l=s.fullHeight;a+=s.offsetX*r/c,t-=s.offsetY*i/l,r*=s.width/c,i*=s.height/l}const o=this.filmOffset;o!==0&&(a+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(a,a+r,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}class fh extends lc{constructor(){super(new Qt(90,1,.5,500)),this.isPointLightShadow=!0}}class ph extends eo{constructor(e,t,i=0,r=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=r,this.shadow=new fh}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}}class to extends cc{constructor(e=-1,t=1,i=1,r=-1,a=.1,s=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=r,this.near=a,this.far=s,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,r,a,s){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=a,this.view.height=s,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,r=(this.top+this.bottom)/2;let a=i-e,s=i+e,o=r+t,c=r-t;if(this.view!==null&&this.view.enabled){const l=(this.right-this.left)/this.view.fullWidth/this.zoom,d=(this.top-this.bottom)/this.view.fullHeight/this.zoom;a+=l*this.view.offsetX,s=a+l*this.view.width,o-=d*this.view.offsetY,c=o-d*this.view.height}this.projectionMatrix.makeOrthographic(a,s,o,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}class mh extends lc{constructor(){super(new to(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Ia extends eo{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(wt.DEFAULT_UP),this.updateMatrix(),this.target=new wt,this.shadow=new mh}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}}const vn=-90,_n=1;class Ps extends wt{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const r=new Qt(vn,_n,e,t);r.layers=this.layers,this.add(r);const a=new Qt(vn,_n,e,t);a.layers=this.layers,this.add(a);const s=new Qt(vn,_n,e,t);s.layers=this.layers,this.add(s);const o=new Qt(vn,_n,e,t);o.layers=this.layers,this.add(o);const c=new Qt(vn,_n,e,t);c.layers=this.layers,this.add(c);const l=new Qt(vn,_n,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[i,r,a,s,o,c]=t;for(const l of t)this.remove(l);if(e===ci)i.up.set(0,1,0),i.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),a.up.set(0,0,-1),a.lookAt(0,1,0),s.up.set(0,0,1),s.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===rr)i.up.set(0,-1,0),i.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),a.up.set(0,0,1),a.lookAt(0,1,0),s.up.set(0,0,-1),s.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[a,s,o,c,l,d]=this.children,f=e.getRenderTarget(),h=e.getActiveCubeFace(),u=e.getActiveMipmapLevel(),v=e.xr.enabled;e.xr.enabled=!1;const b=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let g=!1;e.isWebGLRenderer===!0?g=e.state.buffers.depth.getReversed():g=e.reversedDepthBuffer,e.setRenderTarget(i,0,r),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(i,1,r),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(i,2,r),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(i,3,r),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),e.setRenderTarget(i,4,r),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),i.texture.mipmapsAutoUpdate=b,e.setRenderTarget(i,5,r),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,d),e.setRenderTarget(f,h,u),e.xr.enabled=v,i.texture.needsPMREMUpdate=!0}}class gh extends Qt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}}class vh{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(e){this._document=e,e.hidden!==void 0&&(this._pageVisibilityHandler=_h.bind(this),e.addEventListener("visibilitychange",this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener("visibilitychange",this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(e){return this._timescale=e,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(e){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(e!==void 0?e:performance.now())-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}}function _h(){this._document.hidden===!1&&this.reset()}class Qo{constructor(e=1,t=0,i=0){this.radius=e,this.phi=t,this.theta=i}set(e,t,i){return this.radius=e,this.phi=t,this.theta=i,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=Je(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,i){return this.radius=Math.sqrt(e*e+t*t+i*i),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,i),this.phi=Math.acos(Je(t/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}}class Sh extends Jd{constructor(e=10,t=10,i=4473924,r=8947848){i=new Ne(i),r=new Ne(r);const a=t/2,s=e/t,o=e/2,c=[],l=[];for(let h=0,u=0,v=-o;h<=t;h++,v+=s){c.push(-o,0,v,o,0,v),c.push(v,0,-o,v,0,o);const b=h===a?i:r;b.toArray(l,u),u+=3,b.toArray(l,u),u+=3,b.toArray(l,u),u+=3,b.toArray(l,u),u+=3}const d=new ei;d.setAttribute("position",new St(c,3)),d.setAttribute("color",new St(l,3));const f=new ic({vertexColors:!0,toneMapped:!1});super(d,f),this.type="GridHelper"}dispose(){super.dispose(),this.geometry.dispose(),this.material.dispose()}}class xh extends Hi{constructor(e,t=null){super(),this.object=e,this.domElement=t,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(e){this.domElement!==null&&this.disconnect(),this.domElement=e}disconnect(){}dispose(){}update(){}}function el(n,e,t,i){const r=Mh(i);switch(t){case zl:return n*e;case Vs:return n*e/r.components*r.byteLength;case Hs:return n*e/r.components*r.byteLength;case tn:return n*e*2/r.components*r.byteLength;case Ws:return n*e*2/r.components*r.byteLength;case Vl:return n*e*3/r.components*r.byteLength;case li:return n*e*4/r.components*r.byteLength;case Xs:return n*e*4/r.components*r.byteLength;case Hr:case Wr:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Xr:case qr:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case es:case is:return Math.max(n,16)*Math.max(e,8)/4;case Qa:case ts:return Math.max(n,8)*Math.max(e,8)/2;case ns:case rs:case ss:case os:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case as:case Jr:case ls:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case cs:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case ds:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case hs:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case us:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case fs:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case ps:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case ms:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case gs:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case vs:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case _s:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case Ss:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case xs:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case Ms:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case bs:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case ys:case Ts:case ws:return Math.ceil(n/4)*Math.ceil(e/4)*16;case Es:case As:return Math.ceil(n/4)*Math.ceil(e/4)*8;case jr:case Rs:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Mh(n){switch(n){case qt:case Ol:return{byteLength:1,components:1};case tr:case Bl:case Dt:return{byteLength:2,components:1};case ks:case zs:return{byteLength:2,components:4};case gi:case Gs:case Jt:return{byteLength:4,components:1};case Gl:case kl:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Ls}}));typeof window<"u"&&(window.__THREE__?Ue("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Ls);/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function dc(){let n=null,e=!1,t=null,i=null;function r(a,s){i=n.requestAnimationFrame(r),t(a,s)}return{start:function(){e!==!0&&t!==null&&n!==null&&(i=n.requestAnimationFrame(r),e=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(a){t=a},setContext:function(a){n=a}}}function bh(n){const e=new WeakMap;function t(o,c){const l=o.array,d=o.usage,f=l.byteLength,h=n.createBuffer();n.bindBuffer(c,h),n.bufferData(c,l,d),o.onUploadCallback();let u;if(l instanceof Float32Array)u=n.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)u=n.HALF_FLOAT;else if(l instanceof Uint16Array)o.isFloat16BufferAttribute?u=n.HALF_FLOAT:u=n.UNSIGNED_SHORT;else if(l instanceof Int16Array)u=n.SHORT;else if(l instanceof Uint32Array)u=n.UNSIGNED_INT;else if(l instanceof Int32Array)u=n.INT;else if(l instanceof Int8Array)u=n.BYTE;else if(l instanceof Uint8Array)u=n.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)u=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:h,type:u,bytesPerElement:l.BYTES_PER_ELEMENT,version:o.version,size:f}}function i(o,c,l){const d=c.array,f=c.updateRanges;if(n.bindBuffer(l,o),f.length===0)n.bufferSubData(l,0,d);else{f.sort((u,v)=>u.start-v.start);let h=0;for(let u=1;u<f.length;u++){const v=f[h],b=f[u];b.start<=v.start+v.count+1?v.count=Math.max(v.count,b.start+b.count-v.start):(++h,f[h]=b)}f.length=h+1;for(let u=0,v=f.length;u<v;u++){const b=f[u];n.bufferSubData(l,b.start*d.BYTES_PER_ELEMENT,d,b.start,b.count)}c.clearUpdateRanges()}c.onUploadCallback()}function r(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function a(o){o.isInterleavedBufferAttribute&&(o=o.data);const c=e.get(o);c&&(n.deleteBuffer(c.buffer),e.delete(o))}function s(o,c){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const d=e.get(o);(!d||d.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const l=e.get(o);if(l===void 0)e.set(o,t(o,c));else if(l.version<o.version){if(l.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(l.buffer,o,c),l.version=o.version}}return{get:r,remove:a,update:s}}var yh=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Th=`#ifdef USE_ALPHAHASH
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
#endif`,wh=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Eh=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Ah=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Rh=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Ph=`#ifdef USE_AOMAP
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
#endif`,Ch=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Lh=`#ifdef USE_BATCHING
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
#endif`,Dh=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Fh=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Ih=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Nh=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Uh=`#ifdef USE_IRIDESCENCE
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
#endif`,Oh=`#ifdef USE_BUMPMAP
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
#endif`,Bh=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Gh=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,kh=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,zh=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Vh=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Hh=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Wh=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Xh=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,qh=`#define PI 3.141592653589793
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
} // validated`,Yh=`vec3 transformedNormal = objectNormal;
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
#endif`,Kh=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Zh=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,$h=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Jh=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,jh="gl_FragColor = linearToOutputTexel( gl_FragColor );",Qh=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,eu=`#ifdef USE_ENVMAP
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
#endif`,tu=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,iu=`#ifdef USE_ENVMAP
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
#endif`,nu=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,ru=`#ifdef USE_ENVMAP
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
#endif`,au=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,su=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,ou=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,lu=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,cu=`#ifdef USE_GRADIENTMAP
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
}`,du=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,hu=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,uu=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,fu=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,pu=`#ifdef USE_ENVMAP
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
#endif`,mu=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,gu=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,vu=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,_u=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Su=`PhysicalMaterial material;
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
#endif`,xu=`uniform sampler2D dfgLUT;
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
}`,Mu=`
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
#endif`,bu=`#if defined( RE_IndirectDiffuse )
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
#endif`,yu=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Tu=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,wu=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Eu=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Au=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Ru=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Pu=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Cu=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Lu=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Du=`#if defined( USE_POINTS_UV )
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
#endif`,Fu=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Iu=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Nu=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Uu=`#if defined( USE_MORPHCOLORS )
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
#endif`,Ou=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Bu=`#ifdef USE_MORPHTARGETS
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
#endif`,Gu=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,ku=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,zu=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Vu=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Hu=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Wu=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Xu=`#ifdef USE_NORMALMAP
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
#endif`,qu=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Yu=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Ku=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Zu=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,$u=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Ju=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,ju=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Qu=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,ef=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,tf=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,nf=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,rf=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,af=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,sf=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,of=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,lf=`float getShadowMask() {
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
}`,cf=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,df=`#ifdef USE_SKINNING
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
#endif`,hf=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,uf=`#ifdef USE_SKINNING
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
#endif`,ff=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,pf=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,mf=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,gf=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,vf=`#ifdef USE_TRANSMISSION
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
#endif`,_f=`#ifdef USE_TRANSMISSION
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
#endif`,Sf=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,xf=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Mf=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,bf=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const yf=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Tf=`uniform sampler2D t2D;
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
}`,wf=`varying vec3 vWorldDirection;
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
}`,Af=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Rf=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Pf=`#include <common>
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
}`,Cf=`#if DEPTH_PACKING == 3200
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
}`,Lf=`#define DISTANCE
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
}`,Df=`#define DISTANCE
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
}`,Ff=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,If=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Nf=`uniform float scale;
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
}`,Uf=`uniform vec3 diffuse;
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
}`,Of=`#include <common>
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
}`,Bf=`uniform vec3 diffuse;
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
}`,Gf=`#define LAMBERT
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
}`,kf=`#define LAMBERT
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
}`,zf=`#define MATCAP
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
}`,Vf=`#define MATCAP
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
}`,Hf=`#define NORMAL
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
}`,Wf=`#define NORMAL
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
}`,Xf=`#define PHONG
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
}`,qf=`#define PHONG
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
}`,Yf=`#define STANDARD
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
}`,Kf=`#define STANDARD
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
}`,Zf=`#define TOON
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
}`,$f=`#define TOON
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
}`,Jf=`uniform float size;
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
}`,jf=`uniform vec3 diffuse;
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
}`,Qf=`#include <common>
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
}`,ep=`uniform vec3 color;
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
}`,tp=`uniform float rotation;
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
}`,ip=`uniform vec3 diffuse;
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
}`,$e={alphahash_fragment:yh,alphahash_pars_fragment:Th,alphamap_fragment:wh,alphamap_pars_fragment:Eh,alphatest_fragment:Ah,alphatest_pars_fragment:Rh,aomap_fragment:Ph,aomap_pars_fragment:Ch,batching_pars_vertex:Lh,batching_vertex:Dh,begin_vertex:Fh,beginnormal_vertex:Ih,bsdfs:Nh,iridescence_fragment:Uh,bumpmap_pars_fragment:Oh,clipping_planes_fragment:Bh,clipping_planes_pars_fragment:Gh,clipping_planes_pars_vertex:kh,clipping_planes_vertex:zh,color_fragment:Vh,color_pars_fragment:Hh,color_pars_vertex:Wh,color_vertex:Xh,common:qh,defaultnormal_vertex:Yh,displacementmap_pars_vertex:Kh,displacementmap_vertex:Zh,emissivemap_fragment:$h,emissivemap_pars_fragment:Jh,colorspace_fragment:jh,colorspace_pars_fragment:Qh,envmap_fragment:eu,envmap_common_pars_fragment:tu,envmap_pars_fragment:iu,envmap_pars_vertex:nu,envmap_physical_pars_fragment:pu,envmap_vertex:ru,fog_vertex:au,fog_pars_vertex:su,fog_fragment:ou,fog_pars_fragment:lu,gradientmap_pars_fragment:cu,lightmap_pars_fragment:du,lights_lambert_fragment:hu,lights_lambert_pars_fragment:uu,lights_pars_begin:fu,lights_toon_fragment:mu,lights_toon_pars_fragment:gu,lights_phong_fragment:vu,lights_phong_pars_fragment:_u,lights_physical_fragment:Su,lights_physical_pars_fragment:xu,lights_fragment_begin:Mu,lights_fragment_maps:bu,lights_fragment_end:yu,lightprobes_pars_fragment:Tu,logdepthbuf_fragment:wu,logdepthbuf_pars_fragment:Eu,logdepthbuf_pars_vertex:Au,logdepthbuf_vertex:Ru,map_fragment:Pu,map_pars_fragment:Cu,map_particle_fragment:Lu,map_particle_pars_fragment:Du,metalnessmap_fragment:Fu,metalnessmap_pars_fragment:Iu,morphinstance_vertex:Nu,morphcolor_vertex:Uu,morphnormal_vertex:Ou,morphtarget_pars_vertex:Bu,morphtarget_vertex:Gu,normal_fragment_begin:ku,normal_fragment_maps:zu,normal_pars_fragment:Vu,normal_pars_vertex:Hu,normal_vertex:Wu,normalmap_pars_fragment:Xu,clearcoat_normal_fragment_begin:qu,clearcoat_normal_fragment_maps:Yu,clearcoat_pars_fragment:Ku,iridescence_pars_fragment:Zu,opaque_fragment:$u,packing:Ju,premultiplied_alpha_fragment:ju,project_vertex:Qu,dithering_fragment:ef,dithering_pars_fragment:tf,roughnessmap_fragment:nf,roughnessmap_pars_fragment:rf,shadowmap_pars_fragment:af,shadowmap_pars_vertex:sf,shadowmap_vertex:of,shadowmask_pars_fragment:lf,skinbase_vertex:cf,skinning_pars_vertex:df,skinning_vertex:hf,skinnormal_vertex:uf,specularmap_fragment:ff,specularmap_pars_fragment:pf,tonemapping_fragment:mf,tonemapping_pars_fragment:gf,transmission_fragment:vf,transmission_pars_fragment:_f,uv_pars_fragment:Sf,uv_pars_vertex:xf,uv_vertex:Mf,worldpos_vertex:bf,background_vert:yf,background_frag:Tf,backgroundCube_vert:wf,backgroundCube_frag:Ef,cube_vert:Af,cube_frag:Rf,depth_vert:Pf,depth_frag:Cf,distance_vert:Lf,distance_frag:Df,equirect_vert:Ff,equirect_frag:If,linedashed_vert:Nf,linedashed_frag:Uf,meshbasic_vert:Of,meshbasic_frag:Bf,meshlambert_vert:Gf,meshlambert_frag:kf,meshmatcap_vert:zf,meshmatcap_frag:Vf,meshnormal_vert:Hf,meshnormal_frag:Wf,meshphong_vert:Xf,meshphong_frag:qf,meshphysical_vert:Yf,meshphysical_frag:Kf,meshtoon_vert:Zf,meshtoon_frag:$f,points_vert:Jf,points_frag:jf,shadow_vert:Qf,shadow_frag:ep,sprite_vert:tp,sprite_frag:ip},ye={common:{diffuse:{value:new Ne(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Xe},alphaMap:{value:null},alphaMapTransform:{value:new Xe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Xe}},envmap:{envMap:{value:null},envMapRotation:{value:new Xe},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Xe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Xe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Xe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Xe},normalScale:{value:new Oe(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Xe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Xe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Xe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Xe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ne(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Ne(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Xe},alphaTest:{value:0},uvTransform:{value:new Xe}},sprite:{diffuse:{value:new Ne(16777215)},opacity:{value:1},center:{value:new Oe(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Xe},alphaMap:{value:null},alphaMapTransform:{value:new Xe},alphaTest:{value:0}}},pi={basic:{uniforms:kt([ye.common,ye.specularmap,ye.envmap,ye.aomap,ye.lightmap,ye.fog]),vertexShader:$e.meshbasic_vert,fragmentShader:$e.meshbasic_frag},lambert:{uniforms:kt([ye.common,ye.specularmap,ye.envmap,ye.aomap,ye.lightmap,ye.emissivemap,ye.bumpmap,ye.normalmap,ye.displacementmap,ye.fog,ye.lights,{emissive:{value:new Ne(0)},envMapIntensity:{value:1}}]),vertexShader:$e.meshlambert_vert,fragmentShader:$e.meshlambert_frag},phong:{uniforms:kt([ye.common,ye.specularmap,ye.envmap,ye.aomap,ye.lightmap,ye.emissivemap,ye.bumpmap,ye.normalmap,ye.displacementmap,ye.fog,ye.lights,{emissive:{value:new Ne(0)},specular:{value:new Ne(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:$e.meshphong_vert,fragmentShader:$e.meshphong_frag},standard:{uniforms:kt([ye.common,ye.envmap,ye.aomap,ye.lightmap,ye.emissivemap,ye.bumpmap,ye.normalmap,ye.displacementmap,ye.roughnessmap,ye.metalnessmap,ye.fog,ye.lights,{emissive:{value:new Ne(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:$e.meshphysical_vert,fragmentShader:$e.meshphysical_frag},toon:{uniforms:kt([ye.common,ye.aomap,ye.lightmap,ye.emissivemap,ye.bumpmap,ye.normalmap,ye.displacementmap,ye.gradientmap,ye.fog,ye.lights,{emissive:{value:new Ne(0)}}]),vertexShader:$e.meshtoon_vert,fragmentShader:$e.meshtoon_frag},matcap:{uniforms:kt([ye.common,ye.bumpmap,ye.normalmap,ye.displacementmap,ye.fog,{matcap:{value:null}}]),vertexShader:$e.meshmatcap_vert,fragmentShader:$e.meshmatcap_frag},points:{uniforms:kt([ye.points,ye.fog]),vertexShader:$e.points_vert,fragmentShader:$e.points_frag},dashed:{uniforms:kt([ye.common,ye.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:$e.linedashed_vert,fragmentShader:$e.linedashed_frag},depth:{uniforms:kt([ye.common,ye.displacementmap]),vertexShader:$e.depth_vert,fragmentShader:$e.depth_frag},normal:{uniforms:kt([ye.common,ye.bumpmap,ye.normalmap,ye.displacementmap,{opacity:{value:1}}]),vertexShader:$e.meshnormal_vert,fragmentShader:$e.meshnormal_frag},sprite:{uniforms:kt([ye.sprite,ye.fog]),vertexShader:$e.sprite_vert,fragmentShader:$e.sprite_frag},background:{uniforms:{uvTransform:{value:new Xe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:$e.background_vert,fragmentShader:$e.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Xe}},vertexShader:$e.backgroundCube_vert,fragmentShader:$e.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:$e.cube_vert,fragmentShader:$e.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:$e.equirect_vert,fragmentShader:$e.equirect_frag},distance:{uniforms:kt([ye.common,ye.displacementmap,{referencePosition:{value:new X},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:$e.distance_vert,fragmentShader:$e.distance_frag},shadow:{uniforms:kt([ye.lights,ye.fog,{color:{value:new Ne(0)},opacity:{value:1}}]),vertexShader:$e.shadow_vert,fragmentShader:$e.shadow_frag}};pi.physical={uniforms:kt([pi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Xe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Xe},clearcoatNormalScale:{value:new Oe(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Xe},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Xe},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Xe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Xe},sheen:{value:0},sheenColor:{value:new Ne(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Xe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Xe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Xe},transmissionSamplerSize:{value:new Oe},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Xe},attenuationDistance:{value:0},attenuationColor:{value:new Ne(0)},specularColor:{value:new Ne(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Xe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Xe},anisotropyVector:{value:new Oe},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Xe}}]),vertexShader:$e.meshphysical_vert,fragmentShader:$e.meshphysical_frag};const Nr={r:0,b:0,g:0},np=new at,hc=new Xe;hc.set(-1,0,0,0,1,0,0,0,1);function rp(n,e,t,i,r,a){const s=new Ne(0);let o=r===!0?0:1,c,l,d=null,f=0,h=null;function u(y){let C=y.isScene===!0?y.background:null;if(C&&C.isTexture){const M=y.backgroundBlurriness>0;C=e.get(C,M)}return C}function v(y){let C=!1;const M=u(y);M===null?g(s,o):M&&M.isColor&&(g(M,1),C=!0);const R=n.xr.getEnvironmentBlendMode();R==="additive"?t.buffers.color.setClear(0,0,0,1,a):R==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,a),(n.autoClear||C)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function b(y,C){const M=u(C);M&&M.isCubeTexture?(l===void 0&&(l=new Ct(new Pn(1,1,1),new Yt({name:"BackgroundCubeMaterial",uniforms:En(pi.backgroundCube.uniforms),vertexShader:pi.backgroundCube.vertexShader,fragmentShader:pi.backgroundCube.fragmentShader,side:Vt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(R,T,m){this.matrixWorld.copyPosition(m.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(l)),l.material.uniforms.envMap.value=M,l.material.uniforms.backgroundBlurriness.value=C.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=C.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(np.makeRotationFromEuler(C.backgroundRotation)).transpose(),M.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(hc),l.material.toneMapped=tt.getTransfer(M.colorSpace)!==lt,(d!==M||f!==M.version||h!==n.toneMapping)&&(l.material.needsUpdate=!0,d=M,f=M.version,h=n.toneMapping),l.layers.enableAll(),y.unshift(l,l.geometry,l.material,0,0,null)):M&&M.isTexture&&(c===void 0&&(c=new Ct(new aa(2,2),new Yt({name:"BackgroundMaterial",uniforms:En(pi.background.uniforms),vertexShader:pi.background.vertexShader,fragmentShader:pi.background.fragmentShader,side:ji,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(c)),c.material.uniforms.t2D.value=M,c.material.uniforms.backgroundIntensity.value=C.backgroundIntensity,c.material.toneMapped=tt.getTransfer(M.colorSpace)!==lt,M.matrixAutoUpdate===!0&&M.updateMatrix(),c.material.uniforms.uvTransform.value.copy(M.matrix),(d!==M||f!==M.version||h!==n.toneMapping)&&(c.material.needsUpdate=!0,d=M,f=M.version,h=n.toneMapping),c.layers.enableAll(),y.unshift(c,c.geometry,c.material,0,0,null))}function g(y,C){y.getRGB(Nr,sc(n)),t.buffers.color.setClear(Nr.r,Nr.g,Nr.b,C,a)}function p(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return s},setClearColor:function(y,C=1){s.set(y),o=C,g(s,o)},getClearAlpha:function(){return o},setClearAlpha:function(y){o=y,g(s,o)},render:v,addToRenderList:b,dispose:p}}function ap(n,e){const t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},r=h(null);let a=r,s=!1;function o(L,F,U,w,N){let B=!1;const z=f(L,w,U,F);a!==z&&(a=z,l(a.object)),B=u(L,w,U,N),B&&v(L,w,U,N),N!==null&&e.update(N,n.ELEMENT_ARRAY_BUFFER),(B||s)&&(s=!1,M(L,F,U,w),N!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(N).buffer))}function c(){return n.createVertexArray()}function l(L){return n.bindVertexArray(L)}function d(L){return n.deleteVertexArray(L)}function f(L,F,U,w){const N=w.wireframe===!0;let B=i[F.id];B===void 0&&(B={},i[F.id]=B);const z=L.isInstancedMesh===!0?L.id:0;let Q=B[z];Q===void 0&&(Q={},B[z]=Q);let A=Q[U.id];A===void 0&&(A={},Q[U.id]=A);let G=A[N];return G===void 0&&(G=h(c()),A[N]=G),G}function h(L){const F=[],U=[],w=[];for(let N=0;N<t;N++)F[N]=0,U[N]=0,w[N]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:F,enabledAttributes:U,attributeDivisors:w,object:L,attributes:{},index:null}}function u(L,F,U,w){const N=a.attributes,B=F.attributes;let z=0;const Q=U.getAttributes();for(const A in Q)if(Q[A].location>=0){const V=N[A];let te=B[A];if(te===void 0&&(A==="instanceMatrix"&&L.instanceMatrix&&(te=L.instanceMatrix),A==="instanceColor"&&L.instanceColor&&(te=L.instanceColor)),V===void 0||V.attribute!==te||te&&V.data!==te.data)return!0;z++}return a.attributesNum!==z||a.index!==w}function v(L,F,U,w){const N={},B=F.attributes;let z=0;const Q=U.getAttributes();for(const A in Q)if(Q[A].location>=0){let V=B[A];V===void 0&&(A==="instanceMatrix"&&L.instanceMatrix&&(V=L.instanceMatrix),A==="instanceColor"&&L.instanceColor&&(V=L.instanceColor));const te={};te.attribute=V,V&&V.data&&(te.data=V.data),N[A]=te,z++}a.attributes=N,a.attributesNum=z,a.index=w}function b(){const L=a.newAttributes;for(let F=0,U=L.length;F<U;F++)L[F]=0}function g(L){p(L,0)}function p(L,F){const U=a.newAttributes,w=a.enabledAttributes,N=a.attributeDivisors;U[L]=1,w[L]===0&&(n.enableVertexAttribArray(L),w[L]=1),N[L]!==F&&(n.vertexAttribDivisor(L,F),N[L]=F)}function y(){const L=a.newAttributes,F=a.enabledAttributes;for(let U=0,w=F.length;U<w;U++)F[U]!==L[U]&&(n.disableVertexAttribArray(U),F[U]=0)}function C(L,F,U,w,N,B,z){z===!0?n.vertexAttribIPointer(L,F,U,N,B):n.vertexAttribPointer(L,F,U,w,N,B)}function M(L,F,U,w){b();const N=w.attributes,B=U.getAttributes(),z=F.defaultAttributeValues;for(const Q in B){const A=B[Q];if(A.location>=0){let G=N[Q];if(G===void 0&&(Q==="instanceMatrix"&&L.instanceMatrix&&(G=L.instanceMatrix),Q==="instanceColor"&&L.instanceColor&&(G=L.instanceColor)),G!==void 0){const V=G.normalized,te=G.itemSize,fe=e.get(G);if(fe===void 0)continue;const H=fe.buffer,ae=fe.type,pe=fe.bytesPerElement,Me=ae===n.INT||ae===n.UNSIGNED_INT||G.gpuType===Gs;if(G.isInterleavedBufferAttribute){const he=G.data,Re=he.isInterleavedBuffer===!0?he.stride:he.itemSize,Ye=G.offset;if(he.isInstancedInterleavedBuffer||he.isInstancedBufferAttribute){for(let ne=0;ne<A.locationSize;ne++)p(A.location+ne,he.meshPerAttribute);L.isInstancedMesh!==!0&&w._maxInstanceCount===void 0&&(w._maxInstanceCount=he.meshPerAttribute*he.count)}else for(let ne=0;ne<A.locationSize;ne++)g(A.location+ne);n.bindBuffer(n.ARRAY_BUFFER,H);for(let ne=0;ne<A.locationSize;ne++)C(A.location+ne,te/A.locationSize,ae,V,Re*pe,(Ye+te/A.locationSize*ne)*pe,Me)}else{if(G.isInstancedBufferAttribute){for(let he=0;he<A.locationSize;he++)p(A.location+he,G.meshPerAttribute);L.isInstancedMesh!==!0&&w._maxInstanceCount===void 0&&(w._maxInstanceCount=G.meshPerAttribute*G.count)}else for(let he=0;he<A.locationSize;he++)g(A.location+he);n.bindBuffer(n.ARRAY_BUFFER,H);for(let he=0;he<A.locationSize;he++)C(A.location+he,te/A.locationSize,ae,V,te*pe,te/A.locationSize*he*pe,Me)}}else if(z!==void 0){const V=z[Q];if(V!==void 0)switch(V.length){case 2:n.vertexAttrib2fv(A.location,V);break;case 3:n.vertexAttrib3fv(A.location,V);break;case 4:n.vertexAttrib4fv(A.location,V);break;default:n.vertexAttrib1fv(A.location,V)}}}}y()}function R(){D();for(const L in i){const F=i[L];for(const U in F){const w=F[U];for(const N in w){const B=w[N];for(const z in B)d(B[z].object),delete B[z];delete w[N]}}delete i[L]}}function T(L){if(i[L.id]===void 0)return;const F=i[L.id];for(const U in F){const w=F[U];for(const N in w){const B=w[N];for(const z in B)d(B[z].object),delete B[z];delete w[N]}}delete i[L.id]}function m(L){for(const F in i){const U=i[F];for(const w in U){const N=U[w];if(N[L.id]===void 0)continue;const B=N[L.id];for(const z in B)d(B[z].object),delete B[z];delete N[L.id]}}}function S(L){for(const F in i){const U=i[F],w=L.isInstancedMesh===!0?L.id:0,N=U[w];if(N!==void 0){for(const B in N){const z=N[B];for(const Q in z)d(z[Q].object),delete z[Q];delete N[B]}delete U[w],Object.keys(U).length===0&&delete i[F]}}}function D(){P(),s=!0,a!==r&&(a=r,l(a.object))}function P(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:o,reset:D,resetDefaultState:P,dispose:R,releaseStatesOfGeometry:T,releaseStatesOfObject:S,releaseStatesOfProgram:m,initAttributes:b,enableAttribute:g,disableUnusedAttributes:y}}function sp(n,e,t){let i;function r(c){i=c}function a(c,l){n.drawArrays(i,c,l),t.update(l,i,1)}function s(c,l,d){d!==0&&(n.drawArraysInstanced(i,c,l,d),t.update(l,i,d))}function o(c,l,d){if(d===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,l,0,d);let h=0;for(let u=0;u<d;u++)h+=l[u];t.update(h,i,1)}this.setMode=r,this.render=a,this.renderInstances=s,this.renderMultiDraw=o}function op(n,e,t,i){let r;function a(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){const m=e.get("EXT_texture_filter_anisotropic");r=n.getParameter(m.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function s(m){return!(m!==li&&i.convert(m)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(m){const S=m===Dt&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(m!==qt&&m!==Jt&&!S&&i.convert(m)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function c(m){if(m==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";m="mediump"}return m==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp";const d=c(l);d!==l&&(Ue("WebGLRenderer:",l,"not supported, using",d,"instead."),l=d);const f=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),h=t.logarithmicDepthBuffer===!0&&f===!1;t.reversedDepthBuffer===!0&&f===!1&&Ue("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&f===!0&&Ue("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");const u=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),v=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),b=n.getParameter(n.MAX_TEXTURE_SIZE),g=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),p=n.getParameter(n.MAX_VERTEX_ATTRIBS),y=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),C=n.getParameter(n.MAX_VARYING_VECTORS),M=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),R=n.getParameter(n.MAX_SAMPLES),T=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:a,getMaxPrecision:c,textureFormatReadable:s,textureTypeReadable:o,precision:l,logarithmicDepthBuffer:h,reversedDepthBuffer:f,maxTextures:u,maxVertexTextures:v,maxTextureSize:b,maxCubemapSize:g,maxAttributes:p,maxVertexUniforms:y,maxVaryings:C,maxFragmentUniforms:M,maxSamples:R,samples:T}}function lp(n){const e=this;let t=null,i=0,r=!1,a=!1;const s=new Ti,o=new Xe,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(f,h){const u=f.length!==0||h||i!==0||r;return r=h,i=f.length,u},this.beginShadows=function(){a=!0,d(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(f,h){t=d(f,h,0)},this.setState=function(f,h,u){const v=f.clippingPlanes,b=f.clipIntersection,g=f.clipShadows,p=n.get(f);if(!r||v===null||v.length===0||a&&!g)a?d(null):l();else{const y=a?0:i,C=y*4;let M=p.clippingState||null;c.value=M,M=d(v,h,C,u);for(let R=0;R!==C;++R)M[R]=t[R];p.clippingState=M,this.numIntersection=b?this.numPlanes:0,this.numPlanes+=y}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function d(f,h,u,v){const b=f!==null?f.length:0;let g=null;if(b!==0){if(g=c.value,v!==!0||g===null){const p=u+b*4,y=h.matrixWorldInverse;o.getNormalMatrix(y),(g===null||g.length<p)&&(g=new Float32Array(p));for(let C=0,M=u;C!==b;++C,M+=4)s.copy(f[C]).applyMatrix4(y,o),s.normal.toArray(g,M),g[M+3]=s.constant}c.value=g,c.needsUpdate=!0}return e.numPlanes=b,e.numIntersection=0,g}}class io extends Kt{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const i={width:e,height:e,depth:1},r=[i,i,i,i,i,i];this.texture=new nc(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new Pn(5,5,5),a=new Yt({name:"CubemapFromEquirect",uniforms:En(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Vt,blending:zt});a.uniforms.tEquirect.value=t;const s=new Ct(r,a),o=t.minFilter;return t.minFilter===Ai&&(t.minFilter=Tt),new Ps(1,10,this).update(e,s),t.minFilter=o,s.geometry.dispose(),s.material.dispose(),this}clear(e,t=!0,i=!0,r=!0){const a=e.getRenderTarget();for(let s=0;s<6;s++)e.setRenderTarget(this,s),e.clear(t,i,r);e.setRenderTarget(a)}}const tl=256,cp=3,dp=20,uc=256,fc=16,hp=3,up=new X,fp=new Ne;class or{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Ps(1,10,null),this._boxMesh=new Ct(new Pn(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,i=.1,r=100,a={}){const{size:s=256,position:o=up}=a,c=this._renderer;this._setSize(s);const l=this._allocateTarget(),d=this._getSourceTarget(!0);t>0&&(d.texture.mipmapsAutoUpdate=!1);const f=c.autoClear,h=c.autoClearColor,u=c.autoClearDepth,v=c.autoClearStencil,b=e.background;c.autoClear=!0,c.autoClearColor=!0,c.autoClearDepth=!0,c.autoClearStencil=!0,b===null&&(e.background=c.getClearColor(fp));const g=new Ps(i,r,d);return g.position.copy(o),g.update(c,e),c.autoClear=f,c.autoClearColor=h,c.autoClearDepth=u,c.autoClearStencil=v,e.background=b,t>0&&(d.texture.mipmapsAutoUpdate=!0,this._blur(l,t)),this._applyPMREM(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=rl(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=nl(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(tl,Yl(e))}_fromTexture(e,t){e.mapping===Tn||e.mapping===er?this._setSize(e.image.length===0?tl:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);const i=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(i),i}_allocateTarget(){const e=this._cubeSize,t=il(e,!1,!1),i=Math.log2(e)-cp;for(let r=0;r<=i;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){const t=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==t||e&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=il(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,i){const r=this._boxMesh,a=this._cubeCamera;r.material=i,a.renderTarget=e,a.activeMipmapLevel=t;const s=e.width>>t;e.viewport.set(0,0,s,s),a.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===Tn||e.mapping===er?(this._cubemapMaterial===null&&(this._cubemapMaterial=rl()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=nl()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=pp(),this._integrationMaterial=mp());const t=this._cubeSize,i=e.texture.mipmaps.length-1,r=this._ggxMaterial.uniforms;r.envMap.value=this._sourceTarget.texture;const a=this._integrationMaterial.uniforms;a.envMap.value=this._sourceTarget.texture,a.sourceLod.value=Math.log2(t/fc);for(let s=0;s<=i;s++){const o=or.lodToRoughness(s,i);if(s>i-hp)a.roughness.value=o,this._renderCube(e,s,this._integrationMaterial);else{const c=o>0?Math.log2(t)+.5*Math.log2(6/(uc*Math.pow(o,4)))+.5:0;r.roughness.value=o,r.lodBias.value=c,this._renderCube(e,s,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=gp());const i=this._blurMaterial,r=i.uniforms,a=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=a.texture,this._renderCube(e,0,i),r.envMap.value=e.texture,this._renderCube(a,0,i)}}function il(n,e,t){return new io(n,{minFilter:Ai,generateMipmaps:e,type:Dt,colorSpace:nr,depthBuffer:t})}function lr(n,e,t){return new Yt({name:n,uniforms:e,vertexShader:$e.cube_vert,fragmentShader:t,side:Vt,blending:zt,depthTest:!1,depthWrite:!1})}function pp(){return lr("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${uc}u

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
	`)}function mp(){return lr("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:fc}},`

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
	`)}function gp(){return lr("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${dp}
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
	`)}function nl(){return lr("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function rl(){return lr("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function vp(n){let e=new WeakMap,t=new WeakMap,i=null;function r(h,u=!1){return h==null?null:u?s(h):a(h)}function a(h){if(h&&h.isTexture){const u=h.mapping;if(u===Vr||u===ca)if(e.has(h)){const v=e.get(h).texture;return o(v,h.mapping)}else{const v=h.image;if(v&&v.height>0){const b=new io(v.height);return b.fromEquirectangularTexture(n,h),e.set(h,b),h.addEventListener("dispose",l),o(b.texture,h.mapping)}else return null}}return h}function s(h){if(h&&h.isTexture&&h.isPMREMTexture!==!0){const u=h.mapping,v=u===Vr||u===ca,b=u===Tn||u===er;if(v||b){let g=t.get(h);const p=g!==void 0?g.texture.pmremVersion:0;if(h.isRenderTargetTexture&&h.pmremVersion!==p)return i===null&&(i=new or(n)),g=v?i.fromEquirectangular(h,g):i.fromCubemap(h,g),g.texture.pmremVersion=h.pmremVersion,t.set(h,g),g.texture;if(g!==void 0)return g.texture;{const y=h.image;return v&&y&&y.height>0||b&&y&&c(y)?(i===null&&(i=new or(n)),g=v?i.fromEquirectangular(h):i.fromCubemap(h),g.texture.pmremVersion=h.pmremVersion,t.set(h,g),h.addEventListener("dispose",d),g.texture):null}}}return h}function o(h,u){return u===Vr?h.mapping=Tn:u===ca&&(h.mapping=er),h}function c(h){let u=0;const v=6;for(let b=0;b<v;b++)h[b]!==void 0&&u++;return u===v}function l(h){const u=h.target;u.removeEventListener("dispose",l);const v=e.get(u);v!==void 0&&(e.delete(u),v.dispose())}function d(h){const u=h.target;u.removeEventListener("dispose",d);const v=t.get(u);v!==void 0&&(t.delete(u),v.dispose())}function f(){e=new WeakMap,t=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:r,dispose:f}}function _p(n){const e={};function t(i){if(e[i]!==void 0)return e[i];const r=n.getExtension(i);return e[i]=r,r}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){const r=t(i);return r===null&&bn("WebGLRenderer: "+i+" extension not supported."),r}}}function Sp(n,e,t,i){const r={},a=new WeakMap,s=new FinalizationRegistry(v=>delete r[v]);function o(v){c(v.target)}function c(v){v.index!==null&&e.remove(v.index);for(const g in v.attributes)e.remove(v.attributes[g]);v.removeEventListener("dispose",o),delete r[v.id],s.unregister(v);const b=a.get(v);b&&(e.remove(b),a.delete(v)),i.releaseStatesOfGeometry(v),v.isInstancedBufferGeometry===!0&&delete v._maxInstanceCount,t.memory.geometries--}function l(v,b){return r[b.id]!==void 0||(b.addEventListener("dispose",o),r[b.id]=new WeakRef(b),s.register(b,b.id,b),t.memory.geometries++),b}function d(v){const b=v.attributes;for(const g in b)e.update(b[g],n.ARRAY_BUFFER)}function f(v){const b=v.index,g=v.attributes.position;let p=0;if(g===void 0)return;const y=b!==null?b.array.length:g.array.length/3-1,C=g.count>=65535?tc:ec,M=new C(Math.ceil(y/3)*6,1),R=M.array;if(b!==null){const m=b.array;p=b.version;for(let S=0,D=0;S<y;S+=3){const P=m[S+0],L=m[S+1],F=m[S+2];R[D++]=P,R[D++]=L,R[D++]=L,R[D++]=F,R[D++]=F,R[D++]=P}}else{p=g.version;for(let m=0,S=0;m<y;m+=3){const D=m+0,P=m+1,L=m+2;R[S++]=D,R[S++]=P,R[S++]=P,R[S++]=L,R[S++]=L,R[S++]=D}}M.version=p;const T=a.get(v);T&&e.remove(T),a.set(v,M)}function h(v){const b=a.get(v);if(b){const g=v.index;g!==null&&b.version<g.version&&f(v)}else f(v);return a.get(v)}function u(){for(const v in r){const b=r[v].deref();b!==void 0&&c(b)}}return{get:l,update:d,getWireframeAttribute:h,dispose:u}}function xp(n,e,t){let i;function r(f){i=f}let a,s;function o(f){a=f.type,s=f.bytesPerElement}function c(f,h){n.drawElements(i,h,a,f*s),t.update(h,i,1)}function l(f,h,u){u!==0&&(n.drawElementsInstanced(i,h,a,f*s,u),t.update(h,i,u))}function d(f,h,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,h,0,a,f,0,u);let b=0;for(let g=0;g<u;g++)b+=h[g];t.update(b,i,1)}this.setMode=r,this.setIndex=o,this.render=c,this.renderInstances=l,this.renderMultiDraw=d}function Mp(n){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(a,s,o){switch(t.calls++,s){case n.TRIANGLES:t.triangles+=o*(a/3);break;case n.LINES:t.lines+=o*(a/2);break;case n.LINE_STRIP:t.lines+=o*(a-1);break;case n.LINE_LOOP:t.lines+=o*a;break;case n.POINTS:t.points+=o*a;break;default:rt("WebGLInfo: Unknown draw mode:",s);break}}function r(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:r,update:i}}function bp(n,e,t){const i=new WeakMap,r=new _t;function a(s,o,c){const l=s.morphTargetInfluences,d=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,f=d!==void 0?d.length:0;let h=i.get(o);if(h===void 0||h.count!==f){let D=function(){m.dispose(),i.delete(o),o.removeEventListener("dispose",D)};h!==void 0&&h.texture.dispose();const u=o.morphAttributes.position!==void 0,v=o.morphAttributes.normal!==void 0,b=o.morphAttributes.color!==void 0,g=o.morphAttributes.position||[],p=o.morphAttributes.normal||[],y=o.morphAttributes.color||[];let C=0;u===!0&&(C=1),v===!0&&(C=2),b===!0&&(C=3);let M=o.attributes.position.count*C,R=1;M>e.maxTextureSize&&(R=Math.ceil(M/e.maxTextureSize),M=e.maxTextureSize);const T=new Float32Array(M*R*4*f),m=new $l(T,M,R,f);m.type=Jt,m.needsUpdate=!0;const S=C*4;for(let P=0;P<f;P++){const L=g[P],F=p[P],U=y[P],w=M*R*4*P;for(let N=0;N<L.count;N++){const B=N*S;u===!0&&(r.fromBufferAttribute(L,N),T[w+B+0]=r.x,T[w+B+1]=r.y,T[w+B+2]=r.z,T[w+B+3]=0),v===!0&&(r.fromBufferAttribute(F,N),T[w+B+4]=r.x,T[w+B+5]=r.y,T[w+B+6]=r.z,T[w+B+7]=0),b===!0&&(r.fromBufferAttribute(U,N),T[w+B+8]=r.x,T[w+B+9]=r.y,T[w+B+10]=r.z,T[w+B+11]=U.itemSize===4?r.w:1)}}h={count:f,texture:m,size:new Oe(M,R)},i.set(o,h),o.addEventListener("dispose",D)}if(s.isInstancedMesh===!0&&s.morphTexture!==null)c.getUniforms().setValue(n,"morphTexture",s.morphTexture,t);else{let u=0;for(let b=0;b<l.length;b++)u+=l[b];const v=o.morphTargetsRelative?1:1-u;c.getUniforms().setValue(n,"morphTargetBaseInfluence",v),c.getUniforms().setValue(n,"morphTargetInfluences",l)}c.getUniforms().setValue(n,"morphTargetsTexture",h.texture,t),c.getUniforms().setValue(n,"morphTargetsTextureSize",h.size)}return{update:a}}function yp(n,e,t,i,r){let a=new WeakMap;function s(l){const d=r.render.frame,f=l.geometry,h=e.get(l,f);if(a.get(h)!==d&&(e.update(h),a.set(h,d)),l.isInstancedMesh&&(l.hasEventListener("dispose",c)===!1&&l.addEventListener("dispose",c),a.get(l)!==d&&(t.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,n.ARRAY_BUFFER),a.set(l,d))),l.isSkinnedMesh){const u=l.skeleton;a.get(u)!==d&&(u.update(),a.set(u,d))}return h}function o(){a=new WeakMap}function c(l){const d=l.target;d.removeEventListener("dispose",c),i.releaseStatesOfObject(d),t.remove(d.instanceMatrix),d.instanceColor!==null&&t.remove(d.instanceColor)}return{update:s,dispose:o}}const Tp={[Fs]:"LINEAR_TONE_MAPPING",[Is]:"REINHARD_TONE_MAPPING",[Ns]:"CINEON_TONE_MAPPING",[Us]:"ACES_FILMIC_TONE_MAPPING",[Bs]:"AGX_TONE_MAPPING",[ra]:"NEUTRAL_TONE_MAPPING",[Os]:"CUSTOM_TONE_MAPPING"};function wp(n,e,t,i,r,a){const s=new Kt(e,t,{type:n,depthBuffer:r,stencilBuffer:a,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1});let o=null,c=null,l=null;const d=new ei;d.setAttribute("position",new St([-1,3,0,-1,-1,0,3,-1,0],3)),d.setAttribute("uv",new St([0,2,0,0,2,0],2));const f=new oc({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),h=new Ct(d,f),u=new to(-1,1,1,-1,0,1);let v=null,b=null,g=!1,p,y=null,C=[],M=!1;this.setSize=function(R,T){s.setSize(R,T),o!==null&&o.setSize(R,T),c!==null&&c.setSize(R,T);for(let m=0;m<C.length;m++){const S=C[m];S.setSize&&S.setSize(R,T)}},this.setEffects=function(R){C=R,M=C.length>0&&C[0].isRenderPass===!0;const T=s.width,m=s.height;C.length>0&&o===null&&(o=new Kt(T,m,{type:Dt,depthBuffer:!1,stencilBuffer:!1}),c=new Kt(T,m,{type:Dt,depthBuffer:!1,stencilBuffer:!1}));const S=r===!0&&C.some(D=>D.needsDepthTexture===!0);S!==(s.depthTexture!==null)&&(S===!0&&l===null&&(l=new nn(T,m),a===!0&&(l.format=Ri,l.type=en)),s.dispose(),s.depthTexture=S?l:null,s.resolveDepthBuffer=S,s.storeMultisampledDepthBuffer=S);for(let D=0;D<C.length;D++){const P=C[D];P.setSize&&P.setSize(T,m),S&&P.needsDepthTexture===!0&&P.setDepthTexture&&P.setDepthTexture(l)}},this.begin=function(R,T){if(g||R.toneMapping===Pi&&C.length===0)return!1;if(y=T,T!==null){const m=T.width,S=T.height;(s.width!==m||s.height!==S)&&this.setSize(m,S)}return M===!1&&R.setRenderTarget(s),p=R.toneMapping,R.toneMapping=Pi,!0},this.hasRenderPass=function(){return M},this.end=function(R,T){R.toneMapping=p,g=!0;let m=s,S=o;for(let D=0;D<C.length;D++){const P=C[D];P.enabled!==!1&&(P.render(R,S,m,T),P.needsSwap!==!1&&(m=S,S=S===o?c:o))}if(v!==R.outputColorSpace||b!==R.toneMapping){v=R.outputColorSpace,b=R.toneMapping,f.defines={},tt.getTransfer(v)===lt&&(f.defines.SRGB_TRANSFER="");const D=Tp[b];D&&(f.defines[D]=""),f.needsUpdate=!0}f.uniforms.tDiffuse.value=m.texture,R.setRenderTarget(y),R.render(h,u),y=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){s.dispose(),o!==null&&o.dispose(),c!==null&&c.dispose(),d.dispose(),f.dispose()}}const pc=new Bt,mc=new nn(1,1),gc=new rc(1),vc=new $l,_c=new Pd,Sc=new nc,al=[],sl=[],ol=new Float32Array(16),ll=new Float32Array(9),cl=new Float32Array(4);function Cn(n,e,t){const i=n[0];if(i<=0||i>0)return n;const r=e*t;let a=al[r];if(a===void 0&&(a=new Float32Array(r),al[r]=a),e!==0){i.toArray(a,0);for(let s=1,o=0;s!==e;++s)o+=t,n[s].toArray(a,o)}return a}function Et(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function At(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function sa(n,e){let t=sl[e];t===void 0&&(t=new Int32Array(e),sl[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function Ep(n,e){const t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function Ap(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Et(t,e))return;n.uniform2fv(this.addr,e),At(t,e)}}function Rp(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Et(t,e))return;n.uniform3fv(this.addr,e),At(t,e)}}function Pp(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Et(t,e))return;n.uniform4fv(this.addr,e),At(t,e)}}function Cp(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(Et(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),At(t,e)}else{if(Et(t,i))return;cl.set(i),n.uniformMatrix2fv(this.addr,!1,cl),At(t,i)}}function Lp(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(Et(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),At(t,e)}else{if(Et(t,i))return;ll.set(i),n.uniformMatrix3fv(this.addr,!1,ll),At(t,i)}}function Dp(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(Et(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),At(t,e)}else{if(Et(t,i))return;ol.set(i),n.uniformMatrix4fv(this.addr,!1,ol),At(t,i)}}function Fp(n,e){const t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function Ip(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Et(t,e))return;n.uniform2iv(this.addr,e),At(t,e)}}function Np(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Et(t,e))return;n.uniform3iv(this.addr,e),At(t,e)}}function Up(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Et(t,e))return;n.uniform4iv(this.addr,e),At(t,e)}}function Op(n,e){const t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function Bp(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Et(t,e))return;n.uniform2uiv(this.addr,e),At(t,e)}}function Gp(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Et(t,e))return;n.uniform3uiv(this.addr,e),At(t,e)}}function kp(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Et(t,e))return;n.uniform4uiv(this.addr,e),At(t,e)}}function oa(n){return n.version===0&&(n.compareFunction=Xl,n.needsUpdate=!0),n}function zp(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r);let a;this.type===n.SAMPLER_2D_SHADOW?a=oa(mc):a=pc,t.setTexture2D(e||a,r)}function Vp(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture3D(e||_c,r)}function Hp(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r);let a;this.type===n.SAMPLER_CUBE_SHADOW?a=oa(gc):a=Sc,t.setTextureCube(e||a,r)}function Wp(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture2DArray(e||vc,r)}function Xp(n){switch(n){case 5126:return Ep;case 35664:return Ap;case 35665:return Rp;case 35666:return Pp;case 35674:return Cp;case 35675:return Lp;case 35676:return Dp;case 5124:case 35670:return Fp;case 35667:case 35671:return Ip;case 35668:case 35672:return Np;case 35669:case 35673:return Up;case 5125:return Op;case 36294:return Bp;case 36295:return Gp;case 36296:return kp;case 35678:case 36198:case 36298:case 36306:case 35682:return zp;case 35679:case 36299:case 36307:return Vp;case 35680:case 36300:case 36308:case 36293:return Hp;case 36289:case 36303:case 36311:case 36292:return Wp}}function qp(n,e){n.uniform1fv(this.addr,e)}function Yp(n,e){const t=Cn(e,this.size,2);n.uniform2fv(this.addr,t)}function Kp(n,e){const t=Cn(e,this.size,3);n.uniform3fv(this.addr,t)}function Zp(n,e){const t=Cn(e,this.size,4);n.uniform4fv(this.addr,t)}function $p(n,e){const t=Cn(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function Jp(n,e){const t=Cn(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function jp(n,e){const t=Cn(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function Qp(n,e){n.uniform1iv(this.addr,e)}function em(n,e){n.uniform2iv(this.addr,e)}function tm(n,e){n.uniform3iv(this.addr,e)}function im(n,e){n.uniform4iv(this.addr,e)}function nm(n,e){n.uniform1uiv(this.addr,e)}function rm(n,e){n.uniform2uiv(this.addr,e)}function am(n,e){n.uniform3uiv(this.addr,e)}function sm(n,e){n.uniform4uiv(this.addr,e)}function om(n,e,t){const i=this.cache,r=e.length,a=sa(t,r);Et(i,a)||(n.uniform1iv(this.addr,a),At(i,a));let s;this.type===n.SAMPLER_2D_SHADOW?s=oa(mc):s=pc;for(let o=0;o!==r;++o)t.setTexture2D(e[o]||s,a[o])}function lm(n,e,t){const i=this.cache,r=e.length,a=sa(t,r);Et(i,a)||(n.uniform1iv(this.addr,a),At(i,a));for(let s=0;s!==r;++s)t.setTexture3D(e[s]||_c,a[s])}function cm(n,e,t){const i=this.cache,r=e.length,a=sa(t,r);Et(i,a)||(n.uniform1iv(this.addr,a),At(i,a));let s;this.type===n.SAMPLER_CUBE_SHADOW?s=oa(gc):s=Sc;for(let o=0;o!==r;++o)t.setTextureCube(e[o]||s,a[o])}function dm(n,e,t){const i=this.cache,r=e.length,a=sa(t,r);Et(i,a)||(n.uniform1iv(this.addr,a),At(i,a));for(let s=0;s!==r;++s)t.setTexture2DArray(e[s]||vc,a[s])}function hm(n){switch(n){case 5126:return qp;case 35664:return Yp;case 35665:return Kp;case 35666:return Zp;case 35674:return $p;case 35675:return Jp;case 35676:return jp;case 5124:case 35670:return Qp;case 35667:case 35671:return em;case 35668:case 35672:return tm;case 35669:case 35673:return im;case 5125:return nm;case 36294:return rm;case 36295:return am;case 36296:return sm;case 35678:case 36198:case 36298:case 36306:case 35682:return om;case 35679:case 36299:case 36307:return lm;case 35680:case 36300:case 36308:case 36293:return cm;case 36289:case 36303:case 36311:case 36292:return dm}}class um{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=Xp(t.type)}}class fm{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=hm(t.type)}}class pm{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){const r=this.seq;for(let a=0,s=r.length;a!==s;++a){const o=r[a];o.setValue(e,t[o.id],i)}}}const Na=/(\w+)(\])?(\[|\.)?/g;function dl(n,e){n.seq.push(e),n.map[e.id]=e}function mm(n,e,t){const i=n.name,r=i.length;for(Na.lastIndex=0;;){const a=Na.exec(i),s=Na.lastIndex;let o=a[1];const c=a[2]==="]",l=a[3];if(c&&(o=o|0),l===void 0||l==="["&&s+2===r){dl(t,l===void 0?new um(o,n,e):new fm(o,n,e));break}else{let f=t.map[o];f===void 0&&(f=new pm(o),dl(t,f)),t=f}}}class Yr{constructor(e,t){this.seq=[],this.map={};const i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){const o=e.getActiveUniform(t,s),c=e.getUniformLocation(t,o.name);mm(o,c,this)}const r=[],a=[];for(const s of this.seq)s.type===e.SAMPLER_2D_SHADOW||s.type===e.SAMPLER_CUBE_SHADOW||s.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(s):a.push(s);r.length>0&&(this.seq=r.concat(a))}setValue(e,t,i,r){const a=this.map[t];a!==void 0&&a.setValue(e,i,r)}setOptional(e,t,i){const r=t[i];r!==void 0&&this.setValue(e,i,r)}static upload(e,t,i,r){for(let a=0,s=t.length;a!==s;++a){const o=t[a],c=i[o.id];c.needsUpdate!==!1&&o.setValue(e,c.value,r)}}static seqWithValue(e,t){const i=[];for(let r=0,a=e.length;r!==a;++r){const s=e[r];s.id in t&&i.push(s)}return i}}function hl(n,e,t){const i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}const gm=37297;let vm=0;function _m(n,e){const t=n.split(`
`),i=[],r=Math.max(e-6,0),a=Math.min(e+6,t.length);for(let s=r;s<a;s++){const o=s+1;i.push(`${o===e?">":" "} ${o}: ${t[s]}`)}return i.join(`
`)}const ul=new Xe;function Sm(n){tt._getMatrix(ul,tt.workingColorSpace,n);const e=`mat3( ${ul.elements.map(t=>t.toFixed(4))} )`;switch(tt.getTransfer(n)){case Qr:return[e,"LinearTransferOETF"];case lt:return[e,"sRGBTransferOETF"];default:return Ue("WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function fl(n,e,t){const i=n.getShaderParameter(e,n.COMPILE_STATUS),a=(n.getShaderInfoLog(e)||"").trim();if(i&&a==="")return"";const s=/ERROR: 0:(\d+)/.exec(a);if(s){const o=parseInt(s[1]);return t.toUpperCase()+`

`+a+`

`+_m(n.getShaderSource(e),o)}else return a}function xm(n,e){const t=Sm(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}const Mm={[Fs]:"Linear",[Is]:"Reinhard",[Ns]:"Cineon",[Us]:"ACESFilmic",[Bs]:"AgX",[ra]:"Neutral",[Os]:"Custom"};function bm(n,e){const t=Mm[e];return t===void 0?(Ue("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const Ur=new X;function ym(){tt.getLuminanceCoefficients(Ur);const n=Ur.x.toFixed(4),e=Ur.y.toFixed(4),t=Ur.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Tm(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Yn).join(`
`)}function wm(n){const e=[];for(const t in n){const i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function Em(n,e){const t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let r=0;r<i;r++){const a=n.getActiveAttrib(e,r),s=a.name;let o=1;a.type===n.FLOAT_MAT2&&(o=2),a.type===n.FLOAT_MAT3&&(o=3),a.type===n.FLOAT_MAT4&&(o=4),t[s]={type:a.type,location:n.getAttribLocation(e,s),locationSize:o}}return t}function Yn(n){return n!==""}function pl(n,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function ml(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const Am=/^[ \t]*#include +<([\w\d./]+)>/gm;function Cs(n){return n.replace(Am,Rm)}function Rm(n,e){const t=$e[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return Cs(t)}const Pm=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function gl(n){return n.replace(Pm,Cm)}function Cm(n,e,t,i){let r="";for(let a=parseInt(e);a<parseInt(t);a++)r+=i.replace(/\[\s*i\s*\]/g,"[ "+a+" ]").replace(/UNROLLED_LOOP_INDEX/g,a);return r}function vl(n){let e=`precision ${n.precision} float;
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
#define LOW_PRECISION`),e}const Lm={[Kn]:"SHADOWMAP_TYPE_PCF",[Wn]:"SHADOWMAP_TYPE_VSM"};function Dm(n){return Lm[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const Fm={[er]:"ENVMAP_MODE_REFRACTION"};function Im(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":Fm[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}const Nm={[Ds]:"ENVMAP_BLENDING_MULTIPLY",[Yc]:"ENVMAP_BLENDING_MIX",[Kc]:"ENVMAP_BLENDING_ADD"};function Um(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":Nm[n.combine]||"ENVMAP_BLENDING_NONE"}function Om(n,e,t,i){const r=n.getContext(),a=t.defines;let s=t.vertexShader,o=t.fragmentShader;const c=Dm(t),l=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",d=Im(t),f=Um(t),h=Tm(t),u=wm(a),v=r.createProgram();let b,g,p=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(b=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,u].filter(Yn).join(`
`),b.length>0&&(b+=`
`),g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,u].filter(Yn).join(`
`),g.length>0&&(g+=`
`)):(b=[vl(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,u,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+d:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Yn).join(`
`),g=[vl(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,u,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+d:"",t.envMap?"#define "+f:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Pi?"#define TONE_MAPPING":"",t.toneMapping!==Pi?$e.tonemapping_pars_fragment:"",t.toneMapping!==Pi?bm("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",$e.colorspace_pars_fragment,xm("linearToOutputTexel",t.outputColorSpace),ym(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Yn).join(`
`)),s=Cs(s),s=pl(s,t),s=ml(s,t),o=Cs(o),o=pl(o,t),o=ml(o,t),s=gl(s),o=gl(o),t.isRawShaderMaterial!==!0&&(p=`#version 300 es
`,b=[h,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+b,g=["#define varying in",t.glslVersion===Mo?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Mo?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);const y=p+b+s,C=p+g+o,M=hl(r,r.VERTEX_SHADER,y),R=hl(r,r.FRAGMENT_SHADER,C);r.attachShader(v,M),r.attachShader(v,R),t.index0AttributeName!==void 0?r.bindAttribLocation(v,0,t.index0AttributeName):t.hasPositionAttribute===!0&&r.bindAttribLocation(v,0,"position"),r.linkProgram(v);function T(P){if(n.debug.checkShaderErrors){const L=r.getProgramInfoLog(v)||"",F=r.getShaderInfoLog(M)||"",U=r.getShaderInfoLog(R)||"",w=L.trim(),N=F.trim(),B=U.trim();let z=!0,Q=!0;if(r.getProgramParameter(v,r.LINK_STATUS)===!1)if(z=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(r,v,M,R);else{const A=fl(r,M,"vertex"),G=fl(r,R,"fragment");rt("WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(v,r.VALIDATE_STATUS)+`

Material Name: `+P.name+`
Material Type: `+P.type+`

Program Info Log: `+w+`
`+A+`
`+G)}else w!==""?Ue("WebGLProgram: Program Info Log:",w):(N===""||B==="")&&(Q=!1);Q&&(P.diagnostics={runnable:z,programLog:w,vertexShader:{log:N,prefix:b},fragmentShader:{log:B,prefix:g}})}r.deleteShader(M),r.deleteShader(R),m=new Yr(r,v),S=Em(r,v)}let m;this.getUniforms=function(){return m===void 0&&T(this),m};let S;this.getAttributes=function(){return S===void 0&&T(this),S};let D=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return D===!1&&(D=r.getProgramParameter(v,gm)),D},this.destroy=function(){i.releaseStatesOfProgram(this),r.deleteProgram(v),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=vm++,this.cacheKey=e,this.usedTimes=1,this.program=v,this.vertexShader=M,this.fragmentShader=R,this}let Bm=0;class Gm{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,i){const r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(i)===!1&&(r.add(i),i.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){const t=this.shaderCache;let i=t.get(e);return i===void 0&&(i=new km(e),t.set(e,i)),i}}class km{constructor(e){this.id=Bm++,this.code=e,this.usedTimes=0}}function zm(n){return n===tn||n===Jr||n===jr}function Vm(n,e,t,i,r,a){const s=new Jl,o=new Gm,c=new Set,l=[],d=new Map,f=i.logarithmicDepthBuffer,h={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function u(m){return c.add(m),m===0?"uv":`uv${m}`}function v(m,S,D,P,L,F){const U=P.fog,w=L.geometry,N=m.isMeshStandardMaterial||m.isMeshLambertMaterial||m.isMeshPhongMaterial?P.environment:null,B=m.isMeshStandardMaterial||m.isMeshLambertMaterial&&!m.envMap||m.isMeshPhongMaterial&&!m.envMap,z=e.get(m.envMap||N,B),Q=h[m.type];let A=i.precision;m.precision!==null&&(A=i.getMaxPrecision(m.precision),A!==m.precision&&Ue("WebGLProgram.getParameters:",m.precision,"not supported, using",A,"instead."));const G=w.morphAttributes.position||w.morphAttributes.normal||w.morphAttributes.color,V=G!==void 0?G.length:0;let te=0;w.morphAttributes.position!==void 0&&(te=1),w.morphAttributes.normal!==void 0&&(te=2),w.morphAttributes.color!==void 0&&(te=3);let fe,H,ae,pe;if(Q){const de=pi[Q];fe=de.vertexShader,H=de.fragmentShader}else{fe=m.vertexShader,H=m.fragmentShader;const de=o.getVertexShaderStage(m),ke=o.getFragmentShaderStage(m);o.update(m,de,ke),ae=de.id,pe=ke.id}const Me=n.getRenderTarget(),he=n.state.buffers.depth.getReversed(),Re=L.isInstancedMesh===!0,Ye=L.isBatchedMesh===!0,ne=!!m.map,Ee=!!m.matcap,Fe=!!z,we=Fe&&z.isPMREMTexture===!0,ze=!!m.aoMap,Ze=!!m.lightMap,ct=!!m.bumpMap&&m.wireframe===!1,je=!!m.normalMap,ft=!!m.displacementMap,it=!!m.emissiveMap,ht=!!m.metalnessMap,pt=!!m.roughnessMap,Be=m.anisotropy>0,O=m.clearcoat>0,qe=m.diffuseRoughness>0,Ve=m.dispersion>0,_e=m.retroreflectivity>0,ie=m.iridescence>0,Ke=m.sheen>0,Se=m.transmission>0,be=Be&&!!m.anisotropyMap,E=O&&!!m.clearcoatMap,_=O&&!!m.clearcoatNormalMap,W=O&&!!m.clearcoatRoughnessMap,re=qe&&!!m.diffuseRoughnessMap,J=ie&&!!m.iridescenceMap,se=ie&&!!m.iridescenceThicknessMap,le=Ke&&!!m.sheenColorMap,Z=Ke&&!!m.sheenRoughnessMap,j=!!m.specularMap,ue=!!m.specularColorMap,I=!!m.specularIntensityMap,ee=Se&&!!m.transmissionMap,$=Se&&!!m.thicknessMap,ge=!!m.gradientMap,ce=!!m.alphaMap,me=m.alphaTest>0,Le=!!m.alphaHash,We=!!m.extensions;let oe=Pi;m.toneMapped&&(Me===null||Me.isXRRenderTarget===!0)&&(oe=n.toneMapping);const Ie=we?z.isCompressedCubeTexture?z.image[0].mipmaps:z.mipmaps:null,Ge={shaderID:Q,shaderType:m.type,shaderName:m.name,vertexShader:fe,fragmentShader:H,defines:m.defines,customVertexShaderID:ae,customFragmentShaderID:pe,isRawShaderMaterial:m.isRawShaderMaterial===!0,glslVersion:m.glslVersion,precision:A,batching:Ye,batchingColor:Ye&&L._colorsTexture!==null,instancing:Re,instancingColor:Re&&L.instanceColor!==null,instancingMorph:Re&&L.morphTexture!==null,outputColorSpace:Me===null?n.outputColorSpace:Me.isXRRenderTarget===!0?Me.texture.colorSpace:tt.workingColorSpace,alphaToCoverage:!!m.alphaToCoverage,map:ne,matcap:Ee,envMap:Fe,envMapMode:Fe&&z.mapping,envMapPMREM:we,envMapMaxLod:we?Ie.length-1:null,envMapSize:we?Ie[0].width:null,aoMap:ze,lightMap:Ze,bumpMap:ct,normalMap:je,displacementMap:ft,emissiveMap:it,normalMapObjectSpace:je&&m.normalMapType===Jc,normalMapTangentSpace:je&&m.normalMapType===ir,packedNormalMap:je&&m.normalMapType===ir&&zm(m.normalMap.format),metalnessMap:ht,roughnessMap:pt,anisotropy:Be,anisotropyMap:be,clearcoat:O,clearcoatMap:E,clearcoatNormalMap:_,clearcoatRoughnessMap:W,diffuseRoughness:qe,diffuseRoughnessMap:re,dispersion:Ve,retroreflection:_e,iridescence:ie,iridescenceMap:J,iridescenceThicknessMap:se,sheen:Ke,sheenColorMap:le,sheenRoughnessMap:Z,specularMap:j,specularColorMap:ue,specularIntensityMap:I,transmission:Se,transmissionMap:ee,thicknessMap:$,gradientMap:ge,opaque:m.transparent===!1&&m.blending===Zn&&m.alphaToCoverage===!1,alphaMap:ce,alphaTest:me,alphaHash:Le,combine:m.combine,mapUv:ne&&u(m.map.channel),aoMapUv:ze&&u(m.aoMap.channel),lightMapUv:Ze&&u(m.lightMap.channel),bumpMapUv:ct&&u(m.bumpMap.channel),normalMapUv:je&&u(m.normalMap.channel),displacementMapUv:ft&&u(m.displacementMap.channel),emissiveMapUv:it&&u(m.emissiveMap.channel),metalnessMapUv:ht&&u(m.metalnessMap.channel),roughnessMapUv:pt&&u(m.roughnessMap.channel),anisotropyMapUv:be&&u(m.anisotropyMap.channel),clearcoatMapUv:E&&u(m.clearcoatMap.channel),clearcoatNormalMapUv:_&&u(m.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:W&&u(m.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:re&&u(m.diffuseRoughnessMap.channel),iridescenceMapUv:J&&u(m.iridescenceMap.channel),iridescenceThicknessMapUv:se&&u(m.iridescenceThicknessMap.channel),sheenColorMapUv:le&&u(m.sheenColorMap.channel),sheenRoughnessMapUv:Z&&u(m.sheenRoughnessMap.channel),specularMapUv:j&&u(m.specularMap.channel),specularColorMapUv:ue&&u(m.specularColorMap.channel),specularIntensityMapUv:I&&u(m.specularIntensityMap.channel),transmissionMapUv:ee&&u(m.transmissionMap.channel),thicknessMapUv:$&&u(m.thicknessMap.channel),alphaMapUv:ce&&u(m.alphaMap.channel),vertexTangents:!!w.attributes.tangent&&(je||Be),vertexNormals:!!w.attributes.normal,vertexColors:m.vertexColors,vertexAlphas:m.vertexColors===!0&&!!w.attributes.color&&w.attributes.color.itemSize===4,pointsUvs:L.isPoints===!0&&!!w.attributes.uv&&(ne||ce),fog:!!U,useFog:m.fog===!0,fogExp2:!!U&&U.isFogExp2,flatShading:m.wireframe===!1&&(m.flatShading===!0||w.attributes.normal===void 0&&je===!1&&(m.isMeshLambertMaterial||m.isMeshPhongMaterial||m.isMeshStandardMaterial||m.isMeshPhysicalMaterial)),sizeAttenuation:m.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:he,skinning:L.isSkinnedMesh===!0,hasPositionAttribute:w.attributes.position!==void 0,morphTargets:w.morphAttributes.position!==void 0,morphNormals:w.morphAttributes.normal!==void 0,morphColors:w.morphAttributes.color!==void 0,morphTargetsCount:V,morphTextureStride:te,numSunLights:S.sun.length,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numSunLightShadows:S.sunShadowMap.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numLightProbeGrids:F.filter(de=>de.texture!==null).length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:m.dithering,shadowMapEnabled:n.shadowMap.enabled&&D.length>0,shadowMapType:n.shadowMap.type,toneMapping:oe,decodeVideoTexture:ne&&m.map.isVideoTexture===!0&&tt.getTransfer(m.map.colorSpace)===lt,decodeVideoTextureEmissive:it&&m.emissiveMap.isVideoTexture===!0&&tt.getTransfer(m.emissiveMap.colorSpace)===lt,premultipliedAlpha:m.premultipliedAlpha,doubleSided:m.side===wi,flipSided:m.side===Vt,useDepthPacking:m.depthPacking>=0,depthPacking:m.depthPacking||0,index0AttributeName:m.index0AttributeName,extensionClipCullDistance:We&&m.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(We&&m.extensions.multiDraw===!0||Ye)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:m.customProgramCacheKey()};return Ge.vertexUv1s=c.has(1),Ge.vertexUv2s=c.has(2),Ge.vertexUv3s=c.has(3),c.clear(),Ge}function b(m){const S=[];if(m.shaderID?S.push(m.shaderID):(S.push(m.customVertexShaderID),S.push(m.customFragmentShaderID)),m.defines!==void 0)for(const D in m.defines)S.push(D),S.push(m.defines[D]);return m.isRawShaderMaterial===!1&&(g(S,m),p(S,m),S.push(n.outputColorSpace)),S.push(m.customProgramCacheKey),S.join()}function g(m,S){m.push(S.precision),m.push(S.outputColorSpace),m.push(S.envMapMode),m.push(S.envMapPMREM),m.push(S.envMapMaxLod),m.push(S.envMapSize),m.push(S.mapUv),m.push(S.alphaMapUv),m.push(S.lightMapUv),m.push(S.aoMapUv),m.push(S.bumpMapUv),m.push(S.normalMapUv),m.push(S.displacementMapUv),m.push(S.emissiveMapUv),m.push(S.metalnessMapUv),m.push(S.roughnessMapUv),m.push(S.anisotropyMapUv),m.push(S.clearcoatMapUv),m.push(S.clearcoatNormalMapUv),m.push(S.clearcoatRoughnessMapUv),m.push(S.diffuseRoughnessMapUv),m.push(S.iridescenceMapUv),m.push(S.iridescenceThicknessMapUv),m.push(S.sheenColorMapUv),m.push(S.sheenRoughnessMapUv),m.push(S.specularMapUv),m.push(S.specularColorMapUv),m.push(S.specularIntensityMapUv),m.push(S.transmissionMapUv),m.push(S.thicknessMapUv),m.push(S.combine),m.push(S.fogExp2),m.push(S.sizeAttenuation),m.push(S.morphTargetsCount),m.push(S.numSunLights),m.push(S.numDirLights),m.push(S.numPointLights),m.push(S.numSpotLights),m.push(S.numSpotLightMaps),m.push(S.numHemiLights),m.push(S.numRectAreaLights),m.push(S.numSunLightShadows),m.push(S.numDirLightShadows),m.push(S.numPointLightShadows),m.push(S.numSpotLightShadows),m.push(S.numSpotLightShadowsWithMaps),m.push(S.numLightProbes),m.push(S.numLightProbeGrids),m.push(S.shadowMapType),m.push(S.toneMapping),m.push(S.numClippingPlanes),m.push(S.numClipIntersection),m.push(S.depthPacking)}function p(m,S){s.disableAll(),S.instancing&&s.enable(0),S.instancingColor&&s.enable(1),S.instancingMorph&&s.enable(2),S.matcap&&s.enable(3),S.envMap&&s.enable(4),S.normalMapObjectSpace&&s.enable(5),S.normalMapTangentSpace&&s.enable(6),S.clearcoat&&s.enable(7),S.iridescence&&s.enable(8),S.alphaTest&&s.enable(9),S.vertexColors&&s.enable(10),S.vertexAlphas&&s.enable(11),S.vertexUv1s&&s.enable(12),S.vertexUv2s&&s.enable(13),S.vertexUv3s&&s.enable(14),S.vertexTangents&&s.enable(15),S.anisotropy&&s.enable(16),S.alphaHash&&s.enable(17),S.batching&&s.enable(18),S.dispersion&&s.enable(19),S.retroreflection&&s.enable(24),S.diffuseRoughness&&s.enable(25),S.batchingColor&&s.enable(20),S.gradientMap&&s.enable(21),S.packedNormalMap&&s.enable(22),S.vertexNormals&&s.enable(23),m.push(s.mask),s.disableAll(),S.fog&&s.enable(0),S.useFog&&s.enable(1),S.flatShading&&s.enable(2),S.logarithmicDepthBuffer&&s.enable(3),S.reversedDepthBuffer&&s.enable(4),S.skinning&&s.enable(5),S.morphTargets&&s.enable(6),S.morphNormals&&s.enable(7),S.morphColors&&s.enable(8),S.premultipliedAlpha&&s.enable(9),S.shadowMapEnabled&&s.enable(10),S.doubleSided&&s.enable(11),S.flipSided&&s.enable(12),S.useDepthPacking&&s.enable(13),S.dithering&&s.enable(14),S.transmission&&s.enable(15),S.sheen&&s.enable(16),S.opaque&&s.enable(17),S.pointsUvs&&s.enable(18),S.decodeVideoTexture&&s.enable(19),S.decodeVideoTextureEmissive&&s.enable(20),S.alphaToCoverage&&s.enable(21),S.numLightProbeGrids>0&&s.enable(22),S.hasPositionAttribute&&s.enable(23),m.push(s.mask)}function y(m){const S=h[m.type];let D;if(S){const P=pi[S];D=ki.clone(P.uniforms)}else D=m.uniforms;return D}function C(m,S){let D=d.get(S);return D!==void 0?++D.usedTimes:(D=new Om(n,S,m,r),l.push(D),d.set(S,D)),D}function M(m){if(--m.usedTimes===0){const S=l.indexOf(m);l[S]=l[l.length-1],l.pop(),d.delete(m.cacheKey),m.destroy()}}function R(m){o.remove(m)}function T(){o.dispose()}return{getParameters:v,getProgramCacheKey:b,getUniforms:y,acquireProgram:C,releaseProgram:M,releaseShaderCache:R,programs:l,dispose:T}}function Hm(){let n=new WeakMap;function e(s){return n.has(s)}function t(s){let o=n.get(s);return o===void 0&&(o={},n.set(s,o)),o}function i(s){n.delete(s)}function r(s,o,c){n.get(s)[o]=c}function a(){n=new WeakMap}return{has:e,get:t,remove:i,update:r,dispose:a}}function Wm(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.materialVariant!==e.materialVariant?n.materialVariant-e.materialVariant:n.z!==e.z?n.z-e.z:n.id-e.id}function _l(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function Sl(){const n=[];let e=0;const t=[],i=[],r=[];function a(){e=0,t.length=0,i.length=0,r.length=0}function s(h){let u=0;return h.isInstancedMesh&&(u+=2),h.isSkinnedMesh&&(u+=1),u}function o(h,u,v,b,g,p){let y=n[e];return y===void 0?(y={id:h.id,object:h,geometry:u,material:v,materialVariant:s(h),groupOrder:b,renderOrder:h.renderOrder,z:g,group:p},n[e]=y):(y.id=h.id,y.object=h,y.geometry=u,y.material=v,y.materialVariant=s(h),y.groupOrder=b,y.renderOrder=h.renderOrder,y.z=g,y.group=p),e++,y}function c(h,u,v,b,g,p,y){y.reversedDepth===!0&&(g=-g);const C=o(h,u,v,b,g,p);v.transmission>0?i.push(C):v.transparent===!0?r.push(C):t.push(C)}function l(h,u,v,b,g,p){const y=o(h,u,v,b,g,p);v.transmission>0?i.unshift(y):v.transparent===!0?r.unshift(y):t.unshift(y)}function d(h,u){t.length>1&&t.sort(h||Wm),i.length>1&&i.sort(u||_l),r.length>1&&r.sort(u||_l)}function f(){for(let h=e,u=n.length;h<u;h++){const v=n[h];if(v.id===null)break;v.id=null,v.object=null,v.geometry=null,v.material=null,v.group=null}}return{opaque:t,transmissive:i,transparent:r,init:a,push:c,unshift:l,finish:f,sort:d}}function Xm(){let n=new WeakMap;function e(i,r){const a=n.get(i);let s;return a===void 0?(s=new Sl,n.set(i,[s])):r>=a.length?(s=new Sl,a.push(s)):s=a[r],s}function t(){n=new WeakMap}return{get:e,dispose:t}}function qm(){const n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new X,color:new Ne};break;case"SpotLight":t={position:new X,direction:new X,color:new Ne,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new X,color:new Ne,distance:0,decay:0};break;case"HemisphereLight":t={direction:new X,skyColor:new Ne,groundColor:new Ne};break;case"RectAreaLight":t={color:new Ne,position:new X,halfWidth:new X,halfHeight:new X};break}return n[e.id]=t,t}}}function Ym(){const n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Oe};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Oe};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Oe,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}let Km=0;function Zm(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function $m(n){const e=new qm,t=Ym(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)i.probe.push(new X);const r=new X,a=new at,s=new at;function o(l){let d=0,f=0,h=0;for(let F=0;F<9;F++)i.probe[F].set(0,0,0);let u=0,v=0,b=0,g=0,p=0,y=0,C=0,M=0,R=0,T=0,m=0,S=0,D=0,P=0;l.sort(Zm);for(let F=0,U=l.length;F<U;F++){const w=l[F],N=w.color,B=w.intensity,z=w.distance;let Q=null;if(w.shadow&&w.shadow.map&&(w.shadow.map.texture.format===tn?Q=w.shadow.map.texture:Q=w.shadow.map.depthTexture||w.shadow.map.texture),w.isAmbientLight)d+=N.r*B,f+=N.g*B,h+=N.b*B;else if(w.isLightProbe){for(let A=0;A<9;A++)i.probe[A].addScaledVector(w.sh.coefficients[A],B);P++}else if(w.isSunLight){const A=e.get(w);if(A.color.copy(w.color).multiplyScalar(w.intensity),w.castShadow){const G=w.shadow,V=t.get(w);V.shadowIntensity=G.intensity,V.shadowBias=G.bias,V.shadowNormalBias=G.normalBias,V.shadowRadius=G.radius,V.shadowMapSize.copy(G.mapSize).multiply(G.getFrameExtents()),i.sunShadow[v]=V,i.sunShadowMap[v]=Q;const te=G.getViewportCount();for(let fe=0;fe<te;fe++)i.sunShadowMatrix[b+fe]=G.getMatrix(fe),i.sunShadowCascade[b+fe]=G._cascadeData[fe];b+=te,v++}i.sun[u]=A,u++}else if(w.isDirectionalLight){const A=e.get(w);if(A.color.copy(w.color).multiplyScalar(w.intensity),w.castShadow){const G=w.shadow,V=t.get(w);V.shadowIntensity=G.intensity,V.shadowBias=G.bias,V.shadowNormalBias=G.normalBias,V.shadowRadius=G.radius,V.shadowMapSize=G.mapSize,i.directionalShadow[g]=V,i.directionalShadowMap[g]=Q,i.directionalShadowMatrix[g]=w.shadow.matrix,R++}i.directional[g]=A,g++}else if(w.isSpotLight){const A=e.get(w);A.position.setFromMatrixPosition(w.matrixWorld),A.color.copy(N).multiplyScalar(B),A.distance=z,A.coneCos=Math.cos(w.angle),A.penumbraCos=Math.cos(w.angle*(1-w.penumbra)),A.decay=w.decay,i.spot[y]=A;const G=w.shadow;if(w.map&&(i.spotLightMap[S]=w.map,S++,G.updateMatrices(w),w.castShadow&&D++),i.spotLightMatrix[y]=G.matrix,w.castShadow){const V=t.get(w);V.shadowIntensity=G.intensity,V.shadowBias=G.bias,V.shadowNormalBias=G.normalBias,V.shadowRadius=G.radius,V.shadowMapSize=G.mapSize,i.spotShadow[y]=V,i.spotShadowMap[y]=Q,m++}y++}else if(w.isRectAreaLight){const A=e.get(w);A.color.copy(N).multiplyScalar(B),A.halfWidth.set(w.width*.5,0,0),A.halfHeight.set(0,w.height*.5,0),i.rectArea[C]=A,C++}else if(w.isPointLight){const A=e.get(w);if(A.color.copy(w.color).multiplyScalar(w.intensity),A.distance=w.distance,A.decay=w.decay,w.castShadow){const G=w.shadow,V=t.get(w);V.shadowIntensity=G.intensity,V.shadowBias=G.bias,V.shadowNormalBias=G.normalBias,V.shadowRadius=G.radius,V.shadowMapSize=G.mapSize,V.shadowCameraNear=G.camera.near,V.shadowCameraFar=G.camera.far,i.pointShadow[p]=V,i.pointShadowMap[p]=Q,i.pointShadowMatrix[p]=w.shadow.matrix,T++}i.point[p]=A,p++}else if(w.isHemisphereLight){const A=e.get(w);A.skyColor.copy(w.color).multiplyScalar(B),A.groundColor.copy(w.groundColor).multiplyScalar(B),i.hemi[M]=A,M++}}C>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=ye.LTC_FLOAT_1,i.rectAreaLTC2=ye.LTC_FLOAT_2):(i.rectAreaLTC1=ye.LTC_HALF_1,i.rectAreaLTC2=ye.LTC_HALF_2)),i.ambient[0]=d,i.ambient[1]=f,i.ambient[2]=h;const L=i.hash;(L.sunLength!==u||L.directionalLength!==g||L.pointLength!==p||L.spotLength!==y||L.rectAreaLength!==C||L.hemiLength!==M||L.numSunShadows!==v||L.numDirectionalShadows!==R||L.numPointShadows!==T||L.numSpotShadows!==m||L.numSpotMaps!==S||L.numLightProbes!==P)&&(i.sun.length=u,i.directional.length=g,i.spot.length=y,i.rectArea.length=C,i.point.length=p,i.hemi.length=M,i.sunShadow.length=v,i.sunShadowMap.length=v,i.sunShadowMatrix.length=b,i.sunShadowCascade.length=b,i.directionalShadow.length=R,i.directionalShadowMap.length=R,i.directionalShadowMatrix.length=R,i.pointShadow.length=T,i.pointShadowMap.length=T,i.pointShadowMatrix.length=T,i.spotShadow.length=m,i.spotShadowMap.length=m,i.spotLightMatrix.length=m+S-D,i.spotLightMap.length=S,i.numSpotLightShadowsWithMaps=D,i.numLightProbes=P,L.sunLength=u,L.directionalLength=g,L.pointLength=p,L.spotLength=y,L.rectAreaLength=C,L.hemiLength=M,L.numSunShadows=v,L.numDirectionalShadows=R,L.numPointShadows=T,L.numSpotShadows=m,L.numSpotMaps=S,L.numLightProbes=P,i.version=Km++)}function c(l,d){let f=0,h=0,u=0,v=0,b=0,g=0;const p=d.matrixWorldInverse;for(let y=0,C=l.length;y<C;y++){const M=l[y];if(M.isSunLight){const R=i.sun[f];R.direction.setFromMatrixPosition(M.matrixWorld),R.direction.transformDirection(p),f++}else if(M.isDirectionalLight){const R=i.directional[h];R.direction.setFromMatrixPosition(M.matrixWorld),r.setFromMatrixPosition(M.target.matrixWorld),R.direction.sub(r),R.direction.transformDirection(p),h++}else if(M.isSpotLight){const R=i.spot[v];R.position.setFromMatrixPosition(M.matrixWorld),R.position.applyMatrix4(p),R.direction.setFromMatrixPosition(M.matrixWorld),r.setFromMatrixPosition(M.target.matrixWorld),R.direction.sub(r),R.direction.transformDirection(p),v++}else if(M.isRectAreaLight){const R=i.rectArea[b];R.position.setFromMatrixPosition(M.matrixWorld),R.position.applyMatrix4(p),s.identity(),a.copy(M.matrixWorld),a.premultiply(p),s.extractRotation(a),R.halfWidth.set(M.width*.5,0,0),R.halfHeight.set(0,M.height*.5,0),R.halfWidth.applyMatrix4(s),R.halfHeight.applyMatrix4(s),b++}else if(M.isPointLight){const R=i.point[u];R.position.setFromMatrixPosition(M.matrixWorld),R.position.applyMatrix4(p),u++}else if(M.isHemisphereLight){const R=i.hemi[g];R.direction.setFromMatrixPosition(M.matrixWorld),R.direction.transformDirection(p),g++}}}return{setup:o,setupView:c,state:i}}function xl(n){const e=new $m(n),t=[],i=[],r=[];function a(f){d.camera=f,t.length=0,i.length=0,r.length=0}function s(f){f.isLightProbeGrid?r.push(f):t.push(f)}function o(f){i.push(f)}function c(){e.setup(t),r.sort((f,h)=>f.priority-h.priority||f.id-h.id)}function l(f){e.setupView(t,f)}const d={lightsArray:t,shadowsArray:i,lightProbeGridArray:r,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:a,state:d,setupLights:c,setupLightsView:l,pushLight:s,pushShadow:o}}function Jm(n){let e=new WeakMap;function t(r,a=0){const s=e.get(r);let o;return s===void 0?(o=new xl(n),e.set(r,[o])):a>=s.length?(o=new xl(n),s.push(o)):o=s[a],o}function i(){e=new WeakMap}return{get:t,dispose:i}}const jm=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Qm=`uniform sampler2D shadow_pass;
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
}`,eg=[new X(1,0,0),new X(-1,0,0),new X(0,1,0),new X(0,-1,0),new X(0,0,1),new X(0,0,-1)],tg=[new X(0,-1,0),new X(0,-1,0),new X(0,0,1),new X(0,0,-1),new X(0,-1,0),new X(0,-1,0)],Ml=new at,Vn=new X,Ua=new X;function ig(n,e,t){let i=new sr;const r=new Oe,a=new Oe,s=new _t,o=new ah,c=new sh,l={},d=t.maxTextureSize,f={[ji]:Vt,[Vt]:ji,[wi]:wi},h=new Yt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Oe},radius:{value:4}},vertexShader:jm,fragmentShader:Qm}),u=h.clone();u.defines.HORIZONTAL_PASS=1;const v=new ei;v.setAttribute("position",new zi(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const b=new Ct(v,h),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Kn;let p=this.type;this.render=function(T,m,S){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||T.length===0)return;this.type===Dc&&(Ue("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Kn);const D=n.getRenderTarget(),P=n.getActiveCubeFace(),L=n.getActiveMipmapLevel(),F=n.state;F.setBlending(zt),F.buffers.depth.getReversed()===!0?F.buffers.color.setClear(0,0,0,0):F.buffers.color.setClear(1,1,1,1),F.buffers.depth.setTest(!0),F.setScissorTest(!1);const U=p!==this.type;U&&m.traverse(function(w){w.material&&(Array.isArray(w.material)?w.material.forEach(N=>N.needsUpdate=!0):w.material.needsUpdate=!0)});for(let w=0,N=T.length;w<N;w++){const B=T[w],z=B.shadow;if(z===void 0){Ue("WebGLShadowMap:",B,"has no shadow.");continue}if(z.autoUpdate===!1&&z.needsUpdate===!1)continue;r.copy(z.mapSize);const Q=z.getFrameExtents();r.multiply(Q),a.copy(z.mapSize),(r.x>d||r.y>d)&&(r.x>d&&(a.x=Math.floor(d/Q.x),r.x=a.x*Q.x,z.mapSize.x=a.x),r.y>d&&(a.y=Math.floor(d/Q.y),r.y=a.y*Q.y,z.mapSize.y=a.y));const A=n.state.buffers.depth.getReversed();if(z.camera._reversedDepth=A,z.map===null||U===!0){if(z.map!==null&&(z.map.depthTexture!==null&&(z.map.depthTexture.dispose(),z.map.depthTexture=null),z.map.dispose()),this.type===Wn){if(B.isPointLight){Ue("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}z.map=new Kt(r.x,r.y,{format:tn,type:Dt,minFilter:Tt,magFilter:Tt,generateMipmaps:!1}),z.map.texture.name=B.name+".shadowMap",z.map.depthTexture=new nn(r.x,r.y,Jt),z.map.depthTexture.name=B.name+".shadowMapDepth",z.map.depthTexture.format=Vi,z.map.depthTexture.compareFunction=null,z.map.depthTexture.minFilter=yt,z.map.depthTexture.magFilter=yt}else B.isPointLight?(z.map=new io(r.x),z.map.depthTexture=new rc(r.x,gi)):(z.map=new Kt(r.x,r.y),z.map.depthTexture=new nn(r.x,r.y,gi)),z.map.depthTexture.name=B.name+".shadowMap",z.map.depthTexture.format=Vi,this.type===Kn?(z.map.depthTexture.compareFunction=A?Wl:Hl,z.map.depthTexture.minFilter=Tt,z.map.depthTexture.magFilter=Tt):(z.map.depthTexture.compareFunction=null,z.map.depthTexture.minFilter=yt,z.map.depthTexture.magFilter=yt);z.camera.updateProjectionMatrix()}z.map.isWebGLCubeRenderTarget!==!0&&(z.map.width!==r.x||z.map.height!==r.y)&&z.map.setSize(r.x,r.y);const G=z.map.isWebGLCubeRenderTarget?6:z.getViewportCount();B.isPointLight!==!0&&z.updateMatrices(B,S);const V=(z.camera.layers.mask&4294967294)!==0?z.camera.layers:S.layers;for(let te=0;te<G;te++){const fe=z.getCamera(te);if(B.isPointLight){const H=z.camera,ae=z.matrix,pe=B.distance||H.far;pe!==H.far&&(H.far=pe,H.updateProjectionMatrix()),Vn.setFromMatrixPosition(B.matrixWorld),H.position.copy(Vn),Ua.copy(H.position),Ua.add(eg[te]),H.up.copy(tg[te]),H.lookAt(Ua),H.updateMatrixWorld(),ae.makeTranslation(-Vn.x,-Vn.y,-Vn.z),Ml.multiplyMatrices(H.projectionMatrix,H.matrixWorldInverse),z._frustum.setFromProjectionMatrix(Ml,H.coordinateSystem,H.reversedDepth)}if(z.map.isWebGLCubeRenderTarget)n.setRenderTarget(z.map,te),n.clear();else{te===0&&(n.setRenderTarget(z.map),n.clear());const H=z.getViewport(te);s.set(a.x*H.x,a.y*H.y,a.x*H.z,a.y*H.w),F.viewport(s)}i=z.getFrustum(te),M(m,S,fe,B,V,this.type)}z.isPointLightShadow!==!0&&this.type===Wn&&y(z,S),z.needsUpdate=!1}p=this.type,g.needsUpdate=!1,n.setRenderTarget(D,P,L)};function y(T,m){const S=e.update(b);h.defines.VSM_SAMPLES!==T.blurSamples&&(h.defines.VSM_SAMPLES=T.blurSamples,u.defines.VSM_SAMPLES=T.blurSamples,h.needsUpdate=!0,u.needsUpdate=!0),T.mapPass===null?T.mapPass=new Kt(r.x,r.y,{format:tn,type:Dt}):(T.mapPass.width!==T.map.width||T.mapPass.height!==T.map.height)&&T.mapPass.setSize(T.map.width,T.map.height),h.uniforms.shadow_pass.value=T.map.depthTexture,h.uniforms.resolution.value.set(T.map.width,T.map.height),h.uniforms.radius.value=T.radius,n.setRenderTarget(T.mapPass),n.clear(),n.renderBufferDirect(m,null,S,h,b,null),u.uniforms.shadow_pass.value=T.mapPass.texture,u.uniforms.resolution.value.set(T.map.width,T.map.height),u.uniforms.radius.value=T.radius,n.setRenderTarget(T.map),n.clear(),n.renderBufferDirect(m,null,S,u,b,null)}function C(T,m,S,D){let P=null;const L=S.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(L!==void 0)P=L;else if(P=S.isPointLight===!0?c:o,n.localClippingEnabled&&m.clipShadows===!0&&Array.isArray(m.clippingPlanes)&&m.clippingPlanes.length!==0||m.displacementMap&&m.displacementScale!==0||m.alphaMap&&m.alphaTest>0||m.map&&m.alphaTest>0||m.alphaToCoverage===!0){const F=P.uuid,U=m.uuid;let w=l[F];w===void 0&&(w={},l[F]=w);let N=w[U];N===void 0&&(N=P.clone(),w[U]=N,m.addEventListener("dispose",R)),P=N}if(P.visible=m.visible,P.wireframe=m.wireframe,D===Wn?P.side=m.shadowSide!==null?m.shadowSide:m.side:P.side=m.shadowSide!==null?m.shadowSide:f[m.side],P.alphaMap=m.alphaMap,P.alphaTest=m.alphaToCoverage===!0?.5:m.alphaTest,P.map=m.map,P.clipShadows=m.clipShadows,P.clippingPlanes=m.clippingPlanes,P.clipIntersection=m.clipIntersection,P.displacementMap=m.displacementMap,P.displacementScale=m.displacementScale,P.displacementBias=m.displacementBias,P.wireframeLinewidth=m.wireframeLinewidth,P.linewidth=m.linewidth,S.isPointLight===!0&&P.isMeshDistanceMaterial===!0){const F=n.properties.get(P);F.light=S}return P}function M(T,m,S,D,P,L){if(T.visible===!1)return;if(T.layers.test(P)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&L===Wn)&&(!T.frustumCulled||T.intersectsFrustum(i))){T.modelViewMatrix.multiplyMatrices(S.matrixWorldInverse,T.matrixWorld);const w=e.update(T),N=T.material;if(Array.isArray(N)){const B=w.groups;for(let z=0,Q=B.length;z<Q;z++){const A=B[z],G=N[A.materialIndex];if(G&&G.visible){const V=C(T,G,D,L);T.onBeforeShadow(n,T,m,S,w,V,A),n.renderBufferDirect(S,null,w,V,T,A),T.onAfterShadow(n,T,m,S,w,V,A)}}}else if(N.visible){const B=C(T,N,D,L);T.onBeforeShadow(n,T,m,S,w,B,null),n.renderBufferDirect(S,null,w,B,T,null),T.onAfterShadow(n,T,m,S,w,B,null)}}const U=T.children;for(let w=0,N=U.length;w<N;w++)M(U[w],m,S,D,P,L)}function R(T){T.target.removeEventListener("dispose",R);for(const S in l){const D=l[S],P=T.target.uuid;P in D&&(D[P].dispose(),delete D[P])}}}function ng(n,e){function t(){let I=!1;const ee=new _t;let $=null;const ge=new _t(0,0,0,0);return{setMask:function(ce){$!==ce&&!I&&(n.colorMask(ce,ce,ce,ce),$=ce)},setLocked:function(ce){I=ce},setClear:function(ce,me,Le,We,oe){oe===!0&&(ce*=We,me*=We,Le*=We),ee.set(ce,me,Le,We),ge.equals(ee)===!1&&(n.clearColor(ce,me,Le,We),ge.copy(ee))},reset:function(){I=!1,$=null,ge.set(-1,0,0,0)}}}function i(){let I=!1,ee=!1,$=null,ge=null,ce=null;return{setReversed:function(me){if(ee!==me){const Le=e.get("EXT_clip_control");me?Le.clipControlEXT(Le.LOWER_LEFT_EXT,Le.ZERO_TO_ONE_EXT):Le.clipControlEXT(Le.LOWER_LEFT_EXT,Le.NEGATIVE_ONE_TO_ONE_EXT),ee=me;const We=ce;ce=null,this.setClear(We)}},getReversed:function(){return ee},setTest:function(me){me?he(n.DEPTH_TEST):Re(n.DEPTH_TEST)},setMask:function(me){$!==me&&!I&&(n.depthMask(me),$=me)},setFunc:function(me){if(ee&&(me=ld[me]),ge!==me){switch(me){case Xa:n.depthFunc(n.NEVER);break;case qa:n.depthFunc(n.ALWAYS);break;case Ya:n.depthFunc(n.LESS);break;case Qn:n.depthFunc(n.LEQUAL);break;case Ka:n.depthFunc(n.EQUAL);break;case Za:n.depthFunc(n.GEQUAL);break;case $a:n.depthFunc(n.GREATER);break;case Ja:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}ge=me}},setLocked:function(me){I=me},setClear:function(me){ce!==me&&(ce=me,ee&&(me=1-me),n.clearDepth(me))},reset:function(){I=!1,$=null,ge=null,ce=null,ee=!1}}}function r(){let I=!1,ee=null,$=null,ge=null,ce=null,me=null,Le=null,We=null,oe=null;return{setTest:function(Ie){I||(Ie?he(n.STENCIL_TEST):Re(n.STENCIL_TEST))},setMask:function(Ie){ee!==Ie&&!I&&(n.stencilMask(Ie),ee=Ie)},setFunc:function(Ie,Ge,de){($!==Ie||ge!==Ge||ce!==de)&&(n.stencilFunc(Ie,Ge,de),$=Ie,ge=Ge,ce=de)},setOp:function(Ie,Ge,de){(me!==Ie||Le!==Ge||We!==de)&&(n.stencilOp(Ie,Ge,de),me=Ie,Le=Ge,We=de)},setLocked:function(Ie){I=Ie},setClear:function(Ie){oe!==Ie&&(n.clearStencil(Ie),oe=Ie)},reset:function(){I=!1,ee=null,$=null,ge=null,ce=null,me=null,Le=null,We=null,oe=null}}}const a=new t,s=new i,o=new r;let c={};const l=new WeakMap;let d={},f={},h={},u=new WeakMap,v=[],b=null,g=!1,p=null,y=null,C=null,M=null,R=null,T=null,m=null,S=new Ne(0,0,0),D=0,P=!1,L=null,F=null,U=null,w=null,N=null;const B=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let z=!1,Q=0;const A=n.getParameter(n.VERSION);A.indexOf("WebGL")!==-1?(Q=parseFloat(/^WebGL (\d)/.exec(A)[1]),z=Q>=1):A.indexOf("OpenGL ES")!==-1&&(Q=parseFloat(/^OpenGL ES (\d)/.exec(A)[1]),z=Q>=2);let G=null,V={};const te=n.getParameter(n.SCISSOR_BOX),fe=n.getParameter(n.VIEWPORT),H=new _t().fromArray(te),ae=new _t().fromArray(fe);function pe(I,ee,$,ge){const ce=new Uint8Array(4),me=n.createTexture();n.bindTexture(I,me),n.texParameteri(I,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(I,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Le=0;Le<$;Le++)I===n.TEXTURE_3D||I===n.TEXTURE_2D_ARRAY?n.texImage3D(ee,0,n.RGBA,1,1,ge,0,n.RGBA,n.UNSIGNED_BYTE,ce):n.texImage2D(ee+Le,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,ce);return me}const Me={};Me[n.TEXTURE_2D]=pe(n.TEXTURE_2D,n.TEXTURE_2D,1),Me[n.TEXTURE_CUBE_MAP]=pe(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),Me[n.TEXTURE_2D_ARRAY]=pe(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),Me[n.TEXTURE_3D]=pe(n.TEXTURE_3D,n.TEXTURE_3D,1,1),a.setClear(0,0,0,1),s.setClear(1),o.setClear(0),he(n.DEPTH_TEST),s.setFunc(Qn),ct(!1),je(vo),he(n.CULL_FACE),ze(zt);function he(I){d[I]!==!0&&(n.enable(I),d[I]=!0)}function Re(I){d[I]!==!1&&(n.disable(I),d[I]=!1)}function Ye(I,ee){return h[I]!==ee?(n.bindFramebuffer(I,ee),h[I]=ee,I===n.DRAW_FRAMEBUFFER&&(h[n.FRAMEBUFFER]=ee),I===n.FRAMEBUFFER&&(h[n.DRAW_FRAMEBUFFER]=ee),!0):!1}function ne(I,ee){let $=v,ge=!1;if(I){$=u.get(ee),$===void 0&&($=[],u.set(ee,$));const ce=I.textures;if($.length!==ce.length||$[0]!==n.COLOR_ATTACHMENT0){for(let me=0,Le=ce.length;me<Le;me++)$[me]=n.COLOR_ATTACHMENT0+me;$.length=ce.length,ge=!0}}else $[0]!==n.BACK&&($[0]=n.BACK,ge=!0);ge&&n.drawBuffers($)}function Ee(I){return b!==I?(n.useProgram(I),b=I,!0):!1}const Fe={[mi]:n.FUNC_ADD,[Fc]:n.FUNC_SUBTRACT,[Ic]:n.FUNC_REVERSE_SUBTRACT};Fe[Nc]=n.MIN,Fe[Uc]=n.MAX;const we={[Xn]:n.ZERO,[Oc]:n.ONE,[Bc]:n.SRC_COLOR,[Il]:n.SRC_ALPHA,[Vc]:n.SRC_ALPHA_SATURATE,[Wa]:n.DST_COLOR,[Ha]:n.DST_ALPHA,[Gc]:n.ONE_MINUS_SRC_COLOR,[Nl]:n.ONE_MINUS_SRC_ALPHA,[zc]:n.ONE_MINUS_DST_COLOR,[kc]:n.ONE_MINUS_DST_ALPHA,[Hc]:n.CONSTANT_COLOR,[Wc]:n.ONE_MINUS_CONSTANT_COLOR,[Xc]:n.CONSTANT_ALPHA,[qc]:n.ONE_MINUS_CONSTANT_ALPHA};function ze(I,ee,$,ge,ce,me,Le,We,oe,Ie){if(I===zt){g===!0&&(Re(n.BLEND),g=!1);return}if(g===!1&&(he(n.BLEND),g=!0),I!==Fl){if(I!==p||Ie!==P){if((y!==mi||R!==mi)&&(n.blendEquation(n.FUNC_ADD),y=mi,R=mi),Ie)switch(I){case Zn:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case _o:n.blendFunc(n.ONE,n.ONE);break;case So:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case xo:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:rt("WebGLState: Invalid blending: ",I);break}else switch(I){case Zn:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case _o:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case So:rt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case xo:rt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:rt("WebGLState: Invalid blending: ",I);break}C=null,M=null,T=null,m=null,S.set(0,0,0),D=0,p=I,P=Ie}return}ce=ce||ee,me=me||$,Le=Le||ge,(ee!==y||ce!==R)&&(n.blendEquationSeparate(Fe[ee],Fe[ce]),y=ee,R=ce),($!==C||ge!==M||me!==T||Le!==m)&&(n.blendFuncSeparate(we[$],we[ge],we[me],we[Le]),C=$,M=ge,T=me,m=Le),(We.equals(S)===!1||oe!==D)&&(n.blendColor(We.r,We.g,We.b,oe),S.copy(We),D=oe),p=I,P=!1}function Ze(I,ee){I.side===wi?Re(n.CULL_FACE):he(n.CULL_FACE);let $=I.side===Vt;ee&&($=!$),ct($),I.blending===Zn&&I.transparent===!1?ze(zt):ze(I.blending,I.blendEquation,I.blendSrc,I.blendDst,I.blendEquationAlpha,I.blendSrcAlpha,I.blendDstAlpha,I.blendColor,I.blendAlpha,I.premultipliedAlpha),s.setFunc(I.depthFunc),s.setTest(I.depthTest),s.setMask(I.depthWrite),a.setMask(I.colorWrite);const ge=I.stencilWrite;o.setTest(ge),ge&&(o.setMask(I.stencilWriteMask),o.setFunc(I.stencilFunc,I.stencilRef,I.stencilFuncMask),o.setOp(I.stencilFail,I.stencilZFail,I.stencilZPass)),it(I.polygonOffset,I.polygonOffsetFactor,I.polygonOffsetUnits),I.alphaToCoverage===!0?he(n.SAMPLE_ALPHA_TO_COVERAGE):Re(n.SAMPLE_ALPHA_TO_COVERAGE)}function ct(I){L!==I&&(I?n.frontFace(n.CW):n.frontFace(n.CCW),L=I)}function je(I){I!==Cc?(he(n.CULL_FACE),I!==F&&(I===vo?n.cullFace(n.BACK):I===Lc?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):Re(n.CULL_FACE),F=I}function ft(I){I!==U&&(z&&n.lineWidth(I),U=I)}function it(I,ee,$){I?(he(n.POLYGON_OFFSET_FILL),(w!==ee||N!==$)&&(w=ee,N=$,s.getReversed()&&(ee=-ee,$=-$),n.polygonOffset(ee,$))):Re(n.POLYGON_OFFSET_FILL)}function ht(I){I?he(n.SCISSOR_TEST):Re(n.SCISSOR_TEST)}function pt(I){I===void 0&&(I=n.TEXTURE0+B-1),G!==I&&(n.activeTexture(I),G=I)}function Be(I,ee,$){$===void 0&&(G===null?$=n.TEXTURE0+B-1:$=G);let ge=V[$];ge===void 0&&(ge={type:void 0,texture:void 0},V[$]=ge),(ge.type!==I||ge.texture!==ee)&&(G!==$&&(n.activeTexture($),G=$),n.bindTexture(I,ee||Me[I]),ge.type=I,ge.texture=ee)}function O(){const I=V[G];I!==void 0&&I.type!==void 0&&(n.bindTexture(I.type,null),I.type=void 0,I.texture=void 0)}function qe(){try{n.compressedTexImage2D(...arguments)}catch(I){rt("WebGLState:",I)}}function Ve(){try{n.compressedTexImage3D(...arguments)}catch(I){rt("WebGLState:",I)}}function _e(){try{n.texSubImage2D(...arguments)}catch(I){rt("WebGLState:",I)}}function ie(){try{n.texSubImage3D(...arguments)}catch(I){rt("WebGLState:",I)}}function Ke(){try{n.compressedTexSubImage2D(...arguments)}catch(I){rt("WebGLState:",I)}}function Se(){try{n.compressedTexSubImage3D(...arguments)}catch(I){rt("WebGLState:",I)}}function be(){try{n.texStorage2D(...arguments)}catch(I){rt("WebGLState:",I)}}function E(){try{n.texStorage3D(...arguments)}catch(I){rt("WebGLState:",I)}}function _(){try{n.texImage2D(...arguments)}catch(I){rt("WebGLState:",I)}}function W(){try{n.texImage3D(...arguments)}catch(I){rt("WebGLState:",I)}}function re(I){return f[I]!==void 0?f[I]:n.getParameter(I)}function J(I,ee){f[I]!==ee&&(n.pixelStorei(I,ee),f[I]=ee)}function se(I){H.equals(I)===!1&&(n.scissor(I.x,I.y,I.z,I.w),H.copy(I))}function le(I){ae.equals(I)===!1&&(n.viewport(I.x,I.y,I.z,I.w),ae.copy(I))}function Z(I,ee){let $=l.get(ee);$===void 0&&($=new WeakMap,l.set(ee,$));let ge=$.get(I);ge===void 0&&(ge=n.getUniformBlockIndex(ee,I.name),n.uniformBlockBinding(ee,ge,ge),$.set(I,ge))}function j(I,ee,$){const ce=l.get(ee).get(I);c[ce]!==$&&(n.bindBufferBase(n.UNIFORM_BUFFER,ce,$),c[ce]=$)}function ue(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),s.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),d={},f={},G=null,V={},h={},c={},u=new WeakMap,v=[],b=null,g=!1,p=null,y=null,C=null,M=null,R=null,T=null,m=null,S=new Ne(0,0,0),D=0,P=!1,L=null,F=null,U=null,w=null,N=null,H.set(0,0,n.canvas.width,n.canvas.height),ae.set(0,0,n.canvas.width,n.canvas.height),a.reset(),s.reset(),o.reset()}return{buffers:{color:a,depth:s,stencil:o},enable:he,disable:Re,bindFramebuffer:Ye,drawBuffers:ne,useProgram:Ee,setBlending:ze,setMaterial:Ze,setFlipSided:ct,setCullFace:je,setLineWidth:ft,setPolygonOffset:it,setScissorTest:ht,activeTexture:pt,bindTexture:Be,unbindTexture:O,compressedTexImage2D:qe,compressedTexImage3D:Ve,texImage2D:_,texImage3D:W,pixelStorei:J,getParameter:re,updateUBOMapping:Z,uniformBlockBinding:j,texStorage2D:be,texStorage3D:E,texSubImage2D:_e,texSubImage3D:ie,compressedTexSubImage2D:Ke,compressedTexSubImage3D:Se,scissor:se,viewport:le,reset:ue}}function rg(n,e,t,i,r,a,s){const o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new Oe,d=new WeakMap,f=new Set;let h;const u=new WeakMap,v=new Set,b=new FinalizationRegistry(E=>v.delete(E));let g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(E,_){return g?new OffscreenCanvas(E,_):ea("canvas")}function y(E,_,W){let re=1;const J=be(E);if((J.width>W||J.height>W)&&(re=W/Math.max(J.width,J.height)),re<1)if(typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&E instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&E instanceof ImageBitmap||typeof VideoFrame<"u"&&E instanceof VideoFrame){const se=Math.floor(re*J.width),le=Math.floor(re*J.height);h===void 0&&(h=p(se,le));const Z=_?p(se,le):h;return Z.width=se,Z.height=le,Z.getContext("2d").drawImage(E,0,0,se,le),Ue("WebGLRenderer: Texture has been resized from ("+J.width+"x"+J.height+") to ("+se+"x"+le+")."),Z}else return"data"in E&&Ue("WebGLRenderer: Image in DataTexture is too big ("+J.width+"x"+J.height+")."),E;return E}function C(E){return E.generateMipmaps}function M(E){n.generateMipmap(E)}function R(E){return E.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:E.isWebGL3DRenderTarget?n.TEXTURE_3D:E.isWebGLArrayRenderTarget||E.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function T(E,_,W,re,J,se=!1){if(E!==null){if(n[E]!==void 0)return n[E];Ue("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+E+"'")}let le;re&&(le=e.get("EXT_texture_norm16"),le||Ue("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let Z=_;if(_===n.RED&&(W===n.FLOAT&&(Z=n.R32F),W===n.HALF_FLOAT&&(Z=n.R16F),W===n.UNSIGNED_BYTE&&(Z=n.R8),W===n.UNSIGNED_SHORT&&le&&(Z=le.R16_EXT),W===n.SHORT&&le&&(Z=le.R16_SNORM_EXT)),_===n.RED_INTEGER&&(W===n.UNSIGNED_BYTE&&(Z=n.R8UI),W===n.UNSIGNED_SHORT&&(Z=n.R16UI),W===n.UNSIGNED_INT&&(Z=n.R32UI),W===n.BYTE&&(Z=n.R8I),W===n.SHORT&&(Z=n.R16I),W===n.INT&&(Z=n.R32I)),_===n.RG&&(W===n.FLOAT&&(Z=n.RG32F),W===n.HALF_FLOAT&&(Z=n.RG16F),W===n.UNSIGNED_BYTE&&(Z=n.RG8),W===n.UNSIGNED_SHORT&&le&&(Z=le.RG16_EXT),W===n.SHORT&&le&&(Z=le.RG16_SNORM_EXT)),_===n.RG_INTEGER&&(W===n.UNSIGNED_BYTE&&(Z=n.RG8UI),W===n.UNSIGNED_SHORT&&(Z=n.RG16UI),W===n.UNSIGNED_INT&&(Z=n.RG32UI),W===n.BYTE&&(Z=n.RG8I),W===n.SHORT&&(Z=n.RG16I),W===n.INT&&(Z=n.RG32I)),_===n.RGB_INTEGER&&(W===n.UNSIGNED_BYTE&&(Z=n.RGB8UI),W===n.UNSIGNED_SHORT&&(Z=n.RGB16UI),W===n.UNSIGNED_INT&&(Z=n.RGB32UI),W===n.BYTE&&(Z=n.RGB8I),W===n.SHORT&&(Z=n.RGB16I),W===n.INT&&(Z=n.RGB32I)),_===n.RGBA_INTEGER&&(W===n.UNSIGNED_BYTE&&(Z=n.RGBA8UI),W===n.UNSIGNED_SHORT&&(Z=n.RGBA16UI),W===n.UNSIGNED_INT&&(Z=n.RGBA32UI),W===n.BYTE&&(Z=n.RGBA8I),W===n.SHORT&&(Z=n.RGBA16I),W===n.INT&&(Z=n.RGBA32I)),_===n.RGB&&(W===n.UNSIGNED_SHORT&&le&&(Z=le.RGB16_EXT),W===n.SHORT&&le&&(Z=le.RGB16_SNORM_EXT),W===n.UNSIGNED_INT_5_9_9_9_REV&&(Z=n.RGB9_E5),W===n.UNSIGNED_INT_10F_11F_11F_REV&&(Z=n.R11F_G11F_B10F)),_===n.RGBA){const j=se?Qr:tt.getTransfer(J);W===n.FLOAT&&(Z=n.RGBA32F),W===n.HALF_FLOAT&&(Z=n.RGBA16F),W===n.UNSIGNED_BYTE&&(Z=j===lt?n.SRGB8_ALPHA8:n.RGBA8),W===n.UNSIGNED_SHORT&&le&&(Z=le.RGBA16_EXT),W===n.SHORT&&le&&(Z=le.RGBA16_SNORM_EXT),W===n.UNSIGNED_SHORT_4_4_4_4&&(Z=n.RGBA4),W===n.UNSIGNED_SHORT_5_5_5_1&&(Z=n.RGB5_A1)}return(Z===n.R16F||Z===n.R32F||Z===n.RG16F||Z===n.RG32F||Z===n.RGBA16F||Z===n.RGBA32F)&&e.get("EXT_color_buffer_float"),Z}function m(E,_){let W;return E?_===null||_===gi||_===en?W=n.DEPTH24_STENCIL8:_===Jt?W=n.DEPTH32F_STENCIL8:_===tr&&(W=n.DEPTH24_STENCIL8,Ue("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):_===null||_===gi||_===en?W=n.DEPTH_COMPONENT24:_===Jt?W=n.DEPTH_COMPONENT32F:_===tr&&(W=n.DEPTH_COMPONENT16),W}function S(E,_){return C(E)===!0||E.isFramebufferTexture&&E.minFilter!==yt&&E.minFilter!==Tt?Math.log2(Math.max(_.width,_.height))+1:E.mipmaps.length>0?E.mipmaps.length:E.isCompressedTexture&&Array.isArray(E.image)?_.mipmaps.length:1}function D(E){const _=new WeakRef(E);i.get(E).__ref=_,v.add(_),b.register(E,_,_)}function P(E){const _=i.get(E).__ref;_!==void 0&&(v.delete(_),b.unregister(_))}function L(E){U(E.target)}function F(E){w(E.target)}function U(E){E.removeEventListener("dispose",L),P(E),B(E),E.isVideoTexture&&d.delete(E),E.isHTMLTexture&&f.delete(E)}function w(E){E.removeEventListener("dispose",F),P(E),Q(E)}function N(){for(const E of v){const _=E.deref();_!==void 0&&(_.isRenderTarget===!0?w(_):U(_))}v.clear(),f.clear()}function B(E){const _=i.get(E);if(_.__webglInit===void 0)return;const W=E.source,re=u.get(W);if(re){const J=re[_.__cacheKey];J.usedTimes--,J.usedTimes===0&&z(E),Object.keys(re).length===0&&u.delete(W)}i.remove(E)}function z(E){const _=i.get(E);n.deleteTexture(_.__webglTexture);const W=E.source,re=u.get(W);delete re[_.__cacheKey],s.memory.textures--}function Q(E){const _=i.get(E);_.__depthDisposeCallback&&_.__depthDisposeCallback();const W=E.depthTexture;if(W&&W.renderTarget===E&&U(W),E.isWebGLCubeRenderTarget)for(let J=0;J<6;J++){if(Array.isArray(_.__webglFramebuffer[J]))for(let se=0;se<_.__webglFramebuffer[J].length;se++)n.deleteFramebuffer(_.__webglFramebuffer[J][se]);else n.deleteFramebuffer(_.__webglFramebuffer[J]);_.__webglDepthbuffer&&n.deleteRenderbuffer(_.__webglDepthbuffer[J])}else{if(Array.isArray(_.__webglFramebuffer))for(let J=0;J<_.__webglFramebuffer.length;J++)n.deleteFramebuffer(_.__webglFramebuffer[J]);else n.deleteFramebuffer(_.__webglFramebuffer);if(_.__webglDepthbuffer&&n.deleteRenderbuffer(_.__webglDepthbuffer),_.__webglMultisampledFramebuffer&&n.deleteFramebuffer(_.__webglMultisampledFramebuffer),_.__webglColorRenderbuffer)for(let J=0;J<_.__webglColorRenderbuffer.length;J++)_.__webglColorRenderbuffer[J]&&n.deleteRenderbuffer(_.__webglColorRenderbuffer[J]);_.__webglDepthRenderbuffer&&n.deleteRenderbuffer(_.__webglDepthRenderbuffer)}const re=E.textures;for(let J=0,se=re.length;J<se;J++){const le=i.get(re[J]);le.__webglTexture&&(n.deleteTexture(le.__webglTexture),s.memory.textures--),i.remove(re[J])}i.remove(E)}let A=0;function G(){A=0}function V(){return A}function te(E){A=E}function fe(){const E=A;return E>=r.maxTextures&&Ue("WebGLTextures: Trying to use "+(E+1)+" texture units while this GPU supports only "+r.maxTextures),A+=1,E}function H(E){const _=[];return _.push(E.wrapS),_.push(E.wrapT),_.push(E.wrapR||0),_.push(E.magFilter),_.push(E.minFilter),_.push(E.anisotropy),_.push(E.internalFormat),_.push(E.format),_.push(E.type),_.push(E.generateMipmaps),_.push(E.mipmapsAutoUpdate),_.push(E.premultiplyAlpha),_.push(E.flipY),_.push(E.unpackAlignment),_.push(E.colorSpace),_.join()}function ae(E,_){const W=i.get(E);if(E.isVideoTexture&&Ke(E),E.isRenderTargetTexture===!1&&E.isExternalTexture!==!0&&E.version>0&&W.__version!==E.version){const re=E.image;if(re===null)Ue("WebGLRenderer: Texture marked for update but no image data found.");else if(re.complete===!1)Ue("WebGLRenderer: Texture marked for update but image is incomplete");else{Ze(W,E,_);return}}else E.isExternalTexture&&(W.__webglTexture=E.sourceTexture?E.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,W.__webglTexture,n.TEXTURE0+_)}function pe(E,_){const W=i.get(E);if(E.isRenderTargetTexture===!1&&E.version>0&&W.__version!==E.version){Ze(W,E,_);return}else E.isExternalTexture&&(W.__webglTexture=E.sourceTexture?E.sourceTexture:null);t.bindTexture(n.TEXTURE_2D_ARRAY,W.__webglTexture,n.TEXTURE0+_)}function Me(E,_){const W=i.get(E);if(E.isRenderTargetTexture===!1&&E.version>0&&W.__version!==E.version){Ze(W,E,_);return}t.bindTexture(n.TEXTURE_3D,W.__webglTexture,n.TEXTURE0+_)}function he(E,_){const W=i.get(E);if(E.version>0&&W.__version!==E.version){ct(W,E,_);return}t.bindTexture(n.TEXTURE_CUBE_MAP,W.__webglTexture,n.TEXTURE0+_)}const Re={[Qi]:n.REPEAT,[oi]:n.CLAMP_TO_EDGE,[ja]:n.MIRRORED_REPEAT},Ye={[yt]:n.NEAREST,[Zc]:n.NEAREST_MIPMAP_NEAREST,[hr]:n.NEAREST_MIPMAP_LINEAR,[Tt]:n.LINEAR,[da]:n.LINEAR_MIPMAP_NEAREST,[Ai]:n.LINEAR_MIPMAP_LINEAR},ne={[Qc]:n.NEVER,[Xl]:n.ALWAYS,[ed]:n.LESS,[Hl]:n.LEQUAL,[td]:n.EQUAL,[Wl]:n.GEQUAL,[id]:n.GREATER,[nd]:n.NOTEQUAL};function Ee(E,_){if(_.type===Jt&&e.has("OES_texture_float_linear")===!1&&(_.magFilter===Tt||_.magFilter===da||_.magFilter===hr||_.magFilter===Ai||_.minFilter===Tt||_.minFilter===da||_.minFilter===hr||_.minFilter===Ai)&&Ue("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(E,n.TEXTURE_WRAP_S,Re[_.wrapS]),n.texParameteri(E,n.TEXTURE_WRAP_T,Re[_.wrapT]),(E===n.TEXTURE_3D||E===n.TEXTURE_2D_ARRAY)&&n.texParameteri(E,n.TEXTURE_WRAP_R,Re[_.wrapR]),n.texParameteri(E,n.TEXTURE_MAG_FILTER,Ye[_.magFilter]),n.texParameteri(E,n.TEXTURE_MIN_FILTER,Ye[_.minFilter]),_.compareFunction&&(n.texParameteri(E,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(E,n.TEXTURE_COMPARE_FUNC,ne[_.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(_.magFilter===yt||_.minFilter!==hr&&_.minFilter!==Ai||_.type===Jt&&e.has("OES_texture_float_linear")===!1)return;if(_.anisotropy>1||i.get(_).__currentAnisotropy){const W=e.get("EXT_texture_filter_anisotropic");n.texParameterf(E,W.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(_.anisotropy,r.getMaxAnisotropy())),i.get(_).__currentAnisotropy=_.anisotropy}}}function Fe(E,_){let W=!1;E.__webglInit===void 0&&(E.__webglInit=!0,_.addEventListener("dispose",L),D(_));const re=_.source;let J=u.get(re);J===void 0&&(J={},u.set(re,J));const se=H(_);if(se!==E.__cacheKey){J[se]===void 0&&(J[se]={texture:n.createTexture(),usedTimes:0},s.memory.textures++,W=!0),J[se].usedTimes++;const le=J[E.__cacheKey];le!==void 0&&(J[E.__cacheKey].usedTimes--,le.usedTimes===0&&z(_)),E.__cacheKey=se,E.__webglTexture=J[se].texture}return W}function we(E,_,W){return Math.floor(Math.floor(E/W)/_)}function ze(E,_,W,re){const se=E.updateRanges;if(se.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,_.width,_.height,W,re,_.data);else{se.sort((I,ee)=>I.start-ee.start);let le=0;for(let I=1;I<se.length;I++){const ee=se[le],$=se[I],ge=ee.start+ee.count,ce=we($.start,_.width,4),me=we(ee.start,_.width,4);$.start<=ge+1&&ce===me&&we($.start+$.count-1,_.width,4)===ce?ee.count=Math.max(ee.count,$.start+$.count-ee.start):(++le,se[le]=$)}se.length=le+1;const Z=t.getParameter(n.UNPACK_ROW_LENGTH),j=t.getParameter(n.UNPACK_SKIP_PIXELS),ue=t.getParameter(n.UNPACK_SKIP_ROWS);t.pixelStorei(n.UNPACK_ROW_LENGTH,_.width);for(let I=0,ee=se.length;I<ee;I++){const $=se[I],ge=Math.floor($.start/4),ce=Math.ceil($.count/4),me=ge%_.width,Le=Math.floor(ge/_.width),We=ce,oe=1;t.pixelStorei(n.UNPACK_SKIP_PIXELS,me),t.pixelStorei(n.UNPACK_SKIP_ROWS,Le),t.texSubImage2D(n.TEXTURE_2D,0,me,Le,We,oe,W,re,_.data)}E.clearUpdateRanges(),t.pixelStorei(n.UNPACK_ROW_LENGTH,Z),t.pixelStorei(n.UNPACK_SKIP_PIXELS,j),t.pixelStorei(n.UNPACK_SKIP_ROWS,ue)}}function Ze(E,_,W){let re=n.TEXTURE_2D;(_.isDataArrayTexture||_.isCompressedArrayTexture)&&(re=n.TEXTURE_2D_ARRAY),_.isData3DTexture&&(re=n.TEXTURE_3D);const J=Fe(E,_),se=_.source;t.bindTexture(re,E.__webglTexture,n.TEXTURE0+W);const le=i.get(se);if(se.version!==le.__version||J===!0){if(t.activeTexture(n.TEXTURE0+W),(typeof ImageBitmap<"u"&&_.image instanceof ImageBitmap)===!1){const oe=tt.getPrimaries(tt.workingColorSpace),Ie=_.colorSpace===Gi?null:tt.getPrimaries(_.colorSpace),Ge=_.colorSpace===Gi||oe===Ie?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,_.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,_.premultiplyAlpha),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ge)}t.pixelStorei(n.UNPACK_ALIGNMENT,_.unpackAlignment);let j=y(_.image,!1,r.maxTextureSize);j=Se(_,j);const ue=a.convert(_.format,_.colorSpace),I=a.convert(_.type);let ee=T(_.internalFormat,ue,I,_.normalized,_.colorSpace,_.isVideoTexture);Ee(re,_);let $;const ge=_.mipmaps,ce=_.isVideoTexture!==!0,me=le.__version===void 0||J===!0,Le=se.dataReady,We=S(_,j);if(_.isDepthTexture)ee=m(_.format===Ri,_.type),me&&(ce?t.texStorage2D(n.TEXTURE_2D,1,ee,j.width,j.height):t.texImage2D(n.TEXTURE_2D,0,ee,j.width,j.height,0,ue,I,null));else if(_.isDataTexture)if(ge.length>0){ce&&me&&t.texStorage2D(n.TEXTURE_2D,We,ee,ge[0].width,ge[0].height);for(let oe=0,Ie=ge.length;oe<Ie;oe++)$=ge[oe],ce?Le&&t.texSubImage2D(n.TEXTURE_2D,oe,0,0,$.width,$.height,ue,I,$.data):t.texImage2D(n.TEXTURE_2D,oe,ee,$.width,$.height,0,ue,I,$.data);_.generateMipmaps=!1}else ce?(me&&t.texStorage2D(n.TEXTURE_2D,We,ee,j.width,j.height),Le&&ze(_,j,ue,I)):t.texImage2D(n.TEXTURE_2D,0,ee,j.width,j.height,0,ue,I,j.data);else if(_.isCompressedTexture)if(_.isCompressedArrayTexture){ce&&me&&t.texStorage3D(n.TEXTURE_2D_ARRAY,We,ee,ge[0].width,ge[0].height,j.depth);for(let oe=0,Ie=ge.length;oe<Ie;oe++)if($=ge[oe],_.format!==li)if(ue!==null)if(ce){if(Le)if(_.layerUpdates.size>0){const Ge=el($.width,$.height,_.format,_.type);for(const de of _.layerUpdates){const ke=$.data.subarray(de*Ge/$.data.BYTES_PER_ELEMENT,(de+1)*Ge/$.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,oe,0,0,de,$.width,$.height,1,ue,ke)}}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,oe,0,0,0,$.width,$.height,j.depth,ue,$.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,oe,ee,$.width,$.height,j.depth,0,$.data,0,0);else Ue("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ce?Le&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,oe,0,0,0,$.width,$.height,j.depth,ue,I,$.data):t.texImage3D(n.TEXTURE_2D_ARRAY,oe,ee,$.width,$.height,j.depth,0,ue,I,$.data);_.layerUpdates.size>0&&_.clearLayerUpdates()}else{ce&&me&&t.texStorage2D(n.TEXTURE_2D,We,ee,ge[0].width,ge[0].height);for(let oe=0,Ie=ge.length;oe<Ie;oe++)$=ge[oe],_.format!==li?ue!==null?ce?Le&&t.compressedTexSubImage2D(n.TEXTURE_2D,oe,0,0,$.width,$.height,ue,$.data):t.compressedTexImage2D(n.TEXTURE_2D,oe,ee,$.width,$.height,0,$.data):Ue("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ce?Le&&t.texSubImage2D(n.TEXTURE_2D,oe,0,0,$.width,$.height,ue,I,$.data):t.texImage2D(n.TEXTURE_2D,oe,ee,$.width,$.height,0,ue,I,$.data)}else if(_.isDataArrayTexture)if(ce){if(me&&t.texStorage3D(n.TEXTURE_2D_ARRAY,We,ee,j.width,j.height,j.depth),Le)if(_.layerUpdates.size>0){const oe=el(j.width,j.height,_.format,_.type);for(const Ie of _.layerUpdates){const Ge=j.data.subarray(Ie*oe/j.data.BYTES_PER_ELEMENT,(Ie+1)*oe/j.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,Ie,j.width,j.height,1,ue,I,Ge)}_.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,j.width,j.height,j.depth,ue,I,j.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,ee,j.width,j.height,j.depth,0,ue,I,j.data);else if(_.isData3DTexture)ce?(me&&t.texStorage3D(n.TEXTURE_3D,We,ee,j.width,j.height,j.depth),Le&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,j.width,j.height,j.depth,ue,I,j.data)):t.texImage3D(n.TEXTURE_3D,0,ee,j.width,j.height,j.depth,0,ue,I,j.data);else if(_.isFramebufferTexture){if(me)if(ce)t.texStorage2D(n.TEXTURE_2D,We,ee,j.width,j.height);else{let oe=j.width,Ie=j.height;for(let Ge=0;Ge<We;Ge++)t.texImage2D(n.TEXTURE_2D,Ge,ee,oe,Ie,0,ue,I,null),oe>>=1,Ie>>=1}}else if(_.isHTMLTexture){if("texElementImage2D"in n){const oe=n.canvas;if(oe.hasAttribute("layoutsubtree")||oe.setAttribute("layoutsubtree","true"),j.parentNode!==oe){oe.appendChild(j),f.add(_),oe.onpaint=Ie=>{const Ge=Ie.changedElements;for(const de of f)Ge.includes(de.image)&&(de.needsUpdate=!0)},oe.requestPaint();return}if(n.texElementImage2D.length===3)n.texElementImage2D(n.TEXTURE_2D,n.RGBA8,j);else{const Ge=n.RGBA,de=n.RGBA,ke=n.UNSIGNED_BYTE;n.texElementImage2D(n.TEXTURE_2D,0,Ge,de,ke,j)}n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(ge.length>0){if(ce&&me){const oe=be(ge[0]);t.texStorage2D(n.TEXTURE_2D,We,ee,oe.width,oe.height)}for(let oe=0,Ie=ge.length;oe<Ie;oe++)$=ge[oe],ce?Le&&t.texSubImage2D(n.TEXTURE_2D,oe,0,0,ue,I,$):t.texImage2D(n.TEXTURE_2D,oe,ee,ue,I,$);_.generateMipmaps=!1}else if(ce){if(me){const oe=be(j);t.texStorage2D(n.TEXTURE_2D,We,ee,oe.width,oe.height)}Le&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,ue,I,j)}else t.texImage2D(n.TEXTURE_2D,0,ee,ue,I,j);C(_)&&_.mipmapsAutoUpdate===!0&&M(re),le.__version=se.version,_.onUpdate&&_.onUpdate(_)}E.__version=_.version}function ct(E,_,W){if(_.image.length!==6)return;const re=Fe(E,_),J=_.source;t.bindTexture(n.TEXTURE_CUBE_MAP,E.__webglTexture,n.TEXTURE0+W);const se=i.get(J);if(J.version!==se.__version||re===!0){t.activeTexture(n.TEXTURE0+W);const le=tt.getPrimaries(tt.workingColorSpace),Z=_.colorSpace===Gi?null:tt.getPrimaries(_.colorSpace),j=_.colorSpace===Gi||le===Z?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,_.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,_.premultiplyAlpha),t.pixelStorei(n.UNPACK_ALIGNMENT,_.unpackAlignment),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,j);const ue=_.isCompressedTexture||_.image[0].isCompressedTexture,I=_.image[0]&&_.image[0].isDataTexture,ee=[];for(let de=0;de<6;de++)!ue&&!I?ee[de]=y(_.image[de],!0,r.maxCubemapSize):ee[de]=I?_.image[de].image:_.image[de],ee[de]=Se(_,ee[de]);const $=ee[0],ge=a.convert(_.format,_.colorSpace),ce=a.convert(_.type);let me=T(_.internalFormat,ge,ce,_.normalized,_.colorSpace);const Le=_.isVideoTexture!==!0,We=se.__version===void 0||re===!0,oe=J.dataReady;let Ie=S(_,$);Ee(n.TEXTURE_CUBE_MAP,_);let Ge;if(_.isDepthTexture){if(me=m(_.format===Ri,_.type),We)if(Le)t.texStorage2D(n.TEXTURE_CUBE_MAP,1,me,$.width,$.height);else for(let de=0;de<6;de++)t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+de,0,me,$.width,$.height,0,ge,ce,null)}else if(ue){Le&&We&&t.texStorage2D(n.TEXTURE_CUBE_MAP,Ie,me,$.width,$.height);for(let de=0;de<6;de++){Ge=ee[de].mipmaps;for(let ke=0;ke<Ge.length;ke++){const vt=Ge[ke];_.format!==li?ge!==null?Le?oe&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+de,ke,0,0,vt.width,vt.height,ge,vt.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+de,ke,me,vt.width,vt.height,0,vt.data):Ue("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Le?oe&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+de,ke,0,0,vt.width,vt.height,ge,ce,vt.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+de,ke,me,vt.width,vt.height,0,ge,ce,vt.data)}}}else{if(Ge=_.mipmaps,Le&&We){Ge.length>0&&Ie++;const de=be(ee[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,Ie,me,de.width,de.height)}for(let de=0;de<6;de++)if(I){Le?oe&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+de,0,0,0,ee[de].width,ee[de].height,ge,ce,ee[de].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+de,0,me,ee[de].width,ee[de].height,0,ge,ce,ee[de].data);for(let ke=0;ke<Ge.length;ke++){const Ft=Ge[ke].image[de].image;Le?oe&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+de,ke+1,0,0,Ft.width,Ft.height,ge,ce,Ft.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+de,ke+1,me,Ft.width,Ft.height,0,ge,ce,Ft.data)}}else{Le?oe&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+de,0,0,0,ge,ce,ee[de]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+de,0,me,ge,ce,ee[de]);for(let ke=0;ke<Ge.length;ke++){const vt=Ge[ke];Le?oe&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+de,ke+1,0,0,ge,ce,vt.image[de]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+de,ke+1,me,ge,ce,vt.image[de])}}}C(_)&&_.mipmapsAutoUpdate===!0&&M(n.TEXTURE_CUBE_MAP),se.__version=J.version,_.onUpdate&&_.onUpdate(_)}E.__version=_.version}function je(E,_,W,re,J,se){const le=a.convert(W.format,W.colorSpace),Z=a.convert(W.type),j=T(W.internalFormat,le,Z,W.normalized,W.colorSpace),ue=i.get(_),I=i.get(W);if(I.__renderTarget=_,!ue.__hasExternalTextures){const ee=Math.max(1,_.width>>se),$=Math.max(1,_.height>>se);J===n.TEXTURE_3D||J===n.TEXTURE_2D_ARRAY?t.texImage3D(J,se,j,ee,$,_.depth,0,le,Z,null):t.texImage2D(J,se,j,ee,$,0,le,Z,null)}t.bindFramebuffer(n.FRAMEBUFFER,E),ie(_)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,re,J,I.__webglTexture,0,_e(_)):(J===n.TEXTURE_2D||J>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&J<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,re,J,I.__webglTexture,se),t.bindFramebuffer(n.FRAMEBUFFER,null)}function ft(E,_,W){if(n.bindRenderbuffer(n.RENDERBUFFER,E),_.depthBuffer){const re=_.depthTexture,J=re&&re.isDepthTexture?re.type:null,se=m(_.stencilBuffer,J),le=_.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;ie(_)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,_e(_),se,_.width,_.height):W?n.renderbufferStorageMultisample(n.RENDERBUFFER,_e(_),se,_.width,_.height):n.renderbufferStorage(n.RENDERBUFFER,se,_.width,_.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,le,n.RENDERBUFFER,E)}else{const re=_.textures;for(let J=0;J<re.length;J++){const se=re[J],le=a.convert(se.format,se.colorSpace),Z=a.convert(se.type),j=T(se.internalFormat,le,Z,se.normalized,se.colorSpace);ie(_)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,_e(_),j,_.width,_.height):W?n.renderbufferStorageMultisample(n.RENDERBUFFER,_e(_),j,_.width,_.height):n.renderbufferStorage(n.RENDERBUFFER,j,_.width,_.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function it(E,_,W){const re=_.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(n.FRAMEBUFFER,E),!(_.depthTexture&&_.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");const J=i.get(_.depthTexture);J.__renderTarget=_;const se=re?_.depthTexture.image[0]:_.depthTexture.image;(!J.__webglTexture||se.width!==_.width||se.height!==_.height)&&(se.width=_.width,se.height=_.height,_.depthTexture.needsUpdate=!0),re?he(_.depthTexture,0):ae(_.depthTexture,0);const le=J.__webglTexture,Z=_e(_),j=re?n.TEXTURE_CUBE_MAP_POSITIVE_X+W:n.TEXTURE_2D,ue=_.depthTexture.format===Ri?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(_.depthTexture.format===Vi)ie(_)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ue,j,le,0,Z):n.framebufferTexture2D(n.FRAMEBUFFER,ue,j,le,0);else if(_.depthTexture.format===Ri)ie(_)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ue,j,le,0,Z):n.framebufferTexture2D(n.FRAMEBUFFER,ue,j,le,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function ht(E){const _=i.get(E),W=E.isWebGLCubeRenderTarget===!0;if(_.__boundDepthTexture!==E.depthTexture){const re=E.depthTexture;if(_.__depthDisposeCallback&&_.__depthDisposeCallback(),re){const J=()=>{delete _.__boundDepthTexture,delete _.__depthDisposeCallback,re.removeEventListener("dispose",J)};re.addEventListener("dispose",J),_.__depthDisposeCallback=J}_.__boundDepthTexture=re}if(E.depthTexture&&!_.__autoAllocateDepthBuffer)if(W)for(let re=0;re<6;re++)it(_.__webglFramebuffer[re],E,re);else E.texture.mipmaps.length>0?it(_.__webglFramebuffer[0],E,0):it(_.__webglFramebuffer,E,0);else if(W){_.__webglDepthbuffer=[];for(let re=0;re<6;re++)if(t.bindFramebuffer(n.FRAMEBUFFER,_.__webglFramebuffer[re]),_.__webglDepthbuffer[re]===void 0)_.__webglDepthbuffer[re]=n.createRenderbuffer(),ft(_.__webglDepthbuffer[re],E,!1);else{const J=E.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,se=_.__webglDepthbuffer[re];n.bindRenderbuffer(n.RENDERBUFFER,se),n.framebufferRenderbuffer(n.FRAMEBUFFER,J,n.RENDERBUFFER,se)}}else if(E.texture.mipmaps.length>0?t.bindFramebuffer(n.FRAMEBUFFER,_.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,_.__webglFramebuffer),_.__webglDepthbuffer===void 0)_.__webglDepthbuffer=n.createRenderbuffer(),ft(_.__webglDepthbuffer,E,!1);else{const J=E.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,se=_.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,se),n.framebufferRenderbuffer(n.FRAMEBUFFER,J,n.RENDERBUFFER,se)}t.bindFramebuffer(n.FRAMEBUFFER,null)}function pt(E,_,W){const re=i.get(E);_!==void 0&&je(re.__webglFramebuffer,E,E.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),W!==void 0&&ht(E)}function Be(E){const _=E.texture,W=i.get(E),re=i.get(_);E.addEventListener("dispose",F),D(E);const J=E.textures,se=E.isWebGLCubeRenderTarget===!0,le=J.length>1;if(le||(re.__webglTexture===void 0&&(re.__webglTexture=n.createTexture()),re.__version=_.version,s.memory.textures++),se){W.__webglFramebuffer=[];for(let Z=0;Z<6;Z++)if(_.mipmaps.length>0){W.__webglFramebuffer[Z]=[];for(let j=0;j<_.mipmaps.length;j++)W.__webglFramebuffer[Z][j]=n.createFramebuffer()}else W.__webglFramebuffer[Z]=n.createFramebuffer()}else{if(_.mipmaps.length>0){W.__webglFramebuffer=[];for(let Z=0;Z<_.mipmaps.length;Z++)W.__webglFramebuffer[Z]=n.createFramebuffer()}else W.__webglFramebuffer=n.createFramebuffer();if(le)for(let Z=0,j=J.length;Z<j;Z++){const ue=i.get(J[Z]);ue.__webglTexture===void 0&&(ue.__webglTexture=n.createTexture(),s.memory.textures++)}if(E.samples>0&&ie(E)===!1){W.__webglMultisampledFramebuffer=n.createFramebuffer(),W.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,W.__webglMultisampledFramebuffer);for(let Z=0;Z<J.length;Z++){const j=J[Z];W.__webglColorRenderbuffer[Z]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,W.__webglColorRenderbuffer[Z]);const ue=a.convert(j.format,j.colorSpace),I=a.convert(j.type),ee=T(j.internalFormat,ue,I,j.normalized,j.colorSpace,E.isXRRenderTarget===!0),$=_e(E);n.renderbufferStorageMultisample(n.RENDERBUFFER,$,ee,E.width,E.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Z,n.RENDERBUFFER,W.__webglColorRenderbuffer[Z])}n.bindRenderbuffer(n.RENDERBUFFER,null),E.depthBuffer&&(W.__webglDepthRenderbuffer=n.createRenderbuffer(),ft(W.__webglDepthRenderbuffer,E,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(se){t.bindTexture(n.TEXTURE_CUBE_MAP,re.__webglTexture),Ee(n.TEXTURE_CUBE_MAP,_);for(let Z=0;Z<6;Z++)if(_.mipmaps.length>0)for(let j=0;j<_.mipmaps.length;j++)je(W.__webglFramebuffer[Z][j],E,_,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+Z,j);else je(W.__webglFramebuffer[Z],E,_,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0);C(_)?M(n.TEXTURE_CUBE_MAP):_.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,_.mipmaps.length-1),t.unbindTexture()}else if(le){for(let Z=0,j=J.length;Z<j;Z++){const ue=J[Z],I=i.get(ue);let ee=n.TEXTURE_2D;(E.isWebGL3DRenderTarget||E.isWebGLArrayRenderTarget)&&(ee=E.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(ee,I.__webglTexture),Ee(ee,ue),je(W.__webglFramebuffer,E,ue,n.COLOR_ATTACHMENT0+Z,ee,0),C(ue)&&M(ee)}t.unbindTexture()}else{let Z=n.TEXTURE_2D;if((E.isWebGL3DRenderTarget||E.isWebGLArrayRenderTarget)&&(Z=E.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(Z,re.__webglTexture),Ee(Z,_),_.mipmaps.length>0)for(let j=0;j<_.mipmaps.length;j++)je(W.__webglFramebuffer[j],E,_,n.COLOR_ATTACHMENT0,Z,j);else je(W.__webglFramebuffer,E,_,n.COLOR_ATTACHMENT0,Z,0);C(_)?M(Z):_.mipmaps.length>0&&n.texParameteri(Z,n.TEXTURE_MAX_LEVEL,_.mipmaps.length-1),t.unbindTexture()}E.depthBuffer&&ht(E)}function O(E){const _=E.textures;for(let W=0,re=_.length;W<re;W++){const J=_[W];if(C(J)&&J.mipmapsAutoUpdate===!0){const se=R(E),le=i.get(J).__webglTexture;t.bindTexture(se,le),M(se),t.unbindTexture()}}}const qe=[];function Ve(E){if(E.samples>0){if(ie(E)===!1){const _=E.textures,W=E.width,re=E.height;let J=n.COLOR_BUFFER_BIT;const se=E.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,le=i.get(E),Z=_.length>1;if(Z)for(let ue=0;ue<_.length;ue++)t.bindFramebuffer(n.FRAMEBUFFER,le.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ue,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,le.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+ue,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,le.__webglMultisampledFramebuffer),E.texture.mipmaps.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,le.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,le.__webglFramebuffer);for(let ue=0;ue<_.length;ue++){if(E.resolveDepthBuffer&&(E.depthBuffer&&(J|=n.DEPTH_BUFFER_BIT),E.stencilBuffer&&E.resolveStencilBuffer&&(J|=n.STENCIL_BUFFER_BIT)),Z){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,le.__webglColorRenderbuffer[ue]);const I=i.get(_[ue]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,I,0)}n.blitFramebuffer(0,0,W,re,0,0,W,re,J,n.NEAREST),c===!0&&(qe.length=0,qe.push(n.COLOR_ATTACHMENT0+ue),E.depthBuffer&&E.storeMultisampledDepthBuffer===!1&&qe.push(se),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,qe))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),Z)for(let ue=0;ue<_.length;ue++){t.bindFramebuffer(n.FRAMEBUFFER,le.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ue,n.RENDERBUFFER,le.__webglColorRenderbuffer[ue]);const I=i.get(_[ue]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,le.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+ue,n.TEXTURE_2D,I,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,le.__webglMultisampledFramebuffer)}else if(E.depthBuffer&&E.storeMultisampledDepthBuffer===!1&&c){const _=E.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[_])}}}function _e(E){return Math.min(r.maxSamples,E.samples)}function ie(E){const _=i.get(E);return E.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&_.__useRenderToTexture!==!1}function Ke(E){const _=s.render.frame;d.get(E)!==_&&(d.set(E,_),E.update())}function Se(E,_){const W=E.colorSpace,re=E.format,J=E.type;return E.isCompressedTexture===!0||E.isVideoTexture===!0||W!==nr&&W!==Gi&&(tt.getTransfer(W)===lt?(re!==li||J!==qt)&&Ue("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):rt("WebGLTextures: Unsupported texture color space:",W)),_}function be(E){return typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement?(l.width=E.naturalWidth||E.width,l.height=E.naturalHeight||E.height):typeof VideoFrame<"u"&&E instanceof VideoFrame?(l.width=E.displayWidth,l.height=E.displayHeight):(l.width=E.width,l.height=E.height),l}this.allocateTextureUnit=fe,this.resetTextureUnits=G,this.getTextureUnits=V,this.setTextureUnits=te,this.setTexture2D=ae,this.setTexture2DArray=pe,this.setTexture3D=Me,this.setTextureCube=he,this.rebindTextures=pt,this.setupRenderTarget=Be,this.updateRenderTargetMipmap=O,this.updateMultisampleRenderTarget=Ve,this.setupDepthRenderbuffer=ht,this.setupFrameBufferTexture=je,this.useMultisampledRTT=ie,this.dispose=N}function ag(n,e){function t(i,r=Gi){let a;const s=tt.getTransfer(r);if(i===qt)return n.UNSIGNED_BYTE;if(i===ks)return n.UNSIGNED_SHORT_4_4_4_4;if(i===zs)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Gl)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===kl)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===Ol)return n.BYTE;if(i===Bl)return n.SHORT;if(i===tr)return n.UNSIGNED_SHORT;if(i===Gs)return n.INT;if(i===gi)return n.UNSIGNED_INT;if(i===Jt)return n.FLOAT;if(i===Dt)return n.HALF_FLOAT;if(i===zl)return n.ALPHA;if(i===Vl)return n.RGB;if(i===li)return n.RGBA;if(i===Vi)return n.DEPTH_COMPONENT;if(i===Ri)return n.DEPTH_STENCIL;if(i===Vs)return n.RED;if(i===Hs)return n.RED_INTEGER;if(i===tn)return n.RG;if(i===Ws)return n.RG_INTEGER;if(i===Xs)return n.RGBA_INTEGER;if(i===Hr||i===Wr||i===Xr||i===qr)if(s===lt)if(a=e.get("WEBGL_compressed_texture_s3tc_srgb"),a!==null){if(i===Hr)return a.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Wr)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Xr)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===qr)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(a=e.get("WEBGL_compressed_texture_s3tc"),a!==null){if(i===Hr)return a.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Wr)return a.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Xr)return a.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===qr)return a.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Qa||i===es||i===ts||i===is)if(a=e.get("WEBGL_compressed_texture_pvrtc"),a!==null){if(i===Qa)return a.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===es)return a.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===ts)return a.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===is)return a.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===ns||i===rs||i===as||i===ss||i===os||i===Jr||i===ls)if(a=e.get("WEBGL_compressed_texture_etc"),a!==null){if(i===ns||i===rs)return s===lt?a.COMPRESSED_SRGB8_ETC2:a.COMPRESSED_RGB8_ETC2;if(i===as)return s===lt?a.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:a.COMPRESSED_RGBA8_ETC2_EAC;if(i===ss)return a.COMPRESSED_R11_EAC;if(i===os)return a.COMPRESSED_SIGNED_R11_EAC;if(i===Jr)return a.COMPRESSED_RG11_EAC;if(i===ls)return a.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===cs||i===ds||i===hs||i===us||i===fs||i===ps||i===ms||i===gs||i===vs||i===_s||i===Ss||i===xs||i===Ms||i===bs)if(a=e.get("WEBGL_compressed_texture_astc"),a!==null){if(i===cs)return s===lt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:a.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===ds)return s===lt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:a.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===hs)return s===lt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:a.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===us)return s===lt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:a.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===fs)return s===lt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:a.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===ps)return s===lt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:a.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===ms)return s===lt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:a.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===gs)return s===lt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:a.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===vs)return s===lt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:a.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===_s)return s===lt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:a.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Ss)return s===lt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:a.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===xs)return s===lt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:a.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Ms)return s===lt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:a.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===bs)return s===lt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:a.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===ys||i===Ts||i===ws)if(a=e.get("EXT_texture_compression_bptc"),a!==null){if(i===ys)return s===lt?a.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:a.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Ts)return a.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===ws)return a.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Es||i===As||i===jr||i===Rs)if(a=e.get("EXT_texture_compression_rgtc"),a!==null){if(i===Es)return a.COMPRESSED_RED_RGTC1_EXT;if(i===As)return a.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===jr)return a.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Rs)return a.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===en?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}const sg=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,og=`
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

}`;class lg{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){const i=new ac(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,i=new Yt({vertexShader:sg,fragmentShader:og,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Ct(new aa(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class cg extends Hi{constructor(e,t){super();const i=this;let r=null,a=1,s=null,o="local-floor",c=1,l=null,d=null,f=null,h=null,u=null,v=null;const b=typeof XRWebGLBinding<"u",g=new lg,p={},y=t.getContextAttributes();let C=null,M=null;const R=[],T=[],m=new Oe;let S=null,D=null;const P=new Qt;P.viewport=new _t;const L=new Qt;L.viewport=new _t;const F=[P,L],U=new gh;let w=null,N=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(H){let ae=R[H];return ae===void 0&&(ae=new va,R[H]=ae),ae.getTargetRaySpace()},this.getControllerGrip=function(H){let ae=R[H];return ae===void 0&&(ae=new va,R[H]=ae),ae.getGripSpace()},this.getHand=function(H){let ae=R[H];return ae===void 0&&(ae=new va,R[H]=ae),ae.getHandSpace()};function B(H){const ae=T.indexOf(H.inputSource);if(ae===-1)return;const pe=R[ae];pe!==void 0&&(pe.update(H.inputSource,H.frame,l||s),pe.dispatchEvent({type:H.type,data:H.inputSource}))}function z(){r.removeEventListener("select",B),r.removeEventListener("selectstart",B),r.removeEventListener("selectend",B),r.removeEventListener("squeeze",B),r.removeEventListener("squeezestart",B),r.removeEventListener("squeezeend",B),r.removeEventListener("end",z),r.removeEventListener("inputsourceschange",Q);for(let H=0;H<R.length;H++){const ae=T[H];ae!==null&&(T[H]=null,R[H].disconnect(ae))}w=null,N=null,g.reset();for(const H in p)delete p[H];if(e.setRenderTarget(C),u=null,h=null,f=null,r=null,M=null,fe.stop(),i.isPresenting=!1,e.setPixelRatio(S),e.setSize(m.width,m.height,!1),D!==null){const H=D.camera;H.fov=D.fov,H.zoom=D.zoom,H.updateProjectionMatrix(),D=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(H){a=H,i.isPresenting===!0&&Ue("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(H){o=H,i.isPresenting===!0&&Ue("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||s},this.setReferenceSpace=function(H){l=H},this.getBaseLayer=function(){return h!==null?h:u},this.getBinding=function(){return f===null&&b&&(f=new XRWebGLBinding(r,t)),f},this.getFrame=function(){return v},this.getSession=function(){return r},this.setSession=async function(H){if(r=H,r!==null){if(C=e.getRenderTarget(),r.addEventListener("select",B),r.addEventListener("selectstart",B),r.addEventListener("selectend",B),r.addEventListener("squeeze",B),r.addEventListener("squeezestart",B),r.addEventListener("squeezeend",B),r.addEventListener("end",z),r.addEventListener("inputsourceschange",Q),y.xrCompatible!==!0&&await t.makeXRCompatible(),S=e.getPixelRatio(),e.getSize(m),b&&"createProjectionLayer"in XRWebGLBinding.prototype){let pe=null,Me=null,he=null;y.depth&&(he=y.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,pe=y.stencil?Ri:Vi,Me=y.stencil?en:gi);const Re={colorFormat:t.RGBA8,depthFormat:he,scaleFactor:a};f=this.getBinding(),h=f.createProjectionLayer(Re),r.updateRenderState({layers:[h]}),e.setPixelRatio(1),e.setSize(h.textureWidth,h.textureHeight,!1),M=new Kt(h.textureWidth,h.textureHeight,{format:li,type:qt,depthTexture:new nn(h.textureWidth,h.textureHeight,Me,void 0,void 0,void 0,void 0,void 0,void 0,pe),stencilBuffer:y.stencil,colorSpace:e.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1,storeMultisampledDepthBuffer:h.ignoreDepthValues===!1,storeMultisampledStencilBuffer:h.ignoreDepthValues===!1})}else{const pe={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:a};u=new XRWebGLLayer(r,t,pe),r.updateRenderState({baseLayer:u}),e.setPixelRatio(1),e.setSize(u.framebufferWidth,u.framebufferHeight,!1),M=new Kt(u.framebufferWidth,u.framebufferHeight,{format:li,type:qt,colorSpace:e.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(c),l=null,s=await r.requestReferenceSpace(o),fe.setContext(r),fe.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function Q(H){for(let ae=0;ae<H.removed.length;ae++){const pe=H.removed[ae],Me=T.indexOf(pe);Me>=0&&(T[Me]=null,R[Me].disconnect(pe))}for(let ae=0;ae<H.added.length;ae++){const pe=H.added[ae];let Me=T.indexOf(pe);if(Me===-1){for(let Re=0;Re<R.length;Re++)if(Re>=T.length){T.push(pe),Me=Re;break}else if(T[Re]===null){T[Re]=pe,Me=Re;break}if(Me===-1)break}const he=R[Me];he&&he.connect(pe)}}function A(H,ae){ae===null?H.matrixWorld.copy(H.matrix):H.matrixWorld.multiplyMatrices(ae.matrixWorld,H.matrix),H.matrixWorldInverse.copy(H.matrixWorld).invert()}this.updateCamera=function(H){if(r===null)return;let ae=H.near,pe=H.far;g.texture!==null&&(g.depthNear>0&&(ae=g.depthNear),g.depthFar>0&&(pe=g.depthFar)),U.near=L.near=P.near=ae,U.far=L.far=P.far=pe,(w!==U.near||N!==U.far)&&(r.updateRenderState({depthNear:U.near,depthFar:U.far}),w=U.near,N=U.far),U.layers.mask=H.layers.mask|6,P.layers.mask=U.layers.mask&-5,L.layers.mask=U.layers.mask&-3;const Me=H.parent,he=U.cameras;A(U,Me);for(let Re=0;Re<he.length;Re++)A(he[Re],Me);U.projectionMatrix.copy(P.projectionMatrix),U.projectionMatrixInverse.copy(P.projectionMatrixInverse),D===null&&H.isPerspectiveCamera&&(D={camera:H,fov:H.fov,zoom:H.zoom}),G(H,U,Me)};function G(H,ae,pe){pe===null?H.matrix.copy(ae.matrixWorld):(H.matrix.copy(pe.matrixWorld),H.matrix.invert(),H.matrix.multiply(ae.matrixWorld)),H.matrix.decompose(H.position,H.quaternion,H.scale),H.updateMatrixWorld(!0),H.projectionMatrix.copy(ae.projectionMatrix),H.projectionMatrixInverse.copy(ae.projectionMatrixInverse),H.isPerspectiveCamera&&(H.fov=ar*2*Math.atan(1/H.projectionMatrix.elements[5]),H.zoom=1)}this.getCamera=function(){return U},this.getFoveation=function(){if(!(h===null&&u===null))return c},this.setFoveation=function(H){c=H,h!==null&&(h.fixedFoveation=H),u!==null&&u.fixedFoveation!==void 0&&(u.fixedFoveation=H)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(U)},this.getCameraTexture=function(H){return p[H]};let V=null;function te(H,ae){if(d=ae.getViewerPose(l||s),v=ae,d!==null){const pe=d.views;u!==null&&(e.setRenderTargetFramebuffer(M,u.framebuffer),e.setRenderTarget(M));let Me=!1;pe.length!==U.cameras.length&&(U.cameras.length=0,Me=!0);for(let ne=0;ne<pe.length;ne++){const Ee=pe[ne];let Fe=null;if(u!==null)Fe=u.getViewport(Ee);else{const ze=f.getViewSubImage(h,Ee);Fe=ze.viewport,ne===0&&(e.setRenderTargetTextures(M,ze.colorTexture,ze.depthStencilTexture),e.setRenderTarget(M))}let we=F[ne];we===void 0&&(we=new Qt,we.layers.enable(ne),we.viewport=new _t,F[ne]=we),we.matrix.fromArray(Ee.transform.matrix),we.matrix.decompose(we.position,we.quaternion,we.scale),we.projectionMatrix.fromArray(Ee.projectionMatrix),we.projectionMatrixInverse.copy(we.projectionMatrix).invert(),we.viewport.set(Fe.x,Fe.y,Fe.width,Fe.height),ne===0&&(U.matrix.copy(we.matrix),U.matrix.decompose(U.position,U.quaternion,U.scale)),Me===!0&&U.cameras.push(we)}const he=r.enabledFeatures;if(he&&he.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&b){f=i.getBinding();const ne=f.getDepthInformation(pe[0]);ne&&ne.isValid&&ne.texture&&g.init(ne,r.renderState)}if(he&&he.includes("camera-access")&&b){e.state.unbindTexture(),f=i.getBinding();for(let ne=0;ne<pe.length;ne++){const Ee=pe[ne].camera;if(Ee){let Fe=p[Ee];Fe||(Fe=new ac,p[Ee]=Fe);const we=f.getCameraImage(Ee);Fe.sourceTexture=we}}}}for(let pe=0;pe<R.length;pe++){const Me=T[pe],he=R[pe];Me!==null&&he!==void 0&&he.update(Me,ae,l||s)}V&&V(H,ae),ae.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:ae}),v=null}const fe=new dc;fe.setAnimationLoop(te),this.setAnimationLoop=function(H){V=H},this.dispose=function(){}}}const dg=new at,xc=new Xe;xc.set(-1,0,0,0,1,0,0,0,1);function hg(n,e){function t(g,p){g.matrixAutoUpdate===!0&&g.updateMatrix(),p.value.copy(g.matrix)}function i(g,p){p.color.getRGB(g.fogColor.value,sc(n)),p.isFog?(g.fogNear.value=p.near,g.fogFar.value=p.far):p.isFogExp2&&(g.fogDensity.value=p.density)}function r(g,p,y,C,M){p.isNodeMaterial?p.uniformsNeedUpdate=!1:p.isMeshBasicMaterial?a(g,p):p.isMeshLambertMaterial?(a(g,p),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)):p.isMeshToonMaterial?(a(g,p),f(g,p)):p.isMeshPhongMaterial?(a(g,p),d(g,p),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)):p.isMeshStandardMaterial?(a(g,p),h(g,p),p.isMeshPhysicalMaterial&&u(g,p,M)):p.isMeshMatcapMaterial?(a(g,p),v(g,p)):p.isMeshDepthMaterial?a(g,p):p.isMeshDistanceMaterial?(a(g,p),b(g,p)):p.isMeshNormalMaterial?a(g,p):p.isLineBasicMaterial?(s(g,p),p.isLineDashedMaterial&&o(g,p)):p.isPointsMaterial?c(g,p,y,C):p.isSpriteMaterial?l(g,p):p.isShadowMaterial?(g.color.value.copy(p.color),g.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function a(g,p){g.opacity.value=p.opacity,p.color&&g.diffuse.value.copy(p.color),p.emissive&&g.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(g.map.value=p.map,t(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.bumpMap&&(g.bumpMap.value=p.bumpMap,t(p.bumpMap,g.bumpMapTransform),g.bumpScale.value=p.bumpScale,p.side===Vt&&(g.bumpScale.value*=-1)),p.normalMap&&(g.normalMap.value=p.normalMap,t(p.normalMap,g.normalMapTransform),g.normalScale.value.copy(p.normalScale),p.side===Vt&&g.normalScale.value.negate()),p.displacementMap&&(g.displacementMap.value=p.displacementMap,t(p.displacementMap,g.displacementMapTransform),g.displacementScale.value=p.displacementScale,g.displacementBias.value=p.displacementBias),p.emissiveMap&&(g.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,g.emissiveMapTransform)),p.specularMap&&(g.specularMap.value=p.specularMap,t(p.specularMap,g.specularMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest);const y=e.get(p),C=y.envMap,M=y.envMapRotation;C&&(g.envMap.value=C,g.envMapRotation.value.setFromMatrix4(dg.makeRotationFromEuler(M)).transpose(),C.isCubeTexture&&C.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(xc),g.reflectivity.value=p.reflectivity,g.ior.value=p.ior,g.refractionRatio.value=p.refractionRatio),p.lightMap&&(g.lightMap.value=p.lightMap,g.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,g.lightMapTransform)),p.aoMap&&(g.aoMap.value=p.aoMap,g.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,g.aoMapTransform))}function s(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,p.map&&(g.map.value=p.map,t(p.map,g.mapTransform))}function o(g,p){g.dashSize.value=p.dashSize,g.totalSize.value=p.dashSize+p.gapSize,g.scale.value=p.scale}function c(g,p,y,C){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.size.value=p.size*y,g.scale.value=C*.5,p.map&&(g.map.value=p.map,t(p.map,g.uvTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function l(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.rotation.value=p.rotation,p.map&&(g.map.value=p.map,t(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function d(g,p){g.specular.value.copy(p.specular),g.shininess.value=Math.max(p.shininess,1e-4)}function f(g,p){p.gradientMap&&(g.gradientMap.value=p.gradientMap)}function h(g,p){g.metalness.value=p.metalness,p.metalnessMap&&(g.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,g.metalnessMapTransform)),g.roughness.value=p.roughness,p.roughnessMap&&(g.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,g.roughnessMapTransform)),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)}function u(g,p,y){g.ior.value=p.ior,p.diffuseRoughness>0&&(g.diffuseRoughness.value=p.diffuseRoughness,p.diffuseRoughnessMap&&(g.diffuseRoughnessMap.value=p.diffuseRoughnessMap,t(p.diffuseRoughnessMap,g.diffuseRoughnessMapTransform))),p.sheen>0&&(g.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),g.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(g.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,g.sheenColorMapTransform)),p.sheenRoughnessMap&&(g.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,g.sheenRoughnessMapTransform))),p.clearcoat>0&&(g.clearcoat.value=p.clearcoat,g.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(g.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,g.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(g.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Vt&&g.clearcoatNormalScale.value.negate())),p.dispersion>0&&(g.dispersion.value=p.dispersion),p.retroreflectivity>0&&(g.retroreflectivity.value=p.retroreflectivity),p.iridescence>0&&(g.iridescence.value=p.iridescence,g.iridescenceIOR.value=p.iridescenceIOR,g.iridescenceThicknessMinimum.value=p.iridescenceThicknessMinimum,g.iridescenceThicknessMaximum.value=p.iridescenceThicknessMaximum,p.iridescenceMap&&(g.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,g.iridescenceMapTransform)),p.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),p.transmission>0&&(g.transmission.value=p.transmission,g.transmissionSamplerMap.value=y.texture,g.transmissionSamplerSize.value.set(y.width,y.height),p.transmissionMap&&(g.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,g.transmissionMapTransform)),g.thickness.value=p.thickness,p.thicknessMap&&(g.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=p.attenuationDistance,g.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(g.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(g.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=p.specularIntensity,g.specularColor.value.copy(p.specularColor),p.specularColorMap&&(g.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,g.specularColorMapTransform)),p.specularIntensityMap&&(g.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,g.specularIntensityMapTransform))}function v(g,p){p.matcap&&(g.matcap.value=p.matcap)}function b(g,p){const y=e.get(p).light;g.referencePosition.value.setFromMatrixPosition(y.matrixWorld),g.nearDistance.value=y.shadow.camera.near,g.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:r}}function ug(n,e,t,i){let r={},a={};function s(y,C){const M=C.program;i.uniformBlockBinding(y,M,r[y.id])}function o(y,C){let M=r[y.id];M===void 0&&(v(y),M=c(y),r[y.id]=M,y.addEventListener("dispose",g));const R=C.program;i.updateUBOMapping(y,R);const T=e.render.frame;a[y.id]!==T&&(l(y),a[y.id]=T)}function c(y){const C=n.createBuffer(),M=y.__size,R=y.usage;return n.bindBuffer(n.UNIFORM_BUFFER,C),n.bufferData(n.UNIFORM_BUFFER,M,R),n.bindBuffer(n.UNIFORM_BUFFER,null),C}function l(y){const C=r[y.id],M=y.uniforms,R=y.__cache;n.bindBuffer(n.UNIFORM_BUFFER,C);for(let T=0,m=M.length;T<m;T++){const S=M[T];if(Array.isArray(S))for(let D=0,P=S.length;D<P;D++)d(S[D],T,D,R);else d(S,T,0,R)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function d(y,C,M,R){if(h(y,C,M,R)===!0){const T=y.__offset,m=y.value;if(Array.isArray(m)){let S=0;for(let D=0;D<m.length;D++){const P=m[D],L=b(P,!0);f(P,y.__data,S),S+=L.storage/Float32Array.BYTES_PER_ELEMENT}}else f(m,y.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,T,y.__data)}}function f(y,C,M){typeof y=="number"||typeof y=="boolean"?C[M]=y:y.isMatrix3?(C[M]=y.elements[0],C[M+1]=y.elements[1],C[M+2]=y.elements[2],C[M+3]=0,C[M+4]=y.elements[3],C[M+5]=y.elements[4],C[M+6]=y.elements[5],C[M+7]=0,C[M+8]=y.elements[6],C[M+9]=y.elements[7],C[M+10]=y.elements[8],C[M+11]=0):ArrayBuffer.isView(y)?C.set(y.subarray(0,C.length-M),M):y.toArray(C,M)}function h(y,C,M,R){const T=y.value,m=C+"_"+M;if(Array.isArray(T)){R[m]===void 0&&(R[m]=[]);const S=R[m];let D=!1;for(let P=0;P<T.length;P++)u(T[P],S,P)===!0&&(D=!0);return D}return u(T,R,m)}function u(y,C,M){if(C[M]===void 0)return typeof y=="number"||typeof y=="boolean"?C[M]=y:ArrayBuffer.isView(y)?C[M]=y.slice():C[M]=y.clone(),!0;{const R=C[M];if(typeof y=="number"||typeof y=="boolean"){if(R!==y)return C[M]=y,!0}else{if(ArrayBuffer.isView(y))return!0;if(R.equals(y)===!1)return R.copy(y),!0}}return!1}function v(y){const C=y.uniforms;let M=0;const R=16;for(let m=0,S=C.length;m<S;m++){const D=Array.isArray(C[m])?C[m]:[C[m]];for(let P=0,L=D.length;P<L;P++){const F=D[P],U=Array.isArray(F.value)?F.value:[F.value],w=Array.isArray(C[m])||Array.isArray(F.value);let N=M;for(let z=0,Q=U.length;z<Q;z++){const A=U[z],G=b(A,w),V=M%R,te=V%G.boundary,fe=V+te;M+=te,fe!==0&&R-fe<G.storage&&(M+=R-fe),z===0&&(N=M),M+=G.storage}const B=F.type==="int"?Int32Array:F.type==="uint"?Uint32Array:Float32Array;F.__data=new B((M-N)/Float32Array.BYTES_PER_ELEMENT),F.__offset=N}}const T=M%R;return T>0&&(M+=R-T),y.__size=M,y.__cache={},this}function b(y,C){const M={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(M.boundary=4,M.storage=4):y.isVector2?(M.boundary=8,M.storage=8):y.isVector3||y.isColor?(M.boundary=16,M.storage=12):y.isVector4?(M.boundary=16,M.storage=16):y.isMatrix3?(M.boundary=16,M.storage=48):y.isMatrix4?(M.boundary=16,M.storage=64):y.isTexture?Ue("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(y)?(M.boundary=16,M.storage=y.byteLength):Ue("WebGLRenderer: Unsupported uniform value type.",y),C===!0&&(M.boundary=16,M.storage=Math.ceil(M.storage/16)*16),M}function g(y){const C=y.target;C.removeEventListener("dispose",g),n.deleteBuffer(r[C.id]),delete r[C.id],delete a[C.id]}function p(){for(const y in r)n.deleteBuffer(r[y]);r={},a={}}return{bind:s,update:o,dispose:p}}const fg=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let ui=null;function pg(){return ui===null&&(ui=new wn(fg,16,16,tn,Dt),ui.name="DFG_LUT",ui.minFilter=Tt,ui.magFilter=Tt,ui.wrapS=oi,ui.wrapT=oi,ui.generateMipmaps=!1,ui.needsUpdate=!0),ui}class mg{constructor(e={}){const{canvas:t=sd(),context:i=null,depth:r=!0,stencil:a=!1,alpha:s=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:d="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:h=!1,outputBufferType:u=qt}=e;this.isWebGLRenderer=!0;let v;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");v=i.getContextAttributes().alpha}else v=s;const b=u,g=new Set([Xs,Ws,Hs]),p=new Set([qt,gi,tr,en,ks,zs]),y=new Uint32Array(4),C=new Int32Array(4),M={textures:[],min:[],max:[],resolution:[]};let R=null,T=null;const m=[],S=[];let D=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Pi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const P=this;let L=!1,F=null,U=null,w=null,N=null;this._outputColorSpace=Xt;let B=0,z=0,Q=null,A=-1,G=null;const V=new _t,te=new _t;let fe=null;const H=new Ne(0);let ae=0,pe=t.width,Me=t.height,he=1,Re=null,Ye=null;const ne=new _t(0,0,pe,Me),Ee=new _t(0,0,pe,Me);let Fe=!1;const we=new sr,ze=new Js;let Ze=!1,ct=!1;const je=new at,ft=new X,it=new _t,ht={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let pt=!1;function Be(){return Q===null?he:1}let O=i;function qe(x,k){return t.getContext(x,k)}let Ve,_e,ie,Ke,Se,be,E,_,W,re,J,se,le,Z,j,ue,I,ee,$,ge,ce,me,Le;try{const x={alpha:!0,depth:r,stencil:a,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:d,failIfMajorPerformanceCaveat:f};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${Ls}`),t.addEventListener("webglcontextlost",Ie,!1),t.addEventListener("webglcontextrestored",Ge,!1),t.addEventListener("webglcontextcreationerror",de,!1),O===null){const k="webgl2";if(O=qe(k,x),O===null)throw qe(k)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}We()}catch(x){throw t.removeEventListener("webglcontextlost",Ie,!1),t.removeEventListener("webglcontextrestored",Ge,!1),t.removeEventListener("webglcontextcreationerror",de,!1),rt("WebGLRenderer: "+x.message),x}function We(){Ve=new _p(O),Ve.init(),ce=new ag(O,Ve),_e=new op(O,Ve,e,ce),ie=new ng(O,Ve),_e.reversedDepthBuffer&&h&&ie.buffers.depth.setReversed(!0),U=O.createFramebuffer(),w=O.createFramebuffer(),N=O.createFramebuffer(),Ke=new Mp(O),Se=new Hm,be=new rg(O,Ve,ie,Se,_e,ce,Ke),E=new vp(P),_=new bh(O),me=new ap(O,_),W=new Sp(O,_,Ke,me),re=new yp(O,W,_,me,Ke),ee=new bp(O,_e,be),j=new lp(Se),J=new Vm(P,E,Ve,_e,me,j),se=new hg(P,Se),le=new Xm,Z=new Jm(Ve),I=new rp(P,E,ie,re,v,c),ue=new ig(P,re,_e),Le=new ug(O,Ke,_e,ie),$=new sp(O,Ve,Ke),ge=new xp(O,Ve,Ke),Ke.programs=J.programs,P.capabilities=_e,P.extensions=Ve,P.properties=Se,P.renderLists=le,P.shadowMap=ue,P.state=ie,P.info=Ke}b!==qt&&(D=new wp(b,t.width,t.height,o,r,a));const oe=new cg(P,O);this.xr=oe,this.getContext=function(){return O},this.getContextAttributes=function(){return O.getContextAttributes()},this.forceContextLoss=function(){const x=Ve.get("WEBGL_lose_context");x&&x.loseContext()},this.forceContextRestore=function(){const x=Ve.get("WEBGL_lose_context");x&&x.restoreContext()},this.getPixelRatio=function(){return he},this.setPixelRatio=function(x){x!==void 0&&(he=x,this.setSize(pe,Me,!1))},this.getSize=function(x){return x.set(pe,Me)},this.setSize=function(x,k,K=!0){if(oe.isPresenting){Ue("WebGLRenderer: Can't change size while VR device is presenting.");return}pe=x,Me=k,t.width=Math.floor(x*he),t.height=Math.floor(k*he),K===!0&&(t.style.width=x+"px",t.style.height=k+"px"),D!==null&&D.setSize(t.width,t.height),this.setViewport(0,0,x,k)},this.getDrawingBufferSize=function(x){return x.set(pe*he,Me*he).floor()},this.setDrawingBufferSize=function(x,k,K){pe=x,Me=k,he=K,t.width=Math.floor(x*K),t.height=Math.floor(k*K),this.setViewport(0,0,x,k)},this.setEffects=function(x){if(b===qt){rt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(x){for(let k=0;k<x.length;k++)if(x[k].isOutputPass===!0){Ue("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}D.setEffects(x||[])},this.getCurrentViewport=function(x){return x.copy(V)},this.getViewport=function(x){return x.copy(ne)},this.setViewport=function(x,k,K,q){x.isVector4?ne.set(x.x,x.y,x.z,x.w):ne.set(x,k,K,q),ie.viewport(V.copy(ne).multiplyScalar(Be()).round())},this.getScissor=function(x){return x.copy(Ee)},this.setScissor=function(x,k,K,q){x.isVector4?Ee.set(x.x,x.y,x.z,x.w):Ee.set(x,k,K,q),ie.scissor(te.copy(Ee).multiplyScalar(Be()).round())},this.getScissorTest=function(){return Fe},this.setScissorTest=function(x){ie.setScissorTest(Fe=x)},this.setOpaqueSort=function(x){Re=x},this.setTransparentSort=function(x){Ye=x},this.getClearColor=function(x){return x.copy(I.getClearColor())},this.setClearColor=function(){I.setClearColor(...arguments)},this.getClearAlpha=function(){return I.getClearAlpha()},this.setClearAlpha=function(){I.setClearAlpha(...arguments)},this.clear=function(x=!0,k=!0,K=!0){let q=0;if(x){let Y=!1;if(Q!==null){const xe=Q.texture.format;Y=g.has(xe)}if(Y){const xe=Q.texture.type,Ae=p.has(xe),ve=I.getClearColor(),Te=I.getClearAlpha(),De=ve.r,He=ve.g,Qe=ve.b;Ae?(y[0]=De,y[1]=He,y[2]=Qe,y[3]=Te,O.clearBufferuiv(O.COLOR,0,y)):(C[0]=De,C[1]=He,C[2]=Qe,C[3]=Te,O.clearBufferiv(O.COLOR,0,C))}else q|=O.COLOR_BUFFER_BIT}k&&(q|=O.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),K&&(q|=O.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),q!==0&&O.clear(q)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(x){x.setRenderer(this),F=x},this.dispose=function(){t.removeEventListener("webglcontextlost",Ie,!1),t.removeEventListener("webglcontextrestored",Ge,!1),t.removeEventListener("webglcontextcreationerror",de,!1),I.dispose(),le.dispose(),Z.dispose(),be.dispose(),Se.dispose(),E.dispose(),re.dispose(),W.dispose(),me.dispose(),Le.dispose(),J.dispose(),oe.dispose(),oe.removeEventListener("sessionstart",so),oe.removeEventListener("sessionend",oo),Xi.stop()};function Ie(x){x.preventDefault(),yo("WebGLRenderer: Context Lost."),L=!0}function Ge(){yo("WebGLRenderer: Context Restored."),L=!1;const x=Ke.autoReset,k=ue.enabled,K=ue.autoUpdate,q=ue.needsUpdate,Y=ue.type;We(),Ke.autoReset=x,ue.enabled=k,ue.autoUpdate=K,ue.needsUpdate=q,ue.type=Y}function de(x){rt("WebGLRenderer: A WebGL context could not be created. Reason: ",x.statusMessage)}function ke(x){const k=x.target;k.removeEventListener("dispose",ke),vt(k)}function vt(x){Ft(x),Se.remove(x)}function Ft(x){const k=Se.get(x).programs;k!==void 0&&(k.forEach(function(K){J.releaseProgram(K)}),x.isShaderMaterial&&J.releaseShaderCache(x))}this.renderBufferDirect=function(x,k,K,q,Y,xe){k===null&&(k=ht);const Ae=Y.isMesh&&Y.matrixWorld.determinantAffine()<0,ve=Ac(x,k,K,q,Y);ie.setMaterial(q,Ae);let Te=K.index,De=1;if(q.wireframe===!0){if(Te=W.getWireframeAttribute(K),Te===void 0)return;De=2}const He=K.drawRange,Qe=K.attributes.position;let Pe=He.start*De,et=(He.start+He.count)*De;xe!==null&&(Pe=Math.max(Pe,xe.start*De),et=Math.min(et,(xe.start+xe.count)*De)),Te!==null?(Pe=Math.max(Pe,0),et=Math.min(et,Te.count)):Qe!=null&&(Pe=Math.max(Pe,0),et=Math.min(et,Qe.count));const xt=et-Pe;if(xt<0||xt===1/0)return;me.setup(Y,q,ve,K,Te);let ut,dt=$;if(Te!==null&&(ut=_.get(Te),dt=ge,dt.setIndex(ut)),Y.isMesh)q.wireframe===!0?(ie.setLineWidth(q.wireframeLinewidth*Be()),dt.setMode(O.LINES)):dt.setMode(O.TRIANGLES);else if(Y.isLine){let It=q.linewidth;It===void 0&&(It=1),ie.setLineWidth(It*Be()),Y.isLineSegments?dt.setMode(O.LINES):Y.isLineLoop?dt.setMode(O.LINE_LOOP):dt.setMode(O.LINE_STRIP)}else Y.isPoints?dt.setMode(O.POINTS):Y.isSprite&&dt.setMode(O.TRIANGLES);if(Y.isBatchedMesh)if(Ve.get("WEBGL_multi_draw"))dt.renderMultiDraw(Y._multiDrawStarts,Y._multiDrawCounts,Y._multiDrawCount);else{const It=Y._multiDrawStarts,Ce=Y._multiDrawCounts,Gt=Y._multiDrawCount,st=Te?_.get(Te).bytesPerElement:1,qi=Se.get(q).currentProgram.getUniforms();for(let Nt=0;Nt<Gt;Nt++)qi.setValue(O,"_gl_DrawID",Nt),dt.render(It[Nt]/st,Ce[Nt])}else if(Y.isInstancedMesh)dt.renderInstances(Pe,xt,Y.count);else if(K.isInstancedBufferGeometry){const It=K._maxInstanceCount!==void 0?K._maxInstanceCount:1/0,Ce=Math.min(K.instanceCount,It);dt.renderInstances(Pe,xt,Ce)}else dt.render(Pe,xt)};function Dn(x,k,K,q){F!==null&&x.isNodeMaterial&&F.setObject(q,x),Ze===!0&&j.setState(x,K,!1),x.transparent===!0&&x.side===wi&&x.forceSinglePass===!1?(x.side=Vt,x.needsUpdate=!0,In(x,k,q),x.side=ji,x.needsUpdate=!0,In(x,k,q),x.side=wi):In(x,k,q)}this.compile=function(x,k,K=null){K===null&&(K=x),F!==null&&F.renderStart(x,k,K),T=Z.get(K),T.init(k),S.push(T),K.traverseVisible(function(Y){Y.isLight&&Y.layers.test(k.layers)&&(T.pushLight(Y),Y.castShadow&&T.pushShadow(Y))}),x!==K&&x.traverseVisible(function(Y){Y.isLight&&Y.layers.test(k.layers)&&(T.pushLight(Y),Y.castShadow&&T.pushShadow(Y))}),T.setupLights(),F!==null&&F.updateLights(T.state.lightsArray),ct=this.localClippingEnabled,Ze=j.init(this.clippingPlanes,ct),Ze===!0&&j.setGlobalState(this.clippingPlanes,k),F!==null&&ue.render(T.state.shadowsArray,K,k);const q=new Set;return x.traverse(function(Y){if(!(Y.isMesh||Y.isPoints||Y.isLine||Y.isSprite))return;const xe=Y.material;if(xe)if(Array.isArray(xe))for(let Ae=0;Ae<xe.length;Ae++){const ve=xe[Ae];Dn(ve,K,k,Y),q.add(ve)}else Dn(xe,K,k,Y),q.add(xe)}),T=S.pop(),F!==null&&F.renderEnd(),q},this.compileAsync=function(x,k,K=null){const q=this.compile(x,k,K);return new Promise(Y=>{function xe(){if(q.forEach(function(Ae){const Te=Se.get(Ae).currentProgram;(Te===void 0||Te.isReady())&&q.delete(Ae)}),q.size===0){Y(x);return}setTimeout(xe,10)}Ve.get("KHR_parallel_shader_compile")!==null?xe():setTimeout(xe,10)})};let an=null;function Fn(x){an&&an(x)}function so(){Xi.stop()}function oo(){Xi.start()}const Xi=new dc;Xi.setAnimationLoop(Fn),typeof self<"u"&&Xi.setContext(self),this.setAnimationLoop=function(x){an=x,oe.setAnimationLoop(x),x===null?Xi.stop():Xi.start()},oe.addEventListener("sessionstart",so),oe.addEventListener("sessionend",oo),this.render=function(x,k){if(k!==void 0&&k.isCamera!==!0){rt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(L===!0)return;F!==null&&F.renderStart(x,k);const K=oe.enabled===!0&&oe.isPresenting===!0,q=D!==null&&(Q===null||K)&&D.begin(P,Q);if(x.matrixWorldAutoUpdate===!0&&x.updateMatrixWorld(),k.parent===null&&k.matrixWorldAutoUpdate===!0&&k.updateMatrixWorld(),oe.enabled===!0&&oe.isPresenting===!0&&(D===null||D.isCompositing()===!1)&&(oe.cameraAutoUpdate===!0&&oe.updateCamera(k),k=oe.getCamera()),x.isScene===!0&&x.onBeforeRender(P,x,k,Q),T=Z.get(x,S.length),T.init(k),T.state.textureUnits=be.getTextureUnits(),S.push(T),je.multiplyMatrices(k.projectionMatrix,k.matrixWorldInverse),k.isArrayCamera?ze.setFromArrayCamera(k):we.setFromProjectionMatrix(je,ci,k.reversedDepth),ct=this.localClippingEnabled,Ze=j.init(this.clippingPlanes,ct),R=le.get(x,m.length),R.init(),m.push(R),this.info.render.frame++,oe.enabled===!0&&oe.isPresenting===!0){const Ae=P.xr.getDepthSensingMesh();Ae!==null&&la(Ae,k,-1/0,P.sortObjects)}la(x,k,0,P.sortObjects),R.finish(),F!==null&&F.updateLights(T.state.lightsArray),P.sortObjects===!0&&R.sort(Re,Ye),pt=oe.enabled===!1||oe.isPresenting===!1||oe.hasDepthSensing()===!1,pt&&I.addToRenderList(R,x),this.info.autoReset===!0&&this.info.reset(),Ze===!0&&j.beginShadows();const Y=T.state.shadowsArray;if(ue.render(Y,x,k),Ze===!0&&j.endShadows(),(q&&D.hasRenderPass())===!1){const Ae=R.opaque,ve=R.transmissive;if(T.setupLights(),k.isArrayCamera){const Te=k.cameras;if(ve.length>0)for(let De=0,He=Te.length;De<He;De++){const Qe=Te[De];co(Ae,ve,x,Qe)}pt&&I.render(x);for(let De=0,He=Te.length;De<He;De++){const Qe=Te[De];lo(R,x,Qe,Qe.viewport)}}else ve.length>0&&co(Ae,ve,x,k),pt&&I.render(x),lo(R,x,k)}Q!==null&&z===0&&(be.updateMultisampleRenderTarget(Q),be.updateRenderTargetMipmap(Q)),q&&D.end(P),x.isScene===!0&&x.onAfterRender(P,x,k),me.resetDefaultState(),A=-1,G=null,S.pop(),S.length>0?(T=S[S.length-1],be.setTextureUnits(T.state.textureUnits),Ze===!0&&j.setGlobalState(P.clippingPlanes,T.state.camera)):T=null,m.pop(),m.length>0?R=m[m.length-1]:R=null,F!==null&&F.renderEnd()};function la(x,k,K,q){if(x.visible===!1)return;if(x.layers.test(k.layers)){if(x.isGroup)K=x.renderOrder;else if(x.isLOD)x.autoUpdate===!0&&x.update(k);else if(x.isLight)T.pushLight(x),x.castShadow&&T.pushShadow(x);else if(x.isSprite){const Ae=k.isArrayCamera?ze:we;if(!x.frustumCulled||x.intersectsFrustum(Ae)){q&&it.setFromMatrixPosition(x.matrixWorld).applyMatrix4(je);const ve=re.update(x),Te=x.material;Te.visible&&R.push(x,ve,Te,K,it.z,null,k)}}else if(x.isMesh||x.isLine||x.isPoints){const Ae=k.isArrayCamera?ze:we;if(!x.frustumCulled||x.intersectsFrustum(Ae)){const ve=re.update(x),Te=x.material;if(q&&(x.boundingSphere!==void 0?(x.boundingSphere===null&&x.computeBoundingSphere(),it.copy(x.boundingSphere.center)):(ve.boundingSphere===null&&ve.computeBoundingSphere(),it.copy(ve.boundingSphere.center)),it.applyMatrix4(x.matrixWorld).applyMatrix4(je)),Array.isArray(Te)){const De=ve.groups;for(let He=0,Qe=De.length;He<Qe;He++){const Pe=De[He],et=Te[Pe.materialIndex];et&&et.visible&&R.push(x,ve,et,K,it.z,Pe,k)}}else Te.visible&&R.push(x,ve,Te,K,it.z,null,k)}}}const xe=x.children;for(let Ae=0,ve=xe.length;Ae<ve;Ae++)la(xe[Ae],k,K,q)}function lo(x,k,K,q){const{opaque:Y,transmissive:xe,transparent:Ae}=x;T.setupLightsView(K),Ze===!0&&j.setGlobalState(P.clippingPlanes,K),q&&ie.viewport(V.copy(q)),Y.length>0&&cr(Y,k,K),xe.length>0&&cr(xe,k,K),Ae.length>0&&cr(Ae,k,K),ie.buffers.depth.setTest(!0),ie.buffers.depth.setMask(!0),ie.buffers.color.setMask(!0),ie.setPolygonOffset(!1)}function co(x,k,K,q){if((K.isScene===!0?K.overrideMaterial:null)!==null)return;if(T.state.transmissionRenderTarget[q.id]===void 0){const Pe=Ve.has("EXT_color_buffer_half_float")||Ve.has("EXT_color_buffer_float");T.state.transmissionRenderTarget[q.id]=new Kt(1,1,{generateMipmaps:!0,type:Pe?Dt:qt,minFilter:Ai,samples:Math.max(4,_e.samples),stencilBuffer:a,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:tt.workingColorSpace})}const xe=T.state.transmissionRenderTarget[q.id],Ae=q.viewport||V;xe.setSize(Ae.z*P.transmissionResolutionScale,Ae.w*P.transmissionResolutionScale);const ve=P.getRenderTarget(),Te=P.getActiveCubeFace(),De=P.getActiveMipmapLevel();P.setRenderTarget(xe),P.getClearColor(H),ae=P.getClearAlpha(),ae<1&&P.setClearColor(16777215,.5),P.clear(),pt&&I.render(K);const He=P.toneMapping;P.toneMapping=Pi;const Qe=q.viewport;if(q.viewport!==void 0&&(q.viewport=void 0),T.setupLightsView(q),Ze===!0&&j.setGlobalState(P.clippingPlanes,q),cr(x,K,q),be.updateMultisampleRenderTarget(xe),be.updateRenderTargetMipmap(xe),Ve.has("WEBGL_multisampled_render_to_texture")===!1){let Pe=!1;for(let et=0,xt=k.length;et<xt;et++){const ut=k[et],{object:dt,geometry:It,material:Ce,group:Gt}=ut;if(Ce.side===wi&&dt.layers.test(q.layers)){const st=Ce.side;Ce.side=Vt,Ce.needsUpdate=!0,ho(dt,K,q,It,Ce,Gt),Ce.side=st,Ce.needsUpdate=!0,Pe=!0}}Pe===!0&&(be.updateMultisampleRenderTarget(xe),be.updateRenderTargetMipmap(xe))}P.setRenderTarget(ve,Te,De),P.setClearColor(H,ae),Qe!==void 0&&(q.viewport=Qe),P.toneMapping=He}function cr(x,k,K){const q=k.isScene===!0?k.overrideMaterial:null;for(let Y=0,xe=x.length;Y<xe;Y++){const Ae=x[Y],{object:ve,geometry:Te,group:De}=Ae;let He=Ae.material;He.allowOverride===!0&&q!==null&&(He=q),ve.layers.test(K.layers)&&ho(ve,k,K,Te,He,De)}}function ho(x,k,K,q,Y,xe){F!==null&&Y.isNodeMaterial&&F.setObject(x,Y),x.onBeforeRender(P,k,K,q,Y,xe),x.modelViewMatrix.multiplyMatrices(K.matrixWorldInverse,x.matrixWorld),x.normalMatrix.getNormalMatrix(x.modelViewMatrix),Y.onBeforeRender(P,k,K,q,x,xe),Y.transparent===!0&&Y.side===wi&&Y.forceSinglePass===!1?(Y.side=Vt,Y.needsUpdate=!0,P.renderBufferDirect(K,k,q,Y,x,xe),Y.side=ji,Y.needsUpdate=!0,P.renderBufferDirect(K,k,q,Y,x,xe),Y.side=wi):P.renderBufferDirect(K,k,q,Y,x,xe),x.onAfterRender(P,k,K,q,Y,xe)}function uo(x){let k=0;for(const K of x)K.texture!==null&&k++;return k}function In(x,k,K){k.isScene!==!0&&(k=ht);const q=Se.get(x),Y=T.state.lights,xe=T.state.shadowsArray,Ae=Y.state.version,ve=J.getParameters(x,Y.state,xe,k,K,T.state.lightProbeGridArray),Te=J.getProgramCacheKey(ve);let De=q.programs;q.environment=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?k.environment:null,q.fog=k.fog;const He=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap;q.envMap=E.get(x.envMap||q.environment,He),q.envMapRotation=q.environment!==null&&x.envMap===null?k.environmentRotation:x.envMapRotation,De===void 0&&(x.addEventListener("dispose",ke),De=new Map,q.programs=De,q.programVariants=new Map);let Qe=De.get(Te);if(Qe!==void 0){if(q.currentProgram===Qe&&q.lightsStateVersion===Ae)return po(x,ve),Qe}else ve.uniforms=J.getUniforms(x),F!==null&&x.isNodeMaterial&&F.build(x,K,ve),x.onBeforeCompile(ve,P),Qe=J.acquireProgram(ve,Te),De.set(Te,Qe),q.uniforms=ve.uniforms;const Pe=q.uniforms;return(!x.isShaderMaterial&&!x.isRawShaderMaterial||x.clipping===!0)&&(Pe.clippingPlanes=j.uniform),po(x,ve),q.needsLights=Pc(x),q.lightsStateVersion=Ae,q.needsLights&&(Pe.ambientLightColor.value=Y.state.ambient,Pe.lightProbe.value=Y.state.probe,Pe.sunLights.value=Y.state.sun,Pe.sunLightShadows.value=Y.state.sunShadow,Pe.directionalLights.value=Y.state.directional,Pe.directionalLightShadows.value=Y.state.directionalShadow,Pe.spotLights.value=Y.state.spot,Pe.spotLightShadows.value=Y.state.spotShadow,Pe.rectAreaLights.value=Y.state.rectArea,Pe.ltc_1.value=Y.state.rectAreaLTC1,Pe.ltc_2.value=Y.state.rectAreaLTC2,Pe.pointLights.value=Y.state.point,Pe.pointLightShadows.value=Y.state.pointShadow,Pe.hemisphereLights.value=Y.state.hemi,Pe.sunShadowMatrix.value=Y.state.sunShadowMatrix,Pe.sunShadowCascade.value=Y.state.sunShadowCascade,Pe.directionalShadowMatrix.value=Y.state.directionalShadowMatrix,Pe.spotLightMatrix.value=Y.state.spotLightMatrix,Pe.spotLightMap.value=Y.state.spotLightMap,Pe.pointShadowMatrix.value=Y.state.pointShadowMatrix),q.numLightProbeGrids=uo(T.state.lightProbeGridArray),q.currentProgram=Qe,q.uniformsList=null,Qe}function Ec(x,k,K,q,Y){const xe=Se.get(x),Ae=xe.currentProgram.id+","+q+","+Y;let ve=xe.programVariants.get(Ae);return ve===void 0?(ve=In(x,k,K),xe.programVariants.set(Ae,ve)):(xe.currentProgram=ve,xe.uniformsList=null,xe.outputColorSpace=q,xe.toneMapping=Y),ve}function fo(x){if(x.uniformsList===null){const k=x.currentProgram.getUniforms();x.uniformsList=Yr.seqWithValue(k.seq,x.uniforms)}return x.uniformsList}function po(x,k){const K=Se.get(x);K.outputColorSpace=k.outputColorSpace,K.batching=k.batching,K.batchingColor=k.batchingColor,K.instancing=k.instancing,K.instancingColor=k.instancingColor,K.instancingMorph=k.instancingMorph,K.skinning=k.skinning,K.morphTargets=k.morphTargets,K.morphNormals=k.morphNormals,K.morphColors=k.morphColors,K.morphTargetsCount=k.morphTargetsCount,K.numClippingPlanes=k.numClippingPlanes,K.numIntersection=k.numClipIntersection,K.vertexAlphas=k.vertexAlphas,K.vertexTangents=k.vertexTangents,K.toneMapping=k.toneMapping}function Ac(x,k,K,q,Y){k.isScene!==!0&&(k=ht),be.resetTextureUnits();const xe=k.fog,Ae=q.isMeshStandardMaterial||q.isMeshLambertMaterial||q.isMeshPhongMaterial?k.environment:null,ve=Q===null?P.outputColorSpace:Q.isXRRenderTarget===!0?Q.texture.colorSpace:tt.workingColorSpace,Te=q.isMeshStandardMaterial||q.isMeshLambertMaterial&&!q.envMap||q.isMeshPhongMaterial&&!q.envMap,De=E.get(q.envMap||Ae,Te),He=q.vertexColors===!0&&!!K.attributes.color&&K.attributes.color.itemSize===4,Qe=!!K.attributes.tangent&&(!!q.normalMap||q.anisotropy>0),Pe=!!K.morphAttributes.position,et=!!K.morphAttributes.normal,xt=!!K.morphAttributes.color;let ut=Pi;q.toneMapped&&(Q===null||Q.isXRRenderTarget===!0)&&(ut=P.toneMapping);const dt=K.morphAttributes.position||K.morphAttributes.normal||K.morphAttributes.color,It=dt!==void 0?dt.length:0,Ce=Se.get(q),Gt=T.state.lights;if(Ze===!0&&(ct===!0||x!==G)){const mt=x===G&&q.id===A;j.setState(q,x,mt)}let st=!1,qi=!1;q.version===Ce.__version?Ce.needsLights&&Ce.lightsStateVersion!==Gt.state.version||Y.isBatchedMesh&&Ce.batching===!1||!Y.isBatchedMesh&&Ce.batching===!0||Y.isBatchedMesh&&Ce.batchingColor===!0&&Y._colorsTexture===null||Y.isBatchedMesh&&Ce.batchingColor===!1&&Y._colorsTexture!==null||Y.isInstancedMesh&&Ce.instancing===!1||!Y.isInstancedMesh&&Ce.instancing===!0||Y.isSkinnedMesh&&Ce.skinning===!1||!Y.isSkinnedMesh&&Ce.skinning===!0||Y.isInstancedMesh&&Ce.instancingColor===!0&&Y.instanceColor===null||Y.isInstancedMesh&&Ce.instancingColor===!1&&Y.instanceColor!==null||Y.isInstancedMesh&&Ce.instancingMorph===!0&&Y.morphTexture===null||Y.isInstancedMesh&&Ce.instancingMorph===!1&&Y.morphTexture!==null||Ce.envMap!==De||q.fog===!0&&Ce.fog!==xe||Ce.numClippingPlanes!==void 0&&(Ce.numClippingPlanes!==j.numPlanes||Ce.numIntersection!==j.numIntersection)||Ce.vertexAlphas!==He||Ce.vertexTangents!==Qe||Ce.morphTargets!==Pe||Ce.morphNormals!==et||Ce.morphColors!==xt||Ce.morphTargetsCount!==It||Ce.numLightProbeGrids!==uo(T.state.lightProbeGridArray)?st=!0:(Ce.outputColorSpace!==ve||Ce.toneMapping!==ut)&&(qi=!0):(st=!0,Ce.__version=q.version);let Nt=Ce.currentProgram;(st===!0||qi===!0)&&(Nt=qi===!0?Ec(q,k,Y,ve,ut):In(q,k,Y),F&&q.isNodeMaterial&&F.onUpdateProgram(q,Nt,Ce));let dr=!1,Di=!1,Yi=!1;const nt=Nt.getUniforms(),Lt=Ce.uniforms;if(ie.useProgram(Nt.program)&&(dr=!0,Di=!0,Yi=!0),q.id!==A&&(A=q.id,Di=!0),dr||G!==x){ie.buffers.depth.getReversed()&&x.reversedDepth!==!0&&(x._reversedDepth=!0,x.updateProjectionMatrix()),nt.setValue(O,"projectionMatrix",x.projectionMatrix),nt.setValue(O,"viewMatrix",x.matrixWorldInverse);const Rt=nt.map.cameraPosition;Rt!==void 0&&Rt.setValue(O,ft.setFromMatrixPosition(x.matrixWorld)),_e.logarithmicDepthBuffer&&nt.setValue(O,"logDepthBufFC",2/(Math.log(x.far+1)/Math.LN2)),(q.isMeshPhongMaterial||q.isMeshToonMaterial||q.isMeshLambertMaterial||q.isMeshBasicMaterial||q.isMeshStandardMaterial||q.isShaderMaterial)&&nt.setValue(O,"isOrthographic",x.isOrthographicCamera===!0),G!==x&&(G=x,Di=!0,Yi=!0)}if(Ce.needsLights&&(Gt.state.sunShadowMap.length>0&&nt.setValue(O,"sunShadowMap",Gt.state.sunShadowMap,be),Gt.state.directionalShadowMap.length>0&&nt.setValue(O,"directionalShadowMap",Gt.state.directionalShadowMap,be),Gt.state.spotShadowMap.length>0&&nt.setValue(O,"spotShadowMap",Gt.state.spotShadowMap,be),Gt.state.pointShadowMap.length>0&&nt.setValue(O,"pointShadowMap",Gt.state.pointShadowMap,be)),Y.isSkinnedMesh){nt.setOptional(O,Y,"bindMatrix"),nt.setOptional(O,Y,"bindMatrixInverse");const mt=Y.skeleton;mt&&(mt.boneTexture===null&&mt.computeBoneTexture(),nt.setValue(O,"boneTexture",mt.boneTexture,be))}Y.isBatchedMesh&&(nt.setOptional(O,Y,"batchingTexture"),nt.setValue(O,"batchingTexture",Y._matricesTexture,be),nt.setOptional(O,Y,"batchingIdTexture"),nt.setValue(O,"batchingIdTexture",Y._indirectTexture,be),nt.setOptional(O,Y,"batchingColorTexture"),Y._colorsTexture!==null&&nt.setValue(O,"batchingColorTexture",Y._colorsTexture,be));const ti=K.morphAttributes;if((ti.position!==void 0||ti.normal!==void 0||ti.color!==void 0)&&ee.update(Y,K,Nt),(Di||Ce.receiveShadow!==Y.receiveShadow)&&(Ce.receiveShadow=Y.receiveShadow,nt.setValue(O,"receiveShadow",Y.receiveShadow)),(q.isMeshStandardMaterial||q.isMeshLambertMaterial||q.isMeshPhongMaterial)&&q.envMap===null&&k.environment!==null&&(Lt.envMapIntensity.value=k.environmentIntensity),Lt.dfgLUT!==void 0&&(Lt.dfgLUT.value=pg()),Di){if(nt.setValue(O,"toneMappingExposure",P.toneMappingExposure),Ce.needsLights&&Rc(Lt,Yi),xe&&q.fog===!0&&se.refreshFogUniforms(Lt,xe),se.refreshMaterialUniforms(Lt,q,he,Me,T.state.transmissionRenderTarget[x.id]),Ce.needsLights&&Ce.numLightProbeGrids>0){const mt=M;let Rt=0;for(const vi of T.state.lightProbeGridArray)vi.texture!==null&&(mt.textures[Rt]=vi.texture,mt.min[Rt]=vi.boundingBox.min,mt.max[Rt]=vi.boundingBox.max,mt.resolution[Rt]=vi.resolution,Rt++);for(const vi in mt)mt[vi].length=Rt;Lt.probesSH.value=mt.textures,Lt.probesMin.value=mt.min,Lt.probesMax.value=mt.max,Lt.probesResolution.value=mt.resolution}Yr.upload(O,fo(Ce),Lt,be)}if(q.isShaderMaterial&&q.uniformsNeedUpdate===!0&&(Yr.upload(O,fo(Ce),Lt,be),q.uniformsNeedUpdate=!1),q.isSpriteMaterial&&nt.setValue(O,"center",Y.center),nt.setValue(O,"modelViewMatrix",Y.modelViewMatrix),nt.setValue(O,"normalMatrix",Y.normalMatrix),nt.setValue(O,"modelMatrix",Y.matrixWorld),q.uniformsGroups!==void 0){const mt=q.uniformsGroups;for(let Rt=0,vi=mt.length;Rt<vi;Rt++){const go=mt[Rt];Le.update(go,Nt),Le.bind(go,Nt)}}return Nt}function Rc(x,k){x.ambientLightColor.needsUpdate=k,x.lightProbe.needsUpdate=k,x.sunLights.needsUpdate=k,x.sunLightShadows.needsUpdate=k,x.directionalLights.needsUpdate=k,x.directionalLightShadows.needsUpdate=k,x.pointLights.needsUpdate=k,x.pointLightShadows.needsUpdate=k,x.spotLights.needsUpdate=k,x.spotLightShadows.needsUpdate=k,x.rectAreaLights.needsUpdate=k,x.hemisphereLights.needsUpdate=k}function Pc(x){return x.isMeshLambertMaterial||x.isMeshToonMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isShadowMaterial||x.isShaderMaterial&&x.lights===!0}this.getActiveCubeFace=function(){return B},this.getActiveMipmapLevel=function(){return z},this.getRenderTarget=function(){return Q},this.setRenderTargetTextures=function(x,k,K){const q=Se.get(x);q.__autoAllocateDepthBuffer=x.resolveDepthBuffer===!1,q.__autoAllocateDepthBuffer===!1&&(q.__useRenderToTexture=!1),Se.get(x.texture).__webglTexture=k,Se.get(x.depthTexture).__webglTexture=q.__autoAllocateDepthBuffer?void 0:K,q.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(x,k){const K=Se.get(x);K.__webglFramebuffer=k,K.__useDefaultFramebuffer=k===void 0},this.setRenderTarget=function(x,k=0,K=0){Q=x,B=k,z=K;let q=null,Y=!1,xe=!1;if(x){const ve=Se.get(x);if(ve.__useDefaultFramebuffer!==void 0){ie.bindFramebuffer(O.FRAMEBUFFER,ve.__webglFramebuffer),V.copy(x.viewport),te.copy(x.scissor),fe=x.scissorTest,ie.viewport(V),ie.scissor(te),ie.setScissorTest(fe),A=-1;return}else if(ve.__webglFramebuffer===void 0)be.setupRenderTarget(x);else if(ve.__hasExternalTextures)be.rebindTextures(x,Se.get(x.texture).__webglTexture,Se.get(x.depthTexture).__webglTexture);else if(x.depthBuffer){const He=x.depthTexture;if(ve.__boundDepthTexture!==He){if(He!==null&&Se.has(He)&&(x.width!==He.image.width||x.height!==He.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");be.setupDepthRenderbuffer(x)}}const Te=x.texture;(Te.isData3DTexture||Te.isDataArrayTexture||Te.isCompressedArrayTexture)&&(xe=!0);const De=Se.get(x).__webglFramebuffer;x.isWebGLCubeRenderTarget?(Array.isArray(De[k])?q=De[k][K]:q=De[k],Y=!0):x.samples>0&&be.useMultisampledRTT(x)===!1?q=Se.get(x).__webglMultisampledFramebuffer:Array.isArray(De)?q=De[K]:q=De,V.copy(x.viewport),te.copy(x.scissor),fe=x.scissorTest}else V.copy(ne).multiplyScalar(he).floor(),te.copy(Ee).multiplyScalar(he).floor(),fe=Fe;if(K!==0&&(q=U),ie.bindFramebuffer(O.FRAMEBUFFER,q)&&ie.drawBuffers(x,q),ie.viewport(V),ie.scissor(te),ie.setScissorTest(fe),Y){const ve=Se.get(x.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_CUBE_MAP_POSITIVE_X+k,ve.__webglTexture,K)}else if(xe){const ve=k;for(let Te=0;Te<x.textures.length;Te++){const De=Se.get(x.textures[Te]);O.framebufferTextureLayer(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0+Te,De.__webglTexture,K,ve)}}else if(x!==null&&K!==0){const ve=Se.get(x.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,ve.__webglTexture,K)}A=-1};function mo(x){const k=Se.get(x);return(k.__readFormat!==x.format||k.__readType!==x.type)&&(k.__readFormat=x.format,k.__readType=x.type,k.__formatReadable=_e.textureFormatReadable(x.format),k.__typeReadable=_e.textureTypeReadable(x.type)),k}this.readRenderTargetPixels=function(x,k,K,q,Y,xe,Ae,ve=0){if(!(x&&x.isWebGLRenderTarget)){rt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Te=Se.get(x).__webglFramebuffer;if(x.isWebGLCubeRenderTarget&&Ae!==void 0&&(Te=Te[Ae],Array.isArray(Te)&&(Te=Te[0])),Te){ie.bindFramebuffer(O.FRAMEBUFFER,Te);try{const De=x.textures[ve],He=De.format,Qe=De.type;x.textures.length>1&&O.readBuffer(O.COLOR_ATTACHMENT0+ve);const Pe=mo(De);if(Pe.__formatReadable===!1){rt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Pe.__typeReadable===!1){rt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}k>=0&&k<=x.width-q&&K>=0&&K<=x.height-Y&&O.readPixels(k,K,q,Y,ce.convert(He),ce.convert(Qe),xe)}finally{const De=Q!==null?Se.get(Q).__webglFramebuffer:null;ie.bindFramebuffer(O.FRAMEBUFFER,De)}}},this.readRenderTargetPixelsAsync=async function(x,k,K,q,Y,xe,Ae,ve=0){if(!(x&&x.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Te=Se.get(x).__webglFramebuffer;if(x.isWebGLCubeRenderTarget&&Ae!==void 0&&(Te=Te[Ae],Array.isArray(Te)&&(Te=Te[0])),Te)if(k>=0&&k<=x.width-q&&K>=0&&K<=x.height-Y){ie.bindFramebuffer(O.FRAMEBUFFER,Te);const De=x.textures[ve],He=De.format,Qe=De.type;x.textures.length>1&&O.readBuffer(O.COLOR_ATTACHMENT0+ve);const Pe=mo(De);if(Pe.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Pe.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const et=O.createBuffer();O.bindBuffer(O.PIXEL_PACK_BUFFER,et),O.bufferData(O.PIXEL_PACK_BUFFER,xe.byteLength,O.STREAM_READ),O.readPixels(k,K,q,Y,ce.convert(He),ce.convert(Qe),0),O.bindBuffer(O.PIXEL_PACK_BUFFER,null);const xt=Q!==null?Se.get(Q).__webglFramebuffer:null;ie.bindFramebuffer(O.FRAMEBUFFER,xt);const ut=O.fenceSync(O.SYNC_GPU_COMMANDS_COMPLETE,0);return O.flush(),await od(O,ut,4),O.bindBuffer(O.PIXEL_PACK_BUFFER,et),O.getBufferSubData(O.PIXEL_PACK_BUFFER,0,xe),O.bindBuffer(O.PIXEL_PACK_BUFFER,null),O.deleteBuffer(et),O.deleteSync(ut),xe}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(x,k=null,K=0){const q=Math.pow(2,-K),Y=Math.floor(x.image.width*q),xe=Math.floor(x.image.height*q),Ae=k!==null?k.x:0,ve=k!==null?k.y:0;be.setTexture2D(x,0),O.copyTexSubImage2D(O.TEXTURE_2D,K,0,0,Ae,ve,Y,xe),ie.unbindTexture()},this.copyTextureToTexture=function(x,k,K=null,q=null,Y=0,xe=0){let Ae,ve,Te,De,He,Qe,Pe,et,xt;const ut=x.isCompressedTexture?x.mipmaps[xe]:x.image;if(K!==null)Ae=K.max.x-K.min.x,ve=K.max.y-K.min.y,Te=K.isBox3?K.max.z-K.min.z:1,De=K.min.x,He=K.min.y,Qe=K.isBox3?K.min.z:0;else{const nt=Math.pow(2,-Y);Ae=Math.floor(ut.width*nt),ve=Math.floor(ut.height*nt),x.isDataArrayTexture?Te=ut.depth:x.isData3DTexture?Te=Math.floor(ut.depth*nt):Te=1,De=0,He=0,Qe=0}q!==null?(Pe=q.x,et=q.y,xt=q.z):(Pe=0,et=0,xt=0);const dt=ce.convert(k.format),It=ce.convert(k.type);let Ce;k.isData3DTexture?(be.setTexture3D(k,0),Ce=O.TEXTURE_3D):k.isDataArrayTexture||k.isCompressedArrayTexture?(be.setTexture2DArray(k,0),Ce=O.TEXTURE_2D_ARRAY):(be.setTexture2D(k,0),Ce=O.TEXTURE_2D),ie.activeTexture(O.TEXTURE0),ie.pixelStorei(O.UNPACK_FLIP_Y_WEBGL,k.flipY),ie.pixelStorei(O.UNPACK_PREMULTIPLY_ALPHA_WEBGL,k.premultiplyAlpha),ie.pixelStorei(O.UNPACK_ALIGNMENT,k.unpackAlignment);const Gt=ie.getParameter(O.UNPACK_ROW_LENGTH),st=ie.getParameter(O.UNPACK_IMAGE_HEIGHT),qi=ie.getParameter(O.UNPACK_SKIP_PIXELS),Nt=ie.getParameter(O.UNPACK_SKIP_ROWS),dr=ie.getParameter(O.UNPACK_SKIP_IMAGES);ie.pixelStorei(O.UNPACK_ROW_LENGTH,ut.width),ie.pixelStorei(O.UNPACK_IMAGE_HEIGHT,ut.height),ie.pixelStorei(O.UNPACK_SKIP_PIXELS,De),ie.pixelStorei(O.UNPACK_SKIP_ROWS,He),ie.pixelStorei(O.UNPACK_SKIP_IMAGES,Qe);const Di=x.isDataArrayTexture||x.isData3DTexture,Yi=k.isDataArrayTexture||k.isData3DTexture;if(x.isDepthTexture){const nt=Se.get(x),Lt=Se.get(k),ti=Se.get(nt.__renderTarget),mt=Se.get(Lt.__renderTarget);ie.bindFramebuffer(O.READ_FRAMEBUFFER,ti.__webglFramebuffer),ie.bindFramebuffer(O.DRAW_FRAMEBUFFER,mt.__webglFramebuffer);for(let Rt=0;Rt<Te;Rt++)Di&&(O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,Se.get(x).__webglTexture,Y,Qe+Rt),O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,Se.get(k).__webglTexture,xe,xt+Rt)),O.blitFramebuffer(De,He,De+Ae,He+ve,Pe,et,Pe+Ae,et+ve,O.DEPTH_BUFFER_BIT,O.NEAREST);ie.bindFramebuffer(O.READ_FRAMEBUFFER,null),ie.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else if(Y!==0||x.isRenderTargetTexture||Se.has(x)){const nt=Se.get(x),Lt=Se.get(k);ie.bindFramebuffer(O.READ_FRAMEBUFFER,w),ie.bindFramebuffer(O.DRAW_FRAMEBUFFER,N);for(let ti=0;ti<Te;ti++)Di?O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,nt.__webglTexture,Y,Qe+ti):O.framebufferTexture2D(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,nt.__webglTexture,Y),Yi?O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,Lt.__webglTexture,xe,xt+ti):O.framebufferTexture2D(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,Lt.__webglTexture,xe),Y!==0?O.blitFramebuffer(De,He,De+Ae,He+ve,Pe,et,Pe+Ae,et+ve,O.COLOR_BUFFER_BIT,O.NEAREST):Yi?O.copyTexSubImage3D(Ce,xe,Pe,et,xt+ti,De,He,Ae,ve):O.copyTexSubImage2D(Ce,xe,Pe,et,De,He,Ae,ve);ie.bindFramebuffer(O.READ_FRAMEBUFFER,null),ie.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else Yi?x.isDataTexture||x.isData3DTexture?O.texSubImage3D(Ce,xe,Pe,et,xt,Ae,ve,Te,dt,It,ut.data):k.isCompressedArrayTexture?O.compressedTexSubImage3D(Ce,xe,Pe,et,xt,Ae,ve,Te,dt,ut.data):O.texSubImage3D(Ce,xe,Pe,et,xt,Ae,ve,Te,dt,It,ut):x.isDataTexture?O.texSubImage2D(O.TEXTURE_2D,xe,Pe,et,Ae,ve,dt,It,ut.data):x.isCompressedTexture?O.compressedTexSubImage2D(O.TEXTURE_2D,xe,Pe,et,ut.width,ut.height,dt,ut.data):O.texSubImage2D(O.TEXTURE_2D,xe,Pe,et,Ae,ve,dt,It,ut);ie.pixelStorei(O.UNPACK_ROW_LENGTH,Gt),ie.pixelStorei(O.UNPACK_IMAGE_HEIGHT,st),ie.pixelStorei(O.UNPACK_SKIP_PIXELS,qi),ie.pixelStorei(O.UNPACK_SKIP_ROWS,Nt),ie.pixelStorei(O.UNPACK_SKIP_IMAGES,dr),xe===0&&k.generateMipmaps===!0&&k.mipmapsAutoUpdate===!0&&O.generateMipmap(Ce),ie.unbindTexture()},this.initRenderTarget=function(x){Se.get(x).__webglFramebuffer===void 0&&be.setupRenderTarget(x)},this.initTexture=function(x){x.isCubeTexture?be.setTextureCube(x,0):x.isData3DTexture?be.setTexture3D(x,0):x.isDataArrayTexture||x.isCompressedArrayTexture?be.setTexture2DArray(x,0):be.setTexture2D(x,0),ie.unbindTexture()},this.resetState=function(){B=0,z=0,Q=null,ie.reset(),me.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ci}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorSpace=tt._getDrawingBufferColorSpace(e),t.unpackColorSpace=tt._getUnpackColorSpace()}}const bl={type:"change"},no={type:"start"},Mc={type:"end"},Or=new Zs,yl=new Ti,gg=Math.cos(70*Wt.DEG2RAD),bt=new X,Ht=2*Math.PI,ot={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},Oa=1e-6;class vg extends xh{constructor(e,t=null){super(e,t),this.state=ot.NONE,this.target=new X,this.cursor=new X,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:Mn.ROTATE,MIDDLE:Mn.DOLLY,RIGHT:Mn.PAN},this.touches={ONE:xn.ROTATE,TWO:xn.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._cursorStyle="auto",this._domElementKeyEvents=null,this._lastPosition=new X,this._lastQuaternion=new di,this._lastTargetPosition=new X,this._quat=new di().setFromUnitVectors(e.up,new X(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new Qo,this._sphericalDelta=new Qo,this._scale=1,this._panOffset=new X,this._rotateStart=new Oe,this._rotateEnd=new Oe,this._rotateDelta=new Oe,this._panStart=new Oe,this._panEnd=new Oe,this._panDelta=new Oe,this._dollyStart=new Oe,this._dollyEnd=new Oe,this._dollyDelta=new Oe,this._dollyDirection=new X,this._mouse=new Oe,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=Sg.bind(this),this._onPointerDown=_g.bind(this),this._onPointerUp=xg.bind(this),this._onContextMenu=Ag.bind(this),this._onMouseWheel=yg.bind(this),this._onKeyDown=Tg.bind(this),this._onTouchStart=wg.bind(this),this._onTouchMove=Eg.bind(this),this._onMouseDown=Mg.bind(this),this._onMouseMove=bg.bind(this),this._interceptControlDown=Rg.bind(this),this._interceptControlUp=Pg.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}set cursorStyle(e){this._cursorStyle=e,e==="grab"?this.domElement.style.cursor="grab":this.domElement.style.cursor="auto"}get cursorStyle(){return this._cursorStyle}connect(e){super.connect(e),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.ownerDocument.addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.state=ot.NONE,this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.ownerDocument.removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{capture:!0}),this._controlActive=!1,this._pointers.length=0,this._pointerPositions={},this.domElement.style.touchAction="",this.domElement.style.cursor="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(e){e.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=e}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(bl),this.update(),this.state=ot.NONE}pan(e,t){this._pan(e,t),this.update()}dollyIn(e){this._dollyIn(e),this.update()}dollyOut(e){this._dollyOut(e),this.update()}rotateLeft(e){this._rotateLeft(e),this.update()}rotateUp(e){this._rotateUp(e),this.update()}update(e=null){const t=this.object.position;bt.copy(t).sub(this.target),bt.applyQuaternion(this._quat),this._spherical.setFromVector3(bt),this.autoRotate&&this.state===ot.NONE&&this._rotateLeft(this._getAutoRotationAngle(e)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let i=this.minAzimuthAngle,r=this.maxAzimuthAngle;isFinite(i)&&isFinite(r)&&(i<-Math.PI?i+=Ht:i>Math.PI&&(i-=Ht),r<-Math.PI?r+=Ht:r>Math.PI&&(r-=Ht),i<=r?this._spherical.theta=Math.max(i,Math.min(r,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(i+r)/2?Math.max(i,this._spherical.theta):Math.min(r,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let a=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{const s=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),a=s!=this._spherical.radius}if(bt.setFromSpherical(this._spherical),bt.applyQuaternion(this._quatInverse),t.copy(this.target).add(bt),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let s=null;if(this.object.isPerspectiveCamera){const o=bt.length();s=this._clampDistance(o*this._scale);const c=o-s;this.object.position.addScaledVector(this._dollyDirection,c),this.object.updateMatrixWorld(),a=!!c}else if(this.object.isOrthographicCamera){const o=new X(this._mouse.x,this._mouse.y,0);o.unproject(this.object);const c=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),a=c!==this.object.zoom;const l=new X(this._mouse.x,this._mouse.y,0);l.unproject(this.object),this.object.position.sub(l).add(o),this.object.updateMatrixWorld(),s=bt.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;s!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(s).add(this.object.position):(Or.origin.copy(this.object.position),Or.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(Or.direction))<gg?this.object.lookAt(this.target):(yl.setFromNormalAndCoplanarPoint(this.object.up,this.target),Or.intersectPlane(yl,this.target))))}else if(this.object.isOrthographicCamera){const s=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),s!==this.object.zoom&&(this.object.updateProjectionMatrix(),a=!0)}return this._scale=1,this._performCursorZoom=!1,a||this._lastPosition.distanceToSquared(this.object.position)>Oa||8*(1-this._lastQuaternion.dot(this.object.quaternion))>Oa||this._lastTargetPosition.distanceToSquared(this.target)>Oa?(this.dispatchEvent(bl),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(e){return e!==null?Ht/60*this.autoRotateSpeed*e:Ht/60/60*this.autoRotateSpeed}_getZoomScale(e){const t=Math.abs(e*.01);return Math.pow(.95,this.zoomSpeed*t)}_rotateLeft(e){this._sphericalDelta.theta-=e}_rotateUp(e){this._sphericalDelta.phi-=e}_panLeft(e,t){bt.setFromMatrixColumn(t,0),bt.multiplyScalar(-e),this._panOffset.add(bt)}_panUp(e,t){this.screenSpacePanning===!0?bt.setFromMatrixColumn(t,1):(bt.setFromMatrixColumn(t,0),bt.crossVectors(this.object.up,bt)),bt.multiplyScalar(e),this._panOffset.add(bt)}_pan(e,t){const i=this.domElement;if(this.object.isPerspectiveCamera){const r=this.object.position;bt.copy(r).sub(this.target);let a=bt.length();a*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*e*a/i.clientHeight,this.object.matrix),this._panUp(2*t*a/i.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(e*(this.object.right-this.object.left)/this.object.zoom/i.clientWidth,this.object.matrix),this._panUp(t*(this.object.top-this.object.bottom)/this.object.zoom/i.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(e,t){if(!this.zoomToCursor)return;this._performCursorZoom=!0;const i=this.domElement.getBoundingClientRect(),r=e-i.left,a=t-i.top,s=i.width,o=i.height;this._mouse.x=r/s*2-1,this._mouse.y=-(a/o)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(e){return Math.max(this.minDistance,Math.min(this.maxDistance,e))}_handleMouseDownRotate(e){this._rotateStart.set(e.clientX,e.clientY)}_handleMouseDownDolly(e){this._updateZoomParameters(e.clientX,e.clientY),this._dollyStart.set(e.clientX,e.clientY)}_handleMouseDownPan(e){this._panStart.set(e.clientX,e.clientY)}_handleMouseMoveRotate(e){this._rotateEnd.set(e.clientX,e.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const t=this.domElement;this._rotateLeft(Ht*this._rotateDelta.x/t.clientHeight),this._rotateUp(Ht*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(e){this._dollyEnd.set(e.clientX,e.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.zoomToCursor&&(this._performCursorZoom=!0,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()),this.update()}_handleMouseMovePan(e){this._panEnd.set(e.clientX,e.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(e){this._updateZoomParameters(e.clientX,e.clientY),e.deltaY<0?this._dollyIn(this._getZoomScale(e.deltaY)):e.deltaY>0&&this._dollyOut(this._getZoomScale(e.deltaY)),this.update()}_handleKeyDown(e){let t=!1;switch(e.code){case this.keys.UP:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(Ht*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),t=!0;break;case this.keys.BOTTOM:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(-Ht*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),t=!0;break;case this.keys.LEFT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(Ht*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),t=!0;break;case this.keys.RIGHT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(-Ht*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),t=!0;break}t&&(e.preventDefault(),this.update())}_handleTouchStartRotate(e){if(this._pointers.length===1)this._rotateStart.set(e.pageX,e.pageY);else{const t=this._getSecondPointerPosition(e),i=.5*(e.pageX+t.x),r=.5*(e.pageY+t.y);this._rotateStart.set(i,r)}}_handleTouchStartPan(e){if(this._pointers.length===1)this._panStart.set(e.pageX,e.pageY);else{const t=this._getSecondPointerPosition(e),i=.5*(e.pageX+t.x),r=.5*(e.pageY+t.y);this._panStart.set(i,r)}}_handleTouchStartDolly(e){const t=this._getSecondPointerPosition(e),i=e.pageX-t.x,r=e.pageY-t.y,a=Math.sqrt(i*i+r*r);this._dollyStart.set(0,a)}_handleTouchStartDollyPan(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enablePan&&this._handleTouchStartPan(e)}_handleTouchStartDollyRotate(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enableRotate&&this._handleTouchStartRotate(e)}_handleTouchMoveRotate(e){if(this._pointers.length==1)this._rotateEnd.set(e.pageX,e.pageY);else{const i=this._getSecondPointerPosition(e),r=.5*(e.pageX+i.x),a=.5*(e.pageY+i.y);this._rotateEnd.set(r,a)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const t=this.domElement;this._rotateLeft(Ht*this._rotateDelta.x/t.clientHeight),this._rotateUp(Ht*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(e){if(this._pointers.length===1)this._panEnd.set(e.pageX,e.pageY);else{const t=this._getSecondPointerPosition(e),i=.5*(e.pageX+t.x),r=.5*(e.pageY+t.y);this._panEnd.set(i,r)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(e){const t=this._getSecondPointerPosition(e),i=e.pageX-t.x,r=e.pageY-t.y,a=Math.sqrt(i*i+r*r);this._dollyEnd.set(0,a),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);const s=(e.pageX+t.x)*.5,o=(e.pageY+t.y)*.5;this._updateZoomParameters(s,o)}_handleTouchMoveDollyPan(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enablePan&&this._handleTouchMovePan(e)}_handleTouchMoveDollyRotate(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enableRotate&&this._handleTouchMoveRotate(e)}_addPointer(e){this._pointers.push(e.pointerId)}_removePointer(e){delete this._pointerPositions[e.pointerId];for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId){this._pointers.splice(t,1);return}}_isTrackingPointer(e){for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId)return!0;return!1}_trackPointer(e){let t=this._pointerPositions[e.pointerId];t===void 0&&(t=new Oe,this._pointerPositions[e.pointerId]=t),t.set(e.pageX,e.pageY)}_getSecondPointerPosition(e){const t=e.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[t]}_customWheelEvent(e){const t=e.deltaMode,i={clientX:e.clientX,clientY:e.clientY,deltaY:e.deltaY};switch(t){case 1:i.deltaY*=16;break;case 2:i.deltaY*=100;break}return e.ctrlKey&&!this._controlActive&&(i.deltaY*=10),i}}function _g(n){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(n.pointerId),this.domElement.ownerDocument.addEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(n)&&(this._addPointer(n),n.pointerType==="touch"?this._onTouchStart(n):this._onMouseDown(n),this._cursorStyle==="grab"&&(this.domElement.style.cursor="grabbing")))}function Sg(n){this.enabled!==!1&&(n.pointerType==="touch"?this._onTouchMove(n):this._onMouseMove(n))}function xg(n){switch(this._removePointer(n),this._pointers.length){case 0:this.domElement.releasePointerCapture(n.pointerId),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(Mc),this.state=ot.NONE,this._cursorStyle==="grab"&&(this.domElement.style.cursor="grab");break;case 1:const e=this._pointers[0],t=this._pointerPositions[e];this._onTouchStart({pointerId:e,pageX:t.x,pageY:t.y});break}}function Mg(n){let e;switch(n.button){case 0:e=this.mouseButtons.LEFT;break;case 1:e=this.mouseButtons.MIDDLE;break;case 2:e=this.mouseButtons.RIGHT;break;default:e=-1}switch(e){case Mn.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(n),this.state=ot.DOLLY;break;case Mn.ROTATE:if(n.ctrlKey||n.metaKey||n.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(n),this.state=ot.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(n),this.state=ot.ROTATE}break;case Mn.PAN:if(n.ctrlKey||n.metaKey||n.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(n),this.state=ot.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(n),this.state=ot.PAN}break;default:this.state=ot.NONE}this.state!==ot.NONE&&this.dispatchEvent(no)}function bg(n){switch(this.state){case ot.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(n);break;case ot.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(n);break;case ot.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(n);break}}function yg(n){this.enabled===!1||this.enableZoom===!1||this.state!==ot.NONE||(n.preventDefault(),this.dispatchEvent(no),this._handleMouseWheel(this._customWheelEvent(n)),this.dispatchEvent(Mc))}function Tg(n){this.enabled!==!1&&this._handleKeyDown(n)}function wg(n){switch(this._trackPointer(n),this._pointers.length){case 1:switch(this.touches.ONE){case xn.ROTATE:if(this.enableRotate===!1){this.state=ot.NONE;break}this._handleTouchStartRotate(n),this.state=ot.TOUCH_ROTATE;break;case xn.PAN:if(this.enablePan===!1){this.state=ot.NONE;break}this._handleTouchStartPan(n),this.state=ot.TOUCH_PAN;break;default:this.state=ot.NONE}break;case 2:switch(this.touches.TWO){case xn.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(n),this.state=ot.TOUCH_DOLLY_PAN;break;case xn.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(n),this.state=ot.TOUCH_DOLLY_ROTATE;break;default:this.state=ot.NONE}break;default:this.state=ot.NONE}this.state!==ot.NONE&&this.dispatchEvent(no)}function Eg(n){switch(this._trackPointer(n),this.state){case ot.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(n),this.update();break;case ot.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(n),this.update();break;case ot.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(n),this.update();break;case ot.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(n),this.update();break;default:this.state=ot.NONE}}function Ag(n){this.enabled!==!1&&n.preventDefault()}function Rg(n){n.key==="Control"&&(this._controlActive=!0,this.domElement.ownerDocument.addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function Pg(n){n.key==="Control"&&(this._controlActive=!1,this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}class Cg extends hh{constructor(e){super(e),this.type=Dt}parse(e){const s=function(S,D){switch(S){case 1:throw new Error("THREE.HDRLoader: Read Error: "+(D||""));case 2:throw new Error("THREE.HDRLoader: Write Error: "+(D||""));case 3:throw new Error("THREE.HDRLoader: Bad File Format: "+(D||""));default:case 4:throw new Error("THREE.HDRLoader: Memory Error: "+(D||""))}},f=function(S,D,P){D=D||1024;let F=S.pos,U=-1,w=0,N="",B=String.fromCharCode.apply(null,new Uint16Array(S.subarray(F,F+128)));for(;0>(U=B.indexOf(`
`))&&w<D&&F<S.byteLength;)N+=B,w+=B.length,F+=128,B=String.fromCharCode.apply(null,new Uint16Array(S.subarray(F,F+128)));return-1<U?(S.pos+=w+U+1,N+B.slice(0,U)):!1},h=function(S){const D=/^#\?(\S+)/,P=/^\s*GAMMA\s*=\s*(\d+(\.\d+)?)\s*$/,L=/^\s*EXPOSURE\s*=\s*(\d+(\.\d+)?)\s*$/,F=/^\s*FORMAT=(\S+)\s*$/,U=/^\s*\-Y\s+(\d+)\s+\+X\s+(\d+)\s*$/,w={valid:0,string:"",comments:"",programtype:"RGBE",format:"",gamma:1,exposure:1,width:0,height:0};let N,B;for((S.pos>=S.byteLength||!(N=f(S)))&&s(1,"no header found"),(B=N.match(D))||s(3,"bad initial token"),w.valid|=1,w.programtype=B[1],w.string+=N+`
`;N=f(S),N!==!1;){if(w.string+=N+`
`,N.charAt(0)==="#"){w.comments+=N+`
`;continue}if((B=N.match(P))&&(w.gamma=parseFloat(B[1])),(B=N.match(L))&&(w.exposure=parseFloat(B[1])),(B=N.match(F))&&(w.valid|=2,w.format=B[1]),(B=N.match(U))&&(w.valid|=4,w.height=parseInt(B[1],10),w.width=parseInt(B[2],10)),w.valid&2&&w.valid&4)break}return w.valid&2||s(3,"missing format specifier"),w.valid&4||s(3,"missing image size specifier"),w},u=function(S,D,P){const L=D;if(L<8||L>32767||S[0]!==2||S[1]!==2||S[2]&128)return new Uint8Array(S);L!==(S[2]<<8|S[3])&&s(3,"wrong scanline width");const F=new Uint8Array(4*D*P);F.length||s(4,"unable to allocate buffer space");let U=0,w=0;const N=4*L,B=new Uint8Array(4),z=new Uint8Array(N);let Q=P;for(;Q>0&&w<S.byteLength;){w+4>S.byteLength&&s(1),B[0]=S[w++],B[1]=S[w++],B[2]=S[w++],B[3]=S[w++],(B[0]!=2||B[1]!=2||(B[2]<<8|B[3])!=L)&&s(3,"bad rgbe scanline format");let A=0,G;for(;A<N&&w<S.byteLength;){G=S[w++];const te=G>128;if(te&&(G-=128),(G===0||A+G>N)&&s(3,"bad scanline data"),te){const fe=S[w++];for(let H=0;H<G;H++)z[A++]=fe}else z.set(S.subarray(w,w+G),A),A+=G,w+=G}const V=L;for(let te=0;te<V;te++){let fe=0;F[U]=z[te+fe],fe+=L,F[U+1]=z[te+fe],fe+=L,F[U+2]=z[te+fe],fe+=L,F[U+3]=z[te+fe],U+=4}Q--}return F},v=function(S,D,P,L){const F=S[D+3],U=Math.pow(2,F-128)/255;P[L+0]=S[D+0]*U,P[L+1]=S[D+1]*U,P[L+2]=S[D+2]*U,P[L+3]=1},b=function(S,D,P,L){const F=S[D+3],U=Math.pow(2,F-128)/255;P[L+0]=_r.toHalfFloat(Math.min(S[D+0]*U,65504)),P[L+1]=_r.toHalfFloat(Math.min(S[D+1]*U,65504)),P[L+2]=_r.toHalfFloat(Math.min(S[D+2]*U,65504)),P[L+3]=_r.toHalfFloat(1)},g=new Uint8Array(e);g.pos=0;const p=h(g),y=p.width,C=p.height,M=u(g.subarray(g.pos),y,C);let R,T,m;switch(this.type){case Jt:m=M.length/4;const S=new Float32Array(m*4);for(let P=0;P<m;P++)v(M,P*4,S,P*4);R=S,T=Jt;break;case Dt:m=M.length/4;const D=new Uint16Array(m*4);for(let P=0;P<m;P++)b(M,P*4,D,P*4);R=D,T=Dt;break;default:throw new Error("THREE.HDRLoader: Unsupported type: "+this.type)}return{width:y,height:C,data:R,header:p.string,gamma:p.gamma,exposure:p.exposure,type:T,colorSpace:nr,minFilter:Tt,magFilter:Tt,generateMipmaps:!1,flipY:!0}}setDataType(e){return this.type=e,this}}class Lg extends Ql{constructor(){super(),this.name="RoomEnvironment",this.position.y=-3.5;const e=new Pn;e.deleteAttribute("uv");const t=new na({side:Vt}),i=new na,r=new ph(16777215,900,28,2);r.position.set(.418,16.199,.3),this.add(r);const a=new Ct(e,t);a.position.set(-.757,13.219,.717),a.scale.set(31.713,28.305,28.591),this.add(a);const s=new $s(e,i,6),o=new wt;o.position.set(-10.906,2.009,1.846),o.rotation.set(0,-.195,0),o.scale.set(2.328,7.905,4.651),o.updateMatrix(),s.setMatrixAt(0,o.matrix),o.position.set(-5.607,-.754,-.758),o.rotation.set(0,.994,0),o.scale.set(1.97,1.534,3.955),o.updateMatrix(),s.setMatrixAt(1,o.matrix),o.position.set(6.167,.857,7.803),o.rotation.set(0,.561,0),o.scale.set(3.927,6.285,3.687),o.updateMatrix(),s.setMatrixAt(2,o.matrix),o.position.set(-2.017,.018,6.124),o.rotation.set(0,.333,0),o.scale.set(2.002,4.566,2.064),o.updateMatrix(),s.setMatrixAt(3,o.matrix),o.position.set(2.291,-.756,-2.621),o.rotation.set(0,-.286,0),o.scale.set(1.546,1.552,1.496),o.updateMatrix(),s.setMatrixAt(4,o.matrix),o.position.set(-2.193,-.369,-5.547),o.rotation.set(0,.516,0),o.scale.set(3.875,3.487,2.986),o.updateMatrix(),s.setMatrixAt(5,o.matrix),this.add(s);const c=new Ct(e,Sn(50));c.position.set(-16.116,14.37,8.208),c.scale.set(.1,2.428,2.739),this.add(c);const l=new Ct(e,Sn(50));l.position.set(-16.109,18.021,-8.207),l.scale.set(.1,2.425,2.751),this.add(l);const d=new Ct(e,Sn(17));d.position.set(14.904,12.198,-1.832),d.scale.set(.15,4.265,6.331),this.add(d);const f=new Ct(e,Sn(43));f.position.set(-.462,8.89,14.52),f.scale.set(4.38,5.441,.088),this.add(f);const h=new Ct(e,Sn(20));h.position.set(3.235,11.486,-12.541),h.scale.set(2.5,2,.1),this.add(h);const u=new Ct(e,Sn(100));u.position.set(0,20,0),u.scale.set(1,.1,1),this.add(u)}dispose(){const e=new Set;this.traverse(t=>{t.isMesh&&(e.add(t.geometry),e.add(t.material))});for(const t of e)t.dispose()}}function Sn(n){return new rh({color:0,emissive:16777215,emissiveIntensity:n})}const Kr={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};class Ln{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}}const Dg=new to(-1,1,1,-1,0,1);class Fg extends ei{constructor(){super(),this.setAttribute("position",new St([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new St([0,2,0,0,2,0],2))}}const Ig=new Fg;class ro{constructor(e){this._mesh=new Ct(Ig,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,Dg)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}}class Ng extends Ln{constructor(e,t="tDiffuse"){super(),this.textureID=t,this.uniforms=null,this.material=null,e instanceof Yt?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=ki.clone(e.uniforms),this.material=new Yt({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this._fsQuad=new ro(this.material)}render(e,t,i){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=i.texture),this._fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}class Tl extends Ln{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,i){const r=e.getContext(),a=e.state;a.buffers.color.setMask(!1),a.buffers.depth.setMask(!1),a.buffers.color.setLocked(!0),a.buffers.depth.setLocked(!0);let s,o;this.inverse?(s=0,o=1):(s=1,o=0),a.buffers.stencil.setTest(!0),a.buffers.stencil.setOp(r.REPLACE,r.REPLACE,r.REPLACE),a.buffers.stencil.setFunc(r.ALWAYS,s,4294967295),a.buffers.stencil.setClear(o),a.buffers.stencil.setLocked(!0),e.setRenderTarget(i),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),a.buffers.color.setLocked(!1),a.buffers.depth.setLocked(!1),a.buffers.color.setMask(!0),a.buffers.depth.setMask(!0),a.buffers.stencil.setLocked(!1),a.buffers.stencil.setFunc(r.EQUAL,1,4294967295),a.buffers.stencil.setOp(r.KEEP,r.KEEP,r.KEEP),a.buffers.stencil.setLocked(!0)}}class Ug extends Ln{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}}class Og{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){const i=e.getSize(new Oe);this._width=i.width,this._height=i.height,t=new Kt(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:Dt}),t.texture.name="EffectComposer.rt1"}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new Ng(Kr),this.copyPass.material.blending=zt,this.timer=new vh}swapBuffers(){const e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){const t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){this.timer.update(),e===void 0&&(e=this.timer.getDelta());const t=this.renderer.getRenderTarget();let i=!1;for(let r=0,a=this.passes.length;r<a;r++){const s=this.passes[r];if(s.enabled!==!1){if(s.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(r),s.render(this.renderer,this.writeBuffer,this.readBuffer,e,i),s.needsSwap){if(i){const o=this.renderer.getContext(),c=this.renderer.state.buffers.stencil;c.setFunc(o.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),c.setFunc(o.EQUAL,1,4294967295)}this.swapBuffers()}Tl!==void 0&&(s instanceof Tl?i=!0:s instanceof Ug&&(i=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){const t=this.renderer.getSize(new Oe);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;const i=this._width*this._pixelRatio,r=this._height*this._pixelRatio;this.renderTarget1.setSize(i,r),this.renderTarget2.setSize(i,r);for(let a=0;a<this.passes.length;a++)this.passes[a].setSize(i,r)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}class Bg extends Ln{constructor(e,t,i=null,r=null,a=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=i,this.clearColor=r,this.clearAlpha=a,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new Ne}render(e,t,i){const r=e.autoClear;e.autoClear=!1;let a,s;this.overrideMaterial!==null&&(s=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(a=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:i),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(a),this.overrideMaterial!==null&&(this.scene.overrideMaterial=s),e.autoClear=r}}const Br={defines:{PERSPECTIVE_CAMERA:1,SAMPLES:16,NORMAL_VECTOR_TYPE:1,SCREEN_SPACE_RADIUS:0,SCREEN_SPACE_RADIUS_SCALE:100,SCENE_CLIP_BOX:0},uniforms:{tNormal:{value:null},tDepth:{value:null},tNoise:{value:null},resolution:{value:new Oe},cameraNear:{value:null},cameraFar:{value:null},cameraProjectionMatrix:{value:new at},cameraProjectionMatrixInverse:{value:new at},cameraWorldMatrix:{value:new at},radius:{value:.25},distanceExponent:{value:1},thickness:{value:1},distanceFallOff:{value:1},scale:{value:1},sceneBoxMin:{value:new X(-1,-1,-1)},sceneBoxMax:{value:new X(1,1,1)}},vertexShader:`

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
		}`},Gr={defines:{PERSPECTIVE_CAMERA:1},uniforms:{tDepth:{value:null},cameraNear:{value:null},cameraFar:{value:null}},vertexShader:`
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

		}`},Ba={uniforms:{tDiffuse:{value:null},intensity:{value:1}},vertexShader:`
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
		}`};function Gg(n=5){const e=Math.floor(n)%2===0?Math.floor(n)+1:Math.floor(n),t=kg(e),i=t.length,r=new Uint8Array(i*4);for(let s=0;s<i;++s){const o=t[s],c=2*Math.PI*o/i,l=new X(Math.cos(c),Math.sin(c),0).normalize();r[s*4]=(l.x*.5+.5)*255,r[s*4+1]=(l.y*.5+.5)*255,r[s*4+2]=127,r[s*4+3]=255}const a=new wn(r,e,e);return a.wrapS=Qi,a.wrapT=Qi,a.needsUpdate=!0,a}function kg(n){const e=Math.floor(n)%2===0?Math.floor(n)+1:Math.floor(n),t=e*e,i=Array(t).fill(0);let r=Math.floor(e/2),a=e-1;for(let s=1;s<=t;){if(r===-1&&a===e?(a=e-2,r=0):(a===e&&(a=0),r<0&&(r=e-1)),i[r*e+a]!==0){a-=2,r++;continue}else i[r*e+a]=s++;a++,r--}return i}const kr={defines:{SAMPLES:16,SAMPLE_VECTORS:bc(16,2,1),NORMAL_VECTOR_TYPE:1},uniforms:{tDiffuse:{value:null},tNormal:{value:null},tDepth:{value:null},tNoise:{value:null},resolution:{value:new Oe},cameraProjectionMatrixInverse:{value:new at},lumaPhi:{value:5},depthPhi:{value:5},normalPhi:{value:5},radius:{value:4},index:{value:0}},vertexShader:`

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
		}`};function bc(n,e,t){const i=zg(n,e,t);let r="vec3[SAMPLES](";for(let a=0;a<n;a++){const s=i[a];r+=`vec3(${s.x}, ${s.y}, ${s.z})${a<n-1?",":")"}`}return r}function zg(n,e,t){const i=[];for(let r=0;r<n;r++){const a=2*Math.PI*e*r/n,s=Math.pow(r/(n-1),t);i.push(new X(Math.cos(a),Math.sin(a),s))}return i}class Vg{constructor(e=Math){this.grad3=[[1,1,0],[-1,1,0],[1,-1,0],[-1,-1,0],[1,0,1],[-1,0,1],[1,0,-1],[-1,0,-1],[0,1,1],[0,-1,1],[0,1,-1],[0,-1,-1]],this.grad4=[[0,1,1,1],[0,1,1,-1],[0,1,-1,1],[0,1,-1,-1],[0,-1,1,1],[0,-1,1,-1],[0,-1,-1,1],[0,-1,-1,-1],[1,0,1,1],[1,0,1,-1],[1,0,-1,1],[1,0,-1,-1],[-1,0,1,1],[-1,0,1,-1],[-1,0,-1,1],[-1,0,-1,-1],[1,1,0,1],[1,1,0,-1],[1,-1,0,1],[1,-1,0,-1],[-1,1,0,1],[-1,1,0,-1],[-1,-1,0,1],[-1,-1,0,-1],[1,1,1,0],[1,1,-1,0],[1,-1,1,0],[1,-1,-1,0],[-1,1,1,0],[-1,1,-1,0],[-1,-1,1,0],[-1,-1,-1,0]],this.p=[];for(let t=0;t<256;t++)this.p[t]=Math.floor(e.random()*256);this.perm=[];for(let t=0;t<512;t++)this.perm[t]=this.p[t&255];this.simplex=[[0,1,2,3],[0,1,3,2],[0,0,0,0],[0,2,3,1],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,2,3,0],[0,2,1,3],[0,0,0,0],[0,3,1,2],[0,3,2,1],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,3,2,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,2,0,3],[0,0,0,0],[1,3,0,2],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,3,0,1],[2,3,1,0],[1,0,2,3],[1,0,3,2],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,0,3,1],[0,0,0,0],[2,1,3,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,0,1,3],[0,0,0,0],[0,0,0,0],[0,0,0,0],[3,0,1,2],[3,0,2,1],[0,0,0,0],[3,1,2,0],[2,1,0,3],[0,0,0,0],[0,0,0,0],[0,0,0,0],[3,1,0,2],[0,0,0,0],[3,2,0,1],[3,2,1,0]]}noise(e,t){let i,r,a;const s=.5*(Math.sqrt(3)-1),o=(e+t)*s,c=Math.floor(e+o),l=Math.floor(t+o),d=(3-Math.sqrt(3))/6,f=(c+l)*d,h=c-f,u=l-f,v=e-h,b=t-u;let g,p;v>b?(g=1,p=0):(g=0,p=1);const y=v-g+d,C=b-p+d,M=v-1+2*d,R=b-1+2*d,T=c&255,m=l&255,S=this.perm[T+this.perm[m]]%12,D=this.perm[T+g+this.perm[m+p]]%12,P=this.perm[T+1+this.perm[m+1]]%12;let L=.5-v*v-b*b;L<0?i=0:(L*=L,i=L*L*this._dot(this.grad3[S],v,b));let F=.5-y*y-C*C;F<0?r=0:(F*=F,r=F*F*this._dot(this.grad3[D],y,C));let U=.5-M*M-R*R;return U<0?a=0:(U*=U,a=U*U*this._dot(this.grad3[P],M,R)),70*(i+r+a)}noise3d(e,t,i){let r,a,s,o;const l=(e+t+i)*.3333333333333333,d=Math.floor(e+l),f=Math.floor(t+l),h=Math.floor(i+l),u=1/6,v=(d+f+h)*u,b=d-v,g=f-v,p=h-v,y=e-b,C=t-g,M=i-p;let R,T,m,S,D,P;y>=C?C>=M?(R=1,T=0,m=0,S=1,D=1,P=0):y>=M?(R=1,T=0,m=0,S=1,D=0,P=1):(R=0,T=0,m=1,S=1,D=0,P=1):C<M?(R=0,T=0,m=1,S=0,D=1,P=1):y<M?(R=0,T=1,m=0,S=0,D=1,P=1):(R=0,T=1,m=0,S=1,D=1,P=0);const L=y-R+u,F=C-T+u,U=M-m+u,w=y-S+2*u,N=C-D+2*u,B=M-P+2*u,z=y-1+3*u,Q=C-1+3*u,A=M-1+3*u,G=d&255,V=f&255,te=h&255,fe=this.perm[G+this.perm[V+this.perm[te]]]%12,H=this.perm[G+R+this.perm[V+T+this.perm[te+m]]]%12,ae=this.perm[G+S+this.perm[V+D+this.perm[te+P]]]%12,pe=this.perm[G+1+this.perm[V+1+this.perm[te+1]]]%12;let Me=.6-y*y-C*C-M*M;Me<0?r=0:(Me*=Me,r=Me*Me*this._dot3(this.grad3[fe],y,C,M));let he=.6-L*L-F*F-U*U;he<0?a=0:(he*=he,a=he*he*this._dot3(this.grad3[H],L,F,U));let Re=.6-w*w-N*N-B*B;Re<0?s=0:(Re*=Re,s=Re*Re*this._dot3(this.grad3[ae],w,N,B));let Ye=.6-z*z-Q*Q-A*A;return Ye<0?o=0:(Ye*=Ye,o=Ye*Ye*this._dot3(this.grad3[pe],z,Q,A)),32*(r+a+s+o)}noise4d(e,t,i,r){const a=this.grad4,s=this.simplex,o=this.perm,c=(Math.sqrt(5)-1)/4,l=(5-Math.sqrt(5))/20;let d,f,h,u,v;const b=(e+t+i+r)*c,g=Math.floor(e+b),p=Math.floor(t+b),y=Math.floor(i+b),C=Math.floor(r+b),M=(g+p+y+C)*l,R=g-M,T=p-M,m=y-M,S=C-M,D=e-R,P=t-T,L=i-m,F=r-S,U=D>P?32:0,w=D>L?16:0,N=P>L?8:0,B=D>F?4:0,z=P>F?2:0,Q=L>F?1:0,A=U+w+N+B+z+Q,G=s[A][0]>=3?1:0,V=s[A][1]>=3?1:0,te=s[A][2]>=3?1:0,fe=s[A][3]>=3?1:0,H=s[A][0]>=2?1:0,ae=s[A][1]>=2?1:0,pe=s[A][2]>=2?1:0,Me=s[A][3]>=2?1:0,he=s[A][0]>=1?1:0,Re=s[A][1]>=1?1:0,Ye=s[A][2]>=1?1:0,ne=s[A][3]>=1?1:0,Ee=D-G+l,Fe=P-V+l,we=L-te+l,ze=F-fe+l,Ze=D-H+2*l,ct=P-ae+2*l,je=L-pe+2*l,ft=F-Me+2*l,it=D-he+3*l,ht=P-Re+3*l,pt=L-Ye+3*l,Be=F-ne+3*l,O=D-1+4*l,qe=P-1+4*l,Ve=L-1+4*l,_e=F-1+4*l,ie=g&255,Ke=p&255,Se=y&255,be=C&255,E=o[ie+o[Ke+o[Se+o[be]]]]%32,_=o[ie+G+o[Ke+V+o[Se+te+o[be+fe]]]]%32,W=o[ie+H+o[Ke+ae+o[Se+pe+o[be+Me]]]]%32,re=o[ie+he+o[Ke+Re+o[Se+Ye+o[be+ne]]]]%32,J=o[ie+1+o[Ke+1+o[Se+1+o[be+1]]]]%32;let se=.6-D*D-P*P-L*L-F*F;se<0?d=0:(se*=se,d=se*se*this._dot4(a[E],D,P,L,F));let le=.6-Ee*Ee-Fe*Fe-we*we-ze*ze;le<0?f=0:(le*=le,f=le*le*this._dot4(a[_],Ee,Fe,we,ze));let Z=.6-Ze*Ze-ct*ct-je*je-ft*ft;Z<0?h=0:(Z*=Z,h=Z*Z*this._dot4(a[W],Ze,ct,je,ft));let j=.6-it*it-ht*ht-pt*pt-Be*Be;j<0?u=0:(j*=j,u=j*j*this._dot4(a[re],it,ht,pt,Be));let ue=.6-O*O-qe*qe-Ve*Ve-_e*_e;return ue<0?v=0:(ue*=ue,v=ue*ue*this._dot4(a[J],O,qe,Ve,_e)),27*(d+f+h+u+v)}_dot(e,t,i){return e[0]*t+e[1]*i}_dot3(e,t,i,r){return e[0]*t+e[1]*i+e[2]*r}_dot4(e,t,i,r,a){return e[0]*t+e[1]*i+e[2]*r+e[3]*a}}class ai extends Ln{constructor(e,t,i=512,r=512,a,s,o){super(),this.width=i,this.height=r,this.clear=!0,this.camera=t,this.scene=e,this.output=0,this._renderGBuffer=!0,this._visibilityCache=[],this.blendIntensity=1,this.pdRings=2,this.pdRadiusExponent=2,this.pdSamples=16,this.gtaoNoiseTexture=Gg(),this.pdNoiseTexture=this._generateNoise(),this.gtaoRenderTarget=new Kt(this.width,this.height,{type:Dt,depthBuffer:!1}),this.pdRenderTarget=this.gtaoRenderTarget.clone(),this.gtaoMaterial=new Yt({defines:Object.assign({},Br.defines),uniforms:ki.clone(Br.uniforms),vertexShader:Br.vertexShader,fragmentShader:Br.fragmentShader,blending:zt,depthTest:!1,depthWrite:!1}),this.gtaoMaterial.defines.PERSPECTIVE_CAMERA=this.camera.isPerspectiveCamera?1:0,this.gtaoMaterial.uniforms.tNoise.value=this.gtaoNoiseTexture,this.gtaoMaterial.uniforms.resolution.value.set(this.width,this.height),this.gtaoMaterial.uniforms.cameraNear.value=this.camera.near,this.gtaoMaterial.uniforms.cameraFar.value=this.camera.far,this.normalMaterial=new nh,this.normalMaterial.blending=zt,this.pdMaterial=new Yt({defines:Object.assign({},kr.defines),uniforms:ki.clone(kr.uniforms),vertexShader:kr.vertexShader,fragmentShader:kr.fragmentShader,depthTest:!1,depthWrite:!1}),this.pdMaterial.uniforms.tDiffuse.value=this.gtaoRenderTarget.texture,this.pdMaterial.uniforms.tNoise.value=this.pdNoiseTexture,this.pdMaterial.uniforms.resolution.value.set(this.width,this.height),this.pdMaterial.uniforms.lumaPhi.value=10,this.pdMaterial.uniforms.depthPhi.value=2,this.pdMaterial.uniforms.normalPhi.value=3,this.pdMaterial.uniforms.radius.value=8,this.depthRenderMaterial=new Yt({defines:Object.assign({},Gr.defines),uniforms:ki.clone(Gr.uniforms),vertexShader:Gr.vertexShader,fragmentShader:Gr.fragmentShader,blending:zt}),this.depthRenderMaterial.uniforms.cameraNear.value=this.camera.near,this.depthRenderMaterial.uniforms.cameraFar.value=this.camera.far,this.copyMaterial=new Yt({uniforms:ki.clone(Kr.uniforms),vertexShader:Kr.vertexShader,fragmentShader:Kr.fragmentShader,transparent:!0,depthTest:!1,depthWrite:!1,blendSrc:Wa,blendDst:Xn,blendEquation:mi,blendSrcAlpha:Ha,blendDstAlpha:Xn,blendEquationAlpha:mi}),this.blendMaterial=new Yt({uniforms:ki.clone(Ba.uniforms),vertexShader:Ba.vertexShader,fragmentShader:Ba.fragmentShader,transparent:!0,depthTest:!1,depthWrite:!1,blending:Fl,blendSrc:Wa,blendDst:Xn,blendEquation:mi,blendSrcAlpha:Ha,blendDstAlpha:Xn,blendEquationAlpha:mi}),this._fsQuad=new ro(null),this._originalClearColor=new Ne,this.setGBuffer(a?a.depthTexture:void 0,a?a.normalTexture:void 0),s!==void 0&&this.updateGtaoMaterial(s),o!==void 0&&this.updatePdMaterial(o)}setSize(e,t){this.width=e,this.height=t,this.gtaoRenderTarget.setSize(e,t),this.normalRenderTarget&&this.normalRenderTarget.setSize(e,t),this.pdRenderTarget.setSize(e,t),this.gtaoMaterial.uniforms.resolution.value.set(e,t),this.gtaoMaterial.uniforms.cameraProjectionMatrix.value.copy(this.camera.projectionMatrix),this.gtaoMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse),this.pdMaterial.uniforms.resolution.value.set(e,t),this.pdMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse)}dispose(){this.gtaoNoiseTexture.dispose(),this.pdNoiseTexture.dispose(),this.normalRenderTarget&&this.normalRenderTarget.dispose(),this.gtaoRenderTarget.dispose(),this.pdRenderTarget.dispose(),this.normalMaterial.dispose(),this.pdMaterial.dispose(),this.copyMaterial.dispose(),this.depthRenderMaterial.dispose(),this._fsQuad.dispose()}get gtaoMap(){return this.pdRenderTarget.texture}setGBuffer(e,t){if(e!==void 0)this.depthTexture=e,this.normalTexture=t,this._renderGBuffer=!1;else{if(this.normalRenderTarget===void 0){const r=new nn;r.format=Ri,r.type=en,this.normalRenderTarget=new Kt(this.width,this.height,{minFilter:yt,magFilter:yt,type:Dt,depthTexture:r})}this.depthTexture=this.normalRenderTarget.depthTexture,this.normalTexture=this.normalRenderTarget.texture,this._renderGBuffer=!0}const i=this.normalTexture?1:0;this.gtaoMaterial.defines.NORMAL_VECTOR_TYPE=i,this.gtaoMaterial.needsUpdate=!0,this.gtaoMaterial.uniforms.tNormal.value=this.normalTexture,this.gtaoMaterial.uniforms.tDepth.value=this.depthTexture,this.pdMaterial.defines.NORMAL_VECTOR_TYPE=i,this.pdMaterial.needsUpdate=!0,this.pdMaterial.uniforms.tNormal.value=this.normalTexture,this.pdMaterial.uniforms.tDepth.value=this.depthTexture,this.depthRenderMaterial.uniforms.tDepth.value=this.depthTexture}setSceneClipBox(e){e?(this.gtaoMaterial.needsUpdate=this.gtaoMaterial.defines.SCENE_CLIP_BOX!==1,this.gtaoMaterial.defines.SCENE_CLIP_BOX=1,this.gtaoMaterial.uniforms.sceneBoxMin.value.copy(e.min),this.gtaoMaterial.uniforms.sceneBoxMax.value.copy(e.max)):(this.gtaoMaterial.needsUpdate=this.gtaoMaterial.defines.SCENE_CLIP_BOX===0,this.gtaoMaterial.defines.SCENE_CLIP_BOX=0)}updateGtaoMaterial(e){e.radius!==void 0&&(this.gtaoMaterial.uniforms.radius.value=e.radius),e.distanceExponent!==void 0&&(this.gtaoMaterial.uniforms.distanceExponent.value=e.distanceExponent),e.thickness!==void 0&&(this.gtaoMaterial.uniforms.thickness.value=e.thickness),e.distanceFallOff!==void 0&&(this.gtaoMaterial.uniforms.distanceFallOff.value=e.distanceFallOff,this.gtaoMaterial.needsUpdate=!0),e.scale!==void 0&&(this.gtaoMaterial.uniforms.scale.value=e.scale),e.samples!==void 0&&e.samples!==this.gtaoMaterial.defines.SAMPLES&&(this.gtaoMaterial.defines.SAMPLES=e.samples,this.gtaoMaterial.needsUpdate=!0),e.screenSpaceRadius!==void 0&&(e.screenSpaceRadius?1:0)!==this.gtaoMaterial.defines.SCREEN_SPACE_RADIUS&&(this.gtaoMaterial.defines.SCREEN_SPACE_RADIUS=e.screenSpaceRadius?1:0,this.gtaoMaterial.needsUpdate=!0)}updatePdMaterial(e){let t=!1;e.lumaPhi!==void 0&&(this.pdMaterial.uniforms.lumaPhi.value=e.lumaPhi),e.depthPhi!==void 0&&(this.pdMaterial.uniforms.depthPhi.value=e.depthPhi),e.normalPhi!==void 0&&(this.pdMaterial.uniforms.normalPhi.value=e.normalPhi),e.radius!==void 0&&e.radius!==this.radius&&(this.pdMaterial.uniforms.radius.value=e.radius),e.radiusExponent!==void 0&&e.radiusExponent!==this.pdRadiusExponent&&(this.pdRadiusExponent=e.radiusExponent,t=!0),e.rings!==void 0&&e.rings!==this.pdRings&&(this.pdRings=e.rings,t=!0),e.samples!==void 0&&e.samples!==this.pdSamples&&(this.pdSamples=e.samples,t=!0),t&&(this.pdMaterial.defines.SAMPLES=this.pdSamples,this.pdMaterial.defines.SAMPLE_VECTORS=bc(this.pdSamples,this.pdRings,this.pdRadiusExponent),this.pdMaterial.needsUpdate=!0)}render(e,t,i){switch(this._renderGBuffer&&(this._overrideVisibility(),this._renderOverride(e,this.normalMaterial,this.normalRenderTarget,7829503,1),this._restoreVisibility()),this.gtaoMaterial.uniforms.cameraNear.value=this.camera.near,this.gtaoMaterial.uniforms.cameraFar.value=this.camera.far,this.gtaoMaterial.uniforms.cameraProjectionMatrix.value.copy(this.camera.projectionMatrix),this.gtaoMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse),this.gtaoMaterial.uniforms.cameraWorldMatrix.value.copy(this.camera.matrixWorld),this._renderPass(e,this.gtaoMaterial,this.gtaoRenderTarget,16777215,1),this.pdMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse),this._renderPass(e,this.pdMaterial,this.pdRenderTarget,16777215,1),this.output){case ai.OUTPUT.Off:break;case ai.OUTPUT.Diffuse:this.copyMaterial.uniforms.tDiffuse.value=i.texture,this.copyMaterial.blending=zt,this._renderPass(e,this.copyMaterial,this.renderToScreen?null:t);break;case ai.OUTPUT.AO:this.copyMaterial.uniforms.tDiffuse.value=this.gtaoRenderTarget.texture,this.copyMaterial.blending=zt,this._renderPass(e,this.copyMaterial,this.renderToScreen?null:t);break;case ai.OUTPUT.Denoise:this.copyMaterial.uniforms.tDiffuse.value=this.pdRenderTarget.texture,this.copyMaterial.blending=zt,this._renderPass(e,this.copyMaterial,this.renderToScreen?null:t);break;case ai.OUTPUT.Depth:this.depthRenderMaterial.uniforms.cameraNear.value=this.camera.near,this.depthRenderMaterial.uniforms.cameraFar.value=this.camera.far,this._renderPass(e,this.depthRenderMaterial,this.renderToScreen?null:t);break;case ai.OUTPUT.Normal:this.copyMaterial.uniforms.tDiffuse.value=this.normalTexture||null,this.copyMaterial.blending=zt,this._renderPass(e,this.copyMaterial,this.renderToScreen?null:t);break;case ai.OUTPUT.Default:this.copyMaterial.uniforms.tDiffuse.value=i.texture,this.copyMaterial.blending=zt,this._renderPass(e,this.copyMaterial,this.renderToScreen?null:t),this.blendMaterial.uniforms.intensity.value=this.blendIntensity,this.blendMaterial.uniforms.tDiffuse.value=this.pdRenderTarget.texture,this._renderPass(e,this.blendMaterial,this.renderToScreen?null:t);break;default:console.warn("THREE.GTAOPass: Unknown output type.")}}_renderPass(e,t,i,r,a){e.getClearColor(this._originalClearColor);const s=e.getClearAlpha(),o=e.autoClear;e.setRenderTarget(i),e.autoClear=!1,r!=null&&(e.setClearColor(r),e.setClearAlpha(a||0),e.clear()),this._fsQuad.material=t,this._fsQuad.render(e),e.autoClear=o,e.setClearColor(this._originalClearColor),e.setClearAlpha(s)}_renderOverride(e,t,i,r,a){e.getClearColor(this._originalClearColor);const s=e.getClearAlpha(),o=e.autoClear;e.setRenderTarget(i),e.autoClear=!1,r=t.clearColor||r,a=t.clearAlpha||a,r!=null&&(e.setClearColor(r),e.setClearAlpha(a||0),e.clear()),this.scene.overrideMaterial=t,e.render(this.scene,this.camera),this.scene.overrideMaterial=null,e.autoClear=o,e.setClearColor(this._originalClearColor),e.setClearAlpha(s)}_overrideVisibility(){const e=this.scene,t=this._visibilityCache;e.traverse(function(i){(i.isPoints||i.isLine||i.isLine2)&&i.visible&&(i.visible=!1,t.push(i))})}_restoreVisibility(){const e=this._visibilityCache;for(let t=0;t<e.length;t++)e[t].visible=!0;e.length=0}_generateNoise(e=64){const t=new Vg,i=e*e*4,r=new Uint8Array(i);for(let s=0;s<e;s++)for(let o=0;o<e;o++){const c=s,l=o;r[(s*e+o)*4]=(t.noise(c,l)*.5+.5)*255,r[(s*e+o)*4+1]=(t.noise(c+e,l)*.5+.5)*255,r[(s*e+o)*4+2]=(t.noise(c,l+e)*.5+.5)*255,r[(s*e+o)*4+3]=(t.noise(c+e,l+e)*.5+.5)*255}const a=new wn(r,e,e,li,qt);return a.wrapS=Qi,a.wrapT=Qi,a.needsUpdate=!0,a}}ai.OUTPUT={Off:-1,Default:0,Diffuse:1,Depth:2,Normal:3,AO:4,Denoise:5};const zr={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};class Hg extends Ln{constructor(){super(),this.isOutputPass=!0,this.uniforms=ki.clone(zr.uniforms),this.material=new oc({name:zr.name,uniforms:this.uniforms,vertexShader:zr.vertexShader,fragmentShader:zr.fragmentShader}),this._fsQuad=new ro(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,i){this.uniforms.tDiffuse.value=i.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},tt.getTransfer(this._outputColorSpace)===lt&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===Fs?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===Is?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===Ns?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===Us?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===Bs?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===ra?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===Os&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}const jn={pla:{label:"Standard PLA",group:"pla",roughness:.42,metalness:0,clearcoat:0,clearcoatRoughness:.35,ior:1.46,envMapIntensity:.38,sheen:0,sheenRoughness:.5,tdScale:1},matte_pla:{label:"Matte PLA",group:"pla",roughness:.84,metalness:0,clearcoat:0,clearcoatRoughness:.8,ior:1.45,envMapIntensity:.3,sheen:.08,sheenRoughness:.82,tdScale:.45},silk_pla:{label:"Silk PLA",group:"pla",roughness:.2,metalness:.48,clearcoat:.35,clearcoatRoughness:.12,ior:1.52,envMapIntensity:.85,sheen:0,sheenRoughness:.3,tdScale:.65},translucent_pla:{label:"Translucent PLA",group:"pla",roughness:.32,metalness:0,clearcoat:.08,clearcoatRoughness:.18,ior:1.47,envMapIntensity:.42,sheen:0,sheenRoughness:.5,tdScale:2},petg:{label:"PETG",group:"engineering",roughness:.18,metalness:0,clearcoat:.55,clearcoatRoughness:.08,ior:1.57,envMapIntensity:.62,sheen:0,sheenRoughness:.2,tdScale:1.35},abs:{label:"ABS",group:"engineering",roughness:.52,metalness:0,clearcoat:.05,clearcoatRoughness:.35,ior:1.54,envMapIntensity:.36,sheen:.04,sheenRoughness:.6,tdScale:.7},asa:{label:"ASA",group:"engineering",roughness:.68,metalness:0,clearcoat:0,clearcoatRoughness:.65,ior:1.54,envMapIntensity:.32,sheen:.06,sheenRoughness:.72,tdScale:.55},tpu:{label:"TPU 95A",group:"engineering",roughness:.3,metalness:0,clearcoat:.28,clearcoatRoughness:.18,ior:1.5,envMapIntensity:.46,sheen:.12,sheenRoughness:.42,tdScale:1.1},pa_nylon:{label:"PA (Nylon)",group:"engineering",roughness:.64,metalness:0,clearcoat:.04,clearcoatRoughness:.5,ior:1.53,envMapIntensity:.34,sheen:.15,sheenRoughness:.65,tdScale:.85},pc:{label:"PC",group:"engineering",roughness:.22,metalness:0,clearcoat:.45,clearcoatRoughness:.12,ior:1.585,envMapIntensity:.58,sheen:0,sheenRoughness:.25,tdScale:1.25},cf_filled:{label:"CF-Filled",group:"composite",roughness:.88,metalness:.08,clearcoat:0,clearcoatRoughness:.85,ior:1.5,envMapIntensity:.28,sheen:.18,sheenRoughness:.72,tdScale:.15},wood_pla:{label:"Wood PLA",group:"composite",roughness:.92,metalness:0,clearcoat:0,clearcoatRoughness:.9,ior:1.48,envMapIntensity:.24,sheen:.1,sheenRoughness:.85,tdScale:.25}};function yc(n){let e=n.r,t=n.g,i=n.b;const r=.2126*e+.7152*t+.0722*i;if(r<.012)if(r>1e-5){const a=.012/r;e*=a,t*=a,i*=a}else e=.012,t=.012,i=.012;else if(r>.85){const a=.85/r;e*=a,t*=a,i*=a}return[Math.max(1e-6,Math.min(.85,e)),Math.max(1e-6,Math.min(.85,t)),Math.max(1e-6,Math.min(.85,i))]}function Wg(n){const e=new Ne;return n.map(t=>{e.set(t||"#CCCCCC");const[i,r,a]=yc(e),s=.2126*i+.7152*r+.0722*a;return s<.06?.5:s<.25?1.4:s<.55?2:2.8})}function Ga(n,e,t=1){if(e==="off")return n.map(()=>0);if(e==="normal_pla")return n.map(r=>+Math.max(.1,Math.min(8,r*t)).toFixed(2));const i=Math.max(t,1)*2;return n.map(r=>+Math.max(.4,Math.min(8,r*i)).toFixed(2))}function wl(n,e,t=1){const i=n>.001&&t>.001?n*t:0;if(i<=0)return{ratio:0,nEff:1,kBase:0};const r=i/Math.max(e,.01),a=Math.min(3,Math.max(1,1+2*(1-Math.exp(-r/10)))),s=.48*(1-Math.exp(-r/6));return{ratio:r,nEff:a,kBase:s}}function Xg(){const n=[[.5,0,.5],[.34,.48,.98],[-.34,.48,.98],[-.5,0,.5],[-.34,-.48,.02],[.34,-.48,.02]],e=n.length,t=[],i=[],r=[],a=[],s=n.map(([c,l])=>{const d=l*1.15,f=Math.hypot(c,d)||1;return[c/f,d/f,0]});for(let c=0;c<e;c++){const[l,d,f]=n[c],[h,u,v]=s[c];t.push(l,d,.5),i.push(h,u,v),r.push(1,f),t.push(l,d,-.5),i.push(h,u,v),r.push(0,f)}for(let c=0;c<e;c++){const l=(c+1)%e,d=c*2,f=c*2+1,h=l*2,u=l*2+1;a.push(d,f,u),a.push(d,u,h)}const o=new ei;return o.setAttribute("position",new St(t,3)),o.setAttribute("normal",new St(i,3)),o.setAttribute("uv",new St(r,2)),o.setIndex(a),o.computeBoundingSphere(),o}function qg(n,e){const t=jn[n],i=new ih({color:new Ne("#ffffff"),roughness:t.roughness,metalness:t.metalness,clearcoat:t.clearcoat,clearcoatRoughness:t.clearcoatRoughness,ior:t.ior,envMapIntensity:t.envMapIntensity,sheen:t.sheen,sheenRoughness:t.sheenRoughness,sheenColor:new Ne("#ffffff"),transparent:!1,depthWrite:!0,transmission:0,emissive:new Ne(0),emissiveIntensity:0});return i.customProgramCacheKey=()=>"fdm-physical-pbr-v7",i.onBeforeCompile=r=>{r.uniforms.uFlowGlossStrength=e.uFlowGlossStrength,r.uniforms.uGrooveAoStrength=e.uGrooveAoStrength,r.uniforms.uCavityBounceStrength=e.uCavityBounceStrength,r.uniforms.uTdCouplingScale=e.uTdCouplingScale,r.uniforms.uEnableZSeam=e.uEnableZSeam,r.uniforms.uFocalLenPx=e.uFocalLenPx,r.vertexShader=r.vertexShader.replace("#include <common>",`#include <common>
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
        }`),r.fragmentShader=r.fragmentShader.replace("#include <common>",`#include <common>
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
        #endif`)},i}function Zr(n,e,t){const i=jn[e],r=n.clearcoat>0,a=n.sheen>0,s=i.clearcoat>0,o=i.sheen>0;n.transparent=!1,n.depthWrite=!0,n.transmission=0,n.emissive.setHex(0),n.emissiveIntensity=0,n.roughness=i.roughness,n.metalness=i.metalness,n.clearcoat=i.clearcoat,n.clearcoatRoughness=i.clearcoatRoughness,n.ior=i.ior,n.envMapIntensity=i.envMapIntensity,n.sheen=i.sheen,n.sheenRoughness=i.sheenRoughness,(r!==s||a!==o)&&(n.needsUpdate=!0)}const gt=65535;function El(n,e){const t=n.length;if(t===0)return-1;if(t===1||e<=n[0])return 0;if(e>=n[t-1])return t-1;let i=0,r=t-1;for(;i+1<r;){const a=i+r>>>1;n[a]<=e?i=a:r=a}return Math.abs(e-n[i])<=Math.abs(n[r]-e)?i:r}function Yg(n,e){const{positions:t,colorIndices:i,flags:r,segmentCount:a,bounds:s,defaultLineWidth:o}=n,c=[];for(let F=0;F<a;F++){if(r[F]!==1&&r[F]!==2)continue;const U=F*6;c.push((t[U+2]+t[U+5])*.5)}c.sort((F,U)=>F-U);const l=[];if(c.length>0){let F=c[0],U=c[0],w=1;for(let N=1;N<c.length;N++){const B=c[N];B-F<=.015?(U+=B,w++):(l.push(U/w),F=B,U=B,w=1)}l.push(U/w)}const d=new Float32Array(l),f=new Int32Array(a);f.fill(-1);const h=Math.max(.45,o*1.25),u=Math.max(1,Math.ceil((s.maxX-s.minX)/h)+2),v=Math.max(1,Math.ceil((s.maxY-s.minY)/h)+2),b=u*v,g=s.minX,p=s.minY;let y=Math.max(4096,Math.floor(n.outerCount*2)),C=0,M=new Float32Array(y),R=new Float32Array(y),T=new Uint16Array(y),m=new Uint32Array(y),S=new Int32Array(y);const D=()=>{if(C<y)return;const F=Math.floor(y*1.6),U=new Float32Array(F);U.set(M),M=U;const w=new Float32Array(F);w.set(R),R=w;const N=new Uint16Array(F);N.set(T),T=N;const B=new Uint32Array(F);B.set(m),m=B;const z=new Int32Array(F);z.set(S),S=z,y=F},P=new Map,L=h*.75;for(let F=0;F<a;F++){if(r[F]!==1&&r[F]!==2)continue;const U=F*6,w=t[U],N=t[U+1],B=t[U+2],z=t[U+3],Q=t[U+4],A=t[U+5],G=(B+A)*.5,V=El(d,G);if(f[F]=V,V<0)continue;const te=Math.abs(A-B)<=.015,fe=Math.hypot(z-w,Q-N),H=Math.max(1,Math.min(48,Math.ceil(fe/L))),ae=i[F]%e;for(let pe=0;pe<=H;pe++){const Me=pe/H,he=w+(z-w)*Me,Re=N+(Q-N)*Me,Ye=B+(A-B)*Me,ne=Math.max(0,Math.min(u-1,Math.floor((he-g)/h))),Ee=Math.max(0,Math.min(v-1,Math.floor((Re-p)/h))),we=(te?V:El(d,Ye))*b+Ee*u+ne;D();const ze=C++;M[ze]=he,R[ze]=Re,T[ze]=ae,m[ze]=F;const Ze=P.get(we);S[ze]=Ze===void 0?-1:Ze,P.set(we,ze)}}return{cellXY:h,levelZs:d,segZSlot:f,gridW:u,gridH:v,minX:g,minY:p,cellHead:P,sampleX:M.slice(0,C),sampleY:R.slice(0,C),sampleColor:T.slice(0,C),sampleSegIdx:m.slice(0,C),sampleNext:S.slice(0,C)}}function Hn(n,e,t,i,r,a){const{cellXY:s,gridW:o,gridH:c,minX:l,minY:d,cellHead:f,sampleX:h,sampleY:u,sampleColor:v,sampleSegIdx:b,sampleNext:g}=n,p=o*c,y=i*p,C=Math.max(0,Math.min(o-1,Math.floor((e-l)/s))),M=Math.max(0,Math.min(c-1,Math.floor((t-d)/s))),R=Math.max(0,C-1),T=Math.min(o-1,C+1),m=Math.max(0,M-1),S=Math.min(c-1,M+1);let D=r,P=-1;for(let L=m;L<=S;L++){const F=y+L*o;for(let U=R;U<=T;U++){let w=f.get(F+U);if(w!==void 0)for(;w!==-1;){const N=h[w]-e,B=u[w]-t,z=N*N+B*B;z<=D&&(D=z,P=w),w=g[w]}}}return P===-1?(a.color=gt,a.segIdx=-1,!1):(a.color=v[P],a.segIdx=b[P],a.x=h[P],a.y=u[P],a.dist=Math.sqrt(D),!0)}function Kg(n,e,t){const i=Yg(n,e),{positions:r,dimensions:a,colorIndices:s,flags:o,backingColorIndices:c}=n,{levelZs:l,segZSlot:d}=i,f=l.length,h={color:gt,segIdx:-1,x:0,y:0,dist:0},u=new Float32Array(e),v=new Uint16Array(e),b=new Uint16Array(4),g=new Float32Array(4);for(const p of t){const y=p.mesh.count,C=p.visibleSegIndices,{upColorIdx:M,downColorIdx:R,macroColorIds:T,macroWeights:m,macroAvgH:S}=p;for(let D=0;D<y;D++){const P=C[D],L=s[P]%e,F=o[P],U=Math.max(.04,a[P*2+1]||n.defaultLayerHeight),w=d[P],N=D*4;if(F!==1&&F!==2||w<0||f===0){M[D]=gt,R[D]=gt,T[N]=L,T[N+1]=gt,T[N+2]=gt,T[N+3]=gt,m[N]=1,m[N+1]=0,m[N+2]=0,m[N+3]=0,S[D]=U;continue}const B=P*6,z=a[P*2],Q=Math.max(z,n.defaultLineWidth,.2),A=(r[B]+r[B+3])*.5,G=(r[B+1]+r[B+4])*.5,V=l[w],te=1.35*Q,fe=te*te,H=Math.max(.35,2.2*U);let ae=gt,pe=gt;if(F===1){for(let _e=w+1;_e<f&&!(l[_e]-V>H);_e++)if(Hn(i,A,G,_e,fe,h)){ae=h.color;break}for(let _e=w-1;_e>=0&&!(V-l[_e]>H);_e--)if(Hn(i,A,G,_e,fe,h)){pe=h.color;break}}else{for(let ie=w-1;ie>=0&&!(V-l[ie]>H);ie--)if(Hn(i,A,G,ie,fe,h)){pe=h.color;break}const _e=c[P];pe===gt&&_e!==gt&&(pe=_e%e)}if(M[D]=ae,R[D]=pe,e<=1){T[N]=L,T[N+1]=gt,T[N+2]=gt,T[N+3]=gt,m[N]=1,m[N+1]=0,m[N+2]=0,m[N+3]=0,S[D]=U;continue}const Me=1.45*Q,he=Me*Me,Re=1/(Q*Q),Ye=Math.max(.45,4.5*U),ne=Math.max(.24,3*U),Ee=1/(2*ne*ne);let Fe=0;const we=U*.85;u[L]=we,v[Fe++]=L;let ze=we,Ze=we*U,ct=1,je=A,ft=G,it=0;for(let _e=w+1;_e<f&&ct<64;_e++){const ie=l[_e]-V;if(ie>Ye)break;if(!Hn(i,je,ft,_e,he,h)||h.segIdx<0){if(it++,it>1)break;continue}it=0,je=h.x,ft=h.y;const Ke=h.segIdx,Se=Math.max(.04,a[Ke*2+1]||U),be=h.color%e,E=Se*Math.exp(-ie*ie*Ee)*Math.exp(-(h.dist*h.dist)*Re);E>0&&(u[be]===0&&(v[Fe++]=be),u[be]+=E,ze+=E,Ze+=E*Se),ct++}let ht=A,pt=G,Be=0;for(let _e=w-1;_e>=0&&ct<64;_e--){const ie=V-l[_e];if(ie>Ye)break;if(!Hn(i,ht,pt,_e,he,h)||h.segIdx<0){if(Be++,Be>1)break;continue}Be=0,ht=h.x,pt=h.y;const Ke=h.segIdx,Se=Math.max(.04,a[Ke*2+1]||U),be=h.color%e,E=Se*Math.exp(-ie*ie*Ee)*Math.exp(-(h.dist*h.dist)*Re);E>0&&(u[be]===0&&(v[Fe++]=be),u[be]+=E,ze+=E,Ze+=E*Se),ct++}S[D]=ze>1e-8?Ze/ze:U,b.fill(gt),g.fill(0);const O=Math.min(4,Fe);for(let _e=0;_e<Fe;_e++){const ie=v[_e],Ke=u[ie];u[ie]=0;for(let Se=0;Se<4;Se++)if(Ke>g[Se]){for(let be=3;be>Se;be--)g[be]=g[be-1],b[be]=b[be-1];g[Se]=Ke,b[Se]=ie;break}}let qe=0;for(let _e=0;_e<O;_e++)qe+=g[_e];const Ve=qe>1e-8?1/qe:1;for(let _e=0;_e<4;_e++)_e<O&&b[_e]!==gt&&g[_e]>0?(T[N+_e]=b[_e],m[N+_e]=g[_e]*Ve):(T[N+_e]=gt,m[N+_e]=0)}}}function Tc(n,e,t=1){const i=performance.now(),{data:r,colorCount:a,baseLinearColors:s,entries:o}=n,{dimensions:c,colorIndices:l,flags:d,backingColorIndices:f}=r,h=t>.001;for(const u of o){const v=u.mesh.instanceColor,b=u.mesh.geometry.getAttribute("aColorUp"),g=u.mesh.geometry.getAttribute("aColorDown"),p=u.mesh.geometry.getAttribute("aMacroColor"),y=u.mesh.geometry.getAttribute("aFilamentTd");if(!v||!b||!g||!p||!y)continue;const C=v.array,M=b.array,R=g.array,T=p.array,m=y.array,S=u.mesh.count,D=u.visibleSegIndices,{upColorIdx:P,downColorIdx:L,macroColorIds:F,macroWeights:U,macroAvgH:w}=u;for(let N=0;N<S;N++){const B=D[N],z=l[B]%a,Q=Math.max(0,e[z]??0),A=z*3;let G=s[A],V=s[A+1],te=s[A+2];const fe=d[B];if(fe===1||fe===2){const Be=f[B];if(Q>.005&&h&&Be!==gt&&Be%a!==z){const O=B*2,qe=c[O],Ve=Math.max(.04,c[O+1]||r.defaultLayerHeight),_e=Math.max(qe,r.defaultLineWidth,.2),ie=Q*t,Ke=4.605*(_e*1.2)/Math.max(ie,.05),Se=.25*Math.exp(-Ke);if(Se>.005){const be=Be%a*3,E=s[be],_=s[be+1],W=s[be+2],{nEff:re}=wl(Q,Ve,t),J=1/re;G=Math.pow(Math.max(1e-6,(1-Se)*Math.pow(Math.max(1e-6,G),J)+Se*Math.pow(Math.max(1e-6,E),J)),re),V=Math.pow(Math.max(1e-6,(1-Se)*Math.pow(Math.max(1e-6,V),J)+Se*Math.pow(Math.max(1e-6,_),J)),re),te=Math.pow(Math.max(1e-6,(1-Se)*Math.pow(Math.max(1e-6,te),J)+Se*Math.pow(Math.max(1e-6,W),J)),re)}}}const H=N*3;C[H]=G,C[H+1]=V,C[H+2]=te,m[N]=Q;const ae=P[N];if(ae!==gt&&ae<a){const Be=ae*3;M[H]=s[Be],M[H+1]=s[Be+1],M[H+2]=s[Be+2]}else M[H]=G,M[H+1]=V,M[H+2]=te;const pe=L[N];if(pe!==gt&&pe<a){const Be=pe*3;R[H]=s[Be],R[H+1]=s[Be+1],R[H+2]=s[Be+2]}else R[H]=G,R[H+1]=V,R[H+2]=te;const Me=N*4;if(F[Me+1]===gt){T[H]=G,T[H+1]=V,T[H+2]=te;continue}let Re=0,Ye=0,ne=0,Ee=0;for(let Be=0;Be<4;Be++){const O=F[Me+Be];if(O===gt)break;const qe=U[Me+Be];if(Re+=qe*Math.max(0,e[O]??0),O===z)Ye+=qe*G,ne+=qe*V,Ee+=qe*te;else{const Ve=O*3;Ye+=qe*s[Ve],ne+=qe*s[Ve+1],Ee+=qe*s[Ve+2]}}const{nEff:Fe}=wl(Re,w[N],t);if(Fe<=1.001){T[H]=Ye,T[H+1]=ne,T[H+2]=Ee;continue}const we=1/Fe;let ze=0,Ze=0,ct=0,je=0;for(let Be=0;Be<4;Be++){const O=F[Me+Be];if(O===gt)break;const qe=U[Me+Be];let Ve,_e,ie;if(O===z)Ve=G,_e=V,ie=te;else{const Ke=O*3;Ve=s[Ke],_e=s[Ke+1],ie=s[Ke+2]}ze+=qe*Math.pow(Math.max(1e-6,Ve),we),Ze+=qe*Math.pow(Math.max(1e-6,_e),we),ct+=qe*Math.pow(Math.max(1e-6,ie),we),je+=qe*(Math.abs(Ve-Ye)+Math.abs(_e-ne)+Math.abs(ie-Ee))}let ft=Math.pow(Math.max(1e-6,ze),Fe),it=Math.pow(Math.max(1e-6,Ze),Fe),ht=Math.pow(Math.max(1e-6,ct),Fe);const pt=je/1.5;if(pt>.001){const Be=Math.min(1,pt*1.6),qe=1-.1983*Math.min(1,(Fe-1)/1.5)*Be;ft*=qe,it*=qe,ht*=qe}T[H]=ft,T[H+1]=it,T[H+2]=ht}v.needsUpdate=!0,b.needsUpdate=!0,g.needsUpdate=!0,p.needsUpdate=!0,y.needsUpdate=!0}return+(performance.now()-i).toFixed(1)}function ka(n,e){let t=n*374761393+e*668265263|0;return t=(t^t>>>13)*1274126177|0,((t^t>>>16)>>>0)/4294967295*2-1}function Zg(n,e,t,i,r,a,s,o,c){const l=performance.now(),d=new qn;d.name="GcodeModelGroup";const{positions:f,dimensions:h,colorIndices:u,flags:v,flowRates:b,seamFlags:g,layerIndices:p,flowStats:y,segmentCount:C,filamentColors:M,bounds:R}=n,T=Math.max(1,M.length),m=new Uint32Array(T);let S=0;for(let ne=0;ne<C;ne++){if(!t&&v[ne]!==1&&v[ne]!==2)continue;const Ee=u[ne]%T;m[Ee]++,S++}const D=(R.minX+R.maxX)*.5,P=(R.minY+R.maxY)*.5,L=Number.isFinite(R.minBottomZ)?R.minBottomZ:0,F=Math.max(0,R.maxX-R.minX),U=Math.max(0,R.maxZ-L),w=Math.max(0,R.maxY-R.minY),N=[],B=[],z=new Array(T).fill(null),Q=new Array(T).fill(null),A=new Array(T).fill(null),G=new Uint32Array(T),V=new Float32Array(T*3),te=new Ne;for(let ne=0;ne<T;ne++){te.set(M[ne]??"#CCCCCC");const[Ee,Fe,we]=yc(te);V[ne*3]=Ee,V[ne*3+1]=Fe,V[ne*3+2]=we}let fe=null;for(let ne=0;ne<T;ne++){if(m[ne]===0)continue;fe||(fe=qg(i,c),Zr(fe,i),N.push(fe));const Ee=e.clone(),Fe=new Float32Array(m[ne]*4);Ee.setAttribute("aFlowSeam",new Bi(Fe,4)),Ee.setAttribute("aColorUp",new Bi(new Float32Array(m[ne]*3),3)),Ee.setAttribute("aColorDown",new Bi(new Float32Array(m[ne]*3),3)),Ee.setAttribute("aMacroColor",new Bi(new Float32Array(m[ne]*3),3)),Ee.setAttribute("aFilamentTd",new Bi(new Float32Array(m[ne]),1)),B.push(Ee);const we=new $s(Ee,fe,m[ne]);we.instanceColor=new Bi(new Float32Array(m[ne]*3),3),we.castShadow=!0,we.receiveShadow=!0,we.frustumCulled=!1,we.name=`Filament_${ne}`,z[ne]=we,Q[ne]=new Uint32Array(m[ne]),A[ne]=Fe,d.add(we)}const H=Math.max(.5,y.maxFlow-y.minFlow);for(let ne=0;ne<C;ne++){if(!t&&v[ne]!==1&&v[ne]!==2)continue;const Ee=u[ne]%T,Fe=z[Ee],we=Q[Ee],ze=A[Ee];if(!Fe||!we||!ze)continue;const Ze=ne*6,ct=ne*2;let je=h[ct];const ft=h[ct+1];let it=0,ht=0;if(o){const Ft=p[ne];it=ka(Ft,1)*.008,ht=ka(Ft,2)*.008,je*=1+ka(Ft,3)*.025}const pt=f[Ze]-D+it,Be=f[Ze+2]-ft*.5-L,O=-(f[Ze+1]-P)+ht,qe=f[Ze+3]-D+it,Ve=f[Ze+5]-ft*.5-L,_e=-(f[Ze+4]-P)+ht,ie=qe-pt,Ke=Ve-Be,Se=_e-O,be=Math.hypot(ie,Ke,Se);if(be<1e-4)continue;const E=1/be,_=ie*E,W=Ke*E,re=Se*E;let J,se,le;if(Math.abs(W)>.99){const Dn=-re,an=W,Fn=1/(Math.hypot(0,Dn,an)||1);J=0*Fn,se=Dn*Fn,le=an*Fn}else{const Ft=1/(Math.hypot(re,_)||1);J=re*Ft,se=0,le=-_*Ft}const Z=W*le-re*se,j=re*J-_*le,ue=_*se-W*J,I=be+Math.min(je*.45,be*.42),ee=(pt+qe)*.5,$=(Be+Ve)*.5,ge=(O+_e)*.5,ce=G[Ee]++;we[ce]=ne;const me=Wt.clamp((b[ne]-y.minFlow)/H,0,1),Le=g[ne],We=Math.min(1,1.4/Math.max(be,.5)),oe=(Le&1)!==0?We:0,Ie=(Le&2)!==0?We:0,Ge=ce*4;ze[Ge]=me,ze[Ge+1]=oe,ze[Ge+2]=Ie,ze[Ge+3]=ft;const de=Fe.instanceMatrix.array,ke=ce*16,vt=ft*1.06;de[ke+0]=J*je,de[ke+1]=se*je,de[ke+2]=le*je,de[ke+3]=0,de[ke+4]=Z*vt,de[ke+5]=j*vt,de[ke+6]=ue*vt,de[ke+7]=0,de[ke+8]=_*I,de[ke+9]=W*I,de[ke+10]=re*I,de[ke+11]=0,de[ke+12]=ee,de[ke+13]=$,de[ke+14]=ge,de[ke+15]=1}const ae=[];let pe=0;for(let ne=0;ne<T;ne++){const Ee=z[ne],Fe=Q[ne];if(!Ee||!Fe)continue;const we=G[ne];pe+=we,Ee.count=we,Ee.instanceMatrix.needsUpdate=!0;const ze=Ee.geometry.getAttribute("aFlowSeam");ze&&(ze.needsUpdate=!0),Ee.computeBoundingSphere(),ae.push({mesh:Ee,colorIndex:ne,visibleSegIndices:Fe,upColorIdx:new Uint16Array(we),downColorIdx:new Uint16Array(we),macroColorIds:new Uint16Array(we*4),macroWeights:new Float32Array(we*4),macroAvgH:new Float32Array(we)})}S=pe,Kg(n,T,ae);const Me={data:n,colorCount:T,baseLinearColors:V,entries:ae};Tc(Me,a,s);const he=e.index?e.index.count/3:12,Re=S*he,Ye=+(performance.now()-l).toFixed(1);return{group:d,materials:N,clonedGeometries:B,tdCache:Me,visibleSegments:S,triangleCount:Re,buildTimeMs:Ye,sizeXMm:F,sizeYMm:U,sizeZMm:w}}const $g={studio:"./hdri/studio.hdr",daylight:"./hdri/daylight.hdr",warm:"./hdri/warm.hdr"},Jg={"30cm":300,"50cm":500,"1m":1e3};function jg(){const e=document.createElement("canvas");e.width=512,e.height=512;const t=e.getContext("2d"),i=t.createRadialGradient(512*.5,512*.5,20,512*.5,512*.5,512*.5);i.addColorStop(0,"#3d434f"),i.addColorStop(.55,"#2a2f38"),i.addColorStop(1,"#191d24"),t.fillStyle=i,t.fillRect(0,0,512,512);const r=t.getImageData(0,0,512,512),a=r.data;for(let o=0;o<a.length;o+=4){const c=(o*2654435761&255)/255-.5,l=Math.round(c*4);a[o]=Math.max(0,Math.min(255,a[o]+l)),a[o+1]=Math.max(0,Math.min(255,a[o+1]+l)),a[o+2]=Math.max(0,Math.min(255,a[o+2]+l))}t.putImageData(r,0,0);const s=new jd(e);return s.colorSpace=Xt,s.needsUpdate=!0,s}class Qg{container;renderer;scene;camera;controls;pmrem;hdrLoader=new Cg;baseBeadGeo;modelGroup=null;modelMaterials=[];clonedGeometries=[];tdCache=null;fdmUniforms;tabletopMesh;tabletopMat;gridHelper;interactiveHemi;interactiveDir;keyLight;fillLight;roomEnvTex=null;hdriCache=new Map;hdriFallbackFlags=new Map;currentData=null;settings;modelBounds={sizeX:40,sizeY:40,sizeZ:40,radius:35};buildStats={visibleSegments:0,triangleCount:0,buildTimeMs:0};lastFrameMs=0;rafId=0;active=!0;disposed=!1;needsRender=!0;isInRenderFrame=!1;basePixelRatio=Math.min(window.devicePixelRatio||1,2);dprRestoreTimer=null;isInteractiveDpr=!1;prevCamPos=new X;prevCamQuat=new di;resizeObserver;onStatsUpdate;onCameraChange;hdriLoadToken=0;camAnim=null;cancelCameraAnimation=()=>{this.camAnim=null};onControlsStart=()=>{this.cancelCameraAnimation(),this.enterInteractiveDpr()};onControlsEnd=()=>{this.scheduleRestoreDpr()};onControlsChange=()=>{this.isInRenderFrame||this.requestRender()};onCanvasWheel=()=>{this.enterInteractiveDpr(),this.scheduleRestoreDpr()};constructor(e,t,i){this.container=e,this.settings={...t},this.onStatsUpdate=i,this.fdmUniforms={uFlowGlossStrength:{value:t.flowGlossStrength},uGrooveAoStrength:{value:t.grooveAoStrength},uCavityBounceStrength:{value:t.cavityBounceStrength},uTdCouplingScale:{value:t.tdCouplingScale},uEnableZSeam:{value:t.enableZSeam?1:0},uFocalLenPx:{value:900}},this.renderer=new mg({antialias:!0,powerPreference:"high-performance",preserveDrawingBuffer:!1}),this.renderer.setPixelRatio(this.basePixelRatio),this.renderer.setSize(e.clientWidth||1280,e.clientHeight||720,!1),this.renderer.toneMapping=ra,this.renderer.toneMappingExposure=t.exposure,this.renderer.outputColorSpace=Xt,this.renderer.shadowMap.enabled=!0,this.renderer.shadowMap.type=Kn,this.renderer.shadowMap.autoUpdate=!1,this.renderer.shadowMap.needsUpdate=!0,this.renderer.domElement.style.width="100%",this.renderer.domElement.style.height="100%",this.renderer.domElement.style.display="block",e.appendChild(this.renderer.domElement),this.scene=new Ql,this.scene.background=new Ne("#101319");const r=(e.clientWidth||1280)/Math.max(1,e.clientHeight||720);this.camera=new Qt(38,r,.5,4e3),this.camera.position.set(78,64,88),this.controls=new vg(this.camera,this.renderer.domElement),this.controls.enableDamping=!0,this.controls.dampingFactor=.07,this.controls.minDistance=8,this.controls.maxDistance=2e3,this.controls.minPolarAngle=.015,this.controls.maxPolarAngle=Math.PI-.015,this.controls.target.set(0,20,0),this.controls.addEventListener("start",this.onControlsStart),this.controls.addEventListener("end",this.onControlsEnd),this.controls.addEventListener("change",this.onControlsChange),this.renderer.domElement.addEventListener("wheel",this.onCanvasWheel,{passive:!0}),this.controls.update(),this.pmrem=new or(this.renderer),this.pmrem.compileEquirectangularShader(),this.baseBeadGeo=Xg();const a=new js(650,72);a.rotateX(-Math.PI/2);const s=jg();this.tabletopMat=new na({map:s,roughness:.9,metalness:.04,envMapIntensity:.32}),this.tabletopMesh=new Ct(a,this.tabletopMat),this.tabletopMesh.position.y=-.02,this.tabletopMesh.receiveShadow=!0,this.scene.add(this.tabletopMesh),this.gridHelper=new Sh(260,26,"#3b4454","#232833"),this.gridHelper.position.y=0,this.scene.add(this.gridHelper),this.interactiveHemi=new uh("#ececec","#262626",.16),this.interactiveDir=new Ia("#ffffff",1.2),this.interactiveDir.position.set(85,130,75),this.scene.add(this.interactiveHemi,this.interactiveDir),this.keyLight=new Ia("#ffffff",1.85),this.keyLight.castShadow=!0,this.keyLight.shadow.mapSize.set(2048,2048),this.keyLight.shadow.radius=2,this.keyLight.shadow.bias=-3e-4,this.keyLight.shadow.normalBias=.025,this.scene.add(this.keyLight,this.keyLight.target),this.fillLight=new Ia("#ffffff",.12),this.fillLight.position.set(-70,50,-60),this.scene.add(this.fillLight);const o=new Lg;this.roomEnvTex=this.pmrem.fromScene(o,.04).texture,o.dispose(),this.applyLightingMode(),this.updateKeyLightTransform(),this.resizeObserver=new ResizeObserver(()=>this.handleResize()),this.resizeObserver.observe(e),this.invalidateShadowMap()}clearDprRestoreTimer(){this.dprRestoreTimer!==null&&(window.clearTimeout(this.dprRestoreTimer),this.dprRestoreTimer=null)}setRendererDpr(e){const t=this.container.clientWidth||1280,i=this.container.clientHeight||720;Math.abs(this.renderer.getPixelRatio()-e)>.01&&(this.renderer.setPixelRatio(e),this.renderer.setSize(t,i,!1))}enterInteractiveDpr(){if(this.disposed)return;this.clearDprRestoreTimer();const e=this.lastFrameMs>32?Math.min(.75,this.basePixelRatio):Math.min(1,this.basePixelRatio);this.isInteractiveDpr=e<this.basePixelRatio-.01,this.setRendererDpr(e),this.requestRender()}scheduleRestoreDpr(){this.disposed||(this.clearDprRestoreTimer(),this.dprRestoreTimer=window.setTimeout(()=>{this.dprRestoreTimer=null,!this.disposed&&(this.isInteractiveDpr=!1,this.setRendererDpr(this.basePixelRatio),this.requestRender())},120))}requestRender(){this.disposed||(this.needsRender=!0,this.active&&this.rafId===0&&(this.rafId=requestAnimationFrame(this.renderFrame)))}invalidateShadowMap(){this.renderer.shadowMap.needsUpdate=!0,this.requestRender()}handleResize(){const e=this.container.clientWidth,t=this.container.clientHeight;e<=0||t<=0||(this.basePixelRatio=Math.min(window.devicePixelRatio||1,2),this.isInteractiveDpr||this.renderer.setPixelRatio(this.basePixelRatio),this.renderer.setSize(e,t,!1),this.camera.aspect=e/t,this.settings.viewingDistance!=="free"?this.applyViewingDistance(!1):this.camera.updateProjectionMatrix(),this.requestRender())}updateFocalLengthUniform(e){const t=Wt.degToRad(this.camera.fov);this.fdmUniforms.uFocalLenPx.value=Math.max(1,e)/(2*Math.tan(t*.5))}setCameraChangeListener(e){this.onCameraChange=e??void 0,this.onCameraChange&&!this.disposed&&this.onCameraChange(this.camera.quaternion)}animateCameraToDirection(e,t=250){if(this.disposed)return;const i=this.controls.target,r=this.camera.position.clone().sub(i),a=Math.max(8,r.length()),s=r.lengthSq()>1e-8?r.normalize():new X(0,0,1),o=e.clone();o.lengthSq()<1e-8?o.set(0,0,1):o.normalize(),Math.abs(o.y)>.999&&(o.z+=.002,o.normalize());const c=Wt.clamp(s.dot(o),-1,1);if(c>.9999){this.camAnim=null,this.camera.position.copy(i).addScaledVector(o,a),this.camera.lookAt(i),this.controls.update(),this.onCameraChange?.(this.camera.quaternion),this.requestRender();return}const l=new X().crossVectors(s,o);l.lengthSq()<1e-6?l.set(0,1,0):l.normalize();const d=Math.acos(c);this.camAnim={startTime:performance.now(),durationMs:Math.max(120,t),startDir:s,rotAxis:l,rotAngle:d,dist:a},this.requestRender()}stepCameraAnimation(e){if(!this.camAnim)return!1;const{startTime:t,durationMs:i,startDir:r,rotAxis:a,rotAngle:s,dist:o}=this.camAnim,c=Math.min(1,Math.max(0,(e-t)/i)),l=1-Math.pow(1-c,3),d=r.clone().applyAxisAngle(a,s*l).normalize();return this.camera.position.copy(this.controls.target).addScaledVector(d,o),this.camera.lookAt(this.controls.target),c>=1?(this.camAnim=null,this.controls.update(),!1):!0}renderFrame=()=>{if(this.rafId=0,this.disposed||!this.active)return;this.isInRenderFrame=!0;const e=performance.now();let t=!1,i=!1;try{this.prevCamPos.copy(this.camera.position),this.prevCamQuat.copy(this.camera.quaternion),t=this.stepCameraAnimation(e),t||this.controls.update();const r=this.camera.position.distanceToSquared(this.prevCamPos),a=Math.abs(this.camera.quaternion.dot(this.prevCamQuat));i=r>1e-12||1-a>1e-12,(this.needsRender||t||i)&&(this.needsRender=!1,this.onCameraChange?.(this.camera.quaternion),this.updateFocalLengthUniform((this.container.clientHeight||720)*this.renderer.getPixelRatio()),this.renderer.render(this.scene,this.camera),this.lastFrameMs=+(performance.now()-e).toFixed(2))}finally{this.isInRenderFrame=!1}(this.needsRender||t||i)&&(this.rafId=requestAnimationFrame(this.renderFrame))};setActive(e){this.disposed||(this.active=e,e?(this.handleResize(),this.requestRender()):this.rafId!==0&&(cancelAnimationFrame(this.rafId),this.rafId=0))}clearModel(){this.disposeCurrentModel(),this.currentData=null,this.modelBounds={sizeX:40,sizeY:40,sizeZ:40,radius:35},this.buildStats={visibleSegments:0,triangleCount:0,buildTimeMs:0},this.tabletopMesh.scale.set(1,1,1),this.updateKeyLightTransform(),this.resetCamera(),this.invalidateShadowMap()}setParsedData(e){this.currentData=e,this.rebuildModel(!0)}updateSettings(e){const t=this.settings;this.settings={...this.settings,...e},this.fdmUniforms.uFlowGlossStrength.value=this.settings.flowGlossStrength,this.fdmUniforms.uGrooveAoStrength.value=this.settings.grooveAoStrength,this.fdmUniforms.uCavityBounceStrength.value=this.settings.cavityBounceStrength,this.fdmUniforms.uTdCouplingScale.value=this.settings.tdCouplingScale,this.fdmUniforms.uEnableZSeam.value=this.settings.enableZSeam?1:0,this.renderer.toneMappingExposure=this.settings.exposure;const i=t.showAllStructures!==this.settings.showAllStructures||t.enableMicroJitter!==this.settings.enableMicroJitter,r=t.tdMode!==this.settings.tdMode||t.filamentTds!==this.settings.filamentTds||t.tdCouplingScale!==this.settings.tdCouplingScale,a=t.materialPreset!==this.settings.materialPreset||t.liveRealisticPreview!==this.settings.liveRealisticPreview,s=t.hdriPreset!==this.settings.hdriPreset||t.hdriRotationDeg!==this.settings.hdriRotationDeg||t.showHdriBackground!==this.settings.showHdriBackground||t.liveRealisticPreview!==this.settings.liveRealisticPreview,o=t.keyLightAzimuthDeg!==this.settings.keyLightAzimuthDeg||t.keyLightElevationDeg!==this.settings.keyLightElevationDeg||t.hdriPreset!==this.settings.hdriPreset,c=t.viewingDistance!==this.settings.viewingDistance||t.ppi!==this.settings.ppi;if(i&&this.currentData)this.rebuildModel(!1);else if(r&&this.tdCache&&Tc(this.tdCache,this.settings.filamentTds,this.settings.tdCouplingScale),a){this.settings.liveRealisticPreview;for(const l of this.modelMaterials)Zr(l,this.settings.materialPreset)}s&&this.applyLightingMode(),o&&this.updateKeyLightTransform(),c&&this.applyViewingDistance(!0),this.requestRender(),this.emitStats()}disposeCurrentModel(){if(this.modelGroup){this.scene.remove(this.modelGroup);for(const e of this.modelMaterials)e.dispose();for(const e of this.clonedGeometries)e.dispose();this.modelGroup.traverse(e=>{e instanceof $s&&e.dispose()}),this.modelGroup=null,this.modelMaterials=[],this.clonedGeometries=[],this.tdCache=null}}rebuildModel(e){if(!this.currentData)return;this.disposeCurrentModel();const t=!this.settings.liveRealisticPreview,i=Zg(this.currentData,this.baseBeadGeo,this.settings.showAllStructures,this.settings.materialPreset,t,this.settings.filamentTds,this.settings.tdCouplingScale,this.settings.enableMicroJitter,this.fdmUniforms);this.modelGroup=i.group,this.modelMaterials=i.materials,this.clonedGeometries=i.clonedGeometries,this.tdCache=i.tdCache,this.scene.add(this.modelGroup);const r=Math.max(12,Math.hypot(i.sizeXMm*.5,i.sizeYMm*.5,i.sizeZMm*.5));this.modelBounds={sizeX:i.sizeXMm,sizeY:i.sizeYMm,sizeZ:i.sizeZMm,radius:r},this.buildStats={visibleSegments:i.visibleSegments,triangleCount:i.triangleCount,buildTimeMs:i.buildTimeMs};const a=Math.max(1,r/45);this.tabletopMesh.scale.set(a,1,a),this.updateKeyLightTransform(),e?this.resetCamera():this.settings.viewingDistance!=="free"&&this.applyViewingDistance(!1),this.invalidateShadowMap(),this.emitStats()}resetCamera(){this.camAnim=null;const e=this.modelBounds.sizeY*.5;if(this.controls.target.set(0,e,0),this.settings.viewingDistance==="free"){this.camera.fov=38,this.camera.updateProjectionMatrix();const t=Math.max(55,this.modelBounds.radius*2.55),i=new X(.68,.44,.78).normalize();this.camera.position.copy(this.controls.target).addScaledVector(i,t),this.controls.enableZoom=!0}else{const t=new X(.68,.42,.78).normalize();this.camera.position.copy(this.controls.target).addScaledVector(t,300),this.applyViewingDistance(!0)}this.controls.update(),this.onCameraChange?.(this.camera.quaternion),this.requestRender(),this.emitStats()}computeViewingTelemetry(){const e=Math.max(200,this.container.clientHeight||720),t=Math.max(60,Math.min(400,this.settings.ppi||110)),i=e*(25.4/t);if(this.settings.viewingDistance==="free"){const d=this.camera.position.distanceTo(this.controls.target),f=Wt.degToRad(this.camera.fov),h=2*d*Math.tan(f*.5),u=Math.min(100,this.modelBounds.sizeY/Math.max(1,h)*100);return{preset:"free",distanceMm:Math.round(d),fovDeg:+this.camera.fov.toFixed(1),screenHeightMm:+i.toFixed(0),apparentCoveragePct:+u.toFixed(1)}}const a=2*Math.atan(i/(2*500)),s=Wt.clamp(Wt.radToDeg(a),8,80),o=Jg[this.settings.viewingDistance],c=2*o*Math.tan(Wt.degToRad(s)*.5),l=Math.min(100,this.modelBounds.sizeY/Math.max(1,c)*100);return{preset:this.settings.viewingDistance,distanceMm:o,fovDeg:+s.toFixed(1),screenHeightMm:+i.toFixed(0),apparentCoveragePct:+l.toFixed(1)}}applyViewingDistance(e){const t=this.computeViewingTelemetry();if(this.settings.viewingDistance==="free"){this.camera.fov=38,this.camera.updateProjectionMatrix(),this.controls.enableZoom=!0,this.controls.update();return}if(this.camera.fov=t.fovDeg,this.camera.updateProjectionMatrix(),this.controls.enableZoom=!1,e){const i=this.controls.target,r=this.camera.position.clone().sub(i);r.lengthSq()<1e-4&&r.set(.68,.42,.78),r.normalize(),this.camera.position.copy(i).addScaledVector(r,t.distanceMm),this.controls.update()}}updateKeyLightTransform(e){const t=Math.max(24,this.modelBounds.radius),i=this.modelBounds.sizeY*.5,r=Wt.degToRad(this.settings.keyLightAzimuthDeg),a=Wt.degToRad(Wt.clamp(this.settings.keyLightElevationDeg,8,80)),s=t*3.4,o=Math.cos(a),c=Math.cos(r)*o*s,l=Math.sin(a)*s+i,d=Math.sin(r)*o*s;this.keyLight.position.set(c,l,d),this.keyLight.target.position.set(0,i,0),this.keyLight.target.updateMatrixWorld();const f=t*1.65,h=this.keyLight.shadow.camera;h.left=-f,h.right=f,h.top=f,h.bottom=-f,h.near=Math.max(1,s-t*2.6),h.far=s+t*3,h.updateProjectionMatrix();const u=Math.max(this.modelBounds.sizeX,this.modelBounds.sizeY,this.modelBounds.sizeZ),v=this.currentData?.defaultLayerHeight??.2;this.keyLight.shadow.bias=-3e-4,this.keyLight.shadow.normalBias=Wt.clamp(Math.max(v*.22,u*3e-4),.015,.055),this.keyLight.shadow.radius=2;const b=e??this.settings.liveRealisticPreview;this.settings.hdriPreset==="studio"?(this.keyLight.color.set("#ffffff"),this.keyLight.intensity=1.85,this.fillLight.intensity=.12):this.settings.hdriPreset==="daylight"?(this.keyLight.color.set("#fff7e8"),this.keyLight.intensity=b?2:1.85,this.fillLight.intensity=b?.14:.12):(this.keyLight.color.set("#ffd9a8"),this.keyLight.intensity=b?1.9:1.85,this.fillLight.intensity=.12),this.invalidateShadowMap()}async ensureHdriLoaded(e){const t=this.hdriCache.get(e);if(t)return{texture:t,isFallback:this.hdriFallbackFlags.get(e)??!1};try{const i=await this.hdrLoader.loadAsync($g[e]);i.mapping=Vr;const r=this.pmrem.fromEquirectangular(i).texture;return i.dispose(),this.hdriCache.set(e,r),this.hdriFallbackFlags.set(e,!1),{texture:r,isFallback:!1}}catch(i){console.warn(`HDRI load failed for "${e}", falling back to RoomEnvironment:`,i);const r=this.roomEnvTex;return this.hdriCache.set(e,r),this.hdriFallbackFlags.set(e,!0),{texture:r,isFallback:!0}}}async applyLightingMode(e){const t=e??this.settings.liveRealisticPreview,i=++this.hdriLoadToken;if(!t){this.interactiveHemi.visible=!0,this.interactiveHemi.intensity=.16,this.interactiveDir.visible=!1,this.keyLight.visible=!0,this.fillLight.visible=!0,this.gridHelper.visible=!0,this.scene.environment=this.roomEnvTex,this.scene.environmentIntensity=.24,this.scene.background=new Ne("#101319"),this.scene.backgroundBlurriness=0,this.tabletopMat.envMapIntensity=.25,this.renderer.toneMappingExposure=this.settings.exposure,this.updateKeyLightTransform(!1);for(const o of this.modelMaterials)Zr(o,this.settings.materialPreset);return this.invalidateShadowMap(),!1}const{texture:r,isFallback:a}=await this.ensureHdriLoaded(this.settings.hdriPreset);if(i!==this.hdriLoadToken&&e===void 0)return a;this.interactiveHemi.visible=!1,this.interactiveDir.visible=!1,this.keyLight.visible=!0,this.fillLight.visible=!0,this.gridHelper.visible=!1;const s=Wt.degToRad(this.settings.hdriRotationDeg);this.scene.environment=r,this.scene.environmentRotation.set(0,s,0),this.scene.environmentIntensity=a?.52*.75:.52,this.settings.showHdriBackground&&!a?(this.scene.background=r,this.scene.backgroundRotation.set(0,s,0),this.scene.backgroundBlurriness=.38,this.scene.backgroundIntensity=.72):(this.scene.background=new Ne(this.settings.hdriPreset==="warm"?"#14110f":"#0f1218"),this.scene.backgroundBlurriness=0),this.tabletopMat.envMapIntensity=.28,this.renderer.toneMappingExposure=this.settings.exposure,this.updateKeyLightTransform(!0);for(const o of this.modelMaterials)Zr(o,this.settings.materialPreset);return this.invalidateShadowMap(),this.emitStats(),a}captureCanvasDataUrl(e,t,i,r=!1){const a=this.renderer.getContext(),s=Math.min(a.getParameter(a.MAX_RENDERBUFFER_SIZE)||4096,3840),o=Math.min(i,s/Math.max(e,t)),c=Math.max(2,Math.round(e*o)),l=Math.max(2,Math.round(t*o));this.renderer.setPixelRatio(1),this.renderer.setSize(c,l,!1),this.camera.aspect=c/l,this.camera.updateProjectionMatrix(),this.updateFocalLengthUniform(t);const d=document.createElement("canvas");d.width=e,d.height=t;const f=d.getContext("2d");f.imageSmoothingEnabled=!0,f.imageSmoothingQuality="high";const h=i>1?[[-.25,-.25],[.25,.25]]:[[0,0]];let u=!1;const v=()=>{if(r){let g=null,p=null,y=null,C=null,M=null;try{g=new Kt(c,l,{type:Dt,samples:4}),p=new Og(this.renderer,g),p.setPixelRatio(1),p.setSize(c,l),y=new Bg(this.scene,this.camera),C=new ai(this.scene,this.camera,c,l),C.output=ai.OUTPUT.Default,C.blendIntensity=.5,C.updateGtaoMaterial({radius:Wt.clamp(this.modelBounds.radius*.14,2.2,8.5),distanceExponent:1.8,thickness:2.5,scale:1,samples:12,distanceFallOff:.85}),C.updatePdMaterial({lumaPhi:10,depthPhi:2,normalPhi:3,radius:4}),M=new Hg,p.addPass(y),p.addPass(C),p.addPass(M),p.render(),u=!0}catch(R){console.warn("Single-frame GTAO failed, falling back to direct supersampled render:",R),this.renderer.setRenderTarget(null),this.renderer.render(this.scene,this.camera)}finally{C?.dispose(),M?.dispose(),y?.dispose(),p?.dispose(),g?.dispose(),this.renderer.setRenderTarget(null)}}else this.renderer.render(this.scene,this.camera)};try{for(let g=0;g<h.length;g++){g===0&&(this.renderer.shadowMap.needsUpdate=!0);const[p,y]=h[g];p!==0||y!==0?this.camera.setViewOffset(c,l,p,y,c,l):this.camera.clearViewOffset(),v(),f.globalAlpha=1/(g+1),f.drawImage(this.renderer.domElement,0,0,c,l,0,0,e,t)}}finally{f.globalAlpha=1,this.camera.clearViewOffset()}return{dataUrl:d.toDataURL("image/png"),ssW:c,ssH:l,usedGtao:u}}async renderSupersampledComparison(){const e=performance.now(),t=Math.max(640,this.container.clientWidth||1280),i=Math.max(400,this.container.clientHeight||720),r=Math.min(1920,t),a=Math.max(360,Math.round(r*(i/t)));this.clearDprRestoreTimer(),this.isInteractiveDpr=!1;const s=this.settings.liveRealisticPreview;try{this.settings.viewingDistance!=="free"&&this.applyViewingDistance(!0),await this.applyLightingMode(s);const o=this.captureCanvasDataUrl(r,a,1,!1),c=await this.applyLightingMode(!0);this.updateKeyLightTransform(!0);const l=this.captureCanvasDataUrl(r,a,2,this.settings.enableGtaoOnRender),d=+(performance.now()-e).toFixed(1),f=this.computeViewingTelemetry(),h=this.settings.tdMode==="off"?"":this.settings.filamentTds.map((u,v)=>`T${v}:${u.toFixed(1)}`).join(" ");return{beforeDataUrl:o.dataUrl,afterDataUrl:l.dataUrl,width:r,height:a,supersampleWidth:l.ssW,supersampleHeight:l.ssH,renderTimeMs:d,usedFallbackHdri:c,hdriPreset:this.settings.hdriPreset,materialPreset:this.settings.materialPreset,tdMode:this.settings.tdMode,tdSummary:h,usedGtao:l.usedGtao,viewing:f}}finally{this.renderer.setPixelRatio(this.basePixelRatio),this.renderer.setSize(t,i,!1),this.camera.aspect=t/i,this.camera.updateProjectionMatrix(),await this.applyLightingMode(s),this.invalidateShadowMap()}}emitStats(){if(!this.onStatsUpdate||!this.currentData)return;const e=this.hdriFallbackFlags.get(this.settings.hdriPreset)??!1;this.onStatsUpdate({sizeXMm:+this.modelBounds.sizeX.toFixed(1),sizeYMm:+this.modelBounds.sizeY.toFixed(1),sizeZMm:+this.modelBounds.sizeZ.toFixed(1),totalSegments:this.currentData.segmentCount,visibleSegments:this.buildStats.visibleSegments,triangleCount:this.buildStats.triangleCount,parseTimeMs:this.currentData.parseTimeMs,buildTimeMs:this.buildStats.buildTimeMs,lastFrameMs:this.lastFrameMs,viewing:this.computeViewingTelemetry(),hdriFallbackActive:e})}dispose(){if(this.disposed)return;if(this.disposed=!0,this.active=!1,this.clearDprRestoreTimer(),this.rafId!==0&&(cancelAnimationFrame(this.rafId),this.rafId=0),this.resizeObserver.disconnect(),this.controls.removeEventListener("start",this.onControlsStart),this.controls.removeEventListener("end",this.onControlsEnd),this.controls.removeEventListener("change",this.onControlsChange),this.renderer.domElement.removeEventListener("wheel",this.onCanvasWheel),this.controls.dispose(),this.disposeCurrentModel(),this.baseBeadGeo.dispose(),this.tabletopMesh.geometry.dispose(),this.tabletopMat.map?.dispose(),this.tabletopMat.dispose(),this.gridHelper.geometry.dispose(),Array.isArray(this.gridHelper.material))for(const t of this.gridHelper.material)t.dispose();else this.gridHelper.material.dispose();this.keyLight.shadow.map?.dispose(),this.roomEnvTex?.dispose();for(const t of this.hdriCache.values())t!==this.roomEnvTex&&t.dispose();this.hdriCache.clear(),this.pmrem.dispose(),this.renderer.renderLists?.dispose(),this.renderer.dispose(),this.renderer.getContext()?.getExtension("WEBGL_lose_context")?.loseContext(),this.renderer.domElement.remove()}}function ev(){const n=[],a=Math.PI*.875*.875,o=Math.round(40/.2),c=125,l=125;let d=0,f=c,h=l,u=0;const v=(M,R,T,m=.44,S=3200)=>{const D=M-f,P=R-h,L=Math.hypot(D,P);if(T&&L>.002){const F=m*.2*L;d+=F/a,n.push(`G1 X${M.toFixed(3)} Y${R.toFixed(3)} E${d.toFixed(5)} F${S}`)}else!T&&L>.002&&n.push(`G0 X${M.toFixed(3)} Y${R.toFixed(3)} F9000`);f=M,h=R},b=(M,R,T=3200)=>{if(!(M.length<2)){v(M[0][0],M[0][1],!1,R,T);for(let m=1;m<M.length;m++)v(M[m][0],M[m][1],!0,R,T);v(M[0][0],M[0][1],!0,R,T)}},g=(M,R,T)=>{const m=[],S=Math.min(R,M*.9),D=M-S,P=[[D,D,0],[-D,D,Math.PI*.5],[-D,-D,Math.PI],[D,-D,Math.PI*1.5]];for(const[L,F,U]of P)for(let w=0;w<=T;w++){const N=U+w/T*(Math.PI*.5);m.push([c+L+Math.cos(N)*S,l+F+Math.sin(N)*S])}return m},p=(M,R,T,m,S,D)=>{const P=[];for(let L=0;L<m;L++){const F=L/m,U=S+F*Math.PI*2,w=Math.sin(U*T)*R,N=L===0||L===m-1?-D:0,B=M+w+N;P.push([c+Math.cos(U)*B,l+Math.sin(U)*B])}return P};n.push("; HEADER_BLOCK_START"),n.push("; generated by GRender Sample Generator (OrcaSlicer 2.2.0 compatible)"),n.push("; model: Multi-Color Calibration Specimen 40x40x40mm"),n.push("; nozzle_diameter = 0.4"),n.push(`; layer_height = ${.2.toFixed(2)}`),n.push(`; initial_layer_print_height = ${.2.toFixed(2)}`),n.push(`; line_width = ${.44.toFixed(2)}`),n.push(`; outer_wall_line_width = ${.44.toFixed(2)}`),n.push("; filament_diameter = 1.75"),n.push("; filament_colour = #2D68B8;#F4F1EA;#E55934;#E9B44C"),n.push(`; total layer number: ${o}`),n.push("; HEADER_BLOCK_END"),n.push(""),n.push("G90 ; absolute positioning"),n.push("M82 ; absolute extrusion"),n.push("G92 E0"),n.push("T0");let y=0;const C=M=>{M!==y&&(y=M,n.push(`T${M}`))};for(let M=1;M<=o;M++){u=+(M*.2).toFixed(3),n.push(";LAYER_CHANGE"),n.push(`;Z:${u.toFixed(2)}`),n.push(`;HEIGHT:${.2.toFixed(2)}`),n.push(`G1 Z${u.toFixed(3)} F1800`);let R=0;u>8&&u<=12?R=1:u>15&&u<=21?R=2:u>26&&u<=30?R=3:u>35&&(R=1),C(R);const T=M<=2,m=M>=o-1,S=u<=8,D=u>15&&u<=21;if(S){const L=19.6-(u<1.2?(1.2-u)*.8:u>7.2?(u-7.2)*1.2:0),F=g(L,4.2,6),U=g(L-.44*1.05,3.8,5);if(n.push(T?";TYPE:Bottom surface":";TYPE:Outer wall"),n.push(`;WIDTH:${.44.toFixed(2)}`),b(F,.44,4600),n.push(";TYPE:Inner wall"),n.push(`;WIDTH:${.45.toFixed(2)}`),b(U,.45),T){n.push(";TYPE:Bottom surface"),n.push(`;WIDTH:${.44.toFixed(2)}`);const w=L-1.2;for(let N=-w;N<=w;N+=.44*1.02)v(c-w,l+N,!1,.44),v(c+w,l+N,!0,.44)}else{n.push(";TYPE:Sparse infill"),n.push(`;WIDTH:${.45.toFixed(2)}`);const w=L-2,N=4.2,B=M%2===0;for(let z=-w+1.5;z<=w-1.5;z+=N)B?(v(c-w,l+z,!1,.45),v(c+w,l+z,!0,.45)):(v(c+z,l-w,!1,.45),v(c+z,l+w,!0,.45))}}else{let P=13.8,L=.85,F=!1;if(D){const B=(u-15)/6;B<.65?(P=13.8+B/.65*5,F=!0):P=18.8-(B-.65)/.35*3.8,L=.65}else if(u>21&&u<=35)P=15-Math.sin((u-21)/14*Math.PI)*1.6,L=1.05;else if(u>35){const B=(u-35)/5;P=14.6-B*3.6,L=.35*(1-B)}const U=.62,w=p(P,L,16,72,U,.08),N=p(P-.44*1.05,L*.75,16,56,U,0);if(n.push(F?";TYPE:Overhang wall":";TYPE:Outer wall"),n.push(`;WIDTH:${.44.toFixed(2)}`),b(w,.44,F?1600:3200),n.push(";TYPE:Inner wall"),n.push(`;WIDTH:${.45.toFixed(2)}`),b(N,.45),m){n.push(";TYPE:Top surface"),n.push(`;WIDTH:${.44.toFixed(2)}`);const B=P-.9,z=(M%2===0?45:135)*(Math.PI/180),Q=Math.cos(z),A=Math.sin(z);for(let G=-B;G<=B;G+=.44*.98){const V=Math.sqrt(Math.max(0,B*B-G*G));if(V<.8)continue;const te=c+G*-A-V*Q,fe=l+G*Q-V*A,H=c+G*-A+V*Q,ae=l+G*Q+V*A;v(te,fe,!1,.44,5400),v(H,ae,!0,.44,5400)}}else{n.push(";TYPE:Sparse infill"),n.push(`;WIDTH:${.45.toFixed(2)}`);const B=P-1.5,z=4,Q=(M%2===0?45:-45)*(Math.PI/180),A=Math.cos(Q),G=Math.sin(Q);for(let V=-B+1.5;V<=B-1.5;V+=z){const te=Math.sqrt(Math.max(0,B*B-V*V));if(te<1.2)continue;const fe=c+V*-G-te*A,H=l+V*A-te*G,ae=c+V*-G+te*A,pe=l+V*A+te*G;v(fe,H,!1,.45),v(ae,pe,!0,.45)}}}}return n.push("; EXECUTABLE_BLOCK_END"),n.join(`
`)}const tv={en:{pageTitle:"GRender — Photorealistic 3D Print G-code Lighting & Viewing Simulator",currentModelTitle:"Current model",generatingSample:"Generating sample model...",noModel:"No G-code model loaded",loadingGcode:"Loading G-code...",hidePanel:"Hide Panel",showPanel:"Show Panel",sampleModel:"Sample Model",openGcode:"Open .gcode",resetView:"Reset View",layersSuffix:"{count} layers",secStructure:"Model & Structure Filter",showAllStructures:"Show all structures (infill & support)",showAllStructuresHint:"Internal infill, wipe towers, and inner supports are culled by default to keep high frame rates.",secMaterial:"Filament PBR Material",mat_pla:"Standard PLA",mat_matte_pla:"Matte PLA",mat_silk_pla:"Silk PLA",mat_petg:"PETG",mat_translucent_pla:"Translucent PLA",tdTitle:"Per-Color Transmission (TD)",tdModeOff:"Opaque (0.0)",tdModeNormal:"Material Default",tdModeTranslucent:"High TD 2×",tdModeCustom:"Custom per filament",tdBtnOff:"TD Off",tdBtnNormal:"Material Default",tdBtnTranslucent:"High TD 2×",tdFineTuneSummary:"Per-filament TD tuning (mm)",tdHint:"Assigns physical TD by filament luminance with albedo clamping, dual-pass inner-wall transmission, and 3×3 slope scattering.",tdOffSummary:"TD Off",secDefects:"Physical Defects & Micro-Surface",microJitter:"Layer micro-jitter (±0.008mm)",zSeam:"Z-Seam start/stop micro-marks",gtaoOnRender:"GTAO crevice shadows on render",flowGloss:"Flow gloss variation",grooveAo:"Layer groove micro-AO",cavityBounceStrength:"Cavity inter-reflection",tdCouplingScale:"TD/h optical coupling",exposure:"Exposure",secHdri:"HDR Environment Lighting",hdri_studio:"Studio Softbox",hdri_daylight:"Natural Window",hdri_warm:"Warm Indoor",hdriRotation:"HDR rotation",showHdriBg:"Show blurred HDR background",liveRealisticPreview:"Live realistic preview (HDR + Shadows)",hdriFallbackWarn:"HDR load failed; automatically fell back to RoomEnvironment lighting.",roomEnvFallbackTag:" (RoomEnvironment fallback)",secKeyLight:"Oblique Key Light & Layer Shadows",keyLightAzimuth:"Key light azimuth",keyLightElevation:"Key light elevation (low reveals layers)",secViewing:"Physical Viewing Distance",view_free:"Free View",screenPpi:"Screen PPI",renderCta:"Render Image (2× Supersampling)",renderingCta:"Rendering 2× Supersampled...",renderHint:"Renders a 2× supersampled off-screen comparison under physical lighting and viewing distance, reducing moiré and exporting PNG.",hudDimensions:"Size (mm)",hudSegments:"Extrusion segs",hudTriangles:"Triangles",hudParseBuild:"Parse / Build",hudViewFov:"Dist / FOV",hudFreeView:"Free (~{dist}mm) / {fov}°",hudPresetView:"{preset} / FOV {fov}° (cov {coverage}%)",loadingParsing:"Parsing G-code...",loadingReadingGcode:"Reading sliced G-code...",loadingReceivingPct:"Receiving G-code ({pct}%)...",loadingReceivingMb:"Receiving G-code ({mb} MB)...",loadingParsingFile:"Parsing {file} in background...",loadingGeneratingSample:"Generating & parsing multi-color sample...",loadingReadingFile:"Reading {file}...",loadingRendering:"Loading HDR environment and rendering 2× supersampled image...",errParseFailed:"G-code parsing failed: {error}",errWorkerFailed:"G-code parser worker encountered an error",errLoadFailed:"Failed to load G-code: {error}",errRenderFailed:"Render failed: {error}",emptyTitle:"No G-code Model",emptySubtitle:'No G-code loaded. Slice a model and click "Send to Render", or drop a .gcode file here.',dropTitle:"Drop .gcode File Here",dropSubtitle:"Supports OrcaSlicer / Bambu Studio / PrusaSlicer multi-color G-code",modalTitle:"Photorealistic Lighting & Viewing Distance Comparison",pureResultBtn:"Result Only",splitCompareBtn:"Split Compare",exportPngBtn:"Export PNG",closeBtn:"Close",altBeforeView:"Interactive Baseline View",altAfterView:"Photorealistic 2× Render",badgeBefore:"Interactive View",badgeAfter:"Realistic 2× Supersampled",modalViewFree:"Free View (~{dist}mm)",modalViewPreset:"{preset} · PPI {ppi} · FOV {fov}°",modalRenderStats:"Internal {ssW}×{ssH} → Output {w}×{h} ({ms} ms)",webglErrTitle:"Unable to Initialize WebGL2 Rendering Context",webglErrDesc:"GRender requires WebGL2 hardware acceleration, but the current host environment could not create a WebGL2 context.",webglErrDetail:"Details: {reason}",webglErrNoContext:"Browser or embedded WebView failed to create a WebGL2 context.",webglErrTipDriver:"Ensure graphics drivers are installed and support OpenGL / WebGL2.",webglErrTipWin:"On Windows, verify Edge WebView2 GPU hardware acceleration is enabled.",webglErrTipLinux:"On Linux (WebKitGTK), check EGL / Mesa drivers or GPU sandbox settings.",webglErrTipMac:"On macOS, check system graphics acceleration and WKWebView status.",simDisclaimer:"Simulation depends heavily on parameters & filament optics; for reference only.",tabMaterial:"Material",tabLighting:"Lighting",tabSurface:"Surface",tabView:"View",matGroupPla:"PLA Series",matGroupEngineering:"General & Engineering",matGroupComposite:"Composite & Specialty",mat_abs:"ABS",mat_asa:"ASA",mat_tpu:"TPU 95A",mat_pa_nylon:"PA Nylon",mat_pc:"PC",mat_cf_filled:"CF-Filled",mat_wood_pla:"Wood PLA",advancedOpticsSummary:"Advanced Optical Coupling",viewingHint:"Locks FOV and camera distance to match true physical viewing scale on your monitor.",vcTop:"Top",vcBottom:"Bottom",vcFront:"Front",vcBack:"Back",vcLeft:"Left",vcRight:"Right",vcIsoTitle:"Isometric / Reset view",modalModeView:"View Mode",modalModeCompare:"Split Compare",zoomFit:"Fit",zoomOriginal:"1:1",zoomInTitle:"Zoom in (+)",zoomOutTitle:"Zoom out (−)",comparePanHint:"Scroll to zoom · Drag divider to compare · Right-drag or Space+Drag to pan"},zh_CN:{pageTitle:"GRender — 3D 打印 G-code 真实光照与视距仿真预览器",currentModelTitle:"当前模型",generatingSample:"正在生成示例模型...",noModel:"暂无 G-code 模型",loadingGcode:"正在加载 G-code...",hidePanel:"隐藏面板",showPanel:"显示面板",sampleModel:"示例模型",openGcode:"打开 .gcode",resetView:"重置视角",layersSuffix:"{count} 层",secStructure:"模型与结构过滤",showAllStructures:"显示全部结构（含填充与支撑）",showAllStructuresHint:"默认剔除内部填充、擦拭塔与支撑内部，仅渲染可见外表面以保持高帧率。",secMaterial:"耗材 PBR 材质",mat_pla:"普通 PLA",mat_matte_pla:"哑光 PLA",mat_silk_pla:"丝绸 PLA",mat_petg:"PETG",mat_translucent_pla:"半透明 PLA",tdTitle:"分色透光模型 (TD)",tdModeOff:"纯不透明 (0.0)",tdModeNormal:"材质默认",tdModeTranslucent:"高透 2×",tdModeCustom:"单色自定义",tdBtnOff:"关闭 TD",tdBtnNormal:"材质默认",tdBtnTranslucent:"高透 2×",tdFineTuneSummary:"单耗材 TD 微调 (mm)",tdHint:"按耗材亮度自动分配物理 TD；含反照率钳位、内墙双程减色透射与 3×3 斜面散射。",tdOffSummary:"TD 关闭",secDefects:"真实物理缺陷与微表面",microJitter:"层间微米抖动 (±0.008mm)",zSeam:"Z-Seam 接缝启停微痕",gtaoOnRender:"出图叠加 GTAO 缝隙阴影",flowGloss:"流速光泽变化",grooveAo:"层缝微 AO 深度",cavityBounceStrength:"凹槽二次弹射",tdCouplingScale:"TD/h 跨层光学耦合",exposure:"曝光度",secHdri:"HDR 环境光照",hdri_studio:"摄影棚柔光",hdri_daylight:"自然窗光",hdri_warm:"室内暖光",hdriRotation:"HDR 环境旋转",showHdriBg:"显示模糊 HDR 背景",liveRealisticPreview:"实时光照预览（HDR + 阴影）",hdriFallbackWarn:"当前 HDR 加载失败，已自动回退到 RoomEnvironment 兜底光照。",roomEnvFallbackTag:" (RoomEnvironment 兜底)",secKeyLight:"斜射主光与层纹阴影",keyLightAzimuth:"主光方位角",keyLightElevation:"主光俯仰角（低角度更显层纹）",secViewing:"真实物理视距换算",view_free:"自由视角",screenPpi:"屏幕 PPI",renderCta:"渲染出图 (2× 超采样)",renderingCta:"正在 2× 超采样渲染...",renderHint:"点击后将在真实光照与物理视距下进行 2× 超采样离屏渲染，消除层纹摩尔纹并支持分屏对比与 PNG 导出。",hudDimensions:"尺寸 (mm)",hudSegments:"挤出段数",hudTriangles:"三角面数",hudParseBuild:"解析 / 构建",hudViewFov:"视距 / FOV",hudFreeView:"自由 (~{dist}mm) / {fov}°",hudPresetView:"{preset} / FOV {fov}° (占屏 {coverage}%)",loadingParsing:"正在解析 G-code...",loadingReadingGcode:"正在读取切片 G-code...",loadingReceivingPct:"正在接收 G-code ({pct}%)...",loadingReceivingMb:"正在接收 G-code ({mb} MB)...",loadingParsingFile:"正在后台解析 {file}...",loadingGeneratingSample:"正在生成并解析多色示例模型...",loadingReadingFile:"正在读取 {file}...",loadingRendering:"正在加载 HDR 环境并执行 2× 超采样渲染...",errParseFailed:"G-code 解析失败: {error}",errWorkerFailed:"G-code 解析线程发生错误",errLoadFailed:"加载 G-code 失败: {error}",errRenderFailed:"渲染失败: {error}",emptyTitle:"暂无 G-code 模型",emptySubtitle:"暂无 G-code，请切片后点击「发送到渲染」或直接拖入 .gcode 文件",dropTitle:"拖放 .gcode 文件到此处",dropSubtitle:"支持 OrcaSlicer / Bambu Studio / PrusaSlicer 多色切片文件",modalTitle:"真实光照与物理视距渲染对比",pureResultBtn:"仅看成图",splitCompareBtn:"分屏对比",exportPngBtn:"导出 PNG",closeBtn:"关闭",altBeforeView:"原始交互视图",altAfterView:"真实光照 2x 出图",badgeBefore:"原始交互视图",badgeAfter:"真实光照 2× 超采样",modalViewFree:"自由视角 (~{dist}mm)",modalViewPreset:"{preset} · PPI {ppi} · FOV {fov}°",modalRenderStats:"内渲染 {ssW}×{ssH} → 输出 {w}×{h} ({ms} ms)",webglErrTitle:"无法初始化 WebGL2 渲染上下文",webglErrDesc:"GRender 物理光照渲染器依赖 WebGL2 硬件加速能力，当前宿主环境未能成功创建 WebGL2 上下文。",webglErrDetail:"详情：{reason}",webglErrNoContext:"浏览器或内置 WebView 未能创建 WebGL2 上下文。",webglErrTipDriver:"请检查显卡驱动是否已正确安装并支持 OpenGL / WebGL2；",webglErrTipWin:"Windows 请确认 Edge WebView2 运行时启用了 GPU 硬件加速；",webglErrTipLinux:"Linux（WebKitGTK）请检查 EGL / Mesa 驱动或尝试关闭沙箱硬件兼容限制；",webglErrTipMac:"macOS 请检查系统图形加速与 WKWebView 状态。",simDisclaimer:"拟真受参数、耗材物理属性影响很大，仅供参考",tabMaterial:"材质",tabLighting:"光照",tabSurface:"细节",tabView:"视距",matGroupPla:"PLA 系列",matGroupEngineering:"通用与工程",matGroupComposite:"复合特种",mat_abs:"ABS",mat_asa:"ASA",mat_tpu:"TPU 95A",mat_pa_nylon:"尼龙 PA",mat_pc:"PC 聚碳酸酯",mat_cf_filled:"碳纤增强 CF",mat_wood_pla:"木质 PLA",advancedOpticsSummary:"高级光学耦合",viewingHint:"按屏幕物理 PPI 与实际距离锁定视场角，便于评估真实人眼观感。",vcTop:"顶",vcBottom:"底",vcFront:"前",vcBack:"后",vcLeft:"左",vcRight:"右",vcIsoTitle:"等轴测 / 复位视角",modalModeView:"查看模式",modalModeCompare:"分屏对比模式",zoomFit:"适应窗口",zoomOriginal:"1:1 原图",zoomInTitle:"放大 (+)",zoomOutTitle:"缩小 (-)",comparePanHint:"滚轮缩放 · 拖动分割线对比 · 右键或空格+左键拖拽平移"},zh_TW:{pageTitle:"GRender — 3D 列印 G-code 真實光照與視距模擬預覽器",currentModelTitle:"目前模型",generatingSample:"正在產生範例模型...",noModel:"暫無 G-code 模型",loadingGcode:"正在載入 G-code...",hidePanel:"隱藏面板",showPanel:"顯示面板",sampleModel:"範例模型",openGcode:"開啟 .gcode",resetView:"重設視角",layersSuffix:"{count} 層",secStructure:"模型與結構過濾",showAllStructures:"顯示全部結構（含填充與支撐）",showAllStructuresHint:"預設剔除內部填充、擦拭塔與支撐內部，僅渲染可見外表面以維持高幀率。",secMaterial:"耗材 PBR 材質",mat_pla:"一般 PLA",mat_matte_pla:"霧面 PLA",mat_silk_pla:"絲綢 PLA",mat_petg:"PETG",mat_translucent_pla:"半透明 PLA",tdTitle:"分色透光模型 (TD)",tdModeOff:"純不透明 (0.0)",tdModeNormal:"材質預設",tdModeTranslucent:"高透 2×",tdModeCustom:"單色自訂",tdBtnOff:"關閉 TD",tdBtnNormal:"材質預設",tdBtnTranslucent:"高透 2×",tdFineTuneSummary:"單耗材 TD 微調 (mm)",tdHint:"依耗材亮度自動分配物理 TD；含反照率鉗位、內牆雙程減色透射與 3×3 斜面散射。",tdOffSummary:"TD 關閉",secDefects:"真實物理缺陷與微表面",microJitter:"層間微米抖動 (±0.008mm)",zSeam:"Z-Seam 接縫啟停微痕",gtaoOnRender:"出圖疊加 GTAO 縫隙陰影",flowGloss:"流速光澤變化",grooveAo:"層縫微 AO 深度",cavityBounceStrength:"凹槽二次彈射",tdCouplingScale:"TD/h 跨層光學耦合",exposure:"曝光度",secHdri:"HDR 環境光照",hdri_studio:"攝影棚柔光",hdri_daylight:"自然窗光",hdri_warm:"室內暖光",hdriRotation:"HDR 環境旋轉",showHdriBg:"顯示模糊 HDR 背景",liveRealisticPreview:"即時光照預覽（HDR + 陰影）",hdriFallbackWarn:"目前 HDR 載入失敗，已自動退回至 RoomEnvironment 備援光照。",roomEnvFallbackTag:" (RoomEnvironment 備援)",secKeyLight:"斜射主光與層紋陰影",keyLightAzimuth:"主光方位角",keyLightElevation:"主光俯仰角（低角度更顯層紋）",secViewing:"真實物理視距換算",view_free:"自由視角",screenPpi:"螢幕 PPI",renderCta:"渲染出圖 (2× 超取樣)",renderingCta:"正在 2× 超取樣渲染...",renderHint:"點擊後將在真實光照與物理視距下進行 2× 超取樣離屏渲染，消除層紋摩爾紋並支援分割對比與 PNG 匯出。",hudDimensions:"尺寸 (mm)",hudSegments:"擠出段數",hudTriangles:"三角面數",hudParseBuild:"解析 / 建構",hudViewFov:"視距 / FOV",hudFreeView:"自由 (~{dist}mm) / {fov}°",hudPresetView:"{preset} / FOV {fov}° (佔螢幕 {coverage}%)",loadingParsing:"正在解析 G-code...",loadingReadingGcode:"正在讀取切片 G-code...",loadingReceivingPct:"正在接收 G-code ({pct}%)...",loadingReceivingMb:"正在接收 G-code ({mb} MB)...",loadingParsingFile:"正在背景解析 {file}...",loadingGeneratingSample:"正在產生並解析多色範例模型...",loadingReadingFile:"正在讀取 {file}...",loadingRendering:"正在載入 HDR 環境並執行 2× 超取樣渲染...",errParseFailed:"G-code 解析失敗: {error}",errWorkerFailed:"G-code 解析執行緒發生錯誤",errLoadFailed:"載入 G-code 失敗: {error}",errRenderFailed:"渲染失敗: {error}",emptyTitle:"暫無 G-code 模型",emptySubtitle:"暫無 G-code，請切片後點擊「傳送到渲染」或直接拖入 .gcode 檔案",dropTitle:"拖放 .gcode 檔案到此處",dropSubtitle:"支援 OrcaSlicer / Bambu Studio / PrusaSlicer 多色切片檔案",modalTitle:"真實光照與物理視距渲染對比",pureResultBtn:"僅看成圖",splitCompareBtn:"分割對比",exportPngBtn:"匯出 PNG",closeBtn:"關閉",altBeforeView:"原始互動視圖",altAfterView:"真實光照 2x 出圖",badgeBefore:"原始互動視圖",badgeAfter:"真實光照 2× 超取樣",modalViewFree:"自由視角 (~{dist}mm)",modalViewPreset:"{preset} · PPI {ppi} · FOV {fov}°",modalRenderStats:"內渲染 {ssW}×{ssH} → 輸出 {w}×{h} ({ms} ms)",webglErrTitle:"無法初始化 WebGL2 渲染環境",webglErrDesc:"GRender 物理光照渲染器依賴 WebGL2 硬體加速能力，目前宿主環境未能成功建立 WebGL2 環境。",webglErrDetail:"詳情：{reason}",webglErrNoContext:"瀏覽器或內建 WebView 未能建立 WebGL2 環境。",webglErrTipDriver:"請檢查顯示卡驅動程式是否已正確安裝並支援 OpenGL / WebGL2；",webglErrTipWin:"Windows 請確認 Edge WebView2 執行階段已啟用 GPU 硬體加速；",webglErrTipLinux:"Linux（WebKitGTK）請檢查 EGL / Mesa 驅動程式或嘗試關閉沙盒硬體相容限制；",webglErrTipMac:"macOS 請檢查系統圖形加速與 WKWebView 狀態。",simDisclaimer:"模擬受參數與耗材物理特性影響極大，僅供參考",tabMaterial:"材質",tabLighting:"光照",tabSurface:"細節",tabView:"視距",matGroupPla:"PLA 系列",matGroupEngineering:"通用與工程",matGroupComposite:"複合特種",mat_abs:"ABS",mat_asa:"ASA",mat_tpu:"TPU 95A",mat_pa_nylon:"尼龍 PA",mat_pc:"PC 聚碳酸酯",mat_cf_filled:"碳纖增強 CF",mat_wood_pla:"木質 PLA",advancedOpticsSummary:"進階光學耦合",viewingHint:"依螢幕實體 PPI 與實際距離鎖定視角，便於評估真實人眼觀感。",vcTop:"頂",vcBottom:"底",vcFront:"前",vcBack:"後",vcLeft:"左",vcRight:"右",vcIsoTitle:"等軸測 / 重設視角",modalModeView:"檢視模式",modalModeCompare:"分割對比模式",zoomFit:"符合視窗",zoomOriginal:"1:1 原圖",zoomInTitle:"放大 (+)",zoomOutTitle:"縮小 (-)",comparePanHint:"滾輪縮放 · 拖曳分割線對比 · 右鍵或空白鍵+左鍵拖曳平移"},ja:{pageTitle:"GRender — 3Dプリント G-code 実写ライティング＆視距離シミュレーター",currentModelTitle:"現在のモデル",generatingSample:"サンプルモデルを生成中...",noModel:"G-code モデルなし",loadingGcode:"G-code を読み込み中...",hidePanel:"パネルを隠す",showPanel:"パネルを表示",sampleModel:"サンプルモデル",openGcode:".gcode を開く",resetView:"視点をリセット",layersSuffix:"{count} 層",secStructure:"モデルと構造フィルター",showAllStructures:"全構造を表示（インフィル・サポート含む）",showAllStructuresHint:"高フレームレートを維持するため、内部インフィルやプライムタワー、サポート内部はデフォルトで非表示です。",secMaterial:"フィラメント PBR マテリアル",mat_pla:"通常 PLA",mat_matte_pla:"マット PLA",mat_silk_pla:"シルク PLA",mat_petg:"PETG",mat_translucent_pla:"半透明 PLA",tdTitle:"色別透過距離 (TD)",tdModeOff:"不透明 (0.0)",tdModeNormal:"Material Default",tdModeTranslucent:"High TD 2×",tdModeCustom:"カスタム設定",tdBtnOff:"TD オフ",tdBtnNormal:"Default",tdBtnTranslucent:"High TD 2×",tdFineTuneSummary:"フィラメント別 TD 微調整 (mm)",tdHint:"輝度に応じた物理 TD を割り当て、アルベドクランプ・内壁二重透過・3×3 斜面散乱を計算します。",tdOffSummary:"TD オフ",secDefects:"物理的微細形状と表面表現",microJitter:"積層マイクロジッター (±0.008mm)",zSeam:"Zシーム始点・終点の微細痕",gtaoOnRender:"出力時に GTAO 隙間シャドウを適用",flowGloss:"流量による光沢変化",grooveAo:"積層溝マイクロ AO",secHdri:"HDR 環境光",hdri_studio:"スタジオソフト光",hdri_daylight:"自然窓光",hdri_warm:"室内暖色光",hdriRotation:"HDR 回転角",showHdriBg:"ぼかし HDR 背景を表示",liveRealisticPreview:"リアルタイムライティング（HDR + 影）",hdriFallbackWarn:"HDR の読み込みに失敗したため、RoomEnvironment に自動フォールバックしました。",roomEnvFallbackTag:" (RoomEnvironment 代替)",secKeyLight:"斜め主光源と積層シャドウ",keyLightAzimuth:"主光源の方位角",keyLightElevation:"主光源の仰角（低角度で積層痕が際立つ）",secViewing:"物理視距離シミュレーション",view_free:"自由視点",screenPpi:"画面 PPI",renderCta:"レンダリング出力 (2× SSAA)",renderingCta:"2× スーパーサンプリング中...",renderHint:"物理ライティングと視距離で 2× スーパーサンプリング描画し、モアレを抑えて分割比較・PNG 保存ができます。",hudDimensions:"サイズ (mm)",hudSegments:"押出セグメント",hudTriangles:"三角形数",hudParseBuild:"解析 / 構築",hudViewFov:"視距離 / FOV",hudFreeView:"自由 (~{dist}mm) / {fov}°",hudPresetView:"{preset} / FOV {fov}° (占有率 {coverage}%)",loadingParsing:"G-code を解析中...",loadingReadingGcode:"スライス済み G-code を読み込み中...",loadingReceivingPct:"G-code を受信中 ({pct}%)...",loadingReceivingMb:"G-code を受信中 ({mb} MB)...",loadingParsingFile:"{file} をバックグラウンド解析中...",loadingGeneratingSample:"マルチカラーサンプルを生成・解析中...",loadingReadingFile:"{file} を読み込み中...",loadingRendering:"HDR 環境を読み込み、2× レンダリングを実行中...",errParseFailed:"G-code 解析に失敗しました: {error}",errWorkerFailed:"G-code 解析ワーカーでエラーが発生しました",errLoadFailed:"G-code の読み込みに失敗しました: {error}",errRenderFailed:"レンダリングに失敗しました: {error}",emptyTitle:"G-code モデルがありません",emptySubtitle:"スライス後に「レンダリングへ送信」をクリックするか、.gcode ファイルをドラッグ＆ドロップしてください。",dropTitle:"ここに .gcode ファイルをドロップ",dropSubtitle:"OrcaSlicer / Bambu Studio / PrusaSlicer のマルチカラー G-code に対応",modalTitle:"実写ライティング＆物理視距離比較",pureResultBtn:"結果のみ表示",splitCompareBtn:"分割比較",exportPngBtn:"PNG 出力",closeBtn:"閉じる",altBeforeView:"通常インタラクティブ表示",altAfterView:"実写ライティング 2x 出力",badgeBefore:"通常表示",badgeAfter:"実写 2× スーパーサンプリング",modalViewFree:"自由視点 (~{dist}mm)",modalViewPreset:"{preset} · PPI {ppi} · FOV {fov}°",modalRenderStats:"内部 {ssW}×{ssH} → 出力 {w}×{h} ({ms} ms)",webglErrTitle:"WebGL2 コンテキストを初期化できません",webglErrDesc:"GRender は WebGL2 ハードウェアアクセラレーションが必要ですが、現在の環境で WebGL2 を作成できませんでした。",webglErrDetail:"詳細: {reason}",webglErrNoContext:"ブラウザまたは内蔵 WebView で WebGL2 コンテキストを作成できませんでした。",webglErrTipDriver:"GPU ドライバーが正しくインストールされ、OpenGL / WebGL2 に対応しているか確認してください。",webglErrTipWin:"Windows では Edge WebView2 の GPU ハードウェアアクセラレーションが有効か確認してください。",webglErrTipLinux:"Linux (WebKitGTK) では EGL / Mesa ドライバーや GPU サンドボックス設定を確認してください。",webglErrTipMac:"macOS ではグラフィックスアクセラレーションと WKWebView の状態を確認してください。",simDisclaimer:"Simulation depends heavily on parameters & filament optics; for reference only.",tabMaterial:"Material",tabLighting:"Lighting",tabSurface:"Surface",tabView:"View",matGroupPla:"PLA Series",matGroupEngineering:"General & Engineering",matGroupComposite:"Composite & Specialty",mat_abs:"ABS",mat_asa:"ASA",mat_tpu:"TPU 95A",mat_pa_nylon:"PA Nylon",mat_pc:"PC",mat_cf_filled:"CF-Filled",mat_wood_pla:"Wood PLA",advancedOpticsSummary:"Advanced Optical Coupling",viewingHint:"Locks FOV and camera distance to match true physical viewing scale on your monitor.",vcTop:"Top",vcBottom:"Bottom",vcFront:"Front",vcBack:"Back",vcLeft:"Left",vcRight:"Right",vcIsoTitle:"Isometric / Reset view",modalModeView:"View Mode",modalModeCompare:"Split Compare",zoomFit:"Fit",zoomOriginal:"1:1",zoomInTitle:"Zoom in (+)",zoomOutTitle:"Zoom out (−)",comparePanHint:"Scroll to zoom · Drag divider to compare · Right-drag or Space+Drag to pan",cavityBounceStrength:"Cavity inter-reflection",tdCouplingScale:"TD/h optical coupling",exposure:"Exposure"},ko:{pageTitle:"GRender — 3D 프린팅 G-code 사실적 조명 및 시거리 시뮬레이터",currentModelTitle:"현재 모델",generatingSample:"샘플 모델 생성 중...",noModel:"G-code 모델 없음",loadingGcode:"G-code 불러오는 중...",hidePanel:"패널 숨기기",showPanel:"패널 표시",sampleModel:"샘플 모델",openGcode:".gcode 열기",resetView:"시점 초기화",layersSuffix:"{count} 레이어",secStructure:"모델 및 구조 필터",showAllStructures:"모든 구조 표시(채움 및 서포트 포함)",showAllStructuresHint:"높은 프레임률을 유지하기 위해 내부 채움, 프라임 타워, 내부 서포트는 기본적으로 숨겨집니다.",secMaterial:"필라멘트 PBR 재질",mat_pla:"일반 PLA",mat_matte_pla:"매트 PLA",mat_silk_pla:"실크 PLA",mat_petg:"PETG",mat_translucent_pla:"반투명 PLA",tdTitle:"색상별 투과 거리 (TD)",tdModeOff:"불투명 (0.0)",tdModeNormal:"Material Default",tdModeTranslucent:"High TD 2×",tdModeCustom:"사용자 지정",tdBtnOff:"TD 끄기",tdBtnNormal:"Default",tdBtnTranslucent:"High TD 2×",tdFineTuneSummary:"필라멘트별 TD 미세 조정 (mm)",tdHint:"필라멘트 밝기에 따라 물리 TD를 할당하며 알베도 클램핑, 내벽 이중 투과 및 3×3 경사 산란을 계산합니다.",tdOffSummary:"TD 꺼짐",secDefects:"물리적 적층 결함 및 미세 표면",microJitter:"레이어 미세 지터 (±0.008mm)",zSeam:"Z-Seam 시작/종료 미세 흔적",gtaoOnRender:"렌더링 시 GTAO 틈새 음영 적용",flowGloss:"유량에 따른 광택 변화",grooveAo:"레이어 홈 미세 AO",secHdri:"HDR 환경 조명",hdri_studio:"스튜디오 소프트광",hdri_daylight:"자연 창광",hdri_warm:"실내 난색광",hdriRotation:"HDR 회전 각도",showHdriBg:"흐린 HDR 배경 표시",liveRealisticPreview:"실시간 조명 미리보기 (HDR + 그림자)",hdriFallbackWarn:"HDR 로드에 실패하여 RoomEnvironment 기본 조명으로 자동 전환되었습니다.",roomEnvFallbackTag:" (RoomEnvironment 대체)",secKeyLight:"사선 주광 및 레이어 그림자",keyLightAzimuth:"주광 방위각",keyLightElevation:"주광 고도각 (낮을수록 적층선 강조)",secViewing:"물리적 시거리 환산",view_free:"자유 시점",screenPpi:"화면 PPI",renderCta:"이미지 렌더링 (2× 슈퍼샘플링)",renderingCta:"2× 슈퍼샘플링 렌더링 중...",renderHint:"실제 조명과 시거리 조건에서 2× 슈퍼샘플링 오프스크린 렌더링을 수행하여 모아레를 줄이고 PNG로 내보냅니다.",hudDimensions:"크기 (mm)",hudSegments:"압출 세그먼트",hudTriangles:"삼각형 수",hudParseBuild:"파싱 / 빌드",hudViewFov:"시거리 / FOV",hudFreeView:"자유 (~{dist}mm) / {fov}°",hudPresetView:"{preset} / FOV {fov}° (점유 {coverage}%)",loadingParsing:"G-code 파싱 중...",loadingReadingGcode:"슬라이스된 G-code 읽는 중...",loadingReceivingPct:"G-code 수신 중 ({pct}%)...",loadingReceivingMb:"G-code 수신 중 ({mb} MB)...",loadingParsingFile:"{file} 백그라운드 파싱 중...",loadingGeneratingSample:"멀티컬러 샘플 생성 및 파싱 중...",loadingReadingFile:"{file} 읽는 중...",loadingRendering:"HDR 환경 로드 및 2× 슈퍼샘플링 렌더링 중...",errParseFailed:"G-code 파싱 실패: {error}",errWorkerFailed:"G-code 파싱 워커 오류 발생",errLoadFailed:"G-code 로드 실패: {error}",errRenderFailed:"렌더링 실패: {error}",emptyTitle:"G-code 모델 없음",emptySubtitle:"슬라이스 후 「렌더링으로 보내기」를 클릭하거나 .gcode 파일을 끌어다 놓으세요.",dropTitle:"여기에 .gcode 파일을 놓으세요",dropSubtitle:"OrcaSlicer / Bambu Studio / PrusaSlicer 멀티컬러 G-code 지원",modalTitle:"사실적 조명 및 물리 시거리 비교",pureResultBtn:"결과만 보기",splitCompareBtn:"분할 비교",exportPngBtn:"PNG 내보내기",closeBtn:"닫기",altBeforeView:"기본 인터랙티브 뷰",altAfterView:"사실적 조명 2x 결과",badgeBefore:"기본 뷰",badgeAfter:"사실적 2× 슈퍼샘플링",modalViewFree:"자유 시점 (~{dist}mm)",modalViewPreset:"{preset} · PPI {ppi} · FOV {fov}°",modalRenderStats:"내부 {ssW}×{ssH} → 출력 {w}×{h} ({ms} ms)",webglErrTitle:"WebGL2 렌더링 컨텍스트를 초기화할 수 없습니다",webglErrDesc:"GRender는 WebGL2 하드웨어 가속이 필요하지만 현재 환경에서 WebGL2 컨텍스트를 생성하지 못했습니다.",webglErrDetail:"세부 정보: {reason}",webglErrNoContext:"브라우저 또는 내장 WebView가 WebGL2 컨텍스트를 생성하지 못했습니다.",webglErrTipDriver:"그래픽 드라이버가 올바르게 설치되어 OpenGL / WebGL2를 지원하는지 확인하세요.",webglErrTipWin:"Windows에서는 Edge WebView2 GPU 하드웨어 가속이 활성화되어 있는지 확인하세요.",webglErrTipLinux:"Linux(WebKitGTK)에서는 EGL / Mesa 드라이버 또는 GPU 샌드박스 설정을 확인하세요.",webglErrTipMac:"macOS에서는 시스템 그래픽 가속 및 WKWebView 상태를 확인하세요.",simDisclaimer:"Simulation depends heavily on parameters & filament optics; for reference only.",tabMaterial:"Material",tabLighting:"Lighting",tabSurface:"Surface",tabView:"View",matGroupPla:"PLA Series",matGroupEngineering:"General & Engineering",matGroupComposite:"Composite & Specialty",mat_abs:"ABS",mat_asa:"ASA",mat_tpu:"TPU 95A",mat_pa_nylon:"PA Nylon",mat_pc:"PC",mat_cf_filled:"CF-Filled",mat_wood_pla:"Wood PLA",advancedOpticsSummary:"Advanced Optical Coupling",viewingHint:"Locks FOV and camera distance to match true physical viewing scale on your monitor.",vcTop:"Top",vcBottom:"Bottom",vcFront:"Front",vcBack:"Back",vcLeft:"Left",vcRight:"Right",vcIsoTitle:"Isometric / Reset view",modalModeView:"View Mode",modalModeCompare:"Split Compare",zoomFit:"Fit",zoomOriginal:"1:1",zoomInTitle:"Zoom in (+)",zoomOutTitle:"Zoom out (−)",comparePanHint:"Scroll to zoom · Drag divider to compare · Right-drag or Space+Drag to pan",cavityBounceStrength:"Cavity inter-reflection",tdCouplingScale:"TD/h optical coupling",exposure:"Exposure"},de:{pageTitle:"GRender — Fotorealistischer 3D-Druck G-code Licht- & Sehdistanz-Simulator",currentModelTitle:"Aktuelles Modell",generatingSample:"Beispielmodell wird erstellt...",noModel:"Kein G-code-Modell",loadingGcode:"G-code wird geladen...",hidePanel:"Panel ausblenden",showPanel:"Panel einblenden",sampleModel:"Beispielmodell",openGcode:".gcode öffnen",resetView:"Ansicht zurücksetzen",layersSuffix:"{count} Schichten",secStructure:"Modell- & Strukturfilter",showAllStructures:"Alle Strukturen anzeigen (Infill & Stützen)",showAllStructuresHint:"Internes Infill, Reinigungsturm und innere Stützen werden standardmäßig für hohe Bildraten ausgeblendet.",secMaterial:"Filament-PBR-Material",mat_pla:"Standard-PLA",mat_matte_pla:"Mattes PLA",mat_silk_pla:"Seiden-PLA",mat_petg:"PETG",mat_translucent_pla:"Transluzentes PLA",tdTitle:"Farbabhängige Transmission (TD)",tdModeOff:"Opak (0.0)",tdModeNormal:"Material Default",tdModeTranslucent:"High TD 2×",tdModeCustom:"Benutzerdefiniert",tdBtnOff:"TD Aus",tdBtnNormal:"Default",tdBtnTranslucent:"High TD 2×",tdFineTuneSummary:"TD-Feinabstimmung pro Filament (mm)",tdHint:"Weist physikalische TD nach Luminanz zu inkl. Albedo-Begrenzung, Dual-Pass-Innenwandtransmission und 3×3-Neigungsstreuung.",tdOffSummary:"TD Aus",secDefects:"Physikalische Mikro-Oberfläche",microJitter:"Schicht-Mikrojitter (±0.008mm)",zSeam:"Z-Naht Start-/Stopp-Mikromarken",gtaoOnRender:"GTAO-Fugenschatten beim Rendern",flowGloss:"Flussabhängiger Glanz",grooveAo:"Schichtfugen-Mikro-AO",secHdri:"HDR-Umgebungsbeleuchtung",hdri_studio:"Studio-Softbox",hdri_daylight:"Tageslicht",hdri_warm:"Warmes Innenlicht",hdriRotation:"HDR-Drehung",showHdriBg:"Unscharfen HDR-Hintergrund zeigen",liveRealisticPreview:"Echtzeit-Lichtvorschau (HDR + Schatten)",hdriFallbackWarn:"HDR konnte nicht geladen werden; Rückfall auf RoomEnvironment-Beleuchtung.",roomEnvFallbackTag:" (RoomEnvironment-Fallback)",secKeyLight:"Schräges Hauptlicht & Schichtschatten",keyLightAzimuth:"Azimut des Hauptlichts",keyLightElevation:"Höhenwinkel (flach betont Schichtlinien)",secViewing:"Physikalischer Betrachtungsabstand",view_free:"Freie Ansicht",screenPpi:"Bildschirm-PPI",renderCta:"Bild rendern (2× Supersampling)",renderingCta:"2× Supersampling wird gerendert...",renderHint:"Rendert ein 2× supersampled Vergleichsbild mit physikalischem Licht und Sehdistanz ohne Moiré und ermöglicht PNG-Export.",hudDimensions:"Größe (mm)",hudSegments:"Extrusionsseg.",hudTriangles:"Dreiecke",hudParseBuild:"Parse / Bau",hudViewFov:"Abstand / FOV",hudFreeView:"Frei (~{dist}mm) / {fov}°",hudPresetView:"{preset} / FOV {fov}° ({coverage}% Höhe)",loadingParsing:"G-code wird geparst...",loadingReadingGcode:"Geslicter G-code wird gelesen...",loadingReceivingPct:"G-code wird empfangen ({pct}%)...",loadingReceivingMb:"G-code wird empfangen ({mb} MB)...",loadingParsingFile:"{file} wird im Hintergrund geparst...",loadingGeneratingSample:"Mehrfarbiges Beispiel wird erstellt...",loadingReadingFile:"{file} wird gelesen...",loadingRendering:"HDR-Umgebung wird geladen und 2× gerendert...",errParseFailed:"G-code-Analyse fehlgeschlagen: {error}",errWorkerFailed:"Fehler im G-code-Parser-Worker",errLoadFailed:"G-code konnte nicht geladen werden: {error}",errRenderFailed:"Rendering fehlgeschlagen: {error}",emptyTitle:"Kein G-code-Modell",emptySubtitle:"Kein G-code geladen. Slicen und „An Render senden“ klicken oder .gcode-Datei hier ablegen.",dropTitle:".gcode-Datei hier ablegen",dropSubtitle:"Unterstützt mehrfarbigen G-code von OrcaSlicer / Bambu Studio / PrusaSlicer",modalTitle:"Licht- & Sehdistanz-Rendervergleich",pureResultBtn:"Nur Ergebnis",splitCompareBtn:"Geteilter Vergleich",exportPngBtn:"PNG exportieren",closeBtn:"Schließen",altBeforeView:"Interaktive Basisansicht",altAfterView:"Fotorealistisches 2×-Bild",badgeBefore:"Interaktive Ansicht",badgeAfter:"Realistisch 2× Supersampling",modalViewFree:"Freie Ansicht (~{dist}mm)",modalViewPreset:"{preset} · PPI {ppi} · FOV {fov}°",modalRenderStats:"Intern {ssW}×{ssH} → Ausgabe {w}×{h} ({ms} ms)",webglErrTitle:"WebGL2-Rendering-Kontext konnte nicht initialisiert werden",webglErrDesc:"GRender benötigt WebGL2-Hardwarebeschleunigung, aber die Host-Umgebung konnte keinen WebGL2-Kontext erstellen.",webglErrDetail:"Details: {reason}",webglErrNoContext:"Browser oder WebView konnte keinen WebGL2-Kontext erstellen.",webglErrTipDriver:"Prüfen Sie, ob Grafiktreiber installiert sind und OpenGL / WebGL2 unterstützen.",webglErrTipWin:"Prüfen Sie unter Windows die GPU-Hardwarebeschleunigung von Edge WebView2.",webglErrTipLinux:"Prüfen Sie unter Linux (WebKitGTK) EGL / Mesa-Treiber oder GPU-Sandbox-Einstellungen.",webglErrTipMac:"Prüfen Sie unter macOS die System-Grafikbeschleunigung und WKWebView.",simDisclaimer:"Simulation depends heavily on parameters & filament optics; for reference only.",tabMaterial:"Material",tabLighting:"Lighting",tabSurface:"Surface",tabView:"View",matGroupPla:"PLA Series",matGroupEngineering:"General & Engineering",matGroupComposite:"Composite & Specialty",mat_abs:"ABS",mat_asa:"ASA",mat_tpu:"TPU 95A",mat_pa_nylon:"PA Nylon",mat_pc:"PC",mat_cf_filled:"CF-Filled",mat_wood_pla:"Wood PLA",advancedOpticsSummary:"Advanced Optical Coupling",viewingHint:"Locks FOV and camera distance to match true physical viewing scale on your monitor.",vcTop:"Top",vcBottom:"Bottom",vcFront:"Front",vcBack:"Back",vcLeft:"Left",vcRight:"Right",vcIsoTitle:"Isometric / Reset view",modalModeView:"View Mode",modalModeCompare:"Split Compare",zoomFit:"Fit",zoomOriginal:"1:1",zoomInTitle:"Zoom in (+)",zoomOutTitle:"Zoom out (−)",comparePanHint:"Scroll to zoom · Drag divider to compare · Right-drag or Space+Drag to pan",cavityBounceStrength:"Cavity inter-reflection",tdCouplingScale:"TD/h optical coupling",exposure:"Exposure"},fr:{pageTitle:"GRender — Simulateur réaliste d’éclairage et de distance G-code",currentModelTitle:"Modèle actuel",generatingSample:"Génération du modèle exemple...",noModel:"Aucun modèle G-code",loadingGcode:"Chargement du G-code...",hidePanel:"Masquer le panneau",showPanel:"Afficher le panneau",sampleModel:"Modèle exemple",openGcode:"Ouvrir .gcode",resetView:"Réinitialiser la vue",layersSuffix:"{count} couches",secStructure:"Filtrage du modèle et des structures",showAllStructures:"Afficher toutes les structures (remplissage & supports)",showAllStructuresHint:"Le remplissage interne, la tour de purge et les supports internes sont masqués par défaut pour garder une fluidité élevée.",secMaterial:"Matériau PBR du filament",mat_pla:"PLA standard",mat_matte_pla:"PLA mat",mat_silk_pla:"PLA soie",mat_petg:"PETG",mat_translucent_pla:"PLA translucide",tdTitle:"Transmission par couleur (TD)",tdModeOff:"Opaque (0.0)",tdModeNormal:"Material Default",tdModeTranslucent:"High TD 2×",tdModeCustom:"Personnalisé",tdBtnOff:"TD Désactivé",tdBtnNormal:"Default",tdBtnTranslucent:"High TD 2×",tdFineTuneSummary:"Réglage fin TD par filament (mm)",tdHint:"Attribue la TD physique selon la luminance avec écrêtage d’albédo, transmission double-passe et diffusion de pente 3×3.",tdOffSummary:"TD Désactivé",secDefects:"Défauts physiques et micro-surface",microJitter:"Micro-gigue inter-couches (±0.008mm)",zSeam:"Micro-marques de jointure Z",gtaoOnRender:"Ombres de creux GTAO au rendu",flowGloss:"Variation de brillance selon le débit",grooveAo:"Micro-AO des sillons de couche",secHdri:"Éclairage d’environnement HDR",hdri_studio:"Studio doux",hdri_daylight:"Lumière du jour",hdri_warm:"Intérieur chaud",hdriRotation:"Rotation HDR",showHdriBg:"Afficher l’arrière-plan HDR flouté",liveRealisticPreview:"Aperçu réaliste temps réel (HDR + Ombres)",hdriFallbackWarn:"Échec du chargement HDR ; bascule automatique vers RoomEnvironment.",roomEnvFallbackTag:" (Repli RoomEnvironment)",secKeyLight:"Lumière clé oblique et ombres de couches",keyLightAzimuth:"Azimut de la lumière clé",keyLightElevation:"Élévation (angle bas révèle les couches)",secViewing:"Distance d’observation physique",view_free:"Vue libre",screenPpi:"PPI écran",renderCta:"Rendu haute qualité (2×)",renderingCta:"Rendu 2× en cours...",renderHint:"Effectue un rendu hors-écran suréchantillonné 2× sous éclairage physique et distance réelle, sans moiré, exportable en PNG.",hudDimensions:"Dimensions (mm)",hudSegments:"Segments",hudTriangles:"Triangles",hudParseBuild:"Analyse / Constr.",hudViewFov:"Dist. / FOV",hudFreeView:"Libre (~{dist}mm) / {fov}°",hudPresetView:"{preset} / FOV {fov}° ({coverage}%)",loadingParsing:"Analyse du G-code...",loadingReadingGcode:"Lecture du G-code tranché...",loadingReceivingPct:"Réception du G-code ({pct}%)...",loadingReceivingMb:"Réception du G-code ({mb} Mo)...",loadingParsingFile:"Analyse en arrière-plan de {file}...",loadingGeneratingSample:"Génération et analyse de l’exemple...",loadingReadingFile:"Lecture de {file}...",loadingRendering:"Chargement HDR et rendu suréchantillonné 2×...",errParseFailed:"Échec de l’analyse G-code : {error}",errWorkerFailed:"Erreur du thread d’analyse G-code",errLoadFailed:"Échec du chargement G-code : {error}",errRenderFailed:"Échec du rendu : {error}",emptyTitle:"Aucun modèle G-code",emptySubtitle:"Tranchez un modèle puis cliquez sur « Envoyer au rendu » ou déposez un fichier .gcode ici.",dropTitle:"Déposez le fichier .gcode ici",dropSubtitle:"Compatible G-code multicouleur OrcaSlicer / Bambu Studio / PrusaSlicer",modalTitle:"Comparaison éclairage réaliste & distance réelle",pureResultBtn:"Résultat seul",splitCompareBtn:"Comparaison scindée",exportPngBtn:"Exporter PNG",closeBtn:"Fermer",altBeforeView:"Vue interactive initiale",altAfterView:"Rendu réaliste 2×",badgeBefore:"Vue interactive",badgeAfter:"Réaliste 2× suréchantillonné",modalViewFree:"Vue libre (~{dist}mm)",modalViewPreset:"{preset} · PPI {ppi} · FOV {fov}°",modalRenderStats:"Interne {ssW}×{ssH} → Sortie {w}×{h} ({ms} ms)",webglErrTitle:"Impossible d’initialiser le contexte WebGL2",webglErrDesc:"GRender nécessite l’accélération matérielle WebGL2, mais l’environnement hôte n’a pas pu créer de contexte WebGL2.",webglErrDetail:"Détails : {reason}",webglErrNoContext:"Le navigateur ou la WebView intégrée n’a pas pu créer de contexte WebGL2.",webglErrTipDriver:"Vérifiez que les pilotes graphiques sont installés et compatibles OpenGL / WebGL2.",webglErrTipWin:"Sous Windows, vérifiez que l’accélération GPU d’Edge WebView2 est activée.",webglErrTipLinux:"Sous Linux (WebKitGTK), vérifiez les pilotes EGL / Mesa ou le bac à sable GPU.",webglErrTipMac:"Sous macOS, vérifiez l’accélération graphique système et l’état de WKWebView.",simDisclaimer:"Simulation depends heavily on parameters & filament optics; for reference only.",tabMaterial:"Material",tabLighting:"Lighting",tabSurface:"Surface",tabView:"View",matGroupPla:"PLA Series",matGroupEngineering:"General & Engineering",matGroupComposite:"Composite & Specialty",mat_abs:"ABS",mat_asa:"ASA",mat_tpu:"TPU 95A",mat_pa_nylon:"PA Nylon",mat_pc:"PC",mat_cf_filled:"CF-Filled",mat_wood_pla:"Wood PLA",advancedOpticsSummary:"Advanced Optical Coupling",viewingHint:"Locks FOV and camera distance to match true physical viewing scale on your monitor.",vcTop:"Top",vcBottom:"Bottom",vcFront:"Front",vcBack:"Back",vcLeft:"Left",vcRight:"Right",vcIsoTitle:"Isometric / Reset view",modalModeView:"View Mode",modalModeCompare:"Split Compare",zoomFit:"Fit",zoomOriginal:"1:1",zoomInTitle:"Zoom in (+)",zoomOutTitle:"Zoom out (−)",comparePanHint:"Scroll to zoom · Drag divider to compare · Right-drag or Space+Drag to pan",cavityBounceStrength:"Cavity inter-reflection",tdCouplingScale:"TD/h optical coupling",exposure:"Exposure"},es:{pageTitle:"GRender — Simulador fotorrealista de iluminación y distancia G-code",currentModelTitle:"Modelo actual",generatingSample:"Generando modelo de ejemplo...",noModel:"Sin modelo G-code",loadingGcode:"Cargando G-code...",hidePanel:"Ocultar panel",showPanel:"Mostrar panel",sampleModel:"Modelo ejemplo",openGcode:"Abrir .gcode",resetView:"Restablecer vista",layersSuffix:"{count} capas",secStructure:"Filtro de modelo y estructuras",showAllStructures:"Mostrar todas las estructuras (relleno y soportes)",showAllStructuresHint:"El relleno interno, la torre de purga y los soportes internos se ocultan por defecto para mantener altos FPS.",secMaterial:"Material PBR del filamento",mat_pla:"PLA estándar",mat_matte_pla:"PLA mate",mat_silk_pla:"PLA seda",mat_petg:"PETG",mat_translucent_pla:"PLA translúcido",tdTitle:"Transmisión por color (TD)",tdModeOff:"Opaco (0.0)",tdModeNormal:"Material Default",tdModeTranslucent:"High TD 2×",tdModeCustom:"Personalizado",tdBtnOff:"TD Desactivado",tdBtnNormal:"Default",tdBtnTranslucent:"High TD 2×",tdFineTuneSummary:"Ajuste fino de TD por filamento (mm)",tdHint:"Asigna TD físico según luminancia con límite de albedo, transmisión interna de doble paso y dispersión 3×3.",tdOffSummary:"TD Desactivado",secDefects:"Defectos físicos y microsuperficie",microJitter:"Microvibración entre capas (±0.008mm)",zSeam:"Micromarcas de costura Z",gtaoOnRender:"Sombras de grieta GTAO al renderizar",flowGloss:"Variación de brillo por flujo",grooveAo:"Micro-AO de surco entre capas",secHdri:"Iluminación ambiental HDR",hdri_studio:"Estudio suave",hdri_daylight:"Luz natural",hdri_warm:"Interior cálido",hdriRotation:"Rotación HDR",showHdriBg:"Mostrar fondo HDR difuminado",liveRealisticPreview:"Vista realista en vivo (HDR + Sombras)",hdriFallbackWarn:"Error al cargar HDR; se usó RoomEnvironment como respaldo.",roomEnvFallbackTag:" (Respaldo RoomEnvironment)",secKeyLight:"Luz principal oblicua y sombras de capa",keyLightAzimuth:"Azimut de luz principal",keyLightElevation:"Elevación (ángulo bajo resalta capas)",secViewing:"Distancia física de visualización",view_free:"Vista libre",screenPpi:"PPI pantalla",renderCta:"Renderizar imagen (2×)",renderingCta:"Renderizando 2× supermuestreo...",renderHint:"Genera una comparativa 2× supermuestreada con luz física y distancia real, reduciendo moiré y permitiendo exportar PNG.",hudDimensions:"Tamaño (mm)",hudSegments:"Segmentos",hudTriangles:"Triángulos",hudParseBuild:"Análisis / Constr.",hudViewFov:"Dist. / FOV",hudFreeView:"Libre (~{dist}mm) / {fov}°",hudPresetView:"{preset} / FOV {fov}° ({coverage}%)",loadingParsing:"Analizando G-code...",loadingReadingGcode:"Leyendo G-code laminado...",loadingReceivingPct:"Recibiendo G-code ({pct}%)...",loadingReceivingMb:"Recibiendo G-code ({mb} MB)...",loadingParsingFile:"Analizando {file} en segundo plano...",loadingGeneratingSample:"Generando y analizando ejemplo multicolor...",loadingReadingFile:"Leyendo {file}...",loadingRendering:"Cargando entorno HDR y renderizando 2×...",errParseFailed:"Error al analizar G-code: {error}",errWorkerFailed:"Error en el trabajador de análisis G-code",errLoadFailed:"Error al cargar G-code: {error}",errRenderFailed:"Error de renderizado: {error}",emptyTitle:"Sin modelo G-code",emptySubtitle:"Lamina un modelo y pulsa «Enviar a renderizar» o arrastra un archivo .gcode aquí.",dropTitle:"Suelta el archivo .gcode aquí",dropSubtitle:"Compatible con G-code multicolor de OrcaSlicer / Bambu Studio / PrusaSlicer",modalTitle:"Comparativa de iluminación realista y distancia física",pureResultBtn:"Solo resultado",splitCompareBtn:"Comparar",exportPngBtn:"Exportar PNG",closeBtn:"Cerrar",altBeforeView:"Vista interactiva original",altAfterView:"Renderizado realista 2×",badgeBefore:"Vista interactiva",badgeAfter:"Realista 2× supermuestreado",modalViewFree:"Vista libre (~{dist}mm)",modalViewPreset:"{preset} · PPI {ppi} · FOV {fov}°",modalRenderStats:"Interno {ssW}×{ssH} → Salida {w}×{h} ({ms} ms)",webglErrTitle:"No se pudo inicializar el contexto WebGL2",webglErrDesc:"GRender requiere aceleración por hardware WebGL2, pero el entorno actual no pudo crear el contexto WebGL2.",webglErrDetail:"Detalles: {reason}",webglErrNoContext:"El navegador o WebView integrado no pudo crear un contexto WebGL2.",webglErrTipDriver:"Verifica que los controladores gráficos estén instalados y soporten OpenGL / WebGL2.",webglErrTipWin:"En Windows, comprueba que Edge WebView2 tenga habilitada la aceleración GPU.",webglErrTipLinux:"En Linux (WebKitGTK), revisa los controladores EGL / Mesa o el sandbox GPU.",webglErrTipMac:"En macOS, verifica la aceleración gráfica del sistema y WKWebView.",simDisclaimer:"Simulation depends heavily on parameters & filament optics; for reference only.",tabMaterial:"Material",tabLighting:"Lighting",tabSurface:"Surface",tabView:"View",matGroupPla:"PLA Series",matGroupEngineering:"General & Engineering",matGroupComposite:"Composite & Specialty",mat_abs:"ABS",mat_asa:"ASA",mat_tpu:"TPU 95A",mat_pa_nylon:"PA Nylon",mat_pc:"PC",mat_cf_filled:"CF-Filled",mat_wood_pla:"Wood PLA",advancedOpticsSummary:"Advanced Optical Coupling",viewingHint:"Locks FOV and camera distance to match true physical viewing scale on your monitor.",vcTop:"Top",vcBottom:"Bottom",vcFront:"Front",vcBack:"Back",vcLeft:"Left",vcRight:"Right",vcIsoTitle:"Isometric / Reset view",modalModeView:"View Mode",modalModeCompare:"Split Compare",zoomFit:"Fit",zoomOriginal:"1:1",zoomInTitle:"Zoom in (+)",zoomOutTitle:"Zoom out (−)",comparePanHint:"Scroll to zoom · Drag divider to compare · Right-drag or Space+Drag to pan",cavityBounceStrength:"Cavity inter-reflection",tdCouplingScale:"TD/h optical coupling",exposure:"Exposure"},it:{pageTitle:"GRender — Simulatore fotorealistico di illuminazione e distanza G-code",currentModelTitle:"Modello attuale",generatingSample:"Generazione modello di esempio...",noModel:"Nessun modello G-code",loadingGcode:"Caricamento G-code...",hidePanel:"Nascondi pannello",showPanel:"Mostra pannello",sampleModel:"Modello esempio",openGcode:"Apri .gcode",resetView:"Reimposta vista",layersSuffix:"{count} layer",secStructure:"Filtro modello e strutture",showAllStructures:"Mostra tutte le strutture (riempimento e supporti)",showAllStructuresHint:"Riempimento interno, torre di spurgo e supporti interni sono esclusi di default per mantenere alto il framerate.",secMaterial:"Materiale PBR filamento",mat_pla:"PLA standard",mat_matte_pla:"PLA opaco",mat_silk_pla:"PLA seta",mat_petg:"PETG",mat_translucent_pla:"PLA traslucido",tdTitle:"Trasmissione per colore (TD)",tdModeOff:"Opaco (0.0)",tdModeNormal:"Material Default",tdModeTranslucent:"High TD 2×",tdModeCustom:"Personalizzato",tdBtnOff:"TD Off",tdBtnNormal:"Default",tdBtnTranslucent:"High TD 2×",tdFineTuneSummary:"Regolazione fine TD per filamento (mm)",tdHint:"Assegna TD fisico per luminanza con clamp dell’albedo, trasmissione interna a doppio passaggio e scattering 3×3.",tdOffSummary:"TD Off",secDefects:"Difetti fisici e micro-superficie",microJitter:"Micro-jitter tra layer (±0.008mm)",zSeam:"Micro-segni cucitura Z-Seam",gtaoOnRender:"Ombre fessura GTAO in rendering",flowGloss:"Variazione lucentezza da flusso",grooveAo:"Micro-AO solchi tra layer",secHdri:"Illuminazione ambientale HDR",hdri_studio:"Studio morbido",hdri_daylight:"Luce naturale",hdri_warm:"Interno caldo",hdriRotation:"Rotazione HDR",showHdriBg:"Mostra sfondo HDR sfocato",liveRealisticPreview:"Anteprima realistica live (HDR + Ombre)",hdriFallbackWarn:"Caricamento HDR fallito; fallback automatico a RoomEnvironment.",roomEnvFallbackTag:" (Fallback RoomEnvironment)",secKeyLight:"Luce principale obliqua e ombre layer",keyLightAzimuth:"Azimut luce principale",keyLightElevation:"Elevazione (bassa evidenzia i layer)",secViewing:"Distanza fisica di osservazione",view_free:"Vista libera",screenPpi:"PPI schermo",renderCta:"Renderizza immagine (2× SSAA)",renderingCta:"Rendering 2× in corso...",renderHint:"Esegue un rendering off-screen 2× con illuminazione fisica e distanza reale, riducendo il moiré con esportazione PNG.",hudDimensions:"Dimensioni (mm)",hudSegments:"Segmenti",hudTriangles:"Triangoli",hudParseBuild:"Analisi / Costr.",hudViewFov:"Dist. / FOV",hudFreeView:"Libera (~{dist}mm) / {fov}°",hudPresetView:"{preset} / FOV {fov}° ({coverage}%)",loadingParsing:"Analisi G-code...",loadingReadingGcode:"Lettura G-code generato...",loadingReceivingPct:"Ricezione G-code ({pct}%)...",loadingReceivingMb:"Ricezione G-code ({mb} MB)...",loadingParsingFile:"Analisi in background di {file}...",loadingGeneratingSample:"Generazione e analisi esempio multicolore...",loadingReadingFile:"Lettura {file}...",loadingRendering:"Caricamento HDR e rendering 2×...",errParseFailed:"Analisi G-code fallita: {error}",errWorkerFailed:"Errore nel worker di analisi G-code",errLoadFailed:"Caricamento G-code fallito: {error}",errRenderFailed:"Rendering fallito: {error}",emptyTitle:"Nessun modello G-code",emptySubtitle:"Esegui lo slicing e clicca «Invia al render» oppure trascina qui un file .gcode.",dropTitle:"Rilascia qui il file .gcode",dropSubtitle:"Supporta G-code multicolore OrcaSlicer / Bambu Studio / PrusaSlicer",modalTitle:"Confronto illuminazione realistica e distanza fisica",pureResultBtn:"Solo risultato",splitCompareBtn:"Confronto diviso",exportPngBtn:"Esporta PNG",closeBtn:"Chiudi",altBeforeView:"Vista interattiva originale",altAfterView:"Rendering realistico 2×",badgeBefore:"Vista interattiva",badgeAfter:"Realistico 2× supersampled",modalViewFree:"Vista libera (~{dist}mm)",modalViewPreset:"{preset} · PPI {ppi} · FOV {fov}°",modalRenderStats:"Interno {ssW}×{ssH} → Output {w}×{h} ({ms} ms)",webglErrTitle:"Impossibile inizializzare il contesto WebGL2",webglErrDesc:"GRender richiede accelerazione hardware WebGL2, ma l’ambiente host non è riuscito a creare un contesto WebGL2.",webglErrDetail:"Dettagli: {reason}",webglErrNoContext:"Il browser o WebView integrato non ha creato un contesto WebGL2.",webglErrTipDriver:"Verifica che i driver grafici siano installati e supportino OpenGL / WebGL2.",webglErrTipWin:"Su Windows, verifica che l’accelerazione GPU di Edge WebView2 sia attiva.",webglErrTipLinux:"Su Linux (WebKitGTK), controlla i driver EGL / Mesa o la sandbox GPU.",webglErrTipMac:"Su macOS, controlla l’accelerazione grafica di sistema e WKWebView.",simDisclaimer:"Simulation depends heavily on parameters & filament optics; for reference only.",tabMaterial:"Material",tabLighting:"Lighting",tabSurface:"Surface",tabView:"View",matGroupPla:"PLA Series",matGroupEngineering:"General & Engineering",matGroupComposite:"Composite & Specialty",mat_abs:"ABS",mat_asa:"ASA",mat_tpu:"TPU 95A",mat_pa_nylon:"PA Nylon",mat_pc:"PC",mat_cf_filled:"CF-Filled",mat_wood_pla:"Wood PLA",advancedOpticsSummary:"Advanced Optical Coupling",viewingHint:"Locks FOV and camera distance to match true physical viewing scale on your monitor.",vcTop:"Top",vcBottom:"Bottom",vcFront:"Front",vcBack:"Back",vcLeft:"Left",vcRight:"Right",vcIsoTitle:"Isometric / Reset view",modalModeView:"View Mode",modalModeCompare:"Split Compare",zoomFit:"Fit",zoomOriginal:"1:1",zoomInTitle:"Zoom in (+)",zoomOutTitle:"Zoom out (−)",comparePanHint:"Scroll to zoom · Drag divider to compare · Right-drag or Space+Drag to pan",cavityBounceStrength:"Cavity inter-reflection",tdCouplingScale:"TD/h optical coupling",exposure:"Exposure"},pt_BR:{pageTitle:"GRender — Simulador fotorrealista de iluminação e distância G-code",currentModelTitle:"Modelo atual",generatingSample:"Gerando modelo de exemplo...",noModel:"Nenhum modelo G-code",loadingGcode:"Carregando G-code...",hidePanel:"Ocultar painel",showPanel:"Mostrar painel",sampleModel:"Modelo exemplo",openGcode:"Abrir .gcode",resetView:"Redefinir visão",layersSuffix:"{count} camadas",secStructure:"Filtro de modelo e estruturas",showAllStructures:"Mostrar todas as estruturas (preenchimento e suportes)",showAllStructuresHint:"Preenchimento interno, torre de purga e suportes internos são ocultados por padrão para manter alto FPS.",secMaterial:"Material PBR do filamento",mat_pla:"PLA padrão",mat_matte_pla:"PLA fosco",mat_silk_pla:"PLA seda",mat_petg:"PETG",mat_translucent_pla:"PLA translúcido",tdTitle:"Transmissão por cor (TD)",tdModeOff:"Opaco (0.0)",tdModeNormal:"Material Default",tdModeTranslucent:"High TD 2×",tdModeCustom:"Personalizado",tdBtnOff:"TD Desligado",tdBtnNormal:"Default",tdBtnTranslucent:"High TD 2×",tdFineTuneSummary:"Ajuste fino de TD por filamento (mm)",tdHint:"Atribui TD físico por luminância com limitação de albedo, transmissão interna dupla e espalhamento 3×3.",tdOffSummary:"TD Desligado",secDefects:"Defeitos físicos e microsuperfície",microJitter:"Microtremor entre camadas (±0.008mm)",zSeam:"Micromarcas de costura Z",gtaoOnRender:"Sombras GTAO nas frestas ao renderizar",flowGloss:"Variação de brilho por fluxo",grooveAo:"Micro-AO dos sulcos de camada",secHdri:"Iluminação ambiente HDR",hdri_studio:"Estúdio suave",hdri_daylight:"Luz natural",hdri_warm:"Interior quente",hdriRotation:"Rotação HDR",showHdriBg:"Mostrar fundo HDR desfocado",liveRealisticPreview:"Prévia realista ao vivo (HDR + Sombras)",hdriFallbackWarn:"Falha ao carregar HDR; alternado automaticamente para RoomEnvironment.",roomEnvFallbackTag:" (Fallback RoomEnvironment)",secKeyLight:"Luz principal oblíqua e sombras de camada",keyLightAzimuth:"Azimute da luz principal",keyLightElevation:"Elevação (ângulo baixo realça camadas)",secViewing:"Distância física de visualização",view_free:"Visão livre",screenPpi:"PPI da tela",renderCta:"Renderizar imagem (2× SSAA)",renderingCta:"Renderizando 2× superamostragem...",renderHint:"Renderiza comparação 2× off-screen sob iluminação física e distância real, reduzindo moiré com exportação PNG.",hudDimensions:"Tamanho (mm)",hudSegments:"Segmentos",hudTriangles:"Triângulos",hudParseBuild:"Análise / Constr.",hudViewFov:"Dist. / FOV",hudFreeView:"Livre (~{dist}mm) / {fov}°",hudPresetView:"{preset} / FOV {fov}° ({coverage}%)",loadingParsing:"Analisando G-code...",loadingReadingGcode:"Lendo G-code fatiado...",loadingReceivingPct:"Recebendo G-code ({pct}%)...",loadingReceivingMb:"Recebendo G-code ({mb} MB)...",loadingParsingFile:"Analisando {file} em segundo plano...",loadingGeneratingSample:"Gerando e analisando exemplo multicolorido...",loadingReadingFile:"Lendo {file}...",loadingRendering:"Carregando ambiente HDR e renderizando 2×...",errParseFailed:"Falha ao analisar G-code: {error}",errWorkerFailed:"Erro no worker de análise G-code",errLoadFailed:"Falha ao carregar G-code: {error}",errRenderFailed:"Falha na renderização: {error}",emptyTitle:"Sem modelo G-code",emptySubtitle:'Fatie um modelo e clique em "Enviar para Render" ou arraste um arquivo .gcode aqui.',dropTitle:"Solte o arquivo .gcode aqui",dropSubtitle:"Compatível com G-code multicolorido OrcaSlicer / Bambu Studio / PrusaSlicer",modalTitle:"Comparação de iluminação realista e distância física",pureResultBtn:"Somente resultado",splitCompareBtn:"Comparar",exportPngBtn:"Exportar PNG",closeBtn:"Fechar",altBeforeView:"Visão interativa original",altAfterView:"Renderização realista 2×",badgeBefore:"Visão interativa",badgeAfter:"Realista 2× superamostrado",modalViewFree:"Visão livre (~{dist}mm)",modalViewPreset:"{preset} · PPI {ppi} · FOV {fov}°",modalRenderStats:"Interno {ssW}×{ssH} → Saída {w}×{h} ({ms} ms)",webglErrTitle:"Não foi possível inicializar o contexto WebGL2",webglErrDesc:"O GRender requer aceleração por hardware WebGL2, mas o ambiente atual não pôde criar o contexto WebGL2.",webglErrDetail:"Detalhes: {reason}",webglErrNoContext:"O navegador ou WebView integrado não conseguiu criar um contexto WebGL2.",webglErrTipDriver:"Verifique se os drivers de vídeo estão instalados e oferecem suporte a OpenGL / WebGL2.",webglErrTipWin:"No Windows, verifique se a aceleração por GPU do Edge WebView2 está ativada.",webglErrTipLinux:"No Linux (WebKitGTK), verifique os drivers EGL / Mesa ou as restrições de sandbox de GPU.",webglErrTipMac:"No macOS, verifique a aceleração gráfica do sistema e o status do WKWebView.",simDisclaimer:"Simulation depends heavily on parameters & filament optics; for reference only.",tabMaterial:"Material",tabLighting:"Lighting",tabSurface:"Surface",tabView:"View",matGroupPla:"PLA Series",matGroupEngineering:"General & Engineering",matGroupComposite:"Composite & Specialty",mat_abs:"ABS",mat_asa:"ASA",mat_tpu:"TPU 95A",mat_pa_nylon:"PA Nylon",mat_pc:"PC",mat_cf_filled:"CF-Filled",mat_wood_pla:"Wood PLA",advancedOpticsSummary:"Advanced Optical Coupling",viewingHint:"Locks FOV and camera distance to match true physical viewing scale on your monitor.",vcTop:"Top",vcBottom:"Bottom",vcFront:"Front",vcBack:"Back",vcLeft:"Left",vcRight:"Right",vcIsoTitle:"Isometric / Reset view",modalModeView:"View Mode",modalModeCompare:"Split Compare",zoomFit:"Fit",zoomOriginal:"1:1",zoomInTitle:"Zoom in (+)",zoomOutTitle:"Zoom out (−)",comparePanHint:"Scroll to zoom · Drag divider to compare · Right-drag or Space+Drag to pan",cavityBounceStrength:"Cavity inter-reflection",tdCouplingScale:"TD/h optical coupling",exposure:"Exposure"},ru:{pageTitle:"GRender — Фотореалистичный симулятор освещения и дистанции просмотра G-code",currentModelTitle:"Текущая модель",generatingSample:"Создание примера...",noModel:"Нет модели G-code",loadingGcode:"Загрузка G-code...",hidePanel:"Скрыть панель",showPanel:"Показать панель",sampleModel:"Пример модели",openGcode:"Открыть .gcode",resetView:"Сброс камеры",layersSuffix:"{count} сл.",secStructure:"Фильтр модели и структур",showAllStructures:"Показать все структуры (заполнение и поддержки)",showAllStructuresHint:"Внутреннее заполнение, башня очистки и внутренние поддержки скрыты по умолчанию для высокого FPS.",secMaterial:"PBR-материал пластика",mat_pla:"Обычный PLA",mat_matte_pla:"Матовый PLA",mat_silk_pla:"Шелковый PLA",mat_petg:"PETG",mat_translucent_pla:"Полупрозр. PLA",tdTitle:"Светопропускание (TD)",tdModeOff:"Непрозрачный (0.0)",tdModeNormal:"Material Default",tdModeTranslucent:"High TD 2×",tdModeCustom:"Пользовательский",tdBtnOff:"Выкл. TD",tdBtnNormal:"Default",tdBtnTranslucent:"High TD 2×",tdFineTuneSummary:"Тонкая настройка TD по цветам (мм)",tdHint:"Назначает физический TD по яркости с ограничением альбедо, двойным внутренним пропусканием и рассеянием 3×3.",tdOffSummary:"TD выкл.",secDefects:"Физические дефекты и микрорельеф",microJitter:"Микродрожание слоев (±0.008мм)",zSeam:"Микроследы начала/конца Z-шва",gtaoOnRender:"Тени щелей GTAO при рендере",flowGloss:"Глянец от скорости потока",grooveAo:"Микро-AO межслойных канавок",secHdri:"HDR-освещение окружения",hdri_studio:"Студийный мягкий",hdri_daylight:"Дневной свет",hdri_warm:"Теплый свет",hdriRotation:"Поворот HDR",showHdriBg:"Размытый HDR-фон",liveRealisticPreview:"Реалистичный предпросмотр (HDR + тени)",hdriFallbackWarn:"Не удалось загрузить HDR; применен резервный свет RoomEnvironment.",roomEnvFallbackTag:" (резерв RoomEnvironment)",secKeyLight:"Косой ключевой свет и тени слоев",keyLightAzimuth:"Азимут ключевого света",keyLightElevation:"Угол подъема (низкий выявляет слои)",secViewing:"Физическая дистанция просмотра",view_free:"Свободный вид",screenPpi:"PPI экрана",renderCta:"Рендер изображения (2× SSAA)",renderingCta:"Рендеринг 2× суперсэмплинг...",renderHint:"Выполняет 2× суперсэмплинг с физическим светом и дистанцией просмотра, устраняя муар с экспортом в PNG.",hudDimensions:"Размер (мм)",hudSegments:"Сегменты",hudTriangles:"Треугольники",hudParseBuild:"Разбор / Постр.",hudViewFov:"Дист. / FOV",hudFreeView:"Своб. (~{dist}мм) / {fov}°",hudPresetView:"{preset} / FOV {fov}° ({coverage}%)",loadingParsing:"Разбор G-code...",loadingReadingGcode:"Чтение нарезанного G-code...",loadingReceivingPct:"Получение G-code ({pct}%)...",loadingReceivingMb:"Получение G-code ({mb} МБ)...",loadingParsingFile:"Фоновый разбор {file}...",loadingGeneratingSample:"Создание и разбор цветного примера...",loadingReadingFile:"Чтение {file}...",loadingRendering:"Загрузка HDR и 2× рендеринг...",errParseFailed:"Ошибка разбора G-code: {error}",errWorkerFailed:"Ошибка потока разбора G-code",errLoadFailed:"Ошибка загрузки G-code: {error}",errRenderFailed:"Ошибка рендера: {error}",emptyTitle:"Нет модели G-code",emptySubtitle:"Нарежьте модель и нажмите «Отправить в рендер» или перетащите файл .gcode сюда.",dropTitle:"Перетащите файл .gcode сюда",dropSubtitle:"Поддержка многоцветного G-code OrcaSlicer / Bambu Studio / PrusaSlicer",modalTitle:"Сравнение реалистичного света и дистанции просмотра",pureResultBtn:"Только результат",splitCompareBtn:"Сравнение",exportPngBtn:"Экспорт PNG",closeBtn:"Закрыть",altBeforeView:"Исходный интерактивный вид",altAfterView:"Реалистичный 2× рендер",badgeBefore:"Обычный вид",badgeAfter:"Реалистичный 2× SSAA",modalViewFree:"Свободный вид (~{dist}мм)",modalViewPreset:"{preset} · PPI {ppi} · FOV {fov}°",modalRenderStats:"Внутр. {ssW}×{ssH} → Вывод {w}×{h} ({ms} мс)",webglErrTitle:"Не удалось инициализировать контекст WebGL2",webglErrDesc:"Для GRender требуется аппаратное ускорение WebGL2, но текущая среда не смогла создать контекст WebGL2.",webglErrDetail:"Подробности: {reason}",webglErrNoContext:"Браузер или встроенный WebView не смог создать контекст WebGL2.",webglErrTipDriver:"Проверьте установку видеодрайверов и поддержку OpenGL / WebGL2.",webglErrTipWin:"В Windows убедитесь, что включено GPU-ускорение Edge WebView2.",webglErrTipLinux:"В Linux (WebKitGTK) проверьте драйверы EGL / Mesa и настройки GPU-песочницы.",webglErrTipMac:"В macOS проверьте системное графическое ускорение и состояние WKWebView.",simDisclaimer:"Simulation depends heavily on parameters & filament optics; for reference only.",tabMaterial:"Material",tabLighting:"Lighting",tabSurface:"Surface",tabView:"View",matGroupPla:"PLA Series",matGroupEngineering:"General & Engineering",matGroupComposite:"Composite & Specialty",mat_abs:"ABS",mat_asa:"ASA",mat_tpu:"TPU 95A",mat_pa_nylon:"PA Nylon",mat_pc:"PC",mat_cf_filled:"CF-Filled",mat_wood_pla:"Wood PLA",advancedOpticsSummary:"Advanced Optical Coupling",viewingHint:"Locks FOV and camera distance to match true physical viewing scale on your monitor.",vcTop:"Top",vcBottom:"Bottom",vcFront:"Front",vcBack:"Back",vcLeft:"Left",vcRight:"Right",vcIsoTitle:"Isometric / Reset view",modalModeView:"View Mode",modalModeCompare:"Split Compare",zoomFit:"Fit",zoomOriginal:"1:1",zoomInTitle:"Zoom in (+)",zoomOutTitle:"Zoom out (−)",comparePanHint:"Scroll to zoom · Drag divider to compare · Right-drag or Space+Drag to pan",cavityBounceStrength:"Cavity inter-reflection",tdCouplingScale:"TD/h optical coupling",exposure:"Exposure"}},iv={ca:{pageTitle:"GRender — Simulador fotorealista d’il·luminació i distància G-code",currentModelTitle:"Model actual",generatingSample:"Generant model d’exemple...",noModel:"Cap model G-code",loadingGcode:"Carregant G-code...",hidePanel:"Amaga el tauler",showPanel:"Mostra el tauler",sampleModel:"Model d’exemple",openGcode:"Obre .gcode",resetView:"Restableix la vista",layersSuffix:"{count} capes",secStructure:"Filtre de model i estructures",showAllStructures:"Mostra totes les estructures (emplenament i suports)",showAllStructuresHint:"L’emplenament intern, la torre de purga i els suports interns s’oculten per defecte per mantenir FPS alts.",secMaterial:"Material PBR del filament",mat_pla:"PLA estàndard",mat_matte_pla:"PLA mat",mat_silk_pla:"PLA seda",mat_petg:"PETG",mat_translucent_pla:"PLA translúcid",tdTitle:"Transmissió per color (TD)",tdModeOff:"Opac (0.0)",tdModeNormal:"Material Default",tdModeTranslucent:"High TD 2×",tdModeCustom:"Personalitzat",tdBtnOff:"TD desactivat",tdBtnNormal:"Default",tdBtnTranslucent:"High TD 2×",tdFineTuneSummary:"Ajust fi de TD per filament (mm)",tdHint:"Assigna TD físic per luminància amb límit d’albedo, transmissió interna doble i dispersió 3×3.",tdOffSummary:"TD desactivat",secDefects:"Defectes físics i microsuperfície",microJitter:"Microvibració entre capes (±0.008mm)",zSeam:"Micromarques de costura Z",gtaoOnRender:"Ombres GTAO en renderitzar",flowGloss:"Variació de brillantor per flux",grooveAo:"Micro-AO de solcs de capa",secHdri:"Il·luminació ambiental HDR",hdri_studio:"Estudi suau",hdri_daylight:"Llum natural",hdri_warm:"Interior càlid",hdriRotation:"Rotació HDR",showHdriBg:"Mostra fons HDR difuminat",liveRealisticPreview:"Previsualització realista (HDR + Ombres)",hdriFallbackWarn:"No s’ha pogut carregar l’HDR; s’utilitza RoomEnvironment.",roomEnvFallbackTag:" (Alternativa RoomEnvironment)",secKeyLight:"Llum principal obliqua i ombres de capa",keyLightAzimuth:"Azimut de la llum principal",keyLightElevation:"Elevació (angle baix ressalta capes)",secViewing:"Distància física de visualització",view_free:"Vista lliure",screenPpi:"PPI de pantalla",renderCta:"Renderitza imatge (2× SSAA)",renderingCta:"Renderitzant 2×...",renderHint:"Genera una comparativa 2× amb llum física i distància real, reduint el moiré i exportant en PNG.",hudDimensions:"Mida (mm)",hudSegments:"Segments",hudTriangles:"Triangles",hudParseBuild:"Anàlisi / Constr.",hudViewFov:"Dist. / FOV",hudFreeView:"Lliure (~{dist}mm) / {fov}°",hudPresetView:"{preset} / FOV {fov}° ({coverage}%)",loadingParsing:"Analitzant G-code...",loadingReadingGcode:"Llegint G-code...",loadingReceivingPct:"Rebent G-code ({pct}%)...",loadingReceivingMb:"Rebent G-code ({mb} MB)...",loadingParsingFile:"Analitzant {file} en segon pla...",loadingGeneratingSample:"Generant exemple multicolor...",loadingReadingFile:"Llegint {file}...",loadingRendering:"Carregant HDR i renderitzant 2×...",errParseFailed:"Error en analitzar G-code: {error}",errWorkerFailed:"Error al worker d’anàlisi G-code",errLoadFailed:"Error en carregar G-code: {error}",errRenderFailed:"Error de renderització: {error}",emptyTitle:"Cap model G-code",emptySubtitle:"Feu el tall i feu clic a «Envia a renderització» o arrossegueu un fitxer .gcode aquí.",dropTitle:"Deixeu anar el fitxer .gcode aquí",dropSubtitle:"Compatible amb G-code multicolor OrcaSlicer / Bambu Studio / PrusaSlicer",modalTitle:"Comparativa d’il·luminació realista i distància",pureResultBtn:"Només resultat",splitCompareBtn:"Compara",exportPngBtn:"Exporta PNG",closeBtn:"Tanca",altBeforeView:"Vista interactiva original",altAfterView:"Renderització realista 2×",badgeBefore:"Vista interactiva",badgeAfter:"Realista 2× supermostrejat",modalViewFree:"Vista lliure (~{dist}mm)",modalViewPreset:"{preset} · PPI {ppi} · FOV {fov}°",modalRenderStats:"Intern {ssW}×{ssH} → Sortida {w}×{h} ({ms} ms)",webglErrTitle:"No s’ha pogut inicialitzar el context WebGL2",webglErrDesc:"GRender requereix acceleració per maquinari WebGL2, però l’entorn actual no ha pogut crear el context.",webglErrDetail:"Detalls: {reason}",webglErrNoContext:"El navegador o WebView integrat no ha pogut crear un context WebGL2.",webglErrTipDriver:"Comproveu que els controladors gràfics admetin OpenGL / WebGL2.",webglErrTipWin:"A Windows, verifiqueu l’acceleració GPU d’Edge WebView2.",webglErrTipLinux:"A Linux (WebKitGTK), reviseu els controladors EGL / Mesa o la sandbox GPU.",webglErrTipMac:"A macOS, comproveu l’acceleració gràfica i WKWebView.",simDisclaimer:"Simulation depends heavily on parameters & filament optics; for reference only.",tabMaterial:"Material",tabLighting:"Lighting",tabSurface:"Surface",tabView:"View",matGroupPla:"PLA Series",matGroupEngineering:"General & Engineering",matGroupComposite:"Composite & Specialty",mat_abs:"ABS",mat_asa:"ASA",mat_tpu:"TPU 95A",mat_pa_nylon:"PA Nylon",mat_pc:"PC",mat_cf_filled:"CF-Filled",mat_wood_pla:"Wood PLA",advancedOpticsSummary:"Advanced Optical Coupling",viewingHint:"Locks FOV and camera distance to match true physical viewing scale on your monitor.",vcTop:"Top",vcBottom:"Bottom",vcFront:"Front",vcBack:"Back",vcLeft:"Left",vcRight:"Right",vcIsoTitle:"Isometric / Reset view",modalModeView:"View Mode",modalModeCompare:"Split Compare",zoomFit:"Fit",zoomOriginal:"1:1",zoomInTitle:"Zoom in (+)",zoomOutTitle:"Zoom out (−)",comparePanHint:"Scroll to zoom · Drag divider to compare · Right-drag or Space+Drag to pan",cavityBounceStrength:"Cavity inter-reflection",tdCouplingScale:"TD/h optical coupling",exposure:"Exposure"},cs:{pageTitle:"GRender — Fotorealistický simulátor osvětlení a pozorovací vzdálenosti G-code",currentModelTitle:"Aktuální model",generatingSample:"Generování ukázkového modelu...",noModel:"Žádný model G-code",loadingGcode:"Načítání G-code...",hidePanel:"Skrýt panel",showPanel:"Zobrazit panel",sampleModel:"Ukázkový model",openGcode:"Otevřít .gcode",resetView:"Obnovit pohled",layersSuffix:"{count} vrstev",secStructure:"Filtr modelu a struktur",showAllStructures:"Zobrazit všechny struktury (výplň a podpěry)",showAllStructuresHint:"Vnitřní výplň, čistící věž a vnitřní podpěry jsou ve výchozím nastavení skryté pro vysoké FPS.",secMaterial:"PBR materiál filamentu",mat_pla:"Běžné PLA",mat_matte_pla:"Matné PLA",mat_silk_pla:"Hedvábné PLA",mat_petg:"PETG",mat_translucent_pla:"Průsvitné PLA",tdTitle:"Propustnost dle barvy (TD)",tdModeOff:"Neprůhledné (0.0)",tdModeNormal:"Material Default",tdModeTranslucent:"High TD 2×",tdModeCustom:"Vlastní",tdBtnOff:"TD vypnuto",tdBtnNormal:"Default",tdBtnTranslucent:"High TD 2×",tdFineTuneSummary:"Jemné doladění TD filamentu (mm)",tdHint:"Přiřazuje fyzikální TD dle jasu včetně omezení albeda, dvoucestné transmise a rozptylu 3×3.",tdOffSummary:"TD vypnuto",secDefects:"Fyzikální detaily a mikropovrch",microJitter:"Mikro-chvění vrstev (±0.008mm)",zSeam:"Mikrostopy Z-švu",gtaoOnRender:"GTAO stíny spár při renderu",flowGloss:"Lesk dle průtoku",grooveAo:"Mikro-AO drážek vrstev",secHdri:"HDR osvětlení prostředí",hdri_studio:"Ateliér měkké",hdri_daylight:"Denní světlo",hdri_warm:"Teplý interiér",hdriRotation:"Rotace HDR",showHdriBg:"Zobrazit rozmazané HDR pozadí",liveRealisticPreview:"Živý realistický náhled (HDR + stíny)",hdriFallbackWarn:"Načtení HDR selhalo; použito záložní osvětlení RoomEnvironment.",roomEnvFallbackTag:" (Záložní RoomEnvironment)",secKeyLight:"Šikmé hlavní světlo a stíny vrstev",keyLightAzimuth:"Azimut hlavního světla",keyLightElevation:"Elevace (nízký úhel zvýrazní vrstvy)",secViewing:"Fyzická pozorovací vzdálenost",view_free:"Volný pohled",screenPpi:"PPI obrazovky",renderCta:"Vykreslit obrázek (2× SSAA)",renderingCta:"Vykreslování 2×...",renderHint:"Vykreslí 2× převzorkovaný snímek s fyzikálním světlem a vzdáleností bez moaré s exportem do PNG.",hudDimensions:"Rozměry (mm)",hudSegments:"Segmenty",hudTriangles:"Trojúhelníky",hudParseBuild:"Analýza / Sest.",hudViewFov:"Vzdál. / FOV",hudFreeView:"Volný (~{dist}mm) / {fov}°",hudPresetView:"{preset} / FOV {fov}° ({coverage}%)",loadingParsing:"Analýza G-code...",loadingReadingGcode:"Čtení G-code...",loadingReceivingPct:"Příjem G-code ({pct}%)...",loadingReceivingMb:"Příjem G-code ({mb} MB)...",loadingParsingFile:"Analýza {file} na pozadí...",loadingGeneratingSample:"Generování vícebarevné ukázky...",loadingReadingFile:"Čtení {file}...",loadingRendering:"Načítání HDR a vykreslování 2×...",errParseFailed:"Analýza G-code selhala: {error}",errWorkerFailed:"Chyba vlákna pro analýzu G-code",errLoadFailed:"Načtení G-code selhalo: {error}",errRenderFailed:"Renderování selhalo: {error}",emptyTitle:"Žádný model G-code",emptySubtitle:"Nařežte model a klikněte na „Odeslat do renderu“ nebo sem přetáhněte soubor .gcode.",dropTitle:"Přetáhněte soubor .gcode sem",dropSubtitle:"Podporuje vícebarevný G-code z OrcaSlicer / Bambu Studio / PrusaSlicer",modalTitle:"Porovnání realistického osvětlení a vzdálenosti",pureResultBtn:"Pouze výsledek",splitCompareBtn:"Porovnat",exportPngBtn:"Exportovat PNG",closeBtn:"Zavřít",altBeforeView:"Původní interaktivní pohled",altAfterView:"Realistický 2× render",badgeBefore:"Interaktivní pohled",badgeAfter:"Realistický 2× SSAA",modalViewFree:"Volný pohled (~{dist}mm)",modalViewPreset:"{preset} · PPI {ppi} · FOV {fov}°",modalRenderStats:"Interně {ssW}×{ssH} → Výstup {w}×{h} ({ms} ms)",webglErrTitle:"Nelze inicializovat kontext WebGL2",webglErrDesc:"GRender vyžaduje hardwarovou akceleraci WebGL2, ale aktuální prostředí nemohlo vytvořit kontext WebGL2.",webglErrDetail:"Podrobnosti: {reason}",webglErrNoContext:"Prohlížeč nebo vestavěné WebView nevytvořilo kontext WebGL2.",webglErrTipDriver:"Zkontrolujte instalaci grafických ovladačů a podporu OpenGL / WebGL2.",webglErrTipWin:"Ve Windows ověřte GPU akceleraci Edge WebView2.",webglErrTipLinux:"V Linuxu (WebKitGTK) zkontrolujte ovladače EGL / Mesa nebo GPU sandbox.",webglErrTipMac:"V macOS zkontrolujte grafickou akceleraci a stav WKWebView.",simDisclaimer:"Simulation depends heavily on parameters & filament optics; for reference only.",tabMaterial:"Material",tabLighting:"Lighting",tabSurface:"Surface",tabView:"View",matGroupPla:"PLA Series",matGroupEngineering:"General & Engineering",matGroupComposite:"Composite & Specialty",mat_abs:"ABS",mat_asa:"ASA",mat_tpu:"TPU 95A",mat_pa_nylon:"PA Nylon",mat_pc:"PC",mat_cf_filled:"CF-Filled",mat_wood_pla:"Wood PLA",advancedOpticsSummary:"Advanced Optical Coupling",viewingHint:"Locks FOV and camera distance to match true physical viewing scale on your monitor.",vcTop:"Top",vcBottom:"Bottom",vcFront:"Front",vcBack:"Back",vcLeft:"Left",vcRight:"Right",vcIsoTitle:"Isometric / Reset view",modalModeView:"View Mode",modalModeCompare:"Split Compare",zoomFit:"Fit",zoomOriginal:"1:1",zoomInTitle:"Zoom in (+)",zoomOutTitle:"Zoom out (−)",comparePanHint:"Scroll to zoom · Drag divider to compare · Right-drag or Space+Drag to pan",cavityBounceStrength:"Cavity inter-reflection",tdCouplingScale:"TD/h optical coupling",exposure:"Exposure"},hu:{pageTitle:"GRender — Fotórealisztikus 3D nyomtatási G-code világítás- és távolságszimulátor",currentModelTitle:"Aktuális modell",generatingSample:"Mintamodell létrehozása...",noModel:"Nincs G-code modell",loadingGcode:"G-code betöltése...",hidePanel:"Panel elrejtése",showPanel:"Panel megjelenítése",sampleModel:"Mintamodell",openGcode:".gcode megnyitása",resetView:"Nézet visszaállítása",layersSuffix:"{count} réteg",secStructure:"Modell- és struktúraszűrő",showAllStructures:"Összes struktúra (kitöltés és támasz is)",showAllStructuresHint:"A belső kitöltés, tisztítótorony és belső támaszok alapból rejtve vannak a magas FPS érdekében.",secMaterial:"Filament PBR anyag",mat_pla:"Normál PLA",mat_matte_pla:"Matt PLA",mat_silk_pla:"Selyem PLA",mat_petg:"PETG",mat_translucent_pla:"Áttetsző PLA",tdTitle:"Színenkénti áttetszőség (TD)",tdModeOff:"Átlátszatlan (0.0)",tdModeNormal:"Material Default",tdModeTranslucent:"High TD 2×",tdModeCustom:"Egyéni",tdBtnOff:"TD Ki",tdBtnNormal:"Default",tdBtnTranslucent:"High TD 2×",tdFineTuneSummary:"Filamentenkénti TD finomhangolás (mm)",tdHint:"Fényerő alapján oszt ki fizikai TD-t albedó-korláttal, belső kettős áteresztéssel és 3×3 szóródással.",tdOffSummary:"TD Ki",secDefects:"Fizikai hibák és mikrofelszín",microJitter:"Réteg mikro-remegés (±0.008mm)",zSeam:"Z-varrat kezdő/záró nyomok",gtaoOnRender:"GTAO résárnyékok rendereléskor",flowGloss:"Áramlásfüggő fényesség",grooveAo:"Rétegvonal mikro-AO",secHdri:"HDR környezeti világítás",hdri_studio:"Stúdió lágy",hdri_daylight:"Természetes fény",hdri_warm:"Meleg beltér",hdriRotation:"HDR elforgatás",showHdriBg:"Elmosott HDR háttér megjelenítése",liveRealisticPreview:"Valós idejű világítás (HDR + Árnyék)",hdriFallbackWarn:"HDR betöltése sikertelen; RoomEnvironment tartalék világítás aktív.",roomEnvFallbackTag:" (RoomEnvironment tartalék)",secKeyLight:"Súrolófény és rétegárnyékok",keyLightAzimuth:"Főfény azimut",keyLightElevation:"Magassági szög (alacsony kiemeli a rétegeket)",secViewing:"Fizikai nézési távolság",view_free:"Szabad nézet",screenPpi:"Képernyő PPI",renderCta:"Kép renderelése (2× SSAA)",renderingCta:"2× renderelés folyamatban...",renderHint:"2× túlmintavételezett képet készít fizikai fénnyel és távolsággal, moiré-csökkentéssel és PNG exporttal.",hudDimensions:"Méret (mm)",hudSegments:"Szegmensek",hudTriangles:"Háromszögek",hudParseBuild:"Elemzés / Építés",hudViewFov:"Táv. / FOV",hudFreeView:"Szabad (~{dist}mm) / {fov}°",hudPresetView:"{preset} / FOV {fov}° ({coverage}%)",loadingParsing:"G-code elemzése...",loadingReadingGcode:"G-code olvasása...",loadingReceivingPct:"G-code fogadása ({pct}%)...",loadingReceivingMb:"G-code fogadása ({mb} MB)...",loadingParsingFile:"{file} háttérelemzése...",loadingGeneratingSample:"Többszínű minta létrehozása...",loadingReadingFile:"{file} olvasása...",loadingRendering:"HDR betöltése és 2× renderelés...",errParseFailed:"G-code elemzési hiba: {error}",errWorkerFailed:"G-code elemző szál hiba",errLoadFailed:"G-code betöltési hiba: {error}",errRenderFailed:"Renderelési hiba: {error}",emptyTitle:"Nincs G-code modell",emptySubtitle:"Szeletelés után kattintson a „Küldés renderelésre” gombra, vagy húzzon ide egy .gcode fájlt.",dropTitle:"Húzza ide a .gcode fájlt",dropSubtitle:"OrcaSlicer / Bambu Studio / PrusaSlicer többszínű G-code támogatás",modalTitle:"Valósághű világítás és távolság összehasonlítás",pureResultBtn:"Csak az eredmény",splitCompareBtn:"Osztott nézet",exportPngBtn:"PNG exportálás",closeBtn:"Bezárás",altBeforeView:"Eredeti interaktív nézet",altAfterView:"Valósághű 2× render",badgeBefore:"Interaktív nézet",badgeAfter:"Valósághű 2× SSAA",modalViewFree:"Szabad nézet (~{dist}mm)",modalViewPreset:"{preset} · PPI {ppi} · FOV {fov}°",modalRenderStats:"Belső {ssW}×{ssH} → Kimenet {w}×{h} ({ms} ms)",webglErrTitle:"WebGL2 renderelő kontextus nem indítható",webglErrDesc:"A GRender WebGL2 hardveres gyorsítást igényel, de a gazdakörnyezet nem tudott WebGL2 kontextust létrehozni.",webglErrDetail:"Részletek: {reason}",webglErrNoContext:"A böngésző vagy beágyazott WebView nem tudott WebGL2 kontextust létrehozni.",webglErrTipDriver:"Ellenőrizze a videokártya-illesztők OpenGL / WebGL2 támogatását.",webglErrTipWin:"Windows alatt ellenőrizze az Edge WebView2 GPU-gyorsítását.",webglErrTipLinux:"Linuxon (WebKitGTK) ellenőrizze az EGL / Mesa illesztőket és a GPU sandboxot.",webglErrTipMac:"macOS alatt ellenőrizze a grafikus gyorsítást és a WKWebView állapotát.",simDisclaimer:"Simulation depends heavily on parameters & filament optics; for reference only.",tabMaterial:"Material",tabLighting:"Lighting",tabSurface:"Surface",tabView:"View",matGroupPla:"PLA Series",matGroupEngineering:"General & Engineering",matGroupComposite:"Composite & Specialty",mat_abs:"ABS",mat_asa:"ASA",mat_tpu:"TPU 95A",mat_pa_nylon:"PA Nylon",mat_pc:"PC",mat_cf_filled:"CF-Filled",mat_wood_pla:"Wood PLA",advancedOpticsSummary:"Advanced Optical Coupling",viewingHint:"Locks FOV and camera distance to match true physical viewing scale on your monitor.",vcTop:"Top",vcBottom:"Bottom",vcFront:"Front",vcBack:"Back",vcLeft:"Left",vcRight:"Right",vcIsoTitle:"Isometric / Reset view",modalModeView:"View Mode",modalModeCompare:"Split Compare",zoomFit:"Fit",zoomOriginal:"1:1",zoomInTitle:"Zoom in (+)",zoomOutTitle:"Zoom out (−)",comparePanHint:"Scroll to zoom · Drag divider to compare · Right-drag or Space+Drag to pan",cavityBounceStrength:"Cavity inter-reflection",tdCouplingScale:"TD/h optical coupling",exposure:"Exposure"},lt:{pageTitle:"GRender — Fotorealistinis G-code apšvietimo ir žiūrėjimo atstumo simuliatorius",currentModelTitle:"Dabartinis modelis",generatingSample:"Kuriamas pavyzdinis modelis...",noModel:"Nėra G-code modelio",loadingGcode:"Įkeliamas G-code...",hidePanel:"Slėpti skydelį",showPanel:"Rodyti skydelį",sampleModel:"Pavyzdinis modelis",openGcode:"Atidaryti .gcode",resetView:"Atstatyti vaizdą",layersSuffix:"{count} sl.",secStructure:"Modelio ir struktūrų filtras",showAllStructures:"Rodyti visas struktūras (užpildą ir atramas)",showAllStructuresHint:"Vidinis užpildas, valymo bokštas ir vidinės atramos pagal numatymą paslėpti dėl didesnio FPS.",secMaterial:"Filamento PBR medžiaga",mat_pla:"Įprastas PLA",mat_matte_pla:"Matinis PLA",mat_silk_pla:"Šilkinis PLA",mat_petg:"PETG",mat_translucent_pla:"Pusiau permat. PLA",tdTitle:"Spalvinis pralaidumas (TD)",tdModeOff:"Nepermatomas (0.0)",tdModeNormal:"Material Default",tdModeTranslucent:"High TD 2×",tdModeCustom:"Pasirinktinis",tdBtnOff:"TD išj.",tdBtnNormal:"Default",tdBtnTranslucent:"High TD 2×",tdFineTuneSummary:"Tikslus TD derinimas (mm)",tdHint:"Priskiria fizinį TD pagal šviesumą su albedo ribojimu, dvigubu vidiniu pralaidumu ir 3×3 sklaida.",tdOffSummary:"TD išj.",secDefects:"Fiziniai defektai ir mikropaviršius",microJitter:"Sluoksnių mikrodrebėjimas (±0.008mm)",zSeam:"Z siūlės pradžios/pabaigos žymės",gtaoOnRender:"GTAO plyšių šešėliai renderiuojant",flowGloss:"Blizgesys pagal srautą",grooveAo:"Sluoksnių griovelių mikro-AO",secHdri:"HDR aplinkos apšvietimas",hdri_studio:"Studijos švelni",hdri_daylight:"Natūrali šviesa",hdri_warm:"Šilta vidaus",hdriRotation:"HDR pasukimas",showHdriBg:"Rodyti sulietą HDR foną",liveRealisticPreview:"Tiesioginė realistinė peržiūra (HDR + šešėliai)",hdriFallbackWarn:"Nepavyko įkelti HDR; naudojamas atsarginis RoomEnvironment apšvietimas.",roomEnvFallbackTag:" (RoomEnvironment atsarginis)",secKeyLight:"Įstriža šviesa ir sluoksnių šešėliai",keyLightAzimuth:"Pagrindinės šviesos azimutas",keyLightElevation:"Pakilimo kampas (žemas išryškina sluoksnius)",secViewing:"Fizinis žiūrėjimo atstumas",view_free:"Laisvas vaizdas",screenPpi:"Ekrano PPI",renderCta:"Renderiuoti vaizdą (2× SSAA)",renderingCta:"Renderiuojama 2×...",renderHint:"Sukuria 2× vaizdą su fiziniu apšvietimu ir atstumu, sumažina muarą ir leidžia eksportuoti PNG.",hudDimensions:"Dydis (mm)",hudSegments:"Segmentai",hudTriangles:"Trikampiai",hudParseBuild:"Analizė / Kūrimas",hudViewFov:"Atst. / FOV",hudFreeView:"Laisvas (~{dist}mm) / {fov}°",hudPresetView:"{preset} / FOV {fov}° ({coverage}%)",loadingParsing:"Analizuojamas G-code...",loadingReadingGcode:"Skaitomas G-code...",loadingReceivingPct:"Gaunamas G-code ({pct}%)...",loadingReceivingMb:"Gaunamas G-code ({mb} MB)...",loadingParsingFile:"Fone analizuojama {file}...",loadingGeneratingSample:"Kuriamas spalvotas pavyzdys...",loadingReadingFile:"Skaitoma {file}...",loadingRendering:"Įkeliamas HDR ir renderiuojama 2×...",errParseFailed:"Nepavyko išanalizuoti G-code: {error}",errWorkerFailed:"G-code analizės gijos klaida",errLoadFailed:"Nepavyko įkelti G-code: {error}",errRenderFailed:"Renderiavimo klaida: {error}",emptyTitle:"Nėra G-code modelio",emptySubtitle:"Supjaustę modelį spauskite „Siųsti į renderį“ arba įtempkite .gcode failą čia.",dropTitle:"Numeskite .gcode failą čia",dropSubtitle:"Palaikomas OrcaSlicer / Bambu Studio / PrusaSlicer kelių spalvų G-code",modalTitle:"Realistinio apšvietimo ir atstumo palyginimas",pureResultBtn:"Tik rezultatas",splitCompareBtn:"Palyginti",exportPngBtn:"Eksportuoti PNG",closeBtn:"Uždaryti",altBeforeView:"Pradinis interaktyvus vaizdas",altAfterView:"Realistinis 2× vaizdas",badgeBefore:"Interaktyvus vaizdas",badgeAfter:"Realistinis 2× SSAA",modalViewFree:"Laisvas vaizdas (~{dist}mm)",modalViewPreset:"{preset} · PPI {ppi} · FOV {fov}°",modalRenderStats:"Vidinis {ssW}×{ssH} → Išvestis {w}×{h} ({ms} ms)",webglErrTitle:"Nepavyko inicijuoti WebGL2 konteksto",webglErrDesc:"GRender reikalauja WebGL2 aparatinio spartinimo, tačiau dabartinė aplinka negalėjo sukurti konteksto.",webglErrDetail:"Išsamiau: {reason}",webglErrNoContext:"Naršyklė ar įterptasis WebView nesukūrė WebGL2 konteksto.",webglErrTipDriver:"Patikrinkite, ar įdiegtos vaizdo plokštės tvarkyklės palaiko OpenGL / WebGL2.",webglErrTipWin:"Windows sistemoje patikrinkite Edge WebView2 GPU spartinimą.",webglErrTipLinux:"Linux (WebKitGTK) sistemoje patikrinkite EGL / Mesa tvarkykles arba GPU smėliadėžę.",webglErrTipMac:"macOS sistemoje patikrinkite grafikos spartinimą ir WKWebView būseną.",simDisclaimer:"Simulation depends heavily on parameters & filament optics; for reference only.",tabMaterial:"Material",tabLighting:"Lighting",tabSurface:"Surface",tabView:"View",matGroupPla:"PLA Series",matGroupEngineering:"General & Engineering",matGroupComposite:"Composite & Specialty",mat_abs:"ABS",mat_asa:"ASA",mat_tpu:"TPU 95A",mat_pa_nylon:"PA Nylon",mat_pc:"PC",mat_cf_filled:"CF-Filled",mat_wood_pla:"Wood PLA",advancedOpticsSummary:"Advanced Optical Coupling",viewingHint:"Locks FOV and camera distance to match true physical viewing scale on your monitor.",vcTop:"Top",vcBottom:"Bottom",vcFront:"Front",vcBack:"Back",vcLeft:"Left",vcRight:"Right",vcIsoTitle:"Isometric / Reset view",modalModeView:"View Mode",modalModeCompare:"Split Compare",zoomFit:"Fit",zoomOriginal:"1:1",zoomInTitle:"Zoom in (+)",zoomOutTitle:"Zoom out (−)",comparePanHint:"Scroll to zoom · Drag divider to compare · Right-drag or Space+Drag to pan",cavityBounceStrength:"Cavity inter-reflection",tdCouplingScale:"TD/h optical coupling",exposure:"Exposure"},nl:{pageTitle:"GRender — Fotorealistische G-code licht- en kijkafstandsimulator",currentModelTitle:"Huidig model",generatingSample:"Voorbeeldmodel genereren...",noModel:"Geen G-code-model",loadingGcode:"G-code laden...",hidePanel:"Paneel verbergen",showPanel:"Paneel tonen",sampleModel:"Voorbeeldmodel",openGcode:".gcode openen",resetView:"Weergave resetten",layersSuffix:"{count} lagen",secStructure:"Model- en structuurfilter",showAllStructures:"Alle structuren tonen (vulling & support)",showAllStructuresHint:"Interne vulling, reinigingstoren en interne supports zijn standaard verborgen voor hoge framerates.",secMaterial:"Filament PBR-materiaal",mat_pla:"Standaard PLA",mat_matte_pla:"Mat PLA",mat_silk_pla:"Zijde PLA",mat_petg:"PETG",mat_translucent_pla:"Doorschijnend PLA",tdTitle:"Transmissie per kleur (TD)",tdModeOff:"Ondoorzichtig (0.0)",tdModeNormal:"Material Default",tdModeTranslucent:"High TD 2×",tdModeCustom:"Aangepast",tdBtnOff:"TD Uit",tdBtnNormal:"Default",tdBtnTranslucent:"High TD 2×",tdFineTuneSummary:"TD fijnregeling per filament (mm)",tdHint:"Wijst fysieke TD toe op helderheid met albedobegrenzing, dubbele binnenwandtransmissie en 3×3 verstrooiing.",tdOffSummary:"TD Uit",secDefects:"Fysieke defecten en micro-oppervlak",microJitter:"Laag micro-jitter (±0.008mm)",zSeam:"Z-naad start/stop microsporen",gtaoOnRender:"GTAO spleetschaduwen bij render",flowGloss:"Glansvariatie door debiet",grooveAo:"Laaggroef micro-AO",secHdri:"HDR-omgevingsverlichting",hdri_studio:"Studio softbox",hdri_daylight:"Daglicht",hdri_warm:"Warm binnenlicht",hdriRotation:"HDR-rotatie",showHdriBg:"Vage HDR-achtergrond tonen",liveRealisticPreview:"Live realistische weergave (HDR + schaduw)",hdriFallbackWarn:"HDR laden mislukt; teruggevallen op RoomEnvironment-verlichting.",roomEnvFallbackTag:" (RoomEnvironment-terugval)",secKeyLight:"Schuin hoofdlicht & laagschaduwen",keyLightAzimuth:"Azimut hoofdlicht",keyLightElevation:"Hoogtehoek (laag toont laaglijnen)",secViewing:"Fysieke kijkafstand",view_free:"Vrije weergave",screenPpi:"Scherm-PPI",renderCta:"Afbeelding renderen (2× SSAA)",renderingCta:"2× renderen...",renderHint:"Rendert een 2× supersampled vergelijking met fysiek licht en kijkafstand, minder moiré en PNG-export.",hudDimensions:"Afmeting (mm)",hudSegments:"Segmenten",hudTriangles:"Driehoeken",hudParseBuild:"Parse / Bouw",hudViewFov:"Afst. / FOV",hudFreeView:"Vrij (~{dist}mm) / {fov}°",hudPresetView:"{preset} / FOV {fov}° ({coverage}%)",loadingParsing:"G-code parseren...",loadingReadingGcode:"Geslicede G-code lezen...",loadingReceivingPct:"G-code ontvangen ({pct}%)...",loadingReceivingMb:"G-code ontvangen ({mb} MB)...",loadingParsingFile:"{file} op achtergrond parseren...",loadingGeneratingSample:"Meerkleurenvoorbeeld genereren...",loadingReadingFile:"{file} lezen...",loadingRendering:"HDR laden en 2× renderen...",errParseFailed:"G-code parseren mislukt: {error}",errWorkerFailed:"Fout in G-code parser-worker",errLoadFailed:"G-code laden mislukt: {error}",errRenderFailed:"Renderen mislukt: {error}",emptyTitle:"Geen G-code-model",emptySubtitle:'Slice een model en klik op "Verzenden naar Render" of sleep een .gcode-bestand hierheen.',dropTitle:"Sleep .gcode-bestand hierheen",dropSubtitle:"Ondersteunt meerkleurige OrcaSlicer / Bambu Studio / PrusaSlicer G-code",modalTitle:"Vergelijking realistisch licht en kijkafstand",pureResultBtn:"Alleen resultaat",splitCompareBtn:"Gesplitst vergelijken",exportPngBtn:"PNG exporteren",closeBtn:"Sluiten",altBeforeView:"Originele interactieve weergave",altAfterView:"Realistische 2× render",badgeBefore:"Interactieve weergave",badgeAfter:"Realistisch 2× SSAA",modalViewFree:"Vrije weergave (~{dist}mm)",modalViewPreset:"{preset} · PPI {ppi} · FOV {fov}°",modalRenderStats:"Intern {ssW}×{ssH} → Uitvoer {w}×{h} ({ms} ms)",webglErrTitle:"Kan WebGL2-rendercontext niet initialiseren",webglErrDesc:"GRender vereist WebGL2-hardwareversnelling, maar de huidige omgeving kon geen WebGL2-context aanmaken.",webglErrDetail:"Details: {reason}",webglErrNoContext:"Browser of ingebouwde WebView kon geen WebGL2-context aanmaken.",webglErrTipDriver:"Controleer of grafische stuurprogramma’s geïnstalleerd zijn en OpenGL / WebGL2 ondersteunen.",webglErrTipWin:"Controleer onder Windows of Edge WebView2 GPU-versnelling is ingeschakeld.",webglErrTipLinux:"Controleer onder Linux (WebKitGTK) EGL / Mesa-drivers of GPU-sandboxinstellingen.",webglErrTipMac:"Controleer onder macOS grafische systeemversnelling en WKWebView.",simDisclaimer:"Simulation depends heavily on parameters & filament optics; for reference only.",tabMaterial:"Material",tabLighting:"Lighting",tabSurface:"Surface",tabView:"View",matGroupPla:"PLA Series",matGroupEngineering:"General & Engineering",matGroupComposite:"Composite & Specialty",mat_abs:"ABS",mat_asa:"ASA",mat_tpu:"TPU 95A",mat_pa_nylon:"PA Nylon",mat_pc:"PC",mat_cf_filled:"CF-Filled",mat_wood_pla:"Wood PLA",advancedOpticsSummary:"Advanced Optical Coupling",viewingHint:"Locks FOV and camera distance to match true physical viewing scale on your monitor.",vcTop:"Top",vcBottom:"Bottom",vcFront:"Front",vcBack:"Back",vcLeft:"Left",vcRight:"Right",vcIsoTitle:"Isometric / Reset view",modalModeView:"View Mode",modalModeCompare:"Split Compare",zoomFit:"Fit",zoomOriginal:"1:1",zoomInTitle:"Zoom in (+)",zoomOutTitle:"Zoom out (−)",comparePanHint:"Scroll to zoom · Drag divider to compare · Right-drag or Space+Drag to pan",cavityBounceStrength:"Cavity inter-reflection",tdCouplingScale:"TD/h optical coupling",exposure:"Exposure"},pl:{pageTitle:"GRender — Fotorealistyczny symulator oświetlenia i dystansu G-code",currentModelTitle:"Aktualny model",generatingSample:"Generowanie modelu przykładowego...",noModel:"Brak modelu G-code",loadingGcode:"Wczytywanie G-code...",hidePanel:"Ukryj panel",showPanel:"Pokaż panel",sampleModel:"Model przykładowy",openGcode:"Otwórz .gcode",resetView:"Resetuj widok",layersSuffix:"{count} warstw",secStructure:"Filtr modelu i struktur",showAllStructures:"Pokaż wszystkie struktury (wypełnienie i podpory)",showAllStructuresHint:"Wewnętrzne wypełnienie, wieża czyszcząca i wewnętrzne podpory są domyślnie ukryte dla wysokiej płynności.",secMaterial:"Materiał PBR filamentu",mat_pla:"Zwykłe PLA",mat_matte_pla:"Matowe PLA",mat_silk_pla:"Jedwabiste PLA",mat_petg:"PETG",mat_translucent_pla:"Półprzezrocz. PLA",tdTitle:"Przepuszczalność kolorów (TD)",tdModeOff:"Nieprzezroczysty (0.0)",tdModeNormal:"Material Default",tdModeTranslucent:"High TD 2×",tdModeCustom:"Własne",tdBtnOff:"TD Wył.",tdBtnNormal:"Default",tdBtnTranslucent:"High TD 2×",tdFineTuneSummary:"Strojenie TD filamentów (mm)",tdHint:"Przypisuje fizyczne TD wg jasności z ograniczeniem albedo, podwójną transmisją i rozpraszaniem 3×3.",tdOffSummary:"TD Wył.",secDefects:"Fizyczne niedoskonałości i mikropowierzchnia",microJitter:"Mikrodrgania warstw (±0.008mm)",zSeam:"Mikroślady szwu Z-Seam",gtaoOnRender:"Cienie szczelin GTAO przy renderze",flowGloss:"Zmiana połysku od przepływu",grooveAo:"Mikro-AO rowków między warstwami",secHdri:"Oświetlenie środowiskowe HDR",hdri_studio:"Miękkie studio",hdri_daylight:"Światło dzienne",hdri_warm:"Ciepłe wnętrze",hdriRotation:"Obrót HDR",showHdriBg:"Pokaż rozmyte tło HDR",liveRealisticPreview:"Podgląd realistyczny (HDR + Cienie)",hdriFallbackWarn:"Nie udało się wczytać HDR; użyto zapasowego oświetlenia RoomEnvironment.",roomEnvFallbackTag:" (Zapasowe RoomEnvironment)",secKeyLight:"Skośne światło główne i cienie warstw",keyLightAzimuth:"Azymut światła głównego",keyLightElevation:"Elewacja (niski kąt podkreśla warstwy)",secViewing:"Fizyczna odległość oglądania",view_free:"Widok swobodny",screenPpi:"PPI ekranu",renderCta:"Renderuj obraz (2× SSAA)",renderingCta:"Renderowanie 2×...",renderHint:"Renderuje obraz 2× w fizycznym świetle i odległości, redukuje morę i pozwala zapisać PNG.",hudDimensions:"Wymiary (mm)",hudSegments:"Segmenty",hudTriangles:"Trójkąty",hudParseBuild:"Analiza / Budowa",hudViewFov:"Odl. / FOV",hudFreeView:"Swob. (~{dist}mm) / {fov}°",hudPresetView:"{preset} / FOV {fov}° ({coverage}%)",loadingParsing:"Analizowanie G-code...",loadingReadingGcode:"Odczyt pociętego G-code...",loadingReceivingPct:"Odbieranie G-code ({pct}%)...",loadingReceivingMb:"Odbieranie G-code ({mb} MB)...",loadingParsingFile:"Analiza {file} w tle...",loadingGeneratingSample:"Generowanie wielokolorowego przykładu...",loadingReadingFile:"Odczyt {file}...",loadingRendering:"Ładowanie HDR i renderowanie 2×...",errParseFailed:"Błąd analizy G-code: {error}",errWorkerFailed:"Błąd wątku analizy G-code",errLoadFailed:"Nie udało się wczytać G-code: {error}",errRenderFailed:"Błąd renderowania: {error}",emptyTitle:"Brak modelu G-code",emptySubtitle:"Potnij model i kliknij „Wyślij do renderowania” lub upuść plik .gcode tutaj.",dropTitle:"Upuść plik .gcode tutaj",dropSubtitle:"Obsługuje wielokolorowy G-code OrcaSlicer / Bambu Studio / PrusaSlicer",modalTitle:"Porównanie realistycznego światła i dystansu",pureResultBtn:"Tylko wynik",splitCompareBtn:"Porównaj",exportPngBtn:"Eksportuj PNG",closeBtn:"Zamknij",altBeforeView:"Widok interaktywny",altAfterView:"Realistyczny render 2×",badgeBefore:"Widok interaktywny",badgeAfter:"Realistyczny 2× SSAA",modalViewFree:"Widok swobodny (~{dist}mm)",modalViewPreset:"{preset} · PPI {ppi} · FOV {fov}°",modalRenderStats:"Wewn. {ssW}×{ssH} → Wyjście {w}×{h} ({ms} ms)",webglErrTitle:"Nie można zainicjować kontekstu WebGL2",webglErrDesc:"GRender wymaga akceleracji sprzętowej WebGL2, ale bieżące środowisko nie utworzyło kontekstu WebGL2.",webglErrDetail:"Szczegóły: {reason}",webglErrNoContext:"Przeglądarka lub osadzony WebView nie utworzył kontekstu WebGL2.",webglErrTipDriver:"Sprawdź, czy sterowniki graficzne obsługują OpenGL / WebGL2.",webglErrTipWin:"W Windows sprawdź akcelerację GPU dla Edge WebView2.",webglErrTipLinux:"W Linuxie (WebKitGTK) sprawdź sterowniki EGL / Mesa lub piaskownicę GPU.",webglErrTipMac:"W macOS sprawdź akcelerację grafiki i stan WKWebView.",simDisclaimer:"Simulation depends heavily on parameters & filament optics; for reference only.",tabMaterial:"Material",tabLighting:"Lighting",tabSurface:"Surface",tabView:"View",matGroupPla:"PLA Series",matGroupEngineering:"General & Engineering",matGroupComposite:"Composite & Specialty",mat_abs:"ABS",mat_asa:"ASA",mat_tpu:"TPU 95A",mat_pa_nylon:"PA Nylon",mat_pc:"PC",mat_cf_filled:"CF-Filled",mat_wood_pla:"Wood PLA",advancedOpticsSummary:"Advanced Optical Coupling",viewingHint:"Locks FOV and camera distance to match true physical viewing scale on your monitor.",vcTop:"Top",vcBottom:"Bottom",vcFront:"Front",vcBack:"Back",vcLeft:"Left",vcRight:"Right",vcIsoTitle:"Isometric / Reset view",modalModeView:"View Mode",modalModeCompare:"Split Compare",zoomFit:"Fit",zoomOriginal:"1:1",zoomInTitle:"Zoom in (+)",zoomOutTitle:"Zoom out (−)",comparePanHint:"Scroll to zoom · Drag divider to compare · Right-drag or Space+Drag to pan",cavityBounceStrength:"Cavity inter-reflection",tdCouplingScale:"TD/h optical coupling",exposure:"Exposure"},sv:{pageTitle:"GRender — Fotorealistisk ljus- och betraktningsavståndssimulator för G-code",currentModelTitle:"Aktuell modell",generatingSample:"Skapar exempelmodell...",noModel:"Ingen G-code-modell",loadingGcode:"Läser in G-code...",hidePanel:"Dölj panel",showPanel:"Visa panel",sampleModel:"Exempelmodell",openGcode:"Öppna .gcode",resetView:"Återställ vy",layersSuffix:"{count} lager",secStructure:"Modell- & strukturfilter",showAllStructures:"Visa alla strukturer (fyllning & stöd)",showAllStructuresHint:"Intern fyllning, rensningstorn och inre stöd döljs som standard för hög bildfrekvens.",secMaterial:"Filament PBR-material",mat_pla:"Standard PLA",mat_matte_pla:"Matt PLA",mat_silk_pla:"Silke PLA",mat_petg:"PETG",mat_translucent_pla:"Halvtransp. PLA",tdTitle:"Färgtransmission (TD)",tdModeOff:"Opak (0.0)",tdModeNormal:"Material Default",tdModeTranslucent:"High TD 2×",tdModeCustom:"Anpassad",tdBtnOff:"TD Av",tdBtnNormal:"Default",tdBtnTranslucent:"High TD 2×",tdFineTuneSummary:"Finjustera TD per filament (mm)",tdHint:"Tilldelar fysisk TD efter luminans med albedobegränsning, dubbel inre transmission och 3×3-spridning.",tdOffSummary:"TD Av",secDefects:"Fysiska defekter & mikroyta",microJitter:"Lager mikro-jitter (±0.008mm)",zSeam:"Z-söm start/stopp mikromärken",gtaoOnRender:"GTAO spalt-skuggor vid rendering",flowGloss:"Glansvariation från flöde",grooveAo:"Lagerskåra mikro-AO",secHdri:"HDR-omgivningsljus",hdri_studio:"Studio mjukt",hdri_daylight:"Dagsljus",hdri_warm:"Varm inomhus",hdriRotation:"HDR-rotation",showHdriBg:"Visa suddig HDR-bakgrund",liveRealisticPreview:"Realtids ljusförhandsvisning (HDR + skugga)",hdriFallbackWarn:"HDR kunde inte läsas in; föll tillbaka till RoomEnvironment.",roomEnvFallbackTag:" (RoomEnvironment-reserv)",secKeyLight:"Snedställt huvudljus & lagerskuggor",keyLightAzimuth:"Huvudljus azimut",keyLightElevation:"Höjdvinkel (låg framhäver lager)",secViewing:"Fysiskt betraktningsavstånd",view_free:"Fri vy",screenPpi:"Skärm-PPI",renderCta:"Rendera bild (2× SSAA)",renderingCta:"Renderar 2×...",renderHint:"Renderar en 2× supersamplad jämförelse med fysiskt ljus och avstånd, mindre moiré och PNG-export.",hudDimensions:"Mått (mm)",hudSegments:"Segment",hudTriangles:"Trianglar",hudParseBuild:"Tolkning / Bygge",hudViewFov:"Avst. / FOV",hudFreeView:"Fri (~{dist}mm) / {fov}°",hudPresetView:"{preset} / FOV {fov}° ({coverage}%)",loadingParsing:"Tolkar G-code...",loadingReadingGcode:"Läser skivad G-code...",loadingReceivingPct:"Tar emot G-code ({pct}%)...",loadingReceivingMb:"Tar emot G-code ({mb} MB)...",loadingParsingFile:"Tolkar {file} i bakgrunden...",loadingGeneratingSample:"Skapar flerfärgsexempel...",loadingReadingFile:"Läser {file}...",loadingRendering:"Läser HDR och renderar 2×...",errParseFailed:"G-code-tolkning misslyckades: {error}",errWorkerFailed:"Fel i G-code-tolkningstråd",errLoadFailed:"Kunde inte läsa G-code: {error}",errRenderFailed:"Rendering misslyckades: {error}",emptyTitle:"Ingen G-code-modell",emptySubtitle:"Skiva en modell och klicka ”Skicka till rendering” eller släpp en .gcode-fil här.",dropTitle:"Släpp .gcode-filen här",dropSubtitle:"Stöder flerfärgad G-code från OrcaSlicer / Bambu Studio / PrusaSlicer",modalTitle:"Jämförelse av realistiskt ljus & betraktningsavstånd",pureResultBtn:"Endast resultat",splitCompareBtn:"Delad jämförelse",exportPngBtn:"Exportera PNG",closeBtn:"Stäng",altBeforeView:"Ursprunglig interaktiv vy",altAfterView:"Realistisk 2× rendering",badgeBefore:"Interaktiv vy",badgeAfter:"Realistisk 2× SSAA",modalViewFree:"Fri vy (~{dist}mm)",modalViewPreset:"{preset} · PPI {ppi} · FOV {fov}°",modalRenderStats:"Internt {ssW}×{ssH} → Utdata {w}×{h} ({ms} ms)",webglErrTitle:"Kunde inte initiera WebGL2-kontext",webglErrDesc:"GRender kräver WebGL2-hårdvaruacceleration, men värdmiljön kunde inte skapa en WebGL2-kontext.",webglErrDetail:"Detaljer: {reason}",webglErrNoContext:"Webbläsare eller inbäddad WebView kunde inte skapa WebGL2-kontext.",webglErrTipDriver:"Kontrollera att grafikdrivrutiner stöder OpenGL / WebGL2.",webglErrTipWin:"Kontrollera att GPU-acceleration är aktiverad i Edge WebView2 på Windows.",webglErrTipLinux:"Kontrollera EGL / Mesa-drivrutiner eller GPU-sandbox på Linux (WebKitGTK).",webglErrTipMac:"Kontrollera grafikacceleration och WKWebView på macOS.",simDisclaimer:"Simulation depends heavily on parameters & filament optics; for reference only.",tabMaterial:"Material",tabLighting:"Lighting",tabSurface:"Surface",tabView:"View",matGroupPla:"PLA Series",matGroupEngineering:"General & Engineering",matGroupComposite:"Composite & Specialty",mat_abs:"ABS",mat_asa:"ASA",mat_tpu:"TPU 95A",mat_pa_nylon:"PA Nylon",mat_pc:"PC",mat_cf_filled:"CF-Filled",mat_wood_pla:"Wood PLA",advancedOpticsSummary:"Advanced Optical Coupling",viewingHint:"Locks FOV and camera distance to match true physical viewing scale on your monitor.",vcTop:"Top",vcBottom:"Bottom",vcFront:"Front",vcBack:"Back",vcLeft:"Left",vcRight:"Right",vcIsoTitle:"Isometric / Reset view",modalModeView:"View Mode",modalModeCompare:"Split Compare",zoomFit:"Fit",zoomOriginal:"1:1",zoomInTitle:"Zoom in (+)",zoomOutTitle:"Zoom out (−)",comparePanHint:"Scroll to zoom · Drag divider to compare · Right-drag or Space+Drag to pan",cavityBounceStrength:"Cavity inter-reflection",tdCouplingScale:"TD/h optical coupling",exposure:"Exposure"},tr:{pageTitle:"GRender — Fotogerçekçi 3B Baskı G-code Aydınlatma ve İzleme Mesafesi Simülatörü",currentModelTitle:"Geçerli model",generatingSample:"Örnek model oluşturuluyor...",noModel:"G-code modeli yok",loadingGcode:"G-code yükleniyor...",hidePanel:"Paneli Gizle",showPanel:"Paneli Göster",sampleModel:"Örnek Model",openGcode:".gcode Aç",resetView:"Görünümü Sıfırla",layersSuffix:"{count} katman",secStructure:"Model ve Yapı Filtresi",showAllStructures:"Tüm yapıları göster (dolgu ve destek)",showAllStructuresHint:"Yüksek FPS için iç dolgu, temizleme kulesi ve iç destekler varsayılan olarak gizlenir.",secMaterial:"Filament PBR Malzemesi",mat_pla:"Standart PLA",mat_matte_pla:"Mat PLA",mat_silk_pla:"İpek PLA",mat_petg:"PETG",mat_translucent_pla:"Yarı Saydam PLA",tdTitle:"Renk Bazlı Geçirgenlik (TD)",tdModeOff:"Opak (0.0)",tdModeNormal:"Material Default",tdModeTranslucent:"High TD 2×",tdModeCustom:"Özel",tdBtnOff:"TD Kapalı",tdBtnNormal:"Default",tdBtnTranslucent:"High TD 2×",tdFineTuneSummary:"Filament TD ince ayarı (mm)",tdHint:"Parlaklığa göre fiziksel TD atar; albedo sınırlama, çift geçişli iç iletim ve 3×3 saçılım uygular.",tdOffSummary:"TD Kapalı",secDefects:"Fiziksel Kusurlar ve Mikro Yüzey",microJitter:"Katman mikro titreşimi (±0.008mm)",zSeam:"Z-Dikişi başlangıç/bitiş izleri",gtaoOnRender:"Çıktıda GTAO yarık gölgeleri",flowGloss:"Akışa bağlı parlaklık değişimi",grooveAo:"Katman oluğu mikro-AO",secHdri:"HDR Ortam Aydınlatması",hdri_studio:"Stüdyo Yumuşak",hdri_daylight:"Gün Işığı",hdri_warm:"Sıcak İç Mekan",hdriRotation:"HDR Döndürme",showHdriBg:"Bulanık HDR arka planı göster",liveRealisticPreview:"Canlı gerçekçi önizleme (HDR + Gölge)",hdriFallbackWarn:"HDR yüklenemedi; otomatik olarak RoomEnvironment ışığına geçildi.",roomEnvFallbackTag:" (RoomEnvironment yedeği)",secKeyLight:"Eğik Ana Işık ve Katman Gölgeleri",keyLightAzimuth:"Ana ışık azimutu",keyLightElevation:"Yükselti açısı (düşük açı katmanları belirginleştirir)",secViewing:"Fiziksel İzleme Mesafesi",view_free:"Serbest Görünüm",screenPpi:"Ekran PPI",renderCta:"Görüntü Renderla (2× SSAA)",renderingCta:"2× Renderlanıyor...",renderHint:"Fiziksel ışık ve izleme mesafesiyle 2× süper örneklemeli çıktı alır, harelenmeyi azaltır ve PNG kaydeder.",hudDimensions:"Boyut (mm)",hudSegments:"Segmentler",hudTriangles:"Üçgenler",hudParseBuild:"Ayrıştır / Kur",hudViewFov:"Mesafe / FOV",hudFreeView:"Serbest (~{dist}mm) / {fov}°",hudPresetView:"{preset} / FOV {fov}° (%{coverage})",loadingParsing:"G-code ayrıştırılıyor...",loadingReadingGcode:"Dilimlenmiş G-code okunuyor...",loadingReceivingPct:"G-code alınıyor (%{pct})...",loadingReceivingMb:"G-code alınıyor ({mb} MB)...",loadingParsingFile:"{file} arka planda ayrıştırılıyor...",loadingGeneratingSample:"Çok renkli örnek oluşturuluyor...",loadingReadingFile:"{file} okunuyor...",loadingRendering:"HDR yükleniyor ve 2× renderlanıyor...",errParseFailed:"G-code ayrıştırma başarısız: {error}",errWorkerFailed:"G-code ayrıştırıcı iş parçacığı hatası",errLoadFailed:"G-code yüklenemedi: {error}",errRenderFailed:"Render başarısız: {error}",emptyTitle:"G-code Modeli Yok",emptySubtitle:`Dilimledikten sonra "Render'a Gönder"e tıklayın veya buraya bir .gcode dosyası sürükleyin.`,dropTitle:".gcode dosyasını buraya bırakın",dropSubtitle:"OrcaSlicer / Bambu Studio / PrusaSlicer çok renkli G-code desteklenir",modalTitle:"Gerçekçi Işık ve İzleme Mesafesi Karşılaştırması",pureResultBtn:"Yalnızca Sonuç",splitCompareBtn:"Bölünmüş Karşılaştır",exportPngBtn:"PNG Dışa Aktar",closeBtn:"Kapat",altBeforeView:"Etkileşimli İlk Görünüm",altAfterView:"Gerçekçi 2× Render",badgeBefore:"Etkileşimli Görünüm",badgeAfter:"Gerçekçi 2× SSAA",modalViewFree:"Serbest Görünüm (~{dist}mm)",modalViewPreset:"{preset} · PPI {ppi} · FOV {fov}°",modalRenderStats:"İç {ssW}×{ssH} → Çıktı {w}×{h} ({ms} ms)",webglErrTitle:"WebGL2 Render Bağlamı Başlatılamadı",webglErrDesc:"GRender, WebGL2 donanım hızlandırması gerektirir ancak mevcut ortam WebGL2 bağlamı oluşturamadı.",webglErrDetail:"Ayrıntılar: {reason}",webglErrNoContext:"Tarayıcı veya gömülü WebView WebGL2 bağlamı oluşturamadı.",webglErrTipDriver:"Ekran kartı sürücülerinin OpenGL / WebGL2 desteklediğinden emin olun.",webglErrTipWin:"Windows’ta Edge WebView2 GPU hızlandırmasının etkin olduğunu doğrulayın.",webglErrTipLinux:"Linux’ta (WebKitGTK) EGL / Mesa sürücülerini veya GPU korumalı alanını kontrol edin.",webglErrTipMac:"macOS’ta sistem grafik hızlandırmasını ve WKWebView durumunu kontrol edin.",simDisclaimer:"Simulation depends heavily on parameters & filament optics; for reference only.",tabMaterial:"Material",tabLighting:"Lighting",tabSurface:"Surface",tabView:"View",matGroupPla:"PLA Series",matGroupEngineering:"General & Engineering",matGroupComposite:"Composite & Specialty",mat_abs:"ABS",mat_asa:"ASA",mat_tpu:"TPU 95A",mat_pa_nylon:"PA Nylon",mat_pc:"PC",mat_cf_filled:"CF-Filled",mat_wood_pla:"Wood PLA",advancedOpticsSummary:"Advanced Optical Coupling",viewingHint:"Locks FOV and camera distance to match true physical viewing scale on your monitor.",vcTop:"Top",vcBottom:"Bottom",vcFront:"Front",vcBack:"Back",vcLeft:"Left",vcRight:"Right",vcIsoTitle:"Isometric / Reset view",modalModeView:"View Mode",modalModeCompare:"Split Compare",zoomFit:"Fit",zoomOriginal:"1:1",zoomInTitle:"Zoom in (+)",zoomOutTitle:"Zoom out (−)",comparePanHint:"Scroll to zoom · Drag divider to compare · Right-drag or Space+Drag to pan",cavityBounceStrength:"Cavity inter-reflection",tdCouplingScale:"TD/h optical coupling",exposure:"Exposure"},uk:{pageTitle:"GRender — Фотореалістичний симулятор освітлення та відстані перегляду G-code",currentModelTitle:"Поточна модель",generatingSample:"Створення зразка моделі...",noModel:"Немає моделі G-code",loadingGcode:"Завантаження G-code...",hidePanel:"Сховати панель",showPanel:"Показати панель",sampleModel:"Зразок моделі",openGcode:"Відкрити .gcode",resetView:"Скинути камеру",layersSuffix:"{count} шарів",secStructure:"Фільтр моделі та структур",showAllStructures:"Показати всі структури (заповнення й підтримки)",showAllStructuresHint:"Внутрішнє заповнення, вежа очищення та внутрішні підтримки типово приховані для високого FPS.",secMaterial:"PBR-матеріал філаменту",mat_pla:"Звичайний PLA",mat_matte_pla:"Матовий PLA",mat_silk_pla:"Шовковий PLA",mat_petg:"PETG",mat_translucent_pla:"Напівпроз. PLA",tdTitle:"Світлопроникність (TD)",tdModeOff:"Непрозорий (0.0)",tdModeNormal:"Material Default",tdModeTranslucent:"High TD 2×",tdModeCustom:"Власний",tdBtnOff:"TD вимк.",tdBtnNormal:"Default",tdBtnTranslucent:"High TD 2×",tdFineTuneSummary:"Точне налаштування TD (мм)",tdHint:"Призначає фізичний TD за яскравістю з обмеженням альбедо, подвійним пропусканням і розсіюванням 3×3.",tdOffSummary:"TD вимк.",secDefects:"Фізичні дефекти та мікрорельєф",microJitter:"Мікротремтіння шарів (±0.008мм)",zSeam:"Мікросліди Z-шва",gtaoOnRender:"Тіні щілин GTAO при рендері",flowGloss:"Глянець від швидкості потоку",grooveAo:"Мікро-AO міжшарових канавок",secHdri:"HDR-освітлення середовища",hdri_studio:"Студійне м’яке",hdri_daylight:"Денне світло",hdri_warm:"Тепле світло",hdriRotation:"Обертання HDR",showHdriBg:"Розмитий HDR-фон",liveRealisticPreview:"Реалістичний перегляд (HDR + тіні)",hdriFallbackWarn:"Не вдалося завантажити HDR; застосовано резервне світло RoomEnvironment.",roomEnvFallbackTag:" (резерв RoomEnvironment)",secKeyLight:"Косе головне світло й тіні шарів",keyLightAzimuth:"Азимут головного світла",keyLightElevation:"Кут підйому (низький підкреслює шари)",secViewing:"Фізична відстань перегляду",view_free:"Вільний огляд",screenPpi:"PPI екрана",renderCta:"Рендер зображення (2× SSAA)",renderingCta:"Рендеринг 2×...",renderHint:"Виконує 2× суперсемплінг із фізичним світлом та відстанню перегляду, зменшує муар і зберігає PNG.",hudDimensions:"Розмір (мм)",hudSegments:"Сегменти",hudTriangles:"Трикутники",hudParseBuild:"Розбір / Побуд.",hudViewFov:"Відст. / FOV",hudFreeView:"Вільн. (~{dist}мм) / {fov}°",hudPresetView:"{preset} / FOV {fov}° ({coverage}%)",loadingParsing:"Розбір G-code...",loadingReadingGcode:"Читання G-code...",loadingReceivingPct:"Отримання G-code ({pct}%)...",loadingReceivingMb:"Отримання G-code ({mb} МБ)...",loadingParsingFile:"Фоновий розбір {file}...",loadingGeneratingSample:"Створення багатоколірного зразка...",loadingReadingFile:"Читання {file}...",loadingRendering:"Завантаження HDR та 2× рендеринг...",errParseFailed:"Помилка розбору G-code: {error}",errWorkerFailed:"Помилка потоку розбору G-code",errLoadFailed:"Помилка завантаження G-code: {error}",errRenderFailed:"Помилка рендерингу: {error}",emptyTitle:"Немає моделі G-code",emptySubtitle:"Наріжте модель і натисніть «Надіслати до рендеру» або перетягніть файл .gcode сюди.",dropTitle:"Перетягніть файл .gcode сюди",dropSubtitle:"Підтримка багатоколірного G-code OrcaSlicer / Bambu Studio / PrusaSlicer",modalTitle:"Порівняння реалістичного світла та відстані перегляду",pureResultBtn:"Лише результат",splitCompareBtn:"Порівняння",exportPngBtn:"Експорт PNG",closeBtn:"Закрити",altBeforeView:"Початковий інтерактивний вигляд",altAfterView:"Реалістичний 2× рендер",badgeBefore:"Інтерактивний вигляд",badgeAfter:"Реалістичний 2× SSAA",modalViewFree:"Вільний огляд (~{dist}мм)",modalViewPreset:"{preset} · PPI {ppi} · FOV {fov}°",modalRenderStats:"Внутр. {ssW}×{ssH} → Вивід {w}×{h} ({ms} мс)",webglErrTitle:"Не вдалося ініціалізувати контекст WebGL2",webglErrDesc:"GRender потребує апаратного прискорення WebGL2, але поточне середовище не змогло створити контекст WebGL2.",webglErrDetail:"Деталі: {reason}",webglErrNoContext:"Браузер або вбудований WebView не зміг створити контекст WebGL2.",webglErrTipDriver:"Перевірте драйвери відеокарти та підтримку OpenGL / WebGL2.",webglErrTipWin:"У Windows перевірте GPU-прискорення Edge WebView2.",webglErrTipLinux:"У Linux (WebKitGTK) перевірте драйвери EGL / Mesa або параметри GPU-пісочниці.",webglErrTipMac:"У macOS перевірте графічне прискорення системи та стан WKWebView.",simDisclaimer:"Simulation depends heavily on parameters & filament optics; for reference only.",tabMaterial:"Material",tabLighting:"Lighting",tabSurface:"Surface",tabView:"View",matGroupPla:"PLA Series",matGroupEngineering:"General & Engineering",matGroupComposite:"Composite & Specialty",mat_abs:"ABS",mat_asa:"ASA",mat_tpu:"TPU 95A",mat_pa_nylon:"PA Nylon",mat_pc:"PC",mat_cf_filled:"CF-Filled",mat_wood_pla:"Wood PLA",advancedOpticsSummary:"Advanced Optical Coupling",viewingHint:"Locks FOV and camera distance to match true physical viewing scale on your monitor.",vcTop:"Top",vcBottom:"Bottom",vcFront:"Front",vcBack:"Back",vcLeft:"Left",vcRight:"Right",vcIsoTitle:"Isometric / Reset view",modalModeView:"View Mode",modalModeCompare:"Split Compare",zoomFit:"Fit",zoomOriginal:"1:1",zoomInTitle:"Zoom in (+)",zoomOutTitle:"Zoom out (−)",comparePanHint:"Scroll to zoom · Drag divider to compare · Right-drag or Space+Drag to pan",cavityBounceStrength:"Cavity inter-reflection",tdCouplingScale:"TD/h optical coupling",exposure:"Exposure"},vi:{pageTitle:"GRender — Trình mô phỏng ánh sáng thực tế & khoảng cách nhìn G-code",currentModelTitle:"Mô hình hiện tại",generatingSample:"Đang tạo mô hình mẫu...",noModel:"Chưa có mô hình G-code",loadingGcode:"Đang tải G-code...",hidePanel:"Ẩn bảng",showPanel:"Hiện bảng",sampleModel:"Mô hình mẫu",openGcode:"Mở .gcode",resetView:"Đặt lại góc nhìn",layersSuffix:"{count} lớp",secStructure:"Bộ lọc mô hình & cấu trúc",showAllStructures:"Hiện tất cả cấu trúc (điền đầy & giá đỡ)",showAllStructuresHint:"Mặc định ẩn phần điền đầy bên trong, tháp lau và giá đỡ trong để giữ FPS cao.",secMaterial:"Vật liệu PBR sợi nhựa",mat_pla:"PLA thường",mat_matte_pla:"PLA nhám",mat_silk_pla:"PLA lụa",mat_petg:"PETG",mat_translucent_pla:"PLA bán trong suốt",tdTitle:"Độ truyền sáng theo màu (TD)",tdModeOff:"Đục hoàn toàn (0.0)",tdModeNormal:"Material Default",tdModeTranslucent:"High TD 2×",tdModeCustom:"Tùy chỉnh",tdBtnOff:"Tắt TD",tdBtnNormal:"Default",tdBtnTranslucent:"High TD 2×",tdFineTuneSummary:"Tinh chỉnh TD từng sợi nhựa (mm)",tdHint:"Tự động phân bổ TD vật lý theo độ sáng với giới hạn albedo, truyền qua thành trong hai lượt và tán xạ 3×3.",tdOffSummary:"Tắt TD",secDefects:"Khuyết tật vật lý & vi bề mặt",microJitter:"Rung vi mô giữa các lớp (±0.008mm)",zSeam:"Vi vết nối Z-Seam đầu/cuối",gtaoOnRender:"Bóng khe GTAO khi xuất ảnh",flowGloss:"Độ bóng thay đổi theo lưu lượng",grooveAo:"Vi-AO rãnh giữa các lớp",secHdri:"Ánh sáng môi trường HDR",hdri_studio:"Studio dịu",hdri_daylight:"Ánh sáng tự nhiên",hdri_warm:"Trong nhà ấm",hdriRotation:"Xoay HDR",showHdriBg:"Hiện nền HDR làm mờ",liveRealisticPreview:"Xem trước thực tế (HDR + Bóng đổ)",hdriFallbackWarn:"Tải HDR thất bại; đã chuyển sang ánh sáng dự phòng RoomEnvironment.",roomEnvFallbackTag:" (Dự phòng RoomEnvironment)",secKeyLight:"Ánh sáng chính xiên & bóng lớp in",keyLightAzimuth:"Góc phương vị đèn chính",keyLightElevation:"Góc ngẩng (góc thấp làm rõ vân lớp)",secViewing:"Khoảng cách nhìn vật lý",view_free:"Góc nhìn tự do",screenPpi:"PPI màn hình",renderCta:"Kết xuất ảnh (2× Siêu lấy mẫu)",renderingCta:"Đang kết xuất 2×...",renderHint:"Kết xuất so sánh 2× dưới ánh sáng vật lý và khoảng cách thực, giảm moiré và hỗ trợ xuất PNG.",hudDimensions:"Kích thước (mm)",hudSegments:"Đoạn đùn",hudTriangles:"Số tam giác",hudParseBuild:"Phân tích / Dựng",hudViewFov:"Khoảng cách / FOV",hudFreeView:"Tự do (~{dist}mm) / {fov}°",hudPresetView:"{preset} / FOV {fov}° ({coverage}%)",loadingParsing:"Đang phân tích G-code...",loadingReadingGcode:"Đang đọc G-code đã cắt lớp...",loadingReceivingPct:"Đang nhận G-code ({pct}%)...",loadingReceivingMb:"Đang nhận G-code ({mb} MB)...",loadingParsingFile:"Đang phân tích nền {file}...",loadingGeneratingSample:"Đang tạo và phân tích mẫu đa màu...",loadingReadingFile:"Đang đọc {file}...",loadingRendering:"Đang tải HDR và kết xuất 2×...",errParseFailed:"Phân tích G-code thất bại: {error}",errWorkerFailed:"Lỗi luồng phân tích G-code",errLoadFailed:"Tải G-code thất bại: {error}",errRenderFailed:"Kết xuất thất bại: {error}",emptyTitle:"Chưa có mô hình G-code",emptySubtitle:"Hãy cắt lớp rồi nhấn «Gửi tới kết xuất» hoặc kéo thả tệp .gcode vào đây.",dropTitle:"Thả tệp .gcode vào đây",dropSubtitle:"Hỗ trợ G-code đa màu OrcaSlicer / Bambu Studio / PrusaSlicer",modalTitle:"So sánh ánh sáng thực tế & khoảng cách nhìn",pureResultBtn:"Chỉ xem kết quả",splitCompareBtn:"So sánh chia đôi",exportPngBtn:"Xuất PNG",closeBtn:"Đóng",altBeforeView:"Góc nhìn tương tác gốc",altAfterView:"Ảnh kết xuất thực tế 2×",badgeBefore:"Góc nhìn tương tác",badgeAfter:"Thực tế 2× siêu lấy mẫu",modalViewFree:"Góc nhìn tự do (~{dist}mm)",modalViewPreset:"{preset} · PPI {ppi} · FOV {fov}°",modalRenderStats:"Nội bộ {ssW}×{ssH} → Xuất {w}×{h} ({ms} ms)",webglErrTitle:"Không thể khởi tạo ngữ cảnh WebGL2",webglErrDesc:"GRender yêu cầu tăng tốc phần cứng WebGL2, nhưng môi trường hiện tại không thể tạo ngữ cảnh WebGL2.",webglErrDetail:"Chi tiết: {reason}",webglErrNoContext:"Trình duyệt hoặc WebView nhúng không thể tạo ngữ cảnh WebGL2.",webglErrTipDriver:"Kiểm tra trình điều khiển đồ họa đã cài đặt và hỗ trợ OpenGL / WebGL2.",webglErrTipWin:"Trên Windows, hãy đảm bảo Edge WebView2 đã bật tăng tốc phần cứng GPU.",webglErrTipLinux:"Trên Linux (WebKitGTK), hãy kiểm tra trình điều khiển EGL / Mesa hoặc sandbox GPU.",webglErrTipMac:"Trên macOS, hãy kiểm tra tăng tốc đồ họa hệ thống và trạng thái WKWebView.",simDisclaimer:"Simulation depends heavily on parameters & filament optics; for reference only.",tabMaterial:"Material",tabLighting:"Lighting",tabSurface:"Surface",tabView:"View",matGroupPla:"PLA Series",matGroupEngineering:"General & Engineering",matGroupComposite:"Composite & Specialty",mat_abs:"ABS",mat_asa:"ASA",mat_tpu:"TPU 95A",mat_pa_nylon:"PA Nylon",mat_pc:"PC",mat_cf_filled:"CF-Filled",mat_wood_pla:"Wood PLA",advancedOpticsSummary:"Advanced Optical Coupling",viewingHint:"Locks FOV and camera distance to match true physical viewing scale on your monitor.",vcTop:"Top",vcBottom:"Bottom",vcFront:"Front",vcBack:"Back",vcLeft:"Left",vcRight:"Right",vcIsoTitle:"Isometric / Reset view",modalModeView:"View Mode",modalModeCompare:"Split Compare",zoomFit:"Fit",zoomOriginal:"1:1",zoomInTitle:"Zoom in (+)",zoomOutTitle:"Zoom out (−)",comparePanHint:"Scroll to zoom · Drag divider to compare · Right-drag or Space+Drag to pan",cavityBounceStrength:"Cavity inter-reflection",tdCouplingScale:"TD/h optical coupling",exposure:"Exposure"}},za={...tv,...iv},nv={ca:"ca",cs:"cs",sk:"cs",de:"de",en:"en",es:"es",fr:"fr",hu:"hu",it:"it",ja:"ja",ko:"ko",lt:"lt",nl:"nl",pl:"pl",pt:"pt_BR",ru:"ru",sv:"sv",tr:"tr",uk:"uk",vi:"vi"};function ao(n){let e=(n??"").trim();if(!e&&typeof navigator<"u"&&navigator.language&&(e=navigator.language.trim()),!e)return"en";const t=e.toLowerCase().replace(/-/g,"_");if(t==="zh_tw"||t==="zh_hk"||t==="zh_mo"||t==="zh_hant"||t.startsWith("zh_hant_"))return"zh_TW";if(t==="zh_cn"||t==="zh_sg"||t==="zh_hans"||t.startsWith("zh_hans_")||t==="zh")return"zh_CN";if(t==="pt_br"||t==="pt")return"pt_BR";const i=t.split("_")[0];return nv[i]??"en"}function wc(n){return n==="zh_CN"?"zh-CN":n==="zh_TW"?"zh-TW":n==="pt_BR"?"pt-BR":n}function fi(n,e,t){let r=(za[n]??za.en)[e]??za.en[e]??"";if(t)for(const[a,s]of Object.entries(t))r=r.replaceAll(`{${a}}`,String(s));return r}function rv(n){try{const t=document.createElement("canvas").getContext("webgl2");return t?(t.getExtension("WEBGL_lose_context")?.loseContext(),{ok:!0}):{ok:!1,reason:fi(n,"webglErrNoContext")}}catch(e){return{ok:!1,reason:e instanceof Error?e.message:String(e)}}}function av(n){if(typeof n!="string")return null;const e=n.trim();return/^#[0-9a-fA-F]{6}$/.test(e)?e.toUpperCase():/^#[0-9a-fA-F]{8}$/.test(e)?e.slice(0,7).toUpperCase():/^[0-9a-fA-F]{6}$/.test(e)?`#${e.toUpperCase()}`:null}function Al(n){const e=new URL(n,window.location.href);return e.searchParams.set("_ts",String(Date.now())),e.toString()}function Rl(n,e,t){let i=e;const r=()=>{document.documentElement.lang=wc(i),document.title=fi(i,"pageTitle");const a=t?t.replace(/[<>&"]/g,""):"";n.innerHTML=`
      <div class="webgl-error">
        <div class="webgl-error-card">
          <h1>${fi(i,"webglErrTitle")}</h1>
          <p>${fi(i,"webglErrDesc")}</p>
          ${a?`<p style="color:#94a3b8;font-size:12px;">${fi(i,"webglErrDetail",{reason:a})}</p>`:""}
          <ul>
            <li>${fi(i,"webglErrTipDriver")}</li>
            <li>${fi(i,"webglErrTipWin")}</li>
            <li>${fi(i,"webglErrTipLinux")}</li>
            <li>${fi(i,"webglErrTipMac")}</li>
          </ul>
        </div>
      </div>
    `};r(),window.GRenderBridge={load:async()=>{},clear:()=>{},setActive:()=>{},setLanguage:a=>{i=ao(a),r()},dispose:()=>{}}}const sv={showAllStructures:!1,materialPreset:"pla",tdMode:"normal_pla",filamentTds:[],enableMicroJitter:!0,enableZSeam:!0,flowGlossStrength:.65,grooveAoStrength:.85,cavityBounceStrength:.75,tdCouplingScale:1,exposure:.95,enableGtaoOnRender:!0,hdriPreset:"studio",hdriRotationDeg:35,showHdriBackground:!1,liveRealisticPreview:!0,keyLightAzimuthDeg:42,keyLightElevationDeg:32,viewingDistance:"free",ppi:110},ov={"30cm":"30 cm","50cm":"50 cm","1m":"1 m"},Pl={pla:"mat_pla",matte_pla:"mat_matte_pla",silk_pla:"mat_silk_pla",translucent_pla:"mat_translucent_pla",petg:"mat_petg",abs:"mat_abs",asa:"mat_asa",tpu:"mat_tpu",pa_nylon:"mat_pa_nylon",pc:"mat_pc",cf_filled:"mat_cf_filled",wood_pla:"mat_wood_pla"},lv=[{titleKey:"matGroupPla",ids:["pla","matte_pla","silk_pla","translucent_pla"]},{titleKey:"matGroupEngineering",ids:["petg","abs","asa","tpu","pa_nylon","pc"]},{titleKey:"matGroupComposite",ids:["cf_filled","wood_pla"]}],cv={top:[0,1,0],bottom:[0,-1,0],front:[0,0,1],back:[0,0,-1],right:[1,0,0],left:[-1,0,0]},Cl={studio:"hdri_studio",daylight:"hdri_daylight",warm:"hdri_warm"},Ll={off:"tdModeOff",normal_pla:"tdModeNormal",translucent_pla:"tdModeTranslucent",custom:"tdModeCustom"};class dv{root;locale;settings={...sv};worker;parseRequestId=0;loadSeq=0;sceneCtrl;currentResult=null;currentFilamentColors=[];defaultBaseTds=[];lastStats=null;currentFileName="";currentLayerCount=0;isRendering=!1;isLoadingModel=!1;viewerMode="view";compareSplitPct=50;viewerNatW=1280;viewerNatH=720;viewerFitZoom=1;viewerZoom=1;viewerPanX=0;viewerPanY=0;spaceKeyDown=!1;sidebarCollapsed=!1;disposed=!1;isEmbedded=!1;pendingMeta=null;fetchAbortCtrl=null;windowAbortCtrl=new AbortController;pendingParseResolve=null;pendingParseReject=null;errorToastTimer=null;vcRotMat=new at;vcInvQuat=new di;vcVec=new X;lastVcQuat=new di(NaN,NaN,NaN,NaN);vcTriadReady=!1;vcAxes=[];vcOriginDot=null;vcLastOrder="";tdSliderTimer=null;pendingTdPatch=null;lightSliderRaf=0;pendingLightPatch=null;appShell;filePillText;swatchesEl;hudEl;loadingPill;loadingText;errorToast;emptyStateEl;togglePanelBtn;renderBtn;renderBtnText;fallbackWarnEl;dropOverlay;fileInput;viewCubeEl;vcTriadGroup;modalBackdrop;modalMeta;modeViewBtn;modeCompareBtn;compareStage;compareWrap;compareBeforeWrap;compareBeforeImg;compareAfterImg;compareDivider;compareLeftBadge;compareRightBadge;compareHintPill;zoomPctText;tdFilamentList;constructor(e,t){this.root=e,this.locale=t;const i=new URLSearchParams(window.location.search);this.isEmbedded=i.get("embedded")==="1";const r=i.get("empty")==="1",a=i.get("gcode"),s=i.get("meta");this.worker=new Worker(new URL(""+new URL("gcodeParser.worker-zW-2Hw0t.js",import.meta.url).href,import.meta.url),{type:"module"}),this.worker.onmessage=c=>{if(this.disposed)return;const l=c.data;if(l.id===this.parseRequestId){if(this.setLoading(!1),!l.ok){this.showError(this.tr("errParseFailed",{error:l.error})),this.enterEmptyState(),this.rejectPendingParse(new Error(l.error));return}this.onParsed(l.data),this.resolvePendingParse()}},this.worker.onerror=c=>{if(this.disposed)return;this.setLoading(!1),console.error("Worker error:",c);const l=c.message||this.tr("errWorkerFailed");this.showError(l),this.enterEmptyState(),this.rejectPendingParse(new Error(l))},this.buildDOM(),this.initViewCubeTriad(),this.bindEvents(),this.applyLocale(this.locale);const o=this.root.querySelector("#viewport");this.sceneCtrl=new Qg(o,this.settings,c=>{this.updateHud(c)}),this.sceneCtrl.setCameraChangeListener(c=>{this.syncViewCube(c)}),this.registerBridge(),a&&!r?(this.enterEmptyState(),this.loadFromUrls(a,s??void 0).catch(c=>{console.error("Initial gcode load failed:",c)})):this.isEmbedded||r?this.enterEmptyState():this.loadSampleModel()}tr(e,t){return fi(this.locale,e,t)}viewLabel(e){return e==="free"?this.tr("view_free"):ov[e]}buildDOM(){this.root.innerHTML=`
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
                  ${lv.map(e=>`
                    <div class="mat-group">
                      <div class="mat-group-label" data-i18n="${e.titleKey}"></div>
                      <div class="seg-grid">
                        ${e.ids.map(t=>`<button class="seg-btn ${t===this.settings.materialPreset?"active":""}" data-mat="${t}" data-i18n="${Pl[t]}" type="button"></button>`).join("")}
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
                  ${["studio","daylight","warm"].map(e=>`<button class="seg-btn ${e===this.settings.hdriPreset?"active":""}" data-hdri="${e}" data-i18n="${Cl[e]}" type="button"></button>`).join("")}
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
    `,this.appShell=this.root.querySelector(".app-shell"),this.filePillText=this.root.querySelector("#fileNameText"),this.swatchesEl=this.root.querySelector("#swatches"),this.hudEl=this.root.querySelector("#hud"),this.loadingPill=this.root.querySelector("#loadingPill"),this.loadingText=this.root.querySelector("#loadingText"),this.errorToast=this.root.querySelector("#errorToast"),this.emptyStateEl=this.root.querySelector("#emptyState"),this.togglePanelBtn=this.root.querySelector("#togglePanelBtn"),this.renderBtn=this.root.querySelector("#renderBtn"),this.renderBtnText=this.root.querySelector("#renderBtnText"),this.fallbackWarnEl=this.root.querySelector("#fallbackWarn"),this.dropOverlay=this.root.querySelector("#dropOverlay"),this.fileInput=this.root.querySelector("#fileInput"),this.viewCubeEl=this.root.querySelector("#viewcubeCube"),this.vcTriadGroup=this.root.querySelector("#vcTriadGroup"),this.modalBackdrop=this.root.querySelector("#modalBackdrop"),this.modalMeta=this.root.querySelector("#modalMeta"),this.modeViewBtn=this.root.querySelector("#modeViewBtn"),this.modeCompareBtn=this.root.querySelector("#modeCompareBtn"),this.compareStage=this.root.querySelector("#compareStage"),this.compareWrap=this.root.querySelector("#compareWrap"),this.compareBeforeWrap=this.root.querySelector("#compareBeforeWrap"),this.compareBeforeImg=this.root.querySelector("#compareBeforeImg"),this.compareAfterImg=this.root.querySelector("#compareAfterImg"),this.compareDivider=this.root.querySelector("#compareDivider"),this.compareLeftBadge=this.root.querySelector("#compareLeftBadge"),this.compareRightBadge=this.root.querySelector("#compareRightBadge"),this.compareHintPill=this.root.querySelector("#compareHintPill"),this.zoomPctText=this.root.querySelector("#zoomPctText"),this.tdFilamentList=this.root.querySelector("#tdFilamentList")}bindEvents(){const e=this.root.querySelector("#sidebar");this.togglePanelBtn.addEventListener("click",()=>{this.sidebarCollapsed=!this.sidebarCollapsed,e.classList.toggle("collapsed",this.sidebarCollapsed),this.appShell.classList.toggle("sidebar-collapsed",this.sidebarCollapsed),this.togglePanelBtn.textContent=this.sidebarCollapsed?this.tr("showPanel"):this.tr("hidePanel")}),this.root.querySelector(".sidebar-tabs").addEventListener("click",A=>{const G=A.target.closest("[data-tab]");if(!G)return;const V=G.dataset.tab;this.root.querySelectorAll(".sidebar-tab-btn").forEach(te=>{te.classList.toggle("active",te.dataset.tab===V)}),this.root.querySelectorAll("[data-tab-pane]").forEach(te=>{te.classList.toggle("active",te.dataset.tabPane===V)})}),this.root.querySelector("#viewcubeDock").addEventListener("click",A=>{const G=A.target.closest("[data-vc]");if(G){const V=G.dataset.vc,[te,fe,H]=cv[V];this.sceneCtrl.animateCameraToDirection(new X(te,fe,H));return}A.target.closest("#vcIsoBtn")&&this.sceneCtrl.animateCameraToDirection(new X(.68,.44,.78))}),this.root.querySelector("#sampleBtn").addEventListener("click",()=>this.loadSampleModel()),this.root.querySelector("#openFileBtn").addEventListener("click",()=>this.fileInput.click()),this.root.querySelector("#resetCamBtn").addEventListener("click",()=>this.sceneCtrl.resetCamera()),this.fileInput.addEventListener("change",()=>{const A=this.fileInput.files?.[0];A&&this.loadFile(A),this.fileInput.value=""});let t=0;const i={signal:this.windowAbortCtrl.signal};window.addEventListener("dragenter",A=>{A.preventDefault(),t++,this.dropOverlay.classList.add("visible")},i),window.addEventListener("dragover",A=>A.preventDefault(),i),window.addEventListener("dragleave",()=>{t=Math.max(0,t-1),t===0&&this.dropOverlay.classList.remove("visible")},i),window.addEventListener("drop",A=>{A.preventDefault(),t=0,this.dropOverlay.classList.remove("visible");const G=A.dataTransfer?.files?.[0];G&&this.loadFile(G)},i);const r=this.root.querySelector("#showAllChk");r.addEventListener("change",()=>{this.applySettings({showAllStructures:r.checked})});const a=A=>{const G=this.root.querySelector("#tdModeLabel");G.textContent=this.tr(Ll[A]),this.root.querySelectorAll("[data-tdmode]").forEach(V=>{V.classList.toggle("active",V.dataset.tdmode===A)})},s=A=>{const G=jn[this.settings.materialPreset].tdScale,V=Ga(this.defaultBaseTds,A,G);a(A),this.settings={...this.settings,tdMode:A,filamentTds:V},this.renderTdFilamentSliders(),this.sceneCtrl.updateSettings({tdMode:A,filamentTds:V})};this.root.querySelector("#materialBtns").addEventListener("click",A=>{const G=A.target.closest("[data-mat]");if(!G)return;const V=G.dataset.mat;this.setActiveBtn("#materialBtns",G);const te=jn[V].tdScale,fe=this.settings.tdMode==="off"?"off":this.settings.tdMode==="translucent_pla"||V==="translucent_pla"?"translucent_pla":"normal_pla",H=Ga(this.defaultBaseTds,fe,te);a(fe),this.settings={...this.settings,materialPreset:V,tdMode:fe,filamentTds:H},this.renderTdFilamentSliders(),this.sceneCtrl.updateSettings({materialPreset:V,tdMode:fe,filamentTds:H})}),this.root.querySelector("#tdModeBtns").addEventListener("click",A=>{const G=A.target.closest("[data-tdmode]");if(!G)return;const V=G.dataset.tdmode;s(V)}),this.tdFilamentList.addEventListener("input",A=>{const G=A.target.closest("[data-fil-td]");if(!G)return;const V=Number(G.dataset.filTd),te=Number(G.value),fe=[...this.settings.filamentTds];fe[V]=te;const H=this.tdFilamentList.querySelector(`[data-fil-val="${V}"]`);H&&(H.textContent=`${te.toFixed(1)} mm`),a("custom"),this.scheduleTdPatch({tdMode:"custom",filamentTds:fe})});const o=this.root.querySelector("#microJitterChk");o.addEventListener("change",()=>{this.applySettings({enableMicroJitter:o.checked})});const c=this.root.querySelector("#zSeamChk");c.addEventListener("change",()=>{this.applySettings({enableZSeam:c.checked})});const l=this.root.querySelector("#gtaoChk");l.addEventListener("change",()=>{this.applySettings({enableGtaoOnRender:l.checked})});const d=this.root.querySelector("#flowGlossSlider"),f=this.root.querySelector("#flowGlossVal");d.addEventListener("input",()=>{const A=Number(d.value);f.textContent=`${A}%`,this.scheduleLightPatch({flowGlossStrength:A/100})});const h=this.root.querySelector("#grooveAoSlider"),u=this.root.querySelector("#grooveAoVal");h.addEventListener("input",()=>{const A=Number(h.value);u.textContent=`${A}%`,this.scheduleLightPatch({grooveAoStrength:A/100})});const v=this.root.querySelector("#cavityBounceSlider"),b=this.root.querySelector("#cavityBounceVal");v.addEventListener("input",()=>{const A=Number(v.value);b.textContent=`${A}%`,this.scheduleLightPatch({cavityBounceStrength:A/100})});const g=this.root.querySelector("#tdCouplingSlider"),p=this.root.querySelector("#tdCouplingVal");g.addEventListener("input",()=>{const A=Number(g.value);p.textContent=`${A}%`,this.scheduleTdPatch({tdCouplingScale:A/100})});const y=this.root.querySelector("#exposureSlider"),C=this.root.querySelector("#exposureVal");y.addEventListener("input",()=>{const A=Number(y.value)/100;C.textContent=A.toFixed(2),this.scheduleLightPatch({exposure:A})}),this.root.querySelector("#hdriBtns").addEventListener("click",A=>{const G=A.target.closest("[data-hdri]");if(!G)return;const V=G.dataset.hdri;this.setActiveBtn("#hdriBtns",G),this.applySettings({hdriPreset:V})});const M=this.root.querySelector("#hdriRotSlider"),R=this.root.querySelector("#hdriRotVal");M.addEventListener("input",()=>{const A=Number(M.value);R.textContent=`${A}°`,this.scheduleLightPatch({hdriRotationDeg:A})});const T=this.root.querySelector("#hdriBgChk");T.addEventListener("change",()=>{this.applySettings({showHdriBackground:T.checked})});const m=this.root.querySelector("#livePhotoChk");m.addEventListener("change",()=>{this.applySettings({liveRealisticPreview:m.checked})});const S=this.root.querySelector("#azSlider"),D=this.root.querySelector("#azVal");S.addEventListener("input",()=>{const A=Number(S.value);D.textContent=`${A}°`,this.scheduleLightPatch({keyLightAzimuthDeg:A})});const P=this.root.querySelector("#elSlider"),L=this.root.querySelector("#elVal");P.addEventListener("input",()=>{const A=Number(P.value);L.textContent=`${A}°`,this.scheduleLightPatch({keyLightElevationDeg:A})}),this.root.querySelector("#viewBtns").addEventListener("click",A=>{const G=A.target.closest("[data-view]");if(!G)return;const V=G.dataset.view;this.setActiveBtn("#viewBtns",G),this.applySettings({viewingDistance:V})});const F=this.root.querySelector("#ppiInput"),U=A=>{this.root.querySelectorAll("[data-ppi]").forEach(G=>{G.classList.toggle("active",Number(G.dataset.ppi)===A)})};F.addEventListener("change",()=>{const A=Math.max(60,Math.min(400,Number(F.value)||110));F.value=String(A),U(A),this.applySettings({ppi:A})}),this.root.querySelector(".ppi-presets").addEventListener("click",A=>{const G=A.target.closest("[data-ppi]");if(!G)return;const V=Number(G.dataset.ppi);F.value=String(V),U(V),this.applySettings({ppi:V})}),this.renderBtn.addEventListener("click",()=>void this.handleRenderClick());const w=()=>{this.modalBackdrop.classList.remove("open")};this.root.querySelector("#closeModalBtn").addEventListener("click",w),this.modalBackdrop.addEventListener("click",A=>{A.target===this.modalBackdrop&&w()}),window.addEventListener("keydown",A=>{A.code==="Space"&&(this.spaceKeyDown=!0),A.key==="Escape"&&this.modalBackdrop.classList.contains("open")&&w()},i),window.addEventListener("keyup",A=>{A.code==="Space"&&(this.spaceKeyDown=!1)},i),this.modeViewBtn.addEventListener("click",()=>{this.viewerMode="view",this.syncViewerModeUi()}),this.modeCompareBtn.addEventListener("click",()=>{this.viewerMode="compare",this.syncViewerModeUi()}),this.root.querySelector("#zoomInBtn").addEventListener("click",()=>{this.zoomViewerAt(this.viewerZoom*1.25)}),this.root.querySelector("#zoomOutBtn").addEventListener("click",()=>{this.zoomViewerAt(this.viewerZoom/1.25)}),this.root.querySelector("#zoom100Btn").addEventListener("click",()=>{this.zoomViewerAt(1)}),this.root.querySelector("#zoomFitBtn").addEventListener("click",()=>{this.fitViewerToStage()}),this.root.querySelector("#downloadPngBtn").addEventListener("click",()=>{if(!this.currentResult)return;const A=document.createElement("a");A.href=this.currentResult.afterDataUrl,A.download=`grender-${this.currentResult.hdriPreset}-${this.currentResult.materialPreset}-${this.currentResult.viewing.preset}.png`,A.click()}),this.compareStage.addEventListener("contextmenu",A=>{this.viewerMode==="compare"&&A.preventDefault()}),this.compareStage.addEventListener("wheel",A=>{if(!this.modalBackdrop.classList.contains("open"))return;A.preventDefault();const G=A.deltaY<0?1.15:1/1.15;this.zoomViewerAt(this.viewerZoom*G,A.clientX,A.clientY)},{passive:!1}),this.compareStage.addEventListener("dblclick",A=>{this.viewerMode==="view"&&(Math.abs(this.viewerZoom-this.viewerFitZoom)<.03?this.zoomViewerAt(2,A.clientX,A.clientY):this.fitViewerToStage())});let N="none",B=0,z=0;const Q=A=>{const G=this.compareWrap.getBoundingClientRect();if(G.width<=0)return;const V=Math.max(0,Math.min(100,(A-G.left)/G.width*100));this.compareSplitPct=V,this.updateCompareSplit(V)};this.compareStage.addEventListener("pointerdown",A=>{B=A.clientX,z=A.clientY,(this.viewerMode==="view"?A.button===0||A.button===1||A.button===2:A.button===1||A.button===2||A.button===0&&this.spaceKeyDown)?(N="pan",this.compareStage.classList.add("panning")):this.viewerMode==="compare"&&A.button===0&&(N="split",Q(A.clientX))}),window.addEventListener("pointermove",A=>{N!=="none"&&(N==="pan"?(this.viewerPanX+=A.clientX-B,this.viewerPanY+=A.clientY-z,B=A.clientX,z=A.clientY,this.applyViewerTransform()):N==="split"&&Q(A.clientX))},i),window.addEventListener("pointerup",()=>{N==="pan"&&this.compareStage.classList.remove("panning"),N="none"},i)}setActiveBtn(e,t){this.root.querySelectorAll(`${e} .seg-btn`).forEach(i=>i.classList.remove("active")),t.classList.add("active")}renderTdFilamentSliders(){this.tdFilamentList.innerHTML=this.currentFilamentColors.map((e,t)=>{const i=this.settings.filamentTds[t]??0;return`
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
        `}).join("")}applySettings(e){this.tdSliderTimer!==null&&(window.clearTimeout(this.tdSliderTimer),this.tdSliderTimer=null,this.pendingTdPatch=null),this.settings={...this.settings,...e},this.sceneCtrl.updateSettings(e)}scheduleTdPatch(e){this.settings={...this.settings,...e},this.pendingTdPatch={...this.pendingTdPatch??{},...e},this.tdSliderTimer===null&&(this.tdSliderTimer=window.setTimeout(()=>{this.tdSliderTimer=null;const t=this.pendingTdPatch;this.pendingTdPatch=null,t&&!this.disposed&&this.sceneCtrl.updateSettings(t)},40))}scheduleLightPatch(e){this.settings={...this.settings,...e},this.pendingLightPatch={...this.pendingLightPatch??{},...e},this.lightSliderRaf===0&&(this.lightSliderRaf=requestAnimationFrame(()=>{this.lightSliderRaf=0;const t=this.pendingLightPatch;this.pendingLightPatch=null,t&&!this.disposed&&this.sceneCtrl.updateSettings(t)}))}setLoading(e,t){this.loadingText.textContent=t??this.tr("loadingParsing"),this.loadingPill.classList.toggle("visible",e)}applyLocale(e){this.locale=ao(e),document.documentElement.lang=wc(this.locale),document.title=this.tr("pageTitle"),this.root.querySelectorAll("[data-i18n]").forEach(r=>{const a=r.dataset.i18n;a&&(r.textContent=this.tr(a))}),this.root.querySelectorAll("[data-i18n-title]").forEach(r=>{const a=r.dataset.i18nTitle;a&&(r.title=this.tr(a))}),this.root.querySelectorAll("[data-i18n-alt]").forEach(r=>{const a=r.dataset.i18nAlt;a&&(r.alt=this.tr(a))});const t=this.root.querySelector('[data-view="free"]');t&&(t.textContent=this.tr("view_free")),this.togglePanelBtn.textContent=this.sidebarCollapsed?this.tr("showPanel"):this.tr("hidePanel"),this.renderBtnText.textContent=this.isRendering?this.tr("renderingCta"):this.tr("renderCta");const i=this.root.querySelector("#tdModeLabel");i&&(i.textContent=this.tr(Ll[this.settings.tdMode])),this.currentFileName?this.filePillText.textContent=`${this.currentFileName} (${this.tr("layersSuffix",{count:this.currentLayerCount})})`:this.isLoadingModel?this.filePillText.textContent=this.tr("loadingGcode"):this.filePillText.textContent=this.tr("noModel"),this.lastStats?this.updateHud(this.lastStats):this.renderEmptyHud(),this.currentResult&&this.modalBackdrop.classList.contains("open")&&this.updateModalMetaText(this.currentResult)}renderEmptyHud(){this.hudEl.innerHTML=`
      <div class="hud-row"><span>${this.tr("hudDimensions")}</span><strong>--</strong></div>
      <div class="hud-row"><span>${this.tr("hudSegments")}</span><strong>--</strong></div>
      <div class="hud-row"><span>${this.tr("hudTriangles")}</span><strong>--</strong></div>
      <div class="hud-row"><span>${this.tr("hudParseBuild")}</span><strong>--</strong></div>
      <div class="hud-row"><span>${this.tr("hudViewFov")}</span><strong>--</strong></div>
    `}showError(e){this.errorToast.textContent=e,this.errorToast.classList.add("visible"),this.errorToastTimer!==null&&window.clearTimeout(this.errorToastTimer),this.errorToastTimer=window.setTimeout(()=>{this.errorToast.classList.remove("visible"),this.errorToastTimer=null},6e3)}setEmptyState(e){this.emptyStateEl.classList.toggle("visible",e),this.renderBtn.disabled=e}enterEmptyState(){this.pendingMeta=null,this.currentFilamentColors=[],this.defaultBaseTds=[],this.currentFileName="",this.currentLayerCount=0,this.lastStats=null,this.isLoadingModel=!1,this.filePillText.textContent=this.tr("noModel"),this.swatchesEl.innerHTML="",this.tdFilamentList.innerHTML="",this.renderEmptyHud(),this.sceneCtrl.clearModel(),this.setEmptyState(!0)}resolvePendingParse(){this.pendingParseResolve?.(),this.pendingParseResolve=null,this.pendingParseReject=null}rejectPendingParse(e){this.pendingParseReject?.(e),this.pendingParseResolve=null,this.pendingParseReject=null}registerBridge(){window.GRenderBridge={load:(e,t)=>this.loadFromUrls(e,t),clear:()=>this.clearScene(),setActive:e=>{this.disposed||this.sceneCtrl.setActive(!!e)},setLanguage:e=>{this.disposed||this.applyLocale(e)},dispose:()=>this.dispose()}}clearScene(){this.disposed||(this.loadSeq++,this.parseRequestId++,this.fetchAbortCtrl?.abort(),this.fetchAbortCtrl=null,this.setLoading(!1),this.rejectPendingParse(new Error("Cancelled")),this.enterEmptyState())}async fetchMetaSafely(e,t){if(!e)return null;try{const i=await fetch(Al(e),{cache:"no-store",signal:t});if(!i.ok)return null;const r=await i.json();return!r||typeof r!="object"?null:r}catch{return null}}async loadFromUrls(e,t){if(this.disposed)return;const i=++this.loadSeq;this.fetchAbortCtrl?.abort(),this.rejectPendingParse(new Error("Superseded by newer G-code load"));const r=new AbortController;this.fetchAbortCtrl=r,this.sceneCtrl.clearModel(),this.currentFileName="",this.currentLayerCount=0,this.lastStats=null,this.isLoadingModel=!0,this.setEmptyState(!1),this.filePillText.textContent=this.tr("loadingGcode"),this.swatchesEl.innerHTML="",this.setLoading(!0,this.tr("loadingReadingGcode"));try{const a=this.fetchMetaSafely(t,r.signal),s=await fetch(Al(e),{cache:"no-store",signal:r.signal});if(!s.ok)throw new Error(`HTTP ${s.status} ${s.statusText}`);const o=s.headers.get("content-length"),c=o?Number(o):0;let l="";if(s.body&&typeof s.body.getReader=="function"){const h=s.body.getReader(),u=new TextDecoder("utf-8"),v=[];let b=0;for(;;){const{done:g,value:p}=await h.read();if(g)break;if(i!==this.loadSeq||this.disposed)return;if(p)if(b+=p.byteLength,v.push(u.decode(p,{stream:!0})),c>0){const y=Math.min(100,Math.round(b/c*100));this.setLoading(!0,this.tr("loadingReceivingPct",{pct:y}))}else{const y=(b/1048576).toFixed(1);this.setLoading(!0,this.tr("loadingReceivingMb",{mb:y}))}}v.push(u.decode()),l=v.join("")}else l=await s.text();if(i!==this.loadSeq||this.disposed)return;const d=await a;if(i!==this.loadSeq||this.disposed)return;d&&typeof d.language=="string"&&d.language.trim().length>0&&this.applyLocale(d.language),this.pendingMeta=d;const f=d&&typeof d.fileName=="string"&&d.fileName.trim().length>0?d.fileName.trim():"job.gcode";this.setLoading(!0,this.tr("loadingParsingFile",{file:f})),await new Promise((h,u)=>{this.pendingParseResolve=h,this.pendingParseReject=u,this.dispatchWorkerParse(l,f)})}catch(a){if(r.signal.aborted||i!==this.loadSeq||this.disposed)return;this.isLoadingModel=!1,this.setLoading(!1);const s=a instanceof Error?a.message:String(a);throw this.showError(this.tr("errLoadFailed",{error:s})),this.enterEmptyState(),a}}loadSampleModel(){this.pendingMeta=null,this.isLoadingModel=!0,this.filePillText.textContent=this.tr("generatingSample"),this.setEmptyState(!1),this.setLoading(!0,this.tr("loadingGeneratingSample"));const e=ev();this.dispatchWorkerParse(e,"Sample_MultiColor_Tower_40mm.gcode")}async loadFile(e){this.pendingMeta=null,this.isLoadingModel=!0,this.setEmptyState(!1),this.setLoading(!0,this.tr("loadingReadingFile",{file:e.name}));const t=await e.text();this.setLoading(!0,this.tr("loadingParsingFile",{file:e.name})),this.dispatchWorkerParse(t,e.name)}dispatchWorkerParse(e,t){const r={id:++this.parseRequestId,text:e,fileName:t};this.worker.postMessage(r)}onParsed(e){const t=this.pendingMeta;if(this.pendingMeta=null,t){if(typeof t.fileName=="string"&&t.fileName.trim().length>0&&(e.fileName=t.fileName.trim()),Array.isArray(t.filamentColors)&&t.filamentColors.length>0){const o=[...e.filamentColors];t.filamentColors.forEach((c,l)=>{const d=av(c);d&&(o[l]=d)}),e.filamentColors=o}typeof t.layerHeight=="number"&&Number.isFinite(t.layerHeight)&&t.layerHeight>.02&&t.layerHeight<1.5&&(e.defaultLayerHeight>.02&&e.defaultLayerHeight<1.5||(e.defaultLayerHeight=t.layerHeight))}this.isLoadingModel=!1,this.currentFileName=e.fileName,this.currentLayerCount=e.layerCount,this.setEmptyState(!1),this.filePillText.textContent=`${e.fileName} (${this.tr("layersSuffix",{count:e.layerCount})})`,this.swatchesEl.innerHTML=e.filamentColors.slice(0,8).map(o=>`<span class="swatch" style="background:${o}" title="${o}"></span>`).join(""),this.currentFilamentColors=e.filamentColors;const i=Wg(e.filamentColors);t&&Array.isArray(t.filamentTds)&&t.filamentTds.forEach((o,c)=>{c<i.length&&typeof o=="number"&&Number.isFinite(o)&&o>0&&(i[c]=Math.max(.1,Math.min(8,+o.toFixed(2))))}),this.defaultBaseTds=i;const r=this.settings.tdMode==="off"?"off":this.settings.tdMode==="translucent_pla"?"translucent_pla":"normal_pla",a=jn[this.settings.materialPreset].tdScale,s=Ga(this.defaultBaseTds,r,a);this.settings={...this.settings,tdMode:r,filamentTds:s},this.renderTdFilamentSliders(),this.sceneCtrl.updateSettings({tdMode:r,filamentTds:s}),this.sceneCtrl.setParsedData(e)}dispose(){this.disposed||(this.disposed=!0,this.fetchAbortCtrl?.abort(),this.fetchAbortCtrl=null,this.windowAbortCtrl.abort(),this.errorToastTimer!==null&&(window.clearTimeout(this.errorToastTimer),this.errorToastTimer=null),this.tdSliderTimer!==null&&(window.clearTimeout(this.tdSliderTimer),this.tdSliderTimer=null),this.lightSliderRaf!==0&&(cancelAnimationFrame(this.lightSliderRaf),this.lightSliderRaf=0),this.rejectPendingParse(new Error("Disposed")),this.worker.terminate(),this.sceneCtrl.dispose())}updateHud(e){this.lastStats=e;const t=e.viewing.preset==="free"?this.tr("hudFreeView",{dist:e.viewing.distanceMm,fov:e.viewing.fovDeg}):this.tr("hudPresetView",{preset:this.viewLabel(e.viewing.preset),fov:e.viewing.fovDeg,coverage:e.viewing.apparentCoveragePct});this.hudEl.innerHTML=`
      <div class="hud-row"><span>${this.tr("hudDimensions")}</span><strong>${e.sizeXMm} × ${e.sizeZMm} × ${e.sizeYMm}</strong></div>
      <div class="hud-row"><span>${this.tr("hudSegments")}</span><strong>${e.visibleSegments.toLocaleString()} / ${e.totalSegments.toLocaleString()}</strong></div>
      <div class="hud-row"><span>${this.tr("hudTriangles")}</span><strong>${e.triangleCount.toLocaleString()}</strong></div>
      <div class="hud-row"><span>${this.tr("hudParseBuild")}</span><strong>${e.parseTimeMs} ms / ${e.buildTimeMs} ms</strong></div>
      <div class="hud-row"><span>${this.tr("hudViewFov")}</span><strong>${t}</strong></div>
    `,this.fallbackWarnEl.style.display=e.hdriFallbackActive?"block":"none"}initViewCubeTriad(){if(!this.vcTriadGroup||this.vcTriadReady)return;const e="http://www.w3.org/2000/svg",t=[{label:"X",color:"#ef4444",dx:1,dy:0,dz:0},{label:"Y",color:"#22c55e",dx:0,dy:0,dz:-1},{label:"Z",color:"#3b82f6",dx:0,dy:1,dz:0}];this.vcAxes=t.map(r=>{const a=document.createElementNS(e,"line");a.setAttribute("x1","22"),a.setAttribute("y1","22"),a.setAttribute("stroke",r.color),a.setAttribute("stroke-width","1.8"),a.setAttribute("stroke-linecap","round");const s=document.createElementNS(e,"text");return s.setAttribute("fill",r.color),s.setAttribute("font-size","8"),s.setAttribute("font-weight","700"),s.setAttribute("text-anchor","middle"),s.textContent=r.label,this.vcTriadGroup.appendChild(a),this.vcTriadGroup.appendChild(s),{label:r.label,dx:r.dx,dy:r.dy,dz:r.dz,line:a,text:s,px:22,py:22,depth:0}});const i=document.createElementNS(e,"circle");i.setAttribute("cx","22"),i.setAttribute("cy","22"),i.setAttribute("r","2"),i.setAttribute("fill","#e2e8f0"),this.vcTriadGroup.appendChild(i),this.vcOriginDot=i,this.vcTriadReady=!0,this.vcLastOrder=""}syncViewCube(e){if(!this.viewCubeEl||!this.vcTriadGroup||(this.vcTriadReady||this.initViewCubeTriad(),Math.abs(e.dot(this.lastVcQuat))>.999999))return;this.lastVcQuat.copy(e),this.vcRotMat.makeRotationFromQuaternion(e).transpose();const t=this.vcRotMat.elements;this.viewCubeEl.style.transform=`matrix3d(${t[0].toFixed(4)},${(-t[1]).toFixed(4)},${t[2].toFixed(4)},0,${(-t[4]).toFixed(4)},${t[5].toFixed(4)},${(-t[6]).toFixed(4)},0,${t[8].toFixed(4)},${(-t[9]).toFixed(4)},${t[10].toFixed(4)},0,0,0,0,1)`,this.vcInvQuat.copy(e).invert();for(let a=0;a<this.vcAxes.length;a++){const s=this.vcAxes[a];this.vcVec.set(s.dx,s.dy,s.dz).applyQuaternion(this.vcInvQuat),s.px=22+this.vcVec.x*14,s.py=22-this.vcVec.y*14,s.depth=this.vcVec.z,s.line.setAttribute("x2",s.px.toFixed(1)),s.line.setAttribute("y2",s.py.toFixed(1)),s.text.setAttribute("x",(22+(s.px-22)*1.24).toFixed(1)),s.text.setAttribute("y",(22+(s.py-22)*1.24+3).toFixed(1))}const i=[...this.vcAxes].sort((a,s)=>a.depth-s.depth),r=i[0].label+i[1].label+i[2].label;if(r!==this.vcLastOrder){this.vcLastOrder=r;for(let a=0;a<i.length;a++)this.vcTriadGroup.appendChild(i[a].line),this.vcTriadGroup.appendChild(i[a].text);this.vcOriginDot&&this.vcTriadGroup.appendChild(this.vcOriginDot)}}async handleRenderClick(){this.isRendering=!0,this.renderBtn.disabled=!0,this.renderBtnText.textContent=this.tr("renderingCta"),this.setLoading(!0,this.tr("loadingRendering"));try{const e=await this.sceneCtrl.renderSupersampledComparison();this.currentResult=e,this.showComparisonModal(e)}catch(e){console.error("Render failed:",e),this.showError(this.tr("errRenderFailed",{error:e instanceof Error?e.message:String(e)}))}finally{this.isRendering=!1,this.renderBtn.disabled=!1,this.renderBtnText.textContent=this.tr("renderCta"),this.setLoading(!1)}}updateModalMetaText(e){const t=e.viewing.preset==="free"?this.tr("modalViewFree",{dist:e.viewing.distanceMm}):this.tr("modalViewPreset",{preset:this.viewLabel(e.viewing.preset),ppi:this.settings.ppi,fov:e.viewing.fovDeg}),i=e.tdMode==="off"||!e.tdSummary?this.tr("tdOffSummary"):e.tdSummary,r=this.tr(Pl[e.materialPreset]),a=this.tr(Cl[e.hdriPreset]),s=e.usedFallbackHdri?this.tr("roomEnvFallbackTag"):"",o=this.tr("modalRenderStats",{ssW:e.supersampleWidth,ssH:e.supersampleHeight,w:e.width,h:e.height,ms:e.renderTimeMs});this.modalMeta.textContent=`${a}${s} · Neutral${e.usedGtao?"+GTAO":""} · ${r} (${i}) · ${t} · ${o}`}applyViewerTransform(){this.compareWrap.style.width=`${this.viewerNatW}px`,this.compareWrap.style.height=`${this.viewerNatH}px`,this.compareWrap.style.transform=`translate(${this.viewerPanX.toFixed(2)}px, ${this.viewerPanY.toFixed(2)}px) scale(${this.viewerZoom.toFixed(5)})`,this.zoomPctText.textContent=`${Math.round(this.viewerZoom*100)}%`}fitViewerToStage(){const e=Math.max(100,this.compareStage.clientWidth),t=Math.max(100,this.compareStage.clientHeight),i=Math.min((e-28)/this.viewerNatW,(t-28)/this.viewerNatH,1);this.viewerFitZoom=Math.max(.25,i),this.viewerZoom=this.viewerFitZoom,this.viewerPanX=(e-this.viewerNatW*this.viewerZoom)*.5,this.viewerPanY=(t-this.viewerNatH*this.viewerZoom)*.5,this.applyViewerTransform()}zoomViewerAt(e,t,i){const r=Math.min(.5,this.viewerFitZoom),a=Math.max(r,Math.min(8,e)),s=this.compareStage.getBoundingClientRect(),o=t!==void 0?t-s.left:s.width*.5,c=i!==void 0?i-s.top:s.height*.5,l=(o-this.viewerPanX)/this.viewerZoom,d=(c-this.viewerPanY)/this.viewerZoom;this.viewerZoom=a,this.viewerPanX=o-l*a,this.viewerPanY=c-d*a,this.applyViewerTransform()}syncViewerModeUi(){const e=this.viewerMode==="compare";this.modeViewBtn.classList.toggle("active",!e),this.modeCompareBtn.classList.toggle("active",e),this.compareStage.classList.toggle("compare-active",e),this.compareBeforeWrap.style.display=e?"block":"none",this.compareLeftBadge.style.display=e&&this.compareSplitPct>=8?"block":"none",this.compareRightBadge.style.display=e?"block":"none",this.compareHintPill.style.display=e?"block":"none",e?this.updateCompareSplit(this.compareSplitPct):this.compareDivider.style.display="none"}showComparisonModal(e){this.compareAfterImg.src=e.afterDataUrl,this.compareBeforeImg.src=e.beforeDataUrl,this.viewerNatW=Math.max(1,e.width),this.viewerNatH=Math.max(1,e.height),this.viewerMode="view",this.compareSplitPct=50,this.updateModalMetaText(e),this.modalBackdrop.classList.add("open"),this.syncViewerModeUi(),requestAnimationFrame(()=>this.fitViewerToStage())}updateCompareSplit(e){const t=Math.max(0,Math.min(100,e));this.compareBeforeWrap.style.clipPath=`inset(0 ${100-t}% 0 0)`,this.compareDivider.style.left=`${t}%`;const i=this.viewerMode==="compare";this.compareDivider.style.display=i&&t>.5&&t<99.5?"block":"none",this.compareLeftBadge.style.display=i&&t>=8?"block":"none"}}const Va=document.querySelector("#app"),$r=ao(new URLSearchParams(window.location.search).get("lang")),Dl=rv($r);if(!Dl.ok)Rl(Va,$r,Dl.reason);else try{new dv(Va,$r)}catch(n){Rl(Va,$r,n instanceof Error?n.message:String(n))}

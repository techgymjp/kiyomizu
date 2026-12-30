(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const a of document.querySelectorAll('link[rel="modulepreload"]'))i(a);new MutationObserver(a=>{for(const r of a)if(r.type==="childList")for(const s of r.addedNodes)s.tagName==="LINK"&&s.rel==="modulepreload"&&i(s)}).observe(document,{childList:!0,subtree:!0});function e(a){const r={};return a.integrity&&(r.integrity=a.integrity),a.referrerPolicy&&(r.referrerPolicy=a.referrerPolicy),a.crossOrigin==="use-credentials"?r.credentials="include":a.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function i(a){if(a.ep)return;a.ep=!0;const r=e(a);fetch(a.href,r)}})();/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const fc="180",rf=0,Xc=1,sf=2,Gu=1,Hu=2,Jn=3,Ti=0,tn=1,Sn=2,Mi=0,Pa=1,La=2,qc=3,$c=4,of=5,Gi=100,lf=101,cf=102,hf=103,uf=104,df=200,ff=201,pf=202,mf=203,ll=204,cl=205,gf=206,_f=207,vf=208,xf=209,yf=210,Mf=211,bf=212,Sf=213,wf=214,hl=0,ul=1,dl=2,Na=3,fl=4,pl=5,ml=6,gl=7,Zs=0,Tf=1,Ef=2,bi=0,Af=1,Rf=2,Cf=3,Vu=4,Pf=5,Lf=6,Df=7,Wu=300,Fa=301,Oa=302,_l=303,vl=304,Js=306,xl=1e3,Wi=1001,yl=1002,mn=1003,If=1004,Vr=1005,Nn=1006,co=1007,xi=1008,zn=1009,Xu=1010,qu=1011,xr=1012,pc=1013,ji=1014,Fn=1015,Ur=1016,mc=1017,gc=1018,yr=1020,$u=35902,Ku=35899,ju=1021,Yu=1022,Cn=1023,Mr=1026,br=1027,_c=1028,vc=1029,Zu=1030,xc=1031,yc=1033,Ds=33776,Is=33777,Us=33778,Ns=33779,Ml=35840,bl=35841,Sl=35842,wl=35843,Tl=36196,El=37492,Al=37496,Rl=37808,Cl=37809,Pl=37810,Ll=37811,Dl=37812,Il=37813,Ul=37814,Nl=37815,Fl=37816,Ol=37817,kl=37818,zl=37819,Bl=37820,Gl=37821,Hl=36492,Vl=36494,Wl=36495,Xl=36283,ql=36284,$l=36285,Kl=36286,Uf=3200,Nf=3201,Qs=0,Ff=1,vi="",Fe="srgb",ka="srgb-linear",zs="linear",ue="srgb",ea=7680,Kc=519,Of=512,kf=513,zf=514,Ju=515,Bf=516,Gf=517,Hf=518,Vf=519,jl=35044,jc=35048,Yc="300 es",On=2e3,Bs=2001;class qa{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){const i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){const i=this._listeners;if(i===void 0)return;const a=i[t];if(a!==void 0){const r=a.indexOf(e);r!==-1&&a.splice(r,1)}}dispatchEvent(t){const e=this._listeners;if(e===void 0)return;const i=e[t.type];if(i!==void 0){t.target=this;const a=i.slice(0);for(let r=0,s=a.length;r<s;r++)a[r].call(this,t);t.target=null}}}const Ke=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let Zc=1234567;const mr=Math.PI/180,Sr=180/Math.PI;function ei(){const n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Ke[n&255]+Ke[n>>8&255]+Ke[n>>16&255]+Ke[n>>24&255]+"-"+Ke[t&255]+Ke[t>>8&255]+"-"+Ke[t>>16&15|64]+Ke[t>>24&255]+"-"+Ke[e&63|128]+Ke[e>>8&255]+"-"+Ke[e>>16&255]+Ke[e>>24&255]+Ke[i&255]+Ke[i>>8&255]+Ke[i>>16&255]+Ke[i>>24&255]).toLowerCase()}function Zt(n,t,e){return Math.max(t,Math.min(e,n))}function Mc(n,t){return(n%t+t)%t}function Wf(n,t,e,i,a){return i+(n-t)*(a-i)/(e-t)}function Xf(n,t,e){return n!==t?(e-n)/(t-n):0}function gr(n,t,e){return(1-e)*n+e*t}function qf(n,t,e,i){return gr(n,t,1-Math.exp(-e*i))}function $f(n,t=1){return t-Math.abs(Mc(n,t*2)-t)}function Kf(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*(3-2*n))}function jf(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*n*(n*(n*6-15)+10))}function Yf(n,t){return n+Math.floor(Math.random()*(t-n+1))}function Zf(n,t){return n+Math.random()*(t-n)}function Jf(n){return n*(.5-Math.random())}function Qf(n){n!==void 0&&(Zc=n);let t=Zc+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function tp(n){return n*mr}function ep(n){return n*Sr}function np(n){return(n&n-1)===0&&n!==0}function ip(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function ap(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function rp(n,t,e,i,a){const r=Math.cos,s=Math.sin,o=r(e/2),l=s(e/2),c=r((t+i)/2),h=s((t+i)/2),u=r((t-i)/2),d=s((t-i)/2),p=r((i-t)/2),g=s((i-t)/2);switch(a){case"XYX":n.set(o*h,l*u,l*d,o*c);break;case"YZY":n.set(l*d,o*h,l*u,o*c);break;case"ZXZ":n.set(l*u,l*d,o*h,o*c);break;case"XZX":n.set(o*h,l*g,l*p,o*c);break;case"YXY":n.set(l*p,o*h,l*g,o*c);break;case"ZYZ":n.set(l*g,l*p,o*h,o*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+a)}}function Rn(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function ce(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}const Xe={DEG2RAD:mr,RAD2DEG:Sr,generateUUID:ei,clamp:Zt,euclideanModulo:Mc,mapLinear:Wf,inverseLerp:Xf,lerp:gr,damp:qf,pingpong:$f,smoothstep:Kf,smootherstep:jf,randInt:Yf,randFloat:Zf,randFloatSpread:Jf,seededRandom:Qf,degToRad:tp,radToDeg:ep,isPowerOfTwo:np,ceilPowerOfTwo:ip,floorPowerOfTwo:ap,setQuaternionFromProperEuler:rp,normalize:ce,denormalize:Rn};class Bt{constructor(t=0,e=0){Bt.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,i=this.y,a=t.elements;return this.x=a[0]*e+a[3]*i+a[6],this.y=a[1]*e+a[4]*i+a[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Zt(this.x,t.x,e.x),this.y=Zt(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Zt(this.x,t,e),this.y=Zt(this.y,t,e),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Zt(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const i=this.dot(t)/e;return Math.acos(Zt(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const i=Math.cos(e),a=Math.sin(e),r=this.x-t.x,s=this.y-t.y;return this.x=r*i-s*a+t.x,this.y=r*a+s*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Nr{constructor(t=0,e=0,i=0,a=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=a}static slerpFlat(t,e,i,a,r,s,o){let l=i[a+0],c=i[a+1],h=i[a+2],u=i[a+3];const d=r[s+0],p=r[s+1],g=r[s+2],v=r[s+3];if(o===0){t[e+0]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u;return}if(o===1){t[e+0]=d,t[e+1]=p,t[e+2]=g,t[e+3]=v;return}if(u!==v||l!==d||c!==p||h!==g){let m=1-o;const f=l*d+c*p+h*g+u*v,y=f>=0?1:-1,x=1-f*f;if(x>Number.EPSILON){const T=Math.sqrt(x),E=Math.atan2(T,f*y);m=Math.sin(m*E)/T,o=Math.sin(o*E)/T}const _=o*y;if(l=l*m+d*_,c=c*m+p*_,h=h*m+g*_,u=u*m+v*_,m===1-o){const T=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=T,c*=T,h*=T,u*=T}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,i,a,r,s){const o=i[a],l=i[a+1],c=i[a+2],h=i[a+3],u=r[s],d=r[s+1],p=r[s+2],g=r[s+3];return t[e]=o*g+h*u+l*p-c*d,t[e+1]=l*g+h*d+c*u-o*p,t[e+2]=c*g+h*p+o*d-l*u,t[e+3]=h*g-o*u-l*d-c*p,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,a){return this._x=t,this._y=e,this._z=i,this._w=a,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const i=t._x,a=t._y,r=t._z,s=t._order,o=Math.cos,l=Math.sin,c=o(i/2),h=o(a/2),u=o(r/2),d=l(i/2),p=l(a/2),g=l(r/2);switch(s){case"XYZ":this._x=d*h*u+c*p*g,this._y=c*p*u-d*h*g,this._z=c*h*g+d*p*u,this._w=c*h*u-d*p*g;break;case"YXZ":this._x=d*h*u+c*p*g,this._y=c*p*u-d*h*g,this._z=c*h*g-d*p*u,this._w=c*h*u+d*p*g;break;case"ZXY":this._x=d*h*u-c*p*g,this._y=c*p*u+d*h*g,this._z=c*h*g+d*p*u,this._w=c*h*u-d*p*g;break;case"ZYX":this._x=d*h*u-c*p*g,this._y=c*p*u+d*h*g,this._z=c*h*g-d*p*u,this._w=c*h*u+d*p*g;break;case"YZX":this._x=d*h*u+c*p*g,this._y=c*p*u+d*h*g,this._z=c*h*g-d*p*u,this._w=c*h*u-d*p*g;break;case"XZY":this._x=d*h*u-c*p*g,this._y=c*p*u-d*h*g,this._z=c*h*g+d*p*u,this._w=c*h*u+d*p*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+s)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const i=e/2,a=Math.sin(i);return this._x=t.x*a,this._y=t.y*a,this._z=t.z*a,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,i=e[0],a=e[4],r=e[8],s=e[1],o=e[5],l=e[9],c=e[2],h=e[6],u=e[10],d=i+o+u;if(d>0){const p=.5/Math.sqrt(d+1);this._w=.25/p,this._x=(h-l)*p,this._y=(r-c)*p,this._z=(s-a)*p}else if(i>o&&i>u){const p=2*Math.sqrt(1+i-o-u);this._w=(h-l)/p,this._x=.25*p,this._y=(a+s)/p,this._z=(r+c)/p}else if(o>u){const p=2*Math.sqrt(1+o-i-u);this._w=(r-c)/p,this._x=(a+s)/p,this._y=.25*p,this._z=(l+h)/p}else{const p=2*Math.sqrt(1+u-i-o);this._w=(s-a)/p,this._x=(r+c)/p,this._y=(l+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Zt(this.dot(t),-1,1)))}rotateTowards(t,e){const i=this.angleTo(t);if(i===0)return this;const a=Math.min(1,e/i);return this.slerp(t,a),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const i=t._x,a=t._y,r=t._z,s=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=i*h+s*o+a*c-r*l,this._y=a*h+s*l+r*o-i*c,this._z=r*h+s*c+i*l-a*o,this._w=s*h-i*o-a*l-r*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const i=this._x,a=this._y,r=this._z,s=this._w;let o=s*t._w+i*t._x+a*t._y+r*t._z;if(o<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,o=-o):this.copy(t),o>=1)return this._w=s,this._x=i,this._y=a,this._z=r,this;const l=1-o*o;if(l<=Number.EPSILON){const p=1-e;return this._w=p*s+e*this._w,this._x=p*i+e*this._x,this._y=p*a+e*this._y,this._z=p*r+e*this._z,this.normalize(),this}const c=Math.sqrt(l),h=Math.atan2(c,o),u=Math.sin((1-e)*h)/c,d=Math.sin(e*h)/c;return this._w=s*u+this._w*d,this._x=i*u+this._x*d,this._y=a*u+this._y*d,this._z=r*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),a=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(a*Math.sin(t),a*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class L{constructor(t=0,e=0,i=0){L.prototype.isVector3=!0,this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Jc.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Jc.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,i=this.y,a=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*a,this.y=r[1]*e+r[4]*i+r[7]*a,this.z=r[2]*e+r[5]*i+r[8]*a,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,i=this.y,a=this.z,r=t.elements,s=1/(r[3]*e+r[7]*i+r[11]*a+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*a+r[12])*s,this.y=(r[1]*e+r[5]*i+r[9]*a+r[13])*s,this.z=(r[2]*e+r[6]*i+r[10]*a+r[14])*s,this}applyQuaternion(t){const e=this.x,i=this.y,a=this.z,r=t.x,s=t.y,o=t.z,l=t.w,c=2*(s*a-o*i),h=2*(o*e-r*a),u=2*(r*i-s*e);return this.x=e+l*c+s*u-o*h,this.y=i+l*h+o*c-r*u,this.z=a+l*u+r*h-s*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,i=this.y,a=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*a,this.y=r[1]*e+r[5]*i+r[9]*a,this.z=r[2]*e+r[6]*i+r[10]*a,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Zt(this.x,t.x,e.x),this.y=Zt(this.y,t.y,e.y),this.z=Zt(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Zt(this.x,t,e),this.y=Zt(this.y,t,e),this.z=Zt(this.z,t,e),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Zt(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const i=t.x,a=t.y,r=t.z,s=e.x,o=e.y,l=e.z;return this.x=a*l-r*o,this.y=r*s-i*l,this.z=i*o-a*s,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return ho.copy(this).projectOnVector(t),this.sub(ho)}reflect(t){return this.sub(ho.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const i=this.dot(t)/e;return Math.acos(Zt(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,i=this.y-t.y,a=this.z-t.z;return e*e+i*i+a*a}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){const a=Math.sin(e)*t;return this.x=a*Math.sin(i),this.y=Math.cos(e)*t,this.z=a*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),a=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=a,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const ho=new L,Jc=new Nr;class $t{constructor(t,e,i,a,r,s,o,l,c){$t.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,a,r,s,o,l,c)}set(t,e,i,a,r,s,o,l,c){const h=this.elements;return h[0]=t,h[1]=a,h[2]=o,h[3]=e,h[4]=r,h[5]=l,h[6]=i,h[7]=s,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const i=t.elements,a=e.elements,r=this.elements,s=i[0],o=i[3],l=i[6],c=i[1],h=i[4],u=i[7],d=i[2],p=i[5],g=i[8],v=a[0],m=a[3],f=a[6],y=a[1],x=a[4],_=a[7],T=a[2],E=a[5],A=a[8];return r[0]=s*v+o*y+l*T,r[3]=s*m+o*x+l*E,r[6]=s*f+o*_+l*A,r[1]=c*v+h*y+u*T,r[4]=c*m+h*x+u*E,r[7]=c*f+h*_+u*A,r[2]=d*v+p*y+g*T,r[5]=d*m+p*x+g*E,r[8]=d*f+p*_+g*A,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],i=t[1],a=t[2],r=t[3],s=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*s*h-e*o*c-i*r*h+i*o*l+a*r*c-a*s*l}invert(){const t=this.elements,e=t[0],i=t[1],a=t[2],r=t[3],s=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=h*s-o*c,d=o*l-h*r,p=c*r-s*l,g=e*u+i*d+a*p;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const v=1/g;return t[0]=u*v,t[1]=(a*c-h*i)*v,t[2]=(o*i-a*s)*v,t[3]=d*v,t[4]=(h*e-a*l)*v,t[5]=(a*r-o*e)*v,t[6]=p*v,t[7]=(i*l-c*e)*v,t[8]=(s*e-i*r)*v,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,a,r,s,o){const l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*s+c*o)+s+t,-a*c,a*l,-a*(-c*s+l*o)+o+e,0,0,1),this}scale(t,e){return this.premultiply(uo.makeScale(t,e)),this}rotate(t){return this.premultiply(uo.makeRotation(-t)),this}translate(t,e){return this.premultiply(uo.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,i=t.elements;for(let a=0;a<9;a++)if(e[a]!==i[a])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){const i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const uo=new $t;function Qu(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}function Gs(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function sp(){const n=Gs("canvas");return n.style.display="block",n}const Qc={};function wr(n){n in Qc||(Qc[n]=!0,console.warn(n))}function op(n,t,e){return new Promise(function(i,a){function r(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:a();break;case n.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}const th=new $t().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),eh=new $t().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function lp(){const n={enabled:!0,workingColorSpace:ka,spaces:{},convert:function(a,r,s){return this.enabled===!1||r===s||!r||!s||(this.spaces[r].transfer===ue&&(a.r=ni(a.r),a.g=ni(a.g),a.b=ni(a.b)),this.spaces[r].primaries!==this.spaces[s].primaries&&(a.applyMatrix3(this.spaces[r].toXYZ),a.applyMatrix3(this.spaces[s].fromXYZ)),this.spaces[s].transfer===ue&&(a.r=Da(a.r),a.g=Da(a.g),a.b=Da(a.b))),a},workingToColorSpace:function(a,r){return this.convert(a,this.workingColorSpace,r)},colorSpaceToWorking:function(a,r){return this.convert(a,r,this.workingColorSpace)},getPrimaries:function(a){return this.spaces[a].primaries},getTransfer:function(a){return a===vi?zs:this.spaces[a].transfer},getToneMappingMode:function(a){return this.spaces[a].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(a,r=this.workingColorSpace){return a.fromArray(this.spaces[r].luminanceCoefficients)},define:function(a){Object.assign(this.spaces,a)},_getMatrix:function(a,r,s){return a.copy(this.spaces[r].toXYZ).multiply(this.spaces[s].fromXYZ)},_getDrawingBufferColorSpace:function(a){return this.spaces[a].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(a=this.workingColorSpace){return this.spaces[a].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(a,r){return wr("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),n.workingToColorSpace(a,r)},toWorkingColorSpace:function(a,r){return wr("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),n.colorSpaceToWorking(a,r)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[ka]:{primaries:t,whitePoint:i,transfer:zs,toXYZ:th,fromXYZ:eh,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Fe},outputColorSpaceConfig:{drawingBufferColorSpace:Fe}},[Fe]:{primaries:t,whitePoint:i,transfer:ue,toXYZ:th,fromXYZ:eh,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Fe}}}),n}const re=lp();function ni(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Da(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}let na;class cp{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{na===void 0&&(na=Gs("canvas")),na.width=t.width,na.height=t.height;const a=na.getContext("2d");t instanceof ImageData?a.putImageData(t,0,0):a.drawImage(t,0,0,t.width,t.height),i=na}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=Gs("canvas");e.width=t.width,e.height=t.height;const i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);const a=i.getImageData(0,0,t.width,t.height),r=a.data;for(let s=0;s<r.length;s++)r[s]=ni(r[s]/255)*255;return i.putImageData(a,0,0),e}else if(t.data){const e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(ni(e[i]/255)*255):e[i]=ni(e[i]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let hp=0;class bc{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:hp++}),this.uuid=ei(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){const e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):e instanceof VideoFrame?t.set(e.displayHeight,e.displayWidth,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const i={uuid:this.uuid,url:""},a=this.data;if(a!==null){let r;if(Array.isArray(a)){r=[];for(let s=0,o=a.length;s<o;s++)a[s].isDataTexture?r.push(fo(a[s].image)):r.push(fo(a[s]))}else r=fo(a);i.url=r}return e||(t.images[this.uuid]=i),i}}function fo(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?cp.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let up=0;const po=new L;class Ye extends qa{constructor(t=Ye.DEFAULT_IMAGE,e=Ye.DEFAULT_MAPPING,i=Wi,a=Wi,r=Nn,s=xi,o=Cn,l=zn,c=Ye.DEFAULT_ANISOTROPY,h=vi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:up++}),this.uuid=ei(),this.name="",this.source=new bc(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=a,this.magFilter=r,this.minFilter=s,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Bt(0,0),this.repeat=new Bt(1,1),this.center=new Bt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new $t,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(po).x}get height(){return this.source.getSize(po).y}get depth(){return this.source.getSize(po).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(const e in t){const i=t[e];if(i===void 0){console.warn(`THREE.Texture.setValues(): parameter '${e}' has value of undefined.`);continue}const a=this[e];if(a===void 0){console.warn(`THREE.Texture.setValues(): property '${e}' does not exist.`);continue}a&&i&&a.isVector2&&i.isVector2||a&&i&&a.isVector3&&i.isVector3||a&&i&&a.isMatrix3&&i.isMatrix3?a.copy(i):this[e]=i}}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Wu)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case xl:t.x=t.x-Math.floor(t.x);break;case Wi:t.x=t.x<0?0:1;break;case yl:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case xl:t.y=t.y-Math.floor(t.y);break;case Wi:t.y=t.y<0?0:1;break;case yl:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}Ye.DEFAULT_IMAGE=null;Ye.DEFAULT_MAPPING=Wu;Ye.DEFAULT_ANISOTROPY=1;class Ie{constructor(t=0,e=0,i=0,a=1){Ie.prototype.isVector4=!0,this.x=t,this.y=e,this.z=i,this.w=a}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,a){return this.x=t,this.y=e,this.z=i,this.w=a,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,i=this.y,a=this.z,r=this.w,s=t.elements;return this.x=s[0]*e+s[4]*i+s[8]*a+s[12]*r,this.y=s[1]*e+s[5]*i+s[9]*a+s[13]*r,this.z=s[2]*e+s[6]*i+s[10]*a+s[14]*r,this.w=s[3]*e+s[7]*i+s[11]*a+s[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,a,r;const l=t.elements,c=l[0],h=l[4],u=l[8],d=l[1],p=l[5],g=l[9],v=l[2],m=l[6],f=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-v)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+v)<.1&&Math.abs(g+m)<.1&&Math.abs(c+p+f-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const x=(c+1)/2,_=(p+1)/2,T=(f+1)/2,E=(h+d)/4,A=(u+v)/4,P=(g+m)/4;return x>_&&x>T?x<.01?(i=0,a=.707106781,r=.707106781):(i=Math.sqrt(x),a=E/i,r=A/i):_>T?_<.01?(i=.707106781,a=0,r=.707106781):(a=Math.sqrt(_),i=E/a,r=P/a):T<.01?(i=.707106781,a=.707106781,r=0):(r=Math.sqrt(T),i=A/r,a=P/r),this.set(i,a,r,e),this}let y=Math.sqrt((m-g)*(m-g)+(u-v)*(u-v)+(d-h)*(d-h));return Math.abs(y)<.001&&(y=1),this.x=(m-g)/y,this.y=(u-v)/y,this.z=(d-h)/y,this.w=Math.acos((c+p+f-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Zt(this.x,t.x,e.x),this.y=Zt(this.y,t.y,e.y),this.z=Zt(this.z,t.z,e.z),this.w=Zt(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Zt(this.x,t,e),this.y=Zt(this.y,t,e),this.z=Zt(this.z,t,e),this.w=Zt(this.w,t,e),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Zt(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class dp extends qa{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Nn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new Ie(0,0,t,e),this.scissorTest=!1,this.viewport=new Ie(0,0,t,e);const a={width:t,height:e,depth:i.depth},r=new Ye(a);this.textures=[];const s=i.count;for(let o=0;o<s;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview}_setTextureOptions(t={}){const e={minFilter:Nn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let a=0,r=this.textures.length;a<r;a++)this.textures[a].image.width=t,this.textures[a].image.height=e,this.textures[a].image.depth=i,this.textures[a].isArrayTexture=this.textures[a].image.depth>1;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;const a=Object.assign({},t.textures[e].image);this.textures[e].source=new bc(a)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Ei extends dp{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}}class td extends Ye{constructor(t=null,e=1,i=1,a=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:a},this.magFilter=mn,this.minFilter=mn,this.wrapR=Wi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class fp extends Ye{constructor(t=null,e=1,i=1,a=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:a},this.magFilter=mn,this.minFilter=mn,this.wrapR=Wi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Zi{constructor(t=new L(1/0,1/0,1/0),e=new L(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(Tn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(Tn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const i=Tn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const i=t.geometry;if(i!==void 0){const r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let s=0,o=r.count;s<o;s++)t.isMesh===!0?t.getVertexPosition(s,Tn):Tn.fromBufferAttribute(r,s),Tn.applyMatrix4(t.matrixWorld),this.expandByPoint(Tn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Wr.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Wr.copy(i.boundingBox)),Wr.applyMatrix4(t.matrixWorld),this.union(Wr)}const a=t.children;for(let r=0,s=a.length;r<s;r++)this.expandByObject(a[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Tn),Tn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Ya),Xr.subVectors(this.max,Ya),ia.subVectors(t.a,Ya),aa.subVectors(t.b,Ya),ra.subVectors(t.c,Ya),ri.subVectors(aa,ia),si.subVectors(ra,aa),Pi.subVectors(ia,ra);let e=[0,-ri.z,ri.y,0,-si.z,si.y,0,-Pi.z,Pi.y,ri.z,0,-ri.x,si.z,0,-si.x,Pi.z,0,-Pi.x,-ri.y,ri.x,0,-si.y,si.x,0,-Pi.y,Pi.x,0];return!mo(e,ia,aa,ra,Xr)||(e=[1,0,0,0,1,0,0,0,1],!mo(e,ia,aa,ra,Xr))?!1:(qr.crossVectors(ri,si),e=[qr.x,qr.y,qr.z],mo(e,ia,aa,ra,Xr))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Tn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Tn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(qn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),qn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),qn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),qn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),qn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),qn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),qn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),qn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(qn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}}const qn=[new L,new L,new L,new L,new L,new L,new L,new L],Tn=new L,Wr=new Zi,ia=new L,aa=new L,ra=new L,ri=new L,si=new L,Pi=new L,Ya=new L,Xr=new L,qr=new L,Li=new L;function mo(n,t,e,i,a){for(let r=0,s=n.length-3;r<=s;r+=3){Li.fromArray(n,r);const o=a.x*Math.abs(Li.x)+a.y*Math.abs(Li.y)+a.z*Math.abs(Li.z),l=t.dot(Li),c=e.dot(Li),h=i.dot(Li);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}const pp=new Zi,Za=new L,go=new L;class ai{constructor(t=new L,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const i=this.center;e!==void 0?i.copy(e):pp.setFromPoints(t).getCenter(i);let a=0;for(let r=0,s=t.length;r<s;r++)a=Math.max(a,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(a),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Za.subVectors(t,this.center);const e=Za.lengthSq();if(e>this.radius*this.radius){const i=Math.sqrt(e),a=(i-this.radius)*.5;this.center.addScaledVector(Za,a/i),this.radius+=a}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(go.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Za.copy(t.center).add(go)),this.expandByPoint(Za.copy(t.center).sub(go))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}}const $n=new L,_o=new L,$r=new L,oi=new L,vo=new L,Kr=new L,xo=new L;class Fr{constructor(t=new L,e=new L(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,$n)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=$n.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):($n.copy(this.origin).addScaledVector(this.direction,e),$n.distanceToSquared(t))}distanceSqToSegment(t,e,i,a){_o.copy(t).add(e).multiplyScalar(.5),$r.copy(e).sub(t).normalize(),oi.copy(this.origin).sub(_o);const r=t.distanceTo(e)*.5,s=-this.direction.dot($r),o=oi.dot(this.direction),l=-oi.dot($r),c=oi.lengthSq(),h=Math.abs(1-s*s);let u,d,p,g;if(h>0)if(u=s*l-o,d=s*o-l,g=r*h,u>=0)if(d>=-g)if(d<=g){const v=1/h;u*=v,d*=v,p=u*(u+s*d+2*o)+d*(s*u+d+2*l)+c}else d=r,u=Math.max(0,-(s*d+o)),p=-u*u+d*(d+2*l)+c;else d=-r,u=Math.max(0,-(s*d+o)),p=-u*u+d*(d+2*l)+c;else d<=-g?(u=Math.max(0,-(-s*r+o)),d=u>0?-r:Math.min(Math.max(-r,-l),r),p=-u*u+d*(d+2*l)+c):d<=g?(u=0,d=Math.min(Math.max(-r,-l),r),p=d*(d+2*l)+c):(u=Math.max(0,-(s*r+o)),d=u>0?r:Math.min(Math.max(-r,-l),r),p=-u*u+d*(d+2*l)+c);else d=s>0?-r:r,u=Math.max(0,-(s*d+o)),p=-u*u+d*(d+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,u),a&&a.copy(_o).addScaledVector($r,d),p}intersectSphere(t,e){$n.subVectors(t.center,this.origin);const i=$n.dot(this.direction),a=$n.dot($n)-i*i,r=t.radius*t.radius;if(a>r)return null;const s=Math.sqrt(r-a),o=i-s,l=i+s;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){const i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,a,r,s,o,l;const c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(i=(t.min.x-d.x)*c,a=(t.max.x-d.x)*c):(i=(t.max.x-d.x)*c,a=(t.min.x-d.x)*c),h>=0?(r=(t.min.y-d.y)*h,s=(t.max.y-d.y)*h):(r=(t.max.y-d.y)*h,s=(t.min.y-d.y)*h),i>s||r>a||((r>i||isNaN(i))&&(i=r),(s<a||isNaN(a))&&(a=s),u>=0?(o=(t.min.z-d.z)*u,l=(t.max.z-d.z)*u):(o=(t.max.z-d.z)*u,l=(t.min.z-d.z)*u),i>l||o>a)||((o>i||i!==i)&&(i=o),(l<a||a!==a)&&(a=l),a<0)?null:this.at(i>=0?i:a,e)}intersectsBox(t){return this.intersectBox(t,$n)!==null}intersectTriangle(t,e,i,a,r){vo.subVectors(e,t),Kr.subVectors(i,t),xo.crossVectors(vo,Kr);let s=this.direction.dot(xo),o;if(s>0){if(a)return null;o=1}else if(s<0)o=-1,s=-s;else return null;oi.subVectors(this.origin,t);const l=o*this.direction.dot(Kr.crossVectors(oi,Kr));if(l<0)return null;const c=o*this.direction.dot(vo.cross(oi));if(c<0||l+c>s)return null;const h=-o*oi.dot(xo);return h<0?null:this.at(h/s,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class ee{constructor(t,e,i,a,r,s,o,l,c,h,u,d,p,g,v,m){ee.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,a,r,s,o,l,c,h,u,d,p,g,v,m)}set(t,e,i,a,r,s,o,l,c,h,u,d,p,g,v,m){const f=this.elements;return f[0]=t,f[4]=e,f[8]=i,f[12]=a,f[1]=r,f[5]=s,f[9]=o,f[13]=l,f[2]=c,f[6]=h,f[10]=u,f[14]=d,f[3]=p,f[7]=g,f[11]=v,f[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new ee().fromArray(this.elements)}copy(t){const e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){const e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,i=t.elements,a=1/sa.setFromMatrixColumn(t,0).length(),r=1/sa.setFromMatrixColumn(t,1).length(),s=1/sa.setFromMatrixColumn(t,2).length();return e[0]=i[0]*a,e[1]=i[1]*a,e[2]=i[2]*a,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*s,e[9]=i[9]*s,e[10]=i[10]*s,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,i=t.x,a=t.y,r=t.z,s=Math.cos(i),o=Math.sin(i),l=Math.cos(a),c=Math.sin(a),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){const d=s*h,p=s*u,g=o*h,v=o*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=p+g*c,e[5]=d-v*c,e[9]=-o*l,e[2]=v-d*c,e[6]=g+p*c,e[10]=s*l}else if(t.order==="YXZ"){const d=l*h,p=l*u,g=c*h,v=c*u;e[0]=d+v*o,e[4]=g*o-p,e[8]=s*c,e[1]=s*u,e[5]=s*h,e[9]=-o,e[2]=p*o-g,e[6]=v+d*o,e[10]=s*l}else if(t.order==="ZXY"){const d=l*h,p=l*u,g=c*h,v=c*u;e[0]=d-v*o,e[4]=-s*u,e[8]=g+p*o,e[1]=p+g*o,e[5]=s*h,e[9]=v-d*o,e[2]=-s*c,e[6]=o,e[10]=s*l}else if(t.order==="ZYX"){const d=s*h,p=s*u,g=o*h,v=o*u;e[0]=l*h,e[4]=g*c-p,e[8]=d*c+v,e[1]=l*u,e[5]=v*c+d,e[9]=p*c-g,e[2]=-c,e[6]=o*l,e[10]=s*l}else if(t.order==="YZX"){const d=s*l,p=s*c,g=o*l,v=o*c;e[0]=l*h,e[4]=v-d*u,e[8]=g*u+p,e[1]=u,e[5]=s*h,e[9]=-o*h,e[2]=-c*h,e[6]=p*u+g,e[10]=d-v*u}else if(t.order==="XZY"){const d=s*l,p=s*c,g=o*l,v=o*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=d*u+v,e[5]=s*h,e[9]=p*u-g,e[2]=g*u-p,e[6]=o*h,e[10]=v*u+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(mp,t,gp)}lookAt(t,e,i){const a=this.elements;return hn.subVectors(t,e),hn.lengthSq()===0&&(hn.z=1),hn.normalize(),li.crossVectors(i,hn),li.lengthSq()===0&&(Math.abs(i.z)===1?hn.x+=1e-4:hn.z+=1e-4,hn.normalize(),li.crossVectors(i,hn)),li.normalize(),jr.crossVectors(hn,li),a[0]=li.x,a[4]=jr.x,a[8]=hn.x,a[1]=li.y,a[5]=jr.y,a[9]=hn.y,a[2]=li.z,a[6]=jr.z,a[10]=hn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const i=t.elements,a=e.elements,r=this.elements,s=i[0],o=i[4],l=i[8],c=i[12],h=i[1],u=i[5],d=i[9],p=i[13],g=i[2],v=i[6],m=i[10],f=i[14],y=i[3],x=i[7],_=i[11],T=i[15],E=a[0],A=a[4],P=a[8],S=a[12],M=a[1],C=a[5],U=a[9],O=a[13],B=a[2],W=a[6],k=a[10],Z=a[14],G=a[3],at=a[7],ht=a[11],_t=a[15];return r[0]=s*E+o*M+l*B+c*G,r[4]=s*A+o*C+l*W+c*at,r[8]=s*P+o*U+l*k+c*ht,r[12]=s*S+o*O+l*Z+c*_t,r[1]=h*E+u*M+d*B+p*G,r[5]=h*A+u*C+d*W+p*at,r[9]=h*P+u*U+d*k+p*ht,r[13]=h*S+u*O+d*Z+p*_t,r[2]=g*E+v*M+m*B+f*G,r[6]=g*A+v*C+m*W+f*at,r[10]=g*P+v*U+m*k+f*ht,r[14]=g*S+v*O+m*Z+f*_t,r[3]=y*E+x*M+_*B+T*G,r[7]=y*A+x*C+_*W+T*at,r[11]=y*P+x*U+_*k+T*ht,r[15]=y*S+x*O+_*Z+T*_t,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],i=t[4],a=t[8],r=t[12],s=t[1],o=t[5],l=t[9],c=t[13],h=t[2],u=t[6],d=t[10],p=t[14],g=t[3],v=t[7],m=t[11],f=t[15];return g*(+r*l*u-a*c*u-r*o*d+i*c*d+a*o*p-i*l*p)+v*(+e*l*p-e*c*d+r*s*d-a*s*p+a*c*h-r*l*h)+m*(+e*c*u-e*o*p-r*s*u+i*s*p+r*o*h-i*c*h)+f*(-a*o*h-e*l*u+e*o*d+a*s*u-i*s*d+i*l*h)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){const a=this.elements;return t.isVector3?(a[12]=t.x,a[13]=t.y,a[14]=t.z):(a[12]=t,a[13]=e,a[14]=i),this}invert(){const t=this.elements,e=t[0],i=t[1],a=t[2],r=t[3],s=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=t[9],d=t[10],p=t[11],g=t[12],v=t[13],m=t[14],f=t[15],y=u*m*c-v*d*c+v*l*p-o*m*p-u*l*f+o*d*f,x=g*d*c-h*m*c-g*l*p+s*m*p+h*l*f-s*d*f,_=h*v*c-g*u*c+g*o*p-s*v*p-h*o*f+s*u*f,T=g*u*l-h*v*l-g*o*d+s*v*d+h*o*m-s*u*m,E=e*y+i*x+a*_+r*T;if(E===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const A=1/E;return t[0]=y*A,t[1]=(v*d*r-u*m*r-v*a*p+i*m*p+u*a*f-i*d*f)*A,t[2]=(o*m*r-v*l*r+v*a*c-i*m*c-o*a*f+i*l*f)*A,t[3]=(u*l*r-o*d*r-u*a*c+i*d*c+o*a*p-i*l*p)*A,t[4]=x*A,t[5]=(h*m*r-g*d*r+g*a*p-e*m*p-h*a*f+e*d*f)*A,t[6]=(g*l*r-s*m*r-g*a*c+e*m*c+s*a*f-e*l*f)*A,t[7]=(s*d*r-h*l*r+h*a*c-e*d*c-s*a*p+e*l*p)*A,t[8]=_*A,t[9]=(g*u*r-h*v*r-g*i*p+e*v*p+h*i*f-e*u*f)*A,t[10]=(s*v*r-g*o*r+g*i*c-e*v*c-s*i*f+e*o*f)*A,t[11]=(h*o*r-s*u*r-h*i*c+e*u*c+s*i*p-e*o*p)*A,t[12]=T*A,t[13]=(h*v*a-g*u*a+g*i*d-e*v*d-h*i*m+e*u*m)*A,t[14]=(g*o*a-s*v*a-g*i*l+e*v*l+s*i*m-e*o*m)*A,t[15]=(s*u*a-h*o*a+h*i*l-e*u*l-s*i*d+e*o*d)*A,this}scale(t){const e=this.elements,i=t.x,a=t.y,r=t.z;return e[0]*=i,e[4]*=a,e[8]*=r,e[1]*=i,e[5]*=a,e[9]*=r,e[2]*=i,e[6]*=a,e[10]*=r,e[3]*=i,e[7]*=a,e[11]*=r,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],a=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,a))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const i=Math.cos(e),a=Math.sin(e),r=1-i,s=t.x,o=t.y,l=t.z,c=r*s,h=r*o;return this.set(c*s+i,c*o-a*l,c*l+a*o,0,c*o+a*l,h*o+i,h*l-a*s,0,c*l-a*o,h*l+a*s,r*l*l+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,a,r,s){return this.set(1,i,r,0,t,1,s,0,e,a,1,0,0,0,0,1),this}compose(t,e,i){const a=this.elements,r=e._x,s=e._y,o=e._z,l=e._w,c=r+r,h=s+s,u=o+o,d=r*c,p=r*h,g=r*u,v=s*h,m=s*u,f=o*u,y=l*c,x=l*h,_=l*u,T=i.x,E=i.y,A=i.z;return a[0]=(1-(v+f))*T,a[1]=(p+_)*T,a[2]=(g-x)*T,a[3]=0,a[4]=(p-_)*E,a[5]=(1-(d+f))*E,a[6]=(m+y)*E,a[7]=0,a[8]=(g+x)*A,a[9]=(m-y)*A,a[10]=(1-(d+v))*A,a[11]=0,a[12]=t.x,a[13]=t.y,a[14]=t.z,a[15]=1,this}decompose(t,e,i){const a=this.elements;let r=sa.set(a[0],a[1],a[2]).length();const s=sa.set(a[4],a[5],a[6]).length(),o=sa.set(a[8],a[9],a[10]).length();this.determinant()<0&&(r=-r),t.x=a[12],t.y=a[13],t.z=a[14],En.copy(this);const c=1/r,h=1/s,u=1/o;return En.elements[0]*=c,En.elements[1]*=c,En.elements[2]*=c,En.elements[4]*=h,En.elements[5]*=h,En.elements[6]*=h,En.elements[8]*=u,En.elements[9]*=u,En.elements[10]*=u,e.setFromRotationMatrix(En),i.x=r,i.y=s,i.z=o,this}makePerspective(t,e,i,a,r,s,o=On,l=!1){const c=this.elements,h=2*r/(e-t),u=2*r/(i-a),d=(e+t)/(e-t),p=(i+a)/(i-a);let g,v;if(l)g=r/(s-r),v=s*r/(s-r);else if(o===On)g=-(s+r)/(s-r),v=-2*s*r/(s-r);else if(o===Bs)g=-s/(s-r),v=-s*r/(s-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=p,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=v,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,i,a,r,s,o=On,l=!1){const c=this.elements,h=2/(e-t),u=2/(i-a),d=-(e+t)/(e-t),p=-(i+a)/(i-a);let g,v;if(l)g=1/(s-r),v=s/(s-r);else if(o===On)g=-2/(s-r),v=-(s+r)/(s-r);else if(o===Bs)g=-1/(s-r),v=-r/(s-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=p,c[2]=0,c[6]=0,c[10]=g,c[14]=v,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){const e=this.elements,i=t.elements;for(let a=0;a<16;a++)if(e[a]!==i[a])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){const i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}}const sa=new L,En=new ee,mp=new L(0,0,0),gp=new L(1,1,1),li=new L,jr=new L,hn=new L,nh=new ee,ih=new Nr;class gn{constructor(t=0,e=0,i=0,a=gn.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=a}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,a=this._order){return this._x=t,this._y=e,this._z=i,this._order=a,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){const a=t.elements,r=a[0],s=a[4],o=a[8],l=a[1],c=a[5],h=a[9],u=a[2],d=a[6],p=a[10];switch(e){case"XYZ":this._y=Math.asin(Zt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-s,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Zt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(Zt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,p),this._z=Math.atan2(-s,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Zt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,p),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-s,c));break;case"YZX":this._z=Math.asin(Zt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-Zt(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return nh.makeRotationFromQuaternion(t),this.setFromRotationMatrix(nh,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return ih.setFromEuler(this),this.setFromQuaternion(ih,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}gn.DEFAULT_ORDER="XYZ";class ed{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let _p=0;const ah=new L,oa=new Nr,Kn=new ee,Yr=new L,Ja=new L,vp=new L,xp=new Nr,rh=new L(1,0,0),sh=new L(0,1,0),oh=new L(0,0,1),lh={type:"added"},yp={type:"removed"},la={type:"childadded",child:null},yo={type:"childremoved",child:null};class fe extends qa{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:_p++}),this.uuid=ei(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=fe.DEFAULT_UP.clone();const t=new L,e=new gn,i=new Nr,a=new L(1,1,1);function r(){i.setFromEuler(e,!1)}function s(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(s),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:a},modelViewMatrix:{value:new ee},normalMatrix:{value:new $t}}),this.matrix=new ee,this.matrixWorld=new ee,this.matrixAutoUpdate=fe.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=fe.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new ed,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return oa.setFromAxisAngle(t,e),this.quaternion.multiply(oa),this}rotateOnWorldAxis(t,e){return oa.setFromAxisAngle(t,e),this.quaternion.premultiply(oa),this}rotateX(t){return this.rotateOnAxis(rh,t)}rotateY(t){return this.rotateOnAxis(sh,t)}rotateZ(t){return this.rotateOnAxis(oh,t)}translateOnAxis(t,e){return ah.copy(t).applyQuaternion(this.quaternion),this.position.add(ah.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(rh,t)}translateY(t){return this.translateOnAxis(sh,t)}translateZ(t){return this.translateOnAxis(oh,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Kn.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?Yr.copy(t):Yr.set(t,e,i);const a=this.parent;this.updateWorldMatrix(!0,!1),Ja.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Kn.lookAt(Ja,Yr,this.up):Kn.lookAt(Yr,Ja,this.up),this.quaternion.setFromRotationMatrix(Kn),a&&(Kn.extractRotation(a.matrixWorld),oa.setFromRotationMatrix(Kn),this.quaternion.premultiply(oa.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(lh),la.child=t,this.dispatchEvent(la),la.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(yp),yo.child=t,this.dispatchEvent(yo),yo.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Kn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Kn.multiply(t.parent.matrixWorld)),t.applyMatrix4(Kn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(lh),la.child=t,this.dispatchEvent(la),la.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,a=this.children.length;i<a;i++){const s=this.children[i].getObjectByProperty(t,e);if(s!==void 0)return s}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);const a=this.children;for(let r=0,s=a.length;r<s;r++)a[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ja,t,vp),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ja,xp,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let i=0,a=e.length;i<a;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let i=0,a=e.length;i<a;i++)e[i].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let i=0,a=e.length;i<a;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e){const i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const a=this.children;for(let r=0,s=a.length;r<s;r++)a[r].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const a={};a.uuid=this.uuid,a.type=this.type,this.name!==""&&(a.name=this.name),this.castShadow===!0&&(a.castShadow=!0),this.receiveShadow===!0&&(a.receiveShadow=!0),this.visible===!1&&(a.visible=!1),this.frustumCulled===!1&&(a.frustumCulled=!1),this.renderOrder!==0&&(a.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(a.userData=this.userData),a.layers=this.layers.mask,a.matrix=this.matrix.toArray(),a.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(a.matrixAutoUpdate=!1),this.isInstancedMesh&&(a.type="InstancedMesh",a.count=this.count,a.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(a.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(a.type="BatchedMesh",a.perObjectFrustumCulled=this.perObjectFrustumCulled,a.sortObjects=this.sortObjects,a.drawRanges=this._drawRanges,a.reservedRanges=this._reservedRanges,a.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),a.instanceInfo=this._instanceInfo.map(o=>({...o})),a.availableInstanceIds=this._availableInstanceIds.slice(),a.availableGeometryIds=this._availableGeometryIds.slice(),a.nextIndexStart=this._nextIndexStart,a.nextVertexStart=this._nextVertexStart,a.geometryCount=this._geometryCount,a.maxInstanceCount=this._maxInstanceCount,a.maxVertexCount=this._maxVertexCount,a.maxIndexCount=this._maxIndexCount,a.geometryInitialized=this._geometryInitialized,a.matricesTexture=this._matricesTexture.toJSON(t),a.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(a.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(a.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(a.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?a.background=this.background.toJSON():this.background.isTexture&&(a.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(a.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){a.geometry=r(t.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){const u=l[c];r(t.shapes,u)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(a.bindMode=this.bindMode,a.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),a.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));a.material=o}else a.material=r(t.materials,this.material);if(this.children.length>0){a.children=[];for(let o=0;o<this.children.length;o++)a.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){a.animations=[];for(let o=0;o<this.animations.length;o++){const l=this.animations[o];a.animations.push(r(t.animations,l))}}if(e){const o=s(t.geometries),l=s(t.materials),c=s(t.textures),h=s(t.images),u=s(t.shapes),d=s(t.skeletons),p=s(t.animations),g=s(t.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),u.length>0&&(i.shapes=u),d.length>0&&(i.skeletons=d),p.length>0&&(i.animations=p),g.length>0&&(i.nodes=g)}return i.object=a,i;function s(o){const l=[];for(const c in o){const h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){const a=t.children[i];this.add(a.clone())}return this}}fe.DEFAULT_UP=new L(0,1,0);fe.DEFAULT_MATRIX_AUTO_UPDATE=!0;fe.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const An=new L,jn=new L,Mo=new L,Yn=new L,ca=new L,ha=new L,ch=new L,bo=new L,So=new L,wo=new L,To=new Ie,Eo=new Ie,Ao=new Ie;class wn{constructor(t=new L,e=new L,i=new L){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,a){a.subVectors(i,e),An.subVectors(t,e),a.cross(An);const r=a.lengthSq();return r>0?a.multiplyScalar(1/Math.sqrt(r)):a.set(0,0,0)}static getBarycoord(t,e,i,a,r){An.subVectors(a,e),jn.subVectors(i,e),Mo.subVectors(t,e);const s=An.dot(An),o=An.dot(jn),l=An.dot(Mo),c=jn.dot(jn),h=jn.dot(Mo),u=s*c-o*o;if(u===0)return r.set(0,0,0),null;const d=1/u,p=(c*l-o*h)*d,g=(s*h-o*l)*d;return r.set(1-p-g,g,p)}static containsPoint(t,e,i,a){return this.getBarycoord(t,e,i,a,Yn)===null?!1:Yn.x>=0&&Yn.y>=0&&Yn.x+Yn.y<=1}static getInterpolation(t,e,i,a,r,s,o,l){return this.getBarycoord(t,e,i,a,Yn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Yn.x),l.addScaledVector(s,Yn.y),l.addScaledVector(o,Yn.z),l)}static getInterpolatedAttribute(t,e,i,a,r,s){return To.setScalar(0),Eo.setScalar(0),Ao.setScalar(0),To.fromBufferAttribute(t,e),Eo.fromBufferAttribute(t,i),Ao.fromBufferAttribute(t,a),s.setScalar(0),s.addScaledVector(To,r.x),s.addScaledVector(Eo,r.y),s.addScaledVector(Ao,r.z),s}static isFrontFacing(t,e,i,a){return An.subVectors(i,e),jn.subVectors(t,e),An.cross(jn).dot(a)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,a){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[a]),this}setFromAttributeAndIndices(t,e,i,a){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,a),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return An.subVectors(this.c,this.b),jn.subVectors(this.a,this.b),An.cross(jn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return wn.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return wn.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,a,r){return wn.getInterpolation(t,this.a,this.b,this.c,e,i,a,r)}containsPoint(t){return wn.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return wn.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const i=this.a,a=this.b,r=this.c;let s,o;ca.subVectors(a,i),ha.subVectors(r,i),bo.subVectors(t,i);const l=ca.dot(bo),c=ha.dot(bo);if(l<=0&&c<=0)return e.copy(i);So.subVectors(t,a);const h=ca.dot(So),u=ha.dot(So);if(h>=0&&u<=h)return e.copy(a);const d=l*u-h*c;if(d<=0&&l>=0&&h<=0)return s=l/(l-h),e.copy(i).addScaledVector(ca,s);wo.subVectors(t,r);const p=ca.dot(wo),g=ha.dot(wo);if(g>=0&&p<=g)return e.copy(r);const v=p*c-l*g;if(v<=0&&c>=0&&g<=0)return o=c/(c-g),e.copy(i).addScaledVector(ha,o);const m=h*g-p*u;if(m<=0&&u-h>=0&&p-g>=0)return ch.subVectors(r,a),o=(u-h)/(u-h+(p-g)),e.copy(a).addScaledVector(ch,o);const f=1/(m+v+d);return s=v*f,o=d*f,e.copy(i).addScaledVector(ca,s).addScaledVector(ha,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const nd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ci={h:0,s:0,l:0},Zr={h:0,s:0,l:0};function Ro(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}class Dt{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){const a=t;a&&a.isColor?this.copy(a):typeof a=="number"?this.setHex(a):typeof a=="string"&&this.setStyle(a)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Fe){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,re.colorSpaceToWorking(this,e),this}setRGB(t,e,i,a=re.workingColorSpace){return this.r=t,this.g=e,this.b=i,re.colorSpaceToWorking(this,a),this}setHSL(t,e,i,a=re.workingColorSpace){if(t=Mc(t,1),e=Zt(e,0,1),i=Zt(i,0,1),e===0)this.r=this.g=this.b=i;else{const r=i<=.5?i*(1+e):i+e-i*e,s=2*i-r;this.r=Ro(s,r,t+1/3),this.g=Ro(s,r,t),this.b=Ro(s,r,t-1/3)}return re.colorSpaceToWorking(this,a),this}setStyle(t,e=Fe){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let a;if(a=/^(\w+)\(([^\)]*)\)/.exec(t)){let r;const s=a[1],o=a[2];switch(s){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(a=/^\#([A-Fa-f\d]+)$/.exec(t)){const r=a[1],s=r.length;if(s===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(s===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Fe){const i=nd[t.toLowerCase()];return i!==void 0?this.setHex(i,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=ni(t.r),this.g=ni(t.g),this.b=ni(t.b),this}copyLinearToSRGB(t){return this.r=Da(t.r),this.g=Da(t.g),this.b=Da(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Fe){return re.workingToColorSpace(je.copy(this),t),Math.round(Zt(je.r*255,0,255))*65536+Math.round(Zt(je.g*255,0,255))*256+Math.round(Zt(je.b*255,0,255))}getHexString(t=Fe){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=re.workingColorSpace){re.workingToColorSpace(je.copy(this),e);const i=je.r,a=je.g,r=je.b,s=Math.max(i,a,r),o=Math.min(i,a,r);let l,c;const h=(o+s)/2;if(o===s)l=0,c=0;else{const u=s-o;switch(c=h<=.5?u/(s+o):u/(2-s-o),s){case i:l=(a-r)/u+(a<r?6:0);break;case a:l=(r-i)/u+2;break;case r:l=(i-a)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=re.workingColorSpace){return re.workingToColorSpace(je.copy(this),e),t.r=je.r,t.g=je.g,t.b=je.b,t}getStyle(t=Fe){re.workingToColorSpace(je.copy(this),t);const e=je.r,i=je.g,a=je.b;return t!==Fe?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${a.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(a*255)})`}offsetHSL(t,e,i){return this.getHSL(ci),this.setHSL(ci.h+t,ci.s+e,ci.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(ci),t.getHSL(Zr);const i=gr(ci.h,Zr.h,e),a=gr(ci.s,Zr.s,e),r=gr(ci.l,Zr.l,e);return this.setHSL(i,a,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,i=this.g,a=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*a,this.g=r[1]*e+r[4]*i+r[7]*a,this.b=r[2]*e+r[5]*i+r[8]*a,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const je=new Dt;Dt.NAMES=nd;let Mp=0;class Vn extends qa{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Mp++}),this.uuid=ei(),this.name="",this.type="Material",this.blending=Pa,this.side=Ti,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=ll,this.blendDst=cl,this.blendEquation=Gi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Dt(0,0,0),this.blendAlpha=0,this.depthFunc=Na,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Kc,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ea,this.stencilZFail=ea,this.stencilZPass=ea,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const i=t[e];if(i===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const a=this[e];if(a===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}a&&a.isColor?a.set(i):a&&a.isVector3&&i&&i.isVector3?a.copy(i):this[e]=i}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==Pa&&(i.blending=this.blending),this.side!==Ti&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==ll&&(i.blendSrc=this.blendSrc),this.blendDst!==cl&&(i.blendDst=this.blendDst),this.blendEquation!==Gi&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==Na&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Kc&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==ea&&(i.stencilFail=this.stencilFail),this.stencilZFail!==ea&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==ea&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function a(r){const s=[];for(const o in r){const l=r[o];delete l.metadata,s.push(l)}return s}if(e){const r=a(t.textures),s=a(t.images);r.length>0&&(i.textures=r),s.length>0&&(i.images=s)}return i}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let i=null;if(e!==null){const a=e.length;i=new Array(a);for(let r=0;r!==a;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}}class $a extends Vn{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Dt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new gn,this.combine=Zs,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const Oe=new L,Jr=new Bt;let bp=0;class De{constructor(t,e,i=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:bp++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=jl,this.updateRanges=[],this.gpuType=Fn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let a=0,r=this.itemSize;a<r;a++)this.array[t+a]=e.array[i+a];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)Jr.fromBufferAttribute(this,e),Jr.applyMatrix3(t),this.setXY(e,Jr.x,Jr.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)Oe.fromBufferAttribute(this,e),Oe.applyMatrix3(t),this.setXYZ(e,Oe.x,Oe.y,Oe.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)Oe.fromBufferAttribute(this,e),Oe.applyMatrix4(t),this.setXYZ(e,Oe.x,Oe.y,Oe.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)Oe.fromBufferAttribute(this,e),Oe.applyNormalMatrix(t),this.setXYZ(e,Oe.x,Oe.y,Oe.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)Oe.fromBufferAttribute(this,e),Oe.transformDirection(t),this.setXYZ(e,Oe.x,Oe.y,Oe.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=Rn(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=ce(i,this.array)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Rn(e,this.array)),e}setX(t,e){return this.normalized&&(e=ce(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Rn(e,this.array)),e}setY(t,e){return this.normalized&&(e=ce(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Rn(e,this.array)),e}setZ(t,e){return this.normalized&&(e=ce(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Rn(e,this.array)),e}setW(t,e){return this.normalized&&(e=ce(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=ce(e,this.array),i=ce(i,this.array)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,a){return t*=this.itemSize,this.normalized&&(e=ce(e,this.array),i=ce(i,this.array),a=ce(a,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=a,this}setXYZW(t,e,i,a,r){return t*=this.itemSize,this.normalized&&(e=ce(e,this.array),i=ce(i,this.array),a=ce(a,this.array),r=ce(r,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=a,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==jl&&(t.usage=this.usage),t}}class id extends De{constructor(t,e,i){super(new Uint16Array(t),e,i)}}class ad extends De{constructor(t,e,i){super(new Uint32Array(t),e,i)}}class ne extends De{constructor(t,e,i){super(new Float32Array(t),e,i)}}let Sp=0;const xn=new ee,Co=new fe,ua=new L,un=new Zi,Qa=new Zi,He=new L;class ve extends qa{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Sp++}),this.uuid=ei(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Qu(t)?ad:id)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const r=new $t().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}const a=this.attributes.tangent;return a!==void 0&&(a.transformDirection(t),a.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return xn.makeRotationFromQuaternion(t),this.applyMatrix4(xn),this}rotateX(t){return xn.makeRotationX(t),this.applyMatrix4(xn),this}rotateY(t){return xn.makeRotationY(t),this.applyMatrix4(xn),this}rotateZ(t){return xn.makeRotationZ(t),this.applyMatrix4(xn),this}translate(t,e,i){return xn.makeTranslation(t,e,i),this.applyMatrix4(xn),this}scale(t,e,i){return xn.makeScale(t,e,i),this.applyMatrix4(xn),this}lookAt(t){return Co.lookAt(t),Co.updateMatrix(),this.applyMatrix4(Co.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ua).negate(),this.translate(ua.x,ua.y,ua.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const i=[];for(let a=0,r=t.length;a<r;a++){const s=t[a];i.push(s.x,s.y,s.z||0)}this.setAttribute("position",new ne(i,3))}else{const i=Math.min(t.length,e.count);for(let a=0;a<i;a++){const r=t[a];e.setXYZ(a,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Zi);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new L(-1/0,-1/0,-1/0),new L(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,a=e.length;i<a;i++){const r=e[i];un.setFromBufferAttribute(r),this.morphTargetsRelative?(He.addVectors(this.boundingBox.min,un.min),this.boundingBox.expandByPoint(He),He.addVectors(this.boundingBox.max,un.max),this.boundingBox.expandByPoint(He)):(this.boundingBox.expandByPoint(un.min),this.boundingBox.expandByPoint(un.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ai);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new L,1/0);return}if(t){const i=this.boundingSphere.center;if(un.setFromBufferAttribute(t),e)for(let r=0,s=e.length;r<s;r++){const o=e[r];Qa.setFromBufferAttribute(o),this.morphTargetsRelative?(He.addVectors(un.min,Qa.min),un.expandByPoint(He),He.addVectors(un.max,Qa.max),un.expandByPoint(He)):(un.expandByPoint(Qa.min),un.expandByPoint(Qa.max))}un.getCenter(i);let a=0;for(let r=0,s=t.count;r<s;r++)He.fromBufferAttribute(t,r),a=Math.max(a,i.distanceToSquared(He));if(e)for(let r=0,s=e.length;r<s;r++){const o=e[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)He.fromBufferAttribute(o,c),l&&(ua.fromBufferAttribute(t,c),He.add(ua)),a=Math.max(a,i.distanceToSquared(He))}this.boundingSphere.radius=Math.sqrt(a),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=e.position,a=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new De(new Float32Array(4*i.count),4));const s=this.getAttribute("tangent"),o=[],l=[];for(let P=0;P<i.count;P++)o[P]=new L,l[P]=new L;const c=new L,h=new L,u=new L,d=new Bt,p=new Bt,g=new Bt,v=new L,m=new L;function f(P,S,M){c.fromBufferAttribute(i,P),h.fromBufferAttribute(i,S),u.fromBufferAttribute(i,M),d.fromBufferAttribute(r,P),p.fromBufferAttribute(r,S),g.fromBufferAttribute(r,M),h.sub(c),u.sub(c),p.sub(d),g.sub(d);const C=1/(p.x*g.y-g.x*p.y);isFinite(C)&&(v.copy(h).multiplyScalar(g.y).addScaledVector(u,-p.y).multiplyScalar(C),m.copy(u).multiplyScalar(p.x).addScaledVector(h,-g.x).multiplyScalar(C),o[P].add(v),o[S].add(v),o[M].add(v),l[P].add(m),l[S].add(m),l[M].add(m))}let y=this.groups;y.length===0&&(y=[{start:0,count:t.count}]);for(let P=0,S=y.length;P<S;++P){const M=y[P],C=M.start,U=M.count;for(let O=C,B=C+U;O<B;O+=3)f(t.getX(O+0),t.getX(O+1),t.getX(O+2))}const x=new L,_=new L,T=new L,E=new L;function A(P){T.fromBufferAttribute(a,P),E.copy(T);const S=o[P];x.copy(S),x.sub(T.multiplyScalar(T.dot(S))).normalize(),_.crossVectors(E,S);const C=_.dot(l[P])<0?-1:1;s.setXYZW(P,x.x,x.y,x.z,C)}for(let P=0,S=y.length;P<S;++P){const M=y[P],C=M.start,U=M.count;for(let O=C,B=C+U;O<B;O+=3)A(t.getX(O+0)),A(t.getX(O+1)),A(t.getX(O+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new De(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let d=0,p=i.count;d<p;d++)i.setXYZ(d,0,0,0);const a=new L,r=new L,s=new L,o=new L,l=new L,c=new L,h=new L,u=new L;if(t)for(let d=0,p=t.count;d<p;d+=3){const g=t.getX(d+0),v=t.getX(d+1),m=t.getX(d+2);a.fromBufferAttribute(e,g),r.fromBufferAttribute(e,v),s.fromBufferAttribute(e,m),h.subVectors(s,r),u.subVectors(a,r),h.cross(u),o.fromBufferAttribute(i,g),l.fromBufferAttribute(i,v),c.fromBufferAttribute(i,m),o.add(h),l.add(h),c.add(h),i.setXYZ(g,o.x,o.y,o.z),i.setXYZ(v,l.x,l.y,l.z),i.setXYZ(m,c.x,c.y,c.z)}else for(let d=0,p=e.count;d<p;d+=3)a.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),s.fromBufferAttribute(e,d+2),h.subVectors(s,r),u.subVectors(a,r),h.cross(u),i.setXYZ(d+0,h.x,h.y,h.z),i.setXYZ(d+1,h.x,h.y,h.z),i.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)He.fromBufferAttribute(t,e),He.normalize(),t.setXYZ(e,He.x,He.y,He.z)}toNonIndexed(){function t(o,l){const c=o.array,h=o.itemSize,u=o.normalized,d=new c.constructor(l.length*h);let p=0,g=0;for(let v=0,m=l.length;v<m;v++){o.isInterleavedBufferAttribute?p=l[v]*o.data.stride+o.offset:p=l[v]*h;for(let f=0;f<h;f++)d[g++]=c[p++]}return new De(d,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new ve,i=this.index.array,a=this.attributes;for(const o in a){const l=a[o],c=t(l,i);e.setAttribute(o,c)}const r=this.morphAttributes;for(const o in r){const l=[],c=r[o];for(let h=0,u=c.length;h<u;h++){const d=c[h],p=t(d,i);l.push(p)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;const s=this.groups;for(let o=0,l=s.length;o<l;o++){const c=s[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){const t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const i=this.attributes;for(const l in i){const c=i[l];t.data.attributes[l]=c.toJSON(t.data)}const a={};let r=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){const p=c[u];h.push(p.toJSON(t.data))}h.length>0&&(a[l]=h,r=!0)}r&&(t.data.morphAttributes=a,t.data.morphTargetsRelative=this.morphTargetsRelative);const s=this.groups;s.length>0&&(t.data.groups=JSON.parse(JSON.stringify(s)));const o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const i=t.index;i!==null&&this.setIndex(i.clone());const a=t.attributes;for(const c in a){const h=a[c];this.setAttribute(c,h.clone(e))}const r=t.morphAttributes;for(const c in r){const h=[],u=r[c];for(let d=0,p=u.length;d<p;d++)h.push(u[d].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;const s=t.groups;for(let c=0,h=s.length;c<h;c++){const u=s[c];this.addGroup(u.start,u.count,u.materialIndex)}const o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());const l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const hh=new ee,Di=new Fr,Qr=new ai,uh=new L,ts=new L,es=new L,ns=new L,Po=new L,is=new L,dh=new L,as=new L;class vt extends fe{constructor(t=new ve,e=new $a){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){const a=e[i[0]];if(a!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,s=a.length;r<s;r++){const o=a[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){const i=this.geometry,a=i.attributes.position,r=i.morphAttributes.position,s=i.morphTargetsRelative;e.fromBufferAttribute(a,t);const o=this.morphTargetInfluences;if(r&&o){is.set(0,0,0);for(let l=0,c=r.length;l<c;l++){const h=o[l],u=r[l];h!==0&&(Po.fromBufferAttribute(u,t),s?is.addScaledVector(Po,h):is.addScaledVector(Po.sub(e),h))}e.add(is)}return e}raycast(t,e){const i=this.geometry,a=this.material,r=this.matrixWorld;a!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Qr.copy(i.boundingSphere),Qr.applyMatrix4(r),Di.copy(t.ray).recast(t.near),!(Qr.containsPoint(Di.origin)===!1&&(Di.intersectSphere(Qr,uh)===null||Di.origin.distanceToSquared(uh)>(t.far-t.near)**2))&&(hh.copy(r).invert(),Di.copy(t.ray).applyMatrix4(hh),!(i.boundingBox!==null&&Di.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,Di)))}_computeIntersections(t,e,i){let a;const r=this.geometry,s=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,p=r.drawRange;if(o!==null)if(Array.isArray(s))for(let g=0,v=d.length;g<v;g++){const m=d[g],f=s[m.materialIndex],y=Math.max(m.start,p.start),x=Math.min(o.count,Math.min(m.start+m.count,p.start+p.count));for(let _=y,T=x;_<T;_+=3){const E=o.getX(_),A=o.getX(_+1),P=o.getX(_+2);a=rs(this,f,t,i,c,h,u,E,A,P),a&&(a.faceIndex=Math.floor(_/3),a.face.materialIndex=m.materialIndex,e.push(a))}}else{const g=Math.max(0,p.start),v=Math.min(o.count,p.start+p.count);for(let m=g,f=v;m<f;m+=3){const y=o.getX(m),x=o.getX(m+1),_=o.getX(m+2);a=rs(this,s,t,i,c,h,u,y,x,_),a&&(a.faceIndex=Math.floor(m/3),e.push(a))}}else if(l!==void 0)if(Array.isArray(s))for(let g=0,v=d.length;g<v;g++){const m=d[g],f=s[m.materialIndex],y=Math.max(m.start,p.start),x=Math.min(l.count,Math.min(m.start+m.count,p.start+p.count));for(let _=y,T=x;_<T;_+=3){const E=_,A=_+1,P=_+2;a=rs(this,f,t,i,c,h,u,E,A,P),a&&(a.faceIndex=Math.floor(_/3),a.face.materialIndex=m.materialIndex,e.push(a))}}else{const g=Math.max(0,p.start),v=Math.min(l.count,p.start+p.count);for(let m=g,f=v;m<f;m+=3){const y=m,x=m+1,_=m+2;a=rs(this,s,t,i,c,h,u,y,x,_),a&&(a.faceIndex=Math.floor(m/3),e.push(a))}}}}function wp(n,t,e,i,a,r,s,o){let l;if(t.side===tn?l=i.intersectTriangle(s,r,a,!0,o):l=i.intersectTriangle(a,r,s,t.side===Ti,o),l===null)return null;as.copy(o),as.applyMatrix4(n.matrixWorld);const c=e.ray.origin.distanceTo(as);return c<e.near||c>e.far?null:{distance:c,point:as.clone(),object:n}}function rs(n,t,e,i,a,r,s,o,l,c){n.getVertexPosition(o,ts),n.getVertexPosition(l,es),n.getVertexPosition(c,ns);const h=wp(n,t,e,i,ts,es,ns,dh);if(h){const u=new L;wn.getBarycoord(dh,ts,es,ns,u),a&&(h.uv=wn.getInterpolatedAttribute(a,o,l,c,u,new Bt)),r&&(h.uv1=wn.getInterpolatedAttribute(r,o,l,c,u,new Bt)),s&&(h.normal=wn.getInterpolatedAttribute(s,o,l,c,u,new L),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));const d={a:o,b:l,c,normal:new L,materialIndex:0};wn.getNormal(ts,es,ns,d.normal),h.face=d,h.barycoord=u}return h}class st extends ve{constructor(t=1,e=1,i=1,a=1,r=1,s=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:a,heightSegments:r,depthSegments:s};const o=this;a=Math.floor(a),r=Math.floor(r),s=Math.floor(s);const l=[],c=[],h=[],u=[];let d=0,p=0;g("z","y","x",-1,-1,i,e,t,s,r,0),g("z","y","x",1,-1,i,e,-t,s,r,1),g("x","z","y",1,1,t,i,e,a,s,2),g("x","z","y",1,-1,t,i,-e,a,s,3),g("x","y","z",1,-1,t,e,i,a,r,4),g("x","y","z",-1,-1,t,e,-i,a,r,5),this.setIndex(l),this.setAttribute("position",new ne(c,3)),this.setAttribute("normal",new ne(h,3)),this.setAttribute("uv",new ne(u,2));function g(v,m,f,y,x,_,T,E,A,P,S){const M=_/A,C=T/P,U=_/2,O=T/2,B=E/2,W=A+1,k=P+1;let Z=0,G=0;const at=new L;for(let ht=0;ht<k;ht++){const _t=ht*C-O;for(let zt=0;zt<W;zt++){const Qt=zt*M-U;at[v]=Qt*y,at[m]=_t*x,at[f]=B,c.push(at.x,at.y,at.z),at[v]=0,at[m]=0,at[f]=E>0?1:-1,h.push(at.x,at.y,at.z),u.push(zt/A),u.push(1-ht/P),Z+=1}}for(let ht=0;ht<P;ht++)for(let _t=0;_t<A;_t++){const zt=d+_t+W*ht,Qt=d+_t+W*(ht+1),pe=d+(_t+1)+W*(ht+1),ie=d+(_t+1)+W*ht;l.push(zt,Qt,ie),l.push(Qt,pe,ie),G+=6}o.addGroup(p,G,S),p+=G,d+=Z}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new st(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function za(n){const t={};for(const e in n){t[e]={};for(const i in n[e]){const a=n[e][i];a&&(a.isColor||a.isMatrix3||a.isMatrix4||a.isVector2||a.isVector3||a.isVector4||a.isTexture||a.isQuaternion)?a.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=a.clone():Array.isArray(a)?t[e][i]=a.slice():t[e][i]=a}}return t}function Qe(n){const t={};for(let e=0;e<n.length;e++){const i=za(n[e]);for(const a in i)t[a]=i[a]}return t}function Tp(n){const t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function rd(n){const t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:re.workingColorSpace}const Ep={clone:za,merge:Qe};var Ap=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Rp=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class ii extends Vn{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Ap,this.fragmentShader=Rp,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=za(t.uniforms),this.uniformsGroups=Tp(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const a in this.uniforms){const s=this.uniforms[a].value;s&&s.isTexture?e.uniforms[a]={type:"t",value:s.toJSON(t).uuid}:s&&s.isColor?e.uniforms[a]={type:"c",value:s.getHex()}:s&&s.isVector2?e.uniforms[a]={type:"v2",value:s.toArray()}:s&&s.isVector3?e.uniforms[a]={type:"v3",value:s.toArray()}:s&&s.isVector4?e.uniforms[a]={type:"v4",value:s.toArray()}:s&&s.isMatrix3?e.uniforms[a]={type:"m3",value:s.toArray()}:s&&s.isMatrix4?e.uniforms[a]={type:"m4",value:s.toArray()}:e.uniforms[a]={value:s}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const i={};for(const a in this.extensions)this.extensions[a]===!0&&(i[a]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}}class sd extends fe{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ee,this.projectionMatrix=new ee,this.projectionMatrixInverse=new ee,this.coordinateSystem=On,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const hi=new L,fh=new Bt,ph=new Bt;class fn extends sd{constructor(t=50,e=1,i=.1,a=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=a,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=Sr*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(mr*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Sr*2*Math.atan(Math.tan(mr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){hi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(hi.x,hi.y).multiplyScalar(-t/hi.z),hi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(hi.x,hi.y).multiplyScalar(-t/hi.z)}getViewSize(t,e){return this.getViewBounds(t,fh,ph),e.subVectors(ph,fh)}setViewOffset(t,e,i,a,r,s){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=a,this.view.width=r,this.view.height=s,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(mr*.5*this.fov)/this.zoom,i=2*e,a=this.aspect*i,r=-.5*a;const s=this.view;if(this.view!==null&&this.view.enabled){const l=s.fullWidth,c=s.fullHeight;r+=s.offsetX*a/l,e-=s.offsetY*i/c,a*=s.width/l,i*=s.height/c}const o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+a,e,e-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const da=-90,fa=1;class Cp extends fe{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const a=new fn(da,fa,t,e);a.layers=this.layers,this.add(a);const r=new fn(da,fa,t,e);r.layers=this.layers,this.add(r);const s=new fn(da,fa,t,e);s.layers=this.layers,this.add(s);const o=new fn(da,fa,t,e);o.layers=this.layers,this.add(o);const l=new fn(da,fa,t,e);l.layers=this.layers,this.add(l);const c=new fn(da,fa,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[i,a,r,s,o,l]=e;for(const c of e)this.remove(c);if(t===On)i.up.set(0,1,0),i.lookAt(1,0,0),a.up.set(0,1,0),a.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),s.up.set(0,0,1),s.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Bs)i.up.set(0,-1,0),i.lookAt(-1,0,0),a.up.set(0,-1,0),a.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),s.up.set(0,0,-1),s.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:a}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[r,s,o,l,c,h]=this.children,u=t.getRenderTarget(),d=t.getActiveCubeFace(),p=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;const v=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,t.setRenderTarget(i,0,a),t.render(e,r),t.setRenderTarget(i,1,a),t.render(e,s),t.setRenderTarget(i,2,a),t.render(e,o),t.setRenderTarget(i,3,a),t.render(e,l),t.setRenderTarget(i,4,a),t.render(e,c),i.texture.generateMipmaps=v,t.setRenderTarget(i,5,a),t.render(e,h),t.setRenderTarget(u,d,p),t.xr.enabled=g,i.texture.needsPMREMUpdate=!0}}class od extends Ye{constructor(t=[],e=Fa,i,a,r,s,o,l,c,h){super(t,e,i,a,r,s,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class Pp extends Ei{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const i={width:t,height:t,depth:1},a=[i,i,i,i,i,i];this.texture=new od(a),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},a=new st(5,5,5),r=new ii({name:"CubemapFromEquirect",uniforms:za(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:tn,blending:Mi});r.uniforms.tEquirect.value=e;const s=new vt(a,r),o=e.minFilter;return e.minFilter===xi&&(e.minFilter=Nn),new Cp(1,10,this).update(t,s),e.minFilter=o,s.geometry.dispose(),s.material.dispose(),this}clear(t,e=!0,i=!0,a=!0){const r=t.getRenderTarget();for(let s=0;s<6;s++)t.setRenderTarget(this,s),t.clear(e,i,a);t.setRenderTarget(r)}}class Re extends fe{constructor(){super(),this.isGroup=!0,this.type="Group"}}const Lp={type:"move"};class Lo{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Re,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Re,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new L,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new L),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Re,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new L,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new L),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let a=null,r=null,s=null;const o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){s=!0;for(const v of t.hand.values()){const m=e.getJointPose(v,i),f=this._getHandJoint(c,v);m!==null&&(f.matrix.fromArray(m.transform.matrix),f.matrix.decompose(f.position,f.rotation,f.scale),f.matrixWorldNeedsUpdate=!0,f.jointRadius=m.radius),f.visible=m!==null}const h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),p=.02,g=.005;c.inputState.pinching&&d>p+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&d<=p-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(a=e.getPose(t.targetRaySpace,i),a===null&&r!==null&&(a=r),a!==null&&(o.matrix.fromArray(a.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,a.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(a.linearVelocity)):o.hasLinearVelocity=!1,a.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(a.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Lp)))}return o!==null&&(o.visible=a!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=s!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const i=new Re;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}}class Sc{constructor(t,e=1,i=1e3){this.isFog=!0,this.name="",this.color=new Dt(t),this.near=e,this.far=i}clone(){return new Sc(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}}class ld extends fe{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new gn,this.environmentIntensity=1,this.environmentRotation=new gn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}class Dp{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=jl,this.updateRanges=[],this.version=0,this.uuid=ei()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,i){t*=this.stride,i*=e.stride;for(let a=0,r=this.stride;a<r;a++)this.array[t+a]=e.array[i+a];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=ei()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),i=new this.constructor(e,this.stride);return i.setUsage(this.usage),i}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=ei()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const Je=new L;class Hs{constructor(t,e,i,a=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=i,this.normalized=a}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,i=this.data.count;e<i;e++)Je.fromBufferAttribute(this,e),Je.applyMatrix4(t),this.setXYZ(e,Je.x,Je.y,Je.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)Je.fromBufferAttribute(this,e),Je.applyNormalMatrix(t),this.setXYZ(e,Je.x,Je.y,Je.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)Je.fromBufferAttribute(this,e),Je.transformDirection(t),this.setXYZ(e,Je.x,Je.y,Je.z);return this}getComponent(t,e){let i=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(i=Rn(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=ce(i,this.array)),this.data.array[t*this.data.stride+this.offset+e]=i,this}setX(t,e){return this.normalized&&(e=ce(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=ce(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=ce(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=ce(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=Rn(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=Rn(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=Rn(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=Rn(e,this.array)),e}setXY(t,e,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=ce(e,this.array),i=ce(i,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this}setXYZ(t,e,i,a){return t=t*this.data.stride+this.offset,this.normalized&&(e=ce(e,this.array),i=ce(i,this.array),a=ce(a,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=a,this}setXYZW(t,e,i,a,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=ce(e,this.array),i=ce(i,this.array),a=ce(a,this.array),r=ce(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=a,this.data.array[t+3]=r,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let i=0;i<this.count;i++){const a=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[a+r])}return new De(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new Hs(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let i=0;i<this.count;i++){const a=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[a+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class Ba extends Vn{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Dt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}let pa;const tr=new L,ma=new L,ga=new L,_a=new Bt,er=new Bt,cd=new ee,ss=new L,nr=new L,os=new L,mh=new Bt,Do=new Bt,gh=new Bt;class Tr extends fe{constructor(t=new Ba){if(super(),this.isSprite=!0,this.type="Sprite",pa===void 0){pa=new ve;const e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new Dp(e,5);pa.setIndex([0,1,2,0,2,3]),pa.setAttribute("position",new Hs(i,3,0,!1)),pa.setAttribute("uv",new Hs(i,2,3,!1))}this.geometry=pa,this.material=t,this.center=new Bt(.5,.5),this.count=1}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),ma.setFromMatrixScale(this.matrixWorld),cd.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),ga.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&ma.multiplyScalar(-ga.z);const i=this.material.rotation;let a,r;i!==0&&(r=Math.cos(i),a=Math.sin(i));const s=this.center;ls(ss.set(-.5,-.5,0),ga,s,ma,a,r),ls(nr.set(.5,-.5,0),ga,s,ma,a,r),ls(os.set(.5,.5,0),ga,s,ma,a,r),mh.set(0,0),Do.set(1,0),gh.set(1,1);let o=t.ray.intersectTriangle(ss,nr,os,!1,tr);if(o===null&&(ls(nr.set(-.5,.5,0),ga,s,ma,a,r),Do.set(0,1),o=t.ray.intersectTriangle(ss,os,nr,!1,tr),o===null))return;const l=t.ray.origin.distanceTo(tr);l<t.near||l>t.far||e.push({distance:l,point:tr.clone(),uv:wn.getInterpolation(tr,ss,nr,os,mh,Do,gh,new Bt),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}}function ls(n,t,e,i,a,r){_a.subVectors(n,e).addScalar(.5).multiply(i),a!==void 0?(er.x=r*_a.x-a*_a.y,er.y=a*_a.x+r*_a.y):er.copy(_a),n.copy(t),n.x+=er.x,n.y+=er.y,n.applyMatrix4(cd)}class Ip extends Ye{constructor(t=null,e=1,i=1,a,r,s,o,l,c=mn,h=mn,u,d){super(null,s,o,l,c,h,a,r,u,d),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class _h extends De{constructor(t,e,i,a=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=a}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const va=new ee,vh=new ee,cs=[],xh=new Zi,Up=new ee,ir=new vt,ar=new ai;class Si extends vt{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new _h(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let a=0;a<i;a++)this.setMatrixAt(a,Up)}computeBoundingBox(){const t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Zi),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,va),xh.copy(t.boundingBox).applyMatrix4(va),this.boundingBox.union(xh)}computeBoundingSphere(){const t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new ai),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,va),ar.copy(t.boundingSphere).applyMatrix4(va),this.boundingSphere.union(ar)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){const i=e.morphTargetInfluences,a=this.morphTexture.source.data.data,r=i.length+1,s=t*r+1;for(let o=0;o<i.length;o++)i[o]=a[s+o]}raycast(t,e){const i=this.matrixWorld,a=this.count;if(ir.geometry=this.geometry,ir.material=this.material,ir.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ar.copy(this.boundingSphere),ar.applyMatrix4(i),t.ray.intersectsSphere(ar)!==!1))for(let r=0;r<a;r++){this.getMatrixAt(r,va),vh.multiplyMatrices(i,va),ir.matrixWorld=vh,ir.raycast(t,cs);for(let s=0,o=cs.length;s<o;s++){const l=cs[s];l.instanceId=r,l.object=this,e.push(l)}cs.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new _h(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){const i=e.morphTargetInfluences,a=i.length+1;this.morphTexture===null&&(this.morphTexture=new Ip(new Float32Array(a*this.count),a,this.count,_c,Fn));const r=this.morphTexture.source.data.data;let s=0;for(let c=0;c<i.length;c++)s+=i[c];const o=this.geometry.morphTargetsRelative?1:1-s,l=a*t;r[l]=o,r.set(i,l+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const Io=new L,Np=new L,Fp=new $t;class ki{constructor(t=new L(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,a){return this.normal.set(t,e,i),this.constant=a,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){const a=Io.subVectors(i,e).cross(Np.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(a,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const i=t.delta(Io),a=this.normal.dot(i);if(a===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const r=-(t.start.dot(this.normal)+this.constant)/a;return r<0||r>1?null:e.copy(t.start).addScaledVector(i,r)}intersectsLine(t){const e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const i=e||Fp.getNormalMatrix(t),a=this.coplanarPoint(Io).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-a.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Ii=new ai,Op=new Bt(.5,.5),hs=new L;class wc{constructor(t=new ki,e=new ki,i=new ki,a=new ki,r=new ki,s=new ki){this.planes=[t,e,i,a,r,s]}set(t,e,i,a,r,s){const o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(i),o[3].copy(a),o[4].copy(r),o[5].copy(s),this}copy(t){const e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=On,i=!1){const a=this.planes,r=t.elements,s=r[0],o=r[1],l=r[2],c=r[3],h=r[4],u=r[5],d=r[6],p=r[7],g=r[8],v=r[9],m=r[10],f=r[11],y=r[12],x=r[13],_=r[14],T=r[15];if(a[0].setComponents(c-s,p-h,f-g,T-y).normalize(),a[1].setComponents(c+s,p+h,f+g,T+y).normalize(),a[2].setComponents(c+o,p+u,f+v,T+x).normalize(),a[3].setComponents(c-o,p-u,f-v,T-x).normalize(),i)a[4].setComponents(l,d,m,_).normalize(),a[5].setComponents(c-l,p-d,f-m,T-_).normalize();else if(a[4].setComponents(c-l,p-d,f-m,T-_).normalize(),e===On)a[5].setComponents(c+l,p+d,f+m,T+_).normalize();else if(e===Bs)a[5].setComponents(l,d,m,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Ii.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Ii.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Ii)}intersectsSprite(t){Ii.center.set(0,0,0);const e=Op.distanceTo(t.center);return Ii.radius=.7071067811865476+e,Ii.applyMatrix4(t.matrixWorld),this.intersectsSphere(Ii)}intersectsSphere(t){const e=this.planes,i=t.center,a=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<a)return!1;return!0}intersectsBox(t){const e=this.planes;for(let i=0;i<6;i++){const a=e[i];if(hs.x=a.normal.x>0?t.max.x:t.min.x,hs.y=a.normal.y>0?t.max.y:t.min.y,hs.z=a.normal.z>0?t.max.z:t.min.z,a.distanceToPoint(hs)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class hd extends Vn{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Dt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}}const Vs=new L,Ws=new L,yh=new ee,rr=new Fr,us=new ai,Uo=new L,Mh=new L;class kp extends fe{constructor(t=new ve,e=new hd){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,i=[0];for(let a=1,r=e.count;a<r;a++)Vs.fromBufferAttribute(e,a-1),Ws.fromBufferAttribute(e,a),i[a]=i[a-1],i[a]+=Vs.distanceTo(Ws);t.setAttribute("lineDistance",new ne(i,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){const i=this.geometry,a=this.matrixWorld,r=t.params.Line.threshold,s=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),us.copy(i.boundingSphere),us.applyMatrix4(a),us.radius+=r,t.ray.intersectsSphere(us)===!1)return;yh.copy(a).invert(),rr.copy(t.ray).applyMatrix4(yh);const o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=this.isLineSegments?2:1,h=i.index,d=i.attributes.position;if(h!==null){const p=Math.max(0,s.start),g=Math.min(h.count,s.start+s.count);for(let v=p,m=g-1;v<m;v+=c){const f=h.getX(v),y=h.getX(v+1),x=ds(this,t,rr,l,f,y,v);x&&e.push(x)}if(this.isLineLoop){const v=h.getX(g-1),m=h.getX(p),f=ds(this,t,rr,l,v,m,g-1);f&&e.push(f)}}else{const p=Math.max(0,s.start),g=Math.min(d.count,s.start+s.count);for(let v=p,m=g-1;v<m;v+=c){const f=ds(this,t,rr,l,v,v+1,v);f&&e.push(f)}if(this.isLineLoop){const v=ds(this,t,rr,l,g-1,p,g-1);v&&e.push(v)}}}updateMorphTargets(){const e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){const a=e[i[0]];if(a!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,s=a.length;r<s;r++){const o=a[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}}function ds(n,t,e,i,a,r,s){const o=n.geometry.attributes.position;if(Vs.fromBufferAttribute(o,a),Ws.fromBufferAttribute(o,r),e.distanceSqToSegment(Vs,Ws,Uo,Mh)>i)return;Uo.applyMatrix4(n.matrixWorld);const c=t.ray.origin.distanceTo(Uo);if(!(c<t.near||c>t.far))return{distance:c,point:Mh.clone().applyMatrix4(n.matrixWorld),index:s,face:null,faceIndex:null,barycoord:null,object:n}}class Or extends Vn{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Dt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}const bh=new ee,Yl=new Fr,fs=new ai,ps=new L;class to extends fe{constructor(t=new ve,e=new Or){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){const i=this.geometry,a=this.matrixWorld,r=t.params.Points.threshold,s=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),fs.copy(i.boundingSphere),fs.applyMatrix4(a),fs.radius+=r,t.ray.intersectsSphere(fs)===!1)return;bh.copy(a).invert(),Yl.copy(t.ray).applyMatrix4(bh);const o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=i.index,u=i.attributes.position;if(c!==null){const d=Math.max(0,s.start),p=Math.min(c.count,s.start+s.count);for(let g=d,v=p;g<v;g++){const m=c.getX(g);ps.fromBufferAttribute(u,m),Sh(ps,m,l,a,t,e,this)}}else{const d=Math.max(0,s.start),p=Math.min(u.count,s.start+s.count);for(let g=d,v=p;g<v;g++)ps.fromBufferAttribute(u,g),Sh(ps,g,l,a,t,e,this)}}updateMorphTargets(){const e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){const a=e[i[0]];if(a!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,s=a.length;r<s;r++){const o=a[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}}function Sh(n,t,e,i,a,r,s){const o=Yl.distanceSqToPoint(n);if(o<e){const l=new L;Yl.closestPointToPoint(n,l),l.applyMatrix4(i);const c=a.ray.origin.distanceTo(l);if(c<a.near||c>a.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:s})}}class Wn extends Ye{constructor(t,e,i,a,r,s,o,l,c){super(t,e,i,a,r,s,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class ud extends Ye{constructor(t,e,i=ji,a,r,s,o=mn,l=mn,c,h=Mr,u=1){if(h!==Mr&&h!==br)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const d={width:t,height:e,depth:u};super(d,a,r,s,o,l,h,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new bc(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}class dd extends Ye{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}}class ti extends ve{constructor(t=1,e=1,i=4,a=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:t,height:e,capSegments:i,radialSegments:a,heightSegments:r},e=Math.max(0,e),i=Math.max(1,Math.floor(i)),a=Math.max(3,Math.floor(a)),r=Math.max(1,Math.floor(r));const s=[],o=[],l=[],c=[],h=e/2,u=Math.PI/2*t,d=e,p=2*u+d,g=i*2+r,v=a+1,m=new L,f=new L;for(let y=0;y<=g;y++){let x=0,_=0,T=0,E=0;if(y<=i){const S=y/i,M=S*Math.PI/2;_=-h-t*Math.cos(M),T=t*Math.sin(M),E=-t*Math.cos(M),x=S*u}else if(y<=i+r){const S=(y-i)/r;_=-h+S*e,T=t,E=0,x=u+S*d}else{const S=(y-i-r)/i,M=S*Math.PI/2;_=h+t*Math.sin(M),T=t*Math.cos(M),E=t*Math.sin(M),x=u+d+S*u}const A=Math.max(0,Math.min(1,x/p));let P=0;y===0?P=.5/a:y===g&&(P=-.5/a);for(let S=0;S<=a;S++){const M=S/a,C=M*Math.PI*2,U=Math.sin(C),O=Math.cos(C);f.x=-T*O,f.y=_,f.z=T*U,o.push(f.x,f.y,f.z),m.set(-T*O,E,T*U),m.normalize(),l.push(m.x,m.y,m.z),c.push(M+P,A)}if(y>0){const S=(y-1)*v;for(let M=0;M<a;M++){const C=S+M,U=S+M+1,O=y*v+M,B=y*v+M+1;s.push(C,U,O),s.push(U,B,O)}}}this.setIndex(s),this.setAttribute("position",new ne(o,3)),this.setAttribute("normal",new ne(l,3)),this.setAttribute("uv",new ne(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ti(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}}class Tc extends ve{constructor(t=1,e=32,i=0,a=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:i,thetaLength:a},e=Math.max(3,e);const r=[],s=[],o=[],l=[],c=new L,h=new Bt;s.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let u=0,d=3;u<=e;u++,d+=3){const p=i+u/e*a;c.x=t*Math.cos(p),c.y=t*Math.sin(p),s.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(s[d]/t+1)/2,h.y=(s[d+1]/t+1)/2,l.push(h.x,h.y)}for(let u=1;u<=e;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new ne(s,3)),this.setAttribute("normal",new ne(o,3)),this.setAttribute("uv",new ne(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Tc(t.radius,t.segments,t.thetaStart,t.thetaLength)}}class Xt extends ve{constructor(t=1,e=1,i=1,a=32,r=1,s=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:a,heightSegments:r,openEnded:s,thetaStart:o,thetaLength:l};const c=this;a=Math.floor(a),r=Math.floor(r);const h=[],u=[],d=[],p=[];let g=0;const v=[],m=i/2;let f=0;y(),s===!1&&(t>0&&x(!0),e>0&&x(!1)),this.setIndex(h),this.setAttribute("position",new ne(u,3)),this.setAttribute("normal",new ne(d,3)),this.setAttribute("uv",new ne(p,2));function y(){const _=new L,T=new L;let E=0;const A=(e-t)/i;for(let P=0;P<=r;P++){const S=[],M=P/r,C=M*(e-t)+t;for(let U=0;U<=a;U++){const O=U/a,B=O*l+o,W=Math.sin(B),k=Math.cos(B);T.x=C*W,T.y=-M*i+m,T.z=C*k,u.push(T.x,T.y,T.z),_.set(W,A,k).normalize(),d.push(_.x,_.y,_.z),p.push(O,1-M),S.push(g++)}v.push(S)}for(let P=0;P<a;P++)for(let S=0;S<r;S++){const M=v[S][P],C=v[S+1][P],U=v[S+1][P+1],O=v[S][P+1];(t>0||S!==0)&&(h.push(M,C,O),E+=3),(e>0||S!==r-1)&&(h.push(C,U,O),E+=3)}c.addGroup(f,E,0),f+=E}function x(_){const T=g,E=new Bt,A=new L;let P=0;const S=_===!0?t:e,M=_===!0?1:-1;for(let U=1;U<=a;U++)u.push(0,m*M,0),d.push(0,M,0),p.push(.5,.5),g++;const C=g;for(let U=0;U<=a;U++){const B=U/a*l+o,W=Math.cos(B),k=Math.sin(B);A.x=S*k,A.y=m*M,A.z=S*W,u.push(A.x,A.y,A.z),d.push(0,M,0),E.x=W*.5+.5,E.y=k*.5*M+.5,p.push(E.x,E.y),g++}for(let U=0;U<a;U++){const O=T+U,B=C+U;_===!0?h.push(B,B+1,O):h.push(B+1,B,O),P+=3}c.addGroup(f,P,_===!0?1:2),f+=P}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Xt(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class wi extends Xt{constructor(t=1,e=1,i=32,a=1,r=!1,s=0,o=Math.PI*2){super(0,t,e,i,a,r,s,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:i,heightSegments:a,openEnded:r,thetaStart:s,thetaLength:o}}static fromJSON(t){return new wi(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Ec extends ve{constructor(t=[],e=[],i=1,a=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:i,detail:a};const r=[],s=[];o(a),c(i),h(),this.setAttribute("position",new ne(r,3)),this.setAttribute("normal",new ne(r.slice(),3)),this.setAttribute("uv",new ne(s,2)),a===0?this.computeVertexNormals():this.normalizeNormals();function o(y){const x=new L,_=new L,T=new L;for(let E=0;E<e.length;E+=3)p(e[E+0],x),p(e[E+1],_),p(e[E+2],T),l(x,_,T,y)}function l(y,x,_,T){const E=T+1,A=[];for(let P=0;P<=E;P++){A[P]=[];const S=y.clone().lerp(_,P/E),M=x.clone().lerp(_,P/E),C=E-P;for(let U=0;U<=C;U++)U===0&&P===E?A[P][U]=S:A[P][U]=S.clone().lerp(M,U/C)}for(let P=0;P<E;P++)for(let S=0;S<2*(E-P)-1;S++){const M=Math.floor(S/2);S%2===0?(d(A[P][M+1]),d(A[P+1][M]),d(A[P][M])):(d(A[P][M+1]),d(A[P+1][M+1]),d(A[P+1][M]))}}function c(y){const x=new L;for(let _=0;_<r.length;_+=3)x.x=r[_+0],x.y=r[_+1],x.z=r[_+2],x.normalize().multiplyScalar(y),r[_+0]=x.x,r[_+1]=x.y,r[_+2]=x.z}function h(){const y=new L;for(let x=0;x<r.length;x+=3){y.x=r[x+0],y.y=r[x+1],y.z=r[x+2];const _=m(y)/2/Math.PI+.5,T=f(y)/Math.PI+.5;s.push(_,1-T)}g(),u()}function u(){for(let y=0;y<s.length;y+=6){const x=s[y+0],_=s[y+2],T=s[y+4],E=Math.max(x,_,T),A=Math.min(x,_,T);E>.9&&A<.1&&(x<.2&&(s[y+0]+=1),_<.2&&(s[y+2]+=1),T<.2&&(s[y+4]+=1))}}function d(y){r.push(y.x,y.y,y.z)}function p(y,x){const _=y*3;x.x=t[_+0],x.y=t[_+1],x.z=t[_+2]}function g(){const y=new L,x=new L,_=new L,T=new L,E=new Bt,A=new Bt,P=new Bt;for(let S=0,M=0;S<r.length;S+=9,M+=6){y.set(r[S+0],r[S+1],r[S+2]),x.set(r[S+3],r[S+4],r[S+5]),_.set(r[S+6],r[S+7],r[S+8]),E.set(s[M+0],s[M+1]),A.set(s[M+2],s[M+3]),P.set(s[M+4],s[M+5]),T.copy(y).add(x).add(_).divideScalar(3);const C=m(T);v(E,M+0,y,C),v(A,M+2,x,C),v(P,M+4,_,C)}}function v(y,x,_,T){T<0&&y.x===1&&(s[x]=y.x-1),_.x===0&&_.z===0&&(s[x]=T/2/Math.PI+.5)}function m(y){return Math.atan2(y.z,-y.x)}function f(y){return Math.atan2(-y.y,Math.sqrt(y.x*y.x+y.z*y.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ec(t.vertices,t.indices,t.radius,t.details)}}function zp(n,t,e=2){const i=t&&t.length,a=i?t[0]*e:n.length;let r=fd(n,0,a,e,!0);const s=[];if(!r||r.next===r.prev)return s;let o,l,c;if(i&&(r=Wp(n,t,r,e)),n.length>80*e){o=1/0,l=1/0;let h=-1/0,u=-1/0;for(let d=e;d<a;d+=e){const p=n[d],g=n[d+1];p<o&&(o=p),g<l&&(l=g),p>h&&(h=p),g>u&&(u=g)}c=Math.max(h-o,u-l),c=c!==0?32767/c:0}return Er(r,s,e,o,l,c,0),s}function fd(n,t,e,i,a){let r;if(a===em(n,t,e,i)>0)for(let s=t;s<e;s+=i)r=wh(s/i|0,n[s],n[s+1],r);else for(let s=e-i;s>=t;s-=i)r=wh(s/i|0,n[s],n[s+1],r);return r&&Ga(r,r.next)&&(Rr(r),r=r.next),r}function Yi(n,t){if(!n)return n;t||(t=n);let e=n,i;do if(i=!1,!e.steiner&&(Ga(e,e.next)||Ee(e.prev,e,e.next)===0)){if(Rr(e),e=t=e.prev,e===e.next)break;i=!0}else e=e.next;while(i||e!==t);return t}function Er(n,t,e,i,a,r,s){if(!n)return;!s&&r&&jp(n,i,a,r);let o=n;for(;n.prev!==n.next;){const l=n.prev,c=n.next;if(r?Gp(n,i,a,r):Bp(n)){t.push(l.i,n.i,c.i),Rr(n),n=c.next,o=c.next;continue}if(n=c,n===o){s?s===1?(n=Hp(Yi(n),t),Er(n,t,e,i,a,r,2)):s===2&&Vp(n,t,e,i,a,r):Er(Yi(n),t,e,i,a,r,1);break}}}function Bp(n){const t=n.prev,e=n,i=n.next;if(Ee(t,e,i)>=0)return!1;const a=t.x,r=e.x,s=i.x,o=t.y,l=e.y,c=i.y,h=Math.min(a,r,s),u=Math.min(o,l,c),d=Math.max(a,r,s),p=Math.max(o,l,c);let g=i.next;for(;g!==t;){if(g.x>=h&&g.x<=d&&g.y>=u&&g.y<=p&&hr(a,o,r,l,s,c,g.x,g.y)&&Ee(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function Gp(n,t,e,i){const a=n.prev,r=n,s=n.next;if(Ee(a,r,s)>=0)return!1;const o=a.x,l=r.x,c=s.x,h=a.y,u=r.y,d=s.y,p=Math.min(o,l,c),g=Math.min(h,u,d),v=Math.max(o,l,c),m=Math.max(h,u,d),f=Zl(p,g,t,e,i),y=Zl(v,m,t,e,i);let x=n.prevZ,_=n.nextZ;for(;x&&x.z>=f&&_&&_.z<=y;){if(x.x>=p&&x.x<=v&&x.y>=g&&x.y<=m&&x!==a&&x!==s&&hr(o,h,l,u,c,d,x.x,x.y)&&Ee(x.prev,x,x.next)>=0||(x=x.prevZ,_.x>=p&&_.x<=v&&_.y>=g&&_.y<=m&&_!==a&&_!==s&&hr(o,h,l,u,c,d,_.x,_.y)&&Ee(_.prev,_,_.next)>=0))return!1;_=_.nextZ}for(;x&&x.z>=f;){if(x.x>=p&&x.x<=v&&x.y>=g&&x.y<=m&&x!==a&&x!==s&&hr(o,h,l,u,c,d,x.x,x.y)&&Ee(x.prev,x,x.next)>=0)return!1;x=x.prevZ}for(;_&&_.z<=y;){if(_.x>=p&&_.x<=v&&_.y>=g&&_.y<=m&&_!==a&&_!==s&&hr(o,h,l,u,c,d,_.x,_.y)&&Ee(_.prev,_,_.next)>=0)return!1;_=_.nextZ}return!0}function Hp(n,t){let e=n;do{const i=e.prev,a=e.next.next;!Ga(i,a)&&md(i,e,e.next,a)&&Ar(i,a)&&Ar(a,i)&&(t.push(i.i,e.i,a.i),Rr(e),Rr(e.next),e=n=a),e=e.next}while(e!==n);return Yi(e)}function Vp(n,t,e,i,a,r){let s=n;do{let o=s.next.next;for(;o!==s.prev;){if(s.i!==o.i&&Jp(s,o)){let l=gd(s,o);s=Yi(s,s.next),l=Yi(l,l.next),Er(s,t,e,i,a,r,0),Er(l,t,e,i,a,r,0);return}o=o.next}s=s.next}while(s!==n)}function Wp(n,t,e,i){const a=[];for(let r=0,s=t.length;r<s;r++){const o=t[r]*i,l=r<s-1?t[r+1]*i:n.length,c=fd(n,o,l,i,!1);c===c.next&&(c.steiner=!0),a.push(Zp(c))}a.sort(Xp);for(let r=0;r<a.length;r++)e=qp(a[r],e);return e}function Xp(n,t){let e=n.x-t.x;if(e===0&&(e=n.y-t.y,e===0)){const i=(n.next.y-n.y)/(n.next.x-n.x),a=(t.next.y-t.y)/(t.next.x-t.x);e=i-a}return e}function qp(n,t){const e=$p(n,t);if(!e)return t;const i=gd(e,n);return Yi(i,i.next),Yi(e,e.next)}function $p(n,t){let e=t;const i=n.x,a=n.y;let r=-1/0,s;if(Ga(n,e))return e;do{if(Ga(n,e.next))return e.next;if(a<=e.y&&a>=e.next.y&&e.next.y!==e.y){const u=e.x+(a-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(u<=i&&u>r&&(r=u,s=e.x<e.next.x?e:e.next,u===i))return s}e=e.next}while(e!==t);if(!s)return null;const o=s,l=s.x,c=s.y;let h=1/0;e=s;do{if(i>=e.x&&e.x>=l&&i!==e.x&&pd(a<c?i:r,a,l,c,a<c?r:i,a,e.x,e.y)){const u=Math.abs(a-e.y)/(i-e.x);Ar(e,n)&&(u<h||u===h&&(e.x>s.x||e.x===s.x&&Kp(s,e)))&&(s=e,h=u)}e=e.next}while(e!==o);return s}function Kp(n,t){return Ee(n.prev,n,t.prev)<0&&Ee(t.next,n,n.next)<0}function jp(n,t,e,i){let a=n;do a.z===0&&(a.z=Zl(a.x,a.y,t,e,i)),a.prevZ=a.prev,a.nextZ=a.next,a=a.next;while(a!==n);a.prevZ.nextZ=null,a.prevZ=null,Yp(a)}function Yp(n){let t,e=1;do{let i=n,a;n=null;let r=null;for(t=0;i;){t++;let s=i,o=0;for(let c=0;c<e&&(o++,s=s.nextZ,!!s);c++);let l=e;for(;o>0||l>0&&s;)o!==0&&(l===0||!s||i.z<=s.z)?(a=i,i=i.nextZ,o--):(a=s,s=s.nextZ,l--),r?r.nextZ=a:n=a,a.prevZ=r,r=a;i=s}r.nextZ=null,e*=2}while(t>1);return n}function Zl(n,t,e,i,a){return n=(n-e)*a|0,t=(t-i)*a|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,n|t<<1}function Zp(n){let t=n,e=n;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==n);return e}function pd(n,t,e,i,a,r,s,o){return(a-s)*(t-o)>=(n-s)*(r-o)&&(n-s)*(i-o)>=(e-s)*(t-o)&&(e-s)*(r-o)>=(a-s)*(i-o)}function hr(n,t,e,i,a,r,s,o){return!(n===s&&t===o)&&pd(n,t,e,i,a,r,s,o)}function Jp(n,t){return n.next.i!==t.i&&n.prev.i!==t.i&&!Qp(n,t)&&(Ar(n,t)&&Ar(t,n)&&tm(n,t)&&(Ee(n.prev,n,t.prev)||Ee(n,t.prev,t))||Ga(n,t)&&Ee(n.prev,n,n.next)>0&&Ee(t.prev,t,t.next)>0)}function Ee(n,t,e){return(t.y-n.y)*(e.x-t.x)-(t.x-n.x)*(e.y-t.y)}function Ga(n,t){return n.x===t.x&&n.y===t.y}function md(n,t,e,i){const a=gs(Ee(n,t,e)),r=gs(Ee(n,t,i)),s=gs(Ee(e,i,n)),o=gs(Ee(e,i,t));return!!(a!==r&&s!==o||a===0&&ms(n,e,t)||r===0&&ms(n,i,t)||s===0&&ms(e,n,i)||o===0&&ms(e,t,i))}function ms(n,t,e){return t.x<=Math.max(n.x,e.x)&&t.x>=Math.min(n.x,e.x)&&t.y<=Math.max(n.y,e.y)&&t.y>=Math.min(n.y,e.y)}function gs(n){return n>0?1:n<0?-1:0}function Qp(n,t){let e=n;do{if(e.i!==n.i&&e.next.i!==n.i&&e.i!==t.i&&e.next.i!==t.i&&md(e,e.next,n,t))return!0;e=e.next}while(e!==n);return!1}function Ar(n,t){return Ee(n.prev,n,n.next)<0?Ee(n,t,n.next)>=0&&Ee(n,n.prev,t)>=0:Ee(n,t,n.prev)<0||Ee(n,n.next,t)<0}function tm(n,t){let e=n,i=!1;const a=(n.x+t.x)/2,r=(n.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&a<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(i=!i),e=e.next;while(e!==n);return i}function gd(n,t){const e=Jl(n.i,n.x,n.y),i=Jl(t.i,t.x,t.y),a=n.next,r=t.prev;return n.next=t,t.prev=n,e.next=a,a.prev=e,i.next=e,e.prev=i,r.next=i,i.prev=r,i}function wh(n,t,e,i){const a=Jl(n,t,e);return i?(a.next=i.next,a.prev=i,i.next.prev=a,i.next=a):(a.prev=a,a.next=a),a}function Rr(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function Jl(n,t,e){return{i:n,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function em(n,t,e,i){let a=0;for(let r=t,s=e-i;r<e;r+=i)a+=(n[s]-n[r])*(n[r+1]+n[s+1]),s=r;return a}class nm{static triangulate(t,e,i=2){return zp(t,e,i)}}class Ac{static area(t){const e=t.length;let i=0;for(let a=e-1,r=0;r<e;a=r++)i+=t[a].x*t[r].y-t[r].x*t[a].y;return i*.5}static isClockWise(t){return Ac.area(t)<0}static triangulateShape(t,e){const i=[],a=[],r=[];Th(t),Eh(i,t);let s=t.length;e.forEach(Th);for(let l=0;l<e.length;l++)a.push(s),s+=e[l].length,Eh(i,e[l]);const o=nm.triangulate(i,a);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}}function Th(n){const t=n.length;t>2&&n[t-1].equals(n[0])&&n.pop()}function Eh(n,t){for(let e=0;e<t.length;e++)n.push(t[e].x),n.push(t[e].y)}class eo extends Ec{constructor(t=1,e=0){const i=(1+Math.sqrt(5))/2,a=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(a,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new eo(t.radius,t.detail)}}class Ji extends ve{constructor(t=1,e=1,i=1,a=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:a};const r=t/2,s=e/2,o=Math.floor(i),l=Math.floor(a),c=o+1,h=l+1,u=t/o,d=e/l,p=[],g=[],v=[],m=[];for(let f=0;f<h;f++){const y=f*d-s;for(let x=0;x<c;x++){const _=x*u-r;g.push(_,-y,0),v.push(0,0,1),m.push(x/o),m.push(1-f/l)}}for(let f=0;f<l;f++)for(let y=0;y<o;y++){const x=y+c*f,_=y+c*(f+1),T=y+1+c*(f+1),E=y+1+c*f;p.push(x,_,E),p.push(_,T,E)}this.setIndex(p),this.setAttribute("position",new ne(g,3)),this.setAttribute("normal",new ne(v,3)),this.setAttribute("uv",new ne(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ji(t.width,t.height,t.widthSegments,t.heightSegments)}}class oe extends ve{constructor(t=1,e=32,i=16,a=0,r=Math.PI*2,s=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:a,phiLength:r,thetaStart:s,thetaLength:o},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));const l=Math.min(s+o,Math.PI);let c=0;const h=[],u=new L,d=new L,p=[],g=[],v=[],m=[];for(let f=0;f<=i;f++){const y=[],x=f/i;let _=0;f===0&&s===0?_=.5/e:f===i&&l===Math.PI&&(_=-.5/e);for(let T=0;T<=e;T++){const E=T/e;u.x=-t*Math.cos(a+E*r)*Math.sin(s+x*o),u.y=t*Math.cos(s+x*o),u.z=t*Math.sin(a+E*r)*Math.sin(s+x*o),g.push(u.x,u.y,u.z),d.copy(u).normalize(),v.push(d.x,d.y,d.z),m.push(E+_,1-x),y.push(c++)}h.push(y)}for(let f=0;f<i;f++)for(let y=0;y<e;y++){const x=h[f][y+1],_=h[f][y],T=h[f+1][y],E=h[f+1][y+1];(f!==0||s>0)&&p.push(x,_,E),(f!==i-1||l<Math.PI)&&p.push(_,T,E)}this.setIndex(p),this.setAttribute("position",new ne(g,3)),this.setAttribute("normal",new ne(v,3)),this.setAttribute("uv",new ne(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new oe(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class Mn extends Vn{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Dt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Dt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Qs,this.normalScale=new Bt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new gn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class im extends Vn{constructor(t){super(),this.isMeshPhongMaterial=!0,this.type="MeshPhongMaterial",this.color=new Dt(16777215),this.specular=new Dt(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Dt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Qs,this.normalScale=new Bt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new gn,this.combine=Zs,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.specular.copy(t.specular),this.shininess=t.shininess,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class Le extends Vn{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Dt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Dt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Qs,this.normalScale=new Bt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new gn,this.combine=Zs,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class am extends Vn{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Uf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class rm extends Vn{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}class _d extends fe{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Dt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}}class sm extends _d{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(fe.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Dt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}}const No=new ee,Ah=new L,Rh=new L;class om{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Bt(512,512),this.mapType=zn,this.map=null,this.mapPass=null,this.matrix=new ee,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new wc,this._frameExtents=new Bt(1,1),this._viewportCount=1,this._viewports=[new Ie(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,i=this.matrix;Ah.setFromMatrixPosition(t.matrixWorld),e.position.copy(Ah),Rh.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Rh),e.updateMatrixWorld(),No.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(No,e.coordinateSystem,e.reversedDepth),e.reversedDepth?i.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(No)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}class Rc extends sd{constructor(t=-1,e=1,i=1,a=-1,r=.1,s=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=a,this.near=r,this.far=s,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,a,r,s){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=a,this.view.width=r,this.view.height=s,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,a=(this.top+this.bottom)/2;let r=i-t,s=i+t,o=a+e,l=a-e;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,s=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,s,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}class lm extends om{constructor(){super(new Rc(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class cm extends _d{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(fe.DEFAULT_UP),this.updateMatrix(),this.target=new fe,this.shadow=new lm}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}class hm extends fn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}}class um{constructor(t=1,e=0,i=0){this.radius=t,this.phi=e,this.theta=i}set(t,e,i){return this.radius=t,this.phi=e,this.theta=i,this}copy(t){return this.radius=t.radius,this.phi=t.phi,this.theta=t.theta,this}makeSafe(){return this.phi=Zt(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(t){return this.setFromCartesianCoords(t.x,t.y,t.z)}setFromCartesianCoords(t,e,i){return this.radius=Math.sqrt(t*t+e*e+i*i),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(t,i),this.phi=Math.acos(Zt(e/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}}function Ch(n,t,e,i){const a=dm(i);switch(e){case ju:return n*t;case _c:return n*t/a.components*a.byteLength;case vc:return n*t/a.components*a.byteLength;case Zu:return n*t*2/a.components*a.byteLength;case xc:return n*t*2/a.components*a.byteLength;case Yu:return n*t*3/a.components*a.byteLength;case Cn:return n*t*4/a.components*a.byteLength;case yc:return n*t*4/a.components*a.byteLength;case Ds:case Is:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Us:case Ns:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case bl:case wl:return Math.max(n,16)*Math.max(t,8)/4;case Ml:case Sl:return Math.max(n,8)*Math.max(t,8)/2;case Tl:case El:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Al:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Rl:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Cl:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case Pl:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case Ll:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case Dl:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case Il:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case Ul:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case Nl:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case Fl:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case Ol:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case kl:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case zl:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case Bl:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case Gl:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case Hl:case Vl:case Wl:return Math.ceil(n/4)*Math.ceil(t/4)*16;case Xl:case ql:return Math.ceil(n/4)*Math.ceil(t/4)*8;case $l:case Kl:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function dm(n){switch(n){case zn:case Xu:return{byteLength:1,components:1};case xr:case qu:case Ur:return{byteLength:2,components:1};case mc:case gc:return{byteLength:2,components:4};case ji:case pc:case Fn:return{byteLength:4,components:1};case $u:case Ku:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:fc}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=fc);/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function vd(){let n=null,t=!1,e=null,i=null;function a(r,s){e(r,s),i=n.requestAnimationFrame(a)}return{start:function(){t!==!0&&e!==null&&(i=n.requestAnimationFrame(a),t=!0)},stop:function(){n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){n=r}}}function fm(n){const t=new WeakMap;function e(o,l){const c=o.array,h=o.usage,u=c.byteLength,d=n.createBuffer();n.bindBuffer(l,d),n.bufferData(l,c,h),o.onUploadCallback();let p;if(c instanceof Float32Array)p=n.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)p=n.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?p=n.HALF_FLOAT:p=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)p=n.SHORT;else if(c instanceof Uint32Array)p=n.UNSIGNED_INT;else if(c instanceof Int32Array)p=n.INT;else if(c instanceof Int8Array)p=n.BYTE;else if(c instanceof Uint8Array)p=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)p=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:p,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:u}}function i(o,l,c){const h=l.array,u=l.updateRanges;if(n.bindBuffer(c,o),u.length===0)n.bufferSubData(c,0,h);else{u.sort((p,g)=>p.start-g.start);let d=0;for(let p=1;p<u.length;p++){const g=u[d],v=u[p];v.start<=g.start+g.count+1?g.count=Math.max(g.count,v.start+v.count-g.start):(++d,u[d]=v)}u.length=d+1;for(let p=0,g=u.length;p<g;p++){const v=u[p];n.bufferSubData(c,v.start*h.BYTES_PER_ELEMENT,h,v.start,v.count)}l.clearUpdateRanges()}l.onUploadCallback()}function a(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);const l=t.get(o);l&&(n.deleteBuffer(l.buffer),t.delete(o))}function s(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const h=t.get(o);(!h||h.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const c=t.get(o);if(c===void 0)t.set(o,e(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,o,l),c.version=o.version}}return{get:a,remove:r,update:s}}var pm=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,mm=`#ifdef USE_ALPHAHASH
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
#endif`,gm=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,_m=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,vm=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,xm=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,ym=`#ifdef USE_AOMAP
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
#endif`,Mm=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,bm=`#ifdef USE_BATCHING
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
#endif`,Sm=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,wm=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Tm=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Em=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Am=`#ifdef USE_IRIDESCENCE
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
#endif`,Rm=`#ifdef USE_BUMPMAP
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
#endif`,Cm=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Pm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Lm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Dm=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Im=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Um=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Nm=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Fm=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Om=`#define PI 3.141592653589793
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
} // validated`,km=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,zm=`vec3 transformedNormal = objectNormal;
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
#endif`,Bm=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Gm=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Hm=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Vm=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Wm="gl_FragColor = linearToOutputTexel( gl_FragColor );",Xm=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,qm=`#ifdef USE_ENVMAP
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
#endif`,$m=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Km=`#ifdef USE_ENVMAP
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
#endif`,jm=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Ym=`#ifdef USE_ENVMAP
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
#endif`,Zm=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Jm=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Qm=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,t0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,e0=`#ifdef USE_GRADIENTMAP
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
}`,n0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,i0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,a0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,r0=`uniform bool receiveShadow;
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
#endif`,s0=`#ifdef USE_ENVMAP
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
#endif`,o0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,l0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,c0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,h0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,u0=`PhysicalMaterial material;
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
#endif`,d0=`struct PhysicalMaterial {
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
}`,f0=`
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
#endif`,p0=`#if defined( RE_IndirectDiffuse )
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
#endif`,m0=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,g0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,_0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,v0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,x0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,y0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,M0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,b0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,S0=`#if defined( USE_POINTS_UV )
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
#endif`,w0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,T0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,E0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,A0=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,R0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,C0=`#ifdef USE_MORPHTARGETS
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
#endif`,P0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,L0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,D0=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,I0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,U0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,N0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,F0=`#ifdef USE_NORMALMAP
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
#endif`,O0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,k0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,z0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,B0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,G0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,H0=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,V0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,W0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,X0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,q0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,$0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,K0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,j0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Y0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Z0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,J0=`float getShadowMask() {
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
}`,Q0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,tg=`#ifdef USE_SKINNING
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
#endif`,eg=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,ng=`#ifdef USE_SKINNING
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
#endif`,ig=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,ag=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,rg=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,sg=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,og=`#ifdef USE_TRANSMISSION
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
#endif`,lg=`#ifdef USE_TRANSMISSION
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
#endif`,cg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,hg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ug=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,dg=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const fg=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,pg=`uniform sampler2D t2D;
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
}`,mg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,gg=`#ifdef ENVMAP_TYPE_CUBE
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
}`,_g=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,vg=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,xg=`#include <common>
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
}`,yg=`#if DEPTH_PACKING == 3200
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
}`,Mg=`#define DISTANCE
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
}`,bg=`#define DISTANCE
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
}`,Sg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,wg=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Tg=`uniform float scale;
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
}`,Eg=`uniform vec3 diffuse;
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
}`,Ag=`#include <common>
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
}`,Rg=`uniform vec3 diffuse;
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
}`,Cg=`#define LAMBERT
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
}`,Pg=`#define LAMBERT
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
}`,Lg=`#define MATCAP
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
}`,Dg=`#define MATCAP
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
}`,Ig=`#define NORMAL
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
}`,Ug=`#define NORMAL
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
}`,Ng=`#define PHONG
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
}`,Fg=`#define PHONG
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
}`,Og=`#define STANDARD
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
}`,kg=`#define STANDARD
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
}`,zg=`#define TOON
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
}`,Bg=`#define TOON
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
}`,Gg=`uniform float size;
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
}`,Hg=`uniform vec3 diffuse;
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
}`,Vg=`#include <common>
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
}`,Wg=`uniform vec3 color;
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
}`,Xg=`uniform float rotation;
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
}`,qg=`uniform vec3 diffuse;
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
}`,jt={alphahash_fragment:pm,alphahash_pars_fragment:mm,alphamap_fragment:gm,alphamap_pars_fragment:_m,alphatest_fragment:vm,alphatest_pars_fragment:xm,aomap_fragment:ym,aomap_pars_fragment:Mm,batching_pars_vertex:bm,batching_vertex:Sm,begin_vertex:wm,beginnormal_vertex:Tm,bsdfs:Em,iridescence_fragment:Am,bumpmap_pars_fragment:Rm,clipping_planes_fragment:Cm,clipping_planes_pars_fragment:Pm,clipping_planes_pars_vertex:Lm,clipping_planes_vertex:Dm,color_fragment:Im,color_pars_fragment:Um,color_pars_vertex:Nm,color_vertex:Fm,common:Om,cube_uv_reflection_fragment:km,defaultnormal_vertex:zm,displacementmap_pars_vertex:Bm,displacementmap_vertex:Gm,emissivemap_fragment:Hm,emissivemap_pars_fragment:Vm,colorspace_fragment:Wm,colorspace_pars_fragment:Xm,envmap_fragment:qm,envmap_common_pars_fragment:$m,envmap_pars_fragment:Km,envmap_pars_vertex:jm,envmap_physical_pars_fragment:s0,envmap_vertex:Ym,fog_vertex:Zm,fog_pars_vertex:Jm,fog_fragment:Qm,fog_pars_fragment:t0,gradientmap_pars_fragment:e0,lightmap_pars_fragment:n0,lights_lambert_fragment:i0,lights_lambert_pars_fragment:a0,lights_pars_begin:r0,lights_toon_fragment:o0,lights_toon_pars_fragment:l0,lights_phong_fragment:c0,lights_phong_pars_fragment:h0,lights_physical_fragment:u0,lights_physical_pars_fragment:d0,lights_fragment_begin:f0,lights_fragment_maps:p0,lights_fragment_end:m0,logdepthbuf_fragment:g0,logdepthbuf_pars_fragment:_0,logdepthbuf_pars_vertex:v0,logdepthbuf_vertex:x0,map_fragment:y0,map_pars_fragment:M0,map_particle_fragment:b0,map_particle_pars_fragment:S0,metalnessmap_fragment:w0,metalnessmap_pars_fragment:T0,morphinstance_vertex:E0,morphcolor_vertex:A0,morphnormal_vertex:R0,morphtarget_pars_vertex:C0,morphtarget_vertex:P0,normal_fragment_begin:L0,normal_fragment_maps:D0,normal_pars_fragment:I0,normal_pars_vertex:U0,normal_vertex:N0,normalmap_pars_fragment:F0,clearcoat_normal_fragment_begin:O0,clearcoat_normal_fragment_maps:k0,clearcoat_pars_fragment:z0,iridescence_pars_fragment:B0,opaque_fragment:G0,packing:H0,premultiplied_alpha_fragment:V0,project_vertex:W0,dithering_fragment:X0,dithering_pars_fragment:q0,roughnessmap_fragment:$0,roughnessmap_pars_fragment:K0,shadowmap_pars_fragment:j0,shadowmap_pars_vertex:Y0,shadowmap_vertex:Z0,shadowmask_pars_fragment:J0,skinbase_vertex:Q0,skinning_pars_vertex:tg,skinning_vertex:eg,skinnormal_vertex:ng,specularmap_fragment:ig,specularmap_pars_fragment:ag,tonemapping_fragment:rg,tonemapping_pars_fragment:sg,transmission_fragment:og,transmission_pars_fragment:lg,uv_pars_fragment:cg,uv_pars_vertex:hg,uv_vertex:ug,worldpos_vertex:dg,background_vert:fg,background_frag:pg,backgroundCube_vert:mg,backgroundCube_frag:gg,cube_vert:_g,cube_frag:vg,depth_vert:xg,depth_frag:yg,distanceRGBA_vert:Mg,distanceRGBA_frag:bg,equirect_vert:Sg,equirect_frag:wg,linedashed_vert:Tg,linedashed_frag:Eg,meshbasic_vert:Ag,meshbasic_frag:Rg,meshlambert_vert:Cg,meshlambert_frag:Pg,meshmatcap_vert:Lg,meshmatcap_frag:Dg,meshnormal_vert:Ig,meshnormal_frag:Ug,meshphong_vert:Ng,meshphong_frag:Fg,meshphysical_vert:Og,meshphysical_frag:kg,meshtoon_vert:zg,meshtoon_frag:Bg,points_vert:Gg,points_frag:Hg,shadow_vert:Vg,shadow_frag:Wg,sprite_vert:Xg,sprite_frag:qg},ct={common:{diffuse:{value:new Dt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new $t},alphaMap:{value:null},alphaMapTransform:{value:new $t},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new $t}},envmap:{envMap:{value:null},envMapRotation:{value:new $t},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new $t}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new $t}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new $t},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new $t},normalScale:{value:new Bt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new $t},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new $t}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new $t}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new $t}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Dt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Dt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new $t},alphaTest:{value:0},uvTransform:{value:new $t}},sprite:{diffuse:{value:new Dt(16777215)},opacity:{value:1},center:{value:new Bt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new $t},alphaMap:{value:null},alphaMapTransform:{value:new $t},alphaTest:{value:0}}},In={basic:{uniforms:Qe([ct.common,ct.specularmap,ct.envmap,ct.aomap,ct.lightmap,ct.fog]),vertexShader:jt.meshbasic_vert,fragmentShader:jt.meshbasic_frag},lambert:{uniforms:Qe([ct.common,ct.specularmap,ct.envmap,ct.aomap,ct.lightmap,ct.emissivemap,ct.bumpmap,ct.normalmap,ct.displacementmap,ct.fog,ct.lights,{emissive:{value:new Dt(0)}}]),vertexShader:jt.meshlambert_vert,fragmentShader:jt.meshlambert_frag},phong:{uniforms:Qe([ct.common,ct.specularmap,ct.envmap,ct.aomap,ct.lightmap,ct.emissivemap,ct.bumpmap,ct.normalmap,ct.displacementmap,ct.fog,ct.lights,{emissive:{value:new Dt(0)},specular:{value:new Dt(1118481)},shininess:{value:30}}]),vertexShader:jt.meshphong_vert,fragmentShader:jt.meshphong_frag},standard:{uniforms:Qe([ct.common,ct.envmap,ct.aomap,ct.lightmap,ct.emissivemap,ct.bumpmap,ct.normalmap,ct.displacementmap,ct.roughnessmap,ct.metalnessmap,ct.fog,ct.lights,{emissive:{value:new Dt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:jt.meshphysical_vert,fragmentShader:jt.meshphysical_frag},toon:{uniforms:Qe([ct.common,ct.aomap,ct.lightmap,ct.emissivemap,ct.bumpmap,ct.normalmap,ct.displacementmap,ct.gradientmap,ct.fog,ct.lights,{emissive:{value:new Dt(0)}}]),vertexShader:jt.meshtoon_vert,fragmentShader:jt.meshtoon_frag},matcap:{uniforms:Qe([ct.common,ct.bumpmap,ct.normalmap,ct.displacementmap,ct.fog,{matcap:{value:null}}]),vertexShader:jt.meshmatcap_vert,fragmentShader:jt.meshmatcap_frag},points:{uniforms:Qe([ct.points,ct.fog]),vertexShader:jt.points_vert,fragmentShader:jt.points_frag},dashed:{uniforms:Qe([ct.common,ct.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:jt.linedashed_vert,fragmentShader:jt.linedashed_frag},depth:{uniforms:Qe([ct.common,ct.displacementmap]),vertexShader:jt.depth_vert,fragmentShader:jt.depth_frag},normal:{uniforms:Qe([ct.common,ct.bumpmap,ct.normalmap,ct.displacementmap,{opacity:{value:1}}]),vertexShader:jt.meshnormal_vert,fragmentShader:jt.meshnormal_frag},sprite:{uniforms:Qe([ct.sprite,ct.fog]),vertexShader:jt.sprite_vert,fragmentShader:jt.sprite_frag},background:{uniforms:{uvTransform:{value:new $t},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:jt.background_vert,fragmentShader:jt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new $t}},vertexShader:jt.backgroundCube_vert,fragmentShader:jt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:jt.cube_vert,fragmentShader:jt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:jt.equirect_vert,fragmentShader:jt.equirect_frag},distanceRGBA:{uniforms:Qe([ct.common,ct.displacementmap,{referencePosition:{value:new L},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:jt.distanceRGBA_vert,fragmentShader:jt.distanceRGBA_frag},shadow:{uniforms:Qe([ct.lights,ct.fog,{color:{value:new Dt(0)},opacity:{value:1}}]),vertexShader:jt.shadow_vert,fragmentShader:jt.shadow_frag}};In.physical={uniforms:Qe([In.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new $t},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new $t},clearcoatNormalScale:{value:new Bt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new $t},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new $t},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new $t},sheen:{value:0},sheenColor:{value:new Dt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new $t},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new $t},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new $t},transmissionSamplerSize:{value:new Bt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new $t},attenuationDistance:{value:0},attenuationColor:{value:new Dt(0)},specularColor:{value:new Dt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new $t},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new $t},anisotropyVector:{value:new Bt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new $t}}]),vertexShader:jt.meshphysical_vert,fragmentShader:jt.meshphysical_frag};const _s={r:0,b:0,g:0},Ui=new gn,$g=new ee;function Kg(n,t,e,i,a,r,s){const o=new Dt(0);let l=r===!0?0:1,c,h,u=null,d=0,p=null;function g(x){let _=x.isScene===!0?x.background:null;return _&&_.isTexture&&(_=(x.backgroundBlurriness>0?e:t).get(_)),_}function v(x){let _=!1;const T=g(x);T===null?f(o,l):T&&T.isColor&&(f(T,1),_=!0);const E=n.xr.getEnvironmentBlendMode();E==="additive"?i.buffers.color.setClear(0,0,0,1,s):E==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,s),(n.autoClear||_)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function m(x,_){const T=g(_);T&&(T.isCubeTexture||T.mapping===Js)?(h===void 0&&(h=new vt(new st(1,1,1),new ii({name:"BackgroundCubeMaterial",uniforms:za(In.backgroundCube.uniforms),vertexShader:In.backgroundCube.vertexShader,fragmentShader:In.backgroundCube.fragmentShader,side:tn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(E,A,P){this.matrixWorld.copyPosition(P.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),a.update(h)),Ui.copy(_.backgroundRotation),Ui.x*=-1,Ui.y*=-1,Ui.z*=-1,T.isCubeTexture&&T.isRenderTargetTexture===!1&&(Ui.y*=-1,Ui.z*=-1),h.material.uniforms.envMap.value=T,h.material.uniforms.flipEnvMap.value=T.isCubeTexture&&T.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=_.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4($g.makeRotationFromEuler(Ui)),h.material.toneMapped=re.getTransfer(T.colorSpace)!==ue,(u!==T||d!==T.version||p!==n.toneMapping)&&(h.material.needsUpdate=!0,u=T,d=T.version,p=n.toneMapping),h.layers.enableAll(),x.unshift(h,h.geometry,h.material,0,0,null)):T&&T.isTexture&&(c===void 0&&(c=new vt(new Ji(2,2),new ii({name:"BackgroundMaterial",uniforms:za(In.background.uniforms),vertexShader:In.background.vertexShader,fragmentShader:In.background.fragmentShader,side:Ti,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),a.update(c)),c.material.uniforms.t2D.value=T,c.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,c.material.toneMapped=re.getTransfer(T.colorSpace)!==ue,T.matrixAutoUpdate===!0&&T.updateMatrix(),c.material.uniforms.uvTransform.value.copy(T.matrix),(u!==T||d!==T.version||p!==n.toneMapping)&&(c.material.needsUpdate=!0,u=T,d=T.version,p=n.toneMapping),c.layers.enableAll(),x.unshift(c,c.geometry,c.material,0,0,null))}function f(x,_){x.getRGB(_s,rd(n)),i.buffers.color.setClear(_s.r,_s.g,_s.b,_,s)}function y(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return o},setClearColor:function(x,_=1){o.set(x),l=_,f(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(x){l=x,f(o,l)},render:v,addToRenderList:m,dispose:y}}function jg(n,t){const e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},a=d(null);let r=a,s=!1;function o(M,C,U,O,B){let W=!1;const k=u(O,U,C);r!==k&&(r=k,c(r.object)),W=p(M,O,U,B),W&&g(M,O,U,B),B!==null&&t.update(B,n.ELEMENT_ARRAY_BUFFER),(W||s)&&(s=!1,_(M,C,U,O),B!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(B).buffer))}function l(){return n.createVertexArray()}function c(M){return n.bindVertexArray(M)}function h(M){return n.deleteVertexArray(M)}function u(M,C,U){const O=U.wireframe===!0;let B=i[M.id];B===void 0&&(B={},i[M.id]=B);let W=B[C.id];W===void 0&&(W={},B[C.id]=W);let k=W[O];return k===void 0&&(k=d(l()),W[O]=k),k}function d(M){const C=[],U=[],O=[];for(let B=0;B<e;B++)C[B]=0,U[B]=0,O[B]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:C,enabledAttributes:U,attributeDivisors:O,object:M,attributes:{},index:null}}function p(M,C,U,O){const B=r.attributes,W=C.attributes;let k=0;const Z=U.getAttributes();for(const G in Z)if(Z[G].location>=0){const ht=B[G];let _t=W[G];if(_t===void 0&&(G==="instanceMatrix"&&M.instanceMatrix&&(_t=M.instanceMatrix),G==="instanceColor"&&M.instanceColor&&(_t=M.instanceColor)),ht===void 0||ht.attribute!==_t||_t&&ht.data!==_t.data)return!0;k++}return r.attributesNum!==k||r.index!==O}function g(M,C,U,O){const B={},W=C.attributes;let k=0;const Z=U.getAttributes();for(const G in Z)if(Z[G].location>=0){let ht=W[G];ht===void 0&&(G==="instanceMatrix"&&M.instanceMatrix&&(ht=M.instanceMatrix),G==="instanceColor"&&M.instanceColor&&(ht=M.instanceColor));const _t={};_t.attribute=ht,ht&&ht.data&&(_t.data=ht.data),B[G]=_t,k++}r.attributes=B,r.attributesNum=k,r.index=O}function v(){const M=r.newAttributes;for(let C=0,U=M.length;C<U;C++)M[C]=0}function m(M){f(M,0)}function f(M,C){const U=r.newAttributes,O=r.enabledAttributes,B=r.attributeDivisors;U[M]=1,O[M]===0&&(n.enableVertexAttribArray(M),O[M]=1),B[M]!==C&&(n.vertexAttribDivisor(M,C),B[M]=C)}function y(){const M=r.newAttributes,C=r.enabledAttributes;for(let U=0,O=C.length;U<O;U++)C[U]!==M[U]&&(n.disableVertexAttribArray(U),C[U]=0)}function x(M,C,U,O,B,W,k){k===!0?n.vertexAttribIPointer(M,C,U,B,W):n.vertexAttribPointer(M,C,U,O,B,W)}function _(M,C,U,O){v();const B=O.attributes,W=U.getAttributes(),k=C.defaultAttributeValues;for(const Z in W){const G=W[Z];if(G.location>=0){let at=B[Z];if(at===void 0&&(Z==="instanceMatrix"&&M.instanceMatrix&&(at=M.instanceMatrix),Z==="instanceColor"&&M.instanceColor&&(at=M.instanceColor)),at!==void 0){const ht=at.normalized,_t=at.itemSize,zt=t.get(at);if(zt===void 0)continue;const Qt=zt.buffer,pe=zt.type,ie=zt.bytesPerElement,K=pe===n.INT||pe===n.UNSIGNED_INT||at.gpuType===pc;if(at.isInterleavedBufferAttribute){const Q=at.data,xt=Q.stride,Gt=at.offset;if(Q.isInstancedInterleavedBuffer){for(let Rt=0;Rt<G.locationSize;Rt++)f(G.location+Rt,Q.meshPerAttribute);M.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=Q.meshPerAttribute*Q.count)}else for(let Rt=0;Rt<G.locationSize;Rt++)m(G.location+Rt);n.bindBuffer(n.ARRAY_BUFFER,Qt);for(let Rt=0;Rt<G.locationSize;Rt++)x(G.location+Rt,_t/G.locationSize,pe,ht,xt*ie,(Gt+_t/G.locationSize*Rt)*ie,K)}else{if(at.isInstancedBufferAttribute){for(let Q=0;Q<G.locationSize;Q++)f(G.location+Q,at.meshPerAttribute);M.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=at.meshPerAttribute*at.count)}else for(let Q=0;Q<G.locationSize;Q++)m(G.location+Q);n.bindBuffer(n.ARRAY_BUFFER,Qt);for(let Q=0;Q<G.locationSize;Q++)x(G.location+Q,_t/G.locationSize,pe,ht,_t*ie,_t/G.locationSize*Q*ie,K)}}else if(k!==void 0){const ht=k[Z];if(ht!==void 0)switch(ht.length){case 2:n.vertexAttrib2fv(G.location,ht);break;case 3:n.vertexAttrib3fv(G.location,ht);break;case 4:n.vertexAttrib4fv(G.location,ht);break;default:n.vertexAttrib1fv(G.location,ht)}}}}y()}function T(){P();for(const M in i){const C=i[M];for(const U in C){const O=C[U];for(const B in O)h(O[B].object),delete O[B];delete C[U]}delete i[M]}}function E(M){if(i[M.id]===void 0)return;const C=i[M.id];for(const U in C){const O=C[U];for(const B in O)h(O[B].object),delete O[B];delete C[U]}delete i[M.id]}function A(M){for(const C in i){const U=i[C];if(U[M.id]===void 0)continue;const O=U[M.id];for(const B in O)h(O[B].object),delete O[B];delete U[M.id]}}function P(){S(),s=!0,r!==a&&(r=a,c(r.object))}function S(){a.geometry=null,a.program=null,a.wireframe=!1}return{setup:o,reset:P,resetDefaultState:S,dispose:T,releaseStatesOfGeometry:E,releaseStatesOfProgram:A,initAttributes:v,enableAttribute:m,disableUnusedAttributes:y}}function Yg(n,t,e){let i;function a(c){i=c}function r(c,h){n.drawArrays(i,c,h),e.update(h,i,1)}function s(c,h,u){u!==0&&(n.drawArraysInstanced(i,c,h,u),e.update(h,i,u))}function o(c,h,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,h,0,u);let p=0;for(let g=0;g<u;g++)p+=h[g];e.update(p,i,1)}function l(c,h,u,d){if(u===0)return;const p=t.get("WEBGL_multi_draw");if(p===null)for(let g=0;g<c.length;g++)s(c[g],h[g],d[g]);else{p.multiDrawArraysInstancedWEBGL(i,c,0,h,0,d,0,u);let g=0;for(let v=0;v<u;v++)g+=h[v]*d[v];e.update(g,i,1)}}this.setMode=a,this.render=r,this.renderInstances=s,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function Zg(n,t,e,i){let a;function r(){if(a!==void 0)return a;if(t.has("EXT_texture_filter_anisotropic")===!0){const A=t.get("EXT_texture_filter_anisotropic");a=n.getParameter(A.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else a=0;return a}function s(A){return!(A!==Cn&&i.convert(A)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(A){const P=A===Ur&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(A!==zn&&i.convert(A)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&A!==Fn&&!P)}function l(A){if(A==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";A="mediump"}return A==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp";const h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);const u=e.logarithmicDepthBuffer===!0,d=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),p=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=n.getParameter(n.MAX_TEXTURE_SIZE),m=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),f=n.getParameter(n.MAX_VERTEX_ATTRIBS),y=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),x=n.getParameter(n.MAX_VARYING_VECTORS),_=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),T=g>0,E=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:s,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:d,maxTextures:p,maxVertexTextures:g,maxTextureSize:v,maxCubemapSize:m,maxAttributes:f,maxVertexUniforms:y,maxVaryings:x,maxFragmentUniforms:_,vertexTextures:T,maxSamples:E}}function Jg(n){const t=this;let e=null,i=0,a=!1,r=!1;const s=new ki,o=new $t,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){const p=u.length!==0||d||i!==0||a;return a=d,i=u.length,p},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){e=h(u,d,0)},this.setState=function(u,d,p){const g=u.clippingPlanes,v=u.clipIntersection,m=u.clipShadows,f=n.get(u);if(!a||g===null||g.length===0||r&&!m)r?h(null):c();else{const y=r?0:i,x=y*4;let _=f.clippingState||null;l.value=_,_=h(g,d,x,p);for(let T=0;T!==x;++T)_[T]=e[T];f.clippingState=_,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=y}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function h(u,d,p,g){const v=u!==null?u.length:0;let m=null;if(v!==0){if(m=l.value,g!==!0||m===null){const f=p+v*4,y=d.matrixWorldInverse;o.getNormalMatrix(y),(m===null||m.length<f)&&(m=new Float32Array(f));for(let x=0,_=p;x!==v;++x,_+=4)s.copy(u[x]).applyMatrix4(y,o),s.normal.toArray(m,_),m[_+3]=s.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=v,t.numIntersection=0,m}}function Qg(n){let t=new WeakMap;function e(s,o){return o===_l?s.mapping=Fa:o===vl&&(s.mapping=Oa),s}function i(s){if(s&&s.isTexture){const o=s.mapping;if(o===_l||o===vl)if(t.has(s)){const l=t.get(s).texture;return e(l,s.mapping)}else{const l=s.image;if(l&&l.height>0){const c=new Pp(l.height);return c.fromEquirectangularTexture(n,s),t.set(s,c),s.addEventListener("dispose",a),e(c.texture,s.mapping)}else return null}}return s}function a(s){const o=s.target;o.removeEventListener("dispose",a);const l=t.get(o);l!==void 0&&(t.delete(o),l.dispose())}function r(){t=new WeakMap}return{get:i,dispose:r}}const Ra=4,Ph=[.125,.215,.35,.446,.526,.582],Hi=20,Fo=new Rc,Lh=new Dt;let Oo=null,ko=0,zo=0,Bo=!1;const zi=(1+Math.sqrt(5))/2,xa=1/zi,Dh=[new L(-zi,xa,0),new L(zi,xa,0),new L(-xa,0,zi),new L(xa,0,zi),new L(0,zi,-xa),new L(0,zi,xa),new L(-1,1,-1),new L(1,1,-1),new L(-1,1,1),new L(1,1,1)],t_=new L;class Ih{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,i=.1,a=100,r={}){const{size:s=256,position:o=t_}=r;Oo=this._renderer.getRenderTarget(),ko=this._renderer.getActiveCubeFace(),zo=this._renderer.getActiveMipmapLevel(),Bo=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(s);const l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(t,i,a,l,o),e>0&&this._blur(l,0,0,e),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Fh(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Nh(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Oo,ko,zo),this._renderer.xr.enabled=Bo,t.scissorTest=!1,vs(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Fa||t.mapping===Oa?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Oo=this._renderer.getRenderTarget(),ko=this._renderer.getActiveCubeFace(),zo=this._renderer.getActiveMipmapLevel(),Bo=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const i=e||this._allocateTargets();return this._textureToCubeUV(t,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,i={magFilter:Nn,minFilter:Nn,generateMipmaps:!1,type:Ur,format:Cn,colorSpace:ka,depthBuffer:!1},a=Uh(t,e,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Uh(t,e,i);const{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=e_(r)),this._blurMaterial=n_(r,t,e)}return a}_compileMaterial(t){const e=new vt(this._lodPlanes[0],t);this._renderer.compile(e,Fo)}_sceneToCubeUV(t,e,i,a,r){const l=new fn(90,1,e,i),c=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],u=this._renderer,d=u.autoClear,p=u.toneMapping;u.getClearColor(Lh),u.toneMapping=bi,u.autoClear=!1,u.state.buffers.depth.getReversed()&&(u.setRenderTarget(a),u.clearDepth(),u.setRenderTarget(null));const v=new $a({name:"PMREM.Background",side:tn,depthWrite:!1,depthTest:!1}),m=new vt(new st,v);let f=!1;const y=t.background;y?y.isColor&&(v.color.copy(y),t.background=null,f=!0):(v.color.copy(Lh),f=!0);for(let x=0;x<6;x++){const _=x%3;_===0?(l.up.set(0,c[x],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x+h[x],r.y,r.z)):_===1?(l.up.set(0,0,c[x]),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y+h[x],r.z)):(l.up.set(0,c[x],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y,r.z+h[x]));const T=this._cubeSize;vs(a,_*T,x>2?T:0,T,T),u.setRenderTarget(a),f&&u.render(m,l),u.render(t,l)}m.geometry.dispose(),m.material.dispose(),u.toneMapping=p,u.autoClear=d,t.background=y}_textureToCubeUV(t,e){const i=this._renderer,a=t.mapping===Fa||t.mapping===Oa;a?(this._cubemapMaterial===null&&(this._cubemapMaterial=Fh()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Nh());const r=a?this._cubemapMaterial:this._equirectMaterial,s=new vt(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=t;const l=this._cubeSize;vs(e,0,0,3*l,2*l),i.setRenderTarget(e),i.render(s,Fo)}_applyPMREM(t){const e=this._renderer,i=e.autoClear;e.autoClear=!1;const a=this._lodPlanes.length;for(let r=1;r<a;r++){const s=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=Dh[(a-r-1)%Dh.length];this._blur(t,r-1,r,s,o)}e.autoClear=i}_blur(t,e,i,a,r){const s=this._pingPongRenderTarget;this._halfBlur(t,s,e,i,a,"latitudinal",r),this._halfBlur(s,t,i,i,a,"longitudinal",r)}_halfBlur(t,e,i,a,r,s,o){const l=this._renderer,c=this._blurMaterial;s!=="latitudinal"&&s!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const h=3,u=new vt(this._lodPlanes[a],c),d=c.uniforms,p=this._sizeLods[i]-1,g=isFinite(r)?Math.PI/(2*p):2*Math.PI/(2*Hi-1),v=r/g,m=isFinite(r)?1+Math.floor(h*v):Hi;m>Hi&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Hi}`);const f=[];let y=0;for(let A=0;A<Hi;++A){const P=A/v,S=Math.exp(-P*P/2);f.push(S),A===0?y+=S:A<m&&(y+=2*S)}for(let A=0;A<f.length;A++)f[A]=f[A]/y;d.envMap.value=t.texture,d.samples.value=m,d.weights.value=f,d.latitudinal.value=s==="latitudinal",o&&(d.poleAxis.value=o);const{_lodMax:x}=this;d.dTheta.value=g,d.mipInt.value=x-i;const _=this._sizeLods[a],T=3*_*(a>x-Ra?a-x+Ra:0),E=4*(this._cubeSize-_);vs(e,T,E,3*_,2*_),l.setRenderTarget(e),l.render(u,Fo)}}function e_(n){const t=[],e=[],i=[];let a=n;const r=n-Ra+1+Ph.length;for(let s=0;s<r;s++){const o=Math.pow(2,a);e.push(o);let l=1/o;s>n-Ra?l=Ph[s-n+Ra-1]:s===0&&(l=0),i.push(l);const c=1/(o-2),h=-c,u=1+c,d=[h,h,u,h,u,u,h,h,u,u,h,u],p=6,g=6,v=3,m=2,f=1,y=new Float32Array(v*g*p),x=new Float32Array(m*g*p),_=new Float32Array(f*g*p);for(let E=0;E<p;E++){const A=E%3*2/3-1,P=E>2?0:-1,S=[A,P,0,A+2/3,P,0,A+2/3,P+1,0,A,P,0,A+2/3,P+1,0,A,P+1,0];y.set(S,v*g*E),x.set(d,m*g*E);const M=[E,E,E,E,E,E];_.set(M,f*g*E)}const T=new ve;T.setAttribute("position",new De(y,v)),T.setAttribute("uv",new De(x,m)),T.setAttribute("faceIndex",new De(_,f)),t.push(T),a>Ra&&a--}return{lodPlanes:t,sizeLods:e,sigmas:i}}function Uh(n,t,e){const i=new Ei(n,t,e);return i.texture.mapping=Js,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function vs(n,t,e,i,a){n.viewport.set(t,e,i,a),n.scissor.set(t,e,i,a)}function n_(n,t,e){const i=new Float32Array(Hi),a=new L(0,1,0);return new ii({name:"SphericalGaussianBlur",defines:{n:Hi,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:a}},vertexShader:Cc(),fragmentShader:`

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
		`,blending:Mi,depthTest:!1,depthWrite:!1})}function Nh(){return new ii({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Cc(),fragmentShader:`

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
		`,blending:Mi,depthTest:!1,depthWrite:!1})}function Fh(){return new ii({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Cc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Mi,depthTest:!1,depthWrite:!1})}function Cc(){return`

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
	`}function i_(n){let t=new WeakMap,e=null;function i(o){if(o&&o.isTexture){const l=o.mapping,c=l===_l||l===vl,h=l===Fa||l===Oa;if(c||h){let u=t.get(o);const d=u!==void 0?u.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==d)return e===null&&(e=new Ih(n)),u=c?e.fromEquirectangular(o,u):e.fromCubemap(o,u),u.texture.pmremVersion=o.pmremVersion,t.set(o,u),u.texture;if(u!==void 0)return u.texture;{const p=o.image;return c&&p&&p.height>0||h&&p&&a(p)?(e===null&&(e=new Ih(n)),u=c?e.fromEquirectangular(o):e.fromCubemap(o),u.texture.pmremVersion=o.pmremVersion,t.set(o,u),o.addEventListener("dispose",r),u.texture):null}}}return o}function a(o){let l=0;const c=6;for(let h=0;h<c;h++)o[h]!==void 0&&l++;return l===c}function r(o){const l=o.target;l.removeEventListener("dispose",r);const c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function s(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:i,dispose:s}}function a_(n){const t={};function e(i){if(t[i]!==void 0)return t[i];let a;switch(i){case"WEBGL_depth_texture":a=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":a=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":a=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":a=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:a=n.getExtension(i)}return t[i]=a,a}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){const a=e(i);return a===null&&wr("THREE.WebGLRenderer: "+i+" extension not supported."),a}}}function r_(n,t,e,i){const a={},r=new WeakMap;function s(u){const d=u.target;d.index!==null&&t.remove(d.index);for(const g in d.attributes)t.remove(d.attributes[g]);d.removeEventListener("dispose",s),delete a[d.id];const p=r.get(d);p&&(t.remove(p),r.delete(d)),i.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,e.memory.geometries--}function o(u,d){return a[d.id]===!0||(d.addEventListener("dispose",s),a[d.id]=!0,e.memory.geometries++),d}function l(u){const d=u.attributes;for(const p in d)t.update(d[p],n.ARRAY_BUFFER)}function c(u){const d=[],p=u.index,g=u.attributes.position;let v=0;if(p!==null){const y=p.array;v=p.version;for(let x=0,_=y.length;x<_;x+=3){const T=y[x+0],E=y[x+1],A=y[x+2];d.push(T,E,E,A,A,T)}}else if(g!==void 0){const y=g.array;v=g.version;for(let x=0,_=y.length/3-1;x<_;x+=3){const T=x+0,E=x+1,A=x+2;d.push(T,E,E,A,A,T)}}else return;const m=new(Qu(d)?ad:id)(d,1);m.version=v;const f=r.get(u);f&&t.remove(f),r.set(u,m)}function h(u){const d=r.get(u);if(d){const p=u.index;p!==null&&d.version<p.version&&c(u)}else c(u);return r.get(u)}return{get:o,update:l,getWireframeAttribute:h}}function s_(n,t,e){let i;function a(d){i=d}let r,s;function o(d){r=d.type,s=d.bytesPerElement}function l(d,p){n.drawElements(i,p,r,d*s),e.update(p,i,1)}function c(d,p,g){g!==0&&(n.drawElementsInstanced(i,p,r,d*s,g),e.update(p,i,g))}function h(d,p,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,p,0,r,d,0,g);let m=0;for(let f=0;f<g;f++)m+=p[f];e.update(m,i,1)}function u(d,p,g,v){if(g===0)return;const m=t.get("WEBGL_multi_draw");if(m===null)for(let f=0;f<d.length;f++)c(d[f]/s,p[f],v[f]);else{m.multiDrawElementsInstancedWEBGL(i,p,0,r,d,0,v,0,g);let f=0;for(let y=0;y<g;y++)f+=p[y]*v[y];e.update(f,i,1)}}this.setMode=a,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function o_(n){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,s,o){switch(e.calls++,s){case n.TRIANGLES:e.triangles+=o*(r/3);break;case n.LINES:e.lines+=o*(r/2);break;case n.LINE_STRIP:e.lines+=o*(r-1);break;case n.LINE_LOOP:e.lines+=o*r;break;case n.POINTS:e.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",s);break}}function a(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:a,update:i}}function l_(n,t,e){const i=new WeakMap,a=new Ie;function r(s,o,l){const c=s.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0;let d=i.get(o);if(d===void 0||d.count!==u){let S=function(){A.dispose(),i.delete(o),o.removeEventListener("dispose",S)};d!==void 0&&d.texture.dispose();const p=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,v=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],f=o.morphAttributes.normal||[],y=o.morphAttributes.color||[];let x=0;p===!0&&(x=1),g===!0&&(x=2),v===!0&&(x=3);let _=o.attributes.position.count*x,T=1;_>t.maxTextureSize&&(T=Math.ceil(_/t.maxTextureSize),_=t.maxTextureSize);const E=new Float32Array(_*T*4*u),A=new td(E,_,T,u);A.type=Fn,A.needsUpdate=!0;const P=x*4;for(let M=0;M<u;M++){const C=m[M],U=f[M],O=y[M],B=_*T*4*M;for(let W=0;W<C.count;W++){const k=W*P;p===!0&&(a.fromBufferAttribute(C,W),E[B+k+0]=a.x,E[B+k+1]=a.y,E[B+k+2]=a.z,E[B+k+3]=0),g===!0&&(a.fromBufferAttribute(U,W),E[B+k+4]=a.x,E[B+k+5]=a.y,E[B+k+6]=a.z,E[B+k+7]=0),v===!0&&(a.fromBufferAttribute(O,W),E[B+k+8]=a.x,E[B+k+9]=a.y,E[B+k+10]=a.z,E[B+k+11]=O.itemSize===4?a.w:1)}}d={count:u,texture:A,size:new Bt(_,T)},i.set(o,d),o.addEventListener("dispose",S)}if(s.isInstancedMesh===!0&&s.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",s.morphTexture,e);else{let p=0;for(let v=0;v<c.length;v++)p+=c[v];const g=o.morphTargetsRelative?1:1-p;l.getUniforms().setValue(n,"morphTargetBaseInfluence",g),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",d.texture,e),l.getUniforms().setValue(n,"morphTargetsTextureSize",d.size)}return{update:r}}function c_(n,t,e,i){let a=new WeakMap;function r(l){const c=i.render.frame,h=l.geometry,u=t.get(l,h);if(a.get(u)!==c&&(t.update(u),a.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),a.get(l)!==c&&(e.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,n.ARRAY_BUFFER),a.set(l,c))),l.isSkinnedMesh){const d=l.skeleton;a.get(d)!==c&&(d.update(),a.set(d,c))}return u}function s(){a=new WeakMap}function o(l){const c=l.target;c.removeEventListener("dispose",o),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:r,dispose:s}}const xd=new Ye,Oh=new ud(1,1),yd=new td,Md=new fp,bd=new od,kh=[],zh=[],Bh=new Float32Array(16),Gh=new Float32Array(9),Hh=new Float32Array(4);function Ka(n,t,e){const i=n[0];if(i<=0||i>0)return n;const a=t*e;let r=kh[a];if(r===void 0&&(r=new Float32Array(a),kh[a]=r),t!==0){i.toArray(r,0);for(let s=1,o=0;s!==t;++s)o+=e,n[s].toArray(r,o)}return r}function ze(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function Be(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function no(n,t){let e=zh[t];e===void 0&&(e=new Int32Array(t),zh[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function h_(n,t){const e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function u_(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ze(e,t))return;n.uniform2fv(this.addr,t),Be(e,t)}}function d_(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(ze(e,t))return;n.uniform3fv(this.addr,t),Be(e,t)}}function f_(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ze(e,t))return;n.uniform4fv(this.addr,t),Be(e,t)}}function p_(n,t){const e=this.cache,i=t.elements;if(i===void 0){if(ze(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),Be(e,t)}else{if(ze(e,i))return;Hh.set(i),n.uniformMatrix2fv(this.addr,!1,Hh),Be(e,i)}}function m_(n,t){const e=this.cache,i=t.elements;if(i===void 0){if(ze(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),Be(e,t)}else{if(ze(e,i))return;Gh.set(i),n.uniformMatrix3fv(this.addr,!1,Gh),Be(e,i)}}function g_(n,t){const e=this.cache,i=t.elements;if(i===void 0){if(ze(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),Be(e,t)}else{if(ze(e,i))return;Bh.set(i),n.uniformMatrix4fv(this.addr,!1,Bh),Be(e,i)}}function __(n,t){const e=this.cache;e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function v_(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ze(e,t))return;n.uniform2iv(this.addr,t),Be(e,t)}}function x_(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(ze(e,t))return;n.uniform3iv(this.addr,t),Be(e,t)}}function y_(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ze(e,t))return;n.uniform4iv(this.addr,t),Be(e,t)}}function M_(n,t){const e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function b_(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ze(e,t))return;n.uniform2uiv(this.addr,t),Be(e,t)}}function S_(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(ze(e,t))return;n.uniform3uiv(this.addr,t),Be(e,t)}}function w_(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ze(e,t))return;n.uniform4uiv(this.addr,t),Be(e,t)}}function T_(n,t,e){const i=this.cache,a=e.allocateTextureUnit();i[0]!==a&&(n.uniform1i(this.addr,a),i[0]=a);let r;this.type===n.SAMPLER_2D_SHADOW?(Oh.compareFunction=Ju,r=Oh):r=xd,e.setTexture2D(t||r,a)}function E_(n,t,e){const i=this.cache,a=e.allocateTextureUnit();i[0]!==a&&(n.uniform1i(this.addr,a),i[0]=a),e.setTexture3D(t||Md,a)}function A_(n,t,e){const i=this.cache,a=e.allocateTextureUnit();i[0]!==a&&(n.uniform1i(this.addr,a),i[0]=a),e.setTextureCube(t||bd,a)}function R_(n,t,e){const i=this.cache,a=e.allocateTextureUnit();i[0]!==a&&(n.uniform1i(this.addr,a),i[0]=a),e.setTexture2DArray(t||yd,a)}function C_(n){switch(n){case 5126:return h_;case 35664:return u_;case 35665:return d_;case 35666:return f_;case 35674:return p_;case 35675:return m_;case 35676:return g_;case 5124:case 35670:return __;case 35667:case 35671:return v_;case 35668:case 35672:return x_;case 35669:case 35673:return y_;case 5125:return M_;case 36294:return b_;case 36295:return S_;case 36296:return w_;case 35678:case 36198:case 36298:case 36306:case 35682:return T_;case 35679:case 36299:case 36307:return E_;case 35680:case 36300:case 36308:case 36293:return A_;case 36289:case 36303:case 36311:case 36292:return R_}}function P_(n,t){n.uniform1fv(this.addr,t)}function L_(n,t){const e=Ka(t,this.size,2);n.uniform2fv(this.addr,e)}function D_(n,t){const e=Ka(t,this.size,3);n.uniform3fv(this.addr,e)}function I_(n,t){const e=Ka(t,this.size,4);n.uniform4fv(this.addr,e)}function U_(n,t){const e=Ka(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function N_(n,t){const e=Ka(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function F_(n,t){const e=Ka(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function O_(n,t){n.uniform1iv(this.addr,t)}function k_(n,t){n.uniform2iv(this.addr,t)}function z_(n,t){n.uniform3iv(this.addr,t)}function B_(n,t){n.uniform4iv(this.addr,t)}function G_(n,t){n.uniform1uiv(this.addr,t)}function H_(n,t){n.uniform2uiv(this.addr,t)}function V_(n,t){n.uniform3uiv(this.addr,t)}function W_(n,t){n.uniform4uiv(this.addr,t)}function X_(n,t,e){const i=this.cache,a=t.length,r=no(e,a);ze(i,r)||(n.uniform1iv(this.addr,r),Be(i,r));for(let s=0;s!==a;++s)e.setTexture2D(t[s]||xd,r[s])}function q_(n,t,e){const i=this.cache,a=t.length,r=no(e,a);ze(i,r)||(n.uniform1iv(this.addr,r),Be(i,r));for(let s=0;s!==a;++s)e.setTexture3D(t[s]||Md,r[s])}function $_(n,t,e){const i=this.cache,a=t.length,r=no(e,a);ze(i,r)||(n.uniform1iv(this.addr,r),Be(i,r));for(let s=0;s!==a;++s)e.setTextureCube(t[s]||bd,r[s])}function K_(n,t,e){const i=this.cache,a=t.length,r=no(e,a);ze(i,r)||(n.uniform1iv(this.addr,r),Be(i,r));for(let s=0;s!==a;++s)e.setTexture2DArray(t[s]||yd,r[s])}function j_(n){switch(n){case 5126:return P_;case 35664:return L_;case 35665:return D_;case 35666:return I_;case 35674:return U_;case 35675:return N_;case 35676:return F_;case 5124:case 35670:return O_;case 35667:case 35671:return k_;case 35668:case 35672:return z_;case 35669:case 35673:return B_;case 5125:return G_;case 36294:return H_;case 36295:return V_;case 36296:return W_;case 35678:case 36198:case 36298:case 36306:case 35682:return X_;case 35679:case 36299:case 36307:return q_;case 35680:case 36300:case 36308:case 36293:return $_;case 36289:case 36303:case 36311:case 36292:return K_}}class Y_{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=C_(e.type)}}class Z_{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=j_(e.type)}}class J_{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){const a=this.seq;for(let r=0,s=a.length;r!==s;++r){const o=a[r];o.setValue(t,e[o.id],i)}}}const Go=/(\w+)(\])?(\[|\.)?/g;function Vh(n,t){n.seq.push(t),n.map[t.id]=t}function Q_(n,t,e){const i=n.name,a=i.length;for(Go.lastIndex=0;;){const r=Go.exec(i),s=Go.lastIndex;let o=r[1];const l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&s+2===a){Vh(e,c===void 0?new Y_(o,n,t):new Z_(o,n,t));break}else{let u=e.map[o];u===void 0&&(u=new J_(o),Vh(e,u)),e=u}}}class Fs{constructor(t,e){this.seq=[],this.map={};const i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<i;++a){const r=t.getActiveUniform(e,a),s=t.getUniformLocation(e,r.name);Q_(r,s,this)}}setValue(t,e,i,a){const r=this.map[e];r!==void 0&&r.setValue(t,i,a)}setOptional(t,e,i){const a=e[i];a!==void 0&&this.setValue(t,i,a)}static upload(t,e,i,a){for(let r=0,s=e.length;r!==s;++r){const o=e[r],l=i[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,a)}}static seqWithValue(t,e){const i=[];for(let a=0,r=t.length;a!==r;++a){const s=t[a];s.id in e&&i.push(s)}return i}}function Wh(n,t,e){const i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}const tv=37297;let ev=0;function nv(n,t){const e=n.split(`
`),i=[],a=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let s=a;s<r;s++){const o=s+1;i.push(`${o===t?">":" "} ${o}: ${e[s]}`)}return i.join(`
`)}const Xh=new $t;function iv(n){re._getMatrix(Xh,re.workingColorSpace,n);const t=`mat3( ${Xh.elements.map(e=>e.toFixed(4))} )`;switch(re.getTransfer(n)){case zs:return[t,"LinearTransferOETF"];case ue:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function qh(n,t,e){const i=n.getShaderParameter(t,n.COMPILE_STATUS),r=(n.getShaderInfoLog(t)||"").trim();if(i&&r==="")return"";const s=/ERROR: 0:(\d+)/.exec(r);if(s){const o=parseInt(s[1]);return e.toUpperCase()+`

`+r+`

`+nv(n.getShaderSource(t),o)}else return r}function av(n,t){const e=iv(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function rv(n,t){let e;switch(t){case Af:e="Linear";break;case Rf:e="Reinhard";break;case Cf:e="Cineon";break;case Vu:e="ACESFilmic";break;case Lf:e="AgX";break;case Df:e="Neutral";break;case Pf:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const xs=new L;function sv(){re.getLuminanceCoefficients(xs);const n=xs.x.toFixed(4),t=xs.y.toFixed(4),e=xs.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function ov(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ur).join(`
`)}function lv(n){const t=[];for(const e in n){const i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function cv(n,t){const e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let a=0;a<i;a++){const r=n.getActiveAttrib(t,a),s=r.name;let o=1;r.type===n.FLOAT_MAT2&&(o=2),r.type===n.FLOAT_MAT3&&(o=3),r.type===n.FLOAT_MAT4&&(o=4),e[s]={type:r.type,location:n.getAttribLocation(t,s),locationSize:o}}return e}function ur(n){return n!==""}function $h(n,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Kh(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const hv=/^[ \t]*#include +<([\w\d./]+)>/gm;function Ql(n){return n.replace(hv,dv)}const uv=new Map;function dv(n,t){let e=jt[t];if(e===void 0){const i=uv.get(t);if(i!==void 0)e=jt[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,i);else throw new Error("Can not resolve #include <"+t+">")}return Ql(e)}const fv=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function jh(n){return n.replace(fv,pv)}function pv(n,t,e,i){let a="";for(let r=parseInt(t);r<parseInt(e);r++)a+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return a}function Yh(n){let t=`precision ${n.precision} float;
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
#define LOW_PRECISION`),t}function mv(n){let t="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===Gu?t="SHADOWMAP_TYPE_PCF":n.shadowMapType===Hu?t="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===Jn&&(t="SHADOWMAP_TYPE_VSM"),t}function gv(n){let t="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case Fa:case Oa:t="ENVMAP_TYPE_CUBE";break;case Js:t="ENVMAP_TYPE_CUBE_UV";break}return t}function _v(n){let t="ENVMAP_MODE_REFLECTION";if(n.envMap)switch(n.envMapMode){case Oa:t="ENVMAP_MODE_REFRACTION";break}return t}function vv(n){let t="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case Zs:t="ENVMAP_BLENDING_MULTIPLY";break;case Tf:t="ENVMAP_BLENDING_MIX";break;case Ef:t="ENVMAP_BLENDING_ADD";break}return t}function xv(n){const t=n.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,i=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:i,maxMip:e}}function yv(n,t,e,i){const a=n.getContext(),r=e.defines;let s=e.vertexShader,o=e.fragmentShader;const l=mv(e),c=gv(e),h=_v(e),u=vv(e),d=xv(e),p=ov(e),g=lv(r),v=a.createProgram();let m,f,y=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(ur).join(`
`),m.length>0&&(m+=`
`),f=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(ur).join(`
`),f.length>0&&(f+=`
`)):(m=[Yh(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ur).join(`
`),f=[Yh(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==bi?"#define TONE_MAPPING":"",e.toneMapping!==bi?jt.tonemapping_pars_fragment:"",e.toneMapping!==bi?rv("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",jt.colorspace_pars_fragment,av("linearToOutputTexel",e.outputColorSpace),sv(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(ur).join(`
`)),s=Ql(s),s=$h(s,e),s=Kh(s,e),o=Ql(o),o=$h(o,e),o=Kh(o,e),s=jh(s),o=jh(o),e.isRawShaderMaterial!==!0&&(y=`#version 300 es
`,m=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,f=["#define varying in",e.glslVersion===Yc?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Yc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+f);const x=y+m+s,_=y+f+o,T=Wh(a,a.VERTEX_SHADER,x),E=Wh(a,a.FRAGMENT_SHADER,_);a.attachShader(v,T),a.attachShader(v,E),e.index0AttributeName!==void 0?a.bindAttribLocation(v,0,e.index0AttributeName):e.morphTargets===!0&&a.bindAttribLocation(v,0,"position"),a.linkProgram(v);function A(C){if(n.debug.checkShaderErrors){const U=a.getProgramInfoLog(v)||"",O=a.getShaderInfoLog(T)||"",B=a.getShaderInfoLog(E)||"",W=U.trim(),k=O.trim(),Z=B.trim();let G=!0,at=!0;if(a.getProgramParameter(v,a.LINK_STATUS)===!1)if(G=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(a,v,T,E);else{const ht=qh(a,T,"vertex"),_t=qh(a,E,"fragment");console.error("THREE.WebGLProgram: Shader Error "+a.getError()+" - VALIDATE_STATUS "+a.getProgramParameter(v,a.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+W+`
`+ht+`
`+_t)}else W!==""?console.warn("THREE.WebGLProgram: Program Info Log:",W):(k===""||Z==="")&&(at=!1);at&&(C.diagnostics={runnable:G,programLog:W,vertexShader:{log:k,prefix:m},fragmentShader:{log:Z,prefix:f}})}a.deleteShader(T),a.deleteShader(E),P=new Fs(a,v),S=cv(a,v)}let P;this.getUniforms=function(){return P===void 0&&A(this),P};let S;this.getAttributes=function(){return S===void 0&&A(this),S};let M=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return M===!1&&(M=a.getProgramParameter(v,tv)),M},this.destroy=function(){i.releaseStatesOfProgram(this),a.deleteProgram(v),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=ev++,this.cacheKey=t,this.usedTimes=1,this.program=v,this.vertexShader=T,this.fragmentShader=E,this}let Mv=0;class bv{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,i=t.fragmentShader,a=this._getShaderStage(e),r=this._getShaderStage(i),s=this._getShaderCacheForMaterial(t);return s.has(a)===!1&&(s.add(a),a.usedTimes++),s.has(r)===!1&&(s.add(r),r.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){const e=this.shaderCache;let i=e.get(t);return i===void 0&&(i=new Sv(t),e.set(t,i)),i}}class Sv{constructor(t){this.id=Mv++,this.code=t,this.usedTimes=0}}function wv(n,t,e,i,a,r,s){const o=new ed,l=new bv,c=new Set,h=[],u=a.logarithmicDepthBuffer,d=a.vertexTextures;let p=a.precision;const g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(S){return c.add(S),S===0?"uv":`uv${S}`}function m(S,M,C,U,O){const B=U.fog,W=O.geometry,k=S.isMeshStandardMaterial?U.environment:null,Z=(S.isMeshStandardMaterial?e:t).get(S.envMap||k),G=Z&&Z.mapping===Js?Z.image.height:null,at=g[S.type];S.precision!==null&&(p=a.getMaxPrecision(S.precision),p!==S.precision&&console.warn("THREE.WebGLProgram.getParameters:",S.precision,"not supported, using",p,"instead."));const ht=W.morphAttributes.position||W.morphAttributes.normal||W.morphAttributes.color,_t=ht!==void 0?ht.length:0;let zt=0;W.morphAttributes.position!==void 0&&(zt=1),W.morphAttributes.normal!==void 0&&(zt=2),W.morphAttributes.color!==void 0&&(zt=3);let Qt,pe,ie,K;if(at){const le=In[at];Qt=le.vertexShader,pe=le.fragmentShader}else Qt=S.vertexShader,pe=S.fragmentShader,l.update(S),ie=l.getVertexShaderID(S),K=l.getFragmentShaderID(S);const Q=n.getRenderTarget(),xt=n.state.buffers.depth.getReversed(),Gt=O.isInstancedMesh===!0,Rt=O.isBatchedMesh===!0,te=!!S.map,$e=!!S.matcap,D=!!Z,xe=!!S.aoMap,Wt=!!S.lightMap,Nt=!!S.bumpMap,bt=!!S.normalMap,ye=!!S.displacementMap,St=!!S.emissiveMap,Kt=!!S.metalnessMap,Ge=!!S.roughnessMap,Ue=S.anisotropy>0,R=S.clearcoat>0,b=S.dispersion>0,z=S.iridescence>0,$=S.sheen>0,J=S.transmission>0,X=Ue&&!!S.anisotropyMap,At=R&&!!S.clearcoatMap,rt=R&&!!S.clearcoatNormalMap,wt=R&&!!S.clearcoatRoughnessMap,Tt=z&&!!S.iridescenceMap,nt=z&&!!S.iridescenceThicknessMap,ft=$&&!!S.sheenColorMap,Ut=$&&!!S.sheenRoughnessMap,Et=!!S.specularMap,ut=!!S.specularColorMap,qt=!!S.specularIntensityMap,I=J&&!!S.transmissionMap,it=J&&!!S.thicknessMap,ot=!!S.gradientMap,gt=!!S.alphaMap,tt=S.alphaTest>0,j=!!S.alphaHash,Mt=!!S.extensions;let Vt=bi;S.toneMapped&&(Q===null||Q.isXRRenderTarget===!0)&&(Vt=n.toneMapping);const me={shaderID:at,shaderType:S.type,shaderName:S.name,vertexShader:Qt,fragmentShader:pe,defines:S.defines,customVertexShaderID:ie,customFragmentShaderID:K,isRawShaderMaterial:S.isRawShaderMaterial===!0,glslVersion:S.glslVersion,precision:p,batching:Rt,batchingColor:Rt&&O._colorsTexture!==null,instancing:Gt,instancingColor:Gt&&O.instanceColor!==null,instancingMorph:Gt&&O.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:Q===null?n.outputColorSpace:Q.isXRRenderTarget===!0?Q.texture.colorSpace:ka,alphaToCoverage:!!S.alphaToCoverage,map:te,matcap:$e,envMap:D,envMapMode:D&&Z.mapping,envMapCubeUVHeight:G,aoMap:xe,lightMap:Wt,bumpMap:Nt,normalMap:bt,displacementMap:d&&ye,emissiveMap:St,normalMapObjectSpace:bt&&S.normalMapType===Ff,normalMapTangentSpace:bt&&S.normalMapType===Qs,metalnessMap:Kt,roughnessMap:Ge,anisotropy:Ue,anisotropyMap:X,clearcoat:R,clearcoatMap:At,clearcoatNormalMap:rt,clearcoatRoughnessMap:wt,dispersion:b,iridescence:z,iridescenceMap:Tt,iridescenceThicknessMap:nt,sheen:$,sheenColorMap:ft,sheenRoughnessMap:Ut,specularMap:Et,specularColorMap:ut,specularIntensityMap:qt,transmission:J,transmissionMap:I,thicknessMap:it,gradientMap:ot,opaque:S.transparent===!1&&S.blending===Pa&&S.alphaToCoverage===!1,alphaMap:gt,alphaTest:tt,alphaHash:j,combine:S.combine,mapUv:te&&v(S.map.channel),aoMapUv:xe&&v(S.aoMap.channel),lightMapUv:Wt&&v(S.lightMap.channel),bumpMapUv:Nt&&v(S.bumpMap.channel),normalMapUv:bt&&v(S.normalMap.channel),displacementMapUv:ye&&v(S.displacementMap.channel),emissiveMapUv:St&&v(S.emissiveMap.channel),metalnessMapUv:Kt&&v(S.metalnessMap.channel),roughnessMapUv:Ge&&v(S.roughnessMap.channel),anisotropyMapUv:X&&v(S.anisotropyMap.channel),clearcoatMapUv:At&&v(S.clearcoatMap.channel),clearcoatNormalMapUv:rt&&v(S.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:wt&&v(S.clearcoatRoughnessMap.channel),iridescenceMapUv:Tt&&v(S.iridescenceMap.channel),iridescenceThicknessMapUv:nt&&v(S.iridescenceThicknessMap.channel),sheenColorMapUv:ft&&v(S.sheenColorMap.channel),sheenRoughnessMapUv:Ut&&v(S.sheenRoughnessMap.channel),specularMapUv:Et&&v(S.specularMap.channel),specularColorMapUv:ut&&v(S.specularColorMap.channel),specularIntensityMapUv:qt&&v(S.specularIntensityMap.channel),transmissionMapUv:I&&v(S.transmissionMap.channel),thicknessMapUv:it&&v(S.thicknessMap.channel),alphaMapUv:gt&&v(S.alphaMap.channel),vertexTangents:!!W.attributes.tangent&&(bt||Ue),vertexColors:S.vertexColors,vertexAlphas:S.vertexColors===!0&&!!W.attributes.color&&W.attributes.color.itemSize===4,pointsUvs:O.isPoints===!0&&!!W.attributes.uv&&(te||gt),fog:!!B,useFog:S.fog===!0,fogExp2:!!B&&B.isFogExp2,flatShading:S.flatShading===!0&&S.wireframe===!1,sizeAttenuation:S.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:xt,skinning:O.isSkinnedMesh===!0,morphTargets:W.morphAttributes.position!==void 0,morphNormals:W.morphAttributes.normal!==void 0,morphColors:W.morphAttributes.color!==void 0,morphTargetsCount:_t,morphTextureStride:zt,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numClippingPlanes:s.numPlanes,numClipIntersection:s.numIntersection,dithering:S.dithering,shadowMapEnabled:n.shadowMap.enabled&&C.length>0,shadowMapType:n.shadowMap.type,toneMapping:Vt,decodeVideoTexture:te&&S.map.isVideoTexture===!0&&re.getTransfer(S.map.colorSpace)===ue,decodeVideoTextureEmissive:St&&S.emissiveMap.isVideoTexture===!0&&re.getTransfer(S.emissiveMap.colorSpace)===ue,premultipliedAlpha:S.premultipliedAlpha,doubleSided:S.side===Sn,flipSided:S.side===tn,useDepthPacking:S.depthPacking>=0,depthPacking:S.depthPacking||0,index0AttributeName:S.index0AttributeName,extensionClipCullDistance:Mt&&S.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Mt&&S.extensions.multiDraw===!0||Rt)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:S.customProgramCacheKey()};return me.vertexUv1s=c.has(1),me.vertexUv2s=c.has(2),me.vertexUv3s=c.has(3),c.clear(),me}function f(S){const M=[];if(S.shaderID?M.push(S.shaderID):(M.push(S.customVertexShaderID),M.push(S.customFragmentShaderID)),S.defines!==void 0)for(const C in S.defines)M.push(C),M.push(S.defines[C]);return S.isRawShaderMaterial===!1&&(y(M,S),x(M,S),M.push(n.outputColorSpace)),M.push(S.customProgramCacheKey),M.join()}function y(S,M){S.push(M.precision),S.push(M.outputColorSpace),S.push(M.envMapMode),S.push(M.envMapCubeUVHeight),S.push(M.mapUv),S.push(M.alphaMapUv),S.push(M.lightMapUv),S.push(M.aoMapUv),S.push(M.bumpMapUv),S.push(M.normalMapUv),S.push(M.displacementMapUv),S.push(M.emissiveMapUv),S.push(M.metalnessMapUv),S.push(M.roughnessMapUv),S.push(M.anisotropyMapUv),S.push(M.clearcoatMapUv),S.push(M.clearcoatNormalMapUv),S.push(M.clearcoatRoughnessMapUv),S.push(M.iridescenceMapUv),S.push(M.iridescenceThicknessMapUv),S.push(M.sheenColorMapUv),S.push(M.sheenRoughnessMapUv),S.push(M.specularMapUv),S.push(M.specularColorMapUv),S.push(M.specularIntensityMapUv),S.push(M.transmissionMapUv),S.push(M.thicknessMapUv),S.push(M.combine),S.push(M.fogExp2),S.push(M.sizeAttenuation),S.push(M.morphTargetsCount),S.push(M.morphAttributeCount),S.push(M.numDirLights),S.push(M.numPointLights),S.push(M.numSpotLights),S.push(M.numSpotLightMaps),S.push(M.numHemiLights),S.push(M.numRectAreaLights),S.push(M.numDirLightShadows),S.push(M.numPointLightShadows),S.push(M.numSpotLightShadows),S.push(M.numSpotLightShadowsWithMaps),S.push(M.numLightProbes),S.push(M.shadowMapType),S.push(M.toneMapping),S.push(M.numClippingPlanes),S.push(M.numClipIntersection),S.push(M.depthPacking)}function x(S,M){o.disableAll(),M.supportsVertexTextures&&o.enable(0),M.instancing&&o.enable(1),M.instancingColor&&o.enable(2),M.instancingMorph&&o.enable(3),M.matcap&&o.enable(4),M.envMap&&o.enable(5),M.normalMapObjectSpace&&o.enable(6),M.normalMapTangentSpace&&o.enable(7),M.clearcoat&&o.enable(8),M.iridescence&&o.enable(9),M.alphaTest&&o.enable(10),M.vertexColors&&o.enable(11),M.vertexAlphas&&o.enable(12),M.vertexUv1s&&o.enable(13),M.vertexUv2s&&o.enable(14),M.vertexUv3s&&o.enable(15),M.vertexTangents&&o.enable(16),M.anisotropy&&o.enable(17),M.alphaHash&&o.enable(18),M.batching&&o.enable(19),M.dispersion&&o.enable(20),M.batchingColor&&o.enable(21),M.gradientMap&&o.enable(22),S.push(o.mask),o.disableAll(),M.fog&&o.enable(0),M.useFog&&o.enable(1),M.flatShading&&o.enable(2),M.logarithmicDepthBuffer&&o.enable(3),M.reversedDepthBuffer&&o.enable(4),M.skinning&&o.enable(5),M.morphTargets&&o.enable(6),M.morphNormals&&o.enable(7),M.morphColors&&o.enable(8),M.premultipliedAlpha&&o.enable(9),M.shadowMapEnabled&&o.enable(10),M.doubleSided&&o.enable(11),M.flipSided&&o.enable(12),M.useDepthPacking&&o.enable(13),M.dithering&&o.enable(14),M.transmission&&o.enable(15),M.sheen&&o.enable(16),M.opaque&&o.enable(17),M.pointsUvs&&o.enable(18),M.decodeVideoTexture&&o.enable(19),M.decodeVideoTextureEmissive&&o.enable(20),M.alphaToCoverage&&o.enable(21),S.push(o.mask)}function _(S){const M=g[S.type];let C;if(M){const U=In[M];C=Ep.clone(U.uniforms)}else C=S.uniforms;return C}function T(S,M){let C;for(let U=0,O=h.length;U<O;U++){const B=h[U];if(B.cacheKey===M){C=B,++C.usedTimes;break}}return C===void 0&&(C=new yv(n,M,S,r),h.push(C)),C}function E(S){if(--S.usedTimes===0){const M=h.indexOf(S);h[M]=h[h.length-1],h.pop(),S.destroy()}}function A(S){l.remove(S)}function P(){l.dispose()}return{getParameters:m,getProgramCacheKey:f,getUniforms:_,acquireProgram:T,releaseProgram:E,releaseShaderCache:A,programs:h,dispose:P}}function Tv(){let n=new WeakMap;function t(s){return n.has(s)}function e(s){let o=n.get(s);return o===void 0&&(o={},n.set(s,o)),o}function i(s){n.delete(s)}function a(s,o,l){n.get(s)[o]=l}function r(){n=new WeakMap}return{has:t,get:e,remove:i,update:a,dispose:r}}function Ev(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.z!==t.z?n.z-t.z:n.id-t.id}function Zh(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function Jh(){const n=[];let t=0;const e=[],i=[],a=[];function r(){t=0,e.length=0,i.length=0,a.length=0}function s(u,d,p,g,v,m){let f=n[t];return f===void 0?(f={id:u.id,object:u,geometry:d,material:p,groupOrder:g,renderOrder:u.renderOrder,z:v,group:m},n[t]=f):(f.id=u.id,f.object=u,f.geometry=d,f.material=p,f.groupOrder=g,f.renderOrder=u.renderOrder,f.z=v,f.group=m),t++,f}function o(u,d,p,g,v,m){const f=s(u,d,p,g,v,m);p.transmission>0?i.push(f):p.transparent===!0?a.push(f):e.push(f)}function l(u,d,p,g,v,m){const f=s(u,d,p,g,v,m);p.transmission>0?i.unshift(f):p.transparent===!0?a.unshift(f):e.unshift(f)}function c(u,d){e.length>1&&e.sort(u||Ev),i.length>1&&i.sort(d||Zh),a.length>1&&a.sort(d||Zh)}function h(){for(let u=t,d=n.length;u<d;u++){const p=n[u];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:i,transparent:a,init:r,push:o,unshift:l,finish:h,sort:c}}function Av(){let n=new WeakMap;function t(i,a){const r=n.get(i);let s;return r===void 0?(s=new Jh,n.set(i,[s])):a>=r.length?(s=new Jh,r.push(s)):s=r[a],s}function e(){n=new WeakMap}return{get:t,dispose:e}}function Rv(){const n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new L,color:new Dt};break;case"SpotLight":e={position:new L,direction:new L,color:new Dt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new L,color:new Dt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new L,skyColor:new Dt,groundColor:new Dt};break;case"RectAreaLight":e={color:new Dt,position:new L,halfWidth:new L,halfHeight:new L};break}return n[t.id]=e,e}}}function Cv(){const n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Bt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Bt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Bt,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}let Pv=0;function Lv(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function Dv(n){const t=new Rv,e=Cv(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new L);const a=new L,r=new ee,s=new ee;function o(c){let h=0,u=0,d=0;for(let S=0;S<9;S++)i.probe[S].set(0,0,0);let p=0,g=0,v=0,m=0,f=0,y=0,x=0,_=0,T=0,E=0,A=0;c.sort(Lv);for(let S=0,M=c.length;S<M;S++){const C=c[S],U=C.color,O=C.intensity,B=C.distance,W=C.shadow&&C.shadow.map?C.shadow.map.texture:null;if(C.isAmbientLight)h+=U.r*O,u+=U.g*O,d+=U.b*O;else if(C.isLightProbe){for(let k=0;k<9;k++)i.probe[k].addScaledVector(C.sh.coefficients[k],O);A++}else if(C.isDirectionalLight){const k=t.get(C);if(k.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){const Z=C.shadow,G=e.get(C);G.shadowIntensity=Z.intensity,G.shadowBias=Z.bias,G.shadowNormalBias=Z.normalBias,G.shadowRadius=Z.radius,G.shadowMapSize=Z.mapSize,i.directionalShadow[p]=G,i.directionalShadowMap[p]=W,i.directionalShadowMatrix[p]=C.shadow.matrix,y++}i.directional[p]=k,p++}else if(C.isSpotLight){const k=t.get(C);k.position.setFromMatrixPosition(C.matrixWorld),k.color.copy(U).multiplyScalar(O),k.distance=B,k.coneCos=Math.cos(C.angle),k.penumbraCos=Math.cos(C.angle*(1-C.penumbra)),k.decay=C.decay,i.spot[v]=k;const Z=C.shadow;if(C.map&&(i.spotLightMap[T]=C.map,T++,Z.updateMatrices(C),C.castShadow&&E++),i.spotLightMatrix[v]=Z.matrix,C.castShadow){const G=e.get(C);G.shadowIntensity=Z.intensity,G.shadowBias=Z.bias,G.shadowNormalBias=Z.normalBias,G.shadowRadius=Z.radius,G.shadowMapSize=Z.mapSize,i.spotShadow[v]=G,i.spotShadowMap[v]=W,_++}v++}else if(C.isRectAreaLight){const k=t.get(C);k.color.copy(U).multiplyScalar(O),k.halfWidth.set(C.width*.5,0,0),k.halfHeight.set(0,C.height*.5,0),i.rectArea[m]=k,m++}else if(C.isPointLight){const k=t.get(C);if(k.color.copy(C.color).multiplyScalar(C.intensity),k.distance=C.distance,k.decay=C.decay,C.castShadow){const Z=C.shadow,G=e.get(C);G.shadowIntensity=Z.intensity,G.shadowBias=Z.bias,G.shadowNormalBias=Z.normalBias,G.shadowRadius=Z.radius,G.shadowMapSize=Z.mapSize,G.shadowCameraNear=Z.camera.near,G.shadowCameraFar=Z.camera.far,i.pointShadow[g]=G,i.pointShadowMap[g]=W,i.pointShadowMatrix[g]=C.shadow.matrix,x++}i.point[g]=k,g++}else if(C.isHemisphereLight){const k=t.get(C);k.skyColor.copy(C.color).multiplyScalar(O),k.groundColor.copy(C.groundColor).multiplyScalar(O),i.hemi[f]=k,f++}}m>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=ct.LTC_FLOAT_1,i.rectAreaLTC2=ct.LTC_FLOAT_2):(i.rectAreaLTC1=ct.LTC_HALF_1,i.rectAreaLTC2=ct.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=u,i.ambient[2]=d;const P=i.hash;(P.directionalLength!==p||P.pointLength!==g||P.spotLength!==v||P.rectAreaLength!==m||P.hemiLength!==f||P.numDirectionalShadows!==y||P.numPointShadows!==x||P.numSpotShadows!==_||P.numSpotMaps!==T||P.numLightProbes!==A)&&(i.directional.length=p,i.spot.length=v,i.rectArea.length=m,i.point.length=g,i.hemi.length=f,i.directionalShadow.length=y,i.directionalShadowMap.length=y,i.pointShadow.length=x,i.pointShadowMap.length=x,i.spotShadow.length=_,i.spotShadowMap.length=_,i.directionalShadowMatrix.length=y,i.pointShadowMatrix.length=x,i.spotLightMatrix.length=_+T-E,i.spotLightMap.length=T,i.numSpotLightShadowsWithMaps=E,i.numLightProbes=A,P.directionalLength=p,P.pointLength=g,P.spotLength=v,P.rectAreaLength=m,P.hemiLength=f,P.numDirectionalShadows=y,P.numPointShadows=x,P.numSpotShadows=_,P.numSpotMaps=T,P.numLightProbes=A,i.version=Pv++)}function l(c,h){let u=0,d=0,p=0,g=0,v=0;const m=h.matrixWorldInverse;for(let f=0,y=c.length;f<y;f++){const x=c[f];if(x.isDirectionalLight){const _=i.directional[u];_.direction.setFromMatrixPosition(x.matrixWorld),a.setFromMatrixPosition(x.target.matrixWorld),_.direction.sub(a),_.direction.transformDirection(m),u++}else if(x.isSpotLight){const _=i.spot[p];_.position.setFromMatrixPosition(x.matrixWorld),_.position.applyMatrix4(m),_.direction.setFromMatrixPosition(x.matrixWorld),a.setFromMatrixPosition(x.target.matrixWorld),_.direction.sub(a),_.direction.transformDirection(m),p++}else if(x.isRectAreaLight){const _=i.rectArea[g];_.position.setFromMatrixPosition(x.matrixWorld),_.position.applyMatrix4(m),s.identity(),r.copy(x.matrixWorld),r.premultiply(m),s.extractRotation(r),_.halfWidth.set(x.width*.5,0,0),_.halfHeight.set(0,x.height*.5,0),_.halfWidth.applyMatrix4(s),_.halfHeight.applyMatrix4(s),g++}else if(x.isPointLight){const _=i.point[d];_.position.setFromMatrixPosition(x.matrixWorld),_.position.applyMatrix4(m),d++}else if(x.isHemisphereLight){const _=i.hemi[v];_.direction.setFromMatrixPosition(x.matrixWorld),_.direction.transformDirection(m),v++}}}return{setup:o,setupView:l,state:i}}function Qh(n){const t=new Dv(n),e=[],i=[];function a(h){c.camera=h,e.length=0,i.length=0}function r(h){e.push(h)}function s(h){i.push(h)}function o(){t.setup(e)}function l(h){t.setupView(e,h)}const c={lightsArray:e,shadowsArray:i,camera:null,lights:t,transmissionRenderTarget:{}};return{init:a,state:c,setupLights:o,setupLightsView:l,pushLight:r,pushShadow:s}}function Iv(n){let t=new WeakMap;function e(a,r=0){const s=t.get(a);let o;return s===void 0?(o=new Qh(n),t.set(a,[o])):r>=s.length?(o=new Qh(n),s.push(o)):o=s[r],o}function i(){t=new WeakMap}return{get:e,dispose:i}}const Uv=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Nv=`uniform sampler2D shadow_pass;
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
}`;function Fv(n,t,e){let i=new wc;const a=new Bt,r=new Bt,s=new Ie,o=new am({depthPacking:Nf}),l=new rm,c={},h=e.maxTextureSize,u={[Ti]:tn,[tn]:Ti,[Sn]:Sn},d=new ii({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Bt},radius:{value:4}},vertexShader:Uv,fragmentShader:Nv}),p=d.clone();p.defines.HORIZONTAL_PASS=1;const g=new ve;g.setAttribute("position",new De(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const v=new vt(g,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Gu;let f=this.type;this.render=function(E,A,P){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||E.length===0)return;const S=n.getRenderTarget(),M=n.getActiveCubeFace(),C=n.getActiveMipmapLevel(),U=n.state;U.setBlending(Mi),U.buffers.depth.getReversed()===!0?U.buffers.color.setClear(0,0,0,0):U.buffers.color.setClear(1,1,1,1),U.buffers.depth.setTest(!0),U.setScissorTest(!1);const O=f!==Jn&&this.type===Jn,B=f===Jn&&this.type!==Jn;for(let W=0,k=E.length;W<k;W++){const Z=E[W],G=Z.shadow;if(G===void 0){console.warn("THREE.WebGLShadowMap:",Z,"has no shadow.");continue}if(G.autoUpdate===!1&&G.needsUpdate===!1)continue;a.copy(G.mapSize);const at=G.getFrameExtents();if(a.multiply(at),r.copy(G.mapSize),(a.x>h||a.y>h)&&(a.x>h&&(r.x=Math.floor(h/at.x),a.x=r.x*at.x,G.mapSize.x=r.x),a.y>h&&(r.y=Math.floor(h/at.y),a.y=r.y*at.y,G.mapSize.y=r.y)),G.map===null||O===!0||B===!0){const _t=this.type!==Jn?{minFilter:mn,magFilter:mn}:{};G.map!==null&&G.map.dispose(),G.map=new Ei(a.x,a.y,_t),G.map.texture.name=Z.name+".shadowMap",G.camera.updateProjectionMatrix()}n.setRenderTarget(G.map),n.clear();const ht=G.getViewportCount();for(let _t=0;_t<ht;_t++){const zt=G.getViewport(_t);s.set(r.x*zt.x,r.y*zt.y,r.x*zt.z,r.y*zt.w),U.viewport(s),G.updateMatrices(Z,_t),i=G.getFrustum(),_(A,P,G.camera,Z,this.type)}G.isPointLightShadow!==!0&&this.type===Jn&&y(G,P),G.needsUpdate=!1}f=this.type,m.needsUpdate=!1,n.setRenderTarget(S,M,C)};function y(E,A){const P=t.update(v);d.defines.VSM_SAMPLES!==E.blurSamples&&(d.defines.VSM_SAMPLES=E.blurSamples,p.defines.VSM_SAMPLES=E.blurSamples,d.needsUpdate=!0,p.needsUpdate=!0),E.mapPass===null&&(E.mapPass=new Ei(a.x,a.y)),d.uniforms.shadow_pass.value=E.map.texture,d.uniforms.resolution.value=E.mapSize,d.uniforms.radius.value=E.radius,n.setRenderTarget(E.mapPass),n.clear(),n.renderBufferDirect(A,null,P,d,v,null),p.uniforms.shadow_pass.value=E.mapPass.texture,p.uniforms.resolution.value=E.mapSize,p.uniforms.radius.value=E.radius,n.setRenderTarget(E.map),n.clear(),n.renderBufferDirect(A,null,P,p,v,null)}function x(E,A,P,S){let M=null;const C=P.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(C!==void 0)M=C;else if(M=P.isPointLight===!0?l:o,n.localClippingEnabled&&A.clipShadows===!0&&Array.isArray(A.clippingPlanes)&&A.clippingPlanes.length!==0||A.displacementMap&&A.displacementScale!==0||A.alphaMap&&A.alphaTest>0||A.map&&A.alphaTest>0||A.alphaToCoverage===!0){const U=M.uuid,O=A.uuid;let B=c[U];B===void 0&&(B={},c[U]=B);let W=B[O];W===void 0&&(W=M.clone(),B[O]=W,A.addEventListener("dispose",T)),M=W}if(M.visible=A.visible,M.wireframe=A.wireframe,S===Jn?M.side=A.shadowSide!==null?A.shadowSide:A.side:M.side=A.shadowSide!==null?A.shadowSide:u[A.side],M.alphaMap=A.alphaMap,M.alphaTest=A.alphaToCoverage===!0?.5:A.alphaTest,M.map=A.map,M.clipShadows=A.clipShadows,M.clippingPlanes=A.clippingPlanes,M.clipIntersection=A.clipIntersection,M.displacementMap=A.displacementMap,M.displacementScale=A.displacementScale,M.displacementBias=A.displacementBias,M.wireframeLinewidth=A.wireframeLinewidth,M.linewidth=A.linewidth,P.isPointLight===!0&&M.isMeshDistanceMaterial===!0){const U=n.properties.get(M);U.light=P}return M}function _(E,A,P,S,M){if(E.visible===!1)return;if(E.layers.test(A.layers)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&M===Jn)&&(!E.frustumCulled||i.intersectsObject(E))){E.modelViewMatrix.multiplyMatrices(P.matrixWorldInverse,E.matrixWorld);const O=t.update(E),B=E.material;if(Array.isArray(B)){const W=O.groups;for(let k=0,Z=W.length;k<Z;k++){const G=W[k],at=B[G.materialIndex];if(at&&at.visible){const ht=x(E,at,S,M);E.onBeforeShadow(n,E,A,P,O,ht,G),n.renderBufferDirect(P,null,O,ht,E,G),E.onAfterShadow(n,E,A,P,O,ht,G)}}}else if(B.visible){const W=x(E,B,S,M);E.onBeforeShadow(n,E,A,P,O,W,null),n.renderBufferDirect(P,null,O,W,E,null),E.onAfterShadow(n,E,A,P,O,W,null)}}const U=E.children;for(let O=0,B=U.length;O<B;O++)_(U[O],A,P,S,M)}function T(E){E.target.removeEventListener("dispose",T);for(const P in c){const S=c[P],M=E.target.uuid;M in S&&(S[M].dispose(),delete S[M])}}}const Ov={[hl]:ul,[dl]:ml,[fl]:gl,[Na]:pl,[ul]:hl,[ml]:dl,[gl]:fl,[pl]:Na};function kv(n,t){function e(){let I=!1;const it=new Ie;let ot=null;const gt=new Ie(0,0,0,0);return{setMask:function(tt){ot!==tt&&!I&&(n.colorMask(tt,tt,tt,tt),ot=tt)},setLocked:function(tt){I=tt},setClear:function(tt,j,Mt,Vt,me){me===!0&&(tt*=Vt,j*=Vt,Mt*=Vt),it.set(tt,j,Mt,Vt),gt.equals(it)===!1&&(n.clearColor(tt,j,Mt,Vt),gt.copy(it))},reset:function(){I=!1,ot=null,gt.set(-1,0,0,0)}}}function i(){let I=!1,it=!1,ot=null,gt=null,tt=null;return{setReversed:function(j){if(it!==j){const Mt=t.get("EXT_clip_control");j?Mt.clipControlEXT(Mt.LOWER_LEFT_EXT,Mt.ZERO_TO_ONE_EXT):Mt.clipControlEXT(Mt.LOWER_LEFT_EXT,Mt.NEGATIVE_ONE_TO_ONE_EXT),it=j;const Vt=tt;tt=null,this.setClear(Vt)}},getReversed:function(){return it},setTest:function(j){j?Q(n.DEPTH_TEST):xt(n.DEPTH_TEST)},setMask:function(j){ot!==j&&!I&&(n.depthMask(j),ot=j)},setFunc:function(j){if(it&&(j=Ov[j]),gt!==j){switch(j){case hl:n.depthFunc(n.NEVER);break;case ul:n.depthFunc(n.ALWAYS);break;case dl:n.depthFunc(n.LESS);break;case Na:n.depthFunc(n.LEQUAL);break;case fl:n.depthFunc(n.EQUAL);break;case pl:n.depthFunc(n.GEQUAL);break;case ml:n.depthFunc(n.GREATER);break;case gl:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}gt=j}},setLocked:function(j){I=j},setClear:function(j){tt!==j&&(it&&(j=1-j),n.clearDepth(j),tt=j)},reset:function(){I=!1,ot=null,gt=null,tt=null,it=!1}}}function a(){let I=!1,it=null,ot=null,gt=null,tt=null,j=null,Mt=null,Vt=null,me=null;return{setTest:function(le){I||(le?Q(n.STENCIL_TEST):xt(n.STENCIL_TEST))},setMask:function(le){it!==le&&!I&&(n.stencilMask(le),it=le)},setFunc:function(le,Xn,Ln){(ot!==le||gt!==Xn||tt!==Ln)&&(n.stencilFunc(le,Xn,Ln),ot=le,gt=Xn,tt=Ln)},setOp:function(le,Xn,Ln){(j!==le||Mt!==Xn||Vt!==Ln)&&(n.stencilOp(le,Xn,Ln),j=le,Mt=Xn,Vt=Ln)},setLocked:function(le){I=le},setClear:function(le){me!==le&&(n.clearStencil(le),me=le)},reset:function(){I=!1,it=null,ot=null,gt=null,tt=null,j=null,Mt=null,Vt=null,me=null}}}const r=new e,s=new i,o=new a,l=new WeakMap,c=new WeakMap;let h={},u={},d=new WeakMap,p=[],g=null,v=!1,m=null,f=null,y=null,x=null,_=null,T=null,E=null,A=new Dt(0,0,0),P=0,S=!1,M=null,C=null,U=null,O=null,B=null;const W=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let k=!1,Z=0;const G=n.getParameter(n.VERSION);G.indexOf("WebGL")!==-1?(Z=parseFloat(/^WebGL (\d)/.exec(G)[1]),k=Z>=1):G.indexOf("OpenGL ES")!==-1&&(Z=parseFloat(/^OpenGL ES (\d)/.exec(G)[1]),k=Z>=2);let at=null,ht={};const _t=n.getParameter(n.SCISSOR_BOX),zt=n.getParameter(n.VIEWPORT),Qt=new Ie().fromArray(_t),pe=new Ie().fromArray(zt);function ie(I,it,ot,gt){const tt=new Uint8Array(4),j=n.createTexture();n.bindTexture(I,j),n.texParameteri(I,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(I,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Mt=0;Mt<ot;Mt++)I===n.TEXTURE_3D||I===n.TEXTURE_2D_ARRAY?n.texImage3D(it,0,n.RGBA,1,1,gt,0,n.RGBA,n.UNSIGNED_BYTE,tt):n.texImage2D(it+Mt,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,tt);return j}const K={};K[n.TEXTURE_2D]=ie(n.TEXTURE_2D,n.TEXTURE_2D,1),K[n.TEXTURE_CUBE_MAP]=ie(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),K[n.TEXTURE_2D_ARRAY]=ie(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),K[n.TEXTURE_3D]=ie(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),s.setClear(1),o.setClear(0),Q(n.DEPTH_TEST),s.setFunc(Na),Nt(!1),bt(Xc),Q(n.CULL_FACE),xe(Mi);function Q(I){h[I]!==!0&&(n.enable(I),h[I]=!0)}function xt(I){h[I]!==!1&&(n.disable(I),h[I]=!1)}function Gt(I,it){return u[I]!==it?(n.bindFramebuffer(I,it),u[I]=it,I===n.DRAW_FRAMEBUFFER&&(u[n.FRAMEBUFFER]=it),I===n.FRAMEBUFFER&&(u[n.DRAW_FRAMEBUFFER]=it),!0):!1}function Rt(I,it){let ot=p,gt=!1;if(I){ot=d.get(it),ot===void 0&&(ot=[],d.set(it,ot));const tt=I.textures;if(ot.length!==tt.length||ot[0]!==n.COLOR_ATTACHMENT0){for(let j=0,Mt=tt.length;j<Mt;j++)ot[j]=n.COLOR_ATTACHMENT0+j;ot.length=tt.length,gt=!0}}else ot[0]!==n.BACK&&(ot[0]=n.BACK,gt=!0);gt&&n.drawBuffers(ot)}function te(I){return g!==I?(n.useProgram(I),g=I,!0):!1}const $e={[Gi]:n.FUNC_ADD,[lf]:n.FUNC_SUBTRACT,[cf]:n.FUNC_REVERSE_SUBTRACT};$e[hf]=n.MIN,$e[uf]=n.MAX;const D={[df]:n.ZERO,[ff]:n.ONE,[pf]:n.SRC_COLOR,[ll]:n.SRC_ALPHA,[yf]:n.SRC_ALPHA_SATURATE,[vf]:n.DST_COLOR,[gf]:n.DST_ALPHA,[mf]:n.ONE_MINUS_SRC_COLOR,[cl]:n.ONE_MINUS_SRC_ALPHA,[xf]:n.ONE_MINUS_DST_COLOR,[_f]:n.ONE_MINUS_DST_ALPHA,[Mf]:n.CONSTANT_COLOR,[bf]:n.ONE_MINUS_CONSTANT_COLOR,[Sf]:n.CONSTANT_ALPHA,[wf]:n.ONE_MINUS_CONSTANT_ALPHA};function xe(I,it,ot,gt,tt,j,Mt,Vt,me,le){if(I===Mi){v===!0&&(xt(n.BLEND),v=!1);return}if(v===!1&&(Q(n.BLEND),v=!0),I!==of){if(I!==m||le!==S){if((f!==Gi||_!==Gi)&&(n.blendEquation(n.FUNC_ADD),f=Gi,_=Gi),le)switch(I){case Pa:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case La:n.blendFunc(n.ONE,n.ONE);break;case qc:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case $c:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",I);break}else switch(I){case Pa:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case La:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case qc:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case $c:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",I);break}y=null,x=null,T=null,E=null,A.set(0,0,0),P=0,m=I,S=le}return}tt=tt||it,j=j||ot,Mt=Mt||gt,(it!==f||tt!==_)&&(n.blendEquationSeparate($e[it],$e[tt]),f=it,_=tt),(ot!==y||gt!==x||j!==T||Mt!==E)&&(n.blendFuncSeparate(D[ot],D[gt],D[j],D[Mt]),y=ot,x=gt,T=j,E=Mt),(Vt.equals(A)===!1||me!==P)&&(n.blendColor(Vt.r,Vt.g,Vt.b,me),A.copy(Vt),P=me),m=I,S=!1}function Wt(I,it){I.side===Sn?xt(n.CULL_FACE):Q(n.CULL_FACE);let ot=I.side===tn;it&&(ot=!ot),Nt(ot),I.blending===Pa&&I.transparent===!1?xe(Mi):xe(I.blending,I.blendEquation,I.blendSrc,I.blendDst,I.blendEquationAlpha,I.blendSrcAlpha,I.blendDstAlpha,I.blendColor,I.blendAlpha,I.premultipliedAlpha),s.setFunc(I.depthFunc),s.setTest(I.depthTest),s.setMask(I.depthWrite),r.setMask(I.colorWrite);const gt=I.stencilWrite;o.setTest(gt),gt&&(o.setMask(I.stencilWriteMask),o.setFunc(I.stencilFunc,I.stencilRef,I.stencilFuncMask),o.setOp(I.stencilFail,I.stencilZFail,I.stencilZPass)),St(I.polygonOffset,I.polygonOffsetFactor,I.polygonOffsetUnits),I.alphaToCoverage===!0?Q(n.SAMPLE_ALPHA_TO_COVERAGE):xt(n.SAMPLE_ALPHA_TO_COVERAGE)}function Nt(I){M!==I&&(I?n.frontFace(n.CW):n.frontFace(n.CCW),M=I)}function bt(I){I!==rf?(Q(n.CULL_FACE),I!==C&&(I===Xc?n.cullFace(n.BACK):I===sf?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):xt(n.CULL_FACE),C=I}function ye(I){I!==U&&(k&&n.lineWidth(I),U=I)}function St(I,it,ot){I?(Q(n.POLYGON_OFFSET_FILL),(O!==it||B!==ot)&&(n.polygonOffset(it,ot),O=it,B=ot)):xt(n.POLYGON_OFFSET_FILL)}function Kt(I){I?Q(n.SCISSOR_TEST):xt(n.SCISSOR_TEST)}function Ge(I){I===void 0&&(I=n.TEXTURE0+W-1),at!==I&&(n.activeTexture(I),at=I)}function Ue(I,it,ot){ot===void 0&&(at===null?ot=n.TEXTURE0+W-1:ot=at);let gt=ht[ot];gt===void 0&&(gt={type:void 0,texture:void 0},ht[ot]=gt),(gt.type!==I||gt.texture!==it)&&(at!==ot&&(n.activeTexture(ot),at=ot),n.bindTexture(I,it||K[I]),gt.type=I,gt.texture=it)}function R(){const I=ht[at];I!==void 0&&I.type!==void 0&&(n.bindTexture(I.type,null),I.type=void 0,I.texture=void 0)}function b(){try{n.compressedTexImage2D(...arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function z(){try{n.compressedTexImage3D(...arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function $(){try{n.texSubImage2D(...arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function J(){try{n.texSubImage3D(...arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function X(){try{n.compressedTexSubImage2D(...arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function At(){try{n.compressedTexSubImage3D(...arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function rt(){try{n.texStorage2D(...arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function wt(){try{n.texStorage3D(...arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function Tt(){try{n.texImage2D(...arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function nt(){try{n.texImage3D(...arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function ft(I){Qt.equals(I)===!1&&(n.scissor(I.x,I.y,I.z,I.w),Qt.copy(I))}function Ut(I){pe.equals(I)===!1&&(n.viewport(I.x,I.y,I.z,I.w),pe.copy(I))}function Et(I,it){let ot=c.get(it);ot===void 0&&(ot=new WeakMap,c.set(it,ot));let gt=ot.get(I);gt===void 0&&(gt=n.getUniformBlockIndex(it,I.name),ot.set(I,gt))}function ut(I,it){const gt=c.get(it).get(I);l.get(it)!==gt&&(n.uniformBlockBinding(it,gt,I.__bindingPointIndex),l.set(it,gt))}function qt(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),s.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),h={},at=null,ht={},u={},d=new WeakMap,p=[],g=null,v=!1,m=null,f=null,y=null,x=null,_=null,T=null,E=null,A=new Dt(0,0,0),P=0,S=!1,M=null,C=null,U=null,O=null,B=null,Qt.set(0,0,n.canvas.width,n.canvas.height),pe.set(0,0,n.canvas.width,n.canvas.height),r.reset(),s.reset(),o.reset()}return{buffers:{color:r,depth:s,stencil:o},enable:Q,disable:xt,bindFramebuffer:Gt,drawBuffers:Rt,useProgram:te,setBlending:xe,setMaterial:Wt,setFlipSided:Nt,setCullFace:bt,setLineWidth:ye,setPolygonOffset:St,setScissorTest:Kt,activeTexture:Ge,bindTexture:Ue,unbindTexture:R,compressedTexImage2D:b,compressedTexImage3D:z,texImage2D:Tt,texImage3D:nt,updateUBOMapping:Et,uniformBlockBinding:ut,texStorage2D:rt,texStorage3D:wt,texSubImage2D:$,texSubImage3D:J,compressedTexSubImage2D:X,compressedTexSubImage3D:At,scissor:ft,viewport:Ut,reset:qt}}function zv(n,t,e,i,a,r,s){const o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Bt,h=new WeakMap;let u;const d=new WeakMap;let p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(R,b){return p?new OffscreenCanvas(R,b):Gs("canvas")}function v(R,b,z){let $=1;const J=Ue(R);if((J.width>z||J.height>z)&&($=z/Math.max(J.width,J.height)),$<1)if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap||typeof VideoFrame<"u"&&R instanceof VideoFrame){const X=Math.floor($*J.width),At=Math.floor($*J.height);u===void 0&&(u=g(X,At));const rt=b?g(X,At):u;return rt.width=X,rt.height=At,rt.getContext("2d").drawImage(R,0,0,X,At),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+J.width+"x"+J.height+") to ("+X+"x"+At+")."),rt}else return"data"in R&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+J.width+"x"+J.height+")."),R;return R}function m(R){return R.generateMipmaps}function f(R){n.generateMipmap(R)}function y(R){return R.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:R.isWebGL3DRenderTarget?n.TEXTURE_3D:R.isWebGLArrayRenderTarget||R.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function x(R,b,z,$,J=!1){if(R!==null){if(n[R]!==void 0)return n[R];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let X=b;if(b===n.RED&&(z===n.FLOAT&&(X=n.R32F),z===n.HALF_FLOAT&&(X=n.R16F),z===n.UNSIGNED_BYTE&&(X=n.R8)),b===n.RED_INTEGER&&(z===n.UNSIGNED_BYTE&&(X=n.R8UI),z===n.UNSIGNED_SHORT&&(X=n.R16UI),z===n.UNSIGNED_INT&&(X=n.R32UI),z===n.BYTE&&(X=n.R8I),z===n.SHORT&&(X=n.R16I),z===n.INT&&(X=n.R32I)),b===n.RG&&(z===n.FLOAT&&(X=n.RG32F),z===n.HALF_FLOAT&&(X=n.RG16F),z===n.UNSIGNED_BYTE&&(X=n.RG8)),b===n.RG_INTEGER&&(z===n.UNSIGNED_BYTE&&(X=n.RG8UI),z===n.UNSIGNED_SHORT&&(X=n.RG16UI),z===n.UNSIGNED_INT&&(X=n.RG32UI),z===n.BYTE&&(X=n.RG8I),z===n.SHORT&&(X=n.RG16I),z===n.INT&&(X=n.RG32I)),b===n.RGB_INTEGER&&(z===n.UNSIGNED_BYTE&&(X=n.RGB8UI),z===n.UNSIGNED_SHORT&&(X=n.RGB16UI),z===n.UNSIGNED_INT&&(X=n.RGB32UI),z===n.BYTE&&(X=n.RGB8I),z===n.SHORT&&(X=n.RGB16I),z===n.INT&&(X=n.RGB32I)),b===n.RGBA_INTEGER&&(z===n.UNSIGNED_BYTE&&(X=n.RGBA8UI),z===n.UNSIGNED_SHORT&&(X=n.RGBA16UI),z===n.UNSIGNED_INT&&(X=n.RGBA32UI),z===n.BYTE&&(X=n.RGBA8I),z===n.SHORT&&(X=n.RGBA16I),z===n.INT&&(X=n.RGBA32I)),b===n.RGB&&(z===n.UNSIGNED_INT_5_9_9_9_REV&&(X=n.RGB9_E5),z===n.UNSIGNED_INT_10F_11F_11F_REV&&(X=n.R11F_G11F_B10F)),b===n.RGBA){const At=J?zs:re.getTransfer($);z===n.FLOAT&&(X=n.RGBA32F),z===n.HALF_FLOAT&&(X=n.RGBA16F),z===n.UNSIGNED_BYTE&&(X=At===ue?n.SRGB8_ALPHA8:n.RGBA8),z===n.UNSIGNED_SHORT_4_4_4_4&&(X=n.RGBA4),z===n.UNSIGNED_SHORT_5_5_5_1&&(X=n.RGB5_A1)}return(X===n.R16F||X===n.R32F||X===n.RG16F||X===n.RG32F||X===n.RGBA16F||X===n.RGBA32F)&&t.get("EXT_color_buffer_float"),X}function _(R,b){let z;return R?b===null||b===ji||b===yr?z=n.DEPTH24_STENCIL8:b===Fn?z=n.DEPTH32F_STENCIL8:b===xr&&(z=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):b===null||b===ji||b===yr?z=n.DEPTH_COMPONENT24:b===Fn?z=n.DEPTH_COMPONENT32F:b===xr&&(z=n.DEPTH_COMPONENT16),z}function T(R,b){return m(R)===!0||R.isFramebufferTexture&&R.minFilter!==mn&&R.minFilter!==Nn?Math.log2(Math.max(b.width,b.height))+1:R.mipmaps!==void 0&&R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?b.mipmaps.length:1}function E(R){const b=R.target;b.removeEventListener("dispose",E),P(b),b.isVideoTexture&&h.delete(b)}function A(R){const b=R.target;b.removeEventListener("dispose",A),M(b)}function P(R){const b=i.get(R);if(b.__webglInit===void 0)return;const z=R.source,$=d.get(z);if($){const J=$[b.__cacheKey];J.usedTimes--,J.usedTimes===0&&S(R),Object.keys($).length===0&&d.delete(z)}i.remove(R)}function S(R){const b=i.get(R);n.deleteTexture(b.__webglTexture);const z=R.source,$=d.get(z);delete $[b.__cacheKey],s.memory.textures--}function M(R){const b=i.get(R);if(R.depthTexture&&(R.depthTexture.dispose(),i.remove(R.depthTexture)),R.isWebGLCubeRenderTarget)for(let $=0;$<6;$++){if(Array.isArray(b.__webglFramebuffer[$]))for(let J=0;J<b.__webglFramebuffer[$].length;J++)n.deleteFramebuffer(b.__webglFramebuffer[$][J]);else n.deleteFramebuffer(b.__webglFramebuffer[$]);b.__webglDepthbuffer&&n.deleteRenderbuffer(b.__webglDepthbuffer[$])}else{if(Array.isArray(b.__webglFramebuffer))for(let $=0;$<b.__webglFramebuffer.length;$++)n.deleteFramebuffer(b.__webglFramebuffer[$]);else n.deleteFramebuffer(b.__webglFramebuffer);if(b.__webglDepthbuffer&&n.deleteRenderbuffer(b.__webglDepthbuffer),b.__webglMultisampledFramebuffer&&n.deleteFramebuffer(b.__webglMultisampledFramebuffer),b.__webglColorRenderbuffer)for(let $=0;$<b.__webglColorRenderbuffer.length;$++)b.__webglColorRenderbuffer[$]&&n.deleteRenderbuffer(b.__webglColorRenderbuffer[$]);b.__webglDepthRenderbuffer&&n.deleteRenderbuffer(b.__webglDepthRenderbuffer)}const z=R.textures;for(let $=0,J=z.length;$<J;$++){const X=i.get(z[$]);X.__webglTexture&&(n.deleteTexture(X.__webglTexture),s.memory.textures--),i.remove(z[$])}i.remove(R)}let C=0;function U(){C=0}function O(){const R=C;return R>=a.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+R+" texture units while this GPU supports only "+a.maxTextures),C+=1,R}function B(R){const b=[];return b.push(R.wrapS),b.push(R.wrapT),b.push(R.wrapR||0),b.push(R.magFilter),b.push(R.minFilter),b.push(R.anisotropy),b.push(R.internalFormat),b.push(R.format),b.push(R.type),b.push(R.generateMipmaps),b.push(R.premultiplyAlpha),b.push(R.flipY),b.push(R.unpackAlignment),b.push(R.colorSpace),b.join()}function W(R,b){const z=i.get(R);if(R.isVideoTexture&&Kt(R),R.isRenderTargetTexture===!1&&R.isExternalTexture!==!0&&R.version>0&&z.__version!==R.version){const $=R.image;if($===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if($.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{K(z,R,b);return}}else R.isExternalTexture&&(z.__webglTexture=R.sourceTexture?R.sourceTexture:null);e.bindTexture(n.TEXTURE_2D,z.__webglTexture,n.TEXTURE0+b)}function k(R,b){const z=i.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&z.__version!==R.version){K(z,R,b);return}e.bindTexture(n.TEXTURE_2D_ARRAY,z.__webglTexture,n.TEXTURE0+b)}function Z(R,b){const z=i.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&z.__version!==R.version){K(z,R,b);return}e.bindTexture(n.TEXTURE_3D,z.__webglTexture,n.TEXTURE0+b)}function G(R,b){const z=i.get(R);if(R.version>0&&z.__version!==R.version){Q(z,R,b);return}e.bindTexture(n.TEXTURE_CUBE_MAP,z.__webglTexture,n.TEXTURE0+b)}const at={[xl]:n.REPEAT,[Wi]:n.CLAMP_TO_EDGE,[yl]:n.MIRRORED_REPEAT},ht={[mn]:n.NEAREST,[If]:n.NEAREST_MIPMAP_NEAREST,[Vr]:n.NEAREST_MIPMAP_LINEAR,[Nn]:n.LINEAR,[co]:n.LINEAR_MIPMAP_NEAREST,[xi]:n.LINEAR_MIPMAP_LINEAR},_t={[Of]:n.NEVER,[Vf]:n.ALWAYS,[kf]:n.LESS,[Ju]:n.LEQUAL,[zf]:n.EQUAL,[Hf]:n.GEQUAL,[Bf]:n.GREATER,[Gf]:n.NOTEQUAL};function zt(R,b){if(b.type===Fn&&t.has("OES_texture_float_linear")===!1&&(b.magFilter===Nn||b.magFilter===co||b.magFilter===Vr||b.magFilter===xi||b.minFilter===Nn||b.minFilter===co||b.minFilter===Vr||b.minFilter===xi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(R,n.TEXTURE_WRAP_S,at[b.wrapS]),n.texParameteri(R,n.TEXTURE_WRAP_T,at[b.wrapT]),(R===n.TEXTURE_3D||R===n.TEXTURE_2D_ARRAY)&&n.texParameteri(R,n.TEXTURE_WRAP_R,at[b.wrapR]),n.texParameteri(R,n.TEXTURE_MAG_FILTER,ht[b.magFilter]),n.texParameteri(R,n.TEXTURE_MIN_FILTER,ht[b.minFilter]),b.compareFunction&&(n.texParameteri(R,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(R,n.TEXTURE_COMPARE_FUNC,_t[b.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(b.magFilter===mn||b.minFilter!==Vr&&b.minFilter!==xi||b.type===Fn&&t.has("OES_texture_float_linear")===!1)return;if(b.anisotropy>1||i.get(b).__currentAnisotropy){const z=t.get("EXT_texture_filter_anisotropic");n.texParameterf(R,z.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,a.getMaxAnisotropy())),i.get(b).__currentAnisotropy=b.anisotropy}}}function Qt(R,b){let z=!1;R.__webglInit===void 0&&(R.__webglInit=!0,b.addEventListener("dispose",E));const $=b.source;let J=d.get($);J===void 0&&(J={},d.set($,J));const X=B(b);if(X!==R.__cacheKey){J[X]===void 0&&(J[X]={texture:n.createTexture(),usedTimes:0},s.memory.textures++,z=!0),J[X].usedTimes++;const At=J[R.__cacheKey];At!==void 0&&(J[R.__cacheKey].usedTimes--,At.usedTimes===0&&S(b)),R.__cacheKey=X,R.__webglTexture=J[X].texture}return z}function pe(R,b,z){return Math.floor(Math.floor(R/z)/b)}function ie(R,b,z,$){const X=R.updateRanges;if(X.length===0)e.texSubImage2D(n.TEXTURE_2D,0,0,0,b.width,b.height,z,$,b.data);else{X.sort((nt,ft)=>nt.start-ft.start);let At=0;for(let nt=1;nt<X.length;nt++){const ft=X[At],Ut=X[nt],Et=ft.start+ft.count,ut=pe(Ut.start,b.width,4),qt=pe(ft.start,b.width,4);Ut.start<=Et+1&&ut===qt&&pe(Ut.start+Ut.count-1,b.width,4)===ut?ft.count=Math.max(ft.count,Ut.start+Ut.count-ft.start):(++At,X[At]=Ut)}X.length=At+1;const rt=n.getParameter(n.UNPACK_ROW_LENGTH),wt=n.getParameter(n.UNPACK_SKIP_PIXELS),Tt=n.getParameter(n.UNPACK_SKIP_ROWS);n.pixelStorei(n.UNPACK_ROW_LENGTH,b.width);for(let nt=0,ft=X.length;nt<ft;nt++){const Ut=X[nt],Et=Math.floor(Ut.start/4),ut=Math.ceil(Ut.count/4),qt=Et%b.width,I=Math.floor(Et/b.width),it=ut,ot=1;n.pixelStorei(n.UNPACK_SKIP_PIXELS,qt),n.pixelStorei(n.UNPACK_SKIP_ROWS,I),e.texSubImage2D(n.TEXTURE_2D,0,qt,I,it,ot,z,$,b.data)}R.clearUpdateRanges(),n.pixelStorei(n.UNPACK_ROW_LENGTH,rt),n.pixelStorei(n.UNPACK_SKIP_PIXELS,wt),n.pixelStorei(n.UNPACK_SKIP_ROWS,Tt)}}function K(R,b,z){let $=n.TEXTURE_2D;(b.isDataArrayTexture||b.isCompressedArrayTexture)&&($=n.TEXTURE_2D_ARRAY),b.isData3DTexture&&($=n.TEXTURE_3D);const J=Qt(R,b),X=b.source;e.bindTexture($,R.__webglTexture,n.TEXTURE0+z);const At=i.get(X);if(X.version!==At.__version||J===!0){e.activeTexture(n.TEXTURE0+z);const rt=re.getPrimaries(re.workingColorSpace),wt=b.colorSpace===vi?null:re.getPrimaries(b.colorSpace),Tt=b.colorSpace===vi||rt===wt?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,b.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,b.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Tt);let nt=v(b.image,!1,a.maxTextureSize);nt=Ge(b,nt);const ft=r.convert(b.format,b.colorSpace),Ut=r.convert(b.type);let Et=x(b.internalFormat,ft,Ut,b.colorSpace,b.isVideoTexture);zt($,b);let ut;const qt=b.mipmaps,I=b.isVideoTexture!==!0,it=At.__version===void 0||J===!0,ot=X.dataReady,gt=T(b,nt);if(b.isDepthTexture)Et=_(b.format===br,b.type),it&&(I?e.texStorage2D(n.TEXTURE_2D,1,Et,nt.width,nt.height):e.texImage2D(n.TEXTURE_2D,0,Et,nt.width,nt.height,0,ft,Ut,null));else if(b.isDataTexture)if(qt.length>0){I&&it&&e.texStorage2D(n.TEXTURE_2D,gt,Et,qt[0].width,qt[0].height);for(let tt=0,j=qt.length;tt<j;tt++)ut=qt[tt],I?ot&&e.texSubImage2D(n.TEXTURE_2D,tt,0,0,ut.width,ut.height,ft,Ut,ut.data):e.texImage2D(n.TEXTURE_2D,tt,Et,ut.width,ut.height,0,ft,Ut,ut.data);b.generateMipmaps=!1}else I?(it&&e.texStorage2D(n.TEXTURE_2D,gt,Et,nt.width,nt.height),ot&&ie(b,nt,ft,Ut)):e.texImage2D(n.TEXTURE_2D,0,Et,nt.width,nt.height,0,ft,Ut,nt.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){I&&it&&e.texStorage3D(n.TEXTURE_2D_ARRAY,gt,Et,qt[0].width,qt[0].height,nt.depth);for(let tt=0,j=qt.length;tt<j;tt++)if(ut=qt[tt],b.format!==Cn)if(ft!==null)if(I){if(ot)if(b.layerUpdates.size>0){const Mt=Ch(ut.width,ut.height,b.format,b.type);for(const Vt of b.layerUpdates){const me=ut.data.subarray(Vt*Mt/ut.data.BYTES_PER_ELEMENT,(Vt+1)*Mt/ut.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,tt,0,0,Vt,ut.width,ut.height,1,ft,me)}b.clearLayerUpdates()}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,tt,0,0,0,ut.width,ut.height,nt.depth,ft,ut.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,tt,Et,ut.width,ut.height,nt.depth,0,ut.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else I?ot&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,tt,0,0,0,ut.width,ut.height,nt.depth,ft,Ut,ut.data):e.texImage3D(n.TEXTURE_2D_ARRAY,tt,Et,ut.width,ut.height,nt.depth,0,ft,Ut,ut.data)}else{I&&it&&e.texStorage2D(n.TEXTURE_2D,gt,Et,qt[0].width,qt[0].height);for(let tt=0,j=qt.length;tt<j;tt++)ut=qt[tt],b.format!==Cn?ft!==null?I?ot&&e.compressedTexSubImage2D(n.TEXTURE_2D,tt,0,0,ut.width,ut.height,ft,ut.data):e.compressedTexImage2D(n.TEXTURE_2D,tt,Et,ut.width,ut.height,0,ut.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):I?ot&&e.texSubImage2D(n.TEXTURE_2D,tt,0,0,ut.width,ut.height,ft,Ut,ut.data):e.texImage2D(n.TEXTURE_2D,tt,Et,ut.width,ut.height,0,ft,Ut,ut.data)}else if(b.isDataArrayTexture)if(I){if(it&&e.texStorage3D(n.TEXTURE_2D_ARRAY,gt,Et,nt.width,nt.height,nt.depth),ot)if(b.layerUpdates.size>0){const tt=Ch(nt.width,nt.height,b.format,b.type);for(const j of b.layerUpdates){const Mt=nt.data.subarray(j*tt/nt.data.BYTES_PER_ELEMENT,(j+1)*tt/nt.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,j,nt.width,nt.height,1,ft,Ut,Mt)}b.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,nt.width,nt.height,nt.depth,ft,Ut,nt.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,Et,nt.width,nt.height,nt.depth,0,ft,Ut,nt.data);else if(b.isData3DTexture)I?(it&&e.texStorage3D(n.TEXTURE_3D,gt,Et,nt.width,nt.height,nt.depth),ot&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,nt.width,nt.height,nt.depth,ft,Ut,nt.data)):e.texImage3D(n.TEXTURE_3D,0,Et,nt.width,nt.height,nt.depth,0,ft,Ut,nt.data);else if(b.isFramebufferTexture){if(it)if(I)e.texStorage2D(n.TEXTURE_2D,gt,Et,nt.width,nt.height);else{let tt=nt.width,j=nt.height;for(let Mt=0;Mt<gt;Mt++)e.texImage2D(n.TEXTURE_2D,Mt,Et,tt,j,0,ft,Ut,null),tt>>=1,j>>=1}}else if(qt.length>0){if(I&&it){const tt=Ue(qt[0]);e.texStorage2D(n.TEXTURE_2D,gt,Et,tt.width,tt.height)}for(let tt=0,j=qt.length;tt<j;tt++)ut=qt[tt],I?ot&&e.texSubImage2D(n.TEXTURE_2D,tt,0,0,ft,Ut,ut):e.texImage2D(n.TEXTURE_2D,tt,Et,ft,Ut,ut);b.generateMipmaps=!1}else if(I){if(it){const tt=Ue(nt);e.texStorage2D(n.TEXTURE_2D,gt,Et,tt.width,tt.height)}ot&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,ft,Ut,nt)}else e.texImage2D(n.TEXTURE_2D,0,Et,ft,Ut,nt);m(b)&&f($),At.__version=X.version,b.onUpdate&&b.onUpdate(b)}R.__version=b.version}function Q(R,b,z){if(b.image.length!==6)return;const $=Qt(R,b),J=b.source;e.bindTexture(n.TEXTURE_CUBE_MAP,R.__webglTexture,n.TEXTURE0+z);const X=i.get(J);if(J.version!==X.__version||$===!0){e.activeTexture(n.TEXTURE0+z);const At=re.getPrimaries(re.workingColorSpace),rt=b.colorSpace===vi?null:re.getPrimaries(b.colorSpace),wt=b.colorSpace===vi||At===rt?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,b.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,b.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,wt);const Tt=b.isCompressedTexture||b.image[0].isCompressedTexture,nt=b.image[0]&&b.image[0].isDataTexture,ft=[];for(let j=0;j<6;j++)!Tt&&!nt?ft[j]=v(b.image[j],!0,a.maxCubemapSize):ft[j]=nt?b.image[j].image:b.image[j],ft[j]=Ge(b,ft[j]);const Ut=ft[0],Et=r.convert(b.format,b.colorSpace),ut=r.convert(b.type),qt=x(b.internalFormat,Et,ut,b.colorSpace),I=b.isVideoTexture!==!0,it=X.__version===void 0||$===!0,ot=J.dataReady;let gt=T(b,Ut);zt(n.TEXTURE_CUBE_MAP,b);let tt;if(Tt){I&&it&&e.texStorage2D(n.TEXTURE_CUBE_MAP,gt,qt,Ut.width,Ut.height);for(let j=0;j<6;j++){tt=ft[j].mipmaps;for(let Mt=0;Mt<tt.length;Mt++){const Vt=tt[Mt];b.format!==Cn?Et!==null?I?ot&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+j,Mt,0,0,Vt.width,Vt.height,Et,Vt.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+j,Mt,qt,Vt.width,Vt.height,0,Vt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):I?ot&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+j,Mt,0,0,Vt.width,Vt.height,Et,ut,Vt.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+j,Mt,qt,Vt.width,Vt.height,0,Et,ut,Vt.data)}}}else{if(tt=b.mipmaps,I&&it){tt.length>0&&gt++;const j=Ue(ft[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,gt,qt,j.width,j.height)}for(let j=0;j<6;j++)if(nt){I?ot&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,0,0,ft[j].width,ft[j].height,Et,ut,ft[j].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,qt,ft[j].width,ft[j].height,0,Et,ut,ft[j].data);for(let Mt=0;Mt<tt.length;Mt++){const me=tt[Mt].image[j].image;I?ot&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+j,Mt+1,0,0,me.width,me.height,Et,ut,me.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+j,Mt+1,qt,me.width,me.height,0,Et,ut,me.data)}}else{I?ot&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,0,0,Et,ut,ft[j]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,qt,Et,ut,ft[j]);for(let Mt=0;Mt<tt.length;Mt++){const Vt=tt[Mt];I?ot&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+j,Mt+1,0,0,Et,ut,Vt.image[j]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+j,Mt+1,qt,Et,ut,Vt.image[j])}}}m(b)&&f(n.TEXTURE_CUBE_MAP),X.__version=J.version,b.onUpdate&&b.onUpdate(b)}R.__version=b.version}function xt(R,b,z,$,J,X){const At=r.convert(z.format,z.colorSpace),rt=r.convert(z.type),wt=x(z.internalFormat,At,rt,z.colorSpace),Tt=i.get(b),nt=i.get(z);if(nt.__renderTarget=b,!Tt.__hasExternalTextures){const ft=Math.max(1,b.width>>X),Ut=Math.max(1,b.height>>X);J===n.TEXTURE_3D||J===n.TEXTURE_2D_ARRAY?e.texImage3D(J,X,wt,ft,Ut,b.depth,0,At,rt,null):e.texImage2D(J,X,wt,ft,Ut,0,At,rt,null)}e.bindFramebuffer(n.FRAMEBUFFER,R),St(b)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,$,J,nt.__webglTexture,0,ye(b)):(J===n.TEXTURE_2D||J>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&J<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,$,J,nt.__webglTexture,X),e.bindFramebuffer(n.FRAMEBUFFER,null)}function Gt(R,b,z){if(n.bindRenderbuffer(n.RENDERBUFFER,R),b.depthBuffer){const $=b.depthTexture,J=$&&$.isDepthTexture?$.type:null,X=_(b.stencilBuffer,J),At=b.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,rt=ye(b);St(b)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,rt,X,b.width,b.height):z?n.renderbufferStorageMultisample(n.RENDERBUFFER,rt,X,b.width,b.height):n.renderbufferStorage(n.RENDERBUFFER,X,b.width,b.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,At,n.RENDERBUFFER,R)}else{const $=b.textures;for(let J=0;J<$.length;J++){const X=$[J],At=r.convert(X.format,X.colorSpace),rt=r.convert(X.type),wt=x(X.internalFormat,At,rt,X.colorSpace),Tt=ye(b);z&&St(b)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,Tt,wt,b.width,b.height):St(b)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Tt,wt,b.width,b.height):n.renderbufferStorage(n.RENDERBUFFER,wt,b.width,b.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Rt(R,b){if(b&&b.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(n.FRAMEBUFFER,R),!(b.depthTexture&&b.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const $=i.get(b.depthTexture);$.__renderTarget=b,(!$.__webglTexture||b.depthTexture.image.width!==b.width||b.depthTexture.image.height!==b.height)&&(b.depthTexture.image.width=b.width,b.depthTexture.image.height=b.height,b.depthTexture.needsUpdate=!0),W(b.depthTexture,0);const J=$.__webglTexture,X=ye(b);if(b.depthTexture.format===Mr)St(b)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,J,0,X):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,J,0);else if(b.depthTexture.format===br)St(b)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,J,0,X):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,J,0);else throw new Error("Unknown depthTexture format")}function te(R){const b=i.get(R),z=R.isWebGLCubeRenderTarget===!0;if(b.__boundDepthTexture!==R.depthTexture){const $=R.depthTexture;if(b.__depthDisposeCallback&&b.__depthDisposeCallback(),$){const J=()=>{delete b.__boundDepthTexture,delete b.__depthDisposeCallback,$.removeEventListener("dispose",J)};$.addEventListener("dispose",J),b.__depthDisposeCallback=J}b.__boundDepthTexture=$}if(R.depthTexture&&!b.__autoAllocateDepthBuffer){if(z)throw new Error("target.depthTexture not supported in Cube render targets");const $=R.texture.mipmaps;$&&$.length>0?Rt(b.__webglFramebuffer[0],R):Rt(b.__webglFramebuffer,R)}else if(z){b.__webglDepthbuffer=[];for(let $=0;$<6;$++)if(e.bindFramebuffer(n.FRAMEBUFFER,b.__webglFramebuffer[$]),b.__webglDepthbuffer[$]===void 0)b.__webglDepthbuffer[$]=n.createRenderbuffer(),Gt(b.__webglDepthbuffer[$],R,!1);else{const J=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,X=b.__webglDepthbuffer[$];n.bindRenderbuffer(n.RENDERBUFFER,X),n.framebufferRenderbuffer(n.FRAMEBUFFER,J,n.RENDERBUFFER,X)}}else{const $=R.texture.mipmaps;if($&&$.length>0?e.bindFramebuffer(n.FRAMEBUFFER,b.__webglFramebuffer[0]):e.bindFramebuffer(n.FRAMEBUFFER,b.__webglFramebuffer),b.__webglDepthbuffer===void 0)b.__webglDepthbuffer=n.createRenderbuffer(),Gt(b.__webglDepthbuffer,R,!1);else{const J=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,X=b.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,X),n.framebufferRenderbuffer(n.FRAMEBUFFER,J,n.RENDERBUFFER,X)}}e.bindFramebuffer(n.FRAMEBUFFER,null)}function $e(R,b,z){const $=i.get(R);b!==void 0&&xt($.__webglFramebuffer,R,R.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),z!==void 0&&te(R)}function D(R){const b=R.texture,z=i.get(R),$=i.get(b);R.addEventListener("dispose",A);const J=R.textures,X=R.isWebGLCubeRenderTarget===!0,At=J.length>1;if(At||($.__webglTexture===void 0&&($.__webglTexture=n.createTexture()),$.__version=b.version,s.memory.textures++),X){z.__webglFramebuffer=[];for(let rt=0;rt<6;rt++)if(b.mipmaps&&b.mipmaps.length>0){z.__webglFramebuffer[rt]=[];for(let wt=0;wt<b.mipmaps.length;wt++)z.__webglFramebuffer[rt][wt]=n.createFramebuffer()}else z.__webglFramebuffer[rt]=n.createFramebuffer()}else{if(b.mipmaps&&b.mipmaps.length>0){z.__webglFramebuffer=[];for(let rt=0;rt<b.mipmaps.length;rt++)z.__webglFramebuffer[rt]=n.createFramebuffer()}else z.__webglFramebuffer=n.createFramebuffer();if(At)for(let rt=0,wt=J.length;rt<wt;rt++){const Tt=i.get(J[rt]);Tt.__webglTexture===void 0&&(Tt.__webglTexture=n.createTexture(),s.memory.textures++)}if(R.samples>0&&St(R)===!1){z.__webglMultisampledFramebuffer=n.createFramebuffer(),z.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,z.__webglMultisampledFramebuffer);for(let rt=0;rt<J.length;rt++){const wt=J[rt];z.__webglColorRenderbuffer[rt]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,z.__webglColorRenderbuffer[rt]);const Tt=r.convert(wt.format,wt.colorSpace),nt=r.convert(wt.type),ft=x(wt.internalFormat,Tt,nt,wt.colorSpace,R.isXRRenderTarget===!0),Ut=ye(R);n.renderbufferStorageMultisample(n.RENDERBUFFER,Ut,ft,R.width,R.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+rt,n.RENDERBUFFER,z.__webglColorRenderbuffer[rt])}n.bindRenderbuffer(n.RENDERBUFFER,null),R.depthBuffer&&(z.__webglDepthRenderbuffer=n.createRenderbuffer(),Gt(z.__webglDepthRenderbuffer,R,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(X){e.bindTexture(n.TEXTURE_CUBE_MAP,$.__webglTexture),zt(n.TEXTURE_CUBE_MAP,b);for(let rt=0;rt<6;rt++)if(b.mipmaps&&b.mipmaps.length>0)for(let wt=0;wt<b.mipmaps.length;wt++)xt(z.__webglFramebuffer[rt][wt],R,b,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+rt,wt);else xt(z.__webglFramebuffer[rt],R,b,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+rt,0);m(b)&&f(n.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(At){for(let rt=0,wt=J.length;rt<wt;rt++){const Tt=J[rt],nt=i.get(Tt);let ft=n.TEXTURE_2D;(R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(ft=R.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(ft,nt.__webglTexture),zt(ft,Tt),xt(z.__webglFramebuffer,R,Tt,n.COLOR_ATTACHMENT0+rt,ft,0),m(Tt)&&f(ft)}e.unbindTexture()}else{let rt=n.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(rt=R.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(rt,$.__webglTexture),zt(rt,b),b.mipmaps&&b.mipmaps.length>0)for(let wt=0;wt<b.mipmaps.length;wt++)xt(z.__webglFramebuffer[wt],R,b,n.COLOR_ATTACHMENT0,rt,wt);else xt(z.__webglFramebuffer,R,b,n.COLOR_ATTACHMENT0,rt,0);m(b)&&f(rt),e.unbindTexture()}R.depthBuffer&&te(R)}function xe(R){const b=R.textures;for(let z=0,$=b.length;z<$;z++){const J=b[z];if(m(J)){const X=y(R),At=i.get(J).__webglTexture;e.bindTexture(X,At),f(X),e.unbindTexture()}}}const Wt=[],Nt=[];function bt(R){if(R.samples>0){if(St(R)===!1){const b=R.textures,z=R.width,$=R.height;let J=n.COLOR_BUFFER_BIT;const X=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,At=i.get(R),rt=b.length>1;if(rt)for(let Tt=0;Tt<b.length;Tt++)e.bindFramebuffer(n.FRAMEBUFFER,At.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Tt,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,At.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Tt,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,At.__webglMultisampledFramebuffer);const wt=R.texture.mipmaps;wt&&wt.length>0?e.bindFramebuffer(n.DRAW_FRAMEBUFFER,At.__webglFramebuffer[0]):e.bindFramebuffer(n.DRAW_FRAMEBUFFER,At.__webglFramebuffer);for(let Tt=0;Tt<b.length;Tt++){if(R.resolveDepthBuffer&&(R.depthBuffer&&(J|=n.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&(J|=n.STENCIL_BUFFER_BIT)),rt){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,At.__webglColorRenderbuffer[Tt]);const nt=i.get(b[Tt]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,nt,0)}n.blitFramebuffer(0,0,z,$,0,0,z,$,J,n.NEAREST),l===!0&&(Wt.length=0,Nt.length=0,Wt.push(n.COLOR_ATTACHMENT0+Tt),R.depthBuffer&&R.resolveDepthBuffer===!1&&(Wt.push(X),Nt.push(X),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,Nt)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,Wt))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),rt)for(let Tt=0;Tt<b.length;Tt++){e.bindFramebuffer(n.FRAMEBUFFER,At.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Tt,n.RENDERBUFFER,At.__webglColorRenderbuffer[Tt]);const nt=i.get(b[Tt]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,At.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Tt,n.TEXTURE_2D,nt,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,At.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.resolveDepthBuffer===!1&&l){const b=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[b])}}}function ye(R){return Math.min(a.maxSamples,R.samples)}function St(R){const b=i.get(R);return R.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function Kt(R){const b=s.render.frame;h.get(R)!==b&&(h.set(R,b),R.update())}function Ge(R,b){const z=R.colorSpace,$=R.format,J=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||z!==ka&&z!==vi&&(re.getTransfer(z)===ue?($!==Cn||J!==zn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",z)),b}function Ue(R){return typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement?(c.width=R.naturalWidth||R.width,c.height=R.naturalHeight||R.height):typeof VideoFrame<"u"&&R instanceof VideoFrame?(c.width=R.displayWidth,c.height=R.displayHeight):(c.width=R.width,c.height=R.height),c}this.allocateTextureUnit=O,this.resetTextureUnits=U,this.setTexture2D=W,this.setTexture2DArray=k,this.setTexture3D=Z,this.setTextureCube=G,this.rebindTextures=$e,this.setupRenderTarget=D,this.updateRenderTargetMipmap=xe,this.updateMultisampleRenderTarget=bt,this.setupDepthRenderbuffer=te,this.setupFrameBufferTexture=xt,this.useMultisampledRTT=St}function Bv(n,t){function e(i,a=vi){let r;const s=re.getTransfer(a);if(i===zn)return n.UNSIGNED_BYTE;if(i===mc)return n.UNSIGNED_SHORT_4_4_4_4;if(i===gc)return n.UNSIGNED_SHORT_5_5_5_1;if(i===$u)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Ku)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===Xu)return n.BYTE;if(i===qu)return n.SHORT;if(i===xr)return n.UNSIGNED_SHORT;if(i===pc)return n.INT;if(i===ji)return n.UNSIGNED_INT;if(i===Fn)return n.FLOAT;if(i===Ur)return n.HALF_FLOAT;if(i===ju)return n.ALPHA;if(i===Yu)return n.RGB;if(i===Cn)return n.RGBA;if(i===Mr)return n.DEPTH_COMPONENT;if(i===br)return n.DEPTH_STENCIL;if(i===_c)return n.RED;if(i===vc)return n.RED_INTEGER;if(i===Zu)return n.RG;if(i===xc)return n.RG_INTEGER;if(i===yc)return n.RGBA_INTEGER;if(i===Ds||i===Is||i===Us||i===Ns)if(s===ue)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===Ds)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Is)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Us)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Ns)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===Ds)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Is)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Us)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Ns)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Ml||i===bl||i===Sl||i===wl)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===Ml)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===bl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Sl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===wl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Tl||i===El||i===Al)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===Tl||i===El)return s===ue?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===Al)return s===ue?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===Rl||i===Cl||i===Pl||i===Ll||i===Dl||i===Il||i===Ul||i===Nl||i===Fl||i===Ol||i===kl||i===zl||i===Bl||i===Gl)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===Rl)return s===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Cl)return s===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Pl)return s===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Ll)return s===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Dl)return s===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Il)return s===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Ul)return s===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Nl)return s===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Fl)return s===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Ol)return s===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===kl)return s===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===zl)return s===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Bl)return s===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Gl)return s===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Hl||i===Vl||i===Wl)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===Hl)return s===ue?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Vl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Wl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Xl||i===ql||i===$l||i===Kl)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===Xl)return r.COMPRESSED_RED_RGTC1_EXT;if(i===ql)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===$l)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Kl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===yr?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}const Gv=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Hv=`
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

}`;class Vv{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){const i=new dd(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,i=new ii({vertexShader:Gv,fragmentShader:Hv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new vt(new Ji(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class Wv extends qa{constructor(t,e){super();const i=this;let a=null,r=1,s=null,o="local-floor",l=1,c=null,h=null,u=null,d=null,p=null,g=null;const v=typeof XRWebGLBinding<"u",m=new Vv,f={},y=e.getContextAttributes();let x=null,_=null;const T=[],E=[],A=new Bt;let P=null;const S=new fn;S.viewport=new Ie;const M=new fn;M.viewport=new Ie;const C=[S,M],U=new hm;let O=null,B=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(K){let Q=T[K];return Q===void 0&&(Q=new Lo,T[K]=Q),Q.getTargetRaySpace()},this.getControllerGrip=function(K){let Q=T[K];return Q===void 0&&(Q=new Lo,T[K]=Q),Q.getGripSpace()},this.getHand=function(K){let Q=T[K];return Q===void 0&&(Q=new Lo,T[K]=Q),Q.getHandSpace()};function W(K){const Q=E.indexOf(K.inputSource);if(Q===-1)return;const xt=T[Q];xt!==void 0&&(xt.update(K.inputSource,K.frame,c||s),xt.dispatchEvent({type:K.type,data:K.inputSource}))}function k(){a.removeEventListener("select",W),a.removeEventListener("selectstart",W),a.removeEventListener("selectend",W),a.removeEventListener("squeeze",W),a.removeEventListener("squeezestart",W),a.removeEventListener("squeezeend",W),a.removeEventListener("end",k),a.removeEventListener("inputsourceschange",Z);for(let K=0;K<T.length;K++){const Q=E[K];Q!==null&&(E[K]=null,T[K].disconnect(Q))}O=null,B=null,m.reset();for(const K in f)delete f[K];t.setRenderTarget(x),p=null,d=null,u=null,a=null,_=null,ie.stop(),i.isPresenting=!1,t.setPixelRatio(P),t.setSize(A.width,A.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(K){r=K,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(K){o=K,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||s},this.setReferenceSpace=function(K){c=K},this.getBaseLayer=function(){return d!==null?d:p},this.getBinding=function(){return u===null&&v&&(u=new XRWebGLBinding(a,e)),u},this.getFrame=function(){return g},this.getSession=function(){return a},this.setSession=async function(K){if(a=K,a!==null){if(x=t.getRenderTarget(),a.addEventListener("select",W),a.addEventListener("selectstart",W),a.addEventListener("selectend",W),a.addEventListener("squeeze",W),a.addEventListener("squeezestart",W),a.addEventListener("squeezeend",W),a.addEventListener("end",k),a.addEventListener("inputsourceschange",Z),y.xrCompatible!==!0&&await e.makeXRCompatible(),P=t.getPixelRatio(),t.getSize(A),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let xt=null,Gt=null,Rt=null;y.depth&&(Rt=y.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,xt=y.stencil?br:Mr,Gt=y.stencil?yr:ji);const te={colorFormat:e.RGBA8,depthFormat:Rt,scaleFactor:r};u=this.getBinding(),d=u.createProjectionLayer(te),a.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),_=new Ei(d.textureWidth,d.textureHeight,{format:Cn,type:zn,depthTexture:new ud(d.textureWidth,d.textureHeight,Gt,void 0,void 0,void 0,void 0,void 0,void 0,xt),stencilBuffer:y.stencil,colorSpace:t.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}else{const xt={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(a,e,xt),a.updateRenderState({baseLayer:p}),t.setPixelRatio(1),t.setSize(p.framebufferWidth,p.framebufferHeight,!1),_=new Ei(p.framebufferWidth,p.framebufferHeight,{format:Cn,type:zn,colorSpace:t.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(l),c=null,s=await a.requestReferenceSpace(o),ie.setContext(a),ie.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(a!==null)return a.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function Z(K){for(let Q=0;Q<K.removed.length;Q++){const xt=K.removed[Q],Gt=E.indexOf(xt);Gt>=0&&(E[Gt]=null,T[Gt].disconnect(xt))}for(let Q=0;Q<K.added.length;Q++){const xt=K.added[Q];let Gt=E.indexOf(xt);if(Gt===-1){for(let te=0;te<T.length;te++)if(te>=E.length){E.push(xt),Gt=te;break}else if(E[te]===null){E[te]=xt,Gt=te;break}if(Gt===-1)break}const Rt=T[Gt];Rt&&Rt.connect(xt)}}const G=new L,at=new L;function ht(K,Q,xt){G.setFromMatrixPosition(Q.matrixWorld),at.setFromMatrixPosition(xt.matrixWorld);const Gt=G.distanceTo(at),Rt=Q.projectionMatrix.elements,te=xt.projectionMatrix.elements,$e=Rt[14]/(Rt[10]-1),D=Rt[14]/(Rt[10]+1),xe=(Rt[9]+1)/Rt[5],Wt=(Rt[9]-1)/Rt[5],Nt=(Rt[8]-1)/Rt[0],bt=(te[8]+1)/te[0],ye=$e*Nt,St=$e*bt,Kt=Gt/(-Nt+bt),Ge=Kt*-Nt;if(Q.matrixWorld.decompose(K.position,K.quaternion,K.scale),K.translateX(Ge),K.translateZ(Kt),K.matrixWorld.compose(K.position,K.quaternion,K.scale),K.matrixWorldInverse.copy(K.matrixWorld).invert(),Rt[10]===-1)K.projectionMatrix.copy(Q.projectionMatrix),K.projectionMatrixInverse.copy(Q.projectionMatrixInverse);else{const Ue=$e+Kt,R=D+Kt,b=ye-Ge,z=St+(Gt-Ge),$=xe*D/R*Ue,J=Wt*D/R*Ue;K.projectionMatrix.makePerspective(b,z,$,J,Ue,R),K.projectionMatrixInverse.copy(K.projectionMatrix).invert()}}function _t(K,Q){Q===null?K.matrixWorld.copy(K.matrix):K.matrixWorld.multiplyMatrices(Q.matrixWorld,K.matrix),K.matrixWorldInverse.copy(K.matrixWorld).invert()}this.updateCamera=function(K){if(a===null)return;let Q=K.near,xt=K.far;m.texture!==null&&(m.depthNear>0&&(Q=m.depthNear),m.depthFar>0&&(xt=m.depthFar)),U.near=M.near=S.near=Q,U.far=M.far=S.far=xt,(O!==U.near||B!==U.far)&&(a.updateRenderState({depthNear:U.near,depthFar:U.far}),O=U.near,B=U.far),U.layers.mask=K.layers.mask|6,S.layers.mask=U.layers.mask&3,M.layers.mask=U.layers.mask&5;const Gt=K.parent,Rt=U.cameras;_t(U,Gt);for(let te=0;te<Rt.length;te++)_t(Rt[te],Gt);Rt.length===2?ht(U,S,M):U.projectionMatrix.copy(S.projectionMatrix),zt(K,U,Gt)};function zt(K,Q,xt){xt===null?K.matrix.copy(Q.matrixWorld):(K.matrix.copy(xt.matrixWorld),K.matrix.invert(),K.matrix.multiply(Q.matrixWorld)),K.matrix.decompose(K.position,K.quaternion,K.scale),K.updateMatrixWorld(!0),K.projectionMatrix.copy(Q.projectionMatrix),K.projectionMatrixInverse.copy(Q.projectionMatrixInverse),K.isPerspectiveCamera&&(K.fov=Sr*2*Math.atan(1/K.projectionMatrix.elements[5]),K.zoom=1)}this.getCamera=function(){return U},this.getFoveation=function(){if(!(d===null&&p===null))return l},this.setFoveation=function(K){l=K,d!==null&&(d.fixedFoveation=K),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=K)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(U)},this.getCameraTexture=function(K){return f[K]};let Qt=null;function pe(K,Q){if(h=Q.getViewerPose(c||s),g=Q,h!==null){const xt=h.views;p!==null&&(t.setRenderTargetFramebuffer(_,p.framebuffer),t.setRenderTarget(_));let Gt=!1;xt.length!==U.cameras.length&&(U.cameras.length=0,Gt=!0);for(let D=0;D<xt.length;D++){const xe=xt[D];let Wt=null;if(p!==null)Wt=p.getViewport(xe);else{const bt=u.getViewSubImage(d,xe);Wt=bt.viewport,D===0&&(t.setRenderTargetTextures(_,bt.colorTexture,bt.depthStencilTexture),t.setRenderTarget(_))}let Nt=C[D];Nt===void 0&&(Nt=new fn,Nt.layers.enable(D),Nt.viewport=new Ie,C[D]=Nt),Nt.matrix.fromArray(xe.transform.matrix),Nt.matrix.decompose(Nt.position,Nt.quaternion,Nt.scale),Nt.projectionMatrix.fromArray(xe.projectionMatrix),Nt.projectionMatrixInverse.copy(Nt.projectionMatrix).invert(),Nt.viewport.set(Wt.x,Wt.y,Wt.width,Wt.height),D===0&&(U.matrix.copy(Nt.matrix),U.matrix.decompose(U.position,U.quaternion,U.scale)),Gt===!0&&U.cameras.push(Nt)}const Rt=a.enabledFeatures;if(Rt&&Rt.includes("depth-sensing")&&a.depthUsage=="gpu-optimized"&&v){u=i.getBinding();const D=u.getDepthInformation(xt[0]);D&&D.isValid&&D.texture&&m.init(D,a.renderState)}if(Rt&&Rt.includes("camera-access")&&v){t.state.unbindTexture(),u=i.getBinding();for(let D=0;D<xt.length;D++){const xe=xt[D].camera;if(xe){let Wt=f[xe];Wt||(Wt=new dd,f[xe]=Wt);const Nt=u.getCameraImage(xe);Wt.sourceTexture=Nt}}}}for(let xt=0;xt<T.length;xt++){const Gt=E[xt],Rt=T[xt];Gt!==null&&Rt!==void 0&&Rt.update(Gt,Q,c||s)}Qt&&Qt(K,Q),Q.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:Q}),g=null}const ie=new vd;ie.setAnimationLoop(pe),this.setAnimationLoop=function(K){Qt=K},this.dispose=function(){}}}const Ni=new gn,Xv=new ee;function qv(n,t){function e(m,f){m.matrixAutoUpdate===!0&&m.updateMatrix(),f.value.copy(m.matrix)}function i(m,f){f.color.getRGB(m.fogColor.value,rd(n)),f.isFog?(m.fogNear.value=f.near,m.fogFar.value=f.far):f.isFogExp2&&(m.fogDensity.value=f.density)}function a(m,f,y,x,_){f.isMeshBasicMaterial||f.isMeshLambertMaterial?r(m,f):f.isMeshToonMaterial?(r(m,f),u(m,f)):f.isMeshPhongMaterial?(r(m,f),h(m,f)):f.isMeshStandardMaterial?(r(m,f),d(m,f),f.isMeshPhysicalMaterial&&p(m,f,_)):f.isMeshMatcapMaterial?(r(m,f),g(m,f)):f.isMeshDepthMaterial?r(m,f):f.isMeshDistanceMaterial?(r(m,f),v(m,f)):f.isMeshNormalMaterial?r(m,f):f.isLineBasicMaterial?(s(m,f),f.isLineDashedMaterial&&o(m,f)):f.isPointsMaterial?l(m,f,y,x):f.isSpriteMaterial?c(m,f):f.isShadowMaterial?(m.color.value.copy(f.color),m.opacity.value=f.opacity):f.isShaderMaterial&&(f.uniformsNeedUpdate=!1)}function r(m,f){m.opacity.value=f.opacity,f.color&&m.diffuse.value.copy(f.color),f.emissive&&m.emissive.value.copy(f.emissive).multiplyScalar(f.emissiveIntensity),f.map&&(m.map.value=f.map,e(f.map,m.mapTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,e(f.alphaMap,m.alphaMapTransform)),f.bumpMap&&(m.bumpMap.value=f.bumpMap,e(f.bumpMap,m.bumpMapTransform),m.bumpScale.value=f.bumpScale,f.side===tn&&(m.bumpScale.value*=-1)),f.normalMap&&(m.normalMap.value=f.normalMap,e(f.normalMap,m.normalMapTransform),m.normalScale.value.copy(f.normalScale),f.side===tn&&m.normalScale.value.negate()),f.displacementMap&&(m.displacementMap.value=f.displacementMap,e(f.displacementMap,m.displacementMapTransform),m.displacementScale.value=f.displacementScale,m.displacementBias.value=f.displacementBias),f.emissiveMap&&(m.emissiveMap.value=f.emissiveMap,e(f.emissiveMap,m.emissiveMapTransform)),f.specularMap&&(m.specularMap.value=f.specularMap,e(f.specularMap,m.specularMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest);const y=t.get(f),x=y.envMap,_=y.envMapRotation;x&&(m.envMap.value=x,Ni.copy(_),Ni.x*=-1,Ni.y*=-1,Ni.z*=-1,x.isCubeTexture&&x.isRenderTargetTexture===!1&&(Ni.y*=-1,Ni.z*=-1),m.envMapRotation.value.setFromMatrix4(Xv.makeRotationFromEuler(Ni)),m.flipEnvMap.value=x.isCubeTexture&&x.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=f.reflectivity,m.ior.value=f.ior,m.refractionRatio.value=f.refractionRatio),f.lightMap&&(m.lightMap.value=f.lightMap,m.lightMapIntensity.value=f.lightMapIntensity,e(f.lightMap,m.lightMapTransform)),f.aoMap&&(m.aoMap.value=f.aoMap,m.aoMapIntensity.value=f.aoMapIntensity,e(f.aoMap,m.aoMapTransform))}function s(m,f){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,f.map&&(m.map.value=f.map,e(f.map,m.mapTransform))}function o(m,f){m.dashSize.value=f.dashSize,m.totalSize.value=f.dashSize+f.gapSize,m.scale.value=f.scale}function l(m,f,y,x){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,m.size.value=f.size*y,m.scale.value=x*.5,f.map&&(m.map.value=f.map,e(f.map,m.uvTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,e(f.alphaMap,m.alphaMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest)}function c(m,f){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,m.rotation.value=f.rotation,f.map&&(m.map.value=f.map,e(f.map,m.mapTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,e(f.alphaMap,m.alphaMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest)}function h(m,f){m.specular.value.copy(f.specular),m.shininess.value=Math.max(f.shininess,1e-4)}function u(m,f){f.gradientMap&&(m.gradientMap.value=f.gradientMap)}function d(m,f){m.metalness.value=f.metalness,f.metalnessMap&&(m.metalnessMap.value=f.metalnessMap,e(f.metalnessMap,m.metalnessMapTransform)),m.roughness.value=f.roughness,f.roughnessMap&&(m.roughnessMap.value=f.roughnessMap,e(f.roughnessMap,m.roughnessMapTransform)),f.envMap&&(m.envMapIntensity.value=f.envMapIntensity)}function p(m,f,y){m.ior.value=f.ior,f.sheen>0&&(m.sheenColor.value.copy(f.sheenColor).multiplyScalar(f.sheen),m.sheenRoughness.value=f.sheenRoughness,f.sheenColorMap&&(m.sheenColorMap.value=f.sheenColorMap,e(f.sheenColorMap,m.sheenColorMapTransform)),f.sheenRoughnessMap&&(m.sheenRoughnessMap.value=f.sheenRoughnessMap,e(f.sheenRoughnessMap,m.sheenRoughnessMapTransform))),f.clearcoat>0&&(m.clearcoat.value=f.clearcoat,m.clearcoatRoughness.value=f.clearcoatRoughness,f.clearcoatMap&&(m.clearcoatMap.value=f.clearcoatMap,e(f.clearcoatMap,m.clearcoatMapTransform)),f.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=f.clearcoatRoughnessMap,e(f.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),f.clearcoatNormalMap&&(m.clearcoatNormalMap.value=f.clearcoatNormalMap,e(f.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(f.clearcoatNormalScale),f.side===tn&&m.clearcoatNormalScale.value.negate())),f.dispersion>0&&(m.dispersion.value=f.dispersion),f.iridescence>0&&(m.iridescence.value=f.iridescence,m.iridescenceIOR.value=f.iridescenceIOR,m.iridescenceThicknessMinimum.value=f.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=f.iridescenceThicknessRange[1],f.iridescenceMap&&(m.iridescenceMap.value=f.iridescenceMap,e(f.iridescenceMap,m.iridescenceMapTransform)),f.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=f.iridescenceThicknessMap,e(f.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),f.transmission>0&&(m.transmission.value=f.transmission,m.transmissionSamplerMap.value=y.texture,m.transmissionSamplerSize.value.set(y.width,y.height),f.transmissionMap&&(m.transmissionMap.value=f.transmissionMap,e(f.transmissionMap,m.transmissionMapTransform)),m.thickness.value=f.thickness,f.thicknessMap&&(m.thicknessMap.value=f.thicknessMap,e(f.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=f.attenuationDistance,m.attenuationColor.value.copy(f.attenuationColor)),f.anisotropy>0&&(m.anisotropyVector.value.set(f.anisotropy*Math.cos(f.anisotropyRotation),f.anisotropy*Math.sin(f.anisotropyRotation)),f.anisotropyMap&&(m.anisotropyMap.value=f.anisotropyMap,e(f.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=f.specularIntensity,m.specularColor.value.copy(f.specularColor),f.specularColorMap&&(m.specularColorMap.value=f.specularColorMap,e(f.specularColorMap,m.specularColorMapTransform)),f.specularIntensityMap&&(m.specularIntensityMap.value=f.specularIntensityMap,e(f.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,f){f.matcap&&(m.matcap.value=f.matcap)}function v(m,f){const y=t.get(f).light;m.referencePosition.value.setFromMatrixPosition(y.matrixWorld),m.nearDistance.value=y.shadow.camera.near,m.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:a}}function $v(n,t,e,i){let a={},r={},s=[];const o=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function l(y,x){const _=x.program;i.uniformBlockBinding(y,_)}function c(y,x){let _=a[y.id];_===void 0&&(g(y),_=h(y),a[y.id]=_,y.addEventListener("dispose",m));const T=x.program;i.updateUBOMapping(y,T);const E=t.render.frame;r[y.id]!==E&&(d(y),r[y.id]=E)}function h(y){const x=u();y.__bindingPointIndex=x;const _=n.createBuffer(),T=y.__size,E=y.usage;return n.bindBuffer(n.UNIFORM_BUFFER,_),n.bufferData(n.UNIFORM_BUFFER,T,E),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,x,_),_}function u(){for(let y=0;y<o;y++)if(s.indexOf(y)===-1)return s.push(y),y;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(y){const x=a[y.id],_=y.uniforms,T=y.__cache;n.bindBuffer(n.UNIFORM_BUFFER,x);for(let E=0,A=_.length;E<A;E++){const P=Array.isArray(_[E])?_[E]:[_[E]];for(let S=0,M=P.length;S<M;S++){const C=P[S];if(p(C,E,S,T)===!0){const U=C.__offset,O=Array.isArray(C.value)?C.value:[C.value];let B=0;for(let W=0;W<O.length;W++){const k=O[W],Z=v(k);typeof k=="number"||typeof k=="boolean"?(C.__data[0]=k,n.bufferSubData(n.UNIFORM_BUFFER,U+B,C.__data)):k.isMatrix3?(C.__data[0]=k.elements[0],C.__data[1]=k.elements[1],C.__data[2]=k.elements[2],C.__data[3]=0,C.__data[4]=k.elements[3],C.__data[5]=k.elements[4],C.__data[6]=k.elements[5],C.__data[7]=0,C.__data[8]=k.elements[6],C.__data[9]=k.elements[7],C.__data[10]=k.elements[8],C.__data[11]=0):(k.toArray(C.__data,B),B+=Z.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,U,C.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function p(y,x,_,T){const E=y.value,A=x+"_"+_;if(T[A]===void 0)return typeof E=="number"||typeof E=="boolean"?T[A]=E:T[A]=E.clone(),!0;{const P=T[A];if(typeof E=="number"||typeof E=="boolean"){if(P!==E)return T[A]=E,!0}else if(P.equals(E)===!1)return P.copy(E),!0}return!1}function g(y){const x=y.uniforms;let _=0;const T=16;for(let A=0,P=x.length;A<P;A++){const S=Array.isArray(x[A])?x[A]:[x[A]];for(let M=0,C=S.length;M<C;M++){const U=S[M],O=Array.isArray(U.value)?U.value:[U.value];for(let B=0,W=O.length;B<W;B++){const k=O[B],Z=v(k),G=_%T,at=G%Z.boundary,ht=G+at;_+=at,ht!==0&&T-ht<Z.storage&&(_+=T-ht),U.__data=new Float32Array(Z.storage/Float32Array.BYTES_PER_ELEMENT),U.__offset=_,_+=Z.storage}}}const E=_%T;return E>0&&(_+=T-E),y.__size=_,y.__cache={},this}function v(y){const x={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(x.boundary=4,x.storage=4):y.isVector2?(x.boundary=8,x.storage=8):y.isVector3||y.isColor?(x.boundary=16,x.storage=12):y.isVector4?(x.boundary=16,x.storage=16):y.isMatrix3?(x.boundary=48,x.storage=48):y.isMatrix4?(x.boundary=64,x.storage=64):y.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",y),x}function m(y){const x=y.target;x.removeEventListener("dispose",m);const _=s.indexOf(x.__bindingPointIndex);s.splice(_,1),n.deleteBuffer(a[x.id]),delete a[x.id],delete r[x.id]}function f(){for(const y in a)n.deleteBuffer(a[y]);s=[],a={},r={}}return{bind:l,update:c,dispose:f}}class Kv{constructor(t={}){const{canvas:e=sp(),context:i=null,depth:a=!0,stencil:r=!1,alpha:s=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1}=t;this.isWebGLRenderer=!0;let p;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=i.getContextAttributes().alpha}else p=s;const g=new Uint32Array(4),v=new Int32Array(4);let m=null,f=null;const y=[],x=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=bi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const _=this;let T=!1;this._outputColorSpace=Fe;let E=0,A=0,P=null,S=-1,M=null;const C=new Ie,U=new Ie;let O=null;const B=new Dt(0);let W=0,k=e.width,Z=e.height,G=1,at=null,ht=null;const _t=new Ie(0,0,k,Z),zt=new Ie(0,0,k,Z);let Qt=!1;const pe=new wc;let ie=!1,K=!1;const Q=new ee,xt=new L,Gt=new Ie,Rt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let te=!1;function $e(){return P===null?G:1}let D=i;function xe(w,N){return e.getContext(w,N)}try{const w={alpha:!0,depth:a,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${fc}`),e.addEventListener("webglcontextlost",ot,!1),e.addEventListener("webglcontextrestored",gt,!1),e.addEventListener("webglcontextcreationerror",tt,!1),D===null){const N="webgl2";if(D=xe(N,w),D===null)throw xe(N)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(w){throw console.error("THREE.WebGLRenderer: "+w.message),w}let Wt,Nt,bt,ye,St,Kt,Ge,Ue,R,b,z,$,J,X,At,rt,wt,Tt,nt,ft,Ut,Et,ut,qt;function I(){Wt=new a_(D),Wt.init(),Et=new Bv(D,Wt),Nt=new Zg(D,Wt,t,Et),bt=new kv(D,Wt),Nt.reversedDepthBuffer&&d&&bt.buffers.depth.setReversed(!0),ye=new o_(D),St=new Tv,Kt=new zv(D,Wt,bt,St,Nt,Et,ye),Ge=new Qg(_),Ue=new i_(_),R=new fm(D),ut=new jg(D,R),b=new r_(D,R,ye,ut),z=new c_(D,b,R,ye),nt=new l_(D,Nt,Kt),rt=new Jg(St),$=new wv(_,Ge,Ue,Wt,Nt,ut,rt),J=new qv(_,St),X=new Av,At=new Iv(Wt),Tt=new Kg(_,Ge,Ue,bt,z,p,l),wt=new Fv(_,z,Nt),qt=new $v(D,ye,Nt,bt),ft=new Yg(D,Wt,ye),Ut=new s_(D,Wt,ye),ye.programs=$.programs,_.capabilities=Nt,_.extensions=Wt,_.properties=St,_.renderLists=X,_.shadowMap=wt,_.state=bt,_.info=ye}I();const it=new Wv(_,D);this.xr=it,this.getContext=function(){return D},this.getContextAttributes=function(){return D.getContextAttributes()},this.forceContextLoss=function(){const w=Wt.get("WEBGL_lose_context");w&&w.loseContext()},this.forceContextRestore=function(){const w=Wt.get("WEBGL_lose_context");w&&w.restoreContext()},this.getPixelRatio=function(){return G},this.setPixelRatio=function(w){w!==void 0&&(G=w,this.setSize(k,Z,!1))},this.getSize=function(w){return w.set(k,Z)},this.setSize=function(w,N,H=!0){if(it.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}k=w,Z=N,e.width=Math.floor(w*G),e.height=Math.floor(N*G),H===!0&&(e.style.width=w+"px",e.style.height=N+"px"),this.setViewport(0,0,w,N)},this.getDrawingBufferSize=function(w){return w.set(k*G,Z*G).floor()},this.setDrawingBufferSize=function(w,N,H){k=w,Z=N,G=H,e.width=Math.floor(w*H),e.height=Math.floor(N*H),this.setViewport(0,0,w,N)},this.getCurrentViewport=function(w){return w.copy(C)},this.getViewport=function(w){return w.copy(_t)},this.setViewport=function(w,N,H,V){w.isVector4?_t.set(w.x,w.y,w.z,w.w):_t.set(w,N,H,V),bt.viewport(C.copy(_t).multiplyScalar(G).round())},this.getScissor=function(w){return w.copy(zt)},this.setScissor=function(w,N,H,V){w.isVector4?zt.set(w.x,w.y,w.z,w.w):zt.set(w,N,H,V),bt.scissor(U.copy(zt).multiplyScalar(G).round())},this.getScissorTest=function(){return Qt},this.setScissorTest=function(w){bt.setScissorTest(Qt=w)},this.setOpaqueSort=function(w){at=w},this.setTransparentSort=function(w){ht=w},this.getClearColor=function(w){return w.copy(Tt.getClearColor())},this.setClearColor=function(){Tt.setClearColor(...arguments)},this.getClearAlpha=function(){return Tt.getClearAlpha()},this.setClearAlpha=function(){Tt.setClearAlpha(...arguments)},this.clear=function(w=!0,N=!0,H=!0){let V=0;if(w){let F=!1;if(P!==null){const et=P.texture.format;F=et===yc||et===xc||et===vc}if(F){const et=P.texture.type,dt=et===zn||et===ji||et===xr||et===yr||et===mc||et===gc,yt=Tt.getClearColor(),mt=Tt.getClearAlpha(),It=yt.r,Ft=yt.g,Ct=yt.b;dt?(g[0]=It,g[1]=Ft,g[2]=Ct,g[3]=mt,D.clearBufferuiv(D.COLOR,0,g)):(v[0]=It,v[1]=Ft,v[2]=Ct,v[3]=mt,D.clearBufferiv(D.COLOR,0,v))}else V|=D.COLOR_BUFFER_BIT}N&&(V|=D.DEPTH_BUFFER_BIT),H&&(V|=D.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),D.clear(V)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",ot,!1),e.removeEventListener("webglcontextrestored",gt,!1),e.removeEventListener("webglcontextcreationerror",tt,!1),Tt.dispose(),X.dispose(),At.dispose(),St.dispose(),Ge.dispose(),Ue.dispose(),z.dispose(),ut.dispose(),qt.dispose(),$.dispose(),it.dispose(),it.removeEventListener("sessionstart",Ln),it.removeEventListener("sessionend",zc),Ri.stop()};function ot(w){w.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),T=!0}function gt(){console.log("THREE.WebGLRenderer: Context Restored."),T=!1;const w=ye.autoReset,N=wt.enabled,H=wt.autoUpdate,V=wt.needsUpdate,F=wt.type;I(),ye.autoReset=w,wt.enabled=N,wt.autoUpdate=H,wt.needsUpdate=V,wt.type=F}function tt(w){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",w.statusMessage)}function j(w){const N=w.target;N.removeEventListener("dispose",j),Mt(N)}function Mt(w){Vt(w),St.remove(w)}function Vt(w){const N=St.get(w).programs;N!==void 0&&(N.forEach(function(H){$.releaseProgram(H)}),w.isShaderMaterial&&$.releaseShaderCache(w))}this.renderBufferDirect=function(w,N,H,V,F,et){N===null&&(N=Rt);const dt=F.isMesh&&F.matrixWorld.determinant()<0,yt=Jd(w,N,H,V,F);bt.setMaterial(V,dt);let mt=H.index,It=1;if(V.wireframe===!0){if(mt=b.getWireframeAttribute(H),mt===void 0)return;It=2}const Ft=H.drawRange,Ct=H.attributes.position;let Jt=Ft.start*It,he=(Ft.start+Ft.count)*It;et!==null&&(Jt=Math.max(Jt,et.start*It),he=Math.min(he,(et.start+et.count)*It)),mt!==null?(Jt=Math.max(Jt,0),he=Math.min(he,mt.count)):Ct!=null&&(Jt=Math.max(Jt,0),he=Math.min(he,Ct.count));const Ce=he-Jt;if(Ce<0||Ce===1/0)return;ut.setup(F,V,yt,H,mt);let _e,de=ft;if(mt!==null&&(_e=R.get(mt),de=Ut,de.setIndex(_e)),F.isMesh)V.wireframe===!0?(bt.setLineWidth(V.wireframeLinewidth*$e()),de.setMode(D.LINES)):de.setMode(D.TRIANGLES);else if(F.isLine){let Pt=V.linewidth;Pt===void 0&&(Pt=1),bt.setLineWidth(Pt*$e()),F.isLineSegments?de.setMode(D.LINES):F.isLineLoop?de.setMode(D.LINE_LOOP):de.setMode(D.LINE_STRIP)}else F.isPoints?de.setMode(D.POINTS):F.isSprite&&de.setMode(D.TRIANGLES);if(F.isBatchedMesh)if(F._multiDrawInstances!==null)wr("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),de.renderMultiDrawInstances(F._multiDrawStarts,F._multiDrawCounts,F._multiDrawCount,F._multiDrawInstances);else if(Wt.get("WEBGL_multi_draw"))de.renderMultiDraw(F._multiDrawStarts,F._multiDrawCounts,F._multiDrawCount);else{const Pt=F._multiDrawStarts,Se=F._multiDrawCounts,ae=F._multiDrawCount,ln=mt?R.get(mt).bytesPerElement:1,ta=St.get(V).currentProgram.getUniforms();for(let cn=0;cn<ae;cn++)ta.setValue(D,"_gl_DrawID",cn),de.render(Pt[cn]/ln,Se[cn])}else if(F.isInstancedMesh)de.renderInstances(Jt,Ce,F.count);else if(H.isInstancedBufferGeometry){const Pt=H._maxInstanceCount!==void 0?H._maxInstanceCount:1/0,Se=Math.min(H.instanceCount,Pt);de.renderInstances(Jt,Ce,Se)}else de.render(Jt,Ce)};function me(w,N,H){w.transparent===!0&&w.side===Sn&&w.forceSinglePass===!1?(w.side=tn,w.needsUpdate=!0,Hr(w,N,H),w.side=Ti,w.needsUpdate=!0,Hr(w,N,H),w.side=Sn):Hr(w,N,H)}this.compile=function(w,N,H=null){H===null&&(H=w),f=At.get(H),f.init(N),x.push(f),H.traverseVisible(function(F){F.isLight&&F.layers.test(N.layers)&&(f.pushLight(F),F.castShadow&&f.pushShadow(F))}),w!==H&&w.traverseVisible(function(F){F.isLight&&F.layers.test(N.layers)&&(f.pushLight(F),F.castShadow&&f.pushShadow(F))}),f.setupLights();const V=new Set;return w.traverse(function(F){if(!(F.isMesh||F.isPoints||F.isLine||F.isSprite))return;const et=F.material;if(et)if(Array.isArray(et))for(let dt=0;dt<et.length;dt++){const yt=et[dt];me(yt,H,F),V.add(yt)}else me(et,H,F),V.add(et)}),f=x.pop(),V},this.compileAsync=function(w,N,H=null){const V=this.compile(w,N,H);return new Promise(F=>{function et(){if(V.forEach(function(dt){St.get(dt).currentProgram.isReady()&&V.delete(dt)}),V.size===0){F(w);return}setTimeout(et,10)}Wt.get("KHR_parallel_shader_compile")!==null?et():setTimeout(et,10)})};let le=null;function Xn(w){le&&le(w)}function Ln(){Ri.stop()}function zc(){Ri.start()}const Ri=new vd;Ri.setAnimationLoop(Xn),typeof self<"u"&&Ri.setContext(self),this.setAnimationLoop=function(w){le=w,it.setAnimationLoop(w),w===null?Ri.stop():Ri.start()},it.addEventListener("sessionstart",Ln),it.addEventListener("sessionend",zc),this.render=function(w,N){if(N!==void 0&&N.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(T===!0)return;if(w.matrixWorldAutoUpdate===!0&&w.updateMatrixWorld(),N.parent===null&&N.matrixWorldAutoUpdate===!0&&N.updateMatrixWorld(),it.enabled===!0&&it.isPresenting===!0&&(it.cameraAutoUpdate===!0&&it.updateCamera(N),N=it.getCamera()),w.isScene===!0&&w.onBeforeRender(_,w,N,P),f=At.get(w,x.length),f.init(N),x.push(f),Q.multiplyMatrices(N.projectionMatrix,N.matrixWorldInverse),pe.setFromProjectionMatrix(Q,On,N.reversedDepth),K=this.localClippingEnabled,ie=rt.init(this.clippingPlanes,K),m=X.get(w,y.length),m.init(),y.push(m),it.enabled===!0&&it.isPresenting===!0){const et=_.xr.getDepthSensingMesh();et!==null&&oo(et,N,-1/0,_.sortObjects)}oo(w,N,0,_.sortObjects),m.finish(),_.sortObjects===!0&&m.sort(at,ht),te=it.enabled===!1||it.isPresenting===!1||it.hasDepthSensing()===!1,te&&Tt.addToRenderList(m,w),this.info.render.frame++,ie===!0&&rt.beginShadows();const H=f.state.shadowsArray;wt.render(H,w,N),ie===!0&&rt.endShadows(),this.info.autoReset===!0&&this.info.reset();const V=m.opaque,F=m.transmissive;if(f.setupLights(),N.isArrayCamera){const et=N.cameras;if(F.length>0)for(let dt=0,yt=et.length;dt<yt;dt++){const mt=et[dt];Gc(V,F,w,mt)}te&&Tt.render(w);for(let dt=0,yt=et.length;dt<yt;dt++){const mt=et[dt];Bc(m,w,mt,mt.viewport)}}else F.length>0&&Gc(V,F,w,N),te&&Tt.render(w),Bc(m,w,N);P!==null&&A===0&&(Kt.updateMultisampleRenderTarget(P),Kt.updateRenderTargetMipmap(P)),w.isScene===!0&&w.onAfterRender(_,w,N),ut.resetDefaultState(),S=-1,M=null,x.pop(),x.length>0?(f=x[x.length-1],ie===!0&&rt.setGlobalState(_.clippingPlanes,f.state.camera)):f=null,y.pop(),y.length>0?m=y[y.length-1]:m=null};function oo(w,N,H,V){if(w.visible===!1)return;if(w.layers.test(N.layers)){if(w.isGroup)H=w.renderOrder;else if(w.isLOD)w.autoUpdate===!0&&w.update(N);else if(w.isLight)f.pushLight(w),w.castShadow&&f.pushShadow(w);else if(w.isSprite){if(!w.frustumCulled||pe.intersectsSprite(w)){V&&Gt.setFromMatrixPosition(w.matrixWorld).applyMatrix4(Q);const dt=z.update(w),yt=w.material;yt.visible&&m.push(w,dt,yt,H,Gt.z,null)}}else if((w.isMesh||w.isLine||w.isPoints)&&(!w.frustumCulled||pe.intersectsObject(w))){const dt=z.update(w),yt=w.material;if(V&&(w.boundingSphere!==void 0?(w.boundingSphere===null&&w.computeBoundingSphere(),Gt.copy(w.boundingSphere.center)):(dt.boundingSphere===null&&dt.computeBoundingSphere(),Gt.copy(dt.boundingSphere.center)),Gt.applyMatrix4(w.matrixWorld).applyMatrix4(Q)),Array.isArray(yt)){const mt=dt.groups;for(let It=0,Ft=mt.length;It<Ft;It++){const Ct=mt[It],Jt=yt[Ct.materialIndex];Jt&&Jt.visible&&m.push(w,dt,Jt,H,Gt.z,Ct)}}else yt.visible&&m.push(w,dt,yt,H,Gt.z,null)}}const et=w.children;for(let dt=0,yt=et.length;dt<yt;dt++)oo(et[dt],N,H,V)}function Bc(w,N,H,V){const F=w.opaque,et=w.transmissive,dt=w.transparent;f.setupLightsView(H),ie===!0&&rt.setGlobalState(_.clippingPlanes,H),V&&bt.viewport(C.copy(V)),F.length>0&&Gr(F,N,H),et.length>0&&Gr(et,N,H),dt.length>0&&Gr(dt,N,H),bt.buffers.depth.setTest(!0),bt.buffers.depth.setMask(!0),bt.buffers.color.setMask(!0),bt.setPolygonOffset(!1)}function Gc(w,N,H,V){if((H.isScene===!0?H.overrideMaterial:null)!==null)return;f.state.transmissionRenderTarget[V.id]===void 0&&(f.state.transmissionRenderTarget[V.id]=new Ei(1,1,{generateMipmaps:!0,type:Wt.has("EXT_color_buffer_half_float")||Wt.has("EXT_color_buffer_float")?Ur:zn,minFilter:xi,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:re.workingColorSpace}));const et=f.state.transmissionRenderTarget[V.id],dt=V.viewport||C;et.setSize(dt.z*_.transmissionResolutionScale,dt.w*_.transmissionResolutionScale);const yt=_.getRenderTarget(),mt=_.getActiveCubeFace(),It=_.getActiveMipmapLevel();_.setRenderTarget(et),_.getClearColor(B),W=_.getClearAlpha(),W<1&&_.setClearColor(16777215,.5),_.clear(),te&&Tt.render(H);const Ft=_.toneMapping;_.toneMapping=bi;const Ct=V.viewport;if(V.viewport!==void 0&&(V.viewport=void 0),f.setupLightsView(V),ie===!0&&rt.setGlobalState(_.clippingPlanes,V),Gr(w,H,V),Kt.updateMultisampleRenderTarget(et),Kt.updateRenderTargetMipmap(et),Wt.has("WEBGL_multisampled_render_to_texture")===!1){let Jt=!1;for(let he=0,Ce=N.length;he<Ce;he++){const _e=N[he],de=_e.object,Pt=_e.geometry,Se=_e.material,ae=_e.group;if(Se.side===Sn&&de.layers.test(V.layers)){const ln=Se.side;Se.side=tn,Se.needsUpdate=!0,Hc(de,H,V,Pt,Se,ae),Se.side=ln,Se.needsUpdate=!0,Jt=!0}}Jt===!0&&(Kt.updateMultisampleRenderTarget(et),Kt.updateRenderTargetMipmap(et))}_.setRenderTarget(yt,mt,It),_.setClearColor(B,W),Ct!==void 0&&(V.viewport=Ct),_.toneMapping=Ft}function Gr(w,N,H){const V=N.isScene===!0?N.overrideMaterial:null;for(let F=0,et=w.length;F<et;F++){const dt=w[F],yt=dt.object,mt=dt.geometry,It=dt.group;let Ft=dt.material;Ft.allowOverride===!0&&V!==null&&(Ft=V),yt.layers.test(H.layers)&&Hc(yt,N,H,mt,Ft,It)}}function Hc(w,N,H,V,F,et){w.onBeforeRender(_,N,H,V,F,et),w.modelViewMatrix.multiplyMatrices(H.matrixWorldInverse,w.matrixWorld),w.normalMatrix.getNormalMatrix(w.modelViewMatrix),F.onBeforeRender(_,N,H,V,w,et),F.transparent===!0&&F.side===Sn&&F.forceSinglePass===!1?(F.side=tn,F.needsUpdate=!0,_.renderBufferDirect(H,N,V,F,w,et),F.side=Ti,F.needsUpdate=!0,_.renderBufferDirect(H,N,V,F,w,et),F.side=Sn):_.renderBufferDirect(H,N,V,F,w,et),w.onAfterRender(_,N,H,V,F,et)}function Hr(w,N,H){N.isScene!==!0&&(N=Rt);const V=St.get(w),F=f.state.lights,et=f.state.shadowsArray,dt=F.state.version,yt=$.getParameters(w,F.state,et,N,H),mt=$.getProgramCacheKey(yt);let It=V.programs;V.environment=w.isMeshStandardMaterial?N.environment:null,V.fog=N.fog,V.envMap=(w.isMeshStandardMaterial?Ue:Ge).get(w.envMap||V.environment),V.envMapRotation=V.environment!==null&&w.envMap===null?N.environmentRotation:w.envMapRotation,It===void 0&&(w.addEventListener("dispose",j),It=new Map,V.programs=It);let Ft=It.get(mt);if(Ft!==void 0){if(V.currentProgram===Ft&&V.lightsStateVersion===dt)return Wc(w,yt),Ft}else yt.uniforms=$.getUniforms(w),w.onBeforeCompile(yt,_),Ft=$.acquireProgram(yt,mt),It.set(mt,Ft),V.uniforms=yt.uniforms;const Ct=V.uniforms;return(!w.isShaderMaterial&&!w.isRawShaderMaterial||w.clipping===!0)&&(Ct.clippingPlanes=rt.uniform),Wc(w,yt),V.needsLights=tf(w),V.lightsStateVersion=dt,V.needsLights&&(Ct.ambientLightColor.value=F.state.ambient,Ct.lightProbe.value=F.state.probe,Ct.directionalLights.value=F.state.directional,Ct.directionalLightShadows.value=F.state.directionalShadow,Ct.spotLights.value=F.state.spot,Ct.spotLightShadows.value=F.state.spotShadow,Ct.rectAreaLights.value=F.state.rectArea,Ct.ltc_1.value=F.state.rectAreaLTC1,Ct.ltc_2.value=F.state.rectAreaLTC2,Ct.pointLights.value=F.state.point,Ct.pointLightShadows.value=F.state.pointShadow,Ct.hemisphereLights.value=F.state.hemi,Ct.directionalShadowMap.value=F.state.directionalShadowMap,Ct.directionalShadowMatrix.value=F.state.directionalShadowMatrix,Ct.spotShadowMap.value=F.state.spotShadowMap,Ct.spotLightMatrix.value=F.state.spotLightMatrix,Ct.spotLightMap.value=F.state.spotLightMap,Ct.pointShadowMap.value=F.state.pointShadowMap,Ct.pointShadowMatrix.value=F.state.pointShadowMatrix),V.currentProgram=Ft,V.uniformsList=null,Ft}function Vc(w){if(w.uniformsList===null){const N=w.currentProgram.getUniforms();w.uniformsList=Fs.seqWithValue(N.seq,w.uniforms)}return w.uniformsList}function Wc(w,N){const H=St.get(w);H.outputColorSpace=N.outputColorSpace,H.batching=N.batching,H.batchingColor=N.batchingColor,H.instancing=N.instancing,H.instancingColor=N.instancingColor,H.instancingMorph=N.instancingMorph,H.skinning=N.skinning,H.morphTargets=N.morphTargets,H.morphNormals=N.morphNormals,H.morphColors=N.morphColors,H.morphTargetsCount=N.morphTargetsCount,H.numClippingPlanes=N.numClippingPlanes,H.numIntersection=N.numClipIntersection,H.vertexAlphas=N.vertexAlphas,H.vertexTangents=N.vertexTangents,H.toneMapping=N.toneMapping}function Jd(w,N,H,V,F){N.isScene!==!0&&(N=Rt),Kt.resetTextureUnits();const et=N.fog,dt=V.isMeshStandardMaterial?N.environment:null,yt=P===null?_.outputColorSpace:P.isXRRenderTarget===!0?P.texture.colorSpace:ka,mt=(V.isMeshStandardMaterial?Ue:Ge).get(V.envMap||dt),It=V.vertexColors===!0&&!!H.attributes.color&&H.attributes.color.itemSize===4,Ft=!!H.attributes.tangent&&(!!V.normalMap||V.anisotropy>0),Ct=!!H.morphAttributes.position,Jt=!!H.morphAttributes.normal,he=!!H.morphAttributes.color;let Ce=bi;V.toneMapped&&(P===null||P.isXRRenderTarget===!0)&&(Ce=_.toneMapping);const _e=H.morphAttributes.position||H.morphAttributes.normal||H.morphAttributes.color,de=_e!==void 0?_e.length:0,Pt=St.get(V),Se=f.state.lights;if(ie===!0&&(K===!0||w!==M)){const Ze=w===M&&V.id===S;rt.setState(V,w,Ze)}let ae=!1;V.version===Pt.__version?(Pt.needsLights&&Pt.lightsStateVersion!==Se.state.version||Pt.outputColorSpace!==yt||F.isBatchedMesh&&Pt.batching===!1||!F.isBatchedMesh&&Pt.batching===!0||F.isBatchedMesh&&Pt.batchingColor===!0&&F.colorTexture===null||F.isBatchedMesh&&Pt.batchingColor===!1&&F.colorTexture!==null||F.isInstancedMesh&&Pt.instancing===!1||!F.isInstancedMesh&&Pt.instancing===!0||F.isSkinnedMesh&&Pt.skinning===!1||!F.isSkinnedMesh&&Pt.skinning===!0||F.isInstancedMesh&&Pt.instancingColor===!0&&F.instanceColor===null||F.isInstancedMesh&&Pt.instancingColor===!1&&F.instanceColor!==null||F.isInstancedMesh&&Pt.instancingMorph===!0&&F.morphTexture===null||F.isInstancedMesh&&Pt.instancingMorph===!1&&F.morphTexture!==null||Pt.envMap!==mt||V.fog===!0&&Pt.fog!==et||Pt.numClippingPlanes!==void 0&&(Pt.numClippingPlanes!==rt.numPlanes||Pt.numIntersection!==rt.numIntersection)||Pt.vertexAlphas!==It||Pt.vertexTangents!==Ft||Pt.morphTargets!==Ct||Pt.morphNormals!==Jt||Pt.morphColors!==he||Pt.toneMapping!==Ce||Pt.morphTargetsCount!==de)&&(ae=!0):(ae=!0,Pt.__version=V.version);let ln=Pt.currentProgram;ae===!0&&(ln=Hr(V,N,F));let ta=!1,cn=!1,ja=!1;const we=ln.getUniforms(),_n=Pt.uniforms;if(bt.useProgram(ln.program)&&(ta=!0,cn=!0,ja=!0),V.id!==S&&(S=V.id,cn=!0),ta||M!==w){bt.buffers.depth.getReversed()&&w.reversedDepth!==!0&&(w._reversedDepth=!0,w.updateProjectionMatrix()),we.setValue(D,"projectionMatrix",w.projectionMatrix),we.setValue(D,"viewMatrix",w.matrixWorldInverse);const en=we.map.cameraPosition;en!==void 0&&en.setValue(D,xt.setFromMatrixPosition(w.matrixWorld)),Nt.logarithmicDepthBuffer&&we.setValue(D,"logDepthBufFC",2/(Math.log(w.far+1)/Math.LN2)),(V.isMeshPhongMaterial||V.isMeshToonMaterial||V.isMeshLambertMaterial||V.isMeshBasicMaterial||V.isMeshStandardMaterial||V.isShaderMaterial)&&we.setValue(D,"isOrthographic",w.isOrthographicCamera===!0),M!==w&&(M=w,cn=!0,ja=!0)}if(F.isSkinnedMesh){we.setOptional(D,F,"bindMatrix"),we.setOptional(D,F,"bindMatrixInverse");const Ze=F.skeleton;Ze&&(Ze.boneTexture===null&&Ze.computeBoneTexture(),we.setValue(D,"boneTexture",Ze.boneTexture,Kt))}F.isBatchedMesh&&(we.setOptional(D,F,"batchingTexture"),we.setValue(D,"batchingTexture",F._matricesTexture,Kt),we.setOptional(D,F,"batchingIdTexture"),we.setValue(D,"batchingIdTexture",F._indirectTexture,Kt),we.setOptional(D,F,"batchingColorTexture"),F._colorsTexture!==null&&we.setValue(D,"batchingColorTexture",F._colorsTexture,Kt));const vn=H.morphAttributes;if((vn.position!==void 0||vn.normal!==void 0||vn.color!==void 0)&&nt.update(F,H,ln),(cn||Pt.receiveShadow!==F.receiveShadow)&&(Pt.receiveShadow=F.receiveShadow,we.setValue(D,"receiveShadow",F.receiveShadow)),V.isMeshGouraudMaterial&&V.envMap!==null&&(_n.envMap.value=mt,_n.flipEnvMap.value=mt.isCubeTexture&&mt.isRenderTargetTexture===!1?-1:1),V.isMeshStandardMaterial&&V.envMap===null&&N.environment!==null&&(_n.envMapIntensity.value=N.environmentIntensity),cn&&(we.setValue(D,"toneMappingExposure",_.toneMappingExposure),Pt.needsLights&&Qd(_n,ja),et&&V.fog===!0&&J.refreshFogUniforms(_n,et),J.refreshMaterialUniforms(_n,V,G,Z,f.state.transmissionRenderTarget[w.id]),Fs.upload(D,Vc(Pt),_n,Kt)),V.isShaderMaterial&&V.uniformsNeedUpdate===!0&&(Fs.upload(D,Vc(Pt),_n,Kt),V.uniformsNeedUpdate=!1),V.isSpriteMaterial&&we.setValue(D,"center",F.center),we.setValue(D,"modelViewMatrix",F.modelViewMatrix),we.setValue(D,"normalMatrix",F.normalMatrix),we.setValue(D,"modelMatrix",F.matrixWorld),V.isShaderMaterial||V.isRawShaderMaterial){const Ze=V.uniformsGroups;for(let en=0,lo=Ze.length;en<lo;en++){const Ci=Ze[en];qt.update(Ci,ln),qt.bind(Ci,ln)}}return ln}function Qd(w,N){w.ambientLightColor.needsUpdate=N,w.lightProbe.needsUpdate=N,w.directionalLights.needsUpdate=N,w.directionalLightShadows.needsUpdate=N,w.pointLights.needsUpdate=N,w.pointLightShadows.needsUpdate=N,w.spotLights.needsUpdate=N,w.spotLightShadows.needsUpdate=N,w.rectAreaLights.needsUpdate=N,w.hemisphereLights.needsUpdate=N}function tf(w){return w.isMeshLambertMaterial||w.isMeshToonMaterial||w.isMeshPhongMaterial||w.isMeshStandardMaterial||w.isShadowMaterial||w.isShaderMaterial&&w.lights===!0}this.getActiveCubeFace=function(){return E},this.getActiveMipmapLevel=function(){return A},this.getRenderTarget=function(){return P},this.setRenderTargetTextures=function(w,N,H){const V=St.get(w);V.__autoAllocateDepthBuffer=w.resolveDepthBuffer===!1,V.__autoAllocateDepthBuffer===!1&&(V.__useRenderToTexture=!1),St.get(w.texture).__webglTexture=N,St.get(w.depthTexture).__webglTexture=V.__autoAllocateDepthBuffer?void 0:H,V.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(w,N){const H=St.get(w);H.__webglFramebuffer=N,H.__useDefaultFramebuffer=N===void 0};const ef=D.createFramebuffer();this.setRenderTarget=function(w,N=0,H=0){P=w,E=N,A=H;let V=!0,F=null,et=!1,dt=!1;if(w){const mt=St.get(w);if(mt.__useDefaultFramebuffer!==void 0)bt.bindFramebuffer(D.FRAMEBUFFER,null),V=!1;else if(mt.__webglFramebuffer===void 0)Kt.setupRenderTarget(w);else if(mt.__hasExternalTextures)Kt.rebindTextures(w,St.get(w.texture).__webglTexture,St.get(w.depthTexture).__webglTexture);else if(w.depthBuffer){const Ct=w.depthTexture;if(mt.__boundDepthTexture!==Ct){if(Ct!==null&&St.has(Ct)&&(w.width!==Ct.image.width||w.height!==Ct.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");Kt.setupDepthRenderbuffer(w)}}const It=w.texture;(It.isData3DTexture||It.isDataArrayTexture||It.isCompressedArrayTexture)&&(dt=!0);const Ft=St.get(w).__webglFramebuffer;w.isWebGLCubeRenderTarget?(Array.isArray(Ft[N])?F=Ft[N][H]:F=Ft[N],et=!0):w.samples>0&&Kt.useMultisampledRTT(w)===!1?F=St.get(w).__webglMultisampledFramebuffer:Array.isArray(Ft)?F=Ft[H]:F=Ft,C.copy(w.viewport),U.copy(w.scissor),O=w.scissorTest}else C.copy(_t).multiplyScalar(G).floor(),U.copy(zt).multiplyScalar(G).floor(),O=Qt;if(H!==0&&(F=ef),bt.bindFramebuffer(D.FRAMEBUFFER,F)&&V&&bt.drawBuffers(w,F),bt.viewport(C),bt.scissor(U),bt.setScissorTest(O),et){const mt=St.get(w.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_CUBE_MAP_POSITIVE_X+N,mt.__webglTexture,H)}else if(dt){const mt=N;for(let It=0;It<w.textures.length;It++){const Ft=St.get(w.textures[It]);D.framebufferTextureLayer(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0+It,Ft.__webglTexture,H,mt)}}else if(w!==null&&H!==0){const mt=St.get(w.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,mt.__webglTexture,H)}S=-1},this.readRenderTargetPixels=function(w,N,H,V,F,et,dt,yt=0){if(!(w&&w.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let mt=St.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&dt!==void 0&&(mt=mt[dt]),mt){bt.bindFramebuffer(D.FRAMEBUFFER,mt);try{const It=w.textures[yt],Ft=It.format,Ct=It.type;if(!Nt.textureFormatReadable(Ft)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Nt.textureTypeReadable(Ct)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}N>=0&&N<=w.width-V&&H>=0&&H<=w.height-F&&(w.textures.length>1&&D.readBuffer(D.COLOR_ATTACHMENT0+yt),D.readPixels(N,H,V,F,Et.convert(Ft),Et.convert(Ct),et))}finally{const It=P!==null?St.get(P).__webglFramebuffer:null;bt.bindFramebuffer(D.FRAMEBUFFER,It)}}},this.readRenderTargetPixelsAsync=async function(w,N,H,V,F,et,dt,yt=0){if(!(w&&w.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let mt=St.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&dt!==void 0&&(mt=mt[dt]),mt)if(N>=0&&N<=w.width-V&&H>=0&&H<=w.height-F){bt.bindFramebuffer(D.FRAMEBUFFER,mt);const It=w.textures[yt],Ft=It.format,Ct=It.type;if(!Nt.textureFormatReadable(Ft))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Nt.textureTypeReadable(Ct))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const Jt=D.createBuffer();D.bindBuffer(D.PIXEL_PACK_BUFFER,Jt),D.bufferData(D.PIXEL_PACK_BUFFER,et.byteLength,D.STREAM_READ),w.textures.length>1&&D.readBuffer(D.COLOR_ATTACHMENT0+yt),D.readPixels(N,H,V,F,Et.convert(Ft),Et.convert(Ct),0);const he=P!==null?St.get(P).__webglFramebuffer:null;bt.bindFramebuffer(D.FRAMEBUFFER,he);const Ce=D.fenceSync(D.SYNC_GPU_COMMANDS_COMPLETE,0);return D.flush(),await op(D,Ce,4),D.bindBuffer(D.PIXEL_PACK_BUFFER,Jt),D.getBufferSubData(D.PIXEL_PACK_BUFFER,0,et),D.deleteBuffer(Jt),D.deleteSync(Ce),et}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(w,N=null,H=0){const V=Math.pow(2,-H),F=Math.floor(w.image.width*V),et=Math.floor(w.image.height*V),dt=N!==null?N.x:0,yt=N!==null?N.y:0;Kt.setTexture2D(w,0),D.copyTexSubImage2D(D.TEXTURE_2D,H,0,0,dt,yt,F,et),bt.unbindTexture()};const nf=D.createFramebuffer(),af=D.createFramebuffer();this.copyTextureToTexture=function(w,N,H=null,V=null,F=0,et=null){et===null&&(F!==0?(wr("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),et=F,F=0):et=0);let dt,yt,mt,It,Ft,Ct,Jt,he,Ce;const _e=w.isCompressedTexture?w.mipmaps[et]:w.image;if(H!==null)dt=H.max.x-H.min.x,yt=H.max.y-H.min.y,mt=H.isBox3?H.max.z-H.min.z:1,It=H.min.x,Ft=H.min.y,Ct=H.isBox3?H.min.z:0;else{const vn=Math.pow(2,-F);dt=Math.floor(_e.width*vn),yt=Math.floor(_e.height*vn),w.isDataArrayTexture?mt=_e.depth:w.isData3DTexture?mt=Math.floor(_e.depth*vn):mt=1,It=0,Ft=0,Ct=0}V!==null?(Jt=V.x,he=V.y,Ce=V.z):(Jt=0,he=0,Ce=0);const de=Et.convert(N.format),Pt=Et.convert(N.type);let Se;N.isData3DTexture?(Kt.setTexture3D(N,0),Se=D.TEXTURE_3D):N.isDataArrayTexture||N.isCompressedArrayTexture?(Kt.setTexture2DArray(N,0),Se=D.TEXTURE_2D_ARRAY):(Kt.setTexture2D(N,0),Se=D.TEXTURE_2D),D.pixelStorei(D.UNPACK_FLIP_Y_WEBGL,N.flipY),D.pixelStorei(D.UNPACK_PREMULTIPLY_ALPHA_WEBGL,N.premultiplyAlpha),D.pixelStorei(D.UNPACK_ALIGNMENT,N.unpackAlignment);const ae=D.getParameter(D.UNPACK_ROW_LENGTH),ln=D.getParameter(D.UNPACK_IMAGE_HEIGHT),ta=D.getParameter(D.UNPACK_SKIP_PIXELS),cn=D.getParameter(D.UNPACK_SKIP_ROWS),ja=D.getParameter(D.UNPACK_SKIP_IMAGES);D.pixelStorei(D.UNPACK_ROW_LENGTH,_e.width),D.pixelStorei(D.UNPACK_IMAGE_HEIGHT,_e.height),D.pixelStorei(D.UNPACK_SKIP_PIXELS,It),D.pixelStorei(D.UNPACK_SKIP_ROWS,Ft),D.pixelStorei(D.UNPACK_SKIP_IMAGES,Ct);const we=w.isDataArrayTexture||w.isData3DTexture,_n=N.isDataArrayTexture||N.isData3DTexture;if(w.isDepthTexture){const vn=St.get(w),Ze=St.get(N),en=St.get(vn.__renderTarget),lo=St.get(Ze.__renderTarget);bt.bindFramebuffer(D.READ_FRAMEBUFFER,en.__webglFramebuffer),bt.bindFramebuffer(D.DRAW_FRAMEBUFFER,lo.__webglFramebuffer);for(let Ci=0;Ci<mt;Ci++)we&&(D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,St.get(w).__webglTexture,F,Ct+Ci),D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,St.get(N).__webglTexture,et,Ce+Ci)),D.blitFramebuffer(It,Ft,dt,yt,Jt,he,dt,yt,D.DEPTH_BUFFER_BIT,D.NEAREST);bt.bindFramebuffer(D.READ_FRAMEBUFFER,null),bt.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else if(F!==0||w.isRenderTargetTexture||St.has(w)){const vn=St.get(w),Ze=St.get(N);bt.bindFramebuffer(D.READ_FRAMEBUFFER,nf),bt.bindFramebuffer(D.DRAW_FRAMEBUFFER,af);for(let en=0;en<mt;en++)we?D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,vn.__webglTexture,F,Ct+en):D.framebufferTexture2D(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,vn.__webglTexture,F),_n?D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,Ze.__webglTexture,et,Ce+en):D.framebufferTexture2D(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,Ze.__webglTexture,et),F!==0?D.blitFramebuffer(It,Ft,dt,yt,Jt,he,dt,yt,D.COLOR_BUFFER_BIT,D.NEAREST):_n?D.copyTexSubImage3D(Se,et,Jt,he,Ce+en,It,Ft,dt,yt):D.copyTexSubImage2D(Se,et,Jt,he,It,Ft,dt,yt);bt.bindFramebuffer(D.READ_FRAMEBUFFER,null),bt.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else _n?w.isDataTexture||w.isData3DTexture?D.texSubImage3D(Se,et,Jt,he,Ce,dt,yt,mt,de,Pt,_e.data):N.isCompressedArrayTexture?D.compressedTexSubImage3D(Se,et,Jt,he,Ce,dt,yt,mt,de,_e.data):D.texSubImage3D(Se,et,Jt,he,Ce,dt,yt,mt,de,Pt,_e):w.isDataTexture?D.texSubImage2D(D.TEXTURE_2D,et,Jt,he,dt,yt,de,Pt,_e.data):w.isCompressedTexture?D.compressedTexSubImage2D(D.TEXTURE_2D,et,Jt,he,_e.width,_e.height,de,_e.data):D.texSubImage2D(D.TEXTURE_2D,et,Jt,he,dt,yt,de,Pt,_e);D.pixelStorei(D.UNPACK_ROW_LENGTH,ae),D.pixelStorei(D.UNPACK_IMAGE_HEIGHT,ln),D.pixelStorei(D.UNPACK_SKIP_PIXELS,ta),D.pixelStorei(D.UNPACK_SKIP_ROWS,cn),D.pixelStorei(D.UNPACK_SKIP_IMAGES,ja),et===0&&N.generateMipmaps&&D.generateMipmap(Se),bt.unbindTexture()},this.initRenderTarget=function(w){St.get(w).__webglFramebuffer===void 0&&Kt.setupRenderTarget(w)},this.initTexture=function(w){w.isCubeTexture?Kt.setTextureCube(w,0):w.isData3DTexture?Kt.setTexture3D(w,0):w.isDataArrayTexture||w.isCompressedArrayTexture?Kt.setTexture2DArray(w,0):Kt.setTexture2D(w,0),bt.unbindTexture()},this.resetState=function(){E=0,A=0,P=null,bt.reset(),ut.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return On}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorSpace=re._getDrawingBufferColorSpace(t),e.unpackColorSpace=re._getUnpackColorSpace()}}const tu=6378137,jv=6356752314245179e-9;function kr(n,t=!1){const e=n[0].index!==null,i=new Set(Object.keys(n[0].attributes)),a=new Set(Object.keys(n[0].morphAttributes)),r={},s={},o=n[0].morphTargetsRelative,l=new ve;let c=0;for(let h=0;h<n.length;++h){const u=n[h];let d=0;if(e!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const p in u.attributes){if(!i.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+p+'" attribute exists among all geometries, or in none of them.'),null;r[p]===void 0&&(r[p]=[]),r[p].push(u.attributes[p]),d++}if(d!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(o!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const p in u.morphAttributes){if(!a.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;s[p]===void 0&&(s[p]=[]),s[p].push(u.morphAttributes[p])}if(t){let p;if(e)p=u.index.count;else if(u.attributes.position!==void 0)p=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,p,h),c+=p}}if(e){let h=0;const u=[];for(let d=0;d<n.length;++d){const p=n[d].index;for(let g=0;g<p.count;++g)u.push(p.getX(g)+h);h+=n[d].attributes.position.count}l.setIndex(u)}for(const h in r){const u=eu(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,u)}for(const h in s){const u=s[h][0].length;if(u===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let d=0;d<u;++d){const p=[];for(let v=0;v<s[h].length;++v)p.push(s[h][v][d]);const g=eu(p);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(g)}}return l}function eu(n){let t,e,i,a=-1,r=0;for(let c=0;c<n.length;++c){const h=n[c];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=h.normalized),i!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(a===-1&&(a=h.gpuType),a!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*e}const s=new t(r),o=new De(s,e,i);let l=0;for(let c=0;c<n.length;++c){const h=n[c];if(h.isInterleavedBufferAttribute){const u=l/e;for(let d=0,p=h.count;d<p;d++)for(let g=0;g<e;g++){const v=h.getComponent(d,g);o.setComponent(d+u,g,v)}}else s.set(h.array,l);l+=h.count*e}return a!==void 0&&(o.gpuType=a),o}new L;function Yv(n){const{x:t,y:e,z:i}=n;n.x=i,n.y=t,n.z=e}function Zv(n){return-n+Math.PI/2}const nu=new um,ui=new L,nn=new L,Ho=new L,yn=new ee,Dn=new ee,iu=new ee,Vo=new ai,an=new gn,au=new L,ru=new L,su=new L,Fi=new L,ys=new Fr,Jv=1e-12,Qv=.1,Ms=0,ou=1,bs=2;class tx{constructor(t=1,e=1,i=1){this.name="",this.radius=new L(t,e,i)}intersectRay(t,e){return yn.makeScale(...this.radius).invert(),Vo.center.set(0,0,0),Vo.radius=1,ys.copy(t).applyMatrix4(yn),ys.intersectSphere(Vo,e)?(yn.makeScale(...this.radius),e.applyMatrix4(yn),e):null}getEastNorthUpFrame(t,e,i,a){return i.isMatrix4&&(a=i,i=0,console.warn('Ellipsoid: The signature for "getEastNorthUpFrame" has changed.')),this.getEastNorthUpAxes(t,e,au,ru,su),this.getCartographicToPosition(t,e,i,Fi),a.makeBasis(au,ru,su).setPosition(Fi)}getOrientedEastNorthUpFrame(t,e,i,a,r,s,o){return this.getObjectFrame(t,e,i,a,r,s,o,Ms)}getObjectFrame(t,e,i,a,r,s,o,l=bs){return this.getEastNorthUpFrame(t,e,i,yn),an.set(r,s,-a,"ZXY"),o.makeRotationFromEuler(an).premultiply(yn),l===ou?(an.set(Math.PI/2,0,0,"XYZ"),Dn.makeRotationFromEuler(an),o.multiply(Dn)):l===bs&&(an.set(-Math.PI/2,0,Math.PI,"XYZ"),Dn.makeRotationFromEuler(an),o.multiply(Dn)),o}getCartographicFromObjectFrame(t,e,i=bs){return i===ou?(an.set(-Math.PI/2,0,0,"XYZ"),Dn.makeRotationFromEuler(an).premultiply(t)):i===bs?(an.set(-Math.PI/2,0,Math.PI,"XYZ"),Dn.makeRotationFromEuler(an).premultiply(t)):Dn.copy(t),Fi.setFromMatrixPosition(Dn),this.getPositionToCartographic(Fi,e),this.getEastNorthUpFrame(e.lat,e.lon,0,yn).invert(),Dn.premultiply(yn),an.setFromRotationMatrix(Dn,"ZXY"),e.azimuth=-an.z,e.elevation=an.x,e.roll=an.y,e}getEastNorthUpAxes(t,e,i,a,r,s=Fi){this.getCartographicToPosition(t,e,0,s),this.getCartographicToNormal(t,e,r),i.set(-s.y,s.x,0).normalize(),a.crossVectors(r,i).normalize()}getAzElRollFromRotationMatrix(t,e,i,a,r=Ms){return console.warn('Ellipsoid: "getAzElRollFromRotationMatrix" is deprecated. Use "getCartographicFromObjectFrame", instead.'),this.getCartographicToPosition(t,e,0,Fi),iu.copy(i).setPosition(Fi),this.getCartographicFromObjectFrame(iu,a,r),delete a.height,delete a.lat,delete a.lon,a}getRotationMatrixFromAzElRoll(t,e,i,a,r,s,o=Ms){return console.warn('Ellipsoid: "getRotationMatrixFromAzElRoll" function has been deprecated. Use "getObjectFrame", instead.'),this.getObjectFrame(t,e,0,i,a,r,s,o),s.setPosition(0,0,0),s}getFrame(t,e,i,a,r,s,o,l=Ms){return console.warn('Ellipsoid: "getFrame" function has been deprecated. Use "getObjectFrame", instead.'),this.getObjectFrame(t,e,s,i,a,r,o,l)}getCartographicToPosition(t,e,i,a){this.getCartographicToNormal(t,e,ui);const r=this.radius;nn.copy(ui),nn.x*=r.x**2,nn.y*=r.y**2,nn.z*=r.z**2;const s=Math.sqrt(ui.dot(nn));return nn.divideScalar(s),a.copy(nn).addScaledVector(ui,i)}getPositionToCartographic(t,e){this.getPositionToSurfacePoint(t,nn),this.getPositionToNormal(t,ui);const i=Ho.subVectors(t,nn);return e.lon=Math.atan2(ui.y,ui.x),e.lat=Math.asin(ui.z),e.height=Math.sign(i.dot(t))*i.length(),e}getCartographicToNormal(t,e,i){return nu.set(1,Zv(t),e),i.setFromSpherical(nu).normalize(),Yv(i),i}getPositionToNormal(t,e){const i=this.radius;return e.copy(t),e.x/=i.x**2,e.y/=i.y**2,e.z/=i.z**2,e.normalize(),e}getPositionToSurfacePoint(t,e){const i=this.radius,a=1/i.x**2,r=1/i.y**2,s=1/i.z**2,o=t.x*t.x*a,l=t.y*t.y*r,c=t.z*t.z*s,h=o+l+c,u=Math.sqrt(1/h),d=nn.copy(t).multiplyScalar(u);if(h<Qv)return isFinite(u)?e.copy(d):null;const p=Ho.set(d.x*a*2,d.y*r*2,d.z*s*2);let g=(1-u)*t.length()/(.5*p.length()),v=0,m,f,y,x,_,T,E,A,P,S,M;do{g-=v,y=1/(1+g*a),x=1/(1+g*r),_=1/(1+g*s),T=y*y,E=x*x,A=_*_,P=T*y,S=E*x,M=A*_,m=o*T+l*E+c*A-1,f=o*P*a+l*S*r+c*M*s;const C=-2*f;v=m/C}while(Math.abs(m)>Jv);return e.set(t.x*y,t.y*x,t.z*_)}calculateHorizonDistance(t,e){const i=this.calculateEffectiveRadius(t);return Math.sqrt(2*i*e+e**2)}calculateEffectiveRadius(t){const e=this.radius.x,i=1-this.radius.z**2/e**2,a=t*Xe.DEG2RAD,r=Math.sin(a)**2;return e/Math.sqrt(1-i*r)}getPositionElevation(t){this.getPositionToSurfacePoint(t,nn);const e=Ho.subVectors(t,nn);return Math.sign(e.dot(t))*e.length()}closestPointToRayEstimate(t,e){return this.intersectRay(t,e)?e:(yn.makeScale(...this.radius).invert(),ys.copy(t).applyMatrix4(yn),nn.set(0,0,0),ys.closestPointToPoint(nn,e).normalize(),yn.makeScale(...this.radius),e.applyMatrix4(yn))}copy(t){return this.radius.copy(t.radius),this}clone(){return new this.constructor().copy(this)}}const io=new tx(tu,tu,jv);io.name="WGS84 Earth";new L;new L;new L;new Fr;new L;new L;new L;new ee;const Pc=37.46,lu={lat:34.99482,lon:135.785},Sd=new ee;io.getEastNorthUpFrame(lu.lat*Xe.DEG2RAD,lu.lon*Xe.DEG2RAD,Pc,Sd);const ex=new ee().makeRotationX(-Math.PI/2),wd=new ee().copy(ex).multiply(Sd.clone().invert()),nx=wd.clone().invert(),cu=new L,Ss={};function Te(n,t,e,i=new L){return io.getCartographicToPosition(n*Xe.DEG2RAD,t*Xe.DEG2RAD,e+Pc,i),i.applyMatrix4(wd)}function Ha(n,t={}){return cu.copy(n).applyMatrix4(nx),io.getPositionToCartographic(cu,Ss),t.lat=Ss.lat*Xe.RAD2DEG,t.lon=Ss.lon*Xe.RAD2DEG,t.height=Ss.height-Pc,t}function Xs(n,t){return(n+180)/360*2**t}function qs(n,t){const e=n*Xe.DEG2RAD;return(1-Math.log(Math.tan(e)+1/Math.cos(e))/Math.PI)/2*2**t}function dr(n,t){return n/2**t*360-180}function fr(n,t){const e=Math.PI-2*Math.PI*n/2**t;return Xe.RAD2DEG*Math.atan(Math.sinh(e))}const ix=12,wa=[];let Wo=0;function Td(){for(;Wo<ix&&wa.length;){let n=0;for(let e=1;e<wa.length;e++)wa[e].priority()<wa[n].priority()&&(n=e);const t=wa.splice(n,1)[0];Wo++,fetch(t.url,{mode:"cors"}).then(e=>{if(!e.ok)throw new Error(`${e.status} ${t.url}`);return e.blob()}).then(e=>createImageBitmap(e)).then(t.resolve,t.reject).finally(()=>{Wo--,Td()})}}function tc(n,t=()=>0){return new Promise((e,i)=>{wa.push({url:n,priority:t,resolve:e,reject:i}),Td()})}const ax=(n,t,e)=>`https://cyberjapandata.gsi.go.jp/xyz/dem_png/${n}/${t}/${e}.png`,hu={now:(n,t,e)=>`https://cyberjapandata.gsi.go.jp/xyz/seamlessphoto/${n}/${t}/${e}.jpg`,showa:(n,t,e)=>`https://cyberjapandata.gsi.go.jp/xyz/ort_USA10/${n}/${t}/${e}.png`},di=[3591,3593],fi=[1621,1623],pi=1,mi=14,qe=12,Ia=64,rx=[[17,1300],[16,3e3]],sx=[[16,2e3]],uu=1200,ox=[[1500,1],[4e3,2],[1/0,4]],Xo=new Map;function qo(n){if(!Xo.has(n)){const t=Ia,e=[];for(let i=0;i<t;i+=n)for(let a=0;a<t;a+=n){const r=i*(t+1)+a,s=r+n,o=r+n*(t+1),l=o+n;e.push(r,o,s,s,o,l)}Xo.set(n,new De(new Uint16Array(e),1))}return Xo.get(n)}function lx(n){const e=new OffscreenCanvas(256,256).getContext("2d",{willReadFrequently:!0});e.drawImage(n,0,0);const i=e.getImageData(0,0,256,256).data,a=new Float32Array(256*256);for(let r=0;r<a.length;r++){const s=i[r*4],o=i[r*4+1],l=i[r*4+2];let c=s*65536+o*256+l;c===8388608?c=0:c>8388608&&(c-=16777216),a[r]=c*.01}return a}const $o=new L,sr={};function cx(n){return n.onBeforeCompile=t=>{t.vertexShader=t.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vWorld;`).replace("#include <worldpos_vertex>",`#include <worldpos_vertex>
vWorld = (modelMatrix * vec4(transformed, 1.0)).xyz;`),t.fragmentShader=t.fragmentShader.replace("#include <common>",`#include <common>
				varying vec3 vWorld;
				float h21(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
				float vnoise(vec2 p) {
					vec2 i = floor(p), f = fract(p);
					f = f * f * (3.0 - 2.0 * f);
					return mix(mix(h21(i), h21(i + vec2(1, 0)), f.x), mix(h21(i + vec2(0, 1)), h21(i + vec2(1, 1)), f.x), f.y);
				}`).replace("#include <map_fragment>",`#include <map_fragment>
				{
					vec3 c = diffuseColor.rgb;
					// 暗い森の緑も拾えるよう、明るさに対する緑の割合で判定する
					float sum = c.r + c.g + c.b + 1e-3;
					float m = smoothstep(0.35, 0.41, c.g / sum) * smoothstep(0.03, 0.1, sum);
					float n = vnoise(vWorld.xz / 18.0) * 0.6 + vnoise(vWorld.xz / 70.0) * 0.4;
					// 赤・朱・橙・黄、ところどころ常緑樹
					vec3 red = vec3(0.85, 0.06, 0.05);
					vec3 orange = vec3(0.95, 0.38, 0.05);
					vec3 yellow = vec3(0.98, 0.72, 0.12);
					vec3 everg = vec3(0.16, 0.32, 0.12);
					vec3 a = n < 0.4 ? mix(red, orange, n / 0.4) : n < 0.62 ? mix(orange, yellow, (n - 0.4) / 0.22) : mix(yellow, everg, smoothstep(0.66, 0.9, n));
					float lum = dot(c, vec3(0.3, 0.59, 0.11));
					diffuseColor.rgb = mix(c, a * (0.35 + lum * 1.9), m * 0.9);
				}`)},n.customProgramCacheKey=()=>"autumn",n}class du{constructor(t,e,i){this.z=t,this.x=e,this.y=i,this.heights=new Float32Array((Ia+1)**2),this.mesh=null,this.baseTexture=null,this.hiTexture=null,this.hiLoading=!1,this.hiLevel=0;const a=dr(e+.5,t),r=fr(i+.5,t);this.center=Te(r,a,0)}sample(t,e){const i=Ia;t=Math.min(Math.max(t,0),i),e=Math.min(Math.max(e,0),i);const a=Math.min(Math.floor(t),i-1),r=Math.min(Math.floor(e),i-1),s=t-a,o=e-r,l=this.heights,c=l[r*(i+1)+a],h=l[r*(i+1)+a+1],u=l[(r+1)*(i+1)+a],d=l[(r+1)*(i+1)+a+1];return s+o<=1?c+(h-c)*s+(u-c)*o:d+(u-d)*(1-s)+(h-d)*(1-o)}}class hx{constructor(t,{era:e="now",mobile:i=!1}={}){this.hiRes=i?sx:rx,this.mobile=i,this.era=e,this.eraGen=0,this.group=new Re,this.group.name="terrain",t.add(this.group),this.fine=new Map,this.coarse=new Map,this.dem=new Map,this.player=new L}key(t,e,i){return`${t}/${e}/${i}`}async init(t=()=>{}){const e=[],i=2**(mi-qe);for(let o=di[0]*i;o<(di[1]+1)*i;o++)for(let l=fi[0]*i;l<(fi[1]+1)*i;l++){const c=new du(mi,o,l);this.fine.set(this.key(mi,o,l),c),e.push(c)}for(let o=di[0]-pi;o<=di[1]+pi;o++)for(let l=fi[0]-pi;l<=fi[1]+pi;l++){if(o>=di[0]&&o<=di[1]&&l>=fi[0]&&l<=fi[1])continue;const h=new du(qe,o,l);this.coarse.set(this.key(qe,o,l),h),e.push(h)}const a=new Set;for(const o of e)for(let l=-1;l<=1;l++)for(let c=-1;c<=1;c++)a.add(this.key(o.z,o.x+l,o.y+c));let r=0;const s=a.size+e.length;await Promise.all([...a].map(async o=>{const[l,c,h]=o.split("/").map(Number);try{const u=await tc(ax(l,c,h),()=>this.priority(l,c,h));this.dem.set(o,lx(u))}catch{}t(++r/s)}));for(const o of e)this.buildMesh(o);await Promise.all(e.map(async o=>{const l=o.z===mi?mi:qe+1;await this.loadPhoto(o,l).then(c=>{o.baseTexture=c,o.hiTexture||(o.mesh.material.map=c),o.mesh.material.color.set(16777215),o.mesh.material.needsUpdate=!0}).catch(()=>{}),t(++r/s)})),this.dem.clear(),this.ready=!0}priority(t,e,i){const a=dr(e+.5,t),r=fr(i+.5,t);return Te(r,a,0).distanceTo(this.player)*(t===qe?3:1)}demPixel(t,e,i){const a=Math.floor(e/256),r=Math.floor(i/256),s=this.dem.get(this.key(t,a,r));if(!s)return 0;const o=Math.min(255,Math.max(0,Math.floor(e-a*256))),l=Math.min(255,Math.max(0,Math.floor(i-r*256)));return s[l*256+o]}demSample(t,e,i){e-=.5,i-=.5;const a=Math.floor(e),r=Math.floor(i),s=e-a,o=i-r,l=this.demPixel(t,a,r),c=this.demPixel(t,a+1,r),h=this.demPixel(t,a,r+1),u=this.demPixel(t,a+1,r+1);return(l*(1-s)+c*s)*(1-o)+(h*(1-s)+u*s)*o}buildMesh(t){const e=Ia,i=new Float32Array((e+1)**2*3),a=new Float32Array((e+1)**2*2),r=new L,s=t.z===qe?4:0;for(let c=0;c<=e;c++)for(let h=0;h<=e;h++){const u=(t.x+h/e)*256,d=(t.y+c/e)*256,p=this.demSample(t.z,u,d),g=c*(e+1)+h;t.heights[g]=p,Te(fr(d/256,t.z),dr(u/256,t.z),p-s,r),i[g*3]=r.x,i[g*3+1]=r.y,i[g*3+2]=r.z,a[g*2]=h/e,a[g*2+1]=1-c/e}const o=new ve;o.setAttribute("position",new ne(i,3)),o.setAttribute("uv",new ne(a,2)),o.setIndex(qo(1)),o.computeVertexNormals(),t.step=this.mobile&&t.z===qe?4:1,t.step!==1&&o.setIndex(qo(t.step)),o.computeBoundingSphere();const l=cx(new Le({color:7043674}));t.mesh=new vt(o,l),t.mesh.matrixAutoUpdate=!1,t.mesh.updateMatrix(),t.mesh.receiveShadow=!0,this.group.add(t.mesh)}async loadPhoto(t,e,i=this.era){const a=2**(e-t.z),r=()=>t.center.distanceTo(this.player)*(t.z===qe?3:1),s=document.createElement("canvas");s.width=s.height=256*a;const o=s.getContext("2d");o.fillStyle="#8f8c80",o.fillRect(0,0,s.width,s.height);const l=[],c=i==="showa";for(let u=0;u<a;u++)for(let d=0;d<a;d++){const p=t.x*a+u,g=t.y*a+d,v=m=>tc(m,r).catch(()=>null);l.push(Promise.all([v(hu.now(e,p,g)),c?v(hu.showa(e,p,g)):null]).then(([m,f])=>{m&&o.drawImage(m,u*256,d*256),f&&(o.globalCompositeOperation=m?"luminosity":"source-over",o.drawImage(f,u*256,d*256),o.globalCompositeOperation="source-over",f.close()),m==null||m.close()}))}await Promise.all(l),c&&(o.globalCompositeOperation="soft-light",o.fillStyle="rgba(214, 170, 110, 0.35)",o.fillRect(0,0,s.width,s.height),o.globalCompositeOperation="source-over");const h=new Wn(s);return h.colorSpace=Fe,h.anisotropy=8,h}setEra(t){if(t===this.era)return;const e=this.era;this.era=t;const i=++this.eraGen,a=[...this.fine.values(),...this.coarse.values()].sort((r,s)=>r.center.distanceTo(this.player)-s.center.distanceTo(this.player));for(const r of a){if(!r.mesh)continue;r.bases??(r.bases={}),r.baseTexture&&(r.bases[e]=r.baseTexture),r.hiTexture&&(r.hiTexture.dispose(),r.hiTexture=null),r.hiLevel=0;const s=l=>{r.baseTexture=l,r.hiTexture||(r.mesh.material.map=l,r.mesh.material.needsUpdate=!0)};if(r.bases[t]){s(r.bases[t]);continue}r.mesh.material.map=r.bases[e],r.mesh.material.needsUpdate=!0;const o=r.z===mi?mi:qe+1;this.loadPhoto(r,o,t).then(l=>{r.bases[t]=l,i===this.eraGen&&(s(l),this.mobile&&r.bases[e]&&r.bases[e]!==l&&(r.bases[e].dispose(),delete r.bases[e]))}).catch(()=>{})}}desiredLevel(t){for(const[e,i]of this.hiRes)if(t<i)return e;return 0}setStep(t,e){t.step!==e&&(t.step=e,t.mesh.geometry.setIndex(qo(e)))}update(t){if(this.player.copy(t),!this.ready)return;if(this.updateCoarse(t),this.mobile)for(const a of this.fine.values()){const r=Math.hypot(a.center.x-t.x,a.center.z-t.z);this.setStep(a,ox.find(([s])=>r<s)[1])}let e=0;for(const a of this.fine.values())a.hiLoading&&e++;const i=[...this.fine.values()].map(a=>({c:a,d:Math.hypot(a.center.x-t.x,a.center.z-t.z)})).sort((a,r)=>a.d-r.d);for(const{c:a,d:r}of i){const s=this.desiredLevel(r);if(a.hiLevel&&s<a.hiLevel&&this.desiredLevel(r-uu)<a.hiLevel&&(a.hiTexture.dispose(),a.hiTexture=null,a.hiLevel=0,a.mesh.material.map=a.baseTexture,a.mesh.material.needsUpdate=!0),s>(a.hiLevel||0)&&!a.hiLoading&&e<3){a.hiLoading=!0,e++;const o=this.eraGen;this.loadPhoto(a,s).then(l=>{var h;if(a.hiLoading=!1,o!==this.eraGen){l.dispose();return}if(this.desiredLevel(Math.hypot(a.center.x-this.player.x,a.center.z-this.player.z)-uu)<s){l.dispose();return}(h=a.hiTexture)==null||h.dispose(),a.hiTexture=l,a.hiLevel=s,a.mesh.material.map=l,a.mesh.material.color.set(16777215),a.mesh.material.needsUpdate=!0})}}}heightAtWorld(t,e){$o.set(t,0,e),Ha($o,sr);const i=this.heightAt(sr.lat,sr.lon);return Te(sr.lat,sr.lon,i,$o).y}updateCoarse(t){for(const e of this.coarse.values()){const a=Math.max(0,Math.abs(e.center.x-t.x)-4900)+Math.max(0,Math.abs(e.center.z-t.z)-4900);if(a<1500&&!e.hiLevel&&!e.hiLoading){e.hiLoading=!0;const r=this.eraGen;this.loadPhoto(e,qe+3).then(s=>{if(e.hiLoading=!1,r!==this.eraGen){s.dispose();return}e.hiTexture=s,e.hiLevel=qe+3,e.mesh.material.map=s,e.mesh.material.color.set(16777215),e.mesh.material.needsUpdate=!0})}else a>4e3&&e.hiLevel&&(e.hiTexture.dispose(),e.hiTexture=null,e.hiLevel=0,e.mesh.material.map=e.baseTexture,e.mesh.material.needsUpdate=!0)}}heightAt(t,e){for(const[i,a]of[[mi,this.fine],[qe,this.coarse]]){const r=Xs(e,i),s=qs(t,i),o=Math.floor(r),l=Math.floor(s),c=a.get(this.key(i,o,l));if(c){const h=c.sample((r-o)*Ia,(s-l)*Ia);return i===qe?h-4:h}}return 0}bounds(){return{west:dr(di[0]-pi,qe),east:dr(di[1]+1+pi,qe),north:fr(fi[0]-pi,qe),south:fr(fi[1]+1+pi,qe)}}}const q=256;function ux(n){let t=n;return()=>(t=t*16807%2147483647,t/2147483647)}function dn(n,t,e,i,a,r,s=1){const o=ux(s);for(let l=0;l<i*a/40;l++){const c=o()<.5?0:255;n.fillStyle=`rgba(${c},${c},${c},${r*.15*o()})`;const h=2+o()*6;n.fillRect(t+o()*i,e+o()*a,h,h)}}function Ko(n,t,e,i,a,r="#ddd",s="#5b7590"){n.fillStyle=r,n.fillRect(t-4,e-4,i+8,a+8);const o=n.createLinearGradient(t,e,t+i,e+a);o.addColorStop(0,s),o.addColorStop(.5,"#9fb6cc"),o.addColorStop(1,s),n.fillStyle=o,n.fillRect(t,e,i,a)}const dx=[n=>{n.fillStyle="#e9e1d2",n.fillRect(0,0,q,q),n.fillStyle="#4a3324",n.fillRect(0,70,q,186),n.fillStyle="#6b4a33";for(let t=6;t<q;t+=12)n.fillRect(t,80,5,176);n.fillStyle="#3a281c",n.fillRect(0,60,q,14),n.fillRect(0,0,10,q),n.fillRect(q-10,0,10,q),n.fillStyle="#6d6a66",n.fillRect(0,q-14,q,14),dn(n,0,0,q,q,.12,3)},n=>{n.fillStyle="#ece6da",n.fillRect(0,0,q,q),n.fillStyle="#4a3324",n.fillRect(0,0,10,q),n.fillRect(q-10,0,10,q),n.fillRect(0,q-12,q,12),n.fillStyle="#5a4030",n.fillRect(70,90,116,70),n.fillStyle="#e9e1d2";for(let t=78;t<186;t+=18)n.fillRect(t,96,9,58);dn(n,0,0,q,q,.12,5)},n=>{n.fillStyle="#9a9894",n.fillRect(0,0,q,q),Ko(n,16,70,q-32,q-84,"#555","#3e5568"),n.fillStyle="#c33",n.fillRect(10,30,q-20,26),dn(n,0,0,q,q,.1,7)},n=>{n.fillStyle="#d8d8d6",n.fillRect(0,0,q,q),Ko(n,18,60,q-36,150,"#bfc3c7","#4f6a84"),n.fillStyle="#c9c9c7",n.fillRect(q/2-3,56,6,158),dn(n,0,0,q,q,.1,11)},n=>{n.fillStyle="#efe9df",n.fillRect(0,0,q,q),Ko(n,30,40,q-60,140,"#ccc","#6f8396"),n.fillStyle="#f7f5f0",n.fillRect(0,160,q,96),n.fillStyle="#cfcac0",n.fillRect(0,160,q,8),n.fillStyle="#b8b2a6",n.fillRect(0,q-6,q,6),dn(n,0,0,q,q,.1,13)},n=>{n.fillStyle="#f2ece0",n.fillRect(0,0,q,q),n.fillStyle="#7a3b22",n.fillRect(0,0,22,q),n.fillRect(q-22,0,22,q),n.fillRect(0,40,q,18),n.fillRect(0,170,q,14),n.fillStyle="#5a2a18",n.fillRect(0,q-20,q,20),dn(n,0,0,q,q,.1,17)},n=>{n.fillStyle="#c9ccd0",n.fillRect(0,0,q,q);for(let t=0;t<q;t+=16){const e=n.createLinearGradient(t,0,t+16,0);e.addColorStop(0,"#aeb2b8"),e.addColorStop(.5,"#e2e5e8"),e.addColorStop(1,"#aeb2b8"),n.fillStyle=e,n.fillRect(t,0,16,q)}dn(n,0,0,q,q,.12,19)},n=>fu(n,"#b3b8c0","#868c96",23),n=>{n.fillStyle="#b9b8b3",n.fillRect(0,0,q,q),dn(n,0,0,q,q,.25,29),n.strokeStyle="rgba(0,0,0,0.12)",n.lineWidth=2;for(let t=0;t<=q;t+=64)n.beginPath(),n.moveTo(t,0),n.lineTo(t,q),n.stroke(),n.beginPath(),n.moveTo(0,t),n.lineTo(q,t),n.stroke()},n=>{n.fillStyle="#8e9aa2",n.fillRect(0,0,q,q);for(let t=0;t<q;t+=32)n.fillStyle="rgba(255,255,255,0.25)",n.fillRect(t,0,4,q),n.fillStyle="rgba(0,0,0,0.15)",n.fillRect(t+4,0,3,q);dn(n,0,0,q,q,.12,31)},n=>fu(n,"#545961","#33373e",37,28),n=>{n.fillStyle="#d9d5cd",n.fillRect(0,0,q,q),dn(n,0,0,q,q,.15,41)},n=>{n.fillStyle="#f4f4f2",n.fillRect(0,0,q,q),n.strokeStyle="rgba(0,0,0,0.08)",n.lineWidth=3,n.strokeRect(0,0,q,q)},n=>{const t=n.createLinearGradient(0,0,q,q);t.addColorStop(0,"#f7d774"),t.addColorStop(.45,"#fff2b0"),t.addColorStop(.55,"#e0b23c"),t.addColorStop(1,"#c8962a"),n.fillStyle=t,n.fillRect(0,0,q,q),n.fillStyle="rgba(120,80,10,0.35)",n.fillRect(0,0,14,q),n.fillRect(q-14,0,14,q),n.fillRect(0,q-16,q,16),n.fillStyle="rgba(90,60,10,0.25)",n.fillRect(60,70,136,110)},n=>{n.fillStyle="#fbf6ec",n.fillRect(0,0,q,q),n.fillStyle="#e8432c",n.fillRect(0,0,30,q),n.fillRect(q-30,0,30,q),n.fillRect(0,30,q,20),n.fillRect(0,160,q,18),n.fillStyle="#f2c230",n.fillRect(0,50,q,6),n.fillStyle="#b52a1c",n.fillRect(0,q-18,q,18),dn(n,0,0,q,q,.08,43)},n=>{n.fillStyle="#7a4a2a",n.fillRect(0,0,q,q);for(let t=0;t<q;t+=10)n.fillStyle=t%20?"rgba(0,0,0,0.18)":"rgba(255,220,180,0.12)",n.fillRect(0,t,q,5);dn(n,0,0,q,q,.2,47)}];function fu(n,t,e,i,a=22){n.fillStyle=e,n.fillRect(0,0,q,q);for(let r=0;r<q;r+=a){const s=n.createLinearGradient(r,0,r+a,0);s.addColorStop(0,e),s.addColorStop(.45,t),s.addColorStop(1,e),n.fillStyle=s,n.fillRect(r,0,a,q)}n.fillStyle="rgba(0,0,0,0.25)";for(let r=0;r<q;r+=32)n.fillRect(0,r,q,3);dn(n,0,0,q,q,.12,i)}function fx(){const n=document.createElement("canvas");n.width=n.height=q*4;const t=n.getContext("2d");dx.forEach((i,a)=>{t.save(),t.translate(a%4*q,Math.floor(a/4)*q),t.beginPath(),t.rect(0,0,q,q),t.clip(),i(t),t.restore()});const e=new Wn(n);return e.colorSpace=Fe,e.flipY=!1,e.minFilter=xi,e.anisotropy=8,e}const Ht={HOUSE_GROUND:0,HOUSE_UPPER:1,SHOP_GROUND:2,OFFICE_UPPER:3,APARTMENT_UPPER:4,TEMPLE_WALL:5,FACTORY_WALL:6,KAWARA:7,CONCRETE_ROOF:8,METAL_ROOF:9,TEMPLE_ROOF:10,PLAIN_WALL:11,TOWER:12,GOLD:13,SHRINE_WALL:14,HIWADA:15},bn={HOUSE:0,BUILDING:1,SACRED:2,FACTORY:3,SHED:4,TOWER:5};function px(n,t,e){const i=new DataView(n),a=i.getUint32(4,!0),r=[];let s=8;for(let o=0;o<a;o++){const l=i.getUint8(s),c=i.getUint8(s+1),h=i.getUint8(s+2),u=i.getInt16(s+4,!0)/10,d=i.getUint16(s+6,!0)/10;s+=8;const p=new Float32Array(l*2);let g=1/0,v=1/0,m=-1/0,f=-1/0;for(let y=0;y<l;y++){const x=t+i.getInt16(s,!0)/10,_=e+i.getInt16(s+2,!0)/10;s+=4,p[y*2]=x,p[y*2+1]=_,g=Math.min(g,x),m=Math.max(m,x),v=Math.min(v,_),f=Math.max(f,_)}r.push({ring:p,type:c,storeys:h,base:u,height:d,minX:g,minZ:v,maxX:m,maxZ:f})}return r}function Ta(n,t){const e=Math.sin(n*12.9898+t*78.233)*43758.5453;return e-Math.floor(e)}function $s(n){let t=0;const e=n.length/2;for(let i=0;i<e;i++){const a=(i+1)%e;t+=n[i*2]*n[a*2+1]-n[a*2]*n[i*2+1]}return t/2}function Cr(n){const t=[];for(let o=0;o<n.length;o+=2)t.push([n[o],n[o+1]]);t.sort((o,l)=>o[0]-l[0]||o[1]-l[1]);const e=(o,l,c)=>(l[0]-o[0])*(c[1]-o[1])-(l[1]-o[1])*(c[0]-o[0]),i=[],a=[];for(const o of t){for(;i.length>=2&&e(i[i.length-2],i[i.length-1],o)<=0;)i.pop();i.push(o)}for(let o=t.length-1;o>=0;o--){const l=t[o];for(;a.length>=2&&e(a[a.length-2],a[a.length-1],l)<=0;)a.pop();a.push(l)}const r=i.slice(0,-1).concat(a.slice(0,-1));let s=null;for(let o=0;o<r.length;o++){const l=r[o],c=r[(o+1)%r.length];let h=c[0]-l[0],u=c[1]-l[1];const d=Math.hypot(h,u);if(d<1e-6)continue;h/=d,u/=d;let p=1/0,g=-1/0,v=1/0,m=-1/0;for(const y of r){const x=y[0]*h+y[1]*u,_=-y[0]*u+y[1]*h;p=Math.min(p,x),g=Math.max(g,x),v=Math.min(v,_),m=Math.max(m,_)}const f=(g-p)*(m-v);if(!s||f<s.area){const y=(p+g)/2,x=(v+m)/2;s={area:f,cx:y*h-x*u,cz:y*u+x*h,ux:h,uz:u,hu:(g-p)/2,hv:(m-v)/2}}}return s?(s.hv>s.hu&&(s={...s,ux:-s.uz,uz:s.ux,hu:s.hv,hv:s.hu}),s):null}function mx(n,t,e){const i=t[0]-n[0],a=t[1]-n[1],r=t[2]-n[2],s=e[0]-n[0],o=e[1]-n[1],l=e[2]-n[2];return[a*l-r*o,r*s-i*l,i*o-a*s]}class gx{constructor(){this.pos=[],this.nrm=[],this.uv=[],this.col=[],this.cell=[]}tri(t,e,i,a,r,s,o,l,c=null){if(c){const _=mx(t,e,i),T=(t[0]+e[0]+i[0])/3-c[0],E=(t[1]+e[1]+i[1])/3-c[1],A=(t[2]+e[2]+i[2])/3-c[2];_[0]*T+_[1]*E+_[2]*A<0&&([e,i]=[i,e],[r,s]=[s,r])}const h=e[0]-t[0],u=e[1]-t[1],d=e[2]-t[2],p=i[0]-t[0],g=i[1]-t[1],v=i[2]-t[2];let m=u*v-d*g,f=d*p-h*v,y=h*g-u*p;const x=Math.hypot(m,f,y)||1;m/=x,f/=x,y/=x;for(const[_,T]of[[t,a],[e,r],[i,s]])this.pos.push(_[0],_[1],_[2]),this.nrm.push(m,f,y),this.uv.push(T[0],T[1]),this.col.push(l[0],l[1],l[2]),this.cell.push(o)}quad(t,e,i,a,r,s,o,l,c,h,u=null){this.tri(t,e,i,r,s,o,c,h,u),this.tri(t,i,a,r,o,l,c,h,u)}walls(t,e,i,a,r,s,o,l=null,c=0,h=e){const u=t.length/2;let d=0;for(let p=0;p<u;p++){const g=(p+1)%u,v=t[p*2],m=t[p*2+1],f=t[g*2],y=t[g*2+1],x=Math.hypot(f-v,y-m),_=Math.max(1,Math.round(x/a)),T=d+_,E=(A,P,S,M)=>{const C=(A-h)/r-M,U=(P-h)/r-M;this.quad([v,A,m],[f,A,y],[f,P,y],[v,P,m],[d,C],[T,C],[T,U],[d,U],S,o)};l!==null&&i-h>c+.5?(E(e,h+c,l,0),E(h+c,i,s,c/r)):E(e,i,l??s,0),d=T%64}}flatRoof(t,e,i,a,r=8){const s=t.length/2,o=[];for(let c=0;c<s;c++)o.push(new Bt(t[c*2],t[c*2+1]));let l;try{l=Ac.triangulateShape(o,[])}catch{return}for(const[c,h,u]of l){const d=o[c],p=o[h],g=o[u],v=[d.x,e,d.y],m=[p.x,e,p.y],f=[g.x,e,g.y],y=(m[2]-v[2])*(f[0]-v[0])-(m[0]-v[0])*(f[2]-v[2]),x=_=>[_[0]/r,_[2]/r];y>0?this.tri(v,m,f,x(v),x(m),x(f),i,a):this.tri(v,f,m,x(v),x(f),x(m),i,a)}}pitchedRoof(t,e,i,a,r,s,o,l,c){const{cx:h,cz:u,ux:d,uz:p}=t,g=t.hu+a,v=t.hv+a,m=-p,f=d,y=(O,B,W)=>[h+d*O+m*B,W,u+p*O+f*B],x=e+i,_=r==="gable"?g:Math.max(0,g-v),T=Math.hypot(v,i),E=1.2,A=[h,e-100,u];for(const O of[1,-1]){const B=y(-g*O,O*v,e),W=y(g*O,O*v,e),k=y(_*O,0,x),Z=y(-_*O,0,x);this.quad(B,W,k,Z,[0,0],[2*g/E,0],[(g+_)/E,T/1.5],[(g-_)/E,T/1.5],s,o,A)}if(r==="gable")for(const O of[1,-1]){const B=y(O*t.hu,-O*t.hv,e),W=y(O*t.hu,O*t.hv,e),k=y(O*t.hu,0,x);this.tri(B,W,k,[0,0],[2*t.hv/3.6,0],[t.hv/3.6,i/3],l,c,[h,e,u])}else{const O=Math.hypot(g-_,i);for(const B of[1,-1]){const W=y(B*g,-B*v,e),k=y(B*g,B*v,e),Z=y(B*_,0,x);this.tri(W,k,Z,[0,0],[2*v/E,0],[v/E,O/1.5],s,o,A)}}const P=[.3,.27,.24],S=y(-g,-v,e),M=y(g,-v,e),C=y(g,v,e),U=y(-g,v,e);this.quad(S,M,C,U,[0,0],[0,0],[0,0],[0,0],Ht.PLAIN_WALL,P,[h,e+100,u])}toArrays(){return{position:new Float32Array(this.pos),normal:new Float32Array(this.nrm),uv:new Float32Array(this.uv),color:new Float32Array(this.col),cell:new Float32Array(this.cell)}}}const ec=Math.PI/180,Qi=13,_x=(n,t,e)=>[t[0]+(e[0]-t[0])*n,t[1]+(e[1]-t[1])*n,t[2]+(e[2]-t[2])*n],ws=[[1,.78,.82],[.75,.93,.86],[.78,.88,1],[1,.96,.7],[.88,.8,1],[1,.86,.7],[1,1,1],[.82,1,.75],[1,.9,.95]],vx=[[.55,.72,1.3],[1.45,.72,.55],[.7,1.2,.78],[.6,1.15,1.15],[1.05,.75,1.3],[1.5,.62,.62],[1.5,1.05,.5],[.9,.95,1.05]],pu=[[1.1,.6,.65],[.6,.88,1.15],[.65,1.05,.75],[1.15,1,.5],[.9,.75,1.15],[1.15,.8,.55],[1.05,1.05,1.05],[.6,1.05,1.05]],Oi=(n,t)=>n[Math.floor(t*n.length)%n.length],xx=[[.95,.92,.86],[.78,.66,.55],[.9,.86,.78],[.7,.58,.48]],yx=[[.75,.77,.8],[.65,.67,.7],[.82,.83,.85]];function Ed(n){return n.type===bn.TOWER?null:n.type===bn.SACRED||n.height<=14?n.height:7+Ta(n.ring[0],n.ring[1])*6}function Mx(n,t,e=[],i=null,a="now",r=50){const s=new gx,o=a==="showa",l=bx(n,e,i);for(const c of l.free)gu(s,c,null);for(const c of n){if(c.skip)continue;if(c.landmark){gu(s,c.landmark,c);continue}const h=Math.abs($s(c.ring)),u=Ta(c.ring[0],c.ring[1]),d=o?Ed(c):c.height;if(d===null)continue;const p=c.base+d,g=c.base-Qi,v=c.base,m=c.ring;let f=c.type;switch(o&&(f===bn.BUILDING||f===bn.FACTORY)&&(f=bn.HOUSE),f){case bn.HOUSE:{const y=Cr(m),x=y?h/(4*y.hu*y.hv):0,_=Oi(o?xx:ws,u),T=Oi(o?yx:vx,Ta(u,3.1));if(y&&x>.82&&y.hv>1.5){const E=24*ec,A=Math.min(y.hv*Math.tan(E),Math.max(1.2,d*.45)),P=Math.max(c.base+2.4,p-A);s.walls(m,g,P,3.6,3,Ht.HOUSE_UPPER,_,Ht.HOUSE_GROUND,3,v);const S=y.hu/y.hv>1.5||u>.55?"gable":"hip";s.pitchedRoof(y,P,p-P,.45,S,Ht.KAWARA,T,Ht.HOUSE_UPPER,_)}else s.walls(m,g,p,3.6,3,Ht.HOUSE_UPPER,_,Ht.HOUSE_GROUND,3,v),s.flatRoof(m,p,Ht.KAWARA,T,1.2);break}case bn.SACRED:{const y=Cr(m),x=y?y.hv*2:10;if(y&&c.height>x*2.2&&y.hu/y.hv<1.3){Pd(s,y,c.base,c.height,{tiers:5,wall:"wood"});break}const _=_x(u,[.7,.72,.78],[.55,.57,.62]);if(y&&h/(4*y.hu*y.hv)>.8){const T=33*ec,E=Math.min(y.hv*Math.tan(T),c.height*.6),A=Math.max(c.base+2.5,p-E);s.walls(m,g,A,3,3.5,Ht.TEMPLE_WALL,[1,1,1],null,0,v);const P=Math.min(3,.8+y.hv*.15);s.pitchedRoof(y,A,p-A,P,"hip",Ht.TEMPLE_ROOF,_)}else s.walls(m,g,p,3,3.5,Ht.TEMPLE_WALL,[1,1,1],null,0,v),s.flatRoof(m,p,Ht.TEMPLE_ROOF,_,1.2);break}case bn.FACTORY:{const y=Oi(ws,u);s.walls(m,g,p,4,4,Ht.FACTORY_WALL,y,null,0,v),s.flatRoof(m,p,Ht.METAL_ROOF,Oi(pu,Ta(u,1.7)),6);break}case bn.SHED:{const y=Oi(ws,u);s.walls(m,g,p,3,2.5,Ht.PLAIN_WALL,y,null,0,v),s.flatRoof(m,p,Ht.METAL_ROOF,[.6,.6,.62],6);break}case bn.TOWER:{Ld(s,m,c.base,c.height);break}default:{const y=u>.6&&c.height<45,x=Oi(ws,Ta(u,y?2.2:5.3));s.walls(m,g,p,3.2,3.3,y?Ht.APARTMENT_UPPER:Ht.OFFICE_UPPER,x,Ht.SHOP_GROUND,3.6,v),s.flatRoof(m,p,Ht.CONCRETE_ROOF,Oi(pu,Ta(u,9.1)),8)}}}return s.toArrays()}function mu(n,t,e){let i=!1;const a=e.length/2;for(let r=0,s=a-1;r<a;s=r++){const o=e[r*2],l=e[r*2+1],c=e[s*2],h=e[s*2+1];l>t!=h>t&&n<(c-o)*(t-l)/(h-l)+o&&(i=!i)}return i}function bx(n,t,e){const i=[];for(const a of t){const r=!e||a.x>=e.x0&&a.x<e.x1&&a.z>=e.z0&&a.z<e.z1;let s=null,o=1/0;if(a.kind==="pagoda"){for(const l of n){if(l.landmark||l.type!==bn.SACRED||l.height<12)continue;const c=(l.minX+l.maxX)/2,h=(l.minZ+l.maxZ)/2;if(Math.hypot(c-a.x,h-a.z)>40)continue;const u=Cr(l.ring);!u||u.hu/u.hv>1.4||l.height<u.hv*2*1.05||-l.height<o&&(o=-l.height,s=l)}if(s){s.landmark=a;continue}}for(const l of n){if(l.landmark||l.type===bn.SHED||a.x<l.minX-40||a.x>l.maxX+40||a.z<l.minZ-40||a.z>l.maxZ+40)continue;const c=Math.abs($s(l.ring));if(c<25)continue;let h;if(mu(a.x,a.z,l.ring))h=-c;else{const u=(l.minX+l.maxX)/2,d=(l.minZ+l.maxZ)/2,p=Math.hypot(u-a.x,d-a.z);if(p>30)continue;h=p*100-c}h<o&&(o=h,s=l)}if(s&&(a.kind==="pagoda"||a.kind==="kinkaku"||a.kind==="ginkaku"||a.kind==="gate")&&a.free){const l=Cr(s.ring);l&&l.hu/l.hv<(a.kind==="gate"?4:1.6)&&Math.abs(l.hv*2-(a.free.d??a.free.w))<(a.free.d??a.free.w)*.8||(mu(a.x,a.z,s.ring)&&Math.abs($s(s.ring))<1500&&(s.skip=!0),s=null)}s?s.landmark=a:a.free&&r&&i.push(a)}return{free:i}}const Ks={gray:[Ht.TEMPLE_ROOF,[.75,.77,.82]],hiwada:[Ht.HIWADA,[1,1,1]],green:[Ht.TEMPLE_ROOF,[.55,1.35,1.05]]},Va={wood:[Ht.TEMPLE_WALL,[.85,.72,.6]],vermilion:[Ht.SHRINE_WALL,[1,1,1]],white:[Ht.TEMPLE_WALL,[1.05,1.05,1.05]]};function gu(n,t,e){var s;let i,a,r;if(e){if(i=Cr(e.ring),a=e.base,r=e.height,!i)return}else{const o=(t.free.deg??0)*ec;i={cx:t.x,cz:t.z,ux:Math.cos(o),uz:Math.sin(o),hu:(t.free.w??10)/2,hv:(t.free.d??t.free.w??10)/2},i.hv>i.hu&&(i={...i,ux:-i.uz,uz:i.ux,hu:i.hv,hv:i.hu}),a=t.y,r=t.free.h}switch((s=t.free)!=null&&s.h&&t.kind!=="hall"&&t.kind!=="shrine"&&(r=Math.max(r,t.free.h*.8)),t.kind){case"pagoda":return Pd(n,i,a,r,t);case"gate":return wx(n,i,a,Math.max(r,10),t);case"kinkaku":return Tx(n,i,a,Math.max(r,11));case"ginkaku":return Ex(n,i,a,Math.max(r,8));case"tower":return Ld(n,e.ring,a,r);case"shrine":return Sx(n,i,a,Math.max(r,8),t);default:return Cd(n,i,a,Math.max(r,8),t)}}function pn(n,t,e=t){return{...n,hu:n.hu*t,hv:n.hv*e}}function Ad(n,t,e,i){n.walls(sn(pn(t,1)),e-Qi,e+i,2,2,Ht.PLAIN_WALL,[.82,.8,.76]),n.flatRoof(sn(t),e+i,Ht.PLAIN_WALL,[.78,.76,.72],4)}function Rd(n,t,e,i,a,r){const[s,o]=Ks[r]??Ks.gray;n.pitchedRoof(t,e,i*.62,a,"hip",s,o);const l=pn(t,.82,.5);n.pitchedRoof(l,e+i*.5,i*.5,.2,"gable",s,o,s,o)}function Cd(n,t,e,i,a){const[r,s]=Va[a.wall]??Va.wood,o=Math.min(1.6,i*.08);Ad(n,pn(t,1.02),e,o);const l=pn(t,.88),c=e+o+Math.max(4,i*.4);n.walls(sn(l),e+o,c,3.2,3.6,r,s);const h=Math.max(3,e+i-c);Rd(n,l,c,h,Math.min(5,1.5+l.hv*.22),a.roof)}function Sx(n,t,e,i,a){Cd(n,t,e,i,{...a,wall:"vermilion"})}function wx(n,t,e,i,a){const[r,s]=Va[a.wall]??Va.vermilion,[o,l]=Ks[a.roof]??Ks.gray,c=i,h=pn(t,.8);n.walls(sn(h),e-Qi,e+c*.34,2.4,3.5,r,s),n.pitchedRoof(h,e+c*.34,c*.08,Math.max(1,t.hv*.35),"hip",o,l);const u=pn(t,.72);n.walls(sn(u),e+c*.4,e+c*.62,2.4,3.5,r,s),Rd(n,u,e+c*.62,c*.38,Math.max(1.2,t.hv*.45),a.roof)}function Pd(n,t,e,i,a){const r=a.tiers??5,[s,o]=Va[a.wall]??Va.wood,l=Math.max(t.hu,t.hv),c={...t,hu:l,hv:l},h=i*.24,u=i-h,d=u/r,p=[.55,.56,.6];Ad(n,pn(c,1.25),e,1.2);for(let m=0;m<r;m++){const f=l*(1-m*(.4/r)),y=e+1.2+m*d,x={...t,hu:f*.6,hv:f*.6};n.walls(sn(x),y-(m?.5:Qi),y+d*.5,1.8,2.8,s,o.map(_=>_*.75)),n.pitchedRoof(x,y+d*.5,d*.4,f*.95,"hip",Ht.TEMPLE_ROOF,p)}const g=e+1.2+u,v=Math.max(.25,l*.05);n.walls(sn({...t,hu:v,hv:v}),g-1.5,g+h,1,2,Ht.METAL_ROOF,[.45,.38,.28]);for(let m=0;m<9;m++){const f=g+h*(.15+m*.07);n.walls(sn({...t,hu:v*3,hv:v*3}),f,f+h*.025,1,1,Ht.METAL_ROOF,[.55,.45,.25])}}function Tx(n,t,e,i){const a=pn(t,.9),r=[Ht.HIWADA,[.75,.68,.62]];n.walls(sn(a),e-Qi,e+i*.3,2.5,3,Ht.TEMPLE_WALL,[.95,.85,.7]),n.pitchedRoof(a,e+i*.3,i*.06,1.2,"hip",r[0],r[1]),n.walls(sn(pn(a,.95)),e+i*.36,e+i*.58,2.5,3,Ht.GOLD,[1.25,1.2,1.1]),n.pitchedRoof(pn(a,.95),e+i*.58,i*.06,1.1,"hip",r[0],r[1]);const s=pn(a,.62);n.walls(sn(s),e+i*.64,e+i*.8,2,3,Ht.GOLD,[1.25,1.2,1.1]),n.pitchedRoof(s,e+i*.8,i*.2,1.1,"hip",r[0],r[1]),n.walls(sn({...t,hu:.5,hv:.3}),e+i,e+i+1.6,1,1,Ht.GOLD,[1.3,1.25,1.1])}function Ex(n,t,e,i){const a=pn(t,.9);n.walls(sn(a),e-Qi,e+i*.38,2.5,3,Ht.TEMPLE_WALL,[.7,.6,.5]),n.pitchedRoof(a,e+i*.38,i*.08,1.1,"hip",Ht.HIWADA,[.7,.65,.6]);const r=pn(a,.7);n.walls(sn(r),e+i*.46,e+i*.72,2,3,Ht.TEMPLE_WALL,[.45,.4,.38]),n.pitchedRoof(r,e+i*.72,i*.28,1.2,"hip",Ht.HIWADA,[.7,.65,.6])}function sn(n){const{cx:t,cz:e,ux:i,uz:a,hu:r,hv:s}=n,o=-a,l=i,c=new Float32Array(8);if([[-1,-1],[1,-1],[1,1],[-1,1]].forEach(([h,u],d)=>{c[d*2]=t+i*h*r+o*u*s,c[d*2+1]=e+a*h*r+l*u*s}),$s(c)>0){const h=new Float32Array(8);for(let u=0;u<4;u++)h[u*2]=c[(3-u)*2],h[u*2+1]=c[(3-u)*2+1];return h}return c}function Ld(n,t,e,i){let a=0,r=0;const s=t.length/2;for(let d=0;d<s;d++)a+=t[d*2],r+=t[d*2+1];a/=s,r/=s;const o=Math.min(31,i*.25);n.walls(t,e-Qi,e+o,3.2,3.3,Ht.OFFICE_UPPER,[1,1,1],Ht.SHOP_GROUND,4),n.flatRoof(t,e+o,Ht.CONCRETE_ROOF,[.9,.9,.9]);const l=16,c=[[0,6.5],[.55,4.5],[.72,4.2],[.74,7.5],[.84,7.5],[.86,3.5],[.97,1.2],[1,.3]],h=e+o,u=e+i;for(let d=0;d<c.length-1;d++){const[p,g]=c[d],[v,m]=c[d+1],f=h+(u-h)*p,y=h+(u-h)*v,x=d===3?Ht.OFFICE_UPPER:Ht.TOWER,_=d>=5?d%2?[1,.3,.25]:[1,1,1]:[1,1,1];for(let T=0;T<l;T++){const E=T/l*Math.PI*2,A=(T+1)/l*Math.PI*2;n.quad([a+Math.cos(E)*g,f,r+Math.sin(E)*g],[a+Math.cos(A)*g,f,r+Math.sin(A)*g],[a+Math.cos(A)*m,y,r+Math.sin(A)*m],[a+Math.cos(E)*m,y,r+Math.sin(E)*m],[T/2,0],[(T+1)/2,0],[(T+1)/2,(y-f)/3.3],[T/2,(y-f)/3.3],x,_,[a,(f+y)/2,r])}}}const ya=50;function Ax(){const n=new Le({vertexColors:!0,map:fx()});return n.onBeforeCompile=t=>{t.vertexShader=t.vertexShader.replace("#include <common>",`#include <common>
attribute float cell;
varying float vCell;
varying vec2 vTile;`).replace("#include <uv_vertex>",`#include <uv_vertex>
vCell = cell;
vTile = uv;`),t.fragmentShader=t.fragmentShader.replace("#include <common>",`#include <common>
varying float vCell;
varying vec2 vTile;`).replace("#include <map_fragment>",`
				{
					// アトラスの中の1セルを繰り返し貼る (ミップマップの継ぎ目が出ないよう微分は元の座標から)
					float col = mod(vCell, 4.0);
					float row = floor(vCell / 4.0 + 0.001);
					vec2 f = vec2(fract(vTile.x), 1.0 - fract(vTile.y));
					vec2 auv = (vec2(col, row) + 0.03 + f * 0.94) / 4.0;
					vec2 dx = dFdx(vTile) * (0.94 / 4.0);
					vec2 dy = dFdy(vTile) * (0.94 / 4.0);
					vec4 texel = textureGrad(map, auv, dx, dy);
					diffuseColor *= texel;
				}
			`)},n}const Rx=[["#f5c61e","#ffd84a","#e8b10c"],["#d8301c","#ee5a24","#c21f2c"],["#d07a26","#b85c1c","#e0962e"]],Cx=new eo(2.4,1).scale(1,1.25,1).translate(0,5.2,0),Px=new eo(2.4,0).scale(1,1.25,1).translate(0,5.2,0),Lx=new Xt(.22,.3,3.6,6).translate(0,1.8,0),Dx=new Le({color:16777215,flatShading:!0}),Ix=new Le({color:5914155});function Ux(n){for(const t of Object.values(n.attributes))t.onUpload(function(){this.array=null})}class Nx{constructor(t,e,{near:i=1400,far:a=3800,era:r="now",lite:s=!1}={}){this.far=a,this.lite=s,this.releaseDist=a+1e3,this.era=r,this.landmarks=null,this.near=i,this.group=new Re,this.group.name="buildings",t.add(this.group),this.baseUrl=e,this.material=Ax(),this.chunks=new Map,this.chunkSize=1e3,this.worker=new Worker(new URL(""+new URL("buildingWorker-ByTVu8NV.js",import.meta.url).href,import.meta.url),{type:"module"}),this.jobs=new Map,this.jobId=0,this.worker.onmessage=o=>{const l=this.jobs.get(o.data.id);this.jobs.delete(o.data.id),l==null||l(o.data.arrays,o.data.sphere)},this.busy=0}async init(){this.treeUrl=this.baseUrl.replace(/buildings\/$/,"trees/");try{this.treeIndex=new Set(await(await fetch(`${this.treeUrl}index.json`)).json())}catch{this.treeIndex=new Set}const e=await(await fetch(`${this.baseUrl}index.json`)).json();this.chunkSize=e.chunk;for(const[i,a,r]of e.chunks)this.chunks.set(`${i}_${a}`,{cx:i,cz:a,count:r,x:(i+.5)*e.chunk,z:(a+.5)*e.chunk,buffer:null,list:null,grid:null,loading:!1,mesh:null,lod:-1,building:!1})}build(t,e){t.building=!0,this.busy++;const i=++this.jobId,a=t.cx*this.chunkSize,r=t.cz*this.chunkSize,s=this.chunkSize,o=this.era,l=this.landmarks.filter(c=>c.x>a-60&&c.x<a+s+60&&c.z>r-60&&c.z<r+s+60&&!(o==="showa"&&c.kind==="tower"));this.worker.postMessage({id:i,buffer:t.buffer.slice(0),ox:a,oz:r,size:s,detail:e,landmarks:l,era:o,minArea:this.lite?70:50}),this.jobs.set(i,(c,h)=>{if(this.busy--,t.building=!1,!t.buffer)return;const u=new ve;u.setAttribute("position",new De(c.position,3)),u.setAttribute("normal",new De(c.normal,3)),u.setAttribute("uv",new De(c.uv,2)),u.setAttribute("color",new De(c.color,3)),u.setAttribute("cell",new De(c.cell,1)),u.boundingSphere=new ai(new L(h[0],h[1],h[2]),h[3]),Ux(u);const d=new vt(u,this.material);d.castShadow=!0,d.receiveShadow=!0,d.matrixAutoUpdate=!1,t.mesh&&(this.group.remove(t.mesh),t.mesh.geometry.dispose()),t.mesh=d,t.lod=o===this.era?e:-1,this.group.add(d)})}setEra(t){if(t!==this.era){this.era=t;for(const e of this.chunks.values())e.mesh&&(e.lod=-1);this.lastUpdate=0}}async load(t){t.loading=!0;try{const e=await fetch(`${this.baseUrl}${t.cx}_${t.cz}.bin`);if(t.buffer=await e.arrayBuffer(),t.list=px(t.buffer,t.cx*this.chunkSize,t.cz*this.chunkSize),t.grid=new Map,t.list.forEach((i,a)=>{for(let r=Math.floor(i.minX/ya);r<=Math.floor(i.maxX/ya);r++)for(let s=Math.floor(i.minZ/ya);s<=Math.floor(i.maxZ/ya);s++){const o=`${r}_${s}`;t.grid.has(o)||t.grid.set(o,[]),t.grid.get(o).push(a)}}),this.treeIndex.has(`${t.cx}_${t.cz}`)){const i=await fetch(`${this.treeUrl}${t.cx}_${t.cz}.bin`);t.trees=await i.arrayBuffer()}}catch(e){console.warn("building chunk",t.cx,t.cz,e)}t.loading=!1}release(t){this.removeTrees(t),t.trees=null,t.mesh&&(this.group.remove(t.mesh),t.mesh.geometry.dispose()),t.mesh=null,t.lod=-1,t.buffer=null,t.list=null,t.grid=null}addStandalone(t){const e=Mx([],1,t,null,this.era),i=new ve;for(const[r,s]of[["position",3],["normal",3],["uv",2],["color",3],["cell",1]])i.setAttribute(r,new De(e[r],s));i.computeBoundingSphere();const a=new vt(i,this.material);a.castShadow=a.receiveShadow=!0,this.group.add(a)}setLandmarks(t,e){this.landmarks=t,this.heightAtWorld=e}buildTrees(t){const e=new DataView(t.trees),i=e.getUint32(4,!0),a=new Si(this.lite?Px:Cx,Dx,i),r=new Si(Lx,Ix,i),s=new fe,o=new Dt;for(let l=0;l<i;l++){const c=t.cx*this.chunkSize+e.getInt16(8+l*6,!0)/10,h=t.cz*this.chunkSize+e.getInt16(10+l*6,!0)/10,u=e.getUint8(12+l*6)%3,d=Math.abs(Math.sin(c*12.9898+h*78.233)*43758.5453)%1;s.position.set(c,this.heightAtWorld(c,h)-.2,h),s.rotation.y=d*6.28,s.scale.setScalar(.8+d*.5),s.updateMatrix(),a.setMatrixAt(l,s.matrix),r.setMatrixAt(l,s.matrix),a.setColorAt(l,o.set(Rx[u][Math.floor(d*3)]))}for(const l of[a,r])l.castShadow=!0,l.receiveShadow=!0,l.computeBoundingSphere(),this.group.add(l);t.treeMeshes=[a,r]}removeTrees(t){for(const e of t.treeMeshes??[])this.group.remove(e),e.dispose();t.treeMeshes=null}update(t){if(!this.landmarks)return;const e=performance.now();if(e-(this.lastUpdate??0)<250)return;this.lastUpdate=e;const i=[...this.chunks.values()].map(a=>({c:a,d:Math.max(0,Math.hypot(a.x-t.x,a.z-t.z)-this.chunkSize*.5)})).sort((a,r)=>a.d-r.d);for(const{c:a,d:r}of i){if(r>this.releaseDist){(a.buffer||a.mesh)&&this.release(a);continue}if(r>this.far*(this.lite?.45:.7)?this.removeTrees(a):a.trees&&!a.treeMeshes&&this.buildTrees(a),r>this.far){a.mesh&&(this.group.remove(a.mesh),a.mesh.geometry.dispose(),a.mesh=null,a.lod=-1);continue}if(!a.buffer){a.loading||this.load(a);continue}const s=r<this.near?1:0;a.lod!==s&&!a.building&&this.busy<2&&this.build(a,s)}}readyAround(t,e){let i=0,a=0;for(const r of this.chunks.values())Math.hypot(r.x-t.x,r.z-t.z)<e&&(i++,r.mesh&&a++);return i?a/i:1}inside(t,e,i){return this.hit({x:t,y:i,z:e},0)}hit(t,e=.6){const i=this.chunks.get(`${Math.floor(t.x/this.chunkSize)}_${Math.floor(t.z/this.chunkSize)}`);if(!(i!=null&&i.grid))return!1;const a=i.grid.get(`${Math.floor(t.x/ya)}_${Math.floor(t.z/ya)}`);if(!a)return!1;for(const r of a){const s=i.list[r],o=this.era==="showa"?Ed(s):s.height;if(o!==null&&!(t.y>s.base+o+e||t.y<s.base-3)&&!(t.x<s.minX-e||t.x>s.maxX+e||t.z<s.minZ-e||t.z>s.maxZ+e)&&Fx(t.x,t.z,s.ring))return!0}return!1}}function Fx(n,t,e){let i=!1;const a=e.length/2;for(let r=0,s=a-1;r<a;s=r++){const o=e[r*2],l=e[r*2+1],c=e[s*2],h=e[s*2+1];l>t!=h>t&&n<(c-o)*(t-l)/(h-l)+o&&(i=!i)}return i}const nc=9.81,Ma=Xe.DEG2RAD,Ox=11,Dd=17,ic=-Math.atan(1/Ox),kx=nc*Math.sin(-ic)/Dd**2,zx=9,Bx=16,ac=40;class Gx{constructor(){this.position=new L,this.velocity=new L,this.yaw=0,this.gamma=ic,this.bank=0,this.speed=Dd,this.jetFuel=0,this.jetting=!1,this.stalled=!1,this.object=Vx(),this.jetFlame=this.object.getObjectByName("flame")}reset(t,e){this.position.copy(t),this.yaw=e,this.gamma=-20*Ma,this.bank=0,this.speed=14,this.jetFuel=0,this.jetting=!1,this.stalled=!1,this.syncObject()}forward(t=new L){return t.set(Math.sin(this.yaw),0,-Math.cos(this.yaw))}update(t,e,i=0){this.jetting=e.jet&&this.jetFuel>0,this.jetting&&(this.jetFuel=Math.max(0,this.jetFuel-t));const a=e.roll*55*Ma;this.bank+=(a-this.bank)*Math.min(1,t*2.5),this.yaw+=nc*Math.tan(this.bank)/Math.max(this.speed,8)*t,this.stalled=this.speed<zx&&!this.jetting;let s=(this.jetting?2*Ma:ic)+(e.pitch>0?e.pitch*32*Ma:e.pitch*50*Ma);this.stalled&&(s=Math.min(s,-35*Ma));const o=this.stalled?2.5:1.6;this.gamma+=(s-this.gamma)*Math.min(1,t*o);const l=1+.6*(1/Math.cos(this.bank)-1);let c=-nc*Math.sin(this.gamma)-kx*this.speed**2*l;this.jetting&&(c+=Bx),this.speed=Math.max(4,this.speed+c*t);const h=this.forward(),u=this.speed*Math.cos(this.gamma);this.velocity.set(h.x*u,this.speed*Math.sin(this.gamma)+i,h.z*u),this.position.addScaledVector(this.velocity,t),this.syncObject()}syncObject(){const t=this.object;t.position.copy(this.position),t.rotation.set(this.gamma*.8,-this.yaw,-this.bank,"YXZ"),this.jetFlame.visible=this.jetting,this.jetting&&this.jetFlame.scale.setScalar(.8+Math.random()*.5)}addJet(t){this.jetFuel=Math.min(ac,this.jetFuel+t)}}function Hx(){const n=document.createElement("canvas");n.width=512,n.height=256;const t=n.getContext("2d"),e=["#1d3f8f","#f4f1ea","#d7262e","#f6b51e","#d7262e","#f4f1ea","#d7262e","#f6b51e","#d7262e","#f4f1ea","#1d3f8f"],i=n.width/e.length;e.forEach((r,s)=>{t.fillStyle=r,t.fillRect(s*i,0,i+1,n.height)}),t.strokeStyle="rgba(0,0,0,0.18)",t.lineWidth=2;for(let r=1;r<e.length;r++)t.beginPath(),t.moveTo(r*i,0),t.lineTo(r*i,n.height),t.stroke();for(let r=40;r<n.height;r+=50)t.strokeStyle="rgba(0,0,0,0.07)",t.beginPath(),t.moveTo(0,r),t.lineTo(n.width,r),t.stroke();t.fillStyle="#2b2b30",t.fillRect(0,0,n.width,14);const a=new Wn(n);return a.colorSpace=Fe,a}function Vx(){const n=new Re;n.name="glider";const t=10.4,e=2.3,i=3.1,a=1.35,r=-1.75,s=20,o=6,l=[],c=[],h=[];for(let k=0;k<=s;k++){const Z=k/s*2-1,G=Math.abs(Z),at=r+G*e,ht=i*(1-G*.8)+.25;for(let _t=0;_t<=o;_t++){const zt=_t/o,Qt=Z*t/2,pe=a+.12+G*.32+Math.sin(Math.PI*zt)*.16*(1-G*G)-zt*G*.12,ie=at+ht*zt;l.push(Qt,pe,ie),c.push(k/s,1-zt)}}for(let k=0;k<s;k++)for(let Z=0;Z<o;Z++){const G=k*(o+1)+Z,at=G+o+1;h.push(G,G+1,at,at,G+1,at+1)}const u=new ve;u.setAttribute("position",new ne(l,3)),u.setAttribute("uv",new ne(c,2)),u.setIndex(h),u.computeVertexNormals();const d=new vt(u,new Mn({map:Hx(),side:Sn,roughness:.7}));d.castShadow=!0,n.add(d);const p=new Mn({color:11844804,metalness:.7,roughness:.35}),g=(k,Z,G=.022,at=n,ht=p)=>{const _t=new L(...k),zt=new L(...Z),Qt=new vt(new Xt(G,G,_t.distanceTo(zt),8),ht);return Qt.position.copy(_t).add(zt).multiplyScalar(.5),Qt.quaternion.setFromUnitVectors(new L(0,1,0),zt.clone().sub(_t).normalize()),Qt.castShadow=!0,at.add(Qt),Qt};g([0,a+.08,r-.05],[0,a+.02,r+i+.1],.03),g([0,a+.12,r],[-t/2,a+.44,r+e],.028),g([0,a+.12,r],[t/2,a+.44,r+e],.028),g([-t*.3,a+.25,r+e*.6+.2],[t*.3,a+.25,r+e*.6+.2],.02),g([0,a+.1,-.2],[0,a+.75,-.2],.02).name="centerPole";const v=-.42,m=-.62,f=.72;g([0,a,-.15],[-f,v,m]),g([0,a,-.15],[f,v,m]),g([-f,v,m],[f,v,m],.02);const y=new Mn({color:6710886});for(const k of[-1,1])g([k*f,v,m],[k*t/2*.62,a+.33,r+e*.62+.1],.005,n,y),g([0,a+.75,-.2],[k*t/2*.62,a+.33,r+e*.62+.1],.005,n,y);g([0,v,m],[0,a+.05,r],.005,n,y).name="centerPole";const x=new Re;x.name="pilotBody";const _=new Mn({color:2042436,roughness:.8}),T=new Mn({color:16168222,roughness:.6}),E=new Mn({color:14726287,roughness:.8}),A=new vt(new ti(.25,1.25,6,12),_);A.rotation.x=Math.PI/2,A.position.set(0,-.12,.78),A.scale.set(1,1,.85),x.add(A);const P=new vt(new ti(.255,.9,4,12),T);P.rotation.x=Math.PI/2,P.position.set(0,-.12,.85),P.scale.set(1.01,1,.2),x.add(P);const S=new vt(new ti(.13,.32,4,8),_);S.rotation.z=Math.PI/2,S.position.set(0,-.08,.12),x.add(S);for(const k of[-1,1]){const Z=[k*.24,-.08,.12],G=[k*.44,-.3,-.22],at=[k*.42,v,m];g(Z,G,.065,x,_),g(G,at,.055,x,_);const ht=new vt(new oe(.06,8,6),E);ht.position.set(...at),x.add(ht)}g([0,a,.25],[0,.08,.45],.025,x,new Mn({color:2236962})),x.traverse(k=>{k.castShadow=!0}),n.add(x);const M=new Re;M.name="pilotHead";const C=new vt(new oe(.16,16,12),new Mn({color:16777215,roughness:.3}));C.scale.set(1,.95,1.1),M.add(C);const U=new vt(new oe(.162,16,12,0,Math.PI*2,0,Math.PI*.35),new Mn({color:14100014,roughness:.3}));U.scale.set(.35,.95,1.1),M.add(U);const O=new vt(new oe(.15,16,8,Math.PI*.15,Math.PI*.7,Math.PI*.35,Math.PI*.3),new Mn({color:1120290,roughness:.1,metalness:.6}));O.rotation.y=Math.PI,O.scale.set(1.05,1,1.12),M.add(O),M.position.set(0,0,-.05),M.traverse(k=>{k.castShadow=!0}),n.add(M);const B=new vt(new Xt(.16,.12,.5,12),p);B.rotation.x=Math.PI/2,B.position.set(0,-.12,1.65),n.add(B);const W=new vt(new Xt(.05,.3,2.2,12,1,!0),new Mn({color:16752672,emissive:16738816,emissiveIntensity:3,transparent:!0,opacity:.85,depthWrite:!1}));return W.rotation.x=Math.PI/2,W.position.set(0,-.12,3),W.name="flame",n.add(W),n}const Id={name:"日本語",str:{start:`🎌 清水の舞台 🎌
ターボ ×1 で出発！`,hintTouch:"画面をタップで飛び降りる！",hintKey:"スペースキーで飛び降りる！",jump:`とうっ！
清水の舞台から
飛び降りた！`,visited:n=>`通過: ${n.join(" → ")}`,noBalloons:"アドバルーンは割れなかった…",save:"記録する",saved:"記録しました",anonymous:"名無しの参拝者",share:(n,t)=>`清水の舞台から飛び降りるつもりで、紅葉の京都の空を ${n}km 飛んでアドバルーンを ${t} 個割った！🎈`,hashtag:"清水の舞台から飛び降りるつもり",noRecords:"まだ記録がありません",chasing:n=>n>1?` ・追跡中×${n}`:" ・追跡中",toShowa:`⏳ 昭和初期へ
タイムスリップ！`,toNow:`⏳ 現代に
もどってきた！`,landed:["着陸！","地面に降り立ちました。"],roof:["屋根に着地！","建物の屋根に降り立ちました。"],crash:["ドーン！","建物にぶつかってしまいました。"],outside:["京都の外へ…","京都盆地を飛び出してしまいました。"],clear:["🏯 全制覇！ 🏯","京都の名所をすべてめぐりました！ 鬼からも逃げ切った！"],caught:["つかまった！","鬼に捕まってしまいました… 👹"],checkpoint:n=>`🎆 チェックポイント！ 🎆
${n}
ターボ +1 🚀`,moreOni:n=>`
👹 見張りの鬼が増えた！ (${n}匹)`,spawned:n=>`👹 鬼が${n}匹、京都を徘徊中…
見つからないように！`,foundMany:n=>`👹 鬼${n}匹に見つかった！`,found:`👹 鬼に見つかった！
逃げろ〜！`,noTurbo:"ターボ切れ！",thermal:"✨ 上昇気流！",loadingTown:"紅葉の京都の街並みを組み立て中…",loadFailed:n=>`読み込みに失敗しました: ${n}`,shareDialog:"シェアする",continued:n=>` (コンティニュー${n}回)`,contWatch:"🎬 広告を見て続きから飛ぶ",contLoading:"広告を読み込み中…",contFail:"広告を読み込めませんでした",contNote:n=>`少し前の場所から飛び直せて、ターボ +1 (あと${n}回)`,contSkip:n=>`結果を見る (${n})`,contGo:`🪂 続きから！
ターボ +1 プレゼント 🚀`,resumeApp:"再開",howtoApp:[["👹","<b>鬼ごっこ</b>！ 鬼が20匹、京都の名所のまわりを徘徊している。近づくと見つかって追いかけてくる。捕まったら負け。アドバルーンを1個割るごとに鬼が1匹増え、時間がたつと速くなる"],["🎯","名所のアドバルーンを割ってチェックポイント通過！ 花火があがって<b>ターボ +1</b>。全部割ったらクリア"],["🕹","左下のスティックで操縦。上に倒すと上昇、下に倒すと下降 (スピードアップ)、左右で旋回"],["🚀","「ターボ」ボタンを押している間だけ噴射。最初は<b>1つ</b>。アドバルーンで増えます"],["👀","「視点」ボタンで視点切替 (後ろから ⇔ パイロット目線)"],["⏳","「時代」ボタンで、飛びながら<b>現代 ⇔ 昭和初期</b>にタイムスリップ！ 市電や銭湯の煙突、二代目京都駅が見られる"],["✨","光の粒が昇る場所は<b>上昇気流</b>。中で旋回すると高度アップ"],["⚠","地面や建物に降りたらゲーム終了。スピードが落ちすぎると失速！ 広告を見ると続きから飛べて、ターボも1つもらえる (1回のゲームで3回まで)"]],howtoPause:"右上の ⏸ ボタンで一時停止",howtoPauseAndroid:"右上の ⏸ ボタンか、戻るボタンで一時停止"}},_r={name:"English",title:"Take the Plunge from Kiyomizu",placeholder:"Name",str:{start:`🎌 The Kiyomizu Stage 🎌
Starting with Turbo ×1!`,hintTouch:"Tap the screen to jump!",hintKey:"Press Space to jump!",jump:`Here goes!
Leaping off the
Kiyomizu stage!`,visited:n=>`Visited: ${n.join(" → ")}`,noBalloons:"No balloons popped…",save:"Save",saved:"Saved",anonymous:"Nameless Pilgrim",share:(n,t)=>`I took the plunge from the Kiyomizu stage, flew ${n} km over autumn Kyoto and popped ${t} balloons! 🎈`,hashtag:"KiyomizuDive",noRecords:"No records yet",chasing:n=>n>1?` ・Chasing ×${n}`:" ・Chasing",toShowa:`⏳ Time slip to
the early Showa era!`,toNow:`⏳ Back to
the present!`,landed:["Landed!","You touched down on the ground."],roof:["Roof landing!","You landed on a rooftop."],crash:["Bang!","You crashed into a building."],outside:["Out of Kyoto…","You flew out of the Kyoto basin."],clear:["🏯 All clear! 🏯","You visited every sight in Kyoto and escaped the oni!"],caught:["Caught!","The oni got you… 👹"],checkpoint:n=>`🎆 Checkpoint! 🎆
${n}
Turbo +1 🚀`,moreOni:n=>`
👹 Another oni is on watch! (${n})`,spawned:n=>`👹 ${n} oni are roaming Kyoto…
Don't get spotted!`,foundMany:n=>`👹 ${n} oni spotted you!`,found:`👹 An oni spotted you!
Run!`,noTurbo:"Out of turbo!",thermal:"✨ Thermal!",loadingTown:"Building the autumn streets of Kyoto…",loadFailed:n=>`Failed to load: ${n}`,shareDialog:"Share",continued:n=>` (continued ×${n})`,contWatch:"🎬 Watch an ad to keep flying",contLoading:"Loading the ad…",contFail:"Could not load the ad",contNote:n=>`Fly again from a moment ago with Turbo +1 (${n} left)`,contSkip:n=>`See results (${n})`,contGo:`🪂 Keep flying!
Bonus: Turbo +1 🚀`,resumeApp:"Resume",howtoApp:[["👹","<b>Oni tag!</b> 20 oni roam around the sights of Kyoto. Get close and they spot you and give chase. If they catch you, you lose. Each balloon you pop adds another oni, and they get faster over time"],["🎯","Pop the ad balloons over the sights to pass checkpoints! Fireworks go up and you get <b>Turbo +1</b>. Pop them all to clear the game"],["🕹","Steer with the stick at the bottom left. Push up to climb, pull down to dive (speed up), left/right to turn"],["🚀",'Hold the "Turbo" button to boost. You start with <b>1</b> and get more from balloons'],["👀",'The "View" button switches the view (chase cam ⇔ pilot view)'],["⏳",'The "Era" button time-slips between <b>today ⇔ early Showa</b> mid-flight! See streetcars, bathhouse chimneys and the old Kyoto Station'],["✨","Where sparkles rise there is a <b>thermal</b>. Circle inside it to gain height"],["⚠","Touch the ground or a building and the game ends. Fly too slowly and you stall! Watch an ad to keep flying and get a bonus turbo (up to 3 times a game)"]],howtoPause:"Tap the ⏸ button at the top right to pause",howtoPauseAndroid:"Tap the ⏸ button at the top right, or press Back, to pause"},html:{l1:"Take the plunge from",l2:[..."KIYOMIZU"].map(n=>`<b>${n}</b>`).join(""),lead:"Hang-glide off the Kiyomizu stage!<br />Play <b>oni tag</b> 👹 in the autumn skies of Kyoto.<br />Escape the oni and pop every ad balloon over the sights! 🎈",loading:"Loading the terrain of Kyoto…",start:"🪂 Jump!",ranking:"🏆 Ranking",howto:"❓ How to play",quality:"Graphics",qLow:"Light (no shadows, recommended)",qHigh:"Pretty (shadows, heavy)",era:"Era",eraNow:"Today",eraShowa:"Early Showa",lang:"Language",mute:"Mute",credit:'Terrain & aerial photos: <a href="https://maps.gsi.go.jp/development/ichiran.html" target="_blank" rel="noopener">GSI Tiles (Geospatial Information Authority of Japan)</a> / Buildings: based on <a href="https://www.mlit.go.jp/plateau/" target="_blank" rel="noopener">MLIT Project PLATEAU</a> (Kyoto City 3D city model)',creditHud:"Terrain & photos: GSI Japan / Buildings: based on MLIT Project PLATEAU",height:"Height",speed:"Speed",climb:"Climb",alt:"Alt.",wipe:"● Front cam",oni:"👹 Oni",turbo:"🚀 Turbo",turboKeys:"Space / Shift: boost ・ T: era",stall:"⚠ Stall! Press ↓ to dive!",touchJet:"🚀<br />Turbo",touchCam:"View",touchEra:"Era",howtoTitle:"❓ How to play",howtoList:[["👹","<b>Oni tag!</b> 20 oni roam around the sights of Kyoto. Get close and they spot you and give chase. If they catch you, you lose. Each balloon you pop adds another oni, and they get faster over time"],["🎯","Pop the ad balloons over the sights to pass checkpoints! Fireworks go up and you get <b>Turbo +1</b>. Pop them all to clear the game"],["↑ ↓","↑ to climb, ↓ to dive (speed up)"],["← →","Turn left / right"],["Space","Turbo boost (while held). You start with <b>1</b> and get more from balloons"],["C","Switch view (chase cam ⇔ pilot view)"],["T",'Time slip between <b>today ⇔ early Showa</b> mid-flight! See streetcars, bathhouse chimneys and the old Kyoto Station (on phones: the "Era" button)'],["M / P","Sound on/off / Pause"],["✨","Where sparkles rise there is a <b>thermal</b>. Circle inside it to gain height"],["⚠","Touch the ground or a building and the game ends. Fly too slowly and you stall!"],["📱","On phones, steer with the stick at the bottom left and boost with the button on the right"]].map(([n,t])=>`<li><span class="key">${n}</span><span>${t}</span></li>`).join(""),ok:"OK!",rankingTitle:"🏆 Ranking <small>(this device)</small>",rankingHead:"<tr><th>#</th><th>Name</th><th>🎈</th><th>Distance</th><th>Date</th></tr>",close:"Close",rankBanner:'🎉 Rank #<span id="rank-no">1</span>! 🎉',cp:"🎈 Checkpoints",dist:"📏 Distance",time:"⏱ Time",retry:"🪂 Jump again",share:"𝕏 Share",toTitle:"🏠 Title",pause:"⏸ Paused",resume:"Resume (P)",privacy:"Privacy Policy",playLink:"📱 Android app (Google Play)",appStoreLink:"📱 iPhone app (App Store)",adPrivacy:"Ad settings",contTitle:"😣 One more chance!"}},Wx={name:"Español",title:"Salta desde Kiyomizu",placeholder:"Nombre",str:{start:`🎌 El escenario de Kiyomizu 🎌
¡Empiezas con Turbo ×1!`,hintTouch:"¡Toca la pantalla para saltar!",hintKey:"¡Pulsa Espacio para saltar!",jump:`¡Allá voy!
¡Saltando desde el
escenario de Kiyomizu!`,visited:n=>`Visitados: ${n.join(" → ")}`,noBalloons:"No reventaste ningún globo…",save:"Guardar",saved:"Guardado",anonymous:"Viajero anónimo",share:(n,t)=>`¡Salté desde el escenario de Kiyomizu, volé ${n} km sobre Kioto en otoño y reventé ${t} globos! 🎈`,noRecords:"Aún no hay récords",chasing:n=>n>1?` ・Persiguiendo ×${n}`:" ・Persiguiendo",toShowa:`⏳ ¡Viaje en el tiempo
a la era Showa!`,toNow:`⏳ ¡De vuelta
al presente!`,landed:["¡Aterrizaste!","Tocaste el suelo."],roof:["¡En un tejado!","Aterrizaste en un tejado."],crash:["¡Pum!","Chocaste contra un edificio."],outside:["Fuera de Kioto…","Saliste volando del valle de Kioto."],clear:["🏯 ¡Completado! 🏯","¡Visitaste todos los lugares de Kioto y escapaste de los oni!"],caught:["¡Te atraparon!","Un oni te atrapó… 👹"],checkpoint:n=>`🎆 ¡Punto de control! 🎆
${n}
Turbo +1 🚀`,moreOni:n=>`
👹 ¡Otro oni vigila! (${n})`,spawned:n=>`👹 ${n} oni rondan por Kioto…
¡Que no te vean!`,foundMany:n=>`👹 ¡${n} oni te vieron!`,found:`👹 ¡Un oni te vio!
¡Huye!`,noTurbo:"¡Sin turbo!",thermal:"✨ ¡Corriente térmica!",loadingTown:"Construyendo las calles otoñales de Kioto…",loadFailed:n=>`Error al cargar: ${n}`,shareDialog:"Compartir",continued:n=>` (continuaste ×${n})`,contWatch:"🎬 Mira un anuncio y sigue volando",contLoading:"Cargando el anuncio…",contFail:"No se pudo cargar el anuncio",contNote:n=>`Vuela de nuevo desde un momento antes con Turbo +1 (quedan ${n})`,contSkip:n=>`Ver resultados (${n})`,contGo:`🪂 ¡Sigue volando!
Regalo: Turbo +1 🚀`,resumeApp:"Continuar",howtoApp:[["👹","¡<b>Atrapadas con oni</b>! 20 oni rondan los lugares famosos de Kioto. Si te acercas, te ven y te persiguen. Si te atrapan, pierdes. Cada globo que revientas suma un oni, y se vuelven más rápidos con el tiempo"],["🎯","¡Revienta los globos sobre los lugares famosos para pasar puntos de control! Hay fuegos artificiales y ganas <b>Turbo +1</b>. Revienta todos para ganar"],["🕹","Controla con la palanca de abajo a la izquierda. Arriba para subir, abajo para bajar (y acelerar), a los lados para girar"],["🚀","Mantén pulsado «Turbo» para acelerar. Empiezas con <b>1</b> y ganas más con los globos"],["👀","El botón «Vista» cambia la cámara (detrás ⇔ piloto)"],["⏳","El botón «Época» te lleva en pleno vuelo entre <b>hoy ⇔ la era Showa</b>. ¡Mira tranvías, chimeneas de baños públicos y la antigua estación de Kioto!"],["✨","Donde suben destellos hay una <b>corriente térmica</b>. Gira dentro para ganar altura"],["⚠","Si tocas el suelo o un edificio, termina el juego. ¡Si vas muy lento, entras en pérdida! Mira un anuncio para seguir volando con un turbo extra (hasta 3 veces por partida)"]],howtoPause:"Toca ⏸ arriba a la derecha para pausar",howtoPauseAndroid:"Toca ⏸ arriba a la derecha, o el botón Atrás, para pausar"},html:{l1:"Salta desde",lead:"¡Lánzate en ala delta desde el escenario de Kiyomizu!<br />Juega a las <b>atrapadas con oni</b> 👹 en el cielo otoñal de Kioto.<br />¡Escapa de los oni y revienta todos los globos sobre los lugares famosos! 🎈",loading:"Cargando el terreno de Kioto…",start:"🪂 ¡Saltar!",ranking:"🏆 Ranking",howto:"❓ Cómo jugar",quality:"Gráficos",qLow:"Ligero (sin sombras, recomendado)",qHigh:"Bonito (con sombras, pesado)",era:"Época",eraNow:"Hoy",eraShowa:"Era Showa",lang:"Idioma",mute:"Silencio",height:"Altura",speed:"Velocidad",climb:"Ascenso",alt:"Alt.",wipe:"● Cámara frontal",oni:"👹 Oni",turbo:"🚀 Turbo",turboKeys:"Espacio / Shift: turbo ・ T: época",stall:"⚠ ¡Pérdida! ¡Pulsa ↓ para bajar!",touchJet:"🚀<br />Turbo",touchCam:"Vista",touchEra:"Época",howtoTitle:"❓ Cómo jugar",howtoList:[["👹","¡<b>Atrapadas con oni</b>! 20 oni rondan los lugares famosos de Kioto. Si te acercas, te ven y te persiguen. Si te atrapan, pierdes"],["🎯","Revienta los globos sobre los lugares famosos para ganar <b>Turbo +1</b>. Revienta todos para ganar"],["↑ ↓","↑ para subir, ↓ para bajar (y acelerar)"],["← →","Girar a la izquierda / derecha"],["Espacio","Turbo (mientras lo mantienes). Empiezas con <b>1</b>"],["C","Cambiar vista (detrás ⇔ piloto)"],["T","Viaja en el tiempo entre <b>hoy ⇔ la era Showa</b> en pleno vuelo (en móviles: botón «Época»)"],["M / P","Sonido / Pausa"],["✨","Donde suben destellos hay una <b>corriente térmica</b>. Gira dentro para subir"],["⚠","Si tocas el suelo o un edificio, termina el juego. ¡Si vas muy lento, entras en pérdida!"],["📱","En móviles, controla con la palanca de abajo a la izquierda y acelera con el botón de la derecha"]],ok:"¡OK!",rankingTitle:"🏆 Ranking <small>(este dispositivo)</small>",rankingHead:"<tr><th>#</th><th>Nombre</th><th>🎈</th><th>Distancia</th><th>Fecha</th></tr>",close:"Cerrar",rankBanner:'🎉 ¡Puesto <span id="rank-no">1</span>! 🎉',cp:"🎈 Puntos de control",dist:"📏 Distancia",time:"⏱ Tiempo",retry:"🪂 Saltar otra vez",share:"𝕏 Compartir",toTitle:"🏠 Inicio",pause:"⏸ Pausa",resume:"Continuar (P)",privacy:"Política de privacidad",playLink:"📱 App para Android (Google Play)",appStoreLink:"📱 App para iPhone (App Store)",adPrivacy:"Configuración de anuncios",contTitle:"😣 ¡Otra oportunidad!"}},Xx={name:"Português",title:"Salte de Kiyomizu",placeholder:"Nome",str:{start:`🎌 O palco de Kiyomizu 🎌
Você começa com Turbo ×1!`,hintTouch:"Toque na tela para saltar!",hintKey:"Aperte Espaço para saltar!",jump:`Lá vou eu!
Saltando do palco
de Kiyomizu!`,visited:n=>`Visitados: ${n.join(" → ")}`,noBalloons:"Nenhum balão estourado…",save:"Salvar",saved:"Salvo",anonymous:"Viajante anônimo",share:(n,t)=>`Saltei do palco de Kiyomizu, voei ${n} km sobre Quioto no outono e estourei ${t} balões! 🎈`,noRecords:"Ainda não há recordes",chasing:n=>n>1?` ・Perseguindo ×${n}`:" ・Perseguindo",toShowa:`⏳ Viagem no tempo
para a era Showa!`,toNow:`⏳ De volta
ao presente!`,landed:["Pousou!","Você tocou o chão."],roof:["Pouso no telhado!","Você pousou em um telhado."],crash:["Bum!","Você bateu em um prédio."],outside:["Fora de Quioto…","Você saiu voando do vale de Quioto."],clear:["🏯 Completo! 🏯","Você visitou todos os pontos de Quioto e escapou dos oni!"],caught:["Pego!","Um oni pegou você… 👹"],checkpoint:n=>`🎆 Checkpoint! 🎆
${n}
Turbo +1 🚀`,moreOni:n=>`
👹 Mais um oni de vigia! (${n})`,spawned:n=>`👹 ${n} oni rondam Quioto…
Não deixe que te vejam!`,foundMany:n=>`👹 ${n} oni viram você!`,found:`👹 Um oni viu você!
Fuja!`,noTurbo:"Sem turbo!",thermal:"✨ Corrente térmica!",loadingTown:"Montando as ruas de Quioto no outono…",loadFailed:n=>`Falha ao carregar: ${n}`,shareDialog:"Compartilhar",continued:n=>` (continuou ×${n})`,contWatch:"🎬 Veja um anúncio e continue voando",contLoading:"Carregando o anúncio…",contFail:"Não foi possível carregar o anúncio",contNote:n=>`Voe de novo de um pouco antes com Turbo +1 (restam ${n})`,contSkip:n=>`Ver resultados (${n})`,contGo:`🪂 Continue voando!
Bônus: Turbo +1 🚀`,resumeApp:"Continuar",howtoApp:[["👹","<b>Pega-pega com oni!</b> 20 oni rondam os pontos famosos de Quioto. Se você chegar perto, eles te veem e perseguem. Se te pegarem, você perde. Cada balão estourado traz mais um oni, e eles ficam mais rápidos com o tempo"],["🎯","Estoure os balões sobre os pontos famosos para passar pelos checkpoints! Sobem fogos e você ganha <b>Turbo +1</b>. Estoure todos para vencer"],["🕹","Pilote com o controle no canto inferior esquerdo. Para cima sobe, para baixo desce (e acelera), para os lados vira"],["🚀","Segure «Turbo» para acelerar. Você começa com <b>1</b> e ganha mais com os balões"],["👀","O botão «Visão» troca a câmera (atrás ⇔ piloto)"],["⏳","O botão «Época» viaja no tempo em pleno voo entre <b>hoje ⇔ a era Showa</b>. Veja bondes, chaminés de casas de banho e a antiga estação de Quioto!"],["✨","Onde sobem brilhos há uma <b>corrente térmica</b>. Circule dentro dela para subir"],["⚠","Tocar o chão ou um prédio encerra o jogo. Voar devagar demais causa estol! Veja um anúncio para continuar voando com um turbo extra (até 3 vezes por partida)"]],howtoPause:"Toque em ⏸ no canto superior direito para pausar",howtoPauseAndroid:"Toque em ⏸ no canto superior direito, ou no botão Voltar, para pausar"},html:{l1:"Salte de",lead:"Salte de asa-delta do palco de Kiyomizu!<br />Brinque de <b>pega-pega com oni</b> 👹 no céu de outono de Quioto.<br />Fuja dos oni e estoure todos os balões sobre os pontos famosos! 🎈",loading:"Carregando o terreno de Quioto…",start:"🪂 Saltar!",ranking:"🏆 Ranking",howto:"❓ Como jogar",quality:"Gráficos",qLow:"Leve (sem sombras, recomendado)",qHigh:"Bonito (com sombras, pesado)",era:"Época",eraNow:"Hoje",eraShowa:"Era Showa",lang:"Idioma",mute:"Mudo",height:"Altura",speed:"Velocidade",climb:"Subida",alt:"Alt.",wipe:"● Câmera frontal",oni:"👹 Oni",turbo:"🚀 Turbo",turboKeys:"Espaço / Shift: turbo ・ T: época",stall:"⚠ Estol! Aperte ↓ para descer!",touchJet:"🚀<br />Turbo",touchCam:"Visão",touchEra:"Época",howtoTitle:"❓ Como jogar",howtoList:[["👹","<b>Pega-pega com oni!</b> 20 oni rondam os pontos famosos de Quioto. Se chegar perto, eles te perseguem. Se te pegarem, você perde"],["🎯","Estoure os balões sobre os pontos famosos e ganhe <b>Turbo +1</b>. Estoure todos para vencer"],["↑ ↓","↑ sobe, ↓ desce (e acelera)"],["← →","Virar para a esquerda / direita"],["Espaço","Turbo (enquanto segurar). Você começa com <b>1</b>"],["C","Trocar câmera (atrás ⇔ piloto)"],["T","Viaje no tempo entre <b>hoje ⇔ a era Showa</b> em pleno voo (no celular: botão «Época»)"],["M / P","Som / Pausa"],["✨","Onde sobem brilhos há uma <b>corrente térmica</b>. Circule dentro para subir"],["⚠","Tocar o chão ou um prédio encerra o jogo. Voar devagar demais causa estol!"],["📱","No celular, pilote com o controle no canto inferior esquerdo e acelere com o botão à direita"]],ok:"OK!",rankingTitle:"🏆 Ranking <small>(este aparelho)</small>",rankingHead:"<tr><th>#</th><th>Nome</th><th>🎈</th><th>Distância</th><th>Data</th></tr>",close:"Fechar",rankBanner:'🎉 <span id="rank-no">1</span>º lugar! 🎉',cp:"🎈 Checkpoints",dist:"📏 Distância",time:"⏱ Tempo",retry:"🪂 Saltar de novo",share:"𝕏 Compartilhar",toTitle:"🏠 Início",pause:"⏸ Pausado",resume:"Continuar (P)",privacy:"Política de privacidade",playLink:"📱 App para Android (Google Play)",appStoreLink:"📱 App para iPhone (App Store)",adPrivacy:"Configurações de anúncios",contTitle:"😣 Mais uma chance!"}},qx={name:"Deutsch",title:"Sprung von Kiyomizu",placeholder:"Name",str:{start:`🎌 Die Kiyomizu-Bühne 🎌
Du startest mit Turbo ×1!`,hintTouch:"Tippe auf den Bildschirm zum Springen!",hintKey:"Drücke die Leertaste zum Springen!",jump:`Los geht’s!
Sprung von der
Kiyomizu-Bühne!`,visited:n=>`Besucht: ${n.join(" → ")}`,noBalloons:"Kein Ballon geplatzt…",save:"Speichern",saved:"Gespeichert",anonymous:"Namenloser Reisender",share:(n,t)=>`Ich bin von der Kiyomizu-Bühne gesprungen, ${n} km über das herbstliche Kyoto geflogen und habe ${t} Ballons zum Platzen gebracht! 🎈`,noRecords:"Noch keine Rekorde",chasing:n=>n>1?` ・Verfolgung ×${n}`:" ・Verfolgung",toShowa:`⏳ Zeitreise in die
frühe Showa-Zeit!`,toNow:`⏳ Zurück in
die Gegenwart!`,landed:["Gelandet!","Du hast den Boden berührt."],roof:["Dachlandung!","Du bist auf einem Dach gelandet."],crash:["Rums!","Du bist gegen ein Gebäude geflogen."],outside:["Raus aus Kyoto…","Du bist aus dem Kyoto-Becken geflogen."],clear:["🏯 Alles geschafft! 🏯","Du hast alle Orte in Kyoto besucht und bist den Oni entkommen!"],caught:["Erwischt!","Ein Oni hat dich gefangen… 👹"],checkpoint:n=>`🎆 Checkpoint! 🎆
${n}
Turbo +1 🚀`,moreOni:n=>`
👹 Noch ein Oni hält Wache! (${n})`,spawned:n=>`👹 ${n} Oni streifen durch Kyoto…
Lass dich nicht erwischen!`,foundMany:n=>`👹 ${n} Oni haben dich entdeckt!`,found:`👹 Ein Oni hat dich entdeckt!
Flieh!`,noTurbo:"Kein Turbo mehr!",thermal:"✨ Thermik!",loadingTown:"Die herbstlichen Straßen Kyotos werden aufgebaut…",loadFailed:n=>`Laden fehlgeschlagen: ${n}`,shareDialog:"Teilen",continued:n=>` (fortgesetzt ×${n})`,contWatch:"🎬 Werbung ansehen und weiterfliegen",contLoading:"Werbung wird geladen…",contFail:"Werbung konnte nicht geladen werden",contNote:n=>`Fliege von kurz vorher weiter, mit Turbo +1 (noch ${n})`,contSkip:n=>`Ergebnis ansehen (${n})`,contGo:`🪂 Weiterfliegen!
Bonus: Turbo +1 🚀`,resumeApp:"Weiter",howtoApp:[["👹","<b>Fangen mit Oni!</b> 20 Oni streifen um die Sehenswürdigkeiten Kyotos. Kommst du ihnen nahe, entdecken sie dich und jagen dich. Fangen sie dich, verlierst du. Jeder geplatzte Ballon bringt einen weiteren Oni, und sie werden mit der Zeit schneller"],["🎯","Bring die Ballons über den Sehenswürdigkeiten zum Platzen, um Checkpoints zu passieren! Es gibt Feuerwerk und <b>Turbo +1</b>. Alle geplatzt = gewonnen"],["🕹","Steuere mit dem Stick unten links. Nach oben steigen, nach unten sinken (und schneller werden), seitlich drehen"],["🚀","Halte „Turbo“ gedrückt, um zu beschleunigen. Du startest mit <b>1</b> und bekommst mehr durch Ballons"],["👀","Die Taste „Ansicht“ wechselt die Kamera (hinten ⇔ Pilot)"],["⏳","Die Taste „Epoche“ reist mitten im Flug zwischen <b>heute ⇔ der frühen Showa-Zeit</b>. Sieh Straßenbahnen, Badehaus-Schornsteine und den alten Bahnhof Kyoto!"],["✨","Wo Funken aufsteigen, gibt es <b>Thermik</b>. Kreise darin, um Höhe zu gewinnen"],["⚠","Berührst du den Boden oder ein Gebäude, ist das Spiel vorbei. Zu langsam = Strömungsabriss! Mit Werbung kannst du weiterfliegen und bekommst einen Extra-Turbo (bis zu 3-mal pro Spiel)"]],howtoPause:"Tippe oben rechts auf ⏸ zum Pausieren",howtoPauseAndroid:"Tippe oben rechts auf ⏸ oder auf Zurück zum Pausieren"},html:{l1:"Der Sprung von",lead:"Spring mit dem Drachen von der Kiyomizu-Bühne!<br />Spiele <b>Fangen mit Oni</b> 👹 im Herbsthimmel über Kyoto.<br />Entkomme den Oni und bring alle Ballons über den Sehenswürdigkeiten zum Platzen! 🎈",loading:"Gelände von Kyoto wird geladen…",start:"🪂 Springen!",ranking:"🏆 Rangliste",howto:"❓ Anleitung",quality:"Grafik",qLow:"Leicht (ohne Schatten, empfohlen)",qHigh:"Schön (mit Schatten, schwer)",era:"Epoche",eraNow:"Heute",eraShowa:"Frühe Showa-Zeit",lang:"Sprache",mute:"Stumm",height:"Höhe",speed:"Tempo",climb:"Steigen",alt:"Höhe ü. M.",wipe:"● Frontkamera",oni:"👹 Oni",turbo:"🚀 Turbo",turboKeys:"Leertaste / Shift: Turbo ・ T: Epoche",stall:"⚠ Strömungsabriss! Drücke ↓!",touchJet:"🚀<br />Turbo",touchCam:"Ansicht",touchEra:"Epoche",howtoTitle:"❓ Anleitung",howtoList:[["👹","<b>Fangen mit Oni!</b> 20 Oni streifen um die Sehenswürdigkeiten Kyotos. Kommst du nahe, jagen sie dich. Fangen sie dich, verlierst du"],["🎯","Bring die Ballons über den Sehenswürdigkeiten zum Platzen und erhalte <b>Turbo +1</b>. Alle geplatzt = gewonnen"],["↑ ↓","↑ steigen, ↓ sinken (schneller werden)"],["← →","Links / rechts drehen"],["Leertaste","Turbo (solange gedrückt). Du startest mit <b>1</b>"],["C","Kamera wechseln (hinten ⇔ Pilot)"],["T","Zeitreise zwischen <b>heute ⇔ früher Showa-Zeit</b> mitten im Flug (am Handy: Taste „Epoche“)"],["M / P","Ton / Pause"],["✨","Wo Funken aufsteigen, gibt es <b>Thermik</b>. Kreise darin, um zu steigen"],["⚠","Berührst du den Boden oder ein Gebäude, ist das Spiel vorbei. Zu langsam = Strömungsabriss!"],["📱","Am Handy steuerst du mit dem Stick unten links und beschleunigst mit der Taste rechts"]],ok:"OK!",rankingTitle:"🏆 Rangliste <small>(dieses Gerät)</small>",rankingHead:"<tr><th>#</th><th>Name</th><th>🎈</th><th>Strecke</th><th>Datum</th></tr>",close:"Schließen",rankBanner:'🎉 Platz <span id="rank-no">1</span>! 🎉',cp:"🎈 Checkpoints",dist:"📏 Strecke",time:"⏱ Zeit",retry:"🪂 Nochmal springen",share:"𝕏 Teilen",toTitle:"🏠 Start",pause:"⏸ Pause",resume:"Weiter (P)",privacy:"Datenschutzerklärung",playLink:"📱 Android-App (Google Play)",appStoreLink:"📱 iPhone-App (App Store)",adPrivacy:"Werbeeinstellungen",contTitle:"😣 Noch eine Chance!"}},$x={name:"Français",title:"Le grand saut de Kiyomizu",placeholder:"Nom",str:{start:`🎌 La scène de Kiyomizu 🎌
Vous partez avec Turbo ×1 !`,hintTouch:"Touchez l’écran pour sauter !",hintKey:"Appuyez sur Espace pour sauter !",jump:`C’est parti !
Saut depuis la
scène de Kiyomizu !`,visited:n=>`Visités : ${n.join(" → ")}`,noBalloons:"Aucun ballon éclaté…",save:"Enregistrer",saved:"Enregistré",anonymous:"Voyageur anonyme",share:(n,t)=>`J’ai sauté de la scène de Kiyomizu, volé ${n} km au-dessus de Kyoto en automne et éclaté ${t} ballons ! 🎈`,noRecords:"Pas encore de record",chasing:n=>n>1?` ・Poursuite ×${n}`:" ・Poursuite",toShowa:`⏳ Voyage dans le temps
vers l’ère Showa !`,toNow:`⏳ Retour
au présent !`,landed:["Atterri !","Vous avez touché le sol."],roof:["Sur un toit !","Vous avez atterri sur un toit."],crash:["Boum !","Vous avez percuté un bâtiment."],outside:["Hors de Kyoto…","Vous êtes sorti du bassin de Kyoto."],clear:["🏯 Tout réussi ! 🏯","Vous avez visité tous les sites de Kyoto et échappé aux oni !"],caught:["Attrapé !","Un oni vous a attrapé… 👹"],checkpoint:n=>`🎆 Point de passage ! 🎆
${n}
Turbo +1 🚀`,moreOni:n=>`
👹 Un oni de plus fait le guet ! (${n})`,spawned:n=>`👹 ${n} oni rôdent dans Kyoto…
Ne vous faites pas repérer !`,foundMany:n=>`👹 ${n} oni vous ont repéré !`,found:`👹 Un oni vous a repéré !
Fuyez !`,noTurbo:"Plus de turbo !",thermal:"✨ Ascendance !",loadingTown:"Construction des rues automnales de Kyoto…",loadFailed:n=>`Échec du chargement : ${n}`,shareDialog:"Partager",continued:n=>` (continué ×${n})`,contWatch:"🎬 Regarder une pub pour continuer",contLoading:"Chargement de la pub…",contFail:"Impossible de charger la pub",contNote:n=>`Repartez d’un peu avant avec Turbo +1 (encore ${n})`,contSkip:n=>`Voir les résultats (${n})`,contGo:`🪂 On continue !
Bonus : Turbo +1 🚀`,resumeApp:"Reprendre",howtoApp:[["👹","<b>Chat perché avec des oni !</b> 20 oni rôdent autour des sites de Kyoto. Approchez-vous et ils vous repèrent et vous poursuivent. S’ils vous attrapent, c’est perdu. Chaque ballon éclaté ajoute un oni, et ils accélèrent avec le temps"],["🎯","Éclatez les ballons au-dessus des sites pour franchir les points de passage ! Feu d’artifice et <b>Turbo +1</b>. Éclatez-les tous pour gagner"],["🕹","Pilotez avec le stick en bas à gauche. Vers le haut pour monter, vers le bas pour descendre (et accélérer), sur les côtés pour tourner"],["🚀","Maintenez « Turbo » pour accélérer. Vous commencez avec <b>1</b> et en gagnez avec les ballons"],["👀","Le bouton « Vue » change de caméra (arrière ⇔ pilote)"],["⏳","Le bouton « Époque » voyage en plein vol entre <b>aujourd’hui ⇔ l’ère Showa</b>. Tramways, cheminées de bains publics et ancienne gare de Kyoto !"],["✨","Là où montent des étincelles, il y a une <b>ascendance</b>. Tournez dedans pour prendre de l’altitude"],["⚠","Toucher le sol ou un bâtiment met fin à la partie. Trop lent, vous décrochez ! Regardez une pub pour continuer avec un turbo bonus (jusqu’à 3 fois par partie)"]],howtoPause:"Touchez ⏸ en haut à droite pour faire une pause",howtoPauseAndroid:"Touchez ⏸ en haut à droite, ou Retour, pour faire une pause"},html:{l1:"Le grand saut de",lead:"Sautez en deltaplane depuis la scène de Kiyomizu !<br />Jouez à <b>chat avec des oni</b> 👹 dans le ciel d’automne de Kyoto.<br />Échappez aux oni et éclatez tous les ballons au-dessus des sites ! 🎈",loading:"Chargement du relief de Kyoto…",start:"🪂 Sauter !",ranking:"🏆 Classement",howto:"❓ Comment jouer",quality:"Graphismes",qLow:"Léger (sans ombres, conseillé)",qHigh:"Joli (avec ombres, lourd)",era:"Époque",eraNow:"Aujourd’hui",eraShowa:"Ère Showa",lang:"Langue",mute:"Muet",height:"Hauteur",speed:"Vitesse",climb:"Montée",alt:"Alt.",wipe:"● Caméra avant",oni:"👹 Oni",turbo:"🚀 Turbo",turboKeys:"Espace / Maj : turbo ・ T : époque",stall:"⚠ Décrochage ! Appuyez sur ↓ !",touchJet:"🚀<br />Turbo",touchCam:"Vue",touchEra:"Époque",howtoTitle:"❓ Comment jouer",howtoList:[["👹","<b>Chat avec des oni !</b> 20 oni rôdent autour des sites de Kyoto. Approchez-vous et ils vous poursuivent. S’ils vous attrapent, c’est perdu"],["🎯","Éclatez les ballons au-dessus des sites pour gagner <b>Turbo +1</b>. Éclatez-les tous pour gagner"],["↑ ↓","↑ pour monter, ↓ pour descendre (et accélérer)"],["← →","Tourner à gauche / droite"],["Espace","Turbo (maintenir). Vous commencez avec <b>1</b>"],["C","Changer de vue (arrière ⇔ pilote)"],["T","Voyage dans le temps entre <b>aujourd’hui ⇔ l’ère Showa</b> en plein vol (sur mobile : bouton « Époque »)"],["M / P","Son / Pause"],["✨","Là où montent des étincelles, il y a une <b>ascendance</b>. Tournez dedans pour monter"],["⚠","Toucher le sol ou un bâtiment met fin à la partie. Trop lent, vous décrochez !"],["📱","Sur mobile, pilotez avec le stick en bas à gauche et accélérez avec le bouton à droite"]],ok:"OK !",rankingTitle:"🏆 Classement <small>(cet appareil)</small>",rankingHead:"<tr><th>#</th><th>Nom</th><th>🎈</th><th>Distance</th><th>Date</th></tr>",close:"Fermer",rankBanner:'🎉 <span id="rank-no">1</span>e place ! 🎉',cp:"🎈 Points de passage",dist:"📏 Distance",time:"⏱ Temps",retry:"🪂 Sauter encore",share:"𝕏 Partager",toTitle:"🏠 Accueil",pause:"⏸ Pause",resume:"Reprendre (P)",privacy:"Politique de confidentialité",playLink:"📱 Appli Android (Google Play)",appStoreLink:"📱 Appli iPhone (App Store)",adPrivacy:"Paramètres des pubs",contTitle:"😣 Encore une chance !"}},Kx={name:"Italiano",title:"Il salto da Kiyomizu",placeholder:"Nome",str:{start:`🎌 Il palco di Kiyomizu 🎌
Parti con Turbo ×1!`,hintTouch:"Tocca lo schermo per saltare!",hintKey:"Premi Spazio per saltare!",jump:`Si parte!
Salto dal palco
di Kiyomizu!`,visited:n=>`Visitati: ${n.join(" → ")}`,noBalloons:"Nessun pallone scoppiato…",save:"Salva",saved:"Salvato",anonymous:"Viaggiatore anonimo",share:(n,t)=>`Sono saltato dal palco di Kiyomizu, ho volato per ${n} km su Kyoto in autunno e ho scoppiato ${t} palloni! 🎈`,noRecords:"Ancora nessun record",chasing:n=>n>1?` ・Inseguimento ×${n}`:" ・Inseguimento",toShowa:`⏳ Viaggio nel tempo
nell’era Showa!`,toNow:`⏳ Ritorno
al presente!`,landed:["Atterrato!","Hai toccato terra."],roof:["Su un tetto!","Sei atterrato su un tetto."],crash:["Bum!","Sei finito contro un edificio."],outside:["Fuori da Kyoto…","Sei uscito dalla conca di Kyoto."],clear:["🏯 Completato! 🏯","Hai visitato tutti i luoghi di Kyoto e sei sfuggito agli oni!"],caught:["Preso!","Un oni ti ha preso… 👹"],checkpoint:n=>`🎆 Checkpoint! 🎆
${n}
Turbo +1 🚀`,moreOni:n=>`
👹 Un altro oni di guardia! (${n})`,spawned:n=>`👹 ${n} oni si aggirano per Kyoto…
Non farti vedere!`,foundMany:n=>`👹 ${n} oni ti hanno visto!`,found:`👹 Un oni ti ha visto!
Scappa!`,noTurbo:"Turbo finito!",thermal:"✨ Termica!",loadingTown:"Costruzione delle vie autunnali di Kyoto…",loadFailed:n=>`Caricamento non riuscito: ${n}`,shareDialog:"Condividi",continued:n=>` (continuato ×${n})`,contWatch:"🎬 Guarda un annuncio e continua a volare",contLoading:"Caricamento dell’annuncio…",contFail:"Impossibile caricare l’annuncio",contNote:n=>`Riparti da poco prima con Turbo +1 (ne restano ${n})`,contSkip:n=>`Vedi i risultati (${n})`,contGo:`🪂 Continua a volare!
Bonus: Turbo +1 🚀`,resumeApp:"Riprendi",howtoApp:[["👹","<b>Acchiapparello con gli oni!</b> 20 oni si aggirano attorno ai luoghi famosi di Kyoto. Se ti avvicini, ti vedono e ti inseguono. Se ti prendono, perdi. Ogni pallone scoppiato aggiunge un oni, e col tempo diventano più veloci"],["🎯","Scoppia i palloni sopra i luoghi famosi per superare i checkpoint! Fuochi d’artificio e <b>Turbo +1</b>. Scoppiali tutti per vincere"],["🕹","Pilota con la levetta in basso a sinistra. Su per salire, giù per scendere (e accelerare), ai lati per virare"],["🚀","Tieni premuto «Turbo» per accelerare. Inizi con <b>1</b> e ne ottieni altri dai palloni"],["👀","Il pulsante «Vista» cambia la telecamera (dietro ⇔ pilota)"],["⏳","Il pulsante «Epoca» viaggia nel tempo in pieno volo tra <b>oggi ⇔ l’era Showa</b>. Tram, ciminiere dei bagni pubblici e la vecchia stazione di Kyoto!"],["✨","Dove salgono scintille c’è una <b>termica</b>. Gira al suo interno per prendere quota"],["⚠","Toccare il suolo o un edificio fa finire la partita. Troppo lento e vai in stallo! Guarda un annuncio per continuare con un turbo extra (fino a 3 volte a partita)"]],howtoPause:"Tocca ⏸ in alto a destra per mettere in pausa",howtoPauseAndroid:"Tocca ⏸ in alto a destra, o Indietro, per mettere in pausa"},html:{l1:"Il salto da",lead:"Lanciati in deltaplano dal palco di Kiyomizu!<br />Gioca ad <b>acchiapparello con gli oni</b> 👹 nel cielo autunnale di Kyoto.<br />Sfuggi agli oni e scoppia tutti i palloni sopra i luoghi famosi! 🎈",loading:"Caricamento del terreno di Kyoto…",start:"🪂 Salta!",ranking:"🏆 Classifica",howto:"❓ Come giocare",quality:"Grafica",qLow:"Leggera (senza ombre, consigliata)",qHigh:"Bella (con ombre, pesante)",era:"Epoca",eraNow:"Oggi",eraShowa:"Era Showa",lang:"Lingua",mute:"Muto",height:"Altezza",speed:"Velocità",climb:"Salita",alt:"Alt.",wipe:"● Camera frontale",oni:"👹 Oni",turbo:"🚀 Turbo",turboKeys:"Spazio / Shift: turbo ・ T: epoca",stall:"⚠ Stallo! Premi ↓!",touchJet:"🚀<br />Turbo",touchCam:"Vista",touchEra:"Epoca",howtoTitle:"❓ Come giocare",howtoList:[["👹","<b>Acchiapparello con gli oni!</b> 20 oni si aggirano attorno ai luoghi famosi di Kyoto. Se ti avvicini, ti inseguono. Se ti prendono, perdi"],["🎯","Scoppia i palloni sopra i luoghi famosi per ottenere <b>Turbo +1</b>. Scoppiali tutti per vincere"],["↑ ↓","↑ per salire, ↓ per scendere (e accelerare)"],["← →","Virare a sinistra / destra"],["Spazio","Turbo (tenendo premuto). Inizi con <b>1</b>"],["C","Cambia vista (dietro ⇔ pilota)"],["T","Viaggio nel tempo tra <b>oggi ⇔ l’era Showa</b> in pieno volo (sul telefono: pulsante «Epoca»)"],["M / P","Audio / Pausa"],["✨","Dove salgono scintille c’è una <b>termica</b>. Gira al suo interno per salire"],["⚠","Toccare il suolo o un edificio fa finire la partita. Troppo lento e vai in stallo!"],["📱","Sul telefono, pilota con la levetta in basso a sinistra e accelera con il pulsante a destra"]],ok:"OK!",rankingTitle:"🏆 Classifica <small>(questo dispositivo)</small>",rankingHead:"<tr><th>#</th><th>Nome</th><th>🎈</th><th>Distanza</th><th>Data</th></tr>",close:"Chiudi",rankBanner:'🎉 <span id="rank-no">1</span>° posto! 🎉',cp:"🎈 Checkpoint",dist:"📏 Distanza",time:"⏱ Tempo",retry:"🪂 Salta ancora",share:"𝕏 Condividi",toTitle:"🏠 Inizio",pause:"⏸ Pausa",resume:"Riprendi (P)",privacy:"Informativa sulla privacy",playLink:"📱 App per Android (Google Play)",appStoreLink:"📱 App per iPhone (App Store)",adPrivacy:"Impostazioni annunci",contTitle:"😣 Un’altra possibilità!"}},jx={name:"한국어",title:"기요미즈에서 뛰어내리기",placeholder:"이름",str:{start:`🎌 기요미즈 무대 🎌
터보 ×1로 출발!`,hintTouch:"화면을 탭해서 뛰어내리기!",hintKey:"스페이스 키로 뛰어내리기!",jump:`간다!
기요미즈 무대에서
뛰어내렸다!`,visited:n=>`통과: ${n.join(" → ")}`,noBalloons:"애드벌룬을 하나도 터뜨리지 못했다…",save:"기록하기",saved:"기록했습니다",anonymous:"이름 없는 여행자",share:(n,t)=>`기요미즈 무대에서 뛰어내려 단풍 든 교토 하늘을 ${n}km 날고 애드벌룬 ${t}개를 터뜨렸다! 🎈`,noRecords:"아직 기록이 없습니다",chasing:n=>n>1?` ・추격 중 ×${n}`:" ・추격 중",toShowa:`⏳ 쇼와 초기로
타임슬립!`,toNow:`⏳ 현재로
돌아왔다!`,landed:["착륙!","땅에 내려섰습니다."],roof:["지붕에 착지!","건물 지붕에 내려섰습니다."],crash:["쾅!","건물에 부딪혔습니다."],outside:["교토 밖으로…","교토 분지를 벗어났습니다."],clear:["🏯 전부 클리어! 🏯","교토의 명소를 모두 돌고 오니에게서도 도망쳤다!"],caught:["잡혔다!","오니에게 잡혀 버렸습니다… 👹"],checkpoint:n=>`🎆 체크포인트! 🎆
${n}
터보 +1 🚀`,moreOni:n=>`
👹 망보는 오니가 늘었다! (${n}마리)`,spawned:n=>`👹 오니 ${n}마리가 교토를 배회 중…
들키지 않게 조심!`,foundMany:n=>`👹 오니 ${n}마리에게 들켰다!`,found:`👹 오니에게 들켰다!
도망쳐!`,noTurbo:"터보가 다 떨어졌다!",thermal:"✨ 상승 기류!",loadingTown:"단풍 든 교토의 거리를 만드는 중…",loadFailed:n=>`불러오지 못했습니다: ${n}`,shareDialog:"공유하기",continued:n=>` (이어하기 ${n}회)`,contWatch:"🎬 광고 보고 이어서 날기",contLoading:"광고를 불러오는 중…",contFail:"광고를 불러오지 못했습니다",contNote:n=>`조금 전 위치에서 터보 +1로 다시 날 수 있어요 (남은 횟수 ${n})`,contSkip:n=>`결과 보기 (${n})`,contGo:`🪂 이어서 날자!
터보 +1 선물 🚀`,resumeApp:"계속",howtoApp:[["👹","<b>오니 술래잡기!</b> 오니 20마리가 교토 명소 주변을 배회한다. 가까이 가면 들켜서 쫓아온다. 잡히면 패배. 애드벌룬을 하나 터뜨릴 때마다 오니가 한 마리 늘고, 시간이 지나면 빨라진다"],["🎯","명소 위의 애드벌룬을 터뜨려 체크포인트 통과! 불꽃이 터지고 <b>터보 +1</b>. 모두 터뜨리면 클리어"],["🕹","왼쪽 아래 스틱으로 조종. 위로 밀면 상승, 아래로 당기면 하강(가속), 좌우로 선회"],["🚀",'"터보" 버튼을 누르는 동안 분사. 처음엔 <b>1개</b>. 애드벌룬으로 늘어난다'],["👀",'"시점" 버튼으로 시점 전환 (뒤에서 ⇔ 조종사 시점)'],["⏳",'"시대" 버튼으로 날면서 <b>현재 ⇔ 쇼와 초기</b>로 타임슬립! 노면전차, 목욕탕 굴뚝, 옛 교토역을 볼 수 있다'],["✨","빛 알갱이가 올라가는 곳은 <b>상승 기류</b>. 안에서 선회하면 고도가 오른다"],["⚠","땅이나 건물에 닿으면 게임 종료. 속도가 너무 떨어지면 실속! 광고를 보면 이어서 날 수 있고 터보도 하나 받는다 (한 게임에 3번까지)"]],howtoPause:"오른쪽 위 ⏸ 버튼으로 일시정지",howtoPauseAndroid:"오른쪽 위 ⏸ 버튼이나 뒤로 버튼으로 일시정지"},html:{l1:"기요미즈 무대에서",l2:[..."뛰어내리기"].map(n=>`<b>${n}</b>`).join(""),lead:"행글라이더로 기요미즈 무대에서 다이브!<br />단풍 든 교토 하늘에서 <b>오니 술래잡기</b> 👹<br />오니를 피해 명소의 애드벌룬을 모두 터뜨려라! 🎈",loading:"교토의 지형을 불러오는 중…",start:"🪂 뛰어내리기!",ranking:"🏆 랭킹",howto:"❓ 게임 방법",quality:"그래픽",qLow:"가볍게 (그림자 없음, 추천)",qHigh:"예쁘게 (그림자 있음, 무거움)",era:"시대",eraNow:"현재",eraShowa:"쇼와 초기",lang:"언어",mute:"소리 끄기",height:"높이",speed:"속도",climb:"상승",alt:"해발",wipe:"● 전방 카메라",oni:"👹 오니",turbo:"🚀 터보",turboKeys:"Space / Shift: 분사 ・ T: 시대",stall:"⚠ 실속! ↓로 기수를 내려!",touchJet:"🚀<br />터보",touchCam:"시점",touchEra:"시대",howtoTitle:"❓ 게임 방법",howtoList:[["👹","<b>오니 술래잡기!</b> 오니 20마리가 교토 명소 주변을 배회한다. 가까이 가면 쫓아온다. 잡히면 패배"],["🎯","명소 위의 애드벌룬을 터뜨리면 <b>터보 +1</b>. 모두 터뜨리면 클리어"],["↑ ↓","↑ 상승, ↓ 하강 (가속)"],["← →","좌우 선회"],["Space","터보 분사 (누르는 동안). 처음엔 <b>1개</b>"],["C","시점 전환 (뒤에서 ⇔ 조종사 시점)"],["T",'날면서 <b>현재 ⇔ 쇼와 초기</b>로 타임슬립 (스마트폰은 "시대" 버튼)'],["M / P","소리 켜기/끄기 / 일시정지"],["✨","빛 알갱이가 올라가는 곳은 <b>상승 기류</b>. 안에서 선회하면 고도가 오른다"],["⚠","땅이나 건물에 닿으면 게임 종료. 속도가 너무 떨어지면 실속!"],["📱","스마트폰은 왼쪽 아래 스틱으로 조종, 오른쪽 버튼으로 터보"]],ok:"OK!",rankingTitle:"🏆 랭킹 <small>(이 기기의 기록)</small>",rankingHead:"<tr><th>#</th><th>이름</th><th>🎈</th><th>거리</th><th>날짜</th></tr>",close:"닫기",rankBanner:'🎉 랭킹 <span id="rank-no">1</span>위! 🎉',cp:"🎈 체크포인트",dist:"📏 비행 거리",time:"⏱ 비행 시간",retry:"🪂 다시 뛰어내리기",share:"𝕏 공유",toTitle:"🏠 타이틀",pause:"⏸ 일시정지",resume:"계속 (P)",privacy:"개인정보 처리방침",playLink:"📱 Android 앱 (Google Play)",appStoreLink:"📱 iPhone 앱 (App Store)",adPrivacy:"광고 설정",contTitle:"😣 한 번 더 기회!"},spots:["야사카 탑","고다이지","야사카 신사","지온인","기온 하나미코지","폰토초","산주산겐도","교토 국립박물관","도후쿠지 쓰텐교","후시미 이나리 신사","이나리산 정상","교토 타워","교토역","히가시혼간지","니시혼간지","도지 오층탑","니시키 시장","교토 고쇼","시모가모 신사","가모강 델타","헤이안 신궁","난젠지","철학의 길","은각사","다이몬지산","니조성","기타노 텐만구","다이토쿠지","가미가모 신사","금각사","료안지","닌나지","도에이 우즈마사 영화마을","아라시야마 도게쓰교","덴류지","아라시야마 대나무 숲","우메코지 공원","다이고지","교토대학","구라마데라","기후네 신사","오카자키 비와호 수로"]},Yx={name:"繁體中文",title:"從清水舞台一躍而下",placeholder:"名字",str:{start:`🎌 清水舞台 🎌
帶著渦輪 ×1 出發！`,hintTouch:"點擊畫面跳下去！",hintKey:"按空白鍵跳下去！",jump:`嘿！
從清水舞台
一躍而下！`,visited:n=>`通過：${n.join(" → ")}`,noBalloons:"一個氣球也沒打破…",save:"記錄",saved:"已記錄",anonymous:"無名旅人",share:(n,t)=>`我從清水舞台一躍而下，在秋天的京都上空飛了 ${n} 公里，打破了 ${t} 個氣球！🎈`,noRecords:"還沒有紀錄",chasing:n=>n>1?` ・追趕中 ×${n}`:" ・追趕中",toShowa:`⏳ 穿越時空
回到昭和初期！`,toNow:`⏳ 回到
現代了！`,landed:["著陸！","降落到地面了。"],roof:["降落在屋頂！","降落到建築物的屋頂上了。"],crash:["碰！","撞上建築物了。"],outside:["飛出京都了…","飛出了京都盆地。"],clear:["🏯 全部制霸！ 🏯","走遍了京都所有名勝，也甩開了鬼！"],caught:["被抓到了！","被鬼抓住了… 👹"],checkpoint:n=>`🎆 檢查點！ 🎆
${n}
渦輪 +1 🚀`,moreOni:n=>`
👹 看守的鬼變多了！（${n} 隻）`,spawned:n=>`👹 ${n} 隻鬼在京都徘徊…
小心別被發現！`,foundMany:n=>`👹 被 ${n} 隻鬼發現了！`,found:`👹 被鬼發現了！
快逃！`,noTurbo:"渦輪用完了！",thermal:"✨ 上升氣流！",loadingTown:"正在建構秋天的京都街景…",loadFailed:n=>`載入失敗：${n}`,shareDialog:"分享",continued:n=>`（接關 ${n} 次）`,contWatch:"🎬 看廣告繼續飛",contLoading:"正在載入廣告…",contFail:"無法載入廣告",contNote:n=>`可以從稍早的位置重新起飛，再送渦輪 +1（還剩 ${n} 次）`,contSkip:n=>`查看結果（${n}）`,contGo:`🪂 繼續飛！
送你渦輪 +1 🚀`,resumeApp:"繼續",howtoApp:[["👹","<b>和鬼玩捉迷藏！</b>20 隻鬼在京都名勝附近徘徊。靠近就會被發現並被追趕。被抓到就輸了。每打破一個氣球就多一隻鬼，時間越久鬼越快"],["🎯","打破名勝上空的氣球來通過檢查點！煙火升空並獲得<b>渦輪 +1</b>。全部打破就過關"],["🕹","用左下的搖桿操控。往上推上升，往下拉下降（加速），左右轉彎"],["🚀","按住「渦輪」按鈕時噴射加速。一開始有<b>1 個</b>，打破氣球可以增加"],["👀","「視角」按鈕切換視角（後方 ⇔ 駕駛員）"],["⏳","「時代」按鈕讓你在飛行中穿越<b>現代 ⇔ 昭和初期</b>！可以看到路面電車、澡堂煙囪和舊京都車站"],["✨","光點往上飄的地方是<b>上升氣流</b>。在裡面盤旋就能升高"],["⚠","碰到地面或建築物遊戲就結束。速度太慢會失速！看廣告可以接著飛，還送一個渦輪（每局最多 3 次）"]],howtoPause:"按右上角的 ⏸ 按鈕暫停",howtoPauseAndroid:"按右上角的 ⏸ 按鈕或返回鍵暫停"},html:{l1:"從清水舞台",l2:[..."一躍而下"].map(n=>`<b>${n}</b>`).join(""),lead:"乘著滑翔翼從清水舞台一躍而下！<br />在秋天的京都上空和<b>鬼玩捉迷藏</b> 👹<br />甩開鬼，打破名勝上空的所有氣球！🎈",loading:"正在載入京都的地形…",start:"🪂 跳下去！",ranking:"🏆 排行榜",howto:"❓ 玩法",quality:"畫質",qLow:"輕量（無陰影，推薦）",qHigh:"精美（有陰影，較耗效能）",era:"時代",eraNow:"現代",eraShowa:"昭和初期",lang:"語言",mute:"靜音",height:"高度",speed:"速度",climb:"上升",alt:"海拔",wipe:"● 前方鏡頭",oni:"👹 鬼",turbo:"🚀 渦輪",turboKeys:"空白鍵 / Shift：噴射 ・ T：時代",stall:"⚠ 失速！按 ↓ 壓低機頭！",touchJet:"🚀<br />渦輪",touchCam:"視角",touchEra:"時代",howtoTitle:"❓ 玩法",howtoList:[["👹","<b>和鬼玩捉迷藏！</b>20 隻鬼在京都名勝附近徘徊。靠近就會被追趕。被抓到就輸了"],["🎯","打破名勝上空的氣球獲得<b>渦輪 +1</b>。全部打破就過關"],["↑ ↓","↑ 上升，↓ 下降（加速）"],["← →","左右轉彎"],["空白鍵","渦輪噴射（按住時）。一開始有<b>1 個</b>"],["C","切換視角（後方 ⇔ 駕駛員）"],["T","飛行中穿越<b>現代 ⇔ 昭和初期</b>（手機上用「時代」按鈕）"],["M / P","聲音開關 / 暫停"],["✨","光點往上飄的地方是<b>上升氣流</b>。在裡面盤旋就能升高"],["⚠","碰到地面或建築物遊戲就結束。速度太慢會失速！"],["📱","手機用左下的搖桿操控，右邊的按鈕噴射"]],ok:"OK！",rankingTitle:"🏆 排行榜 <small>（本裝置的紀錄）</small>",rankingHead:"<tr><th>#</th><th>名字</th><th>🎈</th><th>距離</th><th>日期</th></tr>",close:"關閉",rankBanner:'🎉 排行第 <span id="rank-no">1</span> 名！ 🎉',cp:"🎈 檢查點",dist:"📏 飛行距離",time:"⏱ 飛行時間",retry:"🪂 再跳一次",share:"𝕏 分享",toTitle:"🏠 標題",pause:"⏸ 暫停",resume:"繼續（P）",privacy:"隱私權政策",playLink:"📱 Android 版 App（Google Play）",appStoreLink:"📱 iPhone 版 App（App Store）",adPrivacy:"廣告設定",contTitle:"😣 再給你一次機會！"},spots:["八坂塔","高台寺","八坂神社","知恩院","祇園 花見小路","先斗町","三十三間堂","京都國立博物館","東福寺 通天橋","伏見稻荷大社","稻荷山 山頂","京都塔","京都車站","東本願寺","西本願寺","東寺 五重塔","錦市場","京都御所","下鴨神社","鴨川三角洲","平安神宮","南禪寺","哲學之道","銀閣寺","大文字山","二條城","北野天滿宮","大德寺","上賀茂神社","金閣寺","龍安寺","仁和寺","東映太秦映畫村","嵐山 渡月橋","天龍寺","嵐山 竹林小徑","梅小路公園","醍醐寺","京都大學","鞍馬寺","貴船神社","岡崎 琵琶湖疏水"]},Zx={name:"Bahasa Indonesia",title:"Terjun dari Kiyomizu",placeholder:"Nama",str:{start:`🎌 Panggung Kiyomizu 🎌
Mulai dengan Turbo ×1!`,hintTouch:"Ketuk layar untuk terjun!",hintKey:"Tekan Spasi untuk terjun!",jump:`Ayo!
Terjun dari
panggung Kiyomizu!`,visited:n=>`Dikunjungi: ${n.join(" → ")}`,noBalloons:"Tidak ada balon yang pecah…",save:"Simpan",saved:"Tersimpan",anonymous:"Pelancong tanpa nama",share:(n,t)=>`Aku terjun dari panggung Kiyomizu, terbang ${n} km di atas Kyoto musim gugur, dan memecahkan ${t} balon! 🎈`,noRecords:"Belum ada rekor",chasing:n=>n>1?` ・Dikejar ×${n}`:" ・Dikejar",toShowa:`⏳ Kembali ke masa lalu:
era Showa!`,toNow:`⏳ Kembali
ke masa kini!`,landed:["Mendarat!","Kamu menyentuh tanah."],roof:["Mendarat di atap!","Kamu mendarat di atap gedung."],crash:["Duar!","Kamu menabrak gedung."],outside:["Keluar dari Kyoto…","Kamu terbang keluar dari lembah Kyoto."],clear:["🏯 Tamat! 🏯","Kamu mengunjungi semua tempat di Kyoto dan lolos dari oni!"],caught:["Tertangkap!","Oni menangkapmu… 👹"],checkpoint:n=>`🎆 Checkpoint! 🎆
${n}
Turbo +1 🚀`,moreOni:n=>`
👹 Satu oni lagi berjaga! (${n})`,spawned:n=>`👹 ${n} oni berkeliaran di Kyoto…
Jangan sampai ketahuan!`,foundMany:n=>`👹 ${n} oni melihatmu!`,found:`👹 Oni melihatmu!
Lari!`,noTurbo:"Turbo habis!",thermal:"✨ Arus panas!",loadingTown:"Menyusun jalan-jalan Kyoto musim gugur…",loadFailed:n=>`Gagal memuat: ${n}`,shareDialog:"Bagikan",continued:n=>` (lanjut ×${n})`,contWatch:"🎬 Tonton iklan untuk terus terbang",contLoading:"Memuat iklan…",contFail:"Iklan tidak bisa dimuat",contNote:n=>`Terbang lagi dari sesaat sebelumnya dengan Turbo +1 (sisa ${n})`,contSkip:n=>`Lihat hasil (${n})`,contGo:`🪂 Terus terbang!
Bonus: Turbo +1 🚀`,resumeApp:"Lanjut",howtoApp:[["👹","<b>Kejar-kejaran dengan oni!</b> 20 oni berkeliaran di sekitar tempat terkenal di Kyoto. Kalau kamu mendekat, mereka melihatmu dan mengejar. Kalau tertangkap, kamu kalah. Setiap balon yang pecah menambah satu oni, dan mereka makin cepat"],["🎯","Pecahkan balon di atas tempat terkenal untuk melewati checkpoint! Kembang api menyala dan kamu dapat <b>Turbo +1</b>. Pecahkan semua untuk menang"],["🕹","Kemudikan dengan tuas di kiri bawah. Ke atas untuk naik, ke bawah untuk turun (lebih cepat), ke samping untuk berbelok"],["🚀",'Tahan tombol "Turbo" untuk mempercepat. Mulai dengan <b>1</b>, tambah dari balon'],["👀",'Tombol "Kamera" mengganti sudut pandang (belakang ⇔ pilot)'],["⏳",'Tombol "Era" membawamu di tengah terbang antara <b>masa kini ⇔ era Showa awal</b>. Lihat trem, cerobong pemandian umum, dan Stasiun Kyoto lama!'],["✨","Di tempat kilau naik ada <b>arus panas</b>. Berputar di dalamnya untuk naik"],["⚠","Menyentuh tanah atau gedung mengakhiri permainan. Terlalu lambat membuatmu stall! Tonton iklan untuk terus terbang dan dapat turbo bonus (maks. 3 kali per permainan)"]],howtoPause:"Ketuk ⏸ di kanan atas untuk jeda",howtoPauseAndroid:"Ketuk ⏸ di kanan atas, atau tombol Kembali, untuk jeda"},html:{l1:"Terjun dari",lead:"Terjun dengan gantole dari panggung Kiyomizu!<br />Main <b>kejar-kejaran dengan oni</b> 👹 di langit musim gugur Kyoto.<br />Lolos dari oni dan pecahkan semua balon di atas tempat terkenal! 🎈",loading:"Memuat medan Kyoto…",start:"🪂 Terjun!",ranking:"🏆 Peringkat",howto:"❓ Cara main",quality:"Grafis",qLow:"Ringan (tanpa bayangan, disarankan)",qHigh:"Indah (dengan bayangan, berat)",era:"Era",eraNow:"Masa kini",eraShowa:"Era Showa awal",lang:"Bahasa",mute:"Senyap",height:"Tinggi",speed:"Kecepatan",climb:"Naik",alt:"Ketinggian",wipe:"● Kamera depan",oni:"👹 Oni",turbo:"🚀 Turbo",turboKeys:"Spasi / Shift: turbo ・ T: era",stall:"⚠ Stall! Tekan ↓ untuk turun!",touchJet:"🚀<br />Turbo",touchCam:"Kamera",touchEra:"Era",howtoTitle:"❓ Cara main",howtoList:[["👹","<b>Kejar-kejaran dengan oni!</b> 20 oni berkeliaran di sekitar tempat terkenal di Kyoto. Kalau mendekat, mereka mengejarmu. Kalau tertangkap, kamu kalah"],["🎯","Pecahkan balon di atas tempat terkenal untuk dapat <b>Turbo +1</b>. Pecahkan semua untuk menang"],["↑ ↓","↑ untuk naik, ↓ untuk turun (lebih cepat)"],["← →","Belok kiri / kanan"],["Spasi","Turbo (selama ditahan). Mulai dengan <b>1</b>"],["C","Ganti kamera (belakang ⇔ pilot)"],["T",'Pindah zaman antara <b>masa kini ⇔ era Showa awal</b> saat terbang (di ponsel: tombol "Era")'],["M / P","Suara / Jeda"],["✨","Di tempat kilau naik ada <b>arus panas</b>. Berputar di dalamnya untuk naik"],["⚠","Menyentuh tanah atau gedung mengakhiri permainan. Terlalu lambat membuatmu stall!"],["📱","Di ponsel, kemudikan dengan tuas di kiri bawah dan percepat dengan tombol di kanan"]],ok:"OK!",rankingTitle:"🏆 Peringkat <small>(perangkat ini)</small>",rankingHead:"<tr><th>#</th><th>Nama</th><th>🎈</th><th>Jarak</th><th>Tanggal</th></tr>",close:"Tutup",rankBanner:'🎉 Peringkat <span id="rank-no">1</span>! 🎉',cp:"🎈 Checkpoint",dist:"📏 Jarak",time:"⏱ Waktu",retry:"🪂 Terjun lagi",share:"𝕏 Bagikan",toTitle:"🏠 Awal",pause:"⏸ Jeda",resume:"Lanjut (P)",privacy:"Kebijakan Privasi",playLink:"📱 Aplikasi Android (Google Play)",appStoreLink:"📱 Aplikasi iPhone (App Store)",adPrivacy:"Pengaturan iklan",contTitle:"😣 Satu kesempatan lagi!"}},Jx={name:"Русский",title:"Прыжок с Киёмидзу",placeholder:"Имя",str:{start:`🎌 Сцена Киёмидзу 🎌
Старт с турбо ×1!`,hintTouch:"Коснитесь экрана, чтобы прыгнуть!",hintKey:"Нажмите пробел, чтобы прыгнуть!",jump:`Вперёд!
Прыжок со сцены
Киёмидзу!`,visited:n=>`Пройдено: ${n.join(" → ")}`,noBalloons:"Ни одного шара не лопнуло…",save:"Сохранить",saved:"Сохранено",anonymous:"Безымянный путник",share:(n,t)=>`Я прыгнул со сцены Киёмидзу, пролетел ${n} км над осенним Киото и лопнул шаров: ${t}! 🎈`,noRecords:"Рекордов пока нет",chasing:n=>n>1?` ・Погоня ×${n}`:" ・Погоня",toShowa:`⏳ Путешествие во времени
в эпоху Сёва!`,toNow:`⏳ Снова
в наши дни!`,landed:["Посадка!","Вы коснулись земли."],roof:["На крыше!","Вы приземлились на крышу."],crash:["Бах!","Вы врезались в здание."],outside:["Вне Киото…","Вы вылетели за пределы котловины Киото."],clear:["🏯 Всё пройдено! 🏯","Вы облетели все места Киото и ушли от демонов!"],caught:["Пойман!","Демон схватил вас… 👹"],checkpoint:n=>`🎆 Контрольная точка! 🎆
${n}
Турбо +1 🚀`,moreOni:n=>`
👹 Ещё один демон на страже! (${n})`,spawned:n=>`👹 Демонов в Киото: ${n}…
Не попадайтесь им на глаза!`,foundMany:n=>`👹 Вас заметили демоны: ${n}!`,found:`👹 Демон вас заметил!
Бегите!`,noTurbo:"Турбо закончилось!",thermal:"✨ Термик!",loadingTown:"Строим осенние улицы Киото…",loadFailed:n=>`Не удалось загрузить: ${n}`,shareDialog:"Поделиться",continued:n=>` (продолжений: ${n})`,contWatch:"🎬 Посмотреть рекламу и лететь дальше",contLoading:"Загрузка рекламы…",contFail:"Не удалось загрузить рекламу",contNote:n=>`Можно продолжить чуть раньше с турбо +1 (осталось: ${n})`,contSkip:n=>`К результатам (${n})`,contGo:`🪂 Летим дальше!
Подарок: турбо +1 🚀`,resumeApp:"Продолжить",howtoApp:[["👹","<b>Догонялки с демонами они!</b> 20 демонов бродят у достопримечательностей Киото. Подлетите близко — заметят и погонятся. Поймают — проигрыш. Каждый лопнувший шар добавляет демона, и со временем они ускоряются"],["🎯","Лопайте шары над достопримечательностями, чтобы пройти контрольные точки! Салют и <b>турбо +1</b>. Лопните все, чтобы победить"],["🕹","Управляйте джойстиком слева внизу. Вверх — набор высоты, вниз — снижение (разгон), в стороны — поворот"],["🚀","Удерживайте «Турбо» для ускорения. В начале есть <b>1</b>, ещё дают шары"],["👀","Кнопка «Вид» переключает камеру (сзади ⇔ пилот)"],["⏳","Кнопка «Эпоха» прямо в полёте переносит между <b>сегодня ⇔ ранней эпохой Сёва</b>. Трамваи, трубы общественных бань и старый вокзал Киото!"],["✨","Где поднимаются искорки, там <b>термик</b>. Кружите в нём, чтобы набрать высоту"],["⚠","Коснулись земли или здания — игра окончена. Слишком медленно — сваливание! Посмотрите рекламу, чтобы лететь дальше с бонусным турбо (до 3 раз за игру)"]],howtoPause:"Пауза — кнопка ⏸ справа вверху",howtoPauseAndroid:"Пауза — кнопка ⏸ справа вверху или кнопка «Назад»"},html:{l1:"Прыжок с",l2:[..."КИЁМИДЗУ"].map(n=>`<b>${n}</b>`).join(""),lead:"Прыгайте на дельтаплане со сцены Киёмидзу!<br />Играйте в <b>догонялки с демонами</b> 👹 в осеннем небе Киото.<br />Уходите от демонов и лопайте все шары над достопримечательностями! 🎈",loading:"Загрузка рельефа Киото…",start:"🪂 Прыжок!",ranking:"🏆 Рейтинг",howto:"❓ Как играть",quality:"Графика",qLow:"Лёгкая (без теней, рекомендуется)",qHigh:"Красивая (с тенями, тяжёлая)",era:"Эпоха",eraNow:"Сегодня",eraShowa:"Ранняя Сёва",lang:"Язык",mute:"Без звука",height:"Высота",speed:"Скорость",climb:"Подъём",alt:"Абс. выс.",wipe:"● Передняя камера",oni:"👹 Демон",turbo:"🚀 Турбо",turboKeys:"Пробел / Shift: турбо ・ T: эпоха",stall:"⚠ Сваливание! Нажмите ↓!",touchJet:"🚀<br />Турбо",touchCam:"Вид",touchEra:"Эпоха",howtoTitle:"❓ Как играть",howtoList:[["👹","<b>Догонялки с демонами!</b> 20 демонов бродят у достопримечательностей Киото. Подлетите близко — погонятся. Поймают — проигрыш"],["🎯","Лопайте шары над достопримечательностями и получайте <b>турбо +1</b>. Лопните все, чтобы победить"],["↑ ↓","↑ набор высоты, ↓ снижение (разгон)"],["← →","Поворот влево / вправо"],["Пробел","Турбо (пока удерживаете). В начале есть <b>1</b>"],["C","Сменить вид (сзади ⇔ пилот)"],["T","В полёте — путешествие между <b>сегодня ⇔ эпохой Сёва</b> (на телефоне: кнопка «Эпоха»)"],["M / P","Звук / Пауза"],["✨","Где поднимаются искорки, там <b>термик</b>. Кружите в нём, чтобы подняться"],["⚠","Коснулись земли или здания — игра окончена. Слишком медленно — сваливание!"],["📱","На телефоне управляйте джойстиком слева внизу, турбо — кнопкой справа"]],ok:"OK!",rankingTitle:"🏆 Рейтинг <small>(это устройство)</small>",rankingHead:"<tr><th>#</th><th>Имя</th><th>🎈</th><th>Дистанция</th><th>Дата</th></tr>",close:"Закрыть",rankBanner:'🎉 <span id="rank-no">1</span>-е место! 🎉',cp:"🎈 Контрольные точки",dist:"📏 Дистанция",time:"⏱ Время",retry:"🪂 Прыгнуть снова",share:"𝕏 Поделиться",toTitle:"🏠 В меню",pause:"⏸ Пауза",resume:"Продолжить (P)",privacy:"Политика конфиденциальности",playLink:"📱 Приложение для Android (Google Play)",appStoreLink:"📱 Приложение для iPhone (App Store)",adPrivacy:"Настройки рекламы",contTitle:"😣 Ещё один шанс!"},spots:["Пагода Ясака","Кодай-дзи","Ясака","Тион-ин","Гион, Ханамикодзи","Понтотё","Сандзюсангэн-до","Национальный музей Киото","Тофуку-дзи, мост Цутэнкё","Фусими Инари","Вершина горы Инари","Башня Киото","Вокзал Киото","Хигаси Хонган-дзи","Ниси Хонган-дзи","Пагода То-дзи","Рынок Нисики","Императорский дворец Киото","Симогамо","Дельта реки Камо","Хэйан-дзингу","Нандзэн-дзи","Тропа философа","Гинкаку-дзи (Серебряный павильон)","Гора Даймондзи","Замок Нидзё","Китано Тэммангу","Дайтоку-дзи","Камигамо","Кинкаку-дзи (Золотой павильон)","Рёан-дзи","Нинна-дзи","Киностудия Тоэй Удзумаса","Арасияма, мост Тогэцукё","Тэнрю-дзи","Бамбуковая роща Арасияма","Парк Умэкодзи","Дайго-дзи","Университет Киото","Курама-дэра","Кифунэ","Окадзаки, канал Бива"]},Qx={name:"Tiếng Việt",title:"Nhảy từ Kiyomizu",placeholder:"Tên",str:{start:`🎌 Sân khấu Kiyomizu 🎌
Bắt đầu với Turbo ×1!`,hintTouch:"Chạm màn hình để nhảy!",hintKey:"Nhấn Space để nhảy!",jump:`Đi nào!
Nhảy từ sân khấu
Kiyomizu!`,visited:n=>`Đã ghé: ${n.join(" → ")}`,noBalloons:"Chưa làm nổ quả bóng nào…",save:"Lưu",saved:"Đã lưu",anonymous:"Lữ khách vô danh",share:(n,t)=>`Mình đã nhảy từ sân khấu Kiyomizu, bay ${n} km trên Kyoto mùa thu và làm nổ ${t} quả bóng! 🎈`,noRecords:"Chưa có kỷ lục",chasing:n=>n>1?` ・Đang đuổi ×${n}`:" ・Đang đuổi",toShowa:`⏳ Du hành thời gian
về thời Showa!`,toNow:`⏳ Trở về
hiện tại!`,landed:["Hạ cánh!","Bạn đã chạm đất."],roof:["Đáp xuống mái nhà!","Bạn đã đáp xuống một mái nhà."],crash:["Rầm!","Bạn đã đâm vào một tòa nhà."],outside:["Ra khỏi Kyoto…","Bạn đã bay ra khỏi lòng chảo Kyoto."],clear:["🏯 Hoàn thành! 🏯","Bạn đã ghé mọi địa danh ở Kyoto và thoát khỏi lũ oni!"],caught:["Bị bắt!","Oni đã bắt được bạn… 👹"],checkpoint:n=>`🎆 Điểm kiểm tra! 🎆
${n}
Turbo +1 🚀`,moreOni:n=>`
👹 Thêm một oni canh gác! (${n})`,spawned:n=>`👹 ${n} oni đang lảng vảng ở Kyoto…
Đừng để bị phát hiện!`,foundMany:n=>`👹 ${n} oni đã thấy bạn!`,found:`👹 Oni đã thấy bạn!
Chạy mau!`,noTurbo:"Hết turbo!",thermal:"✨ Luồng khí nóng!",loadingTown:"Đang dựng phố phường Kyoto mùa thu…",loadFailed:n=>`Tải thất bại: ${n}`,shareDialog:"Chia sẻ",continued:n=>` (chơi tiếp ×${n})`,contWatch:"🎬 Xem quảng cáo để bay tiếp",contLoading:"Đang tải quảng cáo…",contFail:"Không tải được quảng cáo",contNote:n=>`Bay lại từ chỗ lúc nãy, kèm Turbo +1 (còn ${n} lần)`,contSkip:n=>`Xem kết quả (${n})`,contGo:`🪂 Bay tiếp nào!
Tặng: Turbo +1 🚀`,resumeApp:"Tiếp tục",howtoApp:[["👹","<b>Đuổi bắt với oni!</b> 20 oni lảng vảng quanh các địa danh ở Kyoto. Lại gần là chúng phát hiện và đuổi theo. Bị bắt là thua. Mỗi quả bóng nổ thêm một oni, và chúng nhanh dần"],["🎯","Làm nổ bóng bay trên các địa danh để qua điểm kiểm tra! Pháo hoa bừng lên và bạn được <b>Turbo +1</b>. Làm nổ hết để thắng"],["🕹","Điều khiển bằng cần ở góc dưới bên trái. Đẩy lên để bay lên, kéo xuống để hạ (tăng tốc), sang hai bên để rẽ"],["🚀",'Giữ nút "Turbo" để tăng tốc. Bắt đầu với <b>1</b>, nhận thêm từ bóng bay'],["👀",'Nút "Góc nhìn" đổi camera (phía sau ⇔ phi công)'],["⏳",'Nút "Thời đại" đưa bạn qua lại giữa <b>hiện tại ⇔ đầu thời Showa</b> khi đang bay. Ngắm tàu điện, ống khói nhà tắm công cộng và nhà ga Kyoto cũ!'],["✨","Nơi có đốm sáng bay lên là <b>luồng khí nóng</b>. Lượn vòng trong đó để lên cao"],["⚠","Chạm đất hoặc tòa nhà là hết lượt. Bay quá chậm sẽ bị mất lực nâng! Xem quảng cáo để bay tiếp và nhận thêm turbo (tối đa 3 lần mỗi ván)"]],howtoPause:"Chạm ⏸ ở góc trên bên phải để tạm dừng",howtoPauseAndroid:"Chạm ⏸ ở góc trên bên phải, hoặc nút Quay lại, để tạm dừng"},html:{l1:"Nhảy từ",lead:"Nhảy dù lượn từ sân khấu Kiyomizu!<br />Chơi <b>đuổi bắt với oni</b> 👹 trên bầu trời mùa thu Kyoto.<br />Thoát khỏi oni và làm nổ mọi quả bóng trên các địa danh! 🎈",loading:"Đang tải địa hình Kyoto…",start:"🪂 Nhảy!",ranking:"🏆 Xếp hạng",howto:"❓ Cách chơi",quality:"Đồ họa",qLow:"Nhẹ (không bóng, khuyên dùng)",qHigh:"Đẹp (có bóng, nặng)",era:"Thời đại",eraNow:"Hiện tại",eraShowa:"Đầu thời Showa",lang:"Ngôn ngữ",mute:"Tắt tiếng",height:"Độ cao",speed:"Tốc độ",climb:"Lên",alt:"Cao độ",wipe:"● Camera trước",oni:"👹 Oni",turbo:"🚀 Turbo",turboKeys:"Space / Shift: turbo ・ T: thời đại",stall:"⚠ Mất lực nâng! Nhấn ↓!",touchJet:"🚀<br />Turbo",touchCam:"Góc nhìn",touchEra:"Thời đại",howtoTitle:"❓ Cách chơi",howtoList:[["👹","<b>Đuổi bắt với oni!</b> 20 oni lảng vảng quanh các địa danh ở Kyoto. Lại gần là chúng đuổi theo. Bị bắt là thua"],["🎯","Làm nổ bóng bay trên các địa danh để nhận <b>Turbo +1</b>. Làm nổ hết để thắng"],["↑ ↓","↑ bay lên, ↓ hạ xuống (tăng tốc)"],["← →","Rẽ trái / phải"],["Space","Turbo (khi giữ). Bắt đầu với <b>1</b>"],["C","Đổi góc nhìn (phía sau ⇔ phi công)"],["T",'Du hành giữa <b>hiện tại ⇔ đầu thời Showa</b> khi đang bay (trên điện thoại: nút "Thời đại")'],["M / P","Âm thanh / Tạm dừng"],["✨","Nơi có đốm sáng bay lên là <b>luồng khí nóng</b>. Lượn vòng để lên cao"],["⚠","Chạm đất hoặc tòa nhà là hết lượt. Bay quá chậm sẽ bị mất lực nâng!"],["📱","Trên điện thoại, điều khiển bằng cần ở góc dưới bên trái và tăng tốc bằng nút bên phải"]],ok:"OK!",rankingTitle:"🏆 Xếp hạng <small>(máy này)</small>",rankingHead:"<tr><th>#</th><th>Tên</th><th>🎈</th><th>Quãng đường</th><th>Ngày</th></tr>",close:"Đóng",rankBanner:'🎉 Hạng <span id="rank-no">1</span>! 🎉',cp:"🎈 Điểm kiểm tra",dist:"📏 Quãng đường",time:"⏱ Thời gian",retry:"🪂 Nhảy lần nữa",share:"𝕏 Chia sẻ",toTitle:"🏠 Màn đầu",pause:"⏸ Tạm dừng",resume:"Tiếp tục (P)",privacy:"Chính sách quyền riêng tư",playLink:"📱 Ứng dụng Android (Google Play)",appStoreLink:"📱 Ứng dụng iPhone (App Store)",adPrivacy:"Cài đặt quảng cáo",contTitle:"😣 Thêm một cơ hội!"}},ty={name:"Türkçe",title:"Kiyomizu’dan Atla",placeholder:"Ad",str:{start:`🎌 Kiyomizu sahnesi 🎌
Turbo ×1 ile başlıyorsun!`,hintTouch:"Atlamak için ekrana dokun!",hintKey:"Atlamak için Boşluk tuşuna bas!",jump:`Haydi!
Kiyomizu sahnesinden
atlıyorsun!`,visited:n=>`Ziyaret edilenler: ${n.join(" → ")}`,noBalloons:"Hiç balon patlatılmadı…",save:"Kaydet",saved:"Kaydedildi",anonymous:"İsimsiz gezgin",share:(n,t)=>`Kiyomizu sahnesinden atladım, sonbahar Kyoto'sunun üzerinde ${n} km uçtum ve ${t} balon patlattım! 🎈`,noRecords:"Henüz rekor yok",chasing:n=>n>1?` ・Takipte ×${n}`:" ・Takipte",toShowa:`⏳ Showa dönemine
zaman yolculuğu!`,toNow:`⏳ Bugüne
geri döndün!`,landed:["İniş!","Yere indin."],roof:["Çatıya iniş!","Bir çatıya indin."],crash:["Güm!","Bir binaya çarptın."],outside:["Kyoto’nun dışına…","Kyoto havzasının dışına uçtun."],clear:["🏯 Tamamlandı! 🏯","Kyoto’daki tüm yerleri gezdin ve onilerden kaçtın!"],caught:["Yakalandın!","Bir oni seni yakaladı… 👹"],checkpoint:n=>`🎆 Kontrol noktası! 🎆
${n}
Turbo +1 🚀`,moreOni:n=>`
👹 Bir oni daha nöbette! (${n})`,spawned:n=>`👹 ${n} oni Kyoto’da dolaşıyor…
Yakalanma!`,foundMany:n=>`👹 ${n} oni seni gördü!`,found:`👹 Bir oni seni gördü!
Kaç!`,noTurbo:"Turbo bitti!",thermal:"✨ Termal!",loadingTown:"Kyoto’nun sonbahar sokakları kuruluyor…",loadFailed:n=>`Yüklenemedi: ${n}`,shareDialog:"Paylaş",continued:n=>` (devam ×${n})`,contWatch:"🎬 Reklam izle, uçmaya devam et",contLoading:"Reklam yükleniyor…",contFail:"Reklam yüklenemedi",contNote:n=>`Biraz önceki yerden Turbo +1 ile yeniden uç (${n} hak kaldı)`,contSkip:n=>`Sonuçları gör (${n})`,contGo:`🪂 Uçmaya devam!
Hediye: Turbo +1 🚀`,resumeApp:"Devam",howtoApp:[["👹","<b>Onilerle kovalamaca!</b> Kyoto’nun ünlü yerleri çevresinde 20 oni dolaşıyor. Yaklaşırsan seni görüp kovalarlar. Yakalanırsan kaybedersin. Patlattığın her balon bir oni daha ekler ve zamanla hızlanırlar"],["🎯","Ünlü yerlerin üzerindeki balonları patlatıp kontrol noktalarından geç! Havai fişekler patlar ve <b>Turbo +1</b> kazanırsın. Hepsini patlatırsan kazanırsın"],["🕹","Sol alttaki kolla yönlendir. Yukarı tırmanmak, aşağı alçalmak (hızlanmak), yanlara dönmek için"],["🚀",'"Turbo" düğmesini basılı tutarak hızlan. <b>1</b> ile başlarsın, balonlardan daha fazla kazanırsın'],["👀",'"Görüş" düğmesi kamerayı değiştirir (arkadan ⇔ pilot)'],["⏳",'"Dönem" düğmesiyle uçarken <b>bugün ⇔ erken Showa dönemi</b> arasında geçiş yap. Tramvayları, hamam bacalarını ve eski Kyoto İstasyonu’nu gör!'],["✨","Işıltıların yükseldiği yerde <b>termal</b> vardır. İçinde dönerek yüksel"],["⚠","Yere ya da binaya değersen oyun biter. Çok yavaş uçarsan stall olursun! Reklam izleyerek uçmaya devam et ve ekstra turbo kazan (oyun başına en fazla 3 kez)"]],howtoPause:"Duraklatmak için sağ üstteki ⏸ düğmesine dokun",howtoPauseAndroid:"Duraklatmak için sağ üstteki ⏸ düğmesine ya da Geri düğmesine dokun"},html:{l1:"Büyük atlayış:",lead:"Kiyomizu sahnesinden delta kanatla atla!<br />Kyoto’nun sonbahar göğünde <b>onilerle kovalamaca</b> 👹 oyna.<br />Onilerden kaç ve ünlü yerlerin üzerindeki tüm balonları patlat! 🎈",loading:"Kyoto’nun arazisi yükleniyor…",start:"🪂 Atla!",ranking:"🏆 Sıralama",howto:"❓ Nasıl oynanır",quality:"Grafik",qLow:"Hafif (gölgesiz, önerilen)",qHigh:"Güzel (gölgeli, ağır)",era:"Dönem",eraNow:"Bugün",eraShowa:"Erken Showa",lang:"Dil",mute:"Sessiz",height:"Yükseklik",speed:"Hız",climb:"Tırmanış",alt:"Rakım",wipe:"● Ön kamera",oni:"👹 Oni",turbo:"🚀 Turbo",turboKeys:"Boşluk / Shift: turbo ・ T: dönem",stall:"⚠ Stall! ↓ tuşuna bas!",touchJet:"🚀<br />Turbo",touchCam:"Görüş",touchEra:"Dönem",howtoTitle:"❓ Nasıl oynanır",howtoList:[["👹","<b>Onilerle kovalamaca!</b> Kyoto’nun ünlü yerleri çevresinde 20 oni dolaşıyor. Yaklaşırsan seni kovalarlar. Yakalanırsan kaybedersin"],["🎯","Ünlü yerlerin üzerindeki balonları patlat ve <b>Turbo +1</b> kazan. Hepsini patlatırsan kazanırsın"],["↑ ↓","↑ tırman, ↓ alçal (hızlan)"],["← →","Sola / sağa dön"],["Boşluk","Turbo (basılı tutarken). <b>1</b> ile başlarsın"],["C","Kamerayı değiştir (arkadan ⇔ pilot)"],["T",'Uçarken <b>bugün ⇔ erken Showa</b> arasında zaman yolculuğu (telefonda: "Dönem" düğmesi)'],["M / P","Ses / Duraklat"],["✨","Işıltıların yükseldiği yerde <b>termal</b> vardır. İçinde dönerek yüksel"],["⚠","Yere ya da binaya değersen oyun biter. Çok yavaş uçarsan stall olursun!"],["📱","Telefonda sol alttaki kolla yönlendir, sağdaki düğmeyle hızlan"]],ok:"Tamam!",rankingTitle:"🏆 Sıralama <small>(bu cihaz)</small>",rankingHead:"<tr><th>#</th><th>Ad</th><th>🎈</th><th>Mesafe</th><th>Tarih</th></tr>",close:"Kapat",rankBanner:'🎉 <span id="rank-no">1</span>. sıra! 🎉',cp:"🎈 Kontrol noktaları",dist:"📏 Mesafe",time:"⏱ Süre",retry:"🪂 Tekrar atla",share:"𝕏 Paylaş",toTitle:"🏠 Başlangıç",pause:"⏸ Duraklatıldı",resume:"Devam (P)",privacy:"Gizlilik Politikası",playLink:"📱 Android uygulaması (Google Play)",appStoreLink:"📱 iPhone uygulaması (App Store)",adPrivacy:"Reklam ayarları",contTitle:"😣 Bir şans daha!"}},ey={name:"ไทย",title:"กระโดดจากคิโยมิสึ",placeholder:"ชื่อ",str:{start:`🎌 ระเบียงคิโยมิสึ 🎌
เริ่มด้วยเทอร์โบ ×1!`,hintTouch:"แตะหน้าจอเพื่อกระโดด!",hintKey:"กด Space เพื่อกระโดด!",jump:`ไปเลย!
กระโดดจาก
ระเบียงคิโยมิสึ!`,visited:n=>`ผ่าน: ${n.join(" → ")}`,noBalloons:"ไม่ได้ทำบอลลูนแตกเลย…",save:"บันทึก",saved:"บันทึกแล้ว",anonymous:"นักเดินทางนิรนาม",share:(n,t)=>`ฉันกระโดดจากระเบียงคิโยมิสึ บินเหนือเกียวโตฤดูใบไม้ร่วง ${n} กม. และทำบอลลูนแตก ${t} ลูก! 🎈`,noRecords:"ยังไม่มีสถิติ",chasing:n=>n>1?` ・กำลังไล่ ×${n}`:" ・กำลังไล่",toShowa:`⏳ ย้อนเวลา
สู่ยุคโชวะตอนต้น!`,toNow:`⏳ กลับมา
ปัจจุบันแล้ว!`,landed:["ลงจอด!","คุณแตะพื้นแล้ว"],roof:["ลงบนหลังคา!","คุณลงจอดบนหลังคาอาคาร"],crash:["ตูม!","คุณชนอาคาร"],outside:["ออกนอกเกียวโต…","คุณบินออกนอกแอ่งเกียวโต"],clear:["🏯 พิชิตครบ! 🏯","คุณไปครบทุกสถานที่ในเกียวโต และหนีพ้นโอนิได้!"],caught:["โดนจับ!","โอนิจับคุณได้… 👹"],checkpoint:n=>`🎆 จุดเช็กพอยต์! 🎆
${n}
เทอร์โบ +1 🚀`,moreOni:n=>`
👹 โอนิเฝ้ายามเพิ่มขึ้น! (${n} ตัว)`,spawned:n=>`👹 โอนิ ${n} ตัวเดินวนอยู่ในเกียวโต…
อย่าให้เห็นนะ!`,foundMany:n=>`👹 โอนิ ${n} ตัวเห็นคุณแล้ว!`,found:`👹 โอนิเห็นคุณแล้ว!
หนีเร็ว!`,noTurbo:"เทอร์โบหมด!",thermal:"✨ กระแสอากาศร้อน!",loadingTown:"กำลังสร้างเมืองเกียวโตฤดูใบไม้ร่วง…",loadFailed:n=>`โหลดไม่สำเร็จ: ${n}`,shareDialog:"แชร์",continued:n=>` (เล่นต่อ ${n} ครั้ง)`,contWatch:"🎬 ดูโฆษณาเพื่อบินต่อ",contLoading:"กำลังโหลดโฆษณา…",contFail:"โหลดโฆษณาไม่ได้",contNote:n=>`บินต่อจากจุดก่อนหน้าเล็กน้อย พร้อมเทอร์โบ +1 (เหลือ ${n} ครั้ง)`,contSkip:n=>`ดูผล (${n})`,contGo:`🪂 บินต่อเลย!
แถมเทอร์โบ +1 🚀`,resumeApp:"เล่นต่อ",howtoApp:[["👹","<b>วิ่งไล่จับกับโอนิ!</b> โอนิ 20 ตัวเดินวนรอบสถานที่ดังของเกียวโต ถ้าเข้าใกล้จะถูกเห็นและไล่ตาม ถูกจับเมื่อไหร่ก็แพ้ ทำบอลลูนแตกหนึ่งลูกโอนิจะเพิ่มหนึ่งตัว และยิ่งนานยิ่งเร็ว"],["🎯","ทำบอลลูนเหนือสถานที่ดังให้แตกเพื่อผ่านเช็กพอยต์! มีพลุและได้<b>เทอร์โบ +1</b> ทำแตกครบทุกลูกเพื่อชนะ"],["🕹","บังคับด้วยจอยที่มุมซ้ายล่าง ดันขึ้นเพื่อไต่ระดับ ดึงลงเพื่อลดระดับ (เร่งความเร็ว) ซ้ายขวาเพื่อเลี้ยว"],["🚀",'กดปุ่ม "เทอร์โบ" ค้างไว้เพื่อเร่ง เริ่มต้นมี <b>1</b> และได้เพิ่มจากบอลลูน'],["👀",'ปุ่ม "มุมมอง" สลับกล้อง (ด้านหลัง ⇔ มุมนักบิน)'],["⏳",'ปุ่ม "ยุค" พาย้อนเวลาระหว่างบินระหว่าง <b>ปัจจุบัน ⇔ ยุคโชวะตอนต้น</b> ได้เห็นรถราง ปล่องไฟโรงอาบน้ำ และสถานีเกียวโตแบบเก่า!'],["✨","ที่ที่มีประกายลอยขึ้นคือ<b>กระแสอากาศร้อน</b> บินวนในนั้นเพื่อเพิ่มความสูง"],["⚠","แตะพื้นหรืออาคารเกมจะจบ บินช้าเกินไปจะร่วง! ดูโฆษณาเพื่อบินต่อและรับเทอร์โบเพิ่ม (สูงสุด 3 ครั้งต่อเกม)"]],howtoPause:"แตะปุ่ม ⏸ มุมขวาบนเพื่อหยุดชั่วคราว",howtoPauseAndroid:"แตะปุ่ม ⏸ มุมขวาบน หรือปุ่มย้อนกลับ เพื่อหยุดชั่วคราว"},html:{l1:"กระโดดจาก",lead:"กระโดดร่อนแฮงไกลเดอร์จากระเบียงคิโยมิสึ!<br />เล่น<b>ไล่จับกับโอนิ</b> 👹 บนท้องฟ้าฤดูใบไม้ร่วงของเกียวโต<br />หนีโอนิและทำบอลลูนเหนือสถานที่ดังให้แตกทั้งหมด! 🎈",loading:"กำลังโหลดภูมิประเทศเกียวโต…",start:"🪂 กระโดด!",ranking:"🏆 อันดับ",howto:"❓ วิธีเล่น",quality:"กราฟิก",qLow:"เบา (ไม่มีเงา แนะนำ)",qHigh:"สวย (มีเงา หนัก)",era:"ยุค",eraNow:"ปัจจุบัน",eraShowa:"โชวะตอนต้น",lang:"ภาษา",mute:"ปิดเสียง",height:"ความสูง",speed:"ความเร็ว",climb:"ไต่ระดับ",alt:"ระดับน้ำทะเล",wipe:"● กล้องหน้า",oni:"👹 โอนิ",turbo:"🚀 เทอร์โบ",turboKeys:"Space / Shift: เทอร์โบ ・ T: ยุค",stall:"⚠ ร่วง! กด ↓ ลดหัวลง!",touchJet:"🚀<br />เทอร์โบ",touchCam:"มุมมอง",touchEra:"ยุค",howtoTitle:"❓ วิธีเล่น",howtoList:[["👹","<b>วิ่งไล่จับกับโอนิ!</b> โอนิ 20 ตัวเดินวนรอบสถานที่ดังของเกียวโต ถ้าเข้าใกล้จะถูกไล่ตาม ถูกจับก็แพ้"],["🎯","ทำบอลลูนเหนือสถานที่ดังให้แตกเพื่อรับ<b>เทอร์โบ +1</b> ทำแตกครบเพื่อชนะ"],["↑ ↓","↑ ไต่ระดับ ↓ ลดระดับ (เร่งความเร็ว)"],["← →","เลี้ยวซ้าย / ขวา"],["Space","เทอร์โบ (ขณะกดค้าง) เริ่มต้นมี <b>1</b>"],["C","สลับมุมมอง (ด้านหลัง ⇔ นักบิน)"],["T",'ย้อนเวลาระหว่าง <b>ปัจจุบัน ⇔ โชวะตอนต้น</b> ขณะบิน (บนมือถือ: ปุ่ม "ยุค")'],["M / P","เสียง / หยุดชั่วคราว"],["✨","ที่ที่มีประกายลอยขึ้นคือ<b>กระแสอากาศร้อน</b> บินวนเพื่อเพิ่มความสูง"],["⚠","แตะพื้นหรืออาคารเกมจะจบ บินช้าเกินไปจะร่วง!"],["📱","บนมือถือ บังคับด้วยจอยมุมซ้ายล่าง และเร่งด้วยปุ่มทางขวา"]],ok:"ตกลง!",rankingTitle:"🏆 อันดับ <small>(เครื่องนี้)</small>",rankingHead:"<tr><th>#</th><th>ชื่อ</th><th>🎈</th><th>ระยะทาง</th><th>วันที่</th></tr>",close:"ปิด",rankBanner:'🎉 อันดับ <span id="rank-no">1</span>! 🎉',cp:"🎈 เช็กพอยต์",dist:"📏 ระยะทาง",time:"⏱ เวลา",retry:"🪂 กระโดดอีกครั้ง",share:"𝕏 แชร์",toTitle:"🏠 หน้าแรก",pause:"⏸ หยุดชั่วคราว",resume:"เล่นต่อ (P)",privacy:"นโยบายความเป็นส่วนตัว",playLink:"📱 แอป Android (Google Play)",appStoreLink:"📱 แอป iPhone (App Store)",adPrivacy:"ตั้งค่าโฆษณา",contTitle:"😣 อีกสักครั้ง!"}},ny={name:"العربية",rtl:!0,title:"القفز من كيوميزو",placeholder:"الاسم",str:{start:`🎌 منصة كيوميزو 🎌
ابدأ مع تيربو ×1!`,hintTouch:"المس الشاشة للقفز!",hintKey:"اضغط المسافة للقفز!",jump:`هيا!
القفز من
منصة كيوميزو!`,visited:n=>`تمت زيارة: ${n.join(" ← ")}`,noBalloons:"لم تفرقع أي بالون…",save:"حفظ",saved:"تم الحفظ",anonymous:"مسافر مجهول",share:(n,t)=>`قفزت من منصة كيوميزو وحلّقت ${n} كم فوق كيوتو في الخريف وفرقعت ${t} بالونات! 🎈`,noRecords:"لا توجد أرقام قياسية بعد",chasing:n=>n>1?` ・مطاردة ×${n}`:" ・مطاردة",toShowa:`⏳ سفر عبر الزمن
إلى عصر شوا!`,toNow:`⏳ عدت
إلى الحاضر!`,landed:["هبوط!","لمست الأرض."],roof:["هبوط على سطح!","هبطت على سطح مبنى."],crash:["بوم!","اصطدمت بمبنى."],outside:["خارج كيوتو…","طرت خارج حوض كيوتو."],clear:["🏯 أنجزت كل شيء! 🏯","زرت كل معالم كيوتو ونجوت من الأوني!"],caught:["أُمسكت!","أمسك بك أوني… 👹"],checkpoint:n=>`🎆 نقطة تفتيش! 🎆
${n}
تيربو +1 🚀`,moreOni:n=>`
👹 أوني آخر يحرس! (${n})`,spawned:n=>`👹 ${n} من الأوني يتجولون في كيوتو…
لا تدعهم يرونك!`,foundMany:n=>`👹 رآك ${n} من الأوني!`,found:`👹 رآك أوني!
اهرب!`,noTurbo:"نفد التيربو!",thermal:"✨ تيار هوائي صاعد!",loadingTown:"جارٍ بناء شوارع كيوتو الخريفية…",loadFailed:n=>`تعذر التحميل: ${n}`,shareDialog:"مشاركة",continued:n=>` (متابعة ×${n})`,contWatch:"🎬 شاهد إعلانًا وواصل الطيران",contLoading:"جارٍ تحميل الإعلان…",contFail:"تعذر تحميل الإعلان",contNote:n=>`طِر مجددًا من مكان قبل قليل مع تيربو +1 (متبقٍ ${n})`,contSkip:n=>`عرض النتائج (${n})`,contGo:`🪂 واصل الطيران!
هدية: تيربو +1 🚀`,resumeApp:"متابعة",howtoApp:[["👹","<b>لعبة المطاردة مع الأوني!</b> 20 أوني يتجولون حول معالم كيوتو. إذا اقتربت يرونك ويطاردونك. إذا أمسكوا بك تخسر. كل بالون تفرقعه يضيف أوني آخر، ويزدادون سرعة مع الوقت"],["🎯","فرقع البالونات فوق المعالم لتجتاز نقاط التفتيش! تنطلق الألعاب النارية وتحصل على <b>تيربو +1</b>. فرقعها كلها لتفوز"],["🕹","وجّه بعصا التحكم أسفل اليسار. للأعلى للصعود، للأسفل للهبوط (والتسارع)، وللجانبين للالتفاف"],["🚀","اضغط مطولًا على «تيربو» للتسارع. تبدأ بـ <b>1</b> وتحصل على المزيد من البالونات"],["👀","زر «المنظر» يبدّل الكاميرا (من الخلف ⇔ منظر الطيار)"],["⏳","زر «العصر» ينقلك أثناء الطيران بين <b>اليوم ⇔ بداية عصر شوا</b>. شاهد الترام ومداخن الحمامات العامة ومحطة كيوتو القديمة!"],["✨","حيث تصعد الشرارات يوجد <b>تيار هوائي صاعد</b>. حلّق دائريًا داخله لتكسب ارتفاعًا"],["⚠","لمس الأرض أو مبنى ينهي اللعبة. الطيران ببطء شديد يسبب انهيار الرفع! شاهد إعلانًا لتواصل الطيران مع تيربو إضافي (حتى 3 مرات في اللعبة)"]],howtoPause:"المس زر ⏸ أعلى اليمين للإيقاف المؤقت",howtoPauseAndroid:"المس زر ⏸ أعلى اليمين أو زر الرجوع للإيقاف المؤقت"},html:{l1:"القفز من",lead:"اقفز بالطائرة الشراعية من منصة كيوميزو!<br />العب <b>المطاردة مع الأوني</b> 👹 في سماء كيوتو الخريفية.<br />اهرب من الأوني وفرقع كل البالونات فوق المعالم! 🎈",loading:"جارٍ تحميل تضاريس كيوتو…",start:"🪂 اقفز!",ranking:"🏆 الترتيب",howto:"❓ طريقة اللعب",quality:"الرسوميات",qLow:"خفيفة (بلا ظلال، موصى بها)",qHigh:"جميلة (مع ظلال، ثقيلة)",era:"العصر",eraNow:"اليوم",eraShowa:"بداية عصر شوا",lang:"اللغة",mute:"كتم الصوت",height:"الارتفاع",speed:"السرعة",climb:"الصعود",alt:"الارتفاع عن البحر",wipe:"● الكاميرا الأمامية",oni:"👹 أوني",turbo:"🚀 تيربو",turboKeys:"المسافة / Shift: تيربو ・ T: العصر",stall:"⚠ انهيار الرفع! اضغط ↓!",touchJet:"🚀<br />تيربو",touchCam:"المنظر",touchEra:"العصر",howtoTitle:"❓ طريقة اللعب",howtoList:[["👹","<b>لعبة المطاردة مع الأوني!</b> 20 أوني يتجولون حول معالم كيوتو. إذا اقتربت يطاردونك. إذا أمسكوا بك تخسر"],["🎯","فرقع البالونات فوق المعالم لتحصل على <b>تيربو +1</b>. فرقعها كلها لتفوز"],["↑ ↓","↑ للصعود، ↓ للهبوط (والتسارع)"],["← →","الالتفاف يسارًا / يمينًا"],["المسافة","تيربو (أثناء الضغط). تبدأ بـ <b>1</b>"],["C","تبديل المنظر (من الخلف ⇔ الطيار)"],["T","السفر عبر الزمن بين <b>اليوم ⇔ عصر شوا</b> أثناء الطيران (على الهاتف: زر «العصر»)"],["M / P","الصوت / إيقاف مؤقت"],["✨","حيث تصعد الشرارات يوجد <b>تيار هوائي صاعد</b>. حلّق داخله لتصعد"],["⚠","لمس الأرض أو مبنى ينهي اللعبة. الطيران ببطء شديد يسبب انهيار الرفع!"],["📱","على الهاتف، وجّه بعصا التحكم أسفل اليسار وتسارع بالزر على اليمين"]],ok:"حسنًا!",rankingTitle:"🏆 الترتيب <small>(هذا الجهاز)</small>",rankingHead:"<tr><th>#</th><th>الاسم</th><th>🎈</th><th>المسافة</th><th>التاريخ</th></tr>",close:"إغلاق",rankBanner:'🎉 المركز <span id="rank-no">1</span>! 🎉',cp:"🎈 نقاط التفتيش",dist:"📏 المسافة",time:"⏱ الوقت",retry:"🪂 اقفز مرة أخرى",share:"𝕏 مشاركة",toTitle:"🏠 البداية",pause:"⏸ إيقاف مؤقت",resume:"متابعة (P)",privacy:"سياسة الخصوصية",playLink:"📱 تطبيق Android (Google Play)",appStoreLink:"📱 تطبيق iPhone (App Store)",adPrivacy:"إعدادات الإعلانات",contTitle:"😣 فرصة أخرى!"}},ao={ja:Id,en:_r,es:Wx,pt:Xx,de:qx,fr:$x,it:Kx,ko:jx,"zh-TW":Yx,id:Zx,ru:Jx,vi:Qx,tr:ty,th:ey,ar:ny},iy=Object.entries(ao).map(([n,t])=>[n,t.name]);function ay(n){const t=(n||"").toLowerCase();if(t.startsWith("zh"))return"zh-TW";if(t.startsWith("in"))return"id";const e=t.split("-")[0];return ao[e]?e:null}const _u=(()=>{try{return localStorage.getItem("kiyomizu-lang")}catch{return null}})(),Xi=ao[_u]?_u:[...navigator.languages??[],navigator.language].map(ay).find(Boolean)??"en",Ca=ao[Xi];function Ot(n,...t){const e=Ca.str[n]??_r.str[n]??Id.str[n];return typeof e=="function"?e(...t):e}function js(n,t=n.index){var e;return Xi==="ja"?n.name:((e=Ca.spots)==null?void 0:e[t])??n.en??n.name}const ry=n=>n.map(([t,e])=>`<li><span class="key">${t}</span><span>${e}</span></li>`).join("");function sy(){const n=document.documentElement;if(n.lang=Xi,n.dir=Ca.rtl?"rtl":"ltr",document.body.classList.add(`lang-${Xi}`),Xi==="ja")return;document.title=Ca.title??_r.title;const t={..._r.html,...Ca.html};Array.isArray(t.howtoList)&&(t.howtoList=ry(t.howtoList));for(const e of document.querySelectorAll("[data-i18n]")){const i=t[e.dataset.i18n];i!==void 0&&(e.innerHTML=i)}for(const e of document.querySelectorAll("[data-i18n-placeholder]"))e.placeholder=Ca.placeholder??_r.placeholder}const gi=7,oy=11,vu=["#e8382f","#f5b800","#2f7fe8","#e85ab5","#2fbf71","#f07a1a"];function ly(n,t){const e=document.createElement("canvas");e.width=128,e.height=128*Math.max(4,n.length+1);const i=e.getContext("2d");i.fillStyle="#fffaf0",i.fillRect(0,0,e.width,e.height),i.strokeStyle=t,i.lineWidth=14,i.strokeRect(7,7,e.width-14,e.height-14),i.fillStyle="#1a1a1a",i.font='bold 92px "Hiragino Mincho ProN", "Yu Mincho", serif',i.textAlign="center",i.textBaseline="middle";const a=[...n.replace(/\s/g,"")],r=(e.height-64)/a.length;a.forEach((o,l)=>i.fillText(o,64,32+r*(l+.5)));const s=new Wn(e);return s.colorSpace=Fe,{tex:s,aspect:e.height/e.width}}function cy(n){const t=document.createElement("canvas");t.width=512,t.height=128;const e=t.getContext("2d");e.font="bold 52px sans-serif";const i=e.measureText(n).width;i>480&&(e.font=`bold ${Math.floor(52*480/i)}px sans-serif`),e.textAlign="center",e.textBaseline="middle",e.lineWidth=10,e.strokeStyle="rgba(0,0,0,0.75)",e.strokeText(n,256,64),e.fillStyle="#fff",e.fillText(n,256,64);const a=new Wn(t);return a.colorSpace=Fe,a}class hy{constructor(t,e,i,{lite:a=!1}={}){this.group=new Re,t.add(this.group),this.items=[],this.particles=[];const r=a?new oe(gi,16,12):new oe(gi,32,20);e.forEach((s,o)=>{const l=vu[o%vu.length],c=i.heightAt(s.lat,s.lon),h=Te(s.lat,s.lon,c+s.agl),u=Te(s.lat,s.lon,c),d=new Re;d.position.copy(h);const p=new vt(r,new Mn({color:l,roughness:.35,metalness:.05,emissive:new Dt(l).multiplyScalar(.25)}));d.add(p);const{tex:g,aspect:v}=ly(s.name,l),m=3.2,f=m*v,y=new vt(new Ji(m,f),new $a({map:g,side:Sn}));y.position.y=-gi-2-f/2,d.add(y);const x=new ve;x.setAttribute("position",new ne([0,-gi,0,u.x-h.x,u.y-h.y,u.z-h.z],3)),d.add(new kp(x,new hd({color:3355443})));const _=new Tr(new Ba({map:cy(`🎈 ${js(s)}`),transparent:!0,depthWrite:!1}));_.scale.set(.16,.04,1),_.material.sizeAttenuation=!1,_.position.y=gi+6,d.add(_),this.group.add(d),this.items.push({spot:s,group:d,ball:p,banner:y,label:_,popped:!1,phase:Math.random()*6.28,base:h.clone()})})}reset(){for(const t of this.items)t.popped=!1,t.group.visible=!0;for(const t of this.particles)this.group.remove(t.points);this.particles.length=0}update(t,e,i,a){const r=[];for(const s of this.items){if(s.popped)continue;s.group.position.y=s.base.y+Math.sin(e*.8+s.phase)*1.2,s.banner.rotation.y=Math.sin(e*.5+s.phase)*.3;const o=s.group.position.distanceTo(i);s.label.visible=o>250&&o<6e3,s.label.material.opacity=o>3e3?.55:1,o<oy&&(s.popped=!0,s.group.visible=!1,this.burst(s.group.position,s.ball.material.color),r.push(s))}for(let s=this.particles.length-1;s>=0;s--){const o=this.particles[s];o.life-=t;const l=o.points.geometry.attributes.position;for(let c=0;c<l.count;c++)o.vel[c*3+1]-=9.8*t*.3,l.array[c*3]+=o.vel[c*3]*t,l.array[c*3+1]+=o.vel[c*3+1]*t,l.array[c*3+2]+=o.vel[c*3+2]*t;l.needsUpdate=!0,o.points.material.opacity=Math.max(0,o.life/1.5),o.life<=0&&(this.group.remove(o.points),o.points.geometry.dispose(),this.particles.splice(s,1))}return r}burst(t,e){const a=new Float32Array(480),r=new Float32Array(480),s=new L;for(let c=0;c<160;c++)s.randomDirection(),a.set([t.x+s.x*gi,t.y+s.y*gi,t.z+s.z*gi],c*3),s.multiplyScalar(10+Math.random()*25),r.set([s.x,s.y,s.z],c*3);const o=new ve;o.setAttribute("position",new ne(a,3));const l=new to(o,new Or({color:e,size:1.6,transparent:!0}));this.group.add(l),this.particles.push({points:l,vel:r,life:1.5})}nearest(t){let e=null,i=1/0;for(const a of this.items){if(a.popped)continue;const r=a.group.position.distanceTo(t);r<i&&(i=r,e=a)}return e?{item:e,distance:i}:null}}class uy{constructor(t,e,i){this.items=e.map(r=>{const s=i.heightAt(r.lat,r.lon),o=Te(r.lat,r.lon,s);return{...r,base:o,top:600}});const a=220;this.group=new Re,t.add(this.group),this.systems=this.items.map(r=>{const s=new Float32Array(a*3),o=new Float32Array(a*3);for(let h=0;h<a;h++)o[h*3]=Math.random()*Math.PI*2,o[h*3+1]=Math.sqrt(Math.random())*r.r,o[h*3+2]=Math.random()*r.top;const l=new ve;l.setAttribute("position",new ne(s,3));const c=new to(l,new Or({color:16773572,size:2.6,transparent:!0,opacity:.5,depthWrite:!1,blending:La}));return c.frustumCulled=!1,this.group.add(c),{points:c,seed:o,t:r}})}update(t){for(const e of this.systems){const i=e.points.geometry.attributes.position.array,{base:a,top:r}=e.t;for(let s=0;s<e.seed.length/3;s++){const o=e.seed[s*3]+t*.6,l=e.seed[s*3+1],c=(e.seed[s*3+2]+t*e.t.w*4)%r;i[s*3]=a.x+Math.cos(o)*l,i[s*3+1]=a.y+c,i[s*3+2]=a.z+Math.sin(o)*l}e.points.geometry.attributes.position.needsUpdate=!0}}liftAt(t){let e=0;for(const i of this.items){const a=Math.hypot(t.x-i.base.x,t.z-i.base.z);if(a<i.r*1.5&&t.y-i.base.y<i.top){const r=Math.max(0,1-(a/(i.r*1.5))**2);e+=i.w*r*1.6}}return e}}const qi=[{name:"八坂の塔",en:"Yasaka Pagoda",lat:34.99857,lon:135.77936,agl:70},{name:"高台寺",en:"Kodai-ji Temple",lat:35.00085,lon:135.78123,agl:40},{name:"八坂神社",en:"Yasaka Shrine",lat:35.00365,lon:135.7785,agl:35},{name:"知恩院",en:"Chion-in Temple",lat:35.00553,lon:135.78329,agl:90},{name:"祇園 花見小路",en:"Gion Hanamikoji",lat:35.0026,lon:135.7751,agl:25},{name:"先斗町",en:"Pontocho",lat:35.0052,lon:135.7708,agl:45},{name:"三十三間堂",en:"Sanjusangendo",lat:34.9879,lon:135.7717,agl:30},{name:"京都国立博物館",en:"Kyoto National Museum",lat:34.9899,lon:135.7732,agl:60},{name:"東福寺 通天橋",en:"Tofuku-ji Tsutenkyo Bridge",lat:34.9764,lon:135.7738,agl:50},{name:"伏見稲荷大社",en:"Fushimi Inari Taisha",lat:34.96714,lon:135.77265,agl:40},{name:"稲荷山 山頂",en:"Mt. Inari Summit",lat:34.964,lon:135.7838,agl:60},{name:"京都タワー",en:"Kyoto Tower",lat:34.9875,lon:135.7593,agl:150},{name:"京都駅",en:"Kyoto Station",lat:34.9853,lon:135.7587,agl:80},{name:"東本願寺",en:"Higashi Hongan-ji",lat:34.9911,lon:135.7582,agl:55},{name:"西本願寺",en:"Nishi Hongan-ji",lat:34.9917,lon:135.7516,agl:45},{name:"東寺 五重塔",en:"To-ji Five-story Pagoda",lat:34.97988,lon:135.74872,agl:75},{name:"錦市場",en:"Nishiki Market",lat:35.005,lon:135.7647,agl:30},{name:"京都御所",en:"Kyoto Imperial Palace",lat:35.02537,lon:135.76216,agl:40},{name:"下鴨神社",en:"Shimogamo Shrine",lat:35.03899,lon:135.77297,agl:50},{name:"出町柳 鴨川デルタ",en:"Kamo River Delta",lat:35.0303,lon:135.7718,agl:20},{name:"平安神宮",en:"Heian Shrine",lat:35.016,lon:135.78245,agl:65},{name:"南禅寺",en:"Nanzen-ji Temple",lat:35.01128,lon:135.79414,agl:55},{name:"哲学の道",en:"Philosopher's Path",lat:35.02,lon:135.7945,agl:30},{name:"銀閣寺",en:"Ginkaku-ji (Silver Pavilion)",lat:35.02701,lon:135.79817,agl:45},{name:"大文字山",en:"Mt. Daimonji",lat:35.0239,lon:135.8058,agl:50},{name:"二条城",en:"Nijo Castle",lat:35.0142,lon:135.7482,agl:35},{name:"北野天満宮",en:"Kitano Tenmangu",lat:35.03124,lon:135.73514,agl:40},{name:"大徳寺",en:"Daitoku-ji Temple",lat:35.044,lon:135.746,agl:35},{name:"上賀茂神社",en:"Kamigamo Shrine",lat:35.06,lon:135.7525,agl:45},{name:"金閣寺",en:"Kinkaku-ji (Golden Pavilion)",lat:35.03937,lon:135.72924,agl:30},{name:"龍安寺",en:"Ryoan-ji Temple",lat:35.03448,lon:135.71825,agl:40},{name:"仁和寺",en:"Ninna-ji Temple",lat:35.031,lon:135.7138,agl:55},{name:"太秦映画村",en:"Toei Kyoto Studio Park",lat:35.0169,lon:135.7097,agl:35},{name:"嵐山 渡月橋",en:"Arashiyama Togetsukyo Bridge",lat:35.013,lon:135.6777,agl:25},{name:"天龍寺",en:"Tenryu-ji Temple",lat:35.0157,lon:135.6738,agl:40},{name:"嵐山 竹林の小径",en:"Arashiyama Bamboo Grove",lat:35.017,lon:135.6718,agl:30},{name:"梅小路公園",en:"Umekoji Park",lat:34.9872,lon:135.7443,agl:40},{name:"醍醐寺",en:"Daigo-ji Temple",lat:34.951,lon:135.819,agl:60},{name:"京都大学",en:"Kyoto University",lat:35.0261,lon:135.7809,agl:40},{name:"鞍馬寺",en:"Kurama-dera Temple",lat:35.11806,lon:135.7708,agl:40},{name:"貴船神社",en:"Kifune Shrine",lat:35.12168,lon:135.76284,agl:35},{name:"岡崎 琵琶湖疏水",en:"Okazaki Lake Biwa Canal",lat:35.0129,lon:135.7847,agl:25}];qi.forEach((n,t)=>{n.index=t});const dy=[{lat:34.993,lon:135.777,r:90,w:3.2},{lat:34.999,lon:135.773,r:80,w:3},{lat:34.99,lon:135.766,r:100,w:2.8},{lat:35.008,lon:135.769,r:90,w:3},{lat:34.974,lon:135.762,r:110,w:3},{lat:35.02,lon:135.773,r:110,w:3.2},{lat:35.018,lon:135.755,r:100,w:2.8},{lat:35,lon:135.743,r:110,w:3},{lat:35.035,lon:135.75,r:100,w:3},{lat:35.025,lon:135.723,r:100,w:3.2},{lat:35.015,lon:135.7,r:110,w:3},{lat:34.96,lon:135.778,r:90,w:3.4},{lat:35.075,lon:135.768,r:110,w:3.4},{lat:35.1,lon:135.772,r:110,w:3.6},{lat:35.035,lon:135.79,r:90,w:3},{lat:34.982,lon:135.782,r:90,w:3.4}],fy={C:0,"C#":1,D:2,"D#":3,E:4,F:5,"F#":6,G:7,"G#":8,A:9,"A#":10,B:11};function ba(n){const t=/^([A-G]#?)(\d)$/.exec(n);return 440*2**((fy[t[1]]+(Number(t[2])+1)*12-69)/12)}function se(n){return n.trim().split(/\s+/).map(t=>{const[e,i]=t.split(":");return[e==="-"?null:e,Number(i)]})}const py={E:["E5","F#5","B5","E6","F#6"],A:["A4","B4","E5","A5","B5"],B:["B4","C#5","F#5","B5","E6"],D:["D5","E5","A5","D6"]},my={title:{bpm:60,loop:!0,tracks:[{wave:"sho",gain:.05,notes:se("E:8 A:8 B:8 E:8")},{wave:"hichiriki",gain:.11,notes:se("E4:2 F#4:1 A4:1 B4:4 A4:2 B4:1 C#5:1 B4:4 A4:2 F#4:2 E4:4 F#4:2 A4:2 B4:4")},{wave:"ryuteki",gain:.05,notes:se("-:.25 E5:1.75 F#5:1 A5:1 B5:4 A5:2 B5:1 C#6:1 B5:4 A5:2 F#5:2 E5:4 F#5:2 A5:2 B5:4")},{wave:"perc",gain:.5,notes:se("T:4 K:2 K:2 R:4 T:4 G:2 K:2 R:4 T:4 G:4")}]},start:{bpm:100,loop:!1,tracks:[{wave:"sho",gain:.06,notes:se("E:12")},{wave:"ryuteki",gain:.08,notes:se("E5:1 F#5:1 A5:2 B5:2 -:1 E6:5")},{wave:"perc",gain:.6,notes:se("T:2 G:1 T:1 R:2 T:2 G:1 G:1 T:2")}]},flight:{bpm:108,loop:!0,tracks:[{wave:"sho",gain:.045,notes:se("B:8 A:8 E:8 B:8")},{wave:"hichiriki",gain:.1,notes:se("B4:1 A4:.5 B4:.5 C#5:1 E5:1 D5:1 C#5:1 B4:2 A4:1 B4:.5 A4:.5 F#4:1 A4:1 B4:4 E5:1 F#5:1 E5:1 D5:1 C#5:2 B4:2 A4:1 B4:1 C#5:1 A4:1 B4:4")},{wave:"ryuteki",gain:.045,notes:se("-:.25 B5:.75 A5:.5 B5:.5 C#6:1 E6:1 D6:1 C#6:1 B5:2 A5:1 B5:.5 A5:.5 F#5:1 A5:1 B5:4 E6:1 F#6:1 E6:1 D6:1 C#6:2 B5:2 A5:1 B5:1 C#6:1 A5:1 B5:4")},{wave:"perc",gain:.5,notes:se("T:1 K:.5 K:.5 G:1 K:1 R:2 K:1 G:1 ".repeat(4))}]},gameover:{bpm:60,loop:!1,tracks:[{wave:"sho",gain:.05,notes:se("A:6 E:6")},{wave:"ryuteki",gain:.07,notes:se("B5:2 A5:1 F#5:1 E5:4 -:1 F#4:3")},{wave:"perc",gain:.6,notes:se("T:4 G:4 T:4")}]},ranking:{bpm:132,loop:!1,tracks:[{wave:"sho",gain:.06,notes:se("E:8 A:8 E:8")},{wave:"hichiriki",gain:.09,notes:se("E4:2 A4:2 B4:4 C#5:2 B4:2 E5:4 B4:4 E5:4")},{wave:"ryuteki",gain:.07,notes:se("E5:.5 F#5:.5 A5:1 B5:1 E6:1 B5:.5 E6:.5 F#6:2 E6:2 B5:1 C#6:1 E6:2 F#6:4 E6:3 -:4")},{wave:"perc",gain:.6,notes:se("R:2 T:1 G:1 R:2 T:1 G:1 T:1 K:.5 K:.5 T:1 K:.5 K:.5 R:4 T:2 G:2 T:2 G:2")}]}},Ud={Am:{notes:["A3","C4","E4"],root:"A2",fifth:"E2"},Dm:{notes:["D4","F4","A4"],root:"D2",fifth:"A2"},E7:{notes:["G#3","B3","D4","E4"],root:"E2",fifth:"B2"},C:{notes:["C4","E4","G4"],root:"C3",fifth:"G2"},F:{notes:["A3","C4","F4"],root:"F2",fifth:"C3"},G:{notes:["G3","B3","D4"],root:"G2",fifth:"D3"}};function jo(n,t,e){const i=[],a=[];for(const r of n){const s=Ud[r];i.push([s.root,1],[null,1],[s.fifth,1],[null,1]),a.push([null,1],[r,1],[null,1],[r,1])}return[{wave:"bass",gain:e,notes:i},{wave:"accordion",gain:t,notes:a}]}const gy={title:{bpm:96,loop:!0,tracks:[{wave:"clarinet",gain:.1,notes:se("A4:1 B4:1 C5:1 E5:1 F5:2 E5:2 F5:1 E5:1 C5:1 B4:1 C5:1 B4:1 A4:2 B4:1 C5:1 E5:2 F5:1.5 E5:.5 B4:2 C5:1 B4:1 G#4:1 B4:1 A4:4")},...jo(["Am","Am","Dm","Am","E7","E7","Am","Am"],.035,.16),{wave:"drums",gain:.35,notes:se("B:1 S:1 B:1 S:1 ".repeat(8))}]},start:{bpm:120,loop:!1,tracks:[{wave:"clarinet",gain:.12,notes:se("E5:.5 F5:.5 E5:1 B4:1 G#4:1 A4:4")},{wave:"accordion",gain:.045,notes:se("Am:2 E7:2 Am:4")},{wave:"bass",gain:.18,notes:se("A2:2 E2:2 A2:4")},{wave:"drums",gain:.45,notes:se("B:.5 B:.5 S:1 B:1 S:1 B:1 S:.5 S:.5 B:2")}]},flight:{bpm:132,loop:!0,tracks:[{wave:"clarinet",gain:.1,notes:se("E5:1.5 F5:.5 E5:1 C5:1 B4:1 C5:.5 B4:.5 A4:2 A4:1 C5:1 F5:1.5 E5:.5 E5:3 -:1 E5:1.5 F5:.5 E5:1 B4:1 G#4:1 B4:1 E5:1.5 F5:.5 E5:1 C5:1 B4:1 C5:1 A4:3 -:1 F5:1.5 E5:.5 F5:1 A5:1 A5:1 F5:1 E5:2 E5:1.5 C5:.5 E5:1 F5:1 E5:3 -:1 B4:1 C5:1 B4:1 G#4:1 B4:1.5 C5:.5 B4:1 E5:1 C5:1 B4:1 A4:1 B4:1 A4:3 -:1")},...jo(["Am","Am","Dm","Am","E7","E7","Am","Am","Dm","Dm","Am","Am","E7","E7","Am","Am"],.032,.16),{wave:"drums",gain:.32,notes:se("B:1 S:1 B:1 S:.5 H:.5 ".repeat(16))}]},gameover:{bpm:72,loop:!1,tracks:[{wave:"clarinet",gain:.11,notes:se("F5:2 E5:1 C5:1 B4:2 G#4:2 A4:4")},{wave:"accordion",gain:.04,notes:se("Dm:4 E7:4 Am:4")},{wave:"bass",gain:.16,notes:se("D2:4 E2:4 A2:4")}]},ranking:{bpm:150,loop:!1,tracks:[{wave:"clarinet",gain:.1,notes:se("E5:1 G5:1 A5:1 G5:1 E5:1 D5:1 C5:2 A5:1 A5:1 G5:1 A5:1 G5:3 -:1 D5:1 E5:1 G5:1 E5:1 D5:1 C5:.5 D5:.5 E5:2 G5:1 E5:1 D5:1 E5:1 C6:3 -:1")},...jo(["C","C","F","C","G","G","C","C"],.035,.16),{wave:"drums",gain:.4,notes:se("B:1 S:1 B:1 S:.5 S:.5 ".repeat(7)+"S:.5 S:.5 S:.5 S:.5 B:2")}]}};class _y{constructor(){this.ctx=null,this.muted=!1,this.song=null,this.era="now",this.varioTimer=0,this.warnTimer=0}init(){if(this.ctx){this.ctx.state==="suspended"&&this.ctx.resume();return}const t=matchMedia("(pointer: coarse)").matches,e=window.AudioContext||window.webkitAudioContext;let i;try{i=new e({latencyHint:t?"playback":"interactive"})}catch{i=new e}this.ctx=i,this.volume=t?.5:.8,this.master=i.createGain(),this.master.gain.value=this.muted?0:this.volume;const a=i.createBiquadFilter();a.type="highpass",a.frequency.value=t?110:30;const r=i.createDynamicsCompressor();r.threshold.value=-12,r.knee.value=6,r.ratio.value=12,r.attack.value=.003,r.release.value=.25,this.master.connect(a).connect(r).connect(i.destination),this.musicBus=i.createGain(),this.musicBus.gain.value=.55,this.musicBus.connect(this.master),this.sfx=i.createGain(),this.sfx.connect(this.master),this.noise=i.createBuffer(1,i.sampleRate*2,i.sampleRate);const s=this.noise.getChannelData(0);for(let u=0;u<s.length;u++)s[u]=Math.random()*2-1;const o=(u,d)=>{const p=i.createBufferSource();p.buffer=this.noise,p.loop=!0;const g=i.createBiquadFilter();g.type=u,g.frequency.value=d;const v=i.createGain();return v.gain.value=0,p.connect(g).connect(v).connect(this.sfx),p.start(),{filter:g,gain:v}};this.wind=o("bandpass",500),this.wind.filter.Q.value=.7,this.jet=o("lowpass",900);const l=i.createOscillator();l.type="sawtooth",l.frequency.value=70;const c=i.createGain();c.gain.value=0;const h=i.createBiquadFilter();h.type="lowpass",h.frequency.value=400,l.connect(h).connect(c).connect(this.sfx),l.start(),this.jetHum={osc:l,gain:c},this.pendingSong&&this.playSong(this.pendingSong)}suspend(){this.ctx&&this.ctx.state==="running"&&this.ctx.suspend()}resume(){this.ctx&&this.ctx.state==="suspended"&&this.ctx.resume()}setMuted(t){this.muted=t,this.master&&this.master.gain.setTargetAtTime(t?0:this.volume,this.ctx.currentTime,.05)}tone(t,e,i,{wave:a="sine",gain:r=.3,attack:s=.005,slideTo:o=null,bus:l=this.sfx}={}){const c=this.ctx,h=c.createOscillator();h.type=a,h.frequency.setValueAtTime(t,e),o&&h.frequency.exponentialRampToValueAtTime(o,e+i);const u=c.createGain();u.gain.setValueAtTime(0,e),u.gain.linearRampToValueAtTime(r,e+s),u.gain.exponentialRampToValueAtTime(8e-4,e+i),h.connect(u).connect(l),h.start(e),h.stop(e+i+.05)}burstNoise(t,e,{type:i="lowpass",f:a=1200,gain:r=.5,decay:s=e/4,slideTo:o=null,bus:l=this.sfx,q:c=1}={}){const h=this.ctx,u=h.createBufferSource();u.buffer=this.noise;const d=h.createBiquadFilter();d.type=i,d.Q.value=c,d.frequency.setValueAtTime(a,t),o&&d.frequency.exponentialRampToValueAtTime(o,t+e);const p=h.createGain();p.gain.setValueAtTime(r,t),p.gain.setTargetAtTime(0,t,s),u.connect(d).connect(p).connect(l),u.start(t,Math.random()),u.stop(t+e)}playSong(t){if(!this.ctx){this.pendingSong=t;return}this.stopSong();const e=this.era==="showa"&&gy[t]||my[t],i=60/e.bpm,a=Math.max(...e.tracks.map(h=>h.notes.reduce((u,d)=>u+d[1],0)))*i,r={name:t,gain:this.ctx.createGain()};r.gain.connect(this.musicBus);const s=this.ctx.currentTime+.08,o=.8,l=e.tracks.map(h=>({tr:h,i:0,t:s,loop:0})),c=()=>{const h=this.ctx.currentTime+o;let u=!1;for(const d of l){for(;d.t<h;){if(d.i>=d.tr.notes.length){if(!e.loop)break;d.loop++,d.i=0,d.t=s+d.loop*a;continue}const[p,g]=d.tr.notes[d.i++];p&&d.t>this.ctx.currentTime-.03&&this.playNote(d.tr.wave,p,d.t,g*i,d.tr.gain,r.gain),d.t+=g*i}(e.loop||d.i<d.tr.notes.length)&&(u=!0)}u||clearInterval(r.timer)};c(),r.timer=setInterval(c,150),this.song=r}playNote(t,e,i,a,r,s){switch(t){case"perc":return this.percussion(e,i,r,s);case"sho":return this.sho(py[e],i,a,r,s);case"hichiriki":return this.reed(ba(e),i,a,r,s);case"ryuteki":return this.flute(ba(e),i,a,r,s);case"accordion":return this.accordion(Ud[e].notes,i,a,r,s);case"clarinet":return this.clarinet(ba(e),i,a,r,s);case"bass":return this.bass(ba(e),i,a,r,s);case"drums":return this.drums(e,i,r,s)}}setEra(t){this.era=t,this.song&&this.ctx&&this.playSong(this.song.name)}accordion(t,e,i,a,r){const s=this.ctx,o=e+i*.85,l=s.createGain();l.gain.setValueAtTime(1e-4,e),l.gain.linearRampToValueAtTime(a,e+.03),l.gain.setValueAtTime(a,Math.max(e+.04,o-.06)),l.gain.linearRampToValueAtTime(1e-4,o);const c=s.createBiquadFilter();c.type="lowpass",c.frequency.value=2200,l.connect(c).connect(r);for(const h of t)for(const u of[-9,9]){const d=s.createOscillator();d.type="sawtooth",d.frequency.value=ba(h),d.detune.value=u,d.connect(l),d.start(e),d.stop(o+.05)}}clarinet(t,e,i,a,r){const s=this.ctx,o=s.createOscillator();o.type="square",o.frequency.value=t;const l=s.createOscillator();l.frequency.value=5.5;const c=s.createGain();c.gain.setValueAtTime(0,e),c.gain.linearRampToValueAtTime(t*.008,e+Math.max(.3,i)),l.connect(c).connect(o.frequency);const h=s.createBiquadFilter();h.type="lowpass",h.frequency.value=1700,h.Q.value=.8;const u=s.createGain(),d=e+i*.95;u.gain.setValueAtTime(1e-4,e),u.gain.linearRampToValueAtTime(a,e+.05),u.gain.setValueAtTime(a*.9,Math.max(e+.06,d-.08)),u.gain.linearRampToValueAtTime(1e-4,d),o.connect(h).connect(u).connect(r),o.start(e),l.start(e),o.stop(d+.05),l.stop(d+.05)}bass(t,e,i,a,r){const s=this.ctx,o=s.createGain(),l=e+Math.min(i,.7);o.gain.setValueAtTime(1e-4,e),o.gain.linearRampToValueAtTime(a,e+.01),o.gain.exponentialRampToValueAtTime(8e-4,l),o.connect(r);for(const[c,h,u]of[["triangle",1,1],["sine",2,.35]]){const d=s.createOscillator();d.type=c,d.frequency.value=t*h;const p=s.createGain();p.gain.value=u,d.connect(p).connect(o),d.start(e),d.stop(l+.05)}}drums(t,e,i,a){t==="B"?this.tone(110,e,.25,{slideTo:50,gain:i*.9,bus:a}):t==="S"?this.burstNoise(e,.18,{type:"bandpass",f:2600,q:.7,gain:i*.35,decay:.05,bus:a}):t==="H"&&this.burstNoise(e,.06,{type:"highpass",f:7e3,gain:i*.25,decay:.015,bus:a})}sho(t,e,i,a,r){const s=this.ctx,o=s.createGain(),l=e+i;o.gain.setValueAtTime(1e-4,e),o.gain.linearRampToValueAtTime(a,e+Math.min(1.2,i*.35)),o.gain.setValueAtTime(a,Math.max(e+.05,l-.4)),o.gain.linearRampToValueAtTime(1e-4,l);const c=s.createBiquadFilter();c.type="lowpass",c.frequency.value=3200,o.connect(c).connect(r);for(const h of t){const u=ba(h);for(const[d,p,g]of[["triangle",1,-4],["sine",2,3]]){const v=s.createOscillator();v.type=d,v.frequency.value=u*p,v.detune.value=g;const m=s.createGain();m.gain.value=p===1?1:.3,v.connect(m).connect(o),v.start(e),v.stop(l+.05)}}}reed(t,e,i,a,r){const s=this.ctx,o=s.createOscillator();o.type="sawtooth",o.frequency.setValueAtTime(t*.92,e),o.frequency.exponentialRampToValueAtTime(t,e+Math.min(.25,i*.4));const l=s.createOscillator();l.frequency.value=5;const c=s.createGain();c.gain.setValueAtTime(0,e),c.gain.linearRampToValueAtTime(t*.012,e+i),l.connect(c).connect(o.frequency);const h=s.createBiquadFilter();h.type="bandpass",h.frequency.value=1300,h.Q.value=1.4;const u=s.createBiquadFilter();u.type="lowpass",u.frequency.value=2600;const d=s.createGain(),p=e+i*.97;d.gain.setValueAtTime(1e-4,e),d.gain.linearRampToValueAtTime(a,e+.08),d.gain.linearRampToValueAtTime(a*1.25,e+i*.6),d.gain.linearRampToValueAtTime(1e-4,p),o.connect(h).connect(u).connect(d).connect(r),o.start(e),l.start(e),o.stop(p+.05),l.stop(p+.05)}flute(t,e,i,a,r){const s=this.ctx,o=s.createOscillator();o.type="sine",o.frequency.setValueAtTime(t*1.03,e),o.frequency.exponentialRampToValueAtTime(t,e+.12);const l=s.createGain(),c=e+i*.95;l.gain.setValueAtTime(1e-4,e),l.gain.linearRampToValueAtTime(a,e+.06),l.gain.setValueAtTime(a,Math.max(e+.07,c-.1)),l.gain.linearRampToValueAtTime(1e-4,c),o.connect(l).connect(r),o.start(e),o.stop(c+.05),this.burstNoise(e,i,{type:"bandpass",f:t,q:8,gain:a*.9,decay:i*.5,bus:r})}percussion(t,e,i,a){if(t==="T")this.tone(75,e,1.4,{slideTo:42,gain:i*1.6,bus:a}),this.burstNoise(e,.3,{f:300,gain:i*.5,decay:.05,bus:a});else if(t==="K")this.tone(520,e,.12,{slideTo:380,gain:i*.5,bus:a}),this.burstNoise(e,.06,{type:"bandpass",f:1800,gain:i*.4,decay:.015,bus:a});else if(t==="R"){let r=e;for(let s=0,o=.16;s<9;s++,o*=.82)this.tone(520,r,.08,{slideTo:400,gain:i*.35,bus:a}),r+=o}else t==="G"&&(this.tone(2150,e,.5,{gain:i*.18,bus:a}),this.tone(3370,e,.35,{gain:i*.1,bus:a}),this.tone(1280,e,.6,{gain:i*.08,bus:a}))}stopSong(t=.3){if(!this.song)return;const e=this.song;clearInterval(e.timer),e.gain.gain.setTargetAtTime(0,this.ctx.currentTime,t/3),setTimeout(()=>e.gain.disconnect(),t*1e3+600),this.song=null}click(){if(!this.ctx)return;const t=this.ctx.currentTime;this.tone(880,t,.08,{wave:"square",gain:.08}),this.tone(1320,t+.04,.08,{wave:"square",gain:.06})}timeslip(){if(!this.ctx)return;const t=this.ctx.currentTime;this.burstNoise(t,1.2,{type:"bandpass",f:300,slideTo:4e3,q:4,gain:.35,decay:.5}),this.tone(220,t,.6,{wave:"triangle",slideTo:1760,gain:.12}),this.tone(1760,t+.55,.7,{wave:"triangle",slideTo:330,gain:.08}),[1568,2093,2637,3136,2637,2093].forEach((e,i)=>this.tone(e,t+.1+i*.08,.5,{gain:.05}))}jump(){if(!this.ctx)return;const t=this.ctx.currentTime;this.burstNoise(t,.15,{f:300,gain:.6,decay:.03}),this.burstNoise(t+.05,1.2,{type:"bandpass",f:400,slideTo:2500,gain:.35,decay:.5,q:3}),this.tone(300,t+.05,.7,{wave:"triangle",slideTo:900,gain:.15})}jetStart(){if(!this.ctx)return;const t=this.ctx.currentTime;this.burstNoise(t,.5,{f:3e3,slideTo:500,gain:.6,decay:.15}),this.tone(120,t,.4,{wave:"sawtooth",slideTo:60,gain:.25})}jetEmpty(){if(!this.ctx)return;const t=this.ctx.currentTime;for(let e=0;e<3;e++)this.burstNoise(t+e*.12,.08,{f:600,gain:.4,decay:.02});this.tone(200,t,.4,{wave:"square",slideTo:80,gain:.08})}turboGet(){if(!this.ctx)return;const t=this.ctx.currentTime;[523,659,784,1047,1319].forEach((e,i)=>this.tone(e,t+i*.05,.25,{wave:"square",gain:.07}))}pop(){if(!this.ctx)return;const t=this.ctx.currentTime;this.burstNoise(t,.3,{f:5e3,gain:1.2,decay:.03}),this.tone(1200,t,.1,{slideTo:300,gain:.3}),[880,1318.5,1760,2093].forEach((e,i)=>this.tone(e,t+.1+i*.08,.6,{wave:"triangle",gain:.18}))}firework(t=0){if(!this.ctx)return;const e=this.ctx.currentTime+t;this.tone(700,e,.9,{wave:"sine",slideTo:1800,gain:.08,attack:.05}),this.burstNoise(e+.9,1.5,{f:900,slideTo:80,gain:1.4,decay:.25}),this.tone(90,e+.9,.8,{slideTo:40,gain:.6});for(let i=0;i<14;i++)this.burstNoise(e+1.1+Math.random()*.9,.05,{type:"highpass",f:4e3,gain:.25*Math.random()+.1,decay:.01})}stall(){if(!this.ctx)return;const t=this.ctx.currentTime;this.tone(1e3,t,.12,{wave:"square",gain:.1}),this.tone(1e3,t+.18,.12,{wave:"square",gain:.1})}groundWarning(){if(!this.ctx)return;const t=this.ctx.currentTime;this.tone(520,t,.18,{wave:"sawtooth",gain:.08}),this.tone(390,t+.2,.18,{wave:"sawtooth",gain:.08})}thermalEnter(){if(!this.ctx)return;const t=this.ctx.currentTime;[660,880,1100].forEach((e,i)=>this.tone(e,t+i*.06,.3,{wave:"sine",gain:.1}))}crash(){if(!this.ctx)return;const t=this.ctx.currentTime;this.burstNoise(t,1.2,{f:500,gain:1.3,decay:.2}),this.tone(160,t,.6,{wave:"square",slideTo:40,gain:.25}),this.burstNoise(t+.15,.6,{type:"bandpass",f:1800,gain:.4,decay:.08});for(let e=0;e<4;e++)this.tone(1500+e%2*300,t+.6+e*.14,.12,{wave:"sine",gain:.08})}oniLaugh(){if(!this.ctx)return;const t=this.ctx.currentTime;for(let e=0;e<4;e++){const i=t+e*.22;this.tone(150-e*8,i,.18,{wave:"sawtooth",slideTo:95,gain:.22,attack:.01}),this.burstNoise(i,.15,{type:"bandpass",f:700,gain:.3,decay:.05,q:2})}this.tone(70,t,1.2,{slideTo:40,gain:.5})}alarm(){if(!this.ctx)return;const t=this.ctx,e=t.currentTime;for(const i of[e,e+.42]){const a=t.createGain();a.gain.setValueAtTime(1e-4,i),a.gain.linearRampToValueAtTime(.13,i+.015),a.gain.setValueAtTime(.13,i+.28),a.gain.linearRampToValueAtTime(1e-4,i+.32);const r=t.createBiquadFilter();r.type="lowpass",r.frequency.value=2400,a.connect(r).connect(this.sfx);for(const[s,o]of[["square",196],["sawtooth",233]]){const l=t.createOscillator();l.type=s,l.frequency.value=o,l.connect(a),l.start(i),l.stop(i+.35)}}}heartbeat(){if(!this.ctx)return;const t=this.ctx.currentTime;this.tone(60,t,.18,{slideTo:40,gain:.6}),this.tone(55,t+.16,.2,{slideTo:38,gain:.45})}countdown(t=!1){this.ctx&&this.tone(t?1320:660,this.ctx.currentTime,t?.5:.15,{wave:"square",gain:.1})}cheer(){if(!this.ctx)return;const t=this.ctx.currentTime;this.burstNoise(t,1.6,{type:"bandpass",f:1200,gain:.25,decay:.6,q:.6});for(let e=0;e<6;e++)this.tone(600+Math.random()*500,t+Math.random()*.6,.3,{wave:"triangle",slideTo:900+Math.random()*400,gain:.03})}update(t,{speed:e=0,jetting:i=!1,active:a=!1,vario:r=0,agl:s=999,stalled:o=!1}={}){if(!this.ctx)return;const l=this.ctx.currentTime,c=a?Math.min(.5,e/110):0;this.wind.gain.gain.setTargetAtTime(c,l,.2),this.wind.filter.frequency.setTargetAtTime(300+e*18,l,.2);const h=a&&i;this.jet.gain.gain.setTargetAtTime(h?.6:0,l,.08),this.jetHum.gain.gain.setTargetAtTime(h?.12:0,l,.08),this.jetHum.osc.frequency.setTargetAtTime(60+e*.8,l,.2),a&&(this.varioTimer-=t,r>.4&&this.varioTimer<=0&&(this.tone(600+r*90,l,.08,{wave:"sine",gain:.07}),this.varioTimer=Math.max(.12,.45-r*.05)),this.warnTimer-=t,this.warnTimer<=0&&(o?(this.stall(),this.warnTimer=.6):s<25&&r<-.5&&(this.groundWarning(),this.warnTimer=.8)))}}function vy(n){const t=new Re,e=new vt(new oe(45e3,32,16),new ii({side:tn,depthWrite:!1,fog:!1,uniforms:{sun:{value:n.clone().normalize()}},vertexShader:`
				varying vec3 vDir;
				void main() {
					vDir = normalize(position);
					vec4 p = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
					gl_Position = p.xyww;
				}
			`,fragmentShader:`
				uniform vec3 sun;
				varying vec3 vDir;
				void main() {
					float h = clamp(vDir.y, -0.1, 1.0);
					vec3 zenith = vec3(0.02, 0.22, 0.72);
					vec3 mid = vec3(0.12, 0.45, 0.92);
					vec3 horizon = vec3(0.62, 0.82, 0.98);
					vec3 col = mix(horizon, mid, smoothstep(0.0, 0.18, h));
					col = mix(col, zenith, smoothstep(0.18, 0.85, h));
					float s = max(dot(normalize(vDir), sun), 0.0);
					col += vec3(1.0, 0.95, 0.8) * (pow(s, 900.0) * 6.0 + pow(s, 12.0) * 0.18);
					gl_FragColor = vec4(col, 1.0);
				}
			`}));e.renderOrder=-1,e.frustumCulled=!1,t.add(e);const i=xy();for(let a=0;a<26;a++){const r=Math.random()*Math.PI*2,s=6e3+Math.random()*14e3,o=new Tr(new Ba({map:i,transparent:!0,opacity:.85,depthWrite:!1,fog:!1})),l=700+Math.random()*1400;o.scale.set(l,l*.35,1),o.position.set(Math.cos(r)*s,900+Math.random()*900,Math.sin(r)*s),t.add(o)}return t}function xy(){const n=document.createElement("canvas");n.width=256,n.height=96;const t=n.getContext("2d");for(let e=0;e<14;e++){const i=40+Math.random()*176,a=40+Math.random()*30,r=18+Math.random()*26,s=t.createRadialGradient(i,a,0,i,a,r);s.addColorStop(0,"rgba(255,255,255,0.95)"),s.addColorStop(1,"rgba(255,255,255,0)"),t.fillStyle=s,t.fillRect(0,0,256,96)}return new Wn(n)}const yy=.9,Ts=[16732754,16766784,6942894,4244735,14696699,16777215,16748800,16744619],xu=10,Es=320,My=170;function by(){const n=document.createElement("canvas");n.width=n.height=64;const t=n.getContext("2d"),e=t.createRadialGradient(32,32,0,32,32,32);return e.addColorStop(0,"rgba(255,255,255,1)"),e.addColorStop(.25,"rgba(255,255,255,0.85)"),e.addColorStop(1,"rgba(255,255,255,0)"),t.fillStyle=e,t.fillRect(0,0,64,64),new Wn(n)}const Yo=new Dt,yu=new Dt,or=new L,Mu=new L,Sy=new L(0,1,0);class wy{constructor(t){const e=by();this.clock=0,this.pending=[],this.rockets=[],this.bursts=[];for(let i=0;i<xu+2;i++){const a=new Tr(new Ba({map:e,color:16774080,blending:La,depthWrite:!1,transparent:!0,fog:!1}));a.scale.set(5,5,1),a.visible=!1,t.add(a),this.rockets.push({sp:a,active:!1,from:new L,to:new L,t:0,big:!1})}for(let i=0;i<xu;i++){const a=new ve;a.setAttribute("position",new De(new Float32Array(Es*3),3)),a.setAttribute("color",new De(new Float32Array(Es*3),3));const r=new to(a,new Or({size:7,map:e,vertexColors:!0,blending:La,depthWrite:!1,transparent:!0,fog:!1}));r.frustumCulled=!1,r.visible=!1,t.add(r);const s=new Tr(new Ba({map:e,blending:La,depthWrite:!1,transparent:!0,fog:!1}));s.scale.set(110,110,1),s.visible=!1,t.add(s),this.bursts.push({pts:r,flash:s,vel:new Float32Array(Es*3),n:0,t:0,life:2.6,active:!1})}}show(t,e=3,i=!1,a=.3){for(let r=0;r<e;r++)this.pending.push({at:this.clock+.1+r*a+Math.random()*.15,big:i,camera:t});return this.pending.slice(-e).map(r=>r.at-this.clock)}spawnRocket(t,e){const i=this.rockets.find(r=>!r.active);if(!i)return;t.getWorldDirection(or),or.y=0,or.normalize(),Mu.crossVectors(or,Sy);const a=t.position.clone().addScaledVector(or,My+Math.random()*40).addScaledVector(Mu,(Math.random()-.5)*160);i.from.copy(a).add(new L(0,-90-Math.random()*30,0)),i.to.copy(a).add(new L(0,(e?45:25)+Math.random()*35,0)),i.t=0,i.big=e,i.active=!0,i.sp.visible=!0}spawnBurst(t,e){let i=this.bursts.find(c=>!c.active);i||(i=this.bursts.reduce((c,h)=>h.t>c.t?h:c));const a=e?Es:220,r=i.pts.geometry.attributes.position.array,s=i.pts.geometry.attributes.color.array,o=i.vel;Yo.setHex(Ts[Math.random()*Ts.length|0]),yu.setHex(Ts[Math.random()*Ts.length|0]);const l=e?62:48;for(let c=0;c<a;c++){const h=Math.random()*2-1,u=Math.random()*Math.PI*2,d=Math.sqrt(1-h*h),p=l*(.85+Math.random()*.3);o[c*3]=d*Math.cos(u)*p,o[c*3+1]=h*p,o[c*3+2]=d*Math.sin(u)*p,r[c*3]=t.x,r[c*3+1]=t.y,r[c*3+2]=t.z;const g=c%3===0?yu:Yo;s[c*3]=g.r,s[c*3+1]=g.g,s[c*3+2]=g.b}i.pts.geometry.setDrawRange(0,a),i.pts.geometry.attributes.position.needsUpdate=!0,i.pts.geometry.attributes.color.needsUpdate=!0,i.pts.material.size=e?8:6.5,i.pts.material.opacity=1,i.pts.visible=!0,i.flash.material.color.copy(Yo),i.flash.material.opacity=1,i.flash.position.copy(t),i.flash.visible=!0,Object.assign(i,{n:a,t:0,active:!0})}update(t){this.clock+=t;for(let a=this.pending.length-1;a>=0;a--)this.pending[a].at<=this.clock&&(this.spawnRocket(this.pending[a].camera,this.pending[a].big),this.pending.splice(a,1));for(const a of this.rockets){if(!a.active)continue;a.t+=t;const r=Math.min(1,a.t/yy),s=1-(1-r)*(1-r);a.sp.position.lerpVectors(a.from,a.to,s),a.sp.position.x+=Math.sin(a.t*20)*.6,r>=1&&(a.active=!1,a.sp.visible=!1,this.spawnBurst(a.to,a.big))}const e=Math.exp(-1.6*t),i=6*t;for(const a of this.bursts){if(!a.active)continue;a.t+=t;const r=a.pts.geometry.attributes.position.array,s=a.vel;for(let l=0;l<a.n*3;l+=3)s[l]*=e,s[l+1]=s[l+1]*e-i,s[l+2]*=e,r[l]+=s[l]*t,r[l+1]+=s[l+1]*t,r[l+2]+=s[l+2]*t;a.pts.geometry.attributes.position.needsUpdate=!0;const o=1-a.t/a.life;a.pts.material.opacity=Math.max(0,o<.4?o/.4*(.6+.4*Math.random()):1),a.flash.material.opacity=Math.max(0,1-a.t*4),a.t>=a.life&&(a.active=!1,a.pts.visible=!1,a.flash.visible=!1)}}}const Ty=[{name:"清水寺 本堂",lat:34.99482,lon:135.785,kind:"hall",roof:"hiwada",wall:"wood"},{name:"清水寺 仁王門",lat:34.996,lon:135.78365,kind:"gate",wall:"vermilion",free:{w:10,d:5,h:14,deg:0}},{name:"清水寺 三重塔",lat:34.99507,lon:135.78383,kind:"pagoda",tiers:3,wall:"vermilion",free:{w:6,h:31,deg:0}},{name:"八坂の塔",lat:34.99855,lon:135.77924,kind:"pagoda",tiers:5,wall:"wood",free:{w:6.4,h:46,deg:0}},{name:"八坂神社 西楼門",lat:35.00363,lon:135.77795,kind:"gate",wall:"vermilion",free:{w:10,d:6,h:12,deg:0}},{name:"八坂神社 本殿",lat:35.0037,lon:135.7788,kind:"shrine",roof:"hiwada"},{name:"知恩院 三門",lat:35.0047,lon:135.7813,kind:"gate",wall:"wood",free:{w:50,d:17,h:24,deg:0}},{name:"知恩院 御影堂",lat:35.00553,lon:135.78329,kind:"hall",roof:"gray",wall:"wood"},{name:"南禅寺 三門",lat:35.0111,lon:135.793,kind:"gate",wall:"wood",free:{w:27,d:12,h:22,deg:0}},{name:"南禅寺 法堂",lat:35.01128,lon:135.79414,kind:"hall",roof:"gray",wall:"wood"},{name:"平安神宮 大極殿",lat:35.016,lon:135.78245,kind:"shrine",roof:"green"},{name:"平安神宮 応天門",lat:35.0149,lon:135.78245,kind:"gate",wall:"vermilion",roof:"green",free:{w:30,d:12,h:18,deg:0}},{name:"銀閣寺",lat:35.02701,lon:135.79817,kind:"ginkaku",free:{w:8,d:7,h:9,deg:0}},{name:"金閣寺",lat:35.03937,lon:135.72924,kind:"kinkaku",free:{w:15,d:12,h:12.5,deg:0}},{name:"三十三間堂",lat:34.9879,lon:135.7717,kind:"hall",roof:"gray",wall:"vermilion"},{name:"東寺 五重塔",lat:34.97988,lon:135.74872,kind:"pagoda",tiers:5,wall:"wood",free:{w:9.5,h:55,deg:0}},{name:"東寺 金堂",lat:34.98095,lon:135.74705,kind:"hall",roof:"gray",wall:"wood"},{name:"東本願寺 御影堂",lat:34.9911,lon:135.7582,kind:"hall",roof:"gray",wall:"wood"},{name:"西本願寺 御影堂",lat:34.9917,lon:135.7516,kind:"hall",roof:"gray",wall:"wood"},{name:"伏見稲荷 楼門",lat:34.96707,lon:135.7719,kind:"gate",wall:"vermilion",free:{w:13,d:7,h:15,deg:0}},{name:"伏見稲荷 本殿",lat:34.9672,lon:135.7728,kind:"shrine",roof:"hiwada"},{name:"北野天満宮",lat:35.03124,lon:135.73514,kind:"shrine",roof:"hiwada"},{name:"下鴨神社 楼門",lat:35.03899,lon:135.77297,kind:"gate",wall:"vermilion",roof:"hiwada",free:{w:12,d:7,h:13,deg:0}},{name:"上賀茂神社",lat:35.06,lon:135.7525,kind:"shrine",roof:"hiwada"},{name:"二条城 二の丸御殿",lat:35.0142,lon:135.7482,kind:"hall",roof:"gray",wall:"white"},{name:"京都御所 紫宸殿",lat:35.02537,lon:135.76216,kind:"hall",roof:"hiwada",wall:"white"},{name:"東福寺 三門",lat:34.97707,lon:135.7724,kind:"gate",wall:"vermilion"},{name:"天龍寺",lat:35.0157,lon:135.6738,kind:"hall",roof:"gray",wall:"white"},{name:"仁和寺 五重塔",lat:35.03024,lon:135.71439,kind:"pagoda",tiers:5,wall:"wood",free:{w:6,h:36,deg:0}},{name:"醍醐寺 五重塔",lat:34.94968,lon:135.82103,kind:"pagoda",tiers:5,wall:"vermilion",free:{w:6.6,h:38,deg:0}},{name:"京都タワー",lat:34.98756,lon:135.75928,kind:"tower"},{name:"大徳寺",lat:35.044,lon:135.746,kind:"hall",roof:"gray",wall:"wood"},{name:"鞍馬寺 本殿金堂",lat:35.11806,lon:135.7708,kind:"hall",roof:"gray",wall:"vermilion",standalone:!0,free:{w:20,d:14,h:14,deg:0}},{name:"貴船神社 本宮",lat:35.12168,lon:135.76284,kind:"shrine",roof:"hiwada",standalone:!0,free:{w:10,d:8,h:9,deg:0}},{name:"龍安寺",lat:35.03448,lon:135.71825,kind:"hall",roof:"hiwada",wall:"white"}],Ey=[{name:"平安神宮 大鳥居",lat:35.01224,lon:135.78226,width:18,height:24,deg:90}],Ay=[[34.96745,135.7737],[34.9677,135.7748],[34.968,135.7756],[34.9676,135.7764],[34.967,135.777],[34.9664,135.7778],[34.9656,135.7785],[34.9645,135.7795],[34.964,135.781],[34.9638,135.783]],lr={from:[35.12105,135.76305],to:[35.1216,135.76286],spacing:3,width:4},yi={lat:35.03908,lon:135.72912,w:90,d:52},cr={from:[35.01392,135.67766],to:[35.01258,135.67782],width:11},As=(()=>{const n=Te(yi.lat,yi.lon,0);return{x:n.x,z:n.z,a:yi.w/2+1,b:yi.d/2+1}})(),Ry=(n,t)=>((n-As.x)/As.a)**2+((t-As.z)/As.b)**2<1,Cy=60,Py=38,Ly=1600,bu=1,Dy=.06,Iy=.12,Uy=["#e8384f","#f28cb1","#f5b800","#8a4fd8","#2f7fe8","#16a3a3","#ff8a3d","#c7254e","#f7f0e0","#6fb7e8","#9bd36a","#e85ab5"],Ny=["#f5d042","#ffffff","#c7254e","#1d3f8f","#2fbf71","#f28cb1"],Fy=["#3a4a6a","#5a4632","#2f3b2f","#6a6a72","#1d2a44","#7a5a3a"],Oy=["#2b2b33","#4a3a5a","#3a3a3a","#5a4a3a"],ky=["#1d2a44","#2b2b33","#3a2a22","#24402f"];function zy(n,t){const e=n.toNonIndexed(),i=new Dt(t),a=e.attributes.position.count,r=new Float32Array(a*3);for(let s=0;s<a;s++)r.set([i.r,i.g,i.b],s*3);return e.setAttribute("color",new ne(r,3)),e}const Ne=n=>kr(n.map(([t,e])=>zy(t,e))),Yt="#ffffff";function Sa(n,t=[]){return[[new Xt(.05,.06,.1,6).translate(0,1.36,0),"#f1c8a0"],[new oe(.12,10,8).translate(0,1.47,0),"#f1c8a0"],[new oe(.128,10,8,0,Math.PI*2,0,Math.PI*.55).translate(0,1.49,.015),n],...t]}const Zo={woman:{dye:Ne([[new Xt(.16,.22,1.25,10).translate(0,.68,0),Yt],[new st(.12,.46,.26).translate(-.24,.98,.02),Yt],[new st(.12,.46,.26).translate(.24,.98,.02),Yt]]),dye2:Ne([[new Xt(.185,.195,.2,10).translate(0,1,0),Yt],[new st(.26,.18,.1).translate(0,1,.18),Yt]]),fixed:Ne([...Sa("#1b1410",[[new oe(.085,8,6).translate(0,1.6,.06),"#1b1410"],[new st(.2,.025,.025).translate(0,1.6,.06),"#f5d042"]]),[new st(.18,.04,.24).translate(0,.03,-.02),"#c7a070"]]),dyeColors:Uy,dye2Colors:Ny},maiko:{dye:Ne([[new Xt(.15,.24,1.2,10).translate(0,.78,0),Yt],[new st(.12,.56,.28).translate(-.24,.98,.02),Yt],[new st(.12,.56,.28).translate(.24,.98,.02),Yt]]),dye2:Ne([[new Xt(.18,.19,.22,10).translate(0,1.08,0),Yt],[new st(.22,.95,.04).translate(0,.62,.2),Yt]]),fixed:Ne([[new Xt(.05,.06,.1,6).translate(0,1.44,0),"#fbf7f2"],[new oe(.12,10,8).translate(0,1.55,0),"#fbf7f2"],[new oe(.03,6,4).translate(0,1.5,-.11),"#d81b3c"],[new oe(.15,10,8,0,Math.PI*2,0,Math.PI*.6).translate(0,1.6,.03),"#120d0a"],[new oe(.11,8,6).translate(0,1.74,.03),"#120d0a"],[new oe(.045,6,4).translate(-.12,1.7,-.02),"#ff6fa8"],[new oe(.04,6,4).translate(-.14,1.64,.02),"#ffd23f"],[new oe(.035,6,4).translate(-.1,1.62,-.06),"#ffffff"],[new st(.003,.14,.02).translate(-.13,1.56,-.04),"#f5d042"],[new st(.16,.16,.24).translate(0,.08,-.01),"#2b1a10"]]),dyeColors:["#e8384f","#f28cb1","#8a4fd8","#16a3a3","#ff8a3d","#6fb7e8","#9bd36a"],dye2Colors:["#1b1b1f","#f5d042","#c7254e","#1d3f8f"]},mobo:{dye:Ne([[new Xt(.17,.19,.62,10).translate(0,1.04,0),Yt],[new st(.11,.55,.13).translate(-.24,1,0),Yt],[new st(.11,.55,.13).translate(.24,1,0),Yt],[new st(.12,.72,.14).translate(-.08,.38,0),Yt],[new st(.12,.72,.14).translate(.08,.38,0),Yt]]),dye2:Ne([[new Xt(.2,.2,.025,14).translate(0,1.58,0),Yt],[new Xt(.12,.13,.12,12).translate(0,1.64,0),Yt]]),fixed:Ne([...Sa("#1b1410"),[new st(.1,.22,.02).translate(0,1.2,-.18),"#c7254e"],[new st(.16,.06,.26).translate(-.08,.03,-.03),"#2b1a10"],[new st(.16,.06,.26).translate(.08,.03,-.03),"#2b1a10"]]),dyeColors:["#3a3f4a","#5a4a3a","#2b2b33","#6a6a72","#7a6a50"],dye2Colors:["#2b2b33","#5a4a3a","#d9c9a0"]},moga:{dye:Ne([[new Xt(.14,.24,.85,10).translate(0,.98,0),Yt],[new st(.09,.42,.1).translate(-.2,1.12,0),Yt],[new st(.09,.42,.1).translate(.2,1.12,0),Yt]]),dye2:Ne([[new oe(.15,10,8,0,Math.PI*2,0,Math.PI*.5).translate(0,1.52,.01),Yt],[new Xt(.19,.19,.02,12).translate(0,1.52,0),Yt]]),fixed:Ne([...Sa("#1b1410"),[new Xt(.035,.035,.55,6).translate(-.07,.3,0),"#f1c8a0"],[new Xt(.035,.035,.55,6).translate(.07,.3,0),"#f1c8a0"],[new st(.08,.06,.18).translate(-.07,.03,-.02),"#c7254e"],[new st(.08,.06,.18).translate(.07,.03,-.02),"#c7254e"]]),dyeColors:["#e8384f","#f28cb1","#6fb7e8","#f5d042","#9bd36a","#ffffff","#8a4fd8"],dye2Colors:["#1b1b1f","#c7254e","#1d3f8f","#f7f0e0"]},student:{dye:Ne([[new Xt(.17,.19,.62,10).translate(0,1.04,0),Yt],[new st(.11,.55,.13).translate(-.24,1,0),Yt],[new st(.11,.55,.13).translate(.24,1,0),Yt],[new st(.12,.72,.14).translate(-.08,.38,0),Yt],[new st(.12,.72,.14).translate(.08,.38,0),Yt],[new Xt(.135,.13,.08,12).translate(0,1.6,0),Yt],[new st(.2,.02,.1).translate(0,1.57,-.12),Yt]]),dye2:null,fixed:Ne([...Sa("#1b1410"),[new st(.03,.03,.03).translate(0,1.2,-.19),"#f5d042"],[new st(.03,.03,.03).translate(0,1.05,-.2),"#f5d042"],[new st(.03,.03,.03).translate(0,.9,-.2),"#f5d042"],[new st(.16,.06,.26).translate(-.08,.03,-.03),"#1b1b1f"],[new st(.16,.06,.26).translate(.08,.03,-.03),"#1b1b1f"]]),dyeColors:["#15161c","#1b1d26"],dye2Colors:null},rickshaw:{dye:Ne([[new st(.8,.5,.7).translate(0,.95,.9),Yt],[new st(.85,.7,.08).translate(0,1.4,1.25),Yt],[new oe(.5,10,6,0,Math.PI*2,0,Math.PI*.5).scale(.9,.9,.8).translate(0,1.55,1.05),Yt]]),dye2:null,fixed:Ne([[new Xt(.6,.6,.06,16).rotateZ(Math.PI/2).translate(-.48,.6,1),"#3a2a22"],[new Xt(.6,.6,.06,16).rotateZ(Math.PI/2).translate(.48,.6,1),"#3a2a22"],[new st(.05,.05,1.8).translate(-.3,.85,-.2),"#3a2a22"],[new st(.05,.05,1.8).translate(.3,.85,-.2),"#3a2a22"],[new Xt(.16,.18,.55,8).translate(0,1.08,-1),"#1d3f8f"],[new st(.12,.75,.14).translate(-.08,.4,-1),"#1b1b1f"],[new st(.12,.75,.14).translate(.08,.4,-1),"#1b1b1f"],[new oe(.11,8,6).translate(0,1.47,-1),"#e0b48f"],[new wi(.26,.12,12).translate(0,1.62,-1),"#d9c08a"],[new Xt(.17,.2,.5,8).translate(0,1.42,.85),"#e8384f"],[new oe(.11,8,6).translate(0,1.78,.85),"#f1c8a0"],[new oe(.12,8,6,0,Math.PI*2,0,Math.PI*.55).translate(0,1.8,.87),"#1b1410"]]),dyeColors:["#1b1b1f","#3a2a22","#2b2b33"],dye2Colors:null},man:{dye:Ne([[new Xt(.17,.2,.58,10).translate(0,1.04,0),Yt],[new st(.12,.4,.22).translate(-.25,1.02,0),Yt],[new st(.12,.4,.22).translate(.25,1.02,0),Yt]]),dye2:Ne([[new Xt(.2,.28,.78,10).translate(0,.4,0),Yt]]),fixed:Ne(Sa("#1b1410")),dyeColors:Fy,dye2Colors:Oy},samurai:{dye:Ne([[new Xt(.18,.21,.58,10).translate(0,1.04,0),Yt],[new st(.72,.05,.24).translate(0,1.3,0),Yt],[new Xt(.21,.32,.8,10).translate(0,.4,0),Yt]]),dye2:null,fixed:Ne([...Sa("#1b1410",[[new st(.05,.05,.16).translate(0,1.6,.02),"#1b1410"],[new st(.16,.06,.06).translate(0,1.04,-.17),"#f7f0e0"]]),[new st(.035,.035,.95).rotateX(-.35).translate(-.24,.9,.05),"#111111"],[new st(.03,.03,.6).rotateX(-.3).translate(-.22,.95,.02),"#3a2a22"]]),dyeColors:ky,dye2Colors:null}};class Nd{constructor(t,e,i,a,{perSpot:r=Cy,era:s="now",activeDist:o=Ly}={}){this.scene=t,this.activeDist=o,this.terrain=i,this.buildings=a;const l=new Le({vertexColors:!0});this.crowds=e.map(d=>({spot:d,center:Te(d.lat,d.lon,0),people:[],active:!1,placed:!1,cheerCooldown:0}));const c=Object.fromEntries(Object.keys(Zo).map(d=>[d,0])),h=s==="showa"?[["woman",.28],["man",.12],["maiko",.08],["mobo",.13],["moga",.13],["student",.16],["rickshaw",.1]]:[["samurai",Dy],["maiko",Iy],["woman",.48],["man",.34]];for(const d of this.crowds)for(let p=0;p<r;p++){let g=Math.random(),v=h[h.length-1][0];for(const[m,f]of h){if(g<f){v=m;break}g-=f}d.people.push({kind:v,idx:c[v]++,colors:[],x:0,z:0,y:0,tx:0,tz:0,heading:0,speed:{samurai:.55,maiko:.45,rickshaw:2.2}[v]??.6+Math.random()*.45,phase:Math.random()*10,wait:Math.random()*6,placed:!1})}this.meshes={};const u=this.crowds.flatMap(d=>d.people);for(const[d,p]of Object.entries(Zo)){const g=Math.max(1,c[d]),v=[],m=(f,y)=>{const x=new Si(f,l,g);x.instanceMatrix.setUsage(jc),x.frustumCulled=!1,x.castShadow=!0,x.count=0;const _=v.length;for(const T of u)T.kind===d&&(T.colors[_]=y?new Dt(y[Math.floor(Math.random()*y.length)]):null);y&&(x.setColorAt(0,new Dt),x.instanceColor.setUsage(jc)),t.add(x),v.push(x)};m(p.dye,p.dyeColors),p.dye2&&m(p.dye2,p.dye2Colors),m(p.fixed,null),this.meshes[d]=v}this.dummy=new fe,this.slots=Object.fromEntries(Object.keys(Zo).map(d=>[d,0]))}dispose(){for(const t of Object.values(this.meshes))for(const e of t)this.scene.remove(e),e.dispose()}setMatrix(t,e){const i=this.slots[t.kind]++,a=this.meshes[t.kind];for(let r=0;r<a.length;r++)a[r].setMatrixAt(i,e),t.colors[r]&&a[r].setColorAt(i,t.colors[r])}groundAt(t,e){return this.terrain.heightAtWorld(t,e)}pickSpot(t,e){for(let i=0;i<12;i++){const a=Math.random()*Math.PI*2,r=Math.sqrt(Math.random())*Py,s=t.center.x+Math.cos(a)*r,o=t.center.z+Math.sin(a)*r,l=this.groundAt(s,o);if(!Ry(s,o)&&!this.buildings.inside(s,o,l+1))return e.tx=s,e.tz=o,!0}return!1}update(t,e,i){let a=!1;const r=this.dummy;for(const s in this.slots)this.slots[s]=0;for(const s of this.crowds){const o=Math.hypot(s.center.x-i.x,s.center.z-i.z);if(o>=this.activeDist){s.active=!1;continue}if(s.active=!0,!s.placed){for(const c of s.people)this.pickSpot(s,c)&&(c.x=c.tx,c.z=c.tz,c.y=this.groundAt(c.x,c.z),c.placed=!0,this.pickSpot(s,c));s.placed=!0}const l=o<200;s.cheerCooldown-=t,l&&s.cheerCooldown<=0&&(a=!0,s.cheerCooldown=8);for(const c of s.people){if(!c.placed)continue;let h=0,u=0;if(l){let p=Math.atan2(i.x-c.x,i.z-c.z)-c.heading;p=Math.atan2(Math.sin(p),Math.cos(p)),c.heading+=p*Math.min(1,t*2)}else if(c.wait>0)c.wait-=t,c.wait<=0&&this.pickSpot(s,c);else{const d=c.tx-c.x,p=c.tz-c.z,g=Math.hypot(d,p);if(g<.4)c.wait=2+Math.random()*6;else{const v=Math.min(g,c.speed*t);c.x+=d/g*v,c.z+=p/g*v;let f=Math.atan2(d,p)-c.heading;f=Math.atan2(Math.sin(f),Math.cos(f)),c.heading+=f*Math.min(1,t*3);const y=e*6.5*c.speed+c.phase;h=Math.abs(Math.sin(y))*.025,u=Math.sin(y)*(c.kind==="samurai"?.05:.03),Math.random()<.02&&(c.y=this.groundAt(c.x,c.z))}}r.position.set(c.x,c.y+h*bu,c.z),r.rotation.set(0,c.heading+Math.PI,u),r.scale.setScalar(bu),r.updateMatrix(),this.setMatrix(c,r.matrix)}}for(const[s,o]of Object.entries(this.meshes))for(const l of o)l.count=this.slots[s],l.instanceMatrix.needsUpdate=!0,l.instanceColor&&(l.instanceColor.needsUpdate=!0);return a}}const By=[{name:"四条線",pts:[[35.00365,135.7487],[35.00365,135.777]],cars:3},{name:"烏丸線",pts:[[34.9858,135.7596],[35.042,135.7596]],cars:4},{name:"河原町線",pts:[[34.9893,135.769],[35.03,135.769]],cars:3},{name:"東山線",pts:[[34.979,135.7755],[35.0036,135.778],[35.0297,135.7798]],cars:3},{name:"丸太町線",pts:[[35.017,135.735],[35.017,135.788]],cars:3},{name:"七条線",pts:[[34.9892,135.74],[34.9892,135.772]],cars:2},{name:"今出川線",pts:[[35.0297,135.742],[35.0297,135.787]],cars:3},{name:"千本線",pts:[[34.99,135.742],[35.045,135.743]],cars:3}],Su={lat:34.9868,lon:135.759};function Gy(n,t){const e=n.toNonIndexed(),i=new Dt(t),a=e.attributes.position.count,r=new Float32Array(a*3);for(let s=0;s<a;s++)r.set([i.r,i.g,i.b],s*3);e.setAttribute("color",new ne(r,3));for(const s of Object.keys(e.attributes))["position","normal","color"].includes(s)||e.deleteAttribute(s);return e}const Os=n=>kr(n.map(([t,e])=>Gy(t,e))),Rs=new Le({vertexColors:!0});function Hy(){return Os([[new st(2.3,1.2,12).translate(0,.9,0),"#2f6b3a"],[new st(2.32,1.1,11.6).translate(0,2.05,0),"#f2e6c4"],[new st(2.34,.6,10.6).translate(0,2.05,0),"#2a3440"],[new st(2.4,.25,12.2).translate(0,2.72,0),"#5a5a5a"],[new st(.06,.06,4).rotateX(-.5).translate(0,3.8,-2.6),"#222222"],[new st(2.2,.35,.2).translate(0,.25,5.9),"#222222"],[new st(2.2,.35,.2).translate(0,.25,-5.9),"#222222"]])}function Vy(n){const t=document.createElement("canvas");t.width=64,t.height=256;const e=t.getContext("2d");e.fillStyle="#fffaf0",e.fillRect(0,0,64,256),e.fillStyle="#c7254e",e.font="bold 44px serif",e.textAlign="center",[...n].forEach((a,r)=>e.fillText(a,32,50+r*50));const i=new Wn(t);return i.colorSpace=Fe,i}class Wy{constructor(t,e){this.group=new Re,this.group.name="showa",t.add(this.group),this.heightAt=e,this.buildTrams(),this.buildPoles(),this.buildChimneys(),this.buildAdBalloons(),this.buildStation(),this.group.visible=!1}setVisible(t){this.group.visible=t}pointAt(t,e){let i=e;for(let a=0;a<t.segs.length;a++){const r=t.segs[a];if(i<=r.len||a===t.segs.length-1){const s=Math.min(1,i/r.len);return{x:r.a.x+(r.b.x-r.a.x)*s,z:r.a.z+(r.b.z-r.a.z)*s,angle:r.angle}}i-=r.len}return null}buildTrams(){const t=Hy();this.lines=By.map(i=>{const a=i.pts.map(([o,l])=>Te(o,l,0)),r=[];let s=0;for(let o=0;o<a.length-1;o++){const l=a[o],c=a[o+1],h=Math.hypot(c.x-l.x,c.z-l.z);r.push({a:l,b:c,len:h,angle:Math.atan2(c.x-l.x,c.z-l.z)}),s+=h}return{...i,segs:r,total:s}});const e=this.lines.reduce((i,a)=>i+a.cars,0);this.trams=new Si(t,Rs,e),this.trams.castShadow=!0,this.trams.frustumCulled=!1,this.group.add(this.trams),this.cars=[];for(const i of this.lines)for(let a=0;a<i.cars;a++)this.cars.push({line:i,d:i.total*(a+.5)/i.cars,dir:a%2?1:-1,speed:7+Math.random()*2,wait:0,y:0,yTimer:0});this.dummy=new fe}buildPoles(){const t=[];for(const r of this.lines)for(let s=0;s<r.total;s+=40){const o=this.pointAt(r,s);for(const l of[-1,1]){const c=Math.cos(o.angle)*9*l,h=-Math.sin(o.angle)*9*l;t.push([o.x+c,o.z+h,o.angle])}}const e=Os([[new Xt(.12,.16,9,6).translate(0,4.5,0),"#5a4632"],[new st(1.6,.12,.12).translate(0,8.3,0),"#3a2e22"],[new st(1.2,.1,.1).translate(0,7.6,0),"#3a2e22"]]),i=new Si(e,Rs,t.length),a=new fe;t.forEach(([r,s,o],l)=>{a.position.set(r,this.heightAt(r,s)-.2,s),a.rotation.y=o,a.updateMatrix(),i.setMatrixAt(l,a.matrix)}),this.group.add(i)}buildChimneys(){const t=Os([[new Xt(.7,1.1,22,10).translate(0,11,0),"#8a4a32"],[new Xt(.78,.78,.6,10).translate(0,21.2,0),"#3a3a3a"],[new st(6,4,6).translate(0,2,2.5),"#d9d0c0"]]),e=[];for(let l=0;l<28;l++){const c=34.98+Math.random()*.058,h=135.735+Math.random()*.045;e.push(Te(c,h,0))}const i=new Si(t,Rs,e.length),a=new fe;this.smoke=[],e.forEach((l,c)=>{const h=this.heightAt(l.x,l.z)-.3;a.position.set(l.x,h,l.z),a.rotation.y=Math.random()*6.28,a.updateMatrix(),i.setMatrixAt(c,a.matrix),this.smoke.push(new L(l.x,h+22.5,l.z))}),i.castShadow=!0,this.group.add(i);const r=14,s=new Float32Array(this.smoke.length*r*3);this.smokeSeed=Array.from({length:this.smoke.length*r},()=>Math.random());const o=new ve;o.setAttribute("position",new ne(s,3)),this.smokePoints=new to(o,new Or({color:15262940,size:3.5,transparent:!0,opacity:.55,depthWrite:!1})),this.smokePoints.frustumCulled=!1,this.smokePerChimney=r,this.group.add(this.smokePoints)}buildAdBalloons(){const t=["仁丹","大売出し","キネマ","百貨店","カフェー","新発売","映画","万年筆","石鹸","化粧品"],e=["#e8382f","#f5b800","#2f7fe8","#2fbf71","#e85ab5","#ff8a3d"];this.ads=[];const i=new oe(2.4,16,12);for(let a=0;a<24;a++){const r=34.99+Math.random()*.03,s=135.75+Math.random()*.03,o=Te(r,s,0),l=this.heightAt(o.x,o.z),c=new Re;c.position.set(o.x,l+26+Math.random()*14,o.z),c.add(new vt(i,new Le({color:e[a%e.length]})));const h=t[a%t.length],u=new vt(new Ji(1.4,1.4*h.length+.8),new $a({map:Vy(h),side:Sn}));u.position.y=-2.4-(1.4*h.length+.8)/2-.5,c.add(u),this.group.add(c),this.ads.push({g:c,base:c.position.y,phase:Math.random()*6})}}buildStation(){const t=Te(Su.lat,Su.lon,0),e=this.heightAt(t.x,t.z)-.3,i=Os([[new st(110,11,20).translate(0,5.5,0),"#efe6d2"],[new st(110.5,.8,20.5).translate(0,5.2,0),"#8a5a3a"],[new st(112,1,22).translate(0,11.4,0),"#6a6a72"],[new wi(36,6,4).rotateY(Math.PI/4).scale(1.55,1,.33).translate(0,14.8,0),"#4f5a52"],[new st(18,18,22).translate(0,9,1),"#f5eedc"],[new st(10,10,10).translate(0,22,1),"#f5eedc"],[new wi(8,8,4).rotateY(Math.PI/4).translate(0,31,1),"#3f5a4a"],[new Xt(2.4,2.4,.3,24).rotateX(Math.PI/2).translate(0,22,6.2),"#ffffff"],[new st(.2,1.8,.2).translate(0,22.6,6.4),"#111111"],[new st(1.3,.2,.2).translate(.5,22,6.4),"#111111"],...Array.from({length:14},(r,s)=>[new st(2.2,3,.4).translate(-48+s*7.4,7.8,10.1),"#2a3440"]),...Array.from({length:14},(r,s)=>[new st(2.2,3,.4).translate(-48+s*7.4,2.6,10.1),"#2a3440"])]),a=new vt(i,Rs);a.position.set(t.x,e,t.z),a.rotation.y=Math.PI,a.castShadow=a.receiveShadow=!0,this.group.add(a)}update(t,e){if(!this.group.visible)return;const i=this.dummy;this.cars.forEach((s,o)=>{s.wait>0?s.wait-=t:(s.d+=s.dir*s.speed*t,s.d>s.line.total||s.d<0?(s.dir*=-1,s.d=Math.max(0,Math.min(s.line.total,s.d)),s.wait=4):Math.random()<t*.05&&(s.wait=3+Math.random()*3));const l=this.pointAt(s.line,s.d);s.yTimer-=t,s.yTimer<=0&&(s.y=this.heightAt(l.x,l.z),s.yTimer=1);const c=1.6*s.dir;i.position.set(l.x+Math.cos(l.angle)*c,s.y+.1,l.z-Math.sin(l.angle)*c),i.rotation.set(0,l.angle+(s.dir<0?Math.PI:0),0),i.updateMatrix(),this.trams.setMatrixAt(o,i.matrix)}),this.trams.instanceMatrix.needsUpdate=!0;for(const s of this.ads)s.g.position.y=s.base+Math.sin(e*.7+s.phase)*.8,s.g.rotation.y=Math.sin(e*.3+s.phase)*.4;const a=this.smokePoints.geometry.attributes.position.array,r=this.smokePerChimney;this.smoke.forEach((s,o)=>{for(let l=0;l<r;l++){const c=o*r+l,h=(e*.12+this.smokeSeed[c])%1;a[c*3]=s.x+h*18+Math.sin(c)*1.5,a[c*3+1]=s.y+h*14,a[c*3+2]=s.z+h*6+Math.cos(c)*1.5}}),this.smokePoints.geometry.attributes.position.needsUpdate=!0}}const Fd={x0:-17,x1:-3,z0:12,z1:21,floor:121.5},Pr={x:-10,z:20,heading:235};function Xy(){const n=document.createElement("canvas");n.width=512,n.height=160;const t=n.getContext("2d");t.fillStyle="#fff6e0",t.strokeStyle="#d7262e",t.lineWidth=14,t.beginPath(),t.roundRect(8,8,496,144,36),t.fill(),t.stroke(),t.fillStyle="#1b1b1f",t.font='900 76px "M PLUS Rounded 1c", sans-serif',t.textAlign="center",t.textBaseline="middle",t.fillText("清水の舞台",256,84);const e=new Wn(n);return e.colorSpace=Fe,e}function qy(n,t){const e=new Re,i=new Le({color:10119740}),a=new Le({color:6175520}),{x0:r,x1:s,z0:o,z1:l,floor:c}=Fd,h=s-r,u=l-o,d=new vt(new st(h,.5,u),i);d.position.set((r+s)/2,c-.25,(o+l)/2),d.castShadow=d.receiveShadow=!0,e.add(d);for(let v=r+.6;v<s;v+=.6){const m=new vt(new st(.04,.02,u),a);m.position.set(v,c+.01,(o+l)/2),e.add(m)}const p=(v,m,f,y)=>{const x=Math.hypot(f-v,y-m),_=new vt(new st(x,.12,.12),a);_.position.set((v+f)/2,c+1,(m+y)/2),_.rotation.y=-Math.atan2(y-m,f-v),e.add(_)};p(r,o,r,l),p(s,o,s,l),p(r,l,r+3,l),p(s-3,l,s,l);for(let v=r+.5;v<=s;v+=3.4)for(let m=o+.5;m<=l;m+=2.8){const f=t(v,m),y=c-f+1;if(y<=0)continue;const x=new vt(new st(.6,y,.6),i);x.position.set(v,f+y/2-1,m),x.castShadow=!0,e.add(x)}for(let v=c-4;v>c-30;v-=4){for(let m=o+.5;m<=l;m+=2.8){const f=new vt(new st(h,.35,.3),a);f.position.set((r+s)/2,v,m),e.add(f)}for(let m=r+.5;m<=s;m+=3.4){const f=new vt(new st(.3,.35,u),a);f.position.set(m,v,(o+l)/2),e.add(f)}}const g=new Tr(new Ba({map:Xy(),transparent:!0}));return g.scale.set(9,2.8,1),g.position.set((r+s)/2,c+9,o-2),e.add(g),n.add(e),e}const $y=7,wu=.5,Ky=1,jy=62,Yy=20,Zy=2.6;function Jy(){const n=document.createElement("canvas");n.width=n.height=128;const t=n.getContext("2d");t.fillStyle="#f6b51e",t.fillRect(0,0,128,128),t.fillStyle="#1b1b1f";for(let i=-20;i<140;i+=22)t.beginPath(),t.moveTo(i,0),t.quadraticCurveTo(i+14,64,i,128),t.lineTo(i+8,128),t.quadraticCurveTo(i+22,64,i+8,0),t.fill();const e=new Wn(n);return e.colorSpace=Fe,e}function Qy(n){const t=new Re,e=new Le({color:n}),i=new Le({color:16777215}),a=new $a({color:1118481}),r=new Le({color:16773572}),s=new Le({color:1776415}),o=new Le({map:Jy()}),l=new Le({color:3816004}),c=new Re,h=new Le({color:16777215,emissive:6710886});for(const[x,_,T,E]of[[0,0,0,1.1],[1,.1,.3,.8],[-1,.05,-.2,.85],[.4,.2,-.8,.7],[-.5,.15,.8,.7],[1.6,-.1,-.4,.55],[-1.6,-.1,.4,.55]]){const A=new vt(new oe(E,12,10),h);A.position.set(x,_,T),A.scale.y=.7,c.add(A)}c.position.y=-1,c.name="cloud",t.add(c);const u=new vt(new ti(.55,.7,6,12),e);u.position.y=.6,t.add(u);const d=new vt(new Xt(.62,.66,.5,14),o);d.position.y=.2,t.add(d);for(const x of[-1,1]){const _=new vt(new ti(.2,.3,4,8),e);_.position.set(x*.3,-.25,0),t.add(_)}const p=new Re;p.name="head",p.position.y=1.65,t.add(p),p.add(new vt(new oe(.55,16,12),e));for(const x of[-1,1]){const _=new vt(new wi(.13,.55,10),r);_.position.set(x*.28,.5,0),_.rotation.z=-x*.3,p.add(_);const T=new vt(new oe(.15,10,8),i);T.position.set(x*.2,.08,-.45),p.add(T);const E=new vt(new oe(.07,8,6),a);E.position.set(x*.2,.08,-.59),p.add(E);const A=new vt(new Xt(.035,.035,.3,6),a);A.rotation.z=Math.PI/2+x*.4,A.position.set(x*.2,.28,-.48),p.add(A);const P=new vt(new wi(.05,.16,6),i);P.rotation.x=Math.PI,P.position.set(x*.15,-.28,-.46),p.add(P)}const g=new vt(new Xt(.22,.22,.05,16,1,!1,0,Math.PI),a);g.rotation.x=Math.PI/2,g.position.set(0,-.2,-.5),p.add(g);for(let x=0;x<9;x++){const _=x/9*Math.PI*2,T=new vt(new oe(.2,8,6),s);T.position.set(Math.cos(_)*.42,.3,Math.sin(_)*.42+.1),p.add(T)}const v=new vt(new ti(.16,.6,4,8),e);v.position.set(-.75,.75,0),v.rotation.z=.5,t.add(v);const m=new Re;m.name="arm",m.position.set(.7,1.05,0),t.add(m);const f=new vt(new ti(.16,.6,4,8),e);f.position.set(.15,.3,0),f.rotation.z=-.5,m.add(f);const y=new vt(new Xt(.16,.09,2,8),l);y.position.set(.35,1.1,0),y.rotation.z=-.2,m.add(y);for(let x=0;x<6;x++){const _=new vt(new wi(.06,.14,5),i),T=x/6*Math.PI*2;_.position.set(.35+Math.cos(T)*.15,1.5-x%3*.3,Math.sin(T)*.15),_.rotation.z=-Math.PI/2,m.add(_)}for(const x of[t,c,p,m])e1(x);return t.scale.setScalar(Zy),t.traverse(x=>{x.castShadow=!0}),t}const t1=new Le({vertexColors:!0});function e1(n){const t=[];for(const e of[...n.children]){if(!e.isMesh||e.material.map)continue;e.updateMatrix();const i=e.geometry.clone().applyMatrix4(e.matrix).toNonIndexed(),a=e.material.color,r=i.attributes.position.count,s=new Float32Array(r*3);for(let o=0;o<r;o++)s.set([a.r,a.g,a.b],o*3);i.setAttribute("color",new ne(s,3));for(const o of Object.keys(i.attributes))["position","normal","color"].includes(o)||i.deleteAttribute(o);t.push(i),n.remove(e)}t.length&&n.add(new vt(kr(t),t1))}const Jo=new Map;function Tu(n){Jo.has(n)||Jo.set(n,Qy(n));const t=Jo.get(n).clone();return t.userData.arm=t.getObjectByName("arm"),t.userData.head=t.getObjectByName("head"),t.userData.cloud=t.getObjectByName("cloud"),t}const Qo=[14170670,3104728,3123279,9060312,15769632,2236962],n1=450,Eu=600,i1=6,a1=450,r1=600,tl=45,s1=new L;class o1{constructor(t){this.scene=t,this.list=[],this.time=0,this.calm=0,this.nextSpawn=wu,this.homes=[],this.heightAt=()=>0}warmupObjects(){const t=new Re;for(const e of Qo)t.add(Tu(e));return t}setWorld(t,e){this.homes=t,this.heightAt=e}reset(){for(const t of this.list)this.scene.remove(t.obj);this.list=[],this.time=0,this.calm=0,this.nextSpawn=wu}spawnAt(t){const e=this.list.length,i=Tu(Qo[e%Qo.length]),a=t.clone(),r=Math.random()*Math.PI*2,s=100+Math.random()*300;a.x+=Math.cos(r)*s,a.z+=Math.sin(r)*s,a.y=this.heightAt(a.x,a.z)+60+Math.random()*140,i.position.copy(a),this.scene.add(i);const o={obj:i,pos:a,vel:new L,phase:Math.random()*6,n:e,home:t.clone(),state:"wander",waypoint:a.clone(),flank:Math.random()*Math.PI*2};return this.pickWaypoint(o),this.list.push(o),o}pickWaypoint(t){const e=Math.random()*Math.PI*2,i=Math.random()*a1,a=t.home.x+Math.cos(e)*i,r=t.home.z+Math.sin(e)*i;t.waypoint.set(a,this.heightAt(a,r)+50+Math.random()*170,r)}chooseHomes(t,e,i){const a=this.homes.filter(r=>Math.hypot(r.x-e.x,r.z-e.z)>i);for(let r=a.length-1;r>0;r--){const s=Math.floor(Math.random()*(r+1));[a[r],a[s]]=[a[s],a[r]]}return a.slice(0,t)}addForCheckpoint(t,e,i){if(t%Ky!==0||!this.list.length||this.list.length>=jy)return null;const a=i.filter(s=>Math.hypot(s.x-e.position.x,s.z-e.position.z)>700),r=(a.length?a:i)[Math.floor(Math.random()*(a.length||i.length))];return r?this.spawnAt(r):null}scatter(t,e=5){for(const i of this.list)i.state!=="chase"&&i.pos.distanceTo(t.position)>Eu||(i.state="wander",i.pos.copy(i.home),i.pos.y=this.heightAt(i.home.x,i.home.z)+120,i.vel.set(0,0,0),i.ground=void 0,this.pickWaypoint(i));this.calm=e}update(t,e,i){const a={spawned:null,found:[],nearest:1/0,nearestChase:1/0,caught:!1};i&&(this.time+=t,this.calm=Math.max(0,this.calm-t),this.time>=this.nextSpawn&&!this.list.length&&(a.spawned=this.chooseHomes(Yy,e.position,r1).map(o=>this.spawnAt(o))));const r=Math.min(27,15+this.time*.04),s=e.position;for(const o of this.list){if(o.phase+=t,i){const c=o.pos.distanceTo(s),h=s1;if(o.state==="chase"){c>Eu&&(o.state="wander",o.waypoint.copy(o.home),o.waypoint.y=this.heightAt(o.home.x,o.home.z)+120);const u=Math.min(70,c*.35);h.copy(e.velocity).multiplyScalar(Math.min(3,c/40)).add(s),h.x+=Math.cos(o.flank)*u,h.z+=Math.sin(o.flank)*u,h.sub(o.pos).normalize().multiplyScalar(r+o.n%5*.6);for(const d of this.list){if(d===o||d.state!=="chase")continue;const p=o.pos.x-d.pos.x,g=o.pos.y-d.pos.y,v=o.pos.z-d.pos.z,m=Math.hypot(p,g,v);if(m>.1&&m<tl){const f=(tl-m)/tl*r*.8;h.x+=p/m*f,h.y+=g/m*f,h.z+=v/m*f}}o.vel.lerp(h,Math.min(1,t*.9)),a.nearestChase=Math.min(a.nearestChase,c)}else c<n1&&!this.calm&&(o.state="chase",a.found.push(o)),o.pos.distanceTo(o.waypoint)<25&&this.pickWaypoint(o),h.copy(o.waypoint).sub(o.pos).normalize().multiplyScalar(i1),o.vel.lerp(h,Math.min(1,t*.6));o.pos.addScaledVector(o.vel,t),o.groundTimer=(o.groundTimer??Math.random()*.5)-t,(o.groundTimer<=0||o.ground===void 0)&&(o.ground=this.heightAt(o.pos.x,o.pos.z),o.groundTimer=.5),o.pos.y<o.ground+12&&(o.pos.y=o.ground+12),c<a.nearest&&(a.nearest=c),c<$y&&(a.caught=!0)}const l=o.state==="chase";o.obj.position.copy(o.pos),o.obj.position.y+=Math.sin(o.phase*2)*.8,o.vel.lengthSq()>.1&&(o.obj.rotation.y=Math.atan2(-o.vel.x,-o.vel.z)),o.obj.userData.arm.rotation.z=Math.sin(o.phase*(l?9:3))*(l?.8:.3),o.obj.userData.head.rotation.z=Math.sin(o.phase*(l?3:1))*(l?.15:.35),o.obj.userData.cloud.rotation.y+=t*1.5}return a}}const l1=15221548;function Au(n,t){const e=n*.045,i=[new Xt(e,e*1.1,t,12).translate(-n/2,t/2,0),new Xt(e,e*1.1,t,12).translate(n/2,t/2,0),new st(n*1.45,t*.07,e*2.4).translate(0,t*.98,0),new st(n*1.2,t*.05,e*1.8).translate(0,t*.82,0)];return kr(i.map(a=>a.toNonIndexed()))}function c1(n,t){const e=new Re,i=new Le({color:l1}),a=new Le({color:2236962});for(const _ of Ey){const T=Te(_.lat,_.lon,0),E=new vt(Au(_.width,_.height),i);E.position.set(T.x,t(T.x,T.z)-.5,T.z),E.rotation.y=_.deg*Math.PI/180,E.castShadow=!0,e.add(E);const A=new vt(new st(_.width*1.5,_.height*.03,_.width*.11),a);A.position.set(0,_.height*1.025,0),E.add(A)}const r=Ay.map(([_,T])=>Te(_,T,0)),s=[];for(let _=0;_<r.length-1;_++){const T=r[_],E=r[_+1],A=Math.hypot(E.x-T.x,E.z-T.z),P=Math.atan2(E.x-T.x,E.z-T.z);for(let S=0;S<A;S+=1.4){const M=T.x+(E.x-T.x)*S/A,C=T.z+(E.z-T.z)*S/A;s.push({x:M,z:C,angle:P})}}const o=new Si(Au(2.4,3.2),i,s.length),l=new fe;s.forEach((_,T)=>{l.position.set(_.x,t(_.x,_.z)-.2,_.z),l.rotation.y=_.angle+Math.PI/2,l.updateMatrix(),o.setMatrixAt(T,l.matrix)}),o.castShadow=!0,e.add(o);const c=Te(...cr.from,0),h=Te(...cr.to,0),u=Math.hypot(h.x-c.x,h.z-c.z),d=Math.atan2(h.x-c.x,h.z-c.z),p=t(c.x,c.z),g=t(h.x,h.z),v=Math.max(p,g)+1.5,m=new Re;m.position.set((c.x+h.x)/2,0,(c.z+h.z)/2),m.rotation.y=d;const f=new Le({color:9071178}),y=new vt(new st(cr.width,.8,u+6),f);y.position.y=v,y.castShadow=y.receiveShadow=!0,m.add(y);for(const _ of[-1,1]){const T=new vt(new st(.3,1.1,u+6),new Le({color:5916210}));T.position.set(_*(cr.width/2-.2),v+.9,0),m.add(T)}const x=new Xt(.35,.35,12,8);for(let _=-u/2;_<=u/2;_+=7)for(const T of[-1,0,1]){const E=new vt(x,f);E.position.set(T*cr.width*.35,v-6,_),m.add(E)}e.add(m);{const _=Te(yi.lat,yi.lon,0),T=t(_.x,_.z)+.4,E=new vt(new Tc(.5,48),new im({color:3499870,shininess:90,specular:9418672}));E.rotation.x=-Math.PI/2,E.scale.set(yi.w,yi.d,1),E.position.set(_.x,T,_.z),E.receiveShadow=!0,e.add(E);const A=new Le({color:3103274});for(const[P,S,M]of[[-18,8,6],[12,14,4.5],[25,-5,3.5],[-30,-10,3]]){const C=new vt(new oe(M,12,8),A);C.scale.y=.45,C.position.set(_.x+P,T,_.z+S),e.add(C)}}{const _=Te(...lr.from,0),T=Te(...lr.to,0),E=Math.hypot(T.x-_.x,T.z-_.z),A=(T.x-_.x)/E,P=(T.z-_.z)/E,S=[];for(let W=0;W<=E;W+=lr.spacing)for(const k of[-1,1])S.push([_.x+A*W-P*k*lr.width/2,_.z+P*W+A*k*lr.width/2]);const M=new Xt(.08,.1,1.6,6).translate(0,.8,0),C=new st(.42,.5,.42).translate(0,1.85,0),U=kr([M.toNonIndexed(),C.toNonIndexed()]),O=new Si(U,i,S.length),B=new fe;S.forEach(([W,k],Z)=>{B.position.set(W,t(W,k)-.1,k),B.updateMatrix(),O.setMatrixAt(Z,B.matrix)}),e.add(O)}return n.add(e),e}function h1(n){const t={android:{test:{interstitial:"ca-app-pub-3940256099942544/1033173712",rewarded:"ca-app-pub-3940256099942544/5224354917",banner:"ca-app-pub-3940256099942544/6300978111"},production:{interstitial:"ca-app-pub-6411535997477460/5874677506",rewarded:"ca-app-pub-6411535997477460/7268871415",banner:"ca-app-pub-6411535997477460/8614897627"}},ios:{test:{interstitial:"ca-app-pub-3940256099942544/4411468910",rewarded:"ca-app-pub-3940256099942544/1712485313",banner:"ca-app-pub-3940256099942544/2934735716"},production:{interstitial:"ca-app-pub-6411535997477460/1478481935",rewarded:"ca-app-pub-6411535997477460/6539236928",banner:"ca-app-pub-6411535997477460/1471789251"}}},e=2e4,i=window.Capacitor,a=!!(i&&i.isNativePlatform&&i.isNativePlatform());let r=a&&i.Plugins?i.Plugins.AdMob:null;const s=a&&i.getPlatform&&i.getPlatform()==="ios"?"ios":"android",o=window.AD_MODE!=="production",l=t[s][o?"test":"production"],c=M=>!!l[M];!c("interstitial")&&!c("rewarded")&&!c("banner")&&(r=null);let h=!1,u=!1,d=!1;const p={},g={inter:{unit:"interstitial",loaded:!1,pending:null,load:()=>r.prepareInterstitial({adId:l.interstitial,isTesting:o})},reward:{unit:"rewarded",loaded:!1,pending:null,load:()=>r.prepareRewardVideoAd({adId:l.rewarded,isTesting:o})}};function v(M){const C=g[M];return!h||!c(C.unit)?Promise.resolve(!1):C.loaded?Promise.resolve(!0):(C.pending||(C.pending=C.load().then(()=>(C.loaded=!0,!0)).catch(()=>(setTimeout(()=>v(M),e),!1)).finally(()=>{C.pending=null})),C.pending)}function m(M,C){return g[M].loaded?Promise.resolve(!0):Promise.race([v(M),new Promise(U=>setTimeout(()=>U(!1),C))])}function f(M,C){u=!1,document.hidden||n.resume(),A();const U=p[M];p[M]=null,U&&U(C)}async function y(){try{await r.initialize({initializeForTesting:o})}catch{return}try{let C=await r.requestConsentInfo();C.status==="REQUIRED"&&C.isConsentFormAvailable&&(C=await r.showConsentForm()),h=C.canRequestAds!==!1,d=C.privacyOptionsRequirementStatus==="REQUIRED"}catch{h=!0}if(s==="ios")try{const{status:C}=await r.trackingAuthorizationStatus();C==="notDetermined"&&await r.requestTrackingAuthorization()}catch{}let M=!1;r.addListener("interstitialAdDismissed",()=>f("inter")),r.addListener("interstitialAdFailedToShow",()=>f("inter")),r.addListener("onRewardedVideoAdShowed",()=>{M=!1}),r.addListener("onRewardedVideoAdReward",()=>{M=!0}),r.addListener("onRewardedVideoAdDismissed",()=>f("reward",M)),r.addListener("onRewardedVideoAdFailedToShow",()=>f("reward",!1)),v("inter"),v("reward"),A()}async function x(M=0){if(!(!r||u||!c("interstitial"))&&(await S,!(!h||!await m("inter",M))))return u=!0,g.inter.loaded=!1,n.suspend(),A(),new Promise(C=>{p.inter=()=>{v("inter"),C()},r.showInterstitial().catch(()=>f("inter"))})}async function _(){return!r||u||!c("rewarded")||(await S,!h||!await m("reward",8e3))?"unavailable":(u=!0,g.reward.loaded=!1,n.suspend(),A(),new Promise(M=>{p.reward=C=>{v("reward"),M(C?"rewarded":"skipped")},r.showRewardVideoAd().catch(()=>f("reward",!1))}))}const T={want:!1,state:"none",busy:!1};function E(M){T.want!==M&&(T.want=M,A())}async function A(){if(!r||!h||T.busy||!c("banner"))return;const M=T.want&&!u?"shown":"hidden";if(M===T.state||M==="hidden"&&T.state==="none")return;T.busy=!0;try{M==="shown"?(T.state==="none"?await r.showBanner({adId:l.banner,adSize:"BANNER",position:"BOTTOM_CENTER",margin:0,isTesting:o}):await r.resumeBanner(),T.state="shown"):(await r.hideBanner(),T.state="hidden")}catch{M==="shown"&&(T.state="none")}T.busy=!1;const C=T.want&&!u?"shown":"hidden";C!==T.state&&!(C==="hidden"&&T.state==="none")&&A()}function P(){return r?r.showPrivacyOptionsForm().catch(()=>{}):Promise.resolve()}const S=r?y():Promise.resolve();return{get available(){return!!r},get canReward(){return!!r&&c("rewarded")},get showing(){return u},get privacyOptionsRequired(){return d},initDone:S,showInterstitial:x,showRewarded:_,setBanner:E,showPrivacyOptions:P}}const Y=n=>document.getElementById(n),zr=5,Od=1,u1="https://techgymjp.github.io/kiyomizu/",Ru=()=>[Ot("hashtag"),"techgym"];var Ls,Ou;const Lc=!!((Ou=(Ls=window.Capacitor)==null?void 0:Ls.isNativePlatform)!=null&&Ou.call(Ls)),rc=n=>{var t;return Lc?((t=window.Capacitor.Plugins)==null?void 0:t[n])??null:null};Lc&&document.body.classList.add("app");const kd=3,d1=2.5,Cu=6,Ae={quality:localStorage.getItem("kiyomizu-quality2")==="high"?"high":"low",muted:localStorage.getItem("kiyomizu-muted")==="1",era:localStorage.getItem("kiyomizu-era")==="showa"?"showa":"now"};sy();Y("opt-lang").innerHTML=iy.map(([n,t])=>`<option value="${n}">${t}</option>`).join("");Y("opt-lang").value=Xi;Y("opt-lang").addEventListener("change",n=>{localStorage.setItem("kiyomizu-lang",n.target.value),location.reload()});Y("opt-era").value=Ae.era;Y("opt-era").addEventListener("change",n=>so(n.target.value));Ae.era==="showa"&&document.body.classList.add("showa");Y("opt-quality").value=Ae.quality;Y("opt-mute").checked=Ae.muted;Y("opt-quality").addEventListener("change",n=>{localStorage.setItem("kiyomizu-quality2",n.target.value),location.reload()});Y("opt-mute").addEventListener("change",n=>{Ae.muted=n.target.checked,localStorage.setItem("kiyomizu-muted",Ae.muted?"1":"0"),kt.setMuted(Ae.muted)});const zd=Y("view"),on=matchMedia("(pointer: coarse)").matches,ge=new Kv({canvas:zd,antialias:!on,logarithmicDepthBuffer:!on});ge.debug.checkShaderErrors=!1;ge.setPixelRatio(Math.min(devicePixelRatio,Ae.quality==="high"?2:on?.75:1.25));ge.setSize(innerWidth,innerHeight);ge.outputColorSpace=Fe;ge.toneMapping=Vu;ge.toneMappingExposure=1;ge.autoClear=!1;const Lr=Ae.quality==="high";ge.shadowMap.enabled=Lr;ge.shadowMap.type=Hu;ge.shadowMap.autoUpdate=!1;const be=new ld;be.fog=new Sc(new Dt(11130101),6e3,32e3);const ke=new fn(65,innerWidth/innerHeight,on?.5:.1,6e4),$i=new fn(55,16/10,.5,3500),Dc=new Ei(320,200),Bd=new ld,f1=new Rc(-.5,.5,.5,-.5,0,1);Bd.add(new vt(new Ji(1,1),new $a({map:Dc.texture,depthTest:!1,depthWrite:!1})));const Ic=new L().setFromSphericalCoords(1,Xe.degToRad(50),Xe.degToRad(320)),sc=vy(Ic);be.add(sc);be.add(new sm(14216447,9073488,1.9));const Un=new cm(16773336,2.6);Un.position.copy(Ic).multiplyScalar(1e3);be.add(Un);be.add(Un.target);if(Lr){Un.castShadow=!0,Un.shadow.mapSize.set(2048,2048);const n=Un.shadow.camera;n.left=n.bottom=-260,n.right=n.top=260,n.near=10,n.far=3e3,Un.shadow.bias=-4e-4,Un.shadow.normalBias=.6}function p1(n){const t=Math.round(n.x/4)*4,e=Math.round(n.y/4)*4,i=Math.round(n.z/4)*4;Un.target.position.set(t,e,i),Un.position.set(t,e,i).addScaledVector(Ic,1500)}let _i=null;function Gd(){const n=Y("wipe").getBoundingClientRect();if(_i=n.width?{x:n.left+5,y:n.top+5,w:n.width-10,h:n.height-10}:null,_i){$i.aspect=_i.w/_i.h,$i.updateProjectionMatrix();const t=on?.5:.75;Dc.setSize(Math.round(_i.w*t),Math.round(_i.h*t))}}addEventListener("resize",()=>{ke.aspect=innerWidth/innerHeight,ke.updateProjectionMatrix(),ge.setSize(innerWidth,innerHeight),Gd()});const Pe=new hx(be,{era:Ae.era,mobile:on}),lt=new Gx;be.add(lt.object);const kt=new _y;kt.era=Ae.era;kt.setMuted(Ae.muted);const Pn=h1(kt),Uc=new wy(be),Bn=new o1(be);let We=null,kn=null,pr=null,Ki=null,Wa=null;const Hd=on?30:60,Vd=on?900:1600,rn=new L(Pr.x,Fd.floor+1.3,Pr.z),oc=new L,Me={};function Wd(){const n=!kt.ctx;kt.init(),n&&(Lt==="title"||Lt==="loading")&&kt.playSong("title")}addEventListener("pointerdown",Wd);addEventListener("keydown",Wd);document.addEventListener("click",n=>{n.target.closest("button")&&kt.click()});const ro=new Set,Qn={x:0,y:0,jet:!1};addEventListener("keydown",n=>{n.target.tagName!=="INPUT"&&(ro.add(n.code),["Space","ArrowUp","ArrowDown","ArrowLeft","ArrowRight"].includes(n.code)&&n.preventDefault(),n.code==="KeyC"&&Xd(),n.code==="KeyT"&&so(Ae.era==="showa"?"now":"showa"),n.code==="KeyM"&&(Ae.muted=!Ae.muted,Y("opt-mute").checked=Ae.muted,kt.setMuted(Ae.muted)),(n.code==="KeyP"||n.code==="Escape")&&Xa(),n.code==="Space"&&Lt==="ready"&&Ys())});addEventListener("keyup",n=>ro.delete(n.code));addEventListener("blur",()=>ro.clear());function m1(){const n=(...i)=>i.some(a=>ro.has(a)),t=(n("ArrowUp","KeyW")?1:0)-(n("ArrowDown","KeyS")?1:0)-Qn.y,e=(n("ArrowRight","KeyD")?1:0)-(n("ArrowLeft","KeyA")?1:0)+Qn.x;return{pitch:Xe.clamp(t,-1,1),roll:Xe.clamp(e,-1,1),jet:n("Space","ShiftLeft","ShiftRight")||Qn.jet}}const lc=matchMedia("(pointer: coarse)").matches||"ontouchstart"in window;(function(){const t=Y("stick"),e=Y("stick-knob");let i=null;const a=l=>{const c=t.getBoundingClientRect(),h=c.left+c.width/2,u=c.top+c.height/2;let d=(l.clientX-h)/(c.width/2),p=(l.clientY-u)/(c.height/2);const g=Math.hypot(d,p);g>1&&(d/=g,p/=g),Qn.x=d,Qn.y=p,e.style.transform=`translate(${d*40}px, ${p*40}px)`};t.addEventListener("pointerdown",l=>{i=l.pointerId,t.setPointerCapture(i),a(l)}),t.addEventListener("pointermove",l=>{l.pointerId===i&&a(l)});const r=l=>{l.pointerId===i&&(i=null,Qn.x=Qn.y=0,e.style.transform="")};t.addEventListener("pointerup",r),t.addEventListener("pointercancel",r);const s=Y("touch-jet");s.addEventListener("pointerdown",l=>{l.preventDefault(),Lt==="ready"&&Ys(),Qn.jet=!0});const o=()=>{Qn.jet=!1};s.addEventListener("pointerup",o),s.addEventListener("pointercancel",o),s.addEventListener("pointerleave",o),Y("touch-cam").addEventListener("pointerdown",l=>{l.preventDefault(),Xd()}),Y("touch-era").addEventListener("pointerdown",l=>{l.preventDefault(),so(Ae.era==="showa"?"now":"showa")}),Y("touch-pause").addEventListener("pointerdown",l=>{l.preventDefault(),Lt==="flying"&&Xa()}),zd.addEventListener("pointerdown",()=>{Lt==="ready"&&Ys()})})();let Dr="chase";const Cs=new L,Pu=new L(0,1,0),el=new L,nl=new L,Ea=new L,il=new L(0,1,0);let Ir=!1;function Xd(){Dr=Dr==="pilot"?"chase":"pilot",Ir=!1}function Lu(n){lt.object.getObjectByName("pilotHead").visible=n,lt.object.getObjectByName("pilotBody").visible=n,lt.object.traverse(t=>{t.name==="centerPole"&&(t.visible=n)})}function Du(n,t){Ha(n,Me);const e=Pe.heightAt(Me.lat,Me.lon);Me.height<e+t&&(n.y+=e+t-Me.height)}function al(n){const t=lt.forward(oc);if(Dr==="pilot")lt.object.updateMatrixWorld(),ke.position.set(0,.1,-.2).applyMatrix4(lt.object.matrixWorld),ke.quaternion.copy(lt.object.quaternion),ke.rotateX(-.12);else{const a=7.5+lt.speed*.06,r=lt.position.clone().addScaledVector(t,-a);r.y+=2.2-Math.sin(lt.gamma)*3,Ir||(Cs.copy(r),Ir=!0),Cs.lerp(r,Math.min(1,n*5)),Du(Cs,2),ke.position.copy(Cs),el.set(0,1,0).applyQuaternion(lt.object.quaternion).lerp(il,.55).normalize(),Pu.lerp(el,Math.min(1,n*4)),ke.up.copy(Pu),nl.copy(lt.position).addScaledVector(t,6),nl.y+=.8,ke.lookAt(nl)}const e=el.crossVectors(t,il).normalize(),i=lt.position.clone().addScaledVector(t,6.5).addScaledVector(e,2.2);i.y+=.4,Ea.lerp(i,Math.min(1,n*8)),Ea.distanceTo(i)>30&&Ea.copy(i),Du(Ea,1),$i.position.copy(Ea),$i.up.copy(il),$i.lookAt(lt.position.x,lt.position.y+.6,lt.position.z)}let Lt="loading",pt=null,Iu=0;function qd(){return{distance:0,time:0,checkpoints:[],grace:1.2,wasJetting:!1,inThermal:!1,oniDist:1/0,oniChase:1/0,chasers:0,alarm:!1,alarmTimer:0,clear:!1,continues:0,trail:[],trailTimer:0}}function g1(){lt.reset(rn,Pr.heading*Xe.DEG2RAD),lt.gamma=0,lt.speed=0,lt.jetFuel=Od*zr,lt.syncObject(),kn.reset(),Bn.reset(),pt=qd(),Yd()}function Nc(){kt.init(),Br(),Y("hud").classList.remove("hidden"),Gd(),lc&&Y("touch").classList.remove("hidden"),g1(),Lt="ready",Dr="chase",Ir=!1,Ea.copy(lt.position),kt.playSong("start"),Hn(Ot("start"),2.6),Y("hint").textContent=Ot(lc?"hintTouch":"hintKey")}function Ys(){Lt==="ready"&&(kt.init(),lt.reset(rn,Pr.heading*Xe.DEG2RAD),lt.jetFuel=Od*zr,Lt="flying",Y("hint").textContent="",kt.jump(),kt.playSong("flight"),Hn(Ot("jump"),2))}function Fc(n,t,e=!1){Lt="over",pt.clear=e,kt.stopSong(.1),e?kt.turboGet():kt.crash(),Y("touch").classList.add("hidden"),Hn(n,1.4);const i=!e&&Pn.canReward&&pt.continues<kd;setTimeout(()=>{Lt==="over"&&(i?_1(n,t):$d(n,t))},(i?d1:1.5)*1e3)}function $d(n,t){const e=pt.clear,i=pt.distance/1e3;Y("result-title").textContent=n,Y("result-reason").textContent=t,Y("result-cp").textContent=`${pt.checkpoints.length}`,Y("result-dist").textContent=`${i.toFixed(2)} km`,Y("result-time").textContent=jd(pt.time),Y("result-spots").textContent=(pt.checkpoints.length?Ot("visited",pt.checkpoints):Ot("noBalloons"))+(pt.continues?Ot("continued",pt.continues):"");const a=b1(pt.checkpoints.length,pt.distance),r=e||a<=10&&(pt.checkpoints.length>0||pt.distance>50);Y("result-title").classList.toggle("clear",e),Y("rank-banner").classList.toggle("hidden",!r),Y("rank-no").textContent=a,Y("result-name").value=localStorage.getItem("kiyomizu-name")||"",Y("btn-save").disabled=!1,Y("btn-save").textContent=Ot("save"),Gn("result"),r?(kt.playSong("ranking"),x1()):kt.playSong("gameover")}const Ve={active:!1,busy:!1,t:0,timer:0,title:"",reason:""};function _1(n,t){Object.assign(Ve,{active:!0,busy:!1,t:Cu,title:n,reason:t}),Y("btn-cont-watch").disabled=!1,Y("btn-cont-watch").textContent=Ot("contWatch"),Y("cont-note").textContent=Ot("contNote",kd-pt.continues),Y("btn-cont-skip").textContent=Ot("contSkip",Cu),Gn("continue"),clearInterval(Ve.timer),Ve.timer=setInterval(()=>{!Ve.active||Ve.busy||(Ve.t-=.25,Y("btn-cont-skip").textContent=Ot("contSkip",Math.max(0,Math.ceil(Ve.t))),Ve.t<=0&&Ua(!0))},250)}function Ua(n){Ve.active&&(Ve.active=!1,clearInterval(Ve.timer),n&&Lt==="over"&&$d(Ve.title,Ve.reason))}Y("btn-cont-skip").addEventListener("click",()=>Ua(!0));Y("btn-cont-watch").addEventListener("click",async()=>{if(!Ve.active||Ve.busy)return;Ve.busy=!0,Y("btn-cont-watch").disabled=!0,Y("btn-cont-watch").textContent=Ot("contLoading");const n=await Pn.showRewarded();if(Ve.active){if(n==="unavailable"){Y("cont-note").textContent=Ot("contFail"),setTimeout(()=>Ua(!0),2e3);return}if(n!=="rewarded"){Ua(!0);return}Ua(!1),v1()}});function v1(){const n=pt.trail[Math.max(0,pt.trail.length-8)]??{pos:rn.clone().setY(rn.y+60),yaw:Pr.heading*Xe.DEG2RAD},t=n.pos.clone();t.y=Math.max(t.y+30,Pe.heightAtWorld(t.x,t.z)+80);const e=lt.jetFuel;lt.reset(t,n.yaw),lt.gamma=0,lt.speed=16,lt.jetFuel=e,lt.addJet(zr),lt.syncObject(),Bn.scatter(lt),pt.continues++,pt.trail=[],pt.grace=2,pt.alarm=!1,pt.alarmTimer=0,Lt="flying",Br(),lc&&Y("touch").classList.remove("hidden"),Ir=!1,kt.jump(),kt.turboGet(),kt.playSong("flight"),Hn(Ot("contGo"),2.4)}function Kd(n,t,e){for(const i of Uc.show(ke,n,t,e))kt.firework(i)}function x1(){Kd(8,!0,.35)}function Xa(){Lt==="flying"?(Lt="paused",Gn("pause"),kt.update(0,{})):Lt==="paused"&&(Lt="flying",Br())}let vr=!1;async function Ai(n){vr||(Pn.available&&(vr=!0,Br(),await Pn.showInterstitial(3e3),vr=!1),n())}function y1(){const n=t=>!Y(t).classList.contains("hidden");Pn.setBanner(!vr&&(n("title")||n("howto")||n("pause")||n("result")))}function Gn(n){Br(),Y(n).classList.remove("hidden")}function Br(){document.querySelectorAll(".screen").forEach(n=>n.classList.add("hidden"))}let Uu=0;function Hn(n,t=2.2){const e=Y("message");e.textContent=n,e.classList.remove("show"),e.offsetWidth,e.classList.add("show"),clearTimeout(Uu),Uu=setTimeout(()=>e.classList.remove("show"),t*1e3)}Y("btn-start").addEventListener("click",()=>Ai(Nc));Y("btn-retry").addEventListener("click",()=>Ai(Nc));Y("btn-resume").addEventListener("click",()=>{Lt==="paused"&&Ai(Xa)});Y("btn-pause-title").addEventListener("click",()=>{Lt==="paused"&&Ai(Oc)});Y("btn-howto").addEventListener("click",()=>Gn("howto"));Y("btn-ranking").addEventListener("click",()=>{w1(),Gn("ranking")});Y("btn-to-title").addEventListener("click",()=>Ai(Oc));Y("btn-howto-ok").addEventListener("click",()=>Ai(()=>Gn("title")));Y("btn-ranking-close").addEventListener("click",()=>Gn("title"));Y("btn-save").addEventListener("click",()=>{const n=Y("result-name").value.trim()||Ot("anonymous");localStorage.setItem("kiyomizu-name",n),S1({name:n,cp:pt.checkpoints.length,dist:pt.distance,date:Date.now()}),Y("btn-save").disabled=!0,Y("btn-save").textContent=Ot("saved"),kt.turboGet()});Y("btn-share").addEventListener("click",async()=>{const n=Ot("share",(pt.distance/1e3).toFixed(2),pt.checkpoints.length)+(pt.continues?Ot("continued",pt.continues):""),t=u1,e=rc("Share");if(e){try{await e.share({title:document.title,text:`${n} ${Ru().map(i=>`#${i}`).join(" ")}`,url:t,dialogTitle:Ot("shareDialog")})}catch{}return}open(`https://twitter.com/intent/tweet?text=${encodeURIComponent(n)}&url=${encodeURIComponent(t)}&hashtags=${encodeURIComponent(Ru().join(","))}`,"_blank")});document.addEventListener("visibilitychange",()=>{document.hidden?(Lt==="flying"&&Xa(),kt.suspend()):Pn.showing||kt.resume()});var ku;(ku=rc("App"))==null||ku.addListener("backButton",()=>{if(vr||Pn.showing)return;const n=t=>!Y(t).classList.contains("hidden");Lt==="flying"?Xa():Lt==="paused"?Ai(Xa):Ve.active?Ua(!0):n("howto")?Ai(()=>Gn("title")):n("ranking")?Gn("title"):Lt==="ready"?Oc():(Lt!=="over"||n("result"))&&rc("App").exitApp()});var zu,Bu;if(Lc){Y("legal").classList.remove("hidden"),window.APP_VERSION&&window.APP_VERSION!=="dev"&&(Y("build-info").textContent=window.APP_VERSION),Xi!=="ja"&&(Y("privacy-link").href="https://techgym.jp/privacy-policy-en/"),Pn.initDone.then(()=>{Pn.privacyOptionsRequired&&Y("ad-privacy").classList.remove("hidden")}),Y("ad-privacy").addEventListener("click",t=>{t.preventDefault(),Pn.showPrivacyOptions()});const n=[...Ot("howtoApp"),["⏸",Ot(((Bu=(zu=window.Capacitor).getPlatform)==null?void 0:Bu.call(zu))==="android"?"howtoPauseAndroid":"howtoPause")]];Y("howto-list").innerHTML=n.map(([t,e])=>`<li><span class="key">${t}</span><span>${e}</span></li>`).join(""),Y("btn-resume").textContent=Ot("resumeApp")}function Oc(){Lt="title",Y("hud").classList.add("hidden"),Y("touch").classList.add("hidden"),Gn("title"),kt.playSong("title")}function kc(){try{return JSON.parse(localStorage.getItem("kiyomizu-ranking")||"[]")}catch{return[]}}function M1(n){return n.sort((t,e)=>e.cp-t.cp||e.dist-t.dist)}function b1(n,t){return kc().filter(e=>e.cp>n||e.cp===n&&e.dist>t).length+1}function S1(n){const t=M1([...kc(),n]).slice(0,10);try{localStorage.setItem("kiyomizu-ranking",JSON.stringify(t))}catch{}}function w1(){const n=Y("ranking-body"),t=kc();if(n.innerHTML="",!t.length){n.innerHTML=`<tr><td colspan="5">${Ot("noRecords")}</td></tr>`;return}t.forEach((e,i)=>{const a=document.createElement("tr"),r=new Date(e.date);[["🥇","🥈","🥉"][i]??`${i+1}`,e.name,`${e.cp}`,`${(e.dist/1e3).toFixed(2)} km`,`${r.getMonth()+1}/${r.getDate()}`].forEach((s,o)=>{const l=document.createElement("td");l.textContent=s,(o===2||o===3)&&(l.className="num"),a.appendChild(l)}),n.appendChild(a)})}function jd(n){const t=Math.floor(n/60),e=Math.floor(n%60);return`${t}:${String(e).padStart(2,"0")}`}let cc=999;function Yd(){Ha(lt.position,Me);const n=Pe.heightAt(Me.lat,Me.lon);cc=Me.height-n,Y("hud-agl").textContent=Math.max(0,cc).toFixed(0),Y("hud-alt").textContent=Me.height.toFixed(0),Y("hud-speed").textContent=(lt.speed*3.6).toFixed(0);const t=lt.velocity.y,e=Y("hud-vario");e.textContent=`${t>=0?"+":""}${t.toFixed(1)}`,e.className=`v ${t>.3?"up":t<-2?"down":""}`,Y("hud-cp").textContent=`${pt.checkpoints.length}`,Y("hud-cp-total").textContent=`/ ${qi.length}`,Y("hud-dist").textContent=(pt.distance/1e3).toFixed(2),Y("hud-time").textContent=jd(pt.time),Y("turbo-count").textContent=`×${Math.ceil(lt.jetFuel/zr-1e-6)}`,Y("turbo-fill").style.width=`${lt.jetFuel/ac*100}%`,Y("turbo-fill").style.backgroundSize=`${ac/Math.max(lt.jetFuel,.01)*100}% 100%`,Y("turbo").classList.toggle("active",lt.jetting),Y("stall").classList.toggle("hidden",!(lt.stalled&&Lt==="flying"));const i=pt.oniDist;Y("oni").classList.toggle("hidden",!Number.isFinite(i)),Number.isFinite(i)&&(Y("oni-dist").textContent=(i>=1e3?`${(i/1e3).toFixed(1)}km`:`${i.toFixed(0)}m`)+(pt.chasers?Ot("chasing",pt.chasers):""),Y("oni").classList.toggle("danger",pt.chasers>0));const a=pt.oniChase;Y("danger").style.opacity=Number.isFinite(a)&&Lt==="flying"?Math.max(0,Math.min(1,(220-a)/170)):0;const r=kn.nearest(lt.position);if(r){const s=r.item.group.position,o=Math.atan2(s.x-lt.position.x,-(s.z-lt.position.z)),l=Xe.radToDeg(o-lt.yaw)-90,c=s.y-lt.position.y;Y("target-arrow").style.transform=`rotate(${l}deg)`,Y("target-name").textContent=`🎈 ${js(r.item.spot)}`,Y("target-info").textContent=`${r.distance>=1e3?`${(r.distance/1e3).toFixed(2)}km`:`${r.distance.toFixed(0)}m`}  ${c>=0?"↑":"↓"}${Math.abs(c).toFixed(0)}m`}}const Vi=13,Aa=document.createElement("canvas");let hc={x:0,y:0};async function T1(){const n=Pe.bounds(),t=Math.floor(Xs(n.west,Vi)),e=Math.floor(Xs(n.east,Vi)-1e-9),i=Math.floor(qs(n.north,Vi)),a=Math.floor(qs(n.south,Vi)-1e-9);hc={x:t*256,y:i*256},Aa.width=(e-t+1)*256,Aa.height=(a-i+1)*256;const r=Aa.getContext("2d");r.fillStyle="#e8e4d8",r.fillRect(0,0,Aa.width,Aa.height);const s=[];for(let o=t;o<=e;o++)for(let l=i;l<=a;l++)s.push(tc(`https://cyberjapandata.gsi.go.jp/xyz/pale/${Vi}/${o}/${l}.png`,()=>1e9).then(c=>r.drawImage(c,(o-t)*256,(l-i)*256)).catch(()=>{}));await Promise.all(s)}function E1(){const n=Y("minimap"),t=n.getContext("2d"),e=n.width/220;t.setTransform(1,0,0,1,0,0),t.clearRect(0,0,n.width,n.height),t.setTransform(e,0,0,e,0,0);const i=220,a=(l,c)=>({x:Xs(c,Vi)*256-hc.x,y:qs(l,Vi)*256-hc.y});Ha(lt.position,Me);const r=a(Me.lat,Me.lon);t.save(),t.translate(i/2,i/2),t.rotate(-lt.yaw);const s=on?1.15:.6,o=.6/s;t.scale(s,s),t.translate(-r.x,-r.y),t.drawImage(Aa,0,0);for(const l of kn.items){const c=a(l.spot.lat,l.spot.lon);t.beginPath(),t.arc(c.x,c.y,(l.popped?5:9)*o,0,Math.PI*2),t.fillStyle=l.popped?"rgba(140,140,140,0.7)":"#ff4b5c",t.fill(),t.lineWidth=3*o,t.strokeStyle="#fff",t.stroke()}t.font=`${Math.round(28*o)}px sans-serif`,t.textAlign="center",t.textBaseline="middle";for(const l of Bn.list){Ha(l.pos,Me);const c=a(Me.lat,Me.lon);t.save(),t.translate(c.x,c.y),t.rotate(lt.yaw),l.state==="chase"&&(t.beginPath(),t.arc(0,0,20*o,0,Math.PI*2),t.fillStyle="rgba(255,40,40,0.55)",t.fill()),t.fillText("👹",0,0),t.restore()}t.restore(),t.save(),t.translate(i/2,i/2),t.beginPath(),t.moveTo(0,-14),t.lineTo(10,10),t.lineTo(0,5),t.lineTo(-10,10),t.closePath(),t.fillStyle="#2f80ed",t.fill(),t.strokeStyle="#fff",t.lineWidth=3,t.stroke(),t.restore(),t.save(),t.translate(i/2,i/2),t.rotate(-lt.yaw),t.fillStyle="#ff4b5c",t.font='900 20px "M PLUS Rounded 1c", sans-serif',t.textAlign="center",t.fillText("N",0,-i/2+26),t.restore()}function so(n){if(n===Ae.era)return;Ae.era=n,localStorage.setItem("kiyomizu-era",n),Y("opt-era").value=n;const t=n==="showa";if(kt.setEra(n),!We||!Ki){document.body.classList.toggle("showa",t),Pe.setEra(n),We==null||We.setEra(n);return}const e=Y("timeslip");e.classList.remove("on"),e.offsetWidth,e.classList.add("on"),kt.timeslip(),setTimeout(()=>{document.body.classList.toggle("showa",t),Pe.setEra(n),We.setEra(n),Wa.setVisible(t),Ki.dispose(),Ki=new Nd(be,qi,Pe,We,{perSpot:Hd,era:n,activeDist:Vd})},350),(Lt==="flying"||Lt==="ready")&&Hn(Ot(t?"toShowa":"toNow"),1.8)}function A1(n){Ha(lt.position,Me);const t=Pe.heightAt(Me.lat,Me.lon);if(Me.height<=t+.8)return{title:Ot("landed")[0],reason:Ot("landed")[1]};if(pt.grace>0||!We)return null;const e=Math.max(1,Math.ceil(n.distanceTo(lt.position)/1.5));for(let a=1;a<=e;a++)if(oc.lerpVectors(n,lt.position,a/e),We.hit(oc))return lt.velocity.y<0&&Math.abs(lt.velocity.y)>Math.hypot(lt.velocity.x,lt.velocity.z)*.15?{title:Ot("roof")[0],reason:Ot("roof")[1]}:{title:Ot("crash")[0],reason:Ot("crash")[1]};const i=Pe.bounds();return Me.lat>i.north||Me.lat<i.south||Me.lon<i.west||Me.lon>i.east?{title:Ot("outside")[0],reason:Ot("outside")[1]}:null}function R1(n){if(pt.checkpoints.push(js(n.spot)),lt.addJet(zr),kt.pop(),kt.turboGet(),Kd(5,!1,.3),kt.cheer(),pt.checkpoints.length>=qi.length){Fc(...Ot("clear"),!0);return}const t=kn.items.filter(i=>!i.popped).map(i=>i.base),e=Bn.addForCheckpoint(pt.checkpoints.length,lt,t);e&&setTimeout(()=>kt.oniLaugh(),900),Hn(Ot("checkpoint",js(n.spot))+(e?Ot("moreOni",Bn.list.length):""),2.6)}let rl=0;const C1=Y("danger");function Nu(n,t){const e=Bn.update(n,lt,t);if(!t)return;e.spawned&&Hn(Ot("spawned",e.spawned.length),2.6),e.found.length&&(kt.oniLaugh(),Hn(e.found.length>1?Ot("foundMany",e.found.length):Ot("found"),1.8)),pt.oniDist=e.nearest,pt.oniChase=e.nearestChase,pt.chasers=Bn.list.filter(a=>a.state==="chase").length;const i=pt.chasers>0;i!==pt.alarm&&(pt.alarm=i,pt.alarmTimer=0,i?kt.stopSong(.3):e.caught||kt.playSong("flight")),i&&(pt.alarmTimer-=n,pt.alarmTimer<=0&&(kt.alarm(),pt.alarmTimer=1.5)),rl-=n,e.nearestChase<180&&rl<=0&&(kt.heartbeat(),rl=.35+e.nearestChase/180*.8),e.caught&&Fc(...Ot("caught"))}let Fu=performance.now(),sl=0,ol=0;const Ps=new L;let ks=0;const Bi={cam:null},uc={};let dc=0;function Zn(n){const t=performance.now();uc[n]=(uc[n]??0)*.95+(t-dc)*.05,dc=t}function Zd(n){requestAnimationFrame(Zd),ks++,dc=performance.now();const t=Math.min(.05,(n-Fu)/1e3);Fu=n;const e=n/1e3;let i=0;if(Bi.cam)ke.position.copy(Bi.cam.pos),ke.up.set(0,1,0),ke.lookAt(Bi.cam.look);else if(Lt==="loading"||Lt==="title"){Iu+=t;const s=Iu*.06+2.2;ke.position.set(rn.x+Math.sin(s)*160,rn.y+45,rn.z+Math.cos(s)*160),ke.up.set(0,1,0),ke.lookAt(rn.x,rn.y-10,rn.z)}else if(Lt==="ready")al(t);else if(Lt==="flying"){const s=m1();Ps.copy(lt.position);const o=pr?pr.liftAt(lt.position):0,l=lt.jetFuel>0;lt.update(t,s,o),pt.time+=t,pt.grace-=t,pt.distance+=Math.hypot(lt.position.x-Ps.x,lt.position.z-Ps.z),pt.trailTimer-=t,pt.trailTimer<=0&&(pt.trailTimer=.5,pt.trail.push({pos:lt.position.clone(),yaw:lt.yaw}),pt.trail.length>10&&pt.trail.shift()),i=lt.velocity.y,lt.jetting&&!pt.wasJetting&&kt.jetStart(),s.jet&&l&&lt.jetFuel<=0&&(kt.jetEmpty(),Hn(Ot("noTurbo"),1.2)),pt.wasJetting=lt.jetting;const c=o>.8;c&&!pt.inThermal&&(kt.thermalEnter(),Hn(Ot("thermal"),1.2)),pt.inThermal=c;for(const u of kn.update(t,e,lt.position))R1(u);Nu(t,!0);const h=Lt==="flying"&&A1(Ps);h&&Fc(h.title,h.reason),al(t)}else Lt==="over"&&al(t);Zn("sim"),Lt!=="flying"&&kn&&kn.update(t,e,new L(1e9,0,0)),Lt!=="flying"&&Nu(t,!1),C1.classList.toggle("alarm",Lt==="flying"&&!!(pt!=null&&pt.alarm)),y1(),Zn("oni"),pr&&pr.update(e),Uc.update(t),Zn("fx");const a=Bi.cam?Bi.cam.pos:Lt==="title"||Lt==="loading"?rn:lt.position;if(Ki&&Ki.update(t,e,a)&&Lt==="flying"&&kt.cheer(),Wa&&Wa.update(t,e),Zn("people"),kt.update(t,{speed:lt.speed,jetting:lt.jetting,active:Lt==="flying",vario:i,agl:cc,stalled:lt.stalled}),ol-=t,ol<=0&&(ol=.5,Pe.update(a)),Zn("terrain"),We&&We.update(a),Zn("buildings"),Lr&&p1(a),kn&&(Lt==="flying"||Lt==="ready")&&(sl-=t,sl<=0&&(sl=.1,Yd(),E1())),Zn("hud"),sc.position.copy(ke.position),ge.shadowMap.needsUpdate=Lr&&ks%2===0,ge.setScissorTest(!1),ge.setViewport(0,0,innerWidth,innerHeight),ge.clear(),Lu(Dr!=="pilot"||Lt==="title"),ge.render(be,ke),Zn("render"),(Lt==="ready"||Lt==="flying"||Lt==="over")&&_i&&!Bi.cam){ks%(on?3:2)===1&&(Lu(!0),sc.position.copy($i.position),ge.shadowMap.needsUpdate=!1,ge.setRenderTarget(Dc),ge.clear(),ge.render(be,$i),ge.setRenderTarget(null));const{x:s,y:o,w:l,h:c}=_i;ge.setViewport(s,innerHeight-o-c,l,c),ge.render(Bd,f1)}Zn("wipe")}async function P1(){requestAnimationFrame(Zd),We=new Nx(be,"./buildings/",{near:Lr?1100:on?400:700,far:on?1900:3800,era:Ae.era,lite:on}),await We.init(),await Pe.init(t=>{Y("load-fill").style.width=`${(t*85).toFixed(0)}%`}),qy(be,(t,e)=>Pe.heightAtWorld(t,e));const n=Ty.map(t=>{const e=Te(t.lat,t.lon,0);return{...t,x:e.x,z:e.z,y:Pe.heightAtWorld(e.x,e.z)}});We.setLandmarks(n.filter(t=>!t.standalone),(t,e)=>Pe.heightAtWorld(t,e)),We.addStandalone(n.filter(t=>t.standalone)),c1(be,(t,e)=>Pe.heightAtWorld(t,e)),kn=new hy(be,qi,Pe,{lite:on}),pr=new uy(be,dy,Pe),Ki=new Nd(be,qi,Pe,We,{perSpot:Hd,era:Ae.era,activeDist:Vd}),Wa=new Wy(be,(t,e)=>Pe.heightAtWorld(t,e)),Wa.setVisible(Ae.era==="showa"),Bn.setWorld(qi.map(t=>{const e=Te(t.lat,t.lon,0);return e.y=Pe.heightAtWorld(e.x,e.z),e}),(t,e)=>Pe.heightAtWorld(t,e)),pt=qd(),await T1(),Y("load-text").textContent=Ot("loadingTown");for(let t=0;t<300&&We.readyAround(rn,1500)<1;t++)Y("load-fill").style.width=`${(85+We.readyAround(rn,1500)*15).toFixed(0)}%`,await new Promise(e=>setTimeout(e,100));await L1(),Y("loading").classList.add("hidden"),Y("title-buttons").classList.remove("hidden"),Lt="title",kt.ctx&&kt.playSong("title")}async function L1(){const n=Bn.warmupObjects();n.position.copy(rn),be.add(n);const t=()=>{const e=[],i=[],a=[];return be.traverse(r=>{r.visible||(e.push(r),r.visible=!0),r.frustumCulled&&(i.push(r),r.frustumCulled=!1),r.isInstancedMesh&&r.count===0&&(a.push(r),r.count=1)}),()=>{for(const r of a)r.count=0;for(const r of i)r.frustumCulled=!0;for(const r of e)r.visible=!1}};try{let e=t();const i=ge.compileAsync(be,ke);e(),await i,e=t(),ge.render(be,ke),e()}catch(e){console.warn("warmup",e)}be.remove(n)}P1().catch(n=>{console.error(n),Y("load-text").textContent=Ot("loadFailed",n.message)});window.__kiyomizu={debug:Bi,geoToWorld:Te,glider:lt,ads:Pn,terrain:Pe,camera:ke,startGame:Nc,jump:Ys,get state(){return Lt},get flight(){return pt},get frames(){return ks},buildings:()=>We,balloons:()=>kn,fireworks:Uc,sound:kt,oni:Bn,Vector3:L,prof:uc,renderer:ge,people:()=>Ki,showa:()=>Wa,setEra:so};

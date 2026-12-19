(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const i of document.querySelectorAll('link[rel="modulepreload"]'))n(i);new MutationObserver(i=>{for(const r of i)if(r.type==="childList")for(const a of r.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&n(a)}).observe(document,{childList:!0,subtree:!0});function e(i){const r={};return i.integrity&&(r.integrity=i.integrity),i.referrerPolicy&&(r.referrerPolicy=i.referrerPolicy),i.crossOrigin==="use-credentials"?r.credentials="include":i.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function n(i){if(i.ep)return;i.ep=!0;const r=e(i);fetch(i.href,r)}})();/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Wa="172",Lc=0,vo=1,Dc=2,Cl=1,Pl=2,Sn=3,Pn=0,Pe=1,Ue=2,bn=0,Di=1,Ne=2,xo=3,Mo=4,Ic=5,ti=100,Uc=101,Nc=102,Fc=103,Oc=104,Bc=200,zc=201,kc=202,Hc=203,ea=204,na=205,Gc=206,Vc=207,Wc=208,Xc=209,qc=210,Yc=211,$c=212,Kc=213,Zc=214,ia=0,sa=1,ra=2,Fi=3,aa=4,oa=5,la=6,ca=7,Ll=0,jc=1,Jc=2,Hn=0,Dl=1,Il=2,Ul=3,Xa=4,Qc=5,Nl=6,Fl=7,Ol=300,Oi=301,Bi=302,ha=303,ua=304,cr=306,fs=1e3,ni=1001,da=1002,$e=1003,th=1004,ys=1005,hn=1006,gr=1007,Bn=1008,Ln=1009,Bl=1010,zl=1011,ps=1012,qa=1013,ri=1014,fn=1015,Tn=1016,Ya=1017,$a=1018,zi=1020,kl=35902,Hl=1021,Gl=1022,en=1023,Vl=1024,Wl=1025,Ii=1026,ki=1027,Ka=1028,Za=1029,Xl=1030,ja=1031,Ja=1033,js=33776,Js=33777,Qs=33778,tr=33779,fa=35840,pa=35841,ma=35842,ga=35843,_a=36196,va=37492,xa=37496,Ma=37808,ya=37809,Sa=37810,Ea=37811,wa=37812,ba=37813,Ta=37814,Aa=37815,Ra=37816,Ca=37817,Pa=37818,La=37819,Da=37820,Ia=37821,er=36492,Ua=36494,Na=36495,ql=36283,Fa=36284,Oa=36285,Ba=36286,eh=3200,nh=3201,Yl=0,ih=1,Qe="",ve="srgb",Hi="srgb-linear",sr="linear",te="srgb",hi=7680,yo=519,sh=512,rh=513,ah=514,$l=515,oh=516,lh=517,ch=518,hh=519,za=35044,So="300 es",wn=2e3,rr=2001;class qi{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;const n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;const i=this._listeners[t];if(i!==void 0){const r=i.indexOf(e);r!==-1&&i.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;const n=this._listeners[t.type];if(n!==void 0){t.target=this;const i=n.slice(0);for(let r=0,a=i.length;r<a;r++)i[r].call(this,t);t.target=null}}}const De=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let Eo=1234567;const hs=Math.PI/180,Gi=180/Math.PI;function An(){const s=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(De[s&255]+De[s>>8&255]+De[s>>16&255]+De[s>>24&255]+"-"+De[t&255]+De[t>>8&255]+"-"+De[t>>16&15|64]+De[t>>24&255]+"-"+De[e&63|128]+De[e>>8&255]+"-"+De[e>>16&255]+De[e>>24&255]+De[n&255]+De[n>>8&255]+De[n>>16&255]+De[n>>24&255]).toLowerCase()}function zt(s,t,e){return Math.max(t,Math.min(e,s))}function Qa(s,t){return(s%t+t)%t}function uh(s,t,e,n,i){return n+(s-t)*(i-n)/(e-t)}function dh(s,t,e){return s!==t?(e-s)/(t-s):0}function us(s,t,e){return(1-e)*s+e*t}function fh(s,t,e,n){return us(s,t,1-Math.exp(-e*n))}function ph(s,t=1){return t-Math.abs(Qa(s,t*2)-t)}function mh(s,t,e){return s<=t?0:s>=e?1:(s=(s-t)/(e-t),s*s*(3-2*s))}function gh(s,t,e){return s<=t?0:s>=e?1:(s=(s-t)/(e-t),s*s*s*(s*(s*6-15)+10))}function _h(s,t){return s+Math.floor(Math.random()*(t-s+1))}function vh(s,t){return s+Math.random()*(t-s)}function xh(s){return s*(.5-Math.random())}function Mh(s){s!==void 0&&(Eo=s);let t=Eo+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function yh(s){return s*hs}function Sh(s){return s*Gi}function Eh(s){return(s&s-1)===0&&s!==0}function wh(s){return Math.pow(2,Math.ceil(Math.log(s)/Math.LN2))}function bh(s){return Math.pow(2,Math.floor(Math.log(s)/Math.LN2))}function Th(s,t,e,n,i){const r=Math.cos,a=Math.sin,o=r(e/2),c=a(e/2),l=r((t+n)/2),h=a((t+n)/2),u=r((t-n)/2),d=a((t-n)/2),f=r((n-t)/2),g=a((n-t)/2);switch(i){case"XYX":s.set(o*h,c*u,c*d,o*l);break;case"YZY":s.set(c*d,o*h,c*u,o*l);break;case"ZXZ":s.set(c*u,c*d,o*h,o*l);break;case"XZX":s.set(o*h,c*g,c*f,o*l);break;case"YXY":s.set(c*f,o*h,c*g,o*l);break;case"ZYZ":s.set(c*g,c*f,o*h,o*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function cn(s,t){switch(t.constructor){case Float32Array:return s;case Uint32Array:return s/4294967295;case Uint16Array:return s/65535;case Uint8Array:return s/255;case Int32Array:return Math.max(s/2147483647,-1);case Int16Array:return Math.max(s/32767,-1);case Int8Array:return Math.max(s/127,-1);default:throw new Error("Invalid component type.")}}function ee(s,t){switch(t.constructor){case Float32Array:return s;case Uint32Array:return Math.round(s*4294967295);case Uint16Array:return Math.round(s*65535);case Uint8Array:return Math.round(s*255);case Int32Array:return Math.round(s*2147483647);case Int16Array:return Math.round(s*32767);case Int8Array:return Math.round(s*127);default:throw new Error("Invalid component type.")}}const wo={DEG2RAD:hs,RAD2DEG:Gi,generateUUID:An,clamp:zt,euclideanModulo:Qa,mapLinear:uh,inverseLerp:dh,lerp:us,damp:fh,pingpong:ph,smoothstep:mh,smootherstep:gh,randInt:_h,randFloat:vh,randFloatSpread:xh,seededRandom:Mh,degToRad:yh,radToDeg:Sh,isPowerOfTwo:Eh,ceilPowerOfTwo:wh,floorPowerOfTwo:bh,setQuaternionFromProperEuler:Th,normalize:ee,denormalize:cn};class Mt{constructor(t=0,e=0){Mt.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,n=this.y,i=t.elements;return this.x=i[0]*e+i[3]*n+i[6],this.y=i[1]*e+i[4]*n+i[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=zt(this.x,t.x,e.x),this.y=zt(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=zt(this.x,t,e),this.y=zt(this.y,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(zt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(zt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const n=Math.cos(e),i=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*i+t.x,this.y=r*i+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Ut{constructor(t,e,n,i,r,a,o,c,l){Ut.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,i,r,a,o,c,l)}set(t,e,n,i,r,a,o,c,l){const h=this.elements;return h[0]=t,h[1]=i,h[2]=o,h[3]=e,h[4]=r,h[5]=c,h[6]=n,h[7]=a,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,i=e.elements,r=this.elements,a=n[0],o=n[3],c=n[6],l=n[1],h=n[4],u=n[7],d=n[2],f=n[5],g=n[8],_=i[0],m=i[3],p=i[6],E=i[1],w=i[4],M=i[7],R=i[2],b=i[5],A=i[8];return r[0]=a*_+o*E+c*R,r[3]=a*m+o*w+c*b,r[6]=a*p+o*M+c*A,r[1]=l*_+h*E+u*R,r[4]=l*m+h*w+u*b,r[7]=l*p+h*M+u*A,r[2]=d*_+f*E+g*R,r[5]=d*m+f*w+g*b,r[8]=d*p+f*M+g*A,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],h=t[8];return e*a*h-e*o*l-n*r*h+n*o*c+i*r*l-i*a*c}invert(){const t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],h=t[8],u=h*a-o*l,d=o*c-h*r,f=l*r-a*c,g=e*u+n*d+i*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const _=1/g;return t[0]=u*_,t[1]=(i*l-h*n)*_,t[2]=(o*n-i*a)*_,t[3]=d*_,t[4]=(h*e-i*c)*_,t[5]=(i*r-o*e)*_,t[6]=f*_,t[7]=(n*c-l*e)*_,t[8]=(a*e-n*r)*_,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,i,r,a,o){const c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*a+l*o)+a+t,-i*l,i*c,-i*(-l*a+c*o)+o+e,0,0,1),this}scale(t,e){return this.premultiply(_r.makeScale(t,e)),this}rotate(t){return this.premultiply(_r.makeRotation(-t)),this}translate(t,e){return this.premultiply(_r.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,n=t.elements;for(let i=0;i<9;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const _r=new Ut;function Kl(s){for(let t=s.length-1;t>=0;--t)if(s[t]>=65535)return!0;return!1}function ar(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function Ah(){const s=ar("canvas");return s.style.display="block",s}const bo={};function Pi(s){s in bo||(bo[s]=!0,console.warn(s))}function Rh(s,t,e){return new Promise(function(n,i){function r(){switch(s.clientWaitSync(t,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:i();break;case s.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}function Ch(s){const t=s.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function Ph(s){const t=s.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}const To=new Ut().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Ao=new Ut().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Lh(){const s={enabled:!0,workingColorSpace:Hi,spaces:{},convert:function(i,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===te&&(i.r=Rn(i.r),i.g=Rn(i.g),i.b=Rn(i.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(i.applyMatrix3(this.spaces[r].toXYZ),i.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===te&&(i.r=Ui(i.r),i.g=Ui(i.g),i.b=Ui(i.b))),i},fromWorkingColorSpace:function(i,r){return this.convert(i,this.workingColorSpace,r)},toWorkingColorSpace:function(i,r){return this.convert(i,r,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===Qe?sr:this.spaces[i].transfer},getLuminanceCoefficients:function(i,r=this.workingColorSpace){return i.fromArray(this.spaces[r].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,r,a){return i.copy(this.spaces[r].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return s.define({[Hi]:{primaries:t,whitePoint:n,transfer:sr,toXYZ:To,fromXYZ:Ao,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:ve},outputColorSpaceConfig:{drawingBufferColorSpace:ve}},[ve]:{primaries:t,whitePoint:n,transfer:te,toXYZ:To,fromXYZ:Ao,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:ve}}}),s}const $t=Lh();function Rn(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function Ui(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}let ui;class Dh{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{ui===void 0&&(ui=ar("canvas")),ui.width=t.width,ui.height=t.height;const n=ui.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=ui}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=ar("canvas");e.width=t.width,e.height=t.height;const n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);const i=n.getImageData(0,0,t.width,t.height),r=i.data;for(let a=0;a<r.length;a++)r[a]=Rn(r[a]/255)*255;return n.putImageData(i,0,0),e}else if(t.data){const e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Rn(e[n]/255)*255):e[n]=Rn(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let Ih=0;class Zl{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Ih++}),this.uuid=An(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let r;if(Array.isArray(i)){r=[];for(let a=0,o=i.length;a<o;a++)i[a].isDataTexture?r.push(vr(i[a].image)):r.push(vr(i[a]))}else r=vr(i);n.url=r}return e||(t.images[this.uuid]=n),n}}function vr(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?Dh.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let Uh=0;class Fe extends qi{constructor(t=Fe.DEFAULT_IMAGE,e=Fe.DEFAULT_MAPPING,n=ni,i=ni,r=hn,a=Bn,o=en,c=Ln,l=Fe.DEFAULT_ANISOTROPY,h=Qe){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Uh++}),this.uuid=An(),this.name="",this.source=new Zl(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=r,this.minFilter=a,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new Mt(0,0),this.repeat=new Mt(1,1),this.center=new Mt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ut,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Ol)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case fs:t.x=t.x-Math.floor(t.x);break;case ni:t.x=t.x<0?0:1;break;case da:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case fs:t.y=t.y-Math.floor(t.y);break;case ni:t.y=t.y<0?0:1;break;case da:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}Fe.DEFAULT_IMAGE=null;Fe.DEFAULT_MAPPING=Ol;Fe.DEFAULT_ANISOTROPY=1;class ne{constructor(t=0,e=0,n=0,i=1){ne.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=i}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,i){return this.x=t,this.y=e,this.z=n,this.w=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,n=this.y,i=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*i+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*i+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*i+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*i+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,i,r;const c=t.elements,l=c[0],h=c[4],u=c[8],d=c[1],f=c[5],g=c[9],_=c[2],m=c[6],p=c[10];if(Math.abs(h-d)<.01&&Math.abs(u-_)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+_)<.1&&Math.abs(g+m)<.1&&Math.abs(l+f+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const w=(l+1)/2,M=(f+1)/2,R=(p+1)/2,b=(h+d)/4,A=(u+_)/4,C=(g+m)/4;return w>M&&w>R?w<.01?(n=0,i=.707106781,r=.707106781):(n=Math.sqrt(w),i=b/n,r=A/n):M>R?M<.01?(n=.707106781,i=0,r=.707106781):(i=Math.sqrt(M),n=b/i,r=C/i):R<.01?(n=.707106781,i=.707106781,r=0):(r=Math.sqrt(R),n=A/r,i=C/r),this.set(n,i,r,e),this}let E=Math.sqrt((m-g)*(m-g)+(u-_)*(u-_)+(d-h)*(d-h));return Math.abs(E)<.001&&(E=1),this.x=(m-g)/E,this.y=(u-_)/E,this.z=(d-h)/E,this.w=Math.acos((l+f+p-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=zt(this.x,t.x,e.x),this.y=zt(this.y,t.y,e.y),this.z=zt(this.z,t.z,e.z),this.w=zt(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=zt(this.x,t,e),this.y=zt(this.y,t,e),this.z=zt(this.z,t,e),this.w=zt(this.w,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(zt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Nh extends qi{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new ne(0,0,t,e),this.scissorTest=!1,this.viewport=new ne(0,0,t,e);const i={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:hn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);const r=new Fe(i,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];const a=n.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let i=0,r=this.textures.length;i<r;i++)this.textures[i].image.width=t,this.textures[i].image.height=e,this.textures[i].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let n=0,i=t.textures.length;n<i;n++)this.textures[n]=t.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0,this.textures[n].renderTarget=this;const e=Object.assign({},t.texture.image);return this.texture.source=new Zl(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class un extends Nh{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}}class jl extends Fe{constructor(t=null,e=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=$e,this.minFilter=$e,this.wrapR=ni,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class Fh extends Fe{constructor(t=null,e=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=$e,this.minFilter=$e,this.wrapR=ni,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class _s{constructor(t=0,e=0,n=0,i=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=i}static slerpFlat(t,e,n,i,r,a,o){let c=n[i+0],l=n[i+1],h=n[i+2],u=n[i+3];const d=r[a+0],f=r[a+1],g=r[a+2],_=r[a+3];if(o===0){t[e+0]=c,t[e+1]=l,t[e+2]=h,t[e+3]=u;return}if(o===1){t[e+0]=d,t[e+1]=f,t[e+2]=g,t[e+3]=_;return}if(u!==_||c!==d||l!==f||h!==g){let m=1-o;const p=c*d+l*f+h*g+u*_,E=p>=0?1:-1,w=1-p*p;if(w>Number.EPSILON){const R=Math.sqrt(w),b=Math.atan2(R,p*E);m=Math.sin(m*b)/R,o=Math.sin(o*b)/R}const M=o*E;if(c=c*m+d*M,l=l*m+f*M,h=h*m+g*M,u=u*m+_*M,m===1-o){const R=1/Math.sqrt(c*c+l*l+h*h+u*u);c*=R,l*=R,h*=R,u*=R}}t[e]=c,t[e+1]=l,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,i,r,a){const o=n[i],c=n[i+1],l=n[i+2],h=n[i+3],u=r[a],d=r[a+1],f=r[a+2],g=r[a+3];return t[e]=o*g+h*u+c*f-l*d,t[e+1]=c*g+h*d+l*u-o*f,t[e+2]=l*g+h*f+o*d-c*u,t[e+3]=h*g-o*u-c*d-l*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,i){return this._x=t,this._y=e,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const n=t._x,i=t._y,r=t._z,a=t._order,o=Math.cos,c=Math.sin,l=o(n/2),h=o(i/2),u=o(r/2),d=c(n/2),f=c(i/2),g=c(r/2);switch(a){case"XYZ":this._x=d*h*u+l*f*g,this._y=l*f*u-d*h*g,this._z=l*h*g+d*f*u,this._w=l*h*u-d*f*g;break;case"YXZ":this._x=d*h*u+l*f*g,this._y=l*f*u-d*h*g,this._z=l*h*g-d*f*u,this._w=l*h*u+d*f*g;break;case"ZXY":this._x=d*h*u-l*f*g,this._y=l*f*u+d*h*g,this._z=l*h*g+d*f*u,this._w=l*h*u-d*f*g;break;case"ZYX":this._x=d*h*u-l*f*g,this._y=l*f*u+d*h*g,this._z=l*h*g-d*f*u,this._w=l*h*u+d*f*g;break;case"YZX":this._x=d*h*u+l*f*g,this._y=l*f*u+d*h*g,this._z=l*h*g-d*f*u,this._w=l*h*u-d*f*g;break;case"XZY":this._x=d*h*u-l*f*g,this._y=l*f*u-d*h*g,this._z=l*h*g+d*f*u,this._w=l*h*u+d*f*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const n=e/2,i=Math.sin(n);return this._x=t.x*i,this._y=t.y*i,this._z=t.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,n=e[0],i=e[4],r=e[8],a=e[1],o=e[5],c=e[9],l=e[2],h=e[6],u=e[10],d=n+o+u;if(d>0){const f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-c)*f,this._y=(r-l)*f,this._z=(a-i)*f}else if(n>o&&n>u){const f=2*Math.sqrt(1+n-o-u);this._w=(h-c)/f,this._x=.25*f,this._y=(i+a)/f,this._z=(r+l)/f}else if(o>u){const f=2*Math.sqrt(1+o-n-u);this._w=(r-l)/f,this._x=(i+a)/f,this._y=.25*f,this._z=(c+h)/f}else{const f=2*Math.sqrt(1+u-n-o);this._w=(a-i)/f,this._x=(r+l)/f,this._y=(c+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(zt(this.dot(t),-1,1)))}rotateTowards(t,e){const n=this.angleTo(t);if(n===0)return this;const i=Math.min(1,e/n);return this.slerp(t,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const n=t._x,i=t._y,r=t._z,a=t._w,o=e._x,c=e._y,l=e._z,h=e._w;return this._x=n*h+a*o+i*l-r*c,this._y=i*h+a*c+r*o-n*l,this._z=r*h+a*l+n*c-i*o,this._w=a*h-n*o-i*c-r*l,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const n=this._x,i=this._y,r=this._z,a=this._w;let o=a*t._w+n*t._x+i*t._y+r*t._z;if(o<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,o=-o):this.copy(t),o>=1)return this._w=a,this._x=n,this._y=i,this._z=r,this;const c=1-o*o;if(c<=Number.EPSILON){const f=1-e;return this._w=f*a+e*this._w,this._x=f*n+e*this._x,this._y=f*i+e*this._y,this._z=f*r+e*this._z,this.normalize(),this}const l=Math.sqrt(c),h=Math.atan2(l,o),u=Math.sin((1-e)*h)/l,d=Math.sin(e*h)/l;return this._w=a*u+this._w*d,this._x=n*u+this._x*d,this._y=i*u+this._y*d,this._z=r*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(i*Math.sin(t),i*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class P{constructor(t=0,e=0,n=0){P.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Ro.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Ro.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,n=this.y,i=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*i,this.y=r[1]*e+r[4]*n+r[7]*i,this.z=r[2]*e+r[5]*n+r[8]*i,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,n=this.y,i=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*i+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*i+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*i+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*i+r[14])*a,this}applyQuaternion(t){const e=this.x,n=this.y,i=this.z,r=t.x,a=t.y,o=t.z,c=t.w,l=2*(a*i-o*n),h=2*(o*e-r*i),u=2*(r*n-a*e);return this.x=e+c*l+a*u-o*h,this.y=n+c*h+o*l-r*u,this.z=i+c*u+r*h-a*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,n=this.y,i=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*i,this.y=r[1]*e+r[5]*n+r[9]*i,this.z=r[2]*e+r[6]*n+r[10]*i,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=zt(this.x,t.x,e.x),this.y=zt(this.y,t.y,e.y),this.z=zt(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=zt(this.x,t,e),this.y=zt(this.y,t,e),this.z=zt(this.z,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(zt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const n=t.x,i=t.y,r=t.z,a=e.x,o=e.y,c=e.z;return this.x=i*c-r*o,this.y=r*a-n*c,this.z=n*o-i*a,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return xr.copy(this).projectOnVector(t),this.sub(xr)}reflect(t){return this.sub(xr.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(zt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y,i=this.z-t.z;return e*e+n*n+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){const i=Math.sin(e)*t;return this.x=i*Math.sin(n),this.y=Math.cos(e)*t,this.z=i*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),i=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=i,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const xr=new P,Ro=new _s;class oi{constructor(t=new P(1/0,1/0,1/0),e=new P(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(rn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(rn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const n=rn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const n=t.geometry;if(n!==void 0){const r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,rn):rn.fromBufferAttribute(r,a),rn.applyMatrix4(t.matrixWorld),this.expandByPoint(rn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Ss.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Ss.copy(n.boundingBox)),Ss.applyMatrix4(t.matrixWorld),this.union(Ss)}const i=t.children;for(let r=0,a=i.length;r<a;r++)this.expandByObject(i[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,rn),rn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Ji),Es.subVectors(this.max,Ji),di.subVectors(t.a,Ji),fi.subVectors(t.b,Ji),pi.subVectors(t.c,Ji),Dn.subVectors(fi,di),In.subVectors(pi,fi),Xn.subVectors(di,pi);let e=[0,-Dn.z,Dn.y,0,-In.z,In.y,0,-Xn.z,Xn.y,Dn.z,0,-Dn.x,In.z,0,-In.x,Xn.z,0,-Xn.x,-Dn.y,Dn.x,0,-In.y,In.x,0,-Xn.y,Xn.x,0];return!Mr(e,di,fi,pi,Es)||(e=[1,0,0,0,1,0,0,0,1],!Mr(e,di,fi,pi,Es))?!1:(ws.crossVectors(Dn,In),e=[ws.x,ws.y,ws.z],Mr(e,di,fi,pi,Es))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,rn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(rn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(_n[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),_n[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),_n[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),_n[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),_n[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),_n[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),_n[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),_n[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(_n),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}}const _n=[new P,new P,new P,new P,new P,new P,new P,new P],rn=new P,Ss=new oi,di=new P,fi=new P,pi=new P,Dn=new P,In=new P,Xn=new P,Ji=new P,Es=new P,ws=new P,qn=new P;function Mr(s,t,e,n,i){for(let r=0,a=s.length-3;r<=a;r+=3){qn.fromArray(s,r);const o=i.x*Math.abs(qn.x)+i.y*Math.abs(qn.y)+i.z*Math.abs(qn.z),c=t.dot(qn),l=e.dot(qn),h=n.dot(qn);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>o)return!1}return!0}const Oh=new oi,Qi=new P,yr=new P;class Yi{constructor(t=new P,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const n=this.center;e!==void 0?n.copy(e):Oh.setFromPoints(t).getCenter(n);let i=0;for(let r=0,a=t.length;r<a;r++)i=Math.max(i,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(i),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Qi.subVectors(t,this.center);const e=Qi.lengthSq();if(e>this.radius*this.radius){const n=Math.sqrt(e),i=(n-this.radius)*.5;this.center.addScaledVector(Qi,i/n),this.radius+=i}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(yr.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Qi.copy(t.center).add(yr)),this.expandByPoint(Qi.copy(t.center).sub(yr))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}}const vn=new P,Sr=new P,bs=new P,Un=new P,Er=new P,Ts=new P,wr=new P;class Jl{constructor(t=new P,e=new P(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,vn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=vn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(vn.copy(this.origin).addScaledVector(this.direction,e),vn.distanceToSquared(t))}distanceSqToSegment(t,e,n,i){Sr.copy(t).add(e).multiplyScalar(.5),bs.copy(e).sub(t).normalize(),Un.copy(this.origin).sub(Sr);const r=t.distanceTo(e)*.5,a=-this.direction.dot(bs),o=Un.dot(this.direction),c=-Un.dot(bs),l=Un.lengthSq(),h=Math.abs(1-a*a);let u,d,f,g;if(h>0)if(u=a*c-o,d=a*o-c,g=r*h,u>=0)if(d>=-g)if(d<=g){const _=1/h;u*=_,d*=_,f=u*(u+a*d+2*o)+d*(a*u+d+2*c)+l}else d=r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*c)+l;else d=-r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*c)+l;else d<=-g?(u=Math.max(0,-(-a*r+o)),d=u>0?-r:Math.min(Math.max(-r,-c),r),f=-u*u+d*(d+2*c)+l):d<=g?(u=0,d=Math.min(Math.max(-r,-c),r),f=d*(d+2*c)+l):(u=Math.max(0,-(a*r+o)),d=u>0?r:Math.min(Math.max(-r,-c),r),f=-u*u+d*(d+2*c)+l);else d=a>0?-r:r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,u),i&&i.copy(Sr).addScaledVector(bs,d),f}intersectSphere(t,e){vn.subVectors(t.center,this.origin);const n=vn.dot(this.direction),i=vn.dot(vn)-n*n,r=t.radius*t.radius;if(i>r)return null;const a=Math.sqrt(r-i),o=n-a,c=n+a;return c<0?null:o<0?this.at(c,e):this.at(o,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){const n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,i,r,a,o,c;const l=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return l>=0?(n=(t.min.x-d.x)*l,i=(t.max.x-d.x)*l):(n=(t.max.x-d.x)*l,i=(t.min.x-d.x)*l),h>=0?(r=(t.min.y-d.y)*h,a=(t.max.y-d.y)*h):(r=(t.max.y-d.y)*h,a=(t.min.y-d.y)*h),n>a||r>i||((r>n||isNaN(n))&&(n=r),(a<i||isNaN(i))&&(i=a),u>=0?(o=(t.min.z-d.z)*u,c=(t.max.z-d.z)*u):(o=(t.max.z-d.z)*u,c=(t.min.z-d.z)*u),n>c||o>i)||((o>n||n!==n)&&(n=o),(c<i||i!==i)&&(i=c),i<0)?null:this.at(n>=0?n:i,e)}intersectsBox(t){return this.intersectBox(t,vn)!==null}intersectTriangle(t,e,n,i,r){Er.subVectors(e,t),Ts.subVectors(n,t),wr.crossVectors(Er,Ts);let a=this.direction.dot(wr),o;if(a>0){if(i)return null;o=1}else if(a<0)o=-1,a=-a;else return null;Un.subVectors(this.origin,t);const c=o*this.direction.dot(Ts.crossVectors(Un,Ts));if(c<0)return null;const l=o*this.direction.dot(Er.cross(Un));if(l<0||c+l>a)return null;const h=-o*Un.dot(wr);return h<0?null:this.at(h/a,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class ie{constructor(t,e,n,i,r,a,o,c,l,h,u,d,f,g,_,m){ie.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,i,r,a,o,c,l,h,u,d,f,g,_,m)}set(t,e,n,i,r,a,o,c,l,h,u,d,f,g,_,m){const p=this.elements;return p[0]=t,p[4]=e,p[8]=n,p[12]=i,p[1]=r,p[5]=a,p[9]=o,p[13]=c,p[2]=l,p[6]=h,p[10]=u,p[14]=d,p[3]=f,p[7]=g,p[11]=_,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new ie().fromArray(this.elements)}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){const e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,n=t.elements,i=1/mi.setFromMatrixColumn(t,0).length(),r=1/mi.setFromMatrixColumn(t,1).length(),a=1/mi.setFromMatrixColumn(t,2).length();return e[0]=n[0]*i,e[1]=n[1]*i,e[2]=n[2]*i,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,n=t.x,i=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),c=Math.cos(i),l=Math.sin(i),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){const d=a*h,f=a*u,g=o*h,_=o*u;e[0]=c*h,e[4]=-c*u,e[8]=l,e[1]=f+g*l,e[5]=d-_*l,e[9]=-o*c,e[2]=_-d*l,e[6]=g+f*l,e[10]=a*c}else if(t.order==="YXZ"){const d=c*h,f=c*u,g=l*h,_=l*u;e[0]=d+_*o,e[4]=g*o-f,e[8]=a*l,e[1]=a*u,e[5]=a*h,e[9]=-o,e[2]=f*o-g,e[6]=_+d*o,e[10]=a*c}else if(t.order==="ZXY"){const d=c*h,f=c*u,g=l*h,_=l*u;e[0]=d-_*o,e[4]=-a*u,e[8]=g+f*o,e[1]=f+g*o,e[5]=a*h,e[9]=_-d*o,e[2]=-a*l,e[6]=o,e[10]=a*c}else if(t.order==="ZYX"){const d=a*h,f=a*u,g=o*h,_=o*u;e[0]=c*h,e[4]=g*l-f,e[8]=d*l+_,e[1]=c*u,e[5]=_*l+d,e[9]=f*l-g,e[2]=-l,e[6]=o*c,e[10]=a*c}else if(t.order==="YZX"){const d=a*c,f=a*l,g=o*c,_=o*l;e[0]=c*h,e[4]=_-d*u,e[8]=g*u+f,e[1]=u,e[5]=a*h,e[9]=-o*h,e[2]=-l*h,e[6]=f*u+g,e[10]=d-_*u}else if(t.order==="XZY"){const d=a*c,f=a*l,g=o*c,_=o*l;e[0]=c*h,e[4]=-u,e[8]=l*h,e[1]=d*u+_,e[5]=a*h,e[9]=f*u-g,e[2]=g*u-f,e[6]=o*h,e[10]=_*u+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Bh,t,zh)}lookAt(t,e,n){const i=this.elements;return We.subVectors(t,e),We.lengthSq()===0&&(We.z=1),We.normalize(),Nn.crossVectors(n,We),Nn.lengthSq()===0&&(Math.abs(n.z)===1?We.x+=1e-4:We.z+=1e-4,We.normalize(),Nn.crossVectors(n,We)),Nn.normalize(),As.crossVectors(We,Nn),i[0]=Nn.x,i[4]=As.x,i[8]=We.x,i[1]=Nn.y,i[5]=As.y,i[9]=We.y,i[2]=Nn.z,i[6]=As.z,i[10]=We.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,i=e.elements,r=this.elements,a=n[0],o=n[4],c=n[8],l=n[12],h=n[1],u=n[5],d=n[9],f=n[13],g=n[2],_=n[6],m=n[10],p=n[14],E=n[3],w=n[7],M=n[11],R=n[15],b=i[0],A=i[4],C=i[8],S=i[12],v=i[1],L=i[5],k=i[9],B=i[13],H=i[2],X=i[6],W=i[10],Z=i[14],G=i[3],st=i[7],ft=i[11],St=i[15];return r[0]=a*b+o*v+c*H+l*G,r[4]=a*A+o*L+c*X+l*st,r[8]=a*C+o*k+c*W+l*ft,r[12]=a*S+o*B+c*Z+l*St,r[1]=h*b+u*v+d*H+f*G,r[5]=h*A+u*L+d*X+f*st,r[9]=h*C+u*k+d*W+f*ft,r[13]=h*S+u*B+d*Z+f*St,r[2]=g*b+_*v+m*H+p*G,r[6]=g*A+_*L+m*X+p*st,r[10]=g*C+_*k+m*W+p*ft,r[14]=g*S+_*B+m*Z+p*St,r[3]=E*b+w*v+M*H+R*G,r[7]=E*A+w*L+M*X+R*st,r[11]=E*C+w*k+M*W+R*ft,r[15]=E*S+w*B+M*Z+R*St,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[4],i=t[8],r=t[12],a=t[1],o=t[5],c=t[9],l=t[13],h=t[2],u=t[6],d=t[10],f=t[14],g=t[3],_=t[7],m=t[11],p=t[15];return g*(+r*c*u-i*l*u-r*o*d+n*l*d+i*o*f-n*c*f)+_*(+e*c*f-e*l*d+r*a*d-i*a*f+i*l*h-r*c*h)+m*(+e*l*u-e*o*f-r*a*u+n*a*f+r*o*h-n*l*h)+p*(-i*o*h-e*c*u+e*o*d+i*a*u-n*a*d+n*c*h)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){const i=this.elements;return t.isVector3?(i[12]=t.x,i[13]=t.y,i[14]=t.z):(i[12]=t,i[13]=e,i[14]=n),this}invert(){const t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],h=t[8],u=t[9],d=t[10],f=t[11],g=t[12],_=t[13],m=t[14],p=t[15],E=u*m*l-_*d*l+_*c*f-o*m*f-u*c*p+o*d*p,w=g*d*l-h*m*l-g*c*f+a*m*f+h*c*p-a*d*p,M=h*_*l-g*u*l+g*o*f-a*_*f-h*o*p+a*u*p,R=g*u*c-h*_*c-g*o*d+a*_*d+h*o*m-a*u*m,b=e*E+n*w+i*M+r*R;if(b===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const A=1/b;return t[0]=E*A,t[1]=(_*d*r-u*m*r-_*i*f+n*m*f+u*i*p-n*d*p)*A,t[2]=(o*m*r-_*c*r+_*i*l-n*m*l-o*i*p+n*c*p)*A,t[3]=(u*c*r-o*d*r-u*i*l+n*d*l+o*i*f-n*c*f)*A,t[4]=w*A,t[5]=(h*m*r-g*d*r+g*i*f-e*m*f-h*i*p+e*d*p)*A,t[6]=(g*c*r-a*m*r-g*i*l+e*m*l+a*i*p-e*c*p)*A,t[7]=(a*d*r-h*c*r+h*i*l-e*d*l-a*i*f+e*c*f)*A,t[8]=M*A,t[9]=(g*u*r-h*_*r-g*n*f+e*_*f+h*n*p-e*u*p)*A,t[10]=(a*_*r-g*o*r+g*n*l-e*_*l-a*n*p+e*o*p)*A,t[11]=(h*o*r-a*u*r-h*n*l+e*u*l+a*n*f-e*o*f)*A,t[12]=R*A,t[13]=(h*_*i-g*u*i+g*n*d-e*_*d-h*n*m+e*u*m)*A,t[14]=(g*o*i-a*_*i-g*n*c+e*_*c+a*n*m-e*o*m)*A,t[15]=(a*u*i-h*o*i+h*n*c-e*u*c-a*n*d+e*o*d)*A,this}scale(t){const e=this.elements,n=t.x,i=t.y,r=t.z;return e[0]*=n,e[4]*=i,e[8]*=r,e[1]*=n,e[5]*=i,e[9]*=r,e[2]*=n,e[6]*=i,e[10]*=r,e[3]*=n,e[7]*=i,e[11]*=r,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],i=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,i))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const n=Math.cos(e),i=Math.sin(e),r=1-n,a=t.x,o=t.y,c=t.z,l=r*a,h=r*o;return this.set(l*a+n,l*o-i*c,l*c+i*o,0,l*o+i*c,h*o+n,h*c-i*a,0,l*c-i*o,h*c+i*a,r*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,i,r,a){return this.set(1,n,r,0,t,1,a,0,e,i,1,0,0,0,0,1),this}compose(t,e,n){const i=this.elements,r=e._x,a=e._y,o=e._z,c=e._w,l=r+r,h=a+a,u=o+o,d=r*l,f=r*h,g=r*u,_=a*h,m=a*u,p=o*u,E=c*l,w=c*h,M=c*u,R=n.x,b=n.y,A=n.z;return i[0]=(1-(_+p))*R,i[1]=(f+M)*R,i[2]=(g-w)*R,i[3]=0,i[4]=(f-M)*b,i[5]=(1-(d+p))*b,i[6]=(m+E)*b,i[7]=0,i[8]=(g+w)*A,i[9]=(m-E)*A,i[10]=(1-(d+_))*A,i[11]=0,i[12]=t.x,i[13]=t.y,i[14]=t.z,i[15]=1,this}decompose(t,e,n){const i=this.elements;let r=mi.set(i[0],i[1],i[2]).length();const a=mi.set(i[4],i[5],i[6]).length(),o=mi.set(i[8],i[9],i[10]).length();this.determinant()<0&&(r=-r),t.x=i[12],t.y=i[13],t.z=i[14],an.copy(this);const l=1/r,h=1/a,u=1/o;return an.elements[0]*=l,an.elements[1]*=l,an.elements[2]*=l,an.elements[4]*=h,an.elements[5]*=h,an.elements[6]*=h,an.elements[8]*=u,an.elements[9]*=u,an.elements[10]*=u,e.setFromRotationMatrix(an),n.x=r,n.y=a,n.z=o,this}makePerspective(t,e,n,i,r,a,o=wn){const c=this.elements,l=2*r/(e-t),h=2*r/(n-i),u=(e+t)/(e-t),d=(n+i)/(n-i);let f,g;if(o===wn)f=-(a+r)/(a-r),g=-2*a*r/(a-r);else if(o===rr)f=-a/(a-r),g=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=l,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=h,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=f,c[14]=g,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,i,r,a,o=wn){const c=this.elements,l=1/(e-t),h=1/(n-i),u=1/(a-r),d=(e+t)*l,f=(n+i)*h;let g,_;if(o===wn)g=(a+r)*u,_=-2*u;else if(o===rr)g=r*u,_=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=2*l,c[4]=0,c[8]=0,c[12]=-d,c[1]=0,c[5]=2*h,c[9]=0,c[13]=-f,c[2]=0,c[6]=0,c[10]=_,c[14]=-g,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){const e=this.elements,n=t.elements;for(let i=0;i<16;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}}const mi=new P,an=new ie,Bh=new P(0,0,0),zh=new P(1,1,1),Nn=new P,As=new P,We=new P,Co=new ie,Po=new _s;class mn{constructor(t=0,e=0,n=0,i=mn.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=i}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,i=this._order){return this._x=t,this._y=e,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){const i=t.elements,r=i[0],a=i[4],o=i[8],c=i[1],l=i[5],h=i[9],u=i[2],d=i[6],f=i[10];switch(e){case"XYZ":this._y=Math.asin(zt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,l),this._z=0);break;case"YXZ":this._x=Math.asin(-zt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(zt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-zt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(zt(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-zt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,l),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Co.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Co,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Po.setFromEuler(this),this.setFromQuaternion(Po,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}mn.DEFAULT_ORDER="XYZ";class Ql{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let kh=0;const Lo=new P,gi=new _s,xn=new ie,Rs=new P,ts=new P,Hh=new P,Gh=new _s,Do=new P(1,0,0),Io=new P(0,1,0),Uo=new P(0,0,1),No={type:"added"},Vh={type:"removed"},_i={type:"childadded",child:null},br={type:"childremoved",child:null};class pe extends qi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:kh++}),this.uuid=An(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=pe.DEFAULT_UP.clone();const t=new P,e=new mn,n=new _s,i=new P(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new ie},normalMatrix:{value:new Ut}}),this.matrix=new ie,this.matrixWorld=new ie,this.matrixAutoUpdate=pe.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=pe.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Ql,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return gi.setFromAxisAngle(t,e),this.quaternion.multiply(gi),this}rotateOnWorldAxis(t,e){return gi.setFromAxisAngle(t,e),this.quaternion.premultiply(gi),this}rotateX(t){return this.rotateOnAxis(Do,t)}rotateY(t){return this.rotateOnAxis(Io,t)}rotateZ(t){return this.rotateOnAxis(Uo,t)}translateOnAxis(t,e){return Lo.copy(t).applyQuaternion(this.quaternion),this.position.add(Lo.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Do,t)}translateY(t){return this.translateOnAxis(Io,t)}translateZ(t){return this.translateOnAxis(Uo,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(xn.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Rs.copy(t):Rs.set(t,e,n);const i=this.parent;this.updateWorldMatrix(!0,!1),ts.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?xn.lookAt(ts,Rs,this.up):xn.lookAt(Rs,ts,this.up),this.quaternion.setFromRotationMatrix(xn),i&&(xn.extractRotation(i.matrixWorld),gi.setFromRotationMatrix(xn),this.quaternion.premultiply(gi.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(No),_i.child=t,this.dispatchEvent(_i),_i.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Vh),br.child=t,this.dispatchEvent(br),br.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),xn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),xn.multiply(t.parent.matrixWorld)),t.applyMatrix4(xn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(No),_i.child=t,this.dispatchEvent(_i),_i.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,i=this.children.length;n<i;n++){const a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);const i=this.children;for(let r=0,a=i.length;r<a;r++)i[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ts,t,Hh),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ts,Gh,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){const n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const i=this.children;for(let r=0,a=i.length;r<a;r++)i[r].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.visibility=this._visibility,i.active=this._active,i.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.geometryCount=this._geometryCount,i.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(i.boundingSphere={center:i.boundingSphere.center.toArray(),radius:i.boundingSphere.radius}),this.boundingBox!==null&&(i.boundingBox={min:i.boundingBox.min.toArray(),max:i.boundingBox.max.toArray()}));function r(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=r(t.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const c=o.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){const u=c[l];r(t.shapes,u)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(r(t.materials,this.material[c]));i.material=o}else i.material=r(t.materials,this.material);if(this.children.length>0){i.children=[];for(let o=0;o<this.children.length;o++)i.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){i.animations=[];for(let o=0;o<this.animations.length;o++){const c=this.animations[o];i.animations.push(r(t.animations,c))}}if(e){const o=a(t.geometries),c=a(t.materials),l=a(t.textures),h=a(t.images),u=a(t.shapes),d=a(t.skeletons),f=a(t.animations),g=a(t.nodes);o.length>0&&(n.geometries=o),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),g.length>0&&(n.nodes=g)}return n.object=i,n;function a(o){const c=[];for(const l in o){const h=o[l];delete h.metadata,c.push(h)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){const i=t.children[n];this.add(i.clone())}return this}}pe.DEFAULT_UP=new P(0,1,0);pe.DEFAULT_MATRIX_AUTO_UPDATE=!0;pe.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const on=new P,Mn=new P,Tr=new P,yn=new P,vi=new P,xi=new P,Fo=new P,Ar=new P,Rr=new P,Cr=new P,Pr=new ne,Lr=new ne,Dr=new ne;class tn{constructor(t=new P,e=new P,n=new P){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,i){i.subVectors(n,e),on.subVectors(t,e),i.cross(on);const r=i.lengthSq();return r>0?i.multiplyScalar(1/Math.sqrt(r)):i.set(0,0,0)}static getBarycoord(t,e,n,i,r){on.subVectors(i,e),Mn.subVectors(n,e),Tr.subVectors(t,e);const a=on.dot(on),o=on.dot(Mn),c=on.dot(Tr),l=Mn.dot(Mn),h=Mn.dot(Tr),u=a*l-o*o;if(u===0)return r.set(0,0,0),null;const d=1/u,f=(l*c-o*h)*d,g=(a*h-o*c)*d;return r.set(1-f-g,g,f)}static containsPoint(t,e,n,i){return this.getBarycoord(t,e,n,i,yn)===null?!1:yn.x>=0&&yn.y>=0&&yn.x+yn.y<=1}static getInterpolation(t,e,n,i,r,a,o,c){return this.getBarycoord(t,e,n,i,yn)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,yn.x),c.addScaledVector(a,yn.y),c.addScaledVector(o,yn.z),c)}static getInterpolatedAttribute(t,e,n,i,r,a){return Pr.setScalar(0),Lr.setScalar(0),Dr.setScalar(0),Pr.fromBufferAttribute(t,e),Lr.fromBufferAttribute(t,n),Dr.fromBufferAttribute(t,i),a.setScalar(0),a.addScaledVector(Pr,r.x),a.addScaledVector(Lr,r.y),a.addScaledVector(Dr,r.z),a}static isFrontFacing(t,e,n,i){return on.subVectors(n,e),Mn.subVectors(t,e),on.cross(Mn).dot(i)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,i){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[i]),this}setFromAttributeAndIndices(t,e,n,i){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,i),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return on.subVectors(this.c,this.b),Mn.subVectors(this.a,this.b),on.cross(Mn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return tn.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return tn.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,i,r){return tn.getInterpolation(t,this.a,this.b,this.c,e,n,i,r)}containsPoint(t){return tn.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return tn.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const n=this.a,i=this.b,r=this.c;let a,o;vi.subVectors(i,n),xi.subVectors(r,n),Ar.subVectors(t,n);const c=vi.dot(Ar),l=xi.dot(Ar);if(c<=0&&l<=0)return e.copy(n);Rr.subVectors(t,i);const h=vi.dot(Rr),u=xi.dot(Rr);if(h>=0&&u<=h)return e.copy(i);const d=c*u-h*l;if(d<=0&&c>=0&&h<=0)return a=c/(c-h),e.copy(n).addScaledVector(vi,a);Cr.subVectors(t,r);const f=vi.dot(Cr),g=xi.dot(Cr);if(g>=0&&f<=g)return e.copy(r);const _=f*l-c*g;if(_<=0&&l>=0&&g<=0)return o=l/(l-g),e.copy(n).addScaledVector(xi,o);const m=h*g-f*u;if(m<=0&&u-h>=0&&f-g>=0)return Fo.subVectors(r,i),o=(u-h)/(u-h+(f-g)),e.copy(i).addScaledVector(Fo,o);const p=1/(m+_+d);return a=_*p,o=d*p,e.copy(n).addScaledVector(vi,a).addScaledVector(xi,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const tc={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Fn={h:0,s:0,l:0},Cs={h:0,s:0,l:0};function Ir(s,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?s+(t-s)*6*e:e<1/2?t:e<2/3?s+(t-s)*6*(2/3-e):s}class Q{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){const i=t;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=ve){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,$t.toWorkingColorSpace(this,e),this}setRGB(t,e,n,i=$t.workingColorSpace){return this.r=t,this.g=e,this.b=n,$t.toWorkingColorSpace(this,i),this}setHSL(t,e,n,i=$t.workingColorSpace){if(t=Qa(t,1),e=zt(e,0,1),n=zt(n,0,1),e===0)this.r=this.g=this.b=n;else{const r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=Ir(a,r,t+1/3),this.g=Ir(a,r,t),this.b=Ir(a,r,t-1/3)}return $t.toWorkingColorSpace(this,i),this}setStyle(t,e=ve){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(t)){let r;const a=i[1],o=i[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(t)){const r=i[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=ve){const n=tc[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Rn(t.r),this.g=Rn(t.g),this.b=Rn(t.b),this}copyLinearToSRGB(t){return this.r=Ui(t.r),this.g=Ui(t.g),this.b=Ui(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=ve){return $t.fromWorkingColorSpace(Ie.copy(this),t),Math.round(zt(Ie.r*255,0,255))*65536+Math.round(zt(Ie.g*255,0,255))*256+Math.round(zt(Ie.b*255,0,255))}getHexString(t=ve){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=$t.workingColorSpace){$t.fromWorkingColorSpace(Ie.copy(this),e);const n=Ie.r,i=Ie.g,r=Ie.b,a=Math.max(n,i,r),o=Math.min(n,i,r);let c,l;const h=(o+a)/2;if(o===a)c=0,l=0;else{const u=a-o;switch(l=h<=.5?u/(a+o):u/(2-a-o),a){case n:c=(i-r)/u+(i<r?6:0);break;case i:c=(r-n)/u+2;break;case r:c=(n-i)/u+4;break}c/=6}return t.h=c,t.s=l,t.l=h,t}getRGB(t,e=$t.workingColorSpace){return $t.fromWorkingColorSpace(Ie.copy(this),e),t.r=Ie.r,t.g=Ie.g,t.b=Ie.b,t}getStyle(t=ve){$t.fromWorkingColorSpace(Ie.copy(this),t);const e=Ie.r,n=Ie.g,i=Ie.b;return t!==ve?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(t,e,n){return this.getHSL(Fn),this.setHSL(Fn.h+t,Fn.s+e,Fn.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Fn),t.getHSL(Cs);const n=us(Fn.h,Cs.h,e),i=us(Fn.s,Cs.s,e),r=us(Fn.l,Cs.l,e);return this.setHSL(n,i,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,n=this.g,i=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*i,this.g=r[1]*e+r[4]*n+r[7]*i,this.b=r[2]*e+r[5]*n+r[8]*i,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Ie=new Q;Q.NAMES=tc;let Wh=0;class li extends qi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Wh++}),this.uuid=An(),this.name="",this.type="Material",this.blending=Di,this.side=Pn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=ea,this.blendDst=na,this.blendEquation=ti,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Q(0,0,0),this.blendAlpha=0,this.depthFunc=Fi,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=yo,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=hi,this.stencilZFail=hi,this.stencilZPass=hi,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const i=this[e];if(i===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Di&&(n.blending=this.blending),this.side!==Pn&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==ea&&(n.blendSrc=this.blendSrc),this.blendDst!==na&&(n.blendDst=this.blendDst),this.blendEquation!==ti&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Fi&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==yo&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==hi&&(n.stencilFail=this.stencilFail),this.stencilZFail!==hi&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==hi&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(r){const a=[];for(const o in r){const c=r[o];delete c.metadata,a.push(c)}return a}if(e){const r=i(t.textures),a=i(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let n=null;if(e!==null){const i=e.length;n=new Array(i);for(let r=0;r!==i;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class kt extends li{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Q(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new mn,this.combine=Ll,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const Se=new P,Ps=new Mt;class xe{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=za,this.updateRanges=[],this.gpuType=fn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let i=0,r=this.itemSize;i<r;i++)this.array[t+i]=e.array[n+i];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Ps.fromBufferAttribute(this,e),Ps.applyMatrix3(t),this.setXY(e,Ps.x,Ps.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Se.fromBufferAttribute(this,e),Se.applyMatrix3(t),this.setXYZ(e,Se.x,Se.y,Se.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Se.fromBufferAttribute(this,e),Se.applyMatrix4(t),this.setXYZ(e,Se.x,Se.y,Se.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Se.fromBufferAttribute(this,e),Se.applyNormalMatrix(t),this.setXYZ(e,Se.x,Se.y,Se.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Se.fromBufferAttribute(this,e),Se.transformDirection(t),this.setXYZ(e,Se.x,Se.y,Se.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=cn(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=ee(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=cn(e,this.array)),e}setX(t,e){return this.normalized&&(e=ee(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=cn(e,this.array)),e}setY(t,e){return this.normalized&&(e=ee(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=cn(e,this.array)),e}setZ(t,e){return this.normalized&&(e=ee(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=cn(e,this.array)),e}setW(t,e){return this.normalized&&(e=ee(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=ee(e,this.array),n=ee(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,i){return t*=this.itemSize,this.normalized&&(e=ee(e,this.array),n=ee(n,this.array),i=ee(i,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this}setXYZW(t,e,n,i,r){return t*=this.itemSize,this.normalized&&(e=ee(e,this.array),n=ee(n,this.array),i=ee(i,this.array),r=ee(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==za&&(t.usage=this.usage),t}}class ec extends xe{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class nc extends xe{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class le extends xe{constructor(t,e,n){super(new Float32Array(t),e,n)}}let Xh=0;const Je=new ie,Ur=new pe,Mi=new P,Xe=new oi,es=new oi,Te=new P;class Re extends qi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Xh++}),this.uuid=An(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Kl(t)?nc:ec)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const r=new Ut().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}const i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(t),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Je.makeRotationFromQuaternion(t),this.applyMatrix4(Je),this}rotateX(t){return Je.makeRotationX(t),this.applyMatrix4(Je),this}rotateY(t){return Je.makeRotationY(t),this.applyMatrix4(Je),this}rotateZ(t){return Je.makeRotationZ(t),this.applyMatrix4(Je),this}translate(t,e,n){return Je.makeTranslation(t,e,n),this.applyMatrix4(Je),this}scale(t,e,n){return Je.makeScale(t,e,n),this.applyMatrix4(Je),this}lookAt(t){return Ur.lookAt(t),Ur.updateMatrix(),this.applyMatrix4(Ur.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Mi).negate(),this.translate(Mi.x,Mi.y,Mi.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const n=[];for(let i=0,r=t.length;i<r;i++){const a=t[i];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new le(n,3))}else{const n=Math.min(t.length,e.count);for(let i=0;i<n;i++){const r=t[i];e.setXYZ(i,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new oi);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new P(-1/0,-1/0,-1/0),new P(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,i=e.length;n<i;n++){const r=e[n];Xe.setFromBufferAttribute(r),this.morphTargetsRelative?(Te.addVectors(this.boundingBox.min,Xe.min),this.boundingBox.expandByPoint(Te),Te.addVectors(this.boundingBox.max,Xe.max),this.boundingBox.expandByPoint(Te)):(this.boundingBox.expandByPoint(Xe.min),this.boundingBox.expandByPoint(Xe.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Yi);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new P,1/0);return}if(t){const n=this.boundingSphere.center;if(Xe.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){const o=e[r];es.setFromBufferAttribute(o),this.morphTargetsRelative?(Te.addVectors(Xe.min,es.min),Xe.expandByPoint(Te),Te.addVectors(Xe.max,es.max),Xe.expandByPoint(Te)):(Xe.expandByPoint(es.min),Xe.expandByPoint(es.max))}Xe.getCenter(n);let i=0;for(let r=0,a=t.count;r<a;r++)Te.fromBufferAttribute(t,r),i=Math.max(i,n.distanceToSquared(Te));if(e)for(let r=0,a=e.length;r<a;r++){const o=e[r],c=this.morphTargetsRelative;for(let l=0,h=o.count;l<h;l++)Te.fromBufferAttribute(o,l),c&&(Mi.fromBufferAttribute(t,l),Te.add(Mi)),i=Math.max(i,n.distanceToSquared(Te))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=e.position,i=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new xe(new Float32Array(4*n.count),4));const a=this.getAttribute("tangent"),o=[],c=[];for(let C=0;C<n.count;C++)o[C]=new P,c[C]=new P;const l=new P,h=new P,u=new P,d=new Mt,f=new Mt,g=new Mt,_=new P,m=new P;function p(C,S,v){l.fromBufferAttribute(n,C),h.fromBufferAttribute(n,S),u.fromBufferAttribute(n,v),d.fromBufferAttribute(r,C),f.fromBufferAttribute(r,S),g.fromBufferAttribute(r,v),h.sub(l),u.sub(l),f.sub(d),g.sub(d);const L=1/(f.x*g.y-g.x*f.y);isFinite(L)&&(_.copy(h).multiplyScalar(g.y).addScaledVector(u,-f.y).multiplyScalar(L),m.copy(u).multiplyScalar(f.x).addScaledVector(h,-g.x).multiplyScalar(L),o[C].add(_),o[S].add(_),o[v].add(_),c[C].add(m),c[S].add(m),c[v].add(m))}let E=this.groups;E.length===0&&(E=[{start:0,count:t.count}]);for(let C=0,S=E.length;C<S;++C){const v=E[C],L=v.start,k=v.count;for(let B=L,H=L+k;B<H;B+=3)p(t.getX(B+0),t.getX(B+1),t.getX(B+2))}const w=new P,M=new P,R=new P,b=new P;function A(C){R.fromBufferAttribute(i,C),b.copy(R);const S=o[C];w.copy(S),w.sub(R.multiplyScalar(R.dot(S))).normalize(),M.crossVectors(b,S);const L=M.dot(c[C])<0?-1:1;a.setXYZW(C,w.x,w.y,w.z,L)}for(let C=0,S=E.length;C<S;++C){const v=E[C],L=v.start,k=v.count;for(let B=L,H=L+k;B<H;B+=3)A(t.getX(B+0)),A(t.getX(B+1)),A(t.getX(B+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new xe(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);const i=new P,r=new P,a=new P,o=new P,c=new P,l=new P,h=new P,u=new P;if(t)for(let d=0,f=t.count;d<f;d+=3){const g=t.getX(d+0),_=t.getX(d+1),m=t.getX(d+2);i.fromBufferAttribute(e,g),r.fromBufferAttribute(e,_),a.fromBufferAttribute(e,m),h.subVectors(a,r),u.subVectors(i,r),h.cross(u),o.fromBufferAttribute(n,g),c.fromBufferAttribute(n,_),l.fromBufferAttribute(n,m),o.add(h),c.add(h),l.add(h),n.setXYZ(g,o.x,o.y,o.z),n.setXYZ(_,c.x,c.y,c.z),n.setXYZ(m,l.x,l.y,l.z)}else for(let d=0,f=e.count;d<f;d+=3)i.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),a.fromBufferAttribute(e,d+2),h.subVectors(a,r),u.subVectors(i,r),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Te.fromBufferAttribute(t,e),Te.normalize(),t.setXYZ(e,Te.x,Te.y,Te.z)}toNonIndexed(){function t(o,c){const l=o.array,h=o.itemSize,u=o.normalized,d=new l.constructor(c.length*h);let f=0,g=0;for(let _=0,m=c.length;_<m;_++){o.isInterleavedBufferAttribute?f=c[_]*o.data.stride+o.offset:f=c[_]*h;for(let p=0;p<h;p++)d[g++]=l[f++]}return new xe(d,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new Re,n=this.index.array,i=this.attributes;for(const o in i){const c=i[o],l=t(c,n);e.setAttribute(o,l)}const r=this.morphAttributes;for(const o in r){const c=[],l=r[o];for(let h=0,u=l.length;h<u;h++){const d=l[h],f=t(d,n);c.push(f)}e.morphAttributes[o]=c}e.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let o=0,c=a.length;o<c;o++){const l=a[o];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){const t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const c=this.parameters;for(const l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const n=this.attributes;for(const c in n){const l=n[c];t.data.attributes[c]=l.toJSON(t.data)}const i={};let r=!1;for(const c in this.morphAttributes){const l=this.morphAttributes[c],h=[];for(let u=0,d=l.length;u<d;u++){const f=l[u];h.push(f.toJSON(t.data))}h.length>0&&(i[c]=h,r=!0)}r&&(t.data.morphAttributes=i,t.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));const o=this.boundingSphere;return o!==null&&(t.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const n=t.index;n!==null&&this.setIndex(n.clone(e));const i=t.attributes;for(const l in i){const h=i[l];this.setAttribute(l,h.clone(e))}const r=t.morphAttributes;for(const l in r){const h=[],u=r[l];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(e));this.morphAttributes[l]=h}this.morphTargetsRelative=t.morphTargetsRelative;const a=t.groups;for(let l=0,h=a.length;l<h;l++){const u=a[l];this.addGroup(u.start,u.count,u.materialIndex)}const o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());const c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Oo=new ie,Yn=new Jl,Ls=new Yi,Bo=new P,Ds=new P,Is=new P,Us=new P,Nr=new P,Ns=new P,zo=new P,Fs=new P;class nt extends pe{constructor(t=new Re,e=new kt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){const o=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){const n=this.geometry,i=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;e.fromBufferAttribute(i,t);const o=this.morphTargetInfluences;if(r&&o){Ns.set(0,0,0);for(let c=0,l=r.length;c<l;c++){const h=o[c],u=r[c];h!==0&&(Nr.fromBufferAttribute(u,t),a?Ns.addScaledVector(Nr,h):Ns.addScaledVector(Nr.sub(e),h))}e.add(Ns)}return e}raycast(t,e){const n=this.geometry,i=this.material,r=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Ls.copy(n.boundingSphere),Ls.applyMatrix4(r),Yn.copy(t.ray).recast(t.near),!(Ls.containsPoint(Yn.origin)===!1&&(Yn.intersectSphere(Ls,Bo)===null||Yn.origin.distanceToSquared(Bo)>(t.far-t.near)**2))&&(Oo.copy(r).invert(),Yn.copy(t.ray).applyMatrix4(Oo),!(n.boundingBox!==null&&Yn.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Yn)))}_computeIntersections(t,e,n){let i;const r=this.geometry,a=this.material,o=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,_=d.length;g<_;g++){const m=d[g],p=a[m.materialIndex],E=Math.max(m.start,f.start),w=Math.min(o.count,Math.min(m.start+m.count,f.start+f.count));for(let M=E,R=w;M<R;M+=3){const b=o.getX(M),A=o.getX(M+1),C=o.getX(M+2);i=Os(this,p,t,n,l,h,u,b,A,C),i&&(i.faceIndex=Math.floor(M/3),i.face.materialIndex=m.materialIndex,e.push(i))}}else{const g=Math.max(0,f.start),_=Math.min(o.count,f.start+f.count);for(let m=g,p=_;m<p;m+=3){const E=o.getX(m),w=o.getX(m+1),M=o.getX(m+2);i=Os(this,a,t,n,l,h,u,E,w,M),i&&(i.faceIndex=Math.floor(m/3),e.push(i))}}else if(c!==void 0)if(Array.isArray(a))for(let g=0,_=d.length;g<_;g++){const m=d[g],p=a[m.materialIndex],E=Math.max(m.start,f.start),w=Math.min(c.count,Math.min(m.start+m.count,f.start+f.count));for(let M=E,R=w;M<R;M+=3){const b=M,A=M+1,C=M+2;i=Os(this,p,t,n,l,h,u,b,A,C),i&&(i.faceIndex=Math.floor(M/3),i.face.materialIndex=m.materialIndex,e.push(i))}}else{const g=Math.max(0,f.start),_=Math.min(c.count,f.start+f.count);for(let m=g,p=_;m<p;m+=3){const E=m,w=m+1,M=m+2;i=Os(this,a,t,n,l,h,u,E,w,M),i&&(i.faceIndex=Math.floor(m/3),e.push(i))}}}}function qh(s,t,e,n,i,r,a,o){let c;if(t.side===Pe?c=n.intersectTriangle(a,r,i,!0,o):c=n.intersectTriangle(i,r,a,t.side===Pn,o),c===null)return null;Fs.copy(o),Fs.applyMatrix4(s.matrixWorld);const l=e.ray.origin.distanceTo(Fs);return l<e.near||l>e.far?null:{distance:l,point:Fs.clone(),object:s}}function Os(s,t,e,n,i,r,a,o,c,l){s.getVertexPosition(o,Ds),s.getVertexPosition(c,Is),s.getVertexPosition(l,Us);const h=qh(s,t,e,n,Ds,Is,Us,zo);if(h){const u=new P;tn.getBarycoord(zo,Ds,Is,Us,u),i&&(h.uv=tn.getInterpolatedAttribute(i,o,c,l,u,new Mt)),r&&(h.uv1=tn.getInterpolatedAttribute(r,o,c,l,u,new Mt)),a&&(h.normal=tn.getInterpolatedAttribute(a,o,c,l,u,new P),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));const d={a:o,b:c,c:l,normal:new P,materialIndex:0};tn.getNormal(Ds,Is,Us,d.normal),h.face=d,h.barycoord=u}return h}class ut extends Re{constructor(t=1,e=1,n=1,i=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:i,heightSegments:r,depthSegments:a};const o=this;i=Math.floor(i),r=Math.floor(r),a=Math.floor(a);const c=[],l=[],h=[],u=[];let d=0,f=0;g("z","y","x",-1,-1,n,e,t,a,r,0),g("z","y","x",1,-1,n,e,-t,a,r,1),g("x","z","y",1,1,t,n,e,i,a,2),g("x","z","y",1,-1,t,n,-e,i,a,3),g("x","y","z",1,-1,t,e,n,i,r,4),g("x","y","z",-1,-1,t,e,-n,i,r,5),this.setIndex(c),this.setAttribute("position",new le(l,3)),this.setAttribute("normal",new le(h,3)),this.setAttribute("uv",new le(u,2));function g(_,m,p,E,w,M,R,b,A,C,S){const v=M/A,L=R/C,k=M/2,B=R/2,H=b/2,X=A+1,W=C+1;let Z=0,G=0;const st=new P;for(let ft=0;ft<W;ft++){const St=ft*L-B;for(let Ot=0;Ot<X;Ot++){const se=Ot*v-k;st[_]=se*E,st[m]=St*w,st[p]=H,l.push(st.x,st.y,st.z),st[_]=0,st[m]=0,st[p]=b>0?1:-1,h.push(st.x,st.y,st.z),u.push(Ot/A),u.push(1-ft/C),Z+=1}}for(let ft=0;ft<C;ft++)for(let St=0;St<A;St++){const Ot=d+St+X*ft,se=d+St+X*(ft+1),Y=d+(St+1)+X*(ft+1),et=d+(St+1)+X*ft;c.push(Ot,se,et),c.push(se,Y,et),G+=6}o.addGroup(f,G,S),f+=G,d+=Z}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ut(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function Vi(s){const t={};for(const e in s){t[e]={};for(const n in s[e]){const i=s[e][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=i.clone():Array.isArray(i)?t[e][n]=i.slice():t[e][n]=i}}return t}function ze(s){const t={};for(let e=0;e<s.length;e++){const n=Vi(s[e]);for(const i in n)t[i]=n[i]}return t}function Yh(s){const t=[];for(let e=0;e<s.length;e++)t.push(s[e].clone());return t}function ic(s){const t=s.getRenderTarget();return t===null?s.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:$t.workingColorSpace}const ms={clone:Vi,merge:ze};var $h=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Kh=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Me extends li{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=$h,this.fragmentShader=Kh,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Vi(t.uniforms),this.uniformsGroups=Yh(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const i in this.uniforms){const a=this.uniforms[i].value;a&&a.isTexture?e.uniforms[i]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[i]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[i]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[i]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[i]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[i]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[i]={type:"m4",value:a.toArray()}:e.uniforms[i]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const n={};for(const i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}}class sc extends pe{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ie,this.projectionMatrix=new ie,this.projectionMatrixInverse=new ie,this.coordinateSystem=wn}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const On=new P,ko=new Mt,Ho=new Mt;class He extends sc{constructor(t=50,e=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=Gi*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(hs*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Gi*2*Math.atan(Math.tan(hs*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){On.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(On.x,On.y).multiplyScalar(-t/On.z),On.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(On.x,On.y).multiplyScalar(-t/On.z)}getViewSize(t,e){return this.getViewBounds(t,ko,Ho),e.subVectors(Ho,ko)}setViewOffset(t,e,n,i,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(hs*.5*this.fov)/this.zoom,n=2*e,i=this.aspect*n,r=-.5*i;const a=this.view;if(this.view!==null&&this.view.enabled){const c=a.fullWidth,l=a.fullHeight;r+=a.offsetX*i/c,e-=a.offsetY*n/l,i*=a.width/c,n*=a.height/l}const o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+i,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const yi=-90,Si=1;class Zh extends pe{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const i=new He(yi,Si,t,e);i.layers=this.layers,this.add(i);const r=new He(yi,Si,t,e);r.layers=this.layers,this.add(r);const a=new He(yi,Si,t,e);a.layers=this.layers,this.add(a);const o=new He(yi,Si,t,e);o.layers=this.layers,this.add(o);const c=new He(yi,Si,t,e);c.layers=this.layers,this.add(c);const l=new He(yi,Si,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[n,i,r,a,o,c]=e;for(const l of e)this.remove(l);if(t===wn)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===rr)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[r,a,o,c,l,h]=this.children,u=t.getRenderTarget(),d=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;const _=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,i),t.render(e,r),t.setRenderTarget(n,1,i),t.render(e,a),t.setRenderTarget(n,2,i),t.render(e,o),t.setRenderTarget(n,3,i),t.render(e,c),t.setRenderTarget(n,4,i),t.render(e,l),n.texture.generateMipmaps=_,t.setRenderTarget(n,5,i),t.render(e,h),t.setRenderTarget(u,d,f),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}}class to extends Fe{constructor(t,e,n,i,r,a,o,c,l,h){t=t!==void 0?t:[],e=e!==void 0?e:Oi,super(t,e,n,i,r,a,o,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class jh extends un{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const n={width:t,height:t,depth:1},i=[n,n,n,n,n,n];this.texture=new to(i,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:hn}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new ut(5,5,5),r=new Me({name:"CubemapFromEquirect",uniforms:Vi(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Pe,blending:bn});r.uniforms.tEquirect.value=e;const a=new nt(i,r),o=e.minFilter;return e.minFilter===Bn&&(e.minFilter=hn),new Zh(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e,n,i){const r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,i);t.setRenderTarget(r)}}class Jh extends pe{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new mn,this.environmentIntensity=1,this.environmentRotation=new mn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}class Qh{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=za,this.updateRanges=[],this.version=0,this.uuid=An()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let i=0,r=this.stride;i<r;i++)this.array[t+i]=e.array[n+i];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=An()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(e,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=An()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const Be=new P;class or{constructor(t,e,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=i}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)Be.fromBufferAttribute(this,e),Be.applyMatrix4(t),this.setXYZ(e,Be.x,Be.y,Be.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Be.fromBufferAttribute(this,e),Be.applyNormalMatrix(t),this.setXYZ(e,Be.x,Be.y,Be.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Be.fromBufferAttribute(this,e),Be.transformDirection(t),this.setXYZ(e,Be.x,Be.y,Be.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=cn(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=ee(n,this.array)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=ee(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=ee(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=ee(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=ee(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=cn(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=cn(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=cn(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=cn(e,this.array)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=ee(e,this.array),n=ee(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=ee(e,this.array),n=ee(n,this.array),i=ee(i,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=i,this}setXYZW(t,e,n,i,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=ee(e,this.array),n=ee(n,this.array),i=ee(i,this.array),r=ee(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=i,this.data.array[t+3]=r,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[i+r])}return new xe(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new or(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[i+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class hr extends li{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Q(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}let Ei;const ns=new P,wi=new P,bi=new P,Ti=new Mt,is=new Mt,rc=new ie,Bs=new P,ss=new P,zs=new P,Go=new Mt,Fr=new Mt,Vo=new Mt;class eo extends pe{constructor(t=new hr){if(super(),this.isSprite=!0,this.type="Sprite",Ei===void 0){Ei=new Re;const e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Qh(e,5);Ei.setIndex([0,1,2,0,2,3]),Ei.setAttribute("position",new or(n,3,0,!1)),Ei.setAttribute("uv",new or(n,2,3,!1))}this.geometry=Ei,this.material=t,this.center=new Mt(.5,.5)}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),wi.setFromMatrixScale(this.matrixWorld),rc.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),bi.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&wi.multiplyScalar(-bi.z);const n=this.material.rotation;let i,r;n!==0&&(r=Math.cos(n),i=Math.sin(n));const a=this.center;ks(Bs.set(-.5,-.5,0),bi,a,wi,i,r),ks(ss.set(.5,-.5,0),bi,a,wi,i,r),ks(zs.set(.5,.5,0),bi,a,wi,i,r),Go.set(0,0),Fr.set(1,0),Vo.set(1,1);let o=t.ray.intersectTriangle(Bs,ss,zs,!1,ns);if(o===null&&(ks(ss.set(-.5,.5,0),bi,a,wi,i,r),Fr.set(0,1),o=t.ray.intersectTriangle(Bs,zs,ss,!1,ns),o===null))return;const c=t.ray.origin.distanceTo(ns);c<t.near||c>t.far||e.push({distance:c,point:ns.clone(),uv:tn.getInterpolation(ns,Bs,ss,zs,Go,Fr,Vo,new Mt),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}}function ks(s,t,e,n,i,r){Ti.subVectors(s,e).addScalar(.5).multiply(n),i!==void 0?(is.x=r*Ti.x-i*Ti.y,is.y=i*Ti.x+r*Ti.y):is.copy(Ti),s.copy(t),s.x+=is.x,s.y+=is.y,s.applyMatrix4(rc)}class ac extends Fe{constructor(t=null,e=1,n=1,i,r,a,o,c,l=$e,h=$e,u,d){super(null,a,o,c,l,h,i,r,u,d),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Wo extends xe{constructor(t,e,n,i=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const Ai=new ie,Xo=new ie,Hs=[],qo=new oi,tu=new ie,rs=new nt,as=new Yi;class eu extends nt{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Wo(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,tu)}computeBoundingBox(){const t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new oi),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Ai),qo.copy(t.boundingBox).applyMatrix4(Ai),this.boundingBox.union(qo)}computeBoundingSphere(){const t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Yi),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Ai),as.copy(t.boundingSphere).applyMatrix4(Ai),this.boundingSphere.union(as)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){const n=e.morphTargetInfluences,i=this.morphTexture.source.data.data,r=n.length+1,a=t*r+1;for(let o=0;o<n.length;o++)n[o]=i[a+o]}raycast(t,e){const n=this.matrixWorld,i=this.count;if(rs.geometry=this.geometry,rs.material=this.material,rs.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),as.copy(this.boundingSphere),as.applyMatrix4(n),t.ray.intersectsSphere(as)!==!1))for(let r=0;r<i;r++){this.getMatrixAt(r,Ai),Xo.multiplyMatrices(n,Ai),rs.matrixWorld=Xo,rs.raycast(t,Hs);for(let a=0,o=Hs.length;a<o;a++){const c=Hs[a];c.instanceId=r,c.object=this,e.push(c)}Hs.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new Wo(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){const n=e.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new ac(new Float32Array(i*this.count),i,this.count,Ka,fn));const r=this.morphTexture.source.data.data;let a=0;for(let l=0;l<n.length;l++)a+=n[l];const o=this.geometry.morphTargetsRelative?1:1-a,c=i*t;r[c]=o,r.set(n,c+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}}const Or=new P,nu=new P,iu=new Ut;class Jn{constructor(t=new P(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,i){return this.normal.set(t,e,n),this.constant=i,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){const i=Or.subVectors(n,e).cross(nu.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(i,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const n=t.delta(Or),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const r=-(t.start.dot(this.normal)+this.constant)/i;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){const e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const n=e||iu.getNormalMatrix(t),i=this.coplanarPoint(Or).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const $n=new Yi,Gs=new P;class no{constructor(t=new Jn,e=new Jn,n=new Jn,i=new Jn,r=new Jn,a=new Jn){this.planes=[t,e,n,i,r,a]}set(t,e,n,i,r,a){const o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(i),o[4].copy(r),o[5].copy(a),this}copy(t){const e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=wn){const n=this.planes,i=t.elements,r=i[0],a=i[1],o=i[2],c=i[3],l=i[4],h=i[5],u=i[6],d=i[7],f=i[8],g=i[9],_=i[10],m=i[11],p=i[12],E=i[13],w=i[14],M=i[15];if(n[0].setComponents(c-r,d-l,m-f,M-p).normalize(),n[1].setComponents(c+r,d+l,m+f,M+p).normalize(),n[2].setComponents(c+a,d+h,m+g,M+E).normalize(),n[3].setComponents(c-a,d-h,m-g,M-E).normalize(),n[4].setComponents(c-o,d-u,m-_,M-w).normalize(),e===wn)n[5].setComponents(c+o,d+u,m+_,M+w).normalize();else if(e===rr)n[5].setComponents(o,u,_,w).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),$n.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),$n.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere($n)}intersectsSprite(t){return $n.center.set(0,0,0),$n.radius=.7071067811865476,$n.applyMatrix4(t.matrixWorld),this.intersectsSphere($n)}intersectsSphere(t){const e=this.planes,n=t.center,i=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<i)return!1;return!0}intersectsBox(t){const e=this.planes;for(let n=0;n<6;n++){const i=e[n];if(Gs.x=i.normal.x>0?t.max.x:t.min.x,Gs.y=i.normal.y>0?t.max.y:t.min.y,Gs.z=i.normal.z>0?t.max.z:t.min.z,i.distanceToPoint(Gs)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class su extends li{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Q(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}const Yo=new ie,ka=new Jl,Vs=new Yi,Ws=new P;class oc extends pe{constructor(t=new Re,e=new su){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){const n=this.geometry,i=this.matrixWorld,r=t.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Vs.copy(n.boundingSphere),Vs.applyMatrix4(i),Vs.radius+=r,t.ray.intersectsSphere(Vs)===!1)return;Yo.copy(i).invert(),ka.copy(t.ray).applyMatrix4(Yo);const o=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,l=n.index,u=n.attributes.position;if(l!==null){const d=Math.max(0,a.start),f=Math.min(l.count,a.start+a.count);for(let g=d,_=f;g<_;g++){const m=l.getX(g);Ws.fromBufferAttribute(u,m),$o(Ws,m,c,i,t,e,this)}}else{const d=Math.max(0,a.start),f=Math.min(u.count,a.start+a.count);for(let g=d,_=f;g<_;g++)Ws.fromBufferAttribute(u,g),$o(Ws,g,c,i,t,e,this)}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){const o=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}}function $o(s,t,e,n,i,r,a){const o=ka.distanceSqToPoint(s);if(o<e){const c=new P;ka.closestPointToPoint(s,c),c.applyMatrix4(n);const l=i.ray.origin.distanceTo(c);if(l<i.near||l>i.far)return;r.push({distance:l,distanceToRay:Math.sqrt(o),point:c,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}class Ye extends pe{constructor(){super(),this.isGroup=!0,this.type="Group"}}class $i extends Fe{constructor(t,e,n,i,r,a,o,c,l){super(t,e,n,i,r,a,o,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}}class lc extends Fe{constructor(t,e,n,i,r,a,o,c,l,h=Ii){if(h!==Ii&&h!==ki)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===Ii&&(n=ri),n===void 0&&h===ki&&(n=zi),super(null,i,r,a,o,c,h,n,l),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=o!==void 0?o:$e,this.minFilter=c!==void 0?c:$e,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}class zn extends Re{constructor(t=1,e=32,n=0,i=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:i},e=Math.max(3,e);const r=[],a=[],o=[],c=[],l=new P,h=new Mt;a.push(0,0,0),o.push(0,0,1),c.push(.5,.5);for(let u=0,d=3;u<=e;u++,d+=3){const f=n+u/e*i;l.x=t*Math.cos(f),l.y=t*Math.sin(f),a.push(l.x,l.y,l.z),o.push(0,0,1),h.x=(a[d]/t+1)/2,h.y=(a[d+1]/t+1)/2,c.push(h.x,h.y)}for(let u=1;u<=e;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new le(a,3)),this.setAttribute("normal",new le(o,3)),this.setAttribute("uv",new le(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new zn(t.radius,t.segments,t.thetaStart,t.thetaLength)}}class ae extends Re{constructor(t=1,e=1,n=1,i=32,r=1,a=!1,o=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:i,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:c};const l=this;i=Math.floor(i),r=Math.floor(r);const h=[],u=[],d=[],f=[];let g=0;const _=[],m=n/2;let p=0;E(),a===!1&&(t>0&&w(!0),e>0&&w(!1)),this.setIndex(h),this.setAttribute("position",new le(u,3)),this.setAttribute("normal",new le(d,3)),this.setAttribute("uv",new le(f,2));function E(){const M=new P,R=new P;let b=0;const A=(e-t)/n;for(let C=0;C<=r;C++){const S=[],v=C/r,L=v*(e-t)+t;for(let k=0;k<=i;k++){const B=k/i,H=B*c+o,X=Math.sin(H),W=Math.cos(H);R.x=L*X,R.y=-v*n+m,R.z=L*W,u.push(R.x,R.y,R.z),M.set(X,A,W).normalize(),d.push(M.x,M.y,M.z),f.push(B,1-v),S.push(g++)}_.push(S)}for(let C=0;C<i;C++)for(let S=0;S<r;S++){const v=_[S][C],L=_[S+1][C],k=_[S+1][C+1],B=_[S][C+1];(t>0||S!==0)&&(h.push(v,L,B),b+=3),(e>0||S!==r-1)&&(h.push(L,k,B),b+=3)}l.addGroup(p,b,0),p+=b}function w(M){const R=g,b=new Mt,A=new P;let C=0;const S=M===!0?t:e,v=M===!0?1:-1;for(let k=1;k<=i;k++)u.push(0,m*v,0),d.push(0,v,0),f.push(.5,.5),g++;const L=g;for(let k=0;k<=i;k++){const H=k/i*c+o,X=Math.cos(H),W=Math.sin(H);A.x=S*W,A.y=m*v,A.z=S*X,u.push(A.x,A.y,A.z),d.push(0,v,0),b.x=X*.5+.5,b.y=W*.5*v+.5,f.push(b.x,b.y),g++}for(let k=0;k<i;k++){const B=R+k,H=L+k;M===!0?h.push(H,H+1,B):h.push(H+1,H,B),C+=3}l.addGroup(p,C,M===!0?1:2),p+=C}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ae(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Gn extends ae{constructor(t=1,e=1,n=32,i=1,r=!1,a=0,o=Math.PI*2){super(0,t,e,n,i,r,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:i,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(t){return new Gn(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class vs extends Re{constructor(t=[],e=[],n=1,i=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:i};const r=[],a=[];o(i),l(n),h(),this.setAttribute("position",new le(r,3)),this.setAttribute("normal",new le(r.slice(),3)),this.setAttribute("uv",new le(a,2)),i===0?this.computeVertexNormals():this.normalizeNormals();function o(E){const w=new P,M=new P,R=new P;for(let b=0;b<e.length;b+=3)f(e[b+0],w),f(e[b+1],M),f(e[b+2],R),c(w,M,R,E)}function c(E,w,M,R){const b=R+1,A=[];for(let C=0;C<=b;C++){A[C]=[];const S=E.clone().lerp(M,C/b),v=w.clone().lerp(M,C/b),L=b-C;for(let k=0;k<=L;k++)k===0&&C===b?A[C][k]=S:A[C][k]=S.clone().lerp(v,k/L)}for(let C=0;C<b;C++)for(let S=0;S<2*(b-C)-1;S++){const v=Math.floor(S/2);S%2===0?(d(A[C][v+1]),d(A[C+1][v]),d(A[C][v])):(d(A[C][v+1]),d(A[C+1][v+1]),d(A[C+1][v]))}}function l(E){const w=new P;for(let M=0;M<r.length;M+=3)w.x=r[M+0],w.y=r[M+1],w.z=r[M+2],w.normalize().multiplyScalar(E),r[M+0]=w.x,r[M+1]=w.y,r[M+2]=w.z}function h(){const E=new P;for(let w=0;w<r.length;w+=3){E.x=r[w+0],E.y=r[w+1],E.z=r[w+2];const M=m(E)/2/Math.PI+.5,R=p(E)/Math.PI+.5;a.push(M,1-R)}g(),u()}function u(){for(let E=0;E<a.length;E+=6){const w=a[E+0],M=a[E+2],R=a[E+4],b=Math.max(w,M,R),A=Math.min(w,M,R);b>.9&&A<.1&&(w<.2&&(a[E+0]+=1),M<.2&&(a[E+2]+=1),R<.2&&(a[E+4]+=1))}}function d(E){r.push(E.x,E.y,E.z)}function f(E,w){const M=E*3;w.x=t[M+0],w.y=t[M+1],w.z=t[M+2]}function g(){const E=new P,w=new P,M=new P,R=new P,b=new Mt,A=new Mt,C=new Mt;for(let S=0,v=0;S<r.length;S+=9,v+=6){E.set(r[S+0],r[S+1],r[S+2]),w.set(r[S+3],r[S+4],r[S+5]),M.set(r[S+6],r[S+7],r[S+8]),b.set(a[v+0],a[v+1]),A.set(a[v+2],a[v+3]),C.set(a[v+4],a[v+5]),R.copy(E).add(w).add(M).divideScalar(3);const L=m(R);_(b,v+0,E,L),_(A,v+2,w,L),_(C,v+4,M,L)}}function _(E,w,M,R){R<0&&E.x===1&&(a[w]=E.x-1),M.x===0&&M.z===0&&(a[w]=R/2/Math.PI+.5)}function m(E){return Math.atan2(E.z,-E.x)}function p(E){return Math.atan2(-E.y,Math.sqrt(E.x*E.x+E.z*E.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new vs(t.vertices,t.indices,t.radius,t.details)}}class gs extends vs{constructor(t=1,e=0){const n=(1+Math.sqrt(5))/2,i=1/n,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-i,-n,0,-i,n,0,i,-n,0,i,n,-i,-n,0,-i,n,0,i,-n,0,i,n,0,-n,0,-i,n,0,-i,-n,0,i,n,0,i],a=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,a,t,e),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new gs(t.radius,t.detail)}}class io extends vs{constructor(t=1,e=0){const n=(1+Math.sqrt(5))/2,i=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(i,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new io(t.radius,t.detail)}}class ur extends vs{constructor(t=1,e=0){const n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],i=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,i,t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new ur(t.radius,t.detail)}}class ai extends Re{constructor(t=1,e=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:i};const r=t/2,a=e/2,o=Math.floor(n),c=Math.floor(i),l=o+1,h=c+1,u=t/o,d=e/c,f=[],g=[],_=[],m=[];for(let p=0;p<h;p++){const E=p*d-a;for(let w=0;w<l;w++){const M=w*u-r;g.push(M,-E,0),_.push(0,0,1),m.push(w/o),m.push(1-p/c)}}for(let p=0;p<c;p++)for(let E=0;E<o;E++){const w=E+l*p,M=E+l*(p+1),R=E+1+l*(p+1),b=E+1+l*p;f.push(w,M,b),f.push(M,R,b)}this.setIndex(f),this.setAttribute("position",new le(g,3)),this.setAttribute("normal",new le(_,3)),this.setAttribute("uv",new le(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ai(t.width,t.height,t.widthSegments,t.heightSegments)}}class so extends Re{constructor(t=.5,e=1,n=32,i=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:i,thetaStart:r,thetaLength:a},n=Math.max(3,n),i=Math.max(1,i);const o=[],c=[],l=[],h=[];let u=t;const d=(e-t)/i,f=new P,g=new Mt;for(let _=0;_<=i;_++){for(let m=0;m<=n;m++){const p=r+m/n*a;f.x=u*Math.cos(p),f.y=u*Math.sin(p),c.push(f.x,f.y,f.z),l.push(0,0,1),g.x=(f.x/e+1)/2,g.y=(f.y/e+1)/2,h.push(g.x,g.y)}u+=d}for(let _=0;_<i;_++){const m=_*(n+1);for(let p=0;p<n;p++){const E=p+m,w=E,M=E+n+1,R=E+n+2,b=E+1;o.push(w,M,b),o.push(M,R,b)}}this.setIndex(o),this.setAttribute("position",new le(c,3)),this.setAttribute("normal",new le(l,3)),this.setAttribute("uv",new le(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new so(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}}class oe extends Re{constructor(t=1,e=32,n=16,i=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:i,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));const c=Math.min(a+o,Math.PI);let l=0;const h=[],u=new P,d=new P,f=[],g=[],_=[],m=[];for(let p=0;p<=n;p++){const E=[],w=p/n;let M=0;p===0&&a===0?M=.5/e:p===n&&c===Math.PI&&(M=-.5/e);for(let R=0;R<=e;R++){const b=R/e;u.x=-t*Math.cos(i+b*r)*Math.sin(a+w*o),u.y=t*Math.cos(a+w*o),u.z=t*Math.sin(i+b*r)*Math.sin(a+w*o),g.push(u.x,u.y,u.z),d.copy(u).normalize(),_.push(d.x,d.y,d.z),m.push(b+M,1-w),E.push(l++)}h.push(E)}for(let p=0;p<n;p++)for(let E=0;E<e;E++){const w=h[p][E+1],M=h[p][E],R=h[p+1][E],b=h[p+1][E+1];(p!==0||a>0)&&f.push(w,M,b),(p!==n-1||c<Math.PI)&&f.push(M,R,b)}this.setIndex(f),this.setAttribute("position",new le(g,3)),this.setAttribute("normal",new le(_,3)),this.setAttribute("uv",new le(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new oe(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class pn extends Re{constructor(t=1,e=.4,n=12,i=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:i,arc:r},n=Math.floor(n),i=Math.floor(i);const a=[],o=[],c=[],l=[],h=new P,u=new P,d=new P;for(let f=0;f<=n;f++)for(let g=0;g<=i;g++){const _=g/i*r,m=f/n*Math.PI*2;u.x=(t+e*Math.cos(m))*Math.cos(_),u.y=(t+e*Math.cos(m))*Math.sin(_),u.z=e*Math.sin(m),o.push(u.x,u.y,u.z),h.x=t*Math.cos(_),h.y=t*Math.sin(_),d.subVectors(u,h).normalize(),c.push(d.x,d.y,d.z),l.push(g/i),l.push(f/n)}for(let f=1;f<=n;f++)for(let g=1;g<=i;g++){const _=(i+1)*f+g-1,m=(i+1)*(f-1)+g-1,p=(i+1)*(f-1)+g,E=(i+1)*f+g;a.push(_,m,E),a.push(m,p,E)}this.setIndex(a),this.setAttribute("position",new le(o,3)),this.setAttribute("normal",new le(c,3)),this.setAttribute("uv",new le(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new pn(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}}class ru extends Me{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class Zt extends li{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Q(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Q(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Yl,this.normalScale=new Mt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new mn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class au extends li{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=eh,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class ou extends li{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}class dr extends pe{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Q(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}}class lu extends dr{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(pe.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Q(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}}const Br=new ie,Ko=new P,Zo=new P;class ro{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Mt(512,512),this.map=null,this.mapPass=null,this.matrix=new ie,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new no,this._frameExtents=new Mt(1,1),this._viewportCount=1,this._viewports=[new ne(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,n=this.matrix;Ko.setFromMatrixPosition(t.matrixWorld),e.position.copy(Ko),Zo.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Zo),e.updateMatrixWorld(),Br.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Br),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Br)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}class cu extends ro{constructor(){super(new He(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1}updateMatrices(t){const e=this.camera,n=Gi*2*t.angle*this.focus,i=this.mapSize.width/this.mapSize.height,r=t.distance||e.far;(n!==e.fov||i!==e.aspect||r!==e.far)&&(e.fov=n,e.aspect=i,e.far=r,e.updateProjectionMatrix()),super.updateMatrices(t)}copy(t){return super.copy(t),this.focus=t.focus,this}}class hu extends dr{constructor(t,e,n=0,i=Math.PI/3,r=0,a=2){super(t,e),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(pe.DEFAULT_UP),this.updateMatrix(),this.target=new pe,this.distance=n,this.angle=i,this.penumbra=r,this.decay=a,this.map=null,this.shadow=new cu}get power(){return this.intensity*Math.PI}set power(t){this.intensity=t/Math.PI}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.angle=t.angle,this.penumbra=t.penumbra,this.decay=t.decay,this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}const jo=new ie,os=new P,zr=new P;class uu extends ro{constructor(){super(new He(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Mt(4,2),this._viewportCount=6,this._viewports=[new ne(2,1,1,1),new ne(0,1,1,1),new ne(3,1,1,1),new ne(1,1,1,1),new ne(3,0,1,1),new ne(1,0,1,1)],this._cubeDirections=[new P(1,0,0),new P(-1,0,0),new P(0,0,1),new P(0,0,-1),new P(0,1,0),new P(0,-1,0)],this._cubeUps=[new P(0,1,0),new P(0,1,0),new P(0,1,0),new P(0,1,0),new P(0,0,1),new P(0,0,-1)]}updateMatrices(t,e=0){const n=this.camera,i=this.matrix,r=t.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),os.setFromMatrixPosition(t.matrixWorld),n.position.copy(os),zr.copy(n.position),zr.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(zr),n.updateMatrixWorld(),i.makeTranslation(-os.x,-os.y,-os.z),jo.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(jo)}}class lr extends dr{constructor(t,e,n=0,i=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new uu}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}}class ao extends sc{constructor(t=-1,e=1,n=1,i=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=i,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,i,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2;let r=n-t,a=n+t,o=i+e,c=i-e;if(this.view!==null&&this.view.enabled){const l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,a=r+l*this.view.width,o-=h*this.view.offsetY,c=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}class du extends ro{constructor(){super(new ao(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class kr extends dr{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(pe.DEFAULT_UP),this.updateMatrix(),this.target=new pe,this.shadow=new du}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}class fu extends He{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}}class cc{constructor(t=!0){this.autoStart=t,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=Jo(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let t=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const e=Jo();t=(e-this.oldTime)/1e3,this.oldTime=e,this.elapsedTime+=t}return t}}function Jo(){return performance.now()}function Qo(s,t,e,n){const i=pu(n);switch(e){case Hl:return s*t;case Vl:return s*t;case Wl:return s*t*2;case Ka:return s*t/i.components*i.byteLength;case Za:return s*t/i.components*i.byteLength;case Xl:return s*t*2/i.components*i.byteLength;case ja:return s*t*2/i.components*i.byteLength;case Gl:return s*t*3/i.components*i.byteLength;case en:return s*t*4/i.components*i.byteLength;case Ja:return s*t*4/i.components*i.byteLength;case js:case Js:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case Qs:case tr:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case pa:case ga:return Math.max(s,16)*Math.max(t,8)/4;case fa:case ma:return Math.max(s,8)*Math.max(t,8)/2;case _a:case va:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case xa:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case Ma:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case ya:return Math.floor((s+4)/5)*Math.floor((t+3)/4)*16;case Sa:return Math.floor((s+4)/5)*Math.floor((t+4)/5)*16;case Ea:return Math.floor((s+5)/6)*Math.floor((t+4)/5)*16;case wa:return Math.floor((s+5)/6)*Math.floor((t+5)/6)*16;case ba:return Math.floor((s+7)/8)*Math.floor((t+4)/5)*16;case Ta:return Math.floor((s+7)/8)*Math.floor((t+5)/6)*16;case Aa:return Math.floor((s+7)/8)*Math.floor((t+7)/8)*16;case Ra:return Math.floor((s+9)/10)*Math.floor((t+4)/5)*16;case Ca:return Math.floor((s+9)/10)*Math.floor((t+5)/6)*16;case Pa:return Math.floor((s+9)/10)*Math.floor((t+7)/8)*16;case La:return Math.floor((s+9)/10)*Math.floor((t+9)/10)*16;case Da:return Math.floor((s+11)/12)*Math.floor((t+9)/10)*16;case Ia:return Math.floor((s+11)/12)*Math.floor((t+11)/12)*16;case er:case Ua:case Na:return Math.ceil(s/4)*Math.ceil(t/4)*16;case ql:case Fa:return Math.ceil(s/4)*Math.ceil(t/4)*8;case Oa:case Ba:return Math.ceil(s/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function pu(s){switch(s){case Ln:case Bl:return{byteLength:1,components:1};case ps:case zl:case Tn:return{byteLength:2,components:1};case Ya:case $a:return{byteLength:2,components:4};case ri:case qa:case fn:return{byteLength:4,components:1};case kl:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${s}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Wa}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Wa);/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function hc(){let s=null,t=!1,e=null,n=null;function i(r,a){e(r,a),n=s.requestAnimationFrame(i)}return{start:function(){t!==!0&&e!==null&&(n=s.requestAnimationFrame(i),t=!0)},stop:function(){s.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){s=r}}}function mu(s){const t=new WeakMap;function e(o,c){const l=o.array,h=o.usage,u=l.byteLength,d=s.createBuffer();s.bindBuffer(c,d),s.bufferData(c,l,h),o.onUploadCallback();let f;if(l instanceof Float32Array)f=s.FLOAT;else if(l instanceof Uint16Array)o.isFloat16BufferAttribute?f=s.HALF_FLOAT:f=s.UNSIGNED_SHORT;else if(l instanceof Int16Array)f=s.SHORT;else if(l instanceof Uint32Array)f=s.UNSIGNED_INT;else if(l instanceof Int32Array)f=s.INT;else if(l instanceof Int8Array)f=s.BYTE;else if(l instanceof Uint8Array)f=s.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)f=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:d,type:f,bytesPerElement:l.BYTES_PER_ELEMENT,version:o.version,size:u}}function n(o,c,l){const h=c.array,u=c.updateRanges;if(s.bindBuffer(l,o),u.length===0)s.bufferSubData(l,0,h);else{u.sort((f,g)=>f.start-g.start);let d=0;for(let f=1;f<u.length;f++){const g=u[d],_=u[f];_.start<=g.start+g.count+1?g.count=Math.max(g.count,_.start+_.count-g.start):(++d,u[d]=_)}u.length=d+1;for(let f=0,g=u.length;f<g;f++){const _=u[f];s.bufferSubData(l,_.start*h.BYTES_PER_ELEMENT,h,_.start,_.count)}c.clearUpdateRanges()}c.onUploadCallback()}function i(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);const c=t.get(o);c&&(s.deleteBuffer(c.buffer),t.delete(o))}function a(o,c){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const h=t.get(o);(!h||h.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const l=t.get(o);if(l===void 0)t.set(o,e(o,c));else if(l.version<o.version){if(l.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,o,c),l.version=o.version}}return{get:i,remove:r,update:a}}var gu=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,_u=`#ifdef USE_ALPHAHASH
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
#endif`,vu=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,xu=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Mu=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,yu=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Su=`#ifdef USE_AOMAP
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
#endif`,Eu=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,wu=`#ifdef USE_BATCHING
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
#endif`,bu=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Tu=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Au=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Ru=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Cu=`#ifdef USE_IRIDESCENCE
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
#endif`,Pu=`#ifdef USE_BUMPMAP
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
#endif`,Lu=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Du=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Iu=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Uu=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Nu=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Fu=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Ou=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Bu=`#if defined( USE_COLOR_ALPHA )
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
#endif`,zu=`#define PI 3.141592653589793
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
} // validated`,ku=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Hu=`vec3 transformedNormal = objectNormal;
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
#endif`,Gu=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Vu=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Wu=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Xu=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,qu="gl_FragColor = linearToOutputTexel( gl_FragColor );",Yu=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,$u=`#ifdef USE_ENVMAP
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
#endif`,Ku=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Zu=`#ifdef USE_ENVMAP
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
#endif`,ju=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Ju=`#ifdef USE_ENVMAP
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
#endif`,Qu=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,td=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,ed=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,nd=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,id=`#ifdef USE_GRADIENTMAP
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
}`,sd=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,rd=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,ad=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,od=`uniform bool receiveShadow;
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
#endif`,ld=`#ifdef USE_ENVMAP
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
#endif`,cd=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,hd=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,ud=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,dd=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,fd=`PhysicalMaterial material;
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
#endif`,pd=`struct PhysicalMaterial {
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
}`,md=`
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
#endif`,gd=`#if defined( RE_IndirectDiffuse )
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
#endif`,_d=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,vd=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,xd=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Md=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,yd=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Sd=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Ed=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,wd=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,bd=`#if defined( USE_POINTS_UV )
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
#endif`,Td=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Ad=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Rd=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Cd=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Pd=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Ld=`#ifdef USE_MORPHTARGETS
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
#endif`,Dd=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Id=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Ud=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Nd=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Fd=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Od=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Bd=`#ifdef USE_NORMALMAP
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
#endif`,zd=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,kd=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Hd=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Gd=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Vd=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Wd=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Xd=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,qd=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Yd=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,$d=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Kd=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Zd=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,jd=`#if NUM_SPOT_LIGHT_COORDS > 0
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
		return step( compare, unpackRGBAToDepth( texture2D( depths, uv ) ) );
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow (sampler2D shadow, vec2 uv, float compare ){
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		float hard_shadow = step( compare , distribution.x );
		if (hard_shadow != 1.0 ) {
			float distance = compare - distribution.x ;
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
#endif`,Jd=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Qd=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,tf=`float getShadowMask() {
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
}`,ef=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,nf=`#ifdef USE_SKINNING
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
#endif`,sf=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,rf=`#ifdef USE_SKINNING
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
#endif`,af=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,of=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,lf=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,cf=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,hf=`#ifdef USE_TRANSMISSION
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
#endif`,uf=`#ifdef USE_TRANSMISSION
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
#endif`,df=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ff=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,pf=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,mf=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const gf=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,_f=`uniform sampler2D t2D;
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
}`,vf=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,xf=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Mf=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,yf=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Sf=`#include <common>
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
}`,Ef=`#if DEPTH_PACKING == 3200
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
	float fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,wf=`#define DISTANCE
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
}`,bf=`#define DISTANCE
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
}`,Tf=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Af=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Rf=`uniform float scale;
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
}`,Cf=`uniform vec3 diffuse;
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
}`,Pf=`#include <common>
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
}`,Lf=`uniform vec3 diffuse;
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
}`,Df=`#define LAMBERT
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
}`,If=`#define LAMBERT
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
}`,Uf=`#define MATCAP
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
}`,Nf=`#define MATCAP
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
}`,Ff=`#define NORMAL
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
}`,Of=`#define NORMAL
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
}`,Bf=`#define PHONG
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
}`,zf=`#define PHONG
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
}`,kf=`#define STANDARD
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
}`,Hf=`#define STANDARD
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
}`,Gf=`#define TOON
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
}`,Vf=`#define TOON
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
}`,Wf=`uniform float size;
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
}`,Xf=`uniform vec3 diffuse;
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
}`,qf=`#include <common>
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
}`,Yf=`uniform vec3 color;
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
}`,$f=`uniform float rotation;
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
}`,Kf=`uniform vec3 diffuse;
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
}`,Ft={alphahash_fragment:gu,alphahash_pars_fragment:_u,alphamap_fragment:vu,alphamap_pars_fragment:xu,alphatest_fragment:Mu,alphatest_pars_fragment:yu,aomap_fragment:Su,aomap_pars_fragment:Eu,batching_pars_vertex:wu,batching_vertex:bu,begin_vertex:Tu,beginnormal_vertex:Au,bsdfs:Ru,iridescence_fragment:Cu,bumpmap_pars_fragment:Pu,clipping_planes_fragment:Lu,clipping_planes_pars_fragment:Du,clipping_planes_pars_vertex:Iu,clipping_planes_vertex:Uu,color_fragment:Nu,color_pars_fragment:Fu,color_pars_vertex:Ou,color_vertex:Bu,common:zu,cube_uv_reflection_fragment:ku,defaultnormal_vertex:Hu,displacementmap_pars_vertex:Gu,displacementmap_vertex:Vu,emissivemap_fragment:Wu,emissivemap_pars_fragment:Xu,colorspace_fragment:qu,colorspace_pars_fragment:Yu,envmap_fragment:$u,envmap_common_pars_fragment:Ku,envmap_pars_fragment:Zu,envmap_pars_vertex:ju,envmap_physical_pars_fragment:ld,envmap_vertex:Ju,fog_vertex:Qu,fog_pars_vertex:td,fog_fragment:ed,fog_pars_fragment:nd,gradientmap_pars_fragment:id,lightmap_pars_fragment:sd,lights_lambert_fragment:rd,lights_lambert_pars_fragment:ad,lights_pars_begin:od,lights_toon_fragment:cd,lights_toon_pars_fragment:hd,lights_phong_fragment:ud,lights_phong_pars_fragment:dd,lights_physical_fragment:fd,lights_physical_pars_fragment:pd,lights_fragment_begin:md,lights_fragment_maps:gd,lights_fragment_end:_d,logdepthbuf_fragment:vd,logdepthbuf_pars_fragment:xd,logdepthbuf_pars_vertex:Md,logdepthbuf_vertex:yd,map_fragment:Sd,map_pars_fragment:Ed,map_particle_fragment:wd,map_particle_pars_fragment:bd,metalnessmap_fragment:Td,metalnessmap_pars_fragment:Ad,morphinstance_vertex:Rd,morphcolor_vertex:Cd,morphnormal_vertex:Pd,morphtarget_pars_vertex:Ld,morphtarget_vertex:Dd,normal_fragment_begin:Id,normal_fragment_maps:Ud,normal_pars_fragment:Nd,normal_pars_vertex:Fd,normal_vertex:Od,normalmap_pars_fragment:Bd,clearcoat_normal_fragment_begin:zd,clearcoat_normal_fragment_maps:kd,clearcoat_pars_fragment:Hd,iridescence_pars_fragment:Gd,opaque_fragment:Vd,packing:Wd,premultiplied_alpha_fragment:Xd,project_vertex:qd,dithering_fragment:Yd,dithering_pars_fragment:$d,roughnessmap_fragment:Kd,roughnessmap_pars_fragment:Zd,shadowmap_pars_fragment:jd,shadowmap_pars_vertex:Jd,shadowmap_vertex:Qd,shadowmask_pars_fragment:tf,skinbase_vertex:ef,skinning_pars_vertex:nf,skinning_vertex:sf,skinnormal_vertex:rf,specularmap_fragment:af,specularmap_pars_fragment:of,tonemapping_fragment:lf,tonemapping_pars_fragment:cf,transmission_fragment:hf,transmission_pars_fragment:uf,uv_pars_fragment:df,uv_pars_vertex:ff,uv_vertex:pf,worldpos_vertex:mf,background_vert:gf,background_frag:_f,backgroundCube_vert:vf,backgroundCube_frag:xf,cube_vert:Mf,cube_frag:yf,depth_vert:Sf,depth_frag:Ef,distanceRGBA_vert:wf,distanceRGBA_frag:bf,equirect_vert:Tf,equirect_frag:Af,linedashed_vert:Rf,linedashed_frag:Cf,meshbasic_vert:Pf,meshbasic_frag:Lf,meshlambert_vert:Df,meshlambert_frag:If,meshmatcap_vert:Uf,meshmatcap_frag:Nf,meshnormal_vert:Ff,meshnormal_frag:Of,meshphong_vert:Bf,meshphong_frag:zf,meshphysical_vert:kf,meshphysical_frag:Hf,meshtoon_vert:Gf,meshtoon_frag:Vf,points_vert:Wf,points_frag:Xf,shadow_vert:qf,shadow_frag:Yf,sprite_vert:$f,sprite_frag:Kf},it={common:{diffuse:{value:new Q(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ut},alphaMap:{value:null},alphaMapTransform:{value:new Ut},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ut}},envmap:{envMap:{value:null},envMapRotation:{value:new Ut},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ut}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ut}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ut},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ut},normalScale:{value:new Mt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ut},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ut}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ut}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ut}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Q(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Q(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ut},alphaTest:{value:0},uvTransform:{value:new Ut}},sprite:{diffuse:{value:new Q(16777215)},opacity:{value:1},center:{value:new Mt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ut},alphaMap:{value:null},alphaMapTransform:{value:new Ut},alphaTest:{value:0}}},dn={basic:{uniforms:ze([it.common,it.specularmap,it.envmap,it.aomap,it.lightmap,it.fog]),vertexShader:Ft.meshbasic_vert,fragmentShader:Ft.meshbasic_frag},lambert:{uniforms:ze([it.common,it.specularmap,it.envmap,it.aomap,it.lightmap,it.emissivemap,it.bumpmap,it.normalmap,it.displacementmap,it.fog,it.lights,{emissive:{value:new Q(0)}}]),vertexShader:Ft.meshlambert_vert,fragmentShader:Ft.meshlambert_frag},phong:{uniforms:ze([it.common,it.specularmap,it.envmap,it.aomap,it.lightmap,it.emissivemap,it.bumpmap,it.normalmap,it.displacementmap,it.fog,it.lights,{emissive:{value:new Q(0)},specular:{value:new Q(1118481)},shininess:{value:30}}]),vertexShader:Ft.meshphong_vert,fragmentShader:Ft.meshphong_frag},standard:{uniforms:ze([it.common,it.envmap,it.aomap,it.lightmap,it.emissivemap,it.bumpmap,it.normalmap,it.displacementmap,it.roughnessmap,it.metalnessmap,it.fog,it.lights,{emissive:{value:new Q(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ft.meshphysical_vert,fragmentShader:Ft.meshphysical_frag},toon:{uniforms:ze([it.common,it.aomap,it.lightmap,it.emissivemap,it.bumpmap,it.normalmap,it.displacementmap,it.gradientmap,it.fog,it.lights,{emissive:{value:new Q(0)}}]),vertexShader:Ft.meshtoon_vert,fragmentShader:Ft.meshtoon_frag},matcap:{uniforms:ze([it.common,it.bumpmap,it.normalmap,it.displacementmap,it.fog,{matcap:{value:null}}]),vertexShader:Ft.meshmatcap_vert,fragmentShader:Ft.meshmatcap_frag},points:{uniforms:ze([it.points,it.fog]),vertexShader:Ft.points_vert,fragmentShader:Ft.points_frag},dashed:{uniforms:ze([it.common,it.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ft.linedashed_vert,fragmentShader:Ft.linedashed_frag},depth:{uniforms:ze([it.common,it.displacementmap]),vertexShader:Ft.depth_vert,fragmentShader:Ft.depth_frag},normal:{uniforms:ze([it.common,it.bumpmap,it.normalmap,it.displacementmap,{opacity:{value:1}}]),vertexShader:Ft.meshnormal_vert,fragmentShader:Ft.meshnormal_frag},sprite:{uniforms:ze([it.sprite,it.fog]),vertexShader:Ft.sprite_vert,fragmentShader:Ft.sprite_frag},background:{uniforms:{uvTransform:{value:new Ut},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ft.background_vert,fragmentShader:Ft.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ut}},vertexShader:Ft.backgroundCube_vert,fragmentShader:Ft.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ft.cube_vert,fragmentShader:Ft.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ft.equirect_vert,fragmentShader:Ft.equirect_frag},distanceRGBA:{uniforms:ze([it.common,it.displacementmap,{referencePosition:{value:new P},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ft.distanceRGBA_vert,fragmentShader:Ft.distanceRGBA_frag},shadow:{uniforms:ze([it.lights,it.fog,{color:{value:new Q(0)},opacity:{value:1}}]),vertexShader:Ft.shadow_vert,fragmentShader:Ft.shadow_frag}};dn.physical={uniforms:ze([dn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ut},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ut},clearcoatNormalScale:{value:new Mt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ut},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ut},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ut},sheen:{value:0},sheenColor:{value:new Q(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ut},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ut},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ut},transmissionSamplerSize:{value:new Mt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ut},attenuationDistance:{value:0},attenuationColor:{value:new Q(0)},specularColor:{value:new Q(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ut},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ut},anisotropyVector:{value:new Mt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ut}}]),vertexShader:Ft.meshphysical_vert,fragmentShader:Ft.meshphysical_frag};const Xs={r:0,b:0,g:0},Kn=new mn,Zf=new ie;function jf(s,t,e,n,i,r,a){const o=new Q(0);let c=r===!0?0:1,l,h,u=null,d=0,f=null;function g(w){let M=w.isScene===!0?w.background:null;return M&&M.isTexture&&(M=(w.backgroundBlurriness>0?e:t).get(M)),M}function _(w){let M=!1;const R=g(w);R===null?p(o,c):R&&R.isColor&&(p(R,1),M=!0);const b=s.xr.getEnvironmentBlendMode();b==="additive"?n.buffers.color.setClear(0,0,0,1,a):b==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(s.autoClear||M)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function m(w,M){const R=g(M);R&&(R.isCubeTexture||R.mapping===cr)?(h===void 0&&(h=new nt(new ut(1,1,1),new Me({name:"BackgroundCubeMaterial",uniforms:Vi(dn.backgroundCube.uniforms),vertexShader:dn.backgroundCube.vertexShader,fragmentShader:dn.backgroundCube.fragmentShader,side:Pe,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(b,A,C){this.matrixWorld.copyPosition(C.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(h)),Kn.copy(M.backgroundRotation),Kn.x*=-1,Kn.y*=-1,Kn.z*=-1,R.isCubeTexture&&R.isRenderTargetTexture===!1&&(Kn.y*=-1,Kn.z*=-1),h.material.uniforms.envMap.value=R,h.material.uniforms.flipEnvMap.value=R.isCubeTexture&&R.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(Zf.makeRotationFromEuler(Kn)),h.material.toneMapped=$t.getTransfer(R.colorSpace)!==te,(u!==R||d!==R.version||f!==s.toneMapping)&&(h.material.needsUpdate=!0,u=R,d=R.version,f=s.toneMapping),h.layers.enableAll(),w.unshift(h,h.geometry,h.material,0,0,null)):R&&R.isTexture&&(l===void 0&&(l=new nt(new ai(2,2),new Me({name:"BackgroundMaterial",uniforms:Vi(dn.background.uniforms),vertexShader:dn.background.vertexShader,fragmentShader:dn.background.fragmentShader,side:Pn,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=R,l.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,l.material.toneMapped=$t.getTransfer(R.colorSpace)!==te,R.matrixAutoUpdate===!0&&R.updateMatrix(),l.material.uniforms.uvTransform.value.copy(R.matrix),(u!==R||d!==R.version||f!==s.toneMapping)&&(l.material.needsUpdate=!0,u=R,d=R.version,f=s.toneMapping),l.layers.enableAll(),w.unshift(l,l.geometry,l.material,0,0,null))}function p(w,M){w.getRGB(Xs,ic(s)),n.buffers.color.setClear(Xs.r,Xs.g,Xs.b,M,a)}function E(){h!==void 0&&(h.geometry.dispose(),h.material.dispose()),l!==void 0&&(l.geometry.dispose(),l.material.dispose())}return{getClearColor:function(){return o},setClearColor:function(w,M=1){o.set(w),c=M,p(o,c)},getClearAlpha:function(){return c},setClearAlpha:function(w){c=w,p(o,c)},render:_,addToRenderList:m,dispose:E}}function Jf(s,t){const e=s.getParameter(s.MAX_VERTEX_ATTRIBS),n={},i=d(null);let r=i,a=!1;function o(v,L,k,B,H){let X=!1;const W=u(B,k,L);r!==W&&(r=W,l(r.object)),X=f(v,B,k,H),X&&g(v,B,k,H),H!==null&&t.update(H,s.ELEMENT_ARRAY_BUFFER),(X||a)&&(a=!1,M(v,L,k,B),H!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,t.get(H).buffer))}function c(){return s.createVertexArray()}function l(v){return s.bindVertexArray(v)}function h(v){return s.deleteVertexArray(v)}function u(v,L,k){const B=k.wireframe===!0;let H=n[v.id];H===void 0&&(H={},n[v.id]=H);let X=H[L.id];X===void 0&&(X={},H[L.id]=X);let W=X[B];return W===void 0&&(W=d(c()),X[B]=W),W}function d(v){const L=[],k=[],B=[];for(let H=0;H<e;H++)L[H]=0,k[H]=0,B[H]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:L,enabledAttributes:k,attributeDivisors:B,object:v,attributes:{},index:null}}function f(v,L,k,B){const H=r.attributes,X=L.attributes;let W=0;const Z=k.getAttributes();for(const G in Z)if(Z[G].location>=0){const ft=H[G];let St=X[G];if(St===void 0&&(G==="instanceMatrix"&&v.instanceMatrix&&(St=v.instanceMatrix),G==="instanceColor"&&v.instanceColor&&(St=v.instanceColor)),ft===void 0||ft.attribute!==St||St&&ft.data!==St.data)return!0;W++}return r.attributesNum!==W||r.index!==B}function g(v,L,k,B){const H={},X=L.attributes;let W=0;const Z=k.getAttributes();for(const G in Z)if(Z[G].location>=0){let ft=X[G];ft===void 0&&(G==="instanceMatrix"&&v.instanceMatrix&&(ft=v.instanceMatrix),G==="instanceColor"&&v.instanceColor&&(ft=v.instanceColor));const St={};St.attribute=ft,ft&&ft.data&&(St.data=ft.data),H[G]=St,W++}r.attributes=H,r.attributesNum=W,r.index=B}function _(){const v=r.newAttributes;for(let L=0,k=v.length;L<k;L++)v[L]=0}function m(v){p(v,0)}function p(v,L){const k=r.newAttributes,B=r.enabledAttributes,H=r.attributeDivisors;k[v]=1,B[v]===0&&(s.enableVertexAttribArray(v),B[v]=1),H[v]!==L&&(s.vertexAttribDivisor(v,L),H[v]=L)}function E(){const v=r.newAttributes,L=r.enabledAttributes;for(let k=0,B=L.length;k<B;k++)L[k]!==v[k]&&(s.disableVertexAttribArray(k),L[k]=0)}function w(v,L,k,B,H,X,W){W===!0?s.vertexAttribIPointer(v,L,k,H,X):s.vertexAttribPointer(v,L,k,B,H,X)}function M(v,L,k,B){_();const H=B.attributes,X=k.getAttributes(),W=L.defaultAttributeValues;for(const Z in X){const G=X[Z];if(G.location>=0){let st=H[Z];if(st===void 0&&(Z==="instanceMatrix"&&v.instanceMatrix&&(st=v.instanceMatrix),Z==="instanceColor"&&v.instanceColor&&(st=v.instanceColor)),st!==void 0){const ft=st.normalized,St=st.itemSize,Ot=t.get(st);if(Ot===void 0)continue;const se=Ot.buffer,Y=Ot.type,et=Ot.bytesPerElement,vt=Y===s.INT||Y===s.UNSIGNED_INT||st.gpuType===qa;if(st.isInterleavedBufferAttribute){const ot=st.data,At=ot.stride,Pt=st.offset;if(ot.isInstancedInterleavedBuffer){for(let Bt=0;Bt<G.locationSize;Bt++)p(G.location+Bt,ot.meshPerAttribute);v.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=ot.meshPerAttribute*ot.count)}else for(let Bt=0;Bt<G.locationSize;Bt++)m(G.location+Bt);s.bindBuffer(s.ARRAY_BUFFER,se);for(let Bt=0;Bt<G.locationSize;Bt++)w(G.location+Bt,St/G.locationSize,Y,ft,At*et,(Pt+St/G.locationSize*Bt)*et,vt)}else{if(st.isInstancedBufferAttribute){for(let ot=0;ot<G.locationSize;ot++)p(G.location+ot,st.meshPerAttribute);v.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=st.meshPerAttribute*st.count)}else for(let ot=0;ot<G.locationSize;ot++)m(G.location+ot);s.bindBuffer(s.ARRAY_BUFFER,se);for(let ot=0;ot<G.locationSize;ot++)w(G.location+ot,St/G.locationSize,Y,ft,St*et,St/G.locationSize*ot*et,vt)}}else if(W!==void 0){const ft=W[Z];if(ft!==void 0)switch(ft.length){case 2:s.vertexAttrib2fv(G.location,ft);break;case 3:s.vertexAttrib3fv(G.location,ft);break;case 4:s.vertexAttrib4fv(G.location,ft);break;default:s.vertexAttrib1fv(G.location,ft)}}}}E()}function R(){C();for(const v in n){const L=n[v];for(const k in L){const B=L[k];for(const H in B)h(B[H].object),delete B[H];delete L[k]}delete n[v]}}function b(v){if(n[v.id]===void 0)return;const L=n[v.id];for(const k in L){const B=L[k];for(const H in B)h(B[H].object),delete B[H];delete L[k]}delete n[v.id]}function A(v){for(const L in n){const k=n[L];if(k[v.id]===void 0)continue;const B=k[v.id];for(const H in B)h(B[H].object),delete B[H];delete k[v.id]}}function C(){S(),a=!0,r!==i&&(r=i,l(r.object))}function S(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:o,reset:C,resetDefaultState:S,dispose:R,releaseStatesOfGeometry:b,releaseStatesOfProgram:A,initAttributes:_,enableAttribute:m,disableUnusedAttributes:E}}function Qf(s,t,e){let n;function i(l){n=l}function r(l,h){s.drawArrays(n,l,h),e.update(h,n,1)}function a(l,h,u){u!==0&&(s.drawArraysInstanced(n,l,h,u),e.update(h,n,u))}function o(l,h,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,h,0,u);let f=0;for(let g=0;g<u;g++)f+=h[g];e.update(f,n,1)}function c(l,h,u,d){if(u===0)return;const f=t.get("WEBGL_multi_draw");if(f===null)for(let g=0;g<l.length;g++)a(l[g],h[g],d[g]);else{f.multiDrawArraysInstancedWEBGL(n,l,0,h,0,d,0,u);let g=0;for(let _=0;_<u;_++)g+=h[_]*d[_];e.update(g,n,1)}}this.setMode=i,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=c}function tp(s,t,e,n){let i;function r(){if(i!==void 0)return i;if(t.has("EXT_texture_filter_anisotropic")===!0){const A=t.get("EXT_texture_filter_anisotropic");i=s.getParameter(A.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function a(A){return!(A!==en&&n.convert(A)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(A){const C=A===Tn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(A!==Ln&&n.convert(A)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE)&&A!==fn&&!C)}function c(A){if(A==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";A="mediump"}return A==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp";const h=c(l);h!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);const u=e.logarithmicDepthBuffer===!0,d=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),f=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),g=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=s.getParameter(s.MAX_TEXTURE_SIZE),m=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),p=s.getParameter(s.MAX_VERTEX_ATTRIBS),E=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),w=s.getParameter(s.MAX_VARYING_VECTORS),M=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),R=g>0,b=s.getParameter(s.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:o,precision:l,logarithmicDepthBuffer:u,reverseDepthBuffer:d,maxTextures:f,maxVertexTextures:g,maxTextureSize:_,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:E,maxVaryings:w,maxFragmentUniforms:M,vertexTextures:R,maxSamples:b}}function ep(s){const t=this;let e=null,n=0,i=!1,r=!1;const a=new Jn,o=new Ut,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){const f=u.length!==0||d||n!==0||i;return i=d,n=u.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){e=h(u,d,0)},this.setState=function(u,d,f){const g=u.clippingPlanes,_=u.clipIntersection,m=u.clipShadows,p=s.get(u);if(!i||g===null||g.length===0||r&&!m)r?h(null):l();else{const E=r?0:n,w=E*4;let M=p.clippingState||null;c.value=M,M=h(g,d,w,f);for(let R=0;R!==w;++R)M[R]=e[R];p.clippingState=M,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=E}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,d,f,g){const _=u!==null?u.length:0;let m=null;if(_!==0){if(m=c.value,g!==!0||m===null){const p=f+_*4,E=d.matrixWorldInverse;o.getNormalMatrix(E),(m===null||m.length<p)&&(m=new Float32Array(p));for(let w=0,M=f;w!==_;++w,M+=4)a.copy(u[w]).applyMatrix4(E,o),a.normal.toArray(m,M),m[M+3]=a.constant}c.value=m,c.needsUpdate=!0}return t.numPlanes=_,t.numIntersection=0,m}}function np(s){let t=new WeakMap;function e(a,o){return o===ha?a.mapping=Oi:o===ua&&(a.mapping=Bi),a}function n(a){if(a&&a.isTexture){const o=a.mapping;if(o===ha||o===ua)if(t.has(a)){const c=t.get(a).texture;return e(c,a.mapping)}else{const c=a.image;if(c&&c.height>0){const l=new jh(c.height);return l.fromEquirectangularTexture(s,a),t.set(a,l),a.addEventListener("dispose",i),e(l.texture,a.mapping)}else return null}}return a}function i(a){const o=a.target;o.removeEventListener("dispose",i);const c=t.get(o);c!==void 0&&(t.delete(o),c.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}const Li=4,tl=[.125,.215,.35,.446,.526,.582],ei=20,Hr=new ao,el=new Q;let Gr=null,Vr=0,Wr=0,Xr=!1;const Qn=(1+Math.sqrt(5))/2,Ri=1/Qn,nl=[new P(-Qn,Ri,0),new P(Qn,Ri,0),new P(-Ri,0,Qn),new P(Ri,0,Qn),new P(0,Qn,-Ri),new P(0,Qn,Ri),new P(-1,1,-1),new P(1,1,-1),new P(-1,1,1),new P(1,1,1)];class Ha{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,i=100){Gr=this._renderer.getRenderTarget(),Vr=this._renderer.getActiveCubeFace(),Wr=this._renderer.getActiveMipmapLevel(),Xr=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,n,i,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=rl(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=sl(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Gr,Vr,Wr),this._renderer.xr.enabled=Xr,t.scissorTest=!1,qs(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Oi||t.mapping===Bi?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Gr=this._renderer.getRenderTarget(),Vr=this._renderer.getActiveCubeFace(),Wr=this._renderer.getActiveMipmapLevel(),Xr=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:hn,minFilter:hn,generateMipmaps:!1,type:Tn,format:en,colorSpace:Hi,depthBuffer:!1},i=il(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=il(t,e,n);const{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=ip(r)),this._blurMaterial=sp(r,t,e)}return i}_compileMaterial(t){const e=new nt(this._lodPlanes[0],t);this._renderer.compile(e,Hr)}_sceneToCubeUV(t,e,n,i){const o=new He(90,1,e,n),c=[1,-1,1,1,1,1],l=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,d=h.toneMapping;h.getClearColor(el),h.toneMapping=Hn,h.autoClear=!1;const f=new kt({name:"PMREM.Background",side:Pe,depthWrite:!1,depthTest:!1}),g=new nt(new ut,f);let _=!1;const m=t.background;m?m.isColor&&(f.color.copy(m),t.background=null,_=!0):(f.color.copy(el),_=!0);for(let p=0;p<6;p++){const E=p%3;E===0?(o.up.set(0,c[p],0),o.lookAt(l[p],0,0)):E===1?(o.up.set(0,0,c[p]),o.lookAt(0,l[p],0)):(o.up.set(0,c[p],0),o.lookAt(0,0,l[p]));const w=this._cubeSize;qs(i,E*w,p>2?w:0,w,w),h.setRenderTarget(i),_&&h.render(g,o),h.render(t,o)}g.geometry.dispose(),g.material.dispose(),h.toneMapping=d,h.autoClear=u,t.background=m}_textureToCubeUV(t,e){const n=this._renderer,i=t.mapping===Oi||t.mapping===Bi;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=rl()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=sl());const r=i?this._cubemapMaterial:this._equirectMaterial,a=new nt(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=t;const c=this._cubeSize;qs(e,0,0,3*c,2*c),n.setRenderTarget(e),n.render(a,Hr)}_applyPMREM(t){const e=this._renderer,n=e.autoClear;e.autoClear=!1;const i=this._lodPlanes.length;for(let r=1;r<i;r++){const a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=nl[(i-r-1)%nl.length];this._blur(t,r-1,r,a,o)}e.autoClear=n}_blur(t,e,n,i,r){const a=this._pingPongRenderTarget;this._halfBlur(t,a,e,n,i,"latitudinal",r),this._halfBlur(a,t,n,n,i,"longitudinal",r)}_halfBlur(t,e,n,i,r,a,o){const c=this._renderer,l=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const h=3,u=new nt(this._lodPlanes[i],l),d=l.uniforms,f=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*f):2*Math.PI/(2*ei-1),_=r/g,m=isFinite(r)?1+Math.floor(h*_):ei;m>ei&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${ei}`);const p=[];let E=0;for(let A=0;A<ei;++A){const C=A/_,S=Math.exp(-C*C/2);p.push(S),A===0?E+=S:A<m&&(E+=2*S)}for(let A=0;A<p.length;A++)p[A]=p[A]/E;d.envMap.value=t.texture,d.samples.value=m,d.weights.value=p,d.latitudinal.value=a==="latitudinal",o&&(d.poleAxis.value=o);const{_lodMax:w}=this;d.dTheta.value=g,d.mipInt.value=w-n;const M=this._sizeLods[i],R=3*M*(i>w-Li?i-w+Li:0),b=4*(this._cubeSize-M);qs(e,R,b,3*M,2*M),c.setRenderTarget(e),c.render(u,Hr)}}function ip(s){const t=[],e=[],n=[];let i=s;const r=s-Li+1+tl.length;for(let a=0;a<r;a++){const o=Math.pow(2,i);e.push(o);let c=1/o;a>s-Li?c=tl[a-s+Li-1]:a===0&&(c=0),n.push(c);const l=1/(o-2),h=-l,u=1+l,d=[h,h,u,h,u,u,h,h,u,u,h,u],f=6,g=6,_=3,m=2,p=1,E=new Float32Array(_*g*f),w=new Float32Array(m*g*f),M=new Float32Array(p*g*f);for(let b=0;b<f;b++){const A=b%3*2/3-1,C=b>2?0:-1,S=[A,C,0,A+2/3,C,0,A+2/3,C+1,0,A,C,0,A+2/3,C+1,0,A,C+1,0];E.set(S,_*g*b),w.set(d,m*g*b);const v=[b,b,b,b,b,b];M.set(v,p*g*b)}const R=new Re;R.setAttribute("position",new xe(E,_)),R.setAttribute("uv",new xe(w,m)),R.setAttribute("faceIndex",new xe(M,p)),t.push(R),i>Li&&i--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function il(s,t,e){const n=new un(s,t,e);return n.texture.mapping=cr,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function qs(s,t,e,n,i){s.viewport.set(t,e,n,i),s.scissor.set(t,e,n,i)}function sp(s,t,e){const n=new Float32Array(ei),i=new P(0,1,0);return new Me({name:"SphericalGaussianBlur",defines:{n:ei,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:oo(),fragmentShader:`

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
		`,blending:bn,depthTest:!1,depthWrite:!1})}function sl(){return new Me({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:oo(),fragmentShader:`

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
		`,blending:bn,depthTest:!1,depthWrite:!1})}function rl(){return new Me({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:oo(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:bn,depthTest:!1,depthWrite:!1})}function oo(){return`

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
	`}function rp(s){let t=new WeakMap,e=null;function n(o){if(o&&o.isTexture){const c=o.mapping,l=c===ha||c===ua,h=c===Oi||c===Bi;if(l||h){let u=t.get(o);const d=u!==void 0?u.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==d)return e===null&&(e=new Ha(s)),u=l?e.fromEquirectangular(o,u):e.fromCubemap(o,u),u.texture.pmremVersion=o.pmremVersion,t.set(o,u),u.texture;if(u!==void 0)return u.texture;{const f=o.image;return l&&f&&f.height>0||h&&f&&i(f)?(e===null&&(e=new Ha(s)),u=l?e.fromEquirectangular(o):e.fromCubemap(o),u.texture.pmremVersion=o.pmremVersion,t.set(o,u),o.addEventListener("dispose",r),u.texture):null}}}return o}function i(o){let c=0;const l=6;for(let h=0;h<l;h++)o[h]!==void 0&&c++;return c===l}function r(o){const c=o.target;c.removeEventListener("dispose",r);const l=t.get(c);l!==void 0&&(t.delete(c),l.dispose())}function a(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:a}}function ap(s){const t={};function e(n){if(t[n]!==void 0)return t[n];let i;switch(n){case"WEBGL_depth_texture":i=s.getExtension("WEBGL_depth_texture")||s.getExtension("MOZ_WEBGL_depth_texture")||s.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":i=s.getExtension("EXT_texture_filter_anisotropic")||s.getExtension("MOZ_EXT_texture_filter_anisotropic")||s.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":i=s.getExtension("WEBGL_compressed_texture_s3tc")||s.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":i=s.getExtension("WEBGL_compressed_texture_pvrtc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:i=s.getExtension(n)}return t[n]=i,i}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){const i=e(n);return i===null&&Pi("THREE.WebGLRenderer: "+n+" extension not supported."),i}}}function op(s,t,e,n){const i={},r=new WeakMap;function a(u){const d=u.target;d.index!==null&&t.remove(d.index);for(const g in d.attributes)t.remove(d.attributes[g]);d.removeEventListener("dispose",a),delete i[d.id];const f=r.get(d);f&&(t.remove(f),r.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,e.memory.geometries--}function o(u,d){return i[d.id]===!0||(d.addEventListener("dispose",a),i[d.id]=!0,e.memory.geometries++),d}function c(u){const d=u.attributes;for(const f in d)t.update(d[f],s.ARRAY_BUFFER)}function l(u){const d=[],f=u.index,g=u.attributes.position;let _=0;if(f!==null){const E=f.array;_=f.version;for(let w=0,M=E.length;w<M;w+=3){const R=E[w+0],b=E[w+1],A=E[w+2];d.push(R,b,b,A,A,R)}}else if(g!==void 0){const E=g.array;_=g.version;for(let w=0,M=E.length/3-1;w<M;w+=3){const R=w+0,b=w+1,A=w+2;d.push(R,b,b,A,A,R)}}else return;const m=new(Kl(d)?nc:ec)(d,1);m.version=_;const p=r.get(u);p&&t.remove(p),r.set(u,m)}function h(u){const d=r.get(u);if(d){const f=u.index;f!==null&&d.version<f.version&&l(u)}else l(u);return r.get(u)}return{get:o,update:c,getWireframeAttribute:h}}function lp(s,t,e){let n;function i(d){n=d}let r,a;function o(d){r=d.type,a=d.bytesPerElement}function c(d,f){s.drawElements(n,f,r,d*a),e.update(f,n,1)}function l(d,f,g){g!==0&&(s.drawElementsInstanced(n,f,r,d*a,g),e.update(f,n,g))}function h(d,f,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,d,0,g);let m=0;for(let p=0;p<g;p++)m+=f[p];e.update(m,n,1)}function u(d,f,g,_){if(g===0)return;const m=t.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<d.length;p++)l(d[p]/a,f[p],_[p]);else{m.multiDrawElementsInstancedWEBGL(n,f,0,r,d,0,_,0,g);let p=0;for(let E=0;E<g;E++)p+=f[E]*_[E];e.update(p,n,1)}}this.setMode=i,this.setIndex=o,this.render=c,this.renderInstances=l,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function cp(s){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case s.TRIANGLES:e.triangles+=o*(r/3);break;case s.LINES:e.lines+=o*(r/2);break;case s.LINE_STRIP:e.lines+=o*(r-1);break;case s.LINE_LOOP:e.lines+=o*r;break;case s.POINTS:e.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function i(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:i,update:n}}function hp(s,t,e){const n=new WeakMap,i=new ne;function r(a,o,c){const l=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0;let d=n.get(o);if(d===void 0||d.count!==u){let v=function(){C.dispose(),n.delete(o),o.removeEventListener("dispose",v)};var f=v;d!==void 0&&d.texture.dispose();const g=o.morphAttributes.position!==void 0,_=o.morphAttributes.normal!==void 0,m=o.morphAttributes.color!==void 0,p=o.morphAttributes.position||[],E=o.morphAttributes.normal||[],w=o.morphAttributes.color||[];let M=0;g===!0&&(M=1),_===!0&&(M=2),m===!0&&(M=3);let R=o.attributes.position.count*M,b=1;R>t.maxTextureSize&&(b=Math.ceil(R/t.maxTextureSize),R=t.maxTextureSize);const A=new Float32Array(R*b*4*u),C=new jl(A,R,b,u);C.type=fn,C.needsUpdate=!0;const S=M*4;for(let L=0;L<u;L++){const k=p[L],B=E[L],H=w[L],X=R*b*4*L;for(let W=0;W<k.count;W++){const Z=W*S;g===!0&&(i.fromBufferAttribute(k,W),A[X+Z+0]=i.x,A[X+Z+1]=i.y,A[X+Z+2]=i.z,A[X+Z+3]=0),_===!0&&(i.fromBufferAttribute(B,W),A[X+Z+4]=i.x,A[X+Z+5]=i.y,A[X+Z+6]=i.z,A[X+Z+7]=0),m===!0&&(i.fromBufferAttribute(H,W),A[X+Z+8]=i.x,A[X+Z+9]=i.y,A[X+Z+10]=i.z,A[X+Z+11]=H.itemSize===4?i.w:1)}}d={count:u,texture:C,size:new Mt(R,b)},n.set(o,d),o.addEventListener("dispose",v)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(s,"morphTexture",a.morphTexture,e);else{let g=0;for(let m=0;m<l.length;m++)g+=l[m];const _=o.morphTargetsRelative?1:1-g;c.getUniforms().setValue(s,"morphTargetBaseInfluence",_),c.getUniforms().setValue(s,"morphTargetInfluences",l)}c.getUniforms().setValue(s,"morphTargetsTexture",d.texture,e),c.getUniforms().setValue(s,"morphTargetsTextureSize",d.size)}return{update:r}}function up(s,t,e,n){let i=new WeakMap;function r(c){const l=n.render.frame,h=c.geometry,u=t.get(c,h);if(i.get(u)!==l&&(t.update(u),i.set(u,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",o)===!1&&c.addEventListener("dispose",o),i.get(c)!==l&&(e.update(c.instanceMatrix,s.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,s.ARRAY_BUFFER),i.set(c,l))),c.isSkinnedMesh){const d=c.skeleton;i.get(d)!==l&&(d.update(),i.set(d,l))}return u}function a(){i=new WeakMap}function o(c){const l=c.target;l.removeEventListener("dispose",o),e.remove(l.instanceMatrix),l.instanceColor!==null&&e.remove(l.instanceColor)}return{update:r,dispose:a}}const uc=new Fe,al=new lc(1,1),dc=new jl,fc=new Fh,pc=new to,ol=[],ll=[],cl=new Float32Array(16),hl=new Float32Array(9),ul=new Float32Array(4);function Ki(s,t,e){const n=s[0];if(n<=0||n>0)return s;const i=t*e;let r=ol[i];if(r===void 0&&(r=new Float32Array(i),ol[i]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,s[a].toArray(r,o)}return r}function we(s,t){if(s.length!==t.length)return!1;for(let e=0,n=s.length;e<n;e++)if(s[e]!==t[e])return!1;return!0}function be(s,t){for(let e=0,n=t.length;e<n;e++)s[e]=t[e]}function fr(s,t){let e=ll[t];e===void 0&&(e=new Int32Array(t),ll[t]=e);for(let n=0;n!==t;++n)e[n]=s.allocateTextureUnit();return e}function dp(s,t){const e=this.cache;e[0]!==t&&(s.uniform1f(this.addr,t),e[0]=t)}function fp(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(we(e,t))return;s.uniform2fv(this.addr,t),be(e,t)}}function pp(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(s.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(we(e,t))return;s.uniform3fv(this.addr,t),be(e,t)}}function mp(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(we(e,t))return;s.uniform4fv(this.addr,t),be(e,t)}}function gp(s,t){const e=this.cache,n=t.elements;if(n===void 0){if(we(e,t))return;s.uniformMatrix2fv(this.addr,!1,t),be(e,t)}else{if(we(e,n))return;ul.set(n),s.uniformMatrix2fv(this.addr,!1,ul),be(e,n)}}function _p(s,t){const e=this.cache,n=t.elements;if(n===void 0){if(we(e,t))return;s.uniformMatrix3fv(this.addr,!1,t),be(e,t)}else{if(we(e,n))return;hl.set(n),s.uniformMatrix3fv(this.addr,!1,hl),be(e,n)}}function vp(s,t){const e=this.cache,n=t.elements;if(n===void 0){if(we(e,t))return;s.uniformMatrix4fv(this.addr,!1,t),be(e,t)}else{if(we(e,n))return;cl.set(n),s.uniformMatrix4fv(this.addr,!1,cl),be(e,n)}}function xp(s,t){const e=this.cache;e[0]!==t&&(s.uniform1i(this.addr,t),e[0]=t)}function Mp(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(we(e,t))return;s.uniform2iv(this.addr,t),be(e,t)}}function yp(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(we(e,t))return;s.uniform3iv(this.addr,t),be(e,t)}}function Sp(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(we(e,t))return;s.uniform4iv(this.addr,t),be(e,t)}}function Ep(s,t){const e=this.cache;e[0]!==t&&(s.uniform1ui(this.addr,t),e[0]=t)}function wp(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(we(e,t))return;s.uniform2uiv(this.addr,t),be(e,t)}}function bp(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(we(e,t))return;s.uniform3uiv(this.addr,t),be(e,t)}}function Tp(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(we(e,t))return;s.uniform4uiv(this.addr,t),be(e,t)}}function Ap(s,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_2D_SHADOW?(al.compareFunction=$l,r=al):r=uc,e.setTexture2D(t||r,i)}function Rp(s,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture3D(t||fc,i)}function Cp(s,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTextureCube(t||pc,i)}function Pp(s,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture2DArray(t||dc,i)}function Lp(s){switch(s){case 5126:return dp;case 35664:return fp;case 35665:return pp;case 35666:return mp;case 35674:return gp;case 35675:return _p;case 35676:return vp;case 5124:case 35670:return xp;case 35667:case 35671:return Mp;case 35668:case 35672:return yp;case 35669:case 35673:return Sp;case 5125:return Ep;case 36294:return wp;case 36295:return bp;case 36296:return Tp;case 35678:case 36198:case 36298:case 36306:case 35682:return Ap;case 35679:case 36299:case 36307:return Rp;case 35680:case 36300:case 36308:case 36293:return Cp;case 36289:case 36303:case 36311:case 36292:return Pp}}function Dp(s,t){s.uniform1fv(this.addr,t)}function Ip(s,t){const e=Ki(t,this.size,2);s.uniform2fv(this.addr,e)}function Up(s,t){const e=Ki(t,this.size,3);s.uniform3fv(this.addr,e)}function Np(s,t){const e=Ki(t,this.size,4);s.uniform4fv(this.addr,e)}function Fp(s,t){const e=Ki(t,this.size,4);s.uniformMatrix2fv(this.addr,!1,e)}function Op(s,t){const e=Ki(t,this.size,9);s.uniformMatrix3fv(this.addr,!1,e)}function Bp(s,t){const e=Ki(t,this.size,16);s.uniformMatrix4fv(this.addr,!1,e)}function zp(s,t){s.uniform1iv(this.addr,t)}function kp(s,t){s.uniform2iv(this.addr,t)}function Hp(s,t){s.uniform3iv(this.addr,t)}function Gp(s,t){s.uniform4iv(this.addr,t)}function Vp(s,t){s.uniform1uiv(this.addr,t)}function Wp(s,t){s.uniform2uiv(this.addr,t)}function Xp(s,t){s.uniform3uiv(this.addr,t)}function qp(s,t){s.uniform4uiv(this.addr,t)}function Yp(s,t,e){const n=this.cache,i=t.length,r=fr(e,i);we(n,r)||(s.uniform1iv(this.addr,r),be(n,r));for(let a=0;a!==i;++a)e.setTexture2D(t[a]||uc,r[a])}function $p(s,t,e){const n=this.cache,i=t.length,r=fr(e,i);we(n,r)||(s.uniform1iv(this.addr,r),be(n,r));for(let a=0;a!==i;++a)e.setTexture3D(t[a]||fc,r[a])}function Kp(s,t,e){const n=this.cache,i=t.length,r=fr(e,i);we(n,r)||(s.uniform1iv(this.addr,r),be(n,r));for(let a=0;a!==i;++a)e.setTextureCube(t[a]||pc,r[a])}function Zp(s,t,e){const n=this.cache,i=t.length,r=fr(e,i);we(n,r)||(s.uniform1iv(this.addr,r),be(n,r));for(let a=0;a!==i;++a)e.setTexture2DArray(t[a]||dc,r[a])}function jp(s){switch(s){case 5126:return Dp;case 35664:return Ip;case 35665:return Up;case 35666:return Np;case 35674:return Fp;case 35675:return Op;case 35676:return Bp;case 5124:case 35670:return zp;case 35667:case 35671:return kp;case 35668:case 35672:return Hp;case 35669:case 35673:return Gp;case 5125:return Vp;case 36294:return Wp;case 36295:return Xp;case 36296:return qp;case 35678:case 36198:case 36298:case 36306:case 35682:return Yp;case 35679:case 36299:case 36307:return $p;case 35680:case 36300:case 36308:case 36293:return Kp;case 36289:case 36303:case 36311:case 36292:return Zp}}class Jp{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Lp(e.type)}}class Qp{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=jp(e.type)}}class tm{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){const i=this.seq;for(let r=0,a=i.length;r!==a;++r){const o=i[r];o.setValue(t,e[o.id],n)}}}const qr=/(\w+)(\])?(\[|\.)?/g;function dl(s,t){s.seq.push(t),s.map[t.id]=t}function em(s,t,e){const n=s.name,i=n.length;for(qr.lastIndex=0;;){const r=qr.exec(n),a=qr.lastIndex;let o=r[1];const c=r[2]==="]",l=r[3];if(c&&(o=o|0),l===void 0||l==="["&&a+2===i){dl(e,l===void 0?new Jp(o,s,t):new Qp(o,s,t));break}else{let u=e.map[o];u===void 0&&(u=new tm(o),dl(e,u)),e=u}}}class nr{constructor(t,e){this.seq=[],this.map={};const n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let i=0;i<n;++i){const r=t.getActiveUniform(e,i),a=t.getUniformLocation(e,r.name);em(r,a,this)}}setValue(t,e,n,i){const r=this.map[e];r!==void 0&&r.setValue(t,n,i)}setOptional(t,e,n){const i=e[n];i!==void 0&&this.setValue(t,n,i)}static upload(t,e,n,i){for(let r=0,a=e.length;r!==a;++r){const o=e[r],c=n[o.id];c.needsUpdate!==!1&&o.setValue(t,c.value,i)}}static seqWithValue(t,e){const n=[];for(let i=0,r=t.length;i!==r;++i){const a=t[i];a.id in e&&n.push(a)}return n}}function fl(s,t,e){const n=s.createShader(t);return s.shaderSource(n,e),s.compileShader(n),n}const nm=37297;let im=0;function sm(s,t){const e=s.split(`
`),n=[],i=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=i;a<r;a++){const o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}const pl=new Ut;function rm(s){$t._getMatrix(pl,$t.workingColorSpace,s);const t=`mat3( ${pl.elements.map(e=>e.toFixed(4))} )`;switch($t.getTransfer(s)){case sr:return[t,"LinearTransferOETF"];case te:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",s),[t,"LinearTransferOETF"]}}function ml(s,t,e){const n=s.getShaderParameter(t,s.COMPILE_STATUS),i=s.getShaderInfoLog(t).trim();if(n&&i==="")return"";const r=/ERROR: 0:(\d+)/.exec(i);if(r){const a=parseInt(r[1]);return e.toUpperCase()+`

`+i+`

`+sm(s.getShaderSource(t),a)}else return i}function am(s,t){const e=rm(t);return[`vec4 ${s}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function om(s,t){let e;switch(t){case Dl:e="Linear";break;case Il:e="Reinhard";break;case Ul:e="Cineon";break;case Xa:e="ACESFilmic";break;case Nl:e="AgX";break;case Fl:e="Neutral";break;case Qc:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+s+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const Ys=new P;function lm(){$t.getLuminanceCoefficients(Ys);const s=Ys.x.toFixed(4),t=Ys.y.toFixed(4),e=Ys.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function cm(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(cs).join(`
`)}function hm(s){const t=[];for(const e in s){const n=s[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function um(s,t){const e={},n=s.getProgramParameter(t,s.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){const r=s.getActiveAttrib(t,i),a=r.name;let o=1;r.type===s.FLOAT_MAT2&&(o=2),r.type===s.FLOAT_MAT3&&(o=3),r.type===s.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:s.getAttribLocation(t,a),locationSize:o}}return e}function cs(s){return s!==""}function gl(s,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return s.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function _l(s,t){return s.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const dm=/^[ \t]*#include +<([\w\d./]+)>/gm;function Ga(s){return s.replace(dm,pm)}const fm=new Map;function pm(s,t){let e=Ft[t];if(e===void 0){const n=fm.get(t);if(n!==void 0)e=Ft[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return Ga(e)}const mm=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function vl(s){return s.replace(mm,gm)}function gm(s,t,e,n){let i="";for(let r=parseInt(t);r<parseInt(e);r++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return i}function xl(s){let t=`precision ${s.precision} float;
	precision ${s.precision} int;
	precision ${s.precision} sampler2D;
	precision ${s.precision} samplerCube;
	precision ${s.precision} sampler3D;
	precision ${s.precision} sampler2DArray;
	precision ${s.precision} sampler2DShadow;
	precision ${s.precision} samplerCubeShadow;
	precision ${s.precision} sampler2DArrayShadow;
	precision ${s.precision} isampler2D;
	precision ${s.precision} isampler3D;
	precision ${s.precision} isamplerCube;
	precision ${s.precision} isampler2DArray;
	precision ${s.precision} usampler2D;
	precision ${s.precision} usampler3D;
	precision ${s.precision} usamplerCube;
	precision ${s.precision} usampler2DArray;
	`;return s.precision==="highp"?t+=`
#define HIGH_PRECISION`:s.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:s.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function _m(s){let t="SHADOWMAP_TYPE_BASIC";return s.shadowMapType===Cl?t="SHADOWMAP_TYPE_PCF":s.shadowMapType===Pl?t="SHADOWMAP_TYPE_PCF_SOFT":s.shadowMapType===Sn&&(t="SHADOWMAP_TYPE_VSM"),t}function vm(s){let t="ENVMAP_TYPE_CUBE";if(s.envMap)switch(s.envMapMode){case Oi:case Bi:t="ENVMAP_TYPE_CUBE";break;case cr:t="ENVMAP_TYPE_CUBE_UV";break}return t}function xm(s){let t="ENVMAP_MODE_REFLECTION";if(s.envMap)switch(s.envMapMode){case Bi:t="ENVMAP_MODE_REFRACTION";break}return t}function Mm(s){let t="ENVMAP_BLENDING_NONE";if(s.envMap)switch(s.combine){case Ll:t="ENVMAP_BLENDING_MULTIPLY";break;case jc:t="ENVMAP_BLENDING_MIX";break;case Jc:t="ENVMAP_BLENDING_ADD";break}return t}function ym(s){const t=s.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function Sm(s,t,e,n){const i=s.getContext(),r=e.defines;let a=e.vertexShader,o=e.fragmentShader;const c=_m(e),l=vm(e),h=xm(e),u=Mm(e),d=ym(e),f=cm(e),g=hm(r),_=i.createProgram();let m,p,E=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(cs).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(cs).join(`
`),p.length>0&&(p+=`
`)):(m=[xl(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(cs).join(`
`),p=[xl(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Hn?"#define TONE_MAPPING":"",e.toneMapping!==Hn?Ft.tonemapping_pars_fragment:"",e.toneMapping!==Hn?om("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Ft.colorspace_pars_fragment,am("linearToOutputTexel",e.outputColorSpace),lm(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(cs).join(`
`)),a=Ga(a),a=gl(a,e),a=_l(a,e),o=Ga(o),o=gl(o,e),o=_l(o,e),a=vl(a),o=vl(o),e.isRawShaderMaterial!==!0&&(E=`#version 300 es
`,m=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",e.glslVersion===So?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===So?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);const w=E+m+a,M=E+p+o,R=fl(i,i.VERTEX_SHADER,w),b=fl(i,i.FRAGMENT_SHADER,M);i.attachShader(_,R),i.attachShader(_,b),e.index0AttributeName!==void 0?i.bindAttribLocation(_,0,e.index0AttributeName):e.morphTargets===!0&&i.bindAttribLocation(_,0,"position"),i.linkProgram(_);function A(L){if(s.debug.checkShaderErrors){const k=i.getProgramInfoLog(_).trim(),B=i.getShaderInfoLog(R).trim(),H=i.getShaderInfoLog(b).trim();let X=!0,W=!0;if(i.getProgramParameter(_,i.LINK_STATUS)===!1)if(X=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(i,_,R,b);else{const Z=ml(i,R,"vertex"),G=ml(i,b,"fragment");console.error("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(_,i.VALIDATE_STATUS)+`

Material Name: `+L.name+`
Material Type: `+L.type+`

Program Info Log: `+k+`
`+Z+`
`+G)}else k!==""?console.warn("THREE.WebGLProgram: Program Info Log:",k):(B===""||H==="")&&(W=!1);W&&(L.diagnostics={runnable:X,programLog:k,vertexShader:{log:B,prefix:m},fragmentShader:{log:H,prefix:p}})}i.deleteShader(R),i.deleteShader(b),C=new nr(i,_),S=um(i,_)}let C;this.getUniforms=function(){return C===void 0&&A(this),C};let S;this.getAttributes=function(){return S===void 0&&A(this),S};let v=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return v===!1&&(v=i.getProgramParameter(_,nm)),v},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(_),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=im++,this.cacheKey=t,this.usedTimes=1,this.program=_,this.vertexShader=R,this.fragmentShader=b,this}let Em=0;class wm{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,n=t.fragmentShader,i=this._getShaderStage(e),r=this._getShaderStage(n),a=this._getShaderCacheForMaterial(t);return a.has(i)===!1&&(a.add(i),i.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){const e=this.shaderCache;let n=e.get(t);return n===void 0&&(n=new bm(t),e.set(t,n)),n}}class bm{constructor(t){this.id=Em++,this.code=t,this.usedTimes=0}}function Tm(s,t,e,n,i,r,a){const o=new Ql,c=new wm,l=new Set,h=[],u=i.logarithmicDepthBuffer,d=i.vertexTextures;let f=i.precision;const g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(S){return l.add(S),S===0?"uv":`uv${S}`}function m(S,v,L,k,B){const H=k.fog,X=B.geometry,W=S.isMeshStandardMaterial?k.environment:null,Z=(S.isMeshStandardMaterial?e:t).get(S.envMap||W),G=Z&&Z.mapping===cr?Z.image.height:null,st=g[S.type];S.precision!==null&&(f=i.getMaxPrecision(S.precision),f!==S.precision&&console.warn("THREE.WebGLProgram.getParameters:",S.precision,"not supported, using",f,"instead."));const ft=X.morphAttributes.position||X.morphAttributes.normal||X.morphAttributes.color,St=ft!==void 0?ft.length:0;let Ot=0;X.morphAttributes.position!==void 0&&(Ot=1),X.morphAttributes.normal!==void 0&&(Ot=2),X.morphAttributes.color!==void 0&&(Ot=3);let se,Y,et,vt;if(st){const Qt=dn[st];se=Qt.vertexShader,Y=Qt.fragmentShader}else se=S.vertexShader,Y=S.fragmentShader,c.update(S),et=c.getVertexShaderID(S),vt=c.getFragmentShaderID(S);const ot=s.getRenderTarget(),At=s.state.buffers.depth.getReversed(),Pt=B.isInstancedMesh===!0,Bt=B.isBatchedMesh===!0,fe=!!S.map,Xt=!!S.matcap,_e=!!Z,D=!!S.aoMap,Ke=!!S.lightMap,Ht=!!S.bumpMap,Gt=!!S.normalMap,Et=!!S.displacementMap,he=!!S.emissiveMap,yt=!!S.metalnessMap,T=!!S.roughnessMap,x=S.anisotropy>0,F=S.clearcoat>0,$=S.dispersion>0,j=S.iridescence>0,q=S.sheen>0,xt=S.transmission>0,lt=x&&!!S.anisotropyMap,pt=F&&!!S.clearcoatMap,qt=F&&!!S.clearcoatNormalMap,tt=F&&!!S.clearcoatRoughnessMap,mt=j&&!!S.iridescenceMap,Tt=j&&!!S.iridescenceThicknessMap,Rt=q&&!!S.sheenColorMap,gt=q&&!!S.sheenRoughnessMap,Vt=!!S.specularMap,Nt=!!S.specularColorMap,ce=!!S.specularIntensityMap,I=xt&&!!S.transmissionMap,rt=xt&&!!S.thicknessMap,V=!!S.gradientMap,K=!!S.alphaMap,ht=S.alphaTest>0,ct=!!S.alphaHash,It=!!S.extensions;let me=Hn;S.toneMapped&&(ot===null||ot.isXRRenderTarget===!0)&&(me=s.toneMapping);const Le={shaderID:st,shaderType:S.type,shaderName:S.name,vertexShader:se,fragmentShader:Y,defines:S.defines,customVertexShaderID:et,customFragmentShaderID:vt,isRawShaderMaterial:S.isRawShaderMaterial===!0,glslVersion:S.glslVersion,precision:f,batching:Bt,batchingColor:Bt&&B._colorsTexture!==null,instancing:Pt,instancingColor:Pt&&B.instanceColor!==null,instancingMorph:Pt&&B.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:ot===null?s.outputColorSpace:ot.isXRRenderTarget===!0?ot.texture.colorSpace:Hi,alphaToCoverage:!!S.alphaToCoverage,map:fe,matcap:Xt,envMap:_e,envMapMode:_e&&Z.mapping,envMapCubeUVHeight:G,aoMap:D,lightMap:Ke,bumpMap:Ht,normalMap:Gt,displacementMap:d&&Et,emissiveMap:he,normalMapObjectSpace:Gt&&S.normalMapType===ih,normalMapTangentSpace:Gt&&S.normalMapType===Yl,metalnessMap:yt,roughnessMap:T,anisotropy:x,anisotropyMap:lt,clearcoat:F,clearcoatMap:pt,clearcoatNormalMap:qt,clearcoatRoughnessMap:tt,dispersion:$,iridescence:j,iridescenceMap:mt,iridescenceThicknessMap:Tt,sheen:q,sheenColorMap:Rt,sheenRoughnessMap:gt,specularMap:Vt,specularColorMap:Nt,specularIntensityMap:ce,transmission:xt,transmissionMap:I,thicknessMap:rt,gradientMap:V,opaque:S.transparent===!1&&S.blending===Di&&S.alphaToCoverage===!1,alphaMap:K,alphaTest:ht,alphaHash:ct,combine:S.combine,mapUv:fe&&_(S.map.channel),aoMapUv:D&&_(S.aoMap.channel),lightMapUv:Ke&&_(S.lightMap.channel),bumpMapUv:Ht&&_(S.bumpMap.channel),normalMapUv:Gt&&_(S.normalMap.channel),displacementMapUv:Et&&_(S.displacementMap.channel),emissiveMapUv:he&&_(S.emissiveMap.channel),metalnessMapUv:yt&&_(S.metalnessMap.channel),roughnessMapUv:T&&_(S.roughnessMap.channel),anisotropyMapUv:lt&&_(S.anisotropyMap.channel),clearcoatMapUv:pt&&_(S.clearcoatMap.channel),clearcoatNormalMapUv:qt&&_(S.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:tt&&_(S.clearcoatRoughnessMap.channel),iridescenceMapUv:mt&&_(S.iridescenceMap.channel),iridescenceThicknessMapUv:Tt&&_(S.iridescenceThicknessMap.channel),sheenColorMapUv:Rt&&_(S.sheenColorMap.channel),sheenRoughnessMapUv:gt&&_(S.sheenRoughnessMap.channel),specularMapUv:Vt&&_(S.specularMap.channel),specularColorMapUv:Nt&&_(S.specularColorMap.channel),specularIntensityMapUv:ce&&_(S.specularIntensityMap.channel),transmissionMapUv:I&&_(S.transmissionMap.channel),thicknessMapUv:rt&&_(S.thicknessMap.channel),alphaMapUv:K&&_(S.alphaMap.channel),vertexTangents:!!X.attributes.tangent&&(Gt||x),vertexColors:S.vertexColors,vertexAlphas:S.vertexColors===!0&&!!X.attributes.color&&X.attributes.color.itemSize===4,pointsUvs:B.isPoints===!0&&!!X.attributes.uv&&(fe||K),fog:!!H,useFog:S.fog===!0,fogExp2:!!H&&H.isFogExp2,flatShading:S.flatShading===!0,sizeAttenuation:S.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:At,skinning:B.isSkinnedMesh===!0,morphTargets:X.morphAttributes.position!==void 0,morphNormals:X.morphAttributes.normal!==void 0,morphColors:X.morphAttributes.color!==void 0,morphTargetsCount:St,morphTextureStride:Ot,numDirLights:v.directional.length,numPointLights:v.point.length,numSpotLights:v.spot.length,numSpotLightMaps:v.spotLightMap.length,numRectAreaLights:v.rectArea.length,numHemiLights:v.hemi.length,numDirLightShadows:v.directionalShadowMap.length,numPointLightShadows:v.pointShadowMap.length,numSpotLightShadows:v.spotShadowMap.length,numSpotLightShadowsWithMaps:v.numSpotLightShadowsWithMaps,numLightProbes:v.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:S.dithering,shadowMapEnabled:s.shadowMap.enabled&&L.length>0,shadowMapType:s.shadowMap.type,toneMapping:me,decodeVideoTexture:fe&&S.map.isVideoTexture===!0&&$t.getTransfer(S.map.colorSpace)===te,decodeVideoTextureEmissive:he&&S.emissiveMap.isVideoTexture===!0&&$t.getTransfer(S.emissiveMap.colorSpace)===te,premultipliedAlpha:S.premultipliedAlpha,doubleSided:S.side===Ue,flipSided:S.side===Pe,useDepthPacking:S.depthPacking>=0,depthPacking:S.depthPacking||0,index0AttributeName:S.index0AttributeName,extensionClipCullDistance:It&&S.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(It&&S.extensions.multiDraw===!0||Bt)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:S.customProgramCacheKey()};return Le.vertexUv1s=l.has(1),Le.vertexUv2s=l.has(2),Le.vertexUv3s=l.has(3),l.clear(),Le}function p(S){const v=[];if(S.shaderID?v.push(S.shaderID):(v.push(S.customVertexShaderID),v.push(S.customFragmentShaderID)),S.defines!==void 0)for(const L in S.defines)v.push(L),v.push(S.defines[L]);return S.isRawShaderMaterial===!1&&(E(v,S),w(v,S),v.push(s.outputColorSpace)),v.push(S.customProgramCacheKey),v.join()}function E(S,v){S.push(v.precision),S.push(v.outputColorSpace),S.push(v.envMapMode),S.push(v.envMapCubeUVHeight),S.push(v.mapUv),S.push(v.alphaMapUv),S.push(v.lightMapUv),S.push(v.aoMapUv),S.push(v.bumpMapUv),S.push(v.normalMapUv),S.push(v.displacementMapUv),S.push(v.emissiveMapUv),S.push(v.metalnessMapUv),S.push(v.roughnessMapUv),S.push(v.anisotropyMapUv),S.push(v.clearcoatMapUv),S.push(v.clearcoatNormalMapUv),S.push(v.clearcoatRoughnessMapUv),S.push(v.iridescenceMapUv),S.push(v.iridescenceThicknessMapUv),S.push(v.sheenColorMapUv),S.push(v.sheenRoughnessMapUv),S.push(v.specularMapUv),S.push(v.specularColorMapUv),S.push(v.specularIntensityMapUv),S.push(v.transmissionMapUv),S.push(v.thicknessMapUv),S.push(v.combine),S.push(v.fogExp2),S.push(v.sizeAttenuation),S.push(v.morphTargetsCount),S.push(v.morphAttributeCount),S.push(v.numDirLights),S.push(v.numPointLights),S.push(v.numSpotLights),S.push(v.numSpotLightMaps),S.push(v.numHemiLights),S.push(v.numRectAreaLights),S.push(v.numDirLightShadows),S.push(v.numPointLightShadows),S.push(v.numSpotLightShadows),S.push(v.numSpotLightShadowsWithMaps),S.push(v.numLightProbes),S.push(v.shadowMapType),S.push(v.toneMapping),S.push(v.numClippingPlanes),S.push(v.numClipIntersection),S.push(v.depthPacking)}function w(S,v){o.disableAll(),v.supportsVertexTextures&&o.enable(0),v.instancing&&o.enable(1),v.instancingColor&&o.enable(2),v.instancingMorph&&o.enable(3),v.matcap&&o.enable(4),v.envMap&&o.enable(5),v.normalMapObjectSpace&&o.enable(6),v.normalMapTangentSpace&&o.enable(7),v.clearcoat&&o.enable(8),v.iridescence&&o.enable(9),v.alphaTest&&o.enable(10),v.vertexColors&&o.enable(11),v.vertexAlphas&&o.enable(12),v.vertexUv1s&&o.enable(13),v.vertexUv2s&&o.enable(14),v.vertexUv3s&&o.enable(15),v.vertexTangents&&o.enable(16),v.anisotropy&&o.enable(17),v.alphaHash&&o.enable(18),v.batching&&o.enable(19),v.dispersion&&o.enable(20),v.batchingColor&&o.enable(21),S.push(o.mask),o.disableAll(),v.fog&&o.enable(0),v.useFog&&o.enable(1),v.flatShading&&o.enable(2),v.logarithmicDepthBuffer&&o.enable(3),v.reverseDepthBuffer&&o.enable(4),v.skinning&&o.enable(5),v.morphTargets&&o.enable(6),v.morphNormals&&o.enable(7),v.morphColors&&o.enable(8),v.premultipliedAlpha&&o.enable(9),v.shadowMapEnabled&&o.enable(10),v.doubleSided&&o.enable(11),v.flipSided&&o.enable(12),v.useDepthPacking&&o.enable(13),v.dithering&&o.enable(14),v.transmission&&o.enable(15),v.sheen&&o.enable(16),v.opaque&&o.enable(17),v.pointsUvs&&o.enable(18),v.decodeVideoTexture&&o.enable(19),v.decodeVideoTextureEmissive&&o.enable(20),v.alphaToCoverage&&o.enable(21),S.push(o.mask)}function M(S){const v=g[S.type];let L;if(v){const k=dn[v];L=ms.clone(k.uniforms)}else L=S.uniforms;return L}function R(S,v){let L;for(let k=0,B=h.length;k<B;k++){const H=h[k];if(H.cacheKey===v){L=H,++L.usedTimes;break}}return L===void 0&&(L=new Sm(s,v,S,r),h.push(L)),L}function b(S){if(--S.usedTimes===0){const v=h.indexOf(S);h[v]=h[h.length-1],h.pop(),S.destroy()}}function A(S){c.remove(S)}function C(){c.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:M,acquireProgram:R,releaseProgram:b,releaseShaderCache:A,programs:h,dispose:C}}function Am(){let s=new WeakMap;function t(a){return s.has(a)}function e(a){let o=s.get(a);return o===void 0&&(o={},s.set(a,o)),o}function n(a){s.delete(a)}function i(a,o,c){s.get(a)[o]=c}function r(){s=new WeakMap}return{has:t,get:e,remove:n,update:i,dispose:r}}function Rm(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.material.id!==t.material.id?s.material.id-t.material.id:s.z!==t.z?s.z-t.z:s.id-t.id}function Ml(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.z!==t.z?t.z-s.z:s.id-t.id}function yl(){const s=[];let t=0;const e=[],n=[],i=[];function r(){t=0,e.length=0,n.length=0,i.length=0}function a(u,d,f,g,_,m){let p=s[t];return p===void 0?(p={id:u.id,object:u,geometry:d,material:f,groupOrder:g,renderOrder:u.renderOrder,z:_,group:m},s[t]=p):(p.id=u.id,p.object=u,p.geometry=d,p.material=f,p.groupOrder=g,p.renderOrder=u.renderOrder,p.z=_,p.group=m),t++,p}function o(u,d,f,g,_,m){const p=a(u,d,f,g,_,m);f.transmission>0?n.push(p):f.transparent===!0?i.push(p):e.push(p)}function c(u,d,f,g,_,m){const p=a(u,d,f,g,_,m);f.transmission>0?n.unshift(p):f.transparent===!0?i.unshift(p):e.unshift(p)}function l(u,d){e.length>1&&e.sort(u||Rm),n.length>1&&n.sort(d||Ml),i.length>1&&i.sort(d||Ml)}function h(){for(let u=t,d=s.length;u<d;u++){const f=s[u];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:e,transmissive:n,transparent:i,init:r,push:o,unshift:c,finish:h,sort:l}}function Cm(){let s=new WeakMap;function t(n,i){const r=s.get(n);let a;return r===void 0?(a=new yl,s.set(n,[a])):i>=r.length?(a=new yl,r.push(a)):a=r[i],a}function e(){s=new WeakMap}return{get:t,dispose:e}}function Pm(){const s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new P,color:new Q};break;case"SpotLight":e={position:new P,direction:new P,color:new Q,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new P,color:new Q,distance:0,decay:0};break;case"HemisphereLight":e={direction:new P,skyColor:new Q,groundColor:new Q};break;case"RectAreaLight":e={color:new Q,position:new P,halfWidth:new P,halfHeight:new P};break}return s[t.id]=e,e}}}function Lm(){const s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Mt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Mt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Mt,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[t.id]=e,e}}}let Dm=0;function Im(s,t){return(t.castShadow?2:0)-(s.castShadow?2:0)+(t.map?1:0)-(s.map?1:0)}function Um(s){const t=new Pm,e=Lm(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new P);const i=new P,r=new ie,a=new ie;function o(l){let h=0,u=0,d=0;for(let S=0;S<9;S++)n.probe[S].set(0,0,0);let f=0,g=0,_=0,m=0,p=0,E=0,w=0,M=0,R=0,b=0,A=0;l.sort(Im);for(let S=0,v=l.length;S<v;S++){const L=l[S],k=L.color,B=L.intensity,H=L.distance,X=L.shadow&&L.shadow.map?L.shadow.map.texture:null;if(L.isAmbientLight)h+=k.r*B,u+=k.g*B,d+=k.b*B;else if(L.isLightProbe){for(let W=0;W<9;W++)n.probe[W].addScaledVector(L.sh.coefficients[W],B);A++}else if(L.isDirectionalLight){const W=t.get(L);if(W.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){const Z=L.shadow,G=e.get(L);G.shadowIntensity=Z.intensity,G.shadowBias=Z.bias,G.shadowNormalBias=Z.normalBias,G.shadowRadius=Z.radius,G.shadowMapSize=Z.mapSize,n.directionalShadow[f]=G,n.directionalShadowMap[f]=X,n.directionalShadowMatrix[f]=L.shadow.matrix,E++}n.directional[f]=W,f++}else if(L.isSpotLight){const W=t.get(L);W.position.setFromMatrixPosition(L.matrixWorld),W.color.copy(k).multiplyScalar(B),W.distance=H,W.coneCos=Math.cos(L.angle),W.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),W.decay=L.decay,n.spot[_]=W;const Z=L.shadow;if(L.map&&(n.spotLightMap[R]=L.map,R++,Z.updateMatrices(L),L.castShadow&&b++),n.spotLightMatrix[_]=Z.matrix,L.castShadow){const G=e.get(L);G.shadowIntensity=Z.intensity,G.shadowBias=Z.bias,G.shadowNormalBias=Z.normalBias,G.shadowRadius=Z.radius,G.shadowMapSize=Z.mapSize,n.spotShadow[_]=G,n.spotShadowMap[_]=X,M++}_++}else if(L.isRectAreaLight){const W=t.get(L);W.color.copy(k).multiplyScalar(B),W.halfWidth.set(L.width*.5,0,0),W.halfHeight.set(0,L.height*.5,0),n.rectArea[m]=W,m++}else if(L.isPointLight){const W=t.get(L);if(W.color.copy(L.color).multiplyScalar(L.intensity),W.distance=L.distance,W.decay=L.decay,L.castShadow){const Z=L.shadow,G=e.get(L);G.shadowIntensity=Z.intensity,G.shadowBias=Z.bias,G.shadowNormalBias=Z.normalBias,G.shadowRadius=Z.radius,G.shadowMapSize=Z.mapSize,G.shadowCameraNear=Z.camera.near,G.shadowCameraFar=Z.camera.far,n.pointShadow[g]=G,n.pointShadowMap[g]=X,n.pointShadowMatrix[g]=L.shadow.matrix,w++}n.point[g]=W,g++}else if(L.isHemisphereLight){const W=t.get(L);W.skyColor.copy(L.color).multiplyScalar(B),W.groundColor.copy(L.groundColor).multiplyScalar(B),n.hemi[p]=W,p++}}m>0&&(s.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=it.LTC_FLOAT_1,n.rectAreaLTC2=it.LTC_FLOAT_2):(n.rectAreaLTC1=it.LTC_HALF_1,n.rectAreaLTC2=it.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=d;const C=n.hash;(C.directionalLength!==f||C.pointLength!==g||C.spotLength!==_||C.rectAreaLength!==m||C.hemiLength!==p||C.numDirectionalShadows!==E||C.numPointShadows!==w||C.numSpotShadows!==M||C.numSpotMaps!==R||C.numLightProbes!==A)&&(n.directional.length=f,n.spot.length=_,n.rectArea.length=m,n.point.length=g,n.hemi.length=p,n.directionalShadow.length=E,n.directionalShadowMap.length=E,n.pointShadow.length=w,n.pointShadowMap.length=w,n.spotShadow.length=M,n.spotShadowMap.length=M,n.directionalShadowMatrix.length=E,n.pointShadowMatrix.length=w,n.spotLightMatrix.length=M+R-b,n.spotLightMap.length=R,n.numSpotLightShadowsWithMaps=b,n.numLightProbes=A,C.directionalLength=f,C.pointLength=g,C.spotLength=_,C.rectAreaLength=m,C.hemiLength=p,C.numDirectionalShadows=E,C.numPointShadows=w,C.numSpotShadows=M,C.numSpotMaps=R,C.numLightProbes=A,n.version=Dm++)}function c(l,h){let u=0,d=0,f=0,g=0,_=0;const m=h.matrixWorldInverse;for(let p=0,E=l.length;p<E;p++){const w=l[p];if(w.isDirectionalLight){const M=n.directional[u];M.direction.setFromMatrixPosition(w.matrixWorld),i.setFromMatrixPosition(w.target.matrixWorld),M.direction.sub(i),M.direction.transformDirection(m),u++}else if(w.isSpotLight){const M=n.spot[f];M.position.setFromMatrixPosition(w.matrixWorld),M.position.applyMatrix4(m),M.direction.setFromMatrixPosition(w.matrixWorld),i.setFromMatrixPosition(w.target.matrixWorld),M.direction.sub(i),M.direction.transformDirection(m),f++}else if(w.isRectAreaLight){const M=n.rectArea[g];M.position.setFromMatrixPosition(w.matrixWorld),M.position.applyMatrix4(m),a.identity(),r.copy(w.matrixWorld),r.premultiply(m),a.extractRotation(r),M.halfWidth.set(w.width*.5,0,0),M.halfHeight.set(0,w.height*.5,0),M.halfWidth.applyMatrix4(a),M.halfHeight.applyMatrix4(a),g++}else if(w.isPointLight){const M=n.point[d];M.position.setFromMatrixPosition(w.matrixWorld),M.position.applyMatrix4(m),d++}else if(w.isHemisphereLight){const M=n.hemi[_];M.direction.setFromMatrixPosition(w.matrixWorld),M.direction.transformDirection(m),_++}}}return{setup:o,setupView:c,state:n}}function Sl(s){const t=new Um(s),e=[],n=[];function i(h){l.camera=h,e.length=0,n.length=0}function r(h){e.push(h)}function a(h){n.push(h)}function o(){t.setup(e)}function c(h){t.setupView(e,h)}const l={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:i,state:l,setupLights:o,setupLightsView:c,pushLight:r,pushShadow:a}}function Nm(s){let t=new WeakMap;function e(i,r=0){const a=t.get(i);let o;return a===void 0?(o=new Sl(s),t.set(i,[o])):r>=a.length?(o=new Sl(s),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}const Fm=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Om=`uniform sampler2D shadow_pass;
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
}`;function Bm(s,t,e){let n=new no;const i=new Mt,r=new Mt,a=new ne,o=new au({depthPacking:nh}),c=new ou,l={},h=e.maxTextureSize,u={[Pn]:Pe,[Pe]:Pn,[Ue]:Ue},d=new Me({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Mt},radius:{value:4}},vertexShader:Fm,fragmentShader:Om}),f=d.clone();f.defines.HORIZONTAL_PASS=1;const g=new Re;g.setAttribute("position",new xe(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const _=new nt(g,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Cl;let p=this.type;this.render=function(b,A,C){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||b.length===0)return;const S=s.getRenderTarget(),v=s.getActiveCubeFace(),L=s.getActiveMipmapLevel(),k=s.state;k.setBlending(bn),k.buffers.color.setClear(1,1,1,1),k.buffers.depth.setTest(!0),k.setScissorTest(!1);const B=p!==Sn&&this.type===Sn,H=p===Sn&&this.type!==Sn;for(let X=0,W=b.length;X<W;X++){const Z=b[X],G=Z.shadow;if(G===void 0){console.warn("THREE.WebGLShadowMap:",Z,"has no shadow.");continue}if(G.autoUpdate===!1&&G.needsUpdate===!1)continue;i.copy(G.mapSize);const st=G.getFrameExtents();if(i.multiply(st),r.copy(G.mapSize),(i.x>h||i.y>h)&&(i.x>h&&(r.x=Math.floor(h/st.x),i.x=r.x*st.x,G.mapSize.x=r.x),i.y>h&&(r.y=Math.floor(h/st.y),i.y=r.y*st.y,G.mapSize.y=r.y)),G.map===null||B===!0||H===!0){const St=this.type!==Sn?{minFilter:$e,magFilter:$e}:{};G.map!==null&&G.map.dispose(),G.map=new un(i.x,i.y,St),G.map.texture.name=Z.name+".shadowMap",G.camera.updateProjectionMatrix()}s.setRenderTarget(G.map),s.clear();const ft=G.getViewportCount();for(let St=0;St<ft;St++){const Ot=G.getViewport(St);a.set(r.x*Ot.x,r.y*Ot.y,r.x*Ot.z,r.y*Ot.w),k.viewport(a),G.updateMatrices(Z,St),n=G.getFrustum(),M(A,C,G.camera,Z,this.type)}G.isPointLightShadow!==!0&&this.type===Sn&&E(G,C),G.needsUpdate=!1}p=this.type,m.needsUpdate=!1,s.setRenderTarget(S,v,L)};function E(b,A){const C=t.update(_);d.defines.VSM_SAMPLES!==b.blurSamples&&(d.defines.VSM_SAMPLES=b.blurSamples,f.defines.VSM_SAMPLES=b.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),b.mapPass===null&&(b.mapPass=new un(i.x,i.y)),d.uniforms.shadow_pass.value=b.map.texture,d.uniforms.resolution.value=b.mapSize,d.uniforms.radius.value=b.radius,s.setRenderTarget(b.mapPass),s.clear(),s.renderBufferDirect(A,null,C,d,_,null),f.uniforms.shadow_pass.value=b.mapPass.texture,f.uniforms.resolution.value=b.mapSize,f.uniforms.radius.value=b.radius,s.setRenderTarget(b.map),s.clear(),s.renderBufferDirect(A,null,C,f,_,null)}function w(b,A,C,S){let v=null;const L=C.isPointLight===!0?b.customDistanceMaterial:b.customDepthMaterial;if(L!==void 0)v=L;else if(v=C.isPointLight===!0?c:o,s.localClippingEnabled&&A.clipShadows===!0&&Array.isArray(A.clippingPlanes)&&A.clippingPlanes.length!==0||A.displacementMap&&A.displacementScale!==0||A.alphaMap&&A.alphaTest>0||A.map&&A.alphaTest>0){const k=v.uuid,B=A.uuid;let H=l[k];H===void 0&&(H={},l[k]=H);let X=H[B];X===void 0&&(X=v.clone(),H[B]=X,A.addEventListener("dispose",R)),v=X}if(v.visible=A.visible,v.wireframe=A.wireframe,S===Sn?v.side=A.shadowSide!==null?A.shadowSide:A.side:v.side=A.shadowSide!==null?A.shadowSide:u[A.side],v.alphaMap=A.alphaMap,v.alphaTest=A.alphaTest,v.map=A.map,v.clipShadows=A.clipShadows,v.clippingPlanes=A.clippingPlanes,v.clipIntersection=A.clipIntersection,v.displacementMap=A.displacementMap,v.displacementScale=A.displacementScale,v.displacementBias=A.displacementBias,v.wireframeLinewidth=A.wireframeLinewidth,v.linewidth=A.linewidth,C.isPointLight===!0&&v.isMeshDistanceMaterial===!0){const k=s.properties.get(v);k.light=C}return v}function M(b,A,C,S,v){if(b.visible===!1)return;if(b.layers.test(A.layers)&&(b.isMesh||b.isLine||b.isPoints)&&(b.castShadow||b.receiveShadow&&v===Sn)&&(!b.frustumCulled||n.intersectsObject(b))){b.modelViewMatrix.multiplyMatrices(C.matrixWorldInverse,b.matrixWorld);const B=t.update(b),H=b.material;if(Array.isArray(H)){const X=B.groups;for(let W=0,Z=X.length;W<Z;W++){const G=X[W],st=H[G.materialIndex];if(st&&st.visible){const ft=w(b,st,S,v);b.onBeforeShadow(s,b,A,C,B,ft,G),s.renderBufferDirect(C,null,B,ft,b,G),b.onAfterShadow(s,b,A,C,B,ft,G)}}}else if(H.visible){const X=w(b,H,S,v);b.onBeforeShadow(s,b,A,C,B,X,null),s.renderBufferDirect(C,null,B,X,b,null),b.onAfterShadow(s,b,A,C,B,X,null)}}const k=b.children;for(let B=0,H=k.length;B<H;B++)M(k[B],A,C,S,v)}function R(b){b.target.removeEventListener("dispose",R);for(const C in l){const S=l[C],v=b.target.uuid;v in S&&(S[v].dispose(),delete S[v])}}}const zm={[ia]:sa,[ra]:la,[aa]:ca,[Fi]:oa,[sa]:ia,[la]:ra,[ca]:aa,[oa]:Fi};function km(s,t){function e(){let I=!1;const rt=new ne;let V=null;const K=new ne(0,0,0,0);return{setMask:function(ht){V!==ht&&!I&&(s.colorMask(ht,ht,ht,ht),V=ht)},setLocked:function(ht){I=ht},setClear:function(ht,ct,It,me,Le){Le===!0&&(ht*=me,ct*=me,It*=me),rt.set(ht,ct,It,me),K.equals(rt)===!1&&(s.clearColor(ht,ct,It,me),K.copy(rt))},reset:function(){I=!1,V=null,K.set(-1,0,0,0)}}}function n(){let I=!1,rt=!1,V=null,K=null,ht=null;return{setReversed:function(ct){if(rt!==ct){const It=t.get("EXT_clip_control");rt?It.clipControlEXT(It.LOWER_LEFT_EXT,It.ZERO_TO_ONE_EXT):It.clipControlEXT(It.LOWER_LEFT_EXT,It.NEGATIVE_ONE_TO_ONE_EXT);const me=ht;ht=null,this.setClear(me)}rt=ct},getReversed:function(){return rt},setTest:function(ct){ct?ot(s.DEPTH_TEST):At(s.DEPTH_TEST)},setMask:function(ct){V!==ct&&!I&&(s.depthMask(ct),V=ct)},setFunc:function(ct){if(rt&&(ct=zm[ct]),K!==ct){switch(ct){case ia:s.depthFunc(s.NEVER);break;case sa:s.depthFunc(s.ALWAYS);break;case ra:s.depthFunc(s.LESS);break;case Fi:s.depthFunc(s.LEQUAL);break;case aa:s.depthFunc(s.EQUAL);break;case oa:s.depthFunc(s.GEQUAL);break;case la:s.depthFunc(s.GREATER);break;case ca:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}K=ct}},setLocked:function(ct){I=ct},setClear:function(ct){ht!==ct&&(rt&&(ct=1-ct),s.clearDepth(ct),ht=ct)},reset:function(){I=!1,V=null,K=null,ht=null,rt=!1}}}function i(){let I=!1,rt=null,V=null,K=null,ht=null,ct=null,It=null,me=null,Le=null;return{setTest:function(Qt){I||(Qt?ot(s.STENCIL_TEST):At(s.STENCIL_TEST))},setMask:function(Qt){rt!==Qt&&!I&&(s.stencilMask(Qt),rt=Qt)},setFunc:function(Qt,nn,gn){(V!==Qt||K!==nn||ht!==gn)&&(s.stencilFunc(Qt,nn,gn),V=Qt,K=nn,ht=gn)},setOp:function(Qt,nn,gn){(ct!==Qt||It!==nn||me!==gn)&&(s.stencilOp(Qt,nn,gn),ct=Qt,It=nn,me=gn)},setLocked:function(Qt){I=Qt},setClear:function(Qt){Le!==Qt&&(s.clearStencil(Qt),Le=Qt)},reset:function(){I=!1,rt=null,V=null,K=null,ht=null,ct=null,It=null,me=null,Le=null}}}const r=new e,a=new n,o=new i,c=new WeakMap,l=new WeakMap;let h={},u={},d=new WeakMap,f=[],g=null,_=!1,m=null,p=null,E=null,w=null,M=null,R=null,b=null,A=new Q(0,0,0),C=0,S=!1,v=null,L=null,k=null,B=null,H=null;const X=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let W=!1,Z=0;const G=s.getParameter(s.VERSION);G.indexOf("WebGL")!==-1?(Z=parseFloat(/^WebGL (\d)/.exec(G)[1]),W=Z>=1):G.indexOf("OpenGL ES")!==-1&&(Z=parseFloat(/^OpenGL ES (\d)/.exec(G)[1]),W=Z>=2);let st=null,ft={};const St=s.getParameter(s.SCISSOR_BOX),Ot=s.getParameter(s.VIEWPORT),se=new ne().fromArray(St),Y=new ne().fromArray(Ot);function et(I,rt,V,K){const ht=new Uint8Array(4),ct=s.createTexture();s.bindTexture(I,ct),s.texParameteri(I,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(I,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let It=0;It<V;It++)I===s.TEXTURE_3D||I===s.TEXTURE_2D_ARRAY?s.texImage3D(rt,0,s.RGBA,1,1,K,0,s.RGBA,s.UNSIGNED_BYTE,ht):s.texImage2D(rt+It,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,ht);return ct}const vt={};vt[s.TEXTURE_2D]=et(s.TEXTURE_2D,s.TEXTURE_2D,1),vt[s.TEXTURE_CUBE_MAP]=et(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),vt[s.TEXTURE_2D_ARRAY]=et(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),vt[s.TEXTURE_3D]=et(s.TEXTURE_3D,s.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),ot(s.DEPTH_TEST),a.setFunc(Fi),Ht(!1),Gt(vo),ot(s.CULL_FACE),D(bn);function ot(I){h[I]!==!0&&(s.enable(I),h[I]=!0)}function At(I){h[I]!==!1&&(s.disable(I),h[I]=!1)}function Pt(I,rt){return u[I]!==rt?(s.bindFramebuffer(I,rt),u[I]=rt,I===s.DRAW_FRAMEBUFFER&&(u[s.FRAMEBUFFER]=rt),I===s.FRAMEBUFFER&&(u[s.DRAW_FRAMEBUFFER]=rt),!0):!1}function Bt(I,rt){let V=f,K=!1;if(I){V=d.get(rt),V===void 0&&(V=[],d.set(rt,V));const ht=I.textures;if(V.length!==ht.length||V[0]!==s.COLOR_ATTACHMENT0){for(let ct=0,It=ht.length;ct<It;ct++)V[ct]=s.COLOR_ATTACHMENT0+ct;V.length=ht.length,K=!0}}else V[0]!==s.BACK&&(V[0]=s.BACK,K=!0);K&&s.drawBuffers(V)}function fe(I){return g!==I?(s.useProgram(I),g=I,!0):!1}const Xt={[ti]:s.FUNC_ADD,[Uc]:s.FUNC_SUBTRACT,[Nc]:s.FUNC_REVERSE_SUBTRACT};Xt[Fc]=s.MIN,Xt[Oc]=s.MAX;const _e={[Bc]:s.ZERO,[zc]:s.ONE,[kc]:s.SRC_COLOR,[ea]:s.SRC_ALPHA,[qc]:s.SRC_ALPHA_SATURATE,[Wc]:s.DST_COLOR,[Gc]:s.DST_ALPHA,[Hc]:s.ONE_MINUS_SRC_COLOR,[na]:s.ONE_MINUS_SRC_ALPHA,[Xc]:s.ONE_MINUS_DST_COLOR,[Vc]:s.ONE_MINUS_DST_ALPHA,[Yc]:s.CONSTANT_COLOR,[$c]:s.ONE_MINUS_CONSTANT_COLOR,[Kc]:s.CONSTANT_ALPHA,[Zc]:s.ONE_MINUS_CONSTANT_ALPHA};function D(I,rt,V,K,ht,ct,It,me,Le,Qt){if(I===bn){_===!0&&(At(s.BLEND),_=!1);return}if(_===!1&&(ot(s.BLEND),_=!0),I!==Ic){if(I!==m||Qt!==S){if((p!==ti||M!==ti)&&(s.blendEquation(s.FUNC_ADD),p=ti,M=ti),Qt)switch(I){case Di:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Ne:s.blendFunc(s.ONE,s.ONE);break;case xo:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case Mo:s.blendFuncSeparate(s.ZERO,s.SRC_COLOR,s.ZERO,s.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",I);break}else switch(I){case Di:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Ne:s.blendFunc(s.SRC_ALPHA,s.ONE);break;case xo:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case Mo:s.blendFunc(s.ZERO,s.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",I);break}E=null,w=null,R=null,b=null,A.set(0,0,0),C=0,m=I,S=Qt}return}ht=ht||rt,ct=ct||V,It=It||K,(rt!==p||ht!==M)&&(s.blendEquationSeparate(Xt[rt],Xt[ht]),p=rt,M=ht),(V!==E||K!==w||ct!==R||It!==b)&&(s.blendFuncSeparate(_e[V],_e[K],_e[ct],_e[It]),E=V,w=K,R=ct,b=It),(me.equals(A)===!1||Le!==C)&&(s.blendColor(me.r,me.g,me.b,Le),A.copy(me),C=Le),m=I,S=!1}function Ke(I,rt){I.side===Ue?At(s.CULL_FACE):ot(s.CULL_FACE);let V=I.side===Pe;rt&&(V=!V),Ht(V),I.blending===Di&&I.transparent===!1?D(bn):D(I.blending,I.blendEquation,I.blendSrc,I.blendDst,I.blendEquationAlpha,I.blendSrcAlpha,I.blendDstAlpha,I.blendColor,I.blendAlpha,I.premultipliedAlpha),a.setFunc(I.depthFunc),a.setTest(I.depthTest),a.setMask(I.depthWrite),r.setMask(I.colorWrite);const K=I.stencilWrite;o.setTest(K),K&&(o.setMask(I.stencilWriteMask),o.setFunc(I.stencilFunc,I.stencilRef,I.stencilFuncMask),o.setOp(I.stencilFail,I.stencilZFail,I.stencilZPass)),he(I.polygonOffset,I.polygonOffsetFactor,I.polygonOffsetUnits),I.alphaToCoverage===!0?ot(s.SAMPLE_ALPHA_TO_COVERAGE):At(s.SAMPLE_ALPHA_TO_COVERAGE)}function Ht(I){v!==I&&(I?s.frontFace(s.CW):s.frontFace(s.CCW),v=I)}function Gt(I){I!==Lc?(ot(s.CULL_FACE),I!==L&&(I===vo?s.cullFace(s.BACK):I===Dc?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):At(s.CULL_FACE),L=I}function Et(I){I!==k&&(W&&s.lineWidth(I),k=I)}function he(I,rt,V){I?(ot(s.POLYGON_OFFSET_FILL),(B!==rt||H!==V)&&(s.polygonOffset(rt,V),B=rt,H=V)):At(s.POLYGON_OFFSET_FILL)}function yt(I){I?ot(s.SCISSOR_TEST):At(s.SCISSOR_TEST)}function T(I){I===void 0&&(I=s.TEXTURE0+X-1),st!==I&&(s.activeTexture(I),st=I)}function x(I,rt,V){V===void 0&&(st===null?V=s.TEXTURE0+X-1:V=st);let K=ft[V];K===void 0&&(K={type:void 0,texture:void 0},ft[V]=K),(K.type!==I||K.texture!==rt)&&(st!==V&&(s.activeTexture(V),st=V),s.bindTexture(I,rt||vt[I]),K.type=I,K.texture=rt)}function F(){const I=ft[st];I!==void 0&&I.type!==void 0&&(s.bindTexture(I.type,null),I.type=void 0,I.texture=void 0)}function $(){try{s.compressedTexImage2D.apply(s,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function j(){try{s.compressedTexImage3D.apply(s,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function q(){try{s.texSubImage2D.apply(s,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function xt(){try{s.texSubImage3D.apply(s,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function lt(){try{s.compressedTexSubImage2D.apply(s,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function pt(){try{s.compressedTexSubImage3D.apply(s,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function qt(){try{s.texStorage2D.apply(s,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function tt(){try{s.texStorage3D.apply(s,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function mt(){try{s.texImage2D.apply(s,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function Tt(){try{s.texImage3D.apply(s,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function Rt(I){se.equals(I)===!1&&(s.scissor(I.x,I.y,I.z,I.w),se.copy(I))}function gt(I){Y.equals(I)===!1&&(s.viewport(I.x,I.y,I.z,I.w),Y.copy(I))}function Vt(I,rt){let V=l.get(rt);V===void 0&&(V=new WeakMap,l.set(rt,V));let K=V.get(I);K===void 0&&(K=s.getUniformBlockIndex(rt,I.name),V.set(I,K))}function Nt(I,rt){const K=l.get(rt).get(I);c.get(rt)!==K&&(s.uniformBlockBinding(rt,K,I.__bindingPointIndex),c.set(rt,K))}function ce(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),a.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),h={},st=null,ft={},u={},d=new WeakMap,f=[],g=null,_=!1,m=null,p=null,E=null,w=null,M=null,R=null,b=null,A=new Q(0,0,0),C=0,S=!1,v=null,L=null,k=null,B=null,H=null,se.set(0,0,s.canvas.width,s.canvas.height),Y.set(0,0,s.canvas.width,s.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:ot,disable:At,bindFramebuffer:Pt,drawBuffers:Bt,useProgram:fe,setBlending:D,setMaterial:Ke,setFlipSided:Ht,setCullFace:Gt,setLineWidth:Et,setPolygonOffset:he,setScissorTest:yt,activeTexture:T,bindTexture:x,unbindTexture:F,compressedTexImage2D:$,compressedTexImage3D:j,texImage2D:mt,texImage3D:Tt,updateUBOMapping:Vt,uniformBlockBinding:Nt,texStorage2D:qt,texStorage3D:tt,texSubImage2D:q,texSubImage3D:xt,compressedTexSubImage2D:lt,compressedTexSubImage3D:pt,scissor:Rt,viewport:gt,reset:ce}}function Hm(s,t,e,n,i,r,a){const o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new Mt,h=new WeakMap;let u;const d=new WeakMap;let f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(T,x){return f?new OffscreenCanvas(T,x):ar("canvas")}function _(T,x,F){let $=1;const j=yt(T);if((j.width>F||j.height>F)&&($=F/Math.max(j.width,j.height)),$<1)if(typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&T instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&T instanceof ImageBitmap||typeof VideoFrame<"u"&&T instanceof VideoFrame){const q=Math.floor($*j.width),xt=Math.floor($*j.height);u===void 0&&(u=g(q,xt));const lt=x?g(q,xt):u;return lt.width=q,lt.height=xt,lt.getContext("2d").drawImage(T,0,0,q,xt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+j.width+"x"+j.height+") to ("+q+"x"+xt+")."),lt}else return"data"in T&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+j.width+"x"+j.height+")."),T;return T}function m(T){return T.generateMipmaps}function p(T){s.generateMipmap(T)}function E(T){return T.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:T.isWebGL3DRenderTarget?s.TEXTURE_3D:T.isWebGLArrayRenderTarget||T.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function w(T,x,F,$,j=!1){if(T!==null){if(s[T]!==void 0)return s[T];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+T+"'")}let q=x;if(x===s.RED&&(F===s.FLOAT&&(q=s.R32F),F===s.HALF_FLOAT&&(q=s.R16F),F===s.UNSIGNED_BYTE&&(q=s.R8)),x===s.RED_INTEGER&&(F===s.UNSIGNED_BYTE&&(q=s.R8UI),F===s.UNSIGNED_SHORT&&(q=s.R16UI),F===s.UNSIGNED_INT&&(q=s.R32UI),F===s.BYTE&&(q=s.R8I),F===s.SHORT&&(q=s.R16I),F===s.INT&&(q=s.R32I)),x===s.RG&&(F===s.FLOAT&&(q=s.RG32F),F===s.HALF_FLOAT&&(q=s.RG16F),F===s.UNSIGNED_BYTE&&(q=s.RG8)),x===s.RG_INTEGER&&(F===s.UNSIGNED_BYTE&&(q=s.RG8UI),F===s.UNSIGNED_SHORT&&(q=s.RG16UI),F===s.UNSIGNED_INT&&(q=s.RG32UI),F===s.BYTE&&(q=s.RG8I),F===s.SHORT&&(q=s.RG16I),F===s.INT&&(q=s.RG32I)),x===s.RGB_INTEGER&&(F===s.UNSIGNED_BYTE&&(q=s.RGB8UI),F===s.UNSIGNED_SHORT&&(q=s.RGB16UI),F===s.UNSIGNED_INT&&(q=s.RGB32UI),F===s.BYTE&&(q=s.RGB8I),F===s.SHORT&&(q=s.RGB16I),F===s.INT&&(q=s.RGB32I)),x===s.RGBA_INTEGER&&(F===s.UNSIGNED_BYTE&&(q=s.RGBA8UI),F===s.UNSIGNED_SHORT&&(q=s.RGBA16UI),F===s.UNSIGNED_INT&&(q=s.RGBA32UI),F===s.BYTE&&(q=s.RGBA8I),F===s.SHORT&&(q=s.RGBA16I),F===s.INT&&(q=s.RGBA32I)),x===s.RGB&&F===s.UNSIGNED_INT_5_9_9_9_REV&&(q=s.RGB9_E5),x===s.RGBA){const xt=j?sr:$t.getTransfer($);F===s.FLOAT&&(q=s.RGBA32F),F===s.HALF_FLOAT&&(q=s.RGBA16F),F===s.UNSIGNED_BYTE&&(q=xt===te?s.SRGB8_ALPHA8:s.RGBA8),F===s.UNSIGNED_SHORT_4_4_4_4&&(q=s.RGBA4),F===s.UNSIGNED_SHORT_5_5_5_1&&(q=s.RGB5_A1)}return(q===s.R16F||q===s.R32F||q===s.RG16F||q===s.RG32F||q===s.RGBA16F||q===s.RGBA32F)&&t.get("EXT_color_buffer_float"),q}function M(T,x){let F;return T?x===null||x===ri||x===zi?F=s.DEPTH24_STENCIL8:x===fn?F=s.DEPTH32F_STENCIL8:x===ps&&(F=s.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):x===null||x===ri||x===zi?F=s.DEPTH_COMPONENT24:x===fn?F=s.DEPTH_COMPONENT32F:x===ps&&(F=s.DEPTH_COMPONENT16),F}function R(T,x){return m(T)===!0||T.isFramebufferTexture&&T.minFilter!==$e&&T.minFilter!==hn?Math.log2(Math.max(x.width,x.height))+1:T.mipmaps!==void 0&&T.mipmaps.length>0?T.mipmaps.length:T.isCompressedTexture&&Array.isArray(T.image)?x.mipmaps.length:1}function b(T){const x=T.target;x.removeEventListener("dispose",b),C(x),x.isVideoTexture&&h.delete(x)}function A(T){const x=T.target;x.removeEventListener("dispose",A),v(x)}function C(T){const x=n.get(T);if(x.__webglInit===void 0)return;const F=T.source,$=d.get(F);if($){const j=$[x.__cacheKey];j.usedTimes--,j.usedTimes===0&&S(T),Object.keys($).length===0&&d.delete(F)}n.remove(T)}function S(T){const x=n.get(T);s.deleteTexture(x.__webglTexture);const F=T.source,$=d.get(F);delete $[x.__cacheKey],a.memory.textures--}function v(T){const x=n.get(T);if(T.depthTexture&&(T.depthTexture.dispose(),n.remove(T.depthTexture)),T.isWebGLCubeRenderTarget)for(let $=0;$<6;$++){if(Array.isArray(x.__webglFramebuffer[$]))for(let j=0;j<x.__webglFramebuffer[$].length;j++)s.deleteFramebuffer(x.__webglFramebuffer[$][j]);else s.deleteFramebuffer(x.__webglFramebuffer[$]);x.__webglDepthbuffer&&s.deleteRenderbuffer(x.__webglDepthbuffer[$])}else{if(Array.isArray(x.__webglFramebuffer))for(let $=0;$<x.__webglFramebuffer.length;$++)s.deleteFramebuffer(x.__webglFramebuffer[$]);else s.deleteFramebuffer(x.__webglFramebuffer);if(x.__webglDepthbuffer&&s.deleteRenderbuffer(x.__webglDepthbuffer),x.__webglMultisampledFramebuffer&&s.deleteFramebuffer(x.__webglMultisampledFramebuffer),x.__webglColorRenderbuffer)for(let $=0;$<x.__webglColorRenderbuffer.length;$++)x.__webglColorRenderbuffer[$]&&s.deleteRenderbuffer(x.__webglColorRenderbuffer[$]);x.__webglDepthRenderbuffer&&s.deleteRenderbuffer(x.__webglDepthRenderbuffer)}const F=T.textures;for(let $=0,j=F.length;$<j;$++){const q=n.get(F[$]);q.__webglTexture&&(s.deleteTexture(q.__webglTexture),a.memory.textures--),n.remove(F[$])}n.remove(T)}let L=0;function k(){L=0}function B(){const T=L;return T>=i.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+T+" texture units while this GPU supports only "+i.maxTextures),L+=1,T}function H(T){const x=[];return x.push(T.wrapS),x.push(T.wrapT),x.push(T.wrapR||0),x.push(T.magFilter),x.push(T.minFilter),x.push(T.anisotropy),x.push(T.internalFormat),x.push(T.format),x.push(T.type),x.push(T.generateMipmaps),x.push(T.premultiplyAlpha),x.push(T.flipY),x.push(T.unpackAlignment),x.push(T.colorSpace),x.join()}function X(T,x){const F=n.get(T);if(T.isVideoTexture&&Et(T),T.isRenderTargetTexture===!1&&T.version>0&&F.__version!==T.version){const $=T.image;if($===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if($.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Y(F,T,x);return}}e.bindTexture(s.TEXTURE_2D,F.__webglTexture,s.TEXTURE0+x)}function W(T,x){const F=n.get(T);if(T.version>0&&F.__version!==T.version){Y(F,T,x);return}e.bindTexture(s.TEXTURE_2D_ARRAY,F.__webglTexture,s.TEXTURE0+x)}function Z(T,x){const F=n.get(T);if(T.version>0&&F.__version!==T.version){Y(F,T,x);return}e.bindTexture(s.TEXTURE_3D,F.__webglTexture,s.TEXTURE0+x)}function G(T,x){const F=n.get(T);if(T.version>0&&F.__version!==T.version){et(F,T,x);return}e.bindTexture(s.TEXTURE_CUBE_MAP,F.__webglTexture,s.TEXTURE0+x)}const st={[fs]:s.REPEAT,[ni]:s.CLAMP_TO_EDGE,[da]:s.MIRRORED_REPEAT},ft={[$e]:s.NEAREST,[th]:s.NEAREST_MIPMAP_NEAREST,[ys]:s.NEAREST_MIPMAP_LINEAR,[hn]:s.LINEAR,[gr]:s.LINEAR_MIPMAP_NEAREST,[Bn]:s.LINEAR_MIPMAP_LINEAR},St={[sh]:s.NEVER,[hh]:s.ALWAYS,[rh]:s.LESS,[$l]:s.LEQUAL,[ah]:s.EQUAL,[ch]:s.GEQUAL,[oh]:s.GREATER,[lh]:s.NOTEQUAL};function Ot(T,x){if(x.type===fn&&t.has("OES_texture_float_linear")===!1&&(x.magFilter===hn||x.magFilter===gr||x.magFilter===ys||x.magFilter===Bn||x.minFilter===hn||x.minFilter===gr||x.minFilter===ys||x.minFilter===Bn)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(T,s.TEXTURE_WRAP_S,st[x.wrapS]),s.texParameteri(T,s.TEXTURE_WRAP_T,st[x.wrapT]),(T===s.TEXTURE_3D||T===s.TEXTURE_2D_ARRAY)&&s.texParameteri(T,s.TEXTURE_WRAP_R,st[x.wrapR]),s.texParameteri(T,s.TEXTURE_MAG_FILTER,ft[x.magFilter]),s.texParameteri(T,s.TEXTURE_MIN_FILTER,ft[x.minFilter]),x.compareFunction&&(s.texParameteri(T,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(T,s.TEXTURE_COMPARE_FUNC,St[x.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(x.magFilter===$e||x.minFilter!==ys&&x.minFilter!==Bn||x.type===fn&&t.has("OES_texture_float_linear")===!1)return;if(x.anisotropy>1||n.get(x).__currentAnisotropy){const F=t.get("EXT_texture_filter_anisotropic");s.texParameterf(T,F.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(x.anisotropy,i.getMaxAnisotropy())),n.get(x).__currentAnisotropy=x.anisotropy}}}function se(T,x){let F=!1;T.__webglInit===void 0&&(T.__webglInit=!0,x.addEventListener("dispose",b));const $=x.source;let j=d.get($);j===void 0&&(j={},d.set($,j));const q=H(x);if(q!==T.__cacheKey){j[q]===void 0&&(j[q]={texture:s.createTexture(),usedTimes:0},a.memory.textures++,F=!0),j[q].usedTimes++;const xt=j[T.__cacheKey];xt!==void 0&&(j[T.__cacheKey].usedTimes--,xt.usedTimes===0&&S(x)),T.__cacheKey=q,T.__webglTexture=j[q].texture}return F}function Y(T,x,F){let $=s.TEXTURE_2D;(x.isDataArrayTexture||x.isCompressedArrayTexture)&&($=s.TEXTURE_2D_ARRAY),x.isData3DTexture&&($=s.TEXTURE_3D);const j=se(T,x),q=x.source;e.bindTexture($,T.__webglTexture,s.TEXTURE0+F);const xt=n.get(q);if(q.version!==xt.__version||j===!0){e.activeTexture(s.TEXTURE0+F);const lt=$t.getPrimaries($t.workingColorSpace),pt=x.colorSpace===Qe?null:$t.getPrimaries(x.colorSpace),qt=x.colorSpace===Qe||lt===pt?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,x.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,x.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,qt);let tt=_(x.image,!1,i.maxTextureSize);tt=he(x,tt);const mt=r.convert(x.format,x.colorSpace),Tt=r.convert(x.type);let Rt=w(x.internalFormat,mt,Tt,x.colorSpace,x.isVideoTexture);Ot($,x);let gt;const Vt=x.mipmaps,Nt=x.isVideoTexture!==!0,ce=xt.__version===void 0||j===!0,I=q.dataReady,rt=R(x,tt);if(x.isDepthTexture)Rt=M(x.format===ki,x.type),ce&&(Nt?e.texStorage2D(s.TEXTURE_2D,1,Rt,tt.width,tt.height):e.texImage2D(s.TEXTURE_2D,0,Rt,tt.width,tt.height,0,mt,Tt,null));else if(x.isDataTexture)if(Vt.length>0){Nt&&ce&&e.texStorage2D(s.TEXTURE_2D,rt,Rt,Vt[0].width,Vt[0].height);for(let V=0,K=Vt.length;V<K;V++)gt=Vt[V],Nt?I&&e.texSubImage2D(s.TEXTURE_2D,V,0,0,gt.width,gt.height,mt,Tt,gt.data):e.texImage2D(s.TEXTURE_2D,V,Rt,gt.width,gt.height,0,mt,Tt,gt.data);x.generateMipmaps=!1}else Nt?(ce&&e.texStorage2D(s.TEXTURE_2D,rt,Rt,tt.width,tt.height),I&&e.texSubImage2D(s.TEXTURE_2D,0,0,0,tt.width,tt.height,mt,Tt,tt.data)):e.texImage2D(s.TEXTURE_2D,0,Rt,tt.width,tt.height,0,mt,Tt,tt.data);else if(x.isCompressedTexture)if(x.isCompressedArrayTexture){Nt&&ce&&e.texStorage3D(s.TEXTURE_2D_ARRAY,rt,Rt,Vt[0].width,Vt[0].height,tt.depth);for(let V=0,K=Vt.length;V<K;V++)if(gt=Vt[V],x.format!==en)if(mt!==null)if(Nt){if(I)if(x.layerUpdates.size>0){const ht=Qo(gt.width,gt.height,x.format,x.type);for(const ct of x.layerUpdates){const It=gt.data.subarray(ct*ht/gt.data.BYTES_PER_ELEMENT,(ct+1)*ht/gt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,V,0,0,ct,gt.width,gt.height,1,mt,It)}x.clearLayerUpdates()}else e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,V,0,0,0,gt.width,gt.height,tt.depth,mt,gt.data)}else e.compressedTexImage3D(s.TEXTURE_2D_ARRAY,V,Rt,gt.width,gt.height,tt.depth,0,gt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Nt?I&&e.texSubImage3D(s.TEXTURE_2D_ARRAY,V,0,0,0,gt.width,gt.height,tt.depth,mt,Tt,gt.data):e.texImage3D(s.TEXTURE_2D_ARRAY,V,Rt,gt.width,gt.height,tt.depth,0,mt,Tt,gt.data)}else{Nt&&ce&&e.texStorage2D(s.TEXTURE_2D,rt,Rt,Vt[0].width,Vt[0].height);for(let V=0,K=Vt.length;V<K;V++)gt=Vt[V],x.format!==en?mt!==null?Nt?I&&e.compressedTexSubImage2D(s.TEXTURE_2D,V,0,0,gt.width,gt.height,mt,gt.data):e.compressedTexImage2D(s.TEXTURE_2D,V,Rt,gt.width,gt.height,0,gt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Nt?I&&e.texSubImage2D(s.TEXTURE_2D,V,0,0,gt.width,gt.height,mt,Tt,gt.data):e.texImage2D(s.TEXTURE_2D,V,Rt,gt.width,gt.height,0,mt,Tt,gt.data)}else if(x.isDataArrayTexture)if(Nt){if(ce&&e.texStorage3D(s.TEXTURE_2D_ARRAY,rt,Rt,tt.width,tt.height,tt.depth),I)if(x.layerUpdates.size>0){const V=Qo(tt.width,tt.height,x.format,x.type);for(const K of x.layerUpdates){const ht=tt.data.subarray(K*V/tt.data.BYTES_PER_ELEMENT,(K+1)*V/tt.data.BYTES_PER_ELEMENT);e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,K,tt.width,tt.height,1,mt,Tt,ht)}x.clearLayerUpdates()}else e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,tt.width,tt.height,tt.depth,mt,Tt,tt.data)}else e.texImage3D(s.TEXTURE_2D_ARRAY,0,Rt,tt.width,tt.height,tt.depth,0,mt,Tt,tt.data);else if(x.isData3DTexture)Nt?(ce&&e.texStorage3D(s.TEXTURE_3D,rt,Rt,tt.width,tt.height,tt.depth),I&&e.texSubImage3D(s.TEXTURE_3D,0,0,0,0,tt.width,tt.height,tt.depth,mt,Tt,tt.data)):e.texImage3D(s.TEXTURE_3D,0,Rt,tt.width,tt.height,tt.depth,0,mt,Tt,tt.data);else if(x.isFramebufferTexture){if(ce)if(Nt)e.texStorage2D(s.TEXTURE_2D,rt,Rt,tt.width,tt.height);else{let V=tt.width,K=tt.height;for(let ht=0;ht<rt;ht++)e.texImage2D(s.TEXTURE_2D,ht,Rt,V,K,0,mt,Tt,null),V>>=1,K>>=1}}else if(Vt.length>0){if(Nt&&ce){const V=yt(Vt[0]);e.texStorage2D(s.TEXTURE_2D,rt,Rt,V.width,V.height)}for(let V=0,K=Vt.length;V<K;V++)gt=Vt[V],Nt?I&&e.texSubImage2D(s.TEXTURE_2D,V,0,0,mt,Tt,gt):e.texImage2D(s.TEXTURE_2D,V,Rt,mt,Tt,gt);x.generateMipmaps=!1}else if(Nt){if(ce){const V=yt(tt);e.texStorage2D(s.TEXTURE_2D,rt,Rt,V.width,V.height)}I&&e.texSubImage2D(s.TEXTURE_2D,0,0,0,mt,Tt,tt)}else e.texImage2D(s.TEXTURE_2D,0,Rt,mt,Tt,tt);m(x)&&p($),xt.__version=q.version,x.onUpdate&&x.onUpdate(x)}T.__version=x.version}function et(T,x,F){if(x.image.length!==6)return;const $=se(T,x),j=x.source;e.bindTexture(s.TEXTURE_CUBE_MAP,T.__webglTexture,s.TEXTURE0+F);const q=n.get(j);if(j.version!==q.__version||$===!0){e.activeTexture(s.TEXTURE0+F);const xt=$t.getPrimaries($t.workingColorSpace),lt=x.colorSpace===Qe?null:$t.getPrimaries(x.colorSpace),pt=x.colorSpace===Qe||xt===lt?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,x.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,x.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,pt);const qt=x.isCompressedTexture||x.image[0].isCompressedTexture,tt=x.image[0]&&x.image[0].isDataTexture,mt=[];for(let K=0;K<6;K++)!qt&&!tt?mt[K]=_(x.image[K],!0,i.maxCubemapSize):mt[K]=tt?x.image[K].image:x.image[K],mt[K]=he(x,mt[K]);const Tt=mt[0],Rt=r.convert(x.format,x.colorSpace),gt=r.convert(x.type),Vt=w(x.internalFormat,Rt,gt,x.colorSpace),Nt=x.isVideoTexture!==!0,ce=q.__version===void 0||$===!0,I=j.dataReady;let rt=R(x,Tt);Ot(s.TEXTURE_CUBE_MAP,x);let V;if(qt){Nt&&ce&&e.texStorage2D(s.TEXTURE_CUBE_MAP,rt,Vt,Tt.width,Tt.height);for(let K=0;K<6;K++){V=mt[K].mipmaps;for(let ht=0;ht<V.length;ht++){const ct=V[ht];x.format!==en?Rt!==null?Nt?I&&e.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+K,ht,0,0,ct.width,ct.height,Rt,ct.data):e.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+K,ht,Vt,ct.width,ct.height,0,ct.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Nt?I&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+K,ht,0,0,ct.width,ct.height,Rt,gt,ct.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+K,ht,Vt,ct.width,ct.height,0,Rt,gt,ct.data)}}}else{if(V=x.mipmaps,Nt&&ce){V.length>0&&rt++;const K=yt(mt[0]);e.texStorage2D(s.TEXTURE_CUBE_MAP,rt,Vt,K.width,K.height)}for(let K=0;K<6;K++)if(tt){Nt?I&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+K,0,0,0,mt[K].width,mt[K].height,Rt,gt,mt[K].data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+K,0,Vt,mt[K].width,mt[K].height,0,Rt,gt,mt[K].data);for(let ht=0;ht<V.length;ht++){const It=V[ht].image[K].image;Nt?I&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+K,ht+1,0,0,It.width,It.height,Rt,gt,It.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+K,ht+1,Vt,It.width,It.height,0,Rt,gt,It.data)}}else{Nt?I&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+K,0,0,0,Rt,gt,mt[K]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+K,0,Vt,Rt,gt,mt[K]);for(let ht=0;ht<V.length;ht++){const ct=V[ht];Nt?I&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+K,ht+1,0,0,Rt,gt,ct.image[K]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+K,ht+1,Vt,Rt,gt,ct.image[K])}}}m(x)&&p(s.TEXTURE_CUBE_MAP),q.__version=j.version,x.onUpdate&&x.onUpdate(x)}T.__version=x.version}function vt(T,x,F,$,j,q){const xt=r.convert(F.format,F.colorSpace),lt=r.convert(F.type),pt=w(F.internalFormat,xt,lt,F.colorSpace),qt=n.get(x),tt=n.get(F);if(tt.__renderTarget=x,!qt.__hasExternalTextures){const mt=Math.max(1,x.width>>q),Tt=Math.max(1,x.height>>q);j===s.TEXTURE_3D||j===s.TEXTURE_2D_ARRAY?e.texImage3D(j,q,pt,mt,Tt,x.depth,0,xt,lt,null):e.texImage2D(j,q,pt,mt,Tt,0,xt,lt,null)}e.bindFramebuffer(s.FRAMEBUFFER,T),Gt(x)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,$,j,tt.__webglTexture,0,Ht(x)):(j===s.TEXTURE_2D||j>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&j<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,$,j,tt.__webglTexture,q),e.bindFramebuffer(s.FRAMEBUFFER,null)}function ot(T,x,F){if(s.bindRenderbuffer(s.RENDERBUFFER,T),x.depthBuffer){const $=x.depthTexture,j=$&&$.isDepthTexture?$.type:null,q=M(x.stencilBuffer,j),xt=x.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,lt=Ht(x);Gt(x)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,lt,q,x.width,x.height):F?s.renderbufferStorageMultisample(s.RENDERBUFFER,lt,q,x.width,x.height):s.renderbufferStorage(s.RENDERBUFFER,q,x.width,x.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,xt,s.RENDERBUFFER,T)}else{const $=x.textures;for(let j=0;j<$.length;j++){const q=$[j],xt=r.convert(q.format,q.colorSpace),lt=r.convert(q.type),pt=w(q.internalFormat,xt,lt,q.colorSpace),qt=Ht(x);F&&Gt(x)===!1?s.renderbufferStorageMultisample(s.RENDERBUFFER,qt,pt,x.width,x.height):Gt(x)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,qt,pt,x.width,x.height):s.renderbufferStorage(s.RENDERBUFFER,pt,x.width,x.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function At(T,x){if(x&&x.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(s.FRAMEBUFFER,T),!(x.depthTexture&&x.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const $=n.get(x.depthTexture);$.__renderTarget=x,(!$.__webglTexture||x.depthTexture.image.width!==x.width||x.depthTexture.image.height!==x.height)&&(x.depthTexture.image.width=x.width,x.depthTexture.image.height=x.height,x.depthTexture.needsUpdate=!0),X(x.depthTexture,0);const j=$.__webglTexture,q=Ht(x);if(x.depthTexture.format===Ii)Gt(x)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,j,0,q):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,j,0);else if(x.depthTexture.format===ki)Gt(x)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,j,0,q):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,j,0);else throw new Error("Unknown depthTexture format")}function Pt(T){const x=n.get(T),F=T.isWebGLCubeRenderTarget===!0;if(x.__boundDepthTexture!==T.depthTexture){const $=T.depthTexture;if(x.__depthDisposeCallback&&x.__depthDisposeCallback(),$){const j=()=>{delete x.__boundDepthTexture,delete x.__depthDisposeCallback,$.removeEventListener("dispose",j)};$.addEventListener("dispose",j),x.__depthDisposeCallback=j}x.__boundDepthTexture=$}if(T.depthTexture&&!x.__autoAllocateDepthBuffer){if(F)throw new Error("target.depthTexture not supported in Cube render targets");At(x.__webglFramebuffer,T)}else if(F){x.__webglDepthbuffer=[];for(let $=0;$<6;$++)if(e.bindFramebuffer(s.FRAMEBUFFER,x.__webglFramebuffer[$]),x.__webglDepthbuffer[$]===void 0)x.__webglDepthbuffer[$]=s.createRenderbuffer(),ot(x.__webglDepthbuffer[$],T,!1);else{const j=T.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,q=x.__webglDepthbuffer[$];s.bindRenderbuffer(s.RENDERBUFFER,q),s.framebufferRenderbuffer(s.FRAMEBUFFER,j,s.RENDERBUFFER,q)}}else if(e.bindFramebuffer(s.FRAMEBUFFER,x.__webglFramebuffer),x.__webglDepthbuffer===void 0)x.__webglDepthbuffer=s.createRenderbuffer(),ot(x.__webglDepthbuffer,T,!1);else{const $=T.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,j=x.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,j),s.framebufferRenderbuffer(s.FRAMEBUFFER,$,s.RENDERBUFFER,j)}e.bindFramebuffer(s.FRAMEBUFFER,null)}function Bt(T,x,F){const $=n.get(T);x!==void 0&&vt($.__webglFramebuffer,T,T.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),F!==void 0&&Pt(T)}function fe(T){const x=T.texture,F=n.get(T),$=n.get(x);T.addEventListener("dispose",A);const j=T.textures,q=T.isWebGLCubeRenderTarget===!0,xt=j.length>1;if(xt||($.__webglTexture===void 0&&($.__webglTexture=s.createTexture()),$.__version=x.version,a.memory.textures++),q){F.__webglFramebuffer=[];for(let lt=0;lt<6;lt++)if(x.mipmaps&&x.mipmaps.length>0){F.__webglFramebuffer[lt]=[];for(let pt=0;pt<x.mipmaps.length;pt++)F.__webglFramebuffer[lt][pt]=s.createFramebuffer()}else F.__webglFramebuffer[lt]=s.createFramebuffer()}else{if(x.mipmaps&&x.mipmaps.length>0){F.__webglFramebuffer=[];for(let lt=0;lt<x.mipmaps.length;lt++)F.__webglFramebuffer[lt]=s.createFramebuffer()}else F.__webglFramebuffer=s.createFramebuffer();if(xt)for(let lt=0,pt=j.length;lt<pt;lt++){const qt=n.get(j[lt]);qt.__webglTexture===void 0&&(qt.__webglTexture=s.createTexture(),a.memory.textures++)}if(T.samples>0&&Gt(T)===!1){F.__webglMultisampledFramebuffer=s.createFramebuffer(),F.__webglColorRenderbuffer=[],e.bindFramebuffer(s.FRAMEBUFFER,F.__webglMultisampledFramebuffer);for(let lt=0;lt<j.length;lt++){const pt=j[lt];F.__webglColorRenderbuffer[lt]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,F.__webglColorRenderbuffer[lt]);const qt=r.convert(pt.format,pt.colorSpace),tt=r.convert(pt.type),mt=w(pt.internalFormat,qt,tt,pt.colorSpace,T.isXRRenderTarget===!0),Tt=Ht(T);s.renderbufferStorageMultisample(s.RENDERBUFFER,Tt,mt,T.width,T.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+lt,s.RENDERBUFFER,F.__webglColorRenderbuffer[lt])}s.bindRenderbuffer(s.RENDERBUFFER,null),T.depthBuffer&&(F.__webglDepthRenderbuffer=s.createRenderbuffer(),ot(F.__webglDepthRenderbuffer,T,!0)),e.bindFramebuffer(s.FRAMEBUFFER,null)}}if(q){e.bindTexture(s.TEXTURE_CUBE_MAP,$.__webglTexture),Ot(s.TEXTURE_CUBE_MAP,x);for(let lt=0;lt<6;lt++)if(x.mipmaps&&x.mipmaps.length>0)for(let pt=0;pt<x.mipmaps.length;pt++)vt(F.__webglFramebuffer[lt][pt],T,x,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+lt,pt);else vt(F.__webglFramebuffer[lt],T,x,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+lt,0);m(x)&&p(s.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(xt){for(let lt=0,pt=j.length;lt<pt;lt++){const qt=j[lt],tt=n.get(qt);e.bindTexture(s.TEXTURE_2D,tt.__webglTexture),Ot(s.TEXTURE_2D,qt),vt(F.__webglFramebuffer,T,qt,s.COLOR_ATTACHMENT0+lt,s.TEXTURE_2D,0),m(qt)&&p(s.TEXTURE_2D)}e.unbindTexture()}else{let lt=s.TEXTURE_2D;if((T.isWebGL3DRenderTarget||T.isWebGLArrayRenderTarget)&&(lt=T.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(lt,$.__webglTexture),Ot(lt,x),x.mipmaps&&x.mipmaps.length>0)for(let pt=0;pt<x.mipmaps.length;pt++)vt(F.__webglFramebuffer[pt],T,x,s.COLOR_ATTACHMENT0,lt,pt);else vt(F.__webglFramebuffer,T,x,s.COLOR_ATTACHMENT0,lt,0);m(x)&&p(lt),e.unbindTexture()}T.depthBuffer&&Pt(T)}function Xt(T){const x=T.textures;for(let F=0,$=x.length;F<$;F++){const j=x[F];if(m(j)){const q=E(T),xt=n.get(j).__webglTexture;e.bindTexture(q,xt),p(q),e.unbindTexture()}}}const _e=[],D=[];function Ke(T){if(T.samples>0){if(Gt(T)===!1){const x=T.textures,F=T.width,$=T.height;let j=s.COLOR_BUFFER_BIT;const q=T.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,xt=n.get(T),lt=x.length>1;if(lt)for(let pt=0;pt<x.length;pt++)e.bindFramebuffer(s.FRAMEBUFFER,xt.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+pt,s.RENDERBUFFER,null),e.bindFramebuffer(s.FRAMEBUFFER,xt.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+pt,s.TEXTURE_2D,null,0);e.bindFramebuffer(s.READ_FRAMEBUFFER,xt.__webglMultisampledFramebuffer),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,xt.__webglFramebuffer);for(let pt=0;pt<x.length;pt++){if(T.resolveDepthBuffer&&(T.depthBuffer&&(j|=s.DEPTH_BUFFER_BIT),T.stencilBuffer&&T.resolveStencilBuffer&&(j|=s.STENCIL_BUFFER_BIT)),lt){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,xt.__webglColorRenderbuffer[pt]);const qt=n.get(x[pt]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,qt,0)}s.blitFramebuffer(0,0,F,$,0,0,F,$,j,s.NEAREST),c===!0&&(_e.length=0,D.length=0,_e.push(s.COLOR_ATTACHMENT0+pt),T.depthBuffer&&T.resolveDepthBuffer===!1&&(_e.push(q),D.push(q),s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,D)),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,_e))}if(e.bindFramebuffer(s.READ_FRAMEBUFFER,null),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),lt)for(let pt=0;pt<x.length;pt++){e.bindFramebuffer(s.FRAMEBUFFER,xt.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+pt,s.RENDERBUFFER,xt.__webglColorRenderbuffer[pt]);const qt=n.get(x[pt]).__webglTexture;e.bindFramebuffer(s.FRAMEBUFFER,xt.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+pt,s.TEXTURE_2D,qt,0)}e.bindFramebuffer(s.DRAW_FRAMEBUFFER,xt.__webglMultisampledFramebuffer)}else if(T.depthBuffer&&T.resolveDepthBuffer===!1&&c){const x=T.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[x])}}}function Ht(T){return Math.min(i.maxSamples,T.samples)}function Gt(T){const x=n.get(T);return T.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&x.__useRenderToTexture!==!1}function Et(T){const x=a.render.frame;h.get(T)!==x&&(h.set(T,x),T.update())}function he(T,x){const F=T.colorSpace,$=T.format,j=T.type;return T.isCompressedTexture===!0||T.isVideoTexture===!0||F!==Hi&&F!==Qe&&($t.getTransfer(F)===te?($!==en||j!==Ln)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",F)),x}function yt(T){return typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement?(l.width=T.naturalWidth||T.width,l.height=T.naturalHeight||T.height):typeof VideoFrame<"u"&&T instanceof VideoFrame?(l.width=T.displayWidth,l.height=T.displayHeight):(l.width=T.width,l.height=T.height),l}this.allocateTextureUnit=B,this.resetTextureUnits=k,this.setTexture2D=X,this.setTexture2DArray=W,this.setTexture3D=Z,this.setTextureCube=G,this.rebindTextures=Bt,this.setupRenderTarget=fe,this.updateRenderTargetMipmap=Xt,this.updateMultisampleRenderTarget=Ke,this.setupDepthRenderbuffer=Pt,this.setupFrameBufferTexture=vt,this.useMultisampledRTT=Gt}function Gm(s,t){function e(n,i=Qe){let r;const a=$t.getTransfer(i);if(n===Ln)return s.UNSIGNED_BYTE;if(n===Ya)return s.UNSIGNED_SHORT_4_4_4_4;if(n===$a)return s.UNSIGNED_SHORT_5_5_5_1;if(n===kl)return s.UNSIGNED_INT_5_9_9_9_REV;if(n===Bl)return s.BYTE;if(n===zl)return s.SHORT;if(n===ps)return s.UNSIGNED_SHORT;if(n===qa)return s.INT;if(n===ri)return s.UNSIGNED_INT;if(n===fn)return s.FLOAT;if(n===Tn)return s.HALF_FLOAT;if(n===Hl)return s.ALPHA;if(n===Gl)return s.RGB;if(n===en)return s.RGBA;if(n===Vl)return s.LUMINANCE;if(n===Wl)return s.LUMINANCE_ALPHA;if(n===Ii)return s.DEPTH_COMPONENT;if(n===ki)return s.DEPTH_STENCIL;if(n===Ka)return s.RED;if(n===Za)return s.RED_INTEGER;if(n===Xl)return s.RG;if(n===ja)return s.RG_INTEGER;if(n===Ja)return s.RGBA_INTEGER;if(n===js||n===Js||n===Qs||n===tr)if(a===te)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===js)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Js)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Qs)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===tr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===js)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Js)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Qs)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===tr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===fa||n===pa||n===ma||n===ga)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===fa)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===pa)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===ma)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===ga)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===_a||n===va||n===xa)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===_a||n===va)return a===te?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===xa)return a===te?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Ma||n===ya||n===Sa||n===Ea||n===wa||n===ba||n===Ta||n===Aa||n===Ra||n===Ca||n===Pa||n===La||n===Da||n===Ia)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Ma)return a===te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===ya)return a===te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Sa)return a===te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Ea)return a===te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===wa)return a===te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===ba)return a===te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Ta)return a===te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Aa)return a===te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Ra)return a===te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Ca)return a===te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Pa)return a===te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===La)return a===te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Da)return a===te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Ia)return a===te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===er||n===Ua||n===Na)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===er)return a===te?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Ua)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Na)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===ql||n===Fa||n===Oa||n===Ba)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===er)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Fa)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Oa)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Ba)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===zi?s.UNSIGNED_INT_24_8:s[n]!==void 0?s[n]:null}return{convert:e}}const Vm={type:"move"};class Yr{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ye,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ye,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new P,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new P),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ye,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new P,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new P),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let i=null,r=null,a=null;const o=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){a=!0;for(const _ of t.hand.values()){const m=e.getJointPose(_,n),p=this._getHandJoint(l,_);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}const h=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,g=.005;l.inputState.pinching&&d>f+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&d<=f-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));o!==null&&(i=e.getPose(t.targetRaySpace,n),i===null&&r!==null&&(i=r),i!==null&&(o.matrix.fromArray(i.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,i.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(i.linearVelocity)):o.hasLinearVelocity=!1,i.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(i.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Vm)))}return o!==null&&(o.visible=i!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const n=new Ye;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}const Wm=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Xm=`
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

}`;class qm{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){const i=new Fe,r=t.properties.get(i);r.__webglTexture=e.texture,(e.depthNear!==n.depthNear||e.depthFar!==n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,n=new Me({vertexShader:Wm,fragmentShader:Xm,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new nt(new ai(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class Ym extends qi{constructor(t,e){super();const n=this;let i=null,r=1,a=null,o="local-floor",c=1,l=null,h=null,u=null,d=null,f=null,g=null;const _=new qm,m=e.getContextAttributes();let p=null,E=null;const w=[],M=[],R=new Mt;let b=null;const A=new He;A.viewport=new ne;const C=new He;C.viewport=new ne;const S=[A,C],v=new fu;let L=null,k=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Y){let et=w[Y];return et===void 0&&(et=new Yr,w[Y]=et),et.getTargetRaySpace()},this.getControllerGrip=function(Y){let et=w[Y];return et===void 0&&(et=new Yr,w[Y]=et),et.getGripSpace()},this.getHand=function(Y){let et=w[Y];return et===void 0&&(et=new Yr,w[Y]=et),et.getHandSpace()};function B(Y){const et=M.indexOf(Y.inputSource);if(et===-1)return;const vt=w[et];vt!==void 0&&(vt.update(Y.inputSource,Y.frame,l||a),vt.dispatchEvent({type:Y.type,data:Y.inputSource}))}function H(){i.removeEventListener("select",B),i.removeEventListener("selectstart",B),i.removeEventListener("selectend",B),i.removeEventListener("squeeze",B),i.removeEventListener("squeezestart",B),i.removeEventListener("squeezeend",B),i.removeEventListener("end",H),i.removeEventListener("inputsourceschange",X);for(let Y=0;Y<w.length;Y++){const et=M[Y];et!==null&&(M[Y]=null,w[Y].disconnect(et))}L=null,k=null,_.reset(),t.setRenderTarget(p),f=null,d=null,u=null,i=null,E=null,se.stop(),n.isPresenting=!1,t.setPixelRatio(b),t.setSize(R.width,R.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Y){r=Y,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Y){o=Y,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function(Y){l=Y},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u},this.getFrame=function(){return g},this.getSession=function(){return i},this.setSession=async function(Y){if(i=Y,i!==null){if(p=t.getRenderTarget(),i.addEventListener("select",B),i.addEventListener("selectstart",B),i.addEventListener("selectend",B),i.addEventListener("squeeze",B),i.addEventListener("squeezestart",B),i.addEventListener("squeezeend",B),i.addEventListener("end",H),i.addEventListener("inputsourceschange",X),m.xrCompatible!==!0&&await e.makeXRCompatible(),b=t.getPixelRatio(),t.getSize(R),i.enabledFeatures!==void 0&&i.enabledFeatures.includes("layers")){let vt=null,ot=null,At=null;m.depth&&(At=m.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,vt=m.stencil?ki:Ii,ot=m.stencil?zi:ri);const Pt={colorFormat:e.RGBA8,depthFormat:At,scaleFactor:r};u=new XRWebGLBinding(i,e),d=u.createProjectionLayer(Pt),i.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),E=new un(d.textureWidth,d.textureHeight,{format:en,type:Ln,depthTexture:new lc(d.textureWidth,d.textureHeight,ot,void 0,void 0,void 0,void 0,void 0,void 0,vt),stencilBuffer:m.stencil,colorSpace:t.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1})}else{const vt={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(i,e,vt),i.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),E=new un(f.framebufferWidth,f.framebufferHeight,{format:en,type:Ln,colorSpace:t.outputColorSpace,stencilBuffer:m.stencil})}E.isXRRenderTarget=!0,this.setFoveation(c),l=null,a=await i.requestReferenceSpace(o),se.setContext(i),se.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()};function X(Y){for(let et=0;et<Y.removed.length;et++){const vt=Y.removed[et],ot=M.indexOf(vt);ot>=0&&(M[ot]=null,w[ot].disconnect(vt))}for(let et=0;et<Y.added.length;et++){const vt=Y.added[et];let ot=M.indexOf(vt);if(ot===-1){for(let Pt=0;Pt<w.length;Pt++)if(Pt>=M.length){M.push(vt),ot=Pt;break}else if(M[Pt]===null){M[Pt]=vt,ot=Pt;break}if(ot===-1)break}const At=w[ot];At&&At.connect(vt)}}const W=new P,Z=new P;function G(Y,et,vt){W.setFromMatrixPosition(et.matrixWorld),Z.setFromMatrixPosition(vt.matrixWorld);const ot=W.distanceTo(Z),At=et.projectionMatrix.elements,Pt=vt.projectionMatrix.elements,Bt=At[14]/(At[10]-1),fe=At[14]/(At[10]+1),Xt=(At[9]+1)/At[5],_e=(At[9]-1)/At[5],D=(At[8]-1)/At[0],Ke=(Pt[8]+1)/Pt[0],Ht=Bt*D,Gt=Bt*Ke,Et=ot/(-D+Ke),he=Et*-D;if(et.matrixWorld.decompose(Y.position,Y.quaternion,Y.scale),Y.translateX(he),Y.translateZ(Et),Y.matrixWorld.compose(Y.position,Y.quaternion,Y.scale),Y.matrixWorldInverse.copy(Y.matrixWorld).invert(),At[10]===-1)Y.projectionMatrix.copy(et.projectionMatrix),Y.projectionMatrixInverse.copy(et.projectionMatrixInverse);else{const yt=Bt+Et,T=fe+Et,x=Ht-he,F=Gt+(ot-he),$=Xt*fe/T*yt,j=_e*fe/T*yt;Y.projectionMatrix.makePerspective(x,F,$,j,yt,T),Y.projectionMatrixInverse.copy(Y.projectionMatrix).invert()}}function st(Y,et){et===null?Y.matrixWorld.copy(Y.matrix):Y.matrixWorld.multiplyMatrices(et.matrixWorld,Y.matrix),Y.matrixWorldInverse.copy(Y.matrixWorld).invert()}this.updateCamera=function(Y){if(i===null)return;let et=Y.near,vt=Y.far;_.texture!==null&&(_.depthNear>0&&(et=_.depthNear),_.depthFar>0&&(vt=_.depthFar)),v.near=C.near=A.near=et,v.far=C.far=A.far=vt,(L!==v.near||k!==v.far)&&(i.updateRenderState({depthNear:v.near,depthFar:v.far}),L=v.near,k=v.far),A.layers.mask=Y.layers.mask|2,C.layers.mask=Y.layers.mask|4,v.layers.mask=A.layers.mask|C.layers.mask;const ot=Y.parent,At=v.cameras;st(v,ot);for(let Pt=0;Pt<At.length;Pt++)st(At[Pt],ot);At.length===2?G(v,A,C):v.projectionMatrix.copy(A.projectionMatrix),ft(Y,v,ot)};function ft(Y,et,vt){vt===null?Y.matrix.copy(et.matrixWorld):(Y.matrix.copy(vt.matrixWorld),Y.matrix.invert(),Y.matrix.multiply(et.matrixWorld)),Y.matrix.decompose(Y.position,Y.quaternion,Y.scale),Y.updateMatrixWorld(!0),Y.projectionMatrix.copy(et.projectionMatrix),Y.projectionMatrixInverse.copy(et.projectionMatrixInverse),Y.isPerspectiveCamera&&(Y.fov=Gi*2*Math.atan(1/Y.projectionMatrix.elements[5]),Y.zoom=1)}this.getCamera=function(){return v},this.getFoveation=function(){if(!(d===null&&f===null))return c},this.setFoveation=function(Y){c=Y,d!==null&&(d.fixedFoveation=Y),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=Y)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(v)};let St=null;function Ot(Y,et){if(h=et.getViewerPose(l||a),g=et,h!==null){const vt=h.views;f!==null&&(t.setRenderTargetFramebuffer(E,f.framebuffer),t.setRenderTarget(E));let ot=!1;vt.length!==v.cameras.length&&(v.cameras.length=0,ot=!0);for(let Pt=0;Pt<vt.length;Pt++){const Bt=vt[Pt];let fe=null;if(f!==null)fe=f.getViewport(Bt);else{const _e=u.getViewSubImage(d,Bt);fe=_e.viewport,Pt===0&&(t.setRenderTargetTextures(E,_e.colorTexture,d.ignoreDepthValues?void 0:_e.depthStencilTexture),t.setRenderTarget(E))}let Xt=S[Pt];Xt===void 0&&(Xt=new He,Xt.layers.enable(Pt),Xt.viewport=new ne,S[Pt]=Xt),Xt.matrix.fromArray(Bt.transform.matrix),Xt.matrix.decompose(Xt.position,Xt.quaternion,Xt.scale),Xt.projectionMatrix.fromArray(Bt.projectionMatrix),Xt.projectionMatrixInverse.copy(Xt.projectionMatrix).invert(),Xt.viewport.set(fe.x,fe.y,fe.width,fe.height),Pt===0&&(v.matrix.copy(Xt.matrix),v.matrix.decompose(v.position,v.quaternion,v.scale)),ot===!0&&v.cameras.push(Xt)}const At=i.enabledFeatures;if(At&&At.includes("depth-sensing")){const Pt=u.getDepthInformation(vt[0]);Pt&&Pt.isValid&&Pt.texture&&_.init(t,Pt,i.renderState)}}for(let vt=0;vt<w.length;vt++){const ot=M[vt],At=w[vt];ot!==null&&At!==void 0&&At.update(ot,et,l||a)}St&&St(Y,et),et.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:et}),g=null}const se=new hc;se.setAnimationLoop(Ot),this.setAnimationLoop=function(Y){St=Y},this.dispose=function(){}}}const Zn=new mn,$m=new ie;function Km(s,t){function e(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,ic(s)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function i(m,p,E,w,M){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(m,p):p.isMeshToonMaterial?(r(m,p),u(m,p)):p.isMeshPhongMaterial?(r(m,p),h(m,p)):p.isMeshStandardMaterial?(r(m,p),d(m,p),p.isMeshPhysicalMaterial&&f(m,p,M)):p.isMeshMatcapMaterial?(r(m,p),g(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),_(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(a(m,p),p.isLineDashedMaterial&&o(m,p)):p.isPointsMaterial?c(m,p,E,w):p.isSpriteMaterial?l(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,e(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===Pe&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,e(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===Pe&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,e(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,e(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);const E=t.get(p),w=E.envMap,M=E.envMapRotation;w&&(m.envMap.value=w,Zn.copy(M),Zn.x*=-1,Zn.y*=-1,Zn.z*=-1,w.isCubeTexture&&w.isRenderTargetTexture===!1&&(Zn.y*=-1,Zn.z*=-1),m.envMapRotation.value.setFromMatrix4($m.makeRotationFromEuler(Zn)),m.flipEnvMap.value=w.isCubeTexture&&w.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,m.aoMapTransform))}function a(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform))}function o(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function c(m,p,E,w){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*E,m.scale.value=w*.5,p.map&&(m.map.value=p.map,e(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function l(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function u(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function d(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function f(m,p,E){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Pe&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=E.texture,m.transmissionSamplerSize.value.set(E.width,E.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function _(m,p){const E=t.get(p).light;m.referencePosition.value.setFromMatrixPosition(E.matrixWorld),m.nearDistance.value=E.shadow.camera.near,m.farDistance.value=E.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function Zm(s,t,e,n){let i={},r={},a=[];const o=s.getParameter(s.MAX_UNIFORM_BUFFER_BINDINGS);function c(E,w){const M=w.program;n.uniformBlockBinding(E,M)}function l(E,w){let M=i[E.id];M===void 0&&(g(E),M=h(E),i[E.id]=M,E.addEventListener("dispose",m));const R=w.program;n.updateUBOMapping(E,R);const b=t.render.frame;r[E.id]!==b&&(d(E),r[E.id]=b)}function h(E){const w=u();E.__bindingPointIndex=w;const M=s.createBuffer(),R=E.__size,b=E.usage;return s.bindBuffer(s.UNIFORM_BUFFER,M),s.bufferData(s.UNIFORM_BUFFER,R,b),s.bindBuffer(s.UNIFORM_BUFFER,null),s.bindBufferBase(s.UNIFORM_BUFFER,w,M),M}function u(){for(let E=0;E<o;E++)if(a.indexOf(E)===-1)return a.push(E),E;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(E){const w=i[E.id],M=E.uniforms,R=E.__cache;s.bindBuffer(s.UNIFORM_BUFFER,w);for(let b=0,A=M.length;b<A;b++){const C=Array.isArray(M[b])?M[b]:[M[b]];for(let S=0,v=C.length;S<v;S++){const L=C[S];if(f(L,b,S,R)===!0){const k=L.__offset,B=Array.isArray(L.value)?L.value:[L.value];let H=0;for(let X=0;X<B.length;X++){const W=B[X],Z=_(W);typeof W=="number"||typeof W=="boolean"?(L.__data[0]=W,s.bufferSubData(s.UNIFORM_BUFFER,k+H,L.__data)):W.isMatrix3?(L.__data[0]=W.elements[0],L.__data[1]=W.elements[1],L.__data[2]=W.elements[2],L.__data[3]=0,L.__data[4]=W.elements[3],L.__data[5]=W.elements[4],L.__data[6]=W.elements[5],L.__data[7]=0,L.__data[8]=W.elements[6],L.__data[9]=W.elements[7],L.__data[10]=W.elements[8],L.__data[11]=0):(W.toArray(L.__data,H),H+=Z.storage/Float32Array.BYTES_PER_ELEMENT)}s.bufferSubData(s.UNIFORM_BUFFER,k,L.__data)}}}s.bindBuffer(s.UNIFORM_BUFFER,null)}function f(E,w,M,R){const b=E.value,A=w+"_"+M;if(R[A]===void 0)return typeof b=="number"||typeof b=="boolean"?R[A]=b:R[A]=b.clone(),!0;{const C=R[A];if(typeof b=="number"||typeof b=="boolean"){if(C!==b)return R[A]=b,!0}else if(C.equals(b)===!1)return C.copy(b),!0}return!1}function g(E){const w=E.uniforms;let M=0;const R=16;for(let A=0,C=w.length;A<C;A++){const S=Array.isArray(w[A])?w[A]:[w[A]];for(let v=0,L=S.length;v<L;v++){const k=S[v],B=Array.isArray(k.value)?k.value:[k.value];for(let H=0,X=B.length;H<X;H++){const W=B[H],Z=_(W),G=M%R,st=G%Z.boundary,ft=G+st;M+=st,ft!==0&&R-ft<Z.storage&&(M+=R-ft),k.__data=new Float32Array(Z.storage/Float32Array.BYTES_PER_ELEMENT),k.__offset=M,M+=Z.storage}}}const b=M%R;return b>0&&(M+=R-b),E.__size=M,E.__cache={},this}function _(E){const w={boundary:0,storage:0};return typeof E=="number"||typeof E=="boolean"?(w.boundary=4,w.storage=4):E.isVector2?(w.boundary=8,w.storage=8):E.isVector3||E.isColor?(w.boundary=16,w.storage=12):E.isVector4?(w.boundary=16,w.storage=16):E.isMatrix3?(w.boundary=48,w.storage=48):E.isMatrix4?(w.boundary=64,w.storage=64):E.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",E),w}function m(E){const w=E.target;w.removeEventListener("dispose",m);const M=a.indexOf(w.__bindingPointIndex);a.splice(M,1),s.deleteBuffer(i[w.id]),delete i[w.id],delete r[w.id]}function p(){for(const E in i)s.deleteBuffer(i[E]);a=[],i={},r={}}return{bind:c,update:l,dispose:p}}class jm{constructor(t={}){const{canvas:e=Ah(),context:n=null,depth:i=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:d=!1}=t;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=a;const g=new Uint32Array(4),_=new Int32Array(4);let m=null,p=null;const E=[],w=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=ve,this.toneMapping=Hn,this.toneMappingExposure=1;const M=this;let R=!1,b=0,A=0,C=null,S=-1,v=null;const L=new ne,k=new ne;let B=null;const H=new Q(0);let X=0,W=e.width,Z=e.height,G=1,st=null,ft=null;const St=new ne(0,0,W,Z),Ot=new ne(0,0,W,Z);let se=!1;const Y=new no;let et=!1,vt=!1;this.transmissionResolutionScale=1;const ot=new ie,At=new ie,Pt=new P,Bt=new ne,fe={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Xt=!1;function _e(){return C===null?G:1}let D=n;function Ke(y,U){return e.getContext(y,U)}try{const y={alpha:!0,depth:i,stencil:r,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${Wa}`),e.addEventListener("webglcontextlost",K,!1),e.addEventListener("webglcontextrestored",ht,!1),e.addEventListener("webglcontextcreationerror",ct,!1),D===null){const U="webgl2";if(D=Ke(U,y),D===null)throw Ke(U)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(y){throw console.error("THREE.WebGLRenderer: "+y.message),y}let Ht,Gt,Et,he,yt,T,x,F,$,j,q,xt,lt,pt,qt,tt,mt,Tt,Rt,gt,Vt,Nt,ce,I;function rt(){Ht=new ap(D),Ht.init(),Nt=new Gm(D,Ht),Gt=new tp(D,Ht,t,Nt),Et=new km(D,Ht),Gt.reverseDepthBuffer&&d&&Et.buffers.depth.setReversed(!0),he=new cp(D),yt=new Am,T=new Hm(D,Ht,Et,yt,Gt,Nt,he),x=new np(M),F=new rp(M),$=new mu(D),ce=new Jf(D,$),j=new op(D,$,he,ce),q=new up(D,j,$,he),Rt=new hp(D,Gt,T),tt=new ep(yt),xt=new Tm(M,x,F,Ht,Gt,ce,tt),lt=new Km(M,yt),pt=new Cm,qt=new Nm(Ht),Tt=new jf(M,x,F,Et,q,f,c),mt=new Bm(M,q,Gt),I=new Zm(D,he,Gt,Et),gt=new Qf(D,Ht,he),Vt=new lp(D,Ht,he),he.programs=xt.programs,M.capabilities=Gt,M.extensions=Ht,M.properties=yt,M.renderLists=pt,M.shadowMap=mt,M.state=Et,M.info=he}rt();const V=new Ym(M,D);this.xr=V,this.getContext=function(){return D},this.getContextAttributes=function(){return D.getContextAttributes()},this.forceContextLoss=function(){const y=Ht.get("WEBGL_lose_context");y&&y.loseContext()},this.forceContextRestore=function(){const y=Ht.get("WEBGL_lose_context");y&&y.restoreContext()},this.getPixelRatio=function(){return G},this.setPixelRatio=function(y){y!==void 0&&(G=y,this.setSize(W,Z,!1))},this.getSize=function(y){return y.set(W,Z)},this.setSize=function(y,U,O=!0){if(V.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}W=y,Z=U,e.width=Math.floor(y*G),e.height=Math.floor(U*G),O===!0&&(e.style.width=y+"px",e.style.height=U+"px"),this.setViewport(0,0,y,U)},this.getDrawingBufferSize=function(y){return y.set(W*G,Z*G).floor()},this.setDrawingBufferSize=function(y,U,O){W=y,Z=U,G=O,e.width=Math.floor(y*O),e.height=Math.floor(U*O),this.setViewport(0,0,y,U)},this.getCurrentViewport=function(y){return y.copy(L)},this.getViewport=function(y){return y.copy(St)},this.setViewport=function(y,U,O,z){y.isVector4?St.set(y.x,y.y,y.z,y.w):St.set(y,U,O,z),Et.viewport(L.copy(St).multiplyScalar(G).round())},this.getScissor=function(y){return y.copy(Ot)},this.setScissor=function(y,U,O,z){y.isVector4?Ot.set(y.x,y.y,y.z,y.w):Ot.set(y,U,O,z),Et.scissor(k.copy(Ot).multiplyScalar(G).round())},this.getScissorTest=function(){return se},this.setScissorTest=function(y){Et.setScissorTest(se=y)},this.setOpaqueSort=function(y){st=y},this.setTransparentSort=function(y){ft=y},this.getClearColor=function(y){return y.copy(Tt.getClearColor())},this.setClearColor=function(){Tt.setClearColor.apply(Tt,arguments)},this.getClearAlpha=function(){return Tt.getClearAlpha()},this.setClearAlpha=function(){Tt.setClearAlpha.apply(Tt,arguments)},this.clear=function(y=!0,U=!0,O=!0){let z=0;if(y){let N=!1;if(C!==null){const J=C.texture.format;N=J===Ja||J===ja||J===Za}if(N){const J=C.texture.type,at=J===Ln||J===ri||J===ps||J===zi||J===Ya||J===$a,dt=Tt.getClearColor(),_t=Tt.getClearAlpha(),Ct=dt.r,Lt=dt.g,wt=dt.b;at?(g[0]=Ct,g[1]=Lt,g[2]=wt,g[3]=_t,D.clearBufferuiv(D.COLOR,0,g)):(_[0]=Ct,_[1]=Lt,_[2]=wt,_[3]=_t,D.clearBufferiv(D.COLOR,0,_))}else z|=D.COLOR_BUFFER_BIT}U&&(z|=D.DEPTH_BUFFER_BIT),O&&(z|=D.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),D.clear(z)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",K,!1),e.removeEventListener("webglcontextrestored",ht,!1),e.removeEventListener("webglcontextcreationerror",ct,!1),Tt.dispose(),pt.dispose(),qt.dispose(),yt.dispose(),x.dispose(),F.dispose(),q.dispose(),ce.dispose(),I.dispose(),xt.dispose(),V.dispose(),V.removeEventListener("sessionstart",ho),V.removeEventListener("sessionend",uo),Vn.stop()};function K(y){y.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),R=!0}function ht(){console.log("THREE.WebGLRenderer: Context Restored."),R=!1;const y=he.autoReset,U=mt.enabled,O=mt.autoUpdate,z=mt.needsUpdate,N=mt.type;rt(),he.autoReset=y,mt.enabled=U,mt.autoUpdate=O,mt.needsUpdate=z,mt.type=N}function ct(y){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",y.statusMessage)}function It(y){const U=y.target;U.removeEventListener("dispose",It),me(U)}function me(y){Le(y),yt.remove(y)}function Le(y){const U=yt.get(y).programs;U!==void 0&&(U.forEach(function(O){xt.releaseProgram(O)}),y.isShaderMaterial&&xt.releaseShaderCache(y))}this.renderBufferDirect=function(y,U,O,z,N,J){U===null&&(U=fe);const at=N.isMesh&&N.matrixWorld.determinant()<0,dt=bc(y,U,O,z,N);Et.setMaterial(z,at);let _t=O.index,Ct=1;if(z.wireframe===!0){if(_t=j.getWireframeAttribute(O),_t===void 0)return;Ct=2}const Lt=O.drawRange,wt=O.attributes.position;let Yt=Lt.start*Ct,jt=(Lt.start+Lt.count)*Ct;J!==null&&(Yt=Math.max(Yt,J.start*Ct),jt=Math.min(jt,(J.start+J.count)*Ct)),_t!==null?(Yt=Math.max(Yt,0),jt=Math.min(jt,_t.count)):wt!=null&&(Yt=Math.max(Yt,0),jt=Math.min(jt,wt.count));const ye=jt-Yt;if(ye<0||ye===1/0)return;ce.setup(N,z,dt,O,_t);let ge,Kt=gt;if(_t!==null&&(ge=$.get(_t),Kt=Vt,Kt.setIndex(ge)),N.isMesh)z.wireframe===!0?(Et.setLineWidth(z.wireframeLinewidth*_e()),Kt.setMode(D.LINES)):Kt.setMode(D.TRIANGLES);else if(N.isLine){let bt=z.linewidth;bt===void 0&&(bt=1),Et.setLineWidth(bt*_e()),N.isLineSegments?Kt.setMode(D.LINES):N.isLineLoop?Kt.setMode(D.LINE_LOOP):Kt.setMode(D.LINE_STRIP)}else N.isPoints?Kt.setMode(D.POINTS):N.isSprite&&Kt.setMode(D.TRIANGLES);if(N.isBatchedMesh)if(N._multiDrawInstances!==null)Kt.renderMultiDrawInstances(N._multiDrawStarts,N._multiDrawCounts,N._multiDrawCount,N._multiDrawInstances);else if(Ht.get("WEBGL_multi_draw"))Kt.renderMultiDraw(N._multiDrawStarts,N._multiDrawCounts,N._multiDrawCount);else{const bt=N._multiDrawStarts,Ce=N._multiDrawCounts,Jt=N._multiDrawCount,sn=_t?$.get(_t).bytesPerElement:1,ci=yt.get(z).currentProgram.getUniforms();for(let Ve=0;Ve<Jt;Ve++)ci.setValue(D,"_gl_DrawID",Ve),Kt.render(bt[Ve]/sn,Ce[Ve])}else if(N.isInstancedMesh)Kt.renderInstances(Yt,ye,N.count);else if(O.isInstancedBufferGeometry){const bt=O._maxInstanceCount!==void 0?O._maxInstanceCount:1/0,Ce=Math.min(O.instanceCount,bt);Kt.renderInstances(Yt,ye,Ce)}else Kt.render(Yt,ye)};function Qt(y,U,O){y.transparent===!0&&y.side===Ue&&y.forceSinglePass===!1?(y.side=Pe,y.needsUpdate=!0,Ms(y,U,O),y.side=Pn,y.needsUpdate=!0,Ms(y,U,O),y.side=Ue):Ms(y,U,O)}this.compile=function(y,U,O=null){O===null&&(O=y),p=qt.get(O),p.init(U),w.push(p),O.traverseVisible(function(N){N.isLight&&N.layers.test(U.layers)&&(p.pushLight(N),N.castShadow&&p.pushShadow(N))}),y!==O&&y.traverseVisible(function(N){N.isLight&&N.layers.test(U.layers)&&(p.pushLight(N),N.castShadow&&p.pushShadow(N))}),p.setupLights();const z=new Set;return y.traverse(function(N){if(!(N.isMesh||N.isPoints||N.isLine||N.isSprite))return;const J=N.material;if(J)if(Array.isArray(J))for(let at=0;at<J.length;at++){const dt=J[at];Qt(dt,O,N),z.add(dt)}else Qt(J,O,N),z.add(J)}),w.pop(),p=null,z},this.compileAsync=function(y,U,O=null){const z=this.compile(y,U,O);return new Promise(N=>{function J(){if(z.forEach(function(at){yt.get(at).currentProgram.isReady()&&z.delete(at)}),z.size===0){N(y);return}setTimeout(J,10)}Ht.get("KHR_parallel_shader_compile")!==null?J():setTimeout(J,10)})};let nn=null;function gn(y){nn&&nn(y)}function ho(){Vn.stop()}function uo(){Vn.start()}const Vn=new hc;Vn.setAnimationLoop(gn),typeof self<"u"&&Vn.setContext(self),this.setAnimationLoop=function(y){nn=y,V.setAnimationLoop(y),y===null?Vn.stop():Vn.start()},V.addEventListener("sessionstart",ho),V.addEventListener("sessionend",uo),this.render=function(y,U){if(U!==void 0&&U.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(R===!0)return;if(y.matrixWorldAutoUpdate===!0&&y.updateMatrixWorld(),U.parent===null&&U.matrixWorldAutoUpdate===!0&&U.updateMatrixWorld(),V.enabled===!0&&V.isPresenting===!0&&(V.cameraAutoUpdate===!0&&V.updateCamera(U),U=V.getCamera()),y.isScene===!0&&y.onBeforeRender(M,y,U,C),p=qt.get(y,w.length),p.init(U),w.push(p),At.multiplyMatrices(U.projectionMatrix,U.matrixWorldInverse),Y.setFromProjectionMatrix(At),vt=this.localClippingEnabled,et=tt.init(this.clippingPlanes,vt),m=pt.get(y,E.length),m.init(),E.push(m),V.enabled===!0&&V.isPresenting===!0){const J=M.xr.getDepthSensingMesh();J!==null&&pr(J,U,-1/0,M.sortObjects)}pr(y,U,0,M.sortObjects),m.finish(),M.sortObjects===!0&&m.sort(st,ft),Xt=V.enabled===!1||V.isPresenting===!1||V.hasDepthSensing()===!1,Xt&&Tt.addToRenderList(m,y),this.info.render.frame++,et===!0&&tt.beginShadows();const O=p.state.shadowsArray;mt.render(O,y,U),et===!0&&tt.endShadows(),this.info.autoReset===!0&&this.info.reset();const z=m.opaque,N=m.transmissive;if(p.setupLights(),U.isArrayCamera){const J=U.cameras;if(N.length>0)for(let at=0,dt=J.length;at<dt;at++){const _t=J[at];po(z,N,y,_t)}Xt&&Tt.render(y);for(let at=0,dt=J.length;at<dt;at++){const _t=J[at];fo(m,y,_t,_t.viewport)}}else N.length>0&&po(z,N,y,U),Xt&&Tt.render(y),fo(m,y,U);C!==null&&A===0&&(T.updateMultisampleRenderTarget(C),T.updateRenderTargetMipmap(C)),y.isScene===!0&&y.onAfterRender(M,y,U),ce.resetDefaultState(),S=-1,v=null,w.pop(),w.length>0?(p=w[w.length-1],et===!0&&tt.setGlobalState(M.clippingPlanes,p.state.camera)):p=null,E.pop(),E.length>0?m=E[E.length-1]:m=null};function pr(y,U,O,z){if(y.visible===!1)return;if(y.layers.test(U.layers)){if(y.isGroup)O=y.renderOrder;else if(y.isLOD)y.autoUpdate===!0&&y.update(U);else if(y.isLight)p.pushLight(y),y.castShadow&&p.pushShadow(y);else if(y.isSprite){if(!y.frustumCulled||Y.intersectsSprite(y)){z&&Bt.setFromMatrixPosition(y.matrixWorld).applyMatrix4(At);const at=q.update(y),dt=y.material;dt.visible&&m.push(y,at,dt,O,Bt.z,null)}}else if((y.isMesh||y.isLine||y.isPoints)&&(!y.frustumCulled||Y.intersectsObject(y))){const at=q.update(y),dt=y.material;if(z&&(y.boundingSphere!==void 0?(y.boundingSphere===null&&y.computeBoundingSphere(),Bt.copy(y.boundingSphere.center)):(at.boundingSphere===null&&at.computeBoundingSphere(),Bt.copy(at.boundingSphere.center)),Bt.applyMatrix4(y.matrixWorld).applyMatrix4(At)),Array.isArray(dt)){const _t=at.groups;for(let Ct=0,Lt=_t.length;Ct<Lt;Ct++){const wt=_t[Ct],Yt=dt[wt.materialIndex];Yt&&Yt.visible&&m.push(y,at,Yt,O,Bt.z,wt)}}else dt.visible&&m.push(y,at,dt,O,Bt.z,null)}}const J=y.children;for(let at=0,dt=J.length;at<dt;at++)pr(J[at],U,O,z)}function fo(y,U,O,z){const N=y.opaque,J=y.transmissive,at=y.transparent;p.setupLightsView(O),et===!0&&tt.setGlobalState(M.clippingPlanes,O),z&&Et.viewport(L.copy(z)),N.length>0&&xs(N,U,O),J.length>0&&xs(J,U,O),at.length>0&&xs(at,U,O),Et.buffers.depth.setTest(!0),Et.buffers.depth.setMask(!0),Et.buffers.color.setMask(!0),Et.setPolygonOffset(!1)}function po(y,U,O,z){if((O.isScene===!0?O.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[z.id]===void 0&&(p.state.transmissionRenderTarget[z.id]=new un(1,1,{generateMipmaps:!0,type:Ht.has("EXT_color_buffer_half_float")||Ht.has("EXT_color_buffer_float")?Tn:Ln,minFilter:Bn,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:$t.workingColorSpace}));const J=p.state.transmissionRenderTarget[z.id],at=z.viewport||L;J.setSize(at.z*M.transmissionResolutionScale,at.w*M.transmissionResolutionScale);const dt=M.getRenderTarget();M.setRenderTarget(J),M.getClearColor(H),X=M.getClearAlpha(),X<1&&M.setClearColor(16777215,.5),M.clear(),Xt&&Tt.render(O);const _t=M.toneMapping;M.toneMapping=Hn;const Ct=z.viewport;if(z.viewport!==void 0&&(z.viewport=void 0),p.setupLightsView(z),et===!0&&tt.setGlobalState(M.clippingPlanes,z),xs(y,O,z),T.updateMultisampleRenderTarget(J),T.updateRenderTargetMipmap(J),Ht.has("WEBGL_multisampled_render_to_texture")===!1){let Lt=!1;for(let wt=0,Yt=U.length;wt<Yt;wt++){const jt=U[wt],ye=jt.object,ge=jt.geometry,Kt=jt.material,bt=jt.group;if(Kt.side===Ue&&ye.layers.test(z.layers)){const Ce=Kt.side;Kt.side=Pe,Kt.needsUpdate=!0,mo(ye,O,z,ge,Kt,bt),Kt.side=Ce,Kt.needsUpdate=!0,Lt=!0}}Lt===!0&&(T.updateMultisampleRenderTarget(J),T.updateRenderTargetMipmap(J))}M.setRenderTarget(dt),M.setClearColor(H,X),Ct!==void 0&&(z.viewport=Ct),M.toneMapping=_t}function xs(y,U,O){const z=U.isScene===!0?U.overrideMaterial:null;for(let N=0,J=y.length;N<J;N++){const at=y[N],dt=at.object,_t=at.geometry,Ct=z===null?at.material:z,Lt=at.group;dt.layers.test(O.layers)&&mo(dt,U,O,_t,Ct,Lt)}}function mo(y,U,O,z,N,J){y.onBeforeRender(M,U,O,z,N,J),y.modelViewMatrix.multiplyMatrices(O.matrixWorldInverse,y.matrixWorld),y.normalMatrix.getNormalMatrix(y.modelViewMatrix),N.onBeforeRender(M,U,O,z,y,J),N.transparent===!0&&N.side===Ue&&N.forceSinglePass===!1?(N.side=Pe,N.needsUpdate=!0,M.renderBufferDirect(O,U,z,N,y,J),N.side=Pn,N.needsUpdate=!0,M.renderBufferDirect(O,U,z,N,y,J),N.side=Ue):M.renderBufferDirect(O,U,z,N,y,J),y.onAfterRender(M,U,O,z,N,J)}function Ms(y,U,O){U.isScene!==!0&&(U=fe);const z=yt.get(y),N=p.state.lights,J=p.state.shadowsArray,at=N.state.version,dt=xt.getParameters(y,N.state,J,U,O),_t=xt.getProgramCacheKey(dt);let Ct=z.programs;z.environment=y.isMeshStandardMaterial?U.environment:null,z.fog=U.fog,z.envMap=(y.isMeshStandardMaterial?F:x).get(y.envMap||z.environment),z.envMapRotation=z.environment!==null&&y.envMap===null?U.environmentRotation:y.envMapRotation,Ct===void 0&&(y.addEventListener("dispose",It),Ct=new Map,z.programs=Ct);let Lt=Ct.get(_t);if(Lt!==void 0){if(z.currentProgram===Lt&&z.lightsStateVersion===at)return _o(y,dt),Lt}else dt.uniforms=xt.getUniforms(y),y.onBeforeCompile(dt,M),Lt=xt.acquireProgram(dt,_t),Ct.set(_t,Lt),z.uniforms=dt.uniforms;const wt=z.uniforms;return(!y.isShaderMaterial&&!y.isRawShaderMaterial||y.clipping===!0)&&(wt.clippingPlanes=tt.uniform),_o(y,dt),z.needsLights=Ac(y),z.lightsStateVersion=at,z.needsLights&&(wt.ambientLightColor.value=N.state.ambient,wt.lightProbe.value=N.state.probe,wt.directionalLights.value=N.state.directional,wt.directionalLightShadows.value=N.state.directionalShadow,wt.spotLights.value=N.state.spot,wt.spotLightShadows.value=N.state.spotShadow,wt.rectAreaLights.value=N.state.rectArea,wt.ltc_1.value=N.state.rectAreaLTC1,wt.ltc_2.value=N.state.rectAreaLTC2,wt.pointLights.value=N.state.point,wt.pointLightShadows.value=N.state.pointShadow,wt.hemisphereLights.value=N.state.hemi,wt.directionalShadowMap.value=N.state.directionalShadowMap,wt.directionalShadowMatrix.value=N.state.directionalShadowMatrix,wt.spotShadowMap.value=N.state.spotShadowMap,wt.spotLightMatrix.value=N.state.spotLightMatrix,wt.spotLightMap.value=N.state.spotLightMap,wt.pointShadowMap.value=N.state.pointShadowMap,wt.pointShadowMatrix.value=N.state.pointShadowMatrix),z.currentProgram=Lt,z.uniformsList=null,Lt}function go(y){if(y.uniformsList===null){const U=y.currentProgram.getUniforms();y.uniformsList=nr.seqWithValue(U.seq,y.uniforms)}return y.uniformsList}function _o(y,U){const O=yt.get(y);O.outputColorSpace=U.outputColorSpace,O.batching=U.batching,O.batchingColor=U.batchingColor,O.instancing=U.instancing,O.instancingColor=U.instancingColor,O.instancingMorph=U.instancingMorph,O.skinning=U.skinning,O.morphTargets=U.morphTargets,O.morphNormals=U.morphNormals,O.morphColors=U.morphColors,O.morphTargetsCount=U.morphTargetsCount,O.numClippingPlanes=U.numClippingPlanes,O.numIntersection=U.numClipIntersection,O.vertexAlphas=U.vertexAlphas,O.vertexTangents=U.vertexTangents,O.toneMapping=U.toneMapping}function bc(y,U,O,z,N){U.isScene!==!0&&(U=fe),T.resetTextureUnits();const J=U.fog,at=z.isMeshStandardMaterial?U.environment:null,dt=C===null?M.outputColorSpace:C.isXRRenderTarget===!0?C.texture.colorSpace:Hi,_t=(z.isMeshStandardMaterial?F:x).get(z.envMap||at),Ct=z.vertexColors===!0&&!!O.attributes.color&&O.attributes.color.itemSize===4,Lt=!!O.attributes.tangent&&(!!z.normalMap||z.anisotropy>0),wt=!!O.morphAttributes.position,Yt=!!O.morphAttributes.normal,jt=!!O.morphAttributes.color;let ye=Hn;z.toneMapped&&(C===null||C.isXRRenderTarget===!0)&&(ye=M.toneMapping);const ge=O.morphAttributes.position||O.morphAttributes.normal||O.morphAttributes.color,Kt=ge!==void 0?ge.length:0,bt=yt.get(z),Ce=p.state.lights;if(et===!0&&(vt===!0||y!==v)){const Oe=y===v&&z.id===S;tt.setState(z,y,Oe)}let Jt=!1;z.version===bt.__version?(bt.needsLights&&bt.lightsStateVersion!==Ce.state.version||bt.outputColorSpace!==dt||N.isBatchedMesh&&bt.batching===!1||!N.isBatchedMesh&&bt.batching===!0||N.isBatchedMesh&&bt.batchingColor===!0&&N.colorTexture===null||N.isBatchedMesh&&bt.batchingColor===!1&&N.colorTexture!==null||N.isInstancedMesh&&bt.instancing===!1||!N.isInstancedMesh&&bt.instancing===!0||N.isSkinnedMesh&&bt.skinning===!1||!N.isSkinnedMesh&&bt.skinning===!0||N.isInstancedMesh&&bt.instancingColor===!0&&N.instanceColor===null||N.isInstancedMesh&&bt.instancingColor===!1&&N.instanceColor!==null||N.isInstancedMesh&&bt.instancingMorph===!0&&N.morphTexture===null||N.isInstancedMesh&&bt.instancingMorph===!1&&N.morphTexture!==null||bt.envMap!==_t||z.fog===!0&&bt.fog!==J||bt.numClippingPlanes!==void 0&&(bt.numClippingPlanes!==tt.numPlanes||bt.numIntersection!==tt.numIntersection)||bt.vertexAlphas!==Ct||bt.vertexTangents!==Lt||bt.morphTargets!==wt||bt.morphNormals!==Yt||bt.morphColors!==jt||bt.toneMapping!==ye||bt.morphTargetsCount!==Kt)&&(Jt=!0):(Jt=!0,bt.__version=z.version);let sn=bt.currentProgram;Jt===!0&&(sn=Ms(z,U,N));let ci=!1,Ve=!1,ji=!1;const de=sn.getUniforms(),Ze=bt.uniforms;if(Et.useProgram(sn.program)&&(ci=!0,Ve=!0,ji=!0),z.id!==S&&(S=z.id,Ve=!0),ci||v!==y){Et.buffers.depth.getReversed()?(ot.copy(y.projectionMatrix),Ch(ot),Ph(ot),de.setValue(D,"projectionMatrix",ot)):de.setValue(D,"projectionMatrix",y.projectionMatrix),de.setValue(D,"viewMatrix",y.matrixWorldInverse);const ke=de.map.cameraPosition;ke!==void 0&&ke.setValue(D,Pt.setFromMatrixPosition(y.matrixWorld)),Gt.logarithmicDepthBuffer&&de.setValue(D,"logDepthBufFC",2/(Math.log(y.far+1)/Math.LN2)),(z.isMeshPhongMaterial||z.isMeshToonMaterial||z.isMeshLambertMaterial||z.isMeshBasicMaterial||z.isMeshStandardMaterial||z.isShaderMaterial)&&de.setValue(D,"isOrthographic",y.isOrthographicCamera===!0),v!==y&&(v=y,Ve=!0,ji=!0)}if(N.isSkinnedMesh){de.setOptional(D,N,"bindMatrix"),de.setOptional(D,N,"bindMatrixInverse");const Oe=N.skeleton;Oe&&(Oe.boneTexture===null&&Oe.computeBoneTexture(),de.setValue(D,"boneTexture",Oe.boneTexture,T))}N.isBatchedMesh&&(de.setOptional(D,N,"batchingTexture"),de.setValue(D,"batchingTexture",N._matricesTexture,T),de.setOptional(D,N,"batchingIdTexture"),de.setValue(D,"batchingIdTexture",N._indirectTexture,T),de.setOptional(D,N,"batchingColorTexture"),N._colorsTexture!==null&&de.setValue(D,"batchingColorTexture",N._colorsTexture,T));const je=O.morphAttributes;if((je.position!==void 0||je.normal!==void 0||je.color!==void 0)&&Rt.update(N,O,sn),(Ve||bt.receiveShadow!==N.receiveShadow)&&(bt.receiveShadow=N.receiveShadow,de.setValue(D,"receiveShadow",N.receiveShadow)),z.isMeshGouraudMaterial&&z.envMap!==null&&(Ze.envMap.value=_t,Ze.flipEnvMap.value=_t.isCubeTexture&&_t.isRenderTargetTexture===!1?-1:1),z.isMeshStandardMaterial&&z.envMap===null&&U.environment!==null&&(Ze.envMapIntensity.value=U.environmentIntensity),Ve&&(de.setValue(D,"toneMappingExposure",M.toneMappingExposure),bt.needsLights&&Tc(Ze,ji),J&&z.fog===!0&&lt.refreshFogUniforms(Ze,J),lt.refreshMaterialUniforms(Ze,z,G,Z,p.state.transmissionRenderTarget[y.id]),nr.upload(D,go(bt),Ze,T)),z.isShaderMaterial&&z.uniformsNeedUpdate===!0&&(nr.upload(D,go(bt),Ze,T),z.uniformsNeedUpdate=!1),z.isSpriteMaterial&&de.setValue(D,"center",N.center),de.setValue(D,"modelViewMatrix",N.modelViewMatrix),de.setValue(D,"normalMatrix",N.normalMatrix),de.setValue(D,"modelMatrix",N.matrixWorld),z.isShaderMaterial||z.isRawShaderMaterial){const Oe=z.uniformsGroups;for(let ke=0,mr=Oe.length;ke<mr;ke++){const Wn=Oe[ke];I.update(Wn,sn),I.bind(Wn,sn)}}return sn}function Tc(y,U){y.ambientLightColor.needsUpdate=U,y.lightProbe.needsUpdate=U,y.directionalLights.needsUpdate=U,y.directionalLightShadows.needsUpdate=U,y.pointLights.needsUpdate=U,y.pointLightShadows.needsUpdate=U,y.spotLights.needsUpdate=U,y.spotLightShadows.needsUpdate=U,y.rectAreaLights.needsUpdate=U,y.hemisphereLights.needsUpdate=U}function Ac(y){return y.isMeshLambertMaterial||y.isMeshToonMaterial||y.isMeshPhongMaterial||y.isMeshStandardMaterial||y.isShadowMaterial||y.isShaderMaterial&&y.lights===!0}this.getActiveCubeFace=function(){return b},this.getActiveMipmapLevel=function(){return A},this.getRenderTarget=function(){return C},this.setRenderTargetTextures=function(y,U,O){yt.get(y.texture).__webglTexture=U,yt.get(y.depthTexture).__webglTexture=O;const z=yt.get(y);z.__hasExternalTextures=!0,z.__autoAllocateDepthBuffer=O===void 0,z.__autoAllocateDepthBuffer||Ht.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),z.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(y,U){const O=yt.get(y);O.__webglFramebuffer=U,O.__useDefaultFramebuffer=U===void 0};const Rc=D.createFramebuffer();this.setRenderTarget=function(y,U=0,O=0){C=y,b=U,A=O;let z=!0,N=null,J=!1,at=!1;if(y){const _t=yt.get(y);if(_t.__useDefaultFramebuffer!==void 0)Et.bindFramebuffer(D.FRAMEBUFFER,null),z=!1;else if(_t.__webglFramebuffer===void 0)T.setupRenderTarget(y);else if(_t.__hasExternalTextures)T.rebindTextures(y,yt.get(y.texture).__webglTexture,yt.get(y.depthTexture).__webglTexture);else if(y.depthBuffer){const wt=y.depthTexture;if(_t.__boundDepthTexture!==wt){if(wt!==null&&yt.has(wt)&&(y.width!==wt.image.width||y.height!==wt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");T.setupDepthRenderbuffer(y)}}const Ct=y.texture;(Ct.isData3DTexture||Ct.isDataArrayTexture||Ct.isCompressedArrayTexture)&&(at=!0);const Lt=yt.get(y).__webglFramebuffer;y.isWebGLCubeRenderTarget?(Array.isArray(Lt[U])?N=Lt[U][O]:N=Lt[U],J=!0):y.samples>0&&T.useMultisampledRTT(y)===!1?N=yt.get(y).__webglMultisampledFramebuffer:Array.isArray(Lt)?N=Lt[O]:N=Lt,L.copy(y.viewport),k.copy(y.scissor),B=y.scissorTest}else L.copy(St).multiplyScalar(G).floor(),k.copy(Ot).multiplyScalar(G).floor(),B=se;if(O!==0&&(N=Rc),Et.bindFramebuffer(D.FRAMEBUFFER,N)&&z&&Et.drawBuffers(y,N),Et.viewport(L),Et.scissor(k),Et.setScissorTest(B),J){const _t=yt.get(y.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_CUBE_MAP_POSITIVE_X+U,_t.__webglTexture,O)}else if(at){const _t=yt.get(y.texture),Ct=U;D.framebufferTextureLayer(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,_t.__webglTexture,O,Ct)}else if(y!==null&&O!==0){const _t=yt.get(y.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,_t.__webglTexture,O)}S=-1},this.readRenderTargetPixels=function(y,U,O,z,N,J,at){if(!(y&&y.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let dt=yt.get(y).__webglFramebuffer;if(y.isWebGLCubeRenderTarget&&at!==void 0&&(dt=dt[at]),dt){Et.bindFramebuffer(D.FRAMEBUFFER,dt);try{const _t=y.texture,Ct=_t.format,Lt=_t.type;if(!Gt.textureFormatReadable(Ct)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Gt.textureTypeReadable(Lt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}U>=0&&U<=y.width-z&&O>=0&&O<=y.height-N&&D.readPixels(U,O,z,N,Nt.convert(Ct),Nt.convert(Lt),J)}finally{const _t=C!==null?yt.get(C).__webglFramebuffer:null;Et.bindFramebuffer(D.FRAMEBUFFER,_t)}}},this.readRenderTargetPixelsAsync=async function(y,U,O,z,N,J,at){if(!(y&&y.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let dt=yt.get(y).__webglFramebuffer;if(y.isWebGLCubeRenderTarget&&at!==void 0&&(dt=dt[at]),dt){const _t=y.texture,Ct=_t.format,Lt=_t.type;if(!Gt.textureFormatReadable(Ct))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Gt.textureTypeReadable(Lt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(U>=0&&U<=y.width-z&&O>=0&&O<=y.height-N){Et.bindFramebuffer(D.FRAMEBUFFER,dt);const wt=D.createBuffer();D.bindBuffer(D.PIXEL_PACK_BUFFER,wt),D.bufferData(D.PIXEL_PACK_BUFFER,J.byteLength,D.STREAM_READ),D.readPixels(U,O,z,N,Nt.convert(Ct),Nt.convert(Lt),0);const Yt=C!==null?yt.get(C).__webglFramebuffer:null;Et.bindFramebuffer(D.FRAMEBUFFER,Yt);const jt=D.fenceSync(D.SYNC_GPU_COMMANDS_COMPLETE,0);return D.flush(),await Rh(D,jt,4),D.bindBuffer(D.PIXEL_PACK_BUFFER,wt),D.getBufferSubData(D.PIXEL_PACK_BUFFER,0,J),D.deleteBuffer(wt),D.deleteSync(jt),J}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(y,U=null,O=0){y.isTexture!==!0&&(Pi("WebGLRenderer: copyFramebufferToTexture function signature has changed."),U=arguments[0]||null,y=arguments[1]);const z=Math.pow(2,-O),N=Math.floor(y.image.width*z),J=Math.floor(y.image.height*z),at=U!==null?U.x:0,dt=U!==null?U.y:0;T.setTexture2D(y,0),D.copyTexSubImage2D(D.TEXTURE_2D,O,0,0,at,dt,N,J),Et.unbindTexture()};const Cc=D.createFramebuffer(),Pc=D.createFramebuffer();this.copyTextureToTexture=function(y,U,O=null,z=null,N=0,J=null){y.isTexture!==!0&&(Pi("WebGLRenderer: copyTextureToTexture function signature has changed."),z=arguments[0]||null,y=arguments[1],U=arguments[2],J=arguments[3]||0,O=null),J===null&&(N!==0?(Pi("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),J=N,N=0):J=0);let at,dt,_t,Ct,Lt,wt,Yt,jt,ye;const ge=y.isCompressedTexture?y.mipmaps[J]:y.image;if(O!==null)at=O.max.x-O.min.x,dt=O.max.y-O.min.y,_t=O.isBox3?O.max.z-O.min.z:1,Ct=O.min.x,Lt=O.min.y,wt=O.isBox3?O.min.z:0;else{const je=Math.pow(2,-N);at=Math.floor(ge.width*je),dt=Math.floor(ge.height*je),y.isDataArrayTexture?_t=ge.depth:y.isData3DTexture?_t=Math.floor(ge.depth*je):_t=1,Ct=0,Lt=0,wt=0}z!==null?(Yt=z.x,jt=z.y,ye=z.z):(Yt=0,jt=0,ye=0);const Kt=Nt.convert(U.format),bt=Nt.convert(U.type);let Ce;U.isData3DTexture?(T.setTexture3D(U,0),Ce=D.TEXTURE_3D):U.isDataArrayTexture||U.isCompressedArrayTexture?(T.setTexture2DArray(U,0),Ce=D.TEXTURE_2D_ARRAY):(T.setTexture2D(U,0),Ce=D.TEXTURE_2D),D.pixelStorei(D.UNPACK_FLIP_Y_WEBGL,U.flipY),D.pixelStorei(D.UNPACK_PREMULTIPLY_ALPHA_WEBGL,U.premultiplyAlpha),D.pixelStorei(D.UNPACK_ALIGNMENT,U.unpackAlignment);const Jt=D.getParameter(D.UNPACK_ROW_LENGTH),sn=D.getParameter(D.UNPACK_IMAGE_HEIGHT),ci=D.getParameter(D.UNPACK_SKIP_PIXELS),Ve=D.getParameter(D.UNPACK_SKIP_ROWS),ji=D.getParameter(D.UNPACK_SKIP_IMAGES);D.pixelStorei(D.UNPACK_ROW_LENGTH,ge.width),D.pixelStorei(D.UNPACK_IMAGE_HEIGHT,ge.height),D.pixelStorei(D.UNPACK_SKIP_PIXELS,Ct),D.pixelStorei(D.UNPACK_SKIP_ROWS,Lt),D.pixelStorei(D.UNPACK_SKIP_IMAGES,wt);const de=y.isDataArrayTexture||y.isData3DTexture,Ze=U.isDataArrayTexture||U.isData3DTexture;if(y.isDepthTexture){const je=yt.get(y),Oe=yt.get(U),ke=yt.get(je.__renderTarget),mr=yt.get(Oe.__renderTarget);Et.bindFramebuffer(D.READ_FRAMEBUFFER,ke.__webglFramebuffer),Et.bindFramebuffer(D.DRAW_FRAMEBUFFER,mr.__webglFramebuffer);for(let Wn=0;Wn<_t;Wn++)de&&(D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,yt.get(y).__webglTexture,N,wt+Wn),D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,yt.get(U).__webglTexture,J,ye+Wn)),D.blitFramebuffer(Ct,Lt,at,dt,Yt,jt,at,dt,D.DEPTH_BUFFER_BIT,D.NEAREST);Et.bindFramebuffer(D.READ_FRAMEBUFFER,null),Et.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else if(N!==0||y.isRenderTargetTexture||yt.has(y)){const je=yt.get(y),Oe=yt.get(U);Et.bindFramebuffer(D.READ_FRAMEBUFFER,Cc),Et.bindFramebuffer(D.DRAW_FRAMEBUFFER,Pc);for(let ke=0;ke<_t;ke++)de?D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,je.__webglTexture,N,wt+ke):D.framebufferTexture2D(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,je.__webglTexture,N),Ze?D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,Oe.__webglTexture,J,ye+ke):D.framebufferTexture2D(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,Oe.__webglTexture,J),N!==0?D.blitFramebuffer(Ct,Lt,at,dt,Yt,jt,at,dt,D.COLOR_BUFFER_BIT,D.NEAREST):Ze?D.copyTexSubImage3D(Ce,J,Yt,jt,ye+ke,Ct,Lt,at,dt):D.copyTexSubImage2D(Ce,J,Yt,jt,Ct,Lt,at,dt);Et.bindFramebuffer(D.READ_FRAMEBUFFER,null),Et.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else Ze?y.isDataTexture||y.isData3DTexture?D.texSubImage3D(Ce,J,Yt,jt,ye,at,dt,_t,Kt,bt,ge.data):U.isCompressedArrayTexture?D.compressedTexSubImage3D(Ce,J,Yt,jt,ye,at,dt,_t,Kt,ge.data):D.texSubImage3D(Ce,J,Yt,jt,ye,at,dt,_t,Kt,bt,ge):y.isDataTexture?D.texSubImage2D(D.TEXTURE_2D,J,Yt,jt,at,dt,Kt,bt,ge.data):y.isCompressedTexture?D.compressedTexSubImage2D(D.TEXTURE_2D,J,Yt,jt,ge.width,ge.height,Kt,ge.data):D.texSubImage2D(D.TEXTURE_2D,J,Yt,jt,at,dt,Kt,bt,ge);D.pixelStorei(D.UNPACK_ROW_LENGTH,Jt),D.pixelStorei(D.UNPACK_IMAGE_HEIGHT,sn),D.pixelStorei(D.UNPACK_SKIP_PIXELS,ci),D.pixelStorei(D.UNPACK_SKIP_ROWS,Ve),D.pixelStorei(D.UNPACK_SKIP_IMAGES,ji),J===0&&U.generateMipmaps&&D.generateMipmap(Ce),Et.unbindTexture()},this.copyTextureToTexture3D=function(y,U,O=null,z=null,N=0){return y.isTexture!==!0&&(Pi("WebGLRenderer: copyTextureToTexture3D function signature has changed."),O=arguments[0]||null,z=arguments[1]||null,y=arguments[2],U=arguments[3],N=arguments[4]||0),Pi('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(y,U,O,z,N)},this.initRenderTarget=function(y){yt.get(y).__webglFramebuffer===void 0&&T.setupRenderTarget(y)},this.initTexture=function(y){y.isCubeTexture?T.setTextureCube(y,0):y.isData3DTexture?T.setTexture3D(y,0):y.isDataArrayTexture||y.isCompressedArrayTexture?T.setTexture2DArray(y,0):T.setTexture2D(y,0),Et.unbindTexture()},this.resetState=function(){b=0,A=0,C=null,Et.reset(),ce.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return wn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorspace=$t._getDrawingBufferColorSpace(t),e.unpackColorSpace=$t._getUnpackColorSpace()}}const mc={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};class Zi{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}}const Jm=new ao(-1,1,1,-1,0,1);class Qm extends Re{constructor(){super(),this.setAttribute("position",new le([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new le([0,2,0,0,2,0],2))}}const t0=new Qm;class lo{constructor(t){this._mesh=new nt(t0,t)}dispose(){this._mesh.geometry.dispose()}render(t){t.render(this._mesh,Jm)}get material(){return this._mesh.material}set material(t){this._mesh.material=t}}class gc extends Zi{constructor(t,e){super(),this.textureID=e!==void 0?e:"tDiffuse",t instanceof Me?(this.uniforms=t.uniforms,this.material=t):t&&(this.uniforms=ms.clone(t.uniforms),this.material=new Me({name:t.name!==void 0?t.name:"unspecified",defines:Object.assign({},t.defines),uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader})),this.fsQuad=new lo(this.material)}render(t,e,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this.fsQuad.material=this.material,this.renderToScreen?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this.fsQuad.render(t))}dispose(){this.material.dispose(),this.fsQuad.dispose()}}class El extends Zi{constructor(t,e){super(),this.scene=t,this.camera=e,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(t,e,n){const i=t.getContext(),r=t.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let a,o;this.inverse?(a=0,o=1):(a=1,o=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(i.REPLACE,i.REPLACE,i.REPLACE),r.buffers.stencil.setFunc(i.ALWAYS,a,4294967295),r.buffers.stencil.setClear(o),r.buffers.stencil.setLocked(!0),t.setRenderTarget(n),this.clear&&t.clear(),t.render(this.scene,this.camera),t.setRenderTarget(e),this.clear&&t.clear(),t.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(i.EQUAL,1,4294967295),r.buffers.stencil.setOp(i.KEEP,i.KEEP,i.KEEP),r.buffers.stencil.setLocked(!0)}}class e0 extends Zi{constructor(){super(),this.needsSwap=!1}render(t){t.state.buffers.stencil.setLocked(!1),t.state.buffers.stencil.setTest(!1)}}class n0{constructor(t,e){if(this.renderer=t,this._pixelRatio=t.getPixelRatio(),e===void 0){const n=t.getSize(new Mt);this._width=n.width,this._height=n.height,e=new un(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:Tn}),e.texture.name="EffectComposer.rt1"}else this._width=e.width,this._height=e.height;this.renderTarget1=e,this.renderTarget2=e.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new gc(mc),this.copyPass.material.blending=bn,this.clock=new cc}swapBuffers(){const t=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=t}addPass(t){this.passes.push(t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(t,e){this.passes.splice(e,0,t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(t){const e=this.passes.indexOf(t);e!==-1&&this.passes.splice(e,1)}isLastEnabledPass(t){for(let e=t+1;e<this.passes.length;e++)if(this.passes[e].enabled)return!1;return!0}render(t){t===void 0&&(t=this.clock.getDelta());const e=this.renderer.getRenderTarget();let n=!1;for(let i=0,r=this.passes.length;i<r;i++){const a=this.passes[i];if(a.enabled!==!1){if(a.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(i),a.render(this.renderer,this.writeBuffer,this.readBuffer,t,n),a.needsSwap){if(n){const o=this.renderer.getContext(),c=this.renderer.state.buffers.stencil;c.setFunc(o.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,t),c.setFunc(o.EQUAL,1,4294967295)}this.swapBuffers()}El!==void 0&&(a instanceof El?n=!0:a instanceof e0&&(n=!1))}}this.renderer.setRenderTarget(e)}reset(t){if(t===void 0){const e=this.renderer.getSize(new Mt);this._pixelRatio=this.renderer.getPixelRatio(),this._width=e.width,this._height=e.height,t=this.renderTarget1.clone(),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=t,this.renderTarget2=t.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(t,e){this._width=t,this._height=e;const n=this._width*this._pixelRatio,i=this._height*this._pixelRatio;this.renderTarget1.setSize(n,i),this.renderTarget2.setSize(n,i);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(n,i)}setPixelRatio(t){this._pixelRatio=t,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}const i0={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

			#endif

			// color space

			#ifdef SRGB_TRANSFER

				gl_FragColor = sRGBTransferOETF( gl_FragColor );

			#endif

		}`};class s0 extends Zi{constructor(){super();const t=i0;this.uniforms=ms.clone(t.uniforms),this.material=new ru({name:t.name,uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader}),this.fsQuad=new lo(this.material),this._outputColorSpace=null,this._toneMapping=null}render(t,e,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=t.toneMappingExposure,(this._outputColorSpace!==t.outputColorSpace||this._toneMapping!==t.toneMapping)&&(this._outputColorSpace=t.outputColorSpace,this._toneMapping=t.toneMapping,this.material.defines={},$t.getTransfer(this._outputColorSpace)===te&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===Dl?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===Il?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===Ul?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===Xa?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===Nl?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===Fl&&(this.material.defines.NEUTRAL_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this.fsQuad.render(t))}dispose(){this.material.dispose(),this.fsQuad.dispose()}}class r0 extends Zi{constructor(t,e,n=null,i=null,r=null){super(),this.scene=t,this.camera=e,this.overrideMaterial=n,this.clearColor=i,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new Q}render(t,e,n){const i=t.autoClear;t.autoClear=!1;let r,a;this.overrideMaterial!==null&&(a=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(t.getClearColor(this._oldClearColor),t.setClearColor(this.clearColor,t.getClearAlpha())),this.clearAlpha!==null&&(r=t.getClearAlpha(),t.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&t.clearDepth(),t.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),t.render(this.scene,this.camera),this.clearColor!==null&&t.setClearColor(this._oldClearColor),this.clearAlpha!==null&&t.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=a),t.autoClear=i}}const a0={uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new Q(0)},defaultOpacity:{value:0}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform sampler2D tDiffuse;
		uniform vec3 defaultColor;
		uniform float defaultOpacity;
		uniform float luminosityThreshold;
		uniform float smoothWidth;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );

			float v = luminance( texel.xyz );

			vec4 outputColor = vec4( defaultColor.rgb, defaultOpacity );

			float alpha = smoothstep( luminosityThreshold, luminosityThreshold + smoothWidth, v );

			gl_FragColor = mix( outputColor, texel, alpha );

		}`};class Wi extends Zi{constructor(t,e,n,i){super(),this.strength=e!==void 0?e:1,this.radius=n,this.threshold=i,this.resolution=t!==void 0?new Mt(t.x,t.y):new Mt(256,256),this.clearColor=new Q(0,0,0),this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);this.renderTargetBright=new un(r,a,{type:Tn}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let u=0;u<this.nMips;u++){const d=new un(r,a,{type:Tn});d.texture.name="UnrealBloomPass.h"+u,d.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(d);const f=new un(r,a,{type:Tn});f.texture.name="UnrealBloomPass.v"+u,f.texture.generateMipmaps=!1,this.renderTargetsVertical.push(f),r=Math.round(r/2),a=Math.round(a/2)}const o=a0;this.highPassUniforms=ms.clone(o.uniforms),this.highPassUniforms.luminosityThreshold.value=i,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new Me({uniforms:this.highPassUniforms,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),this.separableBlurMaterials=[];const c=[3,5,7,9,11];r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);for(let u=0;u<this.nMips;u++)this.separableBlurMaterials.push(this.getSeparableBlurMaterial(c[u])),this.separableBlurMaterials[u].uniforms.invSize.value=new Mt(1/r,1/a),r=Math.round(r/2),a=Math.round(a/2);this.compositeMaterial=this.getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=e,this.compositeMaterial.uniforms.bloomRadius.value=.1;const l=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=l,this.bloomTintColors=[new P(1,1,1),new P(1,1,1),new P(1,1,1),new P(1,1,1),new P(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors;const h=mc;this.copyUniforms=ms.clone(h.uniforms),this.blendMaterial=new Me({uniforms:this.copyUniforms,vertexShader:h.vertexShader,fragmentShader:h.fragmentShader,blending:Ne,depthTest:!1,depthWrite:!1,transparent:!0}),this.enabled=!0,this.needsSwap=!1,this._oldClearColor=new Q,this.oldClearAlpha=1,this.basic=new kt,this.fsQuad=new lo(null)}dispose(){for(let t=0;t<this.renderTargetsHorizontal.length;t++)this.renderTargetsHorizontal[t].dispose();for(let t=0;t<this.renderTargetsVertical.length;t++)this.renderTargetsVertical[t].dispose();this.renderTargetBright.dispose();for(let t=0;t<this.separableBlurMaterials.length;t++)this.separableBlurMaterials[t].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this.basic.dispose(),this.fsQuad.dispose()}setSize(t,e){let n=Math.round(t/2),i=Math.round(e/2);this.renderTargetBright.setSize(n,i);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(n,i),this.renderTargetsVertical[r].setSize(n,i),this.separableBlurMaterials[r].uniforms.invSize.value=new Mt(1/n,1/i),n=Math.round(n/2),i=Math.round(i/2)}render(t,e,n,i,r){t.getClearColor(this._oldClearColor),this.oldClearAlpha=t.getClearAlpha();const a=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),r&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this.fsQuad.material=this.basic,this.basic.map=n.texture,t.setRenderTarget(null),t.clear(),this.fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this.fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this.fsQuad.render(t);let o=this.renderTargetBright;for(let c=0;c<this.nMips;c++)this.fsQuad.material=this.separableBlurMaterials[c],this.separableBlurMaterials[c].uniforms.colorTexture.value=o.texture,this.separableBlurMaterials[c].uniforms.direction.value=Wi.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[c]),t.clear(),this.fsQuad.render(t),this.separableBlurMaterials[c].uniforms.colorTexture.value=this.renderTargetsHorizontal[c].texture,this.separableBlurMaterials[c].uniforms.direction.value=Wi.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[c]),t.clear(),this.fsQuad.render(t),o=this.renderTargetsVertical[c];this.fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this.fsQuad.render(t),this.fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(n),this.fsQuad.render(t)),t.setClearColor(this._oldClearColor,this.oldClearAlpha),t.autoClear=a}getSeparableBlurMaterial(t){const e=[];for(let n=0;n<t;n++)e.push(.39894*Math.exp(-.5*n*n/(t*t))/t);return new Me({defines:{KERNEL_RADIUS:t},uniforms:{colorTexture:{value:null},invSize:{value:new Mt(.5,.5)},direction:{value:new Mt(.5,.5)},gaussianCoefficients:{value:e}},vertexShader:`varying vec2 vUv;
				void main() {
					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
				}`,fragmentShader:`#include <common>
				varying vec2 vUv;
				uniform sampler2D colorTexture;
				uniform vec2 invSize;
				uniform vec2 direction;
				uniform float gaussianCoefficients[KERNEL_RADIUS];

				void main() {
					float weightSum = gaussianCoefficients[0];
					vec3 diffuseSum = texture2D( colorTexture, vUv ).rgb * weightSum;
					for( int i = 1; i < KERNEL_RADIUS; i ++ ) {
						float x = float(i);
						float w = gaussianCoefficients[i];
						vec2 uvOffset = direction * invSize * x;
						vec3 sample1 = texture2D( colorTexture, vUv + uvOffset ).rgb;
						vec3 sample2 = texture2D( colorTexture, vUv - uvOffset ).rgb;
						diffuseSum += (sample1 + sample2) * w;
						weightSum += 2.0 * w;
					}
					gl_FragColor = vec4(diffuseSum/weightSum, 1.0);
				}`})}getCompositeMaterial(t){return new Me({defines:{NUM_MIPS:t},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`varying vec2 vUv;
				void main() {
					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
				}`,fragmentShader:`varying vec2 vUv;
				uniform sampler2D blurTexture1;
				uniform sampler2D blurTexture2;
				uniform sampler2D blurTexture3;
				uniform sampler2D blurTexture4;
				uniform sampler2D blurTexture5;
				uniform float bloomStrength;
				uniform float bloomRadius;
				uniform float bloomFactors[NUM_MIPS];
				uniform vec3 bloomTintColors[NUM_MIPS];

				float lerpBloomFactor(const in float factor) {
					float mirrorFactor = 1.2 - factor;
					return mix(factor, mirrorFactor, bloomRadius);
				}

				void main() {
					gl_FragColor = bloomStrength * ( lerpBloomFactor(bloomFactors[0]) * vec4(bloomTintColors[0], 1.0) * texture2D(blurTexture1, vUv) +
						lerpBloomFactor(bloomFactors[1]) * vec4(bloomTintColors[1], 1.0) * texture2D(blurTexture2, vUv) +
						lerpBloomFactor(bloomFactors[2]) * vec4(bloomTintColors[2], 1.0) * texture2D(blurTexture3, vUv) +
						lerpBloomFactor(bloomFactors[3]) * vec4(bloomTintColors[3], 1.0) * texture2D(blurTexture4, vUv) +
						lerpBloomFactor(bloomFactors[4]) * vec4(bloomTintColors[4], 1.0) * texture2D(blurTexture5, vUv) );
				}`})}}Wi.BlurDirectionX=new Mt(1,0);Wi.BlurDirectionY=new Mt(0,1);const Ee=s=>440*2**((s-69)/12);function o0(s,t=2.4){const e=s.sampleRate,n=Math.max(1,Math.floor(e*t)),i=s.createBuffer(2,n,e);for(let r=0;r<2;r++){const a=i.getChannelData(r);let o=0;for(let l=0;l<n;l++){const h=l/n,u=(1-h)**2.15*Math.exp(-1.85*h),d=Math.random()*2-1;o=o*.72+d*.28,a[l]=o*u*(r===0?1:.9)}const c=r===0?[[.011,.42],[.019,.28],[.031,.2],[.047,.14],[.073,.09]]:[[.013,.38],[.023,.26],[.037,.18],[.053,.12],[.081,.08]];for(const[l,h]of c){const u=Math.min(n-1,Math.floor(l*e));a[u]+=h}}return i}function Ci(s,t,e,n,i,r,a){const o=s.createGain();return o.gain.setValueAtTime(1e-4,e),o.gain.exponentialRampToValueAtTime(Math.max(2e-4,n),e+Math.max(.012,i)),o.gain.setValueAtTime(Math.max(2e-4,n),e+i+r),o.gain.exponentialRampToValueAtTime(1e-4,e+i+r+a),o.connect(t),o}class l0{constructor(t,e){this.ctx=t,this.state="menu",this.pending="menu",this.musicMuted=!1,this.ready=!1,this.bpm=72,this.targetBpm=72,this.step=0,this.nextTime=0,this.fade=1,this.fadeTarget=1,this.lookAhead=.18,this.voices=0,this.maxVoices=28,this.out=t.createGain(),this.out.gain.value=1e-4,this.dry=t.createGain(),this.dry.gain.value=.78,this.wet=t.createGain(),this.wet.gain.value=.46,this.hall=t.createConvolver(),this.hall.buffer=o0(t,2.45),this.eqLow=t.createBiquadFilter(),this.eqLow.type="lowshelf",this.eqLow.frequency.value=180,this.eqLow.gain.value=2.4,this.eqHigh=t.createBiquadFilter(),this.eqHigh.type="highshelf",this.eqHigh.frequency.value=4200,this.eqHigh.gain.value=1.1,this.comp=t.createDynamicsCompressor(),this.comp.threshold.value=-18,this.comp.knee.value=18,this.comp.ratio.value=2.4,this.comp.attack.value=.012,this.comp.release.value=.22,this.dry.connect(this.eqLow),this.wet.connect(this.hall),this.hall.connect(this.eqLow),this.eqLow.connect(this.eqHigh),this.eqHigh.connect(this.comp),this.comp.connect(this.out),this.out.connect(e),this.bed={cello:this._makeBed("cello"),violin:this._makeBed("violin"),pad:this._makeBed("pad")},this._applyBed("menu",!0),this.ready=!0}setMuted(t){this.musicMuted=!!t,this._syncOut()}setState(t){!t||t===this.state||(this.state=t,this.pending=t,this.step=0,this.nextTime=this.ctx?this.ctx.currentTime+.04:0,this.fade=.35,this.fadeTarget=1,this._applyBed(this.state,!1))}tick(){if(!this.ready||!this.ctx)return;const t=this.ctx.currentTime;if(this.bpm+=(this.targetBpm-this.bpm)*.08,this.fade+=(this.fadeTarget-this.fade)*.12,this._syncOut(),this._updateBeds(t),this.musicMuted)return;this.nextTime<t&&(this.nextTime=t+.03);const e=60/this.bpm/4;for(;this.nextTime<t+this.lookAhead;)this._scheduleStep(this.step,this.nextTime,e),this.nextTime+=e,this.step=(this.step+1)%64}_syncOut(){if(!this.ctx)return;const t=this.ctx.currentTime,e=this.musicMuted?1e-4:.22*Math.max(1e-4,this.fade);this.out.gain.setTargetAtTime(e,t,.08)}_makeBed(t){const e=this.ctx,n=e.createGain();n.gain.value=1e-4;const i=e.createBiquadFilter();i.type="lowpass",i.frequency.value=t==="cello"?520:t==="violin"?2400:1400,i.Q.value=t==="cello"?1.1:.7;const r=e.createGain();r.gain.value=1;const a=[],o=t==="pad"?3:4;for(let u=0;u<o;u++){const d=e.createOscillator();d.type=t==="pad"?"sine":u%2===0?"sawtooth":"triangle",d.frequency.value=110,d.detune.value=(u-(o-1)/2)*(t==="violin"?9:7);const f=e.createGain();f.gain.value=t==="pad"?.18:.12,d.connect(f),f.connect(r),d.start(),a.push(d)}const c=e.createOscillator();c.type="sine",c.frequency.value=t==="violin"?5.4:4.6;const l=e.createGain();l.gain.value=t==="pad"?2.2:5.5,c.connect(l);for(const u of a)l.connect(u.frequency);c.start(),r.connect(i),i.connect(n),n.connect(this.dry);const h=e.createGain();return h.gain.value=t==="pad"?.7:.42,n.connect(h),h.connect(this.wet),{oscs:a,gain:n,filter:i,lfo:c,lfoGain:l,notes:[50,57,62]}}_applyBed(t,e){const n=this.ctx.currentTime,i=e?.02:.55,r=(a,o,c,l,h)=>{a.notes=o,o.forEach((u,d)=>{a.oscs[d]&&a.oscs[d].frequency.setTargetAtTime(Ee(u),n,.12)}),a.gain.gain.setTargetAtTime(c,n,i),a.filter.frequency.setTargetAtTime(l,n,i),a.lfo.frequency.setTargetAtTime(h,n,.3)};t==="combat"?(this.targetBpm=136,r(this.bed.cello,[38,45,50],.11,680,6.2),r(this.bed.violin,[62,69,74],.07,2800,6.4),r(this.bed.pad,[50,57,65],.03,1200,3.2)):t==="cruise"?(this.targetBpm=84,r(this.bed.cello,[38,45,50],.1,540,4.8),r(this.bed.violin,[62,66,69],.09,2300,5.3),r(this.bed.pad,[50,57,62],.045,1100,3.4)):t==="docked"?(this.targetBpm=68,r(this.bed.cello,[41,48,53],.07,480,4.2),r(this.bed.violin,[65,68,72],.045,1900,4.8),r(this.bed.pad,[53,60,65],.07,980,2.8)):(this.targetBpm=72,r(this.bed.cello,[38,45,50],.08,500,4.4),r(this.bed.violin,[62,69,74],.06,2100,5),r(this.bed.pad,[50,57,65],.06,1050,3))}_updateBeds(t){const e=.92+Math.sin(t*.35)*.08;this.bed.violin.gain.gain.setTargetAtTime((this.state==="cruise"?.09:this.state==="combat"?.07:.05)*e*this.fade,t,.2)}_scheduleStep(t,e,n){const i=Math.floor(t/16),r=t%16;this.state==="combat"?this._combatStep(r,i,e,n):this.state==="cruise"?this._cruiseStep(r,i,e,n):this.state==="docked"?this._dockedStep(r,i,e,n):this._menuStep(t,r,i,e,n)}_menuStep(t,e,n,i,r){const a=[38,38,45,41,38,36,41,45];e%4===0&&this.cello(Ee(a[(n*4+e/4)%a.length]),i,r*3.6,.11,!1);const o=[[0,62,6],[8,69,6],[16,65,4],[22,64,3],[26,62,8],[36,57,4],[40,62,6],[48,69,4],[52,72,6],[60,69,4]];for(const[c,l,h]of o)c===t&&this.horn(Ee(l),i,r*h,.09);e===0&&n%2===0&&this.timpani(i,.1),e%2===0&&this.harp(Ee([74,77,81,77,74,69,72,77][(e/2+n)%8]),i,.07),e===0&&this.violin(Ee([69,72,74,77][n%4]),i,r*14,.05)}_cruiseStep(t,e,n,i){const r=[38,38,41,36,38,43,41,36];t%2===0&&this.cello(Ee(r[(e+Math.floor(t/8))%r.length]),n,i*1.8,.1,!1),t===0&&this.violin(Ee([69,72,74,72][e%4]),n,i*15,.055);const o=[62,0,69,0,65,64,62,0,57,0,62,65,69,0,72,69][t];o&&this.horn(Ee(o),n,i*(t%4===0?3.2:1.6),.085),t===0&&this.timpani(n,.08),t===8&&e%2===1&&this.timpani(n,.05),t%4===2&&this.harp(Ee(74+(e+t)%5),n,.045)}_combatStep(t,e,n,i){const r=[38,38,45,38,41,38,36,33,38,38,45,41,43,41,36,33];this.cello(Ee(r[t]),n,i*.82,.12,!0),(t===0||t===8)&&this.horn(Ee(t===0?62:65),n,i*1.4,.11),(t===4||t===12)&&this.horn(Ee(69),n,i*1.1,.1),t===0&&this.timpani(n,.14),(t===6||t===14)&&this.timpani(n,.08),t%2===1&&this.snare(n,.035+(t===15?.03:0)),t===0&&e%2===0&&this.cymbal(n,.05),t===0&&this.violin(Ee(74+e%3),n,i*7,.05),t===8&&this.violin(Ee(77-e%2),n,i*7,.048)}_dockedStep(t,e,n,i){t===0&&this.cello(Ee([41,41,36,43][e%4]),n,i*14,.08,!1),t===0&&this.violin(Ee([65,68,67,72][e%4]),n,i*15,.035);const r=[72,77,80,77,72,68,72,75];t%2===0&&this.harp(Ee(r[(t/2+e)%r.length]),n,.05),(t===4||t===12)&&this.celesta(Ee(84+e%3),n,.04),t===0&&e%4===0&&this.horn(Ee(60),n,i*10,.045)}_canVoice(){return this.voices>=this.maxVoices?!1:(this.voices+=1,!0)}_releaseVoice(t,e){const n=Math.max(.05,(e-this.ctx.currentTime)*1e3+40);setTimeout(()=>{this.voices=Math.max(0,this.voices-1);try{t.disconnect()}catch{}},n)}_route(t,e){if(t.connect(this.dry),e>0){const n=this.ctx.createGain();n.gain.value=e,t.connect(n),n.connect(this.wet)}}cello(t,e,n,i,r){if(!this._canVoice())return;const a=this.ctx,o=a.createGain(),c=a.createBiquadFilter();c.type="lowpass",c.frequency.setValueAtTime(r?900:480,e),c.Q.value=1.3;const l=a.createBiquadFilter();l.type="peaking",l.frequency.value=280,l.Q.value=1.4,l.gain.value=4;const h=r?.018:.09,u=Ci(a,o,e,i,h,Math.max(.02,n-h-.12),.12);for(let g=0;g<3;g++){const _=a.createOscillator();_.type=g===1?"triangle":"sawtooth",_.frequency.setValueAtTime(t,e),_.detune.value=(g-1)*8;const m=a.createGain();m.gain.value=g===1?.34:.22,_.connect(m),m.connect(c),_.start(e),_.stop(e+n+.16)}const d=a.createOscillator();d.frequency.value=r?6.1:4.8;const f=a.createGain();f.gain.value=r?2.4:4.2,d.connect(f),f.connect(c.frequency),d.start(e),d.stop(e+n+.16),c.connect(l),l.connect(u),this._route(o,.38),this._releaseVoice(o,e+n+.2)}violin(t,e,n,i){if(!this._canVoice())return;const r=this.ctx,a=r.createGain(),o=r.createBiquadFilter();o.type="lowpass",o.frequency.setValueAtTime(1800,e),o.frequency.linearRampToValueAtTime(2600,e+.25);const c=Ci(r,a,e,i,.2,Math.max(.05,n-.4),.22);for(let u=0;u<4;u++){const d=r.createOscillator();d.type="sawtooth",d.frequency.setValueAtTime(t,e),d.detune.value=(u-1.5)*10;const f=r.createGain();f.gain.value=.16,d.connect(f),f.connect(o),d.start(e),d.stop(e+n+.28)}const l=r.createOscillator();l.frequency.value=5.5;const h=r.createGain();h.gain.value=6,l.connect(h),h.connect(o.frequency),l.start(e),l.stop(e+n+.28),o.connect(c),this._route(a,.5),this._releaseVoice(a,e+n+.3)}horn(t,e,n,i){if(!this._canVoice())return;const r=this.ctx,a=r.createGain(),o=r.createBiquadFilter();o.type="lowpass",o.frequency.setValueAtTime(420,e),o.frequency.exponentialRampToValueAtTime(1750,e+.09),o.frequency.exponentialRampToValueAtTime(780,e+n),o.Q.value=.9;const c=Ci(r,a,e,i,.05,Math.max(.04,n-.16),.14),l=r.createOscillator();l.type="sawtooth",l.frequency.setValueAtTime(t,e);const h=r.createOscillator();h.type="square",h.frequency.setValueAtTime(t,e),h.detune.value=6;const u=r.createGain();u.gain.value=.28;const d=r.createGain();d.gain.value=.08,l.connect(u),h.connect(d),u.connect(o),d.connect(o),o.connect(c),l.start(e),h.start(e),l.stop(e+n+.18),h.stop(e+n+.18),this._route(a,.44),this._releaseVoice(a,e+n+.22)}timpani(t,e){if(!this._canVoice())return;const n=this.ctx,i=n.createGain(),r=n.createOscillator();r.type="sine",r.frequency.setValueAtTime(92,t),r.frequency.exponentialRampToValueAtTime(46,t+.28);const a=Ci(n,i,t,e,.008,.04,.55);r.connect(a);const o=n.createBufferSource(),c=Math.floor(n.sampleRate*.12),l=n.createBuffer(1,c,n.sampleRate),h=l.getChannelData(0);for(let f=0;f<c;f++)h[f]=(Math.random()*2-1)*(1-f/c);o.buffer=l;const u=n.createGain();u.gain.setValueAtTime(e*.35,t),u.gain.exponentialRampToValueAtTime(1e-4,t+.12);const d=n.createBiquadFilter();d.type="lowpass",d.frequency.value=280,o.connect(d),d.connect(u),u.connect(i),r.start(t),o.start(t),r.stop(t+.7),o.stop(t+.14),this._route(i,.72),this._releaseVoice(i,t+.75)}snare(t,e){if(!this._canVoice())return;const n=this.ctx,i=n.createGain(),r=n.createBufferSource(),a=Math.floor(n.sampleRate*.1),o=n.createBuffer(1,a,n.sampleRate),c=o.getChannelData(0);for(let u=0;u<a;u++)c[u]=(Math.random()*2-1)*(1-u/a)**1.4;r.buffer=o;const l=n.createBiquadFilter();l.type="bandpass",l.frequency.value=1800,l.Q.value=.7;const h=n.createGain();h.gain.setValueAtTime(e,t),h.gain.exponentialRampToValueAtTime(1e-4,t+.1),r.connect(l),l.connect(h),h.connect(i),r.start(t),r.stop(t+.11),this._route(i,.4),this._releaseVoice(i,t+.16)}cymbal(t,e){if(!this._canVoice())return;const n=this.ctx,i=n.createGain(),r=n.createBufferSource(),a=Math.floor(n.sampleRate*.7),o=n.createBuffer(1,a,n.sampleRate),c=o.getChannelData(0);for(let u=0;u<a;u++)c[u]=(Math.random()*2-1)*(1-u/a)**.7;r.buffer=o;const l=n.createBiquadFilter();l.type="highpass",l.frequency.value=4200;const h=n.createGain();h.gain.setValueAtTime(1e-4,t),h.gain.exponentialRampToValueAtTime(e,t+.04),h.gain.exponentialRampToValueAtTime(1e-4,t+.68),r.connect(l),l.connect(h),h.connect(i),r.start(t),r.stop(t+.72),this._route(i,.8),this._releaseVoice(i,t+.78)}harp(t,e,n){if(!this._canVoice())return;const i=this.ctx,r=i.createGain(),a=i.createOscillator();a.type="triangle",a.frequency.setValueAtTime(t,e);const o=i.createOscillator();o.type="sine",o.frequency.setValueAtTime(t*2,e);const c=Ci(i,r,e,n,.006,.02,.42),l=i.createGain();l.gain.value=.18,a.connect(c),o.connect(l),l.connect(c),a.start(e),o.start(e),a.stop(e+.5),o.stop(e+.5),this._route(r,.55),this._releaseVoice(r,e+.55)}celesta(t,e,n){if(!this._canVoice())return;const i=this.ctx,r=i.createGain(),a=i.createOscillator();a.type="sine",a.frequency.setValueAtTime(t,e);const o=i.createOscillator();o.type="sine",o.frequency.setValueAtTime(t*3.01,e);const c=Ci(i,r,e,n,.004,.03,.5),l=i.createGain();l.gain.value=.22,a.connect(c),o.connect(l),l.connect(c),a.start(e),o.start(e),a.stop(e+.58),o.stop(e+.58),this._route(r,.62),this._releaseVoice(r,e+.62)}}const _c="lunar-drop-2088-audio",vc="lunar-drop-2088-mute",ir=["all","sfx","muted"];function c0(){const s=localStorage.getItem(_c);return ir.includes(s)?s:localStorage.getItem(vc)==="1"?"muted":"all"}class h0{constructor(){this.ctx=null,this.master=null,this.mode=c0(),this.muted=this.mode==="muted",this.engineGain=null,this.hissGain=null,this.musicGain=null,this.score=null}get musicOn(){return this.mode==="all"}label(){return this.mode==="sfx"?"SFX":this.mode==="muted"?"MUTED":"AUDIO"}toastText(){return this.mode==="sfx"?"AUDIO: SFX ONLY":this.mode==="muted"?"AUDIO: MUTED":"AUDIO: MUSIC + SFX"}ensure(){if(this.ctx){this.ctx.state==="suspended"&&this.ctx.resume(),this._syncGains();return}const t=window.AudioContext||window.webkitAudioContext;if(!t)return;const e=new t;this.ctx=e;const n=e.createGain();n.gain.value=this.muted?0:.9,n.connect(e.destination),this.master=n;const i=e.sampleRate*2,r=e.createBuffer(1,i,e.sampleRate),a=r.getChannelData(0);let o=0;for(let f=0;f<i;f++){const g=Math.random()*2-1;o=(o+.02*g)/1.02,a[f]=o*3.2}const c=e.createBufferSource();c.buffer=r,c.loop=!0;const l=e.createBiquadFilter();l.type="lowpass",l.frequency.value=220,this.engineGain=e.createGain(),this.engineGain.gain.value=0,c.connect(l),l.connect(this.engineGain),this.engineGain.connect(n);const h=e.createBufferSource();h.buffer=r,h.loop=!0;const u=e.createBiquadFilter();u.type="bandpass",u.frequency.value=1400,u.Q.value=.6,this.hissGain=e.createGain(),this.hissGain.gain.value=0,h.connect(u),u.connect(this.hissGain),this.hissGain.connect(n);const d=e.createOscillator();d.type="sine",d.frequency.value=42,this.subGain=e.createGain(),this.subGain.gain.value=0,d.connect(this.subGain),this.subGain.connect(n),this.musicGain=e.createGain(),this.musicGain.gain.value=this.musicOn?1:1e-4,this.musicGain.connect(n);try{this.score=new l0(e,this.musicGain),this.score.setMuted(!this.musicOn)}catch(f){console.warn("Orchestral score failed to start",f),this.score=null}c.start(),h.start(),d.start(),e.state==="suspended"&&e.resume()}unlock(){if(this.ensure(),this.ctx&&this.ctx.state==="suspended"){const t=this.ctx.resume();t&&typeof t.catch=="function"&&t.catch(()=>{})}}cycle(){this.unlock();const t=ir.indexOf(this.mode);return this.mode=ir[(t+1)%ir.length],this.muted=this.mode==="muted",localStorage.setItem(_c,this.mode),localStorage.setItem(vc,this.muted?"1":"0"),this._syncGains(),this.muted||this.unlock(),this.mode}toggle(){return this.cycle()==="muted"}_syncGains(){if(!this.ctx)return;const t=this.ctx.currentTime;this.master&&this.master.gain.setTargetAtTime(this.muted?0:.9,t,.04),this.musicGain&&this.musicGain.gain.setTargetAtTime(this.musicOn&&!this.muted?1:1e-4,t,.08),this.score&&this.score.setMuted(!this.musicOn||this.muted)}setMusicState(t){this.score&&this.score.setState(t)}engine(t,e){if(!this.ctx||!this.engineGain)return;const n=this.ctx.currentTime;this.engineGain.gain.setTargetAtTime(Math.max(0,t)*.24,n,.08),this.subGain.gain.setTargetAtTime(Math.max(0,t)*.12,n,.08),this.hissGain.gain.setTargetAtTime(Math.min(.05,e*4e-4),n,.1)}tick(){this.ctx&&this.score&&this.score.tick()}tone(t,e,n,i,r){if(!this.ctx||this.muted)return;const a=this.ctx.currentTime,o=this.ctx.createOscillator();o.type=n,o.frequency.setValueAtTime(t,a);const c=this.ctx.createBiquadFilter();c.type="lowpass",c.frequency.setValueAtTime(r,a);const l=this.ctx.createGain();l.gain.setValueAtTime(1e-4,a),l.gain.exponentialRampToValueAtTime(Math.max(2e-4,i),a+.02),l.gain.exponentialRampToValueAtTime(1e-4,a+e),o.connect(c),c.connect(l),l.connect(this.master),o.start(a),o.stop(a+e+.03)}blip(t,e,n){this.tone(t,e,"triangle",n,2400)}plasma(){if(!this.ctx||this.muted)return;const t=this.ctx.currentTime,e=this.ctx.createOscillator();e.type="sawtooth",e.frequency.setValueAtTime(520,t),e.frequency.exponentialRampToValueAtTime(90,t+.12);const n=this.ctx.createBufferSource(),i=Math.floor(this.ctx.sampleRate*.12),r=this.ctx.createBuffer(1,i,this.ctx.sampleRate),a=r.getChannelData(0);for(let l=0;l<i;l++)a[l]=(Math.random()*2-1)*(1-l/i);n.buffer=r;const o=this.ctx.createGain();o.gain.setValueAtTime(.12,t),o.gain.exponentialRampToValueAtTime(1e-4,t+.14);const c=this.ctx.createBiquadFilter();c.type="highpass",c.frequency.value=200,e.connect(o),n.connect(c),c.connect(o),o.connect(this.master),e.start(t),n.start(t),e.stop(t+.15),n.stop(t+.15)}missile(){if(!this.ctx||this.muted)return;const t=this.ctx.currentTime,e=this.ctx.createOscillator();e.type="sawtooth",e.frequency.setValueAtTime(140,t),e.frequency.exponentialRampToValueAtTime(640,t+.28);const n=this.ctx.createGain();n.gain.setValueAtTime(1e-4,t),n.gain.exponentialRampToValueAtTime(.08,t+.04),n.gain.exponentialRampToValueAtTime(1e-4,t+.4);const i=this.ctx.createBiquadFilter();i.type="lowpass",i.frequency.setValueAtTime(400,t),i.frequency.linearRampToValueAtTime(1800,t+.28),e.connect(i),i.connect(n),n.connect(this.master),e.start(t),e.stop(t+.42)}lock(){this.blip(1320,.07,.04),setTimeout(()=>this.blip(1760,.09,.045),70)}distress(){this.tone(880,.16,"sine",.05,2e3),setTimeout(()=>this.tone(660,.22,"sine",.05,2e3),170)}touchdown(){if(!this.ctx||this.muted)return;const t=this.ctx.currentTime,e=this.ctx.createOscillator();e.type="sine",e.frequency.setValueAtTime(92,t),e.frequency.exponentialRampToValueAtTime(38,t+.28);const n=this.ctx.createGain();n.gain.setValueAtTime(.2,t),n.gain.exponentialRampToValueAtTime(1e-4,t+.36),e.connect(n),n.connect(this.master),e.start(t),e.stop(t+.38),this.tone(140,.08,"triangle",.03,400)}explosion(){if(!this.ctx||this.muted)return;const t=this.ctx.currentTime,e=Math.floor(this.ctx.sampleRate*.45),n=this.ctx.createBuffer(1,e,this.ctx.sampleRate),i=n.getChannelData(0);for(let c=0;c<e;c++)i[c]=(Math.random()*2-1)*(1-c/e)**.6;const r=this.ctx.createBufferSource();r.buffer=n;const a=this.ctx.createBiquadFilter();a.type="lowpass",a.frequency.setValueAtTime(1400,t),a.frequency.exponentialRampToValueAtTime(120,t+.4);const o=this.ctx.createGain();o.gain.setValueAtTime(.32,t),o.gain.exponentialRampToValueAtTime(1e-4,t+.45),r.connect(a),a.connect(o),o.connect(this.master),r.start(t),r.stop(t+.46)}ui(){this.blip(520,.05,.03)}success(){this.tone(523,.1,"triangle",.05,2200),setTimeout(()=>this.tone(784,.16,"triangle",.05,2200),90)}salvage(){this.tone(360,.12,"sine",.04,1600),setTimeout(()=>this.tone(540,.14,"sine",.04,1800),100)}hit(){this.tone(180,.1,"triangle",.04,600)}}const Xi=4e3,ls=300,u0=Xi/2,$s=1480,d0=4,f0=2088,qe=256,Cn=new P(.846,.31,.433).normalize(),ii=new P(-4600,1680,-5600),$r=1780,xc="lunar-drop-2088-diff",En={easy:{id:"easy",name:"EASY",blurb:"Flight assist, hover on stick release, extra wrecks, generous combat lock",wreckCount:22,autoLevel:9.4,linDampIdle:4.6,linDampMove:.72,vertDamp:2.4,lookSens:.00155,yawRate:1.15,pitchRate:.82,alwaysHover:!0,cushion:28,cushionAlt:14,padAssist:1,padRadius:46,aimAssist:1,lockDot:.42,lockRange:320,enemyDamage:.52,enemyFire:1.35,hardLand:42},standard:{id:"standard",name:"STANDARD",blurb:"Assisted flight with lighter damping and a full combat picture",wreckCount:14,autoLevel:5.2,linDampIdle:2.1,linDampMove:.48,vertDamp:1.1,lookSens:.00205,yawRate:1.28,pitchRate:.92,alwaysHover:!0,cushion:16,cushionAlt:10,padAssist:.62,padRadius:32,aimAssist:.62,lockDot:.62,lockRange:270,enemyDamage:.82,enemyFire:1.08,hardLand:32},veteran:{id:"veteran",name:"VETERAN",blurb:"Manual trim, thinner salvage field, sharper hostile fire",wreckCount:10,autoLevel:2.4,linDampIdle:.55,linDampMove:.32,vertDamp:.22,lookSens:.00235,yawRate:1.38,pitchRate:1.02,alwaysHover:!1,cushion:6,cushionAlt:6,padAssist:.22,padRadius:22,aimAssist:.28,lockDot:.78,lockRange:240,enemyDamage:1,enemyFire:.92,hardLand:24}};function p0(){try{const s=localStorage.getItem(xc);if(s&&En[s])return s}catch{}return"easy"}function m0(s){try{localStorage.setItem(xc,En[s]?s:"easy")}catch{}}const Mc=[{key:"o2",name:"O2",unit:"TANK",blurb:"Pressurized breathing stock for dome life support."},{key:"water",name:"WATER",unit:"DRUM",blurb:"Bulk colony life-support trade commodity. Ice melt, hydroponics, drinking stores."},{key:"he3",name:"HE-3",unit:"CELL",blurb:"Fusion fuel cells. Salvaged cells also top off ship power when recovered."},{key:"ice",name:"ICE",unit:"CRYSTAL",blurb:"Rare exotic crystalline mission/power cores pulled from surface wrecks. Not water."},{key:"meds",name:"MED-POD",unit:"CASE",blurb:"Trauma kits. A recovered pod auto-patches hull plating."},{key:"titanium",name:"TITANIUM",unit:"ALLOY",blurb:"Structural alloy stripped from crashed hulls. High trade value at mines and ports."},{key:"shield",name:"SHIELD",unit:"CORE",blurb:"Barrier cores. Recovering one recharges the dropship shield."},{key:"relic",name:"RELIC",unit:"TECH",blurb:"Pre-collapse avionics and survey tech. Rare, valuable, sold intact."}],ds=Mc.map(s=>s.key),g0={o2:24,water:38,he3:96,ice:160,meds:72,titanium:88,shield:124,relic:210},_0={o2:34,water:54,he3:128,ice:220,meds:98,titanium:118,shield:168,relic:280},yc=[260,440,700,1040,1480],v0=[{key:"thrusters",name:"THRUSTERS",blurb:"Engine thrust, boost, and hover authority"},{key:"armor",name:"ARMOR",blurb:"Hull plating and hard-landing tolerance"},{key:"shields",name:"SHIELDS",blurb:"Barrier capacity and recharge rate"},{key:"weapons",name:"WEAPONS",blurb:"Pulse rate, plasma yield, missile tubes, EMP reach"},{key:"cargo",name:"CARGO BAY",blurb:"Pressurized hold volume"},{key:"tractor",name:"TRACTOR",blurb:"Salvage beam reach and couple speed"}],si=[{id:1,key:"pulse",name:"PULSE",blurb:"Rapid autocannon · unlimited",interval:.09,heat:.028,damage:5.4,speed:280,life:1.15,radius:3.4,color:[1.4,2.2,2.6]},{id:2,key:"plasma",name:"PLASMA",blurb:"Twin heavy bolts · burst damage",interval:.22,heat:.11,damage:16,speed:210,life:1.45,radius:2.6,color:[.45,2.4,3.2]},{id:3,key:"missile",name:"MISSILE",blurb:"Homing micro-missiles",interval:.48,heat:0,damage:38,speed:52,life:4.4,radius:4.2,color:[2.2,1.1,.35]},{id:4,key:"emp",name:"EMP PULSE",blurb:"Radial shockwave · stun & clear fire",interval:2.4,heat:.18,damage:22,speed:0,life:.55,radius:38,color:[.7,1.6,2.8]}],wl=[{key:"hauler",name:"HAULER",loot:{titanium:3,he3:1,ice:1}},{key:"satellite",name:"SAT",loot:{relic:1,titanium:1,ice:1}},{key:"rover",name:"ROVER",loot:{titanium:2,meds:1,he3:1}},{key:"pod",name:"POD",loot:{meds:2,water:2,o2:1}},{key:"crystal",name:"CRYSTAL",loot:{ice:4,relic:1}}];function bl(){const s={};for(const t of ds)s[t]=0;return s}function x0(s){let t=0;for(const e of ds)t+=s[e]||0;return t}function co(s){let t=s>>>0;return function(){t|=0,t=t+1831565813|0;let n=Math.imul(t^t>>>15,1|t);return n=n+Math.imul(n^n>>>7,61|n)^n,((n^n>>>14)>>>0)/4294967296}}function Ge(s,t){let e=Math.imul(s|0,374761393)+Math.imul(t|0,668265263);return e=(e^e>>>13)>>>0,e=Math.imul(e,1274126177),((e^e>>>16)>>>0)/4294967296}function Sc(s,t){const e=Math.floor(s),n=Math.floor(t),i=s-e,r=t-n,a=i*i*(3-2*i),o=r*r*(3-2*r),c=Ge(e,n),l=Ge(e+1,n),h=Ge(e,n+1),u=Ge(e+1,n+1);return c+(l-c)*a+(h-c)*o+(c-l-h+u)*a*o}function M0(s,t,e=5){let n=0,i=.5,r=1,a=0;for(let o=0;o<e;o++)n+=i*Sc(s*r,t*r),a+=i,r*=2,i*=.5;return n/a}function y0(s,t){let e=0,n=.5,i=1,r=0;for(let a=0;a<4;a++){const o=1-Math.abs(Sc(s*i,t*i)*2-1);e+=n*o*o,r+=n,i*=2.03,n*=.5}return e/r}function Ni(s,t,e){const n=Math.max(0,Math.min(1,(e-s)/(t-s||1)));return n*n*(3-2*n)}function Dt(s,t,e){return Math.max(t,Math.min(e,s))}function ln(s,t,e){return s+(t-s)*e}function S0(){const s=new Ye,t=new Zt({color:4862e3,metalness:.72,roughness:.34,emissive:3805200,emissiveIntensity:.55}),e=new Zt({color:1316894,metalness:.6,roughness:.45}),n=new nt(new ur(.95,1),t);n.castShadow=!0;const i=new nt(new oe(.55,12,10),e);i.scale.set(1.1,.55,1.2),i.position.y=-.35;const r=new nt(new oe(.26,12,12),new kt({color:new Q(2.6,.22,.16),toneMapped:!1}));r.position.set(0,.08,-.72);const a=new nt(new pn(.3,.04,8,16),new Zt({color:9056304,metalness:.5,roughness:.4,emissive:6688784,emissiveIntensity:.8}));a.position.copy(r.position);const o=new nt(new pn(1.62,.07,8,24),new Zt({color:9081758,metalness:.82,roughness:.28}));o.rotation.x=Math.PI/2;const c=new nt(new ut(2.8,.04,.16),new Zt({color:6976384,metalness:.7,roughness:.35}));c.position.y=.55;const l=c.clone();l.rotation.y=Math.PI/2;const h=new nt(new ut(.12,.12,.7),e);h.position.set(-.55,-.15,-.7);const u=h.clone();u.position.x=.55;const d=new nt(new oe(.16,8,8),new kt({color:new Q(1.4,.28,.12),toneMapped:!1}));d.position.y=-.72;const f=new nt(new ut(.08,.55,.7),t);f.position.set(0,.55,.55),s.add(n,i,r,a,o,c,l,h,u,d,f);const g=new nt(new oe(1.85,12,10),new kt({color:new Q(1.6,.18,.12),transparent:!0,opacity:.28,blending:Ne,depthWrite:!1,toneMapped:!1}));s.add(g);const _=new nt(new oe(.28,8,8),new kt({color:new Q(2.4,.25,.15),toneMapped:!1}));return _.position.y=1.7,s.add(_),s.scale.setScalar(1.7),s.userData.ring=o,s.userData.rotorA=c,s.userData.rotorB=l,s.userData.eye=r,s.userData.halo=g,s}function E0(){const s=new Ye,t=new Zt({color:6963254,metalness:.66,roughness:.4,emissive:2756620,emissiveIntensity:.4}),e=new Zt({color:2761248,metalness:.55,roughness:.46}),n=new nt(new ut(3.1,.62,4.4),t);n.castShadow=!0;const i=new nt(new ut(1.1,.38,3.2),e);i.position.y=.42;const r=new nt(new Gn(.55,1.5,6),e);r.rotation.x=-Math.PI/2,r.position.set(0,-.04,-2.85);const a=new nt(new ut(5.6,.07,1.35),e);a.position.set(0,0,.35);const o=new nt(new ae(.28,.32,1.6,10),t);o.rotation.x=Math.PI/2,o.position.set(-1.7,-.12,.6);const c=o.clone();c.position.x=1.7;const l=new nt(new oe(.16,8,8),new kt({color:new Q(2.4,1.15,.28),toneMapped:!1}));l.position.set(0,.18,-2.95);const h=new nt(new oe(.12,8,8),new kt({color:new Q(2.2,.3,.2),toneMapped:!1}));return h.position.set(0,.28,-1.6),s.add(n,i,r,a,o,c,l,h),s.scale.setScalar(1.18),s}class w0{constructor(t,e){this.scene=t,this.enemies=[],this.bolts=[],this.missiles=[],this.hostile=[],this.aimAssist=1,this.lockDot=.42,this.lockRange=320,this.enemyDamage=.52,this.enemyFire=1.35,this.combatMode=!1,this._tmp=new P,this._tmp2=new P,this._fwd=new P,this._aim=new P;const n=co(90210);[[220,180],[-260,420],[640,-120],[-480,-360],[300,-560],[-900,420],[860,480],[140,640],[-700,40],[520,760],[-200,-900],[980,120],[-1040,-220],[40,980]].forEach((u,d)=>{const f=d%3===2?"raider":"drone",g=f==="drone"?S0():E0();t.add(g),this.enemies.push({id:f==="drone"?`DRN-${11+d}`:`RDR-${2+d}`,kind:f,mesh:g,x:u[0],z:u[1],y:0,vx:0,vz:0,yaw:n()*Math.PI*2,hp:f==="drone"?64:150,maxHp:f==="drone"?64:150,alive:!0,radius:f==="drone"?3.4:4.2,cooldown:1+n()*2,respawn:0,stun:0,phase:n()*10,home:u.slice(),patrol:u.slice(),orbit:f==="drone"?22:30,aggro:f==="drone"?230:280})});const r=new ut(.14,.14,1.7);this.boltGeo=r;const a=u=>{const d=new nt(r,new kt({color:u,toneMapped:!1}));return d.visible=!1,d.frustumCulled=!1,t.add(d),{mesh:d,alive:!1,life:0,damage:0,vx:0,vy:0,vz:0,x:0,y:0,z:0,hostile:!1,radius:2.2,kind:"pulse"}};for(let u=0;u<56;u++)this.bolts.push(a(new Q(.7,2.4,3.2)));for(let u=0;u<24;u++)this.hostile.push(a(new Q(2.6,.35,.2)));const o=new Ye,c=new nt(new ae(.12,.14,1.3,8),new Zt({color:13686494,metalness:.7,roughness:.35}));c.rotation.x=Math.PI/2;const l=new nt(new Gn(.14,.4,8),new Zt({color:16757338,metalness:.4,roughness:.4}));l.rotation.x=-Math.PI/2,l.position.z=-.8;const h=new nt(new Gn(.16,.7,8,1,!0),new kt({color:new Q(1.6,.7,.25),transparent:!0,opacity:.9,blending:Ne,depthWrite:!1,side:Ue,toneMapped:!1}));h.geometry.translate(0,.35,0),h.rotation.x=Math.PI/2,h.position.z=.7,o.add(c,l,h),this.missileProto=o;for(let u=0;u<12;u++){const d=o.clone(!0);d.visible=!1,t.add(d),this.missiles.push({mesh:d,alive:!1,life:0,x:0,y:0,z:0,vx:0,vy:0,vz:0,speed:40,target:null,damage:40})}this.empFlash=new nt(new oe(1,20,14),new kt({color:new Q(.55,1.6,2.6),transparent:!0,opacity:0,blending:Ne,depthWrite:!1,side:Pe,toneMapped:!1})),this.empFlash.visible=!1,t.add(this.empFlash),this.empT=0}applyDifficulty(t,e){this.aimAssist=t.aimAssist,this.lockDot=e?Math.min(t.lockDot,.28):t.lockDot,this.lockRange=e?t.lockRange+40:t.lockRange,this.enemyDamage=t.enemyDamage,this.enemyFire=t.enemyFire,this.combatMode=e}_alloc(t){for(let e=0;e<t.length;e++)if(!t[e].alive)return t[e];return null}_aimDir(t,e,n){if(this._fwd.set(0,0,-1).applyQuaternion(t.group.quaternion),this._aim.copy(this._fwd),!e||!e.alive||n<=0)return this._aim;this._tmp.set(e.x-t.group.position.x,e.y-t.group.position.y,e.z-t.group.position.z);const a=(this._tmp.length()||1)/240;this._tmp.x+=(e.vx||0)*a,this._tmp.z+=(e.vz||0)*a,this._tmp.normalize();const o=this.combatMode?Math.min(1,n+.28):n;return this._aim.lerp(this._tmp,o*(this.combatMode?.94:.82)).normalize(),this._aim}firePulse(t,e,n){const i=si[0],r=this._aimDir(t,n,this.aimAssist),a=this._alloc(this.bolts);a&&(t.muzzle(Math.random()>.5?1:0,this._tmp),a.alive=!0,a.life=i.life,a.damage=e,a.radius=i.radius+(this.combatMode?.8:0),a.kind="pulse",a.x=this._tmp.x,a.y=this._tmp.y,a.z=this._tmp.z,a.vx=r.x*i.speed+t.velocity.x,a.vy=r.y*i.speed+t.velocity.y,a.vz=r.z*i.speed+t.velocity.z,a.mesh.material.color.setRGB(i.color[0],i.color[1],i.color[2]),a.mesh.scale.set(.7,.7,.85),a.mesh.visible=!0,a.mesh.position.set(a.x,a.y,a.z))}firePlasma(t,e,n){const i=si[1],r=this._aimDir(t,n,this.aimAssist*.85);for(let a=0;a<2;a++){const o=this._alloc(this.bolts);if(!o)return;t.muzzle(a,this._tmp),o.alive=!0,o.life=i.life,o.damage=e,o.radius=i.radius+(this.combatMode?.5:0),o.kind="plasma",o.x=this._tmp.x,o.y=this._tmp.y,o.z=this._tmp.z,o.vx=r.x*i.speed+t.velocity.x,o.vy=r.y*i.speed+t.velocity.y,o.vz=r.z*i.speed+t.velocity.z,o.mesh.material.color.setRGB(i.color[0],i.color[1],i.color[2]),o.mesh.scale.set(1.35,1.35,1.25),o.mesh.visible=!0,o.mesh.position.set(o.x,o.y,o.z)}}fireMissile(t,e,n){const i=this._alloc(this.missiles);return i?(this._tmp.copy(t.missileLocal).applyQuaternion(t.group.quaternion).add(t.group.position),this._fwd.set(0,0,-1).applyQuaternion(t.group.quaternion),i.alive=!0,i.life=4.6,i.damage=n,i.target=e&&e.alive?e:this.nearestHostile(t,280),i.x=this._tmp.x,i.y=this._tmp.y,i.z=this._tmp.z,i.speed=52,i.vx=this._fwd.x*52+t.velocity.x,i.vy=this._fwd.y*52+t.velocity.y,i.vz=this._fwd.z*52+t.velocity.z,i.mesh.visible=!0,i.mesh.position.set(i.x,i.y,i.z),!0):!1}fireEmp(t,e,n){const i=t.group.position,r=[];for(const a of this.enemies){if(!a.alive)continue;const o=Math.hypot(a.x-i.x,a.y-i.y,a.z-i.z);if(o>n)continue;const c=1-o/n;a.hp-=e*(.45+c*.7),a.stun=2.4+c*1.4,r.push(a)}for(const a of this.hostile){if(!a.alive)continue;Math.hypot(a.x-i.x,a.y-i.y,a.z-i.z)<n*1.05&&(a.alive=!1,a.mesh.visible=!1)}return this.empFlash.visible=!0,this.empFlash.position.copy(i),this.empFlash.scale.setScalar(2),this.empFlash.material.opacity=.28,this.empT=.38,this._empRadius=n,r}fireHostile(t,e){const n=this._alloc(this.hostile);if(!n)return;n.alive=!0,n.life=2.4,n.damage=(t.kind==="drone"?8:13)*this.enemyDamage,n.radius=2.4,n.x=t.x,n.y=t.y,n.z=t.z,this._tmp.set(e.x-t.x,e.y-t.y,e.z-t.z);const i=this._tmp.length()||1,r=t.kind==="drone"?78:64;n.vx=this._tmp.x/i*r,n.vy=this._tmp.y/i*r,n.vz=this._tmp.z/i*r,n.mesh.visible=!0,n.mesh.scale.set(1,1,1)}nearestHostile(t,e=420){let n=null,i=e;for(const r of this.enemies){if(!r.alive)continue;const a=Math.hypot(r.x-t.group.position.x,r.y-t.group.position.y,r.z-t.group.position.z);a<i&&(i=a,n=r)}return n}update(t,e,n,i,r,a){const o=performance.now()*.001;if(this.empT>0){this.empT-=t;const l=1-Math.max(0,this.empT)/.45;this.empFlash.scale.setScalar(2+l*(this._empRadius||36)),this.empFlash.material.opacity=Math.max(0,this.empT/.45)*.5,this.empT<=0&&(this.empFlash.visible=!1)}if(a)for(const l of this.enemies){if(!l.alive){if(l.respawn-=t,l.respawn<=0){l.alive=!0,l.hp=l.maxHp,l.stun=0;const R=Math.random()*Math.PI*2,b=250+Math.random()*900;l.x=Math.cos(R)*b,l.z=Math.sin(R)*b,l.patrol[0]=l.x,l.patrol[1]=l.z,l.mesh.visible=!0}continue}if(l.stun>0){l.stun-=t,l.vx=0,l.vz=0,l.mesh.position.set(l.x,l.y,l.z),l.mesh.rotation.z=Math.sin(o*18)*.25;continue}l.mesh.rotation.z*=.9;const h=e.group.position.x-l.x,u=e.group.position.z-l.z,d=Math.hypot(h,u);let f,g;if(d<l.aggro&&!e.dead){const R=Math.atan2(h,u)+o*(l.kind==="drone"?.7:.35)+l.phase,b=d<l.orbit+8?l.orbit:d*.65;f=e.group.position.x-Math.sin(R)*b,g=e.group.position.z-Math.cos(R)*b,l.cooldown-=t,l.cooldown<=0&&d<l.aggro*.85&&(l.cooldown=(l.kind==="drone"?1.35:1.8)*this.enemyFire,this.fireHostile(l,e.group.position))}else f=l.patrol[0]+Math.sin(o*.25+l.phase)*40,g=l.patrol[1]+Math.cos(o*.22+l.phase)*40;const _=f-l.x,m=g-l.z,p=Math.hypot(_,m)||1,E=l.kind==="drone"?26:18;l.vx=_/p*E,l.vz=m/p*E,l.x+=l.vx*t,l.z+=l.vz*t,l.yaw=Math.atan2(_,m);const w=n.heightAt(l.x,l.z),M=l.kind==="drone"?24+Math.sin(o*1.5+l.phase)*2.4:12+Math.sin(o*.8+l.phase)*1.1;if(l.y=w+M,l.mesh.position.set(l.x,l.y,l.z),l.mesh.rotation.y=l.yaw,l.mesh.userData.ring&&(l.mesh.userData.ring.rotation.z+=t*2.4),l.mesh.userData.rotorA&&(l.mesh.userData.rotorA.rotation.y+=t*14,l.mesh.userData.rotorB.rotation.y+=t*14),l.mesh.userData.eye){const R=1.8+Math.sin(o*8+l.phase)*.7;l.mesh.userData.eye.material.color.setRGB(R,.18,.12)}}else for(const l of this.enemies)l.alive&&(l.mesh.position.set(l.x,l.y,l.z),l.mesh.userData.ring&&(l.mesh.userData.ring.rotation.z+=t));const c=[this.bolts,this.hostile];for(const l of c)for(const h of l)if(h.alive){if(h.life-=t,h.x+=h.vx*t,h.y+=h.vy*t,h.z+=h.vz*t,h.life<=0||h.y<n.heightAt(h.x,h.z)+.3){h.alive=!1,h.mesh.visible=!1;continue}if(h.mesh.position.set(h.x,h.y,h.z),h.mesh.lookAt(h.x+h.vx,h.y+h.vy,h.z+h.vz),l===this.bolts)for(const u of this.enemies){if(!u.alive)continue;const d=(h.radius||2.2)+u.radius*.35;if((u.x-h.x)**2+(u.y-h.y)**2+(u.z-h.z)**2<d*d){u.hp-=h.damage,h.alive=!1,h.mesh.visible=!1,u.hp<=0?(u.alive=!1,u.mesh.visible=!1,u.respawn=36,i(u)):i(null,u);break}}else e.dead||(e.group.position.x-h.x)**2+(e.group.position.y-h.y)**2+(e.group.position.z-h.z)**2<3.1*3.1&&(h.alive=!1,h.mesh.visible=!1,r(h.damage,h))}for(const l of this.missiles){if(!l.alive)continue;if(l.life-=t,l.speed=Math.min(128,l.speed+54*t),(!l.target||!l.target.alive)&&this.combatMode&&(l.target=this.nearestHostile(e,300)),l.target&&l.target.alive){this._tmp.set(l.target.x-l.x,l.target.y-l.y,l.target.z-l.z);const u=this._tmp.length()||1;this._tmp.multiplyScalar(1/u);const d=l.vx,f=l.vy,g=l.vz,_=Math.hypot(d,f,g)||1,m=d/_,p=f/_,E=g/_,w=Dt((this.combatMode?3.6:2.8)*t,0,1),M=m+(this._tmp.x-m)*w,R=p+(this._tmp.y-p)*w,b=E+(this._tmp.z-E)*w,A=Math.hypot(M,R,b)||1;l.vx=M/A*l.speed,l.vy=R/A*l.speed,l.vz=b/A*l.speed}l.x+=l.vx*t,l.y+=l.vy*t,l.z+=l.vz*t,l.mesh.position.set(l.x,l.y,l.z),l.mesh.lookAt(l.x+l.vx,l.y+l.vy,l.z+l.vz);let h=l.life<=0||l.y<n.heightAt(l.x,l.z);!h&&l.target&&l.target.alive&&(l.target.x-l.x)**2+(l.target.y-l.y)**2+(l.target.z-l.z)**2<16&&(l.target.hp-=l.damage,h=!0,l.target.hp<=0&&(l.target.alive=!1,l.target.mesh.visible=!1,l.target.respawn=36,i(l.target))),h&&(l.alive=!1,l.mesh.visible=!1,l._explode=!0)}}consumeExplosions(){const t=[];for(const e of this.missiles)e._explode&&(t.push({x:e.x,y:e.y,z:e.z,scale:1.15}),e._explode=!1);return t}bestLock(t,e,n=null){const i=this.lockRange+t.upgrades.weapons*18;if(this.combatMode&&n&&n.alive){const o=n.x-t.group.position.x,c=n.y-t.group.position.y,l=n.z-t.group.position.z,h=Math.hypot(o,c,l);if(h<=i*1.35&&h>=1)return n}let r=null,a=this.lockDot;for(const o of this.enemies){if(!o.alive)continue;const c=o.x-t.group.position.x,l=o.y-t.group.position.y,h=o.z-t.group.position.z,u=Math.hypot(c,l,h);if(u>i||u<2)continue;const d=(c*e.x+l*e.y+h*e.z)/u;d>a&&(a=d,r=o)}return!r&&this.combatMode&&(r=this.nearestHostile(t,i)),r}}const jn=760;function b0(){const s=document.createElement("canvas");s.width=s.height=128;const t=s.getContext("2d"),e=t.createRadialGradient(64,64,0,64,64,64);e.addColorStop(0,"rgba(255,255,255,1)"),e.addColorStop(.25,"rgba(255,220,180,0.7)"),e.addColorStop(.6,"rgba(255,120,40,0.2)"),e.addColorStop(1,"rgba(0,0,0,0)"),t.fillStyle=e,t.fillRect(0,0,128,128);const n=new $i(s);return n.colorSpace=ve,n}class T0{constructor(t){this.scene=t,this.parts=Array.from({length:jn},()=>({alive:!1,x:0,y:0,z:0,vx:0,vy:0,vz:0,life:0,max:1,size:1,r:1,g:1,b:1})),this.cursor=0;const e=new Float32Array(jn*3),n=new Float32Array(jn*3),i=new Float32Array(jn),r=new Float32Array(jn);this.positions=e,this.colors=n,this.sizes=i,this.alphas=r;const a=new Re;a.setAttribute("position",new xe(e,3)),a.setAttribute("color",new xe(n,3)),a.setAttribute("aSize",new xe(i,1)),a.setAttribute("aAlpha",new xe(r,1));const o=new Me({transparent:!0,depthWrite:!1,blending:Ne,vertexColors:!0,vertexShader:`
        attribute float aSize;
        attribute float aAlpha;
        varying float vAlpha;
        varying vec3 vColor;
        void main() {
          vColor = color;
          vAlpha = aAlpha;
          vec4 mv = modelViewMatrix * vec4(position, 1.0);
          gl_PointSize = aSize * clamp(260.0 / -mv.z, 0.0, 11.0);
          gl_Position = projectionMatrix * mv;
        }
      `,fragmentShader:`
        varying float vAlpha;
        varying vec3 vColor;
        void main() {
          vec2 p = gl_PointCoord - 0.5;
          float d = length(p);
          if (d > 0.5) discard;
          float a = smoothstep(0.5, 0.05, d) * vAlpha;
          gl_FragColor = vec4(vColor, a);
        }
      `});this.points=new oc(a,o),this.points.frustumCulled=!1,this.points.renderOrder=3,t.add(this.points),this.tex=b0(),this.flashes=[];for(let c=0;c<8;c++){const l=new hr({map:this.tex,blending:Ne,transparent:!0,depthWrite:!1,color:new Q(1,1,1)}),h=new eo(l);h.visible=!1,h.renderOrder=4,t.add(h),this.flashes.push({sprite:h,material:l,life:0,max:1,scale:8})}this.lights=[];for(let c=0;c<4;c++){const l=new lr(16756864,0,38,2);l.visible=!1,t.add(l),this.lights.push({light:l,life:0})}}spawn(t,e,n,i,r,a,o,c,l,h,u){const d=this.parts[this.cursor];this.cursor=(this.cursor+1)%jn,d.alive=!0,d.x=t,d.y=e,d.z=n,d.vx=i,d.vy=r,d.vz=a,d.life=o,d.max=o,d.size=c,d.r=l,d.g=h,d.b=u}burst(t,e,n,i,r,a,o=.2){for(let c=0;c<e;c++){const l=Math.random()*Math.PI*2,h=Math.random()*Math.PI,u=n*(.35+Math.random()*.75);this.spawn(t.x,t.y,t.z,Math.sin(h)*Math.cos(l)*u,Math.abs(Math.cos(h))*u*.65+o,Math.sin(h)*Math.sin(l)*u,i*(.6+Math.random()*.6),r*(.6+Math.random()*.8),a.r,a.g,a.b)}}dust(t,e,n,i,r,a){const o=Math.min(10,2+a*6|0);for(let c=0;c<o;c++)this.spawn(t+(Math.random()-.5)*4.2,e+Math.random()*.5,n+(Math.random()-.5)*4.2,i*.18+(Math.random()-.5)*5.5,1.8+Math.random()*4.2,r*.18+(Math.random()-.5)*5.5,.55+Math.random()*.55,6+Math.random()*8,.78,.72,.6)}muzzle(t,e,n=new Q(1.6,2.1,2.6)){this.burst(t,8,10,.12,7,n,.2);for(const i of this.flashes)if(!(i.life>0)){i.life=.08,i.max=.08,i.scale=3.4,i.sprite.visible=!0,i.sprite.position.copy(t),i.material.color.copy(n),i.material.opacity=1;break}}trail(t,e,n,i){this.spawn(t,e,n,0,0,0,.18,4.5,i.r,i.g,i.b)}shockwave(t,e=1){this.burst(t,36,22*e,.55,12*e,new Q(.6,1.7,2.6),1.2),this.explode(t,.85*e,new Q(.7,1.8,2.8))}explode(t,e=1,n=new Q(2.4,1.15,.45)){this.burst(t,38,22*e,.75,16*e,n,5),this.burst(t,16,10*e,.95,12*e,new Q(.9,.95,1),2),this.burst(t,10,6*e,1.1,18*e,new Q(1.4,.7,.25),1);for(const i of this.flashes)if(!(i.life>0)){i.life=.45,i.max=.45,i.scale=7*e,i.sprite.visible=!0,i.sprite.position.copy(t),i.material.color.copy(n),i.material.opacity=1;break}for(const i of this.lights)if(!(i.life>0)){i.life=.28,i.light.visible=!0,i.light.color.copy(n),i.light.intensity=80*e,i.light.position.copy(t);break}}update(t){const e=this.positions,n=this.colors,i=this.sizes,r=this.alphas;for(let a=0;a<jn;a++){const o=this.parts[a];if(!o.alive){r[a]=0,i[a]=0;continue}if(o.life-=t,o.life<=0){o.alive=!1,r[a]=0,i[a]=0;continue}o.vy-=2.2*t,o.x+=o.vx*t,o.y+=o.vy*t,o.z+=o.vz*t,o.vx*=.985,o.vz*=.985;const c=o.life/o.max;e[a*3]=o.x,e[a*3+1]=o.y,e[a*3+2]=o.z,n[a*3]=o.r,n[a*3+1]=o.g,n[a*3+2]=o.b,i[a]=o.size*(.5+c),r[a]=Math.min(1,c*1.4)*.85}this.points.geometry.attributes.position.needsUpdate=!0,this.points.geometry.attributes.color.needsUpdate=!0,this.points.geometry.attributes.aSize.needsUpdate=!0,this.points.geometry.attributes.aAlpha.needsUpdate=!0;for(const a of this.flashes){if(a.life<=0)continue;a.life-=t;const o=Math.max(0,a.life/a.max),c=1-o;a.sprite.scale.setScalar(a.scale*(.4+c*2.2)),a.material.opacity=o*o,a.life<=0&&(a.sprite.visible=!1)}for(const a of this.lights)a.life<=0||(a.life-=t,a.light.intensity=Math.max(0,a.life/.28)*70,a.life<=0&&(a.light.visible=!1))}}const A0=["CHASE","NOSE","TACTICAL"];class R0{constructor(t){this.game=t,this.lines=[],this.toastT=0,this.radar=document.getElementById("radar").getContext("2d"),this.compass=document.getElementById("compass").getContext("2d"),this.mapCtx=document.getElementById("map-canvas").getContext("2d"),this.mapImageReady=!1,document.getElementById("terminal").addEventListener("click",e=>{const n=e.target.closest("[data-act]");n&&t.terminalAction(n.dataset.act,n.dataset.key||null)}),document.getElementById("map-list").addEventListener("click",e=>{const n=e.target.closest("[data-colony]");n&&(t.setWaypoint(n.dataset.colony),this.renderMapList())}),document.getElementById("weapon-bar").addEventListener("click",e=>{const n=e.target.closest("[data-weapon]");n&&t.selectWeapon(Number(n.dataset.weapon))}),document.getElementById("map-canvas").addEventListener("click",e=>{const i=e.currentTarget.getBoundingClientRect(),r=(e.clientX-i.left)/i.width,a=(e.clientY-i.top)/i.height,o=Xi*.86;t.pickMap(r*o-o/2,a*o-o/2),this.renderMapList()})}radio(t){this.lines.unshift(t),this.lines.length=Math.min(5,this.lines.length),document.getElementById("radio").innerHTML=this.lines.map(e=>`<div>${e}</div>`).join("")}toast(t){const e=document.getElementById("toast");e.textContent=t,e.classList.add("show"),clearTimeout(this.toastT),this.toastT=setTimeout(()=>e.classList.remove("show"),2200)}setPlaying(t){document.body.classList.toggle("playing",t),document.getElementById("hud").hidden=!t,document.getElementById("weapon-bar").hidden=!t,document.getElementById("menu").hidden=t,t||document.body.classList.remove("ui-open")}syncChrome(t){document.getElementById("map-screen").hidden=!t.mapOpen,document.getElementById("terminal").hidden=!t.terminalOpen,document.getElementById("help").hidden=!t.helpOpen,document.getElementById("pause-screen").hidden=!t.paused,document.getElementById("fatal").hidden=t.mode!=="dead";const e=t.mapOpen||t.terminalOpen||t.helpOpen||t.paused;document.body.classList.toggle("ui-open",e);const n=document.getElementById("weapon-bar");n&&t.mode==="fly"&&(n.hidden=e),document.getElementById("nose-readout").hidden=t.cameraMode!==1||t.mode!=="fly";const i=t.audio.toastText?t.audio.toastText():t.audio.muted?"AUDIO OFF":"AUDIO ON";document.querySelectorAll("[data-mute]").forEach(a=>{a.textContent=a.id==="btn-mute"?t.audio.label():i});const r=document.getElementById("btn-tilt");r&&r.classList.toggle("on",!!t.input.tiltOn)}update(t){const e=t.ship;document.getElementById("score-val").textContent=String(t.score).padStart(6,"0"),document.getElementById("credits-val").textContent=String(t.credits),document.getElementById("shield-bar").style.width=`${e.shield/e.shieldMax*100}%`,document.getElementById("hull-bar").style.width=`${e.hull/e.hullMax*100}%`;const n=si[t.weapon-1]||si[0];document.getElementById("wpn-label").textContent=`${n.id} ${n.name}`;const i=n.key==="missile"?1-Dt(t.missileCd/Math.max(.01,n.interval),0,1):n.key==="emp"?1-Dt(t.empCd/Math.max(.01,n.interval),0,1):Dt(t.heat,0,1);document.getElementById("heat-bar").style.width=`${(n.key==="pulse"||n.key==="plasma"?Dt(t.heat,0,1):i)*100}%`,document.getElementById("missile-val").textContent=`${t.missiles}/${t.missileMax()}`,document.querySelectorAll("#weapon-bar [data-weapon]").forEach(M=>{M.classList.toggle("active",Number(M.dataset.weapon)===t.weapon)});const r=document.getElementById("btn-combat");r&&(r.classList.toggle("on",t.combatMode),r.classList.toggle("cue",t.combatCue&&!t.combatMode)),document.getElementById("combat-banner").hidden=!t.combatMode||t.mode!=="fly",document.getElementById("cargo-val").textContent=`${t.cargoUsed()}/${t.cargoCap()}`,document.getElementById("cam-val").textContent=t.combatMode?"COMBAT":A0[t.cameraMode];const a=Math.max(0,t.lastAgl||0);document.getElementById("alt-val").textContent=String(Math.round(a*4));const o=Math.hypot(e.velocity.x,e.velocity.z)*4;document.getElementById("spd-val").textContent=String(Math.round(o));const c=e.velocity.y*4;document.getElementById("vsi-val").textContent=`${c>=0?"+":""}${Math.round(c)}`;let l=Va(e.yaw);document.getElementById("hdg-val").textContent=String(l).padStart(3,"0"),document.getElementById("hover-ind").textContent=e.hoverLock?"HOVER":"FREE",document.getElementById("hover-ind").classList.toggle("off",!e.hoverLock),document.getElementById("nose-readout").textContent=`PITCH ${Math.round(wo.radToDeg(e.pitch))}  ROLL ${Math.round(wo.radToDeg(e.roll))}`,document.getElementById("prompt").textContent=t.prompt||"",document.getElementById("warning").textContent=t.warning||"",document.getElementById("dmg").classList.toggle("on",e.hull<e.hullMax*.35||e.shieldFlash>.4),document.getElementById("crosshair").classList.toggle("hit",t.hitFlash>0);const h=t.waypointColony();document.getElementById("mission-line").textContent=h?`NAV ${h.name}`:"NO WAYPOINT";const u=t.lock,d=document.getElementById("lock"),f=document.getElementById("lead-reticle"),g=document.getElementById("offscreen-arrow"),_=d.parentElement;if(u&&u.alive&&t.mode==="fly"){const M=Math.hypot(u.x-e.group.position.x,u.y-e.group.position.y,u.z-e.group.position.z),R=Zr(u,t.camera,_);if(R?(d.hidden=!1,d.style.left=`${R.x}px`,d.style.top=`${R.y}px`,document.getElementById("lock-meta").textContent=`${u.id}  ${Math.round(M*4)}m`,document.getElementById("lock-hp").firstElementChild.style.width=`${Dt(u.hp/u.maxHp,0,1)*100}%`,document.getElementById("target-read").textContent=`${u.id}  ${Math.round(u.hp)} HP  ${Math.round(M*4)}m`):(d.hidden=!0,document.getElementById("target-read").textContent=`${u.id}  OFF SCREEN`),t.combatMode){const b={x:u.x+(u.vx||0)*.35,y:u.y,z:u.z+(u.vz||0)*.35},A=Zr(b,t.camera,_);A?(f.hidden=!1,f.style.left=`${A.x}px`,f.style.top=`${A.y}px`):f.hidden=!0}else f.hidden=!0}else d.hidden=!0,f.hidden=!0,document.getElementById("target-read").textContent="NO LOCK";const m=t.combat&&t.mode==="fly"?t.combat.nearestHostile(e,520):null;if(m&&(t.combatMode||t.combatCue))if(Zr(m,t.camera,_))g.hidden=!0;else{const R=P0(m,t.camera,_);g.hidden=!1,g.style.left=`${R.x}px`,g.style.top=`${R.y}px`,g.style.transform=`translate(-50%, -50%) rotate(${R.rot}deg)`}else g.hidden=!0;this.drawRadar(t),this.drawCompass(t),t.mapOpen&&this.drawMap(t),t.terminalOpen&&this.liveTerminal(t);const p=document.getElementById("hint");p.hidden=t.missionTime>14||t.helpOpen;const E=document.getElementById("touch-land");if(E){const R=!!(t.sites.padUnder(e.group.position.x,e.group.position.z)||t.sites.colonies.find(b=>Math.hypot(b.padX-e.group.position.x,b.padZ-e.group.position.z)<42))&&t.mode==="fly"&&!t.terminalOpen&&(t.lastAgl<48||e.landed);E.hidden=!R}const w=document.getElementById("touch-tractor");if(w){const M=16+t.upgrades.tractor*7,R=t.sites.nearestWreck(e.group.position.x,e.group.position.z,M+10),b=R?Math.hypot(R.x-e.group.position.x,R.z-e.group.position.z):1/0,A=!!R&&b<=M&&t.mode==="fly"&&!t.terminalOpen,C=A&&(t.input.touchHeld.has("tractor")||t.input.tractorLatch||t.input.keys.has("KeyT")||e.landed);w.classList.toggle("ready",A&&!C),w.classList.toggle("on",C),w.classList.toggle("held",C||t.input.touchHeld.has("tractor"))}}drawRadar(t){const e=this.radar,n=180,i=180;e.clearRect(0,0,n,i),e.save(),e.beginPath(),e.arc(90,90,84,0,Math.PI*2),e.clip(),e.fillStyle="rgba(6, 22, 28, 0.92)",e.fillRect(0,0,n,i),e.strokeStyle="rgba(120, 210, 230, 0.35)",e.lineWidth=1,e.beginPath(),e.arc(90,90,28,0,Math.PI*2),e.arc(90,90,56,0,Math.PI*2),e.stroke();const r=performance.now()/700%(Math.PI*2);e.createConicalGradient,e.strokeStyle="rgba(160, 245, 255, 0.8)",e.beginPath(),e.moveTo(90,90),e.lineTo(90+Math.sin(r)*84,90-Math.cos(r)*84),e.stroke();const a=720,o=t.ship,c=o.yaw,l=Math.sin(c),h=Math.cos(c),u=(d,f,g,_)=>{const m=d-o.group.position.x,p=f-o.group.position.z,E=m*h+p*l,w=m*l-p*h,M=90+E/a*78,R=90-w/a*78;M<8||R<8||M>172||R>172||(e.fillStyle=g,e.beginPath(),e.arc(M,R,_,0,Math.PI*2),e.fill())};for(const d of t.sites.colonies){const f=Math.min(d.o2,d.power,d.supplies),g=f<25?"#ff5d45":f<50?"#ffb03a":"#7dffa8";u(d.padX,d.padZ,g,t.waypointId===d.id?4.5:3)}for(const d of t.sites.wrecks)!d.salvaged&&d.active!==!1&&u(d.x,d.z,"#9fffff",2.4);for(const d of t.combat.enemies)d.alive&&u(d.x,d.z,"#ff4b4b",d.kind==="raider"?3.4:2.4);e.fillStyle="#e8fbff",e.beginPath(),e.moveTo(90,80),e.lineTo(85,98),e.lineTo(95,98),e.fill(),e.restore(),e.strokeStyle="rgba(150, 230, 255, 0.8)",e.stroke()}drawCompass(t){const e=this.compass,n=520;e.clearRect(0,0,n,42);const r=Va(t.ship.yaw);e.strokeStyle="rgba(150, 220, 235, 0.45)",e.fillStyle="#d7f6ff",e.font="11px Share Tech Mono, monospace",e.textAlign="center";const a=["N","NE","E","SE","S","SW","W","NW"];for(let c=-180;c<=540;c+=15){let l=c-r;l=(l+540)%360-180;const h=n/2+l*2.4;if(!(h<0||h>n)&&(e.beginPath(),e.moveTo(h,c%45===0?8:16),e.lineTo(h,24),e.stroke(),c%45===0)){const u=a[(Math.round(c/45)%8+8)%8];e.fillText(u,h,38)}}const o=t.waypointColony();if(o){let l=C0(t.ship,o.padX,o.padZ)-r;l=(l+540)%360-180;const h=n/2+l*2.4;e.fillStyle="#ffb03a",e.beginPath(),e.moveTo(h,4),e.lineTo(h-5,12),e.lineTo(h+5,12),e.fill()}e.fillStyle="#ffb03a",e.fillRect(n/2-1,0,2,16)}drawMap(t){const e=document.getElementById("map-canvas"),n=this.mapCtx,i=e.width,r=e.height;t.terrain.mapCanvas&&n.drawImage(t.terrain.mapCanvas,0,0,i,r);const a=Xi*.86,o=(h,u)=>[(h/a+.5)*i,(u/a+.5)*r];for(const h of t.sites.colonies){const[u,d]=o(h.x,h.z),f=Math.min(h.o2,h.power,h.supplies);n.fillStyle=f<25?"#ff5d45":f<50?"#ffb03a":"#8dffe0",n.beginPath(),n.arc(u,d,t.waypointId===h.id?7:4.5,0,Math.PI*2),n.fill(),n.font="12px Share Tech Mono, monospace",n.fillText(h.name,u+8,d-6)}for(const h of t.sites.wrecks){if(h.salvaged||h.active===!1)continue;const[u,d]=o(h.x,h.z);n.fillStyle="#b8ffff",n.fillRect(u-2,d-2,4,4)}const[c,l]=o(t.ship.group.position.x,t.ship.group.position.z);n.save(),n.translate(c,l),n.rotate(t.ship.yaw),n.fillStyle="#ffffff",n.beginPath(),n.moveTo(0,-8),n.lineTo(5,7),n.lineTo(-5,7),n.fill(),n.restore()}renderMapList(){const t=this.game,e=document.getElementById("map-list");e.innerHTML=t.sites.colonies.map(n=>{const i=Math.min(n.o2,n.power,n.supplies),r=i<25?"bad":i<50?"warn":"ok";return`<button type="button" class="colony-row ${t.waypointId===n.id?"active":""}" data-colony="${n.id}">
        <span><b>${n.name}</b><br><small>${n.role}</small></span>
        <span class="vital ${r}">${Math.round(i)}%</span>
        <span class="mini-bars">
          <span><i style="width:${n.o2}%;background:#7ee7ff"></i></span>
          <span><i style="width:${n.power}%;background:#ffb03a"></i></span>
          <span><i style="width:${n.supplies}%;background:#7dffa8"></i></span>
        </span>
      </button>`}).join("")}renderTerminal(t){const e=t.docked,n=document.getElementById("terminal-body");if(!e){n.innerHTML="";return}const i=Math.min(e.o2,e.power,e.supplies),r=Mc.map(h=>{const u=t.sellPrice(e,h.key),d=t.buyPrice(e,h.key);return`<div class="trade-row">
        <b>${h.name}<small class="trade-note">${h.unit}</small></b>
        <span>HOLD ${t.cargo[h.key]||0} · STOCK ${e.stock[h.key]||0}<small class="trade-note">${h.blurb}</small></span>
        <button type="button" data-act="buy" data-key="${h.key}">BUY ${d}</button>
        <button type="button" data-act="sell" data-key="${h.key}">SELL ${u}</button>
        <button type="button" class="good" data-act="relief" data-key="${h.key}">RELIEF</button>
      </div>`}).join(""),a=v0.map(h=>{const u=t.upgrades[h.key],d=u>=5,f=d?"MAX":`${yc[u]} CR`;return`<div class="up-row">
        <b>${h.name} ${u}/5</b>
        <span>${h.blurb}</span>
        <span>${f}</span>
        <button type="button" data-act="upgrade" data-key="${h.key}" ${d?"disabled":""}>INSTALL</button>
      </div>`}).join(""),o=Math.ceil(t.ship.hullMax-t.ship.hull)*2,c=Math.ceil(t.ship.shieldMax-t.ship.shield),l=(t.missileMax()-t.missiles)*42;n.innerHTML=`
      <div class="term-head">
        <div>
          <p class="eyebrow">${e.role}</p>
          <h2>${e.name}</h2>
        </div>
        <div>VITAL ${Math.round(i)}% · PAD LOCKED</div>
      </div>
      <div class="term-grid">
        <section>
          <h3>LIFE SUPPORT</h3>
          ${Kr("O2","o2",e.o2)}
          ${Kr("POWER","power",e.power)}
          ${Kr("SUPPLIES","supplies",e.supplies)}
          <p class="fine">Relief converts your cargo into dome reserves and rescue score. Selling pays credits and does not restock the dome.</p>
        </section>
        <section>
          <h3>COMMODITY BOARD</h3>
          ${r}
          <p class="ice-water"><b>ICE CRYSTALS</b> are rare exotic mission/power cores pulled from surface wrecks. <b>WATER</b> is bulk colony life-support — drums for drinking stores and hydroponics. They are different cargo.</p>
        </section>
      </div>
      <h3 style="margin-top:16px">SHIPYARD</h3>
      ${a}
      <div class="term-foot" style="margin-top:16px">
        <div class="actions">
          <button type="button" data-act="repair-hull">PATCH HULL ${o} CR</button>
          <button type="button" data-act="repair-shield">CHARGE SHIELD ${c} CR</button>
          <button type="button" data-act="rearm">REARM ${l} CR</button>
        </div>
        <div class="actions">
          <button type="button" data-act="close">STAY DOCKED</button>
          <button type="button" class="primary" data-act="launch">DISCONNECT &amp; LAUNCH</button>
        </div>
      </div>`}liveTerminal(t){const e=t.docked;e&&(document.querySelectorAll("#terminal [data-live]").forEach(n=>{n.style.width=`${e[n.dataset.live]}%`}),document.querySelectorAll("#terminal [data-live-n]").forEach(n=>{n.textContent=String(Math.round(e[n.dataset.liveN]))}))}}function Kr(s,t,e){return`<div class="stat-line"><label>${s}</label><div class="bar"><i data-live="${t}" style="width:${e}%;background:${t==="power"?"#ffb03a":t==="supplies"?"#7dffa8":"#7ee7ff"}"></i></div><em data-live-n="${t}">${Math.round(e)}</em></div>`}function Va(s){return(Math.round(s*180/Math.PI)%360+360)%360}function C0(s,t,e){const n=t-s.group.position.x,i=e-s.group.position.z,r=Math.atan2(n,-i);return Va(r)}const kn=new P;function Zr(s,t,e){if(kn.set(s.x,s.y,s.z).project(t),kn.z>1)return null;const n=e.clientWidth,i=e.clientHeight,r=(kn.x*.5+.5)*n,a=(-kn.y*.5+.5)*i;return r<0||a<0||r>n||a>i?null:{x:r,y:a}}function P0(s,t,e){kn.set(s.x,s.y,s.z).project(t);const n=e.clientWidth,i=e.clientHeight;let r=(kn.x*.5+.5)*n,a=(-kn.y*.5+.5)*i;kn.z>1&&(r=n-r,a=i-a);const o=n/2,c=i/2,l=r-o,h=a-c,u=Math.atan2(h,l),d=36,f=(n/2-d)/Math.max(.001,Math.abs(Math.cos(u))),g=(i/2-d)/Math.max(.001,Math.abs(Math.sin(u))),_=Math.min(f,g);return{x:o+Math.cos(u)*_,y:c+Math.sin(u)*_,rot:u*180/Math.PI+90}}function L0(){const s=typeof matchMedia=="function"&&matchMedia("(pointer: coarse)").matches,t=typeof matchMedia=="function"&&matchMedia("(pointer: fine)").matches,e=navigator.maxTouchPoints||0,n=Math.min(window.innerWidth||0,window.innerHeight||0)<=820||(window.innerWidth||0)<=900;return!!(s||n&&(e>0||!t)||(window.innerWidth||0)<=900)}class D0{constructor(t){this.canvas=t,this.keys=new Set,this.pressed=new Set,this.mouseDX=0,this.mouseDY=0,this.fireHeld=!1,this.missileQueued=!1,this.stickL={x:0,y:0},this.stickR={x:0,y:0},this.touchHeld=new Set,this.touchPressed=new Set,this.tractorLatch=!1,this._tractorDownAt=0,this.tiltOn=!1,this.tiltYaw=0,this.tiltPitch=0,this._tiltNeutral=null,this._tiltSample=null,this._tiltFiltX=0,this._tiltFiltY=0,this._orientHandler=e=>this._onOrient(e),this.canLock=()=>!1,this.onTouchUsed=null,this._bindKeys(),this._bindMouse(),this._bindGuards(),this._bindTouch()}consume(){this.mouseDX=0,this.mouseDY=0,this.missileQueued=!1,this.pressed.clear(),this.touchPressed.clear()}_scrollUi(t){return!!(t&&t.closest&&t.closest("#terminal, #map-screen, #help, #menu, .modal"))}_controlTarget(t){return!!(t&&t.closest&&t.closest("button, a, input, .hud-btn, .hud-bar, .hud-actions, .modal, .panel, #weapon-bar, #map-screen, #terminal, #help, #menu, #pause-screen, .touch-actions"))}_uiTarget(t){return!!(t&&t.closest&&t.closest("button, a, input, .hud-btn, .hud-bar, .hud-actions, .modal, .panel, .stick, .stick-zone, .look-zone, .touch-actions, #touch, #weapon-bar, #terminal, #map-screen, #menu, #help, #pause-screen"))}_bindKeys(){window.addEventListener("keydown",t=>{t.repeat||(["Space","ArrowUp","ArrowDown","ArrowLeft","ArrowRight"].includes(t.code)&&t.preventDefault(),this.keys.add(t.code),this.pressed.add(t.code))}),window.addEventListener("keyup",t=>{this.keys.delete(t.code)}),window.addEventListener("blur",()=>{this.keys.clear(),this.fireHeld=!1,this.tractorLatch=!1,this.touchHeld.clear(),this.stickL.x=0,this.stickL.y=0,this.stickR.x=0,this.stickR.y=0})}_bindGuards(){const t=n=>{this._scrollUi(n.target)||n.preventDefault()};window.addEventListener("contextmenu",t),window.addEventListener("selectstart",t),window.addEventListener("dragstart",t);const e=n=>{if(this._scrollUi(n.target)||this._controlTarget(n.target))return;const i=n.target;i&&(i===this.canvas||i.closest?.("#c, #touch, .stick, .stick-zone, .look-zone"))&&n.cancelable&&n.preventDefault()};window.addEventListener("touchstart",e,{passive:!1}),window.addEventListener("touchmove",e,{passive:!1}),window.addEventListener("gesturestart",n=>{this._controlTarget(n.target)||this._scrollUi(n.target)||n.preventDefault()})}_bindMouse(){window.addEventListener("mousedown",t=>{this._uiTarget(t.target)||(t.button===0&&(this.fireHeld=!0,this.canLock()&&document.pointerLockElement!==this.canvas&&(this.canvas.requestPointerLock(),this.fireHeld=!1)),t.button===2&&(this.missileQueued=!0))}),window.addEventListener("mouseup",t=>{t.button===0&&(this.fireHeld=!1)}),window.addEventListener("mousemove",t=>{document.pointerLockElement===this.canvas&&(this.mouseDX+=t.movementX||0,this.mouseDY+=t.movementY||0)})}_markTouchUsed(){typeof this.onTouchUsed=="function"&&this.onTouchUsed()}_bindTouch(){const t=document.getElementById("stick-zone"),e=document.getElementById("stick-left");t&&e&&this._moveStick(t,e);const n=document.getElementById("look-zone");n&&this._lookPad(n),document.querySelectorAll("[data-touch]").forEach(i=>{const r=i.dataset.touch,a=h=>{h.preventDefault(),h.stopPropagation();try{i.setPointerCapture(h.pointerId)}catch{}i.classList.add("held"),this.touchHeld.add(r),this.touchPressed.add(r),r==="tractor"&&(this._tractorDownAt=performance.now()),this._markTouchUsed()},o=(h,u)=>{if(h.preventDefault(),i.classList.remove("held"),this.touchHeld.delete(r),r==="tractor"){const d=performance.now()-(this._tractorDownAt||0);u&&d<280?this.tractorLatch=!this.tractorLatch:(!u||d>=280)&&(this.tractorLatch=!1)}},c=h=>o(h,!0),l=h=>o(h,!1);i.addEventListener("pointerdown",a),i.addEventListener("pointerup",c),i.addEventListener("pointercancel",l),i.addEventListener("lostpointercapture",()=>{i.classList.remove("held"),this.touchHeld.delete(r)})})}_moveStick(t,e){const n=e.querySelector(".knob");t.setAttribute("draggable","false"),e.setAttribute("draggable","false"),n&&n.setAttribute("draggable","false");let i=!1,r=null,a=null,o=0,c=0;const l=()=>Math.max(42,e.getBoundingClientRect().width*.36),h=()=>{e.classList.remove("active"),e.style.left="",e.style.top="",e.style.right="",e.style.bottom="",n&&(n.style.transform="translate(0px, 0px)")},u=(b,A)=>{const C=t.getBoundingClientRect(),v=(e.getBoundingClientRect().width||156)/2,L=Math.min(Math.max(b-C.left,v+6),C.width-v-6),k=Math.min(Math.max(A-C.top,v+6),C.height-v-6);e.style.left=`${L-v}px`,e.style.top=`${k-v}px`,e.style.right="auto",e.style.bottom="auto"},d=(b,A)=>{const C=l();let S=(b-o)/C,v=(A-c)/C;const L=Math.hypot(S,v)||1;L>1&&(S/=L,v/=L),this.stickL.x=S,this.stickL.y=v,n&&(n.style.transform=`translate(${S*C*.72}px, ${v*C*.72}px)`)},f=b=>{if(!b)return null;if(a===null)return b[0]||null;for(let A=0;A<b.length;A++)if(b[A].identifier===a)return b[A];return null},g=(b,A)=>{i=!0,o=b,c=A,e.classList.add("active"),u(b,A),d(b,A),this._markTouchUsed()},_=()=>{i&&(i=!1,r=null,a=null,this.stickL.x=0,this.stickL.y=0,h())},m=b=>{if(b.preventDefault(),b.stopPropagation(),i){r===null&&(r=b.pointerId);return}r=b.pointerId;try{t.setPointerCapture(r)}catch{}g(b.clientX,b.clientY)},p=b=>{i&&(r!==null&&b.pointerId!==r||d(b.clientX,b.clientY))},E=b=>{i&&(r!==null&&b.pointerId!==r||_())},w=b=>{b.cancelable&&b.preventDefault(),b.stopPropagation();const A=b.changedTouches&&b.changedTouches[0];if(A){if(i){a===null&&(a=A.identifier);return}a=A.identifier,g(A.clientX,A.clientY)}},M=b=>{if(!i)return;b.cancelable&&b.preventDefault();const A=f(b.touches)||f(b.changedTouches);A&&d(A.clientX,A.clientY)},R=b=>{i&&a!==null&&(f(b.touches)||_())};t.addEventListener("pointerdown",m),window.addEventListener("pointermove",p),window.addEventListener("pointerup",E),window.addEventListener("pointercancel",E),t.addEventListener("touchstart",w,{passive:!1}),t.addEventListener("touchmove",M,{passive:!1}),window.addEventListener("touchmove",M,{passive:!1}),window.addEventListener("touchend",R),window.addEventListener("touchcancel",R),t.addEventListener("dragstart",b=>b.preventDefault())}_lookPad(t){let e=null,n=0,i=0;const r=c=>{if(e===null&&!(c.target.closest&&c.target.closest("button, .touch-actions"))){c.preventDefault(),e=c.pointerId,n=c.clientX,i=c.clientY;try{t.setPointerCapture(e)}catch{}t.classList.add("active"),this._markTouchUsed()}},a=c=>{if(c.pointerId!==e)return;const l=c.clientX-n,h=c.clientY-i;n=c.clientX,i=c.clientY,this.mouseDX+=l*1.15,this.mouseDY+=h*1.15,this.stickR.x=Math.max(-1,Math.min(1,l/18)),this.stickR.y=Math.max(-1,Math.min(1,h/18))},o=c=>{e!==null&&c.pointerId!==e||(e=null,this.stickR.x=0,this.stickR.y=0,t.classList.remove("active"))};t.addEventListener("pointerdown",r),t.addEventListener("pointermove",a),t.addEventListener("pointerup",o),t.addEventListener("pointercancel",o),t.addEventListener("lostpointercapture",c=>{e!==null&&c.pointerId===e&&o(c)})}_screenTilt(t,e){const i=((screen.orientation&&Number.isFinite(screen.orientation.angle)?screen.orientation.angle:Number.isFinite(window.orientation)?window.orientation:0)%360+360)%360;return i===90?{x:t,y:-e}:i===270?{x:-t,y:e}:i===180?{x:-e,y:-t}:{x:e,y:t}}_onOrient(t){if(!this.tiltOn||t.beta==null||t.gamma==null)return;const e=this._screenTilt(t.beta,t.gamma);this._tiltNeutral||(this._tiltNeutral=e),this._tiltSample=e}updateTilt(t){if(!this.tiltOn||!this._tiltNeutral||!this._tiltSample){this.tiltYaw=0,this.tiltPitch=0;return}const e=l=>(l+540)%360-180,n=4.5,i=22,r=l=>{const h=Math.abs(l);return h<=n?0:Math.sign(l)*Math.min(1,(h-n)/i)},a=r(e(this._tiltSample.x-this._tiltNeutral.x)),o=r(e(this._tiltSample.y-this._tiltNeutral.y)),c=1-Math.exp(-8*Math.min(.05,Math.max(.001,t||.016)));this._tiltFiltX+=(a-this._tiltFiltX)*c,this._tiltFiltY+=(o-this._tiltFiltY)*c,this.tiltYaw=this._tiltFiltX,this.tiltPitch=this._tiltFiltY}async setTilt(t){if(!t)return this.tiltOn=!1,this.tiltYaw=0,this.tiltPitch=0,this._tiltNeutral=null,this._tiltSample=null,this._tiltFiltX=0,this._tiltFiltY=0,window.removeEventListener("deviceorientation",this._orientHandler),{ok:!0,on:!1};const e=window.DeviceOrientationEvent;if(!e)return{ok:!1,reason:"unavailable"};if(typeof e.requestPermission=="function")try{if(await e.requestPermission()!=="granted")return{ok:!1,reason:"denied"}}catch{return{ok:!1,reason:"denied"}}return this.tiltOn=!0,this._tiltNeutral=null,this._tiltSample=null,this._tiltFiltX=0,this._tiltFiltY=0,window.addEventListener("deviceorientation",this._orientHandler),{ok:!0,on:!0}}}const Ec="lunar-drop-2088-v1";function jr(){try{const s=localStorage.getItem(Ec);if(!s)return null;const t=JSON.parse(s);return!t||t.v!==1?null:t}catch{return null}}function I0(s){try{localStorage.setItem(Ec,JSON.stringify({v:1,...s,savedAt:Date.now()}))}catch{}}function Ae(s,t){return Number.isFinite(s)?s:t}function Jr(s,t=512,e=512,n=ve){const i=document.createElement("canvas");i.width=t,i.height=e,s(i.getContext("2d"),t,e);const r=new $i(i);return r.colorSpace=n,r.anisotropy=8,r.wrapS=r.wrapT=fs,r}function U0(){const s=Jr((n,i,r)=>{n.fillStyle="#8b96a4",n.fillRect(0,0,i,r);for(let a=0;a<4200;a++)n.fillStyle=Math.random()>.5?"rgba(255,255,255,0.06)":"rgba(0,0,0,0.1)",n.fillRect(Math.random()*i,Math.random()*r,2,2);n.strokeStyle="rgba(20, 28, 36, 0.55)",n.lineWidth=2;for(let a=10;a<r;a+=48){n.beginPath(),n.moveTo(0,a),n.lineTo(i,a),n.stroke();for(let o=8;o<i;o+=64)n.strokeRect(o,a+6,52,34),n.fillStyle="rgba(255,255,255,0.04)",n.fillRect(o+3,a+9,46,28)}n.fillStyle="#d08920",n.fillRect(0,r-36,i,18),n.fillStyle="#161616";for(let a=0;a<i;a+=22)n.fillRect(a,r-36,11,18)}),t=Jr((n,i,r)=>{n.fillStyle="#8080ff",n.fillRect(0,0,i,r),n.strokeStyle="#6a6ae0",n.lineWidth=3;for(let a=10;a<r;a+=48){n.beginPath(),n.moveTo(0,a),n.lineTo(i,a),n.stroke();for(let o=8;o<i;o+=64)n.strokeRect(o,a+6,52,34)}},512,512,Qe),e=Jr((n,i,r)=>{n.fillStyle="#6a6a6a",n.fillRect(0,0,i,r);for(let a=10;a<r;a+=48)n.fillStyle="#8a8a8a",n.fillRect(0,a,i,3);for(let a=0;a<1800;a++){const o=90+Math.random()*50;n.fillStyle=`rgb(${o},${o},${o})`,n.fillRect(Math.random()*i,Math.random()*r,2,2)}},512,512,Qe);return{albedo:s,normal:t,rough:e}}function N0(s,t){const e=document.createElement("canvas");e.width=512,e.height=128;const n=e.getContext("2d");n.clearRect(0,0,512,128),n.fillStyle=t,n.font='700 54px "Share Tech Mono", ui-monospace, monospace',n.textAlign="center",n.textBaseline="middle",n.fillText(s,256,68);const i=new $i(e);return i.colorSpace=ve,i.anisotropy=4,i}function Wt(s,t,e,n,i,r,a=0,o=0,c=0,l=1,h=1,u=1){const d=new nt(t,e);return d.position.set(n,i,r),d.rotation.set(a,o,c),d.scale.set(l,h,u),d.castShadow=!0,d.receiveShadow=!0,s.add(d),d}function Ks(s,t,e,n){const i=new Ye;i.position.set(s*1.22,-.42,t*1.52);const r=new nt(new ut(.28,.18,.28),e);r.position.y=-.08;const a=new nt(new ut(.14,1.05,.18),e);a.position.y=-.62,a.castShadow=!0;const o=new nt(new ae(.045,.045,.92,8),n);o.position.set(s*.08,-.7,.08);const c=new nt(new ut(.11,.95,.14),n);c.position.y=-1.48,c.castShadow=!0;const l=new nt(new ut(.78,.09,.48),e);l.position.y=-2.02,l.castShadow=!0;const h=new nt(new ae(.28,.32,.06,10),n);return h.position.y=-2.08,i.add(r,a,o,c,l,h),i.userData.side=s,i.userData.front=t,i}class F0{constructor(){this.group=new Ye,this.group.name="dropship",this.yaw=-.69,this.pitch=0,this.roll=0,this.velocity=new P,this.hoverLock=!0,this.hoverAgl=20,this.captureHover=!1,this.landed=!1,this.wasLanded=!1,this.hull=100,this.hullMax=100,this.shield=78,this.shieldMax=78,this.shieldDelay=0,this.shieldFlash=0,this.invuln=0,this.dead=!1,this.engine=.35,this.upgrades={thrusters:0,armor:0,shields:0,weapons:0,cargo:0,tractor:0},this.difficulty=En.easy,this._forward=new P,this._right=new P,this._world=new P,this.time=0,this._build(),this.group.rotation.order="YXZ"}_build(){const t=U0(),e=new Zt({map:t.albedo,normalMap:t.normal,roughnessMap:t.rough,color:14213354,metalness:.82,roughness:.34,envMapIntensity:1.15});e.normalScale.set(.85,.85);const n=new Zt({color:10135220,metalness:.88,roughness:.28,envMapIntensity:1.2}),i=new Zt({color:1514788,metalness:.72,roughness:.42}),r=new Zt({color:6055796,metalness:.8,roughness:.38,envMapIntensity:1.05}),a=new Zt({color:13169919,metalness:.18,roughness:.05,transparent:!0,opacity:.58,envMapIntensity:1.85}),o=new Zt({color:1315860,emissive:16747038,emissiveIntensity:1.05,metalness:.4,roughness:.4});this.glass=a,Wt(this.group,new ut(2.15,.92,4.15),e,0,.18,.12),Wt(this.group,new ut(1.72,.38,3.55),r,0,.72,.18),Wt(this.group,new ut(1.55,.26,3.2),i,0,-.42,.22),Wt(this.group,new ut(.22,.55,3.6),r,-1.12,.22,.2),Wt(this.group,new ut(.22,.55,3.6),r,1.12,.22,.2),Wt(this.group,new ut(1.18,.48,1.55),n,0,.02,-2.72,.32),Wt(this.group,new Gn(.42,1.15,8),n,0,-.08,-3.42,Math.PI/2),Wt(this.group,new ut(.32,.38,1.35),n,-.92,.08,-2.05),Wt(this.group,new ut(.32,.38,1.35),n,.92,.08,-2.05);const c=new nt(new oe(.72,28,20),a);c.scale.set(1.08,.7,1.42),c.position.set(0,.82,-1.12),this.cockpit=c,this.group.add(c),Wt(this.group,new pn(.62,.045,8,24),n,0,.78,-1.12,Math.PI/2,0,0,1.05,1.35,1),Wt(this.group,new ut(.08,.08,1.15),i,0,1.18,-1.05),Wt(this.group,new ut(2.35,.07,1.22),i,-2.18,.04,.42,0,0,.1),Wt(this.group,new ut(2.35,.07,1.22),i,2.18,.04,.42,0,0,-.1),Wt(this.group,new ut(.95,.05,.46),n,-1.22,.04,-1.82),Wt(this.group,new ut(.95,.05,.46),n,1.22,.04,-1.82),Wt(this.group,new ut(.07,.92,.78),n,0,1.02,1.78),Wt(this.group,new ut(.07,.58,.58),i,-.92,.58,1.68,0,0,.48),Wt(this.group,new ut(.07,.58,.58),i,.92,.58,1.68,0,0,-.48);const l=C=>{Wt(this.group,new ae(.38,.46,2.35,16),i,C,-.06,1.12,Math.PI/2),Wt(this.group,new pn(.4,.055,8,18),n,C,-.06,.02,Math.PI/2),Wt(this.group,new pn(.34,.04,8,18),n,C,-.06,2.18,Math.PI/2),Wt(this.group,new ae(.22,.28,.28,14),n,C,-.06,2.28,Math.PI/2)};l(-1.38),l(1.38);const h=new kt({color:new Q(.25,1.4,2.2),toneMapped:!1});this.intakeMat=h,Wt(this.group,new zn(.26,16),h,-1.38,-.06,-.08),Wt(this.group,new zn(.26,16),h,1.38,-.06,-.08);const u=new kt({color:new Q(.15,.85,1.4),toneMapped:!1});this.nozzleMat=u,Wt(this.group,new zn(.3,16),u,-1.38,-.06,2.42),Wt(this.group,new zn(.3,16),u,1.38,-.06,2.42),Wt(this.group,new ut(2.18,.07,.16),o,0,.18,.95);const d=new kt({map:N0("LD-2088","#d7fbff"),transparent:!0,depthWrite:!1}),f=new nt(new ai(1.45,.36),d);f.position.set(0,.48,1.22),f.rotation.x=-.42,this.group.add(f);const g=new nt(new ai(1.28,.32),d);g.position.set(1.24,.3,.18),g.rotation.y=Math.PI/2,this.group.add(g);const _=new Zt({color:2765112,metalness:.7,roughness:.35});Wt(this.group,new ut(.12,.12,.95),_,-.46,-.4,-2.62),Wt(this.group,new ut(.12,.12,.95),_,.46,-.4,-2.62),Wt(this.group,new ae(.045,.05,.55,8),_,-.46,-.4,-3.18,Math.PI/2),Wt(this.group,new ae(.045,.05,.55,8),_,.46,-.4,-3.18,Math.PI/2),this.muzzleLocal=[new P(-.46,-.4,-3.42),new P(.46,-.4,-3.42)],this.missileLocal=new P(0,-.58,-.35),Wt(this.group,new ae(.035,.05,.85,8),n,0,1.22,.62),Wt(this.group,new oe(.15,12,10,0,Math.PI),i,0,1.62,.62,Math.PI),Wt(this.group,new ut(.55,.08,.22),i,0,.95,-.15);const m=new oe(.075,10,10);this.navRed=new nt(m,new kt({color:new Q(2.4,.12,.1),toneMapped:!1})),this.navRed.position.set(-3.15,.1,.28),this.navGreen=new nt(m,new kt({color:new Q(.18,2.2,.55),toneMapped:!1})),this.navGreen.position.set(3.15,.1,.28),this.strobe=new nt(m,new kt({color:new Q(2.6,2.6,2.8),toneMapped:!1})),this.strobe.position.set(0,1.48,1.78),this.strobeTail=new nt(m,new kt({color:new Q(2.4,2.2,1.6),toneMapped:!1})),this.strobeTail.position.set(0,.55,2.15),this.group.add(this.navRed,this.navGreen,this.strobe,this.strobeTail);const p=new Gn(.42,1,16,1,!0);p.translate(0,.5,0);const E=new kt({color:new Q(.35,1.5,2.4),transparent:!0,opacity:.92,blending:Ne,depthWrite:!1,side:Ue,toneMapped:!1}),w=E.clone();w.color=new Q(1.7,2.2,2.7),this.plumeMat=E,this.coreMat=w,this.plumeL=new nt(p,E),this.plumeR=new nt(p,E),this.coreL=new nt(p,w),this.coreR=new nt(p,w);for(const C of[this.plumeL,this.coreL])C.rotation.x=Math.PI/2,C.position.set(-1.38,-.06,2.46);for(const C of[this.plumeR,this.coreR])C.rotation.x=Math.PI/2,C.position.set(1.38,-.06,2.46);this.coreL.scale.set(.45,.7,.45),this.coreR.scale.set(.45,.7,.45),this.group.add(this.plumeL,this.plumeR,this.coreL,this.coreR),this.rcs=[];const M=new Gn(.08,.45,8,1,!0);M.translate(0,.22,0);const R=new kt({color:new Q(1.4,.7,.2),transparent:!0,opacity:0,blending:Ne,depthWrite:!1,side:Ue,toneMapped:!1}),b=[{p:[-1.05,.58,-1.55],r:[0,0,Math.PI],key:"up"},{p:[1.05,.58,-1.55],r:[0,0,Math.PI],key:"up"},{p:[-1.05,-.52,-1.15],r:[0,0,0],key:"down"},{p:[1.05,-.52,-1.15],r:[0,0,0],key:"down"},{p:[-1.28,.12,.18],r:[0,0,Math.PI/2],key:"left"},{p:[1.28,.12,.18],r:[0,0,-Math.PI/2],key:"right"},{p:[-.9,.22,2.02],r:[-Math.PI/2,0,0],key:"yawL"},{p:[.9,.22,2.02],r:[-Math.PI/2,0,0],key:"yawR"}];for(const C of b){const S=new nt(M,R.clone());S.position.set(C.p[0],C.p[1],C.p[2]),S.rotation.set(C.r[0],C.r[1],C.r[2]),S.userData.key=C.key,this.group.add(S),this.rcs.push(S)}this.legs=[Ks(-1,-1,n,i),Ks(1,-1,n,i),Ks(-1,1,n,i),Ks(1,1,n,i)];const A=new oe(3.25,28,18);this.shieldMat=new kt({color:new Q(.45,1.8,2.4),transparent:!0,opacity:0,blending:Ne,depthWrite:!1,side:Pe,toneMapped:!1}),this.shieldMesh=new nt(A,this.shieldMat),this.spot=new hu(14150911,0,52,.58,.5,1.35),this.spot.position.set(0,-.38,-1.25),this.spot.target=new pe,this.spot.target.position.set(0,-18,-2),this.spot.castShadow=!1,this.group.add(this.shieldMesh,this.spot,this.spot.target,...this.legs)}recompute(t){const e=this.hullMax,n=this.shieldMax;this.hullMax=100+this.upgrades.armor*30,this.shieldMax=70+this.upgrades.shields*32,t&&(this.hull+=this.hullMax-e,this.shield+=this.shieldMax-n),this.hull=Dt(this.hull,0,this.hullMax),this.shield=Dt(this.shield,0,this.shieldMax)}applyDamage(t){if(this.invuln>0||this.dead||t<=0)return 0;this.shieldDelay=4.4;let e=t,n=0;if(this.shield>0){const i=Math.min(this.shield,e);this.shield-=i,e-=i,n+=i,this.shieldFlash=1}return e>0&&(this.hull=Math.max(0,this.hull-e),n+=e),this.hull<=0&&(this.hull=0,this.dead=!0),n}forward(t){return t.set(0,0,-1).applyQuaternion(this.group.quaternion)}muzzle(t,e){return e.copy(this.muzzleLocal[t]).applyQuaternion(this.group.quaternion).add(this.group.position)}update(t,e,n,i,r,a){this.time+=t,this.invuln>0&&(this.invuln=Math.max(0,this.invuln-t)),r&&!this.dead&&this._integrate(t,e,n,i,a||{});const o=n.heightAt(this.group.position.x,this.group.position.z),c=this.group.position.y-o;return this._visuals(t,e,c),this.group.updateMatrixWorld(!0),{agl:c,ground:o,impact:this._impact||0}}_integrate(t,e,n,i,r){this._impact=0;const a=this.difficulty||En.easy,o=52*(1+this.upgrades.thrusters*.22),c=e.boost&&e.vertical>=0;this.yaw+=e.lookX*(a.lookSens/.00225)+e.yawStick*a.yawRate*t;const l=Math.abs(e.lookY)>5e-5||Math.abs(e.pitchStick)>.05;this.pitch-=e.lookY*(a.lookSens/.00225)*.78+e.pitchStick*a.pitchRate*t,this.pitch=Dt(this.pitch,-.72,.86),l||(this.pitch+=(0-this.pitch)*(1-Math.exp(-a.autoLevel*t)));const h=Dt(-e.yawStick*.48-e.strafe*.28-e.lookX*6.2,-.62,.62),u=a.autoLevel*.85;this.roll+=(h-this.roll)*(1-Math.exp(-u*t)),Math.abs(e.yawStick)<.08&&Math.abs(e.strafe)<.08&&Math.abs(e.lookX)<4e-4&&(this.roll+=(0-this.roll)*(1-Math.exp(-a.autoLevel*.7*t))),this.group.rotation.x=this.pitch,this.group.rotation.y=-this.yaw,this.group.rotation.z=this.roll,this.forward(this._forward),this._right.set(1,0,0).applyQuaternion(this.group.quaternion);const d=c?2.05:1;this.velocity.addScaledVector(this._forward,e.throttle*o*d*t),this.velocity.addScaledVector(this._right,e.strafe*o*.7*t);const f=6.6;this.velocity.y-=f*t;const g=48*(1+this.upgrades.thrusters*.18);this.velocity.y+=e.vertical*g*t,c&&(this.velocity.y+=10*t);const _=Math.abs(e.throttle)>.08||Math.abs(e.strafe)>.08||c,m=_?a.linDampMove:a.linDampIdle,p=Math.exp(-m*t);if(this.velocity.x*=p,this.velocity.z*=p,this.velocity.y*=Math.exp(-a.vertDamp*t),!_&&Math.abs(e.vertical)<.08){const H=Math.hypot(this.velocity.x,this.velocity.z);if(H>.001){const X=Math.min(H,(a.id==="easy"?26:a.id==="standard"?12:4)*t);this.velocity.x-=this.velocity.x/H*X,this.velocity.z-=this.velocity.z/H*X}Math.hypot(this.velocity.x,this.velocity.z)<(a.id==="easy"?1.8:.55)&&(this.velocity.x=0,this.velocity.z=0)}const E=c?92+this.upgrades.thrusters*6:50+this.upgrades.thrusters*4,w=Math.hypot(this.velocity.x,this.velocity.z);if(w>E){const H=E/w;this.velocity.x*=H,this.velocity.z*=H}const M=(this.hoverLock||a.alwaysHover)&&Math.abs(e.vertical)<.15&&!c;if(!M)this.captureHover=!0;else if(this.captureHover){const H=n.heightAt(this.group.position.x,this.group.position.z);this.hoverAgl=Dt(this.group.position.y-H,6,90),this.captureHover=!1}const R=r.pad;if(R&&a.padAssist>0&&!this.landed){const H=R.padX-this.group.position.x,X=R.padZ-this.group.position.z,W=Math.hypot(H,X),Z=this.group.position.y-n.heightAt(this.group.position.x,this.group.position.z);if(W<a.padRadius&&Z<28&&e.vertical<-.05){const G=a.padAssist*(1-W/a.padRadius);this.velocity.x+=H*G*2.4*t,this.velocity.z+=X*G*2.4*t,this.velocity.y<-6&&(this.velocity.y+=18*G*t),this.hoverAgl=Math.min(this.hoverAgl,Math.max(8,Z))}}this.group.position.addScaledVector(this.velocity,t);const b=this.group.position.x,A=this.group.position.z;if(i)for(let H=0;H<i.length;H++){const X=i[H],W=b-X.x,Z=A-X.z,G=Math.hypot(W,Z);if(G<X.r&&G>.001&&this.group.position.y<X.top){const st=X.r-G;this.group.position.x+=W/G*st,this.group.position.z+=Z/G*st}}const C=n.heightAt(this.group.position.x,this.group.position.z),S=this.group.position.y-C;if(S<a.cushionAlt&&this.velocity.y<0&&!this.landed){const H=1-S/a.cushionAlt;this.velocity.y+=a.cushion*H*t,this.velocity.y<-10&&(this.velocity.y*=Math.exp(-a.cushion*.08*t))}if(M&&S<160&&!this.landed){const H=this.hoverAgl-S;this.velocity.y+=f*t,this.velocity.y+=(H*11.5-this.velocity.y*6.2)*t}const v=2.35;if(this.group.position.y<=C+v){const H=Math.max(0,-this.velocity.y);this.group.position.y=C+v,this.velocity.y=Math.max(0,this.velocity.y),this._impact=H;const X=a.id==="easy"?12:a.id==="standard"?9:8;Math.hypot(this.velocity.x,this.velocity.z)<X&&e.throttle<=.1&&!c&&e.vertical<=0&&H<a.hardLand+10?(this.velocity.x*=Math.exp(-8*t),this.velocity.z*=Math.exp(-8*t),this.landed=!0,Math.hypot(this.velocity.x,this.velocity.z)<.35&&(this.velocity.x=0,this.velocity.z=0)):(this.landed=!1,this.velocity.x*=Math.exp(-1.4*t),this.velocity.z*=Math.exp(-1.4*t)),this.landed&&(e.vertical>.2||c||e.throttle>.2)&&(this.landed=!1,this.hoverAgl=14,this.captureHover=!1)}else this.landed=!1;const k=1-this.upgrades.armor*.08;if(this._impact>a.hardLand&&this.applyDamage((this._impact-a.hardLand)*1.55*k),this.shieldDelay>0)this.shieldDelay-=t;else if(!this.dead){const H=5+this.upgrades.shields*2.4;this.shield=Math.min(this.shieldMax,this.shield+H*t)}const B=this.landed?.08:.38;this.engine=Dt(B+Math.abs(e.throttle)*.55+(c?.7:0)+Math.abs(e.vertical)*.4,0,1.7)}_visuals(t,e,n){!this.engine&&this.engine!==0&&(this.engine=.3);const i=.86+Math.random()*.28,r=(.28+this.engine*2.35)*i,a=.68+this.engine*.58;this.plumeL.scale.set(a,r,a),this.plumeR.scale.set(a,r,a),this.coreL.scale.set(a*.45,r*.72,a*.45),this.coreR.scale.set(a*.45,r*.72,a*.45);const o=e&&e.boost;this.plumeMat.color.setRGB(o?1.35:.28,o?.78:1.5,o?.3:2.55),this.nozzleMat.color.setRGB(o?1.55:.22,o?.92:1.15,o?.32:1.85),this.intakeMat.color.setRGB(.2+this.engine*.25,1.1+this.engine*.4,1.8+this.engine*.5);const c=Dt(1-(n-3)/24,0,1),l=this.landed?.12:0;for(const g of this.legs){const _=g.userData.side,m=g.userData.front,p=1-c;g.rotation.z=-_*(.18+p*1.08),g.rotation.x=-m*p*.52,g.position.y=-.42-l}this.shieldMat.opacity=this.shieldFlash*.5,this.shieldFlash=Math.max(0,this.shieldFlash-t*1.7);const h=1+Math.sin(this.time*28)*this.shieldFlash*.03;this.shieldMesh.scale.setScalar(h);const u=Math.sin(this.time*5.5)>0;this.navRed.visible=u,this.navGreen.visible=!u||this.engine>.5;const d=Math.sin(this.time*9.5)>.72;this.strobe.visible=d,this.strobeTail.visible=Math.sin(this.time*7.2+1.2)>.55;const f=Dt(1-n/42,0,1);if(this.spot.intensity=f*(32+this.engine*54),e){const g={up:e.vertical>.2||e.boost?1:0,down:e.vertical<-.2?1:0,left:e.strafe<-.2?1:0,right:e.strafe>.2?1:0,yawL:e.yawStick<-.2||e.lookX<-.01?1:0,yawR:e.yawStick>.2||e.lookX>.01?1:0};for(const _ of this.rcs){const m=g[_.userData.key]||0;_.material.opacity=m?.75+Math.random()*.25:0,_.scale.setScalar(m?.8+Math.random()*.5:.2)}}}}const Tl=[8319231,16756794,16766314,9358335,16742972,11993048,6547412,13088511];function O0(s){const t=document.createElement("canvas");t.width=t.height=128;const e=t.getContext("2d");e.fillStyle="#070b10",e.fillRect(0,0,128,128);for(let i=8;i<120;i+=16)for(let r=8;r<120;r+=14)Math.random()>.22&&(e.fillStyle=Math.random()>.55?"#ffd7a8":s,e.fillRect(r,i,8,10));const n=new $i(t);return n.colorSpace=ve,n}function B0(s){const t=document.createElement("canvas");t.width=512,t.height=128;const e=t.getContext("2d");e.clearRect(0,0,512,128),e.fillStyle="rgba(3, 10, 14, 0.62)",e.fillRect(36,28,440,72),e.strokeStyle="rgba(150, 236, 255, 0.9)",e.lineWidth=4,e.strokeRect(36,28,440,72),e.fillStyle="#e7fbff",e.font='700 40px "Share Tech Mono", ui-monospace, monospace',e.textAlign="center",e.textBaseline="middle",e.fillText(s,256,66);const n=new $i(t);n.colorSpace=ve;const i=new hr({map:n,transparent:!0,depthWrite:!1}),r=new eo(i);return r.position.y=24,r.scale.set(22,5.5,1),r}const z0=`
  varying vec3 vN;
  varying vec3 vW;
  void main() {
    vec4 w = modelMatrix * vec4(position, 1.0);
    vW = w.xyz;
    vN = normalize(mat3(modelMatrix) * normal);
    gl_Position = projectionMatrix * viewMatrix * w;
  }
`,k0=`
  varying vec3 vN;
  varying vec3 vW;
  uniform vec3 uColor;
  uniform vec3 uCam;
  uniform float uDistress;
  uniform float uPulse;
  void main() {
    vec3 V = normalize(uCam - vW);
    float fres = pow(1.0 - max(dot(normalize(vN), V), 0.0), 1.7);
    vec3 warn = mix(uColor, vec3(1.0, 0.18, 0.08), uDistress);
    float alpha = 0.06 + fres * 0.62 + uDistress * uPulse * 0.18;
    vec3 col = warn * (0.25 + fres * 1.65 + uDistress * uPulse);
    gl_FragColor = vec4(col, alpha);
  }
`;function re(s,t,e,n,i,r,a=0,o=0,c=0){const l=new nt(t,e);return l.position.set(n,i,r),l.rotation.set(a,o,c),l.castShadow=!0,l.receiveShadow=!0,s.add(l),l}function H0(s,t){const e=new Ye;e.position.set(s.padX-s.x,.08,s.padZ-s.z);const n=new nt(new ae(12.5,12.8,.18,40),new Zt({color:1712424,metalness:.7,roughness:.42,emissive:t,emissiveIntensity:.18}));n.receiveShadow=!0,e.add(n);const i=new nt(new pn(11.2,.18,8,40),new kt({color:new Q(t).multiplyScalar(1.4),toneMapped:!1}));i.rotation.x=Math.PI/2,i.position.y=.16,e.add(i);const r=new nt(new so(3.2,4.4,4),new kt({color:t,side:Ue,toneMapped:!1}));r.rotation.x=-Math.PI/2,r.rotation.z=Math.PI/4,r.position.y=.2,e.add(r);const a=new oe(.28,8,8),o=[];for(let c=0;c<10;c++){const l=c/10*Math.PI*2,h=new nt(a,new kt({color:new Q(t).multiplyScalar(1.8),toneMapped:!1}));h.position.set(Math.cos(l)*12.2,.45,Math.sin(l)*12.2),e.add(h),o.push(h)}return s.padMats={disc:n.material,ring:i.material,lamps:o},e}function G0(s,t,e,n,i){const r=new Zt({color:791064,emissive:16777215,emissiveMap:O0(t===5?"#d8ffe8":"#9be7ff"),emissiveIntensity:1.6,roughness:.35,metalness:.2});if(t===0)re(s,new ut(4.2,5.5,4.2),r,0,3.1,0),re(s,new ut(2.2,3.2,2.2),n,-3.2,1.8,1.4),re(s,new ut(6.5,1.4,2.2),i,4.5,.8,-2);else if(t===1){re(s,new ae(1.3,1.5,3.2,12),n,-2.5,1.7,1),re(s,new ae(1.1,1.2,2.4,12),n,2.4,1.3,-1.2);const a=re(s,new ae(.12,.18,16,8),i,.5,8,-.4);a.castShadow=!0,re(s,new oe(.35,10,10),new kt({color:e,toneMapped:!1}),.5,16.2,-.4),re(s,new ut(3.4,2.2,3.4),r,0,1.4,2.2)}else if(t===2)re(s,new oe(4.2,20,12,0,Math.PI*2,0,Math.PI/2),new Zt({color:13170116,emissive:1654824,emissiveIntensity:.4,transparent:!0,opacity:.35,roughness:.1}),5.5,0,1.5),re(s,new ut(3,2.4,3),r,0,1.4,0),re(s,new ut(5,.3,1.2),i,-4,.4,3);else if(t===3){const a=new Zt({color:1054752,emissive:1454666,emissiveIntensity:.6,metalness:.6,roughness:.3});for(let o=-1;o<=1;o++)re(s,new ut(7.5,.08,2.2),a,o*.2,.6,8+o*2.6,-.7,.2,0);re(s,new ut(3.2,3.4,3.2),r,0,1.9,0)}else if(t===4)re(s,new ut(7,1.6,4),i,0,.9,2),re(s,new ut(.25,.25,8),n,3.2,3.2,1,0,0,.4),re(s,new ut(.2,2.4,.2),n,6.4,1.8,3.6),re(s,new ut(2.4,2.8,2.4),r,-2.2,1.6,-1);else if(t===5){const a=new kt({color:new Q(.8,2.2,1.3),toneMapped:!1});re(s,new ut(1.6,.2,.45),a,0,4.2,6.1),re(s,new ut(.45,.2,1.6),a,0,4.2,6.1),re(s,new ut(4,3,3.2),r,0,1.7,0),re(s,new ut(2.2,1.6,2.2),n,3.4,.9,-1.5)}else if(t===6){const a=[3819092,9067058,2899526,5591626];for(let o=0;o<4;o++)re(s,new ut(2.4,1.5,1.3),new Zt({color:a[o],metalness:.5,roughness:.5}),-6+o*1.6,.8,4.5),re(s,new ut(2.2,1.2,1.2),new Zt({color:a[(o+1)%4],metalness:.5,roughness:.55}),3,.7+o%2*1.2,-4);re(s,new ut(3,3.6,3),r,0,2,0)}else{re(s,new ut(3.4,2.6,3.4),r,0,1.5,0);for(let o=0;o<3;o++)re(s,new ae(.05,.07,8+o,6),i,-2+o*2.1,4+o*.4,-2);re(s,new ae(1.6,1.6,.12,16),n,4.5,3.2,2.4,.6,.4,0).scale.set(1,.4,1)}}function V0(s){const t=Tl[s.variant%Tl.length],e=new Ye;e.position.set(s.x,s.groundY,s.z);const n=new Zt({color:10134446,metalness:.72,roughness:.38}),i=new Zt({color:2106926,metalness:.55,roughness:.5}),r=new nt(new zn(12.4,32),new Zt({color:1185564,metalness:.4,roughness:.7}));r.rotation.x=-Math.PI/2,r.position.y=.02,r.receiveShadow=!0,e.add(r),G0(e,s.variant,t,n,i);const a=s.variant===0?13.5:11.5,o=new Me({uniforms:{uColor:{value:new Q(t)},uCam:{value:new P},uDistress:{value:0},uPulse:{value:0}},vertexShader:z0,fragmentShader:k0,transparent:!0,depthWrite:!1,side:Ue}),c=new nt(new oe(a,36,20,0,Math.PI*2,0,Math.PI/2),o);c.position.y=.05,c.renderOrder=2,e.add(c);const l=new nt(new pn(a,.22,8,40),new Zt({color:14147044,metalness:.8,roughness:.3}));l.rotation.x=Math.PI/2,l.position.y=.2,e.add(l);const h=new nt(new oe(.42,12,12),new kt({color:new Q(.6,2.2,2),toneMapped:!1}));h.position.set(a*.72,8.5,0),e.add(h);const u=new nt(new ae(.06,.08,8.5,6),i);u.position.set(a*.72,4.2,0),e.add(u);const d=new lr(t,0,36,2);d.position.set(0,6,0),e.add(d);const f=new lr(t,0,28,2);f.position.copy(h.position),e.add(f);const g=B0(s.name);return e.add(g),e.add(H0(s,t)),s.group=e,s.domeMat=o,s.beacon=h,s.light=d,s.beaconLight=f,s.label=g,s.accent=t,s.radius=a,e}const W0={hauler:16756794,satellite:9358335,rover:8257448,pod:16743050,crystal:10485759};function X0(){return{metal:new Zt({color:5918792,metalness:.58,roughness:.58}),dark:new Zt({color:2235418,metalness:.42,roughness:.7}),rust:new Zt({color:6961704,metalness:.4,roughness:.72}),panel:new Zt({color:1714232,metalness:.55,roughness:.32,emissive:1056816,emissiveIntensity:.45}),ice:new kt({color:new Q(.55,2.4,2.8),toneMapped:!1})}}function ue(s,t,e,n,i,r,a=0,o=0,c=0){const l=new nt(t,e);return l.position.set(n,i,r),l.rotation.set(a,o,c),l.castShadow=!0,l.receiveShadow=!0,s.add(l),l}function q0(s,t){ue(s,new ut(8.4,1.5,2.8),t.metal,0,.45,0,0,0,.22),ue(s,new ut(2.4,1.2,2.1),t.dark,-4.2,.2,.35,0,0,.55),ue(s,new ut(2.2,1.1,1.8),t.rust,3.6,.7,-.4,.2,.3,-.4),ue(s,new ut(1.6,1.4,1.6),t.metal,1.2,1.15,.8,.4,.2,.1),ue(s,new ut(.12,1.8,1.3),t.dark,3.1,1.4,0,0,0,-.5),ue(s,new ae(.35,.4,1.4,8),t.dark,-1.4,.2,1.5,.8,0,.4)}function Y0(s,t){ue(s,new ut(1.6,1.2,1.6),t.metal,0,.7,0,.3,.4,.2),ue(s,new ae(1.7,1.7,.1,16),t.panel,1.8,1.1,.2,.9,.2,.3),ue(s,new ut(3.4,.06,1.3),t.panel,-2.1,.85,.4,.2,.5,-.4),ue(s,new ut(3.1,.06,1.2),t.panel,2.4,.4,-.8,-.5,-.2,.6),ue(s,new ae(.06,.08,2.4,6),t.dark,.2,1.8,-.3,.4,0,.2),ue(s,new oe(.22,8,8),t.ice,.2,2.9,-.6)}function $0(s,t){ue(s,new ut(3.4,.7,2.1),t.metal,0,.55,0,.15,.3,.35),ue(s,new ut(1.3,.7,1.4),t.dark,-.6,1.05,.1,.2,0,.2);const e=new ae(.48,.48,.28,10);ue(s,e,t.dark,-1.2,.35,1.15,0,0,Math.PI/2),ue(s,e,t.dark,1.15,.28,1.05,.4,0,Math.PI/2),ue(s,e,t.dark,-1.05,.55,-1.1,.8,.2,1.2),ue(s,new ae(.05,.07,1.8,6),t.metal,.8,1.5,-.2,.5,0,.3)}function K0(s,t){ue(s,new ae(.85,.95,2.6,12),t.rust,0,.7,0,.9,.2,.4),ue(s,new oe(.88,12,10),t.metal,.9,.55,.7),ue(s,new ut(.7,.18,.7),t.dark,-1.1,.2,-.4,.3,.4,0),ue(s,new pn(.7,.08,8,14),t.metal,.1,.85,.1,.9,0,.3)}function Z0(s,t){ue(s,new gs(1.5,0),t.dark,0,.4,0,.4,.6,.2),ue(s,new gs(.9,0),t.metal,1.3,.25,.6,.2,1.1,.4),ue(s,new io(.7,0),t.dark,-1.1,.2,-.5,.5,.3,.8)}function j0(s,t){const e=new Ye;e.position.set(s.x,s.groundY,s.z),e.rotation.y=t;const n=X0(),i=s.kind||"hauler";i==="satellite"?Y0(e,n):i==="rover"?$0(e,n):i==="pod"?K0(e,n):i==="crystal"?Z0(e,n):q0(e,n);const r=new Ye,a=new ur(.5,0),o=i==="crystal"?7:3;for(let f=0;f<o;f++){const g=new nt(a,n.ice);g.position.set((f-o/2)*.55,.85+f%2*.4,f%3*.32),g.rotation.set(f,f*.6,.2),g.scale.setScalar(.55+f%3*.22),r.add(g)}e.add(r);const c=new nt(new oe(.55,8,8),new kt({color:new Q(.35,.32,.3),transparent:!0,opacity:.28,depthWrite:!1}));c.position.set(.4,1.6,.2),e.add(c);const l=W0[i]||10485759,h=new nt(new ae(.18,.55,48,10,1,!0),new kt({color:new Q(l).multiplyScalar(1.6),transparent:!0,opacity:.38,blending:Ne,depthWrite:!1,side:Ue,toneMapped:!1}));h.position.y=24,e.add(h);const u=new nt(new oe(.38,10,10),new kt({color:new Q(l).multiplyScalar(2.1),toneMapped:!1}));u.position.y=2.4,e.add(u);const d=new lr(l,0,22,2);return d.position.set(0,2.2,0),e.add(d),s.group=e,s.crystals=r,s.light=d,s.beam=h,s.cap=u,s.smoke=c,s.beaconColor=l,e}class J0{constructor(t,e){this.colonies=e.colonies,this.wrecks=e.wrecks,this.waypoint=null,this._cam=new P;for(const i of this.colonies)t.add(V0(i));this.wrecks.forEach((i,r)=>t.add(j0(i,r*.7)));const n=new ae(.22,.22,1,10,1,!0);n.translate(0,.5,0),this.beam=new nt(n,new kt({color:new Q(.5,2.2,2.8),transparent:!0,opacity:.35,blending:Ne,depthWrite:!1,side:Ue,toneMapped:!1})),this.beam.visible=!1,this.beam.frustumCulled=!1,t.add(this.beam),this._dir=new P,this._up=new P(0,1,0)}padUnder(t,e){let n=null,i=13;for(const r of this.colonies){const a=Math.hypot(t-r.padX,e-r.padZ);a<i&&(i=a,n=r)}return n}nearestWreck(t,e,n){let i=null,r=n;for(const a of this.wrecks){if(a.salvaged||a.active===!1)continue;const o=Math.hypot(t-a.x,e-a.z);o<r&&(r=o,i=a)}return i}update(t,e,n){const i=performance.now()*.001;this._cam.copy(e.position);for(const r of this.colonies){n&&(r.o2=Math.max(0,r.o2-r.rates.o2*t),r.power=Math.max(0,r.power-r.rates.power*t),r.supplies=Math.max(0,r.supplies-r.rates.supplies*t));const a=Math.min(r.o2,r.power,r.supplies);r.distress=Dt(1-a/100,0,1),r.failed=a<=0;const o=.5+.5*Math.sin(i*(1.2+r.distress*7)+r.x);r.domeMat.uniforms.uCam.value.copy(this._cam),r.domeMat.uniforms.uDistress.value=r.distress,r.domeMat.uniforms.uPulse.value=o;const c=Math.hypot(e.position.x-r.x,e.position.z-r.z),l=c<260,h=new Q(r.accent),u=new Q(16722456),d=h.clone().lerp(u,r.distress);r.beacon.material.color.copy(d).multiplyScalar(r.failed?.4:1.6+o*r.distress),r.light.color.copy(d),r.beaconLight.color.copy(d),r.light.intensity=l?r.failed?4:36*(1-r.distress*.45):0,r.beaconLight.intensity=l?r.failed?6*o:18+o*10:r.distress>.45?10:0;const f=Dt(c*.045,8,26);if(r.label.scale.set(f*4,f,1),r.padMats){const g=c<80;r.padMats.disc.emissive.set(g?3801008:r.accent),r.padMats.disc.emissiveIntensity=g?.45:.16+r.distress*.3}}for(const r of this.wrecks){const a=r.active!==!1&&!r.salvaged;if(r.group&&(r.group.visible=r.active!==!1),a){r.crystals.rotation.y+=t*.6,r.crystals.visible=!0;const o=Math.hypot(e.position.x-r.x,e.position.z-r.z),c=.55+.45*Math.sin(i*3.2+r.x);r.light.intensity=o<420?10+c*10:4,r.beam&&(r.beam.visible=!0,r.beam.material.opacity=.22+c*.28,r.beam.rotation.y+=t*.4),r.cap&&(r.cap.visible=!0,r.cap.scale.setScalar(.9+c*.25)),r.smoke&&(r.smoke.position.y=1.5+Math.sin(i*1.4+r.z)*.25,r.smoke.material.opacity=.18+c*.12)}else r.crystals&&(r.crystals.visible=!1),r.light&&(r.light.intensity=0),r.beam&&(r.beam.visible=!1),r.cap&&(r.cap.visible=!r.salvaged&&r.active!==!1)}}setBeam(t,e,n){if(this.beam.visible=n,!n)return;this._dir.copy(e).sub(t);const i=this._dir.length();if(i<.1){this.beam.visible=!1;return}this.beam.position.copy(t),this.beam.quaternion.setFromUnitVectors(this._up,this._dir.multiplyScalar(1/i)),this.beam.scale.set(1,i,1),this.beam.material.opacity=.25+Math.sin(performance.now()*.02)*.1}}const Qr=`
  varying vec3 vObj;
  varying vec3 vWorld;
  varying vec3 vNormalW;
  void main() {
    vObj = position;
    vec4 w = modelMatrix * vec4(position, 1.0);
    vWorld = w.xyz;
    vNormalW = normalize(mat3(modelMatrix) * normal);
    gl_Position = projectionMatrix * viewMatrix * w;
  }
`,Q0=`
  varying vec3 vObj;
  varying vec3 vWorld;
  varying vec3 vNormalW;
  uniform vec3 uSun;
  uniform vec3 uCam;
  uniform float uTime;

  float hash3(vec3 p) {
    p = fract(p * 0.3183099 + vec3(0.11, 0.17, 0.13));
    p *= 17.0;
    return fract(p.x * p.y * p.z * (p.x + p.y + p.z));
  }
  float noise3(vec3 p) {
    vec3 i = floor(p);
    vec3 f = fract(p);
    f = f * f * (3.0 - 2.0 * f);
    return mix(
      mix(mix(hash3(i), hash3(i + vec3(1.0, 0.0, 0.0)), f.x),
          mix(hash3(i + vec3(0.0, 1.0, 0.0)), hash3(i + vec3(1.0, 1.0, 0.0)), f.x), f.y),
      mix(mix(hash3(i + vec3(0.0, 0.0, 1.0)), hash3(i + vec3(1.0, 0.0, 1.0)), f.x),
          mix(hash3(i + vec3(0.0, 1.0, 1.0)), hash3(i + vec3(1.0, 1.0, 1.0)), f.x), f.y),
      f.z);
  }
  float fbm(vec3 p) {
    float v = 0.0;
    float a = 0.5;
    for (int i = 0; i < 5; i++) {
      v += a * noise3(p);
      p = p * 2.03 + vec3(1.7, 9.2, 2.4);
      a *= 0.5;
    }
    return v;
  }

  void main() {
    vec3 sp = normalize(vObj);
    float cont = fbm(sp * 2.15 + vec3(1.4, 0.2, 2.2));
    float detail = fbm(sp * 6.4 + vec3(4.0));
    float land = smoothstep(0.455, 0.57, cont);
    float coast = smoothstep(0.44, 0.5, cont) * (1.0 - land);
    float ice = smoothstep(0.62, 0.9, abs(sp.y));
    ice *= smoothstep(0.35, 0.7, fbm(sp * 3.0 + 4.0));
    vec3 deep = vec3(0.012, 0.045, 0.13);
    vec3 shallow = vec3(0.05, 0.28, 0.38);
    vec3 ocean = mix(deep, shallow, smoothstep(0.36, 0.52, cont));
    vec3 lowland = vec3(0.09, 0.24, 0.09);
    vec3 dry = vec3(0.40, 0.32, 0.18);
    vec3 forest = vec3(0.07, 0.18, 0.08);
    vec3 ground = mix(lowland, dry, smoothstep(0.4, 0.75, detail));
    ground = mix(ground, forest, smoothstep(0.55, 0.8, 1.0 - detail) * land);
    vec3 albedo = mix(ocean, ground, land);
    albedo = mix(albedo, vec3(0.16, 0.42, 0.4), coast);
    albedo = mix(albedo, vec3(0.9, 0.93, 0.96), ice);

    float clouds = fbm(sp * 3.6 + vec3(uTime * 0.008, uTime * 0.003, -uTime * 0.005));
    float cloud = smoothstep(0.56, 0.76, clouds);
    albedo = mix(albedo, vec3(0.9, 0.93, 0.97), cloud * 0.28);

    float ndl = dot(sp, normalize(uSun));
    float day = smoothstep(-0.12, 0.28, ndl);
    float wrap = day * 1.15 + 0.035;

    vec3 viewDir = normalize(uCam - vWorld);
    vec3 halfV = normalize(normalize(uSun) + viewDir);
    float spec = pow(max(dot(sp, halfV), 0.0), 55.0) * day * (1.0 - land) * (1.0 - cloud) * 0.85;

    float cities = pow(land, 1.5) * (1.0 - ice) * smoothstep(0.62, 0.86, noise3(sp * 26.0));
    float cityB = smoothstep(0.72, 0.92, noise3(sp * 48.0 + 3.0));
    vec3 night = vec3(1.0, 0.72, 0.38) * cities * (0.35 + cityB) * (1.0 - day) * 2.4;

    float fres = pow(1.0 - max(dot(sp, viewDir), 0.0), 2.2);
    vec3 atm = vec3(0.38, 0.64, 1.0) * fres * (0.18 + day * 0.72);

    vec3 color = albedo * wrap + vec3(spec) + night + atm;
    gl_FragColor = vec4(color, 1.0);
  }
`,tg=`
  varying vec3 vObj;
  varying vec3 vWorld;
  varying vec3 vNormalW;
  uniform vec3 uSun;
  uniform vec3 uCam;
  void main() {
    vec3 sp = normalize(vNormalW);
    vec3 viewDir = normalize(uCam - vWorld);
    float fres = pow(1.0 - abs(dot(normalize(vNormalW), viewDir)), 2.35);
    float lit = smoothstep(-0.25, 0.55, dot(sp, normalize(uSun)));
    vec3 glow = mix(vec3(1.0, 0.42, 0.22), vec3(0.32, 0.58, 1.0), lit);
    float alpha = fres * (0.28 + lit * 0.72);
    gl_FragColor = vec4(glow * (1.1 + fres), alpha);
  }
`;function eg(){return new Me({transparent:!0,depthWrite:!1,blending:Ne,uniforms:{},vertexShader:`
      attribute float aSize;
      attribute float aBright;
      attribute vec3 aColor;
      varying float vBright;
      varying vec3 vColor;
      void main() {
        vBright = aBright;
        vColor = aColor;
        vec4 mv = modelViewMatrix * vec4(position, 1.0);
        gl_PointSize = aSize;
        gl_Position = projectionMatrix * mv;
      }
    `,fragmentShader:`
      varying float vBright;
      varying vec3 vColor;
      void main() {
        vec2 p = gl_PointCoord - 0.5;
        float d = length(p);
        if (d > 0.5) discard;
        float core = smoothstep(0.5, 0.0, d);
        float spike = smoothstep(0.18, 0.0, abs(p.x)) * smoothstep(0.5, 0.05, abs(p.y));
        spike += smoothstep(0.18, 0.0, abs(p.y)) * smoothstep(0.5, 0.05, abs(p.x));
        float alpha = core * 0.85 + spike * 0.55;
        gl_FragColor = vec4(vColor * vBright, alpha);
      }
    `})}function ng(){const s=co(6275),t=8600,e=new Float32Array(t*3),n=new Float32Array(t*3),i=new Float32Array(t),r=new Float32Array(t),a=ii.clone().normalize(),o=new P(.22,.62,.75).normalize();let c=0,l=0;for(;c<t&&l<t*8;){l++;const d=Math.acos(2*s()-1),f=s()*Math.PI*2,g=new P(Math.sin(d)*Math.cos(f),Math.cos(d),Math.sin(d)*Math.sin(f)),_=c>4200;if(_&&Math.abs(g.dot(o))>.16+s()*.08||g.dot(a)>.955)continue;const m=12500;e[c*3]=g.x*m,e[c*3+1]=g.y*m,e[c*3+2]=g.z*m;const p=s();p>.92?(n[c*3]=1,n[c*3+1]=.86,n[c*3+2]=.7):p>.8?(n[c*3]=.75,n[c*3+1]=.86,n[c*3+2]=1):(n[c*3]=.92,n[c*3+1]=.95,n[c*3+2]=1);const E=_?.25+s()*.45:s();i[c]=(E>.97?3.1:E>.85?2.05:1.28)*(_?.85:1),r[c]=_?.4+E*.55:.55+E*1.5,c++}const h=new Re;h.setAttribute("position",new xe(e.subarray(0,c*3),3)),h.setAttribute("aColor",new xe(n.subarray(0,c*3),3)),h.setAttribute("aSize",new xe(i.subarray(0,c),1)),h.setAttribute("aBright",new xe(r.subarray(0,c),1));const u=new oc(h,eg());return u.frustumCulled=!1,u.renderOrder=-10,u.name="stars",u}function ig(){const s=new oe($r,96,64),t=new Me({uniforms:{uSun:{value:Cn.clone()},uCam:{value:new P},uTime:{value:0}},vertexShader:Qr,fragmentShader:Q0}),e=new nt(s,t);e.position.copy(ii),e.name="earth";const n=new oe($r*1.055,64,48),i=new Me({uniforms:{uSun:{value:Cn.clone()},uCam:{value:new P}},vertexShader:Qr,fragmentShader:tg,transparent:!0,depthWrite:!1,blending:Ne,side:Pn}),r=new nt(n,i);r.position.copy(ii),r.renderOrder=1,r.name="atmosphere";const a=new oe($r*1.018,64,48),o=new Me({uniforms:{uSun:{value:Cn.clone()},uCam:{value:new P},uTime:{value:0}},vertexShader:Qr,fragmentShader:`
      varying vec3 vObj;
      varying vec3 vWorld;
      varying vec3 vNormalW;
      uniform vec3 uSun;
      uniform vec3 uCam;
      uniform float uTime;
      float hash3(vec3 p) {
        p = fract(p * 0.3183099 + vec3(0.11, 0.17, 0.13));
        p *= 17.0;
        return fract(p.x * p.y * p.z * (p.x + p.y + p.z));
      }
      float noise3(vec3 p) {
        vec3 i = floor(p);
        vec3 f = fract(p);
        f = f * f * (3.0 - 2.0 * f);
        return mix(
          mix(mix(hash3(i), hash3(i + vec3(1.0, 0.0, 0.0)), f.x),
              mix(hash3(i + vec3(0.0, 1.0, 0.0)), hash3(i + vec3(1.0, 1.0, 0.0)), f.x), f.y),
          mix(mix(hash3(i + vec3(0.0, 0.0, 1.0)), hash3(i + vec3(1.0, 0.0, 1.0)), f.x),
              mix(hash3(i + vec3(0.0, 1.0, 1.0)), hash3(i + vec3(1.0, 1.0, 1.0)), f.x), f.y),
          f.z);
      }
      float fbm(vec3 p) {
        float v = 0.0;
        float a = 0.5;
        for (int i = 0; i < 5; i++) {
          v += a * noise3(p);
          p = p * 2.05 + vec3(1.7, 9.2, 2.4);
          a *= 0.5;
        }
        return v;
      }
      void main() {
        vec3 sp = normalize(vObj);
        float n = fbm(sp * 3.8 + vec3(uTime * 0.018, uTime * 0.006, -uTime * 0.011));
        float n2 = fbm(sp * 8.0 + vec3(2.0, uTime * 0.03, 1.0));
        float cloud = smoothstep(0.5, 0.74, n) * 0.85 + smoothstep(0.66, 0.88, n2) * 0.3;
        vec3 viewDir = normalize(uCam - vWorld);
        float ndl = dot(normalize(vNormalW), normalize(uSun));
        float day = smoothstep(-0.15, 0.32, ndl);
        float fres = pow(1.0 - max(dot(normalize(vNormalW), viewDir), 0.0), 2.0);
        vec3 col = vec3(0.92, 0.95, 0.99) * (0.18 + day * 0.95) + vec3(0.4, 0.62, 1.0) * fres * 0.25;
        gl_FragColor = vec4(col, clamp(cloud, 0.0, 0.78));
      }
    `,transparent:!0,depthWrite:!1}),c=new nt(a,o);return c.position.copy(ii),c.renderOrder=1,c.name="earth-clouds",{earth:e,atmo:r,clouds:c,mat:t,atmoMat:i,cloudMat:o}}function sg(){const s=document.createElement("canvas");s.width=s.height=128;const t=s.getContext("2d"),e=t.createRadialGradient(64,64,0,64,64,64);e.addColorStop(0,"rgba(255,255,255,1)"),e.addColorStop(.18,"rgba(255,244,220,0.95)"),e.addColorStop(.42,"rgba(255,186,96,0.35)"),e.addColorStop(1,"rgba(255,140,40,0)"),t.fillStyle=e,t.fillRect(0,0,128,128);const n=new $i(s);n.colorSpace=ve;const i=new hr({map:n,color:new Q(2.4,1.7,1.05),blending:Ne,transparent:!0,depthWrite:!1,toneMapped:!1}),r=new eo(i);return r.position.copy(Cn).multiplyScalar(9800),r.scale.set(520,520,1),r.renderOrder=-5,r.name="sun",r}function rg(s){const t=ng(),{earth:e,atmo:n,clouds:i,mat:r,atmoMat:a,cloudMat:o}=ig(),c=sg();s.add(t,e,i,n,c);const l=new nt(new oe(1,24,16),new kt({color:new Q(.18,.22,.32),transparent:!0,opacity:0,side:Pe,depthWrite:!1}));l.visible=!1,s.add(l);const h=new kr(16773855,5.4);h.name="sun-light",h.castShadow=!0,h.shadow.mapSize.set(2048,2048),h.shadow.bias=-18e-5,h.shadow.normalBias=.045,h.shadow.camera.near=20,h.shadow.camera.far=460;const u=120;h.shadow.camera.left=-u,h.shadow.camera.right=u,h.shadow.camera.top=u,h.shadow.camera.bottom=-u,h.shadow.camera.updateProjectionMatrix(),s.add(h),s.add(h.target);const d=new kr(8300248,.42);d.name="earthshine",d.position.copy(ii),s.add(d),s.add(d.target);const f=new lu(2766928,658192,.22);s.add(f);const g=new kr(10401496,.38);return g.position.set(-.4,.15,-.8),s.add(g),{stars:t,earth:e,clouds:i,atmo:n,sun:c,sunLight:h,earthShine:d,update(_,m){r.uniforms.uCam.value.copy(_.position),r.uniforms.uTime.value=m,a.uniforms.uCam.value.copy(_.position),o.uniforms.uCam.value.copy(_.position),o.uniforms.uTime.value=m,i.rotation.y=m*.012,t.rotation.y=m*.002},follow(_){h.position.set(_.x+Cn.x*200,_.y+Cn.y*200,_.z+Cn.z*200),h.target.position.set(_.x,_.y,_.z),d.target.position.set(_.x,_.y,_.z)}}}function ag(s,t){const n=[new P(1,0,0),new P(-1,0,0),new P(0,1,0),new P(0,-1,0),new P(0,0,1),new P(0,0,-1)],i=ii.clone().normalize(),r=n.map(l=>{const h=document.createElement("canvas");h.width=h.height=32;const u=h.getContext("2d");if(u.fillStyle="#000000",u.fillRect(0,0,32,32),l.dot(Cn)>.55){const g=u.createRadialGradient(16,16,1,16,16,15.36);g.addColorStop(0,"#fff6e8"),g.addColorStop(.25,"#ffc27a"),g.addColorStop(1,"rgba(0,0,0,0)"),u.fillStyle=g,u.fillRect(0,0,32,32)}if(l.dot(i)>.45){const g=u.createRadialGradient(16,16,2,16,16,16);g.addColorStop(0,"#b9dcff"),g.addColorStop(.4,"#1d4f86"),g.addColorStop(1,"rgba(0,0,0,0)"),u.fillStyle=g,u.fillRect(0,0,32,32)}return l.y<-.6&&(u.fillStyle="#2c2b30",u.fillRect(0,0,32,32)),h}),a=new to(r);a.colorSpace=ve,a.needsUpdate=!0;const o=new Ha(s),c=o.fromCubemap(a);return o.dispose(),t.environment=c.texture,t.environmentIntensity=.72,c.texture}const og=[{id:"vesper",name:"VESPER DOME",role:"ORBITAL TRADE HUB",variant:0,o2:88,power:92,supplies:80,rates:[.012,.01,.011],stock:{o2:30,water:18,he3:8,ice:2,meds:12,titanium:10,shield:4,relic:1}},{id:"kite",name:"KITE STATION",role:"HELIUM RELAY",variant:1,o2:34,power:17,supplies:29,rates:[.048,.072,.044],stock:{o2:2,water:2,he3:1,ice:0,meds:1,titanium:1,shield:0,relic:0}},{id:"helios",name:"HELIOS BASIN",role:"AGRICULTURE",variant:2,o2:46,power:41,supplies:19,rates:[.038,.032,.058],stock:{o2:6,water:10,he3:1,ice:0,meds:2,titanium:2,shield:0,relic:0}},{id:"marlowe",name:"MARLOWE CRATER",role:"SOLAR ARRAY",variant:3,o2:24,power:51,supplies:28,rates:[.064,.02,.04],stock:{o2:1,water:3,he3:5,ice:0,meds:2,titanium:3,shield:1,relic:0}},{id:"icarus",name:"ICARUS RIDGE",role:"REGOLITH MINE",variant:4,o2:55,power:22,supplies:36,rates:[.03,.06,.038],stock:{o2:4,water:2,he3:2,ice:7,meds:1,titanium:8,shield:1,relic:0}},{id:"nyx",name:"NYX HOLLOW",role:"TRAUMA WARD",variant:5,o2:20,power:28,supplies:14,rates:[.058,.042,.066],stock:{o2:1,water:1,he3:0,ice:0,meds:4,titanium:1,shield:1,relic:0}},{id:"brack",name:"BRACK ANCHOR",role:"FREIGHT PORT",variant:6,o2:64,power:57,supplies:72,rates:[.026,.022,.018],stock:{o2:16,water:12,he3:6,ice:4,meds:7,titanium:9,shield:3,relic:1}},{id:"sable",name:"SABLE MESA",role:"DEEP SURVEY",variant:7,o2:30,power:25,supplies:27,rates:[.05,.052,.046],stock:{o2:3,water:2,he3:3,ice:1,meds:2,titanium:2,shield:1,relic:1}}],lg=[{x:0,z:0},{x:520,z:280},{x:-180,z:760},{x:-900,z:160},{x:-680,z:-640},{x:140,z:-820},{x:980,z:-240},{x:780,z:690}],Al=["HAULER CINDER","POD OAS-4","ROVER MERRIN","SAT LARK-19","CRYSTAL RIME","BARGE MOTT","HAULER BLUE ASH","POD KITE-2","ROVER DUST","SAT VESPER-7","CRYSTAL HELIOS","HAULER BRACK","POD NYX-9","ROVER ICARUS","SAT SABLE","CRYSTAL MARLOWE","HAULER TETHYS","POD OAS-11","ROVER KEPLER","SAT RELAY-3","CRYSTAL SHADE","HAULER ORCUS"];function cg(s,t){const e=[],n=[[22,34,78],[34,80,190],[8,200,340]];for(const[i,r,a]of n)for(let o=0;o<i;o++){const c=s()*Math.PI*2,l=120+s()*1450,h=r+s()*(a-r),u=Math.cos(c)*l,d=Math.sin(c)*l;t.some(g=>Math.hypot(g.x-u,g.z-d)<h*.9+70)||e.push({x:u,z:d,r:h,depth:h*(.2+s()*.16),reach:h*1.32})}return e}function hg(s,t,e){let n=0;for(let i=0;i<e.length;i++){const r=e[i],a=s-r.x,o=t-r.z;if(a>r.reach||a<-r.reach||o>r.reach||o<-r.reach)continue;const c=a*a+o*o;if(c>r.reach*r.reach)continue;const l=Math.sqrt(c)/r.r;l<1&&(n-=(1-l*l)*r.depth);const h=l-1;n+=Math.exp(-h*h*18)*r.depth*.48}return n}function ug(s,t,e){const n=M0(s*78e-5+3.2,t*78e-5-1.4,5),i=y0(s*.00155+12,t*.00155-4);let r=(n-.42)*78+(i-.38)*34;r+=hg(s,t,e);const a=Ni(.5,.28,n);return r=ln(r,-22+n*8,a*.8),r}function dg(){return og.map((s,t)=>{const e=lg[t],n=Math.hypot(e.x,e.z)||1,i=e.x===0&&e.z===0?0:e.x/n,r=e.x===0&&e.z===0?1:e.z/n;return{...s,rates:{o2:s.rates[0],power:s.rates[1],supplies:s.rates[2]},stock:{...s.stock},x:e.x,z:e.z,padX:e.x+i*36,padZ:e.z+r*36,groundY:0,distress:0}})}function fg(s,t){const e=[];for(let n=0;n<Al.length;n++){let i=0,r=0;for(let c=0;c<80;c++){const l=s()*Math.PI*2,h=140+s()*1220;i=Math.cos(l)*h,r=Math.sin(l)*h;const u=t.some(f=>Math.hypot(f.x-i,f.z-r)<130),d=e.some(f=>Math.hypot(f.x-i,f.z-r)<145);if(!u&&!d)break}const a=wl[n%wl.length],o={...a.loot};a.key==="crystal"&&(o.ice=3+Math.floor(s()*4)),a.key==="hauler"&&s()>.45&&(o.ice=(o.ice||0)+1),e.push({id:`wreck-${n}`,name:Al[n],kind:a.key,x:i,z:r,groundY:0,loot:o,ice:o.ice||0,salvaged:!1,salvageTime:0,active:!0})}return e}function Rl(s,t){const e=s%t;return e<0?e+t:e}function Zs(s,t,e){const n=qe/e,i=s/e,r=t/e,a=Math.floor(i),o=Math.floor(r),c=i-a,l=r-o,h=c*c*(3-2*c),u=l*l*(3-2*l),d=p=>(p%n+n)%n,f=Ge(d(a),d(o)),g=Ge(d(a+1),d(o)),_=Ge(d(a),d(o+1)),m=Ge(d(a+1),d(o+1));return f+(g-f)*h+(_-f)*u+(f-g-_+m)*h*u}function pg(s,t){s=Rl(s,qe),t=Rl(t,qe);let e=(Zs(s,t,32)-.5)*.2;e+=(Zs(s,t,16)-.5)*.09,e+=(Zs(s,t,8)-.5)*.04,e+=(Zs(s,t,4)-.5)*.018;const n=64,i=qe/n,r=Math.floor(s/n),a=Math.floor(t/n),o=c=>(c%i+i)%i;for(let c=-1;c<=1;c++)for(let l=-1;l<=1;l++){const h=o(r+l),u=o(a+c),d=Ge(h+11,u+3);if(d>.62)continue;const f=(h+Ge(h+2,u+8))*n,g=(u+Ge(h+6,u+1))*n;let _=s-f,m=t-g;_-=qe*Math.round(_/qe),m-=qe*Math.round(m/qe);const p=7+Ge(h+4,u+9)*16,E=Math.hypot(_,m)/p;E<1&&(e-=(1-E*E)*(.07+(1-d)*.08));const w=E-1;w>-.4&&w<.55&&(e+=Math.exp(-w*w*22)*.028)}return e}function mg(){const t=new Float32Array(262144);for(let o=0;o<512;o++){const c=o/512*qe;for(let l=0;l<512;l++)t[o*512+l]=pg(l/512*qe,c)}const e=new Uint8Array(512*512*4),n=new Uint8Array(512*512*4),i=new Uint8Array(512*512*4),r=(o,c)=>t[(c+512)%512*512+(o+512)%512];for(let o=0;o<512;o++)for(let c=0;c<512;c++){const l=r(c,o),h=r(c-1,o),u=r(c+1,o),d=r(c,o-1),f=r(c,o+1);let g=(h-u)*11.5,_=(d-f)*11.5,m=qe/512*1.35;const p=Math.hypot(g,_,m)||1;g/=p,_/=p,m/=p;const E=(o*512+c)*4,w=Ge(c,o);let M=128+l*160+(w-.5)*26;M=Dt(M,86,198),e[E]=M,e[E+1]=M-1,e[E+2]=M+3,e[E+3]=255,n[E]=(g*.5+.5)*255,n[E+1]=(_*.5+.5)*255,n[E+2]=(m*.5+.5)*255,n[E+3]=255;const R=Dt(228-Math.max(0,l)*380+(w-.5)*12,90,250);i[E]=i[E+1]=i[E+2]=R,i[E+3]=255}const a=(o,c)=>{const l=new ac(o,512,512,en);return l.colorSpace=c,l.wrapS=l.wrapT=fs,l.magFilter=hn,l.minFilter=Bn,l.anisotropy=8,l.needsUpdate=!0,l.generateMipmaps=!0,l};return{albedo:a(e,ve),normal:a(n,Qe),rough:a(i,Qe)}}function gg(s,t){const e=new ai(Xi,Xi,ls,ls);e.rotateX(-Math.PI/2);const n=e.attributes.position,i=e.attributes.uv,r=new Float32Array(n.count*3),a=new Float32Array(n.count);for(let h=0;h<n.count;h++){const u=n.getX(h),d=n.getZ(h),f=s(u,d);a[h]=f,n.setY(h,f),i.setXY(h,u/qe,d/qe)}const o=ls+1;for(let h=0;h<n.count;h++){n.getX(h),n.getZ(h);const u=h%o,d=h/o|0,f=d*o+Math.max(0,u-1),g=d*o+Math.min(ls,u+1),_=Math.max(0,d-1)*o+u,m=Math.min(ls,d+1)*o+u,p=Math.abs(a[f]-a[g])+Math.abs(a[_]-a[m]),E=a[h],w=Ni(-24,36,E),M=[.42,.43,.46],R=[.86,.83,.78];let b=ln(M[0],R[0],w),A=ln(M[1],R[1],w),C=ln(M[2],R[2],w);const S=Dt(p/10,0,1);b=ln(b,Math.min(1,b+.14),S),A=ln(A,Math.min(1,A+.12),S),C=ln(C,Math.min(1,C+.1),S);const v=.92+Ge(h,h*3)*.12;r[h*3]=b*v,r[h*3+1]=A*v,r[h*3+2]=C*v}e.setAttribute("color",new xe(r,3)),e.computeVertexNormals();const c=new Zt({map:t.albedo,normalMap:t.normal,roughnessMap:t.rough,roughness:1,metalness:.04,vertexColors:!0});c.normalScale.set(1.35,-1.35);const l=new nt(e,c);return l.receiveShadow=!0,l.castShadow=!0,l.name="regolith",l}function _g(s,t,e,n){const i=new gs(1,0),r=new Zt({color:9078400,roughness:.9,metalness:.06}),a=420,o=new eu(i,r,a);o.receiveShadow=!0,o.castShadow=!1;const c=new pe;let l=0;const h=(f,g,_)=>e.some(m=>Math.hypot(m.x-f,m.z-g)<_||Math.hypot(m.padX-f,m.padZ-g)<_),u=(f,g,_,m)=>{if(l>=a||Math.hypot(f,g)>d)return;c.position.set(f,s(f,g)-m,g),c.rotation.set(n()*.6,n()*Math.PI*2,n()*.5),c.scale.set(_*(.7+n()*.6),_*(.45+n()*.5),_*(.7+n()*.7)),c.updateMatrix(),o.setMatrixAt(l,c.matrix);const p=.45+n()*.4;o.setColorAt(l,new Q(p,p*.98,p*.94)),l++},d=1560;for(let f=0;f<t.length&&l<a*.55;f++){const g=t[f],_=g.r>140?7:3;for(let m=0;m<_;m++){const p=n()*Math.PI*2,E=g.r*(.82+n()*.28);u(g.x+Math.cos(p)*E,g.z+Math.sin(p)*E,g.r>140?2.4+n()*2.2:1.1+n(),.35)}}for(;l<a;){const f=n()*Math.PI*2,g=40+n()*1450,_=Math.cos(f)*g,m=Math.sin(f)*g;h(_,m,70)||u(_,m,.8+n()*2.4,.25)}return o.instanceMatrix.needsUpdate=!0,o.instanceColor&&(o.instanceColor.needsUpdate=!0),o.count=l,o}function vg(s){const e=document.createElement("canvas");e.width=e.height=320;const n=e.getContext("2d",{willReadFrequently:!0}),i=n.createImageData(320,320),r=Xi*.86;for(let a=0;a<320;a++){const o=(a/319-.5)*r;for(let c=0;c<320;c++){const l=(c/319-.5)*r,h=s(l,o),u=s(l+18,o),d=s(l,o+18),f=Math.abs(u-h)+Math.abs(d-h),g=Ni(-28,42,h);let _=ln(58,186,g)+Dt(f*4.5,0,36);h<-80&&(_=18),_=Dt(_,0,255);const m=(a*320+c)*4;i.data[m]=_*.78,i.data[m+1]=_*.8,i.data[m+2]=_*.74,i.data[m+3]=255}}return n.putImageData(i,0,0),e}function xg(){const s=new zn(14e3,72),t=new kt({color:65795}),e=new nt(s,t);return e.rotation.x=-Math.PI/2,e.position.y=-230,e.receiveShadow=!1,e}function Mg(){const s=co(f0),t=dg(),e=cg(s,t),n=fg(s,t),i=(u,d)=>ug(u,d,e);for(const u of t)u.groundY=i(u.x,u.z);for(const u of n)u.groundY=i(u.x,u.z);const r=(u,d)=>{let f=i(u,d);for(let _=0;_<t.length;_++){const m=t[_],p=Math.hypot(u-m.x,d-m.z);p<92&&(f=ln(f,m.groundY,Ni(92,52,p)))}for(let _=0;_<n.length;_++){const m=n[_],p=Math.hypot(u-m.x,d-m.z);p<18&&(f=ln(f,m.groundY,Ni(18,7,p)*.7))}const g=Math.max(Math.abs(u),Math.abs(d))/u0;return g>.8&&(f=ln(f,-220,Ni(.8,1.02,g)**2)),f},a=mg(),o=gg(r,a),c=_g(r,e,t,s),l=vg(r),h=xg();return{mesh:o,rocks:c,abyss:h,heightAt:r,colonies:t,wrecks:n,mapCanvas:l,craters:e,sunDir:Cn,earthPos:ii}}const yg={uniforms:{tDiffuse:{value:null},uStrength:{value:.72}},vertexShader:`
    varying vec2 vUv;
    void main() {
      vUv = uv;
      gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
    }
  `,fragmentShader:`
    uniform sampler2D tDiffuse;
    uniform float uStrength;
    varying vec2 vUv;
    void main() {
      vec4 color = texture2D(tDiffuse, vUv);
      vec2 p = vUv * 2.0 - 1.0;
      float v = smoothstep(0.45, 1.2, dot(p, p));
      color.rgb *= mix(1.0, 1.0 - v * 0.62, uStrength);
      gl_FragColor = color;
    }
  `},Sg={throttle:0,strafe:0,vertical:0,boost:!1,lookX:0,lookY:0,yawStick:0,pitchStick:0,fire:!1,missile:!1,tractor:!1};class Eg{constructor(t){this.canvas=t,this.mode="boot",this.ready=!1,this.halt=!1,this.paused=!1,this.mapOpen=!1,this.terminalOpen=!1,this.helpOpen=!1,this.time=0,this.missionTime=0,this.score=0,this.highScore=0,this.credits=320,this.cargo={...bl(),o2:6,water:2,meds:2},this.upgrades={thrusters:0,armor:0,shields:0,weapons:0,cargo:0,tractor:0},this.missiles=8,this.difficultyId=p0(),this.difficulty=En[this.difficultyId],this.combatMode=!1,this.combatCue=!1,this.weapon=1,this.empCd=0,this.stats={rescues:0,revives:0,kills:0,salvage:0,deliveries:0},this.cameraMode=0,this.shake=0,this.heat=0,this.overheated=!1,this.fireCd=0,this.missileCd=0,this.lock=null,this.waypointId="nyx",this.prompt="",this.warning="",this.hitFlash=0,this.radioT=6,this.saveT=12,this.deathT=0,this.pendingPad=null,this.pendingT=0,this.docked=null,this.lastAgl=20,this.glErrors=[],this.glCheck=0,this.debugCtrl=null,this.debugMissile=!1,this.touchOverride=null,this.touchHintOn=!1,this.touchHintFade=0,this._fwd=new P,this._camPos=new P(0,40,80),this._look=new P,this._lookSmooth=new P,this._desired=new P,this._nose=new P(0,1.22,-2.55),this._heading=new P(0,0,-1),this._snapCam=!1,this._lookReady=!1,this.audio=new h0,this.input=new D0(t),this.input.canLock=()=>this.mode==="fly"&&!this.terminalOpen&&!this.mapOpen&&!this.helpOpen&&!this.paused,this.input.onTouchUsed=()=>{this.audio.unlock(),this._fadeTouchHint()};const e=()=>this.audio.unlock();window.addEventListener("pointerdown",e,!0),window.addEventListener("touchstart",e,{capture:!0,passive:!0}),window.addEventListener("keydown",e,!0),this.hud=new R0(this),this._bindUi(),this._syncTouchUi();const n=jr();n&&(this.highScore=Ae(n.highScore,0)),this._refreshMenu()}_bindTap(t,e){if(!t)return;let n=0,i=0;const r=a=>{a&&(a.preventDefault(),a.stopPropagation());const o=performance.now();o-n<450||(n=o,e(a))};t.addEventListener("pointerup",a=>{a.pointerType==="mouse"&&a.button!==0||(i=performance.now(),r(a))}),t.addEventListener("click",a=>{if(performance.now()-i<700){a.preventDefault(),a.stopPropagation();return}r(a)})}_bindUi(){this._bindTap(document.getElementById("btn-launch"),()=>this.startMission(!1)),this._bindTap(document.getElementById("btn-continue"),()=>this.startMission(!0)),document.querySelectorAll("[data-diff]").forEach(t=>{this._bindTap(t,()=>this.setDifficulty(t.dataset.diff))}),this._bindTap(document.getElementById("btn-combat"),()=>this.toggleCombat()),this._bindTap(document.getElementById("btn-cam"),()=>this.cycleCamera()),this._bindTap(document.getElementById("btn-map"),()=>this.toggleMap()),this._bindTap(document.getElementById("btn-tilt"),()=>this.toggleTilt()),this._bindTap(document.getElementById("btn-help"),()=>{this.helpOpen=!this.helpOpen,this.hud.syncChrome(this)}),this._bindTap(document.getElementById("help-close"),()=>{this.helpOpen=!1,this.hud.syncChrome(this)}),this._bindTap(document.getElementById("map-close"),()=>{this.mapOpen=!1,this.hud.syncChrome(this)}),this._bindTap(document.getElementById("btn-resume"),()=>{this.paused=!1,this.hud.syncChrome(this)}),this._bindTap(document.getElementById("btn-touch"),()=>{const t=document.body.classList.contains("touch-ui");this.touchOverride=!t,this._syncTouchUi()}),document.querySelectorAll("[data-mute]").forEach(t=>{this._bindTap(t,()=>{this.audio.unlock(),this.audio.cycle(),this.hud.syncChrome(this),this.hud.toast(this.audio.toastText())})}),window.addEventListener("pagehide",()=>this.saveGame())}async boot(){const t=e=>{document.getElementById("loader-status").textContent=e};t("SCULPTING REGOLITH"),await ta(),document.fonts&&document.fonts.ready&&await document.fonts.ready,this.terrain=Mg(),t("RAISING COLONY DOMES"),await ta(),this.renderer=new jm({canvas:this.canvas,antialias:!1,alpha:!1,powerPreference:"high-performance"}),this.renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,1.5)),this.renderer.setSize(window.innerWidth,window.innerHeight),this.renderer.setClearColor(0,1),this.renderer.outputColorSpace=ve,this.renderer.toneMapping=Xa,this.renderer.toneMappingExposure=1.08,this.renderer.shadowMap.enabled=!0,this.renderer.shadowMap.type=Pl,this.scene=new Jh,this.scene.background=new Q(0),this.camera=new He(62,window.innerWidth/window.innerHeight,.2,22e3),this.sky=rg(this.scene);try{ag(this.renderer,this.scene)}catch{}this.scene.add(this.terrain.abyss,this.terrain.mesh,this.terrain.rocks),this.sites=new J0(this.scene,this.terrain),this.combat=new w0(this.scene,this.sites.colonies);for(const e of this.combat.enemies)e.y=this.terrain.heightAt(e.x,e.z)+(e.kind==="drone"?24:12),e.mesh.position.set(e.x,e.y,e.z);this.fx=new T0(this.scene),this.ship=new F0,this.ship.upgrades=this.upgrades,this.ship.recompute(!1),this.scene.add(this.ship.group),this.colonySnap=this.sites.colonies.map(e=>({id:e.id,o2:e.o2,power:e.power,supplies:e.supplies,stock:{...e.stock}})),this.wreckSnap=this.sites.wrecks.map(e=>({id:e.id,ice:e.ice,loot:{...e.loot}})),this.applyDifficulty(this.difficultyId),this.placeShip(!0),t("CALIBRATING LENSES"),await ta(),this._setupPost(),window.addEventListener("resize",()=>this._resize()),window.addEventListener("orientationchange",()=>this._syncTouchUi()),this.mode="menu",this.ready=!0,document.getElementById("loader").hidden=!0,document.getElementById("menu").hidden=!1,this._refreshMenu(),this.clock=new cc,this._loop()}_setupPost(){const t=new Mt;this.renderer.getSize(t),this.composer=new n0(this.renderer),this.composer.addPass(new r0(this.scene,this.camera)),this.bloom=new Wi(t,.34,.42,1.08),this.bloom.threshold=1.08,this.bloom.strength=.34,this.bloom.radius=.42,this.composer.addPass(this.bloom),this.composer.addPass(new gc(yg)),this.composer.addPass(new s0)}_resize(){const t=window.innerWidth,e=window.innerHeight;this._syncTouchUi();const n=document.body.classList.contains("touch-ui")||matchMedia("(pointer: coarse)").matches,i=Math.min(window.devicePixelRatio||1,n?1.15:1.5);this.camera.aspect=t/Math.max(1,e),this.camera.updateProjectionMatrix(),this.renderer.setPixelRatio(i),this.renderer.setSize(t,e),this.composer.setPixelRatio(i),this.composer.setSize(t,e)}_loop(){if(this.halt)return;requestAnimationFrame(()=>this._loop());const t=Math.min(.05,Math.max(0,this.clock.getDelta()||0));try{this.tick(t)}catch(e){this.halt=!0,console.error(e);const n=document.getElementById("loader");n.hidden=!1,n.textContent=e&&e.stack?e.stack:String(e)}}tick(t){this.time+=t,this.input.updateTilt(t),this._hotkeys();const e=this.mode==="fly"&&!this.paused&&!this.mapOpen&&!this.terminalOpen&&!this.helpOpen,n=this.mode==="fly"&&!this.paused&&!this.helpOpen;this.mode==="fly"&&!this.paused&&(this.missionTime+=t),this.touchHintOn&&(this.touchHintFade-=t,this.touchHintFade<=0&&this._fadeTouchHint());const i=e&&!this.ship.dead?this._gather():Sg,r=this.sites.colonies.map(l=>({x:l.x,z:l.z,r:(l.radius||12)*.92,top:l.groundY+(l.radius||12)})),a=this.sites.padUnder(this.ship.group.position.x,this.ship.group.position.z)||this.sites.colonies.find(l=>Math.hypot(l.padX-this.ship.group.position.x,l.padZ-this.ship.group.position.z)<this.difficulty.padRadius),o=this.ship.update(t,i,this.terrain,r,e&&!this.ship.dead,{pad:a});this.lastAgl=o.agl,e&&this._boundary(t),e&&this._landing(t,o),e&&this._salvage(t,i),e&&this._weapons(t,i),this._combatCue(),this.combat.update(t,this.ship,this.terrain,(l,h)=>this._onKill(l,h),(l,h)=>this._onPlayerHit(l,h),e&&this.mode!=="dead");for(const l of this.combat.consumeExplosions())this.fx.explode(l,l.scale),this.shake=Math.min(this.combatMode?.16:1.2,this.shake+(this.combatMode?.06:.45)),this.audio.explosion();e&&o.agl<12&&(this.ship.engine>.45||Math.hypot(this.ship.velocity.x,this.ship.velocity.z)>8)&&this.fx.dust(this.ship.group.position.x,this.terrain.heightAt(this.ship.group.position.x,this.ship.group.position.z),this.ship.group.position.z,this.ship.velocity.x,this.ship.velocity.z,this.ship.engine),this.sites.update(t,this.camera,n&&this.mode!=="dead"),this.fx.update(t),this.mode==="dead"&&(this.deathT-=t,this.deathT<=0&&this._respawn()),this._camera(t),this.sky.update(this.camera,this.time),this.sky.follow(this.ship.group.position),this._prompts(),n&&this._radio(t);const c=this.ship.velocity.length()*d0;if(this.audio.engine(this.mode==="menu"?.25:this.ship.engine,c),this._syncMusic(),this.audio.tick(t),this.hitFlash>0&&(this.hitFlash-=t),this.score>this.highScore&&(this.highScore=this.score),this.mode==="fly"&&(this.saveT-=t,this.saveT<=0&&(this.saveT=20,this.saveGame())),this.hud.syncChrome(this),this.mode!=="boot"&&this.hud.update(this),this.composer.render(),this.glCheck-=t,this.glCheck<=0){this.glCheck=1;const h=this.renderer.getContext().getError();h&&this.glErrors.push(h)}this.input.consume()}_hotkeys(){const t=this.input.pressed,e=this.input.touchPressed;t.has("KeyP")&&(this.paused=!this.paused),(t.has("KeyH")||t.has("F1"))&&(this.helpOpen=!this.helpOpen),t.has("Escape")&&(this.helpOpen?this.helpOpen=!1:this.terminalOpen?this.terminalOpen=!1:this.mapOpen?this.mapOpen=!1:this.paused&&(this.paused=!1)),this.terminalOpen&&(t.has("Enter")||t.has("Space"))&&this.launchFromPad(),!(this.mode!=="fly"||this.terminalOpen)&&((t.has("KeyC")||e.has("cam"))&&this.cycleCamera(),(t.has("KeyV")||e.has("combat"))&&this.toggleCombat(),(t.has("Digit1")||t.has("Numpad1"))&&this.selectWeapon(1),(t.has("Digit2")||t.has("Numpad2"))&&this.selectWeapon(2),(t.has("Digit3")||t.has("Numpad3"))&&this.selectWeapon(3),(t.has("Digit4")||t.has("Numpad4"))&&this.selectWeapon(4),(t.has("KeyM")||e.has("map"))&&this.toggleMap(),(t.has("KeyE")||e.has("hover"))&&(this.ship.hoverLock=!this.ship.hoverLock,this.ship.captureHover=!0,this.hud.toast(this.ship.hoverLock?"HOVER LOCK":"HOVER RELEASED")))}_gather(){const t=this.input,e=h=>Math.abs(h)<.14?0:h,n=(t.keys.has("KeyW")?1:0)-(t.keys.has("KeyS")?1:0)-e(t.stickL.y),i=(t.keys.has("KeyD")?1:0)-(t.keys.has("KeyA")?1:0)+e(t.stickL.x),r=(t.keys.has("ArrowRight")?1:0)-(t.keys.has("ArrowLeft")?1:0),a=(t.keys.has("ArrowDown")?1:0)-(t.keys.has("ArrowUp")?1:0),o=t.keys.has("ShiftLeft")||t.keys.has("ShiftRight")||t.touchHeld.has("down")||t.touchHeld.has("land"),c=t.keys.has("Space")||t.touchHeld.has("boost"),l={throttle:Dt(n,-1,1),strafe:Dt(i,-1,1),vertical:Dt((c?1:0)+(o?-1:0),-1,1),boost:c,lookX:t.mouseDX*.00225,lookY:t.mouseDY*.00165,yawStick:Dt(r+e(t.stickR.x)+e(t.stickL.x)*.72+(t.tiltYaw||0),-1,1),pitchStick:Dt(a+e(t.stickR.y)+(t.tiltPitch||0),-1,1),fire:t.fireHeld||t.keys.has("KeyF")||t.touchHeld.has("fire"),missile:t.pressed.has("KeyQ")||t.missileQueued||t.touchPressed.has("missile"),emp:t.pressed.has("KeyR"),tractor:t.keys.has("KeyT")||t.touchHeld.has("tractor")||t.tractorLatch};return this.debugCtrl&&Object.assign(l,this.debugCtrl),this.debugMissile&&(l.missile=!0,this.debugMissile=!1),l}_boundary(t){const e=this.ship.group.position;(Math.abs(e.x)>$s||Math.abs(e.z)>$s)&&(this.ship.velocity.x+=-Math.sign(e.x)*28*t,this.ship.velocity.z+=-Math.sign(e.z)*28*t,this.warning="GRID LIMIT — TURN BACK")}_landing(t,e){const n=this.ship,i=n.landed&&!n.wasLanded;if(n.wasLanded=n.landed,i){this.audio.touchdown(),this.fx.dust(n.group.position.x,e.ground,n.group.position.z,0,0,1.4),e.impact>18&&(this.shake=Math.min(1,e.impact/40));const r=this.sites.padUnder(n.group.position.x,n.group.position.z);r&&e.impact<34&&(this.pendingPad=r,this.pendingT=.7,this.hud.radio(`TOUCHDOWN — ${r.name}`))}n.landed||(this.pendingPad=null,this.pendingT=0,this.terminalOpen&&(this.terminalOpen=!1),this.docked=null),this.pendingT>0&&(this.pendingT-=t,this.pendingT<=0&&n.landed&&this.pendingPad&&this.openTerminal(this.pendingPad)),n.dead&&this.mode!=="dead"&&this._beginDeath()}_salvage(t,e){const n=this.ship,i=16+this.upgrades.tractor*7,r=this.sites.nearestWreck(n.group.position.x,n.group.position.z,i+10),a=r&&Math.hypot(r.x-n.group.position.x,r.z-n.group.position.z)<=i;if(this.input.tractorLatch&&!a&&(this.input.tractorLatch=!1),a&&(e.tractor||n.landed)){r.salvageTime=(r.salvageTime||0)+t*(.72+this.upgrades.tractor*.08);const c=this._desired.copy(n.group.position);c.y-=.4,this.sites.setBeam(c,new P(r.x,r.groundY+1.2,r.z),!n.landed),r.salvageTime>=1.65&&this.collect(r)}else this.sites.setBeam(n.group.position,n.group.position,!1),r&&r.salvageTime>0&&!r.salvaged&&(r.salvageTime=Math.max(0,r.salvageTime-t))}collect(t){if(this.cargoCap()-this.cargoUsed()<=0){this.hud.toast("CARGO BAY FULL");return}const n=t.loot||{ice:t.ice||0},i=[];let r=0;for(const o of ds){const c=n[o]||0;if(c<=0)continue;const l=this.cargoCap()-this.cargoUsed();if(l<=0)break;const h=Math.min(l,c);this.cargo[o]=(this.cargo[o]||0)+h,n[o]=c-h,r+=h,i.push(`${h} ${o.toUpperCase()}`),o==="meds"&&(this.ship.hull=Math.min(this.ship.hullMax,this.ship.hull+18*h)),o==="shield"&&(this.ship.shield=Math.min(this.ship.shieldMax,this.ship.shield+22*h)),o==="he3"&&(this.ship.shield=Math.min(this.ship.shieldMax,this.ship.shield+8*h))}if(t.loot=n,t.ice=n.ice||0,t.salvageTime=0,ds.reduce((o,c)=>o+(n[c]||0),0)<=0&&(t.salvaged=!0),r<=0){this.hud.toast("CARGO BAY FULL");return}this.score+=70*r,this.stats.salvage+=r,this.audio.salvage(),this.hud.toast(`SALVAGED ${i.join(" · ")}`),this.hud.radio(`${t.name} — ${i.join(", ")} ABOARD`),this.fx.explode(new P(t.x,t.groundY+1,t.z),.45,new Q(.6,1.8,2.2)),this.saveGame()}_weapons(t,e){this.fireCd=Math.max(0,this.fireCd-t),this.missileCd=Math.max(0,this.missileCd-t),this.empCd=Math.max(0,this.empCd-t),this.heat=Math.max(0,this.heat-t*(this.overheated?.32:.22)),this.overheated&&this.heat<.3&&(this.overheated=!1),this.ship.forward(this._fwd),this.combat.applyDifficulty(this.difficulty,this.combatMode);const n=this.combat.bestLock(this.ship,this._fwd,this.lock);n!==this.lock&&(this.lock=n,n&&this.audio.lock());const i=si[this.weapon-1]||si[0],r=e.fire||this.weapon===3&&e.missile;this.weapon===3&&e.missile&&!e.fire?this._fireMissile():r&&(i.key==="pulse"&&!this.overheated&&this.fireCd<=0?(this.fireCd=Math.max(.06,i.interval-this.upgrades.weapons*.006),this.heat=Math.min(1.3,this.heat+i.heat),this.heat>=1&&(this.overheated=!0),this.combat.firePulse(this.ship,i.damage+this.upgrades.weapons*.8,this.lock),this.audio.plasma(),this.shake=Math.min(this.combatMode?.08:.5,this.shake+(this.combatMode?.006:.03)),this.ship.muzzle(0,this._desired),this.fx.muzzle(this._desired,this._fwd,new Q(1.4,2.1,2.6))):i.key==="plasma"&&!this.overheated&&this.fireCd<=0?(this.fireCd=Math.max(.12,i.interval-this.upgrades.weapons*.012),this.heat=Math.min(1.3,this.heat+i.heat),this.heat>=1&&(this.overheated=!0),this.combat.firePlasma(this.ship,i.damage+this.upgrades.weapons*2.2,this.lock),this.audio.plasma(),this.shake=Math.min(this.combatMode?.1:.65,this.shake+(this.combatMode?.01:.06)),this.ship.muzzle(0,this._desired),this.fx.muzzle(this._desired,this._fwd,new Q(.5,2.2,3))):i.key==="missile"?this._fireMissile():i.key==="emp"&&this._fireEmp()),e.missile&&this.weapon!==3&&this._fireMissile(),e.emp&&this._fireEmp();for(const a of this.combat.bolts)a.alive&&a.kind==="plasma"&&this.fx.trail(a.x,a.y,a.z,{r:.4,g:1.6,b:2.2})}_fireMissile(){if(!(this.missileCd>0)){if(this.missiles<=0){this.hud.toast("MISSILE RACK EMPTY");return}this.missiles-=1,this.missileCd=.45,this.combat.fireMissile(this.ship,this.lock,36+this.upgrades.weapons*6),this.audio.missile()}}_fireEmp(){if(this.empCd>0)return;this.empCd=Math.max(1.4,2.4-this.upgrades.weapons*.12);const t=34+this.upgrades.weapons*4+(this.combatMode?6:0),e=this.combat.fireEmp(this.ship,20+this.upgrades.weapons*4,t);this.fx.shockwave(this.ship.group.position.clone(),.7),this.audio.explosion(),this.shake=Math.min(this.combatMode?.16:1,this.shake+(this.combatMode?.08:.4)),this.heat=Math.min(1.3,this.heat+.18);for(const n of e)n.hp<=0&&n.alive?(n.alive=!1,n.mesh.visible=!1,n.respawn=36,this._onKill(n)):this._onKill(null,n);this.hud.toast(e.length?`EMP PULSE  ${e.length} HIT`:"EMP PULSE")}_combatCue(){if(this.mode!=="fly"||this.ship.dead){this.combatCue=!1;return}const t=this.combat.nearestHostile(this.ship,this.combatMode?360:240),e=this.combatCue;this.combatCue=!!t,t&&!e&&!this.combatMode&&(this.hud.toast("HOSTILE IN RANGE — PRESS V / COMBAT"),this.hud.radio(`CONTACT — ${t.id}`))}toggleTilt(){if(this.input.tiltOn){this.input.setTilt(!1),this.hud.toast("TILT OFF"),this.hud.syncChrome(this);return}const t=window.DeviceOrientationEvent,e=()=>{this.input.setTilt(!0).then(n=>{!n||!n.ok?this.hud.toast("TILT SENSOR UNAVAILABLE"):this.hud.toast("TILT STEER ON — CALIBRATED"),this.hud.syncChrome(this)})};if(t&&typeof t.requestPermission=="function"){t.requestPermission().then(n=>{if(n!=="granted"){this.hud.toast("TILT SENSOR UNAVAILABLE");return}e()}).catch(()=>this.hud.toast("TILT SENSOR UNAVAILABLE"));return}if(!t){this.hud.toast("TILT SENSOR UNAVAILABLE");return}e()}toggleCombat(){this.mode!=="fly"||this.terminalOpen||(this.combatMode=!this.combatMode,this.combatMode&&(this.ship.forward(this._fwd),this.combat.applyDifficulty(this.difficulty,!0),this.lock=this.combat.bestLock(this.ship,this._fwd,this.lock)),this.hud.toast(this.combatMode?"COMBAT MODE":"FLIGHT MODE"),this.audio.ui())}selectWeapon(t){const e=Math.max(1,Math.min(4,t|0));this.weapon=e;const n=si[e-1];this.hud.toast(`${n.id}  ${n.name}`),this.audio.ui()}setDifficulty(t){this.difficultyId=En[t]?t:"easy",this.difficulty=En[this.difficultyId],m0(this.difficultyId),this.applyDifficulty(this.difficultyId),this._refreshMenu()}applyDifficulty(t){this.difficultyId=En[t]?t:"easy",this.difficulty=En[this.difficultyId],this.ship&&(this.ship.difficulty=this.difficulty),this.combat&&this.combat.applyDifficulty(this.difficulty,this.combatMode),this.sites&&this.sites.wrecks.forEach((e,n)=>{e.active=n<this.difficulty.wreckCount,e.group&&(e.group.visible=e.active)})}_onKill(t,e){if(t){const n=new P(t.x,t.y,t.z);this.fx.explode(n,t.kind==="raider"?1.5:1),this.audio.explosion(),this.shake=Math.min(this.combatMode?.18:1.2,this.shake+(this.combatMode?.08:.55));const i=t.kind==="raider"?260:120,r=t.kind==="raider"?95:45;this.score+=i,this.credits+=r,this.stats.kills+=1,this.hud.toast(`${t.id} DOWN  +${i}`),this.lock===t&&(this.lock=null),this.hitFlash=.12}else e&&(this.fx.burst(new P(e.x,e.y,e.z),6,6,.25,6,new Q(1.4,1.8,2)),this.hitFlash=.08)}_onPlayerHit(t,e){this.ship.applyDamage(t)&&(this.audio.hit(),this.shake=Math.min(this.combatMode?.14:1,this.shake+(this.combatMode?.05:.28)),this.fx.burst(new P(e.x,e.y,e.z),8,7,.3,7,new Q(1.5,.5,.3)),this.ship.dead&&this._beginDeath())}_beginDeath(){this.mode!=="dead"&&(this.mode="dead",this.deathT=2.5,this.terminalOpen=!1,this.mapOpen=!1,this.fx.explode(this.ship.group.position.clone(),1.8,new Q(2.6,.7,.3)),this.audio.explosion(),this.shake=1.2,this.hud.radio("HULL FAILURE — SAR BEACON LIT"))}_respawn(){this.ship.dead=!1,this.ship.hull=this.ship.hullMax*.48,this.ship.shield=this.ship.shieldMax*.4,this.ship.invuln=2.8,this.ship.velocity.set(0,0,0),this.credits=Math.max(0,this.credits-Math.round(this.credits*.08)),this.score=Math.max(0,this.score-80),this.placeShip(!0),this.mode="fly",this.hud.radio("BACKUP AVIONICS ONLINE — VESPER PAD"),this.hud.toast("SHIP RESTORED")}_prompts(){if(this.mode!=="fly"||this.terminalOpen){this.prompt="",(!this.warning||this.warning.startsWith("GRID"))&&(this.warning="");return}const t=this.ship,e=this.sites.nearestWreck(t.group.position.x,t.group.position.z,28+this.upgrades.tractor*7),n=this.sites.padUnder(t.group.position.x,t.group.position.z)||this.sites.colonies.find(r=>Math.hypot(r.padX-t.group.position.x,r.padZ-t.group.position.z)<28);this.overheated?this.prompt="PLASMA OVERHEAT":e&&!t.landed?this.prompt=`HOLD T — TRACTOR ${e.name}`:e&&t.landed?this.prompt=`SALVAGING ${e.name}`:n&&!t.landed&&this.lastAgl<28?this.prompt=`DESCEND — ${n.name} PAD`:t.landed&&this.pendingPad?this.prompt="DOCKING CLAMPS":this.prompt=t.hoverLock?"":"HOVER OFF";const i=this.worstColony();Math.abs(t.group.position.x)>$s||Math.abs(t.group.position.z)>$s?this.warning="GRID LIMIT — TURN BACK":i&&Math.min(i.o2,i.power,i.supplies)<28?this.warning=`DISTRESS — ${i.name}`:this.warning=""}_radio(t){if(this.radioT-=t,this.radioT>0)return;const e=this.worstColony();e&&e.distress>.6?(this.hud.radio(`MAYDAY — ${e.name} — ${this.needText(e)}`),this.audio.distress(),this.radioT=18):this.radioT=6}needText(t){const e=[["O2",t.o2],["POWER",t.power],["SUPPLIES",t.supplies]];return e.sort((n,i)=>n[1]-i[1]),`${e[0][0]} ${Math.round(e[0][1])}%`}worstColony(){let t=null,e=101;for(const n of this.sites.colonies){const i=Math.min(n.o2,n.power,n.supplies);i<e&&(e=i,t=n)}return t}waypointColony(){return this.sites.colonies.find(t=>t.id===this.waypointId)||null}setWaypoint(t){this.waypointId=t;const e=this.waypointColony();e&&this.hud.toast(`WAYPOINT ${e.name}`)}pickMap(t,e){let n=null,i=180;for(const r of this.sites.colonies){const a=Math.hypot(r.x-t,r.z-e);a<i&&(i=a,n=r)}n&&this.setWaypoint(n.id)}_yawHeading(t){const e=this.ship.yaw;return t.set(Math.sin(e),0,-Math.cos(e))}_clampLookPitch(t,e,n){const i=e.x-t.x,r=e.y-t.y,a=e.z-t.z,o=Math.hypot(i,a),c=Math.hypot(i,r,a);if(c<.001){e.copy(t).add(this._heading);return}const l=Math.atan2(r,Math.max(.001,o)),h=Dt(l,-n,n);if(Math.abs(h-l)<1e-5&&o>.05)return;const u=Math.cos(h)*c;if(o>.001){const d=u/o;e.x=t.x+i*d,e.z=t.z+a*d}else this._yawHeading(this._heading),e.x=t.x+this._heading.x*u,e.z=t.z+this._heading.z*u;e.y=t.y+Math.sin(h)*c}_finiteVec(t){return Number.isFinite(t.x)&&Number.isFinite(t.y)&&Number.isFinite(t.z)}_camera(t){t=Math.min(.05,Math.max(0,t||0));const e=this.ship,n=e.group.position;e.forward(this._fwd),this._yawHeading(this._heading);const i=e.engine>1.05;let r=64;const a=this.combatMode&&this.mode==="fly"&&this.cameraMode!==1;if(this.mode==="menu"||this.mode==="boot"){const u=Math.sin(this.time*.18)*.1;this._desired.set(n.x-this._fwd.x*28+Math.cos(u)*4,n.y+9,n.z-this._fwd.z*28+Math.sin(u)*4),this._look.copy(n).addScaledVector(this._fwd,18),this._look.y+=2,r=58}else if(this.cameraMode===1){this._nose.set(0,1.22,-2.55),this.camera.position.copy(e.group.localToWorld(this._nose)),this.camera.quaternion.copy(e.group.quaternion),r=76,this._applyFov(r,t),this._shake(t);return}else if(a){this._desired.set(n.x-this._heading.x*16.5,n.y+7.2,n.z-this._heading.z*16.5),this._look.set(n.x+this._heading.x*26,n.y+1.8,n.z+this._heading.z*26);const u=this.lock&&this.lock.alive?this.lock:null;u&&(this._nose.set(u.x+(u.vx||0)*.18,u.y+.35,u.z+(u.vz||0)*.18),this._look.lerp(this._nose,.28)),r=68}else this.cameraMode===2?(this._desired.copy(n).addScaledVector(this._fwd,-24),this._desired.y+=72,this._look.copy(n).addScaledVector(this._fwd,8),r=54):(this._desired.copy(n).addScaledVector(this._fwd,-15.5),this._desired.y+=4.4,this._look.copy(n).addScaledVector(this._fwd,36),this._look.y+=5.2,r=i?74:62);const o=this.terrain.heightAt(this._desired.x,this._desired.z)+2.4;this._desired.y<o&&(this._desired.y=o);const c=this._snapCam||this.mode==="menu"||!this._lookReady,l=c?1:1-Math.exp(-(a?4.6:3.4)*t),h=c?1:1-Math.exp(-(a?3.2:6.4)*t);this._camPos.lerp(this._desired,l),!this._finiteVec(this._lookSmooth)||c?this._lookSmooth.copy(this._look):this._lookSmooth.lerp(this._look,h),this._lookReady=!0,this._clampLookPitch(this._camPos,this._lookSmooth,a?.62:.92),(!this._finiteVec(this._camPos)||!this._finiteVec(this._lookSmooth))&&(this._camPos.copy(this._desired),this._lookSmooth.copy(this._look)),this.camera.position.copy(this._camPos),this.camera.up.set(0,1,0),this.camera.lookAt(this._lookSmooth),this.cameraMode===0&&this.mode==="fly"&&!a&&this.camera.rotateZ(e.roll*.45),this._applyFov(r,t),this._shake(t)}snapCamera(){this._snapCam=!0;for(let t=0;t<24;t++)this._camera(.08);this._snapCam=!1}_applyFov(t,e){this.camera.fov+=(t-this.camera.fov)*(1-Math.exp(-5*e)),this.camera.updateProjectionMatrix()}_shake(t){if(this.shake<=0)return;const e=this.combatMode?this.shake*.12:this.shake;this.camera.position.x+=(Math.random()-.5)*e*.28,this.camera.position.y+=(Math.random()-.5)*e*.16,this.shake=Math.max(0,this.shake-Math.max(.001,t)*3.4)}cycleCamera(){this.cameraMode=(this.cameraMode+1)%3,this.hud.toast(["CHASE CAM","NOSE CAM","TACTICAL CAM"][this.cameraMode])}toggleMap(){if(this.terminalOpen){this.terminalOpen=!1,this.hud.syncChrome(this);return}if(this.ship.landed){const t=this.sites.padUnder(this.ship.group.position.x,this.ship.group.position.z);if(t){this.openTerminal(t);return}}this.mapOpen=!this.mapOpen,this.mapOpen&&this.hud.renderMapList(),this.hud.syncChrome(this)}openTerminal(t){this.docked=t,this.terminalOpen=!0,this.mapOpen=!1,document.getElementById("terminal").hidden=!1,this.hud.renderTerminal(this),this.audio.ui(),this.saveGame()}launchFromPad(){this.terminalOpen=!1,document.getElementById("terminal").hidden=!0,this.docked=null,this.pendingPad=null,this.ship.landed=!1,this.ship.wasLanded=!1,this.ship.hoverLock=!0,this.ship.captureHover=!1,this.ship.hoverAgl=16,this.ship.velocity.y=Math.max(this.ship.velocity.y,9),this.audio.ensure()}terminalAction(t,e){const n=this.docked;if(t==="close"){this.terminalOpen=!1;return}if(t==="launch"){this.launchFromPad();return}n&&(t==="buy"?this._buy(n,e):t==="sell"?this._sell(n,e):t==="relief"?this._relief(n,e):t==="upgrade"?this._upgrade(e):t==="repair-hull"?this._repair("hull"):t==="repair-shield"?this._repair("shield"):t==="rearm"&&this._rearm(),this.terminalOpen&&this.hud.renderTerminal(this),this.audio.ui(),this.saveGame())}demand(t,e){return e==="o2"?1+Dt((58-t.o2)/26,0,2.4):e==="water"?1+Dt((52-t.supplies)/36,0,1.6):e==="he3"?1+Dt((50-t.power)/28,0,2.2):e==="meds"?1+Dt((48-t.supplies)/30,0,1.8):e==="ice"?t.variant===1||t.variant===4?1.65:.9:e==="titanium"?t.variant===4||t.variant===6?1.45:1:e==="shield"?1.1:e==="relic"?t.variant===7?1.7:1.05:1}sellPrice(t,e){return Math.round(g0[e]*this.demand(t,e))}buyPrice(t,e){return Math.round(_0[e]*(.72+this.demand(t,e)*.5))}cargoUsed(){return x0(this.cargo)}cargoCap(){return 16+this.upgrades.cargo*8}missileMax(){return 8+this.upgrades.weapons*2}_buy(t,e){const n=this.buyPrice(t,e);if((t.stock[e]||0)<1)return this.hud.toast("OUT OF STOCK");if(this.credits<n)return this.hud.toast("INSUFFICIENT CREDITS");if(this.cargoUsed()+1>this.cargoCap())return this.hud.toast("CARGO BAY FULL");this.credits-=n,t.stock[e]-=1,this.cargo[e]+=1,this.hud.toast(`BOUGHT ${e.toUpperCase()}  -${n}`)}_sell(t,e){if(this.cargo[e]<1)return this.hud.toast("NOT IN HOLD");const n=this.sellPrice(t,e);this.cargo[e]-=1,t.stock[e]=(t.stock[e]||0)+1,this.credits+=n,this.score+=8,this.hud.toast(`SOLD ${e.toUpperCase()}  +${n}`)}_relief(t,e){if(this.cargo[e]<1)return this.hud.toast("NOT IN HOLD");const n={o2:{o2:14,power:0,supplies:2,score:55,pay:18},water:{o2:4,power:0,supplies:11,score:48,pay:14},he3:{o2:0,power:16,supplies:1,score:70,pay:26},ice:{o2:0,power:9,supplies:2,score:40,pay:12},meds:{o2:5,power:1,supplies:13,score:64,pay:20},titanium:{o2:0,power:2,supplies:6,score:36,pay:16},shield:{o2:0,power:8,supplies:2,score:44,pay:18},relic:{o2:1,power:6,supplies:4,score:80,pay:28}}[e];if(!n)return;const i=Math.min(t.o2,t.power,t.supplies),r=t.o2<=0||t.power<=0||t.supplies<=0;this.cargo[e]-=1,t.o2=Dt(t.o2+n.o2,0,100),t.power=Dt(t.power+n.power,0,100),t.supplies=Dt(t.supplies+n.supplies,0,100),this.credits+=n.pay,this.score+=n.score,this.stats.deliveries+=1;const a=Math.min(t.o2,t.power,t.supplies);r&&t.o2>12&&t.power>12&&t.supplies>12?(this.score+=650,this.stats.revives+=1,this.hud.toast(`REVIVED ${t.name}  +650`),this.audio.success()):i<30&&a>=55?(this.score+=280,this.credits+=160,this.stats.rescues+=1,this.hud.toast("COLONY STABLE  +280"),this.audio.success()):this.hud.toast(`RELIEF  +${n.score}`)}_upgrade(t){const e=this.upgrades[t];if(e>=5)return;const n=yc[e];if(this.credits<n)return this.hud.toast("INSUFFICIENT CREDITS");this.credits-=n,this.upgrades[t]+=1,this.ship.recompute(!0),this.hud.toast(`${t.toUpperCase()} MK ${this.upgrades[t]}`),this.audio.success()}_repair(t){if(t==="hull"){const e=Math.ceil(this.ship.hullMax-this.ship.hull),n=e*2;if(e<=0)return;if(this.credits<n)return this.hud.toast("INSUFFICIENT CREDITS");this.credits-=n,this.ship.hull=this.ship.hullMax,this.hud.toast(`HULL PATCHED  -${n}`)}else{const e=Math.ceil(this.ship.shieldMax-this.ship.shield),n=e;if(e<=0)return;if(this.credits<n)return this.hud.toast("INSUFFICIENT CREDITS");this.credits-=n,this.ship.shield=this.ship.shieldMax,this.hud.toast(`SHIELD CHARGED  -${n}`)}}_rearm(){const t=this.missileMax()-this.missiles;if(t<=0)return this.hud.toast("RACKS FULL");const e=t*42;if(this.credits<e)return this.hud.toast("INSUFFICIENT CREDITS");this.credits-=e,this.missiles+=t,this.hud.toast(`REARMED  -${e}`)}placeShip(t){const e=this.sites.colonies[0],n=e.groundY+(t?22:2.4);this.ship.group.position.set(e.padX,n,e.padZ),this.ship.yaw=-.69,this.ship.pitch=0,this.ship.roll=0,this.ship.velocity.set(0,0,0),this.ship.landed=!t,this.ship.wasLanded=!t,this.ship.hoverLock=!0,this.ship.hoverAgl=t?22:8,this.ship.captureHover=!1,this.ship.group.rotation.order="YXZ",this.ship.group.rotation.set(0,-this.ship.yaw,0)}startMission(t){this.audio.ensure();const e=t?jr():null;e?this.applySave(e):this.resetMission();const n=this.worstColony();n&&(this.waypointId=n.id),this.mode="fly",this.paused=!1,this.mapOpen=!1,this.terminalOpen=!1,this.helpOpen=!1,this.hud.setPlaying(!0),this.applyDifficulty(this.difficultyId),this.combatMode=!1,t||(this.weapon=1),this.hud.radio("DROP COMMENCING — YOU HAVE THE BALL"),this.hud.radio(`${this.difficulty.name} FLIGHT ASSIST`),n&&this.hud.radio(`PRIORITY — ${n.name} — ${this.needText(n)}`),this.hud.toast("HOVER LOCK ON"),this._showTouchHint(),this.saveGame()}_touchUiWanted(){return this.touchOverride===!0?!0:this.touchOverride===!1?!1:L0()}_syncTouchUi(){const t=this._touchUiWanted();document.body.classList.toggle("touch-ui",t);const e=document.getElementById("btn-touch");e&&(e.textContent=t?"TOUCH":"KEYS")}_syncMusic(){let t="menu";this.terminalOpen?t="docked":(this.mode==="fly"||this.mode==="dead")&&(t=this.combatMode||this.combatCue?"combat":"cruise"),this.audio.setMusicState(t)}_showTouchHint(){const t=document.getElementById("touch-hint");if(t){if(!document.body.classList.contains("touch-ui")){t.hidden=!0,this.touchHintOn=!1;return}t.hidden=!1,t.classList.remove("fade"),this.touchHintOn=!0,this.touchHintFade=7.5}}_fadeTouchHint(){const t=document.getElementById("touch-hint");!t||t.hidden||(t.classList.add("fade"),this.touchHintOn=!1,clearTimeout(this._hintHideT),this._hintHideT=setTimeout(()=>{t.hidden=!0},380))}resetMission(){for(const t of this.colonySnap){const e=this.sites.colonies.find(n=>n.id===t.id);e.o2=t.o2,e.power=t.power,e.supplies=t.supplies,e.stock={...t.stock}}for(const t of this.wreckSnap){const e=this.sites.wrecks.find(n=>n.id===t.id);e.ice=t.ice,e.loot={...t.loot||{ice:t.ice}},e.salvaged=!1,e.salvageTime=0,e.crystals&&(e.crystals.visible=!0)}this.score=0,this.credits=320,this.cargo={...bl(),o2:6,water:2,meds:2},this.weapon=1,this.combatMode=!1,this.empCd=0;for(const t of Object.keys(this.upgrades))this.upgrades[t]=0;this.applyDifficulty(this.difficultyId),this.ship.recompute(!1),this.ship.hull=this.ship.hullMax,this.ship.shield=this.ship.shieldMax,this.ship.dead=!1,this.ship.invuln=1.2,this.missiles=8,this.heat=0,this.stats={rescues:0,revives:0,kills:0,salvage:0,deliveries:0},this.missionTime=0,this.placeShip(!0);for(const t of this.combat.enemies)t.alive=!0,t.hp=t.maxHp,t.x=t.home[0],t.z=t.home[1],t.patrol[0]=t.home[0],t.patrol[1]=t.home[1],t.y=this.terrain.heightAt(t.x,t.z)+(t.kind==="drone"?24:12),t.mesh.visible=!0,t.mesh.position.set(t.x,t.y,t.z)}applySave(t){if(this.resetMission(),this.score=Ae(t.score,0),this.highScore=Math.max(this.highScore,Ae(t.highScore,0)),this.credits=Ae(t.credits,this.credits),this.missiles=Ae(t.missiles,this.missiles),this.missionTime=Ae(t.missionTime,0),t.cargo)for(const n of Object.keys(this.cargo))this.cargo[n]=Ae(t.cargo[n],this.cargo[n]);if(t.upgrades)for(const n of Object.keys(this.upgrades))this.upgrades[n]=Dt(Ae(t.upgrades[n],0),0,5);t.stats&&Object.assign(this.stats,t.stats),this.ship.recompute(!1),this.ship.hull=Dt(Ae(t.hull,this.ship.hullMax),1,this.ship.hullMax),this.ship.shield=Dt(Ae(t.shield,this.ship.shieldMax),0,this.ship.shieldMax);const e=Math.min(480,Math.max(0,(Date.now()-(t.savedAt||Date.now()))/1e3));if(t.colonies)for(const n of this.sites.colonies){const i=t.colonies[n.id];i&&(n.o2=Dt(Ae(i.o2,n.o2)-n.rates.o2*e,0,100),n.power=Dt(Ae(i.power,n.power)-n.rates.power*e,0,100),n.supplies=Dt(Ae(i.supplies,n.supplies)-n.rates.supplies*e,0,100),i.stock&&(n.stock={...n.stock,...i.stock}))}if(t.wrecks)for(const n of this.sites.wrecks){const i=t.wrecks[n.id];if(!i)continue;n.ice=Ae(i.ice,n.ice),i.loot?n.loot={...n.loot,...i.loot}:Number.isFinite(i.ice)&&(n.loot={...n.loot||{},ice:i.ice});const r=ds.reduce((a,o)=>a+(n.loot&&n.loot[o]||0),0);n.salvaged=!!i.salvaged||r<=0}if(Number.isFinite(t.x)&&Number.isFinite(t.z)){const n=Number.isFinite(t.y)?t.y:this.terrain.heightAt(t.x,t.z)+20;this.ship.group.position.set(t.x,n,t.z),this.ship.yaw=Ae(t.yaw,this.ship.yaw),this.ship.hoverAgl=Dt(n-this.terrain.heightAt(t.x,t.z),8,80),this.ship.landed=!1}t.waypointId&&(this.waypointId=t.waypointId),t.difficulty&&this.applyDifficulty(t.difficulty),t.weapon&&(this.weapon=Dt(Ae(t.weapon,1),1,4))}saveGame(){if(!this.ready||this.mode==="boot"||this.mode==="menu")return;const t={};for(const n of this.sites.colonies)t[n.id]={o2:n.o2,power:n.power,supplies:n.supplies,stock:n.stock};const e={};for(const n of this.sites.wrecks)e[n.id]={ice:n.ice,salvaged:n.salvaged,loot:n.loot};I0({score:this.score,highScore:this.highScore,credits:this.credits,cargo:this.cargo,upgrades:this.upgrades,missiles:this.missiles,hull:this.ship.hull,shield:this.ship.shield,x:this.ship.group.position.x,y:this.ship.group.position.y,z:this.ship.group.position.z,yaw:this.ship.yaw,colonies:t,wrecks:e,stats:this.stats,waypointId:this.waypointId,missionTime:this.missionTime,difficulty:this.difficultyId,weapon:this.weapon})}_refreshMenu(){const t=jr(),e=document.getElementById("btn-continue");e.disabled=!t;const n=Math.max(this.highScore,t?Ae(t.highScore,0):0,t?Ae(t.score,0):0);document.getElementById("menu-score").textContent=`HIGH SCORE ${String(n).padStart(6,"0")}`,document.querySelectorAll("[data-diff]").forEach(r=>{r.classList.toggle("active",r.dataset.diff===this.difficultyId)});const i=document.getElementById("diff-blurb");i&&(i.textContent=this.difficulty.blurb),this.hud.syncChrome(this)}api(){const t=this;return{get ready(){return t.ready},launch:()=>t.startMission(!1),setDifficulty:e=>t.setDifficulty(e),combat:e=>{typeof e=="boolean"?t.combatMode!==e&&t.toggleCombat():t.toggleCombat()},weapon:e=>t.selectWeapon(e),setPose:(e,n,i,r=0,a=0)=>{t.mode="fly",t.paused=!1,t.mapOpen=!1,t.terminalOpen=!1,t.helpOpen=!1,t.hud.setPlaying(!0),t.ship.dead=!1,t.ship.group.position.set(e,n,i),t.ship.yaw=r,t.ship.pitch=a,t.ship.roll=0,t.ship.velocity.set(0,0,0),t.ship.landed=!1,t.ship.wasLanded=!1;const o=t.terrain.heightAt(e,i);t.ship.hoverLock=!0,t.ship.hoverAgl=Math.max(6,n-o),t.ship.captureHover=!1,t.ship.group.rotation.order="YXZ",t.ship.group.rotation.set(a,-r,0),t.snapCamera()},lookAt:(e,n)=>{const i=e-t.ship.group.position.x,r=n-t.ship.group.position.z,a=Math.hypot(i,r)||1;t.ship.yaw=Math.atan2(i/a,-(r/a)),t.ship.group.rotation.y=t.ship.yaw,t.snapCamera()},setControls:e=>{t.debugCtrl={...t.debugCtrl||{},...e}},clearControls:()=>{t.debugCtrl=null},snap:()=>t.snapCamera(),fire:e=>{t.debugCtrl={...t.debugCtrl||{},fire:e}},missile:()=>{t.debugMissile=!0},cycleCamera:()=>t.cycleCamera(),openTerminal:()=>{const e=t.sites.padUnder(t.ship.group.position.x,t.ship.group.position.z)||t.sites.colonies[0],n=t.terrain.heightAt(e.padX,e.padZ);t.mode="fly",t.paused=!1,t.mapOpen=!1,t.helpOpen=!1,t.debugCtrl={throttle:0,boost:!1,vertical:0,strafe:0,fire:!1,missile:!1},t.hud.setPlaying(!0),t.ship.dead=!1,t.ship.velocity.set(0,0,0),t.ship.group.position.set(e.padX,n+2.35,e.padZ),t.ship.landed=!0,t.ship.wasLanded=!0,t.ship.hoverLock=!0,t.openTerminal(e),t.snapCamera()},state:()=>({mode:t.mode,score:t.score,credits:t.credits,camera:t.cameraMode,pos:t.ship.group.position.toArray(),yaw:t.ship.yaw,speed:t.ship.velocity.length(),vel:t.ship.velocity.toArray(),stick:{x:t.input.stickL.x,y:t.input.stickL.y},colonies:t.sites.colonies.map(e=>({id:e.id,name:e.name,x:e.x,z:e.z,padX:e.padX,padZ:e.padZ,o2:e.o2,power:e.power,supplies:e.supplies,distress:e.distress})),enemies:t.combat.enemies.map(e=>({id:e.id,kind:e.kind,x:e.x,y:e.y,z:e.z,alive:e.alive,hp:e.hp})),difficulty:t.difficultyId,combatMode:t.combatMode,weapon:t.weapon,lockId:t.lock&&t.lock.alive?t.lock.id:null,cam:t.camera.position.toArray(),camQuat:t.camera.quaternion.toArray(),look:t._lookSmooth.toArray(),wrecks:t.sites.wrecks.filter(e=>e.active!==!1).map(e=>({id:e.id,name:e.name,kind:e.kind,x:e.x,z:e.z,ice:e.ice,loot:e.loot,salvaged:e.salvaged,salvageTime:e.salvageTime||0})),tractorLatch:t.input.tractorLatch,tiltOn:t.input.tiltOn,mapOpen:t.mapOpen,touchUi:document.body.classList.contains("touch-ui"),audioMuted:t.audio.muted,audioMode:t.audio.mode,audioLabel:t.audio.label(),musicState:t.audio.score?t.audio.score.state:null,musicReady:!!(t.audio.score&&t.audio.score.ready),audioState:t.audio.ctx?t.audio.ctx.state:"none",earth:t.sky.earth.position.toArray(),glErrors:t.glErrors.slice(),terminal:t.terminalOpen})}}}function ta(){return new Promise(s=>requestAnimationFrame(s))}const wg=document.getElementById("c"),wc=new Eg(wg),bg=wc.api();window.__LUNAR__=bg;wc.boot().catch(s=>{console.error(s);const t=document.getElementById("loader");t.hidden=!1,document.getElementById("loader-status").textContent=s&&s.stack?s.stack:String(s)});

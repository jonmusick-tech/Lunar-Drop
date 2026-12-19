(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const n of document.querySelectorAll('link[rel="modulepreload"]'))i(n);new MutationObserver(n=>{for(const s of n)if(s.type==="childList")for(const o of s.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&i(o)}).observe(document,{childList:!0,subtree:!0});function e(n){const s={};return n.integrity&&(s.integrity=n.integrity),n.referrerPolicy&&(s.referrerPolicy=n.referrerPolicy),n.crossOrigin==="use-credentials"?s.credentials="include":n.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function i(n){if(n.ep)return;n.ep=!0;const s=e(n);fetch(n.href,s)}})();/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const sa="172",ih=0,Da=1,nh=2,$l=1,Kl=2,wi=3,Ii=0,Ie=1,be=2,Ti=0,zn=1,we=2,Ua=3,Na=4,sh=5,rn=100,rh=101,oh=102,ah=103,lh=104,ch=200,hh=201,uh=202,dh=203,mo=204,go=205,fh=206,ph=207,mh=208,gh=209,vh=210,_h=211,xh=212,yh=213,Mh=214,vo=0,_o=1,xo=2,Vn=3,yo=4,Mo=5,So=6,wo=7,Zl=0,Sh=1,wh=2,Xi=0,Jl=1,jl=2,Ql=3,ra=4,Eh=5,tc=6,ec=7,ic=300,Wn=301,Xn=302,Eo=303,bo=304,xr=306,Ss=1e3,an=1001,To=1002,$e=1003,bh=1004,Ls=1005,hi=1006,Tr=1007,Gi=1008,Di=1009,nc=1010,sc=1011,ws=1012,oa=1013,hn=1014,fi=1015,Ai=1016,aa=1017,la=1018,Yn=1020,rc=35902,oc=1021,ac=1022,ii=1023,lc=1024,cc=1025,Bn=1026,qn=1027,ca=1028,ha=1029,hc=1030,ua=1031,da=1033,ar=33776,lr=33777,cr=33778,hr=33779,Ao=35840,Ro=35841,Co=35842,Po=35843,Lo=36196,Io=37492,Do=37496,Uo=37808,No=37809,Oo=37810,Fo=37811,zo=37812,Bo=37813,ko=37814,Ho=37815,Go=37816,Vo=37817,Wo=37818,Xo=37819,Yo=37820,qo=37821,ur=36492,$o=36494,Ko=36495,uc=36283,Zo=36284,Jo=36285,jo=36286,Th=3200,Ah=3201,dc=0,Rh=1,ti="",_e="srgb",$n="srgb-linear",pr="linear",ie="srgb",mn=7680,Oa=519,Ch=512,Ph=513,Lh=514,fc=515,Ih=516,Dh=517,Uh=518,Nh=519,Qo=35044,Fa="300 es",bi=2e3,mr=2001;class Qn{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;const i=this._listeners;return i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;const n=this._listeners[t];if(n!==void 0){const s=n.indexOf(e);s!==-1&&n.splice(s,1)}}dispatchEvent(t){if(this._listeners===void 0)return;const i=this._listeners[t.type];if(i!==void 0){t.target=this;const n=i.slice(0);for(let s=0,o=n.length;s<o;s++)n[s].call(this,t);t.target=null}}}const Ue=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let za=1234567;const vs=Math.PI/180,Kn=180/Math.PI;function Ri(){const r=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Ue[r&255]+Ue[r>>8&255]+Ue[r>>16&255]+Ue[r>>24&255]+"-"+Ue[t&255]+Ue[t>>8&255]+"-"+Ue[t>>16&15|64]+Ue[t>>24&255]+"-"+Ue[e&63|128]+Ue[e>>8&255]+"-"+Ue[e>>16&255]+Ue[e>>24&255]+Ue[i&255]+Ue[i>>8&255]+Ue[i>>16&255]+Ue[i>>24&255]).toLowerCase()}function zt(r,t,e){return Math.max(t,Math.min(e,r))}function fa(r,t){return(r%t+t)%t}function Oh(r,t,e,i,n){return i+(r-t)*(n-i)/(e-t)}function Fh(r,t,e){return r!==t?(e-r)/(t-r):0}function _s(r,t,e){return(1-e)*r+e*t}function zh(r,t,e,i){return _s(r,t,1-Math.exp(-e*i))}function Bh(r,t=1){return t-Math.abs(fa(r,t*2)-t)}function kh(r,t,e){return r<=t?0:r>=e?1:(r=(r-t)/(e-t),r*r*(3-2*r))}function Hh(r,t,e){return r<=t?0:r>=e?1:(r=(r-t)/(e-t),r*r*r*(r*(r*6-15)+10))}function Gh(r,t){return r+Math.floor(Math.random()*(t-r+1))}function Vh(r,t){return r+Math.random()*(t-r)}function Wh(r){return r*(.5-Math.random())}function Xh(r){r!==void 0&&(za=r);let t=za+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Yh(r){return r*vs}function qh(r){return r*Kn}function $h(r){return(r&r-1)===0&&r!==0}function Kh(r){return Math.pow(2,Math.ceil(Math.log(r)/Math.LN2))}function Zh(r){return Math.pow(2,Math.floor(Math.log(r)/Math.LN2))}function Jh(r,t,e,i,n){const s=Math.cos,o=Math.sin,a=s(e/2),c=o(e/2),l=s((t+i)/2),h=o((t+i)/2),u=s((t-i)/2),d=o((t-i)/2),f=s((i-t)/2),g=o((i-t)/2);switch(n){case"XYX":r.set(a*h,c*u,c*d,a*l);break;case"YZY":r.set(c*d,a*h,c*u,a*l);break;case"ZXZ":r.set(c*u,c*d,a*h,a*l);break;case"XZX":r.set(a*h,c*g,c*f,a*l);break;case"YXY":r.set(c*f,a*h,c*g,a*l);break;case"ZYZ":r.set(c*g,c*f,a*h,a*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+n)}}function ci(r,t){switch(t.constructor){case Float32Array:return r;case Uint32Array:return r/4294967295;case Uint16Array:return r/65535;case Uint8Array:return r/255;case Int32Array:return Math.max(r/2147483647,-1);case Int16Array:return Math.max(r/32767,-1);case Int8Array:return Math.max(r/127,-1);default:throw new Error("Invalid component type.")}}function ne(r,t){switch(t.constructor){case Float32Array:return r;case Uint32Array:return Math.round(r*4294967295);case Uint16Array:return Math.round(r*65535);case Uint8Array:return Math.round(r*255);case Int32Array:return Math.round(r*2147483647);case Int16Array:return Math.round(r*32767);case Int8Array:return Math.round(r*127);default:throw new Error("Invalid component type.")}}const Hi={DEG2RAD:vs,RAD2DEG:Kn,generateUUID:Ri,clamp:zt,euclideanModulo:fa,mapLinear:Oh,inverseLerp:Fh,lerp:_s,damp:zh,pingpong:Bh,smoothstep:kh,smootherstep:Hh,randInt:Gh,randFloat:Vh,randFloatSpread:Wh,seededRandom:Xh,degToRad:Yh,radToDeg:qh,isPowerOfTwo:$h,ceilPowerOfTwo:Kh,floorPowerOfTwo:Zh,setQuaternionFromProperEuler:Jh,normalize:ne,denormalize:ci};class it{constructor(t=0,e=0){it.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,i=this.y,n=t.elements;return this.x=n[0]*e+n[3]*i+n[6],this.y=n[1]*e+n[4]*i+n[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=zt(this.x,t.x,e.x),this.y=zt(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=zt(this.x,t,e),this.y=zt(this.y,t,e),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(zt(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const i=this.dot(t)/e;return Math.acos(zt(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const i=Math.cos(e),n=Math.sin(e),s=this.x-t.x,o=this.y-t.y;return this.x=s*i-o*n+t.x,this.y=s*n+o*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Ut{constructor(t,e,i,n,s,o,a,c,l){Ut.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,n,s,o,a,c,l)}set(t,e,i,n,s,o,a,c,l){const h=this.elements;return h[0]=t,h[1]=n,h[2]=a,h[3]=e,h[4]=s,h[5]=c,h[6]=i,h[7]=o,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const i=t.elements,n=e.elements,s=this.elements,o=i[0],a=i[3],c=i[6],l=i[1],h=i[4],u=i[7],d=i[2],f=i[5],g=i[8],v=n[0],m=n[3],p=n[6],_=n[1],E=n[4],y=n[7],P=n[2],b=n[5],T=n[8];return s[0]=o*v+a*_+c*P,s[3]=o*m+a*E+c*b,s[6]=o*p+a*y+c*T,s[1]=l*v+h*_+u*P,s[4]=l*m+h*E+u*b,s[7]=l*p+h*y+u*T,s[2]=d*v+f*_+g*P,s[5]=d*m+f*E+g*b,s[8]=d*p+f*y+g*T,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],i=t[1],n=t[2],s=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8];return e*o*h-e*a*l-i*s*h+i*a*c+n*s*l-n*o*c}invert(){const t=this.elements,e=t[0],i=t[1],n=t[2],s=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],u=h*o-a*l,d=a*c-h*s,f=l*s-o*c,g=e*u+i*d+n*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const v=1/g;return t[0]=u*v,t[1]=(n*l-h*i)*v,t[2]=(a*i-n*o)*v,t[3]=d*v,t[4]=(h*e-n*c)*v,t[5]=(n*s-a*e)*v,t[6]=f*v,t[7]=(i*c-l*e)*v,t[8]=(o*e-i*s)*v,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,n,s,o,a){const c=Math.cos(s),l=Math.sin(s);return this.set(i*c,i*l,-i*(c*o+l*a)+o+t,-n*l,n*c,-n*(-l*o+c*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(Ar.makeScale(t,e)),this}rotate(t){return this.premultiply(Ar.makeRotation(-t)),this}translate(t,e){return this.premultiply(Ar.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,i=t.elements;for(let n=0;n<9;n++)if(e[n]!==i[n])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){const i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const Ar=new Ut;function pc(r){for(let t=r.length-1;t>=0;--t)if(r[t]>=65535)return!0;return!1}function gr(r){return document.createElementNS("http://www.w3.org/1999/xhtml",r)}function jh(){const r=gr("canvas");return r.style.display="block",r}const Ba={};function Nn(r){r in Ba||(Ba[r]=!0,console.warn(r))}function Qh(r,t,e){return new Promise(function(i,n){function s(){switch(r.clientWaitSync(t,r.SYNC_FLUSH_COMMANDS_BIT,0)){case r.WAIT_FAILED:n();break;case r.TIMEOUT_EXPIRED:setTimeout(s,e);break;default:i()}}setTimeout(s,e)})}function tu(r){const t=r.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function eu(r){const t=r.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}const ka=new Ut().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Ha=new Ut().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function iu(){const r={enabled:!0,workingColorSpace:$n,spaces:{},convert:function(n,s,o){return this.enabled===!1||s===o||!s||!o||(this.spaces[s].transfer===ie&&(n.r=Ci(n.r),n.g=Ci(n.g),n.b=Ci(n.b)),this.spaces[s].primaries!==this.spaces[o].primaries&&(n.applyMatrix3(this.spaces[s].toXYZ),n.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===ie&&(n.r=kn(n.r),n.g=kn(n.g),n.b=kn(n.b))),n},fromWorkingColorSpace:function(n,s){return this.convert(n,this.workingColorSpace,s)},toWorkingColorSpace:function(n,s){return this.convert(n,s,this.workingColorSpace)},getPrimaries:function(n){return this.spaces[n].primaries},getTransfer:function(n){return n===ti?pr:this.spaces[n].transfer},getLuminanceCoefficients:function(n,s=this.workingColorSpace){return n.fromArray(this.spaces[s].luminanceCoefficients)},define:function(n){Object.assign(this.spaces,n)},_getMatrix:function(n,s,o){return n.copy(this.spaces[s].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(n){return this.spaces[n].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(n=this.workingColorSpace){return this.spaces[n].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return r.define({[$n]:{primaries:t,whitePoint:i,transfer:pr,toXYZ:ka,fromXYZ:Ha,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:_e},outputColorSpaceConfig:{drawingBufferColorSpace:_e}},[_e]:{primaries:t,whitePoint:i,transfer:ie,toXYZ:ka,fromXYZ:Ha,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:_e}}}),r}const Kt=iu();function Ci(r){return r<.04045?r*.0773993808:Math.pow(r*.9478672986+.0521327014,2.4)}function kn(r){return r<.0031308?r*12.92:1.055*Math.pow(r,.41666)-.055}let gn;class nu{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{gn===void 0&&(gn=gr("canvas")),gn.width=t.width,gn.height=t.height;const i=gn.getContext("2d");t instanceof ImageData?i.putImageData(t,0,0):i.drawImage(t,0,0,t.width,t.height),e=gn}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=gr("canvas");e.width=t.width,e.height=t.height;const i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);const n=i.getImageData(0,0,t.width,t.height),s=n.data;for(let o=0;o<s.length;o++)s[o]=Ci(s[o]/255)*255;return i.putImageData(n,0,0),e}else if(t.data){const e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(Ci(e[i]/255)*255):e[i]=Ci(e[i]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let su=0;class mc{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:su++}),this.uuid=Ri(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const i={uuid:this.uuid,url:""},n=this.data;if(n!==null){let s;if(Array.isArray(n)){s=[];for(let o=0,a=n.length;o<a;o++)n[o].isDataTexture?s.push(Rr(n[o].image)):s.push(Rr(n[o]))}else s=Rr(n);i.url=s}return e||(t.images[this.uuid]=i),i}}function Rr(r){return typeof HTMLImageElement<"u"&&r instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&r instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&r instanceof ImageBitmap?nu.getDataURL(r):r.data?{data:Array.from(r.data),width:r.width,height:r.height,type:r.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let ru=0;class Oe extends Qn{constructor(t=Oe.DEFAULT_IMAGE,e=Oe.DEFAULT_MAPPING,i=an,n=an,s=hi,o=Gi,a=ii,c=Di,l=Oe.DEFAULT_ANISOTROPY,h=ti){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:ru++}),this.uuid=Ri(),this.name="",this.source=new mc(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=n,this.magFilter=s,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new it(0,0),this.repeat=new it(1,1),this.center=new it(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ut,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==ic)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Ss:t.x=t.x-Math.floor(t.x);break;case an:t.x=t.x<0?0:1;break;case To:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Ss:t.y=t.y-Math.floor(t.y);break;case an:t.y=t.y<0?0:1;break;case To:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}Oe.DEFAULT_IMAGE=null;Oe.DEFAULT_MAPPING=ic;Oe.DEFAULT_ANISOTROPY=1;class oe{constructor(t=0,e=0,i=0,n=1){oe.prototype.isVector4=!0,this.x=t,this.y=e,this.z=i,this.w=n}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,n){return this.x=t,this.y=e,this.z=i,this.w=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,i=this.y,n=this.z,s=this.w,o=t.elements;return this.x=o[0]*e+o[4]*i+o[8]*n+o[12]*s,this.y=o[1]*e+o[5]*i+o[9]*n+o[13]*s,this.z=o[2]*e+o[6]*i+o[10]*n+o[14]*s,this.w=o[3]*e+o[7]*i+o[11]*n+o[15]*s,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,n,s;const c=t.elements,l=c[0],h=c[4],u=c[8],d=c[1],f=c[5],g=c[9],v=c[2],m=c[6],p=c[10];if(Math.abs(h-d)<.01&&Math.abs(u-v)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+v)<.1&&Math.abs(g+m)<.1&&Math.abs(l+f+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const E=(l+1)/2,y=(f+1)/2,P=(p+1)/2,b=(h+d)/4,T=(u+v)/4,R=(g+m)/4;return E>y&&E>P?E<.01?(i=0,n=.707106781,s=.707106781):(i=Math.sqrt(E),n=b/i,s=T/i):y>P?y<.01?(i=.707106781,n=0,s=.707106781):(n=Math.sqrt(y),i=b/n,s=R/n):P<.01?(i=.707106781,n=.707106781,s=0):(s=Math.sqrt(P),i=T/s,n=R/s),this.set(i,n,s,e),this}let _=Math.sqrt((m-g)*(m-g)+(u-v)*(u-v)+(d-h)*(d-h));return Math.abs(_)<.001&&(_=1),this.x=(m-g)/_,this.y=(u-v)/_,this.z=(d-h)/_,this.w=Math.acos((l+f+p-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=zt(this.x,t.x,e.x),this.y=zt(this.y,t.y,e.y),this.z=zt(this.z,t.z,e.z),this.w=zt(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=zt(this.x,t,e),this.y=zt(this.y,t,e),this.z=zt(this.z,t,e),this.w=zt(this.w,t,e),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(zt(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class ou extends Qn{constructor(t=1,e=1,i={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new oe(0,0,t,e),this.scissorTest=!1,this.viewport=new oe(0,0,t,e);const n={width:t,height:e,depth:1};i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:hi,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},i);const s=new Oe(n,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace);s.flipY=!1,s.generateMipmaps=i.generateMipmaps,s.internalFormat=i.internalFormat,this.textures=[];const o=i.count;for(let a=0;a<o;a++)this.textures[a]=s.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let n=0,s=this.textures.length;n<s;n++)this.textures[n].image.width=t,this.textures[n].image.height=e,this.textures[n].image.depth=i;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let i=0,n=t.textures.length;i<n;i++)this.textures[i]=t.textures[i].clone(),this.textures[i].isRenderTargetTexture=!0,this.textures[i].renderTarget=this;const e=Object.assign({},t.texture.image);return this.texture.source=new mc(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class ui extends ou{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}}class gc extends Oe{constructor(t=null,e=1,i=1,n=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:n},this.magFilter=$e,this.minFilter=$e,this.wrapR=an,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class au extends Oe{constructor(t=null,e=1,i=1,n=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:n},this.magFilter=$e,this.minFilter=$e,this.wrapR=an,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class As{constructor(t=0,e=0,i=0,n=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=n}static slerpFlat(t,e,i,n,s,o,a){let c=i[n+0],l=i[n+1],h=i[n+2],u=i[n+3];const d=s[o+0],f=s[o+1],g=s[o+2],v=s[o+3];if(a===0){t[e+0]=c,t[e+1]=l,t[e+2]=h,t[e+3]=u;return}if(a===1){t[e+0]=d,t[e+1]=f,t[e+2]=g,t[e+3]=v;return}if(u!==v||c!==d||l!==f||h!==g){let m=1-a;const p=c*d+l*f+h*g+u*v,_=p>=0?1:-1,E=1-p*p;if(E>Number.EPSILON){const P=Math.sqrt(E),b=Math.atan2(P,p*_);m=Math.sin(m*b)/P,a=Math.sin(a*b)/P}const y=a*_;if(c=c*m+d*y,l=l*m+f*y,h=h*m+g*y,u=u*m+v*y,m===1-a){const P=1/Math.sqrt(c*c+l*l+h*h+u*u);c*=P,l*=P,h*=P,u*=P}}t[e]=c,t[e+1]=l,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,i,n,s,o){const a=i[n],c=i[n+1],l=i[n+2],h=i[n+3],u=s[o],d=s[o+1],f=s[o+2],g=s[o+3];return t[e]=a*g+h*u+c*f-l*d,t[e+1]=c*g+h*d+l*u-a*f,t[e+2]=l*g+h*f+a*d-c*u,t[e+3]=h*g-a*u-c*d-l*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,n){return this._x=t,this._y=e,this._z=i,this._w=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const i=t._x,n=t._y,s=t._z,o=t._order,a=Math.cos,c=Math.sin,l=a(i/2),h=a(n/2),u=a(s/2),d=c(i/2),f=c(n/2),g=c(s/2);switch(o){case"XYZ":this._x=d*h*u+l*f*g,this._y=l*f*u-d*h*g,this._z=l*h*g+d*f*u,this._w=l*h*u-d*f*g;break;case"YXZ":this._x=d*h*u+l*f*g,this._y=l*f*u-d*h*g,this._z=l*h*g-d*f*u,this._w=l*h*u+d*f*g;break;case"ZXY":this._x=d*h*u-l*f*g,this._y=l*f*u+d*h*g,this._z=l*h*g+d*f*u,this._w=l*h*u-d*f*g;break;case"ZYX":this._x=d*h*u-l*f*g,this._y=l*f*u+d*h*g,this._z=l*h*g-d*f*u,this._w=l*h*u+d*f*g;break;case"YZX":this._x=d*h*u+l*f*g,this._y=l*f*u+d*h*g,this._z=l*h*g-d*f*u,this._w=l*h*u-d*f*g;break;case"XZY":this._x=d*h*u-l*f*g,this._y=l*f*u-d*h*g,this._z=l*h*g+d*f*u,this._w=l*h*u+d*f*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const i=e/2,n=Math.sin(i);return this._x=t.x*n,this._y=t.y*n,this._z=t.z*n,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,i=e[0],n=e[4],s=e[8],o=e[1],a=e[5],c=e[9],l=e[2],h=e[6],u=e[10],d=i+a+u;if(d>0){const f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-c)*f,this._y=(s-l)*f,this._z=(o-n)*f}else if(i>a&&i>u){const f=2*Math.sqrt(1+i-a-u);this._w=(h-c)/f,this._x=.25*f,this._y=(n+o)/f,this._z=(s+l)/f}else if(a>u){const f=2*Math.sqrt(1+a-i-u);this._w=(s-l)/f,this._x=(n+o)/f,this._y=.25*f,this._z=(c+h)/f}else{const f=2*Math.sqrt(1+u-i-a);this._w=(o-n)/f,this._x=(s+l)/f,this._y=(c+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<Number.EPSILON?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(zt(this.dot(t),-1,1)))}rotateTowards(t,e){const i=this.angleTo(t);if(i===0)return this;const n=Math.min(1,e/i);return this.slerp(t,n),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const i=t._x,n=t._y,s=t._z,o=t._w,a=e._x,c=e._y,l=e._z,h=e._w;return this._x=i*h+o*a+n*l-s*c,this._y=n*h+o*c+s*a-i*l,this._z=s*h+o*l+i*c-n*a,this._w=o*h-i*a-n*c-s*l,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const i=this._x,n=this._y,s=this._z,o=this._w;let a=o*t._w+i*t._x+n*t._y+s*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=i,this._y=n,this._z=s,this;const c=1-a*a;if(c<=Number.EPSILON){const f=1-e;return this._w=f*o+e*this._w,this._x=f*i+e*this._x,this._y=f*n+e*this._y,this._z=f*s+e*this._z,this.normalize(),this}const l=Math.sqrt(c),h=Math.atan2(l,a),u=Math.sin((1-e)*h)/l,d=Math.sin(e*h)/l;return this._w=o*u+this._w*d,this._x=i*u+this._x*d,this._y=n*u+this._y*d,this._z=s*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),n=Math.sqrt(1-i),s=Math.sqrt(i);return this.set(n*Math.sin(t),n*Math.cos(t),s*Math.sin(e),s*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class A{constructor(t=0,e=0,i=0){A.prototype.isVector3=!0,this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Ga.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Ga.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,i=this.y,n=this.z,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6]*n,this.y=s[1]*e+s[4]*i+s[7]*n,this.z=s[2]*e+s[5]*i+s[8]*n,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,i=this.y,n=this.z,s=t.elements,o=1/(s[3]*e+s[7]*i+s[11]*n+s[15]);return this.x=(s[0]*e+s[4]*i+s[8]*n+s[12])*o,this.y=(s[1]*e+s[5]*i+s[9]*n+s[13])*o,this.z=(s[2]*e+s[6]*i+s[10]*n+s[14])*o,this}applyQuaternion(t){const e=this.x,i=this.y,n=this.z,s=t.x,o=t.y,a=t.z,c=t.w,l=2*(o*n-a*i),h=2*(a*e-s*n),u=2*(s*i-o*e);return this.x=e+c*l+o*u-a*h,this.y=i+c*h+a*l-s*u,this.z=n+c*u+s*h-o*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,i=this.y,n=this.z,s=t.elements;return this.x=s[0]*e+s[4]*i+s[8]*n,this.y=s[1]*e+s[5]*i+s[9]*n,this.z=s[2]*e+s[6]*i+s[10]*n,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=zt(this.x,t.x,e.x),this.y=zt(this.y,t.y,e.y),this.z=zt(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=zt(this.x,t,e),this.y=zt(this.y,t,e),this.z=zt(this.z,t,e),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(zt(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const i=t.x,n=t.y,s=t.z,o=e.x,a=e.y,c=e.z;return this.x=n*c-s*a,this.y=s*o-i*c,this.z=i*a-n*o,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return Cr.copy(this).projectOnVector(t),this.sub(Cr)}reflect(t){return this.sub(Cr.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const i=this.dot(t)/e;return Math.acos(zt(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,i=this.y-t.y,n=this.z-t.z;return e*e+i*i+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){const n=Math.sin(e)*t;return this.x=n*Math.sin(i),this.y=Math.cos(e)*t,this.z=n*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),n=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=n,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Cr=new A,Ga=new As;class dn{constructor(t=new A(1/0,1/0,1/0),e=new A(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(ri.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(ri.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const i=ri.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const i=t.geometry;if(i!==void 0){const s=i.getAttribute("position");if(e===!0&&s!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=s.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,ri):ri.fromBufferAttribute(s,o),ri.applyMatrix4(t.matrixWorld),this.expandByPoint(ri);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Is.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Is.copy(i.boundingBox)),Is.applyMatrix4(t.matrixWorld),this.union(Is)}const n=t.children;for(let s=0,o=n.length;s<o;s++)this.expandByObject(n[s],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,ri),ri.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(rs),Ds.subVectors(this.max,rs),vn.subVectors(t.a,rs),_n.subVectors(t.b,rs),xn.subVectors(t.c,rs),Ui.subVectors(_n,vn),Ni.subVectors(xn,_n),$i.subVectors(vn,xn);let e=[0,-Ui.z,Ui.y,0,-Ni.z,Ni.y,0,-$i.z,$i.y,Ui.z,0,-Ui.x,Ni.z,0,-Ni.x,$i.z,0,-$i.x,-Ui.y,Ui.x,0,-Ni.y,Ni.x,0,-$i.y,$i.x,0];return!Pr(e,vn,_n,xn,Ds)||(e=[1,0,0,0,1,0,0,0,1],!Pr(e,vn,_n,xn,Ds))?!1:(Us.crossVectors(Ui,Ni),e=[Us.x,Us.y,Us.z],Pr(e,vn,_n,xn,Ds))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,ri).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(ri).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(_i[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),_i[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),_i[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),_i[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),_i[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),_i[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),_i[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),_i[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(_i),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}}const _i=[new A,new A,new A,new A,new A,new A,new A,new A],ri=new A,Is=new dn,vn=new A,_n=new A,xn=new A,Ui=new A,Ni=new A,$i=new A,rs=new A,Ds=new A,Us=new A,Ki=new A;function Pr(r,t,e,i,n){for(let s=0,o=r.length-3;s<=o;s+=3){Ki.fromArray(r,s);const a=n.x*Math.abs(Ki.x)+n.y*Math.abs(Ki.y)+n.z*Math.abs(Ki.z),c=t.dot(Ki),l=e.dot(Ki),h=i.dot(Ki);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>a)return!1}return!0}const lu=new dn,os=new A,Lr=new A;class ts{constructor(t=new A,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const i=this.center;e!==void 0?i.copy(e):lu.setFromPoints(t).getCenter(i);let n=0;for(let s=0,o=t.length;s<o;s++)n=Math.max(n,i.distanceToSquared(t[s]));return this.radius=Math.sqrt(n),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;os.subVectors(t,this.center);const e=os.lengthSq();if(e>this.radius*this.radius){const i=Math.sqrt(e),n=(i-this.radius)*.5;this.center.addScaledVector(os,n/i),this.radius+=n}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Lr.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(os.copy(t.center).add(Lr)),this.expandByPoint(os.copy(t.center).sub(Lr))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}}const xi=new A,Ir=new A,Ns=new A,Oi=new A,Dr=new A,Os=new A,Ur=new A;class vc{constructor(t=new A,e=new A(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,xi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=xi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(xi.copy(this.origin).addScaledVector(this.direction,e),xi.distanceToSquared(t))}distanceSqToSegment(t,e,i,n){Ir.copy(t).add(e).multiplyScalar(.5),Ns.copy(e).sub(t).normalize(),Oi.copy(this.origin).sub(Ir);const s=t.distanceTo(e)*.5,o=-this.direction.dot(Ns),a=Oi.dot(this.direction),c=-Oi.dot(Ns),l=Oi.lengthSq(),h=Math.abs(1-o*o);let u,d,f,g;if(h>0)if(u=o*c-a,d=o*a-c,g=s*h,u>=0)if(d>=-g)if(d<=g){const v=1/h;u*=v,d*=v,f=u*(u+o*d+2*a)+d*(o*u+d+2*c)+l}else d=s,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*c)+l;else d=-s,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*c)+l;else d<=-g?(u=Math.max(0,-(-o*s+a)),d=u>0?-s:Math.min(Math.max(-s,-c),s),f=-u*u+d*(d+2*c)+l):d<=g?(u=0,d=Math.min(Math.max(-s,-c),s),f=d*(d+2*c)+l):(u=Math.max(0,-(o*s+a)),d=u>0?s:Math.min(Math.max(-s,-c),s),f=-u*u+d*(d+2*c)+l);else d=o>0?-s:s,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*c)+l;return i&&i.copy(this.origin).addScaledVector(this.direction,u),n&&n.copy(Ir).addScaledVector(Ns,d),f}intersectSphere(t,e){xi.subVectors(t.center,this.origin);const i=xi.dot(this.direction),n=xi.dot(xi)-i*i,s=t.radius*t.radius;if(n>s)return null;const o=Math.sqrt(s-n),a=i-o,c=i+o;return c<0?null:a<0?this.at(c,e):this.at(a,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){const i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,n,s,o,a,c;const l=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return l>=0?(i=(t.min.x-d.x)*l,n=(t.max.x-d.x)*l):(i=(t.max.x-d.x)*l,n=(t.min.x-d.x)*l),h>=0?(s=(t.min.y-d.y)*h,o=(t.max.y-d.y)*h):(s=(t.max.y-d.y)*h,o=(t.min.y-d.y)*h),i>o||s>n||((s>i||isNaN(i))&&(i=s),(o<n||isNaN(n))&&(n=o),u>=0?(a=(t.min.z-d.z)*u,c=(t.max.z-d.z)*u):(a=(t.max.z-d.z)*u,c=(t.min.z-d.z)*u),i>c||a>n)||((a>i||i!==i)&&(i=a),(c<n||n!==n)&&(n=c),n<0)?null:this.at(i>=0?i:n,e)}intersectsBox(t){return this.intersectBox(t,xi)!==null}intersectTriangle(t,e,i,n,s){Dr.subVectors(e,t),Os.subVectors(i,t),Ur.crossVectors(Dr,Os);let o=this.direction.dot(Ur),a;if(o>0){if(n)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Oi.subVectors(this.origin,t);const c=a*this.direction.dot(Os.crossVectors(Oi,Os));if(c<0)return null;const l=a*this.direction.dot(Dr.cross(Oi));if(l<0||c+l>o)return null;const h=-a*Oi.dot(Ur);return h<0?null:this.at(h/o,s)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class re{constructor(t,e,i,n,s,o,a,c,l,h,u,d,f,g,v,m){re.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,n,s,o,a,c,l,h,u,d,f,g,v,m)}set(t,e,i,n,s,o,a,c,l,h,u,d,f,g,v,m){const p=this.elements;return p[0]=t,p[4]=e,p[8]=i,p[12]=n,p[1]=s,p[5]=o,p[9]=a,p[13]=c,p[2]=l,p[6]=h,p[10]=u,p[14]=d,p[3]=f,p[7]=g,p[11]=v,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new re().fromArray(this.elements)}copy(t){const e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){const e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,i=t.elements,n=1/yn.setFromMatrixColumn(t,0).length(),s=1/yn.setFromMatrixColumn(t,1).length(),o=1/yn.setFromMatrixColumn(t,2).length();return e[0]=i[0]*n,e[1]=i[1]*n,e[2]=i[2]*n,e[3]=0,e[4]=i[4]*s,e[5]=i[5]*s,e[6]=i[6]*s,e[7]=0,e[8]=i[8]*o,e[9]=i[9]*o,e[10]=i[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,i=t.x,n=t.y,s=t.z,o=Math.cos(i),a=Math.sin(i),c=Math.cos(n),l=Math.sin(n),h=Math.cos(s),u=Math.sin(s);if(t.order==="XYZ"){const d=o*h,f=o*u,g=a*h,v=a*u;e[0]=c*h,e[4]=-c*u,e[8]=l,e[1]=f+g*l,e[5]=d-v*l,e[9]=-a*c,e[2]=v-d*l,e[6]=g+f*l,e[10]=o*c}else if(t.order==="YXZ"){const d=c*h,f=c*u,g=l*h,v=l*u;e[0]=d+v*a,e[4]=g*a-f,e[8]=o*l,e[1]=o*u,e[5]=o*h,e[9]=-a,e[2]=f*a-g,e[6]=v+d*a,e[10]=o*c}else if(t.order==="ZXY"){const d=c*h,f=c*u,g=l*h,v=l*u;e[0]=d-v*a,e[4]=-o*u,e[8]=g+f*a,e[1]=f+g*a,e[5]=o*h,e[9]=v-d*a,e[2]=-o*l,e[6]=a,e[10]=o*c}else if(t.order==="ZYX"){const d=o*h,f=o*u,g=a*h,v=a*u;e[0]=c*h,e[4]=g*l-f,e[8]=d*l+v,e[1]=c*u,e[5]=v*l+d,e[9]=f*l-g,e[2]=-l,e[6]=a*c,e[10]=o*c}else if(t.order==="YZX"){const d=o*c,f=o*l,g=a*c,v=a*l;e[0]=c*h,e[4]=v-d*u,e[8]=g*u+f,e[1]=u,e[5]=o*h,e[9]=-a*h,e[2]=-l*h,e[6]=f*u+g,e[10]=d-v*u}else if(t.order==="XZY"){const d=o*c,f=o*l,g=a*c,v=a*l;e[0]=c*h,e[4]=-u,e[8]=l*h,e[1]=d*u+v,e[5]=o*h,e[9]=f*u-g,e[2]=g*u-f,e[6]=a*h,e[10]=v*u+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(cu,t,hu)}lookAt(t,e,i){const n=this.elements;return Xe.subVectors(t,e),Xe.lengthSq()===0&&(Xe.z=1),Xe.normalize(),Fi.crossVectors(i,Xe),Fi.lengthSq()===0&&(Math.abs(i.z)===1?Xe.x+=1e-4:Xe.z+=1e-4,Xe.normalize(),Fi.crossVectors(i,Xe)),Fi.normalize(),Fs.crossVectors(Xe,Fi),n[0]=Fi.x,n[4]=Fs.x,n[8]=Xe.x,n[1]=Fi.y,n[5]=Fs.y,n[9]=Xe.y,n[2]=Fi.z,n[6]=Fs.z,n[10]=Xe.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const i=t.elements,n=e.elements,s=this.elements,o=i[0],a=i[4],c=i[8],l=i[12],h=i[1],u=i[5],d=i[9],f=i[13],g=i[2],v=i[6],m=i[10],p=i[14],_=i[3],E=i[7],y=i[11],P=i[15],b=n[0],T=n[4],R=n[8],S=n[12],x=n[1],L=n[5],F=n[9],B=n[13],H=n[2],X=n[6],W=n[10],J=n[14],G=n[3],rt=n[7],pt=n[11],St=n[15];return s[0]=o*b+a*x+c*H+l*G,s[4]=o*T+a*L+c*X+l*rt,s[8]=o*R+a*F+c*W+l*pt,s[12]=o*S+a*B+c*J+l*St,s[1]=h*b+u*x+d*H+f*G,s[5]=h*T+u*L+d*X+f*rt,s[9]=h*R+u*F+d*W+f*pt,s[13]=h*S+u*B+d*J+f*St,s[2]=g*b+v*x+m*H+p*G,s[6]=g*T+v*L+m*X+p*rt,s[10]=g*R+v*F+m*W+p*pt,s[14]=g*S+v*B+m*J+p*St,s[3]=_*b+E*x+y*H+P*G,s[7]=_*T+E*L+y*X+P*rt,s[11]=_*R+E*F+y*W+P*pt,s[15]=_*S+E*B+y*J+P*St,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],i=t[4],n=t[8],s=t[12],o=t[1],a=t[5],c=t[9],l=t[13],h=t[2],u=t[6],d=t[10],f=t[14],g=t[3],v=t[7],m=t[11],p=t[15];return g*(+s*c*u-n*l*u-s*a*d+i*l*d+n*a*f-i*c*f)+v*(+e*c*f-e*l*d+s*o*d-n*o*f+n*l*h-s*c*h)+m*(+e*l*u-e*a*f-s*o*u+i*o*f+s*a*h-i*l*h)+p*(-n*a*h-e*c*u+e*a*d+n*o*u-i*o*d+i*c*h)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){const n=this.elements;return t.isVector3?(n[12]=t.x,n[13]=t.y,n[14]=t.z):(n[12]=t,n[13]=e,n[14]=i),this}invert(){const t=this.elements,e=t[0],i=t[1],n=t[2],s=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],u=t[9],d=t[10],f=t[11],g=t[12],v=t[13],m=t[14],p=t[15],_=u*m*l-v*d*l+v*c*f-a*m*f-u*c*p+a*d*p,E=g*d*l-h*m*l-g*c*f+o*m*f+h*c*p-o*d*p,y=h*v*l-g*u*l+g*a*f-o*v*f-h*a*p+o*u*p,P=g*u*c-h*v*c-g*a*d+o*v*d+h*a*m-o*u*m,b=e*_+i*E+n*y+s*P;if(b===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const T=1/b;return t[0]=_*T,t[1]=(v*d*s-u*m*s-v*n*f+i*m*f+u*n*p-i*d*p)*T,t[2]=(a*m*s-v*c*s+v*n*l-i*m*l-a*n*p+i*c*p)*T,t[3]=(u*c*s-a*d*s-u*n*l+i*d*l+a*n*f-i*c*f)*T,t[4]=E*T,t[5]=(h*m*s-g*d*s+g*n*f-e*m*f-h*n*p+e*d*p)*T,t[6]=(g*c*s-o*m*s-g*n*l+e*m*l+o*n*p-e*c*p)*T,t[7]=(o*d*s-h*c*s+h*n*l-e*d*l-o*n*f+e*c*f)*T,t[8]=y*T,t[9]=(g*u*s-h*v*s-g*i*f+e*v*f+h*i*p-e*u*p)*T,t[10]=(o*v*s-g*a*s+g*i*l-e*v*l-o*i*p+e*a*p)*T,t[11]=(h*a*s-o*u*s-h*i*l+e*u*l+o*i*f-e*a*f)*T,t[12]=P*T,t[13]=(h*v*n-g*u*n+g*i*d-e*v*d-h*i*m+e*u*m)*T,t[14]=(g*a*n-o*v*n-g*i*c+e*v*c+o*i*m-e*a*m)*T,t[15]=(o*u*n-h*a*n+h*i*c-e*u*c-o*i*d+e*a*d)*T,this}scale(t){const e=this.elements,i=t.x,n=t.y,s=t.z;return e[0]*=i,e[4]*=n,e[8]*=s,e[1]*=i,e[5]*=n,e[9]*=s,e[2]*=i,e[6]*=n,e[10]*=s,e[3]*=i,e[7]*=n,e[11]*=s,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],n=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,n))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const i=Math.cos(e),n=Math.sin(e),s=1-i,o=t.x,a=t.y,c=t.z,l=s*o,h=s*a;return this.set(l*o+i,l*a-n*c,l*c+n*a,0,l*a+n*c,h*a+i,h*c-n*o,0,l*c-n*a,h*c+n*o,s*c*c+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,n,s,o){return this.set(1,i,s,0,t,1,o,0,e,n,1,0,0,0,0,1),this}compose(t,e,i){const n=this.elements,s=e._x,o=e._y,a=e._z,c=e._w,l=s+s,h=o+o,u=a+a,d=s*l,f=s*h,g=s*u,v=o*h,m=o*u,p=a*u,_=c*l,E=c*h,y=c*u,P=i.x,b=i.y,T=i.z;return n[0]=(1-(v+p))*P,n[1]=(f+y)*P,n[2]=(g-E)*P,n[3]=0,n[4]=(f-y)*b,n[5]=(1-(d+p))*b,n[6]=(m+_)*b,n[7]=0,n[8]=(g+E)*T,n[9]=(m-_)*T,n[10]=(1-(d+v))*T,n[11]=0,n[12]=t.x,n[13]=t.y,n[14]=t.z,n[15]=1,this}decompose(t,e,i){const n=this.elements;let s=yn.set(n[0],n[1],n[2]).length();const o=yn.set(n[4],n[5],n[6]).length(),a=yn.set(n[8],n[9],n[10]).length();this.determinant()<0&&(s=-s),t.x=n[12],t.y=n[13],t.z=n[14],oi.copy(this);const l=1/s,h=1/o,u=1/a;return oi.elements[0]*=l,oi.elements[1]*=l,oi.elements[2]*=l,oi.elements[4]*=h,oi.elements[5]*=h,oi.elements[6]*=h,oi.elements[8]*=u,oi.elements[9]*=u,oi.elements[10]*=u,e.setFromRotationMatrix(oi),i.x=s,i.y=o,i.z=a,this}makePerspective(t,e,i,n,s,o,a=bi){const c=this.elements,l=2*s/(e-t),h=2*s/(i-n),u=(e+t)/(e-t),d=(i+n)/(i-n);let f,g;if(a===bi)f=-(o+s)/(o-s),g=-2*o*s/(o-s);else if(a===mr)f=-o/(o-s),g=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=l,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=h,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=f,c[14]=g,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,i,n,s,o,a=bi){const c=this.elements,l=1/(e-t),h=1/(i-n),u=1/(o-s),d=(e+t)*l,f=(i+n)*h;let g,v;if(a===bi)g=(o+s)*u,v=-2*u;else if(a===mr)g=s*u,v=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=2*l,c[4]=0,c[8]=0,c[12]=-d,c[1]=0,c[5]=2*h,c[9]=0,c[13]=-f,c[2]=0,c[6]=0,c[10]=v,c[14]=-g,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){const e=this.elements,i=t.elements;for(let n=0;n<16;n++)if(e[n]!==i[n])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){const i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}}const yn=new A,oi=new re,cu=new A(0,0,0),hu=new A(1,1,1),Fi=new A,Fs=new A,Xe=new A,Va=new re,Wa=new As;class mi{constructor(t=0,e=0,i=0,n=mi.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=n}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,n=this._order){return this._x=t,this._y=e,this._z=i,this._order=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){const n=t.elements,s=n[0],o=n[4],a=n[8],c=n[1],l=n[5],h=n[9],u=n[2],d=n[6],f=n[10];switch(e){case"XYZ":this._y=Math.asin(zt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(d,l),this._z=0);break;case"YXZ":this._x=Math.asin(-zt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,s),this._z=0);break;case"ZXY":this._x=Math.asin(zt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,s));break;case"ZYX":this._y=Math.asin(-zt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(c,s)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(zt(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-u,s)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-zt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,l),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-h,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return Va.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Va,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Wa.setFromEuler(this),this.setFromQuaternion(Wa,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}mi.DEFAULT_ORDER="XYZ";class _c{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let uu=0;const Xa=new A,Mn=new As,yi=new re,zs=new A,as=new A,du=new A,fu=new As,Ya=new A(1,0,0),qa=new A(0,1,0),$a=new A(0,0,1),Ka={type:"added"},pu={type:"removed"},Sn={type:"childadded",child:null},Nr={type:"childremoved",child:null};class fe extends Qn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:uu++}),this.uuid=Ri(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=fe.DEFAULT_UP.clone();const t=new A,e=new mi,i=new As,n=new A(1,1,1);function s(){i.setFromEuler(e,!1)}function o(){e.setFromQuaternion(i,void 0,!1)}e._onChange(s),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:n},modelViewMatrix:{value:new re},normalMatrix:{value:new Ut}}),this.matrix=new re,this.matrixWorld=new re,this.matrixAutoUpdate=fe.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=fe.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new _c,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Mn.setFromAxisAngle(t,e),this.quaternion.multiply(Mn),this}rotateOnWorldAxis(t,e){return Mn.setFromAxisAngle(t,e),this.quaternion.premultiply(Mn),this}rotateX(t){return this.rotateOnAxis(Ya,t)}rotateY(t){return this.rotateOnAxis(qa,t)}rotateZ(t){return this.rotateOnAxis($a,t)}translateOnAxis(t,e){return Xa.copy(t).applyQuaternion(this.quaternion),this.position.add(Xa.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Ya,t)}translateY(t){return this.translateOnAxis(qa,t)}translateZ(t){return this.translateOnAxis($a,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(yi.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?zs.copy(t):zs.set(t,e,i);const n=this.parent;this.updateWorldMatrix(!0,!1),as.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?yi.lookAt(as,zs,this.up):yi.lookAt(zs,as,this.up),this.quaternion.setFromRotationMatrix(yi),n&&(yi.extractRotation(n.matrixWorld),Mn.setFromRotationMatrix(yi),this.quaternion.premultiply(Mn.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Ka),Sn.child=t,this.dispatchEvent(Sn),Sn.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(pu),Nr.child=t,this.dispatchEvent(Nr),Nr.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),yi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),yi.multiply(t.parent.matrixWorld)),t.applyMatrix4(yi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Ka),Sn.child=t,this.dispatchEvent(Sn),Sn.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,n=this.children.length;i<n;i++){const o=this.children[i].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);const n=this.children;for(let s=0,o=n.length;s<o;s++)n[s].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(as,t,du),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(as,fu,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let i=0,n=e.length;i<n;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let i=0,n=e.length;i<n;i++)e[i].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let i=0,n=e.length;i<n;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e){const i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const n=this.children;for(let s=0,o=n.length;s<o;s++)n[s].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const n={};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.castShadow===!0&&(n.castShadow=!0),this.receiveShadow===!0&&(n.receiveShadow=!0),this.visible===!1&&(n.visible=!1),this.frustumCulled===!1&&(n.frustumCulled=!1),this.renderOrder!==0&&(n.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(n.userData=this.userData),n.layers=this.layers.mask,n.matrix=this.matrix.toArray(),n.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(n.matrixAutoUpdate=!1),this.isInstancedMesh&&(n.type="InstancedMesh",n.count=this.count,n.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(n.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(n.type="BatchedMesh",n.perObjectFrustumCulled=this.perObjectFrustumCulled,n.sortObjects=this.sortObjects,n.drawRanges=this._drawRanges,n.reservedRanges=this._reservedRanges,n.visibility=this._visibility,n.active=this._active,n.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),n.maxInstanceCount=this._maxInstanceCount,n.maxVertexCount=this._maxVertexCount,n.maxIndexCount=this._maxIndexCount,n.geometryInitialized=this._geometryInitialized,n.geometryCount=this._geometryCount,n.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(n.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(n.boundingSphere={center:n.boundingSphere.center.toArray(),radius:n.boundingSphere.radius}),this.boundingBox!==null&&(n.boundingBox={min:n.boundingBox.min.toArray(),max:n.boundingBox.max.toArray()}));function s(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?n.background=this.background.toJSON():this.background.isTexture&&(n.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(n.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){n.geometry=s(t.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const c=a.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){const u=c[l];s(t.shapes,u)}else s(t.shapes,c)}}if(this.isSkinnedMesh&&(n.bindMode=this.bindMode,n.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(t.skeletons,this.skeleton),n.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(s(t.materials,this.material[c]));n.material=a}else n.material=s(t.materials,this.material);if(this.children.length>0){n.children=[];for(let a=0;a<this.children.length;a++)n.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){n.animations=[];for(let a=0;a<this.animations.length;a++){const c=this.animations[a];n.animations.push(s(t.animations,c))}}if(e){const a=o(t.geometries),c=o(t.materials),l=o(t.textures),h=o(t.images),u=o(t.shapes),d=o(t.skeletons),f=o(t.animations),g=o(t.nodes);a.length>0&&(i.geometries=a),c.length>0&&(i.materials=c),l.length>0&&(i.textures=l),h.length>0&&(i.images=h),u.length>0&&(i.shapes=u),d.length>0&&(i.skeletons=d),f.length>0&&(i.animations=f),g.length>0&&(i.nodes=g)}return i.object=n,i;function o(a){const c=[];for(const l in a){const h=a[l];delete h.metadata,c.push(h)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){const n=t.children[i];this.add(n.clone())}return this}}fe.DEFAULT_UP=new A(0,1,0);fe.DEFAULT_MATRIX_AUTO_UPDATE=!0;fe.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const ai=new A,Mi=new A,Or=new A,Si=new A,wn=new A,En=new A,Za=new A,Fr=new A,zr=new A,Br=new A,kr=new oe,Hr=new oe,Gr=new oe;class ei{constructor(t=new A,e=new A,i=new A){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,n){n.subVectors(i,e),ai.subVectors(t,e),n.cross(ai);const s=n.lengthSq();return s>0?n.multiplyScalar(1/Math.sqrt(s)):n.set(0,0,0)}static getBarycoord(t,e,i,n,s){ai.subVectors(n,e),Mi.subVectors(i,e),Or.subVectors(t,e);const o=ai.dot(ai),a=ai.dot(Mi),c=ai.dot(Or),l=Mi.dot(Mi),h=Mi.dot(Or),u=o*l-a*a;if(u===0)return s.set(0,0,0),null;const d=1/u,f=(l*c-a*h)*d,g=(o*h-a*c)*d;return s.set(1-f-g,g,f)}static containsPoint(t,e,i,n){return this.getBarycoord(t,e,i,n,Si)===null?!1:Si.x>=0&&Si.y>=0&&Si.x+Si.y<=1}static getInterpolation(t,e,i,n,s,o,a,c){return this.getBarycoord(t,e,i,n,Si)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(s,Si.x),c.addScaledVector(o,Si.y),c.addScaledVector(a,Si.z),c)}static getInterpolatedAttribute(t,e,i,n,s,o){return kr.setScalar(0),Hr.setScalar(0),Gr.setScalar(0),kr.fromBufferAttribute(t,e),Hr.fromBufferAttribute(t,i),Gr.fromBufferAttribute(t,n),o.setScalar(0),o.addScaledVector(kr,s.x),o.addScaledVector(Hr,s.y),o.addScaledVector(Gr,s.z),o}static isFrontFacing(t,e,i,n){return ai.subVectors(i,e),Mi.subVectors(t,e),ai.cross(Mi).dot(n)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,n){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[n]),this}setFromAttributeAndIndices(t,e,i,n){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,n),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return ai.subVectors(this.c,this.b),Mi.subVectors(this.a,this.b),ai.cross(Mi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return ei.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return ei.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,n,s){return ei.getInterpolation(t,this.a,this.b,this.c,e,i,n,s)}containsPoint(t){return ei.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return ei.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const i=this.a,n=this.b,s=this.c;let o,a;wn.subVectors(n,i),En.subVectors(s,i),Fr.subVectors(t,i);const c=wn.dot(Fr),l=En.dot(Fr);if(c<=0&&l<=0)return e.copy(i);zr.subVectors(t,n);const h=wn.dot(zr),u=En.dot(zr);if(h>=0&&u<=h)return e.copy(n);const d=c*u-h*l;if(d<=0&&c>=0&&h<=0)return o=c/(c-h),e.copy(i).addScaledVector(wn,o);Br.subVectors(t,s);const f=wn.dot(Br),g=En.dot(Br);if(g>=0&&f<=g)return e.copy(s);const v=f*l-c*g;if(v<=0&&l>=0&&g<=0)return a=l/(l-g),e.copy(i).addScaledVector(En,a);const m=h*g-f*u;if(m<=0&&u-h>=0&&f-g>=0)return Za.subVectors(s,n),a=(u-h)/(u-h+(f-g)),e.copy(n).addScaledVector(Za,a);const p=1/(m+v+d);return o=v*p,a=d*p,e.copy(i).addScaledVector(wn,o).addScaledVector(En,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const xc={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},zi={h:0,s:0,l:0},Bs={h:0,s:0,l:0};function Vr(r,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?r+(t-r)*6*e:e<1/2?t:e<2/3?r+(t-r)*6*(2/3-e):r}class Z{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){const n=t;n&&n.isColor?this.copy(n):typeof n=="number"?this.setHex(n):typeof n=="string"&&this.setStyle(n)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=_e){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Kt.toWorkingColorSpace(this,e),this}setRGB(t,e,i,n=Kt.workingColorSpace){return this.r=t,this.g=e,this.b=i,Kt.toWorkingColorSpace(this,n),this}setHSL(t,e,i,n=Kt.workingColorSpace){if(t=fa(t,1),e=zt(e,0,1),i=zt(i,0,1),e===0)this.r=this.g=this.b=i;else{const s=i<=.5?i*(1+e):i+e-i*e,o=2*i-s;this.r=Vr(o,s,t+1/3),this.g=Vr(o,s,t),this.b=Vr(o,s,t-1/3)}return Kt.toWorkingColorSpace(this,n),this}setStyle(t,e=_e){function i(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let n;if(n=/^(\w+)\(([^\)]*)\)/.exec(t)){let s;const o=n[1],a=n[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,e);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,e);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(n=/^\#([A-Fa-f\d]+)$/.exec(t)){const s=n[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(s,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=_e){const i=xc[t.toLowerCase()];return i!==void 0?this.setHex(i,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Ci(t.r),this.g=Ci(t.g),this.b=Ci(t.b),this}copyLinearToSRGB(t){return this.r=kn(t.r),this.g=kn(t.g),this.b=kn(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=_e){return Kt.fromWorkingColorSpace(Ne.copy(this),t),Math.round(zt(Ne.r*255,0,255))*65536+Math.round(zt(Ne.g*255,0,255))*256+Math.round(zt(Ne.b*255,0,255))}getHexString(t=_e){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Kt.workingColorSpace){Kt.fromWorkingColorSpace(Ne.copy(this),e);const i=Ne.r,n=Ne.g,s=Ne.b,o=Math.max(i,n,s),a=Math.min(i,n,s);let c,l;const h=(a+o)/2;if(a===o)c=0,l=0;else{const u=o-a;switch(l=h<=.5?u/(o+a):u/(2-o-a),o){case i:c=(n-s)/u+(n<s?6:0);break;case n:c=(s-i)/u+2;break;case s:c=(i-n)/u+4;break}c/=6}return t.h=c,t.s=l,t.l=h,t}getRGB(t,e=Kt.workingColorSpace){return Kt.fromWorkingColorSpace(Ne.copy(this),e),t.r=Ne.r,t.g=Ne.g,t.b=Ne.b,t}getStyle(t=_e){Kt.fromWorkingColorSpace(Ne.copy(this),t);const e=Ne.r,i=Ne.g,n=Ne.b;return t!==_e?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${n.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(n*255)})`}offsetHSL(t,e,i){return this.getHSL(zi),this.setHSL(zi.h+t,zi.s+e,zi.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(zi),t.getHSL(Bs);const i=_s(zi.h,Bs.h,e),n=_s(zi.s,Bs.s,e),s=_s(zi.l,Bs.l,e);return this.setHSL(i,n,s),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,i=this.g,n=this.b,s=t.elements;return this.r=s[0]*e+s[3]*i+s[6]*n,this.g=s[1]*e+s[4]*i+s[7]*n,this.b=s[2]*e+s[5]*i+s[8]*n,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Ne=new Z;Z.NAMES=xc;let mu=0;class fn extends Qn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:mu++}),this.uuid=Ri(),this.name="",this.type="Material",this.blending=zn,this.side=Ii,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=mo,this.blendDst=go,this.blendEquation=rn,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Z(0,0,0),this.blendAlpha=0,this.depthFunc=Vn,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Oa,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=mn,this.stencilZFail=mn,this.stencilZPass=mn,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const i=t[e];if(i===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const n=this[e];if(n===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}n&&n.isColor?n.set(i):n&&n.isVector3&&i&&i.isVector3?n.copy(i):this[e]=i}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==zn&&(i.blending=this.blending),this.side!==Ii&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==mo&&(i.blendSrc=this.blendSrc),this.blendDst!==go&&(i.blendDst=this.blendDst),this.blendEquation!==rn&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==Vn&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Oa&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==mn&&(i.stencilFail=this.stencilFail),this.stencilZFail!==mn&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==mn&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function n(s){const o=[];for(const a in s){const c=s[a];delete c.metadata,o.push(c)}return o}if(e){const s=n(t.textures),o=n(t.images);s.length>0&&(i.textures=s),o.length>0&&(i.images=o)}return i}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let i=null;if(e!==null){const n=e.length;i=new Array(n);for(let s=0;s!==n;++s)i[s]=e[s].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class Ft extends fn{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Z(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new mi,this.combine=Zl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const Se=new A,ks=new it;class xe{constructor(t,e,i=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=Qo,this.updateRanges=[],this.gpuType=fi,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let n=0,s=this.itemSize;n<s;n++)this.array[t+n]=e.array[i+n];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)ks.fromBufferAttribute(this,e),ks.applyMatrix3(t),this.setXY(e,ks.x,ks.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)Se.fromBufferAttribute(this,e),Se.applyMatrix3(t),this.setXYZ(e,Se.x,Se.y,Se.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)Se.fromBufferAttribute(this,e),Se.applyMatrix4(t),this.setXYZ(e,Se.x,Se.y,Se.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)Se.fromBufferAttribute(this,e),Se.applyNormalMatrix(t),this.setXYZ(e,Se.x,Se.y,Se.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)Se.fromBufferAttribute(this,e),Se.transformDirection(t),this.setXYZ(e,Se.x,Se.y,Se.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=ci(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=ne(i,this.array)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=ci(e,this.array)),e}setX(t,e){return this.normalized&&(e=ne(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=ci(e,this.array)),e}setY(t,e){return this.normalized&&(e=ne(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=ci(e,this.array)),e}setZ(t,e){return this.normalized&&(e=ne(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=ci(e,this.array)),e}setW(t,e){return this.normalized&&(e=ne(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=ne(e,this.array),i=ne(i,this.array)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,n){return t*=this.itemSize,this.normalized&&(e=ne(e,this.array),i=ne(i,this.array),n=ne(n,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=n,this}setXYZW(t,e,i,n,s){return t*=this.itemSize,this.normalized&&(e=ne(e,this.array),i=ne(i,this.array),n=ne(n,this.array),s=ne(s,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=n,this.array[t+3]=s,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Qo&&(t.usage=this.usage),t}}class yc extends xe{constructor(t,e,i){super(new Uint16Array(t),e,i)}}class Mc extends xe{constructor(t,e,i){super(new Uint32Array(t),e,i)}}class te extends xe{constructor(t,e,i){super(new Float32Array(t),e,i)}}let gu=0;const je=new re,Wr=new fe,bn=new A,Ye=new dn,ls=new dn,Ce=new A;class Re extends Qn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:gu++}),this.uuid=Ri(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(pc(t)?Mc:yc)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const s=new Ut().getNormalMatrix(t);i.applyNormalMatrix(s),i.needsUpdate=!0}const n=this.attributes.tangent;return n!==void 0&&(n.transformDirection(t),n.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return je.makeRotationFromQuaternion(t),this.applyMatrix4(je),this}rotateX(t){return je.makeRotationX(t),this.applyMatrix4(je),this}rotateY(t){return je.makeRotationY(t),this.applyMatrix4(je),this}rotateZ(t){return je.makeRotationZ(t),this.applyMatrix4(je),this}translate(t,e,i){return je.makeTranslation(t,e,i),this.applyMatrix4(je),this}scale(t,e,i){return je.makeScale(t,e,i),this.applyMatrix4(je),this}lookAt(t){return Wr.lookAt(t),Wr.updateMatrix(),this.applyMatrix4(Wr.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(bn).negate(),this.translate(bn.x,bn.y,bn.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const i=[];for(let n=0,s=t.length;n<s;n++){const o=t[n];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new te(i,3))}else{const i=Math.min(t.length,e.count);for(let n=0;n<i;n++){const s=t[n];e.setXYZ(n,s.x,s.y,s.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new dn);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new A(-1/0,-1/0,-1/0),new A(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,n=e.length;i<n;i++){const s=e[i];Ye.setFromBufferAttribute(s),this.morphTargetsRelative?(Ce.addVectors(this.boundingBox.min,Ye.min),this.boundingBox.expandByPoint(Ce),Ce.addVectors(this.boundingBox.max,Ye.max),this.boundingBox.expandByPoint(Ce)):(this.boundingBox.expandByPoint(Ye.min),this.boundingBox.expandByPoint(Ye.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ts);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new A,1/0);return}if(t){const i=this.boundingSphere.center;if(Ye.setFromBufferAttribute(t),e)for(let s=0,o=e.length;s<o;s++){const a=e[s];ls.setFromBufferAttribute(a),this.morphTargetsRelative?(Ce.addVectors(Ye.min,ls.min),Ye.expandByPoint(Ce),Ce.addVectors(Ye.max,ls.max),Ye.expandByPoint(Ce)):(Ye.expandByPoint(ls.min),Ye.expandByPoint(ls.max))}Ye.getCenter(i);let n=0;for(let s=0,o=t.count;s<o;s++)Ce.fromBufferAttribute(t,s),n=Math.max(n,i.distanceToSquared(Ce));if(e)for(let s=0,o=e.length;s<o;s++){const a=e[s],c=this.morphTargetsRelative;for(let l=0,h=a.count;l<h;l++)Ce.fromBufferAttribute(a,l),c&&(bn.fromBufferAttribute(t,l),Ce.add(bn)),n=Math.max(n,i.distanceToSquared(Ce))}this.boundingSphere.radius=Math.sqrt(n),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=e.position,n=e.normal,s=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new xe(new Float32Array(4*i.count),4));const o=this.getAttribute("tangent"),a=[],c=[];for(let R=0;R<i.count;R++)a[R]=new A,c[R]=new A;const l=new A,h=new A,u=new A,d=new it,f=new it,g=new it,v=new A,m=new A;function p(R,S,x){l.fromBufferAttribute(i,R),h.fromBufferAttribute(i,S),u.fromBufferAttribute(i,x),d.fromBufferAttribute(s,R),f.fromBufferAttribute(s,S),g.fromBufferAttribute(s,x),h.sub(l),u.sub(l),f.sub(d),g.sub(d);const L=1/(f.x*g.y-g.x*f.y);isFinite(L)&&(v.copy(h).multiplyScalar(g.y).addScaledVector(u,-f.y).multiplyScalar(L),m.copy(u).multiplyScalar(f.x).addScaledVector(h,-g.x).multiplyScalar(L),a[R].add(v),a[S].add(v),a[x].add(v),c[R].add(m),c[S].add(m),c[x].add(m))}let _=this.groups;_.length===0&&(_=[{start:0,count:t.count}]);for(let R=0,S=_.length;R<S;++R){const x=_[R],L=x.start,F=x.count;for(let B=L,H=L+F;B<H;B+=3)p(t.getX(B+0),t.getX(B+1),t.getX(B+2))}const E=new A,y=new A,P=new A,b=new A;function T(R){P.fromBufferAttribute(n,R),b.copy(P);const S=a[R];E.copy(S),E.sub(P.multiplyScalar(P.dot(S))).normalize(),y.crossVectors(b,S);const L=y.dot(c[R])<0?-1:1;o.setXYZW(R,E.x,E.y,E.z,L)}for(let R=0,S=_.length;R<S;++R){const x=_[R],L=x.start,F=x.count;for(let B=L,H=L+F;B<H;B+=3)T(t.getX(B+0)),T(t.getX(B+1)),T(t.getX(B+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new xe(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let d=0,f=i.count;d<f;d++)i.setXYZ(d,0,0,0);const n=new A,s=new A,o=new A,a=new A,c=new A,l=new A,h=new A,u=new A;if(t)for(let d=0,f=t.count;d<f;d+=3){const g=t.getX(d+0),v=t.getX(d+1),m=t.getX(d+2);n.fromBufferAttribute(e,g),s.fromBufferAttribute(e,v),o.fromBufferAttribute(e,m),h.subVectors(o,s),u.subVectors(n,s),h.cross(u),a.fromBufferAttribute(i,g),c.fromBufferAttribute(i,v),l.fromBufferAttribute(i,m),a.add(h),c.add(h),l.add(h),i.setXYZ(g,a.x,a.y,a.z),i.setXYZ(v,c.x,c.y,c.z),i.setXYZ(m,l.x,l.y,l.z)}else for(let d=0,f=e.count;d<f;d+=3)n.fromBufferAttribute(e,d+0),s.fromBufferAttribute(e,d+1),o.fromBufferAttribute(e,d+2),h.subVectors(o,s),u.subVectors(n,s),h.cross(u),i.setXYZ(d+0,h.x,h.y,h.z),i.setXYZ(d+1,h.x,h.y,h.z),i.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)Ce.fromBufferAttribute(t,e),Ce.normalize(),t.setXYZ(e,Ce.x,Ce.y,Ce.z)}toNonIndexed(){function t(a,c){const l=a.array,h=a.itemSize,u=a.normalized,d=new l.constructor(c.length*h);let f=0,g=0;for(let v=0,m=c.length;v<m;v++){a.isInterleavedBufferAttribute?f=c[v]*a.data.stride+a.offset:f=c[v]*h;for(let p=0;p<h;p++)d[g++]=l[f++]}return new xe(d,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new Re,i=this.index.array,n=this.attributes;for(const a in n){const c=n[a],l=t(c,i);e.setAttribute(a,l)}const s=this.morphAttributes;for(const a in s){const c=[],l=s[a];for(let h=0,u=l.length;h<u;h++){const d=l[h],f=t(d,i);c.push(f)}e.morphAttributes[a]=c}e.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,c=o.length;a<c;a++){const l=o[a];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){const t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const c=this.parameters;for(const l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const i=this.attributes;for(const c in i){const l=i[c];t.data.attributes[c]=l.toJSON(t.data)}const n={};let s=!1;for(const c in this.morphAttributes){const l=this.morphAttributes[c],h=[];for(let u=0,d=l.length;u<d;u++){const f=l[u];h.push(f.toJSON(t.data))}h.length>0&&(n[c]=h,s=!0)}s&&(t.data.morphAttributes=n,t.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(t.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const i=t.index;i!==null&&this.setIndex(i.clone(e));const n=t.attributes;for(const l in n){const h=n[l];this.setAttribute(l,h.clone(e))}const s=t.morphAttributes;for(const l in s){const h=[],u=s[l];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(e));this.morphAttributes[l]=h}this.morphTargetsRelative=t.morphTargetsRelative;const o=t.groups;for(let l=0,h=o.length;l<h;l++){const u=o[l];this.addGroup(u.start,u.count,u.materialIndex)}const a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());const c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Ja=new re,Zi=new vc,Hs=new ts,ja=new A,Gs=new A,Vs=new A,Ws=new A,Xr=new A,Xs=new A,Qa=new A,Ys=new A;class Q extends fe{constructor(t=new Re,e=new Ft){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){const n=e[i[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=n.length;s<o;s++){const a=n[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(t,e){const i=this.geometry,n=i.attributes.position,s=i.morphAttributes.position,o=i.morphTargetsRelative;e.fromBufferAttribute(n,t);const a=this.morphTargetInfluences;if(s&&a){Xs.set(0,0,0);for(let c=0,l=s.length;c<l;c++){const h=a[c],u=s[c];h!==0&&(Xr.fromBufferAttribute(u,t),o?Xs.addScaledVector(Xr,h):Xs.addScaledVector(Xr.sub(e),h))}e.add(Xs)}return e}raycast(t,e){const i=this.geometry,n=this.material,s=this.matrixWorld;n!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Hs.copy(i.boundingSphere),Hs.applyMatrix4(s),Zi.copy(t.ray).recast(t.near),!(Hs.containsPoint(Zi.origin)===!1&&(Zi.intersectSphere(Hs,ja)===null||Zi.origin.distanceToSquared(ja)>(t.far-t.near)**2))&&(Ja.copy(s).invert(),Zi.copy(t.ray).applyMatrix4(Ja),!(i.boundingBox!==null&&Zi.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,Zi)))}_computeIntersections(t,e,i){let n;const s=this.geometry,o=this.material,a=s.index,c=s.attributes.position,l=s.attributes.uv,h=s.attributes.uv1,u=s.attributes.normal,d=s.groups,f=s.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,v=d.length;g<v;g++){const m=d[g],p=o[m.materialIndex],_=Math.max(m.start,f.start),E=Math.min(a.count,Math.min(m.start+m.count,f.start+f.count));for(let y=_,P=E;y<P;y+=3){const b=a.getX(y),T=a.getX(y+1),R=a.getX(y+2);n=qs(this,p,t,i,l,h,u,b,T,R),n&&(n.faceIndex=Math.floor(y/3),n.face.materialIndex=m.materialIndex,e.push(n))}}else{const g=Math.max(0,f.start),v=Math.min(a.count,f.start+f.count);for(let m=g,p=v;m<p;m+=3){const _=a.getX(m),E=a.getX(m+1),y=a.getX(m+2);n=qs(this,o,t,i,l,h,u,_,E,y),n&&(n.faceIndex=Math.floor(m/3),e.push(n))}}else if(c!==void 0)if(Array.isArray(o))for(let g=0,v=d.length;g<v;g++){const m=d[g],p=o[m.materialIndex],_=Math.max(m.start,f.start),E=Math.min(c.count,Math.min(m.start+m.count,f.start+f.count));for(let y=_,P=E;y<P;y+=3){const b=y,T=y+1,R=y+2;n=qs(this,p,t,i,l,h,u,b,T,R),n&&(n.faceIndex=Math.floor(y/3),n.face.materialIndex=m.materialIndex,e.push(n))}}else{const g=Math.max(0,f.start),v=Math.min(c.count,f.start+f.count);for(let m=g,p=v;m<p;m+=3){const _=m,E=m+1,y=m+2;n=qs(this,o,t,i,l,h,u,_,E,y),n&&(n.faceIndex=Math.floor(m/3),e.push(n))}}}}function vu(r,t,e,i,n,s,o,a){let c;if(t.side===Ie?c=i.intersectTriangle(o,s,n,!0,a):c=i.intersectTriangle(n,s,o,t.side===Ii,a),c===null)return null;Ys.copy(a),Ys.applyMatrix4(r.matrixWorld);const l=e.ray.origin.distanceTo(Ys);return l<e.near||l>e.far?null:{distance:l,point:Ys.clone(),object:r}}function qs(r,t,e,i,n,s,o,a,c,l){r.getVertexPosition(a,Gs),r.getVertexPosition(c,Vs),r.getVertexPosition(l,Ws);const h=vu(r,t,e,i,Gs,Vs,Ws,Qa);if(h){const u=new A;ei.getBarycoord(Qa,Gs,Vs,Ws,u),n&&(h.uv=ei.getInterpolatedAttribute(n,a,c,l,u,new it)),s&&(h.uv1=ei.getInterpolatedAttribute(s,a,c,l,u,new it)),o&&(h.normal=ei.getInterpolatedAttribute(o,a,c,l,u,new A),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));const d={a,b:c,c:l,normal:new A,materialIndex:0};ei.getNormal(Gs,Vs,Ws,d.normal),h.face=d,h.barycoord=u}return h}class ht extends Re{constructor(t=1,e=1,i=1,n=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:n,heightSegments:s,depthSegments:o};const a=this;n=Math.floor(n),s=Math.floor(s),o=Math.floor(o);const c=[],l=[],h=[],u=[];let d=0,f=0;g("z","y","x",-1,-1,i,e,t,o,s,0),g("z","y","x",1,-1,i,e,-t,o,s,1),g("x","z","y",1,1,t,i,e,n,o,2),g("x","z","y",1,-1,t,i,-e,n,o,3),g("x","y","z",1,-1,t,e,i,n,s,4),g("x","y","z",-1,-1,t,e,-i,n,s,5),this.setIndex(c),this.setAttribute("position",new te(l,3)),this.setAttribute("normal",new te(h,3)),this.setAttribute("uv",new te(u,2));function g(v,m,p,_,E,y,P,b,T,R,S){const x=y/T,L=P/R,F=y/2,B=P/2,H=b/2,X=T+1,W=R+1;let J=0,G=0;const rt=new A;for(let pt=0;pt<W;pt++){const St=pt*L-B;for(let Bt=0;Bt<X;Bt++){const ae=Bt*x-F;rt[v]=ae*_,rt[m]=St*E,rt[p]=H,l.push(rt.x,rt.y,rt.z),rt[v]=0,rt[m]=0,rt[p]=b>0?1:-1,h.push(rt.x,rt.y,rt.z),u.push(Bt/T),u.push(1-pt/R),J+=1}}for(let pt=0;pt<R;pt++)for(let St=0;St<T;St++){const Bt=d+St+X*pt,ae=d+St+X*(pt+1),q=d+(St+1)+X*(pt+1),nt=d+(St+1)+X*pt;c.push(Bt,ae,nt),c.push(ae,q,nt),G+=6}a.addGroup(f,G,S),f+=G,d+=J}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ht(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function Zn(r){const t={};for(const e in r){t[e]={};for(const i in r[e]){const n=r[e][i];n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)?n.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=n.clone():Array.isArray(n)?t[e][i]=n.slice():t[e][i]=n}}return t}function Be(r){const t={};for(let e=0;e<r.length;e++){const i=Zn(r[e]);for(const n in i)t[n]=i[n]}return t}function _u(r){const t=[];for(let e=0;e<r.length;e++)t.push(r[e].clone());return t}function Sc(r){const t=r.getRenderTarget();return t===null?r.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Kt.workingColorSpace}const Es={clone:Zn,merge:Be};var xu=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,yu=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class ye extends fn{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=xu,this.fragmentShader=yu,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Zn(t.uniforms),this.uniformsGroups=_u(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const n in this.uniforms){const o=this.uniforms[n].value;o&&o.isTexture?e.uniforms[n]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[n]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[n]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[n]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[n]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[n]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[n]={type:"m4",value:o.toArray()}:e.uniforms[n]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const i={};for(const n in this.extensions)this.extensions[n]===!0&&(i[n]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}}class wc extends fe{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new re,this.projectionMatrix=new re,this.projectionMatrixInverse=new re,this.coordinateSystem=bi}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const Bi=new A,tl=new it,el=new it;class He extends wc{constructor(t=50,e=1,i=.1,n=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=n,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=Kn*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(vs*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Kn*2*Math.atan(Math.tan(vs*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){Bi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Bi.x,Bi.y).multiplyScalar(-t/Bi.z),Bi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Bi.x,Bi.y).multiplyScalar(-t/Bi.z)}getViewSize(t,e){return this.getViewBounds(t,tl,el),e.subVectors(el,tl)}setViewOffset(t,e,i,n,s,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=n,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(vs*.5*this.fov)/this.zoom,i=2*e,n=this.aspect*i,s=-.5*n;const o=this.view;if(this.view!==null&&this.view.enabled){const c=o.fullWidth,l=o.fullHeight;s+=o.offsetX*n/c,e-=o.offsetY*i/l,n*=o.width/c,i*=o.height/l}const a=this.filmOffset;a!==0&&(s+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+n,e,e-i,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const Tn=-90,An=1;class Mu extends fe{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const n=new He(Tn,An,t,e);n.layers=this.layers,this.add(n);const s=new He(Tn,An,t,e);s.layers=this.layers,this.add(s);const o=new He(Tn,An,t,e);o.layers=this.layers,this.add(o);const a=new He(Tn,An,t,e);a.layers=this.layers,this.add(a);const c=new He(Tn,An,t,e);c.layers=this.layers,this.add(c);const l=new He(Tn,An,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[i,n,s,o,a,c]=e;for(const l of e)this.remove(l);if(t===bi)i.up.set(0,1,0),i.lookAt(1,0,0),n.up.set(0,1,0),n.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===mr)i.up.set(0,-1,0),i.lookAt(-1,0,0),n.up.set(0,-1,0),n.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:n}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[s,o,a,c,l,h]=this.children,u=t.getRenderTarget(),d=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;const v=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,t.setRenderTarget(i,0,n),t.render(e,s),t.setRenderTarget(i,1,n),t.render(e,o),t.setRenderTarget(i,2,n),t.render(e,a),t.setRenderTarget(i,3,n),t.render(e,c),t.setRenderTarget(i,4,n),t.render(e,l),i.texture.generateMipmaps=v,t.setRenderTarget(i,5,n),t.render(e,h),t.setRenderTarget(u,d,f),t.xr.enabled=g,i.texture.needsPMREMUpdate=!0}}class pa extends Oe{constructor(t,e,i,n,s,o,a,c,l,h){t=t!==void 0?t:[],e=e!==void 0?e:Wn,super(t,e,i,n,s,o,a,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class Su extends ui{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const i={width:t,height:t,depth:1},n=[i,i,i,i,i,i];this.texture=new pa(n,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:hi}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},n=new ht(5,5,5),s=new ye({name:"CubemapFromEquirect",uniforms:Zn(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Ie,blending:Ti});s.uniforms.tEquirect.value=e;const o=new Q(n,s),a=e.minFilter;return e.minFilter===Gi&&(e.minFilter=hi),new Mu(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e,i,n){const s=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,i,n);t.setRenderTarget(s)}}class wu extends fe{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new mi,this.environmentIntensity=1,this.environmentRotation=new mi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}class Eu{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Qo,this.updateRanges=[],this.version=0,this.uuid=Ri()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,i){t*=this.stride,i*=e.stride;for(let n=0,s=this.stride;n<s;n++)this.array[t+n]=e.array[i+n];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Ri()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),i=new this.constructor(e,this.stride);return i.setUsage(this.usage),i}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Ri()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const ze=new A;class vr{constructor(t,e,i,n=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=i,this.normalized=n}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,i=this.data.count;e<i;e++)ze.fromBufferAttribute(this,e),ze.applyMatrix4(t),this.setXYZ(e,ze.x,ze.y,ze.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)ze.fromBufferAttribute(this,e),ze.applyNormalMatrix(t),this.setXYZ(e,ze.x,ze.y,ze.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)ze.fromBufferAttribute(this,e),ze.transformDirection(t),this.setXYZ(e,ze.x,ze.y,ze.z);return this}getComponent(t,e){let i=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(i=ci(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=ne(i,this.array)),this.data.array[t*this.data.stride+this.offset+e]=i,this}setX(t,e){return this.normalized&&(e=ne(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=ne(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=ne(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=ne(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=ci(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=ci(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=ci(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=ci(e,this.array)),e}setXY(t,e,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=ne(e,this.array),i=ne(i,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this}setXYZ(t,e,i,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=ne(e,this.array),i=ne(i,this.array),n=ne(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=n,this}setXYZW(t,e,i,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=ne(e,this.array),i=ne(i,this.array),n=ne(n,this.array),s=ne(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=n,this.data.array[t+3]=s,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let i=0;i<this.count;i++){const n=i*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)e.push(this.data.array[n+s])}return new xe(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new vr(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let i=0;i<this.count;i++){const n=i*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)e.push(this.data.array[n+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class yr extends fn{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Z(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}let Rn;const cs=new A,Cn=new A,Pn=new A,Ln=new it,hs=new it,Ec=new re,$s=new A,us=new A,Ks=new A,il=new it,Yr=new it,nl=new it;class ma extends fe{constructor(t=new yr){if(super(),this.isSprite=!0,this.type="Sprite",Rn===void 0){Rn=new Re;const e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new Eu(e,5);Rn.setIndex([0,1,2,0,2,3]),Rn.setAttribute("position",new vr(i,3,0,!1)),Rn.setAttribute("uv",new vr(i,2,3,!1))}this.geometry=Rn,this.material=t,this.center=new it(.5,.5)}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Cn.setFromMatrixScale(this.matrixWorld),Ec.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),Pn.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Cn.multiplyScalar(-Pn.z);const i=this.material.rotation;let n,s;i!==0&&(s=Math.cos(i),n=Math.sin(i));const o=this.center;Zs($s.set(-.5,-.5,0),Pn,o,Cn,n,s),Zs(us.set(.5,-.5,0),Pn,o,Cn,n,s),Zs(Ks.set(.5,.5,0),Pn,o,Cn,n,s),il.set(0,0),Yr.set(1,0),nl.set(1,1);let a=t.ray.intersectTriangle($s,us,Ks,!1,cs);if(a===null&&(Zs(us.set(-.5,.5,0),Pn,o,Cn,n,s),Yr.set(0,1),a=t.ray.intersectTriangle($s,Ks,us,!1,cs),a===null))return;const c=t.ray.origin.distanceTo(cs);c<t.near||c>t.far||e.push({distance:c,point:cs.clone(),uv:ei.getInterpolation(cs,$s,us,Ks,il,Yr,nl,new it),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}}function Zs(r,t,e,i,n,s){Ln.subVectors(r,e).addScalar(.5).multiply(i),n!==void 0?(hs.x=s*Ln.x-n*Ln.y,hs.y=n*Ln.x+s*Ln.y):hs.copy(Ln),r.copy(t),r.x+=hs.x,r.y+=hs.y,r.applyMatrix4(Ec)}class bc extends Oe{constructor(t=null,e=1,i=1,n,s,o,a,c,l=$e,h=$e,u,d){super(null,o,a,c,l,h,n,s,u,d),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class sl extends xe{constructor(t,e,i,n=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=n}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const In=new re,rl=new re,Js=[],ol=new dn,bu=new re,ds=new Q,fs=new ts;class Tu extends Q{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new sl(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let n=0;n<i;n++)this.setMatrixAt(n,bu)}computeBoundingBox(){const t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new dn),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,In),ol.copy(t.boundingBox).applyMatrix4(In),this.boundingBox.union(ol)}computeBoundingSphere(){const t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new ts),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,In),fs.copy(t.boundingSphere).applyMatrix4(In),this.boundingSphere.union(fs)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){const i=e.morphTargetInfluences,n=this.morphTexture.source.data.data,s=i.length+1,o=t*s+1;for(let a=0;a<i.length;a++)i[a]=n[o+a]}raycast(t,e){const i=this.matrixWorld,n=this.count;if(ds.geometry=this.geometry,ds.material=this.material,ds.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),fs.copy(this.boundingSphere),fs.applyMatrix4(i),t.ray.intersectsSphere(fs)!==!1))for(let s=0;s<n;s++){this.getMatrixAt(s,In),rl.multiplyMatrices(i,In),ds.matrixWorld=rl,ds.raycast(t,Js);for(let o=0,a=Js.length;o<a;o++){const c=Js[o];c.instanceId=s,c.object=this,e.push(c)}Js.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new sl(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){const i=e.morphTargetInfluences,n=i.length+1;this.morphTexture===null&&(this.morphTexture=new bc(new Float32Array(n*this.count),n,this.count,ca,fi));const s=this.morphTexture.source.data.data;let o=0;for(let l=0;l<i.length;l++)o+=i[l];const a=this.geometry.morphTargetsRelative?1:1-o,c=n*t;s[c]=a,s.set(i,c+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}}const qr=new A,Au=new A,Ru=new Ut;class en{constructor(t=new A(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,n){return this.normal.set(t,e,i),this.constant=n,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){const n=qr.subVectors(i,e).cross(Au.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(n,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const i=t.delta(qr),n=this.normal.dot(i);if(n===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const s=-(t.start.dot(this.normal)+this.constant)/n;return s<0||s>1?null:e.copy(t.start).addScaledVector(i,s)}intersectsLine(t){const e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const i=e||Ru.getNormalMatrix(t),n=this.coplanarPoint(qr).applyMatrix4(t),s=this.normal.applyMatrix3(i).normalize();return this.constant=-n.dot(s),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Ji=new ts,js=new A;class ga{constructor(t=new en,e=new en,i=new en,n=new en,s=new en,o=new en){this.planes=[t,e,i,n,s,o]}set(t,e,i,n,s,o){const a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(i),a[3].copy(n),a[4].copy(s),a[5].copy(o),this}copy(t){const e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=bi){const i=this.planes,n=t.elements,s=n[0],o=n[1],a=n[2],c=n[3],l=n[4],h=n[5],u=n[6],d=n[7],f=n[8],g=n[9],v=n[10],m=n[11],p=n[12],_=n[13],E=n[14],y=n[15];if(i[0].setComponents(c-s,d-l,m-f,y-p).normalize(),i[1].setComponents(c+s,d+l,m+f,y+p).normalize(),i[2].setComponents(c+o,d+h,m+g,y+_).normalize(),i[3].setComponents(c-o,d-h,m-g,y-_).normalize(),i[4].setComponents(c-a,d-u,m-v,y-E).normalize(),e===bi)i[5].setComponents(c+a,d+u,m+v,y+E).normalize();else if(e===mr)i[5].setComponents(a,u,v,E).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Ji.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Ji.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Ji)}intersectsSprite(t){return Ji.center.set(0,0,0),Ji.radius=.7071067811865476,Ji.applyMatrix4(t.matrixWorld),this.intersectsSphere(Ji)}intersectsSphere(t){const e=this.planes,i=t.center,n=-t.radius;for(let s=0;s<6;s++)if(e[s].distanceToPoint(i)<n)return!1;return!0}intersectsBox(t){const e=this.planes;for(let i=0;i<6;i++){const n=e[i];if(js.x=n.normal.x>0?t.max.x:t.min.x,js.y=n.normal.y>0?t.max.y:t.min.y,js.z=n.normal.z>0?t.max.z:t.min.z,n.distanceToPoint(js)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class Cu extends fn{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Z(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}const al=new re,ta=new vc,Qs=new ts,tr=new A;class Tc extends fe{constructor(t=new Re,e=new Cu){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){const i=this.geometry,n=this.matrixWorld,s=t.params.Points.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Qs.copy(i.boundingSphere),Qs.applyMatrix4(n),Qs.radius+=s,t.ray.intersectsSphere(Qs)===!1)return;al.copy(n).invert(),ta.copy(t.ray).applyMatrix4(al);const a=s/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=i.index,u=i.attributes.position;if(l!==null){const d=Math.max(0,o.start),f=Math.min(l.count,o.start+o.count);for(let g=d,v=f;g<v;g++){const m=l.getX(g);tr.fromBufferAttribute(u,m),ll(tr,m,c,n,t,e,this)}}else{const d=Math.max(0,o.start),f=Math.min(u.count,o.start+o.count);for(let g=d,v=f;g<v;g++)tr.fromBufferAttribute(u,g),ll(tr,g,c,n,t,e,this)}}updateMorphTargets(){const e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){const n=e[i[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=n.length;s<o;s++){const a=n[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}}function ll(r,t,e,i,n,s,o){const a=ta.distanceSqToPoint(r);if(a<e){const c=new A;ta.closestPointToPoint(r,c),c.applyMatrix4(i);const l=n.ray.origin.distanceTo(c);if(l<n.near||l>n.far)return;s.push({distance:l,distanceToRay:Math.sqrt(a),point:c,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}class Ge extends fe{constructor(){super(),this.isGroup=!0,this.type="Group"}}class es extends Oe{constructor(t,e,i,n,s,o,a,c,l){super(t,e,i,n,s,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Ac extends Oe{constructor(t,e,i,n,s,o,a,c,l,h=Bn){if(h!==Bn&&h!==qn)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&h===Bn&&(i=hn),i===void 0&&h===qn&&(i=Yn),super(null,n,s,o,a,c,h,i,l),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=a!==void 0?a:$e,this.minFilter=c!==void 0?c:$e,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}class gi{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){const i=this.getUtoTmapping(t);return this.getPoint(i,e)}getPoints(t=5){const e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return e}getSpacedPoints(t=5){const e=[];for(let i=0;i<=t;i++)e.push(this.getPointAt(i/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let i,n=this.getPoint(0),s=0;e.push(0);for(let o=1;o<=t;o++)i=this.getPoint(o/t),s+=i.distanceTo(n),e.push(s),n=i;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){const i=this.getLengths();let n=0;const s=i.length;let o;e?o=e:o=t*i[s-1];let a=0,c=s-1,l;for(;a<=c;)if(n=Math.floor(a+(c-a)/2),l=i[n]-o,l<0)a=n+1;else if(l>0)c=n-1;else{c=n;break}if(n=c,i[n]===o)return n/(s-1);const h=i[n],d=i[n+1]-h,f=(o-h)/d;return(n+f)/(s-1)}getTangent(t,e){let n=t-1e-4,s=t+1e-4;n<0&&(n=0),s>1&&(s=1);const o=this.getPoint(n),a=this.getPoint(s),c=e||(o.isVector2?new it:new A);return c.copy(a).sub(o).normalize(),c}getTangentAt(t,e){const i=this.getUtoTmapping(t);return this.getTangent(i,e)}computeFrenetFrames(t,e){const i=new A,n=[],s=[],o=[],a=new A,c=new re;for(let f=0;f<=t;f++){const g=f/t;n[f]=this.getTangentAt(g,new A)}s[0]=new A,o[0]=new A;let l=Number.MAX_VALUE;const h=Math.abs(n[0].x),u=Math.abs(n[0].y),d=Math.abs(n[0].z);h<=l&&(l=h,i.set(1,0,0)),u<=l&&(l=u,i.set(0,1,0)),d<=l&&i.set(0,0,1),a.crossVectors(n[0],i).normalize(),s[0].crossVectors(n[0],a),o[0].crossVectors(n[0],s[0]);for(let f=1;f<=t;f++){if(s[f]=s[f-1].clone(),o[f]=o[f-1].clone(),a.crossVectors(n[f-1],n[f]),a.length()>Number.EPSILON){a.normalize();const g=Math.acos(zt(n[f-1].dot(n[f]),-1,1));s[f].applyMatrix4(c.makeRotationAxis(a,g))}o[f].crossVectors(n[f],s[f])}if(e===!0){let f=Math.acos(zt(s[0].dot(s[t]),-1,1));f/=t,n[0].dot(a.crossVectors(s[0],s[t]))>0&&(f=-f);for(let g=1;g<=t;g++)s[g].applyMatrix4(c.makeRotationAxis(n[g],f*g)),o[g].crossVectors(n[g],s[g])}return{tangents:n,normals:s,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){const t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}}class va extends gi{constructor(t=0,e=0,i=1,n=1,s=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=i,this.yRadius=n,this.aStartAngle=s,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(t,e=new it){const i=e,n=Math.PI*2;let s=this.aEndAngle-this.aStartAngle;const o=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=n;for(;s>n;)s-=n;s<Number.EPSILON&&(o?s=0:s=n),this.aClockwise===!0&&!o&&(s===n?s=-n:s=s-n);const a=this.aStartAngle+t*s;let c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){const h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=c-this.aX,f=l-this.aY;c=d*h-f*u+this.aX,l=d*u+f*h+this.aY}return i.set(c,l)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){const t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class Pu extends va{constructor(t,e,i,n,s,o){super(t,e,i,i,n,s,o),this.isArcCurve=!0,this.type="ArcCurve"}}function _a(){let r=0,t=0,e=0,i=0;function n(s,o,a,c){r=s,t=a,e=-3*s+3*o-2*a-c,i=2*s-2*o+a+c}return{initCatmullRom:function(s,o,a,c,l){n(o,a,l*(a-s),l*(c-o))},initNonuniformCatmullRom:function(s,o,a,c,l,h,u){let d=(o-s)/l-(a-s)/(l+h)+(a-o)/h,f=(a-o)/h-(c-o)/(h+u)+(c-a)/u;d*=h,f*=h,n(o,a,d,f)},calc:function(s){const o=s*s,a=o*s;return r+t*s+e*o+i*a}}}const er=new A,$r=new _a,Kr=new _a,Zr=new _a;class Lu extends gi{constructor(t=[],e=!1,i="centripetal",n=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=i,this.tension=n}getPoint(t,e=new A){const i=e,n=this.points,s=n.length,o=(s-(this.closed?0:1))*t;let a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/s)+1)*s:c===0&&a===s-1&&(a=s-2,c=1);let l,h;this.closed||a>0?l=n[(a-1)%s]:(er.subVectors(n[0],n[1]).add(n[0]),l=er);const u=n[a%s],d=n[(a+1)%s];if(this.closed||a+2<s?h=n[(a+2)%s]:(er.subVectors(n[s-1],n[s-2]).add(n[s-1]),h=er),this.curveType==="centripetal"||this.curveType==="chordal"){const f=this.curveType==="chordal"?.5:.25;let g=Math.pow(l.distanceToSquared(u),f),v=Math.pow(u.distanceToSquared(d),f),m=Math.pow(d.distanceToSquared(h),f);v<1e-4&&(v=1),g<1e-4&&(g=v),m<1e-4&&(m=v),$r.initNonuniformCatmullRom(l.x,u.x,d.x,h.x,g,v,m),Kr.initNonuniformCatmullRom(l.y,u.y,d.y,h.y,g,v,m),Zr.initNonuniformCatmullRom(l.z,u.z,d.z,h.z,g,v,m)}else this.curveType==="catmullrom"&&($r.initCatmullRom(l.x,u.x,d.x,h.x,this.tension),Kr.initCatmullRom(l.y,u.y,d.y,h.y,this.tension),Zr.initCatmullRom(l.z,u.z,d.z,h.z,this.tension));return i.set($r.calc(c),Kr.calc(c),Zr.calc(c)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){const n=t.points[e];this.points.push(n.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){const n=this.points[e];t.points.push(n.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){const n=t.points[e];this.points.push(new A().fromArray(n))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function cl(r,t,e,i,n){const s=(i-t)*.5,o=(n-e)*.5,a=r*r,c=r*a;return(2*e-2*i+s+o)*c+(-3*e+3*i-2*s-o)*a+s*r+e}function Iu(r,t){const e=1-r;return e*e*t}function Du(r,t){return 2*(1-r)*r*t}function Uu(r,t){return r*r*t}function xs(r,t,e,i){return Iu(r,t)+Du(r,e)+Uu(r,i)}function Nu(r,t){const e=1-r;return e*e*e*t}function Ou(r,t){const e=1-r;return 3*e*e*r*t}function Fu(r,t){return 3*(1-r)*r*r*t}function zu(r,t){return r*r*r*t}function ys(r,t,e,i,n){return Nu(r,t)+Ou(r,e)+Fu(r,i)+zu(r,n)}class Rc extends gi{constructor(t=new it,e=new it,i=new it,n=new it){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=i,this.v3=n}getPoint(t,e=new it){const i=e,n=this.v0,s=this.v1,o=this.v2,a=this.v3;return i.set(ys(t,n.x,s.x,o.x,a.x),ys(t,n.y,s.y,o.y,a.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class Bu extends gi{constructor(t=new A,e=new A,i=new A,n=new A){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=i,this.v3=n}getPoint(t,e=new A){const i=e,n=this.v0,s=this.v1,o=this.v2,a=this.v3;return i.set(ys(t,n.x,s.x,o.x,a.x),ys(t,n.y,s.y,o.y,a.y),ys(t,n.z,s.z,o.z,a.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class Cc extends gi{constructor(t=new it,e=new it){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new it){const i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new it){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class ku extends gi{constructor(t=new A,e=new A){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new A){const i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new A){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Pc extends gi{constructor(t=new it,e=new it,i=new it){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new it){const i=e,n=this.v0,s=this.v1,o=this.v2;return i.set(xs(t,n.x,s.x,o.x),xs(t,n.y,s.y,o.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Hu extends gi{constructor(t=new A,e=new A,i=new A){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new A){const i=e,n=this.v0,s=this.v1,o=this.v2;return i.set(xs(t,n.x,s.x,o.x),xs(t,n.y,s.y,o.y),xs(t,n.z,s.z,o.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Lc extends gi{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new it){const i=e,n=this.points,s=(n.length-1)*t,o=Math.floor(s),a=s-o,c=n[o===0?o:o-1],l=n[o],h=n[o>n.length-2?n.length-1:o+1],u=n[o>n.length-3?n.length-1:o+2];return i.set(cl(a,c.x,l.x,h.x,u.x),cl(a,c.y,l.y,h.y,u.y)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){const n=t.points[e];this.points.push(n.clone())}return this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){const n=this.points[e];t.points.push(n.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){const n=t.points[e];this.points.push(new it().fromArray(n))}return this}}var hl=Object.freeze({__proto__:null,ArcCurve:Pu,CatmullRomCurve3:Lu,CubicBezierCurve:Rc,CubicBezierCurve3:Bu,EllipseCurve:va,LineCurve:Cc,LineCurve3:ku,QuadraticBezierCurve:Pc,QuadraticBezierCurve3:Hu,SplineCurve:Lc});class Gu extends gi{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){const t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){const i=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new hl[i](e,t))}return this}getPoint(t,e){const i=t*this.getLength(),n=this.getCurveLengths();let s=0;for(;s<n.length;){if(n[s]>=i){const o=n[s]-i,a=this.curves[s],c=a.getLength(),l=c===0?0:1-o/c;return a.getPointAt(l,e)}s++}return null}getLength(){const t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const t=[];let e=0;for(let i=0,n=this.curves.length;i<n;i++)e+=this.curves[i].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){const e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){const e=[];let i;for(let n=0,s=this.curves;n<s.length;n++){const o=s[n],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,c=o.getPoints(a);for(let l=0;l<c.length;l++){const h=c[l];i&&i.equals(h)||(e.push(h),i=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){const n=t.curves[e];this.curves.push(n.clone())}return this.autoClose=t.autoClose,this}toJSON(){const t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,i=this.curves.length;e<i;e++){const n=this.curves[e];t.curves.push(n.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){const n=t.curves[e];this.curves.push(new hl[n.type]().fromJSON(n))}return this}}class Vu extends Gu{constructor(t){super(),this.type="Path",this.currentPoint=new it,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,i=t.length;e<i;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){const i=new Cc(this.currentPoint.clone(),new it(t,e));return this.curves.push(i),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,i,n){const s=new Pc(this.currentPoint.clone(),new it(t,e),new it(i,n));return this.curves.push(s),this.currentPoint.set(i,n),this}bezierCurveTo(t,e,i,n,s,o){const a=new Rc(this.currentPoint.clone(),new it(t,e),new it(i,n),new it(s,o));return this.curves.push(a),this.currentPoint.set(s,o),this}splineThru(t){const e=[this.currentPoint.clone()].concat(t),i=new Lc(e);return this.curves.push(i),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,i,n,s,o){const a=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(t+a,e+c,i,n,s,o),this}absarc(t,e,i,n,s,o){return this.absellipse(t,e,i,i,n,s,o),this}ellipse(t,e,i,n,s,o,a,c){const l=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+l,e+h,i,n,s,o,a,c),this}absellipse(t,e,i,n,s,o,a,c){const l=new va(t,e,i,n,s,o,a,c);if(this.curves.length>0){const u=l.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(l);const h=l.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){const t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}}class xa extends Re{constructor(t=[new it(0,-.5),new it(.5,0),new it(0,.5)],e=12,i=0,n=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:i,phiLength:n},e=Math.floor(e),n=zt(n,0,Math.PI*2);const s=[],o=[],a=[],c=[],l=[],h=1/e,u=new A,d=new it,f=new A,g=new A,v=new A;let m=0,p=0;for(let _=0;_<=t.length-1;_++)switch(_){case 0:m=t[_+1].x-t[_].x,p=t[_+1].y-t[_].y,f.x=p*1,f.y=-m,f.z=p*0,v.copy(f),f.normalize(),c.push(f.x,f.y,f.z);break;case t.length-1:c.push(v.x,v.y,v.z);break;default:m=t[_+1].x-t[_].x,p=t[_+1].y-t[_].y,f.x=p*1,f.y=-m,f.z=p*0,g.copy(f),f.x+=v.x,f.y+=v.y,f.z+=v.z,f.normalize(),c.push(f.x,f.y,f.z),v.copy(g)}for(let _=0;_<=e;_++){const E=i+_*h*n,y=Math.sin(E),P=Math.cos(E);for(let b=0;b<=t.length-1;b++){u.x=t[b].x*y,u.y=t[b].y,u.z=t[b].x*P,o.push(u.x,u.y,u.z),d.x=_/e,d.y=b/(t.length-1),a.push(d.x,d.y);const T=c[3*b+0]*y,R=c[3*b+1],S=c[3*b+0]*P;l.push(T,R,S)}}for(let _=0;_<e;_++)for(let E=0;E<t.length-1;E++){const y=E+_*t.length,P=y,b=y+t.length,T=y+t.length+1,R=y+1;s.push(P,b,R),s.push(T,R,b)}this.setIndex(s),this.setAttribute("position",new te(o,3)),this.setAttribute("uv",new te(a,2)),this.setAttribute("normal",new te(l,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new xa(t.points,t.segments,t.phiStart,t.phiLength)}}class Ms extends xa{constructor(t=1,e=1,i=4,n=8){const s=new Vu;s.absarc(0,-e/2,t,Math.PI*1.5,0),s.absarc(0,e/2,t,0,Math.PI*.5),super(s.getPoints(i),n),this.type="CapsuleGeometry",this.parameters={radius:t,length:e,capSegments:i,radialSegments:n}}static fromJSON(t){return new Ms(t.radius,t.length,t.capSegments,t.radialSegments)}}class Vi extends Re{constructor(t=1,e=32,i=0,n=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:i,thetaLength:n},e=Math.max(3,e);const s=[],o=[],a=[],c=[],l=new A,h=new it;o.push(0,0,0),a.push(0,0,1),c.push(.5,.5);for(let u=0,d=3;u<=e;u++,d+=3){const f=i+u/e*n;l.x=t*Math.cos(f),l.y=t*Math.sin(f),o.push(l.x,l.y,l.z),a.push(0,0,1),h.x=(o[d]/t+1)/2,h.y=(o[d+1]/t+1)/2,c.push(h.x,h.y)}for(let u=1;u<=e;u++)s.push(u,u+1,0);this.setIndex(s),this.setAttribute("position",new te(o,3)),this.setAttribute("normal",new te(a,3)),this.setAttribute("uv",new te(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Vi(t.radius,t.segments,t.thetaStart,t.thetaLength)}}class Jt extends Re{constructor(t=1,e=1,i=1,n=32,s=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:n,heightSegments:s,openEnded:o,thetaStart:a,thetaLength:c};const l=this;n=Math.floor(n),s=Math.floor(s);const h=[],u=[],d=[],f=[];let g=0;const v=[],m=i/2;let p=0;_(),o===!1&&(t>0&&E(!0),e>0&&E(!1)),this.setIndex(h),this.setAttribute("position",new te(u,3)),this.setAttribute("normal",new te(d,3)),this.setAttribute("uv",new te(f,2));function _(){const y=new A,P=new A;let b=0;const T=(e-t)/i;for(let R=0;R<=s;R++){const S=[],x=R/s,L=x*(e-t)+t;for(let F=0;F<=n;F++){const B=F/n,H=B*c+a,X=Math.sin(H),W=Math.cos(H);P.x=L*X,P.y=-x*i+m,P.z=L*W,u.push(P.x,P.y,P.z),y.set(X,T,W).normalize(),d.push(y.x,y.y,y.z),f.push(B,1-x),S.push(g++)}v.push(S)}for(let R=0;R<n;R++)for(let S=0;S<s;S++){const x=v[S][R],L=v[S+1][R],F=v[S+1][R+1],B=v[S][R+1];(t>0||S!==0)&&(h.push(x,L,B),b+=3),(e>0||S!==s-1)&&(h.push(L,F,B),b+=3)}l.addGroup(p,b,0),p+=b}function E(y){const P=g,b=new it,T=new A;let R=0;const S=y===!0?t:e,x=y===!0?1:-1;for(let F=1;F<=n;F++)u.push(0,m*x,0),d.push(0,x,0),f.push(.5,.5),g++;const L=g;for(let F=0;F<=n;F++){const H=F/n*c+a,X=Math.cos(H),W=Math.sin(H);T.x=S*W,T.y=m*x,T.z=S*X,u.push(T.x,T.y,T.z),d.push(0,x,0),b.x=X*.5+.5,b.y=W*.5*x+.5,f.push(b.x,b.y),g++}for(let F=0;F<n;F++){const B=P+F,H=L+F;y===!0?h.push(H,H+1,B):h.push(H+1,H,B),R+=3}l.addGroup(p,R,y===!0?1:2),p+=R}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Jt(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Pi extends Jt{constructor(t=1,e=1,i=32,n=1,s=!1,o=0,a=Math.PI*2){super(0,t,e,i,n,s,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:i,heightSegments:n,openEnded:s,thetaStart:o,thetaLength:a}}static fromJSON(t){return new Pi(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Rs extends Re{constructor(t=[],e=[],i=1,n=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:i,detail:n};const s=[],o=[];a(n),l(i),h(),this.setAttribute("position",new te(s,3)),this.setAttribute("normal",new te(s.slice(),3)),this.setAttribute("uv",new te(o,2)),n===0?this.computeVertexNormals():this.normalizeNormals();function a(_){const E=new A,y=new A,P=new A;for(let b=0;b<e.length;b+=3)f(e[b+0],E),f(e[b+1],y),f(e[b+2],P),c(E,y,P,_)}function c(_,E,y,P){const b=P+1,T=[];for(let R=0;R<=b;R++){T[R]=[];const S=_.clone().lerp(y,R/b),x=E.clone().lerp(y,R/b),L=b-R;for(let F=0;F<=L;F++)F===0&&R===b?T[R][F]=S:T[R][F]=S.clone().lerp(x,F/L)}for(let R=0;R<b;R++)for(let S=0;S<2*(b-R)-1;S++){const x=Math.floor(S/2);S%2===0?(d(T[R][x+1]),d(T[R+1][x]),d(T[R][x])):(d(T[R][x+1]),d(T[R+1][x+1]),d(T[R+1][x]))}}function l(_){const E=new A;for(let y=0;y<s.length;y+=3)E.x=s[y+0],E.y=s[y+1],E.z=s[y+2],E.normalize().multiplyScalar(_),s[y+0]=E.x,s[y+1]=E.y,s[y+2]=E.z}function h(){const _=new A;for(let E=0;E<s.length;E+=3){_.x=s[E+0],_.y=s[E+1],_.z=s[E+2];const y=m(_)/2/Math.PI+.5,P=p(_)/Math.PI+.5;o.push(y,1-P)}g(),u()}function u(){for(let _=0;_<o.length;_+=6){const E=o[_+0],y=o[_+2],P=o[_+4],b=Math.max(E,y,P),T=Math.min(E,y,P);b>.9&&T<.1&&(E<.2&&(o[_+0]+=1),y<.2&&(o[_+2]+=1),P<.2&&(o[_+4]+=1))}}function d(_){s.push(_.x,_.y,_.z)}function f(_,E){const y=_*3;E.x=t[y+0],E.y=t[y+1],E.z=t[y+2]}function g(){const _=new A,E=new A,y=new A,P=new A,b=new it,T=new it,R=new it;for(let S=0,x=0;S<s.length;S+=9,x+=6){_.set(s[S+0],s[S+1],s[S+2]),E.set(s[S+3],s[S+4],s[S+5]),y.set(s[S+6],s[S+7],s[S+8]),b.set(o[x+0],o[x+1]),T.set(o[x+2],o[x+3]),R.set(o[x+4],o[x+5]),P.copy(_).add(E).add(y).divideScalar(3);const L=m(P);v(b,x+0,_,L),v(T,x+2,E,L),v(R,x+4,y,L)}}function v(_,E,y,P){P<0&&_.x===1&&(o[E]=_.x-1),y.x===0&&y.z===0&&(o[E]=P/2/Math.PI+.5)}function m(_){return Math.atan2(_.z,-_.x)}function p(_){return Math.atan2(-_.y,Math.sqrt(_.x*_.x+_.z*_.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Rs(t.vertices,t.indices,t.radius,t.details)}}class bs extends Rs{constructor(t=1,e=0){const i=(1+Math.sqrt(5))/2,n=1/i,s=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-n,-i,0,-n,i,0,n,-i,0,n,i,-n,-i,0,-n,i,0,n,-i,0,n,i,0,-i,0,-n,i,0,-n,-i,0,n,i,0,n],o=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(s,o,t,e),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new bs(t.radius,t.detail)}}class ya extends Rs{constructor(t=1,e=0){const i=(1+Math.sqrt(5))/2,n=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],s=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(n,s,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new ya(t.radius,t.detail)}}class Ts extends Rs{constructor(t=1,e=0){const i=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],n=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(i,n,t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new Ts(t.radius,t.detail)}}class un extends Re{constructor(t=1,e=1,i=1,n=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:n};const s=t/2,o=e/2,a=Math.floor(i),c=Math.floor(n),l=a+1,h=c+1,u=t/a,d=e/c,f=[],g=[],v=[],m=[];for(let p=0;p<h;p++){const _=p*d-o;for(let E=0;E<l;E++){const y=E*u-s;g.push(y,-_,0),v.push(0,0,1),m.push(E/a),m.push(1-p/c)}}for(let p=0;p<c;p++)for(let _=0;_<a;_++){const E=_+l*p,y=_+l*(p+1),P=_+1+l*(p+1),b=_+1+l*p;f.push(E,y,b),f.push(y,P,b)}this.setIndex(f),this.setAttribute("position",new te(g,3)),this.setAttribute("normal",new te(v,3)),this.setAttribute("uv",new te(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new un(t.width,t.height,t.widthSegments,t.heightSegments)}}class Mr extends Re{constructor(t=.5,e=1,i=32,n=1,s=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:i,phiSegments:n,thetaStart:s,thetaLength:o},i=Math.max(3,i),n=Math.max(1,n);const a=[],c=[],l=[],h=[];let u=t;const d=(e-t)/n,f=new A,g=new it;for(let v=0;v<=n;v++){for(let m=0;m<=i;m++){const p=s+m/i*o;f.x=u*Math.cos(p),f.y=u*Math.sin(p),c.push(f.x,f.y,f.z),l.push(0,0,1),g.x=(f.x/e+1)/2,g.y=(f.y/e+1)/2,h.push(g.x,g.y)}u+=d}for(let v=0;v<n;v++){const m=v*(i+1);for(let p=0;p<i;p++){const _=p+m,E=_,y=_+i+1,P=_+i+2,b=_+1;a.push(E,y,b),a.push(y,P,b)}}this.setIndex(a),this.setAttribute("position",new te(c,3)),this.setAttribute("normal",new te(l,3)),this.setAttribute("uv",new te(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Mr(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}}class se extends Re{constructor(t=1,e=32,i=16,n=0,s=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:n,phiLength:s,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));const c=Math.min(o+a,Math.PI);let l=0;const h=[],u=new A,d=new A,f=[],g=[],v=[],m=[];for(let p=0;p<=i;p++){const _=[],E=p/i;let y=0;p===0&&o===0?y=.5/e:p===i&&c===Math.PI&&(y=-.5/e);for(let P=0;P<=e;P++){const b=P/e;u.x=-t*Math.cos(n+b*s)*Math.sin(o+E*a),u.y=t*Math.cos(o+E*a),u.z=t*Math.sin(n+b*s)*Math.sin(o+E*a),g.push(u.x,u.y,u.z),d.copy(u).normalize(),v.push(d.x,d.y,d.z),m.push(b+y,1-E),_.push(l++)}h.push(_)}for(let p=0;p<i;p++)for(let _=0;_<e;_++){const E=h[p][_+1],y=h[p][_],P=h[p+1][_],b=h[p+1][_+1];(p!==0||o>0)&&f.push(E,y,b),(p!==i-1||c<Math.PI)&&f.push(y,P,b)}this.setIndex(f),this.setAttribute("position",new te(g,3)),this.setAttribute("normal",new te(v,3)),this.setAttribute("uv",new te(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new se(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class pi extends Re{constructor(t=1,e=.4,i=12,n=48,s=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:i,tubularSegments:n,arc:s},i=Math.floor(i),n=Math.floor(n);const o=[],a=[],c=[],l=[],h=new A,u=new A,d=new A;for(let f=0;f<=i;f++)for(let g=0;g<=n;g++){const v=g/n*s,m=f/i*Math.PI*2;u.x=(t+e*Math.cos(m))*Math.cos(v),u.y=(t+e*Math.cos(m))*Math.sin(v),u.z=e*Math.sin(m),a.push(u.x,u.y,u.z),h.x=t*Math.cos(v),h.y=t*Math.sin(v),d.subVectors(u,h).normalize(),c.push(d.x,d.y,d.z),l.push(g/n),l.push(f/i)}for(let f=1;f<=i;f++)for(let g=1;g<=n;g++){const v=(n+1)*f+g-1,m=(n+1)*(f-1)+g-1,p=(n+1)*(f-1)+g,_=(n+1)*f+g;o.push(v,m,_),o.push(m,p,_)}this.setIndex(o),this.setAttribute("position",new te(a,3)),this.setAttribute("normal",new te(c,3)),this.setAttribute("uv",new te(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new pi(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}}class Wu extends ye{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class Ht extends fn{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Z(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Z(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=dc,this.normalScale=new it(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new mi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class Xu extends fn{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Th,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class Yu extends fn{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}class Sr extends fe{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Z(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}}class qu extends Sr{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(fe.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Z(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}}const Jr=new re,ul=new A,dl=new A;class Ma{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new it(512,512),this.map=null,this.mapPass=null,this.matrix=new re,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ga,this._frameExtents=new it(1,1),this._viewportCount=1,this._viewports=[new oe(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,i=this.matrix;ul.setFromMatrixPosition(t.matrixWorld),e.position.copy(ul),dl.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(dl),e.updateMatrixWorld(),Jr.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Jr),i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(Jr)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}class $u extends Ma{constructor(){super(new He(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1}updateMatrices(t){const e=this.camera,i=Kn*2*t.angle*this.focus,n=this.mapSize.width/this.mapSize.height,s=t.distance||e.far;(i!==e.fov||n!==e.aspect||s!==e.far)&&(e.fov=i,e.aspect=n,e.far=s,e.updateProjectionMatrix()),super.updateMatrices(t)}copy(t){return super.copy(t),this.focus=t.focus,this}}class Ic extends Sr{constructor(t,e,i=0,n=Math.PI/3,s=0,o=2){super(t,e),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(fe.DEFAULT_UP),this.updateMatrix(),this.target=new fe,this.distance=i,this.angle=n,this.penumbra=s,this.decay=o,this.map=null,this.shadow=new $u}get power(){return this.intensity*Math.PI}set power(t){this.intensity=t/Math.PI}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.angle=t.angle,this.penumbra=t.penumbra,this.decay=t.decay,this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}const fl=new re,ps=new A,jr=new A;class Ku extends Ma{constructor(){super(new He(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new it(4,2),this._viewportCount=6,this._viewports=[new oe(2,1,1,1),new oe(0,1,1,1),new oe(3,1,1,1),new oe(1,1,1,1),new oe(3,0,1,1),new oe(1,0,1,1)],this._cubeDirections=[new A(1,0,0),new A(-1,0,0),new A(0,0,1),new A(0,0,-1),new A(0,1,0),new A(0,-1,0)],this._cubeUps=[new A(0,1,0),new A(0,1,0),new A(0,1,0),new A(0,1,0),new A(0,0,1),new A(0,0,-1)]}updateMatrices(t,e=0){const i=this.camera,n=this.matrix,s=t.distance||i.far;s!==i.far&&(i.far=s,i.updateProjectionMatrix()),ps.setFromMatrixPosition(t.matrixWorld),i.position.copy(ps),jr.copy(i.position),jr.add(this._cubeDirections[e]),i.up.copy(this._cubeUps[e]),i.lookAt(jr),i.updateMatrixWorld(),n.makeTranslation(-ps.x,-ps.y,-ps.z),fl.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),this._frustum.setFromProjectionMatrix(fl)}}class _r extends Sr{constructor(t,e,i=0,n=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=n,this.shadow=new Ku}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}}class Sa extends wc{constructor(t=-1,e=1,i=1,n=-1,s=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=n,this.near=s,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,n,s,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=n,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,n=(this.top+this.bottom)/2;let s=i-t,o=i+t,a=n+e,c=n-e;if(this.view!==null&&this.view.enabled){const l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=l*this.view.offsetX,o=s+l*this.view.width,a-=h*this.view.offsetY,c=a-h*this.view.height}this.projectionMatrix.makeOrthographic(s,o,a,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}class Zu extends Ma{constructor(){super(new Sa(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Qr extends Sr{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(fe.DEFAULT_UP),this.updateMatrix(),this.target=new fe,this.shadow=new Zu}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}class Ju extends He{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}}class Dc{constructor(t=!0){this.autoStart=t,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=pl(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let t=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const e=pl();t=(e-this.oldTime)/1e3,this.oldTime=e,this.elapsedTime+=t}return t}}function pl(){return performance.now()}function ml(r,t,e,i){const n=ju(i);switch(e){case oc:return r*t;case lc:return r*t;case cc:return r*t*2;case ca:return r*t/n.components*n.byteLength;case ha:return r*t/n.components*n.byteLength;case hc:return r*t*2/n.components*n.byteLength;case ua:return r*t*2/n.components*n.byteLength;case ac:return r*t*3/n.components*n.byteLength;case ii:return r*t*4/n.components*n.byteLength;case da:return r*t*4/n.components*n.byteLength;case ar:case lr:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*8;case cr:case hr:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*16;case Ro:case Po:return Math.max(r,16)*Math.max(t,8)/4;case Ao:case Co:return Math.max(r,8)*Math.max(t,8)/2;case Lo:case Io:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*8;case Do:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*16;case Uo:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*16;case No:return Math.floor((r+4)/5)*Math.floor((t+3)/4)*16;case Oo:return Math.floor((r+4)/5)*Math.floor((t+4)/5)*16;case Fo:return Math.floor((r+5)/6)*Math.floor((t+4)/5)*16;case zo:return Math.floor((r+5)/6)*Math.floor((t+5)/6)*16;case Bo:return Math.floor((r+7)/8)*Math.floor((t+4)/5)*16;case ko:return Math.floor((r+7)/8)*Math.floor((t+5)/6)*16;case Ho:return Math.floor((r+7)/8)*Math.floor((t+7)/8)*16;case Go:return Math.floor((r+9)/10)*Math.floor((t+4)/5)*16;case Vo:return Math.floor((r+9)/10)*Math.floor((t+5)/6)*16;case Wo:return Math.floor((r+9)/10)*Math.floor((t+7)/8)*16;case Xo:return Math.floor((r+9)/10)*Math.floor((t+9)/10)*16;case Yo:return Math.floor((r+11)/12)*Math.floor((t+9)/10)*16;case qo:return Math.floor((r+11)/12)*Math.floor((t+11)/12)*16;case ur:case $o:case Ko:return Math.ceil(r/4)*Math.ceil(t/4)*16;case uc:case Zo:return Math.ceil(r/4)*Math.ceil(t/4)*8;case Jo:case jo:return Math.ceil(r/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function ju(r){switch(r){case Di:case nc:return{byteLength:1,components:1};case ws:case sc:case Ai:return{byteLength:2,components:1};case aa:case la:return{byteLength:2,components:4};case hn:case oa:case fi:return{byteLength:4,components:1};case rc:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${r}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:sa}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=sa);/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function Uc(){let r=null,t=!1,e=null,i=null;function n(s,o){e(s,o),i=r.requestAnimationFrame(n)}return{start:function(){t!==!0&&e!==null&&(i=r.requestAnimationFrame(n),t=!0)},stop:function(){r.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(s){e=s},setContext:function(s){r=s}}}function Qu(r){const t=new WeakMap;function e(a,c){const l=a.array,h=a.usage,u=l.byteLength,d=r.createBuffer();r.bindBuffer(c,d),r.bufferData(c,l,h),a.onUploadCallback();let f;if(l instanceof Float32Array)f=r.FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?f=r.HALF_FLOAT:f=r.UNSIGNED_SHORT;else if(l instanceof Int16Array)f=r.SHORT;else if(l instanceof Uint32Array)f=r.UNSIGNED_INT;else if(l instanceof Int32Array)f=r.INT;else if(l instanceof Int8Array)f=r.BYTE;else if(l instanceof Uint8Array)f=r.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)f=r.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:d,type:f,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:u}}function i(a,c,l){const h=c.array,u=c.updateRanges;if(r.bindBuffer(l,a),u.length===0)r.bufferSubData(l,0,h);else{u.sort((f,g)=>f.start-g.start);let d=0;for(let f=1;f<u.length;f++){const g=u[d],v=u[f];v.start<=g.start+g.count+1?g.count=Math.max(g.count,v.start+v.count-g.start):(++d,u[d]=v)}u.length=d+1;for(let f=0,g=u.length;f<g;f++){const v=u[f];r.bufferSubData(l,v.start*h.BYTES_PER_ELEMENT,h,v.start,v.count)}c.clearUpdateRanges()}c.onUploadCallback()}function n(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function s(a){a.isInterleavedBufferAttribute&&(a=a.data);const c=t.get(a);c&&(r.deleteBuffer(c.buffer),t.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const l=t.get(a);if(l===void 0)t.set(a,e(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(l.buffer,a,c),l.version=a.version}}return{get:n,remove:s,update:o}}var td=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,ed=`#ifdef USE_ALPHAHASH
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
#endif`,id=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,nd=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,sd=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,rd=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,od=`#ifdef USE_AOMAP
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
#endif`,ad=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,ld=`#ifdef USE_BATCHING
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
#endif`,cd=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,hd=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,ud=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,dd=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,fd=`#ifdef USE_IRIDESCENCE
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
#endif`,pd=`#ifdef USE_BUMPMAP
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
#endif`,md=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,gd=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,vd=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,_d=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,xd=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,yd=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Md=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Sd=`#if defined( USE_COLOR_ALPHA )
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
#endif`,wd=`#define PI 3.141592653589793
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
} // validated`,Ed=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,bd=`vec3 transformedNormal = objectNormal;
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
#endif`,Td=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Ad=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Rd=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Cd=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Pd="gl_FragColor = linearToOutputTexel( gl_FragColor );",Ld=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Id=`#ifdef USE_ENVMAP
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
#endif`,Dd=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Ud=`#ifdef USE_ENVMAP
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
#endif`,Nd=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Od=`#ifdef USE_ENVMAP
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
#endif`,Fd=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,zd=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Bd=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,kd=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Hd=`#ifdef USE_GRADIENTMAP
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
}`,Gd=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Vd=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Wd=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Xd=`uniform bool receiveShadow;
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
#endif`,Yd=`#ifdef USE_ENVMAP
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
#endif`,qd=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,$d=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Kd=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Zd=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Jd=`PhysicalMaterial material;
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
#endif`,jd=`struct PhysicalMaterial {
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
}`,Qd=`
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
#endif`,tf=`#if defined( RE_IndirectDiffuse )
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
#endif`,ef=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,nf=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,sf=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,rf=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,of=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,af=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,lf=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,cf=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,hf=`#if defined( USE_POINTS_UV )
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
#endif`,uf=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,df=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,ff=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,pf=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,mf=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,gf=`#ifdef USE_MORPHTARGETS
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
#endif`,vf=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,_f=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,xf=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,yf=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Mf=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Sf=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,wf=`#ifdef USE_NORMALMAP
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
#endif`,Ef=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,bf=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Tf=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Af=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Rf=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Cf=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Pf=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Lf=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,If=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Df=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Uf=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Nf=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Of=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Ff=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,zf=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Bf=`float getShadowMask() {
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
}`,kf=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Hf=`#ifdef USE_SKINNING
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
#endif`,Gf=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Vf=`#ifdef USE_SKINNING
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
#endif`,Wf=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Xf=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Yf=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,qf=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,$f=`#ifdef USE_TRANSMISSION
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
#endif`,Kf=`#ifdef USE_TRANSMISSION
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
#endif`,Zf=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Jf=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,jf=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Qf=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const tp=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,ep=`uniform sampler2D t2D;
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
}`,ip=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,np=`#ifdef ENVMAP_TYPE_CUBE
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
}`,sp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,rp=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,op=`#include <common>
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
}`,ap=`#if DEPTH_PACKING == 3200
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
}`,lp=`#define DISTANCE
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
}`,cp=`#define DISTANCE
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
}`,hp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,up=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,dp=`uniform float scale;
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
}`,fp=`uniform vec3 diffuse;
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
}`,pp=`#include <common>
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
}`,mp=`uniform vec3 diffuse;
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
}`,gp=`#define LAMBERT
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
}`,vp=`#define LAMBERT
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
}`,_p=`#define MATCAP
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
}`,xp=`#define MATCAP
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
}`,yp=`#define NORMAL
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
}`,Mp=`#define NORMAL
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
}`,Sp=`#define PHONG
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
}`,wp=`#define PHONG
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
}`,Ep=`#define STANDARD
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
}`,bp=`#define STANDARD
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
}`,Tp=`#define TOON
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
}`,Ap=`#define TOON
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
}`,Rp=`uniform float size;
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
}`,Cp=`uniform vec3 diffuse;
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
}`,Pp=`#include <common>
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
}`,Lp=`uniform vec3 color;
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
}`,Ip=`uniform float rotation;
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
}`,Dp=`uniform vec3 diffuse;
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
}`,Ot={alphahash_fragment:td,alphahash_pars_fragment:ed,alphamap_fragment:id,alphamap_pars_fragment:nd,alphatest_fragment:sd,alphatest_pars_fragment:rd,aomap_fragment:od,aomap_pars_fragment:ad,batching_pars_vertex:ld,batching_vertex:cd,begin_vertex:hd,beginnormal_vertex:ud,bsdfs:dd,iridescence_fragment:fd,bumpmap_pars_fragment:pd,clipping_planes_fragment:md,clipping_planes_pars_fragment:gd,clipping_planes_pars_vertex:vd,clipping_planes_vertex:_d,color_fragment:xd,color_pars_fragment:yd,color_pars_vertex:Md,color_vertex:Sd,common:wd,cube_uv_reflection_fragment:Ed,defaultnormal_vertex:bd,displacementmap_pars_vertex:Td,displacementmap_vertex:Ad,emissivemap_fragment:Rd,emissivemap_pars_fragment:Cd,colorspace_fragment:Pd,colorspace_pars_fragment:Ld,envmap_fragment:Id,envmap_common_pars_fragment:Dd,envmap_pars_fragment:Ud,envmap_pars_vertex:Nd,envmap_physical_pars_fragment:Yd,envmap_vertex:Od,fog_vertex:Fd,fog_pars_vertex:zd,fog_fragment:Bd,fog_pars_fragment:kd,gradientmap_pars_fragment:Hd,lightmap_pars_fragment:Gd,lights_lambert_fragment:Vd,lights_lambert_pars_fragment:Wd,lights_pars_begin:Xd,lights_toon_fragment:qd,lights_toon_pars_fragment:$d,lights_phong_fragment:Kd,lights_phong_pars_fragment:Zd,lights_physical_fragment:Jd,lights_physical_pars_fragment:jd,lights_fragment_begin:Qd,lights_fragment_maps:tf,lights_fragment_end:ef,logdepthbuf_fragment:nf,logdepthbuf_pars_fragment:sf,logdepthbuf_pars_vertex:rf,logdepthbuf_vertex:of,map_fragment:af,map_pars_fragment:lf,map_particle_fragment:cf,map_particle_pars_fragment:hf,metalnessmap_fragment:uf,metalnessmap_pars_fragment:df,morphinstance_vertex:ff,morphcolor_vertex:pf,morphnormal_vertex:mf,morphtarget_pars_vertex:gf,morphtarget_vertex:vf,normal_fragment_begin:_f,normal_fragment_maps:xf,normal_pars_fragment:yf,normal_pars_vertex:Mf,normal_vertex:Sf,normalmap_pars_fragment:wf,clearcoat_normal_fragment_begin:Ef,clearcoat_normal_fragment_maps:bf,clearcoat_pars_fragment:Tf,iridescence_pars_fragment:Af,opaque_fragment:Rf,packing:Cf,premultiplied_alpha_fragment:Pf,project_vertex:Lf,dithering_fragment:If,dithering_pars_fragment:Df,roughnessmap_fragment:Uf,roughnessmap_pars_fragment:Nf,shadowmap_pars_fragment:Of,shadowmap_pars_vertex:Ff,shadowmap_vertex:zf,shadowmask_pars_fragment:Bf,skinbase_vertex:kf,skinning_pars_vertex:Hf,skinning_vertex:Gf,skinnormal_vertex:Vf,specularmap_fragment:Wf,specularmap_pars_fragment:Xf,tonemapping_fragment:Yf,tonemapping_pars_fragment:qf,transmission_fragment:$f,transmission_pars_fragment:Kf,uv_pars_fragment:Zf,uv_pars_vertex:Jf,uv_vertex:jf,worldpos_vertex:Qf,background_vert:tp,background_frag:ep,backgroundCube_vert:ip,backgroundCube_frag:np,cube_vert:sp,cube_frag:rp,depth_vert:op,depth_frag:ap,distanceRGBA_vert:lp,distanceRGBA_frag:cp,equirect_vert:hp,equirect_frag:up,linedashed_vert:dp,linedashed_frag:fp,meshbasic_vert:pp,meshbasic_frag:mp,meshlambert_vert:gp,meshlambert_frag:vp,meshmatcap_vert:_p,meshmatcap_frag:xp,meshnormal_vert:yp,meshnormal_frag:Mp,meshphong_vert:Sp,meshphong_frag:wp,meshphysical_vert:Ep,meshphysical_frag:bp,meshtoon_vert:Tp,meshtoon_frag:Ap,points_vert:Rp,points_frag:Cp,shadow_vert:Pp,shadow_frag:Lp,sprite_vert:Ip,sprite_frag:Dp},st={common:{diffuse:{value:new Z(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ut},alphaMap:{value:null},alphaMapTransform:{value:new Ut},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ut}},envmap:{envMap:{value:null},envMapRotation:{value:new Ut},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ut}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ut}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ut},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ut},normalScale:{value:new it(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ut},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ut}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ut}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ut}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Z(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Z(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ut},alphaTest:{value:0},uvTransform:{value:new Ut}},sprite:{diffuse:{value:new Z(16777215)},opacity:{value:1},center:{value:new it(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ut},alphaMap:{value:null},alphaMapTransform:{value:new Ut},alphaTest:{value:0}}},di={basic:{uniforms:Be([st.common,st.specularmap,st.envmap,st.aomap,st.lightmap,st.fog]),vertexShader:Ot.meshbasic_vert,fragmentShader:Ot.meshbasic_frag},lambert:{uniforms:Be([st.common,st.specularmap,st.envmap,st.aomap,st.lightmap,st.emissivemap,st.bumpmap,st.normalmap,st.displacementmap,st.fog,st.lights,{emissive:{value:new Z(0)}}]),vertexShader:Ot.meshlambert_vert,fragmentShader:Ot.meshlambert_frag},phong:{uniforms:Be([st.common,st.specularmap,st.envmap,st.aomap,st.lightmap,st.emissivemap,st.bumpmap,st.normalmap,st.displacementmap,st.fog,st.lights,{emissive:{value:new Z(0)},specular:{value:new Z(1118481)},shininess:{value:30}}]),vertexShader:Ot.meshphong_vert,fragmentShader:Ot.meshphong_frag},standard:{uniforms:Be([st.common,st.envmap,st.aomap,st.lightmap,st.emissivemap,st.bumpmap,st.normalmap,st.displacementmap,st.roughnessmap,st.metalnessmap,st.fog,st.lights,{emissive:{value:new Z(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ot.meshphysical_vert,fragmentShader:Ot.meshphysical_frag},toon:{uniforms:Be([st.common,st.aomap,st.lightmap,st.emissivemap,st.bumpmap,st.normalmap,st.displacementmap,st.gradientmap,st.fog,st.lights,{emissive:{value:new Z(0)}}]),vertexShader:Ot.meshtoon_vert,fragmentShader:Ot.meshtoon_frag},matcap:{uniforms:Be([st.common,st.bumpmap,st.normalmap,st.displacementmap,st.fog,{matcap:{value:null}}]),vertexShader:Ot.meshmatcap_vert,fragmentShader:Ot.meshmatcap_frag},points:{uniforms:Be([st.points,st.fog]),vertexShader:Ot.points_vert,fragmentShader:Ot.points_frag},dashed:{uniforms:Be([st.common,st.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ot.linedashed_vert,fragmentShader:Ot.linedashed_frag},depth:{uniforms:Be([st.common,st.displacementmap]),vertexShader:Ot.depth_vert,fragmentShader:Ot.depth_frag},normal:{uniforms:Be([st.common,st.bumpmap,st.normalmap,st.displacementmap,{opacity:{value:1}}]),vertexShader:Ot.meshnormal_vert,fragmentShader:Ot.meshnormal_frag},sprite:{uniforms:Be([st.sprite,st.fog]),vertexShader:Ot.sprite_vert,fragmentShader:Ot.sprite_frag},background:{uniforms:{uvTransform:{value:new Ut},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ot.background_vert,fragmentShader:Ot.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ut}},vertexShader:Ot.backgroundCube_vert,fragmentShader:Ot.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ot.cube_vert,fragmentShader:Ot.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ot.equirect_vert,fragmentShader:Ot.equirect_frag},distanceRGBA:{uniforms:Be([st.common,st.displacementmap,{referencePosition:{value:new A},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ot.distanceRGBA_vert,fragmentShader:Ot.distanceRGBA_frag},shadow:{uniforms:Be([st.lights,st.fog,{color:{value:new Z(0)},opacity:{value:1}}]),vertexShader:Ot.shadow_vert,fragmentShader:Ot.shadow_frag}};di.physical={uniforms:Be([di.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ut},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ut},clearcoatNormalScale:{value:new it(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ut},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ut},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ut},sheen:{value:0},sheenColor:{value:new Z(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ut},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ut},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ut},transmissionSamplerSize:{value:new it},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ut},attenuationDistance:{value:0},attenuationColor:{value:new Z(0)},specularColor:{value:new Z(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ut},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ut},anisotropyVector:{value:new it},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ut}}]),vertexShader:Ot.meshphysical_vert,fragmentShader:Ot.meshphysical_frag};const ir={r:0,b:0,g:0},ji=new mi,Up=new re;function Np(r,t,e,i,n,s,o){const a=new Z(0);let c=s===!0?0:1,l,h,u=null,d=0,f=null;function g(E){let y=E.isScene===!0?E.background:null;return y&&y.isTexture&&(y=(E.backgroundBlurriness>0?e:t).get(y)),y}function v(E){let y=!1;const P=g(E);P===null?p(a,c):P&&P.isColor&&(p(P,1),y=!0);const b=r.xr.getEnvironmentBlendMode();b==="additive"?i.buffers.color.setClear(0,0,0,1,o):b==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,o),(r.autoClear||y)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),r.clear(r.autoClearColor,r.autoClearDepth,r.autoClearStencil))}function m(E,y){const P=g(y);P&&(P.isCubeTexture||P.mapping===xr)?(h===void 0&&(h=new Q(new ht(1,1,1),new ye({name:"BackgroundCubeMaterial",uniforms:Zn(di.backgroundCube.uniforms),vertexShader:di.backgroundCube.vertexShader,fragmentShader:di.backgroundCube.fragmentShader,side:Ie,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(b,T,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(h)),ji.copy(y.backgroundRotation),ji.x*=-1,ji.y*=-1,ji.z*=-1,P.isCubeTexture&&P.isRenderTargetTexture===!1&&(ji.y*=-1,ji.z*=-1),h.material.uniforms.envMap.value=P,h.material.uniforms.flipEnvMap.value=P.isCubeTexture&&P.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(Up.makeRotationFromEuler(ji)),h.material.toneMapped=Kt.getTransfer(P.colorSpace)!==ie,(u!==P||d!==P.version||f!==r.toneMapping)&&(h.material.needsUpdate=!0,u=P,d=P.version,f=r.toneMapping),h.layers.enableAll(),E.unshift(h,h.geometry,h.material,0,0,null)):P&&P.isTexture&&(l===void 0&&(l=new Q(new un(2,2),new ye({name:"BackgroundMaterial",uniforms:Zn(di.background.uniforms),vertexShader:di.background.vertexShader,fragmentShader:di.background.fragmentShader,side:Ii,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=P,l.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,l.material.toneMapped=Kt.getTransfer(P.colorSpace)!==ie,P.matrixAutoUpdate===!0&&P.updateMatrix(),l.material.uniforms.uvTransform.value.copy(P.matrix),(u!==P||d!==P.version||f!==r.toneMapping)&&(l.material.needsUpdate=!0,u=P,d=P.version,f=r.toneMapping),l.layers.enableAll(),E.unshift(l,l.geometry,l.material,0,0,null))}function p(E,y){E.getRGB(ir,Sc(r)),i.buffers.color.setClear(ir.r,ir.g,ir.b,y,o)}function _(){h!==void 0&&(h.geometry.dispose(),h.material.dispose()),l!==void 0&&(l.geometry.dispose(),l.material.dispose())}return{getClearColor:function(){return a},setClearColor:function(E,y=1){a.set(E),c=y,p(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(E){c=E,p(a,c)},render:v,addToRenderList:m,dispose:_}}function Op(r,t){const e=r.getParameter(r.MAX_VERTEX_ATTRIBS),i={},n=d(null);let s=n,o=!1;function a(x,L,F,B,H){let X=!1;const W=u(B,F,L);s!==W&&(s=W,l(s.object)),X=f(x,B,F,H),X&&g(x,B,F,H),H!==null&&t.update(H,r.ELEMENT_ARRAY_BUFFER),(X||o)&&(o=!1,y(x,L,F,B),H!==null&&r.bindBuffer(r.ELEMENT_ARRAY_BUFFER,t.get(H).buffer))}function c(){return r.createVertexArray()}function l(x){return r.bindVertexArray(x)}function h(x){return r.deleteVertexArray(x)}function u(x,L,F){const B=F.wireframe===!0;let H=i[x.id];H===void 0&&(H={},i[x.id]=H);let X=H[L.id];X===void 0&&(X={},H[L.id]=X);let W=X[B];return W===void 0&&(W=d(c()),X[B]=W),W}function d(x){const L=[],F=[],B=[];for(let H=0;H<e;H++)L[H]=0,F[H]=0,B[H]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:L,enabledAttributes:F,attributeDivisors:B,object:x,attributes:{},index:null}}function f(x,L,F,B){const H=s.attributes,X=L.attributes;let W=0;const J=F.getAttributes();for(const G in J)if(J[G].location>=0){const pt=H[G];let St=X[G];if(St===void 0&&(G==="instanceMatrix"&&x.instanceMatrix&&(St=x.instanceMatrix),G==="instanceColor"&&x.instanceColor&&(St=x.instanceColor)),pt===void 0||pt.attribute!==St||St&&pt.data!==St.data)return!0;W++}return s.attributesNum!==W||s.index!==B}function g(x,L,F,B){const H={},X=L.attributes;let W=0;const J=F.getAttributes();for(const G in J)if(J[G].location>=0){let pt=X[G];pt===void 0&&(G==="instanceMatrix"&&x.instanceMatrix&&(pt=x.instanceMatrix),G==="instanceColor"&&x.instanceColor&&(pt=x.instanceColor));const St={};St.attribute=pt,pt&&pt.data&&(St.data=pt.data),H[G]=St,W++}s.attributes=H,s.attributesNum=W,s.index=B}function v(){const x=s.newAttributes;for(let L=0,F=x.length;L<F;L++)x[L]=0}function m(x){p(x,0)}function p(x,L){const F=s.newAttributes,B=s.enabledAttributes,H=s.attributeDivisors;F[x]=1,B[x]===0&&(r.enableVertexAttribArray(x),B[x]=1),H[x]!==L&&(r.vertexAttribDivisor(x,L),H[x]=L)}function _(){const x=s.newAttributes,L=s.enabledAttributes;for(let F=0,B=L.length;F<B;F++)L[F]!==x[F]&&(r.disableVertexAttribArray(F),L[F]=0)}function E(x,L,F,B,H,X,W){W===!0?r.vertexAttribIPointer(x,L,F,H,X):r.vertexAttribPointer(x,L,F,B,H,X)}function y(x,L,F,B){v();const H=B.attributes,X=F.getAttributes(),W=L.defaultAttributeValues;for(const J in X){const G=X[J];if(G.location>=0){let rt=H[J];if(rt===void 0&&(J==="instanceMatrix"&&x.instanceMatrix&&(rt=x.instanceMatrix),J==="instanceColor"&&x.instanceColor&&(rt=x.instanceColor)),rt!==void 0){const pt=rt.normalized,St=rt.itemSize,Bt=t.get(rt);if(Bt===void 0)continue;const ae=Bt.buffer,q=Bt.type,nt=Bt.bytesPerElement,xt=q===r.INT||q===r.UNSIGNED_INT||rt.gpuType===oa;if(rt.isInterleavedBufferAttribute){const lt=rt.data,At=lt.stride,Pt=rt.offset;if(lt.isInstancedInterleavedBuffer){for(let kt=0;kt<G.locationSize;kt++)p(G.location+kt,lt.meshPerAttribute);x.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=lt.meshPerAttribute*lt.count)}else for(let kt=0;kt<G.locationSize;kt++)m(G.location+kt);r.bindBuffer(r.ARRAY_BUFFER,ae);for(let kt=0;kt<G.locationSize;kt++)E(G.location+kt,St/G.locationSize,q,pt,At*nt,(Pt+St/G.locationSize*kt)*nt,xt)}else{if(rt.isInstancedBufferAttribute){for(let lt=0;lt<G.locationSize;lt++)p(G.location+lt,rt.meshPerAttribute);x.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=rt.meshPerAttribute*rt.count)}else for(let lt=0;lt<G.locationSize;lt++)m(G.location+lt);r.bindBuffer(r.ARRAY_BUFFER,ae);for(let lt=0;lt<G.locationSize;lt++)E(G.location+lt,St/G.locationSize,q,pt,St*nt,St/G.locationSize*lt*nt,xt)}}else if(W!==void 0){const pt=W[J];if(pt!==void 0)switch(pt.length){case 2:r.vertexAttrib2fv(G.location,pt);break;case 3:r.vertexAttrib3fv(G.location,pt);break;case 4:r.vertexAttrib4fv(G.location,pt);break;default:r.vertexAttrib1fv(G.location,pt)}}}}_()}function P(){R();for(const x in i){const L=i[x];for(const F in L){const B=L[F];for(const H in B)h(B[H].object),delete B[H];delete L[F]}delete i[x]}}function b(x){if(i[x.id]===void 0)return;const L=i[x.id];for(const F in L){const B=L[F];for(const H in B)h(B[H].object),delete B[H];delete L[F]}delete i[x.id]}function T(x){for(const L in i){const F=i[L];if(F[x.id]===void 0)continue;const B=F[x.id];for(const H in B)h(B[H].object),delete B[H];delete F[x.id]}}function R(){S(),o=!0,s!==n&&(s=n,l(s.object))}function S(){n.geometry=null,n.program=null,n.wireframe=!1}return{setup:a,reset:R,resetDefaultState:S,dispose:P,releaseStatesOfGeometry:b,releaseStatesOfProgram:T,initAttributes:v,enableAttribute:m,disableUnusedAttributes:_}}function Fp(r,t,e){let i;function n(l){i=l}function s(l,h){r.drawArrays(i,l,h),e.update(h,i,1)}function o(l,h,u){u!==0&&(r.drawArraysInstanced(i,l,h,u),e.update(h,i,u))}function a(l,h,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,h,0,u);let f=0;for(let g=0;g<u;g++)f+=h[g];e.update(f,i,1)}function c(l,h,u,d){if(u===0)return;const f=t.get("WEBGL_multi_draw");if(f===null)for(let g=0;g<l.length;g++)o(l[g],h[g],d[g]);else{f.multiDrawArraysInstancedWEBGL(i,l,0,h,0,d,0,u);let g=0;for(let v=0;v<u;v++)g+=h[v]*d[v];e.update(g,i,1)}}this.setMode=n,this.render=s,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function zp(r,t,e,i){let n;function s(){if(n!==void 0)return n;if(t.has("EXT_texture_filter_anisotropic")===!0){const T=t.get("EXT_texture_filter_anisotropic");n=r.getParameter(T.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else n=0;return n}function o(T){return!(T!==ii&&i.convert(T)!==r.getParameter(r.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(T){const R=T===Ai&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(T!==Di&&i.convert(T)!==r.getParameter(r.IMPLEMENTATION_COLOR_READ_TYPE)&&T!==fi&&!R)}function c(T){if(T==="highp"){if(r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.HIGH_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.HIGH_FLOAT).precision>0)return"highp";T="mediump"}return T==="mediump"&&r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.MEDIUM_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp";const h=c(l);h!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);const u=e.logarithmicDepthBuffer===!0,d=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),f=r.getParameter(r.MAX_TEXTURE_IMAGE_UNITS),g=r.getParameter(r.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=r.getParameter(r.MAX_TEXTURE_SIZE),m=r.getParameter(r.MAX_CUBE_MAP_TEXTURE_SIZE),p=r.getParameter(r.MAX_VERTEX_ATTRIBS),_=r.getParameter(r.MAX_VERTEX_UNIFORM_VECTORS),E=r.getParameter(r.MAX_VARYING_VECTORS),y=r.getParameter(r.MAX_FRAGMENT_UNIFORM_VECTORS),P=g>0,b=r.getParameter(r.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:u,reverseDepthBuffer:d,maxTextures:f,maxVertexTextures:g,maxTextureSize:v,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:_,maxVaryings:E,maxFragmentUniforms:y,vertexTextures:P,maxSamples:b}}function Bp(r){const t=this;let e=null,i=0,n=!1,s=!1;const o=new en,a=new Ut,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){const f=u.length!==0||d||i!==0||n;return n=d,i=u.length,f},this.beginShadows=function(){s=!0,h(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(u,d){e=h(u,d,0)},this.setState=function(u,d,f){const g=u.clippingPlanes,v=u.clipIntersection,m=u.clipShadows,p=r.get(u);if(!n||g===null||g.length===0||s&&!m)s?h(null):l();else{const _=s?0:i,E=_*4;let y=p.clippingState||null;c.value=y,y=h(g,d,E,f);for(let P=0;P!==E;++P)y[P]=e[P];p.clippingState=y,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=_}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function h(u,d,f,g){const v=u!==null?u.length:0;let m=null;if(v!==0){if(m=c.value,g!==!0||m===null){const p=f+v*4,_=d.matrixWorldInverse;a.getNormalMatrix(_),(m===null||m.length<p)&&(m=new Float32Array(p));for(let E=0,y=f;E!==v;++E,y+=4)o.copy(u[E]).applyMatrix4(_,a),o.normal.toArray(m,y),m[y+3]=o.constant}c.value=m,c.needsUpdate=!0}return t.numPlanes=v,t.numIntersection=0,m}}function kp(r){let t=new WeakMap;function e(o,a){return a===Eo?o.mapping=Wn:a===bo&&(o.mapping=Xn),o}function i(o){if(o&&o.isTexture){const a=o.mapping;if(a===Eo||a===bo)if(t.has(o)){const c=t.get(o).texture;return e(c,o.mapping)}else{const c=o.image;if(c&&c.height>0){const l=new Su(c.height);return l.fromEquirectangularTexture(r,o),t.set(o,l),o.addEventListener("dispose",n),e(l.texture,o.mapping)}else return null}}return o}function n(o){const a=o.target;a.removeEventListener("dispose",n);const c=t.get(a);c!==void 0&&(t.delete(a),c.dispose())}function s(){t=new WeakMap}return{get:i,dispose:s}}const On=4,gl=[.125,.215,.35,.446,.526,.582],on=20,to=new Sa,vl=new Z;let eo=null,io=0,no=0,so=!1;const nn=(1+Math.sqrt(5))/2,Dn=1/nn,_l=[new A(-nn,Dn,0),new A(nn,Dn,0),new A(-Dn,0,nn),new A(Dn,0,nn),new A(0,nn,-Dn),new A(0,nn,Dn),new A(-1,1,-1),new A(1,1,-1),new A(-1,1,1),new A(1,1,1)];class ea{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,i=.1,n=100){eo=this._renderer.getRenderTarget(),io=this._renderer.getActiveCubeFace(),no=this._renderer.getActiveMipmapLevel(),so=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const s=this._allocateTargets();return s.depthBuffer=!0,this._sceneToCubeUV(t,i,n,s),e>0&&this._blur(s,0,0,e),this._applyPMREM(s),this._cleanup(s),s}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Ml(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=yl(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(eo,io,no),this._renderer.xr.enabled=so,t.scissorTest=!1,nr(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Wn||t.mapping===Xn?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),eo=this._renderer.getRenderTarget(),io=this._renderer.getActiveCubeFace(),no=this._renderer.getActiveMipmapLevel(),so=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const i=e||this._allocateTargets();return this._textureToCubeUV(t,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,i={magFilter:hi,minFilter:hi,generateMipmaps:!1,type:Ai,format:ii,colorSpace:$n,depthBuffer:!1},n=xl(t,e,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=xl(t,e,i);const{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Hp(s)),this._blurMaterial=Gp(s,t,e)}return n}_compileMaterial(t){const e=new Q(this._lodPlanes[0],t);this._renderer.compile(e,to)}_sceneToCubeUV(t,e,i,n){const a=new He(90,1,e,i),c=[1,-1,1,1,1,1],l=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,d=h.toneMapping;h.getClearColor(vl),h.toneMapping=Xi,h.autoClear=!1;const f=new Ft({name:"PMREM.Background",side:Ie,depthWrite:!1,depthTest:!1}),g=new Q(new ht,f);let v=!1;const m=t.background;m?m.isColor&&(f.color.copy(m),t.background=null,v=!0):(f.color.copy(vl),v=!0);for(let p=0;p<6;p++){const _=p%3;_===0?(a.up.set(0,c[p],0),a.lookAt(l[p],0,0)):_===1?(a.up.set(0,0,c[p]),a.lookAt(0,l[p],0)):(a.up.set(0,c[p],0),a.lookAt(0,0,l[p]));const E=this._cubeSize;nr(n,_*E,p>2?E:0,E,E),h.setRenderTarget(n),v&&h.render(g,a),h.render(t,a)}g.geometry.dispose(),g.material.dispose(),h.toneMapping=d,h.autoClear=u,t.background=m}_textureToCubeUV(t,e){const i=this._renderer,n=t.mapping===Wn||t.mapping===Xn;n?(this._cubemapMaterial===null&&(this._cubemapMaterial=Ml()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=yl());const s=n?this._cubemapMaterial:this._equirectMaterial,o=new Q(this._lodPlanes[0],s),a=s.uniforms;a.envMap.value=t;const c=this._cubeSize;nr(e,0,0,3*c,2*c),i.setRenderTarget(e),i.render(o,to)}_applyPMREM(t){const e=this._renderer,i=e.autoClear;e.autoClear=!1;const n=this._lodPlanes.length;for(let s=1;s<n;s++){const o=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),a=_l[(n-s-1)%_l.length];this._blur(t,s-1,s,o,a)}e.autoClear=i}_blur(t,e,i,n,s){const o=this._pingPongRenderTarget;this._halfBlur(t,o,e,i,n,"latitudinal",s),this._halfBlur(o,t,i,i,n,"longitudinal",s)}_halfBlur(t,e,i,n,s,o,a){const c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const h=3,u=new Q(this._lodPlanes[n],l),d=l.uniforms,f=this._sizeLods[i]-1,g=isFinite(s)?Math.PI/(2*f):2*Math.PI/(2*on-1),v=s/g,m=isFinite(s)?1+Math.floor(h*v):on;m>on&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${on}`);const p=[];let _=0;for(let T=0;T<on;++T){const R=T/v,S=Math.exp(-R*R/2);p.push(S),T===0?_+=S:T<m&&(_+=2*S)}for(let T=0;T<p.length;T++)p[T]=p[T]/_;d.envMap.value=t.texture,d.samples.value=m,d.weights.value=p,d.latitudinal.value=o==="latitudinal",a&&(d.poleAxis.value=a);const{_lodMax:E}=this;d.dTheta.value=g,d.mipInt.value=E-i;const y=this._sizeLods[n],P=3*y*(n>E-On?n-E+On:0),b=4*(this._cubeSize-y);nr(e,P,b,3*y,2*y),c.setRenderTarget(e),c.render(u,to)}}function Hp(r){const t=[],e=[],i=[];let n=r;const s=r-On+1+gl.length;for(let o=0;o<s;o++){const a=Math.pow(2,n);e.push(a);let c=1/a;o>r-On?c=gl[o-r+On-1]:o===0&&(c=0),i.push(c);const l=1/(a-2),h=-l,u=1+l,d=[h,h,u,h,u,u,h,h,u,u,h,u],f=6,g=6,v=3,m=2,p=1,_=new Float32Array(v*g*f),E=new Float32Array(m*g*f),y=new Float32Array(p*g*f);for(let b=0;b<f;b++){const T=b%3*2/3-1,R=b>2?0:-1,S=[T,R,0,T+2/3,R,0,T+2/3,R+1,0,T,R,0,T+2/3,R+1,0,T,R+1,0];_.set(S,v*g*b),E.set(d,m*g*b);const x=[b,b,b,b,b,b];y.set(x,p*g*b)}const P=new Re;P.setAttribute("position",new xe(_,v)),P.setAttribute("uv",new xe(E,m)),P.setAttribute("faceIndex",new xe(y,p)),t.push(P),n>On&&n--}return{lodPlanes:t,sizeLods:e,sigmas:i}}function xl(r,t,e){const i=new ui(r,t,e);return i.texture.mapping=xr,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function nr(r,t,e,i,n){r.viewport.set(t,e,i,n),r.scissor.set(t,e,i,n)}function Gp(r,t,e){const i=new Float32Array(on),n=new A(0,1,0);return new ye({name:"SphericalGaussianBlur",defines:{n:on,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${r}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:n}},vertexShader:wa(),fragmentShader:`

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
		`,blending:Ti,depthTest:!1,depthWrite:!1})}function yl(){return new ye({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:wa(),fragmentShader:`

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
		`,blending:Ti,depthTest:!1,depthWrite:!1})}function Ml(){return new ye({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:wa(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Ti,depthTest:!1,depthWrite:!1})}function wa(){return`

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
	`}function Vp(r){let t=new WeakMap,e=null;function i(a){if(a&&a.isTexture){const c=a.mapping,l=c===Eo||c===bo,h=c===Wn||c===Xn;if(l||h){let u=t.get(a);const d=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==d)return e===null&&(e=new ea(r)),u=l?e.fromEquirectangular(a,u):e.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),u.texture;if(u!==void 0)return u.texture;{const f=a.image;return l&&f&&f.height>0||h&&f&&n(f)?(e===null&&(e=new ea(r)),u=l?e.fromEquirectangular(a):e.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),a.addEventListener("dispose",s),u.texture):null}}}return a}function n(a){let c=0;const l=6;for(let h=0;h<l;h++)a[h]!==void 0&&c++;return c===l}function s(a){const c=a.target;c.removeEventListener("dispose",s);const l=t.get(c);l!==void 0&&(t.delete(c),l.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:i,dispose:o}}function Wp(r){const t={};function e(i){if(t[i]!==void 0)return t[i];let n;switch(i){case"WEBGL_depth_texture":n=r.getExtension("WEBGL_depth_texture")||r.getExtension("MOZ_WEBGL_depth_texture")||r.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":n=r.getExtension("EXT_texture_filter_anisotropic")||r.getExtension("MOZ_EXT_texture_filter_anisotropic")||r.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":n=r.getExtension("WEBGL_compressed_texture_s3tc")||r.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||r.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":n=r.getExtension("WEBGL_compressed_texture_pvrtc")||r.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:n=r.getExtension(i)}return t[i]=n,n}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){const n=e(i);return n===null&&Nn("THREE.WebGLRenderer: "+i+" extension not supported."),n}}}function Xp(r,t,e,i){const n={},s=new WeakMap;function o(u){const d=u.target;d.index!==null&&t.remove(d.index);for(const g in d.attributes)t.remove(d.attributes[g]);d.removeEventListener("dispose",o),delete n[d.id];const f=s.get(d);f&&(t.remove(f),s.delete(d)),i.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,e.memory.geometries--}function a(u,d){return n[d.id]===!0||(d.addEventListener("dispose",o),n[d.id]=!0,e.memory.geometries++),d}function c(u){const d=u.attributes;for(const f in d)t.update(d[f],r.ARRAY_BUFFER)}function l(u){const d=[],f=u.index,g=u.attributes.position;let v=0;if(f!==null){const _=f.array;v=f.version;for(let E=0,y=_.length;E<y;E+=3){const P=_[E+0],b=_[E+1],T=_[E+2];d.push(P,b,b,T,T,P)}}else if(g!==void 0){const _=g.array;v=g.version;for(let E=0,y=_.length/3-1;E<y;E+=3){const P=E+0,b=E+1,T=E+2;d.push(P,b,b,T,T,P)}}else return;const m=new(pc(d)?Mc:yc)(d,1);m.version=v;const p=s.get(u);p&&t.remove(p),s.set(u,m)}function h(u){const d=s.get(u);if(d){const f=u.index;f!==null&&d.version<f.version&&l(u)}else l(u);return s.get(u)}return{get:a,update:c,getWireframeAttribute:h}}function Yp(r,t,e){let i;function n(d){i=d}let s,o;function a(d){s=d.type,o=d.bytesPerElement}function c(d,f){r.drawElements(i,f,s,d*o),e.update(f,i,1)}function l(d,f,g){g!==0&&(r.drawElementsInstanced(i,f,s,d*o,g),e.update(f,i,g))}function h(d,f,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,f,0,s,d,0,g);let m=0;for(let p=0;p<g;p++)m+=f[p];e.update(m,i,1)}function u(d,f,g,v){if(g===0)return;const m=t.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<d.length;p++)l(d[p]/o,f[p],v[p]);else{m.multiDrawElementsInstancedWEBGL(i,f,0,s,d,0,v,0,g);let p=0;for(let _=0;_<g;_++)p+=f[_]*v[_];e.update(p,i,1)}}this.setMode=n,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function qp(r){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(s,o,a){switch(e.calls++,o){case r.TRIANGLES:e.triangles+=a*(s/3);break;case r.LINES:e.lines+=a*(s/2);break;case r.LINE_STRIP:e.lines+=a*(s-1);break;case r.LINE_LOOP:e.lines+=a*s;break;case r.POINTS:e.points+=a*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function n(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:n,update:i}}function $p(r,t,e){const i=new WeakMap,n=new oe;function s(o,a,c){const l=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0;let d=i.get(a);if(d===void 0||d.count!==u){let x=function(){R.dispose(),i.delete(a),a.removeEventListener("dispose",x)};var f=x;d!==void 0&&d.texture.dispose();const g=a.morphAttributes.position!==void 0,v=a.morphAttributes.normal!==void 0,m=a.morphAttributes.color!==void 0,p=a.morphAttributes.position||[],_=a.morphAttributes.normal||[],E=a.morphAttributes.color||[];let y=0;g===!0&&(y=1),v===!0&&(y=2),m===!0&&(y=3);let P=a.attributes.position.count*y,b=1;P>t.maxTextureSize&&(b=Math.ceil(P/t.maxTextureSize),P=t.maxTextureSize);const T=new Float32Array(P*b*4*u),R=new gc(T,P,b,u);R.type=fi,R.needsUpdate=!0;const S=y*4;for(let L=0;L<u;L++){const F=p[L],B=_[L],H=E[L],X=P*b*4*L;for(let W=0;W<F.count;W++){const J=W*S;g===!0&&(n.fromBufferAttribute(F,W),T[X+J+0]=n.x,T[X+J+1]=n.y,T[X+J+2]=n.z,T[X+J+3]=0),v===!0&&(n.fromBufferAttribute(B,W),T[X+J+4]=n.x,T[X+J+5]=n.y,T[X+J+6]=n.z,T[X+J+7]=0),m===!0&&(n.fromBufferAttribute(H,W),T[X+J+8]=n.x,T[X+J+9]=n.y,T[X+J+10]=n.z,T[X+J+11]=H.itemSize===4?n.w:1)}}d={count:u,texture:R,size:new it(P,b)},i.set(a,d),a.addEventListener("dispose",x)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(r,"morphTexture",o.morphTexture,e);else{let g=0;for(let m=0;m<l.length;m++)g+=l[m];const v=a.morphTargetsRelative?1:1-g;c.getUniforms().setValue(r,"morphTargetBaseInfluence",v),c.getUniforms().setValue(r,"morphTargetInfluences",l)}c.getUniforms().setValue(r,"morphTargetsTexture",d.texture,e),c.getUniforms().setValue(r,"morphTargetsTextureSize",d.size)}return{update:s}}function Kp(r,t,e,i){let n=new WeakMap;function s(c){const l=i.render.frame,h=c.geometry,u=t.get(c,h);if(n.get(u)!==l&&(t.update(u),n.set(u,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),n.get(c)!==l&&(e.update(c.instanceMatrix,r.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,r.ARRAY_BUFFER),n.set(c,l))),c.isSkinnedMesh){const d=c.skeleton;n.get(d)!==l&&(d.update(),n.set(d,l))}return u}function o(){n=new WeakMap}function a(c){const l=c.target;l.removeEventListener("dispose",a),e.remove(l.instanceMatrix),l.instanceColor!==null&&e.remove(l.instanceColor)}return{update:s,dispose:o}}const Nc=new Oe,Sl=new Ac(1,1),Oc=new gc,Fc=new au,zc=new pa,wl=[],El=[],bl=new Float32Array(16),Tl=new Float32Array(9),Al=new Float32Array(4);function is(r,t,e){const i=r[0];if(i<=0||i>0)return r;const n=t*e;let s=wl[n];if(s===void 0&&(s=new Float32Array(n),wl[n]=s),t!==0){i.toArray(s,0);for(let o=1,a=0;o!==t;++o)a+=e,r[o].toArray(s,a)}return s}function Te(r,t){if(r.length!==t.length)return!1;for(let e=0,i=r.length;e<i;e++)if(r[e]!==t[e])return!1;return!0}function Ae(r,t){for(let e=0,i=t.length;e<i;e++)r[e]=t[e]}function wr(r,t){let e=El[t];e===void 0&&(e=new Int32Array(t),El[t]=e);for(let i=0;i!==t;++i)e[i]=r.allocateTextureUnit();return e}function Zp(r,t){const e=this.cache;e[0]!==t&&(r.uniform1f(this.addr,t),e[0]=t)}function Jp(r,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(r.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Te(e,t))return;r.uniform2fv(this.addr,t),Ae(e,t)}}function jp(r,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(r.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(r.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Te(e,t))return;r.uniform3fv(this.addr,t),Ae(e,t)}}function Qp(r,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(r.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Te(e,t))return;r.uniform4fv(this.addr,t),Ae(e,t)}}function tm(r,t){const e=this.cache,i=t.elements;if(i===void 0){if(Te(e,t))return;r.uniformMatrix2fv(this.addr,!1,t),Ae(e,t)}else{if(Te(e,i))return;Al.set(i),r.uniformMatrix2fv(this.addr,!1,Al),Ae(e,i)}}function em(r,t){const e=this.cache,i=t.elements;if(i===void 0){if(Te(e,t))return;r.uniformMatrix3fv(this.addr,!1,t),Ae(e,t)}else{if(Te(e,i))return;Tl.set(i),r.uniformMatrix3fv(this.addr,!1,Tl),Ae(e,i)}}function im(r,t){const e=this.cache,i=t.elements;if(i===void 0){if(Te(e,t))return;r.uniformMatrix4fv(this.addr,!1,t),Ae(e,t)}else{if(Te(e,i))return;bl.set(i),r.uniformMatrix4fv(this.addr,!1,bl),Ae(e,i)}}function nm(r,t){const e=this.cache;e[0]!==t&&(r.uniform1i(this.addr,t),e[0]=t)}function sm(r,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(r.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Te(e,t))return;r.uniform2iv(this.addr,t),Ae(e,t)}}function rm(r,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(r.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Te(e,t))return;r.uniform3iv(this.addr,t),Ae(e,t)}}function om(r,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(r.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Te(e,t))return;r.uniform4iv(this.addr,t),Ae(e,t)}}function am(r,t){const e=this.cache;e[0]!==t&&(r.uniform1ui(this.addr,t),e[0]=t)}function lm(r,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(r.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Te(e,t))return;r.uniform2uiv(this.addr,t),Ae(e,t)}}function cm(r,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(r.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Te(e,t))return;r.uniform3uiv(this.addr,t),Ae(e,t)}}function hm(r,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(r.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Te(e,t))return;r.uniform4uiv(this.addr,t),Ae(e,t)}}function um(r,t,e){const i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(r.uniform1i(this.addr,n),i[0]=n);let s;this.type===r.SAMPLER_2D_SHADOW?(Sl.compareFunction=fc,s=Sl):s=Nc,e.setTexture2D(t||s,n)}function dm(r,t,e){const i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(r.uniform1i(this.addr,n),i[0]=n),e.setTexture3D(t||Fc,n)}function fm(r,t,e){const i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(r.uniform1i(this.addr,n),i[0]=n),e.setTextureCube(t||zc,n)}function pm(r,t,e){const i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(r.uniform1i(this.addr,n),i[0]=n),e.setTexture2DArray(t||Oc,n)}function mm(r){switch(r){case 5126:return Zp;case 35664:return Jp;case 35665:return jp;case 35666:return Qp;case 35674:return tm;case 35675:return em;case 35676:return im;case 5124:case 35670:return nm;case 35667:case 35671:return sm;case 35668:case 35672:return rm;case 35669:case 35673:return om;case 5125:return am;case 36294:return lm;case 36295:return cm;case 36296:return hm;case 35678:case 36198:case 36298:case 36306:case 35682:return um;case 35679:case 36299:case 36307:return dm;case 35680:case 36300:case 36308:case 36293:return fm;case 36289:case 36303:case 36311:case 36292:return pm}}function gm(r,t){r.uniform1fv(this.addr,t)}function vm(r,t){const e=is(t,this.size,2);r.uniform2fv(this.addr,e)}function _m(r,t){const e=is(t,this.size,3);r.uniform3fv(this.addr,e)}function xm(r,t){const e=is(t,this.size,4);r.uniform4fv(this.addr,e)}function ym(r,t){const e=is(t,this.size,4);r.uniformMatrix2fv(this.addr,!1,e)}function Mm(r,t){const e=is(t,this.size,9);r.uniformMatrix3fv(this.addr,!1,e)}function Sm(r,t){const e=is(t,this.size,16);r.uniformMatrix4fv(this.addr,!1,e)}function wm(r,t){r.uniform1iv(this.addr,t)}function Em(r,t){r.uniform2iv(this.addr,t)}function bm(r,t){r.uniform3iv(this.addr,t)}function Tm(r,t){r.uniform4iv(this.addr,t)}function Am(r,t){r.uniform1uiv(this.addr,t)}function Rm(r,t){r.uniform2uiv(this.addr,t)}function Cm(r,t){r.uniform3uiv(this.addr,t)}function Pm(r,t){r.uniform4uiv(this.addr,t)}function Lm(r,t,e){const i=this.cache,n=t.length,s=wr(e,n);Te(i,s)||(r.uniform1iv(this.addr,s),Ae(i,s));for(let o=0;o!==n;++o)e.setTexture2D(t[o]||Nc,s[o])}function Im(r,t,e){const i=this.cache,n=t.length,s=wr(e,n);Te(i,s)||(r.uniform1iv(this.addr,s),Ae(i,s));for(let o=0;o!==n;++o)e.setTexture3D(t[o]||Fc,s[o])}function Dm(r,t,e){const i=this.cache,n=t.length,s=wr(e,n);Te(i,s)||(r.uniform1iv(this.addr,s),Ae(i,s));for(let o=0;o!==n;++o)e.setTextureCube(t[o]||zc,s[o])}function Um(r,t,e){const i=this.cache,n=t.length,s=wr(e,n);Te(i,s)||(r.uniform1iv(this.addr,s),Ae(i,s));for(let o=0;o!==n;++o)e.setTexture2DArray(t[o]||Oc,s[o])}function Nm(r){switch(r){case 5126:return gm;case 35664:return vm;case 35665:return _m;case 35666:return xm;case 35674:return ym;case 35675:return Mm;case 35676:return Sm;case 5124:case 35670:return wm;case 35667:case 35671:return Em;case 35668:case 35672:return bm;case 35669:case 35673:return Tm;case 5125:return Am;case 36294:return Rm;case 36295:return Cm;case 36296:return Pm;case 35678:case 36198:case 36298:case 36306:case 35682:return Lm;case 35679:case 36299:case 36307:return Im;case 35680:case 36300:case 36308:case 36293:return Dm;case 36289:case 36303:case 36311:case 36292:return Um}}class Om{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=mm(e.type)}}class Fm{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Nm(e.type)}}class zm{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){const n=this.seq;for(let s=0,o=n.length;s!==o;++s){const a=n[s];a.setValue(t,e[a.id],i)}}}const ro=/(\w+)(\])?(\[|\.)?/g;function Rl(r,t){r.seq.push(t),r.map[t.id]=t}function Bm(r,t,e){const i=r.name,n=i.length;for(ro.lastIndex=0;;){const s=ro.exec(i),o=ro.lastIndex;let a=s[1];const c=s[2]==="]",l=s[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===n){Rl(e,l===void 0?new Om(a,r,t):new Fm(a,r,t));break}else{let u=e.map[a];u===void 0&&(u=new zm(a),Rl(e,u)),e=u}}}class dr{constructor(t,e){this.seq=[],this.map={};const i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let n=0;n<i;++n){const s=t.getActiveUniform(e,n),o=t.getUniformLocation(e,s.name);Bm(s,o,this)}}setValue(t,e,i,n){const s=this.map[e];s!==void 0&&s.setValue(t,i,n)}setOptional(t,e,i){const n=e[i];n!==void 0&&this.setValue(t,i,n)}static upload(t,e,i,n){for(let s=0,o=e.length;s!==o;++s){const a=e[s],c=i[a.id];c.needsUpdate!==!1&&a.setValue(t,c.value,n)}}static seqWithValue(t,e){const i=[];for(let n=0,s=t.length;n!==s;++n){const o=t[n];o.id in e&&i.push(o)}return i}}function Cl(r,t,e){const i=r.createShader(t);return r.shaderSource(i,e),r.compileShader(i),i}const km=37297;let Hm=0;function Gm(r,t){const e=r.split(`
`),i=[],n=Math.max(t-6,0),s=Math.min(t+6,e.length);for(let o=n;o<s;o++){const a=o+1;i.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return i.join(`
`)}const Pl=new Ut;function Vm(r){Kt._getMatrix(Pl,Kt.workingColorSpace,r);const t=`mat3( ${Pl.elements.map(e=>e.toFixed(4))} )`;switch(Kt.getTransfer(r)){case pr:return[t,"LinearTransferOETF"];case ie:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",r),[t,"LinearTransferOETF"]}}function Ll(r,t,e){const i=r.getShaderParameter(t,r.COMPILE_STATUS),n=r.getShaderInfoLog(t).trim();if(i&&n==="")return"";const s=/ERROR: 0:(\d+)/.exec(n);if(s){const o=parseInt(s[1]);return e.toUpperCase()+`

`+n+`

`+Gm(r.getShaderSource(t),o)}else return n}function Wm(r,t){const e=Vm(t);return[`vec4 ${r}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function Xm(r,t){let e;switch(t){case Jl:e="Linear";break;case jl:e="Reinhard";break;case Ql:e="Cineon";break;case ra:e="ACESFilmic";break;case tc:e="AgX";break;case ec:e="Neutral";break;case Eh:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+r+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const sr=new A;function Ym(){Kt.getLuminanceCoefficients(sr);const r=sr.x.toFixed(4),t=sr.y.toFixed(4),e=sr.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${r}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function qm(r){return[r.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",r.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(gs).join(`
`)}function $m(r){const t=[];for(const e in r){const i=r[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function Km(r,t){const e={},i=r.getProgramParameter(t,r.ACTIVE_ATTRIBUTES);for(let n=0;n<i;n++){const s=r.getActiveAttrib(t,n),o=s.name;let a=1;s.type===r.FLOAT_MAT2&&(a=2),s.type===r.FLOAT_MAT3&&(a=3),s.type===r.FLOAT_MAT4&&(a=4),e[o]={type:s.type,location:r.getAttribLocation(t,o),locationSize:a}}return e}function gs(r){return r!==""}function Il(r,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return r.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Dl(r,t){return r.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const Zm=/^[ \t]*#include +<([\w\d./]+)>/gm;function ia(r){return r.replace(Zm,jm)}const Jm=new Map;function jm(r,t){let e=Ot[t];if(e===void 0){const i=Jm.get(t);if(i!==void 0)e=Ot[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,i);else throw new Error("Can not resolve #include <"+t+">")}return ia(e)}const Qm=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Ul(r){return r.replace(Qm,t0)}function t0(r,t,e,i){let n="";for(let s=parseInt(t);s<parseInt(e);s++)n+=i.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return n}function Nl(r){let t=`precision ${r.precision} float;
	precision ${r.precision} int;
	precision ${r.precision} sampler2D;
	precision ${r.precision} samplerCube;
	precision ${r.precision} sampler3D;
	precision ${r.precision} sampler2DArray;
	precision ${r.precision} sampler2DShadow;
	precision ${r.precision} samplerCubeShadow;
	precision ${r.precision} sampler2DArrayShadow;
	precision ${r.precision} isampler2D;
	precision ${r.precision} isampler3D;
	precision ${r.precision} isamplerCube;
	precision ${r.precision} isampler2DArray;
	precision ${r.precision} usampler2D;
	precision ${r.precision} usampler3D;
	precision ${r.precision} usamplerCube;
	precision ${r.precision} usampler2DArray;
	`;return r.precision==="highp"?t+=`
#define HIGH_PRECISION`:r.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:r.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function e0(r){let t="SHADOWMAP_TYPE_BASIC";return r.shadowMapType===$l?t="SHADOWMAP_TYPE_PCF":r.shadowMapType===Kl?t="SHADOWMAP_TYPE_PCF_SOFT":r.shadowMapType===wi&&(t="SHADOWMAP_TYPE_VSM"),t}function i0(r){let t="ENVMAP_TYPE_CUBE";if(r.envMap)switch(r.envMapMode){case Wn:case Xn:t="ENVMAP_TYPE_CUBE";break;case xr:t="ENVMAP_TYPE_CUBE_UV";break}return t}function n0(r){let t="ENVMAP_MODE_REFLECTION";if(r.envMap)switch(r.envMapMode){case Xn:t="ENVMAP_MODE_REFRACTION";break}return t}function s0(r){let t="ENVMAP_BLENDING_NONE";if(r.envMap)switch(r.combine){case Zl:t="ENVMAP_BLENDING_MULTIPLY";break;case Sh:t="ENVMAP_BLENDING_MIX";break;case wh:t="ENVMAP_BLENDING_ADD";break}return t}function r0(r){const t=r.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,i=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:i,maxMip:e}}function o0(r,t,e,i){const n=r.getContext(),s=e.defines;let o=e.vertexShader,a=e.fragmentShader;const c=e0(e),l=i0(e),h=n0(e),u=s0(e),d=r0(e),f=qm(e),g=$m(s),v=n.createProgram();let m,p,_=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(gs).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(gs).join(`
`),p.length>0&&(p+=`
`)):(m=[Nl(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(gs).join(`
`),p=[Nl(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Xi?"#define TONE_MAPPING":"",e.toneMapping!==Xi?Ot.tonemapping_pars_fragment:"",e.toneMapping!==Xi?Xm("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Ot.colorspace_pars_fragment,Wm("linearToOutputTexel",e.outputColorSpace),Ym(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(gs).join(`
`)),o=ia(o),o=Il(o,e),o=Dl(o,e),a=ia(a),a=Il(a,e),a=Dl(a,e),o=Ul(o),a=Ul(a),e.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,m=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",e.glslVersion===Fa?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Fa?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);const E=_+m+o,y=_+p+a,P=Cl(n,n.VERTEX_SHADER,E),b=Cl(n,n.FRAGMENT_SHADER,y);n.attachShader(v,P),n.attachShader(v,b),e.index0AttributeName!==void 0?n.bindAttribLocation(v,0,e.index0AttributeName):e.morphTargets===!0&&n.bindAttribLocation(v,0,"position"),n.linkProgram(v);function T(L){if(r.debug.checkShaderErrors){const F=n.getProgramInfoLog(v).trim(),B=n.getShaderInfoLog(P).trim(),H=n.getShaderInfoLog(b).trim();let X=!0,W=!0;if(n.getProgramParameter(v,n.LINK_STATUS)===!1)if(X=!1,typeof r.debug.onShaderError=="function")r.debug.onShaderError(n,v,P,b);else{const J=Ll(n,P,"vertex"),G=Ll(n,b,"fragment");console.error("THREE.WebGLProgram: Shader Error "+n.getError()+" - VALIDATE_STATUS "+n.getProgramParameter(v,n.VALIDATE_STATUS)+`

Material Name: `+L.name+`
Material Type: `+L.type+`

Program Info Log: `+F+`
`+J+`
`+G)}else F!==""?console.warn("THREE.WebGLProgram: Program Info Log:",F):(B===""||H==="")&&(W=!1);W&&(L.diagnostics={runnable:X,programLog:F,vertexShader:{log:B,prefix:m},fragmentShader:{log:H,prefix:p}})}n.deleteShader(P),n.deleteShader(b),R=new dr(n,v),S=Km(n,v)}let R;this.getUniforms=function(){return R===void 0&&T(this),R};let S;this.getAttributes=function(){return S===void 0&&T(this),S};let x=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return x===!1&&(x=n.getProgramParameter(v,km)),x},this.destroy=function(){i.releaseStatesOfProgram(this),n.deleteProgram(v),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Hm++,this.cacheKey=t,this.usedTimes=1,this.program=v,this.vertexShader=P,this.fragmentShader=b,this}let a0=0;class l0{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,i=t.fragmentShader,n=this._getShaderStage(e),s=this._getShaderStage(i),o=this._getShaderCacheForMaterial(t);return o.has(n)===!1&&(o.add(n),n.usedTimes++),o.has(s)===!1&&(o.add(s),s.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){const e=this.shaderCache;let i=e.get(t);return i===void 0&&(i=new c0(t),e.set(t,i)),i}}class c0{constructor(t){this.id=a0++,this.code=t,this.usedTimes=0}}function h0(r,t,e,i,n,s,o){const a=new _c,c=new l0,l=new Set,h=[],u=n.logarithmicDepthBuffer,d=n.vertexTextures;let f=n.precision;const g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(S){return l.add(S),S===0?"uv":`uv${S}`}function m(S,x,L,F,B){const H=F.fog,X=B.geometry,W=S.isMeshStandardMaterial?F.environment:null,J=(S.isMeshStandardMaterial?e:t).get(S.envMap||W),G=J&&J.mapping===xr?J.image.height:null,rt=g[S.type];S.precision!==null&&(f=n.getMaxPrecision(S.precision),f!==S.precision&&console.warn("THREE.WebGLProgram.getParameters:",S.precision,"not supported, using",f,"instead."));const pt=X.morphAttributes.position||X.morphAttributes.normal||X.morphAttributes.color,St=pt!==void 0?pt.length:0;let Bt=0;X.morphAttributes.position!==void 0&&(Bt=1),X.morphAttributes.normal!==void 0&&(Bt=2),X.morphAttributes.color!==void 0&&(Bt=3);let ae,q,nt,xt;if(rt){const ee=di[rt];ae=ee.vertexShader,q=ee.fragmentShader}else ae=S.vertexShader,q=S.fragmentShader,c.update(S),nt=c.getVertexShaderID(S),xt=c.getFragmentShaderID(S);const lt=r.getRenderTarget(),At=r.state.buffers.depth.getReversed(),Pt=B.isInstancedMesh===!0,kt=B.isBatchedMesh===!0,pe=!!S.map,Yt=!!S.matcap,ve=!!J,I=!!S.aoMap,Ke=!!S.lightMap,Gt=!!S.bumpMap,Vt=!!S.normalMap,wt=!!S.displacementMap,he=!!S.emissiveMap,Mt=!!S.metalnessMap,C=!!S.roughnessMap,M=S.anisotropy>0,O=S.clearcoat>0,$=S.dispersion>0,j=S.iridescence>0,Y=S.sheen>0,yt=S.transmission>0,ct=M&&!!S.anisotropyMap,mt=O&&!!S.clearcoatMap,qt=O&&!!S.clearcoatNormalMap,et=O&&!!S.clearcoatRoughnessMap,gt=j&&!!S.iridescenceMap,Tt=j&&!!S.iridescenceThicknessMap,Rt=Y&&!!S.sheenColorMap,vt=Y&&!!S.sheenRoughnessMap,Wt=!!S.specularMap,Nt=!!S.specularColorMap,ce=!!S.specularIntensityMap,D=yt&&!!S.transmissionMap,ot=yt&&!!S.thicknessMap,V=!!S.gradientMap,K=!!S.alphaMap,dt=S.alphaTest>0,ut=!!S.alphaHash,Dt=!!S.extensions;let me=Xi;S.toneMapped&&(lt===null||lt.isXRRenderTarget===!0)&&(me=r.toneMapping);const De={shaderID:rt,shaderType:S.type,shaderName:S.name,vertexShader:ae,fragmentShader:q,defines:S.defines,customVertexShaderID:nt,customFragmentShaderID:xt,isRawShaderMaterial:S.isRawShaderMaterial===!0,glslVersion:S.glslVersion,precision:f,batching:kt,batchingColor:kt&&B._colorsTexture!==null,instancing:Pt,instancingColor:Pt&&B.instanceColor!==null,instancingMorph:Pt&&B.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:lt===null?r.outputColorSpace:lt.isXRRenderTarget===!0?lt.texture.colorSpace:$n,alphaToCoverage:!!S.alphaToCoverage,map:pe,matcap:Yt,envMap:ve,envMapMode:ve&&J.mapping,envMapCubeUVHeight:G,aoMap:I,lightMap:Ke,bumpMap:Gt,normalMap:Vt,displacementMap:d&&wt,emissiveMap:he,normalMapObjectSpace:Vt&&S.normalMapType===Rh,normalMapTangentSpace:Vt&&S.normalMapType===dc,metalnessMap:Mt,roughnessMap:C,anisotropy:M,anisotropyMap:ct,clearcoat:O,clearcoatMap:mt,clearcoatNormalMap:qt,clearcoatRoughnessMap:et,dispersion:$,iridescence:j,iridescenceMap:gt,iridescenceThicknessMap:Tt,sheen:Y,sheenColorMap:Rt,sheenRoughnessMap:vt,specularMap:Wt,specularColorMap:Nt,specularIntensityMap:ce,transmission:yt,transmissionMap:D,thicknessMap:ot,gradientMap:V,opaque:S.transparent===!1&&S.blending===zn&&S.alphaToCoverage===!1,alphaMap:K,alphaTest:dt,alphaHash:ut,combine:S.combine,mapUv:pe&&v(S.map.channel),aoMapUv:I&&v(S.aoMap.channel),lightMapUv:Ke&&v(S.lightMap.channel),bumpMapUv:Gt&&v(S.bumpMap.channel),normalMapUv:Vt&&v(S.normalMap.channel),displacementMapUv:wt&&v(S.displacementMap.channel),emissiveMapUv:he&&v(S.emissiveMap.channel),metalnessMapUv:Mt&&v(S.metalnessMap.channel),roughnessMapUv:C&&v(S.roughnessMap.channel),anisotropyMapUv:ct&&v(S.anisotropyMap.channel),clearcoatMapUv:mt&&v(S.clearcoatMap.channel),clearcoatNormalMapUv:qt&&v(S.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:et&&v(S.clearcoatRoughnessMap.channel),iridescenceMapUv:gt&&v(S.iridescenceMap.channel),iridescenceThicknessMapUv:Tt&&v(S.iridescenceThicknessMap.channel),sheenColorMapUv:Rt&&v(S.sheenColorMap.channel),sheenRoughnessMapUv:vt&&v(S.sheenRoughnessMap.channel),specularMapUv:Wt&&v(S.specularMap.channel),specularColorMapUv:Nt&&v(S.specularColorMap.channel),specularIntensityMapUv:ce&&v(S.specularIntensityMap.channel),transmissionMapUv:D&&v(S.transmissionMap.channel),thicknessMapUv:ot&&v(S.thicknessMap.channel),alphaMapUv:K&&v(S.alphaMap.channel),vertexTangents:!!X.attributes.tangent&&(Vt||M),vertexColors:S.vertexColors,vertexAlphas:S.vertexColors===!0&&!!X.attributes.color&&X.attributes.color.itemSize===4,pointsUvs:B.isPoints===!0&&!!X.attributes.uv&&(pe||K),fog:!!H,useFog:S.fog===!0,fogExp2:!!H&&H.isFogExp2,flatShading:S.flatShading===!0,sizeAttenuation:S.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:At,skinning:B.isSkinnedMesh===!0,morphTargets:X.morphAttributes.position!==void 0,morphNormals:X.morphAttributes.normal!==void 0,morphColors:X.morphAttributes.color!==void 0,morphTargetsCount:St,morphTextureStride:Bt,numDirLights:x.directional.length,numPointLights:x.point.length,numSpotLights:x.spot.length,numSpotLightMaps:x.spotLightMap.length,numRectAreaLights:x.rectArea.length,numHemiLights:x.hemi.length,numDirLightShadows:x.directionalShadowMap.length,numPointLightShadows:x.pointShadowMap.length,numSpotLightShadows:x.spotShadowMap.length,numSpotLightShadowsWithMaps:x.numSpotLightShadowsWithMaps,numLightProbes:x.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:S.dithering,shadowMapEnabled:r.shadowMap.enabled&&L.length>0,shadowMapType:r.shadowMap.type,toneMapping:me,decodeVideoTexture:pe&&S.map.isVideoTexture===!0&&Kt.getTransfer(S.map.colorSpace)===ie,decodeVideoTextureEmissive:he&&S.emissiveMap.isVideoTexture===!0&&Kt.getTransfer(S.emissiveMap.colorSpace)===ie,premultipliedAlpha:S.premultipliedAlpha,doubleSided:S.side===be,flipSided:S.side===Ie,useDepthPacking:S.depthPacking>=0,depthPacking:S.depthPacking||0,index0AttributeName:S.index0AttributeName,extensionClipCullDistance:Dt&&S.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Dt&&S.extensions.multiDraw===!0||kt)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:S.customProgramCacheKey()};return De.vertexUv1s=l.has(1),De.vertexUv2s=l.has(2),De.vertexUv3s=l.has(3),l.clear(),De}function p(S){const x=[];if(S.shaderID?x.push(S.shaderID):(x.push(S.customVertexShaderID),x.push(S.customFragmentShaderID)),S.defines!==void 0)for(const L in S.defines)x.push(L),x.push(S.defines[L]);return S.isRawShaderMaterial===!1&&(_(x,S),E(x,S),x.push(r.outputColorSpace)),x.push(S.customProgramCacheKey),x.join()}function _(S,x){S.push(x.precision),S.push(x.outputColorSpace),S.push(x.envMapMode),S.push(x.envMapCubeUVHeight),S.push(x.mapUv),S.push(x.alphaMapUv),S.push(x.lightMapUv),S.push(x.aoMapUv),S.push(x.bumpMapUv),S.push(x.normalMapUv),S.push(x.displacementMapUv),S.push(x.emissiveMapUv),S.push(x.metalnessMapUv),S.push(x.roughnessMapUv),S.push(x.anisotropyMapUv),S.push(x.clearcoatMapUv),S.push(x.clearcoatNormalMapUv),S.push(x.clearcoatRoughnessMapUv),S.push(x.iridescenceMapUv),S.push(x.iridescenceThicknessMapUv),S.push(x.sheenColorMapUv),S.push(x.sheenRoughnessMapUv),S.push(x.specularMapUv),S.push(x.specularColorMapUv),S.push(x.specularIntensityMapUv),S.push(x.transmissionMapUv),S.push(x.thicknessMapUv),S.push(x.combine),S.push(x.fogExp2),S.push(x.sizeAttenuation),S.push(x.morphTargetsCount),S.push(x.morphAttributeCount),S.push(x.numDirLights),S.push(x.numPointLights),S.push(x.numSpotLights),S.push(x.numSpotLightMaps),S.push(x.numHemiLights),S.push(x.numRectAreaLights),S.push(x.numDirLightShadows),S.push(x.numPointLightShadows),S.push(x.numSpotLightShadows),S.push(x.numSpotLightShadowsWithMaps),S.push(x.numLightProbes),S.push(x.shadowMapType),S.push(x.toneMapping),S.push(x.numClippingPlanes),S.push(x.numClipIntersection),S.push(x.depthPacking)}function E(S,x){a.disableAll(),x.supportsVertexTextures&&a.enable(0),x.instancing&&a.enable(1),x.instancingColor&&a.enable(2),x.instancingMorph&&a.enable(3),x.matcap&&a.enable(4),x.envMap&&a.enable(5),x.normalMapObjectSpace&&a.enable(6),x.normalMapTangentSpace&&a.enable(7),x.clearcoat&&a.enable(8),x.iridescence&&a.enable(9),x.alphaTest&&a.enable(10),x.vertexColors&&a.enable(11),x.vertexAlphas&&a.enable(12),x.vertexUv1s&&a.enable(13),x.vertexUv2s&&a.enable(14),x.vertexUv3s&&a.enable(15),x.vertexTangents&&a.enable(16),x.anisotropy&&a.enable(17),x.alphaHash&&a.enable(18),x.batching&&a.enable(19),x.dispersion&&a.enable(20),x.batchingColor&&a.enable(21),S.push(a.mask),a.disableAll(),x.fog&&a.enable(0),x.useFog&&a.enable(1),x.flatShading&&a.enable(2),x.logarithmicDepthBuffer&&a.enable(3),x.reverseDepthBuffer&&a.enable(4),x.skinning&&a.enable(5),x.morphTargets&&a.enable(6),x.morphNormals&&a.enable(7),x.morphColors&&a.enable(8),x.premultipliedAlpha&&a.enable(9),x.shadowMapEnabled&&a.enable(10),x.doubleSided&&a.enable(11),x.flipSided&&a.enable(12),x.useDepthPacking&&a.enable(13),x.dithering&&a.enable(14),x.transmission&&a.enable(15),x.sheen&&a.enable(16),x.opaque&&a.enable(17),x.pointsUvs&&a.enable(18),x.decodeVideoTexture&&a.enable(19),x.decodeVideoTextureEmissive&&a.enable(20),x.alphaToCoverage&&a.enable(21),S.push(a.mask)}function y(S){const x=g[S.type];let L;if(x){const F=di[x];L=Es.clone(F.uniforms)}else L=S.uniforms;return L}function P(S,x){let L;for(let F=0,B=h.length;F<B;F++){const H=h[F];if(H.cacheKey===x){L=H,++L.usedTimes;break}}return L===void 0&&(L=new o0(r,x,S,s),h.push(L)),L}function b(S){if(--S.usedTimes===0){const x=h.indexOf(S);h[x]=h[h.length-1],h.pop(),S.destroy()}}function T(S){c.remove(S)}function R(){c.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:y,acquireProgram:P,releaseProgram:b,releaseShaderCache:T,programs:h,dispose:R}}function u0(){let r=new WeakMap;function t(o){return r.has(o)}function e(o){let a=r.get(o);return a===void 0&&(a={},r.set(o,a)),a}function i(o){r.delete(o)}function n(o,a,c){r.get(o)[a]=c}function s(){r=new WeakMap}return{has:t,get:e,remove:i,update:n,dispose:s}}function d0(r,t){return r.groupOrder!==t.groupOrder?r.groupOrder-t.groupOrder:r.renderOrder!==t.renderOrder?r.renderOrder-t.renderOrder:r.material.id!==t.material.id?r.material.id-t.material.id:r.z!==t.z?r.z-t.z:r.id-t.id}function Ol(r,t){return r.groupOrder!==t.groupOrder?r.groupOrder-t.groupOrder:r.renderOrder!==t.renderOrder?r.renderOrder-t.renderOrder:r.z!==t.z?t.z-r.z:r.id-t.id}function Fl(){const r=[];let t=0;const e=[],i=[],n=[];function s(){t=0,e.length=0,i.length=0,n.length=0}function o(u,d,f,g,v,m){let p=r[t];return p===void 0?(p={id:u.id,object:u,geometry:d,material:f,groupOrder:g,renderOrder:u.renderOrder,z:v,group:m},r[t]=p):(p.id=u.id,p.object=u,p.geometry=d,p.material=f,p.groupOrder=g,p.renderOrder=u.renderOrder,p.z=v,p.group=m),t++,p}function a(u,d,f,g,v,m){const p=o(u,d,f,g,v,m);f.transmission>0?i.push(p):f.transparent===!0?n.push(p):e.push(p)}function c(u,d,f,g,v,m){const p=o(u,d,f,g,v,m);f.transmission>0?i.unshift(p):f.transparent===!0?n.unshift(p):e.unshift(p)}function l(u,d){e.length>1&&e.sort(u||d0),i.length>1&&i.sort(d||Ol),n.length>1&&n.sort(d||Ol)}function h(){for(let u=t,d=r.length;u<d;u++){const f=r[u];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:e,transmissive:i,transparent:n,init:s,push:a,unshift:c,finish:h,sort:l}}function f0(){let r=new WeakMap;function t(i,n){const s=r.get(i);let o;return s===void 0?(o=new Fl,r.set(i,[o])):n>=s.length?(o=new Fl,s.push(o)):o=s[n],o}function e(){r=new WeakMap}return{get:t,dispose:e}}function p0(){const r={};return{get:function(t){if(r[t.id]!==void 0)return r[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new A,color:new Z};break;case"SpotLight":e={position:new A,direction:new A,color:new Z,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new A,color:new Z,distance:0,decay:0};break;case"HemisphereLight":e={direction:new A,skyColor:new Z,groundColor:new Z};break;case"RectAreaLight":e={color:new Z,position:new A,halfWidth:new A,halfHeight:new A};break}return r[t.id]=e,e}}}function m0(){const r={};return{get:function(t){if(r[t.id]!==void 0)return r[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new it};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new it};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new it,shadowCameraNear:1,shadowCameraFar:1e3};break}return r[t.id]=e,e}}}let g0=0;function v0(r,t){return(t.castShadow?2:0)-(r.castShadow?2:0)+(t.map?1:0)-(r.map?1:0)}function _0(r){const t=new p0,e=m0(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)i.probe.push(new A);const n=new A,s=new re,o=new re;function a(l){let h=0,u=0,d=0;for(let S=0;S<9;S++)i.probe[S].set(0,0,0);let f=0,g=0,v=0,m=0,p=0,_=0,E=0,y=0,P=0,b=0,T=0;l.sort(v0);for(let S=0,x=l.length;S<x;S++){const L=l[S],F=L.color,B=L.intensity,H=L.distance,X=L.shadow&&L.shadow.map?L.shadow.map.texture:null;if(L.isAmbientLight)h+=F.r*B,u+=F.g*B,d+=F.b*B;else if(L.isLightProbe){for(let W=0;W<9;W++)i.probe[W].addScaledVector(L.sh.coefficients[W],B);T++}else if(L.isDirectionalLight){const W=t.get(L);if(W.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){const J=L.shadow,G=e.get(L);G.shadowIntensity=J.intensity,G.shadowBias=J.bias,G.shadowNormalBias=J.normalBias,G.shadowRadius=J.radius,G.shadowMapSize=J.mapSize,i.directionalShadow[f]=G,i.directionalShadowMap[f]=X,i.directionalShadowMatrix[f]=L.shadow.matrix,_++}i.directional[f]=W,f++}else if(L.isSpotLight){const W=t.get(L);W.position.setFromMatrixPosition(L.matrixWorld),W.color.copy(F).multiplyScalar(B),W.distance=H,W.coneCos=Math.cos(L.angle),W.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),W.decay=L.decay,i.spot[v]=W;const J=L.shadow;if(L.map&&(i.spotLightMap[P]=L.map,P++,J.updateMatrices(L),L.castShadow&&b++),i.spotLightMatrix[v]=J.matrix,L.castShadow){const G=e.get(L);G.shadowIntensity=J.intensity,G.shadowBias=J.bias,G.shadowNormalBias=J.normalBias,G.shadowRadius=J.radius,G.shadowMapSize=J.mapSize,i.spotShadow[v]=G,i.spotShadowMap[v]=X,y++}v++}else if(L.isRectAreaLight){const W=t.get(L);W.color.copy(F).multiplyScalar(B),W.halfWidth.set(L.width*.5,0,0),W.halfHeight.set(0,L.height*.5,0),i.rectArea[m]=W,m++}else if(L.isPointLight){const W=t.get(L);if(W.color.copy(L.color).multiplyScalar(L.intensity),W.distance=L.distance,W.decay=L.decay,L.castShadow){const J=L.shadow,G=e.get(L);G.shadowIntensity=J.intensity,G.shadowBias=J.bias,G.shadowNormalBias=J.normalBias,G.shadowRadius=J.radius,G.shadowMapSize=J.mapSize,G.shadowCameraNear=J.camera.near,G.shadowCameraFar=J.camera.far,i.pointShadow[g]=G,i.pointShadowMap[g]=X,i.pointShadowMatrix[g]=L.shadow.matrix,E++}i.point[g]=W,g++}else if(L.isHemisphereLight){const W=t.get(L);W.skyColor.copy(L.color).multiplyScalar(B),W.groundColor.copy(L.groundColor).multiplyScalar(B),i.hemi[p]=W,p++}}m>0&&(r.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=st.LTC_FLOAT_1,i.rectAreaLTC2=st.LTC_FLOAT_2):(i.rectAreaLTC1=st.LTC_HALF_1,i.rectAreaLTC2=st.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=u,i.ambient[2]=d;const R=i.hash;(R.directionalLength!==f||R.pointLength!==g||R.spotLength!==v||R.rectAreaLength!==m||R.hemiLength!==p||R.numDirectionalShadows!==_||R.numPointShadows!==E||R.numSpotShadows!==y||R.numSpotMaps!==P||R.numLightProbes!==T)&&(i.directional.length=f,i.spot.length=v,i.rectArea.length=m,i.point.length=g,i.hemi.length=p,i.directionalShadow.length=_,i.directionalShadowMap.length=_,i.pointShadow.length=E,i.pointShadowMap.length=E,i.spotShadow.length=y,i.spotShadowMap.length=y,i.directionalShadowMatrix.length=_,i.pointShadowMatrix.length=E,i.spotLightMatrix.length=y+P-b,i.spotLightMap.length=P,i.numSpotLightShadowsWithMaps=b,i.numLightProbes=T,R.directionalLength=f,R.pointLength=g,R.spotLength=v,R.rectAreaLength=m,R.hemiLength=p,R.numDirectionalShadows=_,R.numPointShadows=E,R.numSpotShadows=y,R.numSpotMaps=P,R.numLightProbes=T,i.version=g0++)}function c(l,h){let u=0,d=0,f=0,g=0,v=0;const m=h.matrixWorldInverse;for(let p=0,_=l.length;p<_;p++){const E=l[p];if(E.isDirectionalLight){const y=i.directional[u];y.direction.setFromMatrixPosition(E.matrixWorld),n.setFromMatrixPosition(E.target.matrixWorld),y.direction.sub(n),y.direction.transformDirection(m),u++}else if(E.isSpotLight){const y=i.spot[f];y.position.setFromMatrixPosition(E.matrixWorld),y.position.applyMatrix4(m),y.direction.setFromMatrixPosition(E.matrixWorld),n.setFromMatrixPosition(E.target.matrixWorld),y.direction.sub(n),y.direction.transformDirection(m),f++}else if(E.isRectAreaLight){const y=i.rectArea[g];y.position.setFromMatrixPosition(E.matrixWorld),y.position.applyMatrix4(m),o.identity(),s.copy(E.matrixWorld),s.premultiply(m),o.extractRotation(s),y.halfWidth.set(E.width*.5,0,0),y.halfHeight.set(0,E.height*.5,0),y.halfWidth.applyMatrix4(o),y.halfHeight.applyMatrix4(o),g++}else if(E.isPointLight){const y=i.point[d];y.position.setFromMatrixPosition(E.matrixWorld),y.position.applyMatrix4(m),d++}else if(E.isHemisphereLight){const y=i.hemi[v];y.direction.setFromMatrixPosition(E.matrixWorld),y.direction.transformDirection(m),v++}}}return{setup:a,setupView:c,state:i}}function zl(r){const t=new _0(r),e=[],i=[];function n(h){l.camera=h,e.length=0,i.length=0}function s(h){e.push(h)}function o(h){i.push(h)}function a(){t.setup(e)}function c(h){t.setupView(e,h)}const l={lightsArray:e,shadowsArray:i,camera:null,lights:t,transmissionRenderTarget:{}};return{init:n,state:l,setupLights:a,setupLightsView:c,pushLight:s,pushShadow:o}}function x0(r){let t=new WeakMap;function e(n,s=0){const o=t.get(n);let a;return o===void 0?(a=new zl(r),t.set(n,[a])):s>=o.length?(a=new zl(r),o.push(a)):a=o[s],a}function i(){t=new WeakMap}return{get:e,dispose:i}}const y0=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,M0=`uniform sampler2D shadow_pass;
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
}`;function S0(r,t,e){let i=new ga;const n=new it,s=new it,o=new oe,a=new Xu({depthPacking:Ah}),c=new Yu,l={},h=e.maxTextureSize,u={[Ii]:Ie,[Ie]:Ii,[be]:be},d=new ye({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new it},radius:{value:4}},vertexShader:y0,fragmentShader:M0}),f=d.clone();f.defines.HORIZONTAL_PASS=1;const g=new Re;g.setAttribute("position",new xe(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const v=new Q(g,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=$l;let p=this.type;this.render=function(b,T,R){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||b.length===0)return;const S=r.getRenderTarget(),x=r.getActiveCubeFace(),L=r.getActiveMipmapLevel(),F=r.state;F.setBlending(Ti),F.buffers.color.setClear(1,1,1,1),F.buffers.depth.setTest(!0),F.setScissorTest(!1);const B=p!==wi&&this.type===wi,H=p===wi&&this.type!==wi;for(let X=0,W=b.length;X<W;X++){const J=b[X],G=J.shadow;if(G===void 0){console.warn("THREE.WebGLShadowMap:",J,"has no shadow.");continue}if(G.autoUpdate===!1&&G.needsUpdate===!1)continue;n.copy(G.mapSize);const rt=G.getFrameExtents();if(n.multiply(rt),s.copy(G.mapSize),(n.x>h||n.y>h)&&(n.x>h&&(s.x=Math.floor(h/rt.x),n.x=s.x*rt.x,G.mapSize.x=s.x),n.y>h&&(s.y=Math.floor(h/rt.y),n.y=s.y*rt.y,G.mapSize.y=s.y)),G.map===null||B===!0||H===!0){const St=this.type!==wi?{minFilter:$e,magFilter:$e}:{};G.map!==null&&G.map.dispose(),G.map=new ui(n.x,n.y,St),G.map.texture.name=J.name+".shadowMap",G.camera.updateProjectionMatrix()}r.setRenderTarget(G.map),r.clear();const pt=G.getViewportCount();for(let St=0;St<pt;St++){const Bt=G.getViewport(St);o.set(s.x*Bt.x,s.y*Bt.y,s.x*Bt.z,s.y*Bt.w),F.viewport(o),G.updateMatrices(J,St),i=G.getFrustum(),y(T,R,G.camera,J,this.type)}G.isPointLightShadow!==!0&&this.type===wi&&_(G,R),G.needsUpdate=!1}p=this.type,m.needsUpdate=!1,r.setRenderTarget(S,x,L)};function _(b,T){const R=t.update(v);d.defines.VSM_SAMPLES!==b.blurSamples&&(d.defines.VSM_SAMPLES=b.blurSamples,f.defines.VSM_SAMPLES=b.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),b.mapPass===null&&(b.mapPass=new ui(n.x,n.y)),d.uniforms.shadow_pass.value=b.map.texture,d.uniforms.resolution.value=b.mapSize,d.uniforms.radius.value=b.radius,r.setRenderTarget(b.mapPass),r.clear(),r.renderBufferDirect(T,null,R,d,v,null),f.uniforms.shadow_pass.value=b.mapPass.texture,f.uniforms.resolution.value=b.mapSize,f.uniforms.radius.value=b.radius,r.setRenderTarget(b.map),r.clear(),r.renderBufferDirect(T,null,R,f,v,null)}function E(b,T,R,S){let x=null;const L=R.isPointLight===!0?b.customDistanceMaterial:b.customDepthMaterial;if(L!==void 0)x=L;else if(x=R.isPointLight===!0?c:a,r.localClippingEnabled&&T.clipShadows===!0&&Array.isArray(T.clippingPlanes)&&T.clippingPlanes.length!==0||T.displacementMap&&T.displacementScale!==0||T.alphaMap&&T.alphaTest>0||T.map&&T.alphaTest>0){const F=x.uuid,B=T.uuid;let H=l[F];H===void 0&&(H={},l[F]=H);let X=H[B];X===void 0&&(X=x.clone(),H[B]=X,T.addEventListener("dispose",P)),x=X}if(x.visible=T.visible,x.wireframe=T.wireframe,S===wi?x.side=T.shadowSide!==null?T.shadowSide:T.side:x.side=T.shadowSide!==null?T.shadowSide:u[T.side],x.alphaMap=T.alphaMap,x.alphaTest=T.alphaTest,x.map=T.map,x.clipShadows=T.clipShadows,x.clippingPlanes=T.clippingPlanes,x.clipIntersection=T.clipIntersection,x.displacementMap=T.displacementMap,x.displacementScale=T.displacementScale,x.displacementBias=T.displacementBias,x.wireframeLinewidth=T.wireframeLinewidth,x.linewidth=T.linewidth,R.isPointLight===!0&&x.isMeshDistanceMaterial===!0){const F=r.properties.get(x);F.light=R}return x}function y(b,T,R,S,x){if(b.visible===!1)return;if(b.layers.test(T.layers)&&(b.isMesh||b.isLine||b.isPoints)&&(b.castShadow||b.receiveShadow&&x===wi)&&(!b.frustumCulled||i.intersectsObject(b))){b.modelViewMatrix.multiplyMatrices(R.matrixWorldInverse,b.matrixWorld);const B=t.update(b),H=b.material;if(Array.isArray(H)){const X=B.groups;for(let W=0,J=X.length;W<J;W++){const G=X[W],rt=H[G.materialIndex];if(rt&&rt.visible){const pt=E(b,rt,S,x);b.onBeforeShadow(r,b,T,R,B,pt,G),r.renderBufferDirect(R,null,B,pt,b,G),b.onAfterShadow(r,b,T,R,B,pt,G)}}}else if(H.visible){const X=E(b,H,S,x);b.onBeforeShadow(r,b,T,R,B,X,null),r.renderBufferDirect(R,null,B,X,b,null),b.onAfterShadow(r,b,T,R,B,X,null)}}const F=b.children;for(let B=0,H=F.length;B<H;B++)y(F[B],T,R,S,x)}function P(b){b.target.removeEventListener("dispose",P);for(const R in l){const S=l[R],x=b.target.uuid;x in S&&(S[x].dispose(),delete S[x])}}}const w0={[vo]:_o,[xo]:So,[yo]:wo,[Vn]:Mo,[_o]:vo,[So]:xo,[wo]:yo,[Mo]:Vn};function E0(r,t){function e(){let D=!1;const ot=new oe;let V=null;const K=new oe(0,0,0,0);return{setMask:function(dt){V!==dt&&!D&&(r.colorMask(dt,dt,dt,dt),V=dt)},setLocked:function(dt){D=dt},setClear:function(dt,ut,Dt,me,De){De===!0&&(dt*=me,ut*=me,Dt*=me),ot.set(dt,ut,Dt,me),K.equals(ot)===!1&&(r.clearColor(dt,ut,Dt,me),K.copy(ot))},reset:function(){D=!1,V=null,K.set(-1,0,0,0)}}}function i(){let D=!1,ot=!1,V=null,K=null,dt=null;return{setReversed:function(ut){if(ot!==ut){const Dt=t.get("EXT_clip_control");ot?Dt.clipControlEXT(Dt.LOWER_LEFT_EXT,Dt.ZERO_TO_ONE_EXT):Dt.clipControlEXT(Dt.LOWER_LEFT_EXT,Dt.NEGATIVE_ONE_TO_ONE_EXT);const me=dt;dt=null,this.setClear(me)}ot=ut},getReversed:function(){return ot},setTest:function(ut){ut?lt(r.DEPTH_TEST):At(r.DEPTH_TEST)},setMask:function(ut){V!==ut&&!D&&(r.depthMask(ut),V=ut)},setFunc:function(ut){if(ot&&(ut=w0[ut]),K!==ut){switch(ut){case vo:r.depthFunc(r.NEVER);break;case _o:r.depthFunc(r.ALWAYS);break;case xo:r.depthFunc(r.LESS);break;case Vn:r.depthFunc(r.LEQUAL);break;case yo:r.depthFunc(r.EQUAL);break;case Mo:r.depthFunc(r.GEQUAL);break;case So:r.depthFunc(r.GREATER);break;case wo:r.depthFunc(r.NOTEQUAL);break;default:r.depthFunc(r.LEQUAL)}K=ut}},setLocked:function(ut){D=ut},setClear:function(ut){dt!==ut&&(ot&&(ut=1-ut),r.clearDepth(ut),dt=ut)},reset:function(){D=!1,V=null,K=null,dt=null,ot=!1}}}function n(){let D=!1,ot=null,V=null,K=null,dt=null,ut=null,Dt=null,me=null,De=null;return{setTest:function(ee){D||(ee?lt(r.STENCIL_TEST):At(r.STENCIL_TEST))},setMask:function(ee){ot!==ee&&!D&&(r.stencilMask(ee),ot=ee)},setFunc:function(ee,ni,vi){(V!==ee||K!==ni||dt!==vi)&&(r.stencilFunc(ee,ni,vi),V=ee,K=ni,dt=vi)},setOp:function(ee,ni,vi){(ut!==ee||Dt!==ni||me!==vi)&&(r.stencilOp(ee,ni,vi),ut=ee,Dt=ni,me=vi)},setLocked:function(ee){D=ee},setClear:function(ee){De!==ee&&(r.clearStencil(ee),De=ee)},reset:function(){D=!1,ot=null,V=null,K=null,dt=null,ut=null,Dt=null,me=null,De=null}}}const s=new e,o=new i,a=new n,c=new WeakMap,l=new WeakMap;let h={},u={},d=new WeakMap,f=[],g=null,v=!1,m=null,p=null,_=null,E=null,y=null,P=null,b=null,T=new Z(0,0,0),R=0,S=!1,x=null,L=null,F=null,B=null,H=null;const X=r.getParameter(r.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let W=!1,J=0;const G=r.getParameter(r.VERSION);G.indexOf("WebGL")!==-1?(J=parseFloat(/^WebGL (\d)/.exec(G)[1]),W=J>=1):G.indexOf("OpenGL ES")!==-1&&(J=parseFloat(/^OpenGL ES (\d)/.exec(G)[1]),W=J>=2);let rt=null,pt={};const St=r.getParameter(r.SCISSOR_BOX),Bt=r.getParameter(r.VIEWPORT),ae=new oe().fromArray(St),q=new oe().fromArray(Bt);function nt(D,ot,V,K){const dt=new Uint8Array(4),ut=r.createTexture();r.bindTexture(D,ut),r.texParameteri(D,r.TEXTURE_MIN_FILTER,r.NEAREST),r.texParameteri(D,r.TEXTURE_MAG_FILTER,r.NEAREST);for(let Dt=0;Dt<V;Dt++)D===r.TEXTURE_3D||D===r.TEXTURE_2D_ARRAY?r.texImage3D(ot,0,r.RGBA,1,1,K,0,r.RGBA,r.UNSIGNED_BYTE,dt):r.texImage2D(ot+Dt,0,r.RGBA,1,1,0,r.RGBA,r.UNSIGNED_BYTE,dt);return ut}const xt={};xt[r.TEXTURE_2D]=nt(r.TEXTURE_2D,r.TEXTURE_2D,1),xt[r.TEXTURE_CUBE_MAP]=nt(r.TEXTURE_CUBE_MAP,r.TEXTURE_CUBE_MAP_POSITIVE_X,6),xt[r.TEXTURE_2D_ARRAY]=nt(r.TEXTURE_2D_ARRAY,r.TEXTURE_2D_ARRAY,1,1),xt[r.TEXTURE_3D]=nt(r.TEXTURE_3D,r.TEXTURE_3D,1,1),s.setClear(0,0,0,1),o.setClear(1),a.setClear(0),lt(r.DEPTH_TEST),o.setFunc(Vn),Gt(!1),Vt(Da),lt(r.CULL_FACE),I(Ti);function lt(D){h[D]!==!0&&(r.enable(D),h[D]=!0)}function At(D){h[D]!==!1&&(r.disable(D),h[D]=!1)}function Pt(D,ot){return u[D]!==ot?(r.bindFramebuffer(D,ot),u[D]=ot,D===r.DRAW_FRAMEBUFFER&&(u[r.FRAMEBUFFER]=ot),D===r.FRAMEBUFFER&&(u[r.DRAW_FRAMEBUFFER]=ot),!0):!1}function kt(D,ot){let V=f,K=!1;if(D){V=d.get(ot),V===void 0&&(V=[],d.set(ot,V));const dt=D.textures;if(V.length!==dt.length||V[0]!==r.COLOR_ATTACHMENT0){for(let ut=0,Dt=dt.length;ut<Dt;ut++)V[ut]=r.COLOR_ATTACHMENT0+ut;V.length=dt.length,K=!0}}else V[0]!==r.BACK&&(V[0]=r.BACK,K=!0);K&&r.drawBuffers(V)}function pe(D){return g!==D?(r.useProgram(D),g=D,!0):!1}const Yt={[rn]:r.FUNC_ADD,[rh]:r.FUNC_SUBTRACT,[oh]:r.FUNC_REVERSE_SUBTRACT};Yt[ah]=r.MIN,Yt[lh]=r.MAX;const ve={[ch]:r.ZERO,[hh]:r.ONE,[uh]:r.SRC_COLOR,[mo]:r.SRC_ALPHA,[vh]:r.SRC_ALPHA_SATURATE,[mh]:r.DST_COLOR,[fh]:r.DST_ALPHA,[dh]:r.ONE_MINUS_SRC_COLOR,[go]:r.ONE_MINUS_SRC_ALPHA,[gh]:r.ONE_MINUS_DST_COLOR,[ph]:r.ONE_MINUS_DST_ALPHA,[_h]:r.CONSTANT_COLOR,[xh]:r.ONE_MINUS_CONSTANT_COLOR,[yh]:r.CONSTANT_ALPHA,[Mh]:r.ONE_MINUS_CONSTANT_ALPHA};function I(D,ot,V,K,dt,ut,Dt,me,De,ee){if(D===Ti){v===!0&&(At(r.BLEND),v=!1);return}if(v===!1&&(lt(r.BLEND),v=!0),D!==sh){if(D!==m||ee!==S){if((p!==rn||y!==rn)&&(r.blendEquation(r.FUNC_ADD),p=rn,y=rn),ee)switch(D){case zn:r.blendFuncSeparate(r.ONE,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case we:r.blendFunc(r.ONE,r.ONE);break;case Ua:r.blendFuncSeparate(r.ZERO,r.ONE_MINUS_SRC_COLOR,r.ZERO,r.ONE);break;case Na:r.blendFuncSeparate(r.ZERO,r.SRC_COLOR,r.ZERO,r.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",D);break}else switch(D){case zn:r.blendFuncSeparate(r.SRC_ALPHA,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case we:r.blendFunc(r.SRC_ALPHA,r.ONE);break;case Ua:r.blendFuncSeparate(r.ZERO,r.ONE_MINUS_SRC_COLOR,r.ZERO,r.ONE);break;case Na:r.blendFunc(r.ZERO,r.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",D);break}_=null,E=null,P=null,b=null,T.set(0,0,0),R=0,m=D,S=ee}return}dt=dt||ot,ut=ut||V,Dt=Dt||K,(ot!==p||dt!==y)&&(r.blendEquationSeparate(Yt[ot],Yt[dt]),p=ot,y=dt),(V!==_||K!==E||ut!==P||Dt!==b)&&(r.blendFuncSeparate(ve[V],ve[K],ve[ut],ve[Dt]),_=V,E=K,P=ut,b=Dt),(me.equals(T)===!1||De!==R)&&(r.blendColor(me.r,me.g,me.b,De),T.copy(me),R=De),m=D,S=!1}function Ke(D,ot){D.side===be?At(r.CULL_FACE):lt(r.CULL_FACE);let V=D.side===Ie;ot&&(V=!V),Gt(V),D.blending===zn&&D.transparent===!1?I(Ti):I(D.blending,D.blendEquation,D.blendSrc,D.blendDst,D.blendEquationAlpha,D.blendSrcAlpha,D.blendDstAlpha,D.blendColor,D.blendAlpha,D.premultipliedAlpha),o.setFunc(D.depthFunc),o.setTest(D.depthTest),o.setMask(D.depthWrite),s.setMask(D.colorWrite);const K=D.stencilWrite;a.setTest(K),K&&(a.setMask(D.stencilWriteMask),a.setFunc(D.stencilFunc,D.stencilRef,D.stencilFuncMask),a.setOp(D.stencilFail,D.stencilZFail,D.stencilZPass)),he(D.polygonOffset,D.polygonOffsetFactor,D.polygonOffsetUnits),D.alphaToCoverage===!0?lt(r.SAMPLE_ALPHA_TO_COVERAGE):At(r.SAMPLE_ALPHA_TO_COVERAGE)}function Gt(D){x!==D&&(D?r.frontFace(r.CW):r.frontFace(r.CCW),x=D)}function Vt(D){D!==ih?(lt(r.CULL_FACE),D!==L&&(D===Da?r.cullFace(r.BACK):D===nh?r.cullFace(r.FRONT):r.cullFace(r.FRONT_AND_BACK))):At(r.CULL_FACE),L=D}function wt(D){D!==F&&(W&&r.lineWidth(D),F=D)}function he(D,ot,V){D?(lt(r.POLYGON_OFFSET_FILL),(B!==ot||H!==V)&&(r.polygonOffset(ot,V),B=ot,H=V)):At(r.POLYGON_OFFSET_FILL)}function Mt(D){D?lt(r.SCISSOR_TEST):At(r.SCISSOR_TEST)}function C(D){D===void 0&&(D=r.TEXTURE0+X-1),rt!==D&&(r.activeTexture(D),rt=D)}function M(D,ot,V){V===void 0&&(rt===null?V=r.TEXTURE0+X-1:V=rt);let K=pt[V];K===void 0&&(K={type:void 0,texture:void 0},pt[V]=K),(K.type!==D||K.texture!==ot)&&(rt!==V&&(r.activeTexture(V),rt=V),r.bindTexture(D,ot||xt[D]),K.type=D,K.texture=ot)}function O(){const D=pt[rt];D!==void 0&&D.type!==void 0&&(r.bindTexture(D.type,null),D.type=void 0,D.texture=void 0)}function $(){try{r.compressedTexImage2D.apply(r,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function j(){try{r.compressedTexImage3D.apply(r,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Y(){try{r.texSubImage2D.apply(r,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function yt(){try{r.texSubImage3D.apply(r,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function ct(){try{r.compressedTexSubImage2D.apply(r,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function mt(){try{r.compressedTexSubImage3D.apply(r,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function qt(){try{r.texStorage2D.apply(r,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function et(){try{r.texStorage3D.apply(r,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function gt(){try{r.texImage2D.apply(r,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Tt(){try{r.texImage3D.apply(r,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Rt(D){ae.equals(D)===!1&&(r.scissor(D.x,D.y,D.z,D.w),ae.copy(D))}function vt(D){q.equals(D)===!1&&(r.viewport(D.x,D.y,D.z,D.w),q.copy(D))}function Wt(D,ot){let V=l.get(ot);V===void 0&&(V=new WeakMap,l.set(ot,V));let K=V.get(D);K===void 0&&(K=r.getUniformBlockIndex(ot,D.name),V.set(D,K))}function Nt(D,ot){const K=l.get(ot).get(D);c.get(ot)!==K&&(r.uniformBlockBinding(ot,K,D.__bindingPointIndex),c.set(ot,K))}function ce(){r.disable(r.BLEND),r.disable(r.CULL_FACE),r.disable(r.DEPTH_TEST),r.disable(r.POLYGON_OFFSET_FILL),r.disable(r.SCISSOR_TEST),r.disable(r.STENCIL_TEST),r.disable(r.SAMPLE_ALPHA_TO_COVERAGE),r.blendEquation(r.FUNC_ADD),r.blendFunc(r.ONE,r.ZERO),r.blendFuncSeparate(r.ONE,r.ZERO,r.ONE,r.ZERO),r.blendColor(0,0,0,0),r.colorMask(!0,!0,!0,!0),r.clearColor(0,0,0,0),r.depthMask(!0),r.depthFunc(r.LESS),o.setReversed(!1),r.clearDepth(1),r.stencilMask(4294967295),r.stencilFunc(r.ALWAYS,0,4294967295),r.stencilOp(r.KEEP,r.KEEP,r.KEEP),r.clearStencil(0),r.cullFace(r.BACK),r.frontFace(r.CCW),r.polygonOffset(0,0),r.activeTexture(r.TEXTURE0),r.bindFramebuffer(r.FRAMEBUFFER,null),r.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),r.bindFramebuffer(r.READ_FRAMEBUFFER,null),r.useProgram(null),r.lineWidth(1),r.scissor(0,0,r.canvas.width,r.canvas.height),r.viewport(0,0,r.canvas.width,r.canvas.height),h={},rt=null,pt={},u={},d=new WeakMap,f=[],g=null,v=!1,m=null,p=null,_=null,E=null,y=null,P=null,b=null,T=new Z(0,0,0),R=0,S=!1,x=null,L=null,F=null,B=null,H=null,ae.set(0,0,r.canvas.width,r.canvas.height),q.set(0,0,r.canvas.width,r.canvas.height),s.reset(),o.reset(),a.reset()}return{buffers:{color:s,depth:o,stencil:a},enable:lt,disable:At,bindFramebuffer:Pt,drawBuffers:kt,useProgram:pe,setBlending:I,setMaterial:Ke,setFlipSided:Gt,setCullFace:Vt,setLineWidth:wt,setPolygonOffset:he,setScissorTest:Mt,activeTexture:C,bindTexture:M,unbindTexture:O,compressedTexImage2D:$,compressedTexImage3D:j,texImage2D:gt,texImage3D:Tt,updateUBOMapping:Wt,uniformBlockBinding:Nt,texStorage2D:qt,texStorage3D:et,texSubImage2D:Y,texSubImage3D:yt,compressedTexSubImage2D:ct,compressedTexSubImage3D:mt,scissor:Rt,viewport:vt,reset:ce}}function b0(r,t,e,i,n,s,o){const a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new it,h=new WeakMap;let u;const d=new WeakMap;let f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(C,M){return f?new OffscreenCanvas(C,M):gr("canvas")}function v(C,M,O){let $=1;const j=Mt(C);if((j.width>O||j.height>O)&&($=O/Math.max(j.width,j.height)),$<1)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap||typeof VideoFrame<"u"&&C instanceof VideoFrame){const Y=Math.floor($*j.width),yt=Math.floor($*j.height);u===void 0&&(u=g(Y,yt));const ct=M?g(Y,yt):u;return ct.width=Y,ct.height=yt,ct.getContext("2d").drawImage(C,0,0,Y,yt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+j.width+"x"+j.height+") to ("+Y+"x"+yt+")."),ct}else return"data"in C&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+j.width+"x"+j.height+")."),C;return C}function m(C){return C.generateMipmaps}function p(C){r.generateMipmap(C)}function _(C){return C.isWebGLCubeRenderTarget?r.TEXTURE_CUBE_MAP:C.isWebGL3DRenderTarget?r.TEXTURE_3D:C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture?r.TEXTURE_2D_ARRAY:r.TEXTURE_2D}function E(C,M,O,$,j=!1){if(C!==null){if(r[C]!==void 0)return r[C];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let Y=M;if(M===r.RED&&(O===r.FLOAT&&(Y=r.R32F),O===r.HALF_FLOAT&&(Y=r.R16F),O===r.UNSIGNED_BYTE&&(Y=r.R8)),M===r.RED_INTEGER&&(O===r.UNSIGNED_BYTE&&(Y=r.R8UI),O===r.UNSIGNED_SHORT&&(Y=r.R16UI),O===r.UNSIGNED_INT&&(Y=r.R32UI),O===r.BYTE&&(Y=r.R8I),O===r.SHORT&&(Y=r.R16I),O===r.INT&&(Y=r.R32I)),M===r.RG&&(O===r.FLOAT&&(Y=r.RG32F),O===r.HALF_FLOAT&&(Y=r.RG16F),O===r.UNSIGNED_BYTE&&(Y=r.RG8)),M===r.RG_INTEGER&&(O===r.UNSIGNED_BYTE&&(Y=r.RG8UI),O===r.UNSIGNED_SHORT&&(Y=r.RG16UI),O===r.UNSIGNED_INT&&(Y=r.RG32UI),O===r.BYTE&&(Y=r.RG8I),O===r.SHORT&&(Y=r.RG16I),O===r.INT&&(Y=r.RG32I)),M===r.RGB_INTEGER&&(O===r.UNSIGNED_BYTE&&(Y=r.RGB8UI),O===r.UNSIGNED_SHORT&&(Y=r.RGB16UI),O===r.UNSIGNED_INT&&(Y=r.RGB32UI),O===r.BYTE&&(Y=r.RGB8I),O===r.SHORT&&(Y=r.RGB16I),O===r.INT&&(Y=r.RGB32I)),M===r.RGBA_INTEGER&&(O===r.UNSIGNED_BYTE&&(Y=r.RGBA8UI),O===r.UNSIGNED_SHORT&&(Y=r.RGBA16UI),O===r.UNSIGNED_INT&&(Y=r.RGBA32UI),O===r.BYTE&&(Y=r.RGBA8I),O===r.SHORT&&(Y=r.RGBA16I),O===r.INT&&(Y=r.RGBA32I)),M===r.RGB&&O===r.UNSIGNED_INT_5_9_9_9_REV&&(Y=r.RGB9_E5),M===r.RGBA){const yt=j?pr:Kt.getTransfer($);O===r.FLOAT&&(Y=r.RGBA32F),O===r.HALF_FLOAT&&(Y=r.RGBA16F),O===r.UNSIGNED_BYTE&&(Y=yt===ie?r.SRGB8_ALPHA8:r.RGBA8),O===r.UNSIGNED_SHORT_4_4_4_4&&(Y=r.RGBA4),O===r.UNSIGNED_SHORT_5_5_5_1&&(Y=r.RGB5_A1)}return(Y===r.R16F||Y===r.R32F||Y===r.RG16F||Y===r.RG32F||Y===r.RGBA16F||Y===r.RGBA32F)&&t.get("EXT_color_buffer_float"),Y}function y(C,M){let O;return C?M===null||M===hn||M===Yn?O=r.DEPTH24_STENCIL8:M===fi?O=r.DEPTH32F_STENCIL8:M===ws&&(O=r.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):M===null||M===hn||M===Yn?O=r.DEPTH_COMPONENT24:M===fi?O=r.DEPTH_COMPONENT32F:M===ws&&(O=r.DEPTH_COMPONENT16),O}function P(C,M){return m(C)===!0||C.isFramebufferTexture&&C.minFilter!==$e&&C.minFilter!==hi?Math.log2(Math.max(M.width,M.height))+1:C.mipmaps!==void 0&&C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?M.mipmaps.length:1}function b(C){const M=C.target;M.removeEventListener("dispose",b),R(M),M.isVideoTexture&&h.delete(M)}function T(C){const M=C.target;M.removeEventListener("dispose",T),x(M)}function R(C){const M=i.get(C);if(M.__webglInit===void 0)return;const O=C.source,$=d.get(O);if($){const j=$[M.__cacheKey];j.usedTimes--,j.usedTimes===0&&S(C),Object.keys($).length===0&&d.delete(O)}i.remove(C)}function S(C){const M=i.get(C);r.deleteTexture(M.__webglTexture);const O=C.source,$=d.get(O);delete $[M.__cacheKey],o.memory.textures--}function x(C){const M=i.get(C);if(C.depthTexture&&(C.depthTexture.dispose(),i.remove(C.depthTexture)),C.isWebGLCubeRenderTarget)for(let $=0;$<6;$++){if(Array.isArray(M.__webglFramebuffer[$]))for(let j=0;j<M.__webglFramebuffer[$].length;j++)r.deleteFramebuffer(M.__webglFramebuffer[$][j]);else r.deleteFramebuffer(M.__webglFramebuffer[$]);M.__webglDepthbuffer&&r.deleteRenderbuffer(M.__webglDepthbuffer[$])}else{if(Array.isArray(M.__webglFramebuffer))for(let $=0;$<M.__webglFramebuffer.length;$++)r.deleteFramebuffer(M.__webglFramebuffer[$]);else r.deleteFramebuffer(M.__webglFramebuffer);if(M.__webglDepthbuffer&&r.deleteRenderbuffer(M.__webglDepthbuffer),M.__webglMultisampledFramebuffer&&r.deleteFramebuffer(M.__webglMultisampledFramebuffer),M.__webglColorRenderbuffer)for(let $=0;$<M.__webglColorRenderbuffer.length;$++)M.__webglColorRenderbuffer[$]&&r.deleteRenderbuffer(M.__webglColorRenderbuffer[$]);M.__webglDepthRenderbuffer&&r.deleteRenderbuffer(M.__webglDepthRenderbuffer)}const O=C.textures;for(let $=0,j=O.length;$<j;$++){const Y=i.get(O[$]);Y.__webglTexture&&(r.deleteTexture(Y.__webglTexture),o.memory.textures--),i.remove(O[$])}i.remove(C)}let L=0;function F(){L=0}function B(){const C=L;return C>=n.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+C+" texture units while this GPU supports only "+n.maxTextures),L+=1,C}function H(C){const M=[];return M.push(C.wrapS),M.push(C.wrapT),M.push(C.wrapR||0),M.push(C.magFilter),M.push(C.minFilter),M.push(C.anisotropy),M.push(C.internalFormat),M.push(C.format),M.push(C.type),M.push(C.generateMipmaps),M.push(C.premultiplyAlpha),M.push(C.flipY),M.push(C.unpackAlignment),M.push(C.colorSpace),M.join()}function X(C,M){const O=i.get(C);if(C.isVideoTexture&&wt(C),C.isRenderTargetTexture===!1&&C.version>0&&O.__version!==C.version){const $=C.image;if($===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if($.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{q(O,C,M);return}}e.bindTexture(r.TEXTURE_2D,O.__webglTexture,r.TEXTURE0+M)}function W(C,M){const O=i.get(C);if(C.version>0&&O.__version!==C.version){q(O,C,M);return}e.bindTexture(r.TEXTURE_2D_ARRAY,O.__webglTexture,r.TEXTURE0+M)}function J(C,M){const O=i.get(C);if(C.version>0&&O.__version!==C.version){q(O,C,M);return}e.bindTexture(r.TEXTURE_3D,O.__webglTexture,r.TEXTURE0+M)}function G(C,M){const O=i.get(C);if(C.version>0&&O.__version!==C.version){nt(O,C,M);return}e.bindTexture(r.TEXTURE_CUBE_MAP,O.__webglTexture,r.TEXTURE0+M)}const rt={[Ss]:r.REPEAT,[an]:r.CLAMP_TO_EDGE,[To]:r.MIRRORED_REPEAT},pt={[$e]:r.NEAREST,[bh]:r.NEAREST_MIPMAP_NEAREST,[Ls]:r.NEAREST_MIPMAP_LINEAR,[hi]:r.LINEAR,[Tr]:r.LINEAR_MIPMAP_NEAREST,[Gi]:r.LINEAR_MIPMAP_LINEAR},St={[Ch]:r.NEVER,[Nh]:r.ALWAYS,[Ph]:r.LESS,[fc]:r.LEQUAL,[Lh]:r.EQUAL,[Uh]:r.GEQUAL,[Ih]:r.GREATER,[Dh]:r.NOTEQUAL};function Bt(C,M){if(M.type===fi&&t.has("OES_texture_float_linear")===!1&&(M.magFilter===hi||M.magFilter===Tr||M.magFilter===Ls||M.magFilter===Gi||M.minFilter===hi||M.minFilter===Tr||M.minFilter===Ls||M.minFilter===Gi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),r.texParameteri(C,r.TEXTURE_WRAP_S,rt[M.wrapS]),r.texParameteri(C,r.TEXTURE_WRAP_T,rt[M.wrapT]),(C===r.TEXTURE_3D||C===r.TEXTURE_2D_ARRAY)&&r.texParameteri(C,r.TEXTURE_WRAP_R,rt[M.wrapR]),r.texParameteri(C,r.TEXTURE_MAG_FILTER,pt[M.magFilter]),r.texParameteri(C,r.TEXTURE_MIN_FILTER,pt[M.minFilter]),M.compareFunction&&(r.texParameteri(C,r.TEXTURE_COMPARE_MODE,r.COMPARE_REF_TO_TEXTURE),r.texParameteri(C,r.TEXTURE_COMPARE_FUNC,St[M.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(M.magFilter===$e||M.minFilter!==Ls&&M.minFilter!==Gi||M.type===fi&&t.has("OES_texture_float_linear")===!1)return;if(M.anisotropy>1||i.get(M).__currentAnisotropy){const O=t.get("EXT_texture_filter_anisotropic");r.texParameterf(C,O.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(M.anisotropy,n.getMaxAnisotropy())),i.get(M).__currentAnisotropy=M.anisotropy}}}function ae(C,M){let O=!1;C.__webglInit===void 0&&(C.__webglInit=!0,M.addEventListener("dispose",b));const $=M.source;let j=d.get($);j===void 0&&(j={},d.set($,j));const Y=H(M);if(Y!==C.__cacheKey){j[Y]===void 0&&(j[Y]={texture:r.createTexture(),usedTimes:0},o.memory.textures++,O=!0),j[Y].usedTimes++;const yt=j[C.__cacheKey];yt!==void 0&&(j[C.__cacheKey].usedTimes--,yt.usedTimes===0&&S(M)),C.__cacheKey=Y,C.__webglTexture=j[Y].texture}return O}function q(C,M,O){let $=r.TEXTURE_2D;(M.isDataArrayTexture||M.isCompressedArrayTexture)&&($=r.TEXTURE_2D_ARRAY),M.isData3DTexture&&($=r.TEXTURE_3D);const j=ae(C,M),Y=M.source;e.bindTexture($,C.__webglTexture,r.TEXTURE0+O);const yt=i.get(Y);if(Y.version!==yt.__version||j===!0){e.activeTexture(r.TEXTURE0+O);const ct=Kt.getPrimaries(Kt.workingColorSpace),mt=M.colorSpace===ti?null:Kt.getPrimaries(M.colorSpace),qt=M.colorSpace===ti||ct===mt?r.NONE:r.BROWSER_DEFAULT_WEBGL;r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,M.flipY),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),r.pixelStorei(r.UNPACK_ALIGNMENT,M.unpackAlignment),r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,qt);let et=v(M.image,!1,n.maxTextureSize);et=he(M,et);const gt=s.convert(M.format,M.colorSpace),Tt=s.convert(M.type);let Rt=E(M.internalFormat,gt,Tt,M.colorSpace,M.isVideoTexture);Bt($,M);let vt;const Wt=M.mipmaps,Nt=M.isVideoTexture!==!0,ce=yt.__version===void 0||j===!0,D=Y.dataReady,ot=P(M,et);if(M.isDepthTexture)Rt=y(M.format===qn,M.type),ce&&(Nt?e.texStorage2D(r.TEXTURE_2D,1,Rt,et.width,et.height):e.texImage2D(r.TEXTURE_2D,0,Rt,et.width,et.height,0,gt,Tt,null));else if(M.isDataTexture)if(Wt.length>0){Nt&&ce&&e.texStorage2D(r.TEXTURE_2D,ot,Rt,Wt[0].width,Wt[0].height);for(let V=0,K=Wt.length;V<K;V++)vt=Wt[V],Nt?D&&e.texSubImage2D(r.TEXTURE_2D,V,0,0,vt.width,vt.height,gt,Tt,vt.data):e.texImage2D(r.TEXTURE_2D,V,Rt,vt.width,vt.height,0,gt,Tt,vt.data);M.generateMipmaps=!1}else Nt?(ce&&e.texStorage2D(r.TEXTURE_2D,ot,Rt,et.width,et.height),D&&e.texSubImage2D(r.TEXTURE_2D,0,0,0,et.width,et.height,gt,Tt,et.data)):e.texImage2D(r.TEXTURE_2D,0,Rt,et.width,et.height,0,gt,Tt,et.data);else if(M.isCompressedTexture)if(M.isCompressedArrayTexture){Nt&&ce&&e.texStorage3D(r.TEXTURE_2D_ARRAY,ot,Rt,Wt[0].width,Wt[0].height,et.depth);for(let V=0,K=Wt.length;V<K;V++)if(vt=Wt[V],M.format!==ii)if(gt!==null)if(Nt){if(D)if(M.layerUpdates.size>0){const dt=ml(vt.width,vt.height,M.format,M.type);for(const ut of M.layerUpdates){const Dt=vt.data.subarray(ut*dt/vt.data.BYTES_PER_ELEMENT,(ut+1)*dt/vt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,V,0,0,ut,vt.width,vt.height,1,gt,Dt)}M.clearLayerUpdates()}else e.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,V,0,0,0,vt.width,vt.height,et.depth,gt,vt.data)}else e.compressedTexImage3D(r.TEXTURE_2D_ARRAY,V,Rt,vt.width,vt.height,et.depth,0,vt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Nt?D&&e.texSubImage3D(r.TEXTURE_2D_ARRAY,V,0,0,0,vt.width,vt.height,et.depth,gt,Tt,vt.data):e.texImage3D(r.TEXTURE_2D_ARRAY,V,Rt,vt.width,vt.height,et.depth,0,gt,Tt,vt.data)}else{Nt&&ce&&e.texStorage2D(r.TEXTURE_2D,ot,Rt,Wt[0].width,Wt[0].height);for(let V=0,K=Wt.length;V<K;V++)vt=Wt[V],M.format!==ii?gt!==null?Nt?D&&e.compressedTexSubImage2D(r.TEXTURE_2D,V,0,0,vt.width,vt.height,gt,vt.data):e.compressedTexImage2D(r.TEXTURE_2D,V,Rt,vt.width,vt.height,0,vt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Nt?D&&e.texSubImage2D(r.TEXTURE_2D,V,0,0,vt.width,vt.height,gt,Tt,vt.data):e.texImage2D(r.TEXTURE_2D,V,Rt,vt.width,vt.height,0,gt,Tt,vt.data)}else if(M.isDataArrayTexture)if(Nt){if(ce&&e.texStorage3D(r.TEXTURE_2D_ARRAY,ot,Rt,et.width,et.height,et.depth),D)if(M.layerUpdates.size>0){const V=ml(et.width,et.height,M.format,M.type);for(const K of M.layerUpdates){const dt=et.data.subarray(K*V/et.data.BYTES_PER_ELEMENT,(K+1)*V/et.data.BYTES_PER_ELEMENT);e.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,K,et.width,et.height,1,gt,Tt,dt)}M.clearLayerUpdates()}else e.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,0,et.width,et.height,et.depth,gt,Tt,et.data)}else e.texImage3D(r.TEXTURE_2D_ARRAY,0,Rt,et.width,et.height,et.depth,0,gt,Tt,et.data);else if(M.isData3DTexture)Nt?(ce&&e.texStorage3D(r.TEXTURE_3D,ot,Rt,et.width,et.height,et.depth),D&&e.texSubImage3D(r.TEXTURE_3D,0,0,0,0,et.width,et.height,et.depth,gt,Tt,et.data)):e.texImage3D(r.TEXTURE_3D,0,Rt,et.width,et.height,et.depth,0,gt,Tt,et.data);else if(M.isFramebufferTexture){if(ce)if(Nt)e.texStorage2D(r.TEXTURE_2D,ot,Rt,et.width,et.height);else{let V=et.width,K=et.height;for(let dt=0;dt<ot;dt++)e.texImage2D(r.TEXTURE_2D,dt,Rt,V,K,0,gt,Tt,null),V>>=1,K>>=1}}else if(Wt.length>0){if(Nt&&ce){const V=Mt(Wt[0]);e.texStorage2D(r.TEXTURE_2D,ot,Rt,V.width,V.height)}for(let V=0,K=Wt.length;V<K;V++)vt=Wt[V],Nt?D&&e.texSubImage2D(r.TEXTURE_2D,V,0,0,gt,Tt,vt):e.texImage2D(r.TEXTURE_2D,V,Rt,gt,Tt,vt);M.generateMipmaps=!1}else if(Nt){if(ce){const V=Mt(et);e.texStorage2D(r.TEXTURE_2D,ot,Rt,V.width,V.height)}D&&e.texSubImage2D(r.TEXTURE_2D,0,0,0,gt,Tt,et)}else e.texImage2D(r.TEXTURE_2D,0,Rt,gt,Tt,et);m(M)&&p($),yt.__version=Y.version,M.onUpdate&&M.onUpdate(M)}C.__version=M.version}function nt(C,M,O){if(M.image.length!==6)return;const $=ae(C,M),j=M.source;e.bindTexture(r.TEXTURE_CUBE_MAP,C.__webglTexture,r.TEXTURE0+O);const Y=i.get(j);if(j.version!==Y.__version||$===!0){e.activeTexture(r.TEXTURE0+O);const yt=Kt.getPrimaries(Kt.workingColorSpace),ct=M.colorSpace===ti?null:Kt.getPrimaries(M.colorSpace),mt=M.colorSpace===ti||yt===ct?r.NONE:r.BROWSER_DEFAULT_WEBGL;r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,M.flipY),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),r.pixelStorei(r.UNPACK_ALIGNMENT,M.unpackAlignment),r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,mt);const qt=M.isCompressedTexture||M.image[0].isCompressedTexture,et=M.image[0]&&M.image[0].isDataTexture,gt=[];for(let K=0;K<6;K++)!qt&&!et?gt[K]=v(M.image[K],!0,n.maxCubemapSize):gt[K]=et?M.image[K].image:M.image[K],gt[K]=he(M,gt[K]);const Tt=gt[0],Rt=s.convert(M.format,M.colorSpace),vt=s.convert(M.type),Wt=E(M.internalFormat,Rt,vt,M.colorSpace),Nt=M.isVideoTexture!==!0,ce=Y.__version===void 0||$===!0,D=j.dataReady;let ot=P(M,Tt);Bt(r.TEXTURE_CUBE_MAP,M);let V;if(qt){Nt&&ce&&e.texStorage2D(r.TEXTURE_CUBE_MAP,ot,Wt,Tt.width,Tt.height);for(let K=0;K<6;K++){V=gt[K].mipmaps;for(let dt=0;dt<V.length;dt++){const ut=V[dt];M.format!==ii?Rt!==null?Nt?D&&e.compressedTexSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+K,dt,0,0,ut.width,ut.height,Rt,ut.data):e.compressedTexImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+K,dt,Wt,ut.width,ut.height,0,ut.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Nt?D&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+K,dt,0,0,ut.width,ut.height,Rt,vt,ut.data):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+K,dt,Wt,ut.width,ut.height,0,Rt,vt,ut.data)}}}else{if(V=M.mipmaps,Nt&&ce){V.length>0&&ot++;const K=Mt(gt[0]);e.texStorage2D(r.TEXTURE_CUBE_MAP,ot,Wt,K.width,K.height)}for(let K=0;K<6;K++)if(et){Nt?D&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+K,0,0,0,gt[K].width,gt[K].height,Rt,vt,gt[K].data):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+K,0,Wt,gt[K].width,gt[K].height,0,Rt,vt,gt[K].data);for(let dt=0;dt<V.length;dt++){const Dt=V[dt].image[K].image;Nt?D&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+K,dt+1,0,0,Dt.width,Dt.height,Rt,vt,Dt.data):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+K,dt+1,Wt,Dt.width,Dt.height,0,Rt,vt,Dt.data)}}else{Nt?D&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+K,0,0,0,Rt,vt,gt[K]):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+K,0,Wt,Rt,vt,gt[K]);for(let dt=0;dt<V.length;dt++){const ut=V[dt];Nt?D&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+K,dt+1,0,0,Rt,vt,ut.image[K]):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+K,dt+1,Wt,Rt,vt,ut.image[K])}}}m(M)&&p(r.TEXTURE_CUBE_MAP),Y.__version=j.version,M.onUpdate&&M.onUpdate(M)}C.__version=M.version}function xt(C,M,O,$,j,Y){const yt=s.convert(O.format,O.colorSpace),ct=s.convert(O.type),mt=E(O.internalFormat,yt,ct,O.colorSpace),qt=i.get(M),et=i.get(O);if(et.__renderTarget=M,!qt.__hasExternalTextures){const gt=Math.max(1,M.width>>Y),Tt=Math.max(1,M.height>>Y);j===r.TEXTURE_3D||j===r.TEXTURE_2D_ARRAY?e.texImage3D(j,Y,mt,gt,Tt,M.depth,0,yt,ct,null):e.texImage2D(j,Y,mt,gt,Tt,0,yt,ct,null)}e.bindFramebuffer(r.FRAMEBUFFER,C),Vt(M)?a.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,$,j,et.__webglTexture,0,Gt(M)):(j===r.TEXTURE_2D||j>=r.TEXTURE_CUBE_MAP_POSITIVE_X&&j<=r.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&r.framebufferTexture2D(r.FRAMEBUFFER,$,j,et.__webglTexture,Y),e.bindFramebuffer(r.FRAMEBUFFER,null)}function lt(C,M,O){if(r.bindRenderbuffer(r.RENDERBUFFER,C),M.depthBuffer){const $=M.depthTexture,j=$&&$.isDepthTexture?$.type:null,Y=y(M.stencilBuffer,j),yt=M.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,ct=Gt(M);Vt(M)?a.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,ct,Y,M.width,M.height):O?r.renderbufferStorageMultisample(r.RENDERBUFFER,ct,Y,M.width,M.height):r.renderbufferStorage(r.RENDERBUFFER,Y,M.width,M.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,yt,r.RENDERBUFFER,C)}else{const $=M.textures;for(let j=0;j<$.length;j++){const Y=$[j],yt=s.convert(Y.format,Y.colorSpace),ct=s.convert(Y.type),mt=E(Y.internalFormat,yt,ct,Y.colorSpace),qt=Gt(M);O&&Vt(M)===!1?r.renderbufferStorageMultisample(r.RENDERBUFFER,qt,mt,M.width,M.height):Vt(M)?a.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,qt,mt,M.width,M.height):r.renderbufferStorage(r.RENDERBUFFER,mt,M.width,M.height)}}r.bindRenderbuffer(r.RENDERBUFFER,null)}function At(C,M){if(M&&M.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(r.FRAMEBUFFER,C),!(M.depthTexture&&M.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const $=i.get(M.depthTexture);$.__renderTarget=M,(!$.__webglTexture||M.depthTexture.image.width!==M.width||M.depthTexture.image.height!==M.height)&&(M.depthTexture.image.width=M.width,M.depthTexture.image.height=M.height,M.depthTexture.needsUpdate=!0),X(M.depthTexture,0);const j=$.__webglTexture,Y=Gt(M);if(M.depthTexture.format===Bn)Vt(M)?a.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,r.DEPTH_ATTACHMENT,r.TEXTURE_2D,j,0,Y):r.framebufferTexture2D(r.FRAMEBUFFER,r.DEPTH_ATTACHMENT,r.TEXTURE_2D,j,0);else if(M.depthTexture.format===qn)Vt(M)?a.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,r.DEPTH_STENCIL_ATTACHMENT,r.TEXTURE_2D,j,0,Y):r.framebufferTexture2D(r.FRAMEBUFFER,r.DEPTH_STENCIL_ATTACHMENT,r.TEXTURE_2D,j,0);else throw new Error("Unknown depthTexture format")}function Pt(C){const M=i.get(C),O=C.isWebGLCubeRenderTarget===!0;if(M.__boundDepthTexture!==C.depthTexture){const $=C.depthTexture;if(M.__depthDisposeCallback&&M.__depthDisposeCallback(),$){const j=()=>{delete M.__boundDepthTexture,delete M.__depthDisposeCallback,$.removeEventListener("dispose",j)};$.addEventListener("dispose",j),M.__depthDisposeCallback=j}M.__boundDepthTexture=$}if(C.depthTexture&&!M.__autoAllocateDepthBuffer){if(O)throw new Error("target.depthTexture not supported in Cube render targets");At(M.__webglFramebuffer,C)}else if(O){M.__webglDepthbuffer=[];for(let $=0;$<6;$++)if(e.bindFramebuffer(r.FRAMEBUFFER,M.__webglFramebuffer[$]),M.__webglDepthbuffer[$]===void 0)M.__webglDepthbuffer[$]=r.createRenderbuffer(),lt(M.__webglDepthbuffer[$],C,!1);else{const j=C.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,Y=M.__webglDepthbuffer[$];r.bindRenderbuffer(r.RENDERBUFFER,Y),r.framebufferRenderbuffer(r.FRAMEBUFFER,j,r.RENDERBUFFER,Y)}}else if(e.bindFramebuffer(r.FRAMEBUFFER,M.__webglFramebuffer),M.__webglDepthbuffer===void 0)M.__webglDepthbuffer=r.createRenderbuffer(),lt(M.__webglDepthbuffer,C,!1);else{const $=C.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,j=M.__webglDepthbuffer;r.bindRenderbuffer(r.RENDERBUFFER,j),r.framebufferRenderbuffer(r.FRAMEBUFFER,$,r.RENDERBUFFER,j)}e.bindFramebuffer(r.FRAMEBUFFER,null)}function kt(C,M,O){const $=i.get(C);M!==void 0&&xt($.__webglFramebuffer,C,C.texture,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,0),O!==void 0&&Pt(C)}function pe(C){const M=C.texture,O=i.get(C),$=i.get(M);C.addEventListener("dispose",T);const j=C.textures,Y=C.isWebGLCubeRenderTarget===!0,yt=j.length>1;if(yt||($.__webglTexture===void 0&&($.__webglTexture=r.createTexture()),$.__version=M.version,o.memory.textures++),Y){O.__webglFramebuffer=[];for(let ct=0;ct<6;ct++)if(M.mipmaps&&M.mipmaps.length>0){O.__webglFramebuffer[ct]=[];for(let mt=0;mt<M.mipmaps.length;mt++)O.__webglFramebuffer[ct][mt]=r.createFramebuffer()}else O.__webglFramebuffer[ct]=r.createFramebuffer()}else{if(M.mipmaps&&M.mipmaps.length>0){O.__webglFramebuffer=[];for(let ct=0;ct<M.mipmaps.length;ct++)O.__webglFramebuffer[ct]=r.createFramebuffer()}else O.__webglFramebuffer=r.createFramebuffer();if(yt)for(let ct=0,mt=j.length;ct<mt;ct++){const qt=i.get(j[ct]);qt.__webglTexture===void 0&&(qt.__webglTexture=r.createTexture(),o.memory.textures++)}if(C.samples>0&&Vt(C)===!1){O.__webglMultisampledFramebuffer=r.createFramebuffer(),O.__webglColorRenderbuffer=[],e.bindFramebuffer(r.FRAMEBUFFER,O.__webglMultisampledFramebuffer);for(let ct=0;ct<j.length;ct++){const mt=j[ct];O.__webglColorRenderbuffer[ct]=r.createRenderbuffer(),r.bindRenderbuffer(r.RENDERBUFFER,O.__webglColorRenderbuffer[ct]);const qt=s.convert(mt.format,mt.colorSpace),et=s.convert(mt.type),gt=E(mt.internalFormat,qt,et,mt.colorSpace,C.isXRRenderTarget===!0),Tt=Gt(C);r.renderbufferStorageMultisample(r.RENDERBUFFER,Tt,gt,C.width,C.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+ct,r.RENDERBUFFER,O.__webglColorRenderbuffer[ct])}r.bindRenderbuffer(r.RENDERBUFFER,null),C.depthBuffer&&(O.__webglDepthRenderbuffer=r.createRenderbuffer(),lt(O.__webglDepthRenderbuffer,C,!0)),e.bindFramebuffer(r.FRAMEBUFFER,null)}}if(Y){e.bindTexture(r.TEXTURE_CUBE_MAP,$.__webglTexture),Bt(r.TEXTURE_CUBE_MAP,M);for(let ct=0;ct<6;ct++)if(M.mipmaps&&M.mipmaps.length>0)for(let mt=0;mt<M.mipmaps.length;mt++)xt(O.__webglFramebuffer[ct][mt],C,M,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+ct,mt);else xt(O.__webglFramebuffer[ct],C,M,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+ct,0);m(M)&&p(r.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(yt){for(let ct=0,mt=j.length;ct<mt;ct++){const qt=j[ct],et=i.get(qt);e.bindTexture(r.TEXTURE_2D,et.__webglTexture),Bt(r.TEXTURE_2D,qt),xt(O.__webglFramebuffer,C,qt,r.COLOR_ATTACHMENT0+ct,r.TEXTURE_2D,0),m(qt)&&p(r.TEXTURE_2D)}e.unbindTexture()}else{let ct=r.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(ct=C.isWebGL3DRenderTarget?r.TEXTURE_3D:r.TEXTURE_2D_ARRAY),e.bindTexture(ct,$.__webglTexture),Bt(ct,M),M.mipmaps&&M.mipmaps.length>0)for(let mt=0;mt<M.mipmaps.length;mt++)xt(O.__webglFramebuffer[mt],C,M,r.COLOR_ATTACHMENT0,ct,mt);else xt(O.__webglFramebuffer,C,M,r.COLOR_ATTACHMENT0,ct,0);m(M)&&p(ct),e.unbindTexture()}C.depthBuffer&&Pt(C)}function Yt(C){const M=C.textures;for(let O=0,$=M.length;O<$;O++){const j=M[O];if(m(j)){const Y=_(C),yt=i.get(j).__webglTexture;e.bindTexture(Y,yt),p(Y),e.unbindTexture()}}}const ve=[],I=[];function Ke(C){if(C.samples>0){if(Vt(C)===!1){const M=C.textures,O=C.width,$=C.height;let j=r.COLOR_BUFFER_BIT;const Y=C.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,yt=i.get(C),ct=M.length>1;if(ct)for(let mt=0;mt<M.length;mt++)e.bindFramebuffer(r.FRAMEBUFFER,yt.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+mt,r.RENDERBUFFER,null),e.bindFramebuffer(r.FRAMEBUFFER,yt.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+mt,r.TEXTURE_2D,null,0);e.bindFramebuffer(r.READ_FRAMEBUFFER,yt.__webglMultisampledFramebuffer),e.bindFramebuffer(r.DRAW_FRAMEBUFFER,yt.__webglFramebuffer);for(let mt=0;mt<M.length;mt++){if(C.resolveDepthBuffer&&(C.depthBuffer&&(j|=r.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&(j|=r.STENCIL_BUFFER_BIT)),ct){r.framebufferRenderbuffer(r.READ_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.RENDERBUFFER,yt.__webglColorRenderbuffer[mt]);const qt=i.get(M[mt]).__webglTexture;r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,qt,0)}r.blitFramebuffer(0,0,O,$,0,0,O,$,j,r.NEAREST),c===!0&&(ve.length=0,I.length=0,ve.push(r.COLOR_ATTACHMENT0+mt),C.depthBuffer&&C.resolveDepthBuffer===!1&&(ve.push(Y),I.push(Y),r.invalidateFramebuffer(r.DRAW_FRAMEBUFFER,I)),r.invalidateFramebuffer(r.READ_FRAMEBUFFER,ve))}if(e.bindFramebuffer(r.READ_FRAMEBUFFER,null),e.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),ct)for(let mt=0;mt<M.length;mt++){e.bindFramebuffer(r.FRAMEBUFFER,yt.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+mt,r.RENDERBUFFER,yt.__webglColorRenderbuffer[mt]);const qt=i.get(M[mt]).__webglTexture;e.bindFramebuffer(r.FRAMEBUFFER,yt.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+mt,r.TEXTURE_2D,qt,0)}e.bindFramebuffer(r.DRAW_FRAMEBUFFER,yt.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.resolveDepthBuffer===!1&&c){const M=C.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT;r.invalidateFramebuffer(r.DRAW_FRAMEBUFFER,[M])}}}function Gt(C){return Math.min(n.maxSamples,C.samples)}function Vt(C){const M=i.get(C);return C.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&M.__useRenderToTexture!==!1}function wt(C){const M=o.render.frame;h.get(C)!==M&&(h.set(C,M),C.update())}function he(C,M){const O=C.colorSpace,$=C.format,j=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||O!==$n&&O!==ti&&(Kt.getTransfer(O)===ie?($!==ii||j!==Di)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",O)),M}function Mt(C){return typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement?(l.width=C.naturalWidth||C.width,l.height=C.naturalHeight||C.height):typeof VideoFrame<"u"&&C instanceof VideoFrame?(l.width=C.displayWidth,l.height=C.displayHeight):(l.width=C.width,l.height=C.height),l}this.allocateTextureUnit=B,this.resetTextureUnits=F,this.setTexture2D=X,this.setTexture2DArray=W,this.setTexture3D=J,this.setTextureCube=G,this.rebindTextures=kt,this.setupRenderTarget=pe,this.updateRenderTargetMipmap=Yt,this.updateMultisampleRenderTarget=Ke,this.setupDepthRenderbuffer=Pt,this.setupFrameBufferTexture=xt,this.useMultisampledRTT=Vt}function T0(r,t){function e(i,n=ti){let s;const o=Kt.getTransfer(n);if(i===Di)return r.UNSIGNED_BYTE;if(i===aa)return r.UNSIGNED_SHORT_4_4_4_4;if(i===la)return r.UNSIGNED_SHORT_5_5_5_1;if(i===rc)return r.UNSIGNED_INT_5_9_9_9_REV;if(i===nc)return r.BYTE;if(i===sc)return r.SHORT;if(i===ws)return r.UNSIGNED_SHORT;if(i===oa)return r.INT;if(i===hn)return r.UNSIGNED_INT;if(i===fi)return r.FLOAT;if(i===Ai)return r.HALF_FLOAT;if(i===oc)return r.ALPHA;if(i===ac)return r.RGB;if(i===ii)return r.RGBA;if(i===lc)return r.LUMINANCE;if(i===cc)return r.LUMINANCE_ALPHA;if(i===Bn)return r.DEPTH_COMPONENT;if(i===qn)return r.DEPTH_STENCIL;if(i===ca)return r.RED;if(i===ha)return r.RED_INTEGER;if(i===hc)return r.RG;if(i===ua)return r.RG_INTEGER;if(i===da)return r.RGBA_INTEGER;if(i===ar||i===lr||i===cr||i===hr)if(o===ie)if(s=t.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(i===ar)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===lr)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===cr)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===hr)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=t.get("WEBGL_compressed_texture_s3tc"),s!==null){if(i===ar)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===lr)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===cr)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===hr)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Ao||i===Ro||i===Co||i===Po)if(s=t.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(i===Ao)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Ro)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Co)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Po)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Lo||i===Io||i===Do)if(s=t.get("WEBGL_compressed_texture_etc"),s!==null){if(i===Lo||i===Io)return o===ie?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(i===Do)return o===ie?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===Uo||i===No||i===Oo||i===Fo||i===zo||i===Bo||i===ko||i===Ho||i===Go||i===Vo||i===Wo||i===Xo||i===Yo||i===qo)if(s=t.get("WEBGL_compressed_texture_astc"),s!==null){if(i===Uo)return o===ie?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===No)return o===ie?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Oo)return o===ie?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Fo)return o===ie?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===zo)return o===ie?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Bo)return o===ie?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===ko)return o===ie?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Ho)return o===ie?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Go)return o===ie?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Vo)return o===ie?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Wo)return o===ie?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Xo)return o===ie?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Yo)return o===ie?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===qo)return o===ie?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===ur||i===$o||i===Ko)if(s=t.get("EXT_texture_compression_bptc"),s!==null){if(i===ur)return o===ie?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===$o)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Ko)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===uc||i===Zo||i===Jo||i===jo)if(s=t.get("EXT_texture_compression_rgtc"),s!==null){if(i===ur)return s.COMPRESSED_RED_RGTC1_EXT;if(i===Zo)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Jo)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===jo)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Yn?r.UNSIGNED_INT_24_8:r[i]!==void 0?r[i]:null}return{convert:e}}const A0={type:"move"};class oo{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ge,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ge,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new A,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new A),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ge,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new A,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new A),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let n=null,s=null,o=null;const a=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){o=!0;for(const v of t.hand.values()){const m=e.getJointPose(v,i),p=this._getHandJoint(l,v);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}const h=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,g=.005;l.inputState.pinching&&d>f+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&d<=f-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(s=e.getPose(t.gripSpace,i),s!==null&&(c.matrix.fromArray(s.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,s.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(s.linearVelocity)):c.hasLinearVelocity=!1,s.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(s.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(n=e.getPose(t.targetRaySpace,i),n===null&&s!==null&&(n=s),n!==null&&(a.matrix.fromArray(n.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,n.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(n.linearVelocity)):a.hasLinearVelocity=!1,n.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(n.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(A0)))}return a!==null&&(a.visible=n!==null),c!==null&&(c.visible=s!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const i=new Ge;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}}const R0=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,C0=`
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

}`;class P0{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,i){if(this.texture===null){const n=new Oe,s=t.properties.get(n);s.__webglTexture=e.texture,(e.depthNear!==i.depthNear||e.depthFar!==i.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,i=new ye({vertexShader:R0,fragmentShader:C0,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Q(new un(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class L0 extends Qn{constructor(t,e){super();const i=this;let n=null,s=1,o=null,a="local-floor",c=1,l=null,h=null,u=null,d=null,f=null,g=null;const v=new P0,m=e.getContextAttributes();let p=null,_=null;const E=[],y=[],P=new it;let b=null;const T=new He;T.viewport=new oe;const R=new He;R.viewport=new oe;const S=[T,R],x=new Ju;let L=null,F=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(q){let nt=E[q];return nt===void 0&&(nt=new oo,E[q]=nt),nt.getTargetRaySpace()},this.getControllerGrip=function(q){let nt=E[q];return nt===void 0&&(nt=new oo,E[q]=nt),nt.getGripSpace()},this.getHand=function(q){let nt=E[q];return nt===void 0&&(nt=new oo,E[q]=nt),nt.getHandSpace()};function B(q){const nt=y.indexOf(q.inputSource);if(nt===-1)return;const xt=E[nt];xt!==void 0&&(xt.update(q.inputSource,q.frame,l||o),xt.dispatchEvent({type:q.type,data:q.inputSource}))}function H(){n.removeEventListener("select",B),n.removeEventListener("selectstart",B),n.removeEventListener("selectend",B),n.removeEventListener("squeeze",B),n.removeEventListener("squeezestart",B),n.removeEventListener("squeezeend",B),n.removeEventListener("end",H),n.removeEventListener("inputsourceschange",X);for(let q=0;q<E.length;q++){const nt=y[q];nt!==null&&(y[q]=null,E[q].disconnect(nt))}L=null,F=null,v.reset(),t.setRenderTarget(p),f=null,d=null,u=null,n=null,_=null,ae.stop(),i.isPresenting=!1,t.setPixelRatio(b),t.setSize(P.width,P.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(q){s=q,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(q){a=q,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(q){l=q},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u},this.getFrame=function(){return g},this.getSession=function(){return n},this.setSession=async function(q){if(n=q,n!==null){if(p=t.getRenderTarget(),n.addEventListener("select",B),n.addEventListener("selectstart",B),n.addEventListener("selectend",B),n.addEventListener("squeeze",B),n.addEventListener("squeezestart",B),n.addEventListener("squeezeend",B),n.addEventListener("end",H),n.addEventListener("inputsourceschange",X),m.xrCompatible!==!0&&await e.makeXRCompatible(),b=t.getPixelRatio(),t.getSize(P),n.enabledFeatures!==void 0&&n.enabledFeatures.includes("layers")){let xt=null,lt=null,At=null;m.depth&&(At=m.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,xt=m.stencil?qn:Bn,lt=m.stencil?Yn:hn);const Pt={colorFormat:e.RGBA8,depthFormat:At,scaleFactor:s};u=new XRWebGLBinding(n,e),d=u.createProjectionLayer(Pt),n.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),_=new ui(d.textureWidth,d.textureHeight,{format:ii,type:Di,depthTexture:new Ac(d.textureWidth,d.textureHeight,lt,void 0,void 0,void 0,void 0,void 0,void 0,xt),stencilBuffer:m.stencil,colorSpace:t.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1})}else{const xt={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:s};f=new XRWebGLLayer(n,e,xt),n.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),_=new ui(f.framebufferWidth,f.framebufferHeight,{format:ii,type:Di,colorSpace:t.outputColorSpace,stencilBuffer:m.stencil})}_.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await n.requestReferenceSpace(a),ae.setContext(n),ae.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(n!==null)return n.environmentBlendMode},this.getDepthTexture=function(){return v.getDepthTexture()};function X(q){for(let nt=0;nt<q.removed.length;nt++){const xt=q.removed[nt],lt=y.indexOf(xt);lt>=0&&(y[lt]=null,E[lt].disconnect(xt))}for(let nt=0;nt<q.added.length;nt++){const xt=q.added[nt];let lt=y.indexOf(xt);if(lt===-1){for(let Pt=0;Pt<E.length;Pt++)if(Pt>=y.length){y.push(xt),lt=Pt;break}else if(y[Pt]===null){y[Pt]=xt,lt=Pt;break}if(lt===-1)break}const At=E[lt];At&&At.connect(xt)}}const W=new A,J=new A;function G(q,nt,xt){W.setFromMatrixPosition(nt.matrixWorld),J.setFromMatrixPosition(xt.matrixWorld);const lt=W.distanceTo(J),At=nt.projectionMatrix.elements,Pt=xt.projectionMatrix.elements,kt=At[14]/(At[10]-1),pe=At[14]/(At[10]+1),Yt=(At[9]+1)/At[5],ve=(At[9]-1)/At[5],I=(At[8]-1)/At[0],Ke=(Pt[8]+1)/Pt[0],Gt=kt*I,Vt=kt*Ke,wt=lt/(-I+Ke),he=wt*-I;if(nt.matrixWorld.decompose(q.position,q.quaternion,q.scale),q.translateX(he),q.translateZ(wt),q.matrixWorld.compose(q.position,q.quaternion,q.scale),q.matrixWorldInverse.copy(q.matrixWorld).invert(),At[10]===-1)q.projectionMatrix.copy(nt.projectionMatrix),q.projectionMatrixInverse.copy(nt.projectionMatrixInverse);else{const Mt=kt+wt,C=pe+wt,M=Gt-he,O=Vt+(lt-he),$=Yt*pe/C*Mt,j=ve*pe/C*Mt;q.projectionMatrix.makePerspective(M,O,$,j,Mt,C),q.projectionMatrixInverse.copy(q.projectionMatrix).invert()}}function rt(q,nt){nt===null?q.matrixWorld.copy(q.matrix):q.matrixWorld.multiplyMatrices(nt.matrixWorld,q.matrix),q.matrixWorldInverse.copy(q.matrixWorld).invert()}this.updateCamera=function(q){if(n===null)return;let nt=q.near,xt=q.far;v.texture!==null&&(v.depthNear>0&&(nt=v.depthNear),v.depthFar>0&&(xt=v.depthFar)),x.near=R.near=T.near=nt,x.far=R.far=T.far=xt,(L!==x.near||F!==x.far)&&(n.updateRenderState({depthNear:x.near,depthFar:x.far}),L=x.near,F=x.far),T.layers.mask=q.layers.mask|2,R.layers.mask=q.layers.mask|4,x.layers.mask=T.layers.mask|R.layers.mask;const lt=q.parent,At=x.cameras;rt(x,lt);for(let Pt=0;Pt<At.length;Pt++)rt(At[Pt],lt);At.length===2?G(x,T,R):x.projectionMatrix.copy(T.projectionMatrix),pt(q,x,lt)};function pt(q,nt,xt){xt===null?q.matrix.copy(nt.matrixWorld):(q.matrix.copy(xt.matrixWorld),q.matrix.invert(),q.matrix.multiply(nt.matrixWorld)),q.matrix.decompose(q.position,q.quaternion,q.scale),q.updateMatrixWorld(!0),q.projectionMatrix.copy(nt.projectionMatrix),q.projectionMatrixInverse.copy(nt.projectionMatrixInverse),q.isPerspectiveCamera&&(q.fov=Kn*2*Math.atan(1/q.projectionMatrix.elements[5]),q.zoom=1)}this.getCamera=function(){return x},this.getFoveation=function(){if(!(d===null&&f===null))return c},this.setFoveation=function(q){c=q,d!==null&&(d.fixedFoveation=q),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=q)},this.hasDepthSensing=function(){return v.texture!==null},this.getDepthSensingMesh=function(){return v.getMesh(x)};let St=null;function Bt(q,nt){if(h=nt.getViewerPose(l||o),g=nt,h!==null){const xt=h.views;f!==null&&(t.setRenderTargetFramebuffer(_,f.framebuffer),t.setRenderTarget(_));let lt=!1;xt.length!==x.cameras.length&&(x.cameras.length=0,lt=!0);for(let Pt=0;Pt<xt.length;Pt++){const kt=xt[Pt];let pe=null;if(f!==null)pe=f.getViewport(kt);else{const ve=u.getViewSubImage(d,kt);pe=ve.viewport,Pt===0&&(t.setRenderTargetTextures(_,ve.colorTexture,d.ignoreDepthValues?void 0:ve.depthStencilTexture),t.setRenderTarget(_))}let Yt=S[Pt];Yt===void 0&&(Yt=new He,Yt.layers.enable(Pt),Yt.viewport=new oe,S[Pt]=Yt),Yt.matrix.fromArray(kt.transform.matrix),Yt.matrix.decompose(Yt.position,Yt.quaternion,Yt.scale),Yt.projectionMatrix.fromArray(kt.projectionMatrix),Yt.projectionMatrixInverse.copy(Yt.projectionMatrix).invert(),Yt.viewport.set(pe.x,pe.y,pe.width,pe.height),Pt===0&&(x.matrix.copy(Yt.matrix),x.matrix.decompose(x.position,x.quaternion,x.scale)),lt===!0&&x.cameras.push(Yt)}const At=n.enabledFeatures;if(At&&At.includes("depth-sensing")){const Pt=u.getDepthInformation(xt[0]);Pt&&Pt.isValid&&Pt.texture&&v.init(t,Pt,n.renderState)}}for(let xt=0;xt<E.length;xt++){const lt=y[xt],At=E[xt];lt!==null&&At!==void 0&&At.update(lt,nt,l||o)}St&&St(q,nt),nt.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:nt}),g=null}const ae=new Uc;ae.setAnimationLoop(Bt),this.setAnimationLoop=function(q){St=q},this.dispose=function(){}}}const Qi=new mi,I0=new re;function D0(r,t){function e(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function i(m,p){p.color.getRGB(m.fogColor.value,Sc(r)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function n(m,p,_,E,y){p.isMeshBasicMaterial||p.isMeshLambertMaterial?s(m,p):p.isMeshToonMaterial?(s(m,p),u(m,p)):p.isMeshPhongMaterial?(s(m,p),h(m,p)):p.isMeshStandardMaterial?(s(m,p),d(m,p),p.isMeshPhysicalMaterial&&f(m,p,y)):p.isMeshMatcapMaterial?(s(m,p),g(m,p)):p.isMeshDepthMaterial?s(m,p):p.isMeshDistanceMaterial?(s(m,p),v(m,p)):p.isMeshNormalMaterial?s(m,p):p.isLineBasicMaterial?(o(m,p),p.isLineDashedMaterial&&a(m,p)):p.isPointsMaterial?c(m,p,_,E):p.isSpriteMaterial?l(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function s(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,e(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===Ie&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,e(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===Ie&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,e(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,e(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);const _=t.get(p),E=_.envMap,y=_.envMapRotation;E&&(m.envMap.value=E,Qi.copy(y),Qi.x*=-1,Qi.y*=-1,Qi.z*=-1,E.isCubeTexture&&E.isRenderTargetTexture===!1&&(Qi.y*=-1,Qi.z*=-1),m.envMapRotation.value.setFromMatrix4(I0.makeRotationFromEuler(Qi)),m.flipEnvMap.value=E.isCubeTexture&&E.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,m.aoMapTransform))}function o(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform))}function a(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function c(m,p,_,E){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*_,m.scale.value=E*.5,p.map&&(m.map.value=p.map,e(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function l(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function u(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function d(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function f(m,p,_){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Ie&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=_.texture,m.transmissionSamplerSize.value.set(_.width,_.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function v(m,p){const _=t.get(p).light;m.referencePosition.value.setFromMatrixPosition(_.matrixWorld),m.nearDistance.value=_.shadow.camera.near,m.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:n}}function U0(r,t,e,i){let n={},s={},o=[];const a=r.getParameter(r.MAX_UNIFORM_BUFFER_BINDINGS);function c(_,E){const y=E.program;i.uniformBlockBinding(_,y)}function l(_,E){let y=n[_.id];y===void 0&&(g(_),y=h(_),n[_.id]=y,_.addEventListener("dispose",m));const P=E.program;i.updateUBOMapping(_,P);const b=t.render.frame;s[_.id]!==b&&(d(_),s[_.id]=b)}function h(_){const E=u();_.__bindingPointIndex=E;const y=r.createBuffer(),P=_.__size,b=_.usage;return r.bindBuffer(r.UNIFORM_BUFFER,y),r.bufferData(r.UNIFORM_BUFFER,P,b),r.bindBuffer(r.UNIFORM_BUFFER,null),r.bindBufferBase(r.UNIFORM_BUFFER,E,y),y}function u(){for(let _=0;_<a;_++)if(o.indexOf(_)===-1)return o.push(_),_;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(_){const E=n[_.id],y=_.uniforms,P=_.__cache;r.bindBuffer(r.UNIFORM_BUFFER,E);for(let b=0,T=y.length;b<T;b++){const R=Array.isArray(y[b])?y[b]:[y[b]];for(let S=0,x=R.length;S<x;S++){const L=R[S];if(f(L,b,S,P)===!0){const F=L.__offset,B=Array.isArray(L.value)?L.value:[L.value];let H=0;for(let X=0;X<B.length;X++){const W=B[X],J=v(W);typeof W=="number"||typeof W=="boolean"?(L.__data[0]=W,r.bufferSubData(r.UNIFORM_BUFFER,F+H,L.__data)):W.isMatrix3?(L.__data[0]=W.elements[0],L.__data[1]=W.elements[1],L.__data[2]=W.elements[2],L.__data[3]=0,L.__data[4]=W.elements[3],L.__data[5]=W.elements[4],L.__data[6]=W.elements[5],L.__data[7]=0,L.__data[8]=W.elements[6],L.__data[9]=W.elements[7],L.__data[10]=W.elements[8],L.__data[11]=0):(W.toArray(L.__data,H),H+=J.storage/Float32Array.BYTES_PER_ELEMENT)}r.bufferSubData(r.UNIFORM_BUFFER,F,L.__data)}}}r.bindBuffer(r.UNIFORM_BUFFER,null)}function f(_,E,y,P){const b=_.value,T=E+"_"+y;if(P[T]===void 0)return typeof b=="number"||typeof b=="boolean"?P[T]=b:P[T]=b.clone(),!0;{const R=P[T];if(typeof b=="number"||typeof b=="boolean"){if(R!==b)return P[T]=b,!0}else if(R.equals(b)===!1)return R.copy(b),!0}return!1}function g(_){const E=_.uniforms;let y=0;const P=16;for(let T=0,R=E.length;T<R;T++){const S=Array.isArray(E[T])?E[T]:[E[T]];for(let x=0,L=S.length;x<L;x++){const F=S[x],B=Array.isArray(F.value)?F.value:[F.value];for(let H=0,X=B.length;H<X;H++){const W=B[H],J=v(W),G=y%P,rt=G%J.boundary,pt=G+rt;y+=rt,pt!==0&&P-pt<J.storage&&(y+=P-pt),F.__data=new Float32Array(J.storage/Float32Array.BYTES_PER_ELEMENT),F.__offset=y,y+=J.storage}}}const b=y%P;return b>0&&(y+=P-b),_.__size=y,_.__cache={},this}function v(_){const E={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(E.boundary=4,E.storage=4):_.isVector2?(E.boundary=8,E.storage=8):_.isVector3||_.isColor?(E.boundary=16,E.storage=12):_.isVector4?(E.boundary=16,E.storage=16):_.isMatrix3?(E.boundary=48,E.storage=48):_.isMatrix4?(E.boundary=64,E.storage=64):_.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",_),E}function m(_){const E=_.target;E.removeEventListener("dispose",m);const y=o.indexOf(E.__bindingPointIndex);o.splice(y,1),r.deleteBuffer(n[E.id]),delete n[E.id],delete s[E.id]}function p(){for(const _ in n)r.deleteBuffer(n[_]);o=[],n={},s={}}return{bind:c,update:l,dispose:p}}class N0{constructor(t={}){const{canvas:e=jh(),context:i=null,depth:n=!0,stencil:s=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:d=!1}=t;this.isWebGLRenderer=!0;let f;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=i.getContextAttributes().alpha}else f=o;const g=new Uint32Array(4),v=new Int32Array(4);let m=null,p=null;const _=[],E=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=_e,this.toneMapping=Xi,this.toneMappingExposure=1;const y=this;let P=!1,b=0,T=0,R=null,S=-1,x=null;const L=new oe,F=new oe;let B=null;const H=new Z(0);let X=0,W=e.width,J=e.height,G=1,rt=null,pt=null;const St=new oe(0,0,W,J),Bt=new oe(0,0,W,J);let ae=!1;const q=new ga;let nt=!1,xt=!1;this.transmissionResolutionScale=1;const lt=new re,At=new re,Pt=new A,kt=new oe,pe={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Yt=!1;function ve(){return R===null?G:1}let I=i;function Ke(w,U){return e.getContext(w,U)}try{const w={alpha:!0,depth:n,stencil:s,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${sa}`),e.addEventListener("webglcontextlost",K,!1),e.addEventListener("webglcontextrestored",dt,!1),e.addEventListener("webglcontextcreationerror",ut,!1),I===null){const U="webgl2";if(I=Ke(U,w),I===null)throw Ke(U)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(w){throw console.error("THREE.WebGLRenderer: "+w.message),w}let Gt,Vt,wt,he,Mt,C,M,O,$,j,Y,yt,ct,mt,qt,et,gt,Tt,Rt,vt,Wt,Nt,ce,D;function ot(){Gt=new Wp(I),Gt.init(),Nt=new T0(I,Gt),Vt=new zp(I,Gt,t,Nt),wt=new E0(I,Gt),Vt.reverseDepthBuffer&&d&&wt.buffers.depth.setReversed(!0),he=new qp(I),Mt=new u0,C=new b0(I,Gt,wt,Mt,Vt,Nt,he),M=new kp(y),O=new Vp(y),$=new Qu(I),ce=new Op(I,$),j=new Xp(I,$,he,ce),Y=new Kp(I,j,$,he),Rt=new $p(I,Vt,C),et=new Bp(Mt),yt=new h0(y,M,O,Gt,Vt,ce,et),ct=new D0(y,Mt),mt=new f0,qt=new x0(Gt),Tt=new Np(y,M,O,wt,Y,f,c),gt=new S0(y,Y,Vt),D=new U0(I,he,Vt,wt),vt=new Fp(I,Gt,he),Wt=new Yp(I,Gt,he),he.programs=yt.programs,y.capabilities=Vt,y.extensions=Gt,y.properties=Mt,y.renderLists=mt,y.shadowMap=gt,y.state=wt,y.info=he}ot();const V=new L0(y,I);this.xr=V,this.getContext=function(){return I},this.getContextAttributes=function(){return I.getContextAttributes()},this.forceContextLoss=function(){const w=Gt.get("WEBGL_lose_context");w&&w.loseContext()},this.forceContextRestore=function(){const w=Gt.get("WEBGL_lose_context");w&&w.restoreContext()},this.getPixelRatio=function(){return G},this.setPixelRatio=function(w){w!==void 0&&(G=w,this.setSize(W,J,!1))},this.getSize=function(w){return w.set(W,J)},this.setSize=function(w,U,z=!0){if(V.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}W=w,J=U,e.width=Math.floor(w*G),e.height=Math.floor(U*G),z===!0&&(e.style.width=w+"px",e.style.height=U+"px"),this.setViewport(0,0,w,U)},this.getDrawingBufferSize=function(w){return w.set(W*G,J*G).floor()},this.setDrawingBufferSize=function(w,U,z){W=w,J=U,G=z,e.width=Math.floor(w*z),e.height=Math.floor(U*z),this.setViewport(0,0,w,U)},this.getCurrentViewport=function(w){return w.copy(L)},this.getViewport=function(w){return w.copy(St)},this.setViewport=function(w,U,z,k){w.isVector4?St.set(w.x,w.y,w.z,w.w):St.set(w,U,z,k),wt.viewport(L.copy(St).multiplyScalar(G).round())},this.getScissor=function(w){return w.copy(Bt)},this.setScissor=function(w,U,z,k){w.isVector4?Bt.set(w.x,w.y,w.z,w.w):Bt.set(w,U,z,k),wt.scissor(F.copy(Bt).multiplyScalar(G).round())},this.getScissorTest=function(){return ae},this.setScissorTest=function(w){wt.setScissorTest(ae=w)},this.setOpaqueSort=function(w){rt=w},this.setTransparentSort=function(w){pt=w},this.getClearColor=function(w){return w.copy(Tt.getClearColor())},this.setClearColor=function(){Tt.setClearColor.apply(Tt,arguments)},this.getClearAlpha=function(){return Tt.getClearAlpha()},this.setClearAlpha=function(){Tt.setClearAlpha.apply(Tt,arguments)},this.clear=function(w=!0,U=!0,z=!0){let k=0;if(w){let N=!1;if(R!==null){const tt=R.texture.format;N=tt===da||tt===ua||tt===ha}if(N){const tt=R.texture.type,at=tt===Di||tt===hn||tt===ws||tt===Yn||tt===aa||tt===la,ft=Tt.getClearColor(),_t=Tt.getClearAlpha(),Ct=ft.r,Lt=ft.g,Et=ft.b;at?(g[0]=Ct,g[1]=Lt,g[2]=Et,g[3]=_t,I.clearBufferuiv(I.COLOR,0,g)):(v[0]=Ct,v[1]=Lt,v[2]=Et,v[3]=_t,I.clearBufferiv(I.COLOR,0,v))}else k|=I.COLOR_BUFFER_BIT}U&&(k|=I.DEPTH_BUFFER_BIT),z&&(k|=I.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),I.clear(k)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",K,!1),e.removeEventListener("webglcontextrestored",dt,!1),e.removeEventListener("webglcontextcreationerror",ut,!1),Tt.dispose(),mt.dispose(),qt.dispose(),Mt.dispose(),M.dispose(),O.dispose(),Y.dispose(),ce.dispose(),D.dispose(),yt.dispose(),V.dispose(),V.removeEventListener("sessionstart",Ta),V.removeEventListener("sessionend",Aa),Yi.stop()};function K(w){w.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),P=!0}function dt(){console.log("THREE.WebGLRenderer: Context Restored."),P=!1;const w=he.autoReset,U=gt.enabled,z=gt.autoUpdate,k=gt.needsUpdate,N=gt.type;ot(),he.autoReset=w,gt.enabled=U,gt.autoUpdate=z,gt.needsUpdate=k,gt.type=N}function ut(w){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",w.statusMessage)}function Dt(w){const U=w.target;U.removeEventListener("dispose",Dt),me(U)}function me(w){De(w),Mt.remove(w)}function De(w){const U=Mt.get(w).programs;U!==void 0&&(U.forEach(function(z){yt.releaseProgram(z)}),w.isShaderMaterial&&yt.releaseShaderCache(w))}this.renderBufferDirect=function(w,U,z,k,N,tt){U===null&&(U=pe);const at=N.isMesh&&N.matrixWorld.determinant()<0,ft=Zc(w,U,z,k,N);wt.setMaterial(k,at);let _t=z.index,Ct=1;if(k.wireframe===!0){if(_t=j.getWireframeAttribute(z),_t===void 0)return;Ct=2}const Lt=z.drawRange,Et=z.attributes.position;let $t=Lt.start*Ct,jt=(Lt.start+Lt.count)*Ct;tt!==null&&($t=Math.max($t,tt.start*Ct),jt=Math.min(jt,(tt.start+tt.count)*Ct)),_t!==null?($t=Math.max($t,0),jt=Math.min(jt,_t.count)):Et!=null&&($t=Math.max($t,0),jt=Math.min(jt,Et.count));const Me=jt-$t;if(Me<0||Me===1/0)return;ce.setup(N,k,ft,z,_t);let ge,Zt=vt;if(_t!==null&&(ge=$.get(_t),Zt=Wt,Zt.setIndex(ge)),N.isMesh)k.wireframe===!0?(wt.setLineWidth(k.wireframeLinewidth*ve()),Zt.setMode(I.LINES)):Zt.setMode(I.TRIANGLES);else if(N.isLine){let bt=k.linewidth;bt===void 0&&(bt=1),wt.setLineWidth(bt*ve()),N.isLineSegments?Zt.setMode(I.LINES):N.isLineLoop?Zt.setMode(I.LINE_LOOP):Zt.setMode(I.LINE_STRIP)}else N.isPoints?Zt.setMode(I.POINTS):N.isSprite&&Zt.setMode(I.TRIANGLES);if(N.isBatchedMesh)if(N._multiDrawInstances!==null)Zt.renderMultiDrawInstances(N._multiDrawStarts,N._multiDrawCounts,N._multiDrawCount,N._multiDrawInstances);else if(Gt.get("WEBGL_multi_draw"))Zt.renderMultiDraw(N._multiDrawStarts,N._multiDrawCounts,N._multiDrawCount);else{const bt=N._multiDrawStarts,Le=N._multiDrawCounts,Qt=N._multiDrawCount,si=_t?$.get(_t).bytesPerElement:1,pn=Mt.get(k).currentProgram.getUniforms();for(let We=0;We<Qt;We++)pn.setValue(I,"_gl_DrawID",We),Zt.render(bt[We]/si,Le[We])}else if(N.isInstancedMesh)Zt.renderInstances($t,Me,N.count);else if(z.isInstancedBufferGeometry){const bt=z._maxInstanceCount!==void 0?z._maxInstanceCount:1/0,Le=Math.min(z.instanceCount,bt);Zt.renderInstances($t,Me,Le)}else Zt.render($t,Me)};function ee(w,U,z){w.transparent===!0&&w.side===be&&w.forceSinglePass===!1?(w.side=Ie,w.needsUpdate=!0,Ps(w,U,z),w.side=Ii,w.needsUpdate=!0,Ps(w,U,z),w.side=be):Ps(w,U,z)}this.compile=function(w,U,z=null){z===null&&(z=w),p=qt.get(z),p.init(U),E.push(p),z.traverseVisible(function(N){N.isLight&&N.layers.test(U.layers)&&(p.pushLight(N),N.castShadow&&p.pushShadow(N))}),w!==z&&w.traverseVisible(function(N){N.isLight&&N.layers.test(U.layers)&&(p.pushLight(N),N.castShadow&&p.pushShadow(N))}),p.setupLights();const k=new Set;return w.traverse(function(N){if(!(N.isMesh||N.isPoints||N.isLine||N.isSprite))return;const tt=N.material;if(tt)if(Array.isArray(tt))for(let at=0;at<tt.length;at++){const ft=tt[at];ee(ft,z,N),k.add(ft)}else ee(tt,z,N),k.add(tt)}),E.pop(),p=null,k},this.compileAsync=function(w,U,z=null){const k=this.compile(w,U,z);return new Promise(N=>{function tt(){if(k.forEach(function(at){Mt.get(at).currentProgram.isReady()&&k.delete(at)}),k.size===0){N(w);return}setTimeout(tt,10)}Gt.get("KHR_parallel_shader_compile")!==null?tt():setTimeout(tt,10)})};let ni=null;function vi(w){ni&&ni(w)}function Ta(){Yi.stop()}function Aa(){Yi.start()}const Yi=new Uc;Yi.setAnimationLoop(vi),typeof self<"u"&&Yi.setContext(self),this.setAnimationLoop=function(w){ni=w,V.setAnimationLoop(w),w===null?Yi.stop():Yi.start()},V.addEventListener("sessionstart",Ta),V.addEventListener("sessionend",Aa),this.render=function(w,U){if(U!==void 0&&U.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(P===!0)return;if(w.matrixWorldAutoUpdate===!0&&w.updateMatrixWorld(),U.parent===null&&U.matrixWorldAutoUpdate===!0&&U.updateMatrixWorld(),V.enabled===!0&&V.isPresenting===!0&&(V.cameraAutoUpdate===!0&&V.updateCamera(U),U=V.getCamera()),w.isScene===!0&&w.onBeforeRender(y,w,U,R),p=qt.get(w,E.length),p.init(U),E.push(p),At.multiplyMatrices(U.projectionMatrix,U.matrixWorldInverse),q.setFromProjectionMatrix(At),xt=this.localClippingEnabled,nt=et.init(this.clippingPlanes,xt),m=mt.get(w,_.length),m.init(),_.push(m),V.enabled===!0&&V.isPresenting===!0){const tt=y.xr.getDepthSensingMesh();tt!==null&&Er(tt,U,-1/0,y.sortObjects)}Er(w,U,0,y.sortObjects),m.finish(),y.sortObjects===!0&&m.sort(rt,pt),Yt=V.enabled===!1||V.isPresenting===!1||V.hasDepthSensing()===!1,Yt&&Tt.addToRenderList(m,w),this.info.render.frame++,nt===!0&&et.beginShadows();const z=p.state.shadowsArray;gt.render(z,w,U),nt===!0&&et.endShadows(),this.info.autoReset===!0&&this.info.reset();const k=m.opaque,N=m.transmissive;if(p.setupLights(),U.isArrayCamera){const tt=U.cameras;if(N.length>0)for(let at=0,ft=tt.length;at<ft;at++){const _t=tt[at];Ca(k,N,w,_t)}Yt&&Tt.render(w);for(let at=0,ft=tt.length;at<ft;at++){const _t=tt[at];Ra(m,w,_t,_t.viewport)}}else N.length>0&&Ca(k,N,w,U),Yt&&Tt.render(w),Ra(m,w,U);R!==null&&T===0&&(C.updateMultisampleRenderTarget(R),C.updateRenderTargetMipmap(R)),w.isScene===!0&&w.onAfterRender(y,w,U),ce.resetDefaultState(),S=-1,x=null,E.pop(),E.length>0?(p=E[E.length-1],nt===!0&&et.setGlobalState(y.clippingPlanes,p.state.camera)):p=null,_.pop(),_.length>0?m=_[_.length-1]:m=null};function Er(w,U,z,k){if(w.visible===!1)return;if(w.layers.test(U.layers)){if(w.isGroup)z=w.renderOrder;else if(w.isLOD)w.autoUpdate===!0&&w.update(U);else if(w.isLight)p.pushLight(w),w.castShadow&&p.pushShadow(w);else if(w.isSprite){if(!w.frustumCulled||q.intersectsSprite(w)){k&&kt.setFromMatrixPosition(w.matrixWorld).applyMatrix4(At);const at=Y.update(w),ft=w.material;ft.visible&&m.push(w,at,ft,z,kt.z,null)}}else if((w.isMesh||w.isLine||w.isPoints)&&(!w.frustumCulled||q.intersectsObject(w))){const at=Y.update(w),ft=w.material;if(k&&(w.boundingSphere!==void 0?(w.boundingSphere===null&&w.computeBoundingSphere(),kt.copy(w.boundingSphere.center)):(at.boundingSphere===null&&at.computeBoundingSphere(),kt.copy(at.boundingSphere.center)),kt.applyMatrix4(w.matrixWorld).applyMatrix4(At)),Array.isArray(ft)){const _t=at.groups;for(let Ct=0,Lt=_t.length;Ct<Lt;Ct++){const Et=_t[Ct],$t=ft[Et.materialIndex];$t&&$t.visible&&m.push(w,at,$t,z,kt.z,Et)}}else ft.visible&&m.push(w,at,ft,z,kt.z,null)}}const tt=w.children;for(let at=0,ft=tt.length;at<ft;at++)Er(tt[at],U,z,k)}function Ra(w,U,z,k){const N=w.opaque,tt=w.transmissive,at=w.transparent;p.setupLightsView(z),nt===!0&&et.setGlobalState(y.clippingPlanes,z),k&&wt.viewport(L.copy(k)),N.length>0&&Cs(N,U,z),tt.length>0&&Cs(tt,U,z),at.length>0&&Cs(at,U,z),wt.buffers.depth.setTest(!0),wt.buffers.depth.setMask(!0),wt.buffers.color.setMask(!0),wt.setPolygonOffset(!1)}function Ca(w,U,z,k){if((z.isScene===!0?z.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[k.id]===void 0&&(p.state.transmissionRenderTarget[k.id]=new ui(1,1,{generateMipmaps:!0,type:Gt.has("EXT_color_buffer_half_float")||Gt.has("EXT_color_buffer_float")?Ai:Di,minFilter:Gi,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Kt.workingColorSpace}));const tt=p.state.transmissionRenderTarget[k.id],at=k.viewport||L;tt.setSize(at.z*y.transmissionResolutionScale,at.w*y.transmissionResolutionScale);const ft=y.getRenderTarget();y.setRenderTarget(tt),y.getClearColor(H),X=y.getClearAlpha(),X<1&&y.setClearColor(16777215,.5),y.clear(),Yt&&Tt.render(z);const _t=y.toneMapping;y.toneMapping=Xi;const Ct=k.viewport;if(k.viewport!==void 0&&(k.viewport=void 0),p.setupLightsView(k),nt===!0&&et.setGlobalState(y.clippingPlanes,k),Cs(w,z,k),C.updateMultisampleRenderTarget(tt),C.updateRenderTargetMipmap(tt),Gt.has("WEBGL_multisampled_render_to_texture")===!1){let Lt=!1;for(let Et=0,$t=U.length;Et<$t;Et++){const jt=U[Et],Me=jt.object,ge=jt.geometry,Zt=jt.material,bt=jt.group;if(Zt.side===be&&Me.layers.test(k.layers)){const Le=Zt.side;Zt.side=Ie,Zt.needsUpdate=!0,Pa(Me,z,k,ge,Zt,bt),Zt.side=Le,Zt.needsUpdate=!0,Lt=!0}}Lt===!0&&(C.updateMultisampleRenderTarget(tt),C.updateRenderTargetMipmap(tt))}y.setRenderTarget(ft),y.setClearColor(H,X),Ct!==void 0&&(k.viewport=Ct),y.toneMapping=_t}function Cs(w,U,z){const k=U.isScene===!0?U.overrideMaterial:null;for(let N=0,tt=w.length;N<tt;N++){const at=w[N],ft=at.object,_t=at.geometry,Ct=k===null?at.material:k,Lt=at.group;ft.layers.test(z.layers)&&Pa(ft,U,z,_t,Ct,Lt)}}function Pa(w,U,z,k,N,tt){w.onBeforeRender(y,U,z,k,N,tt),w.modelViewMatrix.multiplyMatrices(z.matrixWorldInverse,w.matrixWorld),w.normalMatrix.getNormalMatrix(w.modelViewMatrix),N.onBeforeRender(y,U,z,k,w,tt),N.transparent===!0&&N.side===be&&N.forceSinglePass===!1?(N.side=Ie,N.needsUpdate=!0,y.renderBufferDirect(z,U,k,N,w,tt),N.side=Ii,N.needsUpdate=!0,y.renderBufferDirect(z,U,k,N,w,tt),N.side=be):y.renderBufferDirect(z,U,k,N,w,tt),w.onAfterRender(y,U,z,k,N,tt)}function Ps(w,U,z){U.isScene!==!0&&(U=pe);const k=Mt.get(w),N=p.state.lights,tt=p.state.shadowsArray,at=N.state.version,ft=yt.getParameters(w,N.state,tt,U,z),_t=yt.getProgramCacheKey(ft);let Ct=k.programs;k.environment=w.isMeshStandardMaterial?U.environment:null,k.fog=U.fog,k.envMap=(w.isMeshStandardMaterial?O:M).get(w.envMap||k.environment),k.envMapRotation=k.environment!==null&&w.envMap===null?U.environmentRotation:w.envMapRotation,Ct===void 0&&(w.addEventListener("dispose",Dt),Ct=new Map,k.programs=Ct);let Lt=Ct.get(_t);if(Lt!==void 0){if(k.currentProgram===Lt&&k.lightsStateVersion===at)return Ia(w,ft),Lt}else ft.uniforms=yt.getUniforms(w),w.onBeforeCompile(ft,y),Lt=yt.acquireProgram(ft,_t),Ct.set(_t,Lt),k.uniforms=ft.uniforms;const Et=k.uniforms;return(!w.isShaderMaterial&&!w.isRawShaderMaterial||w.clipping===!0)&&(Et.clippingPlanes=et.uniform),Ia(w,ft),k.needsLights=jc(w),k.lightsStateVersion=at,k.needsLights&&(Et.ambientLightColor.value=N.state.ambient,Et.lightProbe.value=N.state.probe,Et.directionalLights.value=N.state.directional,Et.directionalLightShadows.value=N.state.directionalShadow,Et.spotLights.value=N.state.spot,Et.spotLightShadows.value=N.state.spotShadow,Et.rectAreaLights.value=N.state.rectArea,Et.ltc_1.value=N.state.rectAreaLTC1,Et.ltc_2.value=N.state.rectAreaLTC2,Et.pointLights.value=N.state.point,Et.pointLightShadows.value=N.state.pointShadow,Et.hemisphereLights.value=N.state.hemi,Et.directionalShadowMap.value=N.state.directionalShadowMap,Et.directionalShadowMatrix.value=N.state.directionalShadowMatrix,Et.spotShadowMap.value=N.state.spotShadowMap,Et.spotLightMatrix.value=N.state.spotLightMatrix,Et.spotLightMap.value=N.state.spotLightMap,Et.pointShadowMap.value=N.state.pointShadowMap,Et.pointShadowMatrix.value=N.state.pointShadowMatrix),k.currentProgram=Lt,k.uniformsList=null,Lt}function La(w){if(w.uniformsList===null){const U=w.currentProgram.getUniforms();w.uniformsList=dr.seqWithValue(U.seq,w.uniforms)}return w.uniformsList}function Ia(w,U){const z=Mt.get(w);z.outputColorSpace=U.outputColorSpace,z.batching=U.batching,z.batchingColor=U.batchingColor,z.instancing=U.instancing,z.instancingColor=U.instancingColor,z.instancingMorph=U.instancingMorph,z.skinning=U.skinning,z.morphTargets=U.morphTargets,z.morphNormals=U.morphNormals,z.morphColors=U.morphColors,z.morphTargetsCount=U.morphTargetsCount,z.numClippingPlanes=U.numClippingPlanes,z.numIntersection=U.numClipIntersection,z.vertexAlphas=U.vertexAlphas,z.vertexTangents=U.vertexTangents,z.toneMapping=U.toneMapping}function Zc(w,U,z,k,N){U.isScene!==!0&&(U=pe),C.resetTextureUnits();const tt=U.fog,at=k.isMeshStandardMaterial?U.environment:null,ft=R===null?y.outputColorSpace:R.isXRRenderTarget===!0?R.texture.colorSpace:$n,_t=(k.isMeshStandardMaterial?O:M).get(k.envMap||at),Ct=k.vertexColors===!0&&!!z.attributes.color&&z.attributes.color.itemSize===4,Lt=!!z.attributes.tangent&&(!!k.normalMap||k.anisotropy>0),Et=!!z.morphAttributes.position,$t=!!z.morphAttributes.normal,jt=!!z.morphAttributes.color;let Me=Xi;k.toneMapped&&(R===null||R.isXRRenderTarget===!0)&&(Me=y.toneMapping);const ge=z.morphAttributes.position||z.morphAttributes.normal||z.morphAttributes.color,Zt=ge!==void 0?ge.length:0,bt=Mt.get(k),Le=p.state.lights;if(nt===!0&&(xt===!0||w!==x)){const Fe=w===x&&k.id===S;et.setState(k,w,Fe)}let Qt=!1;k.version===bt.__version?(bt.needsLights&&bt.lightsStateVersion!==Le.state.version||bt.outputColorSpace!==ft||N.isBatchedMesh&&bt.batching===!1||!N.isBatchedMesh&&bt.batching===!0||N.isBatchedMesh&&bt.batchingColor===!0&&N.colorTexture===null||N.isBatchedMesh&&bt.batchingColor===!1&&N.colorTexture!==null||N.isInstancedMesh&&bt.instancing===!1||!N.isInstancedMesh&&bt.instancing===!0||N.isSkinnedMesh&&bt.skinning===!1||!N.isSkinnedMesh&&bt.skinning===!0||N.isInstancedMesh&&bt.instancingColor===!0&&N.instanceColor===null||N.isInstancedMesh&&bt.instancingColor===!1&&N.instanceColor!==null||N.isInstancedMesh&&bt.instancingMorph===!0&&N.morphTexture===null||N.isInstancedMesh&&bt.instancingMorph===!1&&N.morphTexture!==null||bt.envMap!==_t||k.fog===!0&&bt.fog!==tt||bt.numClippingPlanes!==void 0&&(bt.numClippingPlanes!==et.numPlanes||bt.numIntersection!==et.numIntersection)||bt.vertexAlphas!==Ct||bt.vertexTangents!==Lt||bt.morphTargets!==Et||bt.morphNormals!==$t||bt.morphColors!==jt||bt.toneMapping!==Me||bt.morphTargetsCount!==Zt)&&(Qt=!0):(Qt=!0,bt.__version=k.version);let si=bt.currentProgram;Qt===!0&&(si=Ps(k,U,N));let pn=!1,We=!1,ss=!1;const de=si.getUniforms(),Ze=bt.uniforms;if(wt.useProgram(si.program)&&(pn=!0,We=!0,ss=!0),k.id!==S&&(S=k.id,We=!0),pn||x!==w){wt.buffers.depth.getReversed()?(lt.copy(w.projectionMatrix),tu(lt),eu(lt),de.setValue(I,"projectionMatrix",lt)):de.setValue(I,"projectionMatrix",w.projectionMatrix),de.setValue(I,"viewMatrix",w.matrixWorldInverse);const ke=de.map.cameraPosition;ke!==void 0&&ke.setValue(I,Pt.setFromMatrixPosition(w.matrixWorld)),Vt.logarithmicDepthBuffer&&de.setValue(I,"logDepthBufFC",2/(Math.log(w.far+1)/Math.LN2)),(k.isMeshPhongMaterial||k.isMeshToonMaterial||k.isMeshLambertMaterial||k.isMeshBasicMaterial||k.isMeshStandardMaterial||k.isShaderMaterial)&&de.setValue(I,"isOrthographic",w.isOrthographicCamera===!0),x!==w&&(x=w,We=!0,ss=!0)}if(N.isSkinnedMesh){de.setOptional(I,N,"bindMatrix"),de.setOptional(I,N,"bindMatrixInverse");const Fe=N.skeleton;Fe&&(Fe.boneTexture===null&&Fe.computeBoneTexture(),de.setValue(I,"boneTexture",Fe.boneTexture,C))}N.isBatchedMesh&&(de.setOptional(I,N,"batchingTexture"),de.setValue(I,"batchingTexture",N._matricesTexture,C),de.setOptional(I,N,"batchingIdTexture"),de.setValue(I,"batchingIdTexture",N._indirectTexture,C),de.setOptional(I,N,"batchingColorTexture"),N._colorsTexture!==null&&de.setValue(I,"batchingColorTexture",N._colorsTexture,C));const Je=z.morphAttributes;if((Je.position!==void 0||Je.normal!==void 0||Je.color!==void 0)&&Rt.update(N,z,si),(We||bt.receiveShadow!==N.receiveShadow)&&(bt.receiveShadow=N.receiveShadow,de.setValue(I,"receiveShadow",N.receiveShadow)),k.isMeshGouraudMaterial&&k.envMap!==null&&(Ze.envMap.value=_t,Ze.flipEnvMap.value=_t.isCubeTexture&&_t.isRenderTargetTexture===!1?-1:1),k.isMeshStandardMaterial&&k.envMap===null&&U.environment!==null&&(Ze.envMapIntensity.value=U.environmentIntensity),We&&(de.setValue(I,"toneMappingExposure",y.toneMappingExposure),bt.needsLights&&Jc(Ze,ss),tt&&k.fog===!0&&ct.refreshFogUniforms(Ze,tt),ct.refreshMaterialUniforms(Ze,k,G,J,p.state.transmissionRenderTarget[w.id]),dr.upload(I,La(bt),Ze,C)),k.isShaderMaterial&&k.uniformsNeedUpdate===!0&&(dr.upload(I,La(bt),Ze,C),k.uniformsNeedUpdate=!1),k.isSpriteMaterial&&de.setValue(I,"center",N.center),de.setValue(I,"modelViewMatrix",N.modelViewMatrix),de.setValue(I,"normalMatrix",N.normalMatrix),de.setValue(I,"modelMatrix",N.matrixWorld),k.isShaderMaterial||k.isRawShaderMaterial){const Fe=k.uniformsGroups;for(let ke=0,br=Fe.length;ke<br;ke++){const qi=Fe[ke];D.update(qi,si),D.bind(qi,si)}}return si}function Jc(w,U){w.ambientLightColor.needsUpdate=U,w.lightProbe.needsUpdate=U,w.directionalLights.needsUpdate=U,w.directionalLightShadows.needsUpdate=U,w.pointLights.needsUpdate=U,w.pointLightShadows.needsUpdate=U,w.spotLights.needsUpdate=U,w.spotLightShadows.needsUpdate=U,w.rectAreaLights.needsUpdate=U,w.hemisphereLights.needsUpdate=U}function jc(w){return w.isMeshLambertMaterial||w.isMeshToonMaterial||w.isMeshPhongMaterial||w.isMeshStandardMaterial||w.isShadowMaterial||w.isShaderMaterial&&w.lights===!0}this.getActiveCubeFace=function(){return b},this.getActiveMipmapLevel=function(){return T},this.getRenderTarget=function(){return R},this.setRenderTargetTextures=function(w,U,z){Mt.get(w.texture).__webglTexture=U,Mt.get(w.depthTexture).__webglTexture=z;const k=Mt.get(w);k.__hasExternalTextures=!0,k.__autoAllocateDepthBuffer=z===void 0,k.__autoAllocateDepthBuffer||Gt.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),k.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(w,U){const z=Mt.get(w);z.__webglFramebuffer=U,z.__useDefaultFramebuffer=U===void 0};const Qc=I.createFramebuffer();this.setRenderTarget=function(w,U=0,z=0){R=w,b=U,T=z;let k=!0,N=null,tt=!1,at=!1;if(w){const _t=Mt.get(w);if(_t.__useDefaultFramebuffer!==void 0)wt.bindFramebuffer(I.FRAMEBUFFER,null),k=!1;else if(_t.__webglFramebuffer===void 0)C.setupRenderTarget(w);else if(_t.__hasExternalTextures)C.rebindTextures(w,Mt.get(w.texture).__webglTexture,Mt.get(w.depthTexture).__webglTexture);else if(w.depthBuffer){const Et=w.depthTexture;if(_t.__boundDepthTexture!==Et){if(Et!==null&&Mt.has(Et)&&(w.width!==Et.image.width||w.height!==Et.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");C.setupDepthRenderbuffer(w)}}const Ct=w.texture;(Ct.isData3DTexture||Ct.isDataArrayTexture||Ct.isCompressedArrayTexture)&&(at=!0);const Lt=Mt.get(w).__webglFramebuffer;w.isWebGLCubeRenderTarget?(Array.isArray(Lt[U])?N=Lt[U][z]:N=Lt[U],tt=!0):w.samples>0&&C.useMultisampledRTT(w)===!1?N=Mt.get(w).__webglMultisampledFramebuffer:Array.isArray(Lt)?N=Lt[z]:N=Lt,L.copy(w.viewport),F.copy(w.scissor),B=w.scissorTest}else L.copy(St).multiplyScalar(G).floor(),F.copy(Bt).multiplyScalar(G).floor(),B=ae;if(z!==0&&(N=Qc),wt.bindFramebuffer(I.FRAMEBUFFER,N)&&k&&wt.drawBuffers(w,N),wt.viewport(L),wt.scissor(F),wt.setScissorTest(B),tt){const _t=Mt.get(w.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_CUBE_MAP_POSITIVE_X+U,_t.__webglTexture,z)}else if(at){const _t=Mt.get(w.texture),Ct=U;I.framebufferTextureLayer(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,_t.__webglTexture,z,Ct)}else if(w!==null&&z!==0){const _t=Mt.get(w.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,_t.__webglTexture,z)}S=-1},this.readRenderTargetPixels=function(w,U,z,k,N,tt,at){if(!(w&&w.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let ft=Mt.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&at!==void 0&&(ft=ft[at]),ft){wt.bindFramebuffer(I.FRAMEBUFFER,ft);try{const _t=w.texture,Ct=_t.format,Lt=_t.type;if(!Vt.textureFormatReadable(Ct)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Vt.textureTypeReadable(Lt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}U>=0&&U<=w.width-k&&z>=0&&z<=w.height-N&&I.readPixels(U,z,k,N,Nt.convert(Ct),Nt.convert(Lt),tt)}finally{const _t=R!==null?Mt.get(R).__webglFramebuffer:null;wt.bindFramebuffer(I.FRAMEBUFFER,_t)}}},this.readRenderTargetPixelsAsync=async function(w,U,z,k,N,tt,at){if(!(w&&w.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let ft=Mt.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&at!==void 0&&(ft=ft[at]),ft){const _t=w.texture,Ct=_t.format,Lt=_t.type;if(!Vt.textureFormatReadable(Ct))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Vt.textureTypeReadable(Lt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(U>=0&&U<=w.width-k&&z>=0&&z<=w.height-N){wt.bindFramebuffer(I.FRAMEBUFFER,ft);const Et=I.createBuffer();I.bindBuffer(I.PIXEL_PACK_BUFFER,Et),I.bufferData(I.PIXEL_PACK_BUFFER,tt.byteLength,I.STREAM_READ),I.readPixels(U,z,k,N,Nt.convert(Ct),Nt.convert(Lt),0);const $t=R!==null?Mt.get(R).__webglFramebuffer:null;wt.bindFramebuffer(I.FRAMEBUFFER,$t);const jt=I.fenceSync(I.SYNC_GPU_COMMANDS_COMPLETE,0);return I.flush(),await Qh(I,jt,4),I.bindBuffer(I.PIXEL_PACK_BUFFER,Et),I.getBufferSubData(I.PIXEL_PACK_BUFFER,0,tt),I.deleteBuffer(Et),I.deleteSync(jt),tt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(w,U=null,z=0){w.isTexture!==!0&&(Nn("WebGLRenderer: copyFramebufferToTexture function signature has changed."),U=arguments[0]||null,w=arguments[1]);const k=Math.pow(2,-z),N=Math.floor(w.image.width*k),tt=Math.floor(w.image.height*k),at=U!==null?U.x:0,ft=U!==null?U.y:0;C.setTexture2D(w,0),I.copyTexSubImage2D(I.TEXTURE_2D,z,0,0,at,ft,N,tt),wt.unbindTexture()};const th=I.createFramebuffer(),eh=I.createFramebuffer();this.copyTextureToTexture=function(w,U,z=null,k=null,N=0,tt=null){w.isTexture!==!0&&(Nn("WebGLRenderer: copyTextureToTexture function signature has changed."),k=arguments[0]||null,w=arguments[1],U=arguments[2],tt=arguments[3]||0,z=null),tt===null&&(N!==0?(Nn("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),tt=N,N=0):tt=0);let at,ft,_t,Ct,Lt,Et,$t,jt,Me;const ge=w.isCompressedTexture?w.mipmaps[tt]:w.image;if(z!==null)at=z.max.x-z.min.x,ft=z.max.y-z.min.y,_t=z.isBox3?z.max.z-z.min.z:1,Ct=z.min.x,Lt=z.min.y,Et=z.isBox3?z.min.z:0;else{const Je=Math.pow(2,-N);at=Math.floor(ge.width*Je),ft=Math.floor(ge.height*Je),w.isDataArrayTexture?_t=ge.depth:w.isData3DTexture?_t=Math.floor(ge.depth*Je):_t=1,Ct=0,Lt=0,Et=0}k!==null?($t=k.x,jt=k.y,Me=k.z):($t=0,jt=0,Me=0);const Zt=Nt.convert(U.format),bt=Nt.convert(U.type);let Le;U.isData3DTexture?(C.setTexture3D(U,0),Le=I.TEXTURE_3D):U.isDataArrayTexture||U.isCompressedArrayTexture?(C.setTexture2DArray(U,0),Le=I.TEXTURE_2D_ARRAY):(C.setTexture2D(U,0),Le=I.TEXTURE_2D),I.pixelStorei(I.UNPACK_FLIP_Y_WEBGL,U.flipY),I.pixelStorei(I.UNPACK_PREMULTIPLY_ALPHA_WEBGL,U.premultiplyAlpha),I.pixelStorei(I.UNPACK_ALIGNMENT,U.unpackAlignment);const Qt=I.getParameter(I.UNPACK_ROW_LENGTH),si=I.getParameter(I.UNPACK_IMAGE_HEIGHT),pn=I.getParameter(I.UNPACK_SKIP_PIXELS),We=I.getParameter(I.UNPACK_SKIP_ROWS),ss=I.getParameter(I.UNPACK_SKIP_IMAGES);I.pixelStorei(I.UNPACK_ROW_LENGTH,ge.width),I.pixelStorei(I.UNPACK_IMAGE_HEIGHT,ge.height),I.pixelStorei(I.UNPACK_SKIP_PIXELS,Ct),I.pixelStorei(I.UNPACK_SKIP_ROWS,Lt),I.pixelStorei(I.UNPACK_SKIP_IMAGES,Et);const de=w.isDataArrayTexture||w.isData3DTexture,Ze=U.isDataArrayTexture||U.isData3DTexture;if(w.isDepthTexture){const Je=Mt.get(w),Fe=Mt.get(U),ke=Mt.get(Je.__renderTarget),br=Mt.get(Fe.__renderTarget);wt.bindFramebuffer(I.READ_FRAMEBUFFER,ke.__webglFramebuffer),wt.bindFramebuffer(I.DRAW_FRAMEBUFFER,br.__webglFramebuffer);for(let qi=0;qi<_t;qi++)de&&(I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,Mt.get(w).__webglTexture,N,Et+qi),I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,Mt.get(U).__webglTexture,tt,Me+qi)),I.blitFramebuffer(Ct,Lt,at,ft,$t,jt,at,ft,I.DEPTH_BUFFER_BIT,I.NEAREST);wt.bindFramebuffer(I.READ_FRAMEBUFFER,null),wt.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else if(N!==0||w.isRenderTargetTexture||Mt.has(w)){const Je=Mt.get(w),Fe=Mt.get(U);wt.bindFramebuffer(I.READ_FRAMEBUFFER,th),wt.bindFramebuffer(I.DRAW_FRAMEBUFFER,eh);for(let ke=0;ke<_t;ke++)de?I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,Je.__webglTexture,N,Et+ke):I.framebufferTexture2D(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,Je.__webglTexture,N),Ze?I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,Fe.__webglTexture,tt,Me+ke):I.framebufferTexture2D(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,Fe.__webglTexture,tt),N!==0?I.blitFramebuffer(Ct,Lt,at,ft,$t,jt,at,ft,I.COLOR_BUFFER_BIT,I.NEAREST):Ze?I.copyTexSubImage3D(Le,tt,$t,jt,Me+ke,Ct,Lt,at,ft):I.copyTexSubImage2D(Le,tt,$t,jt,Ct,Lt,at,ft);wt.bindFramebuffer(I.READ_FRAMEBUFFER,null),wt.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else Ze?w.isDataTexture||w.isData3DTexture?I.texSubImage3D(Le,tt,$t,jt,Me,at,ft,_t,Zt,bt,ge.data):U.isCompressedArrayTexture?I.compressedTexSubImage3D(Le,tt,$t,jt,Me,at,ft,_t,Zt,ge.data):I.texSubImage3D(Le,tt,$t,jt,Me,at,ft,_t,Zt,bt,ge):w.isDataTexture?I.texSubImage2D(I.TEXTURE_2D,tt,$t,jt,at,ft,Zt,bt,ge.data):w.isCompressedTexture?I.compressedTexSubImage2D(I.TEXTURE_2D,tt,$t,jt,ge.width,ge.height,Zt,ge.data):I.texSubImage2D(I.TEXTURE_2D,tt,$t,jt,at,ft,Zt,bt,ge);I.pixelStorei(I.UNPACK_ROW_LENGTH,Qt),I.pixelStorei(I.UNPACK_IMAGE_HEIGHT,si),I.pixelStorei(I.UNPACK_SKIP_PIXELS,pn),I.pixelStorei(I.UNPACK_SKIP_ROWS,We),I.pixelStorei(I.UNPACK_SKIP_IMAGES,ss),tt===0&&U.generateMipmaps&&I.generateMipmap(Le),wt.unbindTexture()},this.copyTextureToTexture3D=function(w,U,z=null,k=null,N=0){return w.isTexture!==!0&&(Nn("WebGLRenderer: copyTextureToTexture3D function signature has changed."),z=arguments[0]||null,k=arguments[1]||null,w=arguments[2],U=arguments[3],N=arguments[4]||0),Nn('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(w,U,z,k,N)},this.initRenderTarget=function(w){Mt.get(w).__webglFramebuffer===void 0&&C.setupRenderTarget(w)},this.initTexture=function(w){w.isCubeTexture?C.setTextureCube(w,0):w.isData3DTexture?C.setTexture3D(w,0):w.isDataArrayTexture||w.isCompressedArrayTexture?C.setTexture2DArray(w,0):C.setTexture2D(w,0),wt.unbindTexture()},this.resetState=function(){b=0,T=0,R=null,wt.reset(),ce.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return bi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorspace=Kt._getDrawingBufferColorSpace(t),e.unpackColorSpace=Kt._getUnpackColorSpace()}}const Bc={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};class ns{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}}const O0=new Sa(-1,1,1,-1,0,1);class F0 extends Re{constructor(){super(),this.setAttribute("position",new te([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new te([0,2,0,0,2,0],2))}}const z0=new F0;class Ea{constructor(t){this._mesh=new Q(z0,t)}dispose(){this._mesh.geometry.dispose()}render(t){t.render(this._mesh,O0)}get material(){return this._mesh.material}set material(t){this._mesh.material=t}}class kc extends ns{constructor(t,e){super(),this.textureID=e!==void 0?e:"tDiffuse",t instanceof ye?(this.uniforms=t.uniforms,this.material=t):t&&(this.uniforms=Es.clone(t.uniforms),this.material=new ye({name:t.name!==void 0?t.name:"unspecified",defines:Object.assign({},t.defines),uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader})),this.fsQuad=new Ea(this.material)}render(t,e,i){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=i.texture),this.fsQuad.material=this.material,this.renderToScreen?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this.fsQuad.render(t))}dispose(){this.material.dispose(),this.fsQuad.dispose()}}class Bl extends ns{constructor(t,e){super(),this.scene=t,this.camera=e,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(t,e,i){const n=t.getContext(),s=t.state;s.buffers.color.setMask(!1),s.buffers.depth.setMask(!1),s.buffers.color.setLocked(!0),s.buffers.depth.setLocked(!0);let o,a;this.inverse?(o=0,a=1):(o=1,a=0),s.buffers.stencil.setTest(!0),s.buffers.stencil.setOp(n.REPLACE,n.REPLACE,n.REPLACE),s.buffers.stencil.setFunc(n.ALWAYS,o,4294967295),s.buffers.stencil.setClear(a),s.buffers.stencil.setLocked(!0),t.setRenderTarget(i),this.clear&&t.clear(),t.render(this.scene,this.camera),t.setRenderTarget(e),this.clear&&t.clear(),t.render(this.scene,this.camera),s.buffers.color.setLocked(!1),s.buffers.depth.setLocked(!1),s.buffers.color.setMask(!0),s.buffers.depth.setMask(!0),s.buffers.stencil.setLocked(!1),s.buffers.stencil.setFunc(n.EQUAL,1,4294967295),s.buffers.stencil.setOp(n.KEEP,n.KEEP,n.KEEP),s.buffers.stencil.setLocked(!0)}}class B0 extends ns{constructor(){super(),this.needsSwap=!1}render(t){t.state.buffers.stencil.setLocked(!1),t.state.buffers.stencil.setTest(!1)}}class k0{constructor(t,e){if(this.renderer=t,this._pixelRatio=t.getPixelRatio(),e===void 0){const i=t.getSize(new it);this._width=i.width,this._height=i.height,e=new ui(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:Ai}),e.texture.name="EffectComposer.rt1"}else this._width=e.width,this._height=e.height;this.renderTarget1=e,this.renderTarget2=e.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new kc(Bc),this.copyPass.material.blending=Ti,this.clock=new Dc}swapBuffers(){const t=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=t}addPass(t){this.passes.push(t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(t,e){this.passes.splice(e,0,t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(t){const e=this.passes.indexOf(t);e!==-1&&this.passes.splice(e,1)}isLastEnabledPass(t){for(let e=t+1;e<this.passes.length;e++)if(this.passes[e].enabled)return!1;return!0}render(t){t===void 0&&(t=this.clock.getDelta());const e=this.renderer.getRenderTarget();let i=!1;for(let n=0,s=this.passes.length;n<s;n++){const o=this.passes[n];if(o.enabled!==!1){if(o.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(n),o.render(this.renderer,this.writeBuffer,this.readBuffer,t,i),o.needsSwap){if(i){const a=this.renderer.getContext(),c=this.renderer.state.buffers.stencil;c.setFunc(a.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,t),c.setFunc(a.EQUAL,1,4294967295)}this.swapBuffers()}Bl!==void 0&&(o instanceof Bl?i=!0:o instanceof B0&&(i=!1))}}this.renderer.setRenderTarget(e)}reset(t){if(t===void 0){const e=this.renderer.getSize(new it);this._pixelRatio=this.renderer.getPixelRatio(),this._width=e.width,this._height=e.height,t=this.renderTarget1.clone(),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=t,this.renderTarget2=t.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(t,e){this._width=t,this._height=e;const i=this._width*this._pixelRatio,n=this._height*this._pixelRatio;this.renderTarget1.setSize(i,n),this.renderTarget2.setSize(i,n);for(let s=0;s<this.passes.length;s++)this.passes[s].setSize(i,n)}setPixelRatio(t){this._pixelRatio=t,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}const H0={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};class G0 extends ns{constructor(){super();const t=H0;this.uniforms=Es.clone(t.uniforms),this.material=new Wu({name:t.name,uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader}),this.fsQuad=new Ea(this.material),this._outputColorSpace=null,this._toneMapping=null}render(t,e,i){this.uniforms.tDiffuse.value=i.texture,this.uniforms.toneMappingExposure.value=t.toneMappingExposure,(this._outputColorSpace!==t.outputColorSpace||this._toneMapping!==t.toneMapping)&&(this._outputColorSpace=t.outputColorSpace,this._toneMapping=t.toneMapping,this.material.defines={},Kt.getTransfer(this._outputColorSpace)===ie&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===Jl?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===jl?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===Ql?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===ra?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===tc?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===ec&&(this.material.defines.NEUTRAL_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this.fsQuad.render(t))}dispose(){this.material.dispose(),this.fsQuad.dispose()}}class V0 extends ns{constructor(t,e,i=null,n=null,s=null){super(),this.scene=t,this.camera=e,this.overrideMaterial=i,this.clearColor=n,this.clearAlpha=s,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new Z}render(t,e,i){const n=t.autoClear;t.autoClear=!1;let s,o;this.overrideMaterial!==null&&(o=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(t.getClearColor(this._oldClearColor),t.setClearColor(this.clearColor,t.getClearAlpha())),this.clearAlpha!==null&&(s=t.getClearAlpha(),t.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&t.clearDepth(),t.setRenderTarget(this.renderToScreen?null:i),this.clear===!0&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),t.render(this.scene,this.camera),this.clearColor!==null&&t.setClearColor(this._oldClearColor),this.clearAlpha!==null&&t.setClearAlpha(s),this.overrideMaterial!==null&&(this.scene.overrideMaterial=o),t.autoClear=n}}const W0={uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new Z(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};class Jn extends ns{constructor(t,e,i,n){super(),this.strength=e!==void 0?e:1,this.radius=i,this.threshold=n,this.resolution=t!==void 0?new it(t.x,t.y):new it(256,256),this.clearColor=new Z(0,0,0),this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let s=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);this.renderTargetBright=new ui(s,o,{type:Ai}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let u=0;u<this.nMips;u++){const d=new ui(s,o,{type:Ai});d.texture.name="UnrealBloomPass.h"+u,d.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(d);const f=new ui(s,o,{type:Ai});f.texture.name="UnrealBloomPass.v"+u,f.texture.generateMipmaps=!1,this.renderTargetsVertical.push(f),s=Math.round(s/2),o=Math.round(o/2)}const a=W0;this.highPassUniforms=Es.clone(a.uniforms),this.highPassUniforms.luminosityThreshold.value=n,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new ye({uniforms:this.highPassUniforms,vertexShader:a.vertexShader,fragmentShader:a.fragmentShader}),this.separableBlurMaterials=[];const c=[3,5,7,9,11];s=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);for(let u=0;u<this.nMips;u++)this.separableBlurMaterials.push(this.getSeparableBlurMaterial(c[u])),this.separableBlurMaterials[u].uniforms.invSize.value=new it(1/s,1/o),s=Math.round(s/2),o=Math.round(o/2);this.compositeMaterial=this.getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=e,this.compositeMaterial.uniforms.bloomRadius.value=.1;const l=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=l,this.bloomTintColors=[new A(1,1,1),new A(1,1,1),new A(1,1,1),new A(1,1,1),new A(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors;const h=Bc;this.copyUniforms=Es.clone(h.uniforms),this.blendMaterial=new ye({uniforms:this.copyUniforms,vertexShader:h.vertexShader,fragmentShader:h.fragmentShader,blending:we,depthTest:!1,depthWrite:!1,transparent:!0}),this.enabled=!0,this.needsSwap=!1,this._oldClearColor=new Z,this.oldClearAlpha=1,this.basic=new Ft,this.fsQuad=new Ea(null)}dispose(){for(let t=0;t<this.renderTargetsHorizontal.length;t++)this.renderTargetsHorizontal[t].dispose();for(let t=0;t<this.renderTargetsVertical.length;t++)this.renderTargetsVertical[t].dispose();this.renderTargetBright.dispose();for(let t=0;t<this.separableBlurMaterials.length;t++)this.separableBlurMaterials[t].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this.basic.dispose(),this.fsQuad.dispose()}setSize(t,e){let i=Math.round(t/2),n=Math.round(e/2);this.renderTargetBright.setSize(i,n);for(let s=0;s<this.nMips;s++)this.renderTargetsHorizontal[s].setSize(i,n),this.renderTargetsVertical[s].setSize(i,n),this.separableBlurMaterials[s].uniforms.invSize.value=new it(1/i,1/n),i=Math.round(i/2),n=Math.round(n/2)}render(t,e,i,n,s){t.getClearColor(this._oldClearColor),this.oldClearAlpha=t.getClearAlpha();const o=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),s&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this.fsQuad.material=this.basic,this.basic.map=i.texture,t.setRenderTarget(null),t.clear(),this.fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=i.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this.fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this.fsQuad.render(t);let a=this.renderTargetBright;for(let c=0;c<this.nMips;c++)this.fsQuad.material=this.separableBlurMaterials[c],this.separableBlurMaterials[c].uniforms.colorTexture.value=a.texture,this.separableBlurMaterials[c].uniforms.direction.value=Jn.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[c]),t.clear(),this.fsQuad.render(t),this.separableBlurMaterials[c].uniforms.colorTexture.value=this.renderTargetsHorizontal[c].texture,this.separableBlurMaterials[c].uniforms.direction.value=Jn.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[c]),t.clear(),this.fsQuad.render(t),a=this.renderTargetsVertical[c];this.fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this.fsQuad.render(t),this.fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,s&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(i),this.fsQuad.render(t)),t.setClearColor(this._oldClearColor,this.oldClearAlpha),t.autoClear=o}getSeparableBlurMaterial(t){const e=[];for(let i=0;i<t;i++)e.push(.39894*Math.exp(-.5*i*i/(t*t))/t);return new ye({defines:{KERNEL_RADIUS:t},uniforms:{colorTexture:{value:null},invSize:{value:new it(.5,.5)},direction:{value:new it(.5,.5)},gaussianCoefficients:{value:e}},vertexShader:`varying vec2 vUv;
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
				}`})}getCompositeMaterial(t){return new ye({defines:{NUM_MIPS:t},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`varying vec2 vUv;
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
				}`})}}Jn.BlurDirectionX=new it(1,0);Jn.BlurDirectionY=new it(0,1);const Ee=r=>440*2**((r-69)/12),sn=.015,Qe=1e-4;function X0(r,t=1.6){const e=r.sampleRate,i=Math.max(1,Math.floor(e*t)),n=r.createBuffer(2,i,e);for(let s=0;s<2;s++){const o=n.getChannelData(s);let a=0;for(let l=0;l<i;l++){const h=l/i,u=(1-h)**2.35*Math.exp(-2.15*h),d=Math.random()*2-1;a=a*.78+d*.22,o[l]=a*u*(s===0?1:.92)}const c=s===0?[[.011,.28],[.023,.16],[.041,.09]]:[[.013,.24],[.027,.14],[.047,.08]];for(const[l,h]of c){const u=Math.min(i-1,Math.floor(l*e));o[u]+=h}}return n}function Un(r,t,e,i,n,s,o){const a=Math.max(sn,n),c=r.createGain();return c.gain.setValueAtTime(Qe,e),c.gain.exponentialRampToValueAtTime(Math.max(2e-4,i),e+a),c.gain.setValueAtTime(Math.max(2e-4,i),e+a+s),c.gain.exponentialRampToValueAtTime(Qe,e+a+s+o),c.connect(t),{node:c,end:e+a+s+o}}class Y0{constructor(t,e){this.ctx=t,this.state="menu",this.pending="menu",this.musicMuted=!1,this.ready=!1,this.bpm=72,this.targetBpm=72,this.step=0,this.nextTime=0,this.fade=1,this.fadeTarget=1,this.lookAhead=.16,this.voices=0,this.maxVoices=16,this.out=t.createGain(),this.out.gain.value=Qe,this.dry=t.createGain(),this.dry.gain.value=.72,this.wet=t.createGain(),this.wet.gain.value=.28,this.hall=t.createConvolver(),this.hall.buffer=X0(t,1.6),this.eqLow=t.createBiquadFilter(),this.eqLow.type="lowshelf",this.eqLow.frequency.value=180,this.eqLow.gain.value=1.2,this.eqHigh=t.createBiquadFilter(),this.eqHigh.type="highshelf",this.eqHigh.frequency.value=4200,this.eqHigh.gain.value=.4,this.comp=t.createDynamicsCompressor(),this.comp.threshold.value=-22,this.comp.knee.value=16,this.comp.ratio.value=3.2,this.comp.attack.value=.01,this.comp.release.value=.18,this.limit=t.createDynamicsCompressor(),this.limit.threshold.value=-6,this.limit.knee.value=4,this.limit.ratio.value=12,this.limit.attack.value=.003,this.limit.release.value=.08,this.dry.connect(this.eqLow),this.wet.connect(this.hall),this.hall.connect(this.eqLow),this.eqLow.connect(this.eqHigh),this.eqHigh.connect(this.comp),this.comp.connect(this.limit),this.limit.connect(this.out),this.out.connect(e),this.bed={cello:this._makeBed("cello"),violin:this._makeBed("violin"),pad:this._makeBed("pad")},this._applyBed("menu",!0),this.ready=!0}setMuted(t){this.musicMuted=!!t,this._syncOut()}setState(t){!t||t===this.state||(this.state=t,this.pending=t,this.step=0,this.nextTime=this.ctx?this.ctx.currentTime+.04:0,this.fade=.35,this.fadeTarget=1,this._applyBed(this.state,!1))}tick(){if(!this.ready||!this.ctx)return;const t=this.ctx.currentTime;if(this.bpm+=(this.targetBpm-this.bpm)*.08,this.fade+=(this.fadeTarget-this.fade)*.12,this._syncOut(),this._updateBeds(t),this.musicMuted)return;this.nextTime<t&&(this.nextTime=t+.03);const e=60/this.bpm/4;for(;this.nextTime<t+this.lookAhead;)this._scheduleStep(this.step,this.nextTime,e),this.nextTime+=e,this.step=(this.step+1)%64}_syncOut(){if(!this.ctx)return;const t=this.ctx.currentTime,e=this.musicMuted?Qe:.28*Math.max(Qe,this.fade);this.out.gain.setTargetAtTime(e,t,.08)}_makeBed(t){const e=this.ctx,i=e.createGain();i.gain.value=Qe;const n=e.createBiquadFilter();n.type="lowpass",n.frequency.value=t==="cello"?520:t==="violin"?2400:1400,n.Q.value=t==="cello"?1.1:.7;const s=e.createGain();s.gain.value=1;const o=[],a=2;for(let u=0;u<a;u++){const d=e.createOscillator();d.type=t==="pad"?"sine":u%2===0?"sawtooth":"triangle",d.frequency.value=110,d.detune.value=(u-.5)*(t==="violin"?7:5);const f=e.createGain();f.gain.value=t==="pad"?.08:.055,d.connect(f),f.connect(s),d.start(),o.push(d)}const c=e.createOscillator();c.type="sine",c.frequency.value=t==="violin"?5.4:4.6;const l=e.createGain();l.gain.value=t==="pad"?1.4:3.2,c.connect(l);for(const u of o)l.connect(u.frequency);c.start(),s.connect(n),n.connect(i),i.connect(this.dry);const h=e.createGain();return h.gain.value=t==="pad"?.42:.26,i.connect(h),h.connect(this.wet),{oscs:o,gain:i,filter:n,lfo:c,lfoGain:l,notes:[50,57]}}_applyBed(t,e){const i=this.ctx.currentTime,n=e?.02:.55,s=(o,a,c,l,h)=>{o.notes=a,a.forEach((u,d)=>{o.oscs[d]&&o.oscs[d].frequency.setTargetAtTime(Ee(u),i,.12)}),o.gain.gain.setTargetAtTime(c,i,n),o.filter.frequency.setTargetAtTime(l,i,n),o.lfo.frequency.setTargetAtTime(h,i,.3)};t==="combat"?(this.targetBpm=136,s(this.bed.cello,[38,45],.055,680,6.2),s(this.bed.violin,[62,69],.035,2800,6.4),s(this.bed.pad,[50,57],.018,1200,3.2)):t==="cruise"?(this.targetBpm=84,s(this.bed.cello,[38,45],.05,540,4.8),s(this.bed.violin,[62,66],.042,2300,5.3),s(this.bed.pad,[50,57],.024,1100,3.4)):t==="docked"?(this.targetBpm=68,s(this.bed.cello,[41,48],.038,480,4.2),s(this.bed.violin,[65,68],.024,1900,4.8),s(this.bed.pad,[53,60],.036,980,2.8)):(this.targetBpm=72,s(this.bed.cello,[38,45],.042,500,4.4),s(this.bed.violin,[62,69],.03,2100,5),s(this.bed.pad,[50,57],.03,1050,3))}_updateBeds(t){const e=.94+Math.sin(t*.35)*.06;this.bed.violin.gain.gain.setTargetAtTime((this.state==="cruise"?.042:this.state==="combat"?.035:.026)*e*this.fade,t,.2)}_scheduleStep(t,e,i){const n=Math.floor(t/16),s=t%16;this.state==="combat"?this._combatStep(s,n,e,i):this.state==="cruise"?this._cruiseStep(s,n,e,i):this.state==="docked"?this._dockedStep(s,n,e,i):this._menuStep(t,s,n,e,i)}_menuStep(t,e,i,n,s){const o=[38,38,45,41,38,36,41,45];e%4===0&&this.cello(Ee(o[(i*4+e/4)%o.length]),n,s*3.6,.055,!1);const a=[[0,62,6],[8,69,6],[16,65,4],[22,64,3],[26,62,8],[36,57,4],[40,62,6],[48,69,4],[52,72,6],[60,69,4]];for(const[c,l,h]of a)c===t&&this.horn(Ee(l),n,s*h,.045);e===0&&i%2===0&&this.timpani(n,.05),e%2===0&&this.harp(Ee([74,77,81,77,74,69,72,77][(e/2+i)%8]),n,.032),e===0&&this.violin(Ee([69,72,74,77][i%4]),n,s*14,.028)}_cruiseStep(t,e,i,n){const s=[38,38,41,36,38,43,41,36];t%2===0&&this.cello(Ee(s[(e+Math.floor(t/8))%s.length]),i,n*1.8,.05,!1),t===0&&this.violin(Ee([69,72,74,72][e%4]),i,n*15,.028);const a=[62,0,69,0,65,64,62,0,57,0,62,65,69,0,72,69][t];a&&this.horn(Ee(a),i,n*(t%4===0?3.2:1.6),.04),t===0&&this.timpani(i,.04),t===8&&e%2===1&&this.timpani(i,.028),t%4===2&&this.harp(Ee(74+(e+t)%5),i,.024)}_combatStep(t,e,i,n){const s=[38,38,45,38,41,38,36,33,38,38,45,41,43,41,36,33];this.cello(Ee(s[t]),i,n*.82,.058,!0),(t===0||t===8)&&this.horn(Ee(t===0?62:65),i,n*1.4,.05),(t===4||t===12)&&this.horn(Ee(69),i,n*1.1,.046),t===0&&this.timpani(i,.06),(t===6||t===14)&&this.timpani(i,.036),t%2===1&&this.snare(i,.018+(t===15?.012:0)),t===0&&e%2===0&&this.cymbal(i,.024),t===0&&this.violin(Ee(74+e%3),i,n*7,.026),t===8&&this.violin(Ee(77-e%2),i,n*7,.024)}_dockedStep(t,e,i,n){t===0&&this.cello(Ee([41,41,36,43][e%4]),i,n*14,.04,!1),t===0&&this.violin(Ee([65,68,67,72][e%4]),i,n*15,.02);const s=[72,77,80,77,72,68,72,75];t%2===0&&this.harp(Ee(s[(t/2+e)%s.length]),i,.026),(t===4||t===12)&&this.celesta(Ee(84+e%3),i,.02),t===0&&e%4===0&&this.horn(Ee(60),i,n*10,.024)}_canVoice(){return this.voices>=this.maxVoices?!1:(this.voices+=1,!0)}_releaseVoice(t,e){const i=Math.max(.05,(e-this.ctx.currentTime)*1e3+40);setTimeout(()=>{this.voices=Math.max(0,this.voices-1);try{t.disconnect()}catch{}},i)}_stopAfter(t,e){const i=e+.02;try{t.stop(i)}catch{}}_route(t,e){if(t.connect(this.dry),e>0){const i=this.ctx.createGain();i.gain.value=e,t.connect(i),i.connect(this.wet)}}cello(t,e,i,n,s){if(!this._canVoice())return;const o=this.ctx,a=o.createGain(),c=o.createBiquadFilter();c.type="lowpass",c.frequency.setValueAtTime(s?900:480,e),c.Q.value=1.3;const l=o.createBiquadFilter();l.type="peaking",l.frequency.value=280,l.Q.value=1.4,l.gain.value=2.2;const h=Math.max(sn,s?.02:.09),u=Un(o,a,e,n,h,Math.max(.02,i-h-.12),.12);for(let g=0;g<2;g++){const v=o.createOscillator();v.type=g===1?"triangle":"sawtooth",v.frequency.setValueAtTime(t,e),v.detune.value=(g-.5)*7;const m=o.createGain();m.gain.value=g===1?.22:.14,v.connect(m),m.connect(c),v.start(e),this._stopAfter(v,u.end)}const d=o.createOscillator();d.frequency.value=s?6.1:4.8;const f=o.createGain();f.gain.value=s?1.6:2.6,d.connect(f),f.connect(c.frequency),d.start(e),this._stopAfter(d,u.end),c.connect(l),l.connect(u.node),this._route(a,.28),this._releaseVoice(a,u.end+.04)}violin(t,e,i,n){if(!this._canVoice())return;const s=this.ctx,o=s.createGain(),a=s.createBiquadFilter();a.type="lowpass",a.frequency.setValueAtTime(1800,e),a.frequency.linearRampToValueAtTime(2600,e+.25);const c=Un(s,o,e,n,.2,Math.max(.05,i-.4),.22);for(let u=0;u<2;u++){const d=s.createOscillator();d.type="sawtooth",d.frequency.setValueAtTime(t,e),d.detune.value=(u-.5)*8;const f=s.createGain();f.gain.value=.1,d.connect(f),f.connect(a),d.start(e),this._stopAfter(d,c.end)}const l=s.createOscillator();l.frequency.value=5.5;const h=s.createGain();h.gain.value=3.4,l.connect(h),h.connect(a.frequency),l.start(e),this._stopAfter(l,c.end),a.connect(c.node),this._route(o,.34),this._releaseVoice(o,c.end+.04)}horn(t,e,i,n){if(!this._canVoice())return;const s=this.ctx,o=s.createGain(),a=s.createBiquadFilter();a.type="lowpass",a.frequency.setValueAtTime(420,e),a.frequency.exponentialRampToValueAtTime(1750,e+.09),a.frequency.exponentialRampToValueAtTime(780,e+i),a.Q.value=.9;const c=Un(s,o,e,n,.05,Math.max(.04,i-.16),.14),l=s.createOscillator();l.type="sawtooth",l.frequency.setValueAtTime(t,e);const h=s.createOscillator();h.type="triangle",h.frequency.setValueAtTime(t,e),h.detune.value=6;const u=s.createGain();u.gain.value=.16;const d=s.createGain();d.gain.value=.05,l.connect(u),h.connect(d),u.connect(a),d.connect(a),a.connect(c.node),l.start(e),h.start(e),this._stopAfter(l,c.end),this._stopAfter(h,c.end),this._route(o,.3),this._releaseVoice(o,c.end+.04)}timpani(t,e){if(!this._canVoice())return;const i=this.ctx,n=i.createGain(),s=i.createOscillator();s.type="sine",s.frequency.setValueAtTime(92,t),s.frequency.exponentialRampToValueAtTime(46,t+.28);const o=Un(i,n,t,e,sn,.04,.55);s.connect(o.node);const a=i.createBufferSource(),c=Math.floor(i.sampleRate*.12),l=i.createBuffer(1,c,i.sampleRate),h=l.getChannelData(0);for(let f=0;f<c;f++)h[f]=(Math.random()*2-1)*(1-f/c);a.buffer=l;const u=i.createGain();u.gain.setValueAtTime(Qe,t),u.gain.exponentialRampToValueAtTime(Math.max(2e-4,e*.22),t+sn),u.gain.exponentialRampToValueAtTime(Qe,t+.12);const d=i.createBiquadFilter();d.type="lowpass",d.frequency.value=280,a.connect(d),d.connect(u),u.connect(n),s.start(t),a.start(t),this._stopAfter(s,o.end),a.stop(t+.16),this._route(n,.42),this._releaseVoice(n,o.end+.04)}snare(t,e){if(!this._canVoice())return;const i=this.ctx,n=i.createGain(),s=i.createBufferSource(),o=Math.floor(i.sampleRate*.1),a=i.createBuffer(1,o,i.sampleRate),c=a.getChannelData(0);for(let u=0;u<o;u++)c[u]=(Math.random()*2-1)*(1-u/o)**1.4;s.buffer=a;const l=i.createBiquadFilter();l.type="bandpass",l.frequency.value=1800,l.Q.value=.7;const h=i.createGain();h.gain.setValueAtTime(Qe,t),h.gain.exponentialRampToValueAtTime(Math.max(2e-4,e),t+sn),h.gain.exponentialRampToValueAtTime(Qe,t+.1),s.connect(l),l.connect(h),h.connect(n),s.start(t),s.stop(t+.13),this._route(n,.26),this._releaseVoice(n,t+.18)}cymbal(t,e){if(!this._canVoice())return;const i=this.ctx,n=i.createGain(),s=i.createBufferSource(),o=Math.floor(i.sampleRate*.7),a=i.createBuffer(1,o,i.sampleRate),c=a.getChannelData(0);for(let u=0;u<o;u++)c[u]=(Math.random()*2-1)*(1-u/o)**.7;s.buffer=a;const l=i.createBiquadFilter();l.type="highpass",l.frequency.value=4200;const h=i.createGain();h.gain.setValueAtTime(Qe,t),h.gain.exponentialRampToValueAtTime(Math.max(2e-4,e),t+.04),h.gain.exponentialRampToValueAtTime(Qe,t+.68),s.connect(l),l.connect(h),h.connect(n),s.start(t),s.stop(t+.72),this._route(n,.46),this._releaseVoice(n,t+.78)}harp(t,e,i){if(!this._canVoice())return;const n=this.ctx,s=n.createGain(),o=n.createOscillator();o.type="triangle",o.frequency.setValueAtTime(t,e);const a=n.createOscillator();a.type="sine",a.frequency.setValueAtTime(t*2,e);const c=Un(n,s,e,i,sn,.02,.42),l=n.createGain();l.gain.value=.12,o.connect(c.node),a.connect(l),l.connect(c.node),o.start(e),a.start(e),this._stopAfter(o,c.end),this._stopAfter(a,c.end),this._route(s,.34),this._releaseVoice(s,c.end+.04)}celesta(t,e,i){if(!this._canVoice())return;const n=this.ctx,s=n.createGain(),o=n.createOscillator();o.type="sine",o.frequency.setValueAtTime(t,e);const a=n.createOscillator();a.type="sine",a.frequency.setValueAtTime(t*3.01,e);const c=Un(n,s,e,i,sn,.03,.5),l=n.createGain();l.gain.value=.14,o.connect(c.node),a.connect(l),l.connect(c.node),o.start(e),a.start(e),this._stopAfter(o,c.end),this._stopAfter(a,c.end),this._route(s,.38),this._releaseVoice(s,c.end+.04)}}const Hc="lunar-drop-2088-audio",Gc="lunar-drop-2088-mute",fr=["all","sfx","muted"];function q0(){const r=localStorage.getItem(Hc);return fr.includes(r)?r:localStorage.getItem(Gc)==="1"?"muted":"all"}class $0{constructor(){this.ctx=null,this.master=null,this.mode=q0(),this.muted=this.mode==="muted",this.engineGain=null,this.hissGain=null,this.musicGain=null,this.score=null}get musicOn(){return this.mode==="all"}label(){return this.mode==="sfx"?"SFX":this.mode==="muted"?"MUTED":"AUDIO"}toastText(){return this.mode==="sfx"?"AUDIO: SFX ONLY":this.mode==="muted"?"AUDIO: MUTED":"AUDIO: MUSIC + SFX"}ensure(){if(this.ctx){this.ctx.state==="suspended"&&this.ctx.resume(),this._syncGains();return}const t=window.AudioContext||window.webkitAudioContext;if(!t)return;const e=new t;this.ctx=e;const i=e.createGain();i.gain.value=this.muted?0:.72;const n=e.createDynamicsCompressor();n.threshold.value=-18,n.knee.value=14,n.ratio.value=3.4,n.attack.value=.008,n.release.value=.16;const s=e.createDynamicsCompressor();s.threshold.value=-3,s.knee.value=2,s.ratio.value=16,s.attack.value=.002,s.release.value=.06,i.connect(n),n.connect(s),s.connect(e.destination),this.master=i,this.comp=n,this.limit=s;const o=e.sampleRate*2,a=e.createBuffer(1,o,e.sampleRate),c=a.getChannelData(0);let l=0;for(let v=0;v<o;v++){const m=Math.random()*2-1;l=(l+.02*m)/1.02,c[v]=l*3.2}const h=e.createBufferSource();h.buffer=a,h.loop=!0;const u=e.createBiquadFilter();u.type="lowpass",u.frequency.value=220,this.engineGain=e.createGain(),this.engineGain.gain.value=0,h.connect(u),u.connect(this.engineGain),this.engineGain.connect(i);const d=e.createBufferSource();d.buffer=a,d.loop=!0;const f=e.createBiquadFilter();f.type="bandpass",f.frequency.value=1400,f.Q.value=.6,this.hissGain=e.createGain(),this.hissGain.gain.value=0,d.connect(f),f.connect(this.hissGain),this.hissGain.connect(i);const g=e.createOscillator();g.type="sine",g.frequency.value=42,this.subGain=e.createGain(),this.subGain.gain.value=0,g.connect(this.subGain),this.subGain.connect(i),this.musicGain=e.createGain(),this.musicGain.gain.value=this.musicOn?.28:1e-4,this.musicGain.connect(i);try{this.score=new Y0(e,this.musicGain),this.score.setMuted(!this.musicOn)}catch(v){console.warn("Orchestral score failed to start",v),this.score=null}h.start(),d.start(),g.start(),e.state==="suspended"&&e.resume()}unlock(){if(this.ensure(),this.ctx&&this.ctx.state==="suspended"){const t=this.ctx.resume();t&&typeof t.catch=="function"&&t.catch(()=>{})}}cycle(){this.unlock();const t=fr.indexOf(this.mode);return this.mode=fr[(t+1)%fr.length],this.muted=this.mode==="muted",localStorage.setItem(Hc,this.mode),localStorage.setItem(Gc,this.muted?"1":"0"),this._syncGains(),this.muted||this.unlock(),this.mode}toggle(){return this.cycle()==="muted"}_syncGains(){if(!this.ctx)return;const t=this.ctx.currentTime;this.master&&this.master.gain.setTargetAtTime(this.muted?0:.72,t,.04),this.musicGain&&this.musicGain.gain.setTargetAtTime(this.musicOn&&!this.muted?.28:1e-4,t,.08),this.score&&this.score.setMuted(!this.musicOn||this.muted)}setMusicState(t){this.score&&this.score.setState(t)}engine(t,e){if(!this.ctx||!this.engineGain)return;const i=this.ctx.currentTime;this.engineGain.gain.setTargetAtTime(Math.max(0,t)*.14,i,.08),this.subGain.gain.setTargetAtTime(Math.max(0,t)*.07,i,.08),this.hissGain.gain.setTargetAtTime(Math.min(.03,e*25e-5),i,.1)}tick(){this.ctx&&this.score&&this.score.tick()}tone(t,e,i,n,s){if(!this.ctx||this.muted)return;const o=this.ctx.currentTime,a=this.ctx.createOscillator();a.type=i,a.frequency.setValueAtTime(t,o);const c=this.ctx.createBiquadFilter();c.type="lowpass",c.frequency.setValueAtTime(s,o);const l=this.ctx.createGain();l.gain.setValueAtTime(1e-4,o),l.gain.exponentialRampToValueAtTime(Math.max(2e-4,n),o+.02),l.gain.exponentialRampToValueAtTime(1e-4,o+e),a.connect(c),c.connect(l),l.connect(this.master),a.start(o),a.stop(o+e+.03)}blip(t,e,i){this.tone(t,e,"triangle",i,2400)}plasma(){if(!this.ctx||this.muted)return;const t=this.ctx.currentTime,e=this.ctx.createOscillator();e.type="sawtooth",e.frequency.setValueAtTime(520,t),e.frequency.exponentialRampToValueAtTime(90,t+.12);const i=this.ctx.createBufferSource(),n=Math.floor(this.ctx.sampleRate*.12),s=this.ctx.createBuffer(1,n,this.ctx.sampleRate),o=s.getChannelData(0);for(let l=0;l<n;l++)o[l]=(Math.random()*2-1)*(1-l/n);i.buffer=s;const a=this.ctx.createGain();a.gain.setValueAtTime(1e-4,t),a.gain.exponentialRampToValueAtTime(.07,t+.016),a.gain.exponentialRampToValueAtTime(1e-4,t+.14);const c=this.ctx.createBiquadFilter();c.type="highpass",c.frequency.value=200,e.connect(a),i.connect(c),c.connect(a),a.connect(this.master),e.start(t),i.start(t),e.stop(t+.15),i.stop(t+.15)}missile(){if(!this.ctx||this.muted)return;const t=this.ctx.currentTime,e=this.ctx.createOscillator();e.type="sawtooth",e.frequency.setValueAtTime(140,t),e.frequency.exponentialRampToValueAtTime(640,t+.28);const i=this.ctx.createGain();i.gain.setValueAtTime(1e-4,t),i.gain.exponentialRampToValueAtTime(.08,t+.04),i.gain.exponentialRampToValueAtTime(1e-4,t+.4);const n=this.ctx.createBiquadFilter();n.type="lowpass",n.frequency.setValueAtTime(400,t),n.frequency.linearRampToValueAtTime(1800,t+.28),e.connect(n),n.connect(i),i.connect(this.master),e.start(t),e.stop(t+.42)}lock(){this.blip(1320,.07,.04),setTimeout(()=>this.blip(1760,.09,.045),70)}distress(){this.tone(880,.16,"sine",.05,2e3),setTimeout(()=>this.tone(660,.22,"sine",.05,2e3),170)}touchdown(){if(!this.ctx||this.muted)return;const t=this.ctx.currentTime,e=this.ctx.createOscillator();e.type="sine",e.frequency.setValueAtTime(92,t),e.frequency.exponentialRampToValueAtTime(38,t+.28);const i=this.ctx.createGain();i.gain.setValueAtTime(1e-4,t),i.gain.exponentialRampToValueAtTime(.12,t+.018),i.gain.exponentialRampToValueAtTime(1e-4,t+.36),e.connect(i),i.connect(this.master),e.start(t),e.stop(t+.38),this.tone(140,.08,"triangle",.03,400)}explosion(){if(!this.ctx||this.muted)return;const t=this.ctx.currentTime,e=Math.floor(this.ctx.sampleRate*.45),i=this.ctx.createBuffer(1,e,this.ctx.sampleRate),n=i.getChannelData(0);for(let c=0;c<e;c++)n[c]=(Math.random()*2-1)*(1-c/e)**.6;const s=this.ctx.createBufferSource();s.buffer=i;const o=this.ctx.createBiquadFilter();o.type="lowpass",o.frequency.setValueAtTime(1400,t),o.frequency.exponentialRampToValueAtTime(120,t+.4);const a=this.ctx.createGain();a.gain.setValueAtTime(1e-4,t),a.gain.exponentialRampToValueAtTime(.16,t+.018),a.gain.exponentialRampToValueAtTime(1e-4,t+.45),s.connect(o),o.connect(a),a.connect(this.master),s.start(t),s.stop(t+.46)}ui(){this.blip(520,.05,.03)}success(){this.tone(523,.1,"triangle",.05,2200),setTimeout(()=>this.tone(784,.16,"triangle",.05,2200),90)}salvage(){this.tone(360,.12,"sine",.04,1600),setTimeout(()=>this.tone(540,.14,"sine",.04,1800),100)}hit(){this.tone(180,.1,"triangle",.04,600)}genesis(){this.tone(392,.18,"sine",.045,1800),setTimeout(()=>this.tone(523,.2,"triangle",.04,2200),110),setTimeout(()=>this.tone(784,.28,"sine",.038,2600),230),setTimeout(()=>this.tone(1046,.34,"triangle",.03,2800),360)}cutter(){this.tone(1480,.06,"sawtooth",.025,3200)}}const jn=4e3,ms=300,K0=jn/2,Hn=1480,kl=Hn,Z0=Hn+90,Vc=9800,J0=4,j0=2088,qe=256,Q0=1.62,tg=8,eg=2400,ig=860,Li=new A(.846,.31,.433).normalize(),ln=new A(-4600,1680,-5600),ao=1780,Wc="lunar-drop-2088-diff",Ei={easy:{id:"easy",name:"EASY",blurb:"Flight assist, hover on stick release, extra wrecks, generous combat lock",wreckCount:22,wreckFloor:10,autoLevel:9.4,linDampIdle:4.6,linDampMove:.72,vertDamp:2.4,lookSens:.00155,yawRate:1.15,pitchRate:.82,alwaysHover:!0,cushion:28,cushionAlt:14,padAssist:1,padRadius:46,aimAssist:1,lockDot:.42,lockRange:320,enemyDamage:.52,enemyFire:1.35,hardLand:42},standard:{id:"standard",name:"STANDARD",blurb:"Assisted flight with lighter damping and a full combat picture",wreckCount:14,wreckFloor:6,autoLevel:5.2,linDampIdle:2.1,linDampMove:.48,vertDamp:1.1,lookSens:.00205,yawRate:1.28,pitchRate:.92,alwaysHover:!0,cushion:16,cushionAlt:10,padAssist:.62,padRadius:32,aimAssist:.62,lockDot:.62,lockRange:270,enemyDamage:.82,enemyFire:1.08,hardLand:32},veteran:{id:"veteran",name:"VETERAN",blurb:"Manual trim, thinner salvage field, sharper hostile fire",wreckCount:10,wreckFloor:6,autoLevel:2.4,linDampIdle:.55,linDampMove:.32,vertDamp:.22,lookSens:.00235,yawRate:1.38,pitchRate:1.02,alwaysHover:!1,cushion:6,cushionAlt:6,padAssist:.22,padRadius:22,aimAssist:.28,lockDot:.78,lockRange:240,enemyDamage:1,enemyFire:.92,hardLand:24}};function ng(){try{const r=localStorage.getItem(Wc);if(r&&Ei[r])return r}catch{}return"easy"}function sg(r){try{localStorage.setItem(Wc,Ei[r]?r:"easy")}catch{}}const Xc=[{key:"o2",name:"O2",unit:"TANK",blurb:"Pressurized breathing stock for dome life support."},{key:"water",name:"WATER",unit:"DRUM",blurb:"Bulk colony life-support trade commodity. Ice melt, hydroponics, drinking stores."},{key:"he3",name:"HE-3",unit:"CELL",blurb:"Fusion fuel cells. Salvaged cells also top off ship power when recovered."},{key:"ice",name:"ICE",unit:"CRYSTAL",blurb:"Rare exotic crystalline mission/power cores pulled from surface wrecks. Not water."},{key:"meds",name:"MED-POD",unit:"CASE",blurb:"Trauma kits. A recovered pod auto-patches hull plating."},{key:"titanium",name:"TITANIUM",unit:"ALLOY",blurb:"Structural alloy stripped from crashed hulls. High trade value at mines and ports."},{key:"shield",name:"SHIELD",unit:"CORE",blurb:"Barrier cores. Recovering one recharges the dropship shield."},{key:"relic",name:"RELIC",unit:"TECH",blurb:"Pre-collapse avionics and survey tech. Rare, valuable, sold intact."},{key:"genesis",name:"GENESIS",unit:"CRYSTAL",blurb:"Rare gold-emerald colony core. Install at a dome to permanently stabilize it."}],Fn=Xc.map(r=>r.key),rg={o2:24,water:38,he3:96,ice:160,meds:72,titanium:88,shield:124,relic:210,genesis:420},og={o2:34,water:54,he3:128,ice:220,meds:98,titanium:118,shield:168,relic:280,genesis:640},Yc=[260,440,700,1040,1480],ag=[{key:"thrusters",name:"THRUSTERS",blurb:"Engine thrust, boost, and hover authority"},{key:"armor",name:"ARMOR",blurb:"Hull plating and hard-landing tolerance"},{key:"shields",name:"SHIELDS",blurb:"Barrier capacity and recharge rate"},{key:"weapons",name:"WEAPONS",blurb:"Pulse rate, plasma yield, missile tubes, EMP reach"},{key:"cargo",name:"CARGO BAY",blurb:"Pressurized hold volume"},{key:"tractor",name:"TRACTOR",blurb:"Salvage beam reach and couple speed"}],cn=[{id:1,key:"pulse",name:"PULSE",blurb:"Rapid autocannon · unlimited",interval:.09,heat:.028,damage:5.4,speed:280,life:1.15,radius:3.4,color:[1.4,2.2,2.6]},{id:2,key:"plasma",name:"PLASMA",blurb:"Twin heavy bolts · burst damage",interval:.22,heat:.11,damage:16,speed:210,life:1.45,radius:2.6,color:[.45,2.4,3.2]},{id:3,key:"missile",name:"MISSILE",blurb:"Homing micro-missiles",interval:.48,heat:0,damage:38,speed:52,life:4.4,radius:4.2,color:[2.2,1.1,.35]},{id:4,key:"emp",name:"EMP PULSE",blurb:"Radial shockwave · stun & clear fire",interval:2.4,heat:.18,damage:22,speed:0,life:.55,radius:38,color:[.7,1.6,2.8]}],Hl=[{key:"hauler",name:"HAULER",loot:{titanium:3,he3:1,ice:1}},{key:"satellite",name:"SAT",loot:{relic:1,titanium:1,ice:1}},{key:"rover",name:"ROVER",loot:{titanium:2,meds:1,he3:1}},{key:"pod",name:"POD",loot:{meds:2,water:2,o2:1}},{key:"crystal",name:"CRYSTAL",loot:{ice:4,relic:1}}];function Gl(){const r={};for(const t of Fn)r[t]=0;return r}function lg(r){let t=0;for(const e of Fn)t+=r[e]||0;return t}function Vl(r,t){return-(r*r+t*t)/(2*Vc)}function Wl(r,t){return Math.hypot(r,t)}function ba(r){let t=r>>>0;return function(){t|=0,t=t+1831565813|0;let i=Math.imul(t^t>>>15,1|t);return i=i+Math.imul(i^i>>>7,61|i)^i,((i^i>>>14)>>>0)/4294967296}}function Ve(r,t){let e=Math.imul(r|0,374761393)+Math.imul(t|0,668265263);return e=(e^e>>>13)>>>0,e=Math.imul(e,1274126177),((e^e>>>16)>>>0)/4294967296}function qc(r,t){const e=Math.floor(r),i=Math.floor(t),n=r-e,s=t-i,o=n*n*(3-2*n),a=s*s*(3-2*s),c=Ve(e,i),l=Ve(e+1,i),h=Ve(e,i+1),u=Ve(e+1,i+1);return c+(l-c)*o+(h-c)*a+(c-l-h+u)*o*a}function cg(r,t,e=5){let i=0,n=.5,s=1,o=0;for(let a=0;a<e;a++)i+=n*qc(r*s,t*s),o+=n,s*=2,n*=.5;return i/o}function hg(r,t){let e=0,i=.5,n=1,s=0;for(let o=0;o<4;o++){const a=1-Math.abs(qc(r*n,t*n)*2-1);e+=i*a*a,s+=i,n*=2.03,i*=.5}return e/s}function Gn(r,t,e){const i=Math.max(0,Math.min(1,(e-r)/(t-r||1)));return i*i*(3-2*i)}function It(r,t,e){return Math.max(t,Math.min(e,r))}function li(r,t,e){return r+(t-r)*e}function ug(){const r=new Ge,t=new Ht({color:4862e3,metalness:.72,roughness:.34,emissive:3805200,emissiveIntensity:.55}),e=new Ht({color:1316894,metalness:.6,roughness:.45}),i=new Q(new Ts(.95,1),t);i.castShadow=!0;const n=new Q(new se(.55,12,10),e);n.scale.set(1.1,.55,1.2),n.position.y=-.35;const s=new Q(new se(.26,12,12),new Ft({color:new Z(2.6,.22,.16),toneMapped:!1}));s.position.set(0,.08,-.72);const o=new Q(new pi(.3,.04,8,16),new Ht({color:9056304,metalness:.5,roughness:.4,emissive:6688784,emissiveIntensity:.8}));o.position.copy(s.position);const a=new Q(new pi(1.62,.07,8,24),new Ht({color:9081758,metalness:.82,roughness:.28}));a.rotation.x=Math.PI/2;const c=new Q(new ht(2.8,.04,.16),new Ht({color:6976384,metalness:.7,roughness:.35}));c.position.y=.55;const l=c.clone();l.rotation.y=Math.PI/2;const h=new Q(new ht(.12,.12,.7),e);h.position.set(-.55,-.15,-.7);const u=h.clone();u.position.x=.55;const d=new Q(new se(.16,8,8),new Ft({color:new Z(1.4,.28,.12),toneMapped:!1}));d.position.y=-.72;const f=new Q(new ht(.08,.55,.7),t);f.position.set(0,.55,.55),r.add(i,n,s,o,a,c,l,h,u,d,f);const g=new Q(new se(1.85,12,10),new Ft({color:new Z(1.6,.18,.12),transparent:!0,opacity:.28,blending:we,depthWrite:!1,toneMapped:!1}));r.add(g);const v=new Q(new se(.28,8,8),new Ft({color:new Z(2.4,.25,.15),toneMapped:!1}));return v.position.y=1.7,r.add(v),r.scale.setScalar(1.7),r.userData.ring=a,r.userData.rotorA=c,r.userData.rotorB=l,r.userData.eye=s,r.userData.halo=g,r}function dg(){const r=new Ge,t=new Ht({color:6963254,metalness:.66,roughness:.4,emissive:2756620,emissiveIntensity:.4}),e=new Ht({color:2761248,metalness:.55,roughness:.46}),i=new Q(new ht(3.1,.62,4.4),t);i.castShadow=!0;const n=new Q(new ht(1.1,.38,3.2),e);n.position.y=.42;const s=new Q(new Pi(.55,1.5,6),e);s.rotation.x=-Math.PI/2,s.position.set(0,-.04,-2.85);const o=new Q(new ht(5.6,.07,1.35),e);o.position.set(0,0,.35);const a=new Q(new Jt(.28,.32,1.6,10),t);a.rotation.x=Math.PI/2,a.position.set(-1.7,-.12,.6);const c=a.clone();c.position.x=1.7;const l=new Q(new se(.16,8,8),new Ft({color:new Z(2.4,1.15,.28),toneMapped:!1}));l.position.set(0,.18,-2.95);const h=new Q(new se(.12,8,8),new Ft({color:new Z(2.2,.3,.2),toneMapped:!1}));return h.position.set(0,.28,-1.6),r.add(i,n,s,o,a,c,l,h),r.scale.setScalar(1.18),r}class fg{constructor(t,e){this.scene=t,this.enemies=[],this.bolts=[],this.missiles=[],this.hostile=[],this.aimAssist=1,this.lockDot=.42,this.lockRange=320,this.enemyDamage=.52,this.enemyFire=1.35,this.combatMode=!1,this._tmp=new A,this._tmp2=new A,this._fwd=new A,this._aim=new A;const i=ba(90210);[[220,180],[-260,420],[640,-120],[-480,-360],[300,-560],[-900,420],[860,480],[140,640],[-700,40],[520,760],[-200,-900],[980,120],[-1040,-220],[40,980]].forEach((u,d)=>{const f=d%3===2?"raider":"drone",g=f==="drone"?ug():dg();t.add(g),this.enemies.push({id:f==="drone"?`DRN-${11+d}`:`RDR-${2+d}`,kind:f,mesh:g,x:u[0],z:u[1],y:0,vx:0,vz:0,yaw:i()*Math.PI*2,hp:f==="drone"?64:150,maxHp:f==="drone"?64:150,alive:!0,radius:f==="drone"?3.4:4.2,cooldown:1+i()*2,respawn:0,stun:0,phase:i()*10,home:u.slice(),patrol:u.slice(),orbit:f==="drone"?22:30,aggro:f==="drone"?230:280})});const s=new ht(.14,.14,1.7);this.boltGeo=s;const o=u=>{const d=new Q(s,new Ft({color:u,toneMapped:!1}));return d.visible=!1,d.frustumCulled=!1,t.add(d),{mesh:d,alive:!1,life:0,damage:0,vx:0,vy:0,vz:0,x:0,y:0,z:0,hostile:!1,radius:2.2,kind:"pulse"}};for(let u=0;u<56;u++)this.bolts.push(o(new Z(.7,2.4,3.2)));for(let u=0;u<24;u++)this.hostile.push(o(new Z(2.6,.35,.2)));const a=new Ge,c=new Q(new Jt(.12,.14,1.3,8),new Ht({color:13686494,metalness:.7,roughness:.35}));c.rotation.x=Math.PI/2;const l=new Q(new Pi(.14,.4,8),new Ht({color:16757338,metalness:.4,roughness:.4}));l.rotation.x=-Math.PI/2,l.position.z=-.8;const h=new Q(new Pi(.16,.7,8,1,!0),new Ft({color:new Z(1.6,.7,.25),transparent:!0,opacity:.9,blending:we,depthWrite:!1,side:be,toneMapped:!1}));h.geometry.translate(0,.35,0),h.rotation.x=Math.PI/2,h.position.z=.7,a.add(c,l,h),this.missileProto=a;for(let u=0;u<12;u++){const d=a.clone(!0);d.visible=!1,t.add(d),this.missiles.push({mesh:d,alive:!1,life:0,x:0,y:0,z:0,vx:0,vy:0,vz:0,speed:40,target:null,damage:40})}this.empFlash=new Q(new se(1,20,14),new Ft({color:new Z(.55,1.6,2.6),transparent:!0,opacity:0,blending:we,depthWrite:!1,side:Ie,toneMapped:!1})),this.empFlash.visible=!1,t.add(this.empFlash),this.empT=0}applyDifficulty(t,e){this.aimAssist=t.aimAssist,this.lockDot=e?Math.min(t.lockDot,.28):t.lockDot,this.lockRange=e?t.lockRange+40:t.lockRange,this.enemyDamage=t.enemyDamage,this.enemyFire=t.enemyFire,this.combatMode=e}_alloc(t){for(let e=0;e<t.length;e++)if(!t[e].alive)return t[e];return null}_aimDir(t,e,i){if(this._fwd.set(0,0,-1).applyQuaternion(t.group.quaternion),this._aim.copy(this._fwd),!e||!e.alive||i<=0)return this._aim;this._tmp.set(e.x-t.group.position.x,e.y-t.group.position.y,e.z-t.group.position.z);const o=(this._tmp.length()||1)/240;this._tmp.x+=(e.vx||0)*o,this._tmp.z+=(e.vz||0)*o,this._tmp.normalize();const a=this.combatMode?Math.min(1,i+.28):i;return this._aim.lerp(this._tmp,a*(this.combatMode?.94:.82)).normalize(),this._aim}firePulse(t,e,i){const n=cn[0],s=this._aimDir(t,i,this.aimAssist),o=this._alloc(this.bolts);o&&(t.muzzle(Math.random()>.5?1:0,this._tmp),o.alive=!0,o.life=n.life,o.damage=e,o.radius=n.radius+(this.combatMode?.8:0),o.kind="pulse",o.x=this._tmp.x,o.y=this._tmp.y,o.z=this._tmp.z,o.vx=s.x*n.speed+t.velocity.x,o.vy=s.y*n.speed+t.velocity.y,o.vz=s.z*n.speed+t.velocity.z,o.mesh.material.color.setRGB(n.color[0],n.color[1],n.color[2]),o.mesh.scale.set(.7,.7,.85),o.mesh.visible=!0,o.mesh.position.set(o.x,o.y,o.z))}firePlasma(t,e,i){const n=cn[1],s=this._aimDir(t,i,this.aimAssist*.85);for(let o=0;o<2;o++){const a=this._alloc(this.bolts);if(!a)return;t.muzzle(o,this._tmp),a.alive=!0,a.life=n.life,a.damage=e,a.radius=n.radius+(this.combatMode?.5:0),a.kind="plasma",a.x=this._tmp.x,a.y=this._tmp.y,a.z=this._tmp.z,a.vx=s.x*n.speed+t.velocity.x,a.vy=s.y*n.speed+t.velocity.y,a.vz=s.z*n.speed+t.velocity.z,a.mesh.material.color.setRGB(n.color[0],n.color[1],n.color[2]),a.mesh.scale.set(1.35,1.35,1.25),a.mesh.visible=!0,a.mesh.position.set(a.x,a.y,a.z)}}fireMissile(t,e,i){const n=this._alloc(this.missiles);return n?(this._tmp.copy(t.missileLocal).applyQuaternion(t.group.quaternion).add(t.group.position),this._fwd.set(0,0,-1).applyQuaternion(t.group.quaternion),n.alive=!0,n.life=4.6,n.damage=i,n.target=e&&e.alive?e:this.nearestHostile(t,280),n.x=this._tmp.x,n.y=this._tmp.y,n.z=this._tmp.z,n.speed=52,n.vx=this._fwd.x*52+t.velocity.x,n.vy=this._fwd.y*52+t.velocity.y,n.vz=this._fwd.z*52+t.velocity.z,n.mesh.visible=!0,n.mesh.position.set(n.x,n.y,n.z),!0):!1}fireEmp(t,e,i){const n=t.group.position,s=[];for(const o of this.enemies){if(!o.alive)continue;const a=Math.hypot(o.x-n.x,o.y-n.y,o.z-n.z);if(a>i)continue;const c=1-a/i;o.hp-=e*(.45+c*.7),o.stun=2.4+c*1.4,s.push(o)}for(const o of this.hostile){if(!o.alive)continue;Math.hypot(o.x-n.x,o.y-n.y,o.z-n.z)<i*1.05&&(o.alive=!1,o.mesh.visible=!1)}return this.empFlash.visible=!0,this.empFlash.position.copy(n),this.empFlash.scale.setScalar(2),this.empFlash.material.opacity=.28,this.empT=.38,this._empRadius=i,s}fireHostile(t,e){const i=this._alloc(this.hostile);if(!i)return;i.alive=!0,i.life=2.4,i.damage=(t.kind==="drone"?8:13)*this.enemyDamage,i.radius=2.4,i.x=t.x,i.y=t.y,i.z=t.z,this._tmp.set(e.x-t.x,e.y-t.y,e.z-t.z);const n=this._tmp.length()||1,s=t.kind==="drone"?78:64;i.vx=this._tmp.x/n*s,i.vy=this._tmp.y/n*s,i.vz=this._tmp.z/n*s,i.mesh.visible=!0,i.mesh.scale.set(1,1,1)}nearestHostile(t,e=420){let i=null,n=e;for(const s of this.enemies){if(!s.alive)continue;const o=Math.hypot(s.x-t.group.position.x,s.y-t.group.position.y,s.z-t.group.position.z);o<n&&(n=o,i=s)}return i}update(t,e,i,n,s,o){const a=performance.now()*.001;if(this.empT>0){this.empT-=t;const l=1-Math.max(0,this.empT)/.45;this.empFlash.scale.setScalar(2+l*(this._empRadius||36)),this.empFlash.material.opacity=Math.max(0,this.empT/.45)*.5,this.empT<=0&&(this.empFlash.visible=!1)}if(o)for(const l of this.enemies){if(!l.alive){if(l.respawn-=t,l.respawn<=0){l.alive=!0,l.hp=l.maxHp,l.stun=0;const P=Math.random()*Math.PI*2,b=250+Math.random()*900;l.x=Math.cos(P)*b,l.z=Math.sin(P)*b,l.patrol[0]=l.x,l.patrol[1]=l.z,l.mesh.visible=!0}continue}if(l.stun>0){l.stun-=t,l.vx=0,l.vz=0,l.mesh.position.set(l.x,l.y,l.z),l.mesh.rotation.z=Math.sin(a*18)*.25;continue}l.mesh.rotation.z*=.9;const h=e.group.position.x-l.x,u=e.group.position.z-l.z,d=Math.hypot(h,u);let f,g;if(d<l.aggro&&!e.dead){const P=Math.atan2(h,u)+a*(l.kind==="drone"?.7:.35)+l.phase,b=d<l.orbit+8?l.orbit:d*.65;f=e.group.position.x-Math.sin(P)*b,g=e.group.position.z-Math.cos(P)*b,l.cooldown-=t,l.cooldown<=0&&d<l.aggro*.85&&(l.cooldown=(l.kind==="drone"?1.35:1.8)*this.enemyFire,this.fireHostile(l,e.group.position))}else f=l.patrol[0]+Math.sin(a*.25+l.phase)*40,g=l.patrol[1]+Math.cos(a*.22+l.phase)*40;const v=f-l.x,m=g-l.z,p=Math.hypot(v,m)||1,_=l.kind==="drone"?26:18;l.vx=v/p*_,l.vz=m/p*_,l.x+=l.vx*t,l.z+=l.vz*t,l.yaw=Math.atan2(v,m);const E=i.heightAt(l.x,l.z),y=l.kind==="drone"?24+Math.sin(a*1.5+l.phase)*2.4:12+Math.sin(a*.8+l.phase)*1.1;if(l.y=E+y,l.mesh.position.set(l.x,l.y,l.z),l.mesh.rotation.y=l.yaw,l.mesh.userData.ring&&(l.mesh.userData.ring.rotation.z+=t*2.4),l.mesh.userData.rotorA&&(l.mesh.userData.rotorA.rotation.y+=t*14,l.mesh.userData.rotorB.rotation.y+=t*14),l.mesh.userData.eye){const P=1.8+Math.sin(a*8+l.phase)*.7;l.mesh.userData.eye.material.color.setRGB(P,.18,.12)}}else for(const l of this.enemies)l.alive&&(l.mesh.position.set(l.x,l.y,l.z),l.mesh.userData.ring&&(l.mesh.userData.ring.rotation.z+=t));const c=[this.bolts,this.hostile];for(const l of c)for(const h of l)if(h.alive){if(h.life-=t,h.x+=h.vx*t,h.y+=h.vy*t,h.z+=h.vz*t,h.life<=0||h.y<i.heightAt(h.x,h.z)+.3){h.alive=!1,h.mesh.visible=!1;continue}if(h.mesh.position.set(h.x,h.y,h.z),h.mesh.lookAt(h.x+h.vx,h.y+h.vy,h.z+h.vz),l===this.bolts)for(const u of this.enemies){if(!u.alive)continue;const d=(h.radius||2.2)+u.radius*.35;if((u.x-h.x)**2+(u.y-h.y)**2+(u.z-h.z)**2<d*d){u.hp-=h.damage,h.alive=!1,h.mesh.visible=!1,u.hp<=0?(u.alive=!1,u.mesh.visible=!1,u.respawn=36,n(u)):n(null,u);break}}else e.dead||(e.group.position.x-h.x)**2+(e.group.position.y-h.y)**2+(e.group.position.z-h.z)**2<3.1*3.1&&(h.alive=!1,h.mesh.visible=!1,s(h.damage,h))}for(const l of this.missiles){if(!l.alive)continue;if(l.life-=t,l.speed=Math.min(128,l.speed+54*t),(!l.target||!l.target.alive)&&this.combatMode&&(l.target=this.nearestHostile(e,300)),l.target&&l.target.alive){this._tmp.set(l.target.x-l.x,l.target.y-l.y,l.target.z-l.z);const u=this._tmp.length()||1;this._tmp.multiplyScalar(1/u);const d=l.vx,f=l.vy,g=l.vz,v=Math.hypot(d,f,g)||1,m=d/v,p=f/v,_=g/v,E=It((this.combatMode?3.6:2.8)*t,0,1),y=m+(this._tmp.x-m)*E,P=p+(this._tmp.y-p)*E,b=_+(this._tmp.z-_)*E,T=Math.hypot(y,P,b)||1;l.vx=y/T*l.speed,l.vy=P/T*l.speed,l.vz=b/T*l.speed}l.x+=l.vx*t,l.y+=l.vy*t,l.z+=l.vz*t,l.mesh.position.set(l.x,l.y,l.z),l.mesh.lookAt(l.x+l.vx,l.y+l.vy,l.z+l.vz);let h=l.life<=0||l.y<i.heightAt(l.x,l.z);!h&&l.target&&l.target.alive&&(l.target.x-l.x)**2+(l.target.y-l.y)**2+(l.target.z-l.z)**2<16&&(l.target.hp-=l.damage,h=!0,l.target.hp<=0&&(l.target.alive=!1,l.target.mesh.visible=!1,l.target.respawn=36,n(l.target))),h&&(l.alive=!1,l.mesh.visible=!1,l._explode=!0)}}consumeExplosions(){const t=[];for(const e of this.missiles)e._explode&&(t.push({x:e.x,y:e.y,z:e.z,scale:1.15}),e._explode=!1);return t}bestLock(t,e,i=null){const n=this.lockRange+t.upgrades.weapons*18;if(this.combatMode&&i&&i.alive){const a=i.x-t.group.position.x,c=i.y-t.group.position.y,l=i.z-t.group.position.z,h=Math.hypot(a,c,l);if(h<=n*1.35&&h>=1)return i}let s=null,o=this.lockDot;for(const a of this.enemies){if(!a.alive)continue;const c=a.x-t.group.position.x,l=a.y-t.group.position.y,h=a.z-t.group.position.z,u=Math.hypot(c,l,h);if(u>n||u<2)continue;const d=(c*e.x+l*e.y+h*e.z)/u;d>o&&(o=d,s=a)}return!s&&this.combatMode&&(s=this.nearestHostile(t,n)),s}}class pg{constructor(t){this.scene=t,this.night=0,this.grace=0,this.armed=!1,this.laserOn=!1,this.warnShown=!1,this.hitCd=0,this.beams=[];const e=new Ft({color:new Z(2.4,.12,.1),transparent:!0,opacity:0,blending:we,depthWrite:!1,side:be,toneMapped:!1});for(let i=0;i<3;i++){const n=new Q(new Jt(.35,1.8,1,10,1,!0),e.clone());n.visible=!1,n.frustumCulled=!1,t.add(n),this.beams.push({mesh:n,phase:i*1.7})}this.warnMesh=new Q(new Jt(.12,.55,1,8,1,!0),new Ft({color:new Z(2.2,.35,.18),transparent:!0,opacity:0,blending:we,depthWrite:!1,toneMapped:!1})),this.warnMesh.visible=!1,this.warnMesh.frustumCulled=!1,t.add(this.warnMesh),this.lockRing=new Q(new Mr(5.5,7.2,32),new Ft({color:new Z(2.4,.18,.12),transparent:!0,opacity:0,side:be,blending:we,depthWrite:!1,toneMapped:!1})),this.lockRing.rotation.x=-Math.PI/2,this.lockRing.visible=!1,t.add(this.lockRing)}reset(){this.night=0,this.grace=0,this.armed=!1,this.laserOn=!1,this.warnShown=!1,this.hitCd=0;for(const t of this.beams)t.mesh.visible=!1,t.mesh.material.opacity=0;this.warnMesh.visible=!1,this.lockRing&&(this.lockRing.visible=!1)}update(t,e,i,n){const s=e.group.position,o=Math.hypot(s.x,s.z),a=It((o-(kl-40))/160,0,1);this.night+=(a-this.night)*(1-Math.exp(-1.8*t));const c=o>kl;c?(this.armed||(this.armed=!0,this.grace=4,this.warnShown=!0),this.grace=Math.max(0,this.grace-t)):(this.armed=!1,this.grace=0,this.warnShown=!1,this.laserOn=!1),this.laserOn=c&&this.grace<=0&&o>Z0-40,this.hitCd=Math.max(0,this.hitCd-t);const l=i.heightAt(s.x,s.z);if(c){this.warnMesh.visible=!0;const u=Math.max(40,s.y-l+80);this.warnMesh.scale.set(1,u,1),this.warnMesh.position.set(s.x,l+u*.5,s.z),this.warnMesh.material.opacity=.22+Math.sin(n*9)*.12,this.lockRing.visible=!0,this.lockRing.position.set(s.x,l+.35,s.z),this.lockRing.material.opacity=.35+Math.sin(n*11)*.2,this.lockRing.scale.setScalar(1+Math.sin(n*6)*.08)}else this.warnMesh.visible=!1,this.lockRing.visible=!1;let h=0;for(let u=0;u<this.beams.length;u++){const d=this.beams[u];if(!this.laserOn){d.mesh.visible=!1;continue}const f=n*1.35+d.phase,g=s.x+Math.cos(f)*(10+u*6),v=s.z+Math.sin(f*.85)*(10+u*5),m=s.y+92,p=i.heightAt(g,v),_=Math.max(8,m-p);d.mesh.visible=!0,d.mesh.position.set(g,p+_*.5,v),d.mesh.scale.set(1,_,1),d.mesh.material.opacity=.42+Math.sin(n*14+u)*.18,Math.hypot(s.x-g,s.z-v)<7.5&&this.hitCd<=0&&!e.dead&&(h+=11+u*3,this.hitCd=.28)}return{night:this.night,warning:c?this.grace>0?"WARNING: ENTERING DARK SIDE — ORBITAL LASER DEFENSE ARMED":"DARK SIDE — ORBITAL LASERS FIRING":"",damage:h,laserOn:this.laserOn,grace:this.grace,radius:o}}}function mg(){const r=new Ge,t=new Ht({color:15922422,metalness:.18,roughness:.42}),e=new Ht({color:13935178,metalness:.72,roughness:.28}),i=new Ht({color:1712684,metalness:.4,roughness:.5}),n=new Ht({color:8050687,metalness:.2,roughness:.08,emissive:4114687,emissiveIntensity:1.4,transparent:!0,opacity:.82}),s=new Q(new Ms(.28,.42,6,10),t);s.position.y=1.12;const o=new Q(new ht(.42,.22,.18),e);o.position.set(0,1.22,.22);const a=new Q(new ht(.38,.52,.22),i);a.position.set(0,1.18,-.28);const c=new Q(new Jt(.08,.08,.42,8),e);c.position.set(.12,1.2,-.4);const l=new Q(new se(.26,16,12),t);l.position.y=1.68;const h=new Q(new se(.2,14,10,0,Math.PI*2,0,Math.PI*.62),n);h.position.set(0,1.68,.08),h.rotation.x=.35;const u=new Ic(16773576,0,22,.38,.42,1.15);u.position.set(.12,1.72,.18),u.target=new fe,u.target.position.set(.4,.4,2.4);const d=new Q(new Pi(.55,3.4,14,1,!0),new Ft({color:new Z(1.6,1.45,.85),transparent:!0,opacity:.16,blending:we,depthWrite:!1,side:be,toneMapped:!1}));d.rotation.x=Math.PI/2,d.position.set(.12,1.55,1.7);const f=new Q(new Ms(.07,.38,4,8),t);f.position.set(-.34,1.12,.04),f.rotation.z=.35;const g=f.clone();g.position.x=.34,g.rotation.z=-.35;const v=new Q(new Jt(.03,.04,.42,8),e);v.position.set(.42,.92,.28),v.rotation.x=1.1;const m=new Q(new Ms(.08,.42,4,8),t);m.position.set(-.12,.42,0);const p=m.clone();p.position.x=.12;const _=new Q(new ht(.16,.08,.26),e);_.position.set(-.12,.08,.04);const E=_.clone();E.position.x=.12;const y=new Q(new ht(.38,.28,.32),new Ht({color:8257448,emissive:1731136,emissiveIntensity:.8,metalness:.3,roughness:.4}));return y.position.set(.28,.72,.32),y.visible=!1,r.add(s,o,a,c,l,h,u,u.target,d,f,g,v,m,p,_,E,y),r.scale.setScalar(1.7),r.userData={armL:f,armR:g,legL:m,legR:p,cutter:v,crate:y,lamp:u,visor:n,cone:d},r.visible=!1,r}class gg{constructor(t){this.scene=t,this.astro=mg(),t.add(this.astro),this.active=!1,this.t=0,this.duration=3.5,this.target=null,this.kind="wreck",this.shipPos=new A,this.goal=new A,this.camFrom=new A,this.lookFrom=new A,this.done=!1,this.sparks=!1}start(t,e,i){this.active=!0,this.done=!1,this.t=0,this.kind=i,this.target=e,this.shipPos.copy(t.group.position),this.goal.set(e.x,e.groundY||0,e.z),this.astro.visible=!0;const n=e.groundY||t.group.position.y-2.4;this.astro.position.set(t.group.position.x+3.2,n+.08,t.group.position.z+2.4),this.astro.userData.crate.visible=!1,this.astro.userData.lamp.intensity=22,this.sparks=!1,this.camReady=!1}stop(){this.active=!1,this.astro.visible=!1,this.astro.userData.lamp.intensity=0,this.done=!1}update(t,e,i,n){if(!this.active)return!1;this.t+=t;const s=It(this.t/this.duration,0,1),o=i.heightAt(this.astro.position.x,this.astro.position.z),a=this.shipPos,c=this.goal,l=Math.abs(Math.sin(this.t*7.4))*.55;let h,u;if(s<.18)h=a.x+1.6,u=a.z+.8,this.astro.position.set(h,o+.05+l*.3,u);else if(s<.48){const T=(s-.18)/.3;h=Hi.lerp(a.x+1.6,c.x,T),u=Hi.lerp(a.z+.8,c.z,T);const R=i.heightAt(h,u);this.astro.position.set(h,R+.05+l,u),n&&l>.42&&n.dust(h,R,u,0,0,.7)}else if(s<.7){h=c.x,u=c.z;const T=i.heightAt(h,u);this.astro.position.set(h,T+.08,u),this.sparks=!0,n&&(n.burst(new A(c.x,(this.target.groundY||T)+1.1,c.z),8,11,.2,6,new Z(2.4,1.55,.28),.5),n.burst(new A(c.x+.2,(this.target.groundY||T)+.9,c.z),4,6,.16,4,new Z(2.6,2.2,1.2),.2)),this.astro.userData.cutter.rotation.z=Math.sin(this.t*28)*.4}else if(s<.92){const T=(s-.7)/.22;h=Hi.lerp(c.x,a.x+1.2,T),u=Hi.lerp(c.z,a.z+.6,T);const R=i.heightAt(h,u);this.astro.position.set(h,R+.05+l,u),this.astro.userData.crate.visible=!0,this.sparks=!1}else this.astro.position.set(a.x+1.2,i.heightAt(a.x,a.z)+.05,a.z+.6),this.astro.userData.crate.visible=!1;const d=(s<.7?c.x:a.x)-this.astro.position.x,f=(s<.7?c.z:a.z)-this.astro.position.z;this.astro.rotation.y=Math.atan2(d,f),this.astro.userData.legL.rotation.x=Math.sin(this.t*9)*.55,this.astro.userData.legR.rotation.x=-Math.sin(this.t*9)*.55,this.astro.userData.lamp.target.position.set(this.astro.position.x+Math.sin(this.astro.rotation.y)*4,this.astro.position.y+.4,this.astro.position.z+Math.cos(this.astro.rotation.y)*4),this.astro.userData.lamp.target.updateMatrixWorld();const g=new A(Hi.lerp(a.x,this.astro.position.x,.7),this.astro.position.y+1.45,Hi.lerp(a.z,this.astro.position.z,.7)),v=this.goal.x-a.x,m=this.goal.z-a.z,p=Math.hypot(v,m)||1,_=-m/p,E=v/p,y=Math.sin(s*Math.PI)*2.2,P=new A(a.x+_*14.5+v/p*y,0,a.z+E*14.5+m/p*y),b=i.heightAt(P.x,P.z);return P.y=Math.max(b+2.6,this.astro.position.y+2.8,a.y+2.2),e.position.copy(P),e.up.set(0,1,0),e.lookAt(g),this.camReady=!0,this.t>=this.duration?(this.done=!0,this.active=!1,this.astro.visible=!1,this.astro.userData.lamp.intensity=0,!0):!1}}const tn=760;function vg(){const r=document.createElement("canvas");r.width=r.height=128;const t=r.getContext("2d"),e=t.createRadialGradient(64,64,0,64,64,64);e.addColorStop(0,"rgba(255,255,255,1)"),e.addColorStop(.25,"rgba(255,220,180,0.7)"),e.addColorStop(.6,"rgba(255,120,40,0.2)"),e.addColorStop(1,"rgba(0,0,0,0)"),t.fillStyle=e,t.fillRect(0,0,128,128);const i=new es(r);return i.colorSpace=_e,i}class _g{constructor(t){this.scene=t,this.parts=Array.from({length:tn},()=>({alive:!1,x:0,y:0,z:0,vx:0,vy:0,vz:0,life:0,max:1,size:1,r:1,g:1,b:1})),this.cursor=0;const e=new Float32Array(tn*3),i=new Float32Array(tn*3),n=new Float32Array(tn),s=new Float32Array(tn);this.positions=e,this.colors=i,this.sizes=n,this.alphas=s;const o=new Re;o.setAttribute("position",new xe(e,3)),o.setAttribute("color",new xe(i,3)),o.setAttribute("aSize",new xe(n,1)),o.setAttribute("aAlpha",new xe(s,1));const a=new ye({transparent:!0,depthWrite:!1,blending:we,vertexColors:!0,vertexShader:`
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
      `});this.points=new Tc(o,a),this.points.frustumCulled=!1,this.points.renderOrder=3,t.add(this.points),this.tex=vg(),this.flashes=[];for(let c=0;c<8;c++){const l=new yr({map:this.tex,blending:we,transparent:!0,depthWrite:!1,color:new Z(1,1,1)}),h=new ma(l);h.visible=!1,h.renderOrder=4,t.add(h),this.flashes.push({sprite:h,material:l,life:0,max:1,scale:8})}this.lights=[];for(let c=0;c<4;c++){const l=new _r(16756864,0,38,2);l.visible=!1,t.add(l),this.lights.push({light:l,life:0})}}spawn(t,e,i,n,s,o,a,c,l,h,u){const d=this.parts[this.cursor];this.cursor=(this.cursor+1)%tn,d.alive=!0,d.x=t,d.y=e,d.z=i,d.vx=n,d.vy=s,d.vz=o,d.life=a,d.max=a,d.size=c,d.r=l,d.g=h,d.b=u}burst(t,e,i,n,s,o,a=.2){for(let c=0;c<e;c++){const l=Math.random()*Math.PI*2,h=Math.random()*Math.PI,u=i*(.35+Math.random()*.75);this.spawn(t.x,t.y,t.z,Math.sin(h)*Math.cos(l)*u,Math.abs(Math.cos(h))*u*.65+a,Math.sin(h)*Math.sin(l)*u,n*(.6+Math.random()*.6),s*(.6+Math.random()*.8),o.r,o.g,o.b)}}dust(t,e,i,n,s,o){const a=Math.min(16,4+o*8|0);for(let c=0;c<a;c++)this.spawn(t+(Math.random()-.5)*5.4,e+Math.random()*.45,i+(Math.random()-.5)*5.4,n*.16+(Math.random()-.5)*6.4,.7+Math.random()*2.6,s*.16+(Math.random()-.5)*6.4,.85+Math.random()*.9,7+Math.random()*10,.8,.74,.62)}muzzle(t,e,i=new Z(1.6,2.1,2.6)){this.burst(t,8,10,.12,7,i,.2);for(const n of this.flashes)if(!(n.life>0)){n.life=.08,n.max=.08,n.scale=3.4,n.sprite.visible=!0,n.sprite.position.copy(t),n.material.color.copy(i),n.material.opacity=1;break}}trail(t,e,i,n){this.spawn(t,e,i,0,0,0,.18,4.5,n.r,n.g,n.b)}shockwave(t,e=1){this.burst(t,36,22*e,.55,12*e,new Z(.6,1.7,2.6),1.2),this.explode(t,.85*e,new Z(.7,1.8,2.8))}genesisPulse(t){this.burst(t,48,18,.9,14,new Z(.55,2.2,.85),2.4),this.burst(t,28,12,1.1,16,new Z(2.1,1.7,.35),1.6),this.explode(t,1.35,new Z(1.4,2.1,.55)),this.shockwave(t,1.6)}debris(t,e=1){this.burst(t,22,16*e,.7,9*e,new Z(1.8,.7,.25),2.2),this.burst(t,14,11*e,.85,7*e,new Z(.7,.72,.78),1.1),this.burst(t,8,7*e,.5,5*e,new Z(2.2,1.8,.6),.6)}explode(t,e=1,i=new Z(2.4,1.15,.45)){this.burst(t,38,22*e,.75,16*e,i,5),this.burst(t,16,10*e,.95,12*e,new Z(.9,.95,1),2),this.burst(t,10,6*e,1.1,18*e,new Z(1.4,.7,.25),1);for(const n of this.flashes)if(!(n.life>0)){n.life=.45,n.max=.45,n.scale=7*e,n.sprite.visible=!0,n.sprite.position.copy(t),n.material.color.copy(i),n.material.opacity=1;break}for(const n of this.lights)if(!(n.life>0)){n.life=.28,n.light.visible=!0,n.light.color.copy(i),n.light.intensity=80*e,n.light.position.copy(t);break}}update(t){const e=this.positions,i=this.colors,n=this.sizes,s=this.alphas;for(let o=0;o<tn;o++){const a=this.parts[o];if(!a.alive){s[o]=0,n[o]=0;continue}if(a.life-=t,a.life<=0){a.alive=!1,s[o]=0,n[o]=0;continue}a.vy-=.72*t,a.x+=a.vx*t,a.y+=a.vy*t,a.z+=a.vz*t,a.vx*=.985,a.vz*=.985;const c=a.life/a.max;e[o*3]=a.x,e[o*3+1]=a.y,e[o*3+2]=a.z,i[o*3]=a.r,i[o*3+1]=a.g,i[o*3+2]=a.b,n[o]=a.size*(.5+c),s[o]=Math.min(1,c*1.4)*.85}this.points.geometry.attributes.position.needsUpdate=!0,this.points.geometry.attributes.color.needsUpdate=!0,this.points.geometry.attributes.aSize.needsUpdate=!0,this.points.geometry.attributes.aAlpha.needsUpdate=!0;for(const o of this.flashes){if(o.life<=0)continue;o.life-=t;const a=Math.max(0,o.life/o.max),c=1-a;o.sprite.scale.setScalar(o.scale*(.4+c*2.2)),o.material.opacity=a*a,o.life<=0&&(o.sprite.visible=!1)}for(const o of this.lights)o.life<=0||(o.life-=t,o.light.intensity=Math.max(0,o.life/.28)*70,o.life<=0&&(o.light.visible=!1))}}const xg=["CHASE","NOSE","TACTICAL"];class yg{constructor(t){this.game=t,this.lines=[],this.toastT=0,this.radar=document.getElementById("radar").getContext("2d"),this.compass=document.getElementById("compass").getContext("2d"),this.mapCtx=document.getElementById("map-canvas").getContext("2d"),this.mapImageReady=!1,document.getElementById("terminal").addEventListener("click",e=>{const i=e.target.closest("[data-act]");i&&t.terminalAction(i.dataset.act,i.dataset.key||null)}),document.getElementById("map-list").addEventListener("click",e=>{const i=e.target.closest("[data-colony]");i&&(t.setWaypoint(i.dataset.colony),this.renderMapList())}),document.getElementById("weapon-bar").addEventListener("click",e=>{const i=e.target.closest("[data-weapon]");i&&t.selectWeapon(Number(i.dataset.weapon))}),document.getElementById("map-canvas").addEventListener("click",e=>{const n=e.currentTarget.getBoundingClientRect(),s=(e.clientX-n.left)/n.width,o=(e.clientY-n.top)/n.height,a=jn*.86;t.pickMap(s*a-a/2,o*a-a/2),this.renderMapList()})}radio(t){this.lines.unshift(t),this.lines.length=Math.min(5,this.lines.length),document.getElementById("radio").innerHTML=this.lines.map(e=>`<div>${e}</div>`).join("")}toast(t){const e=document.getElementById("toast");e.textContent=t,e.classList.add("show"),clearTimeout(this.toastT),this.toastT=setTimeout(()=>e.classList.remove("show"),2200)}setPlaying(t){document.body.classList.toggle("playing",t),document.getElementById("hud").hidden=!t,document.getElementById("weapon-bar").hidden=!t,document.getElementById("menu").hidden=t,t||document.body.classList.remove("ui-open")}syncChrome(t){document.getElementById("map-screen").hidden=!t.mapOpen,document.getElementById("terminal").hidden=!t.terminalOpen,document.getElementById("help").hidden=!t.helpOpen,document.getElementById("pause-screen").hidden=!t.paused,document.getElementById("fatal").hidden=t.mode!=="dead";const e=t.mapOpen||t.terminalOpen||t.helpOpen||t.paused;document.body.classList.toggle("ui-open",e||t.victoryOpen);const i=document.getElementById("victory");i&&(i.hidden=!t.victoryOpen);const n=document.getElementById("weapon-bar");n&&t.mode==="fly"&&(n.hidden=e),document.getElementById("nose-readout").hidden=t.cameraMode!==1||t.mode!=="fly";const s=t.audio.toastText?t.audio.toastText():t.audio.muted?"AUDIO OFF":"AUDIO ON";document.querySelectorAll("[data-mute]").forEach(a=>{a.textContent=a.id==="btn-mute"?t.audio.label():s});const o=document.getElementById("btn-tilt");o&&o.classList.toggle("on",!!t.input.tiltOn)}update(t){const e=t.ship;document.getElementById("score-val").textContent=String(t.score).padStart(6,"0"),document.getElementById("credits-val").textContent=String(t.credits),document.getElementById("shield-bar").style.width=`${e.shield/e.shieldMax*100}%`,document.getElementById("hull-bar").style.width=`${e.hull/e.hullMax*100}%`;const i=cn[t.weapon-1]||cn[0];document.getElementById("wpn-label").textContent=`${i.id} ${i.name}`;const n=i.key==="missile"?1-It(t.missileCd/Math.max(.01,i.interval),0,1):i.key==="emp"?1-It(t.empCd/Math.max(.01,i.interval),0,1):It(t.heat,0,1);document.getElementById("heat-bar").style.width=`${(i.key==="pulse"||i.key==="plasma"?It(t.heat,0,1):n)*100}%`,document.getElementById("missile-val").textContent=`${t.missiles}/${t.missileMax()}`,document.querySelectorAll("#weapon-bar [data-weapon]").forEach(R=>{R.classList.toggle("active",Number(R.dataset.weapon)===t.weapon)});const s=document.getElementById("btn-combat");s&&(s.classList.toggle("on",t.combatMode),s.classList.toggle("cue",t.combatCue&&!t.combatMode)),document.getElementById("combat-banner").hidden=!t.combatMode||t.mode!=="fly",document.getElementById("cargo-val").textContent=`${t.cargoUsed()}/${t.cargoCap()}`,document.getElementById("cam-val").textContent=t.combatMode?"COMBAT":xg[t.cameraMode];const o=Math.max(0,t.lastAgl||0);document.getElementById("alt-val").textContent=String(Math.round(o*4));const a=Math.hypot(e.velocity.x,e.velocity.z)*4;document.getElementById("spd-val").textContent=String(Math.round(a));const c=e.velocity.y*4;document.getElementById("vsi-val").textContent=`${c>=0?"+":""}${Math.round(c)}`;let l=na(e.yaw);document.getElementById("hdg-val").textContent=String(l).padStart(3,"0"),document.getElementById("hover-ind").textContent=e.hoverLock?"HOVER":"FREE",document.getElementById("hover-ind").classList.toggle("off",!e.hoverLock),document.getElementById("nose-readout").textContent=`PITCH ${Math.round(Hi.radToDeg(e.pitch))}  ROLL ${Math.round(Hi.radToDeg(e.roll))}`,document.getElementById("prompt").textContent=t.prompt||"",document.getElementById("warning").textContent=t.warning||"",document.getElementById("dmg").classList.toggle("on",e.hull<e.hullMax*.35||e.shieldFlash>.4),document.getElementById("crosshair").classList.toggle("hit",t.hitFlash>0);const h=document.getElementById("hit-marker");h&&(h.hidden=!(t.hitFlash>0));const u=t.waypointColony();document.getElementById("mission-line").textContent=u?`NAV ${u.name}`:"NO WAYPOINT";const d=t.sites.colonies.filter(R=>R.stabilized).length,f=document.getElementById("stabilize-line");f&&(f.textContent=`${d} / 8 COLONIES STABILIZED`),this.drawColonyHealth(t);const g=t.lock,v=document.getElementById("lock"),m=document.getElementById("lead-reticle"),p=document.getElementById("offscreen-arrow"),_=v.parentElement;if(g&&g.alive&&t.mode==="fly"){const R=Math.hypot(g.x-e.group.position.x,g.y-e.group.position.y,g.z-e.group.position.z),S=co(g,t.camera,_);if(S?(v.hidden=!1,v.style.left=`${S.x}px`,v.style.top=`${S.y}px`,document.getElementById("lock-meta").textContent=`${g.id}  ${Math.round(R*4)}m`,document.getElementById("lock-hp").firstElementChild.style.width=`${It(g.hp/g.maxHp,0,1)*100}%`,document.getElementById("target-read").textContent=`${g.id}  ${Math.round(g.hp)} HP  ${Math.round(R*4)}m`):(v.hidden=!0,document.getElementById("target-read").textContent=`${g.id}  OFF SCREEN`),t.combatMode){const x={x:g.x+(g.vx||0)*.35,y:g.y,z:g.z+(g.vz||0)*.35},L=co(x,t.camera,_);L?(m.hidden=!1,m.style.left=`${L.x}px`,m.style.top=`${L.y}px`):m.hidden=!0}else m.hidden=!0}else v.hidden=!0,m.hidden=!0,document.getElementById("target-read").textContent="NO LOCK";const E=t.combat&&t.mode==="fly"?t.combat.nearestHostile(e,520):null;if(E&&(t.combatMode||t.combatCue))if(co(E,t.camera,_))p.hidden=!0;else{const S=Sg(E,t.camera,_);p.hidden=!1,p.style.left=`${S.x}px`,p.style.top=`${S.y}px`,p.style.transform=`translate(-50%, -50%) rotate(${S.rot}deg)`}else p.hidden=!0;this.drawRadar(t),this.drawCompass(t),t.mapOpen&&this.drawMap(t),t.terminalOpen&&this.liveTerminal(t);const y=document.getElementById("hint");y.hidden=t.missionTime>14||t.helpOpen;const P=document.getElementById("touch-land");if(P){const S=!!(t.sites.padUnder(e.group.position.x,e.group.position.z)||t.sites.colonies.find(x=>Math.hypot(x.padX-e.group.position.x,x.padZ-e.group.position.z)<42))&&t.mode==="fly"&&!t.terminalOpen&&(t.lastAgl<48||e.landed);P.hidden=!S}const b=document.getElementById("touch-eva");if(b){const R=t.evaTarget&&t.evaTarget();b.hidden=!(R&&t.mode==="fly"&&!t.terminalOpen&&t.ship.landed&&!t.evaActive)}const T=document.getElementById("touch-tractor");if(T){const R=16+t.upgrades.tractor*7,S=t.sites.nearestWreck(e.group.position.x,e.group.position.z,R+10),x=S?Math.hypot(S.x-e.group.position.x,S.z-e.group.position.z):1/0,L=!!S&&x<=R&&t.mode==="fly"&&!t.terminalOpen,F=L&&(t.input.touchHeld.has("tractor")||t.input.tractorLatch||t.input.keys.has("KeyT")||e.landed);T.classList.toggle("ready",L&&!F),T.classList.toggle("on",F),T.classList.toggle("held",F||t.input.touchHeld.has("tractor"))}}drawRadar(t){const e=this.radar,i=180,n=180,s=90,o=90,a=78;e.clearRect(0,0,i,n),e.save(),e.beginPath(),e.arc(s,o,84,0,Math.PI*2),e.clip();const c=e.createRadialGradient(s-18,o-22,8,s,o,86);c.addColorStop(0,"rgba(70, 140, 160, 0.55)"),c.addColorStop(.45,"rgba(10, 32, 42, 0.94)"),c.addColorStop(1,"rgba(2, 8, 12, 0.98)"),e.fillStyle=c,e.fillRect(0,0,i,n),e.strokeStyle="rgba(140, 220, 240, 0.28)",e.lineWidth=1;for(let p=1;p<=3;p++)e.beginPath(),e.ellipse(s,o,22*p,18*p,0,0,Math.PI*2),e.stroke();e.beginPath(),e.ellipse(s,o,70,28,0,0,Math.PI*2),e.stroke();const l=performance.now()/900%(Math.PI*2);e.strokeStyle="rgba(160, 245, 255, 0.55)",e.beginPath(),e.moveTo(s,o),e.lineTo(s+Math.sin(l)*80,o-Math.cos(l)*80),e.stroke();const h=980,u=t.ship,d=u.yaw,f=Math.sin(d),g=Math.cos(d),v=(p,_,E)=>{const y=p-u.group.position.x,P=_-u.group.position.z,b=y*g+P*f,T=y*f-P*g;let R=s+b/h*a,S=o-T/h*a;const x=Math.hypot(R-s,S-o);let L=!1;if(E&&x>a-4){const F=(a-4)/x;R=s+(R-s)*F,S=o+(S-o)*F,L=!0}return{px:R,py:S,dist:x,clamped:L}},m=.55+.45*Math.sin(performance.now()/180);for(const p of t.sites.colonies){const _=v(p.padX,p.padZ,!0),E=Math.min(p.o2,p.power,p.supplies);e.save(),e.translate(_.px,_.py),p.stabilized?(e.strokeStyle="#d4ff7a",e.fillStyle="#7dffb0",e.lineWidth=2,e.beginPath(),e.arc(0,0,5.2,0,Math.PI*2),e.stroke(),e.beginPath(),e.arc(0,0,2.6,0,Math.PI*2),e.fill()):p.failed||E<=0?(e.strokeStyle="#c45a52",e.lineWidth=2,e.beginPath(),e.moveTo(-4,-4),e.lineTo(4,4),e.moveTo(4,-4),e.lineTo(-4,4),e.stroke()):E<50?(e.fillStyle=E<25?`rgba(255, 80, 60, ${m})`:`rgba(255, 176, 58, ${m})`,e.beginPath(),e.arc(0,0,4.2,0,Math.PI*2),e.fill()):(e.fillStyle="#7dffa8",e.beginPath(),e.arc(0,0,3.4,0,Math.PI*2),e.fill()),e.restore()}for(const p of t.sites.wrecks){if(p.salvaged||p.active===!1)continue;const _=v(p.x,p.z,!1);_.dist>a||(e.fillStyle=p.loot&&p.loot.genesis?"#ffe08a":"#9fffff",e.beginPath(),e.arc(_.px,_.py,p.darkSide?3.1:2.3,0,Math.PI*2),e.fill())}for(const p of t.combat.enemies){if(!p.alive)continue;const _=v(p.x,p.z,!1);_.dist>a||(e.fillStyle="#ff4b4b",e.beginPath(),e.moveTo(_.px,_.py-4),e.lineTo(_.px+3.4,_.py+3),e.lineTo(_.px-3.4,_.py+3),e.closePath(),e.fill())}e.fillStyle="rgba(180, 245, 255, 0.22)",e.beginPath(),e.moveTo(s,o-16),e.lineTo(s-11,o+10),e.lineTo(s+11,o+10),e.closePath(),e.fill(),e.fillStyle="#e8fbff",e.beginPath(),e.moveTo(s,o-9),e.lineTo(s-5,o+8),e.lineTo(s+5,o+8),e.closePath(),e.fill(),e.restore(),e.strokeStyle="rgba(170, 235, 255, 0.85)",e.lineWidth=2,e.beginPath(),e.arc(s,o,84,0,Math.PI*2),e.stroke()}drawColonyHealth(t){const e=document.getElementById("colony-health");if(!e)return;const i=t.focusColony;if(!i||t.mode!=="fly"||t.terminalOpen||t.mapOpen){e.hidden=!0;return}const n=Math.min(i.o2,i.power,i.supplies),s=i.stabilized?"STABILIZED":i.failed?"FAILED":n<30?"DISTRESS":"LIVE";e.hidden=!1,e.innerHTML=`<b>${i.name}</b><span>${s} · ${Math.round(n)}%</span>
      <span class="mini-bars">
        <span><i style="width:${i.o2}%;background:#7ee7ff"></i></span>
        <span><i style="width:${i.power}%;background:#ffb03a"></i></span>
        <span><i style="width:${i.supplies}%;background:#7dffa8"></i></span>
      </span>`}drawCompass(t){const e=this.compass,i=520;e.clearRect(0,0,i,42);const s=na(t.ship.yaw);e.strokeStyle="rgba(150, 220, 235, 0.45)",e.fillStyle="#d7f6ff",e.font="11px Share Tech Mono, monospace",e.textAlign="center";const o=["N","NE","E","SE","S","SW","W","NW"];for(let c=-180;c<=540;c+=15){let l=c-s;l=(l+540)%360-180;const h=i/2+l*2.4;if(!(h<0||h>i)&&(e.beginPath(),e.moveTo(h,c%45===0?8:16),e.lineTo(h,24),e.stroke(),c%45===0)){const u=o[(Math.round(c/45)%8+8)%8];e.fillText(u,h,38)}}const a=t.waypointColony();if(a){let l=Mg(t.ship,a.padX,a.padZ)-s;l=(l+540)%360-180;const h=i/2+l*2.4;e.fillStyle="#ffb03a",e.beginPath(),e.moveTo(h,4),e.lineTo(h-5,12),e.lineTo(h+5,12),e.fill()}e.fillStyle="#ffb03a",e.fillRect(i/2-1,0,2,16)}drawMap(t){const e=document.getElementById("map-canvas"),i=this.mapCtx,n=e.width,s=e.height;t.terrain.mapCanvas&&i.drawImage(t.terrain.mapCanvas,0,0,n,s);const o=jn*.86,a=(u,d)=>[(u/o+.5)*n,(d/o+.5)*s];for(const u of t.sites.colonies){const[d,f]=a(u.x,u.z),g=Math.min(u.o2,u.power,u.supplies);i.fillStyle=u.stabilized?"#b6ff7a":u.failed?"#8a4038":g<25?"#ff5d45":g<50?"#ffb03a":"#8dffe0",i.beginPath(),i.arc(d,f,t.waypointId===u.id?7:4.5,0,Math.PI*2),i.fill(),i.font="12px Share Tech Mono, monospace",i.fillText(u.stabilized?`${u.name} STABILIZED`:u.name,d+8,f-6)}for(const u of t.sites.wrecks){if(u.salvaged||u.active===!1)continue;const[d,f]=a(u.x,u.z);u.loot&&u.loot.genesis?(i.fillStyle="#ffe08a",i.beginPath(),i.moveTo(d,f-5),i.lineTo(d+4,f),i.lineTo(d,f+5),i.lineTo(d-4,f),i.closePath(),i.fill()):(i.fillStyle=u.darkSide?"#ff8a4a":"#b8ffff",i.fillRect(d-2,f-2,4,4))}const c=document.getElementById("map-stabilize");if(c){const u=t.sites.colonies.filter(d=>d.stabilized).length;c.textContent=`${u} / 8 COLONIES STABILIZED`}const[l,h]=a(t.ship.group.position.x,t.ship.group.position.z);i.save(),i.translate(l,h),i.rotate(t.ship.yaw),i.fillStyle="#ffffff",i.beginPath(),i.moveTo(0,-8),i.lineTo(5,7),i.lineTo(-5,7),i.fill(),i.restore()}renderMapList(){const t=this.game,e=document.getElementById("map-list");e.innerHTML=t.sites.colonies.map(i=>{const n=Math.min(i.o2,i.power,i.supplies),s=i.stabilized?"ok":n<25?"bad":n<50?"warn":"ok",o=i.stabilized?"STABILIZED":`${Math.round(n)}%`;return`<button type="button" class="colony-row ${t.waypointId===i.id?"active":""}" data-colony="${i.id}">
        <span><b>${i.name}</b><br><small>${i.role}</small></span>
        <span class="vital ${s}">${o}</span>
        <span class="mini-bars">
          <span><i style="width:${i.o2}%;background:#7ee7ff"></i></span>
          <span><i style="width:${i.power}%;background:#ffb03a"></i></span>
          <span><i style="width:${i.supplies}%;background:#7dffa8"></i></span>
        </span>
      </button>`}).join("")}renderTerminal(t){const e=t.docked,i=document.getElementById("terminal-body");if(!e){i.innerHTML="";return}const n=Math.min(e.o2,e.power,e.supplies),s=Xc.map(d=>{const f=t.sellPrice(e,d.key),g=t.buyPrice(e,d.key);return`<div class="trade-row">
        <b>${d.name}<small class="trade-note">${d.unit}</small></b>
        <span>HOLD ${t.cargo[d.key]||0} · STOCK ${e.stock[d.key]||0}<small class="trade-note">${d.blurb}</small></span>
        <button type="button" data-act="buy" data-key="${d.key}">BUY ${g}</button>
        <button type="button" data-act="sell" data-key="${d.key}">SELL ${f}</button>
        <button type="button" class="good" data-act="relief" data-key="${d.key}">RELIEF</button>
      </div>`}).join(""),o=ag.map(d=>{const f=t.upgrades[d.key],g=f>=5,v=g?"MAX":`${Yc[f]} CR`;return`<div class="up-row">
        <b>${d.name} ${f}/5</b>
        <span>${d.blurb}</span>
        <span>${v}</span>
        <button type="button" data-act="upgrade" data-key="${d.key}" ${g?"disabled":""}>INSTALL</button>
      </div>`}).join(""),a=Math.ceil(t.ship.hullMax-t.ship.hull)*2,c=Math.ceil(t.ship.shieldMax-t.ship.shield),l=(t.missileMax()-t.missiles)*42,h=t.cargo.genesis||0,u=!e.stabilized&&h>=1?'<button type="button" class="genesis-install" data-act="genesis">INSTALL GENESIS CORE — PERMANENTLY RESTORE COLONY</button>':e.stabilized?'<p class="fine">GENESIS CORE ONLINE — DOME LOCKED AT 100%</p>':`<p class="fine">GENESIS CRYSTALS IN HOLD: ${h}. Recover one to permanently restore this colony.</p>`;i.innerHTML=`
      <div class="term-head">
        <div>
          <p class="eyebrow">${e.role}</p>
          <h2>${e.name}</h2>
        </div>
        <div>${e.stabilized?"STABILIZED":`VITAL ${Math.round(n)}%`} · PAD LOCKED</div>
      </div>
      ${u}
      <div class="term-grid">
        <section>
          <h3>LIFE SUPPORT</h3>
          ${lo("O2","o2",e.o2)}
          ${lo("POWER","power",e.power)}
          ${lo("SUPPLIES","supplies",e.supplies)}
          <p class="fine">Relief converts your cargo into dome reserves and rescue score. Selling pays credits and does not restock the dome.</p>
        </section>
        <section>
          <h3>COMMODITY BOARD</h3>
          ${s}
          <p class="ice-water"><b>ICE CRYSTALS</b> are rare exotic mission/power cores pulled from surface wrecks. <b>WATER</b> is bulk colony life-support — drums for drinking stores and hydroponics. They are different cargo.</p>
        </section>
      </div>
      <h3 style="margin-top:16px">SHIPYARD</h3>
      ${o}
      <div class="term-foot" style="margin-top:16px">
        <div class="actions">
          <button type="button" data-act="repair-hull">PATCH HULL ${a} CR</button>
          <button type="button" data-act="repair-shield">CHARGE SHIELD ${c} CR</button>
          <button type="button" data-act="rearm">REARM ${l} CR</button>
        </div>
        <div class="actions">
          <button type="button" data-act="close">STAY DOCKED</button>
          <button type="button" class="primary" data-act="launch">DISCONNECT &amp; LAUNCH</button>
        </div>
      </div>`}liveTerminal(t){const e=t.docked;e&&(document.querySelectorAll("#terminal [data-live]").forEach(i=>{i.style.width=`${e[i.dataset.live]}%`}),document.querySelectorAll("#terminal [data-live-n]").forEach(i=>{i.textContent=String(Math.round(e[i.dataset.liveN]))}))}}function lo(r,t,e){return`<div class="stat-line"><label>${r}</label><div class="bar"><i data-live="${t}" style="width:${e}%;background:${t==="power"?"#ffb03a":t==="supplies"?"#7dffa8":"#7ee7ff"}"></i></div><em data-live-n="${t}">${Math.round(e)}</em></div>`}function na(r){return(Math.round(r*180/Math.PI)%360+360)%360}function Mg(r,t,e){const i=t-r.group.position.x,n=e-r.group.position.z,s=Math.atan2(i,-n);return na(s)}const Wi=new A;function co(r,t,e){if(Wi.set(r.x,r.y,r.z).project(t),Wi.z>1)return null;const i=e.clientWidth,n=e.clientHeight,s=(Wi.x*.5+.5)*i,o=(-Wi.y*.5+.5)*n;return s<0||o<0||s>i||o>n?null:{x:s,y:o}}function Sg(r,t,e){Wi.set(r.x,r.y,r.z).project(t);const i=e.clientWidth,n=e.clientHeight;let s=(Wi.x*.5+.5)*i,o=(-Wi.y*.5+.5)*n;Wi.z>1&&(s=i-s,o=n-o);const a=i/2,c=n/2,l=s-a,h=o-c,u=Math.atan2(h,l),d=36,f=(i/2-d)/Math.max(.001,Math.abs(Math.cos(u))),g=(n/2-d)/Math.max(.001,Math.abs(Math.sin(u))),v=Math.min(f,g);return{x:a+Math.cos(u)*v,y:c+Math.sin(u)*v,rot:u*180/Math.PI+90}}function wg(){const r=typeof matchMedia=="function"&&matchMedia("(pointer: coarse)").matches,t=typeof matchMedia=="function"&&matchMedia("(pointer: fine)").matches,e=navigator.maxTouchPoints||0,i=window.innerWidth||0,n=window.innerHeight||0;if(i>=1100&&!r)return!1;const s=Math.min(i,n)<=820||i<=900;return!!(r||s&&(e>0||!t)||i<=900)}class Eg{constructor(t){this.canvas=t,this.keys=new Set,this.pressed=new Set,this.mouseDX=0,this.mouseDY=0,this.fireHeld=!1,this.missileQueued=!1,this.stickL={x:0,y:0},this.stickR={x:0,y:0},this.touchHeld=new Set,this.touchPressed=new Set,this.tractorLatch=!1,this._tractorDownAt=0,this.tiltOn=!1,this.tiltYaw=0,this.tiltPitch=0,this._tiltNeutral=null,this._tiltSample=null,this._tiltFiltX=0,this._tiltFiltY=0,this._orientHandler=e=>this._onOrient(e),this.canLock=()=>!1,this.onTouchUsed=null,this._bindKeys(),this._bindMouse(),this._bindGuards(),this._bindTouch()}consume(){this.mouseDX=0,this.mouseDY=0,this.missileQueued=!1,this.pressed.clear(),this.touchPressed.clear()}_scrollUi(t){return!!(t&&t.closest&&t.closest("#terminal, #map-screen, #help, #menu, .modal"))}_controlTarget(t){return!!(t&&t.closest&&t.closest("button, a, input, .hud-btn, .hud-bar, .hud-actions, .modal, .panel, #weapon-bar, #map-screen, #terminal, #help, #menu, #pause-screen, .touch-actions"))}_uiTarget(t){return!!(t&&t.closest&&t.closest("button, a, input, .hud-btn, .hud-bar, .hud-actions, .modal, .panel, .stick, .stick-zone, .look-zone, .touch-actions, #touch, #weapon-bar, #terminal, #map-screen, #menu, #help, #pause-screen"))}_bindKeys(){window.addEventListener("keydown",t=>{t.repeat||(["Space","ArrowUp","ArrowDown","ArrowLeft","ArrowRight"].includes(t.code)&&t.preventDefault(),this.keys.add(t.code),this.pressed.add(t.code))}),window.addEventListener("keyup",t=>{this.keys.delete(t.code)}),window.addEventListener("blur",()=>{this.keys.clear(),this.fireHeld=!1,this.tractorLatch=!1,this.touchHeld.clear(),this.stickL.x=0,this.stickL.y=0,this.stickR.x=0,this.stickR.y=0})}_bindGuards(){const t=i=>{this._scrollUi(i.target)||i.preventDefault()};window.addEventListener("contextmenu",t),window.addEventListener("selectstart",t),window.addEventListener("dragstart",t);const e=i=>{if(this._scrollUi(i.target)||this._controlTarget(i.target))return;const n=i.target;n&&(n===this.canvas||n.closest?.("#c, #touch, .stick, .stick-zone, .look-zone"))&&i.cancelable&&i.preventDefault()};window.addEventListener("touchstart",e,{passive:!1}),window.addEventListener("touchmove",e,{passive:!1}),window.addEventListener("gesturestart",i=>{this._controlTarget(i.target)||this._scrollUi(i.target)||i.preventDefault()})}_bindMouse(){window.addEventListener("mousedown",t=>{this._uiTarget(t.target)||(t.button===0&&(this.fireHeld=!0,this.canLock()&&document.pointerLockElement!==this.canvas&&(this.canvas.requestPointerLock(),this.fireHeld=!1)),t.button===2&&(this.missileQueued=!0))}),window.addEventListener("mouseup",t=>{t.button===0&&(this.fireHeld=!1)}),window.addEventListener("mousemove",t=>{document.pointerLockElement===this.canvas&&(this.mouseDX+=t.movementX||0,this.mouseDY+=t.movementY||0)})}_markTouchUsed(){typeof this.onTouchUsed=="function"&&this.onTouchUsed()}_bindTouch(){const t=document.getElementById("stick-zone"),e=document.getElementById("stick-left");t&&e&&this._moveStick(t,e);const i=document.getElementById("look-zone");i&&this._lookPad(i),document.querySelectorAll("[data-touch]").forEach(n=>{const s=n.dataset.touch,o=h=>{h.preventDefault(),h.stopPropagation();try{n.setPointerCapture(h.pointerId)}catch{}n.classList.add("held"),this.touchHeld.add(s),this.touchPressed.add(s),s==="tractor"&&(this._tractorDownAt=performance.now()),this._markTouchUsed()},a=(h,u)=>{if(h.preventDefault(),n.classList.remove("held"),this.touchHeld.delete(s),s==="tractor"){const d=performance.now()-(this._tractorDownAt||0);u&&d<280?this.tractorLatch=!this.tractorLatch:(!u||d>=280)&&(this.tractorLatch=!1)}},c=h=>a(h,!0),l=h=>a(h,!1);n.addEventListener("pointerdown",o),n.addEventListener("pointerup",c),n.addEventListener("pointercancel",l),n.addEventListener("lostpointercapture",()=>{n.classList.remove("held"),this.touchHeld.delete(s)})})}_moveStick(t,e){const i=e.querySelector(".knob");t.setAttribute("draggable","false"),e.setAttribute("draggable","false"),i&&i.setAttribute("draggable","false");let n=!1,s=null,o=null,a=0,c=0;const l=()=>Math.max(42,e.getBoundingClientRect().width*.36),h=()=>{e.classList.remove("active"),e.style.left="",e.style.top="",e.style.right="",e.style.bottom="",i&&(i.style.transform="translate(0px, 0px)")},u=(b,T)=>{const R=t.getBoundingClientRect(),x=(e.getBoundingClientRect().width||156)/2,L=Math.min(Math.max(b-R.left,x+6),R.width-x-6),F=Math.min(Math.max(T-R.top,x+6),R.height-x-6);e.style.left=`${L-x}px`,e.style.top=`${F-x}px`,e.style.right="auto",e.style.bottom="auto"},d=(b,T)=>{const R=l();let S=(b-a)/R,x=(T-c)/R;const L=Math.hypot(S,x)||1;L>1&&(S/=L,x/=L),this.stickL.x=S,this.stickL.y=x,i&&(i.style.transform=`translate(${S*R*.72}px, ${x*R*.72}px)`)},f=b=>{if(!b)return null;if(o===null)return b[0]||null;for(let T=0;T<b.length;T++)if(b[T].identifier===o)return b[T];return null},g=(b,T)=>{n=!0,a=b,c=T,e.classList.add("active"),u(b,T),d(b,T),this._markTouchUsed()},v=()=>{n&&(n=!1,s=null,o=null,this.stickL.x=0,this.stickL.y=0,h())},m=b=>{if(b.preventDefault(),b.stopPropagation(),n){s===null&&(s=b.pointerId);return}s=b.pointerId;try{t.setPointerCapture(s)}catch{}g(b.clientX,b.clientY)},p=b=>{n&&(s!==null&&b.pointerId!==s||d(b.clientX,b.clientY))},_=b=>{n&&(s!==null&&b.pointerId!==s||v())},E=b=>{b.cancelable&&b.preventDefault(),b.stopPropagation();const T=b.changedTouches&&b.changedTouches[0];if(T){if(n){o===null&&(o=T.identifier);return}o=T.identifier,g(T.clientX,T.clientY)}},y=b=>{if(!n)return;b.cancelable&&b.preventDefault();const T=f(b.touches)||f(b.changedTouches);T&&d(T.clientX,T.clientY)},P=b=>{n&&o!==null&&(f(b.touches)||v())};t.addEventListener("pointerdown",m),window.addEventListener("pointermove",p),window.addEventListener("pointerup",_),window.addEventListener("pointercancel",_),t.addEventListener("touchstart",E,{passive:!1}),t.addEventListener("touchmove",y,{passive:!1}),window.addEventListener("touchmove",y,{passive:!1}),window.addEventListener("touchend",P),window.addEventListener("touchcancel",P),t.addEventListener("dragstart",b=>b.preventDefault())}_lookPad(t){let e=null,i=0,n=0;const s=c=>{if(e===null&&!(c.target.closest&&c.target.closest("button, .touch-actions"))){c.preventDefault(),e=c.pointerId,i=c.clientX,n=c.clientY;try{t.setPointerCapture(e)}catch{}t.classList.add("active"),this._markTouchUsed()}},o=c=>{if(c.pointerId!==e)return;const l=c.clientX-i,h=c.clientY-n;i=c.clientX,n=c.clientY,this.mouseDX+=l*1.15,this.mouseDY+=h*1.15,this.stickR.x=Math.max(-1,Math.min(1,l/18)),this.stickR.y=Math.max(-1,Math.min(1,h/18))},a=c=>{e!==null&&c.pointerId!==e||(e=null,this.stickR.x=0,this.stickR.y=0,t.classList.remove("active"))};t.addEventListener("pointerdown",s),t.addEventListener("pointermove",o),t.addEventListener("pointerup",a),t.addEventListener("pointercancel",a),t.addEventListener("lostpointercapture",c=>{e!==null&&c.pointerId===e&&a(c)})}_screenTilt(t,e){const n=((screen.orientation&&Number.isFinite(screen.orientation.angle)?screen.orientation.angle:Number.isFinite(window.orientation)?window.orientation:0)%360+360)%360;return n===90?{x:t,y:-e}:n===270?{x:-t,y:e}:n===180?{x:-e,y:-t}:{x:e,y:t}}_onOrient(t){if(!this.tiltOn||t.beta==null||t.gamma==null)return;const e=this._screenTilt(t.beta,t.gamma);this._tiltNeutral||(this._tiltNeutral=e),this._tiltSample=e}updateTilt(t){if(!this.tiltOn||!this._tiltNeutral||!this._tiltSample){this.tiltYaw=0,this.tiltPitch=0;return}const e=l=>(l+540)%360-180,i=4.5,n=22,s=l=>{const h=Math.abs(l);return h<=i?0:Math.sign(l)*Math.min(1,(h-i)/n)},o=s(e(this._tiltSample.x-this._tiltNeutral.x)),a=s(e(this._tiltSample.y-this._tiltNeutral.y)),c=1-Math.exp(-8*Math.min(.05,Math.max(.001,t||.016)));this._tiltFiltX+=(o-this._tiltFiltX)*c,this._tiltFiltY+=(a-this._tiltFiltY)*c,this.tiltYaw=this._tiltFiltX,this.tiltPitch=this._tiltFiltY}async setTilt(t){if(!t)return this.tiltOn=!1,this.tiltYaw=0,this.tiltPitch=0,this._tiltNeutral=null,this._tiltSample=null,this._tiltFiltX=0,this._tiltFiltY=0,window.removeEventListener("deviceorientation",this._orientHandler),{ok:!0,on:!1};const e=window.DeviceOrientationEvent;if(!e)return{ok:!1,reason:"unavailable"};if(typeof e.requestPermission=="function")try{if(await e.requestPermission()!=="granted")return{ok:!1,reason:"denied"}}catch{return{ok:!1,reason:"denied"}}return this.tiltOn=!0,this._tiltNeutral=null,this._tiltSample=null,this._tiltFiltX=0,this._tiltFiltY=0,window.addEventListener("deviceorientation",this._orientHandler),{ok:!0,on:!0}}}const $c="lunar-drop-2088-v1";function ho(){try{const r=localStorage.getItem($c);if(!r)return null;const t=JSON.parse(r);return!t||t.v!==1?null:t}catch{return null}}function bg(r){try{localStorage.setItem($c,JSON.stringify({v:1,...r,savedAt:Date.now()}))}catch{}}function Pe(r,t){return Number.isFinite(r)?r:t}function uo(r,t=512,e=512,i=_e){const n=document.createElement("canvas");n.width=t,n.height=e,r(n.getContext("2d"),t,e);const s=new es(n);return s.colorSpace=i,s.anisotropy=8,s.wrapS=s.wrapT=Ss,s}function Tg(){const r=uo((i,n,s)=>{i.fillStyle="#8b96a4",i.fillRect(0,0,n,s);for(let o=0;o<4200;o++)i.fillStyle=Math.random()>.5?"rgba(255,255,255,0.06)":"rgba(0,0,0,0.1)",i.fillRect(Math.random()*n,Math.random()*s,2,2);i.strokeStyle="rgba(20, 28, 36, 0.55)",i.lineWidth=2;for(let o=10;o<s;o+=48){i.beginPath(),i.moveTo(0,o),i.lineTo(n,o),i.stroke();for(let a=8;a<n;a+=64)i.strokeRect(a,o+6,52,34),i.fillStyle="rgba(255,255,255,0.04)",i.fillRect(a+3,o+9,46,28)}i.fillStyle="#d08920",i.fillRect(0,s-36,n,18),i.fillStyle="#161616";for(let o=0;o<n;o+=22)i.fillRect(o,s-36,11,18)}),t=uo((i,n,s)=>{i.fillStyle="#8080ff",i.fillRect(0,0,n,s),i.strokeStyle="#6a6ae0",i.lineWidth=3;for(let o=10;o<s;o+=48){i.beginPath(),i.moveTo(0,o),i.lineTo(n,o),i.stroke();for(let a=8;a<n;a+=64)i.strokeRect(a,o+6,52,34)}},512,512,ti),e=uo((i,n,s)=>{i.fillStyle="#6a6a6a",i.fillRect(0,0,n,s);for(let o=10;o<s;o+=48)i.fillStyle="#8a8a8a",i.fillRect(0,o,n,3);for(let o=0;o<1800;o++){const a=90+Math.random()*50;i.fillStyle=`rgb(${a},${a},${a})`,i.fillRect(Math.random()*n,Math.random()*s,2,2)}},512,512,ti);return{albedo:r,normal:t,rough:e}}function Ag(r,t){const e=document.createElement("canvas");e.width=512,e.height=128;const i=e.getContext("2d");i.clearRect(0,0,512,128),i.fillStyle=t,i.font='700 54px "Share Tech Mono", ui-monospace, monospace',i.textAlign="center",i.textBaseline="middle",i.fillText(r,256,68);const n=new es(e);return n.colorSpace=_e,n.anisotropy=4,n}function Xt(r,t,e,i,n,s,o=0,a=0,c=0,l=1,h=1,u=1){const d=new Q(t,e);return d.position.set(i,n,s),d.rotation.set(o,a,c),d.scale.set(l,h,u),d.castShadow=!0,d.receiveShadow=!0,r.add(d),d}function rr(r,t,e,i){const n=new Ge;n.position.set(r*1.22,-.42,t*1.52);const s=new Q(new ht(.28,.18,.28),e);s.position.y=-.08;const o=new Q(new ht(.14,1.05,.18),e);o.position.y=-.62,o.castShadow=!0;const a=new Q(new Jt(.045,.045,.92,8),i);a.position.set(r*.08,-.7,.08);const c=new Q(new ht(.11,.95,.14),i);c.position.y=-1.48,c.castShadow=!0;const l=new Q(new ht(.78,.09,.48),e);l.position.y=-2.02,l.castShadow=!0;const h=new Q(new Jt(.28,.32,.06,10),i);return h.position.y=-2.08,n.add(s,o,a,c,l,h),n.userData.side=r,n.userData.front=t,n}class Rg{constructor(){this.group=new Ge,this.group.name="dropship",this.yaw=-.69,this.pitch=0,this.roll=0,this.velocity=new A,this.hoverLock=!0,this.hoverAgl=20,this.captureHover=!1,this.landed=!1,this.wasLanded=!1,this.hull=100,this.hullMax=100,this.shield=78,this.shieldMax=78,this.shieldDelay=0,this.shieldFlash=0,this.invuln=0,this.dead=!1,this.engine=.35,this.upgrades={thrusters:0,armor:0,shields:0,weapons:0,cargo:0,tractor:0},this.difficulty=Ei.easy,this._forward=new A,this._right=new A,this._world=new A,this.time=0,this._build(),this.group.rotation.order="YXZ"}_build(){const t=Tg(),e=new Ht({map:t.albedo,normalMap:t.normal,roughnessMap:t.rough,color:14213354,metalness:.82,roughness:.34,envMapIntensity:1.15});e.normalScale.set(.85,.85);const i=new Ht({color:10135220,metalness:.88,roughness:.28,envMapIntensity:1.2}),n=new Ht({color:1514788,metalness:.72,roughness:.42}),s=new Ht({color:6055796,metalness:.8,roughness:.38,envMapIntensity:1.05}),o=new Ht({color:13169919,metalness:.18,roughness:.05,transparent:!0,opacity:.58,envMapIntensity:1.85}),a=new Ht({color:1315860,emissive:16747038,emissiveIntensity:1.05,metalness:.4,roughness:.4});this.glass=o,Xt(this.group,new ht(2.15,.92,4.15),e,0,.18,.12),Xt(this.group,new ht(1.72,.38,3.55),s,0,.72,.18),Xt(this.group,new ht(1.55,.26,3.2),n,0,-.42,.22),Xt(this.group,new ht(.22,.55,3.6),s,-1.12,.22,.2),Xt(this.group,new ht(.22,.55,3.6),s,1.12,.22,.2),Xt(this.group,new ht(1.18,.48,1.55),i,0,.02,-2.72,.32),Xt(this.group,new Pi(.42,1.15,8),i,0,-.08,-3.42,Math.PI/2),Xt(this.group,new ht(.32,.38,1.35),i,-.92,.08,-2.05),Xt(this.group,new ht(.32,.38,1.35),i,.92,.08,-2.05);const c=new Q(new se(.72,28,20),o);c.scale.set(1.08,.7,1.42),c.position.set(0,.82,-1.12),this.cockpit=c,this.group.add(c),Xt(this.group,new pi(.62,.045,8,24),i,0,.78,-1.12,Math.PI/2,0,0,1.05,1.35,1),Xt(this.group,new ht(.08,.08,1.15),n,0,1.18,-1.05),Xt(this.group,new ht(2.35,.07,1.22),n,-2.18,.04,.42,0,0,.1),Xt(this.group,new ht(2.35,.07,1.22),n,2.18,.04,.42,0,0,-.1),Xt(this.group,new ht(.95,.05,.46),i,-1.22,.04,-1.82),Xt(this.group,new ht(.95,.05,.46),i,1.22,.04,-1.82),Xt(this.group,new ht(.07,.92,.78),i,0,1.02,1.78),Xt(this.group,new ht(.07,.58,.58),n,-.92,.58,1.68,0,0,.48),Xt(this.group,new ht(.07,.58,.58),n,.92,.58,1.68,0,0,-.48);const l=R=>{Xt(this.group,new Jt(.38,.46,2.35,16),n,R,-.06,1.12,Math.PI/2),Xt(this.group,new pi(.4,.055,8,18),i,R,-.06,.02,Math.PI/2),Xt(this.group,new pi(.34,.04,8,18),i,R,-.06,2.18,Math.PI/2),Xt(this.group,new Jt(.22,.28,.28,14),i,R,-.06,2.28,Math.PI/2)};l(-1.38),l(1.38);const h=new Ft({color:new Z(.25,1.4,2.2),toneMapped:!1});this.intakeMat=h,Xt(this.group,new Vi(.26,16),h,-1.38,-.06,-.08),Xt(this.group,new Vi(.26,16),h,1.38,-.06,-.08);const u=new Ft({color:new Z(.15,.85,1.4),toneMapped:!1});this.nozzleMat=u,Xt(this.group,new Vi(.3,16),u,-1.38,-.06,2.42),Xt(this.group,new Vi(.3,16),u,1.38,-.06,2.42),Xt(this.group,new ht(2.18,.07,.16),a,0,.18,.95);const d=new Ft({map:Ag("LD-2088","#d7fbff"),transparent:!0,depthWrite:!1}),f=new Q(new un(1.45,.36),d);f.position.set(0,.48,1.22),f.rotation.x=-.42,this.group.add(f);const g=new Q(new un(1.28,.32),d);g.position.set(1.24,.3,.18),g.rotation.y=Math.PI/2,this.group.add(g);const v=new Ht({color:2765112,metalness:.7,roughness:.35});Xt(this.group,new ht(.12,.12,.95),v,-.46,-.4,-2.62),Xt(this.group,new ht(.12,.12,.95),v,.46,-.4,-2.62),Xt(this.group,new Jt(.045,.05,.55,8),v,-.46,-.4,-3.18,Math.PI/2),Xt(this.group,new Jt(.045,.05,.55,8),v,.46,-.4,-3.18,Math.PI/2),this.muzzleLocal=[new A(-.46,-.4,-3.42),new A(.46,-.4,-3.42)],this.missileLocal=new A(0,-.58,-.35),Xt(this.group,new Jt(.035,.05,.85,8),i,0,1.22,.62),Xt(this.group,new se(.15,12,10,0,Math.PI),n,0,1.62,.62,Math.PI),Xt(this.group,new ht(.55,.08,.22),n,0,.95,-.15);const m=new se(.075,10,10);this.navRed=new Q(m,new Ft({color:new Z(2.4,.12,.1),toneMapped:!1})),this.navRed.position.set(-3.15,.1,.28),this.navGreen=new Q(m,new Ft({color:new Z(.18,2.2,.55),toneMapped:!1})),this.navGreen.position.set(3.15,.1,.28),this.strobe=new Q(m,new Ft({color:new Z(2.6,2.6,2.8),toneMapped:!1})),this.strobe.position.set(0,1.48,1.78),this.strobeTail=new Q(m,new Ft({color:new Z(2.4,2.2,1.6),toneMapped:!1})),this.strobeTail.position.set(0,.55,2.15),this.group.add(this.navRed,this.navGreen,this.strobe,this.strobeTail);const p=new Pi(.42,1,16,1,!0);p.translate(0,.5,0);const _=new Ft({color:new Z(.35,1.5,2.4),transparent:!0,opacity:.92,blending:we,depthWrite:!1,side:be,toneMapped:!1}),E=_.clone();E.color=new Z(1.7,2.2,2.7),this.plumeMat=_,this.coreMat=E,this.plumeL=new Q(p,_),this.plumeR=new Q(p,_),this.coreL=new Q(p,E),this.coreR=new Q(p,E);for(const R of[this.plumeL,this.coreL])R.rotation.x=Math.PI/2,R.position.set(-1.38,-.06,2.46);for(const R of[this.plumeR,this.coreR])R.rotation.x=Math.PI/2,R.position.set(1.38,-.06,2.46);this.coreL.scale.set(.45,.7,.45),this.coreR.scale.set(.45,.7,.45),this.group.add(this.plumeL,this.plumeR,this.coreL,this.coreR),this.rcs=[];const y=new Pi(.08,.45,8,1,!0);y.translate(0,.22,0);const P=new Ft({color:new Z(1.4,.7,.2),transparent:!0,opacity:0,blending:we,depthWrite:!1,side:be,toneMapped:!1}),b=[{p:[-1.05,.58,-1.55],r:[0,0,Math.PI],key:"up"},{p:[1.05,.58,-1.55],r:[0,0,Math.PI],key:"up"},{p:[-1.05,-.52,-1.15],r:[0,0,0],key:"down"},{p:[1.05,-.52,-1.15],r:[0,0,0],key:"down"},{p:[-1.28,.12,.18],r:[0,0,Math.PI/2],key:"left"},{p:[1.28,.12,.18],r:[0,0,-Math.PI/2],key:"right"},{p:[-.9,.22,2.02],r:[-Math.PI/2,0,0],key:"yawL"},{p:[.9,.22,2.02],r:[-Math.PI/2,0,0],key:"yawR"}];for(const R of b){const S=new Q(y,P.clone());S.position.set(R.p[0],R.p[1],R.p[2]),S.rotation.set(R.r[0],R.r[1],R.r[2]),S.userData.key=R.key,this.group.add(S),this.rcs.push(S)}this.legs=[rr(-1,-1,i,n),rr(1,-1,i,n),rr(-1,1,i,n),rr(1,1,i,n)];const T=new se(3.25,28,18);this.shieldMat=new Ft({color:new Z(.45,1.8,2.4),transparent:!0,opacity:0,blending:we,depthWrite:!1,side:Ie,toneMapped:!1}),this.shieldMesh=new Q(T,this.shieldMat),this.spot=new Ic(14150911,0,52,.58,.5,1.35),this.spot.position.set(0,-.38,-1.25),this.spot.target=new fe,this.spot.target.position.set(0,-18,-2),this.spot.castShadow=!1,this.group.add(this.shieldMesh,this.spot,this.spot.target,...this.legs)}recompute(t){const e=this.hullMax,i=this.shieldMax;this.hullMax=100+this.upgrades.armor*30,this.shieldMax=70+this.upgrades.shields*32,t&&(this.hull+=this.hullMax-e,this.shield+=this.shieldMax-i),this.hull=It(this.hull,0,this.hullMax),this.shield=It(this.shield,0,this.shieldMax)}applyDamage(t){if(this.invuln>0||this.dead||t<=0)return 0;this.shieldDelay=4.4;let e=t,i=0;if(this.shield>0){const n=Math.min(this.shield,e);this.shield-=n,e-=n,i+=n,this.shieldFlash=1}return e>0&&(this.hull=Math.max(0,this.hull-e),i+=e),this.hull<=0&&(this.hull=0,this.dead=!0),i}forward(t){return t.set(0,0,-1).applyQuaternion(this.group.quaternion)}muzzle(t,e){return e.copy(this.muzzleLocal[t]).applyQuaternion(this.group.quaternion).add(this.group.position)}update(t,e,i,n,s,o){this.time+=t,this.invuln>0&&(this.invuln=Math.max(0,this.invuln-t)),s&&!this.dead&&this._integrate(t,e,i,n,o||{});const a=i.heightAt(this.group.position.x,this.group.position.z),c=this.group.position.y-a;return this._visuals(t,e,c),this.group.updateMatrixWorld(!0),{agl:c,ground:a,impact:this._impact||0}}_integrate(t,e,i,n,s){this._impact=0;const o=this.difficulty||Ei.easy,a=52*(1+this.upgrades.thrusters*.22),c=e.boost&&e.vertical>=0;this.yaw+=e.lookX*(o.lookSens/.00225)+e.yawStick*o.yawRate*t;const l=Math.abs(e.lookY)>5e-5||Math.abs(e.pitchStick)>.05;this.pitch-=e.lookY*(o.lookSens/.00225)*.78+e.pitchStick*o.pitchRate*t,this.pitch=It(this.pitch,-.72,.86),l||(this.pitch+=(0-this.pitch)*(1-Math.exp(-o.autoLevel*t)));const h=It(-e.yawStick*.48-e.strafe*.28-e.lookX*6.2,-.62,.62),u=o.autoLevel*.85;this.roll+=(h-this.roll)*(1-Math.exp(-u*t)),Math.abs(e.yawStick)<.08&&Math.abs(e.strafe)<.08&&Math.abs(e.lookX)<4e-4&&(this.roll+=(0-this.roll)*(1-Math.exp(-o.autoLevel*.7*t))),this.group.rotation.x=this.pitch,this.group.rotation.y=-this.yaw,this.group.rotation.z=this.roll,this.forward(this._forward),this._right.set(1,0,0).applyQuaternion(this.group.quaternion);const d=c?2.05:1;this.velocity.addScaledVector(this._forward,e.throttle*a*d*t),this.velocity.addScaledVector(this._right,e.strafe*a*.7*t);const f=Q0;this.velocity.y-=f*t;const g=22*(1+this.upgrades.thrusters*.18);this.velocity.y+=e.vertical*g*t,c&&(this.velocity.y+=6.5*t);const v=Math.abs(e.throttle)>.08||Math.abs(e.strafe)>.08||c,m=v?o.linDampMove*.72:o.linDampIdle*.78,p=Math.exp(-m*t);if(this.velocity.x*=p,this.velocity.z*=p,this.velocity.y*=Math.exp(-o.vertDamp*.7*t),!v&&Math.abs(e.vertical)<.08){const H=Math.hypot(this.velocity.x,this.velocity.z);if(H>.001){const X=Math.min(H,(o.id==="easy"?26:o.id==="standard"?12:4)*t);this.velocity.x-=this.velocity.x/H*X,this.velocity.z-=this.velocity.z/H*X}Math.hypot(this.velocity.x,this.velocity.z)<(o.id==="easy"?1.8:.55)&&(this.velocity.x=0,this.velocity.z=0)}const _=c?92+this.upgrades.thrusters*6:50+this.upgrades.thrusters*4,E=Math.hypot(this.velocity.x,this.velocity.z);if(E>_){const H=_/E;this.velocity.x*=H,this.velocity.z*=H}const y=(this.hoverLock||o.alwaysHover)&&Math.abs(e.vertical)<.15&&!c;if(!y)this.captureHover=!0;else if(this.captureHover){const H=i.heightAt(this.group.position.x,this.group.position.z);this.hoverAgl=It(this.group.position.y-H,6,90),this.captureHover=!1}const P=s.pad;if(P&&o.padAssist>0&&!this.landed){const H=P.padX-this.group.position.x,X=P.padZ-this.group.position.z,W=Math.hypot(H,X),J=this.group.position.y-i.heightAt(this.group.position.x,this.group.position.z);if(W<o.padRadius&&J<28&&e.vertical<-.05){const G=o.padAssist*(1-W/o.padRadius);this.velocity.x+=H*G*2.4*t,this.velocity.z+=X*G*2.4*t,this.velocity.y<-6&&(this.velocity.y+=18*G*t),this.hoverAgl=Math.min(this.hoverAgl,Math.max(8,J))}}this.group.position.addScaledVector(this.velocity,t);const b=this.group.position.x,T=this.group.position.z;if(n)for(let H=0;H<n.length;H++){const X=n[H],W=b-X.x,J=T-X.z,G=Math.hypot(W,J);if(G<X.r&&G>.001&&this.group.position.y<X.top){const rt=X.r-G;this.group.position.x+=W/G*rt,this.group.position.z+=J/G*rt}}const R=i.heightAt(this.group.position.x,this.group.position.z),S=this.group.position.y-R;if(S<o.cushionAlt&&this.velocity.y<0&&!this.landed){const H=1-S/o.cushionAlt;this.velocity.y+=o.cushion*H*t,this.velocity.y<-10&&(this.velocity.y*=Math.exp(-o.cushion*.08*t))}if(y&&S<160&&!this.landed){const H=this.hoverAgl-S;this.velocity.y+=f*t,this.velocity.y+=(H*11.5-this.velocity.y*6.2)*t}const x=2.35;if(this.group.position.y<=R+x){const H=Math.max(0,-this.velocity.y);this.group.position.y=R+x,this.velocity.y=Math.max(0,this.velocity.y),this._impact=H;const X=o.id==="easy"?12:o.id==="standard"?9:8;Math.hypot(this.velocity.x,this.velocity.z)<X&&e.throttle<=.1&&!c&&e.vertical<=0&&H<o.hardLand+10?(this.velocity.x*=Math.exp(-8*t),this.velocity.z*=Math.exp(-8*t),this.landed=!0,Math.hypot(this.velocity.x,this.velocity.z)<.35&&(this.velocity.x=0,this.velocity.z=0)):(this.landed=!1,this.velocity.x*=Math.exp(-1.4*t),this.velocity.z*=Math.exp(-1.4*t)),this.landed&&(e.vertical>.2||c||e.throttle>.2)&&(this.landed=!1,this.hoverAgl=14,this.captureHover=!1)}else this.landed=!1;const F=1-this.upgrades.armor*.08;if(this._impact>o.hardLand&&this.applyDamage((this._impact-o.hardLand)*1.55*F),this.shieldDelay>0)this.shieldDelay-=t;else if(!this.dead){const H=5+this.upgrades.shields*2.4;this.shield=Math.min(this.shieldMax,this.shield+H*t)}const B=this.landed?.08:.38;this.engine=It(B+Math.abs(e.throttle)*.55+(c?.7:0)+Math.abs(e.vertical)*.4,0,1.7)}_visuals(t,e,i){!this.engine&&this.engine!==0&&(this.engine=.3);const n=.86+Math.random()*.28,s=(.28+this.engine*2.35)*n,o=.68+this.engine*.58;this.plumeL.scale.set(o,s,o),this.plumeR.scale.set(o,s,o),this.coreL.scale.set(o*.45,s*.72,o*.45),this.coreR.scale.set(o*.45,s*.72,o*.45);const a=e&&e.boost;this.plumeMat.color.setRGB(a?1.35:.28,a?.78:1.5,a?.3:2.55),this.nozzleMat.color.setRGB(a?1.55:.22,a?.92:1.15,a?.32:1.85),this.intakeMat.color.setRGB(.2+this.engine*.25,1.1+this.engine*.4,1.8+this.engine*.5);const c=It(1-(i-3)/24,0,1),l=this.landed?.12:0;for(const g of this.legs){const v=g.userData.side,m=g.userData.front,p=1-c;g.rotation.z=-v*(.18+p*1.08),g.rotation.x=-m*p*.52,g.position.y=-.42-l}this.shieldMat.opacity=this.shieldFlash*.5,this.shieldFlash=Math.max(0,this.shieldFlash-t*1.7);const h=1+Math.sin(this.time*28)*this.shieldFlash*.03;this.shieldMesh.scale.setScalar(h);const u=Math.sin(this.time*5.5)>0;this.navRed.visible=u,this.navGreen.visible=!u||this.engine>.5;const d=Math.sin(this.time*9.5)>.72;this.strobe.visible=d,this.strobeTail.visible=Math.sin(this.time*7.2+1.2)>.55;const f=It(1-i/42,0,1);if(this.spot.intensity=f*(32+this.engine*54),e){const g={up:e.vertical>.2||e.boost?1:0,down:e.vertical<-.2?1:0,left:e.strafe<-.2?1:0,right:e.strafe>.2?1:0,yawL:e.yawStick<-.2||e.lookX<-.01?1:0,yawR:e.yawStick>.2||e.lookX>.01?1:0};for(const v of this.rcs){const m=g[v.userData.key]||0;v.material.opacity=m?.75+Math.random()*.25:0,v.scale.setScalar(m?.8+Math.random()*.5:.2)}}}}const Xl=[8319231,16756794,16766314,9358335,16742972,11993048,6547412,13088511];function Cg(r){const t=document.createElement("canvas");t.width=t.height=128;const e=t.getContext("2d");e.fillStyle="#070b10",e.fillRect(0,0,128,128);for(let n=8;n<120;n+=16)for(let s=8;s<120;s+=14)Math.random()>.22&&(e.fillStyle=Math.random()>.55?"#ffd7a8":r,e.fillRect(s,n,8,10));const i=new es(t);return i.colorSpace=_e,i}function Pg(r){const t=document.createElement("canvas");t.width=512,t.height=128;const e=t.getContext("2d");e.clearRect(0,0,512,128),e.fillStyle="rgba(3, 10, 14, 0.62)",e.fillRect(36,28,440,72),e.strokeStyle="rgba(150, 236, 255, 0.9)",e.lineWidth=4,e.strokeRect(36,28,440,72),e.fillStyle="#e7fbff",e.font='700 40px "Share Tech Mono", ui-monospace, monospace',e.textAlign="center",e.textBaseline="middle",e.fillText(r,256,66);const i=new es(t);i.colorSpace=_e;const n=new yr({map:i,transparent:!0,depthWrite:!1}),s=new ma(n);return s.position.y=24,s.scale.set(22,5.5,1),s}const Lg=`
  varying vec3 vN;
  varying vec3 vW;
  void main() {
    vec4 w = modelMatrix * vec4(position, 1.0);
    vW = w.xyz;
    vN = normalize(mat3(modelMatrix) * normal);
    gl_Position = projectionMatrix * viewMatrix * w;
  }
`,Ig=`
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
`;function le(r,t,e,i,n,s,o=0,a=0,c=0){const l=new Q(t,e);return l.position.set(i,n,s),l.rotation.set(o,a,c),l.castShadow=!0,l.receiveShadow=!0,r.add(l),l}function Dg(r,t){const e=new Ge;e.position.set(r.padX-r.x,.08,r.padZ-r.z);const i=new Q(new Jt(12.5,12.8,.18,40),new Ht({color:1712424,metalness:.7,roughness:.42,emissive:t,emissiveIntensity:.18}));i.receiveShadow=!0,e.add(i);const n=new Q(new pi(11.2,.18,8,40),new Ft({color:new Z(t).multiplyScalar(1.4),toneMapped:!1}));n.rotation.x=Math.PI/2,n.position.y=.16,e.add(n);const s=new Q(new Mr(3.2,4.4,4),new Ft({color:t,side:be,toneMapped:!1}));s.rotation.x=-Math.PI/2,s.rotation.z=Math.PI/4,s.position.y=.2,e.add(s);const o=new se(.28,8,8),a=[];for(let c=0;c<10;c++){const l=c/10*Math.PI*2,h=new Q(o,new Ft({color:new Z(t).multiplyScalar(1.8),toneMapped:!1}));h.position.set(Math.cos(l)*12.2,.45,Math.sin(l)*12.2),e.add(h),a.push(h)}return r.padMats={disc:i.material,ring:n.material,lamps:a},e}function Ug(r,t,e,i,n){const s=new Ht({color:791064,emissive:16777215,emissiveMap:Cg(t===5?"#d8ffe8":"#9be7ff"),emissiveIntensity:1.6,roughness:.35,metalness:.2});if(t===0)le(r,new ht(4.2,5.5,4.2),s,0,3.1,0),le(r,new ht(2.2,3.2,2.2),i,-3.2,1.8,1.4),le(r,new ht(6.5,1.4,2.2),n,4.5,.8,-2);else if(t===1){le(r,new Jt(1.3,1.5,3.2,12),i,-2.5,1.7,1),le(r,new Jt(1.1,1.2,2.4,12),i,2.4,1.3,-1.2);const o=le(r,new Jt(.12,.18,16,8),n,.5,8,-.4);o.castShadow=!0,le(r,new se(.35,10,10),new Ft({color:e,toneMapped:!1}),.5,16.2,-.4),le(r,new ht(3.4,2.2,3.4),s,0,1.4,2.2)}else if(t===2)le(r,new se(4.2,20,12,0,Math.PI*2,0,Math.PI/2),new Ht({color:13170116,emissive:1654824,emissiveIntensity:.4,transparent:!0,opacity:.35,roughness:.1}),5.5,0,1.5),le(r,new ht(3,2.4,3),s,0,1.4,0),le(r,new ht(5,.3,1.2),n,-4,.4,3);else if(t===3){const o=new Ht({color:1054752,emissive:1454666,emissiveIntensity:.6,metalness:.6,roughness:.3});for(let a=-1;a<=1;a++)le(r,new ht(7.5,.08,2.2),o,a*.2,.6,8+a*2.6,-.7,.2,0);le(r,new ht(3.2,3.4,3.2),s,0,1.9,0)}else if(t===4)le(r,new ht(7,1.6,4),n,0,.9,2),le(r,new ht(.25,.25,8),i,3.2,3.2,1,0,0,.4),le(r,new ht(.2,2.4,.2),i,6.4,1.8,3.6),le(r,new ht(2.4,2.8,2.4),s,-2.2,1.6,-1);else if(t===5){const o=new Ft({color:new Z(.8,2.2,1.3),toneMapped:!1});le(r,new ht(1.6,.2,.45),o,0,4.2,6.1),le(r,new ht(.45,.2,1.6),o,0,4.2,6.1),le(r,new ht(4,3,3.2),s,0,1.7,0),le(r,new ht(2.2,1.6,2.2),i,3.4,.9,-1.5)}else if(t===6){const o=[3819092,9067058,2899526,5591626];for(let a=0;a<4;a++)le(r,new ht(2.4,1.5,1.3),new Ht({color:o[a],metalness:.5,roughness:.5}),-6+a*1.6,.8,4.5),le(r,new ht(2.2,1.2,1.2),new Ht({color:o[(a+1)%4],metalness:.5,roughness:.55}),3,.7+a%2*1.2,-4);le(r,new ht(3,3.6,3),s,0,2,0)}else{le(r,new ht(3.4,2.6,3.4),s,0,1.5,0);for(let a=0;a<3;a++)le(r,new Jt(.05,.07,8+a,6),n,-2+a*2.1,4+a*.4,-2);le(r,new Jt(1.6,1.6,.12,16),i,4.5,3.2,2.4,.6,.4,0).scale.set(1,.4,1)}}function Ng(r){const t=Xl[r.variant%Xl.length],e=new Ge;e.position.set(r.x,r.groundY,r.z);const i=new Ht({color:10134446,metalness:.72,roughness:.38}),n=new Ht({color:2106926,metalness:.55,roughness:.5}),s=new Q(new Vi(12.4,32),new Ht({color:1185564,metalness:.4,roughness:.7}));s.rotation.x=-Math.PI/2,s.position.y=.02,s.receiveShadow=!0,e.add(s),Ug(e,r.variant,t,i,n);const o=r.variant===0?13.5:11.5,a=new ye({uniforms:{uColor:{value:new Z(t)},uCam:{value:new A},uDistress:{value:0},uPulse:{value:0}},vertexShader:Lg,fragmentShader:Ig,transparent:!0,depthWrite:!1,side:be}),c=new Q(new se(o,36,20,0,Math.PI*2,0,Math.PI/2),a);c.position.y=.05,c.renderOrder=2,e.add(c);const l=new Q(new pi(o,.22,8,40),new Ht({color:14147044,metalness:.8,roughness:.3}));l.rotation.x=Math.PI/2,l.position.y=.2,e.add(l);const h=new Q(new se(.42,12,12),new Ft({color:new Z(.6,2.2,2),toneMapped:!1}));h.position.set(o*.72,8.5,0),e.add(h);const u=new Q(new Jt(.06,.08,8.5,6),n);u.position.set(o*.72,4.2,0),e.add(u);const d=new _r(t,0,36,2);d.position.set(0,6,0),e.add(d);const f=new _r(t,0,28,2);f.position.copy(h.position),e.add(f);const g=Pg(r.name);return e.add(g),e.add(Dg(r,t)),r.group=e,r.domeMat=a,r.beacon=h,r.light=d,r.beaconLight=f,r.label=g,r.accent=t,r.radius=o,e}const Og={hauler:16756794,satellite:9358335,rover:8257448,pod:16743050,crystal:10485759};function Fg(){return{metal:new Ht({color:5918792,metalness:.58,roughness:.58}),dark:new Ht({color:2235418,metalness:.42,roughness:.7}),rust:new Ht({color:6961704,metalness:.4,roughness:.72}),panel:new Ht({color:1714232,metalness:.55,roughness:.32,emissive:1056816,emissiveIntensity:.45}),ice:new Ft({color:new Z(.55,2.4,2.8),toneMapped:!1}),genesis:new Ft({color:new Z(1.7,2.15,.55),toneMapped:!1})}}function ue(r,t,e,i,n,s,o=0,a=0,c=0){const l=new Q(t,e);return l.position.set(i,n,s),l.rotation.set(o,a,c),l.castShadow=!0,l.receiveShadow=!0,r.add(l),l}function zg(r,t){ue(r,new ht(8.4,1.5,2.8),t.metal,0,.45,0,0,0,.22),ue(r,new ht(2.4,1.2,2.1),t.dark,-4.2,.2,.35,0,0,.55),ue(r,new ht(2.2,1.1,1.8),t.rust,3.6,.7,-.4,.2,.3,-.4),ue(r,new ht(1.6,1.4,1.6),t.metal,1.2,1.15,.8,.4,.2,.1),ue(r,new ht(.12,1.8,1.3),t.dark,3.1,1.4,0,0,0,-.5),ue(r,new Jt(.35,.4,1.4,8),t.dark,-1.4,.2,1.5,.8,0,.4)}function Bg(r,t){ue(r,new ht(1.6,1.2,1.6),t.metal,0,.7,0,.3,.4,.2),ue(r,new Jt(1.7,1.7,.1,16),t.panel,1.8,1.1,.2,.9,.2,.3),ue(r,new ht(3.4,.06,1.3),t.panel,-2.1,.85,.4,.2,.5,-.4),ue(r,new ht(3.1,.06,1.2),t.panel,2.4,.4,-.8,-.5,-.2,.6),ue(r,new Jt(.06,.08,2.4,6),t.dark,.2,1.8,-.3,.4,0,.2),ue(r,new se(.22,8,8),t.ice,.2,2.9,-.6)}function kg(r,t){ue(r,new ht(3.4,.7,2.1),t.metal,0,.55,0,.15,.3,.35),ue(r,new ht(1.3,.7,1.4),t.dark,-.6,1.05,.1,.2,0,.2);const e=new Jt(.48,.48,.28,10);ue(r,e,t.dark,-1.2,.35,1.15,0,0,Math.PI/2),ue(r,e,t.dark,1.15,.28,1.05,.4,0,Math.PI/2),ue(r,e,t.dark,-1.05,.55,-1.1,.8,.2,1.2),ue(r,new Jt(.05,.07,1.8,6),t.metal,.8,1.5,-.2,.5,0,.3)}function Hg(r,t){ue(r,new Jt(.85,.95,2.6,12),t.rust,0,.7,0,.9,.2,.4),ue(r,new se(.88,12,10),t.metal,.9,.55,.7),ue(r,new ht(.7,.18,.7),t.dark,-1.1,.2,-.4,.3,.4,0),ue(r,new pi(.7,.08,8,14),t.metal,.1,.85,.1,.9,0,.3)}function Gg(r,t){ue(r,new bs(1.5,0),t.dark,0,.4,0,.4,.6,.2),ue(r,new bs(.9,0),t.metal,1.3,.25,.6,.2,1.1,.4),ue(r,new ya(.7,0),t.dark,-1.1,.2,-.5,.5,.3,.8)}function Vg(r,t){const e=new Ge;e.position.set(r.x,r.groundY,r.z),e.rotation.y=t;const i=Fg(),n=r.kind||"hauler";n==="satellite"?Bg(e,i):n==="rover"?kg(e,i):n==="pod"?Hg(e,i):n==="crystal"?Gg(e,i):zg(e,i);const s=new Ge,o=new Ts(.5,0),a=n==="crystal"?7:3;for(let g=0;g<a;g++){const v=new Q(o,i.ice);v.position.set((g-a/2)*.55,.85+g%2*.4,g%3*.32),v.rotation.set(g,g*.6,.2),v.scale.setScalar(.55+g%3*.22),s.add(v)}e.add(s);const c=new Q(new Ts(.72,0),i.genesis);c.position.set(.15,1.35,-.2),c.rotation.set(.4,.7,.2),c.visible=!!(r.loot&&r.loot.genesis),e.add(c);const l=new Q(new se(.55,8,8),new Ft({color:new Z(.35,.32,.3),transparent:!0,opacity:.28,depthWrite:!1}));l.position.set(.4,1.6,.2),e.add(l);const h=Og[n]||10485759,u=new Q(new Jt(.18,.55,48,10,1,!0),new Ft({color:new Z(h).multiplyScalar(1.6),transparent:!0,opacity:.38,blending:we,depthWrite:!1,side:be,toneMapped:!1}));u.position.y=24,e.add(u);const d=new Q(new se(.38,10,10),new Ft({color:new Z(h).multiplyScalar(2.1),toneMapped:!1}));d.position.y=2.4,e.add(d);const f=new _r(h,0,22,2);return f.position.set(0,2.2,0),e.add(f),r.group=e,r.crystals=s,r.genesisMesh=c,r.light=f,r.beam=u,r.cap=d,r.smoke=l,r.beaconColor=h,r.impactFlash=0,e}class Wg{constructor(t,e){this.scene=t,this.terrain=e,this.colonies=e.colonies,this.wrecks=e.wrecks,this.waypoint=null,this.respawnSeq=0,this._cam=new A;for(const n of this.colonies)t.add(Ng(n));this.wrecks.forEach((n,s)=>t.add(Vg(n,s*.7)));const i=new Jt(.22,.22,1,10,1,!0);i.translate(0,.5,0),this.beam=new Q(i,new Ft({color:new Z(.5,2.2,2.8),transparent:!0,opacity:.35,blending:we,depthWrite:!1,side:be,toneMapped:!1})),this.beam.visible=!1,this.beam.frustumCulled=!1,t.add(this.beam),this._dir=new A,this._up=new A(0,1,0)}padUnder(t,e){let i=null,n=13;for(const s of this.colonies){const o=Math.hypot(t-s.padX,e-s.padZ);o<n&&(n=o,i=s)}return i}nearestWreck(t,e,i){let n=null,s=i;for(const o of this.wrecks){if(o.salvaged||o.active===!1)continue;const a=Math.hypot(t-o.x,e-o.z);a<s&&(s=a,n=o)}return n}nearestFailedColony(t,e,i){let n=null,s=i;for(const o of this.colonies){if(o.stabilized||!(o.failed||o.o2<=0||o.power<=0||o.supplies<=0)||o.plundered)continue;const c=Math.hypot(t-o.x,e-o.z);c<s&&(s=c,n=o)}return n}liveWreckCount(){let t=0;for(const e of this.wrecks)e.active!==!1&&!e.salvaged&&!e.darkSide&&(t+=1);return t}restyleWreck(t){t.group&&(t.group.position.set(t.x,t.groundY,t.z),t.group.visible=t.active!==!1,t.genesisMesh&&(t.genesisMesh.visible=!!(t.loot&&t.loot.genesis)&&!t.salvaged),t.crystals&&(t.crystals.visible=!t.salvaged))}spawnFreshWreck(t=Math.random){const i=this.wrecks.filter(l=>!l.darkSide&&(l.salvaged||l.active===!1))[0]||this.wrecks.find(l=>!l.darkSide);if(!i)return null;let n=0,s=0;for(let l=0;l<70;l++){const h=t()*Math.PI*2,u=160+t()*1180;n=Math.cos(h)*u,s=Math.sin(h)*u;const d=this.colonies.some(g=>Math.hypot(g.x-n,g.z-s)<120),f=this.wrecks.some(g=>g!==i&&g.active!==!1&&!g.salvaged&&Math.hypot(g.x-n,g.z-s)<130);if(!d&&!f)break}const o=["hauler","satellite","rover","pod","crystal"],a=o[this.respawnSeq%o.length];this.respawnSeq+=1;const c=a==="crystal"?{ice:3+Math.floor(t()*3),relic:1}:a==="hauler"?{titanium:3,he3:1,ice:1}:a==="satellite"?{relic:1,titanium:1,ice:1}:a==="rover"?{titanium:2,meds:1,he3:1}:{meds:2,water:2,o2:1};return(a==="crystal"||t()>.78)&&(c.genesis=1),i.kind=a,i.name=`IMPACT ${String(this.respawnSeq).padStart(2,"0")}`,i.x=n,i.z=s,i.groundY=this.terrain.heightAt(n,s),i.loot=c,i.ice=c.ice||0,i.salvaged=!1,i.salvageTime=0,i.active=!0,i.fresh=!0,i.impactFlash=2.4,this.restyleWreck(i),i}update(t,e,i){const n=performance.now()*.001;this._cam.copy(e.position);for(const s of this.colonies){s.stabilized?(s.o2=100,s.power=100,s.supplies=100,s.failed=!1,s.distress=0):i&&(s.o2=Math.max(0,s.o2-s.rates.o2*t),s.power=Math.max(0,s.power-s.rates.power*t),s.supplies=Math.max(0,s.supplies-s.rates.supplies*t));const o=Math.min(s.o2,s.power,s.supplies);s.distress=s.stabilized?0:It(1-o/100,0,1),s.failed=!s.stabilized&&o<=0;const a=.5+.5*Math.sin(n*(1.2+s.distress*7)+s.x);s.domeMat.uniforms.uCam.value.copy(this._cam),s.domeMat.uniforms.uDistress.value=s.stabilized?0:s.distress,s.domeMat.uniforms.uPulse.value=a;const c=Math.hypot(e.position.x-s.x,e.position.z-s.z),l=c<260,h=new Z(s.accent),u=new Z(16722456),d=new Z(.35,1.85,.72),f=new Z(1.7,1.35,.35),g=s.stabilized?d.clone().lerp(f,.45+a*.2):h.clone().lerp(u,s.distress);s.stabilized?s.domeMat.uniforms.uColor.value.copy(d).lerp(f,.4):s.domeMat.uniforms.uColor.value.set(s.accent),s.beacon.material.color.copy(g).multiplyScalar(s.failed?.4:s.stabilized?2.1+a*.4:1.6+a*s.distress),s.light.color.copy(g),s.beaconLight.color.copy(g),s.light.intensity=l?s.failed?4:s.stabilized?42:36*(1-s.distress*.45):0,s.beaconLight.intensity=l?s.failed?6*a:s.stabilized?22+a*8:18+a*10:s.distress>.45?10:0;const v=It(c*.045,8,26);if(s.label.scale.set(v*4,v,1),s.padMats){const m=c<80;s.padMats.disc.emissive.set(s.stabilized?8257456:m?3801008:s.accent),s.padMats.disc.emissiveIntensity=s.stabilized?.62:m?.45:.16+s.distress*.3}}for(const s of this.wrecks){const o=s.active!==!1&&!s.salvaged;if(s.group&&(s.group.visible=s.active!==!1),s.impactFlash>0&&(s.impactFlash=Math.max(0,s.impactFlash-t)),o){s.crystals.rotation.y+=t*.6,s.crystals.visible=!0,s.genesisMesh&&(s.genesisMesh.visible=!!(s.loot&&s.loot.genesis),s.genesisMesh.rotation.y+=t*1.4,s.genesisMesh.position.y=1.35+Math.sin(n*2.4+s.x)*.12);const a=Math.hypot(e.position.x-s.x,e.position.z-s.z),c=.55+.45*Math.sin(n*3.2+s.x),l=s.impactFlash>0?1.8+s.impactFlash:1;s.light.intensity=(a<420?10+c*10:4)*l,s.beam&&(s.beam.visible=!0,s.beam.material.opacity=(.22+c*.28)*(s.darkSide?1.25:1)*l,s.beam.rotation.y+=t*.4,s.loot&&s.loot.genesis?s.beam.material.color.setRGB(1.6,2,.45):s.darkSide&&s.beam.material.color.setRGB(1.8,.55,.25)),s.cap&&(s.cap.visible=!0,s.cap.scale.setScalar((.9+c*.25)*l)),s.smoke&&(s.smoke.position.y=1.5+Math.sin(n*1.4+s.z)*.25,s.smoke.material.opacity=.18+c*.12)}else s.crystals&&(s.crystals.visible=!1),s.genesisMesh&&(s.genesisMesh.visible=!1),s.light&&(s.light.intensity=0),s.beam&&(s.beam.visible=!1),s.cap&&(s.cap.visible=!s.salvaged&&s.active!==!1)}}setBeam(t,e,i){if(this.beam.visible=i,!i)return;this._dir.copy(e).sub(t);const n=this._dir.length();if(n<.1){this.beam.visible=!1;return}this.beam.position.copy(t),this.beam.quaternion.setFromUnitVectors(this._up,this._dir.multiplyScalar(1/n)),this.beam.scale.set(1,n,1),this.beam.material.opacity=.25+Math.sin(performance.now()*.02)*.1}}const fo=`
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
`,Xg=`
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
`,Yg=`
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
`;function qg(){return new ye({transparent:!0,depthWrite:!1,blending:we,uniforms:{},vertexShader:`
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
    `})}function $g(){const r=ba(6275),t=8600,e=new Float32Array(t*3),i=new Float32Array(t*3),n=new Float32Array(t),s=new Float32Array(t),o=ln.clone().normalize(),a=new A(.22,.62,.75).normalize();let c=0,l=0;for(;c<t&&l<t*8;){l++;const d=Math.acos(2*r()-1),f=r()*Math.PI*2,g=new A(Math.sin(d)*Math.cos(f),Math.cos(d),Math.sin(d)*Math.sin(f)),v=c>4200;if(v&&Math.abs(g.dot(a))>.16+r()*.08||g.dot(o)>.955)continue;const m=12500;e[c*3]=g.x*m,e[c*3+1]=g.y*m,e[c*3+2]=g.z*m;const p=r();p>.92?(i[c*3]=1,i[c*3+1]=.86,i[c*3+2]=.7):p>.8?(i[c*3]=.75,i[c*3+1]=.86,i[c*3+2]=1):(i[c*3]=.92,i[c*3+1]=.95,i[c*3+2]=1);const _=v?.25+r()*.45:r();n[c]=(_>.97?3.1:_>.85?2.05:1.28)*(v?.85:1),s[c]=v?.4+_*.55:.55+_*1.5,c++}const h=new Re;h.setAttribute("position",new xe(e.subarray(0,c*3),3)),h.setAttribute("aColor",new xe(i.subarray(0,c*3),3)),h.setAttribute("aSize",new xe(n.subarray(0,c),1)),h.setAttribute("aBright",new xe(s.subarray(0,c),1));const u=new Tc(h,qg());return u.frustumCulled=!1,u.renderOrder=-10,u.name="stars",u}function Kg(){const r=new se(ao,96,64),t=new ye({uniforms:{uSun:{value:Li.clone()},uCam:{value:new A},uTime:{value:0}},vertexShader:fo,fragmentShader:Xg}),e=new Q(r,t);e.position.copy(ln),e.name="earth";const i=new se(ao*1.055,64,48),n=new ye({uniforms:{uSun:{value:Li.clone()},uCam:{value:new A}},vertexShader:fo,fragmentShader:Yg,transparent:!0,depthWrite:!1,blending:we,side:Ii}),s=new Q(i,n);s.position.copy(ln),s.renderOrder=1,s.name="atmosphere";const o=new se(ao*1.018,64,48),a=new ye({uniforms:{uSun:{value:Li.clone()},uCam:{value:new A},uTime:{value:0}},vertexShader:fo,fragmentShader:`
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
    `,transparent:!0,depthWrite:!1}),c=new Q(o,a);return c.position.copy(ln),c.renderOrder=1,c.name="earth-clouds",{earth:e,atmo:s,clouds:c,mat:t,atmoMat:n,cloudMat:a}}function Zg(){const r=document.createElement("canvas");r.width=r.height=128;const t=r.getContext("2d"),e=t.createRadialGradient(64,64,0,64,64,64);e.addColorStop(0,"rgba(255,255,255,1)"),e.addColorStop(.18,"rgba(255,244,220,0.95)"),e.addColorStop(.42,"rgba(255,186,96,0.35)"),e.addColorStop(1,"rgba(255,140,40,0)"),t.fillStyle=e,t.fillRect(0,0,128,128);const i=new es(r);i.colorSpace=_e;const n=new yr({map:i,color:new Z(2.4,1.7,1.05),blending:we,transparent:!0,depthWrite:!1,toneMapped:!1}),s=new ma(n);return s.position.copy(Li).multiplyScalar(9800),s.scale.set(520,520,1),s.renderOrder=-5,s.name="sun",s}function Jg(r){const t=$g(),{earth:e,atmo:i,clouds:n,mat:s,atmoMat:o,cloudMat:a}=Kg(),c=Zg();r.add(t,e,n,i,c);const l=new Q(new se(1,24,16),new Ft({color:new Z(.18,.22,.32),transparent:!0,opacity:0,side:Ie,depthWrite:!1}));l.visible=!1,r.add(l);const h=new Qr(16773855,5.4);h.name="sun-light",h.castShadow=!0,h.shadow.mapSize.set(2048,2048),h.shadow.bias=-18e-5,h.shadow.normalBias=.045,h.shadow.camera.near=20,h.shadow.camera.far=460;const u=120;h.shadow.camera.left=-u,h.shadow.camera.right=u,h.shadow.camera.top=u,h.shadow.camera.bottom=-u,h.shadow.camera.updateProjectionMatrix(),r.add(h),r.add(h.target);const d=new Qr(8300248,.42);d.name="earthshine",d.position.copy(ln),r.add(d),r.add(d.target);const f=new qu(2766928,658192,.22);r.add(f);const g=new Qr(10401496,.38);return g.position.set(-.4,.15,-.8),r.add(g),{stars:t,earth:e,clouds:n,atmo:i,sun:c,sunLight:h,earthShine:d,update(v,m){s.uniforms.uCam.value.copy(v.position),s.uniforms.uTime.value=m,o.uniforms.uCam.value.copy(v.position),a.uniforms.uCam.value.copy(v.position),a.uniforms.uTime.value=m,n.rotation.y=m*.012,t.rotation.y=m*.002},follow(v){h.position.set(v.x+Li.x*200,v.y+Li.y*200,v.z+Li.z*200),h.target.position.set(v.x,v.y,v.z),d.target.position.set(v.x,v.y,v.z)},setNight(v){const m=Math.max(0,Math.min(1,v||0));h.intensity=5.4*(1-m*.92),f.intensity=.22*(1-m*.55)+m*.06,g.intensity=.38*(1-m*.4),d.intensity=.42+m*.28,c.material.opacity=1-m*.75}}}function jg(r,t){const i=[new A(1,0,0),new A(-1,0,0),new A(0,1,0),new A(0,-1,0),new A(0,0,1),new A(0,0,-1)],n=ln.clone().normalize(),s=i.map(l=>{const h=document.createElement("canvas");h.width=h.height=32;const u=h.getContext("2d");if(u.fillStyle="#000000",u.fillRect(0,0,32,32),l.dot(Li)>.55){const g=u.createRadialGradient(16,16,1,16,16,15.36);g.addColorStop(0,"#fff6e8"),g.addColorStop(.25,"#ffc27a"),g.addColorStop(1,"rgba(0,0,0,0)"),u.fillStyle=g,u.fillRect(0,0,32,32)}if(l.dot(n)>.45){const g=u.createRadialGradient(16,16,2,16,16,16);g.addColorStop(0,"#b9dcff"),g.addColorStop(.4,"#1d4f86"),g.addColorStop(1,"rgba(0,0,0,0)"),u.fillStyle=g,u.fillRect(0,0,32,32)}return l.y<-.6&&(u.fillStyle="#2c2b30",u.fillRect(0,0,32,32)),h}),o=new pa(s);o.colorSpace=_e,o.needsUpdate=!0;const a=new ea(r),c=a.fromCubemap(o);return a.dispose(),t.environment=c.texture,t.environmentIntensity=.72,c.texture}const Qg=[{id:"vesper",name:"VESPER DOME",role:"ORBITAL TRADE HUB",variant:0,o2:88,power:92,supplies:80,rates:[.012,.01,.011],stock:{o2:30,water:18,he3:8,ice:2,meds:12,titanium:10,shield:4,relic:1}},{id:"kite",name:"KITE STATION",role:"HELIUM RELAY",variant:1,o2:34,power:17,supplies:29,rates:[.048,.072,.044],stock:{o2:2,water:2,he3:1,ice:0,meds:1,titanium:1,shield:0,relic:0}},{id:"helios",name:"HELIOS BASIN",role:"AGRICULTURE",variant:2,o2:46,power:41,supplies:19,rates:[.038,.032,.058],stock:{o2:6,water:10,he3:1,ice:0,meds:2,titanium:2,shield:0,relic:0}},{id:"marlowe",name:"MARLOWE CRATER",role:"SOLAR ARRAY",variant:3,o2:24,power:51,supplies:28,rates:[.064,.02,.04],stock:{o2:1,water:3,he3:5,ice:0,meds:2,titanium:3,shield:1,relic:0}},{id:"icarus",name:"ICARUS RIDGE",role:"REGOLITH MINE",variant:4,o2:55,power:22,supplies:36,rates:[.03,.06,.038],stock:{o2:4,water:2,he3:2,ice:7,meds:1,titanium:8,shield:1,relic:0}},{id:"nyx",name:"NYX HOLLOW",role:"TRAUMA WARD",variant:5,o2:20,power:28,supplies:14,rates:[.058,.042,.066],stock:{o2:1,water:1,he3:0,ice:0,meds:4,titanium:1,shield:1,relic:0}},{id:"brack",name:"BRACK ANCHOR",role:"FREIGHT PORT",variant:6,o2:64,power:57,supplies:72,rates:[.026,.022,.018],stock:{o2:16,water:12,he3:6,ice:4,meds:7,titanium:9,shield:3,relic:1}},{id:"sable",name:"SABLE MESA",role:"DEEP SURVEY",variant:7,o2:30,power:25,supplies:27,rates:[.05,.052,.046],stock:{o2:3,water:2,he3:3,ice:1,meds:2,titanium:2,shield:1,relic:1}}],tv=[{x:0,z:0},{x:520,z:280},{x:-180,z:760},{x:-900,z:160},{x:-680,z:-640},{x:140,z:-820},{x:980,z:-240},{x:780,z:690}],Yl=["HAULER CINDER","POD OAS-4","ROVER MERRIN","SAT LARK-19","CRYSTAL RIME","BARGE MOTT","HAULER BLUE ASH","POD KITE-2","ROVER DUST","SAT VESPER-7","CRYSTAL HELIOS","HAULER BRACK","POD NYX-9","ROVER ICARUS","SAT SABLE","CRYSTAL MARLOWE","HAULER TETHYS","POD OAS-11","ROVER KEPLER","SAT RELAY-3","CRYSTAL SHADE","HAULER ORCUS"];function ev(r,t){const e=[],i=[[22,34,78],[34,80,190],[8,200,340]];for(const[n,s,o]of i)for(let a=0;a<n;a++){const c=r()*Math.PI*2,l=120+r()*1450,h=s+r()*(o-s),u=Math.cos(c)*l,d=Math.sin(c)*l;t.some(g=>Math.hypot(g.x-u,g.z-d)<h*.9+70)||e.push({x:u,z:d,r:h,depth:h*(.2+r()*.16),reach:h*1.32})}return e}function iv(r,t,e){let i=0;for(let n=0;n<e.length;n++){const s=e[n],o=r-s.x,a=t-s.z;if(o>s.reach||o<-s.reach||a>s.reach||a<-s.reach)continue;const c=o*o+a*a;if(c>s.reach*s.reach)continue;const l=Math.sqrt(c)/s.r;l<1&&(i-=(1-l*l)*s.depth);const h=l-1;i+=Math.exp(-h*h*18)*s.depth*.48}return i}function nv(r,t,e){const i=cg(r*78e-5+3.2,t*78e-5-1.4,5),n=hg(r*.00155+12,t*.00155-4);let s=(i-.42)*78+(n-.38)*34;s+=iv(r,t,e);const o=Gn(.5,.28,i);return s=li(s,-22+i*8,o*.8),s}function sv(){return Qg.map((r,t)=>{const e=tv[t],i=Math.hypot(e.x,e.z)||1,n=e.x===0&&e.z===0?0:e.x/i,s=e.x===0&&e.z===0?1:e.z/i;return{...r,rates:{o2:r.rates[0],power:r.rates[1],supplies:r.rates[2]},stock:{...r.stock},x:e.x,z:e.z,padX:e.x+n*36,padZ:e.z+s*36,groundY:0,distress:0,failed:!1,stabilized:!1,plundered:!1}})}function rv(r,t){const e=[];for(let n=0;n<Yl.length;n++){let s=0,o=0;for(let h=0;h<80;h++){const u=r()*Math.PI*2,d=140+r()*1220;s=Math.cos(u)*d,o=Math.sin(u)*d;const f=t.some(v=>Math.hypot(v.x-s,v.z-o)<130),g=e.some(v=>Math.hypot(v.x-s,v.z-o)<145);if(!f&&!g)break}const a=Hl[n%Hl.length],c={...a.loot};a.key==="crystal"&&(c.ice=3+Math.floor(r()*4)),a.key==="hauler"&&r()>.45&&(c.ice=(c.ice||0)+1),(a.key==="crystal"||a.key==="satellite"||a.key==="hauler")&&r()>(a.key==="crystal"?.58:.82)&&(c.genesis=1),e.push({id:`wreck-${n}`,name:Yl[n],kind:a.key,x:s,z:o,groundY:0,loot:c,ice:c.ice||0,salvaged:!1,salvageTime:0,active:!0,darkSide:!1,fresh:!1})}const i=["DARK METEOR NYX","TERMINATOR SHARD","UMBRA CORE"];for(let n=0;n<3;n++){const s=-.55+n*.72+r()*.18,o=Hn+28+r()*70,a=Math.cos(s)*o,c=Math.sin(s)*o;e.push({id:`dark-${n}`,name:i[n],kind:"crystal",x:a,z:c,groundY:0,loot:{ice:3,relic:1,genesis:1,titanium:2},ice:3,salvaged:!1,salvageTime:0,active:!0,darkSide:!0,fresh:!1})}return e}function ql(r,t){const e=r%t;return e<0?e+t:e}function or(r,t,e){const i=qe/e,n=r/e,s=t/e,o=Math.floor(n),a=Math.floor(s),c=n-o,l=s-a,h=c*c*(3-2*c),u=l*l*(3-2*l),d=p=>(p%i+i)%i,f=Ve(d(o),d(a)),g=Ve(d(o+1),d(a)),v=Ve(d(o),d(a+1)),m=Ve(d(o+1),d(a+1));return f+(g-f)*h+(v-f)*u+(f-g-v+m)*h*u}function ov(r,t){r=ql(r,qe),t=ql(t,qe);let e=(or(r,t,32)-.5)*.2;e+=(or(r,t,16)-.5)*.09,e+=(or(r,t,8)-.5)*.04,e+=(or(r,t,4)-.5)*.018;const i=64,n=qe/i,s=Math.floor(r/i),o=Math.floor(t/i),a=c=>(c%n+n)%n;for(let c=-1;c<=1;c++)for(let l=-1;l<=1;l++){const h=a(s+l),u=a(o+c),d=Ve(h+11,u+3);if(d>.62)continue;const f=(h+Ve(h+2,u+8))*i,g=(u+Ve(h+6,u+1))*i;let v=r-f,m=t-g;v-=qe*Math.round(v/qe),m-=qe*Math.round(m/qe);const p=7+Ve(h+4,u+9)*16,_=Math.hypot(v,m)/p;_<1&&(e-=(1-_*_)*(.07+(1-d)*.08));const E=_-1;E>-.4&&E<.55&&(e+=Math.exp(-E*E*22)*.028)}return e}function av(){const t=new Float32Array(262144);for(let a=0;a<512;a++){const c=a/512*qe;for(let l=0;l<512;l++)t[a*512+l]=ov(l/512*qe,c)}const e=new Uint8Array(512*512*4),i=new Uint8Array(512*512*4),n=new Uint8Array(512*512*4),s=(a,c)=>t[(c+512)%512*512+(a+512)%512];for(let a=0;a<512;a++)for(let c=0;c<512;c++){const l=s(c,a),h=s(c-1,a),u=s(c+1,a),d=s(c,a-1),f=s(c,a+1);let g=(h-u)*11.5,v=(d-f)*11.5,m=qe/512*1.35;const p=Math.hypot(g,v,m)||1;g/=p,v/=p,m/=p;const _=(a*512+c)*4,E=Ve(c,a);let y=128+l*160+(E-.5)*26;y=It(y,86,198),e[_]=y,e[_+1]=y-1,e[_+2]=y+3,e[_+3]=255,i[_]=(g*.5+.5)*255,i[_+1]=(v*.5+.5)*255,i[_+2]=(m*.5+.5)*255,i[_+3]=255;const P=It(228-Math.max(0,l)*380+(E-.5)*12,90,250);n[_]=n[_+1]=n[_+2]=P,n[_+3]=255}const o=(a,c)=>{const l=new bc(a,512,512,ii);return l.colorSpace=c,l.wrapS=l.wrapT=Ss,l.magFilter=hi,l.minFilter=Gi,l.anisotropy=8,l.needsUpdate=!0,l.generateMipmaps=!0,l};return{albedo:o(e,_e),normal:o(i,ti),rough:o(n,ti)}}function lv(r,t){const e=new un(jn,jn,ms,ms);e.rotateX(-Math.PI/2);const i=e.attributes.position,n=e.attributes.uv,s=new Float32Array(i.count*3),o=new Float32Array(i.count);for(let h=0;h<i.count;h++){const u=i.getX(h),d=i.getZ(h),f=r(u,d);o[h]=f,i.setY(h,f),n.setXY(h,u/qe,d/qe)}const a=ms+1;for(let h=0;h<i.count;h++){i.getX(h),i.getZ(h);const u=h%a,d=h/a|0,f=d*a+Math.max(0,u-1),g=d*a+Math.min(ms,u+1),v=Math.max(0,d-1)*a+u,m=Math.min(ms,d+1)*a+u,p=Math.abs(o[f]-o[g])+Math.abs(o[v]-o[m]),_=o[h],E=Gn(-24,36,_),y=[.42,.43,.46],P=[.86,.83,.78];let b=li(y[0],P[0],E),T=li(y[1],P[1],E),R=li(y[2],P[2],E);const S=It(p/10,0,1);b=li(b,Math.min(1,b+.14),S),T=li(T,Math.min(1,T+.12),S),R=li(R,Math.min(1,R+.1),S);const x=.92+Ve(h,h*3)*.12;s[h*3]=b*x,s[h*3+1]=T*x,s[h*3+2]=R*x}e.setAttribute("color",new xe(s,3)),e.computeVertexNormals();const c=new Ht({map:t.albedo,normalMap:t.normal,roughnessMap:t.rough,roughness:1,metalness:.04,vertexColors:!0});c.normalScale.set(1.35,-1.35);const l=new Q(e,c);return l.receiveShadow=!0,l.castShadow=!0,l.name="regolith",l}function cv(r,t,e,i){const n=new bs(1,0),s=new Ht({color:9078400,roughness:.9,metalness:.06}),o=420,a=new Tu(n,s,o);a.receiveShadow=!0,a.castShadow=!1;const c=new fe;let l=0;const h=(f,g,v)=>e.some(m=>Math.hypot(m.x-f,m.z-g)<v||Math.hypot(m.padX-f,m.padZ-g)<v),u=(f,g,v,m)=>{if(l>=o||Math.hypot(f,g)>d)return;c.position.set(f,r(f,g)-m,g),c.rotation.set(i()*.6,i()*Math.PI*2,i()*.5),c.scale.set(v*(.7+i()*.6),v*(.45+i()*.5),v*(.7+i()*.7)),c.updateMatrix(),a.setMatrixAt(l,c.matrix);const p=.45+i()*.4;a.setColorAt(l,new Z(p,p*.98,p*.94)),l++},d=1560;for(let f=0;f<t.length&&l<o*.55;f++){const g=t[f],v=g.r>140?7:3;for(let m=0;m<v;m++){const p=i()*Math.PI*2,_=g.r*(.82+i()*.28);u(g.x+Math.cos(p)*_,g.z+Math.sin(p)*_,g.r>140?2.4+i()*2.2:1.1+i(),.35)}}for(;l<o;){const f=i()*Math.PI*2,g=40+i()*1450,v=Math.cos(f)*g,m=Math.sin(f)*g;h(v,m,70)||u(v,m,.8+i()*2.4,.25)}return a.instanceMatrix.needsUpdate=!0,a.instanceColor&&(a.instanceColor.needsUpdate=!0),a.count=l,a}function hv(r){const e=document.createElement("canvas");e.width=e.height=320;const i=e.getContext("2d",{willReadFrequently:!0}),n=i.createImageData(320,320),s=jn*.86;for(let o=0;o<320;o++){const a=(o/319-.5)*s;for(let c=0;c<320;c++){const l=(c/319-.5)*s,h=r(l,a),u=r(l+18,a),d=r(l,a+18),f=Math.abs(u-h)+Math.abs(d-h),g=Gn(-28,42,h);let v=li(58,186,g)+It(f*4.5,0,36);h<-80&&(v=18),v=It(v,0,255);const m=(o*320+c)*4;n.data[m]=v*.78,n.data[m+1]=v*.8,n.data[m+2]=v*.74,n.data[m+3]=255}}return i.putImageData(n,0,0),e}function uv(){const r=new Vi(14e3,72),t=new Ft({color:65795}),e=new Q(r,t);return e.rotation.x=-Math.PI/2,e.position.y=-230,e.receiveShadow=!1,e}function dv(){const r=ba(j0),t=sv(),e=ev(r,t),i=rv(r,t),n=(d,f)=>nv(d,f,e)+Vl(d,f);for(const d of t)d.groundY=n(d.x,d.z);for(const d of i)d.groundY=n(d.x,d.z);const s=(d,f)=>{let g=n(d,f);for(let m=0;m<t.length;m++){const p=t[m],_=Math.hypot(d-p.x,f-p.z);_<92&&(g=li(g,p.groundY,Gn(92,52,_)))}for(let m=0;m<i.length;m++){const p=i[m],_=Math.hypot(d-p.x,f-p.z);_<18&&(g=li(g,p.groundY,Gn(18,7,_)*.7))}const v=Math.max(Math.abs(d),Math.abs(f))/K0;return v>.8&&(g=li(g,-220+Vl(d,f),Gn(.8,1.02,v)**2)),g},o=av(),a=lv(s,o),c=cv(s,e,t,r),l=hv(s),h=uv();return{mesh:a,rocks:c,abyss:h,heightAt:s,colonies:t,wrecks:i,mapCanvas:l,craters:e,sunDir:Li,earthPos:ln,moonCurveR:Vc,refreshSiteHeights:()=>{for(const d of t)d.groundY=s(d.x,d.z);for(const d of i)d.groundY=s(d.x,d.z)}}}function ki(r){try{typeof navigator<"u"&&typeof navigator.vibrate=="function"&&navigator.vibrate(r)}catch{}}const fv={uniforms:{tDiffuse:{value:null},uStrength:{value:.72}},vertexShader:`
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
  `},pv={throttle:0,strafe:0,vertical:0,boost:!1,lookX:0,lookY:0,yawStick:0,pitchStick:0,fire:!1,missile:!1,tractor:!1};class mv{constructor(t){this.canvas=t,this.mode="boot",this.ready=!1,this.halt=!1,this.paused=!1,this.mapOpen=!1,this.terminalOpen=!1,this.helpOpen=!1,this.victoryOpen=!1,this.victoryAck=!1,this.evaActive=!1,this.focusColony=null,this.focusHold=0,this.wreckRespawnT=8,this.time=0,this.missionTime=0,this.score=0,this.highScore=0,this.credits=320,this.cargo={...Gl(),o2:6,water:2,meds:2},this.upgrades={thrusters:0,armor:0,shields:0,weapons:0,cargo:0,tractor:0},this.missiles=8,this.difficultyId=ng(),this.difficulty=Ei[this.difficultyId],this.combatMode=!1,this.combatCue=!1,this.weapon=1,this.empCd=0,this.stats={rescues:0,revives:0,kills:0,salvage:0,deliveries:0,stabilized:0,evas:0},this.cameraMode=0,this.shake=0,this.heat=0,this.overheated=!1,this.fireCd=0,this.missileCd=0,this.lock=null,this.waypointId="nyx",this.prompt="",this.warning="",this.hitFlash=0,this.radioT=6,this.saveT=12,this.deathT=0,this.pendingPad=null,this.pendingT=0,this.docked=null,this.lastAgl=20,this.glErrors=[],this.glCheck=0,this.debugCtrl=null,this.debugMissile=!1,this.touchOverride=null,this.touchHintOn=!1,this.touchHintFade=0,this._fwd=new A,this._camPos=new A(0,40,80),this._look=new A,this._lookSmooth=new A,this._desired=new A,this._nose=new A(0,1.22,-2.55),this._heading=new A(0,0,-1),this._snapCam=!1,this._lookReady=!1,this.audio=new $0,this.input=new Eg(t),this.input.canLock=()=>this.mode==="fly"&&!this.terminalOpen&&!this.mapOpen&&!this.helpOpen&&!this.paused&&!this.victoryOpen&&!this.evaActive,this.input.onTouchUsed=()=>{this.audio.unlock(),this._fadeTouchHint()};const e=()=>this.audio.unlock();window.addEventListener("pointerdown",e,!0),window.addEventListener("touchstart",e,{capture:!0,passive:!0}),window.addEventListener("keydown",e,!0),this.hud=new yg(this),this._bindUi(),this._syncTouchUi();const i=ho();i&&(this.highScore=Pe(i.highScore,0)),this._refreshMenu()}_bindTap(t,e){if(!t)return;let i=0,n=0;const s=o=>{o&&(o.preventDefault(),o.stopPropagation());const a=performance.now();a-i<450||(i=a,e(o))};t.addEventListener("pointerup",o=>{o.pointerType==="mouse"&&o.button!==0||(n=performance.now(),s(o))}),t.addEventListener("click",o=>{if(performance.now()-n<700){o.preventDefault(),o.stopPropagation();return}s(o)})}_bindUi(){this._bindTap(document.getElementById("btn-launch"),()=>this.startMission(!1)),this._bindTap(document.getElementById("btn-continue"),()=>this.startMission(!0)),document.querySelectorAll("[data-diff]").forEach(t=>{this._bindTap(t,()=>this.setDifficulty(t.dataset.diff))}),this._bindTap(document.getElementById("btn-combat"),()=>this.toggleCombat()),this._bindTap(document.getElementById("btn-cam"),()=>this.cycleCamera()),this._bindTap(document.getElementById("btn-map"),()=>this.toggleMap()),this._bindTap(document.getElementById("btn-tilt"),()=>this.toggleTilt()),this._bindTap(document.getElementById("btn-help"),()=>{this.helpOpen=!this.helpOpen,this.hud.syncChrome(this)}),this._bindTap(document.getElementById("help-close"),()=>{this.helpOpen=!1,this.hud.syncChrome(this)}),this._bindTap(document.getElementById("map-close"),()=>{this.mapOpen=!1,this.hud.syncChrome(this)}),this._bindTap(document.getElementById("btn-resume"),()=>{this.paused=!1,this.hud.syncChrome(this)}),this._bindTap(document.getElementById("btn-freeroam"),()=>{this.victoryOpen=!1,this.victoryAck=!0,this.hud.syncChrome(this),this.hud.toast("FREE ROAM — KEEP FLYING")}),this._bindTap(document.getElementById("btn-new-mission"),()=>{this.victoryOpen=!1,this.victoryAck=!1,this.startMission(!1)}),this._bindTap(document.getElementById("btn-touch"),()=>{const t=document.body.classList.contains("touch-ui");this.touchOverride=!t,this._syncTouchUi()}),document.querySelectorAll("[data-mute]").forEach(t=>{this._bindTap(t,()=>{this.audio.unlock(),this.audio.cycle(),this.hud.syncChrome(this),this.hud.toast(this.audio.toastText())})}),window.addEventListener("pagehide",()=>this.saveGame())}async boot(){const t=e=>{document.getElementById("loader-status").textContent=e};t("SCULPTING REGOLITH"),await po(),document.fonts&&document.fonts.ready&&await document.fonts.ready,this.terrain=dv(),t("RAISING COLONY DOMES"),await po(),this.renderer=new N0({canvas:this.canvas,antialias:!1,alpha:!1,powerPreference:"high-performance"}),this.renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,1.5)),this.renderer.setSize(window.innerWidth,window.innerHeight),this.renderer.setClearColor(0,1),this.renderer.outputColorSpace=_e,this.renderer.toneMapping=ra,this.renderer.toneMappingExposure=1.08,this.renderer.shadowMap.enabled=!0,this.renderer.shadowMap.type=Kl,this.scene=new wu,this.scene.background=new Z(0),this.camera=new He(62,window.innerWidth/window.innerHeight,.2,22e3),this.sky=Jg(this.scene);try{jg(this.renderer,this.scene)}catch{}this.scene.add(this.terrain.abyss,this.terrain.mesh,this.terrain.rocks),this.sites=new Wg(this.scene,this.terrain),this.eva=new gg(this.scene),this.darkSide=new pg(this.scene),this.combat=new fg(this.scene,this.sites.colonies);for(const e of this.combat.enemies)e.y=this.terrain.heightAt(e.x,e.z)+(e.kind==="drone"?24:12),e.mesh.position.set(e.x,e.y,e.z);this.fx=new _g(this.scene),this.ship=new Rg,this.ship.upgrades=this.upgrades,this.ship.recompute(!1),this.scene.add(this.ship.group),this.colonySnap=this.sites.colonies.map(e=>({id:e.id,o2:e.o2,power:e.power,supplies:e.supplies,stock:{...e.stock},failed:!1,stabilized:!1,plundered:!1})),this.wreckSnap=this.sites.wrecks.map(e=>({id:e.id,ice:e.ice,loot:{...e.loot},x:e.x,z:e.z,kind:e.kind,name:e.name,darkSide:e.darkSide})),this.applyDifficulty(this.difficultyId),this.placeShip(!0),t("CALIBRATING LENSES"),await po(),this._setupPost(),window.addEventListener("resize",()=>this._resize()),window.addEventListener("orientationchange",()=>this._syncTouchUi()),this.mode="menu",this.ready=!0,document.getElementById("loader").hidden=!0,document.getElementById("menu").hidden=!1,this._refreshMenu(),this.clock=new Dc,this._loop()}_setupPost(){const t=new it;this.renderer.getSize(t),this.composer=new k0(this.renderer),this.composer.addPass(new V0(this.scene,this.camera)),this.bloom=new Jn(t,.34,.42,1.08),this.bloom.threshold=1.08,this.bloom.strength=.34,this.bloom.radius=.42,this.composer.addPass(this.bloom),this.composer.addPass(new kc(fv)),this.composer.addPass(new G0)}_resize(){const t=window.innerWidth,e=window.innerHeight;this._syncTouchUi();const i=document.body.classList.contains("touch-ui")||matchMedia("(pointer: coarse)").matches,n=Math.min(window.devicePixelRatio||1,i?1.15:1.5);this.camera.aspect=t/Math.max(1,e),this.camera.updateProjectionMatrix(),this.renderer.setPixelRatio(n),this.renderer.setSize(t,e),this.composer.setPixelRatio(n),this.composer.setSize(t,e)}_loop(){if(this.halt)return;requestAnimationFrame(()=>this._loop());const t=Math.min(.05,Math.max(0,this.clock.getDelta()||0));try{this.tick(t)}catch(e){this.halt=!0,console.error(e);const i=document.getElementById("loader");i.hidden=!1,i.textContent=e&&e.stack?e.stack:String(e)}}tick(t){this.time+=t,this.input.updateTilt(t),this._hotkeys();const e=this.mode==="fly"&&!this.paused&&!this.mapOpen&&!this.terminalOpen&&!this.helpOpen&&!this.victoryOpen&&!this.evaActive,i=this.mode==="fly"&&!this.paused&&!this.helpOpen&&!this.victoryOpen;this.mode==="fly"&&!this.paused&&(this.missionTime+=t),this.touchHintOn&&(this.touchHintFade-=t,this.touchHintFade<=0&&this._fadeTouchHint());const n=e&&!this.ship.dead?this._gather():pv,s=this.sites.colonies.map(l=>({x:l.x,z:l.z,r:(l.radius||12)*.92,top:l.groundY+(l.radius||12)})),o=this.sites.padUnder(this.ship.group.position.x,this.ship.group.position.z)||this.sites.colonies.find(l=>Math.hypot(l.padX-this.ship.group.position.x,l.padZ-this.ship.group.position.z)<this.difficulty.padRadius),a=this.ship.update(t,n,this.terrain,s,e&&!this.ship.dead,{pad:o});this.lastAgl=a.agl,e&&this._boundary(t),e&&this._landing(t,a),e&&this._salvage(t,n),e&&this._weapons(t,n),this.evaActive?(this.ship.spot&&(this.ship.spot.intensity*=.05),this.bloom&&(this.bloom.strength=.12),this.renderer.toneMappingExposure=.78,this.eva.update(t,this.camera,this.terrain,this.fx)&&this._finishEva()):this.bloom&&(this.bloom.strength=.34,this.renderer.toneMappingExposure=1.08),(e||this.evaActive)&&this._darkSide(t),e&&this._wreckRespawn(t),this._trackColonyFocus(t),this._combatCue(),this.combat.update(t,this.ship,this.terrain,(l,h)=>this._onKill(l,h),(l,h)=>this._onPlayerHit(l,h),e&&this.mode!=="dead");for(const l of this.combat.consumeExplosions())this.fx.explode(l,l.scale),this.shake=Math.min(this.combatMode?.16:1.2,this.shake+(this.combatMode?.06:.45)),this.audio.explosion();(e||this.mode==="fly")&&a.agl<16&&(this.ship.engine>.22||this.ship.hoverLock||this.ship.landed)&&this.fx.dust(this.ship.group.position.x,this.terrain.heightAt(this.ship.group.position.x,this.ship.group.position.z),this.ship.group.position.z,this.ship.velocity.x,this.ship.velocity.z,Math.max(.55,this.ship.engine)),this.sites.update(t,this.camera,i&&this.mode!=="dead"),this.fx.update(t),this.mode==="dead"&&(this.deathT-=t,this.deathT<=0&&this._respawn()),this.evaActive||this._camera(t),this.sky.update(this.camera,this.time),this.sky.follow(this.ship.group.position),this.sky.setNight&&this.sky.setNight(this.darkSide?this.darkSide.night:0),this._checkVictory(),this._prompts(),i&&this._radio(t);const c=this.ship.velocity.length()*J0;if(this.audio.engine(this.mode==="menu"?.25:this.ship.engine,c),this._syncMusic(),this.audio.tick(t),this.hitFlash>0&&(this.hitFlash-=t),this.score>this.highScore&&(this.highScore=this.score),this.mode==="fly"&&(this.saveT-=t,this.saveT<=0&&(this.saveT=20,this.saveGame())),this.hud.syncChrome(this),this.mode!=="boot"&&this.hud.update(this),this.composer.render(),this.glCheck-=t,this.glCheck<=0){this.glCheck=1;const h=this.renderer.getContext().getError();h&&this.glErrors.push(h)}this.input.consume()}_hotkeys(){const t=this.input.pressed,e=this.input.touchPressed;t.has("KeyP")&&(this.paused=!this.paused),(t.has("KeyH")||t.has("F1"))&&(this.helpOpen=!this.helpOpen),t.has("Escape")&&(this.helpOpen?this.helpOpen=!1:this.terminalOpen?this.terminalOpen=!1:this.mapOpen?this.mapOpen=!1:this.paused&&(this.paused=!1)),this.terminalOpen&&(t.has("Enter")||t.has("Space"))&&this.launchFromPad(),this.victoryOpen&&t.has("Escape")&&(this.victoryOpen=!1,this.victoryAck=!0),!(this.mode!=="fly"||this.terminalOpen||this.evaActive||this.victoryOpen)&&((t.has("KeyC")||e.has("cam"))&&this.cycleCamera(),(t.has("KeyV")||e.has("combat"))&&this.toggleCombat(),(t.has("Digit1")||t.has("Numpad1"))&&this.selectWeapon(1),(t.has("Digit2")||t.has("Numpad2"))&&this.selectWeapon(2),(t.has("Digit3")||t.has("Numpad3"))&&this.selectWeapon(3),(t.has("Digit4")||t.has("Numpad4"))&&this.selectWeapon(4),(t.has("KeyM")||e.has("map"))&&this.toggleMap(),(t.has("KeyE")||e.has("eva")||e.has("hover"))&&(this.evaTarget()?this.startEva():(this.ship.hoverLock=!this.ship.hoverLock,this.ship.captureHover=!0,this.hud.toast(this.ship.hoverLock?"HOVER LOCK":"HOVER RELEASED"))))}_gather(){const t=this.input,e=h=>Math.abs(h)<.14?0:h,i=(t.keys.has("KeyW")?1:0)-(t.keys.has("KeyS")?1:0)-e(t.stickL.y),n=(t.keys.has("KeyD")?1:0)-(t.keys.has("KeyA")?1:0)+e(t.stickL.x),s=(t.keys.has("ArrowRight")?1:0)-(t.keys.has("ArrowLeft")?1:0),o=(t.keys.has("ArrowDown")?1:0)-(t.keys.has("ArrowUp")?1:0),a=t.keys.has("ShiftLeft")||t.keys.has("ShiftRight")||t.touchHeld.has("down")||t.touchHeld.has("land"),c=t.keys.has("Space")||t.touchHeld.has("boost"),l={throttle:It(i,-1,1),strafe:It(n,-1,1),vertical:It((c?1:0)+(a?-1:0),-1,1),boost:c,lookX:t.mouseDX*.00225,lookY:t.mouseDY*.00165,yawStick:It(s+e(t.stickR.x)+e(t.stickL.x)*.72+(t.tiltYaw||0),-1,1),pitchStick:It(o+e(t.stickR.y)+(t.tiltPitch||0),-1,1),fire:t.fireHeld||t.keys.has("KeyF")||t.touchHeld.has("fire"),missile:t.pressed.has("KeyQ")||t.missileQueued||t.touchPressed.has("missile"),emp:t.pressed.has("KeyR"),tractor:t.keys.has("KeyT")||t.touchHeld.has("tractor")||t.tractorLatch};return this.debugCtrl&&Object.assign(l,this.debugCtrl),this.debugMissile&&(l.missile=!0,this.debugMissile=!1),l}_boundary(t){const e=this.ship.group.position,i=Wl(e.x,e.z);if(i>Hn+220){const n=(i-(Hn+220))*.08;this.ship.velocity.x+=-e.x/i*(18+n)*t,this.ship.velocity.z+=-e.z/i*(18+n)*t}}_darkSide(t){if(!this.darkSide)return;const e=this.darkSide.update(t,this.ship,this.terrain,this.time);e.warning&&(this.warning=e.warning),e.damage>0&&(this._onPlayerHit(e.damage,this.ship.group.position),this.hud.toast("ORBITAL LASER HIT"))}_wreckRespawn(t){if(this.wreckRespawnT-=t,this.wreckRespawnT>0)return;this.wreckRespawnT=7.5;const e=this.difficulty.wreckFloor||6;if(this.sites.liveWreckCount()>=e)return;const i=this.sites.spawnFreshWreck();i&&(this.fx.explode(new A(i.x,i.groundY+8,i.z),.7,new Z(1.8,1.4,.4)),this.hud.radio("ORBITAL DEBRIS IMPACT DETECTED"),this.hud.toast(`NEW WRECK — ${i.name}`),this.audio.explosion())}_trackColonyFocus(t){const e=this.ship;let i=null,n=520;this.ship.forward(this._fwd);for(const s of this.sites.colonies){const o=s.x-e.group.position.x,a=s.z-e.group.position.z,c=Math.hypot(o,a);if(c>n)continue;const l=c<1?1:(o*this._fwd.x+a*this._fwd.z)/c;(c<90||l>.18)&&(n=c,i=s)}i?(this.focusColony=i,this.focusHold=4.5):this.focusHold>0&&(this.focusHold-=t,this.focusHold<=0&&(this.focusColony=null))}evaTarget(){if(!this.ship||!this.ship.landed||this.evaActive)return null;const t=this.ship.group.position.x,e=this.ship.group.position.z,i=this.sites.nearestWreck(t,e,24);if(i)return{kind:"wreck",target:i,name:i.name};const n=this.sites.nearestFailedColony(t,e,24);return n?{kind:"ruin",target:n,name:n.name}:null}startEva(){const t=this.evaTarget();t&&(this.evaActive=!0,this._fadeTouchHint(),this.eva.start(this.ship,t.target,t.kind),this.hud.toast("EVA SPACEWALK — PLUNDER"),this.hud.radio(`EVA — ${t.name}`),this.audio.ui(),ki([18,30,18]))}_finishEva(){const t=this.eva.target,e=this.eva.kind;if(this.evaActive=!1,this.eva.stop(),this.snapCamera(),ki([12,40,28,40,18]),this.stats.evas+=1,e==="wreck"&&t)this.collect(t,!0);else if(e==="ruin"&&t){t.plundered=!0;const i={titanium:2,ice:1,relic:1,meds:1};Math.random()>.42&&(i.genesis=1),this._grantLoot(i,`${t.name} RUIN`),this.credits+=90,this.score+=220,this.hud.toast("RUIN PLUNDERED")}this.saveGame()}_grantLoot(t,e){const i=[];for(const n of Fn){const s=t[n]||0;if(s<=0)continue;const o=this.cargoCap()-this.cargoUsed();if(o<=0)break;const a=Math.min(o,s);this.cargo[n]=(this.cargo[n]||0)+a,i.push(`${a} ${n.toUpperCase()}`)}i.length&&(this.hud.toast(`SALVAGED ${i.join(" · ")}`),this.hud.radio(`${e} — ${i.join(", ")} ABOARD`),this.audio.salvage())}_landing(t,e){const i=this.ship,n=i.landed&&!i.wasLanded;if(i.wasLanded=i.landed,n){this.audio.touchdown(),this.fx.dust(i.group.position.x,e.ground,i.group.position.z,0,0,1.4),e.impact>18&&(this.shake=Math.min(1,e.impact/40));const s=this.sites.padUnder(i.group.position.x,i.group.position.z);s&&e.impact<34&&(this.pendingPad=s,this.pendingT=.7,this.hud.radio(`TOUCHDOWN — ${s.name}`))}i.landed||(this.pendingPad=null,this.pendingT=0,this.terminalOpen&&(this.terminalOpen=!1),this.docked=null),this.pendingT>0&&(this.pendingT-=t,this.pendingT<=0&&i.landed&&this.pendingPad&&this.openTerminal(this.pendingPad)),i.dead&&this.mode!=="dead"&&this._beginDeath()}_salvage(t,e){const i=this.ship,n=16+this.upgrades.tractor*7,s=this.sites.nearestWreck(i.group.position.x,i.group.position.z,n+10),o=s&&Math.hypot(s.x-i.group.position.x,s.z-i.group.position.z)<=n;if(this.input.tractorLatch&&!o&&(this.input.tractorLatch=!1),o&&(e.tractor||i.landed)){s.salvageTime=(s.salvageTime||0)+t*(.72+this.upgrades.tractor*.08);const c=this._desired.copy(i.group.position);c.y-=.4,this.sites.setBeam(c,new A(s.x,s.groundY+1.2,s.z),!i.landed),s.salvageTime>=1.65&&this.collect(s)}else this.sites.setBeam(i.group.position,i.group.position,!1),s&&s.salvageTime>0&&!s.salvaged&&(s.salvageTime=Math.max(0,s.salvageTime-t))}collect(t){if(this.cargoCap()-this.cargoUsed()<=0){this.hud.toast("CARGO BAY FULL");return}const i=t.loot||{ice:t.ice||0},n=[];let s=0;for(const a of Fn){const c=i[a]||0;if(c<=0)continue;const l=this.cargoCap()-this.cargoUsed();if(l<=0)break;const h=Math.min(l,c);this.cargo[a]=(this.cargo[a]||0)+h,i[a]=c-h,s+=h,n.push(`${h} ${a.toUpperCase()}`),a==="meds"&&(this.ship.hull=Math.min(this.ship.hullMax,this.ship.hull+18*h)),a==="shield"&&(this.ship.shield=Math.min(this.ship.shieldMax,this.ship.shield+22*h)),a==="he3"&&(this.ship.shield=Math.min(this.ship.shieldMax,this.ship.shield+8*h))}if(t.loot=i,t.ice=i.ice||0,t.salvageTime=0,Fn.reduce((a,c)=>a+(i[c]||0),0)<=0&&(t.salvaged=!0),this.sites.restyleWreck&&this.sites.restyleWreck(t),s<=0){this.hud.toast("CARGO BAY FULL");return}this.score+=70*s,this.stats.salvage+=s,this.audio.salvage(),this.hud.toast(`SALVAGED ${n.join(" · ")}`),this.hud.radio(`${t.name} — ${n.join(", ")} ABOARD`),this.fx.explode(new A(t.x,t.groundY+1,t.z),.45,new Z(.6,1.8,2.2)),this.saveGame()}_weapons(t,e){this.fireCd=Math.max(0,this.fireCd-t),this.missileCd=Math.max(0,this.missileCd-t),this.empCd=Math.max(0,this.empCd-t),this.heat=Math.max(0,this.heat-t*(this.overheated?.32:.22)),this.overheated&&this.heat<.3&&(this.overheated=!1),this.ship.forward(this._fwd),this.combat.applyDifficulty(this.difficulty,this.combatMode);const i=this.combat.bestLock(this.ship,this._fwd,this.lock);i!==this.lock&&(this.lock=i,i&&this.audio.lock());const n=cn[this.weapon-1]||cn[0],s=e.fire||this.weapon===3&&e.missile;this.weapon===3&&e.missile&&!e.fire?this._fireMissile():s&&(n.key==="pulse"&&!this.overheated&&this.fireCd<=0?(this.fireCd=Math.max(.06,n.interval-this.upgrades.weapons*.006),this.heat=Math.min(1.3,this.heat+n.heat),this.heat>=1&&(this.overheated=!0),this.combat.firePulse(this.ship,n.damage+this.upgrades.weapons*.8,this.lock),this.audio.plasma(),ki(6),this.shake=Math.min(this.combatMode?.08:.5,this.shake+(this.combatMode?.006:.03)),this.ship.muzzle(0,this._desired),this.fx.muzzle(this._desired,this._fwd,new Z(1.4,2.1,2.6))):n.key==="plasma"&&!this.overheated&&this.fireCd<=0?(this.fireCd=Math.max(.12,n.interval-this.upgrades.weapons*.012),this.heat=Math.min(1.3,this.heat+n.heat),this.heat>=1&&(this.overheated=!0),this.combat.firePlasma(this.ship,n.damage+this.upgrades.weapons*2.2,this.lock),this.audio.plasma(),this.shake=Math.min(this.combatMode?.1:.65,this.shake+(this.combatMode?.01:.06)),this.ship.muzzle(0,this._desired),this.fx.muzzle(this._desired,this._fwd,new Z(.5,2.2,3))):n.key==="missile"?this._fireMissile():n.key==="emp"&&this._fireEmp()),e.missile&&this.weapon!==3&&this._fireMissile(),e.emp&&this._fireEmp();for(const o of this.combat.bolts)o.alive&&o.kind==="plasma"&&this.fx.trail(o.x,o.y,o.z,{r:.4,g:1.6,b:2.2})}_fireMissile(){if(!(this.missileCd>0)){if(this.missiles<=0){this.hud.toast("MISSILE RACK EMPTY");return}this.missiles-=1,this.missileCd=.45,this.combat.fireMissile(this.ship,this.lock,36+this.upgrades.weapons*6),this.audio.missile()}}_fireEmp(){if(this.empCd>0)return;this.empCd=Math.max(1.4,2.4-this.upgrades.weapons*.12);const t=34+this.upgrades.weapons*4+(this.combatMode?6:0),e=this.combat.fireEmp(this.ship,20+this.upgrades.weapons*4,t);this.fx.shockwave(this.ship.group.position.clone(),.7),this.audio.explosion(),this.shake=Math.min(this.combatMode?.16:1,this.shake+(this.combatMode?.08:.4)),this.heat=Math.min(1.3,this.heat+.18);for(const i of e)i.hp<=0&&i.alive?(i.alive=!1,i.mesh.visible=!1,i.respawn=36,this._onKill(i)):this._onKill(null,i);this.hud.toast(e.length?`EMP PULSE  ${e.length} HIT`:"EMP PULSE")}_combatCue(){if(this.mode!=="fly"||this.ship.dead){this.combatCue=!1;return}const t=this.combat.nearestHostile(this.ship,this.combatMode?360:240),e=this.combatCue;this.combatCue=!!t,t&&!e&&!this.combatMode&&(this.hud.toast("HOSTILE IN RANGE — PRESS V / COMBAT"),this.hud.radio(`CONTACT — ${t.id}`))}toggleTilt(){if(this.input.tiltOn){this.input.setTilt(!1),this.hud.toast("TILT OFF"),this.hud.syncChrome(this);return}const t=window.DeviceOrientationEvent,e=()=>{this.input.setTilt(!0).then(i=>{!i||!i.ok?this.hud.toast("TILT BLOCKED BY BROWSER (BRAVE SHIELDS / MOTION)"):this.hud.toast("TILT STEER ON — CALIBRATED"),this.hud.syncChrome(this)})};if(t&&typeof t.requestPermission=="function"){t.requestPermission().then(i=>{if(i!=="granted"){this.hud.toast("TILT BLOCKED BY BROWSER (BRAVE SHIELDS / MOTION)");return}e()}).catch(()=>this.hud.toast("TILT BLOCKED BY BROWSER (BRAVE SHIELDS / MOTION)"));return}if(!t){this.hud.toast("TILT BLOCKED BY BROWSER (BRAVE SHIELDS / MOTION)");return}e()}toggleCombat(){this.mode!=="fly"||this.terminalOpen||(this.combatMode=!this.combatMode,this.combatMode&&(this.ship.forward(this._fwd),this.combat.applyDifficulty(this.difficulty,!0),this.lock=this.combat.bestLock(this.ship,this._fwd,this.lock)),this.hud.toast(this.combatMode?"COMBAT MODE":"FLIGHT MODE"),this.audio.ui())}selectWeapon(t){const e=Math.max(1,Math.min(4,t|0));this.weapon=e;const i=cn[e-1];this.hud.toast(`${i.id}  ${i.name}`),this.audio.ui()}setDifficulty(t){this.difficultyId=Ei[t]?t:"easy",this.difficulty=Ei[this.difficultyId],sg(this.difficultyId),this.applyDifficulty(this.difficultyId),this._refreshMenu()}applyDifficulty(t){if(this.difficultyId=Ei[t]?t:"easy",this.difficulty=Ei[this.difficultyId],this.ship&&(this.ship.difficulty=this.difficulty),this.combat&&this.combat.applyDifficulty(this.difficulty,this.combatMode),this.sites){let e=0;this.sites.wrecks.forEach(i=>{i.darkSide?i.active=!0:(i.active=e<this.difficulty.wreckCount,i.active&&(e+=1)),i.group&&(i.group.visible=i.active)})}}_onKill(t,e){if(t){const i=new A(t.x,t.y,t.z);this.fx.explode(i,t.kind==="raider"?1.5:1),this.audio.explosion(),this.shake=Math.min(this.combatMode?.18:1.2,this.shake+(this.combatMode?.08:.55));const n=t.kind==="raider"?260:120,s=t.kind==="raider"?95:45;this.score+=n,this.credits+=s,this.stats.kills+=1,this.hud.toast(`${t.id} DOWN  +${n}`),this.lock===t&&(this.lock=null),this.hitFlash=.16,this.fx.debris(i,t.kind==="raider"?1.4:1),ki(t.kind==="raider"?[16,24,22]:[12,18,12])}else e&&(this.fx.burst(new A(e.x,e.y,e.z),10,8,.28,7,new Z(1.6,1.9,2.2)),this.hitFlash=.1,ki(8))}_onPlayerHit(t,e){this.ship.applyDamage(t)&&(this.audio.hit(),ki([20,30,18]),this.shake=Math.min(this.combatMode?.14:1,this.shake+(this.combatMode?.05:.28)),this.fx.burst(new A(e.x,e.y,e.z),8,7,.3,7,new Z(1.5,.5,.3)),this.ship.dead&&this._beginDeath())}_beginDeath(){this.mode!=="dead"&&(this.mode="dead",this.deathT=2.5,this.terminalOpen=!1,this.mapOpen=!1,this.fx.explode(this.ship.group.position.clone(),1.8,new Z(2.6,.7,.3)),this.audio.explosion(),this.shake=1.2,this.hud.radio("HULL FAILURE — SAR BEACON LIT"))}_respawn(){this.ship.dead=!1,this.ship.hull=this.ship.hullMax*.48,this.ship.shield=this.ship.shieldMax*.4,this.ship.invuln=2.8,this.ship.velocity.set(0,0,0),this.credits=Math.max(0,this.credits-Math.round(this.credits*.08)),this.score=Math.max(0,this.score-80),this.placeShip(!0),this.mode="fly",this.hud.radio("BACKUP AVIONICS ONLINE — VESPER PAD"),this.hud.toast("SHIP RESTORED")}_prompts(){if(this.mode!=="fly"||this.terminalOpen){this.prompt="",(!this.warning||this.warning.startsWith("GRID"))&&(this.warning="");return}const t=this.ship,e=this.sites.nearestWreck(t.group.position.x,t.group.position.z,28+this.upgrades.tractor*7),i=this.sites.padUnder(t.group.position.x,t.group.position.z)||this.sites.colonies.find(a=>Math.hypot(a.padX-t.group.position.x,a.padZ-t.group.position.z)<28),n=this.evaTarget();this.evaActive?this.prompt="EVA SPACEWALK IN PROGRESS":this.overheated?this.prompt="PLASMA OVERHEAT":n?this.prompt="E — EVA SPACEWALK — PLUNDER":e&&!t.landed?this.prompt=`HOLD T — TRACTOR ${e.name}`:e&&t.landed?this.prompt=`SALVAGING ${e.name}`:i&&!t.landed&&this.lastAgl<28?this.prompt=`DESCEND — ${i.name} PAD`:t.landed&&this.pendingPad?this.prompt="DOCKING CLAMPS":this.prompt=t.hoverLock?"":"HOVER OFF";const s=this.worstColony(),o=this.darkSide&&Wl(t.group.position.x,t.group.position.z)>Hn?this.darkSide.grace>0?"WARNING: ENTERING DARK SIDE — ORBITAL LASER DEFENSE ARMED":"DARK SIDE — ORBITAL LASERS FIRING":"";o?this.warning=o:s&&!s.stabilized&&Math.min(s.o2,s.power,s.supplies)<28?this.warning=`DISTRESS — ${s.name}`:this.warning=""}_radio(t){if(this.radioT-=t,this.radioT>0)return;const e=this.worstColony();e&&e.distress>.6?(this.hud.radio(`MAYDAY — ${e.name} — ${this.needText(e)}`),this.audio.distress(),this.radioT=18):this.radioT=6}needText(t){const e=[["O2",t.o2],["POWER",t.power],["SUPPLIES",t.supplies]];return e.sort((i,n)=>i[1]-n[1]),`${e[0][0]} ${Math.round(e[0][1])}%`}worstColony(){let t=null,e=101;for(const i of this.sites.colonies){if(i.stabilized)continue;const n=Math.min(i.o2,i.power,i.supplies);n<e&&(e=n,t=i)}return t}waypointColony(){return this.sites.colonies.find(t=>t.id===this.waypointId)||null}setWaypoint(t){this.waypointId=t;const e=this.waypointColony();e&&this.hud.toast(`WAYPOINT ${e.name}`)}pickMap(t,e){let i=null,n=180;for(const s of this.sites.colonies){const o=Math.hypot(s.x-t,s.z-e);o<n&&(n=o,i=s)}i&&this.setWaypoint(i.id)}_yawHeading(t){const e=this.ship.yaw;return t.set(Math.sin(e),0,-Math.cos(e))}_clampLookPitch(t,e,i){const n=e.x-t.x,s=e.y-t.y,o=e.z-t.z,a=Math.hypot(n,o),c=Math.hypot(n,s,o);if(c<.001){e.copy(t).add(this._heading);return}const l=Math.atan2(s,Math.max(.001,a)),h=It(l,-i,i);if(Math.abs(h-l)<1e-5&&a>.05)return;const u=Math.cos(h)*c;if(a>.001){const d=u/a;e.x=t.x+n*d,e.z=t.z+o*d}else this._yawHeading(this._heading),e.x=t.x+this._heading.x*u,e.z=t.z+this._heading.z*u;e.y=t.y+Math.sin(h)*c}_finiteVec(t){return Number.isFinite(t.x)&&Number.isFinite(t.y)&&Number.isFinite(t.z)}_camera(t){t=Math.min(.05,Math.max(0,t||0));const e=this.ship,i=e.group.position;e.forward(this._fwd),this._yawHeading(this._heading);const n=e.engine>1.05;let s=64;const o=this.combatMode&&this.mode==="fly"&&this.cameraMode!==1;if(this.mode==="menu"||this.mode==="boot"){const u=Math.sin(this.time*.18)*.1;this._desired.set(i.x-this._fwd.x*28+Math.cos(u)*4,i.y+9,i.z-this._fwd.z*28+Math.sin(u)*4),this._look.copy(i).addScaledVector(this._fwd,18),this._look.y+=2,s=58}else if(this.cameraMode===1){this._nose.set(0,1.22,-2.55),this.camera.position.copy(e.group.localToWorld(this._nose)),this.camera.quaternion.copy(e.group.quaternion),s=76,this._applyFov(s,t),this._shake(t);return}else if(o){this._desired.set(i.x-this._heading.x*16.5,i.y+7.2,i.z-this._heading.z*16.5),this._look.set(i.x+this._heading.x*26,i.y+1.8,i.z+this._heading.z*26);const u=this.lock&&this.lock.alive?this.lock:null;u&&(this._nose.set(u.x+(u.vx||0)*.18,u.y+.35,u.z+(u.vz||0)*.18),this._look.lerp(this._nose,.28)),s=68}else this.cameraMode===2?(this._desired.copy(i).addScaledVector(this._fwd,-24),this._desired.y+=72,this._look.copy(i).addScaledVector(this._fwd,8),s=54):(this._desired.copy(i).addScaledVector(this._fwd,-15.5),this._desired.y+=4.4,this._look.copy(i).addScaledVector(this._fwd,36),this._look.y+=5.2,s=n?74:62);const a=this.terrain.heightAt(this._desired.x,this._desired.z)+2.4;this._desired.y<a&&(this._desired.y=a);const c=this._snapCam||this.mode==="menu"||!this._lookReady,l=c?1:1-Math.exp(-(o?4.6:3.4)*t),h=c?1:1-Math.exp(-(o?3.2:6.4)*t);this._camPos.lerp(this._desired,l),!this._finiteVec(this._lookSmooth)||c?this._lookSmooth.copy(this._look):this._lookSmooth.lerp(this._look,h),this._lookReady=!0,this._clampLookPitch(this._camPos,this._lookSmooth,o?.62:.92),(!this._finiteVec(this._camPos)||!this._finiteVec(this._lookSmooth))&&(this._camPos.copy(this._desired),this._lookSmooth.copy(this._look)),this.camera.position.copy(this._camPos),this.camera.up.set(0,1,0),this.camera.lookAt(this._lookSmooth),this.cameraMode===0&&this.mode==="fly"&&!o&&this.camera.rotateZ(e.roll*.45),this._applyFov(s,t),this._shake(t)}snapCamera(){this._snapCam=!0;for(let t=0;t<24;t++)this._camera(.08);this._snapCam=!1}_applyFov(t,e){this.camera.fov+=(t-this.camera.fov)*(1-Math.exp(-5*e)),this.camera.updateProjectionMatrix()}_shake(t){if(this.shake<=0)return;const e=this.combatMode?this.shake*.12:this.shake;this.camera.position.x+=(Math.random()-.5)*e*.28,this.camera.position.y+=(Math.random()-.5)*e*.16,this.shake=Math.max(0,this.shake-Math.max(.001,t)*3.4)}cycleCamera(){this.cameraMode=(this.cameraMode+1)%3,this.hud.toast(["CHASE CAM","NOSE CAM","TACTICAL CAM"][this.cameraMode])}toggleMap(){if(this.terminalOpen){this.terminalOpen=!1,this.hud.syncChrome(this);return}if(this.ship.landed){const t=this.sites.padUnder(this.ship.group.position.x,this.ship.group.position.z);if(t){this.openTerminal(t);return}}this.mapOpen=!this.mapOpen,this.mapOpen&&this.hud.renderMapList(),this.hud.syncChrome(this)}openTerminal(t){this.docked=t,this.terminalOpen=!0,this.mapOpen=!1,document.getElementById("terminal").hidden=!1,this.hud.renderTerminal(this),this.audio.ui(),this.saveGame()}launchFromPad(){this.terminalOpen=!1,document.getElementById("terminal").hidden=!0,this.docked=null,this.pendingPad=null,this.ship.landed=!1,this.ship.wasLanded=!1,this.ship.hoverLock=!0,this.ship.captureHover=!1,this.ship.hoverAgl=16,this.ship.velocity.y=Math.max(this.ship.velocity.y,9),this.audio.ensure()}terminalAction(t,e){const i=this.docked;if(t==="close"){this.terminalOpen=!1;return}if(t==="launch"){this.launchFromPad();return}i&&(t==="buy"?this._buy(i,e):t==="sell"?this._sell(i,e):t==="relief"?this._relief(i,e):t==="genesis"?this._installGenesis(i):t==="upgrade"?this._upgrade(e):t==="repair-hull"?this._repair("hull"):t==="repair-shield"?this._repair("shield"):t==="rearm"&&this._rearm(),this.terminalOpen&&this.hud.renderTerminal(this),this.audio.ui(),this.saveGame())}demand(t,e){return e==="o2"?1+It((58-t.o2)/26,0,2.4):e==="water"?1+It((52-t.supplies)/36,0,1.6):e==="he3"?1+It((50-t.power)/28,0,2.2):e==="meds"?1+It((48-t.supplies)/30,0,1.8):e==="ice"?t.variant===1||t.variant===4?1.65:.9:e==="titanium"?t.variant===4||t.variant===6?1.45:1:e==="shield"?1.1:e==="relic"?t.variant===7?1.7:1.05:1}sellPrice(t,e){return Math.round(rg[e]*this.demand(t,e))}buyPrice(t,e){return Math.round(og[e]*(.72+this.demand(t,e)*.5))}cargoUsed(){return lg(this.cargo)}cargoCap(){return 16+this.upgrades.cargo*8}missileMax(){return 8+this.upgrades.weapons*2}_buy(t,e){const i=this.buyPrice(t,e);if((t.stock[e]||0)<1)return this.hud.toast("OUT OF STOCK");if(this.credits<i)return this.hud.toast("INSUFFICIENT CREDITS");if(this.cargoUsed()+1>this.cargoCap())return this.hud.toast("CARGO BAY FULL");this.credits-=i,t.stock[e]-=1,this.cargo[e]+=1,this.hud.toast(`BOUGHT ${e.toUpperCase()}  -${i}`)}_sell(t,e){if(this.cargo[e]<1)return this.hud.toast("NOT IN HOLD");const i=this.sellPrice(t,e);this.cargo[e]-=1,t.stock[e]=(t.stock[e]||0)+1,this.credits+=i,this.score+=8,this.hud.toast(`SOLD ${e.toUpperCase()}  +${i}`)}_installGenesis(t){if(!t||t.stabilized)return this.hud.toast("COLONY ALREADY STABILIZED");if((this.cargo.genesis||0)<1)return this.hud.toast("NO GENESIS CRYSTAL IN HOLD");this.cargo.genesis-=1,t.o2=100,t.power=100,t.supplies=100,t.stabilized=!0,t.failed=!1,this.score+=eg,this.credits+=ig,this.stats.stabilized=this.sites.colonies.filter(e=>e.stabilized).length,this.fx.shockwave(new A(t.x,t.groundY+4,t.z),1.8),this.fx.genesisPulse(new A(t.x,t.groundY+6,t.z)),this.audio.genesis(),ki([24,40,18,40,36]),this.hud.toast(`GENESIS CORE ONLINE — ${t.name} STABILIZED`),this.hud.radio(`${t.name} PERMANENTLY RESTORED`),this._checkVictory()}_checkVictory(){if(this.victoryAck||this.victoryOpen||this.mode!=="fly")return;const t=this.sites.colonies.filter(n=>n.stabilized).length;if(t<tg)return;this.victoryOpen=!0,this.stats.stabilized=t;const e=document.getElementById("victory-stats"),i=document.getElementById("victory-score");e&&(e.textContent=`SCORE ${this.score}  ·  CREDITS ${this.credits}  ·  KILLS ${this.stats.kills}  ·  SALVAGE ${this.stats.salvage}  ·  EVA ${this.stats.evas||0}`),i&&(i.textContent=`HIGH SCORE ${String(this.highScore).padStart(6,"0")}`),this.hud.radio("LUNAR RESCUE COMPLETE — VICTORY"),this.audio.success(),ki([30,40,30,40,50]),this.saveGame()}_relief(t,e){if(t.stabilized)return this.hud.toast("COLONY ALREADY STABILIZED");if(this.cargo[e]<1)return this.hud.toast("NOT IN HOLD");const i={o2:{o2:14,power:0,supplies:2,score:55,pay:18},water:{o2:4,power:0,supplies:11,score:48,pay:14},he3:{o2:0,power:16,supplies:1,score:70,pay:26},ice:{o2:0,power:9,supplies:2,score:40,pay:12},meds:{o2:5,power:1,supplies:13,score:64,pay:20},titanium:{o2:0,power:2,supplies:6,score:36,pay:16},shield:{o2:0,power:8,supplies:2,score:44,pay:18},relic:{o2:1,power:6,supplies:4,score:80,pay:28}}[e];if(!i)return;const n=Math.min(t.o2,t.power,t.supplies),s=t.o2<=0||t.power<=0||t.supplies<=0;this.cargo[e]-=1,t.o2=It(t.o2+i.o2,0,100),t.power=It(t.power+i.power,0,100),t.supplies=It(t.supplies+i.supplies,0,100),this.credits+=i.pay,this.score+=i.score,this.stats.deliveries+=1;const o=Math.min(t.o2,t.power,t.supplies);s&&t.o2>12&&t.power>12&&t.supplies>12?(this.score+=650,this.stats.revives+=1,this.hud.toast(`REVIVED ${t.name}  +650`),this.audio.success()):n<30&&o>=55?(this.score+=280,this.credits+=160,this.stats.rescues+=1,this.hud.toast("COLONY STABLE  +280"),this.audio.success()):this.hud.toast(`RELIEF  +${i.score}`)}_upgrade(t){const e=this.upgrades[t];if(e>=5)return;const i=Yc[e];if(this.credits<i)return this.hud.toast("INSUFFICIENT CREDITS");this.credits-=i,this.upgrades[t]+=1,this.ship.recompute(!0),this.hud.toast(`${t.toUpperCase()} MK ${this.upgrades[t]}`),this.audio.success()}_repair(t){if(t==="hull"){const e=Math.ceil(this.ship.hullMax-this.ship.hull),i=e*2;if(e<=0)return;if(this.credits<i)return this.hud.toast("INSUFFICIENT CREDITS");this.credits-=i,this.ship.hull=this.ship.hullMax,this.hud.toast(`HULL PATCHED  -${i}`)}else{const e=Math.ceil(this.ship.shieldMax-this.ship.shield),i=e;if(e<=0)return;if(this.credits<i)return this.hud.toast("INSUFFICIENT CREDITS");this.credits-=i,this.ship.shield=this.ship.shieldMax,this.hud.toast(`SHIELD CHARGED  -${i}`)}}_rearm(){const t=this.missileMax()-this.missiles;if(t<=0)return this.hud.toast("RACKS FULL");const e=t*42;if(this.credits<e)return this.hud.toast("INSUFFICIENT CREDITS");this.credits-=e,this.missiles+=t,this.hud.toast(`REARMED  -${e}`)}placeShip(t){const e=this.sites.colonies[0],i=e.groundY+(t?22:2.4);this.ship.group.position.set(e.padX,i,e.padZ),this.ship.yaw=-.69,this.ship.pitch=0,this.ship.roll=0,this.ship.velocity.set(0,0,0),this.ship.landed=!t,this.ship.wasLanded=!t,this.ship.hoverLock=!0,this.ship.hoverAgl=t?22:8,this.ship.captureHover=!1,this.ship.group.rotation.order="YXZ",this.ship.group.rotation.set(0,-this.ship.yaw,0)}startMission(t){this.audio.ensure();const e=t?ho():null;e?this.applySave(e):this.resetMission();const i=this.worstColony();i&&(this.waypointId=i.id),this.mode="fly",this.paused=!1,this.mapOpen=!1,this.terminalOpen=!1,this.helpOpen=!1,this.hud.setPlaying(!0),this.applyDifficulty(this.difficultyId),this.combatMode=!1,this.victoryOpen=!1,this.evaActive=!1,t||(this.weapon=1),this.hud.radio("DROP COMMENCING — YOU HAVE THE BALL"),this.hud.radio(`${this.difficulty.name} FLIGHT ASSIST`),i&&this.hud.radio(`PRIORITY — ${i.name} — ${this.needText(i)}`),this.hud.toast("HOVER LOCK ON"),this._showTouchHint(),this.saveGame()}_touchUiWanted(){return this.touchOverride===!0?!0:this.touchOverride===!1?!1:wg()}_syncTouchUi(){const t=this._touchUiWanted();document.body.classList.toggle("touch-ui",t);const e=document.getElementById("btn-touch");e&&(e.textContent=t?"TOUCH":"KEYS")}_syncMusic(){let t="menu";this.terminalOpen?t="docked":(this.mode==="fly"||this.mode==="dead")&&(t=this.combatMode||this.combatCue?"combat":"cruise"),this.audio.setMusicState(t)}_showTouchHint(){const t=document.getElementById("touch-hint");if(t){if(!document.body.classList.contains("touch-ui")){t.hidden=!0,this.touchHintOn=!1;return}t.hidden=!1,t.classList.remove("fade"),this.touchHintOn=!0,this.touchHintFade=4.2}}_fadeTouchHint(){const t=document.getElementById("touch-hint");!t||t.hidden||(t.classList.add("fade"),this.touchHintOn=!1,clearTimeout(this._hintHideT),this._hintHideT=setTimeout(()=>{t.hidden=!0},380))}resetMission(){if(!(!this.colonySnap||!this.wreckSnap)){for(const t of this.colonySnap){const e=this.sites.colonies.find(i=>i.id===t.id);e.o2=t.o2,e.power=t.power,e.supplies=t.supplies,e.stock={...t.stock},e.failed=!1,e.stabilized=!1,e.plundered=!1}for(const t of this.wreckSnap){const e=this.sites.wrecks.find(i=>i.id===t.id);e.ice=t.ice,e.loot={...t.loot||{ice:t.ice}},e.x=t.x,e.z=t.z,e.kind=t.kind,e.name=t.name,e.darkSide=t.darkSide,e.groundY=this.terrain.heightAt(e.x,e.z),e.salvaged=!1,e.salvageTime=0,e.crystals&&(e.crystals.visible=!0),this.sites.restyleWreck&&this.sites.restyleWreck(e)}this.victoryOpen=!1,this.victoryAck=!1,this.evaActive=!1,this.eva&&this.eva.stop(),this.darkSide&&this.darkSide.reset(),this.score=0,this.credits=320,this.cargo={...Gl(),o2:6,water:2,meds:2},this.weapon=1,this.combatMode=!1,this.empCd=0;for(const t of Object.keys(this.upgrades))this.upgrades[t]=0;this.applyDifficulty(this.difficultyId),this.ship.recompute(!1),this.ship.hull=this.ship.hullMax,this.ship.shield=this.ship.shieldMax,this.ship.dead=!1,this.ship.invuln=1.2,this.missiles=8,this.heat=0,this.stats={rescues:0,revives:0,kills:0,salvage:0,deliveries:0,stabilized:0,evas:0},this.missionTime=0,this.placeShip(!0);for(const t of this.combat.enemies)t.alive=!0,t.hp=t.maxHp,t.x=t.home[0],t.z=t.home[1],t.patrol[0]=t.home[0],t.patrol[1]=t.home[1],t.y=this.terrain.heightAt(t.x,t.z)+(t.kind==="drone"?24:12),t.mesh.visible=!0,t.mesh.position.set(t.x,t.y,t.z)}}applySave(t){if(this.resetMission(),this.score=Pe(t.score,0),this.highScore=Math.max(this.highScore,Pe(t.highScore,0)),this.credits=Pe(t.credits,this.credits),this.missiles=Pe(t.missiles,this.missiles),this.missionTime=Pe(t.missionTime,0),t.cargo)for(const i of Object.keys(this.cargo))this.cargo[i]=Pe(t.cargo[i],this.cargo[i]);if(t.upgrades)for(const i of Object.keys(this.upgrades))this.upgrades[i]=It(Pe(t.upgrades[i],0),0,5);t.stats&&Object.assign(this.stats,t.stats),this.ship.recompute(!1),this.ship.hull=It(Pe(t.hull,this.ship.hullMax),1,this.ship.hullMax),this.ship.shield=It(Pe(t.shield,this.ship.shieldMax),0,this.ship.shieldMax);const e=Math.min(480,Math.max(0,(Date.now()-(t.savedAt||Date.now()))/1e3));if(t.colonies)for(const i of this.sites.colonies){const n=t.colonies[i.id];n&&(i.stabilized=!!n.stabilized,i.plundered=!!n.plundered,i.stabilized?(i.o2=100,i.power=100,i.supplies=100,i.failed=!1):(i.o2=It(Pe(n.o2,i.o2)-i.rates.o2*e,0,100),i.power=It(Pe(n.power,i.power)-i.rates.power*e,0,100),i.supplies=It(Pe(n.supplies,i.supplies)-i.rates.supplies*e,0,100),i.failed=!!n.failed||i.o2<=0||i.power<=0||i.supplies<=0),n.stock&&(i.stock={...i.stock,...n.stock}))}if(t.wrecks)for(const i of this.sites.wrecks){const n=t.wrecks[i.id];if(!n)continue;i.ice=Pe(n.ice,i.ice),n.loot?i.loot={...i.loot,...n.loot}:Number.isFinite(n.ice)&&(i.loot={...i.loot||{},ice:n.ice}),Number.isFinite(n.x)&&Number.isFinite(n.z)&&(i.x=n.x,i.z=n.z,i.groundY=this.terrain.heightAt(i.x,i.z)),n.kind&&(i.kind=n.kind),n.name&&(i.name=n.name),typeof n.active=="boolean"&&(i.active=n.active);const s=Fn.reduce((o,a)=>o+(i.loot&&i.loot[a]||0),0);i.salvaged=!!n.salvaged||s<=0,this.sites.restyleWreck&&this.sites.restyleWreck(i)}if(this.victoryAck=!!t.victoryAck,this.stats.stabilized=this.sites.colonies.filter(i=>i.stabilized).length,Number.isFinite(t.x)&&Number.isFinite(t.z)){const i=Number.isFinite(t.y)?t.y:this.terrain.heightAt(t.x,t.z)+20;this.ship.group.position.set(t.x,i,t.z),this.ship.yaw=Pe(t.yaw,this.ship.yaw),this.ship.hoverAgl=It(i-this.terrain.heightAt(t.x,t.z),8,80),this.ship.landed=!1}t.waypointId&&(this.waypointId=t.waypointId),t.difficulty&&this.applyDifficulty(t.difficulty),t.weapon&&(this.weapon=It(Pe(t.weapon,1),1,4))}saveGame(){if(!this.ready||this.mode==="boot"||this.mode==="menu")return;const t={};for(const i of this.sites.colonies)t[i.id]={o2:i.o2,power:i.power,supplies:i.supplies,stock:i.stock,failed:!!i.failed,stabilized:!!i.stabilized,plundered:!!i.plundered};const e={};for(const i of this.sites.wrecks)e[i.id]={ice:i.ice,salvaged:i.salvaged,loot:i.loot,x:i.x,z:i.z,kind:i.kind,name:i.name,active:i.active!==!1};bg({score:this.score,highScore:this.highScore,credits:this.credits,cargo:this.cargo,upgrades:this.upgrades,missiles:this.missiles,hull:this.ship.hull,shield:this.ship.shield,x:this.ship.group.position.x,y:this.ship.group.position.y,z:this.ship.group.position.z,yaw:this.ship.yaw,colonies:t,wrecks:e,stats:this.stats,waypointId:this.waypointId,missionTime:this.missionTime,difficulty:this.difficultyId,weapon:this.weapon,victoryAck:this.victoryAck})}_refreshMenu(){const t=ho(),e=document.getElementById("btn-continue");e.disabled=!t;const i=Math.max(this.highScore,t?Pe(t.highScore,0):0,t?Pe(t.score,0):0);document.getElementById("menu-score").textContent=`HIGH SCORE ${String(i).padStart(6,"0")}`,document.querySelectorAll("[data-diff]").forEach(s=>{s.classList.toggle("active",s.dataset.diff===this.difficultyId)});const n=document.getElementById("diff-blurb");n&&(n.textContent=this.difficulty.blurb),this.hud.syncChrome(this)}api(){const t=this;return{get ready(){return t.ready},launch:()=>t.startMission(!1),setDifficulty:e=>t.setDifficulty(e),combat:e=>{typeof e=="boolean"?t.combatMode!==e&&t.toggleCombat():t.toggleCombat()},weapon:e=>t.selectWeapon(e),setPose:(e,i,n,s=0,o=0)=>{t.mode="fly",t.paused=!1,t.mapOpen=!1,t.terminalOpen=!1,t.helpOpen=!1,t.evaActive=!1,t.eva&&t.eva.stop(),t.hud.setPlaying(!0),t.ship.dead=!1,t.ship.group.position.set(e,i,n),t.ship.yaw=s,t.ship.pitch=o,t.ship.roll=0,t.ship.velocity.set(0,0,0),t.ship.landed=!1,t.ship.wasLanded=!1;const a=t.terrain.heightAt(e,n);t.ship.hoverLock=!0,t.ship.hoverAgl=Math.max(6,i-a),t.ship.captureHover=!1,t.ship.group.rotation.order="YXZ",t.ship.group.rotation.set(o,-s,0),t.snapCamera()},lookAt:(e,i)=>{const n=e-t.ship.group.position.x,s=i-t.ship.group.position.z,o=Math.hypot(n,s)||1;t.ship.yaw=Math.atan2(n/o,-(s/o)),t.ship.group.rotation.y=t.ship.yaw,t.snapCamera()},setControls:e=>{t.debugCtrl={...t.debugCtrl||{},...e}},clearControls:()=>{t.debugCtrl=null},snap:()=>t.snapCamera(),fire:e=>{t.debugCtrl={...t.debugCtrl||{},fire:e}},missile:()=>{t.debugMissile=!0},cycleCamera:()=>t.cycleCamera(),openTerminal:()=>{const e=t.sites.padUnder(t.ship.group.position.x,t.ship.group.position.z)||t.sites.colonies[0],i=t.terrain.heightAt(e.padX,e.padZ);t.mode="fly",t.paused=!1,t.mapOpen=!1,t.helpOpen=!1,t.debugCtrl={throttle:0,boost:!1,vertical:0,strafe:0,fire:!1,missile:!1},t.hud.setPlaying(!0),t.ship.dead=!1,t.ship.velocity.set(0,0,0),t.ship.group.position.set(e.padX,i+2.35,e.padZ),t.ship.landed=!0,t.ship.wasLanded=!0,t.ship.hoverLock=!0,t.openTerminal(e),t.snapCamera()},giveGenesis:(e=1)=>{t.cargo.genesis=(t.cargo.genesis||0)+e},landAt:(e,i)=>{const n=t.terrain.heightAt(e,i);t.mode="fly",t.paused=!1,t.hud.setPlaying(!0),t.ship.dead=!1,t.ship.velocity.set(0,0,0),t.ship.group.position.set(e,n+2.35,i),t.ship.landed=!0,t.ship.wasLanded=!0,t.ship.hoverLock=!0,t.ship.hoverAgl=2.4,t.snapCamera()},startEva:()=>t.startEva(),installGenesis:e=>{const i=t.sites.colonies.find(n=>n.id===e)||t.sites.colonies[0];t.docked=i,t._installGenesis(i)},save:()=>t.saveGame(),state:()=>({mode:t.mode,score:t.score,credits:t.credits,camera:t.cameraMode,pos:t.ship.group.position.toArray(),yaw:t.ship.yaw,speed:t.ship.velocity.length(),vel:t.ship.velocity.toArray(),stick:{x:t.input.stickL.x,y:t.input.stickL.y},colonies:t.sites.colonies.map(e=>({id:e.id,name:e.name,x:e.x,z:e.z,padX:e.padX,padZ:e.padZ,o2:e.o2,power:e.power,supplies:e.supplies,distress:e.distress,failed:!!e.failed,stabilized:!!e.stabilized})),enemies:t.combat.enemies.map(e=>({id:e.id,kind:e.kind,x:e.x,y:e.y,z:e.z,alive:e.alive,hp:e.hp})),difficulty:t.difficultyId,combatMode:t.combatMode,weapon:t.weapon,lockId:t.lock&&t.lock.alive?t.lock.id:null,cam:t.camera.position.toArray(),camQuat:t.camera.quaternion.toArray(),look:t._lookSmooth.toArray(),wrecks:t.sites.wrecks.filter(e=>e.active!==!1).map(e=>({id:e.id,name:e.name,kind:e.kind,x:e.x,z:e.z,ice:e.ice,loot:e.loot,salvaged:e.salvaged,salvageTime:e.salvageTime||0,darkSide:!!e.darkSide})),tractorLatch:t.input.tractorLatch,tiltOn:t.input.tiltOn,mapOpen:t.mapOpen,touchUi:document.body.classList.contains("touch-ui"),audioMuted:t.audio.muted,audioMode:t.audio.mode,audioLabel:t.audio.label(),musicState:t.audio.score?t.audio.score.state:null,musicReady:!!(t.audio.score&&t.audio.score.ready),audioState:t.audio.ctx?t.audio.ctx.state:"none",earth:t.sky.earth.position.toArray(),glErrors:t.glErrors.slice(),terminal:t.terminalOpen,cargo:{...t.cargo},evaActive:t.evaActive,warning:t.warning,prompt:t.prompt,darkNight:t.darkSide?t.darkSide.night:0,laserOn:t.darkSide?t.darkSide.laserOn:!1,stabilized:t.sites.colonies.filter(e=>e.stabilized).length,victoryOpen:t.victoryOpen,liveWrecks:t.sites.liveWreckCount(),radarVisible:!!document.getElementById("sphere-radar")})}}}function po(){return new Promise(r=>requestAnimationFrame(r))}const gv=document.getElementById("c"),Kc=new mv(gv),vv=Kc.api();window.__LUNAR__=vv;Kc.boot().catch(r=>{console.error(r);const t=document.getElementById("loader");t.hidden=!1,document.getElementById("loader-status").textContent=r&&r.stack?r.stack:String(r)});

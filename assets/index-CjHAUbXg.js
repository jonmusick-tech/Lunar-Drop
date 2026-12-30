(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const n of document.querySelectorAll('link[rel="modulepreload"]'))i(n);new MutationObserver(n=>{for(const r of n)if(r.type==="childList")for(const o of r.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&i(o)}).observe(document,{childList:!0,subtree:!0});function e(n){const r={};return n.integrity&&(r.integrity=n.integrity),n.referrerPolicy&&(r.referrerPolicy=n.referrerPolicy),n.crossOrigin==="use-credentials"?r.credentials="include":n.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function i(n){if(n.ep)return;n.ep=!0;const r=e(n);fetch(n.href,r)}})();/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const ra="172",uh=0,Ua=1,dh=2,tc=1,ec=2,bi=3,Di=0,Te=1,be=2,Ri=0,Bn=1,Me=2,Na=3,Oa=4,fh=5,rn=100,ph=101,mh=102,gh=103,vh=104,_h=200,xh=201,yh=202,Mh=203,go=204,vo=205,Sh=206,wh=207,Eh=208,bh=209,Th=210,Ah=211,Rh=212,Ch=213,Ph=214,_o=0,xo=1,yo=2,Vn=3,Mo=4,So=5,wo=6,Eo=7,ic=0,Lh=1,Ih=2,qi=0,nc=1,sc=2,rc=3,oa=4,Dh=5,oc=6,ac=7,lc=300,Wn=301,Xn=302,bo=303,To=304,yr=306,ws=1e3,an=1001,Ao=1002,Ke=1003,Uh=1004,Is=1005,ui=1006,Ar=1007,Vi=1008,Ui=1009,cc=1010,hc=1011,Es=1012,aa=1013,un=1014,pi=1015,Ci=1016,la=1017,ca=1018,qn=1020,uc=35902,dc=1021,fc=1022,si=1023,pc=1024,mc=1025,kn=1026,Yn=1027,ha=1028,ua=1029,gc=1030,da=1031,fa=1033,lr=33776,cr=33777,hr=33778,ur=33779,Ro=35840,Co=35841,Po=35842,Lo=35843,Io=36196,Do=37492,Uo=37496,No=37808,Oo=37809,Fo=37810,zo=37811,Bo=37812,ko=37813,Ho=37814,Go=37815,Vo=37816,Wo=37817,Xo=37818,qo=37819,Yo=37820,$o=37821,dr=36492,Ko=36494,Zo=36495,vc=36283,Jo=36284,jo=36285,Qo=36286,Nh=3200,Oh=3201,_c=0,Fh=1,ei="",xe="srgb",$n="srgb-linear",mr="linear",se="srgb",gn=7680,Fa=519,zh=512,Bh=513,kh=514,xc=515,Hh=516,Gh=517,Vh=518,Wh=519,ta=35044,za="300 es",Ai=2e3,gr=2001;class ts{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;const i=this._listeners;return i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;const n=this._listeners[t];if(n!==void 0){const r=n.indexOf(e);r!==-1&&n.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;const i=this._listeners[t.type];if(i!==void 0){t.target=this;const n=i.slice(0);for(let r=0,o=n.length;r<o;r++)n[r].call(this,t);t.target=null}}}const Ue=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let Ba=1234567;const vs=Math.PI/180,Kn=180/Math.PI;function Pi(){const s=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Ue[s&255]+Ue[s>>8&255]+Ue[s>>16&255]+Ue[s>>24&255]+"-"+Ue[t&255]+Ue[t>>8&255]+"-"+Ue[t>>16&15|64]+Ue[t>>24&255]+"-"+Ue[e&63|128]+Ue[e>>8&255]+"-"+Ue[e>>16&255]+Ue[e>>24&255]+Ue[i&255]+Ue[i>>8&255]+Ue[i>>16&255]+Ue[i>>24&255]).toLowerCase()}function Bt(s,t,e){return Math.max(t,Math.min(e,s))}function pa(s,t){return(s%t+t)%t}function Xh(s,t,e,i,n){return i+(s-t)*(n-i)/(e-t)}function qh(s,t,e){return s!==t?(e-s)/(t-s):0}function _s(s,t,e){return(1-e)*s+e*t}function Yh(s,t,e,i){return _s(s,t,1-Math.exp(-e*i))}function $h(s,t=1){return t-Math.abs(pa(s,t*2)-t)}function Kh(s,t,e){return s<=t?0:s>=e?1:(s=(s-t)/(e-t),s*s*(3-2*s))}function Zh(s,t,e){return s<=t?0:s>=e?1:(s=(s-t)/(e-t),s*s*s*(s*(s*6-15)+10))}function Jh(s,t){return s+Math.floor(Math.random()*(t-s+1))}function jh(s,t){return s+Math.random()*(t-s)}function Qh(s){return s*(.5-Math.random())}function tu(s){s!==void 0&&(Ba=s);let t=Ba+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function eu(s){return s*vs}function iu(s){return s*Kn}function nu(s){return(s&s-1)===0&&s!==0}function su(s){return Math.pow(2,Math.ceil(Math.log(s)/Math.LN2))}function ru(s){return Math.pow(2,Math.floor(Math.log(s)/Math.LN2))}function ou(s,t,e,i,n){const r=Math.cos,o=Math.sin,a=r(e/2),c=o(e/2),l=r((t+i)/2),h=o((t+i)/2),u=r((t-i)/2),d=o((t-i)/2),f=r((i-t)/2),g=o((i-t)/2);switch(n){case"XYX":s.set(a*h,c*u,c*d,a*l);break;case"YZY":s.set(c*d,a*h,c*u,a*l);break;case"ZXZ":s.set(c*u,c*d,a*h,a*l);break;case"XZX":s.set(a*h,c*g,c*f,a*l);break;case"YXY":s.set(c*f,a*h,c*g,a*l);break;case"ZYZ":s.set(c*g,c*f,a*h,a*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+n)}}function hi(s,t){switch(t.constructor){case Float32Array:return s;case Uint32Array:return s/4294967295;case Uint16Array:return s/65535;case Uint8Array:return s/255;case Int32Array:return Math.max(s/2147483647,-1);case Int16Array:return Math.max(s/32767,-1);case Int8Array:return Math.max(s/127,-1);default:throw new Error("Invalid component type.")}}function re(s,t){switch(t.constructor){case Float32Array:return s;case Uint32Array:return Math.round(s*4294967295);case Uint16Array:return Math.round(s*65535);case Uint8Array:return Math.round(s*255);case Int32Array:return Math.round(s*2147483647);case Int16Array:return Math.round(s*32767);case Int8Array:return Math.round(s*127);default:throw new Error("Invalid component type.")}}const Gi={DEG2RAD:vs,RAD2DEG:Kn,generateUUID:Pi,clamp:Bt,euclideanModulo:pa,mapLinear:Xh,inverseLerp:qh,lerp:_s,damp:Yh,pingpong:$h,smoothstep:Kh,smootherstep:Zh,randInt:Jh,randFloat:jh,randFloatSpread:Qh,seededRandom:tu,degToRad:eu,radToDeg:iu,isPowerOfTwo:nu,ceilPowerOfTwo:su,floorPowerOfTwo:ru,setQuaternionFromProperEuler:ou,normalize:re,denormalize:hi};class it{constructor(t=0,e=0){it.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,i=this.y,n=t.elements;return this.x=n[0]*e+n[3]*i+n[6],this.y=n[1]*e+n[4]*i+n[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Bt(this.x,t.x,e.x),this.y=Bt(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Bt(this.x,t,e),this.y=Bt(this.y,t,e),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Bt(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const i=this.dot(t)/e;return Math.acos(Bt(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const i=Math.cos(e),n=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*i-o*n+t.x,this.y=r*n+o*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Ot{constructor(t,e,i,n,r,o,a,c,l){Ot.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,n,r,o,a,c,l)}set(t,e,i,n,r,o,a,c,l){const h=this.elements;return h[0]=t,h[1]=n,h[2]=a,h[3]=e,h[4]=r,h[5]=c,h[6]=i,h[7]=o,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const i=t.elements,n=e.elements,r=this.elements,o=i[0],a=i[3],c=i[6],l=i[1],h=i[4],u=i[7],d=i[2],f=i[5],g=i[8],v=n[0],m=n[3],p=n[6],y=n[1],M=n[4],_=n[7],C=n[2],b=n[5],T=n[8];return r[0]=o*v+a*y+c*C,r[3]=o*m+a*M+c*b,r[6]=o*p+a*_+c*T,r[1]=l*v+h*y+u*C,r[4]=l*m+h*M+u*b,r[7]=l*p+h*_+u*T,r[2]=d*v+f*y+g*C,r[5]=d*m+f*M+g*b,r[8]=d*p+f*_+g*T,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],i=t[1],n=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8];return e*o*h-e*a*l-i*r*h+i*a*c+n*r*l-n*o*c}invert(){const t=this.elements,e=t[0],i=t[1],n=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],u=h*o-a*l,d=a*c-h*r,f=l*r-o*c,g=e*u+i*d+n*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const v=1/g;return t[0]=u*v,t[1]=(n*l-h*i)*v,t[2]=(a*i-n*o)*v,t[3]=d*v,t[4]=(h*e-n*c)*v,t[5]=(n*r-a*e)*v,t[6]=f*v,t[7]=(i*c-l*e)*v,t[8]=(o*e-i*r)*v,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,n,r,o,a){const c=Math.cos(r),l=Math.sin(r);return this.set(i*c,i*l,-i*(c*o+l*a)+o+t,-n*l,n*c,-n*(-l*o+c*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(Rr.makeScale(t,e)),this}rotate(t){return this.premultiply(Rr.makeRotation(-t)),this}translate(t,e){return this.premultiply(Rr.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,i=t.elements;for(let n=0;n<9;n++)if(e[n]!==i[n])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){const i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const Rr=new Ot;function yc(s){for(let t=s.length-1;t>=0;--t)if(s[t]>=65535)return!0;return!1}function vr(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function au(){const s=vr("canvas");return s.style.display="block",s}const ka={};function On(s){s in ka||(ka[s]=!0,console.warn(s))}function lu(s,t,e){return new Promise(function(i,n){function r(){switch(s.clientWaitSync(t,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:n();break;case s.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}function cu(s){const t=s.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function hu(s){const t=s.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}const Ha=new Ot().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Ga=new Ot().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function uu(){const s={enabled:!0,workingColorSpace:$n,spaces:{},convert:function(n,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===se&&(n.r=Li(n.r),n.g=Li(n.g),n.b=Li(n.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(n.applyMatrix3(this.spaces[r].toXYZ),n.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===se&&(n.r=Hn(n.r),n.g=Hn(n.g),n.b=Hn(n.b))),n},fromWorkingColorSpace:function(n,r){return this.convert(n,this.workingColorSpace,r)},toWorkingColorSpace:function(n,r){return this.convert(n,r,this.workingColorSpace)},getPrimaries:function(n){return this.spaces[n].primaries},getTransfer:function(n){return n===ei?mr:this.spaces[n].transfer},getLuminanceCoefficients:function(n,r=this.workingColorSpace){return n.fromArray(this.spaces[r].luminanceCoefficients)},define:function(n){Object.assign(this.spaces,n)},_getMatrix:function(n,r,o){return n.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(n){return this.spaces[n].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(n=this.workingColorSpace){return this.spaces[n].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return s.define({[$n]:{primaries:t,whitePoint:i,transfer:mr,toXYZ:Ha,fromXYZ:Ga,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:xe},outputColorSpaceConfig:{drawingBufferColorSpace:xe}},[xe]:{primaries:t,whitePoint:i,transfer:se,toXYZ:Ha,fromXYZ:Ga,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:xe}}}),s}const Jt=uu();function Li(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function Hn(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}let vn;class du{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{vn===void 0&&(vn=vr("canvas")),vn.width=t.width,vn.height=t.height;const i=vn.getContext("2d");t instanceof ImageData?i.putImageData(t,0,0):i.drawImage(t,0,0,t.width,t.height),e=vn}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=vr("canvas");e.width=t.width,e.height=t.height;const i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);const n=i.getImageData(0,0,t.width,t.height),r=n.data;for(let o=0;o<r.length;o++)r[o]=Li(r[o]/255)*255;return i.putImageData(n,0,0),e}else if(t.data){const e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(Li(e[i]/255)*255):e[i]=Li(e[i]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let fu=0;class Mc{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:fu++}),this.uuid=Pi(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const i={uuid:this.uuid,url:""},n=this.data;if(n!==null){let r;if(Array.isArray(n)){r=[];for(let o=0,a=n.length;o<a;o++)n[o].isDataTexture?r.push(Cr(n[o].image)):r.push(Cr(n[o]))}else r=Cr(n);i.url=r}return e||(t.images[this.uuid]=i),i}}function Cr(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?du.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let pu=0;class Oe extends ts{constructor(t=Oe.DEFAULT_IMAGE,e=Oe.DEFAULT_MAPPING,i=an,n=an,r=ui,o=Vi,a=si,c=Ui,l=Oe.DEFAULT_ANISOTROPY,h=ei){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:pu++}),this.uuid=Pi(),this.name="",this.source=new Mc(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=n,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new it(0,0),this.repeat=new it(1,1),this.center=new it(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ot,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==lc)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case ws:t.x=t.x-Math.floor(t.x);break;case an:t.x=t.x<0?0:1;break;case Ao:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case ws:t.y=t.y-Math.floor(t.y);break;case an:t.y=t.y<0?0:1;break;case Ao:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}Oe.DEFAULT_IMAGE=null;Oe.DEFAULT_MAPPING=lc;Oe.DEFAULT_ANISOTROPY=1;class ae{constructor(t=0,e=0,i=0,n=1){ae.prototype.isVector4=!0,this.x=t,this.y=e,this.z=i,this.w=n}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,n){return this.x=t,this.y=e,this.z=i,this.w=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,i=this.y,n=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*i+o[8]*n+o[12]*r,this.y=o[1]*e+o[5]*i+o[9]*n+o[13]*r,this.z=o[2]*e+o[6]*i+o[10]*n+o[14]*r,this.w=o[3]*e+o[7]*i+o[11]*n+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,n,r;const c=t.elements,l=c[0],h=c[4],u=c[8],d=c[1],f=c[5],g=c[9],v=c[2],m=c[6],p=c[10];if(Math.abs(h-d)<.01&&Math.abs(u-v)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+v)<.1&&Math.abs(g+m)<.1&&Math.abs(l+f+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const M=(l+1)/2,_=(f+1)/2,C=(p+1)/2,b=(h+d)/4,T=(u+v)/4,P=(g+m)/4;return M>_&&M>C?M<.01?(i=0,n=.707106781,r=.707106781):(i=Math.sqrt(M),n=b/i,r=T/i):_>C?_<.01?(i=.707106781,n=0,r=.707106781):(n=Math.sqrt(_),i=b/n,r=P/n):C<.01?(i=.707106781,n=.707106781,r=0):(r=Math.sqrt(C),i=T/r,n=P/r),this.set(i,n,r,e),this}let y=Math.sqrt((m-g)*(m-g)+(u-v)*(u-v)+(d-h)*(d-h));return Math.abs(y)<.001&&(y=1),this.x=(m-g)/y,this.y=(u-v)/y,this.z=(d-h)/y,this.w=Math.acos((l+f+p-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Bt(this.x,t.x,e.x),this.y=Bt(this.y,t.y,e.y),this.z=Bt(this.z,t.z,e.z),this.w=Bt(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Bt(this.x,t,e),this.y=Bt(this.y,t,e),this.z=Bt(this.z,t,e),this.w=Bt(this.w,t,e),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Bt(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class mu extends ts{constructor(t=1,e=1,i={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new ae(0,0,t,e),this.scissorTest=!1,this.viewport=new ae(0,0,t,e);const n={width:t,height:e,depth:1};i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:ui,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},i);const r=new Oe(n,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace);r.flipY=!1,r.generateMipmaps=i.generateMipmaps,r.internalFormat=i.internalFormat,this.textures=[];const o=i.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let n=0,r=this.textures.length;n<r;n++)this.textures[n].image.width=t,this.textures[n].image.height=e,this.textures[n].image.depth=i;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let i=0,n=t.textures.length;i<n;i++)this.textures[i]=t.textures[i].clone(),this.textures[i].isRenderTargetTexture=!0,this.textures[i].renderTarget=this;const e=Object.assign({},t.texture.image);return this.texture.source=new Mc(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class di extends mu{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}}class Sc extends Oe{constructor(t=null,e=1,i=1,n=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:n},this.magFilter=Ke,this.minFilter=Ke,this.wrapR=an,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class gu extends Oe{constructor(t=null,e=1,i=1,n=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:n},this.magFilter=Ke,this.minFilter=Ke,this.wrapR=an,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Rs{constructor(t=0,e=0,i=0,n=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=n}static slerpFlat(t,e,i,n,r,o,a){let c=i[n+0],l=i[n+1],h=i[n+2],u=i[n+3];const d=r[o+0],f=r[o+1],g=r[o+2],v=r[o+3];if(a===0){t[e+0]=c,t[e+1]=l,t[e+2]=h,t[e+3]=u;return}if(a===1){t[e+0]=d,t[e+1]=f,t[e+2]=g,t[e+3]=v;return}if(u!==v||c!==d||l!==f||h!==g){let m=1-a;const p=c*d+l*f+h*g+u*v,y=p>=0?1:-1,M=1-p*p;if(M>Number.EPSILON){const C=Math.sqrt(M),b=Math.atan2(C,p*y);m=Math.sin(m*b)/C,a=Math.sin(a*b)/C}const _=a*y;if(c=c*m+d*_,l=l*m+f*_,h=h*m+g*_,u=u*m+v*_,m===1-a){const C=1/Math.sqrt(c*c+l*l+h*h+u*u);c*=C,l*=C,h*=C,u*=C}}t[e]=c,t[e+1]=l,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,i,n,r,o){const a=i[n],c=i[n+1],l=i[n+2],h=i[n+3],u=r[o],d=r[o+1],f=r[o+2],g=r[o+3];return t[e]=a*g+h*u+c*f-l*d,t[e+1]=c*g+h*d+l*u-a*f,t[e+2]=l*g+h*f+a*d-c*u,t[e+3]=h*g-a*u-c*d-l*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,n){return this._x=t,this._y=e,this._z=i,this._w=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const i=t._x,n=t._y,r=t._z,o=t._order,a=Math.cos,c=Math.sin,l=a(i/2),h=a(n/2),u=a(r/2),d=c(i/2),f=c(n/2),g=c(r/2);switch(o){case"XYZ":this._x=d*h*u+l*f*g,this._y=l*f*u-d*h*g,this._z=l*h*g+d*f*u,this._w=l*h*u-d*f*g;break;case"YXZ":this._x=d*h*u+l*f*g,this._y=l*f*u-d*h*g,this._z=l*h*g-d*f*u,this._w=l*h*u+d*f*g;break;case"ZXY":this._x=d*h*u-l*f*g,this._y=l*f*u+d*h*g,this._z=l*h*g+d*f*u,this._w=l*h*u-d*f*g;break;case"ZYX":this._x=d*h*u-l*f*g,this._y=l*f*u+d*h*g,this._z=l*h*g-d*f*u,this._w=l*h*u+d*f*g;break;case"YZX":this._x=d*h*u+l*f*g,this._y=l*f*u+d*h*g,this._z=l*h*g-d*f*u,this._w=l*h*u-d*f*g;break;case"XZY":this._x=d*h*u-l*f*g,this._y=l*f*u-d*h*g,this._z=l*h*g+d*f*u,this._w=l*h*u+d*f*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const i=e/2,n=Math.sin(i);return this._x=t.x*n,this._y=t.y*n,this._z=t.z*n,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,i=e[0],n=e[4],r=e[8],o=e[1],a=e[5],c=e[9],l=e[2],h=e[6],u=e[10],d=i+a+u;if(d>0){const f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-c)*f,this._y=(r-l)*f,this._z=(o-n)*f}else if(i>a&&i>u){const f=2*Math.sqrt(1+i-a-u);this._w=(h-c)/f,this._x=.25*f,this._y=(n+o)/f,this._z=(r+l)/f}else if(a>u){const f=2*Math.sqrt(1+a-i-u);this._w=(r-l)/f,this._x=(n+o)/f,this._y=.25*f,this._z=(c+h)/f}else{const f=2*Math.sqrt(1+u-i-a);this._w=(o-n)/f,this._x=(r+l)/f,this._y=(c+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<Number.EPSILON?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Bt(this.dot(t),-1,1)))}rotateTowards(t,e){const i=this.angleTo(t);if(i===0)return this;const n=Math.min(1,e/i);return this.slerp(t,n),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const i=t._x,n=t._y,r=t._z,o=t._w,a=e._x,c=e._y,l=e._z,h=e._w;return this._x=i*h+o*a+n*l-r*c,this._y=n*h+o*c+r*a-i*l,this._z=r*h+o*l+i*c-n*a,this._w=o*h-i*a-n*c-r*l,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const i=this._x,n=this._y,r=this._z,o=this._w;let a=o*t._w+i*t._x+n*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=i,this._y=n,this._z=r,this;const c=1-a*a;if(c<=Number.EPSILON){const f=1-e;return this._w=f*o+e*this._w,this._x=f*i+e*this._x,this._y=f*n+e*this._y,this._z=f*r+e*this._z,this.normalize(),this}const l=Math.sqrt(c),h=Math.atan2(l,a),u=Math.sin((1-e)*h)/l,d=Math.sin(e*h)/l;return this._w=o*u+this._w*d,this._x=i*u+this._x*d,this._y=n*u+this._y*d,this._z=r*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),n=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(n*Math.sin(t),n*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class A{constructor(t=0,e=0,i=0){A.prototype.isVector3=!0,this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Va.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Va.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,i=this.y,n=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*n,this.y=r[1]*e+r[4]*i+r[7]*n,this.z=r[2]*e+r[5]*i+r[8]*n,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,i=this.y,n=this.z,r=t.elements,o=1/(r[3]*e+r[7]*i+r[11]*n+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*n+r[12])*o,this.y=(r[1]*e+r[5]*i+r[9]*n+r[13])*o,this.z=(r[2]*e+r[6]*i+r[10]*n+r[14])*o,this}applyQuaternion(t){const e=this.x,i=this.y,n=this.z,r=t.x,o=t.y,a=t.z,c=t.w,l=2*(o*n-a*i),h=2*(a*e-r*n),u=2*(r*i-o*e);return this.x=e+c*l+o*u-a*h,this.y=i+c*h+a*l-r*u,this.z=n+c*u+r*h-o*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,i=this.y,n=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*n,this.y=r[1]*e+r[5]*i+r[9]*n,this.z=r[2]*e+r[6]*i+r[10]*n,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Bt(this.x,t.x,e.x),this.y=Bt(this.y,t.y,e.y),this.z=Bt(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Bt(this.x,t,e),this.y=Bt(this.y,t,e),this.z=Bt(this.z,t,e),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Bt(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const i=t.x,n=t.y,r=t.z,o=e.x,a=e.y,c=e.z;return this.x=n*c-r*a,this.y=r*o-i*c,this.z=i*a-n*o,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return Pr.copy(this).projectOnVector(t),this.sub(Pr)}reflect(t){return this.sub(Pr.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const i=this.dot(t)/e;return Math.acos(Bt(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,i=this.y-t.y,n=this.z-t.z;return e*e+i*i+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){const n=Math.sin(e)*t;return this.x=n*Math.sin(i),this.y=Math.cos(e)*t,this.z=n*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),n=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=n,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Pr=new A,Va=new Rs;class fn{constructor(t=new A(1/0,1/0,1/0),e=new A(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(ai.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(ai.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const i=ai.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const i=t.geometry;if(i!==void 0){const r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,ai):ai.fromBufferAttribute(r,o),ai.applyMatrix4(t.matrixWorld),this.expandByPoint(ai);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Ds.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Ds.copy(i.boundingBox)),Ds.applyMatrix4(t.matrixWorld),this.union(Ds)}const n=t.children;for(let r=0,o=n.length;r<o;r++)this.expandByObject(n[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,ai),ai.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(os),Us.subVectors(this.max,os),_n.subVectors(t.a,os),xn.subVectors(t.b,os),yn.subVectors(t.c,os),Ni.subVectors(xn,_n),Oi.subVectors(yn,xn),Ki.subVectors(_n,yn);let e=[0,-Ni.z,Ni.y,0,-Oi.z,Oi.y,0,-Ki.z,Ki.y,Ni.z,0,-Ni.x,Oi.z,0,-Oi.x,Ki.z,0,-Ki.x,-Ni.y,Ni.x,0,-Oi.y,Oi.x,0,-Ki.y,Ki.x,0];return!Lr(e,_n,xn,yn,Us)||(e=[1,0,0,0,1,0,0,0,1],!Lr(e,_n,xn,yn,Us))?!1:(Ns.crossVectors(Ni,Oi),e=[Ns.x,Ns.y,Ns.z],Lr(e,_n,xn,yn,Us))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,ai).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(ai).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(xi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),xi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),xi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),xi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),xi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),xi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),xi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),xi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(xi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}}const xi=[new A,new A,new A,new A,new A,new A,new A,new A],ai=new A,Ds=new fn,_n=new A,xn=new A,yn=new A,Ni=new A,Oi=new A,Ki=new A,os=new A,Us=new A,Ns=new A,Zi=new A;function Lr(s,t,e,i,n){for(let r=0,o=s.length-3;r<=o;r+=3){Zi.fromArray(s,r);const a=n.x*Math.abs(Zi.x)+n.y*Math.abs(Zi.y)+n.z*Math.abs(Zi.z),c=t.dot(Zi),l=e.dot(Zi),h=i.dot(Zi);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>a)return!1}return!0}const vu=new fn,as=new A,Ir=new A;class es{constructor(t=new A,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const i=this.center;e!==void 0?i.copy(e):vu.setFromPoints(t).getCenter(i);let n=0;for(let r=0,o=t.length;r<o;r++)n=Math.max(n,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(n),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;as.subVectors(t,this.center);const e=as.lengthSq();if(e>this.radius*this.radius){const i=Math.sqrt(e),n=(i-this.radius)*.5;this.center.addScaledVector(as,n/i),this.radius+=n}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Ir.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(as.copy(t.center).add(Ir)),this.expandByPoint(as.copy(t.center).sub(Ir))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}}const yi=new A,Dr=new A,Os=new A,Fi=new A,Ur=new A,Fs=new A,Nr=new A;class wc{constructor(t=new A,e=new A(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,yi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=yi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(yi.copy(this.origin).addScaledVector(this.direction,e),yi.distanceToSquared(t))}distanceSqToSegment(t,e,i,n){Dr.copy(t).add(e).multiplyScalar(.5),Os.copy(e).sub(t).normalize(),Fi.copy(this.origin).sub(Dr);const r=t.distanceTo(e)*.5,o=-this.direction.dot(Os),a=Fi.dot(this.direction),c=-Fi.dot(Os),l=Fi.lengthSq(),h=Math.abs(1-o*o);let u,d,f,g;if(h>0)if(u=o*c-a,d=o*a-c,g=r*h,u>=0)if(d>=-g)if(d<=g){const v=1/h;u*=v,d*=v,f=u*(u+o*d+2*a)+d*(o*u+d+2*c)+l}else d=r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*c)+l;else d=-r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*c)+l;else d<=-g?(u=Math.max(0,-(-o*r+a)),d=u>0?-r:Math.min(Math.max(-r,-c),r),f=-u*u+d*(d+2*c)+l):d<=g?(u=0,d=Math.min(Math.max(-r,-c),r),f=d*(d+2*c)+l):(u=Math.max(0,-(o*r+a)),d=u>0?r:Math.min(Math.max(-r,-c),r),f=-u*u+d*(d+2*c)+l);else d=o>0?-r:r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*c)+l;return i&&i.copy(this.origin).addScaledVector(this.direction,u),n&&n.copy(Dr).addScaledVector(Os,d),f}intersectSphere(t,e){yi.subVectors(t.center,this.origin);const i=yi.dot(this.direction),n=yi.dot(yi)-i*i,r=t.radius*t.radius;if(n>r)return null;const o=Math.sqrt(r-n),a=i-o,c=i+o;return c<0?null:a<0?this.at(c,e):this.at(a,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){const i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,n,r,o,a,c;const l=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return l>=0?(i=(t.min.x-d.x)*l,n=(t.max.x-d.x)*l):(i=(t.max.x-d.x)*l,n=(t.min.x-d.x)*l),h>=0?(r=(t.min.y-d.y)*h,o=(t.max.y-d.y)*h):(r=(t.max.y-d.y)*h,o=(t.min.y-d.y)*h),i>o||r>n||((r>i||isNaN(i))&&(i=r),(o<n||isNaN(n))&&(n=o),u>=0?(a=(t.min.z-d.z)*u,c=(t.max.z-d.z)*u):(a=(t.max.z-d.z)*u,c=(t.min.z-d.z)*u),i>c||a>n)||((a>i||i!==i)&&(i=a),(c<n||n!==n)&&(n=c),n<0)?null:this.at(i>=0?i:n,e)}intersectsBox(t){return this.intersectBox(t,yi)!==null}intersectTriangle(t,e,i,n,r){Ur.subVectors(e,t),Fs.subVectors(i,t),Nr.crossVectors(Ur,Fs);let o=this.direction.dot(Nr),a;if(o>0){if(n)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Fi.subVectors(this.origin,t);const c=a*this.direction.dot(Fs.crossVectors(Fi,Fs));if(c<0)return null;const l=a*this.direction.dot(Ur.cross(Fi));if(l<0||c+l>o)return null;const h=-a*Fi.dot(Nr);return h<0?null:this.at(h/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class oe{constructor(t,e,i,n,r,o,a,c,l,h,u,d,f,g,v,m){oe.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,n,r,o,a,c,l,h,u,d,f,g,v,m)}set(t,e,i,n,r,o,a,c,l,h,u,d,f,g,v,m){const p=this.elements;return p[0]=t,p[4]=e,p[8]=i,p[12]=n,p[1]=r,p[5]=o,p[9]=a,p[13]=c,p[2]=l,p[6]=h,p[10]=u,p[14]=d,p[3]=f,p[7]=g,p[11]=v,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new oe().fromArray(this.elements)}copy(t){const e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){const e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,i=t.elements,n=1/Mn.setFromMatrixColumn(t,0).length(),r=1/Mn.setFromMatrixColumn(t,1).length(),o=1/Mn.setFromMatrixColumn(t,2).length();return e[0]=i[0]*n,e[1]=i[1]*n,e[2]=i[2]*n,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*o,e[9]=i[9]*o,e[10]=i[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,i=t.x,n=t.y,r=t.z,o=Math.cos(i),a=Math.sin(i),c=Math.cos(n),l=Math.sin(n),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){const d=o*h,f=o*u,g=a*h,v=a*u;e[0]=c*h,e[4]=-c*u,e[8]=l,e[1]=f+g*l,e[5]=d-v*l,e[9]=-a*c,e[2]=v-d*l,e[6]=g+f*l,e[10]=o*c}else if(t.order==="YXZ"){const d=c*h,f=c*u,g=l*h,v=l*u;e[0]=d+v*a,e[4]=g*a-f,e[8]=o*l,e[1]=o*u,e[5]=o*h,e[9]=-a,e[2]=f*a-g,e[6]=v+d*a,e[10]=o*c}else if(t.order==="ZXY"){const d=c*h,f=c*u,g=l*h,v=l*u;e[0]=d-v*a,e[4]=-o*u,e[8]=g+f*a,e[1]=f+g*a,e[5]=o*h,e[9]=v-d*a,e[2]=-o*l,e[6]=a,e[10]=o*c}else if(t.order==="ZYX"){const d=o*h,f=o*u,g=a*h,v=a*u;e[0]=c*h,e[4]=g*l-f,e[8]=d*l+v,e[1]=c*u,e[5]=v*l+d,e[9]=f*l-g,e[2]=-l,e[6]=a*c,e[10]=o*c}else if(t.order==="YZX"){const d=o*c,f=o*l,g=a*c,v=a*l;e[0]=c*h,e[4]=v-d*u,e[8]=g*u+f,e[1]=u,e[5]=o*h,e[9]=-a*h,e[2]=-l*h,e[6]=f*u+g,e[10]=d-v*u}else if(t.order==="XZY"){const d=o*c,f=o*l,g=a*c,v=a*l;e[0]=c*h,e[4]=-u,e[8]=l*h,e[1]=d*u+v,e[5]=o*h,e[9]=f*u-g,e[2]=g*u-f,e[6]=a*h,e[10]=v*u+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(_u,t,xu)}lookAt(t,e,i){const n=this.elements;return qe.subVectors(t,e),qe.lengthSq()===0&&(qe.z=1),qe.normalize(),zi.crossVectors(i,qe),zi.lengthSq()===0&&(Math.abs(i.z)===1?qe.x+=1e-4:qe.z+=1e-4,qe.normalize(),zi.crossVectors(i,qe)),zi.normalize(),zs.crossVectors(qe,zi),n[0]=zi.x,n[4]=zs.x,n[8]=qe.x,n[1]=zi.y,n[5]=zs.y,n[9]=qe.y,n[2]=zi.z,n[6]=zs.z,n[10]=qe.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const i=t.elements,n=e.elements,r=this.elements,o=i[0],a=i[4],c=i[8],l=i[12],h=i[1],u=i[5],d=i[9],f=i[13],g=i[2],v=i[6],m=i[10],p=i[14],y=i[3],M=i[7],_=i[11],C=i[15],b=n[0],T=n[4],P=n[8],w=n[12],x=n[1],L=n[5],O=n[9],z=n[13],H=n[2],X=n[6],W=n[10],J=n[14],G=n[3],ot=n[7],pt=n[11],St=n[15];return r[0]=o*b+a*x+c*H+l*G,r[4]=o*T+a*L+c*X+l*ot,r[8]=o*P+a*O+c*W+l*pt,r[12]=o*w+a*z+c*J+l*St,r[1]=h*b+u*x+d*H+f*G,r[5]=h*T+u*L+d*X+f*ot,r[9]=h*P+u*O+d*W+f*pt,r[13]=h*w+u*z+d*J+f*St,r[2]=g*b+v*x+m*H+p*G,r[6]=g*T+v*L+m*X+p*ot,r[10]=g*P+v*O+m*W+p*pt,r[14]=g*w+v*z+m*J+p*St,r[3]=y*b+M*x+_*H+C*G,r[7]=y*T+M*L+_*X+C*ot,r[11]=y*P+M*O+_*W+C*pt,r[15]=y*w+M*z+_*J+C*St,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],i=t[4],n=t[8],r=t[12],o=t[1],a=t[5],c=t[9],l=t[13],h=t[2],u=t[6],d=t[10],f=t[14],g=t[3],v=t[7],m=t[11],p=t[15];return g*(+r*c*u-n*l*u-r*a*d+i*l*d+n*a*f-i*c*f)+v*(+e*c*f-e*l*d+r*o*d-n*o*f+n*l*h-r*c*h)+m*(+e*l*u-e*a*f-r*o*u+i*o*f+r*a*h-i*l*h)+p*(-n*a*h-e*c*u+e*a*d+n*o*u-i*o*d+i*c*h)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){const n=this.elements;return t.isVector3?(n[12]=t.x,n[13]=t.y,n[14]=t.z):(n[12]=t,n[13]=e,n[14]=i),this}invert(){const t=this.elements,e=t[0],i=t[1],n=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],u=t[9],d=t[10],f=t[11],g=t[12],v=t[13],m=t[14],p=t[15],y=u*m*l-v*d*l+v*c*f-a*m*f-u*c*p+a*d*p,M=g*d*l-h*m*l-g*c*f+o*m*f+h*c*p-o*d*p,_=h*v*l-g*u*l+g*a*f-o*v*f-h*a*p+o*u*p,C=g*u*c-h*v*c-g*a*d+o*v*d+h*a*m-o*u*m,b=e*y+i*M+n*_+r*C;if(b===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const T=1/b;return t[0]=y*T,t[1]=(v*d*r-u*m*r-v*n*f+i*m*f+u*n*p-i*d*p)*T,t[2]=(a*m*r-v*c*r+v*n*l-i*m*l-a*n*p+i*c*p)*T,t[3]=(u*c*r-a*d*r-u*n*l+i*d*l+a*n*f-i*c*f)*T,t[4]=M*T,t[5]=(h*m*r-g*d*r+g*n*f-e*m*f-h*n*p+e*d*p)*T,t[6]=(g*c*r-o*m*r-g*n*l+e*m*l+o*n*p-e*c*p)*T,t[7]=(o*d*r-h*c*r+h*n*l-e*d*l-o*n*f+e*c*f)*T,t[8]=_*T,t[9]=(g*u*r-h*v*r-g*i*f+e*v*f+h*i*p-e*u*p)*T,t[10]=(o*v*r-g*a*r+g*i*l-e*v*l-o*i*p+e*a*p)*T,t[11]=(h*a*r-o*u*r-h*i*l+e*u*l+o*i*f-e*a*f)*T,t[12]=C*T,t[13]=(h*v*n-g*u*n+g*i*d-e*v*d-h*i*m+e*u*m)*T,t[14]=(g*a*n-o*v*n-g*i*c+e*v*c+o*i*m-e*a*m)*T,t[15]=(o*u*n-h*a*n+h*i*c-e*u*c-o*i*d+e*a*d)*T,this}scale(t){const e=this.elements,i=t.x,n=t.y,r=t.z;return e[0]*=i,e[4]*=n,e[8]*=r,e[1]*=i,e[5]*=n,e[9]*=r,e[2]*=i,e[6]*=n,e[10]*=r,e[3]*=i,e[7]*=n,e[11]*=r,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],n=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,n))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const i=Math.cos(e),n=Math.sin(e),r=1-i,o=t.x,a=t.y,c=t.z,l=r*o,h=r*a;return this.set(l*o+i,l*a-n*c,l*c+n*a,0,l*a+n*c,h*a+i,h*c-n*o,0,l*c-n*a,h*c+n*o,r*c*c+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,n,r,o){return this.set(1,i,r,0,t,1,o,0,e,n,1,0,0,0,0,1),this}compose(t,e,i){const n=this.elements,r=e._x,o=e._y,a=e._z,c=e._w,l=r+r,h=o+o,u=a+a,d=r*l,f=r*h,g=r*u,v=o*h,m=o*u,p=a*u,y=c*l,M=c*h,_=c*u,C=i.x,b=i.y,T=i.z;return n[0]=(1-(v+p))*C,n[1]=(f+_)*C,n[2]=(g-M)*C,n[3]=0,n[4]=(f-_)*b,n[5]=(1-(d+p))*b,n[6]=(m+y)*b,n[7]=0,n[8]=(g+M)*T,n[9]=(m-y)*T,n[10]=(1-(d+v))*T,n[11]=0,n[12]=t.x,n[13]=t.y,n[14]=t.z,n[15]=1,this}decompose(t,e,i){const n=this.elements;let r=Mn.set(n[0],n[1],n[2]).length();const o=Mn.set(n[4],n[5],n[6]).length(),a=Mn.set(n[8],n[9],n[10]).length();this.determinant()<0&&(r=-r),t.x=n[12],t.y=n[13],t.z=n[14],li.copy(this);const l=1/r,h=1/o,u=1/a;return li.elements[0]*=l,li.elements[1]*=l,li.elements[2]*=l,li.elements[4]*=h,li.elements[5]*=h,li.elements[6]*=h,li.elements[8]*=u,li.elements[9]*=u,li.elements[10]*=u,e.setFromRotationMatrix(li),i.x=r,i.y=o,i.z=a,this}makePerspective(t,e,i,n,r,o,a=Ai){const c=this.elements,l=2*r/(e-t),h=2*r/(i-n),u=(e+t)/(e-t),d=(i+n)/(i-n);let f,g;if(a===Ai)f=-(o+r)/(o-r),g=-2*o*r/(o-r);else if(a===gr)f=-o/(o-r),g=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=l,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=h,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=f,c[14]=g,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,i,n,r,o,a=Ai){const c=this.elements,l=1/(e-t),h=1/(i-n),u=1/(o-r),d=(e+t)*l,f=(i+n)*h;let g,v;if(a===Ai)g=(o+r)*u,v=-2*u;else if(a===gr)g=r*u,v=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=2*l,c[4]=0,c[8]=0,c[12]=-d,c[1]=0,c[5]=2*h,c[9]=0,c[13]=-f,c[2]=0,c[6]=0,c[10]=v,c[14]=-g,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){const e=this.elements,i=t.elements;for(let n=0;n<16;n++)if(e[n]!==i[n])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){const i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}}const Mn=new A,li=new oe,_u=new A(0,0,0),xu=new A(1,1,1),zi=new A,zs=new A,qe=new A,Wa=new oe,Xa=new Rs;class gi{constructor(t=0,e=0,i=0,n=gi.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=n}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,n=this._order){return this._x=t,this._y=e,this._z=i,this._order=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){const n=t.elements,r=n[0],o=n[4],a=n[8],c=n[1],l=n[5],h=n[9],u=n[2],d=n[6],f=n[10];switch(e){case"XYZ":this._y=Math.asin(Bt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,l),this._z=0);break;case"YXZ":this._x=Math.asin(-Bt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(Bt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-Bt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(Bt(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-Bt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return Wa.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Wa,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Xa.setFromEuler(this),this.setFromQuaternion(Xa,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}gi.DEFAULT_ORDER="XYZ";class Ec{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let yu=0;const qa=new A,Sn=new Rs,Mi=new oe,Bs=new A,ls=new A,Mu=new A,Su=new Rs,Ya=new A(1,0,0),$a=new A(0,1,0),Ka=new A(0,0,1),Za={type:"added"},wu={type:"removed"},wn={type:"childadded",child:null},Or={type:"childremoved",child:null};class fe extends ts{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:yu++}),this.uuid=Pi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=fe.DEFAULT_UP.clone();const t=new A,e=new gi,i=new Rs,n=new A(1,1,1);function r(){i.setFromEuler(e,!1)}function o(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:n},modelViewMatrix:{value:new oe},normalMatrix:{value:new Ot}}),this.matrix=new oe,this.matrixWorld=new oe,this.matrixAutoUpdate=fe.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=fe.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Ec,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Sn.setFromAxisAngle(t,e),this.quaternion.multiply(Sn),this}rotateOnWorldAxis(t,e){return Sn.setFromAxisAngle(t,e),this.quaternion.premultiply(Sn),this}rotateX(t){return this.rotateOnAxis(Ya,t)}rotateY(t){return this.rotateOnAxis($a,t)}rotateZ(t){return this.rotateOnAxis(Ka,t)}translateOnAxis(t,e){return qa.copy(t).applyQuaternion(this.quaternion),this.position.add(qa.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Ya,t)}translateY(t){return this.translateOnAxis($a,t)}translateZ(t){return this.translateOnAxis(Ka,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Mi.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?Bs.copy(t):Bs.set(t,e,i);const n=this.parent;this.updateWorldMatrix(!0,!1),ls.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Mi.lookAt(ls,Bs,this.up):Mi.lookAt(Bs,ls,this.up),this.quaternion.setFromRotationMatrix(Mi),n&&(Mi.extractRotation(n.matrixWorld),Sn.setFromRotationMatrix(Mi),this.quaternion.premultiply(Sn.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Za),wn.child=t,this.dispatchEvent(wn),wn.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(wu),Or.child=t,this.dispatchEvent(Or),Or.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Mi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Mi.multiply(t.parent.matrixWorld)),t.applyMatrix4(Mi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Za),wn.child=t,this.dispatchEvent(wn),wn.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,n=this.children.length;i<n;i++){const o=this.children[i].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);const n=this.children;for(let r=0,o=n.length;r<o;r++)n[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ls,t,Mu),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ls,Su,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let i=0,n=e.length;i<n;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let i=0,n=e.length;i<n;i++)e[i].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let i=0,n=e.length;i<n;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e){const i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const n=this.children;for(let r=0,o=n.length;r<o;r++)n[r].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const n={};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.castShadow===!0&&(n.castShadow=!0),this.receiveShadow===!0&&(n.receiveShadow=!0),this.visible===!1&&(n.visible=!1),this.frustumCulled===!1&&(n.frustumCulled=!1),this.renderOrder!==0&&(n.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(n.userData=this.userData),n.layers=this.layers.mask,n.matrix=this.matrix.toArray(),n.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(n.matrixAutoUpdate=!1),this.isInstancedMesh&&(n.type="InstancedMesh",n.count=this.count,n.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(n.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(n.type="BatchedMesh",n.perObjectFrustumCulled=this.perObjectFrustumCulled,n.sortObjects=this.sortObjects,n.drawRanges=this._drawRanges,n.reservedRanges=this._reservedRanges,n.visibility=this._visibility,n.active=this._active,n.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),n.maxInstanceCount=this._maxInstanceCount,n.maxVertexCount=this._maxVertexCount,n.maxIndexCount=this._maxIndexCount,n.geometryInitialized=this._geometryInitialized,n.geometryCount=this._geometryCount,n.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(n.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(n.boundingSphere={center:n.boundingSphere.center.toArray(),radius:n.boundingSphere.radius}),this.boundingBox!==null&&(n.boundingBox={min:n.boundingBox.min.toArray(),max:n.boundingBox.max.toArray()}));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?n.background=this.background.toJSON():this.background.isTexture&&(n.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(n.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){n.geometry=r(t.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const c=a.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){const u=c[l];r(t.shapes,u)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(n.bindMode=this.bindMode,n.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),n.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(t.materials,this.material[c]));n.material=a}else n.material=r(t.materials,this.material);if(this.children.length>0){n.children=[];for(let a=0;a<this.children.length;a++)n.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){n.animations=[];for(let a=0;a<this.animations.length;a++){const c=this.animations[a];n.animations.push(r(t.animations,c))}}if(e){const a=o(t.geometries),c=o(t.materials),l=o(t.textures),h=o(t.images),u=o(t.shapes),d=o(t.skeletons),f=o(t.animations),g=o(t.nodes);a.length>0&&(i.geometries=a),c.length>0&&(i.materials=c),l.length>0&&(i.textures=l),h.length>0&&(i.images=h),u.length>0&&(i.shapes=u),d.length>0&&(i.skeletons=d),f.length>0&&(i.animations=f),g.length>0&&(i.nodes=g)}return i.object=n,i;function o(a){const c=[];for(const l in a){const h=a[l];delete h.metadata,c.push(h)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){const n=t.children[i];this.add(n.clone())}return this}}fe.DEFAULT_UP=new A(0,1,0);fe.DEFAULT_MATRIX_AUTO_UPDATE=!0;fe.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const ci=new A,Si=new A,Fr=new A,wi=new A,En=new A,bn=new A,Ja=new A,zr=new A,Br=new A,kr=new A,Hr=new ae,Gr=new ae,Vr=new ae;class ii{constructor(t=new A,e=new A,i=new A){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,n){n.subVectors(i,e),ci.subVectors(t,e),n.cross(ci);const r=n.lengthSq();return r>0?n.multiplyScalar(1/Math.sqrt(r)):n.set(0,0,0)}static getBarycoord(t,e,i,n,r){ci.subVectors(n,e),Si.subVectors(i,e),Fr.subVectors(t,e);const o=ci.dot(ci),a=ci.dot(Si),c=ci.dot(Fr),l=Si.dot(Si),h=Si.dot(Fr),u=o*l-a*a;if(u===0)return r.set(0,0,0),null;const d=1/u,f=(l*c-a*h)*d,g=(o*h-a*c)*d;return r.set(1-f-g,g,f)}static containsPoint(t,e,i,n){return this.getBarycoord(t,e,i,n,wi)===null?!1:wi.x>=0&&wi.y>=0&&wi.x+wi.y<=1}static getInterpolation(t,e,i,n,r,o,a,c){return this.getBarycoord(t,e,i,n,wi)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,wi.x),c.addScaledVector(o,wi.y),c.addScaledVector(a,wi.z),c)}static getInterpolatedAttribute(t,e,i,n,r,o){return Hr.setScalar(0),Gr.setScalar(0),Vr.setScalar(0),Hr.fromBufferAttribute(t,e),Gr.fromBufferAttribute(t,i),Vr.fromBufferAttribute(t,n),o.setScalar(0),o.addScaledVector(Hr,r.x),o.addScaledVector(Gr,r.y),o.addScaledVector(Vr,r.z),o}static isFrontFacing(t,e,i,n){return ci.subVectors(i,e),Si.subVectors(t,e),ci.cross(Si).dot(n)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,n){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[n]),this}setFromAttributeAndIndices(t,e,i,n){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,n),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return ci.subVectors(this.c,this.b),Si.subVectors(this.a,this.b),ci.cross(Si).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return ii.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return ii.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,n,r){return ii.getInterpolation(t,this.a,this.b,this.c,e,i,n,r)}containsPoint(t){return ii.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return ii.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const i=this.a,n=this.b,r=this.c;let o,a;En.subVectors(n,i),bn.subVectors(r,i),zr.subVectors(t,i);const c=En.dot(zr),l=bn.dot(zr);if(c<=0&&l<=0)return e.copy(i);Br.subVectors(t,n);const h=En.dot(Br),u=bn.dot(Br);if(h>=0&&u<=h)return e.copy(n);const d=c*u-h*l;if(d<=0&&c>=0&&h<=0)return o=c/(c-h),e.copy(i).addScaledVector(En,o);kr.subVectors(t,r);const f=En.dot(kr),g=bn.dot(kr);if(g>=0&&f<=g)return e.copy(r);const v=f*l-c*g;if(v<=0&&l>=0&&g<=0)return a=l/(l-g),e.copy(i).addScaledVector(bn,a);const m=h*g-f*u;if(m<=0&&u-h>=0&&f-g>=0)return Ja.subVectors(r,n),a=(u-h)/(u-h+(f-g)),e.copy(n).addScaledVector(Ja,a);const p=1/(m+v+d);return o=v*p,a=d*p,e.copy(i).addScaledVector(En,o).addScaledVector(bn,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const bc={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Bi={h:0,s:0,l:0},ks={h:0,s:0,l:0};function Wr(s,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?s+(t-s)*6*e:e<1/2?t:e<2/3?s+(t-s)*6*(2/3-e):s}class Z{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){const n=t;n&&n.isColor?this.copy(n):typeof n=="number"?this.setHex(n):typeof n=="string"&&this.setStyle(n)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=xe){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Jt.toWorkingColorSpace(this,e),this}setRGB(t,e,i,n=Jt.workingColorSpace){return this.r=t,this.g=e,this.b=i,Jt.toWorkingColorSpace(this,n),this}setHSL(t,e,i,n=Jt.workingColorSpace){if(t=pa(t,1),e=Bt(e,0,1),i=Bt(i,0,1),e===0)this.r=this.g=this.b=i;else{const r=i<=.5?i*(1+e):i+e-i*e,o=2*i-r;this.r=Wr(o,r,t+1/3),this.g=Wr(o,r,t),this.b=Wr(o,r,t-1/3)}return Jt.toWorkingColorSpace(this,n),this}setStyle(t,e=xe){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let n;if(n=/^(\w+)\(([^\)]*)\)/.exec(t)){let r;const o=n[1],a=n[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(n=/^\#([A-Fa-f\d]+)$/.exec(t)){const r=n[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=xe){const i=bc[t.toLowerCase()];return i!==void 0?this.setHex(i,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Li(t.r),this.g=Li(t.g),this.b=Li(t.b),this}copyLinearToSRGB(t){return this.r=Hn(t.r),this.g=Hn(t.g),this.b=Hn(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=xe){return Jt.fromWorkingColorSpace(Ne.copy(this),t),Math.round(Bt(Ne.r*255,0,255))*65536+Math.round(Bt(Ne.g*255,0,255))*256+Math.round(Bt(Ne.b*255,0,255))}getHexString(t=xe){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Jt.workingColorSpace){Jt.fromWorkingColorSpace(Ne.copy(this),e);const i=Ne.r,n=Ne.g,r=Ne.b,o=Math.max(i,n,r),a=Math.min(i,n,r);let c,l;const h=(a+o)/2;if(a===o)c=0,l=0;else{const u=o-a;switch(l=h<=.5?u/(o+a):u/(2-o-a),o){case i:c=(n-r)/u+(n<r?6:0);break;case n:c=(r-i)/u+2;break;case r:c=(i-n)/u+4;break}c/=6}return t.h=c,t.s=l,t.l=h,t}getRGB(t,e=Jt.workingColorSpace){return Jt.fromWorkingColorSpace(Ne.copy(this),e),t.r=Ne.r,t.g=Ne.g,t.b=Ne.b,t}getStyle(t=xe){Jt.fromWorkingColorSpace(Ne.copy(this),t);const e=Ne.r,i=Ne.g,n=Ne.b;return t!==xe?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${n.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(n*255)})`}offsetHSL(t,e,i){return this.getHSL(Bi),this.setHSL(Bi.h+t,Bi.s+e,Bi.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(Bi),t.getHSL(ks);const i=_s(Bi.h,ks.h,e),n=_s(Bi.s,ks.s,e),r=_s(Bi.l,ks.l,e);return this.setHSL(i,n,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,i=this.g,n=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*n,this.g=r[1]*e+r[4]*i+r[7]*n,this.b=r[2]*e+r[5]*i+r[8]*n,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Ne=new Z;Z.NAMES=bc;let Eu=0;class pn extends ts{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Eu++}),this.uuid=Pi(),this.name="",this.type="Material",this.blending=Bn,this.side=Di,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=go,this.blendDst=vo,this.blendEquation=rn,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Z(0,0,0),this.blendAlpha=0,this.depthFunc=Vn,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Fa,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=gn,this.stencilZFail=gn,this.stencilZPass=gn,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const i=t[e];if(i===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const n=this[e];if(n===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}n&&n.isColor?n.set(i):n&&n.isVector3&&i&&i.isVector3?n.copy(i):this[e]=i}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==Bn&&(i.blending=this.blending),this.side!==Di&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==go&&(i.blendSrc=this.blendSrc),this.blendDst!==vo&&(i.blendDst=this.blendDst),this.blendEquation!==rn&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==Vn&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Fa&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==gn&&(i.stencilFail=this.stencilFail),this.stencilZFail!==gn&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==gn&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function n(r){const o=[];for(const a in r){const c=r[a];delete c.metadata,o.push(c)}return o}if(e){const r=n(t.textures),o=n(t.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let i=null;if(e!==null){const n=e.length;i=new Array(n);for(let r=0;r!==n;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class Ut extends pn{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Z(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new gi,this.combine=ic,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const we=new A,Hs=new it;class ye{constructor(t,e,i=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=ta,this.updateRanges=[],this.gpuType=pi,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let n=0,r=this.itemSize;n<r;n++)this.array[t+n]=e.array[i+n];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)Hs.fromBufferAttribute(this,e),Hs.applyMatrix3(t),this.setXY(e,Hs.x,Hs.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)we.fromBufferAttribute(this,e),we.applyMatrix3(t),this.setXYZ(e,we.x,we.y,we.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)we.fromBufferAttribute(this,e),we.applyMatrix4(t),this.setXYZ(e,we.x,we.y,we.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)we.fromBufferAttribute(this,e),we.applyNormalMatrix(t),this.setXYZ(e,we.x,we.y,we.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)we.fromBufferAttribute(this,e),we.transformDirection(t),this.setXYZ(e,we.x,we.y,we.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=hi(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=re(i,this.array)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=hi(e,this.array)),e}setX(t,e){return this.normalized&&(e=re(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=hi(e,this.array)),e}setY(t,e){return this.normalized&&(e=re(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=hi(e,this.array)),e}setZ(t,e){return this.normalized&&(e=re(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=hi(e,this.array)),e}setW(t,e){return this.normalized&&(e=re(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=re(e,this.array),i=re(i,this.array)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,n){return t*=this.itemSize,this.normalized&&(e=re(e,this.array),i=re(i,this.array),n=re(n,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=n,this}setXYZW(t,e,i,n,r){return t*=this.itemSize,this.normalized&&(e=re(e,this.array),i=re(i,this.array),n=re(n,this.array),r=re(r,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=n,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==ta&&(t.usage=this.usage),t}}class Tc extends ye{constructor(t,e,i){super(new Uint16Array(t),e,i)}}class Ac extends ye{constructor(t,e,i){super(new Uint32Array(t),e,i)}}class ie extends ye{constructor(t,e,i){super(new Float32Array(t),e,i)}}let bu=0;const Qe=new oe,Xr=new fe,Tn=new A,Ye=new fn,cs=new fn,Pe=new A;class Ce extends ts{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:bu++}),this.uuid=Pi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(yc(t)?Ac:Tc)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const r=new Ot().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}const n=this.attributes.tangent;return n!==void 0&&(n.transformDirection(t),n.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Qe.makeRotationFromQuaternion(t),this.applyMatrix4(Qe),this}rotateX(t){return Qe.makeRotationX(t),this.applyMatrix4(Qe),this}rotateY(t){return Qe.makeRotationY(t),this.applyMatrix4(Qe),this}rotateZ(t){return Qe.makeRotationZ(t),this.applyMatrix4(Qe),this}translate(t,e,i){return Qe.makeTranslation(t,e,i),this.applyMatrix4(Qe),this}scale(t,e,i){return Qe.makeScale(t,e,i),this.applyMatrix4(Qe),this}lookAt(t){return Xr.lookAt(t),Xr.updateMatrix(),this.applyMatrix4(Xr.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Tn).negate(),this.translate(Tn.x,Tn.y,Tn.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const i=[];for(let n=0,r=t.length;n<r;n++){const o=t[n];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new ie(i,3))}else{const i=Math.min(t.length,e.count);for(let n=0;n<i;n++){const r=t[n];e.setXYZ(n,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new fn);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new A(-1/0,-1/0,-1/0),new A(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,n=e.length;i<n;i++){const r=e[i];Ye.setFromBufferAttribute(r),this.morphTargetsRelative?(Pe.addVectors(this.boundingBox.min,Ye.min),this.boundingBox.expandByPoint(Pe),Pe.addVectors(this.boundingBox.max,Ye.max),this.boundingBox.expandByPoint(Pe)):(this.boundingBox.expandByPoint(Ye.min),this.boundingBox.expandByPoint(Ye.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new es);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new A,1/0);return}if(t){const i=this.boundingSphere.center;if(Ye.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){const a=e[r];cs.setFromBufferAttribute(a),this.morphTargetsRelative?(Pe.addVectors(Ye.min,cs.min),Ye.expandByPoint(Pe),Pe.addVectors(Ye.max,cs.max),Ye.expandByPoint(Pe)):(Ye.expandByPoint(cs.min),Ye.expandByPoint(cs.max))}Ye.getCenter(i);let n=0;for(let r=0,o=t.count;r<o;r++)Pe.fromBufferAttribute(t,r),n=Math.max(n,i.distanceToSquared(Pe));if(e)for(let r=0,o=e.length;r<o;r++){const a=e[r],c=this.morphTargetsRelative;for(let l=0,h=a.count;l<h;l++)Pe.fromBufferAttribute(a,l),c&&(Tn.fromBufferAttribute(t,l),Pe.add(Tn)),n=Math.max(n,i.distanceToSquared(Pe))}this.boundingSphere.radius=Math.sqrt(n),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=e.position,n=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new ye(new Float32Array(4*i.count),4));const o=this.getAttribute("tangent"),a=[],c=[];for(let P=0;P<i.count;P++)a[P]=new A,c[P]=new A;const l=new A,h=new A,u=new A,d=new it,f=new it,g=new it,v=new A,m=new A;function p(P,w,x){l.fromBufferAttribute(i,P),h.fromBufferAttribute(i,w),u.fromBufferAttribute(i,x),d.fromBufferAttribute(r,P),f.fromBufferAttribute(r,w),g.fromBufferAttribute(r,x),h.sub(l),u.sub(l),f.sub(d),g.sub(d);const L=1/(f.x*g.y-g.x*f.y);isFinite(L)&&(v.copy(h).multiplyScalar(g.y).addScaledVector(u,-f.y).multiplyScalar(L),m.copy(u).multiplyScalar(f.x).addScaledVector(h,-g.x).multiplyScalar(L),a[P].add(v),a[w].add(v),a[x].add(v),c[P].add(m),c[w].add(m),c[x].add(m))}let y=this.groups;y.length===0&&(y=[{start:0,count:t.count}]);for(let P=0,w=y.length;P<w;++P){const x=y[P],L=x.start,O=x.count;for(let z=L,H=L+O;z<H;z+=3)p(t.getX(z+0),t.getX(z+1),t.getX(z+2))}const M=new A,_=new A,C=new A,b=new A;function T(P){C.fromBufferAttribute(n,P),b.copy(C);const w=a[P];M.copy(w),M.sub(C.multiplyScalar(C.dot(w))).normalize(),_.crossVectors(b,w);const L=_.dot(c[P])<0?-1:1;o.setXYZW(P,M.x,M.y,M.z,L)}for(let P=0,w=y.length;P<w;++P){const x=y[P],L=x.start,O=x.count;for(let z=L,H=L+O;z<H;z+=3)T(t.getX(z+0)),T(t.getX(z+1)),T(t.getX(z+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new ye(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let d=0,f=i.count;d<f;d++)i.setXYZ(d,0,0,0);const n=new A,r=new A,o=new A,a=new A,c=new A,l=new A,h=new A,u=new A;if(t)for(let d=0,f=t.count;d<f;d+=3){const g=t.getX(d+0),v=t.getX(d+1),m=t.getX(d+2);n.fromBufferAttribute(e,g),r.fromBufferAttribute(e,v),o.fromBufferAttribute(e,m),h.subVectors(o,r),u.subVectors(n,r),h.cross(u),a.fromBufferAttribute(i,g),c.fromBufferAttribute(i,v),l.fromBufferAttribute(i,m),a.add(h),c.add(h),l.add(h),i.setXYZ(g,a.x,a.y,a.z),i.setXYZ(v,c.x,c.y,c.z),i.setXYZ(m,l.x,l.y,l.z)}else for(let d=0,f=e.count;d<f;d+=3)n.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),o.fromBufferAttribute(e,d+2),h.subVectors(o,r),u.subVectors(n,r),h.cross(u),i.setXYZ(d+0,h.x,h.y,h.z),i.setXYZ(d+1,h.x,h.y,h.z),i.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)Pe.fromBufferAttribute(t,e),Pe.normalize(),t.setXYZ(e,Pe.x,Pe.y,Pe.z)}toNonIndexed(){function t(a,c){const l=a.array,h=a.itemSize,u=a.normalized,d=new l.constructor(c.length*h);let f=0,g=0;for(let v=0,m=c.length;v<m;v++){a.isInterleavedBufferAttribute?f=c[v]*a.data.stride+a.offset:f=c[v]*h;for(let p=0;p<h;p++)d[g++]=l[f++]}return new ye(d,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new Ce,i=this.index.array,n=this.attributes;for(const a in n){const c=n[a],l=t(c,i);e.setAttribute(a,l)}const r=this.morphAttributes;for(const a in r){const c=[],l=r[a];for(let h=0,u=l.length;h<u;h++){const d=l[h],f=t(d,i);c.push(f)}e.morphAttributes[a]=c}e.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,c=o.length;a<c;a++){const l=o[a];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){const t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const c=this.parameters;for(const l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const i=this.attributes;for(const c in i){const l=i[c];t.data.attributes[c]=l.toJSON(t.data)}const n={};let r=!1;for(const c in this.morphAttributes){const l=this.morphAttributes[c],h=[];for(let u=0,d=l.length;u<d;u++){const f=l[u];h.push(f.toJSON(t.data))}h.length>0&&(n[c]=h,r=!0)}r&&(t.data.morphAttributes=n,t.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(t.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const i=t.index;i!==null&&this.setIndex(i.clone(e));const n=t.attributes;for(const l in n){const h=n[l];this.setAttribute(l,h.clone(e))}const r=t.morphAttributes;for(const l in r){const h=[],u=r[l];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(e));this.morphAttributes[l]=h}this.morphTargetsRelative=t.morphTargetsRelative;const o=t.groups;for(let l=0,h=o.length;l<h;l++){const u=o[l];this.addGroup(u.start,u.count,u.materialIndex)}const a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());const c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const ja=new oe,Ji=new wc,Gs=new es,Qa=new A,Vs=new A,Ws=new A,Xs=new A,qr=new A,qs=new A,tl=new A,Ys=new A;class j extends fe{constructor(t=new Ce,e=new Ut){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){const n=e[i[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=n.length;r<o;r++){const a=n[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){const i=this.geometry,n=i.attributes.position,r=i.morphAttributes.position,o=i.morphTargetsRelative;e.fromBufferAttribute(n,t);const a=this.morphTargetInfluences;if(r&&a){qs.set(0,0,0);for(let c=0,l=r.length;c<l;c++){const h=a[c],u=r[c];h!==0&&(qr.fromBufferAttribute(u,t),o?qs.addScaledVector(qr,h):qs.addScaledVector(qr.sub(e),h))}e.add(qs)}return e}raycast(t,e){const i=this.geometry,n=this.material,r=this.matrixWorld;n!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Gs.copy(i.boundingSphere),Gs.applyMatrix4(r),Ji.copy(t.ray).recast(t.near),!(Gs.containsPoint(Ji.origin)===!1&&(Ji.intersectSphere(Gs,Qa)===null||Ji.origin.distanceToSquared(Qa)>(t.far-t.near)**2))&&(ja.copy(r).invert(),Ji.copy(t.ray).applyMatrix4(ja),!(i.boundingBox!==null&&Ji.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,Ji)))}_computeIntersections(t,e,i){let n;const r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,f=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,v=d.length;g<v;g++){const m=d[g],p=o[m.materialIndex],y=Math.max(m.start,f.start),M=Math.min(a.count,Math.min(m.start+m.count,f.start+f.count));for(let _=y,C=M;_<C;_+=3){const b=a.getX(_),T=a.getX(_+1),P=a.getX(_+2);n=$s(this,p,t,i,l,h,u,b,T,P),n&&(n.faceIndex=Math.floor(_/3),n.face.materialIndex=m.materialIndex,e.push(n))}}else{const g=Math.max(0,f.start),v=Math.min(a.count,f.start+f.count);for(let m=g,p=v;m<p;m+=3){const y=a.getX(m),M=a.getX(m+1),_=a.getX(m+2);n=$s(this,o,t,i,l,h,u,y,M,_),n&&(n.faceIndex=Math.floor(m/3),e.push(n))}}else if(c!==void 0)if(Array.isArray(o))for(let g=0,v=d.length;g<v;g++){const m=d[g],p=o[m.materialIndex],y=Math.max(m.start,f.start),M=Math.min(c.count,Math.min(m.start+m.count,f.start+f.count));for(let _=y,C=M;_<C;_+=3){const b=_,T=_+1,P=_+2;n=$s(this,p,t,i,l,h,u,b,T,P),n&&(n.faceIndex=Math.floor(_/3),n.face.materialIndex=m.materialIndex,e.push(n))}}else{const g=Math.max(0,f.start),v=Math.min(c.count,f.start+f.count);for(let m=g,p=v;m<p;m+=3){const y=m,M=m+1,_=m+2;n=$s(this,o,t,i,l,h,u,y,M,_),n&&(n.faceIndex=Math.floor(m/3),e.push(n))}}}}function Tu(s,t,e,i,n,r,o,a){let c;if(t.side===Te?c=i.intersectTriangle(o,r,n,!0,a):c=i.intersectTriangle(n,r,o,t.side===Di,a),c===null)return null;Ys.copy(a),Ys.applyMatrix4(s.matrixWorld);const l=e.ray.origin.distanceTo(Ys);return l<e.near||l>e.far?null:{distance:l,point:Ys.clone(),object:s}}function $s(s,t,e,i,n,r,o,a,c,l){s.getVertexPosition(a,Vs),s.getVertexPosition(c,Ws),s.getVertexPosition(l,Xs);const h=Tu(s,t,e,i,Vs,Ws,Xs,tl);if(h){const u=new A;ii.getBarycoord(tl,Vs,Ws,Xs,u),n&&(h.uv=ii.getInterpolatedAttribute(n,a,c,l,u,new it)),r&&(h.uv1=ii.getInterpolatedAttribute(r,a,c,l,u,new it)),o&&(h.normal=ii.getInterpolatedAttribute(o,a,c,l,u,new A),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));const d={a,b:c,c:l,normal:new A,materialIndex:0};ii.getNormal(Vs,Ws,Xs,d.normal),h.face=d,h.barycoord=u}return h}class nt extends Ce{constructor(t=1,e=1,i=1,n=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:n,heightSegments:r,depthSegments:o};const a=this;n=Math.floor(n),r=Math.floor(r),o=Math.floor(o);const c=[],l=[],h=[],u=[];let d=0,f=0;g("z","y","x",-1,-1,i,e,t,o,r,0),g("z","y","x",1,-1,i,e,-t,o,r,1),g("x","z","y",1,1,t,i,e,n,o,2),g("x","z","y",1,-1,t,i,-e,n,o,3),g("x","y","z",1,-1,t,e,i,n,r,4),g("x","y","z",-1,-1,t,e,-i,n,r,5),this.setIndex(c),this.setAttribute("position",new ie(l,3)),this.setAttribute("normal",new ie(h,3)),this.setAttribute("uv",new ie(u,2));function g(v,m,p,y,M,_,C,b,T,P,w){const x=_/T,L=C/P,O=_/2,z=C/2,H=b/2,X=T+1,W=P+1;let J=0,G=0;const ot=new A;for(let pt=0;pt<W;pt++){const St=pt*L-z;for(let Ht=0;Ht<X;Ht++){const le=Ht*x-O;ot[v]=le*y,ot[m]=St*M,ot[p]=H,l.push(ot.x,ot.y,ot.z),ot[v]=0,ot[m]=0,ot[p]=b>0?1:-1,h.push(ot.x,ot.y,ot.z),u.push(Ht/T),u.push(1-pt/P),J+=1}}for(let pt=0;pt<P;pt++)for(let St=0;St<T;St++){const Ht=d+St+X*pt,le=d+St+X*(pt+1),Y=d+(St+1)+X*(pt+1),st=d+(St+1)+X*pt;c.push(Ht,le,st),c.push(le,Y,st),G+=6}a.addGroup(f,G,w),f+=G,d+=J}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new nt(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function Zn(s){const t={};for(const e in s){t[e]={};for(const i in s[e]){const n=s[e][i];n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)?n.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=n.clone():Array.isArray(n)?t[e][i]=n.slice():t[e][i]=n}}return t}function Be(s){const t={};for(let e=0;e<s.length;e++){const i=Zn(s[e]);for(const n in i)t[n]=i[n]}return t}function Au(s){const t=[];for(let e=0;e<s.length;e++)t.push(s[e].clone());return t}function Rc(s){const t=s.getRenderTarget();return t===null?s.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Jt.workingColorSpace}const bs={clone:Zn,merge:Be};var Ru=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Cu=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class me extends pn{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Ru,this.fragmentShader=Cu,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Zn(t.uniforms),this.uniformsGroups=Au(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const n in this.uniforms){const o=this.uniforms[n].value;o&&o.isTexture?e.uniforms[n]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[n]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[n]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[n]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[n]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[n]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[n]={type:"m4",value:o.toArray()}:e.uniforms[n]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const i={};for(const n in this.extensions)this.extensions[n]===!0&&(i[n]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}}class Cc extends fe{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new oe,this.projectionMatrix=new oe,this.projectionMatrixInverse=new oe,this.coordinateSystem=Ai}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const ki=new A,el=new it,il=new it;class Ve extends Cc{constructor(t=50,e=1,i=.1,n=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=n,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=Kn*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(vs*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Kn*2*Math.atan(Math.tan(vs*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){ki.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(ki.x,ki.y).multiplyScalar(-t/ki.z),ki.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(ki.x,ki.y).multiplyScalar(-t/ki.z)}getViewSize(t,e){return this.getViewBounds(t,el,il),e.subVectors(il,el)}setViewOffset(t,e,i,n,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=n,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(vs*.5*this.fov)/this.zoom,i=2*e,n=this.aspect*i,r=-.5*n;const o=this.view;if(this.view!==null&&this.view.enabled){const c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*n/c,e-=o.offsetY*i/l,n*=o.width/c,i*=o.height/l}const a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+n,e,e-i,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const An=-90,Rn=1;class Pu extends fe{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const n=new Ve(An,Rn,t,e);n.layers=this.layers,this.add(n);const r=new Ve(An,Rn,t,e);r.layers=this.layers,this.add(r);const o=new Ve(An,Rn,t,e);o.layers=this.layers,this.add(o);const a=new Ve(An,Rn,t,e);a.layers=this.layers,this.add(a);const c=new Ve(An,Rn,t,e);c.layers=this.layers,this.add(c);const l=new Ve(An,Rn,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[i,n,r,o,a,c]=e;for(const l of e)this.remove(l);if(t===Ai)i.up.set(0,1,0),i.lookAt(1,0,0),n.up.set(0,1,0),n.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===gr)i.up.set(0,-1,0),i.lookAt(-1,0,0),n.up.set(0,-1,0),n.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:n}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[r,o,a,c,l,h]=this.children,u=t.getRenderTarget(),d=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;const v=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,t.setRenderTarget(i,0,n),t.render(e,r),t.setRenderTarget(i,1,n),t.render(e,o),t.setRenderTarget(i,2,n),t.render(e,a),t.setRenderTarget(i,3,n),t.render(e,c),t.setRenderTarget(i,4,n),t.render(e,l),i.texture.generateMipmaps=v,t.setRenderTarget(i,5,n),t.render(e,h),t.setRenderTarget(u,d,f),t.xr.enabled=g,i.texture.needsPMREMUpdate=!0}}class ma extends Oe{constructor(t,e,i,n,r,o,a,c,l,h){t=t!==void 0?t:[],e=e!==void 0?e:Wn,super(t,e,i,n,r,o,a,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class Lu extends di{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const i={width:t,height:t,depth:1},n=[i,i,i,i,i,i];this.texture=new ma(n,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:ui}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},n=new nt(5,5,5),r=new me({name:"CubemapFromEquirect",uniforms:Zn(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Te,blending:Ri});r.uniforms.tEquirect.value=e;const o=new j(n,r),a=e.minFilter;return e.minFilter===Vi&&(e.minFilter=ui),new Pu(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e,i,n){const r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,i,n);t.setRenderTarget(r)}}class _r{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new Z(t),this.density=e}clone(){return new _r(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class Iu extends fe{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new gi,this.environmentIntensity=1,this.environmentRotation=new gi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}class Du{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=ta,this.updateRanges=[],this.version=0,this.uuid=Pi()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,i){t*=this.stride,i*=e.stride;for(let n=0,r=this.stride;n<r;n++)this.array[t+n]=e.array[i+n];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Pi()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),i=new this.constructor(e,this.stride);return i.setUsage(this.usage),i}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Pi()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const ze=new A;class xr{constructor(t,e,i,n=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=i,this.normalized=n}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,i=this.data.count;e<i;e++)ze.fromBufferAttribute(this,e),ze.applyMatrix4(t),this.setXYZ(e,ze.x,ze.y,ze.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)ze.fromBufferAttribute(this,e),ze.applyNormalMatrix(t),this.setXYZ(e,ze.x,ze.y,ze.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)ze.fromBufferAttribute(this,e),ze.transformDirection(t),this.setXYZ(e,ze.x,ze.y,ze.z);return this}getComponent(t,e){let i=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(i=hi(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=re(i,this.array)),this.data.array[t*this.data.stride+this.offset+e]=i,this}setX(t,e){return this.normalized&&(e=re(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=re(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=re(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=re(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=hi(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=hi(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=hi(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=hi(e,this.array)),e}setXY(t,e,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=re(e,this.array),i=re(i,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this}setXYZ(t,e,i,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=re(e,this.array),i=re(i,this.array),n=re(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=n,this}setXYZW(t,e,i,n,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=re(e,this.array),i=re(i,this.array),n=re(n,this.array),r=re(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=n,this.data.array[t+3]=r,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let i=0;i<this.count;i++){const n=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[n+r])}return new ye(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new xr(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let i=0;i<this.count;i++){const n=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[n+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class Mr extends pn{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Z(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}let Cn;const hs=new A,Pn=new A,Ln=new A,In=new it,us=new it,Pc=new oe,Ks=new A,ds=new A,Zs=new A,nl=new it,Yr=new it,sl=new it;class ga extends fe{constructor(t=new Mr){if(super(),this.isSprite=!0,this.type="Sprite",Cn===void 0){Cn=new Ce;const e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new Du(e,5);Cn.setIndex([0,1,2,0,2,3]),Cn.setAttribute("position",new xr(i,3,0,!1)),Cn.setAttribute("uv",new xr(i,2,3,!1))}this.geometry=Cn,this.material=t,this.center=new it(.5,.5)}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Pn.setFromMatrixScale(this.matrixWorld),Pc.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),Ln.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Pn.multiplyScalar(-Ln.z);const i=this.material.rotation;let n,r;i!==0&&(r=Math.cos(i),n=Math.sin(i));const o=this.center;Js(Ks.set(-.5,-.5,0),Ln,o,Pn,n,r),Js(ds.set(.5,-.5,0),Ln,o,Pn,n,r),Js(Zs.set(.5,.5,0),Ln,o,Pn,n,r),nl.set(0,0),Yr.set(1,0),sl.set(1,1);let a=t.ray.intersectTriangle(Ks,ds,Zs,!1,hs);if(a===null&&(Js(ds.set(-.5,.5,0),Ln,o,Pn,n,r),Yr.set(0,1),a=t.ray.intersectTriangle(Ks,Zs,ds,!1,hs),a===null))return;const c=t.ray.origin.distanceTo(hs);c<t.near||c>t.far||e.push({distance:c,point:hs.clone(),uv:ii.getInterpolation(hs,Ks,ds,Zs,nl,Yr,sl,new it),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}}function Js(s,t,e,i,n,r){In.subVectors(s,e).addScalar(.5).multiply(i),n!==void 0?(us.x=r*In.x-n*In.y,us.y=n*In.x+r*In.y):us.copy(In),s.copy(t),s.x+=us.x,s.y+=us.y,s.applyMatrix4(Pc)}class Lc extends Oe{constructor(t=null,e=1,i=1,n,r,o,a,c,l=Ke,h=Ke,u,d){super(null,o,a,c,l,h,n,r,u,d),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class rl extends ye{constructor(t,e,i,n=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=n}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const Dn=new oe,ol=new oe,js=[],al=new fn,Uu=new oe,fs=new j,ps=new es;class Nu extends j{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new rl(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let n=0;n<i;n++)this.setMatrixAt(n,Uu)}computeBoundingBox(){const t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new fn),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,Dn),al.copy(t.boundingBox).applyMatrix4(Dn),this.boundingBox.union(al)}computeBoundingSphere(){const t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new es),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,Dn),ps.copy(t.boundingSphere).applyMatrix4(Dn),this.boundingSphere.union(ps)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){const i=e.morphTargetInfluences,n=this.morphTexture.source.data.data,r=i.length+1,o=t*r+1;for(let a=0;a<i.length;a++)i[a]=n[o+a]}raycast(t,e){const i=this.matrixWorld,n=this.count;if(fs.geometry=this.geometry,fs.material=this.material,fs.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ps.copy(this.boundingSphere),ps.applyMatrix4(i),t.ray.intersectsSphere(ps)!==!1))for(let r=0;r<n;r++){this.getMatrixAt(r,Dn),ol.multiplyMatrices(i,Dn),fs.matrixWorld=ol,fs.raycast(t,js);for(let o=0,a=js.length;o<a;o++){const c=js[o];c.instanceId=r,c.object=this,e.push(c)}js.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new rl(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){const i=e.morphTargetInfluences,n=i.length+1;this.morphTexture===null&&(this.morphTexture=new Lc(new Float32Array(n*this.count),n,this.count,ha,pi));const r=this.morphTexture.source.data.data;let o=0;for(let l=0;l<i.length;l++)o+=i[l];const a=this.geometry.morphTargetsRelative?1:1-o,c=n*t;r[c]=a,r.set(i,c+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}}const $r=new A,Ou=new A,Fu=new Ot;class en{constructor(t=new A(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,n){return this.normal.set(t,e,i),this.constant=n,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){const n=$r.subVectors(i,e).cross(Ou.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(n,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const i=t.delta($r),n=this.normal.dot(i);if(n===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const r=-(t.start.dot(this.normal)+this.constant)/n;return r<0||r>1?null:e.copy(t.start).addScaledVector(i,r)}intersectsLine(t){const e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const i=e||Fu.getNormalMatrix(t),n=this.coplanarPoint($r).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-n.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const ji=new es,Qs=new A;class va{constructor(t=new en,e=new en,i=new en,n=new en,r=new en,o=new en){this.planes=[t,e,i,n,r,o]}set(t,e,i,n,r,o){const a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(i),a[3].copy(n),a[4].copy(r),a[5].copy(o),this}copy(t){const e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=Ai){const i=this.planes,n=t.elements,r=n[0],o=n[1],a=n[2],c=n[3],l=n[4],h=n[5],u=n[6],d=n[7],f=n[8],g=n[9],v=n[10],m=n[11],p=n[12],y=n[13],M=n[14],_=n[15];if(i[0].setComponents(c-r,d-l,m-f,_-p).normalize(),i[1].setComponents(c+r,d+l,m+f,_+p).normalize(),i[2].setComponents(c+o,d+h,m+g,_+y).normalize(),i[3].setComponents(c-o,d-h,m-g,_-y).normalize(),i[4].setComponents(c-a,d-u,m-v,_-M).normalize(),e===Ai)i[5].setComponents(c+a,d+u,m+v,_+M).normalize();else if(e===gr)i[5].setComponents(a,u,v,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),ji.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),ji.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(ji)}intersectsSprite(t){return ji.center.set(0,0,0),ji.radius=.7071067811865476,ji.applyMatrix4(t.matrixWorld),this.intersectsSphere(ji)}intersectsSphere(t){const e=this.planes,i=t.center,n=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<n)return!1;return!0}intersectsBox(t){const e=this.planes;for(let i=0;i<6;i++){const n=e[i];if(Qs.x=n.normal.x>0?t.max.x:t.min.x,Qs.y=n.normal.y>0?t.max.y:t.min.y,Qs.z=n.normal.z>0?t.max.z:t.min.z,n.distanceToPoint(Qs)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class zu extends pn{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Z(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}const ll=new oe,ea=new wc,tr=new es,er=new A;class Ic extends fe{constructor(t=new Ce,e=new zu){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){const i=this.geometry,n=this.matrixWorld,r=t.params.Points.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),tr.copy(i.boundingSphere),tr.applyMatrix4(n),tr.radius+=r,t.ray.intersectsSphere(tr)===!1)return;ll.copy(n).invert(),ea.copy(t.ray).applyMatrix4(ll);const a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=i.index,u=i.attributes.position;if(l!==null){const d=Math.max(0,o.start),f=Math.min(l.count,o.start+o.count);for(let g=d,v=f;g<v;g++){const m=l.getX(g);er.fromBufferAttribute(u,m),cl(er,m,c,n,t,e,this)}}else{const d=Math.max(0,o.start),f=Math.min(u.count,o.start+o.count);for(let g=d,v=f;g<v;g++)er.fromBufferAttribute(u,g),cl(er,g,c,n,t,e,this)}}updateMorphTargets(){const e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){const n=e[i[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=n.length;r<o;r++){const a=n[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}}function cl(s,t,e,i,n,r,o){const a=ea.distanceSqToPoint(s);if(a<e){const c=new A;ea.closestPointToPoint(s,c),c.applyMatrix4(i);const l=n.ray.origin.distanceTo(c);if(l<n.near||l>n.far)return;r.push({distance:l,distanceToRay:Math.sqrt(a),point:c,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}class We extends fe{constructor(){super(),this.isGroup=!0,this.type="Group"}}class is extends Oe{constructor(t,e,i,n,r,o,a,c,l){super(t,e,i,n,r,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Dc extends Oe{constructor(t,e,i,n,r,o,a,c,l,h=kn){if(h!==kn&&h!==Yn)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&h===kn&&(i=un),i===void 0&&h===Yn&&(i=qn),super(null,n,r,o,a,c,h,i,l),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=a!==void 0?a:Ke,this.minFilter=c!==void 0?c:Ke,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}class vi{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){const i=this.getUtoTmapping(t);return this.getPoint(i,e)}getPoints(t=5){const e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return e}getSpacedPoints(t=5){const e=[];for(let i=0;i<=t;i++)e.push(this.getPointAt(i/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let i,n=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)i=this.getPoint(o/t),r+=i.distanceTo(n),e.push(r),n=i;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){const i=this.getLengths();let n=0;const r=i.length;let o;e?o=e:o=t*i[r-1];let a=0,c=r-1,l;for(;a<=c;)if(n=Math.floor(a+(c-a)/2),l=i[n]-o,l<0)a=n+1;else if(l>0)c=n-1;else{c=n;break}if(n=c,i[n]===o)return n/(r-1);const h=i[n],d=i[n+1]-h,f=(o-h)/d;return(n+f)/(r-1)}getTangent(t,e){let n=t-1e-4,r=t+1e-4;n<0&&(n=0),r>1&&(r=1);const o=this.getPoint(n),a=this.getPoint(r),c=e||(o.isVector2?new it:new A);return c.copy(a).sub(o).normalize(),c}getTangentAt(t,e){const i=this.getUtoTmapping(t);return this.getTangent(i,e)}computeFrenetFrames(t,e){const i=new A,n=[],r=[],o=[],a=new A,c=new oe;for(let f=0;f<=t;f++){const g=f/t;n[f]=this.getTangentAt(g,new A)}r[0]=new A,o[0]=new A;let l=Number.MAX_VALUE;const h=Math.abs(n[0].x),u=Math.abs(n[0].y),d=Math.abs(n[0].z);h<=l&&(l=h,i.set(1,0,0)),u<=l&&(l=u,i.set(0,1,0)),d<=l&&i.set(0,0,1),a.crossVectors(n[0],i).normalize(),r[0].crossVectors(n[0],a),o[0].crossVectors(n[0],r[0]);for(let f=1;f<=t;f++){if(r[f]=r[f-1].clone(),o[f]=o[f-1].clone(),a.crossVectors(n[f-1],n[f]),a.length()>Number.EPSILON){a.normalize();const g=Math.acos(Bt(n[f-1].dot(n[f]),-1,1));r[f].applyMatrix4(c.makeRotationAxis(a,g))}o[f].crossVectors(n[f],r[f])}if(e===!0){let f=Math.acos(Bt(r[0].dot(r[t]),-1,1));f/=t,n[0].dot(a.crossVectors(r[0],r[t]))>0&&(f=-f);for(let g=1;g<=t;g++)r[g].applyMatrix4(c.makeRotationAxis(n[g],f*g)),o[g].crossVectors(n[g],r[g])}return{tangents:n,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){const t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}}class _a extends vi{constructor(t=0,e=0,i=1,n=1,r=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=i,this.yRadius=n,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(t,e=new it){const i=e,n=Math.PI*2;let r=this.aEndAngle-this.aStartAngle;const o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=n;for(;r>n;)r-=n;r<Number.EPSILON&&(o?r=0:r=n),this.aClockwise===!0&&!o&&(r===n?r=-n:r=r-n);const a=this.aStartAngle+t*r;let c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){const h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=c-this.aX,f=l-this.aY;c=d*h-f*u+this.aX,l=d*u+f*h+this.aY}return i.set(c,l)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){const t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class Bu extends _a{constructor(t,e,i,n,r,o){super(t,e,i,i,n,r,o),this.isArcCurve=!0,this.type="ArcCurve"}}function xa(){let s=0,t=0,e=0,i=0;function n(r,o,a,c){s=r,t=a,e=-3*r+3*o-2*a-c,i=2*r-2*o+a+c}return{initCatmullRom:function(r,o,a,c,l){n(o,a,l*(a-r),l*(c-o))},initNonuniformCatmullRom:function(r,o,a,c,l,h,u){let d=(o-r)/l-(a-r)/(l+h)+(a-o)/h,f=(a-o)/h-(c-o)/(h+u)+(c-a)/u;d*=h,f*=h,n(o,a,d,f)},calc:function(r){const o=r*r,a=o*r;return s+t*r+e*o+i*a}}}const ir=new A,Kr=new xa,Zr=new xa,Jr=new xa;class ku extends vi{constructor(t=[],e=!1,i="centripetal",n=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=i,this.tension=n}getPoint(t,e=new A){const i=e,n=this.points,r=n.length,o=(r-(this.closed?0:1))*t;let a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:c===0&&a===r-1&&(a=r-2,c=1);let l,h;this.closed||a>0?l=n[(a-1)%r]:(ir.subVectors(n[0],n[1]).add(n[0]),l=ir);const u=n[a%r],d=n[(a+1)%r];if(this.closed||a+2<r?h=n[(a+2)%r]:(ir.subVectors(n[r-1],n[r-2]).add(n[r-1]),h=ir),this.curveType==="centripetal"||this.curveType==="chordal"){const f=this.curveType==="chordal"?.5:.25;let g=Math.pow(l.distanceToSquared(u),f),v=Math.pow(u.distanceToSquared(d),f),m=Math.pow(d.distanceToSquared(h),f);v<1e-4&&(v=1),g<1e-4&&(g=v),m<1e-4&&(m=v),Kr.initNonuniformCatmullRom(l.x,u.x,d.x,h.x,g,v,m),Zr.initNonuniformCatmullRom(l.y,u.y,d.y,h.y,g,v,m),Jr.initNonuniformCatmullRom(l.z,u.z,d.z,h.z,g,v,m)}else this.curveType==="catmullrom"&&(Kr.initCatmullRom(l.x,u.x,d.x,h.x,this.tension),Zr.initCatmullRom(l.y,u.y,d.y,h.y,this.tension),Jr.initCatmullRom(l.z,u.z,d.z,h.z,this.tension));return i.set(Kr.calc(c),Zr.calc(c),Jr.calc(c)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){const n=t.points[e];this.points.push(n.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){const n=this.points[e];t.points.push(n.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){const n=t.points[e];this.points.push(new A().fromArray(n))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function hl(s,t,e,i,n){const r=(i-t)*.5,o=(n-e)*.5,a=s*s,c=s*a;return(2*e-2*i+r+o)*c+(-3*e+3*i-2*r-o)*a+r*s+e}function Hu(s,t){const e=1-s;return e*e*t}function Gu(s,t){return 2*(1-s)*s*t}function Vu(s,t){return s*s*t}function xs(s,t,e,i){return Hu(s,t)+Gu(s,e)+Vu(s,i)}function Wu(s,t){const e=1-s;return e*e*e*t}function Xu(s,t){const e=1-s;return 3*e*e*s*t}function qu(s,t){return 3*(1-s)*s*s*t}function Yu(s,t){return s*s*s*t}function ys(s,t,e,i,n){return Wu(s,t)+Xu(s,e)+qu(s,i)+Yu(s,n)}class Uc extends vi{constructor(t=new it,e=new it,i=new it,n=new it){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=i,this.v3=n}getPoint(t,e=new it){const i=e,n=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(ys(t,n.x,r.x,o.x,a.x),ys(t,n.y,r.y,o.y,a.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class $u extends vi{constructor(t=new A,e=new A,i=new A,n=new A){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=i,this.v3=n}getPoint(t,e=new A){const i=e,n=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(ys(t,n.x,r.x,o.x,a.x),ys(t,n.y,r.y,o.y,a.y),ys(t,n.z,r.z,o.z,a.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class Nc extends vi{constructor(t=new it,e=new it){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new it){const i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new it){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Ku extends vi{constructor(t=new A,e=new A){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new A){const i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new A){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Oc extends vi{constructor(t=new it,e=new it,i=new it){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new it){const i=e,n=this.v0,r=this.v1,o=this.v2;return i.set(xs(t,n.x,r.x,o.x),xs(t,n.y,r.y,o.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Zu extends vi{constructor(t=new A,e=new A,i=new A){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new A){const i=e,n=this.v0,r=this.v1,o=this.v2;return i.set(xs(t,n.x,r.x,o.x),xs(t,n.y,r.y,o.y),xs(t,n.z,r.z,o.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Fc extends vi{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new it){const i=e,n=this.points,r=(n.length-1)*t,o=Math.floor(r),a=r-o,c=n[o===0?o:o-1],l=n[o],h=n[o>n.length-2?n.length-1:o+1],u=n[o>n.length-3?n.length-1:o+2];return i.set(hl(a,c.x,l.x,h.x,u.x),hl(a,c.y,l.y,h.y,u.y)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){const n=t.points[e];this.points.push(n.clone())}return this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){const n=this.points[e];t.points.push(n.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){const n=t.points[e];this.points.push(new it().fromArray(n))}return this}}var ul=Object.freeze({__proto__:null,ArcCurve:Bu,CatmullRomCurve3:ku,CubicBezierCurve:Uc,CubicBezierCurve3:$u,EllipseCurve:_a,LineCurve:Nc,LineCurve3:Ku,QuadraticBezierCurve:Oc,QuadraticBezierCurve3:Zu,SplineCurve:Fc});class Ju extends vi{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){const t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){const i=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new ul[i](e,t))}return this}getPoint(t,e){const i=t*this.getLength(),n=this.getCurveLengths();let r=0;for(;r<n.length;){if(n[r]>=i){const o=n[r]-i,a=this.curves[r],c=a.getLength(),l=c===0?0:1-o/c;return a.getPointAt(l,e)}r++}return null}getLength(){const t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const t=[];let e=0;for(let i=0,n=this.curves.length;i<n;i++)e+=this.curves[i].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){const e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){const e=[];let i;for(let n=0,r=this.curves;n<r.length;n++){const o=r[n],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,c=o.getPoints(a);for(let l=0;l<c.length;l++){const h=c[l];i&&i.equals(h)||(e.push(h),i=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){const n=t.curves[e];this.curves.push(n.clone())}return this.autoClose=t.autoClose,this}toJSON(){const t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,i=this.curves.length;e<i;e++){const n=this.curves[e];t.curves.push(n.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){const n=t.curves[e];this.curves.push(new ul[n.type]().fromJSON(n))}return this}}class ju extends Ju{constructor(t){super(),this.type="Path",this.currentPoint=new it,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,i=t.length;e<i;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){const i=new Nc(this.currentPoint.clone(),new it(t,e));return this.curves.push(i),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,i,n){const r=new Oc(this.currentPoint.clone(),new it(t,e),new it(i,n));return this.curves.push(r),this.currentPoint.set(i,n),this}bezierCurveTo(t,e,i,n,r,o){const a=new Uc(this.currentPoint.clone(),new it(t,e),new it(i,n),new it(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){const e=[this.currentPoint.clone()].concat(t),i=new Fc(e);return this.curves.push(i),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,i,n,r,o){const a=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(t+a,e+c,i,n,r,o),this}absarc(t,e,i,n,r,o){return this.absellipse(t,e,i,i,n,r,o),this}ellipse(t,e,i,n,r,o,a,c){const l=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+l,e+h,i,n,r,o,a,c),this}absellipse(t,e,i,n,r,o,a,c){const l=new _a(t,e,i,n,r,o,a,c);if(this.curves.length>0){const u=l.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(l);const h=l.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){const t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}}class ya extends Ce{constructor(t=[new it(0,-.5),new it(.5,0),new it(0,.5)],e=12,i=0,n=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:i,phiLength:n},e=Math.floor(e),n=Bt(n,0,Math.PI*2);const r=[],o=[],a=[],c=[],l=[],h=1/e,u=new A,d=new it,f=new A,g=new A,v=new A;let m=0,p=0;for(let y=0;y<=t.length-1;y++)switch(y){case 0:m=t[y+1].x-t[y].x,p=t[y+1].y-t[y].y,f.x=p*1,f.y=-m,f.z=p*0,v.copy(f),f.normalize(),c.push(f.x,f.y,f.z);break;case t.length-1:c.push(v.x,v.y,v.z);break;default:m=t[y+1].x-t[y].x,p=t[y+1].y-t[y].y,f.x=p*1,f.y=-m,f.z=p*0,g.copy(f),f.x+=v.x,f.y+=v.y,f.z+=v.z,f.normalize(),c.push(f.x,f.y,f.z),v.copy(g)}for(let y=0;y<=e;y++){const M=i+y*h*n,_=Math.sin(M),C=Math.cos(M);for(let b=0;b<=t.length-1;b++){u.x=t[b].x*_,u.y=t[b].y,u.z=t[b].x*C,o.push(u.x,u.y,u.z),d.x=y/e,d.y=b/(t.length-1),a.push(d.x,d.y);const T=c[3*b+0]*_,P=c[3*b+1],w=c[3*b+0]*C;l.push(T,P,w)}}for(let y=0;y<e;y++)for(let M=0;M<t.length-1;M++){const _=M+y*t.length,C=_,b=_+t.length,T=_+t.length+1,P=_+1;r.push(C,b,P),r.push(T,P,b)}this.setIndex(r),this.setAttribute("position",new ie(o,3)),this.setAttribute("uv",new ie(a,2)),this.setAttribute("normal",new ie(l,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ya(t.points,t.segments,t.phiStart,t.phiLength)}}class Ms extends ya{constructor(t=1,e=1,i=4,n=8){const r=new ju;r.absarc(0,-e/2,t,Math.PI*1.5,0),r.absarc(0,e/2,t,0,Math.PI*.5),super(r.getPoints(i),n),this.type="CapsuleGeometry",this.parameters={radius:t,length:e,capSegments:i,radialSegments:n}}static fromJSON(t){return new Ms(t.radius,t.length,t.capSegments,t.radialSegments)}}class Wi extends Ce{constructor(t=1,e=32,i=0,n=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:i,thetaLength:n},e=Math.max(3,e);const r=[],o=[],a=[],c=[],l=new A,h=new it;o.push(0,0,0),a.push(0,0,1),c.push(.5,.5);for(let u=0,d=3;u<=e;u++,d+=3){const f=i+u/e*n;l.x=t*Math.cos(f),l.y=t*Math.sin(f),o.push(l.x,l.y,l.z),a.push(0,0,1),h.x=(o[d]/t+1)/2,h.y=(o[d+1]/t+1)/2,c.push(h.x,h.y)}for(let u=1;u<=e;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new ie(o,3)),this.setAttribute("normal",new ie(a,3)),this.setAttribute("uv",new ie(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Wi(t.radius,t.segments,t.thetaStart,t.thetaLength)}}class Vt extends Ce{constructor(t=1,e=1,i=1,n=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:n,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};const l=this;n=Math.floor(n),r=Math.floor(r);const h=[],u=[],d=[],f=[];let g=0;const v=[],m=i/2;let p=0;y(),o===!1&&(t>0&&M(!0),e>0&&M(!1)),this.setIndex(h),this.setAttribute("position",new ie(u,3)),this.setAttribute("normal",new ie(d,3)),this.setAttribute("uv",new ie(f,2));function y(){const _=new A,C=new A;let b=0;const T=(e-t)/i;for(let P=0;P<=r;P++){const w=[],x=P/r,L=x*(e-t)+t;for(let O=0;O<=n;O++){const z=O/n,H=z*c+a,X=Math.sin(H),W=Math.cos(H);C.x=L*X,C.y=-x*i+m,C.z=L*W,u.push(C.x,C.y,C.z),_.set(X,T,W).normalize(),d.push(_.x,_.y,_.z),f.push(z,1-x),w.push(g++)}v.push(w)}for(let P=0;P<n;P++)for(let w=0;w<r;w++){const x=v[w][P],L=v[w+1][P],O=v[w+1][P+1],z=v[w][P+1];(t>0||w!==0)&&(h.push(x,L,z),b+=3),(e>0||w!==r-1)&&(h.push(L,O,z),b+=3)}l.addGroup(p,b,0),p+=b}function M(_){const C=g,b=new it,T=new A;let P=0;const w=_===!0?t:e,x=_===!0?1:-1;for(let O=1;O<=n;O++)u.push(0,m*x,0),d.push(0,x,0),f.push(.5,.5),g++;const L=g;for(let O=0;O<=n;O++){const H=O/n*c+a,X=Math.cos(H),W=Math.sin(H);T.x=w*W,T.y=m*x,T.z=w*X,u.push(T.x,T.y,T.z),d.push(0,x,0),b.x=X*.5+.5,b.y=W*.5*x+.5,f.push(b.x,b.y),g++}for(let O=0;O<n;O++){const z=C+O,H=L+O;_===!0?h.push(H,H+1,z):h.push(H+1,H,z),P+=3}l.addGroup(p,P,_===!0?1:2),p+=P}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Vt(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Ii extends Vt{constructor(t=1,e=1,i=32,n=1,r=!1,o=0,a=Math.PI*2){super(0,t,e,i,n,r,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:i,heightSegments:n,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(t){return new Ii(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Cs extends Ce{constructor(t=[],e=[],i=1,n=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:i,detail:n};const r=[],o=[];a(n),l(i),h(),this.setAttribute("position",new ie(r,3)),this.setAttribute("normal",new ie(r.slice(),3)),this.setAttribute("uv",new ie(o,2)),n===0?this.computeVertexNormals():this.normalizeNormals();function a(y){const M=new A,_=new A,C=new A;for(let b=0;b<e.length;b+=3)f(e[b+0],M),f(e[b+1],_),f(e[b+2],C),c(M,_,C,y)}function c(y,M,_,C){const b=C+1,T=[];for(let P=0;P<=b;P++){T[P]=[];const w=y.clone().lerp(_,P/b),x=M.clone().lerp(_,P/b),L=b-P;for(let O=0;O<=L;O++)O===0&&P===b?T[P][O]=w:T[P][O]=w.clone().lerp(x,O/L)}for(let P=0;P<b;P++)for(let w=0;w<2*(b-P)-1;w++){const x=Math.floor(w/2);w%2===0?(d(T[P][x+1]),d(T[P+1][x]),d(T[P][x])):(d(T[P][x+1]),d(T[P+1][x+1]),d(T[P+1][x]))}}function l(y){const M=new A;for(let _=0;_<r.length;_+=3)M.x=r[_+0],M.y=r[_+1],M.z=r[_+2],M.normalize().multiplyScalar(y),r[_+0]=M.x,r[_+1]=M.y,r[_+2]=M.z}function h(){const y=new A;for(let M=0;M<r.length;M+=3){y.x=r[M+0],y.y=r[M+1],y.z=r[M+2];const _=m(y)/2/Math.PI+.5,C=p(y)/Math.PI+.5;o.push(_,1-C)}g(),u()}function u(){for(let y=0;y<o.length;y+=6){const M=o[y+0],_=o[y+2],C=o[y+4],b=Math.max(M,_,C),T=Math.min(M,_,C);b>.9&&T<.1&&(M<.2&&(o[y+0]+=1),_<.2&&(o[y+2]+=1),C<.2&&(o[y+4]+=1))}}function d(y){r.push(y.x,y.y,y.z)}function f(y,M){const _=y*3;M.x=t[_+0],M.y=t[_+1],M.z=t[_+2]}function g(){const y=new A,M=new A,_=new A,C=new A,b=new it,T=new it,P=new it;for(let w=0,x=0;w<r.length;w+=9,x+=6){y.set(r[w+0],r[w+1],r[w+2]),M.set(r[w+3],r[w+4],r[w+5]),_.set(r[w+6],r[w+7],r[w+8]),b.set(o[x+0],o[x+1]),T.set(o[x+2],o[x+3]),P.set(o[x+4],o[x+5]),C.copy(y).add(M).add(_).divideScalar(3);const L=m(C);v(b,x+0,y,L),v(T,x+2,M,L),v(P,x+4,_,L)}}function v(y,M,_,C){C<0&&y.x===1&&(o[M]=y.x-1),_.x===0&&_.z===0&&(o[M]=C/2/Math.PI+.5)}function m(y){return Math.atan2(y.z,-y.x)}function p(y){return Math.atan2(-y.y,Math.sqrt(y.x*y.x+y.z*y.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Cs(t.vertices,t.indices,t.radius,t.details)}}class Ts extends Cs{constructor(t=1,e=0){const i=(1+Math.sqrt(5))/2,n=1/i,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-n,-i,0,-n,i,0,n,-i,0,n,i,-n,-i,0,-n,i,0,n,-i,0,n,i,0,-i,0,-n,i,0,-n,-i,0,n,i,0,n],o=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,o,t,e),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new Ts(t.radius,t.detail)}}class Ma extends Cs{constructor(t=1,e=0){const i=(1+Math.sqrt(5))/2,n=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(n,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new Ma(t.radius,t.detail)}}class As extends Cs{constructor(t=1,e=0){const i=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],n=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(i,n,t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new As(t.radius,t.detail)}}class dn extends Ce{constructor(t=1,e=1,i=1,n=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:n};const r=t/2,o=e/2,a=Math.floor(i),c=Math.floor(n),l=a+1,h=c+1,u=t/a,d=e/c,f=[],g=[],v=[],m=[];for(let p=0;p<h;p++){const y=p*d-o;for(let M=0;M<l;M++){const _=M*u-r;g.push(_,-y,0),v.push(0,0,1),m.push(M/a),m.push(1-p/c)}}for(let p=0;p<c;p++)for(let y=0;y<a;y++){const M=y+l*p,_=y+l*(p+1),C=y+1+l*(p+1),b=y+1+l*p;f.push(M,_,b),f.push(_,C,b)}this.setIndex(f),this.setAttribute("position",new ie(g,3)),this.setAttribute("normal",new ie(v,3)),this.setAttribute("uv",new ie(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new dn(t.width,t.height,t.widthSegments,t.heightSegments)}}class Sr extends Ce{constructor(t=.5,e=1,i=32,n=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:i,phiSegments:n,thetaStart:r,thetaLength:o},i=Math.max(3,i),n=Math.max(1,n);const a=[],c=[],l=[],h=[];let u=t;const d=(e-t)/n,f=new A,g=new it;for(let v=0;v<=n;v++){for(let m=0;m<=i;m++){const p=r+m/i*o;f.x=u*Math.cos(p),f.y=u*Math.sin(p),c.push(f.x,f.y,f.z),l.push(0,0,1),g.x=(f.x/e+1)/2,g.y=(f.y/e+1)/2,h.push(g.x,g.y)}u+=d}for(let v=0;v<n;v++){const m=v*(i+1);for(let p=0;p<i;p++){const y=p+m,M=y,_=y+i+1,C=y+i+2,b=y+1;a.push(M,_,b),a.push(_,C,b)}}this.setIndex(a),this.setAttribute("position",new ie(c,3)),this.setAttribute("normal",new ie(l,3)),this.setAttribute("uv",new ie(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Sr(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}}class Wt extends Ce{constructor(t=1,e=32,i=16,n=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:n,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));const c=Math.min(o+a,Math.PI);let l=0;const h=[],u=new A,d=new A,f=[],g=[],v=[],m=[];for(let p=0;p<=i;p++){const y=[],M=p/i;let _=0;p===0&&o===0?_=.5/e:p===i&&c===Math.PI&&(_=-.5/e);for(let C=0;C<=e;C++){const b=C/e;u.x=-t*Math.cos(n+b*r)*Math.sin(o+M*a),u.y=t*Math.cos(o+M*a),u.z=t*Math.sin(n+b*r)*Math.sin(o+M*a),g.push(u.x,u.y,u.z),d.copy(u).normalize(),v.push(d.x,d.y,d.z),m.push(b+_,1-M),y.push(l++)}h.push(y)}for(let p=0;p<i;p++)for(let y=0;y<e;y++){const M=h[p][y+1],_=h[p][y],C=h[p+1][y],b=h[p+1][y+1];(p!==0||o>0)&&f.push(M,_,b),(p!==i-1||c<Math.PI)&&f.push(_,C,b)}this.setIndex(f),this.setAttribute("position",new ie(g,3)),this.setAttribute("normal",new ie(v,3)),this.setAttribute("uv",new ie(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Wt(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class ni extends Ce{constructor(t=1,e=.4,i=12,n=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:i,tubularSegments:n,arc:r},i=Math.floor(i),n=Math.floor(n);const o=[],a=[],c=[],l=[],h=new A,u=new A,d=new A;for(let f=0;f<=i;f++)for(let g=0;g<=n;g++){const v=g/n*r,m=f/i*Math.PI*2;u.x=(t+e*Math.cos(m))*Math.cos(v),u.y=(t+e*Math.cos(m))*Math.sin(v),u.z=e*Math.sin(m),a.push(u.x,u.y,u.z),h.x=t*Math.cos(v),h.y=t*Math.sin(v),d.subVectors(u,h).normalize(),c.push(d.x,d.y,d.z),l.push(g/n),l.push(f/i)}for(let f=1;f<=i;f++)for(let g=1;g<=n;g++){const v=(n+1)*f+g-1,m=(n+1)*(f-1)+g-1,p=(n+1)*(f-1)+g,y=(n+1)*f+g;o.push(v,m,y),o.push(m,p,y)}this.setIndex(o),this.setAttribute("position",new ie(a,3)),this.setAttribute("normal",new ie(c,3)),this.setAttribute("uv",new ie(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ni(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}}class Qu extends me{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class kt extends pn{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Z(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Z(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=_c,this.normalScale=new it(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new gi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class td extends pn{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Nh,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class ed extends pn{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}class wr extends fe{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Z(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}}class id extends wr{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(fe.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Z(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}}const jr=new oe,dl=new A,fl=new A;class Sa{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new it(512,512),this.map=null,this.mapPass=null,this.matrix=new oe,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new va,this._frameExtents=new it(1,1),this._viewportCount=1,this._viewports=[new ae(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,i=this.matrix;dl.setFromMatrixPosition(t.matrixWorld),e.position.copy(dl),fl.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(fl),e.updateMatrixWorld(),jr.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(jr),i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(jr)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}class nd extends Sa{constructor(){super(new Ve(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1}updateMatrices(t){const e=this.camera,i=Kn*2*t.angle*this.focus,n=this.mapSize.width/this.mapSize.height,r=t.distance||e.far;(i!==e.fov||n!==e.aspect||r!==e.far)&&(e.fov=i,e.aspect=n,e.far=r,e.updateProjectionMatrix()),super.updateMatrices(t)}copy(t){return super.copy(t),this.focus=t.focus,this}}class zc extends wr{constructor(t,e,i=0,n=Math.PI/3,r=0,o=2){super(t,e),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(fe.DEFAULT_UP),this.updateMatrix(),this.target=new fe,this.distance=i,this.angle=n,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new nd}get power(){return this.intensity*Math.PI}set power(t){this.intensity=t/Math.PI}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.angle=t.angle,this.penumbra=t.penumbra,this.decay=t.decay,this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}const pl=new oe,ms=new A,Qr=new A;class sd extends Sa{constructor(){super(new Ve(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new it(4,2),this._viewportCount=6,this._viewports=[new ae(2,1,1,1),new ae(0,1,1,1),new ae(3,1,1,1),new ae(1,1,1,1),new ae(3,0,1,1),new ae(1,0,1,1)],this._cubeDirections=[new A(1,0,0),new A(-1,0,0),new A(0,0,1),new A(0,0,-1),new A(0,1,0),new A(0,-1,0)],this._cubeUps=[new A(0,1,0),new A(0,1,0),new A(0,1,0),new A(0,1,0),new A(0,0,1),new A(0,0,-1)]}updateMatrices(t,e=0){const i=this.camera,n=this.matrix,r=t.distance||i.far;r!==i.far&&(i.far=r,i.updateProjectionMatrix()),ms.setFromMatrixPosition(t.matrixWorld),i.position.copy(ms),Qr.copy(i.position),Qr.add(this._cubeDirections[e]),i.up.copy(this._cubeUps[e]),i.lookAt(Qr),i.updateMatrixWorld(),n.makeTranslation(-ms.x,-ms.y,-ms.z),pl.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),this._frustum.setFromProjectionMatrix(pl)}}class Jn extends wr{constructor(t,e,i=0,n=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=n,this.shadow=new sd}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}}class wa extends Cc{constructor(t=-1,e=1,i=1,n=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=n,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,n,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=n,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,n=(this.top+this.bottom)/2;let r=i-t,o=i+t,a=n+e,c=n-e;if(this.view!==null&&this.view.enabled){const l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=h*this.view.offsetY,c=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}class rd extends Sa{constructor(){super(new wa(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class to extends wr{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(fe.DEFAULT_UP),this.updateMatrix(),this.target=new fe,this.shadow=new rd}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}class od extends Ve{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}}class Bc{constructor(t=!0){this.autoStart=t,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=ml(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let t=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const e=ml();t=(e-this.oldTime)/1e3,this.oldTime=e,this.elapsedTime+=t}return t}}function ml(){return performance.now()}function gl(s,t,e,i){const n=ad(i);switch(e){case dc:return s*t;case pc:return s*t;case mc:return s*t*2;case ha:return s*t/n.components*n.byteLength;case ua:return s*t/n.components*n.byteLength;case gc:return s*t*2/n.components*n.byteLength;case da:return s*t*2/n.components*n.byteLength;case fc:return s*t*3/n.components*n.byteLength;case si:return s*t*4/n.components*n.byteLength;case fa:return s*t*4/n.components*n.byteLength;case lr:case cr:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case hr:case ur:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case Co:case Lo:return Math.max(s,16)*Math.max(t,8)/4;case Ro:case Po:return Math.max(s,8)*Math.max(t,8)/2;case Io:case Do:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case Uo:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case No:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case Oo:return Math.floor((s+4)/5)*Math.floor((t+3)/4)*16;case Fo:return Math.floor((s+4)/5)*Math.floor((t+4)/5)*16;case zo:return Math.floor((s+5)/6)*Math.floor((t+4)/5)*16;case Bo:return Math.floor((s+5)/6)*Math.floor((t+5)/6)*16;case ko:return Math.floor((s+7)/8)*Math.floor((t+4)/5)*16;case Ho:return Math.floor((s+7)/8)*Math.floor((t+5)/6)*16;case Go:return Math.floor((s+7)/8)*Math.floor((t+7)/8)*16;case Vo:return Math.floor((s+9)/10)*Math.floor((t+4)/5)*16;case Wo:return Math.floor((s+9)/10)*Math.floor((t+5)/6)*16;case Xo:return Math.floor((s+9)/10)*Math.floor((t+7)/8)*16;case qo:return Math.floor((s+9)/10)*Math.floor((t+9)/10)*16;case Yo:return Math.floor((s+11)/12)*Math.floor((t+9)/10)*16;case $o:return Math.floor((s+11)/12)*Math.floor((t+11)/12)*16;case dr:case Ko:case Zo:return Math.ceil(s/4)*Math.ceil(t/4)*16;case vc:case Jo:return Math.ceil(s/4)*Math.ceil(t/4)*8;case jo:case Qo:return Math.ceil(s/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function ad(s){switch(s){case Ui:case cc:return{byteLength:1,components:1};case Es:case hc:case Ci:return{byteLength:2,components:1};case la:case ca:return{byteLength:2,components:4};case un:case aa:case pi:return{byteLength:4,components:1};case uc:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${s}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:ra}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=ra);/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function kc(){let s=null,t=!1,e=null,i=null;function n(r,o){e(r,o),i=s.requestAnimationFrame(n)}return{start:function(){t!==!0&&e!==null&&(i=s.requestAnimationFrame(n),t=!0)},stop:function(){s.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){s=r}}}function ld(s){const t=new WeakMap;function e(a,c){const l=a.array,h=a.usage,u=l.byteLength,d=s.createBuffer();s.bindBuffer(c,d),s.bufferData(c,l,h),a.onUploadCallback();let f;if(l instanceof Float32Array)f=s.FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?f=s.HALF_FLOAT:f=s.UNSIGNED_SHORT;else if(l instanceof Int16Array)f=s.SHORT;else if(l instanceof Uint32Array)f=s.UNSIGNED_INT;else if(l instanceof Int32Array)f=s.INT;else if(l instanceof Int8Array)f=s.BYTE;else if(l instanceof Uint8Array)f=s.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)f=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:d,type:f,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:u}}function i(a,c,l){const h=c.array,u=c.updateRanges;if(s.bindBuffer(l,a),u.length===0)s.bufferSubData(l,0,h);else{u.sort((f,g)=>f.start-g.start);let d=0;for(let f=1;f<u.length;f++){const g=u[d],v=u[f];v.start<=g.start+g.count+1?g.count=Math.max(g.count,v.start+v.count-g.start):(++d,u[d]=v)}u.length=d+1;for(let f=0,g=u.length;f<g;f++){const v=u[f];s.bufferSubData(l,v.start*h.BYTES_PER_ELEMENT,h,v.start,v.count)}c.clearUpdateRanges()}c.onUploadCallback()}function n(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);const c=t.get(a);c&&(s.deleteBuffer(c.buffer),t.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const l=t.get(a);if(l===void 0)t.set(a,e(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(l.buffer,a,c),l.version=a.version}}return{get:n,remove:r,update:o}}var cd=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,hd=`#ifdef USE_ALPHAHASH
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
#endif`,ud=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,dd=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,fd=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,pd=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,md=`#ifdef USE_AOMAP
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
#endif`,gd=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,vd=`#ifdef USE_BATCHING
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
#endif`,_d=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,xd=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,yd=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Md=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Sd=`#ifdef USE_IRIDESCENCE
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
#endif`,wd=`#ifdef USE_BUMPMAP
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
#endif`,Ed=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,bd=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Td=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Ad=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Rd=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Cd=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Pd=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Ld=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Id=`#define PI 3.141592653589793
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
} // validated`,Dd=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Ud=`vec3 transformedNormal = objectNormal;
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
#endif`,Nd=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Od=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Fd=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,zd=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Bd="gl_FragColor = linearToOutputTexel( gl_FragColor );",kd=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Hd=`#ifdef USE_ENVMAP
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
#endif`,Gd=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Vd=`#ifdef USE_ENVMAP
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
#endif`,Wd=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Xd=`#ifdef USE_ENVMAP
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
#endif`,qd=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Yd=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,$d=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Kd=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Zd=`#ifdef USE_GRADIENTMAP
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
}`,Jd=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,jd=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Qd=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,tf=`uniform bool receiveShadow;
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
#endif`,ef=`#ifdef USE_ENVMAP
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
#endif`,nf=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,sf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,rf=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,of=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,af=`PhysicalMaterial material;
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
#endif`,lf=`struct PhysicalMaterial {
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
}`,cf=`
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
#endif`,hf=`#if defined( RE_IndirectDiffuse )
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
#endif`,uf=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,df=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,ff=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,pf=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,mf=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,gf=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,vf=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,_f=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,xf=`#if defined( USE_POINTS_UV )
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
#endif`,yf=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Mf=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Sf=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,wf=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Ef=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,bf=`#ifdef USE_MORPHTARGETS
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
#endif`,Tf=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Af=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Rf=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Cf=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Pf=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Lf=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,If=`#ifdef USE_NORMALMAP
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
#endif`,Df=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Uf=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Nf=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Of=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Ff=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,zf=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Bf=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,kf=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Hf=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Gf=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Vf=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Wf=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Xf=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,qf=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Yf=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,$f=`float getShadowMask() {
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
}`,Kf=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Zf=`#ifdef USE_SKINNING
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
#endif`,Jf=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,jf=`#ifdef USE_SKINNING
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
#endif`,Qf=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,tp=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,ep=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,ip=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,np=`#ifdef USE_TRANSMISSION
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
#endif`,sp=`#ifdef USE_TRANSMISSION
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
#endif`,rp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,op=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ap=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,lp=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const cp=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,hp=`uniform sampler2D t2D;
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
}`,up=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,dp=`#ifdef ENVMAP_TYPE_CUBE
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
}`,fp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,pp=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,mp=`#include <common>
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
}`,gp=`#if DEPTH_PACKING == 3200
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
}`,vp=`#define DISTANCE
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
}`,_p=`#define DISTANCE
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
}`,xp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,yp=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Mp=`uniform float scale;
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
}`,Sp=`uniform vec3 diffuse;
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
}`,wp=`#include <common>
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
}`,Ep=`uniform vec3 diffuse;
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
}`,bp=`#define LAMBERT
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
}`,Tp=`#define LAMBERT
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
}`,Ap=`#define MATCAP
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
}`,Rp=`#define MATCAP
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
}`,Cp=`#define NORMAL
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
}`,Pp=`#define NORMAL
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
}`,Lp=`#define PHONG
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
}`,Ip=`#define PHONG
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
}`,Dp=`#define STANDARD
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
}`,Up=`#define STANDARD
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
}`,Np=`#define TOON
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
}`,Op=`#define TOON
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
}`,Fp=`uniform float size;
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
}`,zp=`uniform vec3 diffuse;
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
}`,Bp=`#include <common>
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
}`,kp=`uniform vec3 color;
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
}`,Hp=`uniform float rotation;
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
}`,Gp=`uniform vec3 diffuse;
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
}`,zt={alphahash_fragment:cd,alphahash_pars_fragment:hd,alphamap_fragment:ud,alphamap_pars_fragment:dd,alphatest_fragment:fd,alphatest_pars_fragment:pd,aomap_fragment:md,aomap_pars_fragment:gd,batching_pars_vertex:vd,batching_vertex:_d,begin_vertex:xd,beginnormal_vertex:yd,bsdfs:Md,iridescence_fragment:Sd,bumpmap_pars_fragment:wd,clipping_planes_fragment:Ed,clipping_planes_pars_fragment:bd,clipping_planes_pars_vertex:Td,clipping_planes_vertex:Ad,color_fragment:Rd,color_pars_fragment:Cd,color_pars_vertex:Pd,color_vertex:Ld,common:Id,cube_uv_reflection_fragment:Dd,defaultnormal_vertex:Ud,displacementmap_pars_vertex:Nd,displacementmap_vertex:Od,emissivemap_fragment:Fd,emissivemap_pars_fragment:zd,colorspace_fragment:Bd,colorspace_pars_fragment:kd,envmap_fragment:Hd,envmap_common_pars_fragment:Gd,envmap_pars_fragment:Vd,envmap_pars_vertex:Wd,envmap_physical_pars_fragment:ef,envmap_vertex:Xd,fog_vertex:qd,fog_pars_vertex:Yd,fog_fragment:$d,fog_pars_fragment:Kd,gradientmap_pars_fragment:Zd,lightmap_pars_fragment:Jd,lights_lambert_fragment:jd,lights_lambert_pars_fragment:Qd,lights_pars_begin:tf,lights_toon_fragment:nf,lights_toon_pars_fragment:sf,lights_phong_fragment:rf,lights_phong_pars_fragment:of,lights_physical_fragment:af,lights_physical_pars_fragment:lf,lights_fragment_begin:cf,lights_fragment_maps:hf,lights_fragment_end:uf,logdepthbuf_fragment:df,logdepthbuf_pars_fragment:ff,logdepthbuf_pars_vertex:pf,logdepthbuf_vertex:mf,map_fragment:gf,map_pars_fragment:vf,map_particle_fragment:_f,map_particle_pars_fragment:xf,metalnessmap_fragment:yf,metalnessmap_pars_fragment:Mf,morphinstance_vertex:Sf,morphcolor_vertex:wf,morphnormal_vertex:Ef,morphtarget_pars_vertex:bf,morphtarget_vertex:Tf,normal_fragment_begin:Af,normal_fragment_maps:Rf,normal_pars_fragment:Cf,normal_pars_vertex:Pf,normal_vertex:Lf,normalmap_pars_fragment:If,clearcoat_normal_fragment_begin:Df,clearcoat_normal_fragment_maps:Uf,clearcoat_pars_fragment:Nf,iridescence_pars_fragment:Of,opaque_fragment:Ff,packing:zf,premultiplied_alpha_fragment:Bf,project_vertex:kf,dithering_fragment:Hf,dithering_pars_fragment:Gf,roughnessmap_fragment:Vf,roughnessmap_pars_fragment:Wf,shadowmap_pars_fragment:Xf,shadowmap_pars_vertex:qf,shadowmap_vertex:Yf,shadowmask_pars_fragment:$f,skinbase_vertex:Kf,skinning_pars_vertex:Zf,skinning_vertex:Jf,skinnormal_vertex:jf,specularmap_fragment:Qf,specularmap_pars_fragment:tp,tonemapping_fragment:ep,tonemapping_pars_fragment:ip,transmission_fragment:np,transmission_pars_fragment:sp,uv_pars_fragment:rp,uv_pars_vertex:op,uv_vertex:ap,worldpos_vertex:lp,background_vert:cp,background_frag:hp,backgroundCube_vert:up,backgroundCube_frag:dp,cube_vert:fp,cube_frag:pp,depth_vert:mp,depth_frag:gp,distanceRGBA_vert:vp,distanceRGBA_frag:_p,equirect_vert:xp,equirect_frag:yp,linedashed_vert:Mp,linedashed_frag:Sp,meshbasic_vert:wp,meshbasic_frag:Ep,meshlambert_vert:bp,meshlambert_frag:Tp,meshmatcap_vert:Ap,meshmatcap_frag:Rp,meshnormal_vert:Cp,meshnormal_frag:Pp,meshphong_vert:Lp,meshphong_frag:Ip,meshphysical_vert:Dp,meshphysical_frag:Up,meshtoon_vert:Np,meshtoon_frag:Op,points_vert:Fp,points_frag:zp,shadow_vert:Bp,shadow_frag:kp,sprite_vert:Hp,sprite_frag:Gp},rt={common:{diffuse:{value:new Z(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ot},alphaMap:{value:null},alphaMapTransform:{value:new Ot},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ot}},envmap:{envMap:{value:null},envMapRotation:{value:new Ot},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ot}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ot}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ot},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ot},normalScale:{value:new it(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ot},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ot}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ot}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ot}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Z(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Z(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ot},alphaTest:{value:0},uvTransform:{value:new Ot}},sprite:{diffuse:{value:new Z(16777215)},opacity:{value:1},center:{value:new it(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ot},alphaMap:{value:null},alphaMapTransform:{value:new Ot},alphaTest:{value:0}}},fi={basic:{uniforms:Be([rt.common,rt.specularmap,rt.envmap,rt.aomap,rt.lightmap,rt.fog]),vertexShader:zt.meshbasic_vert,fragmentShader:zt.meshbasic_frag},lambert:{uniforms:Be([rt.common,rt.specularmap,rt.envmap,rt.aomap,rt.lightmap,rt.emissivemap,rt.bumpmap,rt.normalmap,rt.displacementmap,rt.fog,rt.lights,{emissive:{value:new Z(0)}}]),vertexShader:zt.meshlambert_vert,fragmentShader:zt.meshlambert_frag},phong:{uniforms:Be([rt.common,rt.specularmap,rt.envmap,rt.aomap,rt.lightmap,rt.emissivemap,rt.bumpmap,rt.normalmap,rt.displacementmap,rt.fog,rt.lights,{emissive:{value:new Z(0)},specular:{value:new Z(1118481)},shininess:{value:30}}]),vertexShader:zt.meshphong_vert,fragmentShader:zt.meshphong_frag},standard:{uniforms:Be([rt.common,rt.envmap,rt.aomap,rt.lightmap,rt.emissivemap,rt.bumpmap,rt.normalmap,rt.displacementmap,rt.roughnessmap,rt.metalnessmap,rt.fog,rt.lights,{emissive:{value:new Z(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:zt.meshphysical_vert,fragmentShader:zt.meshphysical_frag},toon:{uniforms:Be([rt.common,rt.aomap,rt.lightmap,rt.emissivemap,rt.bumpmap,rt.normalmap,rt.displacementmap,rt.gradientmap,rt.fog,rt.lights,{emissive:{value:new Z(0)}}]),vertexShader:zt.meshtoon_vert,fragmentShader:zt.meshtoon_frag},matcap:{uniforms:Be([rt.common,rt.bumpmap,rt.normalmap,rt.displacementmap,rt.fog,{matcap:{value:null}}]),vertexShader:zt.meshmatcap_vert,fragmentShader:zt.meshmatcap_frag},points:{uniforms:Be([rt.points,rt.fog]),vertexShader:zt.points_vert,fragmentShader:zt.points_frag},dashed:{uniforms:Be([rt.common,rt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:zt.linedashed_vert,fragmentShader:zt.linedashed_frag},depth:{uniforms:Be([rt.common,rt.displacementmap]),vertexShader:zt.depth_vert,fragmentShader:zt.depth_frag},normal:{uniforms:Be([rt.common,rt.bumpmap,rt.normalmap,rt.displacementmap,{opacity:{value:1}}]),vertexShader:zt.meshnormal_vert,fragmentShader:zt.meshnormal_frag},sprite:{uniforms:Be([rt.sprite,rt.fog]),vertexShader:zt.sprite_vert,fragmentShader:zt.sprite_frag},background:{uniforms:{uvTransform:{value:new Ot},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:zt.background_vert,fragmentShader:zt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ot}},vertexShader:zt.backgroundCube_vert,fragmentShader:zt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:zt.cube_vert,fragmentShader:zt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:zt.equirect_vert,fragmentShader:zt.equirect_frag},distanceRGBA:{uniforms:Be([rt.common,rt.displacementmap,{referencePosition:{value:new A},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:zt.distanceRGBA_vert,fragmentShader:zt.distanceRGBA_frag},shadow:{uniforms:Be([rt.lights,rt.fog,{color:{value:new Z(0)},opacity:{value:1}}]),vertexShader:zt.shadow_vert,fragmentShader:zt.shadow_frag}};fi.physical={uniforms:Be([fi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ot},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ot},clearcoatNormalScale:{value:new it(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ot},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ot},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ot},sheen:{value:0},sheenColor:{value:new Z(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ot},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ot},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ot},transmissionSamplerSize:{value:new it},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ot},attenuationDistance:{value:0},attenuationColor:{value:new Z(0)},specularColor:{value:new Z(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ot},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ot},anisotropyVector:{value:new it},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ot}}]),vertexShader:zt.meshphysical_vert,fragmentShader:zt.meshphysical_frag};const nr={r:0,b:0,g:0},Qi=new gi,Vp=new oe;function Wp(s,t,e,i,n,r,o){const a=new Z(0);let c=r===!0?0:1,l,h,u=null,d=0,f=null;function g(M){let _=M.isScene===!0?M.background:null;return _&&_.isTexture&&(_=(M.backgroundBlurriness>0?e:t).get(_)),_}function v(M){let _=!1;const C=g(M);C===null?p(a,c):C&&C.isColor&&(p(C,1),_=!0);const b=s.xr.getEnvironmentBlendMode();b==="additive"?i.buffers.color.setClear(0,0,0,1,o):b==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,o),(s.autoClear||_)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function m(M,_){const C=g(_);C&&(C.isCubeTexture||C.mapping===yr)?(h===void 0&&(h=new j(new nt(1,1,1),new me({name:"BackgroundCubeMaterial",uniforms:Zn(fi.backgroundCube.uniforms),vertexShader:fi.backgroundCube.vertexShader,fragmentShader:fi.backgroundCube.fragmentShader,side:Te,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(b,T,P){this.matrixWorld.copyPosition(P.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(h)),Qi.copy(_.backgroundRotation),Qi.x*=-1,Qi.y*=-1,Qi.z*=-1,C.isCubeTexture&&C.isRenderTargetTexture===!1&&(Qi.y*=-1,Qi.z*=-1),h.material.uniforms.envMap.value=C,h.material.uniforms.flipEnvMap.value=C.isCubeTexture&&C.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=_.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(Vp.makeRotationFromEuler(Qi)),h.material.toneMapped=Jt.getTransfer(C.colorSpace)!==se,(u!==C||d!==C.version||f!==s.toneMapping)&&(h.material.needsUpdate=!0,u=C,d=C.version,f=s.toneMapping),h.layers.enableAll(),M.unshift(h,h.geometry,h.material,0,0,null)):C&&C.isTexture&&(l===void 0&&(l=new j(new dn(2,2),new me({name:"BackgroundMaterial",uniforms:Zn(fi.background.uniforms),vertexShader:fi.background.vertexShader,fragmentShader:fi.background.fragmentShader,side:Di,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=C,l.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,l.material.toneMapped=Jt.getTransfer(C.colorSpace)!==se,C.matrixAutoUpdate===!0&&C.updateMatrix(),l.material.uniforms.uvTransform.value.copy(C.matrix),(u!==C||d!==C.version||f!==s.toneMapping)&&(l.material.needsUpdate=!0,u=C,d=C.version,f=s.toneMapping),l.layers.enableAll(),M.unshift(l,l.geometry,l.material,0,0,null))}function p(M,_){M.getRGB(nr,Rc(s)),i.buffers.color.setClear(nr.r,nr.g,nr.b,_,o)}function y(){h!==void 0&&(h.geometry.dispose(),h.material.dispose()),l!==void 0&&(l.geometry.dispose(),l.material.dispose())}return{getClearColor:function(){return a},setClearColor:function(M,_=1){a.set(M),c=_,p(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(M){c=M,p(a,c)},render:v,addToRenderList:m,dispose:y}}function Xp(s,t){const e=s.getParameter(s.MAX_VERTEX_ATTRIBS),i={},n=d(null);let r=n,o=!1;function a(x,L,O,z,H){let X=!1;const W=u(z,O,L);r!==W&&(r=W,l(r.object)),X=f(x,z,O,H),X&&g(x,z,O,H),H!==null&&t.update(H,s.ELEMENT_ARRAY_BUFFER),(X||o)&&(o=!1,_(x,L,O,z),H!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,t.get(H).buffer))}function c(){return s.createVertexArray()}function l(x){return s.bindVertexArray(x)}function h(x){return s.deleteVertexArray(x)}function u(x,L,O){const z=O.wireframe===!0;let H=i[x.id];H===void 0&&(H={},i[x.id]=H);let X=H[L.id];X===void 0&&(X={},H[L.id]=X);let W=X[z];return W===void 0&&(W=d(c()),X[z]=W),W}function d(x){const L=[],O=[],z=[];for(let H=0;H<e;H++)L[H]=0,O[H]=0,z[H]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:L,enabledAttributes:O,attributeDivisors:z,object:x,attributes:{},index:null}}function f(x,L,O,z){const H=r.attributes,X=L.attributes;let W=0;const J=O.getAttributes();for(const G in J)if(J[G].location>=0){const pt=H[G];let St=X[G];if(St===void 0&&(G==="instanceMatrix"&&x.instanceMatrix&&(St=x.instanceMatrix),G==="instanceColor"&&x.instanceColor&&(St=x.instanceColor)),pt===void 0||pt.attribute!==St||St&&pt.data!==St.data)return!0;W++}return r.attributesNum!==W||r.index!==z}function g(x,L,O,z){const H={},X=L.attributes;let W=0;const J=O.getAttributes();for(const G in J)if(J[G].location>=0){let pt=X[G];pt===void 0&&(G==="instanceMatrix"&&x.instanceMatrix&&(pt=x.instanceMatrix),G==="instanceColor"&&x.instanceColor&&(pt=x.instanceColor));const St={};St.attribute=pt,pt&&pt.data&&(St.data=pt.data),H[G]=St,W++}r.attributes=H,r.attributesNum=W,r.index=z}function v(){const x=r.newAttributes;for(let L=0,O=x.length;L<O;L++)x[L]=0}function m(x){p(x,0)}function p(x,L){const O=r.newAttributes,z=r.enabledAttributes,H=r.attributeDivisors;O[x]=1,z[x]===0&&(s.enableVertexAttribArray(x),z[x]=1),H[x]!==L&&(s.vertexAttribDivisor(x,L),H[x]=L)}function y(){const x=r.newAttributes,L=r.enabledAttributes;for(let O=0,z=L.length;O<z;O++)L[O]!==x[O]&&(s.disableVertexAttribArray(O),L[O]=0)}function M(x,L,O,z,H,X,W){W===!0?s.vertexAttribIPointer(x,L,O,H,X):s.vertexAttribPointer(x,L,O,z,H,X)}function _(x,L,O,z){v();const H=z.attributes,X=O.getAttributes(),W=L.defaultAttributeValues;for(const J in X){const G=X[J];if(G.location>=0){let ot=H[J];if(ot===void 0&&(J==="instanceMatrix"&&x.instanceMatrix&&(ot=x.instanceMatrix),J==="instanceColor"&&x.instanceColor&&(ot=x.instanceColor)),ot!==void 0){const pt=ot.normalized,St=ot.itemSize,Ht=t.get(ot);if(Ht===void 0)continue;const le=Ht.buffer,Y=Ht.type,st=Ht.bytesPerElement,xt=Y===s.INT||Y===s.UNSIGNED_INT||ot.gpuType===aa;if(ot.isInterleavedBufferAttribute){const ct=ot.data,At=ct.stride,Lt=ot.offset;if(ct.isInstancedInterleavedBuffer){for(let Gt=0;Gt<G.locationSize;Gt++)p(G.location+Gt,ct.meshPerAttribute);x.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=ct.meshPerAttribute*ct.count)}else for(let Gt=0;Gt<G.locationSize;Gt++)m(G.location+Gt);s.bindBuffer(s.ARRAY_BUFFER,le);for(let Gt=0;Gt<G.locationSize;Gt++)M(G.location+Gt,St/G.locationSize,Y,pt,At*st,(Lt+St/G.locationSize*Gt)*st,xt)}else{if(ot.isInstancedBufferAttribute){for(let ct=0;ct<G.locationSize;ct++)p(G.location+ct,ot.meshPerAttribute);x.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=ot.meshPerAttribute*ot.count)}else for(let ct=0;ct<G.locationSize;ct++)m(G.location+ct);s.bindBuffer(s.ARRAY_BUFFER,le);for(let ct=0;ct<G.locationSize;ct++)M(G.location+ct,St/G.locationSize,Y,pt,St*st,St/G.locationSize*ct*st,xt)}}else if(W!==void 0){const pt=W[J];if(pt!==void 0)switch(pt.length){case 2:s.vertexAttrib2fv(G.location,pt);break;case 3:s.vertexAttrib3fv(G.location,pt);break;case 4:s.vertexAttrib4fv(G.location,pt);break;default:s.vertexAttrib1fv(G.location,pt)}}}}y()}function C(){P();for(const x in i){const L=i[x];for(const O in L){const z=L[O];for(const H in z)h(z[H].object),delete z[H];delete L[O]}delete i[x]}}function b(x){if(i[x.id]===void 0)return;const L=i[x.id];for(const O in L){const z=L[O];for(const H in z)h(z[H].object),delete z[H];delete L[O]}delete i[x.id]}function T(x){for(const L in i){const O=i[L];if(O[x.id]===void 0)continue;const z=O[x.id];for(const H in z)h(z[H].object),delete z[H];delete O[x.id]}}function P(){w(),o=!0,r!==n&&(r=n,l(r.object))}function w(){n.geometry=null,n.program=null,n.wireframe=!1}return{setup:a,reset:P,resetDefaultState:w,dispose:C,releaseStatesOfGeometry:b,releaseStatesOfProgram:T,initAttributes:v,enableAttribute:m,disableUnusedAttributes:y}}function qp(s,t,e){let i;function n(l){i=l}function r(l,h){s.drawArrays(i,l,h),e.update(h,i,1)}function o(l,h,u){u!==0&&(s.drawArraysInstanced(i,l,h,u),e.update(h,i,u))}function a(l,h,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,h,0,u);let f=0;for(let g=0;g<u;g++)f+=h[g];e.update(f,i,1)}function c(l,h,u,d){if(u===0)return;const f=t.get("WEBGL_multi_draw");if(f===null)for(let g=0;g<l.length;g++)o(l[g],h[g],d[g]);else{f.multiDrawArraysInstancedWEBGL(i,l,0,h,0,d,0,u);let g=0;for(let v=0;v<u;v++)g+=h[v]*d[v];e.update(g,i,1)}}this.setMode=n,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function Yp(s,t,e,i){let n;function r(){if(n!==void 0)return n;if(t.has("EXT_texture_filter_anisotropic")===!0){const T=t.get("EXT_texture_filter_anisotropic");n=s.getParameter(T.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else n=0;return n}function o(T){return!(T!==si&&i.convert(T)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(T){const P=T===Ci&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(T!==Ui&&i.convert(T)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE)&&T!==pi&&!P)}function c(T){if(T==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";T="mediump"}return T==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp";const h=c(l);h!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);const u=e.logarithmicDepthBuffer===!0,d=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),f=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),g=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=s.getParameter(s.MAX_TEXTURE_SIZE),m=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),p=s.getParameter(s.MAX_VERTEX_ATTRIBS),y=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),M=s.getParameter(s.MAX_VARYING_VECTORS),_=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),C=g>0,b=s.getParameter(s.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:u,reverseDepthBuffer:d,maxTextures:f,maxVertexTextures:g,maxTextureSize:v,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:y,maxVaryings:M,maxFragmentUniforms:_,vertexTextures:C,maxSamples:b}}function $p(s){const t=this;let e=null,i=0,n=!1,r=!1;const o=new en,a=new Ot,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){const f=u.length!==0||d||i!==0||n;return n=d,i=u.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){e=h(u,d,0)},this.setState=function(u,d,f){const g=u.clippingPlanes,v=u.clipIntersection,m=u.clipShadows,p=s.get(u);if(!n||g===null||g.length===0||r&&!m)r?h(null):l();else{const y=r?0:i,M=y*4;let _=p.clippingState||null;c.value=_,_=h(g,d,M,f);for(let C=0;C!==M;++C)_[C]=e[C];p.clippingState=_,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=y}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function h(u,d,f,g){const v=u!==null?u.length:0;let m=null;if(v!==0){if(m=c.value,g!==!0||m===null){const p=f+v*4,y=d.matrixWorldInverse;a.getNormalMatrix(y),(m===null||m.length<p)&&(m=new Float32Array(p));for(let M=0,_=f;M!==v;++M,_+=4)o.copy(u[M]).applyMatrix4(y,a),o.normal.toArray(m,_),m[_+3]=o.constant}c.value=m,c.needsUpdate=!0}return t.numPlanes=v,t.numIntersection=0,m}}function Kp(s){let t=new WeakMap;function e(o,a){return a===bo?o.mapping=Wn:a===To&&(o.mapping=Xn),o}function i(o){if(o&&o.isTexture){const a=o.mapping;if(a===bo||a===To)if(t.has(o)){const c=t.get(o).texture;return e(c,o.mapping)}else{const c=o.image;if(c&&c.height>0){const l=new Lu(c.height);return l.fromEquirectangularTexture(s,o),t.set(o,l),o.addEventListener("dispose",n),e(l.texture,o.mapping)}else return null}}return o}function n(o){const a=o.target;a.removeEventListener("dispose",n);const c=t.get(a);c!==void 0&&(t.delete(a),c.dispose())}function r(){t=new WeakMap}return{get:i,dispose:r}}const Fn=4,vl=[.125,.215,.35,.446,.526,.582],on=20,eo=new wa,_l=new Z;let io=null,no=0,so=0,ro=!1;const nn=(1+Math.sqrt(5))/2,Un=1/nn,xl=[new A(-nn,Un,0),new A(nn,Un,0),new A(-Un,0,nn),new A(Un,0,nn),new A(0,nn,-Un),new A(0,nn,Un),new A(-1,1,-1),new A(1,1,-1),new A(-1,1,1),new A(1,1,1)];class ia{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,i=.1,n=100){io=this._renderer.getRenderTarget(),no=this._renderer.getActiveCubeFace(),so=this._renderer.getActiveMipmapLevel(),ro=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,i,n,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Sl(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Ml(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(io,no,so),this._renderer.xr.enabled=ro,t.scissorTest=!1,sr(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Wn||t.mapping===Xn?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),io=this._renderer.getRenderTarget(),no=this._renderer.getActiveCubeFace(),so=this._renderer.getActiveMipmapLevel(),ro=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const i=e||this._allocateTargets();return this._textureToCubeUV(t,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,i={magFilter:ui,minFilter:ui,generateMipmaps:!1,type:Ci,format:si,colorSpace:$n,depthBuffer:!1},n=yl(t,e,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=yl(t,e,i);const{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Zp(r)),this._blurMaterial=Jp(r,t,e)}return n}_compileMaterial(t){const e=new j(this._lodPlanes[0],t);this._renderer.compile(e,eo)}_sceneToCubeUV(t,e,i,n){const a=new Ve(90,1,e,i),c=[1,-1,1,1,1,1],l=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,d=h.toneMapping;h.getClearColor(_l),h.toneMapping=qi,h.autoClear=!1;const f=new Ut({name:"PMREM.Background",side:Te,depthWrite:!1,depthTest:!1}),g=new j(new nt,f);let v=!1;const m=t.background;m?m.isColor&&(f.color.copy(m),t.background=null,v=!0):(f.color.copy(_l),v=!0);for(let p=0;p<6;p++){const y=p%3;y===0?(a.up.set(0,c[p],0),a.lookAt(l[p],0,0)):y===1?(a.up.set(0,0,c[p]),a.lookAt(0,l[p],0)):(a.up.set(0,c[p],0),a.lookAt(0,0,l[p]));const M=this._cubeSize;sr(n,y*M,p>2?M:0,M,M),h.setRenderTarget(n),v&&h.render(g,a),h.render(t,a)}g.geometry.dispose(),g.material.dispose(),h.toneMapping=d,h.autoClear=u,t.background=m}_textureToCubeUV(t,e){const i=this._renderer,n=t.mapping===Wn||t.mapping===Xn;n?(this._cubemapMaterial===null&&(this._cubemapMaterial=Sl()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Ml());const r=n?this._cubemapMaterial:this._equirectMaterial,o=new j(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;const c=this._cubeSize;sr(e,0,0,3*c,2*c),i.setRenderTarget(e),i.render(o,eo)}_applyPMREM(t){const e=this._renderer,i=e.autoClear;e.autoClear=!1;const n=this._lodPlanes.length;for(let r=1;r<n;r++){const o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=xl[(n-r-1)%xl.length];this._blur(t,r-1,r,o,a)}e.autoClear=i}_blur(t,e,i,n,r){const o=this._pingPongRenderTarget;this._halfBlur(t,o,e,i,n,"latitudinal",r),this._halfBlur(o,t,i,i,n,"longitudinal",r)}_halfBlur(t,e,i,n,r,o,a){const c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const h=3,u=new j(this._lodPlanes[n],l),d=l.uniforms,f=this._sizeLods[i]-1,g=isFinite(r)?Math.PI/(2*f):2*Math.PI/(2*on-1),v=r/g,m=isFinite(r)?1+Math.floor(h*v):on;m>on&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${on}`);const p=[];let y=0;for(let T=0;T<on;++T){const P=T/v,w=Math.exp(-P*P/2);p.push(w),T===0?y+=w:T<m&&(y+=2*w)}for(let T=0;T<p.length;T++)p[T]=p[T]/y;d.envMap.value=t.texture,d.samples.value=m,d.weights.value=p,d.latitudinal.value=o==="latitudinal",a&&(d.poleAxis.value=a);const{_lodMax:M}=this;d.dTheta.value=g,d.mipInt.value=M-i;const _=this._sizeLods[n],C=3*_*(n>M-Fn?n-M+Fn:0),b=4*(this._cubeSize-_);sr(e,C,b,3*_,2*_),c.setRenderTarget(e),c.render(u,eo)}}function Zp(s){const t=[],e=[],i=[];let n=s;const r=s-Fn+1+vl.length;for(let o=0;o<r;o++){const a=Math.pow(2,n);e.push(a);let c=1/a;o>s-Fn?c=vl[o-s+Fn-1]:o===0&&(c=0),i.push(c);const l=1/(a-2),h=-l,u=1+l,d=[h,h,u,h,u,u,h,h,u,u,h,u],f=6,g=6,v=3,m=2,p=1,y=new Float32Array(v*g*f),M=new Float32Array(m*g*f),_=new Float32Array(p*g*f);for(let b=0;b<f;b++){const T=b%3*2/3-1,P=b>2?0:-1,w=[T,P,0,T+2/3,P,0,T+2/3,P+1,0,T,P,0,T+2/3,P+1,0,T,P+1,0];y.set(w,v*g*b),M.set(d,m*g*b);const x=[b,b,b,b,b,b];_.set(x,p*g*b)}const C=new Ce;C.setAttribute("position",new ye(y,v)),C.setAttribute("uv",new ye(M,m)),C.setAttribute("faceIndex",new ye(_,p)),t.push(C),n>Fn&&n--}return{lodPlanes:t,sizeLods:e,sigmas:i}}function yl(s,t,e){const i=new di(s,t,e);return i.texture.mapping=yr,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function sr(s,t,e,i,n){s.viewport.set(t,e,i,n),s.scissor.set(t,e,i,n)}function Jp(s,t,e){const i=new Float32Array(on),n=new A(0,1,0);return new me({name:"SphericalGaussianBlur",defines:{n:on,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:n}},vertexShader:Ea(),fragmentShader:`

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
		`,blending:Ri,depthTest:!1,depthWrite:!1})}function Ml(){return new me({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Ea(),fragmentShader:`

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
		`,blending:Ri,depthTest:!1,depthWrite:!1})}function Sl(){return new me({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Ea(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Ri,depthTest:!1,depthWrite:!1})}function Ea(){return`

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
	`}function jp(s){let t=new WeakMap,e=null;function i(a){if(a&&a.isTexture){const c=a.mapping,l=c===bo||c===To,h=c===Wn||c===Xn;if(l||h){let u=t.get(a);const d=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==d)return e===null&&(e=new ia(s)),u=l?e.fromEquirectangular(a,u):e.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),u.texture;if(u!==void 0)return u.texture;{const f=a.image;return l&&f&&f.height>0||h&&f&&n(f)?(e===null&&(e=new ia(s)),u=l?e.fromEquirectangular(a):e.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),a.addEventListener("dispose",r),u.texture):null}}}return a}function n(a){let c=0;const l=6;for(let h=0;h<l;h++)a[h]!==void 0&&c++;return c===l}function r(a){const c=a.target;c.removeEventListener("dispose",r);const l=t.get(c);l!==void 0&&(t.delete(c),l.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:i,dispose:o}}function Qp(s){const t={};function e(i){if(t[i]!==void 0)return t[i];let n;switch(i){case"WEBGL_depth_texture":n=s.getExtension("WEBGL_depth_texture")||s.getExtension("MOZ_WEBGL_depth_texture")||s.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":n=s.getExtension("EXT_texture_filter_anisotropic")||s.getExtension("MOZ_EXT_texture_filter_anisotropic")||s.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":n=s.getExtension("WEBGL_compressed_texture_s3tc")||s.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":n=s.getExtension("WEBGL_compressed_texture_pvrtc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:n=s.getExtension(i)}return t[i]=n,n}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){const n=e(i);return n===null&&On("THREE.WebGLRenderer: "+i+" extension not supported."),n}}}function tm(s,t,e,i){const n={},r=new WeakMap;function o(u){const d=u.target;d.index!==null&&t.remove(d.index);for(const g in d.attributes)t.remove(d.attributes[g]);d.removeEventListener("dispose",o),delete n[d.id];const f=r.get(d);f&&(t.remove(f),r.delete(d)),i.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,e.memory.geometries--}function a(u,d){return n[d.id]===!0||(d.addEventListener("dispose",o),n[d.id]=!0,e.memory.geometries++),d}function c(u){const d=u.attributes;for(const f in d)t.update(d[f],s.ARRAY_BUFFER)}function l(u){const d=[],f=u.index,g=u.attributes.position;let v=0;if(f!==null){const y=f.array;v=f.version;for(let M=0,_=y.length;M<_;M+=3){const C=y[M+0],b=y[M+1],T=y[M+2];d.push(C,b,b,T,T,C)}}else if(g!==void 0){const y=g.array;v=g.version;for(let M=0,_=y.length/3-1;M<_;M+=3){const C=M+0,b=M+1,T=M+2;d.push(C,b,b,T,T,C)}}else return;const m=new(yc(d)?Ac:Tc)(d,1);m.version=v;const p=r.get(u);p&&t.remove(p),r.set(u,m)}function h(u){const d=r.get(u);if(d){const f=u.index;f!==null&&d.version<f.version&&l(u)}else l(u);return r.get(u)}return{get:a,update:c,getWireframeAttribute:h}}function em(s,t,e){let i;function n(d){i=d}let r,o;function a(d){r=d.type,o=d.bytesPerElement}function c(d,f){s.drawElements(i,f,r,d*o),e.update(f,i,1)}function l(d,f,g){g!==0&&(s.drawElementsInstanced(i,f,r,d*o,g),e.update(f,i,g))}function h(d,f,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,f,0,r,d,0,g);let m=0;for(let p=0;p<g;p++)m+=f[p];e.update(m,i,1)}function u(d,f,g,v){if(g===0)return;const m=t.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<d.length;p++)l(d[p]/o,f[p],v[p]);else{m.multiDrawElementsInstancedWEBGL(i,f,0,r,d,0,v,0,g);let p=0;for(let y=0;y<g;y++)p+=f[y]*v[y];e.update(p,i,1)}}this.setMode=n,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function im(s){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,a){switch(e.calls++,o){case s.TRIANGLES:e.triangles+=a*(r/3);break;case s.LINES:e.lines+=a*(r/2);break;case s.LINE_STRIP:e.lines+=a*(r-1);break;case s.LINE_LOOP:e.lines+=a*r;break;case s.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function n(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:n,update:i}}function nm(s,t,e){const i=new WeakMap,n=new ae;function r(o,a,c){const l=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0;let d=i.get(a);if(d===void 0||d.count!==u){let x=function(){P.dispose(),i.delete(a),a.removeEventListener("dispose",x)};var f=x;d!==void 0&&d.texture.dispose();const g=a.morphAttributes.position!==void 0,v=a.morphAttributes.normal!==void 0,m=a.morphAttributes.color!==void 0,p=a.morphAttributes.position||[],y=a.morphAttributes.normal||[],M=a.morphAttributes.color||[];let _=0;g===!0&&(_=1),v===!0&&(_=2),m===!0&&(_=3);let C=a.attributes.position.count*_,b=1;C>t.maxTextureSize&&(b=Math.ceil(C/t.maxTextureSize),C=t.maxTextureSize);const T=new Float32Array(C*b*4*u),P=new Sc(T,C,b,u);P.type=pi,P.needsUpdate=!0;const w=_*4;for(let L=0;L<u;L++){const O=p[L],z=y[L],H=M[L],X=C*b*4*L;for(let W=0;W<O.count;W++){const J=W*w;g===!0&&(n.fromBufferAttribute(O,W),T[X+J+0]=n.x,T[X+J+1]=n.y,T[X+J+2]=n.z,T[X+J+3]=0),v===!0&&(n.fromBufferAttribute(z,W),T[X+J+4]=n.x,T[X+J+5]=n.y,T[X+J+6]=n.z,T[X+J+7]=0),m===!0&&(n.fromBufferAttribute(H,W),T[X+J+8]=n.x,T[X+J+9]=n.y,T[X+J+10]=n.z,T[X+J+11]=H.itemSize===4?n.w:1)}}d={count:u,texture:P,size:new it(C,b)},i.set(a,d),a.addEventListener("dispose",x)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(s,"morphTexture",o.morphTexture,e);else{let g=0;for(let m=0;m<l.length;m++)g+=l[m];const v=a.morphTargetsRelative?1:1-g;c.getUniforms().setValue(s,"morphTargetBaseInfluence",v),c.getUniforms().setValue(s,"morphTargetInfluences",l)}c.getUniforms().setValue(s,"morphTargetsTexture",d.texture,e),c.getUniforms().setValue(s,"morphTargetsTextureSize",d.size)}return{update:r}}function sm(s,t,e,i){let n=new WeakMap;function r(c){const l=i.render.frame,h=c.geometry,u=t.get(c,h);if(n.get(u)!==l&&(t.update(u),n.set(u,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),n.get(c)!==l&&(e.update(c.instanceMatrix,s.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,s.ARRAY_BUFFER),n.set(c,l))),c.isSkinnedMesh){const d=c.skeleton;n.get(d)!==l&&(d.update(),n.set(d,l))}return u}function o(){n=new WeakMap}function a(c){const l=c.target;l.removeEventListener("dispose",a),e.remove(l.instanceMatrix),l.instanceColor!==null&&e.remove(l.instanceColor)}return{update:r,dispose:o}}const Hc=new Oe,wl=new Dc(1,1),Gc=new Sc,Vc=new gu,Wc=new ma,El=[],bl=[],Tl=new Float32Array(16),Al=new Float32Array(9),Rl=new Float32Array(4);function ns(s,t,e){const i=s[0];if(i<=0||i>0)return s;const n=t*e;let r=El[n];if(r===void 0&&(r=new Float32Array(n),El[n]=r),t!==0){i.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,s[o].toArray(r,a)}return r}function Ae(s,t){if(s.length!==t.length)return!1;for(let e=0,i=s.length;e<i;e++)if(s[e]!==t[e])return!1;return!0}function Re(s,t){for(let e=0,i=t.length;e<i;e++)s[e]=t[e]}function Er(s,t){let e=bl[t];e===void 0&&(e=new Int32Array(t),bl[t]=e);for(let i=0;i!==t;++i)e[i]=s.allocateTextureUnit();return e}function rm(s,t){const e=this.cache;e[0]!==t&&(s.uniform1f(this.addr,t),e[0]=t)}function om(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ae(e,t))return;s.uniform2fv(this.addr,t),Re(e,t)}}function am(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(s.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Ae(e,t))return;s.uniform3fv(this.addr,t),Re(e,t)}}function lm(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ae(e,t))return;s.uniform4fv(this.addr,t),Re(e,t)}}function cm(s,t){const e=this.cache,i=t.elements;if(i===void 0){if(Ae(e,t))return;s.uniformMatrix2fv(this.addr,!1,t),Re(e,t)}else{if(Ae(e,i))return;Rl.set(i),s.uniformMatrix2fv(this.addr,!1,Rl),Re(e,i)}}function hm(s,t){const e=this.cache,i=t.elements;if(i===void 0){if(Ae(e,t))return;s.uniformMatrix3fv(this.addr,!1,t),Re(e,t)}else{if(Ae(e,i))return;Al.set(i),s.uniformMatrix3fv(this.addr,!1,Al),Re(e,i)}}function um(s,t){const e=this.cache,i=t.elements;if(i===void 0){if(Ae(e,t))return;s.uniformMatrix4fv(this.addr,!1,t),Re(e,t)}else{if(Ae(e,i))return;Tl.set(i),s.uniformMatrix4fv(this.addr,!1,Tl),Re(e,i)}}function dm(s,t){const e=this.cache;e[0]!==t&&(s.uniform1i(this.addr,t),e[0]=t)}function fm(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ae(e,t))return;s.uniform2iv(this.addr,t),Re(e,t)}}function pm(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ae(e,t))return;s.uniform3iv(this.addr,t),Re(e,t)}}function mm(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ae(e,t))return;s.uniform4iv(this.addr,t),Re(e,t)}}function gm(s,t){const e=this.cache;e[0]!==t&&(s.uniform1ui(this.addr,t),e[0]=t)}function vm(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ae(e,t))return;s.uniform2uiv(this.addr,t),Re(e,t)}}function _m(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ae(e,t))return;s.uniform3uiv(this.addr,t),Re(e,t)}}function xm(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ae(e,t))return;s.uniform4uiv(this.addr,t),Re(e,t)}}function ym(s,t,e){const i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n);let r;this.type===s.SAMPLER_2D_SHADOW?(wl.compareFunction=xc,r=wl):r=Hc,e.setTexture2D(t||r,n)}function Mm(s,t,e){const i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n),e.setTexture3D(t||Vc,n)}function Sm(s,t,e){const i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n),e.setTextureCube(t||Wc,n)}function wm(s,t,e){const i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n),e.setTexture2DArray(t||Gc,n)}function Em(s){switch(s){case 5126:return rm;case 35664:return om;case 35665:return am;case 35666:return lm;case 35674:return cm;case 35675:return hm;case 35676:return um;case 5124:case 35670:return dm;case 35667:case 35671:return fm;case 35668:case 35672:return pm;case 35669:case 35673:return mm;case 5125:return gm;case 36294:return vm;case 36295:return _m;case 36296:return xm;case 35678:case 36198:case 36298:case 36306:case 35682:return ym;case 35679:case 36299:case 36307:return Mm;case 35680:case 36300:case 36308:case 36293:return Sm;case 36289:case 36303:case 36311:case 36292:return wm}}function bm(s,t){s.uniform1fv(this.addr,t)}function Tm(s,t){const e=ns(t,this.size,2);s.uniform2fv(this.addr,e)}function Am(s,t){const e=ns(t,this.size,3);s.uniform3fv(this.addr,e)}function Rm(s,t){const e=ns(t,this.size,4);s.uniform4fv(this.addr,e)}function Cm(s,t){const e=ns(t,this.size,4);s.uniformMatrix2fv(this.addr,!1,e)}function Pm(s,t){const e=ns(t,this.size,9);s.uniformMatrix3fv(this.addr,!1,e)}function Lm(s,t){const e=ns(t,this.size,16);s.uniformMatrix4fv(this.addr,!1,e)}function Im(s,t){s.uniform1iv(this.addr,t)}function Dm(s,t){s.uniform2iv(this.addr,t)}function Um(s,t){s.uniform3iv(this.addr,t)}function Nm(s,t){s.uniform4iv(this.addr,t)}function Om(s,t){s.uniform1uiv(this.addr,t)}function Fm(s,t){s.uniform2uiv(this.addr,t)}function zm(s,t){s.uniform3uiv(this.addr,t)}function Bm(s,t){s.uniform4uiv(this.addr,t)}function km(s,t,e){const i=this.cache,n=t.length,r=Er(e,n);Ae(i,r)||(s.uniform1iv(this.addr,r),Re(i,r));for(let o=0;o!==n;++o)e.setTexture2D(t[o]||Hc,r[o])}function Hm(s,t,e){const i=this.cache,n=t.length,r=Er(e,n);Ae(i,r)||(s.uniform1iv(this.addr,r),Re(i,r));for(let o=0;o!==n;++o)e.setTexture3D(t[o]||Vc,r[o])}function Gm(s,t,e){const i=this.cache,n=t.length,r=Er(e,n);Ae(i,r)||(s.uniform1iv(this.addr,r),Re(i,r));for(let o=0;o!==n;++o)e.setTextureCube(t[o]||Wc,r[o])}function Vm(s,t,e){const i=this.cache,n=t.length,r=Er(e,n);Ae(i,r)||(s.uniform1iv(this.addr,r),Re(i,r));for(let o=0;o!==n;++o)e.setTexture2DArray(t[o]||Gc,r[o])}function Wm(s){switch(s){case 5126:return bm;case 35664:return Tm;case 35665:return Am;case 35666:return Rm;case 35674:return Cm;case 35675:return Pm;case 35676:return Lm;case 5124:case 35670:return Im;case 35667:case 35671:return Dm;case 35668:case 35672:return Um;case 35669:case 35673:return Nm;case 5125:return Om;case 36294:return Fm;case 36295:return zm;case 36296:return Bm;case 35678:case 36198:case 36298:case 36306:case 35682:return km;case 35679:case 36299:case 36307:return Hm;case 35680:case 36300:case 36308:case 36293:return Gm;case 36289:case 36303:case 36311:case 36292:return Vm}}class Xm{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=Em(e.type)}}class qm{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Wm(e.type)}}class Ym{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){const n=this.seq;for(let r=0,o=n.length;r!==o;++r){const a=n[r];a.setValue(t,e[a.id],i)}}}const oo=/(\w+)(\])?(\[|\.)?/g;function Cl(s,t){s.seq.push(t),s.map[t.id]=t}function $m(s,t,e){const i=s.name,n=i.length;for(oo.lastIndex=0;;){const r=oo.exec(i),o=oo.lastIndex;let a=r[1];const c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===n){Cl(e,l===void 0?new Xm(a,s,t):new qm(a,s,t));break}else{let u=e.map[a];u===void 0&&(u=new Ym(a),Cl(e,u)),e=u}}}class fr{constructor(t,e){this.seq=[],this.map={};const i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let n=0;n<i;++n){const r=t.getActiveUniform(e,n),o=t.getUniformLocation(e,r.name);$m(r,o,this)}}setValue(t,e,i,n){const r=this.map[e];r!==void 0&&r.setValue(t,i,n)}setOptional(t,e,i){const n=e[i];n!==void 0&&this.setValue(t,i,n)}static upload(t,e,i,n){for(let r=0,o=e.length;r!==o;++r){const a=e[r],c=i[a.id];c.needsUpdate!==!1&&a.setValue(t,c.value,n)}}static seqWithValue(t,e){const i=[];for(let n=0,r=t.length;n!==r;++n){const o=t[n];o.id in e&&i.push(o)}return i}}function Pl(s,t,e){const i=s.createShader(t);return s.shaderSource(i,e),s.compileShader(i),i}const Km=37297;let Zm=0;function Jm(s,t){const e=s.split(`
`),i=[],n=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=n;o<r;o++){const a=o+1;i.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return i.join(`
`)}const Ll=new Ot;function jm(s){Jt._getMatrix(Ll,Jt.workingColorSpace,s);const t=`mat3( ${Ll.elements.map(e=>e.toFixed(4))} )`;switch(Jt.getTransfer(s)){case mr:return[t,"LinearTransferOETF"];case se:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",s),[t,"LinearTransferOETF"]}}function Il(s,t,e){const i=s.getShaderParameter(t,s.COMPILE_STATUS),n=s.getShaderInfoLog(t).trim();if(i&&n==="")return"";const r=/ERROR: 0:(\d+)/.exec(n);if(r){const o=parseInt(r[1]);return e.toUpperCase()+`

`+n+`

`+Jm(s.getShaderSource(t),o)}else return n}function Qm(s,t){const e=jm(t);return[`vec4 ${s}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function t0(s,t){let e;switch(t){case nc:e="Linear";break;case sc:e="Reinhard";break;case rc:e="Cineon";break;case oa:e="ACESFilmic";break;case oc:e="AgX";break;case ac:e="Neutral";break;case Dh:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+s+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const rr=new A;function e0(){Jt.getLuminanceCoefficients(rr);const s=rr.x.toFixed(4),t=rr.y.toFixed(4),e=rr.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function i0(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(gs).join(`
`)}function n0(s){const t=[];for(const e in s){const i=s[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function s0(s,t){const e={},i=s.getProgramParameter(t,s.ACTIVE_ATTRIBUTES);for(let n=0;n<i;n++){const r=s.getActiveAttrib(t,n),o=r.name;let a=1;r.type===s.FLOAT_MAT2&&(a=2),r.type===s.FLOAT_MAT3&&(a=3),r.type===s.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:s.getAttribLocation(t,o),locationSize:a}}return e}function gs(s){return s!==""}function Dl(s,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return s.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Ul(s,t){return s.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const r0=/^[ \t]*#include +<([\w\d./]+)>/gm;function na(s){return s.replace(r0,a0)}const o0=new Map;function a0(s,t){let e=zt[t];if(e===void 0){const i=o0.get(t);if(i!==void 0)e=zt[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,i);else throw new Error("Can not resolve #include <"+t+">")}return na(e)}const l0=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Nl(s){return s.replace(l0,c0)}function c0(s,t,e,i){let n="";for(let r=parseInt(t);r<parseInt(e);r++)n+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return n}function Ol(s){let t=`precision ${s.precision} float;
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
#define LOW_PRECISION`),t}function h0(s){let t="SHADOWMAP_TYPE_BASIC";return s.shadowMapType===tc?t="SHADOWMAP_TYPE_PCF":s.shadowMapType===ec?t="SHADOWMAP_TYPE_PCF_SOFT":s.shadowMapType===bi&&(t="SHADOWMAP_TYPE_VSM"),t}function u0(s){let t="ENVMAP_TYPE_CUBE";if(s.envMap)switch(s.envMapMode){case Wn:case Xn:t="ENVMAP_TYPE_CUBE";break;case yr:t="ENVMAP_TYPE_CUBE_UV";break}return t}function d0(s){let t="ENVMAP_MODE_REFLECTION";if(s.envMap)switch(s.envMapMode){case Xn:t="ENVMAP_MODE_REFRACTION";break}return t}function f0(s){let t="ENVMAP_BLENDING_NONE";if(s.envMap)switch(s.combine){case ic:t="ENVMAP_BLENDING_MULTIPLY";break;case Lh:t="ENVMAP_BLENDING_MIX";break;case Ih:t="ENVMAP_BLENDING_ADD";break}return t}function p0(s){const t=s.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,i=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:i,maxMip:e}}function m0(s,t,e,i){const n=s.getContext(),r=e.defines;let o=e.vertexShader,a=e.fragmentShader;const c=h0(e),l=u0(e),h=d0(e),u=f0(e),d=p0(e),f=i0(e),g=n0(r),v=n.createProgram();let m,p,y=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(gs).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(gs).join(`
`),p.length>0&&(p+=`
`)):(m=[Ol(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(gs).join(`
`),p=[Ol(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==qi?"#define TONE_MAPPING":"",e.toneMapping!==qi?zt.tonemapping_pars_fragment:"",e.toneMapping!==qi?t0("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",zt.colorspace_pars_fragment,Qm("linearToOutputTexel",e.outputColorSpace),e0(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(gs).join(`
`)),o=na(o),o=Dl(o,e),o=Ul(o,e),a=na(a),a=Dl(a,e),a=Ul(a,e),o=Nl(o),a=Nl(a),e.isRawShaderMaterial!==!0&&(y=`#version 300 es
`,m=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",e.glslVersion===za?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===za?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);const M=y+m+o,_=y+p+a,C=Pl(n,n.VERTEX_SHADER,M),b=Pl(n,n.FRAGMENT_SHADER,_);n.attachShader(v,C),n.attachShader(v,b),e.index0AttributeName!==void 0?n.bindAttribLocation(v,0,e.index0AttributeName):e.morphTargets===!0&&n.bindAttribLocation(v,0,"position"),n.linkProgram(v);function T(L){if(s.debug.checkShaderErrors){const O=n.getProgramInfoLog(v).trim(),z=n.getShaderInfoLog(C).trim(),H=n.getShaderInfoLog(b).trim();let X=!0,W=!0;if(n.getProgramParameter(v,n.LINK_STATUS)===!1)if(X=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(n,v,C,b);else{const J=Il(n,C,"vertex"),G=Il(n,b,"fragment");console.error("THREE.WebGLProgram: Shader Error "+n.getError()+" - VALIDATE_STATUS "+n.getProgramParameter(v,n.VALIDATE_STATUS)+`

Material Name: `+L.name+`
Material Type: `+L.type+`

Program Info Log: `+O+`
`+J+`
`+G)}else O!==""?console.warn("THREE.WebGLProgram: Program Info Log:",O):(z===""||H==="")&&(W=!1);W&&(L.diagnostics={runnable:X,programLog:O,vertexShader:{log:z,prefix:m},fragmentShader:{log:H,prefix:p}})}n.deleteShader(C),n.deleteShader(b),P=new fr(n,v),w=s0(n,v)}let P;this.getUniforms=function(){return P===void 0&&T(this),P};let w;this.getAttributes=function(){return w===void 0&&T(this),w};let x=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return x===!1&&(x=n.getProgramParameter(v,Km)),x},this.destroy=function(){i.releaseStatesOfProgram(this),n.deleteProgram(v),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Zm++,this.cacheKey=t,this.usedTimes=1,this.program=v,this.vertexShader=C,this.fragmentShader=b,this}let g0=0;class v0{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,i=t.fragmentShader,n=this._getShaderStage(e),r=this._getShaderStage(i),o=this._getShaderCacheForMaterial(t);return o.has(n)===!1&&(o.add(n),n.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){const e=this.shaderCache;let i=e.get(t);return i===void 0&&(i=new _0(t),e.set(t,i)),i}}class _0{constructor(t){this.id=g0++,this.code=t,this.usedTimes=0}}function x0(s,t,e,i,n,r,o){const a=new Ec,c=new v0,l=new Set,h=[],u=n.logarithmicDepthBuffer,d=n.vertexTextures;let f=n.precision;const g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(w){return l.add(w),w===0?"uv":`uv${w}`}function m(w,x,L,O,z){const H=O.fog,X=z.geometry,W=w.isMeshStandardMaterial?O.environment:null,J=(w.isMeshStandardMaterial?e:t).get(w.envMap||W),G=J&&J.mapping===yr?J.image.height:null,ot=g[w.type];w.precision!==null&&(f=n.getMaxPrecision(w.precision),f!==w.precision&&console.warn("THREE.WebGLProgram.getParameters:",w.precision,"not supported, using",f,"instead."));const pt=X.morphAttributes.position||X.morphAttributes.normal||X.morphAttributes.color,St=pt!==void 0?pt.length:0;let Ht=0;X.morphAttributes.position!==void 0&&(Ht=1),X.morphAttributes.normal!==void 0&&(Ht=2),X.morphAttributes.color!==void 0&&(Ht=3);let le,Y,st,xt;if(ot){const ne=fi[ot];le=ne.vertexShader,Y=ne.fragmentShader}else le=w.vertexShader,Y=w.fragmentShader,c.update(w),st=c.getVertexShaderID(w),xt=c.getFragmentShaderID(w);const ct=s.getRenderTarget(),At=s.state.buffers.depth.getReversed(),Lt=z.isInstancedMesh===!0,Gt=z.isBatchedMesh===!0,pe=!!w.map,$t=!!w.matcap,_e=!!J,I=!!w.aoMap,Ze=!!w.lightMap,Xt=!!w.bumpMap,qt=!!w.normalMap,wt=!!w.displacementMap,ue=!!w.emissiveMap,Mt=!!w.metalnessMap,R=!!w.roughnessMap,S=w.anisotropy>0,F=w.clearcoat>0,$=w.dispersion>0,Q=w.iridescence>0,q=w.sheen>0,yt=w.transmission>0,ht=S&&!!w.anisotropyMap,mt=F&&!!w.clearcoatMap,Kt=F&&!!w.clearcoatNormalMap,et=F&&!!w.clearcoatRoughnessMap,gt=Q&&!!w.iridescenceMap,Tt=Q&&!!w.iridescenceThicknessMap,Ct=q&&!!w.sheenColorMap,vt=q&&!!w.sheenRoughnessMap,Yt=!!w.specularMap,Ft=!!w.specularColorMap,he=!!w.specularIntensityMap,D=yt&&!!w.transmissionMap,at=yt&&!!w.thicknessMap,V=!!w.gradientMap,K=!!w.alphaMap,dt=w.alphaTest>0,ut=!!w.alphaHash,Nt=!!w.extensions;let ge=qi;w.toneMapped&&(ct===null||ct.isXRRenderTarget===!0)&&(ge=s.toneMapping);const De={shaderID:ot,shaderType:w.type,shaderName:w.name,vertexShader:le,fragmentShader:Y,defines:w.defines,customVertexShaderID:st,customFragmentShaderID:xt,isRawShaderMaterial:w.isRawShaderMaterial===!0,glslVersion:w.glslVersion,precision:f,batching:Gt,batchingColor:Gt&&z._colorsTexture!==null,instancing:Lt,instancingColor:Lt&&z.instanceColor!==null,instancingMorph:Lt&&z.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:ct===null?s.outputColorSpace:ct.isXRRenderTarget===!0?ct.texture.colorSpace:$n,alphaToCoverage:!!w.alphaToCoverage,map:pe,matcap:$t,envMap:_e,envMapMode:_e&&J.mapping,envMapCubeUVHeight:G,aoMap:I,lightMap:Ze,bumpMap:Xt,normalMap:qt,displacementMap:d&&wt,emissiveMap:ue,normalMapObjectSpace:qt&&w.normalMapType===Fh,normalMapTangentSpace:qt&&w.normalMapType===_c,metalnessMap:Mt,roughnessMap:R,anisotropy:S,anisotropyMap:ht,clearcoat:F,clearcoatMap:mt,clearcoatNormalMap:Kt,clearcoatRoughnessMap:et,dispersion:$,iridescence:Q,iridescenceMap:gt,iridescenceThicknessMap:Tt,sheen:q,sheenColorMap:Ct,sheenRoughnessMap:vt,specularMap:Yt,specularColorMap:Ft,specularIntensityMap:he,transmission:yt,transmissionMap:D,thicknessMap:at,gradientMap:V,opaque:w.transparent===!1&&w.blending===Bn&&w.alphaToCoverage===!1,alphaMap:K,alphaTest:dt,alphaHash:ut,combine:w.combine,mapUv:pe&&v(w.map.channel),aoMapUv:I&&v(w.aoMap.channel),lightMapUv:Ze&&v(w.lightMap.channel),bumpMapUv:Xt&&v(w.bumpMap.channel),normalMapUv:qt&&v(w.normalMap.channel),displacementMapUv:wt&&v(w.displacementMap.channel),emissiveMapUv:ue&&v(w.emissiveMap.channel),metalnessMapUv:Mt&&v(w.metalnessMap.channel),roughnessMapUv:R&&v(w.roughnessMap.channel),anisotropyMapUv:ht&&v(w.anisotropyMap.channel),clearcoatMapUv:mt&&v(w.clearcoatMap.channel),clearcoatNormalMapUv:Kt&&v(w.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:et&&v(w.clearcoatRoughnessMap.channel),iridescenceMapUv:gt&&v(w.iridescenceMap.channel),iridescenceThicknessMapUv:Tt&&v(w.iridescenceThicknessMap.channel),sheenColorMapUv:Ct&&v(w.sheenColorMap.channel),sheenRoughnessMapUv:vt&&v(w.sheenRoughnessMap.channel),specularMapUv:Yt&&v(w.specularMap.channel),specularColorMapUv:Ft&&v(w.specularColorMap.channel),specularIntensityMapUv:he&&v(w.specularIntensityMap.channel),transmissionMapUv:D&&v(w.transmissionMap.channel),thicknessMapUv:at&&v(w.thicknessMap.channel),alphaMapUv:K&&v(w.alphaMap.channel),vertexTangents:!!X.attributes.tangent&&(qt||S),vertexColors:w.vertexColors,vertexAlphas:w.vertexColors===!0&&!!X.attributes.color&&X.attributes.color.itemSize===4,pointsUvs:z.isPoints===!0&&!!X.attributes.uv&&(pe||K),fog:!!H,useFog:w.fog===!0,fogExp2:!!H&&H.isFogExp2,flatShading:w.flatShading===!0,sizeAttenuation:w.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:At,skinning:z.isSkinnedMesh===!0,morphTargets:X.morphAttributes.position!==void 0,morphNormals:X.morphAttributes.normal!==void 0,morphColors:X.morphAttributes.color!==void 0,morphTargetsCount:St,morphTextureStride:Ht,numDirLights:x.directional.length,numPointLights:x.point.length,numSpotLights:x.spot.length,numSpotLightMaps:x.spotLightMap.length,numRectAreaLights:x.rectArea.length,numHemiLights:x.hemi.length,numDirLightShadows:x.directionalShadowMap.length,numPointLightShadows:x.pointShadowMap.length,numSpotLightShadows:x.spotShadowMap.length,numSpotLightShadowsWithMaps:x.numSpotLightShadowsWithMaps,numLightProbes:x.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:w.dithering,shadowMapEnabled:s.shadowMap.enabled&&L.length>0,shadowMapType:s.shadowMap.type,toneMapping:ge,decodeVideoTexture:pe&&w.map.isVideoTexture===!0&&Jt.getTransfer(w.map.colorSpace)===se,decodeVideoTextureEmissive:ue&&w.emissiveMap.isVideoTexture===!0&&Jt.getTransfer(w.emissiveMap.colorSpace)===se,premultipliedAlpha:w.premultipliedAlpha,doubleSided:w.side===be,flipSided:w.side===Te,useDepthPacking:w.depthPacking>=0,depthPacking:w.depthPacking||0,index0AttributeName:w.index0AttributeName,extensionClipCullDistance:Nt&&w.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Nt&&w.extensions.multiDraw===!0||Gt)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:w.customProgramCacheKey()};return De.vertexUv1s=l.has(1),De.vertexUv2s=l.has(2),De.vertexUv3s=l.has(3),l.clear(),De}function p(w){const x=[];if(w.shaderID?x.push(w.shaderID):(x.push(w.customVertexShaderID),x.push(w.customFragmentShaderID)),w.defines!==void 0)for(const L in w.defines)x.push(L),x.push(w.defines[L]);return w.isRawShaderMaterial===!1&&(y(x,w),M(x,w),x.push(s.outputColorSpace)),x.push(w.customProgramCacheKey),x.join()}function y(w,x){w.push(x.precision),w.push(x.outputColorSpace),w.push(x.envMapMode),w.push(x.envMapCubeUVHeight),w.push(x.mapUv),w.push(x.alphaMapUv),w.push(x.lightMapUv),w.push(x.aoMapUv),w.push(x.bumpMapUv),w.push(x.normalMapUv),w.push(x.displacementMapUv),w.push(x.emissiveMapUv),w.push(x.metalnessMapUv),w.push(x.roughnessMapUv),w.push(x.anisotropyMapUv),w.push(x.clearcoatMapUv),w.push(x.clearcoatNormalMapUv),w.push(x.clearcoatRoughnessMapUv),w.push(x.iridescenceMapUv),w.push(x.iridescenceThicknessMapUv),w.push(x.sheenColorMapUv),w.push(x.sheenRoughnessMapUv),w.push(x.specularMapUv),w.push(x.specularColorMapUv),w.push(x.specularIntensityMapUv),w.push(x.transmissionMapUv),w.push(x.thicknessMapUv),w.push(x.combine),w.push(x.fogExp2),w.push(x.sizeAttenuation),w.push(x.morphTargetsCount),w.push(x.morphAttributeCount),w.push(x.numDirLights),w.push(x.numPointLights),w.push(x.numSpotLights),w.push(x.numSpotLightMaps),w.push(x.numHemiLights),w.push(x.numRectAreaLights),w.push(x.numDirLightShadows),w.push(x.numPointLightShadows),w.push(x.numSpotLightShadows),w.push(x.numSpotLightShadowsWithMaps),w.push(x.numLightProbes),w.push(x.shadowMapType),w.push(x.toneMapping),w.push(x.numClippingPlanes),w.push(x.numClipIntersection),w.push(x.depthPacking)}function M(w,x){a.disableAll(),x.supportsVertexTextures&&a.enable(0),x.instancing&&a.enable(1),x.instancingColor&&a.enable(2),x.instancingMorph&&a.enable(3),x.matcap&&a.enable(4),x.envMap&&a.enable(5),x.normalMapObjectSpace&&a.enable(6),x.normalMapTangentSpace&&a.enable(7),x.clearcoat&&a.enable(8),x.iridescence&&a.enable(9),x.alphaTest&&a.enable(10),x.vertexColors&&a.enable(11),x.vertexAlphas&&a.enable(12),x.vertexUv1s&&a.enable(13),x.vertexUv2s&&a.enable(14),x.vertexUv3s&&a.enable(15),x.vertexTangents&&a.enable(16),x.anisotropy&&a.enable(17),x.alphaHash&&a.enable(18),x.batching&&a.enable(19),x.dispersion&&a.enable(20),x.batchingColor&&a.enable(21),w.push(a.mask),a.disableAll(),x.fog&&a.enable(0),x.useFog&&a.enable(1),x.flatShading&&a.enable(2),x.logarithmicDepthBuffer&&a.enable(3),x.reverseDepthBuffer&&a.enable(4),x.skinning&&a.enable(5),x.morphTargets&&a.enable(6),x.morphNormals&&a.enable(7),x.morphColors&&a.enable(8),x.premultipliedAlpha&&a.enable(9),x.shadowMapEnabled&&a.enable(10),x.doubleSided&&a.enable(11),x.flipSided&&a.enable(12),x.useDepthPacking&&a.enable(13),x.dithering&&a.enable(14),x.transmission&&a.enable(15),x.sheen&&a.enable(16),x.opaque&&a.enable(17),x.pointsUvs&&a.enable(18),x.decodeVideoTexture&&a.enable(19),x.decodeVideoTextureEmissive&&a.enable(20),x.alphaToCoverage&&a.enable(21),w.push(a.mask)}function _(w){const x=g[w.type];let L;if(x){const O=fi[x];L=bs.clone(O.uniforms)}else L=w.uniforms;return L}function C(w,x){let L;for(let O=0,z=h.length;O<z;O++){const H=h[O];if(H.cacheKey===x){L=H,++L.usedTimes;break}}return L===void 0&&(L=new m0(s,x,w,r),h.push(L)),L}function b(w){if(--w.usedTimes===0){const x=h.indexOf(w);h[x]=h[h.length-1],h.pop(),w.destroy()}}function T(w){c.remove(w)}function P(){c.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:_,acquireProgram:C,releaseProgram:b,releaseShaderCache:T,programs:h,dispose:P}}function y0(){let s=new WeakMap;function t(o){return s.has(o)}function e(o){let a=s.get(o);return a===void 0&&(a={},s.set(o,a)),a}function i(o){s.delete(o)}function n(o,a,c){s.get(o)[a]=c}function r(){s=new WeakMap}return{has:t,get:e,remove:i,update:n,dispose:r}}function M0(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.material.id!==t.material.id?s.material.id-t.material.id:s.z!==t.z?s.z-t.z:s.id-t.id}function Fl(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.z!==t.z?t.z-s.z:s.id-t.id}function zl(){const s=[];let t=0;const e=[],i=[],n=[];function r(){t=0,e.length=0,i.length=0,n.length=0}function o(u,d,f,g,v,m){let p=s[t];return p===void 0?(p={id:u.id,object:u,geometry:d,material:f,groupOrder:g,renderOrder:u.renderOrder,z:v,group:m},s[t]=p):(p.id=u.id,p.object=u,p.geometry=d,p.material=f,p.groupOrder=g,p.renderOrder=u.renderOrder,p.z=v,p.group=m),t++,p}function a(u,d,f,g,v,m){const p=o(u,d,f,g,v,m);f.transmission>0?i.push(p):f.transparent===!0?n.push(p):e.push(p)}function c(u,d,f,g,v,m){const p=o(u,d,f,g,v,m);f.transmission>0?i.unshift(p):f.transparent===!0?n.unshift(p):e.unshift(p)}function l(u,d){e.length>1&&e.sort(u||M0),i.length>1&&i.sort(d||Fl),n.length>1&&n.sort(d||Fl)}function h(){for(let u=t,d=s.length;u<d;u++){const f=s[u];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:e,transmissive:i,transparent:n,init:r,push:a,unshift:c,finish:h,sort:l}}function S0(){let s=new WeakMap;function t(i,n){const r=s.get(i);let o;return r===void 0?(o=new zl,s.set(i,[o])):n>=r.length?(o=new zl,r.push(o)):o=r[n],o}function e(){s=new WeakMap}return{get:t,dispose:e}}function w0(){const s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new A,color:new Z};break;case"SpotLight":e={position:new A,direction:new A,color:new Z,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new A,color:new Z,distance:0,decay:0};break;case"HemisphereLight":e={direction:new A,skyColor:new Z,groundColor:new Z};break;case"RectAreaLight":e={color:new Z,position:new A,halfWidth:new A,halfHeight:new A};break}return s[t.id]=e,e}}}function E0(){const s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new it};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new it};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new it,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[t.id]=e,e}}}let b0=0;function T0(s,t){return(t.castShadow?2:0)-(s.castShadow?2:0)+(t.map?1:0)-(s.map?1:0)}function A0(s){const t=new w0,e=E0(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)i.probe.push(new A);const n=new A,r=new oe,o=new oe;function a(l){let h=0,u=0,d=0;for(let w=0;w<9;w++)i.probe[w].set(0,0,0);let f=0,g=0,v=0,m=0,p=0,y=0,M=0,_=0,C=0,b=0,T=0;l.sort(T0);for(let w=0,x=l.length;w<x;w++){const L=l[w],O=L.color,z=L.intensity,H=L.distance,X=L.shadow&&L.shadow.map?L.shadow.map.texture:null;if(L.isAmbientLight)h+=O.r*z,u+=O.g*z,d+=O.b*z;else if(L.isLightProbe){for(let W=0;W<9;W++)i.probe[W].addScaledVector(L.sh.coefficients[W],z);T++}else if(L.isDirectionalLight){const W=t.get(L);if(W.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){const J=L.shadow,G=e.get(L);G.shadowIntensity=J.intensity,G.shadowBias=J.bias,G.shadowNormalBias=J.normalBias,G.shadowRadius=J.radius,G.shadowMapSize=J.mapSize,i.directionalShadow[f]=G,i.directionalShadowMap[f]=X,i.directionalShadowMatrix[f]=L.shadow.matrix,y++}i.directional[f]=W,f++}else if(L.isSpotLight){const W=t.get(L);W.position.setFromMatrixPosition(L.matrixWorld),W.color.copy(O).multiplyScalar(z),W.distance=H,W.coneCos=Math.cos(L.angle),W.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),W.decay=L.decay,i.spot[v]=W;const J=L.shadow;if(L.map&&(i.spotLightMap[C]=L.map,C++,J.updateMatrices(L),L.castShadow&&b++),i.spotLightMatrix[v]=J.matrix,L.castShadow){const G=e.get(L);G.shadowIntensity=J.intensity,G.shadowBias=J.bias,G.shadowNormalBias=J.normalBias,G.shadowRadius=J.radius,G.shadowMapSize=J.mapSize,i.spotShadow[v]=G,i.spotShadowMap[v]=X,_++}v++}else if(L.isRectAreaLight){const W=t.get(L);W.color.copy(O).multiplyScalar(z),W.halfWidth.set(L.width*.5,0,0),W.halfHeight.set(0,L.height*.5,0),i.rectArea[m]=W,m++}else if(L.isPointLight){const W=t.get(L);if(W.color.copy(L.color).multiplyScalar(L.intensity),W.distance=L.distance,W.decay=L.decay,L.castShadow){const J=L.shadow,G=e.get(L);G.shadowIntensity=J.intensity,G.shadowBias=J.bias,G.shadowNormalBias=J.normalBias,G.shadowRadius=J.radius,G.shadowMapSize=J.mapSize,G.shadowCameraNear=J.camera.near,G.shadowCameraFar=J.camera.far,i.pointShadow[g]=G,i.pointShadowMap[g]=X,i.pointShadowMatrix[g]=L.shadow.matrix,M++}i.point[g]=W,g++}else if(L.isHemisphereLight){const W=t.get(L);W.skyColor.copy(L.color).multiplyScalar(z),W.groundColor.copy(L.groundColor).multiplyScalar(z),i.hemi[p]=W,p++}}m>0&&(s.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=rt.LTC_FLOAT_1,i.rectAreaLTC2=rt.LTC_FLOAT_2):(i.rectAreaLTC1=rt.LTC_HALF_1,i.rectAreaLTC2=rt.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=u,i.ambient[2]=d;const P=i.hash;(P.directionalLength!==f||P.pointLength!==g||P.spotLength!==v||P.rectAreaLength!==m||P.hemiLength!==p||P.numDirectionalShadows!==y||P.numPointShadows!==M||P.numSpotShadows!==_||P.numSpotMaps!==C||P.numLightProbes!==T)&&(i.directional.length=f,i.spot.length=v,i.rectArea.length=m,i.point.length=g,i.hemi.length=p,i.directionalShadow.length=y,i.directionalShadowMap.length=y,i.pointShadow.length=M,i.pointShadowMap.length=M,i.spotShadow.length=_,i.spotShadowMap.length=_,i.directionalShadowMatrix.length=y,i.pointShadowMatrix.length=M,i.spotLightMatrix.length=_+C-b,i.spotLightMap.length=C,i.numSpotLightShadowsWithMaps=b,i.numLightProbes=T,P.directionalLength=f,P.pointLength=g,P.spotLength=v,P.rectAreaLength=m,P.hemiLength=p,P.numDirectionalShadows=y,P.numPointShadows=M,P.numSpotShadows=_,P.numSpotMaps=C,P.numLightProbes=T,i.version=b0++)}function c(l,h){let u=0,d=0,f=0,g=0,v=0;const m=h.matrixWorldInverse;for(let p=0,y=l.length;p<y;p++){const M=l[p];if(M.isDirectionalLight){const _=i.directional[u];_.direction.setFromMatrixPosition(M.matrixWorld),n.setFromMatrixPosition(M.target.matrixWorld),_.direction.sub(n),_.direction.transformDirection(m),u++}else if(M.isSpotLight){const _=i.spot[f];_.position.setFromMatrixPosition(M.matrixWorld),_.position.applyMatrix4(m),_.direction.setFromMatrixPosition(M.matrixWorld),n.setFromMatrixPosition(M.target.matrixWorld),_.direction.sub(n),_.direction.transformDirection(m),f++}else if(M.isRectAreaLight){const _=i.rectArea[g];_.position.setFromMatrixPosition(M.matrixWorld),_.position.applyMatrix4(m),o.identity(),r.copy(M.matrixWorld),r.premultiply(m),o.extractRotation(r),_.halfWidth.set(M.width*.5,0,0),_.halfHeight.set(0,M.height*.5,0),_.halfWidth.applyMatrix4(o),_.halfHeight.applyMatrix4(o),g++}else if(M.isPointLight){const _=i.point[d];_.position.setFromMatrixPosition(M.matrixWorld),_.position.applyMatrix4(m),d++}else if(M.isHemisphereLight){const _=i.hemi[v];_.direction.setFromMatrixPosition(M.matrixWorld),_.direction.transformDirection(m),v++}}}return{setup:a,setupView:c,state:i}}function Bl(s){const t=new A0(s),e=[],i=[];function n(h){l.camera=h,e.length=0,i.length=0}function r(h){e.push(h)}function o(h){i.push(h)}function a(){t.setup(e)}function c(h){t.setupView(e,h)}const l={lightsArray:e,shadowsArray:i,camera:null,lights:t,transmissionRenderTarget:{}};return{init:n,state:l,setupLights:a,setupLightsView:c,pushLight:r,pushShadow:o}}function R0(s){let t=new WeakMap;function e(n,r=0){const o=t.get(n);let a;return o===void 0?(a=new Bl(s),t.set(n,[a])):r>=o.length?(a=new Bl(s),o.push(a)):a=o[r],a}function i(){t=new WeakMap}return{get:e,dispose:i}}const C0=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,P0=`uniform sampler2D shadow_pass;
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
}`;function L0(s,t,e){let i=new va;const n=new it,r=new it,o=new ae,a=new td({depthPacking:Oh}),c=new ed,l={},h=e.maxTextureSize,u={[Di]:Te,[Te]:Di,[be]:be},d=new me({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new it},radius:{value:4}},vertexShader:C0,fragmentShader:P0}),f=d.clone();f.defines.HORIZONTAL_PASS=1;const g=new Ce;g.setAttribute("position",new ye(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const v=new j(g,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=tc;let p=this.type;this.render=function(b,T,P){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||b.length===0)return;const w=s.getRenderTarget(),x=s.getActiveCubeFace(),L=s.getActiveMipmapLevel(),O=s.state;O.setBlending(Ri),O.buffers.color.setClear(1,1,1,1),O.buffers.depth.setTest(!0),O.setScissorTest(!1);const z=p!==bi&&this.type===bi,H=p===bi&&this.type!==bi;for(let X=0,W=b.length;X<W;X++){const J=b[X],G=J.shadow;if(G===void 0){console.warn("THREE.WebGLShadowMap:",J,"has no shadow.");continue}if(G.autoUpdate===!1&&G.needsUpdate===!1)continue;n.copy(G.mapSize);const ot=G.getFrameExtents();if(n.multiply(ot),r.copy(G.mapSize),(n.x>h||n.y>h)&&(n.x>h&&(r.x=Math.floor(h/ot.x),n.x=r.x*ot.x,G.mapSize.x=r.x),n.y>h&&(r.y=Math.floor(h/ot.y),n.y=r.y*ot.y,G.mapSize.y=r.y)),G.map===null||z===!0||H===!0){const St=this.type!==bi?{minFilter:Ke,magFilter:Ke}:{};G.map!==null&&G.map.dispose(),G.map=new di(n.x,n.y,St),G.map.texture.name=J.name+".shadowMap",G.camera.updateProjectionMatrix()}s.setRenderTarget(G.map),s.clear();const pt=G.getViewportCount();for(let St=0;St<pt;St++){const Ht=G.getViewport(St);o.set(r.x*Ht.x,r.y*Ht.y,r.x*Ht.z,r.y*Ht.w),O.viewport(o),G.updateMatrices(J,St),i=G.getFrustum(),_(T,P,G.camera,J,this.type)}G.isPointLightShadow!==!0&&this.type===bi&&y(G,P),G.needsUpdate=!1}p=this.type,m.needsUpdate=!1,s.setRenderTarget(w,x,L)};function y(b,T){const P=t.update(v);d.defines.VSM_SAMPLES!==b.blurSamples&&(d.defines.VSM_SAMPLES=b.blurSamples,f.defines.VSM_SAMPLES=b.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),b.mapPass===null&&(b.mapPass=new di(n.x,n.y)),d.uniforms.shadow_pass.value=b.map.texture,d.uniforms.resolution.value=b.mapSize,d.uniforms.radius.value=b.radius,s.setRenderTarget(b.mapPass),s.clear(),s.renderBufferDirect(T,null,P,d,v,null),f.uniforms.shadow_pass.value=b.mapPass.texture,f.uniforms.resolution.value=b.mapSize,f.uniforms.radius.value=b.radius,s.setRenderTarget(b.map),s.clear(),s.renderBufferDirect(T,null,P,f,v,null)}function M(b,T,P,w){let x=null;const L=P.isPointLight===!0?b.customDistanceMaterial:b.customDepthMaterial;if(L!==void 0)x=L;else if(x=P.isPointLight===!0?c:a,s.localClippingEnabled&&T.clipShadows===!0&&Array.isArray(T.clippingPlanes)&&T.clippingPlanes.length!==0||T.displacementMap&&T.displacementScale!==0||T.alphaMap&&T.alphaTest>0||T.map&&T.alphaTest>0){const O=x.uuid,z=T.uuid;let H=l[O];H===void 0&&(H={},l[O]=H);let X=H[z];X===void 0&&(X=x.clone(),H[z]=X,T.addEventListener("dispose",C)),x=X}if(x.visible=T.visible,x.wireframe=T.wireframe,w===bi?x.side=T.shadowSide!==null?T.shadowSide:T.side:x.side=T.shadowSide!==null?T.shadowSide:u[T.side],x.alphaMap=T.alphaMap,x.alphaTest=T.alphaTest,x.map=T.map,x.clipShadows=T.clipShadows,x.clippingPlanes=T.clippingPlanes,x.clipIntersection=T.clipIntersection,x.displacementMap=T.displacementMap,x.displacementScale=T.displacementScale,x.displacementBias=T.displacementBias,x.wireframeLinewidth=T.wireframeLinewidth,x.linewidth=T.linewidth,P.isPointLight===!0&&x.isMeshDistanceMaterial===!0){const O=s.properties.get(x);O.light=P}return x}function _(b,T,P,w,x){if(b.visible===!1)return;if(b.layers.test(T.layers)&&(b.isMesh||b.isLine||b.isPoints)&&(b.castShadow||b.receiveShadow&&x===bi)&&(!b.frustumCulled||i.intersectsObject(b))){b.modelViewMatrix.multiplyMatrices(P.matrixWorldInverse,b.matrixWorld);const z=t.update(b),H=b.material;if(Array.isArray(H)){const X=z.groups;for(let W=0,J=X.length;W<J;W++){const G=X[W],ot=H[G.materialIndex];if(ot&&ot.visible){const pt=M(b,ot,w,x);b.onBeforeShadow(s,b,T,P,z,pt,G),s.renderBufferDirect(P,null,z,pt,b,G),b.onAfterShadow(s,b,T,P,z,pt,G)}}}else if(H.visible){const X=M(b,H,w,x);b.onBeforeShadow(s,b,T,P,z,X,null),s.renderBufferDirect(P,null,z,X,b,null),b.onAfterShadow(s,b,T,P,z,X,null)}}const O=b.children;for(let z=0,H=O.length;z<H;z++)_(O[z],T,P,w,x)}function C(b){b.target.removeEventListener("dispose",C);for(const P in l){const w=l[P],x=b.target.uuid;x in w&&(w[x].dispose(),delete w[x])}}}const I0={[_o]:xo,[yo]:wo,[Mo]:Eo,[Vn]:So,[xo]:_o,[wo]:yo,[Eo]:Mo,[So]:Vn};function D0(s,t){function e(){let D=!1;const at=new ae;let V=null;const K=new ae(0,0,0,0);return{setMask:function(dt){V!==dt&&!D&&(s.colorMask(dt,dt,dt,dt),V=dt)},setLocked:function(dt){D=dt},setClear:function(dt,ut,Nt,ge,De){De===!0&&(dt*=ge,ut*=ge,Nt*=ge),at.set(dt,ut,Nt,ge),K.equals(at)===!1&&(s.clearColor(dt,ut,Nt,ge),K.copy(at))},reset:function(){D=!1,V=null,K.set(-1,0,0,0)}}}function i(){let D=!1,at=!1,V=null,K=null,dt=null;return{setReversed:function(ut){if(at!==ut){const Nt=t.get("EXT_clip_control");at?Nt.clipControlEXT(Nt.LOWER_LEFT_EXT,Nt.ZERO_TO_ONE_EXT):Nt.clipControlEXT(Nt.LOWER_LEFT_EXT,Nt.NEGATIVE_ONE_TO_ONE_EXT);const ge=dt;dt=null,this.setClear(ge)}at=ut},getReversed:function(){return at},setTest:function(ut){ut?ct(s.DEPTH_TEST):At(s.DEPTH_TEST)},setMask:function(ut){V!==ut&&!D&&(s.depthMask(ut),V=ut)},setFunc:function(ut){if(at&&(ut=I0[ut]),K!==ut){switch(ut){case _o:s.depthFunc(s.NEVER);break;case xo:s.depthFunc(s.ALWAYS);break;case yo:s.depthFunc(s.LESS);break;case Vn:s.depthFunc(s.LEQUAL);break;case Mo:s.depthFunc(s.EQUAL);break;case So:s.depthFunc(s.GEQUAL);break;case wo:s.depthFunc(s.GREATER);break;case Eo:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}K=ut}},setLocked:function(ut){D=ut},setClear:function(ut){dt!==ut&&(at&&(ut=1-ut),s.clearDepth(ut),dt=ut)},reset:function(){D=!1,V=null,K=null,dt=null,at=!1}}}function n(){let D=!1,at=null,V=null,K=null,dt=null,ut=null,Nt=null,ge=null,De=null;return{setTest:function(ne){D||(ne?ct(s.STENCIL_TEST):At(s.STENCIL_TEST))},setMask:function(ne){at!==ne&&!D&&(s.stencilMask(ne),at=ne)},setFunc:function(ne,ri,_i){(V!==ne||K!==ri||dt!==_i)&&(s.stencilFunc(ne,ri,_i),V=ne,K=ri,dt=_i)},setOp:function(ne,ri,_i){(ut!==ne||Nt!==ri||ge!==_i)&&(s.stencilOp(ne,ri,_i),ut=ne,Nt=ri,ge=_i)},setLocked:function(ne){D=ne},setClear:function(ne){De!==ne&&(s.clearStencil(ne),De=ne)},reset:function(){D=!1,at=null,V=null,K=null,dt=null,ut=null,Nt=null,ge=null,De=null}}}const r=new e,o=new i,a=new n,c=new WeakMap,l=new WeakMap;let h={},u={},d=new WeakMap,f=[],g=null,v=!1,m=null,p=null,y=null,M=null,_=null,C=null,b=null,T=new Z(0,0,0),P=0,w=!1,x=null,L=null,O=null,z=null,H=null;const X=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let W=!1,J=0;const G=s.getParameter(s.VERSION);G.indexOf("WebGL")!==-1?(J=parseFloat(/^WebGL (\d)/.exec(G)[1]),W=J>=1):G.indexOf("OpenGL ES")!==-1&&(J=parseFloat(/^OpenGL ES (\d)/.exec(G)[1]),W=J>=2);let ot=null,pt={};const St=s.getParameter(s.SCISSOR_BOX),Ht=s.getParameter(s.VIEWPORT),le=new ae().fromArray(St),Y=new ae().fromArray(Ht);function st(D,at,V,K){const dt=new Uint8Array(4),ut=s.createTexture();s.bindTexture(D,ut),s.texParameteri(D,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(D,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let Nt=0;Nt<V;Nt++)D===s.TEXTURE_3D||D===s.TEXTURE_2D_ARRAY?s.texImage3D(at,0,s.RGBA,1,1,K,0,s.RGBA,s.UNSIGNED_BYTE,dt):s.texImage2D(at+Nt,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,dt);return ut}const xt={};xt[s.TEXTURE_2D]=st(s.TEXTURE_2D,s.TEXTURE_2D,1),xt[s.TEXTURE_CUBE_MAP]=st(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),xt[s.TEXTURE_2D_ARRAY]=st(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),xt[s.TEXTURE_3D]=st(s.TEXTURE_3D,s.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),ct(s.DEPTH_TEST),o.setFunc(Vn),Xt(!1),qt(Ua),ct(s.CULL_FACE),I(Ri);function ct(D){h[D]!==!0&&(s.enable(D),h[D]=!0)}function At(D){h[D]!==!1&&(s.disable(D),h[D]=!1)}function Lt(D,at){return u[D]!==at?(s.bindFramebuffer(D,at),u[D]=at,D===s.DRAW_FRAMEBUFFER&&(u[s.FRAMEBUFFER]=at),D===s.FRAMEBUFFER&&(u[s.DRAW_FRAMEBUFFER]=at),!0):!1}function Gt(D,at){let V=f,K=!1;if(D){V=d.get(at),V===void 0&&(V=[],d.set(at,V));const dt=D.textures;if(V.length!==dt.length||V[0]!==s.COLOR_ATTACHMENT0){for(let ut=0,Nt=dt.length;ut<Nt;ut++)V[ut]=s.COLOR_ATTACHMENT0+ut;V.length=dt.length,K=!0}}else V[0]!==s.BACK&&(V[0]=s.BACK,K=!0);K&&s.drawBuffers(V)}function pe(D){return g!==D?(s.useProgram(D),g=D,!0):!1}const $t={[rn]:s.FUNC_ADD,[ph]:s.FUNC_SUBTRACT,[mh]:s.FUNC_REVERSE_SUBTRACT};$t[gh]=s.MIN,$t[vh]=s.MAX;const _e={[_h]:s.ZERO,[xh]:s.ONE,[yh]:s.SRC_COLOR,[go]:s.SRC_ALPHA,[Th]:s.SRC_ALPHA_SATURATE,[Eh]:s.DST_COLOR,[Sh]:s.DST_ALPHA,[Mh]:s.ONE_MINUS_SRC_COLOR,[vo]:s.ONE_MINUS_SRC_ALPHA,[bh]:s.ONE_MINUS_DST_COLOR,[wh]:s.ONE_MINUS_DST_ALPHA,[Ah]:s.CONSTANT_COLOR,[Rh]:s.ONE_MINUS_CONSTANT_COLOR,[Ch]:s.CONSTANT_ALPHA,[Ph]:s.ONE_MINUS_CONSTANT_ALPHA};function I(D,at,V,K,dt,ut,Nt,ge,De,ne){if(D===Ri){v===!0&&(At(s.BLEND),v=!1);return}if(v===!1&&(ct(s.BLEND),v=!0),D!==fh){if(D!==m||ne!==w){if((p!==rn||_!==rn)&&(s.blendEquation(s.FUNC_ADD),p=rn,_=rn),ne)switch(D){case Bn:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Me:s.blendFunc(s.ONE,s.ONE);break;case Na:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case Oa:s.blendFuncSeparate(s.ZERO,s.SRC_COLOR,s.ZERO,s.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",D);break}else switch(D){case Bn:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Me:s.blendFunc(s.SRC_ALPHA,s.ONE);break;case Na:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case Oa:s.blendFunc(s.ZERO,s.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",D);break}y=null,M=null,C=null,b=null,T.set(0,0,0),P=0,m=D,w=ne}return}dt=dt||at,ut=ut||V,Nt=Nt||K,(at!==p||dt!==_)&&(s.blendEquationSeparate($t[at],$t[dt]),p=at,_=dt),(V!==y||K!==M||ut!==C||Nt!==b)&&(s.blendFuncSeparate(_e[V],_e[K],_e[ut],_e[Nt]),y=V,M=K,C=ut,b=Nt),(ge.equals(T)===!1||De!==P)&&(s.blendColor(ge.r,ge.g,ge.b,De),T.copy(ge),P=De),m=D,w=!1}function Ze(D,at){D.side===be?At(s.CULL_FACE):ct(s.CULL_FACE);let V=D.side===Te;at&&(V=!V),Xt(V),D.blending===Bn&&D.transparent===!1?I(Ri):I(D.blending,D.blendEquation,D.blendSrc,D.blendDst,D.blendEquationAlpha,D.blendSrcAlpha,D.blendDstAlpha,D.blendColor,D.blendAlpha,D.premultipliedAlpha),o.setFunc(D.depthFunc),o.setTest(D.depthTest),o.setMask(D.depthWrite),r.setMask(D.colorWrite);const K=D.stencilWrite;a.setTest(K),K&&(a.setMask(D.stencilWriteMask),a.setFunc(D.stencilFunc,D.stencilRef,D.stencilFuncMask),a.setOp(D.stencilFail,D.stencilZFail,D.stencilZPass)),ue(D.polygonOffset,D.polygonOffsetFactor,D.polygonOffsetUnits),D.alphaToCoverage===!0?ct(s.SAMPLE_ALPHA_TO_COVERAGE):At(s.SAMPLE_ALPHA_TO_COVERAGE)}function Xt(D){x!==D&&(D?s.frontFace(s.CW):s.frontFace(s.CCW),x=D)}function qt(D){D!==uh?(ct(s.CULL_FACE),D!==L&&(D===Ua?s.cullFace(s.BACK):D===dh?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):At(s.CULL_FACE),L=D}function wt(D){D!==O&&(W&&s.lineWidth(D),O=D)}function ue(D,at,V){D?(ct(s.POLYGON_OFFSET_FILL),(z!==at||H!==V)&&(s.polygonOffset(at,V),z=at,H=V)):At(s.POLYGON_OFFSET_FILL)}function Mt(D){D?ct(s.SCISSOR_TEST):At(s.SCISSOR_TEST)}function R(D){D===void 0&&(D=s.TEXTURE0+X-1),ot!==D&&(s.activeTexture(D),ot=D)}function S(D,at,V){V===void 0&&(ot===null?V=s.TEXTURE0+X-1:V=ot);let K=pt[V];K===void 0&&(K={type:void 0,texture:void 0},pt[V]=K),(K.type!==D||K.texture!==at)&&(ot!==V&&(s.activeTexture(V),ot=V),s.bindTexture(D,at||xt[D]),K.type=D,K.texture=at)}function F(){const D=pt[ot];D!==void 0&&D.type!==void 0&&(s.bindTexture(D.type,null),D.type=void 0,D.texture=void 0)}function $(){try{s.compressedTexImage2D.apply(s,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Q(){try{s.compressedTexImage3D.apply(s,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function q(){try{s.texSubImage2D.apply(s,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function yt(){try{s.texSubImage3D.apply(s,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function ht(){try{s.compressedTexSubImage2D.apply(s,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function mt(){try{s.compressedTexSubImage3D.apply(s,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Kt(){try{s.texStorage2D.apply(s,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function et(){try{s.texStorage3D.apply(s,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function gt(){try{s.texImage2D.apply(s,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Tt(){try{s.texImage3D.apply(s,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Ct(D){le.equals(D)===!1&&(s.scissor(D.x,D.y,D.z,D.w),le.copy(D))}function vt(D){Y.equals(D)===!1&&(s.viewport(D.x,D.y,D.z,D.w),Y.copy(D))}function Yt(D,at){let V=l.get(at);V===void 0&&(V=new WeakMap,l.set(at,V));let K=V.get(D);K===void 0&&(K=s.getUniformBlockIndex(at,D.name),V.set(D,K))}function Ft(D,at){const K=l.get(at).get(D);c.get(at)!==K&&(s.uniformBlockBinding(at,K,D.__bindingPointIndex),c.set(at,K))}function he(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),o.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),h={},ot=null,pt={},u={},d=new WeakMap,f=[],g=null,v=!1,m=null,p=null,y=null,M=null,_=null,C=null,b=null,T=new Z(0,0,0),P=0,w=!1,x=null,L=null,O=null,z=null,H=null,le.set(0,0,s.canvas.width,s.canvas.height),Y.set(0,0,s.canvas.width,s.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:ct,disable:At,bindFramebuffer:Lt,drawBuffers:Gt,useProgram:pe,setBlending:I,setMaterial:Ze,setFlipSided:Xt,setCullFace:qt,setLineWidth:wt,setPolygonOffset:ue,setScissorTest:Mt,activeTexture:R,bindTexture:S,unbindTexture:F,compressedTexImage2D:$,compressedTexImage3D:Q,texImage2D:gt,texImage3D:Tt,updateUBOMapping:Yt,uniformBlockBinding:Ft,texStorage2D:Kt,texStorage3D:et,texSubImage2D:q,texSubImage3D:yt,compressedTexSubImage2D:ht,compressedTexSubImage3D:mt,scissor:Ct,viewport:vt,reset:he}}function U0(s,t,e,i,n,r,o){const a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new it,h=new WeakMap;let u;const d=new WeakMap;let f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(R,S){return f?new OffscreenCanvas(R,S):vr("canvas")}function v(R,S,F){let $=1;const Q=Mt(R);if((Q.width>F||Q.height>F)&&($=F/Math.max(Q.width,Q.height)),$<1)if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap||typeof VideoFrame<"u"&&R instanceof VideoFrame){const q=Math.floor($*Q.width),yt=Math.floor($*Q.height);u===void 0&&(u=g(q,yt));const ht=S?g(q,yt):u;return ht.width=q,ht.height=yt,ht.getContext("2d").drawImage(R,0,0,q,yt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+Q.width+"x"+Q.height+") to ("+q+"x"+yt+")."),ht}else return"data"in R&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+Q.width+"x"+Q.height+")."),R;return R}function m(R){return R.generateMipmaps}function p(R){s.generateMipmap(R)}function y(R){return R.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:R.isWebGL3DRenderTarget?s.TEXTURE_3D:R.isWebGLArrayRenderTarget||R.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function M(R,S,F,$,Q=!1){if(R!==null){if(s[R]!==void 0)return s[R];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let q=S;if(S===s.RED&&(F===s.FLOAT&&(q=s.R32F),F===s.HALF_FLOAT&&(q=s.R16F),F===s.UNSIGNED_BYTE&&(q=s.R8)),S===s.RED_INTEGER&&(F===s.UNSIGNED_BYTE&&(q=s.R8UI),F===s.UNSIGNED_SHORT&&(q=s.R16UI),F===s.UNSIGNED_INT&&(q=s.R32UI),F===s.BYTE&&(q=s.R8I),F===s.SHORT&&(q=s.R16I),F===s.INT&&(q=s.R32I)),S===s.RG&&(F===s.FLOAT&&(q=s.RG32F),F===s.HALF_FLOAT&&(q=s.RG16F),F===s.UNSIGNED_BYTE&&(q=s.RG8)),S===s.RG_INTEGER&&(F===s.UNSIGNED_BYTE&&(q=s.RG8UI),F===s.UNSIGNED_SHORT&&(q=s.RG16UI),F===s.UNSIGNED_INT&&(q=s.RG32UI),F===s.BYTE&&(q=s.RG8I),F===s.SHORT&&(q=s.RG16I),F===s.INT&&(q=s.RG32I)),S===s.RGB_INTEGER&&(F===s.UNSIGNED_BYTE&&(q=s.RGB8UI),F===s.UNSIGNED_SHORT&&(q=s.RGB16UI),F===s.UNSIGNED_INT&&(q=s.RGB32UI),F===s.BYTE&&(q=s.RGB8I),F===s.SHORT&&(q=s.RGB16I),F===s.INT&&(q=s.RGB32I)),S===s.RGBA_INTEGER&&(F===s.UNSIGNED_BYTE&&(q=s.RGBA8UI),F===s.UNSIGNED_SHORT&&(q=s.RGBA16UI),F===s.UNSIGNED_INT&&(q=s.RGBA32UI),F===s.BYTE&&(q=s.RGBA8I),F===s.SHORT&&(q=s.RGBA16I),F===s.INT&&(q=s.RGBA32I)),S===s.RGB&&F===s.UNSIGNED_INT_5_9_9_9_REV&&(q=s.RGB9_E5),S===s.RGBA){const yt=Q?mr:Jt.getTransfer($);F===s.FLOAT&&(q=s.RGBA32F),F===s.HALF_FLOAT&&(q=s.RGBA16F),F===s.UNSIGNED_BYTE&&(q=yt===se?s.SRGB8_ALPHA8:s.RGBA8),F===s.UNSIGNED_SHORT_4_4_4_4&&(q=s.RGBA4),F===s.UNSIGNED_SHORT_5_5_5_1&&(q=s.RGB5_A1)}return(q===s.R16F||q===s.R32F||q===s.RG16F||q===s.RG32F||q===s.RGBA16F||q===s.RGBA32F)&&t.get("EXT_color_buffer_float"),q}function _(R,S){let F;return R?S===null||S===un||S===qn?F=s.DEPTH24_STENCIL8:S===pi?F=s.DEPTH32F_STENCIL8:S===Es&&(F=s.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):S===null||S===un||S===qn?F=s.DEPTH_COMPONENT24:S===pi?F=s.DEPTH_COMPONENT32F:S===Es&&(F=s.DEPTH_COMPONENT16),F}function C(R,S){return m(R)===!0||R.isFramebufferTexture&&R.minFilter!==Ke&&R.minFilter!==ui?Math.log2(Math.max(S.width,S.height))+1:R.mipmaps!==void 0&&R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?S.mipmaps.length:1}function b(R){const S=R.target;S.removeEventListener("dispose",b),P(S),S.isVideoTexture&&h.delete(S)}function T(R){const S=R.target;S.removeEventListener("dispose",T),x(S)}function P(R){const S=i.get(R);if(S.__webglInit===void 0)return;const F=R.source,$=d.get(F);if($){const Q=$[S.__cacheKey];Q.usedTimes--,Q.usedTimes===0&&w(R),Object.keys($).length===0&&d.delete(F)}i.remove(R)}function w(R){const S=i.get(R);s.deleteTexture(S.__webglTexture);const F=R.source,$=d.get(F);delete $[S.__cacheKey],o.memory.textures--}function x(R){const S=i.get(R);if(R.depthTexture&&(R.depthTexture.dispose(),i.remove(R.depthTexture)),R.isWebGLCubeRenderTarget)for(let $=0;$<6;$++){if(Array.isArray(S.__webglFramebuffer[$]))for(let Q=0;Q<S.__webglFramebuffer[$].length;Q++)s.deleteFramebuffer(S.__webglFramebuffer[$][Q]);else s.deleteFramebuffer(S.__webglFramebuffer[$]);S.__webglDepthbuffer&&s.deleteRenderbuffer(S.__webglDepthbuffer[$])}else{if(Array.isArray(S.__webglFramebuffer))for(let $=0;$<S.__webglFramebuffer.length;$++)s.deleteFramebuffer(S.__webglFramebuffer[$]);else s.deleteFramebuffer(S.__webglFramebuffer);if(S.__webglDepthbuffer&&s.deleteRenderbuffer(S.__webglDepthbuffer),S.__webglMultisampledFramebuffer&&s.deleteFramebuffer(S.__webglMultisampledFramebuffer),S.__webglColorRenderbuffer)for(let $=0;$<S.__webglColorRenderbuffer.length;$++)S.__webglColorRenderbuffer[$]&&s.deleteRenderbuffer(S.__webglColorRenderbuffer[$]);S.__webglDepthRenderbuffer&&s.deleteRenderbuffer(S.__webglDepthRenderbuffer)}const F=R.textures;for(let $=0,Q=F.length;$<Q;$++){const q=i.get(F[$]);q.__webglTexture&&(s.deleteTexture(q.__webglTexture),o.memory.textures--),i.remove(F[$])}i.remove(R)}let L=0;function O(){L=0}function z(){const R=L;return R>=n.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+R+" texture units while this GPU supports only "+n.maxTextures),L+=1,R}function H(R){const S=[];return S.push(R.wrapS),S.push(R.wrapT),S.push(R.wrapR||0),S.push(R.magFilter),S.push(R.minFilter),S.push(R.anisotropy),S.push(R.internalFormat),S.push(R.format),S.push(R.type),S.push(R.generateMipmaps),S.push(R.premultiplyAlpha),S.push(R.flipY),S.push(R.unpackAlignment),S.push(R.colorSpace),S.join()}function X(R,S){const F=i.get(R);if(R.isVideoTexture&&wt(R),R.isRenderTargetTexture===!1&&R.version>0&&F.__version!==R.version){const $=R.image;if($===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if($.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Y(F,R,S);return}}e.bindTexture(s.TEXTURE_2D,F.__webglTexture,s.TEXTURE0+S)}function W(R,S){const F=i.get(R);if(R.version>0&&F.__version!==R.version){Y(F,R,S);return}e.bindTexture(s.TEXTURE_2D_ARRAY,F.__webglTexture,s.TEXTURE0+S)}function J(R,S){const F=i.get(R);if(R.version>0&&F.__version!==R.version){Y(F,R,S);return}e.bindTexture(s.TEXTURE_3D,F.__webglTexture,s.TEXTURE0+S)}function G(R,S){const F=i.get(R);if(R.version>0&&F.__version!==R.version){st(F,R,S);return}e.bindTexture(s.TEXTURE_CUBE_MAP,F.__webglTexture,s.TEXTURE0+S)}const ot={[ws]:s.REPEAT,[an]:s.CLAMP_TO_EDGE,[Ao]:s.MIRRORED_REPEAT},pt={[Ke]:s.NEAREST,[Uh]:s.NEAREST_MIPMAP_NEAREST,[Is]:s.NEAREST_MIPMAP_LINEAR,[ui]:s.LINEAR,[Ar]:s.LINEAR_MIPMAP_NEAREST,[Vi]:s.LINEAR_MIPMAP_LINEAR},St={[zh]:s.NEVER,[Wh]:s.ALWAYS,[Bh]:s.LESS,[xc]:s.LEQUAL,[kh]:s.EQUAL,[Vh]:s.GEQUAL,[Hh]:s.GREATER,[Gh]:s.NOTEQUAL};function Ht(R,S){if(S.type===pi&&t.has("OES_texture_float_linear")===!1&&(S.magFilter===ui||S.magFilter===Ar||S.magFilter===Is||S.magFilter===Vi||S.minFilter===ui||S.minFilter===Ar||S.minFilter===Is||S.minFilter===Vi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(R,s.TEXTURE_WRAP_S,ot[S.wrapS]),s.texParameteri(R,s.TEXTURE_WRAP_T,ot[S.wrapT]),(R===s.TEXTURE_3D||R===s.TEXTURE_2D_ARRAY)&&s.texParameteri(R,s.TEXTURE_WRAP_R,ot[S.wrapR]),s.texParameteri(R,s.TEXTURE_MAG_FILTER,pt[S.magFilter]),s.texParameteri(R,s.TEXTURE_MIN_FILTER,pt[S.minFilter]),S.compareFunction&&(s.texParameteri(R,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(R,s.TEXTURE_COMPARE_FUNC,St[S.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(S.magFilter===Ke||S.minFilter!==Is&&S.minFilter!==Vi||S.type===pi&&t.has("OES_texture_float_linear")===!1)return;if(S.anisotropy>1||i.get(S).__currentAnisotropy){const F=t.get("EXT_texture_filter_anisotropic");s.texParameterf(R,F.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(S.anisotropy,n.getMaxAnisotropy())),i.get(S).__currentAnisotropy=S.anisotropy}}}function le(R,S){let F=!1;R.__webglInit===void 0&&(R.__webglInit=!0,S.addEventListener("dispose",b));const $=S.source;let Q=d.get($);Q===void 0&&(Q={},d.set($,Q));const q=H(S);if(q!==R.__cacheKey){Q[q]===void 0&&(Q[q]={texture:s.createTexture(),usedTimes:0},o.memory.textures++,F=!0),Q[q].usedTimes++;const yt=Q[R.__cacheKey];yt!==void 0&&(Q[R.__cacheKey].usedTimes--,yt.usedTimes===0&&w(S)),R.__cacheKey=q,R.__webglTexture=Q[q].texture}return F}function Y(R,S,F){let $=s.TEXTURE_2D;(S.isDataArrayTexture||S.isCompressedArrayTexture)&&($=s.TEXTURE_2D_ARRAY),S.isData3DTexture&&($=s.TEXTURE_3D);const Q=le(R,S),q=S.source;e.bindTexture($,R.__webglTexture,s.TEXTURE0+F);const yt=i.get(q);if(q.version!==yt.__version||Q===!0){e.activeTexture(s.TEXTURE0+F);const ht=Jt.getPrimaries(Jt.workingColorSpace),mt=S.colorSpace===ei?null:Jt.getPrimaries(S.colorSpace),Kt=S.colorSpace===ei||ht===mt?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,S.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,S.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Kt);let et=v(S.image,!1,n.maxTextureSize);et=ue(S,et);const gt=r.convert(S.format,S.colorSpace),Tt=r.convert(S.type);let Ct=M(S.internalFormat,gt,Tt,S.colorSpace,S.isVideoTexture);Ht($,S);let vt;const Yt=S.mipmaps,Ft=S.isVideoTexture!==!0,he=yt.__version===void 0||Q===!0,D=q.dataReady,at=C(S,et);if(S.isDepthTexture)Ct=_(S.format===Yn,S.type),he&&(Ft?e.texStorage2D(s.TEXTURE_2D,1,Ct,et.width,et.height):e.texImage2D(s.TEXTURE_2D,0,Ct,et.width,et.height,0,gt,Tt,null));else if(S.isDataTexture)if(Yt.length>0){Ft&&he&&e.texStorage2D(s.TEXTURE_2D,at,Ct,Yt[0].width,Yt[0].height);for(let V=0,K=Yt.length;V<K;V++)vt=Yt[V],Ft?D&&e.texSubImage2D(s.TEXTURE_2D,V,0,0,vt.width,vt.height,gt,Tt,vt.data):e.texImage2D(s.TEXTURE_2D,V,Ct,vt.width,vt.height,0,gt,Tt,vt.data);S.generateMipmaps=!1}else Ft?(he&&e.texStorage2D(s.TEXTURE_2D,at,Ct,et.width,et.height),D&&e.texSubImage2D(s.TEXTURE_2D,0,0,0,et.width,et.height,gt,Tt,et.data)):e.texImage2D(s.TEXTURE_2D,0,Ct,et.width,et.height,0,gt,Tt,et.data);else if(S.isCompressedTexture)if(S.isCompressedArrayTexture){Ft&&he&&e.texStorage3D(s.TEXTURE_2D_ARRAY,at,Ct,Yt[0].width,Yt[0].height,et.depth);for(let V=0,K=Yt.length;V<K;V++)if(vt=Yt[V],S.format!==si)if(gt!==null)if(Ft){if(D)if(S.layerUpdates.size>0){const dt=gl(vt.width,vt.height,S.format,S.type);for(const ut of S.layerUpdates){const Nt=vt.data.subarray(ut*dt/vt.data.BYTES_PER_ELEMENT,(ut+1)*dt/vt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,V,0,0,ut,vt.width,vt.height,1,gt,Nt)}S.clearLayerUpdates()}else e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,V,0,0,0,vt.width,vt.height,et.depth,gt,vt.data)}else e.compressedTexImage3D(s.TEXTURE_2D_ARRAY,V,Ct,vt.width,vt.height,et.depth,0,vt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Ft?D&&e.texSubImage3D(s.TEXTURE_2D_ARRAY,V,0,0,0,vt.width,vt.height,et.depth,gt,Tt,vt.data):e.texImage3D(s.TEXTURE_2D_ARRAY,V,Ct,vt.width,vt.height,et.depth,0,gt,Tt,vt.data)}else{Ft&&he&&e.texStorage2D(s.TEXTURE_2D,at,Ct,Yt[0].width,Yt[0].height);for(let V=0,K=Yt.length;V<K;V++)vt=Yt[V],S.format!==si?gt!==null?Ft?D&&e.compressedTexSubImage2D(s.TEXTURE_2D,V,0,0,vt.width,vt.height,gt,vt.data):e.compressedTexImage2D(s.TEXTURE_2D,V,Ct,vt.width,vt.height,0,vt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ft?D&&e.texSubImage2D(s.TEXTURE_2D,V,0,0,vt.width,vt.height,gt,Tt,vt.data):e.texImage2D(s.TEXTURE_2D,V,Ct,vt.width,vt.height,0,gt,Tt,vt.data)}else if(S.isDataArrayTexture)if(Ft){if(he&&e.texStorage3D(s.TEXTURE_2D_ARRAY,at,Ct,et.width,et.height,et.depth),D)if(S.layerUpdates.size>0){const V=gl(et.width,et.height,S.format,S.type);for(const K of S.layerUpdates){const dt=et.data.subarray(K*V/et.data.BYTES_PER_ELEMENT,(K+1)*V/et.data.BYTES_PER_ELEMENT);e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,K,et.width,et.height,1,gt,Tt,dt)}S.clearLayerUpdates()}else e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,et.width,et.height,et.depth,gt,Tt,et.data)}else e.texImage3D(s.TEXTURE_2D_ARRAY,0,Ct,et.width,et.height,et.depth,0,gt,Tt,et.data);else if(S.isData3DTexture)Ft?(he&&e.texStorage3D(s.TEXTURE_3D,at,Ct,et.width,et.height,et.depth),D&&e.texSubImage3D(s.TEXTURE_3D,0,0,0,0,et.width,et.height,et.depth,gt,Tt,et.data)):e.texImage3D(s.TEXTURE_3D,0,Ct,et.width,et.height,et.depth,0,gt,Tt,et.data);else if(S.isFramebufferTexture){if(he)if(Ft)e.texStorage2D(s.TEXTURE_2D,at,Ct,et.width,et.height);else{let V=et.width,K=et.height;for(let dt=0;dt<at;dt++)e.texImage2D(s.TEXTURE_2D,dt,Ct,V,K,0,gt,Tt,null),V>>=1,K>>=1}}else if(Yt.length>0){if(Ft&&he){const V=Mt(Yt[0]);e.texStorage2D(s.TEXTURE_2D,at,Ct,V.width,V.height)}for(let V=0,K=Yt.length;V<K;V++)vt=Yt[V],Ft?D&&e.texSubImage2D(s.TEXTURE_2D,V,0,0,gt,Tt,vt):e.texImage2D(s.TEXTURE_2D,V,Ct,gt,Tt,vt);S.generateMipmaps=!1}else if(Ft){if(he){const V=Mt(et);e.texStorage2D(s.TEXTURE_2D,at,Ct,V.width,V.height)}D&&e.texSubImage2D(s.TEXTURE_2D,0,0,0,gt,Tt,et)}else e.texImage2D(s.TEXTURE_2D,0,Ct,gt,Tt,et);m(S)&&p($),yt.__version=q.version,S.onUpdate&&S.onUpdate(S)}R.__version=S.version}function st(R,S,F){if(S.image.length!==6)return;const $=le(R,S),Q=S.source;e.bindTexture(s.TEXTURE_CUBE_MAP,R.__webglTexture,s.TEXTURE0+F);const q=i.get(Q);if(Q.version!==q.__version||$===!0){e.activeTexture(s.TEXTURE0+F);const yt=Jt.getPrimaries(Jt.workingColorSpace),ht=S.colorSpace===ei?null:Jt.getPrimaries(S.colorSpace),mt=S.colorSpace===ei||yt===ht?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,S.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,S.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,mt);const Kt=S.isCompressedTexture||S.image[0].isCompressedTexture,et=S.image[0]&&S.image[0].isDataTexture,gt=[];for(let K=0;K<6;K++)!Kt&&!et?gt[K]=v(S.image[K],!0,n.maxCubemapSize):gt[K]=et?S.image[K].image:S.image[K],gt[K]=ue(S,gt[K]);const Tt=gt[0],Ct=r.convert(S.format,S.colorSpace),vt=r.convert(S.type),Yt=M(S.internalFormat,Ct,vt,S.colorSpace),Ft=S.isVideoTexture!==!0,he=q.__version===void 0||$===!0,D=Q.dataReady;let at=C(S,Tt);Ht(s.TEXTURE_CUBE_MAP,S);let V;if(Kt){Ft&&he&&e.texStorage2D(s.TEXTURE_CUBE_MAP,at,Yt,Tt.width,Tt.height);for(let K=0;K<6;K++){V=gt[K].mipmaps;for(let dt=0;dt<V.length;dt++){const ut=V[dt];S.format!==si?Ct!==null?Ft?D&&e.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+K,dt,0,0,ut.width,ut.height,Ct,ut.data):e.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+K,dt,Yt,ut.width,ut.height,0,ut.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ft?D&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+K,dt,0,0,ut.width,ut.height,Ct,vt,ut.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+K,dt,Yt,ut.width,ut.height,0,Ct,vt,ut.data)}}}else{if(V=S.mipmaps,Ft&&he){V.length>0&&at++;const K=Mt(gt[0]);e.texStorage2D(s.TEXTURE_CUBE_MAP,at,Yt,K.width,K.height)}for(let K=0;K<6;K++)if(et){Ft?D&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+K,0,0,0,gt[K].width,gt[K].height,Ct,vt,gt[K].data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+K,0,Yt,gt[K].width,gt[K].height,0,Ct,vt,gt[K].data);for(let dt=0;dt<V.length;dt++){const Nt=V[dt].image[K].image;Ft?D&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+K,dt+1,0,0,Nt.width,Nt.height,Ct,vt,Nt.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+K,dt+1,Yt,Nt.width,Nt.height,0,Ct,vt,Nt.data)}}else{Ft?D&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+K,0,0,0,Ct,vt,gt[K]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+K,0,Yt,Ct,vt,gt[K]);for(let dt=0;dt<V.length;dt++){const ut=V[dt];Ft?D&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+K,dt+1,0,0,Ct,vt,ut.image[K]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+K,dt+1,Yt,Ct,vt,ut.image[K])}}}m(S)&&p(s.TEXTURE_CUBE_MAP),q.__version=Q.version,S.onUpdate&&S.onUpdate(S)}R.__version=S.version}function xt(R,S,F,$,Q,q){const yt=r.convert(F.format,F.colorSpace),ht=r.convert(F.type),mt=M(F.internalFormat,yt,ht,F.colorSpace),Kt=i.get(S),et=i.get(F);if(et.__renderTarget=S,!Kt.__hasExternalTextures){const gt=Math.max(1,S.width>>q),Tt=Math.max(1,S.height>>q);Q===s.TEXTURE_3D||Q===s.TEXTURE_2D_ARRAY?e.texImage3D(Q,q,mt,gt,Tt,S.depth,0,yt,ht,null):e.texImage2D(Q,q,mt,gt,Tt,0,yt,ht,null)}e.bindFramebuffer(s.FRAMEBUFFER,R),qt(S)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,$,Q,et.__webglTexture,0,Xt(S)):(Q===s.TEXTURE_2D||Q>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&Q<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,$,Q,et.__webglTexture,q),e.bindFramebuffer(s.FRAMEBUFFER,null)}function ct(R,S,F){if(s.bindRenderbuffer(s.RENDERBUFFER,R),S.depthBuffer){const $=S.depthTexture,Q=$&&$.isDepthTexture?$.type:null,q=_(S.stencilBuffer,Q),yt=S.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,ht=Xt(S);qt(S)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,ht,q,S.width,S.height):F?s.renderbufferStorageMultisample(s.RENDERBUFFER,ht,q,S.width,S.height):s.renderbufferStorage(s.RENDERBUFFER,q,S.width,S.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,yt,s.RENDERBUFFER,R)}else{const $=S.textures;for(let Q=0;Q<$.length;Q++){const q=$[Q],yt=r.convert(q.format,q.colorSpace),ht=r.convert(q.type),mt=M(q.internalFormat,yt,ht,q.colorSpace),Kt=Xt(S);F&&qt(S)===!1?s.renderbufferStorageMultisample(s.RENDERBUFFER,Kt,mt,S.width,S.height):qt(S)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,Kt,mt,S.width,S.height):s.renderbufferStorage(s.RENDERBUFFER,mt,S.width,S.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function At(R,S){if(S&&S.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(s.FRAMEBUFFER,R),!(S.depthTexture&&S.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const $=i.get(S.depthTexture);$.__renderTarget=S,(!$.__webglTexture||S.depthTexture.image.width!==S.width||S.depthTexture.image.height!==S.height)&&(S.depthTexture.image.width=S.width,S.depthTexture.image.height=S.height,S.depthTexture.needsUpdate=!0),X(S.depthTexture,0);const Q=$.__webglTexture,q=Xt(S);if(S.depthTexture.format===kn)qt(S)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,Q,0,q):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,Q,0);else if(S.depthTexture.format===Yn)qt(S)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,Q,0,q):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,Q,0);else throw new Error("Unknown depthTexture format")}function Lt(R){const S=i.get(R),F=R.isWebGLCubeRenderTarget===!0;if(S.__boundDepthTexture!==R.depthTexture){const $=R.depthTexture;if(S.__depthDisposeCallback&&S.__depthDisposeCallback(),$){const Q=()=>{delete S.__boundDepthTexture,delete S.__depthDisposeCallback,$.removeEventListener("dispose",Q)};$.addEventListener("dispose",Q),S.__depthDisposeCallback=Q}S.__boundDepthTexture=$}if(R.depthTexture&&!S.__autoAllocateDepthBuffer){if(F)throw new Error("target.depthTexture not supported in Cube render targets");At(S.__webglFramebuffer,R)}else if(F){S.__webglDepthbuffer=[];for(let $=0;$<6;$++)if(e.bindFramebuffer(s.FRAMEBUFFER,S.__webglFramebuffer[$]),S.__webglDepthbuffer[$]===void 0)S.__webglDepthbuffer[$]=s.createRenderbuffer(),ct(S.__webglDepthbuffer[$],R,!1);else{const Q=R.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,q=S.__webglDepthbuffer[$];s.bindRenderbuffer(s.RENDERBUFFER,q),s.framebufferRenderbuffer(s.FRAMEBUFFER,Q,s.RENDERBUFFER,q)}}else if(e.bindFramebuffer(s.FRAMEBUFFER,S.__webglFramebuffer),S.__webglDepthbuffer===void 0)S.__webglDepthbuffer=s.createRenderbuffer(),ct(S.__webglDepthbuffer,R,!1);else{const $=R.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Q=S.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,Q),s.framebufferRenderbuffer(s.FRAMEBUFFER,$,s.RENDERBUFFER,Q)}e.bindFramebuffer(s.FRAMEBUFFER,null)}function Gt(R,S,F){const $=i.get(R);S!==void 0&&xt($.__webglFramebuffer,R,R.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),F!==void 0&&Lt(R)}function pe(R){const S=R.texture,F=i.get(R),$=i.get(S);R.addEventListener("dispose",T);const Q=R.textures,q=R.isWebGLCubeRenderTarget===!0,yt=Q.length>1;if(yt||($.__webglTexture===void 0&&($.__webglTexture=s.createTexture()),$.__version=S.version,o.memory.textures++),q){F.__webglFramebuffer=[];for(let ht=0;ht<6;ht++)if(S.mipmaps&&S.mipmaps.length>0){F.__webglFramebuffer[ht]=[];for(let mt=0;mt<S.mipmaps.length;mt++)F.__webglFramebuffer[ht][mt]=s.createFramebuffer()}else F.__webglFramebuffer[ht]=s.createFramebuffer()}else{if(S.mipmaps&&S.mipmaps.length>0){F.__webglFramebuffer=[];for(let ht=0;ht<S.mipmaps.length;ht++)F.__webglFramebuffer[ht]=s.createFramebuffer()}else F.__webglFramebuffer=s.createFramebuffer();if(yt)for(let ht=0,mt=Q.length;ht<mt;ht++){const Kt=i.get(Q[ht]);Kt.__webglTexture===void 0&&(Kt.__webglTexture=s.createTexture(),o.memory.textures++)}if(R.samples>0&&qt(R)===!1){F.__webglMultisampledFramebuffer=s.createFramebuffer(),F.__webglColorRenderbuffer=[],e.bindFramebuffer(s.FRAMEBUFFER,F.__webglMultisampledFramebuffer);for(let ht=0;ht<Q.length;ht++){const mt=Q[ht];F.__webglColorRenderbuffer[ht]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,F.__webglColorRenderbuffer[ht]);const Kt=r.convert(mt.format,mt.colorSpace),et=r.convert(mt.type),gt=M(mt.internalFormat,Kt,et,mt.colorSpace,R.isXRRenderTarget===!0),Tt=Xt(R);s.renderbufferStorageMultisample(s.RENDERBUFFER,Tt,gt,R.width,R.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+ht,s.RENDERBUFFER,F.__webglColorRenderbuffer[ht])}s.bindRenderbuffer(s.RENDERBUFFER,null),R.depthBuffer&&(F.__webglDepthRenderbuffer=s.createRenderbuffer(),ct(F.__webglDepthRenderbuffer,R,!0)),e.bindFramebuffer(s.FRAMEBUFFER,null)}}if(q){e.bindTexture(s.TEXTURE_CUBE_MAP,$.__webglTexture),Ht(s.TEXTURE_CUBE_MAP,S);for(let ht=0;ht<6;ht++)if(S.mipmaps&&S.mipmaps.length>0)for(let mt=0;mt<S.mipmaps.length;mt++)xt(F.__webglFramebuffer[ht][mt],R,S,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+ht,mt);else xt(F.__webglFramebuffer[ht],R,S,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+ht,0);m(S)&&p(s.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(yt){for(let ht=0,mt=Q.length;ht<mt;ht++){const Kt=Q[ht],et=i.get(Kt);e.bindTexture(s.TEXTURE_2D,et.__webglTexture),Ht(s.TEXTURE_2D,Kt),xt(F.__webglFramebuffer,R,Kt,s.COLOR_ATTACHMENT0+ht,s.TEXTURE_2D,0),m(Kt)&&p(s.TEXTURE_2D)}e.unbindTexture()}else{let ht=s.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(ht=R.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(ht,$.__webglTexture),Ht(ht,S),S.mipmaps&&S.mipmaps.length>0)for(let mt=0;mt<S.mipmaps.length;mt++)xt(F.__webglFramebuffer[mt],R,S,s.COLOR_ATTACHMENT0,ht,mt);else xt(F.__webglFramebuffer,R,S,s.COLOR_ATTACHMENT0,ht,0);m(S)&&p(ht),e.unbindTexture()}R.depthBuffer&&Lt(R)}function $t(R){const S=R.textures;for(let F=0,$=S.length;F<$;F++){const Q=S[F];if(m(Q)){const q=y(R),yt=i.get(Q).__webglTexture;e.bindTexture(q,yt),p(q),e.unbindTexture()}}}const _e=[],I=[];function Ze(R){if(R.samples>0){if(qt(R)===!1){const S=R.textures,F=R.width,$=R.height;let Q=s.COLOR_BUFFER_BIT;const q=R.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,yt=i.get(R),ht=S.length>1;if(ht)for(let mt=0;mt<S.length;mt++)e.bindFramebuffer(s.FRAMEBUFFER,yt.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+mt,s.RENDERBUFFER,null),e.bindFramebuffer(s.FRAMEBUFFER,yt.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+mt,s.TEXTURE_2D,null,0);e.bindFramebuffer(s.READ_FRAMEBUFFER,yt.__webglMultisampledFramebuffer),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,yt.__webglFramebuffer);for(let mt=0;mt<S.length;mt++){if(R.resolveDepthBuffer&&(R.depthBuffer&&(Q|=s.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&(Q|=s.STENCIL_BUFFER_BIT)),ht){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,yt.__webglColorRenderbuffer[mt]);const Kt=i.get(S[mt]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,Kt,0)}s.blitFramebuffer(0,0,F,$,0,0,F,$,Q,s.NEAREST),c===!0&&(_e.length=0,I.length=0,_e.push(s.COLOR_ATTACHMENT0+mt),R.depthBuffer&&R.resolveDepthBuffer===!1&&(_e.push(q),I.push(q),s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,I)),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,_e))}if(e.bindFramebuffer(s.READ_FRAMEBUFFER,null),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),ht)for(let mt=0;mt<S.length;mt++){e.bindFramebuffer(s.FRAMEBUFFER,yt.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+mt,s.RENDERBUFFER,yt.__webglColorRenderbuffer[mt]);const Kt=i.get(S[mt]).__webglTexture;e.bindFramebuffer(s.FRAMEBUFFER,yt.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+mt,s.TEXTURE_2D,Kt,0)}e.bindFramebuffer(s.DRAW_FRAMEBUFFER,yt.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.resolveDepthBuffer===!1&&c){const S=R.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[S])}}}function Xt(R){return Math.min(n.maxSamples,R.samples)}function qt(R){const S=i.get(R);return R.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&S.__useRenderToTexture!==!1}function wt(R){const S=o.render.frame;h.get(R)!==S&&(h.set(R,S),R.update())}function ue(R,S){const F=R.colorSpace,$=R.format,Q=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||F!==$n&&F!==ei&&(Jt.getTransfer(F)===se?($!==si||Q!==Ui)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",F)),S}function Mt(R){return typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement?(l.width=R.naturalWidth||R.width,l.height=R.naturalHeight||R.height):typeof VideoFrame<"u"&&R instanceof VideoFrame?(l.width=R.displayWidth,l.height=R.displayHeight):(l.width=R.width,l.height=R.height),l}this.allocateTextureUnit=z,this.resetTextureUnits=O,this.setTexture2D=X,this.setTexture2DArray=W,this.setTexture3D=J,this.setTextureCube=G,this.rebindTextures=Gt,this.setupRenderTarget=pe,this.updateRenderTargetMipmap=$t,this.updateMultisampleRenderTarget=Ze,this.setupDepthRenderbuffer=Lt,this.setupFrameBufferTexture=xt,this.useMultisampledRTT=qt}function N0(s,t){function e(i,n=ei){let r;const o=Jt.getTransfer(n);if(i===Ui)return s.UNSIGNED_BYTE;if(i===la)return s.UNSIGNED_SHORT_4_4_4_4;if(i===ca)return s.UNSIGNED_SHORT_5_5_5_1;if(i===uc)return s.UNSIGNED_INT_5_9_9_9_REV;if(i===cc)return s.BYTE;if(i===hc)return s.SHORT;if(i===Es)return s.UNSIGNED_SHORT;if(i===aa)return s.INT;if(i===un)return s.UNSIGNED_INT;if(i===pi)return s.FLOAT;if(i===Ci)return s.HALF_FLOAT;if(i===dc)return s.ALPHA;if(i===fc)return s.RGB;if(i===si)return s.RGBA;if(i===pc)return s.LUMINANCE;if(i===mc)return s.LUMINANCE_ALPHA;if(i===kn)return s.DEPTH_COMPONENT;if(i===Yn)return s.DEPTH_STENCIL;if(i===ha)return s.RED;if(i===ua)return s.RED_INTEGER;if(i===gc)return s.RG;if(i===da)return s.RG_INTEGER;if(i===fa)return s.RGBA_INTEGER;if(i===lr||i===cr||i===hr||i===ur)if(o===se)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===lr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===cr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===hr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===ur)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===lr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===cr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===hr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===ur)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Ro||i===Co||i===Po||i===Lo)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===Ro)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Co)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Po)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Lo)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Io||i===Do||i===Uo)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===Io||i===Do)return o===se?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===Uo)return o===se?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===No||i===Oo||i===Fo||i===zo||i===Bo||i===ko||i===Ho||i===Go||i===Vo||i===Wo||i===Xo||i===qo||i===Yo||i===$o)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===No)return o===se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Oo)return o===se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Fo)return o===se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===zo)return o===se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Bo)return o===se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===ko)return o===se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Ho)return o===se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Go)return o===se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Vo)return o===se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Wo)return o===se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Xo)return o===se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===qo)return o===se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Yo)return o===se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===$o)return o===se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===dr||i===Ko||i===Zo)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===dr)return o===se?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Ko)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Zo)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===vc||i===Jo||i===jo||i===Qo)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===dr)return r.COMPRESSED_RED_RGTC1_EXT;if(i===Jo)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===jo)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Qo)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===qn?s.UNSIGNED_INT_24_8:s[i]!==void 0?s[i]:null}return{convert:e}}const O0={type:"move"};class ao{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new We,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new We,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new A,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new A),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new We,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new A,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new A),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let n=null,r=null,o=null;const a=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){o=!0;for(const v of t.hand.values()){const m=e.getJointPose(v,i),p=this._getHandJoint(l,v);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}const h=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,g=.005;l.inputState.pinching&&d>f+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&d<=f-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(n=e.getPose(t.targetRaySpace,i),n===null&&r!==null&&(n=r),n!==null&&(a.matrix.fromArray(n.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,n.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(n.linearVelocity)):a.hasLinearVelocity=!1,n.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(n.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(O0)))}return a!==null&&(a.visible=n!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const i=new We;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}}const F0=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,z0=`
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

}`;class B0{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,i){if(this.texture===null){const n=new Oe,r=t.properties.get(n);r.__webglTexture=e.texture,(e.depthNear!==i.depthNear||e.depthFar!==i.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,i=new me({vertexShader:F0,fragmentShader:z0,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new j(new dn(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class k0 extends ts{constructor(t,e){super();const i=this;let n=null,r=1,o=null,a="local-floor",c=1,l=null,h=null,u=null,d=null,f=null,g=null;const v=new B0,m=e.getContextAttributes();let p=null,y=null;const M=[],_=[],C=new it;let b=null;const T=new Ve;T.viewport=new ae;const P=new Ve;P.viewport=new ae;const w=[T,P],x=new od;let L=null,O=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Y){let st=M[Y];return st===void 0&&(st=new ao,M[Y]=st),st.getTargetRaySpace()},this.getControllerGrip=function(Y){let st=M[Y];return st===void 0&&(st=new ao,M[Y]=st),st.getGripSpace()},this.getHand=function(Y){let st=M[Y];return st===void 0&&(st=new ao,M[Y]=st),st.getHandSpace()};function z(Y){const st=_.indexOf(Y.inputSource);if(st===-1)return;const xt=M[st];xt!==void 0&&(xt.update(Y.inputSource,Y.frame,l||o),xt.dispatchEvent({type:Y.type,data:Y.inputSource}))}function H(){n.removeEventListener("select",z),n.removeEventListener("selectstart",z),n.removeEventListener("selectend",z),n.removeEventListener("squeeze",z),n.removeEventListener("squeezestart",z),n.removeEventListener("squeezeend",z),n.removeEventListener("end",H),n.removeEventListener("inputsourceschange",X);for(let Y=0;Y<M.length;Y++){const st=_[Y];st!==null&&(_[Y]=null,M[Y].disconnect(st))}L=null,O=null,v.reset(),t.setRenderTarget(p),f=null,d=null,u=null,n=null,y=null,le.stop(),i.isPresenting=!1,t.setPixelRatio(b),t.setSize(C.width,C.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Y){r=Y,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Y){a=Y,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(Y){l=Y},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u},this.getFrame=function(){return g},this.getSession=function(){return n},this.setSession=async function(Y){if(n=Y,n!==null){if(p=t.getRenderTarget(),n.addEventListener("select",z),n.addEventListener("selectstart",z),n.addEventListener("selectend",z),n.addEventListener("squeeze",z),n.addEventListener("squeezestart",z),n.addEventListener("squeezeend",z),n.addEventListener("end",H),n.addEventListener("inputsourceschange",X),m.xrCompatible!==!0&&await e.makeXRCompatible(),b=t.getPixelRatio(),t.getSize(C),n.enabledFeatures!==void 0&&n.enabledFeatures.includes("layers")){let xt=null,ct=null,At=null;m.depth&&(At=m.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,xt=m.stencil?Yn:kn,ct=m.stencil?qn:un);const Lt={colorFormat:e.RGBA8,depthFormat:At,scaleFactor:r};u=new XRWebGLBinding(n,e),d=u.createProjectionLayer(Lt),n.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),y=new di(d.textureWidth,d.textureHeight,{format:si,type:Ui,depthTexture:new Dc(d.textureWidth,d.textureHeight,ct,void 0,void 0,void 0,void 0,void 0,void 0,xt),stencilBuffer:m.stencil,colorSpace:t.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1})}else{const xt={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(n,e,xt),n.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),y=new di(f.framebufferWidth,f.framebufferHeight,{format:si,type:Ui,colorSpace:t.outputColorSpace,stencilBuffer:m.stencil})}y.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await n.requestReferenceSpace(a),le.setContext(n),le.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(n!==null)return n.environmentBlendMode},this.getDepthTexture=function(){return v.getDepthTexture()};function X(Y){for(let st=0;st<Y.removed.length;st++){const xt=Y.removed[st],ct=_.indexOf(xt);ct>=0&&(_[ct]=null,M[ct].disconnect(xt))}for(let st=0;st<Y.added.length;st++){const xt=Y.added[st];let ct=_.indexOf(xt);if(ct===-1){for(let Lt=0;Lt<M.length;Lt++)if(Lt>=_.length){_.push(xt),ct=Lt;break}else if(_[Lt]===null){_[Lt]=xt,ct=Lt;break}if(ct===-1)break}const At=M[ct];At&&At.connect(xt)}}const W=new A,J=new A;function G(Y,st,xt){W.setFromMatrixPosition(st.matrixWorld),J.setFromMatrixPosition(xt.matrixWorld);const ct=W.distanceTo(J),At=st.projectionMatrix.elements,Lt=xt.projectionMatrix.elements,Gt=At[14]/(At[10]-1),pe=At[14]/(At[10]+1),$t=(At[9]+1)/At[5],_e=(At[9]-1)/At[5],I=(At[8]-1)/At[0],Ze=(Lt[8]+1)/Lt[0],Xt=Gt*I,qt=Gt*Ze,wt=ct/(-I+Ze),ue=wt*-I;if(st.matrixWorld.decompose(Y.position,Y.quaternion,Y.scale),Y.translateX(ue),Y.translateZ(wt),Y.matrixWorld.compose(Y.position,Y.quaternion,Y.scale),Y.matrixWorldInverse.copy(Y.matrixWorld).invert(),At[10]===-1)Y.projectionMatrix.copy(st.projectionMatrix),Y.projectionMatrixInverse.copy(st.projectionMatrixInverse);else{const Mt=Gt+wt,R=pe+wt,S=Xt-ue,F=qt+(ct-ue),$=$t*pe/R*Mt,Q=_e*pe/R*Mt;Y.projectionMatrix.makePerspective(S,F,$,Q,Mt,R),Y.projectionMatrixInverse.copy(Y.projectionMatrix).invert()}}function ot(Y,st){st===null?Y.matrixWorld.copy(Y.matrix):Y.matrixWorld.multiplyMatrices(st.matrixWorld,Y.matrix),Y.matrixWorldInverse.copy(Y.matrixWorld).invert()}this.updateCamera=function(Y){if(n===null)return;let st=Y.near,xt=Y.far;v.texture!==null&&(v.depthNear>0&&(st=v.depthNear),v.depthFar>0&&(xt=v.depthFar)),x.near=P.near=T.near=st,x.far=P.far=T.far=xt,(L!==x.near||O!==x.far)&&(n.updateRenderState({depthNear:x.near,depthFar:x.far}),L=x.near,O=x.far),T.layers.mask=Y.layers.mask|2,P.layers.mask=Y.layers.mask|4,x.layers.mask=T.layers.mask|P.layers.mask;const ct=Y.parent,At=x.cameras;ot(x,ct);for(let Lt=0;Lt<At.length;Lt++)ot(At[Lt],ct);At.length===2?G(x,T,P):x.projectionMatrix.copy(T.projectionMatrix),pt(Y,x,ct)};function pt(Y,st,xt){xt===null?Y.matrix.copy(st.matrixWorld):(Y.matrix.copy(xt.matrixWorld),Y.matrix.invert(),Y.matrix.multiply(st.matrixWorld)),Y.matrix.decompose(Y.position,Y.quaternion,Y.scale),Y.updateMatrixWorld(!0),Y.projectionMatrix.copy(st.projectionMatrix),Y.projectionMatrixInverse.copy(st.projectionMatrixInverse),Y.isPerspectiveCamera&&(Y.fov=Kn*2*Math.atan(1/Y.projectionMatrix.elements[5]),Y.zoom=1)}this.getCamera=function(){return x},this.getFoveation=function(){if(!(d===null&&f===null))return c},this.setFoveation=function(Y){c=Y,d!==null&&(d.fixedFoveation=Y),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=Y)},this.hasDepthSensing=function(){return v.texture!==null},this.getDepthSensingMesh=function(){return v.getMesh(x)};let St=null;function Ht(Y,st){if(h=st.getViewerPose(l||o),g=st,h!==null){const xt=h.views;f!==null&&(t.setRenderTargetFramebuffer(y,f.framebuffer),t.setRenderTarget(y));let ct=!1;xt.length!==x.cameras.length&&(x.cameras.length=0,ct=!0);for(let Lt=0;Lt<xt.length;Lt++){const Gt=xt[Lt];let pe=null;if(f!==null)pe=f.getViewport(Gt);else{const _e=u.getViewSubImage(d,Gt);pe=_e.viewport,Lt===0&&(t.setRenderTargetTextures(y,_e.colorTexture,d.ignoreDepthValues?void 0:_e.depthStencilTexture),t.setRenderTarget(y))}let $t=w[Lt];$t===void 0&&($t=new Ve,$t.layers.enable(Lt),$t.viewport=new ae,w[Lt]=$t),$t.matrix.fromArray(Gt.transform.matrix),$t.matrix.decompose($t.position,$t.quaternion,$t.scale),$t.projectionMatrix.fromArray(Gt.projectionMatrix),$t.projectionMatrixInverse.copy($t.projectionMatrix).invert(),$t.viewport.set(pe.x,pe.y,pe.width,pe.height),Lt===0&&(x.matrix.copy($t.matrix),x.matrix.decompose(x.position,x.quaternion,x.scale)),ct===!0&&x.cameras.push($t)}const At=n.enabledFeatures;if(At&&At.includes("depth-sensing")){const Lt=u.getDepthInformation(xt[0]);Lt&&Lt.isValid&&Lt.texture&&v.init(t,Lt,n.renderState)}}for(let xt=0;xt<M.length;xt++){const ct=_[xt],At=M[xt];ct!==null&&At!==void 0&&At.update(ct,st,l||o)}St&&St(Y,st),st.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:st}),g=null}const le=new kc;le.setAnimationLoop(Ht),this.setAnimationLoop=function(Y){St=Y},this.dispose=function(){}}}const tn=new gi,H0=new oe;function G0(s,t){function e(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function i(m,p){p.color.getRGB(m.fogColor.value,Rc(s)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function n(m,p,y,M,_){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(m,p):p.isMeshToonMaterial?(r(m,p),u(m,p)):p.isMeshPhongMaterial?(r(m,p),h(m,p)):p.isMeshStandardMaterial?(r(m,p),d(m,p),p.isMeshPhysicalMaterial&&f(m,p,_)):p.isMeshMatcapMaterial?(r(m,p),g(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),v(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(o(m,p),p.isLineDashedMaterial&&a(m,p)):p.isPointsMaterial?c(m,p,y,M):p.isSpriteMaterial?l(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,e(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===Te&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,e(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===Te&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,e(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,e(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);const y=t.get(p),M=y.envMap,_=y.envMapRotation;M&&(m.envMap.value=M,tn.copy(_),tn.x*=-1,tn.y*=-1,tn.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&(tn.y*=-1,tn.z*=-1),m.envMapRotation.value.setFromMatrix4(H0.makeRotationFromEuler(tn)),m.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,m.aoMapTransform))}function o(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform))}function a(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function c(m,p,y,M){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*y,m.scale.value=M*.5,p.map&&(m.map.value=p.map,e(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function l(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function u(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function d(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function f(m,p,y){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Te&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=y.texture,m.transmissionSamplerSize.value.set(y.width,y.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function v(m,p){const y=t.get(p).light;m.referencePosition.value.setFromMatrixPosition(y.matrixWorld),m.nearDistance.value=y.shadow.camera.near,m.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:n}}function V0(s,t,e,i){let n={},r={},o=[];const a=s.getParameter(s.MAX_UNIFORM_BUFFER_BINDINGS);function c(y,M){const _=M.program;i.uniformBlockBinding(y,_)}function l(y,M){let _=n[y.id];_===void 0&&(g(y),_=h(y),n[y.id]=_,y.addEventListener("dispose",m));const C=M.program;i.updateUBOMapping(y,C);const b=t.render.frame;r[y.id]!==b&&(d(y),r[y.id]=b)}function h(y){const M=u();y.__bindingPointIndex=M;const _=s.createBuffer(),C=y.__size,b=y.usage;return s.bindBuffer(s.UNIFORM_BUFFER,_),s.bufferData(s.UNIFORM_BUFFER,C,b),s.bindBuffer(s.UNIFORM_BUFFER,null),s.bindBufferBase(s.UNIFORM_BUFFER,M,_),_}function u(){for(let y=0;y<a;y++)if(o.indexOf(y)===-1)return o.push(y),y;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(y){const M=n[y.id],_=y.uniforms,C=y.__cache;s.bindBuffer(s.UNIFORM_BUFFER,M);for(let b=0,T=_.length;b<T;b++){const P=Array.isArray(_[b])?_[b]:[_[b]];for(let w=0,x=P.length;w<x;w++){const L=P[w];if(f(L,b,w,C)===!0){const O=L.__offset,z=Array.isArray(L.value)?L.value:[L.value];let H=0;for(let X=0;X<z.length;X++){const W=z[X],J=v(W);typeof W=="number"||typeof W=="boolean"?(L.__data[0]=W,s.bufferSubData(s.UNIFORM_BUFFER,O+H,L.__data)):W.isMatrix3?(L.__data[0]=W.elements[0],L.__data[1]=W.elements[1],L.__data[2]=W.elements[2],L.__data[3]=0,L.__data[4]=W.elements[3],L.__data[5]=W.elements[4],L.__data[6]=W.elements[5],L.__data[7]=0,L.__data[8]=W.elements[6],L.__data[9]=W.elements[7],L.__data[10]=W.elements[8],L.__data[11]=0):(W.toArray(L.__data,H),H+=J.storage/Float32Array.BYTES_PER_ELEMENT)}s.bufferSubData(s.UNIFORM_BUFFER,O,L.__data)}}}s.bindBuffer(s.UNIFORM_BUFFER,null)}function f(y,M,_,C){const b=y.value,T=M+"_"+_;if(C[T]===void 0)return typeof b=="number"||typeof b=="boolean"?C[T]=b:C[T]=b.clone(),!0;{const P=C[T];if(typeof b=="number"||typeof b=="boolean"){if(P!==b)return C[T]=b,!0}else if(P.equals(b)===!1)return P.copy(b),!0}return!1}function g(y){const M=y.uniforms;let _=0;const C=16;for(let T=0,P=M.length;T<P;T++){const w=Array.isArray(M[T])?M[T]:[M[T]];for(let x=0,L=w.length;x<L;x++){const O=w[x],z=Array.isArray(O.value)?O.value:[O.value];for(let H=0,X=z.length;H<X;H++){const W=z[H],J=v(W),G=_%C,ot=G%J.boundary,pt=G+ot;_+=ot,pt!==0&&C-pt<J.storage&&(_+=C-pt),O.__data=new Float32Array(J.storage/Float32Array.BYTES_PER_ELEMENT),O.__offset=_,_+=J.storage}}}const b=_%C;return b>0&&(_+=C-b),y.__size=_,y.__cache={},this}function v(y){const M={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(M.boundary=4,M.storage=4):y.isVector2?(M.boundary=8,M.storage=8):y.isVector3||y.isColor?(M.boundary=16,M.storage=12):y.isVector4?(M.boundary=16,M.storage=16):y.isMatrix3?(M.boundary=48,M.storage=48):y.isMatrix4?(M.boundary=64,M.storage=64):y.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",y),M}function m(y){const M=y.target;M.removeEventListener("dispose",m);const _=o.indexOf(M.__bindingPointIndex);o.splice(_,1),s.deleteBuffer(n[M.id]),delete n[M.id],delete r[M.id]}function p(){for(const y in n)s.deleteBuffer(n[y]);o=[],n={},r={}}return{bind:c,update:l,dispose:p}}class W0{constructor(t={}){const{canvas:e=au(),context:i=null,depth:n=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:d=!1}=t;this.isWebGLRenderer=!0;let f;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=i.getContextAttributes().alpha}else f=o;const g=new Uint32Array(4),v=new Int32Array(4);let m=null,p=null;const y=[],M=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=xe,this.toneMapping=qi,this.toneMappingExposure=1;const _=this;let C=!1,b=0,T=0,P=null,w=-1,x=null;const L=new ae,O=new ae;let z=null;const H=new Z(0);let X=0,W=e.width,J=e.height,G=1,ot=null,pt=null;const St=new ae(0,0,W,J),Ht=new ae(0,0,W,J);let le=!1;const Y=new va;let st=!1,xt=!1;this.transmissionResolutionScale=1;const ct=new oe,At=new oe,Lt=new A,Gt=new ae,pe={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let $t=!1;function _e(){return P===null?G:1}let I=i;function Ze(E,U){return e.getContext(E,U)}try{const E={alpha:!0,depth:n,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${ra}`),e.addEventListener("webglcontextlost",K,!1),e.addEventListener("webglcontextrestored",dt,!1),e.addEventListener("webglcontextcreationerror",ut,!1),I===null){const U="webgl2";if(I=Ze(U,E),I===null)throw Ze(U)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(E){throw console.error("THREE.WebGLRenderer: "+E.message),E}let Xt,qt,wt,ue,Mt,R,S,F,$,Q,q,yt,ht,mt,Kt,et,gt,Tt,Ct,vt,Yt,Ft,he,D;function at(){Xt=new Qp(I),Xt.init(),Ft=new N0(I,Xt),qt=new Yp(I,Xt,t,Ft),wt=new D0(I,Xt),qt.reverseDepthBuffer&&d&&wt.buffers.depth.setReversed(!0),ue=new im(I),Mt=new y0,R=new U0(I,Xt,wt,Mt,qt,Ft,ue),S=new Kp(_),F=new jp(_),$=new ld(I),he=new Xp(I,$),Q=new tm(I,$,ue,he),q=new sm(I,Q,$,ue),Ct=new nm(I,qt,R),et=new $p(Mt),yt=new x0(_,S,F,Xt,qt,he,et),ht=new G0(_,Mt),mt=new S0,Kt=new R0(Xt),Tt=new Wp(_,S,F,wt,q,f,c),gt=new L0(_,q,qt),D=new V0(I,ue,qt,wt),vt=new qp(I,Xt,ue),Yt=new em(I,Xt,ue),ue.programs=yt.programs,_.capabilities=qt,_.extensions=Xt,_.properties=Mt,_.renderLists=mt,_.shadowMap=gt,_.state=wt,_.info=ue}at();const V=new k0(_,I);this.xr=V,this.getContext=function(){return I},this.getContextAttributes=function(){return I.getContextAttributes()},this.forceContextLoss=function(){const E=Xt.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){const E=Xt.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return G},this.setPixelRatio=function(E){E!==void 0&&(G=E,this.setSize(W,J,!1))},this.getSize=function(E){return E.set(W,J)},this.setSize=function(E,U,B=!0){if(V.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}W=E,J=U,e.width=Math.floor(E*G),e.height=Math.floor(U*G),B===!0&&(e.style.width=E+"px",e.style.height=U+"px"),this.setViewport(0,0,E,U)},this.getDrawingBufferSize=function(E){return E.set(W*G,J*G).floor()},this.setDrawingBufferSize=function(E,U,B){W=E,J=U,G=B,e.width=Math.floor(E*B),e.height=Math.floor(U*B),this.setViewport(0,0,E,U)},this.getCurrentViewport=function(E){return E.copy(L)},this.getViewport=function(E){return E.copy(St)},this.setViewport=function(E,U,B,k){E.isVector4?St.set(E.x,E.y,E.z,E.w):St.set(E,U,B,k),wt.viewport(L.copy(St).multiplyScalar(G).round())},this.getScissor=function(E){return E.copy(Ht)},this.setScissor=function(E,U,B,k){E.isVector4?Ht.set(E.x,E.y,E.z,E.w):Ht.set(E,U,B,k),wt.scissor(O.copy(Ht).multiplyScalar(G).round())},this.getScissorTest=function(){return le},this.setScissorTest=function(E){wt.setScissorTest(le=E)},this.setOpaqueSort=function(E){ot=E},this.setTransparentSort=function(E){pt=E},this.getClearColor=function(E){return E.copy(Tt.getClearColor())},this.setClearColor=function(){Tt.setClearColor.apply(Tt,arguments)},this.getClearAlpha=function(){return Tt.getClearAlpha()},this.setClearAlpha=function(){Tt.setClearAlpha.apply(Tt,arguments)},this.clear=function(E=!0,U=!0,B=!0){let k=0;if(E){let N=!1;if(P!==null){const tt=P.texture.format;N=tt===fa||tt===da||tt===ua}if(N){const tt=P.texture.type,lt=tt===Ui||tt===un||tt===Es||tt===qn||tt===la||tt===ca,ft=Tt.getClearColor(),_t=Tt.getClearAlpha(),Pt=ft.r,It=ft.g,Et=ft.b;lt?(g[0]=Pt,g[1]=It,g[2]=Et,g[3]=_t,I.clearBufferuiv(I.COLOR,0,g)):(v[0]=Pt,v[1]=It,v[2]=Et,v[3]=_t,I.clearBufferiv(I.COLOR,0,v))}else k|=I.COLOR_BUFFER_BIT}U&&(k|=I.DEPTH_BUFFER_BIT),B&&(k|=I.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),I.clear(k)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",K,!1),e.removeEventListener("webglcontextrestored",dt,!1),e.removeEventListener("webglcontextcreationerror",ut,!1),Tt.dispose(),mt.dispose(),Kt.dispose(),Mt.dispose(),S.dispose(),F.dispose(),q.dispose(),he.dispose(),D.dispose(),yt.dispose(),V.dispose(),V.removeEventListener("sessionstart",Aa),V.removeEventListener("sessionend",Ra),Yi.stop()};function K(E){E.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),C=!0}function dt(){console.log("THREE.WebGLRenderer: Context Restored."),C=!1;const E=ue.autoReset,U=gt.enabled,B=gt.autoUpdate,k=gt.needsUpdate,N=gt.type;at(),ue.autoReset=E,gt.enabled=U,gt.autoUpdate=B,gt.needsUpdate=k,gt.type=N}function ut(E){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function Nt(E){const U=E.target;U.removeEventListener("dispose",Nt),ge(U)}function ge(E){De(E),Mt.remove(E)}function De(E){const U=Mt.get(E).programs;U!==void 0&&(U.forEach(function(B){yt.releaseProgram(B)}),E.isShaderMaterial&&yt.releaseShaderCache(E))}this.renderBufferDirect=function(E,U,B,k,N,tt){U===null&&(U=pe);const lt=N.isMesh&&N.matrixWorld.determinant()<0,ft=rh(E,U,B,k,N);wt.setMaterial(k,lt);let _t=B.index,Pt=1;if(k.wireframe===!0){if(_t=Q.getWireframeAttribute(B),_t===void 0)return;Pt=2}const It=B.drawRange,Et=B.attributes.position;let Zt=It.start*Pt,te=(It.start+It.count)*Pt;tt!==null&&(Zt=Math.max(Zt,tt.start*Pt),te=Math.min(te,(tt.start+tt.count)*Pt)),_t!==null?(Zt=Math.max(Zt,0),te=Math.min(te,_t.count)):Et!=null&&(Zt=Math.max(Zt,0),te=Math.min(te,Et.count));const Se=te-Zt;if(Se<0||Se===1/0)return;he.setup(N,k,ft,B,_t);let ve,Qt=vt;if(_t!==null&&(ve=$.get(_t),Qt=Yt,Qt.setIndex(ve)),N.isMesh)k.wireframe===!0?(wt.setLineWidth(k.wireframeLinewidth*_e()),Qt.setMode(I.LINES)):Qt.setMode(I.TRIANGLES);else if(N.isLine){let bt=k.linewidth;bt===void 0&&(bt=1),wt.setLineWidth(bt*_e()),N.isLineSegments?Qt.setMode(I.LINES):N.isLineLoop?Qt.setMode(I.LINE_LOOP):Qt.setMode(I.LINE_STRIP)}else N.isPoints?Qt.setMode(I.POINTS):N.isSprite&&Qt.setMode(I.TRIANGLES);if(N.isBatchedMesh)if(N._multiDrawInstances!==null)Qt.renderMultiDrawInstances(N._multiDrawStarts,N._multiDrawCounts,N._multiDrawCount,N._multiDrawInstances);else if(Xt.get("WEBGL_multi_draw"))Qt.renderMultiDraw(N._multiDrawStarts,N._multiDrawCounts,N._multiDrawCount);else{const bt=N._multiDrawStarts,Ie=N._multiDrawCounts,ee=N._multiDrawCount,oi=_t?$.get(_t).bytesPerElement:1,mn=Mt.get(k).currentProgram.getUniforms();for(let Xe=0;Xe<ee;Xe++)mn.setValue(I,"_gl_DrawID",Xe),Qt.render(bt[Xe]/oi,Ie[Xe])}else if(N.isInstancedMesh)Qt.renderInstances(Zt,Se,N.count);else if(B.isInstancedBufferGeometry){const bt=B._maxInstanceCount!==void 0?B._maxInstanceCount:1/0,Ie=Math.min(B.instanceCount,bt);Qt.renderInstances(Zt,Se,Ie)}else Qt.render(Zt,Se)};function ne(E,U,B){E.transparent===!0&&E.side===be&&E.forceSinglePass===!1?(E.side=Te,E.needsUpdate=!0,Ls(E,U,B),E.side=Di,E.needsUpdate=!0,Ls(E,U,B),E.side=be):Ls(E,U,B)}this.compile=function(E,U,B=null){B===null&&(B=E),p=Kt.get(B),p.init(U),M.push(p),B.traverseVisible(function(N){N.isLight&&N.layers.test(U.layers)&&(p.pushLight(N),N.castShadow&&p.pushShadow(N))}),E!==B&&E.traverseVisible(function(N){N.isLight&&N.layers.test(U.layers)&&(p.pushLight(N),N.castShadow&&p.pushShadow(N))}),p.setupLights();const k=new Set;return E.traverse(function(N){if(!(N.isMesh||N.isPoints||N.isLine||N.isSprite))return;const tt=N.material;if(tt)if(Array.isArray(tt))for(let lt=0;lt<tt.length;lt++){const ft=tt[lt];ne(ft,B,N),k.add(ft)}else ne(tt,B,N),k.add(tt)}),M.pop(),p=null,k},this.compileAsync=function(E,U,B=null){const k=this.compile(E,U,B);return new Promise(N=>{function tt(){if(k.forEach(function(lt){Mt.get(lt).currentProgram.isReady()&&k.delete(lt)}),k.size===0){N(E);return}setTimeout(tt,10)}Xt.get("KHR_parallel_shader_compile")!==null?tt():setTimeout(tt,10)})};let ri=null;function _i(E){ri&&ri(E)}function Aa(){Yi.stop()}function Ra(){Yi.start()}const Yi=new kc;Yi.setAnimationLoop(_i),typeof self<"u"&&Yi.setContext(self),this.setAnimationLoop=function(E){ri=E,V.setAnimationLoop(E),E===null?Yi.stop():Yi.start()},V.addEventListener("sessionstart",Aa),V.addEventListener("sessionend",Ra),this.render=function(E,U){if(U!==void 0&&U.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(C===!0)return;if(E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),U.parent===null&&U.matrixWorldAutoUpdate===!0&&U.updateMatrixWorld(),V.enabled===!0&&V.isPresenting===!0&&(V.cameraAutoUpdate===!0&&V.updateCamera(U),U=V.getCamera()),E.isScene===!0&&E.onBeforeRender(_,E,U,P),p=Kt.get(E,M.length),p.init(U),M.push(p),At.multiplyMatrices(U.projectionMatrix,U.matrixWorldInverse),Y.setFromProjectionMatrix(At),xt=this.localClippingEnabled,st=et.init(this.clippingPlanes,xt),m=mt.get(E,y.length),m.init(),y.push(m),V.enabled===!0&&V.isPresenting===!0){const tt=_.xr.getDepthSensingMesh();tt!==null&&br(tt,U,-1/0,_.sortObjects)}br(E,U,0,_.sortObjects),m.finish(),_.sortObjects===!0&&m.sort(ot,pt),$t=V.enabled===!1||V.isPresenting===!1||V.hasDepthSensing()===!1,$t&&Tt.addToRenderList(m,E),this.info.render.frame++,st===!0&&et.beginShadows();const B=p.state.shadowsArray;gt.render(B,E,U),st===!0&&et.endShadows(),this.info.autoReset===!0&&this.info.reset();const k=m.opaque,N=m.transmissive;if(p.setupLights(),U.isArrayCamera){const tt=U.cameras;if(N.length>0)for(let lt=0,ft=tt.length;lt<ft;lt++){const _t=tt[lt];Pa(k,N,E,_t)}$t&&Tt.render(E);for(let lt=0,ft=tt.length;lt<ft;lt++){const _t=tt[lt];Ca(m,E,_t,_t.viewport)}}else N.length>0&&Pa(k,N,E,U),$t&&Tt.render(E),Ca(m,E,U);P!==null&&T===0&&(R.updateMultisampleRenderTarget(P),R.updateRenderTargetMipmap(P)),E.isScene===!0&&E.onAfterRender(_,E,U),he.resetDefaultState(),w=-1,x=null,M.pop(),M.length>0?(p=M[M.length-1],st===!0&&et.setGlobalState(_.clippingPlanes,p.state.camera)):p=null,y.pop(),y.length>0?m=y[y.length-1]:m=null};function br(E,U,B,k){if(E.visible===!1)return;if(E.layers.test(U.layers)){if(E.isGroup)B=E.renderOrder;else if(E.isLOD)E.autoUpdate===!0&&E.update(U);else if(E.isLight)p.pushLight(E),E.castShadow&&p.pushShadow(E);else if(E.isSprite){if(!E.frustumCulled||Y.intersectsSprite(E)){k&&Gt.setFromMatrixPosition(E.matrixWorld).applyMatrix4(At);const lt=q.update(E),ft=E.material;ft.visible&&m.push(E,lt,ft,B,Gt.z,null)}}else if((E.isMesh||E.isLine||E.isPoints)&&(!E.frustumCulled||Y.intersectsObject(E))){const lt=q.update(E),ft=E.material;if(k&&(E.boundingSphere!==void 0?(E.boundingSphere===null&&E.computeBoundingSphere(),Gt.copy(E.boundingSphere.center)):(lt.boundingSphere===null&&lt.computeBoundingSphere(),Gt.copy(lt.boundingSphere.center)),Gt.applyMatrix4(E.matrixWorld).applyMatrix4(At)),Array.isArray(ft)){const _t=lt.groups;for(let Pt=0,It=_t.length;Pt<It;Pt++){const Et=_t[Pt],Zt=ft[Et.materialIndex];Zt&&Zt.visible&&m.push(E,lt,Zt,B,Gt.z,Et)}}else ft.visible&&m.push(E,lt,ft,B,Gt.z,null)}}const tt=E.children;for(let lt=0,ft=tt.length;lt<ft;lt++)br(tt[lt],U,B,k)}function Ca(E,U,B,k){const N=E.opaque,tt=E.transmissive,lt=E.transparent;p.setupLightsView(B),st===!0&&et.setGlobalState(_.clippingPlanes,B),k&&wt.viewport(L.copy(k)),N.length>0&&Ps(N,U,B),tt.length>0&&Ps(tt,U,B),lt.length>0&&Ps(lt,U,B),wt.buffers.depth.setTest(!0),wt.buffers.depth.setMask(!0),wt.buffers.color.setMask(!0),wt.setPolygonOffset(!1)}function Pa(E,U,B,k){if((B.isScene===!0?B.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[k.id]===void 0&&(p.state.transmissionRenderTarget[k.id]=new di(1,1,{generateMipmaps:!0,type:Xt.has("EXT_color_buffer_half_float")||Xt.has("EXT_color_buffer_float")?Ci:Ui,minFilter:Vi,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Jt.workingColorSpace}));const tt=p.state.transmissionRenderTarget[k.id],lt=k.viewport||L;tt.setSize(lt.z*_.transmissionResolutionScale,lt.w*_.transmissionResolutionScale);const ft=_.getRenderTarget();_.setRenderTarget(tt),_.getClearColor(H),X=_.getClearAlpha(),X<1&&_.setClearColor(16777215,.5),_.clear(),$t&&Tt.render(B);const _t=_.toneMapping;_.toneMapping=qi;const Pt=k.viewport;if(k.viewport!==void 0&&(k.viewport=void 0),p.setupLightsView(k),st===!0&&et.setGlobalState(_.clippingPlanes,k),Ps(E,B,k),R.updateMultisampleRenderTarget(tt),R.updateRenderTargetMipmap(tt),Xt.has("WEBGL_multisampled_render_to_texture")===!1){let It=!1;for(let Et=0,Zt=U.length;Et<Zt;Et++){const te=U[Et],Se=te.object,ve=te.geometry,Qt=te.material,bt=te.group;if(Qt.side===be&&Se.layers.test(k.layers)){const Ie=Qt.side;Qt.side=Te,Qt.needsUpdate=!0,La(Se,B,k,ve,Qt,bt),Qt.side=Ie,Qt.needsUpdate=!0,It=!0}}It===!0&&(R.updateMultisampleRenderTarget(tt),R.updateRenderTargetMipmap(tt))}_.setRenderTarget(ft),_.setClearColor(H,X),Pt!==void 0&&(k.viewport=Pt),_.toneMapping=_t}function Ps(E,U,B){const k=U.isScene===!0?U.overrideMaterial:null;for(let N=0,tt=E.length;N<tt;N++){const lt=E[N],ft=lt.object,_t=lt.geometry,Pt=k===null?lt.material:k,It=lt.group;ft.layers.test(B.layers)&&La(ft,U,B,_t,Pt,It)}}function La(E,U,B,k,N,tt){E.onBeforeRender(_,U,B,k,N,tt),E.modelViewMatrix.multiplyMatrices(B.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),N.onBeforeRender(_,U,B,k,E,tt),N.transparent===!0&&N.side===be&&N.forceSinglePass===!1?(N.side=Te,N.needsUpdate=!0,_.renderBufferDirect(B,U,k,N,E,tt),N.side=Di,N.needsUpdate=!0,_.renderBufferDirect(B,U,k,N,E,tt),N.side=be):_.renderBufferDirect(B,U,k,N,E,tt),E.onAfterRender(_,U,B,k,N,tt)}function Ls(E,U,B){U.isScene!==!0&&(U=pe);const k=Mt.get(E),N=p.state.lights,tt=p.state.shadowsArray,lt=N.state.version,ft=yt.getParameters(E,N.state,tt,U,B),_t=yt.getProgramCacheKey(ft);let Pt=k.programs;k.environment=E.isMeshStandardMaterial?U.environment:null,k.fog=U.fog,k.envMap=(E.isMeshStandardMaterial?F:S).get(E.envMap||k.environment),k.envMapRotation=k.environment!==null&&E.envMap===null?U.environmentRotation:E.envMapRotation,Pt===void 0&&(E.addEventListener("dispose",Nt),Pt=new Map,k.programs=Pt);let It=Pt.get(_t);if(It!==void 0){if(k.currentProgram===It&&k.lightsStateVersion===lt)return Da(E,ft),It}else ft.uniforms=yt.getUniforms(E),E.onBeforeCompile(ft,_),It=yt.acquireProgram(ft,_t),Pt.set(_t,It),k.uniforms=ft.uniforms;const Et=k.uniforms;return(!E.isShaderMaterial&&!E.isRawShaderMaterial||E.clipping===!0)&&(Et.clippingPlanes=et.uniform),Da(E,ft),k.needsLights=ah(E),k.lightsStateVersion=lt,k.needsLights&&(Et.ambientLightColor.value=N.state.ambient,Et.lightProbe.value=N.state.probe,Et.directionalLights.value=N.state.directional,Et.directionalLightShadows.value=N.state.directionalShadow,Et.spotLights.value=N.state.spot,Et.spotLightShadows.value=N.state.spotShadow,Et.rectAreaLights.value=N.state.rectArea,Et.ltc_1.value=N.state.rectAreaLTC1,Et.ltc_2.value=N.state.rectAreaLTC2,Et.pointLights.value=N.state.point,Et.pointLightShadows.value=N.state.pointShadow,Et.hemisphereLights.value=N.state.hemi,Et.directionalShadowMap.value=N.state.directionalShadowMap,Et.directionalShadowMatrix.value=N.state.directionalShadowMatrix,Et.spotShadowMap.value=N.state.spotShadowMap,Et.spotLightMatrix.value=N.state.spotLightMatrix,Et.spotLightMap.value=N.state.spotLightMap,Et.pointShadowMap.value=N.state.pointShadowMap,Et.pointShadowMatrix.value=N.state.pointShadowMatrix),k.currentProgram=It,k.uniformsList=null,It}function Ia(E){if(E.uniformsList===null){const U=E.currentProgram.getUniforms();E.uniformsList=fr.seqWithValue(U.seq,E.uniforms)}return E.uniformsList}function Da(E,U){const B=Mt.get(E);B.outputColorSpace=U.outputColorSpace,B.batching=U.batching,B.batchingColor=U.batchingColor,B.instancing=U.instancing,B.instancingColor=U.instancingColor,B.instancingMorph=U.instancingMorph,B.skinning=U.skinning,B.morphTargets=U.morphTargets,B.morphNormals=U.morphNormals,B.morphColors=U.morphColors,B.morphTargetsCount=U.morphTargetsCount,B.numClippingPlanes=U.numClippingPlanes,B.numIntersection=U.numClipIntersection,B.vertexAlphas=U.vertexAlphas,B.vertexTangents=U.vertexTangents,B.toneMapping=U.toneMapping}function rh(E,U,B,k,N){U.isScene!==!0&&(U=pe),R.resetTextureUnits();const tt=U.fog,lt=k.isMeshStandardMaterial?U.environment:null,ft=P===null?_.outputColorSpace:P.isXRRenderTarget===!0?P.texture.colorSpace:$n,_t=(k.isMeshStandardMaterial?F:S).get(k.envMap||lt),Pt=k.vertexColors===!0&&!!B.attributes.color&&B.attributes.color.itemSize===4,It=!!B.attributes.tangent&&(!!k.normalMap||k.anisotropy>0),Et=!!B.morphAttributes.position,Zt=!!B.morphAttributes.normal,te=!!B.morphAttributes.color;let Se=qi;k.toneMapped&&(P===null||P.isXRRenderTarget===!0)&&(Se=_.toneMapping);const ve=B.morphAttributes.position||B.morphAttributes.normal||B.morphAttributes.color,Qt=ve!==void 0?ve.length:0,bt=Mt.get(k),Ie=p.state.lights;if(st===!0&&(xt===!0||E!==x)){const Fe=E===x&&k.id===w;et.setState(k,E,Fe)}let ee=!1;k.version===bt.__version?(bt.needsLights&&bt.lightsStateVersion!==Ie.state.version||bt.outputColorSpace!==ft||N.isBatchedMesh&&bt.batching===!1||!N.isBatchedMesh&&bt.batching===!0||N.isBatchedMesh&&bt.batchingColor===!0&&N.colorTexture===null||N.isBatchedMesh&&bt.batchingColor===!1&&N.colorTexture!==null||N.isInstancedMesh&&bt.instancing===!1||!N.isInstancedMesh&&bt.instancing===!0||N.isSkinnedMesh&&bt.skinning===!1||!N.isSkinnedMesh&&bt.skinning===!0||N.isInstancedMesh&&bt.instancingColor===!0&&N.instanceColor===null||N.isInstancedMesh&&bt.instancingColor===!1&&N.instanceColor!==null||N.isInstancedMesh&&bt.instancingMorph===!0&&N.morphTexture===null||N.isInstancedMesh&&bt.instancingMorph===!1&&N.morphTexture!==null||bt.envMap!==_t||k.fog===!0&&bt.fog!==tt||bt.numClippingPlanes!==void 0&&(bt.numClippingPlanes!==et.numPlanes||bt.numIntersection!==et.numIntersection)||bt.vertexAlphas!==Pt||bt.vertexTangents!==It||bt.morphTargets!==Et||bt.morphNormals!==Zt||bt.morphColors!==te||bt.toneMapping!==Se||bt.morphTargetsCount!==Qt)&&(ee=!0):(ee=!0,bt.__version=k.version);let oi=bt.currentProgram;ee===!0&&(oi=Ls(k,U,N));let mn=!1,Xe=!1,rs=!1;const de=oi.getUniforms(),Je=bt.uniforms;if(wt.useProgram(oi.program)&&(mn=!0,Xe=!0,rs=!0),k.id!==w&&(w=k.id,Xe=!0),mn||x!==E){wt.buffers.depth.getReversed()?(ct.copy(E.projectionMatrix),cu(ct),hu(ct),de.setValue(I,"projectionMatrix",ct)):de.setValue(I,"projectionMatrix",E.projectionMatrix),de.setValue(I,"viewMatrix",E.matrixWorldInverse);const He=de.map.cameraPosition;He!==void 0&&He.setValue(I,Lt.setFromMatrixPosition(E.matrixWorld)),qt.logarithmicDepthBuffer&&de.setValue(I,"logDepthBufFC",2/(Math.log(E.far+1)/Math.LN2)),(k.isMeshPhongMaterial||k.isMeshToonMaterial||k.isMeshLambertMaterial||k.isMeshBasicMaterial||k.isMeshStandardMaterial||k.isShaderMaterial)&&de.setValue(I,"isOrthographic",E.isOrthographicCamera===!0),x!==E&&(x=E,Xe=!0,rs=!0)}if(N.isSkinnedMesh){de.setOptional(I,N,"bindMatrix"),de.setOptional(I,N,"bindMatrixInverse");const Fe=N.skeleton;Fe&&(Fe.boneTexture===null&&Fe.computeBoneTexture(),de.setValue(I,"boneTexture",Fe.boneTexture,R))}N.isBatchedMesh&&(de.setOptional(I,N,"batchingTexture"),de.setValue(I,"batchingTexture",N._matricesTexture,R),de.setOptional(I,N,"batchingIdTexture"),de.setValue(I,"batchingIdTexture",N._indirectTexture,R),de.setOptional(I,N,"batchingColorTexture"),N._colorsTexture!==null&&de.setValue(I,"batchingColorTexture",N._colorsTexture,R));const je=B.morphAttributes;if((je.position!==void 0||je.normal!==void 0||je.color!==void 0)&&Ct.update(N,B,oi),(Xe||bt.receiveShadow!==N.receiveShadow)&&(bt.receiveShadow=N.receiveShadow,de.setValue(I,"receiveShadow",N.receiveShadow)),k.isMeshGouraudMaterial&&k.envMap!==null&&(Je.envMap.value=_t,Je.flipEnvMap.value=_t.isCubeTexture&&_t.isRenderTargetTexture===!1?-1:1),k.isMeshStandardMaterial&&k.envMap===null&&U.environment!==null&&(Je.envMapIntensity.value=U.environmentIntensity),Xe&&(de.setValue(I,"toneMappingExposure",_.toneMappingExposure),bt.needsLights&&oh(Je,rs),tt&&k.fog===!0&&ht.refreshFogUniforms(Je,tt),ht.refreshMaterialUniforms(Je,k,G,J,p.state.transmissionRenderTarget[E.id]),fr.upload(I,Ia(bt),Je,R)),k.isShaderMaterial&&k.uniformsNeedUpdate===!0&&(fr.upload(I,Ia(bt),Je,R),k.uniformsNeedUpdate=!1),k.isSpriteMaterial&&de.setValue(I,"center",N.center),de.setValue(I,"modelViewMatrix",N.modelViewMatrix),de.setValue(I,"normalMatrix",N.normalMatrix),de.setValue(I,"modelMatrix",N.matrixWorld),k.isShaderMaterial||k.isRawShaderMaterial){const Fe=k.uniformsGroups;for(let He=0,Tr=Fe.length;He<Tr;He++){const $i=Fe[He];D.update($i,oi),D.bind($i,oi)}}return oi}function oh(E,U){E.ambientLightColor.needsUpdate=U,E.lightProbe.needsUpdate=U,E.directionalLights.needsUpdate=U,E.directionalLightShadows.needsUpdate=U,E.pointLights.needsUpdate=U,E.pointLightShadows.needsUpdate=U,E.spotLights.needsUpdate=U,E.spotLightShadows.needsUpdate=U,E.rectAreaLights.needsUpdate=U,E.hemisphereLights.needsUpdate=U}function ah(E){return E.isMeshLambertMaterial||E.isMeshToonMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isShadowMaterial||E.isShaderMaterial&&E.lights===!0}this.getActiveCubeFace=function(){return b},this.getActiveMipmapLevel=function(){return T},this.getRenderTarget=function(){return P},this.setRenderTargetTextures=function(E,U,B){Mt.get(E.texture).__webglTexture=U,Mt.get(E.depthTexture).__webglTexture=B;const k=Mt.get(E);k.__hasExternalTextures=!0,k.__autoAllocateDepthBuffer=B===void 0,k.__autoAllocateDepthBuffer||Xt.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),k.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(E,U){const B=Mt.get(E);B.__webglFramebuffer=U,B.__useDefaultFramebuffer=U===void 0};const lh=I.createFramebuffer();this.setRenderTarget=function(E,U=0,B=0){P=E,b=U,T=B;let k=!0,N=null,tt=!1,lt=!1;if(E){const _t=Mt.get(E);if(_t.__useDefaultFramebuffer!==void 0)wt.bindFramebuffer(I.FRAMEBUFFER,null),k=!1;else if(_t.__webglFramebuffer===void 0)R.setupRenderTarget(E);else if(_t.__hasExternalTextures)R.rebindTextures(E,Mt.get(E.texture).__webglTexture,Mt.get(E.depthTexture).__webglTexture);else if(E.depthBuffer){const Et=E.depthTexture;if(_t.__boundDepthTexture!==Et){if(Et!==null&&Mt.has(Et)&&(E.width!==Et.image.width||E.height!==Et.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");R.setupDepthRenderbuffer(E)}}const Pt=E.texture;(Pt.isData3DTexture||Pt.isDataArrayTexture||Pt.isCompressedArrayTexture)&&(lt=!0);const It=Mt.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(Array.isArray(It[U])?N=It[U][B]:N=It[U],tt=!0):E.samples>0&&R.useMultisampledRTT(E)===!1?N=Mt.get(E).__webglMultisampledFramebuffer:Array.isArray(It)?N=It[B]:N=It,L.copy(E.viewport),O.copy(E.scissor),z=E.scissorTest}else L.copy(St).multiplyScalar(G).floor(),O.copy(Ht).multiplyScalar(G).floor(),z=le;if(B!==0&&(N=lh),wt.bindFramebuffer(I.FRAMEBUFFER,N)&&k&&wt.drawBuffers(E,N),wt.viewport(L),wt.scissor(O),wt.setScissorTest(z),tt){const _t=Mt.get(E.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_CUBE_MAP_POSITIVE_X+U,_t.__webglTexture,B)}else if(lt){const _t=Mt.get(E.texture),Pt=U;I.framebufferTextureLayer(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,_t.__webglTexture,B,Pt)}else if(E!==null&&B!==0){const _t=Mt.get(E.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,_t.__webglTexture,B)}w=-1},this.readRenderTargetPixels=function(E,U,B,k,N,tt,lt){if(!(E&&E.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let ft=Mt.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&lt!==void 0&&(ft=ft[lt]),ft){wt.bindFramebuffer(I.FRAMEBUFFER,ft);try{const _t=E.texture,Pt=_t.format,It=_t.type;if(!qt.textureFormatReadable(Pt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!qt.textureTypeReadable(It)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}U>=0&&U<=E.width-k&&B>=0&&B<=E.height-N&&I.readPixels(U,B,k,N,Ft.convert(Pt),Ft.convert(It),tt)}finally{const _t=P!==null?Mt.get(P).__webglFramebuffer:null;wt.bindFramebuffer(I.FRAMEBUFFER,_t)}}},this.readRenderTargetPixelsAsync=async function(E,U,B,k,N,tt,lt){if(!(E&&E.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let ft=Mt.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&lt!==void 0&&(ft=ft[lt]),ft){const _t=E.texture,Pt=_t.format,It=_t.type;if(!qt.textureFormatReadable(Pt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!qt.textureTypeReadable(It))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(U>=0&&U<=E.width-k&&B>=0&&B<=E.height-N){wt.bindFramebuffer(I.FRAMEBUFFER,ft);const Et=I.createBuffer();I.bindBuffer(I.PIXEL_PACK_BUFFER,Et),I.bufferData(I.PIXEL_PACK_BUFFER,tt.byteLength,I.STREAM_READ),I.readPixels(U,B,k,N,Ft.convert(Pt),Ft.convert(It),0);const Zt=P!==null?Mt.get(P).__webglFramebuffer:null;wt.bindFramebuffer(I.FRAMEBUFFER,Zt);const te=I.fenceSync(I.SYNC_GPU_COMMANDS_COMPLETE,0);return I.flush(),await lu(I,te,4),I.bindBuffer(I.PIXEL_PACK_BUFFER,Et),I.getBufferSubData(I.PIXEL_PACK_BUFFER,0,tt),I.deleteBuffer(Et),I.deleteSync(te),tt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(E,U=null,B=0){E.isTexture!==!0&&(On("WebGLRenderer: copyFramebufferToTexture function signature has changed."),U=arguments[0]||null,E=arguments[1]);const k=Math.pow(2,-B),N=Math.floor(E.image.width*k),tt=Math.floor(E.image.height*k),lt=U!==null?U.x:0,ft=U!==null?U.y:0;R.setTexture2D(E,0),I.copyTexSubImage2D(I.TEXTURE_2D,B,0,0,lt,ft,N,tt),wt.unbindTexture()};const ch=I.createFramebuffer(),hh=I.createFramebuffer();this.copyTextureToTexture=function(E,U,B=null,k=null,N=0,tt=null){E.isTexture!==!0&&(On("WebGLRenderer: copyTextureToTexture function signature has changed."),k=arguments[0]||null,E=arguments[1],U=arguments[2],tt=arguments[3]||0,B=null),tt===null&&(N!==0?(On("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),tt=N,N=0):tt=0);let lt,ft,_t,Pt,It,Et,Zt,te,Se;const ve=E.isCompressedTexture?E.mipmaps[tt]:E.image;if(B!==null)lt=B.max.x-B.min.x,ft=B.max.y-B.min.y,_t=B.isBox3?B.max.z-B.min.z:1,Pt=B.min.x,It=B.min.y,Et=B.isBox3?B.min.z:0;else{const je=Math.pow(2,-N);lt=Math.floor(ve.width*je),ft=Math.floor(ve.height*je),E.isDataArrayTexture?_t=ve.depth:E.isData3DTexture?_t=Math.floor(ve.depth*je):_t=1,Pt=0,It=0,Et=0}k!==null?(Zt=k.x,te=k.y,Se=k.z):(Zt=0,te=0,Se=0);const Qt=Ft.convert(U.format),bt=Ft.convert(U.type);let Ie;U.isData3DTexture?(R.setTexture3D(U,0),Ie=I.TEXTURE_3D):U.isDataArrayTexture||U.isCompressedArrayTexture?(R.setTexture2DArray(U,0),Ie=I.TEXTURE_2D_ARRAY):(R.setTexture2D(U,0),Ie=I.TEXTURE_2D),I.pixelStorei(I.UNPACK_FLIP_Y_WEBGL,U.flipY),I.pixelStorei(I.UNPACK_PREMULTIPLY_ALPHA_WEBGL,U.premultiplyAlpha),I.pixelStorei(I.UNPACK_ALIGNMENT,U.unpackAlignment);const ee=I.getParameter(I.UNPACK_ROW_LENGTH),oi=I.getParameter(I.UNPACK_IMAGE_HEIGHT),mn=I.getParameter(I.UNPACK_SKIP_PIXELS),Xe=I.getParameter(I.UNPACK_SKIP_ROWS),rs=I.getParameter(I.UNPACK_SKIP_IMAGES);I.pixelStorei(I.UNPACK_ROW_LENGTH,ve.width),I.pixelStorei(I.UNPACK_IMAGE_HEIGHT,ve.height),I.pixelStorei(I.UNPACK_SKIP_PIXELS,Pt),I.pixelStorei(I.UNPACK_SKIP_ROWS,It),I.pixelStorei(I.UNPACK_SKIP_IMAGES,Et);const de=E.isDataArrayTexture||E.isData3DTexture,Je=U.isDataArrayTexture||U.isData3DTexture;if(E.isDepthTexture){const je=Mt.get(E),Fe=Mt.get(U),He=Mt.get(je.__renderTarget),Tr=Mt.get(Fe.__renderTarget);wt.bindFramebuffer(I.READ_FRAMEBUFFER,He.__webglFramebuffer),wt.bindFramebuffer(I.DRAW_FRAMEBUFFER,Tr.__webglFramebuffer);for(let $i=0;$i<_t;$i++)de&&(I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,Mt.get(E).__webglTexture,N,Et+$i),I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,Mt.get(U).__webglTexture,tt,Se+$i)),I.blitFramebuffer(Pt,It,lt,ft,Zt,te,lt,ft,I.DEPTH_BUFFER_BIT,I.NEAREST);wt.bindFramebuffer(I.READ_FRAMEBUFFER,null),wt.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else if(N!==0||E.isRenderTargetTexture||Mt.has(E)){const je=Mt.get(E),Fe=Mt.get(U);wt.bindFramebuffer(I.READ_FRAMEBUFFER,ch),wt.bindFramebuffer(I.DRAW_FRAMEBUFFER,hh);for(let He=0;He<_t;He++)de?I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,je.__webglTexture,N,Et+He):I.framebufferTexture2D(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,je.__webglTexture,N),Je?I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,Fe.__webglTexture,tt,Se+He):I.framebufferTexture2D(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,Fe.__webglTexture,tt),N!==0?I.blitFramebuffer(Pt,It,lt,ft,Zt,te,lt,ft,I.COLOR_BUFFER_BIT,I.NEAREST):Je?I.copyTexSubImage3D(Ie,tt,Zt,te,Se+He,Pt,It,lt,ft):I.copyTexSubImage2D(Ie,tt,Zt,te,Pt,It,lt,ft);wt.bindFramebuffer(I.READ_FRAMEBUFFER,null),wt.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else Je?E.isDataTexture||E.isData3DTexture?I.texSubImage3D(Ie,tt,Zt,te,Se,lt,ft,_t,Qt,bt,ve.data):U.isCompressedArrayTexture?I.compressedTexSubImage3D(Ie,tt,Zt,te,Se,lt,ft,_t,Qt,ve.data):I.texSubImage3D(Ie,tt,Zt,te,Se,lt,ft,_t,Qt,bt,ve):E.isDataTexture?I.texSubImage2D(I.TEXTURE_2D,tt,Zt,te,lt,ft,Qt,bt,ve.data):E.isCompressedTexture?I.compressedTexSubImage2D(I.TEXTURE_2D,tt,Zt,te,ve.width,ve.height,Qt,ve.data):I.texSubImage2D(I.TEXTURE_2D,tt,Zt,te,lt,ft,Qt,bt,ve);I.pixelStorei(I.UNPACK_ROW_LENGTH,ee),I.pixelStorei(I.UNPACK_IMAGE_HEIGHT,oi),I.pixelStorei(I.UNPACK_SKIP_PIXELS,mn),I.pixelStorei(I.UNPACK_SKIP_ROWS,Xe),I.pixelStorei(I.UNPACK_SKIP_IMAGES,rs),tt===0&&U.generateMipmaps&&I.generateMipmap(Ie),wt.unbindTexture()},this.copyTextureToTexture3D=function(E,U,B=null,k=null,N=0){return E.isTexture!==!0&&(On("WebGLRenderer: copyTextureToTexture3D function signature has changed."),B=arguments[0]||null,k=arguments[1]||null,E=arguments[2],U=arguments[3],N=arguments[4]||0),On('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(E,U,B,k,N)},this.initRenderTarget=function(E){Mt.get(E).__webglFramebuffer===void 0&&R.setupRenderTarget(E)},this.initTexture=function(E){E.isCubeTexture?R.setTextureCube(E,0):E.isData3DTexture?R.setTexture3D(E,0):E.isDataArrayTexture||E.isCompressedArrayTexture?R.setTexture2DArray(E,0):R.setTexture2D(E,0),wt.unbindTexture()},this.resetState=function(){b=0,T=0,P=null,wt.reset(),he.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ai}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorspace=Jt._getDrawingBufferColorSpace(t),e.unpackColorSpace=Jt._getUnpackColorSpace()}}const Xc={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};class ss{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}}const X0=new wa(-1,1,1,-1,0,1);class q0 extends Ce{constructor(){super(),this.setAttribute("position",new ie([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new ie([0,2,0,0,2,0],2))}}const Y0=new q0;class ba{constructor(t){this._mesh=new j(Y0,t)}dispose(){this._mesh.geometry.dispose()}render(t){t.render(this._mesh,X0)}get material(){return this._mesh.material}set material(t){this._mesh.material=t}}class qc extends ss{constructor(t,e){super(),this.textureID=e!==void 0?e:"tDiffuse",t instanceof me?(this.uniforms=t.uniforms,this.material=t):t&&(this.uniforms=bs.clone(t.uniforms),this.material=new me({name:t.name!==void 0?t.name:"unspecified",defines:Object.assign({},t.defines),uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader})),this.fsQuad=new ba(this.material)}render(t,e,i){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=i.texture),this.fsQuad.material=this.material,this.renderToScreen?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this.fsQuad.render(t))}dispose(){this.material.dispose(),this.fsQuad.dispose()}}class kl extends ss{constructor(t,e){super(),this.scene=t,this.camera=e,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(t,e,i){const n=t.getContext(),r=t.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let o,a;this.inverse?(o=0,a=1):(o=1,a=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(n.REPLACE,n.REPLACE,n.REPLACE),r.buffers.stencil.setFunc(n.ALWAYS,o,4294967295),r.buffers.stencil.setClear(a),r.buffers.stencil.setLocked(!0),t.setRenderTarget(i),this.clear&&t.clear(),t.render(this.scene,this.camera),t.setRenderTarget(e),this.clear&&t.clear(),t.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(n.EQUAL,1,4294967295),r.buffers.stencil.setOp(n.KEEP,n.KEEP,n.KEEP),r.buffers.stencil.setLocked(!0)}}class $0 extends ss{constructor(){super(),this.needsSwap=!1}render(t){t.state.buffers.stencil.setLocked(!1),t.state.buffers.stencil.setTest(!1)}}class K0{constructor(t,e){if(this.renderer=t,this._pixelRatio=t.getPixelRatio(),e===void 0){const i=t.getSize(new it);this._width=i.width,this._height=i.height,e=new di(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:Ci}),e.texture.name="EffectComposer.rt1"}else this._width=e.width,this._height=e.height;this.renderTarget1=e,this.renderTarget2=e.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new qc(Xc),this.copyPass.material.blending=Ri,this.clock=new Bc}swapBuffers(){const t=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=t}addPass(t){this.passes.push(t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(t,e){this.passes.splice(e,0,t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(t){const e=this.passes.indexOf(t);e!==-1&&this.passes.splice(e,1)}isLastEnabledPass(t){for(let e=t+1;e<this.passes.length;e++)if(this.passes[e].enabled)return!1;return!0}render(t){t===void 0&&(t=this.clock.getDelta());const e=this.renderer.getRenderTarget();let i=!1;for(let n=0,r=this.passes.length;n<r;n++){const o=this.passes[n];if(o.enabled!==!1){if(o.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(n),o.render(this.renderer,this.writeBuffer,this.readBuffer,t,i),o.needsSwap){if(i){const a=this.renderer.getContext(),c=this.renderer.state.buffers.stencil;c.setFunc(a.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,t),c.setFunc(a.EQUAL,1,4294967295)}this.swapBuffers()}kl!==void 0&&(o instanceof kl?i=!0:o instanceof $0&&(i=!1))}}this.renderer.setRenderTarget(e)}reset(t){if(t===void 0){const e=this.renderer.getSize(new it);this._pixelRatio=this.renderer.getPixelRatio(),this._width=e.width,this._height=e.height,t=this.renderTarget1.clone(),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=t,this.renderTarget2=t.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(t,e){this._width=t,this._height=e;const i=this._width*this._pixelRatio,n=this._height*this._pixelRatio;this.renderTarget1.setSize(i,n),this.renderTarget2.setSize(i,n);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(i,n)}setPixelRatio(t){this._pixelRatio=t,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}const Z0={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};class J0 extends ss{constructor(){super();const t=Z0;this.uniforms=bs.clone(t.uniforms),this.material=new Qu({name:t.name,uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader}),this.fsQuad=new ba(this.material),this._outputColorSpace=null,this._toneMapping=null}render(t,e,i){this.uniforms.tDiffuse.value=i.texture,this.uniforms.toneMappingExposure.value=t.toneMappingExposure,(this._outputColorSpace!==t.outputColorSpace||this._toneMapping!==t.toneMapping)&&(this._outputColorSpace=t.outputColorSpace,this._toneMapping=t.toneMapping,this.material.defines={},Jt.getTransfer(this._outputColorSpace)===se&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===nc?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===sc?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===rc?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===oa?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===oc?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===ac&&(this.material.defines.NEUTRAL_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this.fsQuad.render(t))}dispose(){this.material.dispose(),this.fsQuad.dispose()}}class j0 extends ss{constructor(t,e,i=null,n=null,r=null){super(),this.scene=t,this.camera=e,this.overrideMaterial=i,this.clearColor=n,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new Z}render(t,e,i){const n=t.autoClear;t.autoClear=!1;let r,o;this.overrideMaterial!==null&&(o=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(t.getClearColor(this._oldClearColor),t.setClearColor(this.clearColor,t.getClearAlpha())),this.clearAlpha!==null&&(r=t.getClearAlpha(),t.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&t.clearDepth(),t.setRenderTarget(this.renderToScreen?null:i),this.clear===!0&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),t.render(this.scene,this.camera),this.clearColor!==null&&t.setClearColor(this._oldClearColor),this.clearAlpha!==null&&t.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=o),t.autoClear=n}}const Q0={uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new Z(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};class jn extends ss{constructor(t,e,i,n){super(),this.strength=e!==void 0?e:1,this.radius=i,this.threshold=n,this.resolution=t!==void 0?new it(t.x,t.y):new it(256,256),this.clearColor=new Z(0,0,0),this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);this.renderTargetBright=new di(r,o,{type:Ci}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let u=0;u<this.nMips;u++){const d=new di(r,o,{type:Ci});d.texture.name="UnrealBloomPass.h"+u,d.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(d);const f=new di(r,o,{type:Ci});f.texture.name="UnrealBloomPass.v"+u,f.texture.generateMipmaps=!1,this.renderTargetsVertical.push(f),r=Math.round(r/2),o=Math.round(o/2)}const a=Q0;this.highPassUniforms=bs.clone(a.uniforms),this.highPassUniforms.luminosityThreshold.value=n,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new me({uniforms:this.highPassUniforms,vertexShader:a.vertexShader,fragmentShader:a.fragmentShader}),this.separableBlurMaterials=[];const c=[3,5,7,9,11];r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);for(let u=0;u<this.nMips;u++)this.separableBlurMaterials.push(this.getSeparableBlurMaterial(c[u])),this.separableBlurMaterials[u].uniforms.invSize.value=new it(1/r,1/o),r=Math.round(r/2),o=Math.round(o/2);this.compositeMaterial=this.getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=e,this.compositeMaterial.uniforms.bloomRadius.value=.1;const l=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=l,this.bloomTintColors=[new A(1,1,1),new A(1,1,1),new A(1,1,1),new A(1,1,1),new A(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors;const h=Xc;this.copyUniforms=bs.clone(h.uniforms),this.blendMaterial=new me({uniforms:this.copyUniforms,vertexShader:h.vertexShader,fragmentShader:h.fragmentShader,blending:Me,depthTest:!1,depthWrite:!1,transparent:!0}),this.enabled=!0,this.needsSwap=!1,this._oldClearColor=new Z,this.oldClearAlpha=1,this.basic=new Ut,this.fsQuad=new ba(null)}dispose(){for(let t=0;t<this.renderTargetsHorizontal.length;t++)this.renderTargetsHorizontal[t].dispose();for(let t=0;t<this.renderTargetsVertical.length;t++)this.renderTargetsVertical[t].dispose();this.renderTargetBright.dispose();for(let t=0;t<this.separableBlurMaterials.length;t++)this.separableBlurMaterials[t].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this.basic.dispose(),this.fsQuad.dispose()}setSize(t,e){let i=Math.round(t/2),n=Math.round(e/2);this.renderTargetBright.setSize(i,n);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(i,n),this.renderTargetsVertical[r].setSize(i,n),this.separableBlurMaterials[r].uniforms.invSize.value=new it(1/i,1/n),i=Math.round(i/2),n=Math.round(n/2)}render(t,e,i,n,r){t.getClearColor(this._oldClearColor),this.oldClearAlpha=t.getClearAlpha();const o=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),r&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this.fsQuad.material=this.basic,this.basic.map=i.texture,t.setRenderTarget(null),t.clear(),this.fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=i.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this.fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this.fsQuad.render(t);let a=this.renderTargetBright;for(let c=0;c<this.nMips;c++)this.fsQuad.material=this.separableBlurMaterials[c],this.separableBlurMaterials[c].uniforms.colorTexture.value=a.texture,this.separableBlurMaterials[c].uniforms.direction.value=jn.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[c]),t.clear(),this.fsQuad.render(t),this.separableBlurMaterials[c].uniforms.colorTexture.value=this.renderTargetsHorizontal[c].texture,this.separableBlurMaterials[c].uniforms.direction.value=jn.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[c]),t.clear(),this.fsQuad.render(t),a=this.renderTargetsVertical[c];this.fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this.fsQuad.render(t),this.fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(i),this.fsQuad.render(t)),t.setClearColor(this._oldClearColor,this.oldClearAlpha),t.autoClear=o}getSeparableBlurMaterial(t){const e=[];for(let i=0;i<t;i++)e.push(.39894*Math.exp(-.5*i*i/(t*t))/t);return new me({defines:{KERNEL_RADIUS:t},uniforms:{colorTexture:{value:null},invSize:{value:new it(.5,.5)},direction:{value:new it(.5,.5)},gaussianCoefficients:{value:e}},vertexShader:`varying vec2 vUv;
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
				}`})}getCompositeMaterial(t){return new me({defines:{NUM_MIPS:t},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`varying vec2 vUv;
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
				}`})}}jn.BlurDirectionX=new it(1,0);jn.BlurDirectionY=new it(0,1);const Ee=s=>440*2**((s-69)/12),sn=.015,ti=1e-4;function tg(s,t=1.6){const e=s.sampleRate,i=Math.max(1,Math.floor(e*t)),n=s.createBuffer(2,i,e);for(let r=0;r<2;r++){const o=n.getChannelData(r);let a=0;for(let l=0;l<i;l++){const h=l/i,u=(1-h)**2.35*Math.exp(-2.15*h),d=Math.random()*2-1;a=a*.78+d*.22,o[l]=a*u*(r===0?1:.92)}const c=r===0?[[.011,.28],[.023,.16],[.041,.09]]:[[.013,.24],[.027,.14],[.047,.08]];for(const[l,h]of c){const u=Math.min(i-1,Math.floor(l*e));o[u]+=h}}return n}function Nn(s,t,e,i,n,r,o){const a=Math.max(sn,n),c=s.createGain();return c.gain.setValueAtTime(ti,e),c.gain.exponentialRampToValueAtTime(Math.max(2e-4,i),e+a),c.gain.setValueAtTime(Math.max(2e-4,i),e+a+r),c.gain.exponentialRampToValueAtTime(ti,e+a+r+o),c.connect(t),{node:c,end:e+a+r+o}}class eg{constructor(t,e){this.ctx=t,this.state="menu",this.pending="menu",this.musicMuted=!1,this.ready=!1,this.bpm=72,this.targetBpm=72,this.step=0,this.nextTime=0,this.fade=1,this.fadeTarget=1,this.lookAhead=.16,this.voices=0,this.maxVoices=16,this.out=t.createGain(),this.out.gain.value=ti,this.dry=t.createGain(),this.dry.gain.value=.72,this.wet=t.createGain(),this.wet.gain.value=.28,this.hall=t.createConvolver(),this.hall.buffer=tg(t,1.6),this.eqLow=t.createBiquadFilter(),this.eqLow.type="lowshelf",this.eqLow.frequency.value=180,this.eqLow.gain.value=1.2,this.eqHigh=t.createBiquadFilter(),this.eqHigh.type="highshelf",this.eqHigh.frequency.value=4200,this.eqHigh.gain.value=.4,this.comp=t.createDynamicsCompressor(),this.comp.threshold.value=-22,this.comp.knee.value=16,this.comp.ratio.value=3.2,this.comp.attack.value=.01,this.comp.release.value=.18,this.limit=t.createDynamicsCompressor(),this.limit.threshold.value=-6,this.limit.knee.value=4,this.limit.ratio.value=12,this.limit.attack.value=.003,this.limit.release.value=.08,this.dry.connect(this.eqLow),this.wet.connect(this.hall),this.hall.connect(this.eqLow),this.eqLow.connect(this.eqHigh),this.eqHigh.connect(this.comp),this.comp.connect(this.limit),this.limit.connect(this.out),this.out.connect(e),this.bed={cello:this._makeBed("cello"),violin:this._makeBed("violin"),pad:this._makeBed("pad")},this._applyBed("menu",!0),this.ready=!0}setMuted(t){this.musicMuted=!!t,this._syncOut()}setState(t){!t||t===this.state||(this.state=t,this.pending=t,this.step=0,this.nextTime=this.ctx?this.ctx.currentTime+.04:0,this.fade=.35,this.fadeTarget=1,this._applyBed(this.state,!1))}tick(){if(!this.ready||!this.ctx)return;const t=this.ctx.currentTime;if(this.bpm+=(this.targetBpm-this.bpm)*.08,this.fade+=(this.fadeTarget-this.fade)*.12,this._syncOut(),this._updateBeds(t),this.musicMuted)return;this.nextTime<t&&(this.nextTime=t+.03);const e=60/this.bpm/4;for(;this.nextTime<t+this.lookAhead;)this._scheduleStep(this.step,this.nextTime,e),this.nextTime+=e,this.step=(this.step+1)%64}_syncOut(){if(!this.ctx)return;const t=this.ctx.currentTime,e=this.musicMuted?ti:.28*Math.max(ti,this.fade);this.out.gain.setTargetAtTime(e,t,.08)}_makeBed(t){const e=this.ctx,i=e.createGain();i.gain.value=ti;const n=e.createBiquadFilter();n.type="lowpass",n.frequency.value=t==="cello"?520:t==="violin"?2400:1400,n.Q.value=t==="cello"?1.1:.7;const r=e.createGain();r.gain.value=1;const o=[],a=2;for(let u=0;u<a;u++){const d=e.createOscillator();d.type=t==="pad"?"sine":u%2===0?"sawtooth":"triangle",d.frequency.value=110,d.detune.value=(u-.5)*(t==="violin"?7:5);const f=e.createGain();f.gain.value=t==="pad"?.08:.055,d.connect(f),f.connect(r),d.start(),o.push(d)}const c=e.createOscillator();c.type="sine",c.frequency.value=t==="violin"?5.4:4.6;const l=e.createGain();l.gain.value=t==="pad"?1.4:3.2,c.connect(l);for(const u of o)l.connect(u.frequency);c.start(),r.connect(n),n.connect(i),i.connect(this.dry);const h=e.createGain();return h.gain.value=t==="pad"?.42:.26,i.connect(h),h.connect(this.wet),{oscs:o,gain:i,filter:n,lfo:c,lfoGain:l,notes:[50,57]}}_applyBed(t,e){const i=this.ctx.currentTime,n=e?.02:.55,r=(o,a,c,l,h)=>{o.notes=a,a.forEach((u,d)=>{o.oscs[d]&&o.oscs[d].frequency.setTargetAtTime(Ee(u),i,.12)}),o.gain.gain.setTargetAtTime(c,i,n),o.filter.frequency.setTargetAtTime(l,i,n),o.lfo.frequency.setTargetAtTime(h,i,.3)};t==="combat"?(this.targetBpm=136,r(this.bed.cello,[38,45],.055,680,6.2),r(this.bed.violin,[62,69],.035,2800,6.4),r(this.bed.pad,[50,57],.018,1200,3.2)):t==="cruise"?(this.targetBpm=84,r(this.bed.cello,[38,45],.05,540,4.8),r(this.bed.violin,[62,66],.042,2300,5.3),r(this.bed.pad,[50,57],.024,1100,3.4)):t==="docked"?(this.targetBpm=68,r(this.bed.cello,[41,48],.038,480,4.2),r(this.bed.violin,[65,68],.024,1900,4.8),r(this.bed.pad,[53,60],.036,980,2.8)):(this.targetBpm=72,r(this.bed.cello,[38,45],.042,500,4.4),r(this.bed.violin,[62,69],.03,2100,5),r(this.bed.pad,[50,57],.03,1050,3))}_updateBeds(t){const e=.94+Math.sin(t*.35)*.06;this.bed.violin.gain.gain.setTargetAtTime((this.state==="cruise"?.042:this.state==="combat"?.035:.026)*e*this.fade,t,.2)}_scheduleStep(t,e,i){const n=Math.floor(t/16),r=t%16;this.state==="combat"?this._combatStep(r,n,e,i):this.state==="cruise"?this._cruiseStep(r,n,e,i):this.state==="docked"?this._dockedStep(r,n,e,i):this._menuStep(t,r,n,e,i)}_menuStep(t,e,i,n,r){const o=[38,38,45,41,38,36,41,45];e%4===0&&this.cello(Ee(o[(i*4+e/4)%o.length]),n,r*3.6,.055,!1);const a=[[0,62,6],[8,69,6],[16,65,4],[22,64,3],[26,62,8],[36,57,4],[40,62,6],[48,69,4],[52,72,6],[60,69,4]];for(const[c,l,h]of a)c===t&&this.horn(Ee(l),n,r*h,.045);e===0&&i%2===0&&this.timpani(n,.05),e%2===0&&this.harp(Ee([74,77,81,77,74,69,72,77][(e/2+i)%8]),n,.032),e===0&&this.violin(Ee([69,72,74,77][i%4]),n,r*14,.028)}_cruiseStep(t,e,i,n){const r=[38,38,41,36,38,43,41,36];t%2===0&&this.cello(Ee(r[(e+Math.floor(t/8))%r.length]),i,n*1.8,.05,!1),t===0&&this.violin(Ee([69,72,74,72][e%4]),i,n*15,.028);const a=[62,0,69,0,65,64,62,0,57,0,62,65,69,0,72,69][t];a&&this.horn(Ee(a),i,n*(t%4===0?3.2:1.6),.04),t===0&&this.timpani(i,.04),t===8&&e%2===1&&this.timpani(i,.028),t%4===2&&this.harp(Ee(74+(e+t)%5),i,.024)}_combatStep(t,e,i,n){const r=[38,38,45,38,41,38,36,33,38,38,45,41,43,41,36,33];this.cello(Ee(r[t]),i,n*.82,.058,!0),(t===0||t===8)&&this.horn(Ee(t===0?62:65),i,n*1.4,.05),(t===4||t===12)&&this.horn(Ee(69),i,n*1.1,.046),t===0&&this.timpani(i,.06),(t===6||t===14)&&this.timpani(i,.036),t%2===1&&this.snare(i,.018+(t===15?.012:0)),t===0&&e%2===0&&this.cymbal(i,.024),t===0&&this.violin(Ee(74+e%3),i,n*7,.026),t===8&&this.violin(Ee(77-e%2),i,n*7,.024)}_dockedStep(t,e,i,n){t===0&&this.cello(Ee([41,41,36,43][e%4]),i,n*14,.04,!1),t===0&&this.violin(Ee([65,68,67,72][e%4]),i,n*15,.02);const r=[72,77,80,77,72,68,72,75];t%2===0&&this.harp(Ee(r[(t/2+e)%r.length]),i,.026),(t===4||t===12)&&this.celesta(Ee(84+e%3),i,.02),t===0&&e%4===0&&this.horn(Ee(60),i,n*10,.024)}_canVoice(){return this.voices>=this.maxVoices?!1:(this.voices+=1,!0)}_releaseVoice(t,e){const i=Math.max(.05,(e-this.ctx.currentTime)*1e3+40);setTimeout(()=>{this.voices=Math.max(0,this.voices-1);try{t.disconnect()}catch{}},i)}_stopAfter(t,e){const i=e+.02;try{t.stop(i)}catch{}}_route(t,e){if(t.connect(this.dry),e>0){const i=this.ctx.createGain();i.gain.value=e,t.connect(i),i.connect(this.wet)}}cello(t,e,i,n,r){if(!this._canVoice())return;const o=this.ctx,a=o.createGain(),c=o.createBiquadFilter();c.type="lowpass",c.frequency.setValueAtTime(r?900:480,e),c.Q.value=1.3;const l=o.createBiquadFilter();l.type="peaking",l.frequency.value=280,l.Q.value=1.4,l.gain.value=2.2;const h=Math.max(sn,r?.02:.09),u=Nn(o,a,e,n,h,Math.max(.02,i-h-.12),.12);for(let g=0;g<2;g++){const v=o.createOscillator();v.type=g===1?"triangle":"sawtooth",v.frequency.setValueAtTime(t,e),v.detune.value=(g-.5)*7;const m=o.createGain();m.gain.value=g===1?.22:.14,v.connect(m),m.connect(c),v.start(e),this._stopAfter(v,u.end)}const d=o.createOscillator();d.frequency.value=r?6.1:4.8;const f=o.createGain();f.gain.value=r?1.6:2.6,d.connect(f),f.connect(c.frequency),d.start(e),this._stopAfter(d,u.end),c.connect(l),l.connect(u.node),this._route(a,.28),this._releaseVoice(a,u.end+.04)}violin(t,e,i,n){if(!this._canVoice())return;const r=this.ctx,o=r.createGain(),a=r.createBiquadFilter();a.type="lowpass",a.frequency.setValueAtTime(1800,e),a.frequency.linearRampToValueAtTime(2600,e+.25);const c=Nn(r,o,e,n,.2,Math.max(.05,i-.4),.22);for(let u=0;u<2;u++){const d=r.createOscillator();d.type="sawtooth",d.frequency.setValueAtTime(t,e),d.detune.value=(u-.5)*8;const f=r.createGain();f.gain.value=.1,d.connect(f),f.connect(a),d.start(e),this._stopAfter(d,c.end)}const l=r.createOscillator();l.frequency.value=5.5;const h=r.createGain();h.gain.value=3.4,l.connect(h),h.connect(a.frequency),l.start(e),this._stopAfter(l,c.end),a.connect(c.node),this._route(o,.34),this._releaseVoice(o,c.end+.04)}horn(t,e,i,n){if(!this._canVoice())return;const r=this.ctx,o=r.createGain(),a=r.createBiquadFilter();a.type="lowpass",a.frequency.setValueAtTime(420,e),a.frequency.exponentialRampToValueAtTime(1750,e+.09),a.frequency.exponentialRampToValueAtTime(780,e+i),a.Q.value=.9;const c=Nn(r,o,e,n,.05,Math.max(.04,i-.16),.14),l=r.createOscillator();l.type="sawtooth",l.frequency.setValueAtTime(t,e);const h=r.createOscillator();h.type="triangle",h.frequency.setValueAtTime(t,e),h.detune.value=6;const u=r.createGain();u.gain.value=.16;const d=r.createGain();d.gain.value=.05,l.connect(u),h.connect(d),u.connect(a),d.connect(a),a.connect(c.node),l.start(e),h.start(e),this._stopAfter(l,c.end),this._stopAfter(h,c.end),this._route(o,.3),this._releaseVoice(o,c.end+.04)}timpani(t,e){if(!this._canVoice())return;const i=this.ctx,n=i.createGain(),r=i.createOscillator();r.type="sine",r.frequency.setValueAtTime(92,t),r.frequency.exponentialRampToValueAtTime(46,t+.28);const o=Nn(i,n,t,e,sn,.04,.55);r.connect(o.node);const a=i.createBufferSource(),c=Math.floor(i.sampleRate*.12),l=i.createBuffer(1,c,i.sampleRate),h=l.getChannelData(0);for(let f=0;f<c;f++)h[f]=(Math.random()*2-1)*(1-f/c);a.buffer=l;const u=i.createGain();u.gain.setValueAtTime(ti,t),u.gain.exponentialRampToValueAtTime(Math.max(2e-4,e*.22),t+sn),u.gain.exponentialRampToValueAtTime(ti,t+.12);const d=i.createBiquadFilter();d.type="lowpass",d.frequency.value=280,a.connect(d),d.connect(u),u.connect(n),r.start(t),a.start(t),this._stopAfter(r,o.end),a.stop(t+.16),this._route(n,.42),this._releaseVoice(n,o.end+.04)}snare(t,e){if(!this._canVoice())return;const i=this.ctx,n=i.createGain(),r=i.createBufferSource(),o=Math.floor(i.sampleRate*.1),a=i.createBuffer(1,o,i.sampleRate),c=a.getChannelData(0);for(let u=0;u<o;u++)c[u]=(Math.random()*2-1)*(1-u/o)**1.4;r.buffer=a;const l=i.createBiquadFilter();l.type="bandpass",l.frequency.value=1800,l.Q.value=.7;const h=i.createGain();h.gain.setValueAtTime(ti,t),h.gain.exponentialRampToValueAtTime(Math.max(2e-4,e),t+sn),h.gain.exponentialRampToValueAtTime(ti,t+.1),r.connect(l),l.connect(h),h.connect(n),r.start(t),r.stop(t+.13),this._route(n,.26),this._releaseVoice(n,t+.18)}cymbal(t,e){if(!this._canVoice())return;const i=this.ctx,n=i.createGain(),r=i.createBufferSource(),o=Math.floor(i.sampleRate*.7),a=i.createBuffer(1,o,i.sampleRate),c=a.getChannelData(0);for(let u=0;u<o;u++)c[u]=(Math.random()*2-1)*(1-u/o)**.7;r.buffer=a;const l=i.createBiquadFilter();l.type="highpass",l.frequency.value=4200;const h=i.createGain();h.gain.setValueAtTime(ti,t),h.gain.exponentialRampToValueAtTime(Math.max(2e-4,e),t+.04),h.gain.exponentialRampToValueAtTime(ti,t+.68),r.connect(l),l.connect(h),h.connect(n),r.start(t),r.stop(t+.72),this._route(n,.46),this._releaseVoice(n,t+.78)}harp(t,e,i){if(!this._canVoice())return;const n=this.ctx,r=n.createGain(),o=n.createOscillator();o.type="triangle",o.frequency.setValueAtTime(t,e);const a=n.createOscillator();a.type="sine",a.frequency.setValueAtTime(t*2,e);const c=Nn(n,r,e,i,sn,.02,.42),l=n.createGain();l.gain.value=.12,o.connect(c.node),a.connect(l),l.connect(c.node),o.start(e),a.start(e),this._stopAfter(o,c.end),this._stopAfter(a,c.end),this._route(r,.34),this._releaseVoice(r,c.end+.04)}celesta(t,e,i){if(!this._canVoice())return;const n=this.ctx,r=n.createGain(),o=n.createOscillator();o.type="sine",o.frequency.setValueAtTime(t,e);const a=n.createOscillator();a.type="sine",a.frequency.setValueAtTime(t*3.01,e);const c=Nn(n,r,e,i,sn,.03,.5),l=n.createGain();l.gain.value=.14,o.connect(c.node),a.connect(l),l.connect(c.node),o.start(e),a.start(e),this._stopAfter(o,c.end),this._stopAfter(a,c.end),this._route(r,.38),this._releaseVoice(r,c.end+.04)}}const Yc="lunar-drop-2088-audio",$c="lunar-drop-2088-mute",pr=["all","sfx","muted"];function ig(){const s=localStorage.getItem(Yc);return pr.includes(s)?s:localStorage.getItem($c)==="1"?"muted":"all"}class ng{constructor(){this.ctx=null,this.master=null,this.mode=ig(),this.muted=this.mode==="muted",this.engineGain=null,this.hissGain=null,this.musicGain=null,this.score=null}get musicOn(){return this.mode==="all"}label(){return this.mode==="sfx"?"SFX":this.mode==="muted"?"MUTED":"AUDIO"}toastText(){return this.mode==="sfx"?"AUDIO: SFX ONLY":this.mode==="muted"?"AUDIO: MUTED":"AUDIO: MUSIC + SFX"}ensure(){if(this.ctx){this.ctx.state==="suspended"&&this.ctx.resume(),this._syncGains();return}const t=window.AudioContext||window.webkitAudioContext;if(!t)return;const e=new t;this.ctx=e;const i=e.createGain();i.gain.value=this.muted?0:.72;const n=e.createDynamicsCompressor();n.threshold.value=-18,n.knee.value=14,n.ratio.value=3.4,n.attack.value=.008,n.release.value=.16;const r=e.createDynamicsCompressor();r.threshold.value=-3,r.knee.value=2,r.ratio.value=16,r.attack.value=.002,r.release.value=.06,i.connect(n),n.connect(r),r.connect(e.destination),this.master=i,this.comp=n,this.limit=r;const o=e.sampleRate*2,a=e.createBuffer(1,o,e.sampleRate),c=a.getChannelData(0);let l=0;for(let v=0;v<o;v++){const m=Math.random()*2-1;l=(l+.02*m)/1.02,c[v]=l*3.2}const h=e.createBufferSource();h.buffer=a,h.loop=!0;const u=e.createBiquadFilter();u.type="lowpass",u.frequency.value=220,this.engineGain=e.createGain(),this.engineGain.gain.value=0,h.connect(u),u.connect(this.engineGain),this.engineGain.connect(i);const d=e.createBufferSource();d.buffer=a,d.loop=!0;const f=e.createBiquadFilter();f.type="bandpass",f.frequency.value=1400,f.Q.value=.6,this.hissGain=e.createGain(),this.hissGain.gain.value=0,d.connect(f),f.connect(this.hissGain),this.hissGain.connect(i);const g=e.createOscillator();g.type="sine",g.frequency.value=42,this.subGain=e.createGain(),this.subGain.gain.value=0,g.connect(this.subGain),this.subGain.connect(i),this.musicGain=e.createGain(),this.musicGain.gain.value=this.musicOn?.28:1e-4,this.musicGain.connect(i);try{this.score=new eg(e,this.musicGain),this.score.setMuted(!this.musicOn)}catch(v){console.warn("Orchestral score failed to start",v),this.score=null}h.start(),d.start(),g.start(),e.state==="suspended"&&e.resume()}unlock(){if(this.ensure(),this.ctx&&this.ctx.state==="suspended"){const t=this.ctx.resume();t&&typeof t.catch=="function"&&t.catch(()=>{})}}cycle(){this.unlock();const t=pr.indexOf(this.mode);return this.mode=pr[(t+1)%pr.length],this.muted=this.mode==="muted",localStorage.setItem(Yc,this.mode),localStorage.setItem($c,this.muted?"1":"0"),this._syncGains(),this.muted||this.unlock(),this.mode}toggle(){return this.cycle()==="muted"}_syncGains(){if(!this.ctx)return;const t=this.ctx.currentTime;this.master&&this.master.gain.setTargetAtTime(this.muted?0:.72,t,.04),this.musicGain&&this.musicGain.gain.setTargetAtTime(this.musicOn&&!this.muted?.28:1e-4,t,.08),this.score&&this.score.setMuted(!this.musicOn||this.muted)}setMusicState(t){this.score&&this.score.setState(t)}engine(t,e){if(!this.ctx||!this.engineGain)return;const i=this.ctx.currentTime;this.engineGain.gain.setTargetAtTime(Math.max(0,t)*.14,i,.08),this.subGain.gain.setTargetAtTime(Math.max(0,t)*.07,i,.08),this.hissGain.gain.setTargetAtTime(Math.min(.03,e*25e-5),i,.1)}tick(){this.ctx&&this.score&&this.score.tick()}tone(t,e,i,n,r){if(!this.ctx||this.muted)return;const o=this.ctx.currentTime,a=this.ctx.createOscillator();a.type=i,a.frequency.setValueAtTime(t,o);const c=this.ctx.createBiquadFilter();c.type="lowpass",c.frequency.setValueAtTime(r,o);const l=this.ctx.createGain();l.gain.setValueAtTime(1e-4,o),l.gain.exponentialRampToValueAtTime(Math.max(2e-4,n),o+.02),l.gain.exponentialRampToValueAtTime(1e-4,o+e),a.connect(c),c.connect(l),l.connect(this.master),a.start(o),a.stop(o+e+.03)}blip(t,e,i){this.tone(t,e,"triangle",i,2400)}plasma(){if(!this.ctx||this.muted)return;const t=this.ctx.currentTime,e=this.ctx.createOscillator();e.type="sawtooth",e.frequency.setValueAtTime(520,t),e.frequency.exponentialRampToValueAtTime(90,t+.12);const i=this.ctx.createBufferSource(),n=Math.floor(this.ctx.sampleRate*.12),r=this.ctx.createBuffer(1,n,this.ctx.sampleRate),o=r.getChannelData(0);for(let l=0;l<n;l++)o[l]=(Math.random()*2-1)*(1-l/n);i.buffer=r;const a=this.ctx.createGain();a.gain.setValueAtTime(1e-4,t),a.gain.exponentialRampToValueAtTime(.07,t+.016),a.gain.exponentialRampToValueAtTime(1e-4,t+.14);const c=this.ctx.createBiquadFilter();c.type="highpass",c.frequency.value=200,e.connect(a),i.connect(c),c.connect(a),a.connect(this.master),e.start(t),i.start(t),e.stop(t+.15),i.stop(t+.15)}missile(){if(!this.ctx||this.muted)return;const t=this.ctx.currentTime,e=this.ctx.createOscillator();e.type="sawtooth",e.frequency.setValueAtTime(140,t),e.frequency.exponentialRampToValueAtTime(640,t+.28);const i=this.ctx.createGain();i.gain.setValueAtTime(1e-4,t),i.gain.exponentialRampToValueAtTime(.08,t+.04),i.gain.exponentialRampToValueAtTime(1e-4,t+.4);const n=this.ctx.createBiquadFilter();n.type="lowpass",n.frequency.setValueAtTime(400,t),n.frequency.linearRampToValueAtTime(1800,t+.28),e.connect(n),n.connect(i),i.connect(this.master),e.start(t),e.stop(t+.42)}lock(){this.blip(1320,.07,.04),setTimeout(()=>this.blip(1760,.09,.045),70)}distress(){this.tone(880,.16,"sine",.05,2e3),setTimeout(()=>this.tone(660,.22,"sine",.05,2e3),170)}touchdown(){if(!this.ctx||this.muted)return;const t=this.ctx.currentTime,e=this.ctx.createOscillator();e.type="sine",e.frequency.setValueAtTime(92,t),e.frequency.exponentialRampToValueAtTime(38,t+.28);const i=this.ctx.createGain();i.gain.setValueAtTime(1e-4,t),i.gain.exponentialRampToValueAtTime(.12,t+.018),i.gain.exponentialRampToValueAtTime(1e-4,t+.36),e.connect(i),i.connect(this.master),e.start(t),e.stop(t+.38),this.tone(140,.08,"triangle",.03,400)}explosion(){if(!this.ctx||this.muted)return;const t=this.ctx.currentTime,e=Math.floor(this.ctx.sampleRate*.45),i=this.ctx.createBuffer(1,e,this.ctx.sampleRate),n=i.getChannelData(0);for(let c=0;c<e;c++)n[c]=(Math.random()*2-1)*(1-c/e)**.6;const r=this.ctx.createBufferSource();r.buffer=i;const o=this.ctx.createBiquadFilter();o.type="lowpass",o.frequency.setValueAtTime(1400,t),o.frequency.exponentialRampToValueAtTime(120,t+.4);const a=this.ctx.createGain();a.gain.setValueAtTime(1e-4,t),a.gain.exponentialRampToValueAtTime(.16,t+.018),a.gain.exponentialRampToValueAtTime(1e-4,t+.45),r.connect(o),o.connect(a),a.connect(this.master),r.start(t),r.stop(t+.46)}ui(){this.blip(520,.05,.03)}success(){this.tone(523,.1,"triangle",.05,2200),setTimeout(()=>this.tone(784,.16,"triangle",.05,2200),90)}salvage(){this.tone(360,.12,"sine",.04,1600),setTimeout(()=>this.tone(540,.14,"sine",.04,1800),100)}hit(){this.tone(180,.1,"triangle",.04,600)}genesis(){this.tone(392,.18,"sine",.045,1800),setTimeout(()=>this.tone(523,.2,"triangle",.04,2200),110),setTimeout(()=>this.tone(784,.28,"sine",.038,2600),230),setTimeout(()=>this.tone(1046,.34,"triangle",.03,2800),360)}cutter(){this.tone(1480,.06,"sawtooth",.025,3200)}}const Qn=4e3,Kc=300,sg=Qn/2,Gn=1480,Hl=Gn,rg=Gn+90,Zc=9800,og=4,ag=2088,$e=256,lg=1.62,cg=8,hg=2400,ug=860,mi=new A(.846,.31,.433).normalize(),ln=new A(-4600,1680,-5600),lo=1780,Jc="lunar-drop-2088-diff",Ti={easy:{id:"easy",name:"EASY",blurb:"Flight assist, hover on stick release, dense salvage field, generous combat lock",wreckCount:36,wreckFloor:18,autoLevel:9.4,linDampIdle:4.6,linDampMove:.72,vertDamp:2.4,lookSens:.00155,yawRate:1.15,pitchRate:.82,alwaysHover:!0,cushion:28,cushionAlt:14,padAssist:1,padRadius:46,aimAssist:1,lockDot:.42,lockRange:320,enemyDamage:.52,enemyFire:1.35,hardLand:42},standard:{id:"standard",name:"STANDARD",blurb:"Assisted flight with lighter damping and a full combat picture",wreckCount:24,wreckFloor:12,autoLevel:5.2,linDampIdle:2.1,linDampMove:.48,vertDamp:1.1,lookSens:.00205,yawRate:1.28,pitchRate:.92,alwaysHover:!0,cushion:16,cushionAlt:10,padAssist:.62,padRadius:32,aimAssist:.62,lockDot:.62,lockRange:270,enemyDamage:.82,enemyFire:1.08,hardLand:32},veteran:{id:"veteran",name:"VETERAN",blurb:"Manual trim, thinner salvage field, sharper hostile fire",wreckCount:14,wreckFloor:8,autoLevel:2.4,linDampIdle:.55,linDampMove:.32,vertDamp:.22,lookSens:.00235,yawRate:1.38,pitchRate:1.02,alwaysHover:!1,cushion:6,cushionAlt:6,padAssist:.22,padRadius:22,aimAssist:.28,lockDot:.78,lockRange:240,enemyDamage:1,enemyFire:.92,hardLand:24}};function dg(){try{const s=localStorage.getItem(Jc);if(s&&Ti[s])return s}catch{}return"easy"}function fg(s){try{localStorage.setItem(Jc,Ti[s]?s:"easy")}catch{}}const jc=[{key:"o2",name:"O2",unit:"TANK",blurb:"Pressurized breathing stock for dome life support."},{key:"water",name:"WATER",unit:"DRUM",blurb:"Bulk colony life-support trade commodity. Ice melt, hydroponics, drinking stores."},{key:"he3",name:"HE-3",unit:"CELL",blurb:"Fusion fuel cells. Salvaged cells also top off ship power when recovered."},{key:"ice",name:"ICE",unit:"CRYSTAL",blurb:"Rare exotic crystalline mission/power cores pulled from surface wrecks. Not water."},{key:"meds",name:"MED-POD",unit:"CASE",blurb:"Trauma kits. A recovered pod auto-patches hull plating."},{key:"titanium",name:"TITANIUM",unit:"ALLOY",blurb:"Structural alloy stripped from crashed hulls. High trade value at mines and ports."},{key:"shield",name:"SHIELD",unit:"CORE",blurb:"Barrier cores. Recovering one recharges the dropship shield."},{key:"relic",name:"RELIC",unit:"TECH",blurb:"Pre-collapse avionics and survey tech. Rare, valuable, sold intact."},{key:"genesis",name:"GENESIS",unit:"CRYSTAL",blurb:"Rare gold-emerald colony core. Install at a dome to permanently stabilize it."}],zn=jc.map(s=>s.key),pg={o2:24,water:38,he3:96,ice:160,meds:72,titanium:88,shield:124,relic:210,genesis:420},mg={o2:34,water:54,he3:128,ice:220,meds:98,titanium:118,shield:168,relic:280,genesis:640},Qc=[260,440,700,1040,1480],gg=[{key:"thrusters",name:"THRUSTERS",blurb:"Engine thrust, boost, and hover authority"},{key:"armor",name:"ARMOR",blurb:"Hull plating and hard-landing tolerance"},{key:"shields",name:"SHIELDS",blurb:"Barrier capacity and recharge rate"},{key:"weapons",name:"WEAPONS",blurb:"Pulse rate, plasma yield, missile tubes, EMP reach"},{key:"cargo",name:"CARGO BAY",blurb:"Pressurized hold volume"},{key:"tractor",name:"TRACTOR",blurb:"Salvage beam reach and couple speed"}],cn=[{id:1,key:"pulse",name:"PULSE",blurb:"Rapid autocannon · unlimited",interval:.09,heat:.028,damage:5.4,speed:280,life:1.15,radius:3.4,color:[1.4,2.2,2.6]},{id:2,key:"plasma",name:"PLASMA",blurb:"Twin heavy bolts · burst damage",interval:.22,heat:.11,damage:16,speed:210,life:1.45,radius:2.6,color:[.45,2.4,3.2]},{id:3,key:"missile",name:"MISSILE",blurb:"Homing micro-missiles",interval:.48,heat:0,damage:38,speed:52,life:4.4,radius:4.2,color:[2.2,1.1,.35]},{id:4,key:"emp",name:"EMP PULSE",blurb:"Radial shockwave · stun & clear fire",interval:2.4,heat:.18,damage:22,speed:0,life:.55,radius:38,color:[.7,1.6,2.8]}],Gl=[{key:"hauler",name:"HAULER",loot:{titanium:3,he3:1,ice:1}},{key:"satellite",name:"SAT",loot:{relic:1,titanium:1,ice:1}},{key:"rover",name:"ROVER",loot:{titanium:2,meds:1,he3:1}},{key:"pod",name:"POD",loot:{meds:2,water:2,o2:1}},{key:"crystal",name:"CRYSTAL",loot:{ice:4,relic:1}}];function Vl(){const s={};for(const t of zn)s[t]=0;return s}function vg(s){let t=0;for(const e of zn)t+=s[e]||0;return t}function Wl(s,t){return-(s*s+t*t)/(2*Zc)}function Xl(s,t){return Math.hypot(s,t)}function Ta(s){let t=s>>>0;return function(){t|=0,t=t+1831565813|0;let i=Math.imul(t^t>>>15,1|t);return i=i+Math.imul(i^i>>>7,61|i)^i,((i^i>>>14)>>>0)/4294967296}}function ke(s,t){let e=Math.imul(s|0,374761393)+Math.imul(t|0,668265263);return e=(e^e>>>13)>>>0,e=Math.imul(e,1274126177),((e^e>>>16)>>>0)/4294967296}function th(s,t){const e=Math.floor(s),i=Math.floor(t),n=s-e,r=t-i,o=n*n*(3-2*n),a=r*r*(3-2*r),c=ke(e,i),l=ke(e+1,i),h=ke(e,i+1),u=ke(e+1,i+1);return c+(l-c)*o+(h-c)*a+(c-l-h+u)*o*a}function _g(s,t,e=5){let i=0,n=.5,r=1,o=0;for(let a=0;a<e;a++)i+=n*th(s*r,t*r),o+=n,r*=2,n*=.5;return i/o}function xg(s,t){let e=0,i=.5,n=1,r=0;for(let o=0;o<4;o++){const a=1-Math.abs(th(s*n,t*n)*2-1);e+=i*a*a,r+=i,n*=2.03,i*=.5}return e/r}function hn(s,t,e){const i=Math.max(0,Math.min(1,(e-s)/(t-s||1)));return i*i*(3-2*i)}function Rt(s,t,e){return Math.max(t,Math.min(e,s))}function Ge(s,t,e){return s+(t-s)*e}function yg(){const s=new We,t=new kt({color:4862e3,metalness:.72,roughness:.34,emissive:3805200,emissiveIntensity:.55}),e=new kt({color:1316894,metalness:.6,roughness:.45}),i=new j(new As(.95,2),t);i.castShadow=!0;const n=new j(new Wt(.55,12,10),e);n.scale.set(1.1,.55,1.2),n.position.y=-.35;const r=new j(new Wt(.26,12,12),new Ut({color:new Z(2.6,.22,.16),toneMapped:!1}));r.position.set(0,.08,-.72);const o=new j(new ni(.3,.04,8,16),new kt({color:9056304,metalness:.5,roughness:.4,emissive:6688784,emissiveIntensity:.8}));o.position.copy(r.position);const a=new j(new ni(1.62,.07,8,24),new kt({color:9081758,metalness:.82,roughness:.28}));a.rotation.x=Math.PI/2;const c=new j(new nt(2.8,.04,.16),new kt({color:6976384,metalness:.7,roughness:.35}));c.position.y=.55;const l=c.clone();l.rotation.y=Math.PI/2;const h=new j(new nt(.12,.12,.7),e);h.position.set(-.55,-.15,-.7);const u=h.clone();u.position.x=.55;const d=new j(new Wt(.16,8,8),new Ut({color:new Z(1.4,.28,.12),toneMapped:!1}));d.position.y=-.72;const f=new j(new nt(.08,.55,.7),t);f.position.set(0,.55,.55),s.add(i,n,r,o,a,c,l,h,u,d,f);const g=new j(new Wt(1.85,12,10),new Ut({color:new Z(1.6,.18,.12),transparent:!0,opacity:.28,blending:Me,depthWrite:!1,toneMapped:!1}));s.add(g);const v=new j(new Wt(.28,8,8),new Ut({color:new Z(2.4,.25,.15),toneMapped:!1}));v.position.y=1.7,s.add(v);const m=new j(new Vt(.03,.04,.9,6),e);m.position.set(0,1.15,.1);const p=new j(new Wt(.16,8,6,0,Math.PI),t);return p.position.set(0,1.55,.1),s.add(m,p),s.scale.setScalar(1.85),s.userData.ring=a,s.userData.rotorA=c,s.userData.rotorB=l,s.userData.eye=r,s.userData.halo=g,s}function Mg(){const s=new We,t=new kt({color:6963254,metalness:.66,roughness:.4,emissive:2756620,emissiveIntensity:.4}),e=new kt({color:2761248,metalness:.55,roughness:.46}),i=new j(new nt(3.1,.62,4.4),t);i.castShadow=!0;const n=new j(new nt(1.1,.38,3.2),e);n.position.y=.42;const r=new j(new Ii(.55,1.5,6),e);r.rotation.x=-Math.PI/2,r.position.set(0,-.04,-2.85);const o=new j(new nt(5.6,.07,1.35),e);o.position.set(0,0,.35);const a=new j(new Vt(.28,.32,1.6,10),t);a.rotation.x=Math.PI/2,a.position.set(-1.7,-.12,.6);const c=a.clone();c.position.x=1.7;const l=new j(new Wt(.16,8,8),new Ut({color:new Z(2.4,1.15,.28),toneMapped:!1}));l.position.set(0,.18,-2.95);const h=new j(new Wt(.12,8,8),new Ut({color:new Z(2.2,.3,.2),toneMapped:!1}));return h.position.set(0,.28,-1.6),s.add(i,n,r,o,a,c,l,h),s.scale.setScalar(1.18),s}class Sg{constructor(t,e){this.scene=t,this.enemies=[],this.bolts=[],this.missiles=[],this.hostile=[],this.aimAssist=1,this.lockDot=.42,this.lockRange=320,this.enemyDamage=.52,this.enemyFire=1.35,this.combatMode=!1,this._tmp=new A,this._tmp2=new A,this._fwd=new A,this._aim=new A;const i=Ta(90210);[[220,180],[-260,420],[640,-120],[-480,-360],[300,-560],[-900,420],[860,480],[140,640],[-700,40],[520,760],[-200,-900],[980,120],[-1040,-220],[40,980]].forEach((u,d)=>{const f=d%3===2?"raider":"drone",g=f==="drone"?yg():Mg();t.add(g),this.enemies.push({id:f==="drone"?`DRN-${11+d}`:`RDR-${2+d}`,kind:f,mesh:g,x:u[0],z:u[1],y:0,vx:0,vz:0,yaw:i()*Math.PI*2,hp:f==="drone"?64:150,maxHp:f==="drone"?64:150,alive:!0,radius:f==="drone"?3.4:4.2,cooldown:1+i()*2,respawn:0,stun:0,phase:i()*10,home:u.slice(),patrol:u.slice(),orbit:f==="drone"?22:30,aggro:f==="drone"?230:280})});const r=new nt(.14,.14,1.7);this.boltGeo=r;const o=u=>{const d=new j(r,new Ut({color:u,toneMapped:!1}));return d.visible=!1,d.frustumCulled=!1,t.add(d),{mesh:d,alive:!1,life:0,damage:0,vx:0,vy:0,vz:0,x:0,y:0,z:0,hostile:!1,radius:2.2,kind:"pulse"}};for(let u=0;u<56;u++)this.bolts.push(o(new Z(.7,2.4,3.2)));for(let u=0;u<24;u++)this.hostile.push(o(new Z(2.6,.35,.2)));const a=new We,c=new j(new Vt(.12,.14,1.3,8),new kt({color:13686494,metalness:.7,roughness:.35}));c.rotation.x=Math.PI/2;const l=new j(new Ii(.14,.4,8),new kt({color:16757338,metalness:.4,roughness:.4}));l.rotation.x=-Math.PI/2,l.position.z=-.8;const h=new j(new Ii(.16,.7,8,1,!0),new Ut({color:new Z(1.6,.7,.25),transparent:!0,opacity:.9,blending:Me,depthWrite:!1,side:be,toneMapped:!1}));h.geometry.translate(0,.35,0),h.rotation.x=Math.PI/2,h.position.z=.7,a.add(c,l,h),this.missileProto=a;for(let u=0;u<12;u++){const d=a.clone(!0);d.visible=!1,t.add(d),this.missiles.push({mesh:d,alive:!1,life:0,x:0,y:0,z:0,vx:0,vy:0,vz:0,speed:40,target:null,damage:40})}this.empFlash=new j(new Wt(1,20,14),new Ut({color:new Z(.55,1.6,2.6),transparent:!0,opacity:0,blending:Me,depthWrite:!1,side:Te,toneMapped:!1})),this.empFlash.visible=!1,t.add(this.empFlash),this.empT=0}applyDifficulty(t,e){this.aimAssist=t.aimAssist,this.lockDot=e?Math.min(t.lockDot,.28):t.lockDot,this.lockRange=e?t.lockRange+40:t.lockRange,this.enemyDamage=t.enemyDamage,this.enemyFire=t.enemyFire,this.combatMode=e}_alloc(t){for(let e=0;e<t.length;e++)if(!t[e].alive)return t[e];return null}_aimDir(t,e,i){if(this._fwd.set(0,0,-1).applyQuaternion(t.group.quaternion),this._aim.copy(this._fwd),!e||!e.alive||i<=0)return this._aim;this._tmp.set(e.x-t.group.position.x,e.y-t.group.position.y,e.z-t.group.position.z);const o=(this._tmp.length()||1)/240;this._tmp.x+=(e.vx||0)*o,this._tmp.z+=(e.vz||0)*o,this._tmp.normalize();const a=this.combatMode?Math.min(1,i+.28):i;return this._aim.lerp(this._tmp,a*(this.combatMode?.94:.82)).normalize(),this._aim}firePulse(t,e,i){const n=cn[0],r=this._aimDir(t,i,this.aimAssist),o=this._alloc(this.bolts);o&&(t.muzzle(Math.random()>.5?1:0,this._tmp),o.alive=!0,o.life=n.life,o.damage=e,o.radius=n.radius+(this.combatMode?.8:0),o.kind="pulse",o.x=this._tmp.x,o.y=this._tmp.y,o.z=this._tmp.z,o.vx=r.x*n.speed+t.velocity.x,o.vy=r.y*n.speed+t.velocity.y,o.vz=r.z*n.speed+t.velocity.z,o.mesh.material.color.setRGB(n.color[0],n.color[1],n.color[2]),o.mesh.scale.set(.7,.7,.85),o.mesh.visible=!0,o.mesh.position.set(o.x,o.y,o.z))}firePlasma(t,e,i){const n=cn[1],r=this._aimDir(t,i,this.aimAssist*.85);for(let o=0;o<2;o++){const a=this._alloc(this.bolts);if(!a)return;t.muzzle(o,this._tmp),a.alive=!0,a.life=n.life,a.damage=e,a.radius=n.radius+(this.combatMode?.5:0),a.kind="plasma",a.x=this._tmp.x,a.y=this._tmp.y,a.z=this._tmp.z,a.vx=r.x*n.speed+t.velocity.x,a.vy=r.y*n.speed+t.velocity.y,a.vz=r.z*n.speed+t.velocity.z,a.mesh.material.color.setRGB(n.color[0],n.color[1],n.color[2]),a.mesh.scale.set(1.35,1.35,1.25),a.mesh.visible=!0,a.mesh.position.set(a.x,a.y,a.z)}}fireMissile(t,e,i){const n=this._alloc(this.missiles);return n?(this._tmp.copy(t.missileLocal).applyQuaternion(t.group.quaternion).add(t.group.position),this._fwd.set(0,0,-1).applyQuaternion(t.group.quaternion),n.alive=!0,n.life=4.6,n.damage=i,n.target=e&&e.alive?e:this.nearestHostile(t,280),n.x=this._tmp.x,n.y=this._tmp.y,n.z=this._tmp.z,n.speed=52,n.vx=this._fwd.x*52+t.velocity.x,n.vy=this._fwd.y*52+t.velocity.y,n.vz=this._fwd.z*52+t.velocity.z,n.mesh.visible=!0,n.mesh.position.set(n.x,n.y,n.z),!0):!1}fireEmp(t,e,i){const n=t.group.position,r=[];for(const o of this.enemies){if(!o.alive)continue;const a=Math.hypot(o.x-n.x,o.y-n.y,o.z-n.z);if(a>i)continue;const c=1-a/i;o.hp-=e*(.45+c*.7),o.stun=2.4+c*1.4,r.push(o)}for(const o of this.hostile){if(!o.alive)continue;Math.hypot(o.x-n.x,o.y-n.y,o.z-n.z)<i*1.05&&(o.alive=!1,o.mesh.visible=!1)}return this.empFlash.visible=!0,this.empFlash.position.copy(n),this.empFlash.scale.setScalar(2),this.empFlash.material.opacity=.28,this.empT=.38,this._empRadius=i,r}fireHostile(t,e){const i=this._alloc(this.hostile);if(!i)return;i.alive=!0,i.life=2.4,i.damage=(t.kind==="drone"?8:13)*this.enemyDamage,i.radius=2.4,i.x=t.x,i.y=t.y,i.z=t.z,this._tmp.set(e.x-t.x,e.y-t.y,e.z-t.z);const n=this._tmp.length()||1,r=t.kind==="drone"?78:64;i.vx=this._tmp.x/n*r,i.vy=this._tmp.y/n*r,i.vz=this._tmp.z/n*r,i.mesh.visible=!0,i.mesh.scale.set(1,1,1)}nearestHostile(t,e=420){let i=null,n=e;for(const r of this.enemies){if(!r.alive)continue;const o=Math.hypot(r.x-t.group.position.x,r.y-t.group.position.y,r.z-t.group.position.z);o<n&&(n=o,i=r)}return i}update(t,e,i,n,r,o){const a=performance.now()*.001;if(this.empT>0){this.empT-=t;const l=1-Math.max(0,this.empT)/.45;this.empFlash.scale.setScalar(2+l*(this._empRadius||36)),this.empFlash.material.opacity=Math.max(0,this.empT/.45)*.5,this.empT<=0&&(this.empFlash.visible=!1)}if(o)for(const l of this.enemies){if(!l.alive){if(l.respawn-=t,l.respawn<=0){l.alive=!0,l.hp=l.maxHp,l.stun=0;const C=Math.random()*Math.PI*2,b=250+Math.random()*900;l.x=Math.cos(C)*b,l.z=Math.sin(C)*b,l.patrol[0]=l.x,l.patrol[1]=l.z,l.mesh.visible=!0}continue}if(l.stun>0){l.stun-=t,l.vx=0,l.vz=0,l.mesh.position.set(l.x,l.y,l.z),l.mesh.rotation.z=Math.sin(a*18)*.25;continue}l.mesh.rotation.z*=.9;const h=e.group.position.x-l.x,u=e.group.position.z-l.z,d=Math.hypot(h,u);let f,g;if(d<l.aggro&&!e.dead){const C=Math.atan2(h,u)+a*(l.kind==="drone"?.7:.35)+l.phase,b=d<l.orbit+8?l.orbit:d*.65;f=e.group.position.x-Math.sin(C)*b,g=e.group.position.z-Math.cos(C)*b,l.cooldown-=t,l.cooldown<=0&&d<l.aggro*.85&&(l.cooldown=(l.kind==="drone"?1.35:1.8)*this.enemyFire,this.fireHostile(l,e.group.position))}else f=l.patrol[0]+Math.sin(a*.25+l.phase)*40,g=l.patrol[1]+Math.cos(a*.22+l.phase)*40;const v=f-l.x,m=g-l.z,p=Math.hypot(v,m)||1,y=l.kind==="drone"?26:18;l.vx=v/p*y,l.vz=m/p*y,l.x+=l.vx*t,l.z+=l.vz*t,l.yaw=Math.atan2(v,m);const M=i.heightAt(l.x,l.z),_=l.kind==="drone"?24+Math.sin(a*1.5+l.phase)*2.4:12+Math.sin(a*.8+l.phase)*1.1;if(l.y=M+_,l.mesh.position.set(l.x,l.y,l.z),l.mesh.rotation.y=l.yaw,l.mesh.userData.ring&&(l.mesh.userData.ring.rotation.z+=t*2.4),l.mesh.userData.rotorA&&(l.mesh.userData.rotorA.rotation.y+=t*14,l.mesh.userData.rotorB.rotation.y+=t*14),l.mesh.userData.eye){const C=1.8+Math.sin(a*8+l.phase)*.7;l.mesh.userData.eye.material.color.setRGB(C,.18,.12)}}else for(const l of this.enemies)l.alive&&(l.mesh.position.set(l.x,l.y,l.z),l.mesh.userData.ring&&(l.mesh.userData.ring.rotation.z+=t));const c=[this.bolts,this.hostile];for(const l of c)for(const h of l)if(h.alive){if(h.life-=t,h.x+=h.vx*t,h.y+=h.vy*t,h.z+=h.vz*t,h.life<=0||h.y<i.heightAt(h.x,h.z)+.3){h.alive=!1,h.mesh.visible=!1;continue}if(h.mesh.position.set(h.x,h.y,h.z),h.mesh.lookAt(h.x+h.vx,h.y+h.vy,h.z+h.vz),l===this.bolts)for(const u of this.enemies){if(!u.alive)continue;const d=(h.radius||2.2)+u.radius*.35;if((u.x-h.x)**2+(u.y-h.y)**2+(u.z-h.z)**2<d*d){u.hp-=h.damage,h.alive=!1,h.mesh.visible=!1,u.hp<=0?(u.alive=!1,u.mesh.visible=!1,u.respawn=36,n(u)):n(null,u);break}}else e.dead||(e.group.position.x-h.x)**2+(e.group.position.y-h.y)**2+(e.group.position.z-h.z)**2<3.1*3.1&&(h.alive=!1,h.mesh.visible=!1,r(h.damage,h))}for(const l of this.missiles){if(!l.alive)continue;if(l.life-=t,l.speed=Math.min(128,l.speed+54*t),(!l.target||!l.target.alive)&&this.combatMode&&(l.target=this.nearestHostile(e,300)),l.target&&l.target.alive){this._tmp.set(l.target.x-l.x,l.target.y-l.y,l.target.z-l.z);const u=this._tmp.length()||1;this._tmp.multiplyScalar(1/u);const d=l.vx,f=l.vy,g=l.vz,v=Math.hypot(d,f,g)||1,m=d/v,p=f/v,y=g/v,M=Rt((this.combatMode?3.6:2.8)*t,0,1),_=m+(this._tmp.x-m)*M,C=p+(this._tmp.y-p)*M,b=y+(this._tmp.z-y)*M,T=Math.hypot(_,C,b)||1;l.vx=_/T*l.speed,l.vy=C/T*l.speed,l.vz=b/T*l.speed}l.x+=l.vx*t,l.y+=l.vy*t,l.z+=l.vz*t,l.mesh.position.set(l.x,l.y,l.z),l.mesh.lookAt(l.x+l.vx,l.y+l.vy,l.z+l.vz);let h=l.life<=0||l.y<i.heightAt(l.x,l.z);!h&&l.target&&l.target.alive&&(l.target.x-l.x)**2+(l.target.y-l.y)**2+(l.target.z-l.z)**2<16&&(l.target.hp-=l.damage,h=!0,l.target.hp<=0&&(l.target.alive=!1,l.target.mesh.visible=!1,l.target.respawn=36,n(l.target))),h&&(l.alive=!1,l.mesh.visible=!1,l._explode=!0)}}consumeExplosions(){const t=[];for(const e of this.missiles)e._explode&&(t.push({x:e.x,y:e.y,z:e.z,scale:1.15}),e._explode=!1);return t}bestLock(t,e,i=null){const n=this.lockRange+t.upgrades.weapons*18;if(this.combatMode&&i&&i.alive){const a=i.x-t.group.position.x,c=i.y-t.group.position.y,l=i.z-t.group.position.z,h=Math.hypot(a,c,l);if(h<=n*1.35&&h>=1)return i}let r=null,o=this.lockDot;for(const a of this.enemies){if(!a.alive)continue;const c=a.x-t.group.position.x,l=a.y-t.group.position.y,h=a.z-t.group.position.z,u=Math.hypot(c,l,h);if(u>n||u<2)continue;const d=(c*e.x+l*e.y+h*e.z)/u;d>o&&(o=d,r=a)}return!r&&this.combatMode&&(r=this.nearestHostile(t,n)),r}}class wg{constructor(t){this.scene=t,this.night=0,this.grace=0,this.armed=!1,this.laserOn=!1,this.warnShown=!1,this.hitCd=0,this.beams=[];const e=new Ut({color:new Z(2.4,.12,.1),transparent:!0,opacity:0,blending:Me,depthWrite:!1,side:be,toneMapped:!1});for(let i=0;i<3;i++){const n=new j(new Vt(.35,1.8,1,10,1,!0),e.clone());n.visible=!1,n.frustumCulled=!1,t.add(n),this.beams.push({mesh:n,phase:i*1.7})}this.warnMesh=new j(new Vt(.12,.55,1,8,1,!0),new Ut({color:new Z(2.2,.35,.18),transparent:!0,opacity:0,blending:Me,depthWrite:!1,toneMapped:!1})),this.warnMesh.visible=!1,this.warnMesh.frustumCulled=!1,t.add(this.warnMesh),this.lockRing=new j(new Sr(5.5,7.2,32),new Ut({color:new Z(2.4,.18,.12),transparent:!0,opacity:0,side:be,blending:Me,depthWrite:!1,toneMapped:!1})),this.lockRing.rotation.x=-Math.PI/2,this.lockRing.visible=!1,t.add(this.lockRing)}reset(){this.night=0,this.grace=0,this.armed=!1,this.laserOn=!1,this.warnShown=!1,this.hitCd=0;for(const t of this.beams)t.mesh.visible=!1,t.mesh.material.opacity=0;this.warnMesh.visible=!1,this.lockRing&&(this.lockRing.visible=!1)}update(t,e,i,n){const r=e.group.position,o=Math.hypot(r.x,r.z),a=Rt((o-(Hl-40))/160,0,1);this.night+=(a-this.night)*(1-Math.exp(-1.8*t));const c=o>Hl;c?(this.armed||(this.armed=!0,this.grace=4,this.warnShown=!0),this.grace=Math.max(0,this.grace-t)):(this.armed=!1,this.grace=0,this.warnShown=!1,this.laserOn=!1),this.laserOn=c&&this.grace<=0&&o>rg-40,this.hitCd=Math.max(0,this.hitCd-t);const l=i.heightAt(r.x,r.z);if(c){this.warnMesh.visible=!0;const u=Math.max(40,r.y-l+80);this.warnMesh.scale.set(1,u,1),this.warnMesh.position.set(r.x,l+u*.5,r.z),this.warnMesh.material.opacity=.22+Math.sin(n*9)*.12,this.lockRing.visible=!0,this.lockRing.position.set(r.x,l+.35,r.z),this.lockRing.material.opacity=.35+Math.sin(n*11)*.2,this.lockRing.scale.setScalar(1+Math.sin(n*6)*.08)}else this.warnMesh.visible=!1,this.lockRing.visible=!1;let h=0;for(let u=0;u<this.beams.length;u++){const d=this.beams[u];if(!this.laserOn){d.mesh.visible=!1;continue}const f=n*1.35+d.phase,g=r.x+Math.cos(f)*(10+u*6),v=r.z+Math.sin(f*.85)*(10+u*5),m=r.y+92,p=i.heightAt(g,v),y=Math.max(8,m-p);d.mesh.visible=!0,d.mesh.position.set(g,p+y*.5,v),d.mesh.scale.set(1,y,1),d.mesh.material.opacity=.42+Math.sin(n*14+u)*.18,Math.hypot(r.x-g,r.z-v)<7.5&&this.hitCd<=0&&!e.dead&&(h+=11+u*3,this.hitCd=.28)}return{night:this.night,warning:c?this.grace>0?"WARNING: ENTERING DARK SIDE — ORBITAL LASER DEFENSE ARMED":"DARK SIDE — ORBITAL LASERS FIRING":"",damage:h,laserOn:this.laserOn,grace:this.grace,radius:o}}}function Eg(){const s=new We,t=new kt({color:15922422,metalness:.18,roughness:.42}),e=new kt({color:13935178,metalness:.72,roughness:.28}),i=new kt({color:1712684,metalness:.4,roughness:.5}),n=new kt({color:8050687,metalness:.2,roughness:.08,emissive:4114687,emissiveIntensity:1.4,transparent:!0,opacity:.82}),r=new j(new Ms(.28,.42,6,10),t);r.position.y=1.12;const o=new j(new nt(.42,.22,.18),e);o.position.set(0,1.22,.22);const a=new j(new nt(.38,.52,.22),i);a.position.set(0,1.18,-.28);const c=new j(new Vt(.08,.08,.42,8),e);c.position.set(.12,1.2,-.4);const l=new j(new Wt(.26,16,12),t);l.position.y=1.68;const h=new j(new Wt(.2,14,10,0,Math.PI*2,0,Math.PI*.62),n);h.position.set(0,1.68,.08),h.rotation.x=.35;const u=new zc(16773576,0,22,.38,.42,1.15);u.position.set(.12,1.72,.18),u.target=new fe,u.target.position.set(.4,.4,2.4);const d=new j(new Ii(.55,3.4,14,1,!0),new Ut({color:new Z(1.6,1.45,.85),transparent:!0,opacity:.16,blending:Me,depthWrite:!1,side:be,toneMapped:!1}));d.rotation.x=Math.PI/2,d.position.set(.12,1.55,1.7);const f=new j(new Ms(.07,.38,4,8),t);f.position.set(-.34,1.12,.04),f.rotation.z=.35;const g=f.clone();g.position.x=.34,g.rotation.z=-.35;const v=new j(new Vt(.03,.04,.42,8),e);v.position.set(.42,.92,.28),v.rotation.x=1.1;const m=new j(new Ms(.08,.42,4,8),t);m.position.set(-.12,.42,0);const p=m.clone();p.position.x=.12;const y=new j(new nt(.16,.08,.26),e);y.position.set(-.12,.08,.04);const M=y.clone();M.position.x=.12;const _=new j(new nt(.38,.28,.32),new kt({color:8257448,emissive:1731136,emissiveIntensity:.8,metalness:.3,roughness:.4}));return _.position.set(.28,.72,.32),_.visible=!1,s.add(r,o,a,c,l,h,u,u.target,d,f,g,v,m,p,y,M,_),s.scale.setScalar(1.7),s.userData={armL:f,armR:g,legL:m,legR:p,cutter:v,crate:_,lamp:u,visor:n,cone:d},s.visible=!1,s}class bg{constructor(t){this.scene=t,this.astro=Eg(),t.add(this.astro),this.active=!1,this.t=0,this.duration=3.5,this.target=null,this.kind="wreck",this.shipPos=new A,this.goal=new A,this.camFrom=new A,this.lookFrom=new A,this.done=!1,this.sparks=!1}start(t,e,i){this.active=!0,this.done=!1,this.t=0,this.kind=i,this.target=e,this.shipPos.copy(t.group.position),this.goal.set(e.x,e.groundY||0,e.z),this.astro.visible=!0;const n=e.groundY||t.group.position.y-2.4;this.astro.position.set(t.group.position.x+3.2,n+.08,t.group.position.z+2.4),this.astro.userData.crate.visible=!1,this.astro.userData.lamp.intensity=22,this.sparks=!1,this.camReady=!1}stop(){this.active=!1,this.astro.visible=!1,this.astro.userData.lamp.intensity=0,this.done=!1}update(t,e,i,n){if(!this.active)return!1;this.t+=t;const r=Rt(this.t/this.duration,0,1),o=i.heightAt(this.astro.position.x,this.astro.position.z),a=this.shipPos,c=this.goal,l=Math.abs(Math.sin(this.t*7.4))*.55;let h,u;if(r<.18)h=a.x+1.6,u=a.z+.8,this.astro.position.set(h,o+.05+l*.3,u);else if(r<.48){const T=(r-.18)/.3;h=Gi.lerp(a.x+1.6,c.x,T),u=Gi.lerp(a.z+.8,c.z,T);const P=i.heightAt(h,u);this.astro.position.set(h,P+.05+l,u),n&&l>.42&&n.dust(h,P,u,0,0,.7)}else if(r<.7){h=c.x,u=c.z;const T=i.heightAt(h,u);this.astro.position.set(h,T+.08,u),this.sparks=!0,n&&(n.burst(new A(c.x,(this.target.groundY||T)+1.1,c.z),8,11,.2,6,new Z(2.4,1.55,.28),.5),n.burst(new A(c.x+.2,(this.target.groundY||T)+.9,c.z),4,6,.16,4,new Z(2.6,2.2,1.2),.2)),this.astro.userData.cutter.rotation.z=Math.sin(this.t*28)*.4}else if(r<.92){const T=(r-.7)/.22;h=Gi.lerp(c.x,a.x+1.2,T),u=Gi.lerp(c.z,a.z+.6,T);const P=i.heightAt(h,u);this.astro.position.set(h,P+.05+l,u),this.astro.userData.crate.visible=!0,this.sparks=!1}else this.astro.position.set(a.x+1.2,i.heightAt(a.x,a.z)+.05,a.z+.6),this.astro.userData.crate.visible=!1;const d=(r<.7?c.x:a.x)-this.astro.position.x,f=(r<.7?c.z:a.z)-this.astro.position.z;this.astro.rotation.y=Math.atan2(d,f),this.astro.userData.legL.rotation.x=Math.sin(this.t*9)*.55,this.astro.userData.legR.rotation.x=-Math.sin(this.t*9)*.55,this.astro.userData.lamp.target.position.set(this.astro.position.x+Math.sin(this.astro.rotation.y)*4,this.astro.position.y+.4,this.astro.position.z+Math.cos(this.astro.rotation.y)*4),this.astro.userData.lamp.target.updateMatrixWorld();const g=new A(Gi.lerp(a.x,this.astro.position.x,.7),this.astro.position.y+1.45,Gi.lerp(a.z,this.astro.position.z,.7)),v=this.goal.x-a.x,m=this.goal.z-a.z,p=Math.hypot(v,m)||1,y=-m/p,M=v/p,_=Math.sin(r*Math.PI)*2.2,C=new A(a.x+y*14.5+v/p*_,0,a.z+M*14.5+m/p*_),b=i.heightAt(C.x,C.z);return C.y=Math.max(b+2.6,this.astro.position.y+2.8,a.y+2.2),e.position.copy(C),e.up.set(0,1,0),e.lookAt(g),this.camReady=!0,this.t>=this.duration?(this.done=!0,this.active=!1,this.astro.visible=!1,this.astro.userData.lamp.intensity=0,!0):!1}}const Ei=1100;function Tg(){const s=document.createElement("canvas");s.width=s.height=128;const t=s.getContext("2d"),e=t.createRadialGradient(64,64,0,64,64,64);e.addColorStop(0,"rgba(255,255,255,1)"),e.addColorStop(.25,"rgba(255,220,180,0.7)"),e.addColorStop(.6,"rgba(255,120,40,0.2)"),e.addColorStop(1,"rgba(0,0,0,0)"),t.fillStyle=e,t.fillRect(0,0,128,128);const i=new is(s);return i.colorSpace=xe,i}class Ag{constructor(t){this.scene=t,this.parts=Array.from({length:Ei},()=>({alive:!1,x:0,y:0,z:0,vx:0,vy:0,vz:0,life:0,max:1,size:1,r:1,g:1,b:1})),this.cursor=0;const e=new Float32Array(Ei*3),i=new Float32Array(Ei*3),n=new Float32Array(Ei),r=new Float32Array(Ei);this.positions=e,this.colors=i,this.sizes=n,this.alphas=r;const o=new Ce;o.setAttribute("position",new ye(e,3)),o.setAttribute("color",new ye(i,3)),o.setAttribute("aSize",new ye(n,1)),o.setAttribute("aAlpha",new ye(r,1));const a=new me({transparent:!0,depthWrite:!1,blending:Me,vertexColors:!0,vertexShader:`
        attribute float aSize;
        attribute float aAlpha;
        varying float vAlpha;
        varying vec3 vColor;
        void main() {
          vColor = color;
          vAlpha = aAlpha;
          vec4 mv = modelViewMatrix * vec4(position, 1.0);
          gl_PointSize = aSize * clamp(280.0 / -mv.z, 0.0, 16.0);
          gl_Position = projectionMatrix * mv;
        }
      `,fragmentShader:`
        varying float vAlpha;
        varying vec3 vColor;
        void main() {
          vec2 p = gl_PointCoord - 0.5;
          float d = length(p);
          if (d > 0.5) discard;
          float core = smoothstep(0.5, 0.0, d);
          float a = core * core * vAlpha;
          gl_FragColor = vec4(vColor * (0.75 + core * 0.7), a);
        }
      `});this.points=new Ic(o,a),this.points.frustumCulled=!1,this.points.renderOrder=3,t.add(this.points),this.budget=Ei,this.dustCap=16,this.tex=Tg(),this.flashes=[];for(let c=0;c<12;c++){const l=new Mr({map:this.tex,blending:Me,transparent:!0,depthWrite:!1,color:new Z(1,1,1)}),h=new ga(l);h.visible=!1,h.renderOrder=4,t.add(h),this.flashes.push({sprite:h,material:l,life:0,max:1,scale:8})}this.lights=[];for(let c=0;c<6;c++){const l=new Jn(16756864,0,38,2);l.visible=!1,t.add(l),this.lights.push({light:l,life:0})}}setBudget(t,e){this.budget=Math.max(120,Math.min(Ei,t||Ei)),this.dustCap=e||16}spawn(t,e,i,n,r,o,a,c,l,h,u){const d=this.parts[this.cursor];this.cursor=(this.cursor+1)%this.budget,d.alive=!0,d.x=t,d.y=e,d.z=i,d.vx=n,d.vy=r,d.vz=o,d.life=a,d.max=a,d.size=c,d.r=l,d.g=h,d.b=u}burst(t,e,i,n,r,o,a=.2){for(let c=0;c<e;c++){const l=Math.random()*Math.PI*2,h=Math.random()*Math.PI,u=i*(.35+Math.random()*.75);this.spawn(t.x,t.y,t.z,Math.sin(h)*Math.cos(l)*u,Math.abs(Math.cos(h))*u*.65+a,Math.sin(h)*Math.sin(l)*u,n*(.6+Math.random()*.6),r*(.6+Math.random()*.8),o.r,o.g,o.b)}}dust(t,e,i,n,r,o){const a=Math.min(this.dustCap,4+o*8|0);for(let c=0;c<a;c++)this.spawn(t+(Math.random()-.5)*5.4,e+Math.random()*.45,i+(Math.random()-.5)*5.4,n*.16+(Math.random()-.5)*6.4,.7+Math.random()*2.6,r*.16+(Math.random()-.5)*6.4,.85+Math.random()*.9,7+Math.random()*10,.8,.74,.62)}engineTrail(t,e,i,n,r,o){const a=Math.min(6,2+o*3|0);for(let c=0;c<a;c++)this.spawn(t+(Math.random()-.5)*.6,e+(Math.random()-.5)*.3,i+(Math.random()-.5)*.6,n*.1+(Math.random()-.5)*1.4,(Math.random()-.2)*.8,r*.1+(Math.random()-.5)*1.4,.22+Math.random()*.18,5+Math.random()*6,.45,1.6,2.2)}muzzle(t,e,i=new Z(1.6,2.1,2.6)){this.burst(t,12,12,.14,8,i,.2);for(const n of this.flashes)if(!(n.life>0)){n.life=.08,n.max=.08,n.scale=3.4,n.sprite.visible=!0,n.sprite.position.copy(t),n.material.color.copy(i),n.material.opacity=1;break}}trail(t,e,i,n){this.spawn(t,e,i,0,0,0,.18,4.5,n.r,n.g,n.b)}shockwave(t,e=1){this.burst(t,36,22*e,.55,12*e,new Z(.6,1.7,2.6),1.2),this.explode(t,.85*e,new Z(.7,1.8,2.8))}genesisPulse(t){this.burst(t,48,18,.9,14,new Z(.55,2.2,.85),2.4),this.burst(t,28,12,1.1,16,new Z(2.1,1.7,.35),1.6),this.explode(t,1.35,new Z(1.4,2.1,.55)),this.shockwave(t,1.6)}debris(t,e=1){this.burst(t,22,16*e,.7,9*e,new Z(1.8,.7,.25),2.2),this.burst(t,14,11*e,.85,7*e,new Z(.7,.72,.78),1.1),this.burst(t,8,7*e,.5,5*e,new Z(2.2,1.8,.6),.6)}explode(t,e=1,i=new Z(2.4,1.15,.45)){this.burst(t,38,22*e,.75,16*e,i,5),this.burst(t,16,10*e,.95,12*e,new Z(.9,.95,1),2),this.burst(t,10,6*e,1.1,18*e,new Z(1.4,.7,.25),1);for(const n of this.flashes)if(!(n.life>0)){n.life=.45,n.max=.45,n.scale=7*e,n.sprite.visible=!0,n.sprite.position.copy(t),n.material.color.copy(i),n.material.opacity=1;break}for(const n of this.lights)if(!(n.life>0)){n.life=.28,n.light.visible=!0,n.light.color.copy(i),n.light.intensity=80*e,n.light.position.copy(t);break}}update(t){const e=this.positions,i=this.colors,n=this.sizes,r=this.alphas;for(let o=0;o<Ei;o++){const a=this.parts[o];if(!a.alive){r[o]=0,n[o]=0;continue}if(a.life-=t,a.life<=0){a.alive=!1,r[o]=0,n[o]=0;continue}a.vy-=.72*t,a.x+=a.vx*t,a.y+=a.vy*t,a.z+=a.vz*t,a.vx*=.985,a.vz*=.985;const c=a.life/a.max;e[o*3]=a.x,e[o*3+1]=a.y,e[o*3+2]=a.z,i[o*3]=a.r,i[o*3+1]=a.g,i[o*3+2]=a.b,n[o]=a.size*(.5+c),r[o]=Math.min(1,c*1.4)*.85}this.points.geometry.attributes.position.needsUpdate=!0,this.points.geometry.attributes.color.needsUpdate=!0,this.points.geometry.attributes.aSize.needsUpdate=!0,this.points.geometry.attributes.aAlpha.needsUpdate=!0;for(const o of this.flashes){if(o.life<=0)continue;o.life-=t;const a=Math.max(0,o.life/o.max),c=1-a;o.sprite.scale.setScalar(o.scale*(.4+c*2.2)),o.material.opacity=a*a,o.life<=0&&(o.sprite.visible=!1)}for(const o of this.lights)o.life<=0||(o.life-=t,o.light.intensity=Math.max(0,o.life/.28)*70,o.life<=0&&(o.light.visible=!1))}}const Rg=["CHASE","NOSE","TACTICAL"];class Cg{constructor(t){this.game=t,this.lines=[],this.toastT=0,this.radar=document.getElementById("radar").getContext("2d"),this.compass=document.getElementById("compass").getContext("2d"),this.mapCtx=document.getElementById("map-canvas").getContext("2d"),this.mapImageReady=!1,document.getElementById("terminal").addEventListener("click",e=>{const i=e.target.closest("[data-act]");i&&t.terminalAction(i.dataset.act,i.dataset.key||null)}),document.getElementById("map-list").addEventListener("click",e=>{const i=e.target.closest("[data-colony]");i&&(t.setWaypoint(i.dataset.colony),this.renderMapList())}),document.getElementById("weapon-bar").addEventListener("click",e=>{const i=e.target.closest("[data-weapon]");i&&t.selectWeapon(Number(i.dataset.weapon))}),document.getElementById("map-canvas").addEventListener("click",e=>{const n=e.currentTarget.getBoundingClientRect(),r=(e.clientX-n.left)/n.width,o=(e.clientY-n.top)/n.height,a=Qn*.86;t.pickMap(r*a-a/2,o*a-a/2),this.renderMapList()})}radio(t){this.lines.unshift(t),this.lines.length=Math.min(5,this.lines.length),document.getElementById("radio").innerHTML=this.lines.map(e=>`<div>${e}</div>`).join("")}toast(t){const e=document.getElementById("toast");e.textContent=t,e.classList.add("show"),clearTimeout(this.toastT),this.toastT=setTimeout(()=>e.classList.remove("show"),2200)}setPlaying(t){document.body.classList.toggle("playing",t),document.getElementById("hud").hidden=!t,document.getElementById("weapon-bar").hidden=!t,document.getElementById("menu").hidden=t,t||document.body.classList.remove("ui-open")}syncChrome(t){document.getElementById("map-screen").hidden=!t.mapOpen,document.getElementById("terminal").hidden=!t.terminalOpen,document.getElementById("help").hidden=!t.helpOpen,document.getElementById("pause-screen").hidden=!t.paused;const e=document.getElementById("pause-score");e&&(e.textContent=`SCORE ${String(t.score).padStart(6,"0")}  ·  HIGH ${String(t.highScore).padStart(6,"0")}`);const i=document.getElementById("howto");i&&(i.hidden=!t.howtoOpen),document.getElementById("fatal").hidden=t.mode!=="dead";const n=t.mapOpen||t.terminalOpen||t.helpOpen||t.howtoOpen||t.paused;document.body.classList.toggle("ui-open",n||t.victoryOpen);const r=document.getElementById("victory");r&&(r.hidden=!t.victoryOpen);const o=document.getElementById("weapon-bar");o&&t.mode==="fly"&&(o.hidden=n),document.getElementById("nose-readout").hidden=t.cameraMode!==1||t.mode!=="fly";const a=t.audio.toastText?t.audio.toastText():t.audio.muted?"AUDIO OFF":"AUDIO ON";document.querySelectorAll("[data-mute]").forEach(l=>{l.textContent=l.id==="btn-mute"?t.audio.label():a});const c=document.getElementById("btn-tilt");c&&c.classList.toggle("on",!!t.input.tiltOn)}update(t){const e=t.ship;document.getElementById("score-val").textContent=String(t.score).padStart(6,"0"),document.getElementById("credits-val").textContent=String(t.credits),document.getElementById("shield-bar").style.width=`${e.shield/e.shieldMax*100}%`,document.getElementById("hull-bar").style.width=`${e.hull/e.hullMax*100}%`;const i=cn[t.weapon-1]||cn[0];document.getElementById("wpn-label").textContent=`${i.id} ${i.name}`;const n=i.key==="missile"?1-Rt(t.missileCd/Math.max(.01,i.interval),0,1):i.key==="emp"?1-Rt(t.empCd/Math.max(.01,i.interval),0,1):Rt(t.heat,0,1);document.getElementById("heat-bar").style.width=`${(i.key==="pulse"||i.key==="plasma"?Rt(t.heat,0,1):n)*100}%`,document.getElementById("missile-val").textContent=`${t.missiles}/${t.missileMax()}`,document.querySelectorAll("#weapon-bar [data-weapon]").forEach(P=>{P.classList.toggle("active",Number(P.dataset.weapon)===t.weapon)});const r=document.getElementById("btn-combat");r&&(r.classList.toggle("on",t.combatMode),r.classList.toggle("cue",t.combatCue&&!t.combatMode)),document.getElementById("combat-banner").hidden=!t.combatMode||t.mode!=="fly",document.getElementById("cargo-val").textContent=`${t.cargoUsed()}/${t.cargoCap()}`,document.getElementById("cam-val").textContent=t.combatMode?"COMBAT":Rg[t.cameraMode];const o=Math.max(0,t.lastAgl||0);document.getElementById("alt-val").textContent=String(Math.round(o*4));const a=Math.hypot(e.velocity.x,e.velocity.z)*4;document.getElementById("spd-val").textContent=String(Math.round(a));const c=e.velocity.y*4;document.getElementById("vsi-val").textContent=`${c>=0?"+":""}${Math.round(c)}`;let l=sa(e.yaw);document.getElementById("hdg-val").textContent=String(l).padStart(3,"0"),document.getElementById("hover-ind").textContent=e.hoverLock?"HOVER":"FREE",document.getElementById("hover-ind").classList.toggle("off",!e.hoverLock),document.getElementById("nose-readout").textContent=`PITCH ${Math.round(Gi.radToDeg(e.pitch))}  ROLL ${Math.round(Gi.radToDeg(e.roll))}`,document.getElementById("prompt").textContent=t.prompt||"",document.getElementById("warning").textContent=t.warning||"",document.getElementById("dmg").classList.toggle("on",e.hull<e.hullMax*.35||e.shieldFlash>.4),document.getElementById("crosshair").classList.toggle("hit",t.hitFlash>0);const h=document.getElementById("hit-marker");h&&(h.hidden=!(t.hitFlash>0));const u=t.waypointColony();document.getElementById("mission-line").textContent=u?`NAV ${u.name}`:"NO WAYPOINT";const d=t.sites.colonies.filter(P=>P.stabilized).length,f=document.getElementById("stabilize-line");f&&(f.textContent=`${d} / 8 COLONIES STABILIZED`),this.drawColonyHealth(t);const g=t.lock,v=document.getElementById("lock"),m=document.getElementById("lead-reticle"),p=document.getElementById("offscreen-arrow"),y=v.parentElement;if(g&&g.alive&&t.mode==="fly"){const P=Math.hypot(g.x-e.group.position.x,g.y-e.group.position.y,g.z-e.group.position.z),w=ho(g,t.camera,y);if(w?(v.hidden=!1,v.style.left=`${w.x}px`,v.style.top=`${w.y}px`,document.getElementById("lock-meta").textContent=`${g.id}  ${Math.round(P*4)}m`,document.getElementById("lock-hp").firstElementChild.style.width=`${Rt(g.hp/g.maxHp,0,1)*100}%`,document.getElementById("target-read").textContent=`${g.id}  ${Math.round(g.hp)} HP  ${Math.round(P*4)}m`):(v.hidden=!0,document.getElementById("target-read").textContent=`${g.id}  OFF SCREEN`),t.combatMode){const x={x:g.x+(g.vx||0)*.35,y:g.y,z:g.z+(g.vz||0)*.35},L=ho(x,t.camera,y);L?(m.hidden=!1,m.style.left=`${L.x}px`,m.style.top=`${L.y}px`):m.hidden=!0}else m.hidden=!0}else v.hidden=!0,m.hidden=!0,document.getElementById("target-read").textContent="NO LOCK";const M=t.combat&&t.mode==="fly"?t.combat.nearestHostile(e,520):null;if(M&&(t.combatMode||t.combatCue))if(ho(M,t.camera,y))p.hidden=!0;else{const w=Lg(M,t.camera,y);p.hidden=!1,p.style.left=`${w.x}px`,p.style.top=`${w.y}px`,p.style.transform=`translate(-50%, -50%) rotate(${w.rot}deg)`}else p.hidden=!0;this.drawRadar(t),this.drawCompass(t),t.mapOpen&&this.drawMap(t),t.terminalOpen&&this.liveTerminal(t);const _=document.getElementById("hint");_.hidden=t.missionTime>14||t.helpOpen||t.howtoOpen;const C=document.getElementById("touch-land");if(C){const w=!!(t.sites.padUnder(e.group.position.x,e.group.position.z)||t.sites.colonies.find(x=>Math.hypot(x.padX-e.group.position.x,x.padZ-e.group.position.z)<42))&&t.mode==="fly"&&!t.terminalOpen&&(t.lastAgl<48||e.landed);C.hidden=!w}const b=document.getElementById("touch-eva");if(b){const P=t.evaTarget&&t.evaTarget();b.hidden=!(P&&t.mode==="fly"&&!t.terminalOpen&&t.ship.landed&&!t.evaActive)}const T=document.getElementById("touch-tractor");if(T){const P=16+t.upgrades.tractor*7,w=t.sites.nearestWreck(e.group.position.x,e.group.position.z,P+10),x=w?Math.hypot(w.x-e.group.position.x,w.z-e.group.position.z):1/0,L=!!w&&x<=P&&t.mode==="fly"&&!t.terminalOpen,O=L&&(t.input.touchHeld.has("tractor")||t.input.tractorLatch||t.input.keys.has("KeyT")||e.landed);T.classList.toggle("ready",L&&!O),T.classList.toggle("on",O),T.classList.toggle("held",O||t.input.touchHeld.has("tractor"))}}drawRadar(t){const e=this.radar,i=180,n=180,r=90,o=90,a=78;e.clearRect(0,0,i,n),e.save(),e.beginPath(),e.arc(r,o,84,0,Math.PI*2),e.clip();const c=e.createRadialGradient(r-18,o-22,8,r,o,86);c.addColorStop(0,"rgba(70, 140, 160, 0.55)"),c.addColorStop(.45,"rgba(10, 32, 42, 0.94)"),c.addColorStop(1,"rgba(2, 8, 12, 0.98)"),e.fillStyle=c,e.fillRect(0,0,i,n),e.strokeStyle="rgba(140, 220, 240, 0.28)",e.lineWidth=1;for(let p=1;p<=3;p++)e.beginPath(),e.ellipse(r,o,22*p,18*p,0,0,Math.PI*2),e.stroke();e.beginPath(),e.ellipse(r,o,70,28,0,0,Math.PI*2),e.stroke();const l=performance.now()/900%(Math.PI*2);e.strokeStyle="rgba(160, 245, 255, 0.55)",e.beginPath(),e.moveTo(r,o),e.lineTo(r+Math.sin(l)*80,o-Math.cos(l)*80),e.stroke();const h=980,u=t.ship,d=u.yaw,f=Math.sin(d),g=Math.cos(d),v=(p,y,M)=>{const _=p-u.group.position.x,C=y-u.group.position.z,b=_*g+C*f,T=_*f-C*g;let P=r+b/h*a,w=o-T/h*a;const x=Math.hypot(P-r,w-o);let L=!1;if(M&&x>a-4){const O=(a-4)/x;P=r+(P-r)*O,w=o+(w-o)*O,L=!0}return{px:P,py:w,dist:x,clamped:L}},m=.55+.45*Math.sin(performance.now()/180);for(const p of t.sites.colonies){const y=v(p.padX,p.padZ,!0),M=Math.min(p.o2,p.power,p.supplies);e.save(),e.translate(y.px,y.py),p.stabilized?(e.strokeStyle="#d4ff7a",e.fillStyle="#7dffb0",e.lineWidth=2,e.beginPath(),e.arc(0,0,5.2,0,Math.PI*2),e.stroke(),e.beginPath(),e.arc(0,0,2.6,0,Math.PI*2),e.fill()):p.failed||M<=0?(e.strokeStyle="#c45a52",e.lineWidth=2,e.beginPath(),e.moveTo(-4,-4),e.lineTo(4,4),e.moveTo(4,-4),e.lineTo(-4,4),e.stroke()):M<50?(e.fillStyle=M<25?`rgba(255, 80, 60, ${m})`:`rgba(255, 176, 58, ${m})`,e.beginPath(),e.arc(0,0,4.2,0,Math.PI*2),e.fill()):(e.fillStyle="#7dffa8",e.beginPath(),e.arc(0,0,3.4,0,Math.PI*2),e.fill()),e.restore()}for(const p of t.sites.wrecks){if(p.salvaged||p.active===!1)continue;const y=v(p.x,p.z,!1);y.dist>a||(e.fillStyle=p.loot&&p.loot.genesis?"#ffe08a":"#9fffff",e.beginPath(),e.arc(y.px,y.py,p.darkSide?3.1:2.3,0,Math.PI*2),e.fill())}for(const p of t.combat.enemies){if(!p.alive)continue;const y=v(p.x,p.z,!1);y.dist>a||(e.fillStyle="#ff4b4b",e.beginPath(),e.moveTo(y.px,y.py-4),e.lineTo(y.px+3.4,y.py+3),e.lineTo(y.px-3.4,y.py+3),e.closePath(),e.fill())}e.fillStyle="rgba(180, 245, 255, 0.22)",e.beginPath(),e.moveTo(r,o-16),e.lineTo(r-11,o+10),e.lineTo(r+11,o+10),e.closePath(),e.fill(),e.fillStyle="#e8fbff",e.beginPath(),e.moveTo(r,o-9),e.lineTo(r-5,o+8),e.lineTo(r+5,o+8),e.closePath(),e.fill(),e.restore(),e.strokeStyle="rgba(170, 235, 255, 0.85)",e.lineWidth=2,e.beginPath(),e.arc(r,o,84,0,Math.PI*2),e.stroke()}drawColonyHealth(t){const e=document.getElementById("colony-health");if(!e)return;const i=t.focusColony;if(!i||t.mode!=="fly"||t.terminalOpen||t.mapOpen){e.hidden=!0;return}const n=Math.min(i.o2,i.power,i.supplies),r=i.stabilized?"STABILIZED":i.failed?"FAILED":n<30?"DISTRESS":"LIVE";e.hidden=!1,e.innerHTML=`<b>${i.name}</b><span>${r} · ${Math.round(n)}%</span>
      <span class="mini-bars">
        <span><i style="width:${i.o2}%;background:#7ee7ff"></i></span>
        <span><i style="width:${i.power}%;background:#ffb03a"></i></span>
        <span><i style="width:${i.supplies}%;background:#7dffa8"></i></span>
      </span>`}drawCompass(t){const e=this.compass,i=520;e.clearRect(0,0,i,42);const r=sa(t.ship.yaw);e.strokeStyle="rgba(150, 220, 235, 0.45)",e.fillStyle="#d7f6ff",e.font="11px Share Tech Mono, monospace",e.textAlign="center";const o=["N","NE","E","SE","S","SW","W","NW"];for(let c=-180;c<=540;c+=15){let l=c-r;l=(l+540)%360-180;const h=i/2+l*2.4;if(!(h<0||h>i)&&(e.beginPath(),e.moveTo(h,c%45===0?8:16),e.lineTo(h,24),e.stroke(),c%45===0)){const u=o[(Math.round(c/45)%8+8)%8];e.fillText(u,h,38)}}const a=t.waypointColony();if(a){let l=Pg(t.ship,a.padX,a.padZ)-r;l=(l+540)%360-180;const h=i/2+l*2.4;e.fillStyle="#ffb03a",e.beginPath(),e.moveTo(h,4),e.lineTo(h-5,12),e.lineTo(h+5,12),e.fill()}e.fillStyle="#ffb03a",e.fillRect(i/2-1,0,2,16)}drawMap(t){const e=document.getElementById("map-canvas"),i=this.mapCtx,n=e.width,r=e.height;t.terrain.mapCanvas&&i.drawImage(t.terrain.mapCanvas,0,0,n,r);const o=Qn*.86,a=(u,d)=>[(u/o+.5)*n,(d/o+.5)*r];for(const u of t.sites.colonies){const[d,f]=a(u.x,u.z),g=Math.min(u.o2,u.power,u.supplies);i.fillStyle=u.stabilized?"#b6ff7a":u.failed?"#8a4038":g<25?"#ff5d45":g<50?"#ffb03a":"#8dffe0",i.beginPath(),i.arc(d,f,t.waypointId===u.id?7:4.5,0,Math.PI*2),i.fill(),i.font="12px Share Tech Mono, monospace",i.fillText(u.stabilized?`${u.name} STABILIZED`:u.name,d+8,f-6)}for(const u of t.sites.wrecks){if(u.salvaged||u.active===!1)continue;const[d,f]=a(u.x,u.z);u.loot&&u.loot.genesis?(i.fillStyle="#ffe08a",i.beginPath(),i.moveTo(d,f-5),i.lineTo(d+4,f),i.lineTo(d,f+5),i.lineTo(d-4,f),i.closePath(),i.fill()):(i.fillStyle=u.darkSide?"#ff8a4a":"#b8ffff",i.fillRect(d-2,f-2,4,4))}const c=document.getElementById("map-stabilize");if(c){const u=t.sites.colonies.filter(d=>d.stabilized).length;c.textContent=`${u} / 8 COLONIES STABILIZED`}const[l,h]=a(t.ship.group.position.x,t.ship.group.position.z);i.save(),i.translate(l,h),i.rotate(t.ship.yaw),i.fillStyle="#ffffff",i.beginPath(),i.moveTo(0,-8),i.lineTo(5,7),i.lineTo(-5,7),i.fill(),i.restore()}renderMapList(){const t=this.game,e=document.getElementById("map-list");e.innerHTML=t.sites.colonies.map(i=>{const n=Math.min(i.o2,i.power,i.supplies),r=i.stabilized?"ok":n<25?"bad":n<50?"warn":"ok",o=i.stabilized?"STABILIZED":`${Math.round(n)}%`;return`<button type="button" class="colony-row ${t.waypointId===i.id?"active":""}" data-colony="${i.id}">
        <span><b>${i.name}</b><br><small>${i.role}</small></span>
        <span class="vital ${r}">${o}</span>
        <span class="mini-bars">
          <span><i style="width:${i.o2}%;background:#7ee7ff"></i></span>
          <span><i style="width:${i.power}%;background:#ffb03a"></i></span>
          <span><i style="width:${i.supplies}%;background:#7dffa8"></i></span>
        </span>
      </button>`}).join("")}renderTerminal(t){const e=t.docked,i=document.getElementById("terminal-body");if(!e){i.innerHTML="";return}const n=Math.min(e.o2,e.power,e.supplies),r=jc.map(d=>{const f=t.sellPrice(e,d.key),g=t.buyPrice(e,d.key);return`<div class="trade-row">
        <b>${d.name}<small class="trade-note">${d.unit}</small></b>
        <span>HOLD ${t.cargo[d.key]||0} · STOCK ${e.stock[d.key]||0}<small class="trade-note">${d.blurb}</small></span>
        <button type="button" data-act="buy" data-key="${d.key}">BUY ${g}</button>
        <button type="button" data-act="sell" data-key="${d.key}">SELL ${f}</button>
        <button type="button" class="good" data-act="relief" data-key="${d.key}">RELIEF</button>
      </div>`}).join(""),o=gg.map(d=>{const f=t.upgrades[d.key],g=f>=5,v=g?"MAX":`${Qc[f]} CR`;return`<div class="up-row">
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
          ${co("O2","o2",e.o2)}
          ${co("POWER","power",e.power)}
          ${co("SUPPLIES","supplies",e.supplies)}
          <p class="fine">Relief converts your cargo into dome reserves and rescue score. Selling pays credits and does not restock the dome.</p>
        </section>
        <section>
          <h3>COMMODITY BOARD</h3>
          ${r}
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
      </div>`}liveTerminal(t){const e=t.docked;e&&(document.querySelectorAll("#terminal [data-live]").forEach(i=>{i.style.width=`${e[i.dataset.live]}%`}),document.querySelectorAll("#terminal [data-live-n]").forEach(i=>{i.textContent=String(Math.round(e[i.dataset.liveN]))}))}}function co(s,t,e){return`<div class="stat-line"><label>${s}</label><div class="bar"><i data-live="${t}" style="width:${e}%;background:${t==="power"?"#ffb03a":t==="supplies"?"#7dffa8":"#7ee7ff"}"></i></div><em data-live-n="${t}">${Math.round(e)}</em></div>`}function sa(s){return(Math.round(s*180/Math.PI)%360+360)%360}function Pg(s,t,e){const i=t-s.group.position.x,n=e-s.group.position.z,r=Math.atan2(i,-n);return sa(r)}const Xi=new A;function ho(s,t,e){if(Xi.set(s.x,s.y,s.z).project(t),Xi.z>1)return null;const i=e.clientWidth,n=e.clientHeight,r=(Xi.x*.5+.5)*i,o=(-Xi.y*.5+.5)*n;return r<0||o<0||r>i||o>n?null:{x:r,y:o}}function Lg(s,t,e){Xi.set(s.x,s.y,s.z).project(t);const i=e.clientWidth,n=e.clientHeight;let r=(Xi.x*.5+.5)*i,o=(-Xi.y*.5+.5)*n;Xi.z>1&&(r=i-r,o=n-o);const a=i/2,c=n/2,l=r-a,h=o-c,u=Math.atan2(h,l),d=36,f=(i/2-d)/Math.max(.001,Math.abs(Math.cos(u))),g=(n/2-d)/Math.max(.001,Math.abs(Math.sin(u))),v=Math.min(f,g);return{x:a+Math.cos(u)*v,y:c+Math.sin(u)*v,rot:u*180/Math.PI+90}}function Ig(){const s=typeof matchMedia=="function"&&matchMedia("(pointer: coarse)").matches,t=typeof matchMedia=="function"&&matchMedia("(pointer: fine)").matches,e=navigator.maxTouchPoints||0,i=window.innerWidth||0,n=window.innerHeight||0;if(i>=1100&&!s)return!1;const r=Math.min(i,n)<=820||i<=900;return!!(s||r&&(e>0||!t)||i<=900)}class Dg{constructor(t){this.canvas=t,this.keys=new Set,this.pressed=new Set,this.mouseDX=0,this.mouseDY=0,this.fireHeld=!1,this.missileQueued=!1,this.stickL={x:0,y:0},this.stickR={x:0,y:0},this.touchHeld=new Set,this.touchPressed=new Set,this.tractorLatch=!1,this._tractorDownAt=0,this.tiltOn=!1,this.tiltYaw=0,this.tiltPitch=0,this._tiltNeutral=null,this._tiltSample=null,this._tiltFiltX=0,this._tiltFiltY=0,this._orientHandler=e=>this._onOrient(e),this.canLock=()=>!1,this.onTouchUsed=null,this._bindKeys(),this._bindMouse(),this._bindGuards(),this._bindTouch()}consume(){this.mouseDX=0,this.mouseDY=0,this.missileQueued=!1,this.pressed.clear(),this.touchPressed.clear()}_scrollUi(t){return!!(t&&t.closest&&t.closest("#terminal, #map-screen, #help, #menu, #howto, #pause-screen, .modal"))}_controlTarget(t){return!!(t&&t.closest&&t.closest("button, a, input, .hud-btn, .hud-bar, .hud-actions, .modal, .panel, #weapon-bar, #map-screen, #terminal, #help, #menu, #pause-screen, .touch-actions"))}_uiTarget(t){return!!(t&&t.closest&&t.closest("button, a, input, .hud-btn, .hud-bar, .hud-actions, .modal, .panel, .stick, .stick-zone, .look-zone, .touch-actions, #touch, #weapon-bar, #terminal, #map-screen, #menu, #help, #pause-screen"))}_bindKeys(){window.addEventListener("keydown",t=>{t.repeat||(["Space","ArrowUp","ArrowDown","ArrowLeft","ArrowRight"].includes(t.code)&&t.preventDefault(),this.keys.add(t.code),this.pressed.add(t.code))}),window.addEventListener("keyup",t=>{this.keys.delete(t.code)}),window.addEventListener("blur",()=>{this.keys.clear(),this.fireHeld=!1,this.tractorLatch=!1,this.touchHeld.clear(),this.stickL.x=0,this.stickL.y=0,this.stickR.x=0,this.stickR.y=0})}_bindGuards(){const t=i=>{this._scrollUi(i.target)||i.preventDefault()};window.addEventListener("contextmenu",t),window.addEventListener("selectstart",t),window.addEventListener("dragstart",t);const e=i=>{if(this._scrollUi(i.target)||this._controlTarget(i.target))return;const n=i.target;n&&(n===this.canvas||n.closest?.("#c, #touch, .stick, .stick-zone, .look-zone"))&&i.cancelable&&i.preventDefault()};window.addEventListener("touchstart",e,{passive:!1}),window.addEventListener("touchmove",e,{passive:!1}),window.addEventListener("gesturestart",i=>{this._controlTarget(i.target)||this._scrollUi(i.target)||i.preventDefault()})}_bindMouse(){window.addEventListener("mousedown",t=>{this._uiTarget(t.target)||(t.button===0&&(this.fireHeld=!0,this.canLock()&&document.pointerLockElement!==this.canvas&&(this.canvas.requestPointerLock(),this.fireHeld=!1)),t.button===2&&(this.missileQueued=!0))}),window.addEventListener("mouseup",t=>{t.button===0&&(this.fireHeld=!1)}),window.addEventListener("mousemove",t=>{document.pointerLockElement===this.canvas&&(this.mouseDX+=t.movementX||0,this.mouseDY+=t.movementY||0)})}_markTouchUsed(){typeof this.onTouchUsed=="function"&&this.onTouchUsed()}_bindTouch(){const t=document.getElementById("stick-zone"),e=document.getElementById("stick-left");t&&e&&this._moveStick(t,e);const i=document.getElementById("look-zone");i&&this._lookPad(i),document.querySelectorAll("[data-touch]").forEach(n=>{const r=n.dataset.touch,o=h=>{h.preventDefault(),h.stopPropagation();try{n.setPointerCapture(h.pointerId)}catch{}n.classList.add("held"),this.touchHeld.add(r),this.touchPressed.add(r),r==="tractor"&&(this._tractorDownAt=performance.now()),this._markTouchUsed()},a=(h,u)=>{if(h.preventDefault(),n.classList.remove("held"),this.touchHeld.delete(r),r==="tractor"){const d=performance.now()-(this._tractorDownAt||0);u&&d<280?this.tractorLatch=!this.tractorLatch:(!u||d>=280)&&(this.tractorLatch=!1)}},c=h=>a(h,!0),l=h=>a(h,!1);n.addEventListener("pointerdown",o),n.addEventListener("pointerup",c),n.addEventListener("pointercancel",l),n.addEventListener("lostpointercapture",()=>{n.classList.remove("held"),this.touchHeld.delete(r)})})}_moveStick(t,e){const i=e.querySelector(".knob");t.setAttribute("draggable","false"),e.setAttribute("draggable","false"),i&&i.setAttribute("draggable","false");let n=!1,r=null,o=null,a=0,c=0;const l=()=>Math.max(42,e.getBoundingClientRect().width*.36),h=()=>{e.classList.remove("active"),e.style.left="",e.style.top="",e.style.right="",e.style.bottom="",i&&(i.style.transform="translate(0px, 0px)")},u=(b,T)=>{const P=t.getBoundingClientRect(),x=(e.getBoundingClientRect().width||156)/2,L=Math.min(Math.max(b-P.left,x+6),P.width-x-6),O=Math.min(Math.max(T-P.top,x+6),P.height-x-6);e.style.left=`${L-x}px`,e.style.top=`${O-x}px`,e.style.right="auto",e.style.bottom="auto"},d=(b,T)=>{const P=l();let w=(b-a)/P,x=(T-c)/P;const L=Math.hypot(w,x)||1;L>1&&(w/=L,x/=L),this.stickL.x=w,this.stickL.y=x,i&&(i.style.transform=`translate(${w*P*.72}px, ${x*P*.72}px)`)},f=b=>{if(!b)return null;if(o===null)return b[0]||null;for(let T=0;T<b.length;T++)if(b[T].identifier===o)return b[T];return null},g=(b,T)=>{n=!0,a=b,c=T,e.classList.add("active"),u(b,T),d(b,T),this._markTouchUsed()},v=()=>{n&&(n=!1,r=null,o=null,this.stickL.x=0,this.stickL.y=0,h())},m=b=>{if(b.preventDefault(),b.stopPropagation(),n){r===null&&(r=b.pointerId);return}r=b.pointerId;try{t.setPointerCapture(r)}catch{}g(b.clientX,b.clientY)},p=b=>{n&&(r!==null&&b.pointerId!==r||d(b.clientX,b.clientY))},y=b=>{n&&(r!==null&&b.pointerId!==r||v())},M=b=>{b.cancelable&&b.preventDefault(),b.stopPropagation();const T=b.changedTouches&&b.changedTouches[0];if(T){if(n){o===null&&(o=T.identifier);return}o=T.identifier,g(T.clientX,T.clientY)}},_=b=>{if(!n)return;b.cancelable&&b.preventDefault();const T=f(b.touches)||f(b.changedTouches);T&&d(T.clientX,T.clientY)},C=b=>{n&&o!==null&&(f(b.touches)||v())};t.addEventListener("pointerdown",m),window.addEventListener("pointermove",p),window.addEventListener("pointerup",y),window.addEventListener("pointercancel",y),t.addEventListener("touchstart",M,{passive:!1}),t.addEventListener("touchmove",_,{passive:!1}),window.addEventListener("touchmove",_,{passive:!1}),window.addEventListener("touchend",C),window.addEventListener("touchcancel",C),t.addEventListener("dragstart",b=>b.preventDefault())}_lookPad(t){let e=null,i=0,n=0;const r=c=>{if(e===null&&!(c.target.closest&&c.target.closest("button, .touch-actions"))){c.preventDefault(),e=c.pointerId,i=c.clientX,n=c.clientY;try{t.setPointerCapture(e)}catch{}t.classList.add("active"),this._markTouchUsed()}},o=c=>{if(c.pointerId!==e)return;const l=c.clientX-i,h=c.clientY-n;i=c.clientX,n=c.clientY,this.mouseDX+=l*1.15,this.mouseDY+=h*1.15,this.stickR.x=Math.max(-1,Math.min(1,l/18)),this.stickR.y=Math.max(-1,Math.min(1,h/18))},a=c=>{e!==null&&c.pointerId!==e||(e=null,this.stickR.x=0,this.stickR.y=0,t.classList.remove("active"))};t.addEventListener("pointerdown",r),t.addEventListener("pointermove",o),t.addEventListener("pointerup",a),t.addEventListener("pointercancel",a),t.addEventListener("lostpointercapture",c=>{e!==null&&c.pointerId===e&&a(c)})}_screenTilt(t,e){const n=((screen.orientation&&Number.isFinite(screen.orientation.angle)?screen.orientation.angle:Number.isFinite(window.orientation)?window.orientation:0)%360+360)%360;return n===90?{x:t,y:-e}:n===270?{x:-t,y:e}:n===180?{x:-e,y:-t}:{x:e,y:t}}_onOrient(t){if(!this.tiltOn||t.beta==null||t.gamma==null)return;const e=this._screenTilt(t.beta,t.gamma);this._tiltNeutral||(this._tiltNeutral=e),this._tiltSample=e}updateTilt(t){if(!this.tiltOn||!this._tiltNeutral||!this._tiltSample){this.tiltYaw=0,this.tiltPitch=0;return}const e=l=>(l+540)%360-180,i=4.5,n=22,r=l=>{const h=Math.abs(l);return h<=i?0:Math.sign(l)*Math.min(1,(h-i)/n)},o=r(e(this._tiltSample.x-this._tiltNeutral.x)),a=r(e(this._tiltSample.y-this._tiltNeutral.y)),c=1-Math.exp(-8*Math.min(.05,Math.max(.001,t||.016)));this._tiltFiltX+=(o-this._tiltFiltX)*c,this._tiltFiltY+=(a-this._tiltFiltY)*c,this.tiltYaw=this._tiltFiltX,this.tiltPitch=this._tiltFiltY}async setTilt(t){if(!t)return this.tiltOn=!1,this.tiltYaw=0,this.tiltPitch=0,this._tiltNeutral=null,this._tiltSample=null,this._tiltFiltX=0,this._tiltFiltY=0,window.removeEventListener("deviceorientation",this._orientHandler),{ok:!0,on:!1};const e=window.DeviceOrientationEvent;if(!e)return{ok:!1,reason:"unavailable"};if(typeof e.requestPermission=="function")try{if(await e.requestPermission()!=="granted")return{ok:!1,reason:"denied"}}catch{return{ok:!1,reason:"denied"}}return this.tiltOn=!0,this._tiltNeutral=null,this._tiltSample=null,this._tiltFiltX=0,this._tiltFiltY=0,window.addEventListener("deviceorientation",this._orientHandler),{ok:!0,on:!0}}}const eh="lunar-drop-2088-v1";function uo(){try{const s=localStorage.getItem(eh);if(!s)return null;const t=JSON.parse(s);return!t||t.v!==1?null:t}catch{return null}}function Ug(s){try{localStorage.setItem(eh,JSON.stringify({v:1,...s,savedAt:Date.now()}))}catch{}}function Le(s,t){return Number.isFinite(s)?s:t}function fo(s,t=512,e=512,i=xe){const n=document.createElement("canvas");n.width=t,n.height=e,s(n.getContext("2d"),t,e);const r=new is(n);return r.colorSpace=i,r.anisotropy=8,r.wrapS=r.wrapT=ws,r}function Ng(){const s=fo((i,n,r)=>{i.fillStyle="#8b96a4",i.fillRect(0,0,n,r);for(let o=0;o<4200;o++)i.fillStyle=Math.random()>.5?"rgba(255,255,255,0.06)":"rgba(0,0,0,0.1)",i.fillRect(Math.random()*n,Math.random()*r,2,2);i.strokeStyle="rgba(20, 28, 36, 0.55)",i.lineWidth=2;for(let o=10;o<r;o+=48){i.beginPath(),i.moveTo(0,o),i.lineTo(n,o),i.stroke();for(let a=8;a<n;a+=64)i.strokeRect(a,o+6,52,34),i.fillStyle="rgba(255,255,255,0.04)",i.fillRect(a+3,o+9,46,28)}i.fillStyle="#d08920",i.fillRect(0,r-36,n,18),i.fillStyle="#161616";for(let o=0;o<n;o+=22)i.fillRect(o,r-36,11,18)}),t=fo((i,n,r)=>{i.fillStyle="#8080ff",i.fillRect(0,0,n,r),i.strokeStyle="#6a6ae0",i.lineWidth=3;for(let o=10;o<r;o+=48){i.beginPath(),i.moveTo(0,o),i.lineTo(n,o),i.stroke();for(let a=8;a<n;a+=64)i.strokeRect(a,o+6,52,34)}},512,512,ei),e=fo((i,n,r)=>{i.fillStyle="#6a6a6a",i.fillRect(0,0,n,r);for(let o=10;o<r;o+=48)i.fillStyle="#8a8a8a",i.fillRect(0,o,n,3);for(let o=0;o<1800;o++){const a=90+Math.random()*50;i.fillStyle=`rgb(${a},${a},${a})`,i.fillRect(Math.random()*n,Math.random()*r,2,2)}},512,512,ei);return{albedo:s,normal:t,rough:e}}function Og(s,t){const e=document.createElement("canvas");e.width=512,e.height=128;const i=e.getContext("2d");i.clearRect(0,0,512,128),i.fillStyle=t,i.font='700 54px "Share Tech Mono", ui-monospace, monospace',i.textAlign="center",i.textBaseline="middle",i.fillText(s,256,68);const n=new is(e);return n.colorSpace=xe,n.anisotropy=4,n}function Dt(s,t,e,i,n,r,o=0,a=0,c=0,l=1,h=1,u=1){const d=new j(t,e);return d.position.set(i,n,r),d.rotation.set(o,a,c),d.scale.set(l,h,u),d.castShadow=!0,d.receiveShadow=!0,s.add(d),d}function or(s,t,e,i){const n=new We;n.position.set(s*1.22,-.42,t*1.52);const r=new j(new nt(.28,.18,.28),e);r.position.y=-.08;const o=new j(new nt(.14,1.05,.18),e);o.position.y=-.62,o.castShadow=!0;const a=new j(new Vt(.045,.045,.92,8),i);a.position.set(s*.08,-.7,.08);const c=new j(new nt(.11,.95,.14),i);c.position.y=-1.48,c.castShadow=!0;const l=new j(new nt(.78,.09,.48),e);l.position.y=-2.02,l.castShadow=!0;const h=new j(new Vt(.28,.32,.06,10),i);return h.position.y=-2.08,n.add(r,o,a,c,l,h),n.userData.side=s,n.userData.front=t,n}class Fg{constructor(){this.group=new We,this.group.name="dropship",this.yaw=-.69,this.pitch=0,this.roll=0,this.velocity=new A,this.hoverLock=!0,this.hoverAgl=20,this.captureHover=!1,this.landed=!1,this.wasLanded=!1,this.hull=100,this.hullMax=100,this.shield=78,this.shieldMax=78,this.shieldDelay=0,this.shieldFlash=0,this.invuln=0,this.dead=!1,this.engine=.35,this.upgrades={thrusters:0,armor:0,shields:0,weapons:0,cargo:0,tractor:0},this.difficulty=Ti.easy,this._forward=new A,this._right=new A,this._world=new A,this.time=0,this._build(),this.group.rotation.order="YXZ"}_build(){const t=Ng(),e=new kt({map:t.albedo,normalMap:t.normal,roughnessMap:t.rough,color:14213354,metalness:.82,roughness:.34,envMapIntensity:1.15});e.normalScale.set(.85,.85);const i=new kt({color:10135220,metalness:.88,roughness:.28,envMapIntensity:1.2}),n=new kt({color:1514788,metalness:.72,roughness:.42}),r=new kt({color:6055796,metalness:.8,roughness:.38,envMapIntensity:1.05}),o=new kt({color:13169919,metalness:.18,roughness:.05,transparent:!0,opacity:.58,envMapIntensity:1.85}),a=new kt({color:1315860,emissive:16747038,emissiveIntensity:1.05,metalness:.4,roughness:.4});this.glass=o,Dt(this.group,new nt(2.15,.92,4.15),e,0,.18,.12),Dt(this.group,new nt(1.72,.38,3.55),r,0,.72,.18),Dt(this.group,new nt(1.55,.26,3.2),n,0,-.42,.22),Dt(this.group,new nt(.22,.55,3.6),r,-1.12,.22,.2),Dt(this.group,new nt(.22,.55,3.6),r,1.12,.22,.2),Dt(this.group,new nt(1.18,.48,1.55),i,0,.02,-2.72,.32),Dt(this.group,new Ii(.42,1.15,8),i,0,-.08,-3.42,Math.PI/2),Dt(this.group,new nt(.32,.38,1.35),i,-.92,.08,-2.05),Dt(this.group,new nt(.32,.38,1.35),i,.92,.08,-2.05);const c=new j(new Wt(.72,28,20),o);c.scale.set(1.08,.7,1.42),c.position.set(0,.82,-1.12),this.cockpit=c,this.group.add(c),Dt(this.group,new ni(.62,.045,8,24),i,0,.78,-1.12,Math.PI/2,0,0,1.05,1.35,1),Dt(this.group,new nt(.08,.08,1.15),n,0,1.18,-1.05),Dt(this.group,new nt(2.35,.07,1.22),n,-2.18,.04,.42,0,0,.1),Dt(this.group,new nt(2.35,.07,1.22),n,2.18,.04,.42,0,0,-.1),Dt(this.group,new nt(.95,.05,.46),i,-1.22,.04,-1.82),Dt(this.group,new nt(.95,.05,.46),i,1.22,.04,-1.82),Dt(this.group,new nt(.07,.92,.78),i,0,1.02,1.78),Dt(this.group,new nt(.07,.58,.58),n,-.92,.58,1.68,0,0,.48),Dt(this.group,new nt(.07,.58,.58),n,.92,.58,1.68,0,0,-.48);const l=L=>{Dt(this.group,new Vt(.38,.46,2.35,16),n,L,-.06,1.12,Math.PI/2),Dt(this.group,new ni(.4,.055,8,18),i,L,-.06,.02,Math.PI/2),Dt(this.group,new ni(.34,.04,8,18),i,L,-.06,2.18,Math.PI/2),Dt(this.group,new Vt(.22,.28,.28,14),i,L,-.06,2.28,Math.PI/2)};l(-1.38),l(1.38);const h=new Ut({color:new Z(.25,1.4,2.2),toneMapped:!1});this.intakeMat=h,Dt(this.group,new Wi(.26,16),h,-1.38,-.06,-.08),Dt(this.group,new Wi(.26,16),h,1.38,-.06,-.08);const u=new Ut({color:new Z(.15,.85,1.4),toneMapped:!1});this.nozzleMat=u,Dt(this.group,new Wi(.3,16),u,-1.38,-.06,2.42),Dt(this.group,new Wi(.3,16),u,1.38,-.06,2.42),Dt(this.group,new nt(2.18,.07,.16),a,0,.18,.95);const d=new Ut({map:Og("LD-2088","#d7fbff"),transparent:!0,depthWrite:!1}),f=new j(new dn(1.45,.36),d);f.position.set(0,.48,1.22),f.rotation.x=-.42,this.group.add(f);const g=new j(new dn(1.28,.32),d);g.position.set(1.24,.3,.18),g.rotation.y=Math.PI/2,this.group.add(g);const v=new kt({color:2765112,metalness:.7,roughness:.35});Dt(this.group,new nt(.12,.12,.95),v,-.46,-.4,-2.62),Dt(this.group,new nt(.12,.12,.95),v,.46,-.4,-2.62),Dt(this.group,new Vt(.045,.05,.55,8),v,-.46,-.4,-3.18,Math.PI/2),Dt(this.group,new Vt(.045,.05,.55,8),v,.46,-.4,-3.18,Math.PI/2),this.muzzleLocal=[new A(-.46,-.4,-3.42),new A(.46,-.4,-3.42)],this.missileLocal=new A(0,-.58,-.35),Dt(this.group,new Vt(.035,.05,.85,8),i,0,1.22,.62),Dt(this.group,new Wt(.15,12,10,0,Math.PI),n,0,1.62,.62,Math.PI),Dt(this.group,new nt(.55,.08,.22),n,0,.95,-.15);const m=new kt({color:7174278,metalness:.84,roughness:.3,envMapIntensity:1.25});Dt(this.group,new nt(.42,.16,.72),m,-.62,.92,.55),Dt(this.group,new nt(.42,.16,.72),m,.62,.92,.55),Dt(this.group,new nt(1.55,.08,.18),n,0,.92,.95),Dt(this.group,new Vt(.18,.22,.55,12),i,-2.55,.08,.42,0,0,Math.PI/2),Dt(this.group,new Vt(.18,.22,.55,12),i,2.55,.08,.42,0,0,Math.PI/2),Dt(this.group,new nt(.08,.42,1.55),r,-1.22,.08,.15),Dt(this.group,new nt(.08,.42,1.55),r,1.22,.08,.15),Dt(this.group,new ni(.28,.035,8,16),i,-1.38,-.06,2.42,Math.PI/2),Dt(this.group,new ni(.28,.035,8,16),i,1.38,-.06,2.42,Math.PI/2),Dt(this.group,new nt(.7,.06,.22),a,0,-.18,-2.15);const p=new j(new Wt(.22,12,8,0,Math.PI),i);p.position.set(.38,1.42,.62),p.rotation.x=-.7,this.group.add(p);const y=new j(new Wt(.28,12,10),new Ut({color:new Z(.35,1.4,1.8),toneMapped:!1,transparent:!0,opacity:.55}));y.position.set(0,.78,-1.05),this.group.add(y),this.engineLightL=new Jn(6744063,1.6,10,2),this.engineLightR=new Jn(6744063,1.6,10,2),this.engineLightL.position.set(-1.38,-.06,2.5),this.engineLightR.position.set(1.38,-.06,2.5),this.group.add(this.engineLightL,this.engineLightR);const M=new Wt(.075,10,10);this.navRed=new j(M,new Ut({color:new Z(2.4,.12,.1),toneMapped:!1})),this.navRed.position.set(-3.15,.1,.28),this.navGreen=new j(M,new Ut({color:new Z(.18,2.2,.55),toneMapped:!1})),this.navGreen.position.set(3.15,.1,.28),this.strobe=new j(M,new Ut({color:new Z(2.6,2.6,2.8),toneMapped:!1})),this.strobe.position.set(0,1.48,1.78),this.strobeTail=new j(M,new Ut({color:new Z(2.4,2.2,1.6),toneMapped:!1})),this.strobeTail.position.set(0,.55,2.15),this.group.add(this.navRed,this.navGreen,this.strobe,this.strobeTail);const _=new Ii(.42,1,16,1,!0);_.translate(0,.5,0);const C=new Ut({color:new Z(.35,1.5,2.4),transparent:!0,opacity:.92,blending:Me,depthWrite:!1,side:be,toneMapped:!1}),b=C.clone();b.color=new Z(1.7,2.2,2.7),this.plumeMat=C,this.coreMat=b,this.plumeL=new j(_,C),this.plumeR=new j(_,C),this.coreL=new j(_,b),this.coreR=new j(_,b);for(const L of[this.plumeL,this.coreL])L.rotation.x=Math.PI/2,L.position.set(-1.38,-.06,2.46);for(const L of[this.plumeR,this.coreR])L.rotation.x=Math.PI/2,L.position.set(1.38,-.06,2.46);this.coreL.scale.set(.45,.7,.45),this.coreR.scale.set(.45,.7,.45),this.group.add(this.plumeL,this.plumeR,this.coreL,this.coreR),this.rcs=[];const T=new Ii(.08,.45,8,1,!0);T.translate(0,.22,0);const P=new Ut({color:new Z(1.4,.7,.2),transparent:!0,opacity:0,blending:Me,depthWrite:!1,side:be,toneMapped:!1}),w=[{p:[-1.05,.58,-1.55],r:[0,0,Math.PI],key:"up"},{p:[1.05,.58,-1.55],r:[0,0,Math.PI],key:"up"},{p:[-1.05,-.52,-1.15],r:[0,0,0],key:"down"},{p:[1.05,-.52,-1.15],r:[0,0,0],key:"down"},{p:[-1.28,.12,.18],r:[0,0,Math.PI/2],key:"left"},{p:[1.28,.12,.18],r:[0,0,-Math.PI/2],key:"right"},{p:[-.9,.22,2.02],r:[-Math.PI/2,0,0],key:"yawL"},{p:[.9,.22,2.02],r:[-Math.PI/2,0,0],key:"yawR"}];for(const L of w){const O=new j(T,P.clone());O.position.set(L.p[0],L.p[1],L.p[2]),O.rotation.set(L.r[0],L.r[1],L.r[2]),O.userData.key=L.key,this.group.add(O),this.rcs.push(O)}this.legs=[or(-1,-1,i,n),or(1,-1,i,n),or(-1,1,i,n),or(1,1,i,n)];const x=new Wt(3.25,28,18);this.shieldMat=new Ut({color:new Z(.45,1.8,2.4),transparent:!0,opacity:0,blending:Me,depthWrite:!1,side:Te,toneMapped:!1}),this.shieldMesh=new j(x,this.shieldMat),this.spot=new zc(14150911,0,52,.58,.5,1.35),this.spot.position.set(0,-.38,-1.25),this.spot.target=new fe,this.spot.target.position.set(0,-18,-2),this.spot.castShadow=!1,this.group.add(this.shieldMesh,this.spot,this.spot.target,...this.legs)}recompute(t){const e=this.hullMax,i=this.shieldMax;this.hullMax=100+this.upgrades.armor*30,this.shieldMax=70+this.upgrades.shields*32,t&&(this.hull+=this.hullMax-e,this.shield+=this.shieldMax-i),this.hull=Rt(this.hull,0,this.hullMax),this.shield=Rt(this.shield,0,this.shieldMax)}applyDamage(t){if(this.invuln>0||this.dead||t<=0)return 0;this.shieldDelay=4.4;let e=t,i=0;if(this.shield>0){const n=Math.min(this.shield,e);this.shield-=n,e-=n,i+=n,this.shieldFlash=1}return e>0&&(this.hull=Math.max(0,this.hull-e),i+=e),this.hull<=0&&(this.hull=0,this.dead=!0),i}forward(t){return t.set(0,0,-1).applyQuaternion(this.group.quaternion)}muzzle(t,e){return e.copy(this.muzzleLocal[t]).applyQuaternion(this.group.quaternion).add(this.group.position)}update(t,e,i,n,r,o){this.time+=t,this.invuln>0&&(this.invuln=Math.max(0,this.invuln-t)),r&&!this.dead&&this._integrate(t,e,i,n,o||{});const a=i.heightAt(this.group.position.x,this.group.position.z),c=this.group.position.y-a;return this._visuals(t,e,c),this.group.updateMatrixWorld(!0),{agl:c,ground:a,impact:this._impact||0}}_integrate(t,e,i,n,r){this._impact=0;const o=this.difficulty||Ti.easy,a=52*(1+this.upgrades.thrusters*.22),c=e.boost&&e.vertical>=0;this.yaw+=e.lookX*(o.lookSens/.00225)+e.yawStick*o.yawRate*t;const l=Math.abs(e.lookY)>5e-5||Math.abs(e.pitchStick)>.05;this.pitch-=e.lookY*(o.lookSens/.00225)*.78+e.pitchStick*o.pitchRate*t,this.pitch=Rt(this.pitch,-.72,.86),l||(this.pitch+=(0-this.pitch)*(1-Math.exp(-o.autoLevel*t)));const h=Rt(-e.yawStick*.48-e.strafe*.28-e.lookX*6.2,-.62,.62),u=o.autoLevel*.85;this.roll+=(h-this.roll)*(1-Math.exp(-u*t)),Math.abs(e.yawStick)<.08&&Math.abs(e.strafe)<.08&&Math.abs(e.lookX)<4e-4&&(this.roll+=(0-this.roll)*(1-Math.exp(-o.autoLevel*.7*t))),this.group.rotation.x=this.pitch,this.group.rotation.y=-this.yaw,this.group.rotation.z=this.roll,this.forward(this._forward),this._right.set(1,0,0).applyQuaternion(this.group.quaternion);const d=c?2.05:1;this.velocity.addScaledVector(this._forward,e.throttle*a*d*t),this.velocity.addScaledVector(this._right,e.strafe*a*.7*t);const f=lg;this.velocity.y-=f*t;const g=22*(1+this.upgrades.thrusters*.18);this.velocity.y+=e.vertical*g*t,c&&(this.velocity.y+=6.5*t);const v=Math.abs(e.throttle)>.08||Math.abs(e.strafe)>.08||c,m=v?o.linDampMove*.72:o.linDampIdle*.78,p=Math.exp(-m*t);if(this.velocity.x*=p,this.velocity.z*=p,this.velocity.y*=Math.exp(-o.vertDamp*.7*t),!v&&Math.abs(e.vertical)<.08){const H=Math.hypot(this.velocity.x,this.velocity.z);if(H>.001){const X=Math.min(H,(o.id==="easy"?26:o.id==="standard"?12:4)*t);this.velocity.x-=this.velocity.x/H*X,this.velocity.z-=this.velocity.z/H*X}Math.hypot(this.velocity.x,this.velocity.z)<(o.id==="easy"?.55:.35)&&(this.velocity.x=0,this.velocity.z=0)}const y=c?92+this.upgrades.thrusters*6:50+this.upgrades.thrusters*4,M=Math.hypot(this.velocity.x,this.velocity.z);if(M>y){const H=y/M;this.velocity.x*=H,this.velocity.z*=H}const _=(this.hoverLock||o.alwaysHover)&&Math.abs(e.vertical)<.15&&!c;if(!_)this.captureHover=!0;else if(this.captureHover){const H=i.heightAt(this.group.position.x,this.group.position.z);this.hoverAgl=Rt(this.group.position.y-H,6,90),this.captureHover=!1}const C=r.pad;if(C&&o.padAssist>0&&!this.landed){const H=C.padX-this.group.position.x,X=C.padZ-this.group.position.z,W=Math.hypot(H,X),J=this.group.position.y-i.heightAt(this.group.position.x,this.group.position.z);if(W<o.padRadius&&J<28&&e.vertical<-.05){const G=o.padAssist*(1-W/o.padRadius);this.velocity.x+=H*G*2.4*t,this.velocity.z+=X*G*2.4*t,this.velocity.y<-6&&(this.velocity.y+=18*G*t),this.hoverAgl=Math.min(this.hoverAgl,Math.max(8,J))}}this.group.position.addScaledVector(this.velocity,t);const b=this.group.position.x,T=this.group.position.z;if(n)for(let H=0;H<n.length;H++){const X=n[H],W=b-X.x,J=T-X.z,G=Math.hypot(W,J);if(G<X.r&&G>.001&&this.group.position.y<X.top){const ot=X.r-G;this.group.position.x+=W/G*ot,this.group.position.z+=J/G*ot}}const P=i.heightAt(this.group.position.x,this.group.position.z),w=this.group.position.y-P;if(w<o.cushionAlt&&this.velocity.y<0&&!this.landed){const H=1-w/o.cushionAlt;this.velocity.y+=o.cushion*H*t,this.velocity.y<-10&&(this.velocity.y*=Math.exp(-o.cushion*.08*t))}if(_&&w<160&&!this.landed){const H=this.hoverAgl-w;this.velocity.y+=f*t,this.velocity.y+=(H*11.5-this.velocity.y*6.2)*t}const x=2.35;if(this.group.position.y<=P+x){const H=Math.max(0,-this.velocity.y);this.group.position.y=P+x,this.velocity.y=Math.max(0,this.velocity.y),this._impact=H;const X=o.id==="easy"?12:o.id==="standard"?9:8;Math.hypot(this.velocity.x,this.velocity.z)<X&&e.throttle<=.1&&!c&&e.vertical<=0&&H<o.hardLand+10?(this.velocity.x*=Math.exp(-8*t),this.velocity.z*=Math.exp(-8*t),this.landed=!0,Math.hypot(this.velocity.x,this.velocity.z)<.35&&(this.velocity.x=0,this.velocity.z=0)):(this.landed=!1,this.velocity.x*=Math.exp(-1.4*t),this.velocity.z*=Math.exp(-1.4*t)),this.landed&&(e.vertical>.2||c||e.throttle>.2)&&(this.landed=!1,this.hoverAgl=14,this.captureHover=!1)}else this.landed=!1;const O=1-this.upgrades.armor*.08;if(this._impact>o.hardLand&&this.applyDamage((this._impact-o.hardLand)*1.55*O),this.shieldDelay>0)this.shieldDelay-=t;else if(!this.dead){const H=5+this.upgrades.shields*2.4;this.shield=Math.min(this.shieldMax,this.shield+H*t)}const z=this.landed?.08:.38;this.engine=Rt(z+Math.abs(e.throttle)*.55+(c?.7:0)+Math.abs(e.vertical)*.4,0,1.7)}_visuals(t,e,i){!this.engine&&this.engine!==0&&(this.engine=.3);const n=.86+Math.random()*.28,r=(.28+this.engine*2.35)*n,o=.68+this.engine*.58;this.plumeL.scale.set(o,r,o),this.plumeR.scale.set(o,r,o),this.coreL.scale.set(o*.45,r*.72,o*.45),this.coreR.scale.set(o*.45,r*.72,o*.45);const a=e&&e.boost;this.plumeMat.color.setRGB(a?1.35:.28,a?.78:1.5,a?.3:2.55),this.nozzleMat.color.setRGB(a?1.55:.22,a?.92:1.15,a?.32:1.85),this.intakeMat.color.setRGB(.2+this.engine*.25,1.1+this.engine*.4,1.8+this.engine*.5);const c=Rt(1-(i-3)/24,0,1),l=this.landed?.12:0;for(const g of this.legs){const v=g.userData.side,m=g.userData.front,p=1-c;g.rotation.z=-v*(.18+p*1.08),g.rotation.x=-m*p*.52,g.position.y=-.42-l}this.shieldMat.opacity=this.shieldFlash*.5,this.shieldFlash=Math.max(0,this.shieldFlash-t*1.7);const h=1+Math.sin(this.time*28)*this.shieldFlash*.03;this.shieldMesh.scale.setScalar(h);const u=Math.sin(this.time*5.5)>0;this.navRed.visible=u,this.navGreen.visible=!u||this.engine>.5;const d=Math.sin(this.time*9.5)>.72;this.strobe.visible=d,this.strobeTail.visible=Math.sin(this.time*7.2+1.2)>.55;const f=Rt(1-i/42,0,1);if(this.spot.intensity=f*(38+this.engine*62),this.engineLightL){const g=.8+this.engine*3.4;this.engineLightL.intensity=g,this.engineLightR.intensity=g}if(e){const g={up:e.vertical>.2||e.boost?1:0,down:e.vertical<-.2?1:0,left:e.strafe<-.2?1:0,right:e.strafe>.2?1:0,yawL:e.yawStick<-.2||e.lookX<-.01?1:0,yawR:e.yawStick>.2||e.lookX>.01?1:0};for(const v of this.rcs){const m=g[v.userData.key]||0;v.material.opacity=m?.75+Math.random()*.25:0,v.scale.setScalar(m?.8+Math.random()*.5:.2)}}}}const ql=[8319231,16756794,16766314,9358335,16742972,11993048,6547412,13088511];function zg(s){const t=document.createElement("canvas");t.width=t.height=128;const e=t.getContext("2d");e.fillStyle="#070b10",e.fillRect(0,0,128,128);for(let n=8;n<120;n+=16)for(let r=8;r<120;r+=14)Math.random()>.22&&(e.fillStyle=Math.random()>.55?"#ffd7a8":s,e.fillRect(r,n,8,10));const i=new is(t);return i.colorSpace=xe,i}function Bg(s){const t=document.createElement("canvas");t.width=512,t.height=128;const e=t.getContext("2d");e.clearRect(0,0,512,128),e.fillStyle="rgba(3, 10, 14, 0.62)",e.fillRect(36,28,440,72),e.strokeStyle="rgba(150, 236, 255, 0.9)",e.lineWidth=4,e.strokeRect(36,28,440,72),e.fillStyle="#e7fbff",e.font='700 40px "Share Tech Mono", ui-monospace, monospace',e.textAlign="center",e.textBaseline="middle",e.fillText(s,256,66);const i=new is(t);i.colorSpace=xe;const n=new Mr({map:i,transparent:!0,depthWrite:!1}),r=new ga(n);return r.position.y=24,r.scale.set(22,5.5,1),r}const kg=`
  varying vec3 vN;
  varying vec3 vW;
  void main() {
    vec4 w = modelMatrix * vec4(position, 1.0);
    vW = w.xyz;
    vN = normalize(mat3(modelMatrix) * normal);
    gl_Position = projectionMatrix * viewMatrix * w;
  }
`,Hg=`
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
`;function ce(s,t,e,i,n,r,o=0,a=0,c=0){const l=new j(t,e);return l.position.set(i,n,r),l.rotation.set(o,a,c),l.castShadow=!0,l.receiveShadow=!0,s.add(l),l}function Gg(s,t){const e=new We;e.position.set(s.padX-s.x,.08,s.padZ-s.z);const i=new j(new Vt(12.5,12.8,.18,40),new kt({color:1712424,metalness:.7,roughness:.42,emissive:t,emissiveIntensity:.18}));i.receiveShadow=!0,e.add(i);const n=new j(new ni(11.2,.18,8,40),new Ut({color:new Z(t).multiplyScalar(1.4),toneMapped:!1}));n.rotation.x=Math.PI/2,n.position.y=.16,e.add(n);const r=new j(new Sr(3.2,4.4,4),new Ut({color:t,side:be,toneMapped:!1}));r.rotation.x=-Math.PI/2,r.rotation.z=Math.PI/4,r.position.y=.2,e.add(r);const o=new Wt(.28,8,8),a=[];for(let c=0;c<10;c++){const l=c/10*Math.PI*2,h=new j(o,new Ut({color:new Z(t).multiplyScalar(1.8),toneMapped:!1}));h.position.set(Math.cos(l)*12.2,.45,Math.sin(l)*12.2),e.add(h),a.push(h)}return s.padMats={disc:i.material,ring:n.material,lamps:a},e}function Vg(s,t,e,i,n){const r=new kt({color:791064,emissive:16777215,emissiveMap:zg(t===5?"#d8ffe8":"#9be7ff"),emissiveIntensity:1.6,roughness:.35,metalness:.2});if(t===0)ce(s,new nt(4.2,5.5,4.2),r,0,3.1,0),ce(s,new nt(2.2,3.2,2.2),i,-3.2,1.8,1.4),ce(s,new nt(6.5,1.4,2.2),n,4.5,.8,-2);else if(t===1){ce(s,new Vt(1.3,1.5,3.2,12),i,-2.5,1.7,1),ce(s,new Vt(1.1,1.2,2.4,12),i,2.4,1.3,-1.2);const o=ce(s,new Vt(.12,.18,16,8),n,.5,8,-.4);o.castShadow=!0,ce(s,new Wt(.35,10,10),new Ut({color:e,toneMapped:!1}),.5,16.2,-.4),ce(s,new nt(3.4,2.2,3.4),r,0,1.4,2.2)}else if(t===2)ce(s,new Wt(4.2,20,12,0,Math.PI*2,0,Math.PI/2),new kt({color:13170116,emissive:1654824,emissiveIntensity:.4,transparent:!0,opacity:.35,roughness:.1}),5.5,0,1.5),ce(s,new nt(3,2.4,3),r,0,1.4,0),ce(s,new nt(5,.3,1.2),n,-4,.4,3);else if(t===3){const o=new kt({color:1054752,emissive:1454666,emissiveIntensity:.6,metalness:.6,roughness:.3});for(let a=-1;a<=1;a++)ce(s,new nt(7.5,.08,2.2),o,a*.2,.6,8+a*2.6,-.7,.2,0);ce(s,new nt(3.2,3.4,3.2),r,0,1.9,0)}else if(t===4)ce(s,new nt(7,1.6,4),n,0,.9,2),ce(s,new nt(.25,.25,8),i,3.2,3.2,1,0,0,.4),ce(s,new nt(.2,2.4,.2),i,6.4,1.8,3.6),ce(s,new nt(2.4,2.8,2.4),r,-2.2,1.6,-1);else if(t===5){const o=new Ut({color:new Z(.8,2.2,1.3),toneMapped:!1});ce(s,new nt(1.6,.2,.45),o,0,4.2,6.1),ce(s,new nt(.45,.2,1.6),o,0,4.2,6.1),ce(s,new nt(4,3,3.2),r,0,1.7,0),ce(s,new nt(2.2,1.6,2.2),i,3.4,.9,-1.5)}else if(t===6){const o=[3819092,9067058,2899526,5591626];for(let a=0;a<4;a++)ce(s,new nt(2.4,1.5,1.3),new kt({color:o[a],metalness:.5,roughness:.5}),-6+a*1.6,.8,4.5),ce(s,new nt(2.2,1.2,1.2),new kt({color:o[(a+1)%4],metalness:.5,roughness:.55}),3,.7+a%2*1.2,-4);ce(s,new nt(3,3.6,3),r,0,2,0)}else{ce(s,new nt(3.4,2.6,3.4),r,0,1.5,0);for(let a=0;a<3;a++)ce(s,new Vt(.05,.07,8+a,6),n,-2+a*2.1,4+a*.4,-2);ce(s,new Vt(1.6,1.6,.12,16),i,4.5,3.2,2.4,.6,.4,0).scale.set(1,.4,1)}}function Wg(s){const t=ql[s.variant%ql.length],e=new We;e.position.set(s.x,s.groundY,s.z);const i=new kt({color:10134446,metalness:.72,roughness:.38}),n=new kt({color:2106926,metalness:.55,roughness:.5}),r=new j(new Wi(12.4,32),new kt({color:1185564,metalness:.4,roughness:.7}));r.rotation.x=-Math.PI/2,r.position.y=.02,r.receiveShadow=!0,e.add(r),Vg(e,s.variant,t,i,n);const o=s.variant===0?13.5:11.5,a=new me({uniforms:{uColor:{value:new Z(t)},uCam:{value:new A},uDistress:{value:0},uPulse:{value:0}},vertexShader:kg,fragmentShader:Hg,transparent:!0,depthWrite:!1,side:be}),c=new j(new Wt(o,36,20,0,Math.PI*2,0,Math.PI/2),a);c.position.y=.05,c.renderOrder=2,e.add(c);const l=new j(new ni(o,.22,8,40),new kt({color:14147044,metalness:.8,roughness:.3}));l.rotation.x=Math.PI/2,l.position.y=.2,e.add(l);const h=new j(new Wt(.42,12,12),new Ut({color:new Z(.6,2.2,2),toneMapped:!1}));h.position.set(o*.72,8.5,0),e.add(h);const u=new j(new Vt(.06,.08,8.5,6),n);u.position.set(o*.72,4.2,0),e.add(u);const d=new Jn(t,0,36,2);d.position.set(0,6,0),e.add(d);const f=new Jn(t,0,28,2);f.position.copy(h.position),e.add(f);const g=Bg(s.name);return e.add(g),e.add(Gg(s,t)),s.group=e,s.domeMat=a,s.beacon=h,s.light=d,s.beaconLight=f,s.label=g,s.accent=t,s.radius=o,e}const Xg={hauler:16756794,satellite:9358335,rover:8257448,pod:16743050,crystal:10485759};function qg(){return{metal:new kt({color:6970964,metalness:.7,roughness:.46,envMapIntensity:.8}),dark:new kt({color:1709588,metalness:.5,roughness:.62}),rust:new kt({color:8012332,metalness:.48,roughness:.64,emissive:2756616,emissiveIntensity:.18}),panel:new kt({color:1714232,metalness:.62,roughness:.26,emissive:1454152,emissiveIntensity:.7}),scorch:new kt({color:1708558,metalness:.2,roughness:.92}),ember:new Ut({color:new Z(2.2,.7,.18),toneMapped:!1}),ice:new Ut({color:new Z(.55,2.4,2.8),toneMapped:!1}),genesis:new Ut({color:new Z(1.7,2.15,.55),toneMapped:!1})}}function jt(s,t,e,i,n,r,o=0,a=0,c=0){const l=new j(t,e);return l.position.set(i,n,r),l.rotation.set(o,a,c),l.castShadow=!0,l.receiveShadow=!0,s.add(l),l}function Yg(s,t){jt(s,new nt(8.4,1.5,2.8),t.metal,0,.45,0,0,0,.22),jt(s,new nt(2.4,1.2,2.1),t.dark,-4.2,.2,.35,0,0,.55),jt(s,new nt(2.2,1.1,1.8),t.rust,3.6,.7,-.4,.2,.3,-.4),jt(s,new nt(1.6,1.4,1.6),t.metal,1.2,1.15,.8,.4,.2,.1),jt(s,new nt(.12,1.8,1.3),t.dark,3.1,1.4,0,0,0,-.5),jt(s,new Vt(.35,.4,1.4,8),t.dark,-1.4,.2,1.5,.8,0,.4),jt(s,new nt(3.2,.08,1.6),t.scorch,.4,.08,.2,0,.2,.1),jt(s,new Vt(.55,.7,1.8,10),t.rust,-2.6,.55,-.8,1.1,.3,.2),jt(s,new nt(.18,.18,2.4),t.metal,2.2,1.35,.6,.4,.5,.2),jt(s,new Wt(.16,8,8),t.ember,1.1,1.55,.7)}function $g(s,t){jt(s,new nt(1.6,1.2,1.6),t.metal,0,.7,0,.3,.4,.2),jt(s,new Vt(1.7,1.7,.1,16),t.panel,1.8,1.1,.2,.9,.2,.3),jt(s,new nt(3.4,.06,1.3),t.panel,-2.1,.85,.4,.2,.5,-.4),jt(s,new nt(3.1,.06,1.2),t.panel,2.4,.4,-.8,-.5,-.2,.6),jt(s,new Vt(.06,.08,2.4,6),t.dark,.2,1.8,-.3,.4,0,.2),jt(s,new Wt(.22,8,8),t.ice,.2,2.9,-.6),jt(s,new nt(.9,.12,.7),t.scorch,.2,.12,.3,.2,.4,0),jt(s,new Vt(.08,.08,1.6,6),t.metal,-.8,1.1,.4,.6,.2,.4)}function Kg(s,t){jt(s,new nt(3.4,.7,2.1),t.metal,0,.55,0,.15,.3,.35),jt(s,new nt(1.3,.7,1.4),t.dark,-.6,1.05,.1,.2,0,.2);const e=new Vt(.48,.48,.28,10);jt(s,e,t.dark,-1.2,.35,1.15,0,0,Math.PI/2),jt(s,e,t.dark,1.15,.28,1.05,.4,0,Math.PI/2),jt(s,e,t.dark,-1.05,.55,-1.1,.8,.2,1.2),jt(s,new Vt(.05,.07,1.8,6),t.metal,.8,1.5,-.2,.5,0,.3),jt(s,new nt(1.4,.08,.9),t.scorch,.2,.08,.1),jt(s,new Wt(.12,8,8),t.ember,-.4,1.25,.2)}function Zg(s,t){jt(s,new Vt(.85,.95,2.6,12),t.rust,0,.7,0,.9,.2,.4),jt(s,new Wt(.88,12,10),t.metal,.9,.55,.7),jt(s,new nt(.7,.18,.7),t.dark,-1.1,.2,-.4,.3,.4,0),jt(s,new ni(.7,.08,8,14),t.metal,.1,.85,.1,.9,0,.3)}function Jg(s,t){jt(s,new Ts(1.5,0),t.dark,0,.4,0,.4,.6,.2),jt(s,new Ts(.9,0),t.metal,1.3,.25,.6,.2,1.1,.4),jt(s,new Ma(.7,0),t.dark,-1.1,.2,-.5,.5,.3,.8)}function jg(s,t){const e=new We;e.position.set(s.x,s.groundY,s.z),e.rotation.y=t;const i=qg(),n=s.kind||"hauler";n==="satellite"?$g(e,i):n==="rover"?Kg(e,i):n==="pod"?Zg(e,i):n==="crystal"?Jg(e,i):Yg(e,i);const r=new We,o=new As(.5,0),a=n==="crystal"?7:3;for(let g=0;g<a;g++){const v=new j(o,i.ice);v.position.set((g-a/2)*.55,.85+g%2*.4,g%3*.32),v.rotation.set(g,g*.6,.2),v.scale.setScalar(.55+g%3*.22),r.add(v)}e.add(r);const c=new j(new As(.72,0),i.genesis);c.position.set(.15,1.35,-.2),c.rotation.set(.4,.7,.2),c.visible=!!(s.loot&&s.loot.genesis),e.add(c);const l=new j(new Wt(.55,8,8),new Ut({color:new Z(.35,.32,.3),transparent:!0,opacity:.28,depthWrite:!1}));l.position.set(.4,1.6,.2),e.add(l);const h=Xg[n]||10485759,u=new j(new Vt(.18,.55,48,10,1,!0),new Ut({color:new Z(h).multiplyScalar(1.6),transparent:!0,opacity:.38,blending:Me,depthWrite:!1,side:be,toneMapped:!1}));u.position.y=24,e.add(u);const d=new j(new Wt(.38,10,10),new Ut({color:new Z(h).multiplyScalar(2.1),toneMapped:!1}));d.position.y=2.4,e.add(d);const f=new Jn(h,0,22,2);return f.position.set(0,2.2,0),e.add(f),s.group=e,s.crystals=r,s.genesisMesh=c,s.light=f,s.beam=u,s.cap=d,s.smoke=l,s.beaconColor=h,s.impactFlash=0,e}class Qg{constructor(t,e){this.scene=t,this.terrain=e,this.colonies=e.colonies,this.wrecks=e.wrecks,this.waypoint=null,this.respawnSeq=0,this.wreckLights=!0,this._cam=new A;for(const n of this.colonies)t.add(Wg(n));this.wrecks.forEach((n,r)=>t.add(jg(n,r*.7)));const i=new Vt(.22,.22,1,10,1,!0);i.translate(0,.5,0),this.beam=new j(i,new Ut({color:new Z(.5,2.2,2.8),transparent:!0,opacity:.35,blending:Me,depthWrite:!1,side:be,toneMapped:!1})),this.beam.visible=!1,this.beam.frustumCulled=!1,t.add(this.beam),this._dir=new A,this._up=new A(0,1,0)}padUnder(t,e){let i=null,n=13;for(const r of this.colonies){const o=Math.hypot(t-r.padX,e-r.padZ);o<n&&(n=o,i=r)}return i}nearestWreck(t,e,i){let n=null,r=i;for(const o of this.wrecks){if(o.salvaged||o.active===!1)continue;const a=Math.hypot(t-o.x,e-o.z);a<r&&(r=a,n=o)}return n}nearestFailedColony(t,e,i){let n=null,r=i;for(const o of this.colonies){if(o.stabilized||!(o.failed||o.o2<=0||o.power<=0||o.supplies<=0)||o.plundered)continue;const c=Math.hypot(t-o.x,e-o.z);c<r&&(r=c,n=o)}return n}liveWreckCount(){let t=0;for(const e of this.wrecks)e.active!==!1&&!e.salvaged&&!e.darkSide&&(t+=1);return t}restyleWreck(t){t.group&&(t.group.position.set(t.x,t.groundY,t.z),t.group.visible=t.active!==!1,t.genesisMesh&&(t.genesisMesh.visible=!!(t.loot&&t.loot.genesis)&&!t.salvaged),t.crystals&&(t.crystals.visible=!t.salvaged))}spawnFreshWreck(t=Math.random){const i=this.wrecks.filter(l=>!l.darkSide&&(l.salvaged||l.active===!1))[0]||this.wrecks.find(l=>!l.darkSide);if(!i)return null;let n=0,r=0;for(let l=0;l<70;l++){const h=t()*Math.PI*2,u=160+t()*1180;n=Math.cos(h)*u,r=Math.sin(h)*u;const d=this.colonies.some(g=>Math.hypot(g.x-n,g.z-r)<120),f=this.wrecks.some(g=>g!==i&&g.active!==!1&&!g.salvaged&&Math.hypot(g.x-n,g.z-r)<130);if(!d&&!f)break}const o=["hauler","satellite","rover","pod","crystal"],a=o[this.respawnSeq%o.length];this.respawnSeq+=1;const c=a==="crystal"?{ice:3+Math.floor(t()*3),relic:1}:a==="hauler"?{titanium:3,he3:1,ice:1}:a==="satellite"?{relic:1,titanium:1,ice:1}:a==="rover"?{titanium:2,meds:1,he3:1}:{meds:2,water:2,o2:1};return(a==="crystal"||t()>.78)&&(c.genesis=1),i.kind=a,i.name=`IMPACT ${String(this.respawnSeq).padStart(2,"0")}`,i.x=n,i.z=r,i.groundY=this.terrain.heightAt(n,r),i.loot=c,i.ice=c.ice||0,i.salvaged=!1,i.salvageTime=0,i.active=!0,i.fresh=!0,i.impactFlash=2.4,this.restyleWreck(i),i}update(t,e,i){const n=performance.now()*.001;this._cam.copy(e.position);for(const r of this.colonies){r.stabilized?(r.o2=100,r.power=100,r.supplies=100,r.failed=!1,r.distress=0):i&&(r.o2=Math.max(0,r.o2-r.rates.o2*t),r.power=Math.max(0,r.power-r.rates.power*t),r.supplies=Math.max(0,r.supplies-r.rates.supplies*t));const o=Math.min(r.o2,r.power,r.supplies);r.distress=r.stabilized?0:Rt(1-o/100,0,1),r.failed=!r.stabilized&&o<=0;const a=.5+.5*Math.sin(n*(1.2+r.distress*7)+r.x);r.domeMat.uniforms.uCam.value.copy(this._cam),r.domeMat.uniforms.uDistress.value=r.stabilized?0:r.distress,r.domeMat.uniforms.uPulse.value=a;const c=Math.hypot(e.position.x-r.x,e.position.z-r.z),l=c<260,h=new Z(r.accent),u=new Z(16722456),d=new Z(.35,1.85,.72),f=new Z(1.7,1.35,.35),g=r.stabilized?d.clone().lerp(f,.45+a*.2):h.clone().lerp(u,r.distress);r.stabilized?r.domeMat.uniforms.uColor.value.copy(d).lerp(f,.4):r.domeMat.uniforms.uColor.value.set(r.accent),r.beacon.material.color.copy(g).multiplyScalar(r.failed?.4:r.stabilized?2.1+a*.4:1.6+a*r.distress),r.light.color.copy(g),r.beaconLight.color.copy(g),r.light.intensity=l?r.failed?4:r.stabilized?42:36*(1-r.distress*.45):0,r.beaconLight.intensity=l?r.failed?6*a:r.stabilized?22+a*8:18+a*10:r.distress>.45?10:0;const v=Rt(c*.045,8,26);if(r.label.scale.set(v*4,v,1),r.padMats){const m=c<80;r.padMats.disc.emissive.set(r.stabilized?8257456:m?3801008:r.accent),r.padMats.disc.emissiveIntensity=r.stabilized?.62:m?.45:.16+r.distress*.3}}for(const r of this.wrecks){const o=r.active!==!1&&!r.salvaged;if(r.group&&(r.group.visible=r.active!==!1),r.impactFlash>0&&(r.impactFlash=Math.max(0,r.impactFlash-t)),o){r.crystals.rotation.y+=t*.6,r.crystals.visible=!0,r.genesisMesh&&(r.genesisMesh.visible=!!(r.loot&&r.loot.genesis),r.genesisMesh.rotation.y+=t*1.4,r.genesisMesh.position.y=1.35+Math.sin(n*2.4+r.x)*.12);const a=Math.hypot(e.position.x-r.x,e.position.z-r.z),c=.55+.45*Math.sin(n*3.2+r.x),l=r.impactFlash>0?1.8+r.impactFlash:1;r.light.intensity=this.wreckLights===!1?0:(a<420?14+c*12:5)*l,r.beam&&(r.beam.visible=!0,r.beam.material.opacity=(.22+c*.28)*(r.darkSide?1.25:1)*l,r.beam.rotation.y+=t*.4,r.loot&&r.loot.genesis?r.beam.material.color.setRGB(1.6,2,.45):r.darkSide&&r.beam.material.color.setRGB(1.8,.55,.25)),r.cap&&(r.cap.visible=!0,r.cap.scale.setScalar((.9+c*.25)*l)),r.smoke&&(r.smoke.position.y=1.5+Math.sin(n*1.4+r.z)*.25,r.smoke.material.opacity=.18+c*.12)}else r.crystals&&(r.crystals.visible=!1),r.genesisMesh&&(r.genesisMesh.visible=!1),r.light&&(r.light.intensity=0),r.beam&&(r.beam.visible=!1),r.cap&&(r.cap.visible=!r.salvaged&&r.active!==!1)}}setBeam(t,e,i){if(this.beam.visible=i,!i)return;this._dir.copy(e).sub(t);const n=this._dir.length();if(n<.1){this.beam.visible=!1;return}this.beam.position.copy(t),this.beam.quaternion.setFromUnitVectors(this._up,this._dir.multiplyScalar(1/n)),this.beam.scale.set(1,n,1),this.beam.material.opacity=.25+Math.sin(performance.now()*.02)*.1}}const po=`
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
`,tv=`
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
`,ev=`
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
    float alpha = fres * (0.38 + lit * 0.82);
    gl_FragColor = vec4(glow * (1.35 + fres * 1.2), alpha);
  }
`;function iv(){return new me({transparent:!0,depthWrite:!1,blending:Me,uniforms:{},vertexShader:`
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
    `})}function nv(s=8600){const t=Ta(6275),e=new Float32Array(s*3),i=new Float32Array(s*3),n=new Float32Array(s),r=new Float32Array(s),o=ln.clone().normalize(),a=new A(.22,.62,.75).normalize();let c=0,l=0;for(;c<s&&l<s*8;){l++;const d=Math.acos(2*t()-1),f=t()*Math.PI*2,g=new A(Math.sin(d)*Math.cos(f),Math.cos(d),Math.sin(d)*Math.sin(f)),v=c>4200;if(v&&Math.abs(g.dot(a))>.16+t()*.08||g.dot(o)>.955)continue;const m=12500;e[c*3]=g.x*m,e[c*3+1]=g.y*m,e[c*3+2]=g.z*m;const p=t();p>.92?(i[c*3]=1,i[c*3+1]=.86,i[c*3+2]=.7):p>.8?(i[c*3]=.75,i[c*3+1]=.86,i[c*3+2]=1):(i[c*3]=.92,i[c*3+1]=.95,i[c*3+2]=1);const y=v?.25+t()*.45:t();n[c]=(y>.97?3.6:y>.85?2.35:1.38)*(v?.9:1),r[c]=v?.48+y*.7:.62+y*1.85,c++}const h=new Ce;h.setAttribute("position",new ye(e.subarray(0,c*3),3)),h.setAttribute("aColor",new ye(i.subarray(0,c*3),3)),h.setAttribute("aSize",new ye(n.subarray(0,c),1)),h.setAttribute("aBright",new ye(r.subarray(0,c),1));const u=new Ic(h,iv());return u.frustumCulled=!1,u.renderOrder=-10,u.name="stars",u}function sv(){const s=new Wt(12400,32,20),t=new me({side:Te,transparent:!0,depthWrite:!1,blending:Me,uniforms:{},vertexShader:`
      varying vec3 vDir;
      void main() {
        vDir = normalize(position);
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,fragmentShader:`
      varying vec3 vDir;
      void main() {
        vec3 n = normalize(vec3(0.22, 0.62, 0.75));
        float band = exp(-pow(dot(vDir, n) * 4.6, 2.0));
        float dust = 0.55 + 0.45 * sin(vDir.x * 18.0 + vDir.z * 11.0);
        vec3 col = mix(vec3(0.18, 0.22, 0.42), vec3(0.72, 0.58, 0.42), dust);
        gl_FragColor = vec4(col * band * 0.55, band * 0.42);
      }
    `}),e=new j(s,t);return e.frustumCulled=!1,e.renderOrder=-12,e.name="milky-way",e}function rv(){const s=new Wt(1,24,16),t=new me({side:Te,transparent:!0,depthWrite:!1,uniforms:{uSun:{value:mi.clone()}},vertexShader:`
      varying vec3 vDir;
      void main() {
        vDir = normalize(position);
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,fragmentShader:`
      varying vec3 vDir;
      uniform vec3 uSun;
      void main() {
        float horizon = pow(1.0 - abs(vDir.y), 3.4);
        float sun = pow(max(dot(normalize(vDir), normalize(uSun)), 0.0), 8.0);
        vec3 col = mix(vec3(0.04, 0.05, 0.08), vec3(0.55, 0.38, 0.22), sun);
        gl_FragColor = vec4(col, horizon * 0.28 + sun * 0.08);
      }
    `}),e=new j(s,t);return e.scale.setScalar(11800),e.frustumCulled=!1,e.renderOrder=-8,e.name="horizon-haze",e}function ov(s=96){const t=new Wt(lo,s,Math.round(s*.66)),e=new me({uniforms:{uSun:{value:mi.clone()},uCam:{value:new A},uTime:{value:0}},vertexShader:po,fragmentShader:tv}),i=new j(t,e);i.position.copy(ln),i.name="earth";const n=new Wt(lo*1.07,Math.max(32,s-16),Math.max(24,Math.round(s*.5))),r=new me({uniforms:{uSun:{value:mi.clone()},uCam:{value:new A}},vertexShader:po,fragmentShader:ev,transparent:!0,depthWrite:!1,blending:Me,side:Di}),o=new j(n,r);o.position.copy(ln),o.renderOrder=1,o.name="atmosphere";const a=new Wt(lo*1.018,Math.max(32,s-16),Math.max(24,Math.round(s*.5))),c=new me({uniforms:{uSun:{value:mi.clone()},uCam:{value:new A},uTime:{value:0}},vertexShader:po,fragmentShader:`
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
    `,transparent:!0,depthWrite:!1}),l=new j(a,c);return l.position.copy(ln),l.renderOrder=1,l.name="earth-clouds",{earth:i,atmo:o,clouds:l,mat:e,atmoMat:r,cloudMat:c}}function av(){const s=document.createElement("canvas");s.width=s.height=128;const t=s.getContext("2d"),e=t.createRadialGradient(64,64,0,64,64,64);e.addColorStop(0,"rgba(255,255,255,1)"),e.addColorStop(.18,"rgba(255,244,220,0.95)"),e.addColorStop(.42,"rgba(255,186,96,0.35)"),e.addColorStop(1,"rgba(255,140,40,0)"),t.fillStyle=e,t.fillRect(0,0,128,128);const i=new is(s);i.colorSpace=xe;const n=new Mr({map:i,color:new Z(2.4,1.7,1.05),blending:Me,transparent:!0,depthWrite:!1,toneMapped:!1}),r=new ga(n);return r.position.copy(mi).multiplyScalar(9800),r.scale.set(780,780,1),r.renderOrder=-5,r.name="sun",r}function lv(s,t={}){const e=nv(t.stars||8600),i=sv(),n=rv();n.visible=t.haze!==!1;const{earth:r,atmo:o,clouds:a,mat:c,atmoMat:l,cloudMat:h}=ov(t.earthSeg||96),u=av();s.add(e,i,n,r,a,o,u);const d=new j(new Wt(1,24,16),new Ut({color:new Z(.18,.22,.32),transparent:!0,opacity:0,side:Te,depthWrite:!1}));d.visible=!1,s.add(d);const f=new to(16773590,6.35);f.name="sun-light",f.castShadow=t.shadows!==!1;const g=t.shadowSize||2048;f.shadow.mapSize.set(g,g),f.shadow.bias=-22e-5,f.shadow.normalBias=.038,f.shadow.camera.near=12,f.shadow.camera.far=520;const v=t.shadowExtent||120;f.shadow.camera.left=-v,f.shadow.camera.right=v,f.shadow.camera.top=v,f.shadow.camera.bottom=-v,f.shadow.camera.updateProjectionMatrix(),s.add(f),s.add(f.target);const m=new to(9353454,.58);m.name="earthshine",m.position.copy(ln),s.add(m),s.add(m.target);const p=new id(3820652,1709586,.34);s.add(p);const y=new to(12044522,.52);return y.position.set(-.4,.15,-.8),s.add(y),{stars:e,milky:i,haze:n,earth:r,clouds:a,atmo:o,sun:u,sunLight:f,earthShine:m,hemi:p,rimLight:y,update(M,_){c.uniforms.uCam.value.copy(M.position),c.uniforms.uTime.value=_,l.uniforms.uCam.value.copy(M.position),h.uniforms.uCam.value.copy(M.position),h.uniforms.uTime.value=_,a.rotation.y=_*.012,e.rotation.y=_*.002,i.rotation.y=_*.0014},follow(M){f.position.set(M.x+mi.x*200,M.y+mi.y*200,M.z+mi.z*200),f.target.position.set(M.x,M.y,M.z),m.target.position.set(M.x,M.y,M.z)},setNight(M){const _=Math.max(0,Math.min(1,M||0));f.intensity=6.35*(1-_*.92),p.intensity=.34*(1-_*.55)+_*.08,y.intensity=.52*(1-_*.4),m.intensity=.58+_*.32,u.material.opacity=1-_*.75,n.material.opacity=1-_*.35},applyQuality(M){f.castShadow=M.shadows!==!1;const _=M.shadowSize||2048;f.shadow.mapSize.x!==_&&(f.shadow.mapSize.set(_,_),f.shadow.map&&(f.shadow.map.dispose(),f.shadow.map=null));const C=M.shadowExtent||120;f.shadow.camera.left=-C,f.shadow.camera.right=C,f.shadow.camera.top=C,f.shadow.camera.bottom=-C,f.shadow.camera.updateProjectionMatrix(),n.visible=M.haze!==!1}}}function cv(s,t){const i=[new A(1,0,0),new A(-1,0,0),new A(0,1,0),new A(0,-1,0),new A(0,0,1),new A(0,0,-1)],n=ln.clone().normalize(),r=i.map(l=>{const h=document.createElement("canvas");h.width=h.height=32;const u=h.getContext("2d");if(u.fillStyle="#000000",u.fillRect(0,0,32,32),l.dot(mi)>.55){const g=u.createRadialGradient(16,16,1,16,16,15.36);g.addColorStop(0,"#fff6e8"),g.addColorStop(.25,"#ffc27a"),g.addColorStop(1,"rgba(0,0,0,0)"),u.fillStyle=g,u.fillRect(0,0,32,32)}if(l.dot(n)>.45){const g=u.createRadialGradient(16,16,2,16,16,16);g.addColorStop(0,"#b9dcff"),g.addColorStop(.4,"#1d4f86"),g.addColorStop(1,"rgba(0,0,0,0)"),u.fillStyle=g,u.fillRect(0,0,32,32)}return l.y<-.6&&(u.fillStyle="#2c2b30",u.fillRect(0,0,32,32)),h}),o=new ma(r);o.colorSpace=xe,o.needsUpdate=!0;const a=new ia(s),c=a.fromCubemap(o);return a.dispose(),t.environment=c.texture,t.environmentIntensity=.92,c.texture}const hv=[{id:"vesper",name:"VESPER DOME",role:"ORBITAL TRADE HUB",variant:0,o2:88,power:92,supplies:80,rates:[.012,.01,.011],stock:{o2:30,water:18,he3:8,ice:2,meds:12,titanium:10,shield:4,relic:1}},{id:"kite",name:"KITE STATION",role:"HELIUM RELAY",variant:1,o2:34,power:17,supplies:29,rates:[.048,.072,.044],stock:{o2:2,water:2,he3:1,ice:0,meds:1,titanium:1,shield:0,relic:0}},{id:"helios",name:"HELIOS BASIN",role:"AGRICULTURE",variant:2,o2:46,power:41,supplies:19,rates:[.038,.032,.058],stock:{o2:6,water:10,he3:1,ice:0,meds:2,titanium:2,shield:0,relic:0}},{id:"marlowe",name:"MARLOWE CRATER",role:"SOLAR ARRAY",variant:3,o2:24,power:51,supplies:28,rates:[.064,.02,.04],stock:{o2:1,water:3,he3:5,ice:0,meds:2,titanium:3,shield:1,relic:0}},{id:"icarus",name:"ICARUS RIDGE",role:"REGOLITH MINE",variant:4,o2:55,power:22,supplies:36,rates:[.03,.06,.038],stock:{o2:4,water:2,he3:2,ice:7,meds:1,titanium:8,shield:1,relic:0}},{id:"nyx",name:"NYX HOLLOW",role:"TRAUMA WARD",variant:5,o2:20,power:28,supplies:14,rates:[.058,.042,.066],stock:{o2:1,water:1,he3:0,ice:0,meds:4,titanium:1,shield:1,relic:0}},{id:"brack",name:"BRACK ANCHOR",role:"FREIGHT PORT",variant:6,o2:64,power:57,supplies:72,rates:[.026,.022,.018],stock:{o2:16,water:12,he3:6,ice:4,meds:7,titanium:9,shield:3,relic:1}},{id:"sable",name:"SABLE MESA",role:"DEEP SURVEY",variant:7,o2:30,power:25,supplies:27,rates:[.05,.052,.046],stock:{o2:3,water:2,he3:3,ice:1,meds:2,titanium:2,shield:1,relic:1}}],uv=[{x:0,z:0},{x:520,z:280},{x:-180,z:760},{x:-900,z:160},{x:-680,z:-640},{x:140,z:-820},{x:980,z:-240},{x:780,z:690}],Yl=["HAULER CINDER","POD OAS-4","ROVER MERRIN","SAT LARK-19","CRYSTAL RIME","BARGE MOTT","HAULER BLUE ASH","POD KITE-2","ROVER DUST","SAT VESPER-7","CRYSTAL HELIOS","HAULER BRACK","POD NYX-9","ROVER ICARUS","SAT SABLE","CRYSTAL MARLOWE","HAULER TETHYS","POD OAS-11","ROVER KEPLER","SAT RELAY-3","CRYSTAL SHADE","HAULER ORCUS","POD LYRA-6","ROVER ATLAS","SAT KEEL-4","CRYSTAL VESPER","HAULER NIOBE","BARGE PALLAS","POD RHEA-8","ROVER SOLON","SAT ION-22","CRYSTAL CINDER","HAULER MANTLE","POD OAS-19","ROVER HADES","SAT RELAY-9","CRYSTAL UMBRA","HAULER FORGE"];function dv(s,t){const e=[],i=[[22,34,78],[34,80,190],[8,200,340]];for(const[n,r,o]of i)for(let a=0;a<n;a++){const c=s()*Math.PI*2,l=120+s()*1450,h=r+s()*(o-r),u=Math.cos(c)*l,d=Math.sin(c)*l;t.some(g=>Math.hypot(g.x-u,g.z-d)<h*.9+70)||e.push({x:u,z:d,r:h,depth:h*(.2+s()*.16),reach:h*1.32})}return e}function fv(s,t,e){let i=0;for(let n=0;n<e.length;n++){const r=e[n],o=s-r.x,a=t-r.z;if(o>r.reach||o<-r.reach||a>r.reach||a<-r.reach)continue;const c=o*o+a*a;if(c>r.reach*r.reach)continue;const l=Math.sqrt(c)/r.r;l<1&&(i-=(1-l*l)*r.depth);const h=l-1;i+=Math.exp(-h*h*18)*r.depth*.48}return i}function pv(s,t,e){const i=_g(s*78e-5+3.2,t*78e-5-1.4,5),n=xg(s*.00155+12,t*.00155-4);let r=(i-.42)*78+(n-.38)*34;r+=fv(s,t,e);const o=hn(.5,.28,i);return r=Ge(r,-22+i*8,o*.8),r}function mv(){return hv.map((s,t)=>{const e=uv[t],i=Math.hypot(e.x,e.z)||1,n=e.x===0&&e.z===0?0:e.x/i,r=e.x===0&&e.z===0?1:e.z/i;return{...s,rates:{o2:s.rates[0],power:s.rates[1],supplies:s.rates[2]},stock:{...s.stock},x:e.x,z:e.z,padX:e.x+n*36,padZ:e.z+r*36,groundY:0,distress:0,failed:!1,stabilized:!1,plundered:!1}})}function gv(s,t){const e=[];for(let n=0;n<Yl.length;n++){let r=0,o=0;for(let h=0;h<80;h++){const u=s()*Math.PI*2,d=140+s()*1220;r=Math.cos(u)*d,o=Math.sin(u)*d;const f=t.some(v=>Math.hypot(v.x-r,v.z-o)<130),g=e.some(v=>Math.hypot(v.x-r,v.z-o)<112);if(!f&&!g)break}const a=Gl[n%Gl.length],c={...a.loot};a.key==="crystal"&&(c.ice=3+Math.floor(s()*4)),a.key==="hauler"&&s()>.45&&(c.ice=(c.ice||0)+1),(a.key==="crystal"||a.key==="satellite"||a.key==="hauler")&&s()>(a.key==="crystal"?.58:.82)&&(c.genesis=1),e.push({id:`wreck-${n}`,name:Yl[n],kind:a.key,x:r,z:o,groundY:0,loot:c,ice:c.ice||0,salvaged:!1,salvageTime:0,active:!0,darkSide:!1,fresh:!1})}const i=["DARK METEOR NYX","TERMINATOR SHARD","UMBRA CORE"];for(let n=0;n<3;n++){const r=-.55+n*.72+s()*.18,o=Gn+28+s()*70,a=Math.cos(r)*o,c=Math.sin(r)*o;e.push({id:`dark-${n}`,name:i[n],kind:"crystal",x:a,z:c,groundY:0,loot:{ice:3,relic:1,genesis:1,titanium:2},ice:3,salvaged:!1,salvageTime:0,active:!0,darkSide:!0,fresh:!1})}return e}function $l(s,t){const e=s%t;return e<0?e+t:e}function ar(s,t,e){const i=$e/e,n=s/e,r=t/e,o=Math.floor(n),a=Math.floor(r),c=n-o,l=r-a,h=c*c*(3-2*c),u=l*l*(3-2*l),d=p=>(p%i+i)%i,f=ke(d(o),d(a)),g=ke(d(o+1),d(a)),v=ke(d(o),d(a+1)),m=ke(d(o+1),d(a+1));return f+(g-f)*h+(v-f)*u+(f-g-v+m)*h*u}function vv(s,t){s=$l(s,$e),t=$l(t,$e);let e=(ar(s,t,32)-.5)*.2;e+=(ar(s,t,16)-.5)*.09,e+=(ar(s,t,8)-.5)*.04,e+=(ar(s,t,4)-.5)*.018;const i=64,n=$e/i,r=Math.floor(s/i),o=Math.floor(t/i),a=c=>(c%n+n)%n;for(let c=-1;c<=1;c++)for(let l=-1;l<=1;l++){const h=a(r+l),u=a(o+c),d=ke(h+11,u+3);if(d>.62)continue;const f=(h+ke(h+2,u+8))*i,g=(u+ke(h+6,u+1))*i;let v=s-f,m=t-g;v-=$e*Math.round(v/$e),m-=$e*Math.round(m/$e);const p=7+ke(h+4,u+9)*16,y=Math.hypot(v,m)/p;y<1&&(e-=(1-y*y)*(.07+(1-d)*.08));const M=y-1;M>-.4&&M<.55&&(e+=Math.exp(-M*M*22)*.028)}return e}function _v(s=512,t=8){const e=new Float32Array(s*s);for(let c=0;c<s;c++){const l=c/s*$e;for(let h=0;h<s;h++)e[c*s+h]=vv(h/s*$e,l)}const i=new Uint8Array(s*s*4),n=new Uint8Array(s*s*4),r=new Uint8Array(s*s*4),o=(c,l)=>e[(l+s)%s*s+(c+s)%s];for(let c=0;c<s;c++)for(let l=0;l<s;l++){const h=o(l,c),u=o(l-1,c),d=o(l+1,c),f=o(l,c-1),g=o(l,c+1);let v=(u-d)*11.5,m=(f-g)*11.5,p=$e/s*1.35;const y=Math.hypot(v,m,p)||1;v/=y,m/=y,p/=y;const M=(c*s+l)*4,_=ke(l,c),C=ke(l*.37,c*.41);let b=128+h*168+(_-.5)*30;b=Rt(b,78,210);const T=C>.72?10:C<.18?-6:0;i[M]=Rt(b+T,70,220),i[M+1]=Rt(b-2+T*.4,68,214),i[M+2]=Rt(b+6-T*.5,74,224),i[M+3]=255,n[M]=(v*.5+.5)*255,n[M+1]=(m*.5+.5)*255,n[M+2]=(p*.5+.5)*255,n[M+3]=255;const P=Rt(228-Math.max(0,h)*380+(_-.5)*12,90,250);r[M]=r[M+1]=r[M+2]=P,r[M+3]=255}const a=(c,l)=>{const h=new Lc(c,s,s,si);return h.colorSpace=l,h.wrapS=h.wrapT=ws,h.magFilter=ui,h.minFilter=Vi,h.anisotropy=t,h.needsUpdate=!0,h.generateMipmaps=!0,h};return{albedo:a(i,xe),normal:a(n,ei),rough:a(r,ei)}}function xv(s,t,e=Kc){const i=new dn(Qn,Qn,e,e);i.rotateX(-Math.PI/2);const n=i.attributes.position,r=i.attributes.uv,o=new Float32Array(n.count*3),a=new Float32Array(n.count);for(let u=0;u<n.count;u++){const d=n.getX(u),f=n.getZ(u),g=s(d,f);a[u]=g,n.setY(u,g),r.setXY(u,d/$e,f/$e)}const c=e+1;for(let u=0;u<n.count;u++){n.getX(u),n.getZ(u);const d=u%c,f=u/c|0,g=f*c+Math.max(0,d-1),v=f*c+Math.min(e,d+1),m=Math.max(0,f-1)*c+d,p=Math.min(e,f+1)*c+d,y=Math.abs(a[g]-a[v])+Math.abs(a[m]-a[p]),M=a[u],_=hn(-24,36,M),C=[.34,.36,.42],b=[.9,.86,.78],T=[.28,.3,.36];let P=Ge(C[0],b[0],_),w=Ge(C[1],b[1],_),x=Ge(C[2],b[2],_);const L=hn(-8,-42,M);P=Ge(P,T[0],L),w=Ge(w,T[1],L),x=Ge(x,T[2],L);const O=Rt(y/8.5,0,1);P=Ge(P,Math.min(1,P+.18),O),w=Ge(w,Math.min(1,w+.14),O),x=Ge(x,Math.min(1,x+.1),O);const z=.9+ke(u,u*3)*.16;o[u*3]=P*z,o[u*3+1]=w*z,o[u*3+2]=x*z}i.setAttribute("color",new ye(o,3)),i.computeVertexNormals();const l=new kt({map:t.albedo,normalMap:t.normal,roughnessMap:t.rough,roughness:1,metalness:.04,vertexColors:!0});l.normalScale.set(1.72,-1.72),l.envMapIntensity=.42;const h=new j(i,l);return h.receiveShadow=!0,h.castShadow=!0,h.name="regolith",h}function yv(s,t,e,i,n=420){const r=new Ts(1,1),o=new kt({color:9078400,roughness:.86,metalness:.08,envMapIntensity:.35}),a=new Nu(r,o,n);a.receiveShadow=!0,a.castShadow=!0;const c=new fe;let l=0;const h=(f,g,v)=>e.some(m=>Math.hypot(m.x-f,m.z-g)<v||Math.hypot(m.padX-f,m.padZ-g)<v),u=(f,g,v,m)=>{if(l>=n||Math.hypot(f,g)>d)return;c.position.set(f,s(f,g)-m,g),c.rotation.set(i()*.6,i()*Math.PI*2,i()*.5),c.scale.set(v*(.7+i()*.6),v*(.45+i()*.5),v*(.7+i()*.7)),c.updateMatrix(),a.setMatrixAt(l,c.matrix);const p=.45+i()*.4;a.setColorAt(l,new Z(p,p*.98,p*.94)),l++},d=1560;for(let f=0;f<t.length&&l<n*.55;f++){const g=t[f],v=g.r>140?7:3;for(let m=0;m<v;m++){const p=i()*Math.PI*2,y=g.r*(.82+i()*.28);u(g.x+Math.cos(p)*y,g.z+Math.sin(p)*y,g.r>140?2.4+i()*2.2:1.1+i(),.35)}}for(;l<n;){const f=i()*Math.PI*2,g=40+i()*1450,v=Math.cos(f)*g,m=Math.sin(f)*g;h(v,m,70)||u(v,m,.8+i()*2.4,.25)}return a.instanceMatrix.needsUpdate=!0,a.instanceColor&&(a.instanceColor.needsUpdate=!0),a.count=l,a}function Mv(s){const e=document.createElement("canvas");e.width=e.height=320;const i=e.getContext("2d",{willReadFrequently:!0}),n=i.createImageData(320,320),r=Qn*.86;for(let o=0;o<320;o++){const a=(o/319-.5)*r;for(let c=0;c<320;c++){const l=(c/319-.5)*r,h=s(l,a),u=s(l+18,a),d=s(l,a+18),f=Math.abs(u-h)+Math.abs(d-h),g=hn(-28,42,h);let v=Ge(58,186,g)+Rt(f*4.5,0,36);h<-80&&(v=18),v=Rt(v,0,255);const m=(o*320+c)*4;n.data[m]=v*.78,n.data[m+1]=v*.8,n.data[m+2]=v*.74,n.data[m+3]=255}}return i.putImageData(n,0,0),e}function Sv(){const s=new Wi(14e3,72),t=new Ut({color:65795}),e=new j(s,t);return e.rotation.x=-Math.PI/2,e.position.y=-230,e.receiveShadow=!1,e}function wv(s={}){const t=Ta(ag),e=mv(),i=dv(t,e),n=gv(t,e),r=s.terrainSeg||Kc,o=s.texSize||512,a=s.anisotropy||8,c=s.rocks||420,l=(p,y)=>pv(p,y,i)+Wl(p,y);for(const p of e)p.groundY=l(p.x,p.z);for(const p of n)p.groundY=l(p.x,p.z);const h=(p,y)=>{let M=l(p,y);for(let C=0;C<e.length;C++){const b=e[C],T=Math.hypot(p-b.x,y-b.z);T<92&&(M=Ge(M,b.groundY,hn(92,52,T)))}for(let C=0;C<n.length;C++){const b=n[C],T=Math.hypot(p-b.x,y-b.z);T<18&&(M=Ge(M,b.groundY,hn(18,7,T)*.7))}const _=Math.max(Math.abs(p),Math.abs(y))/sg;return _>.8&&(M=Ge(M,-220+Wl(p,y),hn(.8,1.02,_)**2)),M},u=_v(o,a),d=xv(h,u,r),f=yv(h,i,e,t,c),g=Mv(h),v=Sv();return{mesh:d,rocks:f,abyss:v,heightAt:h,colonies:e,wrecks:n,mapCanvas:g,craters:i,sunDir:mi,earthPos:ln,moonCurveR:Zc,refreshSiteHeights:()=>{for(const p of e)p.groundY=h(p.x,p.z);for(const p of n)p.groundY=h(p.x,p.z)}}}const ih="lunar-drop-2088-quality",Ss=["auto","low","medium","high","ultra"],Kl={low:{id:"low",label:"LOW",pixelRatio:1,shadows:!0,shadowSize:1024,shadowExtent:100,bloom:!0,bloomStrength:.28,bloomRadius:.38,bloomThreshold:1.02,stars:4800,terrainSeg:260,texSize:512,rocks:300,particles:420,dust:10,wreckLights:!1,anisotropy:4,haze:!0,grade:!0,grain:!1,extraGreebles:!0,earthSeg:64},medium:{id:"medium",label:"MED",pixelRatio:1.15,shadows:!0,shadowSize:1536,shadowExtent:110,bloom:!0,bloomStrength:.38,bloomRadius:.46,bloomThreshold:.92,stars:6400,terrainSeg:300,texSize:512,rocks:460,particles:620,dust:14,wreckLights:!0,anisotropy:4,haze:!0,grade:!0,grain:!1,extraGreebles:!0,earthSeg:64},high:{id:"high",label:"HIGH",pixelRatio:1.5,shadows:!0,shadowSize:2048,shadowExtent:130,bloom:!0,bloomStrength:.52,bloomRadius:.55,bloomThreshold:.82,stars:9800,terrainSeg:360,texSize:1024,rocks:680,particles:860,dust:18,wreckLights:!0,anisotropy:8,haze:!0,grade:!0,grain:!0,extraGreebles:!0,earthSeg:96},ultra:{id:"ultra",label:"ULTRA",pixelRatio:2,shadows:!0,shadowSize:4096,shadowExtent:150,bloom:!0,bloomStrength:.62,bloomRadius:.62,bloomThreshold:.74,stars:12800,terrainSeg:400,texSize:1024,rocks:820,particles:1100,dust:22,wreckLights:!0,anisotropy:8,haze:!0,grade:!0,grain:!0,extraGreebles:!0,earthSeg:96}};function Zl(){const s=typeof matchMedia=="function"&&matchMedia("(pointer: coarse)").matches,t=Number(navigator.deviceMemory)||4,e=Number(navigator.hardwareConcurrency)||4;return s||(window.innerWidth||0)<=900?t<=2?"low":"medium":e>=10&&t>=8?"ultra":"high"}function nh(){try{const s=localStorage.getItem(ih);if(s&&Ss.includes(s))return s}catch{}return"auto"}function Ev(s){try{localStorage.setItem(ih,Ss.includes(s)?s:"auto")}catch{}}function Jl(s=nh()){const t=s==="auto"?Zl():Kl[s]?s:Zl();return{pref:s,...Kl[t]}}function bv(s){const t=Ss.indexOf(s);return Ss[(t+1)%Ss.length]}function jl(s,t){return s==="auto"?`AUTO · ${t.label}`:t.label}const Ql="lunar-drop-2088-howto";function Hi(s){try{typeof navigator<"u"&&typeof navigator.vibrate=="function"&&navigator.vibrate(s)}catch{}}const Tv={uniforms:{tDiffuse:{value:null},uStrength:{value:.78},uTime:{value:0},uGrain:{value:0},uGrade:{value:1}},vertexShader:`
    varying vec2 vUv;
    void main() {
      vUv = uv;
      gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
    }
  `,fragmentShader:`
    uniform sampler2D tDiffuse;
    uniform float uStrength;
    uniform float uTime;
    uniform float uGrain;
    uniform float uGrade;
    varying vec2 vUv;
    float hash(vec2 p) {
      return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453);
    }
    void main() {
      vec4 color = texture2D(tDiffuse, vUv);
      vec3 c = color.rgb;
      if (uGrade > 0.5) {
        c = (c - 0.5) * 1.08 + 0.5;
        c.r *= 1.04;
        c.b *= 1.06;
        float luma = dot(c, vec3(0.22, 0.67, 0.11));
        c = mix(vec3(luma), c, 1.12);
      }
      vec2 p = vUv * 2.0 - 1.0;
      float v = smoothstep(0.42, 1.22, dot(p, p));
      c *= mix(1.0, 1.0 - v * 0.66, uStrength);
      if (uGrain > 0.001) {
        float g = hash(vUv * vec2(1920.0, 1080.0) + uTime) - 0.5;
        c += g * uGrain;
      }
      gl_FragColor = vec4(c, color.a);
    }
  `},Av={throttle:0,strafe:0,vertical:0,boost:!1,lookX:0,lookY:0,yawStick:0,pitchStick:0,fire:!1,missile:!1,tractor:!1};class Rv{constructor(t){this.canvas=t,this.mode="boot",this.ready=!1,this.halt=!1,this.paused=!1,this.mapOpen=!1,this.terminalOpen=!1,this.helpOpen=!1,this.howtoOpen=!1,this.victoryOpen=!1,this.victoryAck=!1,this.evaActive=!1,this.focusColony=null,this.focusHold=0,this.wreckRespawnT=8,this.time=0,this.missionTime=0,this.score=0,this.highScore=0,this.credits=320,this.cargo={...Vl(),o2:6,water:2,meds:2},this.upgrades={thrusters:0,armor:0,shields:0,weapons:0,cargo:0,tractor:0},this.missiles=8,this.difficultyId=dg(),this.difficulty=Ti[this.difficultyId],this.qualityPref=nh(),this.quality=Jl(this.qualityPref),this.combatMode=!1,this.combatCue=!1,this.weapon=1,this.empCd=0,this.stats={rescues:0,revives:0,kills:0,salvage:0,deliveries:0,stabilized:0,evas:0},this.cameraMode=0,this.shake=0,this.heat=0,this.overheated=!1,this.fireCd=0,this.missileCd=0,this.lock=null,this.waypointId="nyx",this.prompt="",this.warning="",this.hitFlash=0,this.radioT=6,this.saveT=12,this.deathT=0,this.pendingPad=null,this.pendingT=0,this.docked=null,this.lastAgl=20,this.glErrors=[],this.glCheck=0,this.debugCtrl=null,this.debugMissile=!1,this.touchOverride=null,this.touchHintOn=!1,this.touchHintFade=0,this._fwd=new A,this._camPos=new A(0,40,80),this._look=new A,this._lookSmooth=new A,this._desired=new A,this._nose=new A(0,1.22,-2.55),this._heading=new A(0,0,-1),this._snapCam=!1,this._lookReady=!1,this.audio=new ng,this.input=new Dg(t),this.input.canLock=()=>this.mode==="fly"&&!this.terminalOpen&&!this.mapOpen&&!this.helpOpen&&!this.howtoOpen&&!this.paused&&!this.victoryOpen&&!this.evaActive,this.input.onTouchUsed=()=>{this.audio.unlock(),this._fadeTouchHint()};const e=()=>this.audio.unlock();window.addEventListener("pointerdown",e,!0),window.addEventListener("touchstart",e,{capture:!0,passive:!0}),window.addEventListener("keydown",e,!0),this.hud=new Cg(this),this._bindUi(),this._syncTouchUi();const i=uo();i&&(this.highScore=Le(i.highScore,0)),this._refreshMenu()}_bindTap(t,e){if(!t)return;let i=0,n=0;const r=o=>{o&&(o.preventDefault(),o.stopPropagation());const a=performance.now();a-i<450||(i=a,e(o))};t.addEventListener("pointerup",o=>{o.pointerType==="mouse"&&o.button!==0||(n=performance.now(),r(o))}),t.addEventListener("click",o=>{if(performance.now()-n<700){o.preventDefault(),o.stopPropagation();return}r(o)})}_bindUi(){this._bindTap(document.getElementById("btn-launch"),()=>this.startMission(!1)),this._bindTap(document.getElementById("btn-continue"),()=>this.startMission(!0)),document.querySelectorAll("[data-diff]").forEach(t=>{this._bindTap(t,()=>this.setDifficulty(t.dataset.diff))}),this._bindTap(document.getElementById("btn-combat"),()=>this.toggleCombat()),this._bindTap(document.getElementById("btn-cam"),()=>this.cycleCamera()),this._bindTap(document.getElementById("btn-map"),()=>this.toggleMap()),this._bindTap(document.getElementById("btn-tilt"),()=>this.toggleTilt()),this._bindTap(document.getElementById("btn-help"),()=>{this.helpOpen=!this.helpOpen,this.hud.syncChrome(this)}),this._bindTap(document.getElementById("btn-pause"),()=>this.togglePause()),this._bindTap(document.getElementById("btn-gfx"),()=>this.cycleQuality()),this._bindTap(document.getElementById("btn-quality"),()=>this.cycleQuality()),this._bindTap(document.getElementById("btn-howto-skip"),()=>this.closeHowto(!0)),this._bindTap(document.getElementById("btn-howto-go"),()=>this.closeHowto(!0)),this._bindTap(document.getElementById("btn-pause-help"),()=>{this.paused=!1,this.helpOpen=!0,this.hud.syncChrome(this)}),this._bindTap(document.getElementById("btn-pause-menu"),()=>this.returnToMenu()),this._bindTap(document.getElementById("help-close"),()=>{this.helpOpen=!1,this.hud.syncChrome(this)}),this._bindTap(document.getElementById("map-close"),()=>{this.mapOpen=!1,this.hud.syncChrome(this)}),this._bindTap(document.getElementById("btn-resume"),()=>{this.paused=!1,this.hud.syncChrome(this)}),this._bindTap(document.getElementById("btn-freeroam"),()=>{this.victoryOpen=!1,this.victoryAck=!0,this.hud.syncChrome(this),this.hud.toast("FREE ROAM — KEEP FLYING")}),this._bindTap(document.getElementById("btn-new-mission"),()=>{this.victoryOpen=!1,this.victoryAck=!1,this.startMission(!1)}),this._bindTap(document.getElementById("btn-touch"),()=>{const t=document.body.classList.contains("touch-ui");this.touchOverride=!t,this._syncTouchUi()}),document.querySelectorAll("[data-mute]").forEach(t=>{this._bindTap(t,()=>{this.audio.unlock(),this.audio.cycle(),this.hud.syncChrome(this),this.hud.toast(this.audio.toastText())})}),window.addEventListener("pagehide",()=>this.saveGame()),document.addEventListener("visibilitychange",()=>{document.hidden&&this.mode==="fly"&&!this.terminalOpen&&(this.paused=!0,this.hud.syncChrome(this),this.saveGame())})}async boot(){const t=e=>{document.getElementById("loader-status").textContent=e};t("SCULPTING REGOLITH"),await mo(),document.fonts&&document.fonts.ready&&await document.fonts.ready,this.terrain=wv(this.quality),t("RAISING COLONY DOMES"),await mo(),this.renderer=new W0({canvas:this.canvas,antialias:this.quality.id==="high"||this.quality.id==="ultra",alpha:!1,powerPreference:"high-performance"}),this.renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,this.quality.pixelRatio)),this.renderer.setSize(window.innerWidth,window.innerHeight),this.renderer.setClearColor(0,1),this.renderer.outputColorSpace=xe,this.renderer.toneMapping=oa,this.renderer.toneMappingExposure=1.16,this.renderer.shadowMap.enabled=this.quality.shadows,this.renderer.shadowMap.type=ec,this.scene=new Iu,this.scene.background=new Z(0),this.quality.haze&&(this.scene.fog=new _r(461070,11e-5)),this.camera=new Ve(62,window.innerWidth/window.innerHeight,.2,22e3),this.sky=lv(this.scene,this.quality);try{cv(this.renderer,this.scene)}catch{}this.scene.add(this.terrain.abyss,this.terrain.mesh,this.terrain.rocks),this.sites=new Qg(this.scene,this.terrain),this.eva=new bg(this.scene),this.darkSide=new wg(this.scene),this.combat=new Sg(this.scene,this.sites.colonies);for(const e of this.combat.enemies)e.y=this.terrain.heightAt(e.x,e.z)+(e.kind==="drone"?24:12),e.mesh.position.set(e.x,e.y,e.z);this.fx=new Ag(this.scene),this.ship=new Fg,this.ship.upgrades=this.upgrades,this.ship.recompute(!1),this.scene.add(this.ship.group),this.colonySnap=this.sites.colonies.map(e=>({id:e.id,o2:e.o2,power:e.power,supplies:e.supplies,stock:{...e.stock},failed:!1,stabilized:!1,plundered:!1})),this.wreckSnap=this.sites.wrecks.map(e=>({id:e.id,ice:e.ice,loot:{...e.loot},x:e.x,z:e.z,kind:e.kind,name:e.name,darkSide:e.darkSide})),this.applyDifficulty(this.difficultyId),this.placeShip(!0),t("CALIBRATING LENSES"),await mo(),this._setupPost(),window.addEventListener("resize",()=>this._resize()),window.addEventListener("orientationchange",()=>{this._resize(),this.mode==="fly"&&(this.paused=!0,this.hud.syncChrome(this))}),window.visualViewport&&window.visualViewport.addEventListener("resize",()=>this._resize()),this.mode="menu",this.ready=!0,document.getElementById("loader").hidden=!0,document.getElementById("menu").hidden=!1,this._refreshMenu(),this._refreshQualityButtons(),this.clock=new Bc,this._loop()}_setupPost(){const t=new it;this.renderer.getSize(t),this.composer=new K0(this.renderer),this.composer.addPass(new j0(this.scene,this.camera)),this.bloom=new jn(t,this.quality.bloomStrength,this.quality.bloomRadius,this.quality.bloomThreshold),this.bloom.enabled=this.quality.bloom,this.composer.addPass(this.bloom),this.gradePass=new qc(Tv),this.composer.addPass(this.gradePass),this.composer.addPass(new J0),this._applyQualityLive()}_applyQualityLive(){const t=this.quality,e=Math.min(window.devicePixelRatio||1,t.pixelRatio);this.renderer&&(this.renderer.setPixelRatio(e),this.renderer.shadowMap.enabled=t.shadows,this.renderer.toneMappingExposure=t.id==="low"?1.08:1.16),this.composer&&this.composer.setPixelRatio(e),this.bloom&&(this.bloom.enabled=t.bloom,this.bloom.strength=t.bloomStrength,this.bloom.radius=t.bloomRadius,this.bloom.threshold=t.bloomThreshold),this.gradePass&&(this.gradePass.uniforms.uGrade.value=t.grade?1:0,this.gradePass.uniforms.uGrain.value=t.grain?.035:0,this.gradePass.uniforms.uStrength.value=t.id==="low"?.62:.8),this.sky&&this.sky.applyQuality&&this.sky.applyQuality(t),this.fx&&this.fx.setBudget(t.particles,t.dust),this.sites&&(this.sites.wreckLights=t.wreckLights),this.scene&&(this.scene.fog=t.haze?new _r(461070,11e-5):null),this._refreshQualityButtons()}cycleQuality(){this.qualityPref=bv(this.qualityPref),Ev(this.qualityPref),this.quality=Jl(this.qualityPref),this._applyQualityLive(),this._resize(),this.hud.toast(`GRAPHICS ${jl(this.qualityPref,this.quality)}`)}_refreshQualityButtons(){const t=`GFX ${jl(this.qualityPref,this.quality)}`,e=document.getElementById("btn-quality"),i=document.getElementById("btn-gfx");e&&(e.textContent=t),i&&(i.textContent=this.quality.label)}togglePause(){this.mode!=="fly"||this.howtoOpen||(this.paused=!this.paused,this.hud.syncChrome(this))}returnToMenu(){this.saveGame(),this.paused=!1,this.mapOpen=!1,this.helpOpen=!1,this.terminalOpen=!1,this.howtoOpen=!1,this.mode="menu",this.hud.setPlaying(!1),this._refreshMenu(),document.getElementById("menu").hidden=!1}closeHowto(t){this.howtoOpen=!1;const e=document.getElementById("howto");if(e&&(e.hidden=!0),t)try{localStorage.setItem(Ql,"1")}catch{}this.hud.syncChrome(this)}_maybeShowHowto(){let t=!1;try{t=localStorage.getItem(Ql)==="1"}catch{t=!1}const e=document.getElementById("howto");if(!e)return;if(t){e.hidden=!0,this.howtoOpen=!1;return}const i=document.body.classList.contains("touch-ui"),n=document.getElementById("howto-copy");n&&(n.innerHTML=i?"<p><b>MOVE</b> — drag the left stick to fly.</p><p><b>STEER</b> — drag the right side of the screen.</p><p><b>FIRE</b> — tap FIRE. Weapons 1–4 sit on the bar. TRACTOR pulls salvage.</p><p><b>MISSION</b> — follow the light beams, land on a glowing pad, stabilize 8 colonies.</p>":"<p><b>MOVE</b> — WASD thrust and strafe. Mouse or arrows steer.</p><p><b>FIRE</b> — F or click. 1–4 select Pulse, Plasma, Missile, EMP. V is Combat Mode.</p><p><b>ALTITUDE</b> — Space climbs, Shift descends. E toggles hover.</p><p><b>MISSION</b> — follow the light beams, land on a glowing pad, stabilize 8 colonies.</p>"),e.hidden=!1,this.howtoOpen=!0}_resize(){const t=window.innerWidth,e=window.innerHeight;this._syncTouchUi();const i=Math.min(window.devicePixelRatio||1,this.quality.pixelRatio);this.camera.aspect=t/Math.max(1,e),this.camera.updateProjectionMatrix(),this.renderer.setPixelRatio(i),this.renderer.setSize(t,e),this.composer.setPixelRatio(i),this.composer.setSize(t,e)}_loop(){if(this.halt)return;requestAnimationFrame(()=>this._loop());const t=Math.min(.05,Math.max(0,this.clock.getDelta()||0));try{this.tick(t)}catch(e){this.halt=!0,console.error(e);const i=document.getElementById("loader");i.hidden=!1,i.textContent=e&&e.stack?e.stack:String(e)}}tick(t){this.time+=t,this.input.updateTilt(t),this._hotkeys();const e=this.mode==="fly"&&!this.paused&&!this.mapOpen&&!this.terminalOpen&&!this.helpOpen&&!this.howtoOpen&&!this.victoryOpen&&!this.evaActive,i=this.mode==="fly"&&!this.paused&&!this.helpOpen&&!this.howtoOpen&&!this.victoryOpen;this.mode==="fly"&&!this.paused&&(this.missionTime+=t),this.touchHintOn&&(this.touchHintFade-=t,this.touchHintFade<=0&&this._fadeTouchHint());const n=e&&!this.ship.dead?this._gather():Av,r=this.sites.colonies.map(l=>({x:l.x,z:l.z,r:(l.radius||12)*.92,top:l.groundY+(l.radius||12)})),o=this.sites.padUnder(this.ship.group.position.x,this.ship.group.position.z)||this.sites.colonies.find(l=>Math.hypot(l.padX-this.ship.group.position.x,l.padZ-this.ship.group.position.z)<this.difficulty.padRadius),a=this.ship.update(t,n,this.terrain,r,e&&!this.ship.dead,{pad:o});this.lastAgl=a.agl,e&&this._boundary(t),e&&this._landing(t,a),e&&this._salvage(t,n),e&&this._weapons(t,n),this.evaActive?(this.ship.spot&&(this.ship.spot.intensity*=.05),this.bloom&&(this.bloom.strength=.12),this.renderer.toneMappingExposure=.78,this.eva.update(t,this.camera,this.terrain,this.fx)&&this._finishEva()):this.bloom&&(this.bloom.strength=.34,this.renderer.toneMappingExposure=1.08),(e||this.evaActive)&&this._darkSide(t),e&&this._wreckRespawn(t),this._trackColonyFocus(t),this._combatCue(),this.combat.update(t,this.ship,this.terrain,(l,h)=>this._onKill(l,h),(l,h)=>this._onPlayerHit(l,h),e&&this.mode!=="dead");for(const l of this.combat.consumeExplosions())this.fx.explode(l,l.scale),this.shake=Math.min(this.combatMode?.16:1.2,this.shake+(this.combatMode?.06:.45)),this.audio.explosion();if(e&&this.ship.engine>.45){const l=this.ship.group.position;this.fx.engineTrail(l.x,l.y-.1,l.z,this.ship.velocity.x,this.ship.velocity.z,this.ship.engine)}(e||this.mode==="fly")&&a.agl<16&&(this.ship.engine>.22||this.ship.hoverLock||this.ship.landed)&&this.fx.dust(this.ship.group.position.x,this.terrain.heightAt(this.ship.group.position.x,this.ship.group.position.z),this.ship.group.position.z,this.ship.velocity.x,this.ship.velocity.z,Math.max(.55,this.ship.engine)),this.sites.update(t,this.camera,i&&this.mode!=="dead"),this.fx.update(t),this.mode==="dead"&&(this.deathT-=t,this.deathT<=0&&this._respawn()),this.evaActive||this._camera(t),this.sky.update(this.camera,this.time),this.sky.follow(this.ship.group.position),this.sky.setNight&&this.sky.setNight(this.darkSide?this.darkSide.night:0),this._checkVictory(),this._prompts(),i&&this._radio(t);const c=this.ship.velocity.length()*og;if(this.audio.engine(this.mode==="menu"?.25:this.ship.engine,c),this._syncMusic(),this.audio.tick(t),this.hitFlash>0&&(this.hitFlash-=t),this.score>this.highScore&&(this.highScore=this.score),this.mode==="fly"&&(this.saveT-=t,this.saveT<=0&&(this.saveT=20,this.saveGame())),this.hud.syncChrome(this),this.mode!=="boot"&&this.hud.update(this),this.gradePass&&(this.gradePass.uniforms.uTime.value=this.time),this.composer.render(),this.glCheck-=t,this.glCheck<=0){this.glCheck=1;const h=this.renderer.getContext().getError();h&&this.glErrors.push(h)}this.input.consume()}_hotkeys(){const t=this.input.pressed,e=this.input.touchPressed;t.has("KeyP")&&this.togglePause(),(t.has("KeyH")||t.has("F1"))&&(this.helpOpen=!this.helpOpen),t.has("Escape")&&(this.helpOpen?this.helpOpen=!1:this.terminalOpen?this.terminalOpen=!1:this.mapOpen?this.mapOpen=!1:this.howtoOpen?this.closeHowto(!0):this.paused&&(this.paused=!1)),this.terminalOpen&&(t.has("Enter")||t.has("Space"))&&this.launchFromPad(),this.victoryOpen&&t.has("Escape")&&(this.victoryOpen=!1,this.victoryAck=!0),!(this.mode!=="fly"||this.terminalOpen||this.evaActive||this.victoryOpen)&&((t.has("KeyC")||e.has("cam"))&&this.cycleCamera(),(t.has("KeyV")||e.has("combat"))&&this.toggleCombat(),(t.has("Digit1")||t.has("Numpad1"))&&this.selectWeapon(1),(t.has("Digit2")||t.has("Numpad2"))&&this.selectWeapon(2),(t.has("Digit3")||t.has("Numpad3"))&&this.selectWeapon(3),(t.has("Digit4")||t.has("Numpad4"))&&this.selectWeapon(4),(t.has("KeyM")||e.has("map"))&&this.toggleMap(),(t.has("KeyE")||e.has("eva")||e.has("hover"))&&(this.evaTarget()?this.startEva():(this.ship.hoverLock=!this.ship.hoverLock,this.ship.captureHover=!0,this.hud.toast(this.ship.hoverLock?"HOVER LOCK":"HOVER RELEASED"))))}_gather(){const t=this.input,e=h=>Math.abs(h)<.14?0:h,i=(t.keys.has("KeyW")?1:0)-(t.keys.has("KeyS")?1:0)-e(t.stickL.y),n=(t.keys.has("KeyD")?1:0)-(t.keys.has("KeyA")?1:0)+e(t.stickL.x),r=(t.keys.has("ArrowRight")?1:0)-(t.keys.has("ArrowLeft")?1:0),o=(t.keys.has("ArrowDown")?1:0)-(t.keys.has("ArrowUp")?1:0),a=t.keys.has("ShiftLeft")||t.keys.has("ShiftRight")||t.touchHeld.has("down")||t.touchHeld.has("land"),c=t.keys.has("Space")||t.touchHeld.has("boost"),l={throttle:Rt(i,-1,1),strafe:Rt(n,-1,1),vertical:Rt((c?1:0)+(a?-1:0),-1,1),boost:c,lookX:t.mouseDX*.00225,lookY:t.mouseDY*.00165,yawStick:Rt(r+e(t.stickR.x)+e(t.stickL.x)*.72+(t.tiltYaw||0),-1,1),pitchStick:Rt(o+e(t.stickR.y)+(t.tiltPitch||0),-1,1),fire:t.fireHeld||t.keys.has("KeyF")||t.touchHeld.has("fire"),missile:t.pressed.has("KeyQ")||t.missileQueued||t.touchPressed.has("missile"),emp:t.pressed.has("KeyR"),tractor:t.keys.has("KeyT")||t.touchHeld.has("tractor")||t.tractorLatch};return this.debugCtrl&&Object.assign(l,this.debugCtrl),this.debugMissile&&(l.missile=!0,this.debugMissile=!1),l}_boundary(t){const e=this.ship.group.position,i=Xl(e.x,e.z);if(i>Gn+220){const n=(i-(Gn+220))*.08;this.ship.velocity.x+=-e.x/i*(18+n)*t,this.ship.velocity.z+=-e.z/i*(18+n)*t}}_darkSide(t){if(!this.darkSide)return;const e=this.darkSide.update(t,this.ship,this.terrain,this.time);e.warning&&(this.warning=e.warning),e.damage>0&&(this._onPlayerHit(e.damage,this.ship.group.position),this.hud.toast("ORBITAL LASER HIT"))}_wreckRespawn(t){if(this.wreckRespawnT-=t,this.wreckRespawnT>0)return;this.wreckRespawnT=7.5;const e=this.difficulty.wreckFloor||6;if(this.sites.liveWreckCount()>=e)return;const i=this.sites.spawnFreshWreck();i&&(this.fx.explode(new A(i.x,i.groundY+8,i.z),.7,new Z(1.8,1.4,.4)),this.hud.radio("ORBITAL DEBRIS IMPACT DETECTED"),this.hud.toast(`NEW WRECK — ${i.name}`),this.audio.explosion())}_trackColonyFocus(t){const e=this.ship;let i=null,n=520;this.ship.forward(this._fwd);for(const r of this.sites.colonies){const o=r.x-e.group.position.x,a=r.z-e.group.position.z,c=Math.hypot(o,a);if(c>n)continue;const l=c<1?1:(o*this._fwd.x+a*this._fwd.z)/c;(c<90||l>.18)&&(n=c,i=r)}i?(this.focusColony=i,this.focusHold=4.5):this.focusHold>0&&(this.focusHold-=t,this.focusHold<=0&&(this.focusColony=null))}evaTarget(){if(!this.ship||!this.ship.landed||this.evaActive)return null;const t=this.ship.group.position.x,e=this.ship.group.position.z,i=this.sites.nearestWreck(t,e,24);if(i)return{kind:"wreck",target:i,name:i.name};const n=this.sites.nearestFailedColony(t,e,24);return n?{kind:"ruin",target:n,name:n.name}:null}startEva(){const t=this.evaTarget();t&&(this.evaActive=!0,this._fadeTouchHint(),this.eva.start(this.ship,t.target,t.kind),this.hud.toast("EVA SPACEWALK — PLUNDER"),this.hud.radio(`EVA — ${t.name}`),this.audio.ui(),Hi([18,30,18]))}_finishEva(){const t=this.eva.target,e=this.eva.kind;if(this.evaActive=!1,this.eva.stop(),this.snapCamera(),Hi([12,40,28,40,18]),this.stats.evas+=1,e==="wreck"&&t)this.collect(t,!0);else if(e==="ruin"&&t){t.plundered=!0;const i={titanium:2,ice:1,relic:1,meds:1};Math.random()>.42&&(i.genesis=1),this._grantLoot(i,`${t.name} RUIN`),this.credits+=90,this.score+=220,this.hud.toast("RUIN PLUNDERED")}this.saveGame()}_grantLoot(t,e){const i=[];for(const n of zn){const r=t[n]||0;if(r<=0)continue;const o=this.cargoCap()-this.cargoUsed();if(o<=0)break;const a=Math.min(o,r);this.cargo[n]=(this.cargo[n]||0)+a,i.push(`${a} ${n.toUpperCase()}`)}i.length&&(this.hud.toast(`SALVAGED ${i.join(" · ")}`),this.hud.radio(`${e} — ${i.join(", ")} ABOARD`),this.audio.salvage())}_landing(t,e){const i=this.ship,n=i.landed&&!i.wasLanded;if(i.wasLanded=i.landed,n){this.audio.touchdown(),this.fx.dust(i.group.position.x,e.ground,i.group.position.z,0,0,1.4),e.impact>18&&(this.shake=Math.min(1,e.impact/40));const r=this.sites.padUnder(i.group.position.x,i.group.position.z);r&&e.impact<34&&(this.pendingPad=r,this.pendingT=.7,this.hud.radio(`TOUCHDOWN — ${r.name}`))}i.landed||(this.pendingPad=null,this.pendingT=0,this.terminalOpen&&(this.terminalOpen=!1),this.docked=null),this.pendingT>0&&(this.pendingT-=t,this.pendingT<=0&&i.landed&&this.pendingPad&&this.openTerminal(this.pendingPad)),i.dead&&this.mode!=="dead"&&this._beginDeath()}_salvage(t,e){const i=this.ship,n=16+this.upgrades.tractor*7,r=this.sites.nearestWreck(i.group.position.x,i.group.position.z,n+10),o=r&&Math.hypot(r.x-i.group.position.x,r.z-i.group.position.z)<=n;if(this.input.tractorLatch&&!o&&(this.input.tractorLatch=!1),o&&(e.tractor||i.landed)){r.salvageTime=(r.salvageTime||0)+t*(.72+this.upgrades.tractor*.08);const c=this._desired.copy(i.group.position);c.y-=.4,this.sites.setBeam(c,new A(r.x,r.groundY+1.2,r.z),!i.landed),r.salvageTime>=1.65&&this.collect(r)}else this.sites.setBeam(i.group.position,i.group.position,!1),r&&r.salvageTime>0&&!r.salvaged&&(r.salvageTime=Math.max(0,r.salvageTime-t))}collect(t){if(this.cargoCap()-this.cargoUsed()<=0){this.hud.toast("CARGO BAY FULL");return}const i=t.loot||{ice:t.ice||0},n=[];let r=0;for(const a of zn){const c=i[a]||0;if(c<=0)continue;const l=this.cargoCap()-this.cargoUsed();if(l<=0)break;const h=Math.min(l,c);this.cargo[a]=(this.cargo[a]||0)+h,i[a]=c-h,r+=h,n.push(`${h} ${a.toUpperCase()}`),a==="meds"&&(this.ship.hull=Math.min(this.ship.hullMax,this.ship.hull+18*h)),a==="shield"&&(this.ship.shield=Math.min(this.ship.shieldMax,this.ship.shield+22*h)),a==="he3"&&(this.ship.shield=Math.min(this.ship.shieldMax,this.ship.shield+8*h))}if(t.loot=i,t.ice=i.ice||0,t.salvageTime=0,zn.reduce((a,c)=>a+(i[c]||0),0)<=0&&(t.salvaged=!0),this.sites.restyleWreck&&this.sites.restyleWreck(t),r<=0){this.hud.toast("CARGO BAY FULL");return}this.score+=70*r,this.stats.salvage+=r,this.audio.salvage(),this.hud.toast(`SALVAGED ${n.join(" · ")}`),this.hud.radio(`${t.name} — ${n.join(", ")} ABOARD`),this.fx.explode(new A(t.x,t.groundY+1,t.z),.45,new Z(.6,1.8,2.2)),this.saveGame()}_weapons(t,e){this.fireCd=Math.max(0,this.fireCd-t),this.missileCd=Math.max(0,this.missileCd-t),this.empCd=Math.max(0,this.empCd-t),this.heat=Math.max(0,this.heat-t*(this.overheated?.32:.22)),this.overheated&&this.heat<.3&&(this.overheated=!1),this.ship.forward(this._fwd),this.combat.applyDifficulty(this.difficulty,this.combatMode);const i=this.combat.bestLock(this.ship,this._fwd,this.lock);i!==this.lock&&(this.lock=i,i&&this.audio.lock());const n=cn[this.weapon-1]||cn[0],r=e.fire||this.weapon===3&&e.missile;this.weapon===3&&e.missile&&!e.fire?this._fireMissile():r&&(n.key==="pulse"&&!this.overheated&&this.fireCd<=0?(this.fireCd=Math.max(.06,n.interval-this.upgrades.weapons*.006),this.heat=Math.min(1.3,this.heat+n.heat),this.heat>=1&&(this.overheated=!0),this.combat.firePulse(this.ship,n.damage+this.upgrades.weapons*.8,this.lock),this.audio.plasma(),Hi(6),this.shake=Math.min(this.combatMode?.08:.5,this.shake+(this.combatMode?.006:.03)),this.ship.muzzle(0,this._desired),this.fx.muzzle(this._desired,this._fwd,new Z(1.4,2.1,2.6))):n.key==="plasma"&&!this.overheated&&this.fireCd<=0?(this.fireCd=Math.max(.12,n.interval-this.upgrades.weapons*.012),this.heat=Math.min(1.3,this.heat+n.heat),this.heat>=1&&(this.overheated=!0),this.combat.firePlasma(this.ship,n.damage+this.upgrades.weapons*2.2,this.lock),this.audio.plasma(),this.shake=Math.min(this.combatMode?.1:.65,this.shake+(this.combatMode?.01:.06)),this.ship.muzzle(0,this._desired),this.fx.muzzle(this._desired,this._fwd,new Z(.5,2.2,3))):n.key==="missile"?this._fireMissile():n.key==="emp"&&this._fireEmp()),e.missile&&this.weapon!==3&&this._fireMissile(),e.emp&&this._fireEmp();for(const o of this.combat.bolts)o.alive&&o.kind==="plasma"&&this.fx.trail(o.x,o.y,o.z,{r:.4,g:1.6,b:2.2})}_fireMissile(){if(!(this.missileCd>0)){if(this.missiles<=0){this.hud.toast("MISSILE RACK EMPTY");return}this.missiles-=1,this.missileCd=.45,this.combat.fireMissile(this.ship,this.lock,36+this.upgrades.weapons*6),this.audio.missile()}}_fireEmp(){if(this.empCd>0)return;this.empCd=Math.max(1.4,2.4-this.upgrades.weapons*.12);const t=34+this.upgrades.weapons*4+(this.combatMode?6:0),e=this.combat.fireEmp(this.ship,20+this.upgrades.weapons*4,t);this.fx.shockwave(this.ship.group.position.clone(),.7),this.audio.explosion(),this.shake=Math.min(this.combatMode?.16:1,this.shake+(this.combatMode?.08:.4)),this.heat=Math.min(1.3,this.heat+.18);for(const i of e)i.hp<=0&&i.alive?(i.alive=!1,i.mesh.visible=!1,i.respawn=36,this._onKill(i)):this._onKill(null,i);this.hud.toast(e.length?`EMP PULSE  ${e.length} HIT`:"EMP PULSE")}_combatCue(){if(this.mode!=="fly"||this.ship.dead){this.combatCue=!1;return}const t=this.combat.nearestHostile(this.ship,this.combatMode?360:240),e=this.combatCue;this.combatCue=!!t,t&&!e&&!this.combatMode&&(this.hud.toast("HOSTILE IN RANGE — PRESS V / COMBAT"),this.hud.radio(`CONTACT — ${t.id}`))}toggleTilt(){if(this.input.tiltOn){this.input.setTilt(!1),this.hud.toast("TILT OFF"),this.hud.syncChrome(this);return}const t=window.DeviceOrientationEvent,e=()=>{this.input.setTilt(!0).then(i=>{!i||!i.ok?this.hud.toast("TILT BLOCKED BY BROWSER (BRAVE SHIELDS / MOTION)"):this.hud.toast("TILT STEER ON — CALIBRATED"),this.hud.syncChrome(this)})};if(t&&typeof t.requestPermission=="function"){t.requestPermission().then(i=>{if(i!=="granted"){this.hud.toast("TILT BLOCKED BY BROWSER (BRAVE SHIELDS / MOTION)");return}e()}).catch(()=>this.hud.toast("TILT BLOCKED BY BROWSER (BRAVE SHIELDS / MOTION)"));return}if(!t){this.hud.toast("TILT BLOCKED BY BROWSER (BRAVE SHIELDS / MOTION)");return}e()}toggleCombat(){this.mode!=="fly"||this.terminalOpen||(this.combatMode=!this.combatMode,this.combatMode&&(this.ship.forward(this._fwd),this.combat.applyDifficulty(this.difficulty,!0),this.lock=this.combat.bestLock(this.ship,this._fwd,this.lock)),this.hud.toast(this.combatMode?"COMBAT MODE":"FLIGHT MODE"),this.audio.ui())}selectWeapon(t){const e=Math.max(1,Math.min(4,t|0));this.weapon=e;const i=cn[e-1];this.hud.toast(`${i.id}  ${i.name}`),this.audio.ui()}setDifficulty(t){this.difficultyId=Ti[t]?t:"easy",this.difficulty=Ti[this.difficultyId],fg(this.difficultyId),this.applyDifficulty(this.difficultyId),this._refreshMenu()}applyDifficulty(t){if(this.difficultyId=Ti[t]?t:"easy",this.difficulty=Ti[this.difficultyId],this.ship&&(this.ship.difficulty=this.difficulty),this.combat&&this.combat.applyDifficulty(this.difficulty,this.combatMode),this.sites){let e=0;this.sites.wrecks.forEach(i=>{i.darkSide?i.active=!0:(i.active=e<this.difficulty.wreckCount,i.active&&(e+=1)),i.group&&(i.group.visible=i.active)})}}_onKill(t,e){if(t){const i=new A(t.x,t.y,t.z);this.fx.explode(i,t.kind==="raider"?1.5:1),this.audio.explosion(),this.shake=Math.min(this.combatMode?.18:1.2,this.shake+(this.combatMode?.08:.55));const n=t.kind==="raider"?260:120,r=t.kind==="raider"?95:45;this.score+=n,this.credits+=r,this.stats.kills+=1,this.hud.toast(`${t.id} DOWN  +${n}`),this.lock===t&&(this.lock=null),this.hitFlash=.16,this.fx.debris(i,t.kind==="raider"?1.4:1),Hi(t.kind==="raider"?[16,24,22]:[12,18,12])}else e&&(this.fx.burst(new A(e.x,e.y,e.z),10,8,.28,7,new Z(1.6,1.9,2.2)),this.hitFlash=.1,Hi(8))}_onPlayerHit(t,e){this.ship.applyDamage(t)&&(this.audio.hit(),Hi([20,30,18]),this.shake=Math.min(this.combatMode?.14:1,this.shake+(this.combatMode?.05:.28)),this.fx.burst(new A(e.x,e.y,e.z),8,7,.3,7,new Z(1.5,.5,.3)),this.ship.dead&&this._beginDeath())}_beginDeath(){this.mode!=="dead"&&(this.mode="dead",this.deathT=2.5,this.terminalOpen=!1,this.mapOpen=!1,this.fx.explode(this.ship.group.position.clone(),1.8,new Z(2.6,.7,.3)),this.audio.explosion(),this.shake=1.2,this.hud.radio("HULL FAILURE — SAR BEACON LIT"))}_respawn(){this.ship.dead=!1,this.ship.hull=this.ship.hullMax*.48,this.ship.shield=this.ship.shieldMax*.4,this.ship.invuln=2.8,this.ship.velocity.set(0,0,0),this.credits=Math.max(0,this.credits-Math.round(this.credits*.08)),this.score=Math.max(0,this.score-80),this.placeShip(!0),this.mode="fly",this.hud.radio("BACKUP AVIONICS ONLINE — VESPER PAD"),this.hud.toast("SHIP RESTORED")}_prompts(){if(this.mode!=="fly"||this.terminalOpen){this.prompt="",(!this.warning||this.warning.startsWith("GRID"))&&(this.warning="");return}const t=this.ship,e=this.sites.nearestWreck(t.group.position.x,t.group.position.z,28+this.upgrades.tractor*7),i=this.sites.padUnder(t.group.position.x,t.group.position.z)||this.sites.colonies.find(a=>Math.hypot(a.padX-t.group.position.x,a.padZ-t.group.position.z)<28),n=this.evaTarget();this.evaActive?this.prompt="EVA SPACEWALK IN PROGRESS":this.overheated?this.prompt="PLASMA OVERHEAT":n?this.prompt="E — EVA SPACEWALK — PLUNDER":e&&!t.landed?this.prompt=`HOLD T — TRACTOR ${e.name}`:e&&t.landed?this.prompt=`SALVAGING ${e.name}`:i&&!t.landed&&this.lastAgl<28?this.prompt=`DESCEND — ${i.name} PAD`:t.landed&&this.pendingPad?this.prompt="DOCKING CLAMPS":this.prompt=t.hoverLock?"":"HOVER OFF";const r=this.worstColony(),o=this.darkSide&&Xl(t.group.position.x,t.group.position.z)>Gn?this.darkSide.grace>0?"WARNING: ENTERING DARK SIDE — ORBITAL LASER DEFENSE ARMED":"DARK SIDE — ORBITAL LASERS FIRING":"";o?this.warning=o:r&&!r.stabilized&&Math.min(r.o2,r.power,r.supplies)<28?this.warning=`DISTRESS — ${r.name}`:this.warning=""}_radio(t){if(this.radioT-=t,this.radioT>0)return;const e=this.worstColony();e&&e.distress>.6?(this.hud.radio(`MAYDAY — ${e.name} — ${this.needText(e)}`),this.audio.distress(),this.radioT=18):this.radioT=6}needText(t){const e=[["O2",t.o2],["POWER",t.power],["SUPPLIES",t.supplies]];return e.sort((i,n)=>i[1]-n[1]),`${e[0][0]} ${Math.round(e[0][1])}%`}worstColony(){let t=null,e=101;for(const i of this.sites.colonies){if(i.stabilized)continue;const n=Math.min(i.o2,i.power,i.supplies);n<e&&(e=n,t=i)}return t}waypointColony(){return this.sites.colonies.find(t=>t.id===this.waypointId)||null}setWaypoint(t){this.waypointId=t;const e=this.waypointColony();e&&this.hud.toast(`WAYPOINT ${e.name}`)}pickMap(t,e){let i=null,n=180;for(const r of this.sites.colonies){const o=Math.hypot(r.x-t,r.z-e);o<n&&(n=o,i=r)}i&&this.setWaypoint(i.id)}_yawHeading(t){const e=this.ship.yaw;return t.set(Math.sin(e),0,-Math.cos(e))}_clampLookPitch(t,e,i){const n=e.x-t.x,r=e.y-t.y,o=e.z-t.z,a=Math.hypot(n,o),c=Math.hypot(n,r,o);if(c<.001){e.copy(t).add(this._heading);return}const l=Math.atan2(r,Math.max(.001,a)),h=Rt(l,-i,i);if(Math.abs(h-l)<1e-5&&a>.05)return;const u=Math.cos(h)*c;if(a>.001){const d=u/a;e.x=t.x+n*d,e.z=t.z+o*d}else this._yawHeading(this._heading),e.x=t.x+this._heading.x*u,e.z=t.z+this._heading.z*u;e.y=t.y+Math.sin(h)*c}_finiteVec(t){return Number.isFinite(t.x)&&Number.isFinite(t.y)&&Number.isFinite(t.z)}_camera(t){t=Math.min(.05,Math.max(0,t||0));const e=this.ship,i=e.group.position;e.forward(this._fwd),this._yawHeading(this._heading);const n=e.engine>1.05;let r=64;const o=this.combatMode&&this.mode==="fly"&&this.cameraMode!==1;if(this.mode==="menu"||this.mode==="boot"){const u=Math.sin(this.time*.18)*.1;this._desired.set(i.x-this._fwd.x*28+Math.cos(u)*4,i.y+9,i.z-this._fwd.z*28+Math.sin(u)*4),this._look.copy(i).addScaledVector(this._fwd,18),this._look.y+=2,r=58}else if(this.cameraMode===1){this._nose.set(0,1.22,-2.55),this.camera.position.copy(e.group.localToWorld(this._nose)),this.camera.quaternion.copy(e.group.quaternion),r=76,this._applyFov(r,t),this._shake(t);return}else if(o){this._desired.set(i.x-this._heading.x*16.5,i.y+7.2,i.z-this._heading.z*16.5),this._look.set(i.x+this._heading.x*26,i.y+1.8,i.z+this._heading.z*26);const u=this.lock&&this.lock.alive?this.lock:null;u&&(this._nose.set(u.x+(u.vx||0)*.18,u.y+.35,u.z+(u.vz||0)*.18),this._look.lerp(this._nose,.28)),r=68}else this.cameraMode===2?(this._desired.copy(i).addScaledVector(this._fwd,-24),this._desired.y+=72,this._look.copy(i).addScaledVector(this._fwd,8),r=54):(this._desired.copy(i).addScaledVector(this._fwd,-15.5),this._desired.y+=4.4,this._look.copy(i).addScaledVector(this._fwd,36),this._look.y+=5.2,r=n?74:62);const a=this.terrain.heightAt(this._desired.x,this._desired.z)+2.4;this._desired.y<a&&(this._desired.y=a);const c=this._snapCam||this.mode==="menu"||!this._lookReady,l=c?1:1-Math.exp(-(o?4.6:3.4)*t),h=c?1:1-Math.exp(-(o?3.2:6.4)*t);this._camPos.lerp(this._desired,l),!this._finiteVec(this._lookSmooth)||c?this._lookSmooth.copy(this._look):this._lookSmooth.lerp(this._look,h),this._lookReady=!0,this._clampLookPitch(this._camPos,this._lookSmooth,o?.62:.92),(!this._finiteVec(this._camPos)||!this._finiteVec(this._lookSmooth))&&(this._camPos.copy(this._desired),this._lookSmooth.copy(this._look)),this.camera.position.copy(this._camPos),this.camera.up.set(0,1,0),this.camera.lookAt(this._lookSmooth),this.cameraMode===0&&this.mode==="fly"&&!o&&this.camera.rotateZ(e.roll*.45),this._applyFov(r,t),this._shake(t)}snapCamera(){this._snapCam=!0;for(let t=0;t<24;t++)this._camera(.08);this._snapCam=!1}_applyFov(t,e){this.camera.fov+=(t-this.camera.fov)*(1-Math.exp(-5*e)),this.camera.updateProjectionMatrix()}_shake(t){if(this.shake<=0)return;const e=this.combatMode?this.shake*.12:this.shake;this.camera.position.x+=(Math.random()-.5)*e*.28,this.camera.position.y+=(Math.random()-.5)*e*.16,this.shake=Math.max(0,this.shake-Math.max(.001,t)*3.4)}cycleCamera(){this.cameraMode=(this.cameraMode+1)%3,this.hud.toast(["CHASE CAM","NOSE CAM","TACTICAL CAM"][this.cameraMode])}toggleMap(){if(this.terminalOpen){this.terminalOpen=!1,this.hud.syncChrome(this);return}if(this.ship.landed){const t=this.sites.padUnder(this.ship.group.position.x,this.ship.group.position.z);if(t){this.openTerminal(t);return}}this.mapOpen=!this.mapOpen,this.mapOpen&&this.hud.renderMapList(),this.hud.syncChrome(this)}openTerminal(t){this.docked=t,this.terminalOpen=!0,this.mapOpen=!1,document.getElementById("terminal").hidden=!1,this.hud.renderTerminal(this),this.audio.ui(),this.saveGame()}launchFromPad(){this.terminalOpen=!1,document.getElementById("terminal").hidden=!0,this.docked=null,this.pendingPad=null,this.ship.landed=!1,this.ship.wasLanded=!1,this.ship.hoverLock=!0,this.ship.captureHover=!1,this.ship.hoverAgl=16,this.ship.velocity.y=Math.max(this.ship.velocity.y,9),this.audio.ensure()}terminalAction(t,e){const i=this.docked;if(t==="close"){this.terminalOpen=!1;return}if(t==="launch"){this.launchFromPad();return}i&&(t==="buy"?this._buy(i,e):t==="sell"?this._sell(i,e):t==="relief"?this._relief(i,e):t==="genesis"?this._installGenesis(i):t==="upgrade"?this._upgrade(e):t==="repair-hull"?this._repair("hull"):t==="repair-shield"?this._repair("shield"):t==="rearm"&&this._rearm(),this.terminalOpen&&this.hud.renderTerminal(this),this.audio.ui(),this.saveGame())}demand(t,e){return e==="o2"?1+Rt((58-t.o2)/26,0,2.4):e==="water"?1+Rt((52-t.supplies)/36,0,1.6):e==="he3"?1+Rt((50-t.power)/28,0,2.2):e==="meds"?1+Rt((48-t.supplies)/30,0,1.8):e==="ice"?t.variant===1||t.variant===4?1.65:.9:e==="titanium"?t.variant===4||t.variant===6?1.45:1:e==="shield"?1.1:e==="relic"?t.variant===7?1.7:1.05:1}sellPrice(t,e){return Math.round(pg[e]*this.demand(t,e))}buyPrice(t,e){return Math.round(mg[e]*(.72+this.demand(t,e)*.5))}cargoUsed(){return vg(this.cargo)}cargoCap(){return 16+this.upgrades.cargo*8}missileMax(){return 8+this.upgrades.weapons*2}_buy(t,e){const i=this.buyPrice(t,e);if((t.stock[e]||0)<1)return this.hud.toast("OUT OF STOCK");if(this.credits<i)return this.hud.toast("INSUFFICIENT CREDITS");if(this.cargoUsed()+1>this.cargoCap())return this.hud.toast("CARGO BAY FULL");this.credits-=i,t.stock[e]-=1,this.cargo[e]+=1,this.hud.toast(`BOUGHT ${e.toUpperCase()}  -${i}`)}_sell(t,e){if(this.cargo[e]<1)return this.hud.toast("NOT IN HOLD");const i=this.sellPrice(t,e);this.cargo[e]-=1,t.stock[e]=(t.stock[e]||0)+1,this.credits+=i,this.score+=8,this.hud.toast(`SOLD ${e.toUpperCase()}  +${i}`)}_installGenesis(t){if(!t||t.stabilized)return this.hud.toast("COLONY ALREADY STABILIZED");if((this.cargo.genesis||0)<1)return this.hud.toast("NO GENESIS CRYSTAL IN HOLD");this.cargo.genesis-=1,t.o2=100,t.power=100,t.supplies=100,t.stabilized=!0,t.failed=!1,this.score+=hg,this.credits+=ug,this.stats.stabilized=this.sites.colonies.filter(e=>e.stabilized).length,this.fx.shockwave(new A(t.x,t.groundY+4,t.z),1.8),this.fx.genesisPulse(new A(t.x,t.groundY+6,t.z)),this.audio.genesis(),Hi([24,40,18,40,36]),this.hud.toast(`GENESIS CORE ONLINE — ${t.name} STABILIZED`),this.hud.radio(`${t.name} PERMANENTLY RESTORED`),this._checkVictory()}_checkVictory(){if(this.victoryAck||this.victoryOpen||this.mode!=="fly")return;const t=this.sites.colonies.filter(n=>n.stabilized).length;if(t<cg)return;this.victoryOpen=!0,this.stats.stabilized=t;const e=document.getElementById("victory-stats"),i=document.getElementById("victory-score");e&&(e.textContent=`SCORE ${this.score}  ·  CREDITS ${this.credits}  ·  KILLS ${this.stats.kills}  ·  SALVAGE ${this.stats.salvage}  ·  EVA ${this.stats.evas||0}`),i&&(i.textContent=`HIGH SCORE ${String(this.highScore).padStart(6,"0")}`),this.hud.radio("LUNAR RESCUE COMPLETE — VICTORY"),this.audio.success(),Hi([30,40,30,40,50]),this.saveGame()}_relief(t,e){if(t.stabilized)return this.hud.toast("COLONY ALREADY STABILIZED");if(this.cargo[e]<1)return this.hud.toast("NOT IN HOLD");const i={o2:{o2:14,power:0,supplies:2,score:55,pay:18},water:{o2:4,power:0,supplies:11,score:48,pay:14},he3:{o2:0,power:16,supplies:1,score:70,pay:26},ice:{o2:0,power:9,supplies:2,score:40,pay:12},meds:{o2:5,power:1,supplies:13,score:64,pay:20},titanium:{o2:0,power:2,supplies:6,score:36,pay:16},shield:{o2:0,power:8,supplies:2,score:44,pay:18},relic:{o2:1,power:6,supplies:4,score:80,pay:28}}[e];if(!i)return;const n=Math.min(t.o2,t.power,t.supplies),r=t.o2<=0||t.power<=0||t.supplies<=0;this.cargo[e]-=1,t.o2=Rt(t.o2+i.o2,0,100),t.power=Rt(t.power+i.power,0,100),t.supplies=Rt(t.supplies+i.supplies,0,100),this.credits+=i.pay,this.score+=i.score,this.stats.deliveries+=1;const o=Math.min(t.o2,t.power,t.supplies);r&&t.o2>12&&t.power>12&&t.supplies>12?(this.score+=650,this.stats.revives+=1,this.hud.toast(`REVIVED ${t.name}  +650`),this.audio.success()):n<30&&o>=55?(this.score+=280,this.credits+=160,this.stats.rescues+=1,this.hud.toast("COLONY STABLE  +280"),this.audio.success()):this.hud.toast(`RELIEF  +${i.score}`)}_upgrade(t){const e=this.upgrades[t];if(e>=5)return;const i=Qc[e];if(this.credits<i)return this.hud.toast("INSUFFICIENT CREDITS");this.credits-=i,this.upgrades[t]+=1,this.ship.recompute(!0),this.hud.toast(`${t.toUpperCase()} MK ${this.upgrades[t]}`),this.audio.success()}_repair(t){if(t==="hull"){const e=Math.ceil(this.ship.hullMax-this.ship.hull),i=e*2;if(e<=0)return;if(this.credits<i)return this.hud.toast("INSUFFICIENT CREDITS");this.credits-=i,this.ship.hull=this.ship.hullMax,this.hud.toast(`HULL PATCHED  -${i}`)}else{const e=Math.ceil(this.ship.shieldMax-this.ship.shield),i=e;if(e<=0)return;if(this.credits<i)return this.hud.toast("INSUFFICIENT CREDITS");this.credits-=i,this.ship.shield=this.ship.shieldMax,this.hud.toast(`SHIELD CHARGED  -${i}`)}}_rearm(){const t=this.missileMax()-this.missiles;if(t<=0)return this.hud.toast("RACKS FULL");const e=t*42;if(this.credits<e)return this.hud.toast("INSUFFICIENT CREDITS");this.credits-=e,this.missiles+=t,this.hud.toast(`REARMED  -${e}`)}placeShip(t){const e=this.sites.colonies[0],i=e.groundY+(t?22:2.4);this.ship.group.position.set(e.padX,i,e.padZ),this.ship.yaw=-.69,this.ship.pitch=0,this.ship.roll=0,this.ship.velocity.set(0,0,0),this.ship.landed=!t,this.ship.wasLanded=!t,this.ship.hoverLock=!0,this.ship.hoverAgl=t?22:8,this.ship.captureHover=!1,this.ship.group.rotation.order="YXZ",this.ship.group.rotation.set(0,-this.ship.yaw,0)}startMission(t){this.audio.ensure();const e=t?uo():null;e?this.applySave(e):this.resetMission();const i=this.worstColony();i&&(this.waypointId=i.id),this.mode="fly",this.paused=!1,this.mapOpen=!1,this.terminalOpen=!1,this.helpOpen=!1,this.hud.setPlaying(!0),this.applyDifficulty(this.difficultyId),this.combatMode=!1,this.victoryOpen=!1,this.evaActive=!1,t||(this.weapon=1),this.hud.radio("DROP COMMENCING — YOU HAVE THE BALL"),this.hud.radio(`${this.difficulty.name} FLIGHT ASSIST`),i&&this.hud.radio(`PRIORITY — ${i.name} — ${this.needText(i)}`),this.hud.toast("HOVER LOCK ON"),this._showTouchHint(),this._maybeShowHowto(),this.saveGame()}_touchUiWanted(){return this.touchOverride===!0?!0:this.touchOverride===!1?!1:Ig()}_syncTouchUi(){const t=this._touchUiWanted();document.body.classList.toggle("touch-ui",t);const e=document.getElementById("btn-touch");e&&(e.textContent=t?"TOUCH":"KEYS")}_syncMusic(){let t="menu";this.terminalOpen?t="docked":(this.mode==="fly"||this.mode==="dead")&&(t=this.combatMode||this.combatCue?"combat":"cruise"),this.audio.setMusicState(t)}_showTouchHint(){const t=document.getElementById("touch-hint");if(t){if(!document.body.classList.contains("touch-ui")){t.hidden=!0,this.touchHintOn=!1;return}t.hidden=!1,t.classList.remove("fade"),this.touchHintOn=!0,this.touchHintFade=4.2}}_fadeTouchHint(){const t=document.getElementById("touch-hint");!t||t.hidden||(t.classList.add("fade"),this.touchHintOn=!1,clearTimeout(this._hintHideT),this._hintHideT=setTimeout(()=>{t.hidden=!0},380))}resetMission(){if(!(!this.colonySnap||!this.wreckSnap)){for(const t of this.colonySnap){const e=this.sites.colonies.find(i=>i.id===t.id);e.o2=t.o2,e.power=t.power,e.supplies=t.supplies,e.stock={...t.stock},e.failed=!1,e.stabilized=!1,e.plundered=!1}for(const t of this.wreckSnap){const e=this.sites.wrecks.find(i=>i.id===t.id);e.ice=t.ice,e.loot={...t.loot||{ice:t.ice}},e.x=t.x,e.z=t.z,e.kind=t.kind,e.name=t.name,e.darkSide=t.darkSide,e.groundY=this.terrain.heightAt(e.x,e.z),e.salvaged=!1,e.salvageTime=0,e.crystals&&(e.crystals.visible=!0),this.sites.restyleWreck&&this.sites.restyleWreck(e)}this.victoryOpen=!1,this.victoryAck=!1,this.evaActive=!1,this.eva&&this.eva.stop(),this.darkSide&&this.darkSide.reset(),this.score=0,this.credits=320,this.cargo={...Vl(),o2:6,water:2,meds:2},this.weapon=1,this.combatMode=!1,this.empCd=0;for(const t of Object.keys(this.upgrades))this.upgrades[t]=0;this.applyDifficulty(this.difficultyId),this.ship.recompute(!1),this.ship.hull=this.ship.hullMax,this.ship.shield=this.ship.shieldMax,this.ship.dead=!1,this.ship.invuln=1.2,this.missiles=8,this.heat=0,this.stats={rescues:0,revives:0,kills:0,salvage:0,deliveries:0,stabilized:0,evas:0},this.missionTime=0,this.placeShip(!0);for(const t of this.combat.enemies)t.alive=!0,t.hp=t.maxHp,t.x=t.home[0],t.z=t.home[1],t.patrol[0]=t.home[0],t.patrol[1]=t.home[1],t.y=this.terrain.heightAt(t.x,t.z)+(t.kind==="drone"?24:12),t.mesh.visible=!0,t.mesh.position.set(t.x,t.y,t.z)}}applySave(t){if(this.resetMission(),this.score=Le(t.score,0),this.highScore=Math.max(this.highScore,Le(t.highScore,0)),this.credits=Le(t.credits,this.credits),this.missiles=Le(t.missiles,this.missiles),this.missionTime=Le(t.missionTime,0),t.cargo)for(const i of Object.keys(this.cargo))this.cargo[i]=Le(t.cargo[i],this.cargo[i]);if(t.upgrades)for(const i of Object.keys(this.upgrades))this.upgrades[i]=Rt(Le(t.upgrades[i],0),0,5);t.stats&&Object.assign(this.stats,t.stats),this.ship.recompute(!1),this.ship.hull=Rt(Le(t.hull,this.ship.hullMax),1,this.ship.hullMax),this.ship.shield=Rt(Le(t.shield,this.ship.shieldMax),0,this.ship.shieldMax);const e=Math.min(480,Math.max(0,(Date.now()-(t.savedAt||Date.now()))/1e3));if(t.colonies)for(const i of this.sites.colonies){const n=t.colonies[i.id];n&&(i.stabilized=!!n.stabilized,i.plundered=!!n.plundered,i.stabilized?(i.o2=100,i.power=100,i.supplies=100,i.failed=!1):(i.o2=Rt(Le(n.o2,i.o2)-i.rates.o2*e,0,100),i.power=Rt(Le(n.power,i.power)-i.rates.power*e,0,100),i.supplies=Rt(Le(n.supplies,i.supplies)-i.rates.supplies*e,0,100),i.failed=!!n.failed||i.o2<=0||i.power<=0||i.supplies<=0),n.stock&&(i.stock={...i.stock,...n.stock}))}if(t.wrecks)for(const i of this.sites.wrecks){const n=t.wrecks[i.id];if(!n)continue;i.ice=Le(n.ice,i.ice),n.loot?i.loot={...i.loot,...n.loot}:Number.isFinite(n.ice)&&(i.loot={...i.loot||{},ice:n.ice}),Number.isFinite(n.x)&&Number.isFinite(n.z)&&(i.x=n.x,i.z=n.z,i.groundY=this.terrain.heightAt(i.x,i.z)),n.kind&&(i.kind=n.kind),n.name&&(i.name=n.name),typeof n.active=="boolean"&&(i.active=n.active);const r=zn.reduce((o,a)=>o+(i.loot&&i.loot[a]||0),0);i.salvaged=!!n.salvaged||r<=0,this.sites.restyleWreck&&this.sites.restyleWreck(i)}if(this.victoryAck=!!t.victoryAck,this.stats.stabilized=this.sites.colonies.filter(i=>i.stabilized).length,Number.isFinite(t.x)&&Number.isFinite(t.z)){const i=Number.isFinite(t.y)?t.y:this.terrain.heightAt(t.x,t.z)+20;this.ship.group.position.set(t.x,i,t.z),this.ship.yaw=Le(t.yaw,this.ship.yaw),this.ship.hoverAgl=Rt(i-this.terrain.heightAt(t.x,t.z),8,80),this.ship.landed=!1}t.waypointId&&(this.waypointId=t.waypointId),t.difficulty&&this.applyDifficulty(t.difficulty),t.weapon&&(this.weapon=Rt(Le(t.weapon,1),1,4))}saveGame(){if(!this.ready||this.mode==="boot"||this.mode==="menu")return;const t={};for(const i of this.sites.colonies)t[i.id]={o2:i.o2,power:i.power,supplies:i.supplies,stock:i.stock,failed:!!i.failed,stabilized:!!i.stabilized,plundered:!!i.plundered};const e={};for(const i of this.sites.wrecks)e[i.id]={ice:i.ice,salvaged:i.salvaged,loot:i.loot,x:i.x,z:i.z,kind:i.kind,name:i.name,active:i.active!==!1};Ug({score:this.score,highScore:this.highScore,credits:this.credits,cargo:this.cargo,upgrades:this.upgrades,missiles:this.missiles,hull:this.ship.hull,shield:this.ship.shield,x:this.ship.group.position.x,y:this.ship.group.position.y,z:this.ship.group.position.z,yaw:this.ship.yaw,colonies:t,wrecks:e,stats:this.stats,waypointId:this.waypointId,missionTime:this.missionTime,difficulty:this.difficultyId,weapon:this.weapon,victoryAck:this.victoryAck})}_refreshMenu(){const t=uo(),e=document.getElementById("btn-continue");e.disabled=!t;const i=Math.max(this.highScore,t?Le(t.highScore,0):0,t?Le(t.score,0):0);document.getElementById("menu-score").textContent=`HIGH SCORE ${String(i).padStart(6,"0")}`,document.querySelectorAll("[data-diff]").forEach(r=>{r.classList.toggle("active",r.dataset.diff===this.difficultyId)});const n=document.getElementById("diff-blurb");n&&(n.textContent=this.difficulty.blurb),this.hud.syncChrome(this),this._refreshQualityButtons()}api(){const t=this;return{get ready(){return t.ready},launch:()=>t.startMission(!1),setDifficulty:e=>t.setDifficulty(e),combat:e=>{typeof e=="boolean"?t.combatMode!==e&&t.toggleCombat():t.toggleCombat()},weapon:e=>t.selectWeapon(e),setPose:(e,i,n,r=0,o=0)=>{t.mode="fly",t.paused=!1,t.mapOpen=!1,t.terminalOpen=!1,t.helpOpen=!1,t.evaActive=!1,t.eva&&t.eva.stop(),t.hud.setPlaying(!0),t.ship.dead=!1,t.ship.group.position.set(e,i,n),t.ship.yaw=r,t.ship.pitch=o,t.ship.roll=0,t.ship.velocity.set(0,0,0),t.ship.landed=!1,t.ship.wasLanded=!1;const a=t.terrain.heightAt(e,n);t.ship.hoverLock=!0,t.ship.hoverAgl=Math.max(6,i-a),t.ship.captureHover=!1,t.ship.group.rotation.order="YXZ",t.ship.group.rotation.set(o,-r,0),t.snapCamera()},lookAt:(e,i)=>{const n=e-t.ship.group.position.x,r=i-t.ship.group.position.z,o=Math.hypot(n,r)||1;t.ship.yaw=Math.atan2(n/o,-(r/o)),t.ship.group.rotation.y=t.ship.yaw,t.snapCamera()},setControls:e=>{t.debugCtrl={...t.debugCtrl||{},...e}},clearControls:()=>{t.debugCtrl=null},snap:()=>t.snapCamera(),fire:e=>{t.debugCtrl={...t.debugCtrl||{},fire:e}},missile:()=>{t.debugMissile=!0},cycleCamera:()=>t.cycleCamera(),openTerminal:()=>{const e=t.sites.padUnder(t.ship.group.position.x,t.ship.group.position.z)||t.sites.colonies[0],i=t.terrain.heightAt(e.padX,e.padZ);t.mode="fly",t.paused=!1,t.mapOpen=!1,t.helpOpen=!1,t.debugCtrl={throttle:0,boost:!1,vertical:0,strafe:0,fire:!1,missile:!1},t.hud.setPlaying(!0),t.ship.dead=!1,t.ship.velocity.set(0,0,0),t.ship.group.position.set(e.padX,i+2.35,e.padZ),t.ship.landed=!0,t.ship.wasLanded=!0,t.ship.hoverLock=!0,t.openTerminal(e),t.snapCamera()},giveGenesis:(e=1)=>{t.cargo.genesis=(t.cargo.genesis||0)+e},landAt:(e,i)=>{const n=t.terrain.heightAt(e,i);t.mode="fly",t.paused=!1,t.hud.setPlaying(!0),t.ship.dead=!1,t.ship.velocity.set(0,0,0),t.ship.group.position.set(e,n+2.35,i),t.ship.landed=!0,t.ship.wasLanded=!0,t.ship.hoverLock=!0,t.ship.hoverAgl=2.4,t.snapCamera()},startEva:()=>t.startEva(),installGenesis:e=>{const i=t.sites.colonies.find(n=>n.id===e)||t.sites.colonies[0];t.docked=i,t._installGenesis(i)},save:()=>t.saveGame(),state:()=>({mode:t.mode,score:t.score,credits:t.credits,camera:t.cameraMode,pos:t.ship.group.position.toArray(),yaw:t.ship.yaw,speed:t.ship.velocity.length(),vel:t.ship.velocity.toArray(),stick:{x:t.input.stickL.x,y:t.input.stickL.y},colonies:t.sites.colonies.map(e=>({id:e.id,name:e.name,x:e.x,z:e.z,padX:e.padX,padZ:e.padZ,o2:e.o2,power:e.power,supplies:e.supplies,distress:e.distress,failed:!!e.failed,stabilized:!!e.stabilized})),enemies:t.combat.enemies.map(e=>({id:e.id,kind:e.kind,x:e.x,y:e.y,z:e.z,alive:e.alive,hp:e.hp})),difficulty:t.difficultyId,combatMode:t.combatMode,weapon:t.weapon,lockId:t.lock&&t.lock.alive?t.lock.id:null,cam:t.camera.position.toArray(),camQuat:t.camera.quaternion.toArray(),look:t._lookSmooth.toArray(),wrecks:t.sites.wrecks.filter(e=>e.active!==!1).map(e=>({id:e.id,name:e.name,kind:e.kind,x:e.x,z:e.z,ice:e.ice,loot:e.loot,salvaged:e.salvaged,salvageTime:e.salvageTime||0,darkSide:!!e.darkSide})),tractorLatch:t.input.tractorLatch,tiltOn:t.input.tiltOn,mapOpen:t.mapOpen,paused:t.paused,howtoOpen:t.howtoOpen,quality:t.quality.id,qualityPref:t.qualityPref,touchUi:document.body.classList.contains("touch-ui"),audioMuted:t.audio.muted,audioMode:t.audio.mode,audioLabel:t.audio.label(),musicState:t.audio.score?t.audio.score.state:null,musicReady:!!(t.audio.score&&t.audio.score.ready),audioState:t.audio.ctx?t.audio.ctx.state:"none",earth:t.sky.earth.position.toArray(),glErrors:t.glErrors.slice(),terminal:t.terminalOpen,cargo:{...t.cargo},evaActive:t.evaActive,warning:t.warning,prompt:t.prompt,darkNight:t.darkSide?t.darkSide.night:0,laserOn:t.darkSide?t.darkSide.laserOn:!1,stabilized:t.sites.colonies.filter(e=>e.stabilized).length,victoryOpen:t.victoryOpen,liveWrecks:t.sites.liveWreckCount(),radarVisible:!!document.getElementById("sphere-radar")})}}}function mo(){return new Promise(s=>requestAnimationFrame(s))}const Cv=document.getElementById("c"),sh=new Rv(Cv),Pv=sh.api();window.__LUNAR__=Pv;sh.boot().catch(s=>{console.error(s);const t=document.getElementById("loader");t.hidden=!1,document.getElementById("loader-status").textContent=s&&s.stack?s.stack:String(s)});
